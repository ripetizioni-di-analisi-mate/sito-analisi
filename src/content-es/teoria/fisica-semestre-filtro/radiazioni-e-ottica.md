---
titolo: "Radiación, radiactividad y óptica"
sommario: "Campos y fotones, espectro y atenuación, probabilidad de desintegración y actividad, ionización y dosis, refracción e imágenes formadas por lentes delgadas."
---

## Campos que transportan energía

:::osservazione{titolo="Campos y propagación"}
La luz, las ondas de radio y los rayos X son **ondas electromagnéticas**. A diferencia del sonido, no necesitan medio y se propagan incluso en el vacío, como la luz solar que llega a la Tierra. Lo que oscila es un campo eléctrico y un campo magnético. Una onda electromagnética transporta energía y la entrega a la materia que encuentra. Se describe de dos maneras, ambas necesarias: como una onda, para estudiar su propagación, y como un conjunto de paquetes de energía llamados fotones, para estudiar los intercambios de energía con los átomos.
:::

:::definizione{#onde-em titolo="Onda electromagnética plana"}
En una onda electromagnética, el campo eléctrico $\mathbf E$ y el campo magnético $\mathbf B$ oscilan en direcciones perpendiculares entre sí, y ambos son perpendiculares a la dirección en la que avanza la onda. La onda es por tanto transversal. Los dos campos oscilan juntos: son mayores en los mismos instantes y cero en los mismos instantes. En el vacío, todas las ondas electromagnéticas se propagan con la misma rapidez, la **velocidad de la luz** $c$. Como para cada onda, la rapidez es el producto de la longitud de onda y la frecuencia:
$$
c=\lambda_0\nu,\qquad T=\dfrac1\nu,\qquad c\simeq3{,}00\cdot10^8\,\mathrm{m/s}.
$$
En este capítulo la frecuencia se escribe con la letra griega $\nu$ (nu), porque la letra $f$ denota más adelante la distancia focal de las lentes. El símbolo $\lambda_0$ es la longitud de onda en un vacío. La frecuencia y la longitud de onda son inversamente proporcionales. Una luz verde con $\lambda_0=500\,\mathrm{nm}=5{,}00\cdot10^{-7}\,\mathrm m$ tiene frecuencia $\nu=\dfrac{c}{\lambda_0}=\dfrac{3{,}00\cdot10^8}{5{,}00\cdot10^{-7}}=6{,}0\cdot10^{14}\,\mathrm{Hz}$.
:::

:::osservazione{titolo="Intensidad e interpretación de campos"}
La **intensidad** $I$ de una onda es la potencia que cruza una superficie perpendicular a la dirección de propagación, dividida por el área de la superficie, $I=\dfrac PS$. Se mide en $\mathrm{W/m^2}$. Está ligado a la amplitud $E_0$ del campo eléctrico, es decir, su valor máximo, en voltios por metro:
$$
I=\dfrac12\varepsilon_0cE_0^2,\qquad
\varepsilon_0\simeq8{,}85\cdot10^{-12}\,\mathrm{F/m}.
$$
La intensidad es proporcional al cuadrado de la amplitud, y, por tanto, con el doble de la amplitud es cuatro veces mayor. Un láser de potencia $1{,}0\,\mathrm{mW}$ con un haz de área $1{,}0\,\mathrm{mm^2}=1{,}0\cdot10^{-6}\,\mathrm{m^2}$ tiene intensidad $\dfrac{1{,}0\cdot10^{-3}}{1{,}0\cdot10^{-6}}=1000\,\mathrm{W/m^2}$. Si la misma potencia se distribuye sobre el doble del área, la intensidad se reduce a la mitad.

![Componentes eléctrica y magnética en fase a lo largo de la dirección de propagación.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/em-wave-es.svg)

En un material transparente, como el agua o el vidrio, la luz es más lenta que en el vacío. La relación de las dos rapideces es el **índice de refracción** $n$ del material, y, por tanto, la rapidez en el material es $v=\dfrac cn$. El índice es de 1 en el vacío, casi 1 en el aire, $1{,}33$ en agua y aproximadamente $1{,}5$ en vidrio. Depende ligeramente del color de la luz.
:::

## Lectura del espectro electromagnético

:::osservazione{titolo="Ordenación de las radiaciones"}
Las ondas electromagnéticas difieren entre sí en frecuencia. El conjunto de todas las frecuencias posibles se llama **espectro electromagnético**. Pasando de ondas de radio a rayos gamma, tres cantidades cambian juntas: la frecuencia aumenta, la longitud de onda disminuye y la energía de cada fotón aumenta.
:::

:::osservazione{#spettro titolo="Regiones y escalas espectrales"}
El espectro se divide en siete regiones. En orden de frecuencia creciente son ondas de radio, microondas, infrarrojos, luz visible, ultravioleta, rayos X y rayos gamma. La tabla da una longitud de onda típica para cada región. Los límites entre las regiones no son nítidos.

| Región del espectro | Ejemplo de longitud de onda en el vacío | Fenómeno físico |
| --- | --- | --- |
| Radio | $3\,\mathrm m$ | Señal de $100\,\mathrm{MHz}$ |
| Microondas | $3\,\mathrm{cm}$ | Interacciones dieléctricas |
| Infrarrojo | $10\,\mathrm{\mu m}$ | Emisión térmica y vibraciones moleculares |
| Visible | $600\,\mathrm{nm}$ | Detección por el ojo y los instrumentos ópticos |
| Ultravioleta | $100\,\mathrm{nm}$ | Excitación electrónica y posible ionización |
| Rayos X | $0{,}1\,\mathrm{nm}$ | Atenuación que varía según el material |
| Rayos gamma | $0{,}001\,\mathrm{nm}$ | Posible emisión nuclear |
:::

:::osservazione{titolo="Límites espectrales y mecanismos de interacción"}
La **luz visible** ocupa una parte muy pequeña del espectro, entre aproximadamente $400\,\mathrm{nm}$ (violeta) y $700\,\mathrm{nm}$ (rojo). Por tanto, el violeta tiene una frecuencia más alta que el rojo.

Los rayos X y los rayos gamma se distinguen por su origen. Los electrones producen **rayos X**, por ejemplo, cuando un metal frena electrones rápidos. Los **rayos gamma** son emitidos por los núcleos de los átomos. En general, los rayos gamma tienen una frecuencia más alta, pero los rangos de frecuencia de los dos tipos se superponen parcialmente.

Cada región interactúa con la materia de manera diferente, y la medicina utiliza diferentes regiones para diferentes propósitos. Las ondas de radio se utilizan en la resonancia magnética, las mediciones infrarrojas de la temperatura de la piel, la luz visible se utiliza en endoscopia y radiografías, ya que pasan a través de los tejidos blandos y son detenidos en mayor medida por el hueso.
:::

## Energía de cada fotón y balance energético del haz

:::osservazione{titolo="De los cuantos a la potencia"}
Una onda electromagnética intercambia energía con la materia en cantidades definidas, llamadas **fotones**. Un haz de luz de un solo color consiste en fotones que tienen todos la misma energía. La energía de un fotón depende solo de la frecuencia. La potencia del haz también depende de cuántos fotones llegan cada segundo.
:::

:::definizione{#fotoni titolo="Energía de un fotón y número de fotones"}
$$
E_\gamma=h\nu=\dfrac{hc}{\lambda_0},\qquad
h\simeq6{,}626\cdot10^{-34}\,\mathrm{J\,s}.
$$
Esta fórmula da la energía $E_\gamma$ de un fotón. La energía es proporcional a la frecuencia, y la constante $h$ es la **constante de Planck**. Las energías de los fotones son diminutas y se expresan en electronvoltios, con $1\,\mathrm{eV}\simeq1{,}602\cdot10^{-19}\,\mathrm J$. Con la energía en electronvoltios y la longitud de onda en nanómetros, la fórmula se vuelve más conveniente. Dividiendo la potencia $P$ del haz por la energía de un fotón da el número de fotones emitidos cada segundo, $\dot N_\gamma$, y multiplicando por el tiempo da el número total $N_\gamma$:
$$
E_\gamma\,(\mathrm{eV})\simeq\dfrac{1240}{\lambda_0\,(\mathrm{nm})},\qquad
\dot N_\gamma=\dfrac P{E_\gamma},\qquad
N_\gamma=\dfrac{P\Delta t}{E_\gamma}
$$
Las dos últimas fórmulas se mantienen si la potencia permanece constante durante el tiempo $\Delta t$.
:::

:::osservazione{titolo="Comparación de energías y flujos de fotones"}
Un fotón de luz verde, con $\lambda_0=500\,\mathrm{nm}$, tiene energía $\dfrac{1240}{500}=2{,}48\,\mathrm{eV}$, es decir, $2{,}48\cdot1{,}602\cdot10^{-19}\simeq3{,}97\cdot10^{-19}\,\mathrm J$. Por tanto, un láser verde de $1{,}0\,\mathrm{mW}$ emite $\dfrac{1{,}0\cdot10^{-3}}{3{,}97\cdot10^{-19}}\simeq2{,}5\cdot10^{15}$ fotones por segundo. Dos reglas siguen de las fórmulas.

- Si la potencia se duplica y el color permanece igual, el número de fotones por segundo se duplica. La energía de cada fotón no cambia.
- Si la longitud de onda se reduce a la mitad y la potencia permanece igual, la energía de cada fotón se duplica y el número de fotones por segundo se reduce a la mitad.

![Energía del fotón en función de la longitud de onda en el vacío, con un umbral de 3 eV.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/photon-energy-es.svg)

Cuando la luz pasa del aire a un material transparente, la frecuencia permanece igual. La energía de los fotones, $h\nu$, por tanto, sigue siendo la misma también. La rapidez y la longitud de onda cambian, y la longitud de onda en el material se convierte en $\dfrac{\lambda_0}{n}$. En la fórmula $E_\gamma=\dfrac{hc}{\lambda_0}$, siempre se usa la longitud de onda en vacío.

La luz hecha de varios colores, como la luz blanca, contiene fotones de diferentes energías. El recuento de fotones se lleva a cabo por separado para cada color.
:::

## Fracciones, exponenciales y absorbancia en la atenuación

:::osservazione{titolo="Significado de la pérdida relativa"}
Un haz de radiación que pasa a través de un material se debilita, porque parte de los fotones se absorbe o se desvía. Este fenómeno se llama **atenuación**. Cada capa de material del mismo espesor elimina del haz la misma fracción de la intensidad que la alcanza, y no la misma cantidad. Si el primer centímetro deja pasar la mitad del haz, el segundo deja pasar la mitad de esa mitad, es decir, una cuarta parte del total. Una cantidad que disminuye de esta manera sigue una ley exponencial.
:::

:::teorema{#attenuazione titolo="Atenuación y ley de Beer–Lambert"}
Para un haz de un solo color que pasa a través de un espesor $x$ de un material homogéneo, la intensidad disminuye de acuerdo con la siguiente ley, en la que $I_0$ es la intensidad inicial:
$$
\dfrac{dI}{dx}=-\mu I,\qquad I(x)=I_0e^{-\mu x},\qquad
\mathcal T=\dfrac I{I_0},\qquad x_{1/2}=\dfrac{\ln2}{\mu}.
$$
La constante $\mu$ es el **coeficiente de atenuación** del material. Se mide en $\mathrm{m^{-1}}$ o $\mathrm{cm^{-1}}$ y es más grande en materiales que detienen más la radiación. La **transmitancia** $\mathcal T$ es la fracción de la intensidad que pasa a través del material. El **espesor de semirreducción** $x_{1/2}$ es el espesor que reduce la intensidad a la mitad. Para los rayos X, el plomo tiene un espesor de medio valor mucho más pequeño que el agua, y por esta razón se utiliza para proteger.
:::

:::osservazione{titolo="De los datos de transmisión a la concentración"}
Cada espesor de valor medio reduce a la mitad la intensidad. Después de dos espesores de valor medio $\dfrac12\cdot\dfrac12=\dfrac14$ de la intensidad permanece, y después de tres $\dfrac18$ permanece. Un material con $\mu=0{,}20\,\mathrm{cm^{-1}}$ tiene un espesor de valor medio de $\dfrac{\ln2}{0{,}20}\simeq3{,}5\,\mathrm{cm}$. Una capa $10\,\mathrm{cm}$ deja pasar la fracción $e^{-0{,}20\cdot10}=e^{-2}\simeq0{,}14$, es decir, el 14%. El coeficiente se obtiene a partir de una medición de intensidad con $\mu=\dfrac{\ln\!\left(\dfrac{I_0}{I}\right)}{x}$, donde el logaritmo es el natural.

![Transmisión exponencial y representación mediante el logaritmo natural.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/attenuation-es.svg)

La misma ley se utiliza en el laboratorio para medir la concentración de una sustancia disuelta, con un instrumento llamado espectrofotómetro. Se pasa un haz de luz a través de la solución y se mide la cantidad que emerge. La cantidad utilizada es la **absorbancia** $\mathcal A$, definida con el logaritmo de base-10. La **ley de Beer-Lambert** establece que la absorbancia es proporcional a la concentración:
$$
\mathcal A=\log_{10}\dfrac{I_0}{I}=-\log_{10}\mathcal T
=\varepsilon c_s\ell.
$$
En la fórmula $c_s$ es la concentración de la sustancia, en $\mathrm{mol/L}$, $\ell$ es la longitud de la trayectoria de la luz en la solución, en centímetros, y $\varepsilon$ es el coeficiente de absorción molar, que depende de la sustancia y del color de la luz. La absorción es un número puro. Una absorbancia de 1 significa que $\dfrac{1}{10}$ de la luz pasa, es decir, 10%. Una absorbancia de 2 significa que $\dfrac{1}{100}$ pasa, es decir, 1%.

Dado que la absorbancia y la concentración son proporcionales, una solución con el doble de absorbancia tiene el doble de concentración. En la práctica, la absorbancia del disolvente solo en su recipiente, llamado blanco, se mide primero y se resta. Si la luz pasa a través de dos filtros uno después del otro, las transmitancias se multiplican y las absorbancias se suman. Dos filtros cada uno dejando pasar el 10% a través de dejar pasar el 1% juntos. La ley se aplica a la luz de un solo color y a las soluciones que no están demasiado concentradas.
:::

## Qué cambia en una desintegración nuclear

:::osservazione{titolo="Contar protones y nucleones"}
El núcleo de un átomo está formado por protones y neutrones, llamados **nucleones**. Algunos núcleos son inestables: se transforman espontáneamente en otro núcleo y emiten radiación. Este fenómeno se llama **radioactividad** o desintegración radiactiva. A diferencia de una reacción química, que se refiere a los electrones, una desintegración cambia el núcleo y puede transformar un elemento en otro.
:::

:::definizione{#decadimenti titolo="Nucleidos, isótopos y transformaciones"}
Un núcleo se escribe ${}^{A}_{Z}X$, donde $X$ es el símbolo del elemento. El **número atómico** $Z$ es el número de protones y determina de qué elemento es. El **número de masa** $A$ es el número total de nucleones, y, por tanto, el número de neutrones $A-Z$. Dos **isótopos** son núcleos del mismo elemento, es decir, con el mismo $Z$, con un número diferente de neutrones, es decir, con diferente $A$. El carbono 12 y el carbono 14 son isótopos: el primero es estable y el segundo es radiactivo. Hay cuatro tipos de desintegración.

| Emisión | Cambios en el núcleo hijo | Balance de la transformación |
| --- | --- | --- |
| Alfa | $A-4$, $Z-2$ | Se emite un núcleo de ${}^{4}_{2}\mathrm{He}$ |
| Beta menos | $A$ sin cambios, $Z+1$ | $n\to p+e^-+\bar\nu_e$ |
| Beta más | $A$ sin cambios, $Z-1$ | $p\to n+e^++\nu_e$ en el interior del núcleo |
| Gamma | No cambian $A$ ni $Z$ | El núcleo pasa a un estado de menor energía |
:::

:::osservazione{titolo="Balances nucleares y masa en reposo"}
La tabla se lee como sigue.

- En la desintegración **alfa**, el núcleo emite una partícula alfa, es decir, un núcleo de helio compuesto de dos protones y dos neutrones. Por tanto, pierde 4 nucleones, 2 de ellos protones.
- En **beta menos** desintegración un neutrón del núcleo se convierte en un protón, y un electrón y un antineutrino se emiten. El número de nucleones sigue siendo el mismo y los protones aumentan en uno. El electrón emitido se crea en el núcleo en el momento de la transformación y no es uno de los electrones que rodean el núcleo.
- En la desintegración **beta positiva**, un protón del núcleo se transforma en un neutrón y se emiten un positrón, es decir, un electrón de carga positiva, y un neutrino. Los protones disminuyen en uno.
- En la desintegración **gamma**, el núcleo pasa de un estado con más energía a uno con menos energía y emite un fotón gamma. El número de protones y neutrones no cambia.

En cada desintegración se conservan el número total de nucleones y la carga total. Con estas dos reglas se encuentra el núcleo producido.

![Balance de los números másico y atómico en una cadena alfa y beta menos, con una transición gamma separada.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/nuclear-decays-es.svg)

El uranio-238, ${}^{238}_{92}\mathrm U$, por ejemplo, emite una partícula alfa. El núcleo producido tiene $A=238-4=234$ y $Z=92-2=90$. El elemento con $Z=90$ es torio, y, por tanto, el producto es ${}^{234}_{90}\mathrm{Th}$. El torio 234 sufre entonces una desintegración beta menos: $A$ permanece 234 y $Z$ se convierte en 91. Una segunda desintegración beta menos trae de $Z$ a 92, que es uranio nuevamente, con $A=234$. El resultado es, por tanto, el uranio-234, un isótopo del uranio de partida.

Las partículas alfa y beta tienen masa. La radiación gamma es una onda electromagnética, es decir, está hecha de fotones. El núcleo producido por una desintegración es a menudo radiactivo también, y las desintegraciones continúan en una serie, llamada cadena de desintegración, hasta un núcleo estable.
:::

## Período de semidesintegración, probabilidad y ley exponencial

:::osservazione{titolo="Predicciones estadísticas de desintegración"}
La desintegración de un solo núcleo es un evento aleatorio: no es posible predecir cuándo sucederá. Cada núcleo de un tipo dado tiene la misma probabilidad de decaer en el siguiente segundo, sea cual sea el tiempo que ya haya pasado. Un núcleo no envejece. Sin embargo, en un gran número de núcleos, la fracción que decae en un tiempo dado se predice con precisión. El tiempo que tarda en desintegrarse la mitad de los núcleos se denomina **periodo de semidesintegración** y se representa por $T_{1/2}$. El yodo-131, utilizado en medicina, tiene una semivida de 8 días. El carbono-14 tiene una semivida de 5730 años.
:::

:::teorema{#decadimento-esponenziale titolo="Supervivencia de un radionúclido aislado"}
Si hay $N_0$ núcleos en el instante inicial, después de un tiempo $t$ en promedio, quedan:
$$
N(t)=N_0e^{-\lambda_d t}=N_0\,2^{-\dfrac{t}{T_{1/2}}},\qquad
T_{1/2}=\dfrac{\ln2}{\lambda_d}.
$$
La **constante de desintegración** $\lambda_d$ es la probabilidad de que un núcleo se desintegre en una unidad de tiempo. Se mide en $\mathrm{s^{-1}}$ y no debe confundirse con la longitud de onda, que tiene un símbolo similar. Está ligado a la semivida por la segunda fórmula: un núcleo con una semivida corta tiene una constante de desintegración grande. Las dos formas de la ley son equivalentes, y la que tiene la potencia de 2 es más conveniente cuando el tiempo es un múltiplo de la semivida. Para un solo núcleo las mismas expresiones dan las probabilidades:
$$
P(\text{sin desintegrarse hasta }t)=e^{-\lambda_d t},\qquad
P(\text{desintegrados hasta }t)=1-e^{-\lambda_d t}.
$$
:::

:::osservazione{titolo="Medias, fluctuaciones y límites del modelo"}
En cada semivida, el número de núcleos todavía presentes en ese momento se reduce a la mitad. Después de una semivida, $\dfrac12$ de los núcleos iniciales permanecen, después de dos $\dfrac14$ y después de tres $\dfrac18$, mientras que $\dfrac78$ han decaído. Una muestra de yodo-131 después de 24 días, es decir, tres semividas, contiene un octavo de los núcleos iniciales. Si el tiempo no es múltiplo de la semivida, se utiliza la fórmula. Después de una semivida y media, la fracción $2^{-1{,}5}\simeq0{,}35$ permanece.

![Número medio de núcleos supervivientes y dos posibles realizaciones discretas en una muestra pequeña.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/decay-statistics-es.svg)

La ley da el valor medio. En la figura, la curva suave es el promedio, y las líneas escalonadas son dos posibles comportamientos reales de una muestra pequeña. De 100 núcleos, después de una semivida, quedan en promedio 50, y en un solo experimento, por ejemplo 47 o 54 permanecen. Con un número enorme de núcleos, como en una muestra real, estas diferencias son insignificantes. Un núcleo que ya ha sobrevivido tres semividas todavía tiene $\dfrac12$ probabilidades de sobrevivir otra semivida.

Para encontrar el tiempo necesario para que permanezca una fracción $r$ de los núcleos, la ley se invierte, $t=-\dfrac{\ln r}{\lambda_d}$. En un organismo, una sustancia radiactiva también disminuye porque se elimina, por ejemplo, en la orina. La cantidad presente en el cuerpo disminuye más rápido de lo que predice la descomposición por sí sola.
:::

## Actividad y recuentos del detector

:::osservazione{titolo="Comparación de muestras radiactivas"}
Para describir cuán radiactiva es una muestra, el número de núcleos no es suficiente. Lo que importa es el número de desintegraciones que ocurren cada segundo, llamado **actividad**. Dos muestras con el mismo número de núcleos tienen diferentes actividades si las semividas son diferentes: la que tiene la semivida más corta decae más rápido y tiene una actividad más alta.
:::

:::definizione{#attivita titolo="Número medio de desintegraciones por segundo"}
$$
\mathscr A(t)=-\dfrac{dN}{dt}=\lambda_dN(t)
=\mathscr A_0e^{-\lambda_d t},\qquad 1\,\mathrm{Bq}=1\,\mathrm{s^{-1}}.
$$
La actividad $\mathscr A$ es el producto de la constante de desintegración y el número de núcleos presentes. Se mide en **becquerelios**, y $1\,\mathrm{Bq}$ es una descomposición por segundo. Dado que es proporcional al número de núcleos, la actividad disminuye con el tiempo con la misma ley exponencial y se reduce a la mitad en cada semivida. Una muestra de yodo-131 con una actividad de $400\,\mathrm{MBq}$ tiene después de 16 días, es decir, dos semividas, una actividad de $100\,\mathrm{MBq}$.
:::

:::osservazione{titolo="Poblaciones, detectores y energía emitida"}
De la definición, sustituyendo $\lambda_d=\dfrac{\ln2}{T_{1/2}}$, se obtiene el número de núcleos correspondiente a una actividad dada, $N=\dfrac{\mathscr A\,T_{1/2}}{\ln2}$. A continuación se presentan dos comparaciones. Para una actividad igual, la muestra con la semivida más larga contiene más núcleos. Para el mismo número de núcleos, la muestra con la semivida más larga tiene una actividad menor.

![Rectas de actividad en función del número de núcleos para dos periodos de semidesintegración. Una misma actividad corresponde a poblaciones distintas.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/activity-es.svg)

La actividad se mide con un **detector**, que cuenta la radiación que llega a él. El detector no cuenta todas las desintegraciones, por tres razones. Solo una fracción $b$ de las desintegraciones emite la radiación que detecta el instrumento. Solo una fracción $\eta$ de esta radiación, llamada **eficiencia**, alcanza el instrumento y se registra. Además, incluso sin muestra, el instrumento registra algunas cuentas debidas a la radiactividad natural del entorno, que constituyen el **fondo** $R_f$. Los recuentos por segundo medidos son, por tanto:
$$
R_{\mathrm{med}}=\eta b\mathscr A+R_f.
$$
Para obtener la actividad de la medición, primero se resta el fondo y luego se divide el resultado por $\eta b$. Un detector, por ejemplo, registra 1300 recuentos en un minuto, con un fondo de 100 recuentos por minuto, eficiencia $\eta=0{,}10$ y $b=1$. Los recuentos debidos a la muestra son $1300-100=1200$ por minuto, es decir, $\dfrac{1200}{60}=20$ por segundo. La actividad es $\dfrac{20}{0{,}10}=200\,\mathrm{Bq}$.

El número de desintegraciones que se producen en un tiempo $t$ es $N_0-N(t)$. Si $t$ es mucho más corto que la semivida, la actividad permanece casi constante, y el número de desintegraciones es de una buena aproximación $\mathscr A_0t$. La actividad indica cuántas desintegraciones ocurren y no cuánta energía se emite. Dos muestras con la misma actividad emiten energías diferentes si sus radiaciones tienen energías diferentes.
:::

## Ionización, energía depositada y dosis

:::osservazione{titolo="Comparación de fotones y blancos"}
La **ionización** es la eliminación de un electrón de un átomo o una molécula. Para cada átomo se necesita una energía mínima, llamada energía de ionización, de unos pocos electronvoltios. Un fotón ioniza un átomo solo si su energía $h\nu$ es al menos igual a esta energía mínima. Un fotón con menos energía no se ioniza, y un mayor número de fotones del mismo tipo no cambia el resultado, porque la energía de cada uno permanece igual.
:::

:::definizione{#ionizzazione titolo="Energía individual y dosis absorbida"}
Por esta razón, la radiación se divide en dos grupos.

- Los fotones de la **radiación no ionizante** tienen energía insuficiente para ionizar. Incluye ondas de radio, microondas, infrarrojos y luz visible.
- La **radiación ionizante** tiene suficiente energía. Comprende rayos X, rayos gamma y el ultravioleta de mayor frecuencia, así como partículas alfa y beta.

La radiación ionizante rompe los enlaces químicos y daña las moléculas de las células, incluyendo el ADN. La cantidad de radiación recibida por un material se mide por la **dosis absorbida** $D$, es decir, la energía que la radiación proporciona al material dividida por la masa del material:
$$
D=\dfrac{E_{\mathrm{abs}}}{m},\qquad 1\,\mathrm{Gy}=1\,\mathrm{J/kg}.
$$
La dosis se mide en **grays** (Gy). Solo cuenta la energía absorbida por el material, y no la energía que pasa sin ser absorbida. Un tejido de masa $0{,}50\,\mathrm{kg}$ que absorbe $1{,}0\,\mathrm J$ recibe una dosis de $\dfrac{1{,}0}{0{,}50}=2{,}0\,\mathrm{Gy}$.
:::

:::osservazione{titolo="De los umbrales al depósito de energía"}
Un átomo, por ejemplo, tiene una energía de ionización de $10\,\mathrm{eV}$. Un fotón tiene esta energía si su longitud de onda es $\lambda_0=\dfrac{1240}{10}=124\,\mathrm{nm}$. Un fotón con una longitud de onda más corta tiene más energía. Un fotón de $100\,\mathrm{nm}$, con energía $12{,}4\,\mathrm{eV}$, ioniza por tanto, el átomo. Un fotón de $200\,\mathrm{nm}$, con energía $6{,}2\,\mathrm{eV}$, no lo ioniza.

Las partículas alfa y beta ionizan los átomos que encuentran a lo largo de su camino. Las partículas alfa ceden toda su energía en una distancia muy corta y son detenidas por una hoja de papel. Las partículas beta se detienen con unos pocos milímetros de aluminio. Los rayos gamma son mucho más penetrantes. La radiación no ionizante todavía tiene efectos: microondas y tejidos de calor infrarrojo.

Las tres cantidades de esta parte del capítulo responden a tres preguntas diferentes. La **actividad**, en becquerelios, dice cuántas desintegraciones ocurren cada segundo en la fuente. La **energía de los fotones**, expresada en electronvoltios, indica si la radiación es ionizante. La **dosis**, en gris, indica cuánta energía se ha absorbido por kilogramo de tejido. El daño biológico también depende del tipo de radiación y del tejido afectado.
:::

## Reflexión, refracción y reflexión interna total

:::osservazione{titolo="La normal como referencia"}
La **óptica geométrica** describe la luz mediante **rayos**, es decir, rectas que indican la dirección en la que avanza la luz. Cuando un rayo alcanza la superficie que separa dos materiales transparentes, por ejemplo aire y agua, parte de la luz retrocede (**reflexión**) y parte entra en la segunda dirección de cambio de material (**refracción**). Todos los ángulos se miden con relación a la **normal**, es decir, la línea perpendicular a la superficie en el punto donde llega el rayo, y no con relación a la superficie.
:::

:::teorema{#snell titolo="Leyes en las interfaces"}
El rayo que llega (incidente), el rayo reflejado y el rayo refractado se encuentran en el mismo plano, junto con el normal. Si $\theta_i$ es el ángulo de incidencia, $\theta_r$ el de reflexión y $\theta_t$ el de refracción, se cumplen la **ley de la reflexión** y la **ley de Snell** para la refracción:
$$
\theta_r=\theta_i,\qquad n_1\sin\theta_i=n_2\sin\theta_t,
\qquad v_i=\dfrac c{n_i}.
$$
La primera ley dice que el ángulo de reflexión es igual al ángulo de incidencia. En el segundo, $n_1$ y $n_2$ son los índices de refracción de los dos materiales. Los siguientes resultados de la regla.

- Si la luz pasa a un material con un índice más alto, por ejemplo, del aire al vidrio, el rayo se dobla hacia la normal.
- Si pasa a un material con un índice más bajo, por ejemplo, del vidrio al aire, el rayo se dobla lejos de lo normal.

Un rayo que llega a lo largo de la normalidad continúa recto. En el paso la frecuencia de la luz permanece igual, y la rapidez y la longitud de onda cambian.
:::

:::osservazione{titolo="Ángulos, interfaces y guiado de la luz"}
![Rayos incidente, reflejado y refractado con ángulos medidos respecto a la normal.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/snell-es.svg)

Un rayo pasa del aire ($n_1=1$) al vidrio ($n_2=1{,}5$) con un ángulo de incidencia $\theta_i=30^\circ$. De la ley de Snell, $1\cdot\sin30^\circ=1{,}5\cdot\sin\theta_t$, y, por tanto, $\sin\theta_t=\dfrac{0{,}5}{1{,}5}=\dfrac13$ y $\theta_t\simeq19{,}5^\circ$. El ángulo es menor que el ángulo de incidencia, porque el rayo entra en un material con un índice más alto.

En el paso opuesto, desde un material con un índice más alto hasta uno con un índice más bajo, el ángulo de refracción es mayor que el ángulo de incidencia. A medida que aumenta el ángulo de incidencia, el ángulo de refracción alcanza $90^\circ$, y el rayo refractado corre a lo largo de la superficie. El ángulo de incidencia en el que esto sucede es el **ángulo crítico** $\theta_c$. El ajuste $\theta_t=90^\circ$ en la ley de Snell da:
$$
\theta_c=\arcsin\dfrac{n_2}{n_1}.
$$
Para ángulos de incidencia mayores que el ángulo crítico, el rayo refractado no existe y toda la luz se refleja. Este fenómeno se llama **reflexión interna total**. Ocurre solo cuando la luz pasa de un material con un índice más alto a uno con un índice más bajo. Desde el vidrio ($n_1=1{,}5$) hasta el aire, el ángulo crítico es $\arcsin\dfrac{1}{1{,}5}\simeq41{,}8^\circ$.

![Tres incidencias del vidrio al aire con transmisión, ángulo crítico y reflexión interna total.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/total-reflection-es.svg)

Las **fibras ópticas** funcionan por reflexión interna total. Una fibra es un hilo de vidrio delgado hecho de una parte central y un revestimiento con un índice de refracción más bajo. La luz que entra en la parte central golpea la pared en un ángulo mayor que el ángulo crítico, se refleja totalmente y continúa en zigzag a lo largo de la fibra, incluso si la fibra está curvada. El **endoscopio** utiliza haces de fibras ópticas para llevar la luz dentro del cuerpo y traer la imagen de vuelta.
:::

## Posición, orientación y tamaño de la imagen en lentes delgadas

:::osservazione{titolo="Supuestos del modelo óptico"}
Una **lente** es un objeto transparente con superficies curvas, que desvía los rayos por refracción. Una lente **convergente**, más gruesa en el centro que en los bordes, lleva a un punto los rayos que llegan paralelos a su eje. Ese punto es el **foco** y su distancia a la lente es la **distancia focal** $f$. Una lente **divergente**, más delgada en el centro, separa los rayos. Las siguientes fórmulas se aplican a una lente delgada, es decir, una cuyo grosor es pequeño en comparación con las distancias involucradas, y para rayos cercanos al eje.
:::

:::teorema{#lenti titolo="Convenio de signos y puntos conjugados"}
Un objeto se encuentra a una distancia $p$ de la lente. La lente forma una imagen de ella a la distancia $q$. La **ecuación de las lentes delgadas** relaciona las tres distancias y el **aumento** $M$ es el cociente entre la altura de la imagen $h_i$ y la del objeto $h_o$:
$$
\dfrac1f=\dfrac1p+\dfrac1q,\qquad
q=\dfrac{fp}{p-f},\qquad M=\dfrac{h_i}{h_o}=-\dfrac qp.
$$
Los signos tienen un significado preciso.

- $f$ es positivo para una lente convergente y negativo para una lente divergente.
- $q$ es positiva si la imagen se forma en el lado opuesto al objeto. La imagen es **real**: los rayos pasan a través de ella y puede ser capturada en una pantalla.
- $q$ es negativa si la imagen se forma en el mismo lado que el objeto. La imagen es **virtual**: se ve mirando a través de la lente y no se puede capturar en una pantalla.
- $M$ es negativa si la imagen está invertida y positiva si está vertical. La imagen se amplía si $|M|>1$ y se reduce si $|M|<1$.

La **potencia** de una lente es $\mathcal D=\dfrac1f$, con $f$ metros. Se mide en **dioptrías**. Una lente con $f=0{,}50\,\mathrm m$ tiene una potencia de 2 dioptrías. Es la cantidad indicada en las prescripciones de gafas.
:::

:::osservazione{titolo="Construcción de imágenes reales y virtuales"}
| Posición del objeto | Posición y características de la imagen |
| --- | --- |
| $p>2f$ | $f<q<2f$, real, invertida y de menor tamaño |
| $p=2f$ | $q=2f$, real, invertida y del mismo tamaño |
| $f<p<2f$ | $q>2f$, real, invertida y ampliada |
| $p=f$ | Los rayos emergen paralelos y no se forma una imagen a distancia finita |
| $0<p<f$ | $q<0$, virtual, derecha y ampliada |

![Tres rayos principales forman una imagen real invertida de un objeto situado a más del doble de la distancia focal.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/lens-real-es.svg)

La imagen se construye en el dibujo con tres rayos a partir de la punta del objeto.

1. El rayo paralelo al eje, después de la lente, pasa a través del foco en el otro lado.
2. El rayo que pasa por el centro de la lente continúa recto.
3. El rayo que pasa a través del foco en el lado del objeto, después de la lente, emerge paralelo al eje.

Los tres rayos se encuentran en la punta de la imagen. Con $f=10\,\mathrm{cm}$ y $p=30\,\mathrm{cm}$ la ecuación da $\dfrac1q=\dfrac1{10}-\dfrac1{30}=\dfrac{2}{30}$, y, por tanto, $q=15\,\mathrm{cm}$. El aumento es $M=-\dfrac{15}{30}=-\dfrac12$. La imagen es real, invertida y la mitad de alta que el objeto. Es el caso del ojo y la cámara.

![Rayos divergentes y prolongaciones hacia atrás que permiten localizar una imagen virtual derecha.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/lens-virtual-es.svg)

Con la misma lente y el objeto más cerca que el foco, $p=6\,\mathrm{cm}$, la ecuación da $\dfrac1q=\dfrac1{10}-\dfrac16=-\dfrac{4}{60}$, y, por tanto, $q=-15\,\mathrm{cm}$. El aumento es $M=-\dfrac{-15}{6}=2{,}5$. El signo menos de $q$ indica que la imagen es virtual y se encuentra en el mismo lado que el objeto. Después de la lente, los rayos se separan y solo se encuentran sus extensiones hacia atrás. La imagen se ve erguida y magnificada dos veces y media. Este es el caso de la lupa. Cuando el objeto está muy cerca del foco, $p-f$ es pequeño y un pequeño cambio en $p$ cambia mucho $q$.
:::
