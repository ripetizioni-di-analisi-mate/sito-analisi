---
titolo: "Números decimales, proporciones y porcentajes"
sommario: "Qué son los números decimales, cómo se opera con ellos y cómo se redondean, cómo se pasa de una fracción a un decimal y viceversa, qué son las razones, las escalas y las proporciones, cuándo dos magnitudes son directa o inversamente proporcionales y cómo se calculan porcentajes, descuentos, aumentos y variaciones porcentuales sucesivas."
---

## Números decimales

:::definizione{#numeri-decimali titolo="Números decimales"}
Un número **decimal** se escribe con una coma decimal, como $3{,}58$. Las cifras a la izquierda de la coma forman la **parte entera** y las de la derecha forman la **parte decimal**. En la parte decimal, la primera cifra indica las décimas, la segunda las centésimas y la tercera las milésimas.
$$
0{,}1 = \frac{1}{10} ,
\qquad
0{,}01 = \frac{1}{100} ,
\qquad
0{,}001 = \frac{1}{1000} .
$$
Cada posición a la derecha vale la décima parte de la anterior, igual que ocurre con las unidades, las decenas y las centenas de los números naturales. Por ejemplo,
$$
3{,}58 = 3 + \frac{5}{10} + \frac{8}{100} ,
$$
es decir, $3$ unidades, $5$ décimas y $8$ centésimas. Añadir ceros al final de la parte decimal no cambia el valor del número, por lo que $2{,}5 = 2{,}50 = 2{,}500$. Los decimales representan cantidades que se encuentran entre dos números naturales, como un precio de $2{,}50$ euros o una longitud de $1{,}75$ metros.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.3 0,0.3;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.25 5,0.25;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.3 10,0.3" punti="3,0,pieno;7.5,0,pieno" etichette="-0.15,-0.9,0;4.55,-0.9,0,5;9.85,-0.9,1;2.65,0.6,0,3;6.95,0.6,0,75" xmin=-1 xmax=11 ymin=-1.4 ymax=1.3 titolo="El segmento de $0$ a $1$ se divide en diez partes iguales. El número $0{,}3$ se encuentra en la tercera marca después del cero y $0{,}75$ está a medio camino entre $0{,}7$ y $0{,}8$"}

:::

:::teorema{#confronto-decimali titolo="Comparación de decimales"}
De dos números decimales es mayor el que tiene mayor parte entera. Si las partes enteras coinciden, se comparan las décimas. Si también coinciden las décimas, se comparan las centésimas y así sucesivamente de izquierda a derecha. Por ejemplo, $4{,}2 > 3{,}9$ porque $4 > 3$. Además, $2{,}48 < 2{,}5$ porque las partes enteras son iguales y las cifras de décimas son $4$ y $5$, respectivamente. Esta regla se puede usar para ordenar decimales y colocarlos en la recta numérica.
:::

:::attenzione
Un número decimal con más cifras después de la coma puede ser menor que otro con menos cifras. Por ejemplo, $0{,}65 < 0{,}7$ aunque $65$ es mayor que $7$. Escribir $0{,}7 = 0{,}70$ da a ambos números el mismo número de decimales, por lo que comparar $65$ centésimas con $70$ centésimas da el resultado directamente.
:::

## Operaciones con decimales

:::teorema{#addizione-sottrazione-decimali titolo="Suma y resta"}
Para sumar o restar dos decimales se escribe uno debajo del otro con las comas alineadas, de modo que las décimas coincidan con las décimas y las centésimas con las centésimas. Las posiciones vacías se completan con ceros. A continuación se opera como con los números naturales y se coloca la coma en la misma columna. Por ejemplo,
$$
\begin{array}{r}
12{,}50 \\
+\ \ 3{,}47 \\
\hline
15{,}97
\end{array}
\qquad\qquad
\begin{array}{r}
8{,}00 \\
-\ \ 2{,}35 \\
\hline
5{,}65
\end{array}
$$
Al alinear las comas se suman cifras del mismo valor posicional, igual que con las unidades y las decenas.
:::

:::richiamo{titolo="Multiplicación de fracciones"}
Si es $b \neq 0$ y $d \neq 0$, entonces $\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a \cdot c}{b \cdot d}$.
:::

::::teorema{#moltiplicazione-decimali titolo="Multiplicación"}
Para multiplicar dos decimales se multiplican los números sin tener en cuenta las comas. El número de decimales en el producto es el número total de decimales en los dos factores. Por ejemplo,
$$
2{,}4 \cdot 0{,}15 = 0{,}360 = 0{,}36 ,
$$
porque $24 \cdot 15 = 360$ y los factores tienen $1 + 2 = 3$ decimales en total. Del mismo modo, $0{,}4 \cdot 0{,}3 = 0{,}12$ porque $4 \cdot 3 = 12$ y dos decimales son necesarios.

:::dimostrazione
Escribir cada factor como una fracción con el denominador $10$, $100$ o $1000$. Para el primer ejemplo,
$$
2{,}4 \cdot 0{,}15 = \frac{24}{10} \cdot \frac{15}{100} = \frac{24 \cdot 15}{10 \cdot 100} = \frac{360}{1000} = 0{,}360 .
$$
El denominador $1000$ tiene tres ceros, uno para la posición decimal en $2{,}4$ y dos para las posiciones decimales en $0{,}15$. El resultado tiene tres decimales.
:::
::::

:::teorema{#moltiplicazione-divisione-per-10 titolo="Multiplicación y división por 10, 100 y 1000"}
Multiplicar un número por $10$, $100$ o $1000$ mueve la coma decimal uno, dos o tres lugares a la derecha. Al dividirlo entre $10$, $100$ o $1000$, la coma se desplaza una, dos o tres posiciones a la izquierda. Se añaden ceros donde faltan cifras. Por ejemplo,
$$
3{,}25 \cdot 100 = 325 ,
\qquad
0{,}6 \cdot 1000 = 600 ,
\qquad
\frac{47}{1000} = 0{,}047 .
$$
Esta regla se deduce de la multiplicación de decimales, ya que $3{,}25 \cdot 100 = \dfrac{325}{100} \cdot 100 = 325$. También se puede utilizar para convertir unidades de medida. Por ejemplo, $1{,}8$ metros son $1{,}8 \cdot 100 = 180$ centímetros.
:::

:::richiamo{titolo="Propiedad de invariancia de la división"}
Si es $b \neq 0$ y $k \neq 0$, entonces $\dfrac{a}{b} = \dfrac{a \cdot k}{b \cdot k}$.
:::

:::teorema{#divisione-decimali titolo="División"}
Para dividir un decimal entre otro se multiplican el dividendo y el divisor por $10$, $100$ o $1000$, según sea necesario para que el divisor sea un número natural. A continuación se efectúa la división. El cociente permanece igual por la propiedad de invariancia de la división. Por ejemplo,
$$
\frac{7{,}5}{0{,}25} = \frac{7{,}5 \cdot 100}{0{,}25 \cdot 100} = \frac{750}{25} = 30 ,
\qquad
\frac{1{,}2}{0{,}4} = \frac{12}{4} = 3 .
$$
En el segundo ejemplo, tanto el dividendo como el divisor se multiplicaron por $10$.
:::

:::osservazione{#moltiplicare-per-numeri-minori-di-uno titolo="Multiplicación por un número menor que 1"}
Cuando un número positivo se multiplica por un decimal entre $0$ y $1$, el resultado es *menor* que el número original. Por ejemplo, $8 \cdot 0{,}5 = 4$ porque multiplicar por $0{,}5 = \dfrac{1}{2}$ significa tomar la mitad. Cuando un número positivo se divide por un decimal entre $0$ y $1$, el resultado es *mayor*. Por ejemplo, $\dfrac{8}{0{,}5} = \dfrac{80}{5} = 16$ porque $8$ contiene $16$ mitades.
:::

## Redondeo

:::definizione{#arrotondamento titolo="Redondeo"}
**Redondear** un número a las décimas, a las centésimas o a otra posición consiste en sustituirlo por el número más próximo cuya última cifra ocupa esa posición. Se observa la cifra situada inmediatamente a la derecha de la posición de redondeo.

- Si la cifra siguiente es $0$, $1$, $2$, $3$ o $4$, la cifra en el lugar de redondeo permanece igual.
- Si la cifra siguiente es $5$, $6$, $7$, $8$ o $9$, la cifra en el lugar de redondeo aumenta en $1$.

En ambos casos se eliminan las cifras restantes. Por ejemplo, al redondear $2{,}64$ a las décimas se obtiene $2{,}6$ porque la cifra de las centésimas es $4$, mientras que $3{,}85$ se redondea a $3{,}9$ porque la cifra de las centésimas es $5$. El número $3{,}85$ se encuentra a medio camino entre $3{,}8$ y $3{,}9$, y la regla lo redondea a $3{,}9$. Se redondea cuando un resultado tiene más cifras de las necesarias para el uso que se le va a dar. Por ejemplo, un precio de $12{,}347$ euros redondeado a las centésimas es de $12{,}35$ euros.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.3 0,0.3;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.25 5,0.25;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.3 10,0.3" punti="4,0,pieno" segmenti="0,0.6,4,0.6;4,1.3,10,1.3" etichette="-0.7,-0.9,2,60;3.3,-0.9,2,64;9.3,-0.9,2,70;1.4,0.8,0,04;6.4,1.5,0,06" xmin=-1 xmax=11 ymin=-1.4 ymax=2 titolo="El número $2{,}64$ está a una distancia de $0{,}04$ de $2{,}6$ y de $0{,}06$ de $2{,}7$, por lo que al redondearlo a las décimas se obtiene $2{,}6$"}

:::

:::esempio{titolo="Redondeo con llevadas"}
El número $7{,}96$ se redondea a $8{,}0$ al aproximarlo a las décimas. Su cifra de las centésimas es $6$, por lo que las $9$ décimas pasan a ser $10$ décimas, es decir, una unidad más. Por la misma razón, al redondear $0{,}4982$ a las centésimas se obtiene $0{,}50$. El cero final muestra que el número fue redondeado a las centésimas.
:::

## Fracciones y decimales

:::definizione{#da-frazione-a-decimale titolo="La expresión decimal de una fracción"}
Una fracción es el cociente de su numerador y denominador, como se discute en el capítulo sobre fracciones. Por tanto, dividir el numerador por el denominador da el decimal correspondiente a la fracción. Por ejemplo, $\dfrac{3}{4} = 0{,}75$ porque $3$ dividido por $4$ da $0{,}75$, y $\dfrac{9}{5} = 1{,}8$. La división tiene dos resultados posibles.

- En algún momento el resto es $0$ y la división termina. El resultado se llama **decimal exacto**, tal como $0{,}75$.
- El resto nunca es $0$ y, a partir de cierta posición, se repiten las mismas cifras. El resultado se llama **decimal periódico**.

Por ejemplo, $\dfrac{1}{3} = 0{,}333\ldots$, donde la cifra $3$ se repite indefinidamente. El grupo de cifras que se repite se llama **período**. Se dibuja una barra sobre él, por lo que $\dfrac{1}{3} = 0.\overline{3}$.
:::

:::definizione{#decimali-periodici titolo="Decimales periódicos puros y mixtos"}
Un decimal periódico es **puro** si el período comienza inmediatamente después de la coma decimal, como en $0.\overline{3}$ o $2.\overline{18}$. Es **mixto** si entre la coma decimal y el período hay otras cifras. Estas cifras forman el **anteperíodo**. Por ejemplo,
$$
\frac{7}{6} = 1{,}1666\ldots = 1{,}1\overline{6} ,
$$
donde la parte entera es $1$, el anteperíodo es $1$ y el período es $6$. Esta distinción ayuda a escribir la fracción correspondiente a un decimal periódico.
:::

:::teorema{#decimali-limitati-periodici titolo="Cuándo es exacta la expresión decimal de una fracción"}
Considerar una fracción irreducible. Si el denominador no tiene otros factores primos que $2$ y $5$, el decimal termina. En caso contrario, el decimal es periódico. Por ejemplo, $\dfrac{7}{20}$ da un decimal exacto porque $20 = 2^2 \cdot 5$, y de hecho $\dfrac{7}{20} = 0{,}35$. Por el contrario, $\dfrac{5}{12}$ da un decimal periódico porque $12 = 2^2 \cdot 3$ contiene el factor $3$, y de hecho $\dfrac{5}{12} = 0{,}41\overline{6}$.

La regla se deriva del hecho de que $10 = 2 \cdot 5$. Cuando el denominador contiene solo los factores $2$ y $5$, la fracción puede escribirse como una fracción equivalente con el denominador $10$, $100$ o $1000$. Por ejemplo, $\dfrac{7}{20} = \dfrac{7 \cdot 5}{20 \cdot 5} = \dfrac{35}{100}$. Con otro factor primo en el denominador, tal como $3$, esto es imposible porque los números $10$, $100$, $1000, \ldots$ tienen solo $2$ y $5$ como factores primos.
:::

:::teorema{#frazione-decimale-limitato titolo="Expresión de un decimal exacto como fracción"}
Un decimal exacto es igual a la fracción cuyo numerador es el número escrito sin la coma decimal y cuyo denominador es $1$ seguido por tantos ceros como decimales. La fracción se reduce entonces a su forma irreducible. Por ejemplo,
$$
0{,}35 = \frac{35}{100} = \frac{7}{20} ,
\qquad
2{,}4 = \frac{24}{10} = \frac{12}{5} .
$$
La regla se sigue de los valores de posición de las cifras porque $0{,}35$ es $35$ centésimas y $2{,}4$ es $24$ décimas.
:::

::::teorema{#frazione-generatrice titolo="Fracción generatriz de un decimal periódico"}
Cada decimal periódico se puede escribir como una **fracción equivalente** mediante el siguiente procedimiento.

- Para hallar el numerador se escribe el número sin la coma hasta el final del primer período y se resta el número formado por las cifras anteriores al período.
- En el denominador se escribe un $9$ por cada cifra del período y después un $0$ por cada cifra del anteperíodo.

Por ejemplo,
$$
0.\overline{45} = \frac{45}{99} = \frac{5}{11} ,
\qquad
1{,}2\overline{3} = \frac{123 - 12}{90} = \frac{111}{90} = \frac{37}{30} .
$$
Las fracciones generatrices permiten operar con decimales periódicos, cuyas infinitas cifras impiden escribirlos completos en columnas. Por ejemplo, $0.\overline{3} + 0.\overline{6} = \dfrac{3}{9} + \dfrac{6}{9} = 1$.

:::dimostrazione
Sea $x = 0.\overline{45}$, es decir, $x = 0{,}4545\ldots$. El período tiene dos cifras, por lo que se multiplica por $100$ para desplazar la coma decimal dos posiciones.
$$
100 \cdot x = 45{,}4545\ldots
$$
Los números $100 \cdot x$ y $x$ tienen la misma parte decimal. Al restar $x$ de $100 \cdot x$ se anulan las partes decimales y queda $99 \cdot x = 45$, es decir, $x = \dfrac{45}{99}$.

Para $x = 1{,}2\overline{3}$, es decir, $x = 1{,}2333\ldots$, se desplaza primero la coma hasta el final del anteperíodo y después hasta el final del período.
$$
10 \cdot x = 12{,}333\ldots ,
\qquad
100 \cdot x = 123{,}333\ldots
$$
Estos dos números tienen la misma parte fraccionaria, por lo que $100 \cdot x - 10 \cdot x = 123 - 12$, es decir, $90 \cdot x = 111$. Se tiene $x = \dfrac{111}{90}$, precisamente la fracción dada por la regla.
:::
::::

:::osservazione{#numeri-razionali-decimali titolo="Números decimales y racionales"}
Toda fracción da lugar a un decimal exacto o periódico y todo decimal exacto o periódico equivale a una fracción. Por tanto, los números racionales $\mathbb{Q}$, introducidos en el capítulo sobre fracciones, son precisamente los decimales exactos y los periódicos. Por ejemplo, $0{,}125 = \dfrac{1}{8}$ y $0.\overline{1} = \dfrac{1}{9}$ son números racionales. En el capítulo sobre potencias y raíces se presenta un número, $\sqrt{2}$, con infinitas cifras decimales que no se repiten de forma periódica.
:::

## Razones y escalas

:::definizione{#rapporto titolo="Razón"}
La **razón** de dos números $a$ y $b$, con $b \neq 0$, es el cociente $\dfrac{a}{b}$, también escrito $a : b$. Una razón indica cuántas veces cabe el segundo número en el primero o qué fracción del segundo representa el primero. Por ejemplo, en un grupo de $12$ adultos y $8$ niños, la razón de adultos a niños es
$$
\frac{12}{8} = \frac{3}{2} ,
$$
Hay $3$ adultos por cada $2$ niños. Una razón se puede simplificar como una fracción.

::grafico{assi=0 uguale=1 punti="0,1.2,pieno;1,1.2,pieno;2,1.2,pieno;0.5,0,vuoto;1.5,0,vuoto;4,1.2,pieno;5,1.2,pieno;6,1.2,pieno;4.5,0,vuoto;5.5,0,vuoto;8,1.2,pieno;9,1.2,pieno;10,1.2,pieno;8.5,0,vuoto;9.5,0,vuoto;12,1.2,pieno;13,1.2,pieno;14,1.2,pieno;12.5,0,vuoto;13.5,0,vuoto" segmenti="3,-0.5,3,1.7;7,-0.5,7,1.7;11,-0.5,11,1.7" etichette="-3.4,1.2,adultos;-3.4,0,niños" xmin=-3.6 xmax=15 ymin=-0.8 ymax=2 titolo="Los $12$ adultos (puntos rellenos) y los $8$ niños (círculos abiertos) forman $4$ grupos iguales, cada uno con $3$ adultos y $2$ niños, por lo que la razón entre adultos y niños es $\dfrac{3}{2}$"}

Si las magnitudes son del mismo tipo, como dos longitudes, se expresan primero en la misma unidad. La razón de $30$ cm a $2$ m es $\dfrac{30}{200} = \dfrac{3}{20}$ porque $2$ m es $200$ cm. Si las magnitudes son de distinto tipo, su razón es una nueva magnitud. Por ejemplo, viajar $150$ km en $2$ horas da $\dfrac{150}{2} = 75$ kilómetros por hora, la velocidad promedio.
:::

:::definizione{#scala titolo="Escala de un mapa"}
La **escala** de un mapa o dibujo es la razón de una longitud en el dibujo a la longitud real correspondiente. Una escala de $1 : 50\,000$ indica que $1$ cm en el mapa representan $50\,000$ cm en la realidad. Como $1$ m $= 100$ cm, se tiene
$$
50\,000 \text{ cm} = \frac{50\,000}{100} \text{ m} = 500 \text{ m} .
$$
Por tanto, dos ciudades separadas por $6$ cm en el mapa distan $6 \cdot 500 = 3000$ m en la realidad, es decir, $3$ km. La escala se puede utilizar para encontrar distancias reales de las distancias medidas en el mapa, y viceversa.

::grafico{assi=0 uguale=1 linee="-0.3,1.5 6.6,1.5;-0.3,0 6.6,0;0,1.35 0,1.65;1,1.35 1,1.65;2,1.35 2,1.65;3,1.35 3,1.65;4,1.35 4,1.65;5,1.35 5,1.65;6,1.35 6,1.65;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15;6,-0.15 6,0.15" punti="0,1.5,pieno;6,1.5,pieno;0,0,pieno;6,0,pieno" segmenti="0,0.2,0,1.3;6,0.2,6,1.3" etichette="-0.1,2.1,0;0.9,2.1,1;1.9,2.1,2;2.9,2.1,3;3.9,2.1,4;4.9,2.1,5;5.7,2.1,6 cm;-0.2,-0.75,0;1.8,-0.75,1;3.8,-0.75,2;5.6,-0.75,3 km;-2.9,1.5,mapa;-2.9,0,distancia real" xmin=-3.2 xmax=7.2 ymin=-1.3 ymax=2.6 titolo="A escala $1 : 50\,000$, cada centímetro del mapa representa $500$ m sobre el terreno, por lo que los $6$ cm que separan las dos localidades en el mapa corresponden a $3$ km"}
:::

## Proporciones

:::definizione{#proporzione titolo="Proporción"}
Una **proporción** es una igualdad entre dos razones.
$$
a : b = c : d ,
$$
"$a$ es a $b$ como $c$ es a $d$", con $b \neq 0$ y $d \neq 0$. Los números $a$ y $d$ se llaman **extremos** y los números $b$ y $c$ se llaman **medios**. Por ejemplo, $2 : 3 = 8 : 12$ es una proporción porque $\dfrac{2}{3}$ y $\dfrac{8}{12}$ son fracciones equivalentes. Los extremos son $2$ y $12$, y los medios son $3$ y $8$.
:::

::::teorema{#proprieta-fondamentale titolo="Igualdad de los productos cruzados en una proporción"}
En cualquier proporción, el producto de los medios es igual al producto de los extremos.
$$
a : b = c : d
\qquad \text{si y solo si} \qquad
a \cdot d = b \cdot c .
$$
De hecho, en la proporción $2 : 3 = 8 : 12$ se obtiene $2 \cdot 12 = 24$ y $3 \cdot 8 = 24$. La propiedad se puede utilizar para comprobar si cuatro números forman una proporción. Por ejemplo, $3 : 5 = 9 : 16$ *no* es una proporción porque $3 \cdot 16 = 48$ mientras $5 \cdot 9 = 45$.

:::dimostrazione
La proporción significa que $\dfrac{a}{b} = \dfrac{c}{d}$. Multiplicar ambos lados por $b \cdot d$. A la izquierda, el factor $b$ se cancela, dejando $a \cdot d$. A la derecha, el factor $d$ se cancela, dejando $c \cdot b$. Por tanto, $a \cdot d = b \cdot c$. Usando los números del ejemplo, multiplicar $\dfrac{2}{3} = \dfrac{8}{12}$ por $3 \cdot 12 = 36$ da $2 \cdot 12 = 8 \cdot 3$, es decir, $24 = 24$. Por el contrario, si $a \cdot d = b \cdot c$, dividir ambos lados por $b \cdot d$ da $\dfrac{a}{b} = \dfrac{c}{d}$ de nuevo.
:::
::::

:::teorema{#termine-incognito titolo="El término desconocido de una proporción"}
Si se desconoce un término de una proporción, se representa mediante $x$ y se aplica la propiedad fundamental de las proporciones para hallarlo.

- Un medio desconocido es igual al producto de los extremos dividido entre el otro medio.
- Un extremo desconocido es igual al producto de los medios dividido entre el otro extremo.

Por ejemplo, en la proporción $4 : 10 = x : 25$, el término $x$ es uno de los medios, por lo que
$$
x = \frac{4 \cdot 25}{10} = \frac{100}{10} = 10 .
$$
En efecto, por la propiedad fundamental de las proporciones se obtiene $4 \cdot 25 = 10 \cdot x$ y al dividir ambos miembros entre $10$ resulta $x = \dfrac{4 \cdot 25}{10}$. En la proporción $1{,}5 : 2 = 6 : x$ el término $x$ es un extremo, por lo que
$$
x = \frac{2 \cdot 6}{1{,}5} = \frac{12}{1{,}5} = \frac{120}{15} = 8 .
$$
:::

## Magnitudes directa e inversamente proporcionales

:::definizione{#direttamente-proporzionali titolo="Magnitudes directamente proporcionales"}
Dos magnitudes $x$ y $y$ son **directamente proporcionales** si su razón $\dfrac{y}{x}$ es siempre el mismo número $k$, llamado **constante de proporcionalidad**. Entonces $y = k \cdot x$, y cuando $x$ se dobla o se triplica, $y$ también se dobla o se triplica. Por ejemplo, si un cuaderno cuesta $2$ euros, el coste $y$ de $x$ cuadernos es $y = 2 \cdot x$.

| Número de cuadernos $x$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| Coste $y$ en euros | $2$ | $4$ | $6$ | $8$ |

En cada columna la razón es $\dfrac{y}{x} = 2$. En el plano cartesiano, los puntos de la tabla pertenecen a una recta que pasa por el origen.

::grafico{f="2*x+0*sqrt(x)" punti="1,2,pieno;2,4,pieno;3,6,pieno;4,8,pieno" segmenti="3,0,3,6;0,6,3,6" xmin=-1 xmax=6 ymin=-2 ymax=12 nomi="x,y" legenda="y = 2x" titolo="Los puntos que representan el coste $y$ de $x$ cuadernos a $2$ euros cada uno pertenecen a una recta que pasa por el origen porque en todos ellos se cumple $\dfrac{y}{x} = 2$"}

:::

:::attenzione
Dos magnitudes pueden aumentar juntas sin ser directamente proporcionales. Un taxi cobra $3$ euros al inicio de un viaje y $1$ euros por cada kilómetro. Un trayecto de $2$ km cuesta $3 + 2 = 5$ euros, y un trayecto de $4$ km cuesta $3 + 4 = 7$ euros. La distancia se duplica, pero la tarifa va de $5$ a $7$ euros y no se duplica. De hecho, las razones $\dfrac{5}{2}$ y $\dfrac{7}{4}$ difieren.
:::

:::definizione{#inversamente-proporzionali titolo="Magnitudes inversamente proporcionales"}
Dos magnitudes $x$ y $y$ son **inversamente proporcionales** si su producto $x \cdot y$ es siempre el mismo número $k$. Entonces $y = \dfrac{k}{x}$, y cuando $x$ se dobla, $y$ se divide por la mitad. Por ejemplo, cuando se viaja $120$ km, el tiempo $y$ en horas y la velocidad $x$ en kilómetros por hora están relacionados por $x \cdot y = 120$.

| Velocidad $x$ en kilómetros por hora | $30$ | $40$ | $60$ | $120$ |
| --- | --- | --- | --- | --- |
| Tiempo $y$ en horas | $4$ | $3$ | $2$ | $1$ |

En cada columna el producto es $120$. Los puntos de la tabla se encuentran en una curva llamada rama de una **hipérbola**, que se acerca a los ejes sin tocarlos.

::grafico{f="120/x+0*sqrt(x)" punti="30,4,pieno;40,3,pieno;60,2,pieno;120,1,pieno" xmin=-20 xmax=180 ymin=-1 ymax=8 nomi="x,y" legenda="y = \dfrac{120}{x}" titolo="Los puntos que representan el tiempo $y$ necesario para recorrer $120$ km a velocidad $x$ pertenecen a una rama de hipérbola porque en todos ellos se cumple $x \cdot y = 120$"}

:::

:::osservazione{#regola-del-tre titolo="La regla de tres"}
Cuando dos magnitudes son proporcionales y se conoce un par de valores y un tercer valor, el cuarto valor se puede encontrar usando una proporción. Este método se llama la **regla de tres**.

- Como ejemplo de magnitudes directamente proporcionales, si $3$ kg de naranjas cuestan $4{,}50$ euros, el coste $x$ de $5$ kg cumple $3 : 4{,}50 = 5 : x$. Esto da $x = \dfrac{4{,}50 \cdot 5}{3} = \dfrac{22{,}50}{3} = 7{,}50$ euros.
- Para magnitudes inversamente proporcionales, $4$ amigos dividen un gasto y pagan $15$ euros cada uno, por lo que con $6$ amigos la parte de cada persona $x$ satisface $6 \cdot x = 4 \cdot 15$ porque el total es el mismo. Esto da $x = \dfrac{60}{6} = 10$ euros.

El tipo de proporcionalidad se puede determinar observando lo que le sucede a una magnitud cuando la otra se duplica. Con más amigos, la cuota de cada persona disminuye, por lo que las dos magnitudes son inversamente proporcionales.
:::

## Porcentajes

:::definizione{#percentuale titolo="Porcentaje"}
Un **porcentaje** es una fracción de denominador $100$ que se escribe con el símbolo $\%$ y se lee «por ciento». Por tanto,
$$
25\% = \frac{25}{100} = 0{,}25 ,
\qquad
5\% = \frac{5}{100} = 0{,}05 ,
\qquad
150\% = \frac{150}{100} = 1{,}5 .
$$
En otras palabras, $25\%$ significa $25$ partes de $100$. Los porcentajes se pueden usar para comparar cantidades tomadas de diferentes totales porque cada total se trata como dividido en $100$ partes. Algunos porcentajes corresponden a fracciones simples, tales como $50\% = \dfrac{1}{2}$, $25\% = \dfrac{1}{4}$, $20\% = \dfrac{1}{5}$ y $10\% = \dfrac{1}{10}$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,5 0,5" linee="0,0 10,0 10,10 0,10 0,0" segmenti="1,0,1,10;2,0,2,10;3,0,3,10;4,0,4,10;5,0,5,10;6,0,6,10;7,0,7,10;8,0,8,10;9,0,9,10;0,1,10,1;0,2,10,2;0,3,10,3;0,4,10,4;0,5,10,5;0,6,10,6;0,7,10,7;0,8,10,8;0,9,10,9" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=10.5 titolo="El cuadrado se divide en $100$ cuadrados pequeños iguales. Los $25$ cuadrados sombreados representan el $25\%$ del cuadrado completo, es decir, $\dfrac{25}{100} = \dfrac{1}{4}$"}

:::

:::teorema{#percentuale-di-un-numero titolo="Porcentaje de un número"}
Para hallar $p\%$ de un número $N$ se multiplica $N$ por la fracción $\dfrac{p}{100}$.
$$
\frac{p}{100} \cdot N .
$$
Por ejemplo, $15\%$ de $80$ es $\dfrac{15}{100} \cdot 80 = \dfrac{1200}{100} = 12$. También se puede multiplicar por el decimal equivalente y se obtiene $0{,}15 \cdot 80 = 12$. Para hallar $10\%$ de un número se desplaza la coma una posición a la izquierda, por lo que $10\%$ de $345$ es $34{,}5$. Tomar $20\%$ da el doble de esa cantidad, o $69$.
:::

:::osservazione{#tre-problemi-percentuali titolo="Parte, porcentaje y total"}
Un cálculo de porcentaje implica tres números, el total $N$, el porcentaje $p\%$ y la parte $P$. Satisfacen la proporción
$$
P : N = p : 100 ,
$$
porque la parte es al total como $p$ es a $100$. Dados dos de los tres números, se halla el tercero despejando el término desconocido de la proporción.

- Para encontrar la parte, $30\%$ de $250$ es $P = \dfrac{30 \cdot 250}{100} = 75$.
- Para encontrar el porcentaje, $18$ de $72$ es $p\%$ con $p = \dfrac{18 \cdot 100}{72} = 25$, es decir, $25\%$.
- Para encontrar el total, si $12$ es $40\%$ de un número $N$, entonces $N = \dfrac{12 \cdot 100}{40} = 30$.
:::

## Descuentos, aumentos y variaciones porcentuales sucesivas

:::richiamo{titolo="Propiedad distributiva"}
Para cualquiera de los tres números $a$, $b$ y $c$, se deduce que $a \cdot b + a \cdot c = a \cdot (b + c)$.
:::

:::teorema{#aumenti-e-sconti titolo="Aumentos y descuentos porcentuales"}
Un aumento de $p\%$ multiplica el valor $V$ por $1 + \dfrac{p}{100}$, y un descuento de $p\%$ lo multiplica por $1 - \dfrac{p}{100}$.
$$
V \cdot \left( 1 + \frac{p}{100} \right) ,
\qquad
V \cdot \left( 1 - \frac{p}{100} \right) .
$$
El número por el cual se multiplica el valor se llama **multiplicador**. Por ejemplo, un precio de $80$ euros aumentado en $15\%$ se convierte en $80 \cdot 1{,}15 = 92$ euros, y un precio de $45$ euros descontado en $20\%$ se convierte en $45 \cdot 0{,}8 = 36$ euros.

La regla se sigue de la propiedad distributiva. Aumentar $80$ por $15\%$ significa sumar a $80$ una cantidad igual a $15\%$ de $80$, es decir, calcular $80 + 0{,}15 \cdot 80$. Dado que $80 = 80 \cdot 1$, la propiedad distributiva da $80 \cdot (1 + 0{,}15) = 80 \cdot 1{,}15$ para esta suma. El mismo razonamiento se aplica a un descuento, con resta en lugar de suma.
:::

:::esempio{titolo="Del precio rebajado al precio original"}
Un par de zapatos con descuento de $20\%$ cuesta $64$ euros. El precio descontado es el precio original $V$ multiplicado por $0{,}8$, por lo que $V \cdot 0{,}8 = 64$. Por tanto, dividir por el multiplicador da el precio original.
$$
V = \frac{64}{0{,}8} = \frac{640}{8} = 80 \text{ euros} .
$$
El resultado es correcto porque $20\%$ de $80$ es $16$ y $80 - 16 = 64$.
:::

:::definizione{#variazione-percentuale titolo="Variación porcentual"}
Cuando una cantidad cambia de un valor inicial $V_1$, diferente de $0$, a un valor final $V_2$, su **cambio porcentual** es
$$
\frac{V_2 - V_1}{V_1} \cdot 100 .
$$
La diferencia se divide entre el valor *inicial*. El resultado es positivo para un aumento y negativo para una disminución. Por ejemplo, una factura que sube de $40$ a $46$ euros aumenta en $15\%$ porque $\dfrac{6}{40} \cdot 100 = 15$. Un precio que cae de $64$ a $48$ euros tiene un cambio porcentual de $-25\%$ porque $\dfrac{-16}{64} \cdot 100 = -25$, por lo que el precio disminuye en $25\%$.
:::

:::teorema{#percentuali-successive titolo="Variaciones porcentuales sucesivas"}
Cuando una cantidad experimenta dos variaciones porcentuales sucesivas, se multiplica su valor inicial por ambos factores para hallar el valor final. Esto es porque el segundo cambio se aplica al valor obtenido después del primer cambio. Por ejemplo, un precio de $100$ euros descontado primero por $20\%$ y luego por $10\%$ se convierte en
$$
100 \cdot 0{,}8 \cdot 0{,}9 = 80 \cdot 0{,}9 = 72 \text{ euros} .
$$
El multiplicador total es $0{,}8 \cdot 0{,}9 = 0{,}72$, por lo que el descuento total es $28\%$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,5 0,5;3,0 5,0 5,4 3,4;6,0 8,0 8,3.6 6,3.6" linee="-0.5,0 8.5,0" etichette="0.3,5.3,100 €;3.45,4.3,80 €;6.45,3.9,72 €;0.4,-0.7,inicio;3.4,-0.7,− 20%;6.4,-0.7,− 10%" xmin=-1 xmax=9 ymin=-1.3 ymax=6.2 titolo="Con un descuento del $20\%$, el precio baja de $100$ euros a $80$ euros. El segundo descuento, del $10\%$, se aplica sobre $80$ euros y deja el precio en $72$ euros"}

:::

:::attenzione
Las variaciones porcentuales sucesivas no se pueden sumar. En el ejemplo con dos descuentos, la suma $20\% + 10\% = 30\%$ daría un precio final de $70$ euros. El precio real es de $72$ euros porque el descuento de $10\%$ se aplica a $80$ euros y asciende a $8$ euros. Por la misma razón, un aumento y un descuento por el mismo porcentaje no se cancelan entre sí. Por ejemplo, si $100$ euros aumentan un $10\%$, el precio pasa a ser de $110$ euros y, tras un descuento del $10\%$, queda en $110 \cdot 0{,}9 = 99$ euros.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,5 0,5;3,0 5,0 5,5.5 3,5.5;6,0 8,0 8,4.95 6,4.95" linee="-0.5,0 8.5,0" segmenti="-0.5,5,8.5,5" etichette="0.3,5.4,100 €;3.3,5.9,110 €;6.45,5.35,99 €;0.4,-0.7,inicio;3.4,-0.7,+ 10%;6.4,-0.7,− 10%" xmin=-1 xmax=9 ymin=-1.3 ymax=6.6 titolo="Con el aumento del $10\%$, el precio sube de $100$ euros a $110$ euros. El descuento del $10\%$ se aplica sobre $110$ euros y deja el precio en $99$ euros, por debajo de la línea discontinua situada en $100$ euros"}
:::
