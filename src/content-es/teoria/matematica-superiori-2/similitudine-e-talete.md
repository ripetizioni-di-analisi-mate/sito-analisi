---
titolo: "Semejanza y teorema de Tales"
sommario: "Segmentos proporcionales, teorema de Tales, criterios de semejanza, correspondencias entre lados, razones entre perímetros y entre áreas, y escalas."
---

## Correspondencias entre figuras

:::definizione{#rapporto titolo="La razón de semejanza"}
Dos figuras son **semejantes** cuando tienen la misma forma y a lo sumo se diferencian en el tamaño, como una fotografía y su ampliación. En los polígonos se comparan los elementos **correspondientes**, también llamados **homólogos**, es decir, los ángulos y los lados que ocupan la misma posición en las dos figuras. Dos polígonos son semejantes si sus ángulos correspondientes son **congruentes**, es decir, tienen la misma amplitud, y sus lados correspondientes son **proporcionales**, es decir, la razón entre un lado de la segunda figura y el lado correspondiente de la primera es la misma para todos los pares de lados. Este número se representa por $k$ y se llama **razón de semejanza** (o factor de semejanza) de la primera figura a la segunda. Es positivo porque es el cociente de dos longitudes.

Si un lado pasa de medir $4$ a medir $10$, la razón es $k=\dfrac{10}{4}=\dfrac52$. Otro lado que mide $6$ pasa entonces a medir $6\cdot\dfrac52=15$. Para volver de la segunda figura a la primera se utiliza la razón inversa $\dfrac25$, es decir, el inverso de $\dfrac52$. En efecto, $10\cdot\dfrac25=4$.

Si $k>1$, la segunda figura es una **ampliación** de la primera y, si $k<1$, es una **reducción**. Si $k=1$, los lados correspondientes son iguales, por lo que las dos figuras semejantes son congruentes, es decir, se pueden superponer de modo que coincidan.
:::

:::esempio{titolo="Ángulos iguales o lados iguales"}
Los lados del primer rectángulo miden $2$ y $3$ y los del segundo miden $2$ y $4$. Todos los ángulos son rectos, por lo que los ángulos correspondientes son congruentes. El lado corto pasa de medir $2$ a medir $2$, con razón $\dfrac22=1$, y el lado largo pasa de medir $3$ a medir $4$, con razón $\dfrac43$. Las dos razones son distintas, de modo que no hay un factor común que transforme el primer rectángulo en el segundo y los rectángulos no son semejantes.

Consideremos ahora un cuadrado y un rombo (cuadrilátero con los cuatro lados iguales) con un ángulo de $60^\circ$ y con lados de la misma longitud que los del cuadrado. Todas las razones entre lados correspondientes valen $1$. Sin embargo, sus ángulos son distintos, de $90^\circ$ en el cuadrado y de $60^\circ$ y $120^\circ$ en el rombo, así que estas dos figuras tampoco son semejantes. Por tanto, en los polígonos de más de tres lados se comprueban las dos condiciones de la definición.

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=9.6 ymin=-0.65 ymax=2.75 linee="0,0 3,0 3,2 0,2 0,0;5,0 9,0 9,2 5,2 5,0" etichette="1.5,-0.32,3;-0.25,1,2;7,-0.32,4;4.75,1,2" titolo="Los dos rectángulos tienen los mismos ángulos y distintas razones entre lados correspondientes"}
:::

## Segmentos proporcionales

