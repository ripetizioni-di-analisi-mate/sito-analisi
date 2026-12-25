---
titolo: "Geometría plana y del espacio"
sommario: "Ángulos, triángulos y teorema de Pitágoras, perímetros y áreas de figuras planas, circunferencias y círculos, semejanza, áreas y volúmenes de cuerpos geométricos y nociones de coordenadas cartesianas, con métodos para resolver con rapidez preguntas de geometría en oposiciones."
---

## Ángulos

:::definizione{#angolo titolo="Ángulos y su medida"}
Un **ángulo** es cualquiera de las dos regiones del plano delimitado por dos rayos con un punto final común. El punto final es el **vértice**, y los rayos son los **lados**. Los ángulos se miden en grados. Un lanzamiento completo barre todo el avión alrededor del vértice y mide $360^\circ$. Esto da las medidas de los ángulos más comunes:

- Un ángulo recto tiene lados que forman una **recta**. Es medio lanzamiento completo y mide $180^\circ$.
- Un ángulo **recto** es la mitad de un ángulo llano y mide $90^\circ$.
- Un ángulo es **agudo** si mide más de cero grados y menos de $90^\circ$, y es **obtuso** si mide más de $90^\circ$ y menos de $180^\circ$.

Medir ángulos en grados nos permite trabajar con ellos como números. Por ejemplo, en $20$ minutos la manecilla de un reloj gira a través de $\dfrac{20}{60} \cdot 360^\circ = 120^\circ$ porque hace un lanzamiento completo en $60$ minutos.
:::

:::definizione{#angoli-complementari-supplementari titolo="Ángulos complementarios y suplementarios"}
Dos ángulos son **complementarios** si sus medidas suman $90^\circ$ y **suplementarios** si sus medidas suman $180^\circ$. Así, un ángulo $\alpha$ tiene el complemento $90^\circ - \alpha$ y el suplemento $180^\circ - \alpha$. El complemento de $35^\circ$ es $55^\circ$, y el suplemento de $35^\circ$ es $145^\circ$. Estas dos definiciones surgen en casi todas las preguntas sobre ángulos porque nos permiten encontrar un ángulo desconocido de uno conocido. El suplemento de un ángulo agudo excede su complemento en $90^\circ$ porque $(180^\circ - \alpha) - (90^\circ - \alpha) = 90^\circ$.
:::

:::teorema{#angoli-opposti-al-vertice titolo="Ángulos opuestos por el vértice"}
Dos líneas que se cruzan en un punto forman cuatro ángulos. Dos ángulos cuyos lados son rayos opuestos en pares se llaman **ángulos opuestos por el vértice** y tienen medidas iguales. Cada uno es complementario al mismo ángulo adyacente $\beta$, y, por tanto, ambos miden $180^\circ - \beta$. Si uno de los cuatro ángulos mide $50^\circ$, los otros miden $130^\circ$, $50^\circ$ y $130^\circ$.

::grafico{assi=0 uguale=1 linee="-2.82,-1.03 2.82,1.03;1.72,-2.46 -1.72,2.46;0.52,0.19 0.49,0.26 0.44,0.32 0.39,0.38 0.34,0.44 0.27,0.48 0.2,0.51 0.13,0.53 0.05,0.55 -0.03,0.55 -0.1,0.54 -0.18,0.52 -0.25,0.49 -0.32,0.45;-0.52,-0.19 -0.49,-0.26 -0.44,-0.32 -0.39,-0.38 -0.34,-0.44 -0.27,-0.48 -0.2,-0.51 -0.13,-0.53 -0.05,-0.55 0.03,-0.55 0.1,-0.54 0.18,-0.52 0.25,-0.49 0.32,-0.45;-0.4,0.57 -0.48,0.51 -0.55,0.43 -0.61,0.35 -0.65,0.26 -0.68,0.16 -0.7,0.06 -0.7,-0.04 -0.69,-0.14 -0.66,-0.24;0.4,-0.57 0.48,-0.51 0.55,-0.43 0.61,-0.35 0.65,-0.26 0.68,-0.16 0.7,-0.06 0.7,0.04 0.69,0.14 0.66,0.24" etichette="0.2,0.85,α;-0.4,-1.05,α;-1.05,0.2,β;0.85,-0.4,β" xmin=-3.2 xmax=3.2 ymin=-2.6 ymax=2.6 titolo="Cada ángulo marcado con $\alpha$ es suplementario a cada uno de los dos ángulos adyacentes marcados con $\beta$."}

:::

::::teorema{#rette-parallele-trasversale titolo="Rectas paralelas cortadas por una transversal"}
Dos rectas paralelas $r$ y $s$ cruzadas por una tercera línea $t$, llamada **transversal**, forman ocho ángulos. Estos ángulos tienen las siguientes relaciones:

- Los **ángulos interiores alternos**, que se encuentran entre las rectas paralelas y en lados opuestos de la transversal, tienen medidas iguales.
- Los **ángulos correspondientes**, que ocupan la misma posición con relación a $r$ y con relación a $s$, tienen medidas iguales.
- Los **ángulos interiores del mismo lado**, que se encuentran entre las rectas paralelas y en el mismo lado de la transversal, son complementarios.

Los ocho ángulos tienen, por tanto, como máximo dos medidas distintas, $\alpha$ y $180^\circ - \alpha$. Si el ángulo que forma la sección transversal con $r$ es $60^\circ$, cada ángulo en la figura mide $60^\circ$ u $120^\circ$.

::grafico{assi=0 uguale=1 linee="-3,0 4,0;-3,2 4,2;-0.75,-1.3 1.91,3.3;0.45,0 0.44,0.07 0.43,0.13 0.41,0.2 0.37,0.25 0.33,0.31 0.28,0.35 0.23,0.39;0.7,2 0.71,1.93 0.72,1.87 0.75,1.8 0.78,1.75 0.82,1.69 0.87,1.65 0.93,1.61;1.6,2 1.6,2.07 1.58,2.13 1.56,2.2 1.53,2.25 1.48,2.31 1.44,2.35 1.38,2.39;0.3,0.52 0.22,0.56 0.15,0.58 0.06,0.6 -0.02,0.6 -0.1,0.59 -0.19,0.57 -0.26,0.54 -0.34,0.5 -0.4,0.45 -0.46,0.39 -0.51,0.32 -0.55,0.24 -0.58,0.17 -0.59,0.08 -0.6,0" etichette="0.6,0.12,α;0.15,1.65,α;1.7,2.15,α;-0.75,0.5,β;4.1,-0.1,r;4.1,1.9,s;2.01,3.2,t" xmin=-3.2 xmax=4.6 ymin=-1.5 ymax=3.5 titolo="Dos líneas paralelas $r$ y $s$ están cortadas por la transversal $t$. Los tres ángulos marcados $\alpha$ son iguales porque son ángulos alternos interiores o correspondientes. Los ángulos $\alpha$ y $\beta$ son suplementarios"}

:::dimostrazione
La traducción $r$ sobre $s$ a lo largo de los ángulos de conservación transversales, y, por tanto, los ángulos correspondientes son iguales. Un ángulo interior alternativo es vertical a un ángulo correspondiente, y, por tanto, también tiene la misma medida. De dos ángulos interiores del mismo lado, uno es suplementario a un ángulo adyacente que es interior alterno al otro. Los dos ángulos interiores del mismo lado suman, por tanto, $180^\circ$.
:::
::::

## Triángulos y polígonos

::::teorema{#somma-angoli-triangolo titolo="Suma de los ángulos interiores de un triángulo"}
Los ángulos interiores de cada triángulo suman $180^\circ$. Dados dos ángulos, hallar el tercero por resta. En un triángulo con ángulos de $48^\circ$ y $77^\circ$, el tercer ángulo mide $180^\circ - 48^\circ - 77^\circ = 55^\circ$.

:::dimostrazione
Extraer la línea a través del vértice $C$ paralelo al lado $AB$. Los ángulos que forma con los lados $CA$ y $CB$ son alternados interiormente con el ángulo $\alpha$ en $A$ y el ángulo $\beta$ en $B$, y, por tanto, sus medidas son $\alpha$ y $\beta$. Junto con el ángulo $\gamma$ en $C$, forman un ángulo recto. $\alpha + \beta + \gamma = 180^\circ$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6.5,0 2.2,4" linee="0.7,0 0.69,0.11 0.67,0.21 0.63,0.31 0.57,0.4 0.51,0.48 0.43,0.55 0.34,0.61;5.99,0.48 5.92,0.39 5.87,0.3 5.83,0.21 5.81,0.1 5.8,0;1.5,4 1.51,3.89 1.53,3.79 1.57,3.69 1.63,3.6 1.69,3.52 1.77,3.45 1.86,3.39;2.71,3.52 2.78,3.61 2.83,3.7 2.87,3.79 2.89,3.9 2.9,4;1.98,3.61 2.04,3.58 2.11,3.56 2.17,3.55 2.24,3.55 2.3,3.56 2.37,3.58 2.43,3.61 2.48,3.65 2.53,3.69" segmenti="-1.2,4,6.5,4" etichette="0.85,0.2,α;5.55,0.2,β;1.05,3.55,α;3.05,3.55,β;2.05,3.2,γ;-0.4,-0.4,A;6.6,-0.4,B;2.1,4.25,C" xmin=-1.5 xmax=7.2 ymin=-0.8 ymax=4.7 titolo="La recta discontinua pasa por $C$ y es paralela a $AB$. Los ángulos que forma con los lados $CA$ y $CB$ son alternos internos de $\alpha$ y $\beta$, por lo que en $C$ se tiene $\alpha + \gamma + \beta = 180^\circ$."}

::::

:::definizione{#classificazione-triangoli titolo="Clasificación de triángulos"}
Según sus lados, un triángulo es **equilátero** si los tres lados miden lo mismo, **isósceles** si al menos dos miden lo mismo y **escaleno** si los tres tienen medidas distintas. Según sus ángulos, es **acutángulo** si tiene tres ángulos agudos, **rectángulo** si tiene un ángulo recto y **obtusángulo** si tiene un ángulo obtuso. En un triángulo rectángulo, los dos lados que forman el ángulo recto son los **catetos** y el lado opuesto es la **hipotenusa**.

Ambas clasificaciones dan información sobre los ángulos. En un triángulo isósceles los ángulos de base son iguales, y, por tanto, si el ángulo de vértice mide $40^\circ$, cada ángulo de base mide $\dfrac{180^\circ - 40^\circ}{2} = 70^\circ$. En un triángulo equilátero los tres ángulos son iguales y, por tanto, miden $60^\circ$ cada uno. En un triángulo rectángulo, los dos ángulos agudos son complementarios.
:::

:::teorema{#somma-angoli-poligono titolo="Suma de los ángulos interiores de un polígono"}
En un polígono convexo con $n$ lados, los ángulos interiores se suman a
$$
(n - 2) \cdot 180^\circ .
$$
Las diagonales dibujadas a partir de un vértice dividen el polígono en $n - 2$ triángulos. Juntos, los ángulos de estos triángulos forman los ángulos del polígono. Los ángulos interiores de un hexágono suman $4 \cdot 180^\circ = 720^\circ$. En un polígono **regular**, todos los lados son iguales y todos los ángulos son iguales, y, por tanto, cada medida de ángulo interior $\dfrac{(n - 2) \cdot 180^\circ}{n}$. En un hexágono regular esto da $\dfrac{720^\circ}{6} = 120^\circ$.

::grafico{assi=0 uguale=1 poligoni="0,2 -1.9,0.62 -1.18,-1.62 1.18,-1.62 1.9,0.62" segmenti="0,2,-1.18,-1.62;0,2,1.18,-1.62" etichette="-1.3,0.35,1;-0.15,-0.9,2;1.05,0.35,3" xmin=-2.6 xmax=2.6 ymin=-2.1 ymax=2.4 titolo="Las dos diagonales de un vértice dividen el pentágono en $5 - 2 = 3$ triángulos, por lo que sus ángulos interiores suman $3 \cdot 180^\circ = 540^\circ$."}

:::

:::osservazione{#angoli-esterni titolo="Ángulos exteriores de un polígono"}
En cada vértice, el ángulo exterior es suplementario al ángulo interior. Los ángulos exteriores de un polígono convexo suman $360^\circ$ independientemente del número de lados, dado que $n \cdot 180^\circ - (n - 2) \cdot 180^\circ = 360^\circ$. En un polígono regular, cada ángulo exterior mide $\dfrac{360^\circ}{n}$. Esta relación da el número de lados de un polígono regular cuando se conoce su ángulo interior. Si el ángulo interior es $150^\circ$, el ángulo exterior es $30^\circ$, y, por tanto, el polígono tiene $\dfrac{360}{30} = 12$ lados.
:::

## teorema de Pitágoras

:::teorema{#teorema-di-pitagora titolo="teorema de Pitágoras"}
En un triángulo rectángulo con patas $a$ y $b$ e hipotenusa $c$,
$$
a^2 + b^2 = c^2 .
$$
Geométricamente, el área del cuadrado en la hipotenusa es igual a la suma de las áreas de los cuadrados en las patas. El teorema nos permite encontrar un lado de un triángulo rectángulo cuando se conocen los otros dos:
$$
c = \sqrt{a^2 + b^2},
\qquad
a = \sqrt{c^2 - b^2} .
$$
Con las patas $6$ y $8$, la hipotenusa es $\sqrt{36 + 64} = \sqrt{100} = 10$. Con la hipotenusa $17$ y una pata $8$, la otra pata es $\sqrt{289 - 64} = \sqrt{225} = 15$. La hipotenusa es siempre el lado más largo, lo que proporciona una rápida comprobación del resultado.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,-4 0,-4;0,0 0,3 -3,3 -3,0;4,0 0,3 3,7 7,4" linee="0,0 4,0 0,3 0,0;0.35,0 0.35,0.35 0,0.35" etichette="1.6,-2.2,16;-1.75,1.3,9;3.2,3.4,25;1.8,0.25,4;0.15,1.3,3;2.15,1.75,5" xmin=-3.5 xmax=7.5 ymin=-4.5 ymax=7.5 titolo="El triángulo rectángulo tiene catetos $3$ y $4$ e hipotenusa $5$. El cuadrado sobre la hipotenusa tiene área $25$, igual a la suma $9 + 16$ de las áreas de los cuadrados sobre los catetos."}

:::

:::attenzione
La hipotenusa *no* es la suma de los catetos. Con las patas $3$ y $4$, su suma es $7$, mientras que la hipotenusa es $\sqrt{9 + 16} = 5$. De manera similar, $\sqrt{a^2 + b^2}$ difiere de $a + b$ cuando $a$ y $b$ son positivos. Una elección de respuesta igual a la suma de las patas refleja este error.
:::

:::osservazione{#terne-pitagoriche titolo="Ternas pitagóricas"}
Una **terna pitagórica** es un triple de números enteros $a$, $b$, $c$ que satisfacen $a^2 + b^2 = c^2$. Los que se presentan con mayor frecuencia en los exámenes son
$$
(3, 4, 5),
\qquad
(5, 12, 13),
\qquad
(8, 15, 17),
\qquad
(7, 24, 25),
$$
junto con sus múltiplos, pues multiplicar los tres números por el mismo factor conserva la igualdad. Por ejemplo, $(6, 8, 10)$ y $(9, 12, 15)$ son múltiplos de $(3, 4, 5)$. Reconocer un triple salva tomando una raíz cuadrada. Un triángulo rectángulo con patas $15$ y $20$ tiene hipotenusa $25$ porque sus patas son $5 \cdot 3$ y $5 \cdot 4$.
:::

:::teorema{#triangoli-rettangoli-particolari titolo="Triángulos rectángulos con ángulos de 45°, 30° y 60°"}
Los triángulos rectángulos con ángulos agudos de $45^\circ$, o con ángulos agudos de $30^\circ$ y $60^\circ$, tienen relaciones laterales fijas que siguen del teorema de Pitágoras.

- Una diagonal divide un cuadrado con una longitud lateral $l$ en dos triángulos rectángulos isósceles con ángulos agudos de $45^\circ$. La hipotenusa, que es la diagonal del cuadrado, es $d = \sqrt{l^2 + l^2} = l\sqrt{2}$.
- Una altitud divide un triángulo equilátero de longitud lateral $l$ en dos triángulos rectángulos con ángulos de $30^\circ$ y $60^\circ$. La pata opuesta al ángulo $30^\circ$ es la mitad de la hipotenusa, o $\dfrac{l}{2}$, y la otra pata, que es la altitud del triángulo equilátero, es $h = \sqrt{l^2 - \dfrac{l^2}{4}} = \dfrac{l\sqrt{3}}{2}$.

Así, un cuadrado con longitud lateral $5$ tiene diagonal $5\sqrt{2} \approx 7{,}07$, y un triángulo equilátero con longitud lateral $8$ tiene altitud $4\sqrt{3} \approx 6{,}93$. Esto también da el área del triángulo equilátero, $\dfrac{l \cdot h}{2} = \dfrac{l^2\sqrt{3}}{4}$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,3 0,3" linee="0,0 3,0 3,3 0,3 0,0;0,0 3,3;0.42,0.42 0.35,0.49 0.27,0.53 0.19,0.57 0.09,0.59 0,0.6;2.4,3 2.41,2.91 2.43,2.81 2.47,2.73 2.51,2.65 2.58,2.58" etichette="1.35,-0.4,l;3.15,1.4,l;1.65,1.25,d;0.12,0.75,45°;1.75,2.6,45°" xmin=-0.6 xmax=3.8 ymin=-0.7 ymax=3.4 titolo="La diagonal divide el cuadrado de lado $l$ en dos triángulos rectángulos isósceles con ángulos agudos de $45^\circ$. Por el teorema de Pitágoras, $d = l\sqrt{2}$"}

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,3.46" linee="0,0 4,0 2,3.46 0,0;2,0.3 1.7,0.3 1.7,0;0.6,0 0.59,0.09 0.57,0.18 0.54,0.26 0.5,0.34 0.44,0.41 0.37,0.47 0.3,0.52;1.65,2.86 1.73,2.82 1.82,2.79 1.91,2.77 2,2.76" segmenti="2,0,2,3.46" etichette="0.7,0.15,60°;1.65,2.55,30°;2.15,1.6,h;0.55,1.95,l;3.15,1.95,l" xmin=-0.6 xmax=4.6 ymin=-0.7 ymax=3.9 titolo="La altura divide el triángulo equilátero de lado $l$ en dos triángulos rectángulos con ángulos de $30^\circ$ y $60^\circ$. El cateto menor es $\dfrac{l}{2}$ y la altura es $h = \dfrac{l\sqrt{3}}{2}$"}

:::

## Cuadriláteros, perímetros y áreas

:::definizione{#quadrilateri titolo="Cuadriláteros"}
Un **cuadrilátero** es un polígono con cuatro lados. Sus ángulos interiores suman $360^\circ$. Los siguientes cuadriláteros aparecen en las preguntas del examen:

- Un **trapecio** tiene un par de lados paralelos llamados bases.
- Un **paralelogramo** tiene lados opuestos que son paralelos e iguales en longitud. Sus diagonales se bisecan entre sí.
- Un **rectángulo** es un paralelogramo con cuatro ángulos rectos.
- Un **rombo** es un paralelogramo con cuatro lados iguales. Sus diagonales son perpendiculares.
- Un **cuadrado** es un rectángulo con cuatro lados iguales, y, por tanto, también es un rombo.

Las propiedades de las diagonales nos permiten construir triángulos rectángulos. En un rombo con diagonales $16$ y $12$, las semidiagonales $8$ y $6$ son las patas de un triángulo rectángulo cuya hipotenusa es un lado del rombo. La longitud lateral es, por tanto, $10$.
:::

:::teorema{#aree-poligoni titolo="Perímetros y áreas de polígonos"}
El **perímetro** de un polígono es la suma de sus longitudes laterales. Su **área** mide la región que encierra. Sea $b$ una base, $h$ la altura con relación a esa base, $l$ una longitud lateral, $D$ y $d$ las longitudes diagonales, y $B$ y $b$ las bases de un trapezoide. Entonces
$$
\begin{aligned}
\text{rectángulo: } & A = b \cdot h, \qquad 2p = 2\,(b + h) \\[6pt]
\text{cuadrado: } & A = l^2, \qquad 2p = 4\,l \\[6pt]
\text{paralelogramo: } & A = b \cdot h \\[6pt]
\text{triángulo: } & A = \frac{b \cdot h}{2} \\[6pt]
\text{rombo: } & A = \frac{D \cdot d}{2} \\[6pt]
\text{trapecio: } & A = \frac{(B + b) \cdot h}{2}
\end{aligned}
$$
El símbolo $2p$ denota el perímetro, y $p$ el semiperímetro. Todas las fórmulas siguen la fórmula de un rectángulo. Un triángulo tiene la mitad del área de un paralelogramo con la misma base y altura, y un rombo tiene la mitad del área del rectángulo cuyos lados tienen las longitudes de sus diagonales. Un trapezoide con bases $10$ y $6$ y altura $4$ tiene área $\dfrac{16 \cdot 4}{2} = 32$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 4.5,2.5 1,2.5;8.1,1.25 9.5,3.25 10.9,1.25 9.5,-0.75" segmenti="1,2.5,1,0;8.1,1.25,10.9,1.25;9.5,3.25,9.5,-0.75" linee="1.25,0 1.25,0.25 1,0.25" etichette="2.8,-0.45,B;2.6,2.7,b;1.15,1.1,h;10.2,1.45,d;9.65,2.2,D" xmin=-0.5 xmax=11.5 ymin=-1.1 ymax=3.6 titolo="A la izquierda, un trapecio con bases $B$ y $b$ y altura $h$ tiene área $\dfrac{(B + b) \cdot h}{2}$. A la derecha, un rombo con diagonales $D$ y $d$ tiene área $\dfrac{D \cdot d}{2}$"}

:::

:::osservazione{#unita-di-superficie titolo="Unidades de área"}
El área se mide en unidades cuadradas. Moviéndose hacia abajo a la siguiente unidad métrica más pequeña de longitud multiplica la medida numérica del área por $100$. En este caso, $1\ \text{m} = 100\ \text{cm}$, se tiene
$$
1\ \text{m}^2 = 100\ \text{cm} \cdot 100\ \text{cm} = 10\,000\ \text{cm}^2 .
$$
De la misma manera, $1\ \text{km}^2 = 1\,000\,000\ \text{m}^2$ y $1\ \text{m}^3 = 1\,000\,000\ \text{cm}^3$. Por tanto, un área de $3{,}5\ \text{m}^2$ es $35\,000\ \text{cm}^2$. Vea el tema sobre unidades de medida para otras conversiones.
:::

:::attenzione
El perímetro y el área *no* varían juntos. Un rectángulo $9 \times 1$ y un cuadrado $5 \times 5$ tienen el mismo perímetro, $20$, pero sus áreas son $9$ y $25$. Dos figuras con el mismo perímetro pueden tener áreas muy diferentes, y viceversa.
:::

## Circunferencias y círculos

:::teorema{#circonferenza-e-cerchio titolo="Longitud de la circunferencia y área del círculo"}
La **circunferencia** de centro $O$ y radio $r$ es el conjunto de los puntos del plano que distan $r$ de $O$. El **disco** es la región encerrada por ese círculo. El diámetro es $d = 2r$. Deje que $\pi \approx 3{,}14$ denote la relación de circunferencia a diámetro, que es el mismo para cada círculo. Entonces
$$
C = 2\pi r = \pi d,
\qquad
A = \pi r^2 .
$$
Con $\pi \approx 3{,}14$, un círculo de $5$ cm de radio tiene $10\pi \approx 31{,}4$ cm de circunferencia y $25\pi \approx 78{,}5\ \text{cm}^2$ de área. Dada la circunferencia, divida por $2\pi$ para encontrar el radio y luego calcular el área. Con $C = 12\pi$, esto da $r = 6$ y $A = 36\pi$. La fórmula del área requiere el radio, y, por tanto, dividir a la mitad un diámetro dado antes de cuadrarlo.
:::

:::teorema{#arco-e-settore titolo="Arcos y sectores"}
Un **ángulo central** $\alpha$, cuyo vértice está en el centro, determina un **arco** en el círculo y un **sector** del disco. El arco y el sector constituyen cada uno la fracción $\dfrac{\alpha}{360^\circ}$ de la circunferencia completa y el área, respectivamente:
$$
\ell = \frac{\alpha}{360^\circ} \cdot 2\pi r,
\qquad
A_{\text{sector}} = \frac{\alpha}{360^\circ} \cdot \pi r^2 .
$$
Ambas fórmulas expresan proporciones. La longitud del arco es a la circunferencia como $\alpha$ es a $360^\circ$. Con $r = 6$ y $\alpha = 60^\circ$, la fracción es $\dfrac{1}{6}$, y, por tanto, la longitud del arco es $2\pi$ y el sector tiene área $6\pi$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6" linee="3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 -3,0 -2.99,-0.26 -2.95,-0.52 -2.9,-0.78 -2.82,-1.03 -2.72,-1.27 -2.6,-1.5 -2.46,-1.72 -2.3,-1.93 -2.12,-2.12 -1.93,-2.3 -1.72,-2.46 -1.5,-2.6 -1.27,-2.72 -1.03,-2.82 -0.78,-2.9 -0.52,-2.95 -0.26,-2.99 0,-3 0.26,-2.99 0.52,-2.95 0.78,-2.9 1.03,-2.82 1.27,-2.72 1.5,-2.6 1.72,-2.46 1.93,-2.3 2.12,-2.12 2.3,-1.93 2.46,-1.72 2.6,-1.5 2.72,-1.27 2.82,-1.03 2.9,-0.78 2.95,-0.52 2.99,-0.26 3,0;0,0 3,0;0,0 1.5,2.6;0.6,0 0.59,0.09 0.57,0.18 0.54,0.26 0.5,0.34 0.44,0.41 0.37,0.47 0.3,0.52" punti="0,0,pieno,O" etichette="1.3,-0.35,r;0.65,0.25,α;2.85,2.0,arco" xmin=-3.4 xmax=3.6 ymin=-3.4 ymax=3.4 titolo="El ángulo central $\alpha$ determina un arco y un sector. Cuando $\alpha = 60^\circ$, su longitud y área son $\dfrac{60}{360} = \dfrac{1}{6}$ de la circunferencia completa y área del disco, respectivamente"}

:::

## Semejanza

:::definizione{#similitudine titolo="Figuras semejantes y factores de escala"}
Dos figuras son **semejantes** si una es una ampliación o una reducción de la otra. Los ángulos correspondientes son iguales, y los lados correspondientes son proporcionales. La relación constante $k$ de las longitudes laterales correspondientes se denomina **factor de escala**. Los perímetros, las alturas y todas las demás longitudes correspondientes también tienen una relación $k$. Dos triángulos con dos pares iguales de ángulos correspondientes son similares. Sus terceros ángulos son iguales también porque los ángulos en cada triángulo suman $180^\circ$. Si un triángulo tiene lados $3$, $4$ y $5$, y el lado más corto de un triángulo similar es $6$, entonces $k = 2$ y sus otros lados son $8$ y $10$. Una escala de mapa es un factor de escala, como se discute en el tema de proporciones.
:::

:::teorema{#rapporto-aree-volumi titolo="Razones de áreas y volúmenes de figuras semejantes"}
Si dos cifras son similares con el factor de escala $k$, la relación de sus áreas es $k^2$ y, para los sólidos, la relación de sus volúmenes es $k^3$. Un área es un producto de dos longitudes, cada una multiplicada por $k$, mientras que un volumen es un producto de tres longitudes. Duplicar el lado de un cuadrado multiplica su área por $4$. Duplicar el borde de un cubo multiplica su volumen por $8$. Aumentar cada dimensión en $10\%$ multiplica el área en $1{,}1^2 = 1{,}21$, un aumento de $21\%$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 0,2;5,0 11,0 5,4" linee="0.3,0 0.3,0.3 0,0.3;5.3,0 5.3,0.3 5,0.3" etichette="1.4,-0.45,3;-0.4,0.9,2;7.9,-0.45,6;4.6,1.9,4" xmin=-0.8 xmax=11.6 ymin=-0.9 ymax=4.4 titolo="Dos triángulos semejantes con razón de semejanza $k = 2$. Sus lados se duplican y sus áreas pasan de $3$ a $12$, es decir, se multiplican por $k^2 = 4$"}

:::

:::osservazione{#cambio-di-una-dimensione titolo="Modificación de una sola dimensión"}
Cambiar una sola dimensión generalmente no preserva la similitud. Cómo cambia el área o el volumen depende de cómo esa dimensión entra en la fórmula. Si el área o volumen es proporcional a una potencia de la dimensión, eleve su factor de escala a esa misma potencia. En un rectángulo, doblar la base mientras se mantiene la altura fija duplica el área. El radio se eleva al cuadrado en las fórmulas de volumen para un cilindro y un cono, y, por tanto, duplicar el radio mientras se mantiene la altura fija multiplica el volumen por $4$. Duplicar la altura mientras se mantiene el radio fijo duplica el volumen.
:::

## Áreas y volúmenes de cuerpos geométricos

:::teorema{#prismi titolo="Cubos, prismas rectangulares y otros prismas"}
Un **prisma derecho** tiene dos bases poligonales paralelas y caras laterales rectangulares. Su superficie lateral es el perímetro de la base por la altura. Agregar las áreas de las dos bases da su área de superficie total. Su volumen es el área base por la altura:
$$
S_{\text{lat}} = 2p \cdot h,
\qquad
S_{\text{tot}} = S_{\text{lat}} + 2\,A_{\text{base}},
\qquad
V = A_{\text{base}} \cdot h .
$$
Un **prisma rectangular** con dimensiones $a$, $b$ y $c$ es un prisma con una base rectangular, y, por tanto, su volumen es $V = a \cdot b \cdot c$ y su área de superficie total es $2\,(ab + bc + ac)$. Un **cubo** con una longitud de borde $l$ tiene seis caras cuadradas, y, por tanto, $S_{\text{tot}} = 6\,l^2$ y $V = l^3$. Un prisma rectangular con dimensiones $5 \times 4 \times 3$ tiene volumen $60$ y área de superficie total $2\,(20 + 12 + 15) = 94$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Diagonales de prismas rectangulares y cubos"}
La diagonal espacial de un prisma rectangular con dimensiones $a$, $b$ y $c$ tiene longitud
$$
d = \sqrt{a^2 + b^2 + c^2} .
$$
La fórmula sigue aplicando el teorema de Pitágoras dos veces. La diagonal de la base es $e = \sqrt{a^2 + b^2}$. La diagonal espacial es la hipotenusa de un triángulo rectángulo con patas $e$ y $c$, y, por tanto, $d = \sqrt{e^2 + c^2} = \sqrt{a^2 + b^2 + c^2}$. Para un cubo con longitud de borde $l$, esto da $d = l\sqrt{3}$. Un prisma rectangular con dimensiones $12 \times 4 \times 3$ tiene una diagonal espacial $\sqrt{144 + 16 + 9} = \sqrt{169} = 13$.

::grafico{assi=0 uguale=1 poligoni="0,0 5.2,0.9 5.2,2.9" linee="0,0 4,0 4,2 0,2 0,0;0,2 1.2,2.9 5.2,2.9 4,2;4,0 5.2,0.9 5.2,2.9;0,0 5.2,2.9" segmenti="0,0,1.2,0.9;1.2,0.9,5.2,0.9;1.2,0.9,1.2,2.9;0,0,5.2,0.9" etichette="1.9,-0.4,a;4.75,0.25,b;5.35,1.8,c;2.3,1.55,d;2.9,0.2,e" xmin=-0.5 xmax=6 ymin=-0.7 ymax=3.3 titolo="En el prisma rectangular con dimensiones $a$, $b$ y $c$, la diagonal $e$ de la base tiene una longitud $\sqrt{a^2 + b^2}$. El triángulo sombreado es un triángulo rectángulo, por lo que la diagonal del espacio es $d = \sqrt{e^2 + c^2} = \sqrt{a^2 + b^2 + c^2}$."}

:::

:::teorema{#piramide titolo="Pirámides"}
Una **pirámide** tiene una base poligonal y caras laterales triangulares que comparten un vértice común $V$. Su volumen es un tercio del volumen de un prisma con la misma base y altura:
$$
V = \frac{A_{\text{base}} \cdot h}{3} .
$$
En una pirámide regular, el área de superficie lateral es $\dfrac{2p \cdot a}{2}$, donde $a$ es la **altura inclinada**, la altitud de una cara lateral. En una pirámide cuadrada regular, la altura inclinada se puede encontrar desde la altura de la pirámide y la mitad de la longitud lateral de la base utilizando el teorema de Pitágoras. Con la longitud del lado de la base $6$ y la altura $4$, el resultado es $a = \sqrt{16 + 9} = 5$, el área de superficie lateral $\dfrac{24 \cdot 5}{2} = 60$ y el volumen $\dfrac{36 \cdot 4}{3} = 48$.

::grafico{assi=0 uguale=1 poligoni="2.6,3.65 2.6,0.45 2,0" linee="0,0 4,0 5.2,0.9;2.6,3.65 0,0;2.6,3.65 4,0;2.6,3.65 5.2,0.9;2.6,3.65 2,0" segmenti="0,0,1.2,0.9;1.2,0.9,5.2,0.9;1.2,0.9,2.6,3.65;2.6,0.45,2.6,3.65;2.6,0.45,2,0" etichette="2.7,1.9,h;1.55,1.5,a;2.2,-0.4,l;2.7,3.8,V" xmin=-0.5 xmax=5.6 ymin=-0.7 ymax=4.3 titolo="Una pirámide cuadrangular regular tiene una base de lado $l$. Su altura $h$, la distancia $\dfrac{l}{2}$ del centro de la base a un lado y la apotema $a$ forman un triángulo rectángulo, por lo que $a = \sqrt{h^2 + \left(\dfrac{l}{2}\right)^2}$"}

:::

:::teorema{#solidi-rotondi titolo="Cilindros, conos y esferas"}
Las siguientes fórmulas se aplican a un cilindro y un cono con radio de base $r$ y altura $h$, y a una esfera de radio $r$:
$$
\begin{aligned}
\text{cilindro: } & S_{\text{lat}} = 2\pi r h, \qquad V = \pi r^2 h \\[6pt]
\text{cono: } & S_{\text{lat}} = \pi r a, \qquad V = \frac{\pi r^2 h}{3} \\[6pt]
\text{esfera: } & S = 4\pi r^2, \qquad V = \frac{4}{3}\pi r^3
\end{aligned}
$$
Para el cono, $a = \sqrt{r^2 + h^2}$ es la altura inclinada, la hipotenusa de un triángulo rectángulo con patas $r$ y $h$. Al igual que con un prisma, el volumen de un cilindro es el área de su base circular multiplicada por su altura. Un cono se refiere a un cilindro como una pirámide a un prisma. Un cono con $r = 3$ y $h = 4$ tiene una altura inclinada $5$, área de superficie lateral $15\pi$ y volumen $12\pi$. Una esfera con radio $3$ tiene un área superficial $36\pi$ y un volumen $36\pi$.

::grafico{assi=0 uguale=1 linee="2,4 1.97,4.09 1.88,4.17 1.73,4.25 1.53,4.32 1.29,4.38 1,4.43 0.68,4.47 0.35,4.49 0,4.5 -0.35,4.49 -0.68,4.47 -1,4.43 -1.29,4.38 -1.53,4.32 -1.73,4.25 -1.88,4.17 -1.97,4.09 -2,4 -1.97,3.91 -1.88,3.83 -1.73,3.75 -1.53,3.68 -1.29,3.62 -1,3.57 -0.68,3.53 -0.35,3.51 0,3.5 0.35,3.51 0.68,3.53 1,3.57 1.29,3.62 1.53,3.68 1.73,3.75 1.88,3.83 1.97,3.91 2,4;-2,0 -1.97,-0.09 -1.88,-0.17 -1.73,-0.25 -1.53,-0.32 -1.29,-0.38 -1,-0.43 -0.68,-0.47 -0.35,-0.49 0,-0.5 0.35,-0.49 0.68,-0.47 1,-0.43 1.29,-0.38 1.53,-0.32 1.73,-0.25 1.88,-0.17 1.97,-0.09 2,0;-2,0 -2,4;2,0 2,4;4,0 4.03,-0.09 4.12,-0.17 4.27,-0.25 4.47,-0.32 4.71,-0.38 5,-0.43 5.32,-0.47 5.65,-0.49 6,-0.5 6.35,-0.49 6.68,-0.47 7,-0.43 7.29,-0.38 7.53,-0.32 7.73,-0.25 7.88,-0.17 7.97,-0.09 8,0;4,0 6,4 8,0" segmenti="2,0,1.97,0.09;1.88,0.17,1.73,0.25;1.53,0.32,1.29,0.38;1,0.43,0.68,0.47;0.35,0.49,0,0.5;-0.35,0.49,-0.68,0.47;-1,0.43,-1.29,0.38;-1.53,0.32,-1.73,0.25;-1.88,0.17,-1.97,0.09;8,0,7.97,0.09;7.88,0.17,7.73,0.25;7.53,0.32,7.29,0.38;7,0.43,6.68,0.47;6.35,0.49,6,0.5;5.65,0.49,5.32,0.47;5,0.43,4.71,0.38;4.47,0.32,4.27,0.25;4.12,0.17,4.03,0.09;0,0,0,4;0,0,2,0;6,0,6,4;6,0,8,0" punti="0,0,pieno;6,0,pieno" etichette="0.8,0.15,r;-0.45,2,h;6.8,0.15,r;5.6,2,h;7.25,2.2,a" xmin=-2.6 xmax=8.6 ymin=-0.9 ymax=4.9 titolo="Un cilindro y un cono de radio de la base $r$ y altura $h$. En el cono, la generatriz $a$ es la hipotenusa del triángulo rectángulo de catetos $r$ y $h$."}

:::

:::osservazione{#volumi-e-litri titolo="Volumen y capacidad"}
Para depósitos y contenedores, convertir el volumen a litros con $1\ \text{dm}^3 = 1$ litros, y, por tanto, $1\ \text{m}^3 = 1000$ litros. Un depósito rectangular con dimensiones $3\ \text{m} \times 1{,}5\ \text{m} \times 0{,}8\ \text{m}$ tiene un volumen $3{,}6\ \text{m}^3$ y, por tanto, tiene $3600$ litros. Vea el tema sobre unidades de medida para otras conversiones entre volumen y capacidad.
:::

## El plano cartesiano

:::teorema{#distanza-e-punto-medio titolo="Distancia entre dos puntos y punto medio"}
En el plano cartesiano, un par de números $(x, y)$, las coordenadas horizontal y vertical, especifican cada punto. La distancia entre $A(x_1, y_1)$ y $B(x_2, y_2)$ y el punto medio $M$ del segmento $AB$ viene dada por:
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},
\qquad
M = \left( \frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2} \right) .
$$
La fórmula de la distancia es el teorema de Pitágoras aplicado a un triángulo rectángulo cuyas patas son paralelas a los ejes y tienen longitudes $|x_2 - x_1|$ y $|y_2 - y_1|$. Las coordenadas de punto medio son los promedios de las coordenadas de punto final correspondientes. Para $A(1, 1)$ y $B(5, 4)$, el resultado es $\overline{AB} = \sqrt{16 + 9} = 5$ y $M = (3;\ 2{,}5)$. El punto y coma separa las coordenadas porque la segunda coordenada está escrita con una coma decimal en notación italiana.

::grafico{xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 linee="1,1 5,4" punti="1,1,pieno,A;5,4,pieno,B" segmenti="1,1,5,1;5,1,5,4" etichette="2.9,0.55,4;5.15,2.4,3;2.6,2.55,5" titolo="La distancia entre $A(1, 1)$ y $B(5, 4)$ es la hipotenusa de un triángulo rectángulo con catetos $5 - 1 = 4$ y $4 - 1 = 3$, por lo que $\overline{AB} = 5$"}

:::

:::definizione{#retta titolo="La recta y = mx + q"}
Cada línea no vertical tiene una ecuación de la forma $y = mx + q$. El número $q$ es la **ordenada en el origen**, la coordenada vertical del punto en el que la recta corta al eje $y$, porque al tomar $x = 0$ se obtiene $y = q$. El número $m$ es la **pendiente**, el cambio en $y$ cuando $x$ aumenta en $1$. Si la línea pasa por $(x_1, y_1)$ y $(x_2, y_2)$, entonces
$$
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
La línea se eleva si $m > 0$, cae si $m < 0$, y es horizontal si $m = 0$. La línea $y = 2x - 1$ cruza el eje $y$ en $(0, -1)$ y el eje $x$ donde $2x - 1 = 0$, es decir, en $\left( \dfrac{1}{2}, 0 \right)$. En las preguntas de examen, una línea puede describir una cantidad que aumenta a una tasa constante desde una cantidad fija inicial, como el coste de un servicio con un cargo fijo $q$ y una tasa de $m$ por unidad.

::grafico{f="2*x-1" xmin=-2 xmax=4 ymin=-2 ymax=6 uguale=1 legenda="y = 2x - 1" punti="0,-1,pieno,q;0.5,0,pieno" segmenti="1,1,2,1;2,1,2,3" etichette="1.4,0.6,1;2.15,1.9,2" titolo="La recta $y = 2x - 1$ cruza el eje $y$ en la coordenada vertical $q = -1$. Mover $1$ unidad a la derecha produce una elevación de $2$, por lo que la pendiente es $m = 2$."}

:::

## Métodos rápidos para preguntas de examen

:::osservazione{#metodi-rapidi titolo="Comprobaciones y métodos abreviados para preguntas de geometría"}
Algunas observaciones pueden ayudar a resolver muchas preguntas de geometría en segundos.

- **Reconocer las ternas pitagóricas** y los triángulos con ángulos de $30^\circ$, $45^\circ$ y $60^\circ$. Con la hipotenusa $26$ y una pata $10$, la otra pata es $24$ porque $(10, 24, 26)$ es dos veces $(5, 12, 13)$.
- **Compruebe las dimensiones**. El perímetro es una longitud, el área es un producto de dos longitudes y el volumen es un producto de tres. Una respuesta en $\text{cm}^2$ puede ser descartada inmediatamente para un volumen.
- **Utilice los factores de escala** $k$, $k^2$ y $k^3$ para evitar volver a calcular. Si el radio de una esfera se triplica, su volumen se multiplica por $27$.
- **Estimación** del resultado usando $\pi \approx 3$. Un círculo de radio $10$ tiene un área de poco más de $300$, y, por tanto, entre $31{,}4$, $314$ y $3140$ la respuesta es $314$.
- **Verifica el orden de magnitud**. La hipotenusa es el lado más largo, pero es más corto que la suma de los catetos. Asimismo, la diagonal espacial de un prisma rectangular es más corta que la suma de sus tres dimensiones.

Las decisiones equivocadas suelen venir de usar el diámetro en lugar del radio, omitiendo la división por $2$ o $3$ en el área de un triángulo o el volumen de un cono o pirámide, o usando un factor de $10$ u $100$ al convertir unidades de área.
:::
