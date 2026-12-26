---
titolo: "Ondas mecánicas y acústica"
sommario: "De la oscilación a la propagación. Fase, interferencia, energía, intensidad y decibelios, rapidez del sonido, ecos y efecto Doppler."
---

## De un oscilador a una fuente de ondas

:::osservazione{titolo="Movimiento local y propagación"}
Un extremo de una cuerda estirada se hace vibrar. El primer tramo de cuerda se mueve hacia arriba y hacia abajo y arrastra el tramo vecino, lo que arrastra al siguiente. Una deformación, llamada **onda**, avanza así a lo largo de la cuerda. Hay dos movimientos distintos en el fenómeno. Cada punto de la cuerda oscila sobre su posición de reposo y no se mueve a lo largo de la cuerda. La onda, por el contrario, avanza a lo largo de la cuerda con su propia rapidez. El capítulo primero describe la oscilación de un punto y luego el avance de la onda.
:::

:::definizione{#armonico titolo="Período, frecuencia y movimiento armónico"}
Un movimiento es **periódico** si se repite de manera idéntica a intervalos de tiempo regulares. Tres cantidades lo describen.

- El **período** $T$ es la duración de una oscilación completa. Se mide en segundos.
- La **frecuencia** $f=\dfrac1T$ es el número de oscilaciones en un segundo. Se mide en hercios, $1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$. Un corazón que late 60 veces por minuto tiene $T=1\,\mathrm{s}$ y $f=1\,\mathrm{Hz}$.
- La **frecuencia angular** $\omega=2\pi f$ es la frecuencia expresada en radianes por segundo.

El movimiento periódico más simple es el **movimiento armónico simple**, en el que la posición varía en el tiempo como un coseno. Es el movimiento de una masa unida a un muelle. La posición, velocidad y aceleración son:
$$
x(t)=A\cos(\omega t+\varphi),\qquad
v_x(t)=-A\omega\sin(\omega t+\varphi),
$$
$$
a_x(t)=-\omega^2x(t).
$$
La **amplitud** $A$ es la distancia máxima desde la posición de equilibrio. La **fase inicial** $\varphi$ determina dónde está el cuerpo en el tiempo $t=0$. La última fórmula dice que la aceleración es proporcional al desplazamiento y opuesta en sentido, y, por tanto, siempre apunta hacia la posición de equilibrio.

Durante una oscilación el cuerpo pasa por dos situaciones extremas.

- En los **extremos** ($x=\pm A$) el cuerpo está en reposo por un instante. La velocidad es cero y la aceleración tiene su valor máximo, $a_{\max}=A\omega^2$.
- En la **posición de equilibrio** ($x=0$) la velocidad tiene su valor máximo, $v_{\max}=A\omega$, y la aceleración es cero.

![Posición, velocidad y aceleración normalizadas durante un periodo, con sus respectivas fases.](/figure/fisica-semestre-filtro/onde-meccaniche/oscillator-es.svg)
:::

:::teorema{titolo="Oscilador de masa y resorte"}
Una masa $m$ está unida a un muelle de la constante elástica $K$. El muelle ejerce la fuerza $-Kx$, y, por tanto, por la segunda ley de Newton $ma=-Kx$, es decir, $a=-\dfrac Km x$. En comparación con $a=-\omega^2x$ da $\omega^2=\dfrac Km$. El movimiento es, por tanto, armónico, con:
$$
\omega=\sqrt{\dfrac{K}{m}},\qquad
T=2\pi\sqrt{\dfrac{m}{K}},\qquad
E=\dfrac12KA^2.
$$
El período aumenta con la masa y disminuye con la rigidez del muelle. No depende de la amplitud: una oscilación amplia y una pequeña duran al mismo tiempo. Una masa de $0{,}50\,\mathrm{kg}$ en un muelle con $K=200\,\mathrm{N/m}$ tiene $T=2\pi\sqrt{\dfrac{0{,}50}{200}}\simeq0{,}31\,\mathrm{s}$. La energía $E$ del oscilador, por el contrario, depende del cuadrado de la amplitud, y, por tanto, con el doble de la amplitud es cuatro veces mayor. En este capítulo la constante de muelle se escribe con un capitel $K$, porque la minúscula $k$ denota más tarde el número de onda. El modelo descuidal rozamiento, que en un oscilador real reduce gradualmente la amplitud.

Si el muelle es vertical, el peso de la masa lo estira $\dfrac{mg}{K}$ y cambia la posición de equilibrio. Las oscilaciones sobre la nueva posición de equilibrio tienen el mismo período.
:::

## Propagación y movimiento del medio

:::definizione{#onda titolo="Qué se propaga en una onda mecánica"}
Una **onda mecánica** es una perturbación que se propaga en un medio material, como una cuerda, agua o aire. Cada parte del medio, desplazada de su posición de reposo, desplaza la parte vecina y es retirada por fuerzas elásticas.

Una onda lleva energía y no materia. Las partículas del medio oscilan alrededor de su propia posición y regresan a ella. Un corcho en un lago, como una ola pasa, sube y cae y se queda donde está.

Las ondas se distinguen de acuerdo con la dirección en la que oscilan las partículas en relación con la dirección en la que avanza la onda.

- En una onda **transversal**, las partículas oscilan perpendicularmente a la dirección de propagación. Un ejemplo es la onda en una cadena.
- En una onda **longitudinal** las partículas oscilan a lo largo de la dirección de propagación. Un ejemplo es el sonido, en el que las zonas donde el aire está más comprimido se alternan con zonas donde está más enrarecido.

Solo las ondas longitudinales se propagan en líquidos y gases. Ambos tipos se propagan en sólidos.

![Comparación de la oscilación transversal de una cuerda con los desplazamientos longitudinales de las partículas del medio.](/figure/fisica-semestre-filtro/onde-meccaniche/modes-es.svg)

Las ondas mecánicas necesitan un medio, y, por tanto, el sonido no se propaga en el vacío. Una perturbación corta y aislada, como un movimiento dado a la cuerda, se llama **pulso**. Una perturbación que se repite regularmente es una onda periódica, y la más simple es la onda armónica, en la que cada punto del medio realiza un movimiento armónico simple.
:::

## Interpretación del espacio, el tiempo y la fase

:::teorema{#parametri-onda titolo="Relación entre rapidez, longitud de onda y frecuencia"}
Una onda periódica se repite en el tiempo y también en el espacio. La **longitud de onda** $\lambda$ es la distancia entre dos crestas consecutivas, es decir, entre dos puntos consecutivos del medio en la misma condición. En un periodo $T$ cada punto completa una oscilación y la onda avanza en una longitud de onda. La rapidez de la onda es:
$$
v=\dfrac{\lambda}{T}=\lambda f.
$$
La rapidez $v$ depende solamente del medio. En una cuerda estirada es:
$$
v=\sqrt{\dfrac{F_T}{\mu_\ell}},
$$
En la fórmula $F_T$ es la tensión de la cuerda, en newtons, y $\mu_\ell$ es su masa por unidad de longitud, en $\mathrm{kg/m}$, obtenida dividiendo la masa de la cuerda por su longitud. La ola es más rápida en una cuerda más apretada y más lenta en una más pesada. En una cuerda con $F_T=100\,\mathrm{N}$ y $\mu_\ell=0{,}010\,\mathrm{kg/m}$ la rapidez es $\sqrt{\dfrac{100}{0{,}010}}=100\,\mathrm{m/s}$.

Las tres cantidades dependen de cosas diferentes. La frecuencia es establecida por la fuente. La rapidez es determinada por el medio. La longitud de onda sigue de los otros dos, $\lambda=\dfrac vf$. Dos reglas siguen.

- Si la fuente duplica la frecuencia, en el mismo medio la rapidez permanece igual y las longitudes de onda se reducen a la mitad.
- Si la onda pasa de un medio a otro, la frecuencia permanece igual. La rapidez cambia y, en la misma proporción, y, por tanto, hace la longitud de onda.
:::

:::definizione{#equazione-onda titolo="Ecuación de una onda viajera"}
Una onda armónica que avanza en el sentido positivo del eje $x$ se describe por una función de la posición $x$ y el tiempo $t$, que da el desplazamiento $y$ de cada punto del medio en cada instante:
$$
y(x,t)=A\cos(kx-\omega t+\varphi),\qquad
k=\dfrac{2\pi}{\lambda},\qquad v=\dfrac{\omega}{k}.
$$
El **número de onda** $k$ es al espacio lo que la frecuencia angular $\omega$ es al tiempo. El argumento del coseno, $kx-\omega t+\varphi$, se llama **fase**. El signo entre $kx$ y $\omega t$ indica la dirección de propagación. Con el signo menos la onda avanza hacia el positivo $x$, porque a medida que $t$ aumenta la misma fase se encuentra en un punto con $x$ más grande. Con el signo más la onda avanza hacia el negativo $x$.

La función se lee de dos maneras.

- La fijación del instante $t$ da una instantánea de la onda, es decir, el desplazamiento en función de la posición. La amplitud y la longitud de onda se leen de ella.
- La fijación de la posición $x$ da el movimiento de un único punto a lo largo del tiempo. La amplitud y el período se leen de él.

La frecuencia no se puede obtener de la instantánea sola. La rapidez de la onda también es necesaria, y luego $f=\dfrac{v}{\lambda}$.

![Dos perfiles separados por un cuarto de periodo y registro temporal de un punto fijo.](/figure/fisica-semestre-filtro/onde-meccaniche/profiles-es.svg)
:::

:::esempio{titolo="Longitud de onda del ultrasonido"}
La exploración por ultrasonido utiliza ultrasonido de frecuencia $f=2{,}0\,\mathrm{MHz}$. En los tejidos blandos el sonido se propaga a aproximadamente $v=1540\,\mathrm{m/s}$. La frecuencia se convierte, $2{,}0\,\mathrm{MHz}=2{,}0\cdot10^6\,\mathrm{Hz}$, y se calcula $\lambda=\dfrac{v}{f}=\dfrac{1540}{2{,}0\cdot10^6}=7{,}7\cdot10^{-4}\,\mathrm{m}=0{,}77\,\mathrm{mm}$. La longitud de onda indica el tamaño de los detalles más pequeños que la imagen puede distinguir. Por esta razón, una frecuencia más alta da una imagen más detallada.
:::

## Superposición, fase e interferencia

:::teorema{#interferenza titolo="Superposición de perturbaciones en un medio lineal"}
Cuando dos ondas se encuentran en el mismo punto, el desplazamiento resultante es la suma de los dos desplazamientos. Este es el **principio de superposición**. Después de la reunión, cada ola continúa sin cambios, como si la otra no hubiera estado allí. El efecto de la suma se llama **interferencia**.

Para dos ondas armónicas de la misma frecuencia el resultado depende de la **diferencia de fase** $\Delta\varphi$, es decir, de la distancia a la que una onda se desplaza con relación a la otra. La amplitud resultante $A_R$ viene dada por:
$$
A_R^2=A_1^2+A_2^2+2A_1A_2\cos\Delta\varphi.
$$
Los dos casos extremos son los siguientes.

- **Interferencia constructiva.** Las ondas están en fase ($\Delta\varphi=0$), por lo que las crestas de una coinciden con las crestas de la otra. Las amplitudes suman, $A_R=A_1+A_2$.
- **Interferencia destructiva.** Las ondas están en oposición de fase ($\Delta\varphi=\pi$), por lo que las crestas de una coinciden con los valles de la otra. Las amplitudes restan, $A_R=|A_1-A_2|$. Si las dos amplitudes son iguales, el resultado es cero.

Para valores intermedios se utiliza la fórmula. Con amplitudes iguales $A$ y $\Delta\varphi=\dfrac{\pi}{2}$, el coseno es cero y $A_R=\sqrt{A^2+A^2}=\sqrt2\,A$.

![Suma de dos sinusoides de igual amplitud para desfases de cero, π/2 y π.](/figure/fisica-semestre-filtro/onde-meccaniche/interference-es.svg)

La diferencia de fase a menudo surge de una diferencia de trayectoria. Dos fuentes idénticas, vibrando en fase, emiten ondas que alcanzan un punto después de viajar diferentes distancias. Si $\Delta\ell$ es la diferencia entre las dos distancias, se mantienen dos reglas.

- Si $\Delta\ell$ es un múltiplo entero de la longitud de onda ($0$, $\lambda$, $2\lambda$, ...) las ondas llegan en fase y la interferencia es constructiva.
- Si $\Delta\ell$ es un múltiplo impar de media longitud de onda ($\dfrac{\lambda}{2}$, $\dfrac{3\lambda}{2}$, ...) las ondas llegan en antifase y la interferencia es destructiva.

Solo se observa interferencia si las dos fuentes son **coherentes**, es decir, si su diferencia de fase se mantiene constante en el tiempo. Dos fuentes independientes, como dos personas hablando, no son coherentes. En ese caso, las intensidades de las dos ondas suman y no las amplitudes.
:::

:::osservazione{titolo="Nodos de una onda estacionaria"}
Dos ondas idénticas que viajan en direcciones opuestas, como una onda en una cuerda y su reflejo en el extremo fijo, se superponen y forman una **onda estacionaria**, $y=2A\cos(kx)\cos(\omega t)$. En una onda estacionaria la forma no avanza. Algunos puntos, llamados **nodos**, siempre permanecen en reposo. A medio camino entre dos nodos están los puntos que oscilan con amplitud máxima, llamados **antinodos**. Dos nodos consecutivos están separados por media longitud de onda. Esto es lo que pasa en las cuerdas de una guitarra.
:::

## Energía, potencia y distribución espacial

:::definizione{#intensita titolo="De la transferencia de energía a la intensidad"}
Una onda lleva energía. La **potencia** $P$ de la onda es la energía que cruza una superficie en un segundo, $P=\dfrac{\Delta E}{\Delta t}$, y se mide en vatios. La **intensidad** $I$ es la potencia que cruza una superficie perpendicular a la dirección de propagación, dividida por el área $S$ de la superficie:
$$
I=\dfrac{P}{S}.
$$
La intensidad se mide en $\mathrm{W/m^2}$. La misma potencia concentrada en un área más pequeña da una mayor intensidad. Un haz de ultrasonidos de potencia $0{,}10\,\mathrm{W}$ sobre un área de $2{,}0\,\mathrm{cm^2}=2{,}0\cdot10^{-4}\,\mathrm{m^2}$ tiene una intensidad $\dfrac{0{,}10}{2{,}0\cdot10^{-4}}=500\,\mathrm{W/m^2}$.

Para una onda armónica en una cuerda, la potencia media es:
$$
P_{\mathrm m}=\dfrac12\mu_\ell v\omega^2A^2.
$$
El resultado importante es que la potencia, y, por tanto, la intensidad, es proporcional al cuadrado de la amplitud. Esto es válido para todas las olas. Una onda con el doble de amplitud transporta cuatro veces más energía. Para igual amplitud, la potencia es también proporcional al cuadrado de la frecuencia.
:::

:::teorema{#inverso-quadrato titolo="Propagación esférica sin absorción"}
Una pequeña fuente que emite igualmente en todas las direcciones produce una onda esférica. A una distancia $r$ de la fuente, la potencia $P$ se extiende sobre una esfera de área $4\pi r^2$. Si el medio no absorbe energía, la intensidad es:
$$
I(r)=\dfrac{P}{4\pi r^2},\qquad
\dfrac{I_2}{I_1}=\left(\dfrac{r_1}{r_2}\right)^2.
$$
Esta es la **ley del cuadrado inverso**. A la distancia doble, el área de la esfera es cuatro veces más grande, y, por tanto, la intensidad es un cuarto. A tres veces la distancia es un noveno. La potencia total es la misma: se extiende sobre una superficie más grande. Dado que la intensidad es proporcional al cuadrado de la amplitud, la amplitud disminuye como $\dfrac1r$.

![Intensidad relativa en función de la distancia relativa para una fuente esférica ideal.](/figure/fisica-semestre-filtro/onde-meccaniche/spreading-es.svg)

La ley se aplica a una fuente pequeña en comparación con la distancia, que emite en todas las direcciones, en un medio que no absorbe. Un haz estrecho, como el de una sonda de ultrasonido, no se extiende sobre una esfera y, por tanto, su intensidad disminuye más lentamente con la distancia. En un medio absorbente, tal como tejido, la intensidad disminuye más rápidamente, y la energía absorbida calienta el medio.
:::

## Sonido, presión y ecos

:::definizione{#suono titolo="Propagación acústica en medios materiales"}
El **sonido** es una onda longitudinal que se propaga en un gas, un líquido o un sólido. En el aire es una sucesión de zonas donde la presión es ligeramente superior a la normal (compresiones) y zonas donde es ligeramente inferior (rarefacciones). La diferencia entre la presión en un punto y la presión normal se denomina **presión acústica** $p'$. Es positivo en compresiones y negativo en rarefacciones, y es pequeño en comparación con la presión atmosférica. La rapidez del sonido en un fluido es:
$$
v=\sqrt{\dfrac{B}{\rho}},
$$
En la fórmula $\rho$ es la densidad y $B$ es el **módulo de volumen**, que mide cuánto resiste el medio a la compresión. El sonido es más rápido en medios que son difíciles de comprimir. Por esta razón es más rápido en líquidos y sólidos que en gases, aunque son más densos.

| Medio | Velocidad del sonido |
| --- | --- |
| Aire a $20\,^\circ\mathrm{C}$ | $343\,\mathrm{m/s}$ |
| Agua | aprox. $1480\,\mathrm{m/s}$ |
| Tejido blando | aprox. $1540\,\mathrm{m/s}$ |

En el aire, la rapidez aumenta con la temperatura.

En una onda de sonido cada partícula de aire oscila hacia adelante y hacia atrás a lo largo de la dirección de propagación. Si el desplazamiento de las partículas es $\xi=A\cos(kx-\omega t)$, la presión acústica es:
$$
p'=-B\dfrac{\partial\xi}{\partial x}
=BkA\sin(kx-\omega t).
$$
El desplazamiento es un coseno y la presión es un seno, y, por tanto, los dos están desplazados por un cuarto de una longitud de onda. La presión es mayor en los puntos donde el desplazamiento es cero. La razón es que el aire se comprime donde las partículas de cada lado se han acercado, y en ese punto la partícula central no se ha movido.

![Desplazamiento y presión normalizados en el mismo instante, con máximos que no coinciden.](/figure/fisica-semestre-filtro/onde-meccaniche/sound-phase-es.svg)

Las características físicas del sonido corresponden a lo que se percibe.

- La **frecuencia** determina el tono del sonido. Un sonido de alta frecuencia es agudo, uno de baja frecuencia es agudo bajo.
- La **intensidad** determina la intensidad. La sensación también depende de la frecuencia, ya que el oído es más sensible entre 1000 y 4000 Hz.

El oído humano percibe sonidos de frecuencia entre aproximadamente $20\,\mathrm{Hz}$ y $20\,\mathrm{kHz}$. Por debajo de $20\,\mathrm{Hz}$ se habla de **infrasonido** y por encima de $20\,\mathrm{kHz}$ de **ultrasonido**.

Un **eco** es un sonido que regresa a la fuente tras reflejarse en un obstáculo. El sonido recorre la distancia $d$ entre la fuente y el obstáculo dos veces, hacia fuera y hacia atrás, y, por tanto, $2d=v\,\Delta t$, donde $\Delta t$ es el tiempo entre la emisión y el retorno:
$$
d=\dfrac{v\Delta t}{2}.
$$
El escaneo por ultrasonido funciona de esta manera. La sonda emite un pulso de ultrasonido y mide cuánto tiempo tarda en regresar el eco de cada estructura. Con $v=1540\,\mathrm{m/s}$, un eco que vuelve después de $\Delta t=40\,\mu\mathrm{s}=40\cdot10^{-6}\,\mathrm{s}$ procede de una profundidad $d=\dfrac{1540\cdot40\cdot10^{-6}}{2}=0{,}0308\,\mathrm{m}=30{,}8\,\mathrm{mm}$.

![Recorridos de ida y vuelta entre transductor y reflector, con dos pulsos separados en el tiempo.](/figure/fisica-semestre-filtro/onde-meccaniche/echo-es.svg)
:::

## Niveles sonoros y escala logarítmica

:::definizione{#decibel titolo="Nivel de intensidad sonora"}
El oído percibe intensidades muy diferentes. El sonido audible más débil tiene una intensidad de alrededor de $10^{-12}\,\mathrm{W/m^2}$ y el que causa dolor es de $1\,\mathrm{W/m^2}$, un millón de millones de veces más grande. Para expresar valores tan diferentes con números convenientes se usa una escala logarítmica, el **nivel de intensidad sonora** $L_I$, medido en **decibelios** (dB):
$$
L_I=10\log_{10}\left(\dfrac{I}{I_0}\right)\,\mathrm{dB},
\qquad I_0=10^{-12}\,\mathrm{W/m^2}.
$$
La intensidad de referencia $I_0$ es la del sonido audible más débil. Un sonido con $I=I_0$ tiene nivel $10\log_{10}1=0\,\mathrm{dB}$, y, por tanto, $0\,\mathrm{dB}$ no significa ausencia de sonido. Un sonido con $I=10^{-6}\,\mathrm{W/m^2}$, como una conversación, tiene el nivel $10\log_{10}\dfrac{10^{-6}}{10^{-12}}=10\cdot6=60\,\mathrm{dB}$. El dolor aparece alrededor de $120\,\mathrm{dB}$.

![Incrementos iguales de nivel corresponden a factores multiplicativos iguales de intensidad.](/figure/fisica-semestre-filtro/onde-meccaniche/decibels-es.svg)

La intensidad se obtiene del nivel con la fórmula inversa. Escribiendo $\ell$ para el número de decibelios:
$$
I=I_0\,10^{\dfrac{\ell}{10}},\qquad
\Delta\ell=10\log_{10}\left(\dfrac{I_2}{I_1}\right).
$$
La segunda fórmula da la diferencia de nivel entre dos sonidos. En una escala logarítmica, una multiplicación de la intensidad corresponde a una adición al nivel.

- Una intensidad 10 veces mayor da $10\log_{10}10=10\,\mathrm{dB}$ más. Una intensidad 100 veces mayor da $20\,\mathrm{dB}$ más.
- El doble de intensidad da $10\log_{10}2\simeq3\,\mathrm{dB}$ más.
- Doblar la distancia de una fuente esférica hace que la intensidad sea un cuarto, y el nivel cae en $10\log_{10}4\simeq6\,\mathrm{dB}$.

Los niveles de dos fuentes no se suman. Las intensidades suman. Dos instrumentos, cada uno de los cuales produce $60\,\mathrm{dB}$, dan juntos el doble de intensidad, y, por tanto, un nivel de $60+3=63\,\mathrm{dB}$, y no de $120\,\mathrm{dB}$.

La intensidad de una onda sonora es proporcional al cuadrado de la presión acústica, $I=\dfrac{p_{\mathrm{rms}}^2}{\rho v}$, donde $p_{\mathrm{rms}}=\dfrac{p_{\max}}{\sqrt2}$ es el valor efectivo (raíz-cuadrado medio) de la presión. Si se comparan dos presiones, el factor 20 aparece por tanto en la fórmula de nivel en lugar de 10: $\Delta\ell=20\log_{10}\left(\dfrac{p_{\mathrm{rms},2}}{p_{\mathrm{rms},1}}\right)$. Una presión acústica 10 veces mayor corresponde a $20\,\mathrm{dB}$ más.
:::

## Efecto Doppler y papel del medio

:::osservazione{#doppler titolo="Recuento de frentes de onda encontrados"}
El **efecto Doppler** es el cambio en la frecuencia percibida cuando la fuente del sonido y el oyente se mueven uno con relación al otro. Una sirena de ambulancia suena más aguda mientras se acerca y más baja mientras retrocede. La regla general es que la frecuencia percibida aumenta cuando la fuente y el observador se acercan y disminuye cuando se separan.

Considerar primero un observador que se mueve con rapidez $u$ hacia una fuente estacionaria. Las crestas de las olas están separadas $\lambda=\dfrac vf$ y viajan a la rapidez $v$. El observador se mueve hacia ellos, y, por tanto, se encuentra con ellos a la rapidez $v+u$ y recibe más de ellos cada segundo:
$$
f_{\mathrm{obs}}=f\dfrac{v+u}{v}.
$$
Si el observador se aleja, se utiliza $v-u$ y la frecuencia disminuye. La rapidez del sonido en el aire es siempre $v$.

Consideremos a continuación una fuente que se mueve con rapidez $u_s$ hacia un observador estacionario. Entre la emisión de una cresta y la siguiente pasa un período $T$, durante el cual la fuente avanza en $u_sT$. Frente a la fuente, las crestas están por tanto más cerca, es decir, la longitud de onda es más corta y la frecuencia percibida es más alta:
$$
\lambda_{\mathrm{frente}}=(v-u_s)T,
\qquad f_{\mathrm{obs}}=f\dfrac{v}{v-u_s}.
$$
Detrás de la fuente las crestas están más separadas, la longitud de onda es $(v+u_s)T$ y la frecuencia percibida es $f\dfrac{v}{v+u_s}$. Una ambulancia con una sirena $1000\,\mathrm{Hz}$ que se aproxima a $30\,\mathrm{m/s}$, con $v=343\,\mathrm{m/s}$, se percibe en $1000\cdot\dfrac{343}{343-30}\simeq1096\,\mathrm{Hz}$. Después de que ha pasado se percibe en $1000\cdot\dfrac{343}{343+30}\simeq920\,\mathrm{Hz}$. Las fórmulas para los dos casos, el observador móvil y la fuente móvil, son diferentes y dan resultados casi iguales cuando las rapideces son mucho más bajas que la rapidez del sonido.

![Frentes circulares emitidos a intervalos iguales por una fuente en movimiento. Están más juntos delante y más separados detrás.](/figure/fisica-semestre-filtro/onde-meccaniche/doppler-es.svg)

En medicina se utiliza el efecto Doppler para medir la velocidad de la sangre (**ecografía Doppler**). La sonda envía ultrasonido, que se refleja moviendo los glóbulos rojos y regresa a la sonda con una frecuencia diferente. El efecto ocurre dos veces: la célula recibe la onda como un observador en movimiento y la envía de vuelta como una fuente en movimiento. A partir del cambio de frecuencia el instrumento calcula la velocidad de la sangre. Solo se mide la componente de la velocidad a lo largo de la dirección del haz, y, por tanto, un vaso perpendicular al haz no da ningún cambio en la frecuencia.
:::
