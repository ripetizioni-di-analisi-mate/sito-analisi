---
titolo: "Medidas, incertidumbres y vectores"
sommario: "Conversiones y densidad, análisis dimensional, intervalos de medida, componentes y productos de vectores."
---

## Magnitudes y unidades

:::definizione{#unita titolo="Medir una magnitud"}
Una **magnitud** es una propiedad reproducible de un cuerpo, es decir, que puede volver a medirse con el mismo resultado, como una longitud, una masa o un tiempo. Medirla significa compararla con una **unidad de medida**, una magnitud del mismo tipo elegida como referencia. La expresión $\ell=2{,}40\,\mathrm{m}$ indica que la longitud $\ell$ es $2{,}40$ veces el metro. La misma longitud es $240\,\mathrm{cm}$, porque un metro contiene $100$ centímetros. El número cambia, mientras que el producto del número por la unidad describe la misma longitud.

En el **Sistema Internacional** (SI), adoptado en todo el mundo científico, las unidades de longitud, masa y tiempo son el metro ($\mathrm m$), el kilogramo ($\mathrm{kg}$) y el segundo ($\mathrm s$). Una magnitud es **compuesta** cuando su unidad se forma combinando otras unidades, como el área en $\mathrm{m^2}$ o la velocidad en $\mathrm{m/s}$. Para cambiar su unidad se aplica el **factor de conversión**, es decir, el número por el que se multiplica, a cada unidad que la compone. Un centímetro cuadrado es el área de un cuadrado de lado $1\,\mathrm{cm}=10^{-2}\,\mathrm m$. El área es lado por lado, por lo que el factor aparece dos veces.
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm m)^2=10^{-4}\,\mathrm{m^2}.
$$
Para el centímetro cúbico el lado aparece tres veces, por lo que se usa una tercera potencia y se obtiene $1\,\mathrm{cm^3}=(10^{-2})^3\,\mathrm{m^3}=10^{-6}\,\mathrm{m^3}$. El **litro** es el volumen de un cubo de lado $1\,\mathrm{dm}=10\,\mathrm{cm}$, por lo que $1\,\mathrm L=10^3\,\mathrm{cm^3}$.

Una velocidad en kilómetros por hora ($\mathrm{km/h}$) es una longitud en kilómetros dividida entre un tiempo en horas. Para pasar a metros por segundo se sustituye $1\,\mathrm{km}=1000\,\mathrm{m}$ en el numerador y $1\,\mathrm{h}=3600\,\mathrm{s}$ en el denominador.
$$
1\,\mathrm{km/h}=\frac{1000\,\mathrm m}{3600\,\mathrm s}=\frac{5}{18}\,\mathrm{m/s}.
$$
Por tanto, el valor en $\mathrm{km/h}$ se multiplica por $\dfrac{5}{18}$. Para volver de $\mathrm{m/s}$ a $\mathrm{km/h}$ se multiplica por el **recíproco** $\dfrac{18}{5}=3{,}6$. Por ejemplo, $20\,\mathrm{m/s}=20\cdot3{,}6\,\mathrm{km/h}=72\,\mathrm{km/h}$, porque $20\,\mathrm m$ cada segundo equivalen a $72\,\mathrm{km}$ en una hora.
:::

:::esempio{#densita-grafico titolo="Densidad y lectura de una gráfica de masa frente a volumen"}
Un material es **homogéneo** cuando tiene la misma composición en todas sus partes. En un material homogéneo la masa $m$ es **directamente proporcional** al volumen $V$, es decir, al duplicar el volumen también se duplica la masa y el cociente $\dfrac mV$ se mantiene constante. Este cociente constante, el **coeficiente de proporcionalidad**, es la **densidad** $\rho$ (la letra griega «ro»).
$$
\rho=\frac mV.
$$
Dados $m=0{,}540\,\mathrm{kg}$ y $V=200\,\mathrm{cm^3}$, primero se convierte el volumen en metros cúbicos, $V=200\cdot10^{-6}\,\mathrm{m^3}=2{,}00\cdot10^{-4}\,\mathrm{m^3}$, y después se divide.
$$
\rho=\frac{0{,}540\,\mathrm{kg}}{2{,}00\cdot10^{-4}\,\mathrm{m^3}}=2700\,\mathrm{kg/m^3}.
$$
Si la masa se expresa en gramos y el volumen en centímetros cúbicos, el mismo cociente vale $\dfrac{540\,\mathrm g}{200\,\mathrm{cm^3}}=2{,}70\,\mathrm{g/cm^3}$. Las dos unidades difieren en un factor $1000$, porque $1\,\mathrm{g/cm^3}=\dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}=1000\,\mathrm{kg/m^3}$.

En la gráfica el volumen $V$ está en el eje horizontal y la masa $m$ en el vertical, y cada punto representa una muestra del material. La **pendiente** de la recta es el incremento de $m$ dividido entre el correspondiente incremento de $V$, por lo que es precisamente $\rho$, que en la figura vale $2{,}7\,\mathrm{g/cm^3}$. Si la balanza pesa el material dentro de un recipiente, registra también la masa del recipiente, llamada **tara**, y la recta deja de partir del origen. La **ordenada en el origen**, es decir, el valor de $m$ para $V=0$, es la tara, que en la figura vale $100\,\mathrm g$. En un punto aislado, el cociente $\dfrac mV$ incluye también el recipiente, como en $200\,\mathrm{cm^3}$, donde $\dfrac{640}{200}=3{,}2\,\mathrm{g/cm^3}$. En cambio, la pendiente entre dos puntos sigue siendo la del material, porque al restar las dos masas se cancela la tara común y $\dfrac{640-100}{200-0}=2{,}7\,\mathrm{g/cm^3}$.
:::

