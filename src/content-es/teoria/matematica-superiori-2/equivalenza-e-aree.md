---
titolo: "Equivalencia de figuras planas y áreas"
sommario: "Figuras equivalentes, descomposiciones, áreas de triángulos y cuadriláteros, polígonos regulares, problemas inversos y figuras compuestas."
---

## Cómo medir una superficie

:::definizione{#equivalenza titolo="Equivalencia y congruencia"}
El **área** de una figura plana es la medida de su superficie, expresada en cuadrados unitarios (cuadrados de lado $1$) y, si hace falta, en fracciones de esos cuadrados. El **perímetro** es la longitud del contorno, que en un polígono se obtiene sumando las longitudes de sus lados.

Dos figuras son **equivalentes** cuando tienen la misma área. Dos figuras son **congruentes** cuando tienen la misma forma y las mismas dimensiones, es decir, cuando al mover una de ellas se pueden superponer exactamente. Dos figuras congruentes cubren la misma superficie, por lo que también son equivalentes. En cambio, dos figuras equivalentes pueden tener perímetros distintos.

Un rectángulo de lados $2$ y $6$ tiene área $2\cdot6=12$ y perímetro $2+6+2+6=16$. Un rectángulo de lados $3$ y $4$ tiene la misma área $3\cdot4=12$, pero su perímetro es $3+4+3+4=14$. Por tanto, la igualdad de las áreas no implica que los contornos tengan la misma longitud.

El área se expresa en **unidades cuadradas**. Un centímetro cuadrado ($\mathrm{cm}^2$) es el área de un cuadrado de lado $1\,\mathrm{cm}$ y un metro cuadrado ($\mathrm m^2$) es el área de un cuadrado de lado $1\,\mathrm m$. Como $1\,\mathrm m=100\,\mathrm{cm}$, el cuadrado de lado $1\,\mathrm m$ contiene $100$ filas de $100$ cuadrados de lado $1\,\mathrm{cm}$, por lo que
$$
1\,\mathrm m^2=100\cdot100\,\mathrm{cm}^2=10000\,\mathrm{cm}^2.
$$
Por tanto, para convertir un área de una unidad a otra se multiplica por el cuadrado del factor de conversión de las longitudes. Del mismo modo, como $1\,\mathrm{cm}=10\,\mathrm{mm}$ (milímetros), se obtiene $1\,\mathrm{cm}^2=10\cdot10\,\mathrm{mm}^2=100\,\mathrm{mm}^2$.
:::

:::esempio{titolo="La misma área y distintos contornos"}
El dibujo muestra dos rectángulos formados cada uno por doce cuadrados unitarios. Los lados del primero miden $6$ y $2$ y los del segundo, $4$ y $3$. Son los mismos doce cuadrados dispuestos de dos maneras distintas, por lo que las dos áreas valen $12$. En cambio, al contar los lados de los cuadrados pequeños que forman el contorno se obtiene $16$ para el primer rectángulo y $14$ para el segundo. Dos rectángulos congruentes también tendrían iguales los lados correspondientes. Estos dos tienen lados distintos, por lo que son equivalentes sin ser congruentes.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=12.8 ymin=-0.7 ymax=3.8 linee="0,0 6,0 6,2 0,2 0,0;8,0 12,0 12,3 8,3 8,0;0,1 6,1;1,0 1,2;2,0 2,2;3,0 3,2;4,0 4,2;5,0 5,2;8,1 12,1;8,2 12,2;9,0 9,3;10,0 10,3;11,0 11,3" etichette="3,-0.34,6;-0.25,1.1,2;10,-0.34,4;7.73,1.59,3" titolo="Doce cuadrados unitarios dispuestos en dos rectángulos"}
:::

:::attenzione{titolo="El mismo perímetro y distintas áreas"}
También puede ocurrir que dos figuras con el mismo perímetro tengan áreas distintas. Los rectángulos $4\times8$ y $5\times7$ (la expresión $4\times8$ indica un rectángulo de lados $4$ y $8$) tienen ambos perímetro $2(4+8)=2(5+7)=24$, pero sus áreas son $32$ y $35$.

Entre los rectángulos en los que la suma $s$ de dos lados consecutivos es la misma (esta suma es el **semiperímetro**, es decir, la mitad del perímetro), el cuadrado de lado $\dfrac s2$ es el de mayor área. Para un rectángulo de lados $a$ y $b$ con $a+b=s$, la diferencia entre las dos áreas es
$$
\left(\frac s2\right)^2-ab=\frac{(a+b)^2}{4}-ab=\frac{a^2+2ab+b^2-4ab}{4}=\frac{(a-b)^2}{4}.
$$
El cuadrado de un número nunca es negativo, por lo que la diferencia es mayor o igual que cero. Solo vale cero cuando $a=b$, es decir, cuando el rectángulo es un cuadrado.
:::

