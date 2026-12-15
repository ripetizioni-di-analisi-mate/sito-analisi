---
titolo: "Pitágoras y los teoremas de Euclides"
sommario: "El teorema de Pitágoras y su recíproco, diagonales, proyecciones de los catetos, teoremas de Euclides y aplicaciones al cálculo de distancias."
---

## Catetos e hipotenusa

:::definizione{#triangolo titolo="Partir del ángulo recto"}

Un **triángulo rectángulo** es un triángulo con un ángulo de $90^\circ$, es decir, un **ángulo recto**. En los dibujos, el ángulo recto se marca con un pequeño cuadrado. Los dos lados que forman el ángulo recto son los **catetos**. El lado opuesto al ángulo recto es la **hipotenusa**. Si el ángulo recto está en $A$, en este capítulo se escribe $a=AB$ y $b=AC$ para los catetos y $c=BC$ para la hipotenusa. Por tanto, $c$ indica siempre el lado que no tiene a $A$ como extremo. En el dibujo, la hipotenusa puede ser oblicua, horizontal o vertical, según la orientación del triángulo.

Hay tres formas de reconocer un ángulo recto.

- El enunciado del problema lo indica expresamente.
- Se sabe que las dos rectas son **perpendiculares**, es decir, que se cortan formando ángulos rectos.
- Se deduce de las medidas de los tres lados mediante el recíproco del teorema de Pitágoras.

Las relaciones entre los lados que se estudian en este capítulo solo son válidas en los triángulos rectángulos. Por eso, el primer paso en cada problema es localizar el ángulo recto.

::grafico{assi=0 uguale=1 xmin=-0.85 xmax=5.65 ymin=-0.82 ymax=4.61 poligoni="0,0 5,0 0,3.75" linee="0.28,0 0.28,0.28 0,0.28" punti="0,0;5,0;0,3.75" etichette="-0.23,-0.38,A;5.19,-0.37,B;-0.2,4.13,C;2.5,-0.39,a;-0.42,1.85,b;2.67,2.25,c" titolo="La marca en $A$ permite identificar los catetos y el lado opuesto $BC$"}

:::

## El teorema de Pitágoras

::::teorema{#pitagora titolo="Una relación entre cuadrados"}

Si un triángulo es rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.

$$
c^2=a^2+b^2.
$$

El **cuadrado** de una longitud es esa longitud multiplicada por sí misma ($c^2=c\cdot c$) y equivale al área del cuadrado de ese lado. Como $a^2$ y $b^2$ son positivos, $c^2$ es mayor que $a^2$ y que $b^2$. Por tanto, la hipotenusa es el lado más largo del triángulo rectángulo.

:::dimostrazione

Se construye un cuadrado de lado $a+b$ y en cada una de sus cuatro esquinas se coloca una copia del triángulo, de manera que cada lado del cuadrado grande quede dividido en un tramo de longitud $a$ y otro de longitud $b$. En el centro queda un cuadrilátero y cada uno de sus lados es una hipotenusa de longitud $c$.

Los ángulos de un triángulo suman $180^\circ$, por lo que los dos ángulos agudos de un triángulo rectángulo suman $180^\circ-90^\circ=90^\circ$. En cada vértice del cuadrilátero central, sobre un lado del cuadrado grande, se forma un ángulo llano de $180^\circ$ compuesto por un ángulo agudo de un triángulo, el otro ángulo agudo del triángulo contiguo y el ángulo del cuadrilátero. Por tanto, el ángulo del cuadrilátero mide $180^\circ-90^\circ=90^\circ$. El cuadrilátero central tiene cuatro lados de longitud $c$ y cuatro ángulos rectos, así que es un cuadrado de lado $c$ y su área es $c^2$.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=7.62 ymin=-0.66 ymax=7.67 poligoni="0,0 4,0 0,3;4,0 7,0 7,4;7,4 7,7 3,7;3,7 0,7 0,3" linee="4,0 7,4 3,7 0,3 4,0" etichette="2,-0.39,a;5.5,-0.39,b;4.95,2.15,c" titolo="El cuadrado central queda al retirar los cuatro triángulos"}

El área del cuadrado central es el área del cuadrado grande, $(a+b)^2$, menos el área de los cuatro triángulos coloreados. Cada triángulo tiene los catetos como base y altura, de modo que su área es $\dfrac{ab}{2}$. Al desarrollar el cuadrado de un binomio, $(a+b)^2=a^2+2ab+b^2$, se obtiene

$$
\begin{aligned}
c^2&=(a+b)^2-4\cdot\dfrac{ab}{2}\\[6pt]
&=a^2+2ab+b^2-2ab\\[6pt]
&=a^2+b^2 .
\end{aligned}
$$

:::

::::

:::esempio{titolo="Cómo hallar el lado que falta"}

Con catetos de $6$ cm y $8$ cm, la incógnita es la hipotenusa, así que se suman los cuadrados y se extrae la raíz cuadrada.

$$
c=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10\,\mathrm{cm}.
$$

La longitud de $10$ cm supera la de ambos catetos. Si, en cambio, los datos son $c=13$ cm y $a=5$ cm, la incógnita es un cateto. Se resta $a^2$ de ambos miembros (las dos partes de la igualdad) de $c^2=a^2+b^2$ y se obtiene $b^2=c^2-a^2$.

$$
b=\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12\,\mathrm{cm}.
$$

El número que aparece bajo el signo de la raíz se llama **radicando**. En este segundo cálculo, el radicando debe ser positivo porque el cateto que se busca tiene longitud positiva. Así ocurre porque la hipotenusa es más larga que el cateto conocido.

Los números que aparecen bajo la raíz son medidas al cuadrado. Si los dos lados conocidos se expresan en centímetros, el radicando se expresa en centímetros cuadrados ($\mathrm{cm}^2$) y el resultado en centímetros. Se suman o se restan los cuadrados y después se toma la raíz positiva. La suma directa de los lados, $6+8=14$ cm, es la longitud del recorrido a lo largo de los dos catetos y supera la longitud de la hipotenusa, que mide $10$ cm.

:::

## El teorema recíproco

::::teorema{#inverso titolo="De las tres longitudes al ángulo recto"}

El teorema de Pitágoras parte del ángulo recto y establece una relación entre los lados. El **teorema recíproco** procede en sentido inverso y deduce la existencia del ángulo recto a partir de las medidas de los lados.

Si las tres longitudes positivas $a,b,c$ forman un triángulo y se cumple $c^2=a^2+b^2$, ese triángulo es rectángulo y su ángulo recto es el opuesto al lado $c$.

:::dimostrazione

Se construye un segundo triángulo con dos lados de longitudes $a$ y $b$ situados sobre dos semirrectas perpendiculares, de modo que formen un ángulo recto. Este triángulo es rectángulo y, por el teorema de Pitágoras, su tercer lado mide $\sqrt{a^2+b^2}$. Por hipótesis, $a^2+b^2=c^2$, de modo que el tercer lado mide $c$. Los dos triángulos tienen entonces sus tres lados respectivamente iguales. Por el **criterio LLL** (lado-lado-lado), dos triángulos con sus tres lados respectivamente iguales son congruentes, es decir, se pueden superponer y tienen los mismos ángulos. Por tanto, también en el triángulo dado es recto el ángulo opuesto a $c$.

:::

En la figura, los catetos del triángulo construido miden $5$ y $12$. El tercer lado mide $\sqrt{25+144}=\sqrt{169}=13$. Por tanto, las tres longitudes $5$, $12$ y $13$ forman un triángulo rectángulo.

::grafico{assi=0 uguale=1 xmin=-1.05 xmax=13.03 ymin=-0.82 ymax=6.25 linee="0,0 12,0 0,5 0,0;0,0.37 0.37,0.37 0.37,0" punti="0,0;12,0;0,5" etichette="6,-0.44,12;-0.48,2.49,5;6.02,2.85,13" titolo="La construcción con catetos $5$ y $12$ reproduce la terna dada"}

::::

:::attenzione{titolo="Comprobar la terna antes de decidir"}

Tres longitudes solo pueden formar un triángulo si la mayor es menor que la suma de las otras dos. Esta condición se llama **desigualdad triangular**.

Para $4,5,6$, el lado mayor cumple $6<4+5=9$, así que existe un triángulo. Al calcular los cuadrados se obtiene $4^2+5^2=16+25=41$ y $6^2=36$. Como $41\ne36$, el ángulo opuesto a $6$ no es recto. Para $2,3,5$ se tiene $2+3=5$, por lo que no se cumple la desigualdad triangular. Los tres puntos estarían alineados y, por tanto, el triángulo no existe. Comprobar si existe el triángulo y comprobar si tiene un ángulo recto son, pues, dos cuestiones distintas.

Cuando tres longitudes positivas cumplen $c^2=a^2+b^2$, la desigualdad triangular se cumple automáticamente. En efecto,

$$
(a+b)^2=a^2+2ab+b^2=c^2+2ab>c^2,
$$

y, de dos longitudes positivas, es mayor la que tiene mayor cuadrado, de modo que $a+b>c$. Por tanto, para decidir si tres longitudes positivas forman un triángulo rectángulo basta con comparar el cuadrado de la longitud mayor con la suma de los cuadrados de las otras dos. Se elige la mayor porque la hipotenusa es el lado más largo.

:::

:::osservazione{titolo="Ternas pitagóricas y cambios de escala"}

Una **terna pitagórica** está formada por tres números enteros positivos que cumplen la igualdad del teorema, como $3,4,5$. En efecto, $9+16=25$. A partir de $3,4,5$ se obtiene $9,12,15$ multiplicando cada lado por $3$. Cada cuadrado se multiplica por $3^2=9$ y, en efecto, $81+144=225=15^2$. Los dos miembros de la igualdad siguen siendo iguales, por lo que el ángulo recto se conserva. En cambio, la diagonal de un cuadrado de lado $1$ mide $\sqrt{1^2+1^2}=\sqrt2$, que no es un número entero. Es la hipotenusa de un triángulo rectángulo, pero las tres longitudes $1,1,\sqrt2$ no forman una terna de enteros.

:::

## Cuadrados y triángulos equiláteros

::::teorema{#notevoli titolo="Diagonal, altura y ángulos notables"}

En un cuadrado de lado $l$, la diagonal mide $l\sqrt2$. En un triángulo **equilátero** (tres lados iguales y tres ángulos de $60^\circ$) con el mismo lado, la altura mide $\dfrac{\sqrt3}{2}l$ y el área es $\dfrac{\sqrt3}{4}l^2$.

La **altura** de un triángulo es el segmento perpendicular trazado desde un vértice hasta la recta que contiene el lado opuesto. Estas fórmulas permiten hallar directamente la diagonal, la altura y el área sin volver a aplicar el teorema de Pitágoras cada vez. Para $l=4$ cm, la diagonal del cuadrado mide $4\sqrt2$ cm y la altura del triángulo equilátero mide $2\sqrt3$ cm.

:::dimostrazione

La diagonal $d$ del cuadrado lo divide en dos triángulos rectángulos cuyos catetos miden $l$ cada uno. Por el teorema de Pitágoras,

$$
d^2=l^2+l^2=2l^2,\qquad d=\sqrt{2l^2}=l\sqrt2 .
$$

En el triángulo equilátero $ABC$ se traza la altura $AH$. Todo triángulo equilátero es también isósceles y, en un triángulo isósceles, la altura correspondiente a la base es también **mediana** (llega al punto medio del lado opuesto) y **bisectriz** (divide el ángulo del vértice en dos ángulos iguales). Por tanto, $HC=\dfrac l2$ y el triángulo $AHC$ es rectángulo en $H$, con hipotenusa $AC=l$. Por el teorema de Pitágoras,

$$
h^2=l^2-\left(\dfrac l2\right)^2=l^2-\dfrac{l^2}{4}=\dfrac{3l^2}{4},\qquad h=\dfrac{\sqrt3}{2}l .
$$

El área es el producto de la base por la altura dividido entre dos.

$$
\mathcal A=\dfrac12\cdot l\cdot\dfrac{\sqrt3}{2}l=\dfrac{\sqrt3}{4}l^2 .
$$

:::

::grafico{assi=0 uguale=1 xmin=-0.75 xmax=4.83 ymin=-0.78 ymax=4.75 linee="0,0 4,0 4,4 0,4 0,0;0,0 4,4;0,0.24 0.24,0.24 0.24,0" etichette="2,-0.41,l;-0.37,2,l;2.34,1.7,d" titolo="La diagonal $d$ es la hipotenusa de un triángulo con dos catetos iguales"}

::grafico{assi=0 uguale=1 xmin=-0.82 xmax=6.79 ymin=-0.85 ymax=6.03 linee="0,0 6,0 3,5.196152 0,0;3,5.196152 3,0;3,0.27 3.27,0.27 3.27,0" punti="0,0;6,0;3,5.196152;3,0" etichette="-0.17,-0.35,B;6.16,-0.35,C;3,5.63,A;3,-0.4,H;1.5,-0.38,l/2;4.5,-0.38,l/2;3.33,2.45,h" titolo="Un lado del triángulo equilátero es la hipotenusa del triángulo $AHC$"}

::::

:::esempio{titolo="Usar la diagonal o un ángulo de treinta grados"}

Si la diagonal de un cuadrado mide $10$ cm, se despeja el lado en $l\sqrt2=10$. Al multiplicar el numerador y el denominador por $\sqrt2$ se elimina la raíz del denominador.

$$
l=\dfrac{10}{\sqrt2}=\dfrac{10\sqrt2}{2}=5\sqrt2\,\mathrm{cm},\qquad \mathcal A=l^2=25\cdot2=50\,\mathrm{cm}^2 .
$$

El valor $100$ cm$^2$ es el cuadrado de la diagonal, es decir, el doble del área.

La altura del triángulo equilátero también es bisectriz, de modo que divide el ángulo del vértice, de $60^\circ$, en dos ángulos de $30^\circ$. Por tanto, los ángulos del triángulo rectángulo $AHC$ miden $90^\circ$, $60^\circ$ y $30^\circ$. El lado opuesto al ángulo de $30^\circ$ es $HC=\dfrac l2$, la mitad de la hipotenusa $AC=l$. El cateto $AH$, opuesto al ángulo de $60^\circ$, es la altura del triángulo equilátero y mide $\dfrac{\sqrt3}{2}$ de la longitud de la hipotenusa.

Estas relaciones se cumplen en cualquier triángulo rectángulo con un ángulo de $30^\circ$. Un triángulo así tiene los mismos ángulos que $AHC$, por lo que es semejante a $AHC$ según el **criterio de semejanza ángulo-ángulo**. Dos triángulos con dos ángulos respectivamente iguales tienen la misma forma y sus lados son proporcionales. Por ejemplo, con una hipotenusa de $10$ cm, el cateto opuesto a $30^\circ$ mide $5$ cm y el opuesto a $60^\circ$ mide $5\sqrt3$ cm.

:::

## Proyecciones sobre la hipotenusa

:::definizione{#proiezioni titolo="Proyectar los extremos del cateto"}

La **proyección** de un punto sobre una recta es el **pie** de la perpendicular trazada desde el punto a la recta, es decir, el punto en el que la perpendicular corta a la recta. La proyección de un segmento es el segmento cuyos extremos son las proyecciones de sus dos extremos.

En el triángulo $ABC$, rectángulo en $A$, la **altura correspondiente a la hipotenusa** es el segmento $AH$, perpendicular a la recta $BC$, y $H$ es su pie. El pie $H$ está en el interior del segmento $BC$. El pie no puede coincidir con un extremo, pues entonces el triángulo tendría dos ángulos rectos. Si $H$ estuviera en la prolongación más allá de $B$, el triángulo $AHB$ sería rectángulo en $H$ y su ángulo en $B$ sería agudo. El ángulo $\widehat{ABC}$, que junto con él forma un ángulo llano, sería entonces obtuso y el triángulo $ABC$ tendría un ángulo recto y otro obtuso cuya suma sería mayor que $180^\circ$, lo cual es imposible. Lo mismo ocurre más allá de $C$.

Al proyectar el cateto $AB$ sobre la recta $BC$, el extremo $B$ ya está en la recta y permanece fijo, mientras que $A$ se proyecta en $H$. Por tanto, la proyección del cateto $AB$ es $BH$, de longitud $p$. Del mismo modo, la proyección de $AC$ es $HC$, de longitud $q$. La altura se denota por $h=AH$. Las dos proyecciones tienen longitud positiva y, como $H$ está en el interior de $BC$, se cumple $p+q=c$.

::grafico{assi=0 uguale=1 xmin=-1.25 xmax=26.35 ymin=-1.35 ymax=13.84 linee="0,0 25,0 9,12 0,0;9,12 9,0;9,0.6 9.6,0.6 9.6,0" punti="0,0;25,0;9,12;9,0" etichette="-0.39,-0.65,B;25.37,-0.66,C;9,12.84,A;9,-0.72,H;4.5,-0.65,p;17,-0.65,q;9.99,5.64,h" titolo="$BH$ tiene el mismo extremo $B$ que el cateto $AB$"}

La altura $AH$ divide $ABC$ en dos triángulos más pequeños, $HBA$ y $HAC$. Dos triángulos son **semejantes** (símbolo $\sim$) cuando sus ángulos son respectivamente iguales. En ese caso, los lados opuestos a ángulos iguales son proporcionales. Los ángulos permiten identificar las correspondencias.

- El triángulo completo tiene el ángulo recto en $A$ y los dos más pequeños lo tienen en $H$.
- El ángulo en $B$ es común a $ABC$ y $HBA$.
- El ángulo en $C$ es común a $ABC$ y $HAC$.

Por tanto, los tres triángulos, tomados de dos en dos, tienen dos ángulos iguales, y el tercer ángulo también es igual porque la suma siempre es $180^\circ$. De ahí se deducen las semejanzas

$$
ABC\sim HBA\sim HAC,
$$

escritas de modo que los vértices correspondientes ocupen la misma posición. En $ABC\sim HBA$, el vértice $A$ corresponde a $H$, $B$ a $B$ y $C$ a $A$.

:::

## El primer teorema de Euclides

::::teorema{#euclide-primo titolo="Cateto, hipotenusa y proyección correspondiente"}

En un triángulo rectángulo, el cuadrado de cada cateto es el producto de la hipotenusa por la proyección de ese cateto sobre la hipotenusa.

$$
a^2=cp,\qquad b^2=cq.
$$

Por ejemplo, con hipotenusa $c=25$ y proyección $p=9$, el cateto $a$ mide $\sqrt{25\cdot9}=15$.

:::dimostrazione

En la semejanza $ABC\sim HBA$, los lados correspondientes guardan la misma proporción. Se comparan las hipotenusas $BC$ y $AB$ y después los catetos adyacentes al ángulo en $B$, que son $AB$ y $BH$. Se obtiene la proporción

$$
\dfrac{BC}{AB}=\dfrac{AB}{BH}.
$$

Al multiplicar en cruz, es decir, al multiplicar ambos miembros por $AB\cdot BH$, se obtiene $AB^2=BC\cdot BH$, es decir, $a^2=cp$. Del mismo modo, de la semejanza $ABC\sim HAC$ se deduce $\dfrac{BC}{AC}=\dfrac{AC}{HC}$, por lo que $AC^2=BC\cdot HC$, es decir, $b^2=cq$. Cada cateto se asocia a su propia proyección. A $AB$ le corresponde $BH$, con la que comparte el extremo $B$, y a $AC$ le corresponde $HC$, con la que comparte el extremo $C$.

:::

::::

:::esempio{titolo="Despejar una proyección"}

Con $c=17$ cm y $a=8$ cm, se divide el cuadrado de $8$ entre $17$ y se obtiene la proyección de $a$. La otra proyección es la parte restante de la hipotenusa.

$$
\begin{aligned}
p&=\dfrac{a^2}{c}=\dfrac{64}{17}\,\mathrm{cm},\\[6pt]
q&=17-\dfrac{64}{17}=\dfrac{289-64}{17}=\dfrac{225}{17}\,\mathrm{cm}.
\end{aligned}
$$

Al aplicar de nuevo el teorema al otro cateto se obtiene $b=\sqrt{cq}=\sqrt{17\cdot\dfrac{225}{17}}=\sqrt{225}=15$ cm. Las dos proyecciones son menores que $c$ y la igualdad $8^2+15^2=64+225=289=17^2$ permite comprobar las medidas de los catetos mediante el teorema de Pitágoras.

En la fórmula $p=\dfrac{a^2}{c}$ se dividen centímetros cuadrados entre centímetros. Por tanto, el resultado se expresa en centímetros, como corresponde a un segmento de la hipotenusa.

:::

:::osservazione{titolo="Comparar catetos y proyecciones"}

Al dividir el primer miembro de $a^2=cp$ entre el primer miembro de $b^2=cq$ y el segundo entre el segundo, se simplifica el factor $c$ y se obtiene

$$
\dfrac{a^2}{b^2}=\dfrac pq .
$$

Las longitudes son positivas, por lo que la razón entre los catetos es la raíz cuadrada de la razón entre las proyecciones. Si $p:q=4:9$, se tiene $\dfrac ab=\sqrt{\dfrac49}=\dfrac23$, es decir, $a:b=2:3$. Por tanto, al cateto más largo le corresponde la proyección más larga.

En cambio, al sumar las dos fórmulas se obtiene otra comprobación.

$$
a^2+b^2=cp+cq=c(p+q)=c\cdot c=c^2,
$$

que es precisamente la igualdad del teorema de Pitágoras. La suma por sí sola no indica qué proyección corresponde a cada cateto. Para asociarlos se observan los extremos $B$ y $C$ en la figura.

:::

## El segundo teorema de Euclides

::::teorema{#euclide-secondo titolo="Altura y producto de las proyecciones"}

En un triángulo rectángulo, el cuadrado de la altura correspondiente a la hipotenusa es el producto de las dos proyecciones.

$$
h^2=pq.
$$

Por ejemplo, con proyecciones $p=9$ y $q=16$, la altura mide $\sqrt{9\cdot16}=\sqrt{144}=12$.

:::dimostrazione

En la semejanza $HBA\sim HAC$, el vértice $H$ corresponde a $H$, $B$ a $A$ y $A$ a $C$. Por tanto, el lado $BH$ del primer triángulo corresponde al lado $AH$ del segundo, mientras que el lado $AH$ del primero corresponde a $HC$ del segundo. Al tomar las razones en el mismo orden se obtiene la proporción

$$
\dfrac{BH}{AH}=\dfrac{AH}{HC}.
$$

En una proporción, el producto de los medios (los dos términos interiores, aquí $AH$ y $AH$) es igual al producto de los extremos (los dos términos exteriores, $BH$ y $HC$). Por tanto, $AH^2=BH\cdot HC$, es decir, $h^2=pq$. La altura aparece dos veces como término medio de la proporción porque es un lado común a los dos triángulos y desempeña un papel distinto en cada uno. Por eso se dice que la altura es la **media proporcional** entre las dos proyecciones.

:::

::::

:::esempio{titolo="Hallar y comprobar las proyecciones"}

Con $h=6$ cm y $p=4$ cm, el segundo teorema da $q=\dfrac{h^2}{p}=\dfrac{36}{4}=9$ cm. La hipotenusa mide $c=p+q=4+9=13$ cm. Como $p=BH$, el punto $H$ está en la hipotenusa a $4$ cm de $B$. Al intercambiar los nombres de las proyecciones, se intercambian los catetos correspondientes y se mantienen los valores de $h$ y $c$.

Si solo se conoce $c$, los valores posibles de la altura se hallan escribiendo $q=c-p$, de modo que $h^2=p(c-p)=cp-p^2$. Se **completa el cuadrado**. Como $\left(p-\dfrac c2\right)^2=p^2-cp+\dfrac{c^2}{4}$, se tiene $cp-p^2=\dfrac{c^2}{4}-\left(p-\dfrac c2\right)^2$. Por tanto,

$$
h^2=p(c-p)=\left(\dfrac c2\right)^2-\left(p-\dfrac c2\right)^2.
$$

Un cuadrado nunca es negativo, por lo que $h^2\le\left(\dfrac c2\right)^2$ y $h\le\dfrac c2$. La igualdad se cumple cuando $p=\dfrac c2$, es decir, cuando las proyecciones son iguales. Por el primer teorema, en ese caso $a^2=cp=cq=b^2$ y los catetos también son iguales. Para $c=10$ cm, el máximo es $h=5$ cm. La gráfica muestra $h^2=p(10-p)$ para valores de $p$ entre $0$ y $10$, y su punto más alto es $(5;25)$. Los valores de los extremos de la gráfica darían una proyección nula y no representan triángulos con dos catetos de longitud positiva. Por eso se marcan con un círculo vacío.

::grafico{xmin=-0.8 xmax=10.9 ymin=-3.7 ymax=28.3 curve="t,t*(10-t),0,10" nomi="p,y" legenda="y=h^2=p(10-p)" punti="0,0,vuoto;5,25,pieno;10,0,vuoto" segmenti="5,0,5,25" titolo="Con $c=10$, el cuadrado de la altura es máximo para $p=q=5$"}

:::

::::teorema{#euclide-inverso titolo="Un criterio para reconocer el ángulo recto"}

También se cumple el recíproco del segundo teorema. En un triángulo $ABC$ cualquiera se traza la altura $AH$ correspondiente a $BC$, aun sin conocer la medida del ángulo en $A$. Si $H$ está en el interior de $BC$ y se cumple $AH^2=BH\cdot HC$, entonces el triángulo es rectángulo en $A$.

:::dimostrazione

Se definen $p=BH$, $q=HC$ y $h=AH$. Los triángulos $ABH$ y $AHC$ son rectángulos en $H$, por lo que, según el teorema de Pitágoras, $AB^2=p^2+h^2$ y $AC^2=q^2+h^2$. Al sumar y usar la hipótesis $h^2=pq$, se obtiene

$$
AB^2+AC^2=p^2+q^2+2h^2=p^2+q^2+2pq=(p+q)^2 .
$$

Como $H$ está en el interior de $BC$, se tiene $p+q=BC$ y, por tanto, $AB^2+AC^2=BC^2$. Por el recíproco del teorema de Pitágoras, el ángulo opuesto a $BC$, es decir, el ángulo en $A$, es recto.

:::

::::

:::esempio{titolo="Partir de la altura y de la hipotenusa"}

Si $c=20$ cm y $h=8$ cm, la altura es menor que el límite de $\dfrac c2=10$ cm. De la expresión obtenida al completar el cuadrado se deduce

$$
\begin{aligned}
64&=100-(p-10)^2,\\[6pt]
(p-10)^2&=100-64=36,\\[6pt]
p-10&=6\quad\text{o}\quad p-10=-6 .
\end{aligned}
$$

Por tanto, $p$ mide $16$ cm o $4$ cm y $q$ tiene la otra longitud. Se comprueban a la vez $4+16=20$ y $4\cdot16=64=8^2$. Después se sitúa $A$ sobre la perpendicular a $BC$ en $H$, a una distancia $h$ de $H$. El criterio que se acaba de demostrar garantiza que el ángulo en $A$ es recto.

Para saber cuál de los dos segmentos es $BH$ hace falta un dato sobre los catetos. Por ejemplo, si $AB<AC$, la proyección de $AB$ es la más corta, por lo que $p<q$ y $p=4$ cm. Si en cambio se diese el dato $h=11$ cm, se obtendría $(p-10)^2=100-121=-21$. Ningún cuadrado es negativo, así que con esos datos el triángulo no existe.

:::

## Área y cálculo de medidas a partir de ella

:::osservazione{#problemi titolo="Dos formas de elegir la base"}

El área de un triángulo es el producto de la base por la altura dividido entre dos. Como base se puede elegir cualquier lado, con la altura correspondiente a ese lado. En un triángulo rectángulo se distinguen dos casos según el tipo de lado elegido.

- Si la base es un cateto, la altura es el otro cateto.
- Si la base es la hipotenusa, la altura es $AH$.

Por tanto, la misma área $\mathcal A$ se puede expresar de dos maneras. Al igualar las dos expresiones, multiplicar por $2$ y dividir entre $c$, se obtiene la altura correspondiente a la hipotenusa.

$$
\mathcal A=\dfrac{ab}{2}=\dfrac{ch}{2},\qquad h=\dfrac{ab}{c}.
$$

Para catetos de $9$ cm y $12$ cm, la hipotenusa mide $c=\sqrt{81+144}=\sqrt{225}=15$ cm y el área es $\dfrac{9\cdot12}{2}=54$ cm$^2$. Al dividir el doble del área entre $c$ se obtiene $h=\dfrac{108}{15}=7{,}2$ cm. Esta medida es menor que la mitad de la hipotenusa, $7{,}5$ cm, que es el límite obtenido mediante el segundo teorema.

:::

:::esempio{titolo="Del área a una altura posible"}

Si un triángulo rectángulo tiene un área de $42$ cm$^2$ y una hipotenusa de $14$ cm, se puede hallar la altura correspondiente a la hipotenusa aun sin conocer los catetos.

$$
h=\dfrac{2\mathcal A}{c}=\dfrac{2\cdot42}{14}=6\,\mathrm{cm}.
$$

La comprobación $6\le\dfrac{14}{2}=7$ confirma que la altura respeta el límite.

Al sustituir $h\le\dfrac c2$ en la fórmula del área se obtiene $\mathcal A=\dfrac{ch}{2}\le\dfrac{c}{2}\cdot\dfrac c2=\dfrac{c^2}{4}$. Con una hipotenusa de $14$ cm, el área máxima es, por tanto, $\dfrac{196}{4}=49$ cm$^2$ y se alcanza cuando los catetos son iguales. Un área de $50$ cm$^2$ sería incompatible con la hipotenusa de $14$ cm. La ecuación $ch=2\mathcal A$ daría de todos modos un valor, $h=\dfrac{100}{14}=\dfrac{50}{7}$ cm, pero este supera los $7$ cm y no corresponde a ningún triángulo rectángulo.

:::

:::esempio{titolo="Una altura en un triángulo isósceles"}

Un triángulo **isósceles** tiene dos lados iguales, llamados lados oblicuos. El tercer lado es la base. En un triángulo isósceles, la altura correspondiente a la base también es mediana, por lo que corta a la base en su punto medio.

Si un triángulo isósceles tiene dos lados iguales de $13$ cm y una base de $10$ cm, la altura correspondiente a la base lo divide en dos triángulos rectángulos congruentes. En cada uno, la mitad de la base mide $\dfrac{10}{2}=5$ cm y es un cateto, mientras que el lado de $13$ cm es la hipotenusa. Por tanto,

$$
h=\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12\,\mathrm{cm},\qquad \mathcal A=\dfrac{10\cdot12}{2}=60\,\mathrm{cm}^2 .
$$

El ángulo recto que se usa en el teorema de Pitágoras está en $H$, pie de la altura, y se obtiene por construcción, ya que la altura es perpendicular a la base.

::grafico{assi=0 uguale=1 xmin=-0.94 xmax=10.91 ymin=-0.9 ymax=13.05 linee="0,0 10,0 5,12 0,0;5,12 5,0;5,0.32 5.32,0.32 5.32,0" punti="0,0;10,0;5,12;5,0" etichette="2.5,-0.44,5;7.5,-0.44,5;1.83,6.26,13;8.24,6.22,13;5.36,5.72,h" titolo="La mediana correspondiente a la base forma dos triángulos rectángulos congruentes"}

:::

## Distancias en el plano

:::esempio{#distanze titolo="Dos desplazamientos perpendiculares"}

En un plano se va de $P$ a $Q$ recorriendo $0{,}3$ km hacia el este y después de $Q$ a $R$ recorriendo $400$ m hacia el norte. En el plano, las direcciones este y norte son perpendiculares, por lo que en $Q$ hay un ángulo recto. Se convierten $0{,}3$ km en $0{,}3\cdot1000=300$ m para expresar las dos medidas en la misma unidad. El recorrido a lo largo de los dos tramos mide $300+400=700$ m. El segmento directo $PR$ es la hipotenusa del triángulo $PQR$.

$$
PR=\sqrt{300^2+400^2}=\sqrt{90\,000+160\,000}=\sqrt{250\,000}=500\,\mathrm{m}.
$$

::grafico{assi=0 uguale=1 xmin=-0.73 xmax=4.02 ymin=-0.77 ymax=4.79 linee="0,0 3,0 3,4;2.76,0 2.76,0.24 3,0.24" segmenti="0,0,3,4" punti="0,0;3,0;3,4" etichette="-0.18,-0.38,P;3.18,-0.38,Q;3.19,4.35,R;1.47,-0.38,300 m;3.56,2,400 m" titolo="La línea discontinua representa la distancia en línea recta"}

La distancia en línea recta es mayor que la longitud de cada tramo, pero menor que la del recorrido que pasa por $Q$. Si cambiase la dirección del segundo desplazamiento, las dos longitudes por sí solas no bastarían para aplicar el teorema de Pitágoras, ya que son las direcciones las que determinan el ángulo recto. El mismo cálculo da la **diagonal de un rectángulo**. Dos lados consecutivos de un rectángulo son perpendiculares, por lo que un rectángulo de lados $300$ m y $400$ m tiene una diagonal de $500$ m.

:::

:::esempio{titolo="Usar las diferencias entre coordenadas"}

En el plano cartesiano, un punto se representa mediante sus **coordenadas** $(x,y)$. La **abscisa** $x$ indica la posición horizontal y la **ordenada** $y$, la vertical. Los puntos $P=(2,-3)$ y $R=(8,5)$ se unen mediante un tramo horizontal de $P$ a $Q=(8,-3)$ y un tramo vertical de $Q$ a $R$. Las longitudes de los dos tramos son las diferencias de las coordenadas tomadas en **valor absoluto**, es decir, sin signo ($|-6|=6$).

$$
\left|8-2\right|=6,\qquad \left|5-(-3)\right|=8 .
$$

Las direcciones de los ejes son perpendiculares, por lo que el triángulo $PQR$ es rectángulo en $Q$ y la distancia es

$$
PR=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10 .
$$

Las diferencias de coordenadas suelen escribirse $\Delta x$ y $\Delta y$ (se leen «delta equis» y «delta i griega»). Aquí $\Delta x=8-2=6$ y $\Delta y=5-(-3)=8$. Al invertir el orden de los puntos, las diferencias cambian de signo y sus cuadrados siguen siendo iguales. Por ejemplo, $(2-8)^2=(-6)^2=36$.

Cuando una coordenada coincide, uno de los tramos tiene longitud cero. En ese caso, los dos puntos están en la misma horizontal o vertical y la distancia es el valor absoluto de la otra diferencia.

::grafico{xmin=-0.6 xmax=9 ymin=-4.1 ymax=6.2 punti="2,-3,pieno,P;8,5,pieno,R;8,-3,pieno,Q" segmenti="2,-3,8,-3;8,-3,8,5" linee="2,-3 8,5" titolo="Las longitudes de los catetos son los valores absolutos de las diferencias horizontal y vertical"}

:::
