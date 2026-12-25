---
titolo: "Combinatoria"
sommario: "Cómo contar selecciones y ordenaciones sin enumerarlas todas y reconocer cuándo una pregunta de test requiere el principio multiplicativo, permutaciones, variaciones o combinaciones."
---

## Principio fundamental del recuento

:::teorema{#principio-moltiplicazione titolo="Principio del producto"}
Combinatoria estudia cómo contar las formas de seleccionar u organizar objetos sin enumerarlos uno por uno. Su herramienta básica es el **principio del producto**, también llamado principio fundamental de conteo. Supongamos que una elección tiene dos etapas sucesivas. Si hay $m$ formas de completar la primera etapa y, para cada una de ellas, $n$ formas de completar la segunda, el número de formas de completar ambas etapas es:
$$
m \cdot n
$$
porque cada una de las $m$ opciones en la primera etapa se puede emparejar con $n$ opciones en la segunda. Las opciones completas forman $m$ grupos de $n$ opciones cada uno. El principio se extiende a más etapas. Un restaurante ofrece $3$ primeros platos, $4$ platos principales y $2$ postres, y, por tanto, una comida que consiste en uno de cada uno se puede elegir de $3 \cdot 4 \cdot 2 = 24$ maneras.
:::

:::esempio{#diagramma-ad-albero titolo="Diagramas de árbol"}
Un **diagrama de árbol** muestra las opciones en cada etapa. Extraer una rama desde el punto de partida para cada opción posible en la primera etapa. Desde el final de cada rama, dibujar una rama para cada opción posible en la segunda etapa, y continúa de la misma manera. Cada ruta desde el punto de partida hasta un punto final representa una elección completa, y, por tanto, contar los puntos finales cuenta las opciones. Con $2$ primeros platos, pasta y arroz, y $3$ platos principales, carne, pescado y verduras, el árbol tiene $2$ ramas en la primera etapa y $3$ ramas de cada una de ellas. Hay $2 \cdot 3 = 6$ opciones completas.

::grafico{assi=0 uguale=1 xmin=-1 xmax=12 ymin=-0.8 ymax=5.8 linee="0,2.5 3,4;0,2.5 3,1;3,4 6,5;3,4 6,4;3,4 6,3;3,1 6,2;3,1 6,1;3,1 6,0" punti="0,2.5,pieno;3,4,pieno;3,1,pieno;6,5,pieno;6,4,pieno;6,3,pieno;6,2,pieno;6,1,pieno;6,0,pieno" etichette="1.9,4.3,pasta;2.1,0.35,arroz;6.4,4.85,pasta y carne;6.4,3.85,pasta y pescado;6.4,2.85,pasta y verdura;6.4,1.85,arroz y carne;6.4,0.85,arroz y pescado;6.4,-0.15,arroz y verdura" titolo="Diagrama de árbol para $2$ primeros platos y $3$ segundos platos. Hay $2 \cdot 3 = 6$ recorridos, uno por cada menú."}

Un diagrama de árbol también ayuda cuando el número de opciones en una etapa depende de la elección realizada en la etapa anterior. En este caso, el principio del producto no se aplica directamente. En su lugar, cuenta los extremos del árbol.
:::

:::teorema{#principio-somma titolo="Principio de la suma"}
Supongamos que las opciones posibles se dividen en dos grupos no superpuestos, con $m$ opciones en el primero y $n$ en el segundo. El número total de opciones es
$$
m + n .
$$
El principio de la suma se aplica cuando se elige *una sola* opción entre varias alternativas. El principio del producto se aplica cuando se toman varias decisiones en sucesión. Alguien que viaje de Roma a Milán puede tomar uno de los $5$ trenes de la mañana o uno de los $3$ vuelos, lo que ofrece $5 + 3 = 8$ posibilidades. Alguien que toma un tren de Roma a Milán y luego un autobús de Milán a Como, con $4$ autobuses disponibles, tiene $5 \cdot 4 = 20$ posibilidades.
:::

## Factoriales y permutaciones

:::definizione{#fattoriale titolo="Factoriales"}
El **factorial** de un número natural $n \geq 1$ es el producto de todos los números naturales del $1$ al $n$. Está escrito en $n!$.
$$
n! = n \cdot (n - 1) \cdot (n - 2) \cdots 2 \cdot 1 .
$$
Por convención, $0! = 1$. Los primeros valores son $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$ y $7! = 5040$. Los factoriales crecen rápidamente, pero podemos simplificar un cociente sin evaluar cada factorial en su totalidad porque $n! = n \cdot (n - 1)!$. Por ejemplo,
$$
\frac{8!}{6!} = \frac{8 \cdot 7 \cdot 6!}{6!} = 8 \cdot 7 = 56 .
$$
:::

:::definizione{#permutazioni-semplici titolo="Permutaciones de objetos distintos"}
Una **permutación** de $n$ objetos distintos es una forma de ordenarlos todos en una fila, es decir, ponerlos en orden. El número de permutaciones de $n$ objetos es
$$
P_n = n! .
$$
La fórmula se deriva del principio del producto. Hay $n$ opciones para la primera posición, $n - 1$ objetos para la segunda, $n - 2$ para la tercera, y así sucesivamente hasta que solo un objeto permanece para la última posición. Las permutaciones cuentan las formas de organizar a las personas en línea, los libros en un estante o los exámenes en un horario. Cinco personas pueden hacer fila en un mostrador de servicio de $P_5 = 5! = 120$ maneras diferentes.
:::

:::esempio{titolo="Permutaciones de tres letras"}
Hay $3! = 6$ permutaciones de las letras $A$, $B$ y $C$.
$$
ABC, \quad ACB, \quad BAC, \quad BCA, \quad CAB, \quad CBA .
$$
Los dos primeros comienzan con $A$, los dos siguientes con $B$ y los dos últimos con $C$. Una vez que la primera letra está fija, las otras dos pueden ser dispuestas de $2! = 2$ maneras, dando $3 \cdot 2 = 6$ permutaciones.

::grafico{assi=0 uguale=1 xmin=-1 xmax=10 ymin=0 ymax=7 linee="0,3.5 3,5.5;3,5.5 6,6;3,5.5 6,5;0,3.5 3,3.5;3,3.5 6,4;3,3.5 6,3;0,3.5 3,1.5;3,1.5 6,2;3,1.5 6,1" punti="0,3.5,pieno;3,5.5,pieno;6,6,pieno;6,5,pieno;3,3.5,pieno;6,4,pieno;6,3,pieno;3,1.5,pieno;6,2,pieno;6,1,pieno" etichette="6.4,5.85,ABC;6.4,4.85,ACB;1.9,5.75,A;6.4,3.85,BAC;6.4,2.85,BCA;1.9,3.8,B;6.4,1.85,CAB;6.4,0.85,CBA;1.9,0.6,C" titolo="Permutaciones de $A$, $B$ y $C$. Hay $3$ ramas para la primera letra, $2$ para la segunda y $1$ para la tercera, lo que da $3 \cdot 2 \cdot 1 = 6$ recorridos."}

:::

:::osservazione{#vincoli-di-posizione titolo="Permutaciones con restricciones"}
Cuando ciertos objetos deben estar uno al lado del otro, tratarlos como un solo bloque. Supongamos que Anna y Bruno deben estar uno al lado del otro en una fila de $5$ personas. Su bloque y las otras $3$ personas hacen $4$ artículos que se pueden organizar de $4!$ maneras. Dentro del bloque, Anna y Bruno pueden estar de pie en $2!$ órdenes. Por el principio del producto, el número de alineaciones es
$$
4! \cdot 2! = 24 \cdot 2 = 48 .
$$
Cuando un objeto tiene una posición fija, solo los otros necesitan ser dispuestos. Si Anna debe estar primero, hay $4! = 24$ alineaciones.
:::

:::osservazione{#tavolo-rotondo titolo="Distribución de asientos alrededor de una mesa redonda"}
En una mesa redonda, los asientos que difieren solo por una rotación pueden considerarse idénticos. Cada persona tiene el mismo vecino a la derecha y el mismo vecino a la izquierda en ambos asientos. Con esta convención, arregle el asiento de una persona y arregle a las otras $n - 1$ personas, dando $(n - 1)!$ asientos. Seis amigos pueden sentarse alrededor de una mesa redonda de $5! = 120$ maneras. Si las rotaciones se consideran diferentes, por ejemplo, porque los asientos están numerados, hay $6! = 720$ asientos.
:::

## Permutaciones con objetos repetidos

:::teorema{#permutazioni-con-ripetizione titolo="Permutaciones con objetos repetidos"}
Organiza $n$ objetos en una fila. Supongamos que $k_1$ son idénticos entre sí, otros $k_2$ son idénticos entre sí, y así sucesivamente a través de un grupo final de $k_r$ objetos idénticos, con $k_1 + k_2 + \dots + k_r = n$. El número de acuerdos distintos es
$$
P_n^{(k_1, k_2, \dots, k_r)} = \frac{n!}{k_1! \cdot k_2! \cdots k_r!} .
$$
Si los objetos fueran todos distintos, habría $n!$ arreglos. Reorganizar los $k_1$ objetos idénticos en el primer grupo deja la fila sin cambios, y hay $k_1!$ maneras de reorganizarlos. El mismo razonamiento se aplica a cada uno de los otros grupos. Así, $n!$ cuenta cada disposición distinta $k_1! \cdot k_2! \cdots k_r!$ veces. La división por este producto da el número de arreglos distintos. Con $3$ banderas rojas y $2$ azules, idénticas dentro de cada color, hay
$$
\frac{5!}{3! \cdot 2!} = \frac{120}{12} = 10
$$
Disposiciones distintas.
:::

:::esempio{#anagrammi titolo="Anagramas"}
Un **anagrama** de una palabra es cualquier disposición de sus letras, incluso una que no forma una palabra. Si todas las letras son diferentes, los anagramas son las permutaciones de letras distintas. Si algunas letras se repiten, contar las permutaciones con letras repetidas.

- La palabra italiana ROMA tiene $4$ letras distintas y, por tanto, $4! = 24$ anagramas.
- La palabra italiana CAMERA tiene $6$ letras. La letra A aparece $2$ veces, y, por tanto, hay $\dfrac{6!}{2!} = 360$ anagramas.
- La palabra Banana tiene $6$ letras. A ocurre $3$ veces y N ocurre $2$ veces, y, por tanto, hay $\dfrac{6!}{3! \cdot 2!} = \dfrac{720}{12} = 60$ anagramas.

Una letra que aparece solo una vez contribuiría con el factor $1! = 1$ al denominador, y, por tanto, puede omitirse del denominador.
:::

## Variaciones sin repetición

:::definizione{#disposizioni-semplici titolo="Variaciones sin repetición"}
Para hacer una **selección ordenada sin repetición** de $n$ objetos distintos, elija $k$ de ellos y asigne a $k$ posiciones, con $k \leq n$. El resultado es una fila de $k$ objetos diferentes elegidos de los $n$ disponibles. Dos selecciones son diferentes si contienen objetos diferentes o los mismos objetos en un orden diferente. El número de variaciones sin repetición es
$$
D_{n,k} = n \cdot (n - 1) \cdot (n - 2) \cdots (n - k + 1) = \frac{n!}{(n - k)!} ,
$$
el producto de $k$ enteros consecutivos en orden descendente comenzando en $n$. Esta fórmula también se deriva del principio del producto. Hay $n$ opciones para la primera posición, $n - 1$ para la segunda, y así sucesivamente para $k$ posiciones. Las selecciones ordenadas cuentan los rankings, los podios y las asignaciones de diferentes oficinas a diferentes personas. En una carrera con $8$ atletas, hay $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$ posibles podios.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-0.6 ymax=2.8 poligoni="0,0 2,0 2,1.5 0,1.5;3.5,0 5.5,0 5.5,1.5 3.5,1.5;7,0 9,0 9,1.5 7,1.5" etichette="0.75,0.55,8;4.25,0.55,7;7.75,0.55,6;2.6,0.55,·;6.1,0.55,·;0.45,1.95,1.er puesto;3.95,1.95,2.º puesto;7.45,1.95,3.er puesto" titolo="Las opciones para los tres puestos del podio con $8$ atletas dan $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$."}

:::

:::osservazione{#permutazioni-come-disposizioni titolo="Permutaciones y variaciones"}
Cuando $k = n$, cada selección ordenada usa todos los objetos y es por tanto una permutación. En efecto, $D_{n,n} = n! = P_n$. La fórmula factorial da el mismo resultado por la convención $0! = 1$, dado que $\dfrac{n!}{0!} = n!$.
:::

:::esempio{#cifre-diverse titolo="Números con cifras distintas"}
Las cifras $1$, $2$, $3$, $4$ y $5$ pueden formar $D_{5,3} = 5 \cdot 4 \cdot 3 = 60$ números de $3$ cifras distintas. El orden importa ($123$ y $321$ son números diferentes), y no se repite ningún dígito. Si hay $0$ disponible, hay una opción menos para la primera posición porque un número de tres cifras no puede comenzar con $0$. Con las cifras de $0$ a $9$, hay $9$ opciones de $1$ a $9$ para el primera cifra, $9$ cifras restantes, incluidos $0$ para el segundo, y $8$ cifras restantes para el tercero. La cantidad de números de $3$ cifras con cifras distintas es, por tanto, $9 \cdot 9 \cdot 8 = 648$.
:::

## Variaciones con repetición

:::definizione{#disposizioni-con-ripetizione titolo="Variaciones con repetición"}
En una **selección ordenada con repetición** de $n$ objetos, haga $k$ elecciones y grábelas en $k$ posiciones. Cada una de las $k$ posiciones contiene uno de los $n$ objetos, y el mismo objeto puede aparecer más de una vez. Aquí $k$ puede incluso superar $n$. El número de variaciones con repetición es
$$
D'_{n,k} = n^k ,
$$
porque cada una de las $k$ posiciones puede ser llenada en $n$ maneras independientemente de las otras. Por el principio del producto, multiplica $k$ factores iguales a $n$. Selecciones ordenadas con códigos de conteo de repetición, PIN y contraseñas en las que un símbolo puede repetirse. Hay $10^4 = 10\,000$ PIN con $4$ cifras, cada uno de $0$ a $9$.
:::

:::esempio{#codici-e-totocalcio titolo="Códigos y quinielas de fútbol"}
Cuando las posiciones tienen diferentes números de opciones, aplique el principio del producto directamente. Un código consta de $2$ letras elegidas de las $21$ letras del alfabeto italiano, seguido de $3$ cifras. Tanto las letras como las cifras pueden repetirse. El código puede ser formado en
$$
21^2 \cdot 10^3 = 441 \cdot 1000 = 441\,000
$$
maneras. En el grupo de fútbol Totocalcio de Italia, una entrada asigna uno de los tres símbolos $1$, $X$ o $2$ a cada partido. Para $14$ partidos, hay $3^{14} = 4\,782\,969$ posibles entradas.
:::

:::attenzione
Para variaciones con repetición, la base de la potencia es el número de símbolos disponibles y el exponente es el número de posiciones. El número de secuencias de $3$ monedas, con caras denotadas por T y cruces por C, es $2^3 = 8$, *no* $3^2 = 9$.
$$
TTT, \quad TTC, \quad TCT, \quad TCC, \quad CTT, \quad CTC, \quad CCT, \quad CCC .
$$

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-0.8 ymax=7.8 linee="0,3.5 3,5.5;0,3.5 3,1.5;3,5.5 6,6.5;3,5.5 6,4.5;3,1.5 6,2.5;3,1.5 6,0.5;6,6.5 9,7;6,6.5 9,6;6,4.5 9,5;6,4.5 9,4;6,2.5 9,3;6,2.5 9,2;6,0.5 9,1;6,0.5 9,0" punti="0,3.5,pieno;3,5.5,pieno;3,1.5,pieno;6,6.5,pieno;6,4.5,pieno;6,2.5,pieno;6,0.5,pieno;9,7,pieno;9,6,pieno;9,5,pieno;9,4,pieno;9,3,pieno;9,2,pieno;9,1,pieno;9,0,pieno" etichette="2.6,5.85,T;2.6,0.75,C;5.6,6.85,T;5.6,4.85,C;5.6,2.85,T;5.6,0.85,C;9.3,6.85,TTT;9.3,5.85,TTC;9.3,4.85,TCT;9.3,3.85,TCC;9.3,2.85,CTT;9.3,1.85,CTC;9.3,0.85,CCT;9.3,-0.15,CCC" titolo="Cada uno de los $3$ lanzamientos tiene $2$ opciones, lo que da $2^3 = 8$ secuencias."}

:::

## Combinaciones y coeficientes binomiales

:::definizione{#combinazioni-semplici titolo="Combinaciones sin repetición"}
Para formar una **combinación sin repetición** de $n$ objetos distintos, tome $k$ de ellos para hacer un grupo de tamaño $k$, con $k \leq n$. El grupo contiene $k$ objetos diferentes elegidos de los $n$ disponibles, sin tener en cuenta el orden. Dos combinaciones difieren solo si contienen objetos diferentes. El número de combinaciones sin repetición es
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \frac{n!}{k! \, (n - k)!} .
$$
Dividir por $k!$ porque cada grupo de $k$ objetos aparece entre las selecciones ordenadas en los $k!$ órdenes posibles, pero solo una vez entre las combinaciones. Las combinaciones cuentan comités, equipos, manos de cartas y grupos de preguntas elegidas de una lista. Una delegación de $2$ personas puede ser elegida de $6$ personas en
$$
C_{6,2} = \frac{6 \cdot 5}{2 \cdot 1} = 15
$$
maneras.
:::

:::definizione{#coefficiente-binomiale titolo="Coeficiente binomial"}
El número $C_{n,k}$ también puede ser escrito $\dbinom{n}{k}$. Esto se lee "$n$ elegir $k$" y se llama **coeficiente binomial**.
$$
\binom{n}{k} = \frac{n!}{k! \, (n - k)!} = \frac{n \cdot (n - 1) \cdots (n - k + 1)}{k!} .
$$
Para el cálculo a mano, la segunda forma es la más rápida. Usar $k$ factores descendentes empezando desde $n$ en el numerador y $k!$ en el denominador. Por ejemplo,
$$
\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = \frac{720}{6} = 120 .
$$
:::

:::teorema{#proprieta-binomiale titolo="Propiedades de los coeficientes binomiales"}
Las siguientes tres igualdades se mantienen para cada número natural $n \geq 1$ y cada $k$ de tal manera que $0 \leq k \leq n$.

- $\dbinom{n}{0} = \dbinom{n}{n} = 1$, porque solo hay una manera de elegir ningún objeto y solo una manera de elegir todos ellos.
- $\dbinom{n}{1} = n$, porque elegir un objeto significa especificar cuál.
- $\dbinom{n}{k} = \dbinom{n}{n - k}$, porque elegir los $k$ objetos a tomar es equivalente a elegir los $n - k$ objetos a dejar atrás.

La tercera propiedad se llama **simetría**. Esto nos permite reemplazar $k$ con $n - k$ cuando $n - k$ es más pequeño. Por ejemplo, $\dbinom{20}{18} = \dbinom{20}{2} = \dfrac{20 \cdot 19}{2} = 190$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=10.5 ymin=-1.6 ymax=5 poligoni="0,0 1.1,0 1.1,0.2 0,0.2;1.5,0 2.6,0 2.6,1.2 1.5,1.2;3,0 4.1,0 4.1,3 3,3;4.5,0 5.6,0 5.6,4 4.5,4;6,0 7.1,0 7.1,3 6,3;7.5,0 8.6,0 8.6,1.2 7.5,1.2;9,0 10.1,0 10.1,0.2 9,0.2" etichette="0.3,0.55,1;0.45,-0.5,0;1.8,1.55,6;1.95,-0.5,1;3.3,3.35,15;3.45,-0.5,2;4.8,4.35,20;4.95,-0.5,3;6.3,3.35,15;6.45,-0.5,4;7.8,1.55,6;7.95,-0.5,5;9.3,0.55,1;9.45,-0.5,6;9.4,-1.2,k" titolo="Los coeficientes $\dbinom{6}{k}$ para $k = 0, 1, \dots, 6$. Los valores $1$, $6$, $15$, $20$, $15$, $6$ y $1$ se leen igual en ambos sentidos porque $\dbinom{6}{k} = \dbinom{6}{6 - k}$."}

:::

:::esempio{#strette-di-mano titolo="Apretones de manos y torneos de todos contra todos"}
Si cada una de las $n$ personas se da la mano una vez con cada otra persona, cada apretón de manos corresponde a un par de personas y el orden dentro de un par no importa. El número de apretones de manos es
$$
\binom{n}{2} = \frac{n \, (n - 1)}{2} .
$$
Con $4$ personas, hay $\dbinom{4}{2} = 6$ apretones de manos. Con $10$ personas, hay $\dfrac{10 \cdot 9}{2} = 45$. El mismo cálculo cuenta los partidos en un solo torneo de ida y vuelta, en el que cada equipo juega con todos los demás equipos una vez. En un torneo de casa y fuera, cada par de equipos juega dos veces, una vez en el lugar de cada equipo. El orden importa y hay $D_{n,2} = n \, (n - 1)$ juegos.

::grafico{assi=0 uguale=1 xmin=-1 xmax=4 ymin=-0.8 ymax=3.8 linee="0,0 3,0 3,3 0,3 0,0;0,0 3,3;3,0 0,3" punti="0,0,pieno;3,0,pieno;3,3,pieno;0,3,pieno" etichette="-0.45,-0.45,A;3.15,-0.45,B;3.15,3.2,C;-0.45,3.2,D" titolo="Cuatro personas $A$, $B$, $C$ y $D$. Cada segmento de línea representa un apretón de manos, y hay $\dbinom{4}{2} = 6$ segmentos."}

:::

:::esempio{#diagonali-di-un-poligono titolo="Diagonales de un polígono"}
Una **diagonal** de un polígono es un segmento que une dos vértices no consecutivos. En un polígono con $n$ vértices, $\dbinom{n}{2}$ segmentos unen pares de vértices, y $n$ de estos segmentos son lados. El número de diagonales es
$$
\binom{n}{2} - n = \frac{n \, (n - 1)}{2} - n = \frac{n \, (n - 3)}{2} .
$$
Otra forma de obtener el mismo resultado es contar $n - 3$ diagonales de cada vértice, una a cada vértice distinto de sí mismo o de cualquiera de sus vecinos. El producto $n \, (n - 3)$ cuenta cada diagonal dos veces, una desde cada punto final, y, por tanto, se divide por $2$. Un pentágono tiene $\dfrac{5 \cdot 2}{2} = 5$ diagonales, un hexágono tiene $\dfrac{6 \cdot 3}{2} = 9$ y un decágono tiene $\dfrac{10 \cdot 7}{2} = 35$.

::grafico{assi=0 uguale=1 xmin=-3 xmax=3 ymin=-2.4 ymax=2.6 poligoni="0,2 -1.902,0.618 -1.176,-1.618 1.176,-1.618 1.902,0.618" linee="0,2 -1.176,-1.618;0,2 1.176,-1.618;-1.902,0.618 1.902,0.618;-1.902,0.618 1.176,-1.618;1.902,0.618 -1.176,-1.618" punti="0,2,pieno;-1.902,0.618,pieno;-1.176,-1.618,pieno;1.176,-1.618,pieno;1.902,0.618,pieno" titolo="Un pentágono tiene $\dfrac{5 \cdot (5 - 3)}{2} = 5$ diagonales. Hay $2$ de cada vértice, y cada diagonal tiene dos extremos."}

:::

## Elección de un método de recuento

:::osservazione{#scelta-del-modello titolo="¿Importa el orden? ¿Se permiten repeticiones?"}
Dos preguntas sobre el problema determinan qué método de conteo usar.

- En primer lugar, ¿*importa el orden*? ¿El intercambio de dos de los objetos seleccionados daría un resultado diferente? El orden importa en un podio porque el primer y segundo lugar son diferentes. El orden no importa en una comisión cuyos miembros tienen todos el mismo papel.
- En segundo lugar, ¿*se permiten repeticiones*? ¿Se puede elegir el mismo objeto más de una vez? En un PIN, una cifra puede repetirse. En un podio, un atleta ocupa solo un lugar.

Si no se permiten asuntos de orden y repeticiones, contar variaciones sin repetición, $D_{n,k}$. Cuando se usan todos los objetos, estas son las permutaciones $P_n$. Si se permiten asuntos de orden y repeticiones, contar variaciones con repetición, $D'_{n,k} = n^k$. Si el orden no importa y no se permiten repeticiones, contar combinaciones, $C_{n,k}$.
:::

:::esempio{titolo="Tres formas de contar las parejas de un grupo de cinco personas"}
Considerar tres maneras de elegir a dos personas de un grupo de $5$.

- Un presidente y un secretario ocupan diferentes cargos, y, por tanto, el orden importa y hay $D_{5,2} = 5 \cdot 4 = 20$ formas de elegirlos.
- Al elegir $2$ representantes que tendrán el mismo papel, el orden no importa y hay $C_{5,2} = \dfrac{5 \cdot 4}{2} = 10$ maneras.
- Al otorgar un premio de enero y un premio de febrero que pueden ir a la misma persona, se permiten asuntos de orden y repeticiones. Hay $D'_{5,2} = 5^2 = 25$ maneras.
:::

:::osservazione{#scelte-composte titolo="Elecciones en varias etapas y casos alternativos"}
Cuando una selección implica varias opciones independientes, contar cada una usando el método apropiado y multiplicar los resultados por el principio del producto. Un comité de $2$ hombres elegidos de $5$ y $3$ mujeres elegidas de $6$ puede ser formado en
$$
\binom{5}{2} \cdot \binom{6}{3} = 10 \cdot 20 = 200
$$
maneras. Cuando una pregunta permite varios casos alternativos, como "exactamente $2$ hombres o exactamente $3$ hombres", cuente cada caso por separado y agregue los resultados por el principio de la suma.
:::

## Recuento mediante el complementario

:::teorema{#conteggio-per-complementare titolo="Recuento del complementario"}
Supongamos que hay $N$ resultados posibles y $M$ de ellos *no* tienen una propiedad específica. El número que sí tiene la propiedad es
$$
N - M .
$$
Todo resultado tiene la propiedad o carece de ella. Los casos son mutuamente excluyentes, y, por tanto, por el principio de la suma, $N$ es la suma de los dos recuentos. Este método es el más rápido para las preguntas que piden «al menos uno». Para contar los resultados con *al menos un* elemento de cierto tipo, se restan del total los resultados sin *ningún* elemento de ese tipo. Hay $10^3 = 1000$ códigos con $3$ cifras de $0$ a $9$ cuando se permite la repetición. El número sin la cifra $7$ es $9^3 = 729$ porque cada posición tiene $9$ opciones. El número de códigos con al menos un $7$ es, por tanto,
$$
1000 - 729 = 271 .
$$
:::

:::esempio{#almeno-una-donna titolo="Comités con al menos una mujer"}
Un comité de $3$ personas se elige entre $4$ hombres y $3$ mujeres. Hay $\dbinom{7}{3} = 35$ comités posibles en total, de los cuales $\dbinom{4}{3} = 4$ consisten solo en hombres. El número de comités con al menos una mujer es, por tanto, $35 - 4 = 31$. Un recuento directo considera tres casos, con una, dos o tres mujeres, y da el mismo resultado.
$$
\binom{3}{1} \binom{4}{2} + \binom{3}{2} \binom{4}{1} + \binom{3}{3} \binom{4}{0} = 18 + 12 + 1 = 31 .
$$

::venn{tipo="incluso" zone="a" nomi="groups,men only" etichetteNomi="grupos,solo hombres" elementi="a:31;ab:4" titolo="De los $\dbinom{7}{3} = 35$ comités posibles, $4$ están compuestos solo por hombres y $35 - 4 = 31$ incluyen al menos una mujer."}

:::

:::attenzione
Elegir a una mujer primero y luego elegir a las otras dos personas de entre todos los que permanecen cuenta algunos comités más de una vez. Con los números de este ejemplo, esto da $3 \cdot \dbinom{6}{2} = 3 \cdot 15 = 45$, que excede de $31$. Un comité de dos mujeres y un hombre, por ejemplo, aparece dos veces porque cualquiera de las mujeres puede ser elegida primero.
:::

## Métodos rápidos para preguntas de test

:::osservazione{#metodi-rapidi titolo="Maneras rápidas de verificar un resultado"}
En un examen cronometrado, las siguientes comprobaciones ayudan a verificar un recuento.

- Antes de calcular, **identificar el método de recuento** preguntándose si importa el orden y si se permiten repeticiones. Las opciones de prueba a menudo incluyen los resultados de los otros métodos. Si la respuesta correcta es $C_{8,3} = 56$, las opciones también pueden incluir $D_{8,3} = 336$ y $8^3 = 512$.
- **Compara los tamaños de los resultados**. Para los mismos $n$ y $k$, se deduce que $C_{n,k} \leq D_{n,k} \leq n^k$. Las combinaciones ignoran el orden, y toda disposición sin repetición es posible cuando se permite la repetición. Una opción que viola estas desigualdades utiliza el método equivocado.
- **Simplificar los factoriales** antes de multiplicar. Por ejemplo, $\dfrac{10!}{7! \cdot 3!} = \dfrac{10 \cdot 9 \cdot 8}{6} = 120$ sin calcular $10!$.
- **Pruebe con números pequeños**. Si la fórmula correcta no está clara, resuelve el mismo problema con $3$ o $4$ objetos enumerando los resultados a mano, luego compara el resultado con las fórmulas.
- **Comprobar las opciones**. Para una pregunta inversa como "¿Cuántos lados tiene un polígono con $20$ diagonales?", sustituya las opciones en la fórmula. Con $n = 8$, el resultado es $\dfrac{8 \cdot 5}{2} = 20$.

La dirección del cambio da otro control. Una restricción adicional, como exigir que dos personas se mantengan juntas o prohibir una cifra, no puede aumentar el número de resultados. Permitir la repetición no puede disminuirla.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=11 ymin=-1 ymax=6.2 poligoni="0,0 2.6,0 2.6,0.56 0,0.56;3.6,0 6.2,0 6.2,3.36 3.6,3.36;7.2,0 9.8,0 9.8,5.12 7.2,5.12" etichette="0.1,0.96,C₈,₃ = 56;0.1,-0.5,combinaciones;3.7,3.76,D₈,₃ = 336;3.7,-0.5,variaciones;7.3,5.52,8³ = 512;7.3,-0.5,con repetición" titolo="Para $n = 8$ y $k = 3$, los tres recuentos satisfacen $C_{8,3} \leq D_{8,3} \leq 8^3$, como se muestra por $56 \leq 336 \leq 512$."}
:::