## Descomponer y recomponer

:::teorema{#scomposizioni titolo="Aditividad del área"}
Dos partes de una figura tienen **interiores disjuntos** cuando no se superponen, es decir, cuando a lo sumo comparten puntos o tramos del borde. Si una figura se divide en partes con interiores disjuntos, su área es la suma de las áreas de las partes. Si de una figura se quita otra situada en su interior, el área de la región que queda es el área inicial menos el área eliminada.

Un rectángulo de $8\times5$ con un hueco rectangular de $3\times2$ tiene área $8\cdot5-3\cdot2=40-6=34$. Para calcular el perímetro de la región hay que hacer otra cuenta, porque el borde incluye también el contorno del hueco.

Al trasladar piezas congruentes sin superponerlas se conserva el área total, porque cada pieza mantiene su propia área. Esta propiedad permite transformar un paralelogramo en un rectángulo y deducir muchas de las fórmulas de las áreas de las figuras planas.
:::

:::esempio{titolo="Una figura en forma de L y dos descomposiciones"}
La figura en forma de L del dibujo está contenida en el rectángulo completo de $10\times7$. Para completar ese rectángulo falta, arriba a la derecha, el rectángulo de lados $4$ y $3$, por lo que el área es $10\cdot7-4\cdot3=70-12=58$.

También se puede hallar la misma área sin restar. El corte vertical señalado en el dibujo divide la figura en un rectángulo de $6\times7$ y otro de $4\times4$. Las dos piezas tienen interiores disjuntos, por lo que el área es $6\cdot7+4\cdot4=42+16=58$. El corte está en el interior de la región y, por tanto, no forma parte del contorno exterior.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=10.9 ymin=-0.8 ymax=7.9 poligoni="0,0 10,0 10,4 6,4 6,7 0,7" linee="0,0 10,0 10,4 6,4 6,7 0,7 0,0" segmenti="6,0,6,4;6,7,10,7;10,4,10,7" etichette="5,-0.35,10;-0.28,3.5,7;8,7.35,4;10.26,5.5,3" titolo="Se pueden sumar las áreas de las dos piezas o restar la del rectángulo que falta"}
:::

:::osservazione{titolo="El hueco y el recorte eliminan la misma área"}
De un rectángulo de $8\times5$ se quita otro de $3\times2$. El área que queda es $40-6=34$ tanto si la pieza que se quita deja un hueco totalmente interior como si se recorta una esquina. El contorno exterior del rectángulo inicial mide $2(8+5)=26$ y los perímetros resultantes son distintos en los dos casos.

- En el caso del hueco interior, al contorno exterior se le añade el borde del hueco, que mide $2(3+2)=10$. El total es $26+10=36$.
- Al recortar la esquina desaparecen del contorno exterior dos tramos de longitudes $3$ y $2$ y aparecen los dos lados interiores del recorte, que también miden $3$ y $2$. Por tanto, el nuevo contorno sigue midiendo $26$.
:::

:::esempio{titolo="Qué hacer cuando las partes se superponen"}
Se superponen dos rectángulos, uno de lados $7$ y $3$ y otro de lados $4$ y $5$. Su parte común, llamada **intersección**, es el rectángulo de $2\times3$ destacado en el dibujo, cuya área es $6$. La suma de las áreas $7\cdot3+4\cdot5=21+20$ cuenta dos veces los seis cuadrados de la intersección. Al restar una vez el área de la intersección se obtiene el área cubierta por al menos uno de los dos rectángulos.
$$
21+20-6=35.
$$
En cambio, para contar únicamente la parte cubierta por uno solo de los dos rectángulos se resta dos veces el área de la intersección y se obtiene $41-2\cdot6=29$.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=9.8 ymin=-0.7 ymax=5.8 linee="0,0 7,0 7,3 0,3 0,0;5,0 9,0 9,5 5,5 5,0" poligoni="5,0 7,0 7,3 5,3" etichette="3.5,-0.33,7;-0.26,1.5,3;7,5.33,4;9.28,2.5,5;6,1.5,6" titolo="La zona destacada pertenece a ambos rectángulos"}
:::