:::teorema{#proporzioni titolo="Orden de los términos"}
Una **proporción** es una igualdad entre dos razones. Se escribe $a:b=c:d$ o $\dfrac ab=\dfrac cd$ y se lee «$a$ es a $b$ como $c$ es a $d$», con los denominadores $b$ y $d$ distintos de cero. Los números $a$ y $d$ son los **extremos** y los números $b$ y $c$ son los **medios**. Al multiplicar ambos miembros de $\dfrac ab=\dfrac cd$ por $bd$ se obtiene $ad=bc$, de modo que la proporción equivale a la igualdad entre el producto de los extremos y el producto de los medios. Este paso también se llama **multiplicación en cruz**. En los problemas geométricos, las longitudes son positivas.

Si $\dfrac{x}{6}=\dfrac{4}{3}$, al multiplicar en cruz se obtiene $3x=6\cdot4=24$, de donde $x=\dfrac{24}{3}=8$. Si se invierte una razón, se invierte también la otra. En efecto, $\dfrac6x=\dfrac68=\dfrac34$.

Las correspondencias forman parte de los datos. El símbolo $\sim$ se lee «es semejante a» y $\triangle$ representa un triángulo. En la expresión $\triangle ABC\sim\triangle DEF$ se corresponden los vértices que ocupan la misma posición, es decir, $A$ con $D$, $B$ con $E$ y $C$ con $F$. Por tanto, $AB$ corresponde a $DE$, $BC$ a $EF$ y $AC$ a $DF$.
:::

:::esempio{titolo="Los vértices permiten identificar el lado correspondiente"}
Se sabe que $ABC\sim DEF$, con $AB=4$, $BC=6$, $AC=5$ y $DE=10$. El orden de las letras indica que $AB$ y $DE$ son lados correspondientes, por lo que
$$
k=\frac{DE}{AB}=\frac{10}{4}=\frac52.
$$
Los demás lados del segundo triángulo se obtienen multiplicando por $k$ los lados correspondientes del primero.
$$
EF=\frac52\cdot6=15,\qquad DF=\frac52\cdot5=\frac{25}{2}.
$$
En sentido inverso, del segundo triángulo al primero, todas las razones valen $\dfrac25$.
$$
\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF}=\frac25.
$$
El cálculo parte de dos pares de lados homólogos que se identifican a partir de los nombres de los triángulos. Solo después se sustituyen las longitudes por sus valores numéricos.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=16 ymin=-0.75 ymax=13.2 linee="0,0 4,0 0.625,4.960783708 0,0;5.3,0 15.3,0 6.8625,12.40195927 5.3,0" etichette="-0.21,-0.31,A;4.19,-0.31,B;0.56,5.27,C;5.11,-0.31,D;15.56,-0.31,E;6.76,12.72,F" titolo="Correspondencia entre los lados"}
:::

:::osservazione{titolo="Invertir todas las fracciones en el mismo paso"}
Para dos longitudes homólogas positivas, la razón inversa es el inverso de la razón directa. Por tanto, de $\dfrac{DE}{AB}=\dfrac{EF}{BC}$, al invertir ambas fracciones, se deduce $\dfrac{AB}{DE}=\dfrac{BC}{EF}$. Con $AB=4$, $DE=10$, $BC=6$ y $EF=15$, las dos fracciones valen $\dfrac52$ en el primer sentido y $\dfrac25$ en el sentido opuesto. Si se mezclan los sentidos en una misma comparación, la igualdad se convierte en $\dfrac{DE}{AB}=\dfrac{BC}{EF}$, es decir, $\dfrac52=\dfrac25$, que es falsa. En efecto, el factor que permite pasar de la figura pequeña a la grande y el que permite pasar de la grande a la pequeña describen dos transformaciones distintas, una ampliación y una reducción.
:::

## Criterios de semejanza de triángulos

