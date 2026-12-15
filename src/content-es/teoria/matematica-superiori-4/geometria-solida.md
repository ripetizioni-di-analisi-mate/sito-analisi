---
titolo: "Geometría euclídea del espacio"
sommario: "Cómo se sitúan en el espacio los puntos, las rectas y los planos, en qué consisten la perpendicularidad, las distancias y los ángulos entre rectas y planos, cuáles son los poliedros y los cuerpos de revolución y cómo se calculan sus áreas y volúmenes. También se estudian el principio de Cavalieri y los sólidos inscritos y circunscritos."
---

## Puntos, rectas y planos en el espacio

:::definizione{#postulati-spazio titolo="Postulados de incidencia en el espacio"}
En la geometría del espacio los elementos primitivos son el **punto**, la **recta** y el **plano**. Los elementos primitivos carecen de definición y sus propiedades se establecen mediante una serie de postulados. Los postulados de incidencia son los siguientes.
- Por tres puntos no alineados pasa un único plano.
- Si dos puntos de una recta pertenecen a un plano, toda la recta está contenida en él.
- Si dos planos distintos tienen un punto en común, también tienen en común una recta que pasa por ese punto.

Los postulados permiten determinar cuándo varios puntos o varias rectas se encuentran en un mismo plano. Una mesa de tres patas siempre se apoya en el suelo con todas ellas porque sus extremos son tres puntos no alineados y, por tanto, determinan un plano. Si la mesa tiene cuatro patas, el cuarto punto puede quedar fuera de ese plano.
:::

:::teorema{#individuare-piano titolo="Cómo se determina un plano"}
Un plano queda determinado de forma única por tres puntos no alineados, por una recta y un punto exterior a ella, por dos rectas secantes o por dos rectas paralelas distintas. Los tres últimos casos se reducen al primero eligiendo tres puntos no alineados a partir de las rectas y del punto dados. En el cubo $ABCDEFGH$, de base $ABCD$ y aristas laterales $AE$, $BF$, $CG$ y $DH$, las aristas paralelas $AE$ y $CG$ determinan un plano que corta el cubo según el rectángulo $ACGE$.
:::

:::definizione{#posizioni-rette titolo="Posiciones relativas de dos rectas"}
Dos rectas distintas del espacio pueden ser
- **secantes**, si tienen un único punto en común,
- **paralelas**, si están en un mismo plano y no tienen ningún punto en común,
- **rectas que se cruzan**, si no existe un plano que contenga a ambas.

Las rectas secantes y las rectas paralelas son **coplanarias**, es decir, están en un mismo plano. Tanto las rectas que se cruzan como las paralelas carecen de puntos comunes. La diferencia es que las paralelas se encuentran en un mismo plano y las que se cruzan están en planos distintos sin que ninguno contenga a ambas. En el cubo de la figura, las aristas $AB$ y $BC$ son secantes en $B$, las aristas $AB$ y $HG$ son paralelas porque están en el plano $ABGH$ y no tienen puntos en común, y las aristas $AB$ y $CG$ se cruzan.

::grafico{assi=0 uguale=1 linee="0,0 4,0 5.41,1.41;0,0 0,4 4,4 4,0;4,4 5.41,5.41 5.41,1.41;0,4 1.41,5.41 5.41,5.41" segmenti="0,0,1.41,1.41;1.41,1.41,5.41,1.41;1.41,1.41,1.41,5.41" etichette="-0.5,-0.5,A;4.15,-0.5,B;5.61,1.11,C;0.86,1.56,D;-0.5,4.1,E;4.15,3.55,F;5.56,5.56,G;0.96,5.61,H" xmin=-1.1 xmax=6.21 ymin=-1.1 ymax=6.21 legenda=0 titolo="En el cubo $ABCDEFGH$, las rectas $AB$ y $CG$ no tienen puntos en común ni están en un mismo plano, por lo que se cruzan"}

:::

:::attenzione
Dos rectas sin puntos comunes pueden no ser paralelas. Si $AB$ y $CG$ fueran paralelas, estarían en un plano que contendría a $A$, $B$ y $C$, es decir, en el plano de la base. Sin embargo, el punto $G$ no está en el plano de la base, por lo que las dos rectas **se cruzan**.
:::

:::definizione{#posizioni-retta-piano titolo="Posiciones relativas de una recta y un plano y de dos planos"}
Una recta y un plano pueden ocupar tres posiciones relativas.
- La recta está **contenida** en el plano si al menos dos de sus puntos pertenecen al plano.
- La recta es **secante** al plano si tiene un único punto en común con él.
- La recta es **paralela** al plano si no tiene ningún punto en común con él.

Dos planos distintos son **secantes** si tienen en común una recta o **paralelos** si no tienen puntos comunes. El tercer postulado de incidencia excluye los demás casos. Una recta que no está contenida en un plano es paralela a él cuando es paralela a una recta del plano. En el cubo, la arista $EF$ es paralela a la arista $AB$ de la base, por lo que es paralela al plano de la base, mientras que la arista $AE$ corta el plano de la base en $A$. El plano de la base y el de la cara $ABFE$ se cortan en la recta $AB$. El plano de la base y el de la cara $EFGH$ son paralelos.
:::

## Perpendicularidad entre rectas y planos

:::definizione{#retta-perpendicolare-piano titolo="Recta perpendicular a un plano"}
Una recta $r$ que corta un plano $\alpha$ en el punto $H$ es **perpendicular** al plano si es perpendicular a *todas* las rectas de $\alpha$ que pasan por $H$. El punto $H$ se llama **pie** de la perpendicular. Un ejemplo concreto es un poste clavado verticalmente en el suelo, que forma un ángulo recto con cualquier recta del suelo trazada desde su base.

Por un punto del espacio pasa una única recta perpendicular a un plano dado y por un punto pasa un único plano perpendicular a una recta dada. Estas dos propiedades permiten hablar de la perpendicular trazada desde un punto a un plano.
:::

:::teorema{#criterio-perpendicolarita titolo="Criterio de perpendicularidad entre recta y plano"}
Si una recta $r$ que corta el plano $\alpha$ en el punto $H$ es perpendicular a dos rectas distintas de $\alpha$ que pasan por $H$, entonces $r$ es perpendicular al plano $\alpha$.

El criterio permite reducir la comprobación de infinitas rectas a solo dos. En el cubo de arista $4$, la arista $AE$ es perpendicular a las aristas $AB$ y $AD$ porque las caras son cuadrados. Por tanto, $AE$ es perpendicular al plano de la base y, en particular, a la diagonal $AC$. De ahí que el triángulo $ACE$ sea rectángulo en $A$. Como $AC = 4\sqrt{2}$, la diagonal del cubo mide
$$
CE = \sqrt{AE^2 + AC^2} = \sqrt{16 + 32} = \sqrt{48} = 4\sqrt{3} .
$$
:::

:::teorema{#tre-perpendicolari titolo="Teorema de las tres perpendiculares"}
Sea $PH$ un segmento perpendicular al plano $\alpha$, con $H$ en $\alpha$, y sea $r$ una recta de $\alpha$ que no pasa por $H$. Si $A$ es el pie de la perpendicular trazada desde $H$ a la recta $r$, entonces el segmento $PA$ es perpendicular a la recta $r$.

::grafico{assi=0 uguale=1 curve="1.89+(7.4)*t,1.59+(0)*t,0,1" poligoni="0,0 8,0 10.12,2.12 2.12,2.12" linee="0,0 8,0 10.12,2.12 2.12,2.12 0,0;3.42,4.42 3.42,0.42;3.42,0.42 4.59,1.59;3.42,4.42 4.59,1.59;3.58,0.58 3.58,1.03 3.42,0.87;4.43,1.43 4.88,1.43 5.04,1.59" punti="3.42,4.42,pieno,P;4.59,1.59,pieno,A;3.42,0.42,pieno" etichette="2.72,0.12,H;9.29,1.84,r;7.31,0.11,α" xmin=-0.6 xmax=10.72 ymin=-0.6 ymax=5.02 legenda=0 titolo="Según el teorema de las tres perpendiculares, como $PH$ es perpendicular al plano $\alpha$ y $HA$ es perpendicular a la recta $r$, también $PA$ es perpendicular a $r$"}

Las tres perpendiculares son $PH$ al plano, $HA$ a la recta $r$ y $PA$ a la recta $r$. El teorema sirve para hallar la distancia de un punto a una recta de un plano. Por ejemplo, si $PH = 3$ y la distancia de $H$ a la recta $r$ es $HA = 4$, entonces $PA$ es perpendicular a $r$ y el triángulo $PHA$ es rectángulo en $H$, por lo que la distancia de $P$ a $r$ es
$$
PA = \sqrt{3^2 + 4^2} = 5 .
$$
Este teorema nos servirá para identificar la altura de las caras laterales de una pirámide.
:::

## Proyecciones y distancias

::::teorema{#perpendicolare-obliqua titolo="Segmento perpendicular y segmentos oblicuos"}
Sea $P$ un punto exterior al plano $\alpha$ y sea $H$ el pie de la perpendicular trazada desde $P$ a $\alpha$. El punto $H$ se llama **proyección ortogonal** de $P$ sobre $\alpha$ y el segmento $HA$ es la proyección del segmento oblicuo $PA$. Se cumplen las siguientes propiedades.
- Para todo punto $A$ de $\alpha$ distinto de $H$ se cumple $PA > PH$.
- Dos segmentos oblicuos $PA$ y $PB$ son congruentes si y solo si sus proyecciones $HA$ y $HB$ son congruentes.

::grafico{assi=0 uguale=1 curve="3.71+(4)*t,4.71+(-4)*t,0,1" poligoni="0,0 9,0 11.12,2.12 2.12,2.12" linee="0,0 9,0 11.12,2.12 2.12,2.12 0,0;3.71,4.71 3.71,0.71;3.71,0.71 7.71,0.71;4.16,0.71 4.16,1.16 3.71,1.16" punti="3.71,4.71,pieno,P;3.71,0.71,pieno,H;7.71,0.71,pieno,A" etichette="8.31,0.11,α" xmin=-0.6 xmax=11.72 ymin=-0.6 ymax=5.31 legenda=0 titolo="El segmento perpendicular $PH$ y un segmento oblicuo $PA$. El triángulo $PHA$ es rectángulo en $H$, por lo que $PA > PH$"}

El teorema afirma que $PH$ es el segmento más corto que une $P$ con el plano. Por ejemplo, si $PH = 5$ y $HA = 12$, el segmento oblicuo mide $PA = \sqrt{25 + 144} = 13$, que es mayor que $5$. La segunda parte muestra que los puntos del plano situados a una distancia fija de $P$, mayor que la longitud del segmento perpendicular, forman una circunferencia de centro $H$.

:::dimostrazione
La idea es aplicar el teorema de Pitágoras en el triángulo $PHA$. La recta $PH$ es perpendicular a $\alpha$, por lo que es perpendicular a la recta $HA$, que está en $\alpha$ y pasa por $H$. Por tanto, el triángulo $PHA$ es rectángulo en $H$ y se cumple
$$
PA^2 = PH^2 + HA^2 .
$$
Como $A \neq H$, se tiene $HA^2 > 0$, por lo que $PA^2 > PH^2$ y $PA > PH$. Para la segunda parte se escribe la misma relación para $B$, es decir, $PB^2 = PH^2 + HB^2$. Entonces $PA = PB$ si y solo si $HA^2 = HB^2$, es decir, si y solo si $HA = HB$.
:::
::::

:::definizione{#distanze titolo="Distancias en el espacio"}
La **distancia de un punto a un plano** es la longitud del segmento perpendicular $PH$, el más corto de los segmentos que unen el punto con el plano. Las demás distancias se reducen a esta.
- La distancia entre dos planos paralelos es la distancia de un punto cualquiera de uno de ellos al otro plano.
- La distancia entre una recta y un plano paralelos es la distancia de un punto cualquiera de la recta al plano.
- La distancia entre dos rectas que se cruzan es la longitud del segmento que las une y es perpendicular a ambas. Este segmento se llama **perpendicular común** y para cada par de rectas que se cruzan existe uno y solo uno.

En el cubo de arista $4$, el vértice $G$ dista $4$ del plano de la base y la cara superior dista $4$ de la base. Para las rectas $AB$ y $CG$, que se cruzan, la perpendicular común es la arista $BC$, que es perpendicular a $AB$ en la base y a $CG$ en la cara $BCGF$. Por tanto, la distancia entre ellas es $BC = 4$.
:::

## Ángulos entre rectas y planos y ángulos diedros

:::definizione{#angolo-retta-piano titolo="Ángulo entre una recta y un plano"}
Si una recta $r$ es oblicua respecto al plano $\alpha$, es decir, secante y no perpendicular, el **ángulo entre la recta y el plano** es el ángulo agudo formado por $r$ y su proyección ortogonal sobre $\alpha$. Si $r$ es perpendicular a $\alpha$, el ángulo es recto. Si $r$ es paralela a $\alpha$ o está contenida en $\alpha$, el ángulo es nulo.

En el triángulo rectángulo $PHA$, el ángulo $\theta$ en $A$ se calcula mediante la trigonometría, pues $PH = PA \sin\theta$ y $HA = PA \cos\theta$. En el cubo de arista $4$, la proyección de la diagonal $CE$ sobre la base es la diagonal $CA$, ya que $A$ es la proyección de $E$. Por tanto, el ángulo $\theta$ que forma la diagonal del cubo con la base cumple
$$
\tan\theta = \frac{AE}{AC} = \frac{4}{4\sqrt{2}} = \frac{\sqrt{2}}{2} ,
\qquad
\theta = \arctan\frac{\sqrt{2}}{2} \approx 35{,}3° .
$$
:::

:::definizione{#diedro titolo="Ángulo diedro y sección normal"}
Dos semiplanos distintos $\alpha$ y $\beta$ con la misma recta de origen $s$ dividen el espacio en dos partes. Cada una de ellas, junto con los dos semiplanos, se llama **ángulo diedro**. La recta $s$ es la **arista** del diedro y los semiplanos son sus **caras**. La **sección normal** del diedro es el ángulo que se obtiene al cortarlo con un plano perpendicular a la arista, es decir, el ángulo formado por dos semirrectas, una en cada cara, perpendiculares a $s$ en el mismo punto.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 7.12,2.12 2.12,2.12;0,0 2.5,4.33 4.62,6.45 2.12,2.12" linee="0,0 5,0 7.12,2.12 2.12,2.12;0,0 2.5,4.33 4.62,6.45 2.12,2.12;-0.28,-0.28 2.4,2.4;5.06,1.06 1.06,1.06 3.06,4.52;2.16,1.06 2.16,1.16 2.14,1.25 2.12,1.35 2.09,1.44 2.06,1.53 2.01,1.61 1.96,1.69 1.9,1.77 1.84,1.84 1.77,1.9 1.69,1.96 1.61,2.01" etichette="2.29,1.71,θ;2.5,2.5,s;4.54,0.14,α;2.44,3.87,β" xmin=-0.88 xmax=7.72 ymin=-0.88 ymax=7.05 legenda=0 titolo="Diedro de arista $s$ y caras $\alpha$ y $\beta$. Su sección normal es el ángulo $\theta$ formado por dos semirrectas perpendiculares a la arista"}

Todas las secciones normales de un diedro son congruentes, por lo que la **amplitud del diedro** se define como la amplitud de su sección normal. Un diedro es recto cuando su sección normal es un ángulo recto. En este caso se dice que los planos de las caras son **perpendiculares**. Por ejemplo, dos caras adyacentes de un cubo forman un diedro recto porque la sección normal correspondiente a la arista $AB$ es el ángulo $\widehat{DAE}$, que es recto.
:::

:::esempio{titolo="Diedro entre la base y una cara lateral de una pirámide"}
Una pirámide regular tiene por base el cuadrado $ABCD$ de lado $6$ y su altura es $VH = 4$, donde $H$ es el centro del cuadrado. Se quiere hallar la amplitud del diedro de arista $AB$ formado por la base y la cara $VAB$. Sea $M$ el punto medio de $AB$. El segmento $HM$ es perpendicular a $AB$ y mide $3$, la mitad del lado. Por el **teorema de las tres perpendiculares**, aplicado a $VH$ perpendicular a la base y a $HM$ perpendicular a $AB$, también $VM$ es perpendicular a $AB$. Por tanto, el ángulo $\widehat{VMH}$ es la sección normal del diedro y en el triángulo $VHM$, rectángulo en $H$, se cumple
$$
\tan\widehat{VMH} = \frac{VH}{HM} = \frac{4}{3} ,
\qquad
\widehat{VMH} = \arctan\frac{4}{3} \approx 53{,}1° .
$$

::grafico{assi=0 uguale=1 curve="0+(-1.06)*t,4+(-5.06)*t,0,1" linee="-4.06,-1.06 1.94,-1.06 4.06,1.06;-4.06,-1.06 0,4 1.94,-1.06;0,4 4.06,1.06" segmenti="4.06,1.06,-1.94,1.06;-1.94,1.06,-4.06,-1.06;0,4,-1.94,1.06;0,4,0,0;0,0,-1.06,-1.06" etichette="-4.56,-1.56,A;2.09,-1.56,B;4.26,0.86,C;-2.49,1.16,D;0.1,4.2,V;0.15,-0.1,H;-1.01,-1.66,M;-1.13,-0.48,3;0.15,2,4" xmin=-5.16 xmax=4.86 ymin=-2.26 ymax=4.8 legenda=0 titolo="En la pirámide regular de base cuadrada $ABCD$, el apotema $VM$ y el segmento $HM$ son perpendiculares a la arista $AB$. El ángulo $\widehat{VMH}$ es la sección normal del diedro de arista $AB$"}

:::

## Poliedros, prismas y paralelepípedos

:::definizione{#poliedro titolo="Poliedro"}
Un **poliedro** es la parte del espacio limitada por un número finito de polígonos dispuestos de modo que cada lado de un polígono sea lado de un único polígono más. Los polígonos son las **caras**, sus lados son las **aristas** y sus vértices son los **vértices** del poliedro. Un poliedro es **convexo** si, para cada cara, todo el poliedro queda a un mismo lado del plano de esa cara. El cubo es un poliedro convexo con $6$ caras cuadradas, $12$ aristas y $8$ vértices.
:::

:::definizione{#prisma titolo="Prisma"}
Un **prisma** es un poliedro limitado por dos polígonos congruentes situados en planos paralelos, las **bases**, y por los paralelogramos que unen los lados correspondientes de las bases, las **caras laterales**. La **altura** del prisma es la distancia entre los planos de las bases. El prisma es **recto** si las aristas laterales son perpendiculares a las bases. En ese caso las caras laterales son rectángulos y la altura es igual a la longitud de la arista lateral. Un prisma recto es **regular** si sus bases son polígonos regulares. Un prisma regular de base hexagonal tiene $8$ caras, $18$ aristas y $12$ vértices.
:::

::::teorema{#aree-prisma titolo="Área lateral y área total del prisma recto"}
Sea un prisma recto cuya base tiene área $B$ y perímetro $2p$ y cuya altura es $h$. El área lateral $A_l$ y el área total $A_t$ son
$$
A_l = 2p \cdot h ,
\qquad
A_t = A_l + 2B .
$$
Por ejemplo, un prisma recto de altura $10$ cuya base es un triángulo rectángulo de catetos $3$ y $4$ tiene en la base una hipotenusa de longitud $5$, perímetro $2p = 12$ y área $B = 6$. Por tanto, $A_l = 12 \cdot 10 = 120$ y $A_t = 120 + 12 = 132$.

:::dimostrazione
Las caras laterales de un prisma recto son rectángulos cuya base es un lado del polígono de la base y cuya altura es la arista lateral, que mide $h$. Si los lados de la base son $l_1, l_2, \dots, l_n$, la suma de las áreas de las caras laterales es $l_1 h + l_2 h + \dots + l_n h = (l_1 + l_2 + \dots + l_n)\, h = 2p \cdot h$. Para hallar el área total se añaden las áreas de las dos bases, que son congruentes y miden $B$ cada una.
:::
::::

:::definizione{#parallelepipedo titolo="Paralelepípedo"}
Un **paralelepípedo** es un prisma cuyas bases son dos paralelogramos. Por tanto, sus seis caras son paralelogramos y las caras opuestas son congruentes y están en planos paralelos. Un paralelepípedo recto de base rectangular se llama **ortoedro**. Sus caras son seis rectángulos y las longitudes de las tres aristas que parten de un mismo vértice, $a$, $b$ y $c$, se llaman **dimensiones**. El **cubo** es el ortoedro que tiene las tres dimensiones iguales. El área total de un ortoedro es $A_t = 2\,(ab + ac + bc)$ porque las caras forman tres pares de rectángulos congruentes. Para $a = 3$, $b = 4$ y $c = 12$ se obtiene $A_t = 2\,(12 + 36 + 48) = 192$.
:::

::::teorema{#diagonale-parallelepipedo titolo="Diagonal del ortoedro"}
En un ortoedro de dimensiones $a$, $b$ y $c$, la diagonal mide
$$
d = \sqrt{a^2 + b^2 + c^2} .
$$
En particular, la diagonal de un cubo de arista $l$ mide $d = \sqrt{3l^2} = l\sqrt{3}$. Para las dimensiones $3$, $4$ y $12$ se obtiene $d = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$. La fórmula también se usa a la inversa para hallar una dimensión conociendo la diagonal y las otras dos dimensiones.

::grafico{assi=0 uguale=1 curve="0+(7.41)*t,0+(1.41)*t,0,1;0+(7.41)*t,0+(4.41)*t,0,1" linee="0,0 6,0 7.41,1.41;0,0 0,3 6,3 6,0;6,3 7.41,4.41 7.41,1.41;0,3 1.41,4.41 7.41,4.41" segmenti="0,0,1.41,1.41;1.41,1.41,7.41,1.41;1.41,1.41,1.41,4.41" etichette="-0.5,-0.5,A;6.15,-0.5,B;7.61,1.11,C;0.86,1.56,D;-0.5,3.1,E;6.15,2.55,F;7.56,4.56,G;0.96,4.61,H;3,-0.55,a;6.91,0.51,b;6.15,1.5,c" xmin=-1.1 xmax=8.21 ymin=-1.15 ymax=5.21 legenda=0 titolo="La diagonal $AG$ del ortoedro es la hipotenusa del triángulo $ACG$, rectángulo en $C$. El segmento $AC$ es la diagonal de la base"}

:::dimostrazione
La idea es aplicar dos veces el teorema de Pitágoras, primero en la base y después en el triángulo $ACG$. Sean $AB = a$, $BC = b$ y $CG = c$. El triángulo $ABC$ es rectángulo en $B$, por lo que la diagonal de la base cumple
$$
AC^2 = a^2 + b^2 .
$$
La arista $CG$ es perpendicular a las aristas $CB$ y $CD$, que están en la base y pasan por $C$. Por el criterio de perpendicularidad, $CG$ es perpendicular al plano de la base y, por tanto, a la recta $CA$. Así pues, el triángulo $ACG$ es rectángulo en $C$ y
$$
AG^2 = AC^2 + CG^2 = a^2 + b^2 + c^2 .
$$
Al extraer la raíz cuadrada se obtiene la fórmula.
:::
::::

## Pirámides y troncos de pirámide

:::definizione{#piramide titolo="Pirámide, pirámide recta y pirámide regular"}
Una **pirámide** es un poliedro limitado por un polígono, la **base**, y por los triángulos cuyas bases son los lados del polígono y cuyo vértice común es un punto $V$ exterior al plano de la base. La **altura** es la distancia $VH$ del vértice al plano de la base. Una pirámide de base triangular se llama **tetraedro**.

Una pirámide es **recta** si se puede inscribir una circunferencia en la base y el pie $H$ de la altura es el centro de esa circunferencia. Es **regular** si, además, la base es un polígono regular. En una pirámide recta las alturas de las caras laterales trazadas desde $V$ son congruentes y su longitud común se llama **apotema** de la pirámide.
:::

:::richiamo{titolo="Teorema de las tres perpendiculares"}
Si $PH$ es perpendicular al plano $\alpha$, con $H$ en $\alpha$, y $HA$ es perpendicular a la recta $r$ de $\alpha$, con $A$ en $r$, entonces $PA$ es perpendicular a $r$.
:::

::::teorema{#apotema-piramide titolo="Apotema de la pirámide recta"}
Sea una pirámide recta de altura $h$ y sea $r$ el radio de la circunferencia inscrita en la base. El apotema $a$ de la pirámide cumple
$$
a = \sqrt{h^2 + r^2} .
$$
En la pirámide regular de base cuadrada de lado $6$ y altura $4$, el radio de la circunferencia inscrita en el cuadrado es la mitad del lado, es decir, $3$, por lo que el apotema es $a = \sqrt{16 + 9} = 5$. La arista lateral $VA$ se calcula con la distancia $HA = 3\sqrt{2}$, la mitad de la diagonal del cuadrado, y mide $VA = \sqrt{16 + 18} = \sqrt{34}$.

:::dimostrazione
La idea es identificar la altura de una cara lateral mediante el teorema de las tres perpendiculares. Sea $M$ el punto en que la circunferencia inscrita en la base toca el lado $AB$. El radio $HM$ es perpendicular a $AB$, ya que el radio es perpendicular a la tangente en el punto de contacto, y mide $r$. El segmento $VH$ es perpendicular al plano de la base, por lo que, según el teorema de las tres perpendiculares, también $VM$ es perpendicular a $AB$. Así pues, $VM$ es la altura de la cara $VAB$, es decir, el apotema $a$. El triángulo $VHM$ es rectángulo en $H$ porque $VH$ es perpendicular a toda recta de la base que pase por $H$ y, por el teorema de Pitágoras, $a^2 = h^2 + r^2$.
:::
::::

:::teorema{#aree-piramide titolo="Área lateral y área total de la pirámide recta"}
En una pirámide recta cuya base tiene área $B$ y perímetro $2p$ y cuyo apotema mide $a$, se cumple
$$
A_l = p \cdot a ,
\qquad
A_t = A_l + B .
$$
La fórmula se deduce de que las caras laterales son triángulos cuyas bases son los lados del polígono de la base y que tienen todos la misma altura $a$. La suma de sus áreas es $\dfrac{1}{2}\,(l_1 + \dots + l_n)\,a = \dfrac{2p \cdot a}{2} = p \cdot a$. Para la pirámide regular de base cuadrada de lado $6$ y apotema lateral $5$, el semiperímetro es $p = 12$, de modo que $A_l = 12 \cdot 5 = 60$ y $A_t = 60 + 36 = 96$.
:::

:::teorema{#sezione-parallela-piramide titolo="Sección de una pirámide paralela a la base"}
Se corta una pirámide de altura $h$ y área de la base $B$ con un plano paralelo a la base a una distancia $x$ del vértice, con $0 < x < h$. La sección es un polígono semejante a la base, con razón de semejanza $\dfrac{x}{h}$, y su área $B'$ es
$$
B' = B \left( \frac{x}{h} \right)^2 .
$$
La razón entre las áreas es el cuadrado de la razón de semejanza, como ocurre con los polígonos semejantes del plano. En una pirámide de altura $12$ y base de área $81$, la sección situada a una distancia $8$ del vértice tiene un área de $81 \cdot \left( \dfrac{8}{12} \right)^2 = 81 \cdot \dfrac{4}{9} = 36$.
:::

:::definizione{#tronco-piramide titolo="Tronco de pirámide"}
El **tronco de pirámide** es la parte de una pirámide comprendida entre la base y una sección paralela a ella. Las dos bases son polígonos semejantes situados en planos paralelos, las caras laterales son trapecios y la altura del tronco es la distancia entre las bases. Si la pirámide original es regular, las caras laterales son trapecios isósceles congruentes y su altura se llama **apotema del tronco**. El área lateral del tronco de pirámide regular es
$$
A_l = (p + p') \cdot a ,
$$
donde $p$ y $p'$ son los semiperímetros de las bases y $a$ es el apotema, ya que el área de cada trapecio es igual a la semisuma de las bases por la altura. Para un tronco de bases cuadradas de lados $10$ y $4$ y altura $4$, se realiza un corte con el plano que pasa por los centros de las bases y es perpendicular a dos lados opuestos. La sección es un trapecio isósceles de altura $4$ y bases $10$ y $4$, cuyos lados oblicuos son apotemas. La diferencia entre las mitades de las bases es $5 - 2 = 3$, por lo que $a = \sqrt{16 + 9} = 5$. Los semiperímetros son $20$ y $8$, así que $A_l = 28 \cdot 5 = 140$ y $A_t = 140 + 100 + 16 = 256$.
:::

## Poliedros regulares y relación de Euler

:::definizione{#poliedro-regolare titolo="Poliedro regular"}
Un poliedro convexo es **regular** si sus caras son polígonos regulares congruentes y en cada vértice concurre el mismo número de caras. El cubo es regular porque tiene seis caras cuadradas congruentes y en cada vértice concurren tres caras. Un prisma recto cuya base es un triángulo equilátero y cuyas caras laterales son cuadrados *no* es un poliedro regular porque tiene caras de dos tipos distintos.
:::

::::teorema{#cinque-poliedri-regolari titolo="Los cinco poliedros regulares"}
Solo existen cinco poliedros regulares. El **tetraedro**, el **octaedro** y el **icosaedro** tienen caras triangulares, el **cubo** tiene caras cuadradas y el **dodecaedro** tiene caras pentagonales.

| poliedro | caras $F$ | vértices $V$ | aristas $S$ | caras en un vértice |
| --- | --- | --- | --- | --- |
| tetraedro | $4$ | $4$ | $6$ | $3$ triángulos |
| octaedro | $8$ | $6$ | $12$ | $4$ triángulos |
| icosaedro | $20$ | $12$ | $30$ | $5$ triángulos |
| cubo | $6$ | $8$ | $12$ | $3$ cuadrados |
| dodecaedro | $12$ | $20$ | $30$ | $3$ pentágonos |

:::dimostrazione
La idea es contar cuántas caras pueden concurrir en un vértice. En un poliedro convexo, la suma de los ángulos de las caras que concurren en un vértice es menor que $360°$. Esta propiedad se acepta sin demostración y se puede observar con un modelo de papel, ya que, si la suma es $360°$, las caras quedan en un mismo plano y no forman una punta. Además, en un vértice concurren al menos tres caras porque dos caras por sí solas no encierran una parte del espacio. Si en un vértice concurren $k$ caras con un ángulo de $\varphi$ cada una, debe cumplirse $k \cdot \varphi < 360°$, con $k \geq 3$.
- Con triángulos equiláteros, $\varphi = 60°$, por lo que de $k \cdot 60° < 360°$ se obtiene $k < 6$. Los valores posibles son $k = 3, 4, 5$, que corresponden al tetraedro, al octaedro y al icosaedro.
- Con cuadrados, $\varphi = 90°$, por lo que $k < 4$ y el único valor posible es $k = 3$, que corresponde al cubo.
- Con pentágonos regulares, $\varphi = 108°$, por lo que $k < \dfrac{360}{108} \approx 3{,}3$ y el único valor posible es $k = 3$, que corresponde al dodecaedro.
- Con hexágonos regulares, $\varphi = 120°$, y ya se tiene $3 \cdot 120° = 360°$, por lo que ningún valor $k \geq 3$ cumple la condición. En los polígonos regulares con más lados el ángulo es aún mayor.

Por tanto, hay cinco combinaciones posibles. La existencia de los cinco poliedros se comprueba construyéndolos.
:::
::::

:::teorema{#relazione-eulero titolo="Relación de Euler"}
En todo poliedro convexo, el número $F$ de caras, el número $V$ de vértices y el número $S$ de aristas cumplen
$$
F + V - S = 2 .
$$
La relación se comprueba en la tabla de los poliedros regulares. Para el cubo se tiene $6 + 8 - 12 = 2$ y para el icosaedro, $20 + 12 - 30 = 2$. También se cumple en los poliedros convexos que no son regulares. En el prisma hexagonal se tiene $8 + 12 - 18 = 2$. La relación permite hallar uno de los tres números si se conocen los otros dos. El dodecaedro tiene $12$ caras pentagonales. Cada arista pertenece a dos caras, por lo que $S = \dfrac{12 \cdot 5}{2} = 30$, y de la relación de Euler se deduce $V = 2 - F + S = 2 - 12 + 30 = 20$.
:::

## Cuerpos de revolución

:::definizione{#solidi-rotazione titolo="Cuerpos de revolución"}
Un **cuerpo de revolución** es el sólido que describe una figura plana al dar una vuelta completa alrededor de una recta de su plano, llamada **eje de giro**.
- El **cilindro** se genera al girar un rectángulo alrededor de uno de sus lados.
- El **cono** se genera al girar un triángulo rectángulo alrededor de un cateto.
- El **tronco de cono** se genera al girar un trapecio rectángulo alrededor del lado perpendicular a las bases.
- La **esfera** se genera al girar un semicírculo alrededor de su diámetro.

El lado que al girar describe la superficie lateral se llama **generatriz**. Las secciones de estos cuerpos de revolución con planos perpendiculares al eje son círculos. Por ejemplo, el rectángulo de lados $3$ y $5$ que gira alrededor del lado de longitud $5$ genera un cilindro de radio $3$ y altura $5$.
:::

:::teorema{#aree-cilindro titolo="Área lateral y área total del cilindro"}
En un cilindro de radio de la base $r$ y altura $h$ se cumple
$$
A_l = 2\pi r h ,
\qquad
A_t = 2\pi r h + 2\pi r^2 = 2\pi r\,(h + r) .
$$
Si se corta la superficie lateral a lo largo de una generatriz y se extiende sobre un plano, se obtiene un rectángulo de base $2\pi r$, la longitud de la circunferencia de la base, y altura $h$. De ahí se deduce la primera fórmula. El cilindro de radio $3$ y altura $5$ tiene $A_l = 30\pi$ y $A_t = 30\pi + 18\pi = 48\pi$. Un cilindro se llama **equilátero** si $h = 2r$, es decir, si la sección que se obtiene al cortarlo con un plano que contiene el eje es un cuadrado.

::grafico{assi=0 uguale=1 curve="0+(3)*t,5+(0)*t,0,1" linee="-3,0 -2.97,-0.12 -2.9,-0.23 -2.77,-0.34 -2.6,-0.45 -2.38,-0.55 -2.12,-0.64 -1.83,-0.71 -1.5,-0.78 -1.15,-0.83 -0.78,-0.87 -0.39,-0.89 0,-0.9 0.39,-0.89 0.78,-0.87 1.15,-0.83 1.5,-0.78 1.83,-0.71 2.12,-0.64 2.38,-0.55 2.6,-0.45 2.77,-0.34 2.9,-0.23 2.97,-0.12 3,0;3,5 2.97,5.12 2.9,5.23 2.77,5.34 2.6,5.45 2.38,5.55 2.12,5.64 1.83,5.71 1.5,5.78 1.15,5.83 0.78,5.87 0.39,5.89 0,5.9 -0.39,5.89 -0.78,5.87 -1.15,5.83 -1.5,5.78 -1.83,5.71 -2.12,5.64 -2.38,5.55 -2.6,5.45 -2.77,5.34 -2.9,5.23 -2.97,5.12 -3,5 -2.97,4.88 -2.9,4.77 -2.77,4.66 -2.6,4.55 -2.38,4.45 -2.12,4.36 -1.83,4.29 -1.5,4.22 -1.15,4.17 -0.78,4.13 -0.39,4.11 0,4.1 0.39,4.11 0.78,4.13 1.15,4.17 1.5,4.22 1.83,4.29 2.12,4.36 2.38,4.45 2.6,4.55 2.77,4.66 2.9,4.77 2.97,4.88 3,5;-3,0 -3,5;3,0 3,5" segmenti="3,0,2.94,0.18;2.94,0.18,2.77,0.34;2.77,0.34,2.49,0.5;2.49,0.5,2.12,0.64;2.12,0.64,1.67,0.75;1.67,0.75,1.15,0.83;1.15,0.83,0.59,0.88;0.59,0.88,0,0.9;0,0.9,-0.59,0.88;-0.59,0.88,-1.15,0.83;-1.15,0.83,-1.67,0.75;-1.67,0.75,-2.12,0.64;-2.12,0.64,-2.49,0.5;-2.49,0.5,-2.77,0.34;-2.77,0.34,-2.94,0.18;-2.94,0.18,-3,0;0,0,0,5;0,0,3,0" etichette="1.2,5.25,r;0.15,2.5,h;0.15,-0.45,O;0.15,5.15,O′" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=6.5 legenda=0 titolo="Cilindro de radio $r$ y altura $h$. El eje $OO'$ es perpendicular a las dos bases"}

:::

::::teorema{#aree-cono titolo="Área lateral y área total del cono"}
En un cono de radio de la base $r$ y altura $h$, el **apotema**, es decir, la longitud de la generatriz, es $a = \sqrt{h^2 + r^2}$ y se cumple
$$
A_l = \pi r a ,
\qquad
A_t = \pi r a + \pi r^2 = \pi r\,(a + r) .
$$
El cono de radio $3$ y altura $4$ tiene apotema $a = \sqrt{16 + 9} = 5$, por lo que $A_l = 15\pi$ y $A_t = 15\pi + 9\pi = 24\pi$.

::grafico{assi=0 uguale=1 curve="3+(-3)*t,0+(4)*t,0,1" linee="-3,0 -2.97,-0.12 -2.9,-0.23 -2.77,-0.34 -2.6,-0.45 -2.38,-0.55 -2.12,-0.64 -1.83,-0.71 -1.5,-0.78 -1.15,-0.83 -0.78,-0.87 -0.39,-0.89 0,-0.9 0.39,-0.89 0.78,-0.87 1.15,-0.83 1.5,-0.78 1.83,-0.71 2.12,-0.64 2.38,-0.55 2.6,-0.45 2.77,-0.34 2.9,-0.23 2.97,-0.12 3,0;-3,0 0,4 3,0" segmenti="3,0,2.94,0.18;2.94,0.18,2.77,0.34;2.77,0.34,2.49,0.5;2.49,0.5,2.12,0.64;2.12,0.64,1.67,0.75;1.67,0.75,1.15,0.83;1.15,0.83,0.59,0.88;0.59,0.88,0,0.9;0,0.9,-0.59,0.88;-0.59,0.88,-1.15,0.83;-1.15,0.83,-1.67,0.75;-1.67,0.75,-2.12,0.64;-2.12,0.64,-2.49,0.5;-2.49,0.5,-2.77,0.34;-2.77,0.34,-2.94,0.18;-2.94,0.18,-3,0;0,0,0,4;0,0,3,0" etichette="1.3,-0.5,r;0.15,1.7,h;1.75,2.2,a;0.15,4.1,V" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=4.7 legenda=0 titolo="Cono de radio $r$ y altura $h$. El apotema $a$ es la hipotenusa de un triángulo rectángulo de catetos $r$ y $h$"}

:::dimostrazione
La idea es extender la superficie lateral sobre un plano. Al cortar a lo largo de una generatriz se obtiene un sector circular de radio $a$ cuyo arco tiene la misma longitud $2\pi r$ que la circunferencia de la base. El área de un sector circular es la mitad del producto de la longitud del arco por el radio, del mismo modo que el área de un triángulo es la mitad del producto de la base por la altura. Por tanto,
$$
A_l = \frac{1}{2} \cdot 2\pi r \cdot a = \pi r a .
$$
Para el cono de radio $3$ y apotema $5$, el ángulo central del sector mide $\dfrac{2\pi r}{a} = \dfrac{6\pi}{5}$ radianes, es decir, $216°$.
:::
::::

:::teorema{#aree-tronco-cono titolo="Área lateral del tronco de cono"}
En un tronco de cono cuyas bases tienen radios $R$ y $r$, con $R > r$, y cuya altura es $h$, el apotema es $a = \sqrt{h^2 + (R - r)^2}$ y el área lateral es
$$
A_l = \pi\,(R + r)\,a .
$$
El apotema es la hipotenusa de un triángulo rectángulo cuyos catetos son la altura y la diferencia de los radios, como se aprecia en el trapecio rectángulo que genera el tronco. La fórmula del área se obtiene restando las áreas laterales de dos conos. Para $R = 6$, $r = 3$ y $h = 4$ se obtiene $a = \sqrt{16 + 9} = 5$, por lo que $A_l = 45\pi$ y el área total es $A_t = 45\pi + 36\pi + 9\pi = 90\pi$.
:::

::::teorema{#sezione-sfera titolo="Secciones planas de la esfera"}
La **superficie esférica** de centro $O$ y radio $R$ es el conjunto de puntos del espacio que distan $R$ de $O$. La **esfera** está formada por la superficie esférica y los puntos interiores. Un plano situado a una distancia $d$ del centro, con $0 \leq d < R$, corta la esfera según un círculo de radio
$$
r = \sqrt{R^2 - d^2} .
$$
Si $d = R$, el plano es **tangente** a la esfera y tiene un único punto en común con ella. Si $d > R$, el plano es exterior. Para $d = 0$, la sección es un **círculo máximo**, de radio $R$. Para $R = 5$ y $d = 3$, la sección tiene radio $4$ y área $16\pi$.

::grafico{assi=0 uguale=1 linee="5,0 4.98,0.44 4.92,0.87 4.83,1.29 4.7,1.71 4.53,2.11 4.33,2.5 4.1,2.87 3.83,3.21 3.54,3.54 3.21,3.83 2.87,4.1 2.5,4.33 2.11,4.53 1.71,4.7 1.29,4.83 0.87,4.92 0.44,4.98 0,5 -0.44,4.98 -0.87,4.92 -1.29,4.83 -1.71,4.7 -2.11,4.53 -2.5,4.33 -2.87,4.1 -3.21,3.83 -3.54,3.54 -3.83,3.21 -4.1,2.87 -4.33,2.5 -4.53,2.11 -4.7,1.71 -4.83,1.29 -4.92,0.87 -4.98,0.44 -5,0 -4.98,-0.44 -4.92,-0.87 -4.83,-1.29 -4.7,-1.71 -4.53,-2.11 -4.33,-2.5 -4.1,-2.87 -3.83,-3.21 -3.54,-3.54 -3.21,-3.83 -2.87,-4.1 -2.5,-4.33 -2.11,-4.53 -1.71,-4.7 -1.29,-4.83 -0.87,-4.92 -0.44,-4.98 0,-5 0.44,-4.98 0.87,-4.92 1.29,-4.83 1.71,-4.7 2.11,-4.53 2.5,-4.33 2.87,-4.1 3.21,-3.83 3.54,-3.54 3.83,-3.21 4.1,-2.87 4.33,-2.5 4.53,-2.11 4.7,-1.71 4.83,-1.29 4.92,-0.87 4.98,-0.44 5,0;-5,0 -4.96,-0.2 -4.83,-0.39 -4.62,-0.57 -4.33,-0.75 -3.97,-0.91 -3.54,-1.06 -3.04,-1.19 -2.5,-1.3 -1.91,-1.39 -1.29,-1.45 -0.65,-1.49 0,-1.5 0.65,-1.49 1.29,-1.45 1.91,-1.39 2.5,-1.3 3.04,-1.19 3.54,-1.06 3.97,-0.91 4.33,-0.75 4.62,-0.57 4.83,-0.39 4.96,-0.2 5,0;-4,3 -3.97,2.84 -3.86,2.69 -3.7,2.54 -3.46,2.4 -3.17,2.27 -2.83,2.15 -2.44,2.05 -2,1.96 -1.53,1.89 -1.04,1.84 -0.52,1.81 0,1.8 0.52,1.81 1.04,1.84 1.53,1.89 2,1.96 2.44,2.05 2.83,2.15 3.17,2.27 3.46,2.4 3.7,2.54 3.86,2.69 3.97,2.84 4,3" segmenti="5,0,4.9,0.29;4.9,0.29,4.62,0.57;4.62,0.57,4.16,0.83;4.16,0.83,3.54,1.06;3.54,1.06,2.78,1.25;2.78,1.25,1.91,1.39;1.91,1.39,0.98,1.47;0.98,1.47,0,1.5;0,1.5,-0.98,1.47;-0.98,1.47,-1.91,1.39;-1.91,1.39,-2.78,1.25;-2.78,1.25,-3.54,1.06;-3.54,1.06,-4.16,0.83;-4.16,0.83,-4.62,0.57;-4.62,0.57,-4.9,0.29;-4.9,0.29,-5,0;4,3,3.92,3.23;3.92,3.23,3.7,3.46;3.7,3.46,3.33,3.67;3.33,3.67,2.83,3.85;2.83,3.85,2.22,4;2.22,4,1.53,4.11;1.53,4.11,0.78,4.18;0.78,4.18,0,4.2;0,4.2,-0.78,4.18;-0.78,4.18,-1.53,4.11;-1.53,4.11,-2.22,4;-2.22,4,-2.83,3.85;-2.83,3.85,-3.33,3.67;-3.33,3.67,-3.7,3.46;-3.7,3.46,-3.92,3.23;-3.92,3.23,-4,3;0,0,0,3;0,3,4,3;0,0,4,3" etichette="0.15,-0.6,O;-0.55,3.15,O′;0.25,1.4,d;1.8,3.15,r;2.3,1,R" xmin=-5.6 xmax=5.6 ymin=-5.6 ymax=5.6 legenda=0 titolo="El plano situado a una distancia $d$ del centro $O$ corta la esfera de radio $R$ según un círculo de centro $O'$ y radio $r = \sqrt{R^2 - d^2}$"}

:::dimostrazione
Sea $O'$ la proyección de $O$ sobre el plano, de modo que $OO' = d$, y sea $P$ un punto común al plano y a la superficie esférica. Si el plano pasa por el centro, la sección tiene el mismo radio que la esfera. En los demás casos, la recta $OO'$ es perpendicular al plano, por lo que el triángulo $OO'P$ es rectángulo en $O'$. Por el teorema de Pitágoras,
$$
O'P^2 = OP^2 - OO'^2 = R^2 - d^2 .
$$
Por tanto, todos los puntos comunes están a la misma distancia $\sqrt{R^2 - d^2}$ de $O'$, de modo que la sección es el círculo de centro $O'$ y radio $\sqrt{R^2 - d^2}$.
:::
::::

## Volúmenes y principio de Cavalieri

:::teorema{#principio-cavalieri titolo="Principio de Cavalieri"}
Sean dos sólidos y un plano $\pi$. Si para cada plano paralelo a $\pi$ las secciones de ambos sólidos son equivalentes, es decir, tienen la misma área (cero si la sección es vacía), entonces los dos sólidos son equivalentes.

Dos sólidos de igual volumen se llaman **equivalentes**. El principio permite comparar un sólido con otro cuyo volumen ya se conoce. Una pila de monedas recta y la misma pila desplazada lateralmente de forma escalonada tienen el mismo volumen porque el área de cada moneda se conserva a cualquier altura. Del mismo modo, un prisma oblicuo y un prisma recto de bases equivalentes situadas en el mismo plano y de igual altura son equivalentes, ya que cada sección paralela a las bases es congruente con la base correspondiente.
:::

:::teorema{#volume-prisma-cilindro titolo="Volumen del prisma y del cilindro"}
Un prisma, recto u oblicuo, y un cilindro con área de la base $B$ y altura $h$ tienen un volumen de
$$
V = B \cdot h .
$$
Se parte del ortoedro de dimensiones $a$, $b$ y $c$, que, si sus dimensiones son enteras, se descompone en $abc$ cubos de arista $1$ y tiene un volumen de $V = abc$. Los demás casos se deducen del principio de Cavalieri al comparar el sólido con un ortoedro de base equivalente e igual altura. Para el cilindro, $B = \pi r^2$, por lo que $V = \pi r^2 h$. El prisma recto de altura $10$ cuya base es el triángulo rectángulo de catetos $3$ y $4$ tiene un volumen de $6 \cdot 10 = 60$. El cilindro de radio $3$ y altura $5$ tiene un volumen de $\pi \cdot 9 \cdot 5 = 45\pi$.
:::

:::teorema{#volume-piramide-cono titolo="Volumen de la pirámide y del cono"}
Una pirámide y un cono con área de la base $B$ y altura $h$ tienen un volumen de
$$
V = \frac{1}{3}\, B \cdot h .
$$
Un prisma de base triangular se descompone en tres pirámides de modo que la primera y la segunda, y a su vez la segunda y la tercera, pueden compararse eligiendo bases equivalentes y alturas iguales, por lo que son equivalentes. Una de las tres tiene la misma base y la misma altura que el prisma, así que su volumen es un tercio del volumen del prisma. El principio de Cavalieri permite extender la fórmula a todas las pirámides y a los conos. La pirámide de base cuadrada de lado $6$ y altura $4$ tiene un volumen de $\dfrac{1}{3} \cdot 36 \cdot 4 = 48$. El cono de radio $3$ y altura $4$ tiene un volumen de $\dfrac{1}{3}\,\pi \cdot 9 \cdot 4 = 12\pi$, un tercio del volumen del cilindro de la misma base y altura.
:::

:::teorema{#volume-tronchi titolo="Volumen de los troncos de pirámide y de cono"}
Un tronco de pirámide con bases de áreas $B$ y $B'$ y altura $h$ y un tronco de cono de radios $R$ y $r$ y altura $h$ tienen, respectivamente, los siguientes volúmenes
$$
V = \frac{h}{3} \left( B + B' + \sqrt{B B'} \right) ,
\qquad
V = \frac{\pi h}{3} \left( R^2 + R r + r^2 \right) .
$$
Las fórmulas se obtienen restando del volumen de la pirámide o del cono completos el volumen de la pirámide o del cono que se separa al realizar el corte. El tronco de pirámide de bases cuadradas de lados $10$ y $4$ y altura $4$ tiene un volumen de $\dfrac{4}{3}\,(100 + 16 + 40) = 208$. El tronco de cono con $R = 6$, $r = 3$ y $h = 4$ tiene un volumen de $\dfrac{4\pi}{3}\,(36 + 18 + 9) = 84\pi$.
:::

::::teorema{#volume-sfera titolo="Volumen de la esfera"}
La esfera de radio $R$ tiene un volumen de
$$
V = \frac{4}{3}\,\pi R^3 .
$$
La esfera de radio $3$ tiene un volumen de $\dfrac{4}{3}\,\pi \cdot 27 = 36\pi$. El volumen de la esfera es igual a dos tercios del volumen del cilindro circunscrito, de radio $R$ y altura $2R$, ya que $\dfrac{4}{3}\,\pi R^3 = \dfrac{2}{3} \cdot 2\pi R^3$.

:::dimostrazione
La idea es aplicar el principio de Cavalieri para comparar la semiesfera de radio $R$ con un sólido cuyo volumen sabemos calcular. Este sólido, llamado **anticlepsidra**, se obtiene al quitar de un cilindro de radio $R$ y altura $R$ el cono interior cuya base es la base superior del cilindro y cuyo vértice es el centro de la base inferior. Se apoyan la semiesfera y la anticlepsidra en el mismo plano y se cortan con un plano paralelo situado a una distancia $d$, con $0 \leq d \leq R$.

Por el teorema de las secciones de la esfera, la sección de la semiesfera es un círculo de radio $\sqrt{R^2 - d^2}$ y su área es $\pi\,(R^2 - d^2)$. La sección de la anticlepsidra es una corona circular de radio exterior $R$. El radio interior es $d$ porque el radio del cono es igual a su altura y, por tanto, a una distancia $d$ del vértice su sección tiene radio $d$. Así pues, el área de la corona es $\pi R^2 - \pi d^2 = \pi\,(R^2 - d^2)$.

::grafico{assi=0 uguale=1 poligoni="-2.4,1.7 2.4,1.7 2.4,1.9 -2.4,1.9;5,1.7 6.2,1.7 6.2,1.9 5,1.9;9.8,1.7 11,1.7 11,1.9 9.8,1.9" linee="3,0 2.99,0.2 2.97,0.39 2.94,0.59 2.9,0.78 2.84,0.96 2.77,1.15 2.69,1.33 2.6,1.5 2.49,1.67 2.38,1.83 2.26,1.98 2.12,2.12 1.98,2.26 1.83,2.38 1.67,2.49 1.5,2.6 1.33,2.69 1.15,2.77 0.96,2.84 0.78,2.9 0.59,2.94 0.39,2.97 0.2,2.99 0,3 -0.2,2.99 -0.39,2.97 -0.59,2.94 -0.78,2.9 -0.96,2.84 -1.15,2.77 -1.33,2.69 -1.5,2.6 -1.67,2.49 -1.83,2.38 -1.98,2.26 -2.12,2.12 -2.26,1.98 -2.38,1.83 -2.49,1.67 -2.6,1.5 -2.69,1.33 -2.77,1.15 -2.84,0.96 -2.9,0.78 -2.94,0.59 -2.97,0.39 -2.99,0.2 -3,0;-3,0 3,0;5,0 11,0 11,3 5,3 5,0;5,3 8,0 11,3" segmenti="0,0,0,1.8;8,0,8,1.8" etichette="-0.1,-0.55,O;7.9,-0.55,O′;-1.3,3.35,Semiesfera;5.4,3.3,Cilindro sin cono;0.12,0.7,d;8.12,0.7,d" xmin=-3.6 xmax=11.6 ymin=-1.15 ymax=3.95 legenda=0 titolo="Secciones axiales de la semiesfera de radio $R$ y de la anticlepsidra. A una distancia $d$ del plano de la base, las dos secciones que se indican en color tienen la misma área $\pi\left(R^2 - d^2\right)$"}

Las secciones tienen la misma área para cada valor de $d$, por lo que, según el principio de Cavalieri, los dos sólidos son equivalentes. El volumen de la semiesfera es entonces
$$
\pi R^2 \cdot R - \frac{1}{3}\,\pi R^2 \cdot R = \frac{2}{3}\,\pi R^3 ,
$$
y el volumen de la esfera es el doble, es decir, $\dfrac{4}{3}\,\pi R^3$.
:::
::::

:::teorema{#area-sfera titolo="Área de la superficie esférica"}
El área de la superficie esférica de radio $R$ es $A = 4\pi R^2$, cuatro veces el área de un círculo máximo. La fórmula se justifica dividiendo la superficie en muchas partes pequeñas y uniéndolas con el centro. Se obtienen sólidos que se aproximan a pirámides de altura $R$ y cuyos volúmenes suman aproximadamente $\dfrac{1}{3}\,A R$. Al tomar el límite cuando las partes se hacen cada vez más pequeñas e igualar el resultado a $\dfrac{4}{3}\,\pi R^3$ se obtiene $A = 4\pi R^2$. Para $R = 3$, el área es $36\pi$.
:::

:::osservazione{#solidi-simili titolo="Áreas y volúmenes de sólidos semejantes"}
Si dos sólidos son semejantes con razón de semejanza $k$, es decir, si las longitudes del segundo son $k$ veces las del primero, las áreas están en la razón $k^2$ y los volúmenes en la razón $k^3$. Al duplicar el radio de una esfera, el área se multiplica por $4$ y el volumen por $8$. Para $R = 3$ y $R = 6$, los volúmenes son $36\pi$ y $288\pi$. Lo mismo ocurre al cambiar de unidad de medida, ya que de $1\,\mathrm{m} = 100\,\mathrm{cm}$ se deducen $1\,\mathrm{m}^2 = 10^4\,\mathrm{cm}^2$ y $1\,\mathrm{m}^3 = 10^6\,\mathrm{cm}^3$.
:::

## Sólidos inscritos y circunscritos

:::definizione{#inscritto-circoscritto titolo="Sólidos inscritos y circunscritos"}
Un poliedro está **inscrito** en una esfera si todos sus vértices están en la superficie esférica. Se dice entonces que la esfera está **circunscrita** al poliedro. Una esfera está **inscrita** en un poliedro si es tangente a todas sus caras. Se utiliza la misma terminología para los cuerpos de revolución. Un cono está inscrito en una esfera si el vértice y la circunferencia de la base están en la superficie esférica, y un cilindro está inscrito en un cono si una base se apoya en la base del cono y la circunferencia de la otra base está en la superficie lateral.

Los problemas con estos sólidos se resuelven casi siempre en una **sección axial**, es decir, mediante un plano que contiene el eje de simetría. En esta sección, el problema se convierte en uno de geometría plana. En un cubo de arista $2$, la esfera inscrita tiene radio $1$, la mitad de la arista, y la esfera circunscrita tiene radio $\sqrt{3}$, la mitad de la diagonal $2\sqrt{3}$.
:::

::::teorema{#raggio-sfera-inscritta titolo="Radio de la esfera inscrita en un poliedro"}
Si un poliedro de volumen $V$ y área total $A_t$ admite una esfera inscrita, el radio de la esfera es
$$
r = \frac{3V}{A_t} .
$$
Para la pirámide regular de base cuadrada de lado $6$ y altura $4$, el volumen es $48$ y el área total es $96$, por lo que $r = \dfrac{3 \cdot 48}{96} = \dfrac{3}{2}$. El resultado se comprueba en la sección obtenida con el plano que pasa por $V$ y es perpendicular a dos lados opuestos de la base. Esta sección es un triángulo isósceles de base $6$ y lados iguales de longitud $5$. El radio de su circunferencia inscrita es el área dividida entre el semiperímetro, es decir, $\dfrac{12}{8} = \dfrac{3}{2}$.

::grafico{assi=0 uguale=1 curve="1.5*cos(t),1.5+1.5*sin(t),0,6.29;0+(1.2)*t,1.5+(0.9)*t,0,1" linee="-3,0 3,0 0,4 -3,0" segmenti="0,0,0,4" etichette="0.12,-0.5,H;0.12,4.1,V;3.1,-0.4,M;-0.45,1.5,O;0.45,2.15,r" xmin=-3.6 xmax=3.7 ymin=-1.1 ymax=4.7 legenda=0 titolo="Sección de la pirámide regular de base cuadrada de lado $6$ y altura $4$ con el plano que pasa por $V$ y es perpendicular a dos lados opuestos de la base. El círculo de centro $O$ y radio $r = \dfrac{3}{2}$ es la sección de la esfera inscrita"}

:::dimostrazione
La idea es descomponer el poliedro en pirámides con vértice en el centro $O$ de la esfera inscrita. Se une $O$ con los vértices del poliedro y se obtiene una pirámide por cada cara, con esa cara como base y vértice $O$. La esfera es tangente a cada cara, por lo que la distancia de $O$ al plano de cada cara es el radio $r$ y todas las pirámides tienen altura $r$. Si $B_1, B_2, \dots, B_n$ son las áreas de las caras, la suma de los volúmenes es
$$
V = \frac{1}{3}\,B_1 r + \frac{1}{3}\,B_2 r + \dots + \frac{1}{3}\,B_n r = \frac{1}{3}\,A_t \, r .
$$
Al despejar $r$ se obtiene $r = \dfrac{3V}{A_t}$.
:::
::::

:::esempio{titolo="Cono inscrito en una esfera"}
Un cono de altura $h$ está inscrito en una esfera de radio $R$, con $R < h < 2R$, de modo que el centro de la esfera está en el interior del cono. En la sección axial, el centro $O$ de la esfera está en la altura $VK$ del cono, a una distancia $h - R$ del centro $K$ de la base, y un punto $P$ de la circunferencia de la base dista $R$ de $O$. El triángulo $OKP$ es rectángulo en $K$, por lo que el radio de la base $r$ del cono cumple
$$
r^2 = R^2 - (h - R)^2 = 2Rh - h^2 .
$$
Para $R = 5$ y $h = 8$ se obtiene $r^2 = 80 - 64 = 16$, es decir, $r = 4$, y el volumen del cono es $\dfrac{1}{3}\,\pi \cdot 16 \cdot 8 = \dfrac{128}{3}\,\pi$.
:::
