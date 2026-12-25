---
titolo: "Pérdidas de carga por fricción y localizadas"
sommario: "Resistencia al flujo en tuberías a presión, relación entre la tensión tangencial en la pared y la pendiente de la línea de energía, ecuación de Darcy–Weisbach, régimen laminar y ley de Hagen–Poiseuille, ecuación de Colebrook–White y diagrama de Moody, fórmulas potenciales y pérdidas de carga localizadas, entre ellas la de Borda–Carnot."
---

## Pérdida de carga en tuberías presurizadas

Un fluido real que fluye a través de una tubería pierde la carga total porque la viscosidad y el contacto con la pared producen tensiones de cizallamiento que disipan la energía mecánica. Esta sección define las cantidades utilizadas para medir esta pérdida.

:::richiamo{#bernoulli-fluido-reale titolo="Ecuación de Bernoulli para el flujo de fluido real"}
Sean $1$ y $2$ dos secciones de un flujo unidimensional, constante, de un fluido incompresible, con la sección $2$ aguas abajo de la sección $1$. Tomando $\alpha = 1$, el total de cargas en las dos secciones son
$$
H_1 = z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} ,
\qquad
H_2 = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} ,
$$
y $H_1 = H_2 + \Delta H$, donde $\Delta H \geq 0$ es la pérdida de carga entre las secciones. Vea el capítulo sobre la ecuación de Bernoulli y la carga total.
:::