::grafico{f="2.7*x;2.7*x+100" xmin=0 xmax=220 ymin=0 ymax=720 nomi="V (cm³),m (g)" punti="0,100,pieno;200,540,pieno;200,640,pieno" legenda="\mathrm{muestra};\mathrm{muestra+recipiente}" titolo="La tara de 100 g eleva la recta sin alterar su pendiente."}

:::esempio{titolo="Densidad de una mezcla de dos líquidos"}
Se vierten $80\,\mathrm{cm^3}$ de un líquido de densidad $0{,}8\,\mathrm{g/cm^3}$ y $20\,\mathrm{cm^3}$ de un líquido de densidad $1{,}2\,\mathrm{g/cm^3}$. Se supone que no se pierde masa y que el volumen final es la suma de los dos volúmenes vertidos. Las masas se obtienen a partir de $m=\rho V$ y valen $0{,}8\cdot80\,\mathrm g=64\,\mathrm g$ y $1{,}2\cdot20\,\mathrm g=24\,\mathrm g$. Por tanto, la mezcla tiene una masa $m=88\,\mathrm g$ y un volumen $V=100\,\mathrm{cm^3}$, de donde se deduce
$$
\rho=\frac{88\,\mathrm g}{100\,\mathrm{cm^3}}=0{,}88\,\mathrm{g/cm^3}.
$$
Este valor es una **media ponderada** de las dos densidades, en la que cada una contribuye en proporción a su volumen. El primer líquido ocupa $\dfrac{80}{100}=\dfrac45$ del volumen, por lo que la densidad final está más cerca de su densidad que de la del segundo. Si ambos volúmenes fueran iguales, se obtendría la **media aritmética** de las densidades, $\dfrac{0{,}8+1{,}2}{2}=1{,}0\,\mathrm{g/cm^3}$. El valor intermedio por sí solo no permite distinguir una mezcla de un único líquido de la misma densidad.
:::

## Potencias de diez y comprobación de fórmulas

