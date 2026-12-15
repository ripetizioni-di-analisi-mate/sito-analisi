---
titolo: "Temperatura y dilatación térmica"
sommario: "Equilibrio térmico, escalas de temperatura, dilatación lineal, superficial y volumétrica y lectura de un termómetro."
---

## Equilibrio térmico

:::definizione{#equilibrio titolo="Comparación del estado térmico"}
La **temperatura** de un cuerpo es la magnitud que indica lo caliente o frío que está el cuerpo y se mide con el termómetro. El **calor** es la energía que pasa de un cuerpo a otro porque los dos tienen temperaturas distintas. Se mide en julios ($\mathrm J$).

Dos cuerpos intercambian calor cuando están en contacto o cuando están separados por una pared que deja pasar el calor, como una placa de metal. Una pared que no deja pasar el calor se llama **aislante**. Un sistema está **aislado** cuando no intercambia energía con el exterior. Si en un sistema aislado dos cuerpos parten de temperaturas distintas, el calor pasa por sí solo, es decir, **espontáneamente**, del cuerpo de mayor temperatura al de menor temperatura. Los dos cuerpos están en **equilibrio térmico** cuando cesa el intercambio neto de calor y sus temperaturas coinciden. Entre dos cuerpos separados por una pared aislante, el calor no pasa aunque las temperaturas sean distintas, por lo que en ese caso la ausencia de intercambio no indica que las temperaturas sean iguales.

El **principio cero de la termodinámica** establece que, si dos cuerpos están cada uno en equilibrio térmico con un mismo tercer cuerpo, entonces están en equilibrio térmico entre sí. En la práctica, el tercer cuerpo es un termómetro. Si un termómetro indica $36\,{}^\circ\mathrm C$ primero en una taza y luego en una botella, la taza y la botella tienen por tanto la misma temperatura, incluso sin ponerlas en contacto.

El cuerpo cuya temperatura se mide se llama **muestra**. La lectura del termómetro es la temperatura de la muestra cuando se cumplen dos condiciones. El termómetro ha alcanzado el equilibrio con la muestra. Además, el termómetro intercambia tan poco calor que deja casi invariable la temperatura de la muestra. Esto ocurre si la **capacidad térmica** del termómetro, es decir, la energía necesaria para calentarlo un grado, es pequeña en comparación con la de la muestra. Un **sensor**, es decir, un termómetro electrónico, muy pesado y más frío, sumergido en una gota pequeña, extrae de ella una cantidad apreciable de calor. Por eso la enfría y mide la temperatura final del conjunto formado por la gota y el sensor.
:::

:::esempio{titolo="Estabilización de la lectura"}
Un sensor inicialmente a $20\,{}^\circ\mathrm C$ se sumerge en un baño que se mantiene a $40\,{}^\circ\mathrm C$. Al cabo de unos segundos indica $35\,{}^\circ\mathrm C$. La diferencia entre la temperatura del baño y la del sensor todavía es de $5$ grados, es decir, de $5\,\mathrm K$ (el kelvin, $\mathrm K$, es la unidad de temperatura del Sistema Internacional y una diferencia de un grado Celsius equivale a un kelvin). El sensor está más frío que el baño, por lo que aún recibe energía y su lectura sigue aumentando. Si el baño mantiene su temperatura, la lectura ideal se aproxima cada vez más a $40\,{}^\circ\mathrm C$.

En la gráfica, la lectura parte de $20\,{}^\circ\mathrm C$, aumenta cada vez más despacio y se aproxima a la recta de los $40\,{}^\circ\mathrm C$. Se registra la temperatura del baño cuando la lectura deja de cambiar.

::grafico{f="40-20*exp(-x/4)" punti="0,20,pieno" xmin=0 xmax=24 ymin=15 ymax=45 nomi="t (s),T (°C)" asintoti="y=40" titolo="Una posible evolución de la lectura. La recta a 40 °C indica la temperatura del baño."}
:::

:::osservazione
La temperatura describe el estado térmico de un cuerpo y se mide en kelvin. El calor describe un intercambio de energía y se mide en julios. Un pequeño trozo de metal caliente cede calor a una olla de agua templada aunque contiene mucha menos materia, porque el sentido del intercambio depende únicamente de las temperaturas.

La **energía interna** de un cuerpo es la energía total de las partículas que lo forman. Depende de la temperatura, pero también de la masa y del material. Una bañera y una taza con agua a $40\,{}^\circ\mathrm C$ están en equilibrio térmico y, sin embargo, el agua de la bañera tiene una energía interna mucho mayor porque contiene muchas más partículas. Por tanto, para calcular cuánta energía se intercambia se necesitan otros datos, como las masas y las capacidades térmicas.
:::

## Celsius y kelvin

:::definizione{#scale titolo="La temperatura absoluta"}
En la **escala Celsius**, el cero es la temperatura del hielo en fusión y $100\,{}^\circ\mathrm C$ es aproximadamente la temperatura del agua en ebullición a presión atmosférica. En la **escala absoluta**, o escala Kelvin, la unidad es el **kelvin** ($\mathrm K$) y el cero es el **cero absoluto**, es decir, la temperatura más baja posible. Ningún cuerpo tiene una temperatura inferior, por lo que una temperatura en kelvin nunca es negativa.

Representamos por $t_C$ el valor numérico de la temperatura en la escala Celsius, expresado en grados Celsius, y por $T$ el valor en la escala absoluta, expresado en kelvin. La letra $C$ escrita en la parte inferior, llamada **subíndice**, hace referencia a la escala Celsius. La conversión entre valores numéricos es
$$
T=t_C+273{,}15,\qquad t_C=T-273{,}15.
$$
El término $273{,}15$ es la distancia entre los dos ceros. Por ejemplo, $0\,{}^\circ\mathrm C$ corresponde a $273{,}15\,\mathrm K$, mientras que $0\,\mathrm K$ corresponde a $-273{,}15\,{}^\circ\mathrm C$. Para escribir una temperatura absoluta se utiliza el símbolo $\mathrm K$ sin el signo de grado, como en $300\,\mathrm K$.
:::

::::teorema{#intervalli titolo="Equivalencia de los intervalos"}
La **variación de temperatura** es la temperatura final menos la inicial, $\Delta T=T_f-T_i$. La letra griega $\Delta$ (*delta* mayúscula) indica una variación y los subíndices $i$ y $f$ corresponden a los valores inicial y final. Si $\Delta T>0$, el cuerpo se calienta y si $\Delta T<0$, se enfría.

Un aumento de un grado Celsius es un aumento de un kelvin. Por tanto, para calcular $\Delta T$ se pueden restar los dos valores en grados Celsius o los dos en kelvin, siempre que ambos estén en la misma escala. Por ejemplo, el paso de $-8\,{}^\circ\mathrm C$ a $12\,{}^\circ\mathrm C$ equivale a $12-(-8)=20\,\mathrm K$.

En la gráfica de $T$ en función de $t_C$, los puntos señalados distan $20$ en horizontal y $20$ en vertical. Por tanto, la recta tiene una **pendiente** de $1$ (la pendiente es el aumento vertical dividido entre el aumento horizontal) y corta el eje vertical en $273{,}15\,\mathrm K$.

:::dimostrazione
Se escriben las dos temperaturas en kelvin mediante la fórmula de conversión y se restan.
$$
\begin{aligned}
\Delta T&=(t_{C,f}+273{,}15)-(t_{C,i}+273{,}15)\\[6pt]
        &=t_{C,f}-t_{C,i}.
\end{aligned}
$$
El número $273{,}15$ aparece una vez con signo positivo y otra con signo negativo, por lo que los términos constantes se anulan. Así pues, la equivalencia se refiere a los intervalos, mientras que los valores de una misma temperatura difieren en $273{,}15$.
:::
::::

::grafico{f="x+273.15" punti="-20,253.15,pieno;0,273.15,pieno;20,293.15,pieno" xmin=-30 xmax=30 ymin=240 ymax=308 nomi="t_C (°C),T (K)" titolo="Los puntos señalados están separados por 20 unidades en ambos ejes. La ordenada en el origen es 273,15 K."}

:::attenzione
Un cociente entre temperaturas solo tiene significado físico si se utilizan los valores absolutos. Al pasar de $10\,{}^\circ\mathrm C$ a $20\,{}^\circ\mathrm C$, la temperatura aumenta en $10\,\mathrm K$. El cociente $\dfrac{20}{10}=2$ podría llevar a pensar que la temperatura se ha duplicado. En kelvin, las dos temperaturas son $283{,}15\,\mathrm K$ y $293{,}15\,\mathrm K$ y el cociente entre los dos valores absolutos es $\dfrac{293{,}15}{283{,}15}\simeq1{,}035$ (el símbolo $\simeq$ se lee «aproximadamente igual a»). Por tanto, la temperatura absoluta aumenta alrededor de un $3{,}5\%$.
:::

:::esempio{#taratura-termometro titolo="Calibración de un sensor con dos referencias"}
**Calibrar** un instrumento significa asociar a cada lectura el valor verdadero mediante muestras cuya temperatura se conoce. Un sensor da un número $r$ en **divisiones**, es decir, en marcas de su escala. Entre dos temperaturas de referencia se supone que la lectura se describe mediante la relación afín $r=at_C+b$. La gráfica de una relación **afín** es una recta en la que $a$ es la pendiente, es decir, las divisiones adicionales por cada grado, y $b$ es el término independiente, es decir, la lectura a $0\,{}^\circ\mathrm C$. Para hallar $a$ y $b$ se espera a que el sensor alcance el equilibrio en cada baño y después se registra el par de valores de temperatura y lectura.

| Baño o muestra | Temperatura (°C) | Lectura (div.) |
| --- | ---: | ---: |
| Referencia fría | 0 | 6 |
| Referencia caliente | 100 | 86 |
| Muestra | por determinar | 46 |

La referencia fría está a $0\,{}^\circ\mathrm C$. Al sustituir $t_C=0$ en la relación se obtiene $r=b$, por lo que $b=6$. Entre las dos referencias, la lectura aumenta $86-6=80$ divisiones mientras que la temperatura aumenta $100$ grados, por lo que se obtienen $a=\dfrac{80}{100}=0{,}80$ divisiones por grado. Para calcular la temperatura de la muestra se resta primero el término constante de su lectura y luego se divide entre la pendiente.
$$
t_C=\dfrac{46-6}{0{,}80}=50.
$$
La muestra está a $50\,{}^\circ\mathrm C$. El valor de $r$ está a medio camino entre $6$ y $86$, por lo que el punto correspondiente está a medio camino entre las dos temperaturas de referencia. Una tercera medida a temperatura conocida, tomada dentro del intervalo, sirve para comprobar si el instrumento sigue realmente una recta.

En una diferencia entre lecturas se elimina $b$, mientras que permanece el factor $a$. Por tanto, una variación de $\Delta r$ divisiones corresponde a $\Delta T=\dfrac{\Delta r}{a}$. Por el mismo motivo, un **error de cero**, que desplaza todas las lecturas en la misma cantidad, no modifica las diferencias. Si un termómetro indica siempre $2\,{}^\circ\mathrm C$ más que el valor verdadero, las lecturas $14\,{}^\circ\mathrm C$ y $23\,{}^\circ\mathrm C$ corresponden igualmente a un aumento real de $9\,\mathrm K$. En cambio, para corregir una sola lectura se resta el error, por lo que la temperatura verdadera es $14-2=12\,{}^\circ\mathrm C$.
::grafico{f="0.8*x+6" xmin=-7 xmax=108 ymin=0 ymax=95 punti="0,6,pieno;50,46,pieno;100,86,pieno" segmenti="0,46,50,46;50,0,50,46" nomi="t_C (°C),r (div.)" titolo="La lectura 46 se encuentra a medio camino entre las dos referencias y corresponde a 50 °C"}
:::

## Dilatación lineal

:::teorema{#lineare titolo="La variación de longitud"}
Cuando un cuerpo se calienta, sus dimensiones suelen aumentar. El fenómeno se llama **dilatación térmica**. Consideramos una barra **libre**, es decir, con los extremos sin bloquear, **uniforme**, es decir, del mismo material en todos sus puntos, y a la misma temperatura en todos ellos. Representamos por $L_0$ la longitud inicial (el subíndice $0$ indica el valor inicial) y por $\Delta T$ la variación de temperatura. Para pequeñas deformaciones, es decir, cuando la longitud de la barra cambia en una fracción pequeña, y para un coeficiente de dilatación $\alpha$ aproximadamente constante en el intervalo, la variación de longitud $\Delta L=L-L_0$ es
$$
\Delta L\simeq\alpha L_0\Delta T,\qquad L\simeq L_0(1+\alpha\Delta T).
$$
La letra griega $\alpha$ (*alfa*) es el **coeficiente de dilatación lineal** del material. Por tanto, el alargamiento es **directamente proporcional** tanto a $L_0$ como a $\Delta T$, es decir, se duplica si se duplica $L_0$ o si se duplica $\Delta T$.

La **variación relativa** $\dfrac{\Delta L}{L_0}$ es la variación dividida entre la longitud inicial. Al dividir la fórmula entre $L_0$ se obtiene $\dfrac{\Delta L}{L_0}\simeq\alpha\Delta T$, por lo que el coeficiente $\alpha$ representa la variación relativa de longitud por kelvin. La variación relativa carece de unidades porque es un cociente entre dos longitudes. Por eso la unidad de $\alpha$ es $\mathrm{K^{-1}}$, que se lee «kelvin elevado a menos uno» y significa «por kelvin».

Para $\alpha>0$, que es el caso más habitual, el enfriamiento da $\Delta T<0$ y produce una contracción, es decir, $\Delta L<0$. Algunos materiales presentan, en determinados intervalos de temperatura, $\alpha<0$ y en esos intervalos el calentamiento los acorta. Si los extremos están bloqueados, la **restricción**, es decir, lo que impide el movimiento, dificulta la dilatación y surgen fuerzas internas en la barra. La fórmula determina entonces la variación que experimentaría la barra libre a la misma temperatura.
:::

:::esempio{titolo="Cálculo del coeficiente a partir de dos medidas"}
A $20\,{}^\circ\mathrm C$ una barra mide $1{,}0000\,\mathrm m$. A $70\,{}^\circ\mathrm C$ mide $1{,}0006\,\mathrm m$. Por tanto, $\Delta T=70-20=50\,\mathrm K$ y $\Delta L=1{,}0006-1{,}0000=0{,}0006\,\mathrm m$. Al dividir el alargamiento relativo entre el intervalo de temperatura se obtiene
$$
\alpha\simeq \frac{0{,}0006\,\mathrm m}{1{,}0000\,\mathrm m\cdot50\,\mathrm K}
=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}.
$$
En la gráfica, $\Delta L$ se expresa en milímetros. La recta pasa por el origen y por el punto $A$, de coordenadas $50\,\mathrm K$ y $0{,}6\,\mathrm{mm}$, por lo que su pendiente es $\dfrac{0{,}6}{50}=0{,}012\,\mathrm{mm}$ por kelvin. Esta pendiente vale $\alpha L_0$, de modo que $\alpha$ se obtiene dividiendo la pendiente entre la longitud inicial expresada en milímetros, $\dfrac{0{,}012}{1000}=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$.

Si el instrumento solo distingue milímetros enteros, es decir, si tiene divisiones de un milímetro, las dos longitudes difieren en menos de una división de la escala y el instrumento no las distingue. Para estimar el coeficiente con precisión se puede utilizar una barra más larga, que se alarga más, o un instrumento que distinga variaciones menores.

::grafico{f="0.012*x" punti="50,0.6,pieno,A" xmin=-14 xmax=56 ymin=-0.2 ymax=0.9 nomi="ΔT (K),ΔL (mm)" titolo="La pendiente es de 0,012 mm por kelvin. Para obtener el coeficiente se divide la pendiente entre la longitud inicial expresada en milímetros."}
:::

:::esempio{#tratti-temperature titolo="Una barra con dos zonas térmicas"}
Una barra libre está formada por dos tramos del mismo material, con $\alpha=2\cdot10^{-5}\,\mathrm{K^{-1}}$, dispuestos **en serie**, es decir, uno a continuación del otro sobre la misma línea. El primer tramo mide $0{,}60\,\mathrm m$ y se calienta uniformemente $40\,\mathrm K$. El segundo mide $1{,}40\,\mathrm m$ y se calienta $10\,\mathrm K$. En este modelo se desprecia la zona de transición entre los dos tramos. La longitud total es la suma de las longitudes de los tramos, por lo que el alargamiento total es la suma de los alargamientos respectivos. Al sacar el factor común $\alpha$ se tiene
$$
\begin{aligned}
\Delta L
&\simeq \alpha\big[(0{,}60\,\mathrm m)(40\,\mathrm K)
                 +(1{,}40\,\mathrm m)(10\,\mathrm K)\big]\\[6pt]
&=0{,}00076\,\mathrm m=0{,}76\,\mathrm{mm}.
\end{aligned}
$$
La suma $(0{,}60)(40)+(1{,}40)(10)$ vale $24+14=38\,\mathrm{m\,K}$. Dividida entre la longitud total de $2{,}00\,\mathrm m$, da una variación media de $19\,\mathrm K$ ponderada según las longitudes, es decir, una media en la que cada tramo cuenta en proporción a su longitud. Los dos tramos tienen longitudes distintas, por lo que la media simple entre $40$ y $10\,\mathrm K$, que vale $25\,\mathrm K$, daría a ambos el mismo peso y sobreestimaría el alargamiento, que resultaría ser de $1{,}00\,\mathrm{mm}$.
::grafico{linee="0,40 0.6,40;0.6,10 2,10" segmenti="0.6,0,0.6,40" punti="0,40,pieno;2,10,pieno" xmin=0 xmax=2.2 ymin=0 ymax=47 nomi="x (m),ΔT (K)" etichette="0.06,43,Tramo 1;0.95,14,Tramo 2;0.56,2.5,0,60 m" titolo="El tramo más caliente es también el más corto. La media tiene en cuenta la longitud de cada tramo"}
:::

:::esempio{#coefficiente-intervallo titolo="Comparación de dos intervalos para el mismo material"}
Una barra libre que mide $2{,}00\,\mathrm m$ a $20\,{}^\circ\mathrm C$ se alarga $0{,}40\,\mathrm{mm}$ entre $20$ y $40\,{}^\circ\mathrm C$. Entre $40$ y $80\,{}^\circ\mathrm C$ aumenta otros $0{,}96\,\mathrm{mm}$. La **pendiente media** en un intervalo es el alargamiento dividido entre el aumento de temperatura. Si ambas variaciones se refieren a la misma longitud inicial, la pendiente media del primer intervalo es $\dfrac{0{,}40}{20}=0{,}020\,\mathrm{mm/K}$ y la del segundo es $\dfrac{0{,}96}{40}=0{,}024\,\mathrm{mm/K}$. Al dividir entre $2000\,\mathrm{mm}$ se estiman coeficientes medios de $1{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$ y $1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$.

La suma de los dos incrementos da $1{,}36\,\mathrm{mm}$. Si se mantuviera la primera pendiente durante los $60\,\mathrm K$ completos, se obtendría $0{,}020\cdot60=1{,}20\,\mathrm{mm}$. La diferencia de $0{,}16\,\mathrm{mm}$ debe compararse con la **incertidumbre** de las medidas, es decir, con el error máximo que puede cometer el instrumento. Si la desviación es apreciable respecto a esa incertidumbre, los datos requieren pendientes distintas en los dos intervalos. De igual modo, si los puntos medidos de $\Delta L$ en función de $\Delta T$ forman una curva, un único coeficiente solo describe bien intervalos estrechos. Una pendiente media estimada a partir de dos puntos describe el intervalo entre esos puntos. Para utilizarla fuera de él hay que comprobar que el material mantenga un comportamiento similar. Si el sensor de desplazamiento tiene un error de cero, el alargamiento es la lectura final menos la inicial.
:::

:::osservazione{#variazione-relativa titolo="De la variación relativa a la medida"}
Si dos barras libres del mismo material experimentan el mismo cambio de temperatura, tienen la misma variación relativa $\alpha\Delta T$. El producto por la longitud inicial convierte la fracción en la medida efectiva. Por ejemplo, una variación relativa del $0{,}1\%$, es decir, $0{,}001$, sobre $0{,}50\,\mathrm m$ da $0{,}001\cdot0{,}50\,\mathrm m=0{,}50\,\mathrm{mm}$, mientras que sobre $2{,}00\,\mathrm m$ da $2{,}00\,\mathrm{mm}$. El cociente entre los alargamientos vale $\dfrac{2{,}00}{0{,}50}=4$ y coincide con el cociente entre las longitudes. Por tanto, el porcentaje depende únicamente del material y de $\Delta T$ y es independiente de las dimensiones de la muestra.
:::

## Un ejemplo de dilatación

:::esempio{#esempio titolo="Una barra metálica"}
Una barra libre de longitud $2{,}00\,\mathrm m$ tiene $\alpha=12\cdot10^{-6}\,\mathrm{K^{-1}}$ y se calienta $50\,\mathrm K$. Como la longitud inicial está en metros, al multiplicar se obtiene una variación en metros. Para compararla con la anchura de una **junta**, es decir, del espacio que se deja libre entre la barra y un obstáculo, también se expresa en milímetros multiplicando por $1000$.
$$
\begin{aligned}
\Delta L&\simeq(12\cdot10^{-6})\cdot2{,}00\cdot50\,\mathrm m\\[6pt]
        &=0{,}0012\,\mathrm m=1{,}2\,\mathrm{mm},\\[6pt]
L&\simeq2{,}0012\,\mathrm m.
\end{aligned}
$$
La recta de la gráfica tiene una pendiente de $\alpha L_0=12\cdot10^{-6}\cdot2000\,\mathrm{mm}=0{,}024\,\mathrm{mm}$ por kelvin. El punto de la derecha tiene abscisa $50\,\mathrm K$ y ordenada $1{,}2\,\mathrm{mm}$. Al prolongar la recta hasta $\Delta T=-25\,\mathrm K$, es decir, hasta un enfriamiento de $25\,\mathrm K$, se lee $\Delta L=-0{,}6\,\mathrm{mm}$, que es una contracción de $0{,}6\,\mathrm{mm}$. Los puntos por encima del eje horizontal indican un alargamiento y los situados por debajo, una contracción. La estimación es válida mientras el material permanezca en el mismo intervalo en que $\alpha$ es aproximadamente constante.

::grafico{f="0.024*x" punti="50,1.2,pieno; -25,-0.6,pieno" xmin=-40 xmax=65 ymin=-1 ymax=2 nomi="ΔT (K),ΔL (mm)" titolo="Para la barra del ejemplo, el desplazamiento respecto al origen indica alargamiento o contracción."}
:::

:::esempio{titolo="Comparación con el espacio libre"}
Si la misma barra tiene delante de un extremo una junta de anchura $0{,}96\,\mathrm{mm}$ y el otro extremo permanece fijo, la junta se cierra cuando el alargamiento es igual a su anchura, es decir, cuando $\Delta L=0{,}96\,\mathrm{mm}$. La pendiente de la gráfica es $0{,}024\,\mathrm{mm/K}$. Por tanto, la junta se cierra para $\Delta T\simeq \dfrac{0{,}96}{0{,}024}\,\mathrm K=40\,\mathrm K$. Más allá de esta variación, la barra toca el obstáculo y deja de estar libre, por lo que el modelo de barra libre deja de ser válido.
:::

:::esempio{#giunto-due-barre titolo="Una junta que se estrecha por ambos lados"}
Dos barras **colineales**, es decir, alineadas sobre la misma recta, están fijadas únicamente por sus extremos exteriores. Entre los extremos interiores queda una junta de $1{,}60\,\mathrm{mm}$. La barra izquierda mide $1{,}50\,\mathrm m$ y tiene $\alpha_s=2{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$. La derecha mide $1{,}00\,\mathrm m$ y tiene $\alpha_d=1{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$. Si ambas se calientan $\Delta T$, mientras la junta permanezca abierta cada una se alarga hacia la otra. Por cada kelvin, la barra izquierda avanza $2{,}0\cdot10^{-5}\cdot1500\,\mathrm{mm}=0{,}030\,\mathrm{mm}$ y la derecha $1{,}0\cdot10^{-5}\cdot1000\,\mathrm{mm}=0{,}010\,\mathrm{mm}$. Así, la suma de los dos desplazamientos vale $0{,}040\,\mathrm{mm}$ por kelvin y es lo que se estrecha la junta por cada kelvin. El primer contacto se produce cuando el estrechamiento es igual a la anchura inicial, es decir, para
$$
\Delta T\simeq\dfrac{1{,}60\,\mathrm{mm}}{0{,}040\,\mathrm{mm/K}}=40\,\mathrm K.
$$
A esa temperatura, la barra izquierda avanza $0{,}030\cdot40=1{,}20\,\mathrm{mm}$ y la derecha $0{,}010\cdot40=0{,}40\,\mathrm{mm}$. Por tanto, el contacto se produce más cerca del lado derecho de la abertura inicial. En la gráfica, la anchura de la junta disminuye en línea recta hasta llegar a cero para $40\,\mathrm K$. Después del contacto, el modelo solo describe las tendencias de dilatación libre. Para hallar las fuerzas se necesitan datos sobre las barras y las restricciones.
::grafico{linee="0,1.6 40,0" xmin=0 xmax=45 ymin=0 ymax=2 punti="0,1.6,pieno;40,0,pieno" segmenti="20,0,20,0.8" nomi="ΔT (K),hueco (mm)" titolo="El tramo dibujado termina en el primer contacto entre los dos extremos"}
:::

## Superficies, volúmenes y orificios

::::teorema{#volume titolo="Dilatación de un sólido isótropo"}
Un sólido es **isótropo** cuando se dilata en la misma proporción en todas las direcciones. Si se toma $\varepsilon=\alpha\Delta T$ (la letra griega $\varepsilon$ se lee *épsilon*), $\varepsilon$ es la variación relativa de cada longitud y cada longitud se multiplica por un factor aproximadamente igual a $1+\varepsilon$. El área inicial $A_0$ y el volumen inicial $V_0$ cambian en primera aproximación según
$$
\Delta A\simeq2\alpha A_0\Delta T,\qquad
\Delta V\simeq3\alpha V_0\Delta T.
$$
El número $2\alpha$ se llama coeficiente de dilatación superficial. El número $3\alpha$ se llama **coeficiente de dilatación volumétrica** y se representa por $\beta$ (*beta*), por lo que para un sólido isótropo $\beta\simeq3\alpha$ y $\alpha\simeq\dfrac{\beta}{3}$. Para $\alpha=2{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$, el coeficiente superficial vale $4{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$ y $\beta\simeq6{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$.

Estas fórmulas requieren que $|\varepsilon|\ll1$, es decir, que el **módulo** de $\varepsilon$, su valor sin signo, sea mucho menor que $1$. En la gráfica de las variaciones relativas en función de $\varepsilon$, la recta del volumen tiene pendiente $3$ y sube más deprisa que la del área, que tiene pendiente $2$.

:::dimostrazione
Se considera un rectángulo de área $A_0$. Los dos lados del rectángulo se multiplican por $1+\varepsilon$, por lo que el área se multiplica por $(1+\varepsilon)^2$. Por tanto, la variación relativa del área es
$$
(1+\varepsilon)^2-1=1+2\varepsilon+\varepsilon^2-1=2\varepsilon+\varepsilon^2.
$$
El producto de las tres dimensiones de un paralelepípedo se multiplica por $(1+\varepsilon)^3=1+3\varepsilon+3\varepsilon^2+\varepsilon^3$, por lo que su variación relativa es $(1+\varepsilon)^3-1=3\varepsilon+3\varepsilon^2+\varepsilon^3$. Para pequeñas deformaciones, los términos cuadráticos y cúbicos son despreciables frente a los lineales. Por ejemplo, con $\varepsilon=0{,}001$ se tiene $\varepsilon^2=0{,}000001$. Si se conservan solo los términos con $\varepsilon$ elevado a la primera potencia, es decir, **a primer orden**, quedan $2\varepsilon$ y $3\varepsilon$. Los factores $2$ y $3$ corresponden al número de direcciones que contribuyen al producto, dos para el área y tres para el volumen.
:::
::::

::grafico{f="2*x;3*x" xmin=0 xmax=0.006 ymin=0 ymax=0.021 nomi="ε,ΔA/A₀ o ΔV/V₀" legenda="\Delta A/A_0 = 2\varepsilon;\Delta V/V_0 = 3\varepsilon" titolo="En el modelo de pequeñas deformaciones, la variación relativa de volumen aumenta más deprisa que la del área."}

:::esempio{#foro titolo="Ensanchamiento de un orificio"}
Un orificio circular tiene un diámetro de $20\,\mathrm{mm}$ en una placa de aluminio aislada, es decir, libre de restricciones. Con $\alpha=2{,}4\cdot10^{-5}\,\mathrm{K^{-1}}$ y $\Delta T=50\,\mathrm K$ el diámetro aumenta en $2{,}4\cdot10^{-5}\cdot20\cdot50\,\mathrm{mm}=0{,}024\,\mathrm{mm}$. Todas las distancias entre puntos del borde se multiplican por el mismo factor $1+\varepsilon$, por lo que la distancia entre dos puntos diametralmente opuestos aumenta y el orificio se ensancha. Se puede suponer que se rellena el orificio con un disco del mismo material y aplicar al disco el modelo de dilatación libre porque el borde del disco coincide con el borde del orificio.

Por el mismo motivo, el orificio conserva su forma. Un orificio elíptico sigue siendo una elipse con las mismas proporciones. Por tanto, al calentar la placa, un pasador que entraba con dificultad en el orificio pasa más fácilmente.
:::

:::osservazione{#direzioni-distinte titolo="Cuando las dos direcciones cambian de manera distinta"}
El factor $2$ de la dilatación superficial se aplica cuando las dos direcciones tienen la misma variación relativa. En un **cristal**, los átomos están dispuestos en filas regulares y en algunos cristales la dilatación es distinta según la dirección. Si en un rectángulo alineado con dos direcciones de un cristal el primer lado aumenta en una fracción $\varepsilon_x$ y el segundo en $\varepsilon_y$, el área evoluciona según
$$
\dfrac{\Delta A}{A_0}=(1+\varepsilon_x)(1+\varepsilon_y)-1
=\varepsilon_x+\varepsilon_y+\varepsilon_x\varepsilon_y .
$$
Para $\varepsilon_x=0{,}002$ y $\varepsilon_y=0{,}001$ el resultado es $1{,}002\cdot1{,}001-1=0{,}003002$. A primer orden se obtiene $\varepsilon_x+\varepsilon_y=0{,}003$, es decir, $0{,}3\%$. La diferencia entre los dos resultados es el producto de los dos pequeños alargamientos relativos, $0{,}002\cdot0{,}001=0{,}000002$.

Si una dirección estuviera restringida y mantuviera una longitud fija, su contribución sería cero. Por ejemplo, en un paralelepípedo que se alarga en una fracción $\varepsilon$ en una sola dirección, con las otras dos bloqueadas, el volumen cambia en la fracción $\varepsilon$. Por eso se utilizan las deformaciones permitidas por las restricciones y, cuando las direcciones se comportan de forma distinta, se considera cada lado por separado.
:::

## Líquidos y dilatación aparente

:::osservazione{#apparente titolo="El recipiente también se dilata"}
Un líquido adopta la forma del recipiente, por lo que en los líquidos solo se estudia la variación de volumen y se utiliza el coeficiente volumétrico $\beta$. A presión constante y en un intervalo en el que $\beta$ mantiene aproximadamente el mismo valor, el modelo es $\Delta V\simeq\beta V_0\Delta T$. La **presión** es la fuerza que recibe el líquido por cada unidad de superficie y aquí se mantiene igual a la atmosférica.

El recipiente tiene una **marca**, es decir, una señal en la pared, y la **capacidad hasta la marca** es el volumen interior por debajo de esa señal. Supongamos que al principio el líquido ocupa el volumen $V_0$ hasta la marca y que el recipiente y el líquido experimentan la misma variación de temperatura. El volumen del líquido aumenta en $\beta_{\mathrm{liq}}V_0\Delta T$. El recipiente también se dilata, por lo que la capacidad hasta la marca también cambia en $\beta_{\mathrm{rec}}V_0\Delta T$. Los subíndices «liq» y «rec» indican líquido y recipiente. Si el recipiente está libre de restricciones, la diferencia entre el volumen del líquido y la capacidad hasta la marca, expresada como volumen a primer orden, se llama **dilatación aparente**.
$$
\Delta V_{\mathrm{app}}\simeq
(\beta_{\mathrm{liq}}-\beta_{\mathrm{rec}})V_0\Delta T.
$$
Las dos variaciones deben restarse porque el nivel de referencia del recipiente se desplaza. La diferencia $\beta_{\mathrm{liq}}-\beta_{\mathrm{rec}}$ se llama coeficiente aparente $\beta_{\mathrm{app}}$. Para un recipiente isótropo de coeficiente lineal $\alpha_{\mathrm{rec}}$ se tiene $\beta_{\mathrm{rec}}\simeq3\alpha_{\mathrm{rec}}$.

Si los coeficientes coinciden, el nivel leído sigue siendo el mismo aunque los volúmenes hayan cambiado. Si $\beta_{\mathrm{rec}}$ es mayor que $\beta_{\mathrm{liq}}$, el nivel del líquido baja por debajo de la marca. En un termómetro de líquido, $\beta_{\mathrm{liq}}$ es mayor que $\beta_{\mathrm{rec}}$, por lo que la dilatación aparente es positiva y la columna sube cuando el termómetro se calienta.
:::

:::esempio{titolo="Un líquido en un recipiente graduado"}
Para $V_0=200\,\mathrm{mL}$, $\Delta T=40\,\mathrm K$, $\beta_{\mathrm{liq}}=7\cdot10^{-4}\,\mathrm{K^{-1}}$ y $\beta_{\mathrm{rec}}=3\cdot10^{-5}\,\mathrm{K^{-1}}$ se calculan las dos variaciones y su diferencia.
$$
\begin{aligned}
\Delta V_{\mathrm{liq}}&\simeq(7\cdot10^{-4})\cdot200\cdot40\,\mathrm{mL}=5{,}6\,\mathrm{mL}\\[6pt]
\Delta V_{\mathrm{rec}}&\simeq(3\cdot10^{-5})\cdot200\cdot40\,\mathrm{mL}=0{,}24\,\mathrm{mL}\\[6pt]
\Delta V_{\mathrm{app}}&\simeq(5{,}6-0{,}24)\,\mathrm{mL}=5{,}36\,\mathrm{mL}.
\end{aligned}
$$
El líquido se expande $5{,}6\,\mathrm{mL}$. La capacidad del recipiente hasta la marca original aumenta en $0{,}24\,\mathrm{mL}$. Por tanto, la diferencia observada es $5{,}36\,\mathrm{mL}$. La gráfica representa la variación real del líquido, la del recipiente y la aparente mediante tres rectas que pasan por el origen con distintas pendientes. Para $40\,\mathrm K$, el segmento vertical entre el punto del líquido y el del recipiente mide la dilatación aparente.

::grafico{f="0.14*x;0.006*x;0.134*x" punti="40,5.6,pieno;40,0.24,pieno" segmenti="40,0.24,40,5.6" xmin=0 xmax=48 ymin=-1.05 ymax=7 nomi=",ΔV (mL)" etichette="42,-.85,ΔT (K)" legenda="\text{líquido};\mathrm{recipiente};\mathrm{aparente}" titolo="Para 40 K las variaciones son de 5,6 mL para el líquido y de 0,24 mL para el recipiente. La curva aparente da la diferencia."}
:::

:::esempio{#trabocco titolo="Cuando el líquido alcanza el borde"}
Un recipiente tiene una capacidad inicial de $102\,\mathrm{mL}$ hasta el **borde**, es decir, hasta su extremo superior, y contiene $100\,\mathrm{mL}$ de líquido. Por tanto, quedan $2\,\mathrm{mL}$ de espacio libre. Tras un calentamiento de $40\,\mathrm K$, la capacidad aumenta en $0{,}40\,\mathrm{mL}$ y pasa a ser $102{,}40\,\mathrm{mL}$. El volumen del líquido aumentaría en $3{,}60\,\mathrm{mL}$, por lo que a esa temperatura ocuparía $103{,}60\,\mathrm{mL}$ si permaneciera todo en el recipiente. Por tanto, el volumen que **rebosa**, es decir, que sale por el borde, referido a la temperatura final, vale $103{,}60-102{,}40=1{,}20\,\mathrm{mL}$.

Se comparan directamente los dos volúmenes en caliente porque al principio la capacidad hasta el borde y el volumen del líquido son distintos. El mismo cálculo puede partir del espacio libre inicial de $2\,\mathrm{mL}$. Para alcanzar el borde, el líquido debe ocupar ese espacio y otros $0{,}40\,\mathrm{mL}$ producidos por la dilatación del recipiente, es decir, $2{,}40\,\mathrm{mL}$ en total. De los $3{,}60\,\mathrm{mL}$ de expansión libre del líquido quedan $3{,}60-2{,}40=1{,}20\,\mathrm{mL}$ por encima del borde. Las rectas de la gráfica suben $0{,}09$ y $0{,}01\,\mathrm{mL}$ por kelvin, por lo que se cortan tras un aumento de $\dfrac{2}{0{,}09-0{,}01}=25\,\mathrm K$, en $102{,}25\,\mathrm{mL}$, y a partir de ahí el líquido rebosa.
::grafico{f="100+0.09*x;102+0.01*x" xmin=0 xmax=46 ymin=99 ymax=105 punti="25,102.25,pieno;40,103.6,pieno;40,102.4,pieno" segmenti="40,102.4,40,103.6" nomi="ΔT (K),V (mL)" legenda="\text{líquido sin pérdidas};\text{capacidad hasta el borde}" titolo="En la primera intersección, el líquido alcanza el borde. Para 40 K, la diferencia vertical vale 1,20 mL"}
:::

:::attenzione{#acqua-anomala titolo="El intervalo entre 0 y 4 °C"}
A presión atmosférica, el agua líquida se contrae cuando se calienta desde $0\,{}^\circ\mathrm C$ hasta aproximadamente $4\,{}^\circ\mathrm C$, es decir, su volumen disminuye. La **densidad** es la masa dividida entre el volumen, $\rho=\dfrac mV$ (la letra griega $\rho$ se lee *rho*). Como la masa permanece constante y el volumen disminuye, la densidad aumenta. Por encima de $4\,{}^\circ\mathrm C$, el agua se dilata y la densidad vuelve a disminuir al aumentar la temperatura. Por tanto, a unos $4\,{}^\circ\mathrm C$, el volumen de una masa fija de agua es mínimo y la densidad es máxima. Un único coeficiente positivo y constante no puede describir ambos intervalos.
:::

:::osservazione{#modello-acqua titolo="Elección del intervalo para un coeficiente"}
Para el agua líquida a presión atmosférica, el volumen disminuye de $1$ a $3\,{}^\circ\mathrm C$, por lo que un coeficiente estimado en ese intervalo es negativo. Entre $5$ y $8\,{}^\circ\mathrm C$ el volumen aumenta y el coeficiente estimado es positivo. Una medición realizada solo en los extremos de un intervalo que incluye $4\,{}^\circ\mathrm C$ da el cambio total. Por ejemplo, el volumen a $2\,{}^\circ\mathrm C$ y el volumen a $6\,{}^\circ\mathrm C$ son casi iguales, aunque entre las dos temperaturas el volumen primero disminuye y luego vuelve a aumentar. En cambio, un punto intermedio cerca de $4\,{}^\circ\mathrm C$ permite detectar la inversión. En la gráfica, la ordenada no tiene escala numérica. La curva desciende hasta el mínimo a $4\,{}^\circ\mathrm C$ y luego vuelve a subir, y las dos pendientes solo muestran cómo cambia el signo de la variación de volumen.
::grafico{assi=0 unicolore=1 curve="t,(t-4)^2/5+1.1,0,8" xmin=-1 xmax=9 ymin=0 ymax=6 vettori="0,0.6,8.7,0.6,;0,0.6,0,5.4," punti="4,1.1,pieno" segmenti="4,.6,4,1.1" etichette="4.1,.34,4 °C;5.35,.33,temperatura;0.17,5.2,volumen" titolo="Evolución cualitativa del volumen de una masa fija de agua líquida a presión atmosférica"}
:::
