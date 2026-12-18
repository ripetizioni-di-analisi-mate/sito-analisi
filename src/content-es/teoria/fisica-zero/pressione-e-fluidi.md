---
titolo: Presión y fluidos en equilibrio
sommario: La presión, el equilibrio de los líquidos, el principio de Pascal, el empuje y las condiciones de flotación, con las unidades y las hipótesis de cada fórmula.
---

## Fluidos y densidad

:::definizione{#fluidi titolo="Líquidos y gases"}
Los líquidos y los gases se llaman **fluidos** porque pueden fluir y adoptan la forma del recipiente que los contiene. Un líquido mantiene aproximadamente el mismo volumen. Un gas ocupa todo el espacio disponible, y su volumen puede variar considerablemente cuando cambia la presión.

Un fluido está en **equilibrio estático** cuando cada una de sus partes está en reposo en el sistema de referencia elegido. En este capítulo se estudian líquidos en reposo cuya densidad es uniforme y prácticamente constante. Estas condiciones describen, por ejemplo, el agua quieta de un depósito. Las fórmulas para líquidos en equilibrio no se aplican necesariamente al agua que circula por una tubería.
:::

:::definizione{#densita titolo="Densidad"}
La **densidad** de un cuerpo homogéneo es el cociente entre su masa $m$ y su volumen $V$,
$$
\rho=\frac{m}{V}.
$$
La letra griega $\rho$ se lee «ro». En el Sistema Internacional, la densidad se mide en $\mathrm{kg/m^3}$. La fórmula también permite hallar la masa a partir de un volumen conocido, $m=\rho V$.

En los problemas introductorios se suele tomar $\rho=1000\,\mathrm{kg/m^3}$ para el agua. Con esta aproximación, $2\,\mathrm{L}=0{,}002\,\mathrm{m^3}$ de agua tienen una masa de $m=1000\cdot0{,}002=2\,\mathrm{kg}$. La densidad real depende de la temperatura y de la composición. En los ejercicios se usará el valor que indique el enunciado.
:::

## Fuerza y superficie de contacto

:::definizione{#pressione titolo="Presión"}
La **presión** describe cuán concentrada está una fuerza perpendicular sobre una superficie. Si una fuerza normal de módulo $F$ se distribuye uniformemente sobre un área $A$, la presión es
$$
p=\frac{F}{A}.
$$
La palabra *normal* significa perpendicular a la superficie. La unidad de presión es el **pascal**, de símbolo $\mathrm{Pa}$, y se define así:
$$
1\,\mathrm{Pa}=1\,\mathrm{N/m^2}.
$$
Si la fuerza se distribuye de forma no uniforme, el cociente $\dfrac{F}{A}$ da la presión media sobre la superficie. Cuando la presión es uniforme, la fuerza viene dada por $F=pA$.

Una fuerza de $200\,\mathrm{N}$ que actúa sobre un área de $0{,}10\,\mathrm{m^2}$ produce una presión media de $2000\,\mathrm{Pa}$. Distribuida sobre $0{,}20\,\mathrm{m^2}$, la misma fuerza produce una presión de $1000\,\mathrm{Pa}$. Para una fuerza dada, al duplicar el área la presión se reduce a la mitad.

::grafico{assi=0 uguale=1 linee="-0.5,0 6,0" poligoni="0,0 1,0 1,1 0,1;3,0 5,0 5,0.5 3,0.5" vettori="0.5,2,0.5,0.8,F;4,2,4,0.8,F" etichette="0.4,-0.5,A;4,-0.5,2A" xmin=-1 xmax=6 ymin=-1 ymax=2.8 titolo="Al distribuir la misma fuerza sobre el doble de área, la presión media se reduce a la mitad. El dibujo compara de forma esquemática las superficies de contacto."}
:::

:::osservazione{titolo="Conversión de áreas"}
Un metro contiene cien centímetros, por lo que un metro cuadrado contiene $100\cdot100=10000$ centímetros cuadrados. Por tanto,
$$
1\,\mathrm{cm^2}=0{,}0001\,\mathrm{m^2}.
$$
Por ejemplo, un área de $25\,\mathrm{cm^2}$ equivale a $0{,}0025\,\mathrm{m^2}$. Convertir el área es necesario para obtener la presión en pascales cuando la fuerza se expresa en newtons.
:::

## Presión en un fluido en reposo

:::teorema{#pressione-fluido titolo="Fuerzas de presión"}
Un fluido en equilibrio ejerce sobre una pared una fuerza perpendicular a su superficie. En un punto dado, la presión tiene el mismo valor en todas las direcciones. Esta es una propiedad de los fluidos en equilibrio.

La presión es una magnitud escalar. Las direcciones de las fuerzas que produce dependen de las superficies sobre las que actúan. El agua de un depósito ejerce una fuerza hacia abajo sobre el fondo y fuerzas horizontales sobre las paredes verticales.

Por ejemplo, una presión uniforme de $3000\,\mathrm{Pa}$ sobre una superficie plana y pequeña de área $0{,}002\,\mathrm{m^2}$ produce una fuerza de módulo $6\,\mathrm{N}$ perpendicular a la superficie. Si al otro lado hay otro fluido, su presión también contribuye a la fuerza neta.
:::

:::definizione{#pressione-assoluta-relativa titolo="Presión absoluta y presión relativa"}
La **presión absoluta** se mide respecto al vacío. La **presión relativa** es la diferencia entre la presión absoluta $p$ y una presión de referencia $p_0$, que a menudo es la presión atmosférica,
$$
p_{\mathrm{rel}}=p-p_0.
$$
El aire atmosférico también ejerce presión sobre la superficie libre de un líquido. En los cálculos se usará el valor de $p_0$ que indique el enunciado. Un valor aproximado habitual es $100000\,\mathrm{Pa}$.

Si la presión absoluta en el interior de un recipiente es $130000\,\mathrm{Pa}$ mientras que la presión atmosférica exterior es $100000\,\mathrm{Pa}$, la presión relativa es $30000\,\mathrm{Pa}$. Las dos medidas describen el mismo estado respecto a referencias distintas.
:::

## Presión y profundidad

::::teorema{#stevino titolo="Ley de Stevin de la presión hidrostática"}
En un líquido en reposo de densidad uniforme $\rho$, la presión aumenta con la profundidad bajo la superficie. Si la presión en la superficie es $p_0$ y la profundidad vertical es $h$, entonces
$$
p=p_0+\rho gh.
$$
El símbolo $g$ representa la aceleración de la gravedad, que se supone constante. El término $\rho gh$ es el aumento de presión respecto a la superficie. La profundidad se mide en vertical, sea cual sea la forma del recipiente.

:::dimostrazione
Se considera una columna vertical imaginaria de líquido con sección de área $A$ y altura $h$. Su volumen es $Ah$ y su masa es $\rho Ah$, por lo que su peso es $\rho Ahg$. La fuerza $pA$ actúa hacia arriba sobre la base, mientras que $p_0A$ actúa hacia abajo sobre la cara superior. El equilibrio vertical da
$$
pA=p_0A+\rho Ahg.
$$
Al dividir todos los términos por el área $A$ se obtiene $p=p_0+\rho gh$.
:::
::::

:::esempio{titolo="Dos metros bajo la superficie"}
Un depósito contiene agua de densidad $1000\,\mathrm{kg/m^3}$ con una presión en la superficie de $p_0=100000\,\mathrm{Pa}$. A una profundidad de $2\,\mathrm{m}$, con $g=9{,}81\,\mathrm{m/s^2}$, se obtiene
$$
\begin{aligned}
p_{\mathrm{rel}}&=1000\cdot9{,}81\cdot2\,\mathrm{Pa}\\[6pt]
&=19620\,\mathrm{Pa},\\[6pt]
p&=100000\,\mathrm{Pa}+19620\,\mathrm{Pa}\\[6pt]
&=119620\,\mathrm{Pa}.
\end{aligned}
$$
La presión relativa a la superficie es proporcional a la profundidad. La gráfica de la presión absoluta parte de $p_0$ cuando $h=0$.

::grafico{f="9.81*x" xmin=0 xmax=4 ymin=0 ymax=40 nomi="h,p" punti="2,19.62" legenda="p_{\mathrm{rel}}=9{,}81h" titolo="Presión relativa a la superficie del agua, con $h$ en metros y $p_{\mathrm{rel}}$ en kilopascales, donde $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$."}
:::

## Niveles en vasos comunicantes

:::teorema{#vasi-comunicanti titolo="Niveles en vasos comunicantes"}
Cuando unos recipientes conectados entre sí contienen el mismo líquido en reposo y sus superficies libres están sometidas a la misma presión, el líquido alcanza el mismo nivel en cada recipiente. Se desprecian los efectos de la tensión superficial, que pueden ser importantes en tubos muy estrechos.

Esto se debe a que las presiones en dos puntos cualesquiera situados a la misma altura en el líquido conectado deben ser iguales. Por la ley de la presión hidrostática, cuando $p_0$, $\rho$ y $g$ son iguales, presiones iguales exigen profundidades iguales bajo las superficies libres.

Por tanto, el líquido de un recipiente ancho y el de un tubo estrecho conectados por la base alcanzan el mismo nivel aunque contengan volúmenes distintos. Por ejemplo, si una superficie libre está $20\,\mathrm{cm}$ por encima de la conexión, en equilibrio la otra también está a la misma altura de $20\,\mathrm{cm}$.

::grafico{assi=0 uguale=1 linee="0,3.2 0,0 5,0 5,3.2;2,3.2 2,1 4,1 4,3.2" poligoni="0,0 5,0 5,2.5 4,2.5 4,1 2,1 2,2.5 0,2.5" segmenti="0,2.5,5,2.5" etichette="0.8,2.9,p₀;4.5,2.9,p₀" xmin=-0.7 xmax=5.7 ymin=-0.5 ymax=3.7 titolo="El mismo líquido en vasos comunicantes alcanza el mismo nivel cuando la presión es la misma en ambas superficies."}
:::

:::osservazione{titolo="Comparación de profundidades"}
Dos puntos del mismo líquido en equilibrio tienen la misma presión si se encuentran a la misma profundidad bajo superficies sometidas a la misma presión. Ni la forma de la pared ni la cantidad total de líquido aparecen en la ley de la presión hidrostática.

Por ejemplo, a $0{,}50\,\mathrm{m}$ bajo la superficie del agua, el aumento de presión es de $4905\,\mathrm{Pa}$ tanto en un recipiente estrecho como en uno ancho. Este resultado se refiere a la presión. La fuerza sobre el fondo depende también de su área.
:::

## Transmisión de la presión

:::teorema{#pascal titolo="Principio de Pascal"}
Un aumento de presión aplicado a un líquido confinado en equilibrio se transmite a todas las partes del líquido. Este es el **principio de Pascal**, una propiedad de los líquidos establecida experimentalmente.

En una prensa hidráulica ideal, dos émbolos de áreas $A_1$ y $A_2$ actúan sobre el mismo líquido. Si los émbolos están a la misma altura, sus pesos y el rozamiento son despreciables y la presión atmosférica exterior es la misma sobre ambos, entonces
$$
\frac{F_1}{A_1}=\frac{F_2}{A_2},
\qquad F_2=F_1\frac{A_2}{A_1}.
$$
Las magnitudes $F_1$ y $F_2$ son los módulos de las fuerzas externas transmitidas por los émbolos. La presión adicional es la misma en ambos puntos, mientras que las fuerzas dependen de las áreas.

Si el área del segundo émbolo es cinco veces la del primero, una fuerza de $40\,\mathrm{N}$ sobre el primero puede equilibrar $200\,\mathrm{N}$ sobre el segundo. Durante el funcionamiento, el émbolo pequeño debe recorrer una distancia mayor, por lo que el aumento de la fuerza es compatible con la conservación de la energía.
:::

## Empuje

::::teorema{#archimede titolo="Empuje"}
Las fuerzas de presión sobre un cuerpo sumergido en un fluido en reposo producen una fuerza neta hacia arriba. Su módulo es igual al peso del fluido desalojado. Esta fuerza es el **empuje**,
$$
F_A=\rho_f gV_{\mathrm{imm}},
$$
donde $\rho_f$ es la densidad del fluido y $V_{\mathrm{imm}}$ es el volumen de la parte sumergida del cuerpo. Si el cuerpo está completamente sumergido, este volumen es igual al volumen total. Se supone que el fluido rodea la superficie sumergida. Si un cuerpo está pegado al fondo, hay que examinar las fuerzas que actúan realmente sobre él.

:::dimostrazione
Para un paralelepípedo completamente sumergido, con base horizontal de área $A$ y altura $H$, las fuerzas horizontales sobre las caras laterales se equilibran. La cara inferior está a mayor profundidad, por lo que la presión sobre ella supera a la de la cara superior en $\rho_f gH$.

Por tanto, la fuerza vertical neta debida a la presión es
$$
F_A=(p_{\mathrm{inf}}-p_{\mathrm{sup}})A
=\rho_f gHA
=\rho_f gV.
$$
La fuerza sobre la cara inferior es mayor y apunta hacia arriba, por lo que la fuerza neta también apunta hacia arriba. El resultado es válido también para cuerpos de otras formas.
:::
::::

:::esempio{titolo="Volumen sumergido"}
Un objeto desaloja $0{,}003\,\mathrm{m^3}$ de agua de densidad $1000\,\mathrm{kg/m^3}$. El empuje es
$$
F_A=1000\cdot9{,}81\cdot0{,}003\,\mathrm{N}=29{,}43\,\mathrm{N}.
$$
El volumen dado se refiere a la parte sumergida. Si solo la mitad de un cuerpo de $0{,}006\,\mathrm{m^3}$ de volumen está bajo el agua, el volumen que se debe usar es $0{,}003\,\mathrm{m^3}$.
:::

## Flotación y peso aparente

:::teorema{#galleggiamento titolo="Equilibrio de un cuerpo que flota"}
Para un cuerpo que flota en reposo sometido únicamente a su peso y al empuje del líquido,
$$
F_A=mg,
\qquad V_{\mathrm{imm}}=\frac{m}{\rho_f}.
$$
Se desprecia el empuje del aire. Para un cuerpo homogéneo de densidad $\rho_c$ y volumen total $V$, la masa es $m=\rho_c V$, por lo que
$$
\frac{V_{\mathrm{imm}}}{V}=\frac{\rho_c}{\rho_f}.
$$
Un cuerpo de densidad $600\,\mathrm{kg/m^3}$ flota en agua de densidad $1000\,\mathrm{kg/m^3}$ con el $60\%$ de su volumen sumergido. Si el cuerpo es más denso que el líquido, su peso supera al empuje incluso cuando está completamente sumergido, por lo que el cuerpo se hunde si no se sostiene. Si las densidades son iguales, el cuerpo puede permanecer en equilibrio completamente sumergido.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,2.2 0,2.2;1.2,1.4 2.8,1.4 2.8,2.8 1.2,2.8" linee="0,3 0,0 4,0 4,3;0,2.2 1.2,2.2;2.8,2.2 4,2.2" vettori="2,2.1,2,3.4,Fₐ;2,2.1,2,0.8,P" xmin=-0.5 xmax=4.5 ymin=-0.4 ymax=4 titolo="En un cuerpo que flota en equilibrio, el peso y el empuje tienen el mismo módulo y sentidos opuestos. El esquema es cualitativo."}
:::

:::definizione{#peso-apparente titolo="Peso aparente"}
Sobre un cuerpo más denso que el líquido, colgado en reposo de un dinamómetro, completamente sumergido y sin tocar el fondo, actúan tres fuerzas. Su peso actúa hacia abajo. La tensión $T$ del soporte y el empuje actúan hacia arriba. Por tanto, el equilibrio da
$$
T+F_A=mg,
\qquad T=mg-F_A.
$$
La lectura del dinamómetro, llamada **peso aparente**, es igual a $T$. La masa y la fuerza gravitatoria no cambian, mientras que el soporte tiene que ejercer menos fuerza.

Si el peso es de $50\,\mathrm{N}$ y el empuje es de $20\,\mathrm{N}$, el dinamómetro marca $30\,\mathrm{N}$. El empuje es igual a la diferencia entre la lectura del dinamómetro en el aire, despreciando el empuje del aire, y la lectura en el líquido.
:::
