---
titolo: Mecánica de fluidos
sommario: Cómo describen la densidad y la presión un fluido, cómo explican la ley de Stevin, el principio de Pascal y el principio de Arquímedes los líquidos en reposo y la flotación, y cómo describen la ecuación de continuidad y el teorema de Bernoulli los fluidos en movimiento.
---

## Densidad y presión

:::definizione{#fluido titolo="Fluido"}
Un **fluido** es un sistema que carece de forma propia y que, en reposo, no soporta esfuerzos cortantes. Una fuerza tangencial a una de sus superficies, por pequeña que sea, lo pone en movimiento. Los líquidos y los gases son fluidos. Un líquido tiene volumen propio y una superficie libre. Un gas ocupa todo el volumen disponible. Se dice que un fluido es **incompresible** si su densidad es la misma en todos los puntos y no varía con la presión. Los líquidos se comportan casi siempre como fluidos incompresibles, porque para reducir su volumen en una pequeña fracción se necesitan presiones muy altas, y en todo este tema los líquidos se consideran incompresibles.
:::

:::definizione{#densita titolo="Densidad"}
La **densidad** de un cuerpo homogéneo de masa $m$ y volumen $V$ es
$$
\rho = \frac{m}{V} ,
$$
y se mide en $\mathrm{kg/m^3}$. Algunos valores típicos son $1{,}00 \cdot 10^3\,\mathrm{kg/m^3}$ para el agua dulce, aproximadamente $1{,}03 \cdot 10^3\,\mathrm{kg/m^3}$ para el agua de mar, $13{,}6 \cdot 10^3\,\mathrm{kg/m^3}$ para el mercurio y aproximadamente $1{,}2\,\mathrm{kg/m^3}$ para el aire a temperatura ambiente. La densidad permite pasar del volumen a la masa y, por tanto, al peso. Un bloque de aluminio ($\rho = 2{,}70 \cdot 10^3\,\mathrm{kg/m^3}$) de volumen $0{,}20\,\mathrm{dm^3} = 2{,}0 \cdot 10^{-4}\,\mathrm{m^3}$ tiene una masa de $0{,}54\,\mathrm{kg}$.
:::

:::definizione{#pressione titolo="Presión"}
Sea $\vec{F}$ la fuerza que ejerce un fluido sobre una superficie plana de área $A$. La **presión** es el cociente entre la componente de $\vec{F}$ perpendicular a la superficie y el área:
$$
p = \frac{F_\perp}{A} .
$$
Si la fuerza no es uniforme, la presión en un punto es el límite de $\dfrac{\Delta F_\perp}{\Delta A}$ para superficies cada vez más pequeñas en torno al punto. La presión es una magnitud escalar y se mide en **pascales**, $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$. Un fluido en reposo solo ejerce fuerzas perpendiculares a cada superficie, porque una componente tangencial pondría en movimiento al propio fluido. Además, en un punto la presión tiene el mismo valor cualquiera que sea la orientación de la superficie sobre la que se mide. Por tanto, la fuerza de presión sobre una superficie pequeña de área $\Delta A$ tiene módulo $p\,\Delta A$ y se dirige hacia la superficie, perpendicularmente a ella. Una misma fuerza produce presiones muy distintas según el área. Una persona de peso $600\,\mathrm{N}$, de pie sobre una superficie de $0{,}040\,\mathrm{m^2}$, ejerce sobre el suelo una presión de $1{,}5 \cdot 10^4\,\mathrm{Pa}$ y, apoyada sobre un tacón de $1{,}0\,\mathrm{cm^2}$, ejerce una presión de $6{,}0 \cdot 10^6\,\mathrm{Pa}$.
:::

:::osservazione{#unita-di-pressione titolo="Otras unidades de presión"}
Además del pascal se utilizan el **bar**, $1\,\mathrm{bar} = 10^5\,\mathrm{Pa}$, la **atmósfera**, $1\,\mathrm{atm} = 1{,}013 \cdot 10^5\,\mathrm{Pa}$, que es la presión media del aire al nivel del mar, y el **milímetro de mercurio**, $1\,\mathrm{mmHg} \approx 133\,\mathrm{Pa}$, por lo que $1\,\mathrm{atm} = 760\,\mathrm{mmHg}$. En los ejercicios se representa la presión atmosférica por $p_0 = 1{,}013 \cdot 10^5\,\mathrm{Pa}$ y se debe convertir cada valor a pascales antes de utilizarlo en las fórmulas.
:::

## Ley de Stevin

::::teorema{#legge-di-stevino titolo="Ley de Stevin"}
Sea un fluido incompresible de densidad $\rho$ en reposo en el campo gravitatorio uniforme $g$, y sea $y$ la cota medida a lo largo de la vertical en sentido ascendente. Para dos puntos del fluido situados a las cotas $y_1$ e $y_2$ se cumple
$$
p_2 = p_1 + \rho g\,(y_1 - y_2) .
$$
En particular, todos los puntos situados a la misma cota tienen la misma presión y, si la superficie libre está en contacto con el aire a la presión $p_0$, a una profundidad $h$ por debajo de la superficie la presión es
$$
p = p_0 + \rho g h .
$$
La ley establece que la presión en un líquido depende *solo* de la profundidad y aumenta linealmente con ella, con independencia de la forma del recipiente. En el agua $\rho g = 9{,}81 \cdot 10^3\,\mathrm{Pa/m}$, por lo que a $10\,\mathrm{m}$ de profundidad la presión es $1{,}013 \cdot 10^5 + 0{,}981 \cdot 10^5 \approx 1{,}99 \cdot 10^5\,\mathrm{Pa}$, aproximadamente el doble de la atmosférica.

::grafico{f="1.013+0.0981*x" xmin=0 xmax=20 ymin=0 ymax=3.4 nomi="h,p" punti="0,1.013,pieno;10,1.994,pieno" segmenti="10,0,10,1.994;0,1.994,10,1.994" titolo="Presión absoluta $p$ (en $10^5\,\mathrm{Pa}$) a la profundidad $h$ (en metros) en el agua. La recta $p = p_0 + \rho g h$ asciende aproximadamente $0{,}98 \cdot 10^5\,\mathrm{Pa}$ cada $10\,\mathrm{m}$"}

:::dimostrazione
Se considera, en el interior del fluido, un cilindro imaginario de eje vertical, con bases de área $A$ situadas a las cotas $y_2 < y_1$ y altura $y_1 - y_2$. El líquido contenido en el cilindro está en reposo, por lo que la resultante de las fuerzas que actúan sobre él es nula. Las fuerzas de presión sobre la superficie lateral son horizontales y, puesto que el fluido también está en equilibrio en la dirección horizontal, su resultante es nula. En la dirección vertical actúan tres fuerzas, la fuerza $p_1 A$ hacia abajo sobre la base superior, la fuerza $p_2 A$ hacia arriba sobre la base inferior y el peso $mg = \rho A\,(y_1 - y_2)\,g$, donde se ha utilizado el hecho de que la densidad es uniforme. Del equilibrio en la dirección vertical se obtiene
$$
p_2 A - p_1 A - \rho g A\,(y_1 - y_2) = 0 ,
$$
y al dividir por $A$ se obtiene la tesis. En un cilindro horizontal el peso carece de componentes en la dirección del eje, por lo que las presiones sobre las dos bases son iguales y, por tanto, los puntos situados a la misma cota tienen la misma presión. Por último, tomando el punto $1$ en la superficie libre, donde $p_1 = p_0$, y haciendo $h = y_1 - y_2$, se obtiene $p = p_0 + \rho g h$.

::grafico{assi=0 uguale=1 linee="1,4.6 1,0 7,0 7,4.6" poligoni="1,0 7,0 7,4 1,4;3.5,1 4.5,1 4.5,2.5 3.5,2.5" segmenti="3.5,1,4.5,1;4.5,1,4.5,2.5;4.5,2.5,3.5,2.5;3.5,2.5,3.5,1;0.4,1,3.5,1;0.4,2.5,3.5,2.5" vettori="4,3.3,4,2.5,p₁A;4,0.2,4,1,p₂A;4,1.75,4,1.2,mg" etichette="0,1.12,y₂;0,2.62,y₁" xmin=-0.2 xmax=8 ymin=-0.2 ymax=4.8 titolo="El cilindro de líquido comprendido entre las cotas $y_2$ e $y_1$ está en equilibrio bajo la acción del peso y de las fuerzas de presión sobre las dos bases"}

:::
::::

:::definizione{#pressione-assoluta-e-relativa titolo="Presión absoluta y presión relativa"}
La presión $p$ que aparece en la ley de Stevin es la **presión absoluta**. La diferencia $p - p_0$ entre la presión absoluta y la atmosférica se llama **presión relativa** (o manométrica). Es la magnitud que miden los manómetros y los medidores de presión de los neumáticos, que marcan cero al aire libre. En un líquido cuya superficie libre está en contacto con la atmósfera, la presión relativa a la profundidad $h$ es $\rho g h$. La distinción es importante para calcular fuerzas. En una pared con líquido a un lado y aire al otro, la presión atmosférica actúa sobre ambas caras, por lo que la fuerza resultante se calcula únicamente con la presión relativa.
:::

:::osservazione{#vasi-comunicanti titolo="Vasos comunicantes y tubo en U"}
En recipientes comunicados entre sí que contienen el mismo líquido en reposo, las superficies libres, todas a la presión $p_0$, se encuentran a la misma cota, cualquiera que sea la forma de los recipientes. Es una consecuencia directa de la **ley de Stevin**, porque los puntos de un mismo líquido sometidos a la misma presión están a la misma cota. Si un tubo en U contiene dos líquidos inmiscibles de densidades $\rho_1$ y $\rho_2$, se elige la cota de la superficie de separación. Los puntos $A$ y $B$ situados a esa cota en las dos ramas pertenecen a la misma masa continua de líquido, por lo que tienen la misma presión. Si se representan por $h_1$ y $h_2$ las alturas de las columnas de líquido por encima de esa cota, se tiene $p_0 + \rho_1 g h_1 = p_0 + \rho_2 g h_2$, es decir,
$$
\rho_1 h_1 = \rho_2 h_2 .
$$
Las alturas son inversamente proporcionales a las densidades, y la comparación entre las columnas permite medir la densidad de un líquido respecto a la del agua.

::grafico{assi=0 uguale=1 linee="1,5.2 1,0 5,0 5,5.2;2,5.2 2,1 4,1 4,5.2" poligoni="1,0 5,0 5,4 4,4 4,1 2,1 2,2 1,2;1,0 5,0 5,4 4,4 4,1 2,1 2,2 1,2;1,2 2,2 2,4.5 1,4.5" segmenti="0.4,2,5.6,2;0.6,2,0.6,4.5;5.4,2,5.4,4" punti="1.5,2,pieno,A;4.5,2,pieno,B" etichette="0.15,3.3,h₁;5.55,3.1,h₂;1.15,3.6,aceite;4.1,3.3,agua" xmin=0 xmax=6.2 ymin=-0.2 ymax=5.3 titolo="Tubo en U con aceite y agua. Los puntos $A$ y $B$ se encuentran a la misma cota en el mismo líquido, por lo que $\rho_1 g h_1 = \rho_2 g h_2$"}

:::

:::osservazione{#barometro titolo="Barómetro de Torricelli"}
Se invierte un tubo de aproximadamente un metro de longitud, cerrado por un extremo y lleno de mercurio, en una cubeta de mercurio. El mercurio desciende hasta una altura $h$ sobre la superficie del mercurio de la cubeta y por encima queda un volumen en el que la presión es despreciable. El punto del tubo situado a la altura de la superficie del mercurio de la cubeta tiene la misma presión $p_0$ que el aire, y por la **ley de Stevin** se cumple $p_0 = 0 + \rho_{\mathrm{Hg}}\, g h$. El barómetro mide, por tanto, la presión atmosférica mediante una altura. Con $h = 760\,\mathrm{mm}$ se obtiene $p_0 = 13{,}6 \cdot 10^3 \cdot 9{,}81 \cdot 0{,}760 \approx 1{,}01 \cdot 10^5\,\mathrm{Pa}$. Con agua, que es $13{,}6$ veces menos densa, la columna equivalente tiene una altura de $\dfrac{p_0}{\rho g} \approx 10{,}3\,\mathrm{m}$.
:::

:::richiamo{titolo="Integral definida"}
Si una magnitud se distribuye a lo largo de un intervalo $[a, b]$ con una contribución $f(y)\,dy$ en cada tramo de longitud $dy$, el total es $\displaystyle\int_a^b f(y)\,dy$. Para el cálculo se remite al tema de las integrales definidas de Cálculo I.
:::

::::teorema{#forza-su-una-parete titolo="Fuerza sobre una pared vertical"}
Un líquido de densidad $\rho$ en reposo, con la superficie libre en contacto con el aire, moja una pared vertical rectangular de anchura $w$ hasta una altura $H$, y al otro lado de la pared hay aire a la presión $p_0$. Entonces la fuerza resultante que ejerce el líquido sobre la pared es perpendicular a ella y tiene módulo
$$
F = \frac{1}{2}\,\rho g w H^2 .
$$
La fuerza crece con el cuadrado de la profundidad, razón por la que las presas son más gruesas en la base que en la parte superior. Para una compuerta de $4{,}0\,\mathrm{m}$ de anchura con una altura de agua de $3{,}0\,\mathrm{m}$ se tiene $F = \dfrac{1}{2} \cdot 1000 \cdot 9{,}81 \cdot 4{,}0 \cdot 9{,}0 \approx 1{,}77 \cdot 10^5\,\mathrm{N}$.

:::dimostrazione
La presión no es uniforme sobre la pared, por lo que esta se divide en franjas horizontales de altura $dz$, a la profundidad $z$, en cada una de las cuales la presión puede considerarse constante. Sobre la franja, de área $w\,dz$, la presión relativa es $\rho g z$, porque la presión atmosférica actúa sobre ambas caras de la pared y su contribución se anula. Todas las fuerzas sobre las franjas son perpendiculares a la pared, por lo que se suman como números y la fuerza total es la integral
$$
F = \int_0^H \rho g z\, w\, dz = \rho g w \left[ \frac{z^2}{2} \right]_0^H = \frac{1}{2}\,\rho g w H^2 .
$$
El mismo resultado se escribe $F = \rho g\,\dfrac{H}{2}\,(wH)$. Es el área mojada multiplicada por la presión relativa a media altura, que es la presión media porque la presión aumenta linealmente con la profundidad.
:::
::::

## Principio de Pascal y prensa hidráulica

:::teorema{#principio-di-pascal titolo="Principio de Pascal"}
Una variación de presión producida en un punto de un fluido incompresible en reposo, contenido en un recipiente cerrado, se transmite sin cambios a todos los puntos del fluido y a las paredes del recipiente. Es un principio experimental formulado por Pascal. En el caso de los líquidos también es una consecuencia de la **ley de Stevin**, porque la relación $p_2 = p_1 + \rho g\,(y_1 - y_2)$ indica que, si $p_1$ aumenta en $\Delta p$, también $p_2$ aumenta en $\Delta p$. El principio permite multiplicar las fuerzas en dispositivos hidráulicos como los frenos de los automóviles, los elevadores y las prensas. Por ejemplo, si un émbolo de área $2{,}0\,\mathrm{cm^2}$ ejerce una fuerza de $10\,\mathrm{N}$ sobre el líquido de un circuito cerrado, la presión en cada punto del circuito aumenta en $\dfrac{10}{2{,}0 \cdot 10^{-4}} = 5{,}0 \cdot 10^4\,\mathrm{Pa}$.
:::

::::teorema{#torchio-idraulico titolo="Prensa hidráulica"}
Dos cilindros verticales de secciones $A_1 < A_2$, cerrados por émbolos de masa despreciable situados a la misma cota, están unidos por un conducto lleno de líquido incompresible. Si sobre el émbolo pequeño actúa la fuerza $F_1$, el émbolo grande está en equilibrio con la fuerza
$$
F_2 = \frac{A_2}{A_1}\, F_1 ,
$$
y si el émbolo pequeño desciende $s_1$, el émbolo grande asciende $s_2 = \dfrac{A_1}{A_2}\, s_1$. La prensa multiplica la fuerza por la razón entre las áreas y divide el desplazamiento por esa misma razón, por lo que el trabajo $F_1 s_1 = F_2 s_2$ es el mismo en ambos émbolos. Con $A_2 = 100\,A_1$ una fuerza de $50\,\mathrm{N}$ sostiene una carga de $5000\,\mathrm{N}$, pero para elevarla $1\,\mathrm{cm}$ el émbolo pequeño debe descender $1\,\mathrm{m}$.

::grafico{assi=0 uguale=1 linee="1,4 1,0 6,0 6,4;1.6,4 1.6,0.8 3,0.8 3,4;1,2.5 1.6,2.5 1.6,2.7 1,2.7 1,2.5;3,2.5 6,2.5 6,2.7 3,2.7 3,2.5" poligoni="1,0 6,0 6,2.5 3,2.5 3,0.8 1.6,0.8 1.6,2.5 1,2.5" vettori="1.3,3.6,1.3,2.75,F₁;4.5,2.75,4.5,4,F₂" etichette="1.75,2.6,A₁;5.2,2.1,A₂" xmin=0.4 xmax=7 ymin=-0.2 ymax=4.2 titolo="Prensa hidráulica. La presión $\dfrac{F_1}{A_1}$ se transmite al émbolo grande, que recibe la fuerza $F_2 = \dfrac{A_2}{A_1}\,F_1$"}

:::dimostrazione
La fuerza $F_1$ produce debajo del émbolo pequeño un aumento de presión $\dfrac{F_1}{A_1}$ respecto a la presión debida únicamente al líquido. Los dos émbolos están a la misma cota, por lo que, según el **principio de Pascal**, la misma variación de presión actúa sobre el émbolo grande, que recibe la fuerza $F_2 = \dfrac{F_1}{A_1}\, A_2$. El líquido es incompresible, por lo que el volumen $A_1 s_1$ que sale del cilindro pequeño entra en el cilindro grande y, por tanto, de $A_1 s_1 = A_2 s_2$ se deduce la relación entre los desplazamientos. Al multiplicar las dos relaciones miembro a miembro se obtiene $F_2 s_2 = F_1 s_1$.
:::
::::

## Principio de Arquímedes

::::teorema{#principio-di-archimede titolo="Principio de Arquímedes"}
Un cuerpo sumergido total o parcialmente en un fluido en reposo de densidad $\rho_f$ recibe del fluido una fuerza vertical dirigida hacia arriba, llamada **empuje de Arquímedes**, de módulo igual al peso del fluido desplazado:
$$
S = \rho_f\, V_{\mathrm{imm}}\, g ,
$$
donde $V_{\mathrm{imm}}$ es el volumen de la parte sumergida del cuerpo. El empuje se aplica en el centro de gravedad del fluido desplazado, llamado centro de empuje. La denominación de principio es histórica, porque el resultado se deduce de la **ley de Stevin**. El empuje depende de la densidad del fluido y del volumen sumergido, y permite calcular el peso aparente de los cuerpos sumergidos y las condiciones de flotación. Por ejemplo, un cuerpo de volumen $2{,}0\,\mathrm{dm^3}$ totalmente sumergido en agua recibe un empuje de $1000 \cdot 2{,}0 \cdot 10^{-3} \cdot 9{,}81 \approx 19{,}6\,\mathrm{N}$, cualquiera que sea el material del que esté hecho.

::grafico{assi=0 uguale=1 linee="1,5.6 1,0 7,0 7,5.6;3,1.5 5,1.5 5,3 3,3 3,1.5" poligoni="1,0 4,0 4,1.5 3,1.5 3,3 5,3 5,1.5 4,1.5 4,0 7,0 7,5 1,5" vettori="4,3.85,4,3.05,F₁;4,0.15,4,1.45,F₂;2.2,2.25,2.95,2.25;5.8,2.25,5.05,2.25" xmin=0.4 xmax=7.6 ymin=-0.2 ymax=5.7 titolo="Las fuerzas de presión laterales se anulan. En la base inferior, situada a mayor profundidad, la fuerza es mayor y la diferencia $F_2 - F_1$ es el empuje"}

:::dimostrazione
Se considera primero un paralelepípedo sumergido, con las bases horizontales de área $A$ situadas a las cotas $y_2 < y_1$. Las fuerzas de presión sobre las caras laterales se anulan dos a dos, porque a la misma profundidad actúan sobre las caras opuestas presiones iguales en sentidos opuestos. Sobre la base superior actúa la fuerza $F_1 = p_1 A$ hacia abajo y sobre la inferior la fuerza $F_2 = p_2 A$ hacia arriba. Por la **ley de Stevin** $p_2 - p_1 = \rho_f g\,(y_1 - y_2)$, por lo que la resultante está dirigida hacia arriba y vale
$$
F_2 - F_1 = \rho_f g\,(y_1 - y_2)\,A = \rho_f\, V g .
$$
Para un cuerpo de forma cualquiera se razona por sustitución. Se imagina que se retira el cuerpo y se llena la región que ocupaba con el mismo fluido que lo rodea. Este fluido está en equilibrio, por lo que la resultante de las fuerzas de presión sobre su superficie es opuesta a su peso. Es vertical, dirigida hacia arriba, de módulo $\rho_f V_{\mathrm{imm}}\, g$, y su recta de acción pasa por el centro de gravedad del fluido que sustituye al cuerpo. Las fuerzas de presión dependen únicamente del fluido exterior y de la forma de la superficie, con independencia de lo que esta encierre. Por tanto, sobre el cuerpo actúa la misma resultante. Si el cuerpo está solo parcialmente sumergido, sobre la parte emergida actúa la presión atmosférica $p_0$, uniforme porque se desprecia el peso del aire. Una presión uniforme sobre toda la superficie cerrada del cuerpo tiene resultante nula, por lo que solo queda la presión relativa sobre la parte sumergida y el razonamiento por sustitución se aplica a la región que ocupa la parte sumergida.
:::
::::

:::osservazione{#peso-apparente titolo="Peso aparente"}
Un cuerpo de peso $P$ suspendido de un dinamómetro y totalmente sumergido en un líquido de densidad $\rho_f$ está en equilibrio bajo la acción del peso, el empuje $S$ y la fuerza del dinamómetro. El dinamómetro marca, por tanto, el **peso aparente**
$$
P_{\mathrm{app}} = P - S = (\rho_c - \rho_f)\, V g ,
$$
donde $\rho_c$ es la densidad del cuerpo y $V$ su volumen. El peso aparente permite medir el volumen y la densidad de un cuerpo de forma irregular. La diferencia $P - P_{\mathrm{app}} = \rho_f V g$ da el volumen, y el cociente
$$
\frac{P}{P - P_{\mathrm{app}}} = \frac{\rho_c}{\rho_f}
$$
da la densidad respecto a la del líquido.
:::

## Flotación

::::teorema{#condizione-di-galleggiamento titolo="Condición de flotación"}
Sea un cuerpo homogéneo de densidad $\rho_c$ y volumen $V$ en un líquido de densidad $\rho_f$, y despréciense las fuerzas que ejerce el aire. Entonces:

- si $\rho_c < \rho_f$, el cuerpo flota en equilibrio con una fracción de volumen sumergido igual a
$$
\frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f} ;
$$
- si $\rho_c = \rho_f$, el cuerpo totalmente sumergido está en equilibrio a cualquier profundidad;
- si $\rho_c > \rho_f$, el cuerpo se hunde.

El comportamiento del cuerpo depende, por tanto, únicamente de la comparación entre las densidades, y la fracción sumergida se calcula sin conocer las dimensiones. Para un cuerpo no homogéneo o para un cuerpo hueco, como un barco, se utiliza la densidad media $\dfrac{m}{V}$, donde $V$ incluye también las cavidades cerradas.

::grafico{assi=0 uguale=1 linee="1,4.4 1,0 7,0 7,4.4;3,1.8 5,1.8 5,3.8 3,3.8 3,1.8" poligoni="1,0 7,0 7,3 5,3 5,1.8 3,1.8 3,3 1,3" vettori="3.85,2.8,3.85,1.6,P;4.15,2.4,4.15,3.6,S" xmin=0.4 xmax=7.6 ymin=-0.2 ymax=4.5 titolo="Un bloque cuya densidad es $0{,}6$ veces la del agua flota con una fracción $0{,}6$ del volumen sumergida. El peso $P$ y el empuje $S$ son iguales y opuestos"}

:::dimostrazione
El cuerpo totalmente sumergido recibe el empuje $\rho_f V g$ y tiene peso $\rho_c V g$, por lo que la resultante vertical, positiva hacia arriba, es $(\rho_f - \rho_c)\,V g$. Si $\rho_c > \rho_f$, la resultante está dirigida hacia abajo y el cuerpo se hunde. Si $\rho_c = \rho_f$, es nula en cualquier posición. Si $\rho_c < \rho_f$, la resultante está dirigida hacia arriba, por lo que el cuerpo asciende y emerge parcialmente. A medida que emerge disminuye el volumen sumergido y con él el empuje, hasta que el empuje iguala al peso. En equilibrio se cumple, por tanto, $\rho_f V_{\mathrm{imm}}\, g = \rho_c V g$, de donde se obtiene la fracción sumergida.
:::
::::

:::esempio{titolo="Iceberg"}
El hielo tiene una densidad de $917\,\mathrm{kg/m^3}$ y el agua de mar de $1025\,\mathrm{kg/m^3}$, por lo que un bloque de hielo flota con una fracción sumergida de $\dfrac{917}{1025} \approx 0{,}895$. Emerge aproximadamente el $10{,}5\,\%$ del volumen, y la parte visible de un iceberg es una pequeña fracción del total.
:::

:::attenzione
El empuje se calcula con la densidad del *fluido* y con el volumen *sumergido*. La densidad del cuerpo solo interviene en el peso. Un cubo de hierro y un cubo de madera de $10\,\mathrm{cm}$ de arista, ambos totalmente sumergidos en agua, reciben el mismo empuje $1000 \cdot 10^{-3} \cdot 9{,}81 \approx 9{,}8\,\mathrm{N}$. Al soltar el cubo de madera, este asciende porque su peso es menor que $9{,}8\,\mathrm{N}$.
:::

## Fluidos en movimiento: caudal y ecuación de continuidad

:::definizione{#fluido-ideale titolo="Fluido ideal y flujo estacionario"}
El flujo de un fluido es **estacionario** si en cada punto fijo del espacio la velocidad y la presión del fluido no varían con el tiempo, aunque cada partícula cambie de velocidad al desplazarse. En régimen estacionario las trayectorias de las partículas son las **líneas de corriente**, tangentes en cada punto al vector velocidad, y el conjunto de las líneas de corriente que atraviesan el contorno de una pequeña superficie forma un *tubo de flujo*, por cuyas paredes no sale el fluido. Se llama **fluido ideal** a un fluido incompresible y sin rozamiento interno (viscosidad nula), en régimen estacionario. Es el modelo en el que se cumplen la ecuación de continuidad y el teorema de Bernoulli, y describe bien el agua que circula por conductos no demasiado largos a velocidades moderadas.
:::

:::definizione{#portata titolo="Caudal"}
Sea $A$ el área de una sección de un conducto perpendicular al movimiento, y sea $v$ la velocidad del fluido a través de ella, que se supone uniforme en toda la sección. El **caudal** es el volumen de fluido que atraviesa la sección por unidad de tiempo:
$$
Q = \frac{dV}{dt} = A v ,
$$
y se mide en $\mathrm{m^3/s}$. A menudo se utilizan los litros por segundo, con $1\,\mathrm{L/s} = 10^{-3}\,\mathrm{m^3/s}$. La relación $Q = Av$ se obtiene observando que en un intervalo $dt$ atraviesa la sección el fluido contenido en un cilindro de base $A$ y altura $v\,dt$. El **caudal másico** es $\rho Q$, en $\mathrm{kg/s}$. Un tubo de sección $2{,}0\,\mathrm{cm^2}$ por el que circula agua a $1{,}5\,\mathrm{m/s}$ tiene un caudal de $3{,}0 \cdot 10^{-4}\,\mathrm{m^3/s}$, es decir, $0{,}30\,\mathrm{L/s}$.
:::

::::teorema{#equazione-di-continuita titolo="Ecuación de continuidad"}
En un conducto o en un tubo de flujo por el que circula un fluido incompresible en régimen estacionario, el caudal es el mismo en todas las secciones. Para dos secciones de áreas $A_1$ y $A_2$, con velocidades $v_1$ y $v_2$,
$$
A_1 v_1 = A_2 v_2 .
$$
La velocidad es inversamente proporcional al área de la sección, por lo que el fluido se acelera donde el conducto se estrecha. Si el diámetro de un tubo circular se reduce a la mitad, el área se reduce a la cuarta parte y la velocidad se cuadruplica.

::grafico{assi=0 uguale=1 linee="0,1.2 3,1.2 5,0.85 8,0.85;0,-1.2 3,-1.2 5,-0.85 8,-0.85" poligoni="0,1.2 3,1.2 5,0.85 8,0.85 8,-0.85 5,-0.85 3,-1.2 0,-1.2" segmenti="1.5,-1.2,1.5,1.2;6.5,-0.85,6.5,0.85" vettori="0.3,0.5,1.1,0.5,v₁;5.4,0.4,7,0.4,v₂" etichette="1.65,-0.95,A₁;6.65,-0.65,A₂" xmin=0 xmax=8 ymin=-1.6 ymax=1.6 titolo="Donde la sección se reduce a la mitad, la velocidad se duplica, porque el caudal $Q = A_1 v_1 = A_2 v_2$ es el mismo en todas las secciones"}

:::dimostrazione
Se considera el fluido comprendido entre las secciones $A_1$ y $A_2$. En un intervalo de tiempo $dt$ entra por la primera sección la masa $\rho A_1 v_1\, dt$ y sale por la segunda la masa $\rho A_2 v_2\, dt$, mientras que por las paredes laterales no pasa fluido. Puesto que el flujo es estacionario, la masa contenida entre las dos secciones no varía con el tiempo, por lo que la masa que entra es igual a la que sale, $\rho A_1 v_1\, dt = \rho A_2 v_2\, dt$. El fluido es incompresible, por lo que la densidad es la misma en ambas secciones y se simplifica junto con $dt$, lo que da $A_1 v_1 = A_2 v_2$.
:::
::::

## Teorema de Bernoulli

:::richiamo{titolo="Teorema de la energía cinética"}
La variación de energía cinética de un sistema es igual al trabajo total de las fuerzas que actúan sobre él, $\Delta K = L_{\mathrm{tot}}$. Se remite al tema del trabajo y la energía.
:::

::::teorema{#teorema-di-bernoulli titolo="Teorema de Bernoulli"}
Sea un fluido ideal de densidad $\rho$ que circula por un conducto. Para dos secciones cualesquiera del conducto situadas a las cotas $y_1$ e $y_2$, con presiones $p_1$ y $p_2$ y velocidades $v_1$ y $v_2$, se cumple
$$
p_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2 ,
$$
es decir, la cantidad $p + \dfrac{1}{2}\rho v^2 + \rho g y$ es constante a lo largo del conducto. Cada término es una energía por unidad de volumen. $\dfrac{1}{2}\rho v^2$ es la energía cinética, $\rho g y$ la energía potencial gravitatoria y $p$ el trabajo que realizan las fuerzas de presión para impulsar una unidad de volumen de fluido. El teorema expresa la conservación de la energía para un fluido sin rozamiento y, junto con la ecuación de continuidad, permite calcular velocidades y presiones. En un conducto horizontal donde la velocidad pasa de $1{,}0$ a $3{,}0\,\mathrm{m/s}$, la presión del agua disminuye en $\dfrac{1}{2} \cdot 1000 \cdot (9{,}0 - 1{,}0) = 4{,}0 \cdot 10^3\,\mathrm{Pa}$.

::grafico{assi=0 uguale=1 linee="0,1.6 3,1.6 5,3.4 8,3.4;0,0.4 3,0.4 5,2.6 8,2.6" poligoni="0,1.6 3,1.6 5,3.4 8,3.4 8,2.6 5,2.6 3,0.4 0,0.4" segmenti="1.5,0.4,1.5,1.6;6.5,2.6,6.5,3.4;-0.3,1,1.5,1;-0.3,3,6.5,3" vettori="0.3,1.3,1.1,1.3,v₁;6.7,2.85,7.9,2.85,v₂" etichette="-0.3,1.15,y₁;-0.3,3.15,y₂;1.6,0.55,A₁;6.6,2.7,A₂" xmin=-0.4 xmax=8.4 ymin=0 ymax=3.8 titolo="El fluido comprendido entre las secciones $A_1$ y $A_2$ asciende desde la cota $y_1$ hasta la cota $y_2$ y se acelera de $v_1$ a $v_2$"}

:::dimostrazione
Se considera el fluido comprendido, en el instante $t$, entre las secciones $A_1$ y $A_2$. En el intervalo $dt$ la sección posterior avanza $v_1\, dt$ y la anterior $v_2\, dt$. Por la **ecuación de continuidad** los dos volúmenes barridos son iguales, $dV = A_1 v_1\, dt = A_2 v_2\, dt$, y contienen la misma masa $dm = \rho\, dV$.

Se calcula el trabajo de las fuerzas sobre el fluido considerado. El fluido que va detrás empuja la sección posterior con la fuerza $p_1 A_1$ en el sentido del movimiento, que realiza el trabajo $p_1 A_1 v_1\, dt = p_1\, dV$. El fluido que va delante actúa sobre la sección anterior con la fuerza $p_2 A_2$ opuesta al movimiento, que realiza el trabajo $-p_2\, dV$. Las paredes del conducto ejercen fuerzas perpendiculares a la velocidad, porque el fluido carece de rozamiento, por lo que no realizan trabajo. El flujo es estacionario, por lo que la parte del fluido comprendida entre las dos posiciones intermedias tiene la misma distribución de velocidades y cotas antes y después. El efecto global del desplazamiento es que la masa $dm$ pasa de la cota $y_1$ con velocidad $v_1$ a la cota $y_2$ con velocidad $v_2$. El trabajo del peso es, por tanto, $-dm\, g\,(y_2 - y_1)$ y la variación de energía cinética es $\dfrac{1}{2}\, dm\,(v_2^2 - v_1^2)$.

Por el **teorema de la energía cinética**
$$
\frac{1}{2}\,\rho\, dV\,(v_2^2 - v_1^2) = (p_1 - p_2)\, dV - \rho\, dV\, g\,(y_2 - y_1) ,
$$
y al dividir por $dV$ y pasar al primer miembro los términos con índice $1$ se obtiene la tesis.
:::
::::

:::osservazione{#bernoulli-e-stevino titolo="Bernoulli para un fluido en reposo"}
Si el fluido está en reposo, $v_1 = v_2 = 0$ y el teorema de Bernoulli se reduce a $p_2 = p_1 + \rho g\,(y_1 - y_2)$, es decir, a la **ley de Stevin**. En cambio, si el conducto es horizontal, $y_1 = y_2$ y queda $p_1 + \dfrac{1}{2}\rho v_1^2 = p_2 + \dfrac{1}{2}\rho v_2^2$, por lo que donde la velocidad es mayor la presión es menor. En esta relación se basa el tubo de Venturi.
:::

## Aplicaciones: Torricelli y Venturi

::::teorema{#teorema-di-torricelli titolo="Teorema de Torricelli"}
Un depósito abierto contiene un líquido ideal y en su pared hay un orificio de área $a$ mucho menor que el área $A$ de la superficie libre, a una profundidad $h$ por debajo de la superficie libre. Entonces el líquido sale por el orificio con velocidad
$$
v = \sqrt{2 g h} .
$$
Es la misma velocidad que adquiere un cuerpo en caída libre desde una altura $h$. El teorema proporciona el caudal a través del orificio, $Q = a\sqrt{2gh}$, y, junto con las leyes del movimiento de un proyectil, la trayectoria del chorro. Por un orificio situado $1{,}25\,\mathrm{m}$ por debajo de la superficie el agua sale a $\sqrt{2 \cdot 9{,}81 \cdot 1{,}25} \approx 4{,}95\,\mathrm{m/s}$.

::grafico{assi=0 uguale=1 curve="2.5+t,0.4-t^2/8.4,0,1.833" linee="0.5,3.2 0.5,0 2.5,0 2.5,0.3;2.5,0.5 2.5,3.2;2.5,0 4.6,0" poligoni="0.5,0 2.5,0 2.5,2.5 0.5,2.5" vettori="2.5,0.4,3.2,0.4,v" segmenti="2.2,0.4,2.2,2.5" etichette="1.95,1.4,h" xmin=0 xmax=4.8 ymin=-0.2 ymax=3.3 titolo="Por el orificio situado a una profundidad $h$ bajo la superficie libre el líquido sale con velocidad $v = \sqrt{2 g h}$ y describe un arco de parábola"}

:::dimostrazione
Se aplica el **teorema de Bernoulli** entre un punto de la superficie libre y un punto del chorro justo a la salida del orificio, tomando como cota cero la del orificio. Ambos puntos están en contacto con el aire, por lo que tienen presión $p_0$. Por la **ecuación de continuidad** la superficie libre desciende con velocidad $\dfrac{a}{A}\, v$, que se desprecia porque $a \ll A$. Entonces
$$
p_0 + 0 + \rho g h = p_0 + \frac{1}{2}\rho v^2 + 0 ,
$$
y al despejar $v$ se obtiene $v = \sqrt{2gh}$. Si el área del orificio no es despreciable, el mismo cálculo teniendo en cuenta la velocidad de la superficie da $v = \sqrt{\dfrac{2gh}{1 - \left( \dfrac{a}{A} \right)^2}}$.
:::
::::

::::teorema{#tubo-di-venturi titolo="Tubo de Venturi"}
Un conducto horizontal de sección $A_1$ presenta un estrechamiento de sección $A_2 < A_1$ y por él circula un fluido ideal de densidad $\rho$. Si la diferencia de presión entre la sección ancha y el estrechamiento es $\Delta p = p_1 - p_2$, la velocidad en la sección ancha es
$$
v_1 = \sqrt{\frac{2\,\Delta p}{\rho\left( \dfrac{A_1^2}{A_2^2} - 1 \right)}} ,
$$
y el caudal es $Q = A_1 v_1$. El tubo de Venturi es, por tanto, un caudalímetro que solo requiere medir una diferencia de presión. Cuando la presión se lee mediante dos tubos verticales abiertos, conectados a las dos secciones y llenos del mismo líquido que circula por el conducto, la **ley de Stevin** aplicada a los tubos da $\Delta p = \rho g\, \Delta h$, donde $\Delta h$ es el desnivel entre las columnas.

::grafico{assi=0 uguale=1 linee="0,1 1.3,1 1.3,3.6;1.7,3.6 1.7,1 2.5,1 3.5,0.5 3.8,0.5 3.8,3.6;4.2,3.6 4.2,0.5 4.5,0.5 5.5,1 8,1;0,-1 2.5,-1 3.5,-0.5 4.5,-0.5 5.5,-1 8,-1" poligoni="0,1 1.3,1 1.3,3 1.7,3 1.7,1 2.5,1 3.5,0.5 3.8,0.5 3.8,1.8 4.2,1.8 4.2,0.5 4.5,0.5 5.5,1 8,1 8,-1 5.5,-1 4.5,-0.5 3.5,-0.5 2.5,-1 0,-1" segmenti="1.7,3,4.8,3;4.2,1.8,4.8,1.8;4.8,1.8,4.8,3" etichette="4.95,2.35,Δh;0.95,-0.75,A₁;3.6,-0.3,A₂" vettori="0.3,0.4,0.7,0.4,v₁;3.2,0.2,4.8,0.2,v₂" xmin=0 xmax=8 ymin=-1.4 ymax=3.8 titolo="Tubo de Venturi. En el estrechamiento la velocidad es mayor y la presión menor, y el desnivel $\Delta h$ en los tubos verticales mide $p_1 - p_2$"}

:::dimostrazione
Por la **ecuación de continuidad** $v_2 = \dfrac{A_1}{A_2}\, v_1$. El conducto es horizontal, por lo que el **teorema de Bernoulli** entre las dos secciones da
$$
p_1 - p_2 = \frac{1}{2}\rho\,(v_2^2 - v_1^2) = \frac{1}{2}\rho\, v_1^2 \left( \frac{A_1^2}{A_2^2} - 1 \right) .
$$
Puesto que $A_1 > A_2$, el factor $\dfrac{A_1^2}{A_2^2} - 1$ es positivo, por lo que $p_1 > p_2$ y se puede despejar $v_1$, con lo que se obtiene la fórmula del enunciado.
:::
::::

## Viscosidad

:::definizione{#viscosita titolo="Viscosidad"}
En un fluido real, las capas que se deslizan a distintas velocidades ejercen entre sí fuerzas tangenciales, a modo de rozamiento interno. Se consideran dos placas planas paralelas de área $A$, separadas por una distancia $d$, con el fluido entre ellas. Una placa está en reposo y la otra se mueve con velocidad $v$. Para muchos fluidos, llamados newtonianos, la fuerza necesaria para mantener el movimiento es
$$
F = \eta\, A\, \frac{v}{d} ,
$$
donde $\eta$ es la **viscosidad** del fluido, que se mide en $\mathrm{Pa \cdot s}$. A $20\,^{\circ}\mathrm{C}$ el agua tiene una viscosidad $\eta \approx 1{,}0 \cdot 10^{-3}\,\mathrm{Pa \cdot s}$ y el aire $\eta \approx 1{,}8 \cdot 10^{-5}\,\mathrm{Pa \cdot s}$. En los líquidos la viscosidad disminuye al aumentar la temperatura. La viscosidad es la causa de la disipación de energía en los conductos, que el teorema de Bernoulli no tiene en cuenta.
:::

:::teorema{#legge-di-poiseuille titolo="Ley de Poiseuille"}
En un tubo cilíndrico horizontal de radio $R$ y longitud $L$, un fluido newtoniano de viscosidad $\eta$ en régimen laminar estacionario tiene un caudal
$$
Q = \frac{\pi R^4\, \Delta p}{8\, \eta L} ,
$$
donde $\Delta p$ es la diferencia de presión entre los extremos. La ley se deduce imponiendo el equilibrio entre las fuerzas de presión y las fuerzas viscosas sobre cada capa cilíndrica de fluido. Se obtiene así un perfil de velocidades parabólico, con valor máximo en el eje y nulo en la pared, cuya integración sobre la sección da $Q$. Se omite el cálculo. Para un mismo valor de $\Delta p$, el caudal es proporcional a la cuarta potencia del radio, por lo que al reducir a la mitad el radio de un tubo el caudal se reduce a $\dfrac{1}{16}$ del inicial.
:::

:::osservazione{#numero-di-reynolds titolo="Flujo laminar y turbulento"}
El flujo de un fluido en un tubo es **laminar** cuando las capas se deslizan ordenadamente unas junto a otras y **turbulento** cuando se forman remolinos que mezclan el fluido. El régimen depende del **número de Reynolds**
$$
\mathrm{Re} = \frac{\rho\, v D}{\eta} ,
$$
donde $v$ es la velocidad media y $D$ el diámetro del tubo. $\mathrm{Re}$ es un número adimensional. En los tubos cilíndricos el flujo es laminar para valores de $\mathrm{Re}$ inferiores a aproximadamente $2000$, y solo en ese caso se cumple la ley de Poiseuille. Para el agua a $0{,}10\,\mathrm{m/s}$ en un tubo de diámetro $1{,}0\,\mathrm{cm}$ se tiene $\mathrm{Re} = \dfrac{1000 \cdot 0{,}10 \cdot 0{,}010}{1{,}0 \cdot 10^{-3}} = 1000$, por lo que el flujo es laminar.
:::
