---
titolo: "Rectas paralelas y cuadriláteros"
sommario: "Ángulos entre paralelas y una transversal. Paralelogramos, rectángulos, rombos, cuadrados y trapecios. Propiedades, criterios de identificación y problemas con lados y ángulos."
---

## Paralelas cortadas por una transversal

:::definizione{#concetti titolo="Identificar la posición de los ángulos"}
En el plano euclídeo, es decir, el plano de la geometría que se estudia en la escuela, dos rectas distintas son **paralelas** cuando no se cortan en ningún punto. Para indicar que las rectas $r$ y $s$ son paralelas se escribe $r\parallel s$, que se lee «$r$ es paralela a $s$».

Una **transversal** es una tercera recta que corta a las otras dos. El punto en el que la transversal corta a una de las dos rectas se llama punto de intersección. En cada intersección se forman cuatro ángulos, por lo que hay ocho ángulos en total.

Los ángulos se comparan por pares, uno en la primera intersección y otro en la segunda. El nombre del par depende de la posición de los dos ángulos.

- Dos ángulos **correspondientes** ocupan la misma posición en las dos intersecciones. Por ejemplo, ambos están por encima de su respectiva recta y a la derecha de la transversal.
- Dos ángulos **alternos internos** se encuentran entre las dos rectas y a lados opuestos de la transversal.
- Dos ángulos **colaterales internos** se encuentran entre las dos rectas y al mismo lado de la transversal.

Por tanto, la posición respecto de las rectas y de la transversal permite identificar el par.

En la figura, las letras griegas $\alpha$ (alfa) y $\beta$ (beta) indican dos ángulos. El ángulo $\alpha$ está por encima de la recta $r$ y a la derecha de la transversal. El ángulo $\beta$ está por encima de la recta $s$ y a la derecha de la transversal, por lo que los dos ángulos son correspondientes. Dos ángulos que tienen la misma medida se llaman **congruentes**. Cuando $r\parallel s$, los ángulos $\alpha$ y $\beta$ son congruentes por el teorema sobre las igualdades y las sumas.

::grafico{assi=0 uguale=1 xmin=-2 xmax=5 ymin=-2 ymax=4 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-1,-1 3,3" punti="0,0;2,2" etichette="0.7,0.25,α;2.7,2.25,β;-1.2,0.25,r;-1.2,2.25,s" titolo="Para $r\parallel s$, los ángulos correspondientes $\alpha$ y $\beta$ son congruentes"}
:::

:::esempio{titolo="Una misma transversal y dos pares diferentes"}
Un ángulo es **agudo** si mide menos de $90^\circ$, **recto** si mide $90^\circ$ y **obtuso** si mide más de $90^\circ$ y menos de $180^\circ$. En las dos figuras, las rectas horizontales son paralelas y la transversal las corta en $A$ y en $B$ con una inclinación de $45^\circ$.

En la primera figura están marcados el ángulo agudo interior en $A$, a la derecha de la transversal, y el ángulo agudo interior en $B$, a la izquierda. Los dos ángulos se encuentran entre las rectas y a lados opuestos de la transversal, por lo que son alternos internos. Ambos miden $45^\circ$ y se representan con $\alpha$.

En la segunda figura, el ángulo en $A$ no cambia. Para hallar su colateral interno, se elige en $B$ el sector, es decir, la región del plano comprendida entre los dos lados del ángulo, que se encuentra entre las rectas y a la derecha de la transversal, como el ángulo en $A$. Este sector es obtuso y se representa con $\beta$. Su medida es $180^\circ-45^\circ=135^\circ$.

::grafico{assi=0 uguale=1 legenda=0 xmin=-1.7 xmax=4.8 ymin=-0.8 ymax=3.1 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-0.7,-0.7 3,3" curve="0.62*cos(t),0.62*sin(t),0,0.7853981634;2+0.62*cos(t),2+0.62*sin(t),3.1415926536,3.9269908170" punti="0,0;2,2" etichette="-0.22,-0.29,A;2.2,2.3,B;0.96,0.45,α;1.2,1.58,α" titolo="Los ángulos alternos internos son iguales y están a lados opuestos de la transversal"}

::grafico{assi=0 uguale=1 legenda=0 xmin=-1.7 xmax=4.8 ymin=-0.8 ymax=3.1 linee="-1.5,0 4.5,0;-1.5,2 4.5,2;-0.7,-0.7 3,3" curve="0.62*cos(t),0.62*sin(t),0,0.7853981634;2+0.62*cos(t),2+0.62*sin(t),3.9269908170,6.2831853072" punti="0,0;2,2" etichette="-0.22,-0.29,A;2.2,2.3,B;0.96,0.45,α;2.41,1.14,β" titolo="Los ángulos colaterales internos ocupan dos sectores al mismo lado de la transversal"}
:::

## Propiedades y criterios de paralelismo

:::teorema{#regole titolo="Igualdades y sumas"}
Dos ángulos son **suplementarios** cuando la suma de sus medidas es $180^\circ$, como ocurre con $70^\circ$ y $110^\circ$.

Si una transversal corta dos rectas paralelas, se cumplen las siguientes propiedades.

- Los ángulos correspondientes son congruentes.
- Los ángulos alternos internos son congruentes.
- Los ángulos colaterales internos son suplementarios.

Si un ángulo mide $64^\circ$, su correspondiente y su alterno interno miden $64^\circ$. Su colateral interno mide $180^\circ-64^\circ=116^\circ$.

Los demás ángulos se pueden determinar mediante dos relaciones que se cumplen en cada intersección. Dos ángulos **opuestos por el vértice** tienen el mismo vértice y los lados de uno son las prolongaciones de los lados del otro. Dos ángulos opuestos por el vértice son congruentes. Dos ángulos **adyacentes** tienen un lado en común y los otros dos lados están en la misma recta, en sentidos opuestos. Juntos forman un **ángulo llano**, es decir, un ángulo de $180^\circ$, por lo que dos ángulos adyacentes son suplementarios. En la intersección donde un ángulo mide $64^\circ$, su opuesto por el vértice mide $64^\circ$ y los dos adyacentes miden $116^\circ$.

También se cumple el **criterio recíproco**, que sirve para demostrar a partir de los ángulos que dos rectas son paralelas. Dos rectas cortadas por una transversal son paralelas si se cumple alguna de las siguientes condiciones.

- Dos ángulos correspondientes son congruentes.
- Dos ángulos alternos internos son congruentes.
- Dos ángulos colaterales internos suman $180^\circ$.

La igualdad o la suma se refiere a uno de los tres pares indicados.

Por ejemplo, dos ángulos colaterales internos miden $(3x+10)^\circ$ y $(2x+20)^\circ$, donde $x$ es un número que se quiere hallar. Las rectas son paralelas cuando la suma de las dos medidas es $180$.
$$
\begin{aligned}
(3x+10)+(2x+20)&=180\\[6pt]
5x+30&=180\\[6pt]
5x&=150\\[6pt]
x&=30.
\end{aligned}
$$
En el segundo paso se suman entre sí los términos con $x$ y, por separado, los números. En el tercero se resta $30$ de ambos miembros de la igualdad y en el cuarto se dividen ambos miembros entre $5$. Con $x=30$, los ángulos miden $3\cdot30+10=100^\circ$ y $2\cdot30+20=80^\circ$ y, en efecto, $100^\circ+80^\circ=180^\circ$.
:::

:::dimostrazione{titolo="Por qué las paralelas forman ángulos correspondientes congruentes"}
Sean $A$ y $B$ los puntos de intersección de una transversal con dos rectas paralelas. Una **traslación** es un desplazamiento en el que todos los puntos se mueven en la misma dirección, en el mismo sentido y recorren la misma distancia. La flecha que describe el desplazamiento se llama vector de traslación. Se considera la traslación que lleva $A$ a $B$.

Una traslación transforma cada recta en una paralela a ella o en la propia recta. La primera recta pasa por $A$, por lo que se transforma en la paralela que pasa por $B$, es decir, en la segunda recta. El vector de traslación sigue la dirección de la transversal, por lo que la transversal se transforma en sí misma.

Los dos lados de un ángulo en $A$ quedan, por tanto, en la misma posición en $B$ y el ángulo obtenido es el correspondiente del ángulo inicial. Una traslación conserva las medidas de los ángulos, por lo que los dos ángulos correspondientes son congruentes.
:::

:::dimostrazione{titolo="Del criterio de los ángulos correspondientes a los otros dos"}
Primero se demuestra el criterio de los ángulos correspondientes. Una transversal corta dos rectas en $A$ y en $B$ y un ángulo en $A$ es congruente con su correspondiente en $B$. Por el punto $B$ pasa una única recta paralela a la recta que pasa por $A$. Por la propiedad directa, la paralela forma en $B$ un ángulo correspondiente congruente con el ángulo dado en $A$. La segunda recta también forma en $B$ un ángulo de esa medida en el mismo sector. Una **semirrecta** es cada una de las dos partes en las que un punto divide una recta. Las semirrectas que delimitan los dos ángulos parten de $B$, están al mismo lado de la transversal y forman con ella el mismo ángulo, por lo que coinciden. Las dos rectas que pasan por $B$ son, pues, la misma recta y la segunda recta es paralela a la primera.

Los otros dos criterios se reducen al de los ángulos correspondientes. Se fija un ángulo interior en $A$. En $B$, su alterno interno es opuesto por el vértice a su correspondiente, por lo que mide lo mismo que este. Si los dos alternos internos son congruentes, los dos correspondientes también lo son y se aplica el criterio de los ángulos correspondientes.

Por último, se consideran dos ángulos colaterales internos que suman $180^\circ$. En $B$ se sustituye el colateral por su ángulo adyacente situado entre las dos rectas, al otro lado de la transversal. Tanto el ángulo en $A$ como este ángulo adyacente son suplementarios del colateral, por lo que tienen la misma medida. Son alternos internos, así que se aplica el criterio que se acaba de demostrar.
:::

:::attenzione{titolo="La igualdad por sí sola no identifica un par"}
Dos ángulos opuestos por el vértice son congruentes en cada intersección, sea cual sea la dirección de la segunda recta. Su igualdad se refiere a una sola intersección.

En la figura, una recta horizontal pasa por $A$ y una recta inclinada pasa por $B$. Ambas cortan una transversal vertical. Los dos ángulos rectos marcados en $A$ son opuestos por el vértice y son iguales. La recta que pasa por $B$ es inclinada y la que pasa por $A$ es horizontal, por lo que las dos rectas no son paralelas.

::grafico{assi=0 uguale=1 xmin=-2.5 xmax=3.5 ymin=-1.2 ymax=3.7 linee="-2.3,0 3.3,0;-2.2,1.4 3.2,3.2;0,-0.9 0,3.4;0,0.24 0.24,0.24 0.24,0;-0.24,0 -0.24,-0.24 0,-0.24" punti="0,0;0,2.1333333333" etichette="-0.45,0.35,A;0.35,2.17,B" titolo="Los dos ángulos en A son opuestos por el vértice. Las dos rectas tienen direcciones distintas"}
:::

## Cuadriláteros y su clasificación

:::definizione{#metodo titolo="De las propiedades generales a las familias"}
Un **cuadrilátero** es un polígono de cuatro lados y cuatro vértices. El cuadrilátero $ABCD$ tiene los vértices $A$, $B$, $C$, $D$ y los lados $AB$, $BC$, $CD$, $DA$. Dos lados son **consecutivos** si tienen un vértice común, como $AB$ y $BC$, y son **opuestos** si no lo tienen, como $AB$ y $CD$. Los ángulos en $A$ y en $B$, vértices de un mismo lado, son consecutivos. Los ángulos en $A$ y en $C$ son opuestos. Una **diagonal** es un segmento que une dos vértices opuestos. Las diagonales de $ABCD$ son dos, $AC$ y $BD$.

Un cuadrilátero es **convexo** cuando todos sus ángulos interiores miden menos de $180^\circ$. En este caso, las dos diagonales son interiores a la figura. En este capítulo se estudian cuadriláteros convexos. Una diagonal divide el cuadrilátero en dos triángulos y la suma de los ángulos interiores de un triángulo es $180^\circ$, por lo que la suma de los ángulos interiores de un cuadrilátero es $360^\circ$.

Dos segmentos son congruentes cuando tienen la misma longitud.

| Familia | Propiedad que la define |
|---|---|
| Paralelogramo | Tiene los dos pares de lados opuestos paralelos |
| Rectángulo | Es un paralelogramo con cuatro ángulos rectos |
| Rombo | Es un paralelogramo con cuatro lados congruentes |
| Cuadrado | Es un paralelogramo con cuatro ángulos rectos y cuatro lados congruentes |
| Trapecio, según la convención adoptada aquí | Tiene exactamente un par de lados opuestos paralelos |

Un cuadrado tiene cuatro ángulos rectos, por lo que también es un rectángulo. Tiene cuatro lados congruentes, por lo que también es un rombo. Además, es un paralelogramo. Un rectángulo de lados $3$ y $2$ cumple la definición de rectángulo y tiene dos longitudes distintas, por lo que es un rectángulo que no es un cuadrado.

Algunos textos llaman trapecio a un cuadrilátero con **al menos** un par de lados paralelos. Con esa definición, los paralelogramos también son trapecios. Aquí se adopta la convención de un solo par.
:::

:::dimostrazione{titolo="La diagonal permite contar todos los ángulos una sola vez"}
En el cuadrilátero convexo $ABCD$, la diagonal $AC$ es interior a la figura y la divide en los triángulos $ABC$ y $ACD$. La diagonal divide en dos partes el ángulo en $A$ y el ángulo en $C$. Los ángulos en $B$ y en $D$ quedan enteros, cada uno en un triángulo. Por tanto, la suma de los ángulos de los dos triángulos es igual a la suma de los cuatro ángulos del cuadrilátero y vale
$$
180^\circ+180^\circ=360^\circ.
$$
Por ejemplo, si tres ángulos miden $80^\circ$, $95^\circ$ y $110^\circ$, su suma es $285^\circ$ y el cuarto ángulo mide $360^\circ-285^\circ=75^\circ$.
:::

## Propiedades del paralelogramo

:::teorema{#esempi titolo="Lados, ángulos y diagonales"}
En un paralelogramo se cumplen las siguientes propiedades.

- Los lados opuestos son congruentes.
- Los ángulos opuestos son congruentes.
- Los ángulos consecutivos son suplementarios.
- Las diagonales **se bisecan mutuamente**, es decir, cada una divide a la otra en dos partes iguales.

El **punto medio** de un segmento es el punto que lo divide en dos partes iguales, por lo que las diagonales se cortan en sus respectivos puntos medios.

Si $ABCD$ es un paralelogramo y las diagonales se cortan en $O$, entonces
$$
AB=CD,\quad BC=AD,\quad AO=OC,\quad BO=OD.
$$
La igualdad $AO=OC$ se refiere a las dos mitades de la diagonal $AC$ y la igualdad $BO=OD$ a las dos mitades de la diagonal $BD$. En el paralelogramo de la figura, las diagonales tienen longitudes distintas y se cortan formando un ángulo distinto de $90^\circ$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=6.5 ymin=-1 ymax=3.5 linee="0,0 4,0 5.5,2.5 1.5,2.5 0,0" segmenti="0,0,5.5,2.5;4,0,1.5,2.5" punti="0,0;4,0;5.5,2.5,pieno,C;1.5,2.5,pieno,D;2.75,1.25" etichette="-0.2,-0.35,A;4.2,-0.35,B;2.75,1.7,O" titolo="Las diagonales del paralelogramo se cortan en el punto medio de ambas"}

La igualdad de los lados opuestos se demuestra trazando la diagonal $AC$, que divide el paralelogramo en los triángulos $ABC$ y $CDA$. El símbolo $\angle BAC$ indica el ángulo con vértice en $A$ cuyos lados pasan por $B$ y por $C$. La letra central indica siempre el vértice.

- Las rectas $AB$ y $CD$ son paralelas y $AC$ es una transversal de ambas, por lo que los ángulos alternos internos $\angle BAC$ y $\angle DCA$ son congruentes.
- Las rectas $BC$ y $AD$ son paralelas y $AC$ es una transversal de ambas, por lo que los ángulos alternos internos $\angle BCA$ y $\angle DAC$ son congruentes.
- El lado $AC$ es común a los dos triángulos.

El criterio de congruencia ALA (ángulo, lado, ángulo) establece que dos triángulos son congruentes, es decir, que se pueden superponer exactamente, si tienen congruentes un lado y los dos ángulos cuyos vértices son los extremos de ese lado. Por tanto, los triángulos $ABC$ y $CDA$ son congruentes por el criterio ALA. En dos triángulos congruentes, los lados correspondientes tienen la misma longitud, por lo que $AB=CD$ y $BC=AD$.
:::

:::dimostrazione{titolo="De los lados paralelos al punto medio común"}
Las diagonales se cortan en $O$ y se comparan los triángulos $ABO$ y $CDO$. Las rectas $AB$ y $CD$ son paralelas. La diagonal $AC$ es una transversal de ambas, por lo que los ángulos alternos internos $\angle BAO$ y $\angle DCO$ son congruentes. La diagonal $BD$ también es una transversal de ambas, por lo que los ángulos alternos internos $\angle ABO$ y $\angle CDO$ son congruentes.

El lado $AB$ está comprendido entre los dos ángulos del primer triángulo y el lado $CD$ entre los dos ángulos del segundo. Además, $AB=CD$, como se deduce de la congruencia de los dos triángulos construidos sobre la diagonal $AC$. Por el criterio ALA, los triángulos $ABO$ y $CDO$ son entonces congruentes, de modo que $A$ se corresponde con $C$ y $B$ se corresponde con $D$. Los lados correspondientes son congruentes, por lo que $AO=CO$ y $BO=DO$.
:::

:::esempio{titolo="Determinar los cuatro ángulos"}
En el paralelogramo $ABCD$, el ángulo en $A$ mide $58^\circ$, es decir, $\angle A=58^\circ$.

Las rectas $AD$ y $BC$ son paralelas y la recta $AB$ es una transversal de ambas. Los ángulos consecutivos en $A$ y en $B$ están entre las dos paralelas y al mismo lado de $AB$, por lo que son colaterales internos y son suplementarios.
$$
\angle B=180^\circ-58^\circ=122^\circ.
$$
Se repite el mismo razonamiento con la transversal $BC$ de las paralelas $AB$ y $CD$ y después con la transversal $CD$ de las paralelas $BC$ y $AD$.
$$
\angle C=180^\circ-122^\circ=58^\circ,\qquad \angle D=180^\circ-58^\circ=122^\circ.
$$
Los ángulos opuestos en $A$ y en $C$ son ambos suplementarios del ángulo en $B$ y por eso son congruentes.
:::

## Identificar un paralelogramo

:::teorema{#problemi titolo="Condiciones suficientes"}
Una condición es **suficiente** cuando su cumplimiento garantiza la conclusión. Un cuadrilátero convexo es un paralelogramo si cumple alguna de las siguientes condiciones.

- Los lados opuestos son congruentes dos a dos.
- Hay un par de lados opuestos que son a la vez paralelos y congruentes.
- Las diagonales se bisecan mutuamente.

Se demuestra el último criterio. Las diagonales se cortan en $O$ y, por hipótesis, $AO=OC$ y $BO=OD$. El criterio de congruencia LAL (lado, ángulo, lado) establece que dos triángulos son congruentes si tienen congruentes dos lados y el ángulo comprendido entre ellos. En los triángulos $AOB$ y $COD$ se cumple lo siguiente.

- $AO=CO$ y $BO=DO$ por hipótesis.
- Los ángulos $\angle AOB$ y $\angle COD$, comprendidos entre estos lados, son opuestos por el vértice y, por tanto, congruentes.

Por el criterio LAL, los dos triángulos son congruentes. Los ángulos correspondientes son congruentes, por lo que $\angle OAB=\angle OCD$. Estos dos ángulos son alternos internos respecto de las rectas $AB$ y $CD$ cortadas por la transversal $AC$. Por el criterio recíproco se deduce que $AB\parallel CD$. Repitiendo el razonamiento para los triángulos $AOD$ y $COB$ se obtiene $AD\parallel BC$. Los lados opuestos son paralelos dos a dos, por lo que el cuadrilátero es un paralelogramo.

Si las diagonales se cortan en $O$ con $AO=OC=4\,\mathrm{cm}$ y $BO=OD=6\,\mathrm{cm}$, el cuadrilátero es, por tanto, un paralelogramo. Estos datos por sí solos no garantizan ni ángulos rectos ni cuatro lados iguales.
:::

:::dimostrazione{titolo="Un par de lados opuestos paralelos y congruentes"}
Por hipótesis, $AB\parallel CD$ y $AB=CD$. Se traza la diagonal $AC$ y se comparan los triángulos $BAC$ y $DCA$.

- El lado $AC$ es común.
- Los lados $AB$ y $CD$ son congruentes por hipótesis.
- Los ángulos $\angle BAC$ y $\angle DCA$ son alternos internos respecto de las paralelas $AB$ y $CD$ cortadas por $AC$, por lo que son congruentes. Cada uno de ellos está comprendido entre los lados indicados.

Por el criterio LAL, los dos triángulos son congruentes. Se deduce que $\angle BCA=\angle DAC$. Estos dos ángulos son alternos internos respecto de las rectas $BC$ y $AD$ cortadas por $AC$. Por el criterio recíproco también se cumple $BC\parallel AD$, por lo que el cuadrilátero es un paralelogramo.
:::

:::osservazione
El primer criterio se demuestra mediante el criterio de congruencia LLL (lado, lado, lado), según el cual dos triángulos cuyos tres lados son respectivamente congruentes son congruentes. Si los lados opuestos son congruentes dos a dos, los triángulos $ABC$ y $CDA$ construidos sobre la diagonal $AC$ tienen tres pares de lados congruentes, por lo que son congruentes por el criterio LLL. Se deducen las igualdades $\angle BAC=\angle DCA$ y $\angle BCA=\angle DAC$. El criterio de los ángulos alternos internos, aplicado dos veces, da $AB\parallel CD$ y $BC\parallel AD$.

También basta con que los ángulos opuestos sean congruentes dos a dos. En ese caso, $\angle A=\angle C$ y $\angle B=\angle D$, y la suma de los cuatro ángulos es $360^\circ$. Por tanto, se tiene
$$
2(\angle A+\angle B)=360^\circ,\qquad \angle A+\angle B=180^\circ.
$$
Los ángulos consecutivos en $A$ y en $B$ son colaterales internos respecto de las rectas $AD$ y $BC$ cortadas por $AB$ y son suplementarios, por lo que $AD\parallel BC$. Del mismo modo, de $\angle B+\angle C=180^\circ$ se deduce $AB\parallel CD$.
:::

## Rectángulos, rombos y cuadrados

:::teorema{#casi-particolari titolo="Propiedades adicionales de las diagonales"}
Los rectángulos, los rombos y los cuadrados son paralelogramos, por lo que sus diagonales se bisecan. Dos rectas son **perpendiculares** cuando se cortan formando cuatro ángulos rectos. Cada familia tiene alguna propiedad adicional.

- En un rectángulo, las diagonales son congruentes y se bisecan.
- En un rombo, las diagonales son perpendiculares, se bisecan y dividen por la mitad los ángulos de los vértices. La **bisectriz** de un ángulo es la semirrecta que lo divide en dos ángulos congruentes, por lo que cada diagonal del rombo es bisectriz de los ángulos de los dos vértices que une. Si un ángulo del rombo mide $70^\circ$, la diagonal que parte de ese vértice lo divide en dos ángulos de $35^\circ$.
- En un cuadrado, las diagonales son congruentes y perpendiculares, además de bisecarse.

En la figura, a la izquierda, hay un rectángulo de lados $3$ y $2$. Sus diagonales son congruentes y se cortan formando un ángulo distinto de $90^\circ$, como en todo rectángulo que no sea un cuadrado. En un rombo que no sea un cuadrado, las diagonales tienen longitudes distintas. A la derecha hay un cuadrado con un vértice en la parte superior. Sus diagonales, una horizontal y otra vertical, miden ambas $3$.

Las mismas propiedades sirven para identificar las figuras. Si ya se ha demostrado que un cuadrilátero es un paralelogramo, se pueden aplicar los siguientes criterios.

- Si las diagonales son congruentes, es un rectángulo.
- Si las diagonales son perpendiculares, es un rombo.

Ambos criterios requieren que el cuadrilátero sea un paralelogramo.

::grafico{assi=0 uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=4 linee="0,0 3,0 3,2 0,2 0,0;4,1.5 5.5,3 7,1.5 5.5,0 4,1.5" segmenti="0,0,3,2;3,0,0,2;4,1.5,7,1.5;5.5,0,5.5,3" titolo="En el rectángulo, las diagonales son congruentes. En el cuadrado de la derecha también son perpendiculares"}
:::

:::dimostrazione{titolo="Qué aporta el dato sobre las diagonales"}
Se demuestra el primer criterio. En un paralelogramo $ABCD$ con $AC=BD$ se comparan los triángulos $ABC$ y $DCB$.

- El lado $BC$ es común.
- Los lados $AB$ y $DC$ son congruentes porque son lados opuestos de un paralelogramo.
- Los lados $AC$ y $DB$ son las diagonales, congruentes por hipótesis.

Por el criterio LLL, los dos triángulos son congruentes, por lo que $\angle ABC=\angle DCB$. Estos dos ángulos son consecutivos en el paralelogramo y, por tanto, también son suplementarios. Dos ángulos congruentes cuya suma es $180^\circ$ miden $90^\circ$ cada uno. Los ángulos opuestos de un paralelogramo son congruentes, por lo que los cuatro ángulos son rectos y la figura es un rectángulo.

Se demuestra el segundo criterio. El símbolo $\perp$ se lee «perpendicular a». En un paralelogramo $ABCD$ con $AC\perp BD$, se representa por $O$ el punto de intersección de las diagonales y se comparan los triángulos $AOB$ y $COB$.

- El lado $OB$ es común.
- $AO=CO$, porque las diagonales de un paralelogramo se bisecan.
- Los ángulos en $O$, comprendidos entre estos lados, son rectos.

Por el criterio LAL, los dos triángulos son congruentes, por lo que $AB=CB$. Los lados opuestos de un paralelogramo son congruentes, es decir, $AB=CD$ y $CB=AD$. Por tanto, los cuatro lados tienen la misma longitud y la figura es un rombo.
:::

:::esempio{titolo="Un rombo con diagonales de distinta longitud"}
En la figura, la diagonal horizontal $AC$ mide $6$ y la diagonal vertical $BD$ mide $4$. Las diagonales son perpendiculares y se cortan en $O$, punto medio de ambas, por lo que $AO=OC=3$ y $BO=OD=2$.

Las cuatro mitades forman los triángulos $AOB$, $BOC$, $COD$ y $DOA$. Cada uno tiene un ángulo recto en $O$ comprendido entre un lado de longitud $3$ y otro de longitud $2$, por lo que los cuatro triángulos son congruentes por el criterio LAL. Sus terceros lados $AB$, $BC$, $CD$ y $DA$ tienen la misma longitud, por lo que la figura es un rombo. Un rectángulo tiene las diagonales congruentes, mientras que aquí miden $6$ y $4$. La figura es, por tanto, un rombo que no es un rectángulo.

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-2.65 ymax=2.75 linee="-3,0 0,2 3,0 0,-2 -3,0;0.24,0 0.24,0.24 0,0.24" segmenti="-3,0,3,0;0,-2,0,2" etichette="-3.25,0.27,A;0,2.31,B;3.25,0.27,C;0,-2.31,D;0.29,-0.29,O" titolo="El punto medio común O y las diagonales perpendiculares permiten identificar el rombo"}
:::

## Trapecios y problemas de medida

:::definizione{#applicazioni titolo="Bases, altura y perímetro"}
Los lados paralelos de un trapecio se llaman **bases**. La más larga es la base mayor y la más corta es la base menor. Los otros dos lados se llaman **lados no paralelos**. La **altura** es la distancia entre las rectas que contienen las bases, medida a lo largo de una recta perpendicular a las bases. Un **trapecio isósceles** tiene los lados no paralelos congruentes. En un trapecio isósceles, los dos ángulos adyacentes a una misma base, es decir, aquellos cuyos vértices son los extremos de esa base, son congruentes.

En el trapecio $ABCD$ de la figura, la base mayor es $AB=6$ y la base menor es $DC=3$. El segmento $DH$, perpendicular a $AB$, mide $3$ y es la altura del trapecio. Los lados no paralelos son $AD$ y $BC$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=4 linee="0,0 6,0 4,3 1,3 0,0;1,0.25 1.25,0.25 1.25,0" segmenti="1,3,1,0" punti="0,0;6,0,pieno,B;4,3,pieno,C;1,3,pieno,D;1,0" etichette="-0.2,-0.35,A;1,-0.35,H" titolo="Las bases $AB$ y $DC$ son paralelas. $DH$ es la altura, perpendicular a $AB$"}

El **perímetro** de un polígono es la suma de las longitudes de sus lados. En un paralelogramo de lados consecutivos $a$ y $b$, cada longitud aparece dos veces porque los lados opuestos son congruentes. Por tanto, el perímetro es $P=2(a+b)$. La suma $a+b$ es la mitad del perímetro y se llama **semiperímetro**. Si $P=34\,\mathrm{cm}$ y $a=7\,\mathrm{cm}$, el semiperímetro es $\dfrac{34}{2}=17\,\mathrm{cm}$ y el otro lado mide
$$
b=\frac{34}{2}-7=17-7=10\,\mathrm{cm}.
$$
Un rombo tiene cuatro lados congruentes, por lo que su perímetro es cuatro veces la longitud del lado. En un rombo de perímetro $28\,\mathrm{cm}$, cada lado mide $\dfrac{28}{4}=7\,\mathrm{cm}$.

En un cuadrilátero con tres ángulos de $80^\circ$, $95^\circ$ y $105^\circ$, el cuarto se obtiene restando las tres medidas de $360^\circ$.
$$
360^\circ-80^\circ-95^\circ-105^\circ=80^\circ.
$$
:::

:::osservazione{titolo="La longitud del lado y la altura"}
El **área** de una figura es la medida de su superficie. Para un paralelogramo de base $b$ y altura $h$, el área es $A=bh$. La base es uno de los lados y la altura es la distancia, medida a lo largo de una perpendicular, entre la recta que contiene la base y la que contiene el lado opuesto.

La fórmula se demuestra encerrando el paralelogramo en un rectángulo de altura $h$. El lado superior del paralelogramo está desplazado horizontalmente una longitud $u$ respecto al inferior, por lo que el rectángulo tiene base $b+u$ y área $(b+u)h$. Entre el rectángulo y el paralelogramo quedan dos triángulos rectángulos, uno a cada lado. Un triángulo rectángulo tiene un ángulo recto y los dos lados que lo forman se llaman **catetos**. Cada uno de los dos triángulos tiene catetos $u$ y $h$ y área $\dfrac{uh}{2}$. Al quitar los dos triángulos del rectángulo queda
$$
(b+u)h-2\cdot\frac{uh}{2}=bh+uh-uh=bh.
$$
La longitud $u$ es la **proyección** del lado oblicuo sobre la recta que contiene la base. El lado oblicuo es el lado más largo del triángulo rectángulo de catetos $u$ y $h$, es decir, su **hipotenusa**. Por el teorema de Pitágoras, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos. Si el lado oblicuo mide $5$ y su proyección mide $3$, entonces $h^2=5^2-3^2=25-9=16$ y la altura mide $h=4$.

En un rombo con diagonales de longitud $d_1$ y $d_2$, las diagonales forman cuatro triángulos rectángulos de catetos $\dfrac{d_1}{2}$ y $\dfrac{d_2}{2}$. El área de cada uno es la mitad del producto de los catetos. Al sumar las cuatro áreas se obtiene
$$
A=4\cdot\frac{1}{2}\cdot\frac{d_1}{2}\cdot\frac{d_2}{2}=\frac{d_1d_2}{2}.
$$
Con diagonales de $8\,\mathrm{cm}$ y $6\,\mathrm{cm}$, el área es $\dfrac{8\cdot6}{2}=24\,\mathrm{cm}^2$. El lado del rombo es la hipotenusa de un triángulo de catetos $4\,\mathrm{cm}$ y $3\,\mathrm{cm}$, y se cumple $4^2+3^2=25=5^2$, por lo que el lado mide $5\,\mathrm{cm}$. La igualdad de los lados sirve para hallar el perímetro, que aquí es $4\cdot5=20\,\mathrm{cm}$. Para la fórmula del área basta con que las diagonales sean perpendiculares y se corten en su punto medio.
:::

:::dimostrazione{titolo="El área del trapecio a partir de una copia girada"}
Se representa por $B$ la base mayor, por $b$ la base menor y por $h$ la altura de un trapecio. Al trapecio se le une una segunda copia, girada $180^\circ$ alrededor del punto medio de uno de los lados no paralelos. El giro transforma ese lado en sí mismo, por lo que los dos lados que se juntan coinciden.

Un giro de $180^\circ$ transforma cada recta en una paralela a ella o en la propia recta. Por tanto, en cada uno de los dos bordes horizontales de la figura compuesta quedan juntas una base de longitud $B$ y otra de longitud $b$. Los otros dos lados exteriores son un lado no paralelo del trapecio y su imagen por el giro, por lo que son paralelos. La figura compuesta es, por tanto, un paralelogramo de base $B+b$ y altura $h$. Su área es $(B+b)h$. El trapecio ocupa la mitad de esta área, es decir,
$$
A=\frac{(B+b)h}{2}.
$$
En la figura, el trapecio coloreado tiene $B=7$, $b=4$ y $h=3$. El paralelogramo tiene base $11$ y área $33$, por lo que el trapecio tiene área $\dfrac{33}{2}=16{,}5$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=13 ymin=-0.8 ymax=3.9 linee="0,0 11,0 12,3 1,3 0,0" segmenti="7,0,5,3;1,0,1,3" poligoni="0,0 7,0 5,3 1,3" etichette="3.6,-0.38,B;9,-0.38,b;3,3.42,b;8.4,3.42,B;0.59,1.45,h" titolo="Un trapecio y su copia girada forman un paralelogramo"}
:::

:::esempio{titolo="La altura se deduce del área"}
Un trapecio tiene bases $12\,\mathrm{cm}$ y $8\,\mathrm{cm}$ y área $70\,\mathrm{cm}^2$. A partir de la fórmula $A=\dfrac{(B+b)h}{2}$ se obtiene la altura multiplicando el área por $2$ y dividiendo entre la suma de las bases.
$$
h=\frac{2A}{B+b}=\frac{2\cdot70}{12+8}=\frac{140}{20}=7\,\mathrm{cm}.
$$
En la fórmula, $h$ es la distancia perpendicular entre las bases. Un lado no paralelo que no sea perpendicular a las bases es más largo que la altura, por lo que la longitud de un lado no paralelo por sí sola no puede sustituir a $h$.
:::

## Comprobar qué se puede concluir

:::osservazione{#controlli titolo="El recíproco de una propiedad no siempre es cierto"}
En todo rectángulo, las diagonales se bisecan. El punto medio común de las diagonales, por sí solo, garantiza que el cuadrilátero es un paralelogramo. Para concluir que es un rectángulo se necesita un dato adicional, como un ángulo recto o unas diagonales congruentes.

Un cuadrado cumple todas las propiedades del rombo. Un rombo es también un cuadrado cuando tiene al menos un ángulo recto. Los ángulos opuestos son congruentes y los consecutivos son suplementarios. Si un ángulo mide $90^\circ$, el opuesto mide $90^\circ$ y los dos consecutivos miden $180^\circ-90^\circ=90^\circ$. Por tanto, de un ángulo recto se deduce que los otros tres también son rectos.
:::

:::attenzione{titolo="Diagonales congruentes en un trapecio"}
Las diagonales congruentes solo garantizan que la figura sea un rectángulo si es un paralelogramo. En el trapecio isósceles de la figura, los lados $AB$ y $CD$ son paralelos y tienen longitudes distintas, $6$ y $3$. Se comparan los triángulos $ABC$ y $BAD$.

- El lado $AB$ es común.
- Los lados no paralelos $BC$ y $AD$ son congruentes.
- Los ángulos $\angle ABC$ y $\angle BAD$, adyacentes a la base mayor y comprendidos entre los lados indicados, son congruentes.

Por tanto, los dos triángulos son congruentes por el criterio LAL, de donde se deduce que $AC=BD$. El trapecio tiene las diagonales congruentes y un solo par de lados paralelos, por lo que no es un rectángulo.

::grafico{assi=0 uguale=1 xmin=-1 xmax=7 ymin=-0.9 ymax=3.8 linee="0,0 6,0 4.5,3 1.5,3 0,0" segmenti="0,0,4.5,3;6,0,1.5,3" punti="0,0;6,0;4.5,3;1.5,3" etichette="-0.15,-0.35,A;6.15,-0.35,B;4.67,3.35,C;1.33,3.35,D" titolo="Las diagonales del trapecio isósceles son congruentes"}
:::

:::attenzione{titolo="Diagonales perpendiculares que se cortan en el punto medio de una sola de ellas"}
En el cuadrilátero de la figura, las diagonales $AC$ y $BD$ son perpendiculares y se cortan en $O$. La diagonal horizontal $AC$ corta a $BD$ en su punto medio, ya que $BO=OD=3$. En la diagonal $AC$, en cambio, se tiene que $AO=4$ y $OC=2$, por lo que $O$ no es el punto medio de $AC$. En un paralelogramo, el punto de intersección es el punto medio de ambas diagonales, por lo que esta figura no es un paralelogramo.

La figura tampoco es un rombo porque, por el teorema de Pitágoras, $AB^2=4^2+3^2=25$ y $BC^2=2^2+3^2=13$. Por este motivo, la perpendicularidad de las diagonales solo es suficiente para identificar un rombo una vez demostrado que la figura es un paralelogramo.

::grafico{assi=0 uguale=1 xmin=-4.8 xmax=2.8 ymin=-3.6 ymax=3.7 linee="-4,0 0,3 2,0 0,-3 -4,0;0.25,0 0.25,0.25 0,0.25" segmenti="-4,0,2,0;0,-3,0,3" etichette="-4.26,0.28,A;0,3.3,B;2.28,0.3,C;0,-3.25,D;0.3,-0.27,O" titolo="O es el punto medio de BD. En AC, los dos segmentos tienen longitudes distintas"}
:::
