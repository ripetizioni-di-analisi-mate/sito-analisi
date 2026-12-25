---
titolo: "Flujo en lámina libre, régimen uniforme y energía específica"
sommario: "Geometría de la sección transversal de un canal, flujo uniforme según las fórmulas de Chézy y de Gauckler–Strickler, curvas de gasto, sección hidráulicamente óptima, energía específica y calado crítico, regímenes subcrítico y supercrítico, pendiente crítica y celeridad de las pequeñas perturbaciones superficiales."
---

## Canales y flujo en lámina libre

En un tubo presurizado la pared fija la sección transversal ocupada por el fluido. En un canal la superficie superior del flujo es libre de moverse. La sección transversal humedecida depende por tanto del calado del agua, que es en sí misma desconocida.

:::definizione{#corrente-a-pelo-libero titolo="Flujo en lámina libre"}
El **flujo de canal abierto** es un flujo unidimensional con una superficie superior, la *superficie libre*, en contacto con la atmósfera. La presión manométrica en esta superficie es cero. Si la presión varía hidrostáticamente a través de la sección, cada punto en la sección tiene el mismo cabezal piezométrico,
$$
h_{\text{piez}} = z_f + h ,
$$
donde $z_f$ es la elevación del lecho y $h$ es el calado vertical del agua. La superficie libre coincide por tanto con la *línea piezométrica*, y la línea de energía se encuentra un cabezal $\dfrac{v^2}{2g}$ de velocidad por encima de ella.

Esta propiedad explica el uso del calado del agua en el análisis de canales. Para un caudal dado, el conocimiento $h$ en una sección determina la presión a través de esa sección.
:::

:::definizione{#elementi-geometrici titolo="Propiedades geométricas de una sección de canal"}
Dada la forma de la sección transversal de un canal y el calado del agua $h$, definir

- el **área de flujo** $A(h)$, el área de sección transversal ocupada por el agua;
- el **perímetro mojado** $C(h)$, longitud de la línea de contacto entre el agua y las paredes del canal en la sección, *sin incluir* la superficie libre,
- el **radio hidráulico** $R = \dfrac{A}{C}$;
- la **anchura superior** $B(h)$;
- la **profundidad hidráulica** $h_m = \dfrac{A}{B}$.

Por continuidad, la velocidad media es $v = \dfrac{Q}{A}$. El radio hidráulico aparece en las ecuaciones de resistencia porque expresa el área de flujo por unidad de perímetro mojado. El calado hidráulico aparece en el número de Froude. Para una sección rectangular de anchura $b$, se deduce que $A = b h$, $C = b + 2h$, $B = b$ y $h_m = h$, y, por tanto, el calado hidráulico es igual al calado del agua.

::schema{nodi="S,-2.1,1.4;T,5.1,1.4" nomi=0 acqua="0,0 3,0 5.1,1.4 -2.1,1.4" solidi="-4.5,1.9 -2.85,1.9 0,0 3,0 5.85,1.9 7.5,1.9 7.5,-0.7 -4.5,-0.7" pelo="-2.1,5.1,1.4,p_a = 0" quote="1.5 0,1.5 1.4,1.40 m,0;0 -0.7,3 -0.7,3.00 m,0.5;S,T,B,-0.5" riferimento=0 titolo="Sección trapezoidal con $b = 3\,\mathrm{m}$, profundidad de agua $h = 1{,}40\,\mathrm{m}$ y talud lateral $m = 1{,}5$: $A = 7{,}14\,\mathrm{m^2}$, $C = 8{,}05\,\mathrm{m}$, $R = 0{,}887\,\mathrm{m}$, $B = 7{,}20\,\mathrm{m}$"}
:::

:::osservazione{#sezioni-usuali titolo="Secciones transversales comunes"}
Para las tres formas de sección más comunes, las propiedades geométricas se pueden escribir como funciones de calado del agua.

- Sección **rectangular** de anchura $b$:
$$
A = b\,h ,
\qquad
C = b + 2h ,
\qquad
B = b .
$$
- Sección **trapezoidal** de anchura inferior $b$ y pendiente lateral $m$, lo que significa que los bancos se extienden $m$ horizontalmente por metro verticalmente:
$$
A = (b + m\,h)\,h ,
\qquad
C = b + 2h\sqrt{1 + m^2} ,
\qquad
B = b + 2m\,h .
$$
- Sección **circular** parcialmente completa de diámetro $D$, con $\theta$ el ángulo central subtendido por la superficie libre:
$$
A = \frac{D^2}{8}\,(\theta - \sin\theta) ,
\qquad
C = \frac{D\,\theta}{2} ,
\qquad
B = D\sin\frac{\theta}{2} ,
\qquad
\cos\frac{\theta}{2} = 1 - \frac{2h}{D} .
$$

Para la sección trapezoidal, el perímetro humedecido incluye los dos lados inclinados, cada uno de longitud $h\sqrt{1+m^2}$, y la anchura inferior una vez. Para la sección circular, primero busque el ángulo $\theta$ de la relación de profundidad anterior y sustituyalo en las tres primeras fórmulas. Para $D = 1{,}20\,\mathrm{m}$ y $h = 0{,}65\,\mathrm{m}$, el resultado es $\theta = 3{,}308\,\mathrm{rad}$, por tanto, $A = 0{,}625\,\mathrm{m^2}$ y $R = 0{,}315\,\mathrm{m}$.

::schema{nodi="P,-0.598,0.05;Q,0.598,0.05" nomi=0 cerchi="0,0,0.6" acqua="-0.598,0.050 -0.593,-0.091 -0.555,-0.228 -0.486,-0.351 -0.391,-0.455 -0.273,-0.534 -0.140,-0.583 0.000,-0.600 0.140,-0.583 0.273,-0.534 0.391,-0.455 0.486,-0.351 0.555,-0.228 0.593,-0.091 0.598,0.050" linee="-0.598,0.05 0.598,0.05" quote="0 -0.6,0 0.05,0.65 m,-0.9;P,Q,B,-0.85" etichette="0.02,-0.2,θ" frecce="0,0,-0.58,0.1,;0,0,0.58,0.1," riferimento=0 titolo="Sección circular parcialmente completa de diámetro $D = 1{,}20\,\mathrm{m}$: el ángulo central $\theta$ subtendido por la superficie libre define el área de flujo"}
:::

## Flujo uniforme

En un canal recto de sección transversal y pendiente constantes, el calado del agua se vuelve la misma en cada sección si el canal es lo suficientemente largo como para que los efectos de entrada y salida desaparezcan.

:::definizione{#moto-uniforme titolo="Flujo uniforme en un canal"}
Un flujo de canal abierto está en **flujo uniforme** cuando el caudal es constante y el calado del agua es la misma en cada sección. El calado correspondiente, indicada por $h_0$, es el *calado normal*. Dado que $A$ y, por tanto, $v = \dfrac{Q}{A}$ no cambian a lo largo del canal, la superficie libre, el lecho y la línea de energía son tres líneas rectas paralelas.

El flujo en un canal regular largo tiende hacia condiciones uniformes. El calado $h_0$ es, por tanto, una referencia en el diseño de canal. Se calcula a partir del caudal de diseño y se compara con la altura de los bancos.

::schema{nodi="M,0,1.6;N,10,1.0" nomi=0 acqua="0,0.6 10,0 10,1.0 0,1.6" solidi="0,0.6 10,0 10,-0.8 0,-0.8" linee="0,1.6 10,1.0" piezometrica="0,1.6 10,1.0" energia="0,2.2 10,1.6" quote="5.5 0.27,5.5 1.27,h_0,0.45;7.5 1.15,7.5 1.75,,0.35" etichette="2.4,2.4,línea de energía;2.1,1.15,superficie libre;8.3,1.25,altura de velocidad;6.6,-0.5,pendiente del lecho i" riferimento=0 titolo="Flujo uniforme: el lecho, la superficie libre y la línea de energía son paralelos, por lo que la pendiente de energía $J$ es igual a la pendiente del lecho $i$. La línea piezométrica coincide con la superficie libre."}
:::

:::richiamo{titolo="Ecuación integral de la cantidad de movimiento en régimen permanente"}
Para un volumen de control que transporta un caudal $Q$ constante, con flujo de entrada en la sección $1$ y flujo de salida en la sección $2$,
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
donde $\vec{\Pi}_i = p_i A_i \hat{n}_i$ son las fuerzas de presión sobre las secciones, dirigidas hacia el volumen, $\vec{G}$ es el peso del fluido en el volumen, y $\vec{R}$ es la fuerza que las paredes ejercen sobre el fluido. Vea el capítulo sobre la ecuación de cantidad de movimiento integral.
:::

::::teorema{#cadente-uguale-pendenza titolo="Pendiente de la línea de energía en régimen uniforme"}
Considerar el flujo uniforme de canal abierto en un canal con pendiente de lecho $i$ y sección transversal constante, área de flujo $A$, perímetro húmedo $C$ y radio hidráulico $R$. La pendiente de energía es igual a la pendiente del fondo,
$$
J = i ,
$$
y el límite medio de esfuerzo cortante es
$$
\tau_0 = \gamma\,R\,i .
$$

La primera igualdad hace que la pérdida de carga por unidad de longitud sea una cantidad geométrica conocida tan pronto como se conoce la pendiente del fondo. La segunda se refiere a la pendiente de la tensión de cizallamiento ejercida por el agua en el revestimiento, que se puede utilizar para comprobar la erosión del lecho. Para $R = 0{,}75\,\mathrm{m}$ y $i = 0{,}001$, la tensión es $\tau_0 = 9810 \cdot 0{,}75 \cdot 0{,}001\,\mathrm{Pa} = 7{,}36\,\mathrm{Pa}$.

:::dimostrazione
Primero aplique el balance de energía entre dos secciones para obtener la pendiente de energía. Luego aplique el equilibrio de cantidad de movimiento al mismo alcance para encontrar el límite de esfuerzo cortante.

Sean $1$ y $2$ dos secciones separadas una distancia $L$ a lo largo del canal, con $2$ aguas abajo. La cabecera total del flujo de canal abierto es $H = z_f + h + \dfrac{v^2}{2g}$. En el flujo uniforme $h$ y $v$ tienen los mismos valores en las dos secciones, de modo que
$$
H_1 - H_2 = z_{f1} - z_{f2} = i\,L ,
$$
porque $i$ es la pendiente del fondo. Por definición de la pendiente de energía $H_1 - H_2 = J\,L$, y, por tanto, $J\,L = i\,L$ y, por tanto, $J = i$.

Tomar el alcance entre las dos secciones como un volumen de control y proyecte la ecuación de cantidad de movimiento integral en la dirección aguas abajo. Las velocidades en las dos secciones tienen la misma magnitud y dirección, y, por tanto, el lado izquierdo se anula. Las secciones tienen áreas iguales y distribuciones de presión. Así, las fuerzas de presión $\vec{\Pi}_1$ y $\vec{\Pi}_2$ son iguales y opuestas y se anulan. El peso del agua en el alcance es $G = \gamma A L$. Las pendientes típicas de los canales son pequeñas, y, por tanto, el seno del ángulo del lecho puede aproximarse por su tangente, $i$. El componente de peso aguas abajo es, por tanto, $\gamma A L i$. La fuerza límite tiene el componente $-\tau_0\,C\,L$ porque la tensión de cizallamiento se opone al flujo y actúa sobre el área $C L$. La ecuación de cantidad de movimiento proyectada es
$$
0 = \gamma\,A\,L\,i - \tau_0\,C\,L ,
$$
que da $\tau_0 = \gamma\,\dfrac{A}{C}\,i = \gamma\,R\,i$.

::schema{nodi="A,2,2.0;B,6,1.4" nomi=0 acqua="0,1.0 8,0.2 8,1.4 0,2.2" solidi="0,1.0 8,0.2 8,-0.5 0,-0.5" linee="0,2.2 8,1.4" tratteggi="2,0.8 2,2.0;6,0.2 6,1.4" forze="4 1.25,0,-0.8,G" reazioni="4 0.72,-1.1,0.11,τ_0 C L;2 1.45,0.9,-0.09,Π_1;6 0.85,-0.9,0.09,Π_2" quote="2 -0.5,6 -0.5,L,0.5" riferimento=0 titolo="Volumen de control de la longitud $L$ en flujo uniforme: las fuerzas de presión de la sección se cancelan y el componente aguas abajo del peso equilibra la cizalla límite"}
:::
::::

:::osservazione{#chezy-strickler titolo="Ecuaciones de Chézy y Gauckler-Strickler"}
La resistencia al flujo de canal se describe mediante fórmulas de ley de potencia obtenidas de mediciones de laboratorio y de campo. La **ecuación de Chézy** da la velocidad media como
$$
v = \chi\sqrt{R\,J} ,
$$
donde $\chi$ es el coeficiente Chézy en $\mathrm{m^{1/2}/s}$. La **ecuación de Gauckler-Strickler** da $\chi = k_s R^{\frac{1}{6}}$ y, para flujo uniforme donde $J = i$, rinde
$$
v = k_s\,R^{\frac{2}{3}}\,i^{\frac{1}{2}} ,
\qquad
Q = k_s\,A\,R^{\frac{2}{3}}\,i^{\frac{1}{2}} ,
$$
$k_s$ en $\mathrm{m^{1/3}/s}$. El coeficiente $n = \dfrac{1}{k_s}$ es el coeficiente de Manning. Los valores típicos son $k_s = 80 \div 90$ para hormigón liso, $70 \div 75$ para hormigón fundido in situ, $50 \div 60$ para mampostería, $30 \div 40$ para un canal de tierra y $20 \div 30$ para un canal natural con vegetación.

Ambas fórmulas son empíricas, y, por tanto, no se derivan de una derivación teórica. Se aplican en el régimen turbulento completamente rudo, donde el factor de rozamiento es independiente del número de Reynolds. Esta condición se satisface generalmente en los canales porque los radios hidráulicos son grandes y las velocidades son del orden de un metro por segundo. Véase el capítulo sobre fricción y pérdidas menores de carga para la relación entre $k_s$ y la rugosidad del límite.
:::

:::esempio{titolo="Caudal en régimen uniforme"}
Un canal rectangular de anchura $b = 4\,\mathrm{m}$, pendiente $i = 0{,}001$, y $k_s = 60\,\mathrm{m^{1/3}/s}$ lleva agua a un calado de $h_0 = 1{,}20\,\mathrm{m}$. Sus propiedades geométricas son
$$
A = 4 \cdot 1{,}20 = 4{,}80\,\mathrm{m^2} ,
\qquad
C = 4 + 2 \cdot 1{,}20 = 6{,}40\,\mathrm{m} ,
\qquad
R = \frac{4{,}80}{6{,}40} = 0{,}750\,\mathrm{m} ,
$$
así
$$
v = 60 \cdot 0{,}750^{\frac{2}{3}} \cdot 0{,}001^{\frac{1}{2}} = 60 \cdot 0{,}825 \cdot 0{,}0316 = 1{,}57\,\mathrm{m/s} ,
\qquad
Q = 4{,}80 \cdot 1{,}57 = 7{,}52\,\mathrm{m^3/s} .
$$
La velocidad es del orden de un metro por segundo, como se espera para un canal artificial de esta pendiente.
:::

## Curva de gasto y calado normal

La ecuación de Gauckler-Strickler da descarga para una profundidad conocida. El problema inverso encontrado en el diseño de canales es encontrar calado a partir del caudal.

:::definizione{#scala-delle-portate titolo="Curva de gasto"}
Para una sección transversal, pendiente $i$ y coeficiente $k_s$ especificados, la función
$$
Q(h) = k_s\,A(h)\,R(h)^{\frac{2}{3}}\,i^{\frac{1}{2}}
$$
es la **curva de calificación** del canal. Está aumentando estrictamente donde tanto el área de flujo como el radio hidráulico aumentan con $h$. Cada descarga en este rango corresponde, por tanto, a una soel calado normal.

Para un canal dado, la curva de clasificación solo necesita representarse una vez. Se puede leer entonces para encontrar $h_0$ de $Q$ o viceversa. En una sección cerrada, como un conducto circular, la relación creciente se mantiene solo hasta el nivel de llenado en el que el perímetro humedecido crece lo suficientemente rápido en relación con el área en la que el caudal deja de aumentar.

::grafico{f="60*4*x*(4*x/(4+2*x))^(2/3)*0.0316228" xmin=0 xmax=2 ymin=0 ymax=16 nomi="h,Q" punti="1.2,7.52,pieno" segmenti="1.2,0,1.2,7.52;0,7.52,1.2,7.52" legenda="Q(h) = k_s\,A(h)\,R(h)^{\frac{2}{3}}\,i^{\frac{1}{2}}" titolo="Curva de clasificación de un canal rectangular con $b = 4\,\mathrm{m}$, $i = 0{,}001$ y $k_s = 60\,\mathrm{m^{1/3}/s}$: la descarga $Q = 7{,}52\,\mathrm{m^3/s}$ corresponde a $h_0 = 1{,}20\,\mathrm{m}$"}
:::

:::osservazione{#altezza-di-moto-uniforme titolo="Cálculo del calado normal"}
La ecuación $Q(h_0) = Q$ no tiene una solución general de forma cerrada porque $h_0$ aparece tanto en el área de flujo como en el radio hidráulico con diferentes exponentes. Elegir los valores de prueba de $h$, calcular $Q(h)$ y reduzca el intervalo que contiene la solución hasta que el caudal calculado difiera del caudal especificado en menos de la tolerancia elegida.

Para un canal rectangular la fórmula puede reorganizarse para dar una iteración que converge en unos pocos pasos. A partir de $Q = k_s\,b\,h\left(\dfrac{b\,h}{b + 2h}\right)^{\frac{2}{3}} i^{\frac{1}{2}}$, se obtiene
$$
h = \left(\frac{Q}{k_s\,b\,i^{\frac{1}{2}}}\right)^{\frac{3}{5}}\left(\frac{b + 2h}{b}\right)^{\frac{2}{5}} ,
$$
con la estimación anterior sustituida a la derecha. Una estimación inicial se deduce de la aproximación de canal muy amplia $R \simeq h$, que da $h \simeq \left(\dfrac{Q}{k_s\,b\,i^{\frac{1}{2}}}\right)^{\frac{3}{5}}$.
:::

:::esempio{titolo="Cálculo iterativo del calado normal"}
Un canal rectangular de anchura $b = 4\,\mathrm{m}$, con $i = 0{,}0005$ y $k_s = 75\,\mathrm{m^{1/3}/s}$, debe llevar $Q = 6\,\mathrm{m^3/s}$. Se obtiene
$$
\frac{Q}{k_s\,b\,i^{\frac{1}{2}}} = \frac{6}{75 \cdot 4 \cdot 0{,}02236} = 0{,}894 ,
$$
La primera estimación es $h = 0{,}894^{\frac{3}{5}} = 0{,}935\,\mathrm{m}$. Las estimaciones sucesivas son $1{,}090\,\mathrm{m}$, $1{,}113\,\mathrm{m}$, $1{,}116\,\mathrm{m}$ y $1{,}117\,\mathrm{m}$. En esta etapa se satisface una tolerancia de un milímetro. La sustitución directa proporciona
$$
A = 4{,}47\,\mathrm{m^2} ,
\qquad
R = 0{,}717\,\mathrm{m} ,
\qquad
Q = 75 \cdot 4{,}47 \cdot 0{,}717^{\frac{2}{3}} \cdot 0{,}02236 = 6{,}00\,\mathrm{m^3/s} ,
$$
Por tanto, $h_0 = 1{,}12\,\mathrm{m}$ y la velocidad media es $v = 1{,}34\,\mathrm{m/s}$.
:::

## Sección de canal hidráulicamente óptima

Entre las secciones de una forma y área dadas, una lleva más descarga que las otras. Dado que los costes de excavación dependen principalmente del volumen eliminado y, por tanto, del área de la sección transversal, esta forma también es la más económica en términos de excavación.

:::richiamo{titolo="Mínimos de una función diferenciable"}
Sea $f$ dos veces diferenciable en un intervalo abierto, y sea $x_0$ un punto interior con $f'(x_0) = 0$ y $f''(x_0) > 0$. Entonces $x_0$ es un mínimo local de $f$. Si además $f'$ es negativo a la izquierda de $x_0$ y positivo a su derecha, el mínimo es absoluto en el intervalo. Ver el capítulo sobre máximos y mínimos en Análisis Matemático 1.
:::

::::teorema{#massima-efficienza titolo="Sección rectangular más eficiente"}
Entre las secciones rectangulares con área de flujo especificada $A$, pendiente $i$ y coeficiente $k_s$, el caudal de flujo uniforme es mayor cuando se utiliza un flujo uniforme
$$
b = 2h ,
\qquad
R = \frac{h}{2} .
$$

La condición $b = 2h$ es la regla de diseño para canales rectangulares forrados. En un caudal dado, establecer el ancho inferior igual al doble de la profundidad de diseño minimiza el área excavada. Para $Q = 5\,\mathrm{m^3/s}$, $i = 0{,}001$ y $k_s = 70\,\mathrm{m^{1/3}/s}$, la sección más eficiente tiene $h = 1{,}24\,\mathrm{m}$ y $b = 2{,}49\,\mathrm{m}$.

:::dimostrazione
En un área fija, el caudal depende solo del perímetro mojado. Maximizar el caudal es por tanto equivalente a minimizar el perímetro mojado.

De la ecuación de Gauckler-Strickler, usando $R = \dfrac{A}{C}$,
$$
Q = k_s\,A\left(\frac{A}{C}\right)^{\frac{2}{3}} i^{\frac{1}{2}} = k_s\,A^{\frac{5}{3}}\,C^{-2/3}\,i^{\frac{1}{2}} .
$$
Dado que se especifican $A$, $k_s$ y $i$, $Q$ disminuye con $C$. Así, $Q$ es mayor cuando $C$ es menor.

Para una sección rectangular $A = b h$, y, por tanto, $b = \dfrac{A}{h}$ y
$$
C(h) = b + 2h = \frac{A}{h} + 2h ,
\qquad h > 0 .
$$
La derivada es $C'(h) = -\dfrac{A}{h^2} + 2$, que se anula para $h = \sqrt{\dfrac{A}{2}}$. Es negativo para $h$ por debajo de este valor y positivo para $h$ por encima de él. La segunda derivada es $C''(h) = \dfrac{2A}{h^3} > 0$, y, por tanto, este punto es un mínimo absoluto. Con $A = 2h^2$, el resultado es $b = \dfrac{A}{h} = 2h$ y
$$
R = \frac{A}{C} = \frac{2h^2}{4h} = \frac{h}{2} .
$$
:::
::::

:::osservazione{#sezione-trapezia-ottima titolo="Sección trapezoidal más eficiente"}
El mismo procedimiento para una sección trapezoidal con pendiente lateral especificada $m$ da
$$
b = 2h\left(\sqrt{1 + m^2} - m\right) ,
\qquad
R = \frac{h}{2} ,
$$
y el radio hidráulico es igual a la mitad del calado del agua, como en el caso rectangular. Si la pendiente lateral puede variar también, el perímetro humedecido se minimiza en $m = \dfrac{1}{\sqrt{3}}$, correspondiente a bancos inclinados en $60^\circ$ con respecto a la horizontal. La sección es entonces medio hexágono regular y tiene $b = 1{,}155\,h$. En un canal de tierra, la pendiente lateral depende del ángulo de fricción del suelo, y, por tanto, la fórmula debe usar el valor de $m$ requerido para la estabilidad del banco.
:::

:::attenzione
La sección hidráulica más eficiente minimiza el área de flujo requerida, pero otros costes también contribuyen al proyecto. Un canal rectangular $2{,}49\,\mathrm{m}$ ancho y $1{,}24\,\mathrm{m}$ profundo tiene área $3{,}10\,\mathrm{m^2}$ y perímetro $4{,}98\,\mathrm{m}$. Una sección $4{,}00\,\mathrm{m}$ ancha que lleval mismo caudal requiere una excavación más amplia, pero tiene bancos inferiores y puede usar paredes más delgadas. La elección final compara los costes de excavación con los costes de revestimiento y el espacio disponible.
:::

## Energía específica

En transiciones tales como una etapa de lecho o contracción, es conveniente medir la carga total con respecto al lecho de canal en lugar de un dato horizontal.

:::definizione{#energia-specifica titolo="Energía específica"}
La **energía específica** del flujo de canal abierto es la altura total medida con respecto al lecho de canal:
$$
E = h + \frac{v^2}{2g} = h + \frac{Q^2}{2\,g\,A(h)^2} .
$$

La energía específica difiere de la carga total por la elevación del lecho, y, por tanto, $H = z_f + E$. Para un caudal fijo, $E$ solo depende del calado del agua. La relación entre dos secciones cercanas puede leerse, por tanto, a partir de una curva bidimensional. Para $Q = 10\,\mathrm{m^3/s}$ en un canal rectangular de anchura $5\,\mathrm{m}$ con $h = 1{,}50\,\mathrm{m}$, el resultado es $v = 1{,}33\,\mathrm{m/s}$ y $E = 1{,}50 + 0{,}091 = 1{,}59\,\mathrm{m}$.
:::

:::definizione{#numero-di-froude titolo="Número de Froude"}
El **número de Froude** de un flujo de canal abierto es la cantidad adimensional
$$
Fr = \frac{v}{\sqrt{g\,h_m}} ,
\qquad
h_m = \frac{A}{B} .
$$
La sustitución de $v = \dfrac{Q}{A}$ y $h_m = \dfrac{A}{B}$ da la expresión equivalente
$$
Fr^2 = \frac{Q^2\,B}{g\,A^3} ,
$$
que es conveniente para las secciones no rectangulares. El número de Froude compara la velocidad de flujo con la velocidad de pequeñas perturbaciones de superficie libre. Si se encuentra por encima o por debajo de $1$ determina qué extremo del canal controla el flujo.
:::

:::attenzione
El número Froude utiliza el calado hidráulico $h_m = \dfrac{A}{B}$. En una sección no rectangular que se ensancha hacia arriba, esto es más pequeño que el calado del agua. En un canal trapezoidal con $b = 1{,}00\,\mathrm{m}$, pendiente lateral $m = 2$, $h = 1{,}00\,\mathrm{m}$ y $Q = 8{,}40\,\mathrm{m^3/s}$, el resultado es $A = 3{,}00\,\mathrm{m^2}$, $B = 5{,}00\,\mathrm{m}$, $h_m = 0{,}600\,\mathrm{m}$ y $v = 2{,}80\,\mathrm{m/s}$, de modo que
$$
Fr = \frac{2{,}80}{\sqrt{9{,}81 \cdot 0{,}600}} = 1{,}15 ,
$$
y el flujo es supercrítico. El uso del calado del agua en lugar del calado hidráulico daría $0{,}894$ y clasificaría incorrectamente el flujo.
:::

::::teorema{#stato-critico titolo="Energía específica mínima y flujo crítico"}
Especificar el caudal $Q$ en un canal de sección transversal arbitraria, con $A(h)$ diferenciable y creciente y $\dfrac{dA}{dh} = B(h)$. Entonces
$$
\frac{dE}{dh} = 1 - \frac{Q^2 B}{g\,A^3} = 1 - Fr^2 ,
$$
y la función $E(h)$ tiene un mínimo en la profundidad $h_c$ para la cual $Fr = 1$. El calado $h_c$ es el **calado crítico**, y el estado correspondiente es *flujo crítico*.

El mínimo de la curva de energía específica y la condición $Fr = 1$ describen el mismo estado. Por tanto, el calado crítico se puede encontrar a partir de $Q^2 B = g A^3$ sin diferenciar la curva. Esto determina si es posible una transición. Cuando la energía específica disponible cae por debajo de $E(h_c)$, la sección no puede pasar el caudal especificado.

:::dimostrazione
Diferenciar la energía específica con respecto al calado, manteniendo constante el caudal:
$$
\frac{dE}{dh} = \frac{d}{dh}\left(h + \frac{Q^2}{2\,g\,A^2}\right) = 1 - \frac{Q^2}{g\,A^3}\,\frac{dA}{dh} .
$$
Un incremento $dh$ del calado añade al área mojada una franja de anchura $B$ y altura $dh$, por lo que $\dfrac{dA}{dh} = B$ y
$$
\frac{dE}{dh} = 1 - \frac{Q^2 B}{g\,A^3} = 1 - Fr^2 ,
$$
Por la expresión anterior para el número de Froude. La derivada se anula si y solo si $Fr = 1$.

Para ver que este punto es un mínimo, considere la relación $\dfrac{A^3}{B}$. Aumenta porque aumenta $A$ y, para las secciones de canal consideradas aquí, crece más rápido que $B^{\frac{1}{3}}$. Por tanto, $Fr^2 = \dfrac{Q^2 B}{g A^3}$ disminuye y $\dfrac{dE}{dh} = 1 - Fr^2$ aumenta. La derivada es negativa para $h < h_c$ y positiva para $h > h_c$, y, por tanto, $h_c$ es un mínimo absoluto. Además, $E \to +\infty$ es tanto como $h \to 0^+$, porque $A \to 0$ y el término cinético divergen, como $h \to +\infty$, porque el término de profundidad diverge. Lo mínimo es interior.
:::
::::

::::teorema{#altezza-critica-rettangolare titolo="Calado crítico en una sección rectangular"}
Consideremos un canal rectangular de anchura $b$ que lleva el caudal $Q$, y que $q = \dfrac{Q}{b}$ sea el caudal por unidad de anchura. Entonces
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} = \sqrt[3]{\frac{q^2}{g}} ,
\qquad
E_{\min} = \frac{3}{2}\,h_c .
$$

Estas dos fórmulas resuelven la mayoría de los problemas de examen en canales rectangulares. El primero da calado crítico de caudal por unidad de ancho solo. El segundo da la energía específica mínima necesaria para pasar esa descarga. Para $b = 3\,\mathrm{m}$ y $Q = 6\,\mathrm{m^3/s}$ el resultado es $q = 2\,\mathrm{m^2/s}$, por tanto, $h_c = 0{,}742\,\mathrm{m}$ y $E_{\min} = 1{,}11\,\mathrm{m}$.

:::dimostrazione
Para una sección rectangular $A = b h$ y $B = b$, y, por tanto, la condición $Q^2 B = g A^3$ se convierte en
$$
Q^2 b = g\,b^3 h_c^3 ,
$$
$h_c^3 = \dfrac{Q^2}{g\,b^2}$, dando la primera fórmula. Dividir el numerador y el denominador por $b^2$ da $h_c^3 = \dfrac{q^2}{g}$, o $q^2 = g\,h_c^3$.

La energía específica en el flujo crítico es
$$
E_{\min} = h_c + \frac{q^2}{2\,g\,h_c^2} = h_c + \frac{g\,h_c^3}{2\,g\,h_c^2} = h_c + \frac{h_c}{2} = \frac{3}{2}\,h_c ,
$$
$q^2 = g h_c^3$. Así, en flujo crítico, la altura de velocidad es igual a la mitad del calado del agua.
:::
::::

## Flujo subcrítico y supercrítico

El signo de $\dfrac{dE}{dh}$ divide los calados del agua en dos rangos que se comportan de manera diferente a través de las transiciones.

:::definizione{#correnti-lente-e-veloci titolo="Flujo subcrítico y supercrítico"}
El flujo de canal abierto se clasifica como

- **subcrítico** (tranquilo) si $Fr < 1$, equivalentemente $h > h_c$;
- **supercrítico** (rápido) si $Fr > 1$, equivalentemente $h < h_c$;
- crítica si $Fr = 1$, equivalentemente $h = h_c$.

La equivalencia de estas condiciones se deriva de la dependencia monótona de $Fr$ en la profundidad establecida en la prueba del mínimo de energía específica. En flujo subcrítico un aumento en la energía específica eleva la superficie del agua porque $\dfrac{dE}{dh} > 0$. En el flujo supercrítico, baja la superficie. Esta diferencia de señal explica por qué un escalón ascendente baja la superficie del agua en flujo subcrítico y la eleva en flujo supercrítico.
:::

:::osservazione{#altezze-alternate titolo="Calados alternos"}
Para un caudal dado y cualquiera $E > E_{\min}$, la ecuación $E(h) = E$ tiene exactamente dos soluciones. Uno se encuentra por debajo de $h_c$ y corresponde al flujo supercrítico. El otro se encuentra por encima de $h_c$ y corresponde a flujo subcrítico. Se llaman **calados alternativos** y representan las dos maneras en que un mismo caudal puede tener la misma energía específica.

Las dos soluciones se derivan de la forma de la curva. La función $E$ es estrictamente decreciente en $(0, h_c)$, estrictamente creciente en $(h_c, +\infty)$, y tiende a $+\infty$ en ambos extremos. Para una sección rectangular, las dos profundidades se encuentran resolviendo
$$
h^3 - E\,h^2 + \frac{q^2}{2g} = 0 ,
$$
que sigue multiplicando $E = h + \dfrac{q^2}{2 g h^2}$ por $h^2$. La ecuación tiene tres raíces reales; la raíz negativa se descarta.

::grafico{curve="t+0.203874/t^2,t,0.25,2.3;t,t,0,2.3" xmin=0 xmax=2.6 ymin=0 ymax=2.3 nomi="E,h" punti="1.1123,0.7415,pieno;1.6,1.5107,pieno;1.6,0.4147,pieno" segmenti="1.6,0.4147,1.6,1.5107;0,0.7415,1.1123,0.7415" etichette="1.72,1.52,flujo subcrítico;1.72,0.42,flujo supercrítico;0.1,0.86,calado crítico" legenda="E(h) = h + \dfrac{q^2}{2\,g\,h^2};E = h" titolo="Curva de energía específica para $q = 2\,\mathrm{m^2/s}$: la energía $E = 1{,}60\,\mathrm{m}$ corresponde a profundidades alternativas $1{,}51\,\mathrm{m}$ y $0{,}415\,\mathrm{m}$, y el mínimo $E_{\min} = 1{,}11\,\mathrm{m}$ se produce en $h_c = 0{,}742\,\mathrm{m}$"}
:::

:::esempio{titolo="Calado alterno en un canal rectangular"}
Un canal rectangular de anchura $b = 4\,\mathrm{m}$ lleva $Q = 10\,\mathrm{m^3/s}$ en $h = 2{,}00\,\mathrm{m}$. El resultado es $q = 2{,}50\,\mathrm{m^2/s}$, $v = 1{,}25\,\mathrm{m/s}$ y
$$
Fr = \frac{1{,}25}{\sqrt{9{,}81 \cdot 2{,}00}} = 0{,}282 ,
$$
El flujo es **subcrítico**. La energía específica es $E = 2{,}00 + 0{,}0797 = 2{,}08\,\mathrm{m}$ y la segunda raíz positiva de $h^3 - 2{,}08\,h^2 + 0{,}319 = 0$ es $h' = 0{,}441\,\mathrm{m}$. A este calado la velocidad sería $v' = 5{,}67\,\mathrm{m/s}$ y el número de Froude $2{,}73$. El calado alterno corresponde por tanto al flujo supercrítico, como se esperaba porque es menor que $h_c = 0{,}860\,\mathrm{m}$.
:::

:::osservazione{#portata-a-energia-costante titolo="Caudal a energía específica constante"}
Si la energía específica es fija en lugar de caudal, su definición da
$$
Q(h) = A(h)\sqrt{2g\,(E - h)} ,
\qquad 0 < h < E .
$$
El caudal se anula en $h = 0$, donde el área de flujo es cero, y en $h = E$, donde la altura de velocidad es cero. Alcanza un máximo entre los dos límites. Para una sección rectangular $Q = b\,h\sqrt{2g(E-h)}$, y el máximo se produce en $h = \dfrac{2}{3}E$, el calado crítico para esa descarga. El flujo crítico es, por tanto, el único estado en el que el caudal no puede aumentarse sin aumentar la energía específica especificada.
:::

## Pendiente crítica y clasificación de los canales

El calado normal depende de la pendiente del fondo y la rugosidad. El calado crítico depende solamente de la geometría de la sección transversal y del caudal. La comparación de los dos clasifica el canal.

:::definizione{#pendenza-critica titolo="Pendiente crítica"}
La **pendiente crítica** $i_c$ es la pendiente del fondo a la que el calado normal es igual al calado crítico. De ello se desprende la ecuación de Gauckler-Strickler aplicada en flujo crítico:
$$
i_c = \frac{Q^2}{k_s^2\,A_c^2\,R_c^{\frac{4}{3}}} = \frac{v_c^2}{k_s^2\,R_c^{\frac{4}{3}}} ,
$$
donde $A_c$, $R_c$ y $v_c$ son el área de flujo, el radio hidráulico y la velocidad media calculada a calado crítico.

La pendiente crítica depende del caudal porque $h_c$ depende del caudal. El mismo canal puede tener, por tanto, una pendiente suave para un caudal y una pendiente pronunciada para otra. Para un canal rectangular de anchura $3\,\mathrm{m}$, con $Q = 6\,\mathrm{m^3/s}$ y $k_s = 70\,\mathrm{m^{1/3}/s}$, el resultado es $h_c = 0{,}742\,\mathrm{m}$, $R_c = 0{,}496\,\mathrm{m}$, $v_c = 2{,}70\,\mathrm{m/s}$ y $i_c = 0{,}00378$.
:::

:::osservazione{#alvei-debole-forte titolo="Canales de pendiente suave y fuerte"}
La comparación de la pendiente del fondo con la pendiente crítica es equivalente a la comparación del calado normal y crítica:
$$
\begin{cases}
i < i_c & \Longrightarrow \quad h_0 > h_c \\[4pt]
i = i_c & \Longrightarrow \quad h_0 = h_c \\[4pt]
i > i_c & \Longrightarrow \quad h_0 < h_c
\end{cases}
$$
En el primer caso, el canal tiene una **pendiente suave**, y el flujo uniforme es subcrítico. En el tercer caso, el canal tiene una **pendiente pronunciada**, y el flujo uniforme es supercrítico. Esto se debe a que el $Q(h)$ aumenta. Cuando la pendiente cae por debajo de $i_c$, llevar el caudal especificado requiere un área de flujo más grande y, por tanto, una profundidad mayor que $h_c$.

La distinción determina cómo se construyen los perfiles de flujo constante y dónde se producen las secciones de control. Consulte el capítulo sobre perfiles de flujo constante y resaltos hidráulicos.
:::

:::esempio{titolo="Clasificación de un canal"}
Un canal rectangular de anchura $b = 2{,}50\,\mathrm{m}$, con $k_s = 60\,\mathrm{m^{1/3}/s}$ y pendiente de lecho $i = 0{,}010$, lleva $Q = 5\,\mathrm{m^3/s}$. El calado crítico es $h_c = 0{,}742\,\mathrm{m}$, dando $A_c = 1{,}85\,\mathrm{m^2}$, $R_c = 0{,}465\,\mathrm{m}$, $v_c = 2{,}70\,\mathrm{m/s}$, y
$$
i_c = \frac{2{,}70^2}{60^2 \cdot 0{,}465^{\frac{4}{3}}} = 0{,}00560 .
$$
Dado que $i = 0{,}010 > i_c$, el canal tiene una **pendiente pronunciada**. El cálculo del calado normal confirma este resultado: $h_0 = 0{,}606\,\mathrm{m} < h_c$ y $Fr = 1{,}35$, y, por tanto, el flujo uniforme es supercrítico.
:::

## Celeridad de pequeñas perturbaciones superficiales

El número de Froude se introdujo como la relación de la velocidad de flujo a una velocidad característica. Esta velocidad puede calcularse ahora.

::::teorema{#celerita-delle-perturbazioni titolo="Celeridad de pequeñas perturbaciones superficiales"}
En un canal rectangular que contiene agua en reposo de calado $h$, una perturbación de superficie libre con amplitud $\delta h$ pequeña en comparación con $h$ viaja con celeridad
$$
c = \sqrt{g\,h} .
$$
Para una sección general la misma fórmula utiliza la profundidad hidráulica, dando $c = \sqrt{g\,h_m}$.

Dado que $Fr = \dfrac{v}{c}$, esta relación explica el significado físico del número de Froude y distingue los dos regímenes. En el flujo subcrítico, una perturbación se desplaza aguas arriba a la velocidad $c - v > 0$. En flujo supercrítico se lleva aguas abajo. Para $h = 1{,}20\,\mathrm{m}$ la celeridad es $c = 3{,}43\,\mathrm{m/s}$.

:::dimostrazione
Observa el flujo en un cuadro que se mueve con la perturbación. En ese marco el flujo es constante, y, por tanto, se aplican la continuidad y la ecuación de cantidad de movimiento integral.

Usar un marco fijo al frente de onda. El agua no perturbada se aproxima a la velocidad $c$ y a la profundidad $h$. Cruza la parte delantera y sale a la profundidad $h + \delta h$ y la velocidad $c - \delta v$, donde $\delta v$ es la velocidad impartida al agua en el marco estacionario. Sea $b$ el ancho del canal. La continuidad da
$$
c\,h = (c - \delta v)(h + \delta h) = c\,h + c\,\delta h - \delta v\,h - \delta v\,\delta h .
$$
Descuidar el producto de segundo orden $\delta v\,\delta h$ da $c\,\delta h = h\,\delta v$, por lo que
$$
\delta v = \frac{c\,\delta h}{h} .
$$
Aplicar la ecuación de cantidad de movimiento integral a un volumen de control que encierra el frente de onda y proyecte en la dirección de flujo. Las fuerzas de presión hidrostática sobre las dos secciones son $\gamma\,\dfrac{b\,h^2}{2}$ y $\gamma\,\dfrac{b\,(h + \delta h)^2}{2}$, dirigidas hacia el volumen. El componente de peso y la resistencia límite son insignificantes en esta corta distancia. El equilibrio es
$$
\rho\,b\,c\,h\,\big[(c - \delta v) - c\big] = \gamma\,\frac{b\,h^2}{2} - \gamma\,\frac{b\,(h + \delta h)^2}{2} .
$$
Expandir la plaza y descuidar $\delta h^2$ da $(h+\delta h)^2 - h^2 \simeq 2 h\,\delta h$, así que
$$
-\rho\,c\,h\,\delta v = -\gamma\,h\,\delta h ,
$$
es decir, $\rho\,c\,\delta v = \gamma\,\delta h$ y, por tanto, $\delta v = \dfrac{g\,\delta h}{c}$, dado que $\gamma = \rho g$. Igualando las dos expresiones para $\delta v$ da
$$
\frac{c\,\delta h}{h} = \frac{g\,\delta h}{c} ,
$$
De los cuales $c^2 = g\,h$ y, por tanto, $c = \sqrt{g\,h}$.
:::
::::

:::osservazione{#significato-di-froude titolo="Significado del número de Froude"}
Si el agua se mueve con velocidad media $v$, las dos ondas generadas en un punto tienen velocidades de propagación $c - v$ para la onda aguas arriba y $c + v$ para la onda aguas abajo. El signo del primero depende del número de Froude:

- En el flujo **subcrítico** $v < c$, y, por tanto, $Fr < 1$ y la perturbación se desplaza aguas arriba. Un cambio impuesto aguas abajo, tal como mover una compuerta, puede afectar por tanto, el flujo aguas arriba.
- En el flujo **supercrítico** $v > c$, y, por tanto, $Fr > 1$ y ambas perturbaciones se desplazan aguas abajo. Las condiciones aguas arriba controlan por tanto, el flujo.

Para un flujo de profundidad $1{,}30\,\mathrm{m}$, profundidad hidráulica $0{,}969\,\mathrm{m}$ y velocidad $1{,}82\,\mathrm{m/s}$, el resultado es $c = 3{,}08\,\mathrm{m/s}$ y $Fr = 0{,}591$. Una perturbación se desplaza aguas arriba a la velocidad $1{,}26\,\mathrm{m/s}$ y aguas abajo a la velocidad $4{,}90\,\mathrm{m/s}$.

::schema{nodi="P,5,1.2" nomi=0 acqua="0,0 10,0 10,1.2 0,1.2" solidi="0,-0.7 10,-0.7 10,0 0,0" pelo="0,10,1.2,p_a = 0" frecce="4.2,0.6,5.8,0.6,v;4.4,1.65,2.9,1.65,c − v;5.6,1.65,7.1,1.65,c + v" etichette="5.0,2.2,perturbación" riferimento=0 titolo="Las dos perturbaciones que se originan en un punto viajan con velocidades $c - v$ en la dirección aguas arriba y $c + v$ en la dirección aguas abajo"}
:::