:::osservazione{titolo="El borde común desaparece del contorno"}
Dos rectángulos están **adosados** a lo largo de un segmento de longitud $s$ cuando tienen en común ese tramo del borde y ningún punto interior. El área de la figura resultante es la suma de las dos áreas. El segmento de unión se contaba tanto en el perímetro $P_1$ del primer rectángulo como en el perímetro $P_2$ del segundo. En la figura resultante, salvo por sus extremos, ese segmento queda en el interior, por lo que deja de pertenecer al contorno. El nuevo perímetro es, por tanto,
$$
P=P_1+P_2-2s.
$$
Por ejemplo, un rectángulo de $6\times2$ y otro de $4\times3$, adosados a lo largo de un tramo de longitud $2$, tienen perímetros $16$ y $14$. La figura resultante tiene perímetro $16+14-2\cdot2=26$ y área $12+12=24$.
:::

## Rectángulos y paralelogramos

:::teorema{#parallelogramma titolo="Base por altura"}
Un **paralelogramo** es un cuadrilátero cuyos lados opuestos son paralelos. Se elige un lado como **base**. La **altura** correspondiente a esa base es la distancia entre la recta que contiene la base y la que contiene el lado opuesto, medida sobre una perpendicular, es decir, sobre una recta que forma ángulos rectos con la base.

Un rectángulo de base $b$ y altura $h$ tiene área $A=bh$. Por ejemplo, un rectángulo de base $4$ y altura $2$ está formado por $2$ filas de $4$ cuadrados unitarios, por lo que su área es $4\cdot2=8$. Un paralelogramo con la misma base y la misma altura es equivalente al rectángulo, de modo que su área se calcula con la misma fórmula $A=bh$.

En el caso representado se puede recortar un triángulo de un lado del paralelogramo y colocarlo en el otro para formar un rectángulo. En el dibujo, la altura es el segmento vertical que baja desde $D$ hasta la base $AB$.

Un paralelogramo de base $7$, lado oblicuo $5$ y altura $4$ tiene área $7\cdot4=28$. El **lado oblicuo** es el lado inclinado, que no es perpendicular a la base. Por eso el producto $7\cdot5=35$ no da el área.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 8,3 2,3" linee="2,0 2,3" punti="0,0,pieno,A;6,0,pieno,B;8,3,pieno,C;2,3,pieno,D" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="La altura es perpendicular a la base del paralelogramo"}
:::

:::dimostrazione{titolo="Traslación del triángulo del paralelogramo"}
El paralelogramo del dibujo tiene base $6$ y altura $3$. El corte vertical desde $D$ hasta la base separa a la izquierda un triángulo rectángulo de base $2$ y altura $3$. Se traslada este triángulo hacia la derecha, sin girarlo, una distancia igual a la base del paralelogramo. Sus lados encajan entonces en el hueco situado a la derecha del lado $BC$. La figura recompuesta es un rectángulo de base $6$ y altura $3$, como el paralelogramo, y el dibujo de la derecha muestra la pieza trasladada. El triángulo conserva su área al trasladarlo, por lo que las dos figuras son equivalentes.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=18 ymin=-0.65 ymax=3.7 linee="0,0 6,0 8,3 2,3 0,0;2,0 2,3;11,0 17,0 17,3 11,3 11,0;15,0 17,3" poligoni="0,0 2,0 2,3;15,0 17,0 17,3" etichette="4,-0.34,6;14,-0.34,6;17.38,1.48,3" titolo="El triángulo de la izquierda llena el espacio de la derecha sin superponerse al resto"}

La **proyección** de $D$ sobre la base es el punto en el que la perpendicular trazada desde $D$ corta a la recta de la base. Cuando la proyección de $D$ cae más allá de la base, es decir, fuera del segmento $AB$, puede que no se obtenga el rectángulo con un único corte como el anterior. En ese caso se encierra la figura en un rectángulo de base $b+u$, donde $u$ es el desplazamiento horizontal del lado superior respecto a la base. Dentro del rectángulo y fuera del paralelogramo quedan dos triángulos rectángulos congruentes cuyos **catetos** (los dos lados que forman el ángulo recto) miden $u$ y $h$. El área de cada triángulo es $\dfrac{uh}{2}$. Al quitarlos queda
$$
(b+u)h-2\cdot\frac{uh}{2}=bh+uh-uh=bh.
$$
:::

## Triángulos

