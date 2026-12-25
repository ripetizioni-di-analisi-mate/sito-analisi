---
titolo: "Perfiles en régimen permanente y resaltos hidráulicos"
sommario: "Ecuación del flujo gradualmente variado, clasificación de perfiles en pendientes suaves y fuertes, secciones de control, resalto hidráulico con sus calados conjugados y su pérdida de energía, y cálculo por tramos de los perfiles de la lámina de agua."
---

## Flujo permanente gradualmente variado

En flujo uniforme, el calado del agua es la misma en cada sección del canal. Los canales reales tienen entradas y salidas, compuertas, alféizares y cambios de pendiente. Cerca de estas características, la profundidad varía de sección a sección.

:::richiamo{#richiamo-correnti titolo="Flujo uniforme, calado crítico y número de Froude"}
En un canal prismático de pendiente $i > 0$, el flujo uniforme tiene pendiente $J = i$ de energía y calado $h_0$, que se deduce de la ecuación de Gauckler-Strickler
$$
Q = k_s\,A\,R^{\frac{2}{3}}\,\sqrt{i} .
$$
En el calado crítico $h_c$, la derivada de la energía específica $E = h + \dfrac{Q^2}{2 g A^2}$ se anula y $Fr = 1$. Para una sección rectangular de anchura $b$,
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} .
$$
El flujo es *subcrítico* si $Fr < 1$, o equivalentemente $h > h_c$, y *supercrítico* si $Fr > 1$, o equivalentemente $h < h_c$. La pendiente crítica $i_c$ es la pendiente para la cual $h_0 = h_c$. Vea el capítulo sobre el flujo de canal abierto.
:::

