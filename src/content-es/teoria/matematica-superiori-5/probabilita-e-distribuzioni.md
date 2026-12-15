---
titolo: "Probabilidad y distribuciones"
sommario: "Cómo contar los casos mediante la combinatoria y calcular la probabilidad de un suceso con las reglas de la suma y del producto, la probabilidad condicionada y el teorema de Bayes. Qué son las variables aleatorias discretas y continuas, su media y su varianza, y cómo se utilizan las distribuciones binomial, de Poisson, uniforme, exponencial y normal."
---

## Repaso de combinatoria

:::definizione{#disposizioni-permutazioni titolo="Variaciones y permutaciones"}
Sean $n$ objetos distintos y un número natural $k \leq n$. Una **variación sin repetición** de orden $k$ es una sucesión ordenada de $k$ objetos elegidos entre los $n$ sin repetir ninguno. Dos variaciones son distintas si contienen objetos diferentes o los mismos objetos en distinto orden. El primer objeto se puede elegir de $n$ formas, el segundo se elige entre los $n - 1$ restantes y así sucesivamente hasta el objeto que ocupa la posición $k$. Por tanto, el número de variaciones sin repetición es
$$
D_{n,k} = n\,(n - 1)\,(n - 2) \cdots (n - k + 1) .
$$
Si se pueden repetir los objetos, cada posición puede ocuparse de $n$ formas y se obtienen las **variaciones con repetición**, cuyo número es $D'_{n,k} = n^k$. Las **permutaciones** de $n$ objetos son las variaciones sin repetición de orden $n$, es decir, las distintas formas de colocar todos los objetos en fila. Su número es $P_n = n!$, donde $n! = n\,(n - 1) \cdots 2 \cdot 1$ es el «factorial de $n$». Además, se define $0! = 1$.

Por ejemplo, en una carrera con $8$ atletas hay $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$ posibles clasificaciones para los tres primeros puestos. En un código de $3$ cifras decimales en el que se admiten repeticiones y ceros iniciales hay $D'_{10,3} = 10^3 = 1000$ posibilidades y el número de formas de colocar a $5$ personas en fila es $P_5 = 5! = 120$.
:::

:::definizione{#combinazioni titolo="Combinaciones y números combinatorios"}
Una **combinación sin repetición** de $n$ objetos distintos tomados de $k$ en $k$ es un grupo de objetos elegidos entre los $n$, sin repetir ninguno y sin tener en cuenta el orden. Los $k$ objetos de una combinación se pueden ordenar de $k!$ formas, por lo que a cada combinación le corresponden $k!$ variaciones. Por tanto, el número de combinaciones es
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
El número $\dbinom{n}{k}$ se llama **número combinatorio** o coeficiente binomial y se lee «$n$ sobre $k$». Se cumplen $\dbinom{n}{0} = \dbinom{n}{n} = 1$ y $\dbinom{n}{k} = \dbinom{n}{n - k}$. Por ejemplo, el número de formas de elegir a $3$ alumnos de un grupo de $10$ para un examen oral es
$$
\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3!} = \frac{720}{6} = 120 .
$$
Los números combinatorios también son los coeficientes del desarrollo de la potencia de un binomio y aparecen en la distribución binomial.
:::

:::esempio{titolo="Tres formas de contar los pares de letras"}
Se forman pares con las letras $A$, $B$, $C$ y $D$.

- Si importa el orden y las letras son distintas, $AB$ y $BA$ son pares diferentes y hay $D_{4,2} = 4 \cdot 3 = 12$ pares.
- Si importa el orden y pueden repetirse las letras, se añaden $AA$, $BB$, $CC$ y $DD$, con lo que hay $D'_{4,2} = 4^2 = 16$ pares.
- Si el orden no importa y las letras son distintas, $AB$ y $BA$ representan el mismo grupo y hay $\dbinom{4}{2} = \dfrac{12}{2} = 6$ grupos.
:::

## Sucesos y probabilidad clásica

:::definizione{#eventi titolo="Espacio muestral y sucesos"}
Un **experimento aleatorio** es aquel cuyo resultado no se puede predecir con certeza, como lanzar un dado o extraer una carta. El conjunto de todos los resultados posibles se llama **espacio muestral** y se representa por $\Omega$. Un **suceso** es un subconjunto de $\Omega$. Se dice que el suceso ocurre si el resultado del experimento pertenece a ese subconjunto. El espacio $\Omega$ es el suceso seguro y el conjunto vacío es el suceso imposible.

Con los sucesos se opera igual que con los conjuntos.

- La **unión** $A \cup B$ ocurre cuando se da al menos uno de los dos sucesos.
- La **intersección** $A \cap B$ ocurre cuando se dan ambos sucesos.
- El **suceso contrario** $\overline{E}$ es el complementario de $E$ en $\Omega$ y ocurre cuando no se da $E$.

Dos sucesos se llaman **incompatibles** si $A \cap B = \emptyset$, es decir, si no pueden ocurrir a la vez. Al lanzar un dado se tiene $\Omega = \{1, 2, 3, 4, 5, 6\}$. Los sucesos «sale un número par» y «sale un número mayor que $3$» son $A = \{2, 4, 6\}$ y $B = \{4, 5, 6\}$, por lo que $A \cup B = \{2, 4, 5, 6\}$, $A \cap B = \{4, 6\}$ y $\overline{A} = \{1, 3, 5\}$.
:::

:::definizione{#probabilita-classica titolo="Probabilidad clásica"}
Sea $\Omega$ un conjunto finito de resultados **equiprobables**, es decir, con la misma probabilidad de ocurrir. La **probabilidad** de un suceso $E$ es el cociente entre el número de casos favorables, es decir, el número de elementos de $E$, y el número de casos posibles, es decir, el número de elementos de $\Omega$.
$$
P(E) = \frac{\text{número de casos favorables}}{\text{número de casos posibles}} .
$$
El número de casos favorables no puede superar al de casos posibles, por lo que $0 \leq P(E) \leq 1$. Además, $P(\Omega) = 1$ y $P(\emptyset) = 0$. Al lanzar un dado, la probabilidad de obtener un número par es $\dfrac{3}{6} = \dfrac{1}{2}$. Al lanzar dos dados, los casos posibles son los pares ordenados de resultados, en total $D'_{6,2} = 36$. La suma vale $7$ en los $6$ casos $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ y $(6, 1)$, así que su probabilidad es $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

:::osservazione{#altre-definizioni titolo="Probabilidad frecuentista y subjetiva"}
Cuando los casos no son equiprobables se recurre a otras definiciones. Según el enfoque **frecuentista**, la probabilidad de un suceso se estima mediante la frecuencia relativa $\dfrac{m}{n}$ con la que ha ocurrido en un número $n$ elevado de ensayos realizados en las mismas condiciones. Por ejemplo, si de $1000$ piezas inspeccionadas hay $23$ defectuosas, la probabilidad estimada de que una pieza sea defectuosa es $0{,}023$. Según la definición **subjetiva**, la probabilidad es el precio que una persona con valoraciones coherentes considera justo para un pago de $1$ si ocurre el suceso y de cero en caso contrario. Los teoremas siguientes se aplican a todas estas definiciones.
:::

:::teorema{#evento-contrario titolo="Probabilidad del suceso contrario"}
Para todo suceso $E$ se cumple
$$
P\big( \overline{E} \big) = 1 - P(E) .
$$
En la probabilidad clásica, el número de casos favorables a $\overline{E}$ se obtiene restando al número de casos posibles los favorables a $E$. De ahí se deduce la fórmula. El teorema resulta útil para sucesos del tipo «al menos uno», cuyo contrario es más sencillo. Por ejemplo, al lanzar tres monedas equilibradas de forma independiente, el suceso contrario a «sale al menos una cara» es «salen tres cruces», cuya probabilidad es $\dfrac{1}{8}$ porque hay $2^3 = 8$ casos posibles. Por tanto, la probabilidad de obtener al menos una cara es $1 - \dfrac{1}{8} = \dfrac{7}{8}$.
:::

:::esempio{titolo="Cálculo de probabilidades mediante combinaciones"}
Una urna contiene $6$ bolas rojas y $4$ blancas. Se extraen $3$ a la vez. El orden no importa, por lo que hay $\dbinom{10}{3} = 120$ casos posibles. Hay $\dbinom{6}{3} = 20$ casos en los que las tres bolas son rojas, así que
$$
P(\text{tres rojas}) = \frac{20}{120} = \frac{1}{6} .
$$
Para obtener exactamente dos bolas rojas se eligen $2$ rojas entre $6$ y $1$ blanca entre $4$. Hay $\dbinom{6}{2} \cdot \dbinom{4}{1} = 15 \cdot 4 = 60$ formas de hacerlo, por lo que la probabilidad es $\dfrac{60}{120} = \dfrac{1}{2}$.
:::

## Reglas de la suma y del producto

:::teorema{#teorema-somma titolo="Regla de la suma"}
Para dos sucesos cualesquiera $A$ y $B$ se cumple
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
Si $A$ y $B$ son incompatibles, entonces $P(A \cap B) = 0$ y la fórmula se reduce a $P(A \cup B) = P(A) + P(B)$. En la probabilidad clásica, la fórmula se obtiene contando los casos favorables. Al sumar los casos de $A$ y los de $B$, se cuentan dos veces los de $A \cap B$, por lo que se restan una vez.

Al lanzar un dado, con $A = \{2, 4, 6\}$ y $B = \{4, 5, 6\}$, se obtiene
$$
P(A \cup B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6} = \frac{2}{3} ,
$$
lo que coincide con el recuento directo de $A \cup B = \{2, 4, 5, 6\}$.

::venn{zone="a,ab,b" nomi="A,B" ambiente="Ω" elementi="a:2;ab:4,6;b:5;u:1,3" titolo="Al lanzar un dado, $A \cup B = \{2, 4, 5, 6\}$. Los resultados $4$ y $6$ pertenecen tanto a $A$ como a $B$ y se cuentan dos veces en la suma $P(A) + P(B)$"}

:::

:::definizione{#probabilita-condizionata titolo="Probabilidad condicionada"}
Sean $A$ y $B$ dos sucesos con $P(B) > 0$. La **probabilidad de $A$ condicionada a $B$** es la probabilidad de que ocurra $A$ sabiendo que ha ocurrido $B$. Su valor es
$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} .
$$
Saber que ha ocurrido $B$ reduce los casos posibles a los de $B$. De estos, los favorables son los de $A \cap B$. Si los casos son equiprobables, $P(A \mid B)$ es, por tanto, el número de elementos de $A \cap B$ dividido entre el número de elementos de $B$. Al lanzar un dado, si se sabe que ha salido un número mayor que $3$, la probabilidad de que sea par es
$$
P(A \mid B) = \frac{P(\{4, 6\})}{P(\{4, 5, 6\})} = \frac{\dfrac{2}{6}}{\dfrac{3}{6}} = \frac{2}{3} ,
$$
mientras que, sin esa información, la probabilidad de obtener un número par es $\dfrac{1}{2}$.

::venn{zone="ab" nomi="A,B" ambiente="Ω" elementi="a:2;ab:4,6;b:5;u:1,3" titolo="Si se sabe que ha ocurrido $B = \{4, 5, 6\}$, los casos posibles son $3$ y los favorables a $A$ son los de $A \cap B = \{4, 6\}$, por lo que $P(A \mid B) = \dfrac{2}{3}$"}

:::

:::teorema{#teorema-prodotto titolo="Regla del producto"}
Para dos sucesos $A$ y $B$ de probabilidad positiva se cumple
$$
P(A \cap B) = P(A) \cdot P(B \mid A) = P(B) \cdot P(A \mid B) .
$$
La fórmula se obtiene multiplicando ambos miembros de la definición de probabilidad condicionada por el denominador. Es útil en extracciones sucesivas, en las que se conoce la probabilidad de cada resultado dados los resultados anteriores. Por ejemplo, se extraen dos cartas de una baraja de $40$ cartas sin devolver la primera a la baraja. La probabilidad de que la primera sea un as es $\dfrac{4}{40}$. Si la primera es un as, quedan $3$ ases entre $39$ cartas, por lo que
$$
P(\text{dos ases}) = \frac{4}{40} \cdot \frac{3}{39} = \frac{12}{1560} = \frac{1}{130} .
$$
:::

:::definizione{#eventi-indipendenti titolo="Sucesos independientes"}
Dos sucesos $A$ y $B$ de probabilidad positiva son **independientes** si $P(A \mid B) = P(A)$, es decir, si saber que ha ocurrido $B$ no cambia la probabilidad de $A$. Por la regla del producto, esta condición equivale a
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Si varios sucesos son mutuamente independientes, la probabilidad de que ocurran todos es el producto de sus probabilidades. Las extracciones sucesivas con reemplazamiento y los lanzamientos sucesivos de un dado o de una moneda dan lugar a sucesos independientes. Al lanzar dos dados, la probabilidad de que en el primero salga un $6$ y en el segundo un número par es $\dfrac{1}{6} \cdot \dfrac{1}{2} = \dfrac{1}{12}$. El recuento directo lo confirma, pues los pares favorables son $(6, 2)$, $(6, 4)$ y $(6, 6)$, es decir, $3$ de $36$.
:::

:::attenzione
Dos sucesos incompatibles de probabilidad positiva *nunca* son independientes. Al lanzar un dado, los sucesos $A = \{1, 2\}$ y $B = \{3, 4\}$ son incompatibles, por lo que $P(A \cap B) = 0$. En cambio, $P(A) \cdot P(B) = \dfrac{1}{3} \cdot \dfrac{1}{3} = \dfrac{1}{9}$, así que $A$ y $B$ no son independientes. En efecto, si se sabe que ha ocurrido $B$, la probabilidad de $A$ pasa a ser $0$.
:::

## Teorema de Bayes

:::teorema{#disintegrazione titolo="Fórmula de la probabilidad total"}
Sean $B_1, B_2, \dots, B_n$ sucesos incompatibles dos a dos, de probabilidad positiva, cuya unión es $\Omega$. Se dice que forman una **partición** de $\Omega$. Entonces, para todo suceso $A$ se cumple
$$
P(A) = P(B_1) \cdot P(A \mid B_1) + P(B_2) \cdot P(A \mid B_2) + \dots + P(B_n) \cdot P(A \mid B_n) .
$$
El suceso $A$ es la unión de los sucesos incompatibles $A \cap B_1, \dots, A \cap B_n$. Por tanto, su probabilidad es la suma de las probabilidades de estos sucesos y, por la regla del producto, $P(A \cap B_i) = P(B_i) \cdot P(A \mid B_i)$. Esta fórmula también se conoce como teorema de la probabilidad total.

Por ejemplo, la urna $U_1$ contiene $2$ bolas blancas y $3$ negras, y la urna $U_2$ contiene $4$ blancas y $1$ negra. Se elige una urna lanzando una moneda equilibrada y se extrae una bola. Los sucesos $U_1$ y $U_2$ forman una partición, por lo que
$$
P(\text{blanca}) = \frac{1}{2} \cdot \frac{2}{5} + \frac{1}{2} \cdot \frac{4}{5} = \frac{1}{5} + \frac{2}{5} = \frac{3}{5} .
$$
:::

:::teorema{#teorema-bayes titolo="Teorema de Bayes"}
Sea $B_1, \dots, B_n$ una partición de $\Omega$ y sea $A$ un suceso con $P(A) > 0$. Entonces, para todo $k$ se cumple
$$
P(B_k \mid A) = \frac{P(B_k) \cdot P(A \mid B_k)}{P(B_1) \cdot P(A \mid B_1) + \dots + P(B_n) \cdot P(A \mid B_n)} .
$$
Por la definición de probabilidad condicionada, $P(B_k \mid A) = \dfrac{P(B_k \cap A)}{P(A)}$. Si se expresa el numerador mediante la regla del producto y el denominador mediante la fórmula de la probabilidad total, se obtiene la fórmula de Bayes. El teorema permite calcular, a partir del efecto observado, el suceso $A$, la probabilidad de cada causa $B_k$. En el ejemplo de las dos urnas, si la bola extraída es blanca, la probabilidad de que proceda de $U_2$ es
$$
P(U_2 \mid \text{blanca}) = \frac{\dfrac{1}{2} \cdot \dfrac{4}{5}}{\dfrac{3}{5}} = \frac{\dfrac{2}{5}}{\dfrac{3}{5}} = \frac{2}{3} .
$$
:::

:::esempio{titolo="Una prueba diagnóstica"}
Una enfermedad afecta al $1\%$ de la población. Una prueba da positivo en el $90\%$ de las personas enfermas y en el $5\%$ de las sanas. Los sucesos $M$, «la persona está enferma», y $S$, «la persona está sana», forman una partición con $P(M) = 0{,}01$ y $P(S) = 0{,}99$. Por la fórmula de la probabilidad total, la probabilidad de obtener un resultado positivo es
$$
P(+) = 0{,}01 \cdot 0{,}9 + 0{,}99 \cdot 0{,}05 = 0{,}009 + 0{,}0495 = 0{,}0585 .
$$
Por el teorema de Bayes, la probabilidad de que una persona cuyo resultado es positivo esté enferma es
$$
P(M \mid +) = \frac{0{,}009}{0{,}0585} \approx 0{,}154 .
$$
El valor es aproximadamente del $15\%$ porque hay muchas más personas sanas que enfermas y, por tanto, hay más falsos positivos que verdaderos positivos.
:::

## Variables aleatorias discretas

:::definizione{#variabile-aleatoria-discreta titolo="Variable aleatoria discreta"}
Una **variable aleatoria** $X$ asigna un número a cada resultado de un experimento aleatorio. Se dice que es **discreta** si toma un número finito de valores $x_1, x_2, \dots, x_n$ o una sucesión numerable de valores. La **distribución de probabilidad** de $X$ es la lista de sus valores con sus respectivas probabilidades $p_i = P(X = x_i)$. Los sucesos $X = x_i$ son incompatibles y su unión es $\Omega$. Las probabilidades suman uno. En el caso finito,
$$
p_1 + p_2 + \dots + p_n = 1 .
$$
Por ejemplo, se lanzan tres monedas equilibradas de forma independiente y $X$ es el número de caras. Escribimos Ca para cara y Cr para cruz. Hay $8$ casos posibles. En una sola secuencia se obtienen $0$ caras, en tres secuencias se obtiene $1$ cara ($\mathrm{Ca\,Cr\,Cr}$, $\mathrm{Cr\,Ca\,Cr}$ y $\mathrm{Cr\,Cr\,Ca}$), en otras tres se obtienen $2$ caras y en una se obtienen $3$ caras. La distribución es

| $x_i$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $p_i$ | $\dfrac{1}{8}$ | $\dfrac{3}{8}$ | $\dfrac{3}{8}$ | $\dfrac{1}{8}$ |

y la suma de las probabilidades es $1$. En la representación gráfica de la distribución, llamada diagrama de barras, sobre cada valor $x_i$ se dibuja un rectángulo de altura $p_i$.

::grafico{poligoni="-0.35,0 -0.35,0.1250 0.35,0.1250 0.35,0;0.65,0 0.65,0.3750 1.35,0.3750 1.35,0;1.65,0 1.65,0.3750 2.35,0.3750 2.35,0;2.65,0 2.65,0.1250 3.35,0.1250 3.35,0" linee="-0.06,0.125 0.06,0.125;-0.06,0.375 0.06,0.375" etichette="-0.75,0.125,0,125;-0.75,0.375,0,375" xmin=-1 xmax=4 ymin=-0.05 ymax=0.45 nomi="x,p" legenda=0 titolo="Distribución del número de caras en tres lanzamientos de una moneda. Los valores $0$ y $3$ tienen probabilidad $\dfrac{1}{8}$ y los valores $1$ y $2$ tienen probabilidad $\dfrac{3}{8}$"}

:::

:::definizione{#valore-medio titolo="Media"}
La **media** o esperanza matemática de una variable aleatoria discreta $X$ se calcula sumando los productos de cada valor por su probabilidad. Si hay infinitos valores, la media es finita cuando la serie converge absolutamente. En el caso finito se obtiene
$$
M(X) = x_1 p_1 + x_2 p_2 + \dots + x_n p_n .
$$
También se representa por $\mu$. Si se repite el experimento de forma independiente muchas veces, la media de los valores observados de $X$ tiende a aproximarse a $M(X)$. Para el número de caras en tres lanzamientos se obtiene
$$
M(X) = 0 \cdot \frac{1}{8} + 1 \cdot \frac{3}{8} + 2 \cdot \frac{3}{8} + 3 \cdot \frac{1}{8} = \frac{12}{8} = \frac{3}{2} .
$$
La media puede no coincidir con ninguno de los valores de la variable, como ocurre en este caso.
:::

:::osservazione{#gioco-equo titolo="Juego justo"}
En un juego, la ganancia neta $G$ de un jugador es una variable aleatoria. El juego se considera **justo** si $M(G) = 0$. Por ejemplo, se paga $1$ euro por lanzar un dado y se reciben $4$ euros si sale un $6$. La ganancia vale $3$ con probabilidad $\dfrac{1}{6}$ y $-1$ con probabilidad $\dfrac{5}{6}$, por lo que
$$
M(G) = 3 \cdot \frac{1}{6} - 1 \cdot \frac{5}{6} = -\frac{2}{6} = -\frac{1}{3} ,
$$
y el juego es desfavorable para el jugador. Si al salir un $6$ se reciben $6$ euros, la ganancia vale $5$ con probabilidad $\dfrac{1}{6}$ y se obtiene $M(G) = \dfrac{5}{6} - \dfrac{5}{6} = 0$, por lo que el juego es justo.
:::

:::definizione{#varianza titolo="Varianza y desviación típica"}
Sea $\mu = M(X)$. La **varianza** de $X$ es la media de los cuadrados de las distancias de los valores a $\mu$.
$$
\operatorname{var}(X) = (x_1 - \mu)^2 p_1 + (x_2 - \mu)^2 p_2 + \dots + (x_n - \mu)^2 p_n .
$$
La **desviación típica** es $\sigma = \sqrt{\operatorname{var}(X)}$ y se expresa en la misma unidad que $X$. Ambas magnitudes miden la dispersión de los valores de $X$ en torno a la media. También se escribe $\operatorname{var}(X) = \sigma^2$. Para el número de caras en tres lanzamientos, con $\mu = \dfrac{3}{2}$, se tiene
$$
\operatorname{var}(X) = \frac{9}{4} \cdot \frac{1}{8} + \frac{1}{4} \cdot \frac{3}{8} + \frac{1}{4} \cdot \frac{3}{8} + \frac{9}{4} \cdot \frac{1}{8} = \frac{24}{32} = \frac{3}{4} ,
$$
por lo que $\sigma = \dfrac{\sqrt{3}}{2} \approx 0{,}87$.
:::

:::teorema{#calcolo-varianza titolo="Fórmula para calcular la varianza"}
La varianza es igual a la media de los cuadrados menos el cuadrado de la media.
$$
\operatorname{var}(X) = M\big( X^2 \big) - \big[ M(X) \big]^2 ,
\qquad
\text{donde } M\big( X^2 \big) = x_1^2 p_1 + \dots + x_n^2 p_n .
$$
Se desarrolla $(x_i - \mu)^2 = x_i^2 - 2\mu x_i + \mu^2$ en cada término de la definición y se suman los términos. Se obtiene $M\big( X^2 \big) - 2\mu \cdot \mu + \mu^2 \cdot 1$, ya que la suma de los $x_i p_i$ es $\mu$ y la suma de los $p_i$ es $1$. El resultado es $M\big( X^2 \big) - \mu^2$. Con esta fórmula se evita calcular las diferencias $x_i - \mu$, que suelen ser fracciones. Para el número de caras se tiene $M\big( X^2 \big) = \dfrac{0 + 3 + 12 + 9}{8} = 3$, por lo que $\operatorname{var}(X) = 3 - \dfrac{9}{4} = \dfrac{3}{4}$, como al aplicar la definición.
:::

:::osservazione{#trasformazione-lineare titolo="Media y varianza de aX + b"}
Sean $a$ y $b$ dos números reales. A cada resultado de la variable original le corresponde en la variable $aX + b$ el valor transformado $a x_i + b$ con el mismo peso $p_i$. Si varios resultados dan el mismo valor, sus probabilidades se suman. De las definiciones se deduce que
$$
M(aX + b) = a\,M(X) + b ,
\qquad
\operatorname{var}(aX + b) = a^2 \operatorname{var}(X) .
$$
Trasladar todos los valores en la misma cantidad desplaza la media y mantiene inalterada la dispersión. Para el número de caras $X$ y la variable $Y = 2X + 1$ se tiene $M(Y) = 2 \cdot \dfrac{3}{2} + 1 = 4$ y $\operatorname{var}(Y) = 4 \cdot \dfrac{3}{4} = 3$.
:::

## Distribución binomial

:::definizione{#distribuzione-binomiale titolo="Distribución binomial"}
Un ensayo tiene solo dos resultados posibles, el éxito con probabilidad $p$ y el fracaso con probabilidad $q = 1 - p$. Se repite el ensayo $n$ veces de forma independiente y se representa por $X$ el número de éxitos. Entonces, para $k = 0, 1, \dots, n$ se cumple
$$
P(X = k) = \binom{n}{k}\,p^k\,q^{\,n - k} .
$$
Se dice que $X$ sigue una **distribución binomial** de parámetros $n$ y $p$. Por la regla del producto para sucesos independientes, una secuencia concreta de $k$ éxitos y $n - k$ fracasos tiene probabilidad $p^k q^{\,n - k}$. Las $k$ posiciones de los éxitos entre los $n$ ensayos se pueden elegir de $\dbinom{n}{k}$ formas. Como estas secuencias son incompatibles, se suman sus probabilidades.

Por ejemplo, se lanza un dado $4$ veces y $X$ es el número de veces que sale un $6$, con $p = \dfrac{1}{6}$ y $q = \dfrac{5}{6}$. Entonces
$$
P(X = 2) = \binom{4}{2} \left( \frac{1}{6} \right)^2 \left( \frac{5}{6} \right)^2 = 6 \cdot \frac{25}{1296} = \frac{25}{216} \approx 0{,}116 .
$$

::grafico{poligoni="-0.35,0 -0.35,0.0878 0.35,0.0878 0.35,0;0.65,0 0.65,0.2634 1.35,0.2634 1.35,0;1.65,0 1.65,0.3292 2.35,0.3292 2.35,0;2.65,0 2.65,0.2195 3.35,0.2195 3.35,0;3.65,0 3.65,0.0823 4.35,0.0823 4.35,0;4.65,0 4.65,0.0165 5.35,0.0165 5.35,0;5.65,0 5.65,0.0014 6.35,0.0014 6.35,0" linee="-0.08,0.1 0.08,0.1;-0.08,0.2 0.08,0.2;-0.08,0.3 0.08,0.3" etichette="-0.75,0.1,0,1;-0.75,0.2,0,2;-0.75,0.3,0,3" xmin=-1 xmax=7 ymin=-0.04 ymax=0.38 nomi="k,p" legenda=0 titolo="Distribución binomial con $n = 6$ y $p = \dfrac{1}{3}$. El valor más probable es $k = 2$, con probabilidad $\dfrac{80}{243} \approx 0{,}33$"}

:::

:::teorema{#media-varianza-binomiale titolo="Media y varianza de la distribución binomial"}
Si $X$ sigue una distribución binomial de parámetros $n$ y $p$, entonces
$$
M(X) = n p ,
\qquad
\operatorname{var}(X) = n p q ,
\qquad
\sigma = \sqrt{n p q} .
$$
Para $n = 1$, la variable vale $1$ con probabilidad $p$ y $0$ con probabilidad $q$, por lo que $M(X) = p$, $M\big( X^2 \big) = p$ y $\operatorname{var}(X) = p - p^2 = pq$. La demostración para un valor cualquiera de $n$ se estudia en la universidad. Por ejemplo, en $600$ lanzamientos de un dado, el número de veces que sale un $6$ tiene media $600 \cdot \dfrac{1}{6} = 100$ y varianza $600 \cdot \dfrac{1}{6} \cdot \dfrac{5}{6} = \dfrac{250}{3}$, por lo que $\sigma \approx 9{,}13$.
:::

## Distribución de Poisson

:::definizione{#distribuzione-poisson titolo="Distribución de Poisson"}
Sea $\lambda$ un número positivo. Una variable aleatoria $X$ que toma los valores $0, 1, 2, \dots$ sigue una **distribución de Poisson** de parámetro $\lambda$ si
$$
P(X = k) = \frac{\lambda^k}{k!}\,e^{-\lambda} .
$$
Esta distribución permite modelizar el número de sucesos poco frecuentes que ocurren en un intervalo de tiempo o en una región del espacio cuando se producen de forma independiente a un ritmo constante y su número medio es $\lambda$. Son ejemplos de este tipo el número de llamadas que recibe una centralita en un minuto, el de desintegraciones de una fuente radiactiva en un segundo y el de defectos en un metro de tela. La suma de todas las probabilidades es $1$. Para comprobarlo se necesitan las series, que se estudian en la universidad.

Por ejemplo, si las llamadas a una centralita siguen un proceso de Poisson con una media de $2$ llamadas por minuto, la probabilidad de no recibir ninguna llamada en un minuto es $P(X = 0) = e^{-2} \approx 0{,}135$ y la de recibir exactamente $3$ llamadas es
$$
P(X = 3) = \frac{2^3}{3!}\,e^{-2} = \frac{4}{3}\,e^{-2} \approx 0{,}180 .
$$

::grafico{poligoni="-0.35,0 -0.35,0.1353 0.35,0.1353 0.35,0;0.65,0 0.65,0.2707 1.35,0.2707 1.35,0;1.65,0 1.65,0.2707 2.35,0.2707 2.35,0;2.65,0 2.65,0.1804 3.35,0.1804 3.35,0;3.65,0 3.65,0.0902 4.35,0.0902 4.35,0;4.65,0 4.65,0.0361 5.35,0.0361 5.35,0;5.65,0 5.65,0.0120 6.35,0.0120 6.35,0;6.65,0 6.65,0.0034 7.35,0.0034 7.35,0" linee="-0.08,0.1 0.08,0.1;-0.08,0.2 0.08,0.2" etichette="-0.8,0.1,0,1;-0.8,0.2,0,2" xmin=-1 xmax=8 ymin=-0.03 ymax=0.32 nomi="k,p" legenda=0 titolo="Distribución de Poisson con $\lambda = 2$. Los valores $k = 1$ y $k = 2$ tienen la misma probabilidad $2e^{-2} \approx 0{,}27$. Para valores grandes de $k$, las probabilidades se hacen muy pequeñas"}

:::

:::teorema{#media-varianza-poisson titolo="Media y varianza de la distribución de Poisson"}
Si $X$ sigue una distribución de Poisson de parámetro $\lambda$, entonces
$$
M(X) = \lambda ,
\qquad
\operatorname{var}(X) = \lambda ,
\qquad
\sigma = \sqrt{\lambda} .
$$
El parámetro $\lambda$ es, por tanto, el número medio de sucesos y se obtiene a partir de los datos del problema. La demostración se estudia en la universidad. En el ejemplo de la centralita, el número de llamadas en un minuto tiene media $2$ y desviación típica $\sqrt{2} \approx 1{,}41$, y el número de llamadas en $5$ minutos sigue una distribución de Poisson con $\lambda = 10$.
:::

:::osservazione{#approssimazione-poisson titolo="Aproximación de la distribución binomial mediante la de Poisson"}
Si $n$ es grande y $p$ es pequeño, las probabilidades de la distribución binomial de parámetros $n$ y $p$ son muy próximas a las de la distribución de Poisson con $\lambda = n p$. El cálculo con la fórmula de Poisson es más sencillo porque evita los números combinatorios con $n$ grande. Por ejemplo, si el $0{,}4\%$ de las piezas que fabrica una máquina son defectuosas, para un lote de $500$ piezas se tiene $\lambda = 500 \cdot 0{,}004 = 2$. La probabilidad de que el lote no contenga piezas defectuosas es $0{,}996^{500} \approx 0{,}1348$ con la distribución binomial y $e^{-2} \approx 0{,}1353$ con la de Poisson.
:::

## Variables aleatorias continuas

:::definizione{#densita-probabilita titolo="Variable aleatoria continua y densidad de probabilidad"}
En este tema se estudian variables aleatorias **continuas** que pueden tomar cualquier valor de un intervalo, como ocurre con un tiempo de espera o una longitud. En los casos que estudiaremos, la distribución se describe mediante una **función de densidad de probabilidad**, es decir, una función $f$ tal que
$$
\begin{cases}
f(x) \geq 0 \quad \text{para todo } x , \\[4pt]
\displaystyle\int_{-\infty}^{+\infty} f(x)\,dx = 1 .
\end{cases}
$$
La probabilidad de que $X$ esté comprendida entre $a$ y $b$ es el área bajo la gráfica de $f$ en $[a, b]$.
$$
P(a \leq X \leq b) = \int_a^b f(x)\,dx .
$$
Las integrales sobre intervalos no acotados son integrales impropias, que se estudian en el tema de las integrales definidas, las áreas y los volúmenes. Por ejemplo, la función que vale $\dfrac{x}{2}$ para $0 \leq x \leq 2$ y $0$ en el resto de la recta es una función de densidad porque nunca es negativa y $\displaystyle\int_0^2 \frac{x}{2}\,dx = \left[ \frac{x^2}{4} \right]_0^2 = 1$. Para esta densidad se tiene
$$
P(1 \leq X \leq 2) = \int_1^2 \frac{x}{2}\,dx = \left[ \frac{x^2}{4} \right]_1^2 = 1 - \frac{1}{4} = \frac{3}{4} .
$$

::grafico{f="x<0||x>2?0:x/2" area="x/2;0;1;2" segmenti="2,0,2,1" xmin=-1 xmax=3 ymin=-0.2 ymax=1.4 legenda="y = f(x)" titolo="Función de densidad que vale $\dfrac{x}{2}$ en $[0, 2]$ y $0$ en el resto de la recta. El área coloreada entre $x = 1$ y $x = 2$ es $P(1 \leq X \leq 2) = \dfrac{3}{4}$ y el área total es $1$"}

:::

:::attenzione
Para una variable continua, la probabilidad de obtener un valor concreto es nula porque $P(X = a) = \displaystyle\int_a^a f(x)\,dx = 0$. Por tanto, $P(a \leq X \leq b) = P(a < X < b)$ e incluir o excluir los extremos no cambia el resultado. Además, el valor $f(x)$ *no* es una probabilidad y puede ser mayor que $1$. Por ejemplo, la función que vale $2$ en $\left[ 0, \dfrac{1}{2} \right]$ y $0$ en el resto de la recta es una función de densidad porque el área del rectángulo es $2 \cdot \dfrac{1}{2} = 1$.
:::

:::definizione{#funzione-ripartizione titolo="Función de distribución"}
La **función de distribución** de una variable aleatoria continua $X$ con densidad $f$ es
$$
F(x) = P(X \leq x) = \int_{-\infty}^{x} f(t)\,dt .
$$
Es una función integral. Por el teorema fundamental del cálculo integral, $F'(x) = f(x)$ en los puntos en los que $f$ es continua. Con la función de distribución se obtiene $P(a \leq X \leq b) = F(b) - F(a)$. Para la densidad $\dfrac{x}{2}$ en $[0, 2]$ se tiene $F(x) = 0$ si $x < 0$, $F(x) = \dfrac{x^2}{4}$ si $0 \leq x \leq 2$ y $F(x) = 1$ si $x > 2$. Por ejemplo, $P(X \leq 1) = F(1) = \dfrac{1}{4}$.
:::

:::definizione{#media-varianza-continua titolo="Media y varianza de una variable continua"}
Para una variable aleatoria continua con densidad $f$, la media y la varianza se definen como en el caso discreto, sustituyendo la suma por una integral, siempre que las integrales correspondientes converjan.
$$
M(X) = \int_{-\infty}^{+\infty} x\,f(x)\,dx ,
\qquad
\operatorname{var}(X) = \int_{-\infty}^{+\infty} (x - \mu)^2 f(x)\,dx = \int_{-\infty}^{+\infty} x^2 f(x)\,dx - \mu^2 .
$$
La segunda expresión de la varianza se deduce del mismo modo que la fórmula para calcular la varianza en el caso discreto. Para la densidad $\dfrac{x}{2}$ en $[0, 2]$ se tiene
$$
M(X) = \int_0^2 \frac{x^2}{2}\,dx = \frac{8}{6} = \frac{4}{3} ,
\qquad
\int_0^2 \frac{x^3}{2}\,dx = \frac{16}{8} = 2 ,
$$
por lo que $\operatorname{var}(X) = 2 - \dfrac{16}{9} = \dfrac{2}{9}$ y $\sigma = \dfrac{\sqrt{2}}{3} \approx 0{,}47$.
:::

## Distribuciones uniforme y exponencial

:::definizione{#distribuzione-uniforme titolo="Distribución uniforme"}
Una variable aleatoria sigue una **distribución uniforme** en el intervalo $[a, b]$ si su densidad vale $\dfrac{1}{b - a}$ en $[a, b]$ y $0$ en el resto de la recta. La densidad es constante, por lo que los intervalos de igual longitud contenidos en $[a, b]$ tienen la misma probabilidad. Para $a \leq c \leq d \leq b$ se cumple
$$
P(c \leq X \leq d) = \frac{d - c}{b - a} .
$$
Aplicando las fórmulas de la media y la varianza de una variable continua se obtiene
$$
M(X) = \frac{a + b}{2} ,
\qquad
\operatorname{var}(X) = \frac{(b - a)^2}{12} .
$$
Por ejemplo, un tren de metro pasa cada $8$ minutos y una persona llega a la estación en un instante elegido al azar de manera uniforme entre dos trenes consecutivos. Su tiempo de espera $X$, en minutos, sigue una distribución uniforme en $[0, 8]$. La probabilidad de esperar como máximo $3$ minutos es $\dfrac{3}{8}$, la espera media es de $4$ minutos y la desviación típica es de $\sqrt{\dfrac{64}{12}} = \dfrac{4}{\sqrt{3}} \approx 2{,}31$ minutos.

::grafico{f="x<0||x>8?0:1/8" area="1/8;0;0;3" segmenti="0,0,0,0.125;8,0,8,0.125" xmin=-2 xmax=10 ymin=-0.03 ymax=0.2 nomi="x,y" legenda="y = f(x)" titolo="Densidad uniforme en $[0, 8]$, de altura $\dfrac{1}{8}$. El área coloreada es $P(0 \leq X \leq 3) = \dfrac{3}{8}$"}

:::

:::definizione{#distribuzione-esponenziale titolo="Distribución exponencial"}
Sea $\lambda$ un número positivo. Una variable aleatoria sigue una **distribución exponencial** de parámetro $\lambda$ si su densidad vale $\lambda\,e^{-\lambda x}$ para $x \geq 0$ y $0$ para $x < 0$. Describe tiempos de espera y duraciones, como el tiempo que transcurre hasta que falla un componente o se desintegra un núcleo. Para $t \geq 0$, al calcular la integral impropia se obtiene
$$
P(X > t) = \int_t^{+\infty} \lambda\,e^{-\lambda x}\,dx = \lim_{c \to +\infty} \Big[ -e^{-\lambda x} \Big]_t^c = e^{-\lambda t} ,
$$
por lo que la función de distribución vale $F(t) = 1 - e^{-\lambda t}$ para tiempos no negativos y cero para tiempos negativos. La media y la varianza son
$$
M(X) = \frac{1}{\lambda} ,
\qquad
\operatorname{var}(X) = \frac{1}{\lambda^2} ,
$$
y se calculan integrando por partes. Por ejemplo, si la duración en minutos de una llamada telefónica sigue una distribución exponencial con una duración media de $1$ minuto, entonces $\lambda = 1$. La probabilidad de que una llamada dure más de $2$ minutos es $e^{-2} \approx 0{,}135$ y la de que dure como máximo $1$ minuto es $1 - e^{-1} \approx 0{,}632$.

::grafico{f="x<0?0:exp(-x)" area="exp(-x);0;0;1" xmin=-1 xmax=5 ymin=-0.2 ymax=1.3 legenda="y = f(x)" titolo="Densidad exponencial con $\lambda = 1$. El área coloreada es $P(X \leq 1) = 1 - e^{-1} \approx 0{,}632$"}

:::

:::osservazione{#assenza-memoria titolo="Falta de memoria"}
Para una variable con distribución exponencial y para $s, t \geq 0$ se cumple
$$
P(X > s + t \mid X > s) = \frac{P(X > s + t)}{P(X > s)} = \frac{e^{-\lambda (s + t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(X > t) ,
$$
donde se ha utilizado que el suceso $X > s + t$ está contenido en el suceso $X > s$. En otras palabras, un componente que ya ha funcionado durante un tiempo $s$ tiene la misma probabilidad que uno nuevo de seguir funcionando durante un tiempo adicional $t$. En el ejemplo de las llamadas, la probabilidad de que una llamada que ya lleva $3$ minutos supere los $5$ minutos es $e^{-2}$, la misma que tiene una llamada recién iniciada de superar los $2$ minutos.
:::

## Distribución normal

:::definizione{#distribuzione-normale titolo="Distribución normal"}
Sean $\mu$ un número real y $\sigma$ un número positivo. Una variable aleatoria sigue una **distribución normal** o gaussiana de parámetros $\mu$ y $\sigma$ si su densidad es
$$
f(x) = \frac{1}{\sigma \sqrt{2\pi}}\,e^{-\frac{(x - \mu)^2}{2\sigma^2}} .
$$
La media es $\mu$ y la desviación típica es $\sigma$. Al estudiar la función se obtiene una gráfica en forma de campana con las siguientes propiedades.

- La gráfica es simétrica respecto de la recta $x = \mu$.
- El máximo se alcanza en $x = \mu$ y vale $\dfrac{1}{\sigma \sqrt{2\pi}}$.
- Los puntos de inflexión se encuentran en $x = \mu - \sigma$ y $x = \mu + \sigma$.
- El eje $x$ es una asíntota horizontal cuando $x \to \pm\infty$.

Al aumentar $\sigma$, la campana se hace más baja y más ancha, pues el área bajo la gráfica se mantiene igual a $1$. Muchas magnitudes que se miden, como la estatura de las personas o los errores de medida, tienen una distribución próxima a la normal.

::grafico{f="exp(-x^2/2)/sqrt(2*pi);exp(-x^2/8)/(2*sqrt(2*pi))" punti="-1,0.242,pieno;1,0.242,pieno" xmin=-6 xmax=6 ymin=-0.05 ymax=0.5 legenda="\mu = 0,\ \sigma = 1;\mu = 0,\ \sigma = 2" titolo="Densidades normales con $\mu = 0$. Para $\sigma = 2$ la campana es más baja y más ancha que para $\sigma = 1$. Los puntos señalados son los puntos de inflexión $x = \pm 1$ de la curva con $\sigma = 1$"}

:::

:::definizione{#normale-standard titolo="Normal estándar y valores tabulados"}
La distribución normal con $\mu = 0$ y $\sigma = 1$ se llama **normal estándar** y su variable se representa por $Z$. Su función de distribución se representa mediante
$$
\Phi(z) = P(Z \leq z) = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}}\,e^{-\frac{t^2}{2}}\,dt .
$$
La función $e^{-\frac{t^2}{2}}$ no tiene una primitiva que pueda expresarse mediante funciones elementales, por lo que los valores de $\Phi$ se consultan en una tabla. Estos son algunos valores redondeados a cuatro decimales. En los cálculos siguientes se emplean estas aproximaciones.

| $z$ | $0$ | $0{,}5$ | $1$ | $1{,}5$ | $1{,}645$ | $1{,}96$ | $2$ | $2{,}5$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\Phi(z)$ | $0{,}5000$ | $0{,}6915$ | $0{,}8413$ | $0{,}9332$ | $0{,}9500$ | $0{,}9750$ | $0{,}9772$ | $0{,}9938$ | $0{,}9987$ |

La tabla solo contiene valores no negativos de $z$. La gráfica de la densidad es simétrica respecto del eje $y$, por lo que el área a la izquierda de $-z$ es igual al área a la derecha de $z$. Por tanto,
$$
\Phi(-z) = 1 - \Phi(z) ,
\qquad
P(a \leq Z \leq b) = \Phi(b) - \Phi(a) .
$$
Por ejemplo, $P(Z \leq -1) = 1 - 0{,}8413 = 0{,}1587$ y $P(-1 \leq Z \leq 2) = 0{,}9772 - 0{,}1587 = 0{,}8185$.
:::

:::teorema{#standardizzazione titolo="Tipificación"}
Si $X$ sigue una distribución normal de parámetros $\mu$ y $\sigma$, la variable
$$
Z = \frac{X - \mu}{\sigma}
$$
sigue una distribución normal estándar. En consecuencia, para todo $x$ se cumple
$$
P(X \leq x) = \Phi\left( \frac{x - \mu}{\sigma} \right) .
$$
El número $z = \dfrac{x - \mu}{\sigma}$ indica a cuántas desviaciones típicas se encuentra el valor $x$ por encima o por debajo de la media. Gracias a la tipificación, basta una sola tabla para todas las distribuciones normales. La demostración se estudia en la universidad. Por ejemplo, las estaturas de los alumnos de un centro escolar siguen una distribución normal con $\mu = 170\,\mathrm{cm}$ y $\sigma = 8\,\mathrm{cm}$. Entonces
$$
P(X \leq 178) = \Phi\left( \frac{178 - 170}{8} \right) = \Phi(1) = 0{,}8413 ,
$$
$$
P(162 \leq X \leq 186) = \Phi(2) - \Phi(-1) = 0{,}9772 - 0{,}1587 = 0{,}8185 .
$$

::grafico{f="exp(-x^2/2)/sqrt(2*pi)" area="exp(-x^2/2)/sqrt(2*pi);0;-1;2" xmin=-4 xmax=4 ymin=-0.05 ymax=0.5 nomi="z,y" legenda="y = \frac{1}{\sqrt{2\pi}}\,e^{-\frac{z^2}{2}}" titolo="Al aplicar la tipificación $z = \dfrac{x - 170}{8}$, las estaturas $162$ y $186$ se transforman en $z = -1$ y $z = 2$. El área coloreada bajo la curva de densidad de la normal estándar es $\Phi(2) - \Phi(-1) = 0{,}8185$"}

:::

:::esempio{titolo="De la probabilidad al valor"}
La tabla también permite resolver el problema inverso. En el ejemplo de las estaturas se busca la estatura $h$ que solo supera el $5\%$ de los alumnos, es decir, tal que $P(X \leq h) = 0{,}95$. Según la tabla, $\Phi(1{,}645) = 0{,}9500$, por lo que
$$
\frac{h - 170}{8} = 1{,}645 ,
\qquad
h = 170 + 1{,}645 \cdot 8 \approx 183{,}2\,\mathrm{cm} .
$$
:::

:::osservazione{#regola-tre-sigma titolo="Regla de las tres sigmas"}
Mediante la tipificación y la tabla se obtienen las probabilidades de que una variable normal se aleje de la media menos de una, dos o tres desviaciones típicas.
$$
\begin{aligned}
P(\mu - \sigma \leq X \leq \mu + \sigma) &= 2\,\Phi(1) - 1 \approx 0{,}683 , \\[4pt]
P(\mu - 2\sigma \leq X \leq \mu + 2\sigma) &= 2\,\Phi(2) - 1 \approx 0{,}954 , \\[4pt]
P(\mu - 3\sigma \leq X \leq \mu + 3\sigma) &= 2\,\Phi(3) - 1 \approx 0{,}997 .
\end{aligned}
$$
En efecto, para valores no negativos de la abscisa tipificada se cumple por simetría $P(-z \leq Z \leq z) = \Phi(z) - \big( 1 - \Phi(z) \big) = 2\,\Phi(z) - 1$. En el ejemplo de las estaturas, aproximadamente el $68\%$ de los alumnos mide entre $162$ y $178\,\mathrm{cm}$ y casi todos miden entre $146$ y $194\,\mathrm{cm}$.
:::
