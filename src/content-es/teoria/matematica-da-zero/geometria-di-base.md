---
titolo: "Figuras planas, perímetros, áreas y teorema de Pitágoras"
sommario: "Puntos, rectas y ángulos, triángulos y cuadriláteros, fórmulas del perímetro y del área y su justificación, teorema de Pitágoras, circunferencias y círculos, unidades de medida y volúmenes de los cuerpos geométricos más habituales."
---

## Puntos, rectas y ángulos

:::definizione{#elementi-geometria titolo="Punto, recta, semirrecta y segmento"}
El **punto** y la **recta** son los objetos básicos de la geometría. Un punto marca una posición y se denota con una letra mayúscula, como $A$. Una recta se prolonga indefinidamente en ambos sentidos. Se denota con una letra minúscula, como $r$. Por dos puntos distintos pasa una única recta.

- Un punto $O$ divide una recta en dos partes. Cada una de esas partes, junto con $O$, se llama semirrecta de origen $O$. En otras palabras, una semirrecta parte de un punto y se prolonga indefinidamente en un solo sentido.
- La parte de una recta comprendida entre dos puntos $A$ y $B$ se denomina segmento $AB$. Los puntos $A$ y $B$ son sus extremos. Un segmento tiene una longitud, que se puede medir con una regla.

Por ejemplo, el borde largo de una hoja de papel A4 es un segmento de $29{,}7$ cm de largo. Los lados de las figuras planas son segmentos, y sus longitudes se utilizan para calcular perímetros y áreas.
:::

:::definizione{#angolo titolo="Ángulos y medida en grados"}
Dos semirrectas con el mismo origen dividen el plano en dos regiones, cada una de las cuales recibe el nombre de **ángulo**. Las dos semirrectas son los lados del ángulo y su origen común es el **vértice**. Un ángulo indica cuánto debe girar una semirrecta alrededor del vértice para coincidir con la otra.

Los ángulos se miden en grados con un transportador. Una vuelta completa alrededor del vértice forma un ángulo completo y mide $360^\circ$, por lo que un grado es la trescientas sesentava parte de una vuelta. Los ángulos a menudo se denotan con letras griegas, como $\alpha$ (alfa), $\beta$ (beta) y $\gamma$ (gamma). Por ejemplo, el minutero de un reloj da una vuelta completa en $60$ minutos, por lo que en un minuto gira $\dfrac{360^\circ}{60} = 6^\circ$.
:::

:::definizione{#tipi-di-angoli titolo="Ángulos rectos, llanos, agudos y obtusos"}
Los ángulos se clasifican por su medida.

- Un ángulo llano mide $180^\circ$, es decir, media vuelta, y sus lados forman una **recta**.
- Un ángulo **recto** mide $90^\circ$, la mitad de un ángulo llano. Un cuadrado pequeño marca un ángulo recto en un diagrama.
- Un ángulo es agudo si mide menos de $90^\circ$, y obtuso si mide más de $90^\circ$ y menos de $180^\circ$.

Por ejemplo, un ángulo de $35^\circ$ es agudo y un ángulo de $120^\circ$ es obtuso. A las $3$ horas, las manecillas de un reloj forman un ángulo recto.
:::

:::definizione{#angoli-complementari-supplementari titolo="Ángulos complementarios y suplementarios"}
Dos ángulos son **complementarios** si sus medidas suman un ángulo recto, es decir, $90^\circ$. Dos ángulos son **suplementarios** si sus medidas suman un ángulo llano, es decir, $180^\circ$. Por tanto, el complemento de un ángulo $\alpha$ mide $90^\circ - \alpha$ y su suplemento mide $180^\circ - \alpha$.

Estas definiciones nos permiten calcular un ángulo cuando se conoce el otro. Por ejemplo, el complemento de $30^\circ$ es $90^\circ - 30^\circ = 60^\circ$, y el suplemento de $30^\circ$ es $180^\circ - 30^\circ = 150^\circ$.
:::

::::teorema{#angoli-opposti-al-vertice titolo="Ángulos opuestos por el vértice"}
Dos rectas secantes forman cuatro ángulos. Dos de ellos se llaman **ángulos opuestos por el vértice** si los lados de uno son las prolongaciones de los lados del otro. Los ángulos opuestos por el vértice son iguales.

Por ejemplo, si uno de los cuatro ángulos mide $50^\circ$, su ángulo opuesto también mide $50^\circ$. Los otros dos ángulos miden $180^\circ - 50^\circ = 130^\circ$ cada uno porque cada uno forma un ángulo llano con el ángulo de $50^\circ$.

::grafico{assi=0 uguale=1 linee="-3,0 3,0;-1.93,-2.30 1.93,2.30;0.60,0.00 0.60,0.07 0.59,0.13 0.57,0.19 0.54,0.25 0.51,0.31 0.48,0.37 0.43,0.41 0.39,0.46;-0.60,0.00 -0.60,-0.07 -0.59,-0.13 -0.57,-0.19 -0.54,-0.25 -0.51,-0.31 -0.48,-0.37 -0.43,-0.41 -0.39,-0.46;0.55,0.65 0.47,0.71 0.39,0.75 0.31,0.79 0.22,0.82 0.13,0.84 0.04,0.85 -0.05,0.85 -0.14,0.84 -0.23,0.82 -0.32,0.79 -0.40,0.75 -0.48,0.70 -0.55,0.65 -0.62,0.58 -0.68,0.51 -0.73,0.44 -0.77,0.36 -0.81,0.27 -0.83,0.18 -0.85,0.09 -0.85,0.00;-0.55,-0.65 -0.47,-0.71 -0.39,-0.75 -0.31,-0.79 -0.22,-0.82 -0.13,-0.84 -0.04,-0.85 0.05,-0.85 0.14,-0.84 0.23,-0.82 0.32,-0.79 0.40,-0.75 0.48,-0.70 0.55,-0.65 0.62,-0.58 0.68,-0.51 0.73,-0.44 0.77,-0.36 0.81,-0.27 0.83,-0.18 0.85,-0.09 0.85,-0.00" punti="0,0,pieno" etichette="0.85,0.3,α;-0.75,1.05,β;-1.2,-0.6,α′;0.45,-1.3,β′" xmin=-3.2 xmax=3.2 ymin=-2.5 ymax=2.5 titolo="Dos rectas secantes forman dos pares de ángulos opuestos por el vértice. Si $\alpha = 50^\circ$, se tiene $\alpha' = 50^\circ$ y $\beta = \beta' = 130^\circ$"}

:::dimostrazione
En la figura, los ángulos $\alpha$ y $\beta$ comparten un lado y sus otros dos lados forman una recta. Juntos forman, por tanto, un ángulo llano, de modo que $\beta = 180^\circ - \alpha$. Del mismo modo, $\beta$ y $\alpha'$ forman un ángulo llano, por lo que $\alpha' = 180^\circ - \beta$. Al sustituir $\beta = 180^\circ - \alpha$ se obtiene
$$
\alpha' = 180^\circ - (180^\circ - \alpha) = \alpha .
$$
Con los valores del ejemplo, $\beta = 180^\circ - 50^\circ = 130^\circ$, por lo que $\alpha' = 180^\circ - 130^\circ = 50^\circ$.
:::
::::

:::definizione{#rette-parallele-perpendicolari titolo="Rectas paralelas y perpendiculares"}
Dos rectas de un plano se llaman **paralelas** si no tienen puntos en común, como los dos raíles de una vía de tren, o si coinciden. Dos rectas son **perpendiculares** si se cortan formando cuatro ángulos rectos. Se escribe $r \parallel s$ para dos rectas paralelas y $r \perp s$ para dos rectas perpendiculares.

Las rectas paralelas y perpendiculares permiten describir las figuras. Por ejemplo, los lados opuestos de un rectángulo están sobre rectas paralelas y los lados adyacentes están sobre rectas perpendiculares.
:::

:::teorema{#angoli-alterni-interni titolo="Ángulos alternos internos"}
Dos rectas paralelas $r$ y $s$ cortadas por una tercera recta $t$, llamada **transversal**, forman ocho ángulos. Dos ángulos se llaman alternos internos si se encuentran entre las paralelas y a ambos lados de la transversal. Los ángulos alternos internos son iguales.

Se admite esta propiedad sin demostración y se utiliza para calcular la suma de los ángulos de un triángulo. Por ejemplo, si la transversal corta a $r$ formando un ángulo de $55^\circ$, el ángulo alterno interno que forma con $s$ también mide $55^\circ$.
:::

## Polígonos y triángulos

:::definizione{#poligono-perimetro titolo="Polígonos y perímetro"}
Un **polígono** es una figura plana delimitada por segmentos consecutivos que no se cruzan. El último segmento termina donde comienza el primero. Los segmentos son los lados del polígono y sus extremos son los vértices. Un polígono con tres lados es un triángulo, uno con cuatro lados es un cuadrilátero, uno con cinco es un pentágono, y uno con seis es un hexágono.

El **perímetro** de un polígono es la suma de las longitudes de sus lados y se representa por $2p$. Es decir, el perímetro mide la longitud del contorno de la figura. Permite calcular, por ejemplo, la longitud de la valla necesaria para cercar una parcela. Un triángulo con lados de $a = 5$ cm, $b = 7$ cm y $c = 9$ cm tiene perímetro
$$
2p = 5 + 7 + 9 = 21\ \text{cm} .
$$
La mitad del perímetro se llama semiperímetro y se denota con $p$. En este ejemplo, $p = 10{,}5$ cm.
:::

::::teorema{#somma-angoli-triangolo titolo="Suma de los ángulos interiores de un triángulo"}
En cada triángulo, los tres ángulos interiores suman $180^\circ$. Si se conocen dos ángulos, el tercero se obtiene restando su suma de $180^\circ$. Por ejemplo, en un triángulo con ángulos de $50^\circ$ y $60^\circ$, el tercer ángulo mide
$$
180^\circ - (50^\circ + 60^\circ) = 180^\circ - 110^\circ = 70^\circ .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 2,3.5" linee="0.60,0.00 0.60,0.06 0.59,0.13 0.57,0.19 0.55,0.25 0.52,0.30 0.48,0.35 0.44,0.40 0.40,0.45 0.35,0.49 0.30,0.52;5.55,0.40 5.50,0.34 5.47,0.28 5.44,0.21 5.42,0.14 5.40,0.07 5.40,0.00;1.50,3.50 1.50,3.45 1.51,3.40 1.52,3.34 1.54,3.30 1.57,3.25 1.60,3.21 1.63,3.16 1.67,3.13 1.71,3.09 1.75,3.07;1.63,2.85 1.70,2.81 1.77,2.79 1.85,2.77 1.93,2.75 2.01,2.75 2.09,2.75 2.16,2.77 2.24,2.79 2.31,2.82 2.38,2.86 2.45,2.90 2.51,2.95 2.56,3.01;2.38,3.17 2.41,3.22 2.44,3.27 2.47,3.32 2.49,3.38 2.50,3.44 2.50,3.50" segmenti="-1.2,3.5,6.5,3.5" etichette="0.75,0.12,α;5.15,0.12,β;1.1,3.05,α;2.55,3.1,β;1.9,2.4,γ;-0.45,-0.45,A;6.1,-0.45,B;1.9,3.75,C" xmin=-1.5 xmax=7 ymin=-0.8 ymax=4.1 titolo="La recta discontinua que pasa por $C$ es paralela a $AB$. Los ángulos que forma con $CA$ y $CB$ son alternos internos con $\alpha$ y $\beta$, respectivamente, por lo que en $C$ se cumple $\alpha + \gamma + \beta = 180^\circ$"}

:::dimostrazione
Sea $ABC$ un triángulo con ángulos $\alpha$ en $A$, $\beta$ en $B$ y $\gamma$ en $C$. Por el vértice $C$ se traza la recta paralela al lado $AB$. El lado $AC$ es una transversal de estas paralelas, por lo que el ángulo que forma la nueva recta con $CA$ y el ángulo $\alpha$ son alternos internos. Por tanto, es igual a $\alpha$. Del mismo modo, el ángulo que forma la nueva recta con $CB$ y el ángulo $\beta$ son alternos internos, por lo que el primero mide $\beta$. En $C$, los tres ángulos $\alpha$, $\gamma$ y $\beta$ son consecutivos y juntos forman un ángulo llano. Se tiene $\alpha + \beta + \gamma = 180^\circ$.
:::
::::

:::definizione{#classificazione-triangoli titolo="Clasificación de triángulos"}
Los triángulos se clasifican de dos maneras.

- Según sus lados, un triángulo es **equilátero** si tiene los tres lados iguales, **isósceles** si tiene al menos dos lados iguales y **escaleno** si los tres lados tienen longitudes distintas.
- Según sus ángulos, un triángulo es **acutángulo** si los tres ángulos son agudos, **rectángulo** si tiene un ángulo recto y obtusángulo si tiene un ángulo **obtuso**.

Por ejemplo, un triángulo con ángulos de $30^\circ$, $60^\circ$ y $90^\circ$ es rectángulo y otro con ángulos de $20^\circ$, $40^\circ$ y $120^\circ$ es obtusángulo. Un triángulo tiene como máximo un ángulo recto u obtuso, porque dos ángulos de al menos $90^\circ$ ya sumarían al menos $180^\circ$, dejando $0^\circ$ o menos para el tercer ángulo.
:::

:::definizione{#triangoli-isosceli-rettangoli titolo="Lados y ángulos de triángulos isósceles y rectángulos"}
En un triángulo isósceles, el lado cuya longitud difiere de la de los otros dos se llama **base** y los dos lados de igual longitud se denominan lados iguales. Los dos ángulos contiguos a la base, llamados ángulos de la base, son iguales. En un triángulo equilátero, los tres ángulos también son iguales, por lo que cada uno mide $\dfrac{180^\circ}{3} = 60^\circ$. Por ejemplo, en un triángulo isósceles cuyo ángulo opuesto a la base es $40^\circ$, los dos ángulos de la base suman $180^\circ - 40^\circ = 140^\circ$, y cada uno mide $\dfrac{140^\circ}{2} = 70^\circ$.

En un triángulo rectángulo, los dos lados que forman el ángulo recto se llaman **catetos** y el lado opuesto al ángulo recto se llama **hipotenusa**. Los dos ángulos agudos suman $180^\circ - 90^\circ = 90^\circ$, por lo que son complementarios. Por ejemplo, si un ángulo agudo mide $30^\circ$, el otro mide $90^\circ - 30^\circ = 60^\circ$.
:::

:::definizione{#altezza-triangolo titolo="Altura de un triángulo"}
La **altura** de un triángulo correspondiente a un lado es el segmento perpendicular a la recta que contiene ese lado, trazado desde el vértice opuesto hasta dicha recta. Si se toma ese lado como base del triángulo, la altura mide la distancia del vértice opuesto a la recta que contiene la base. Cada triángulo tiene tres alturas, una para cada lado.

En un triángulo rectángulo, la altura correspondiente a un cateto es el otro cateto. En un triángulo isósceles, la altura correspondiente a la base pasa por su punto medio y divide el triángulo en dos triángulos rectángulos congruentes. La altura se utiliza para calcular el área del triángulo.
:::

## Cuadriláteros

:::definizione{#quadrilateri titolo="Cuadriláteros"}
Un **cuadrilátero** es un polígono con cuatro lados. Un segmento que une dos vértices no consecutivos se llama **diagonal**, y cada cuadrilátero tiene dos diagonales. Entre los cuadriláteros más habituales se encuentran los siguientes.

- Un trapecio tiene dos lados paralelos que se llaman base mayor y base menor.
- Un paralelogramo tiene lados opuestos paralelos, y sus lados opuestos también son iguales en longitud.
- Un rectángulo es un paralelogramo con cuatro ángulos rectos.
- Un rombo es un paralelogramo con cuatro lados iguales. Sus diagonales son perpendiculares y se bisecan entre sí.
- Un cuadrado tiene cuatro lados iguales y cuatro ángulos rectos, por lo que es tanto un rectángulo como un rombo.

La distancia entre las dos bases de un trapecio, o entre los lados opuestos de un paralelogramo, se llama su altura.

::grafico{assi=0 uguale=1 poligoni="0,3.2 2,3.2 2,5.2 0,5.2;3,3.2 6.5,3.2 6.5,5.2 3,5.2;7.5,3.2 10.5,3.2 11.3,5.2 8.3,5.2;2,1 3.3,2 4.6,1 3.3,0;5.5,0 9.5,0 8.8,2 6.3,2" linee="0.25,3.2 0.25,3.45 0,3.45;3.25,3.2 3.25,3.45 3,3.45" segmenti="2,1,4.6,1;3.3,0,3.3,2" etichette="0.05,2.6,cuadrado;3.6,2.6,rectángulo;7.7,2.6,paralelogramo;2.75,-0.6,rombo;6.6,-0.6,trapecio" xmin=-0.4 xmax=11.8 ymin=-1.1 ymax=5.6 titolo="Cuadriláteros más habituales. En el rombo, las líneas discontinuas representan las diagonales, que son perpendiculares entre sí"}

:::

:::osservazione{#somma-angoli-quadrilatero titolo="Suma de los ángulos de un cuadrilátero"}
Una diagonal divide un cuadrilátero en dos triángulos. Juntos, los ángulos de los dos triángulos forman los ángulos del cuadrilátero. Los ángulos de cada triángulo suman $180^\circ$, por lo que la suma de los ángulos interiores de un cuadrilátero es $2 \cdot 180^\circ = 360^\circ$. Por ejemplo, si tres ángulos de un cuadrilátero miden $80^\circ$, $95^\circ$ y $110^\circ$, su suma es $285^\circ$, y el cuarto ángulo mide $360^\circ - 285^\circ = 75^\circ$.
:::

## Perímetros y áreas

:::definizione{#area titolo="Área de una figura"}
El **área** de una figura plana mide la porción del plano que ocupa la figura y se denota por $A$. Se mide por el número de unidades cuadradas necesarias para cubrir la figura. Un cuadrado de $1$ cm de lado tiene un área de un centímetro cuadrado, que se escribe $1\ \text{cm}^2$, y un cuadrado de $1$ m de lado tiene un área de $1\ \text{m}^2$.

El perímetro mide la longitud del contorno de una figura y el área mide la superficie delimitada por ese contorno. Por ejemplo, para calcular cuántas baldosas se necesitan para cubrir un suelo se calcula su área. Para determinar la longitud del zócalo necesario se calcula el perímetro.
:::

:::teorema{#area-rettangolo titolo="Perímetro y área de rectángulos y cuadrados"}
Un rectángulo con base $b$ y altura $h$ tiene perímetro y área
$$
2p = 2 \cdot (b + h) , \qquad A = b \cdot h .
$$
Un cuadrado del lado $l$ es un rectángulo cuya base y altura son ambas iguales a $l$, de manera que
$$
2p = 4 \cdot l , \qquad A = l \cdot l = l^2 .
$$
La fórmula del área se obtiene contando cuadrados. Un rectángulo de $4$ cm de base y $3$ cm de altura se puede dividir en $3$ filas de $4$ cuadrados de $1$ cm de lado cada una. Por tanto, contiene $3 \cdot 4 = 12$ cuadrados y su área es $12\ \text{cm}^2$. Su perímetro es de $2 \cdot (4 + 3) = 14$ cm porque tiene dos lados de $4$ cm y dos de $3$ cm. Un cuadrado de $5$ cm de lado tiene un perímetro de $4 \cdot 5 = 20$ cm y un área de $5^2 = 25\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" segmenti="1,0,1,3;2,0,2,3;3,0,3,3;0,1,4,1;0,2,4,2" etichette="1.55,-0.5,4 cm;4.15,1.4,3 cm" xmin=-0.5 xmax=5.4 ymin=-0.9 ymax=3.4 titolo="Un rectángulo de $4$ cm de base y $3$ cm de altura contiene $3$ filas de $4$ cuadrados de $1$ cm de lado, por lo que su área es $3 \cdot 4 = 12\ \text{cm}^2$"}

:::

::::teorema{#area-parallelogramma-triangolo titolo="Área de un paralelogramo y de un triángulo"}
Un paralelogramo con base $b$ y altura $h$ tiene área $A = b \cdot h$. El área de un triángulo de base $b$ y altura correspondiente $h$ es
$$
A = \frac{b \cdot h}{2} .
$$
Por ejemplo, un paralelogramo con base $6$ cm y altura $4$ cm tiene área $6 \cdot 4 = 24\ \text{cm}^2$, y un triángulo con la misma base y altura tiene área $\dfrac{24}{2} = 12\ \text{cm}^2$. La fórmula de área para el paralelogramo utiliza la altura. El lado oblicuo es necesario solo para su perímetro.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 6.5,3 1.5,3;8.5,0 13.5,0 10,3" segmenti="1.5,0,1.5,3;5,0,6.5,0;6.5,0,6.5,3;13.5,0,15,3;15,3,10,3;10,0,10,3" linee="1.5,0.25 1.75,0.25 1.75,0;10,0.25 10.25,0.25 10.25,0" etichette="2.4,-0.5,b;0.95,1.4,h;10.15,1.4,h;10.9,-0.5,b" xmin=-0.6 xmax=15.6 ymin=-0.9 ymax=3.6 titolo="A la izquierda, al cortar por la altura $h$ se separa un triángulo del paralelogramo. Al trasladarlo al lado derecho (línea discontinua) se obtiene un rectángulo de base $b$ y altura $h$. A la derecha, el triángulo y una copia girada (línea discontinua) forman un paralelogramo de base $b$ y altura $h$"}

:::dimostrazione
Se corta el paralelogramo a lo largo de la altura trazada desde un extremo de su lado superior para obtener un triángulo rectángulo y un trapecio. Se traslada el triángulo al otro extremo, junto al lado opuesto. La figura resultante es un rectángulo con la misma base $b$ y la misma altura $h$. Cortar y mover la pieza no cambia la cantidad de superficie cubierta, por lo que el paralelogramo tiene la misma área que el rectángulo, es decir, $b \cdot h$.

En el caso del triángulo, se toma una copia, se gira media vuelta y se coloca junto al triángulo original de modo que compartan uno de los lados distintos de la base. Se obtiene así un paralelogramo de base $b$ y altura $h$, formado por dos triángulos congruentes. El triángulo original ocupa la mitad del paralelogramo, por lo que su área es $\dfrac{b \cdot h}{2}$.
:::
::::

:::teorema{#area-rombo-trapezio titolo="Área de un rombo y de un trapecio"}
Las áreas de un rombo de diagonales $D$ y $d$ y de un trapecio de base mayor $B$, base menor $b$ y altura $h$ son, respectivamente,
$$
A_{\text{rombo}} = \frac{D \cdot d}{2} , \qquad A_{\text{trapecio}} = \frac{(B + b) \cdot h}{2} .
$$
Estas fórmulas también se deducen del área de un rectángulo. Un rombo ocupa la mitad del rectángulo cuyas longitudes de los lados son las longitudes de sus diagonales, porque las diagonales dividen el rectángulo en cuatro rectángulos más pequeños, cada uno cortado por la mitad por un lado del rombo. Un trapecio y una copia suya girada media vuelta forman un paralelogramo de base $B + b$ y altura $h$, por lo que el área del trapecio es la mitad de $(B + b) \cdot h$.

Por ejemplo, un rombo con diagonales de $8$ cm y $6$ cm tiene área $\dfrac{8 \cdot 6}{2} = 24\ \text{cm}^2$. Un trapecio con bases de $10$ cm y $6$ cm y una altura de $4$ cm tiene área $\dfrac{(10 + 6) \cdot 4}{2} = \dfrac{64}{2} = 32\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="0,1.5 2,3 4,1.5 2,0;5.5,0 9.5,0 8.5,3 6.5,3" linee="0,0 4,0 4,3 0,3 0,0" segmenti="0,1.5,4,1.5;2,0,2,3;9.5,0,11.5,0;11.5,0,12.5,3;12.5,3,8.5,3;6.5,0,6.5,3" etichette="2.9,1.7,D;2.15,2.4,d;7.3,-0.5,B;7.3,3.25,b;6.65,1.4,h;10.2,-0.5,b;10.2,3.25,B" xmin=-0.5 xmax=13 ymin=-0.9 ymax=3.7 titolo="A la izquierda, el rombo ocupa la mitad del rectángulo de lados $D$ y $d$. A la derecha, el trapecio y una copia girada (línea discontinua) forman un paralelogramo de base $B + b$ y altura $h$"}

:::

:::attenzione
Dos figuras con el mismo perímetro pueden tener diferentes áreas. Un rectángulo con lados de $8$ cm y $2$ cm y un cuadrado de lado de $5$ cm tienen ambos un perímetro de $20$ cm. El rectángulo, sin embargo, tiene el área $8 \cdot 2 = 16\ \text{cm}^2$, mientras que el cuadrado tiene el área $5 \cdot 5 = 25\ \text{cm}^2$. Por tanto, el perímetro por sí solo no determina el área de una figura.
:::

## Teorema de Pitágoras

:::richiamo{titolo="Raíz cuadrada"}
Para un número $a \geq 0$, la raíz cuadrada $\sqrt{a}$ es el número no negativo cuyo cuadrado es $a$.
:::

::::teorema{#teorema-di-pitagora titolo="Teorema de Pitágoras"}
En un triángulo rectángulo de catetos $a$ y $b$ e hipotenusa $c$,
$$
a^2 + b^2 = c^2 .
$$
Es decir, el área del cuadrado construido sobre la hipotenusa es igual a la suma de las áreas de los cuadrados construidos sobre los catetos. Si se conocen los catetos, el teorema permite calcular la longitud de la hipotenusa extrayendo una raíz cuadrada:
$$
c = \sqrt{a^2 + b^2} .
$$
Por ejemplo, con catetos de $a = 3$ cm y $b = 4$ cm, se deduce que $c^2 = 9 + 16 = 25$, por lo que $c = \sqrt{25} = 5$ cm.

::grafico{assi=0 uguale=1 poligoni="3,0 7,3 4,7 0,4;9,0 12,0 12,3 9,3;12,3 16,3 16,7 12,7" linee="0,0 7,0 7,7 0,7 0,0;3,0 7,3 4,7 0,4 3,0;9,0 16,0 16,7 9,7 9,0;12,0 12,7;9,3 16,3;12,0 16,3;9,7 12,3" etichette="1.3,-0.6,a;4.9,-0.6,b;7.25,1.3,a;7.25,4.9,b;1.25,1.45,c;2.85,3.6,c²;10.3,1.35,a²;13.7,4.85,b²;10.3,-0.6,a;13.9,-0.6,b" xmin=-0.6 xmax=16.8 ymin=-1.1 ymax=7.6 titolo="Dos cuadrados de lado $a + b$. A la izquierda, cuatro triángulos rectángulos dejan sin cubrir un cuadrado de área $c^2$. A la derecha, los mismos triángulos dejan sin cubrir dos cuadrados de áreas $a^2$ y $b^2$. Si $a = 3$ y $b = 4$, se cumple $9 + 16 = 25 = 5^2$"}

:::dimostrazione
Se construyen dos cuadrados congruentes de lado $a + b$ y se colocan en cada uno cuatro copias del triángulo rectángulo como se muestra en la figura.

- En el primer cuadrado, los cuatro triángulos ocupan las esquinas y dejan en el centro un cuadrado de lado $c$ sin cubrir. Por tanto, la región descubierta tiene un área $c^2$.
- En el segundo cuadrado, los cuatro triángulos se colocan en pares para formar dos rectángulos con lados $a$ y $b$. La región descubierta consiste en un cuadrado de lado $a$ y un cuadrado de lado $b$, por lo que su área es $a^2 + b^2$.

Los dos cuadrados grandes tienen la misma área, y los cuatro triángulos cubren la misma cantidad de superficie en cada uno. Por tanto, las regiones que quedan sin cubrir también tienen la misma área, de modo que $c^2 = a^2 + b^2$. Para $a = 3$ y $b = 4$, los cuadrados grandes tienen una longitud del lado $7$ y un área $49$. El área de los cuatro triángulos es $4 \cdot \dfrac{3 \cdot 4}{2} = 24$, por lo que el área descubierta es $49 - 24 = 25$, que es igual a $5^2$ y $9 + 16$.
:::
::::

:::esempio{titolo="Cálculo de un cateto"}
La ecuación $a^2 + b^2 = c^2$ permite calcular la longitud de un cateto si se conocen la hipotenusa y el otro cateto. Al restar $b^2$ a ambos miembros se obtiene $a^2 = c^2 - b^2$, por lo que
$$
a = \sqrt{c^2 - b^2} .
$$
Por ejemplo, en un triángulo rectángulo de hipotenusa $c = 13$ cm y un cateto de $b = 12$ cm, el otro cateto mide
$$
a = \sqrt{13^2 - 12^2} = \sqrt{169 - 144} = \sqrt{25} = 5\ \text{cm} .
$$
:::

:::attenzione
En general, $\sqrt{a^2 + b^2}$ difiere de $a + b$ y, por tanto, la longitud de la hipotenusa difiere de la suma de las longitudes de los catetos. Con catetos de $6$ cm y $8$ cm, la suma de las longitudes de los catetos es de $14$ cm, mientras que la hipotenusa es de $\sqrt{36 + 64} = \sqrt{100} = 10$ cm.
:::

:::definizione{#terne-pitagoriche titolo="Ternas pitagóricas"}
Una **terna pitagórica** es un conjunto de tres números naturales $a$, $b$ y $c$ tales que $a^2 + b^2 = c^2$. En términos simples, son las longitudes de los lados de un triángulo rectángulo cuyos tres lados tienen longitudes enteras. Las ternas más comunes son
$$
(3, 4, 5) , \qquad (5, 12, 13) , \qquad (8, 15, 17) .
$$
Por ejemplo, $(5, 12, 13)$ es una terna pitagórica porque $5^2 + 12^2 = 25 + 144 = 169$ y $13^2 = 169$. Al multiplicar los tres números de una terna por el mismo número natural distinto de cero, se obtiene otra terna, ya que los tres cuadrados quedan multiplicados por el mismo número. Por ejemplo, al multiplicar por $2$, la terna $(3, 4, 5)$ se convierte en $(6, 8, 10)$ y, en efecto, $36 + 64 = 100$. Estas ternas permiten reconocer la hipotenusa o un cateto sin calcular una raíz cuadrada.
:::

:::osservazione{#diagonale-altezza titolo="Diagonal de un rectángulo y altura de un triángulo isósceles"}
El teorema de Pitágoras se aplica siempre que una figura contiene un triángulo rectángulo.

- Una diagonal divide un rectángulo con base $b$ y altura $h$ en dos triángulos rectángulos con catetos $b$ y $h$. Por tanto, la diagonal tiene una longitud $d = \sqrt{b^2 + h^2}$. Un rectángulo con lados de $12$ cm y $5$ cm tiene una diagonal de $\sqrt{144 + 25} = \sqrt{169} = 13$ cm.
- La altura correspondiente a la base divide un triángulo isósceles en dos triángulos rectángulos. En cada uno, la hipotenusa es uno de los lados iguales y los catetos son la altura y la mitad de la base. Un triángulo isósceles con una base de $10$ cm y lados iguales de $13$ cm, por tanto, tiene una altura de $\sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$ cm y un área de $\dfrac{10 \cdot 12}{2} = 60\ \text{cm}^2$.
:::

## Circunferencias y círculos

:::definizione{#circonferenza-cerchio titolo="Circunferencias y círculos"}
Sean $O$ un punto del plano y $r$ una longitud. La **circunferencia** de centro $O$ y radio $r$ es la curva formada por todos los puntos del plano que están a una distancia $r$ de $O$. El **círculo** es la región delimitada por la circunferencia, incluida la propia circunferencia. En otras palabras, la circunferencia es el contorno y el círculo es la figura completa con su interior. Por ejemplo, el borde de una moneda es una circunferencia y su cara es un círculo.

Un segmento que une dos puntos de una circunferencia y pasa por su centro se llama diámetro. Su longitud es el doble del radio, $d = 2r$, por lo que una circunferencia de radio $3$ cm tiene un diámetro de $6$ cm.
:::

:::definizione{#pi-greco titolo="El número π y la longitud de la circunferencia"}
Si se mide la longitud de una circunferencia, por ejemplo con un hilo, y se divide entre su diámetro, se obtiene siempre el mismo número, sea cual sea la circunferencia. Este número se denota con la letra griega $\pi$ (pi) y es aproximadamente $3{,}14$. Su expansión decimal continúa para siempre sin repetirse periódicamente, por lo que $\pi$ es un número irracional, como $\sqrt{2}$ en el capítulo sobre potencias y raíces.

La longitud $C$ de la circunferencia es, por tanto, $\pi$ veces su diámetro:
$$
C = \pi \cdot d = 2\pi r .
$$
Por ejemplo, una circunferencia de radio $5$ cm tiene una longitud de $2 \cdot \pi \cdot 5 = 10\pi$ cm, es decir, aproximadamente $10 \cdot 3{,}14 = 31{,}4$ cm. Una rueda de bicicleta con un diámetro de $70$ cm se desplaza unos $3{,}14 \cdot 70 = 219{,}8$ cm en una vuelta completa.
:::

::::teorema{#area-cerchio titolo="Área de un círculo"}
Un círculo con radio $r$ tiene área
$$
A = \pi \cdot r^2 .
$$
Por ejemplo, un círculo con un radio de $10$ cm tiene un área $\pi \cdot 10^2 = 100\pi\ \text{cm}^2$, o aproximadamente $314\ \text{cm}^2$. Un círculo con un diámetro de $6$ cm tiene un radio de $3$ cm, por lo que su área es de $9\pi\ \text{cm}^2$, o aproximadamente $28{,}26\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="-3.60,0.95 -1.60,0.95 -1.61,1.15 -1.64,1.34 -1.69,1.53 -1.75,1.72 -1.84,1.89 -1.94,2.06 -2.05,2.22 -2.19,2.36;-3.60,0.95 -3.60,2.95 -3.80,2.94 -3.99,2.91 -4.18,2.86 -4.37,2.80 -4.54,2.71 -4.71,2.61 -4.87,2.50 -5.01,2.36;-3.60,0.95 -5.60,0.95 -5.59,0.75 -5.56,0.56 -5.51,0.37 -5.45,0.18 -5.36,0.01 -5.26,-0.16 -5.15,-0.32 -5.01,-0.46;-3.60,0.95 -3.60,-1.05 -3.40,-1.04 -3.21,-1.01 -3.02,-0.96 -2.83,-0.90 -2.66,-0.81 -2.49,-0.71 -2.33,-0.60 -2.19,-0.46;1.20,1.85 0.43,0.00 0.62,-0.07 0.81,-0.11 1.00,-0.14 1.20,-0.15 1.40,-0.14 1.59,-0.11 1.78,-0.07 1.97,0.00;2.73,1.85 1.97,0.00 2.15,-0.07 2.34,-0.11 2.53,-0.14 2.73,-0.15 2.93,-0.14 3.12,-0.11 3.31,-0.07 3.50,0.00;4.26,1.85 3.50,0.00 3.68,-0.07 3.87,-0.11 4.07,-0.14 4.26,-0.15 4.46,-0.14 4.65,-0.11 4.84,-0.07 5.03,0.00;5.79,1.85 5.03,0.00 5.21,-0.07 5.40,-0.11 5.60,-0.14 5.79,-0.15 5.99,-0.14 6.18,-0.11 6.37,-0.07 6.56,0.00" linee="-1.60,0.95 -1.61,1.12 -1.63,1.30 -1.67,1.47 -1.72,1.63 -1.79,1.80 -1.87,1.95 -1.96,2.10 -2.07,2.24 -2.19,2.36 -2.31,2.48 -2.45,2.59 -2.60,2.68 -2.75,2.76 -2.92,2.83 -3.08,2.88 -3.25,2.92 -3.43,2.94 -3.60,2.95 -3.77,2.94 -3.95,2.92 -4.12,2.88 -4.28,2.83 -4.45,2.76 -4.60,2.68 -4.75,2.59 -4.89,2.48 -5.01,2.36 -5.13,2.24 -5.24,2.10 -5.33,1.95 -5.41,1.80 -5.48,1.63 -5.53,1.47 -5.57,1.30 -5.59,1.12 -5.60,0.95 -5.59,0.78 -5.57,0.60 -5.53,0.43 -5.48,0.27 -5.41,0.10 -5.33,-0.05 -5.24,-0.20 -5.13,-0.34 -5.01,-0.46 -4.89,-0.58 -4.75,-0.69 -4.60,-0.78 -4.45,-0.86 -4.28,-0.93 -4.12,-0.98 -3.95,-1.02 -3.77,-1.04 -3.60,-1.05 -3.43,-1.04 -3.25,-1.02 -3.08,-0.98 -2.92,-0.93 -2.75,-0.86 -2.60,-0.78 -2.45,-0.69 -2.31,-0.58 -2.19,-0.46 -2.07,-0.34 -1.96,-0.20 -1.87,-0.05 -1.79,0.10 -1.72,0.27 -1.67,0.43 -1.63,0.60 -1.61,0.78 -1.60,0.95;-3.60,0.95 -1.60,0.95;-3.60,0.95 -2.19,2.36;-3.60,0.95 -3.60,2.95;-3.60,0.95 -5.01,2.36;-3.60,0.95 -5.60,0.95;-3.60,0.95 -5.01,-0.46;-3.60,0.95 -3.60,-1.05;-3.60,0.95 -2.19,-0.46;1.20,1.85 0.43,0.00 0.62,-0.07 0.81,-0.11 1.00,-0.14 1.20,-0.15 1.40,-0.14 1.59,-0.11 1.78,-0.07 1.97,0.00 1.20,1.85;1.97,0 2.73,1.85 2.55,1.91 2.36,1.96 2.16,1.99 1.97,2.00 1.77,1.99 1.58,1.96 1.38,1.91 1.20,1.85 1.97,0;2.73,1.85 1.97,0.00 2.15,-0.07 2.34,-0.11 2.53,-0.14 2.73,-0.15 2.93,-0.14 3.12,-0.11 3.31,-0.07 3.50,0.00 2.73,1.85;3.50,0 4.26,1.85 4.08,1.91 3.89,1.96 3.69,1.99 3.50,2.00 3.30,1.99 3.11,1.96 2.92,1.91 2.73,1.85 3.50,0;4.26,1.85 3.50,0.00 3.68,-0.07 3.87,-0.11 4.07,-0.14 4.26,-0.15 4.46,-0.14 4.65,-0.11 4.84,-0.07 5.03,0.00 4.26,1.85;5.03,0 5.79,1.85 5.61,1.91 5.42,1.96 5.22,1.99 5.03,2.00 4.83,1.99 4.64,1.96 4.45,1.91 4.26,1.85 5.03,0;5.79,1.85 5.03,0.00 5.21,-0.07 5.40,-0.11 5.60,-0.14 5.79,-0.15 5.99,-0.14 6.18,-0.11 6.37,-0.07 6.56,0.00 5.79,1.85;6.56,0 7.32,1.85 7.14,1.91 6.95,1.96 6.75,1.99 6.56,2.00 6.36,1.99 6.17,1.96 5.98,1.91 5.79,1.85 6.56,0" punti="-3.6,0.95,pieno,O" etichette="-2.75,0.55,r;3.35,-0.75,π · r;-0.2,0.85,r" xmin=-6 xmax=7.8 ymin=-1.4 ymax=3.4 titolo="Los $8$ sectores del círculo, con los vértices orientados alternativamente hacia arriba y hacia abajo, forman una figura parecida a un paralelogramo. Su altura es aproximadamente $r$ y su base mide aproximadamente la mitad de la longitud de la circunferencia, es decir, $\pi r$"}

:::dimostrazione
Se divide el círculo en $8$ sectores iguales y se colocan unos junto a otros alternando los vértices hacia arriba y hacia abajo. La figura resultante se asemeja a un paralelogramo. Su altura es aproximadamente el radio $r$ porque cada sector mide $r$ desde la punta hasta el arco. La mitad de los arcos forman su base, por lo que la base mide aproximadamente la mitad de la circunferencia, o $\dfrac{2\pi r}{2} = \pi r$. A medida que los sectores se estrechan, la figura se asemeja más a un rectángulo con base $\pi r$ y altura $r$, por lo que el área del círculo es $\pi r \cdot r = \pi r^2$.
:::
::::

## Unidades de medida

:::definizione{#unita-lunghezza titolo="Unidades de longitud"}
La unidad de longitud es el **metro**, denotado por m. Sus múltiplos y subdivisiones más comunes son el kilómetro (km), decímetro (dm), centímetro (cm) y milímetro (mm):
$$
1\ \text{km} = 1000\ \text{m} , \qquad 1\ \text{m} = 10\ \text{dm} = 100\ \text{cm} = 1000\ \text{mm} .
$$
En la sucesión km, hm (hectómetro), dam (decámetro), m, dm, cm, mm, cada unidad equivale a $10$ unidades de la siguiente. Para pasar a una unidad menor, se multiplica por $10$ en cada paso. Para pasar a una unidad mayor, se divide entre $10$ en cada paso. Por ejemplo, $3{,}5\ \text{m} = 350\ \text{cm}$, porque hay dos pasos de metros a centímetros y $3{,}5 \cdot 100 = 350$. Del mismo modo, $2400\ \text{m} = 2{,}4\ \text{km}$, porque hay tres pasos de metros a kilómetros y $\dfrac{2400}{1000} = 2{,}4$. Para calcular un perímetro o un área, se expresan todas las longitudes en la misma unidad.
:::

:::teorema{#unita-area titolo="Unidades de superficie"}
El área se mide en unidades cuadradas, como $\text{m}^2$, $\text{dm}^2$ y $\text{cm}^2$. En la sucesión de unidades de superficie, cada unidad equivale a $100$ unidades de la siguiente, por lo que se multiplica o se divide entre $100$ en cada paso.

Para ver por qué, se considera un cuadrado de $1$ dm de lado. Su lado mide $10$ cm, por lo que el cuadrado contiene $10$ filas de $10$ cuadrados de $1$ cm de lado, es decir, $10 \cdot 10 = 100$ cuadrados pequeños. Se tiene
$$
1\ \text{dm}^2 = 100\ \text{cm}^2 , \qquad 1\ \text{m}^2 = 100 \cdot 100\ \text{cm}^2 = 10\,000\ \text{cm}^2 .
$$
Por ejemplo, $2{,}5\ \text{m}^2 = 2{,}5 \cdot 10\,000\ \text{cm}^2 = 25\,000\ \text{cm}^2$ y $600\ \text{cm}^2 = \dfrac{600}{100}\ \text{dm}^2 = 6\ \text{dm}^2$. La superficie de los terrenos también se mide en hectáreas (ha). Una hectárea es el área de un cuadrado de lado $100$ m, o $100 \cdot 100 = 10\,000\ \text{m}^2$.
:::

:::attenzione
Un metro cuadrado no equivale a $100$ centímetros cuadrados. Un cuadrado de $1$ m de lado tiene un lado de $100$ cm, por lo que su área es $100 \cdot 100 = 10\,000\ \text{cm}^2$. El factor $100$ se aplica a longitudes medidas en metros y centímetros. Para las áreas, el factor se convierte en $100 \cdot 100$.
:::

## Cuerpos geométricos y volúmenes

:::definizione{#volume-parallelepipedo titolo="Volúmenes de cubos y prismas rectangulares"}
El **volumen** de un sólido mide el espacio que ocupa. Se mide contando los cubos unidad necesarios para llenarlo. Un cubo de $1$ cm de arista tiene un volumen de un centímetro cúbico, que se escribe $1\ \text{cm}^3$.

Un **prisma** rectangular es un sólido con seis caras rectangulares, como una caja de zapatos. Las longitudes de las tres aristas que concurren en un vértice son sus dimensiones $a$, $b$ y $c$. Un cubo es un prisma rectangular cuyas aristas miden todas $l$. Sus volúmenes son
$$
V_{\text{prisma rectangular}} = a \cdot b \cdot c , \qquad V_{\text{cubo}} = l \cdot l \cdot l = l^3 .
$$
La fórmula se obtiene contando cubos. Un prisma rectangular con dimensiones de $4$ cm, $3$ cm y $2$ cm tiene $4 \cdot 3 = 12$ cubos en su base y contiene $2$ capas idénticas, por lo que su volumen es $12 \cdot 2 = 24\ \text{cm}^3$. Un cubo de $5$ cm de arista tiene un volumen de $5 \cdot 5 \cdot 5 = 125\ \text{cm}^3$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.35,1.05 5.35,3.05 1.35,3.05 0,2" linee="0,0 4,0 4,2 0,2 0,0;0,2 1.35,3.05 5.35,3.05 4,2;4,0 5.35,1.05 5.35,3.05" segmenti="1,0,1,2;2,0,2,2;3,0,3,2;0,1,4,1;1,2,2.35,3.05;2,2,3.35,3.05;3,2,4.35,3.05;0.45,2.35,4.45,2.35;0.90,2.70,4.90,2.70;4.45,0.35,4.45,2.35;4.90,0.70,4.90,2.70;4,1,5.35,2.05" etichette="1.55,-0.5,4 cm;5.05,0.25,3 cm;-1.05,0.9,2 cm" xmin=-1.3 xmax=6.2 ymin=-0.9 ymax=3.4 titolo="Un prisma rectangular de dimensiones $4$ cm, $3$ cm y $2$ cm consta de $2$ capas de $4 \cdot 3 = 12$ cubos de $1$ cm de arista, por lo que su volumen es $24\ \text{cm}^3$"}

:::

:::teorema{#volume-cilindro titolo="Volumen de un cilindro"}
Un **cilindro** es un sólido con dos bases circulares paralelas congruentes, como una lata. Si el radio de su base es $r$ y su altura es $h$, su volumen es el producto del área de la base por la altura:
$$
V = \pi \cdot r^2 \cdot h .
$$
Esta es la misma fórmula que para un prisma rectangular, donde $a \cdot b$ es el área de la base y $c$ es la altura, porque en ambos sólidos cada sección transversal paralela a la base es congruente con ella. Por ejemplo, un cilindro con radio $3$ cm y altura $10$ cm tiene volumen $\pi \cdot 3^2 \cdot 10 = 90\pi\ \text{cm}^3$, o aproximadamente $282{,}6\ \text{cm}^3$.
:::

:::osservazione{#volumi-e-litri titolo="Unidades de volumen y litros"}
En la sucesión de unidades de volumen, cada unidad equivale a $1000$ unidades de la siguiente porque un cubo de $1$ dm de arista contiene $10 \cdot 10 \cdot 10 = 1000$ cubos de $1$ cm de arista. Por tanto, $1\ \text{dm}^3 = 1000\ \text{cm}^3$ y $1\ \text{m}^3 = 1000\ \text{dm}^3$. La capacidad de un contenedor se mide en litros, y un litro es el volumen de un decímetro cúbico:
$$
1\ \text{litro} = 1\ \text{dm}^3 = 1000\ \text{cm}^3 , \qquad 1\ \text{m}^3 = 1000\ \text{litros} .
$$
Por ejemplo, un tanque con forma de prisma rectangular con dimensiones de $2$ m, $1$ m y $0{,}5$ m tiene un volumen $2 \cdot 1 \cdot 0{,}5 = 1\ \text{m}^3$ y, por tanto, contiene $1000$ litros de agua.
:::
