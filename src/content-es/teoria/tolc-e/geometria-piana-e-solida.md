---
titolo: "Geometría plana y del espacio"
sommario: "Ángulos, triángulos, teorema de Pitágoras, semejanza, polígonos, circunferencia y círculo, perímetros y áreas, superficies y volúmenes de sólidos."
---

## Segmentos y ángulos

:::definizione{#segmenti-e-angoli titolo="Segmentos, ángulos y sus medidas"}
Un **segmento** es la parte de una recta comprendida entre dos puntos llamados extremos. El segmento de extremos $A$ y $B$ se denota por $AB$. La misma expresión indica su longitud. El **punto medio** divide el segmento en dos partes iguales.

Un **ángulo** es la región del plano comprendida entre dos semirrectas que parten de un mismo punto, el **vértice**. El ángulo de vértice $O$ cuyos lados pasan por $A$ y $B$ se denota por $A\widehat{O}B$. Su amplitud se mide en **grados**, representados por el símbolo $^\circ$. Una vuelta completa alrededor del vértice mide $360^\circ$.

| Ángulo | Amplitud |
|---|---|
| completo | $360^\circ$ |
| llano | $180^\circ$ |
| recto | $90^\circ$ |
| agudo | mayor que cero y menor que $90^\circ$ |
| obtuso | entre $90^\circ$ y $180^\circ$ |

Dos rectas que forman un ángulo recto son **perpendiculares**. Dos ángulos son **complementarios** si sus medidas suman $90^\circ$ y **suplementarios** si suman $180^\circ$. El complemento de un ángulo de $28^\circ$ mide $90^\circ - 28^\circ = 62^\circ$ y su suplemento mide $180^\circ - 28^\circ = 152^\circ$.

En un diagrama de sectores, la vuelta completa representa el total. Por tanto, una categoría que representa el $25\%$ del total ocupa un sector de ángulo $0{,}25 \cdot 360^\circ = 90^\circ$.
:::

:::teorema{#angoli-tra-rette titolo="Ángulos opuestos por el vértice y rectas paralelas"}
Dos rectas que se cortan en un punto forman cuatro ángulos. Dos de ellos, situados uno frente al otro, se llaman **opuestos por el vértice** y tienen la misma amplitud porque son suplementarios del mismo ángulo.

Dos rectas de un plano son **paralelas** si no tienen puntos en común. Una recta que corta a ambas se llama **transversal** y forma con ellas ocho ángulos. Como las paralelas tienen la misma dirección, forman ángulos iguales con la transversal.

- Los ángulos **correspondientes** ocupan la misma posición respecto de las dos rectas paralelas y son iguales.
- Los ángulos **alternos internos** se sitúan entre las paralelas y en lados opuestos de la transversal y son iguales.
- Los ángulos **colaterales internos** se sitúan entre las paralelas y al mismo lado de la transversal y son suplementarios.

Si uno de los ocho ángulos mide $58^\circ$, los cuatro ángulos agudos miden $58^\circ$ y los cuatro ángulos obtusos miden $180^\circ - 58^\circ = 122^\circ$.
:::

::grafico{assi=0 uguale=1 linee="-3,0 4.4,0;-3,2 4.4,2;-0.79,-1.27 2.07,3.31;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.43 0.37,0.47 0.32,0.51;1.85,2 1.85,2.07 1.83,2.13 1.82,2.2 1.79,2.26 1.76,2.32 1.72,2.37 1.67,2.43 1.62,2.47 1.57,2.51;0.65,2 0.65,1.93 0.66,1.87 0.68,1.8 0.71,1.74 0.74,1.68 0.78,1.63 0.83,1.57 0.88,1.53 0.93,1.49;1.01,1.62 1.05,1.6 1.1,1.58 1.14,1.56 1.19,1.55 1.24,1.55 1.29,1.55 1.33,1.56 1.38,1.57 1.42,1.59 1.47,1.61 1.51,1.63 1.55,1.66 1.58,1.69 1.61,1.73 1.64,1.77 1.66,1.81 1.68,1.86 1.69,1.9 1.7,1.95 1.7,2" etichette="0.72,0.22,58°;1.97,2.22,58°;-0.2,1.55,58°;1.7,1.35,122°;4.55,-0.1,r;4.55,1.9,s;2.22,3.31,t" xmin=-3.4 xmax=5.2 ymin=-1.6 ymax=3.7 legenda=0 titolo="Dos rectas paralelas $r$ y $s$ cortadas por una transversal $t$. Los cuatro ángulos agudos miden $58^\circ$ y los cuatro obtusos miden $122^\circ$"}

## Triángulos

:::definizione{#classificazione-triangoli titolo="Clasificación de los triángulos"}
Un **triángulo** es una figura plana delimitada por tres segmentos, sus **lados**, que unen por parejas tres puntos no alineados, sus vértices. Según las longitudes de sus lados, un triángulo puede ser

- **equilátero** si sus tres lados tienen la misma longitud.
- **isósceles** si tiene dos lados iguales. El tercer lado se llama **base** y los dos ángulos adyacentes a él, llamados ángulos de la base, son iguales.
- **escaleno** si sus tres lados tienen longitudes distintas.

Según sus ángulos, un triángulo es **acutángulo** si tiene tres ángulos agudos, **rectángulo** si tiene un ángulo recto y **obtusángulo** si tiene un ángulo obtuso.

La **altura** relativa a un lado es el segmento perpendicular trazado desde el vértice opuesto hasta ese lado o su prolongación. En un triángulo isósceles, la altura relativa a la base pasa por su punto medio y divide el triángulo en dos triángulos rectángulos congruentes.

En todo triángulo, la longitud de cada lado es menor que la suma de las otras dos. Tres segmentos de longitudes $3$, $4$ y $9$ no pueden formar un triángulo porque $9 > 3 + 4$.
:::

:::teorema{#somma-angoli-triangolo titolo="Suma de los ángulos interiores de un triángulo"}
Los ángulos interiores de todo triángulo suman $180^\circ$. Si denotamos sus medidas con las letras griegas $\alpha$, $\beta$ y $\gamma$ (alfa, beta y gamma), se cumple
$$
\alpha + \beta + \gamma = 180^\circ.
$$
Para demostrarlo, se traza por un vértice la paralela al lado opuesto. En ese vértice aparecen tres ángulos que forman un ángulo llano. Uno es el ángulo interior del triángulo y los otros dos son iguales a los dos ángulos interiores restantes por ser alternos internos.

Si se conocen dos ángulos, el tercero se obtiene por diferencia. Si $\alpha = 52^\circ$ y $\beta = 71^\circ$, entonces $\gamma = 180^\circ - 52^\circ - 71^\circ = 57^\circ$. De la suma de los ángulos interiores se deducen las tres propiedades siguientes.

- En un triángulo equilátero, los tres ángulos son iguales, por lo que cada uno mide $60^\circ$.
- En un triángulo rectángulo, los dos ángulos agudos son complementarios.
- El ángulo exterior de un triángulo está formado por un lado y la prolongación del otro lado que parte del mismo vértice. Es suplementario del ángulo interior y, por tanto, equivale a la suma de los dos ángulos interiores no adyacentes. En el ejemplo, el ángulo exterior correspondiente a $\gamma$ mide $180^\circ - 57^\circ = 123^\circ$, es decir, $52^\circ + 71^\circ$.
:::

:::teorema{#criteri-di-congruenza titolo="Criterios de congruencia"}
Dos triángulos son **congruentes** si se pueden superponer punto por punto. Sus lados y sus ángulos correspondientes son iguales. Para demostrar la congruencia basta con comprobar la igualdad de los elementos correspondientes en uno de estos tres casos.

- Dos lados y el ángulo comprendido entre ellos (primer criterio).
- Un lado y los dos ángulos adyacentes a él (segundo criterio).
- Los tres lados (tercer criterio).

Una diagonal de un rectángulo une dos vértices opuestos y lo divide en dos triángulos cuyos lados correspondientes tienen la misma longitud. Son congruentes por el tercer criterio y el área de cada uno es la mitad del área del rectángulo.
:::

:::teorema{#teorema-di-pitagora titolo="Teorema de Pitágoras"}
En un triángulo rectángulo, los lados que forman el ángulo recto son los **catetos** y el lado opuesto al ángulo recto es la **hipotenusa**, el lado más largo. Si $a$ y $b$ son las longitudes de los catetos y $c$ es la longitud de la hipotenusa, se cumple
$$
a^2 + b^2 = c^2.
$$
Esta relación permite calcular la longitud de un lado cuando se conocen las otras dos.

- Si los catetos miden $6$ y $8$, se obtiene $c^2 = 36 + 64 = 100$ y, por tanto, $c = \sqrt{100} = 10$.
- Si la hipotenusa mide $26$ y un cateto mide $10$, se obtiene $b^2 = 26^2 - 10^2 = 676 - 100 = 576$ y, por tanto, $b = 24$.

También es cierto el recíproco del teorema. Si los lados de un triángulo cumplen $a^2 + b^2 = c^2$, el triángulo es rectángulo y el ángulo recto se opone al lado $c$. Un triángulo de lados $20$, $21$ y $29$ es rectángulo porque $400 + 441 = 841 = 29^2$.

Tres números enteros positivos que satisfacen esa relación forman una terna pitagórica. Las más frecuentes son $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ y $(7, 24, 25)$. Al multiplicar los tres números por un mismo entero positivo se obtiene otra terna. Por ejemplo, de $(3, 4, 5)$ se obtienen $(6, 8, 10)$ y $(9, 12, 15)$.
:::

:::teorema{#triangoli-notevoli titolo="Triángulos rectángulos con ángulos agudos de 45° o de 30° y 60°"}
Una diagonal divide un cuadrado de lado $l$ en dos triángulos rectángulos isósceles cuyos ángulos agudos miden $45^\circ$. Por el teorema de Pitágoras, la diagonal $d$ cumple $d^2 = l^2 + l^2 = 2l^2$, de donde
$$
d = l\sqrt{2}.
$$
Una altura divide un triángulo equilátero de lado $l$ en dos triángulos rectángulos cuyos ángulos agudos miden $30^\circ$ y $60^\circ$. En cada uno, la hipotenusa mide $l$ y el cateto opuesto al ángulo de $30^\circ$ mide $\dfrac{l}{2}$. La altura $h$ cumple $h^2 = l^2 - \left(\dfrac{l}{2}\right)^2 = \dfrac{3}{4}\,l^2$, de donde
$$
h = \frac{l\sqrt{3}}{2}.
$$
En un triángulo rectángulo con ángulos de $30^\circ$ y $60^\circ$ el cateto menor es, por tanto, la mitad de la hipotenusa, y el cateto mayor es el cateto menor multiplicado por $\sqrt{3}$. Con hipotenusa $10$ los catetos miden $5$ y $5\sqrt{3}$. Un cuadrado de lado $7$ tiene diagonal $7\sqrt{2}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 2.6,2.6;5,0 7,0 7,3.46" linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;0,0 2.6,2.6;5,0 9,0 7,3.46 5,0;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.42;5.6,0 5.6,0.06 5.59,0.12 5.57,0.19 5.55,0.24 5.52,0.3 5.49,0.35 5.45,0.4 5.4,0.45 5.35,0.49 5.3,0.52;6.62,2.81 6.68,2.78 6.74,2.76 6.81,2.74 6.87,2.73 6.93,2.72 7,2.71;2.35,0 2.35,0.25 2.6,0.25;6.75,0 6.75,0.25 7,0.25" segmenti="7,0,7,3.46" etichette="1.2,-0.45,1;2.75,1.2,1;0.55,1.4,√2;0.75,0.16,45°;5.9,-0.45,1;5.45,1.83,2;7.15,1.53,√3;5.72,0.2,60°;6.38,2.26,30°" xmin=-0.7 xmax=9.8 ymin=-0.8 ymax=4.1 legenda=0 titolo="A la izquierda, un cuadrado de lado $1$ cuya diagonal mide $\sqrt{2}$. A la derecha, la altura de un triángulo equilátero de lado $2$ lo divide en dos triángulos rectángulos con catetos de longitudes $1$ y $\sqrt{3}$"}

## Semejanza y teorema de Tales

:::definizione{#triangoli-simili titolo="Triángulos semejantes"}
Dos triángulos son **semejantes** cuando sus ángulos correspondientes son iguales. Los lados opuestos a ángulos iguales se llaman homólogos. En dos triángulos semejantes, el cociente entre las longitudes de dos lados homólogos es el mismo para los tres pares de lados y se llama **razón de semejanza**, que se denota por $k$.

Recíprocamente, dos triángulos son semejantes si sus lados correspondientes son proporcionales. Los triángulos de lados $2$, $3$ y $4$ y de lados $5$, $7{,}5$ y $10$ son semejantes porque las tres razones coinciden.
$$
\frac{5}{2} = \frac{7{,}5}{3} = \frac{10}{4} = 2{,}5.
$$
Como los ángulos de un triángulo suman $180^\circ$, basta con que coincidan dos pares de ángulos correspondientes para que también coincida el tercero. Por tanto, los triángulos son semejantes. Este criterio permite calcular longitudes difíciles de medir. En un mismo instante, los rayos del sol forman el mismo ángulo con el suelo. Un poste vertical y un edificio forman con sus sombras dos triángulos rectángulos semejantes. Si un poste de $3\,\mathrm{m}$ proyecta una sombra de $2\,\mathrm{m}$ y la sombra del edificio mide $14\,\mathrm{m}$, la altura $x$ del edificio cumple $x : 14 = 3 : 2$, de donde $x = \dfrac{3 \cdot 14}{2} = 21\,\mathrm{m}$.
:::

:::teorema{#teorema-di-talete titolo="Teorema de Tales"}
Tres o más rectas paralelas determinan segmentos proporcionales sobre dos transversales. La razón entre dos segmentos de una transversal es igual a la razón entre los segmentos correspondientes de la otra. Si las paralelas cortan la primera transversal en $A$, $B$, $C$ y la segunda en $A'$, $B'$, $C'$, se cumple
$$
\frac{AB}{BC} = \frac{A'B'}{B'C'}.
$$
Con $AB = 2$, $BC = 3$ y $A'B' = 4$ se obtiene $\dfrac{2}{3} = \dfrac{4}{B'C'}$, por lo tanto $B'C' = 6$.

En el triángulo $ABC$, una recta paralela a $BC$ corta el lado $AB$ en $D$ y el lado $AC$ en $E$. Los triángulos $ADE$ y $ABC$ tienen los mismos ángulos porque comparten un ángulo y los de $D$ y $B$ son correspondientes. Por tanto, son semejantes y se cumple
$$
\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}.
$$
Con $AD = 2$, $AB = 8$ y $BC = 12$ se obtiene $DE = \dfrac{2}{8} \cdot 12 = 3$.
:::

::grafico{assi=0 uguale=1 linee="-1.2,0 13,0;-1.2,2.94 13,2.94;-1.2,4.9 13,4.9;-0.13,-0.64 1.11,5.54;12.73,-0.34 2.79,5.24" punti="0.98,4.9,pieno;0.59,2.94,pieno;0,0,pieno;3.4,4.9,pieno;6.89,2.94,pieno;12.12,0,pieno" etichette="0.43,5.15,A;-0.01,3.19,B;-0.6,0.25,C;3.7,5.15,A′;7.19,3.19,B′;12.42,0.25,C′;0.98,3.82,2;0.49,1.37,3;5.39,3.97,4;9.75,1.52,6" xmin=-1.6 xmax=13.6 ymin=-1 ymax=5.9 legenda=0 titolo="Tres rectas paralelas cortadas por dos transversales. Los segmentos $AB = 2$ y $BC = 3$ son proporcionales a los correspondientes $A'B' = 4$ y $B'C' = 6$"}

:::attenzione
En la semejanza entre $ADE$ y $ABC$, al lado $AD$ le corresponde el lado completo $AB$. Si $AD = 2$ y $DB = 6$, la razón de semejanza es $\dfrac{DE}{BC} = \dfrac{2}{8}$. En cambio, la razón $\dfrac{2}{6}$ es igual a $\dfrac{AE}{EC}$ por el teorema de Tales.
:::

## Cuadriláteros y polígonos regulares

:::definizione{#quadrilateri titolo="Cuadriláteros"}
Un polígono es una figura plana delimitada por una línea poligonal cerrada cuyos segmentos son los lados. Una **diagonal** une dos vértices no consecutivos. Un **cuadrilátero** es un polígono de cuatro lados.

| Cuadrilátero | Definición | Propiedades |
|---|---|---|
| Trapecio | Dos lados paralelos llamados bases | La altura es la distancia entre las bases |
| Paralelogramo | Lados opuestos paralelos | Lados opuestos iguales, ángulos opuestos iguales y diagonales que se cortan en su punto medio |
| Rectángulo | Cuatro ángulos rectos | Diagonales iguales |
| Rombo | Cuatro lados iguales | Diagonales perpendiculares |
| Cuadrado | Cuatro ángulos rectos y cuatro lados iguales | Diagonales iguales y perpendiculares |

El rectángulo, el rombo y el cuadrado son paralelogramos y tienen todas sus propiedades. En un paralelogramo, dos ángulos con un lado común son colaterales internos respecto de dos lados paralelos y, por tanto, suplementarios. Si un ángulo mide $70^\circ$, los otros tres miden $110^\circ$, $70^\circ$ y $110^\circ$.

Las diagonales de un rombo lo dividen en cuatro triángulos rectángulos congruentes. Sus catetos miden la mitad de cada diagonal y su hipotenusa es un lado del rombo. Si las diagonales miden $6$ y $8$, el lado mide $\sqrt{3^2 + 4^2} = 5$.
:::

:::teorema{#somma-angoli-poligono titolo="Suma de los ángulos interiores de un polígono"}
Un polígono es **convexo** si todos sus ángulos internos son inferiores a $180^\circ$. La suma de los ángulos interiores de un polígono convexo con $n$ lados es
$$
(n - 2) \cdot 180^\circ.
$$
Las diagonales trazadas desde un vértice dividen el polígono en $n - 2$ triángulos. Los ángulos de cada triángulo suman $180^\circ$. En un cuadrilátero la suma es $2 \cdot 180^\circ = 360^\circ$ y en un hexágono es $4 \cdot 180^\circ = 720^\circ$.

Un **polígono regular** tiene todos los lados iguales y todos los ángulos iguales, por lo que cada ángulo interior se obtiene dividiendo la suma por $n$. En un hexágono regular cada ángulo mide $\dfrac{720^\circ}{6} = 120^\circ$.

En todo polígono convexo, la suma de los ángulos exteriores, uno por vértice, es $360^\circ$. Si el polígono es regular, cada ángulo exterior mide $\dfrac{360^\circ}{n}$. Esta relación permite hallar el número de lados. Por ejemplo, un polígono regular cuyos ángulos exteriores miden $40^\circ$ tiene $\dfrac{360}{40} = 9$ lados.
:::

::grafico{assi=0 uguale=1 poligoni="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2" linee="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2 0,2.4" segmenti="0,2.4,-2.08,-1.2;0,2.4,0,-2.4;0,2.4,2.08,-1.2" etichette="-1.6,0.75,1;-0.75,-0.55,2;0.55,-0.55,3;1.4,0.75,4" xmin=-4.4 xmax=4.4 ymin=-2.8 ymax=2.9 legenda=0 titolo="Las diagonales trazadas desde un vértice dividen el hexágono en $6 - 2 = 4$ triángulos, por lo que la suma de los ángulos interiores es $4 \cdot 180^\circ = 720^\circ$"}

## Perímetros y áreas

:::teorema{#aree-poligoni titolo="Perímetro y área de los polígonos"}
El **perímetro** de un polígono es la suma de las longitudes de sus lados. El **área** mide la extensión de una superficie. Un cuadrado de lado $1\,\mathrm{cm}$ tiene un área de $1\,\mathrm{cm}^2$, que se lee «un centímetro cuadrado».

| Figura | Área | Ejemplo |
|---|---|---|
| Rectángulo de base $b$ y altura $h$ | $b \cdot h$ | $7 \cdot 4 = 28$ |
| Cuadrado de lado $l$ | $l^2$ | $5^2 = 25$ |
| Paralelogramo de base $b$ y altura $h$ | $b \cdot h$ | $8 \cdot 5 = 40$ |
| Triángulo de base $b$ y altura $h$ | $\dfrac{b \cdot h}{2}$ | $\dfrac{10 \cdot 6}{2} = 30$ |
| Rombo de diagonales $d_1$ y $d_2$ | $\dfrac{d_1 \cdot d_2}{2}$ | $\dfrac{8 \cdot 6}{2} = 24$ |
| Trapecio de bases $B$ y $b$ y altura $h$ | $\dfrac{(B + b) \cdot h}{2}$ | $\dfrac{(9 + 5) \cdot 4}{2} = 28$ |

En todas las fórmulas, la altura es perpendicular a la base. El paralelogramo tiene la misma área que el rectángulo de igual base y altura, pues el triángulo que sobresale por un lado es congruente con el que falta por el otro. Una diagonal divide el paralelogramo en dos triángulos congruentes. Por tanto, el área de un triángulo es la mitad del producto de la base por la altura. En un triángulo rectángulo los catetos actúan como base y altura, así que el área es la mitad de su producto.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.2,2.5 1.2,2.5;7,0 12.2,0 10.6,2.5 8,2.5" linee="0,0 4,0 5.2,2.5 1.2,2.5 0,0;7,0 12.2,0 10.6,2.5 8,2.5 7,0;1.2,0.25 1.45,0.25 1.45,0;8,0.25 8.25,0.25 8.25,0" segmenti="1.2,2.5,1.2,0;8,2.5,8,0" etichette="2.4,-0.5,b;1.35,1.15,h;9.5,-0.5,B;9.2,2.7,b;8.15,1.15,h" xmin=-0.6 xmax=12.8 ymin=-0.9 ymax=3.3 legenda=0 titolo="A la izquierda, un paralelogramo de base $b$, altura $h$ y área $b \cdot h$. A la derecha, un trapecio de bases $B$ y $b$, altura $h$ y área $\dfrac{(B + b) \cdot h}{2}$"}

:::esempio{titolo="Área del triángulo equilátero y del hexágono regular"}
Un triángulo equilátero de lado $l$ tiene altura $\dfrac{l\sqrt{3}}{2}$, por lo que su área es
$$
\frac{1}{2} \cdot l \cdot \frac{l\sqrt{3}}{2} = \frac{l^2\sqrt{3}}{4}.
$$
Para $l = 4$ el área es $4\sqrt{3}$. Un hexágono regular se descompone en seis triángulos equiláteros cuyo lado coincide con el del hexágono. Por tanto, un hexágono regular de lado $4$ tiene área $6 \cdot 4\sqrt{3} = 24\sqrt{3}$.
:::

## Circunferencia y círculo

:::definizione{#circonferenza-e-cerchio titolo="Circunferencia y círculo"}
La **circunferencia** de centro $O$ y radio $r$ es el conjunto de los puntos del plano que están a distancia $r$ de $O$. El **círculo** es la región delimitada por la circunferencia. Una **cuerda** es un segmento con ambos extremos en la circunferencia. Una cuerda que pasa por el centro es un **diámetro** y mide $2r$. Un **arco** es la parte de la circunferencia comprendida entre dos de sus puntos.

El cociente entre la longitud de una circunferencia y su diámetro es constante. Este número se denota con la letra griega $\pi$ (pi) y es irracional. Su desarrollo decimal empieza por $\pi = 3{,}14159\dots$. En los cálculos se utiliza la aproximación $\pi \approx 3{,}14$, donde $\approx$ se lee «aproximadamente igual a». La longitud $C$ de la circunferencia y el área $A$ del círculo son
$$
C = 2\pi r, \qquad A = \pi r^2.
$$
Para $r = 4\,\mathrm{cm}$ se obtienen $C = 8\pi \approx 25{,}12\,\mathrm{cm}$ y $A = 16\pi \approx 50{,}24\,\mathrm{cm}^2$.

La región comprendida entre dos circunferencias concéntricas de radios $R > r$ se llama **corona circular**. Su área es la diferencia entre las áreas de los dos círculos. Para $R = 5$ y $r = 3$ se obtiene $25\pi - 9\pi = 16\pi$.
:::

:::teorema{#arco-e-settore titolo="Longitud de un arco y área de un sector"}
Un **ángulo central** tiene su vértice en el centro de la circunferencia. El **sector circular** es la parte del círculo entre los dos radios que forman el ángulo. La longitud del arco y el área del sector son directamente proporcionales a la amplitud $\alpha$ del ángulo central. Al ángulo completo le corresponden toda la circunferencia y todo el círculo. Por tanto,
$$
\text{arco} = \frac{\alpha}{360^\circ} \cdot 2\pi r, \qquad \text{sector} = \frac{\alpha}{360^\circ} \cdot \pi r^2.
$$
Con $r = 6$ y $\alpha = 60^\circ$ la fracción es $\dfrac{60}{360} = \dfrac{1}{6}$. La longitud del arco es $\dfrac{1}{6} \cdot 12\pi = 2\pi$ y el área del sector es $\dfrac{1}{6} \cdot 36\pi = 6\pi$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 5.98,0.52 5.91,1.04 5.8,1.55 5.64,2.05 5.44,2.54 5.2,3 4.91,3.44 4.6,3.86 4.24,4.24 3.86,4.6 3.44,4.91 3,5.2" linee="6,0 5.99,0.42 5.94,0.84 5.87,1.25 5.77,1.65 5.64,2.05 5.48,2.44 5.3,2.82 5.09,3.18 4.85,3.53 4.6,3.86 4.32,4.17 4.01,4.46 3.69,4.73 3.36,4.97 3,5.2 2.63,5.39 2.25,5.56 1.85,5.71 1.45,5.82 1.04,5.91 0.63,5.97 0.21,6 -0.21,6 -0.63,5.97 -1.04,5.91 -1.45,5.82 -1.85,5.71 -2.25,5.56 -2.63,5.39 -3,5.2 -3.36,4.97 -3.69,4.73 -4.01,4.46 -4.32,4.17 -4.6,3.86 -4.85,3.53 -5.09,3.18 -5.3,2.82 -5.48,2.44 -5.64,2.05 -5.77,1.65 -5.87,1.25 -5.94,0.84 -5.99,0.42 -6,0 -5.99,-0.42 -5.94,-0.84 -5.87,-1.25 -5.77,-1.65 -5.64,-2.05 -5.48,-2.44 -5.3,-2.82 -5.09,-3.18 -4.85,-3.53 -4.6,-3.86 -4.32,-4.17 -4.01,-4.46 -3.69,-4.73 -3.36,-4.97 -3,-5.2 -2.63,-5.39 -2.25,-5.56 -1.85,-5.71 -1.45,-5.82 -1.04,-5.91 -0.63,-5.97 -0.21,-6 0.21,-6 0.63,-5.97 1.04,-5.91 1.45,-5.82 1.85,-5.71 2.25,-5.56 2.63,-5.39 3,-5.2 3.36,-4.97 3.69,-4.73 4.01,-4.46 4.32,-4.17 4.6,-3.86 4.85,-3.53 5.09,-3.18 5.3,-2.82 5.48,-2.44 5.64,-2.05 5.77,-1.65 5.87,-1.25 5.94,-0.84 5.99,-0.42 6,0;0,0 6,0;0,0 3,5.2;1.3,0 1.29,0.14 1.27,0.27 1.24,0.4 1.19,0.53 1.13,0.65 1.05,0.76 0.97,0.87 0.87,0.97 0.76,1.05 0.65,1.13" punti="0,0,pieno" etichette="-0.75,-0.75,O;2.8,-0.75,6;1.6,0.55,60°;5.6,3.4,arco" xmin=-10.5 xmax=10.5 ymin=-6.9 ymax=6.9 legenda=0 titolo="En un círculo de radio $6$, el sector coloreado de ángulo central $60^\circ$ ocupa $\dfrac{1}{6}$ del círculo y su arco mide $\dfrac{1}{6}$ de la longitud de la circunferencia"}

:::teorema{#angoli-al-centro-e-alla-circonferenza titolo="Ángulos centrales e inscritos"}
Un **ángulo inscrito** tiene el vértice en la circunferencia y sus lados la cortan en otros dos puntos. El arco entre esos dos puntos es el arco que *abarca* el ángulo. Un ángulo inscrito mide la mitad del ángulo central que abarca el mismo arco. Si el ángulo central mide $100^\circ$, el ángulo inscrito mide $50^\circ$.

- Los ángulos inscritos que abarcan el mismo arco son iguales porque miden la mitad del mismo ángulo central.
- Un ángulo inscrito que abarca una semicircunferencia es recto porque el ángulo central correspondiente es llano. Por tanto, si un lado de un triángulo es un diámetro y su tercer vértice está en la circunferencia, el triángulo es rectángulo y su hipotenusa es el diámetro.
:::

::grafico{assi=0 uguale=1 linee="3,0 2.99,0.21 2.97,0.42 2.93,0.62 2.88,0.83 2.82,1.03 2.74,1.22 2.65,1.41 2.54,1.59 2.43,1.76 2.3,1.93 2.16,2.08 2.01,2.23 1.85,2.36 1.68,2.49 1.5,2.6 1.32,2.7 1.12,2.78 0.93,2.85 0.73,2.91 0.52,2.95 0.31,2.98 0.1,3 -0.1,3 -0.31,2.98 -0.52,2.95 -0.73,2.91 -0.93,2.85 -1.12,2.78 -1.32,2.7 -1.5,2.6 -1.68,2.49 -1.85,2.36 -2.01,2.23 -2.16,2.08 -2.3,1.93 -2.43,1.76 -2.54,1.59 -2.65,1.41 -2.74,1.22 -2.82,1.03 -2.88,0.83 -2.93,0.62 -2.97,0.42 -2.99,0.21 -3,0 -2.99,-0.21 -2.97,-0.42 -2.93,-0.62 -2.88,-0.83 -2.82,-1.03 -2.74,-1.22 -2.65,-1.41 -2.54,-1.59 -2.43,-1.76 -2.3,-1.93 -2.16,-2.08 -2.01,-2.23 -1.85,-2.36 -1.68,-2.49 -1.5,-2.6 -1.32,-2.7 -1.12,-2.78 -0.93,-2.85 -0.73,-2.91 -0.52,-2.95 -0.31,-2.98 -0.1,-3 0.1,-3 0.31,-2.98 0.52,-2.95 0.73,-2.91 0.93,-2.85 1.12,-2.78 1.32,-2.7 1.5,-2.6 1.68,-2.49 1.85,-2.36 2.01,-2.23 2.16,-2.08 2.3,-1.93 2.43,-1.76 2.54,-1.59 2.65,-1.41 2.74,-1.22 2.82,-1.03 2.88,-0.83 2.93,-0.62 2.97,-0.42 2.99,-0.21 3,0;2.6,-1.5 0,0 1.03,2.82;2.6,-1.5 -2.82,-1.03 1.03,2.82;0.48,-0.27 0.5,-0.22 0.52,-0.17 0.54,-0.11 0.55,-0.05 0.55,0.01 0.55,0.07 0.53,0.13 0.52,0.19 0.49,0.24 0.46,0.3 0.43,0.34 0.39,0.39 0.34,0.43 0.3,0.46 0.24,0.49 0.19,0.52;-1.92,-1.1 -1.92,-1.01 -1.93,-0.91 -1.94,-0.81 -1.97,-0.72 -2.01,-0.63 -2.06,-0.54 -2.12,-0.46 -2.18,-0.39" punti="0,0,pieno;2.6,-1.5,pieno;1.03,2.82,pieno;-2.82,-1.03,pieno" etichette="-0.45,-0.55,O;2.8,-1.85,A;1.13,3.07,B;-3.37,-1.23,C;0.7,0.25,100°;-1.72,-0.73,50°" xmin=-5 xmax=5.2 ymin=-3.6 ymax=3.6 legenda=0 titolo="El ángulo central $A\widehat{O}B$ mide $100^\circ$. El ángulo inscrito $A\widehat{C}B$ abarca el mismo arco $AB$ y mide $50^\circ$"}

## Sólidos

:::definizione{#prismi titolo="Cubo, ortoedro y prisma"}
Un **prisma recto** está limitado por dos polígonos iguales y paralelos, las **bases**, y tantos rectángulos, las **caras laterales**, como lados tiene la base. La distancia entre las bases es la **altura**. Los lados de las caras se llaman **aristas**. El **ortoedro** es un prisma recto de base rectangular, con seis caras rectangulares y tres dimensiones $a$, $b$ y $c$. El **cubo** es un ortoedro con las tres dimensiones iguales y seis caras cuadradas.

El **volumen** mide el espacio ocupado por un sólido. Un cubo de arista $1\,\mathrm{cm}$ tiene un volumen de $1\,\mathrm{cm}^3$, que se lee «un centímetro cúbico». La **superficie lateral** $S_l$ es la suma de las áreas de las caras laterales. La **superficie total** $S_t$ incluye además las dos bases. Si $A_b$ denota el área de la base, $p$ su perímetro y $h$ la altura, en todo prisma recto se cumple
$$
V = A_b \cdot h, \qquad S_l = p \cdot h, \qquad S_t = S_l + 2A_b.
$$
El prisma puede dividirse en capas de una unidad de altura. Cada capa contiene tantos cubos unitarios como unidades de área tiene la base, por lo que el volumen es $A_b \cdot h$. Al desplegar las caras laterales se forma un rectángulo de base $p$ y altura $h$.

- Un ortoedro de dimensiones $2$, $3$ y $6$ tiene volumen $2 \cdot 3 \cdot 6 = 36$ y superficie total $2 \cdot (2 \cdot 3 + 2 \cdot 6 + 3 \cdot 6) = 72$.
- Un cubo de arista $l$ tiene volumen $l^3$ y superficie total $6l^2$. Para $l = 3$ se obtienen $27$ y $54$.
- Un prisma recto de altura $10$ cuya base es un triángulo rectángulo de catetos $3$ y $4$ tiene área de la base $6$ y volumen $6 \cdot 10 = 60$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Diagonal del ortoedro y del cubo"}
La diagonal espacial de un ortoedro une dos vértices que no pertenecen a una misma cara. Si las dimensiones del ortoedro son $a$, $b$ y $c$, su longitud es
$$
d = \sqrt{a^2 + b^2 + c^2}.
$$
Para obtener esta fórmula se aplica dos veces el teorema de Pitágoras. La diagonal $e$ de la base cumple $e^2 = a^2 + b^2$. Junto con la arista vertical $c$ forma los catetos de un triángulo rectángulo de hipotenusa $d$, de donde $d^2 = e^2 + c^2$. Para las dimensiones $6$, $3$ y $2$ se obtiene $d = \sqrt{36 + 9 + 4} = \sqrt{49} = 7$. En un cubo de arista $l$ la diagonal mide $\sqrt{3l^2} = l\sqrt{3}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 7.7,1.2 7.7,3.2" linee="0,0 6,0 6,2 0,2 0,0;0,2 1.7,3.2 7.7,3.2 6,2;6,0 7.7,1.2 7.7,3.2;0,0 7.7,3.2" segmenti="0,0,1.7,1.2;1.7,1.2,7.7,1.2;1.7,1.2,1.7,3.2;0,0,7.7,1.2" etichette="2.9,-0.5,6;7.05,0.25,3;7.85,2.05,2;3.3,1.65,d;4.6,0.35,e" xmin=-0.7 xmax=8.6 ymin=-0.8 ymax=3.8 legenda=0 titolo="Ortoedro de dimensiones $6$, $3$ y $2$. La diagonal $e$ de la base y la arista vertical son los catetos de un triángulo rectángulo cuya hipotenusa es la diagonal espacial $d$"}

:::definizione{#cilindro titolo="Cilindro"}
El **cilindro** se obtiene al girar un rectángulo alrededor de uno de sus lados. Sus bases son dos círculos iguales de radio $r$ y la distancia entre ellas es $h$. Como en el prisma, el volumen es el producto del área de la base por la altura.
$$
V = \pi r^2 h, \qquad S_l = 2\pi r h, \qquad S_t = 2\pi r h + 2\pi r^2.
$$
Al cortar la superficie lateral a lo largo de un segmento vertical y desplegarla en el plano se obtiene un rectángulo de base igual a la longitud de la circunferencia de la base, $2\pi r$, y altura $h$. Un cilindro con $r = 3$ y $h = 5$ tiene volumen $9\pi \cdot 5 = 45\pi$, superficie lateral $6\pi \cdot 5 = 30\pi$ y superficie total $30\pi + 18\pi = 48\pi$.
:::

:::definizione{#piramide-e-cono titolo="Pirámide y cono"}
Una **pirámide** tiene una base poligonal y caras laterales triangulares con un vértice común, la cúspide. La altura es la distancia de la cúspide al plano de la base. En una **pirámide regular**, la base es un polígono regular y las caras laterales son triángulos isósceles congruentes. La altura de una cara lateral es el apotema de la pirámide. El **cono** se obtiene al girar un triángulo rectángulo alrededor de uno de sus catetos. La base es un círculo de radio $r$ y la **generatriz** es la hipotenusa del triángulo.

Tanto en la pirámide como en el cono, el volumen es un tercio del producto del área de la base por la altura.
$$
V = \frac{1}{3}\,A_b \cdot h, \qquad V_{\text{cono}} = \frac{1}{3}\,\pi r^2 h.
$$
Un cubo de arista $l$ se puede dividir en tres pirámides congruentes cuyas bases son tres caras del cubo y cuya altura coincide con la arista. Cada una tiene volumen $\dfrac{1}{3}\,l^3$.

Denotamos por $a$ el apotema de la pirámide o la generatriz del cono y por $p$ el perímetro de la base. La superficie lateral se calcula mediante
$$
S_l = \frac{p \cdot a}{2} \ \text{ para la pirámide regular}, \qquad S_l = \pi r a \ \text{ para el cono}.
$$
El apotema de la pirámide y la generatriz del cono son hipotenusas de triángulos rectángulos. En un cono, los catetos son la altura y el radio. En una pirámide regular de base cuadrada son la altura y la mitad del lado de la base.

- Un cono con $r = 3$ y $h = 4$ tiene generatriz $\sqrt{9 + 16} = 5$, volumen $\dfrac{1}{3} \cdot 9\pi \cdot 4 = 12\pi$ y superficie lateral $\pi \cdot 3 \cdot 5 = 15\pi$.
- Una pirámide regular con base cuadrada de lado $10$ y altura $12$ tiene apotema $\sqrt{12^2 + 5^2} = 13$, volumen $\dfrac{1}{3} \cdot 100 \cdot 12 = 400$ y superficie lateral $\dfrac{40 \cdot 13}{2} = 260$.
:::

::grafico{assi=0 uguale=1 poligoni="6.2,0 8,0 6.2,2.4" linee="-1.8,0 -1.78,-0.07 -1.74,-0.13 -1.66,-0.19 -1.56,-0.25 -1.43,-0.3 -1.27,-0.35 -1.1,-0.4 -0.9,-0.43 -0.69,-0.46 -0.47,-0.48 -0.23,-0.5 0,-0.5 0.23,-0.5 0.47,-0.48 0.69,-0.46 0.9,-0.43 1.1,-0.4 1.27,-0.35 1.43,-0.3 1.56,-0.25 1.66,-0.19 1.74,-0.13 1.78,-0.07 1.8,0;1.8,3 1.78,3.07 1.74,3.13 1.66,3.19 1.56,3.25 1.43,3.3 1.27,3.35 1.1,3.4 0.9,3.43 0.69,3.46 0.47,3.48 0.23,3.5 0,3.5 -0.23,3.5 -0.47,3.48 -0.69,3.46 -0.9,3.43 -1.1,3.4 -1.27,3.35 -1.43,3.3 -1.56,3.25 -1.66,3.19 -1.74,3.13 -1.78,3.07 -1.8,3 -1.78,2.93 -1.74,2.87 -1.66,2.81 -1.56,2.75 -1.43,2.7 -1.27,2.65 -1.1,2.6 -0.9,2.57 -0.69,2.54 -0.47,2.52 -0.23,2.5 0,2.5 0.23,2.5 0.47,2.52 0.69,2.54 0.9,2.57 1.1,2.6 1.27,2.65 1.43,2.7 1.56,2.75 1.66,2.81 1.74,2.87 1.78,2.93 1.8,3;-1.8,0 -1.8,3;1.8,0 1.8,3;4.4,0 4.42,-0.07 4.46,-0.13 4.54,-0.19 4.64,-0.25 4.77,-0.3 4.93,-0.35 5.1,-0.4 5.3,-0.43 5.51,-0.46 5.73,-0.48 5.97,-0.5 6.2,-0.5 6.43,-0.5 6.67,-0.48 6.89,-0.46 7.1,-0.43 7.3,-0.4 7.47,-0.35 7.63,-0.3 7.76,-0.25 7.86,-0.19 7.94,-0.13 7.98,-0.07 8,0;4.4,0 6.2,2.4 8,0" segmenti="1.8,0,1.74,0.13;1.74,0.13,1.56,0.25;1.56,0.25,1.27,0.35;1.27,0.35,0.9,0.43;0.9,0.43,0.47,0.48;0.47,0.48,0,0.5;0,0.5,-0.47,0.48;-0.47,0.48,-0.9,0.43;-0.9,0.43,-1.27,0.35;-1.27,0.35,-1.56,0.25;-1.56,0.25,-1.74,0.13;-1.74,0.13,-1.8,0;8,0,7.94,0.13;7.94,0.13,7.76,0.25;7.76,0.25,7.47,0.35;7.47,0.35,7.1,0.43;7.1,0.43,6.67,0.48;6.67,0.48,6.2,0.5;6.2,0.5,5.73,0.48;5.73,0.48,5.3,0.43;5.3,0.43,4.93,0.35;4.93,0.35,4.64,0.25;4.64,0.25,4.46,0.13;4.46,0.13,4.4,0;0,0,0,3;0,0,1.8,0;6.2,0,6.2,2.4;6.2,0,8,0" etichette="0.7,0.08,r;-0.4,1.5,h;6.9,0.08,r;5.8,1,h;7.3,1.35,a" xmin=-2.5 xmax=8.7 ymin=-0.9 ymax=3.8 legenda=0 titolo="Un cilindro y un cono de radio $r$ y altura $h$. La generatriz $a$ del cono es la hipotenusa del triángulo rectángulo de catetos $r$ y $h$"}

:::definizione{#sfera titolo="Esfera"}
La **esfera** de centro $O$ y radio $r$ es el sólido formado por los puntos del espacio cuya distancia a $O$ es menor o igual que $r$. Su superficie y su volumen son
$$
S = 4\pi r^2, \qquad V = \frac{4}{3}\,\pi r^3.
$$
La superficie es cuatro veces el área de un círculo de radio $r$. Una esfera de radio $6$ tiene superficie $4\pi \cdot 36 = 144\pi$ y volumen $\dfrac{4}{3}\,\pi \cdot 216 = 288\pi$.
:::

:::definizione{#unita-di-misura titolo="Unidades de medida de áreas y volúmenes"}
Al cambiar de unidad, el factor de conversión de longitudes se eleva al cuadrado para las áreas y al cubo para los volúmenes. Como $1\,\mathrm{m} = 100\,\mathrm{cm}$, se obtiene
$$
1\,\mathrm{m}^2 = 100^2\,\mathrm{cm}^2 = 10\,000\,\mathrm{cm}^2, \qquad 1\,\mathrm{m}^3 = 100^3\,\mathrm{cm}^3 = 1\,000\,000\,\mathrm{cm}^3.
$$
En un cuadrado de lado $1\,\mathrm{m}$ caben $100$ filas de $100$ cuadrados de lado $1\,\mathrm{cm}$. Por tanto, una superficie de $4500\,\mathrm{cm}^2$ equivale a $\dfrac{4500}{10\,000} = 0{,}45\,\mathrm{m}^2$.

Un **litro** es el volumen de un cubo de un decímetro de arista, es decir, $10\,\mathrm{cm}$. Como un metro equivale a $10$ decímetros, un metro cúbico equivale a $10^3 = 1000$ litros.
:::

## Áreas y volúmenes de figuras semejantes

:::teorema{#rapporto-aree-volumi titolo="Razones entre áreas y entre volúmenes de figuras semejantes"}
Dos figuras planas o dos sólidos son **semejantes** cuando uno es una ampliación o reducción a escala del otro. Para pasar de la primera figura a la segunda se multiplican todas las longitudes por un mismo número $k$, llamado razón de semejanza. De ello se deducen las siguientes relaciones.

- El cociente entre longitudes correspondientes (lados, alturas, radios o perímetros) es $k$.
- El cociente entre las áreas es $k^2$.
- El cociente entre los volúmenes es $k^3$.

Un área se calcula mediante el producto de dos longitudes y un volumen mediante el producto de tres. Cada longitud se multiplica por $k$. Dos cubos de aristas $2$ y $6$ tienen razón de semejanza $k = 3$. Sus superficies totales son $24$ y $216 = 24 \cdot 9$, y sus volúmenes son $8$ y $216 = 8 \cdot 27$.

En un mapa a escala $1 : 1000$, cada longitud real es $1000$ veces la longitud representada. A $1\,\mathrm{cm}$ en el mapa le corresponden $1000\,\mathrm{cm} = 10\,\mathrm{m}$ en la realidad y a $1\,\mathrm{cm}^2$ le corresponden $1000^2\,\mathrm{cm}^2 = 1\,000\,000\,\mathrm{cm}^2$, es decir, $100\,\mathrm{m}^2$.
:::

## Métodos rápidos para preguntas de opción múltiple

:::esempio{titolo="Ternas pitagóricas y sus múltiplos"}
Si dos lados de un triángulo rectángulo son múltiplos de dos números de una terna pitagórica con el mismo factor, el tercer lado se obtiene sin calcular cuadrados ni raíces. Los catetos $21$ y $28$ son $7 \cdot 3$ y $7 \cdot 4$, de modo que la hipotenusa es $7 \cdot 5 = 35$.
:::

:::esempio{titolo="Estimaciones con un valor aproximado de pi"}
La aproximación $\pi \approx 3$ da un valor ligeramente inferior al exacto. Si las opciones están suficientemente separadas, basta para elegir. El área de un círculo de radio $10$ es cercana a $3 \cdot 100 = 300$. Entre las opciones $31{,}4$, $62{,}8$, $314$ y $628$, solo $314$ se aproxima a la estimación.
:::

:::esempio{titolo="Comprobación de la unidad de medida"}
La unidad de medida de una respuesta indica cuántas longitudes se han multiplicado. Para un círculo de radio $5\,\mathrm{cm}$, la cantidad $10\pi\,\mathrm{cm}$ es la longitud de la circunferencia y $25\pi\,\mathrm{cm}^2$ es el área. Si los datos se expresan en unidades distintas, hay que convertirlos antes de calcular. Un rectángulo de $50\,\mathrm{cm}$ por $2\,\mathrm{m}$ tiene área $0{,}5 \cdot 2 = 1\,\mathrm{m}^2$.
:::

:::esempio{titolo="Duplicación de las dimensiones"}
Si se duplican todas las longitudes de una figura, sus áreas se multiplican por $2^2 = 4$ y sus volúmenes por $2^3 = 8$. Por tanto, al duplicar el radio de un círculo, su área se cuadruplica. Al duplicar el radio de una esfera, su volumen se multiplica por $8$.
:::
