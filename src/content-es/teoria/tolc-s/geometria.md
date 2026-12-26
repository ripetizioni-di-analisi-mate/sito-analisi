---
titolo: "Geometría para el TOLC-S"
sommario: "Figuras planas y cuerpos geométricos, distancias, semejanza y geometría analítica, con ejemplos y diagramas."
---

## Ángulos, triángulos y distancias

:::definizione{#angoli titolo="Ángulos y rectas paralelas"}
Un **ángulo** es la parte del plano entre dos rayos con el mismo punto final, llamado vértice; un rayo es la parte de una línea que comienza en un punto y continúa en un solo lado. El tamaño de un ángulo se mide en grados, con el símbolo $^\circ$: un giro completo mide $360^\circ$, un ángulo recto $180^\circ$ y un ángulo recto $90^\circ$. Un ángulo agudo es menor que $90^\circ$; un ángulo obtuso se encuentra entre $90^\circ$ y $180^\circ$.

Dos ángulos son **complementarios** si suman $90^\circ$ y **suplementarios** si suman $180^\circ$. El complemento de $38^\circ$ es $52^\circ$ y su suplemento es $180^\circ-38^\circ=142^\circ$.

Dos líneas que se cruzan forman cuatro ángulos. Dos de ellos con un lado común se llaman adyacentes; juntos forman un ángulo recto, y, por tanto, son suplementarios. Dos ángulos opuestos verticalmente, que se enfrentan entre sí, son iguales, porque son suplementos del mismo ángulo. Si los cuatro ángulos son rectos, las dos líneas son perpendiculares.

Dos rectas son **paralelas** si pertenecen al mismo plano y no tienen ningún punto en común. Una línea que se cruza con ambos, llamada transversal, forma ocho ángulos con ellos.

- Los ángulos **correspondientes** ocupan la misma posición en las dos intersecciones, por ejemplo, ambos por encima de la paralela y a la derecha de la transversal, y miden lo mismo.
- Los ángulos **alternos internos** se sitúan entre las dos paralelas, a lados opuestos de la transversal, y miden lo mismo.

Si el ángulo transversal forma un ángulo de $38^\circ$ con una línea paralela, el ángulo correspondiente en las otras medidas $38^\circ$ y el adyacente $142^\circ$. De esta manera, la medida de un ángulo se lleva de una parte de una figura a otra, y se obtiene a partir de los datos y de estas relaciones, incluso cuando la apariencia del dibujo sugiere un valor diferente.
:::

::::teorema{#triangoli titolo="Suma de ángulos y desigualdad triangular"}
En un triángulo, la figura cuyos vértices son tres puntos no en una línea, la suma de los tres ángulos interiores es $180^\circ$. Si dos ángulos miden $50^\circ$ y $60^\circ$, el tercero mide $180^\circ-50^\circ-60^\circ=70^\circ$.

Además, cada lado es más corto que la suma de los otros dos (**desigualdad triangular**). Si dos lados miden $a$ y $b$, el tercer lado $c$ satisface
$$
|a-b|<c<a+b,
$$
donde $|a-b|$ es el valor absoluto de la diferencia, el lado más largo menos el más corto. Con los lados $4$ y $7$, el tercer lado es mayor que $7-4=3$ y menor que $7+4=11$. Tres segmentos de longitudes $4$, $7$ y $12$ no forman un triángulo, porque $12>11$.

:::dimostrazione
Para la suma de ángulos, la línea paralela al lado opuesto se dibuja a través de un vértice. Con los dos lados dejando ese vértice, forma dos ángulos, que son iguales a los otros dos ángulos del triángulo porque son ángulos interiores alternos. Junto con el ángulo del triángulo en el vértice forman un ángulo recto, y, por tanto, la suma es $180^\circ$.

Para la desigualdad, un segmento es el camino más corto entre dos puntos, y, por tanto, el camino entre dos vértices a través del tercero es más largo que el lado que los une, es decir, $c<a+b$. Igualmente $a<b+c$ y $b<a+c$, y, por tanto, $c>a-b$ y $c>b-a$, que juntos son equivalentes a $c>|a-b|$.
:::
::::

::::teorema{#pitagora titolo="Teorema de Pitágoras"}
Un triángulo **rectángulo** tiene un ángulo recto. Los dos lados que lo forman son los **catetos**. El lado opuesto al ángulo recto es la **hipotenusa**, el lado más largo. Si $a,b$ son las piernas y $c$ es la hipotenusa, entonces
$$
c^2=a^2+b^2.
$$
El teorema da un lado cuando los otros dos son conocidos, y, por tanto, una distancia oblicua de dos desplazamientos perpendiculares. Con catetos $6$ y $8$, $c^2=36+64=100$, y, por tanto, $c=10$.

Lo contrario también es válido: si el cuadrado del lado más largo es igual a la suma de los cuadrados de los otros dos, el triángulo es rectángulo. Este es el caso de los lados $5$, $12$ y $13$, porque $25+144=169$.

:::dimostrazione
A cada lado de un cuadrado del lado $a+b$, el punto que lo divide en una parte de la longitud $a$ y una parte de la longitud $b$ está marcado, siempre en la misma dirección. La unión de los cuatro puntos divide el cuadrado en cuatro triángulos rectángulos iguales, con los catetos $a$ y $b$, y un cuadrado interior del lado $c$. Al comparar las áreas se obtiene
$$
(a+b)^2=4\cdot\frac{ab}{2}+c^2.
$$
El lado izquierdo es $a^2+2ab+b^2$ y el lado derecho es $2ab+c^2$. Restar $2ab$ de ambas hojas $a^2+b^2=c^2$.
:::
::::

:::esempio{titolo="Una altura en un triángulo isósceles"}
Un triángulo isósceles tiene dos lados iguales; el tercer lado es la base. La **altura** correspondiente a un lado es el segmento perpendicular a ese lado trazado desde el vértice opuesto. En un triángulo isósceles, la altura a la base lo divide por la mitad.

En la figura, el triángulo $ABC$ tiene lados iguales de $13\,\mathrm{cm}$ y la base $AB$ de $10\,\mathrm{cm}$. La altura $CH$ divide la base en dos segmentos de $5\,\mathrm{cm}$. El triángulo $AHC$ está en ángulo recto a $H$ y tiene hipotenusa $AC$, por lo que
$$
CH=\sqrt{13^2-5^2}=\sqrt{144}=12\,\mathrm{cm}.
$$
El área de un triángulo es la mitad del producto de una base y la altura correspondiente, y, por tanto, el área de $ABC$ es $\dfrac{10\cdot12}{2}=60\,\mathrm{cm^2}$. El lado de $13\,\mathrm{cm}$ es oblicuo a la base, y, por tanto, la altura utilizada en el producto es $CH=12\,\mathrm{cm}$.

::struttura{nodi="A,-5,0;B,5,0;C,0,12;H,0,0" linee="-5,0 5,0 0,12 -5,0;0,0 0,12;0,0.7 0.7,0.7 0.7,0" quote="A,H,5 cm;H,B,5 cm;A,C,13 cm,-0.8" titolo="La altura CH divide el triángulo isósceles en dos triángulos rectángulos."}
:::

:::osservazione{titolo="Clasificación según la longitud de los lados"}
Un triángulo es agudo si tiene tres ángulos agudos y obtuso si tiene un ángulo obtuso. Sea $a,b,c$ los lados de un triángulo, con $c$ el más largo. El ángulo más grande es el opuesto $c$.

- Si es $c^2=a^2+b^2$, el triángulo es rectángulo.
- Si es $c^2<a^2+b^2$, el triángulo es agudo. Con los lados $4$, $5$ y $6$, $36<16+25$.
- Si es $c^2>a^2+b^2$, el triángulo es obtuso. Con los lados $3$, $5$ y $7$, $49>9+25$.

El criterio se sigue de la regla del coseno, $c^2=a^2+b^2-2ab\cos\gamma$, donde $\gamma$ (gamma) es el ángulo opuesto $c$; la regla se establece en el capítulo de trigonometría. El coseno de un ángulo obtuso es negativo, y, por tanto, en ese caso $c^2>a^2+b^2$; el coseno de un ángulo agudo es positivo, y, por tanto, $c^2<a^2+b^2$. El criterio se aplica a longitudes que satisfacen la inecuación triangular, como $3$, $5$ y $7$, para los cuales $7<3+5$.
:::

## Semejanza y razones de semejanza

:::definizione{#similitudine titolo="Figuras semejantes"}
Dos figuras son **semejantes** si tienen la misma forma, es decir, si una es una ampliación o una reducción de la otra. Los ángulos correspondientes son iguales y cada longitud de la segunda figura es la longitud correspondiente de la primera multiplicada por el mismo número $k>0$, llamado **factor de escala**.

Los triángulos con lados $3,4,5$ y $6,8,10$ son similares con $k=2$, porque $\dfrac63=\dfrac84=\dfrac{10}{5}=2$. Las relaciones están todas escritas en el mismo orden y entre los lados correspondientes, esos ángulos iguales opuestos. Dos triángulos con dos pares de ángulos iguales son similares; de hecho, el tercer ángulo también es igual, porque en ambos la suma es $180^\circ$.

- Los lados, las alturas y los perímetros se multiplican por $k$. El perímetro es la suma de los lados y en el ejemplo va de $12$ a $24$.
- Las áreas se multiplican por $k^2$, porque un área es el producto de dos longitudes. Los dos triángulos del ejemplo son rectángulos y tienen áreas $\dfrac{3\cdot4}{2}=6$ y $\dfrac{6\cdot8}{2}=24=6\cdot2^2$.
- Los volúmenes de dos sólidos similares se multiplican por $k^3$. Un cubo del lado $2$ tiene un volumen $8$, uno del lado $6$ tiene un volumen $216=8\cdot3^3$.
:::

:::esempio{titolo="De las áreas a las longitudes"}
Dos cuadrados tienen áreas $18\,\mathrm{cm^2}$ y $50\,\mathrm{cm^2}$. La relación de las áreas es $k^2=\dfrac{18}{50}$, y, por tanto, la relación del lado de la primera a la segunda es
$$
k=\sqrt{\frac{18}{50}}=\sqrt{\frac{9}{25}}=\frac35.
$$
La misma relación se mantiene para los perímetros, que son longitudes. El número $\dfrac{9}{25}$ es la proporción de las áreas; usándolo para los lados aplicaría el factor de escala dos veces.

En un dibujo a escala $1:200$, cada longitud real es $200$ veces la longitud del dibujo. Un segmento de $3\,\mathrm{cm}$ representa $3\cdot200=600\,\mathrm{cm}=6\,\mathrm{m}$.
:::

:::osservazione
Un poste vertical y un árbol vertical, en el suelo horizontal, reciben los rayos del Sol desde la misma dirección. Los triángulos rectángulos formados por cada uno de ellos con su sombra tienen, por tanto, los mismos ángulos y son similares. Si el poste es $2\,\mathrm{m}$ alto y proyecta una sombra de $3\,\mathrm{m}$, y la sombra del árbol mide $12\,\mathrm{m}$, la altura $h$ del árbol satisface
$$
\frac{h}{12}=\frac23,\qquad h=12\cdot\frac23=8\,\mathrm{m}.
$$
:::

## Polígonos, áreas y descomposición de figuras

:::definizione{#aree titolo="Área y altura correspondiente"}
El **área** mide la extensión de una región plana y se expresa en unidades cuadradas, como $\mathrm{cm^2}$. En las fórmulas $b$ es un lado elegido como la base y la **altura** $h$ es la distancia perpendicular entre la línea de la base y el lado opuesto o, en un triángulo, el vértice opuesto.

| Figura | Área | Ejemplo |
|---|---|---|
| Rectángulo | $bh$ | $b=5$, $h=3$: $15$ |
| Paralelogramo, con lados opuestos paralelos | $bh$ | $b=5$, $h=3$: $15$ |
| Triángulo | $\dfrac{bh}{2}$ | $b=5$, $h=3$: $7{,}5$ |
| Trapecio, con dos lados paralelos $B$ y $b$ llamados bases | $\dfrac{(B+b)h}{2}$ | $B=7$, $b=3$, $h=4$: $20$ |
| Rombo, con cuatro lados iguales y diagonales perpendiculares $d_1$, $d_2$ | $\dfrac{d_1d_2}{2}$ | $d_1=6$, $d_2=8$: $24$ |

Mover un triángulo de un lado a otro convierte un paralelogramo en un rectángulo con la misma base y la misma altura. Dos copias de un triángulo forman un paralelogramo, y, por tanto, el área del triángulo es la mitad de él; asimismo, dos copias de un trapecio forman un paralelogramo con la base $B+b$. Las diagonales de un rombo, los segmentos que unen vértices opuestos, lo dividen en cuatro triángulos rectángulos iguales, con los catetos $\dfrac{d_1}{2}$ y $\dfrac{d_2}{2}$; cada uno tiene el área $\dfrac{d_1d_2}{8}$ y los cuatro juntos $\dfrac{d_1d_2}{2}$.

Antes de multiplicar, las longitudes se expresan en la misma unidad.
:::

:::esempio{titolo="Área tras retirar una parte de la figura"}
De un rectángulo de $10\,\mathrm{cm}$ por $6\,\mathrm{cm}$, se elimina un rectángulo de $4\,\mathrm{cm}$ por $2\,\mathrm{cm}$ en una esquina. En la figura, la región restante tiene vértices de $A$ a $F$, y los lados $DC$ y $ED$ son el borde dejado por la parte eliminada. El resto es la diferencia entre las dos áreas:
$$
A=10\cdot6-4\cdot2=60-8=52\,\mathrm{cm^2}.
$$
El perímetro es la suma de los seis lados. Los dos lados sin medición en la figura son $BC=6-2=4\,\mathrm{cm}$ y $EF=10-4=6\,\mathrm{cm}$, y, por tanto, el perímetro es $10+4+4+2+6+6=32\,\mathrm{cm}$. El área ha disminuido, mientras que el perímetro es el de todo el rectángulo, $2\cdot(10+6)=32\,\mathrm{cm}$, porque los dos tramos de límite eliminados se reemplazan por $DC$ y $ED$, que tienen las mismas longitudes.

::struttura{poligoni="0,0 10,0 10,4 6,4 6,6 0,6" nodi="A,0,0;B,10,0;C,10,4;D,6,4;E,6,6;F,0,6" quote="A,B,10 cm;F,A,6 cm;D,C,4 cm;E,D,2 cm" titolo="La región restante tiene un área de 52 centímetros cuadrados."}
:::

:::teorema{#poligoni titolo="Ángulos y diagonales de un polígono"}
Un **polígono** es una figura plana cerrada delimitada por segmentos, llamados lados. Es convexa si todos sus ángulos interiores son menores que $180^\circ$ y regular si todos sus lados son iguales y todos sus ángulos son iguales. Una **diagonal** es un segmento que une dos vértices no consecutivos.

Las diagonales dibujadas a partir de un solo vértice dividen un polígono convexo con $n\ge3$ lados en $n-2$ triángulos; el símbolo $\ge$ dice "mayor o igual que". La suma de los ángulos interiores es, por tanto, $(n-2)\cdot180^\circ$. Para un hexágono, con $n=6$, la suma es $4\cdot180^\circ=720^\circ$.

En un polígono regular, cada ángulo interior mide $\dfrac{(n-2)\cdot180^\circ}{n}$ y cada ángulo exterior, que es su suplemento, mide $\dfrac{360^\circ}{n}$. En un hexágono regular miden $\dfrac{720^\circ}{6}=120^\circ$ y $\dfrac{360^\circ}{6}=60^\circ$.

De cada vértice hay $n-3$ diagonales, porque el vértice mismo y sus dos vecinos están excluidos. En el producto $n(n-3)$, cada diagonal se cuenta dos veces, una para cada punto final, y, por tanto, el número de diagonales es $\dfrac{n(n-3)}{2}$. El hexágono tiene $\dfrac{6\cdot3}{2}=9$.
:::

## Circunferencias, arcos y cuerdas

:::definizione{#cerchio titolo="Circunferencia y círculo"}
Un **círculo** es la línea formada por los puntos a la misma distancia $r>0$, llamado radio, desde un punto $O$, llamado centro. El **disco** también incluye los puntos interiores. Un diámetro es un segmento que une dos puntos del círculo a través del centro y mide $2r$. La longitud del círculo, o circunferencia, es $2\pi r$ y el área del disco es $\pi r^2$, donde $\pi$ (pi) es aproximadamente $3{,}14$. Con $r=5\,\mathrm{cm}$ la circunferencia es $10\pi\approx31{,}4\,\mathrm{cm}$ y el área es $25\pi\approx78{,}5\,\mathrm{cm^2}$; el símbolo $\approx$ dice "aproximadamente igual a". El radio aparece en la primera potencia de la longitud, que se mide en $\mathrm{cm}$, y al cuadrado en el área, que se mide en $\mathrm{cm^2}$.

Una **cuerda** es un segmento que une dos puntos de la circunferencia. La perpendicular trazada desde el centro a una cuerda la divide en dos partes iguales. Si la cuerda está a una distancia $d<r$ del centro, la distancia $d$, la mitad de la cuerda y un radio forman un triángulo rectángulo con hipotenusa $r$, y, por tanto, la mitad de la cuerda mide $\sqrt{r^2-d^2}$.

Una línea **tangente** tiene un solo punto en común con el círculo, el punto de contacto, y en ese punto es perpendicular al radio. Si $T$ es el punto de contacto de una tangente dibujada desde un punto $P$, el triángulo $OTP$ está por tanto en ángulo recto en $T$.
:::

:::definizione{#settori titolo="Arco y sector circular"}
Un ángulo central tiene su vértice en el centro del disco. Sus lados encuadernan un **arco**, un tramo del círculo, y un **sector circular**, la parte del disco entre los dos radios y el arco. Un sector con un ángulo central de $\alpha$ grados es la fracción $\dfrac{\alpha}{360^\circ}$ del disco. Por tanto, la longitud $\ell$ del arco y el área $A$ del sector son
$$
\ell=\frac{\alpha}{360^\circ}2\pi r,
\qquad A=\frac{\alpha}{360^\circ}\pi r^2.
$$
Con $r=6\,\mathrm{cm}$ y $\alpha=60^\circ$ la fracción es $\dfrac16$. El arco mide $\dfrac16\cdot12\pi=2\pi\approx6{,}28\,\mathrm{cm}$ y el área del sector es $\dfrac16\cdot36\pi=6\pi\approx18{,}85\,\mathrm{cm^2}$. El límite del sector consiste en el arco y los dos radios, y, por tanto, el perímetro es $\ell+2r=2\pi+12\approx18{,}28\,\mathrm{cm}$.

Un ángulo inscrito tiene su vértice en el círculo y sus lados pasan a través de los dos puntos finales de un arco. Mide la mitad del ángulo central que subtiende el mismo arco, el que cuyos lados pasan a través de los mismos puntos finales: un ángulo central de $80^\circ$ corresponde a un ángulo inscrito de $40^\circ$. Si el arco es un semicírculo, el ángulo central es un ángulo recto y el ángulo inscrito es un ángulo recto.
:::

:::esempio{titolo="Cuerda y distancia al centro"}
Una cuerda $AB$ de un círculo con centro $O$ y radio $5\,\mathrm{cm}$ está a una distancia $3\,\mathrm{cm}$ del centro. En la figura $OM$ es la perpendicular desde el centro a la cuerda, y, por tanto, mide $3\,\mathrm{cm}$ y $M$ es el punto medio de $AB$. El triángulo $OMA$ está en ángulo recto a $M$ y tiene hipotenusa $OA=5\,\mathrm{cm}$, por lo que
$$
MA=\sqrt{5^2-3^2}=\sqrt{16}=4\,\mathrm{cm}.
$$
La cuerda completa mide $AB=2\cdot4=8\,\mathrm{cm}$.

::struttura{cerchi="0,0,5" nodi="O,0,0;M,3,0;A,3,4;B,3,-4" linee="0,0 3,4;3,-4 3,4;0,0 3,0" quote="O,M,3 cm,0.5;O,A,5 cm,-0.8" titolo="El radio OA y la distancia OM determinan la mitad de la cuerda AB."}
:::

## Cuerpos geométricos y unidades de medida

:::definizione{#volumi titolo="Prismas, pirámides y cuerpos de revolución"}
El **volumen** mide el espacio ocupado por un sólido y se expresa en unidades cúbicas, como $\mathrm{cm^3}$. Un prisma tiene dos bases iguales y paralelas, que son polígonos; la caja rectangular es el prisma con todas las caras rectangulares. Un cilindro tiene dos discos como bases. Una pirámide tiene un polígono como base y un cono tiene un disco como base; ambos terminan en un vértice. La altura $h$ es la distancia perpendicular entre las dos bases o entre el vértice y el plano de la base, y $A_b$ es el área de la base.

| Sólido | Volumen | Ejemplo |
|---|---|---|
| Prisma | $A_bh$ | Caja con lados $3$, $4$, $12$: $3\cdot4\cdot12=144$ |
| Cilindro | $\pi r^2h$ | $r=3$, $h=10$: $90\pi\approx282{,}7$ |
| Pirámide | $\dfrac{A_bh}{3}$ | base cuadrada del lado $6$, $h=10$: $\dfrac{36\cdot10}{3}=120$ |
| Cono | $\dfrac{\pi r^2h}{3}$ | $r=3$, $h=10$: $30\pi\approx94{,}2$ |
| Esfera de radio $r$ | $\dfrac43\pi r^3$ | $r=3$: $36\pi\approx113{,}1$ |

El cilindro, el cono y la esfera son sólidos de revolución, obtenidos girando una figura plana alrededor de una línea.

El factor $\dfrac13$ se refiere solo a los volúmenes de pirámides y conos. El área de superficie de un sólido es la suma de las áreas de las partes que lo unen.

- La esfera tiene una superficie de $4\pi r^2$.
- La superficie lateral de un cilindro, colocada plana sobre un plano, es un rectángulo con lados $2\pi r$ y $h$. Con las dos bases la superficie total es de $2\pi rh+2\pi r^2$, que para $r=3$ y $h=10$ es de $60\pi+18\pi=78\pi\approx245{,}0$. Un cilindro abierto en la parte superior tiene una sola base.
- En un cono recto, con el vértice sobre el centro de la base, la **generatriz** $s$ es la distancia del vértice a la circunferencia de la base. La altura, el radio y la generatriz forman un triángulo rectángulo, de modo que $s=\sqrt{r^2+h^2}$ y el área lateral es $\pi rs$. Con $r=3$ y $h=4$, $s=5$ y el área lateral es $15\pi\approx47{,}1$.
:::

:::esempio{titolo="Diagonal espacial de un ortoedro"}
Una caja rectangular tiene bordes (los lados de sus caras) de $3$, $4$ y $12\,\mathrm{cm}$. La diagonal del espacio une dos vértices que no se encuentran en la misma cara. La diagonal de la base, un rectángulo con los lados $3\,\mathrm{cm}$ y $4\,\mathrm{cm}$, mide $\sqrt{3^2+4^2}=5\,\mathrm{cm}$. Es perpendicular al borde vertical de $12\,\mathrm{cm}$, y, por tanto, la diagonal del espacio es la hipotenusa de un triángulo rectángulo y mide
$$
d=\sqrt{5^2+12^2}=\sqrt{169}=13\,\mathrm{cm}.
$$
El teorema de Pitágoras se aplica dos veces y, para los bordes $a,b,c$, los dos pasos juntos dan $d=\sqrt{a^2+b^2+c^2}$. En un cubo de borde $a$, la diagonal de una cara mide $\sqrt{a^2+a^2}=a\sqrt2$ y la diagonal espacial $\sqrt{3a^2}=a\sqrt3$.
:::

:::osservazione{#unita-geometriche titolo="Conversión de unidades de área y volumen"}
Dado que $1\,\mathrm{m}=100\,\mathrm{cm}$, un cuadrado del lado $1\,\mathrm{m}$ contiene $100$ filas de $100$ cuadrados del lado $1\,\mathrm{cm}$. Por tanto, $1\,\mathrm{m^2}=100^2\,\mathrm{cm^2}=10000\,\mathrm{cm^2}$. Del mismo modo, $1\,\mathrm{m^3}=100^3\,\mathrm{cm^3}=1000000\,\mathrm{cm^3}$.

La capacidad de un contenedor se mide en litros, con el símbolo $\mathrm{L}$. Un litro es el volumen de un cubo con un borde de un decímetro ($10\,\mathrm{cm}$), y, por tanto, $1\,\mathrm{L}=1\,\mathrm{dm^3}=1000\,\mathrm{cm^3}$.

Un tanque con forma de caja rectangular tiene una base interna de $40\,\mathrm{cm}$ por $30\,\mathrm{cm}$ y contiene $6\,\mathrm{L}=6000\,\mathrm{cm^3}$ de agua. El agua ocupa una caja rectangular con la misma base y altura $h$, y, por tanto, $40\cdot30\cdot h=6000$ y $h=\dfrac{6000}{1200}=5\,\mathrm{cm}$. Al comprobarlo se obtiene $1200\cdot5=6000\,\mathrm{cm^3}$. El valor encontrado es la altura del agua; la altura del tanque es otra cantidad, mayor o igual a $5\,\mathrm{cm}$.
:::

## Coordenadas, puntos medios y lugares geométricos

:::definizione{#coordinate titolo="Distancia y punto medio"}
En el **plano cartesiano** se fijan dos rectas perpendiculares orientadas, el eje horizontal $x$ y el eje vertical $y$, que se cortan en el origen. Un punto $P(x,y)$ tiene dos coordenadas. La **abscisa** $x$ es el desplazamiento horizontal desde el origen, positivo hacia la derecha, y la **ordenada** $y$ es el desplazamiento vertical, positivo hacia arriba. El punto $(3,-2)$ se alcanza desde el origen moviendo $3$ unidades a la derecha y $2$ hacia abajo.

Dadas $A(x_1,y_1)$ y $B(x_2,y_2)$, las diferencias $x_2-x_1$ y $y_2-y_1$ son los desplazamientos horizontal y vertical de $A$ a $B$, los catetos de un triángulo rectángulo con hipotenusa $AB$. Por el teorema de Pitágoras
$$
AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.
$$
Para $A(1,2)$ y $B(4,6)$ los desplazamientos son $3$ y $4$, y, por tanto, $AB=\sqrt{9+16}=5$.

El **punto medio** de un segmento es su punto equidistante de los puntos finales, es decir, a la misma distancia de ambos, y sus coordenadas son los promedios de sus coordenadas:
$$
M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right).
$$
El punto medio de $(-2,5)$ y $(6,-1)$ es $\left(\dfrac{-2+6}{2},\dfrac{5-1}{2}\right)=(2,2)$.

La distancia de $(x,y)$ desde el eje $x$ es $|y|$ y su distancia desde el eje $y$ es $|x|$. El valor absoluto es el número sin su signo, y una distancia es positiva o cero.
:::

:::definizione{#luoghi titolo="Lugares geométricos"}
Un **locus** es el conjunto de todos los puntos que tienen una propiedad dada. El círculo, por ejemplo, es el lugar geométrico de los puntos a una distancia $r$ del centro.

La **mediatriz** de un segmento $AB$ es la recta perpendicular al segmento por su punto medio y es el lugar geométrico de los puntos equidistantes de $A$ y $B$. En coordenadas, la condición $PA=PB$ se escribe $PA^2=PB^2$, que no contiene raíces. Con $A(0,0)$, $B(4,2)$ y $P(x,y)$ esto da $x^2+y^2=(x-4)^2+(y-2)^2$. Cuando los cuadrados se expanden, los términos $x^2$ y $y^2$ se cancelan y $0=-8x-4y+20$ permanece: la línea $2x+y=5$, que pasa a través del punto medio $(2,1)$.

En un triángulo las líneas de cada uno de los siguientes cuatro triples se encuentran en un punto.

| Rectas | Definición | Punto de intersección |
|---|---|---|
| Mediatrices de los lados | perpendiculares a los lados por sus puntos medios | **circuncentro**, equidistante de los tres vértices |
| Bisectrices de los ángulos | dividen cada ángulo interior en dos ángulos iguales | **incentro**, equidistante de los tres lados |
| Medianas | unen cada vértice con el punto medio del lado opuesto | **baricentro** |
| Alturas | perpendiculares trazadas desde cada vértice a la recta que contiene el lado opuesto | **ortocentro** |

El baricentro divide cada mediana en dos partes. La que está junto al vértice mide el doble que la otra (razón $2:1$). En una mediana de longitud $9\,\mathrm{cm}$, el baricentro está a $6\,\mathrm{cm}$ del vértice y a $3\,\mathrm{cm}$ del punto medio del lado. El ortocentro está dentro de los triángulos agudos, es el vértice del ángulo recto en triángulos rectángulos y está fuera de los triángulos obtusos. Los cuatro puntos están definidos por diferentes propiedades y ocupan diferentes posiciones; coinciden solo en un triángulo equilátero, que tiene tres lados iguales.
:::

:::osservazione{titolo="Coordenadas y transformaciones"}
Una **transformación** del plano asigna a cada punto $(x,y)$ otro punto y se describe diciendo cómo cambian las coordenadas. Los siguientes tres se aplican a $P(3,1)$.

- Una **traslación** mueve todos los puntos por el mismo vector $(u,v)$, $u$ unidades horizontalmente y $v$ verticalmente, y, por tanto, $(x,y)$ se convierte en $(x+u,y+v)$. Con el vector $(2,-4)$, el punto $P$ se convierte en $(5,-3)$.
- Una **reflexión** en una línea envía cada punto al otro lado de la línea, a la misma distancia, a lo largo de la perpendicular. En el eje $x$, el signo de $y$ cambia y $P$ se convierte en $(3,-1)$; en el eje $y$, el signo de $x$ cambia y $P$ se convierte en $(-3,1)$; en la línea $y=x$, las coordenadas se intercambian y $P$ se convierte en $(1,3)$.
- Una **dilatación** con el centro $C$ y el factor $k>0$ deja $C$ fijo y multiplica por $k$ la distancia desde $C$ de cada otro punto, en la misma dirección. Si el centro es el origen, $(x,y)$ se convierte en $(kx,ky)$ y, con $k=2$, $P$ se convierte en $(6,2)$.

Las traslaciones y las reflexiones preservan las distancias. Una dilatación transforma cada figura en una figura similar, con el factor de escala $k$.

Si el centro $C$ no es el origen, el desplazamiento de $C$ a $P$ se multiplica por $k$ y se aplica comenzando desde $C$. Con $C(1,2)$ y $k=2$ el desplazamiento es $(3-1,1-2)=(2,-1)$ y sudoble es $(4,-2)$, y, por tanto, $P$ va a $(1+4,2-2)=(5,0)$. El centro se mantiene fijo y la distancia de $P$ desde $C$ dobles, de $\sqrt5$ a $2\sqrt5$. Multiplicar las coordenadas de $P$ directamente por $2$ da $(6,2)$, que es el resultado de la dilatación centrada en el origen.
:::

## Rectas e intersecciones

:::definizione{#rette titolo="Pendiente y ecuación de la recta"}
Una línea no vertical está formada por los puntos $(x,y)$ que satisfacen una ecuación $y=mx+q$. La **pendiente** $m$, también llamada gradiente, es el cambio en $y$ cuando $x$ aumenta en una unidad: si $m>0$ la línea se eleva de izquierda a derecha, si $m<0$ cae. El número $q$ es la ordenada del punto donde la línea se encuentra con el eje $y$, porque $x=0$ da $y=q$. En la línea $y=2x+1$, $m=2$ y $q=1$.

Dados dos puntos de la línea con diferentes abscisas, $m$ es la relación del desplazamiento vertical al horizontal:
$$
m=\frac{y_2-y_1}{x_2-x_1}.
$$
La línea a través de $(x_0,y_0)$ con la pendiente $m$ tiene la ecuación $y-y_0=m(x-x_0)$. Para los puntos $(1,3)$ y $(3,7)$, $m=\dfrac{7-3}{3-1}=2$. La línea es $y-3=2(x-1)$, o $y=2x+1$.

Una recta horizontal tiene la ecuación $y=k$ y la pendiente cero. Una recta vertical tiene la ecuación $x=k$: sus puntos tienen la misma abscisa, y, por tanto, en la relación que define $m$ el denominador es cero y la pendiente no está definida.
:::

:::teorema{#parallelismo titolo="Paralelismo, perpendicularidad y distancia"}
Dos líneas distintas no verticales, con pendientes $m_1$ y $m_2$, son paralelas si $m_1=m_2$ y perpendiculares si $m_1m_2=-1$. Las líneas $y=2x+1$ y $y=-\dfrac12x+4$ son perpendiculares, porque $2\cdot\left(-\dfrac12\right)=-1$. Una recta vertical $x=k$ y una recta horizontal $y=h$ son siempre perpendiculares; este caso se reconoce a partir de las ecuaciones, porque una recta vertical no tiene pendiente.

El punto de intersección de dos líneas satisface ambas ecuaciones, y, por tanto, se encuentra resolviendo el sistema que forman.

- Si el sistema tiene exactamente una solución, las líneas se encuentran en un punto.
- Si el sistema no tiene solución, las líneas son paralelas y distintas. Para las rectas paralelas $y=2x+1$ y $y=2x-3$, la igualdad $2x+1=2x-3$ se reduce a $1=-3$, lo que es falso.
- Si las dos ecuaciones tienen las mismas soluciones, las líneas coinciden. Este es el caso de $y=2x+1$ y $2y=4x+2$.

Cada línea, incluyendo una vertical, puede ser escrita en la forma $ax+by+c=0$, con $a$ y $b$ no ambos cero. La distancia de un punto $P(x_0,y_0)$ desde la línea es la longitud del segmento perpendicular dibujado desde $P$ hasta la línea, y es
$$
d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
El valor absoluto elimina el signo, que depende del lado de la línea en la que se encuentra el punto. Para $P(1,2)$ y la recta $3x+4y+4=0$,
$$
d=\frac{|3\cdot1+4\cdot2+4|}{\sqrt{3^2+4^2}}=\frac{15}{5}=3.
$$
Si el numerador es cero, $P$ satisface la ecuación, y, por tanto, pertenece a la línea y la distancia es cero.
:::

:::esempio{titolo="Intersección como condición común"}
En el punto común de las líneas $y=2x+1$ y $y=-x+7$, las dos expresiones para $y$ son iguales, y, por tanto, $2x+1=-x+7$. Mover los términos con $x$ al lado izquierdo y los números a la derecha da $3x=6$, y, por tanto, $x=2$. La primera ecuación da $y=2\cdot2+1=5$ y la segunda da el mismo valor, $y=-2+7=5$.

En el gráfico, la línea ascendente es $y=2x+1$, la línea descendente es $y=-x+7$ y el punto marcado es su intersección $(2,5)$.

::grafico{f="2*x+1; -x+7" xmin=-1 xmax=5 ymin=-1 ymax=9 punti="2,5,pieno" titolo="Las dos rectas pasan por el punto (2; 5)."}
:::

## La circunferencia en coordenadas cartesianas

:::definizione{#circonferenza-cartesiana titolo="Centro y radio a partir de una ecuación"}
Un punto $P(x,y)$ pertenece al círculo con el centro $(a,b)$ y el radio $r>0$ si su distancia desde el centro es $r$. La ecuación de la distancia da la ecuación
$$
(x-a)^2+(y-b)^2=r^2.
$$
El círculo con el centro $(2,-3)$ y el radio $5$ tiene la ecuación $(x-2)^2+(y+3)^2=25$, donde $y+3$ viene de $y-(-3)$.

El lado izquierdo es el cuadrado de la distancia desde el centro, y comparándolo con $r^2$ establece la posición de un punto.

- El punto $(5,1)$ da $3^2+4^2=25$, y, por tanto, se encuentra en el círculo.
- El origen da $4+9=13<25$, y, por tanto, está dentro.
- El punto $(8,0)$ da $36+9=45>25$, y, por tanto, está fuera.

Expandir los cuadrados convierte la ecuación en $x^2+y^2-4x+6y-12=0$, y en esta forma el centro y el radio no se pueden leer directamente. Se obtienen al **completar los cuadrados**.

1. Los términos se agrupan y el número se mueve hacia el lado derecho: $(x^2-4x)+(y^2+6y)=12$.
2. La expresión $x^2-4x$ se convierte en un cuadrado añadiendo $4$, el cuadrado de la mitad del coeficiente de $x$: $x^2-4x+4=(x-2)^2$.
3. Del mismo modo, $y^2+6y+9=(y+3)^2$.
4. Los números $4$ y $9$ se suman a ambos lados: $(x-2)^2+(y+3)^2=12+4+9=25$.

El centro es $(2,-3)$ y el radio es $\sqrt{25}=5$. La suma de los cuadrados es positiva o cero. Por tanto, si el lado derecho resulta negativo, ningún punto satisface la ecuación; si es cero, solo el centro lo satisface.
:::

:::osservazione{#intersezioni-circonferenza titolo="Posiciones relativas de rectas y circunferencias"}
Una línea a distancia $d$ del centro de un círculo de radio $r$ es una **secante** si $d<r$, con dos puntos comunes, una tangente si $d=r$, con solo un punto común, y una línea exterior si $d>r$, sin puntos comunes.

Sustituyendo la ecuación de la línea en la del círculo da una ecuación cuadrática, que en los tres casos tiene dos, una o ninguna solución. Para el círculo $x^2+y^2=25$, con el centro del origen y el radio $5$, la línea $y=3$ está a una distancia $3$ del centro y es una secante. La sustitución da $x^2+9=25$, es decir, $x^2=16$, y los puntos comunes son $(4,3)$ y $(-4,3)$.

Para dos círculos distintos, con los radios $r_1$ y $r_2$ y los centros a la distancia $d$, $d$ se compara con la suma y con la diferencia de los radios. En los ejemplos los radios son $5$ y $3$.

| Condición | Posición y puntos comunes | Ejemplo |
|---|---|---|
| $d>r_1+r_2$ | exterior, sin puntos | $d=10$ |
| $d=r_1+r_2$ | Tangente externa, un punto | $d=8$ |
| $\lvert r_1-r_2\rvert<d<r_1+r_2$ | secantes, dos puntos | $d=6$ |
| $d=\lvert r_1-r_2\rvert$ | tangentes interiores, un punto | $d=2$ |
| $d<\lvert r_1-r_2\rvert$ | Uno dentro del otro, sin puntos | $d=1$ |

Dos círculos con el mismo centro y el mismo radio coinciden y tienen infinitos puntos en común. Este caso es distinto de la tangencia interna, aunque aquí también $d=\lvert r_1-r_2\rvert=0$.
:::

## Transformaciones y regiones del plano

:::definizione{#trasformazioni titolo="Traslaciones, simetrías y rotaciones"}
Una **isometría** es una transformación que preserva distancias, y, por tanto, también ángulos y áreas. Las traslaciones, las reflexiones y las rotaciones son isometrías. Una **rotación** hace girar todos los puntos un mismo ángulo alrededor de un punto fijo, el centro. El sentido antihorario es el opuesto al de las agujas del reloj.

| Transformación | $(x,y)$ se transforma en | $(3,2)$ se transforma en |
|---|---|---|
| Traslación de vector $(u,v)$ | $(x+u,y+v)$ | $(4,-2)$ con el vector $(1,-4)$ |
| Reflexión en el eje $x$ | $(x,-y)$ | $(3,-2)$ |
| Reflexión en el eje $y$ | $(-x,y)$ | $(-3,2)$ |
| Reflexión respecto a la recta $y=x$ | $(y,x)$ | $(2,3)$ |
| Rotación en sentido antihorario de $90^\circ$ sobre el origen | $(-y,x)$ | $(-2,3)$ |
| Rotación de $180^\circ$ sobre el origen | $(-x,-y)$ | $(-3,-2)$ |

Las traslaciones y las rotaciones también conservan la orientación, es decir, el sentido en que se recorren los vértices de una figura. Una reflexión invierte ese sentido.

Si el centro de rotación es $C(a,b)$, el desplazamiento desde $C$ hasta el punto se gira y luego se aplica comenzando desde $C$. En la rotación de $180^\circ$, el desplazamiento $(x-a,y-b)$ se convierte en $(a-x,b-y)$, y, por tanto, el punto pasa a $(2a-x,2b-y)$. Con $C(1,1)$, el punto $(3,2)$ se transforma en $(2-3,2-2)=(-1,0)$.

La homotecia de centro en el origen y razón $k>0$ transforma $(x,y)$ en $(kx,ky)$. Conserva ángulos, multiplica distancias por $k$ y áreas por $k^2$, y, por tanto, es una isometría solo para $k=1$. Un círculo de radio $r$ se convierte en un círculo de radio $kr$: con $k=3$ el que tiene centro $(1,0)$ y radio $2$ se convierte en el que tiene centro $(3,0)$ y radio $6$. En una isometría el radio permanece igual.
:::

:::esempio{titolo="Orden de las transformaciones"}
La traslación por el vector $(3,0)$ y la reflexión en el eje $y$ se aplican al punto $P(2,1)$. Si la traslación se realiza primero, $P$ pasa a $Q(5,1)$ y la reflexión envía entonces $Q$ a $R(-5,1)$. En la figura, la flecha de $P$ a $Q$ es la traslación y la flecha de $Q$ a $R$ es la reflexión; $Q$ y $R$ están a la misma distancia del eje $y$.

Si se aplica primero la reflexión, $P$ pasa a $(-2,1)$ y la traslación lo lleva a $(-2+3,1)=(1,1)$. El punto final es $(-5,1)$ en el primer caso y $(1,1)$ en el segundo, y, por tanto, el resultado depende del orden de las dos transformaciones.

::struttura{punti="2,1,P;5,1,Q;-5,1,R" frecce="0,0,6,0,x;0,0,0,3,y;2,1,5,1;5,1,-5,1" riferimento=0 titolo="P se traslada a Q y a continuación Q se refleja en R."}
:::

:::definizione{#regioni titolo="Condiciones simultáneas en el plano"}
Una recta divide el plano en dos **semiplanos**. Una inecuación lineal en $x$ e $y$ es una condición escrita con $<$, $>$, $\le$ o $\ge$ que cumplen los puntos de uno de los dos semiplanos. Con $\le$ («menor o igual que») y $\ge$, los puntos de la recta pertenecen a la región. Con $<$ y $>$ quedan excluidos. La condición $x\ge2$ describe la recta vertical $x=2$ y los puntos situados a su derecha. La condición $y<3$ describe los puntos situados por debajo de la recta horizontal $y=3$, sin incluirla.

Un sistema exige que las condiciones se cumplan simultáneamente. Por tanto, describe la intersección de las regiones, es decir, su parte común. Para determinar si un punto pertenece a la región del sistema
$$
\begin{cases}
x\ge2\\
y<3
\end{cases}
$$
se sustituyen sus coordenadas en ambas condiciones.

- El punto $(4,1)$ pertenece a la región, porque $4\ge2$ y $1<3$.
- El punto $(4,3)$ está fuera de la región, porque $3<3$ es falso.

Una ecuación añadida al sistema restringe la región a los puntos de la curva correspondiente. Con $y=1$ solo quedan los puntos de la recta $y=1$ que cumplen $x\ge2$.
:::
