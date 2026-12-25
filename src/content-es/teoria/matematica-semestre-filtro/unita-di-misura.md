---
titolo: "Unidades de medida y conversiones"
sommario: "Lectura de unidades, conversión de medidas con unidades simples y compuestas y comprobación de fórmulas físicas."
---

## Magnitudes, medidas y unidades

:::definizione{#grandezze titolo="Magnitud física, valor numérico y unidad"}
Una **cantidad física** es una propiedad que puede ser expresada por una medición, como la longitud de un tubo de ensayo o la masa de una muestra. Una **unidad** es la referencia con la que se compara esa propiedad. En la expresión $\ell=2\,\mathrm{m}$, $\ell$ indica la longitud, $2$ es el valor numérico, y $\mathrm{m}$ es el símbolo para el medidor. La misma longitud se puede escribir como $200\,\mathrm{cm}$. Un centímetro es una centésima de metro, y, por tanto, se necesitan cien veces más centímetros para representar la misma longitud.

El **Sistema Internacional de Unidades** (SI) establece normas comunes. En los ejercicios de este capítulo usamos el medidor para la longitud, el kilogramo para la masa, el segundo para el tiempo y el mol para la cantidad de sustancia. Otras unidades se derivan de estos. El metro por segundo expresa una longitud dividida por un tiempo. El metro cúbico expresa el producto de tres longitudes.
:::

:::esempio{titolo="Adición de longitudes medidas en diferentes unidades"}
Dos secciones consecutivas de un tubo miden $1{,}8\,\mathrm{m}$ y $45\,\mathrm{cm}$. Hallar la longitud total en metros. Dado que un centímetro es una centésima de metro, la segunda sección mide $0{,}45\,\mathrm{m}$.
$$
\begin{aligned}
45\,\mathrm{cm}&=45\cdot10^{-2}\,\mathrm{m}\\[6pt]
&=0{,}45\,\mathrm{m}\\[6pt]
\ell_{\mathrm{tot}}&=1{,}8\,\mathrm{m}+0{,}45\,\mathrm{m}\\[6pt]
&=2{,}25\,\mathrm{m}.
\end{aligned}
$$
Las longitudes también se pueden añadir en centímetros. La primera sección mide $180\,\mathrm{cm}$, y, por tanto, el total es $225\,\mathrm{cm}$. Los dos resultados son equivalentes. Pasar de una forma a la otra permite comprobar el cálculo.
:::

:::osservazione{titolo="Elegir una unidad para un cálculo"}
Antes de configurar un problema, identifique la unidad necesaria para el resultado. Para encontrar la distancia recorrida a una velocidad expresada en metros por segundo, utilice un tiempo en segundos para obtener los metros directamente. Cuando se calcula una concentración en moles por litro, es conveniente expresar el volumen en litros. En cada caso, la unidad del resultado se sigue de las operaciones realizadas sobre las unidades de las cantidades dadas.

La notación es sensible a mayúsculas. El símbolo $\mathrm{m}$ representa el medidor cuando se usa como una unidad y el prefijo mili cuando precede a una unidad, como en $\mathrm{mL}$. El símbolo $\mathrm{L}$ representa el litro. En una fórmula, la letra $m$ en cursiva puede representar la masa. El contexto y el tipo vertical utilizado para el símbolo de unidad lo distinguen del símbolo de cantidad.
:::

:::esempio{titolo="Distancias iguales medidas con diferentes precisiones"}
Una regla marcada en centímetros da $\ell=2{,}00\,\mathrm{m}$, una medida expresada al centímetro más cercano. Una segunda lectura expresada como $2{,}0\,\mathrm{m}$ se da al decímetro más cercano. Los valores centrales están de acuerdo, pero las precisiones difieren. Para reportarlos en centímetros mientras se preserva esta distinción, escriba $2{,}00\cdot10^2\,\mathrm{cm}$ y $2{,}0\cdot10^2\,\mathrm{cm}$, respectivamente. Las potencias de diez muestran el cambio de unidad, y las cifras que preceden a la potencia retienen la información sobre la medición. En problemas que involucran datos idealizados, cuando la precisión experimental está fuera del alcance del problema, el valor numérico puede tratarse como exacto.
:::

## Prefijos y factores de conversión

:::definizione{#prefissi titolo="Prefijos decimales"}
Un **prefijo** multiplica la unidad a la que está unido por una potencia de diez. El prefijo kilo, símbolo $\mathrm{k}$, denota $10^3$. Los prefijos deci y centi, con símbolos $\mathrm{d}$ y $\mathrm{c}$, indican $10^{-1}$ y $10^{-2}$, respectivamente. Los símbolos de Milli, micro y nano, con $\mathrm{m}$, $\mu$ y $\mathrm{n}$, indican $10^{-3}$, $10^{-6}$ y $10^{-9}$. Por ejemplo, $1\,\mu\mathrm{m}$ es igual a $10^{-6}\,\mathrm{m}$, y $1\,\mathrm{nm}$ es igual a $10^{-9}\,\mathrm{m}$. En la escala inferior, una diferencia de tres en el exponente corresponde a un factor de mil.

::grafico{assi=0 uguale=1 xmin=-10.5 xmax=4.7 ymin=-1.6 ymax=1.6 vettori="-10,0,4,0" linee="-9,-0.2 -9,0.2;-6,-0.2 -6,0.2;-3,-0.2 -3,0.2;0,-0.2 0,0.2;3,-0.2 3,0.2" etichette="-9,0.7,nm;-6,0.7,µm;-3,0.7,mm;0,0.7,m;3,0.7,km;-9,-0.65,−9;-6,-0.65,−6;-3,-0.65,−3;0,-0.65,0;3,-0.65,3" titolo="El eje horizontal indica el exponente de la potencia de diez respecto al metro."}
:::

:::definizione{#fattori-conversione titolo="Cociente de medidas equivalentes"}
Un **factor de conversión** es la proporción de dos formas equivalentes de expresar la misma cantidad. Dado que $1\,\mathrm{m}=100\,\mathrm{cm}$, ambas relaciones son iguales a uno.
$$
\frac{1\,\mathrm{m}}{100\,\mathrm{cm}}=1,
\qquad
\frac{100\,\mathrm{cm}}{1\,\mathrm{m}}=1.
$$
Multiplicar una medida por cualquiera de las proporciones conserva su valor físico. La forma de escribir la relación depende de la unidad inicial. Para convertir una longitud expresada en centímetros, ponga centímetros en el denominador de la relación para que cancelen los centímetros en la medición. Los medidores permanecen en el numerador y son la unidad del resultado.
:::

:::esempio{titolo="De micrómetros a nanómetros"}
Una fibra tiene un diámetro $2{,}4\,\mu\mathrm{m}$. Dado que los dos prefijos corresponden a $10^{-6}$ y $10^{-9}$, un micrómetro equivale a $10^3$ nanómetros.
$$
\begin{aligned}
d&=2{,}4\,\mu\mathrm{m}\cdot
\frac{10^3\,\mathrm{nm}}{1\,\mu\mathrm{m}}\\[6pt]
&=2400\,\mathrm{nm}.
\end{aligned}
$$
El nanómetro es la unidad más pequeña, y, por tanto, se necesitan más nanómetros para expresar el diámetro. Esta comparación proporciona una rápida comprobación de la dirección de la conversión. La conversión de $2400\,\mathrm{nm}$ a metros da $2{,}4\cdot10^{-6}\,\mathrm{m}$, el mismo valor en metros que la medición original.
:::

:::attenzione
Los factores representados por prefijos son exactos. La precisión de una medición está determinada por el instrumento. Una longitud medida como $2{,}4\,\mu\mathrm{m}$ retiene dos cifras significativas después de la conversión. La escritura $2{,}4\cdot10^3\,\mathrm{nm}$ hace esto explícito. La expresión $2400\,\mathrm{nm}$ da el mismo valor, pero sus ceros de arrastre solos dejan la precisión ambigua.
:::

:::osservazione{titolo="Conversiones que implican un desplazamiento del punto cero"}
Los factores multiplicativos se aplican a las unidades que difieren en un factor de escala. Al convertir una lectura de temperatura de grados Celsius a kelvin, el punto cero también cambia. Si $t_{\mathrm{C}}$ es el valor numérico en grados Celsius y $T_{\mathrm{K}}$ es el valor numérico en Kelvins, entonces $T_{\mathrm{K}}=t_{\mathrm{C}}+273{,}15$. Por ejemplo, $20\,{}^\circ\mathrm{C}$ corresponde a $293{,}15\,\mathrm{K}$. Para una diferencia de temperatura, el término constante se cancela cuando se restan las dos lecturas. El cambio de $20$ a $35\,{}^\circ\mathrm{C}$ da un cambio de $15\,\mathrm{K}$. Los problemas de gas utilizan temperatura absoluta, y, por tanto, el valor a sustituir en esos cálculos es el que en kelvins.
:::

## Áreas, volúmenes y capacidades

:::osservazione{#aree-volumi titolo="Cuadrado y cubo del factor de conversión de longitudes"}
El área de un rectángulo es el producto de su base y altura. Si ambos se expresan en centímetros, el resultado es en centímetros cuadrados. Para convertir a metros cuadrados, cada longitud introduce un factor de $10^{-2}$. El factor global es, por tanto, $10^{-4}$. El volumen de una caja rectangular implica tres longitudes, y, por tanto, el factor total es $10^{-6}$.
$$
\begin{aligned}
1\,\mathrm{cm^2}&=(10^{-2}\,\mathrm{m})^2
=10^{-4}\,\mathrm{m^2}\\[6pt]
1\,\mathrm{cm^3}&=(10^{-2}\,\mathrm{m})^3
=10^{-6}\,\mathrm{m^3}.
\end{aligned}
$$
El cuadrado en la figura tiene una longitud lateral $1\,\mathrm{dm}$. Cada lado abarca diez intervalos de un centímetro, y, por tanto, la cuadrícula contiene $10\cdot10$ cuadrados pequeños. Un cubo de la misma longitud lateral contiene diez capas apiladas una encima de la otra, cada una de un centímetro de grosor. El cubo contiene, por tanto, mil cubos pequeños, cada uno con un volumen de un centímetro cúbico.

::grafico{uguale=1 xmin=-1 xmax=12.5 ymin=-1 ymax=12.5 nomi="x,y (cm)" linee="0,0 10,0 10,10 0,10 0,0" segmenti="1,0,1,10;2,0,2,10;3,0,3,10;4,0,4,10;5,0,5,10;6,0,6,10;7,0,7,10;8,0,8,10;9,0,9,10;0,1,10,1;0,2,10,2;0,3,10,3;0,4,10,4;0,5,10,5;0,6,10,6;0,7,10,7;0,8,10,8;0,9,10,9" poligoni="0,0 1,0 1,1 0,1" titolo="Las distancias en ambos ejes están en centímetros. El cuadrado de área $1\,\mathrm{dm^2}$ contiene cien cuadrados pequeños de área $1\,\mathrm{cm^2}$ cada uno."}

::grafico{assi=0 uguale=1 xmin=-0.9 xmax=6.6 ymin=-0.7 ymax=5.3 linee="0,0 4,0 4,4 0,4 0,0;4,0 5.2,0.8 5.2,4.8 1.2,4.8 0,4;4,4 5.2,4.8;0,0.4 4,0.4 5.2,1.2" poligoni="0,0 4,0 4,0.4 0,0.4;4,0 5.2,0.8 5.2,1.2 4,0.4" etichette="2,-0.35,10 cm;5.65,2.85,10 cm" titolo="La banda sombreada representa una capa del cubo. La capa tiene el área base $100\,\mathrm{cm^2}$ y el grosor $1\,\mathrm{cm}$."}
:::

:::definizione{#litri titolo="Litros, mililitros y unidades cúbicas"}
Un **litro** equivale a un decímetro cúbico. Dado que un decímetro es igual a $10^{-1}\,\mathrm{m}$, un litro es igual a $10^{-3}\,\mathrm{m^3}$. Un mililitro es una milésima parte de un litro e igual a $10^{-6}\,\mathrm{m^3}$. Este es también el volumen de un centímetro cúbico.
$$
1\,\mathrm{L}=1\,\mathrm{dm^3}=10^{-3}\,\mathrm{m^3},
\qquad
1\,\mathrm{mL}=1\,\mathrm{cm^3}.
$$
El litro se acepta para su uso con el SI. Es conveniente en el laboratorio y en problemas que implican soluciones. El metro cúbico es conveniente en fórmulas donde las longitudes se expresan en metros.
:::

:::esempio{titolo="Volumen de un recipiente en mililitros"}
Un recipiente rectangular tiene dimensiones internas $8\,\mathrm{cm}$, $5\,\mathrm{cm}$ y $3\,\mathrm{cm}$. Su volumen interno es
$$
V=8\cdot5\cdot3\,\mathrm{cm^3}=120\,\mathrm{cm^3}.
$$
Cada centímetro cúbico corresponde a un mililitro, y, por tanto, la capacidad es de $120\,\mathrm{mL}$. En metros cúbicos el mismo volumen es $1{,}20\cdot10^{-4}\,\mathrm{m^3}$. Las dimensiones internas se utilizan porque la capacidad se refiere al espacio disponible para el líquido. El espesor de las paredes se excluye del cálculo.
:::

:::esempio{titolo="Área con lados medidos en diferentes unidades"}
Una placa rectangular tiene una base $0{,}4\,\mathrm{m}$ y una altura $50\,\mathrm{cm}$. Para calcular el área en metros cuadrados, exprese ambos lados en metros. Dado que $50\,\mathrm{cm}=0{,}50\,\mathrm{m}$, el área es $0{,}20\,\mathrm{m^2}$. Alternativamente, convierta el primer lado a centímetros. Los lados son entonces $40\,\mathrm{cm}$ y $50\,\mathrm{cm}$, y el área es $2000\,\mathrm{cm^2}$. Dado que un metro cuadrado contiene diez mil centímetros cuadrados, $2000\,\mathrm{cm^2}$ es igual a $0{,}20\,\mathrm{m^2}$. Estos dos métodos ilustran la diferencia entre convertir cada longitud y convertir el área después de calcularla.
:::

::::teorema{#potenze-unita titolo="Conversión de una unidad elevada a una potencia"}
Sea $u$ y $u'$ dos unidades para la misma cantidad, relacionadas por $1\,u=k\,u'$ con $k>0$. Entonces, por cada entero positivo $n$,
$$
1\,u^n=k^n\,u'^n.
$$
El caso $n=2$ se aplica a las áreas y $n=3$ a los volúmenes. Por ejemplo, dado que $1\,\mathrm{mm}=10^{-3}\,\mathrm{m}$, se sigue que $1\,\mathrm{mm^3}=(10^{-3})^3\,\mathrm{m^3}=10^{-9}\,\mathrm{m^3}$. Por tanto, una gota de volumen $50\,\mathrm{mm^3}$ ocupa $50\cdot10^{-9}\,\mathrm{m^3}=5\cdot10^{-8}\,\mathrm{m^3}$. Con $n=3$ y $k=10$, también se obtiene $1\,\mathrm{m^3}=10^3\,\mathrm{dm^3}=10^3\,\mathrm{L}$.

:::dimostrazione
El símbolo $u^n$ denota el producto de $n$ factores, cada uno igual a $u$. Sustituyendo la igualdad $1\,u=k\,u'$ en cada factor da
$$
1\,u^n=\underbrace{(k\,u')\cdot(k\,u')\cdots(k\,u')}_{n\ \text{factores}}.
$$
La multiplicación es conmutativa y asociativa, y, por tanto, los factores numéricos y las unidades se pueden agrupar por separado. El producto de los números es $k^n$ y el producto de las unidades es $u'^n$, y, por tanto, $1\,u^n=k^n\,u'^n$.
:::
::::

## Rapidez, densidad y caudal

:::osservazione{#composte titolo="Convertir un cociente de unidades"}
Para el movimiento en una sola dirección, la velocidad media es el desplazamiento en esa dirección dividido por el tiempo transcurrido. La densidad media se divide por el volumen ocupado. El caudal volumétrico promedio es el volumen que pasa por una sección transversal dividida por el intervalo de tiempo. En los tres casos, la unidad tiene un numerador y un denominador.

Cuando cambie la unidad en el denominador, escriba el factor de modo que el denominador original se cancele. Para una velocidad en kilómetros por hora, multiplique por $1000\,\mathrm{m}$ dividido por $1\,\mathrm{km}$ y por $1\,\mathrm{h}$ dividido por $3600\,\mathrm{s}$. Los kilómetros y horas se cancelan.
$$
\begin{aligned}
36\,\mathrm{km/h}
&=36\,\frac{\mathrm{km}}{\mathrm{h}}\cdot
\frac{1000\,\mathrm{m}}{1\,\mathrm{km}}\cdot
\frac{1\,\mathrm{h}}{3600\,\mathrm{s}}\\[6pt]
&=10\,\mathrm{m/s}.
\end{aligned}
$$
A una velocidad dada, la distancia recorrida en una hora es mayor que la distancia recorrida en un segundo. Los metros, sin embargo, son más pequeños que los kilómetros. El valor numérico final depende de ambos factores, y, por tanto, la comparación de las unidades de tiempo por sí solas es insuficiente.
:::

:::esempio{titolo="Densidad con masa en gramos y volumen en mililitros"}
Una muestra homogénea de volumen $30\,\mathrm{mL}$ tiene masa $24\,\mathrm{g}$. Primero calcule su densidad en gramos por centímetro cúbico, dado que $30\,\mathrm{mL}=30\,\mathrm{cm^3}$.
$$
\begin{aligned}
\rho&=\frac{24\,\mathrm{g}}{30\,\mathrm{cm^3}}\\[6pt]
&=0{,}8\,\mathrm{g/cm^3}\\[6pt]
&=0{,}8\cdot\frac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}
=800\,\mathrm{kg/m^3}.
\end{aligned}
$$
La relación tiene el mismo significado si las dos mediciones se expresan en kilogramos y metros cúbicos desde el principio. Para muestras de la misma sustancia homogénea en las mismas condiciones, la masa y el volumen son directamente proporcionales. La pendiente en la figura es la relación de masa en gramos a volumen en mililitros.

::grafico{f="0.8*x" xmin=0 xmax=51 ymin=0 ymax=46 nomi=",m (g)" punti="30,24" segmenti="0,24,30,24;30,0,30,24" etichette="48.9,-3.7,V;32,22,24 g" titolo="El volumen $V$ está en mililitros. El punto en $V=30\,\mathrm{mL}$ corresponde a una masa de $24\,\mathrm{g}$. La pendiente da la densidad."}
:::

:::esempio{titolo="Caudal medio a partir del volumen recogido"}
En $20\,\mathrm{s}$, un recipiente recoge $500\,\mathrm{mL}$ de líquido. El caudal volumétrico promedio se calcula en el mismo intervalo de recogida.
$$
\begin{aligned}
Q&=\frac{500\cdot10^{-6}\,\mathrm{m^3}}{20\,\mathrm{s}}\\[6pt]
&=2{,}5\cdot10^{-5}\,\mathrm{m^3/s}.
\end{aligned}
$$
El volumen total y el tiempo de recogida son suficientes para encontrar el promedio. Para determinar si el caudal volumétrico fue constante, necesitamos saber cuánto líquido pasó durante cada subintervalo. La conversión de las unidades conserva el significado del promedio incluso cuando el flujo varía.
:::

:::osservazione{titolo="Cocientes con diferentes unidades de tiempo"}
Un valor en metros por minuto puede convertirse en centímetros por segundo multiplicando por cien y dividiendo por sesenta. Por ejemplo, el movimiento en $3\,\mathrm{m/min}$ corresponde a $300\,\mathrm{cm}$ por minuto, o $5\,\mathrm{cm/s}$. El mismo procedimiento se aplica a un caudal volumétrico en litros por minuto. Un caudal volumétrico de $6\,\mathrm{L/min}$ es equivalente a $0{,}1\,\mathrm{L/s}$, o $10^{-4}\,\mathrm{m^3/s}$. Mantener un paso intermedio en litros por segundo ayuda a distinguir la conversión de tiempo de la conversión de volumen.
:::

## Concentraciones másicas y molares

:::definizione{#concentrazione titolo="Soluto por volumen final de disolución"}
Una disolución contiene uno o más solutos dispersados en un disolvente. La **concentración de masa** de un soluto es la relación de su masa $m_{\mathrm{s}}$ al volumen final $V$ de la disolución. La **concentración molar** es la relación de la cantidad de sustancia $n$ del soluto a ese mismo volumen. En estos ejercicios denotamos las dos concentraciones por $c_m$ y $c$.
$$
c_m=\frac{m_{\mathrm{s}}}{V},
\qquad
c=\frac{n}{V}.
$$
Con masa en gramos, cantidad de sustancia en moles y volumen en litros, las unidades respectivas son gramos por litro y moles por litro. El volumen se refiere a toda la solución después de la preparación. El volumen inicial de disolvente es una cantidad diferente y no determina por sí mismo el volumen final.
:::

:::esempio{titolo="De gramos de soluto a moles por litro"}
Una disolución contiene $6\,\mathrm{g}$ de un soluto con masa molar $\mathcal{M}=60\,\mathrm{g/mol}$ y tiene un volumen final de $500\,\mathrm{mL}$. La masa molar es la masa de un mol de una sustancia. Dividir la masa por $\mathcal{M}$ da $n$. El volumen debe expresarse en litros para obtener la concentración en las unidades requeridas.
$$
\begin{aligned}
n&=\frac{6\,\mathrm{g}}{60\,\mathrm{g/mol}}=0{,}10\,\mathrm{mol}\\[6pt]
V&=500\,\mathrm{mL}=0{,}50\,\mathrm{L}\\[6pt]
c&=\frac{0{,}10\,\mathrm{mol}}{0{,}50\,\mathrm{L}}
=0{,}20\,\mathrm{mol/L}\\[6pt]
c_m&=\frac{6\,\mathrm{g}}{0{,}50\,\mathrm{L}}=12\,\mathrm{g/L}.
\end{aligned}
$$
El cálculo confirma la relación $c_m=\mathcal{M}c$. Multiplicando las unidades $\mathrm{g/mol}$ y $\mathrm{mol/L}$ se deja $\mathrm{g/L}$. Por tanto, a una concentración de masa dada, la concentración molar depende de la masa molar del soluto.
:::

:::osservazione{titolo="Concentración másica y densidad de la disolución"}
La concentración de masa y la densidad pueden expresarse ambas en gramos por litro. El numerador del primero contiene solo la masa del soluto en cuestión. El numerador del segundo contiene la masa total de la solución. Por ejemplo, si un litro de disolución tiene masa $1020\,\mathrm{g}$ y contiene $25\,\mathrm{g}$ de soluto, su densidad es $1020\,\mathrm{g/L}$ y su concentración de masa es $25\,\mathrm{g/L}$. La unidad muestra que ambos son relaciones de masa a volumen. Para distinguir las dos cantidades, identifique qué masa se midió.
:::

## Diluciones y conservación del soluto

:::osservazione{#diluizione titolo="Cantidad de soluto antes y después de la dilución"}
En una dilución, se añade disolvente a una muestra. Si todo el soluto bajo consideración permanece en disolución y se conserva su cantidad de sustancia, la cantidad inicial $n_1=c_1V_1$ es igual a la cantidad final $n_2=c_2V_2$. Los símbolos $c_1$ y $V_1$ indican la concentración y el volumen de la muestra inicial. Los símbolos $c_2$ y $V_2$ se refieren a la solución final.
$$
c_1V_1=c_2V_2,
\qquad
c_2=c_1\frac{V_1}{V_2}.
$$
La relación de los volúmenes es adimensional cuando ambos volúmenes se expresan en la misma unidad. Si la concentración inicial se da en moles por litro, esta relación todavía se puede calcular con ambos volúmenes en mililitros. Para encontrar la cantidad de sustancia multiplicando la concentración y el volumen, sin embargo, convierta el volumen a litros.

La figura muestra una cantidad fija de soluto $n=0{,}040\,\mathrm{mol}$ a diferentes volúmenes. Pasar de $0{,}10$ a $0{,}20\,\mathrm{L}$ reduce a la mitad la concentración porque el volumen se duplica.

::grafico{curve="t,0.04/t,0.05,0.47" xmin=0 xmax=0.52 ymin=-0.07 ymax=0.9 nomi="V,c (mol/L)" punti="0.1,0.4;0.2,0.2" segmenti="0.1,0,0.1,0.4;0,0.4,0.1,0.4;0.2,0,0.2,0.2;0,0.2,0.2,0.2" etichette="0.075,-0.055,0,10;0.175,-0.055,0,20;0.108,0.437,0,40;0.211,0.233,0,20" titolo="El volumen $V$ está en litros. Para una cantidad fija de soluto, el producto $cV$ permanece igual a $0{,}040\,\mathrm{mol}$."}
:::

:::esempio{titolo="Dos diluciones sucesivas"}
Tomar $20\,\mathrm{mL}$ a una concentración de $0{,}80\,\mathrm{mol/L}$ y diluya a $80\,\mathrm{mL}$. A continuación, tomar $15\,\mathrm{mL}$ de la disolución resultante y diluir esta segunda muestra a $60\,\mathrm{mL}$. En cada etapa se conserva el soluto de la muestra tomada.
$$
\begin{aligned}
c_2&=0{,}80\,\mathrm{mol/L}\cdot\frac{20}{80}
=0{,}20\,\mathrm{mol/L}\\[6pt]
c_3&=0{,}20\,\mathrm{mol/L}\cdot\frac{15}{60}
=0{,}050\,\mathrm{mol/L}.
\end{aligned}
$$
Cada dilución reduce la concentración a un cuarto de su valor anterior. El producto de los dos factores es un dieciseisavo, y, por tanto, la concentración final es un dieciseisavo de la concentración original. El segundo cálculo utiliza el $15\,\mathrm{mL}$ tomado realmente como su volumen inicial. El $80\,\mathrm{mL}$ se usa solo para encontrar la concentración de la primera disolución diluida.
:::

:::attenzione
La frase "diluir a $100\,\mathrm{mL}$" especifica el volumen final de la disolución. Una muestra de $20\,\mathrm{mL}$ diluido a $100\,\mathrm{mL}$ tiene una quinta parte de su concentración inicial. Si se añade $100\,\mathrm{mL}$ de disolvente en su lugar y se supone que los volúmenes son aditivos, el volumen final es $120\,\mathrm{mL}$ y la relación se convierte en una sexta parte. Cuando se suman volúmenes de líquidos, la aditividad debe ser una suposición del modelo.
:::

## Análisis dimensional de fórmulas

:::osservazione{#dimensioni titolo="Dimensiones en productos, cocientes y sumas"}
La dimensión de una cantidad describe su naturaleza física independientemente de la unidad elegida. Escribimos $M$ para la dimensión de la masa, $L$ para la longitud y $T$ para el tiempo. El símbolo $[X]$ indica la dimensión de la cantidad $X$. Si $v$ es una velocidad y $a$ una aceleración, la relación de longitud a tiempo da $[v]=LT^{-1}$. La relación de un cambio en la velocidad a un intervalo de tiempo da $[a]=LT^{-2}$.

En un producto, multiplica las dimensiones de los factores. En un cociente, divida las dimensiones. Las cantidades solo se pueden agregar si los términos tienen la misma dimensión. Antes de añadir sus valores numéricos, expréselos en unidades compatibles. Por ejemplo, un desplazamiento de un metro puede añadirse a un desplazamiento de cincuenta centímetros después de que ambos se hayan expresado en la misma unidad.
:::

:::esempio{titolo="Comprobación de la fórmula de desplazamiento"}
Para el movimiento a lo largo de una recta con aceleración constante, el desplazamiento $s$ durante un intervalo de tiempo $t$ es $s=v_0t+\dfrac12at^2$, donde $v_0$ es la velocidad inicial. El número $\dfrac12$ no tiene dimensiones. Revisa los términos por separado.
$$
\begin{aligned}
[v_0t]&=LT^{-1}\cdot T=L\\[6pt]
\left[\frac12at^2\right]&=LT^{-2}\cdot T^2=L.
\end{aligned}
$$
Ambos términos son longitudes. Para ver el papel del cuadrado, considere un objeto con $v_0=0$ y $a=2\,\mathrm{m/s^2}$. En $t=3\,\mathrm{s}$ el desplazamiento es $9\,\mathrm{m}$. La relación cuadrática significa que duplicar el tiempo a la misma aceleración cuadruplica el desplazamiento.

::grafico{f="x^2" xmin=0 xmax=4.7 ymin=0 ymax=21 nomi="t,s (m)" punti="1,1;2,4;3,9;4,16" segmenti="2,0,2,4;4,0,4,16" titolo="El tiempo $t$ se expresa en segundos. A partir del reposo con aceleración $2\,\mathrm{m/s^2}$, el aumento del tiempo de dos a cuatro segundos cuadruplica el desplazamiento."}
:::

:::attenzione
La consistencia dimensional es una condición necesaria. Dos fórmulas con coeficientes numéricos diferentes pueden pasar la misma comprobación. Por ejemplo, los segundos miembros de $s=at^2$ y $s=\dfrac12at^2$ tienen ambos dimensión $L$. Para el movimiento del reposo a aceleración constante, el coeficiente es $\dfrac12$. Se sigue de la ecuación de movimiento y no puede ser determinada por análisis dimensional solamente.
:::

:::esempio{titolo="Dimensión de una constante elástica"}
En el modelo lineal de un resorte, la magnitud de la fuerza $F$ del resorte y la magnitud de la extensión $\ell$ satisfacen $F=k\ell$. La cantidad $k$ indica la constante elástica. La fuerza tiene la dimensión $MLT^{-2}$ porque es el producto de la masa y la aceleración. La ecuación da
$$
[k]=\frac{[F]}{[\ell]}=\frac{MLT^{-2}}{L}=MT^{-2}.
$$
Una unidad para $k$ es el newton por metro. Dado que $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$, dividiendo un newton por un metro da un kilogramo por segundo al cuadrado. El cálculo usando unidades SI confirma el resultado dimensional.
:::

:::esempio{titolo="Presión y fuerza por unidad de área"}
Una fuerza de magnitud $F$ actúa perpendicularmente a una superficie de área $A$. La presión media es $p=\dfrac{F}{A}$. Dado que $[F]=MLT^{-2}$ y $[A]=L^2$, se sigue que $[p]=ML^{-1}T^{-2}$. Un pascal es, por tanto, un newton por metro cuadrado. Por ejemplo, una fuerza de $12\,\mathrm{N}$ sobre un área de $6\,\mathrm{cm^2}$ ejerce una presión media de $20\,000\,\mathrm{Pa}$. Este valor se obtiene dividiendo $12$ por $6\cdot10^{-4}$ porque el factor de conversión de área debe aplicarse antes de la división. La dimensión de la presión también se sigue de $\rho gh$, con densidad $\rho$, aceleración $g$, y diferencia de altura $h$. En efecto, $ML^{-3}\cdot LT^{-2}\cdot L=ML^{-1}T^{-2}$. Esta igualdad explica por qué se puede añadir un aumento de presión hidrostática a una presión inicial.
:::

## Magnitudes intensivas y extensivas

:::definizione{#intensive-estensive titolo="Efecto de la cantidad de material"}
Una magnitud es **extensiva** si su valor es aditivo en subsistemas disjuntos. Cuando se combinan dos porciones del mismo material, la masa total es la suma de sus masas. La cantidad de un soluto particular es aditiva si el soluto se conserva durante la mezcla. Una magnitud es **intensiva** si su valor se mantiene al tomar una porción de la misma sustancia homogénea en las mismas condiciones. La densidad de una muestra homogénea en equilibrio a una temperatura fija es un ejemplo.

Para una muestra homogénea de masa $m$ y volumen $V$, una porción que ocupa una fracción $f$ del volumen tiene masa $fm$. La densidad de la porción es
$$
\rho_{\mathrm{porción}}=\frac{fm}{fV}=\frac{m}{V}=\rho,
\qquad 0<f\leq 1.
$$
La masa y el volumen de la porción cambian en la misma proporción. Su ratio conserva su valor. La concentración se comporta de la misma manera cuando se toma una porción de una disolución homogénea.
:::

:::esempio{titolo="Tomar una muestra y comparar las concentraciones"}
Una disolución homogénea de volumen $300\,\mathrm{mL}$ contiene $0{,}12\,\mathrm{mol}$ de soluto. Una muestra de $75\,\mathrm{mL}$ representa un cuarto del volumen. Dado que el soluto se distribuye uniformemente, la muestra contiene un cuarto de la cantidad inicial, o $0{,}030\,\mathrm{mol}$.
$$
\begin{aligned}
c_{\mathrm{disolución}}
&=\frac{0{,}12\,\mathrm{mol}}{0{,}300\,\mathrm{L}}
=0{,}40\,\mathrm{mol/L}\\[6pt]
c_{\mathrm{muestra}}
&=\frac{0{,}030\,\mathrm{mol}}{0{,}075\,\mathrm{L}}
=0{,}40\,\mathrm{mol/L}.
\end{aligned}
$$
Los puntos de la figura se encuentran en la misma recta. La relación de la coordenada vertical a la coordenada horizontal es la pendiente y representa la concentración en ambas porciones.

::grafico{f="0.4*x" xmin=0 xmax=0.4 ymin=-0.014 ymax=0.17 nomi="V,n (mol)" punti="0.075,0.03;0.3,0.12" segmenti="0.075,0,0.075,0.03;0.3,0,0.3,0.12" etichette="0.052,-0.011,0,075;0.281,-0.011,0,300;0.083,0.023,0,030;0.307,0.109,0,120" titolo="El volumen $V$ se expresa en litros. Cuando se toma una muestra de una disolución homogénea, el volumen y la cantidad de soluto disminuyen en la misma proporción."}
:::

:::osservazione{titolo="Mezcla de disoluciones y ponderación por volumen"}
Cuando se mezclan dos disoluciones del mismo soluto y se conoce el volumen final, encontrar la concentración final dividiendo la cantidad total de soluto por ese volumen. Si los volúmenes son aditivos y el soluto se conserva, la fórmula es
$$
c_{\mathrm{final}}=\frac{c_1V_1+c_2V_2}{V_1+V_2}.
$$
Este es una media ponderada de las dos concentraciones. Por tanto, una porción más grande contribuye más al resultado. La mezcla $100\,\mathrm{mL}$ en $0{,}20\,\mathrm{mol/L}$ con $300\,\mathrm{mL}$ en $0{,}60\,\mathrm{mol/L}$ da $0{,}020\,\mathrm{mol}+0{,}180\,\mathrm{mol}=0{,}200\,\mathrm{mol}$ de soluto. El volumen final es $0{,}400\,\mathrm{L}$ y la concentración es $0{,}50\,\mathrm{mol/L}$. El valor se encuentra entre las concentraciones iniciales y está más cerca de la concentración de la porción más grande.
:::

::::teorema{#miscela-compresa titolo="La concentración de una mezcla está entre las concentraciones iniciales"}
Dos disoluciones del mismo soluto tienen volúmenes $V_1>0$ y $V_2>0$ y concentraciones $c_1\leq c_2$. Si las disoluciones se mezclan, los volúmenes son aditivos y el soluto se conserva, la concentración final satisface
$$
c_1\leq c_{\mathrm{final}}\leq c_2,
\qquad
\frac{c_{\mathrm{final}}-c_1}{c_2-c_{\mathrm{final}}}=\frac{V_2}{V_1}\quad (c_1<c_2).
$$
Este resultado proporciona una comprobación de los cálculos de la mezcla. Un valor fuera del intervalo $[c_1,c_2]$ indica un error en las cantidades de soluto o los volúmenes. La mezcla $100\,\mathrm{mL}$ en $0{,}20\,\mathrm{mol/L}$ con $300\,\mathrm{mL}$ en $0{,}60\,\mathrm{mol/L}$ da $0{,}50\,\mathrm{mol/L}$. Las diferencias con las concentraciones iniciales son $0{,}30$ y $0{,}10\,\mathrm{mol/L}$. Su relación $3$ es igual a $\dfrac{300}{100}$.

:::dimostrazione
Restar $c_1$ de la concentración final, expresando $c_1$ con el denominador $V_1+V_2$.
$$
\begin{aligned}
c_{\mathrm{final}}-c_1
&=\frac{c_1V_1+c_2V_2-c_1(V_1+V_2)}{V_1+V_2}\\[6pt]
&=\frac{V_2\,(c_2-c_1)}{V_1+V_2}.
\end{aligned}
$$
Los volúmenes son positivos y $c_2-c_1\geq0$, y, por tanto, la diferencia es mayor o igual que cero y $c_{\mathrm{final}}\geq c_1$. El mismo procedimiento da
$$
c_2-c_{\mathrm{final}}=\frac{V_1\,(c_2-c_1)}{V_1+V_2}\geq0,
$$
$c_{\mathrm{final}}\leq c_2$. Si $c_1<c_2$, la relación de las dos diferencias es $\dfrac{V_2}{V_1}$ porque el factor $\dfrac{c_2-c_1}{V_1+V_2}$ se cancela. Se tiene la concentración final está más cerca de la concentración de la disolución con el mayor volumen.
:::
::::
