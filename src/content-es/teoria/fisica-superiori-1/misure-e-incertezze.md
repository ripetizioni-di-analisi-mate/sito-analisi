---
titolo: "Medidas, instrumentos e incertidumbres"
sommario: "Lecturas, medidas repetidas, intervalos y propagación de incertidumbres con criterios explícitos."
---

El resultado de una medida se expresa con un número, una incertidumbre y una unidad, como en $l=(12{,}0\pm0{,}2)\,\mathrm{cm}$, que indica una longitud comprendida entre $11{,}8$ y $12{,}2$ centímetros. En este capítulo se estudia cómo leer un instrumento, cómo obtener la incertidumbre a partir de una o varias lecturas y cómo calcular la incertidumbre de una suma, un producto o un cociente de medidas.

## Instrumentos y resolución

:::definizione{#strumenti titolo="Alcance, divisiones y lectura"}
Una magnitud es una propiedad que se expresa con un número y una unidad de medida, como una longitud de $12\,\mathrm{cm}$ (el símbolo del centímetro es $\mathrm{cm}$), una masa o una fuerza. El valor que se lee en el instrumento se denomina **lectura**.

Muchos instrumentos tienen una escala, es decir, una serie de rayitas llamadas marcas, con números junto a algunas de ellas. Un indicador, por ejemplo una aguja, señala la posición en la escala. Un instrumento con escala, como la regla, se denomina analógico. La superficie en la que se dibuja la escala se llama también esfera. Un instrumento que muestra las cifras en una pantalla se denomina digital.

- El **alcance** es el intervalo de valores que mide el instrumento. En una escala que empieza en cero se indica mediante el valor más alto de la escala, que es el máximo valor que puede medirse. Una regla con una escala de $0$ a $30\,\mathrm{cm}$ tiene un alcance de $30\,\mathrm{cm}$.
- La **división**, también llamada paso de la escala, es el valor correspondiente al espacio entre dos marcas consecutivas.
- La **resolución** es la variación más pequeña de la magnitud que el instrumento es capaz de distinguir. En una escala analógica suele coincidir con una división.

El dinamómetro es el instrumento que mide las fuerzas, cuya unidad es el newton (símbolo $\mathrm N$). En la escala de un dinamómetro, las marcas con los números $2\,\mathrm N$ y $6\,\mathrm N$ están separadas por ocho espacios iguales. Por tanto, cada espacio equivale a
$$
\frac{6\,\mathrm N-2\,\mathrm N}{8}=\frac{4\,\mathrm N}{8}=0{,}5\,\mathrm N.
$$
La división y, con ella, la resolución valen $0{,}5\,\mathrm N$. En el cálculo se cuentan los espacios entre las marcas. Hay un espacio menos que marcas, pues nueve marcas delimitan ocho espacios.
:::

:::osservazione{#criterio-lettura titolo="Resolución e incertidumbre asignada"}
El indicador suele quedar entre dos marcas y su posición se estima a simple vista, por lo que la lectura es aproximada. La **incertidumbre** de una medida es el número que indica cuánto puede diferir como máximo el valor de la magnitud de la lectura. La parte de la incertidumbre debida al instrumento se denomina **incertidumbre instrumental** o incertidumbre de lectura.

La resolución es una propiedad del instrumento. La incertidumbre instrumental depende también de la regla elegida para el experimento. El conjunto de estas reglas se denomina **protocolo**. Las tres reglas más utilizadas son las siguientes.

- **Media división**, la regla más habitual en las prácticas escolares con escalas analógicas. En la escala de la figura, con divisiones de $0{,}5\,\mathrm N$, la incertidumbre es $\dfrac{0{,}5\,\mathrm N}{2}=0{,}25\,\mathrm N$.
- **Una división entera.** En la misma escala, la incertidumbre es $0{,}5\,\mathrm N$.
- **El valor indicado por el fabricante** en las instrucciones del instrumento. Este valor incluye otras causas de incertidumbre además de la lectura de la escala.

En un instrumento digital, la resolución es el valor de una unidad de la última cifra de la pantalla. Un cronómetro que muestra las centésimas de segundo (el símbolo del segundo es $\mathrm s$) cambia de lectura en pasos de $0{,}01\,\mathrm s$, por lo que su resolución es $0{,}01\,\mathrm s$. La distancia entre la lectura y el valor de referencia es un dato distinto. Si el fabricante indica una incertidumbre de $0{,}03\,\mathrm s$, la incertidumbre de la lectura es $0{,}03\,\mathrm s$.

En los cálculos se utiliza la regla establecida para el experimento.
:::

::grafico{assi=0 xmin=1.6 xmax=6.4 ymin=-0.8 ymax=1.1 linee="2,0 6,0;2,-0.12 2,0.12;2.5,-0.08 2.5,0.08;3,-0.12 3,0.12;3.5,-0.08 3.5,0.08;4,-0.12 4,0.12;4.5,-0.08 4.5,0.08;5,-0.12 5,0.12;5.5,-0.08 5.5,0.08;6,-0.12 6,0.12" etichette="2,0.35,2 N;4,0.35,4 N;6,0.35,6 N;2.25,-0.31,0,5 N" titolo="Ocho intervalos iguales separan 2 N de 6 N"}

:::esempio{titolo="Lectura sin desplazar el cero"}
La longitud de un segmento es la diferencia entre las posiciones de sus dos extremos sobre la regla, de modo que puede medirse a partir de cualquier marca. Si el extremo inicial se encuentra en la marca $1{,}2\,\mathrm{cm}$ y el final en la marca $5{,}8\,\mathrm{cm}$, la longitud es
$$
5{,}8\,\mathrm{cm}-1{,}2\,\mathrm{cm}=4{,}6\,\mathrm{cm}.
$$
Supongamos ahora que el cero de la regla está desplazado, es decir, que cada posición leída supera a la verdadera en la misma cantidad, por ejemplo $0{,}1\,\mathrm{cm}$. Un desplazamiento igual para todas las lecturas se denomina **offset**, palabra inglesa que significa «desviación». Las posiciones verdaderas de los dos extremos son entonces $1{,}1$ y $5{,}7\,\mathrm{cm}$, y su diferencia sigue siendo $5{,}7-1{,}1=4{,}6\,\mathrm{cm}$. El offset es el mismo en las dos lecturas, por lo que se cancela al restarlas. Esto se cumple cuando los dos extremos se leen con la misma regla y esta permanece fija entre una lectura y otra.
:::

:::esempio{#scelta-strumento titolo="Elección del instrumento antes de la lectura"}
Se mide una fuerza cuyo valor previsto está entre $8$ y $12\,\mathrm N$, con una incertidumbre de lectura de como máximo $0{,}25\,\mathrm N$. El protocolo asigna media división. Se dispone de dos dinamómetros.

| Dinamómetro | Alcance | División | Incertidumbre (media división) |
| --- | ---: | ---: | ---: |
| Primero | $10\,\mathrm N$ | $0{,}2\,\mathrm N$ | $0{,}1\,\mathrm N$ |
| Segundo | $20\,\mathrm N$ | $0{,}5\,\mathrm N$ | $0{,}25\,\mathrm N$ |

Los dos requisitos, el de alcance y el de incertidumbre, son independientes. Primero se comprueba el alcance. El primer dinamómetro mide hasta $10\,\mathrm N$, por lo que las fuerzas comprendidas entre $10$ y $12\,\mathrm N$ quedan fuera de su escala, aunque su incertidumbre sea la menor. El segundo mide hasta $20\,\mathrm N$ y abarca todos los valores entre $8$ y $12\,\mathrm N$, como muestra la figura.

A continuación se compara la incertidumbre con el límite exigido. El segundo dinamómetro tiene una incertidumbre de $0{,}25\,\mathrm N$, igual al límite, de modo que se cumple el requisito. El instrumento adecuado es el **segundo**.

::grafico{assi=0 xmin=-1 xmax=23 ymin=-0.7 ymax=3.2 linee="8,2.5 12,2.5;0,1.5 10,1.5;0,.5 20,.5" punti="8,2.5,pieno;12,2.5,pieno;10,1.5,pieno;20,.5,pieno" etichette="10,2.95,Valores previstos de 8 a 12 N;5,1.95,Escala 1 hasta 10 N;10,.95,Escala 2 hasta 20 N" titolo="Solo la segunda escala abarca todo el intervalo entre 8 y 12 N"}
:::

## Medidas repetidas

:::definizione{#ripetute titolo="Media y semidispersión"}
Cuando se mide varias veces la misma magnitud con el mismo instrumento y del mismo modo, las lecturas suelen diferir ligeramente. Consideremos tres lecturas de una longitud, $9{,}8$, $10{,}0$ y $10{,}2\,\mathrm{cm}$.

La **media aritmética** es la suma de las lecturas dividida por el número de lecturas.
$$
\frac{9{,}8+10{,}0+10{,}2}{3}\,\mathrm{cm}=\frac{30{,}0}{3}\,\mathrm{cm}=10{,}0\,\mathrm{cm}.
$$
La **semidispersión máxima**, o simplemente semidispersión, es la mitad de la diferencia entre la lectura mayor y la menor.
$$
\frac{10{,}2-9{,}8}{2}\,\mathrm{cm}=\frac{0{,}4}{2}\,\mathrm{cm}=0{,}2\,\mathrm{cm}.
$$
La media es el valor que se toma como resultado de la serie. La semidispersión se utiliza como incertidumbre de la serie y en su cálculo solo intervienen las dos lecturas extremas.

En notación algebraica, las $n$ lecturas se representan mediante $x_1,x_2,\ldots,x_n$. El número escrito en la parte inferior, llamado subíndice, indica la posición de la lectura en la serie. La media se representa por $\bar x$, que se lee «equis media». La lectura mayor y la menor se representan por $x_{\max}$ y $x_{\min}$, y la semidispersión por $s$.
$$
\bar x=\frac{x_1+\cdots+x_n}{n},\qquad s=\frac{x_{\max}-x_{\min}}2.
$$
:::

:::esempio{titolo="Media y punto medio de los extremos"}
Las lecturas de una longitud son $8$, $8$ y $14\,\mathrm{cm}$. La media es
$$
\frac{8+8+14}{3}\,\mathrm{cm}=\frac{30}{3}\,\mathrm{cm}=10\,\mathrm{cm}.
$$
El **punto medio** de los extremos es el valor situado a igual distancia de la lectura menor y de la mayor.
$$
\frac{8+14}{2}\,\mathrm{cm}=11\,\mathrm{cm}.
$$
En la media, la lectura $8$ aparece dos veces y la lectura $14$ una sola vez. Por eso la media está más cerca de $8$ que el punto medio. La semidispersión es $\dfrac{14-8}{2}\,\mathrm{cm}=3\,\mathrm{cm}$.

Un **intervalo** es el conjunto de todos los valores comprendidos entre dos números, llamados extremos. La notación $[7;13]$ indica los valores desde $7$ hasta $13$, incluidos los extremos. El valor situado en la mitad del intervalo es el centro y la mitad de la anchura es el **radio**. El intervalo cuyo centro es la media $10\,\mathrm{cm}$ y cuyo radio es la semidispersión $3\,\mathrm{cm}$ es
$$
[10-3;\,10+3]\,\mathrm{cm}=[7;13]\,\mathrm{cm}
$$
y la lectura $14\,\mathrm{cm}$ queda fuera de él. Esto sucede cuando las lecturas se distribuyen de forma asimétrica con respecto a la media. El intervalo que contiene todas las lecturas es el comprendido entre las dos extremas, $[8;14]\,\mathrm{cm}$. En la figura, el punto medio de los extremos aparece indicado como centro.
:::

::grafico{assi=0 xmin=6.5 xmax=15 ymin=-0.8 ymax=2 linee="8,0 14,0" punti="8,0,pieno;10,0,pieno;11,0,pieno;14,0,pieno" etichette="8,0.34,8 dos veces;10,-0.34,media 10;11,0.60,punto medio 11;14,0.34,14" titolo="Media muestral y punto medio de los extremos en centímetros"}

:::osservazione{#dispersione-strumentale titolo="Cuando las lecturas coinciden"}
Si todas las lecturas de una serie son iguales, la mayor y la menor coinciden y la semidispersión es cero. La medida sigue teniendo una incertidumbre, porque el instrumento solo distingue variaciones iguales o superiores a su resolución. Por eso muchos protocolos asignan como incertidumbre el **mayor** de dos valores, la incertidumbre instrumental y la semidispersión. La comparación se hace después de expresar ambos valores en la misma unidad.

Una serie tiene una semidispersión de $0{,}05\,\mathrm{cm}$ y la incertidumbre de lectura es $1\,\mathrm{mm}$. El símbolo $\mathrm{mm}$ representa el milímetro y se cumple $1\,\mathrm{cm}=10\,\mathrm{mm}$, por lo que
$$
0{,}05\,\mathrm{cm}=0{,}05\cdot10\,\mathrm{mm}=0{,}5\,\mathrm{mm}.
$$
Puesto que $0{,}5\,\mathrm{mm}<1\,\mathrm{mm}$, la incertidumbre asignada es $1\,\mathrm{mm}$. El mayor de dos valores se representa mediante $\max$ y el menor mediante $\min$. En este caso, $\max(0{,}5\,\mathrm{mm};\,1\,\mathrm{mm})=1\,\mathrm{mm}$.
:::

:::osservazione{#intervallo-osservato titolo="Descripción de la serie e intervalo que contiene todos los datos"}
Una serie de lecturas se resume de dos formas, según la pregunta planteada.

- Para indicar la posición media de las lecturas se utiliza la media, en cuyo cálculo intervienen todas ellas.
- Para indicar el intervalo más pequeño que contiene todas las lecturas bastan las dos lecturas extremas.

Consideremos las lecturas $3$, $4$, $5$ y $10\,\mathrm{mm}$. Un intervalo que contiene todas las lecturas contiene $3$ y $10$, por lo que contiene todos los valores entre $3$ y $10\,\mathrm{mm}$. El más pequeño es $[3;10]\,\mathrm{mm}$, cuyo centro y radio son
$$
\frac{3+10}{2}\,\mathrm{mm}=6{,}5\,\mathrm{mm},\qquad \frac{10-3}{2}\,\mathrm{mm}=3{,}5\,\mathrm{mm}.
$$
La media de la serie es
$$
\frac{3+4+5+10}{4}\,\mathrm{mm}=\frac{22}{4}\,\mathrm{mm}=5{,}5\,\mathrm{mm}.
$$
Un intervalo centrado en la media llega a contener todas las lecturas cuando alcanza la más alejada. La lectura $10$ dista $10-5{,}5=4{,}5\,\mathrm{mm}$ de la media y la lectura $3$ dista $5{,}5-3=2{,}5\,\mathrm{mm}$, de modo que se necesita un radio de $4{,}5\,\mathrm{mm}$, mayor que $3{,}5\,\mathrm{mm}$. Por tanto, el punto medio de los extremos da el intervalo más estrecho.

La **mediana** de una serie con un número impar de lecturas es la lectura que ocupa la posición central una vez ordenadas las lecturas de menor a mayor. Las series A y B de la tabla contienen cinco masas en gramos (el símbolo del gramo es $\mathrm g$), ya ordenadas, y solo difieren en la última lectura.

| Lectura | A (g) | B (g) |
| --- | ---: | ---: |
| 1 | 4 | 4 |
| 2 | 4 | 4 |
| 3 | 5 | 5 |
| 4 | 11 | 11 |
| 5 | 16 | 36 |

Las medias son
$$
\frac{4+4+5+11+16}{5}\,\mathrm g=\frac{40}{5}\,\mathrm g=8\,\mathrm g,\qquad
\frac{4+4+5+11+36}{5}\,\mathrm g=\frac{60}{5}\,\mathrm g=12\,\mathrm g.
$$
La última lectura de B supera en $20\,\mathrm g$ a la de A. Por tanto, la suma aumenta en $20\,\mathrm g$ y la media aumenta en $\dfrac{20}{5}\,\mathrm g=4\,\mathrm g$. En ambas series, la lectura que ocupa el tercer lugar, el central, es $5\,\mathrm g$, por lo que la mediana es $5\,\mathrm g$ en las dos. Una lectura extrema muy distinta de las demás desplaza la media y deja la mediana intacta. La figura muestra las dos series.

Los números por sí solos son insuficientes para determinar si se puede utilizar la lectura de $36\,\mathrm g$. Para decidirlo hay que examinar las condiciones en las que se obtuvo.

::grafico{linee="1,4 2,4 3,5 4,11 5,16;1,4 2,4 3,5 4,11 5,36" xmin=0 xmax=6 ymin=0 ymax=40 punti="3,5,pieno;5,16,pieno;5,36,pieno" nomi="orden,m (g)" etichette="3.9,6,5 g;5,19,16 g;4.3,36,36 g" titolo="Al variar el último dato de la serie ordenada, el tercer valor sigue siendo 5 g"}
:::

## Escritura de un resultado y su intervalo

:::definizione{#intervalli titolo="Valor central e incertidumbre absoluta"}
El resultado de una medida se escribe con dos números y una unidad, por ejemplo $l=(12{,}0\pm0{,}2)\,\mathrm{cm}$. El símbolo $\pm$ se lee «más o menos».

- $12{,}0\,\mathrm{cm}$ es el **valor central**, que corresponde a la lectura o a la media de varias lecturas.
- $0{,}2\,\mathrm{cm}$ es la **incertidumbre absoluta**, también llamada error absoluto, es decir, la incertidumbre expresada en la misma unidad que la medida.

Esta notación indica el intervalo que se obtiene al restar y sumar la incertidumbre al valor central.
$$
12{,}0-0{,}2=11{,}8\,\mathrm{cm},\qquad 12{,}0+0{,}2=12{,}2\,\mathrm{cm}.
$$
El intervalo es simétrico respecto al valor central. Su anchura es $12{,}2-11{,}8=0{,}4\,\mathrm{cm}$, el doble de la incertidumbre. Así pues, la incertidumbre absoluta es el radio del intervalo y el símbolo $\pm$ resume el valor central y los dos extremos.

En notación algebraica, el resultado se escribe $x=(x_m\pm\Delta x)$. El símbolo $x_m$ indica el valor central. La letra griega $\Delta$ (delta mayúscula) escrita delante de $x$ forma un único símbolo, $\Delta x$, que se lee «delta equis» e indica la incertidumbre absoluta de $x$. Se cumple $\Delta x\geq 0$, donde $\geq$ se lee «mayor o igual que». El valor central y la incertidumbre tienen la misma unidad.

Para dar al intervalo un significado estadístico, por ejemplo, la probabilidad de que el valor de la magnitud se encuentre en él, es necesario conocer el método utilizado para asignar la incertidumbre.
:::

:::osservazione{#compatibilita titolo="Compatibilidad por solapamiento"}
Para determinar si dos medidas de la misma magnitud concuerdan, se comparan sus intervalos. Según el **criterio de solapamiento**, dos medidas son **compatibles** si sus intervalos tienen al menos un valor en común.

La medida A es $(12{,}0\pm0{,}2)\,\mathrm{cm}$ y su intervalo es $[11{,}8;12{,}2]\,\mathrm{cm}$. La medida B es $(12{,}3\pm0{,}2)\,\mathrm{cm}$ y su intervalo es $[12{,}1;12{,}5]\,\mathrm{cm}$. Los valores entre $12{,}1$ y $12{,}2\,\mathrm{cm}$ pertenecen a los dos intervalos, como muestra la figura. Por tanto, las medidas A y B son compatibles.

Los intervalos incluyen sus extremos, es decir, son intervalos cerrados. Dos intervalos que se tocan en un extremo, como $[11{,}8;12{,}2]$ y $[12{,}2;12{,}6]$, tienen en común el valor $12{,}2$. Estas medidas también son compatibles según el criterio.

Dos medidas compatibles, con sus respectivas incertidumbres, admiten un mismo valor de la magnitud. Para evaluar la calidad del método también se necesita información sobre la lectura y la calibración del instrumento, es decir, su comprobación con objetos de valor conocido.
:::

::grafico{assi=0 xmin=11.7 xmax=12.6 ymin=-0.3 ymax=1.5 linee="11.8,0.83 12.2,0.83;12.1,0.38 12.5,0.38" punti="11.8,0.83;12.2,0.83;12.1,0.38;12.5,0.38" segmenti="12.1,0.25,12.1,0.95;12.2,0.25,12.2,0.95" etichette="11.94,1.05,medida A;12.36,0.15,medida B" titolo="Los intervalos en centímetros comparten el tramo de 12,1 a 12,2"}

:::esempio{#intervallo-tolleranza titolo="Comprobación de un límite de aceptación"}
Una pieza se acepta si su longitud está comprendida entre $49$ y $53\,\mathrm{mm}$, incluidos ambos extremos. El intervalo de valores aceptados se denomina **especificación** o intervalo de tolerancia. La medida de la pieza es $(50\pm2)\,\mathrm{mm}$ y su intervalo es $[48;52]\,\mathrm{mm}$.

Una regla se considera **conservadora** cuando tiene en cuenta el caso más desfavorable. Aquí la regla conservadora considera posible cualquier valor del intervalo de la medida.

- El extremo superior de la medida, $52\,\mathrm{mm}$, es menor que $53\,\mathrm{mm}$, por lo que es admisible.
- El extremo inferior de la medida, $48\,\mathrm{mm}$, es menor que $49\,\mathrm{mm}$, por lo que queda por debajo del umbral.

Los dos intervalos tienen en común los valores desde $49$ hasta $52\,\mathrm{mm}$, de modo que la medida es compatible con la especificación. Para concluir que la pieza cumple la especificación para todos los valores del intervalo de la medida, ambos extremos tendrían que ser admisibles. Aquí los valores entre $48$ y $49\,\mathrm{mm}$ quedan fuera, como muestra la figura.

Para el mismo valor central $50\,\mathrm{mm}$, el margen inferior es $50-49=1\,\mathrm{mm}$ y el superior es $53-50=3\,\mathrm{mm}$. La cantidad que se resta y se suma en concepto de incertidumbre es la misma, por lo que la incertidumbre puede ser, como máximo, el menor de los dos márgenes.
$$
\Delta_{\max}=\min(1\,\mathrm{mm};\,3\,\mathrm{mm})=1\,\mathrm{mm}.
$$

::grafico{assi=0 xmin=46.8 xmax=54.2 ymin=-0.1 ymax=2.65 linee="49,1.8 53,1.8;48,.7 52,.7" punti="49,1.8,pieno;53,1.8,pieno;48,.7,pieno;52,.7,pieno" segmenti="49,.55,49,1.93;52,.55,52,1.93" etichette="51,2.15,Rango de 49 a 53 mm;50,.28,Medida de 48 a 52 mm" titolo="La medida coincide en parte con la especificación y llega hasta 48 mm fuera de ella"}
:::

## Incertidumbre relativa y porcentual

:::definizione{#relativa titolo="Comparación de la incertidumbre con la medida"}
Una incertidumbre de $1\,\mathrm g$ es pequeña para una masa de $1000\,\mathrm g$ y grande para una masa de $5\,\mathrm g$. La **incertidumbre relativa** es la razón, es decir, el cociente, entre la incertidumbre absoluta y el valor central. Se representa por la letra griega $\varepsilon$ (épsilon) y se define para un valor central positivo.
$$
\varepsilon=\frac{\Delta x}{x_m}.
$$
Para la masa $m=(50\pm1)\,\mathrm g$ se obtiene
$$
\varepsilon=\frac{1\,\mathrm g}{50\,\mathrm g}=0{,}02.
$$
El numerador y el denominador se expresan en la misma unidad, de modo que esta se simplifica y el resultado es un número sin unidad de medida. Un número de este tipo se denomina **adimensional**. Si las unidades son distintas, se convierten a la misma unidad antes de dividir.

La **incertidumbre porcentual** es la incertidumbre relativa multiplicada por cien, es decir, $100\,\varepsilon$, y se escribe con el símbolo $\%$, que se lee «por ciento». Para la masa del ejemplo es $0{,}02\cdot100=2\%$.

La operación inversa permite obtener la incertidumbre absoluta a partir del porcentaje. Se divide el porcentaje entre cien y se multiplica por el valor central. Para una masa de $50\,\mathrm g$ con una incertidumbre del $2\%$ se obtiene
$$
\Delta m=\frac{2}{100}\cdot50\,\mathrm g=1\,\mathrm g.
$$
:::

:::esempio{titolo="Comparación de resoluciones relativas"}
Dos instrumentos miden las longitudes $(10\pm1)\,\mathrm{mm}$ y $(100\pm1)\,\mathrm{mm}$. La incertidumbre absoluta es la misma y los intervalos, $[9;11]$ y $[99;101]\,\mathrm{mm}$, tienen ambos una anchura de $2\,\mathrm{mm}$. Las incertidumbres relativas son
$$
\frac{1\,\mathrm{mm}}{10\,\mathrm{mm}}=0{,}1=10\%,\qquad
\frac{1\,\mathrm{mm}}{100\,\mathrm{mm}}=0{,}01=1\%.
$$
De dos medidas, se considera más **precisa** la que tiene menor incertidumbre relativa, en este caso la segunda.

Si el valor central es cero, la división $\dfrac{\Delta x}{0}$ carece de sentido y la incertidumbre relativa queda indefinida. La medida se expresa igualmente con su incertidumbre absoluta, por ejemplo $(0{,}0\pm0{,}1)\,\mathrm{mm}$.
:::

## Propagación de incertidumbres

::::teorema{#propagazione titolo="Estimaciones conservadoras y aproximaciones lineales"}
Una magnitud calculada a partir de otras magnitudes medidas también tiene una incertidumbre. El cálculo de esta incertidumbre a partir de las de los datos, llamados también datos de entrada, se denomina **propagación de incertidumbres**.

Las reglas siguientes son conservadoras. Cada dato de entrada tiene un intervalo simétrico, $a=(a_m\pm\Delta a)$ y $b=(b_m\pm\Delta b)$, y puede tomar cualquier valor de su propio intervalo, sea cual sea el valor del otro dato. Se busca la distancia máxima entre el resultado y su valor central.

- **Suma y diferencia.** La incertidumbre absoluta de $a+b$ y de $a-b$ es la suma de las incertidumbres absolutas, $\Delta a+\Delta b$. Para $a=(12{,}0\pm0{,}2)\,\mathrm{cm}$ y $b=(5{,}0\pm0{,}1)\,\mathrm{cm}$, la suma es $(17{,}0\pm0{,}3)\,\mathrm{cm}$ y la diferencia es $(7{,}0\pm0{,}3)\,\mathrm{cm}$.
- **Producto y cociente** de magnitudes positivas con incertidumbres relativas pequeñas. La incertidumbre relativa del resultado es aproximadamente la suma de las incertidumbres relativas, $\varepsilon\simeq\varepsilon_a+\varepsilon_b$. El símbolo $\simeq$ se lee «aproximadamente igual a». Si la base de un rectángulo tiene una incertidumbre del $2\%$ y la altura del $3\%$, el área tiene una incertidumbre de aproximadamente el $5\%$.
- **Potencia.** Para $z=x^n$ con $x>0$ se cumple $\varepsilon_z\simeq\lvert n\rvert\,\varepsilon_x$. La notación $\lvert n\rvert$ indica el valor absoluto de $n$, es decir, $n$ sin el signo. Para el área de un cuadrado, que es el lado elevado al cuadrado, se cumple $n=2$.

Las reglas del producto, el cociente y la potencia son aproximaciones **de primer orden**, también llamadas lineales, porque desprecian los productos de dos incertidumbres relativas. Con $0{,}02$ y $0{,}03$, el término que se desprecia es $0{,}02\cdot0{,}03=0{,}0006$.

:::dimostrazione
*Suma.* La suma es máxima cuando ambos datos se encuentran en el extremo superior de sus respectivos intervalos.
$$
(a_m+\Delta a)+(b_m+\Delta b)=(a_m+b_m)+(\Delta a+\Delta b).
$$
Es mínima cuando ambos están en el extremo inferior y vale $(a_m+b_m)-(\Delta a+\Delta b)$. En los dos casos, la distancia al valor central $a_m+b_m$ es $\Delta a+\Delta b$.

*Diferencia.* La diferencia es máxima cuando $a$ está en el extremo superior y $b$ en el extremo inferior.
$$
(a_m+\Delta a)-(b_m-\Delta b)=(a_m-b_m)+(\Delta a+\Delta b).
$$
También en este caso la distancia al valor central es $\Delta a+\Delta b$.

*Producto.* De la definición $\varepsilon_a=\dfrac{\Delta a}{a_m}$ se deduce $\Delta a=\varepsilon_a\,a_m$, por lo que el extremo superior de $a$ es $a_m+\varepsilon_a a_m=a_m(1+\varepsilon_a)$. Del mismo modo, el extremo superior de $b$ es $b_m(1+\varepsilon_b)$. El producto de los dos extremos superiores es
$$
a_m(1+\varepsilon_a)\cdot b_m(1+\varepsilon_b)=a_mb_m\,(1+\varepsilon_a+\varepsilon_b+\varepsilon_a\varepsilon_b).
$$
El aumento relativo respecto al valor central $a_mb_m$ es $\varepsilon_a+\varepsilon_b+\varepsilon_a\varepsilon_b$. La aproximación de primer orden conserva los dos términos lineales $\varepsilon_a+\varepsilon_b$ y desprecia el producto $\varepsilon_a\varepsilon_b$.

*Cociente.* El cociente es máximo cuando el numerador es el mayor posible y el denominador el menor posible.
$$
\frac{a_m(1+\varepsilon_a)}{b_m(1-\varepsilon_b)}.
$$
Si $\varepsilon_b$ es pequeño, el recíproco de $1-\varepsilon_b$ es aproximadamente $1+\varepsilon_b$. En efecto, $(1-\varepsilon_b)(1+\varepsilon_b)=1-\varepsilon_b^2$, que difiere de $1$ solo en el término $\varepsilon_b^2$, despreciable en primer orden. Por tanto, el cociente máximo es aproximadamente $\dfrac{a_m}{b_m}(1+\varepsilon_a)(1+\varepsilon_b)$ y, como en el producto, el aumento relativo es aproximadamente $\varepsilon_a+\varepsilon_b$.

*Potencia.* El cuadrado $x^2$ es el producto $x\cdot x$, por lo que, según la regla del producto, su incertidumbre relativa es aproximadamente $\varepsilon_x+\varepsilon_x=2\varepsilon_x$. Con $n$ factores iguales se obtiene $n\,\varepsilon_x$. Para un exponente negativo, como en $x^{-1}=\dfrac1x$, se aplica la regla del cociente, y por eso en la fórmula aparece $\lvert n\rvert$.
:::
::::

:::esempio{#limiti-esatti titolo="De los intervalos a los límites exactos"}
El lado de un cuadrado mide $l=(10\pm1)\,\mathrm{cm}$. El valor $10\,\mathrm{cm}$ es el valor **nominal**, es decir, el valor central indicado. El lado está comprendido entre $9$ y $11\,\mathrm{cm}$. El área es el cuadrado del lado y aumenta con él, de modo que sus extremos se calculan a partir de los extremos del lado.
$$
9^2=81\,\mathrm{cm}^2,\qquad 11^2=121\,\mathrm{cm}^2.
$$
El símbolo $\mathrm{cm}^2$ representa el centímetro cuadrado, unidad de medida del área. El valor nominal del área es $10^2=100\,\mathrm{cm}^2$.

La estimación lineal utiliza la regla de la potencia. La incertidumbre relativa del lado es $\dfrac{1}{10}=10\%$, por lo que la del área es aproximadamente $2\cdot10\%=20\%$. La incertidumbre absoluta del área es entonces $\dfrac{20}{100}\cdot100\,\mathrm{cm}^2=20\,\mathrm{cm}^2$ y el intervalo aproximado va de $80$ a $120\,\mathrm{cm}^2$.

Los extremos exactos superan en $1\,\mathrm{cm}^2$ a los de la estimación lineal. La diferencia es el término cuadrático que se ha despreciado.
$$
(10+1)^2=10^2+2\cdot10\cdot1+1^2=100+20+1.
$$
El término $20$ es lineal y el término $1$ es cuadrático. Cuando se necesita un límite superior del área garantizado por los intervalos de los datos, se utiliza el exacto, $121\,\mathrm{cm}^2$.
:::

:::attenzione{titolo="Restricciones entre los datos de entrada"}
La suma de las incertidumbres absolutas es válida para datos de entrada que pueden desviarse de forma independiente. Cuando la misma lectura aparece dos veces en una fórmula, las dos desviaciones son una sola y la misma. Para $a=(5{,}0\pm0{,}1)\,\mathrm{cm}$, la diferencia $a-a$ vale $0$ sea cual sea el valor de $a$, por lo que su incertidumbre es cero. En cambio, la regla de la suma daría $0{,}1+0{,}1=0{,}2\,\mathrm{cm}$ porque considera posibles dos desviaciones opuestas. Por tanto, la regla se elige en función de lo que se conoce sobre los datos de entrada.

Para un cociente se requiere además que el intervalo del denominador se mantenga alejado de cero. Con un denominador $(1\pm1)\,\mathrm{cm}$, el intervalo va de $0$ a $2\,\mathrm{cm}$ e incluye el cero, para el que la división carece de sentido.
:::

:::esempio{#rapporto-asimmetrico titolo="Un cociente con desviaciones distintas a cada lado"}
La **densidad** de un cuerpo es la razón entre su masa y su volumen. Se representa con la letra griega $\rho$ (ro) y se expresa como $\rho=\dfrac mV$. Se miden una masa $m=(50\pm2)\,\mathrm g$ y un volumen $V=(10\pm1)\,\mathrm{cm}^3$, donde $\mathrm{cm}^3$ es el centímetro cúbico, unidad de medida del volumen. Se admiten todas las combinaciones de valores de los dos intervalos. La densidad nominal es
$$
\rho=\frac{50\,\mathrm g}{10\,\mathrm{cm}^3}=5\,\mathrm{g/cm^3},
$$
que se lee «cinco gramos por centímetro cúbico».

A volumen fijo, la densidad aumenta al aumentar la masa. A masa fija, disminuye al aumentar el volumen porque el volumen está en el denominador. La densidad mínima se obtiene, por tanto, con la masa menor, $48\,\mathrm g$, y el volumen mayor, $11\,\mathrm{cm}^3$. La máxima se obtiene con la pareja opuesta, $52\,\mathrm g$ y $9\,\mathrm{cm}^3$.
$$
\rho_{\min}=\dfrac{48}{11}\,\mathrm{g/cm^3}\simeq4{,}36\,\mathrm{g/cm^3},
\qquad
\rho_{\max}=\dfrac{52}{9}\,\mathrm{g/cm^3}\simeq5{,}78\,\mathrm{g/cm^3}.
$$
La desviación es la diferencia respecto al valor nominal. Hacia abajo vale $5-4{,}36=0{,}64\,\mathrm{g/cm^3}$ y hacia arriba $5{,}78-5=0{,}78\,\mathrm{g/cm^3}$.

La estimación lineal suma las incertidumbres relativas.
$$
\varepsilon_m=\frac{2}{50}=4\%,\qquad \varepsilon_V=\frac{1}{10}=10\%,\qquad \varepsilon_\rho\simeq4\%+10\%=14\%.
$$
La desviación correspondiente es $\dfrac{14}{100}\cdot5\,\mathrm{g/cm^3}=0{,}70\,\mathrm{g/cm^3}$, igual a ambos lados, y el intervalo aproximado va de $4{,}30$ a $5{,}70\,\mathrm{g/cm^3}$. Esta estimación se calcula rápidamente y su extremo superior es menor que el exacto. Si el resultado debe contener todos los valores admitidos por los intervalos de los datos, se conserva el límite superior exacto, $5{,}78\,\mathrm{g/cm^3}$.
:::

:::esempio{#ingressi-vincolati titolo="La restricción entre las medidas modifica los extremos"}
Un rectángulo tiene lados $a$ y $b$ ligados por la relación $a+b=10\,\mathrm{cm}$. Una relación que vincula dos magnitudes se denomina **restricción**. De la restricción se deduce $b=10-a$. Si $a$ está comprendido entre $4$ y $6\,\mathrm{cm}$, también lo está $b$, pero al aumentar un lado, el otro disminuye. Para $a=4$ se obtiene $b=6$ y para $a=6$ se obtiene $b=4$.

El área es el producto de los lados. Utilizando los valores numéricos en centímetros, se escribe
$$
A=a(10-a)=25-(a-5)^2.
$$
La segunda igualdad se comprueba desarrollando el cuadrado. Se obtiene $25-(a-5)^2=25-(a^2-10a+25)=10a-a^2$, que es precisamente $a(10-a)$. El cuadrado $(a-5)^2$ es positivo o nulo y solo se anula para $a=5$. Por tanto, el área máxima es $25\,\mathrm{cm}^2$ y se alcanza para $a=b=5\,\mathrm{cm}$. En los extremos $a=4$ y $a=6$, el área vale $25-1=24\,\mathrm{cm}^2$, como muestra la figura.

Dos lados de $6\,\mathrm{cm}$ cada uno sumarían $12\,\mathrm{cm}$, lo que incumpliría la restricción. En cambio, si las dos medidas fueran independientes y tuvieran el mismo intervalo, se admitiría la pareja $(6;6)$ y se obtendría el área máxima $6\cdot6=36\,\mathrm{cm}^2$. Por tanto, antes de buscar los extremos de un resultado se determina qué combinaciones de los datos son físicamente posibles.

::grafico{f="25-(x-5)^2" xmin=4 xmax=6 ymin=23 ymax=26 punti="4,24,pieno;5,25,pieno;6,24,pieno" nomi="a (cm),A (cm²)" titolo="Con la suma de los lados fija, la curva alcanza 25 cm² en el centro del intervalo"}
:::

## Redondeo sin añadir precisión

:::osservazione{#cifre titolo="Cifras útiles en el resultado"}
**Redondear** un número significa sustituirlo por el número más cercano que tenga menos cifras. En un resultado, el valor central y la incertidumbre se escriben hasta la misma posición decimal, porque las cifras del valor central de menor orden que la incertidumbre carecen de información.

Si la incertidumbre final es $0{,}2\,\mathrm{cm}$, que llega hasta las décimas, y el cálculo da el valor central $12{,}347\,\mathrm{cm}$, se redondea el valor central a la décima más cercana. El número $12{,}347$ está comprendido entre $12{,}3$ y $12{,}4$ y está más cerca de $12{,}3$. El resultado se escribe $(12{,}3\pm0{,}2)\,\mathrm{cm}$.

Durante los pasos intermedios se conservan más cifras, porque los redondeos intermedios se acumulan o se amplifican en los cálculos posteriores.

Cuando la incertidumbre es un límite que debe seguir siendo conservador, el protocolo exige a veces redondearla hacia arriba, es decir, por exceso. De este modo, una incertidumbre de $0{,}23\,\mathrm{cm}$ pasa a ser $0{,}3\,\mathrm{cm}$.
:::

:::esempio{titolo="Redondeo a las décimas"}
Redondear a las décimas significa conservar una sola cifra después de la coma. Se observa la primera cifra eliminada, que es la de las centésimas.

- En $12{,}44$ hay cuatro centésimas. El número está más cerca de $12{,}4$ que de $12{,}5$, por lo que se obtiene $12{,}4$.
- En $12{,}45$ hay cinco centésimas. El número dista $0{,}05$ tanto de $12{,}4$ como de $12{,}5$, es decir, está a medio camino entre los dos. Este caso se denomina empate. Con el convenio de redondear hacia arriba en caso de empate, se obtiene $12{,}5$.

Existen protocolos que tratan el empate de otra manera, por lo que se indica el criterio utilizado junto con el resultado.
:::

:::esempio{#arrotondamento-intervallo titolo="Redondeo que mantiene la cobertura"}
Una estimación da para una longitud el intervalo de $3{,}17$ a $3{,}57\,\mathrm{cm}$. El centro y el radio exactos son
$$
\frac{3{,}17+3{,}57}{2}\,\mathrm{cm}=3{,}37\,\mathrm{cm},\qquad
\frac{3{,}57-3{,}17}{2}\,\mathrm{cm}=0{,}20\,\mathrm{cm}.
$$
El protocolo exige una expresión simétrica, centro $\pm$ radio, con los números redondeados a las décimas, que contenga todo el intervalo de la estimación. Esta propiedad se denomina cobertura.

El centro redondeado a las décimas es $3{,}4\,\mathrm{cm}$. Desde el nuevo centro se calculan las distancias a los dos extremos de la estimación.
$$
3{,}40-3{,}17=0{,}23\,\mathrm{cm},\qquad 3{,}57-3{,}40=0{,}17\,\mathrm{cm}.
$$
Para conservar la cobertura, el radio debe ser al menos igual a la mayor de las dos distancias, $0{,}23\,\mathrm{cm}$. Con el radio $0{,}2\,\mathrm{cm}$, el intervalo sería $[3{,}2;3{,}6]\,\mathrm{cm}$ y los valores entre $3{,}17$ y $3{,}2\,\mathrm{cm}$ quedarían fuera. El menor radio expresado en décimas que es al menos $0{,}23\,\mathrm{cm}$ es $0{,}3\,\mathrm{cm}$, que da el intervalo $[3{,}1;3{,}7]\,\mathrm{cm}$. El resultado se escribe $(3{,}4\pm0{,}3)\,\mathrm{cm}$.

::grafico{assi=0 xmin=3.02 xmax=3.76 ymin=0 ymax=3.1 linee="3.17,2.3 3.57,2.3;3.2,1.4 3.6,1.4;3.1,.5 3.7,.5" punti="3.17,2.3,pieno;3.57,2.3,pieno;3.2,1.4,pieno;3.6,1.4,pieno;3.1,.5,pieno;3.7,.5,pieno" segmenti="3.17,.35,3.17,2.45" etichette="3.37,2.7,Estimación inicial;3.42,1.79,Radio 0,2 cm;3.42,.91,Radio 0,3 cm" titolo="El radio de 0,2 cm deja fuera el extremo inicial de 3,17 cm"}
:::

## Errores aleatorios y sistemáticos

:::definizione{#errori titolo="Dispersión y calibración"}
Los **errores aleatorios** cambian de una lectura a otra, unas veces por exceso y otras por defecto. Se manifiestan como diferencias entre lecturas repetidas del mismo objeto, es decir, como dispersión.

Una **desviación sistemática**, o error sistemático, desplaza todas las lecturas en el mismo sentido y se repite por igual en cada lectura del mismo objeto. La **desviación** de una lectura es la diferencia entre la lectura y el valor de referencia. Una balanza que en el intervalo de masas considerado indica siempre $3\,\mathrm g$ de más tiene una desviación sistemática positiva de $3\,\mathrm g$. Para una masa de $6\,\mathrm g$ indica $9\,\mathrm g$, como muestran los puntos A y B de la figura.

Un **patrón** es un objeto cuyo valor ya se conoce, por ejemplo una masa de $100\,\mathrm g$ garantizada por el fabricante. La repetición de la medida sobre el mismo objeto describe la dispersión. Para identificar una desviación sistemática se necesita, en cambio, la comparación con un patrón, porque todas las lecturas se desplazan a la vez. La comparación con varios patrones de distinto valor permite saber si la desviación es un offset, es decir, si es constante a lo largo de la escala, o si varía con el valor medido. La comprobación de un instrumento con patrones conocidos se denomina **calibración**.

En los instrumentos analógicos es frecuente el error de **paralaje**. El indicador está un poco por delante del plano de la escala, por lo que quien lo observa de lado lo ve desplazado respecto a las marcas. El error se reduce al leer con el ojo frente al indicador, en la dirección perpendicular al plano de la escala, es decir, la que forma un ángulo recto con él.
:::

::grafico{f="x;x+3" xmin=0 xmax=12 ymin=0 ymax=15 nomi="masa de referencia (g),lectura (g)" legenda="\text{lectura ideal};\text{lectura con sesgo}" punti="6,6,pieno,A;6,9,pieno,B" titolo="Un offset de 3 g da una recta paralela a la de la lectura ideal"}

:::esempio{titolo="Lecturas próximas entre sí y alejadas de la referencia"}
Al colocar un patrón de $100\,\mathrm g$ en una balanza, esta indica $105{,}0$, $104{,}9$ y $105{,}1\,\mathrm g$. La media y la semidispersión son
$$
\frac{105{,}0+104{,}9+105{,}1}{3}\,\mathrm g=105{,}0\,\mathrm g,\qquad
\frac{105{,}1-104{,}9}{2}\,\mathrm g=0{,}1\,\mathrm g.
$$
Las lecturas son cercanas entre sí, por lo que los errores aleatorios son pequeños. La media dista $105{,}0-100=5{,}0\,\mathrm g$ del valor del patrón, de modo que la balanza tiene una desviación sistemática de aproximadamente $5\,\mathrm g$.

Con más lecturas, la media se estabiliza y la desviación se estima mejor. La desviación se mantiene aunque se reduzca el efecto de las oscilaciones aleatorias, porque está presente en cada lectura. La corrección de $5\,\mathrm g$ solo se extiende a otras masas después de comprobar con otros patrones que el offset es el mismo también en su intervalo.
:::

:::esempio{#taratura-due-punti titolo="Calibración con sensibilidad y cero"}
En el intervalo de ensayo, la lectura $r$ de una balanza está ligada a la masa $m$ del patrón por la relación $r=am+b$, con $r$ y $m$ en gramos.

- El número $b$ es el offset, es decir, la lectura para $m=0$. Es la desviación del cero.
- El número $a$ es la **sensibilidad**. Indica cuántos gramos aumenta la lectura cuando la masa aumenta un gramo. En una balanza sin desviaciones se cumple $a=1$ y $b=0$.

La balanza marca $52\,\mathrm g$ para un patrón de $50\,\mathrm g$ y $154\,\mathrm g$ para un patrón de $150\,\mathrm g$. Las dos condiciones se cumplen a la vez.
$$
\begin{cases}
52=a\cdot50+b\\
154=a\cdot150+b
\end{cases}
$$
Al restar la primera igualdad de la segunda se elimina el offset $b$ y queda $154-52=a\,(150-50)$, de donde
$$
a=\frac{154-52}{150-50}=\frac{102}{100}=1{,}02.
$$
Sustituyendo $a$ en la primera igualdad se obtiene $b=52-1{,}02\cdot50=52-51=1\,\mathrm g$.

Para corregir una lectura, se despeja $m$ de la relación $r=am+b$. Se resta $b$ y se divide entre $a$. A la lectura $r=103\,\mathrm g$ le corresponde, por tanto,
$$
m=\dfrac{r-b}{a}=\dfrac{103-1}{1{,}02}\,\mathrm g=100\,\mathrm g.
$$
La desviación $r-m=0{,}02\,m+1$ aumenta con la masa porque $a$ es distinto de uno. Vale $2\,\mathrm g$ para $m=50\,\mathrm g$ y $4\,\mathrm g$ para $m=150\,\mathrm g$. En la figura, la desviación se representa mediante una recta inclinada, mientras que un offset constante daría una recta horizontal. Por tanto, restar a cada lectura los $2\,\mathrm g$ observados a $50\,\mathrm g$ solo corregiría la lectura de ese patrón. Para el patrón de $150\,\mathrm g$ daría $154-2=152\,\mathrm g$.

Con un tercer patrón en la zona de uso se comprueba si la relación obtenida es adecuada.

::grafico{f=".02*x+1;2" xmin=0 xmax=160 ymin=0 ymax=5 punti="50,2,pieno;150,4,pieno" nomi="m (g),r−m (g)" legenda="\text{desviación observada};\text{desviación fija}" titolo="La desviación aumenta de 2 g a 4 g. Un offset constante daría una recta horizontal"}
:::
