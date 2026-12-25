---
titolo: "Ecuaciones diferenciales de equilibrio de una viga"
sommario: "Relación entre el esfuerzo axil, el esfuerzo cortante, el momento flector y la carga distribuida a partir del equilibrio de un elemento infinitesimal de viga. Aplicación de estas relaciones a la obtención, el trazado y la comprobación de los diagramas."
---

## Cargas distribuidas y el elemento de viga

En el capítulo sobre fuerzas internas y momentos, $N$, $T$ y $M$ se encontraron sección por sección tomando una parte de la viga en equilibrio. Aquí aplicamos el equilibrio a una longitud infinitesimal de viga para obtener ecuaciones diferenciales que relacionan sus fuerzas internas y momentos con sus cargas.

:::richiamo{titolo="Convenio de signos de N, T y M"}
Para una viga horizontal con el eje $x$ dirigido hacia la derecha, el esfuerzo axil $N$ es positiva a tracción, el esfuerzo cortante $T$ es positivo cuando tiende a girar un elemento en sentido horario, y el momento flector $M$ es positivo cuando pone las fibras inferiores a tracción. En la cara derecha de un segmento de viga, las direcciones positivas son, por tanto, $N$ hacia la derecha, $T$ hacia abajo y $M$ en sentido antihorario. En la cara izquierda actúan en direcciones opuestas. Vea el capítulo sobre fuerzas y momentos internos.
:::

