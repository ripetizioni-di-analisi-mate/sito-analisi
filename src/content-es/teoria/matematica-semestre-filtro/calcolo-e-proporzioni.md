---
titolo: "Cálculos, proporciones y porcentajes"
sommario: "Uso de fracciones, razones, proporciones y variaciones porcentuales para comparar cantidades, medidas y concentraciones."
---

## Fracciones y total de referencia

:::definizione{#frazioni titolo="Fracción"}
Para dos enteros $a$ y $b$ con $b>0$, la **fracción** $\dfrac{a}{b}$ representa el cociente de $a$ y $b$. El denominador $b$ determina cuántas partes iguales forman un todo. El numerador $a$ indica cuántas de esas partes se toman y da su signo. Por ejemplo, $\dfrac{3}{8}$ representa tres partes de un octavo, mientras que $-\dfrac{3}{8}$ representa el número opuesto.

El conjunto puede ser un litro, un intervalo de tiempo o una muestra completa. Si la muestra tiene una masa de $240\,\mathrm{g}$, cada octavo tiene una masa de $30\,\mathrm{g}$. En consecuencia, tres octavos de la muestra tienen una masa de $90\,\mathrm{g}$. La fracción en sí no tiene unidades. Multiplicarlo por la masa de la muestra da la masa de la porción.
:::

:::definizione{#equivalenza-frazioni titolo="Fracciones equivalentes"}
Dos fracciones son **equivalentes** si representan el mismo número. Multiplicar el numerador y el denominador por el mismo entero positivo $k$ da
$$
\frac{a}{b}=\frac{ka}{kb}.
$$
Cada parte es entonces más pequeña en un factor de $k$, y el número de partes tomadas es mayor en un factor de $k$. El número de partes multiplicado por el tamaño de cada parte permanece igual. La misma igualdad nos permite simplificar una fracción dividiendo su numerador y denominador por un divisor positivo común.

Por ejemplo, $\dfrac{8}{12}=\dfrac{2}{3}$, dado que $8=4\cdot2$ y $12=4\cdot3$. La segunda fracción está en términos más bajos porque el único divisor positivo común a $2$ y $3$ es $1$. Una fracción en términos más bajos es más fácil de comparar con una fracción familiar.
:::

:::esempio{titolo="Dos tercios y cuatro sextos del mismo volumen"}
Un recipiente graduado tiene una capacidad de $600\,\mathrm{mL}$. Llenarlo dos tercios significa tomar dos porciones de $200\,\mathrm{mL}$. Si dividimos la capacidad en seis, cada porción es $100\,\mathrm{mL}$. Se necesitan cuatro porciones para alcanzar el mismo nivel.
$$
2\cdot200\,\mathrm{mL}=4\cdot100\,\mathrm{mL}=400\,\mathrm{mL}.
$$

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=6.8 ymin=-0.3 ymax=3.4 poligoni="0,2 4,2 4,2.6 0,2.6;0,0.5 4,0.5 4,1.1 0,1.1" linee="0,2 6,2 6,2.6 0,2.6 0,2;2,2 2,2.6;4,2 4,2.6;0,0.5 6,0.5 6,1.1 0,1.1 0,0.5;1,0.5 1,1.1;2,0.5 2,1.1;3,0.5 3,1.1;4,0.5 4,1.1;5,0.5 5,1.1" etichette="2,3,Dos tercios;2,1.45,Cuatro sextos" titolo="La misma porción de un recipiente de capacidad $600\,\mathrm{mL}$ se muestra usando tercios y luego sextos."}
:::

## Comparación de fracciones

::::teorema{#confronto-frazioni titolo="Comparación de fracciones con denominadores positivos"}
Sea $\dfrac{a}{b}$ y $\dfrac{c}{d}$ dos fracciones con $b,d>0$. Entonces
$$
\frac{a}{b}<\frac{c}{d}
\quad\Longleftrightarrow\quad
ad<bc.
$$
La misma equivalencia se mantiene con los signos $=$ y $>$. Comparando los productos nos permite ordenar las fracciones usando solo enteros.

:::dimostrazione
Reescribe las fracciones con el denominador común $bd$. El primero se convierte en $\dfrac{ad}{bd}$ y el segundo en $\dfrac{bc}{bd}$. Dado que $bd$ es positivo, multiplicar ambos miembros de la inecuación por $bd$ preserva su orden. La operación inversa divide ambos lados por $bd$, lo que también es positivo. Esto establece la equivalencia.
:::
::::

:::esempio{titolo="Siete décimos y dos tercios"}
Para comparar $\dfrac{7}{10}$ con $\dfrac{2}{3}$, podemos expresar ambos en trigésimos. Siete décimas es igual a veintiún trigésimos, mientras que dos tercios es igual a veinte trigésimos. Dado que veintiuno es mayor que veinte,
$$
\frac{7}{10}=\frac{21}{30}>\frac{20}{30}=\frac{2}{3}.
$$
Las dos fracciones difieren en un trigésimo. Si se refieren a dos muestras de $300\,\mathrm{g}$ cada una, las porciones correspondientes difieren en $10\,\mathrm{g}$.
:::

:::esempio{titolo="Fracciones con signo"}
Los números aumentan a la derecha en la recta numérica. Dado que $\dfrac{5}{6}>\dfrac{2}{3}$, tomar los opuestos invierte el orden. Podemos comprobar la misma comparación escribiendo $-\dfrac{2}{3}=-\dfrac{4}{6}$ y comparando los numeradores $-5$ y $-4$. El resultado es
$$
-\frac{5}{6}<-\frac{2}{3}<0<\frac{2}{3}<\frac{5}{6}.
$$
Este ordenamiento es útil, por ejemplo, cuando una posición se expresa como una coordenada negativa con respecto a un origen.

::grafico{assi=0 uguale=1 xmin=-1.23 xmax=1.42 ymin=-0.32 ymax=0.34 vettori="-1.13,0,1.21,0,x" punti="-0.833333333333,0;-0.666666666667,0;0,0;0.666666666667,0;0.833333333333,0" etichette="-0.88,0.14,A;-0.61,-0.16,B;0,-0.16,0;0.60,0.14,C;0.88,-0.16,D" titolo="Los puntos $A$, $B$, $C$ y $D$ representan $-\dfrac{5}{6}$, $-\dfrac{2}{3}$, $\dfrac{2}{3}$ y $\dfrac{5}{6}$ en la recta numérica."}
:::

:::attenzione{titolo="Influencia del total de referencia en una comparación"}
La comparación de dos fracciones es insuficiente para comparar las cantidades que representan si el conjunto de referencia cambia. Por ejemplo, $\dfrac{3}{4}$ de una muestra $80\,\mathrm{g}$ es igual a $60\,\mathrm{g}$, mientras que $\dfrac{2}{3}$ de una muestra $120\,\mathrm{g}$ es igual a $80\,\mathrm{g}$. Así, la primera fracción es mayor que la segunda, pero representa la cantidad más pequeña en estas muestras.
:::

:::esempio{titolo="Comparación de una fracción con un decimal"}
La muestra A tiene una fracción de masa de $\dfrac{3}{20}$ y la muestra B una fracción de masa de $0{,}16$. Dado que $0{,}16$ es dieciséis centésimas, se puede escribir ambas fracciones con un denominador de cien. Esto da $\dfrac{3}{20}=\dfrac{15}{100}<\dfrac{16}{100}$. La muestra B tiene la fracción de masa mayor.

La diferencia entre las dos fracciones es $\dfrac{1}{100}$. Dos muestras de $500\,\mathrm{g}$ cada una, una de cada composición, por tanto, contienen masas de la componente que difieren en $5\,\mathrm{g}$. Si las muestras tienen diferentes masas, primero multiplique cada fracción por su propia masa de muestra y luego encuentre la diferencia entre las masas componentes.
:::

## Sumas y diferencias

:::definizione{#somma-frazioni titolo="Denominador común"}
Para sumar o restar fracciones, debemos contar partes de igual tamaño. Para las fracciones con denominadores positivos $b$ y $d$, un denominador común es $bd$. Reescribir ambas fracciones con este denominador da
$$
\begin{aligned}
\frac{a}{b}+\frac{c}{d}&=\frac{ad+bc}{bd},\\[6pt]
\frac{a}{b}-\frac{c}{d}&=\frac{ad-bc}{bd}.
\end{aligned}
$$
Cualquier múltiplo común de los denominadores da el mismo resultado. El mínimo común múltiplo reduce a menudo el número de pasos manteniendo los numeradores intermedios más pequeños.
:::

:::esempio{titolo="Un medio más un tercio"}
Las dos partes se refieren al mismo conjunto. Dado que el mínimo común múltiplo de $2$ y $3$ es $6$, la mitad es igual a tres sextos y un tercio es igual a dos sextos. Por tanto,
$$
\begin{aligned}
\frac{1}{2}+\frac{1}{3}
&=\frac{3}{6}+\frac{2}{6}\\[6pt]
&=\frac{5}{6}.
\end{aligned}
$$
Si el conjunto es un litro, la adición de un tercio de un litro a medio litro da cinco sextas partes de un litro. La suma es menor que un litro porque la sexta porción permanece vacía.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=6.7 ymin=-0.5 ymax=1.9 poligoni="0,0 3,0 3,0.7 0,0.7;3,0 5,0 5,0.7 3,0.7" linee="0,0 6,0 6,0.7 0,0.7 0,0;1,0 1,0.7;2,0 2,0.7;3,0 3,0.7;4,0 4,0.7;5,0 5,0.7" etichette="1.4,1.05,Un medio;3.95,1.05,Un tercio;5.5,-0.25,Vacío" titolo="Tres sextos y dos sextos juntos ocupan cinco de las seis partes iguales."}
:::

:::esempio{titolo="Desplazamientos con signo"}
Un cursor se mueve $\dfrac{7}{10}\,\mathrm{m}$ a lo largo de una pista recta en la dirección positiva y luego $\dfrac{3}{4}\,\mathrm{m}$ en la dirección opuesta. El desplazamiento neto es la suma con signo. El denominador común es $20$, por lo que
$$
\begin{aligned}
\Delta x
&=\left(\frac{7}{10}-\frac{3}{4}\right)\,\mathrm{m}\\[6pt]
&=\left(\frac{14}{20}-\frac{15}{20}\right)\,\mathrm{m}\\[6pt]
&=-\frac{1}{20}\,\mathrm{m}.
\end{aligned}
$$
El signo negativo indica la dirección del desplazamiento neto. Para encontrar la distancia recorrida, agregue las longitudes de los dos segmentos. En este ejemplo la distancia es $\dfrac{29}{20}\,\mathrm{m}$.
:::

:::osservazione{titolo="Simplificación exacta y redondeo"}
Simplificar una fracción conserva su valor. Redondear un decimal generalmente cambia su valor. Por ejemplo, $\dfrac{5}{12}$ es exactamente igual a $\dfrac{10}{24}$, mientras que $0{,}42$ es una aproximación. En un cálculo de varios pasos, podemos mantener el valor exacto hasta la última línea. El error de redondeo afecta entonces solamente al resultado expresado con el número requerido de cifras.
:::

:::attenzione{titolo="Suma de las partes y cálculo de la fracción total"}
La adición de numeradores y denominadores por separado no da la suma de dos fracciones. Por ejemplo, $\dfrac{1}{2}+\dfrac{1}{3}$ es igual a $\dfrac{5}{6}$, mientras que $\dfrac{1+1}{2+3}=\dfrac{2}{5}$. La segunda expresión responde a una pregunta diferente. Si tomamos una bola de un grupo de dos y una de un grupo de tres, seleccionamos dos bolas de cinco en total. En ese caso comparamos el número total seleccionado con el número total disponible. Para sumar la mitad y un tercio del mismo todo, expresamos ambas partes usando la misma subdivisión del todo.
:::

## Productos y cocientes

:::definizione{#operazioni titolo="Producto y cociente de fracciones"}
Por ejemplo, el producto $b,d>0$ es
$$
\frac{a}{b}\cdot\frac{c}{d}=\frac{ac}{bd}.
$$
Si el $c\ne0$ también se mantiene, el cociente es
$$
\frac{a}{b}:\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}=\frac{ad}{bc}.
$$
El **recíproco** de $\dfrac{c}{d}$ es $\dfrac{d}{c}$, dado que su producto es $1$. La división pregunta qué número, cuando se multiplica por el divisor, da el dividendo. Multiplicar el dividendo por el recíproco da precisamente ese número.
:::

:::esempio{titolo="Una fracción de una porción"}
Una bandeja rectangular tiene un área de $240\,\mathrm{cm^2}$. Una tira ocupa tres cuartas partes de su ancho. Dos tercios de la altura de esta tira están cubiertos. Dado que el ancho y la altura del rectángulo cubierto son las fracciones indicadas de las dimensiones originales, su área es
$$
\begin{aligned}
A
&=\frac{3}{4}\cdot\frac{2}{3}\cdot240\,\mathrm{cm^2}\\[6pt]
&=\frac{1}{2}\cdot240\,\mathrm{cm^2}
=120\,\mathrm{cm^2}.
\end{aligned}
$$

::grafico{assi=0 uguale=1 xmin=-0.45 xmax=4.85 ymin=-0.45 ymax=3.65 poligoni="0,0 3,0 3,2 0,2" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" etichette="1.45,3.28,Tres de cuatro columnas;1.44,0.45,Parte cubierta" titolo="La porción cubierta contiene seis de los doce rectángulos de igual área."}
:::

:::esempio{titolo="Porciones completas y resto"}
Un recipiente contiene $\dfrac{3}{4}\,\mathrm{L}$. Cada parte requiere $\dfrac{1}{5}\,\mathrm{L}$. Dividiendo el volumen disponible por el volumen por porción da
$$
\begin{aligned}
\frac{\frac{3}{4}\,\mathrm{L}}{\frac{1}{5}\,\mathrm{L}}
&=\frac{3}{4}\cdot5
=\frac{15}{4}.
\end{aligned}
$$
El valor se encuentra entre $3$ y $4$, y, por tanto, hay tres porciones completas. Para encontrar el resto, resta el volumen de las tres porciones del volumen inicial.
$$
\begin{aligned}
V_{\mathrm{sobrante}}
&=\left(\frac{3}{4}-3\cdot\frac{1}{5}\right)\,\mathrm{L}\\[6pt]
&=\left(\frac{15}{20}-\frac{12}{20}\right)\,\mathrm{L}
=\frac{3}{20}\,\mathrm{L}.
\end{aligned}
$$
La relación inicial es adimensional. El resto es un volumen, y, por tanto, se expresa en litros.
:::

:::osservazione{titolo="Factores comunes en los productos"}
En un producto de fracciones, un factor común a un numerador y un denominador puede ser cancelado, incluso si pertenecen a diferentes fracciones. Por ejemplo,
$$
\begin{aligned}
\frac{14}{15}\cdot\frac{25}{21}
&=\frac{2\cdot7\cdot5\cdot5}{3\cdot5\cdot3\cdot7}\\[6pt]
&=\frac{2\cdot5}{3\cdot3}
=\frac{10}{9}.
\end{aligned}
$$
La cancelación es posible porque el producto se puede escribir como una sola fracción. En esta forma, tanto el numerador como el denominador son productos. El factoraje también nos ayuda a verificar el resultado por estimación. Aquí el primer factor es ligeramente menor que $1$ y el segundo está cerca de $1{,}2$. Como era de esperar, el producto calculado se encuentra entre $1$ y $1{,}2$.
:::

## Razones y proporciones

:::definizione{#rapporto-unitario titolo="Razón y tasa por unidad"}
La **relación** de una cantidad $a$ a una cantidad no cero $b$ se escribe $\dfrac{a}{b}$. Si ambos tienen la misma unidad y se expresan en esa unidad, se cancela. Por ejemplo, $\dfrac{50\,\mathrm{mL}}{200\,\mathrm{mL}}=\dfrac{1}{4}$ nos dice que $50\,\mathrm{mL}$ es una cuarta parte de $200\,\mathrm{mL}$.

Si las cantidades son de diferentes tipos, la relación retiene una unidad compuesta. Un objeto que se mueve uniformemente por encima de $18\,\mathrm{m}$ en $6\,\mathrm{s}$ tiene velocidad $3\,\mathrm{m/s}$. El número $3$ da los metros recorridos en un segundo. Dado que la velocidad es constante, multiplicar esta distancia por unidad de tiempo por la duración da la distancia recorrida en el intervalo.
:::

::::teorema{#proporzioni titolo="Propiedad de los productos cruzados en una proporción"}
Para los números reales $a,b,c,d$ con $b,d\ne0$, la **proporción** $\dfrac{a}{b}=\dfrac{c}{d}$ es equivalente a la igualdad $ad=bc$. Esta propiedad nos permite encontrar una incógnita cuando dos relaciones describen la misma relación.

:::dimostrazione
Multiplicar ambos lados de la proporción por $bd$ da $ad$ a la izquierda y $bc$ a la derecha. Dado que $b,d\ne0$, también podemos dividir ambos lados de $ad=bc$ por $bd$ para recuperar la proporción. Por tanto, las dos condiciones son equivalentes.
:::
::::

:::esempio{titolo="Dos muestras de la misma disolución"}
Una disolución homogénea contiene $4\,\mathrm{g}$ de soluto en $200\,\mathrm{mL}$. La homogeneidad asegura que la relación de masa de soluto a volumen es la misma en cada muestra. Sea $m$ la masa del soluto en $50\,\mathrm{mL}$. Entonces
$$
\begin{aligned}
\frac{m}{50\,\mathrm{mL}}&=\frac{4\,\mathrm{g}}{200\,\mathrm{mL}},\\[6pt]
m&=4\,\mathrm{g}\cdot\frac{50\,\mathrm{mL}}{200\,\mathrm{mL}}
=1\,\mathrm{g}.
\end{aligned}
$$
La muestra tiene un cuarto del volumen indicado, y, por tanto, contiene un cuarto de la masa del soluto. El punto con la coordenada horizontal $50$ y la coordenada vertical $1$ se encuentra en la misma recta que el punto con la coordenada horizontal $200$ y la coordenada vertical $4$.

::grafico{f="x/50" xmin=0 xmax=249.9 ymin=0 ymax=5.2 nomi="V,m" punti="50,1;200,4" segmenti="50,0,50,1;0,1,50,1;200,0,200,4;0,4,200,4" etichette="57,0.81,(50, 1);153,4.16,(200, 4)" legenda="m=\dfrac{V}{50}" titolo="Masa de soluto en gramos en función del volumen de la disolución en mililitros."}
:::

:::attenzione{titolo="Una razón variable requiere otro modelo"}
Una relación medida en un solo caso no establece que dos cantidades son directamente proporcionales. Por ejemplo, un sensor registra $5\,\mathrm{cm}$ en $t=0\,\mathrm{s}$ y $11\,\mathrm{cm}$ en $t=3\,\mathrm{s}$. Si la posición aumenta uniformemente, el aumento es $2\,\mathrm{cm}$ por segundo. Cuando el tiempo se duplica de $3$ a $6\,\mathrm{s}$, la posición alcanza $17\,\mathrm{cm}$ en lugar de $22\,\mathrm{cm}$. Es el cambio de posición con respecto a $5\,\mathrm{cm}$ lo que se duplica.
:::

:::esempio{titolo="Proporcionalidad directa e inversa"}
Un líquido ocupa un volumen de $12\,\mathrm{L}$. Si lo dividimos entre seis recipientes idénticos y los llenamos al mismo nivel, cada uno tiene $2\,\mathrm{L}$. Con ocho recipientes, el volumen por contenedor es $\dfrac{12}{8}\,\mathrm{L}=1{,}5\,\mathrm{L}$. El número de recipientes multiplicado por el volumen por contenedor permanece constante. La relación de estas cantidades cambia, y, por tanto, la relación es inversa.

Por el contrario, si cada contenedor debe contener siempre $2\,\mathrm{L}$, aumentar el número de recipientes aumenta el volumen total. La relación entre el volumen total y el número de recipientes es siempre $2\,\mathrm{L}$ por contenedor. Antes de establecer una proporción, identifique qué cantidad tiene el problema fija.
:::

## Porcentajes y valores de referencia

:::definizione{#percentuali titolo="Porcentaje y fracción de la base"}
El **porcentaje** $p\%$ es el número $\dfrac{p}{100}$. Dada una base $B>0$, la parte correspondiente es $A=\dfrac{p}{100}B$. Por el contrario, si se conocen la parte y la base, divida la primera por la segunda y exprese la proporción en centésimas. La base es la cantidad que representa el total de referencia.

En una mezcla, el porcentaje en masa compara la masa de un componente con la masa de toda la mezcla. En una disolución que contiene solo un soluto y un disolvente, la masa total es la suma de sus masas. Por tanto, si las masas se dan por separado, agréguelas antes de calcular la relación.
:::

:::esempio{titolo="La misma masa de soluto con dos totales diferentes"}
Una disolución $100\,\mathrm{g}$ y una disolución $25\,\mathrm{g}$ contienen cada una $5\,\mathrm{g}$ de soluto. Sus fracciones de masa son
$$
\frac{5\,\mathrm{g}}{100\,\mathrm{g}}=\frac{5}{100}=5\%,
\qquad
\frac{5\,\mathrm{g}}{25\,\mathrm{g}}=\frac{20}{100}=20\%.
$$
El soluto tiene la misma masa en ambos casos. La segunda solución tiene un cuarto de la masa total, y, por tanto, su fracción de masa es cuatro veces más grande.

::grafico{assi=0 uguale=1 xmin=-5 xmax=106 ymin=-6 ymax=46 poligoni="0,28 5,28 5,34 0,34;0,8 5,8 5,14 0,14" linee="0,28 100,28 100,34 0,34 0,28;5,28 5,34;0,8 25,8 25,14 0,14 0,8;5,8 5,14" etichette="24,38,Total 100 g;27,11,Total 25 g;8,3,Sombreado: 5 g de soluto" titolo="En una escala común, las porciones sombreadas tienen longitudes iguales, mientras que los dos totales tienen longitudes diferentes."}
:::

:::esempio{titolo="Cálculo de la base a partir de una parte"}
En una disolución, $18\,\mathrm{g}$ de soluto representan $12\%$ en masa. Sea $B$ la masa total. El porcentaje dado significa que doce centésimas de $B$ es igual a $18\,\mathrm{g}$. El factor $\dfrac{12}{100}$ es positivo, y, por tanto, podemos dividirlo por él.
$$
\begin{aligned}
\frac{12}{100}B&=18\,\mathrm{g},\\[6pt]
B&=18\,\mathrm{g}\cdot\frac{100}{12}=150\,\mathrm{g}.
\end{aligned}
$$
La masa del disolvente es $150\,\mathrm{g}-18\,\mathrm{g}=132\,\mathrm{g}$ si la disolución contiene solo el soluto y el disolvente. Esta resta comienza por tanto a partir de la masa total recién calculada.
:::

::::teorema{#frazione-dal-rapporto titolo="Fracción del total a partir de la razón entre dos componentes"}
Una mezcla binaria contiene dos componentes con masas $a>0$ y $b>0$, cuya relación es $\dfrac{a}{b}=\dfrac{h}{k}$ con $h,k>0$. La fracción de masa del primer componente es
$$
\frac{a}{a+b}=\frac{h}{h+k}.
$$
Este resultado se aplica cuando un problema da la relación de soluto a disolvente en lugar de la composición. Por ejemplo, si la proporción de soluto a disolvente es $\dfrac{3}{17}$, el soluto constituye $\dfrac{3}{3+17}=\dfrac{3}{20}$ de la masa total, o $15\%$.

:::dimostrazione
Expresar la masa total en términos de $b$. La proporción da $a=\dfrac{h}{k}\,b$, y, por tanto, $a+b=\dfrac{h}{k}\,b+b=\dfrac{h+k}{k}\,b$. El total es positivo, y, por tanto, dividiendo $a$ por $a+b$ da
$$
\frac{a}{a+b}=\frac{\frac{h}{k}\,b}{\frac{h+k}{k}\,b}=\frac{h}{h+k}.
$$
En el último paso, los factores $b$ y $\dfrac{1}{k}$ fueron cancelados. Ambos son distintos de cero.
:::
::::

:::attenzione{titolo="Razón entre los componentes y fracción del total"}
Si la relación de masa de soluto a masa de disolvente en una mezcla binaria es $\dfrac{2}{3}$, la masa total corresponde a cinco partes. El soluto representa $\dfrac{2}{5}=40\%$ del total. El denominador de la fracción $\dfrac{2}{3}$ es la masa del disolvente solo.
:::

:::osservazione{titolo="Porcentajes complementarios y porcentajes superiores a cien"}
Si un material consta de solo dos sustancias, sus fracciones de masa suman $1$. En consecuencia, si la primera sustancia representa $37\%$ de la masa total, la segunda representa $63\%$. Podemos sumar los porcentajes porque su denominador es la misma masa total.

Un porcentaje puede exceder el cien si la cantidad que se compara es mayor que su base. Por ejemplo, una muestra $120\,\mathrm{g}$ tiene una masa igual a $150\%$ de la masa de una muestra $80\,\mathrm{g}$. Aquí comparamos las masas de dos objetos diferentes. Cuando comparamos un componente con su propia mezcla, la masa de la parte es menor o igual al total, y, por tanto, el porcentaje se encuentra entre cero y cien.
:::

## Variaciones porcentuales

:::definizione{#variazioni titolo="Cambio relativo y factor multiplicativo"}
Si $x_0>0$ es el valor inicial y $x_1$ el valor final en la misma unidad, el **cambio relativo** es $r=\dfrac{x_1-x_0}{x_0}$. Expresado como porcentaje, es $(100r)\%$. Un signo positivo indica un aumento y un signo negativo una disminución. La identidad $x_1-x_0=rx_0$ da $x_1=x_0(1+r)$. El número $1+r$ es el factor multiplicativo para el cambio.

Un aumento de $p\%$ corresponde a un factor de $1+\dfrac{p}{100}$. Una disminución de $p\%$ corresponde a un factor de $1-\dfrac{p}{100}$. Estos factores multiplican el valor inicial completo. Para obtener el cambio solo, en las unidades de la cantidad, multiplique el valor inicial por $r$.
:::

:::esempio{titolo="Cambios calculados a partir de valores base sucesivos"}
Un tanque tiene capacidad para $100\,\mathrm{L}$. El volumen aumenta en $20\%$ y luego disminuye en $20\%$ del valor alcanzado. El primer factor es $\dfrac{6}{5}$ y el segundo es $\dfrac{4}{5}$. Dado que el segundo factor se aplica al valor intermedio, el resultado es
$$
\begin{aligned}
V_1&=100\,\mathrm{L}\cdot\frac{6}{5}=120\,\mathrm{L},\\[6pt]
V_2&=120\,\mathrm{L}\cdot\frac{4}{5}=96\,\mathrm{L}.
\end{aligned}
$$
La segunda etapa resta $24\,\mathrm{L}$ porque su valor de referencia es $120\,\mathrm{L}$. El cambio total es $\dfrac{96-100}{100}=-\dfrac{4}{100}$, y, por tanto, el volumen final es $4\%$ más bajo que el volumen inicial.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=3.55 ymin=-0.4 ymax=4.75 vettori="-0.2,0,3.35,0;-0.2,0,-0.2,4.55" unicolore=1 punti="0,2;1.4,4;2.8,1.6" linee="0,2 1.4,4 2.8,1.6" segmenti="-0.2,1,3.1,1;-0.2,2,3.1,2;-0.2,3,3.1,3;-0.2,4,3.1,4" etichette="-0.58,0,80;-0.58,1,90;-0.62,2,100;-0.62,3,110;-0.62,4,120;-0.18,4.61,V (L);-0.10,-0.27,Inicio;1.27,-0.27,Aumento;2.52,-0.27,Disminución;2.94,1.58,96 L" titolo="La escala vertical comienza en $80\,\mathrm{L}$. Los segmentos conectan los tres volúmenes calculados."}
:::

::::teorema{#variazioni-successive titolo="Combinación de variaciones del 2 %"}
Un valor inicial $x_0>0$ experimenta un cambio relativo $r_1$, con $r_1>-1$, y luego un cambio relativo $r_2$ basado en el valor alcanzado. La suposición $r_1>-1$ asegura que el valor intermedio es positivo y puede servir como base. El valor final es $x_2=x_0(1+r_1)(1+r_2)$, y el cambio relativo global es
$$
r=r_1+r_2+r_1r_2.
$$
Esta fórmula da el cambio general sin requerir el valor inicial. Por ejemplo, un aumento de $20\%$ seguido de una disminución de $20\%$ da $r=\dfrac{1}{5}-\dfrac{1}{5}-\dfrac{1}{25}=-\dfrac{4}{100}$, una disminución de $4\%$ para cualquier valor inicial. Cuando $r_1$ y $r_2$ son ambos distintos de cero, el término $r_1r_2$ es distinto de cero, y, por tanto, el cambio global difiere de la suma $r_1+r_2$.

:::dimostrazione
Aplicar la definición del factor multiplicativo dos veces. El primer paso da $x_1=x_0(1+r_1)$, que es positivo porque $x_0>0$ y $1+r_1>0$. El segundo paso utiliza $x_1$ como su base, y, por tanto, $x_2=x_1(1+r_2)=x_0(1+r_1)(1+r_2)$. Dado que $x_0>0$, dividiendo por $x_0$ da
$$
\begin{aligned}
r&=\frac{x_2-x_0}{x_0}=(1+r_1)(1+r_2)-1\\[6pt]
&=1+r_1+r_2+r_1r_2-1\\[6pt]
&=r_1+r_2+r_1r_2.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Disminución que revierte un aumento"}
Una medida se eleva de $40$ a $50$. El aumento relativo es $\dfrac{50-40}{40}=\dfrac{1}{4}$, y, por tanto, el aumento porcentual es $25\%$. Para volver a $40$, debemos restar $10$ empezando por $50$. La disminución relativa es por tanto, $\dfrac{10}{50}=\dfrac{1}{5}$, o $20\%$. En términos de factores, $\dfrac{5}{4}\cdot\dfrac{4}{5}=1$. Para invertir un cambio con un factor positivo, el siguiente factor debe ser su recíproco.
:::

:::osservazione{titolo="Puntos porcentuales y variación relativa"}
Si el porcentaje de masa aumenta de $10\%$ a $12\%$, la diferencia es de dos **puntos porcentuales**. En relación con el valor inicial, sin embargo, el cambio en la fracción de masa es $\dfrac{12-10}{10}=\dfrac{1}{5}$, o $20\%$. Los puntos porcentuales expresan la diferencia entre los dos niveles. El porcentaje de cambio expresa la diferencia como una fracción del primer nivel.
:::

:::esempio{titolo="Cálculo del valor anterior a una disminución"}
Después de una pérdida de $15\%$, una masa es $68\,\mathrm{g}$. Dado que el valor final es $85\%$ del valor inicial, el factor multiplicativo es $\dfrac{85}{100}$. La masa inicial es
$$
\begin{aligned}
m_0
&=68\,\mathrm{g}\cdot\frac{100}{85}\\[6pt]
&=80\,\mathrm{g}.
\end{aligned}
$$
Para comprobarlo, utilice la base original. Tomando $15\%$ de $80\,\mathrm{g}$ da $12\,\mathrm{g}$, y restando esto de $80\,\mathrm{g}$ da $68\,\mathrm{g}$. Sumar $15\%$ a $68\,\mathrm{g}$ daría $78{,}2\,\mathrm{g}$ porque usaría el valor final como base.
:::

## Medias ponderadas y composición

:::definizione{#media titolo="Media ponderada"}
Para dos valores $x_1,x_2$ dados en la misma unidad y dos pesos positivos $w_1,w_2$ que comparten una unidad común, la **media ponderada** es
$$
\overline{x}=\frac{w_1x_1+w_2x_2}{w_1+w_2}.
$$
El peso determina cuánto contribuye cada valor al resultado. Si los pesos son iguales, el resultado es la media aritmética. Si un valor tiene tres veces el peso del otro, contribuye tres cuartas partes del peso en el promedio. El promedio tiene la misma unidad que los valores porque la unidad común de las ponderaciones se cancela.
:::

:::esempio{titolo="Mezcla de dos disoluciones"}
Mezclar $100\,\mathrm{mL}$ de una disolución en $2\,\mathrm{g/L}$ con $300\,\mathrm{mL}$ de una disolución del mismo soluto en $6\,\mathrm{g/L}$. Suponer que los volúmenes son aditivos y que el soluto se conserva. La relación de volumen es de $1$ a $3$. Por tanto, la primera muestra representa una cuarta parte del volumen final y la segunda tres cuartas partes.
$$
\begin{aligned}
c_f
&=\frac{1}{4}\cdot2\,\mathrm{g/L}
  +\frac{3}{4}\cdot6\,\mathrm{g/L}\\[6pt]
&=5\,\mathrm{g/L}.
\end{aligned}
$$
La concentración final es más cercana a $6\,\mathrm{g/L}$ porque esa muestra tiene el mayor volumen. También podemos añadir las masas de soluto en las dos muestras. Sus volúmenes en litros son $0{,}1\,\mathrm{L}$ y $0{,}3\,\mathrm{L}$, y, por tanto, las masas de soluto son $0{,}2\,\mathrm{g}$ y $1{,}8\,\mathrm{g}$, respectivamente. La relación de $2\,\mathrm{g}$ a $0{,}4\,\mathrm{L}$ confirma el resultado.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=4.5 ymin=-0.6 ymax=2.15 poligoni="1,0 4,0 4,0.8 1,0.8" linee="0,0 4,0 4,0.8 0,0.8 0,0;1,0 1,0.8" etichette="0.48,1.17,100 mL;2.50,1.17,300 mL;0.48,0.39,2 g/L;2.50,0.39,6 g/L" titolo="Las anchuras representan los volúmenes. La concentración más alta tiene tres veces el peso."}
:::

:::esempio{titolo="Cálculo de la fracción de volumen de una muestra"}
Queremos $200\,\mathrm{mL}$ de una mezcla en $7\,\mathrm{g/L}$, partiendo de dos disoluciones del mismo soluto en $4\,\mathrm{g/L}$ y $9\,\mathrm{g/L}$. Suponer volúmenes aditivos y conservación del soluto. Sea $q$ la fracción del volumen final suministrado por la solución en $9\,\mathrm{g/L}$. La fracción restante es $1-q$. Expresando las concentraciones en gramos por litro, la media ponderada da
$$
\begin{aligned}
7&=4(1-q)+9q\\[6pt]
 &=4+5q,\\[6pt]
q&=\frac{7-4}{9-4}=\frac{3}{5}.
\end{aligned}
$$
Por tanto, necesitamos $\dfrac{3}{5}\cdot200\,\mathrm{mL}=120\,\mathrm{mL}$ de la segunda solución y $80\,\mathrm{mL}$ de la primera. La fracción también se puede leer de la escala de concentración. El objetivo es tres unidades por encima de la concentración más baja en un intervalo de cinco unidades de ancho.
:::

::::teorema{#intervallo-medie titolo="Intervalo de valores de una media ponderada"}
Sea $x_1\le x_2$ dos valores y $w_1,w_2$ dos pesos positivos. La media ponderada se encuentra en el intervalo de $x_1$ a $x_2$. Si es $x_1<x_2$, el promedio se encuentra estrictamente entre los dos puntos finales. Esta propiedad descarta resultados incompatibles con los datos de la mezcla.

:::dimostrazione
Sea $q=\dfrac{w_2}{w_1+w_2}$ el peso relativo del segundo valor. Dado que ambos pesos son positivos, $0<q<1$. Se puede escribir $\overline{x}=x_1+q(x_2-x_1)$. La diferencia $x_2-x_1$ no es negativa, y, por tanto, multiplicarla por $q$ da un valor entre cero y la propia diferencia. Sumar $x_1$ da el intervalo establecido, con desigualdades estrictas si la diferencia es positiva.
:::
::::

:::osservazione{titolo="Comprobación de la concentración requerida"}
Dadas dos disoluciones en $2\,\mathrm{g/L}$ y $7\,\mathrm{g/L}$, respectivamente, una mezcla que contiene un volumen positivo de cada una tiene una concentración mayor que $2\,\mathrm{g/L}$ y menor que $7\,\mathrm{g/L}$ bajo las suposiciones del modelo. Para obtener exactamente $7\,\mathrm{g/L}$, debemos usar solo la segunda muestra. El volumen total determina la cantidad de cada muestra que se necesita, mientras que la concentración objetivo determina su proporción.
:::

:::attenzione{titolo="Los pesos dependen de la magnitud que se conserva"}
Calcular el porcentaje en masa en una mezcla ponderando las muestras en masa. Calcular la concentración de masa, expresada como masa por unidad de volumen, ponderando las muestras por volumen si los volúmenes son aditivos y se conserva la masa de soluto. La media aritmética de las dos concentraciones en el ejemplo sería $4\,\mathrm{g/L}$, dando un valor diferente de $5\,\mathrm{g/L}$. Ese cálculo asignaría el mismo peso a muestras de diferentes volúmenes.
:::
