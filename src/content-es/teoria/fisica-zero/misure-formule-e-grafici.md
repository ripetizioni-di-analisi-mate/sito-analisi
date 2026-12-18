---
titolo: Medidas, fórmulas y gráficas
sommario: Lectura de instrumentos, incertidumbre de medida, media y semidispersión, redondeo, despeje de fórmulas, proporcionalidad y representación gráfica de datos.
---

## Instrumentos de medida

:::definizione{#strumenti titolo="Alcance y resolución"}
Un instrumento de medida compara una magnitud con su unidad de medida. Una regla mide longitudes, una balanza mide masas y un cronómetro mide intervalos de tiempo. Cada instrumento puede medir solo dentro de un cierto intervalo de valores.

Para un instrumento con una escala que empieza en cero, el **alcance** es el mayor valor que puede medir. La **resolución** es la menor variación de la magnitud que el instrumento puede distinguir. En una regla graduada en milímetros, la distancia entre marcas consecutivas es $1\,\mathrm{mm}$. En una balanza digital que muestra valores en pasos de $1\,\mathrm{g}$, la lectura cambia en incrementos de $1\,\mathrm{g}$.

Por ejemplo, una balanza con un alcance de $5\,\mathrm{kg}$ y una resolución de $1\,\mathrm{g}$ puede mostrar $352\,\mathrm{g}$, pero una masa de $6\,\mathrm{kg}$ supera su intervalo de medida. El alcance y la resolución describen dos propiedades distintas.
:::

:::esempio{titolo="Lectura de una escala"}
Un recipiente graduado tiene cinco intervalos iguales entre las marcas rotuladas $20\,\mathrm{mL}$ y $30\,\mathrm{mL}$. El valor de un intervalo es
$$
r=\frac{30-20}{5}\,\mathrm{mL}=2\,\mathrm{mL}.
$$
La letra $r$ indica la división de la escala. La tercera marca después de $20\,\mathrm{mL}$ corresponde a $20+3\cdot2=26\,\mathrm{mL}$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=5.7 ymin=-0.8 ymax=1.3 linee="0,0 5,0;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15" punti="3,0,pieno" etichette="0,-0.45,20;1,-0.45,22;2,-0.45,24;3,-0.45,26;4,-0.45,28;5,-0.45,30;3,0.65,lectura;5.3,0.7,mL" titolo="La escala muestra cinco intervalos de $2\,\mathrm{mL}$ cada uno."}
:::

:::attenzione{titolo="Resolución y exactitud"}
Un incremento de lectura pequeño no garantiza que el instrumento mida cerca del valor de referencia. Una balanza que añade sistemáticamente $5\,\mathrm{g}$ puede mostrar $105\,\mathrm{g}$ para una masa patrón de $100\,\mathrm{g}$, aunque su resolución sea $1\,\mathrm{g}$. La **exactitud** describe el acuerdo con el valor de referencia. La resolución describe las variaciones que el instrumento puede distinguir.
:::

## Expresión de una medida

