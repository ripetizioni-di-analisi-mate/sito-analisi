---
titolo: "Propiedades y estática de los fluidos"
sommario: "Propiedades de los fluidos, isotropía de la presión, ecuación diferencial del equilibrio hidrostático y ley de la presión hidrostática. Se estudian también el plano de carga hidrostática, los manómetros de columna líquida y los líquidos en reposo relativo en recipientes en movimiento."
---

## Propiedades de los fluidos

Un fluido no tiene forma fija y continúa deformándose mientras un esfuerzo cortante actúa sobre él. Este comportamiento lo distingue de un sólido. Las cantidades siguientes caracterizan el fluido y ocurren a lo largo de la hidráulica.

:::definizione{#densita-e-peso-specifico titolo="Densidad y peso específico"}
Consideremos un fluido homogéneo de masa $m$ que ocupa un volumen $V$. Su **densidad** es la proporción
$$
\rho = \frac{m}{V} ,
$$
medida en $\mathrm{kg/m^3}$, y su **peso específico** es su peso por unidad de volumen,
$$
\gamma = \frac{m\,g}{V} = \rho\,g ,
$$
medida en $\mathrm{N/m^3}$ o $\mathrm{kN/m^3}$. La relación de la densidad del fluido a la del agua es su *gravedad específica*, $\delta$, un número adimensional. Para el agua a los $20\,^\circ\mathrm{C}$ usamos $\rho = 1000\,\mathrm{kg/m^3}$, que da $\gamma = 9810\,\mathrm{N/m^3} = 9{,}81\,\mathrm{kN/m^3}$. Para el mercurio, $\delta = 13{,}6$ da $\gamma_{\mathrm{Hg}} = 13{,}6 \cdot 9{,}81 = 133{,}4\,\mathrm{kN/m^3}$. El peso específico entra en las ecuaciones de la estática de fluidos porque la presión en un punto depende del peso del líquido por encima de él. Un aceite con $\delta = 0{,}88$ tiene $\gamma = 8{,}63\,\mathrm{kN/m^3}$ y, por tanto, produce $88\%$ de la presión del agua a la misma profundidad.
:::

:::definizione{#comprimibilita titolo="Módulo de compresibilidad"}
Consideremos un volumen $V$ de fluido que experimenta un cambio de volumen $\Delta V$ en respuesta a un aumento de la presión $\Delta p$. Los cambios de presión y volumen tienen signos opuestos, y, por tanto, se incluye un signo menos en la relación:
$$
\varepsilon = -\frac{\Delta p}{\dfrac{\Delta V}{V}} ,
$$
donde $\varepsilon$ es el **módulo de compresibilidad**, medido en $\mathrm{Pa}$. Las mediciones de laboratorio para el agua dan $\varepsilon \simeq 2{,}1 \cdot 10^9\,\mathrm{Pa}$. Un aumento de presión de $1\,\mathrm{MPa}$, equivalente a una columna de agua respecto a $100\,\mathrm{m}$ de altura, reduce el volumen en $0{,}048\%$. Por tanto, el agua puede tratarse como **incompresible**, con constante $\rho$, en problemas hidrostáticos y de flujo constante. La compresibilidad es importante cuando un cálculo depende de la velocidad a la que una perturbación de presión viaja a través del líquido.
$$
c = \sqrt{\frac{\varepsilon}{\rho}} = \sqrt{\frac{2{,}1 \cdot 10^9}{1000}} = 1449\,\mathrm{m/s} ,
$$
como en el análisis de martillo de agua en tuberías.
:::

:::esempio{titolo="Ensayo hidrostático de una tubería"}
Una sección de tubo rígido contiene $0{,}50\,\mathrm{m^3}$ de agua y se lleva a una presión de prueba de $\Delta p = 20\,\mathrm{MPa}$. El cambio fraccionario en el volumen es
$$
\frac{\Delta V}{V} = -\frac{\Delta p}{\varepsilon} = -\frac{20 \cdot 10^6}{2{,}1 \cdot 10^9} = -9{,}52 \cdot 10^{-3} ,
$$
una disminución de $0{,}952\%$. Por tanto, alcanzar la presión de prueba requiere agregar
$$
0{,}00952 \cdot 500\,\mathrm{L} = 4{,}76\,\mathrm{L}
$$
de agua a la tubería aunque ya esté llena.
:::

## Viscosidad

:::definizione{#viscosita titolo="La ley de Newton de la viscosidad"}
Consideremos un fluido entre dos placas paralelas a una distancia $s$. La placa inferior es estacionaria y la placa superior se mueve en su propio plano a la velocidad $V$. Las mediciones de laboratorio muestran que el fluido se adhiere a ambas placas, que la velocidad varía linealmente de $0$ a $V$, y que la fuerza tangencial requerida para mantener el movimiento es proporcional a $V$ y al área de la placa $A$ e inversamente proporcional a $s$. Por tanto, la tensión de cizallamiento entre capas de fluido adyacentes es
$$
\tau = \mu\,\frac{dv}{dy} ,
$$
donde $y$ es la distancia desde la placa estacionaria. Esta relación se llama **la ley de Newton de la viscosidad**. Los fluidos que la cumplen se denominan *newtonianos*. El agua y el aire son ejemplos. El coeficiente $\mu$ es la **viscosidad dinámica**, medida en $\mathrm{Pa\,s}$, y la relación
$$
\nu = \frac{\mu}{\rho}
$$
es la viscosidad cinemática, medida en $\mathrm{m^2/s}$. Para agua a $20\,^\circ\mathrm{C}$, $\mu = 1{,}0 \cdot 10^{-3}\,\mathrm{Pa\,s}$ y $\nu = 10^{-6}\,\mathrm{m^2/s}$. Ambos valores disminuyen a medida que la temperatura aumenta. La ley de Newton da la fuerza de resistencia a través de películas fluidas delgadas, donde el gradiente de velocidad es grande. La viscosidad cinemática entra en el número de Reynolds, que distingue el flujo laminar del turbulento en la cinemática de fluidos.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;0,1.2 6,1.2 6,1.55 0,1.55" acqua="0,0 6,0 6,1.2 0,1.2" frecce="0.7,1.2,2.7,1.2,V;0.7,0.9,2.2,0.9;0.7,0.6,1.7,0.6;0.7,0.3,1.2,0.3" tratteggi="0.7,0 2.7,1.2" quote="0 0,0 1.2,s,-0.5" etichette="4.4,1.9,placa móvil;4.4,-0.65,placa fija;4.6,0.6,v(y)" riferimento=0 titolo="La velocidad varía linealmente entre las dos placas planas. El esfuerzo cortante es $\tau = \mu\,\dfrac{V}{s}$ en cada capa"}
:::

:::esempio{titolo="Fuerza sobre una placa que se desliza sobre una película delgada de aceite"}
Una placa de área $A = 0{,}60\,\mathrm{m^2}$ se desliza a velocidad $V = 0{,}80\,\mathrm{m/s}$ sobre una película de aceite de espesor $s = 1{,}5\,\mathrm{mm}$ y viscosidad $\mu = 0{,}20\,\mathrm{Pa\,s}$. El gradiente de velocidad es constante e igual a $\dfrac{V}{s}$, por lo que
$$
\tau = \mu\,\frac{V}{s} = 0{,}20 \cdot \frac{0{,}80}{0{,}0015} = 107\,\mathrm{Pa} ,
\qquad
F = \tau\,A = 106{,}7 \cdot 0{,}60 = 64{,}0\,\mathrm{N} .
$$
El mismo cálculo proporciona el par de resistencia en rodamientos y viscosímetros de cilindro concéntrico.
:::

:::osservazione{#fluido-perfetto titolo="Líquidos ideales y líquidos en reposo"}
Un fluido con $\mu = 0$ se llama **ideal**. Su esfuerzo cortante es cero en todas las condiciones. En un fluido real en reposo, el gradiente de velocidad se anula, y, por tanto, la ley de Newton da cero esfuerzo cortante en todas partes. Los resultados de la estática de fluidos se aplican por tanto igualmente a fluidos ideales y reales. La viscosidad distingue a los dos en movimiento, donde produce las pérdidas de carga friccional y local estudiadas en el capítulo sobre pérdida de carga.
:::

## Tensión superficial y capilaridad

:::definizione{#tensione-superficiale titolo="Tensión superficial"}
En una interfaz líquido-gas, la atracción neta de las moléculas vecinas en una molécula líquida se dirige hacia adentro. La interfaz se comporta como una membrana bajo tensión. La fuerza transmitida a través de una línea en la interfaz, por unidad de longitud de esa línea, es la **tensión superficial**, $\sigma$, medida en $\mathrm{N/m}$. Las mediciones en la interfaz agua-aire en $20\,^\circ\mathrm{C}$ dan $\sigma = 0{,}0728\,\mathrm{N/m}$. La tensión superficial es importante en la escala milimétrica, como en los tubos capilares y las gotas. En tanques y tuberías, las fuerzas de gravedad y presión son órdenes de magnitud mayores.
:::

:::osservazione{#capillarita titolo="El ascenso capilar y la ley de Jurin"}
Consideremos un tubo de vidrio de diámetro $D$ sumergido en agua. El agua moja el vidrio, y, por tanto, el menisco es cóncavo. La tensión superficial actúa alrededor del círculo de contacto en el ángulo de contacto $\theta$ con respecto a la vertical. Su componente vertical es $\sigma\,\pi D \cos\theta$ y apunta hacia arriba. El líquido sube hasta que el peso de la columna elevada equilibra ese componente, dando
$$
\gamma\,\frac{\pi D^2}{4}\,h = \sigma\,\pi D \cos\theta ,
\qquad\text{de donde se obtiene}\qquad
h = \frac{4\,\sigma\cos\theta}{\gamma\,D} .
$$
Para el agua en el vidrio limpio tomamos $\theta = 0$. Con $D = 1{,}2\,\mathrm{mm}$ el aumento es $h = 24{,}7\,\mathrm{mm}$. Con $D = 10\,\mathrm{mm}$ cae a $3{,}0\,\mathrm{mm}$, por lo que los piezómetros se hacen al menos un centímetro de diámetro. El mercurio no humedece el vidrio y tiene $\theta \simeq 130^\circ$, y, por tanto, $\cos\theta$ es negativo y el nivel de líquido en el tubo cae.
:::

## Presión en un fluido en reposo

:::definizione{#pressione titolo="Presión"}
Consideremos un fluido en reposo y un elemento superficial $\Delta A$ que se encuentra en una pared o se imagina dentro del fluido. Sea $\Delta \vec{F}$ la fuerza que el fluido ejerce sobre él. La tensión de cizalladura se anula en reposo, y, por tanto, $\Delta \vec{F}$ es perpendicular a $\Delta A$ y apunta hacia la superficie. La **presión** en el punto es el límite
$$
p = \lim_{\Delta A \to 0} \frac{\Delta F}{\Delta A} ,
$$
medido en $\mathrm{Pa} = \mathrm{N/m^2}$. Las unidades prácticas incluyen $\mathrm{kPa}$ y $\mathrm{bar} = 10^5\,\mathrm{Pa}$. La presión también puede expresarse como la altura de columna equivalente $\dfrac{p}{\gamma}$, en metros de agua o milímetros de mercurio. Una columna de agua de un metro corresponde a $9{,}81\,\mathrm{kPa}$.
:::

:::richiamo{titolo="Equilibrio de fuerzas y momentos"}
Un cuerpo inicialmente en reposo, bajo fuerzas externas con el momento resultante $\vec{R}$ y la resultante $\vec{M}_O$ alrededor del punto $O$, permanece en equilibrio si y solo si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
Véase el capítulo sobre ecuaciones de equilibrio y reacciones de soporte en Estática.
:::

::::teorema{#isotropia-della-pressione titolo="Isotropía de la presión"}
Considerar un líquido en reposo. En cualquier punto dado, la presión tiene el mismo valor en los elementos de la superficie de cada orientación.

Se tiene la presión es una función escalar de la posición, $p = p(x, y, z)$. La presión sobre una pared de cualquier inclinación es la presión calculada en ese punto. Este resultado subyace al cálculo de las fuerzas en superficies planas y curvas en el capítulo sobre fuerzas hidrostáticas.

::schema{poligoni="0,0 2,0 0,1.5" forze="0 0.75,0.75,0,p_x;1 0,0,0.75,p_z;1 0.75,-0.55,-0.73,p_n" quote="0 0,2 0,dx,0.45;0 0,0 1.5,dz,-1.25" etichette="1.55,1.1,dl" riferimento=0 titolo="Las fuerzas de presión sobre las tres caras de una cuña elemental de espesor $b$"}

:::dimostrazione
Escribir las ecuaciones de equilibrio para una cuña de fluido pequeña y deja que sus dimensiones se aproximen a cero. El peso tiende a cero más rápido que las fuerzas de presión, y, por tanto, las tres presiones deben ser iguales en el límite.

Tomar una cuña fluida de espesor $b$ con su vértice en el punto de interés. Sus dos patas son $dx$ y $dz$ y su hipotenusa tiene una longitud $d\ell$. Sea $p_x$ la presión sobre la cara normal al eje $x$, del área $b\,dz$. Sea $p_z$ la presión sobre la cara normal al eje $z$, del área $b\,dx$, y $p_n$ la presión sobre la cara inclinada del área $b\,d\ell$. La fuerza sobre la cara inclinada es normal a esa cara y tiene magnitud $p_n\,b\,d\ell$. Las áreas de las dos caras perpendiculares a los ejes son las proyecciones de la cara inclinada. Los componentes de fuerza son por tanto, $p_n\,b\,dz$ a lo largo de $x$ y $p_n\,b\,dx$ a lo largo de $z$, ambos dirigidos hacia la cuña. La cuña pesa $\gamma\,b\,\dfrac{dx\,dz}{2}$ y su peso actúa hacia abajo.

El equilibrio de fuerzas a lo largo de $x$ da
$$
p_x\,b\,dz - p_n\,b\,dz = 0 ,
$$
$p_x = p_n$. El equilibrio de fuerzas a lo largo de $z$ da
$$
p_z\,b\,dx - p_n\,b\,dx - \gamma\,b\,\frac{dx\,dz}{2} = 0 ,
$$
$p_z = p_n + \gamma\,\dfrac{dz}{2}$. A medida que $dz$ se aproxima a cero, el segundo término se anula, dejando $p_z = p_n$. La inclinación de la cara era arbitraria, y, por tanto, las tres presiones son iguales para cada orientación. Su valor común es la presión en el punto.
:::
::::

## La ecuación hidrostática y la ley de Stevin

La isotropía da un valor de presión único en cada punto. Queda por determinar cómo varía ese valor con la posición.

:::richiamo{titolo="Gradiente de una función"}
Sea $p(x, y, z)$ una función diferenciable en un conjunto abierto conectado. Su gradiente es el vector
$$
\operatorname{grad} p = \left(\frac{\partial p}{\partial x},\; \frac{\partial p}{\partial y},\; \frac{\partial p}{\partial z}\right) ,
$$
y si el gradiente se anula en todas partes, la función es constante. Véase el capítulo sobre derivadas parciales y diferenciabilidad en Análisis Matemático 2.
:::

::::teorema{#equazione-indefinita titolo="Ecuación diferencial del equilibrio hidrostático"}
Consideremos un fluido en reposo de densidad $\rho$ bajo una fuerza corporal $\vec{f}$ por unidad de masa. En cada punto del fluido,
$$
\operatorname{grad} p = \rho\,\vec{f} .
$$
Si la gravedad es la única fuerza corporal y el eje vertical $z$ apunta hacia arriba, $\vec{f} = (0,\,0,\,-g)$,
$$
\begin{cases}
\dfrac{\partial p}{\partial x} = 0 \\[6pt]
\dfrac{\partial p}{\partial y} = 0 \\[6pt]
\dfrac{\partial p}{\partial z} = -\gamma
\end{cases}
$$
La presión aumenta en la dirección de la fuerza del cuerpo, y las superficies de presión constante son perpendiculares a $\vec{f}$. La ecuación determina la distribución de presión en cualquier fluido en reposo, incluyendo un fluido en un contenedor en movimiento cuando se agregan fuerzas inerciales a la gravedad.

::schema{poligoni="0,0 1.2,0 1.2,1.2 0,1.2" forze="0.6 0,0,0.7,p;0.6 1.2,0,-0.7,p + dp" frecce="0.6,0.72,0.6,0.22,γ·dV" quote="0 0,1.2 0,dx,0.4;1.2 0,1.2 1.2,dz,0.4" riferimento=0 titolo="Equilibrio vertical de un elemento fluido. Las fuerzas de presión sobre sus caras horizontales corresponden a una diferencia de presión $dp = -\gamma\,dz$, y el elemento pesa $\gamma\,dx\,dy\,dz$"}

:::dimostrazione
Escribir el equilibrio de fuerzas para un pequeño elemento fluido rectangular cuyas caras opuestas están sujetas a presiones infinitesimalmente diferentes.

Dejemos que el elemento tenga lados $dx$, $dy$ y $dz$ paralelos a los ejes de coordenadas. Sea $p$ la presión en el centro de la cara normal a $x$ con la coordenada más pequeña. En la cara opuesta, a una distancia $dx$, la presión es $p + \dfrac{\partial p}{\partial x}\,dx$ al primer orden. Ambas fuerzas de presión apuntan hacia adentro, y, por tanto, su suma en la dirección $x$ es
$$
p\,dy\,dz - \left(p + \frac{\partial p}{\partial x}\,dx\right)dy\,dz = -\frac{\partial p}{\partial x}\,dx\,dy\,dz .
$$
Las fuerzas de presión sobre las otras cuatro caras son perpendiculares al eje $x$ y no tienen componente a lo largo $x$. El elemento tiene masa $\rho\,dx\,dy\,dz$, y, por tanto, el componente $x$ de la fuerza corporal es $\rho\,f_x\,dx\,dy\,dz$. El equilibrio de fuerzas a lo largo de $x$ da
$$
\left(-\frac{\partial p}{\partial x} + \rho\,f_x\right)dx\,dy\,dz = 0 ,
$$
El volumen es distinto de cero, dando $\dfrac{\partial p}{\partial x} = \rho\,f_x$. Aplicando el mismo argumento a lo largo de $y$ y $z$ se dan los otros dos componentes y, por tanto, $\operatorname{grad} p = \rho\,\vec{f}$.
:::
::::

::::teorema{#legge-di-stevin titolo="Ley de presión hidrostática"}
Consideremos un líquido incompresible de peso específico constante $\gamma$ en reposo en un recipiente bajo gravedad. El número $z$ denota la elevación por encima de un dato horizontal, medido verticalmente hacia arriba. En cada punto de este cuerpo de líquido,
$$
z + \frac{p}{\gamma} = \text{constante} ,
$$
y en un punto una profundidad $h$ por debajo de una superficie libre a presión cero, la presión es
$$
p = \gamma\,h .
$$
La **ley de presión hidrostática** reduce el cálculo de presión a una diferencia de elevación, dado que la constante puede evaluarse en cualquier punto donde se conoce la presión. En un tanque abierto que contiene agua a una profundidad de $3{,}00\,\mathrm{m}$, la presión inferior es $9{,}81 \cdot 3{,}00 = 29{,}4\,\mathrm{kPa}$ cualquiera que sea la forma del tanque.

:::dimostrazione
Con la gravedad como única fuerza corporal, la ecuación diferencial da $\dfrac{\partial p}{\partial x} = \dfrac{\partial p}{\partial y} = 0$. La presión depende, por tanto, solo de $z$ y satisface
$$
\frac{dp}{dz} = -\gamma .
$$
Dado que $\gamma$ es constante, la integración da $p = -\gamma\,z + C$ con la constante $C$, o
$$
z + \frac{p}{\gamma} = \frac{C}{\gamma} ,
$$
que tiene el mismo valor en todo el líquido. Ahora, dejemos que $z_0$ sea la elevación de la superficie libre, donde $p = 0$. La sustitución da $C = \gamma\,z_0$, y, por tanto, en un punto de elevación $z$,
$$
p = \gamma\,(z_0 - z) = \gamma\,h ,
$$
donde $h = z_0 - z$ es la profundidad por debajo de la superficie libre.
:::
::::

:::definizione{#carico-piezometrico titolo="Altura piezométrica"}
La suma
$$
h = z + \frac{p}{\gamma}
$$
es la **carga piezométrica** en el punto. El primer término es la elevación por encima del dato horizontal especificado en el problema. El segundo es la carga de presión, la altura de la columna de líquido que produce la presión $p$. Ambas son longitudes, y, por tanto, la carga piezométrica se mide en metros. Bajo la ley de presión hidrostática, la carga piezométrica es la misma en todo el cuerpo de líquido en reposo. Dada la altura y la altura de un punto, su presión sigue a la de $p = \gamma\,(h - z)$. En un líquido en movimiento, la carga piezométrica varía entre las secciones transversales. Su variación proporciona una medida de la pérdida de carga, como se discute en el capítulo sobre la ecuación de Bernoulli.
:::

:::osservazione{#trasmissione-della-pressione titolo="Transmisión de la presión"}
Si una presión $p_0$ actúa sobre la superficie libre de un líquido en reposo, la ley de presión hidrostática da $p = p_0 + \gamma\,h$ en cada punto en la profundidad $h$. Por tanto, un aumento en $p_0$ produce el mismo aumento de presión en todo el líquido. Este es **el principio de Pascal**, la base de la prensa hidráulica discutida en el capítulo de Física 1 sobre fluidos.
:::

:::attenzione
La carga piezométrica es constante en toda *una misma* masa líquida continua y homogénea. Si una válvula de compuerta cerrada separa dos depósitos conectados por una tubería, contienen cuerpos separados de líquido, y, por tanto, sus cargas piezométricas generalmente difieren. Si la superficie libre aguas arriba está en la elevación $120{,}00\,\mathrm{m}$ y la superficie libre aguas abajo está en $94{,}00\,\mathrm{m}$, sus cargas son $120{,}00\,\mathrm{m}$ y $94{,}00\,\mathrm{m}$. En la válvula de compuerta en la elevación $90{,}00\,\mathrm{m}$, la presión es por tanto, $9{,}81 \cdot 30 = 294\,\mathrm{kPa}$ en la cara aguas arriba y $9{,}81 \cdot 4 = 39{,}2\,\mathrm{kPa}$ en la cara aguas abajo.
:::

## Plano de carga hidrostática

:::definizione{#piano-dei-carichi-idrostatici titolo="Plano de carga hidrostática"}
Sea $h$ la carga piezométrica de un cuerpo de líquido en reposo. El plano horizontal de cota $z = h$ se llama **plano de carga hidrostática**. La presión manométrica es cero en este plano. La ley de presión hidrostática da la presión en un punto de elevación $z$ como
$$
p = \gamma\,(h - z) ,
$$
La presión de medición es por tanto positiva por debajo del plano de carga, cero sobre él y negativa por encima de él. Su magnitud es igual a $\gamma$ veces la distancia vertical del plano. El plano de la carga coincide con la superficie libre cuando esa superficie está expuesta a la atmósfera. En un depósito cerrado donde el gas por encima del líquido tiene presión manométrica $p_0$, el plano se encuentra $\dfrac{p_0}{\gamma}$ por encima de la superficie libre. Se encuentra debajo de la superficie cuando $p_0$ es negativo. Una única elevación describe así el campo de presión en todo el líquido. Esta es la razón por la que el plano de la carga se dibuja primero en problemas hidrostáticos.
:::

:::esempio{titolo="Tanque presurizado cerrado"}
Un tanque cerrado contiene agua a una profundidad de $3{,}20\,\mathrm{m}$, con aire a presión manométrica $p_0 = 25\,\mathrm{kPa}$ por encima de él. La carga de presión correspondiente a la presión de aire es
$$
\frac{p_0}{\gamma} = \frac{25}{9{,}81} = 2{,}55\,\mathrm{m} ,
$$
por lo que el plano de carga hidrostático se encuentra $2{,}55\,\mathrm{m}$ por encima de la superficie libre. La presión inferior es el producto de $\gamma$ y la distancia vertical desde la parte inferior a este plano:
$$
p = 9{,}81 \cdot (3{,}20 + 2{,}55) = 56{,}4\,\mathrm{kPa} .
$$
La adición de la presión de aire a la contribución de la columna de agua da el mismo resultado, $25 + 9{,}81 \cdot 3{,}20 = 56{,}4\,\mathrm{kPa}$.

::schema{acqua="0,0 5,0 5,3.2 0,3.2" solidi="-0.35,-0.35 5.35,-0.35 5.35,0 -0.35,0;-0.35,0 0,0 0,4 -0.35,4;5,0 5.35,0 5.35,4 5,4;-0.35,4 5.35,4 5.35,4.35 -0.35,4.35" pelo="0,5,3.2" pressioni="0 0,0 3.2,1.9,0.84,γ·(h−z)" tratteggi="-1.2,5.75 6.2,5.75" etichette="2.5,3.7,aire  p_0 = 25 kPa;4.4,6.05,plano de carga hidrostática" quote="5.35 3.2,5.35 5.75,2.55 m,0.75;0 3.2,0 0,3.20 m,-1.1" riferimento=0 titolo="En el depósito cerrado, el plano de carga hidrostático se encuentra $2{,}55\,\mathrm{m}$ por encima de la superficie libre, y la presión sobre la pared varía linealmente con la profundidad"}
:::

:::osservazione{#diagramma-delle-pressioni titolo="Diagrama de presión"}
La presión en una pared plana vertical varía linealmente con la elevación. Su diagrama es por tanto un trapezoide, o un triángulo cuando la pared se extiende hasta el plano de la carga. Dibujar los segmentos de línea perpendiculares a la pared con longitudes proporcionales a $p$. En el capítulo sobre fuerzas hidrostáticas, este diagrama da tanto la fuerza resultante en la pared como la ubicación del centro de presión.
:::

## Presiones absolutas y manométricas

:::definizione{#pressioni-assolute-e-relative titolo="Presión absoluta y presión manométrica"}
La presión medida respecto al vacío es la presión **absoluta**. La presión medida respecto a la presión atmosférica es la presión **manométrica**, de modo que
$$
p_{\mathrm{rel}} = p_{\mathrm{abs}} - p_{\mathrm{atm}} .
$$
A nivel del mar tomamos $p_{\mathrm{atm}} = 101{,}3\,\mathrm{kPa}$, equivalente a una columna de agua de $10{,}33\,\mathrm{m}$ o una columna de mercurio de alrededor de $760\,\mathrm{mm}$. Las presiones de medición se utilizan en hidráulica porque la presión atmosférica también actúa en el exterior de las paredes y los contenedores. Por tanto, su contribución se cancela en la fuerza resultante. La presión absoluta es necesaria donde importa la presión real, como en la comprobación de la cavitación o el cálculo de la elevación de succión de la bomba.
:::

:::osservazione{#limite-di-depressione titolo="Presión manométrica negativa"}
La presión manométrica negativa significa que la presión absoluta está por debajo de la presión atmosférica. Se produce por encima del plano hidrostático de la carga. El límite inferior de la presión absoluta de un líquido es su presión de vapor. Para el agua a los $20\,^\circ\mathrm{C}$ años esto es $p_v = 2{,}34\,\mathrm{kPa}$ absoluto. La presión mínima admisible es
$$
2{,}34 - 101{,}3 = -98{,}96\,\mathrm{kPa} ,
\qquad\text{es decir,}\qquad
-\frac{98{,}96}{9{,}81} = -10{,}09\,\mathrm{m}
$$
de la carga de agua. Por tanto, la succión puede levantar una columna de agua solo unos diez metros como máximo. Los tubos están diseñados para funcionar muy por debajo de este límite de succión. A medida que la presión se acerca a la presión de vapor, se forman burbujas de vapor y el flujo cavita, como se discute en los capítulos sobre la ecuación de Bernoulli y las largas tuberías.
:::

## Medición de presión

:::osservazione{#piezometro titolo="Piezómetro"}
Un piezómetro es un tubo de vidrio abierto a la atmósfera y conectado a la pared de un tanque o tubería. El líquido sube al plano hidrostático de la carga porque la presión manométrica en el menisco es cero. La lectura proporciona así directamente la carga piezométrica en el grifo de presión, y la presión sigue desde $p = \gamma\,(h - z)$. Los piezómetros son adecuados para presiones modestas, dado que una presión de solo $100\,\mathrm{kPa}$ ya requiere una columna de agua $10{,}2\,\mathrm{m}$ alta.
:::

:::osservazione{#manometro-semplice titolo="Manómetro de columna líquida simple"}
Para presiones más altas, un tubo en U se conecta al grifo y se llena con un líquido manómetro más denso, generalmente mercurio. El otro miembro está abierto a la atmósfera. Trazar un camino de un menisco al otro usando dos reglas. Dentro de un líquido dado en reposo, la presión aumenta en $\gamma\,\Delta z$ cuando desciende una distancia $\Delta z$ y disminuye en $\gamma\,\Delta z$ cuando asciende. La presión es continua a través de la interfaz porque los dos líquidos están en contacto. Deje que $A$ denoten el grifo, $z_1$ la elevación de la interfaz, y $z_2$ la elevación de la superficie libre de mercurio en la extremidad abierta. Esto da
$$
p_A + \gamma\,(z_A - z_1) = \gamma_{\mathrm{Hg}}\,(z_2 - z_1) .
$$
Dado que $\gamma_{\mathrm{Hg}}$ es $13{,}6$ veces $\gamma$, una diferencia de nivel de mercurio de $0{,}50\,\mathrm{m}$ corresponde a una columna de agua de $6{,}80\,\mathrm{m}$. Por tanto, el instrumento puede permanecer compacto.

::schema{nodi="A,0.6,0,-;B,5,0,-" condotte="A-B,0.5" acqua="1.4,0 1.6,0 1.6,3.4 1.4,3.4;4.4,0 4.6,0 4.6,-0.8 4.4,-0.8" poligoni="4.4,-0.8 4.4,-1.2 5.6,-1.2 5.6,0.5 5.4,0.5 5.4,-1.0 4.6,-1.0 4.6,-0.8" pelo="1.4,1.6,3.4;5.4,5.6,0.5" etichette="2.6,0.6,tubería;0.95,2.9,piezómetro;5.0,-1.75,mercurio" quote="1.5 0,1.5 3.4,3.40 m,-0.7;5.6 -0.8,5.6 0.5,z_2 − z_1,0.8" riferimento=0 titolo="Un piezómetro y un simple manómetro de mercurio conectados a la misma tubería"}
:::

::::teorema{#manometro-differenziale titolo="Manómetro diferencial"}
Sean $A$ y $B$ puntos en un líquido de peso específico $\gamma$, conectados a las dos extremidades de un tubo en U que contiene un líquido manómetro de peso específico $\delta$. Sea $z_1$ la elevación del menisco en el lado $A$ y $z_2$ la del lado $B$, y el conjunto $\Delta = z_2 - z_1$. La diferencia en la carga piezométrica entre los dos puntos es entonces
$$
h_A - h_B = \Delta\,(\delta - 1) .
$$
El resultado no depende de las elevaciones de $A$ y $B$. Por tanto, un manómetro diferencial mide las diferencias piezométricas de la carga incluso entre puntos a diferentes alturas y puede medir las pérdidas de carga entre dos secciones de tubería. Para el mercurio, $\delta = 13{,}6$, una diferencia de nivel de $1\,\mathrm{cm}$ corresponde a una diferencia de carga de $12{,}6\,\mathrm{cm}$. Si un tubo en U invertido por encima de los dos grifos contiene un líquido más ligero que el agua, $\delta < 1$ y la diferencia de carga tiene el signo opuesto a $\Delta$.

::schema{nodi="A,0,2.2,-;B,6,2.2,-" condotte="A-B,0.45" acqua="0.9,2.2 1.1,2.2 1.1,0.9 0.9,0.9;4.9,2.2 5.1,2.2 5.1,1.3 4.9,1.3" poligoni="0.9,0.9 0.9,0.4 5.1,0.4 5.1,1.3 4.9,1.3 4.9,0.6 1.1,0.6 1.1,0.9" tratteggi="1.1,0.9 2.7,0.9;4.9,1.3 2.3,1.3" punti="1,2.2,A;5,2.2,B" etichette="3.0,0.05,líquido manométrico δ;0.45,1.55,agua;5.55,1.55,agua" quote="2.5 0.9,2.5 1.3,Δ,0.4" riferimento=0 titolo="Manómetro diferencial que conecta los puntos $A$ y $B$. La diferencia $\Delta$ en los niveles de menisco da $h_A - h_B = \Delta\,(\delta - 1)$"}

:::dimostrazione
Trazar una trayectoria de $A$ a $B$, aplicando la ley de presión hidrostática a cada uno de los tres segmentos.

Para la columna de agua que desciende de $A$ al primer menisco, la ley de presión hidrostática da
$$
p_1 = p_A + \gamma\,(z_A - z_1) .
$$
En el manómetro líquido de peso específico $\delta\gamma$, pasar del primer menisco al segundo da lugar a
$$
p_2 = p_1 + \delta\gamma\,(z_1 - z_2) .
$$
Para la columna de agua que sube del segundo menisco a $B$, se obtiene
$$
p_B = p_2 + \gamma\,(z_2 - z_B) .
$$
Sustituir las dos primeras relaciones en la tercera y dividir por $\gamma$ da
$$
\frac{p_B}{\gamma} = \frac{p_A}{\gamma} + z_A - z_1 + \delta\,(z_1 - z_2) + z_2 - z_B ,
$$
Por consiguiente
$$
h_A - h_B = \left(z_A + \frac{p_A}{\gamma}\right) - \left(z_B + \frac{p_B}{\gamma}\right) = (z_2 - z_1)\,(\delta - 1) = \Delta\,(\delta - 1) .
$$
Las elevaciones $z_A$ y $z_B$ se cancelan, dejando solo la diferencia en las elevaciones del menisco.
:::
::::

:::osservazione{#manometro-metallico titolo="Manómetro de Bourdon"}
Un manómetro Bourdon mide la deformación de un tubo de metal enrollado de sección transversal elíptica. La presión interna tiende a enderezar el tubo. Su extremo libre mueve un puntero a lo largo de una escala graduada. El medidor se calibra en el laboratorio contra un manómetro de columna líquida. Lee la presión manométrica en su punto de instalación, y, por tanto, la lectura debe ajustarse al punto de interés añadiendo la corrección de elevación $\gamma\,\Delta z$.
:::

:::osservazione{#barometro titolo="Barómetro de Torricelli"}
Si un tubo cerrado en un extremo se llena con mercurio y se invierte en una cuenca, el mercurio cae hasta que alcanza el equilibrio. El espacio cerrado sobre el menisco contiene solo vapor de mercurio a una presión insignificante. La superficie libre en la cuenca está a presión atmosférica. La aplicación de la ley de presión hidrostática al mercurio da
$$
p_{\mathrm{atm}} = \gamma_{\mathrm{Hg}}\,h = 133{,}4 \cdot 0{,}760 = 101{,}4\,\mathrm{kPa} ,
$$
donde $h$ es la diferencia de elevación entre el menisco en el tubo y la superficie libre en la cuenca. Este instrumento es el origen de la práctica de expresar $p_{\mathrm{atm}}$ en milímetros de mercurio.
:::

## Capas de líquidos inmiscibles

:::osservazione{#fluidi-sovrapposti titolo="Capas de líquidos inmiscibles"}
Dos líquidos inmiscibles en reposo se asientan con el más denso de abajo. Su interfaz es horizontal porque es una superficie de presión constante, y tales superficies son horizontales en un líquido en reposo bajo gravedad. Aplicar la ley de presión hidrostática por separado a cada líquido utilizando su propio peso específico. Ambos cálculos dan la misma presión en la interfaz. Para una capa superior de espesor $s_1$ y peso específico $\gamma_1$ por encima de un líquido de peso específico $\gamma_2$, la presión a una profundidad $h_2$ por debajo de la interfaz es
$$
p = \gamma_1\,s_1 + \gamma_2\,h_2 .
$$
Cada líquido tiene su propio plano hidrostático de la carga. El plano para el líquido inferior se encuentra $\dfrac{\gamma_1 s_1}{\gamma_2}$ por encima de la interfaz, por debajo de la superficie libre si el líquido superior es más ligero. La cantidad $\dfrac{\gamma_1 s_1}{\gamma_2}$ es la *altura equivalente*, la profundidad del líquido inferior que produciría la misma presión que la capa superior.
:::

:::esempio{titolo="Aceite sobre el agua en un depósito abierto"}
Un depósito abierto contiene aceite de peso específico $0{,}82$ y espesor $1{,}80\,\mathrm{m}$ por encima de una capa de agua de profundidad $2{,}50\,\mathrm{m}$. La presión en la interfaz es
$$
p_i = 0{,}82 \cdot 9{,}81 \cdot 1{,}80 = 14{,}5\,\mathrm{kPa} ,
$$
y en el fondo está
$$
p_f = 14{,}5 + 9{,}81 \cdot 2{,}50 = 39{,}0\,\mathrm{kPa} .
$$
La capa de aceite es equivalente a $0{,}82 \cdot 1{,}80 = 1{,}476\,\mathrm{m}$ de agua. Por tanto, el plano de carga hidrostático para el agua se encuentra $2{,}50 + 1{,}476 = 3{,}976\,\mathrm{m}$ por encima del fondo, o $0{,}32\,\mathrm{m}$ por debajo de la superficie del aceite. El agua en un piezómetro conectado en la parte inferior se eleva a esta elevación.

::schema{acqua="0,0 4,0 4,2.5 0,2.5" poligoni="0,2.5 4,2.5 4,4.3 0,4.3" solidi="-0.35,-0.35 4.35,-0.35 4.35,0 -0.35,0;-0.35,0 0,0 0,4.6 -0.35,4.6;4,0 4.35,0 4.35,4.6 4,4.6" linee="0,2.5 4,2.5" pelo="0,4,4.3" tratteggi="-0.9,3.976 4.9,3.976" etichette="2.0,3.4,aceite δ = 0.82;2.0,1.25,agua;2.6,4.85,plano de carga hidrostática del agua" quote="0 4.3,0 2.5,1.80 m,-0.8;0 2.5,0 0,2.50 m,-0.8" riferimento=0 titolo="Aceite sobre agua. El plano de carga hidrostática del agua queda por debajo de la superficie libre del aceite"}
:::

## Líquidos en movimiento como sólidos rígidos

Un líquido puede estar en reposo con respecto a su recipiente incluso cuando el recipiente se está moviendo. Las fuerzas inerciales actúan entonces además de la gravedad, y la ecuación diferencial de la hidrostática se aplica sin modificación.

::::teorema{#traslazione-rigida titolo="Líquido en traslación como sólido rígido"}
Consideremos un contenedor que se traslada con aceleración horizontal constante $\vec{a} = (a,\,0,\,0)$ y que mantiene un líquido en reposo con respecto a él. Las superficies de presión constante son planos paralelos inclinados en un ángulo
$$
\tan\theta = \frac{a}{g}
$$
a la horizontal. El nivel es más bajo en la dirección de la aceleración, y la presión es
$$
p = p_0 - \rho\,a\,(x - x_0) - \gamma\,(z - z_0) ,
$$
donde $p_0$ es la presión en el punto $(x_0,\,z_0)$. La superficie libre es uno de estos planos. En un camión cisterna que acelera, cae hacia la parte delantera y se eleva hacia la parte trasera, con una diferencia de nivel igual a $\tan\theta$ veces la longitud del tanque.

::schema{acqua="0,0 4,0 4,0.8 0,1.6" solidi="-0.3,-0.3 4.3,-0.3 4.3,0 -0.3,0;-0.3,0 0,0 0,2 -0.3,2;4,0 4.3,0 4.3,2 4,2" linee="0,1.6 4,0.8" tratteggi="0,1.2 4,1.2" frecce="1.2,2.5,2.6,2.5,a" etichette="3.2,1.03,θ;1.6,1.65,superficie libre" quote="4 0.8,4 1.6,Δz,0.95" riferimento=0 titolo="Depósito en traslación como cuerpo rígido. La superficie libre es un plano de pendiente $\tan\theta = \dfrac{a}{g}$ y la línea discontinua indica el nivel en reposo"}

:::dimostrazione
Escribir las ecuaciones de equilibrio en el marco unido al contenedor, donde el líquido está en reposo y la fuerza inercial debe incluirse entre las fuerzas del cuerpo.

Para un observador que se mueve con el recipiente, el líquido está en reposo. La fuerza corporal por unidad de masa es la suma de las contribuciones gravitacionales e inerciales, es decir, $\vec{f} = (-a,\,0,\,-g)$. La ecuación hidrostática da
$$
\begin{cases}
\dfrac{\partial p}{\partial x} = -\rho\,a \\[6pt]
\dfrac{\partial p}{\partial z} = -\rho\,g
\end{cases}
$$
Los dos derivados son constantes, y, por tanto, la integración da
$$
p = p_0 - \rho\,a\,(x - x_0) - \rho\,g\,(z - z_0) .
$$
En una superficie de presión constante $dp = 0$, y, por tanto, $a\,dx + g\,dz = 0$, o
$$
\frac{dz}{dx} = -\frac{a}{g} .
$$
Esta relación es constante. Las superficies de presión constante son por tanto planos con una pendiente de magnitud $\dfrac{a}{g}$. El signo menos significa que la elevación disminuye a medida que aumenta $x$, es decir, en la dirección de la aceleración.
:::
::::

:::osservazione{#rotazione-rigida titolo="Líquido en rotación de cuerpo rígido"}
Considérese un recipiente cilíndrico vertical de radio $R$ que gira a velocidad angular constante $\omega$, con el líquido en rotación de cuerpo rígido. En el bastidor giratorio, la fuerza inercial por unidad de masa es $\omega^2 r$, dirigida hacia fuera. La ecuación hidrostática da entonces $\dfrac{\partial p}{\partial r} = \rho\,\omega^2 r$ y $\dfrac{\partial p}{\partial z} = -\gamma$, que se integran a
$$
p = p_0 + \rho\,\frac{\omega^2 r^2}{2} - \gamma\,(z - z_0) .
$$
Las superficies de presión constante son por tanto paraboloides de revolución,
$$
z = z_v + \frac{\omega^2 r^2}{2 g} ,
$$
donde $z_v$ es la elevación del vértice en el eje. La superficie libre es uno de tales paraboloides, y, por tanto, el nivel en el borde excede el del eje en $\dfrac{\omega^2 R^2}{2 g}$. El volumen de líquido no cambia, y el valor medio de $r^2$ sobre un disco de radio $R$ es
$$
\frac{1}{\pi R^2}\int_0^R r^2\,2\pi r\,dr = \frac{R^2}{2} ,
$$
Por tanto, la elevación media de la superficie libre es igual al nivel en reposo. El vértice cae $\dfrac{\omega^2 R^2}{4 g}$ veces por debajo del nivel en reposo, y el borde se eleva en la misma cantidad.

::schema{acqua="-1,0 1,0 1,0.8 0.8,0.62 0.6,0.48 0.4,0.38 0.2,0.32 0,0.3 -0.2,0.32 -0.4,0.38 -0.6,0.48 -0.8,0.62 -1,0.8" solidi="-1.12,-0.12 1.12,-0.12 1.12,0 -1.12,0;-1.12,0 -1,0 -1,1.05 -1.12,1.05;1,0 1.12,0 1.12,1.05 1,1.05" tratteggi="-1.3,0.55 1.3,0.55" frecce="0,1.75,0.55,1.75,ω" etichette="0,1.3,nivel del agua en reposo" quote="1.3 0.3,1.3 0.8,Δz,0.3" riferimento=0 titolo="En la rotación de cuerpo rígido, la superficie libre es un paraboloide. El borde se eleva en $\dfrac{\omega^2 R^2}{4g}$, y el vértice cae en la misma cantidad"}
:::
