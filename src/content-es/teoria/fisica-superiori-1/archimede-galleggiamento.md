---
titolo: "Empuje de Arquímedes y flotación"
sommario: "Volumen sumergido, peso aparente, densidad, cargas admisibles y cuerpos sujetos a restricciones."
---

## El principio de Arquímedes

:::osservazione{titolo="Magnitudes y unidades utilizadas en el capítulo"}
Un **fluido** es una sustancia que fluye y adopta la forma del recipiente que la contiene. Son fluidos los líquidos, como el agua y el aceite, y los gases, como el aire. Un fluido está *en reposo* cuando no se mueve. La **superficie libre** de un líquido, también llamada nivel libre, es la superficie en contacto con el aire.

- Una **fuerza** es un empuje o una tracción y se mide en newtons, cuyo símbolo es $\mathrm N$. El **peso** de un cuerpo es la fuerza con la que la Tierra lo atrae hacia abajo y se representa por $P$.
- La letra $g$ indica cuántos newtons pesa cada kilogramo. Cerca de la superficie de la Tierra vale aproximadamente $9{,}8\,\mathrm{N/kg}$ y en los ejemplos del capítulo se redondea a $10\,\mathrm{N/kg}$. Un cuerpo de masa $m$ tiene un peso de $P=mg$, por lo que un cuerpo de $3\,\mathrm{kg}$ pesa $30\,\mathrm N$.
- El litro, de símbolo $\mathrm L$, es una unidad de volumen. Un litro es un decímetro cúbico, es decir, $1000\,\mathrm{cm^3}$, y $1\,\mathrm L=0{,}001\,\mathrm m^3$.
- La **densidad** de una sustancia es su masa dividida entre su volumen. Se representa por la letra griega $\rho$, que se lee «ro». El agua tiene una densidad de $1000\,\mathrm{kg/m^3}$, es decir, $1\,\mathrm{kg/L}$. Por tanto, un litro de agua tiene una masa de $1\,\mathrm{kg}$ y pesa $10\,\mathrm N$.
- La **presión** es la fuerza dividida entre el área sobre la que se ejerce. Se mide en pascales, cuyo símbolo es $\mathrm{Pa}$, y $1\,\mathrm{Pa}$ es la presión que ejerce una fuerza de $1\,\mathrm N$ sobre $1\,\mathrm m^2$. Mil pascales equivalen a un kilopascal, $\mathrm{kPa}$. En un líquido en reposo de densidad $\rho$, la presión aumenta con la profundidad. Al descender una distancia $h$, aumenta en $\rho g h$ (capítulo sobre la presión en los fluidos). En el agua cada metro adicional añade $1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}$.
:::

