---
titolo: "Ecuación integral de la cantidad de movimiento y fuerzas ejercidas por los fluidos en movimiento"
sommario: "Volúmenes de control, flujo de cantidad de movimiento y ecuación de la cantidad de movimiento en régimen permanente, con las fuerzas de presión en las secciones de paso, el peso del fluido y las reacciones de las paredes. Aplicaciones al cálculo de fuerzas sobre codos, reducciones, toberas, difusores, álabes, placas y compuertas."
---

## El volumen de control

El teorema de Bernoulli relaciona las cargas en dos secciones y responde preguntas sobre la energía transportada por un flujo. Encontrar la fuerza que el agua ejerce sobre un codo, boquilla o compuerta requiere un equilibrio de fuerza. Lo escribimos para una región cuidadosamente elegida ocupada por el fluido.

:::definizione{#volume-di-controllo titolo="Volumen de control y superficie de control"}
Un **volumen de control** es una región fija del espacio ocupado por el fluido y elegido para un equilibrio. Su límite es la **superficie de control**. La superficie de control tiene dos partes. El fluido entra y sale a través de las **secciones de flujo**. La **superficie límite** consiste en paredes sólidas y cualquier superficie libre, sin flujo a través de ella.

Las partículas de fluido pasan a través del volumen de control mientras que la región misma permanece fija en el espacio. Para un codo de tubería, elija el fluido entre dos secciones, una aguas arriba de la curva y otra aguas abajo. La pared del codo forma el resto del límite.

::schema{nodi="A,0,1.2,-;B,6,1.2,-" condotte="A-B,1.6" tratteggi="0.9,0.25 0.9,2.15;5.1,0.25 5.1,2.15" frecce="1.5,1.2,2.5,1.2,v_1;3.5,1.2,4.5,1.2,v_2" etichette="0.9,2.45,1;5.1,2.45,2" riferimento=0 titolo="Controlar el volumen en un tramo de tubería. El flujo cruza las secciones $1$ y $2$, y la pared forma el límite lateral"}
:::

:::osservazione{#scelta-del-volume titolo="Elección de las secciones de entrada y salida"}
Seleccione las secciones de flujo donde el flujo es *unidimensional*, con líneas de trayectoria rectas y paralelas. En una sección con flujo unidimensional, la presión varía hidrostáticamente. La fuerza del fluido circundante sobre la sección se deduce por tanto de la estática del fluido. Donde las líneas de trayectoria se curvan, como dentro de un codo o en una cresta de vertedero, la presión no varía hidrostáticamente y la sección no es adecuada para este cálculo.

Para un codo de tubería, coloque las secciones de entrada y salida en las rectas a ambos lados de la curva. Dibujar el volumen de control con un límite de trazos y secciones numeradas. Cada término en la ecuación depende del volumen elegido.
:::

## Flujo de cantidad de movimiento

El equilibrio de fuerzas para una región con fluido fluyendo a través de ella se sigue de la aplicación del teorema de cantidad de movimiento lineal al material que ocupa el volumen de control en un instante particular.

:::richiamo{titolo="Teorema de la cantidad de movimiento"}
Para un sistema material con momento $\vec{P} = \displaystyle\sum_i m_i \vec{v}_i$ sometido a una fuerza externa resultante $\vec{R}^{(e)}$,
$$
\frac{d\vec{P}}{dt} = \vec{R}^{(e)} ,
$$
Así que la derivada temporal de cantidad de movimiento del sistema es igual a la suma vectorial de las fuerzas externas. Véase el capítulo de Física 1 sobre momento y colisiones.
:::

:::definizione{#flusso-di-quantita-di-moto titolo="Flujo de cantidad de movimiento a través de una sección"}
El **flujo de cantidad de movimiento** a través de una sección es la cantidad de movimiento que el fluido transporta a través de la sección por unidad de tiempo. El caudal másico a través del elemento de área $dA$ es $\rho\,v\,dA$, y el caudal de cantidad de movimiento correspondiente $\rho\,v^2\,dA$ se dirige a lo largo de la velocidad. Integrar sobre la sección y tomar la velocidad normal a ella da
$$
\vec{M} = \rho \int_A v^2\,dA\;\hat{t} = \beta\,\rho\,Q\,v\;\hat{t} ,
$$
donde $v = \dfrac{Q}{A}$ es la velocidad media, $\hat{t}$ es el vector unitario en la dirección de la velocidad, y $\beta$ es el factor de corrección de cantidad de movimiento. Para $\beta = 1$, el flujo de cantidad de movimiento es $\rho Q v$. Como una fuerza, se mide en newtons.

En un tubo de diámetro $D = 200\,\mathrm{mm}$ que lleva $Q = 50\,\mathrm{L/s}$, la velocidad media es $v = 1{,}59\,\mathrm{m/s}$ y el flujo de cantidad de movimiento es $\rho Q v = 1000 \cdot 0{,}050 \cdot 1{,}59 = 79{,}6\,\mathrm{N}$.
:::

:::definizione{#coefficiente-beta titolo="Coeficiente de corrección de la cantidad de movimiento"}
El **coeficiente de corrección de la cantidad de movimiento** es el número
$$
\beta = \frac{1}{v^2 A}\int_A u^2\,dA ,
$$
donde $u$ es la velocidad local y $v$ es la velocidad media. Esto explica el efecto de un perfil de velocidad no uniforme en el flujo de cantidad de movimiento calculado a partir de la velocidad media. Se tiene $\beta \ge 1$, con igualdad para un perfil de velocidad uniforme. El flujo de la tubería turbulenta tiene un perfil de velocidad relativamente plano, y $\beta$ oscila entre $1{,}02$ y $1{,}05$. Para flujo laminar con un perfil parabólico, $\beta = \dfrac{4}{3}$.

En aplicaciones rutinarias tomamos $\beta = 1$, como lo hacemos para el coeficiente $\alpha$ en la ecuación de Bernoulli. El error de flujo de cantidad de movimiento resultante es solo un pequeño porcentaje, menor que la incertidumbre en los datos de entrada. Por tanto, a lo largo de este capítulo tomamos $\beta = 1$ a menos que se indique lo contrario.
:::

## Ecuación integral de la cantidad de movimiento

Primero calculamos las fuerzas ejercidas sobre las secciones de flujo por el fluido circundante, dado que estas fuerzas entran en el equilibrio.

:::definizione{#spinta-sulle-sezioni titolo="Fuerzas de presión en las secciones de entrada y salida"}
La **fuerza de presión en una sección de flujo** es la fuerza que el fluido fuera del volumen de control ejerce sobre una sección de flujo a través de la presión:
$$
\vec{\Pi} = p_G\,A\;\hat{n} ,
$$
donde $A$ es el área de la sección, $p_G$ es la presión en su centroide y $\hat{n}$ es la normal unitaria a la sección dirigida **hacia el interior** del volumen de control. En la entrada $\hat{n}$ apunta en la dirección de la velocidad, y en la salida apunta en la dirección opuesta.

Esta expresión se mantiene porque el flujo es unidimensional en la sección. La presión varía hidrostáticamente, y, por tanto, la fuerza de presión resultante en el área del plano es igual a la presión en el centroide multiplicado por el área. Para un tubo de diámetro $D = 200\,\mathrm{mm}$ con presión manométrica $p = 300\,\mathrm{kPa}$ de línea central, la fuerza de presión es $\Pi = 300 \cdot 0{,}0314 = 9{,}42\,\mathrm{kN}$, mucho mayor que el flujo de cantidad de movimiento $79{,}6\,\mathrm{N}$ en el mismo tubo. Véase el capítulo sobre fuerzas hidrostáticas en superficies planas y curvas.
:::

::::teorema{#equazione-globale titolo="Ecuación integral de la cantidad de movimiento"}
Considerar el flujo constante incompresible en un volumen de control limitado por paredes, una entrada $1$ y una salida $2$. El flujo es unidimensional en ambas secciones. Sean $\vec{v}_1$ y $\vec{v}_2$ las velocidades medias, $Q$ el caudal, $\vec{\Pi}_1$ y $\vec{\Pi}_2$ las fuerzas de presión sobre las secciones, $\vec{G}$ el peso del fluido en el volumen de control, y $\vec{R}$ la fuerza resultante de las paredes sobre el fluido. Entonces
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} .
$$
El lado izquierdo es el flujo de cantidad de movimiento saliente menos el flujo de cantidad de movimiento entrante. El lado derecho es la fuerza externa resultante sobre el fluido en el volumen de control.

Esta ecuación determina la fuerza intercambiada entre el flujo y las paredes. La resolución para $\vec{R}$ da la fuerza que las paredes ejercen sobre el fluido. Según la tercera ley de Newton, el fluido ejerce la fuerza $-\vec{R}$ sobre las paredes. Esta fuerza carga los anclajes en un codo, los pernos en una boquilla o el mecanismo de elevación en una compuerta.

:::dimostrazione
Aplicar el teorema de cantidad de movimiento lineal al fluido que ocupa el volumen de control en un instante particular. En flujo constante, la cantidad de movimiento dentro del volumen de control fijo permanece constante a lo largo del tiempo.

Sea $W$ el volumen de control y $\mathcal{M}$ la masa de fluido que ocupa $W$ en el tiempo $t$. Hay dos contribuciones a la tasa de cambio de cantidad de movimiento de $\mathcal{M}$. El primero es el cambio de cantidad de movimiento dentro de $W$. La otra surge cuando $\mathcal{M}$ sale $W$ a través de la sección $2$ y otro fluido entra a través de la sección $1$. Se tiene
$$
\frac{d\vec{P}}{dt} = \frac{\partial}{\partial t}\int_W \rho\,\vec{v}\,dW + \vec{M}_{\text{sal}} - \vec{M}_{\text{en}} .
$$
Debido a que el flujo es constante, la velocidad es independiente del tiempo en cada punto de $W$ y el primer término se anula. Ningún flujo cruza las paredes. Los únicos flujos de cantidad de movimiento a través de la superficie de control están en la entrada y salida. Con $\beta = 1$, son $\rho Q \vec{v}_2$ en la salida y $\rho Q \vec{v}_1$ en la entrada. Así pues
$$
\frac{d\vec{P}}{dt} = \rho\,Q\,(\vec{v}_2 - \vec{v}_1) .
$$
Las fuerzas externas $\mathcal{M}$ son las fuerzas de presión $\vec{\Pi}_1$ y $\vec{\Pi}_2$ ejercidas por el fluido circundante en las dos secciones, el peso $\vec{G}$ del fluido en el volumen y la fuerza de pared resultante $\vec{R}$. El teorema de cantidad de movimiento iguala el lado izquierdo a la suma de estas fuerzas, según sea necesario.
:::
::::

:::osservazione{#reazione-delle-pareti titolo="Componentes de la reacción de pared"}
El vector $\vec{R}$ incluye todas las fuerzas que el límite sólido ejerce sobre el fluido, tanto la presión normal a la pared como la tangente de cizallamiento viscoso a la misma. La ecuación de cantidad de movimiento integral da la resultante directamente de la balanza. Esto es especialmente útil dentro de un codo, donde se desconoce la distribución de la presión de la pared.

El fluido ejerce la fuerza $-\vec{R}$ sobre las paredes. En los cálculos, primero resuelve la ecuación para $\vec{R}$, luego invierte los signos de ambos componentes y establece la dirección de la fuerza en la pared.
:::

:::osservazione{#peso-del-volume titolo="Cuándo debe tenerse en cuenta el peso del fluido"}
El peso $\vec{G} = -\gamma\,W\,\hat{k}$ actúa verticalmente hacia abajo, donde $W$ es el volumen de agua en el volumen de control. Para problemas planos con el eje de la tubería en un plano horizontal, el peso es perpendicular al dibujo y sale de ambas ecuaciones de componentes. El peso importa para los codos en un plano vertical, los accesorios de gran volumen y los flujos de canal abierto, cuyas secciones de flujo son verticales y cuyo equilibrio de cantidad de movimiento vertical incluye el peso.

Un codo que contiene $0{,}020\,\mathrm{m^3}$ de agua tiene un peso $G = 9{,}81 \cdot 0{,}020 = 0{,}196\,\mathrm{kN}$ de fluido, comparable al flujo de cantidad de movimiento pero mucho más pequeño que las fuerzas de presión sobre las secciones.
:::

:::attenzione
Las fuerzas $\vec{\Pi}$ se calculan usando presiones manométricas, y, por tanto, la presión atmosférica no aparece explícitamente. La atmósfera también actúa en el exterior de las paredes. Las contribuciones atmosféricas se cancelan al encontrar la fuerza neta que el accesorio transmite a sus anclajes.

Una balanza escrita con presiones absolutas es igualmente válida si incluye la fuerza atmosférica en toda la superficie exterior del accesorio. A la salida de una boquilla que se descarga a la atmósfera, la presión manométrica es cero y la fuerza $\vec{\Pi}_2$ de presión se anula. Usando la presión absoluta $p_2 = 101\,\mathrm{kPa}$ mientras se omite la atmósfera exterior se introduciría una fuerza ficticia de varios kilonewtons.
:::

## Descomposición de fuerzas

La ecuación de cantidad de movimiento integral es una ecuación vectorial. Para un problema plano, da dos ecuaciones escalares.

:::osservazione{#proiezione-sugli-assi titolo="Las dos ecuaciones escalares"}
Elegir los ejes $x$ y $y$ en el plano de movimiento y resolver la ecuación de cantidad de movimiento a lo largo de cada uno:
$$
\begin{cases}
\rho\,Q\,(v_{2x} - v_{1x}) = \Pi_{1x} + \Pi_{2x} + G_x + R_x \\[4pt]
\rho\,Q\,(v_{2y} - v_{1y}) = \Pi_{1y} + \Pi_{2y} + G_y + R_y
\end{cases}
$$
Las dos ecuaciones se mantienen simultáneamente para los componentes desconocidos $R_x$ y $R_y$.

Comience dibujando el volumen de control, numerando las secciones y eligiendo los ejes. Hallar las velocidades de la continuidad, $v_i = \dfrac{Q}{A_i}$, y las presiones de la ecuación de Bernoulli entre las dos secciones. Resolver $\vec{\Pi}_1$ y $\vec{\Pi}_2$ en componentes, usando normales de la unidad de orientación hacia dentro. Incluya el componente de peso apropiado cuando los ejes de la tubería no se encuentren en un plano horizontal. Resolver los $R_x$ y $R_y$, luego invierte sus signos para encontrar la fuerza en las paredes. Su magnitud es $\sqrt{R_x^2 + R_y^2}$. Especifique su dirección mediante un ángulo medido desde un eje establecido.
:::

:::richiamo{titolo="Ecuación de Bernoulli para el flujo real"}
Para un flujo constante que es unidimensional en las secciones $1$ y $2$, con $\alpha = 1$,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H ,
$$
donde $\Delta H \ge 0$ es la pérdida de carga entre las dos secciones. Véase el capítulo sobre el teorema de Bernoulli y la carga total.
:::

## Fuerza sobre un codo de tubería

En un codo, las fuerzas de presión en la entrada y salida actúan en diferentes direcciones, dando una resultante distinta de cero. Los anclajes deben equilibrar la fuerza que ejerce el fluido sobre el accesorio.

::::teorema{#spinta-su-un-gomito titolo="Fuerza sobre un codo de tubería"}
Consideremos un codo de diámetro constante $D$ en un plano horizontal, girando el flujo a través del ángulo $\theta$. Sea $Q$ el caudal, $A$ el área de la sección transversal, $v = \dfrac{Q}{A}$ la velocidad y $p$ la presión, que es la misma en ambas secciones cuando se descuidan las pérdidas de carga en el codo. La fuerza que ejerce el flujo sobre el codo tiene magnitud
$$
F = 2\,(\rho\,Q\,v + p\,A)\,\sin\frac{\theta}{2}
$$
y actúa hacia fuera desde la curva a lo largo de la bisectriz del ángulo entre los dos planos de sección transversal.

La fórmula da directamente la fuerza que los anclajes de codo deben resistir. Para un codo $90^\circ$ de diámetro $D = 200\,\mathrm{mm}$ que lleva $Q = 50\,\mathrm{L/s}$ en $p = 300\,\mathrm{kPa}$, el resultado es $\rho Q v = 79{,}6\,\mathrm{N}$, $pA = 9{,}42\,\mathrm{kN}$, y una fuerza $F = 2 \cdot 9{,}50 \cdot \sin 45^\circ = 13{,}4\,\mathrm{kN}$ en ángulo $45^\circ$ con respecto al eje de entrada.

::schema{nodi="A,0,0,-;B,3.2,0,-;C,3.2,3.2,-" condotte="A-B-C,0.6" tratteggi="0.9,-0.6 0.9,0.6;2.6,2.2 3.8,2.2" forze="0.9 0,1.1,0,Π_1;3.2 2.2,0,-1.1,Π_2;2.4 1,1.2,-1.2,F" etichette="0.72,0.95,1;3.98,2.2,2" riferimento=0 titolo="En el codo de $90^\circ$, las fuerzas de presión en las secciones de entrada y salida se dirigen hacia el interior del volumen de control. La fuerza $F$ sobre el codo apunta hacia el exterior de la curva"}

:::dimostrazione
Elegir el eje $x$ a lo largo de la velocidad de entrada y oriente el eje $y$ de modo que la velocidad de salida tenga componentes $(v\cos\theta,\;v\sin\theta)$. El diámetro es constante y, por tanto, la continuidad proporciona la misma velocidad $v$ en ambas secciones.

Las fuerzas de presión apuntan al volumen de control, dando $\vec{\Pi}_1 = pA\,(1,\,0)$ y $\vec{\Pi}_2 = -pA\,(\cos\theta,\;\sin\theta)$. El codo está en un plano horizontal, y, por tanto, el peso cae fuera de las dos ecuaciones componentes. Resolver la ecuación de cantidad de movimiento da
$$
\begin{cases}
\rho Q\,(v\cos\theta - v) = pA - pA\cos\theta + R_x \\[4pt]
\rho Q\,v\sin\theta = -pA\sin\theta + R_y
\end{cases}
$$
En el ajuste $K = \rho Q v + pA$, la primera ecuación da $R_x = -K\,(1 - \cos\theta)$ y la segunda $R_y = K\sin\theta$. La fuerza sobre las paredes es $-\vec{R}$. Sus componentes son $\big(K(1-\cos\theta),\;-K\sin\theta\big)$ y su magnitud es
$$
F = K\sqrt{(1-\cos\theta)^2 + \sin^2\theta} = K\sqrt{2 - 2\cos\theta} = 2K\sin\frac{\theta}{2} ,
$$
donde el paso final usa la identidad $1 - \cos\theta = 2\sin^2\dfrac{\theta}{2}$. La relación de sus componentes es $\dfrac{-\sin\theta}{1-\cos\theta} = -\dfrac{1}{\tan\frac{\theta}{2}}$, y, por tanto, la fuerza forma un ángulo $-\left(90^\circ - \dfrac{\theta}{2}\right)$ con el eje $x$. Esta es la bisectriz exterior del ángulo entre los dos planos de sección.
:::
::::

:::osservazione{#peso-relativo-dei-termini titolo="Término dominante"}
En tuberías de presión, el término $pA$ es típicamente de uno o dos órdenes de magnitud mayor que $\rho Q v$, como ilustran los valores de ejemplo $9{,}42\,\mathrm{kN}$ y $79{,}6\,\mathrm{N}$. La fuerza sobre un codo depende, por tanto, principalmente de la presión de operación. Un bloque de anclaje dimensionado para el flujo de cantidad de movimiento solo sería inadecuado.

Un chorro libre tiene presión manométrica cero a lo largo de su límite, dejando solo el término $\rho Q v$.
:::

:::osservazione{#curva-a-180 titolo="Una curva de 180°"}
Para $\theta = 180^\circ$ las dos secciones extremas son paralelas con orientaciones opuestas, y las fuerzas de presión $\vec{\Pi}_1$ y $\vec{\Pi}_2$ apuntan en la misma dirección. Si la pérdida de carga en la curva es significativa, las dos presiones de sección difieren y la fuerza en la curva es
$$
F = 2\,\rho\,Q\,v + (p_1 + p_2)\,A ,
$$
en la dirección de la velocidad de entrada. Calcular la pérdida a partir del coeficiente de curvatura $\xi$ usando $\Delta H = \xi\,\dfrac{v^2}{2g}$. La ecuación de Bernoulli da $p_2 = p_1 - \gamma\,\Delta H$ porque el diámetro es constante y las dos secciones tienen la misma elevación.
:::

## Reducciones, toberas y difusores

Para un ajuste recto con un cambio de diámetro, las dos secciones son paralelas y solo se necesita el componente axial de la ecuación de cantidad de movimiento.

::::teorema{#spinta-su-una-riduzione titolo="Fuerza sobre una reducción de tubería"}
Considerar una sección de tubería horizontal recta cuya área cambia de $A_1$ a $A_2 < A_1$. El caudal es $Q$, las presiones de la sección son $p_1$ y $p_2$, y las velocidades son $v_1 = \dfrac{Q}{A_1}$ y $v_2 = \dfrac{Q}{A_2}$. La fuerza que ejerce el fluido sobre el reductor actúa en la dirección del flujo y tiene magnitud
$$
F = p_1 A_1 - p_2 A_2 - \rho\,Q\,(v_2 - v_1) .
$$

Esta es la fuerza que tiende a tirar del reductor lejos de la tubería y debe ser llevada por las juntas. Para una reducción de $300\,\mathrm{mm}$ a $200\,\mathrm{mm}$ con $Q = 150\,\mathrm{L/s}$ y $p_1 = 300\,\mathrm{kPa}$, la ecuación de Bernoulli da $p_2 = 291\,\mathrm{kPa}$, y la fuerza es $F = 11{,}7\,\mathrm{kN}$ aguas abajo.

::schema{acqua="0,0.75 2.6,0.75 3.6,1.05 7,1.05 7,1.55 3.6,1.55 2.6,1.85 0,1.85" linee="0,0.75 2.6,0.75 3.6,1.05 7,1.05;0,1.85 2.6,1.85 3.6,1.55 7,1.55" frecce="0.9,1.3,2.1,1.3,v_1;5.1,1.3,6.5,1.3,v_2" tratteggi="1.6,0.5 1.6,2.1;5.8,0.8 5.8,1.8" etichette="1.6,2.4,1;5.8,2.1,2" riferimento=0 titolo="Volumen de control en un reductor, limitado por la sección aguas arriba $1$ y la sección aguas abajo $2$"}

:::dimostrazione
Elegir el eje $x$ en la dirección del flujo. Las fuerzas de presión apuntan al volumen de control, y, por tanto, $\Pi_{1x} = p_1 A_1$ y $\Pi_{2x} = -p_2 A_2$. El tubo es horizontal, y, por tanto, el peso no tiene componente a lo largo $x$. La ecuación de cantidad de movimiento da
$$
\rho\,Q\,(v_2 - v_1) = p_1 A_1 - p_2 A_2 + R_x ,
$$
$R_x = \rho Q (v_2 - v_1) - p_1 A_1 + p_2 A_2$. La fuerza sobre las paredes es $-R_x$, dando la expresión indicada. Dado que $A_1 > A_2$ y las presiones son de magnitud similar, $p_1 A_1 - p_2 A_2$ es positivo y mayor que el término de cantidad de movimiento. Por tanto, la fuerza actúa aguas abajo.
:::
::::

:::osservazione{#ugello titolo="Tobera con descarga a la atmósfera"}
Una boquilla que se descarga en el aire tiene una presión manométrica de salida cero, y, por tanto, $\vec{\Pi}_2$ se anula. La fuerza sobre la boquilla es entonces
$$
F = p_1 A_1 - \rho\,Q\,(v_2 - v_1) ,
$$
actuando aguas abajo. Los pernos de brida deben resistir esta fuerza. Primero encuentre el caudal de la ecuación de Bernoulli entre la sección de la tubería aguas arriba y la salida, donde la carga con respecto al dato de salida consiste solo en la altura de velocidad.
:::

:::osservazione{#diffusore titolo="Difusor"}
Un difusor tiene una sección transversal gradualmente creciente y convierte la altura de velocidad en presión. A medida que la velocidad disminuye, la ecuación de Bernoulli predice un aumento de presión aguas abajo. La pérdida local es $\Delta H = \xi\,\dfrac{(v_1 - v_2)^2}{2g}$, con $\xi$ determinado experimentalmente como una función del ángulo de apertura. Para ángulos de $7^\circ$ a $10^\circ$, $\xi$ oscila entre $0{,}15$ y $0{,}30$.

Tanto el área como la presión aumentan en el difusor, y, por tanto, $p_2 A_2$ excede $p_1 A_1$ y la fuerza sobre el difusor actúa **aguas arriba**, opuesta a la fuerza sobre un reductor.
:::

:::osservazione{#brusco-allargamento titolo="Ensanchamiento brusco"}
En una expansión brusca de $A_1$ a $A_2$, el flujo se separa en el borde y una zona de recirculación ocupa el área anular $A_2 - A_1$. Las mediciones indican que la presión sobre este anillo es cercana a $p_1$. Bajo esta suposición, la fuerza de presión total en la cara aguas arriba del volumen de control es $p_1 A_2$. La ecuación de cantidad de movimiento axial se convierte en
$$
\rho\,Q\,(v_2 - v_1) = (p_1 - p_2)\,A_2 .
$$
La fuerza axial sobre el anillo es por tanto, $p_1\,(A_2 - A_1)$, actuando aguas arriba. Combinando esta relación con la ecuación de Bernoulli da la pérdida de expansión Borda-Carnot, discutida en el capítulo sobre pérdidas de carga distribuidas y locales.
:::

:::osservazione{#biforcazioni titolo="Uniones y bifurcaciones"}
En una unión que divide el caudal $Q_1$ entre las ramas $Q_2$ y $Q_3$, el flujo de cantidad de movimiento saliente es la suma de sus contribuciones, y, por tanto, la ecuación de cantidad de movimiento integral es
$$
\rho\,(Q_2\vec{v}_2 + Q_3\vec{v}_3) - \rho\,Q_1\vec{v}_1 = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{\Pi}_3 + \vec{G} + \vec{R} ,
$$
con una fuerza de presión para cada sección de flujo, dirigida hacia el volumen. Esta forma se aplica a cualquier número de secciones, con continuidad de unión que requiere $Q_1 = Q_2 + Q_3$.
:::

## Chorros libres

Para un chorro libre en el aire, la presión manométrica es cero en su límite y en todas las secciones. Las fuerzas de presión $\vec{\Pi}$ se anulan y solo queda el flujo de cantidad de movimiento.

::::teorema{#getto-su-piastra-normale titolo="Fuerza de un chorro sobre una placa plana perpendicular al flujo"}
Un chorro libre de área $A$, velocidad $v$ y descarga $Q = A\,v$ golpea una placa plana fija perpendicular a su eje, dividiéndose en láminas que fluyen a lo largo de la placa. Descuidando el peso del fluido en el volumen de control, la fuerza que ejerce el chorro sobre la placa actúa en la dirección del chorro y es
$$
S = \rho\,Q\,v = \rho\,A\,v^2 .
$$

Esta expresión proporciona la fuerza sobre un deflector o paleta golpeada normalmente por un chorro y la fuerza necesaria para mantener la placa en su lugar. Para un chorro de diámetro $40\,\mathrm{mm}$ y velocidad $10\,\mathrm{m/s}$, el resultado es $Q = 12{,}6\,\mathrm{L/s}$ y $S = 126\,\mathrm{N}$.

::schema{acqua="0,1.1 4.3,1.1 4.3,1.5 0,1.5;4.1,1.5 4.3,1.5 4.3,3 4.1,3;4.1,1.1 4.3,1.1 4.3,-0.4 4.1,-0.4" solidi="4.3,-0.6 4.7,-0.6 4.7,3.2 4.3,3.2" frecce="0.5,1.3,1.7,1.3,v" forze="6 1.3,1.3,0,S" riferimento=0 titolo="La fuerza $S$ es $\rho Q v$ cuando el chorro golpea una placa plana perpendicular a su eje"}

:::dimostrazione
Elegir un volumen de control que encierre el extremo del chorro y las dos hojas. Colocar la sección de entrada $1$ normal al chorro y las secciones de salida a través de las láminas. Tomar el eje $x$ a lo largo del chorro.

Todo el límite está en contacto con el aire o con la placa. La presión manométrica en cada sección de flujo es cero, y, por tanto, las fuerzas $\vec{\Pi}$ de presión se anulan. Las láminas salen paralelas a la placa y perpendiculares a $x$, y, por tanto, su momento no tiene componente a lo largo de $x$. El peso se descuida por la suposición. La ecuación de cantidad de movimiento a lo largo de $x$ da
$$
0 - \rho\,Q\,v = R_x ,
$$
o $R_x = -\rho Q v$. La fuerza que ejerce el chorro sobre la placa es $-R_x = \rho Q v$, en la dirección del chorro entrante.
:::
::::

::::teorema{#getto-su-piastra-inclinata titolo="Impacto de un chorro sobre una placa plana inclinada"}
Un chorro libre de caudal $Q$ y velocidad $v$ golpean una placa plana, lisa, fija en ángulo $\alpha$ con respecto a su plano, y luego se divide en dos láminas que fluyen en direcciones opuestas a lo largo de la placa. Si el rozamiento y el peso de la placa son despreciables, ambas láminas retienen la velocidad $v$ del chorro. La fuerza sobre la placa es normal e igual a
$$
F = \rho\,Q\,v\,\sin\alpha ,
$$
y los dos son
$$
Q_1 = \frac{Q}{2}\,(1 + \cos\alpha) ,
\qquad
Q_2 = \frac{Q}{2}\,(1 - \cos\alpha) .
$$

Las dos caudales describen cómo se divide el chorro. Son fáciles de medir en el laboratorio, proporcionando una verificación experimental del equilibrio de cantidad de movimiento. Para $\alpha = 90^\circ$ recuperamos $F = \rho Q v$ y $Q_1 = Q_2 = \dfrac{Q}{2}$.

::schema{acqua="0,1 3.65,1 4.35,1.4 0,1.4;4.35,1.40 5.65,2.15 5.51,2.38 4.21,1.63;3.65,1.00 2.92,0.58 2.86,0.68 3.59,1.10" solidi="2.98,0.27 5.75,1.87 5.60,2.12 2.83,0.53" frecce="0.6,1.2,1.8,1.2,v" forze="5.65 0.08,0.75,-1.30,F" riferimento=0 titolo="Chorro que incide sobre una placa inclinada un ángulo $\alpha$ respecto al eje del chorro. La fuerza es perpendicular a la placa"}

:::dimostrazione
Tomar el eje $\xi$ paralelo a la placa, en la dirección de la hoja que lleva la mayor descarga, y el eje $\eta$ normal a la placa. El volumen de control encierra el extremo del chorro y ambas láminas de agua. La presión manométrica es cero en todas partes en su límite, y, por tanto, las fuerzas de presión en las secciones de entrada y salida se anulan.

Debido a que la placa es lisa, su fuerza sobre el fluido es normal a la placa y no tiene componente a lo largo $\xi$. La ecuación de cantidad de movimiento a lo largo de $\xi$ da
$$
\rho\,Q_1\,v - \rho\,Q_2\,v = \rho\,Q\,v\cos\alpha ,
$$
porque la velocidad de entrada forma el ángulo $\alpha$ con la placa. La cancelación $\rho v$ da $Q_1 - Q_2 = Q\cos\alpha$. Junto con la continuidad, $Q_1 + Q_2 = Q$, esto le da al sistema
$$
\begin{cases}
Q_1 + Q_2 = Q \\[4pt]
Q_1 - Q_2 = Q\cos\alpha
\end{cases}
$$
cuya solución da los caudales indicados. En cambio, la resolución de $\eta$ da
$$
0 - \big(-\rho\,Q\,v\sin\alpha\big) = R_\eta ,
$$
porque las hojas salientes se desplazan paralelas a la placa, sin componente a lo largo $\eta$, mientras que la velocidad de entrada tiene el componente $-v\sin\alpha$. Por tanto, $R_\eta = \rho Q v \sin\alpha$, y la fuerza sobre la placa tiene magnitud $\rho Q v \sin\alpha$ y actúa normal a la placa.
:::
::::

::::teorema{#getto-su-una-pala titolo="Chorro desviado por un álabe fijo"}
Un chorro libre de caudal $Q$ y velocidad $v$ entra en una paleta fija y sale en ángulo $\theta$ con respecto a su dirección de entrada. Si el rozamiento es despreciable, la velocidad de salida permanece $v$ y la fuerza que el chorro ejerce sobre la paleta tiene componentes
$$
F_x = \rho\,Q\,v\,(1 - \cos\theta) ,
\qquad
F_y = -\rho\,Q\,v\,\sin\theta ,
$$
y magnitud $F = 2\,\rho\,Q\,v\,\sin\dfrac{\theta}{2}$. El signo menos de $F_y$ significa que la paleta es empujada opuesta a la dirección en la que se desvía el chorro.

La mayor desviación se produce en $\theta = 180^\circ$ y da $F = 2\rho Q v$, el doble de la fuerza sobre una placa plana normal al chorro. Esta es la razón por la cual los cubos de turbina Pelton tienen una forma de doble taza. Para permitir el rozamiento, tome $v_2 = k\,v$ con $k$ ligeramente por debajo de $1$. La fuerza resultante es $F_x = \rho Q v\,(1 - k\cos\theta)$.

::schema{acqua="0,1 3.6,1 3.6,1.4 0,1.4;3.60,1.00 3.88,1.03 4.14,1.13 4.37,1.28 4.56,1.48 4.70,1.72 4.78,1.99 4.80,2.27 4.75,2.54 4.64,2.80 4.29,2.60 4.37,2.43 4.40,2.25 4.39,2.06 4.33,1.88 4.24,1.72 4.11,1.59 3.96,1.49 3.78,1.42 3.60,1.40" solidi="3.54,1.00 3.84,1.02 4.12,1.12 4.37,1.28 4.57,1.50 4.72,1.76 4.79,2.05 4.79,2.35 4.72,2.64 4.57,2.91 4.80,3.07 4.98,2.75 5.07,2.39 5.07,2.02 4.98,1.66 4.80,1.34 4.55,1.07 4.24,0.87 3.89,0.75 3.52,0.72" frecce="0.6,1.2,1.8,1.2,v_1;4.52,2.61,3.97,3.57,v_2" forze="5.5 0.1,1.3,-0.75,F" riferimento=0 titolo="La paleta fija desvía un chorro a través de $\theta$. La fuerza se sigue del cambio en el momento"}

:::dimostrazione
Tomar el eje $x$ en la dirección del chorro entrante. Dado que el chorro está libre, la presión manométrica en la superficie de control es cero. Descuidando el peso, la ecuación de cantidad de movimiento se reduce a $\rho Q (\vec{v}_2 - \vec{v}_1) = \vec{R}$.

La velocidad de entrada es $\vec{v}_1 = v\,(1,\,0)$ y la velocidad de salida es $\vec{v}_2 = v\,(\cos\theta,\;\sin\theta)$, por lo que
$$
\begin{cases}
R_x = \rho\,Q\,v\,(\cos\theta - 1) \\[4pt]
R_y = \rho\,Q\,v\,\sin\theta
\end{cases}
$$
La fuerza sobre la paleta es $-\vec{R}$ y, por tanto, tiene los componentes indicados. Su magnitud es $\rho Q v \sqrt{(1-\cos\theta)^2 + \sin^2\theta} = 2\rho Q v \sin\dfrac{\theta}{2}$, por el mismo cálculo que para el codo.
:::
::::

## Fuerza sobre una compuerta en lámina libre

En el flujo de canal abierto, las secciones de flujo aquí son verticales y su distribución de presión es hidrostática. Así, $\vec{\Pi}$ son las fuerzas hidrostáticas en las dos secciones.

::::teorema{#spinta-su-una-paratoia titolo="Fuerza sobre una compuerta plana en un canal rectangular"}
Considérese un canal rectangular de anchura $b$ con un lecho horizontal que lleva el caudal $Q$. Una compuerta plana vertical cambia el calado del flujo de $h_1$ aguas arriba a $h_2 < h_1$ aguas abajo. Sea $v_1 = \dfrac{Q}{b\,h_1}$ y $v_2 = \dfrac{Q}{b\,h_2}$ las velocidades medias. Descuidando la resistencia del lecho sobre este alcance, la fuerza ejercida por el flujo en la compuerta actúa aguas abajo e iguala
$$
S = \frac{\gamma\,b\,h_1^2}{2} - \frac{\gamma\,b\,h_2^2}{2} - \rho\,Q\,(v_2 - v_1) .
$$

El mecanismo de la compuerta debe resistir esta fuerza. Es menor que la fuerza hidrostática aguas arriba sola porque parte de esa fuerza acelera el flujo. Cuando se desconoce el caudal, encontrarlo en la ecuación de Bernoulli entre las dos secciones, dado que la pérdida de carga debajo de la compuerta es pequeña.

::schema{acqua="0,0 3,0 3,2.4 0,2.4;3,0 3.3,0 3.3,0.5 3,0.5;3.3,0 8,0 8,0.5 3.3,0.5" solidi="0,-0.5 8,-0.5 8,0 0,0;3,0.5 3.3,0.5 3.3,3.4 3,3.4" pelo="0,3,2.4,p_a;3.3,8,0.5" quote="0 0,0 2.4,h_1,-0.9" frecce="0.6,1.1,1.8,1.1,v_1;4.4,0.25,5.6,0.25,v_2" etichette="2,2.8,1;5.2,1.3,2;7.4,0.95,h_2" riferimento=0 titolo="Compuerta plana en un canal rectangular. El volumen de control se extiende desde la sección aguas arriba $1$ hasta la sección aguas abajo $2$"}

:::dimostrazione
Elegir el volumen de control entre la sección $1$ aguas arriba y la sección $2$ aguas abajo de la compuerta, donde el flujo es unidimensional, y tomar el eje $x$ en la dirección del flujo.

La presión en la sección $1$ es hidrostática. En un rectángulo vertical de anchura $b$ y profundidad $h_1$, la resultante es $\Pi_1 = \gamma\,\dfrac{h_1}{2}\,b\,h_1 = \dfrac{\gamma b h_1^2}{2}$, dirigido aguas abajo porque la normal hacia dentro apunta aguas abajo. De igual manera, la fuerza aguas abajo es $\Pi_2 = \dfrac{\gamma b h_2^2}{2}$, dirigida aguas arriba.

El lecho es horizontal y el peso es vertical, y, por tanto, no tiene componente a lo largo $x$. La resistencia del lecho se descuida, dejando la fuerza de compuerta $R_x$ sobre el fluido como la única fuerza de pared con un componente a lo largo $x$. La ecuación de cantidad de movimiento a lo largo de $x$ da
$$
\rho\,Q\,(v_2 - v_1) = \frac{\gamma b h_1^2}{2} - \frac{\gamma b h_2^2}{2} + R_x ,
$$
Esto da un negativo $R_x$, lo que significa que la compuerta actúa aguas arriba sobre el fluido. La fuerza $S = -R_x$ en la compuerta es la expresión indicada.
:::
::::

:::osservazione{#paratoia-e-spinta-idrostatica titolo="Comparación con la fuerza hidrostática"}
Si el agua estuviera en reposo en ambos lados, la fuerza neta sería la diferencia entre las dos fuerzas hidrostáticas, $\dfrac{\gamma b (h_1^2 - h_2^2)}{2}$. Para el flujo de agua, resta $\rho Q (v_2 - v_1)$. Este término es positivo porque el flujo se acelera y, por tanto, la fuerza neta es menor.

Para un canal de anchura $3\,\mathrm{m}$ con $h_1 = 2{,}40\,\mathrm{m}$ y $h_2 = 0{,}50\,\mathrm{m}$, la ecuación de Bernoulli da el caudal $Q = 9{,}36\,\mathrm{m^3/s}$. Las fuerzas hidrostáticas difieren en $81{,}1\,\mathrm{kN}$, y el término de cantidad de movimiento es $46{,}3\,\mathrm{kN}$. La fuerza resultante $34{,}8\,\mathrm{kN}$ sobre la compuerta es menor que la mitad de la fuerza hidrostática $84{,}8\,\mathrm{kN}$ aguas arriba.
:::

## Energía y cantidad de movimiento

Las dos ecuaciones de equilibrio en hidráulica responden a diferentes preguntas y se pueden usar juntas para el mismo flujo.

:::osservazione{#energia-e-quantita-di-moto titolo="Dos balances para un mismo volumen de control"}
La ecuación de Bernoulli es un balance de energía escalar que relaciona elevaciones, presiones y velocidades. Aplicarlo entre dos secciones requiere la pérdida de carga $\Delta H$. La ecuación de cantidad de movimiento integral es un equilibrio de fuerza vectorial que también incluye la reacción de la pared y el peso. Sigue siendo válida incluso con una disipación sustancial porque el equilibrio de cantidad de movimiento continúa manteniéndose cuando se pierde energía mecánica.

Los dos equilibrios se aplican a menudo en secuencia. La ecuación de Bernoulli da las velocidades y presiones requeridas, y el equilibrio de cantidad de movimiento da la fuerza. Para una boquilla, por ejemplo, la ecuación de Bernoulli da el caudal de la presión de la tubería, y el equilibrio de cantidad de movimiento da la fuerza en los pernos de brida.
:::

:::attenzione
La ecuación de cantidad de movimiento por sí sola no determina la pérdida de carga, y la ecuación de Bernoulli por sí sola no determina la fuerza de la pared. Cada uno contiene incógnitas ausentes del otro.

En una expansión repentina, la aplicación de las dos ecuaciones entre las mismas secciones ilustra el efecto de descuidar una pérdida. La ecuación de cantidad de movimiento con la presión anular supuesta da $\dfrac{p_2 - p_1}{\gamma} = \dfrac{v_2\,(v_1 - v_2)}{g}$, mientras que un cálculo de Bernoulli sin pérdidas daría $\dfrac{p_2 - p_1}{\gamma} = \dfrac{v_1^2 - v_2^2}{2g}$. La diferencia es la pérdida de carga Borda-Carnot $\dfrac{(v_1 - v_2)^2}{2g}$, que para una expansión de $200\,\mathrm{mm}$ a $300\,\mathrm{mm}$ con $Q = 90\,\mathrm{L/s}$ es $0{,}129\,\mathrm{m}$.
:::