:::definizione{#carichi-distribuiti titolo="Cargas distribuidas a lo largo del eje"}
Tres tipos de carga distribuida pueden actuar sobre una viga recta. Cada uno se especifica como una función de la posición $x$:

- la **carga transversal** $q(x)$, en $\mathrm{kN/m}$, perpendicular al eje y positiva hacia abajo;
- la **carga axial** $p(x)$, en $\mathrm{kN/m}$, dirigida a lo largo del eje y positiva a la derecha, es decir, en la dirección de aumento $x$;
- el **par distribuido** $m(x)$, en $\mathrm{kN\,m/m}$, positivo en sentido antihorario.

En un segmento de longitud $dx$, estos proporcionan una fuerza hacia abajo $q\,dx$, una fuerza hacia la derecha $p\,dx$ y un par $m\,dx$. El auto-peso de una viga homogénea es una carga uniforme $q$. Un par distribuido surge cuando se aplica una carga fuera del eje de la viga. Por ejemplo, una carga axial $p$ distribuida a lo largo del borde superior a una distancia $e$ del eje es equivalente a la misma carga aplicada a lo largo del eje junto con el par distribuido en sentido horario $m = -p\,e$. En muchos problemas $p$ y $m$ se anulan, dejando solo $q$.
:::

:::definizione{#concio titolo="Elemento de viga"}
El **elemento de viga** es la parte de la viga comprendida entre las secciones de coordenadas $x$ y $x + dx$. Lleva las cargas distribuidas en ese segmento y las fuerzas de sección y momentos transmitidos por porciones adyacentes de la viga: $N$, $T$ y $M$ en la cara izquierda y $N + dN$, $T + dT$ y $M + dM$ en la cara derecha. El elemento está en equilibrio porque todo la viga está en equilibrio. En el límite como $dx \to 0$, sus ecuaciones de equilibrio dan las ecuaciones de equilibrio diferencial.

::struttura{nodi="S,0,0,-;D,3,0,-" aste="S-D" carichi="S,D,0.55,0.55,q(x)" forze="-1 0,-0.9,0,;0 0,0,0.9,;4 0,0.9,0,;3 0,0,-0.9," coppie="0 0,-1,M;3 0,1,M+dM" etichette="-1.05,0.3,N;-0.35,-0.75,T;4.05,0.3,N+dN;3.6,0.75,T+dT" quote="S,D,dx,1.2" riferimento=0 titolo="Elemento de viga entre las secciones en $x$ y $x+dx$, mostrando fuerzas internas y momentos positivos"}

:::

## Ecuaciones diferenciales de equilibrio

Escribir las tres ecuaciones de equilibrio plano para el elemento y divide por su longitud.

::::teorema{#equazioni-indefinite titolo="Ecuaciones diferenciales de equilibrio"}
Considérese una viga horizontal recta y un intervalo $[a, b]$ libre de fuerzas concentradas y pares, sobre los cuales las cargas distribuidas $p$, $q$ y $m$ son continuas. Entonces $N$, $T$ y $M$ son diferenciables en $(a, b)$, con
$$
\frac{dN}{dx} = -p ,
\qquad
\frac{dT}{dx} = -q ,
\qquad
\frac{dM}{dx} = T - m .
$$
En ausencia de pares distribuidas, la tercera ecuación se convierte en $\dfrac{dM}{dx} = T$. Estas son *ecuaciones de equilibrio diferencial* porque se mantienen en cada punto del intervalo. Tienen dos usos. La integración de las cargas da $N$, $T$ y $M$, y las ecuaciones proporcionan comprobaciones sobre las pendientes y curvaturas de los diagramas existentes. Por ejemplo, en un segmento con $q = 4\,\mathrm{kN/m}$, el cortante disminuye en $4\,\mathrm{kN}$ por cada metro recorrido hacia la derecha.

:::dimostrazione
Escribir el equilibrio para el segmento entre $x$ y $x + \Delta x$, luego deja $\Delta x$ tienden a cero. En la cara izquierda, $N(x)$ actúa hacia la izquierda, $T(x)$ hacia arriba y $M(x)$ en sentido horario. En la cara derecha, $N(x + \Delta x)$ actúa a la derecha, $T(x + \Delta x)$ hacia abajo y $M(x + \Delta x)$ en sentido antihorario. Las ecuaciones para el equilibrio de fuerza horizontal, equilibrio de fuerza vertical y equilibrio de momentos respecto al centroide de la cara derecha son
$$
\begin{cases}
N(x + \Delta x) - N(x) + \displaystyle\int_x^{x + \Delta x} p(t)\,dt = 0 \\[10pt]
T(x) - T(x + \Delta x) - \displaystyle\int_x^{x + \Delta x} q(t)\,dt = 0 \\[10pt]
M(x + \Delta x) - M(x) - T(x)\,\Delta x + \displaystyle\int_x^{x + \Delta x} q(t)\,(x + \Delta x - t)\,dt + \displaystyle\int_x^{x + \Delta x} m(t)\,dt = 0
\end{cases}
$$
En la tercera ecuación, $T(x)$ actúa verticalmente a una distancia $\Delta x$ del centro del momento y produce un momento en sentido horario. La carga $q(t)\,dt$ tiene un brazo $x + \Delta x - t$ de momento y produce un momento en sentido antihorario. Las fuerzas de la derecha pasan por el centro del momento y no hacen ninguna contribución.

Dividir cada ecuación por $\Delta x$. Dado que $p$, $q$ y $m$ son continuos, el teorema del valor medio para las integrales muestra que $\dfrac{1}{\Delta x}\displaystyle\int_x^{x + \Delta x} q(t)\,dt$ tiende a $q(x)$ como $\Delta x \to 0$. El mismo argumento se aplica a $p$ y $m$. El valor absoluto del término que contiene el brazo de palanca es como máximo $\max|q| \cdot \dfrac{\Delta x^2}{2}$, y, por tanto, dividirlo por $\Delta x$ da una cantidad que tiende a cero. La diferencia de cocientes de $N$, $T$ y $M$, por tanto, tiene límites, dando
$$
\frac{dN}{dx} + p = 0 ,
\qquad
-\frac{dT}{dx} - q = 0 ,
\qquad
\frac{dM}{dx} - T + m = 0 ,
$$
que son las tres ecuaciones establecidas.
:::
::::

:::teorema{#equazione-del-momento titolo="Ecuación de segundo orden para el momento flector"}
Bajo las suposiciones de las ecuaciones de equilibrio diferencial, si los pares distribuidas se anulan o son constantes, entonces
$$
\frac{d^2M}{dx^2} = -q .
$$
Esto sigue diferenciando $\dfrac{dM}{dx} = T - m$ y sustituyendo $\dfrac{dT}{dx} = -q$. El momento flector puede encontrarse entonces a partir de la carga integrando dos veces e imponiendo dos condiciones sobre $M$ para determinar las dos constantes. Si $q$ es constante, $M(x) = -\dfrac{q\,x^2}{2} + c_1 x + c_2$. Para una viga simplemente apoyada en sus extremos, las condiciones $M(0) = 0$ y $M(L) = 0$ dan $c_2 = 0$ y $c_1 = \dfrac{qL}{2}$.
:::

:::richiamo{titolo="Teorema fundamental del cálculo"}
Sea $f$ continuo en $[a, b]$, y sea $G$ una función tal que $G' = f$ en $[a, b]$. Entonces
$$
\int_a^b f(x)\,dx = G(b) - G(a) .
$$
Ver el capítulo sobre integrales en Análisis Matemático 1.
:::

:::teorema{#forma-integrale titolo="Forma integral de las ecuaciones diferenciales de equilibrio"}
Sea $[a, b]$ un segmento estructural de viga libre de fuerzas concentradas y pares y de pares distribuidas. Entonces
$$
N(b) - N(a) = -\int_a^b p\,dx ,
\qquad
T(b) - T(a) = -\int_a^b q\,dx ,
\qquad
M(b) - M(a) = \int_a^b T\,dx .
$$
Estas relaciones se derivan de las ecuaciones de equilibrio diferencial por el teorema fundamental del cálculo. En palabras, el cambio en el cortante entre dos secciones es el negativo de la carga resultante entre ellas, mientras que el cambio en el momento flector es el área firmada bajo el diagrama de cortante. En una viga simplemente apoyada del tramo $L$ bajo carga uniforme $q$, el cortante es $\dfrac{qL}{2}$ en el apoyo izquierdo y cero en el medio tramo. Dado que $M(0) = 0$, el momento del centro del vano es igual al área del triángulo, $\dfrac{1}{2} \cdot \dfrac{L}{2} \cdot \dfrac{qL}{2} = \dfrac{qL^2}{8}$.
:::

## Fuerzas concentradas y pares

Una fuerza concentrada es el límite de una carga distribuida que actúa sobre un intervalo de contracción con una resultante fija. Las fuerzas internas o momentos pueden tener una discontinuidad de salto en su punto de aplicación.

::::teorema{#salti titolo="Saltos en fuerzas y pares concentrados"}
En la sección con la coordenada $x_0$, supongamos que actúa una fuerza vertical $F$, positiva hacia abajo como $q$, junto con una fuerza horizontal $F_x$, positiva a la derecha, y un par $\mathcal{M}$, positiva en sentido antihorario. Denotando los límites izquierdo y derecho por $x_0^-$ y $x_0^+$, respectivamente, da
$$
N(x_0^+) - N(x_0^-) = -F_x ,
\qquad
T(x_0^+) - T(x_0^-) = -F ,
\qquad
M(x_0^+) - M(x_0^-) = -\mathcal{M} .
$$
Las fuerzas internas o momentos no afectados por una acción concentrada permanecen continuos en $x_0$. En una fuerza vertical el momento es continuo y el cortante salta. En un par el cortante es continuo y el momento salta. Las reacciones de apoyo son fuerzas concentradas o pares y provocan saltos del mismo tipo. En el apoyo izquierdo de una viga simplemente apoyada, la reacción $V_A$ actúa hacia arriba, correspondiente a $F = -V_A$, y, por tanto, el cortante cambia de $0$ a $T(0^+) = V_A$.

:::dimostrazione
Aplicar equilibrio al segmento entre $x_0 - \varepsilon$ y $x_0 + \varepsilon$ como en la prueba de las ecuaciones de equilibrio diferencial, ahora incluyendo las cargas concentradas en $x_0$. El equilibrio de fuerza vertical proporciona
$$
T(x_0 - \varepsilon) - T(x_0 + \varepsilon) - F - \int_{x_0 - \varepsilon}^{x_0 + \varepsilon} q\,dt = 0 .
$$
Como $\varepsilon \to 0$, la integral tiende a cero porque $q$ está limitada, dando el salto en cortante. De manera similar, el equilibrio horizontal da el salto en $N$. El equilibrio de momento respecto al centroide de la cara derecha incluye $M(x_0 + \varepsilon) - M(x_0 - \varepsilon)$, el par $\mathcal{M}$, el momento $T(x_0 - \varepsilon)$ con el brazo $2\varepsilon$, el momento $F$ de fuerza con el brazo $\varepsilon$, e integrales de las cargas distribuidas. Cada término, excepto los dos primeros, tiende a cero, y, por tanto, $M(x_0^+) - M(x_0^-) + \mathcal{M} = 0$.
:::
::::

:::osservazione{#punto-angoloso titolo="Punto anguloso del diagrama de momentos flectores en una carga puntual"}
A una fuerza concentrada $F$ el momento es continuo, pero su derivada, el esfuerzo cortante, salta en $-F$. El gráfico de $M$ tiene por tanto una **esquina**. Para un $F$ descendente su pendiente disminuye en $F$. Para una viga simplemente apoyada del tramo $5\,\mathrm{m}$ que lleva $F = 10\,\mathrm{kN}$ a una distancia $2\,\mathrm{m}$ del apoyo $A$, las reacciones son $V_A = 6\,\mathrm{kN}$ y $V_B = 4\,\mathrm{kN}$. El cortante está $6\,\mathrm{kN}$ a la izquierda de la fuerza y $-4\,\mathrm{kN}$ a la derecha. El momento aumenta con la pendiente $6\,\mathrm{kN}$ a $M = 12\,\mathrm{kN\,m}$ bajo la carga, luego disminuye con la pendiente $-4\,\mathrm{kN}$ a cero en $B$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0,-1.2,F" diagramma="0,0,2,0,6*s;2,0,5,0,12-4*s" verso=-1 titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$) para $F = 10\,\mathrm{kN}$, que muestra la esquina en la carga"}

:::

## Condiciones de contorno

La integración de las ecuaciones de equilibrio diferencial en un segmento introduce constantes arbitrarias. Las restricciones y las cargas concentradas proporcionan las condiciones que las determinan.

:::teorema{#condizioni-al-contorno titolo="Condiciones de contorno en los apoyos"}
Las siguientes condiciones se mantienen en los extremos estructurales de la viga y en las rótulas internas. Siguen de las relaciones de salto, tomando las fuerzas internas y los momentos fuera de la viga como cero.

- **Extremo libre** sin carga. Se cumple $N = 0$, $T = 0$, $M = 0$. Si el extremo derecho $x = L$ lleva una fuerza hacia abajo $F$ y un par en sentido antihorario $\mathcal{M}$, entonces $T(L^-) = F$ y $M(L^-) = \mathcal{M}$. En el extremo izquierdo $x = 0$ las condiciones correspondientes son $T(0^+) = -F$ y $M(0^+) = -\mathcal{M}$.
- **Apoyo extremo** (articulado o móvil). Se cumple $M = 0$ o, si se aplica un par, $M = \mathcal{M}$ en el extremo derecho y $M = -\mathcal{M}$ en el izquierdo. El cortante en el apoyo es desconocida y corresponde a la reacción: $T(0^+) = V_A$ a la izquierda, $T(L^-) = -V_B$ a la derecha. Un apoyo móvil con una reacción vertical no transmite fuerza horizontal. Si no actúa ninguna carga horizontal en ese extremo, $N = 0$ también se mantiene.
- **Empotramiento**: no hay una condición prescrita en los resultados internos, porque el apoyo puede transmitir cualquier valor de $N$, $T$ y $M$. Sus valores en el extremo empotrado dan las reacciones de apoyo.
- **Rótula interna** descargada: $M = 0$ porque la rótula no transmite ningún momento.

Para una viga simplemente apoyada en $x = 0$ y $x = L$ sin pares aplicados en los apoyos, las condiciones de momento son:
$$
\begin{cases}
M(0) = 0 \\
M(L) = 0
\end{cases}
$$
y son suficientes para determinar las dos constantes de integración en $\dfrac{d^2M}{dx^2} = -q$. Para un voladizo, las dos condiciones se imponen en el cortante y el momento en el extremo libre.
:::

:::osservazione{#tratti-e-costanti titolo="Integración por tramos"}
Cuando una viga lleva fuerzas concentradas o pares, o su forma de carga distribuida cambia, divídala en **segmentos** cuyos límites coincidan con esos cambios. En cada segmento, la integración $\dfrac{dT}{dx} = -q$ y $\dfrac{dM}{dx} = T$ introduce dos constantes. Las condiciones consisten en las condiciones de contorno y las condiciones de coincidencia en segmentos adyacentes, que especifican continuidad o un salto conocido en $T$ y $M$. Para una viga isostática, hay tantas condiciones como constantes. Las reacciones pueden leerse entonces a partir de los saltos en cortante en los apoyos. Una viga simplemente apoyada con una carga puntual medio tiene dos segmentos y cuatro constantes. Las condiciones son $M(0) = 0$, $M(L) = 0$, continuidad de $M$ en la carga, y el salto $-F$ de cortante.
:::

:::esempio{titolo="Viga biapoyada bajo carga uniforme"}
Considérese una viga de la luz $L = 6\,\mathrm{m}$ con un apoyo articulado en $A$ ($x = 0$), un apoyo móvil en $B$ ($x = 6\,\mathrm{m}$), y una carga uniforme $q = 4\,\mathrm{kN/m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.6,0.6,q" quote="A,B,6 m,1" titolo="Viga simplemente apoyada bajo carga uniforme $q = 4\,\mathrm{kN/m}$"}

Integrando $\dfrac{dT}{dx} = -4$ y $\dfrac{dM}{dx} = T$ da
$$
T(x) = c_1 - 4x ,
\qquad
M(x) = c_2 + c_1 x - 2x^2 .
$$
Las condiciones $M(0) = 0$ y $M(6) = 0$ producen $c_2 = 0$ y $6c_1 - 72 = 0$, y, por tanto, $c_1 = 12\,\mathrm{kN}$ y
$$
T(x) = 12 - 4x ,
\qquad
M(x) = 12x - 2x^2 .
$$
Las reacciones son $V_A = T(0) = 12\,\mathrm{kN}$ y $V_B = -T(6) = 12\,\mathrm{kN}$, ambas hacia arriba. El cortante se anula en $x = 3\,\mathrm{m}$, donde el momento flector alcanza su máximo $M = 18\,\mathrm{kN\,m} = \dfrac{qL^2}{8}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,12-4*s" segni=1 titolo="Diagrama de cortante $T$ ($\mathrm{kN}$), una línea recta de pendiente $-q$"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,12*s-2*s^2" verso=-1 titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$), una parábola con su máximo donde $T = 0$"}

:::

## Cargas uniformes y triangulares

Cuando la carga en un segmento es un polinomio, puede ser integrada a mano y el grado de cada diagrama es conocido de antemano.

:::teorema{#grado-delle-curve titolo="Grado polinómico de los diagramas bajo cargas polinómicas"}
Sea $[a, b]$ un segmento sin cargas concentradas o pares distribuidos, en el que $q$ es un polinomio de grado $n$. Entonces, en $[a, b]$, el cortante es un polinomio de grado $n + 1$ y el momento es un polinomio de grado $n + 2$. Esto se deduce de las ecuaciones de equilibrio diferencial porque la integración eleva el grado de un polinomio en uno. Tres casos ocurren con frecuencia.

- Segmento descargado ($q = 0$): constante $T$ y lineal $M$.
- Carga uniforme: lineal $T$ y parabólica $M$.
- Carga triangular: parabólica $T$ y cúbica $M$.

Los grados de los diagramas proporcionan una comprobación inicial del cálculo. Por ejemplo, el cortante calculado debe ser constante sobre un segmento descargado, y el momento debe ser parabólico bajo una carga uniforme.
:::

:::esempio{titolo="Voladizo bajo una carga triangular"}
Un voladizo de la luz $L$ está empotrado en $A$ ($x = 0$) y libre en $B$ ($x = L$). La carga es $q_0$ en el empotramiento y disminuye linealmente hasta cero en el extremo libre $q(x) = q_0\left(1 - \dfrac{x}{L}\right)$. No hay carga concentrada en el extremo libre, y, por tanto, las condiciones límite son $T(L) = 0$ y $M(L) = 0$. La integración de $x$ a $L$ da
$$
T(x) = \int_x^L q(t)\,dt = \frac{q_0\,(L - x)^2}{2L} ,
\qquad
M(x) = -\int_x^L T(t)\,dt = -\frac{q_0\,(L - x)^3}{6L} .
$$
El momento es negativo, y, por tanto, las fibras superiores están a tracción. Su magnitud es mayor en el extremo empotrado, $M(0) = -\dfrac{q_0 L^2}{6}$. Con $q_0 = 6\,\mathrm{kN/m}$ y $L = 3\,\mathrm{m}$, el resultado es $M(0) = -9\,\mathrm{kN\,m}$. Las reacciones son $V_A = T(0) = \dfrac{q_0 L}{2} = 9\,\mathrm{kN}$ hacia arriba y un momento de reacción en sentido antihorario $M_A = 9\,\mathrm{kN\,m}$, dado que el par $M_A$ hace que el momento salte de $0$ a $-M_A$.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,3,0,-(3-s)^3/3" verso=-1 titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$) para el voladizo con $q_0 = 6\,\mathrm{kN/m}$. La curva cúbica se dibuja por encima de la viga en el lado de las fibras traccionadas"}

:::

:::esempio{titolo="Viga biapoyada bajo una carga triangular"}
Consideremos una viga simplemente apoyada de la luz $L$ con carga $q(x) = \dfrac{q_0\,x}{L}$, cero en $A$ e igual a $q_0$ en $B$. Integración dos veces con $M(0) = 0$ da
$$
T(x) = c_1 - \frac{q_0\,x^2}{2L} ,
\qquad
M(x) = c_1 x - \frac{q_0\,x^3}{6L} ,
$$
y la condición $M(L) = 0$ da $c_1 = \dfrac{q_0 L}{6}$. Las reacciones son $V_A = \dfrac{q_0 L}{6}$ y $V_B = -T(L) = \dfrac{q_0 L}{3}$. El $\dfrac{q_0 L}{2}$ resultante se divide en la relación $1 : 2$ porque actúa dos tercios del camino a lo largo del tramo. El cortante se anula a $x = \dfrac{L}{\sqrt{3}} \approx 0{,}577\,L$, más cerca del extremo más cargado. Con $q_0 = 6\,\mathrm{kN/m}$ y $L = 6\,\mathrm{m}$, el cortante es $T(x) = 6 - \dfrac{x^2}{2}$, que se anula en $x = 2\sqrt{3} \approx 3{,}46\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,6-s^2/2" segni=1 titolo="Diagrama de cortante $T$ ($\mathrm{kN}$) bajo una carga triangular, una parábola que cruza cero en $x = 2\sqrt{3}\,\mathrm{m}$"}

:::

## Cargas trapezoidales, parabólicas y sinusoidales

Las ecuaciones de equilibrio diferencial son lineales en las cargas. El cortante y el momento producidos por una suma de cargas son por tanto iguales a las sumas del cortante y el momento producidos por las cargas individuales.

:::esempio{titolo="Carga trapezoidal"}
Una carga trapezoidal igual a $q_A$ en $A$ y $q_B$ en $B$ está dada por
$$
q(x) = q_A + \left(q_B - q_A\right)\frac{x}{L} ,
$$
y es la suma de una carga uniforme $q_A$ y una carga triangular que es cero en $A$ e igual a $q_B - q_A$ en $B$. Para una viga soportada simplemente las reacciones son por tanto
$$
V_A = \frac{q_A L}{2} + \frac{(q_B - q_A)\,L}{6} = \frac{(2q_A + q_B)\,L}{6} ,
\qquad
V_B = \frac{(q_A + 2q_B)\,L}{6} .
$$
El cortante es un polinomio cuadrático. Se anula en la raíz de $V_A - q_A x - \dfrac{(q_B - q_A)\,x^2}{2L} = 0$ que se encuentra entre $0$ y $L$. El ajuste $q_A = q_B$ recupera la carga uniforme.
:::

:::esempio{titolo="Carga parabólica"}
La carga $q(x) = \dfrac{4q_0\,x\,(L - x)}{L^2}$ es cero en los extremos y alcanza $q_0$ en el centro del tramo, con el resultado $\dfrac{2}{3}\,q_0 L$. Para una viga simplemente apoyada, la integración con $M(0) = 0$ y $M(L) = 0$ da
$$
T(x) = \frac{q_0 L}{3} - \frac{2q_0\,x^2}{L} + \frac{4q_0\,x^3}{3L^2} ,
\qquad
M(x) = \frac{q_0 L\,x}{3} - \frac{2q_0\,x^3}{3L} + \frac{q_0\,x^4}{3L^2} .
$$
El cortante es cúbica y el momento es cuartico. Por simetría, el cortante se anula en el intervalo medio, donde el momento alcanza su valor máximo $\dfrac{5\,q_0 L^2}{48}$.
:::

:::esempio{titolo="Carga sinusoidal"}
Para una viga simplemente apoyada, la carga $q(x) = q_0 \sin\dfrac{\pi x}{L}$ puede integrarse usando los antiderivados de seno y coseno:
$$
T(x) = \frac{q_0 L}{\pi}\cos\frac{\pi x}{L} + c_1 ,
\qquad
M(x) = \frac{q_0 L^2}{\pi^2}\sin\frac{\pi x}{L} + c_1 x + c_2 .
$$
Las condiciones $M(0) = 0$ y $M(L) = 0$ dan $c_2 = 0$ y $c_1 L = 0$, por tanto, $c_1 = 0$. El momento tiene la misma forma que la carga, con un máximo de $\dfrac{q_0 L^2}{\pi^2}$ en el centro del intervalo, y las reacciones de apoyo son $\dfrac{q_0 L}{\pi}$. Una carga arbitraria sobre una viga simplemente apoyada puede expandirse en una serie de términos $\sin\dfrac{k\pi x}{L}$, cada uno de los cuales puede tratarse de la misma manera.
:::

## Momento flector máximo

El dimensionamiento de una viga requiere el valor máximo de $|M|$. Las ecuaciones de equilibrio diferencial identifican las secciones a examinar.

:::teorema{#momento-massimo titolo="Ubicación del momento máximo"}
Sea $[a, b]$ un intervalo libre de cargas concentradas y pares distribuidas. En los puntos interiores donde el momento $T = 0$ es estacionario. Si $q > 0$ allí, el momento tiene un máximo local de $\dfrac{d^2M}{dx^2} = -q < 0$. Para toda la viga, el máximo y mínimo de $M$ puede ocurrir en tres tipos de secciones:

- puntos interiores de los segmentos donde $T = 0$;
- secciones en las que el signo de cambio de cortante se produzca en un salto, en una carga puntual o en un apoyo intermedio;
- los extremos de los segmentos, incluyendo los extremos de vigaes y los puntos donde un par aplicado provoca un salto en el momento.

El resultado se deduce de $\dfrac{dM}{dx} = T$ y el teorema del valor extremo aplicado a $M$ en cada segmento. Con pares distribuidos, $\dfrac{dM}{dx} = T - m$, y, por tanto, los puntos estacionarios son aquellos donde $T = m$. Para encontrar el valor máximo, sustituya la coordenada en $M$, o utilice la forma integral para evaluar el área bajo el diagrama de cortante entre un extremo y el punto en cuestión. Para la viga simplemente apoyada bajo carga triangular $q(x) = \dfrac{q_0\,x}{L}$, el cortante se anula en $x = \dfrac{L}{\sqrt{3}}$, donde
$$
M_{\max} = \frac{q_0 L}{6} \cdot \frac{L}{\sqrt{3}} - \frac{q_0}{6L} \cdot \frac{L^3}{3\sqrt{3}} = \frac{q_0 L^2}{9\sqrt{3}} \approx 0{,}064\,q_0 L^2 .
$$
:::

:::attenzione
Un punto en el que se anula el cortante puede dar un máximo local del momento flector diferente del máximo de $|M|$ en la viga. Para un voladizo de la luz $L$ bajo carga uniforme $q$, empotrado en $x = 0$, el cortante es $T(x) = q\,(L - x)$. Se anula solo en el extremo libre, donde $M = 0$. El valor máximo de $|M|$ es $\dfrac{qL^2}{2}$ y se produce en el empotramiento, un punto final del segmento. Para una viga con voladizos, el momento de apoyo negativo debe compararse con el momento positivo máximo en el tramo.
:::

## Dibujar y comprobar los diagramas

Las ecuaciones de equilibrio diferencial pueden ser usadas para dibujar los diagramas a partir de unos pocos valores y para comprobar los diagramas obtenidos tomando porciones de la viga en equilibrio.

:::osservazione{#regole-dei-diagrammi titolo="Reglas para dibujar los diagramas T y M"}
Cuando no hay pares distribuidos, las ecuaciones de equilibrio diferencial, relaciones de salto y condiciones de contorno dan las siguientes propiedades.

- La pendiente del diagrama de cortante es $-q$, y, por tanto, en los segmentos $T$ descargados es constante. Bajo carga descendente uniforme, el diagrama es una recta que se inclina hacia abajo a la derecha.
- La pendiente del diagrama de momentos es $T$. El momento aumenta por tanto a la derecha donde $T > 0$ y disminuye donde $T < 0$. Donde $T = 0$, su tangente es horizontal.
- Dado que $\dfrac{d^2M}{dx^2} = -q$, la concavidad del momento depende de la carga. Para $q > 0$, la función $M$ es cóncava hacia abajo. Sin embargo, el diagrama de momentos se dibuja en el lado de tensión, con valores positivos por debajo del eje. Por tanto, la curva trazada se dobla hacia arriba, contra la carga.
- A una fuerza concentrada, $T$ saltos por $-F$ y $M$ tiene una esquina. En un par $\mathcal{M}$, $M$ en sentido antihorario, los saltos $-\mathcal{M}$ y $T$ son continuos.
- En los extremos libres sin descarga, apoyos articulados o apoyos móviles y rótulas internas, el momento es cero a menos que se aplique un par allí.
- El cambio en $M$ entre dos secciones es el área firmada bajo el diagrama de cortante entre ellas.
:::

:::esempio{titolo="Diagramas de una viga con voladizo"}
Una viga tiene un apoyo articulado en $A$ ($x = 0$), un apoyo móvil en $B$ ($x = 4\,\mathrm{m}$), y un voladizo que se extiende hasta el extremo libre $C$ ($x = 6\,\mathrm{m}$), donde actúa una fuerza hacia abajo $F = 4\,\mathrm{kN}$.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.5,F" quote="A,B,4 m,1;B,C,2 m,1" titolo="Viga con voladizo con fuerza $F = 4\,\mathrm{kN}$ en el extremo libre"}

No hay cargas distribuidas, y, por tanto, el cortante es constante y el momento lineal en cada uno de los segmentos $AB$ y $BC$. En el extremo libre, $T(6^-) = F = 4\,\mathrm{kN}$ y $M(6) = 0$. Trabajar a la izquierda con la pendiente $4\,\mathrm{kN}$ da un momento en $B$ de $M(4) = 0 - 4 \cdot 2 = -8\,\mathrm{kN\,m}$. El momento en $A$ es cero, y, por tanto, a lo largo de $AB$ el momento es una recta de $0$ a $-8\,\mathrm{kN\,m}$ con pendiente $T = -2\,\mathrm{kN}$. El salto en el cortante en $B$ es $4 - (-2) = 6\,\mathrm{kN}$, y, por tanto, $V_B = 6\,\mathrm{kN}$ hacia arriba, y $V_A = T(0^+) = -2\,\mathrm{kN}$, o $2\,\mathrm{kN}$ hacia abajo. Tomando momentos respecto a $A$ confirma el resultado, $6 \cdot 4 - 4 \cdot 6 = 0$.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-2;4,0,6,0,4" segni=1 titolo="Diagrama de cortante $T$ ($\mathrm{kN}$), constante en cada tramo, con un salto de $6\,\mathrm{kN}$ a $B$"}

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-2*s;4,0,6,0,-8+4*s" verso=-1 titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$), lineal en cada tramo y representado en el lado superior de la fibra"}

:::
