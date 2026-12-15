---
titolo: Magnitudes físicas, unidades de medida y vectores
sommario: Cómo se mide una magnitud física en el Sistema Internacional, cómo se comprueban las fórmulas y los resultados mediante el análisis dimensional y las cifras significativas y cómo se opera con los vectores que describen desplazamientos, fuerzas, trabajo y momentos.
---

## Magnitudes físicas y medida

:::definizione{#grandezza-fisica titolo="Magnitud física"}
Una **magnitud física** es una propiedad de un cuerpo o de un fenómeno que se puede medir, es decir, comparar con un patrón de la misma naturaleza elegido como **unidad de medida**. La medida es el número que expresa cuántas veces está contenida la unidad en la magnitud, y el valor de la magnitud se escribe como el producto de ese número por la unidad.
$$
\ell = 2{,}5\,\mathrm{m}
\quad\text{significa}\quad
\ell = 2{,}5 \cdot (1\,\mathrm{m}) .
$$
El número depende de la unidad elegida, pues una misma longitud vale $2{,}5$ en metros y $250$ en centímetros. Por ello, un resultado numérico en física *solo* está completo cuando va acompañado de la unidad de medida.
:::

:::definizione{#grandezze-fondamentali-e-derivate titolo="Magnitudes fundamentales y derivadas"}
Las **magnitudes fundamentales** (o básicas) constituyen un pequeño conjunto de magnitudes que se eligen como independientes, cada una con su propia unidad definida de forma autónoma. Las **magnitudes derivadas** se definen a partir de las fundamentales mediante una relación matemática, y su unidad se deduce de la misma relación. La velocidad media es el cociente entre un desplazamiento y un intervalo de tiempo, $v = \dfrac{\Delta x}{\Delta t}$, por lo que se mide en metros por segundo, $\mathrm{m/s}$. El área de un rectángulo es el producto de dos longitudes, por lo que se mide en $\mathrm{m^2}$.
:::

## El Sistema Internacional

:::definizione{#sistema-internazionale titolo="Sistema Internacional de Unidades"}
El **Sistema Internacional** (SI) establece siete magnitudes fundamentales y sus respectivas unidades.

| Magnitud | Unidad | Símbolo |
|---|---|---|
| longitud | metro | $\mathrm{m}$ |
| masa | kilogramo | $\mathrm{kg}$ |
| tiempo | segundo | $\mathrm{s}$ |
| intensidad de corriente eléctrica | amperio | $\mathrm{A}$ |
| temperatura termodinámica | kelvin | $\mathrm{K}$ |
| cantidad de sustancia | mol | $\mathrm{mol}$ |
| intensidad luminosa | candela | $\mathrm{cd}$ |

Desde 2019, cada unidad básica se define fijando el valor exacto de una constante de la naturaleza. El segundo se define a partir de la frecuencia de una transición del átomo de cesio 133, el metro a partir de la velocidad de la luz en el vacío, $c = 299\,792\,458\,\mathrm{m/s}$, y el kilogramo a partir de la constante de Planck. En mecánica bastan el metro, el kilogramo y el segundo. El kelvin y el mol aparecen en termodinámica.

Algunas unidades derivadas tienen nombre propio, como el newton para la fuerza, $1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2}$, el julio para el trabajo y la energía, $1\,\mathrm{J} = 1\,\mathrm{N\cdot m}$, el vatio para la potencia, $1\,\mathrm{W} = 1\,\mathrm{J/s}$, y el pascal para la presión, $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$. Cada una de ellas siempre puede expresarse en función de las unidades básicas. Por ejemplo, $1\,\mathrm{J} = 1\,\mathrm{kg\cdot m^2/s^2}$.
:::

:::definizione{#multipli-e-sottomultipli titolo="Múltiplos y submúltiplos"}
Para expresar valores muy grandes o muy pequeños se antepone al símbolo de la unidad un **prefijo** que multiplica la unidad por una potencia de diez.

| Prefijo | Símbolo | Factor |
|---|---|---|
| tera | $\mathrm{T}$ | $10^{12}$ |
| giga | $\mathrm{G}$ | $10^{9}$ |
| mega | $\mathrm{M}$ | $10^{6}$ |
| kilo | $\mathrm{k}$ | $10^{3}$ |
| centi | $\mathrm{c}$ | $10^{-2}$ |
| mili | $\mathrm{m}$ | $10^{-3}$ |
| micro | $\mu$ | $10^{-6}$ |
| nano | $\mathrm{n}$ | $10^{-9}$ |
| pico | $\mathrm{p}$ | $10^{-12}$ |

El prefijo forma una unidad con el símbolo, por lo que un exponente también se aplica al prefijo, como en $1\,\mathrm{cm^2} = (10^{-2}\,\mathrm{m})^2 = 10^{-4}\,\mathrm{m^2}$ y $1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}$. En el caso de la masa, los prefijos se aplican al gramo, puesto que el kilogramo ya contiene el prefijo kilo, de modo que $1\,\mathrm{mg} = 10^{-3}\,\mathrm{g} = 10^{-6}\,\mathrm{kg}$.
:::

:::osservazione{#conversione-di-unita titolo="Conversión de unidades"}
Para cambiar de unidad se sustituye cada unidad por su valor en la nueva unidad y se simplifica como en un producto de números. Para una velocidad de $90\,\mathrm{km/h}$, puesto que $1\,\mathrm{km} = 1000\,\mathrm{m}$ y $1\,\mathrm{h} = 3600\,\mathrm{s}$, se obtiene
$$
90\,\frac{\mathrm{km}}{\mathrm{h}} = 90 \cdot \frac{1000\,\mathrm{m}}{3600\,\mathrm{s}} = 25\,\mathrm{m/s} .
$$
El cociente $\dfrac{3600}{1000}$ vale $3{,}6$, por lo que se pasa de $\mathrm{km/h}$ a $\mathrm{m/s}$ dividiendo por $3{,}6$ y en sentido inverso multiplicando por $3{,}6$. Cuando una unidad aparece elevada a una potencia, el factor de conversión se eleva a la misma potencia. Por tanto, una densidad de $1\,\mathrm{g/cm^3}$ equivale a
$$
1\,\frac{\mathrm{g}}{\mathrm{cm^3}} = \frac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}} = 10^{3}\,\mathrm{kg/m^3} .
$$
:::

## Análisis dimensional

:::definizione{#dimensioni titolo="Dimensiones de una magnitud"}
Las **dimensiones** de una magnitud indican cómo depende de las magnitudes fundamentales, independientemente de las unidades elegidas. En mecánica se denota por $[L]$ la longitud, por $[M]$ la masa y por $[T]$ el tiempo, y las dimensiones de una magnitud $G$ se escriben como $[G] = [L^{a} M^{b} T^{c}]$, con exponentes que se deducen de la definición de $G$. Por ejemplo,
$$
[v] = \frac{[L]}{[T]} = [L\,T^{-1}],
\qquad
[a] = [L\,T^{-2}],
\qquad
[F] = [m]\,[a] = [M\,L\,T^{-2}] .
$$
Una magnitud cuyos exponentes son todos nulos se denomina **adimensional** y se escribe $[1]$. Son adimensionales los números puros, como $2$ o $\pi$, y los ángulos en radianes, porque un ángulo en radianes es el cociente entre la longitud de un arco y el radio.
:::

:::teorema{#omogeneita-dimensionale titolo="Principio de homogeneidad dimensional"}
Es el principio que debe cumplir toda relación física correcta.

- Los dos miembros de una igualdad tienen las mismas dimensiones.
- Solo se suman o restan términos con las mismas dimensiones.
- El argumento de funciones como $\sin$, $\cos$, $\exp$ y $\ln$ es adimensional.

El principio se deduce de la definición de medida, ya que una igualdad entre magnitudes sigue siendo válida al cambiar las unidades *solo si* todos los términos se transforman con el mismo factor. El argumento de $\exp$ debe ser adimensional porque $e^{x} = 1 + x + \dfrac{x^2}{2} + \dots$ suma potencias distintas de $x$. El principio sirve para comprobar una fórmula antes de utilizarla. Una fórmula que no es homogénea es necesariamente errónea, mientras que una fórmula homogénea aún puede contener un coeficiente numérico incorrecto. En la ecuación horaria $x = x_0 + v_0 t + \dfrac{1}{2} a t^2$ cada término tiene dimensión $[L]$, puesto que $[v_0 t] = [L\,T^{-1}]\,[T] = [L]$ y $[a t^2] = [L\,T^{-2}]\,[T^2] = [L]$.
:::

:::esempio{titolo="Período del péndulo mediante el análisis dimensional"}
Se supone que el período $T$ de las pequeñas oscilaciones de un péndulo depende únicamente de la longitud $\ell$ del hilo, de la masa $m$ y de $g$, según la expresión $T = k\,\ell^{\alpha} m^{\beta} g^{\gamma}$, con $k$ adimensional. Las dimensiones de ambos miembros son
$$
[T] = [L]^{\alpha}\,[M]^{\beta}\,[L\,T^{-2}]^{\gamma} = [L^{\alpha + \gamma}\, M^{\beta}\, T^{-2\gamma}] ,
$$
y al igualar los exponentes de $[L]$, $[M]$ y $[T]$ se obtiene el sistema
$$
\begin{cases}
\alpha + \gamma = 0 \\[4pt]
\beta = 0 \\[4pt]
-2\gamma = 1
\end{cases}
$$
por lo tanto, $\gamma = -\dfrac{1}{2}$, $\alpha = \dfrac{1}{2}$, $\beta = 0$ y
$$
T = k\,\sqrt{\frac{\ell}{g}} .
$$
El período **no depende de la masa**. El análisis dimensional no proporciona la constante $k$, cuyo valor es $2\pi$, como se deduce en el tema sobre oscilaciones y movimiento armónico.
:::

## Notación científica y cifras significativas

:::definizione{#notazione-scientifica titolo="Notación científica"}
Un número está escrito en **notación científica** cuando tiene la forma $a \cdot 10^{n}$, con $1 \leq |a| < 10$ y $n$ entero. La masa de la Tierra es aproximadamente $5{,}97 \cdot 10^{24}\,\mathrm{kg}$ y el radio del átomo de hidrógeno en el modelo de Bohr es de unos $5{,}3 \cdot 10^{-11}\,\mathrm{m}$. En esta forma, los productos y cocientes se calculan separando los coeficientes de las potencias de diez.
$$
(3{,}0 \cdot 10^{8}) \cdot (2{,}0 \cdot 10^{-3}) = 6{,}0 \cdot 10^{5},
\qquad
\frac{6{,}0 \cdot 10^{5}}{1{,}5 \cdot 10^{2}} = 4{,}0 \cdot 10^{3} .
$$
:::

:::definizione{#cifre-significative titolo="Cifras significativas"}
Toda medida tiene una incertidumbre, y el número de cifras con que se escribe un valor indica su precisión. Las **cifras significativas** de un número son todas las cifras a partir de la primera distinta de cero por la izquierda. Los ceros iniciales solo indican la posición de la coma decimal. Por tanto, $0{,}00470$ tiene tres cifras significativas, es decir, $4$, $7$ y el cero final, y $2{,}50\,\mathrm{kg}$ indica una precisión de una centésima de kilogramo, mientras que $2{,}5\,\mathrm{kg}$ indica una precisión de una décima. La notación científica elimina la ambigüedad de los ceros finales en los números enteros, pues $1{,}20 \cdot 10^{3}\,\mathrm{m}$ tiene tres cifras significativas y $1{,}2 \cdot 10^{3}\,\mathrm{m}$ tiene dos.
:::

:::osservazione{#cifre-nei-calcoli titolo="Cifras significativas en los cálculos"}
La precisión de un resultado calculado es, a lo sumo, la de los datos, y para redondearlo se utilizan dos reglas prácticas.

- En los productos y cocientes, el resultado tiene tantas cifras significativas como el dato que menos tenga.
- En las sumas y restas, el resultado tiene tantos decimales como el dato que menos tenga.

Si un coche recorre $125\,\mathrm{m}$ en $4{,}8\,\mathrm{s}$, la velocidad media es $\dfrac{125\,\mathrm{m}}{4{,}8\,\mathrm{s}} = 26{,}04\ldots\,\mathrm{m/s}$ y, puesto que $4{,}8$ tiene dos cifras significativas, el resultado se escribe $26\,\mathrm{m/s}$. En los pasos intermedios se conserva al menos una cifra más y solo se redondea el resultado final, de modo que los redondeos no se acumulen.
:::

:::definizione{#ordine-di-grandezza titolo="Orden de magnitud"}
El **orden de magnitud** de un número positivo es la potencia de diez más próxima al número en la escala logarítmica. Si se escribe el número como $a \cdot 10^{n}$ con $1 \leq a < 10$, el orden de magnitud es $10^{n}$ si $a < \sqrt{10} \approx 3{,}16$ y $10^{n+1}$ si $a \geq \sqrt{10}$. Un día dura $24 \cdot 3600\,\mathrm{s} = 8{,}64 \cdot 10^{4}\,\mathrm{s}$ y, puesto que $8{,}64 > 3{,}16$, el orden de magnitud es $10^{5}\,\mathrm{s}$. Las estimaciones por órdenes de magnitud sirven para comprobar los resultados, ya que un valor que difiere de la estimación en varios órdenes de magnitud indica un error de cálculo o de unidades.
:::

## Magnitudes escalares y vectoriales

:::definizione{#scalari-e-vettori titolo="Magnitudes escalares y vectoriales"}
Una magnitud **escalar** queda determinada por un número y su unidad, como la masa, el tiempo, la temperatura y la energía. Una magnitud **vectorial** requiere además una dirección y un sentido, y se representa mediante un vector, es decir, una flecha cuya longitud, a una escala dada, es la intensidad de la magnitud. Son vectoriales el desplazamiento, la velocidad, la aceleración y la fuerza. Se escribe $\vec{F}$ para el vector y $F$ o $|\vec{F}|$ para su **módulo**, que es un número no negativo con la unidad de la magnitud. En algunas magnitudes también importa el punto de aplicación. Una fuerza aplicada a un cuerpo extenso produce distintos efectos de rotación según el punto, y estos efectos se describen mediante el momento de la fuerza. La teoría geométrica de los vectores se trata en el tema sobre vectores en el plano y en el espacio de Álgebra lineal.
:::

:::definizione{#somma-di-vettori titolo="Suma de vectores"}
La **suma** $\vec{A} + \vec{B}$ se construye mediante la regla del triángulo. Se dibuja $\vec{B}$ con el origen en el extremo de $\vec{A}$, y la suma va desde el origen de $\vec{A}$ hasta el extremo de $\vec{B}$. Si los dos vectores se aplican en el mismo punto, la suma es la diagonal del paralelogramo cuyos lados son los dos vectores. En física, la suma tiene un significado directo. Dos desplazamientos sucesivos equivalen al desplazamiento resultante, y varias fuerzas aplicadas a la misma partícula equivalen a su **resultante**, que es su suma vectorial. El módulo de la suma satisface $|\vec{A} + \vec{B}| \leq A + B$, y la igualdad se cumple *solo* para vectores con la misma dirección y el mismo sentido. Dos fuerzas perpendiculares de $3\,\mathrm{N}$ y $4\,\mathrm{N}$ tienen una resultante de módulo $5\,\mathrm{N}$.

::grafico{vettori="0,0,4,1,A;4,1,5,4,B;0,0,5,4,A + B;0,0,1,3,B" segmenti="1,3,5,4" xmin=-0.6 xmax=5.8 ymin=-0.6 ymax=4.6 uguale=1 titolo="El desplazamiento $\vec{A}$ seguido de $\vec{B}$ equivale a $\vec{A} + \vec{B}$, que es también la diagonal del paralelogramo de lados $\vec{A}$ y $\vec{B}$"}

:::

:::definizione{#differenza-di-vettori titolo="Producto por un escalar y diferencia"}
El producto de un número $k$ por un vector $\vec{A}$ es el vector $k\vec{A}$ de módulo $|k|\,A$, con la dirección de $\vec{A}$, el mismo sentido si $k > 0$ y sentido opuesto si $k < 0$. Cuando $k$ es una magnitud física, el producto cambia también la unidad. La cantidad de movimiento $m\vec{v}$ tiene la dirección y el sentido de la velocidad y se mide en $\mathrm{kg\cdot m/s}$. La **diferencia** es $\vec{A} - \vec{B} = \vec{A} + (-\vec{B})$ y, si los dos vectores se aplican en el mismo punto, $\vec{A} - \vec{B}$ va desde el extremo de $\vec{B}$ hasta el extremo de $\vec{A}$. Por eso, el desplazamiento entre las posiciones $\vec{r}_1$ y $\vec{r}_2$ es $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$. Del mismo modo, la variación de velocidad $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ es distinta de cero cada vez que la velocidad cambia de dirección, *incluso* si su módulo sigue siendo el mismo.

::grafico{vettori="0,0,1,3,r₁;0,0,4,1,r₂;1,3,4,1,Δr" punti="1,3,pieno;4,1,pieno" xmin=-0.6 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="El desplazamiento $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$ va desde la posición inicial hasta la posición final"}

:::

## Componentes cartesianas y polares

:::definizione{#componenti-cartesiane titolo="Componentes cartesianas"}
Se fija un sistema de referencia cartesiano ortogonal $Oxyz$ y se denotan por $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ los **vectores unitarios** de los ejes, es decir, los vectores adimensionales de módulo $1$ orientados como los ejes. Todo vector se escribe de manera única como
$$
\vec{A} = A_x\,\hat{\imath} + A_y\,\hat{\jmath} + A_z\,\hat{k} ,
$$
y los números $A_x$, $A_y$, $A_z$, que tienen la unidad de $\vec{A}$, son sus **componentes cartesianas**. También se escribe $\vec{A} = (A_x, A_y, A_z)$. La componente $A_x$ es la proyección de $\vec{A}$ sobre el eje $x$, con signo positivo si la proyección tiene el mismo sentido que el eje y negativo si tiene sentido opuesto. Por el teorema de Pitágoras, el módulo es
$$
A = \sqrt{A_x^2 + A_y^2 + A_z^2} .
$$
El vector unitario asociado a un vector no nulo es $\hat{u}_A = \dfrac{\vec{A}}{A}$, que tiene módulo $1$, la dirección y el sentido de $\vec{A}$, y permite escribir $\vec{A} = A\,\hat{u}_A$ separando la intensidad de la dirección.
:::

:::teorema{#componenti-polari titolo="Componentes cartesianas y coordenadas polares"}
Sea $\vec{A}$ un vector del plano $xy$ de módulo $A$ y sea $\theta$ el ángulo que forma con el semieje positivo de las $x$, medido en sentido antihorario. Entonces
$$
A_x = A\cos\theta,
\qquad
A_y = A\sin\theta ,
$$
y, a la inversa,
$$
A = \sqrt{A_x^2 + A_y^2},
\qquad
\tan\theta = \frac{A_y}{A_x} \quad (A_x \neq 0) .
$$
Las dos primeras fórmulas se deducen de la definición del seno y el coseno en la circunferencia trigonométrica, puesto que el extremo de $\vec{A}$ aplicado en el origen se encuentra en la circunferencia de radio $A$. Por tanto, son válidas para cualquier ángulo $\theta$, aunque no sea agudo. El par $(A, \theta)$ es la descripción **polar** del vector, que resulta práctica cuando los datos son una intensidad y un ángulo. Las componentes cartesianas son prácticas para sumar. Para $A = 5$ y $\cos\theta = \dfrac{4}{5}$, $\sin\theta = \dfrac{3}{5}$ se obtiene $\vec{A} = (4, 3)$.

::grafico{vettori="0,0,4,3,A" segmenti="4,0,4,3;0,3,4,3" etichette="0.9,0.25,θ;1.5,-0.5,A cos θ;4.1,1.5,A sin θ" xmin=-0.6 xmax=5.4 ymin=-0.8 ymax=3.6 uguale=1 titolo="El vector $\vec{A}$ tiene módulo $5$ y forma con el eje $x$ el ángulo $\theta$ con $\cos\theta = \dfrac{4}{5}$, por lo que $A_x = 4$ y $A_y = 3$"}

:::

:::attenzione
La función $\arctan$ devuelve ángulos comprendidos entre $-90^\circ$ y $90^\circ$, por lo que proporciona el ángulo de $\vec{A}$ *solo* cuando $A_x > 0$. Para $\vec{A} = (-3, 4)$ se obtiene $\arctan\left(-\dfrac{4}{3}\right) \approx -53{,}1^\circ$, que es el ángulo del vector opuesto $(3, -4)$. Puesto que $\vec{A}$ está en el segundo cuadrante, su ángulo se obtiene sumando $180^\circ$, es decir, $\theta \approx 126{,}9^\circ$.

::grafico{vettori="0,0,-3,4,A;0,0,3,-4,−A" segmenti="-3,0,-3,4" xmin=-4 xmax=4 ymin=-4.6 ymax=4.6 uguale=1 titolo="El vector $\vec{A} = (-3, 4)$ forma con el eje $x$ el ángulo $126{,}9^\circ$. El ángulo $-53{,}1^\circ$ que da la arcotangente es el de $-\vec{A}$"}

:::

:::teorema{#operazioni-in-componenti titolo="Operaciones con componentes"}
Sean $\vec{A} = (A_x, A_y, A_z)$, $\vec{B} = (B_x, B_y, B_z)$ y $k$ un número real. Entonces
$$
\vec{A} + \vec{B} = (A_x + B_x,\ A_y + B_y,\ A_z + B_z),
\qquad
k\vec{A} = (kA_x,\ kA_y,\ kA_z) .
$$
Las fórmulas se deducen al escribir los vectores en función de los vectores unitarios y sacar factor común $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$. Dos vectores son iguales si y solo si tienen las mismas componentes, por lo que una igualdad entre vectores del plano equivale a dos igualdades entre números, una por eje. En esto se basa el cálculo de la resultante de varias fuerzas. Se descompone cada fuerza, se suman por separado las componentes $x$ y las componentes $y$ y, a partir de las componentes de la suma, se obtienen el módulo y la dirección.
:::

:::esempio{titolo="Resultante de dos fuerzas"}
Sobre un punto actúan $\vec{F}_1$ de módulo $10\,\mathrm{N}$ a $30^\circ$ y $\vec{F}_2$ de módulo $6{,}0\,\mathrm{N}$ a $120^\circ$. Las componentes son $\vec{F}_1 = (8{,}66;\ 5{,}00)\,\mathrm{N}$ y $\vec{F}_2 = (-3{,}00;\ 5{,}20)\,\mathrm{N}$, por lo que
$$
\vec{R} = \vec{F}_1 + \vec{F}_2 = (5{,}66;\ 10{,}20)\,\mathrm{N},
\qquad
R = \sqrt{5{,}66^2 + 10{,}20^2}\,\mathrm{N} \approx 11{,}7\,\mathrm{N} .
$$
Puesto que $R_x > 0$, el ángulo es $\theta = \arctan\dfrac{10{,}20}{5{,}66} \approx 61{,}0^\circ$. Las dos fuerzas son perpendiculares y, en efecto, $R = \sqrt{10^2 + 6{,}0^2}\,\mathrm{N}$.

::grafico{vettori="0,0,8.66,5,F₁;0,0,-3,5.196,F₂;0,0,5.66,10.196,R" segmenti="8.66,5,5.66,10.196;-3,5.196,5.66,10.196" xmin=-4 xmax=10 ymin=-1 ymax=11 uguale=1 titolo="La resultante $\vec{R}$ de $\vec{F}_1$ y $\vec{F}_2$ es la diagonal del paralelogramo construido sobre las dos fuerzas"}

:::

## Producto escalar y trabajo

:::definizione{#prodotto-scalare titolo="Producto escalar"}
El **producto escalar** de dos vectores $\vec{A}$ y $\vec{B}$ es el número
$$
\vec{A} \cdot \vec{B} = A B \cos\theta ,
$$
donde $\theta \in [0^\circ, 180^\circ]$ es el ángulo entre los dos vectores aplicados en el mismo punto. En función de las componentes se tiene
$$
\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z ,
$$
fórmula que se deduce del teorema del coseno y cuya demostración se encuentra en el tema sobre vectores en el plano y en el espacio de Álgebra lineal. El producto escalar es positivo para ángulos agudos, nulo para vectores perpendiculares y negativo para ángulos obtusos. Además, $\vec{A} \cdot \vec{A} = A^2$. Al comparar las dos expresiones se obtiene el ángulo entre dos vectores dados por sus componentes, $\cos\theta = \dfrac{\vec{A} \cdot \vec{B}}{A B}$. La unidad del producto es el producto de las unidades, por lo que el producto escalar de una fuerza en $\mathrm{N}$ y un desplazamiento en $\mathrm{m}$ se mide en $\mathrm{N\cdot m} = \mathrm{J}$.
:::

:::osservazione{#componente-lungo-una-direzione titolo="Componente en una dirección"}
Si $\hat{u}$ es un vector unitario y $\theta$ es el ángulo entre $\vec{A}$ y $\hat{u}$, el número $\vec{A} \cdot \hat{u} = A\cos\theta$ es la **componente** de $\vec{A}$ en la dirección y el sentido de $\hat{u}$. En particular, $A_x = \vec{A} \cdot \hat{\imath}$. Los ejes sobre los que se descompone un vector se pueden elegir libremente, siempre que sean perpendiculares entre sí, y una elección adecuada al problema simplifica los cálculos. En un plano inclinado un ángulo $\alpha$ conviene tomar un eje paralelo al plano y otro perpendicular. El peso de módulo $mg$ tiene entonces una componente $mg\sin\alpha$ paralela al plano, dirigida hacia abajo, y una componente $mg\cos\alpha$ perpendicular al plano. El uso de esta descomposición en dinámica se trata en el tema sobre las leyes de Newton.

::grafico{curve="t,0.57735*t,0,6.5" vettori="3,2.5,3,0.1,P;3,2.5,1.961,1.9;3,2.5,4.039,0.7,P⊥" segmenti="0,0,6.5,0;1.961,1.9,3,0.1;4.039,0.7,3,0.1" etichette="1.1,0.2,α;1.55,2.2,P∥" xmin=-0.5 xmax=6.8 ymin=-0.6 ymax=4.2 uguale=1 titolo="En el plano con inclinación $\alpha = 30^\circ$ el peso $\vec{P}$ se descompone en $P_{\parallel} = mg\sin\alpha$ a lo largo del plano y $P_{\perp} = mg\cos\alpha$ perpendicular al plano"}

:::

:::definizione{#lavoro-di-una-forza-costante titolo="Trabajo de una fuerza constante"}
Si un cuerpo realiza un desplazamiento rectilíneo $\vec{s}$ mientras actúa sobre él una fuerza constante $\vec{F}$, el **trabajo** de la fuerza es
$$
L = \vec{F} \cdot \vec{s} = F s \cos\theta .
$$
El trabajo depende únicamente de la componente de la fuerza en la dirección del desplazamiento, $F\cos\theta$, mientras que la componente perpendicular al desplazamiento realiza un trabajo nulo. El trabajo es positivo (motor) para $\theta < 90^\circ$, nulo para $\theta = 90^\circ$ y negativo (resistente) para $\theta > 90^\circ$. Por eso, la fuerza normal que ejerce el suelo sobre una caja que se desliza horizontalmente realiza un trabajo nulo. Si se arrastra la caja a lo largo de $5{,}0\,\mathrm{m}$ con una fuerza de $40\,\mathrm{N}$ que forma un ángulo de $60^\circ$ con la horizontal, la fuerza realiza un trabajo $L = 40 \cdot 5{,}0 \cdot \cos 60^\circ\,\mathrm{J} = 1{,}0 \cdot 10^{2}\,\mathrm{J}$. El trabajo de las fuerzas variables y su relación con la energía se tratan en el tema sobre trabajo y energía.

::grafico{vettori="0,0,5,0,s;0,0,2,3.464,F" segmenti="2,3.464,2,0" etichette="0.35,0.3,θ;1.2,-0.45,F cos θ" xmin=-0.6 xmax=5.8 ymin=-0.8 ymax=4 uguale=1 titolo="Solo la componente $F\cos\theta$ de la fuerza, paralela al desplazamiento $\vec{s}$, realiza trabajo"}

:::

## Producto vectorial y momento de una fuerza

:::definizione{#prodotto-vettoriale titolo="Producto vectorial"}
El **producto vectorial** $\vec{A} \times \vec{B}$ de dos vectores del espacio es el vector que tiene las siguientes características.

- Módulo $A B \sin\theta$, donde $\theta \in [0^\circ, 180^\circ]$ es el ángulo entre los dos vectores, igual al área del paralelogramo de lados $\vec{A}$ y $\vec{B}$.
- Dirección perpendicular al plano que contiene $\vec{A}$ y $\vec{B}$.
- Sentido dado por la **regla de la mano derecha**. Con el pulgar en la dirección y el sentido de $\vec{A}$ y el índice en los de $\vec{B}$, el dedo medio indica $\vec{A} \times \vec{B}$.

En función de las componentes, el producto se calcula como un determinante simbólico.
$$
\begin{aligned}
\vec{A} \times \vec{B}
&= \begin{vmatrix} \hat{\imath} & \hat{\jmath} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} \\[6pt]
&= (A_y B_z - A_z B_y)\,\hat{\imath} + (A_z B_x - A_x B_z)\,\hat{\jmath} + (A_x B_y - A_y B_x)\,\hat{k} .
\end{aligned}
$$
De la fórmula se deducen las propiedades $\vec{B} \times \vec{A} = -\,\vec{A} \times \vec{B}$, $\vec{A} \times \vec{A} = \vec{0}$ y $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$. La equivalencia entre la fórmula y la descripción geométrica se trata en el tema sobre vectores en el plano y en el espacio de Álgebra lineal. El orden de los factores importa, ya que al intercambiarlos el producto cambia de sentido. El producto es nulo para vectores paralelos y tiene módulo máximo, $AB$, para vectores perpendiculares.
:::

:::definizione{#momento-di-una-forza titolo="Momento de una fuerza"}
Sea $\vec{F}$ una fuerza aplicada en el punto $P$ y sea $O$ un punto fijo denominado **polo**. El **momento** de $\vec{F}$ respecto de $O$ es el vector
$$
\vec{\tau} = \vec{r} \times \vec{F},
\qquad
\vec{r} = \overrightarrow{OP} .
$$
Su módulo es $\tau = r F \sin\theta = F\,b$, donde $b = r\sin\theta$ es el brazo de palanca, es decir, la distancia de $O$ a la línea de acción de la fuerza. El momento mide el efecto de rotación de la fuerza en torno a un eje que pasa por $O$ y es perpendicular al plano de $\vec{r}$ y $\vec{F}$. Puesto que $\tau = F\,b$, una fuerza cuya línea de acción pasa por $O$ tiene momento nulo y, para una misma fuerza, el efecto aumenta con el brazo de palanca, como se comprueba al abrir una puerta empujando cerca o lejos de las bisagras. El momento se mide en $\mathrm{N\cdot m}$. La unidad coincide con la del trabajo, aunque para el momento se evita el nombre de julio, porque el momento es un vector y el trabajo es un escalar. La dinámica de las rotaciones se trata en el tema sobre dinámica del sólido rígido.

::grafico{vettori="0,0,4,0,r;4,0,5.5,2.598,F" segmenti="2.2,-3.118,5.8,3.118;0,0,3,-1.732" punti="0,0,pieno;4,0,pieno,P" etichette="1.1,-1.3,b;4.35,0.25,θ" xmin=-0.6 xmax=6.2 ymin=-3.4 ymax=3.4 uguale=1 titolo="El brazo de palanca $b$ es la distancia del polo $O$ a la línea de acción de $\vec{F}$, por lo que $\tau = F\,b = r F \sin\theta$"}

:::

:::esempio{titolo="Momento en función de las componentes"}
Una fuerza $\vec{F} = (2{,}0\,\hat{\imath} + 3{,}0\,\hat{\jmath})\,\mathrm{N}$ se aplica en el punto de posición $\vec{r} = (0{,}50\,\hat{\imath} - 0{,}20\,\hat{\jmath})\,\mathrm{m}$ respecto del polo. Los dos vectores están en el plano $xy$, por lo que el producto vectorial solo tiene la componente $z$
$$
\tau_z = x F_y - y F_x = 0{,}50 \cdot 3{,}0 - (-0{,}20) \cdot 2{,}0 = 1{,}9\,\mathrm{N\cdot m} .
$$
Por tanto, $\vec{\tau} = 1{,}9\,\hat{k}\,\mathrm{N\cdot m}$. El signo positivo indica que la fuerza tiende a hacer girar el cuerpo en sentido antihorario, visto desde el semieje positivo de las $z$.
:::

## Derivada de un vector

:::richiamo{titolo="Derivada"}
La derivada de una función $f$ en el instante $t$ es el límite del cociente incremental, $\dfrac{df}{dt} = \displaystyle\lim_{\Delta t \to 0} \frac{f(t + \Delta t) - f(t)}{\Delta t}$, cuando dicho límite existe y es finito. Las reglas de derivación se encuentran en el tema sobre cálculo diferencial de Cálculo I.
:::

:::definizione{#derivata-di-un-vettore titolo="Derivada de un vector"}
Sea $\vec{A}(t) = A_x(t)\,\hat{\imath} + A_y(t)\,\hat{\jmath} + A_z(t)\,\hat{k}$ un vector que depende del tiempo. La **derivada** de $\vec{A}$ es
$$
\frac{d\vec{A}}{dt}
= \lim_{\Delta t \to 0} \frac{\vec{A}(t + \Delta t) - \vec{A}(t)}{\Delta t}
= \frac{dA_x}{dt}\,\hat{\imath} + \frac{dA_y}{dt}\,\hat{\jmath} + \frac{dA_z}{dt}\,\hat{k} .
$$
La segunda igualdad se cumple porque los vectores unitarios de un sistema de referencia fijo son constantes, por lo que el límite se calcula componente a componente. La unidad de la derivada es la de $\vec{A}$ dividida por el segundo. La aplicación principal es la cinemática. Si $\vec{r}(t)$ es la posición de un punto, la velocidad es $\vec{v} = \dfrac{d\vec{r}}{dt}$ y la aceleración es $\vec{a} = \dfrac{d\vec{v}}{dt}$, como se ve en los temas sobre cinemática en una dimensión y movimiento en el plano. El vector $\Delta\vec{r} = \vec{r}(t + \Delta t) - \vec{r}(t)$ es una cuerda de la trayectoria y, cuando $\Delta t$ tiende a cero, su dirección tiende a la de la recta tangente. Por tanto, la velocidad es **tangente a la trayectoria**.

::grafico{f="2*x - x^2/4" vettori="0,0,2,3,r(t);2,3,4,4,Δr;2,3,4,5,v" punti="2,3,pieno;4,4,pieno" xmin=-0.6 xmax=8.6 ymin=-0.6 ymax=5.6 uguale=1 titolo="La dirección de la cuerda $\Delta\vec{r}$ entre las posiciones en los instantes $t$ y $t + \Delta t$ tiende a la de la tangente, por lo que $\vec{v}$ es tangente a la trayectoria"}

:::

::::teorema{#regole-di-derivazione-vettori titolo="Reglas de derivación de vectores"}
Sean $\vec{A}(t)$ y $\vec{B}(t)$ vectores y $f(t)$ una función escalar, todos ellos derivables. Entonces

- $\dfrac{d}{dt}\big(\vec{A} + \vec{B}\big) = \dfrac{d\vec{A}}{dt} + \dfrac{d\vec{B}}{dt}$;
- $\dfrac{d}{dt}\big(f\vec{A}\big) = \dfrac{df}{dt}\,\vec{A} + f\,\dfrac{d\vec{A}}{dt}$;
- $\dfrac{d}{dt}\big(\vec{A} \cdot \vec{B}\big) = \dfrac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \dfrac{d\vec{B}}{dt}$;
- $\dfrac{d}{dt}\big(\vec{A} \times \vec{B}\big) = \dfrac{d\vec{A}}{dt} \times \vec{B} + \vec{A} \times \dfrac{d\vec{B}}{dt}$, conservando el orden de los factores.

Son las reglas análogas a la de derivación del producto. Sirven para derivar magnitudes definidas como productos, como la cantidad de movimiento $m\vec{v}$, la energía cinética $\dfrac{1}{2} m\,\vec{v} \cdot \vec{v}$ y el momento angular $\vec{r} \times m\vec{v}$. Por ejemplo, si la masa es constante, $\dfrac{d}{dt}\left(\dfrac{1}{2} m\,\vec{v} \cdot \vec{v}\right) = m\,\vec{v} \cdot \vec{a}$.

:::dimostrazione
Las dos primeras reglas se deducen al aplicar a cada componente las reglas de la suma y del producto de funciones escalares. Para el producto escalar, $\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z$, y al derivar cada término mediante la regla del producto se obtiene
$$
\begin{aligned}
\frac{d}{dt}\big(\vec{A} \cdot \vec{B}\big)
&= \frac{dA_x}{dt} B_x + \frac{dA_y}{dt} B_y + \frac{dA_z}{dt} B_z + A_x \frac{dB_x}{dt} + A_y \frac{dB_y}{dt} + A_z \frac{dB_z}{dt} \\[6pt]
&= \frac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \frac{d\vec{B}}{dt} .
\end{aligned}
$$
Para el producto vectorial, el razonamiento es el mismo. Cada componente, por ejemplo $A_y B_z - A_z B_y$, es una diferencia de productos y al derivarla se obtiene la componente correspondiente de $\dfrac{d\vec{A}}{dt} \times \vec{B} + \vec{A} \times \dfrac{d\vec{B}}{dt}$.
:::
::::

::::teorema{#vettore-di-modulo-costante titolo="Derivada de un vector de módulo constante"}
Sea $\vec{A}(t)$ un vector derivable de módulo constante. Entonces, en todo instante
$$
\vec{A} \cdot \frac{d\vec{A}}{dt} = 0 ,
$$
es decir, la derivada es perpendicular a $\vec{A}$ o es nula. Un vector de módulo constante solo puede cambiar de dirección, y su variación instantánea es perpendicular a él. Para el vector unitario $\hat{u}(\theta) = \cos\theta\,\hat{\imath} + \sin\theta\,\hat{\jmath}$ se tiene $\dfrac{d\hat{u}}{d\theta} = -\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath}$, que es perpendicular a $\hat{u}$. En el movimiento sobre una circunferencia, el vector de posición respecto del centro tiene módulo constante, por lo que la velocidad es perpendicular al radio. En el movimiento circular uniforme, la velocidad también tiene módulo constante, por lo que la aceleración es perpendicular a la velocidad, como se ve en el tema sobre movimiento en el plano.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="0,0,1.732,1,r;1.732,1,0.982,2.299,v" punti="0,0,pieno" xmin=-2.6 xmax=2.6 ymin=-2.6 ymax=2.6 uguale=1 titolo="En la circunferencia, el vector de posición $\vec{r}$ tiene módulo constante, por lo que $\vec{v} = \dfrac{d\vec{r}}{dt}$ es perpendicular a $\vec{r}$"}

:::dimostrazione
Puesto que el módulo es constante, $\vec{A} \cdot \vec{A} = A^2$ es constante y su derivada es nula. Por la regla de derivación del producto escalar
$$
0 = \frac{d}{dt}\big(\vec{A} \cdot \vec{A}\big) = \frac{d\vec{A}}{dt} \cdot \vec{A} + \vec{A} \cdot \frac{d\vec{A}}{dt} = 2\,\vec{A} \cdot \frac{d\vec{A}}{dt} ,
$$
por lo que $\vec{A} \cdot \dfrac{d\vec{A}}{dt} = 0$.
:::
::::