::::teorema{#archimede titolo="Peso del fluido desplazado"}
Un cuerpo sumergido en un fluido en reposo recibe del fluido una fuerza dirigida hacia arriba, llamada **empuje de Arquímedes**, que se representa por $F_A$.

El empuje se debe a la presión. El fluido ejerce presión sobre toda la parte sumergida de la superficie del cuerpo. Como la presión aumenta con la profundidad, el fluido ejerce más presión sobre las partes bajas del cuerpo que sobre las altas. La suma de todas estas fuerzas de presión se llama **resultante** y está, por tanto, dirigida hacia arriba.

El **principio de Arquímedes** afirma que el módulo del empuje, es decir, su valor sin indicar el sentido, es igual al peso del fluido desplazado. El fluido desplazado es el que ocuparía el espacio donde se encuentra ahora la parte sumergida del cuerpo.

El volumen de la parte sumergida se llama **volumen sumergido** y se representa por $V_i$. Es el volumen del que el cuerpo desplaza el fluido. La densidad del fluido se representa por $\rho_f$, donde la letra $f$ en el subíndice significa «fluido». El fluido desplazado tiene una masa de $\rho_f V_i$ y un peso de $\rho_f V_i\,g$. Si la densidad del fluido y $g$ son uniformes, es decir, tienen el mismo valor en todos los puntos, el empuje es, por tanto,
$$
F_A=\rho_f gV_i.
$$
Se desprecia el empuje del aire sobre la parte emergida, es decir, sobre la parte del cuerpo que queda fuera del líquido, cuando es pequeño en comparación con el del líquido. Un litro de aire pesa aproximadamente $0{,}012\,\mathrm N$, mientras que un litro de agua pesa $10\,\mathrm N$.

:::dimostrazione
Antes de introducir el cuerpo, el espacio que ocupará la parte sumergida está lleno de fluido. Sobre esta porción de fluido actúan su peso, dirigido hacia abajo, y las fuerzas de presión del fluido circundante. Esa porción de fluido está en reposo, por lo que las fuerzas de presión sobre su superficie equilibran su peso. Por tanto, su resultante está dirigida hacia arriba y tiene un módulo igual al peso de la porción.

Si el volumen llega hasta la superficie libre, se utiliza la presión relativa a la atmosférica, es decir, la presión medida tomando como referencia la del aire situado sobre el líquido. La presión relativa en la superficie libre vale cero, por lo que en ese lado no hay ninguna fuerza que contabilizar.

Ahora se sustituye mentalmente la porción de fluido por un cuerpo cuya parte sumergida tiene la misma forma. La presión en un punto del fluido circundante depende de la profundidad del punto, que sigue siendo la misma. Como las presiones sobre la superficie mojada son las mismas, la resultante de las fuerzas de presión sigue siendo la que sostenía al fluido sustituido. Por tanto, el empuje sobre el cuerpo es igual al peso de ese fluido.

Esto muestra por qué interviene en el cálculo la densidad del fluido. El material del que está hecho el cuerpo no aparece en la fórmula.
:::
::::

:::esempio{titolo="Diferencia de presión sobre un prisma"}
Un prisma es un sólido con dos caras iguales y paralelas, llamadas bases, como una caja. Un prisma vertical completamente sumergido en agua de densidad $1000\,\mathrm{kg/m^3}$ tiene dos bases horizontales de área $A=0{,}02\,\mathrm m^2$ y una altura de $h=0{,}3\,\mathrm m$. Se toma $g=10\,\mathrm{N/kg}$.

La base inferior está $0{,}3\,\mathrm m$ más profunda que la superior. Por tanto, la presión $p_2$ sobre la base inferior supera a la presión $p_1$ sobre la cara superior en
$$
p_2-p_1=\rho_f g h=1000\cdot10\cdot0{,}3\,\mathrm{Pa}=3000\,\mathrm{Pa}.
$$
El agua empuja la base inferior hacia arriba con una fuerza $p_2A$ y la base superior hacia abajo con una fuerza $p_1A$. Las fuerzas sobre las caras laterales son horizontales y se compensan porque, a cada profundidad, el agua ejerce la misma presión por todos los lados.
$$
F_A=p_2A-p_1A=(p_2-p_1)A=(3000\,\mathrm{Pa})(0{,}02\,\mathrm m^2)=60\,\mathrm N.
$$
El volumen del prisma es $Ah=0{,}02\,\mathrm m^2\cdot0{,}3\,\mathrm m=0{,}006\,\mathrm m^3$, es decir, $6\,\mathrm L$. En efecto, el peso de seis litros de agua es de sesenta newtons, como establece el principio de Arquímedes.

En la figura, la línea horizontal es la superficie del agua y las dos flechas son las fuerzas $p_1A$ y $p_2A$ sobre las bases.
:::

::grafico{assi=0 uguale=1 linee="-2,2 4,2" poligoni="0,0 2,0 2,1.5 0,1.5" vettori="1,1.9,1,1.5,;1,-1.35,1,0,p₂ A" etichette="2.8,0.75,h;1.25,1.7,p₁ A" xmin=-3 xmax=5 ymin=-2 ymax=3 titolo="Prisma sumergido. La fuerza sobre la cara inferior es mayor. Las flechas representan solo las componentes verticales"}

:::esempio{titolo="Traslación de un prisma sin rotación"}
Trasladar un cuerpo significa desplazarlo sin hacerlo girar. En el caso del prisma de altura $0{,}3\,\mathrm m$, las dos caras horizontales se encuentran, por ejemplo, a profundidades de $0{,}15\,\mathrm m$ y $0{,}45\,\mathrm m$. Respecto a la presión en la superficie libre, los incrementos $\rho_f g h$ son, respectivamente, $1000\cdot10\cdot0{,}15\,\mathrm{Pa}=1500\,\mathrm{Pa}$ y $1000\cdot10\cdot0{,}45\,\mathrm{Pa}=4500\,\mathrm{Pa}$.

Al bajar el prisma $0{,}20\,\mathrm m$, las caras llegan a profundidades de $0{,}35\,\mathrm m$ y $0{,}65\,\mathrm m$. El descenso añade $1000\cdot10\cdot0{,}20\,\mathrm{Pa}=2000\,\mathrm{Pa}$ a ambas lecturas, que pasan a ser $3500\,\mathrm{Pa}$ y $6500\,\mathrm{Pa}$. La diferencia de presión entre las dos caras antes del descenso es $\Delta p_1$ y después del descenso es $\Delta p_2$. La letra griega $\Delta$, delta, indica una diferencia.
$$
\begin{aligned}
\Delta p_1&=4500\,\mathrm{Pa}-1500\,\mathrm{Pa}=3000\,\mathrm{Pa},\\
\Delta p_2&=6500\,\mathrm{Pa}-3500\,\mathrm{Pa}=3000\,\mathrm{Pa}.
\end{aligned}
$$
La presión aumenta con la misma pendiente en todo el líquido, es decir, cada metro adicional de profundidad añade siempre $10000\,\mathrm{Pa}$. Por eso, mientras el objeto permanezca completamente sumergido, las presiones alta y baja aumentan en la misma cantidad y la resultante vertical sobre las dos caras conserva su módulo.

Este razonamiento depende de que la densidad sea uniforme y de que el prisma sea rígido. Un cuerpo es rígido cuando no cambia de forma ni de volumen. En un cuerpo que se comprime, la distancia entre las caras y el volumen sumergido disminuyen al descender y, con ellos, el empuje.

En la gráfica, la recta da la presión relativa, en kilopascales, para cada profundidad. Los puntos A, B, C y D representan las cuatro posiciones de las caras.

::grafico{f="10*x" punti="0.15,1.5,pieno,A;0.45,4.5,pieno,B;0.35,3.5,pieno,C;0.65,6.5,pieno,D" xmin=0 xmax=0.78 ymin=0 ymax=8 nomi="profundidad (m),p_rel (kPa)" titolo="Antes del descenso, las caras están en A y B. Después del descenso, están en C y D. La diferencia de presión es siempre de 3 kPa."}
:::

## Volumen sumergido y problemas inversos

:::osservazione{#inverse titolo="Identificación del volumen que desplaza fluido"}
El volumen exterior $V$ de un cuerpo es el espacio delimitado por su superficie exterior, incluidas las cavidades que pueda tener. Un cuerpo es impermeable cuando el líquido no puede entrar en él.

- Para un cuerpo rígido, impermeable y completamente sumergido, la parte sumergida ocupa el volumen exterior, por lo que $V_i=V$.
- Para un cuerpo parcialmente sumergido se tiene $V_i<V$.
- Una caja hueca, es decir, vacía por dentro, es estanca cuando está cerrada de modo que el agua quede fuera. Para una caja hueca y estanca se considera el volumen exterior sumergido, incluida la cavidad, porque el líquido tampoco puede entrar en ella.
- Si una abertura permite que el agua llene parte de la cavidad, el líquido que entra ya puede ocupar ese volumen.

En un problema inverso se conoce el empuje y se pide el volumen sumergido o la densidad del fluido. A partir de la fórmula $F_A=\rho_f gV_i$, al dividir ambos miembros entre $\rho_f g$, se obtiene
$$
V_i=\frac{F_A}{\rho_f g}.
$$
Con un empuje de $72\,\mathrm N$ en un aceite de densidad $800\,\mathrm{kg/m^3}$ y con $g=10\,\mathrm{N/kg}$, el volumen desplazado es $\dfrac{72}{800\cdot10}\,\mathrm m^3=0{,}009\,\mathrm m^3$. Esto equivale a $9\,\mathrm L$ porque $1\,\mathrm L=10^{-3}\,\mathrm m^3$. Si el cuerpo emerge parcialmente, el dato del empuje por sí solo no permite obtener el volumen total.

Cuando se conocen el empuje y el volumen sumergido, se divide en cambio entre $gV_i$ y se obtiene la densidad del fluido. Con los mismos datos,
$$
\rho_f=\frac{F_A}{gV_i}=\frac{72}{10\cdot0{,}009}\,\mathrm{kg/m^3}=800\,\mathrm{kg/m^3}.
$$

Un recipiente de rebose tiene un orificio de salida en un lateral. Al sumergir un cuerpo, el nivel sube y el líquido que supera el orificio sale y se recoge en un segundo recipiente. El volumen recogido coincide con el volumen desplazado si el líquido ya llega al orificio de salida antes de la inmersión. Si el nivel inicial es más bajo, parte del volumen desplazado sirve para llenar el espacio hasta el orificio. Para obtener el volumen sumergido se suman el volumen necesario para alcanzar el orificio y el volumen de agua recogida.
:::

:::esempio{titolo="Cavidad estanca y cavidad inundada"}
Dos envolturas del mismo tipo tienen un volumen exterior de $5\,\mathrm L$ y una cavidad de $3\,\mathrm L$. Por tanto, la pared, es decir, el material del que está hecha cada envoltura, ocupa $5\,\mathrm L-3\,\mathrm L=2\,\mathrm L$. Se sumergen completamente en agua, con $\rho_f=1\,\mathrm{kg/L}$ y $g=10\,\mathrm{N/kg}$.

La envoltura estanca tiene la cavidad llena de aire y desplaza los $5\,\mathrm L$ completos. La segunda tiene aberturas y, una vez alcanzado el equilibrio, la cavidad está llena de agua en comunicación con el exterior. El empuje sobre la envoltura corresponde entonces a los $2\,\mathrm L$ ocupados por la pared. Cada litro desplazado proporciona $10\,\mathrm N$ de empuje. Los dos empujes son, respectivamente, $50\,\mathrm N$ y $20\,\mathrm N$.

El resultado para la envoltura abierta supone que el agua interior sigue formando parte del líquido circundante. En física se llama sistema al conjunto de cuerpos cuyas fuerzas se suman. Si se aísla un sistema que incluye la envoltura y el agua interior, cambia la superficie sobre la que se calculan las fuerzas de presión y al peso del sistema se añade el del agua interior. El balance sigue siendo coherente siempre que el peso y la superficie de contacto se refieran al mismo sistema.

::grafico{assi=0 uguale=1 linee="-0.5,3 7.5,3;0,0 3,0 3,2 0,2 0,0;5.32,2 4,2 4,0 7,0 7,2 5.68,2;5.32,2 5.32,1.58 4.4,1.58 4.4,0.42 6.6,0.42 6.6,1.58 5.68,1.58 5.68,2" poligoni="0.4,0.42 2.6,0.42 2.6,1.58 0.4,1.58" etichette="1.5,1,aire;5.5,1,agua;5.5,2.35,apertura" xmin=-0.65 xmax=7.63 ymin=-0.55 ymax=3.3 titolo="Las cavidades tienen el mismo volumen. La cavidad abierta comunica con el líquido exterior."}
:::

## Peso aparente

:::teorema{#apparente titolo="La tensión del dinamómetro"}
Un dinamómetro es un instrumento con un muelle que mide una fuerza en newtons. Cuando se cuelga un cuerpo de un dinamómetro mediante un hilo, este tira del cuerpo hacia arriba con una fuerza $T$, llamada tensión, y el dinamómetro indica el valor de $T$.

Se considera un cuerpo suspendido de un dinamómetro situado encima de él, en reposo y sumergido sin otros contactos. Sobre el cuerpo actúan tres fuerzas.

- El peso $P$ está dirigido hacia abajo.
- La tensión $T$ del hilo está dirigida hacia arriba.
- El empuje $F_A$ está dirigido hacia arriba.

El cuerpo está en reposo, por lo que las fuerzas dirigidas hacia arriba y la fuerza dirigida hacia abajo se equilibran y se cumple $T+F_A=P$. La lectura es $T=P-F_A$, siempre que el hilo se mantenga tenso. La lectura en las condiciones descritas se llama **peso aparente**. El peso gravitatorio $P$ no cambia porque la masa del cuerpo y $g$ son los mismos dentro y fuera del líquido.

Si un sólido pesa $90\,\mathrm N$ despreciando el empuje del aire y el dinamómetro indica $60\,\mathrm N$ en agua con el sólido totalmente sumergido, el empuje es $F_A=P-T=90\,\mathrm N-60\,\mathrm N=30\,\mathrm N$. La diferencia $P-T$ también se llama pérdida aparente de peso.

A partir de las dos lecturas se obtiene la densidad del sólido. Se representa por $\rho_c$ la densidad del cuerpo, donde la letra $c$ significa «cuerpo», y por $V$ su volumen. La masa del sólido es $\rho_cV$. El peso del sólido y la pérdida aparente son, respectivamente, $\rho_c Vg$ y $\rho_f Vg$. Al dividir el primero entre la segunda se obtiene
$$
\frac{P}{P-T}=\frac{\rho_c Vg}{\rho_f Vg}=\frac{\rho_c}{\rho_f},
\qquad
\frac{\rho_c}{\rho_f}=\frac{90}{30}=3.
$$
El sólido tiene una densidad igual al triple de la del agua, es decir, $3000\,\mathrm{kg/m^3}$. El mismo volumen $V$ aparece en el peso y en el empuje y se simplifica porque la inmersión es completa y, por tanto, $V_i=V$.
:::

:::osservazione{#reazione-bilancia titolo="La fuerza transmitida al recipiente"}
Un recipiente con agua descansa sobre una balanza. Se sumerge un cuerpo mantenido en reposo por un soporte independiente, sin que toque el recipiente y sin que se derrame agua. El agua empuja el cuerpo hacia arriba con una fuerza $F_A$. El principio de acción y reacción afirma que, si un cuerpo ejerce una fuerza sobre un segundo cuerpo, el segundo ejerce sobre el primero una fuerza de igual módulo y sentido opuesto. Según este principio, el cuerpo ejerce sobre el agua una fuerza de igual módulo dirigida hacia abajo. Por tanto, la balanza registra una fuerza que supera en $F_A$ la lectura obtenida con el cuerpo fuera del líquido.

Cuando la balanza indica una masa, el aumento de la lectura es $\Delta m=\dfrac{F_A}{g}$. Con un empuje de $3\,\mathrm N$ y $g=10\,\mathrm{N/kg}$, la lectura aumenta en $\dfrac{3}{10}\,\mathrm{kg}=0{,}3\,\mathrm{kg}$. El peso del recipiente y del agua sigue siendo el mismo. La parte del peso del cuerpo que el empuje no equilibra, es decir, $P-F_A$, sigue a cargo del soporte exterior.
:::

:::esempio{titolo="Lectura de un dinamómetro hasta que el hilo se afloja"}
Un cuerpo pesa $45\,\mathrm N$ y tiene un volumen exterior de $5\,\mathrm L$. Se sumerge gradualmente en agua, con $\rho_f=1\,\mathrm{kg/L}$ y $g=10\,\mathrm{N/kg}$. Cada litro sumergido desplaza $1\,\mathrm{kg}$ de agua y añade $10\,\mathrm N$ de empuje. Por tanto, la lectura del dinamómetro $T=P-F_A$ disminuye en $10\,\mathrm N$ por cada litro adicional que entra en el agua.

La lectura llega a cero cuando el empuje alcanza los $45\,\mathrm N$, es decir, cuando $V_i=4{,}5\,\mathrm L$. En la gráfica, el punto A corresponde al cuerpo totalmente fuera del agua y el punto B al cuerpo con $4{,}5\,\mathrm L$ sumergidos.

Si se aplicara la misma fórmula a $5\,\mathrm L$, se obtendrían $45\,\mathrm N-50\,\mathrm N=-5\,\mathrm N$. El signo negativo indica que, con el cuerpo totalmente sumergido, se necesitaría una fuerza de $5\,\mathrm N$ hacia abajo para mantener el equilibrio. Un dinamómetro suspendido por encima del cuerpo solo tira hacia arriba, por lo que el hilo se afloja. A partir de ese punto, para imponer una inmersión mayor se necesita otro tipo de sujeción, por ejemplo, un hilo fijado al fondo.

::grafico{linee="0,45 4.5,0" punti="0,45,pieno,A;4.5,0,pieno,B" xmin=0 xmax=6 ymin=0 ymax=52 nomi="Vᵢ (L),tensión (N)" titolo="El tramo termina en 4,5 L, donde el hilo se afloja. Con una inmersión mayor no puede mantener el equilibrio."}
:::

:::osservazione{titolo="Cuándo influye también el empuje del aire"}
La pesada en el aire de un cuerpo en reposo de volumen $V$ da $T_\mathrm{aire}=P-\rho_\mathrm{aire} Vg$. En cambio, en el agua, con inmersión completa y sin contactos, se tiene $T_\mathrm{agua}=P-\rho_\mathrm{agua}Vg$. Al restar la segunda lectura de la primera, el peso $P$ se elimina. Por tanto, la diferencia entre las lecturas es
$$
T_\mathrm{aire}-T_\mathrm{agua}=(\rho_\mathrm{agua}-\rho_\mathrm{aire})Vg.
$$
Para un cuerpo de $0{,}005\,\mathrm m^3$, con $g=10\,\mathrm{N/kg}$ y densidades del agua y del aire iguales a $1000$ y $1{,}2\,\mathrm{kg/m^3}$, la diferencia vale
$$
(1000-1{,}2)\cdot0{,}005\cdot10\,\mathrm N=49{,}94\,\mathrm N.
$$
El empuje del agua por sí solo vale $1000\cdot0{,}005\cdot10\,\mathrm N=50\,\mathrm N$. La diferencia de $0{,}06\,\mathrm N$ entre los dos valores es el empuje del aire, $1{,}2\cdot0{,}005\cdot10\,\mathrm N$.

La resolución de un instrumento es la menor diferencia que puede distinguir. Un instrumento con una resolución de $1\,\mathrm N$ no distingue la diferencia de $0{,}06\,\mathrm N$. En cambio, en una medición que distingue las centésimas de newton, atribuir toda la diferencia al empuje del agua introduce una desviación apreciable.
:::

## Flotación libre

:::teorema{#galleggiamento titolo="Empuje igual al peso"}
Un cuerpo flota libremente cuando está en reposo en el líquido sin hilos ni apoyos. Un cuerpo que flota en reposo bajo la acción exclusiva del peso, hacia abajo, y del empuje, hacia arriba, cumple
$$
F_A=P.
$$
El empuje aumenta con el volumen sumergido y alcanza su valor máximo $\rho_f gV$ cuando todo el volumen $V$ del cuerpo está sumergido. La comparación entre el peso y este empuje máximo permite distinguir tres casos.

- Si el peso es menor que el empuje correspondiente a la inmersión completa, el cuerpo flota con una parte emergida. El volumen sumergido es aquel para el que el empuje es igual al peso.
- Si el peso supera el empuje máximo, ningún volumen sumergido equilibra el cuerpo porque $V_i$ vale como máximo $V$. El cuerpo se hunde.
- Si las dos fuerzas se igualan justo al completarse la inmersión, el cuerpo permanece en suspensión, en reposo y completamente sumergido, en el fluido ideal uniforme, es decir, en un fluido que tiene la misma densidad a cualquier profundidad.

Una barca que pesa $5000\,\mathrm N$ recibe un empuje de $5000\,\mathrm N$ cuando flota. En agua dulce de densidad $1000\,\mathrm{kg/m^3}$, el volumen sumergido es $\dfrac{5000}{1000\cdot10}\,\mathrm m^3=0{,}5\,\mathrm m^3$. En agua más densa, la misma fuerza se produce con un volumen desplazado menor. En el agua de mar, cuya densidad es de aproximadamente $1025\,\mathrm{kg/m^3}$, el volumen sumergido es $\dfrac{5000}{1025\cdot10}\,\mathrm m^3\approx0{,}49\,\mathrm m^3$. En esta comparación se mantiene fijo el peso y se ajusta el volumen sumergido.
:::

:::esempio{titolo="Tres bloques del mismo volumen"}
Se sueltan desde el reposo tres bloques rígidos de volumen $3\,\mathrm L$, completamente sumergidos en agua, lejos del fondo y sin cuerdas. El efecto del aire sobre la superficie es despreciable. Cada bloque desplaza $3\,\mathrm L$ de agua, es decir, $3\,\mathrm{kg}$. Con $g=10\,\mathrm{N/kg}$, el empuje inicial es $30\,\mathrm N$ para todos. Las diferencias se manifiestan al comparar sus pesos $P=mg$ con esos $30\,\mathrm N$.

| Masa | Peso | Resultado en el modelo ideal |
| --- | --- | --- |
| $2{,}1\,\mathrm{kg}$ | $21\,\mathrm N$ | Sube y flota en la superficie. |
| $3{,}0\,\mathrm{kg}$ | $30\,\mathrm N$ | Permanece sumergido en equilibrio. |
| $3{,}6\,\mathrm{kg}$ | $36\,\mathrm N$ | Desciende. |

Para el primer bloque, el empuje es inicialmente mayor que el peso, por lo que el bloque sube. Al llegar a la superficie empieza a emerger y desplaza menos agua, por lo que el empuje disminuye. El empuje vale exactamente $21\,\mathrm N$ cuando el volumen sumergido se reduce a $2{,}1\,\mathrm L$ y, en esa posición, el bloque flota con $0{,}9\,\mathrm L$ fuera del agua.

El segundo bloque tiene un peso igual al empuje y no necesita ningún contacto para permanecer sumergido.

En el tercer caso ya se ha alcanzado el empuje máximo y todavía faltan $36\,\mathrm N-30\,\mathrm N=6\,\mathrm N$ hacia arriba para equilibrar el peso. El bloque desciende hasta el fondo.

En la gráfica, el tramo inclinado representa el empuje hasta alcanzar $3\,\mathrm L$ sumergidos. Los puntos A y B son los equilibrios del primer y del segundo bloque.

::grafico{linee="0,0 3,30;0,21 3,21;0,30 3,30;0,36 3,36" punti="2.1,21,pieno,A;3,30,pieno,B" etichette="0.7,38,P = 36 N" xmin=0 xmax=3.3 ymin=0 ymax=41 nomi="volumen sumergido (L),fuerza (N)" titolo="Las rectas horizontales son los tres pesos. Las únicas intersecciones con el tramo creciente son A y B."}
:::

:::osservazione{titolo="Pequeños desplazamientos verticales respecto a la altura de equilibrio"}
La sección horizontal de un cuerpo es la figura que se obtiene al cortarlo con un plano horizontal. Un flotador de paredes verticales tiene la misma sección, de área $A$, a cualquier altura.

Con el nivel del líquido fijo, se baja el flotador una distancia $\Delta h$. El flotador sigue parcialmente sumergido. El volumen sumergido aumenta en $A\,\Delta h$. El peso permanece constante, mientras que el empuje aumenta en $\rho_f g A\Delta h$. Al soltarlo, la resultante inicial está dirigida hacia arriba porque antes del desplazamiento las dos fuerzas se compensaban y ahora el empuje es mayor que el peso. Si se eleva el flotador, el empuje disminuye y la resultante apunta hacia abajo.

Para $A=0{,}04\,\mathrm m^2$ y un descenso de $2\,\mathrm{cm}=0{,}02\,\mathrm m$ en agua, se desplazan $0{,}04\,\mathrm m^2\cdot0{,}02\,\mathrm m=0{,}0008\,\mathrm m^3$ más. Con esos datos, la resultante al soltarlo vale $1000\cdot10\cdot0{,}0008\,\mathrm N=8\,\mathrm N$ hacia arriba para $g=10\,\mathrm{N/kg}$.

Un equilibrio es **estable** cuando, tras un pequeño desplazamiento, las fuerzas hacen que el cuerpo vuelva hacia la posición de partida. En este modelo el equilibrio es estable frente a pequeñas variaciones verticales. En cambio, para estudiar la estabilidad frente a rotaciones hay que examinar también dónde actúan el peso y el empuje.
:::

## Fracción sumergida

::::teorema{#frazione titolo="Cociente entre densidades"}
La **fracción sumergida** es el cociente $\dfrac{V_i}{V}$ entre el volumen sumergido y el volumen total del cuerpo. Una fracción sumergida de $0{,}9$ significa que el $90\%$ del volumen está bajo el agua y que emerge el $10\%$.

Para un cuerpo que flota libremente en un líquido uniforme, la fracción sumergida es
$$
\frac{V_i}{V}=\frac{\rho_c}{\rho_f},
$$
donde $\rho_c=\dfrac{m}{V}$ es la densidad media del cuerpo, calculada a partir del volumen exterior que desplazaría al líquido en caso de inmersión completa.

Un cuerpo es homogéneo cuando está hecho de un solo material sin cavidades y, en ese caso, la densidad media es la densidad del material. En un cuerpo hueco, el volumen exterior incluye la cavidad, por lo que la densidad media es menor que la del material. Una caja estanca de masa $2\,\mathrm{kg}$ y volumen exterior $5\,\mathrm L$ tiene una densidad media de $\dfrac{2\,\mathrm{kg}}{5\,\mathrm L}=0{,}4\,\mathrm{kg/L}$, sea cual sea el material de las paredes.

El cociente $\dfrac{\rho_c}{\rho_f}$ se llama densidad relativa del cuerpo respecto al líquido. Las dos densidades se expresan en la misma unidad, por lo que la densidad relativa es un número sin unidad de medida.

:::dimostrazione
En el equilibrio se iguala el empuje $\rho_f gV_i$ al peso $mg=\rho_c Vg$, donde se ha utilizado $m=\rho_cV$.
$$
\rho_f gV_i=\rho_c Vg
$$
Se divide entre el producto positivo $\rho_f gV$. A la izquierda se simplifican $\rho_f$ y $g$, y a la derecha se simplifican $V$ y $g$.
$$
\frac{V_i}{V}=\frac{\rho_c}{\rho_f}
$$
La fracción emergida es lo que le falta a la fracción sumergida para llegar a la unidad, es decir, $1-\dfrac{V_i}{V}$.
:::
::::

:::esempio{titolo="Volumen sumergido y volumen emergido"}
En agua de densidad $1000\,\mathrm{kg/m^3}$, un bloque de densidad $600\,\mathrm{kg/m^3}$ tiene una fracción sumergida de $\dfrac{600}{1000}=0{,}6$, por lo que se sumergen seis décimas partes de su volumen, es decir, el $60\%$. Si tiene un volumen total de $20\,\mathrm L$, quedan sumergidos $0{,}6\cdot20\,\mathrm L=12\,\mathrm L$ y emergen $20\,\mathrm L-12\,\mathrm L=8\,\mathrm L$.

Para un prisma vertical de sección constante, la misma fracción se aplica a las alturas porque el volumen sumergido es el área de la sección por la altura sumergida y el volumen total es la misma área por la altura total. Con secciones variables se utilizan directamente los volúmenes.

En la gráfica se representa la fracción sumergida en función de la densidad relativa. El punto A corresponde al bloque de este ejemplo. El punto B corresponde a un cuerpo con la misma densidad que el líquido y que está totalmente sumergido.
:::

::grafico{f="x" nomi="ρc / ρf,Vᵢ / V" punti="0.6,0.6,pieno,A;1,1,pieno,B" xmin=0 xmax=1 ymin=0 ymax=1.1 titolo="La fracción sumergida aumenta con la densidad relativa. B es el límite de la inmersión completa"}

:::esempio{titolo="Sección variable y fracción sumergida"}
Un flotador vertical está formado por dos tramos superpuestos. Los $10\,\mathrm{cm}$ inferiores tienen un área horizontal de $100\,\mathrm{cm^2}$ y los $10\,\mathrm{cm}$ superiores tienen un área de $200\,\mathrm{cm^2}$. El volumen de cada tramo es el área por la altura, es decir, $100\,\mathrm{cm^2}\cdot10\,\mathrm{cm}=1000\,\mathrm{cm^3}$ para el primero y $2000\,\mathrm{cm^3}$ para el segundo. Por tanto, los dos volúmenes son $1\,\mathrm L$ y $2\,\mathrm L$ y el volumen total es $3\,\mathrm L$. Si el flotador tiene una masa de $2\,\mathrm{kg}$, para mantenerse a flote en el agua desplaza $2\,\mathrm{kg}$ de agua, es decir, $2\,\mathrm L$.

Para alcanzar ese volumen se sumerge todo el tramo inferior y se obtiene el primer litro. Queda por sumergir un litro del tramo superior. Cada centímetro de ese tramo equivale a $200\,\mathrm{cm^2}\cdot1\,\mathrm{cm}=200\,\mathrm{cm^3}=0{,}2\,\mathrm L$, por lo que se necesitan otros $\dfrac{1}{0{,}2}\,\mathrm{cm}=5\,\mathrm{cm}$.

La altura sumergida es de $10\,\mathrm{cm}+5\,\mathrm{cm}=15\,\mathrm{cm}$ sobre $20\,\mathrm{cm}$, es decir, tres cuartas partes. En cambio, el volumen sumergido es de $2\,\mathrm L$ sobre $3\,\mathrm L$, es decir, dos tercios del total.

En la gráfica, el punto A corresponde a la posición de flotación y el cambio de sección corresponde al punto en que la pendiente se duplica y pasa de $0{,}1\,\mathrm L$ a $0{,}2\,\mathrm L$ por centímetro.

::grafico{linee="0,0 10,1 20,3" punti="10,1,pieno;15,2,pieno,A;20,3,pieno" xmin=0 xmax=22 ymin=0 ymax=3.6 nomi="altura sumergida (cm),volumen sumergido (L)" titolo="Cada centímetro sumergido equivale a 0,1 L en el tramo inferior y a 0,2 L en el superior."}
:::

## Cargas sobre los flotadores

:::teorema{#carichi titolo="Masa total y volumen disponible"}
Un flotador que lleva encima una carga flota como un solo cuerpo cuyo peso es la suma de los dos pesos. Se considera un flotador rígido de masa $m_0$ con una carga de masa $m_c$ que se mantiene fuera del agua. El empuje $\rho_f gV_i$ es igual al peso total $(m_0+m_c)g$. Al dividir ambos miembros entre $g$, la condición de equilibrio da
$$
\rho_f V_i=m_0+m_c.
$$
En el agua, con $\rho_f=1\,\mathrm{kg/L}$, el número de litros desplazados es igual al número total de kilogramos.

El volumen adicional necesario para un aumento de masa $\Delta m$ es $\Delta V_i=\dfrac{\Delta m}{\rho_f}$. En el agua, $3\,\mathrm{kg}$ más de carga hacen que se sumerjan otros $3\,\mathrm L$.

La **capacidad de carga** es la masa máxima de la carga. Si el volumen máximo que se puede desplazar es $V_{\max}$, la capacidad de carga límite vale $\rho_f V_{\max}-m_0$.

Con $V_{\max}=80\,\mathrm L$ en agua de densidad $1\,\mathrm{kg/L}$ y una masa del flotador de $24\,\mathrm{kg}$, la capacidad de carga límite es $1\cdot80\,\mathrm{kg}-24\,\mathrm{kg}=56\,\mathrm{kg}$. El volumen que queda fuera del agua se llama reserva de flotabilidad. Si se exige que queden fuera $10\,\mathrm L$ de volumen, el volumen sumergido máximo pasa a ser $80\,\mathrm L-10\,\mathrm L=70\,\mathrm L$ y la capacidad de carga baja a $70\,\mathrm{kg}-24\,\mathrm{kg}=46\,\mathrm{kg}$.
:::

:::esempio{titolo="Peso de la carga y empuje que recibe"}
Una plataforma impermeable de volumen exterior $24\,\mathrm L$ tiene una masa de $12\,\mathrm{kg}$ y lleva una carga de $8\,\mathrm{kg}$. La masa total es $12\,\mathrm{kg}+8\,\mathrm{kg}=20\,\mathrm{kg}$. En el agua, donde cada litro desplazado sostiene un kilogramo, el sistema desplaza $20\,\mathrm L$ en total.

Si la carga se mantiene seca, los $20\,\mathrm L$ corresponden íntegramente a la plataforma y emergen $24\,\mathrm L-20\,\mathrm L=4\,\mathrm L$. Para respetar una reserva de flotabilidad de $5\,\mathrm L$, la plataforma sumerge como máximo $24\,\mathrm L-5\,\mathrm L=19\,\mathrm L$ y sostiene $19\,\mathrm{kg}$ en total. Por tanto, la carga se reduce a $19\,\mathrm{kg}-12\,\mathrm{kg}=7\,\mathrm{kg}$.

En la primera gráfica, la recta da la reserva de flotabilidad para cada carga seca. Su valor en litros es $12$ menos el número de kilogramos de la carga. El punto A corresponde a la carga de $7\,\mathrm{kg}$ y el punto B a la de $8\,\mathrm{kg}$.

En cambio, si la carga original de $8\,\mathrm{kg}$ se cuelga debajo de la plataforma y, totalmente sumergida, desplaza $1\,\mathrm L$ de agua, el sistema sigue teniendo la misma masa total y sigue desplazando $20\,\mathrm L$. La carga aporta un litro. La plataforma desplaza entonces $20\,\mathrm L-1\,\mathrm L=19\,\mathrm L$ y deja emerger $24\,\mathrm L-19\,\mathrm L=5\,\mathrm L$.

El peso de la carga es el mismo en ambos casos. Lo que cambia es la parte del empuje total que recibe directamente la carga. En la segunda figura, la carga está sobre la plataforma a la izquierda y cuelga debajo de ella a la derecha.

::grafico{linee="0,12 12,0" punti="7,5,pieno,A;8,4,pieno,B" xmin=0 xmax=15.5 ymin=0 ymax=13.5 nomi="carga seca (kg),reserva emergida (L)" titolo="Con la carga seca, A cumple la reserva de 5 L. Con la carga de B queda un litro menos."}

::grafico{assi=0 linee="-0.4,0 7,0;5.4,-1.3 5.4,-2" poligoni="0,-1.4 2.25,-1.4 2.25,0.5 0,0.5;1,0.5 1.8,0.5 1.8,1.1 1,1.1;4.3,-1.3 6.55,-1.3 6.55,0.6 4.3,0.6;5,-2.48 5.8,-2.48 5.8,-2 5,-2" etichette="1.13,0.25,4 L;5.42,0.3,5 L" xmin=-0.65 xmax=7.2 ymin=-2.85 ymax=1.45 titolo="A la izquierda, todo el volumen desplazado corresponde a la plataforma. A la derecha, la carga aporta 1 L."}
:::

## Cuerpos sujetos a restricciones

:::osservazione{#vincoli titolo="La cuerda puede tirar hacia arriba o hacia abajo"}
Una restricción al movimiento de un cuerpo puede deberse a un elemento que impide que se mueva libremente, como una cuerda, un hilo o el fondo del recipiente. Una cuerda tensa tira del cuerpo hacia el punto al que está anclada.

- Para un cuerpo que tendería a hundirse, es decir, con $P>F_A$, una cuerda anclada por encima añade una tensión hacia arriba. Las fuerzas dirigidas hacia arriba equilibran el peso, por lo que $T+F_A=P$ y $T=P-F_A$.
- Si el cuerpo tiende a subir cuando está totalmente sumergido, es decir, si $F_A>P$, una cuerda anclada por debajo, por ejemplo al fondo, añade una tensión hacia abajo. El empuje equilibra las dos fuerzas dirigidas hacia abajo, por lo que $F_A=P+T$ y $T=F_A-P$.

Se escribe el balance teniendo en cuenta el sentido real de la fuerza de sujeción. Con $F_A=28\,\mathrm N$ y $P=19\,\mathrm N$ el empuje supera al peso, por lo que se necesita una tensión hacia abajo de $28\,\mathrm N-19\,\mathrm N=9\,\mathrm N$. Una cuerda situada por encima no podría aplicar esa fuerza porque solo tira hacia arriba.
:::

:::esempio{titolo="Análisis de la resultante antes de elegir la sujeción"}
Un bloque totalmente sumergido recibe un empuje de $32\,\mathrm N$ y pesa $22\,\mathrm N$. Se toma como positivo el sentido hacia arriba, es decir, se escriben con signo positivo las fuerzas dirigidas hacia arriba y con signo negativo las dirigidas hacia abajo. Antes de sujetar el bloque, las dos contribuciones intervienen en la resultante con signos opuestos y dan
$$
+32\,\mathrm N-22\,\mathrm N=+10\,\mathrm N.
$$
La resultante es positiva, por lo que el bloque libre subiría. La sujeción debe ejercer una fuerza de $-10\,\mathrm N$, es decir, $10\,\mathrm N$ hacia abajo, para que la suma vuelva a ser cero.

Un hilo fijado al fondo proporciona exactamente el sentido requerido, con una tensión $T=10\,\mathrm N$. En la figura, este hilo sujeta al bloque.

Si el bloque estuviera sujeto por un sistema de dos hilos, uno por encima y otro por debajo, las ecuaciones solo indicarían que el inferior debe tirar con $10\,\mathrm N$ más. Para obtener cada tensión se necesitaría otro dato, por ejemplo, la lectura de un dinamómetro en uno de los hilos.

::grafico{assi=0 uguale=1 linee="-2,-2.8 4,-2.8;2,-2.8 2,0" poligoni="-0.7,-0.45 2.4,-0.45 2.4,0.45 -0.7,0.45" vettori="0,0,0,3.2,F_A;0.8,0,0.8,-2.2,P;2,0,2,-1,T" xmin=-2.2 xmax=4.3 ymin=-3 ymax=3.7 titolo="El empuje vale 32 N hacia arriba. El peso y la tensión inferior valen 22 N y 10 N hacia abajo."}
:::

## Comparaciones entre situaciones

:::osservazione{#confronti titolo="Factores que cambian"}
El empuje $F_A=\rho_f gV_i$ depende únicamente de la densidad del fluido, de $g$ y del volumen sumergido.

Para un cuerpo rígido completamente sumergido en un líquido uniforme, lejos de las paredes y del fondo, dos profundidades distintas dan el mismo $V_i$ y, por tanto, el mismo empuje. Un cuerpo de $5\,\mathrm L$ completamente sumergido en agua recibe $50\,\mathrm N$ tanto a $1\,\mathrm m$ como a $3\,\mathrm m$ de profundidad. La presión absoluta, es decir, la presión total que incluye la del aire, es mayor a $3\,\mathrm m$. Las presiones absolutas cambian sin que cambie su diferencia entre las partes altas y bajas del cuerpo. Si la densidad del fluido o el volumen sumergido cambian con la profundidad, como ocurre con un cuerpo que se comprime, también cambia el empuje.

Para un mismo volumen sumergido en el mismo fluido, dos cuerpos de distinta masa reciben el mismo empuje. Lo mismo ocurre con dos cuerpos de distinta forma. Dos cuerpos de $8\,\mathrm L$ completamente sumergidos en agua reciben ambos $80\,\mathrm N$, sean cuales sean su masa y su forma.

A igual peso en flotación libre, dos fluidos de distinta densidad dan el mismo empuje con volúmenes sumergidos diferentes.

Antes de comparar los empujes se determina qué magnitud se mantiene fija en el experimento. En las dos primeras comparaciones se mantiene fijo el volumen sumergido y en la tercera se mantiene fijo el peso.
:::

:::esempio{titolo="Paso entre dos líquidos en reposo"}
Un cuerpo impermeable está totalmente sumergido, en parte en aceite de densidad $0{,}8\,\mathrm{kg/L}$ y en parte en agua de densidad $1\,\mathrm{kg/L}$, a ambos lados de la superficie de separación. Su volumen exterior es $5\,\mathrm L$. Si desplaza $2\,\mathrm L$ de agua, desplaza $5\,\mathrm L-2\,\mathrm L=3\,\mathrm L$ de aceite.

La tensión superficial es una fuerza que actúa a lo largo de la superficie de separación entre dos fluidos y que aquí es mucho menor que el empuje. Si se desprecia la tensión superficial, el peso del líquido desplazado es la suma de los pesos de las dos porciones. Con $g=10\,\mathrm{N/kg}$ se cumple
$$
F_A=(2\cdot1+3\cdot0{,}8)\cdot10\,\mathrm N=44\,\mathrm N.
$$
Un litro que pasa del aceite al agua desplaza $10\,\mathrm N$ de agua en lugar de $8\,\mathrm N$ de aceite, por lo que aumenta el empuje en $2\,\mathrm N$. Por tanto, el empuje total varía al desplazar verticalmente el cuerpo a través de la superficie de separación, incluso con un volumen sumergido total constante. En la gráfica, el empuje va de $40\,\mathrm N$, con todo el cuerpo en aceite, a $50\,\mathrm N$, con todo el cuerpo en agua, y el punto A es la posición del ejemplo.

Si se utiliza una sola densidad, debe ser la media ponderada según los volúmenes ocupados en los dos líquidos.
$$
\rho_\mathrm{media}=\frac{2\cdot1+3\cdot0{,}8}{5}\,\mathrm{kg/L}=0{,}88\,\mathrm{kg/L}.
$$

::grafico{linee="0,40 5,50" punti="0,40,pieno;2,44,pieno,A;5,50,pieno" xmin=0 xmax=5.5 ymin=36 ymax=53 nomi="volumen en agua (L),empuje (N)" titolo="El cuerpo siempre desplaza 5 L. Sustituir un litro de aceite por un litro de agua aumenta el empuje."}
:::
