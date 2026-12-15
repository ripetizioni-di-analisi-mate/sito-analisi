---
titolo: "Combinatoria"
sommario: "Cómo contar de cuántas maneras se puede hacer una elección sin enumerarlas todas. Del principio fundamental del recuento y los diagramas de árbol a los problemas de anagramas, comités, códigos y apretones de manos, pasando por las variaciones, las permutaciones, las combinaciones, los coeficientes binomiales, el triángulo de Tartaglia y el binomio de Newton."
---

## Principio fundamental del recuento

:::teorema{#principio-fondamentale titolo="Principio fundamental del recuento"}
La combinatoria sirve para contar de cuántas maneras se puede hacer una elección sin tener que enumerar todos los casos. Muchas elecciones se hacen en varias etapas sucesivas, por ejemplo, primero se elige la camiseta y luego los pantalones. El principio fundamental indica cómo combinar el número de posibilidades de cada etapa.

Una elección se realiza en $k$ etapas sucesivas. La primera etapa puede realizarse de $n_1$ maneras y la segunda de $n_2$ maneras, sea cual sea el resultado de la primera. Así se continúa hasta la etapa $k$, que puede realizarse de $n_k$ maneras, sean cuales sean los resultados de las etapas anteriores. Entonces la elección completa puede realizarse de
$$
n_1 \cdot n_2 \cdot \ldots \cdot n_k
$$
maneras. Por ejemplo, con $3$ camisetas y $2$ pantalones se forman $3 \cdot 2 = 6$ conjuntos, porque cada una de las $3$ camisetas se puede combinar con cualquiera de los dos pantalones.
:::

:::definizione{#diagramma-albero titolo="Diagrama de árbol"}
Un **diagrama de árbol** representa una elección en varias etapas. De un punto inicial, llamado *raíz*, salen tantas ramas como maneras hay de realizar la primera etapa. Del extremo de cada una de esas ramas salen tantas ramas como maneras hay de realizar la segunda etapa, y así sucesivamente. Cada recorrido desde la raíz hasta un extremo final, llamado *hoja*, corresponde a una elección completa, de modo que el número de elecciones es igual al número de hojas.

Con las camisetas $M_1$, $M_2$ y $M_3$ y los pantalones $P_1$ y $P_2$, de la raíz salen $3$ ramas y de cada una de ellas salen $2$ ramas. Hay, por tanto, $3 \cdot 2 = 6$ hojas, como indica el principio fundamental.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,2;0,0 3,0;0,0 3,-2;3,2 6,2.6;3,2 6,1.4;3,0 6,0.6;3,0 6,-0.6;3,-2 6,-1.4;3,-2 6,-2.6" punti="0,0,pieno;3,2,pieno;3,0,pieno;3,-2,pieno;6,2.6,pieno;6,1.4,pieno;6,0.6,pieno;6,-0.6,pieno;6,-1.4,pieno;6,-2.6,pieno" etichette="2.8,2.45,M₁;2.8,0.45,M₂;2.8,-1.55,M₃;7,2.6,M₁ P₁;7,1.4,M₁ P₂;7,0.6,M₂ P₁;7,-0.6,M₂ P₂;7,-1.4,M₃ P₁;7,-2.6,M₃ P₂" xmin=-0.5 xmax=8 ymin=-3.2 ymax=3.2 titolo="Diagrama de árbol de los conjuntos que se pueden formar con $3$ camisetas y $2$ pantalones. De cada camiseta salen $2$ ramas, por lo que hay $3 \cdot 2 = 6$ hojas"}

El árbol también se utiliza cuando el número de ramas cambia de un nodo a otro. En ese caso, las hojas se cuentan rama por rama.
:::

:::esempio{titolo="Un menú en tres etapas"}
Un restaurante ofrece $4$ primeros platos, $5$ segundos y $3$ postres. Un menú consta de un primer plato, un segundo y un postre. Cada etapa se puede realizar de un número fijo de maneras, independientemente de las elecciones anteriores. Por el principio fundamental, el número de menús es
$$
4 \cdot 5 \cdot 3 = 60 .
$$
Si se puede prescindir del postre, la tercera etapa tiene $4$ resultados posibles, elegir uno de los tres postres o no tomar ninguno. En ese caso, el número de menús pasa a ser $4 \cdot 5 \cdot 4 = 80$.
:::

:::teorema{#principio-somma titolo="Principio de la suma"}
A veces los casos posibles se dividen en grupos que no tienen casos en común. Entonces el número total de casos es la suma de los números de casos de cada grupo. En símbolos, se denota por $|A|$ el número de elementos de un conjunto finito $A$. Si $A$ y $B$ son conjuntos finitos *disjuntos*, es decir, si $A \cap B = \varnothing$, se cumple que
$$
|A \cup B| = |A| + |B| .
$$
Por ejemplo, para ir de una ciudad a otra hay $3$ trenes directos y $2$ autobuses. Quien elige un único medio de transporte tiene $3 + 2 = 5$ posibilidades, ya que el viaje no puede hacerse a la vez en tren y en autobús.
:::

:::esempio{titolo="Suma y producto en un mismo problema"}
Contemos las siglas de una, dos o tres letras elegidas entre $A$, $B$ y $C$, con repetición. Las siglas de distinta longitud forman grupos disjuntos, así que se cuentan por separado y después se suman los resultados. Para cada longitud, cada posición puede ocuparse de $3$ maneras. Por el principio fundamental, hay $3$ siglas de una letra, $3 \cdot 3 = 9$ de dos letras y $3 \cdot 3 \cdot 3 = 27$ de tres letras. Por el principio de la suma, el número total de siglas es
$$
3 + 9 + 27 = 39 .
$$
:::

:::attenzione
El principio fundamental se aplica cuando el número de resultados posibles de cada etapa es independiente del resultado de las etapas anteriores. Se lanza una moneda. Si sale cara ($T$, por la palabra italiana testa), se lanza un dado. Si sale cruz ($C$, por la palabra italiana croce), se vuelve a lanzar la moneda. La segunda etapa tiene $6$ resultados posibles después de cara y $2$ después de cruz, por lo que el producto $2 \cdot 6$ da un resultado incorrecto. Se cuentan las hojas del árbol rama por rama y se obtienen $6 + 2 = 8$ resultados.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,1.5;0,0 3,-2.2;3,1.5 6,3.5;3,1.5 6,2.7;3,1.5 6,1.9;3,1.5 6,1.1;3,1.5 6,0.3;3,1.5 6,-0.5;3,-2.2 6,-1.7;3,-2.2 6,-2.7" punti="0,0,pieno;3,1.5,pieno;3,-2.2,pieno;6,3.5,pieno;6,2.7,pieno;6,1.9,pieno;6,1.1,pieno;6,0.3,pieno;6,-0.5,pieno;6,-1.7,pieno;6,-2.7,pieno" etichette="2.8,1.95,T;2.8,-1.75,C;6.4,3.5,1;6.4,2.7,2;6.4,1.9,3;6.4,1.1,4;6.4,0.3,5;6.4,-0.5,6;6.4,-1.7,T;6.4,-2.7,C" xmin=-0.5 xmax=7.2 ymin=-3.2 ymax=4 titolo="Después de cara salen $6$ ramas y después de cruz salen $2$, por lo que hay $6 + 2 = 8$ resultados"}

:::

:::osservazione{#insiemi-non-disgiunti titolo="Grupos con casos en común"}
Si dos grupos tienen casos en común, la suma $|A| + |B|$ cuenta dos veces los elementos de $A \cap B$. Para corregir el recuento se resta una vez el número de esos elementos
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
De los números del $1$ al $30$, los divisibles por $2$ son $15$, los divisibles por $3$ son $10$ y los divisibles por ambos, es decir, por $6$, son $5$. Por tanto, el número de enteros divisibles por $2$ o por $3$ es $15 + 10 - 5 = 20$.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:10;ab:5;b:5" titolo="Entre los números del $1$ al $30$, el conjunto $A$ contiene los $15$ múltiplos de $2$ y el conjunto $B$, los $10$ múltiplos de $3$. Los $5$ múltiplos de $6$ están en $A \cap B$, por lo que $|A \cup B| = 10 + 5 + 5 = 20$"}

:::

## Variaciones sin repetición

:::definizione{#disposizioni-semplici titolo="Variaciones sin repetición"}
En muchos problemas se pide elegir varios objetos y ordenarlos, como sucede con los tres primeros clasificados de una carrera. Consideremos $n$ objetos distintos y un número natural $k$ con $1 \leq k \leq n$. Una **variación sin repetición** de $n$ objetos tomados de $k$ en $k$ es una secuencia ordenada de objetos elegidos entre los $n$ disponibles, todos distintos entre sí. Dos variaciones son distintas si contienen objetos diferentes o si contienen los mismos objetos en distinto orden. El número de variaciones sin repetición se denota por $D_{n,k}$.

Con las letras $A$, $B$ y $C$ y para $k = 2$, las variaciones sin repetición son
$$
AB, \quad AC, \quad BA, \quad BC, \quad CA, \quad CB ,
$$
por lo que $D_{3,2} = 6$. Las secuencias $AB$ y $BA$ son distintas porque contienen las mismas letras en distinto orden.

::grafico{assi=0 uguale=1 legenda=0 linee="0,0 3,2.2;0,0 3,0;0,0 3,-2.2;3,2.2 6,2.7;3,2.2 6,1.7;3,0 6,0.5;3,0 6,-0.5;3,-2.2 6,-1.7;3,-2.2 6,-2.7" punti="0,0,pieno;3,2.2,pieno;3,0,pieno;3,-2.2,pieno;6,2.7,pieno;6,1.7,pieno;6,0.5,pieno;6,-0.5,pieno;6,-1.7,pieno;6,-2.7,pieno" etichette="2.8,2.65,A;2.8,0.45,B;2.8,-1.75,C;6.6,2.7,AB;6.6,1.7,AC;6.6,0.5,BA;6.6,-0.5,BC;6.6,-1.7,CA;6.6,-2.7,CB" xmin=-0.5 xmax=7.5 ymin=-3.2 ymax=3.2 titolo="Árbol de las variaciones sin repetición de $A$, $B$ y $C$ en grupos de $2$. La primera letra se elige de $3$ maneras y la segunda entre las $2$ restantes, por lo que $D_{3,2} = 3 \cdot 2 = 6$"}

:::

::::teorema{#numero-disposizioni-semplici titolo="Número de variaciones sin repetición"}
Para $1 \leq k \leq n$, el número de variaciones sin repetición de $n$ objetos en grupos de $k$ es el producto de $k$ números naturales consecutivos en orden decreciente a partir de $n$
$$
D_{n,k} = n \cdot (n - 1) \cdot (n - 2) \cdot \ldots \cdot (n - k + 1) .
$$
Por ejemplo, en una carrera con $10$ atletas, el número de podios posibles, es decir, de ternas ordenadas de oro, plata y bronce, es $D_{10,3} = 10 \cdot 9 \cdot 8 = 720$. El último factor es $n - k + 1 = 10 - 3 + 1 = 8$.

:::dimostrazione
La idea es ocupar las $k$ posiciones de la secuencia una a una y aplicar el principio fundamental. La primera posición puede ocuparla cualquiera de los $n$ objetos, así que hay $n$ posibilidades. Como los objetos deben ser distintos, para la segunda posición quedan $n - 1$ objetos, sea cual sea el primero. Para la tercera posición quedan $n - 2$, y así sucesivamente. Antes de ocupar la posición $k$ ya se han utilizado $k - 1$ objetos, de modo que quedan $n - (k - 1) = n - k + 1$. El número de resultados posibles de cada etapa no depende de las elecciones anteriores, así que, por el principio fundamental, el número de secuencias es $n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)$.
:::
::::

:::esempio{titolo="Números de tres cifras distintas"}
Contemos los números naturales de tres cifras cuyas cifras son todas distintas. La cifra de las centenas debe ser distinta de $0$, pues de lo contrario el número tendría como máximo dos cifras. Por tanto, se elige de $9$ maneras. La cifra de las decenas es distinta de la de las centenas y puede ser $0$, por lo que se elige entre $9$ cifras. La cifra de las unidades es distinta de las dos ya utilizadas, por lo que se elige entre $8$ cifras. Por el principio fundamental, el número de posibilidades es
$$
9 \cdot 9 \cdot 8 = 648 .
$$
El resultado coincide con $D_{10,3} - D_{9,2} = 720 - 72 = 648$ porque de las $720$ secuencias de tres cifras distintas se eliminan las $72$ que empiezan por $0$.
:::

## Variaciones con repetición

:::definizione{#disposizioni-ripetizione titolo="Variaciones con repetición"}
En un código PIN, la misma cifra puede aparecer varias veces. Consideremos $n$ objetos distintos y un número natural $k \geq 1$. Una **variación con repetición** de $n$ objetos tomados de $k$ en $k$ es una secuencia ordenada de objetos elegidos entre los $n$ disponibles en la que cada objeto puede aparecer varias veces. El número de variaciones con repetición se denota por $D'_{n,k}$. Como los objetos se pueden repetir, la longitud $k$ de la secuencia puede incluso ser mayor que $n$.

Con las letras $A$ y $B$ y para $k = 3$, las variaciones con repetición son
$$
AAA, \quad AAB, \quad ABA, \quad ABB, \quad BAA, \quad BAB, \quad BBA, \quad BBB ,
$$
por lo que $D'_{2,3} = 8$.
:::

::::teorema{#numero-disposizioni-ripetizione titolo="Número de variaciones con repetición"}
Para todo $n \geq 1$ y todo $k \geq 1$ se cumple que
$$
D'_{n,k} = n^k .
$$
Por ejemplo, el número de códigos PIN de $4$ cifras, con el $0$ permitido también en la primera posición, es $D'_{10,4} = 10^4 = 10\,000$. El número de secuencias de resultados de $3$ lanzamientos de un dado es $D'_{6,3} = 6^3 = 216$.

:::dimostrazione
Se ocupan las $k$ posiciones una a una. Cada objeto se puede repetir, por lo que cada posición puede ocuparse de $n$ maneras, sean cuales sean los objetos colocados en las posiciones anteriores. Por el principio fundamental, el número de secuencias es $n \cdot n \cdot \ldots \cdot n$, con $k$ factores, es decir, $n^k$.
:::
::::

:::attenzione
En la fórmula $n^k$, la base es el número de resultados posibles en *cada* posición y el exponente es el número de posiciones. En $4$ lanzamientos de un dado, cada lanzamiento tiene $6$ resultados posibles, por lo que el número de secuencias es $6^4 = 1296$. En cambio, el número $4^6 = 4096$ cuenta las secuencias de $6$ posiciones con $4$ resultados posibles en cada una.
:::

:::esempio{titolo="Códigos con letras y cifras"}
Una contraseña está formada por $3$ letras elegidas de un alfabeto de $26$ letras, seguidas de $2$ cifras. Tanto las letras como las cifras se pueden repetir. Las letras forman una variación con repetición de $26$ objetos en grupos de $3$ y las cifras, una variación con repetición de $10$ objetos en grupos de $2$. Por el principio fundamental, el número de contraseñas es
$$
26^3 \cdot 10^2 = 17\,576 \cdot 100 = 1\,757\,600 .
$$
Si las $3$ letras deben ser distintas, la parte de las letras pasa a ser una variación sin repetición y el número de contraseñas es $D_{26,3} \cdot 10^2 = 26 \cdot 25 \cdot 24 \cdot 100 = 1\,560\,000$.
:::

:::osservazione{#numero-sottoinsiemi titolo="Número de subconjuntos de un conjunto"}
Sea $S$ un conjunto de $n$ elementos. Para determinar un subconjunto de $S$ se responde sí o no a la pregunta «¿Pertenece este elemento al subconjunto?» para cada uno de los $n$ elementos. Las secuencias de $n$ respuestas son variaciones con repetición de $2$ objetos en grupos de $n$, de modo que el número de subconjuntos de $S$, incluidos el conjunto vacío y el propio $S$, es
$$
D'_{2,n} = 2^n .
$$
Para $S = \{a, b, c\}$ se obtienen $2^3 = 8$ subconjuntos, que son $\varnothing$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a, b\}$, $\{a, c\}$, $\{b, c\}$ y $\{a, b, c\}$. El mismo número se obtiene con el binomio de Newton.
:::

## Permutaciones sin repetición y factorial

:::definizione{#permutazioni-semplici titolo="Permutaciones sin repetición"}
Cuando se ordenan *todos* los objetos disponibles, por ejemplo, $5$ libros en un estante, la secuencia contiene cada objeto una sola vez. Una **permutación sin repetición** de $n$ objetos distintos es una variación sin repetición de $n$ objetos en grupos de $n$, es decir, una ordenación de los $n$ objetos. El número de permutaciones sin repetición se denota por $P_n$. Las permutaciones de las letras $A$, $B$ y $C$ son
$$
ABC, \quad ACB, \quad BAC, \quad BCA, \quad CAB, \quad CBA ,
$$
por lo que $P_3 = 6$.
:::

:::definizione{#fattoriale titolo="Factorial"}
Para un número natural $n \geq 1$, el **factorial** de $n$, que se lee «$n$ factorial», es el producto de los números naturales desde $1$ hasta $n$
$$
n! = n \cdot (n - 1) \cdot \ldots \cdot 2 \cdot 1 .
$$
Además, se define $0! = 1$. La razón de esta elección se verá en la fórmula de las variaciones expresada con factoriales. Los primeros valores son
$$
1! = 1, \quad 2! = 2, \quad 3! = 6, \quad 4! = 24, \quad 5! = 120, \quad 6! = 720, \quad 7! = 5040 ,
$$
y el factorial crece muy deprisa. Por ejemplo, $10! = 3\,628\,800$. De la definición se deduce la relación $n! = n \cdot (n - 1)!$ para $n \geq 1$, que permite simplificar cocientes. Por ejemplo,
$$
\frac{8!}{6!} = \frac{8 \cdot 7 \cdot 6!}{6!} = 8 \cdot 7 = 56 ,
\qquad
\frac{(n + 1)!}{(n - 1)!} = (n + 1) \cdot n \quad \text{para } n \geq 1 .
$$
:::

::::teorema{#numero-permutazioni titolo="Número de permutaciones sin repetición"}
Para todo $n \geq 1$, el número de permutaciones sin repetición de $n$ objetos distintos es
$$
P_n = n! .
$$
Por ejemplo, $5$ libros diferentes pueden colocarse en un estante de $5! = 120$ maneras y $7$ personas pueden ponerse en fila de $7! = 5040$ maneras.

:::dimostrazione
Una permutación es una variación sin repetición de longitud $n$. Por el teorema sobre el número de variaciones sin repetición, con $k = n$ el último factor es $n - n + 1 = 1$, por lo que
$$
P_n = D_{n,n} = n \cdot (n - 1) \cdot \ldots \cdot 2 \cdot 1 = n! .
$$
:::
::::

::::teorema{#disposizioni-fattoriali titolo="Variaciones sin repetición expresadas con factoriales"}
Para $1 \leq k \leq n$ se cumple que
$$
D_{n,k} = \frac{n!}{(n - k)!} .
$$
Esta expresión resulta práctica en las ecuaciones con incógnita $n$ y en las demostraciones. Por ejemplo, $D_{7,3} = \dfrac{7!}{4!} = 7 \cdot 6 \cdot 5 = 210$. Para $k = n$ la fórmula da $D_{n,n} = \dfrac{n!}{0!}$ y este valor es igual a $P_n = n!$ precisamente porque se ha definido $0! = 1$.

:::dimostrazione
La idea es completar el producto $n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)$ hasta llegar a $1$. Cuando la longitud de la variación es menor que el número de objetos, se multiplica y se divide por $(n - k)! = (n - k) \cdot (n - k - 1) \cdot \ldots \cdot 1$
$$
\begin{aligned}
D_{n,k} &= \frac{n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1) \cdot (n - k) \cdot \ldots \cdot 1}{(n - k) \cdot \ldots \cdot 1} \\[6pt]
&= \frac{n!}{(n - k)!} .
\end{aligned}
$$
El numerador contiene todos los números naturales desde $n$ hasta $1$, por lo que es $n!$. Si se usan todos los objetos, el producto ya está completo y el denominador es el factorial de cero, que vale uno.
:::
::::

:::osservazione{#permutazioni-circolari titolo="Permutaciones circulares"}
Se sientan $n$ personas alrededor de una mesa redonda y se consideran iguales dos distribuciones que solo difieren en un giro, porque cada persona tiene los mismos vecinos a la derecha y a la izquierda. Se fija el sitio de una persona. Las otras $n - 1$ se pueden sentar en los sitios restantes de $(n - 1)!$ maneras y así se obtiene una sola vez cada distribución alrededor de la mesa. Por tanto, el número de **permutaciones circulares** de $n$ objetos es
$$
(n - 1)! = \frac{n!}{n} .
$$
Para $4$ personas, el número es $3! = 6$. Las $4! = 24$ ordenaciones en fila se agrupan de $4$ en $4$ porque los $4$ giros de una misma distribución dan la misma disposición alrededor de la mesa.

::grafico{assi=0 uguale=1 legenda=0 curve="1.5*cos(t),1.5*sin(t),0,6.29;5+1.5*cos(t),1.5*sin(t),0,6.29" punti="0,1.5,pieno;-1.5,0,pieno;0,-1.5,pieno;1.5,0,pieno;5,1.5,pieno;3.5,0,pieno;5,-1.5,pieno;6.5,0,pieno" etichette="0,1.95,A;-1.95,0,B;0,-1.95,C;1.95,0,D;5,1.95,D;3.05,0,A;5,-1.95,B;6.95,0,C" xmin=-2.5 xmax=7.5 ymin=-2.5 ymax=2.5 titolo="Las dos distribuciones difieren en un giro. En ambas, al recorrer la mesa en sentido antihorario, se encuentran $A$, $B$, $C$ y $D$, por lo que representan la misma permutación circular"}

:::

## Permutaciones con repetición

::::teorema{#permutazioni-ripetute titolo="Permutaciones con repetición"}
Si n es el número de letras de una palabra y algunas se repiten, hay menos de $n!$ anagramas porque intercambiar dos letras iguales no produce una palabra nueva. Consideremos $n$ objetos divididos en $r$ grupos. Los objetos de un mismo grupo son iguales entre sí y los de grupos distintos son diferentes. El primer grupo tiene $n_1$ objetos, el segundo $n_2$, y así sucesivamente, con $n_1 + n_2 + \ldots + n_r = n$. El número de **permutaciones con repetición** es
$$
P_n^{(n_1, n_2, \ldots, n_r)} = \frac{n!}{n_1! \cdot n_2! \cdot \ldots \cdot n_r!} .
$$
Por ejemplo, la palabra $ANNA$ tiene $4$ letras, con $2$ letras $A$ y $2$ letras $N$, por lo que tiene los siguientes $\dfrac{4!}{2! \cdot 2!} = \dfrac{24}{4} = 6$ anagramas
$$
AANN, \quad ANAN, \quad ANNA, \quad NAAN, \quad NANA, \quad NNAA .
$$

:::dimostrazione
La idea es distinguir los objetos iguales y después contar cuántas veces aparece cada secuencia. Se numeran los objetos de cada grupo, por ejemplo, $A_1$, $A_2$, $N_1$, $N_2$, de modo que los $n$ objetos pasan a ser distintos y admiten $n!$ permutaciones. Fijemos ahora una permutación con repetición, por ejemplo, $ANNA$. Las permutaciones de los objetos numerados que dan esta secuencia al borrar los números se obtienen permutando entre sí los $n_1$ objetos del primer grupo, de $n_1!$ maneras, los $n_2$ objetos del segundo grupo, de $n_2!$ maneras, y así sucesivamente. Por el principio fundamental, a cada permutación con repetición le corresponden $n_1! \cdot n_2! \cdot \ldots \cdot n_r!$ permutaciones de los objetos numerados. Por tanto, el número buscado $P$ satisface
$$
P \cdot n_1! \cdot n_2! \cdot \ldots \cdot n_r! = n! ,
$$
y al dividir se obtiene la fórmula.
:::
::::

:::esempio{titolo="Anagramas de MATEMATICA"}
La palabra italiana $MATEMATICA$ tiene $10$ letras. Hay $3$ letras $A$, $2$ letras $M$, $2$ letras $T$ y las letras $E$, $I$ y $C$ aparecen una vez cada una. Las letras que aparecen una sola vez aportan factores $1! = 1$ al denominador, por lo que el número de anagramas es
$$
\frac{10!}{3! \cdot 2! \cdot 2!} = \frac{3\,628\,800}{6 \cdot 2 \cdot 2} = \frac{3\,628\,800}{24} = 151\,200 .
$$
:::

:::esempio{titolo="Recorridos en una cuadrícula"}
En una cuadrícula de calles se va del cruce $O$ al cruce $P$, situado $4$ manzanas a la derecha y $3$ hacia arriba, avanzando solo a la derecha ($D$) y hacia arriba ($A$). Cada recorrido de longitud mínima es una secuencia de $7$ pasos, con $4$ pasos $D$ y $3$ pasos $A$. Por ejemplo, el recorrido de la figura es $DDADAAD$. Recíprocamente, cada secuencia con $4$ letras $D$ y $3$ letras $A$ describe un recorrido de $O$ a $P$. Por tanto, los recorridos son las permutaciones con repetición de estas $7$ letras
$$
\frac{7!}{4! \cdot 3!} = \frac{5040}{24 \cdot 6} = 35 .
$$

::grafico{assi=0 uguale=1 legenda=0 unicolore=1 linee="0,0 0,3;1,0 1,3;2,0 2,3;3,0 3,3;4,0 4,3;0,0 4,0;0,1 4,1;0,2 4,2;0,3 4,3" vettori="0,0,1,0;1,0,2,0;2,0,2,1;2,1,3,1;3,1,3,2;3,2,3,3;3,3,4,3" punti="0,0,pieno,O;4,3,pieno,P" xmin=-0.8 xmax=4.8 ymin=-0.6 ymax=3.6 titolo="El recorrido $DDADAAD$ de $O$ a $P$. Cada recorrido mínimo tiene $4$ pasos a la derecha y $3$ hacia arriba, por lo que hay $\dfrac{7!}{4! \cdot 3!} = 35$ recorridos"}

:::

## Combinaciones sin repetición

:::definizione{#combinazioni-semplici titolo="Combinaciones sin repetición"}
En una comisión de $3$ personas solo importa quiénes la forman, sin tener en cuenta el orden en que se han elegido. Consideremos $n$ objetos distintos y un número natural $k$ con $1 \leq k \leq n$. Una **combinación sin repetición** de $n$ objetos tomados de $k$ en $k$ es un grupo de objetos distintos elegidos entre los $n$ disponibles, sin tener en cuenta el orden. En otras palabras, es un subconjunto de $k$ elementos del conjunto de los $n$ objetos. Dos combinaciones son distintas si difieren en al menos un objeto. El número de combinaciones sin repetición se denota por $C_{n,k}$.

Con las letras $A$, $B$ y $C$ y para $k = 2$, las combinaciones sin repetición son $\{A, B\}$, $\{A, C\}$ y $\{B, C\}$, por lo que $C_{3,2} = 3$. El número de variaciones de la misma longitud es $D_{3,2} = 6$, el doble, porque cada par de letras se puede escribir en $2$ órdenes distintos.
:::

::::teorema{#numero-combinazioni titolo="Número de combinaciones sin repetición"}
Para $1 \leq k \leq n$ se cumple que
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n \cdot (n - 1) \cdot \ldots \cdot (n - k + 1)}{k!} = \frac{n!}{k! \, (n - k)!} .
$$
Por ejemplo, el número de comisiones de $3$ personas elegidas entre $8$ es
$$
C_{8,3} = \frac{8 \cdot 7 \cdot 6}{3!} = \frac{336}{6} = 56 .
$$

:::dimostrazione
La idea es contar las variaciones de dos maneras. Cada variación sin repetición de longitud $k$ se construye en dos etapas. Primero se elige el grupo de $k$ objetos, es decir, una combinación, de $C_{n,k}$ maneras. Después se ordenan los $k$ objetos elegidos de $P_k = k!$ maneras, sea cual sea el grupo. Por el principio fundamental,
$$
D_{n,k} = C_{n,k} \cdot k! ,
$$
por lo que $C_{n,k} = \dfrac{D_{n,k}}{k!}$. Al sustituir $D_{n,k} = \dfrac{n!}{(n - k)!}$ se obtiene la última expresión de la fórmula.
:::
::::

:::attenzione
El modelo cambia si se asignan funciones distintas a los objetos elegidos. Entre $8$ personas se pueden formar comisiones de $3$ miembros de $C_{8,3} = 56$ maneras. En cambio, si se elige a un presidente, un vicepresidente y un secretario, el orden importa y el número de elecciones es $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$, es decir, $56 \cdot 3!$, porque en cada comisión se pueden asignar los cargos de $3! = 6$ maneras.
:::

:::esempio{titolo="Apretones de manos y diagonales"}
En un grupo de $n$ personas, cada una estrecha la mano de cada una de las demás una sola vez. Un apretón de manos queda determinado por el par de personas que se saludan y el orden de las dos personas no importa, de modo que el número de apretones de manos es
$$
C_{n,2} = \frac{n \, (n - 1)}{2} .
$$
Con $5$ personas, el número de apretones de manos es $\dfrac{5 \cdot 4}{2} = 10$. Si las personas son los vértices de un pentágono, cada apretón de manos corresponde a un segmento que une dos vértices, es decir, a un lado o a una diagonal.

::grafico{assi=0 uguale=1 legenda=0 linee="0,2 -1.902,0.618 -1.176,-1.618 1.176,-1.618 1.902,0.618 0,2;0,2 -1.176,-1.618;0,2 1.176,-1.618;-1.902,0.618 1.176,-1.618;-1.902,0.618 1.902,0.618;-1.176,-1.618 1.902,0.618" punti="0,2,pieno;-1.902,0.618,pieno;-1.176,-1.618,pieno;1.176,-1.618,pieno;1.902,0.618,pieno" etichette="0,2.4,A;-2.3,0.7,B;-1.4,-2,C;1.4,-2,D;2.3,0.7,E" xmin=-3 xmax=3 ymin=-2.5 ymax=2.8 titolo="Los apretones de manos entre $5$ personas corresponden a los segmentos que unen los $5$ vértices. Hay $5$ lados y $5$ diagonales, en total $\dfrac{5 \cdot 4}{2} = 10$"}

Las diagonales de un polígono de $n$ lados son los segmentos que unen dos vértices no consecutivos, por lo que su número es $\dfrac{n \, (n - 1)}{2} - n = \dfrac{n \, (n - 3)}{2}$. Para un decágono se obtienen $\dfrac{10 \cdot 7}{2} = 35$ diagonales.
:::

:::esempio{titolo="Comisiones formadas a partir de dos grupos"}
En una clase hay $5$ chicos y $4$ chicas y se forma una comisión con $2$ chicos y $2$ chicas. Los chicos pueden elegirse de $C_{5,2} = 10$ maneras y las chicas de $C_{4,2} = 6$ maneras, sea cual sea la elección de los chicos. Por el principio fundamental, el número de comisiones es $10 \cdot 6 = 60$.
:::

:::teorema{#combinazioni-ripetizione titolo="Combinaciones con repetición"}
En una **combinación con repetición** de $n$ tipos de objetos en grupos de $k$, se eligen $k$ objetos entre $n$ tipos, cada tipo puede elegirse varias veces y el orden no importa. El número de estas combinaciones es
$$
C'_{n,k} = \binom{n + k - 1}{k} = \frac{(n + k - 1)!}{k! \, (n - 1)!} ,
$$
donde el símbolo $\dbinom{n + k - 1}{k}$ es el coeficiente binomial, igual a $C_{n + k - 1, k}$. Por ejemplo, una tarrina de helado con $4$ bolas elegidas entre $3$ sabores, con repetición, se puede preparar de $\dbinom{6}{4} = 15$ maneras. La fórmula se obtiene representando cada elección mediante $k$ puntos y $n - 1$ barras que separan los tipos. Así, la elección de $2$ bolas del primer sabor, ninguna del segundo y $2$ del tercero se escribe $\bullet\bullet\,|\,|\,\bullet\bullet$. Por tanto, cada elección corresponde a una forma de elegir las $k$ posiciones de los puntos entre $n + k - 1$ posiciones.
:::

## Coeficientes binomiales y sus propiedades

:::definizione{#coefficiente-binomiale titolo="Coeficiente binomial"}
El número de combinaciones aparece en muchas fórmulas, por lo que tiene un símbolo propio. Para $n$ y $k$ naturales con $0 \leq k \leq n$, el **coeficiente binomial** «$n$ sobre $k$» es
$$
\binom{n}{k} = \frac{n!}{k! \, (n - k)!} .
$$
Para $k \geq 1$ coincide con $C_{n,k}$, por lo que cuenta los subconjuntos de $k$ elementos de un conjunto de $n$ elementos. Además, se cumplen las igualdades
$$
\binom{n}{0} = \binom{n}{n} = 1 ,
\qquad
\binom{n}{1} = n ,
$$
y el valor $\dbinom{n}{0} = 1$ cuenta el único subconjunto de $0$ elementos, el conjunto vacío. En el cálculo se simplifica el factor $(n - k)!$ antes de efectuar las multiplicaciones. Por ejemplo,
$$
\binom{6}{2} = \frac{6 \cdot 5}{2 \cdot 1} = 15 ,
\qquad
\binom{9}{4} = \frac{9 \cdot 8 \cdot 7 \cdot 6}{4 \cdot 3 \cdot 2 \cdot 1} = 126 .
$$
:::

::::teorema{#binomiali-complementari titolo="Coeficientes binomiales complementarios"}
Para $0 \leq k \leq n$ se cumple que
$$
\binom{n}{k} = \binom{n}{n - k} .
$$
Esta propiedad simplifica los cálculos cuando $k$ está cerca de $n$. Por ejemplo,
$$
\binom{20}{18} = \binom{20}{2} = \frac{20 \cdot 19}{2} = 190 .
$$

:::dimostrazione
Se aplica la definición al segundo miembro. Como $n - (n - k) = k$, se tiene que
$$
\binom{n}{n - k} = \frac{n!}{(n - k)! \, \big( n - (n - k) \big)!} = \frac{n!}{(n - k)! \, k!} = \binom{n}{k} .
$$
La propiedad también tiene un significado combinatorio. Elegir los $k$ elementos que forman parte de un subconjunto equivale a elegir los $n - k$ elementos que quedan fuera, por lo que hay tantos subconjuntos de $k$ elementos como subconjuntos de $n - k$ elementos.
:::
::::

::::teorema{#legge-stifel titolo="Identidad de Stifel o regla de Pascal"}
Para $1 \leq k \leq n - 1$ se cumple que
$$
\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k} .
$$
Esta identidad permite calcular los coeficientes binomiales de índice $n$ a partir de los de índice $n - 1$ utilizando solo sumas. Por ejemplo,
$$
\binom{5}{2} = \binom{4}{1} + \binom{4}{2} = 4 + 6 = 10 .
$$

:::dimostrazione
La idea es escribir los dos sumandos del segundo miembro con el mismo denominador. Por definición,
$$
\binom{n - 1}{k - 1} = \frac{(n - 1)!}{(k - 1)! \, (n - k)!} ,
\qquad
\binom{n - 1}{k} = \frac{(n - 1)!}{k! \, (n - 1 - k)!} .
$$
Como $k! = k \cdot (k - 1)!$ y $(n - k)! = (n - k) \cdot (n - k - 1)!$, el denominador común es $k! \, (n - k)!$. Se multiplican el numerador y el denominador de la primera fracción por $k$ y los de la segunda por $n - k$
$$
\begin{aligned}
\binom{n - 1}{k - 1} + \binom{n - 1}{k} &= \frac{k \cdot (n - 1)!}{k! \, (n - k)!} + \frac{(n - k) \cdot (n - 1)!}{k! \, (n - k)!} \\[6pt]
&= \frac{(k + n - k) \cdot (n - 1)!}{k! \, (n - k)!} \\[6pt]
&= \frac{n \cdot (n - 1)!}{k! \, (n - k)!} = \frac{n!}{k! \, (n - k)!} = \binom{n}{k} .
\end{aligned}
$$
:::
::::

:::osservazione{#stifel-significato titolo="Interpretación combinatoria de la identidad de Stifel"}
Se fija uno de los $n$ elementos, por ejemplo, $a$. Los subconjuntos de $k$ elementos se dividen en dos grupos disjuntos, los que contienen $a$ y los que no lo contienen. Un subconjunto que contiene $a$ queda determinado por los otros $k - 1$ elementos, elegidos entre los $n - 1$ distintos de $a$, de modo que el número de estos subconjuntos es $\dbinom{n - 1}{k - 1}$. Un subconjunto que no contiene $a$ tiene sus $k$ elementos entre los $n - 1$ distintos de $a$, por lo que el número de estos subconjuntos es $\dbinom{n - 1}{k}$. Por el principio de la suma se obtiene la identidad de Stifel. Con $n = 5$, $k = 2$ y los elementos $a$, $b$, $c$, $d$ y $e$, el elemento $a$ aparece en $4$ pares y el número de pares que no lo contienen es $\dbinom{4}{2} = 6$.
:::

## Triángulo de Tartaglia

:::definizione{#triangolo-tartaglia titolo="Triángulo de Tartaglia"}
El **triángulo de Tartaglia** es la tabla triangular de los coeficientes binomiales. La fila $n$, empezando por $n = 0$, contiene en orden los números
$$
\binom{n}{0}, \quad \binom{n}{1}, \quad \ldots, \quad \binom{n}{n} .
$$
Cada fila empieza y termina en $1$ porque $\dbinom{n}{0} = \dbinom{n}{n} = 1$. Por la identidad de Stifel, cada uno de los demás números es la suma de los dos números de la fila anterior que tiene encima, a la izquierda y a la derecha. Por ejemplo, en la fila $5$ el número $10$ es la suma de $4$ y $6$ de la fila $4$.

::grafico{assi=0 uguale=1 legenda=0 etichette="0,0,1;-0.55,-0.9,1;0.55,-0.9,1;-1.1,-1.8,1;0,-1.8,2;1.1,-1.8,1;-1.65,-2.7,1;-0.55,-2.7,3;0.55,-2.7,3;1.65,-2.7,1;-2.2,-3.6,1;-1.1,-3.6,4;0,-3.6,6;1.1,-3.6,4;2.2,-3.6,1;-2.75,-4.5,1;-1.65,-4.5,5;-0.55,-4.5,10;0.55,-4.5,10;1.65,-4.5,5;2.75,-4.5,1;-3.3,-5.4,1;-2.2,-5.4,6;-1.1,-5.4,15;0,-5.4,20;1.1,-5.4,15;2.2,-5.4,6;3.3,-5.4,1;-4.6,0,n = 0;-4.6,-0.9,n = 1;-4.6,-1.8,n = 2;-4.6,-2.7,n = 3;-4.6,-3.6,n = 4;-4.6,-4.5,n = 5;-4.6,-5.4,n = 6" segmenti="-1,-3.85,-0.65,-4.25;-0.1,-3.85,-0.45,-4.25" xmin=-5.5 xmax=4 ymin=-6 ymax=0.5 titolo="Filas de la $n = 0$ a la $n = 6$ del triángulo de Tartaglia. Por la identidad de Stifel, cada número interior es la suma de los dos que tiene encima, como en $4 + 6 = 10$"}

:::

:::esempio{titolo="Construcción de la fila 7"}
La fila $6$ es $1, \ 6, \ 15, \ 20, \ 15, \ 6, \ 1$. Al sumar cada par de números contiguos se obtienen los números interiores de la fila $7$
$$
1 + 6 = 7, \quad 6 + 15 = 21, \quad 15 + 20 = 35, \quad 20 + 15 = 35, \quad 15 + 6 = 21, \quad 6 + 1 = 7 .
$$
Al añadir $1$ al principio y al final, la fila $7$ queda $1, \ 7, \ 21, \ 35, \ 35, \ 21, \ 7, \ 1$. Se puede comprobar uno de los valores mediante la definición, pues $\dbinom{7}{3} = \dfrac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = 35$.
:::

:::osservazione{#proprieta-tartaglia titolo="Simetría y suma de las filas"}
Cada fila del triángulo es simétrica respecto a su centro porque $\dbinom{n}{k} = \dbinom{n}{n - k}$ por la propiedad de los coeficientes binomiales complementarios. La suma de los números de la fila $n$ es $2^n$. Por ejemplo, $1 + 4 + 6 + 4 + 1 = 16 = 2^4$ y $1 + 6 + 15 + 20 + 15 + 6 + 1 = 64 = 2^6$. Esta propiedad se demuestra mediante el binomio de Newton.
:::

## Binomio de Newton

::::teorema{#binomio-newton titolo="Binomio de Newton"}
Los coeficientes de $(a + b)^2 = a^2 + 2ab + b^2$ y de $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$ son las filas $2$ y $3$ del triángulo de Tartaglia. El binomio de Newton establece que ocurre lo mismo para cualquier exponente natural. Para todo número natural $n$ y para todo par de números reales $a$ y $b$ se cumple que
$$
(a + b)^n = \binom{n}{0} a^n + \binom{n}{1} a^{n - 1} b + \binom{n}{2} a^{n - 2} b^2 + \ldots + \binom{n}{n} b^n ,
$$
lo que, con el símbolo de sumatorio $\sum$, se escribe
$$
(a + b)^n = \sum_{k = 0}^{n} \binom{n}{k} a^{n - k} b^k .
$$
El símbolo $\sum$ indica la suma de los términos que se obtienen al dar a $k$ los valores $0, 1, \ldots, n$. En cada término, la suma de los exponentes de $a$ y de $b$ es $n$. Con la fila $4$ del triángulo se obtiene
$$
(a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4ab^3 + b^4 .
$$

:::dimostrazione
La idea es contar de cuántas maneras se forma cada término al multiplicar los $n$ factores. La potencia $(a + b)^n$ es el producto de $n$ factores iguales a $a + b$. Por la propiedad distributiva, el producto es la suma de todos los términos que se obtienen eligiendo en cada factor $a$ o $b$ y multiplicando las letras elegidas. Si se elige $b$ en $k$ factores y $a$ en los $n - k$ restantes, el término es $a^{n - k} b^k$. Este término se obtiene tantas veces como maneras hay de elegir los $k$ factores de los que se toma $b$, es decir, $\dbinom{n}{k}$ veces. Al sumar para $k = 0, 1, \ldots, n$ se obtiene la fórmula. Para $n = 3$, el término $a b^2$ se obtiene eligiendo $b$ en el primer factor y en el segundo, en el primero y en el tercero o en el segundo y en el tercero, de modo que aparece $\dbinom{3}{2} = 3$ veces.
:::
::::

:::esempio{titolo="Desarrollo con un término negativo"}
Desarrollamos $(2x - 1)^4$ con $a = 2x$ y $b = -1$. Los coeficientes de la fila $4$ son $1, 4, 6, 4, 1$, por lo que
$$
\begin{aligned}
(2x - 1)^4 &= (2x)^4 + 4 \, (2x)^3 (-1) + 6 \, (2x)^2 (-1)^2 + 4 \, (2x) (-1)^3 + (-1)^4 \\[6pt]
&= 16x^4 - 32x^3 + 24x^2 - 8x + 1 .
\end{aligned}
$$
Como $b = -1$, el coeficiente del término con $b^k$ tiene el signo de $(-1)^k$, de modo que los signos se alternan.
:::

:::attenzione
En la potencia de $b$ y en la de $a$, el exponente también se aplica al signo y al coeficiente. En el desarrollo de $(2x - 1)^4$, el segundo término es $4 \, (2x)^3 (-1) = -32x^3$. Si se escribiera $4 \cdot 2x^3$ en lugar de $4 \, (2x)^3$, se obtendría $8x^3$ porque el exponente $3$ solo se aplicaría a $x$ y no al coeficiente $2$.
:::

:::teorema{#termine-generale titolo="Término general del desarrollo"}
Se puede hallar un término del desarrollo sin escribir los demás. En el desarrollo de $(a + b)^n$, ordenado según las potencias decrecientes de $a$, el término que ocupa la posición $k + 1$ es
$$
T_{k + 1} = \binom{n}{k} a^{n - k} b^k ,
\qquad
0 \leq k \leq n .
$$
El valor de $k$ es el exponente de $b$. Por ejemplo, el coeficiente de $x^3$ en el desarrollo de $(x + 2)^5$ se obtiene cuando el exponente de $x$ cumple $5 - k = 3$, es decir, para $k = 2$, y vale
$$
\binom{5}{2} \cdot 2^2 = 10 \cdot 4 = 40 .
$$
El término es, por tanto, $40x^3$, el tercero del desarrollo.
:::

:::esempio{titolo="Término independiente de x"}
Se busca el término que no contiene $x$ en el desarrollo de $\left( x^2 + \dfrac{2}{x} \right)^6$, para $x \neq 0$. Con $a = x^2$ y $b = \dfrac{2}{x} = 2x^{-1}$, el término general es
$$
T_{k + 1} = \binom{6}{k} \left( x^2 \right)^{6 - k} \left( 2x^{-1} \right)^k = \binom{6}{k} \, 2^k \, x^{12 - 2k - k} = \binom{6}{k} \, 2^k \, x^{12 - 3k} .
$$
El término no contiene $x$ cuando el exponente es nulo, es decir, cuando $12 - 3k = 0$, de donde $k = 4$. El término buscado es
$$
T_5 = \binom{6}{4} \cdot 2^4 = 15 \cdot 16 = 240 .
$$
:::

::::teorema{#somma-binomiali titolo="Suma de los coeficientes binomiales"}
Para todo número natural $n$ se cumple que
$$
\binom{n}{0} + \binom{n}{1} + \ldots + \binom{n}{n} = 2^n ,
$$
y para $n \geq 1$ se cumple también que
$$
\binom{n}{0} - \binom{n}{1} + \binom{n}{2} - \ldots + (-1)^n \binom{n}{n} = 0 .
$$
La primera igualdad indica que la suma de la fila $n$ del triángulo de Tartaglia es $2^n$. Como $\dbinom{n}{k}$ cuenta los subconjuntos de $k$ elementos, la misma igualdad cuenta todos los subconjuntos de un conjunto de $n$ elementos, en concordancia con el resultado obtenido mediante las variaciones con repetición. Como ejemplo de la segunda igualdad, para $n = 4$ se tiene $1 - 4 + 6 - 4 + 1 = 0$.

:::dimostrazione
Se aplica el binomio de Newton con valores concretos de $a$ y $b$. Con $a = b = 1$, toda potencia de $a$ y de $b$ vale $1$, por lo que
$$
2^n = (1 + 1)^n = \sum_{k = 0}^{n} \binom{n}{k} .
$$
Con $a = 1$ y $b = -1$, el término que ocupa la posición $k + 1$ vale $\dbinom{n}{k} (-1)^k$, por lo que
$$
0 = 0^n = (1 - 1)^n = \sum_{k = 0}^{n} (-1)^k \binom{n}{k} ,
$$
donde $0^n = 0$ porque $n \geq 1$.
:::
::::

## Problemas de recuento

:::osservazione{#scelta-modello titolo="Cómo reconocer el modelo"}
El modelo de recuento depende de las respuestas a tres preguntas sobre el problema. ¿Importa el orden de los objetos elegidos? ¿Se pueden repetir los objetos? ¿Se utilizan todos los objetos disponibles?

| orden | repetición | modelo | número |
| --- | --- | --- | --- |
| sí | no | variaciones sin repetición | $D_{n,k} = \dfrac{n!}{(n - k)!}$ |
| sí | sí | variaciones con repetición | $D'_{n,k} = n^k$ |
| sí, todos los objetos | no | permutaciones | $P_n = n!$ |
| no | no | combinaciones sin repetición | $C_{n,k} = \dbinom{n}{k}$ |
| no | sí | combinaciones con repetición | $C'_{n,k} = \dbinom{n + k - 1}{k}$ |

Por ejemplo, un podio es una elección ordenada sin repetición, un código PIN es una elección ordenada con repetición y un equipo de fútbol sala es una elección sin orden y sin repetición. Un problema con restricciones suele dividirse en etapas o en casos y en cada parte se utiliza el modelo adecuado.
:::

:::esempio{titolo="Anagramas con restricciones"}
La palabra $LIBRO$ tiene $5$ letras distintas, por lo que tiene $5! = 120$ anagramas. Los anagramas que empiezan y terminan por consonante se cuentan en tres etapas. La primera letra se elige entre las consonantes $L$, $B$ y $R$ de $3$ maneras, la última entre las $2$ consonantes restantes y las $3$ letras centrales se ordenan de $3! = 6$ maneras. Por tanto, el número de anagramas es $3 \cdot 2 \cdot 6 = 36$.

Para contar los anagramas en los que las vocales $I$ y $O$ van juntas, se considera el par de vocales como un único bloque. Hay que ordenar el bloque y las $3$ consonantes, es decir, $4$ objetos, que se pueden ordenar de $4! = 24$ maneras. Dentro del bloque, las vocales se ordenan de $2! = 2$ maneras ($IO$ u $OI$). El número de anagramas es $24 \cdot 2 = 48$ y el de anagramas con las vocales separadas es $120 - 48 = 72$.
:::

:::esempio{titolo="Comités con al menos un miembro de un grupo"}
Entre $6$ chicos y $4$ chicas se elige un comité de $3$ personas con al menos una chica. El caso contrario, que no haya ninguna chica, es más sencillo de describir, por lo que se cuentan todos los comités y se restan los formados solo por chicos
$$
\binom{10}{3} - \binom{6}{3} = 120 - 20 = 100 .
$$
Se obtiene el mismo número al dividir el problema en casos disjuntos según el número de chicas y aplicar el principio de la suma
$$
\binom{4}{1} \binom{6}{2} + \binom{4}{2} \binom{6}{1} + \binom{4}{3} \binom{6}{0} = 4 \cdot 15 + 6 \cdot 6 + 4 \cdot 1 = 100 .
$$
:::

:::esempio{titolo="Cómo deducir el número de personas a partir del número de apretones de manos"}
En una reunión, cada persona ha estrechado la mano de cada una de las demás una vez y ha habido $28$ apretones de manos. El número $n$ de personas satisface
$$
\binom{n}{2} = \frac{n \, (n - 1)}{2} = 28 ,
\qquad
\text{es decir}
\qquad
n^2 - n - 56 = 0 .
$$
Las soluciones de la ecuación son $n = 8$ y $n = -7$. El número de personas es un número natural mayor o igual que $2$, por lo que hay $8$ personas.
:::