:::definizione{#moto-gradualmente-vario titolo="Flujo permanente gradualmente variado"}
El flujo en un canal abierto es **permanente y gradualmente variado** cuando el caudal es constante en el tiempo y el calado varía tan lentamente a lo largo del canal que la distribución de presiones sigue siendo hidrostática en cada sección y la pérdida de carga por unidad de longitud puede calcularse con la ecuación de resistencia del flujo uniforme para el calado local:
$$
J = \frac{v^2}{k_s^2\,R^{\frac{4}{3}}} ,
\qquad
v = \frac{Q}{A} .
$$
Ambas suposiciones se mantienen mientras las líneas de corriente permanecen casi paralelas al lecho. A una distancia de unas pocas calados de agua, el cambio en $h$ debe ser pequeño en comparación con el $h$ en sí.

Estas suposiciones dan una ecuación diferencial para $h(x)$ que puede usarse para rastrear la superficie del agua. No se sostienen en un resalto hidráulico, donde el calado puede duplicarse en unos pocos metros. La ecuación de cantidad de movimiento integral se utiliza allí.

::schema{solidi="0,1.00 8,0.40 8,0.00 0,0.60" acqua="0,1.00 2,0.85 4,0.70 6,0.55 8,0.40 8,1.66 6,1.93 4,2.17 2,2.39 0,2.60" linee="0,2.60 2,2.39 4,2.17 6,1.93 8,1.66" energia="0,2.72 2,2.52 4,2.31 6,2.09 8,1.85" tratteggi="0,-0.60 8,-0.60" quote="4 -0.60,4 0.70,z,0.8;4 0.70,4 2.17,h,0.8" etichette="6.8,-0.15,i;0.8,2.88,J;2.0,-0.82,referencia" riferimento=0 titolo="Flujo gradualmente variado: el lecho desciende en la pendiente $i$ y la línea de energía en la pendiente $J$"}
:::

:::osservazione{#piezometrica-pelo-libero titolo="Coincidencia de la línea piezométrica con la superficie libre"}
La presión manométrica es cero en la superficie libre, y, por tanto, la carga piezométrica en un punto de superficie es $h_p = z + h$. Dado que la distribución de presión es hidrostática, cada punto en la sección tiene el mismo cabezal piezométrico. La superficie libre **es**, por tanto, la línea piezométrica. La línea de energía se encuentra una carga $\dfrac{v^2}{2g}$ de velocidad por encima de ella.
:::

## La ecuación del perfil

::::teorema{#equazione-del-profilo titolo="Ecuación del flujo gradualmente variado"}
Consideremos el flujo constante y gradualmente variado de caudal constante $Q$ en un canal prismático de la pendiente del fondo $i$, con el factor de corrección de energía cinética $\alpha = 1$. Sea $h(x)$ el calado del agua en la coordenada $x$, medida aguas abajo a lo largo del canal. Entonces
$$
\frac{dh}{dx} = \frac{i - J}{1 - Fr^2} ,
$$
donde $J$ es la pendiente de energía y $Fr$ es el número de Froude, ambos evaluados en el calado $h(x)$.

Esta ecuación determina la forma del perfil. El signo de la derivada indica si el calado del flujo aumenta o disminuye aguas abajo. Los dos valores $h_0$ y $h_c$, donde el numerador y el denominador se anulan respectivamente, separan los casos posibles.

:::dimostrazione
Diferenciar la carga total con respecto a $x$ e identificar el número de Froude en el término de velocidad.

La carga total en la coordenada $x$ es
$$
H = z + h + \frac{Q^2}{2 g A^2} ,
$$
donde $z$ es la elevación del lecho y $A = A(h)$ es el área de flujo. El lecho desciende en la pendiente $i$, y, por tanto, $\dfrac{dz}{dx} = -i$. La altura total disminuye en la dirección del flujo en la pendiente $J$, y, por tanto, $\dfrac{dH}{dx} = -J$. Diferenciación $H$ da
$$
-J = -i + \frac{dh}{dx} - \frac{Q^2}{g A^3}\,\frac{dA}{dh}\,\frac{dh}{dx} .
$$
La velocidad a la que el área aumenta con la profundidad es el ancho superior, y, por tanto, $\dfrac{dA}{dh} = B$. El número de Froude es $Fr = \dfrac{v}{\sqrt{g\,h_m}}$ con $h_m = \dfrac{A}{B}$. Se tiene
$$
Fr^2 = \frac{Q^2}{A^2}\,\frac{B}{g A} = \frac{Q^2 B}{g A^3} .
$$
La sustitución da $-J = -i + \left(1 - Fr^2\right)\dfrac{dh}{dx}$. En consecuencia, dado que $Fr \neq 1$,
$$
\frac{dh}{dx} = \frac{i - J}{1 - Fr^2} .
$$
:::
::::

:::osservazione{#lettura-equazione titolo="Signos del numerador y del denominador"}
El numerador y el denominador cambian de signo en $h_0$ y $h_c$, respectivamente.

- La pendiente de energía disminuye a medida que aumenta la profundidad debido a que el área de flujo y el radio hidráulico aumentan. Dado que $J = i$ cuando $h = h_0$, se sigue que $J < i$ para $h > h_0$ y $J > i$ para $h < h_0$. El numerador es por tanto positivo por encima del calado normal y negativo por debajo de ella.
- El número de Froude es igual a $1$ cuando $h = h_c$ y disminuye a medida que $h$ aumenta. El denominador es por tanto positivo para $h > h_c$ (flujo subcrítico) y negativo para $h < h_c$ (flujo supercrítico).

Los dos signos juntos determinan si el calado del flujo aumenta o disminuye aguas abajo. En un canal suave con $h_c < h < h_0$, el numerador es negativo y el denominador positivo, y, por tanto, $\dfrac{dh}{dx} < 0$ y el flujo se vuelve menos profundo aguas abajo.
:::

:::osservazione{#asintoti titolo="Comportamiento cerca de $h_0$ y $h_c$"}
Cuando $h \to h_0$, el numerador se aproxima a cero y el denominador permanece distinto de cero, y, por tanto, $\dfrac{dh}{dx} \to 0$. La superficie libre se vuelve paralela al lecho. El calado normal es una asíntota alcanzada solo a una distancia infinita.

Como $h \to h_c$, el denominador se aproxima a cero mientras que el numerador permanece distinto de cero, y, por tanto, $\left|\dfrac{dh}{dx}\right| \to \infty$. La superficie libre calculada se aproxima a una dirección perpendicular al lecho. La suposición de variación gradual se rompe. Por tanto, el calado casi crítica de la ecuación da solo la tendencia del flujo, mientras que la transición real se produce en una distancia corta.
:::

## Clasificación de los perfiles

:::definizione{#regioni titolo="Zonas 1, 2 y 3"}
Las líneas paralelas al lecho en las alturas $h_0$ y $h_c$ dividen el espacio por encima del lecho en tres zonas, numeradas de arriba a abajo:

- la **zona 1**: $h$ es mayor que $h_0$ y $h_c$;
- **Zona 2**: $h$ se encuentra entre $h_0$ y $h_c$;
- **zona 3**: $h$ es menor que $h_0$ y $h_c$.

La designación del perfil combina una letra que indica el tipo de pendiente con el número de la zona. Se usa $M$ para una pendiente suave ($i < i_c$ indica pendiente *suave*), $S$ para una pendiente fuerte ($i > i_c$ indica pendiente *fuerte*), $C$ para la pendiente crítica, $H$ para un canal horizontal y $A$ para una pendiente adversa. Un perfil se mantiene en su zona de inicio. Para dejarlo, el perfil tendría que cruzar $h_0$, donde la derivada se anula, o $h_c$, donde las suposiciones fallan.
:::

:::osservazione{#profili-debole titolo="Pendiente suave y perfiles M1, M2 y M3"}
En una pendiente suave $h_0 > h_c$ y el flujo uniforme es subcrítico.

- **M1** ($h > h_0$): tanto el numerador como el denominador son positivos, y, por tanto, $\dfrac{dh}{dx} > 0$. La profundidad aumenta aguas abajo. El perfil se aproxima $h_0$ aguas arriba y la superficie del agua se vuelve horizontal aguas abajo porque $J$ y $Fr$ tienden a cero a medida que aumenta $h$. Este es el perfil de remanso aguas arriba de un umbral, presa o contracción.
- **M2** ($h_c < h < h_0$): el numerador es negativo y el denominador positivo, y, por tanto, $\dfrac{dh}{dx} < 0$. La profundidad disminuye aguas abajo de $h_0$ a $h_c$. Este perfil de reducción se desarrolla aguas arriba de una caída del lecho o una transición a un alcance pronunciado.
- **M3** ($h < h_c$): numerador y denominador son ambos negativos, y, por tanto, $\dfrac{dh}{dx} > 0$. El calado aumenta aguas abajo desde un valor impuesto hacia $h_c$, y el perfil termina en un resalto hidráulico. Este perfil sigue comúnmente la salida debajo de una compuerta.

::schema{solidi="0,0.70 12,0.40 12,-0.02 0,0.28" tratteggi="0,2.15 12,1.85;0,1.40 12,1.10" linee="0.40,0.99 0.61,1.00 0.83,1.02 1.04,1.03 1.26,1.05 1.47,1.06 1.69,1.08 1.90,1.09 2.11,1.11 2.33,1.13 2.54,1.15 2.76,1.17 2.97,1.20 3.19,1.23 3.40,1.28;4.30,2.03 4.54,2.03 4.77,2.02 5.01,2.01 5.24,2.00 5.48,1.98 5.71,1.97 5.95,1.95 6.19,1.93 6.42,1.91 6.66,1.87 6.89,1.83 7.13,1.76 7.36,1.65 7.60,1.25;8.50,1.95 8.72,1.95 8.94,1.96 9.16,1.96 9.39,1.97 9.61,1.99 9.83,2.02 10.05,2.05 10.27,2.10 10.49,2.15 10.71,2.22 10.94,2.30 11.16,2.39 11.38,2.49 11.60,2.60" etichette="2.0,0.92,M3;5.4,1.80,M2;10.0,2.21,M1;12.6,1.85,h_0;12.6,1.10,h_c" riferimento=0 titolo="Las tres zonas de un canal de pendiente suave y el perfil en cada zona"}
:::

:::osservazione{#profili-forte titolo="Pendiente fuerte y perfiles S1, S2 y S3"}
En una pendiente pronunciada $h_0 < h_c$, el flujo uniforme es supercrítico. Las líneas de calado normal y de calado crítico intercambian posiciones, cambiando los signos en la ecuación del perfil.

- **S1** ($h > h_c$): tanto el numerador como el denominador son positivos, y, por tanto, $\dfrac{dh}{dx} > 0$. El perfil comienza aguas abajo de un resalto hidráulico y se eleva hasta que la superficie del agua se vuelve horizontal, por ejemplo, aguas arriba de una presa en un canal empinado.
- **S2** ($h_0 < h < h_c$): el numerador es positivo y el denominador negativo, y, por tanto, $\dfrac{dh}{dx} < 0$. La profundidad disminuye de $h_c$ a $h_0$. Este perfil se forma inmediatamente aguas abajo de una transición de un alcance suave a un alcance empinado.
- **S3** ($h < h_0$): el numerador y el denominador son ambos negativos, y, por tanto, $\dfrac{dh}{dx} > 0$. La profundidad aumenta desde un valor impuesto, tal como el establecido por una abertura de compuerta, hacia $h_0$.

::schema{solidi="0,0.95 12,0.05 12,-0.37 0,0.53" tratteggi="0,1.90 12,1.00;0,2.31 12,1.41" linee="0.40,1.21 0.61,1.29 0.83,1.36 1.04,1.42 1.26,1.48 1.47,1.53 1.69,1.57 1.90,1.60 2.11,1.63 2.33,1.64 2.54,1.65 2.76,1.65 2.97,1.65 3.19,1.64 3.40,1.63;4.30,1.97 4.54,1.78 4.77,1.71 5.01,1.66 5.24,1.61 5.48,1.58 5.71,1.55 5.95,1.52 6.19,1.49 6.42,1.46 6.66,1.44 6.89,1.41 7.13,1.39 7.36,1.37 7.60,1.35;8.50,1.71 8.72,1.98 8.94,2.14 9.16,2.27 9.39,2.39 9.61,2.50 9.83,2.61 10.05,2.72 10.27,2.83 10.49,2.93 10.71,3.03 10.94,3.13 11.16,3.23 11.38,3.33 11.60,3.42" etichette="2.0,1.38,S3;5.9,1.70,S2;10.3,2.86,S1;12.6,1.00,h_0;12.6,1.41,h_c" riferimento=0 titolo="Las tres zonas de un canal empinado y el perfil en cada zona"}
:::

:::osservazione{#profili-limite titolo="Pendiente nula, crítica y adversa"}
En estos casos limitantes, el calado normal no existe o coincide con el calado crítico. Por tanto, se pierde una de las dos líneas de referencia y solo quedan dos zonas.

- **Canal horizontal** ($i = 0$): el numerador es $-J < 0$ para cada calado. La zona 1 no existe porque $h_0$ puede considerarse infinita. El perfil **H2** se encuentra entre $h_c$ e infinito y disminuye en profundidad aguas abajo. El perfil **H3** se encuentra por debajo de $h_c$ y aumenta en profundidad aguas abajo.
- **Canal de pendiente crítica** ($i = i_c$, es decir, $h_0 = h_c$): las dos líneas de referencia coinciden. Los perfiles restantes son **C1** arriba y **C3** abajo. Ambas superficies libres son casi horizontales porque el numerador y el denominador se anulan juntos en el calado crítico.
- **Canal de pendiente adversa** ($i < 0$): el numerador es $i - J < 0$ en cada calado y no hay calado normal. Los perfiles restantes son **A2** y **A3**, con formas análogas a H2 y H3.

Una vez que se conocen $h_0$ y $h_c$, los signos del numerador y denominador identifican cada perfil.
:::

:::attenzione
Un perfil gradualmente variado *no* cruza el calado crítico. En una pendiente suave con $h_0 = 1{,}26\,\mathrm{m}$ y $h_c = 0{,}61\,\mathrm{m}$, el flujo de profundidad $0{,}25\,\mathrm{m}$ aguas abajo de una compuerta sigue un perfil M3 y se profundiza aguas abajo. Después de aproximarse $h_c$, no continúa como un perfil M2, dado que un perfil M2 se vuelve menos profundo aguas abajo. La transición de flujo supercrítico a subcrítico tiene lugar a través de un resalto hidráulico, un flujo rápidamente variado.
:::

## Secciones de control y sentido de cálculo del perfil

:::definizione{#sezione-di-controllo titolo="Sección de control"}
Una **sección de control** es una sección donde una estructura o la geometría del canal fija el calado del agua independientemente de lo que sucede en las secciones vecinas. Los ejemplos incluyen

- la sección aguas abajo de una compuerta, donde la apertura de la compuerta y el coeficiente de contracción establecen la profundidad;
- la salida en una caída de lecho o al comienzo de un alcance pronunciado, donde se establece $h = h_c$;
- la sección inmediatamente aguas arriba de un umbral o vertedero, donde la curva de calificación de la estructura se relaciona con la profundidad de caudal;
- la sección donde el canal entra en un depósito o un canal aguas abajo, donde el nivel de agua de recepción establece el calado.

Una sección de control suministra la condición inicial para la ecuación diferencial y sirve como punto de partida para calcular el perfil.
:::

:::osservazione{#direzione-tracciamento titolo="Cálculo hacia aguas arriba en régimen subcrítico y hacia aguas abajo en régimen supercrítico"}
Pequeñas perturbaciones viajan a la velocidad $\sqrt{g\,h_m}$ con relación al agua. En el flujo subcrítico $v < \sqrt{g\,h_m}$, y, por tanto, una perturbación puede desplazarse aguas arriba, y las condiciones aguas abajo determinan el calado en las secciones aguas arriba. Por tanto, un perfil subcrítico se calcula **desde aguas abajo hacia aguas arriba**, a partir de la sección de control de aguas abajo. En el flujo supercrítico $v > \sqrt{g\,h_m}$, y, por tanto, ninguna perturbación puede desplazarse aguas arriba y el calado en una sección depende solo de las condiciones aguas arriba. Por tanto, un perfil supercrítico se calcula **desde aguas arriba hacia aguas abajo**, a partir de la sección de control de aguas arriba.

Esto proporciona un procedimiento para canales largos. Calcular $h_0$ y $h_c$ en cada alcance, identificar los controles, determinar si cada alcance tiene flujo subcrítico o supercrítico, y trazar cada perfil en la dirección correspondiente hasta que se encuentre con otro perfil o un resalto.
:::

:::esempio{titolo="Cambio de una pendiente suave a una pendiente pronunciada"}
Un canal rectangular de anchura $4\,\mathrm{m}$ lleva $Q = 6\,\mathrm{m^3/s}$ con $k_s = 50\,\mathrm{m^{1/3}/s}$. El alcance aguas arriba tiene $i_1 = 0{,}0008$ y el alcance aguas abajo $i_2 = 0{,}020$. El resultado es $h_c = 0{,}612\,\mathrm{m}$ y $i_c = 0{,}00660$, por tanto, $h_{01} = 1{,}26\,\mathrm{m}$ con $i_1 < i_c$ y $h_{02} = 0{,}426\,\mathrm{m}$ con $i_2 > i_c$.

El flujo cambia de subcrítico a supercrítico, y, por tanto, $h = h_c$ ocurre en la ruptura de pendiente, que es la sección de control. El flujo ascendente es subcrítico y su perfil se calcula aguas arriba del control. Comenzando en $h_c$ da un perfil M2 que tiende a $h_{01}$. El flujo aguas abajo es supercrítico y su perfil se calcula aguas abajo del control. Comenzando en $h_c$ da un perfil S2 que tiende a $h_{02}$.

::schema{solidi="0,1.60 6,1.30 12,0.40 12,0.00 0,1.20" tratteggi="0,2.06 6,1.76;6,1.76 12,0.86;0,2.55 6,2.25;6,1.62 12,0.72" linee="0.00,2.55 0.50,2.52 1.00,2.49 1.50,2.47 2.00,2.44 2.50,2.41 3.00,2.38 3.50,2.34 4.00,2.30 4.50,2.25 5.00,2.19 5.50,2.10 6.00,1.77;6.00,1.76 6.50,1.61 7.00,1.52 7.50,1.43 8.00,1.35 8.50,1.27 9.00,1.19 9.50,1.11 10.00,1.03 10.50,0.95 11.00,0.88 11.50,0.80 12.00,0.73" etichette="3.5,2.17,M2;7.3,1.63,S2;13.0,1.12,h_c;13.0,0.42,h_0;2.0,2.72,i_1 < i_c;10.6,1.98,i_2 > i_c" riferimento=0 titolo="Transición de una pendiente suave a una pendiente pronunciada: la sección de control está en la ruptura de la pendiente, con $h = h_c$"}
:::

## El resalto hidráulico

:::definizione{#risalto titolo="Resalto hidráulico"}
Un **resalto hidráulico** es una transición abrupta de flujo supercrítico a subcrítico a través de un alcance de unos pocos metros de largo, con turbulencia intensa, una superficie ondulada y arrastre de aire. La profundidad aumenta de $h_1 < h_c$ a $h_2 > h_c$. Los dos calados se llaman **calados conjugados**.

En un resalto, las líneas de corriente no son paralelas y la disipación de energía se concentra, y, por tanto, no se aplica la ecuación de flujo gradualmente variada. El balance de energía contiene la pérdida desconocida $\Delta E$. El balance de cantidad de movimiento no contiene esta pérdida porque las fuerzas sobre el volumen de control son las fuerzas de presión sobre las secciones finales, el peso y la reacción de la pared. El resalto se analiza por tanto con la ecuación de cantidad de movimiento integral.

::schema{solidi="0,0 12,0 12,-0.45 0,-0.45" acqua="0,0 12,0 12,1.60 10.2,1.60 9.0,1.55 7.8,1.42 6.6,1.20 5.4,0.92 4.2,0.63 3,0.40 0,0.40" linee="0,0.40 3,0.40 4.2,0.63 5.4,0.92 6.6,1.20 7.8,1.42 9.0,1.55 10.2,1.60 12,1.60" energia="0,2.39 3,2.39;10.2,1.72 12,1.72" tratteggi="3,1.72 10.2,1.72" quote="2.2 0,2.2 0.40,h_1,0.55;11.2 0,11.2 1.60,h_2,-0.6;5 1.72,5 2.39,ΔE,0.6" etichette="1.1,0.72,flujo supercrítico;7.8,0.70,flujo subcrítico" riferimento=0 titolo="Resalto hidráulico. La carga total disminuye en $\Delta E$ entre las dos secciones extremas"}
:::

:::richiamo{#richiamo-equazione-globale titolo="Ecuación integral de la cantidad de movimiento en régimen permanente"}
Para un volumen de control que transporta un caudal $Q$ estable con una entrada y una salida, cada una en una región de flujo unidimensional,
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
donde $\vec{\Pi}_i = p_i A_i \hat{n}_i$ son las fuerzas de presión sobre las secciones dirigidas al volumen de control, $\vec{G}$ es el peso del fluido en el volumen, y $\vec{R}$ es la fuerza ejercida por las paredes sobre el fluido. Vea el capítulo sobre la ecuación de cantidad de movimiento integral.
:::

:::definizione{#spinta-totale titolo="Suma de la fuerza hidrostática y el flujo de cantidad de movimiento"}
La **función de cantidad de movimiento en unidades de fuerza** en una sección de profundidad $h$ es la suma de la fuerza hidrostática en esa sección y el flujo de cantidad de movimiento a través de ella. Para un canal rectangular de anchura $b$,
$$
S(h) = \frac{\gamma\,b\,h^2}{2} + \rho\,Q\,v = \frac{\gamma\,b\,h^2}{2} + \frac{\rho\,Q^2}{b\,h} .
$$
El primer término aumenta como $h^2$ y el segundo disminuye como $\dfrac{1}{h}$, y, por tanto, $S(h)$ tiene un mínimo. Al establecer su derivada igual a cero da
$$
\gamma\,b\,h - \frac{\rho\,Q^2}{b\,h^2} = 0
\quad\Longrightarrow\quad
h^3 = \frac{Q^2}{g\,b^2} ,
$$
El mínimo se encuentra en $h = h_c$. Para cada valor de $S$ por encima del mínimo, dos profundidades dan el mismo valor. Uno está por debajo y uno por encima de $h_c$. Estos son los calados conjugados.

::grafico{f="19.62*x^2+25/x" xmin=0.15 xmax=2.2 ymin=0 ymax=130 punti="0.4,65.6,pieno;1.596,65.6,pieno;0.86,43.6,vuoto" segmenti="0.4,0,0.4,65.6;1.596,0,1.596,65.6;0.86,0,0.86,43.6" nomi="h,S" etichette="0.45,78,h₁;1.66,78,h₂;1.0,34,hc" titolo="Función de cantidad de movimiento $S(h)$ en $\mathrm{kN}$ para $Q = 10\,\mathrm{m^3/s}$ y $b = 4\,\mathrm{m}$. Los dos calados conjugados dan la misma fuerza y el mínimo se alcanza en $h_c$"}
:::

::::teorema{#altezze-coniugate titolo="Calados conjugados de un resalto hidráulico"}
Consideremos un resalto hidráulico en un canal rectangular de anchura $b$ con un lecho horizontal y un caudal $Q$. Asumir distribuciones de presión hidrostática en ambas secciones extremas y resistencia de lecho insignificante a lo largo de la longitud del resalto. Sean $h_1$ y $h_2$ los calados aguas arriba y aguas abajo y $Fr_1 = \dfrac{v_1}{\sqrt{g\,h_1}}$ el número de Froude del flujo supercrítico. Entonces
$$
\frac{h_2}{h_1} = \frac{1}{2}\left(\sqrt{1 + 8\,Fr_1^2} - 1\right) .
$$

Esta relación determina los calados sucesivos a partir de las condiciones aguas arriba y, por tanto, puede predecir el nivel del agua aguas abajo de una compuerta o en la punta de un aliviadero. Escrito en términos de condiciones aguas abajo, la misma relación da $h_1$ en términos de $h_2$ y $Fr_2$.

:::dimostrazione
Aplicar la ecuación de cantidad de movimiento integral al volumen de agua entre las secciones finales. La disipación de energía desconocida no entra en este equilibrio de fuerza.

Tomar el alcance desde la sección $1$ a la sección $2$ como el volumen de control y proyecte la ecuación de cantidad de movimiento sobre el eje $x$ horizontal aguas abajo. El peso actúa verticalmente, y, por tanto, su componente a lo largo $x$ es cero. El lecho es horizontal y su resistencia se descuida, y, por tanto, $R_x$ también se anula. Las dos fuerzas de presión de la sección final apuntan hacia el volumen, dando
$$
\Pi_{1x} = +\frac{\gamma\,b\,h_1^2}{2} ,
\qquad
\Pi_{2x} = -\frac{\gamma\,b\,h_2^2}{2} ,
$$
porque la fuerza hidrostática sobre una sección rectangular vertical es $\gamma\,h_G\,A = \gamma\,\dfrac{h}{2}\,b\,h$. La ecuación de cantidad de movimiento proyectada en $x$ se convierte en
$$
\rho\,Q\,(v_2 - v_1) = \frac{\gamma\,b\,h_1^2}{2} - \frac{\gamma\,b\,h_2^2}{2} ,
$$
o $S(h_1) = S(h_2)$. La función de cantidad de movimiento se conserva por tanto a través del resalto.

Dividir por $b$ e introduzca el caudal por unidad de anchura $q = \dfrac{Q}{b}$, con $v = \dfrac{q}{h}$:
$$
\frac{\gamma}{2}\left(h_1^2 - h_2^2\right) = \rho\,q^2\left(\frac{1}{h_2} - \frac{1}{h_1}\right)
= \rho\,q^2\,\frac{h_1 - h_2}{h_1 h_2} .
$$
Las profundidades difieren, y, por tanto, la división por $h_1 - h_2$ es permisible. Con $\rho = \dfrac{\gamma}{g}$, esto da
$$
\frac{h_1 + h_2}{2} = \frac{q^2}{g\,h_1 h_2}
\quad\Longrightarrow\quad
h_1 h_2 (h_1 + h_2) = \frac{2 q^2}{g} .
$$
Dado que $Fr_1^2 = \dfrac{q^2}{g\,h_1^3}$, el resultado es $\dfrac{2q^2}{g} = 2\,h_1^3\,Fr_1^2$, y la división por $h_1$ da
$$
h_2^2 + h_1 h_2 - 2\,h_1^2\,Fr_1^2 = 0 .
$$
Este cuadrático en $h_2$ tiene solo una raíz positiva,
$$
h_2 = \frac{-h_1 + \sqrt{h_1^2 + 8\,h_1^2\,Fr_1^2}}{2}
= \frac{h_1}{2}\left(\sqrt{1 + 8\,Fr_1^2} - 1\right) .
$$
:::
::::

:::esempio{titolo="Calados conjugados y función de cantidad de movimiento"}
Un canal rectangular de anchura $b = 4\,\mathrm{m}$ lleva $Q = 10\,\mathrm{m^3/s}$. Justo aguas abajo de una compuerta, la profundidad es $h_1 = 0{,}40\,\mathrm{m}$. Así pues
$$
v_1 = \frac{10}{4 \cdot 0{,}40} = 6{,}25\,\mathrm{m/s} ,
\qquad
Fr_1 = \frac{6{,}25}{\sqrt{9{,}81 \cdot 0{,}40}} = 3{,}16 ,
$$
El flujo es supercrítico y
$$
h_2 = \frac{0{,}40}{2}\left(\sqrt{1 + 8 \cdot 3{,}16^2} - 1\right) = 1{,}60\,\mathrm{m} .
$$
Comprobar la función de cantidad de movimiento en las dos secciones: $S(h_1) = \dfrac{9{,}81 \cdot 4 \cdot 0{,}40^2}{2} + \dfrac{1000 \cdot 10^2}{4 \cdot 0{,}40 \cdot 1000} = 3{,}14 + 62{,}5 = 65{,}6\,\mathrm{kN}$ y $S(h_2) = 50{,}2 + 15{,}6 = 65{,}8\,\mathrm{kN}$, igual dentro del redondeo.
:::

::::teorema{#perdita-nel-risalto titolo="Pérdida de energía en un resalto hidráulico"}
Bajo los mismos supuestos utilizados para la relación sequent-calado, la pérdida total de carga a través del resalto es
$$
\Delta E = E_1 - E_2 = \frac{(h_2 - h_1)^3}{4\,h_1 h_2} .
$$

La pérdida depende del cubo del aumento de calado, y, por tanto, un resalto con una gran diferencia entre los calados subsiguientes disipa una gran cantidad de energía. Esta es la razón por la cual los resaltos hidráulicos se utilizan en los dedos de los pies de los aliviaderos de presas. La potencia disipada es $P = \gamma\,Q\,\Delta E$.

:::dimostrazione
Calcular la diferencia en energías específicas y utilizar la relación ya derivada entre los calados posteriores.

El lecho es horizontal, y, por tanto, la diferencia en las cargas totales es igual a la diferencia en energías específicas:
$$
\Delta E = \left(h_1 + \frac{q^2}{2 g h_1^2}\right) - \left(h_2 + \frac{q^2}{2 g h_2^2}\right)
= (h_1 - h_2) + \frac{q^2}{2g}\,\frac{h_2^2 - h_1^2}{h_1^2 h_2^2} .
$$
La derivación de la relación calado-secuencia da $\dfrac{q^2}{g} = \dfrac{h_1 h_2 (h_1 + h_2)}{2}$, por tanto, $\dfrac{q^2}{2g} = \dfrac{h_1 h_2 (h_1 + h_2)}{4}$. Sustitución y cancelación de $h_1 h_2$
$$
\Delta E = (h_1 - h_2) + \frac{(h_1 + h_2)(h_2 - h_1)(h_2 + h_1)}{4\,h_1 h_2}
= (h_2 - h_1)\left[\frac{(h_1 + h_2)^2}{4 h_1 h_2} - 1\right] .
$$
Dado que $(h_1 + h_2)^2 - 4 h_1 h_2 = (h_2 - h_1)^2$, se deduce que
$$
\Delta E = \frac{(h_2 - h_1)^3}{4\,h_1 h_2} .
$$
Ambas profundidades son positivas y $h_2 > h_1$, y, por tanto, $\Delta E > 0$ y la carga total disminuye aguas abajo.
:::
::::

:::osservazione{#lunghezza-del-risalto titolo="Longitud de un resalto hidráulico"}
Las ecuaciones de equilibrio no determinan la longitud del resalto porque depende de la estructura turbulenta. Se utilizan fórmulas basadas en mediciones de laboratorio en canales rectangulares, incluyendo la expresión de Smetana,
$$
L \simeq 6\,(h_2 - h_1) ,
$$
que da valores fiables para $2 < Fr_1 < 10$. Las mediciones de la Oficina de Reclamación de los Estados Unidos dan $L$ entre $4{,}5\,h_2$ y $6\,h_2$ para un resalto estable. En el ejemplo anterior, la longitud de resalto es $L \simeq 6\,(1{,}60 - 0{,}40) = 7{,}2\,\mathrm{m}$.
:::

:::osservazione{#tipi-di-risalto titolo="Tipo de resalto en función de $Fr_1$"}
Las pruebas de laboratorio muestran que la apariencia del resalto y la fracción de energía que disipa depende del número de Froude aguas arriba. La clasificación habitual es

- $1 < Fr_1 < 1{,}7$: resalto unular, con una sucesión de ondas superficiales y muy poca disipación de energía;
- $1{,}7 < Fr_1 < 2{,}5$: resalto débil, con una superficie ligeramente perturbada;
- $2{,}5 < Fr_1 < 4{,}5$: resalto oscilante, con un desplazamiento de chorro entre el lecho y la superficie y generando ondas que viajan aguas abajo;
- $4{,}5 < Fr_1 < 9$: resalto estable, con una posición relativamente insensible a las condiciones aguas abajo y disipación de $45\%$ a $70\%$ de la energía aguas arriba;
- $Fr_1 > 9$: fuerte resalto, con intensa turbulencia, alta disipación de energía y una superficie irregular aguas abajo.

Las cuencas de quietud están dimensionadas para operar en el rango de resalto estable.
:::

## Ubicación del resalto hidráulico

:::osservazione{#posizione-del-risalto titolo="Lugar de formación del resalto"}
El resalto se forma donde los calados supercríticos y subcríticas son calados secuenciales. Para una compuerta en un canal suave, se debe $h_1$ ser el calado en la salida de la compuerta y $h_0$ el calado aguas abajo. Comparar el calado que corresponde a $h_1$ con $h_0$.

- Si el calado secuencial correspondiente a $h_1$ es igual a $h_0$, el resalto comienza inmediatamente aguas abajo de la compuerta.
- Si el calado secuencial correspondiente a $h_1$ excede de $h_0$, el agua de cola es demasiado superficial para mantener el resalto en la compuerta. El flujo supercrítico continúa a lo largo de un perfil M3, aumentando en calado aguas abajo. El resalto se forma cuando el calado M3 está conjugada con $h_0$. Se trata de un **resalto alejado de la compuerta**. Su distancia desde la compuerta se puede calcular por el método de paso directo.
- Si el calado secuencial correspondiente a $h_1$ es menor que $h_0$, el agua de cola es demasiado profunda. El resalto se fuerza hacia atrás contra la compuerta, sumergiéndola parcialmente. Este es un **resalto sumergido**, y la fórmula de resalto libre de calado secuencial ya no se aplica en esta forma.

::schema{solidi="0,0 18,0 18,-0.5 0,-0.5;5.95,0.30 6.15,0.30 6.15,2.90 5.95,2.90" acqua="0,0 5.95,0 5.95,2.50 0,2.50;6.15,0 18,0 18,1.45 16.2,1.45 14.5,1.40 12.8,1.25 11.1,1.00 9.4,0.32 6.15,0.30" linee="0,2.50 5.95,2.50;6.15,0.30 9.4,0.32 11.1,1.00 12.8,1.25 14.5,1.40 16.2,1.45 18,1.45" tratteggi="6.15,1.45 18,1.45;6.15,0.74 18,0.74" etichette="7.9,0.54,M3;12.5,1.78,resalto hidráulico;18.8,1.45,h_0;18.8,0.74,h_c;2.8,1.30,compuerta" riferimento=0 titolo="Resalto desplazado aguas abajo. El perfil M3 une la compuerta con la sección en la que el calado es conjugado de $h_0$"}
:::

:::esempio{titolo="Resalto hidráulico aguas abajo de una compuerta"}
Un canal rectangular de anchura $b = 4\,\mathrm{m}$, con $k_s = 55\,\mathrm{m^{1/3}/s}$ y $i = 0{,}0008$, lleva $Q = 8\,\mathrm{m^3/s}$. Las profundidades de referencia son $h_0 = 1{,}45\,\mathrm{m}$ y $h_c = 0{,}742\,\mathrm{m}$, y, por tanto, la pendiente es suave. En la salida de la compuerta la profundidad es $h_1 = 0{,}30\,\mathrm{m}$, con $v_1 = 6{,}67\,\mathrm{m/s}$ y $Fr_1 = 3{,}89$. Su calado es $1{,}51\,\mathrm{m}$.

El calado secuencial excede de $h_0 = 1{,}45\,\mathrm{m}$, y, por tanto, el resalto se barre aguas abajo. En el resalto, el perfil M3 debe alcanzar el calado secuencial aguas arriba correspondiente a $h_0$, es decir, $0{,}320\,\mathrm{m}$. El perfil M3 requiere una longitud de $3{,}2\,\mathrm{m}$ para aumentar de $0{,}300\,\mathrm{m}$ a $0{,}320\,\mathrm{m}$.
:::

:::osservazione{#vasche-di-dissipazione titolo="Cuencos amortiguadores"}
El flujo en la punta de un vertedero es supercrítico. Debe ser devuelto al flujo subcrítico antes de alcanzar el canal natural para evitar la erosión del lecho. Un **cuenco de disipación** es un tramo de canal revestido cuyo fondo está por debajo del lecho de aguas abajo y cuya longitud es suficiente para contener el resalto. Bajar el suelo de la cuenca aumenta el calado del agua de cola disponible y mantiene el resalto en la cuenca incluso cuando el nivel del canal aguas abajo proporciona menos de $h_2$. La longitud de la cuenca se establece en $L$ más un margen, y un umbral extremo estabiliza la ubicación del resalto. El diseño de la cuenca completa está cubierto en cursos de estructuras hidráulicas.

::schema{solidi="0,0.60 4,0.60 4,0 13,0 13,0.60 17,0.60 17,-0.60 0,-0.60" acqua="0,0.60 4,0.60 4,0 13,0 13,0.60 17,0.60 17,2.00 13,2.00 11.4,1.95 9.8,1.80 8.2,1.50 6.6,1.10 5.0,0.90 4,0.90 0,0.90" linee="0,0.90 5.0,0.90 6.6,1.10 8.2,1.50 9.8,1.80 11.4,1.95 13,2.00 17,2.00" etichette="2.2,1.20,flujo supercrítico;9.0,2.22,resalto hidráulico;15.0,1.25,canal aguas abajo;13.45,0.28,d" riferimento=0 titolo="Cuenco amortiguador. Al rebajar el fondo en $d$ aumenta el calado disponible y se mantiene el resalto en el cuenco"}
:::

## Cálculo de perfiles por tramos

:::definizione{#metodo-passo-a-passo titolo="Método de paso directo"}
El **método de paso directo** calcula la distancia entre dos secciones a partir de sus profundidades especificadas. Escribir la ecuación de perfil en la forma que relaciona la energía específica con la pendiente,
$$
\frac{dE}{dx} = i - J ,
\qquad
E = h + \frac{Q^2}{2 g A^2} ,
$$
que sigue de la carga total $H = z + E$ con $\dfrac{dz}{dx} = -i$ y $\dfrac{dH}{dx} = -J$. Entre las secciones cercanas de las profundidades $h_j$ y $h_{j+1}$, sustituir la pendiente de energía por su medio para obtener
$$
\Delta x = \frac{E_{j+1} - E_j}{i - \bar{J}} ,
\qquad
\bar{J} = \frac{J_j + J_{j+1}}{2} .
$$
Comenzando en la sección de control, elija una secuencia de profundidades desde la profundidad inicial hasta la profundidad objetivo y sume los $\Delta x$ valores para los pasos individuales. El error disminuye con el tamaño del paso y, por tanto, verifica el resultado repitiendo el cálculo con pasos la mitad de grandes.
:::

:::esempio{titolo="Dos pasos a lo largo de un perfil M3"}
Para el canal en el ejemplo anterior ($b = 4\,\mathrm{m}$, $Q = 8\,\mathrm{m^3/s}$, $k_s = 55\,\mathrm{m^{1/3}/s}$, $i = 0{,}0008$), calcular la distancia desde la sección donde $h = 0{,}300\,\mathrm{m}$ a la sección donde $h = 0{,}310\,\mathrm{m}$, con un paso intermedio en $0{,}305\,\mathrm{m}$.

| $h$ ($\mathrm{m}$) | $v$ ($\mathrm{m/s}$) | $R$ ($\mathrm{m}$) | $E$ ($\mathrm{m}$) | $J$ | $\bar{J}$ | $\Delta x$ ($\mathrm{m}$) |
|---|---|---|---|---|---|---|
| 0,300 | 6,667 | 0,2609 | 2,5653 | 0,08814 |  |  |
| 0,305 | 6,557 | 0,2646 | 2,4966 | 0,08366 | 0,08590 | 0,807 |
| 0,310 | 6,452 | 0,2684 | 2,4315 | 0,07948 | 0,08157 | 0,806 |

La distancia total es $0{,}807 + 0{,}806 = 1{,}61\,\mathrm{m}$. El calado aumenta aguas abajo, como se espera para un perfil M3, mientras que la energía específica disminuye porque la pendiente de fricción es mucho mayor que la pendiente del fondo.
:::