:::definizione{#perdita-di-carico titolo="Pérdida de carga por fricción y gradiente de energía"}
La **pérdida de carga por rozamiento** o pérdida de carga distribuida es la disminución de la carga total a lo largo de una tubería recta de sección constante, debida a la tensión tangencial que actúa en toda la pared. Para una longitud de tubo $L$, escriba
$$
\Delta H = J\,L ,
$$
donde $J$ es el **gradiente de energía**, la pérdida de carga por unidad de longitud de tubería. El gradiente es adimensional porque es una relación de dos longitudes.

En un tubo de sección transversal constante, la velocidad media es la misma en cada sección. Por tanto, la carga $\dfrac{v^2}{2g}$ de velocidad es constante, y la línea de energía y la línea piezométrica son paralelas. El gradiente de energía da la pendiente de ambas líneas. Para un tubo de longitud $800\,\mathrm{m}$ con $J = 0{,}022$, la pérdida de carga es $\Delta H = 17{,}6\,\mathrm{m}$.

::schema{nodi="A,0,2;B,14,2" condotte="A-B,0.6" piezometrica="0,4.6 14,3.2" energia="0,5.1 14,3.7" tratteggi="0,4.6 14,4.6" linee="0,-0.6 14,-0.6" etichette="2.6,5.4,línea de energía;8.0,2.95,línea piezométrica;6.8,1.3,D;5.4,-0.3,referencia" quote="14 3.2,14 4.6,ΔH,0.9;A,B,L,1.3" riferimento=0 titolo="Tubo de área constante que muestra la pérdida de carga $\Delta H$ entre las dos secciones y el gradiente de energía $J = \dfrac{\Delta H}{L}$"}
:::

:::osservazione{#perdite-continue-e-localizzate titolo="Pérdidas por fricción y pérdidas localizadas"}
La pérdida de carga en un sistema de tuberías surge de dos maneras.

- En el tubo recto de sección transversal constante, el flujo es uniforme, y la pérdida aumenta en proporción a la distancia recorrida. Esta es la pérdida de fricción $\Delta H = J L$.
- En una entrada, un cambio de sección transversal, una curva o una válvula de control, el flujo cambia de forma, se separa de la pared y genera remolinos que disipan energía en una corta distancia. Esta **pérdida localizada** se atribuye a una única sección.

La pérdida total entre dos secciones es la suma de las pérdidas por fricción en los tramos de tubería y las pérdidas menores en los accesorios entre ellos.
:::

## Tensión tangencial en la pared

El gradiente de energía mide la energía disipada por unidad de peso y longitud. El esfuerzo de cizalla mide la fuerza tangencial que ejerce la pared por unidad de área de fluido en contacto con ella. La ecuación de cantidad de movimiento integral relaciona las dos cantidades.

:::richiamo{#equazione-globale-richiamo titolo="Ecuación integral de la cantidad de movimiento en régimen permanente"}
Consideremos un volumen de control con una entrada y una salida que llevan un caudal constante $Q$. Entonces
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
donde $\vec{\Pi}_i = p_i A_i \hat{n}_i$ son las fuerzas de presión sobre las dos secciones transversales, dirigidas al volumen de control, $\vec{G}$ es el peso del fluido dentro de él, y $\vec{R}$ es la fuerza que las paredes ejercen sobre el fluido. Vea el capítulo sobre la ecuación de cantidad de movimiento integral.
:::

::::teorema{#sforzo-alla-parete titolo="Tensión tangencial en la pared y pendiente de la línea de energía"}
Considerar el flujo uniforme en un conducto con área $A$ de sección transversal, perímetro $C$ mojado y radio $R = \dfrac{A}{C}$ hidráulico. Sea $\tau_0$ la tensión tangencial que ejerce la pared sobre el fluido, supuesta constante a lo largo del perímetro. Entonces
$$
\tau_0 = \gamma\,R\,J .
$$
Para un tubo circular completo de diámetro $D$, se sigue que $R = \dfrac{D}{4}$, y, por tanto, $\tau_0 = \dfrac{\gamma D J}{4}$.

Esta relación conecta el gradiente, que puede medirse desde la línea piezométrica, con la fuerza que ejerce el flujo sobre la tubería. Para un tubo con $D = 0{,}25\,\mathrm{m}$ y $J = 0{,}0088$, da $\tau_0 = 9810 \cdot 0{,}0625 \cdot 0{,}0088 = 5{,}40\,\mathrm{Pa}$.

::schema{nodi="A,0,1;B,8,3" condotte="A-B,1.2" pressioni="-0.146 1.582,0.146 0.418,0.7,0.7,p_1;7.854 3.582,8.146 2.418,0.7,0.7,p_2,-1" frecce="2.654,2.282,1.684,2.040,τ_0;2.946,1.118,1.976,0.875,;5.854,3.082,4.884,2.840,;6.146,1.918,5.176,1.675,;2.4,1.6,3.6,1.9,v" forze="5 2.25,0,-1.7,G" etichette="0.25,2.3,1;7.3,1.45,2" linee="-1,-0.7 9.4,-0.7" quote="0.146 0.418,0.146 -0.7,z_1,0.9;8.146 2.418,8.146 -0.7,z_2,-0.9" titolo="Fluido entre las secciones $1$ y $2$, que muestra las presiones en las dos secciones, el peso $G$ y la tensión de cizallamiento de la pared $\tau_0$"}

:::dimostrazione
En flujo uniforme, los flujos de cantidad de movimiento entrantes y salientes son iguales. La fuerza resultante sobre el fluido entre las secciones debe ser, por tanto, cero.

Tomar como volumen de control el fluido entre dos secciones separadas una distancia $\Delta s$ a lo largo del eje de la tubería, que está inclinada en ángulo $\theta$ con respecto a la horizontal. Proyecta la ecuación de cantidad de movimiento integral en el eje, tomando la dirección del flujo como positiva. Ambas secciones tienen la misma área $A$ y velocidad media $v$, y, por tanto, $\vec{v}_2 - \vec{v}_1 = \vec{0}$ y el lado izquierdo se anula.

Las fuerzas de presión hacia dentro sobre las secciones tienen componentes axiales $p_1 A$ y $-p_2 A$. El peso $G = \gamma A \Delta s$ actúa verticalmente, y, por tanto, su componente axial es $-\gamma A \Delta s \sin\theta$, negativo porque el flujo se mueve cuesta arriba. La pared ejerce una tensión de cizallamiento $\tau_0$ sobre el área $C \Delta s$ en la dirección opuesta al flujo, dando una contribución de fuerza $-\tau_0 C \Delta s$. La ecuación de cantidad de movimiento axial se convierte en
$$
0 = p_1 A - p_2 A - \gamma A \Delta s \sin\theta - \tau_0\,C\,\Delta s .
$$

Dado que $\Delta s \sin\theta = z_2 - z_1$, factorizar $\gamma A$ de los tres primeros términos da
$$
\gamma A \left[ \left( z_1 + \frac{p_1}{\gamma} \right) - \left( z_2 + \frac{p_2}{\gamma} \right) \right] = \tau_0\,C\,\Delta s .
$$

Las dos cargas de velocidad son iguales. La diferencia en las cargas piezométricas es por tanto igual a la diferencia en las cargas totales, a saber, la pérdida $\Delta H = J \Delta s$. La sustitución da $\gamma A J \Delta s = \tau_0 C \Delta s$, y la división por $C \Delta s$ rinde $\tau_0 = \gamma \dfrac{A}{C} J = \gamma R J$.
:::
::::

:::osservazione{#distribuzione-dello-sforzo titolo="Distribución de la tensión tangencial en la sección de la tubería"}
Aplicar el mismo equilibrio de fuerza al fluido dentro de un cilindro coaxial de radio $r$ para encontrar la tensión de corte en su superficie lateral. El cilindro tiene un área $\pi r^2$ de sección transversal y un perímetro $2\pi r$, por tanto un radio hidráulico $\dfrac{r}{2}$. Así pues
$$
\tau(r) = \gamma\,\frac{r}{2}\,J = \tau_0\,\frac{2r}{D} .
$$
La tensión aumenta linealmente desde cero en la línea central hasta $\tau_0$ en la pared. Esta distribución se mantiene tanto para el flujo laminar como para el turbulento porque la derivación no supuso la relación entre el estrés y la velocidad.
:::

## La ecuación de Darcy-Weisbach

La relación $\tau_0 = \gamma R J$ sola no determina el gradiente de energía, porque $\tau_0$ es desconocido. Las mediciones de laboratorio muestran que la tensión tangencial en la pared en una tubería es proporcional a la energía cinética por unidad de volumen. Esta observación conduce a la ecuación comúnmente utilizada en la práctica.

:::definizione{#indice-di-resistenza titolo="factor de fricción de Darcy"}
El **factor de rozamiento de Darcy** $\lambda$ es el coeficiente adimensional definido por
$$
\tau_0 = \frac{\lambda}{8}\,\rho\,v^2 ,
$$
donde $v$ es la velocidad media a través de la sección. El factor $\dfrac{1}{8}$ es una convención elegida para que la ecuación de Darcy-Weisbach no tenga prefactor numérico. Las mediciones muestran que $\lambda$ depende del número de Reynolds y la rugosidad relativa de la pared.
:::

:::richiamo{#numero-di-reynolds titolo="Número de Reynolds"}
Para el flujo en un tubo circular de diámetro $D$ con velocidad media $v$ y viscosidad cinemática del fluido $\nu$,
$$
Re = \frac{v\,D}{\nu} .
$$
El flujo es laminar para $Re < 2000$ y turbulento para $Re > 4000$. El rango de transición se encuentra entre estos valores. Ver el capítulo sobre cinemática fluida y la ecuación de continuidad.
:::

::::teorema{#darcy-weisbach titolo="Ecuación de Darcy-Weisbach"}
Consideremos el flujo uniforme en un tubo circular completo de diámetro $D$ con velocidad media $v$ y factor de rozamiento de Darcy $\lambda$. El gradiente de energía es
$$
J = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} ,
$$
y la pérdida de carga de fricción sobre una longitud $L$ es
$$
\Delta H = \lambda\,\frac{L}{D}\,\frac{v^2}{2g} .
$$

Tres factores determinan la pérdida: la longitud relativa $\dfrac{L}{D}$, la carga de velocidad $\dfrac{v^2}{2g}$ y el factor de rozamiento $\lambda$, que tiene en cuenta el régimen de flujo y las propiedades de la pared. Con $D = 0{,}20\,\mathrm{m}$, $L = 800\,\mathrm{m}$, $v = 1{,}91\,\mathrm{m/s}$ y $\lambda = 0{,}0239$, el resultado es $\Delta H = 0{,}0239 \cdot 4000 \cdot 0{,}186 = 17{,}8\,\mathrm{m}$.

:::dimostrazione
Igualar las dos expresiones para la tensión tangencial en la pared. La relación de cizallamiento de la pared da $\tau_0 = \gamma R J$. Para un tubo circular completo $R = \dfrac{D}{4}$, y, por tanto, $\tau_0 = \gamma \dfrac{D}{4} J$. La definición del factor de rozamiento da $\tau_0 = \dfrac{\lambda}{8}\rho v^2$. Al igualar estas expresiones da
$$
\gamma\,\frac{D}{4}\,J = \frac{\lambda}{8}\,\rho\,v^2 .
$$
Dividir por $\gamma \dfrac{D}{4}$ y usa $\gamma = \rho g$ para obtener
$$
J = \frac{\lambda\,\rho\,v^2}{8}\cdot\frac{4}{\rho g D} = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} .
$$
Multiplicar por $L$ da la pérdida de carga en una longitud $L$ como $\Delta H = J L$.
:::
::::

:::osservazione{#dipendenza-di-lambda titolo="¿Qué determina el factor de fricción?"}
Nikuradse probó sistemáticamente tuberías que habían sido artificialmente rugosas pegando granos de arena a sus paredes internas. Sus resultados mostraron que $\lambda$ depende de solo dos grupos adimensionales,
$$
\lambda = \lambda\!\left( Re,\ \frac{\varepsilon}{D} \right) ,
$$
donde $\varepsilon$ es la altura media de los elementos de rugosidad de la pared. En el flujo laminar $\lambda$ depende solamente del número de Reynolds. En flujo turbulento depende de ambos grupos, pero a números de Reynolds suficientemente altos depende solo de la rugosidad relativa.
:::

## Flujo laminar

En flujo laminar, la ley de Newton relaciona el estrés con la velocidad. Por tanto, la distribución de velocidad y el factor de rozamiento pueden derivarse teóricamente sin coeficientes empíricos.

:::richiamo{#legge-di-newton titolo="La ley de Newton de la viscosidad"}
Para el flujo laminar de un fluido newtoniano, la tensión de cizallamiento entre capas adyacentes es proporcional al gradiente de velocidad normal al flujo.
$$
\tau = \mu\,\left|\frac{dv}{dr}\right| ,
$$
donde $\mu = \rho\,\nu$ es la viscosidad dinámica. Vea el capítulo sobre propiedades de los fluidos y estática de fluidos.
:::

::::teorema{#hagen-poiseuille titolo="Distribución de velocidades y ley de Hagen–Poiseuille"}
Consideremos el flujo laminar uniforme y constante en un tubo circular completo de radio $r_0 = \dfrac{D}{2}$ con gradiente de energía $J$ y viscosidad dinámica de fluido $\mu$. A una distancia $r$ de la línea central, la velocidad es
$$
v(r) = \frac{\gamma\,J}{4\mu}\left( r_0^2 - r^2 \right) ,
$$
El perfil es por tanto parabólico, con velocidad máxima en la línea central y velocidad cero en la pared. La velocidad de caudal y la velocidad media son
$$
Q = \frac{\pi\,\gamma\,J\,D^4}{128\,\mu} ,
\qquad
v = \frac{\gamma\,J\,D^2}{32\,\mu} = \frac{v_{\max}}{2} .
$$

La **ley de Hagen-Poiseuille** establece que en el flujo laminar el caudal es proporcional al gradiente de energía y la cuarta potencia del diámetro. En el flujo turbulento el caudal aumenta aproximadamente como la raíz cuadrada del gradiente. Resolver para el gradiente da $J = \dfrac{32\,\nu\,v}{g\,D^2}$, que se puede usar para encontrar la pérdida de carga para el aceite que fluye a través de una tubería.

::grafico{curve="2*(1-t^2),t,-1,1" linee="0,1 3.2,1;0,-1 3.2,-1" vettori="0,0,2,0,v máx;0,0.5,1.5,0.5;0,-0.5,1.5,-0.5;0,0.85,0.555,0.85;0,-0.85,0.555,-0.85" unicolore=1 assi=0 uguale=1 xmin=-0.9 xmax=3.4 ymin=-1.5 ymax=1.5 etichette="2.4,1.15,pared;-0.85,0.95,r = r₀;-0.85,0,r = 0;-0.85,-1.05,r = r₀" titolo="Flujo laminar con un perfil de velocidad parabólico, $v_{\max}$ en la línea central, y velocidad cero en la pared"}

:::dimostrazione
Escribir el esfuerzo de corte de dos maneras, usando primero la distribución derivada del equilibrio de fuerzas y luego la ley de viscosidad de Newton. Integrar la ecuación diferencial resultante.

A partir de la distribución de esfuerzos en sección transversal, el esfuerzo cortante en un cilindro coaxial de radio $r$ es $\tau(r) = \dfrac{\gamma J r}{2}$. La velocidad disminuye a medida que aumenta $r$, y, por tanto, $\dfrac{dv}{dr} \leq 0$ y la ley de Newton se convierte en $\tau = -\mu\dfrac{dv}{dr}$. Igualar las dos expresiones da
$$
-\mu\,\frac{dv}{dr} = \frac{\gamma\,J\,r}{2}
\qquad\Longrightarrow\qquad
\frac{dv}{dr} = -\frac{\gamma\,J}{2\mu}\,r .
$$

Las variables se separan y, por tanto, la integración directa da
$$
v(r) = -\frac{\gamma\,J}{4\mu}\,r^2 + c .
$$
La condición antideslizante en la pared da $v(r_0) = 0$, por tanto, $c = \dfrac{\gamma J r_0^2}{4\mu}$. La sustitución produce el perfil parabólico requerido, con su vértice en la línea central y $v_{\max} = \dfrac{\gamma J r_0^2}{4\mu}$.

Integrar la velocidad sobre la sección transversal para obtener el caudal. Un anillo circular de radio $r$ y grosor $dr$ tiene área $2\pi r\,dr$, por lo que
$$
Q = \int_0^{r_0} \frac{\gamma J}{4\mu}\left( r_0^2 - r^2 \right) 2\pi r\,dr
= \frac{\pi\gamma J}{2\mu}\left[ \frac{r_0^2 r^2}{2} - \frac{r^4}{4} \right]_0^{r_0}
= \frac{\pi\,\gamma\,J\,r_0^4}{8\mu} .
$$
Dado que $r_0 = \dfrac{D}{2}$, se deduce que $r_0^4 = \dfrac{D^4}{16}$ y, por tanto, $Q = \dfrac{\pi \gamma J D^4}{128\mu}$. Dividiendo por el área $\dfrac{\pi D^2}{4}$ da $v = \dfrac{\gamma J D^2}{32\mu}$, la mitad de $v_{\max}$.
:::
::::

::::teorema{#lambda-laminare titolo="Factor de fricción en el flujo laminar"}
Considerar el flujo laminar uniforme en una tubería circular completa. Entonces
$$
\lambda = \frac{64}{Re} .
$$
En el flujo laminar, el factor de rozamiento depende solo del número de Reynolds. Los elementos de rugosidad permanecen sumergidos en el fluido inmediatamente adyacente a la pared, y, por tanto, la rugosidad de la pared no tiene efecto. Para $Re = 1061$, el factor de rozamiento es $\lambda = 0{,}0603$, mucho mayor que los valores típicos de flujo turbulento.

:::dimostrazione
Comparar las dos expresiones para el gradiente de energía. Escribir la ley Hagen-Poiseuille en términos de $J$ y usar $\mu = \rho\nu$ y $\gamma = \rho g$ para obtener
$$
J = \frac{32\,\nu\,v}{g\,D^2} .
$$
La ecuación de Darcy-Weisbach da $J = \lambda\dfrac{1}{D}\dfrac{v^2}{2g}$. Igualar las dos expresiones y resolver para $\lambda$ rendimientos
$$
\lambda = \frac{2\,g\,D\,J}{v^2} = \frac{2\,g\,D}{v^2}\cdot\frac{32\,\nu\,v}{g\,D^2} = \frac{64\,\nu}{v\,D} = \frac{64}{Re} .
$$
:::
::::

## Flujo turbulento, rugosidad, ecuación de Colebrook–White y diagrama de Moody

En flujo turbulento, la mezcla transporta la cantidad de movimiento. La ley de Newton de la viscosidad por sí sola no puede determinar $\lambda$, y se utilizan correlaciones basadas en mediciones.

:::definizione{#scabrezza titolo="Rugosidad absoluta y relativa"}
La **rugosidad absoluta** $\varepsilon$ es la altura media de los elementos de rugosidad en la pared interior, medida en milímetros. La **rugosidad relativa** es la relación adimensional $\dfrac{\varepsilon}{D}$. Los valores típicos medidos en tuberías en servicio van de $0{,}002$ a $0{,}02\,\mathrm{mm}$ para el vidrio y los plásticos, de $0{,}05$ a $0{,}10\,\mathrm{mm}$ para el acero nuevo, de $0{,}25$ a $0{,}50\,\mathrm{mm}$ para la fundición nueva, de $1$ a $3\,\mathrm{mm}$ para la fundición con incrustaciones importantes y de $0{,}3$ a $3\,\mathrm{mm}$ para el hormigón. Un tubo de hierro fundido con $\varepsilon = 0{,}4\,\mathrm{mm}$ y $D = 200\,\mathrm{mm}$ tiene una rugosidad relativa $0{,}002$.
:::

:::osservazione{#colebrook-white titolo="Ecuación de Colebrook–White"}
Colebrook y White ajustaron las medidas en tuberías comerciales con la ecuación
$$
\frac{1}{\sqrt{\lambda}} = -2\,\log_{10}\!\left( \frac{2{,}51}{Re\,\sqrt{\lambda}} + \frac{\varepsilon}{3{,}71\,D} \right) ,
$$
que se aplica a todo el rango turbulento, es decir, para $Re > 4000$. Esta es una relación empírica derivada de las mediciones. Los reproduce en un pequeño porcentaje.

El desconocido $\lambda$ aparece en ambos miembros de la ecuación, y, por tanto, se encuentra por iteración. Elegir un valor inicial como $\lambda = 0{,}025$, evaluar el lado derecho, resolver el nuevo valor y repetir hasta que los valores sucesivos difieran en menos de la tolerancia especificada. Tres o cuatro iteraciones son suficientes.
:::

:::osservazione{#tubi-lisci titolo="Tuberías hidráulicamente lisas"}
Cuando las irregularidades de la pared son pequeñas respecto al espesor de la capa de fluido adyacente, la rugosidad no influye en la resistencia y la tubería es **hidráulicamente lisa**. En este rango, el segundo término en la ecuación de Colebrook-White es insignificante en comparación con el primero, dando la relación de tubo liso de Prandtl,
$$
\frac{1}{\sqrt{\lambda}} = 2\,\log_{10}\!\left( Re\,\sqrt{\lambda} \right) - 0{,}8 ,
$$
$\lambda$ depende únicamente del número de Reynolds. Comparar los dos términos utilizando los datos de flujo reales. Si $\dfrac{\varepsilon}{3{,}71 D}$ es menor que una décima parte de $\dfrac{2{,}51}{Re\sqrt{\lambda}}$, el tubo se comporta como hidráulicamente liso.
:::

:::osservazione{#assolutamente-turbolento titolo="Flujo turbulento en régimen completamente rugoso"}
A medida que el número de Reynolds aumenta, el término $\dfrac{2{,}51}{Re\sqrt{\lambda}}$ se vuelve insignificante en comparación con $\dfrac{\varepsilon}{3{,}71 D}$ y la ecuación de Colebrook-White se reduce a la ley de Prandtl-Nikuradse.
$$
\frac{1}{\sqrt{\lambda}} = 2\,\log_{10}\!\left( \frac{3{,}71\,D}{\varepsilon} \right) ,
$$
en la que $\lambda$ depende solamente de la rugosidad relativa. En este **régimen turbulento completamente rugoso**, la pendiente de la línea de energía es proporcional al cuadrado de la velocidad. El grupo $\dfrac{u_*\varepsilon}{\nu}$, con $u_* = \sqrt{\dfrac{\tau_0}{\rho}} = v\sqrt{\dfrac{\lambda}{8}}$, identifica al régimen. El flujo es completamente áspero para $\dfrac{u_*\varepsilon}{\nu} > 70$, o aproximadamente $Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D} > 200$. Las tuberías de agua de hierro fundido y concreto casi siempre operan en este régimen a sus velocidades normales, lo que justifica el uso de fórmulas de ley de poder.
:::

:::osservazione{#abaco-di-moody titolo="Lectura del diagrama de Moody"}
El **diagrama de Moody** representa $\lambda$ en función de $Re$ en ejes logarítmicos, con la rugosidad relativa $\dfrac{\varepsilon}{D}$ como parámetro. Se pueden distinguir tres regiones. La recta para el flujo laminar sigue $\lambda = \dfrac{64}{Re}$ hasta $Re = 2000$. La familia de curvas para el flujo turbulento áspero de transición comienza en la curva de tubo liso y se separa de ella a medida que aumenta $Re$. En el régimen completamente áspero las líneas son horizontales, una para cada rugosidad relativa.

Calcular $Re$ y $\dfrac{\varepsilon}{D}$. Comience en $Re$ en el eje horizontal, suba a la curva para la rugosidad relativa dada, y lea $\lambda$ desde el eje vertical. El valor concuerda con una solución iterativa de la ecuación de Colebrook-White porque el diagrama representa esa ecuación.

::grafico{f="1/(1.8*log(6.9/10^x)/log(10))^2;1/(1.8*log(6.9/10^x+0.00023573)/log(10))^2;1/(1.8*log(6.9/10^x+0.000018290)/log(10))^2" xmin=3 xmax=8 ymin=0 ymax=0.07 nomi=",λ" etichette="6.2,0.0265,ε/D = 0.002;6.2,0.0158,ε/D = 0.0002;6.2,0.0075,tubería lisa;6.9,0.0035,log₁₀ Re" titolo="Variación cualitativa del factor de fricción turbulento $\lambda$ con $Re$ y rugosidad relativa $\dfrac{\varepsilon}{D}$"}
:::

:::attenzione
La relación turbulenta completamente aproximada se aplica solo donde $Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D} > 200$ se mantiene.

Para un tubo de plástico con $D = 250\,\mathrm{mm}$, $\varepsilon = 0{,}02\,\mathrm{mm}$ y $Q = 90\,\mathrm{L/s}$, el resultado es $v = 1{,}83\,\mathrm{m/s}$, $Re = 4{,}58 \cdot 10^5$ y $\dfrac{\varepsilon}{D} = 8 \cdot 10^{-5}$. La ecuación de Colebrook-White da $\lambda = 0{,}0144$, mientras que la ley de Prandtl-Nikuradse daría $\lambda = 0{,}0115$, un error de $20\,\%$ en la pérdida de carga. El indicador de régimen es $4{,}4$, muy por debajo de $200$, y, por tanto, la tubería funciona en el rango aproximado de transición.
:::

## Fórmulas potenciales para cálculos de ingeniería

En el régimen completamente rudo, $\lambda$ ya no depende del número de Reynolds. El gradiente de energía puede ser representado por leyes de potencia de un solo término que simplifican los cálculos de diseño.

:::definizione{#chezy titolo="Ecuación de Chézy"}
La **ecuación de Chézy** da la velocidad media de flujo uniforme como
$$
v = \chi\,\sqrt{R\,J} ,
$$
donde $R$ es el radio hidráulico y $\chi$ es el coeficiente de Chézy, que tiene dimensiones de $\mathrm{m^{1/2}/s}$ y aumenta a medida que la pared se vuelve más lisa. Debido a que la ecuación utiliza el radio hidráulico en lugar del diámetro, se aplica tanto a las tuberías presurizadas como a los canales abiertos.
:::

:::definizione{#gauckler-strickler titolo="Ecuación de Gauckler-Strickler"}
La **ecuación de Gauckler-Strickler** especifica cómo el coeficiente de Chézy depende del radio hidráulico,
$$
v = k_s\,R^{\frac{2}{3}}\,J^{\frac{1}{2}} ,
$$
donde $k_s$, medido en $\mathrm{m^{1/3}/s}$, es el coeficiente de rugosidad. Su valor aumenta a medida que la pared se vuelve más lisa. Los valores típicos medidos en tuberías y canales en servicio son $120$ para los plásticos, de $100$ a $110$ para el acero, de $90$ a $100$ para la fundición nueva, de $70$ a $80$ para la fundición tras años de servicio, de $75$ a $85$ para el hormigón alisado y de $60$ a $70$ para el hormigón rugoso. El coeficiente $n$ de Manning, comúnmente usado en referencias de la lengua inglesa, es el recíproco de $k_s$.

La resolución del gradiente de energía da la forma habitual
$$
J = \frac{v^2}{k_s^2\,R^{\frac{4}{3}}} ,
$$
que da la pérdida directamente sin iteración. Para un tubo de hormigón con $D = 0{,}40\,\mathrm{m}$, $k_s = 80\,\mathrm{m^{1/3}/s}$ y $Q = 120\,\mathrm{L/s}$, los resultados son $v = 0{,}955\,\mathrm{m/s}$, $R = 0{,}10\,\mathrm{m}$ y $J = 0{,}00307$.
:::

:::osservazione{#legame-monomie-lambda titolo="Relación con el factor de fricción de Darcy"}
Las ecuaciones de Darcy-Weisbach y ley de potencia describen el mismo gradiente de energía, y, por tanto, sus coeficientes están relacionados. Si se iguala $v = \chi\sqrt{RJ}$ y $J = \lambda\dfrac{1}{4R}\dfrac{v^2}{2g}$, con este último expresado usando $D = 4R$, se obtiene
$$
\chi = \sqrt{\frac{8g}{\lambda}} ,
\qquad
\chi = k_s\,R^{\frac{1}{6}} .
$$
Esta comparación establece dónde se aplican las leyes de poder. El coeficiente $\chi$ depende solamente de la rugosidad, y, por tanto, se aplican las fórmulas donde $\lambda$ es independiente del número de Reynolds, es decir, en un flujo turbulento completamente rugoso. En el ejemplo anterior $\lambda = 0{,}0264$ da $\chi = 54{,}5\,\mathrm{m^{1/2}/s}$, y $k_s R^{\frac{1}{6}} = 80 \cdot 0{,}681 = 54{,}5\,\mathrm{m^{1/2}/s}$.
:::

## Pérdidas localizadas

Cuando el flujo cambia de dirección o área de sección transversal, la separación de la pared genera remolinos que disipan energía en una corta distancia. La pérdida de carga resultante se expresa como una fracción de la carga de velocidad.

:::definizione{#perdita-localizzata titolo="Coeficiente de pérdidas localizadas"}
La **pérdida menor** debido a un ajuste está escrito
$$
\Delta H_{\mathrm{loc}} = \xi\,\frac{v^2}{2g} ,
$$
donde $\xi$ es un coeficiente adimensional determinado por la geometría de ajuste y $v$ es la velocidad en una sección especificada, normalmente aguas abajo del ajuste. El valor de $v$ al que se refiere $\xi$ debe indicarse porque el producto $\xi\dfrac{v^2}{2g}$ cambia si cambia la sección de referencia.
:::

::::teorema{#borda titolo="Pérdida de Borda–Carnot en un ensanchamiento brusco"}
Considerar una tubería horizontal que se expande abruptamente desde el área $A_1$ al área $A_2 > A_1$ y lleva el caudal $Q$ con velocidades medias $v_1 = \dfrac{Q}{A_1}$ y $v_2 = \dfrac{Q}{A_2}$. Asumir una distribución de presión hidrostática en la entrada a la sección agrandada, con el valor $p_1$ actuando sobre el área completa $A_2$. La pérdida de carga es entonces
$$
\Delta H = \frac{(v_1 - v_2)^2}{2g} .
$$

En términos de velocidad aguas arriba, la **pérdida de Borda-Carnot** tiene coeficiente $\xi = \left( 1 - \dfrac{A_1}{A_2} \right)^2$. Para $A_2 \to \infty$, que corresponde a una tubería que se descarga en un depósito, $\xi = 1$. Se pierde toda la velocidad.

::schema{nodi="A,0,2,-;B,4,2,-;C,10,2,-" condotte="A-B,1;B-C,2" tratteggi="4.2,0.9 4.2,3.1;8.6,0.9 8.6,3.1" pressioni="4.2 1,4.2 3,0.8,0.8,p_1;8.6 3,8.6 1,0.8,0.8,p_2" frecce="1.0,2,2.2,2,v_1;6.0,2,7.2,2,v_2" etichette="4.2,3.45,1;8.6,3.45,2;5.9,2.72,recirculación" riferimento=0 titolo="Ensanchamiento brusco con un volumen de control que se extiende desde la sección $1$, inmediatamente aguas abajo del escalón, hasta la sección $2$, donde el flujo se ha vuelto a unir a la pared"}

:::dimostrazione
Usar la ecuación de cantidad de movimiento integral para obtener la diferencia de presión, que la ecuación de Bernoulli por sí sola no puede determinar en presencia de fricción. Luego sustituya esta diferencia de presión en el equilibrio de la carga.

Tomar la tubería entre la sección $1$, inmediatamente aguas abajo del escalón, y la sección $2$, donde el flujo se ha vuelto a unir, como el volumen de control. Proyecta la ecuación de cantidad de movimiento en el eje en la dirección del flujo. El peso actúa verticalmente y no tiene componente axial. La pared es paralela al eje y el alcance es corto, y, por tanto, se descuida la cizalladura de la pared. Las fuerzas de presión sobre las secciones son $p_1 A_2$ y $-p_2 A_2$ porque la presión $p_1$ supuesta actúa sobre el área completa $A_2$. Esto da
$$
\rho\,Q\,(v_2 - v_1) = p_1 A_2 - p_2 A_2 .
$$

Sustituir $Q = A_2 v_2$ y divide por $A_2$ para obtener
$$
\rho\,v_2\,(v_2 - v_1) = p_1 - p_2
\qquad\Longrightarrow\qquad
\frac{p_1 - p_2}{\gamma} = \frac{v_2\,(v_2 - v_1)}{g} .
$$

Aplicando la ecuación de Bernoulli para el flujo real entre las mismas dos secciones de la tubería horizontal se obtiene
$$
\Delta H = \frac{p_1 - p_2}{\gamma} + \frac{v_1^2 - v_2^2}{2g} .
$$

Sustituir la diferencia de presión que acabas de encontrar y pon los términos por encima de un denominador común:
$$
\Delta H = \frac{2\,v_2^2 - 2\,v_1 v_2 + v_1^2 - v_2^2}{2g} = \frac{v_1^2 - 2\,v_1 v_2 + v_2^2}{2g} = \frac{(v_1 - v_2)^2}{2g} .
$$

El resultado es positivo para $v_1 \neq v_2$, como lo requiere la segunda ley de la termodinámica.
:::
::::

:::osservazione{#restringimento titolo="Contracción brusca y vena contracta"}
Cuando una tubería se contrae, el flujo no llena inmediatamente la tubería más pequeña aguas abajo. Se separa del borde y se contrae hasta la sección $c$, de área $A_c = C_c A_2$, donde $C_c \approx 0{,}6$–$0{,}65$ es el coeficiente de contracción. El flujo se acelera aguas arriba de la sección contraída y disipa poca energía allí. La pérdida se produce durante la expansión subsiguiente desde la sección $A_c$ a la sección $A_2$. La aplicación de la pérdida Borda-Carnot entre esas secciones con $v_c = \dfrac{v_2}{C_c}$ da
$$
\Delta H = \frac{(v_c - v_2)^2}{2g} = \left( \frac{1}{C_c} - 1 \right)^2 \frac{v_2^2}{2g} ,
$$
o de $\xi \approx 0{,}3$ a $0{,}45$ si se toma como referencia la velocidad aguas abajo.

::schema{nodi="A,0,2,-;B,5,2,-;C,11,2,-" condotte="A-B,2;B-C,1" tratteggi="5,2.5 5.9,2.39 7.0,2.39 8.3,2.5;5,1.5 5.9,1.61 7.0,1.61 8.3,1.5" frecce="1.6,2,2.8,2,v_1;9.2,2,10.4,2,v_2" etichette="6.5,3.25,vena contraída;6.45,1.15,c" riferimento=0 titolo="Contracción brusca: el flujo se contrae a la sección $c$ y luego se expande, perdiendo carga durante la expansión"}
:::

:::osservazione{#imbocco-e-sbocco titolo="Entradas y salidas de tuberías"}
Una entrada de tubería desde un depósito es una contracción repentina desde el área del depósito hasta el área de la tubería. Las medidas dan $\xi = 0{,}5$ para un borde afilado y $\xi \approx 0{,}05$ para una entrada redondeada, donde el flujo permanece unido. Una salida a un depósito es una expansión repentina con $A_2 \to \infty$, y, por tanto, $\xi = 1$ basada en la velocidad de la tubería. Para dos depósitos en elevaciones $z_m$ y $z_v$, la ecuación de Bernoulli entre las superficies libres da
$$
z_m - z_v = \left( \lambda\,\frac{L}{D} + \sum_i \xi_i \right)\frac{v^2}{2g} ,
$$
porque la velocidad en cada depósito es cero y ambas superficies libres tienen presión manométrica cero.

::schema{nodi="A,1,5.2,-;B,1,1,-;C,10,1,-;D,10,3.2,-" condotte="A-B-C-D,0.4" acqua="-1.6,4.6 1.6,4.6 1.6,6.8 -1.6,6.8;8.6,2.8 11.8,2.8 11.8,4.4 8.6,4.4" pelo="-1.6,1.6,6.8,;8.6,11.8,4.4," solidi="-2.4,0.0 12.6,0.0 12.6,0.4 -2.4,0.4" linee="-1.6,7.2 -1.6,4.6 1.6,4.6 1.6,7.2;8.6,4.8 8.6,2.8 11.8,2.8 11.8,4.8" etichette="3.0,4.9,entrada;2.1,1.5,codo;8.1,1.5,codo;5.2,1.5,válvula de compuerta;7.2,3.3,salida" riferimento=0 titolo="Tubo entre dos depósitos que muestra pérdidas por fricción en longitudes rectas y pérdidas menores en la entrada, dos codos, la válvula de compuerta y la salida"}
:::

:::osservazione{#coefficienti-xi titolo="Coeficientes típicos de pérdidas localizadas"}
Los coeficientes de pérdida de ajuste se miden en el laboratorio y dependen de la geometría y la fabricación de cada accesorio. Los catálogos de los fabricantes dan valores para los accesorios comerciales. Los valores típicos basados en la velocidad de la tubería son

- entrada de bordes afilados $0{,}5$, entrada redondeada $0{,}05$, entrada de reentrada $1{,}0$;
- salir a un depósito $1{,}0$;
- curva de $90^\circ$ de radio largo, de $0{,}15$ a $0{,}25$, curva de $90^\circ$ de radio corto, de $0{,}30$ a $0{,}40$, codo en ángulo vivo, $1{,}1$,
- válvula de compuerta totalmente abierta, de $0{,}1$ a $0{,}2$, y a media apertura, de $5$ a $6$,
- válvula de mariposa totalmente abierta, $0{,}3$, válvula de retención, de $2$ a $3$,
- tee, fluyen a través de la rama lateral $1{,}0$.

La válvula de compuerta ilustra la regulación de flujo. Cerrándolo, aumenta $\xi$ y, por tanto, la pérdida de carga, y, por tanto, el caudal disminuye para la misma carga disponible.
:::

## Longitud equivalente y contribución relativa de las pérdidas

Para comparar el rozamiento y las pérdidas menores, expréselas en las mismas unidades.

:::definizione{#lunghezza-equivalente titolo="Longitud equivalente"}
La **longitud equivalente** de un accesorio es la longitud de la tubería recta del mismo diámetro que produce la misma pérdida de carga. $\xi\dfrac{v^2}{2g} = \lambda\dfrac{L_{\mathrm{eq}}}{D}\dfrac{v^2}{2g}$ da
$$
L_{\mathrm{eq}} = \xi\,\frac{D}{\lambda} .
$$
La adición de las longitudes equivalentes de todos los accesorios a la longitud física de la tubería da una tubería recta con la misma pérdida de carga que el sistema real. La ecuación de Darcy-Weisbach es suficiente para el cálculo. Para $D = 0{,}20\,\mathrm{m}$, $\lambda = 0{,}022$, y una válvula de compuerta con $\xi = 0{,}2$, la longitud equivalente es $L_{\mathrm{eq}} = 1{,}82\,\mathrm{m}$, respecto a $9$ diámetros de tubería.
:::

:::osservazione{#peso-delle-perdite titolo="Contribución relativa de las pérdidas por fricción y las localizadas"}
La expresión $\left( \lambda\dfrac{L}{D} + \sum_i \xi_i \right)\dfrac{v^2}{2g}$ da la relación entre los dos tipos de pérdida. La contribución de fricción escala con $\lambda\dfrac{L}{D}$ y la contribución de pérdida menor con $\sum_i \xi_i$, y, por tanto, su importancia relativa depende solo de $\dfrac{L}{D}$.

Para un tubo con $D = 0{,}15\,\mathrm{m}$, $\lambda = 0{,}024$ y $\sum \xi_i = 2{,}2$, la relación es $\lambda\dfrac{L}{D} = 3{,}2$ para $L = 20\,\mathrm{m}$, y las pérdidas menores representan $41\,\%$ del total. Para la relación $\lambda\dfrac{L}{D} = 80$ en $L = 500\,\mathrm{m}$, su participación cae a $2{,}7\,\%$. En las redes de transmisión de miles de diámetros de largo, se descuidan las pérdidas menores y las tuberías se tratan como *tuberías largas*. En la construcción de tuberías, estaciones de bombeo y centrales eléctricas, los dos tipos de pérdidas son de magnitud comparable y ambos deben calcularse. Consulte el capítulo sobre tuberías largas y sistemas de bombeo para el modelo de tubería larga.

::schema{nodi="A,0,1,-;B,13,1,-" condotte="A-B,0.5" energia="0,5.4 2,5.06 2,4.46 7,3.61 7,3.26 13,2.24" piezometrica="0,4.9 2,4.56 2,3.96 7,3.11 7,2.76 13,1.74" tratteggi="2,1.3 2,3.9;7,1.3 7,2.7" etichette="3.4,5.55,línea de energía;10.4,1.55,línea piezométrica;2.0,0.35,codo;7.0,0.35,válvula de compuerta" riferimento=0 titolo="Líneas de gradación a lo largo de una tubería de diámetro constante: las pérdidas por fricción producen pendientes y las pérdidas menores producen caídas verticales"}
:::

:::esempio{titolo="Comparación de los dos tipos de pérdida en una tubería corta"}
Un tubo de hierro fundido con $D = 150\,\mathrm{mm}$ y $60\,\mathrm{m}$ de longitud lleva $Q = 30\,\mathrm{L/s}$. Tiene una entrada de borde afilado, dos curvas $90^\circ$ con $\xi = 0{,}25$, una válvula de compuerta abierta con $\xi = 0{,}15$, y una salida en un depósito. La velocidad es $v = \dfrac{0{,}030}{0{,}01767} = 1{,}70\,\mathrm{m/s}$ y la velocidad es $\dfrac{v^2}{2g} = 0{,}147\,\mathrm{m}$.

Los coeficientes de pérdida suman $\sum \xi_i = 0{,}5 + 0{,}25 + 0{,}25 + 0{,}15 + 1 = 2{,}15$ y, por tanto, $\Delta H_{\mathrm{loc}} = 2{,}15 \cdot 0{,}147 = 0{,}316\,\mathrm{m}$. Con $\varepsilon = 0{,}1\,\mathrm{mm}$, el resultado es $Re = 2{,}55 \cdot 10^5$ y $\lambda = 0{,}0193$, por tanto, $\Delta H_{\mathrm{cont}} = 0{,}0193 \cdot 400 \cdot 0{,}147 = 1{,}13\,\mathrm{m}$. La pérdida total de la carga es $1{,}45\,\mathrm{m}$, de los cuales las pérdidas menores representan $22\,\%$. En una tubería de cuatrocientos diámetros de largo, descuidarlos cambiaría el resultado en más de una quinta parte.
:::
