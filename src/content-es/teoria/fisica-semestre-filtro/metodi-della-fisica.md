---
titolo: "Métodos de la física, magnitudes y vectores"
sommario: "De las unidades a las gráficas. Conversiones, estimaciones, análisis dimensional, trigonometría y operaciones con vectores para plantear y comprobar razonamientos físicos."
---
:::osservazione{#programma titolo="Temario de referencia"}
Este capítulo desarrolla la unidad 1 del [programa de Física del MUR para 2026/2027](https://www.mur.gov.it/sites/default/files/2026-06/Syllabus_FISICA_%20finale%202026.pdf). Un resultado físico necesita un número, una unidad y un significado: las siguientes herramientas preservan los tres a través de cada paso.
:::
## 1. Medida de una magnitud y elección de una unidad

:::esempio{titolo="Número, unidad y magnitud"}
Medir una longitud significa compararla con una longitud elegida como referencia, llamada unidad. El número "2.4" por sí solo no describe el grosor de una muestra, porque no dice si significa milímetros o centímetros. La expresión $\ell=2{,}4\,\mathrm{cm}$ contiene tres elementos de información: la cantidad medida, $\ell$, el valor numérico, $2{,}4$, y la unidad, el centímetro. La misma longitud expresada en metros es $0{,}024\,\mathrm{m}$. La muestra es la misma. La unidad ha cambiado, y, por tanto, el número ha cambiado.
:::

:::definizione{#grandezze titolo="Magnitudes físicas y Sistema Internacional"}
Una **cantidad física** es una propiedad de un objeto o fenómeno que puede ser medido, es decir, expresado con un número y una unidad. La longitud, la masa y el tiempo son cantidades físicas. El **Sistema Internacional** (SI) es el conjunto de unidades utilizadas en todo el mundo. Tiene siete unidades base.

| Magnitud fundamental | Unidad | Símbolo |
| --- | --- | --- |
| Longitud | metro | $\mathrm{m}$ |
| Masa | kilogramo | $\mathrm{kg}$ |
| Tiempo | segundo | $\mathrm{s}$ |
| Intensidad de corriente eléctrica | amperio | $\mathrm{A}$ |
| Temperatura termodinámica | kelvin | $\mathrm{K}$ |
| Cantidad de sustancia | mol | $\mathrm{mol}$ |
| Intensidad luminosa | candela | $\mathrm{cd}$ |

Todas las demás unidades se obtienen multiplicando y dividiendo las unidades base, y se denominan **unidades derivadas**. La rapidez es una longitud dividida por un tiempo, y, por tanto, se mide en $\mathrm{m/s}$. Algunas unidades derivadas tienen un nombre propio: el newton para la fuerza, $\mathrm{N}=\mathrm{kg\,m/s^2}$, el julio para la energía, $\mathrm{J}=\mathrm{N\,m}$, y el pascal para la presión, $\mathrm{Pa}=\mathrm{N/m^2}$.
:::

:::osservazione{titolo="Definiciones, medidas y significado de los símbolos"}
Cada medición tiene una **incertidumbre**, que depende del instrumento. Un cronómetro que muestra milésimas de segundo, operado a mano, no mide con una precisión de una milésima, porque el tiempo de reacción de la persona que lo opera es de aproximadamente dos décimas de segundo. El número de cifras mostrados y la calidad de la medición son, por tanto, dos cosas diferentes.

Tres puntos sobre símbolos y cantidades.

- Las letras mayúsculas y minúsculas tienen diferentes significados. El símbolo $\mathrm{m}$ denota el metro y también el prefijo mili, mientras que $\mathrm{M}$ denota el prefijo mega.
- La unidad de masa es el kilogramo y no el gramo.
- Masa y peso son cantidades diferentes. La masa es la cantidad de materia en un cuerpo y se mide en kilogramos. El peso es la fuerza con la que la Tierra atrae al cuerpo y se mide en newtons.
:::

## 2. Conversiones, notación científica y estimaciones
:::definizione{#conversioni titolo="Cambio de unidad sin alterar la magnitud"}
Para cambiar unidades, la cantidad se multiplica por un **factor de conversión**, es decir, una fracción con la misma cantidad escrita en dos unidades diferentes en el numerador y el denominador. La fracción $\dfrac{1000\,\mathrm{m}}{1\,\mathrm{km}}$ es igual a 1, porque 1000 metros y 1 kilómetro son de la misma longitud. Multiplicar por 1 no cambia la cantidad. La conversión de $108\,\mathrm{km/h}$ metros por segundo requiere dos factores, uno para la longitud y otro para el tiempo.
$$
108\,\dfrac{\mathrm{km}}{\mathrm{h}}
\dfrac{1000\,\mathrm{m}}{1\,\mathrm{km}}
\dfrac{1\,\mathrm{h}}{3600\,\mathrm{s}}
=30\,\mathrm{m/s}.
$$
El factor se escribe de manera que la unidad que se va a eliminar se cancele. Los kilómetros están en el numerador del dato, y, por tanto, van en el denominador del factor. Las horas están en el denominador del dato, y, por tanto, van en el numerador del factor. Los metros permanecen en la parte superior y segundos por debajo, y el cálculo es $\dfrac{108\cdot1000}{3600}=30$.
:::

:::esempio{titolo="Prefijos, potencias y caudales"}
Un **prefijo** delante de una unidad lo multiplica por una potencia de diez. Los más habituales son kilo (k, $10^3$), centi (c, $10^{-2}$), mili (m, $10^{-3}$), micro (μ, $10^{-6}$) y nano (n, $10^{-9}$). Cuando una unidad con un prefijo se eleva a una potencia, el prefijo también se eleva a la potencia. Un centímetro cuadrado es el área de un cuadrado del lado $1\,\mathrm{cm}=10^{-2}\,\mathrm{m}$, así que:
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm{m})^2=10^{-4}\,\mathrm{m^2},\qquad
1\,\mathrm{cm^3}=10^{-6}\,\mathrm{m^3}.
$$
El litro se utiliza para volúmenes de líquidos. Un litro es un decímetro cúbico, es decir, $10^{-3}\,\mathrm{m^3}$, y un mililitro es un centímetro cúbico. Un **caudal** volumétrico es un volumen dividido por un tiempo, y, por tanto, requiere dos conversiones. Para $4{,}8\,\mathrm{L/min}$ se sustituye uno por $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$ y $1\,\mathrm{min}=60\,\mathrm{s}$, y se obtiene $\dfrac{4{,}8\cdot10^{-3}\,\mathrm{m^3}}{60\,\mathrm{s}}=8{,}0\cdot10^{-5}\,\mathrm{m^3/s}$.
:::

![Una arista de 1 cm da un factor de diez elevado a menos seis para el volumen en metros cúbicos.](/figure/fisica-semestre-filtro/metodi-della-fisica/volume-es.svg)

:::osservazione{titolo="Conversión de unidades de densidad"}
La **densidad** es la masa dividida por el volumen, y, por tanto, ambas unidades se convierten. Para $1{,}05\,\mathrm{g/cm^3}$ uno sustituye $1\,\mathrm{g}=10^{-3}\,\mathrm{kg}$ y $1\,\mathrm{cm^3}=10^{-6}\,\mathrm{m^3}$. El resultado es $1{,}05\cdot\dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}=1{,}05\cdot10^{3}\,\mathrm{kg/m^3}=1050\,\mathrm{kg/m^3}$. El número aumenta mil veces, porque un metro cúbico contiene un millón de centímetros cúbicos y un kilogramo contiene mil gramos.
:::

:::definizione{#notazione titolo="Notación científica y orden de magnitud"}
La **notación científica** escribe un número como un producto $a\cdot10^n$, donde $a$ se encuentra entre 1 y 10 ($1\le a<10$) y $n$ es un número entero. El número $0{,}00012$, por ejemplo, está escrito en $1{,}2\cdot10^{-4}$. Sirve para escribir números muy grandes o muy pequeños en poco espacio y para calcular más rápido. En un producto, los números $a$ se multiplican y se añaden los exponentes. En una suma, los dos términos se llevan primero a la misma potencia de diez.
$$
(3\cdot10^{-6})(4\cdot10^3)=1{,}2\cdot10^{-2},\qquad
3\cdot10^{-6}+4\cdot10^{-5}=4{,}3\cdot10^{-5}.
$$
En el segundo cálculo $3\cdot10^{-6}$ fue reescrito como $0{,}3\cdot10^{-5}$, y $0{,}3+4=4{,}3$.

El **orden de magnitud** de un número es la potencia de diez más cercana a él. Para encontrarlo, el número se escribe como $a\cdot10^n$. Si $a$ es menor que $\sqrt{10}\simeq3{,}16$, el orden de magnitud es $10^n$, de lo contrario es $10^{n+1}$. El umbral es $\sqrt{10}$ porque es el número que está a medio camino entre 1 y 10 cuando se procede por multiplicación: $1\cdot\sqrt{10}=\sqrt{10}$ y $\sqrt{10}\cdot\sqrt{10}=10$. Algunos textos utilizan 5 como umbral, y, por tanto, en ejercicios se establece el criterio.
:::
![El límite entre dos órdenes de magnitud consecutivos es su media geométrica y no la aritmética.](/figure/fisica-semestre-filtro/metodi-della-fisica/orders-es.svg)

:::osservazione{titolo="Estimaciones y cifras significativas"}
La longitud $6\cdot10^{-6}\,\mathrm{m}$ tiene un orden de magnitud $10^{-5}\,\mathrm{m}$, porque $6>3{,}16$. La longitud $2\cdot10^{-6}\,\mathrm{m}$ tiene un orden de magnitud $10^{-6}\,\mathrm{m}$, porque $2<3{,}16$. Estimar el orden de magnitud de un resultado antes de calcularlo hace posible detectar un error de un factor de mil, como una conversión olvidada.

Las **cifras significativas** de un dato son las cifras conocidos con certeza más el primero incierto. El dato $2{,}40\,\mathrm{g}$ tiene tres, el dato $0{,}050\,\mathrm{g}$ tiene dos, porque los ceros iniciales solo indican la posición del punto decimal. El resultado de una multiplicación o división se escribe con tantas cifras significativas como el dato que tiene menos. En los pasos intermedios se mantiene un dígito extra y el redondeo se realiza solo al final.
:::

:::esempio{titolo="Cambiar de unidad no mejora una medida"}
El equilibrio da $m=(2{,}40\pm0{,}05)\,\mathrm{g}$. El número después del signo $\pm$ es la **incertidumbre absoluta**, y la expresión significa que la masa se encuentra entre $2{,}35\,\mathrm{g}$ y $2{,}45\,\mathrm{g}$. Para cambiar a kilogramos, tanto el valor como la incertidumbre se multiplican por $10^{-3}$.
$$
m=(2{,}40\cdot10^{-3}\pm5\cdot10^{-5})\,\mathrm{kg}.
$$
La **incertidumbre relativa** es el cociente entre la incertidumbre y el valor, $\dfrac{0{,}05}{2{,}40}\simeq0{,}021$, es decir, aproximadamente el 2 %. Es lo mismo en ambas unidades, porque el numerador y el denominador se multiplicaron por el mismo factor. Por tanto, cambiar las unidades no hace que una medición sea más precisa. Para comparar dos mediciones expresadas en unidades diferentes, tanto los valores como las incertidumbres se llevan a la misma unidad.
:::

## 3. Comprobación dimensional de una fórmula antes de sustituir valores

:::osservazione{titolo="Diferencia entre dimensión y unidad"}
La **dimensión** de una cantidad indica qué tipo de cantidad es, independientemente de la unidad elegida. Una distancia en metros y una en kilómetros tienen unidades diferentes y la misma dimensión, longitud. Las dimensiones básicas de la mecánica son tres y están escritas con las letras $M$ (masa), $L$ (longitud) y $T$ (tiempo). La dimensión de una cantidad se escribe poniendo su símbolo entre corchetes. Una velocidad es una longitud dividida por un tiempo, y, por tanto, $[v]=LT^{-1}$.
:::

:::osservazione{#dimensioni titolo="Homogeneidad dimensional"}
Una fórmula física solo es correcta si es **homogénea**, es decir, si cumple dos condiciones. Los dos miembros de la igualdad deben tener la misma dimensión y todos los términos de una suma deben tener la misma dimensión. Añadir una longitud y un tiempo no tiene sentido. El cheque se realiza reemplazando cada cantidad con su dimensión. La densidad $\rho$ es una masa dividida por un volumen, y, por tanto, $[\rho]=ML^{-3}$, y la presión $p$ es una fuerza dividida por un área, y, por tanto, $[p]=ML^{-1}T^{-2}$. El producto $\rho v^2$ tiene la dimensión de una presión:
$$
[v]=LT^{-1},\qquad [a]=LT^{-2},\qquad
[\rho v^2]=(ML^{-3})(L^2T^{-2})=ML^{-1}T^{-2}=[p].
$$
El cheque revela errores. En la fórmula $x=v_0t+at$, el término $v_0t$ tiene una dimensión $LT^{-1}\cdot T=L$, es decir, es una longitud. El término $at$ tiene dimensión $LT^{-2}\cdot T=LT^{-1}$, es decir, es una velocidad. Los dos términos tienen diferentes dimensiones, y, por tanto, la fórmula es incorrecta. Con $at^2$ en lugar de $at$, el segundo término tiene la dimensión $LT^{-2}\cdot T^2=L$ y la fórmula es homogénea.
:::

:::osservazione{titolo="Límites de las comprobaciones dimensionales"}
Una fórmula homogénea no es necesariamente correcta, porque las dimensiones no ven coeficientes numéricos. Las fórmulas $x=v_0t+at^2$ y $x=v_0t+\dfrac{at^2}{2}$ son ambas homogéneas, y solo la segunda describe el movimiento con aceleración constante. Por tanto, el control dimensional permite descartar una fórmula incorrecta y no prueba que una fórmula sea correcta.

El mismo método da la unidad de una constante. Si una fuerza es proporcional a la velocidad, $F=bv$, la constante se aísla, $b=\dfrac Fv$, y se obtiene $[b]=\dfrac{MLT^{-2}}{LT^{-1}}=MT^{-1}$. La unidad de $b$ es, por tanto, $\mathrm{kg/s}$.

El argumento de un exponencial, un logaritmo o una función trigonométrica es siempre un número puro, es decir, adimensional. En la función $\exp\!\left(-\dfrac{t}{\tau}\right)$, el tiempo $t$ se divide por otro tiempo $\tau$, y la relación es un número puro. En seno y coseno el argumento es un ángulo, y uno debe saber si la fórmula lo requiere en grados o en radianes.
:::

:::esempio{titolo="Cálculo de exponentes sin inventar un coeficiente"}
Las dimensiones también permiten encontrar la forma de una fórmula. Se desea saber cómo el tiempo de oscilación $t_c$ de unpéndulo depende de su longitud $\ell$ y de la aceleración de la gravedad$g$. Se supone que $t_c=C\,\ell^\alpha g^\beta$, con $C$ un número puro y $\alpha$, $\beta$ exponentes por encontrar. La dimensión de $\ell^\alpha g^\beta$ es $L^\alpha\cdot(LT^{-2})^\beta=L^{\alpha+\beta}T^{-2\beta}$. Debe ser igual a la de un tiempo, $T$, es decir, $L^0T^1$. Igualando los exponentes de $L$ y $T$ se obtiene:
$$
\alpha+\beta=0,\qquad-2\beta=1,
\qquad\alpha=\dfrac12,\quad\beta=-\dfrac12.
$$
La fórmula es $t_c=C\sqrt{\dfrac\ell g}$. Un péndulo cuatro veces más largo tiene el doble de tiempo de oscilación, porque $\sqrt4=2$. El valor de $C$ no puede obtenerse de las dimensiones. Se obtiene de las leyes de la mecánica, que para oscilaciones pequeñas dan $C=2\pi$, o de una medida. El resultado también se mantiene solo si el tiempo realmente depende de $\ell$ y $g$ solo.
:::

## 4. Partes de un sistema y magnitudes extensivas e intensivas
:::definizione{#estensive-intensive titolo="Cómo cambia una magnitud al dividir una muestra"}
Las cantidades que describen una muestra de materia se dividen en dos tipos, de acuerdo con lo que sucede cuando se considera una cantidad mayor del mismo material.

- Una magnitud **extensiva** depende de la cantidad de materia. Si se unen dos muestras, sus valores se suman. La masa, el volumen y la energía son extensos.
- Una magnitud **intensiva** no depende de la cantidad de materia. La temperatura, la presión y la densidad son intensas. Un vaso de agua y una piscina a la misma temperatura tienen masas diferentes y la misma temperatura.
:::

:::esempio{titolo="División de una muestra homogénea"}
Un bloque homogéneo de masa $m$ y volumen $V$ se corta en cuatro partes iguales. Cada parte tiene masa $\dfrac m4$ y volumen $\dfrac V4$, y, por tanto, la masa y el volumen son extensos. La densidad de cada parte es $\rho=\dfrac{\dfrac m4}{\dfrac V4}=\dfrac mV$, igual a la de todo el bloque, y, por tanto, la densidad es intensiva. El factor 4 aparece en el numerador y el denominador y cancela. Por la misma razón, la proporción de dos cantidades extensas es siempre una cantidad intensiva.
:::

![En un mismo material homogéneo la masa y el volumen aumentan con pendiente constante igual a la densidad.](/figure/fisica-semestre-filtro/metodi-della-fisica/density-es.svg)

:::osservazione{titolo="Estado de la materia y mezclas"}
Cuando se unen dos muestras iguales a la misma temperatura, la masa se duplica y la temperatura permanece igual. Cuando se unen dos muestras a diferentes temperaturas, la temperatura final es intermedia y se calcula con un balance de energía, descrito en la unidad de termodinámica. Una cantidad intensiva es, por tanto, una cantidad que no depende de la cantidad, y su valor todavía cambia si cambia el estado del sistema.

La densidad de una mezcla se calcula dividiendo la masa total por el volumen total. Por ejemplo, $100\,\mathrm{g}$ de un líquido con volumen $100\,\mathrm{cm^3}$ se mezclan con $80\,\mathrm{g}$ de otro líquido con volumen $100\,\mathrm{cm^3}$. Si se añaden los volúmenes, la densidad de la mezcla es $\dfrac{180\,\mathrm{g}}{200\,\mathrm{cm^3}}=0{,}90\,\mathrm{g/cm^3}$. En este caso coincide con la media de las dos densidades solo porque los dos volúmenes son iguales. Para algunos pares de líquidos, como el agua y el alcohol, el volumen de la mezcla es ligeramente menor que la suma de los volúmenes. En los ejercicios se supone que los volúmenes se suman, y se establece esta suposición.
:::

## 5. Despeje de fórmulas, pendientes y áreas
:::osservazione{#grafici titolo="Una relación física debe conservar las unidades"}
Se obtiene una **fórmula inversa** aislando otra cantidad de la misma fórmula. A partir de la densidad $\rho=\dfrac mV$, la masa se encuentra multiplicando ambos lados por $V$, es decir, $m=\rho V$, y luego el volumen dividiendo por $\rho$, es decir, $V=\dfrac m\rho$. La cantidad se aísla primero con letras y los números se sustituyen solo al final, con unidades mutuamente consistentes.

Muchas leyes físicas tienen la forma $y=kx+b$, cuyo gráfico es una recta. El número $k$ es la **pendiente** e indica cuánto cambia $y$ cuando $x$ aumenta en una unidad. Se calcula a partir de dos puntos de la línea con $k=\dfrac{\Delta y}{\Delta x}$, donde el símbolo $\Delta$ indica una diferencia entre el valor final y el inicial. El número $b$ es la **ordenada en el origen**, es decir, el valor de $y$ cuando $x=0$.
:::

:::esempio{titolo="Ecuaciones entre magnitudes y valores numéricos"}
Un punto se mueve de acuerdo con la ley $x(t)=(2\,\mathrm{m/s})\,t+1\,\mathrm{m}$. La pendiente es $2\,\mathrm{m/s}$ y es la velocidad. La intercepción es $1\,\mathrm{m}$ y es la posición en el tiempo $t=0$. Después de $1\,\mathrm{s}$ la posición es $3\,\mathrm{m}$ y después de $2\,\mathrm{s}$ es $5\,\mathrm{m}$. El tiempo se ha duplicado y la posición no, y, por tanto, $x$ y $t$ no son directamente proporcionales. Dos magnitudes solo son **directamente proporcionales** si la recta pasa por el origen, es decir, si $b=0$. Los coeficientes de la ley tienen una unidad, que debe escribirse: el formulario $x=2t+1$ sin unidades no dice si los tiempos son en segundos o minutos.
:::

![Dos puntos de la recta posición-tiempo indican una variación de 6 m en 3 s. La ordenada en el origen es 1 m.](/figure/fisica-semestre-filtro/metodi-della-fisica/position-es.svg)

:::osservazione{titolo="Distinción entre pendiente y área"}
Dos piezas diferentes de información se leen de un gráfico, la pendiente y el área.

La **pendiente** se calcula con las diferencias entre dos puntos, $\dfrac{\Delta y}{\Delta x}$, y no con la relación $\dfrac yx$ de las coordenadas de un solo punto. En la figura anterior los puntos $(0\,\mathrm{s};1\,\mathrm{m})$ y $(3\,\mathrm{s};7\,\mathrm{m})$ dan $\dfrac{7-1}{3-0}=2\,\mathrm{m/s}$. Si el gráfico es una curva, la relación de las diferencias da la pendiente promedio sobre el intervalo, y la pendiente en un punto es la de la línea tangente en ese punto.

El **área** entre el gráfico y el eje horizontal tiene como unidad el producto de las unidades de los dos ejes. En un gráfico de velocidad-tiempo la pendiente tiene la unidad $\dfrac{\mathrm{m/s}}{\mathrm{s}}=\mathrm{m/s^2}$ y es la aceleración. El área tiene la unidad $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$ y es el desplazamiento. Se calcula con rectángulos donde la velocidad es constante y con triángulos o trapecios donde varía linealmente. Un área que se encuentra por debajo del eje de tiempo corresponde a una velocidad negativa y se cuenta con un signo menos.
:::

![Dos segundos de velocidad positiva y dos de velocidad negativa producen áreas de signos opuestos.](/figure/fisica-semestre-filtro/metodi-della-fisica/signed-area-es.svg)

:::esempio{titolo="Desplazamiento, distancia y duración"}
Un punto se mueve en $3\,\mathrm{m/s}$ para $2\,\mathrm{s}$ y luego en $-1\,\mathrm{m/s}$ para otro $2\,\mathrm{s}$, es decir, vuelve atrás. Las dos áreas son $3\cdot2=6\,\mathrm{m}$ y $-1\cdot2=-2\,\mathrm{m}$. El **desplazamiento** es la suma con signos, $6\,\mathrm{m}-2\,\mathrm{m}=4\,\mathrm{m}$, e indica qué tan lejos está el punto desde el principio. La **distancia recorrida** es la suma sin signos, $6\,\mathrm{m}+2\,\mathrm{m}=8\,\mathrm{m}$. La velocidad media es el desplazamiento dividido por el tiempo total, $\dfrac{4\,\mathrm{m}}{4\,\mathrm{s}}=1\,\mathrm{m/s}$.
:::

:::esempio{titolo="La inversión de una potencia conserva su significado geométrico"}
El volumen de una esfera de radio $r$ es $V=\dfrac43\pi r^3$. Para encontrar el radio del volumen, primero se aísla $r^3$, multiplicando ambos lados por 3 y dividiendo por $4\pi$, y luego se toma la raíz cúbica.
$$
r^3=\dfrac{3V}{4\pi},\qquad r=\sqrt[3]{\dfrac{3V}{4\pi}}.
$$
La comprobación dimensional confirma el resultado, porque la raíz cúbica de un volumen, $L^3$, es una longitud, $L$. Dado que el volumen depende del cubo del radio, si el radio se duplica, el volumen se vuelve $2^3=8$ veces mayor, y si el radio se reduce a la mitad, el volumen se vuelve un octavo. Por tanto, un aumento del 10% en el radio aumenta el volumen en aproximadamente un 33%, debido a $1{,}1^3\simeq1{,}33$.
:::

## 6. Ángulos y funciones trigonométricas
:::definizione{#trigonometria titolo="Seno, coseno, tangente y radianes"}
En un triángulo rectángulo se considera uno de los dos ángulos agudos, $\theta$. El lado que mira hacia el ángulo recto es la hipotenusa. De los otros dos lados, una cara $\theta$ (lado opuesto) y la otra es un lado $\theta$ (lado adyacente). Se definen tres relaciones.

- El **seno** es el lado opuesto dividido por la hipotenusa.
- El **coseno** es el lado adyacente dividido por la hipotenusa.
- La **tangente** es el lado opuesto dividido por el lado adyacente.

Para ángulos mayores que $90^\circ$ se utiliza la **circunferencia unidad**, es decir, la circunferencia de radio 1 centrada en el origen. El ángulo $\theta$ se mide desde el semieje positivo $x$, en sentido antihorario. El punto del círculo correspondiente a $\theta$ tiene $\cos\theta$ como abscisas y $\sin\theta$ como ordenadas. Dos relaciones se mantienen.
$$
\sin^2\theta+\cos^2\theta=1,\qquad
\tan\theta=\dfrac{\sin\theta}{\cos\theta}\quad(\cos\theta\ne0).
$$
Los ángulos se miden en grados o en **radianes**. La medida en radianes es la longitud $s$ del arco dividido por el radio $r$, es decir, $\theta=\dfrac sr$. Toda la circunferencia es $2\pi r$ de largo, y, por tanto, un giro completo es igual a $\dfrac{2\pi r}{r}=2\pi\,\mathrm{rad}$, que corresponde a $360^\circ$.
:::
![Circunferencia unidad con un ángulo de 120 grados, coseno negativo y seno positivo.](/figure/fisica-semestre-filtro/metodi-della-fisica/circle-es.svg)

:::osservazione{titolo="Conversión de ángulos y comprobación de signos"}
Dado que $360^\circ=2\pi\,\mathrm{rad}$, para ir de grados a radianes uno multiplica por $\dfrac{\pi}{180}$, y para el reverso uno multiplica por $\dfrac{180}{\pi}$. Por ejemplo $60^\circ=60\cdot\dfrac{\pi}{180}=\dfrac{\pi}{3}\,\mathrm{rad}$. El radian es una relación de dos longitudes, y, por tanto, es un número puro. La calculadora tiene dos modos, grados y radianes, y el conjunto debe corresponder al dato ingresado.

Los valores a recordar son los siguientes.

| Ángulo | Seno | Coseno |
| --- | --- | --- |
| $30^\circ$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ |
| $45^\circ$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ |
| $60^\circ$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ |

El signo de seno y coseno depende del cuadrante en el que cae el ángulo, porque son las coordenadas de un punto. Entre $90^\circ$ y $180^\circ$ el punto tiene abscisas negativas y ordenadas positivas, y, por tanto, el coseno es negativo y el seno positivo, como en la figura. Entre $180^\circ$ y $270^\circ$ ambos son negativos. La tangente tiene el mismo valor para dos ángulos que difieren en $180^\circ$. Cuando se encuentra un ángulo desde su tangente, el cuadrante se comprueba por tanto desde los signos de seno y coseno.
:::

## 7. Vectores, componentes y suma
:::definizione{#componenti titolo="Un escalar y un vector aportan información distinta"}
Las cantidades físicas son de dos tipos.

- Un **escalar** se describe completamente por un número con su unidad. La masa, el tiempo y la temperatura son escalares.
- Un **vector** se describe mediante tres elementos de información: la **magnitud**, es decir, la intensidad, la **dirección**, es decir, la línea a lo largo de la cual actúa, y el **sentido**, es decir, una de las dos formas a lo largo de esa línea. El desplazamiento, la velocidad y la fuerza son vectores. Está dibujado como una flecha y escrito como una letra con una flecha arriba, $\vec a$. Su magnitud está escrita $a$.

Decir que una fuerza de $10\,\mathrm{N}$ actúa sobre un cuerpo no es suficiente, porque el efecto depende de dónde apunta la fuerza.

Para los cálculos, un vector se resuelve en **componentes** a lo largo de dos ejes perpendiculares, $x$ y $y$. El componente $a_x$ es la proyección del vector en el eje $x$ y el componente $a_y$ es la proyección en el eje $y$. Si $\theta$ es el ángulo entre el vector y el semieje positivo $x$, medido en sentido antihorario, el vector es la hipotenusa de un triángulo rectángulo cuyos otros dos lados son los componentes. Así que:
$$
a_x=a\cos\theta,\qquad a_y=a\sin\theta,\qquad
a=\sqrt{a_x^2+a_y^2}.
$$
La tercera fórmula es el teorema de Pitágoras. Un vector de magnitud $10\,\mathrm{N}$ con $\theta=30^\circ$, por ejemplo, tiene componentes $a_x=10\cdot\dfrac{\sqrt3}{2}\simeq8{,}7\,\mathrm{N}$ y $a_y=10\cdot\dfrac12=5{,}0\,\mathrm{N}$. Los componentes tienen la misma unidad que el vector. Un componente es negativo cuando el vector apunta en el sentido negativo de ese eje. La magnitud es siempre positiva o cero.
:::

:::osservazione{titolo="Elección de los ejes de coordenadas"}
Las fórmulas con coseno para $x$ y seno para $y$ se mantienen cuando el ángulo se mide desde el eje $x$. Si el problema da el ángulo con relación al eje $y$, los papeles se intercambian: el componente $y$ es el lado adyacente al ángulo y se obtiene con el coseno, el componente $x$ es el lado opuesto y se obtiene con el seno. Un dibujo muestra cuál de los dos casos se aplica. Si los ejes se giran, los componentes cambian, mientras que el vector y su magnitud permanecen iguales.
:::

:::definizione{#operazioni-vettori titolo="Suma, resta y multiplicación por un escalar"}
Dos vectores de la misma cantidad, por ejemplo dos fuerzas, se añaden añadiendo los componentes a lo largo del mismo eje. La diferencia se calcula de la misma manera, con un signo menos.
$$
(\vec{a}\pm\vec{b})_x=a_x\pm b_x,\qquad
(\vec{a}\pm\vec{b})_y=a_y\pm b_y.
$$
En un dibujo la suma se construye con el método de **punta a cola**. Se dibuja el primer vector, luego se hace que el segundo comience desde la punta del primero. El vector suma, llamado **resultante**, va desde la cola del primero hasta la punta del segundo. La diferencia $\vec{a}-\vec{b}$ es la suma de $\vec{a}$ y el vector opuesto a $\vec{b}$, que tiene la misma magnitud y dirección que $\vec b$ y el sentido opuesto.
:::
![Suma de dos desplazamientos colocando el origen del segundo en el extremo del primero y vector resultante en la misma escala y coordenadas.](/figure/fisica-semestre-filtro/metodi-della-fisica/addition-es.svg)

:::esempio{titolo="Módulos, direcciones y operaciones permitidas"}
Dados $\vec{a}=(3;2)\,\mathrm{m}$ y $\vec{b}=(-1;4)\,\mathrm{m}$, la suma tiene componentes $3+(-1)=2$ y $2+4=6$, es decir, $\vec a+\vec b=(2;6)\,\mathrm{m}$. Su magnitud es $\sqrt{2^2+6^2}=\sqrt{40}\simeq6{,}3\,\mathrm{m}$. Las magnitudes de los dos vectores son $\sqrt{13}\simeq3{,}6\,\mathrm{m}$ y $\sqrt{17}\simeq4{,}1\,\mathrm{m}$, y su suma es $7{,}7\,\mathrm{m}$, que difiere de $6{,}3\,\mathrm{m}$. La magnitud de la suma es igual a la suma de las magnitudes solo si los dos vectores tienen la misma dirección y sentido. Si tienen sentidos opuestos, es igual a la diferencia de magnitudes, y en los otros casos tiene un valor intermedio. Si los dos vectores son perpendiculares, la magnitud de la suma se calcula con el teorema de Pitágoras aplicado a las dos magnitudes.

Multiplicar un vector por un número $c$ significa multiplicar todos sus componentes por $c$. La magnitud se multiplica por el valor absoluto de $c$, la dirección permanece igual y el sentido se invierte si $c$ es negativo. Si el factor es una cantidad con una unidad, la unidad del resultado cambia también. La masa multiplicada por la aceleración, por ejemplo, da una fuerza. La suma de dos vectores tiene un significado solo entre cantidades del mismo tipo, y, por tanto, no se añade una fuerza a un desplazamiento.
:::

## 8. Dos productos con significados distintos
:::definizione{#prodotti-vettori titolo="Producto escalar y producto vectorial"}
Dos vectores se multiplican juntos de dos maneras diferentes, lo que da resultados de diferentes tipos.

El **producto escalar** da un número como resultado. Se escribe con un punto y se calcula multiplicando las dos magnitudes por el coseno del ángulo $\theta$ entre los vectores. El factor $b\cos\theta$ es la proyección de $\vec b$ a lo largo de $\vec a$, y, por tanto, el producto escalar mide cuánto apunta un vector a lo largo del otro. Con los componentes se calcula sumando los productos de los componentes correspondientes.
$$
\vec{a}\cdot\vec{b}=ab\cos\theta=a_xb_x+a_yb_y+a_zb_z.
$$
El **producto vectorial** da como resultado un vector. Está escrito con el símbolo $\times$ y tiene las siguientes propiedades.

- Su magnitud es $ab\sin\theta$, igual al área del paralelogramo cuyos lados son los dos vectores.
- Su dirección es perpendicular al plano que contiene los dos vectores.
- Su sentido está dado por la **regla de la mano derecha**. El pulgar apunta a lo largo $\vec a$ y los otros dedos a lo largo $\vec b$. El producto $\vec a\times\vec b$ sale de la palma.

Con los componentes se calcula de la siguiente manera:
$$
\vec{a}\times\vec{b}=(a_yb_z-a_zb_y;\ a_zb_x-a_xb_z;\ a_xb_y-a_yb_x).
$$
:::
![El producto escalar mide una proyección y el módulo del producto vectorial es el área del paralelogramo.](/figure/fisica-semestre-filtro/metodi-della-fisica/products-es.svg)

:::osservazione{titolo="Signos, trabajo y momento de una fuerza"}
El signo del producto escalar depende del coseno. Es positivo si el ángulo entre los vectores es menor que $90^\circ$, cero si los vectores son perpendiculares y negativo si el ángulo es mayor que $90^\circ$. La aplicación principal es el **trabajo** de una fuerza constante, $W=\vec{F}\cdot\Delta\vec{r}=F\,\Delta r\cos\theta$, donde $\Delta\vec r$ es el desplazamiento. Una fuerza perpendicular al desplazamiento hace cero trabajo, porque $\cos90^\circ=0$. El producto escalar también da el ángulo entre dos vectores, con $\cos\theta=\dfrac{\vec{a}\cdot\vec{b}}{ab}$.

El producto vectorial es cero si los vectores son paralelos, porque $\sin0^\circ=0$, y es mayor si son perpendiculares. El orden de los factores importa: intercambiarlos invierte el sentido, $\vec{b}\times\vec{a}=-\vec{a}\times\vec{b}$. En el producto escalar el pedido no hace ninguna diferencia. Para dos vectores en el plano $xy$, el producto vectorial apunta a lo largo del eje $z$ e igual a $a_xb_y-a_yb_x$. Si este número es positivo, el vector sale de la página hacia el espectador, con $x$ a la derecha y $y$ hacia arriba.

La aplicación principal es el **momento de una fuerza** (par), $\vec\tau=\vec{r}\times\vec{F}$, que mide la capacidad de la fuerza para hacer girar un cuerpo alrededor de un punto. El vector $\vec r$ va desde el punto de rotación hasta el punto en el que se aplica la fuerza. La magnitud es $rF\sin\theta=Fb$, donde $b$ es el **brazo de palanca**, es decir, la distancia entre el punto de rotación y la línea a lo largo de la cual actúa la fuerza. Una puerta se empuja lejos de las bisagras, porque con un brazo de palanca más largo la misma fuerza produce un momento más grande.

El trabajo y el momento son producto de una fuerza y de una longitud, y son cantidades diferentes. El trabajo es escalar y se mide en julios. El momento es un vector y se mide en $\mathrm{N\,m}$.
:::
