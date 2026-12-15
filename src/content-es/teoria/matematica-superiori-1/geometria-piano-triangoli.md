---
titolo: "Geometría plana y triángulos"
sommario: "Segmentos, ángulos, congruencia y construcción de triángulos, con demostraciones y contraejemplos."
---

## Puntos, rectas y segmentos

:::definizione{#concetti titolo="A partir de dos puntos distintos"}

Una **recta** es una línea recta que se prolonga indefinidamente en ambos sentidos. Los puntos se denotan con letras mayúsculas. Por dos puntos distintos $A$ y $B$, es decir, dos puntos que no coinciden, pasa una sola recta, llamada recta $AB$.

Con los mismos dos puntos también se determinan los siguientes elementos.

- La **semirrecta** de origen $A$ que pasa por $B$ es la parte de la recta que comienza en $A$ y se prolonga indefinidamente en el sentido de $B$. El punto $A$ es el **origen** de la semirrecta.
- El **segmento** $AB$ es la parte de la recta formada por $A$, por $B$ y por los puntos situados entre ambos. Los puntos $A$ y $B$ son los **extremos** del segmento.

La notación $AB$ indica el segmento y, en una igualdad como $AB=6$, su longitud, que se mide, por ejemplo, en centímetros (símbolo $\mathrm{cm}$). La **distancia** entre dos puntos es la longitud del segmento que los une.

Tres o más puntos están **alineados** si pertenecen a la misma recta.

Un punto $M$ del segmento $AB$ lo divide en los tramos $AM$ y $MB$, y la longitud del segmento es la suma de las longitudes de ambos tramos.

$$
AB=AM+MB.
$$

El **punto medio** de $AB$ es el punto $M$ del segmento para el que se cumple $AM=MB$. Por tanto, cada tramo mide la mitad del segmento.

$$
AM=MB=\frac{AB}{2}.
$$

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=8.8 ymin=-0.85 ymax=0.85 linee="0,0 8,0" punti="0,0;3,0;6,0;8,0" etichette="0,-0.44,A;3,-0.44,M;6,-0.44,B;8,-0.44,C;1.5,0.36,3;4.5,0.36,3;7,0.36,2" titolo="$M$ es el punto medio de $AB$ y $AC=AB+BC$"}

En la figura, $AB=6$ y $M$ es el punto medio de $AB$, por lo que $AM=MB=\dfrac{6}{2}=3$. El punto $B$ está entre $A$ y $C$, de modo que $AC=AB+BC=6+2=8$.

Saber únicamente que $A,B,C$ están alineados no permite determinar el orden de los puntos en la recta, del que depende la suma que hay que plantear. Si $C$ está entre $A$ y $B$, se cumple $AB=AC+CB$. Dados $AB=8$ y $AC=5$, si $C$ está entre $A$ y $B$ se tiene $BC=8-5=3$, mientras que si $A$ está entre $B$ y $C$ se tiene $BC=8+5=13$.

En la definición de punto medio, la pertenencia al segmento es necesaria porque también hay puntos fuera de la recta $AB$ que están a la misma distancia de $A$ y de $B$.

:::

## Relaciones entre ángulos