:::definizione{#incertezza titolo="Valor medido e incertidumbre"}
Tanto la lectura del instrumento como el procedimiento de medida tienen limitaciones. Para describirlas, el valor medido se expresa junto con una **incertidumbre absoluta**, una cantidad positiva expresada en la misma unidad que la magnitud medida.

La notación
$$
\ell=(12{,}4\pm0{,}1)\,\mathrm{cm}
$$
indica un valor medido de $12{,}4\,\mathrm{cm}$ y una incertidumbre absoluta de $0{,}1\,\mathrm{cm}$. El símbolo $\pm$ se lee «más o menos». Al restar y sumar la incertidumbre se obtiene el intervalo asociado a la medida, de $12{,}3\,\mathrm{cm}$ a $12{,}5\,\mathrm{cm}$.

El intervalo expresa la estimación empleada en el procedimiento de medida. Su significado depende de cómo se haya evaluado la incertidumbre. La notación con $\pm$ por sí sola no garantiza que el intervalo contenga el valor verdadero.
:::

:::osservazione{#stima-lettura titolo="Estimación de la incertidumbre de lectura"}
Un ejercicio puede indicar un criterio para estimar la incertidumbre. Por ejemplo, en una escala analógica con marcas equidistantes, se puede tomar la mitad de la división mínima si solo se considera la incertidumbre de lectura entre dos marcas. Para una división mínima de $2\,\mathrm{mL}$, este criterio da $1\,\mathrm{mL}$.

Esta elección corresponde a un modelo simplificado. En un instrumento real, otras contribuciones a la incertidumbre pueden proceder de su calibración, de la forma de usarlo o de la estabilidad del objeto que se mide. Los problemas indican qué criterio usar, de modo que el cálculo tenga un significado preciso.
:::

:::esempio{titolo="Extremos del intervalo asociado"}
Para una masa $m=(248\pm2)\,\mathrm{g}$, el valor central es $248\,\mathrm{g}$. Los extremos del intervalo asociado son
$$
m_{\min}=(248-2)\,\mathrm{g}=246\,\mathrm{g},
\qquad
m_{\max}=(248+2)\,\mathrm{g}=250\,\mathrm{g}.
$$
La amplitud del intervalo es $4\,\mathrm{g}$, es decir, el doble de la incertidumbre absoluta.
:::

## Medidas repetidas

:::definizione{#media titolo="Media aritmética de las medidas"}
Al repetir una medida se pueden obtener lecturas ligeramente distintas. Una serie de $n$ medidas, es decir, una serie que contiene $n$ valores, se puede resumir mediante la **media aritmética**, que se obtiene sumando todos los valores y dividiendo entre su número.

Si $x_1$, $x_2$, hasta $x_n$ indican lecturas de una misma magnitud, la media, que se indica con $\overline{x}$, es
$$
\overline{x}=\frac{x_1+x_2+\cdots+x_n}{n}.
$$
Los puntos suspensivos indican que en la suma se incluyen también los posibles valores intermedios. Tres duraciones de $9{,}8\,\mathrm{s}$, $10{,}0\,\mathrm{s}$ y $10{,}2\,\mathrm{s}$ dan una duración media de $\dfrac{9{,}8+10{,}0+10{,}2}{3}\,\mathrm{s}=10{,}0\,\mathrm{s}$. Las lecturas deben referirse a la misma magnitud en las mismas condiciones y deben estar expresadas en la misma unidad.
:::

:::definizione{#semidispersione titolo="Semidispersión"}
Una forma sencilla de describir la variación entre las lecturas es usar la **semidispersión**, que es la mitad de la diferencia entre la lectura mayor y la menor:
$$
s=\frac{x_{\max}-x_{\min}}{2}.
$$
Aquí, $s$ indica la semidispersión. Para las duraciones $9{,}8\,\mathrm{s}$, $10{,}0\,\mathrm{s}$ y $10{,}2\,\mathrm{s}$, el resultado es $s=0{,}2\,\mathrm{s}$. En un ejercicio introductorio que toma la semidispersión como incertidumbre, el resultado se escribe $(10{,}0\pm0{,}2)\,\mathrm{s}$.

La semidispersión describe solo la amplitud de las lecturas observadas. Repetir una medida puede revelar variabilidad, mientras que un error sistemático puede afectar del mismo modo a todas las lecturas. Una estimación completa de la incertidumbre requiere también información sobre el instrumento y el método.
:::

:::osservazione{titolo="Lecturas idénticas"}
Tres lecturas iguales a $20{,}0\,\mathrm{g}$ tienen una semidispersión nula. Este resultado indica que las lecturas registradas son idénticas. La balanza sigue teniendo sus limitaciones de medida.

Si un problema indica que se use la mayor entre la semidispersión y una incertidumbre instrumental asignada de $0{,}1\,\mathrm{g}$, la incertidumbre se toma igual a $0{,}1\,\mathrm{g}$ y el resultado se escribe $(20{,}0\pm0{,}1)\,\mathrm{g}$. El criterio se indica explícitamente porque no es una regla general para combinar todos los tipos de incertidumbre.
:::

## Comparación de incertidumbres

:::definizione{#incertezza-relativa titolo="Incertidumbre relativa y porcentual"}
Para comparar medidas de magnitudes positivas de distinto tamaño, se considera la incertidumbre en relación con el valor medido. Si $x>0$ es el valor medido y $u$ su incertidumbre absoluta, la **incertidumbre relativa** es
$$
u_r=\frac{u}{x}.
$$
El símbolo $u_r$ indica el cociente. Las unidades del numerador y del denominador son las mismas, por lo que se simplifican. Para expresar el cociente como porcentaje, se multiplica su valor numérico por $100$ y se añade el signo $\%$.

Para $\ell=(50\pm1)\,\mathrm{cm}$, se obtiene $u_r=\dfrac{1}{50}=0{,}02$, es decir, el $2\%$. Una incertidumbre de un centímetro equivale a dos centésimas de la longitud medida.

El cociente no cambia al cambiar la unidad. Expresada en metros, la misma medida es $(0{,}50\pm0{,}01)\,\mathrm{m}$ y da de nuevo $u_r=\dfrac{0{,}01}{0{,}50}=0{,}02$. Tanto el valor medido como su incertidumbre absoluta se han dividido entre cien, por lo que su cociente no cambia.
:::

:::esempio{titolo="La misma incertidumbre absoluta"}
Las medidas $\ell_1=(20\pm1)\,\mathrm{cm}$ y $\ell_2=(100\pm1)\,\mathrm{cm}$ tienen la misma incertidumbre absoluta. Sin embargo, sus incertidumbres relativas son
$$
u_{r,1}=\frac{1}{20}=0{,}05=5\%,
\qquad
u_{r,2}=\frac{1}{100}=0{,}01=1\%.
$$
La segunda medida tiene una **incertidumbre relativa menor** porque el mismo centímetro es una fracción más pequeña del valor medido. Esta comparación se refiere a las incertidumbres indicadas y supone que se han estimado con criterios comparables.
:::

## Redondeo

:::teorema{#arrotondamento titolo="Redondeo de un número"}
Para redondear a una cifra decimal dada, se observa la cifra situada inmediatamente a su derecha. Si esa cifra es menor que $5$, la cifra conservada no cambia. Si es mayor o igual que $5$, la cifra conservada aumenta en una unidad. Las cifras restantes se eliminan. Para los valores situados exactamente a mitad de camino entre dos opciones, el convenio que se usa aquí es redondear los números positivos hacia arriba.

Por ejemplo, $3{,}246$ se redondea a $3{,}25$ a la centésima porque la tercera cifra decimal es $6$. En cambio, $3{,}241$ se redondea a $3{,}24$ porque su tercera cifra decimal es $1$. El símbolo $\approx$ indica que los dos valores son aproximadamente iguales.
:::

:::osservazione{#cifre-misura titolo="Cifras del valor medido y de su incertidumbre"}
En las medidas de este curso, la incertidumbre se suele expresar con una cifra significativa, o con dos cuando así se evita un redondeo excesivo. Las **cifras significativas** son las cifras que expresan la precisión con la que se da un número, empezando por la primera cifra distinta de cero.

El valor medido se redondea a la misma cifra decimal que la incertidumbre indicada. Si el cálculo da una longitud media de $12{,}437\,\mathrm{cm}$ y la incertidumbre se expresa como $0{,}1\,\mathrm{cm}$, se escribe $(12{,}4\pm0{,}1)\,\mathrm{cm}$. Si la incertidumbre asignada es $0{,}05\,\mathrm{cm}$, se escribe en cambio $(12{,}44\pm0{,}05)\,\mathrm{cm}$.

En los pasos intermedios se pueden conservar más cifras para evitar que los redondeos sucesivos modifiquen el resultado final. Las conversiones exactas, como el factor $100$ entre metros y centímetros, no introducen incertidumbre adicional.
:::

## Fórmulas y magnitudes desconocidas

:::definizione{#formula-inversa titolo="Despeje de una fórmula"}
Una **fórmula** expresa una relación entre magnitudes mediante letras. Cada letra representa una magnitud determinada. En la fórmula de la densidad, $\rho=\dfrac{m}{V}$, $m$ es la masa y $V$ es el volumen.

Una **fórmula despejada** expresa la misma relación de forma que da otra magnitud. Para hallar la masa, se multiplican ambos miembros por el volumen:
$$
\rho V=\frac{m}{V}V=m,
\qquad m=\rho V.
$$
Para hallar el volumen cuando la densidad es positiva, se dividen ambos miembros de $\rho V=m$ entre $\rho$ y se obtiene
$$
V=\frac{m}{\rho}.
$$
Estas operaciones son válidas porque el volumen y la densidad considerados son positivos. Este procedimiento permite que una única relación determine cualquiera de las tres magnitudes a partir de las otras dos.
:::

:::esempio{titolo="Cálculo de una altura"}
El área de un rectángulo es $A=bh$. Si se conocen el área $A=18\,\mathrm{m^2}$ y la base $b=6\,\mathrm{m}$, se divide entre la base, que es positiva. Se obtiene
$$
h=\frac{A}{b}=\frac{18\,\mathrm{m^2}}{6\,\mathrm{m}}=3\,\mathrm{m}.
$$
Las unidades son $\mathrm{m^2}$ divididos entre $\mathrm{m}$, por lo que la unidad que queda es el metro. El resultado representa una longitud, como se requiere. Al sustituirlo en la fórmula original se obtiene de nuevo $6\cdot3=18\,\mathrm{m^2}$.
:::

## Proporcionalidad

:::definizione{#proporzionalita-diretta titolo="Magnitudes directamente proporcionales"}
Dos magnitudes positivas son **directamente proporcionales** cuando su cociente se mantiene constante. Si se indican con $x$ e $y$, se escribe
$$
y=kx,
\qquad k=\frac{y}{x},
$$
donde $k$ es la constante de proporcionalidad. Si $x$ se duplica, $y$ también se duplica. Si $x$ se triplica, $y$ también se triplica.

Para un material homogéneo dado en las mismas condiciones, la masa y el volumen son directamente proporcionales. Si la densidad es $2\,\mathrm{g/cm^3}$, a volúmenes de $1$, $2$ y $3\,\mathrm{cm^3}$ les corresponden masas de $2$, $4$ y $6\,\mathrm{g}$. El cociente entre masa y volumen sigue siendo $2\,\mathrm{g/cm^3}$.

::grafico{f="2*x" xmin=0 xmax=4 ymin=0 ymax=8 nomi="V,m" punti="1,2;2,4;3,6" legenda="m=\rho V" titolo="Masa en gramos y volumen en centímetros cúbicos para una densidad $\rho=2\,\mathrm{g/cm^3}$."}
:::

:::definizione{#proporzionalita-inversa titolo="Magnitudes inversamente proporcionales"}
Dos magnitudes positivas son **inversamente proporcionales** cuando su producto se mantiene constante. Se escribe
$$
xy=k,
\qquad y=\frac{k}{x}.
$$
Si $x$ se duplica, $y$ se reduce a la mitad porque el producto debe mantenerse igual. Para rectángulos con un área fija $A=12\,\mathrm{cm^2}$, la base y la altura son inversamente proporcionales. Los pares $b=2\,\mathrm{cm}$, $h=6\,\mathrm{cm}$ y $b=4\,\mathrm{cm}$, $h=3\,\mathrm{cm}$ dan ambos un área de $12\,\mathrm{cm^2}$.

::grafico{f="12/x" xmin=0 xmax=8 ymin=0 ymax=12 nomi="b,h" punti="2,6;4,3;6,2" legenda="h=\dfrac{A}{b}" titolo="Base y altura en centímetros para rectángulos con un área de $12\,\mathrm{cm^2}$."}
:::

## Tablas y gráficas

:::definizione{#grafici titolo="Representación de datos en dos ejes"}
Una tabla recoge pares de valores correspondientes. Una **gráfica cartesiana** representa cada par mediante un punto. El eje horizontal representa la primera magnitud y el eje vertical la segunda. Para situar el punto, se avanza hasta el valor horizontal y después hasta el valor vertical.

Por ejemplo, el par $V=2\,\mathrm{cm^3}$, $m=4\,\mathrm{g}$ se representa mediante el punto de coordenadas $(2,4)$ cuando los ejes usan estas unidades. El nombre de cada magnitud y su unidad hacen legible la gráfica. Las marcas de los dos ejes pueden usar escalas distintas. En cada escala, a incrementos numéricos iguales les corresponden intervalos iguales.
:::

:::osservazione{#retta-con-intercetta titolo="Una recta con un valor inicial"}
Un recipiente vacío tiene una masa de $2\,\mathrm{g}$. Se le añade un líquido de densidad $1\,\mathrm{g/cm^3}$. Si $V$ es el volumen del líquido en centímetros cúbicos, la masa total en gramos aumenta según $m=2+V$. El término $2$ representa la masa ya presente cuando el volumen de líquido es nulo.

La gráfica es una recta que corta el eje vertical en $2$. Para $V=1$, el cociente numérico $\dfrac{m}{V}$ es $3$. Para $V=2$, es $2$. Los cocientes son distintos, por lo que esta relación no es una proporcionalidad directa. En cambio, el aumento de la masa respecto a la masa inicial es directamente proporcional al volumen añadido.

::grafico{f="x+2" xmin=0 xmax=6 ymin=0 ymax=8 nomi="V,m" punti="0,2;1,3;2,4;4,6" legenda="m=m_0+\rho V" titolo="Volumen del líquido en centímetros cúbicos y masa total en gramos para un recipiente de masa $m_0=2\,\mathrm{g}$."}
:::

:::osservazione{titolo="Puntos medidos y relación propuesta"}
Cada punto medido representa un par de valores observados. Una línea entre los puntos representa o bien una forma elegida de unirlos, o bien una relación propuesta para describir los datos. Usar la línea para valores intermedios requiere suponer que la relación se cumple también entre las medidas.

Los pares numéricos $(1,2)$, $(2,4)$ y $(3,6)$ son compatibles con la relación $y=2x$. Suponiendo que se cumpla en el intervalo considerado, a $x=2{,}5$ le corresponde $y=5$. Un conjunto limitado de puntos no demuestra por sí solo que la misma ley se cumpla para todos los valores fuera del intervalo observado.
:::