:::teorema{#triangolo titolo="La mitad del paralelogramo"}
En un triángulo se elige un lado como base. La **altura correspondiente** a esa base es el segmento perpendicular que va desde el vértice opuesto hasta la recta que contiene la base y su **pie** es el punto en el que corta a esa recta. Un triángulo de base $b$ y altura correspondiente $h$ tiene área $A=\dfrac{bh}{2}$. Esto se debe a que dos copias congruentes del triángulo forman un paralelogramo con la misma base y la misma altura, de área $bh$, y cada copia ocupa la mitad.

Los triángulos que tienen la misma base y alturas congruentes son equivalentes. Esto ocurre incluso cuando los vértices opuestos a la base ocupan distintas posiciones en una recta paralela a la base, porque todos los puntos de esa recta están a la misma distancia de la recta que contiene la base. Para una base de $10$ y una altura de $3$, el área siempre es $\dfrac{10\cdot3}{2}=15$.

Un triángulo es **obtusángulo** cuando tiene un ángulo mayor que $90^\circ$. En un triángulo obtusángulo, el pie de una altura puede caer en la **prolongación** de un lado, es decir, en la recta que contiene el lado, pero fuera del segmento. La fórmula sigue utilizando como altura la distancia perpendicular del vértice a la recta de la base.

En el dibujo, la base $AB$ mide $6$ y la altura $CH$ mide $4$, por lo que el área es $\dfrac{6\cdot4}{2}=12$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 2,4" linee="2,0 2,4" punti="0,0,pieno,A;6,0,pieno,B;2,4,pieno,C;2,0,pieno,H" xmin=-1 xmax=7 ymin=-1 ymax=5 titolo="La base $6$ y la altura $4$ dan un área de $12$"}
:::

:::esempio{titolo="Altura exterior en un triángulo obtusángulo"}

El triángulo $ABC$ tiene base $AB=6\,\mathrm{cm}$ y un ángulo obtuso en $A$. El pie $H$ de la altura trazada desde $C$ está en la prolongación de $AB$ más allá de $A$, con $HA=2\,\mathrm{cm}$ y $CH=3\,\mathrm{cm}$. El triángulo $HBC$ tiene base $HB=2+6=8\,\mathrm{cm}$ y el más pequeño, $HAC$, tiene base $2\,\mathrm{cm}$. Ambos tienen altura $3\,\mathrm{cm}$. El triángulo $ABC$ se obtiene quitando $HAC$ de $HBC$, por lo que su área es la diferencia entre las áreas de esos dos triángulos.

$$
\begin{aligned}
\mathcal A_{ABC}&=\frac{8\cdot3}{2}-\frac{2\cdot3}{2} \\[5pt]
&=12-3 \\[5pt]
&=\frac{6\cdot3}{2}=9\,\mathrm{cm}^2
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 -2,3" linee="-2,3 -2,0 0,0;-2,0.3 -1.7,0.3 -1.7,0" punti="0,0,pieno,A;6,0,pieno,B;-2,3,pieno,C;-2,0" etichette="-1,-0.27,2;3,-0.27,6;-2.35,1.35,3;-2.15,-0.37,H" xmin=-3 xmax=7 ymin=-1 ymax=4 titolo="La altura $CH$ cae en la prolongación de la base"}
:::

:::dimostrazione{titolo="Duplicar el triángulo mediante un giro"}
Se toma una segunda copia del triángulo $ABC$ y se gira $180^\circ$, es decir, media vuelta, alrededor del punto medio de $BC$. El punto medio está a igual distancia de $B$ y $C$, por lo que el giro lleva $B$ a $C$ y $C$ a $B$. El vértice $A$ pasa a un punto $D$ situado al otro lado de $BC$. Un giro de media vuelta transforma cada recta en una paralela o en la misma recta. El segmento $AB$ se transforma en el segmento $DC$, por lo que $AB$ y $CD$ son paralelos. Del mismo modo, $AC$ se transforma en $DB$, por lo que $AC$ y $BD$ son paralelos. La unión de las dos copias es, por tanto, un paralelogramo de base $AB$ y altura igual a la del triángulo. Las dos copias son congruentes, por lo que el área de cada una es la mitad del área del paralelogramo, es decir, $\dfrac{bh}{2}$.
:::

:::osservazione
El **punto medio** $M$ de $AB$ es el punto que divide $AB$ en dos partes iguales. Los triángulos $AMC$ y $MBC$ tienen bases iguales, $AM=MB$, y comparten la altura, es decir, la distancia de $C$ a la recta $AB$. Por eso tienen la misma área incluso cuando los lados $AC$ y $BC$ son distintos.

En general, si un punto $M$ divide la base en dos partes, la razón entre las áreas de los dos triángulos es igual a la razón entre las longitudes de esas partes, porque ambos tienen la misma altura. Por ejemplo, si $AM=1$, $MB=2$ y el área de $ABC$ es $30$, el triángulo $AMC$ tiene área $30\cdot\dfrac{1}{3}=10$ y el triángulo $MBC$ tiene área $30\cdot\dfrac{2}{3}=20$.
:::

:::esempio{titolo="Cálculo de una altura exterior a partir de un lado oblicuo"}
El pie $H$ de la altura trazada desde $C$ cae en la prolongación de $AB$ más allá de $B$. El triángulo $BHC$ es entonces rectángulo en $H$ y su hipotenusa es $BC$. Sean $AB=10$, $BH=4$ y $BC=5$. El **teorema de Pitágoras** establece que en un triángulo rectángulo el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos, por lo que
$$
CH=\sqrt{BC^2-BH^2}=\sqrt{5^2-4^2}=\sqrt{25-16}=\sqrt9=3.
$$
Por tanto, el área de $ABC$ es $\dfrac{10\cdot3}{2}=15$. El segmento $BH$ está en la recta de la base y sirve únicamente para hallar la perpendicular $CH$. Por diferencia se obtiene el mismo valor. El triángulo $AHC$ tiene base $10+4=14$ y área $\dfrac{14\cdot3}{2}=21$, el triángulo $BHC$ tiene área $\dfrac{4\cdot3}{2}=6$ y se cumple que $21-6=15$.
:::

:::esempio{titolo="Al cambiar de base también hay que cambiar de altura"}
Si $AB=12$ y la altura trazada desde $C$ mide $5$, el triángulo tiene área $\dfrac{12\cdot5}{2}=30$. También se puede tomar como base el lado $AC=10$. La altura correspondiente a $AC$ es la distancia de $B$ a la recta $AC$. El área sigue siendo $30$, por lo que de $\dfrac{10\cdot h}{2}=30$ se obtiene
$$
h=\frac{2\cdot30}{10}=6.
$$
El producto de la base por la altura vale $60$ en ambos casos, por lo que al acortarse la base aumenta la altura correspondiente. Cada altura está asociada a la recta que contiene su lado, porque es perpendicular a esa recta y parte del vértice opuesto.
:::

## Trapecios

:::teorema{#trapezio titolo="Suma de las bases"}
Un **trapecio** es un cuadrilátero con dos lados paralelos, llamados **bases**. La base mayor se representa por $B$ y la base menor por $b$. La altura $h$ es la distancia entre las rectas que contienen las dos bases. El área del trapecio es
$$
A=\frac{(B+b)h}{2}.
$$
Una **diagonal** es un segmento que une dos vértices no consecutivos. Al trazar una diagonal se obtienen dos triángulos con interiores disjuntos, uno de base $B$ y otro de base $b$. Ambos tienen altura $h$ porque el vértice opuesto a cada base está en la recta que contiene la otra base. Al sumar sus áreas se demuestra la fórmula.
$$
\frac{Bh}{2}+\frac{bh}{2}=\frac{(B+b)h}{2}.
$$
La fórmula equivale a multiplicar la longitud media de las bases, $\dfrac{B+b}{2}$, por la altura.

Para unas bases de $9$ y $5$ y una altura de $4$, el área es $\dfrac{(9+5)\cdot4}{2}=\dfrac{56}{2}=28$, como en el dibujo. Al multiplicar la fórmula por $2$ y dividir entre $B+b$ se obtiene la **fórmula inversa** para calcular la altura
$$
h=\frac{2A}{B+b}.
$$
Las bases son longitudes positivas, por lo que $B+b$ es distinto de cero y se puede efectuar la división.

::grafico{assi=0 uguale=1 poligoni="0,0 9,0 7,4 2,4" linee="2,0 2,4" xmin=-1 xmax=10 ymin=-1 ymax=5 titolo="Un trapecio de bases $9$ y $5$ y altura $4$ tiene área $28$"}
:::

:::esempio{titolo="Cómo hallar una base y comprobar cuál es"}
Un trapecio tiene área $52\,\mathrm{cm}^2$, altura $4\,\mathrm{cm}$ y base menor $10\,\mathrm{cm}$. Al multiplicar la fórmula del área por $2$ y dividir entre $h$ se obtiene la suma de las bases.
$$
B+b=\frac{2A}{h}=\frac{2\cdot52}{4}=26\,\mathrm{cm}.
$$
Por tanto, la otra base mide $26-10=16\,\mathrm{cm}$. Al sustituir los valores se obtiene $\dfrac{(16+10)\cdot4}{2}=52$, que es el área dada, y $16>10$ confirma que $10\,\mathrm{cm}$ es la base menor. Si el cálculo diera una medida positiva menor que $10$, los datos serían **incompatibles**, es decir, no podrían cumplirse todos a la vez. En ese caso, la base conocida sería la mayor, en contradicción con el dato «base menor», aunque al aplicar la fórmula con la altura se obtuviera el área indicada.
:::

## Rombos y diagonales

:::teorema{#rombo titolo="Diagonales perpendiculares"}
Un **rombo** es un cuadrilátero con los cuatro lados iguales. Sus diagonales son perpendiculares y se dividen mutuamente por la mitad, es decir, se cortan en ángulo recto en su punto medio común. Si las diagonales miden $D$ y $d$, sus mitades, llamadas **semidiagonales**, miden $\dfrac D2$ y $\dfrac d2$. Las diagonales dividen el rombo en cuatro triángulos rectángulos con catetos $\dfrac D2$ y $\dfrac d2$, por lo que la suma de las áreas es
$$
A=4\cdot\frac12\cdot\frac D2\cdot\frac d2=\frac{4Dd}{8}=\frac{Dd}{2}.
$$
Por tanto, el área del rombo es el **semiproducto** de las diagonales, es decir, la mitad de su producto. Para unas diagonales de $12$ y $16$, como en el dibujo, las semidiagonales miden $6$ y $8$ y el área es $\dfrac{12\cdot16}{2}=96$. El rombo también es un paralelogramo, por lo que sigue siendo válida la fórmula $A=bh$ si se conocen un lado y la altura correspondiente.

La fórmula del semiproducto de las diagonales es válida para los cuadriláteros de diagonales perpendiculares y no se aplica automáticamente a cualquier cuadrilátero. El cuadrado es un rombo con las diagonales iguales, de modo que un cuadrado de diagonal $d$ tiene área $\dfrac{d\cdot d}{2}=\dfrac{d^2}{2}$. Para $d=8$ el área es $\dfrac{64}{2}=32$.

::grafico{assi=0 uguale=1 poligoni="-8,0 0,6 8,0 0,-6" linee="-8,0 8,0;0,-6 0,6" xmin=-9 xmax=9 ymin=-7 ymax=7 titolo="Las diagonales $16$ y $12$ dividen el rombo en cuatro triángulos rectángulos"}
:::

:::dimostrazione{titolo="Por qué basta con que las diagonales sean perpendiculares"}
Un cuadrilátero es **convexo** cuando todo segmento que une dos de sus puntos está contenido en la figura. En un cuadrilátero convexo, las dos diagonales se cortan en un punto interior. Sea $ABCD$ un cuadrilátero convexo con diagonales perpendiculares $AC$ y $BD$ que se cortan en el punto $O$. La diagonal $AC$ es la base común de los triángulos $ABC$ y $ACD$. La diagonal $BD$ es perpendicular a $AC$, por lo que las alturas de los dos triángulos correspondientes a $AC$ son los segmentos $BO$ y $DO$, cuyo pie es el mismo punto $O$. Al sumar las dos áreas se obtiene
$$
\frac{AC\cdot BO}{2}+\frac{AC\cdot DO}{2}=\frac{AC\,(BO+DO)}{2}=\frac{AC\cdot BD}{2},
$$
porque $BO+DO=BD$. El razonamiento solo utiliza la perpendicularidad, por lo que no es necesario que $O$ divida las diagonales por la mitad. En el dibujo, $AC=6$ y $BD=4$, y el área es $\dfrac{6\cdot4}{2}=12$ aunque $O$ no sea el punto medio de ninguna de las dos diagonales.

::grafico{assi=0 uguale=1 xmin=-4.8 xmax=2.8 ymin=-1.7 ymax=3.8 poligoni="-4,0 0,3 2,0 0,-1" linee="-4,0 0,3 2,0 0,-1 -4,0;0,0.22 0.22,0.22 0.22,0" segmenti="-4,0,2,0;0,-1,0,3" etichette="-4.28,0.28,A;0,3.27,B;2.29,0.27,C;0,-1.3,D;0.34,-0.34,O" titolo="Las diagonales permiten hallar el área aunque O no sea un punto medio"}
:::

:::attenzione{titolo="Dos diagonales congruentes pueden ser oblicuas"}
Un rectángulo de $4\times2$ tiene dos diagonales congruentes, ambas de longitud $\sqrt{4^2+2^2}=\sqrt{20}$ por el teorema de Pitágoras. La mitad de su producto es $\dfrac{\sqrt{20}\cdot\sqrt{20}}{2}=\dfrac{20}{2}=10$, mientras que el área es $4\cdot2=8$. Las diagonales de este rectángulo no son perpendiculares, por lo que no se aplica la fórmula del semiproducto. La congruencia de las diagonales por sí sola no proporciona las alturas utilizadas en la demostración anterior.
:::

## Polígonos regulares

:::teorema{#regolari titolo="Perímetro y apotema"}
Un **polígono regular** tiene todos los lados iguales y todos los ángulos iguales, como el triángulo equilátero, el cuadrado y el hexágono regular. Su **centro** es el punto que equidista de todos los vértices y también de todos los lados. La **apotema** $a$ es la distancia del centro a un lado, es decir, la longitud del segmento perpendicular que va del centro al punto medio del lado.

Al unir el centro con los vértices, el polígono queda dividido en triángulos cuyas bases son los lados y cuya altura común es la apotema $a$. Al sumar las áreas y representar el perímetro por $P$, se obtiene
$$
A=\frac{Pa}{2}.
$$
Un hexágono regular de lado $6$ tiene perímetro $6\cdot6=36$ y apotema $3\sqrt3$, que es la altura de un triángulo equilátero de lado $6$. Por el teorema de Pitágoras, esa altura vale $\sqrt{6^2-3^2}=\sqrt{27}=3\sqrt3$. El área del hexágono es $\dfrac{36\cdot3\sqrt3}{2}=54\sqrt3$. En un cuadrado de lado $l$, la apotema es $\dfrac l2$ y el perímetro es $4l$, por lo que la fórmula da $\dfrac{4l}{2}\cdot\dfrac l2=l^2$.

Un polígono está **circunscrito** a una circunferencia cuando todos sus lados son **tangentes** a ella, es decir, cuando cada uno la toca en un solo punto. Se dice entonces que la circunferencia está **inscrita** en el polígono. La misma expresión $A=\dfrac{Pa}{2}$ es válida para un polígono convexo circunscrito a una circunferencia, con $a$ igual al radio, porque la distancia del centro a cada uno de los lados es el radio de la circunferencia inscrita.
:::

:::esempio{titolo="Cálculo de la apotema mediante una construcción geométrica"}

Al unir el centro $O$ con los vértices de un hexágono regular de lado $4$ se obtienen seis triángulos. Cada uno tiene dos lados iguales que van del centro a dos vértices, y el ángulo que forman mide $\dfrac{360^\circ}{6}=60^\circ$. Los otros dos ángulos son iguales porque se oponen a los dos lados iguales y juntos miden $180^\circ-60^\circ=120^\circ$. Por tanto, cada uno mide $60^\circ$ y los seis triángulos son equiláteros. La apotema es la altura de uno de estos triángulos. En el de vértices $O$, $A$ y $B$, el pie $H$ de la altura divide $AB$ por la mitad. En el triángulo rectángulo $OHA$, el cateto $AH$ mide $2$ y la hipotenusa $OA$ mide $4$.

$$
\begin{aligned}
a&=\sqrt{4^2-2^2}=\sqrt{12}=2\sqrt3 \\[5pt]
\mathcal A&=\frac{(6\cdot4)\,2\sqrt3}{2}=\frac{48\sqrt3}{2}=24\sqrt3
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="4,0 2,3.464102 -2,3.464102 -4,0 -2,-3.464102 2,-3.464102" linee="-4,0 4,0;2,3.464102 -2,-3.464102;-2,3.464102 2,-3.464102;0,0 3,1.732051" punti="0,0;4,0,pieno,A;2,3.464102,pieno,B;3,1.732051,pieno,H" etichette="-0.55,0.3,O" xmin=-5 xmax=5 ymin=-4.3 ymax=4.3 titolo="La apotema $OH$ es la altura del triángulo equilátero $OAB$"}
:::

:::dimostrazione{titolo="Cuándo basta una sola altura para calcular el área total"}
Las bases de los triángulos con vértice en el centro son los lados del polígono, de longitudes $l_1,l_2,\dots,l_n$, donde $n$ es el número de lados. Si todos los triángulos tienen la misma altura $a$, la suma de las áreas es
$$
\frac{l_1a}{2}+\frac{l_2a}{2}+\dots+\frac{l_na}{2}=\frac{a\,(l_1+l_2+\dots+l_n)}{2}=\frac{aP}{2},
$$
porque la suma de las longitudes de los lados es el perímetro $P$. En un polígono regular, la apotema tiene la misma longitud para todos los lados, por lo que basta con que el polígono sea regular. Si todos los lados son tangentes a una misma circunferencia, también se tiene una altura común, igual al radio, aunque los lados sean distintos. En cambio, en un polígono convexo cualquiera, las distancias de un punto interior a los distintos lados pueden ser diferentes. En ese caso, cada triángulo tiene su propia altura y las áreas de los triángulos se calculan por separado y después se suman.
:::

## Problemas inversos y figuras compuestas

:::osservazione{#problemi titolo="Incógnitas y unidades"}
En un **problema inverso** se conoce el área y se busca una de las medidas que se utilizan para calcularla. Para ello se despeja la medida que falta en la fórmula del área. A partir de $A=\dfrac{bh}{2}$, al multiplicar los dos **miembros** (las expresiones situadas a la izquierda y a la derecha del signo igual) por $2$ se obtiene $2A=bh$. Al dividir entre $b$ se obtiene $h=\dfrac{2A}{b}$. Si $A=42\,\mathrm{cm}^2$ y $b=12\,\mathrm{cm}$, resulta $h=\dfrac{2\cdot42}{12}=\dfrac{84}{12}=7\,\mathrm{cm}$.

Cuando dos longitudes dependen de la misma incógnita, el área puede conducir a una **ecuación de segundo grado**, es decir, una ecuación polinómica en la que la mayor potencia de la incógnita, tras reducir los términos semejantes, es la segunda. Para un rectángulo de lados $x$ y $x+3$ y área $40$ se resuelve $x(x+3)=40$. La solución positiva es $5$.

Una **figura compuesta** está formada por varias figuras sencillas, como rectángulos y triángulos. En una figura compuesta se identifican primero las partes cuyas áreas hay que sumar o restar. Antes de calcular las áreas se expresan las medidas de longitud en la misma unidad.
:::

:::esempio{titolo="De la solución algebraica a la medida"}
Para el rectángulo de área $40$ se desarrolla el producto y se pasan todos los términos al primer miembro.
$$
x(x+3)=40\quad\Longrightarrow\quad x^2+3x-40=0.
$$
Los dos números cuyo producto es $-40$ y cuya suma es $3$ son $8$ y $-5$, por lo que la ecuación se convierte en $(x-5)(x+8)=0$. Un producto vale cero cuando uno de sus factores vale cero, así que las soluciones algebraicas son $5$ y $-8$. Como una longitud es positiva, solo la primera representa una longitud y los lados miden $5$ y $5+3=8$. Su producto $5\cdot8=40$ permite comprobar el área y su diferencia $8-5=3$ confirma el dato inicial. El mismo planteamiento permite descartar cualquier valor que haga que una de las dimensiones sea nula o negativa.
:::

:::esempio{titolo="Expresar las longitudes en la misma unidad"}
Una placa rectangular mide $120\,\mathrm{cm}$ por $0{,}8\,\mathrm m$. Las dos longitudes están expresadas en unidades distintas, por lo que primero se convierten a la misma unidad.

- En metros, $120\,\mathrm{cm}=1{,}2\,\mathrm m$ y el área es $1{,}2\cdot0{,}8=0{,}96\,\mathrm{m}^2$.
- En centímetros, $0{,}8\,\mathrm m=80\,\mathrm{cm}$ y el área es $120\cdot80=9600\,\mathrm{cm}^2$.

Las dos expresiones son equivalentes, porque al dividir $9600$ entre $100^2=10000$ se obtiene $0{,}96$. El producto $120\cdot0{,}8=96$ de los números escritos sin convertir las unidades no da directamente un valor en metros cuadrados ni en centímetros cuadrados.
:::

| Datos disponibles | Cálculo | Condición que se debe comprobar |
|---|---|---|
| Base y área del triángulo | $h=\dfrac{2A}{b}$ | Altura perpendicular a la recta de la base |
| Área y diagonal del rombo | $d=\dfrac{2A}{D}$ | Diagonales perpendiculares |
| Área, altura y una base del trapecio | $B=\dfrac{2A}{h}-b$ | Longitud positiva y orden de las bases |
| Área y perímetro de un polígono regular | $a=\dfrac{2A}{P}$ | Altura común a todos los triángulos |