::::teorema{#regole titolo="Ángulos complementarios, suplementarios y opuestos por el vértice"}

Un **ángulo** es la parte del plano comprendida entre dos semirrectas que tienen el mismo origen. Las dos semirrectas son los **lados** del ángulo y el origen común es el **vértice**. La **amplitud** de un ángulo mide la abertura entre sus lados y se expresa en grados (símbolo $^\circ$).

Los ángulos se denotan con las letras griegas minúsculas $\alpha$ (alfa), $\beta$ (beta), $\gamma$ (gamma), $\delta$ (delta). El ángulo de vértice $O$ cuyos lados pasan por $A$ y por $B$ se escribe $\widehat{AOB}$, con la letra del vértice en el centro. Dos ángulos son **congruentes** si tienen la misma amplitud. Dos segmentos son congruentes si tienen la misma longitud.

Los ángulos reciben distintos nombres según su amplitud.

- Un ángulo **agudo** tiene una amplitud positiva menor que $90^\circ$, por ejemplo, $40^\circ$.
- Un ángulo **recto** mide $90^\circ$.
- Un ángulo **obtuso** mide más de $90^\circ$ y menos de $180^\circ$, por ejemplo, $130^\circ$.
- Un ángulo **llano** mide $180^\circ$. Sus lados son **semirrectas opuestas**, es decir, dos semirrectas con el mismo origen que juntas forman una recta.
- Un ángulo **completo** mide $360^\circ$.

Entre dos ángulos pueden darse las siguientes relaciones.

- Dos ángulos son **complementarios** si la suma de sus amplitudes es $90^\circ$. Los ángulos de $23^\circ$ y $67^\circ$ son complementarios porque $23^\circ+67^\circ=90^\circ$.
- Dos ángulos son **suplementarios** si la suma de sus amplitudes es $180^\circ$.
- Dos ángulos son **consecutivos** si tienen el mismo vértice y un lado común, y están situados a ambos lados de ese lado común.
- Dos ángulos son **adyacentes** si son consecutivos y los dos lados no comunes son semirrectas opuestas. Juntos forman un ángulo llano, por lo que dos ángulos adyacentes son suplementarios.
- Dos rectas **secantes**, es decir, dos rectas que se cortan en un único punto, forman cuatro ángulos alrededor de ese punto. Dos de estos ángulos son **opuestos por el vértice** si los lados de uno son las semirrectas opuestas a los lados del otro. Dos ángulos opuestos por el vértice son congruentes.

Dos rectas son **perpendiculares** si al cortarse forman cuatro ángulos rectos.

:::dimostrazione

En la figura, las dos rectas se cortan en $O$. Los ángulos $\alpha$ y $\gamma$ son opuestos por el vértice y el ángulo $\beta$ es adyacente a ambos.

Los ángulos $\alpha$ y $\beta$ son adyacentes, por lo que $\alpha+\beta=180^\circ$. También $\beta$ y $\gamma$ son adyacentes, por lo que $\beta+\gamma=180^\circ$. Las dos sumas son, por tanto, iguales, $\alpha+\beta=\beta+\gamma$, y al restar $\beta$ a ambos miembros de la igualdad queda $\alpha=\gamma$.

El razonamiento también es válido cuando las dos rectas son perpendiculares y los cuatro ángulos miden $90^\circ$.

:::

::grafico{assi=0 uguale=1 xmin=-3 xmax=3 ymin=-2.25 ymax=2.25 linee="-2.7,0 2.7,0;-2.4,-1.75 2.4,1.75" punti="0,0" etichette="1.35,0.43,α;-0.28,1.05,β;-1.35,-0.58,γ;0.3,-0.25,O" titolo="Los ángulos $\alpha$ y $\gamma$ son suplementarios de $\beta$"}

::::

:::esempio{titolo="Bisectriz y ángulos adyacentes"}

La **bisectriz** de un ángulo es la semirrecta que tiene su origen en el vértice, está en el interior del ángulo y lo divide en dos ángulos congruentes. Si el ángulo mide $68^\circ$, cada parte mide $\dfrac{68^\circ}{2}=34^\circ$.

Al prolongar un lado del ángulo de $68^\circ$ más allá del vértice se obtiene el ángulo adyacente, es decir, su suplementario, que mide $180^\circ-68^\circ=112^\circ$. Su bisectriz lo divide en dos partes de $\dfrac{112^\circ}{2}=56^\circ$.

El ángulo entre las dos bisectrices está formado por las dos mitades contiguas al lado común, por lo que mide $34^\circ+56^\circ=90^\circ$.

:::

## Triángulos y criterios de congruencia

:::definizione{titolo="Vértices y correspondencia"}

Un **triángulo** es la figura formada por tres puntos no alineados, los **vértices**, y por los tres segmentos que los unen, los **lados**. El triángulo de vértices $A$, $B$, $C$ se escribe $ABC$. Sus **ángulos interiores** tienen sus vértices en $A$, en $B$ y en $C$. El ángulo en $A$ se escribe $\widehat A$ o bien $\widehat{BAC}$.

Cada lado es **opuesto** al vértice que no pertenece a él y al ángulo situado en ese vértice. El lado $BC$ es opuesto al vértice $A$. El **perímetro** es la suma de las longitudes de los tres lados. Un triángulo de lados de $3$, $4$ y $5$ centímetros tiene un perímetro de $3+4+5=12\,\mathrm{cm}$.

Según sus lados, un triángulo es

- **escaleno** si los tres lados tienen longitudes distintas, como $3$, $4$, $5$.
- **isósceles** si al menos dos lados son congruentes, como $5$, $5$, $6$.
- **equilátero** si los tres lados son congruentes, como $4$, $4$, $4$. Por tanto, un triángulo equilátero también es isósceles.

Según sus ángulos, un triángulo es

- **acutángulo** si sus tres ángulos son agudos.
- **rectángulo** si uno de sus ángulos es recto. Los dos lados que forman el ángulo recto se llaman **catetos** y el lado opuesto al ángulo recto se llama **hipotenusa**.
- **obtusángulo** si uno de sus ángulos es obtuso.

Dos triángulos son **congruentes** si se pueden superponer de modo que coincidan punto por punto. Para superponerlos se emplean los **movimientos rígidos**, que conservan las longitudes y las amplitudes. Estos movimientos son la traslación (la figura se desplaza sin girar), el giro alrededor de un punto y la reflexión respecto de una recta, como en un espejo. Los lados y los ángulos que coinciden al superponer las figuras se llaman **correspondientes** y son congruentes.

El símbolo $\cong$ se lee «es congruente con». En la expresión $ABC\cong DEF$, el orden de las letras indica qué vértices se superponen. El vértice $A$ corresponde a $D$, $B$ a $E$ y $C$ a $F$. En consecuencia, el lado $AB$ corresponde a $DE$, el lado $BC$ a $EF$ y el lado $AC$ a $DF$. La misma congruencia también se escribe $BCA\cong EFD$ porque se ha cambiado el orden de los vértices del mismo modo en los dos triángulos.

:::

::::teorema{#metodo titolo="Datos suficientes para la congruencia"}

Un triángulo tiene seis elementos, tres lados y tres ángulos. Un **criterio de congruencia** es un conjunto de tres igualdades entre elementos correspondientes que basta para concluir que dos triángulos son congruentes. Cada uno de los tres criterios tiene una sigla en la que L significa lado y A significa ángulo. El orden de las letras indica la posición de los elementos. En LAL, el ángulo está entre los dos lados y en ALA, el lado está entre los dos ángulos.

| Criterio | Datos que se deben comprobar |
|---|---|
| Lado-ángulo-lado, LAL | Dos lados y el ángulo comprendido entre ellos |
| Ángulo-lado-ángulo, ALA | Un lado y los dos ángulos situados en sus extremos |
| Lado-lado-lado, LLL | Los tres lados |

El ángulo **comprendido** entre dos lados es el ángulo cuyo vértice es el punto común a los dos lados. En el triángulo $ABC$, el ángulo comprendido entre $AB$ y $AC$ es el ángulo en $A$.

Las igualdades siempre se refieren a elementos correspondientes. Una vez establecida la congruencia, los otros tres pares de elementos correspondientes también son congruentes.

:::dimostrazione

La idea es demostrar que los datos de cada criterio dejan una sola posición posible para el tercer vértice.

Se superpone un lado del primer triángulo al lado correspondiente del segundo, que tiene la misma longitud. La recta que contiene este lado divide el plano en dos partes llamadas **semiplanos**. Se colocan los terceros vértices de ambos triángulos en el mismo semiplano, reflejando uno de los triángulos respecto de esa recta si es necesario.

- **LAL.** El ángulo comprendido determina la semirrecta que parte de un extremo del lado superpuesto y que contiene el segundo lado. En una semirrecta solo hay un punto a una distancia dada del origen. Por tanto, la longitud del segundo lado determina el tercer vértice.
- **ALA.** Los dos ángulos situados en los extremos del lado superpuesto determinan dos semirrectas, una con origen en cada extremo. Dos semirrectas situadas en rectas distintas tienen a lo sumo un punto en común, es decir, uno o ninguno. Existe un punto común porque existen los triángulos, y ese punto es el tercer vértice.
- **LLL.** Las longitudes de los otros dos lados son las distancias del tercer vértice a los dos extremos del lado superpuesto. La **circunferencia** de centro $P$ y radio $r$ está formada por los puntos que se encuentran a una distancia $r$ de $P$. Por tanto, el tercer vértice pertenece a dos circunferencias cuyos centros son los dos extremos y cuyos radios son las dos longitudes. Dos circunferencias de este tipo tienen a lo sumo un punto común en cada semiplano. Los dos puntos, uno en cada semiplano, son simétricos respecto de la recta que contiene el lado, por lo que los dos triángulos que se obtienen son congruentes.

En los tres casos, los terceros vértices coinciden, de modo que los dos triángulos se superponen y, por tanto, son congruentes.

:::

::::

:::esempio{titolo="Asociación de lados y vértices"}

En los dos triángulos de la primera figura se cumple que $AB=DE=3$, $AC=DF=2$ y los ángulos en $A$ y en $D$ son rectos. Cada uno de los dos ángulos rectos está comprendido entre los dos lados dados, por lo que, según el criterio LAL, se tiene $ABC\cong DEF$. Los lados $BC$ y $EF$ unen vértices correspondientes, por lo que $BC=EF$, incluso sin conocer su medida.

::grafico{assi=0 uguale=1 xmin=-0.9 xmax=9 ymin=-0.85 ymax=2.9 linee="0,0 3,0 0,2 0,0;5,0 8,0 5,2 5,0;0,0.25 0.25,0.25 0.25,0;5,0.25 5.25,0.25 5.25,0" punti="0,0;3,0;0,2;5,0;8,0;5,2" etichette="-0.15,-0.42,A;3.1,-0.42,B;-0.18,2.35,C;4.85,-0.42,D;8.1,-0.42,E;4.82,2.35,F;1.5,-0.42,3;6.5,-0.42,3;-0.45,1,2;4.55,1,2" titolo="Los ángulos rectos están comprendidos entre los dos lados dados"}

En la segunda figura se construye un triángulo con el lado $AB=6$ y los otros dos lados de longitud $5$. El tercer vértice está a una distancia $5$ de $A$ y de $B$, por lo que pertenece a las dos circunferencias de radio $5$ con centros en $A$ y en $B$. En la figura solo se muestran dos arcos de dichas circunferencias. Hay dos puntos comunes, $C$ por encima de la recta $AB$ y $C'$ (se lee «ce prima») por debajo.

Los triángulos $ABC$ y $ABC'$ tienen lados de longitudes $6$, $5$ y $5$. Por el criterio LLL son congruentes. Los dos triángulos son simétricos respecto de la recta $AB$, es decir, se superponen mediante una reflexión respecto de esa recta.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=6.75 ymin=-4.8 ymax=4.8 curve="5*cos(t),5*sin(t),-1.04,1.04;6+5*cos(t),5*sin(t),2.1,4.18" linee="0,0 6,0 3,4 0,0;0,0 3,-4 6,0" punti="0,0;6,0;3,4;3,-4" etichette="-0.25,0.04,A;6.25,0.04,B;3,4.4,C;3,-4.55,C′" titolo="Por el criterio LLL, los dos puntos de intersección dan lugar a triángulos congruentes"}

:::

:::attenzione{titolo="Dos lados y un ángulo no comprendido entre ellos"}

Dos lados y un ángulo que *no* está comprendido entre ellos no bastan para asegurar la congruencia. Lo muestra un **contraejemplo**, es decir, un caso en el que los datos son iguales y la conclusión es falsa.

En una semirrecta de origen $A$ se toman, en este orden, los puntos $B_1$, $H$, $B_2$ con $AH=5$ y $HB_1=HB_2=4$. Se tiene entonces $AB_1=5-4=1$ y $AB_2=5+4=9$. En la perpendicular a la semirrecta en el punto $H$ se toma un punto $C$ con $HC=3$.

Los triángulos $HB_1C$ y $HB_2C$ tienen el lado $HC$ en común, los lados $HB_1$ y $HB_2$ congruentes y los ángulos en $H$ rectos. Cada ángulo recto está comprendido entre los dos lados considerados. Por el criterio LAL, los dos triángulos son congruentes, por lo que $CB_1=CB_2$.

Se comparan ahora los triángulos $AB_1C$ y $AB_2C$. Tienen el lado $AC$ en común, los lados $CB_1$ y $CB_2$ congruentes y el ángulo en $A$ en común. Sin embargo, en cada triángulo los dos lados dados se encuentran en el vértice $C$, por lo que el ángulo en $A$ no es el ángulo comprendido y el criterio LAL no se aplica. Los terceros lados son distintos, $AB_1=1$ y $AB_2=9$, de modo que los dos triángulos no son congruentes.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=9.9 ymin=-0.85 ymax=3.8 linee="0,0 9,0;0,0 5,3 1,0;5,3 9,0;5,0.23 5.23,0.23 5.23,0" segmenti="5,0,5,3" punti="0,0;1,0;5,0;9,0;5,3" etichette="-0.14,-0.4,A;1,-0.47,B₁;5,-0.44,H;9,-0.47,B₂;5,3.36,C" titolo="Las dos elecciones de $B$ dan bases distintas con el mismo ángulo en $A$"}

Tampoco bastan tres ángulos iguales. Dos triángulos equiláteros de lado $3$ y de lado $6$ tienen todos sus ángulos correspondientes de la misma amplitud y perímetros distintos, $9$ y $18$. Los tres ángulos determinan la forma del triángulo y dejan libre su tamaño.

:::

## Suma de los ángulos y ángulo exterior

::::teorema{#esempi titolo="Un ángulo llano en cada triángulo"}

En todo triángulo, la suma de los tres ángulos interiores es $180^\circ$, es decir, un ángulo llano. Si los ángulos interiores son $\alpha$, $\beta$ y $\gamma$, se cumple

$$
\alpha+\beta+\gamma=180^\circ.
$$

Cada ángulo interior tiene una amplitud mayor que $0^\circ$.

Un **ángulo exterior** de un triángulo es el ángulo formado por un lado y la prolongación de otro lado más allá del vértice común. Es adyacente al ángulo interior que tiene el mismo vértice. Cada ángulo exterior es igual a la suma de los dos ángulos interiores que no son adyacentes a él. En la segunda figura, el ángulo exterior en $B$ se denota con la letra griega $\varepsilon$ (épsilon) y mide

$$
\varepsilon=\alpha+\gamma.
$$

:::dimostrazione

Dos rectas son **paralelas** si están en el mismo plano y no se cortan. Cuando una tercera recta corta a dos rectas paralelas, dos ángulos situados entre las paralelas, a ambos lados de la tercera recta y con vértices distintos, se llaman **alternos internos** y son congruentes.

En la primera figura se traza por $C$ la recta paralela al lado $AB$. La recta $AC$ corta a las dos paralelas, y el ángulo $\alpha$ en $A$ y el ángulo en $C$ entre la paralela y $AC$, a la izquierda de $AC$, son alternos internos. Por tanto, este ángulo mide $\alpha$. Del mismo modo, al considerar la recta $BC$, el ángulo en $C$ entre la paralela y $BC$, a la derecha de $BC$, mide $\beta$.

Debajo de la paralela, alrededor de $C$, los tres ángulos $\alpha$, $\gamma$ y $\beta$ están uno junto a otro y forman el ángulo llano con vértice en $C$ y lados sobre la paralela. Por tanto, $\alpha+\gamma+\beta=180^\circ$.

En cuanto al ángulo exterior, en la segunda figura el lado $AB$ se prolonga más allá de $B$ hasta $D$. El ángulo exterior $\varepsilon=\widehat{CBD}$ y el ángulo interior $\beta$ son adyacentes, por lo que $\varepsilon+\beta=180^\circ$, es decir, $\varepsilon=180^\circ-\beta$. De la suma de los ángulos interiores se deduce $\alpha+\gamma=180^\circ-\beta$. Ambas expresiones son iguales a $180^\circ-\beta$, por lo que $\varepsilon=\alpha+\gamma$.

:::

::grafico{assi=0 uguale=1 xmin=-1.6 xmax=5.5 ymin=-0.8 ymax=2.9 linee="0,0 4,0 1,2 0,0;-1.2,2 5.15,2" punti="0,0;4,0;1,2" etichette="-0.12,-0.4,A;4.18,-0.4,B;1,2.39,C;0.58,0.28,α;3.12,0.19,β;0.35,1.62,α;1.23,1.48,γ;2.25,1.68,β" titolo="Los ángulos $\alpha$, $\gamma$ y $\beta$ forman un ángulo llano en $C$"}

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=6.4 ymin=-0.75 ymax=2.65 linee="0,0 6,0;0,0 1.5,2 4,0" punti="0,0;4,0;1.5,2;6,0" etichette="-0.13,-0.38,A;4,-0.38,B;1.46,2.36,C;6,-0.38,D;0.63,0.29,α;3.2,0.2,β;1.5,1.43,γ;4.37,0.49,ε" titolo="La prolongación hasta $D$ forma el ángulo exterior $\varepsilon=\alpha+\gamma$"}

::::

:::esempio{titolo="Cálculo y comprobación del tercer ángulo"}

Se conocen dos ángulos interiores de un triángulo, de $48^\circ$ y $67^\circ$. Su suma es $48^\circ+67^\circ=115^\circ$. El tercer ángulo es lo que falta para llegar a $180^\circ$.

$$
180^\circ-115^\circ=65^\circ.
$$

Los tres ángulos, $48^\circ$, $67^\circ$ y $65^\circ$, son menores que $90^\circ$, por lo que el triángulo es acutángulo.

En un triángulo rectángulo, el ángulo recto mide $90^\circ$, por lo que para los otros dos ángulos quedan $180^\circ-90^\circ=90^\circ$. Los dos ángulos agudos de un triángulo rectángulo son, por tanto, complementarios. Si uno mide $31^\circ$, el otro mide $90^\circ-31^\circ=59^\circ$.

En un triángulo $ABC$, el ángulo exterior en $B$ mide $124^\circ$ y el ángulo interior en $A$ mide $46^\circ$. El ángulo interior en $B$ es adyacente al ángulo exterior, por lo que mide $180^\circ-124^\circ=56^\circ$. El ángulo exterior en $B$ es la suma de los ángulos interiores en $A$ y en $C$, por lo que el ángulo en $C$ mide $124^\circ-46^\circ=78^\circ$. Como comprobación, la suma de los tres ángulos interiores es $46^\circ+56^\circ+78^\circ=180^\circ$.

:::

## Mediana, altura y bisectriz

:::definizione{#segmenti-triangolo titolo="Tres segmentos desde el mismo vértice"}

De cada vértice de un triángulo parten tres segmentos que reciben un nombre específico. Para el vértice $A$ del triángulo $ABC$ son los siguientes.

- La **mediana** es el segmento que une $A$ con el punto medio $M$ del lado opuesto $BC$.
- La **altura** es el segmento que parte de $A$ y llega a la recta $BC$ formando con ella un ángulo recto. El punto $H$ al que llega se llama **pie** de la altura.
- La **bisectriz** del ángulo en $A$ corta al lado $BC$ en un punto $D$, y los dos ángulos $\widehat{BAD}$ y $\widehat{DAC}$ son congruentes. También se llama bisectriz del triángulo al segmento $AD$.

Se dice que cada uno de estos segmentos es *relativo* al lado $BC$, es decir, al lado al que llega.

::grafico{assi=0 uguale=1 xmin=-1.75 xmax=5.65 ymin=-0.85 ymax=3.25 linee="-1,2.6 0,0 5,0 -1,2.6 2.5,0;-1,0 0,0;-1,0.24 -0.76,0.24 -0.76,0" segmenti="-1,2.6,-1,0" punti="-1,2.6;-1,0;0,0;2.5,0;5,0" etichette="-1.14,2.97,A;-1.06,-0.43,H;-0.03,-0.43,B;2.5,-0.43,M;5.12,-0.43,C" titolo="En este triángulo, $AM$ llega al punto medio y la altura $AH$ es exterior"}

En el triángulo de la figura, $BC=5$. El punto $M$ es el punto medio de $BC$, por lo que $BM=MC=2{,}5$ y $AM$ es la mediana. El ángulo en $B$ es obtuso, de modo que la perpendicular trazada desde $A$ corta a la recta $BC$ en la prolongación del lado más allá de $B$, y la altura $AH$ queda fuera del triángulo. En cambio, el pie está en el lado $BC$ cuando los ángulos en $B$ y en $C$ son agudos. Si el ángulo en $B$ es recto, el pie coincide con $B$ y la altura es el cateto $AB$.

Cada segmento se reconoce por un dato distinto.

- La igualdad $BM=MC$, con $M$ en el lado $BC$, indica que $AM$ es la mediana.
- Un ángulo recto entre el segmento y la recta $BC$ identifica la altura.
- La igualdad $\widehat{BAD}=\widehat{DAC}$ entre los ángulos en $A$ identifica la bisectriz. En cambio, los ángulos que forma $AD$ con $BC$ en $D$ sirven para reconocer una altura.

:::

## El triángulo isósceles

::::teorema{#problemi titolo="Lados iguales, ángulos de la base y segmento trazado desde el vértice"}

En un triángulo isósceles, los dos lados congruentes se llaman **lados iguales** y el tercer lado se llama **base**. El **ángulo del vértice** es el ángulo comprendido entre los dos lados iguales. Los **ángulos de la base** son los otros dos, cuyos vértices son los extremos de la base.

Si en el triángulo $ABC$ se tiene $AB=AC$, la base es $BC$ y se cumplen dos propiedades.

- Los ángulos de la base, es decir, los ángulos en $B$ y en $C$, son congruentes.
- La bisectriz del ángulo del vértice $A$ es también mediana y altura relativa a la base.

En el triángulo de la figura, $BC=4$ y la bisectriz $AD$ llega al punto medio de la base, con $BD=DC=2$, formando un ángulo recto.

:::dimostrazione

Se traza la bisectriz del ángulo en $A$ y se llama $D$ al punto en el que corta al lado $BC$. En los dos triángulos $ABD$ y $ACD$ se cumplen tres igualdades.

- $AB=AC$ por hipótesis, es decir, porque lo afirma el enunciado.
- $\widehat{BAD}=\widehat{DAC}$ porque $AD$ es la bisectriz.
- El lado $AD$ es común.

Los ángulos $\widehat{BAD}$ y $\widehat{DAC}$ están comprendidos entre estos lados, por lo que, según el criterio LAL, se tiene $ABD\cong ACD$, donde $A$ corresponde a $A$, $B$ a $C$ y $D$ a $D$. Los elementos correspondientes son congruentes, por lo que

$$
\widehat{ABD}=\widehat{ACD},\qquad BD=DC,\qquad \widehat{ADB}=\widehat{ADC}.
$$

La primera igualdad indica que los ángulos de la base son congruentes. Por la segunda, $D$ es el punto medio de $BC$, de modo que $AD$ es la mediana. En la tercera, los dos ángulos en $D$ son adyacentes y, por tanto, su suma es $180^\circ$. Como son congruentes, cada uno mide $\dfrac{180^\circ}{2}=90^\circ$. El segmento $AD$ es, por tanto, perpendicular a $BC$, es decir, es la altura.

:::

::grafico{assi=0 uguale=1 xmin=-2.8 xmax=2.8 ymin=-0.95 ymax=3.7 linee="-2,0 2,0 0,3 -2,0;0,3 0,0;0,0.24 0.24,0.24 0.24,0;-1,-0.1 -1,0.1;1,-0.1 1,0.1" punti="0,3;-2,0;2,0;0,0" etichette="0,3.36,A;-2.14,-0.38,B;2.14,-0.38,C;0,-0.43,D" titolo="La bisectriz $AD$ es también altura y mediana"}

::::

::::teorema{#isoscele-converso titolo="De los ángulos de la base a los lados"}

Si en un triángulo $ABC$ los ángulos en $B$ y en $C$ son congruentes, entonces $AB=AC$. Por tanto, el triángulo es isósceles de base $BC$.

Este teorema es el recíproco del teorema de los ángulos de la base y sirve para reconocer un triángulo isósceles a partir de sus ángulos. En un triángulo con ángulos de $70^\circ$, $70^\circ$ y $40^\circ$ son congruentes los dos lados opuestos a los ángulos de $70^\circ$.

:::dimostrazione

Se compara el triángulo consigo mismo intercambiando los vértices $B$ y $C$, es decir, se compara $ABC$ con $ACB$. El símbolo $\leftrightarrow$ se lee «corresponde a». Las correspondencias son $A\leftrightarrow A$, $B\leftrightarrow C$ y $C\leftrightarrow B$.

- El lado $BC$ del primero corresponde al lado $CB$ del segundo. Es el mismo segmento, por lo que las longitudes son iguales.
- El ángulo en $B$ del primero corresponde al ángulo en $C$ del segundo. Los dos ángulos son congruentes por hipótesis.
- El ángulo en $C$ del primero corresponde al ángulo en $B$ del segundo. Estos también son congruentes por hipótesis.

Son iguales un lado y los dos ángulos situados en sus extremos, por lo que el criterio ALA da $ABC\cong ACB$. En esta congruencia, el lado $AB$ del primer triángulo corresponde al lado $AC$ del segundo, por lo que $AB=AC$.

:::

::::

:::esempio{titolo="Qué ángulo se repite"}

Si el ángulo del vértice mide $44^\circ$, cada ángulo de la base mide

$$
\frac{180^\circ-44^\circ}{2}=\frac{136^\circ}{2}=68^\circ.
$$

Si, en cambio, se conoce un ángulo de la base de $52^\circ$, el otro ángulo de la base también mide $52^\circ$ y el ángulo del vértice mide

$$
180^\circ-2\cdot52^\circ=180^\circ-104^\circ=76^\circ.
$$

Si se sabe que un ángulo de un triángulo isósceles mide $40^\circ$ sin saber de cuál se trata, los ángulos son $40^\circ$, $70^\circ$, $70^\circ$ cuando ese ángulo es el del vértice y $40^\circ$, $40^\circ$, $100^\circ$ cuando es uno de los de la base.

Un ángulo de la base de un triángulo isósceles siempre es agudo. Dos ángulos de la base de $90^\circ$ o más sumarían al menos $180^\circ$, y para el ángulo del vértice quedaría una amplitud nula o negativa.

:::

## Construcción de un triángulo a partir de tres longitudes

::::teorema{#disuguaglianza titolo="La desigualdad triangular"}

En todo triángulo, cada lado es menor que la suma de los otros dos y mayor que su diferencia. Esta propiedad se llama **desigualdad triangular**.

Sean $a$ y $b$ las longitudes de dos lados, ambas positivas. Una longitud positiva $c$ puede ser la del tercer lado de un triángulo si y solo si

$$
|a-b|<c<a+b.
$$

El símbolo $|a-b|$ es el **valor absoluto** de $a-b$ e indica la diferencia entre la longitud mayor y la menor, por ejemplo, $|3-5|=5-3=2$. La expresión «si y solo si» indica que el triángulo existe cuando $c$ cumple la doble desigualdad y que no existe en los demás casos.

:::dimostrazione

Primero se demuestra que en un triángulo se cumplen las desigualdades. El camino más corto entre dos puntos es el segmento que los une. El lado de longitud $c$ une dos vértices, mientras que el camino entre los mismos vértices que pasa por el tercer vértice está formado por los otros dos lados y mide $a+b$. El tercer vértice está fuera de la recta que contiene el lado, por lo que este camino es más largo que el lado y se tiene $c<a+b$. El mismo razonamiento aplicado a los otros dos lados da $a<b+c$ y $b<a+c$. Al restar $b$ a ambos miembros de $a<b+c$ se obtiene $a-b<c$, y al restar $a$ en $b<a+c$ se obtiene $b-a<c$. Uno de los dos números $a-b$ y $b-a$ es $|a-b|$, por lo que $|a-b|<c$.

A continuación se muestra cómo se construye el triángulo. Se dibuja un segmento $AB$ de longitud $c$ y se trazan dos circunferencias, una de centro $A$ y radio $a$, y la otra de centro $B$ y radio $b$. El tercer vértice es un punto común a las dos circunferencias. El número de puntos comunes depende de la distancia $c$ entre los centros.

- Si $|a-b|<c<a+b$, las circunferencias se cortan en dos puntos, uno en cada semiplano respecto de la recta $AB$. Cada uno de los dos puntos es un posible tercer vértice. Por el criterio LLL, los dos triángulos que se obtienen son congruentes.
- Si $c=a+b$ o bien $c=|a-b|$, las circunferencias se tocan en un solo punto, llamado punto de tangencia, que se encuentra en la recta $AB$. En este caso se obtienen tres puntos alineados y ningún triángulo. La figura muestra el caso $a=5$, $b=3$ y $c=8=5+3$.
- En los demás casos, las circunferencias no tienen puntos en común.

:::

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=8.7 ymin=-1.75 ymax=1.8 curve="5*cos(t),5*sin(t),-0.30,0.30;8+3*cos(t),3*sin(t),2.66,3.62" linee="0,0 8,0" punti="0,0;5,0;8,0" etichette="0,-0.35,A;5,-0.43,C;8,-0.35,B;2.5,0.28,5;6.5,0.28,3" titolo="Con $AB=5+3$, los arcos se tocan en un punto alineado con los centros"}

::::

:::esempio{titolo="Comprobaciones de los datos"}

Dos lados miden $4$ y $7$ centímetros. Se tiene $|4-7|=3$ y $4+7=11$, por lo que la condición que debe cumplir el tercer lado es $3<c<11$. Los valores de $c$ mayores que $3$ y menores que $11$ forman un **intervalo**, que también se escribe $\left(3,\,11\right)$. Los valores $3$ y $11$ son los extremos del intervalo y quedan excluidos.

Las longitudes de $5$ y $10$ centímetros cumplen la condición. Con $c=3$ se tiene $7=4+3$. El lado más largo sería igual a la suma de los otros dos, por lo que los tres puntos estarían alineados.

Si ya se conocen tres longitudes positivas, basta una sola comparación, la de la longitud mayor con la suma de las otras dos. Las desigualdades para las dos longitudes menores se cumplen en cualquier caso porque en el miembro derecho aparece la longitud mayor sumada a un número positivo.

:::

## Del perímetro a los lados

:::esempio{#applicazioni titolo="Distinción entre la base y los lados congruentes"}

Un triángulo isósceles tiene un perímetro de $32\,\mathrm{cm}$ y una base de $8\,\mathrm{cm}$. Se denota por $l$ la longitud en centímetros de cada uno de los dos lados iguales. El perímetro es la suma de los tres lados, por lo que $l+l+8=32$.

$$
\begin{aligned}
2l+8&=32,\\[6pt]
2l&=32-8=24,\\[6pt]
l&=\frac{24}{2}=12.
\end{aligned}
$$

En el segundo paso se resta $8$ a ambos miembros de la igualdad. En el tercero se divide entre $2$. Los lados miden $12$, $12$ y $8$ centímetros. Se cumple la desigualdad triangular porque el lado mayor verifica $12<12+8$. Se sabe que el lado de $8\,\mathrm{cm}$ es la base, por lo que solo hay que plantear una ecuación.

Otro triángulo isósceles tiene un perímetro de $36\,\mathrm{cm}$ y un lado de $10\,\mathrm{cm}$, sin que se sepa si ese lado es la base. Hay dos casos.

- Si el lado de $10\,\mathrm{cm}$ es la base, de $2l+10=36$ se deduce $2l=26$ y cada uno de los lados iguales mide $l=\dfrac{36-10}{2}=13\,\mathrm{cm}$. Los lados son $13$, $13$ y $10$, con $13<13+10$.
- Si el lado de $10\,\mathrm{cm}$ es uno de los lados iguales, el otro también mide $10\,\mathrm{cm}$ y la base mide $36-10-10=16\,\mathrm{cm}$. Los lados son $10$, $10$ y $16$, con $16<10+10$.

Ambas ternas cumplen la desigualdad triangular, por lo que el problema tiene dos soluciones. La desigualdad triangular establece qué soluciones de la ecuación corresponden a un triángulo que realmente se puede construir.

:::

## Elaboración y comprobación de una demostración

:::esempio{#controlli titolo="Hipótesis, tesis y uso de la congruencia"}

Una **demostración** es un razonamiento que parte de lo que se conoce y llega, paso a paso, a lo que se quiere probar. La **hipótesis** es lo que el enunciado da por conocido. La **tesis** es lo que se quiere demostrar. Cada paso se justifica mediante una hipótesis, una definición o un teorema ya demostrado.

En el ejemplo, la hipótesis es que los segmentos $AB$ y $CD$ están en dos rectas distintas y se cortan en el punto $M$, que es el punto medio de ambos. La tesis es $AC=BD$.

1. $M$ es el punto medio de $AB$, por lo que $AM=MB$ según la definición de punto medio.
2. $M$ es el punto medio de $CD$, por lo que $CM=MD$ según la misma definición.
3. Las rectas $AB$ y $CD$ se cortan en $M$. Los ángulos $\widehat{AMC}$ y $\widehat{BMD}$ son opuestos por el vértice, por lo que $\widehat{AMC}=\widehat{BMD}$.
4. En el triángulo $AMC$, el ángulo $\widehat{AMC}$ está comprendido entre los lados $AM$ y $CM$. En el triángulo $BMD$, el ángulo $\widehat{BMD}$ está comprendido entre los lados $MB$ y $MD$. Por el criterio LAL se tiene $AMC\cong BMD$, donde $A$ corresponde a $B$, $M$ a $M$ y $C$ a $D$.
5. Los lados $AC$ y $BD$ unen vértices correspondientes, por lo que $AC=BD$.

::grafico{assi=0 uguale=1 xmin=-2.8 xmax=2.8 ymin=-3.8 ymax=3.8 linee="-2,-1 2,1;1,-3 -1,3;-2,-1 1,-3;2,1 -1,3" punti="-2,-1;2,1;1,-3;-1,3;0,0" etichette="-2.28,-1.08,A;2.28,1.12,B;1.05,-3.43,C;-1.03,3.43,D;0.4,-0.19,M" titolo="Los ángulos en $M$ que se usan en el criterio LAL son opuestos por el vértice"}

El criterio LAL del paso 4 requiere las tres igualdades de los pasos 1, 2 y 3. Si $M$ fuera solo el punto de intersección de los dos segmentos, los ángulos opuestos por el vértice seguirían siendo congruentes, mientras que las igualdades $AM=MB$ y $CM=MD$ requerirían otros datos.

En esta comprobación, paso a paso, se distingue la información proporcionada por la hipótesis de las propiedades que aún deben probarse en la demostración.

:::