:::osservazione{#dimensioni titolo="Notación científica y dimensiones"}
En **notación científica** un número distinto de cero se escribe en la forma $a\cdot10^n$, donde el **coeficiente** $a$ cumple $1\leq |a|<10$ y el **exponente** $n$ es un número entero. Por ejemplo, $0{,}002=2\cdot10^{-3}$. Al multiplicar dos factores se multiplican los coeficientes y se suman los exponentes, porque $10^p\cdot10^q=10^{p+q}$.
$$
(2{,}0\cdot10^{-3})(3{,}0\cdot10^5)=(2{,}0\cdot3{,}0)\cdot10^{-3+5}=6{,}0\cdot10^2.
$$
En la división se dividen los coeficientes y se restan los exponentes. En las sumas, en cambio, se expresan ambos términos con la misma potencia antes de sumar los coeficientes.

Las **dimensiones** de una magnitud indican de qué **magnitudes fundamentales** depende. Aquí son la longitud, la masa y el tiempo, indicados con $L$, $M$ y $T$, y los corchetes se leen «dimensión de». Una velocidad es una longitud dividida entre un tiempo y una aceleración es una velocidad dividida entre un tiempo, por lo que
$$
[v]=\frac{L}{T}=LT^{-1},\qquad [a]=\frac{LT^{-1}}{T}=LT^{-2}.
$$
El **análisis dimensional** utiliza el hecho de que solo se suman magnitudes de la misma dimensión. En el modelo $x=x_0+v_0t+\dfrac12 at^2$, $x$ es la posición, $x_0$ la posición inicial, $v_0$ la velocidad inicial (el subíndice $0$ indica el instante inicial) y $a$ la aceleración. Cada **sumando**, es decir, cada término de la suma, tiene dimensión $L$, como muestran los cálculos $[v_0t]=LT^{-1}\cdot T=L$ y $[at^2]=LT^{-2}\cdot T^2=L$. La comprobación también es válida cuando la fórmula contiene parámetros desconocidos. Si $x=kt^2$, el producto $kt^2$ es una longitud, por lo que $[k]=LT^{-2}$, es decir, la unidad de $k$ en el SI es $\mathrm{m/s^2}$.

La pendiente de una gráfica es un incremento vertical dividido entre un incremento horizontal, por lo que su unidad es la del eje vertical dividida entre la del eje horizontal. Una curva de $x$ en función de $t$ tiene una pendiente en $\mathrm{m/s}$, es decir, una velocidad. En cambio, una gráfica de velocidad frente al tiempo tiene una pendiente en $\dfrac{\mathrm{m/s}}{\mathrm s}=\mathrm{m/s^2}$, es decir, una aceleración. El área bajo una curva de velocidad frente al tiempo se calcula como altura por base, por lo que tiene unidades de $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$ y es una longitud.
:::

:::attenzione{titolo="Los límites del análisis dimensional"}
La dimensión excluye, por ejemplo, $x=x_0+v_0$ si $v_0$ es una velocidad, porque suma una longitud y una velocidad. En cambio, la expresión $x=x_0+at^2$ supera la comprobación dimensional porque $at^2$ es una longitud. Sin embargo, para un movimiento que parte del reposo con aceleración constante, el desplazamiento real es $\dfrac12at^2$. Las unidades son compatibles en ambos casos, por lo que el coeficiente numérico, $1$ o $\dfrac12$, no se deduce de las dimensiones y se determina a partir de la ley física.
:::

:::esempio{titolo="Área con signo y desplazamiento"}
En un movimiento rectilíneo la velocidad pasa de $4\,\mathrm{m/s}$ a cero en los primeros $2\,\mathrm s$ y luego alcanza $-2\,\mathrm{m/s}$ en $3\,\mathrm s$. El signo menos indica el movimiento en sentido opuesto. La pendiente constante es $\dfrac{-2-4}{3}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$. El **desplazamiento** es la variación de posición, posición final menos posición inicial, y es igual al área entre la gráfica y el eje de tiempos, con signo positivo por encima del eje y negativo por debajo. Los dos triángulos dan
$$
\frac{2\cdot4}{2}\,\mathrm m=+4\,\mathrm m,\qquad -\frac{1\cdot2}{2}\,\mathrm m=-1\,\mathrm m.
$$
Se suman con sus signos y se obtiene el desplazamiento $(4-1)\,\mathrm m=3\,\mathrm m$. La posición final es la posición inicial más el desplazamiento. La **distancia recorrida** es la longitud de todo el trayecto, de ida y vuelta, por lo que se suman los módulos de las áreas, es decir, los valores sin signo, y se obtiene $(4+1)\,\mathrm m=5\,\mathrm m$.

::grafico{linee="0,4 3,-2" area="4-2*x;0;0;2|0;4-2*x;2;3" segmenti="3,0,3,-2" punti="0,4,pieno;2,0,pieno;3,-2,pieno" xmin=0 xmax=3.6 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="El tramo situado bajo el eje contribuye al desplazamiento con −1 m."}
:::

## Medidas repetidas e incertidumbre

:::definizione{#incertezze titolo="Valor medido e intervalo"}
La expresión $\ell=(12{,}4\pm0{,}1)\,\mathrm{cm}$ (se lee «más menos») indica una **estimación central** de $12{,}4\,\mathrm{cm}$ y un intervalo de valores posibles de $12{,}4-0{,}1=12{,}3$ a $12{,}4+0{,}1=12{,}5\,\mathrm{cm}$. El número $0{,}1\,\mathrm{cm}$ es la **incertidumbre absoluta** $\Delta\ell$ (la letra griega $\Delta$ se lee «delta») y se expresa en las mismas unidades que la longitud. Su elección depende de tres elementos.
- La **resolución** del instrumento, es decir, la variación más pequeña que se puede leer.
- La **calibración**, es decir, el ajuste del instrumento respecto a una referencia conocida.
- La **dispersión** de las medidas, es decir, cuánto difieren entre sí las lecturas repetidas.

La incertidumbre es el margen con el que se expresa el resultado y puede superar la resolución.

Con medidas $x_1,x_2,\ldots,x_n$ de la misma cantidad, donde el **subíndice** numera las $n$ lecturas, se usa como estimación central la **media aritmética** $\bar x$ (se lee «equis barra»), es decir, la suma de las lecturas dividida entre su número.
$$
\bar x=\frac{x_1+x_2+\cdots+x_n}{n}.
$$
Si el enunciado adopta la **semidispersión**, se calcula la mitad de la distancia entre la lectura máxima $x_{\max}$ y la mínima $x_{\min}$, es decir, $\dfrac{x_{\max}-x_{\min}}2$. En cambio, el centro del intervalo de los extremos, el **punto medio**, es $\dfrac{x_{\max}+x_{\min}}2$. Con las lecturas $10{,}0$, $10{,}0$ y $10{,}6\,\mathrm{cm}$ se tiene
$$
\bar x=\frac{10{,}0+10{,}0+10{,}6}{3}\,\mathrm{cm}=\frac{30{,}6}{3}\,\mathrm{cm}=10{,}2\,\mathrm{cm},\qquad \frac{10{,}6+10{,}0}{2}\,\mathrm{cm}=10{,}3\,\mathrm{cm}.
$$
Las dos estimaciones coinciden si la distribución de las medidas es **simétrica**, es decir, si las lecturas están distribuidas de la misma forma por encima y por debajo del centro.

Para abarcar todas las lecturas con un intervalo simétrico alrededor de la media, se usa la mayor de las dos distancias de la media a los extremos. En el ejemplo estas distancias son $10{,}2-10{,}0=0{,}2\,\mathrm{cm}$ y $10{,}6-10{,}2=0{,}4\,\mathrm{cm}$, por lo que el margen es $0{,}4\,\mathrm{cm}$. La semidispersión $\dfrac{10{,}6-10{,}0}{2}\,\mathrm{cm}=0{,}3\,\mathrm{cm}$ abarca todos los datos si se centra en el punto medio de los extremos, porque el intervalo $(10{,}3\pm0{,}3)\,\mathrm{cm}$ va de $10{,}0$ a $10{,}6\,\mathrm{cm}$. La figura muestra las mismas lecturas en milímetros, con la media y el punto medio en las dos filas superiores.

::grafico{punti="100,1,pieno;100,2,pieno;106,1,pieno;102,3,pieno;103,4,pieno" etichette="102.16,3.1,Media;103.16,4.1,Punto medio" xmin=99 xmax=107 ymin=0 ymax=5 nomi="ℓ (mm),línea" titolo="Los dos puntos en 100 mm indican dos lecturas iguales. Las dos estimaciones distan 1 mm."}

La **incertidumbre relativa** $\varepsilon$ (la letra griega «épsilon») es la incertidumbre absoluta dividida entre el valor absoluto de la estimación central.
$$
\varepsilon=\frac{\Delta x}{|\bar x|}.
$$
Es **adimensional**, es decir, un número puro sin unidades, porque el numerador y el denominador tienen la misma unidad. Tiene sentido para una estimación central distinta de cero, porque no se divide entre cero. Para una medida $(20{,}0\pm0{,}2)\,\mathrm{cm}$ vale $\dfrac{0{,}2}{20{,}0}=0{,}010$, es decir, al multiplicar por $100$, el $1{,}0\%$ (**incertidumbre porcentual**). Esta fracción sirve para comparar medidas en escalas distintas. La incertidumbre suele redondearse a una o dos **cifras significativas**, contadas desde la primera cifra distinta de cero ($0{,}16$ tiene dos). El valor central se escribe haciendo coincidir la posición de su última cifra decimal con la de la incertidumbre, como en $(18{,}00\pm0{,}16)\,\mathrm{cm}$ o $(18{,}0\pm0{,}2)\,\mathrm{cm}$.
:::

:::esempio{#compatibilita titolo="Intervalos que tienen un punto en común"}
Dos medidas son **compatibles** cuando sus intervalos tienen al menos un valor en común. Las medidas $(24{,}0\pm0{,}3)\,\mathrm{cm}$ y $(24{,}5\pm0{,}2)\,\mathrm{cm}$ tienen los intervalos $[23{,}7;\,24{,}3]\,\mathrm{cm}$ y $[24{,}3;\,24{,}7]\,\mathrm{cm}$, donde los corchetes indican que los extremos están incluidos. Los dos intervalos tienen en común el valor $24{,}3\,\mathrm{cm}$. Por tanto, en el modelo de intervalos ambas medidas son compatibles, aunque sus centros sean distintos. El criterio equivale a comparar la distancia entre los centros, $24{,}5-24{,}0=0{,}5\,\mathrm{cm}$, con la suma de las incertidumbres, $0{,}3+0{,}2=0{,}5\,\mathrm{cm}$, porque los intervalos se tocan o se solapan cuando la distancia no supera la suma. Si el procedimiento introduce el mismo error de calibración en todas las medidas, incluso dos intervalos solapados pueden estar desplazados respecto al valor real.
:::

::grafico{linee="23.7,1 24.3,1;24.3,2 24.7,2" segmenti="24.3,0,24.3,2" punti="23.7,1,pieno;24.3,1,pieno;24.3,2,pieno;24.7,2,pieno" etichette="23.66,0.57,23,7;24.26,0.57,24,3;24.64,0.57,24,7" xmin=23.55 xmax=24.85 ymin=-0.25 ymax=2.8 nomi="ℓ (cm),medida" titolo="Los segmentos solo comparten el valor 24,3 cm."}

:::esempio{titolo="Una lectura en vacío revela la desviación"}
Una balanza en reposo y sin carga indica $3\,\mathrm g$ en lugar de cero. Esta **desviación** (en inglés *offset*) es un error **sistemático**, igual en cada pesada. El mismo instrumento indica $83\,\mathrm g$ para una muestra y $115\,\mathrm g$ para una segunda muestra. Se supone que la desviación es **aditiva**, es decir, que se suma a la masa verdadera, y constante en este intervalo de carga. Para estimar las masas individuales se restan $3\,\mathrm g$ de cada lectura.
$$
(83-3)\,\mathrm g=80\,\mathrm g,\qquad (115-3)\,\mathrm g=112\,\mathrm g.
$$
La diferencia entre las masas vale $32\,\mathrm g$ incluso usando directamente las lecturas, $(115-83)\,\mathrm g=32\,\mathrm g$, ya que el término común de calibración aparece en ambas y desaparece en la resta. Repetir muchas veces la pesada puede mejorar la estimación de la dispersión, mientras que la media sigue incluyendo la desviación. Para estimar la desviación común hay que comparar la lectura con una masa de referencia conocida, en este caso cero.
:::

## Propagación de las incertidumbres

:::teorema{#propagazione titolo="Estimación máxima de primer orden"}
Cuando solo se conocen los intervalos de dos medidas $x=x_0\pm\Delta x$ y $y=y_0\pm\Delta y$, con valores centrales $x_0$ y $y_0$, se puede calcular un margen prudente, es decir, el margen del peor caso, sin suponer que los errores se compensen.

En la suma $z=x+y$ la variación máxima respecto a $x_0+y_0$ se obtiene tomando dos errores del mismo signo, porque el valor más grande es $(x_0+\Delta x)+(y_0+\Delta y)=(x_0+y_0)+(\Delta x+\Delta y)$. En la diferencia $x-y$ el caso extremo usa en cambio errores opuestos, porque el valor más grande es $(x_0+\Delta x)-(y_0-\Delta y)=(x_0-y_0)+(\Delta x+\Delta y)$. En ambos casos el margen máximo es $\Delta x+\Delta y$, por lo que las incertidumbres absolutas se suman. Si las medidas proceden de una misma calibración y tienen errores **correlacionados**, es decir, relacionados entre sí, conocer esa relación puede reducir el margen efectivo. Por ejemplo, una desviación común a las dos medidas se anula en la diferencia.

Para un producto $A=xy$ se escribe cada medida como el valor central más un error, $x=x_0+\delta x$ y $y=y_0+\delta y$. La letra $\delta$ («delta» minúscula) indica el error efectivo, cuyo valor absoluto no supera $\Delta x$ o $\Delta y$. Al desarrollar el producto se obtiene
$$
A=x_0y_0+y_0\,\delta x+x_0\,\delta y+\delta x\,\delta y.
$$
El término $\delta x\,\delta y$ es el producto de dos errores pequeños, por lo que es mucho menor que los demás. Se llama término **de segundo orden** y se desprecia, y por eso la estimación se denomina **de primer orden**. Al dividir la variación $A-x_0y_0$ entre $|x_0y_0|$, el margen relativo estimado es
$$
\frac{\Delta A}{|A_0|}\simeq\frac{\Delta x}{|x_0|}+\frac{\Delta y}{|y_0|},
$$
donde $A_0=x_0y_0$ y el símbolo $\simeq$ se lee «aproximadamente igual». Por tanto, en el producto se suman las incertidumbres relativas.

Para un cociente $q=\dfrac{x}{y}$, con $x_0\ne0$ y $|y_0|\gg\Delta y$ (el símbolo $\gg$ se lee «mucho mayor que»), las dos contribuciones relativas se suman en la estimación máxima de primer orden. Para valores positivos, el cociente aumenta si crece el numerador o disminuye el denominador, por lo que el peor caso combina el numerador mayor con el denominador menor. Si el intervalo del denominador incluye el cero, el cociente puede hacerse arbitrariamente grande y no es posible obtener un intervalo finito con esta regla.
:::

:::esempio{titolo="De los extremos a la estimación de la densidad"}
Sean $m=(200\pm2)\,\mathrm{g}$ y $V=(80\pm1)\,\mathrm{cm^3}$. Como todos los extremos son positivos, la densidad es mínima con la masa menor y el volumen mayor, y máxima con la masa mayor y el volumen menor.
$$
\rho_{\min}=\frac{198}{81}\,\mathrm{g/cm^3}\simeq2{,}444\,\mathrm{g/cm^3},\qquad \rho_{\max}=\frac{202}{79}\,\mathrm{g/cm^3}\simeq2{,}557\,\mathrm{g/cm^3}.
$$
El intervalo va aproximadamente de $2{,}444$ a $2{,}557\,\mathrm{g/cm^3}$. La estimación máxima de primer orden parte del valor **nominal**, es decir, el calculado con los valores centrales, $\dfrac{200}{80}\,\mathrm{g/cm^3}=2{,}50\,\mathrm{g/cm^3}$, y suma las incertidumbres relativas.
$$
\frac{2}{200}+\frac{1}{80}=1\%+1{,}25\%=2{,}25\%.
$$
El margen es, por tanto, el $2{,}25\%$ de $2{,}50\,\mathrm{g/cm^3}$, es decir, unos $0{,}056\,\mathrm{g/cm^3}$. Los extremos exactos distan del valor nominal $0{,}056$ por debajo y $0{,}057\,\mathrm{g/cm^3}$ por encima, una ligera asimetría que la estimación de primer orden desprecia.

| Caso | Masa (g) | Volumen (cm³) | Densidad (g/cm³) |
| --- | --- | --- | --- |
| Mínimo | 198 | 81 | 2,444 |
| Nominal | 200 | 80 | 2,500 |
| Máximo | 202 | 79 | 2,557 |

En la figura el rectángulo contiene todos los pares posibles de volumen y masa.

::grafico{poligoni="79,198 81,198 81,202 79,202" punti="81,198,pieno;80,200,pieno;79,202,pieno" etichette="79.09,202.22,Máximo;80.46,197.58,Mínimo" xmin=78.5 xmax=82 ymin=197 ymax=203 nomi="V (cm³),m (g)" titolo="Los extremos de la densidad están en dos vértices opuestos del rectángulo de las medidas."}
:::

:::esempio{titolo="Una diferencia pequeña entre dos longitudes"}
Dos marcas tienen coordenadas $(50{,}2\pm0{,}2)\,\mathrm{cm}$ y $(49{,}9\pm0{,}2)\,\mathrm{cm}$ a lo largo de un eje. Para estimar la **distancia orientada**, es decir, la distancia con el signo que indica qué marca va primero, se resta la segunda coordenada de la primera. El valor central es $(50{,}2-49{,}9)\,\mathrm{cm}=0{,}3\,\mathrm{cm}$. Si solo se conocen los dos intervalos, el menor resultado posible se obtiene con la primera coordenada mínima y la segunda máxima, y el mayor con la primera máxima y la segunda mínima.
$$
d_{\min}=(50{,}0-50{,}1)\,\mathrm{cm}=-0{,}1\,\mathrm{cm},\qquad d_{\max}=(50{,}4-49{,}7)\,\mathrm{cm}=0{,}7\,\mathrm{cm}.
$$
El intervalo contiene el cero, por lo que las medidas no determinan el orden de las marcas a lo largo del eje. Las incertidumbres relativas individuales son inferiores al $1\%$, porque $\dfrac{0{,}2}{49{,}9}\simeq0{,}4\%$. Sin embargo, la diferencia $0{,}3\,\mathrm{cm}$ es comparable a la suma de las incertidumbres absolutas, $0{,}4\,\mathrm{cm}$. Si ambas coordenadas tienen el mismo error aditivo de origen, ese error se cancela en la resta antes de estimar el margen residual.
:::

## Componentes de un vector

:::definizione{#componenti titolo="Módulo, dirección y sentido"}
Una magnitud **escalar** se describe mediante un único número con su unidad, como una masa o un intervalo de tiempo. Un desplazamiento es un **vector** porque también importa la dirección del movimiento, y $5\,\mathrm m$ hacia el norte llevan a un punto distinto que $5\,\mathrm m$ hacia el este. Un vector se representa con una flecha.
- El **módulo** es la longitud de la flecha y se indica con la letra sin flecha, $A$ para el vector $\vec A$.
- La **dirección** es la recta a lo largo de la cual se produce el movimiento.
- El **sentido** es el lado hacia el que apunta la flecha a lo largo de esa recta.

Fijados unos ejes cartesianos perpendiculares entre sí, el vector queda determinado por sus dos **componentes** $A_x$ y $A_y$, es decir, por sus **proyecciones orientadas** sobre los ejes. La proyección sobre un eje es el segmento entre los pies de las perpendiculares al eje trazadas desde el origen y la punta de la flecha, con signo positivo si va en el sentido positivo del eje y negativo en caso contrario. Para un vector no nulo, el ángulo $\theta$ (la letra griega «theta») se mide desde el semieje positivo $x$ en **sentido antihorario**, es decir, en sentido contrario a las agujas del reloj. Las componentes son los catetos de un triángulo rectángulo de hipotenusa $A$. El coseno de un ángulo agudo es el cateto adyacente dividido entre la hipotenusa y el seno es el cateto opuesto dividido entre la hipotenusa, de donde se obtienen las dos primeras fórmulas. La tercera es el teorema de Pitágoras.
$$
A_x=A\cos\theta,\qquad A_y=A\sin\theta,\qquad A=\sqrt{A_x^2+A_y^2}.
$$
Más allá de $90^\circ$ el seno y el coseno pueden ser negativos y determinan el signo de las componentes, como en $\cos120^\circ=-\dfrac12$.

Las componentes tienen las mismas unidades que el módulo. Una componente negativa indica el sentido opuesto al positivo del eje. Los signos de las componentes indican hacia cuál de los cuatro **cuadrantes** apunta la flecha, numerados en sentido antihorario desde el superior derecho. Si el vector tiene componentes $-3\,\mathrm{m}$ y $4\,\mathrm{m}$, el módulo vale $\sqrt{(-3)^2+4^2}\,\mathrm m=\sqrt{25}\,\mathrm m=5\,\mathrm{m}$ y la flecha apunta hacia el segundo cuadrante. El ángulo agudo de referencia $\alpha$ («alfa») entre la flecha y el eje $x$ cumple $\tan\alpha=\dfrac43$, donde la tangente es el cateto opuesto dividido entre el cateto adyacente, por lo que $\alpha\simeq53{,}1^\circ$. La flecha apunta a la izquierda, por lo que el ángulo respecto al semieje positivo $x$ es $180^\circ-\alpha$, es decir, aproximadamente $126{,}9^\circ$.

Un vector **libre** queda determinado solo por su módulo, dirección y sentido, por lo que desplazar el origen de la flecha sin cambiar su longitud ni su orientación deja inalteradas sus componentes. Para un desplazamiento de $P=(x_1,y_1)$ a $Q=(x_2,y_2)$ se restan las coordenadas finales menos las iniciales y se obtiene $\overrightarrow{PQ}=(x_2-x_1,\;y_2-y_1)$. La operación inversa cambia el signo de ambas componentes. El módulo permanece inalterado.
:::

::grafico{vettori="0,0,-3,4,A" segmenti="-3,0,-3,4;0,4,-3,4" xmin=-5 xmax=4 ymin=-1 ymax=5.5 nomi="x (m),y (m)" uguale=1 titolo="El vector tiene componente horizontal negativa y vertical positiva."}

:::osservazione{#assi-ruotati titolo="Ejes girados"}
Si el nuevo eje $x'$ (se lee «equis prima») forma un ángulo $\phi$ (la letra griega «fi») con el eje anterior $x$, medido en sentido antihorario, la nueva componente horizontal se obtiene proyectando el vector sobre $x'$. Por ejemplo, el vector $(5,0)\,\mathrm{N}$, donde $\mathrm N$ es el newton, la unidad de medida de la fuerza, tiene componentes $(0,-5)\,\mathrm{N}$ tras un giro antihorario de los ejes de $90^\circ$. En efecto, $x'$ apunta en el mismo sentido que el antiguo $y$, perpendicular al vector, y $y'$ en sentido opuesto al antiguo $x$. Su módulo sigue siendo $5\,\mathrm{N}$. En los problemas del plano inclinado se elige el eje $x'$ paralelo al plano, porque así una componente es paralela a la **ligadura**, es decir, a la superficie sobre la que se mueve el cuerpo, y los cálculos se simplifican.

Un **vector unitario** es un vector de módulo $1$ que indica únicamente una dirección y un sentido. Los vectores unitarios de los nuevos ejes tienen componentes $(\cos\phi,\sin\phi)$ y $(-\sin\phi,\cos\phi)$ en los ejes iniciales. La nueva proyección es el **producto escalar** del vector por el vector unitario, es decir, la suma de los productos de las componentes correspondientes.

$$
\begin{aligned}
A_{x'}&=A_x\cos\phi+A_y\sin\phi\\[6pt]
A_{y'}&=-A_x\sin\phi+A_y\cos\phi.
\end{aligned}
$$

Un giro de los ejes en **sentido horario** corresponde a un ángulo $\phi$ negativo. Para $\phi=-90^\circ$ se tiene $\cos\phi=0$ y $\sin\phi=-1$, por lo que $A_{x'}=-A_y$ y $A_{y'}=A_x$. Por ejemplo, el vector $(5,-12)\,\mathrm N$ se transforma en $(12,5)\,\mathrm N$.

Para $\vec A=(0,5)\,\mathrm m$ y un giro de los ejes con $\cos\phi=\dfrac45$ y $\sin\phi=\dfrac35$, es decir, $\phi\simeq36{,}9^\circ$, las fórmulas dan
$$
A_{x'}=0\cdot\frac45+5\cdot\frac35=3\,\mathrm m,\qquad A_{y'}=-0\cdot\frac35+5\cdot\frac45=4\,\mathrm m.
$$
La figura muestra las dos proyecciones sobre los ejes inclinados.

::grafico{vettori="0,0,0,5,A" segmenti="0,5,2.4,1.8;0,5,-2.4,3.2" punti="2.4,1.8,pieno;-2.4,3.2,pieno" riferimento="0,0,36.8699,4.6,x′,y′" xmin=-4 xmax=5 ymin=-1 ymax=6 nomi="x (m),y (m)" uguale=1 titolo="Las dos líneas auxiliares discontinuas son perpendiculares a los respectivos ejes girados."}
:::

:::esempio{titolo="Cambio de ejes en el plano"}
Un vector $\vec A=(6,8)\,\mathrm m$ tiene módulo $\sqrt{6^2+8^2}\,\mathrm m=\sqrt{100}\,\mathrm m=10\,\mathrm m$. Se giran los ejes $90^\circ$ en sentido antihorario. El nuevo semieje positivo $x'$ apunta en el mismo sentido que el antiguo $y$, por lo que $A_{x'}=8\,\mathrm m$. El nuevo semieje positivo $y'$ apunta en sentido opuesto al antiguo $x$, por lo que $A_{y'}=-6\,\mathrm m$. Los valores absolutos de las proyecciones se intercambian, mientras que el signo depende de los sentidos de los nuevos ejes. Para comprobar el resultado se calcula $\sqrt{8^2+(-6)^2}\,\mathrm m=10\,\mathrm m$. Si se girara la flecha $90^\circ$ en sentido antihorario manteniendo fijos los ejes, las componentes serían en cambio $(-8,6)\,\mathrm m$. Las dos operaciones describen situaciones geométricas distintas porque en la primera cambian los ejes y en la segunda cambia el vector.
:::

## Sumas y productos

:::teorema{#operazioni titolo="Operaciones con vectores"}
En la suma por el método **punta-cola** el segundo desplazamiento empieza donde termina el primero. La **resultante** $\vec R=\vec A+\vec B$ va desde la cola inicial hasta la punta final y sus componentes se obtienen sumando eje por eje.
$$
R_x=A_x+B_x,\qquad R_y=A_y+B_y.
$$
Para $\vec A=(3,1)\,\mathrm{m}$ y $\vec B=(-1,3)\,\mathrm{m}$ se obtiene $\vec R=(3-1,\;1+3)\,\mathrm m=(2,4)\,\mathrm{m}$, por lo que $R=\sqrt{2^2+4^2}\,\mathrm{m}=\sqrt{20}\,\mathrm{m}\simeq4{,}47\,\mathrm m$. El módulo de la resultante no supera la suma de los módulos, que representa la longitud del recorrido por los dos segmentos. El módulo vale $A+B$ cuando los vectores son paralelos y tienen el mismo sentido (**concordantes**), y es mínimo, igual a la diferencia de los módulos, cuando son paralelos y de sentido opuesto (**discordantes**).

El **producto escalar** de dos vectores da un número. En un plano **ortonormal**, es decir, con ejes perpendiculares y la misma unidad en ambos ejes, se calcula multiplicando las componentes del mismo eje y sumando los productos, y equivale también al producto de los módulos por el coseno del ángulo $\theta$ comprendido entre los dos vectores.
$$
\vec A\cdot\vec B=A_x B_x+A_y B_y=AB\cos\theta.
$$
Por ejemplo, los vectores $(-3,4)$ y $(4,3)$ de la segunda figura tienen producto escalar $(-3)\cdot4+4\cdot3=0$. Si $\vec B$ no es nulo, al dividir entre $B$ se obtiene la proyección orientada de $\vec A$ sobre $\vec B$, es decir, $A\cos\theta$. Para vectores no nulos, los módulos son positivos, por lo que el signo del producto es el de $\cos\theta$. El producto es positivo si el ángulo comprendido es menor que $90^\circ$, nulo para un ángulo recto (vectores perpendiculares) y negativo si el ángulo es mayor que $90^\circ$. El vector nulo también tiene producto escalar nulo con cualquier vector, pero su ángulo con otra dirección está indefinido. El producto escalar proporciona también el módulo de la resultante, porque $R^2=\vec R\cdot\vec R=A^2+B^2+2\vec A\cdot\vec B=A^2+B^2+2AB\cos\theta$. Para vectores perpendiculares el último término es nulo y se recupera el teorema de Pitágoras.

En un sistema **dextrógiro**, con $x$ hacia la derecha y $y$ hacia arriba, el eje $z$ sale del papel hacia el observador. En el plano $xy$, el **producto vectorial** $\vec A\times\vec B$ es un vector dirigido a lo largo de $z$, con componente
$$
(\vec A\times\vec B)_z=A_x B_y-A_y B_x.
$$
La **regla de la mano derecha** determina su sentido. Si los dedos de la mano derecha giran de $\vec A$ hacia $\vec B$, el pulgar indica el sentido del producto, por lo que la componente es positiva cuando se gira de $\vec A$ a $\vec B$ en sentido antihorario. El módulo del producto es $AB|\sin\theta|$. Si los dos vectores representan longitudes, es el área del paralelogramo cuyos lados son los dos vectores. En efecto, el factor $B|\sin\theta|$ es la altura sobre la base $A$. El producto escalar usa la proyección paralela $B\cos\theta$. La componente transversal $B\sin\theta$ interviene en el producto vectorial y en el cálculo del **momento de una fuerza**, que mide el efecto de rotación de la fuerza. Dos vectores paralelos tienen producto vectorial nulo porque para ellos $\sin\theta=0$.
:::

::grafico{vettori="0,0,3,1,A;3,1,2,4,B;0,0,2,4,R" xmin=-1 xmax=5 ymin=-1 ymax=5 nomi="x (m),y (m)" uguale=1 titolo="La resultante une el origen con la punta final"}

::grafico{vettori="0,0,-3,4,A;0,0,4,3,B" xmin=-5 xmax=5 ymin=-1 ymax=5 uguale=1 titolo="Los vectores son perpendiculares porque su producto escalar es cero"}

:::esempio{#proiezione-orientata titolo="Proyección negativa y trabajo"}
El **trabajo** $W$ de una fuerza constante durante un desplazamiento es el producto escalar $W=\vec F\cdot\vec s$. Se mide en julios, con $1\,\mathrm J=1\,\mathrm N\cdot\mathrm m$. Una fuerza $\vec F=(-2,5)\,\mathrm{N}$ actúa durante un desplazamiento $\vec s=(3,0)\,\mathrm{m}$. El producto escalar vale
$$
\vec F\cdot\vec s=(-2)\cdot3+5\cdot0=-6\,\mathrm{J}.
$$
Como $s=3\,\mathrm m$, la proyección de la fuerza en la dirección del desplazamiento es $\dfrac{\vec F\cdot\vec s}{s}=\dfrac{-6}{3}\,\mathrm N=-2\,\mathrm{N}$. La componente vertical puede influir en otros aspectos del movimiento, pero aquí no contribuye al trabajo porque no hay desplazamiento vertical. El signo negativo indica que la fuerza tiene una proyección opuesta al desplazamiento.

::grafico{vettori="0,0,-2,5,F;0,0,-2,0,Fₓ" segmenti="-2,0,-2,5" etichette="0.42,0.6,sentido de s →" xmin=-3 xmax=4 ymin=-1 ymax=6 nomi="Fₓ (N),Fᵧ (N)" uguale=1 titolo="El semieje positivo horizontal tiene el sentido de s. La proyección de la fuerza apunta a la izquierda."}
:::

:::esempio{titolo="Área y orden de los vectores"}
Con $\vec A=(3,0)\,\mathrm m$ y $\vec B=(1,2)\,\mathrm m$ se obtiene
$$
(\vec A\times\vec B)_z=(3\cdot2-0\cdot1)\,\mathrm{m^2}=+6\,\mathrm{m^2}.
$$
La componente es positiva porque de $\vec A$ a $\vec B$ se gira en sentido antihorario. Al intercambiar el orden, la componente pasa a ser $(\vec B\times\vec A)_z=(1\cdot0-2\cdot3)\,\mathrm{m^2}=-6\,\mathrm{m^2}$. El área geométrica sigue siendo $6\,\mathrm{m^2}$ porque se usa el módulo, y es igual a la base $3\,\mathrm m$ por la altura $2\,\mathrm m$ de la figura.

::grafico{poligoni="0,0 3,0 4,2 1,2" vettori="0,0,3,0,A;0,0,1,2,B" segmenti="1,0,1,2" xmin=-1 xmax=5 ymin=-1 ymax=3.8 nomi="x (m),y (m)" uguale=1 titolo="La base de 3 m y la altura de 2 m dan un área de 6 m²."}
:::
