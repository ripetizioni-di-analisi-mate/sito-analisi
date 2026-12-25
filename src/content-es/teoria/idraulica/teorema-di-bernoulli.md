---
titolo: "Ecuación de Bernoulli y carga total"
sommario: "Las tres componentes de la carga total, la ecuación de Bernoulli para un fluido ideal y su extensión a flujos reales con pérdidas de carga. Las líneas piezométrica y de energía permiten analizar piezómetros, tubos de Pitot, venturímetros, descargas de depósitos y límites de aspiración."
---

## Las tres componentes de la carga total

En un fluido en reposo, la suma $z + \dfrac{p}{\gamma}$ tiene el mismo valor en cada punto. Cuando el fluido se mueve, esta suma varía de un punto a otro. Para obtener una cantidad conservada, debemos agregar un tercer término que depende de la velocidad.

:::richiamo{#legge-di-stevin titolo="Ley de presión hidrostática"}
En un fluido incompresible de peso específico $\gamma$ en reposo bajo gravedad, la presión aumenta linealmente con la profundidad y la suma de elevación y presión de la carga es constante en todo el fluido:
$$
z + \frac{p}{\gamma} = \text{constante} .
$$
Vea el capítulo sobre propiedades de los fluidos y estática de fluidos.
:::

:::definizione{#carico-piezometrico titolo="Cota, altura de presión y altura piezométrica"}
Elegir un dato horizontal. La **elevación** $z$ de un punto es su distancia vertical desde el dato, medida positiva hacia arriba. La **altura de presión** en el punto es $\dfrac{p}{\gamma}$, el cociente entre la presión y el peso específico. Es igual a la altura de una columna del fluido que produce presión $p$. Su suma
$$
h = z + \frac{p}{\gamma}
$$
es la **carga piezométrica** en el punto, medida en metros.

Las presiones se miden en relación con la presión atmosférica, y, por tanto, $\dfrac{p}{\gamma}$ es negativo donde la presión es inferior a la atmosférica. La carga piezométrica depende del dato de elevación, pero la diferencia en la carga piezométrica entre dos puntos es independiente del dato.
:::

:::definizione{#carico-totale titolo="Altura de velocidad y carga total"}
Sea $v$ la velocidad de una partícula fluida en el punto bajo consideración. La cantidad
$$
\frac{v^2}{2g}
$$
es la **altura de velocidad**. Es la altura a través de la cual un objeto debe caer en el vacío para alcanzar la velocidad $v$. La suma de las tres cargas
$$
H = z + \frac{p}{\gamma} + \frac{v^2}{2g}
$$
es la **carga total** en el punto, medida en metros.

Cada uno de los tres términos representa energía por unidad de peso de fluido. La elevación representa la energía potencial gravitacional por unidad de peso. La carga de presión representa el trabajo realizado por las fuerzas de presión al mover un peso unitario de fluido a través de la sección. La altura de velocidad representa la energía cinética por unidad de peso. Por tanto, la carga total mide la energía mecánica por unidad de peso del fluido que pasa que pasa por el punto. El equilibrio de esta cantidad es fundamental para el análisis del flujo de presión. Para un tubo con elevación $z = 4{,}00\,\mathrm{m}$ de línea central, presión manométrica $p = 150\,\mathrm{kPa}$ y velocidad $v = 1{,}91\,\mathrm{m/s}$, los tres resultados son $\dfrac{p}{\gamma} = 15{,}29\,\mathrm{m}$, $\dfrac{v^2}{2g} = 0{,}186\,\mathrm{m}$ y $H = 19{,}48\,\mathrm{m}$.

::schema{nodi="M,2,3,-;N,11,3,-" condotte="M-N,0.7" linee="4,3.35 4,6.6;4.6,3.35 4.6,6.6;6.6,7.4 6.6,2.9 5.8,2.9;6,7.4 6,3.1 5.8,3.1;0.6,0 12,0" piezometrica="1.6,6.6 11.4,6.6" energia="1.6,7.4 11.4,7.4" quote="8 0,8 3,z,-0.8;8 3,8 6.6,p/γ,-0.8;8 6.6,8 7.4,v²/2g,-0.8;11.4 0,11.4 7.4,H,-1" etichette="2.6,6.9,línea piezométrica;3.2,7.7,línea de energía;2,0.35,referencia" riferimento=0 titolo="Los tres componentes de la carga en una sección de tubería. El piezómetro mide $\dfrac{p}{\gamma}$, y el tubo Pitot agrega $\dfrac{v^2}{2g}$"}
:::

## La ecuación de Bernoulli

La carga total de una partícula fluida generalmente cambia a medida que la partícula se mueve. El siguiente teorema da las condiciones bajo las cuales se conserva la carga total.

:::richiamo{#continuita titolo="Ecuación de continuidad"}
En flujo constante e incompresible a través de un tubo de corriente, el caudal es el mismo en cada sección transversal:
$$
Q = A_1 v_1 = A_2 v_2 .
$$
Vea el capítulo sobre cinemática fluida, caudal y la ecuación de continuidad.
:::

::::teorema{#teorema-di-bernoulli titolo="La ecuación de Bernoulli"}
Considerar un fluido ideal (inviscid), incompresible de peso específico $\gamma$ en flujo constante con la gravedad como la única fuerza corporal. La carga total es entonces constante a lo largo de cada línea de trayectoria. Para dos puntos cualesquiera $1$ y $2$ en la misma línea de trayectoria,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} .
$$

El teorema relaciona elevación, presión y velocidad. Conocer dos determina el tercero para una carga total dada. Combinado con la ecuación de continuidad, que relaciona las velocidades con las áreas de la sección transversal, nos permite encontrar la presión en una sección de la presión en otra o determinar el caudal de una diferencia de presión medida. En flujo constante, las líneas de trayectoria coinciden con las líneas de corriente, y, por tanto, la altura total es constante a lo largo de cada línea de corriente.

::schema{acqua="1,2.4 4,2.8 7.4,4.8 10,5.4 10,4.5 7.4,3.9 4,1.9 1,1.5" linee="1,2.4 4,2.8 7.4,4.8 10,5.4;1,1.5 4,1.9 7.4,3.9 10,4.5;0,0 11,0" tratteggi="1,1.95 10,4.95;2.2,2.67 2.2,1.67;8.5,5.15 8.5,4.2" frecce="1.3,1.95,2.9,2.2,v_1;8.8,4.67,9.9,4.8,v_2" etichette="0.75,1.2,1;2.35,1.45,1';8.25,3.6,2;10.2,4.2,2';2.2,0.35,referencia" quote="1 0,1 1.95,z_1,-0.8;10 0,10 4.95,z_2,0.8" riferimento=0 titolo="Tubo de corriente entre las secciones $1$ y $2$. En el tiempo $dt$, las dos secciones avanzan hasta $1'$ y $2'$, respectivamente, y barren volúmenes iguales"}

:::dimostrazione
Se aplica el teorema del trabajo y la energía cinética al fluido contenido en un tubo de corriente elemental en torno a la trayectoria. En flujo constante, el cambio neto es equivalente a transferir una masa pequeña de la primera sección a la segunda.

Considerar un tubo de corriente centrado en la línea de ruta. En los puntos $1$ y $2$, tomar las secciones normales a la línea de trayectoria con las áreas $dA_1$ y $dA_2$, respectivamente. Durante el intervalo $dt$, el fluido en la primera sección se mueve una distancia $v_1\,dt$ a $1'$, y el fluido en la segunda se mueve una distancia $v_2\,dt$ a $2'$. Los volúmenes barridos son $dV_1 = v_1\,dA_1\,dt$ y $dV_2 = v_2\,dA_2\,dt$. Por la **ecuación de continuidad**, $v_1\,dA_1 = v_2\,dA_2$, y, por tanto, los volúmenes son iguales. Denota su valor común por $dV$. La masa correspondiente es $dm = \rho\,dV$.

La región entre $1'$ y $2$ pertenece a ambas configuraciones. Debido a que el flujo es constante, su velocidad y distribución de elevación son las mismas antes y después del desplazamiento. El cambio en la energía cinética es por tanto, el de una masa $dm$ que se mueve desde el volumen entre $1$ y $1'$ al volumen entre $2$ y $2'$:
$$
dE_c = \frac{1}{2}\,\rho\,dV\,(v_2^2 - v_1^2) .
$$

Ahora calcula el trabajo realizado por las fuerzas externas. El fluido aguas arriba ejerce una fuerza $p_1\,dA_1$ sobre la sección $1$ en la dirección del flujo, haciendo el trabajo $p_1\,dA_1\,v_1\,dt = p_1\,dV$. El fluido aguas abajo ejerce una fuerza $p_2\,dA_2$ sobre la sección $2$ opuesta al flujo, haciendo el trabajo $-p_2\,dV$. A lo largo del lado del tubo de corriente, la velocidad es tangente a la superficie. Para un fluido ideal, la presión proporciona la única fuerza superficial, y actúa normal a la superficie. Por tanto, estas fuerzas entregan cero potencia y no funcionan. La gravedad funciona igual al peso $\gamma\,dV$ veces la disminución de elevación, dando $-\gamma\,dV\,(z_2 - z_1)$.

Por el teorema de energía-trabajo, el cambio en la energía cinética es igual al trabajo total, por lo que
$$
\frac{1}{2}\,\rho\,dV\,(v_2^2 - v_1^2) = (p_1 - p_2)\,dV - \gamma\,dV\,(z_2 - z_1) .
$$
Dividir por $\gamma\,dV$ y usa $\gamma = \rho g$:
$$
\frac{v_2^2 - v_1^2}{2g} = \frac{p_1 - p_2}{\gamma} - (z_2 - z_1) .
$$
Recolectar los términos con el subíndice $1$ a la izquierda da el resultado indicado.
:::
::::

:::osservazione{#bernoulli-in-pressioni titolo="Formas alternativas de la ecuación de Bernoulli"}
Multiplicar la carga total por $\gamma$ da energía por unidad de volumen, y la relación se convierte en
$$
p_1 + \gamma z_1 + \frac{1}{2}\rho v_1^2 = p_2 + \gamma z_2 + \frac{1}{2}\rho v_2^2 ,
$$
La forma utilizada en física 1. Cada término tiene las dimensiones de la presión. El término $\dfrac{1}{2}\rho v^2$ se denomina *presión dinámica*. En hidráulica, la forma de la carga es preferible porque los tres términos son longitudes en metros. Se pueden leer en un dibujo de escala y comparar directamente con las diferencias de elevación en el sistema. Para un fluido en reposo, $v_1 = v_2 = 0$, y la ecuación se reduce a la **ley de presión hidrostática**.
:::

## Líneas piezométrica y de energía

La representación gráfica de la carga piezométrica y la carga total a lo largo del perfil de la tubería da dos líneas que muestran las condiciones de flujo en cada sección.

:::definizione{#piezometrica titolo="Línea piezométrica"}
La elevación de la **línea piezométrica** en cualquier sección es la carga piezométrica local $h = z + \dfrac{p}{\gamma}$. Su distancia vertical desde la línea central de la tubería es la carga $\dfrac{p}{\gamma}$ de presión. La línea se encuentra por encima de la línea central, donde la presión manométrica es positiva y por debajo de ella, donde la presión manométrica es negativa. En el depósito de suministro, la línea piezométrica coincide con el plano hidrostático de la carga, el plano horizontal a través de la superficie libre. La velocidad es insignificante allí y la presión manométrica en la superficie es cero.
:::

:::definizione{#linea-dei-carichi-totali titolo="Línea de energía"}
La elevación de la **línea de energía** en cada sección es la carga total $H$ del flujo. Se encuentra por encima de la línea piezométrica por la distancia vertical $\dfrac{v^2}{2g}$ porque la carga de velocidad es positiva. La ecuación de Bernoulli da una línea horizontal de grado de energía para un fluido ideal.
:::

:::osservazione{#lettura-delle-linee titolo="Interpretación de las líneas piezométrica y de energía"}
Las dos líneas proporcionan una alternativa gráfica para tabular las variables de flujo en cada sección.

- La separación vertical entre las líneas de energía y de grado hidráulico es $\dfrac{v^2}{2g}$, y, por tanto, las líneas más cercanas indican un flujo más lento. En una tubería de diámetro constante, el caudal es el mismo en cada sección. La altura de velocidad es, por tanto, constante y las dos líneas son paralelas.
- La distancia vertical entre la línea piezométrica y la línea central de la tubería es $\dfrac{p}{\gamma}$, medida en metros de agua.
- La velocidad a la que la línea de energía cae en la dirección del flujo es la pérdida de carga por unidad de longitud.
- Un cambio en el diámetro de la tubería cambia la altura de velocidad, produciendo un paso en la línea piezométrica. A una reducción de diámetro, la línea avanza hacia abajo a medida que el flujo se acelera y parte de la carga piezométrica se convierte en altura de velocidad.

::schema{acqua="0.2,0.6 2.4,0.6 2.4,9 0.2,9;15,0.6 18.4,0.6 18.4,5.4 15,5.4" solidi="0,0 2.6,0 2.6,0.6 0,0.6;0,0 0.2,0 0.2,9.6 0,9.6;2.4,0.6 2.6,0.6 2.6,3.65 2.4,3.65;2.4,4.35 2.6,4.35 2.6,9.6 2.4,9.6;14.8,0 18.6,0 18.6,0.6 14.8,0.6;14.8,0.6 15,0.6 15,3.65 14.8,3.65;14.8,4.35 15,4.35 15,6 14.8,6;18.4,0 18.6,0 18.6,6 18.4,6" pelo="0.2,2.4,9;15,18.4,5.4" condotte="2.6 4-15 4,0.7" piezometrica="2.6,9 2.7,8.55 15,5.4" energia="2.6,9 2.7,8.85 15,5.7" quote="8 4,8 7.19,p/γ,0;12 6.17,12 6.47,v²/2g,1.2" etichette="6.2,8.6,línea de energía;5.6,7,línea piezométrica;1.3,9.5,A;16.7,5.9,B" riferimento=0 titolo="En una tubería que conecta dos depósitos, la línea de energía desciende en el sentido del flujo. Su separación vertical respecto a la línea piezométrica es igual a la altura de velocidad"}
:::

:::attenzione
Cuando la línea piezométrica cae por debajo de la línea central de la tubería, la presión manométrica es negativa y la tubería opera por debajo de la presión atmosférica. Supongamos que una cresta de tubería se encuentra $2{,}00\,\mathrm{m}$ por encima de la superficie del depósito aguas arriba. Si la pérdida de carga en la cresta es $1{,}60\,\mathrm{m}$ y la carga de velocidad es $0{,}20\,\mathrm{m}$, la carga piezométrica con relación a la superficie del depósito es $-1{,}80\,\mathrm{m}$. Esto da una presión de presión manométrica de $\dfrac{p}{\gamma} = -3{,}80\,\mathrm{m}$, o una presión manométrica de $-37{,}3\,\mathrm{kPa}$. La presión absoluta sigue siendo positiva, pero también debe ser comprobada contra la presión de vapor para establecer si la tubería puede funcionar.
:::

## Flujo unidimensional y su factor de corrección

La ecuación de Bernoulli se aplica a lo largo de una línea de trayectoria. En la práctica, a menudo necesitamos describir todo el flujo a través de una sección transversal donde la velocidad varía de un punto a otro.

:::richiamo{#coefficiente-di-ragguaglio titolo="Factor de corrección de energía cinética"}
Sea $A$ el área de la sección transversal, $u$ la velocidad local y $v = \dfrac{Q}{A}$ la velocidad media. El coeficiente
$$
\alpha = \frac{1}{A\,v^3}\int_A u^3\,dA
$$
es igual a $1$ para un perfil de velocidad uniforme y excede $1$ para cualquier otro perfil. En tuberías circulares oscila entre $1{,}03$ y $1{,}10$ para flujo turbulento e igual a $2$ para flujo laminar completamente desarrollado. Vea el capítulo sobre cinemática fluida, caudal y la ecuación de continuidad.
:::

::::teorema{#bernoulli-per-correnti titolo="Ecuación de Bernoulli para el flujo unidimensional"}
Considerar el flujo constante de un fluido ideal incompresible con líneas de corriente rectas y paralelas o líneas de corriente de curvatura insignificante. La presión varía entonces hidrostáticamente a través de la sección. La suma $z + \dfrac{p}{\gamma}$ tiene el mismo valor $h$ en cada punto, y la carga total del flujo, definida como la velocidad de transporte de energía dividida por la velocidad de flujo en peso,
$$
H = h + \alpha\,\frac{v^2}{2g} = z + \frac{p}{\gamma} + \alpha\,\frac{v^2}{2g} ,
$$
tiene el mismo valor en dos secciones.

Podemos evaluar $z + \dfrac{p}{\gamma}$ en cualquier parte de la sección, por ejemplo en la línea central de la tubería o en la superficie libre de un canal, y obtener el mismo resultado. Para una tubería llena tomamos $\alpha = 1$. Las desviaciones de $1$ afectan a la altura de velocidad, que generalmente representa una pequeña fracción de la carga total en problemas de tubería. De aquí en adelante escribimos $H = z + \dfrac{p}{\gamma} + \dfrac{v^2}{2g}$, donde $v$ es la velocidad media.

:::dimostrazione
Las líneas de corriente son rectas y paralelas, y, por tanto, la aceleración normal a ellas es cero. En esa dirección, las fuerzas de gravedad y presión están en equilibrio tal como están en un fluido en reposo. Por la **ley de presión hidrostática**, la suma $z + \dfrac{p}{\gamma}$ es constante a través de la sección. Llama a este valor común $h$.

La velocidad de transporte de energía a través de la sección es la integral de la altura total local multiplicada por el caudal de peso a través del elemento $dA$, a saber $\gamma\,u\,dA$:
$$
P = \int_A \gamma\left(h + \frac{u^2}{2g}\right) u\,dA
= \gamma\,h\int_A u\,dA + \frac{\gamma}{2g}\int_A u^3\,dA .
$$
La primera integral es el caudal $Q = v A$. Por la definición del **factor de corrección**, el segundo es $\alpha\,v^3 A$, por lo que
$$
P = \gamma\,Q\,h + \frac{\gamma}{2g}\,\alpha\,v^3 A = \gamma\,Q\left(h + \alpha\,\frac{v^2}{2g}\right) .
$$
Dividir entre el caudal $\gamma Q$ de peso para obtener la expresión para $H$. Para un fluido ideal, **el teorema de Bernoulli** da una carga total constante a lo largo de cada línea de trayectoria. La potencia que entra en una sección sale a través de la otra, y, por tanto, $H$ es la misma en ambas.
:::
::::

## Flujos reales y pérdida de carga

En un fluido real, las tensiones de cizallamiento viscoso hacen un trabajo negativo, convirtiendo la energía mecánica en calor. Por tanto, la altura total disminuye en la dirección del flujo.

:::definizione{#perdita-di-carico titolo="Pérdida de carga"}
Sea $1$ y $2$ dos secciones de flujo, con $2$ aguas abajo de $1$. La diferencia
$$
\Delta H_{1,2} = H_1 - H_2
$$
es la **pérdida de carga** entre las secciones, medida en metros. Es la energía mecánica perdida por unidad de peso del fluido a lo largo de la trayectoria y convertida en calor por tensiones viscosas. La resistencia a lo largo de las paredes de un tramo recto de tubería produce una pérdida de carga *distribuida*, que se escribe $\Delta H = J L$. Aquí $L$ es la longitud de la tubería y el adimensional $J$ es el **gradiente hidráulico**. Una pérdida causada por una característica específica, como una entrada, curva o válvula, se denomina *local*. El capítulo sobre pérdidas de capital distribuidas y locales explica cómo calcular $J$ y los coeficientes de pérdida locales.
:::

::::teorema{#bernoulli-fluidi-reali titolo="Ecuación de Bernoulli para fluidos reales"}
Considerar el flujo constante y unidimensional de un fluido incompresible real. Tomar dos secciones $1$ y $2$, con $2$ aguas abajo de $1$. Entonces
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H_{1,2} ,
$$
Con $\Delta H_{1,2} \geq 0$.

Esta ecuación y la ecuación de continuidad proporcionan la base para resolver problemas que involucran tuberías completas. Dadas las elevaciones de superficie libre de dos depósitos y la relación entre la pérdida de carga y el caudal, la ecuación determina el caudal. Dada el caudal, determinar la presión en cada sección. Para una tubería que conecta dos depósitos con diferencia de elevación $12{,}00\,\mathrm{m}$ y pérdida de carga total $40\,\dfrac{v^2}{2g}$, se sigue que $\dfrac{v^2}{2g} = 0{,}30\,\mathrm{m}$, dando $v = 2{,}43\,\mathrm{m/s}$.

:::dimostrazione
Repetir el balance de energía de la demostración del **teorema de Bernoulli**, incluyendo ahora el trabajo de las fuerzas viscosas que ejercen el fluido circundante y las paredes sobre la superficie lateral. Déjese que $L_a$ denote esta obra sobre el intervalo $dt$. El teorema del trabajo y la energía cinética da entonces
$$
\gamma\,Q\,dt\,(H_2 - H_1) = L_a ,
$$
donde $\gamma\,Q\,dt$ es el peso del fluido que pasa a través. El ajuste $\Delta H_{1,2} = -\dfrac{L_a}{\gamma\,Q\,dt}$ produce la ecuación indicada.

Las tensiones de cizallamiento viscosas se oponen al movimiento relativo entre las capas de fluido. Su poder es por tanto negativo, y, por tanto, $L_a \leq 0$ y $\Delta H_{1,2} \geq 0$. La igualdad se mantiene solo para un fluido ideal.
:::
::::

:::attenzione
Siempre restar la pérdida de carga cuando se avanza hacia abajo, independientemente de la geometría de la tubería. Incluso en una tubería que se eleva, la carga total disminuye aguas abajo, aunque la carga piezométrica puede subir o bajar. Suponer que el flujo pasa de $z_1 = 2{,}00\,\mathrm{m}$, donde $\dfrac{p_1}{\gamma} = 28{,}542\,\mathrm{m}$ y $\dfrac{v_1^2}{2g} = 0{,}053\,\mathrm{m}$, a $z_2 = 6{,}50\,\mathrm{m}$, donde $\dfrac{p_2}{\gamma} = 21{,}407\,\mathrm{m}$ y $\dfrac{v_2^2}{2g} = 0{,}408\,\mathrm{m}$. Las cargas totales son $H_1 = 30{,}595\,\mathrm{m}$ y $H_2 = 28{,}315\,\mathrm{m}$, y, por tanto, la pérdida es $2{,}28\,\mathrm{m}$. El flujo va desde la sección $1$ a la sección $2$ aunque la elevación aumenta.
:::

## Piezómetros y tubo de Pitot

Dos instrumentos miden las líneas de grado punto por punto. Se diferencian en la orientación de la apertura de presión con respecto al flujo.

:::definizione{#piezometro titolo="Piezómetro"}
Un **piezómetro** es un tubo transparente abierto a la atmósfera y conectado perpendicular al flujo a través de un nivel de golpeteo con la pared interna del tubo. El líquido sube hasta que la presión en la base de la columna es igual a la presión de flujo local. Por tanto, el nivel de líquido marca la carga piezométrico $h = z + \dfrac{p}{\gamma}$ de la sección. Un piezómetro localiza así directamente un punto en la línea de pendiente hidráulica. A altas presiones, la columna requerida es impracticablemente alta y, por tanto, se usa un manómetro. A presiones manométricas negativas, un piezómetro aspiraría aire y, por tanto, se usa un manómetro diferencial.
:::

::::teorema{#tubo-di-pitot titolo="Tubo Pitot"}
Consideremos un tubo abierto sumergido en un flujo de velocidad $v$, con su abertura sumergida orientada aguas arriba y el otro extremo abierto a la atmósfera. El líquido en el tubo está en reposo. El fluido que llega a la abertura se detiene en un punto llamado *punto de estancamiento*. El nivel de líquido en el tubo por tanto excede el nivel piezométrico en la misma sección por
$$
\Delta = \frac{v^2}{2g} ,
\qquad\text{de donde se obtiene}\qquad
v = \sqrt{2 g\,\Delta} .
$$

Un tubo Pitot mide así la velocidad local desde una diferencia de altura. Un piezometro y un tubo Pitot juntos dan lecturas simultaneas de la carga piezometrica y la carga total. En el flujo por tuberías, ambos dispositivos se combinan en un *tubo de Pitot estático*. Su abertura frontal y los grifos de presión laterales se conectan a las extremidades opuestas de un manómetro diferencial. Una diferencia de $\Delta = 0{,}22\,\mathrm{m}$ en el nivel de agua da $v = \sqrt{2 \cdot 9{,}81 \cdot 0{,}22} = 2{,}08\,\mathrm{m/s}$.

::schema{nodi="M,0.6,2,-;N,12.4,2,-" condotte="M-N,0.7" linee="4.6,2.35 4.6,5.1;5.2,2.35 5.2,5.1;8.2,6.1 8.2,1.9 7.2,1.9;7.6,6.1 7.6,2.1 7.2,2.1" frecce="1.2,2,2.8,2,v" quote="10.6 4.3,10.6 5.3,Δ,0.9" etichette="4.75,1.25,P;3.8,5.5,piezómetro;8,6.5,Pitot" piezometrica="3.6,4.3 11.6,4.3" energia="3.6,5.3 11.6,5.3" riferimento=0 titolo="Un piezómetro y un tubo de Pitot en la misma sección. La diferencia entre los dos niveles de líquido es la altura de velocidad"}

:::dimostrazione
Aplicar **el teorema de Bernoulli** a lo largo de la línea de flujo que termina en el punto de estancamiento $A$, desde un punto aguas arriba $P$ lo suficientemente lejos como para que el flujo no se perturbe hasta el punto $A$ en sí. Los dos puntos tienen la misma elevación $z$. La velocidad a $P$ es $v$, mientras que a $A$ es cero, dando
$$
z + \frac{p_P}{\gamma} + \frac{v^2}{2g} = z + \frac{p_A}{\gamma} ,
$$
$\dfrac{p_A - p_P}{\gamma} = \dfrac{v^2}{2g}$. En ambos tubos el líquido está en reposo, y, por tanto, por la **ley de presión hidrostática** la superficie del líquido en cada tubo está en la elevación $z + \dfrac{p}{\gamma}$ asociada con su grifo. La diferencia de nivel es, por tanto, $\dfrac{p_A - p_P}{\gamma}$ o $\dfrac{v^2}{2g}$. Resolver para $v$ da el resultado indicado.
:::
::::

## Caudalímetros de presión diferencial

Una constricción acelera el flujo y, por la ecuación de Bernoulli, baja su carga piezométrica. La diferencia entre los niveles en dos tomas de presión puede usarse para medir el caudal.

:::richiamo{#manometro-differenziale titolo="Manómetro diferencial"}
Un manómetro diferencial de $U$ tubos conecta dos tomas de presión en un líquido de peso específico $\gamma$. El manómetro contiene un líquido inmiscible de peso específico $\gamma_m > \gamma$. Si $\Delta$ es la diferencia de elevación de las dos interfaces, la diferencia de carga piezométrica entre las tomas es
$$
h_1 - h_2 = \Delta\left(\frac{\gamma_m}{\gamma} - 1\right) ,
$$
independientemente de la inclinación de la tubería o las elevaciones de los grifos. Para el mercurio, $\dfrac{\gamma_m}{\gamma} = 13{,}6$, y, por tanto, el factor es $12{,}6$. Vea el capítulo sobre propiedades de los fluidos y estática de fluidos.
:::

::::teorema{#tubo-di-venturi titolo="venturímetro"}
Considerar un medidor instalado en una tubería de área de sección transversal $A_1 > A_2$. Consiste en una sección convergente, una garganta de área $A_2$ y una sección divergente, y transporta un flujo constante de un fluido incompresible ideal. Si $\Delta h = h_1 - h_2$ es la diferencia de carga piezométrica entre la sección aguas arriba y la garganta, el caudal es
$$
Q = \frac{A_2}{\sqrt{1 - \left(\dfrac{A_2}{A_1}\right)^2}}\;\sqrt{2 g\,\Delta h} .
$$

El caudal se deriva de una diferencia de nivel medida, utilizando dos piezómetros cuando la presión lo permite o un manómetro diferencial de otro modo. La fórmula no contiene ninguna elevación de sección, y, por tanto, el medidor Venturi funciona en tuberías horizontales, verticales e inclinadas por igual. Para $D_1 = 200\,\mathrm{mm}$, $D_2 = 100\,\mathrm{mm}$ y $\Delta h = 0{,}85\,\mathrm{m}$, el resultado es $Q = 33{,}1\,\mathrm{L/s}$.

::schema{acqua="0,0.6 3,0.6 4.4,0.3 6,0.3 7.4,0.6 11,0.6 11,-0.6 7.4,-0.6 6,-0.3 4.4,-0.3 3,-0.6 0,-0.6" linee="0,0.6 3,0.6 4.4,0.3 6,0.3 7.4,0.6 11,0.6;0,-0.6 3,-0.6 4.4,-0.3 6,-0.3 7.4,-0.6 11,-0.6;1.5,0.6 1.5,3.6 2.1,3.6 2.1,0.6;5,0.3 5,2.9 5.6,2.9 5.6,0.3" tratteggi="1.5,0 1.5,0.6;5,0 5,0.3;0,0 11,0;2.1,3.6 7.4,3.6;5.6,2.9 7.4,2.9" etichette="1.2,-0.95,1;4.7,-0.95,2;1.1,1.6,D_1;4.6,1.3,D_2" quote="6.9 2.9,6.9 3.6,Δh,0.45" riferimento=0 titolo="En un venturímetro, la garganta acelera el flujo y reduce la altura piezométrica en $\Delta h$"}

:::dimostrazione
Por la **ecuación de continuidad**, $v_1 A_1 = v_2 A_2 = Q$, dando $v_1 = \dfrac{Q}{A_1}$ y $v_2 = \dfrac{Q}{A_2}$. El flujo en ambas secciones es unidimensional, y, por tanto, se aplica el **teorema de Bernoulli para el flujo unidimensional** con $\alpha = 1$:
$$
h_1 + \frac{v_1^2}{2g} = h_2 + \frac{v_2^2}{2g} .
$$
Sustituyendo las velocidades da
$$
\Delta h = h_1 - h_2 = \frac{Q^2}{2g}\left(\frac{1}{A_2^2} - \frac{1}{A_1^2}\right)
= \frac{Q^2}{2g\,A_2^2}\left(1 - \left(\frac{A_2}{A_1}\right)^2\right) .
$$
Dado que $A_2 < A_1$, el factor $1 - \left(\dfrac{A_2}{A_1}\right)^2$ es positivo. La resolución de $Q$ da el resultado.
:::
::::

:::osservazione{#diaframma titolo="Placa de orificio y coeficiente de descarga"}
Una placa de orificios es un disco perforado instalado entre dos bridas de tubería, con grifos de presión aguas arriba y aguas abajo del disco. Cuesta menos que un Venturi, pero disipa mucha más energía porque el chorro se contrae más allá del orificio y luego se expande abruptamente. La fórmula de descarga tiene la misma forma que para un medidor Venturi, multiplicado por un **coeficiente de descarga** $C$ que tiene en cuenta la contracción y disipación del chorro:
$$
Q = C\,\frac{A_2}{\sqrt{1 - \left(\dfrac{A_2}{A_1}\right)^2}}\;\sqrt{2 g\,\Delta h} .
$$
El coeficiente se determina experimentalmente y depende de la relación de diámetro y el número de Reynolds. Los estándares para caudalímetros de presión diferencial dan valores de coeficiente y su rango de aplicabilidad. Los valores típicos son respecto a $0{,}98$ para un medidor Venturi y $0{,}60$ para una placa de orificios. Cuando un problema no da ningún coeficiente, tome $C = 1$ y trate el medidor como ideal.
:::

## Descarga del depósito y tuberías que conectan los depósitos

La ecuación de Bernoulli también se aplica cuando una sección es la superficie libre de un depósito, donde la presión manométrica es cero y la velocidad es insignificante.

::::teorema{#efflusso-da-un-serbatoio titolo="Caudal de un depósito de carga constante"}
Considerar un gran depósito abierto a la atmósfera con su nivel mantenido constante. El líquido sale a través de una boquilla convergente corta del área $A$ a una profundidad $h$ por debajo de la superficie libre. Si las pérdidas de carga son insignificantes, la velocidad de salida y el caudal son
$$
v = \sqrt{2 g h} ,
\qquad
Q = A\,\sqrt{2 g h} .
$$

La velocidad de salida es igual a la velocidad que adquiere un objeto que cae a través de una altura $h$ en un vacío, independientemente de la densidad del líquido. Usar esta fórmula para encontrar el caudal de una salida inferior, el rango de un chorro o la velocidad de salida de una boquilla. Por ejemplo, una boquilla convergente de diámetro $60\,\mathrm{mm}$ a una profundidad $4{,}50\,\mathrm{m}$ suministra $26{,}6\,\mathrm{L/s}$. Si la abertura se corta en una pared delgada, el chorro se contrae y la descarga real es menor, y, por tanto, se necesita un coeficiente de descarga. Vea el capítulo sobre el orificio y el flujo de vertedero.

::schema{acqua="0.2,0.5 5,0.5 5,7.5 0.2,7.5;5,1.1 6.1,1.1 6.1,1.7 5,1.7" solidi="0,0 5.2,0 5.2,0.5 0,0.5;0,0 0.2,0 0.2,8 0,8;5,0.5 5.2,0.5 5.2,1.1 5,1.1;5,1.7 5.2,1.7 5.2,8 5,8" pelo="0.2,5,7.5" linee="5.2,1.1 6.1,1.25 6.1,1.55 5.2,1.7" frecce="6.3,1.4,7.5,1.4,v" quote="2.6 1.4,2.6 7.5,h,0" etichette="2.6,8,superficie libre" riferimento=0 titolo="Descarga a través de una boquilla convergente a una profundidad $h$. La carga total en la superficie libre se convierte en altura de velocidad"}

:::dimostrazione
Tomar el dato a través del eje de la boquilla y aplicar **el teorema de Bernoulli** entre un punto $S$ en la superficie libre y la sección de salida $U$. En $S$ la elevación es $h$, la presión manométrica es cero y la velocidad es insignificante. La sección transversal del depósito es mucho mayor que la abertura, y, por tanto, por la **ecuación de continuidad**, la velocidad de la superficie libre que cae es menor en la misma proporción. En $U$ la elevación es cero. El chorro está expuesto a la atmósfera, y, por tanto, la presión manométrica también es cero. Así pues
$$
h + 0 + 0 = 0 + 0 + \frac{v^2}{2g} ,
$$
$v = \sqrt{2 g h}$. El caudal se deduce de la definición $Q = A v$.
:::
::::

:::osservazione{#condotta-tra-due-serbatoi titolo="Tubería que conecta dos depósitos"}
Una tubería conecta dos depósitos de nivel constante con una diferencia $\Delta z$ entre sus elevaciones de superficie libre. Aplicar la ecuación de Bernoulli para un fluido real entre las dos superficies libres. En ambas superficies la presión manométrica es cero y la velocidad es insignificante. Las cargas totales por tanto igualan las elevaciones superficiales, dando
$$
\Delta z = \Delta H_{1,2} .
$$
La diferencia de elevación total se consume por pérdidas de carga. Escribir la pérdida total como $\Delta H = K\,\dfrac{v^2}{2g}$, donde $K$ es la suma de los coeficientes de pérdida distribuidos y locales. Luego $\dfrac{v^2}{2g} = \dfrac{\Delta z}{K}$, de la que siguen la velocidad y el caudal. Si la tubería se descarga a la atmósfera, la altura de velocidad en la salida permanece en la balanza. La diferencia de elevación entre la superficie libre y la línea central de salida es entonces $\dfrac{v^2}{2g} + \Delta H$. El capítulo sobre tuberías largas y sistemas de bombeo cubre el diseño de estas tuberías.
:::

## Cavitación y el límite de aspiración

La línea piezométrica puede caer por debajo de la línea central de la tubería, pero solo hasta un punto. Por debajo de una cierta presión, el líquido comienza a vaporizarse.

:::definizione{#tensione-di-vapore titolo="Presión de vapor"}
La **presión de vapor** de un líquido $p_v$ es la presión absoluta a la que sus fases líquida y vapor están en equilibrio a la temperatura en cuestión. Si la presión absoluta en cualquier parte del flujo cae a $p_v$, el líquido se vaporiza y se forman burbujas de vapor. Para el agua en $20\,^\circ\mathrm{C}$, la presión de vapor es $p_v = 2{,}34\,\mathrm{kPa}$, equivalente a $\dfrac{p_v}{\gamma} = 0{,}24\,\mathrm{m}$ de agua. La presión de vapor aumenta rápidamente con la temperatura. La presión atmosférica a nivel del mar es de $101{,}3\,\mathrm{kPa}$, equivalente a $10{,}33\,\mathrm{m}$ de agua.
:::

:::osservazione{#cavitazione titolo="Cavitación"}
Las burbujas formadas en la región de baja presión viajan con el flujo y colapsan rápidamente cuando alcanzan una región de mayor presión. Este proceso, llamado **cavitación**, causa ruido, vibración, descarga reducida y erosión de las superficies metálicas. Las burbujas que se derrumban contra una pared generan presiones locales muy altas. Comprobar las ubicaciones donde la línea piezométrica es más baja en relación con la línea central de la tubería, como la cresta de un sifón, la entrada de una bomba o la garganta de un medidor Venturi.
:::

:::osservazione{#altezza-di-aspirazione titolo="Límite de aspiración"}
Para una bomba en elevación $z_a$ por encima de la superficie libre de su depósito de suministro, la elevación y las pérdidas de la línea de succión reducen la carga disponible en la entrada. Escribir el balance de energía en presiones absolutas entre la superficie libre y la entrada de la bomba da
$$
\frac{p_{\mathrm{abs}}}{\gamma} = \frac{p_{\mathrm{atm}}}{\gamma} - z_a - \frac{v^2}{2g} - \Delta H .
$$
La condición $\dfrac{p_{\mathrm{abs}}}{\gamma} > \dfrac{p_v}{\gamma}$ por tanto da
$$
z_a < \frac{p_{\mathrm{atm}}}{\gamma} - \frac{p_v}{\gamma} - \frac{v^2}{2g} - \Delta H ,
$$
y la elevación limitante teórica es $10{,}33 - 0{,}24 = 10{,}09\,\mathrm{m}$ para el agua a $20\,^\circ\mathrm{C}$ al nivel del mar. La pérdida de carga, la velocidad y el margen especificado por el fabricante de la bomba reducen la elevación permitida a unos pocos metros. El capítulo sobre tuberías largas y sistemas de bombeo analiza el margen requerido en la entrada de la bomba, conocido como la carga de succión positiva neta requerida.

::schema{acqua="0.2,0.5 4.6,0.5 4.6,3 0.2,3" solidi="0,0 4.8,0 4.8,0.5 0,0.5;0,0 0.2,0 0.2,3.4 0,3.4;4.6,0 4.8,0 4.8,3.4 4.6,3.4" pelo="0.2,4.6,3" condotte="2.4 1.2-2.4 7.2-7.2 7.2,0.55" pompa="7.9,7.2,P" quote="1.2 3,1.2 7.2,z_a,0;6 2.45,6 7.2,p/γ,0" piezometrica="0.2,3 2.4,2.8 7.2,2.4" etichette="5.8,1.8,línea piezométrica;4.6,7.9,tubería de aspiración" riferimento=0 titolo="En la tubería de aspiración, la línea piezométrica cae por debajo de la línea central. La presión en la entrada de la bomba es la más baja del sistema"}
:::
