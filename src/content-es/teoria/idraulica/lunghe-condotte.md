---
titolo: "Conducciones largas y sistemas de bombeo"
sommario: "Modelo de conducciones largas, cálculo del caudal y dimensionamiento de la conducción entre dos depósitos, trazado de la línea piezométrica, comprobación de las presiones a lo largo del perfil de la tubería, altura manométrica y potencia de una bomba, punto de funcionamiento y altura máxima de aspiración."
---

## Modelo de las conducciones largas

Un tubo presurizado que conecta dos depósitos disipa energía a través del rozamiento a lo largo de su longitud, a través de la resistencia local en las curvas, los dispositivos de control y los extremos del tubo, y a través de la altura de velocidad arrastrada por el agua en la salida. Cuando la tubería es muy larga en comparación con su diámetro, domina la primera contribución y el cálculo simplifica.

:::definizione{#lunga-condotta titolo="Conducción larga"}
Una tubería presurizada se trata como una **tubería larga** cuando solo se retiene la pérdida de carga de fricción en el balance de carga y se descuidan las pérdidas menores y las cargas de velocidad. Bajo esta suposición, las cargas totales y piezométricas coinciden en cada sección,
$$
H = z + \frac{p}{\gamma} + \frac{v^2}{2g} \simeq z + \frac{p}{\gamma} = h ,
$$
así que la línea de energía y la línea piezométrica coinciden a lo largo de una recta de pendiente $J$. El modelo utiliza solo dos variables, descarga $Q$ y diámetro $D$, para analizar la red de agua, las tuberías de transmisión y las líneas de descarga de la bomba que se extienden por cientos o miles de metros.

::schema{acqua="0,4.4 1.8,4.4 1.8,2.6 0,2.6;10.2,1.4 12,1.4 12,-0.2 10.2,-0.2" solidi="0,2.3 1.8,2.3 1.8,2.6 0,2.6;10.2,-0.5 12,-0.5 12,-0.2 10.2,-0.2" nodi="A,1.8,3,-;U,10.2,0.6,-" condotte="A-U,0.18,D" pelo="0,1.8,4.4,aguas arriba;10.2,12,1.4,aguas abajo" piezometrica="1.8,4.4 10.2,1.4" tratteggi="1.8,4.4 13,4.4;10.2,1.4 13,1.4" quote="13 4.4,13 1.4,Δz" etichette="5.3,3.75,línea piezométrica;6,0.95,L" titolo="Tubería larga entre dos depósitos: la línea piezométrica une las superficies libres y su pendiente es el gradiente de energía $J$"}
:::

:::osservazione{#quando-vale-lo-schema titolo="Cuando se aplica el modelo"}
Comparar los dos grupos de términos examinando los coeficientes que multiplican la altura de velocidad. La pérdida por fricción es $\lambda\,\dfrac{L}{D}\,\dfrac{v^2}{2g}$ y la suma de las pérdidas menores a lo largo de la ruta es $\left(\sum \xi\right)\dfrac{v^2}{2g}$, y, por tanto, el modelo es aplicable cuando:
$$
\lambda\,\frac{L}{D} \gg \sum \xi + 1 ,
$$
donde $\sum \xi$ incluye los dispositivos de entrada, de pliegues y de control, y el término $1$ permite la pérdida de velocidad en la salida. Con $\lambda \simeq 0{,}02$, el lado izquierdo es $20$ para $\dfrac{L}{D} = 1000$ y $200$ para $\dfrac{L}{D} = 10\,000$, mientras que el lado derecho permanece de orden unitario. Para un tubo de longitud $800\,\mathrm{m}$ con $D = 400\,\mathrm{mm}$, $\lambda = 0{,}023$, una entrada, dos curvas y una salida, el resultado es $\lambda\,\dfrac{L}{D} = 46$ y $\sum \xi + 1 = 2{,}1$. El modelo de tubería larga predice entonces un caudal respecto a $2\,\%$ más alta que el equilibrio completo.
:::

:::attenzione
El modelo no se aplica a tuberías cortas. Para una longitud de $25\,\mathrm{m}$ con $D = 300\,\mathrm{mm}$ y $\lambda = 0{,}025$, el resultado es $\lambda\,\dfrac{L}{D} = 2{,}08$, mientras que la entrada, dos curvas, una válvula de compuerta completamente abierta y la salida dan $\sum \xi + 1 = 2{,}3$. Las pérdidas menores exceden las pérdidas por fricción, y, por tanto, cada una debe ser incluida. Las conexiones cortas entre los tanques y las líneas de succión de la bomba siempre requieren el equilibrio completo.
:::

## Relaciones de resistencia al flujo

Los cálculos de tubería larga utilizan las leyes de resistencia para tuberías presurizadas. Aquí se dan los formularios requeridos.

:::richiamo{#darcy-weisbach titolo="Ecuación de Darcy-Weisbach"}
Para un tubo circular de diámetro $D$ que lleva flujo a velocidad media $v$, el gradiente de energía es
$$
J = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} ,
$$
donde el factor de rozamiento $\lambda$ se obtiene de la ecuación de Colebrook-White,
$$
\frac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(\frac{2{,}51}{Re\sqrt{\lambda}} + \frac{\varepsilon}{3{,}71\,D}\right) ,
$$
con $Re = \dfrac{v D}{\nu}$ y rugosidad absoluta de la pared $\varepsilon$. Véase el capítulo sobre fricción y pérdidas menores de carga.
:::

:::richiamo{#formule-monomie titolo="Ecuación de Gauckler-Strickler"}
En un flujo turbulento completamente brusco, el gradiente de energía también se puede calcular a partir de la ley de potencia
$$
v = k_s\,R^{\frac{2}{3}}\,J^{\frac{1}{2}} ,
$$
donde $R$ es el radio hidráulico y $k_s$ es el coeficiente de rugosidad en $\mathrm{m^{1/3}/s}$, que depende solo del material de la pared. Véase el capítulo sobre fricción y pérdidas menores de carga.
:::

## Ecuación de las conducciones largas

::::teorema{#equazione-della-lunga-condotta titolo="Ecuación de las conducciones largas"}
Se deben conectar dos depósitos grandes, con superficies libres en las elevaciones $z_1$ y $z_2$ donde $z_1 > z_2$, mediante una tubería de longitud $L$ y diámetro constante $D$. Para un flujo constante e incompresible bajo los supuestos de tubería larga,
$$
z_1 - z_2 = J\,L .
$$
La diferencia total en elevaciones de superficie libre se disipa por tanto, por fricción, y, por tanto, el gradiente de energía se conoce antes de que se haya determinado el caudal:
$$
J = \frac{z_1 - z_2}{L} .
$$

:::dimostrazione
Escribir el balance total de carga entre las dos superficies libres, donde se conocen todos los términos excepto la pérdida de carga.

Tomar la sección $1$ en la superficie libre del depósito aguas arriba y la sección $2$ en la del depósito aguas abajo, midiendo las elevaciones desde un dato horizontal. Se utilizan presiones de calibre, y, por tanto, $p_1 = p_2 = 0$ en ambas superficies libres. Los depósitos tienen grandes áreas superficiales y, por tanto, las velocidades a las que las superficies caen o se elevan son insignificantes y $v_1 = v_2 = 0$. Las cargas totales son por consiguiente $H_1 = z_1$ y $H_2 = z_2$.

Entre las dos secciones, la ecuación de Bernoulli para el flujo real da $H_1 = H_2 + \Delta H$, donde $\Delta H$ es la pérdida total de carga. En el modelo de tubería larga, la pérdida total consiste solo en fricción, y, por tanto, $\Delta H = J L$. Sustituyendo los tres valores da $z_1 = z_2 + J L$, por tanto, $z_1 - z_2 = J L$.
:::
::::

:::definizione{#resistenza-della-condotta titolo="Resistencia hidráulica de una tubería"}
Sustituyendo $v = \dfrac{4Q}{\pi D^2}$ en la ecuación de Darcy-Weisbach da
$$
J = \frac{\lambda}{D}\,\frac{1}{2g}\,\frac{16\,Q^2}{\pi^2 D^4} = \frac{8\,\lambda\,Q^2}{\pi^2 g\,D^5} ,
$$
Así que la pérdida a lo largo de toda la tubería se puede escribir como $\Delta H = r\,Q^2$, con
$$
r = \frac{8\,\lambda\,L}{g\,\pi^2 D^5} ,
$$
llamada **resistencia hidráulica** de la tubería y medida en $\mathrm{s^2/m^5}$. La forma $\Delta H = r Q^2$ se utiliza para sistemas de tuberías y puntos de operación de bombas porque combina longitud, diámetro y rugosidad en una cantidad. Con la fórmula de Gauckler-Strickler la resistencia es $r = \dfrac{10{,}29\,L}{k_s^2\,D^{\frac{16}{3}}}$. Usar esta forma cuando la rugosidad de la pared se especifica por $k_s$. Para $L = 1000\,\mathrm{m}$, $D = 250\,\mathrm{mm}$ y $\lambda = 0{,}025$, el resultado es $r = 2115\,\mathrm{s^2/m^5}$, y, por tanto, un caudal de $Q = 90\,\mathrm{L/s}$ requiere una carga de $\Delta H = 2115 \cdot 0{,}090^2 = 17{,}1\,\mathrm{m}$.
:::

:::osservazione{#dipendenza-dal-diametro titolo="La influencia del diámetro"}
La resistencia $r$ es proporcional a $D^{-5}$, y, por tanto, a pérdida fija de carga de caudal es muy sensible al diámetro. Aumentando el diámetro de $250\,\mathrm{mm}$ a $300\,\mathrm{mm}$, un aumento en $D$ de $20\,\%$, cambia la pérdida por un factor de $\left(\dfrac{250}{300}\right)^5 = 0{,}40$, reduciéndola a menos de la mitad de su valor original. Esta dependencia explica tanto la elección de un diámetro de la tubería económico como el efecto de incrustación, que reduce $D$ y aumenta $\varepsilon$ al mismo tiempo.
:::

## Cálculo del caudal de una conducción

En un cálculo de capacidad se conocen las propiedades $L$, $D$ y $\varepsilon$ de la tubería, como es la diferencia de elevación. Lo desconocido es el caudal que llevará la tubería.

:::osservazione{#verifica titolo="Cálculo de la capacidad"}
La diferencia de altura da inmediatamente $J = \dfrac{z_1 - z_2}{L}$. Si se especifica el factor de rozamiento $\lambda$, resuelva la ecuación de Darcy-Weisbach directamente para la velocidad,
$$
v = \sqrt{\frac{2 g D J}{\lambda}} ,
\qquad
Q = v\,\frac{\pi D^2}{4} ,
$$
y luego calcular el número de Reynolds $Re = \dfrac{v D}{\nu}$ para comprobar el régimen supuesto. Si en cambio $\lambda$ debe ser obtenido de Colebrook-White, las dos incógnitas $v$ y $\lambda$ satisfacen dos ecuaciones simultáneas:
$$
\begin{cases}
v = \sqrt{\dfrac{2 g D J}{\lambda}} \\[8pt]
\dfrac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(\dfrac{2{,}51}{Re\sqrt{\lambda}} + \dfrac{\varepsilon}{3{,}71\,D}\right)
\end{cases}
$$
:::

::::teorema{#verifica-diretta titolo="Cálculo directo de la capacidad de una tubería"}
Suponer que se conocen $D$, $J$, $\varepsilon$ y $\nu$. El producto $Re\sqrt{\lambda}$ puede ser encontrado entonces sin encontrar primero el caudal:
$$
Re\,\sqrt{\lambda} = \frac{D}{\nu}\,\sqrt{2 g D J} ,
$$
La ecuación de Colebrook-White da $\lambda$ en un solo paso, y la velocidad sigue de $v = \sqrt{\dfrac{2 g D J}{\lambda}}$.

:::dimostrazione
Resolver la ecuación de Darcy-Weisbach para la velocidad da $v\sqrt{\lambda} = \sqrt{2 g D J}$. Multiplicar ambos lados por $\dfrac{D}{\nu}$ da
$$
Re\,\sqrt{\lambda} = \frac{v D}{\nu}\,\sqrt{\lambda} = \frac{D}{\nu}\,\sqrt{2 g D J} ,
$$
donde el lado derecho consiste enteramente en cantidades conocidas. En la ecuación de Colebrook-White, el desconocido $\lambda$ aparece a la izquierda y a la derecha solo en el producto $Re\sqrt{\lambda}$. Por tanto, se conoce el lado derecho, y, por tanto, $\dfrac{1}{\sqrt{\lambda}}$ se puede calcular directamente.
:::
::::

:::esempio{titolo="Caudal en una tubería dada"}
Dos depósitos con una diferencia de elevación $18\,\mathrm{m}$ están conectados por una tubería con $1200\,\mathrm{m}$, $D = 300\,\mathrm{mm}$ y $\varepsilon = 0{,}25\,\mathrm{mm}$. El gradiente de energía es $J = \dfrac{18}{1200} = 0{,}015$. Entonces
$$
Re\sqrt{\lambda} = \frac{0{,}300}{10^{-6}}\sqrt{2 \cdot 9{,}81 \cdot 0{,}300 \cdot 0{,}015} = 3 \cdot 10^{5} \cdot 0{,}2971 = 8{,}91 \cdot 10^{4} ,
$$
$$
\frac{1}{\sqrt{\lambda}} = -2\log_{10}\!\left(2{,}82\cdot 10^{-5} + 2{,}25\cdot 10^{-4}\right) = 7{,}19 ,
\qquad
\lambda = 0{,}0193 .
$$
Por tanto, $v = \sqrt{\dfrac{0{,}0883}{0{,}0193}} = 2{,}14\,\mathrm{m/s}$ y $Q = 2{,}14 \cdot 0{,}0707 = 0{,}151\,\mathrm{m^3/s}$, o $151\,\mathrm{L/s}$. El número de Reynolds es $6{,}4 \cdot 10^{5}$, lo que confirma el flujo turbulento como lo requiere la ecuación de Colebrook-White.
:::

:::osservazione{#iterazione-su-lambda titolo="Cuando la iteración es necesaria"}
Si se especifican el caudal y el diámetro, se conoce el número de Reynolds, pero $\lambda$ aparece en ambos miembros de la ecuación de Colebrook-White. Usar aproximaciones sucesivas: comience con $\lambda_0 = 0{,}02$, evaluar el lado derecho, obtener $\lambda_1$ y repetir. Debido al logaritmo, la dependencia de $\lambda$ es débil y el procedimiento converge en tres o cuatro pasos. Detener cuando los valores sucesivos difieren en menos de $10^{-4}$.
:::

## Selección del diámetro de una tubería

En un cálculo de diseño se especifican el caudal requerido, la diferencia de elevación disponible y la longitud de la tubería. Lo desconocido es el diámetro.

::::teorema{#progetto-del-diametro titolo="Diámetro de diseño"}
Se dan $Q$, $L$, y la carga $\Delta H = z_1 - z_2$ disponible. De la ecuación de Darcy-Weisbach el diámetro es
$$
D = \left(\frac{8\,\lambda\,L\,Q^2}{\pi^2 g\,\Delta H}\right)^{\frac{1}{5}} ,
$$
y de la ecuación de Gauckler-Strickler, dado que $J = \dfrac{\Delta H}{L}$,
$$
D = \left(\frac{10{,}29\;Q^2}{k_s^2\,J}\right)^{\frac{3}{16}} .
$$

:::dimostrazione
La primera expresión sigue resolviendo para $D$ en la relación $\Delta H = \dfrac{8\lambda L Q^2}{\pi^2 g D^5}$.

Para el segundo, comience desde $v = k_s R^{\frac{2}{3}} J^{\frac{1}{2}}$ con $R = \dfrac{D}{4}$ para un tubo circular completo, dando $J = \dfrac{v^2}{k_s^2}\left(\dfrac{4}{D}\right)^{\frac{4}{3}}$. Sustitución de $v = \dfrac{4Q}{\pi D^2}$
$$
J = \frac{16\,Q^2}{\pi^2 D^4\,k_s^2}\cdot\frac{4^{\frac{4}{3}}}{D^{\frac{4}{3}}} = \frac{16 \cdot 4^{\frac{4}{3}}}{\pi^2}\;\frac{Q^2}{k_s^2\,D^{\frac{16}{3}}} ,
$$
y dado que $\dfrac{16 \cdot 4^{\frac{4}{3}}}{\pi^2} = 10{,}29$, se sigue que $J = \dfrac{10{,}29\,Q^2}{k_s^2\,D^{\frac{16}{3}}}$. Resolver para $D$ da el exponente $\dfrac{3}{16}$.
:::
::::

:::osservazione{#diametri-commerciali titolo="Diámetro normalizado y carga residual"}
El diámetro de diseño calculado generalmente cae entre tamaños en la producción. Elegir el **diámetro comercial de tubería inmediatamente superior** de la serie $100$, $150$, $200$, $250$, $300$, $400$, $500\,\mathrm{mm}$. En el diámetro mayor, la pérdida real es menor que la carga disponible. La **carga residual** $\Delta H_{\mathrm{disp}} - \Delta H_{\mathrm{ef}}$ puede disiparse en una válvula de control en el extremo aguas abajo o aceptarse como una presión de suministro más alta. Con el siguiente diámetro más pequeño, la carga requerida excedería la diferencia de elevación y, por tanto, la tubería no llevaría el caudal especificado. El espesor de la pared se elige para la presión de funcionamiento máxima y el material, como se discute en los cursos sobre diseño hidráulico.
:::

:::esempio{titolo="Dimensionamiento mediante una ley potencial"}
Un tubo de hierro fundido revestido con $k_s = 90\,\mathrm{m^{1/3}/s}$ debe llevar $Q = 80\,\mathrm{L/s}$ sobre $L = 2000\,\mathrm{m}$ con una diferencia de elevación de $30\,\mathrm{m}$. El resultado es $J = 0{,}015$ y
$$
D = \left(\frac{10{,}29 \cdot 0{,}080^2}{90^2 \cdot 0{,}015}\right)^{\frac{3}{16}} = \left(5{,}42\cdot10^{-4}\right)^{\frac{3}{16}} = 0{,}244\,\mathrm{m} .
$$
El diámetro seleccionado es por tanto, $D = 250\,\mathrm{mm}$. Esto reduce el gradiente a $J = 0{,}0132$ y la pérdida de carga real a $26{,}4\,\mathrm{m}$, dejando que $3{,}6\,\mathrm{m}$ se disipe en una válvula de compuerta aguas abajo. La velocidad es $1{,}63\,\mathrm{m/s}$, dentro del rango habitual para las tuberías de agua.
:::

## Línea piezométrica y presión a lo largo del trazado

Una vez que se conoce el caudal, compruebe si la tubería funcionará satisfactoriamente en cada sección. Comparar la línea piezométrica con el perfil de elevación de la línea central de la tubería.

::::teorema{#pressione-lungo-il-profilo titolo="Presión en una sección de la tubería"}
Consideremos una tubería larga de gradiente $J$ que comienza en un depósito cuya superficie libre está en la elevación $z_1$. Se debe estar a una distancia $x$ a lo largo de la tubería desde su entrada y $z(x)$ desde la elevación de la línea central de la tubería. La presión piezométrica y la presión manométrica a la distancia $x$ son
$$
h(x) = z_1 - J\,x ,
\qquad
\frac{p(x)}{\gamma} = z_1 - J\,x - z(x) .
$$
La carga de presión en una sección es, por tanto, la distancia vertical entre la línea piezométrica y la línea central de la tubería en esa sección.

:::dimostrazione
Aplicar el equilibrio de carga entre la superficie del depósito y la sección a la distancia $x$. La carga total en la superficie libre es $z_1$ porque la presión manométrica es cero y la velocidad es insignificante. En el modelo de tubería larga, las cargas total y piezométrica coinciden, y la pérdida entre las secciones es $J x$, y, por tanto, $h(x) = z_1 - J x$. La definición de carga piezométrica, $h(x) = z(x) + \dfrac{p(x)}{\gamma}$, da $\dfrac{p(x)}{\gamma} = h(x) - z(x)$, como se ha indicado.
:::
::::

:::osservazione{#lettura-del-disegno titolo="Lectura de un perfil de tubería"}
La línea piezométrica es recta. Se extiende desde la superficie libre aguas arriba hasta la superficie libre aguas abajo, o hasta la línea central de la tubería en la salida cuando la tubería se descarga a la atmósfera, dado que la presión manométrica es cero. Cuando la línea de grado se encuentra por encima de la línea central de la tubería, la presión manométrica es positiva. Donde se encuentra por debajo de la línea central, la tubería opera por debajo de la presión atmosférica. El perfil de la tubería sigue el terreno y puede subir y bajar varias veces, y, por tanto, la separación vertical varía a lo largo de la tubería.

::schema{nodi="A,1.6,4.2,-;C,5,5,-;E,8.2,2.2,-;U,11.4,1,-" acqua="0,5.8 1.6,5.8 1.6,3.9 0,3.9;11.4,1 13,1 13,-0.6 11.4,-0.6" solidi="0,3.6 1.6,3.6 1.6,3.9 0,3.9;11.4,-0.9 13,-0.9 13,-0.6 11.4,-0.6" condotte="A-C-E-U,0.16,D" pelo="0,1.6,5.8,1;11.4,13,1,2" piezometrica="1.6,5.8 11.4,1" etichette="7.6,4.6,línea piezométrica;5,5.6,p<0;8.7,1.45,p>0" titolo="La presión manométrica es negativa cuando el perfil de la tubería se eleva por encima de la línea piezométrica. 1 indica aguas arriba y 2, aguas abajo."}
:::

## Puntos críticos y conducciones próximas al nivel de carga disponible

:::definizione{#punto-critico titolo="Punto crítico de una tubería larga"}
El **punto crítico** es la sección con la presión manométrica más baja. Desde
$$
\frac{p(x)}{\gamma} = z_1 - \big(z(x) + J\,x\big) ,
$$
La presión es más baja, donde $z(x) + J x$ es la más grande. El punto crítico es, por tanto, el punto más alto del perfil en relación con la línea piezométrica. No tiene por qué ser el punto más alto de la ruta: una sección inferior mucho más lejos de la entrada puede tener un $z + J x$ más grande porque la pérdida acumulada $J x$ es mayor.
:::

:::esempio{titolo="Encontrar el punto crítico"}
Un tubo de longitud $2800\,\mathrm{m}$ conecta las elevaciones $92\,\mathrm{m}$ y $62\,\mathrm{m}$ de superficie libre del depósito con el gradiente $J = \dfrac{30}{2800} = 0{,}0107$. La ruta pasa por los puntos $(1400\,\mathrm{m};\,84\,\mathrm{m})$ y $(2100\,\mathrm{m};\,78\,\mathrm{m})$. Calcular $z + J x$ en cada sección:
$$
84 + 0{,}0107 \cdot 1400 = 99{,}0\,\mathrm{m} ,
\qquad
78 + 0{,}0107 \cdot 2100 = 100{,}5\,\mathrm{m} .
$$
El máximo se produce en la segunda sección, y, por tanto, el punto crítico está en $2100\,\mathrm{m}$, donde la presión es equivalente a $92 - 100{,}5 = -8{,}5\,\mathrm{m}$ de agua, en comparación con $-7{,}0\,\mathrm{m}$ en el punto más alto de la ruta.
:::

:::attenzione
La presión manométrica en una tubería llena de líquido no puede caer por debajo del valor al que el líquido alcanza su presión de vapor. Para el agua en $20\,^\circ\mathrm{C}$, la presión de vapor es $2{,}34\,\mathrm{kPa}$, y, por tanto, la presión absoluta mínima es $\dfrac{2{,}34}{9{,}81} = 0{,}24\,\mathrm{m}$. A la presión atmosférica $101{,}3\,\mathrm{kPa}$, la presión manométrica correspondiente es $0{,}24 - 10{,}33 = -10{,}09\,\mathrm{m}$. En la práctica se requiere un margen y la succión se limita a $-7\,\mathrm{m}$, porque a presiones más bajas el aire disuelto sale de la solución y forma bolsas que reducen el área de flujo efectivo. En el punto crítico del ejemplo anterior, $-8{,}5\,\mathrm{m}$ excede la succión permisible. Por tanto, el caudal debe reducirse o la tubería debe colocarse más abajo.
:::

:::osservazione{#regolazione-con-saracinesca titolo="Reducción del caudal con una válvula de compuerta"}
La reducción del caudal reduce el gradiente de energía y, por tanto, la línea piezométrica cae menos bruscamente y la presión en el punto crítico aumenta. Dado un valor mínimo permisible $\dfrac{p_{\min}}{\gamma}$ en la sección crítica a la distancia $x_c$ y la elevación $z_c$, el gradiente máximo permisible es
$$
J_{\mathrm{adm}} = \frac{z_1 - z_c - \dfrac{p_{\min}}{\gamma}}{x_c} ,
$$
Esto determina el caudal. La carga que queda tras las pérdidas por rozamiento, $(z_1 - z_2) - J_{\mathrm{adm}} L$, debe disiparse mediante una válvula de compuerta de coeficiente $\xi$ situada **aguas abajo del punto crítico**, ya que una pérdida localizada solo hace descender la línea piezométrica a partir del accesorio.

::schema{nodi="A,1.6,4.5,-;C,5,5.1,-;U,11.6,1.3,-" acqua="0,5.9 1.6,5.9 1.6,4.2 0,4.2;11.6,1.3 13,1.3 13,-0.3 11.6,-0.3" solidi="0,3.9 1.6,3.9 1.6,4.2 0,4.2;11.6,-0.6 13,-0.6 13,-0.3 11.6,-0.3" condotte="A-C-U,0.16,D" pelo="0,1.6,5.9,1;11.6,13,1.3,2" piezometrica="1.6,5.9 11.6,3.3;11.6,3.3 11.6,1.3" etichette="7.4,4.9,línea piezométrica;12.2,2.6,válvula;4.3,5.7,punto crítico" titolo="La válvula de compuerta aguas abajo produce una caída local en la línea de pendiente solo más allá de la válvula, lo que permite que la presión aguas arriba aumente. 1 indica aguas arriba y 2, aguas abajo."}
:::

## Altura manométrica y potencia de los sistemas de bombeo

Cuando el depósito de suministro es más alto que el depósito de suministro, una bomba en la tubería debe superar tanto la elevación estática como las pérdidas de carga.

::::teorema{#prevalenza titolo="Altura manométrica de la bomba"}
Consideremos dos depósitos con elevaciones de superficie libre $z_1$ y $z_2$, con $z_2 > z_1$, conectados por un tubo de resistencia $r$ que contiene una bomba. Para suministrar el caudal $Q$, la bomba debe proporcionar al fluido la **altura manométrica**
$$
H_p = (z_2 - z_1) + r\,Q^2 ,
$$
que es la elevación estática más la pérdida total de carga de la tubería.

:::dimostrazione
La bomba transfiere energía por unidad de peso $H_p$ al fluido que pasa a través de ella, aumentando la carga total a través de la bomba en $H_p$.

Incluya este aumento en el balance total de carga entre las superficies del depósito:
$$
H_1 + H_p = H_2 + \Delta H .
$$
En ambas superficies libres la presión manométrica es cero y la velocidad es insignificante, y, por tanto, $H_1 = z_1$ y $H_2 = z_2$. El modelo de tubería larga da la pérdida total como $\Delta H = r Q^2$. La sustitución da $z_1 + H_p = z_2 + r Q^2$, por tanto, $H_p = (z_2 - z_1) + r Q^2$.
:::
::::

:::definizione{#potenza-della-pompa titolo="Potencia de salida hidráulica y potencia de entrada"}
La **potencia de salida hidráulica** suministrada por la bomba es igual al peso del fluido levantado por unidad de tiempo multiplicado por la carga de la bomba,
$$
P_u = \gamma\,Q\,H_p .
$$
La bomba consume más energía de la que suministra debido a las pérdidas mecánicas e hidráulicas. Sea $\eta$ la eficiencia global de la unidad, con $0 < \eta < 1$. La **potencia de entrada** es
$$
P = \frac{\gamma\,Q\,H_p}{\eta} .
$$
Con $\gamma$ en $\mathrm{kN/m^3}$, $Q$ en $\mathrm{m^3/s}$ y $H_p$ en $\mathrm{m}$, la potencia resultante es $\mathrm{kW}$. Para $Q = 40\,\mathrm{L/s}$, $H_p = 50{,}6\,\mathrm{m}$ y $\eta = 0{,}72$, es $P = \dfrac{9{,}81 \cdot 0{,}040 \cdot 50{,}6}{0{,}72} = 27{,}6\,\mathrm{kW}$. La potencia de entrada multiplicada por las horas de funcionamiento anuales proporciona el consumo anual de energía, el principal coste operativo de un sistema de bombeo.

::schema{nodi="A,1.6,1.2,-;P,4,1.2,-;C,7,4.4,-;U,10.4,4.4,-" acqua="0,1.5 1.6,1.5 1.6,-0.2 0,-0.2;10.4,5.6 12,5.6 12,4 10.4,4" solidi="0,-0.5 1.6,-0.5 1.6,-0.2 0,-0.2;10.4,3.7 12,3.7 12,4 10.4,4" condotte="A-P-C-U,0.16,D" pompa="4,1.2,P" pelo="0,1.6,1.5,1;10.4,12,5.6,2" piezometrica="1.6,1.5 4,1.5;4,7.2 10.4,5.6" quote="4.6 1.5,4.6 7.2,H_p,-0.8" etichette="7.5,6.9,línea piezométrica" titolo="La bomba eleva la línea piezométrica en $H_p$. Aguas abajo, la línea cae en el gradiente de energía a la superficie del depósito de suministro. 1 indica aguas arriba y 2, aguas abajo."}
:::

## Curvas características y punto de funcionamiento

La carga requerida aumenta con el caudal, mientras que la carga que la bomba puede suministrar disminuye. El caudal real es el valor en el que coinciden las dos cargas.

:::definizione{#curve-caratteristiche titolo="Curva del sistema y curva de la bomba"}
La **curva del sistema** traza la carga requerida contra el caudal,
$$
H_c(Q) = \Delta z_g + r\,Q^2 ,
$$
una parábola cuyo vértice se encuentra en el eje vertical en el elevador estático $\Delta z_g$. La **curva característica de la bomba** representa la altura manométrica que proporciona la bomba en función del caudal. Se obtiene de las pruebas de rendimiento del fabricante y a menudo se ajusta por la expresión
$$
H_p(Q) = H_0 - a\,Q^2 ,
$$
donde $H_0$ es la carga de cierre. Las curvas predicen cómo los cambios afectan al sistema. El cierre parcial de una válvula de compuerta aumenta $r$ y hace que la curva del sistema sea más pronunciada. El llenado del depósito de suministro aumenta $\Delta z_g$ y desplaza la curva hacia arriba.
:::

:::richiamo{titolo="Teorema de Bolzano para la existencia de un cero"}
Sea $f$ continuo en $[a, b]$, con $f(a)\,f(b) < 0$. Hay al menos un punto $c \in (a, b)$ tal que $f(c) = 0$. Si $f$ es también estrictamente monótono en $[a, b]$, este punto es único. Vea el capítulo sobre funciones continuas en Análisis Matemático 1.
:::

::::teorema{#punto-di-funzionamento titolo="Punto de funcionamiento"}
Sea $H_p$ estrictamente decreciente y continuo en $[0, +\infty)$, con $H_p(0) = H_0 > \Delta z_g$ y $H_p(Q) \to -\infty$ como $Q \to +\infty$, y sea $H_c(Q) = \Delta z_g + r Q^2$ con $r > 0$. Hay exactamente un caudal $Q_F > 0$ en la que $H_p(Q_F) = H_c(Q_F)$. Esta es el caudal realmente suministrada por el sistema, y el valor común $H_F = H_c(Q_F)$ es la carga de operación.

:::dimostrazione
Definir $f(Q) = H_p(Q) - H_c(Q)$, una función continua en $[0, +\infty)$ como la diferencia de dos funciones continuas.

Por hipótesis $f(0) = H_0 - \Delta z_g > 0$, mientras que para $Q$ suficientemente grande se sigue que $f(Q) < 0$, porque $H_p$ tiende a $-\infty$ y $H_c$ aumenta. El teorema del valor intermedio da por tanto un punto $Q_F > 0$ en el cual $f$ se anula.

Además, $H_p$ está estrictamente decreciendo y $H_c$ está estrictamente aumentando en $[0, +\infty)$. Así, $f$ es estrictamente decreciente y su cero es único.
:::
::::

:::esempio{titolo="Cálculo del punto de funcionamiento"}
Una bomba con curva $H_p = 55 - 900\,Q^2$, con $Q$ en $\mathrm{m^3/s}$ y $H_p$ en $\mathrm{m}$, eleva el agua a través de una distancia vertical $30\,\mathrm{m}$ a lo largo de un tubo con $L = 1000\,\mathrm{m}$, $D = 250\,\mathrm{mm}$ y $\lambda = 0{,}025$, dando $r = 2115\,\mathrm{s^2/m^5}$. Igualar las cargas disponibles y requeridas da
$$
55 - 900\,Q^2 = 30 + 2115\,Q^2 ,
\qquad
Q^2 = \frac{25}{3015} = 8{,}29 \cdot 10^{-3} ,
$$
Por tanto, $Q_F = 0{,}0911\,\mathrm{m^3/s}$, o $91{,}1\,\mathrm{L/s}$, y $H_F = 30 + 2115 \cdot 8{,}29\cdot10^{-3} = 47{,}5\,\mathrm{m}$.

::grafico{f="30+2115*x^2;55-900*x^2" xmin=0 xmax=0.14 ymin=20 ymax=60 punti="0.0911,47.5,pieno,F" nomi="Q,H" etichette="0.1,32,tubería;0.03,52,bomba" titolo="Punto de funcionamiento $F$, con $Q$ en $\mathrm{m^3/s}$ y $H$ en $\mathrm{m}$"}
:::

## Aspiración, cavitación y diámetro económico de la tubería

:::definizione{#npsh titolo="Altura neta positiva de aspiración"}
La **altura neta positiva de aspiración disponible**, designada por $\mathrm{NPSH}_d$, es la carga absoluta en la entrada de la bomba menos la carga correspondiente a la presión de vapor. Para una bomba situada en la elevación $z_a$ por encima de la superficie del depósito de succión, con pérdida de carga $\Delta H_a$ en la línea de succión,
$$
\mathrm{NPSH}_d = \frac{p_{\mathrm{atm}} - p_v}{\gamma} - z_a - \Delta H_a .
$$
El fabricante especifica el valor requerido $\mathrm{NPSH}_r$ en cada caudal, determinado en un banco de pruebas y dependiente de la geometría del impulsor. La bomba funciona normalmente cuando $\mathrm{NPSH}_d \geq \mathrm{NPSH}_r$. Por debajo de ese nivel, se forman burbujas de vapor en el impulsor y colapsan en regiones de mayor presión, erosionando las palas.
:::

:::osservazione{#altezza-di-aspirazione titolo="Altura máxima de aspiración"}
La condición $\mathrm{NPSH}_d \geq \mathrm{NPSH}_r$ da la altura máxima a la que la bomba puede instalarse por encima de la superficie libre:
$$
z_a \leq \frac{p_{\mathrm{atm}} - p_v}{\gamma} - \Delta H_a - \mathrm{NPSH}_r .
$$
Para el agua a los $20\,^\circ\mathrm{C}$, el primer término es $\dfrac{101{,}3 - 2{,}34}{9{,}81} = 10{,}09\,\mathrm{m}$. La elevación utilizable se reduce tanto por la pérdida en la línea de succión como por la carga de succión requerida por la bomba. Con $\Delta H_a = 0{,}38\,\mathrm{m}$ y $\mathrm{NPSH}_r = 3{,}5\,\mathrm{m}$, es $z_a \leq 6{,}21\,\mathrm{m}$. La línea de succión debe ser por tanto corta, con un diámetro grande y pocas curvas, y su equilibrio de carga siempre incluye todas las pérdidas menores.

::schema{nodi="S,1.6,0.4,-;G,1.6,2.6,-;P,5.2,3.4,-" acqua="0,1.6 3,1.6 3,-0.8 0,-0.8" solidi="0,-1.1 3,-1.1 3,-0.8 0,-0.8" condotte="S-G-P,0.14,D_a" pompa="5.2,3.4,P" pelo="0,3,1.6,aspiración" tratteggi="1.6,1.6 6.6,1.6;5.2,3.4 6.6,3.4" quote="6.4 1.6,6.4 3.4,z_a,-0.7" etichette="2.3,3.7,tubería de aspiración" titolo="Bomba sobre una superficie de depósito: la presión atmosférica y el cargal de succión requerido limitan la elevación $z_a$"}
:::

:::osservazione{#diametro-economico titolo="Diámetro económico de la tubería"}
En un sistema de bombeo la diferencia de elevación no fija el diámetro porque la bomba suministra la carga requerido. En cambio, el diámetro se elige comparando dos costes que cambian en direcciones opuestas. El coste de la tubería aumenta con el diámetro, aproximadamente en proporción a $D$. El coste energético anual es proporcional al cabezal de la bomba y, por tanto, contiene el término $r Q^2$, proporcional al $D^{-5}$. La suma del coste anual de energía y el coste anual de la tubería tiene un mínimo. El tamaño correspondiente es el **diámetro económico de la tubería**.

Para $Q = 100\,\mathrm{L/s}$, $L = 2000\,\mathrm{m}$, elevador estático $20\,\mathrm{m}$, $\lambda = 0{,}02$, $\eta = 0{,}75$, $4000$ horas de operación por año, energía a $0{,}20\,\text{€/kWh}$, coste de tubería de $800\,\text{€/m}$ por metro de diámetro y depreciación a lo largo de $25$ años, el coste anual total en miles de euros es
$$
C(D) = 20{,}93 + \frac{0{,}0346}{D^5} + 64\,D ,
$$
$D$ en metros. El mínimo se produce en $D = 0{,}373\,\mathrm{m}$, correspondiente al tamaño de tubería estándar $400\,\mathrm{mm}$.

::grafico{f="20.93+0.0346/x^5;64*x;20.93+0.0346/x^5+64*x" xmin=0.2 xmax=0.6 ymin=0 ymax=90 punti="0.373,49.6,pieno" nomi="D,C" etichette="0.52,17,energía;0.5,37,tubería;0.44,60,total" titolo="Coste anual en miles de euros frente al diámetro $D$ en metros, con un mínimo de $D = 0{,}373\,\mathrm{m}$"}
:::