:::teorema{#criteri titolo="Tres formas de reconocer la semejanza"}
En los triángulos basta con comprobar menos condiciones de las que figuran en la definición. Dos triángulos son semejantes si se cumple una de las tres condiciones siguientes.
- **Primer criterio (dos ángulos).** Dos ángulos de uno de los triángulos son congruentes con los correspondientes del otro. El tercer ángulo también es congruente con su homólogo, porque en ambos triángulos los ángulos suman $180^\circ$.
- **Segundo criterio (LAL, dos lados y el ángulo comprendido).** Dos lados de un triángulo son proporcionales a los correspondientes del otro y los ángulos *comprendidos* entre ellos, es decir, los formados por esos dos lados en cada triángulo, son congruentes.
- **Tercer criterio (LLL, tres lados).** Los tres lados de un triángulo son proporcionales a los del otro.

Los triángulos de lados $3$, $4$, $5$ y $6$, $8$, $10$ son semejantes por el tercer criterio, porque
$$
\frac63=\frac84=\frac{10}{5}=2,
$$
y la razón de semejanza es $2$. Tres longitudes pueden ser los lados de un triángulo cuando la mayor es menor que la suma de las otras dos (**desigualdad triangular**), como se comprueba en $10<6+8$.

Un solo par de ángulos congruentes no determina la forma del triángulo, así que se necesita algún dato más de los que figuran en los criterios. En el segundo criterio, el ángulo está comprendido entre los dos lados cuyas razones de proporcionalidad se conocen.
:::

:::dimostrazione{titolo="Reducir los criterios de semejanza a criterios de congruencia"}
La idea es ampliar o reducir uno de los dos triángulos hasta que un par de lados correspondientes tengan la misma longitud y aplicar después un criterio de congruencia. Para ello se utiliza la **homotecia** de centro $O$ y razón positiva $k$, que transforma cada punto $X$ en el punto $X'$ de la semirrecta $OX$ tal que $OX'=k\cdot OX$. Si un punto está $3$ unidades a la derecha y $2$ unidades por encima de $O$, su imagen está $3k$ unidades a la derecha y $2k$ unidades por encima de $O$. Por tanto, cada segmento conserva su dirección y su longitud se multiplica por $k$, de modo que los ángulos se mantienen.

Los criterios de congruencia de triángulos son LAL (dos lados y el ángulo comprendido), ALA (un lado y los dos ángulos adyacentes a él) y LLL (tres lados), donde L significa lado y A significa ángulo.
- Si dos ángulos de un triángulo coinciden con los correspondientes del otro, también coincide el tercero. Una vez igualadas mediante una homotecia las longitudes de dos lados homólogos, los ángulos de sus extremos son iguales y se aplica el criterio ALA.
- Si las dos razones entre lados correspondientes son iguales y los ángulos comprendidos son congruentes, la homotecia de razón común iguala las longitudes de ambos pares de lados. El ángulo comprendido se mantiene congruente con su homólogo, por lo que se aplica el criterio LAL.
- Con tres razones iguales, la homotecia iguala las longitudes de todos los lados correspondientes y se aplica el criterio LLL.

En todos los casos, el triángulo obtenido mediante la homotecia es semejante al primero y congruente con el segundo, por lo que los dos triángulos iniciales son semejantes.
:::

:::attenzione{titolo="El ángulo debe estar comprendido entre los dos lados dados"}
Del punto $A$ parte una semirrecta que corta en $C_1$ y $C_2$ a la circunferencia de centro $B$ y radio $\sqrt{13}$ (raíz cuadrada de $13$). Cada punto de la circunferencia dista $\sqrt{13}$ del centro, por lo que $BC_1=BC_2=\sqrt{13}$. En la figura, $AB=5$, $AC_1=2$ y $AC_2=6$. Por tanto, los triángulos $ABC_1$ y $ABC_2$ tienen en común el lado $AB$, tienen un lado de longitud $\sqrt{13}$ cada uno y comparten el ángulo en $A$.

El ángulo en $A$ no está comprendido entre los lados $AB$ y $BC_1$ ni entre $AB$ y $BC_2$, porque esos lados se unen en $B$. Por tanto, no se puede aplicar el segundo criterio y, además, los dos triángulos tienen formas distintas. Los lados del primer triángulo miden $2$, $\sqrt{13}\approx3{,}61$ y $5$ y los del segundo miden $\sqrt{13}$, $5$ y $6$. La razón entre los lados mayores es $\dfrac65=1{,}2$ y la razón entre los menores es $\dfrac{\sqrt{13}}{2}\approx1{,}80$. Por tanto, los lados no son proporcionales y las dos figuras no son semejantes.

::grafico{assi=0 uguale=1 legenda=0 xmin=-0.7 xmax=9.1 ymin=-3.9 ymax=4.55 linee="0,0 5,0 4.8,3.6 0,0;5,0 1.6,1.2" curve="5+sqrt(13)*cos(t),sqrt(13)*sin(t),0,6.2831853072" punti="0,0;5,0;1.6,1.2;4.8,3.6" etichette="-0.23,-0.29,A;5.16,-0.28,B;1.49,1.61,C₁;4.69,3.96,C₂" titolo="Dos triángulos distintos con dos lados iguales y el mismo ángulo no comprendido entre ellos"}
:::

## El teorema de Tales

:::teorema{#talete titolo="Paralelas y transversales"}
Un **haz de rectas paralelas** es un conjunto de rectas paralelas entre sí y una **transversal** es una recta que las corta a todas. El **teorema de Tales** establece que un haz de rectas paralelas determina en dos transversales segmentos correspondientes proporcionales. Si las paralelas cortan la primera transversal en $A,B,C$ y la segunda en los puntos correspondientes $A',B',C'$ (se lee «$A$ prima», y así sucesivamente), se cumple
$$
\frac{AB}{BC}=\frac{A'B'}{B'C'}.
$$
Para los segmentos $AB=2$, $BC=3$ y $A'B'=6$ se obtiene $\dfrac23=\dfrac{6}{B'C'}$, por lo que $2\cdot B'C'=18$ y $B'C'=9$.

Los segmentos correspondientes quedan determinados por los mismos pares de paralelas. Los segmentos $AB$ y $A'B'$ están entre la primera y la segunda, y $BC$ y $B'C'$, entre la segunda y la tercera. Si en una transversal se compara una parte con el segmento completo, en la otra se hace la misma comparación, es decir, $\dfrac{AB}{AC}=\dfrac{A'B'}{A'C'}$. Con los números anteriores, ambas razones valen $\dfrac25$ porque $AC=2+3=5$ y $A'C'=6+9=15$.

En un triángulo, una recta paralela a un lado que corta a los otros dos los divide en partes proporcionales. Este es el caso que se utiliza con más frecuencia en los ejercicios.
:::

:::dimostrazione{titolo="Distancias entre paralelas y longitudes sobre las transversales"}
La idea es comparar cada segmento con la anchura de la franja que atraviesa. Se representan por $h_1$ y $h_2$ las distancias entre las dos primeras paralelas y entre las dos últimas, respectivamente, medidas en dirección perpendicular a las paralelas. En una transversal oblicua, los dos segmentos consecutivos son las hipotenusas de dos triángulos rectángulos que tienen un cateto perpendicular a las paralelas, de longitud $h_1$ en la primera franja y $h_2$ en la segunda. El ángulo agudo que forman la transversal y las paralelas es el mismo en ambas franjas, porque todas las paralelas tienen la misma dirección. Por tanto, los dos triángulos rectángulos son semejantes por el primer criterio y se cumple $\dfrac{AB}{BC}=\dfrac{h_1}{h_2}$.

El mismo cálculo en la otra transversal da $\dfrac{A'B'}{B'C'}=\dfrac{h_1}{h_2}$, aunque su inclinación sea distinta. En una transversal perpendicular, los segmentos miden directamente $h_1$ y $h_2$. En cualquier caso, la razón entre los dos segmentos de una transversal depende solo de las distancias entre las paralelas, por lo que es la misma en todas las transversales.
:::

:::esempio{titolo="Razón entre el segmento completo y una de sus partes"}

En la primera transversal se tiene $AB=3$ y $BC=6$. En la segunda, $A\prime B\prime=5$. A partir de la proporción de Tales, al multiplicar en cruz se obtiene $AB\cdot B\prime C\prime=BC\cdot A\prime B\prime$ y, al dividir entre $AB\cdot BC$, se deduce $\dfrac{A\prime B\prime}{AB}=\dfrac{B\prime C\prime}{BC}$. Cada segmento de la segunda transversal mide, por tanto, lo que mide el correspondiente de la primera multiplicado por el mismo número $\dfrac{A\prime B\prime}{AB}=\dfrac53$. El segmento completo $AC$ mide $3+6=9$, por lo que el segmento completo correspondiente mide $15$. Al restar el segmento conocido $A\prime B\prime$ se obtiene el tramo restante, $B\prime C\prime=10$.

$$
\begin{aligned}
A\prime C\prime&=\frac53(3+6)=15 \\[5pt]
B\prime C\prime&=15-5=10
\end{aligned}
$$

En la figura, las tres paralelas son horizontales, la primera transversal es vertical y la segunda es oblicua.

::grafico{assi=0 uguale=1 linee="-0.6,0 14,0;-0.6,3 14,3;-0.6,9 14,9;0,0 0,9;1,0 13,9" punti="0,0,pieno,A;0,3,pieno,B;0,9,pieno,C;1,0;5,3;13,9" etichette="1,-0.45,A';5.22,2.6,B';13.24,9.36,C'" xmin=-1 xmax=14.6 ymin=-1 ymax=10 titolo="Las tres paralelas determinan segmentos proporcionales en las dos transversales"}
:::

## Una paralela a la base

:::teorema{#parallela titolo="Triángulos uno dentro de otro"}
En el triángulo $ABC$, el punto $D$ pertenece al lado $AB$, el punto $E$ al lado $AC$ y se cumple $DE\parallel BC$, donde el símbolo $\parallel$ se lee «es paralelo a». Entonces $ADE$ y $ABC$ son semejantes. En efecto, tienen en común el ángulo en $A$. Además, la recta $AB$ corta a las paralelas $DE$ y $BC$, por lo que los ángulos $\angle ADE$ y $\angle ABC$ son congruentes, ya que son ángulos correspondientes formados por dos paralelas y una transversal. Por el primer criterio, los triángulos son semejantes.

Se cumplen, por tanto, las igualdades
$$
\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}.
$$
Si $AD=3$, $AB=9$ y $BC=12$, la razón es $\dfrac{AD}{AB}=\dfrac39=\dfrac13$, por lo que $DE=\dfrac13\cdot12=4$.

::grafico{assi=0 uguale=1 linee="0,0 12,0 0,9 0,0;0,6 4,6" punti="0,9,pieno,A;0,0,pieno,B;12,0,pieno,C;0,6,pieno,D;4,6,pieno,E" xmin=-1 xmax=13 ymin=-1 ymax=10 titolo="La paralela $DE$ determina dos triángulos semejantes"}

La razón entre los segmentos del triángulo pequeño y los del grande es la misma en los tres lados. En el denominador figura el lado completo $AB$ del triángulo grande. El segmento $DB$ es solo la parte de $AB$ exterior al triángulo pequeño y no es un lado de ninguno de los dos triángulos.
:::

:::esempio{titolo="El denominador cambia al comparar con el lado completo"}
Si $\dfrac{AD}{DB}=\dfrac23$, se divide $AB$ en partes iguales de longitud $t$, de modo que $AD$ contenga $2$ partes y $DB$ contenga $3$. Por tanto, $AD=2t$, $DB=3t$ y $AB=5t$. La razón entre el triángulo pequeño y el grande es $\dfrac{AD}{AB}=\dfrac{2t}{5t}=\dfrac25$. Con $DE\parallel BC$ y $BC=15$ se obtiene $DE=\dfrac25\cdot15=6$. En el otro lado se cumplen $\dfrac{AE}{AC}=\dfrac25$ y $\dfrac{AE}{EC}=\dfrac23$. La primera razón compara los dos triángulos y la segunda compara las dos partes de un mismo lado.
:::

:::esempio{titolo="Un segmento casi paralelo puede dar una razón distinta"}
En el triángulo de la figura, el punto $D$ divide $AB$ de modo que $\dfrac{AD}{AB}=\dfrac13$. Sobre $AC$ se sitúa el punto $E$ a un tercio de la longitud del lado a partir de $A$, de modo que $DE\parallel BC$. Se desplaza $E$ hasta un nuevo punto $F$ tal que $\dfrac{AF}{AC}=\dfrac5{12}$. Las razones pasan a ser distintas, porque $\dfrac13=\dfrac4{12}$ es distinto de $\dfrac5{12}$. El segmento $DF$ parece poco inclinado respecto de $DE$. Si fuese paralelo a $BC$, por la semejanza de los triángulos situados uno dentro del otro se cumpliría $\dfrac{AF}{AC}=\dfrac{AD}{AB}$, por lo que $DF$ no es paralelo a $BC$. El mero hecho de que los puntos estén en los lados no garantiza la semejanza de los triángulos así formados.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=13 ymin=-0.7 ymax=9.85 linee="0,0 12,0 0,9 0,0;0,6 4,6" segmenti="0,6,5,5.25" punti="0,9;0,0;12,0;0,6;4,6;5,5.25" etichette="-0.25,9.29,A;-0.25,-0.31,B;12.24,-0.32,C;-0.26,6.23,D;4.38,6.31,E;5.28,5.56,F" titolo="DE es paralelo a la base. DF une puntos que dividen los lados en fracciones distintas"}
:::

:::dimostrazione{titolo="Cuándo las razones garantizan el paralelismo"}
El teorema recíproco establece que la igualdad de las razones en los dos lados garantiza el paralelismo. Sean $D$ un punto interior de $AB$ y $E$ un punto interior de $AC$, tales que $\dfrac{AD}{AB}=\dfrac{AE}{AC}$. Por $D$ se traza la paralela a $BC$ y se designa por $E_0$ su punto de corte con $AC$. Por el teorema directo, $\dfrac{AE_0}{AC}=\dfrac{AD}{AB}$, de donde $\dfrac{AE_0}{AC}=\dfrac{AE}{AC}$ y, por tanto, $AE_0=AE$. Los dos puntos están en la misma semirrecta de origen $A$ y a la misma distancia de $A$, así que $E_0=E$. Por tanto, el segmento $DE$ es paralelo a $BC$. Si las razones son distintas, el paralelismo es imposible, porque una paralela daría razones iguales por el teorema directo.
:::

## Perímetros y alturas

:::teorema{#perimetri titolo="Razones entre longitudes"}
En figuras semejantes, todas las longitudes correspondientes se multiplican por $k$. Esta regla se aplica a los siguientes elementos.
- Los lados.
- Las **alturas**. La altura correspondiente a un lado es el segmento trazado desde el vértice opuesto perpendicularmente a la recta que contiene ese lado.
- Las **medianas**. La mediana correspondiente a un lado es el segmento que une el punto medio de ese lado con el vértice opuesto.
- Los **perímetros**, es decir, las sumas de las longitudes de los lados.

Si las longitudes de los lados se multiplican por $3$, su suma también se multiplica por $3$. Por tanto, a un triángulo de perímetro $14$ le corresponde otro semejante de perímetro $3\cdot14=42$.

Una correspondencia coherente empareja también los vértices opuestos a las bases consideradas. La altura relativa a un lado se empareja con la que se traza desde el vértice homólogo hasta la recta del lado correspondiente en el otro triángulo.
:::

:::dimostrazione{titolo="Perímetros, alturas y proyecciones homólogas"}
Cada lado del segundo polígono mide $k$ veces lo que mide el lado correspondiente del primero. Si un triángulo tiene lados $a$, $b$, $c$, los lados del triángulo semejante son $ka$, $kb$, $kc$ y al sumar se obtiene
$$
P_2=ka+kb+kc=k(a+b+c)=kP_1.
$$
La misma homotecia conserva los ángulos, de modo que transforma una perpendicular a un lado trazada desde el vértice opuesto en la perpendicular al lado homólogo que pasa por el vértice correspondiente. Por tanto, se multiplican por $k$ tanto la altura como las **proyecciones** sobre los lados homólogos, es decir, los segmentos que van desde un extremo del lado hasta el **pie** de la altura, el punto en el que la altura corta a la recta que contiene el lado. Lo mismo ocurre cuando el pie de la altura cae en la prolongación del lado, como sucede en los triángulos obtusángulos. La homotecia también multiplica por $k$ las dos mitades de un lado, de modo que transforma su punto medio en el punto medio del lado homólogo y las medianas también se multiplican por $k$.
:::

## Proyecciones en el triángulo rectángulo

:::teorema{#proiezioni titolo="Las proyecciones de los catetos sobre la hipotenusa"}
En el triángulo $ABC$, rectángulo en $A$, el lado $BC$, opuesto al ángulo recto, es la **hipotenusa**, y los lados $AB$ y $AC$ son los **catetos**. Se designa por $H$ el pie de la perpendicular trazada desde $A$ a $BC$. Las longitudes $BH$ y $CH$ son las proyecciones de los catetos $AB$ y $AC$ sobre la hipotenusa.

Los triángulos $ABH$ y $CBA$ son semejantes por el primer criterio, porque tienen en común el ángulo en $B$ y tienen ángulos rectos en $H$ y en $A$. En esta correspondencia, $BH$ es homólogo de $BA$ y $AB$ es homólogo de $CB$. Análogamente, $ACH\sim BCA$, con el ángulo en $C$ en común. De las dos correspondencias se deducen las igualdades

$$
\frac{BH}{AB}=\frac{AB}{BC},\qquad
\frac{CH}{AC}=\frac{AC}{BC}.
$$

Al multiplicar en cruz se obtiene $AB^2=BH\cdot BC$ y $AC^2=CH\cdot BC$, es decir, el primer teorema de Euclides o teorema del cateto. Al dividir la primera igualdad entre la segunda, se simplifica el factor común $BC$ y queda
$$
\frac{BH}{CH}=\frac{AB^2}{AC^2}.
$$

Si $AB=6$, $AC=8$ y $BC=10$, las proyecciones son $BH=\dfrac{36}{10}=3{,}6$ y $CH=\dfrac{64}{10}=6{,}4$. Su suma es $10$, es decir, la longitud de la hipotenusa, y su razón es $\dfrac{36}{64}=\dfrac9{16}$, mientras que la razón entre los catetos es $\dfrac68=\dfrac34$. En efecto, $\left(\dfrac34\right)^2=\dfrac9{16}$.

::grafico{assi=0 uguale=1 xmin=-0.75 xmax=10.8 ymin=-0.65 ymax=5.75 linee="0,0 10,0 3.6,4.8 0,0;3.6,0.28 3.88,0.28 3.88,0" segmenti="3.6,0,3.6,4.8" punti="0,0;10,0;3.6,4.8;3.6,0" etichette="-0.22,-0.31,B;10.22,-0.31,C;3.55,5.16,A;3.57,-0.35,H;1.78,0.29,3.6;7.1,0.29,6.4" titolo="Las proyecciones de los catetos suman la longitud de la hipotenusa"}
:::

:::osservazione
El razonamiento también funciona en sentido inverso. Si $\dfrac{BH}{CH}=\dfrac49$, la razón $\dfrac{AB}{AC}$ es la raíz positiva $\sqrt{\dfrac49}=\dfrac23$. Si la hipotenusa mide $13$, las proyecciones son $4$ y $9$, porque deben guardar la razón $\dfrac49$ y su suma debe ser $4+9=13$. Las longitudes de los catetos se deducen entonces del primer teorema de Euclides.
$$
AB=\sqrt{13\cdot4}=\sqrt{52},\qquad AC=\sqrt{13\cdot9}=\sqrt{117}.
$$
La razón $\dfrac49$ compara dos segmentos del mismo triángulo y es el cuadrado de $\dfrac{AB}{AC}$. La razón de semejanza, en cambio, compara dos figuras distintas.
:::

## Razones entre áreas

:::teorema{#aree titolo="El cuadrado de la razón"}
La razón entre las áreas de figuras semejantes es $k^2$. Un triángulo de base $b$ y altura $h$ tiene área $A_1=\dfrac{bh}{2}$. En el triángulo semejante, tanto la base como la altura se multiplican por $k$, por lo que
$$
A_2=\frac{(kb)(kh)}2=k^2A_1.
$$
El mismo resultado se obtiene para polígonos semejantes al descomponerlos en triángulos, porque el área de cada triángulo se multiplica por $k^2$ y, por tanto, también la suma de las áreas.

Con una razón entre longitudes de $3$, un área de $8$ pasa a ser $3^2\cdot8=72$. Si la razón entre las áreas es $25$, es decir, $k^2=25$, la razón entre las longitudes es $k=\sqrt{25}=5$. Se toma la raíz positiva de la razón entre las áreas porque $k$ es una razón entre longitudes.

En la figura, la razón entre las longitudes es $2$ y el área pasa de $2$ a $8$, es decir, se multiplica por $2^2=4$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1;4,0 8,0 8,2 4,2" xmin=-1 xmax=9 ymin=-1 ymax=3 titolo="La razón entre las longitudes es $2$ y las áreas de los rectángulos son $2$ y $8$"}
:::

:::esempio{titolo="Área de la parte restante"}

Una paralela al lado $BC$ separa el triángulo $ADE$ del triángulo $ABC$ de área $45$. Si $\dfrac{AD}{AB}=\dfrac23$, los dos triángulos son semejantes con razón $\dfrac23$ y el área de $ADE$ es $\left(\dfrac23\right)^2\cdot45=\dfrac49\cdot45=20$. El **trapecio** $DBCE$, es decir, el cuadrilátero con dos lados paralelos $DE$ y $BC$, ocupa la parte de área $45-20=25$. El cuadrado de la razón se aplica a los dos triángulos semejantes y el área del trapecio se obtiene por diferencia.

::grafico{assi=0 uguale=1 poligoni="0,0 10,0 7,3 0.3333,3" linee="0,0 10,0 1,9 0,0;0.3333,3 7,3" punti="1,9,pieno,A;0,0,pieno,B;10,0,pieno,C;0.3333,3,pieno,D;7,3,pieno,E" xmin=-1 xmax=11 ymin=-1 ymax=10 titolo="El trapecio ocupa la parte del triángulo grande situada bajo el segmento paralelo a la base"}
:::

:::esempio{titolo="Comprobación de la relación entre el área y el perímetro"}
Si los perímetros de dos figuras semejantes miden $28$ y $42$, la razón entre las longitudes de la segunda y las de la primera es $\dfrac{42}{28}=\dfrac32$. Si el área inicial es $40$, la nueva es $\left(\dfrac32\right)^2\cdot40=\dfrac94\cdot40=90$. En sentido inverso, el perímetro vuelve a ser $28$ al multiplicar por $\dfrac23$ y el área vuelve a ser $40$ al multiplicar por $\left(\dfrac23\right)^2=\dfrac49$. Estas deducciones se basan en que ya se conoce la semejanza de las figuras. Dos figuras cualesquiera con la misma área pueden tener formas y perímetros distintos. Por ejemplo, un rectángulo de lados $2$ y $8$ y un cuadrado de lado $4$ tienen ambos área $16$, pero sus perímetros son $20$ y $16$.
:::

:::esempio{titolo="Cuando el dato es el área del trapecio"}
Si $k=\dfrac{AD}{AB}$ en dos triángulos situados uno dentro del otro con $DE\parallel BC$, el triángulo pequeño ocupa la fracción $k^2$ del área original y el trapecio ocupa la fracción restante $1-k^2$. Para $k=\dfrac23$ esa fracción es $1-\dfrac49=\dfrac59$. Si el trapecio tiene área $50$, la fracción $\dfrac59$ del área del triángulo completo vale $50$, por lo que el triángulo completo tiene área $50\cdot\dfrac95=90$ y el triángulo recortado tiene área $90-50=40$. Como comprobación, $\dfrac{40}{90}=\dfrac49$.
:::

## Escalas y aplicaciones

:::osservazione{#scale titolo="Longitudes en el plano y en la realidad"}
Una **escala** $1:N$, que se lee «uno a $N$», indica que una longitud en la representación es $\dfrac1N$ de la longitud real correspondiente, con las dos longitudes expresadas en la misma unidad. Por tanto, $l_{\mathrm{real}}=N\cdot l_{\mathrm{mapa}}$.

A escala $1:200$, un tramo de $3\,\mathrm{cm}$ representa $200\cdot3=600\,\mathrm{cm}$, es decir, $6\,\mathrm m$, porque $1\,\mathrm m=100\,\mathrm{cm}$. El dibujo y la figura real son semejantes con razón $N$ al pasar del dibujo a la realidad, así que la razón entre el área del dibujo y el área real es $1:N^2$ y para convertir un área se utiliza el cuadrado del factor.

La semejanza también permite realizar mediciones indirectas, es decir, hallar una longitud sin medirla directamente. Si los rayos solares son paralelos y el terreno es horizontal, la altura de un objeto vertical y su sombra forman un triángulo rectángulo semejante al que forman un objeto de altura conocida y su sombra.
:::

:::esempio{titolo="De los centímetros en el plano a los metros cuadrados"}
A escala $1:500$, cada centímetro del plano representa $500\,\mathrm{cm}=5\,\mathrm m$. Por tanto, un cuadrado de un centímetro de lado en el plano representa un cuadrado real de lado $5\,\mathrm m$ y área $5\cdot5=25\,\mathrm{m}^2$. Si una región del plano ocupa $3{,}2\,\mathrm{cm}^2$, la región real ocupa $3{,}2\cdot25=80\,\mathrm{m}^2$. Se obtiene el mismo resultado utilizando la escala entre áreas en centímetros cuadrados, $1:500^2$, que da $3{,}2\cdot250\,000=800\,000\,\mathrm{cm}^2$. Como $1\,\mathrm{m}^2=100\cdot100\,\mathrm{cm}^2$, al dividir por último entre $100^2$ se obtienen $80\,\mathrm{m}^2$.
:::

:::esempio{titolo="Sombras medidas en el mismo instante"}
Una vara vertical de $1{,}5\,\mathrm m$ de altura proyecta una sombra horizontal de $2\,\mathrm m$. Un árbol vertical situado en el mismo terreno proyecta en ese mismo instante una sombra de $6\,\mathrm m$. Cada objeto forma con su sombra y con el rayo de sol que pasa por su extremo superior un triángulo rectángulo, porque las verticales son perpendiculares al terreno. Los rayos paralelos forman el mismo ángulo agudo con el terreno, así que los triángulos son semejantes por el primer criterio. La razón entre las sombras es $\dfrac62=3$, por lo que las alturas también guardan la razón $3$ y el árbol mide $1{,}5\cdot3=4{,}5\,\mathrm m$ de altura.

::grafico{assi=0 uguale=1 xmin=-0.86 xmax=11.8 ymin=-0.7 ymax=5.4 linee="0,0 11.5,0;0.5,0 0.5,1.5 2.5,0;4.7,0 4.7,4.5 10.7,0;0.5,0.2 0.7,0.2 0.7,0;4.7,0.22 4.92,0.22 4.92,0" etichette="-0.555,0.75,1,5;1.42,-0.53,2;3.51,2.25,4,5;7.51,-0.53,6" titolo="Los rayos oblicuos son paralelos y las alturas son perpendiculares al terreno"}
:::

:::attenzione
Los triángulos de las sombras son semejantes cuando los objetos son verticales, las sombras se miden en el mismo instante y en la misma dirección y se proyectan sobre terrenos con la misma pendiente. Si la vara está inclinada, cambia el ángulo de la base. Si las sombras se proyectan sobre superficies con pendientes distintas, cambia el ángulo entre el rayo y el terreno. Por tanto, las medidas no siempre permiten construir dos triángulos semejantes. En la escala de un mapa, en cambio, el factor viene fijado por la representación. Primero se convierten las unidades y después se utiliza $N$ para las longitudes y $N^2$ para las áreas.
:::
