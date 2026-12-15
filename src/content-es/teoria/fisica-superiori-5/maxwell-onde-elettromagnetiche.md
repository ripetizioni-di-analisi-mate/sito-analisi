---
titolo: "Ecuaciones de Maxwell y ondas electromagnéticas"
sommario: "Cómo un campo magnético variable genera un campo eléctrico y un campo eléctrico variable genera un campo magnético. Se presentan las cuatro ecuaciones de Maxwell y se estudian la estructura de las ondas electromagnéticas, su intensidad, la energía y la cantidad de movimiento que transportan, la polarización y el espectro electromagnético."
---

## Campo eléctrico inducido

:::richiamo{titolo="Flujo y circulación"}
Se divide una superficie en pequeñas porciones de área $\Delta S$ y se asocia a cada una el vector $\Delta\vec{S}$, perpendicular a la porción y de módulo $\Delta S$. El **flujo** de un campo $\vec{B}$ a través de la superficie es la suma $\Phi(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{S}$. Se divide a continuación una curva cerrada orientada en pequeños tramos $\Delta\vec{\ell}$, orientados en el sentido de recorrido. La **circulación** de $\vec{B}$ a lo largo de la curva es la suma $\Gamma(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{\ell}$. Las mismas definiciones se aplican al campo eléctrico $\vec{E}$. Dos casos aparecen con frecuencia.

- Si el campo es uniforme y perpendicular a una superficie plana de área $S$, el flujo es $B S$.
- Si el campo es tangente a una circunferencia de radio $r$ y tiene el mismo módulo en todos sus puntos, la circulación es $2\pi r\,B$.
:::

:::richiamo{titolo="Ley de Faraday-Neumann-Lenz"}
Si el flujo del campo magnético a través de un circuito varía con el tiempo, se genera en el circuito una fuerza electromotriz inducida $\mathcal{E} = -\dfrac{d\Phi(\vec{B})}{dt}$. La corriente inducida circula en el sentido en que el campo magnético que produce se opone a la variación del flujo. Consulta el tema de inducción electromagnética.
:::

:::definizione{#campo-elettrico-indotto titolo="Campo eléctrico inducido"}
En una espira en reposo situada en un campo magnético que varía con el tiempo, los electrones del hilo se ponen en movimiento. La componente magnética de la fuerza de Lorentz $q\,\vec{v} \times \vec{B}$ es nula sobre las cargas que inicialmente están en reposo, de modo que la fuerza que las pone en movimiento es una fuerza eléctrica. El campo eléctrico que produce esta fuerza se llama **campo eléctrico inducido**. Existe en toda la región del espacio en la que varía el flujo magnético, incluso donde no hay conductores. La espira solo sirve para detectarlo mediante una corriente.

El trabajo que realiza el campo inducido sobre una carga unidad a lo largo de una vuelta completa a la espira es la fuerza electromotriz inducida, por lo que $\mathcal{E} = \Gamma(\vec{E})$ a lo largo del hilo.
:::

:::teorema{#circuitazione-campo-elettrico titolo="Ley de Faraday-Neumann para el campo eléctrico"}
Para cualquier curva cerrada orientada $\gamma$ que esté en reposo se cumple
$$
\Gamma(\vec{E}) = -\frac{d\Phi(\vec{B})}{dt} ,
$$
donde $\Phi(\vec{B})$ es el flujo magnético a través de una superficie cuyo contorno es $\gamma$. El sentido de $\Delta\vec{S}$ se determina con la regla de la mano derecha a partir del sentido de recorrido de $\gamma$. Se trata de una ley experimental que Maxwell extendió de la espira conductora a cualquier curva cerrada.

La ley permite calcular el campo eléctrico inducido cuando hay simetría. Si un campo magnético uniforme, perpendicular a un círculo de radio $r = 10\,\mathrm{cm}$, aumenta a razón de $0{,}20\,\mathrm{T/s}$, el módulo de la circulación del campo inducido a lo largo de la circunferencia es
$$
|\Gamma(\vec{E})| = \pi r^2 \cdot 0{,}20\,\mathrm{T/s} = \pi \cdot (0{,}10\,\mathrm{m})^2 \cdot 0{,}20\,\mathrm{T/s} \approx 6{,}3 \cdot 10^{-3}\,\mathrm{V} .
$$
:::

:::attenzione{#campo-indotto-non-conservativo}
La circulación del campo electrostático producido por cargas en reposo es nula a lo largo de cualquier curva cerrada. Por eso el campo es conservativo y admite un potencial eléctrico. El campo eléctrico inducido tiene una circulación distinta de cero, por lo que *no* es conservativo y no puede describirse mediante un potencial electrostático. Con $r = 10\,\mathrm{cm}$ y $0{,}20\,\mathrm{T/s}$, el campo inducido realiza un trabajo $e\,|\Gamma(\vec{E})| = 1{,}60 \cdot 10^{-19}\,\mathrm{C} \cdot 6{,}3 \cdot 10^{-3}\,\mathrm{V} \approx 1{,}0 \cdot 10^{-21}\,\mathrm{J}$ sobre un electrón que recorre una vez la circunferencia. En cada vuelta sucesiva vuelve a realizar el mismo trabajo, aunque el electrón regrese al punto de partida.
:::

:::esempio{#campo-indotto-solenoide titolo="Campo eléctrico inducido por un solenoide"}
Un solenoide rectilíneo muy largo tiene radio $a$. En su interior, el campo magnético es uniforme, paralelo al eje, y varía a razón de $\dfrac{dB}{dt}$. En el exterior es nulo. Por la simetría del solenoide, las líneas del campo inducido son circunferencias coaxiales. En cada una de ellas $\vec{E}$ es tangente y tiene módulo constante. Apliquemos la ley de Faraday-Neumann a una circunferencia de radio $r$.

- Si $r \leq a$, el flujo es $\pi r^2 B$, por lo que $2\pi r\,E = \pi r^2 \left| \dfrac{dB}{dt} \right|$ y $E = \dfrac{r}{2} \left| \dfrac{dB}{dt} \right|$.
- Si $r \geq a$, el flujo es $\pi a^2 B$, porque fuera del solenoide $B = 0$. Por tanto, $E = \dfrac{a^2}{2r} \left| \dfrac{dB}{dt} \right|$.

Con $a = 3{,}0\,\mathrm{cm}$ y $\left| \dfrac{dB}{dt} \right| = 0{,}40\,\mathrm{T/s}$, a una distancia $r = 2{,}0\,\mathrm{cm}$ del eje el campo vale $E = 0{,}010\,\mathrm{m} \cdot 0{,}40\,\mathrm{T/s} = 4{,}0 \cdot 10^{-3}\,\mathrm{V/m}$, y a una distancia $r = 6{,}0\,\mathrm{cm}$ vale $E = \dfrac{(0{,}030\,\mathrm{m})^2}{0{,}12\,\mathrm{m}} \cdot 0{,}40\,\mathrm{T/s} = 3{,}0 \cdot 10^{-3}\,\mathrm{V/m}$. El campo inducido es distinto de cero incluso fuera del solenoide, donde el campo magnético es nulo. Si $\vec{B}$ sale del plano de la página y aumenta, según la ley de Lenz las líneas de $\vec{E}$ se recorren en sentido horario.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="1.500,0.000 1.449,0.388 1.299,0.750 1.061,1.061 0.750,1.299 0.388,1.449 0.000,1.500 -0.388,1.449 -0.750,1.299 -1.061,1.061 -1.299,0.750 -1.449,0.388 -1.500,0.000 -1.449,-0.388 -1.299,-0.750 -1.061,-1.061 -0.750,-1.299 -0.388,-1.449 0.000,-1.500 0.388,-1.449 0.750,-1.299 1.061,-1.061 1.299,-0.750 1.449,-0.388" curve="cos(t),sin(t),0,6.29;2.5*cos(t),2.5*sin(t),0,6.29" vettori="-0.45,1,0.45,1,E;0.45,-1,-0.45,-1;-0.6,2.5,0.6,2.5,E;0.6,-2.5,-0.6,-2.5;2.5,0.6,2.5,-0.6;-2.5,-0.6,-2.5,0.6" segmenti="0,0,1.061,-1.061" etichette="-0.1,-0.05,⊙;-0.55,0.45,⊙;0.45,0.45,⊙;-0.55,-0.5,⊙;0.45,-0.5,⊙;0.75,-0.45,a" xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 legenda=0 titolo="Sección del solenoide vista desde arriba. El campo $\vec{B}$ sale del plano de la página y aumenta. Las líneas del campo eléctrico inducido son circunferencias coaxiales que se recorren en sentido horario tanto dentro como fuera del solenoide"}

:::

## Corriente de desplazamiento

:::richiamo{titolo="Ley de Ampère"}
Para corrientes constantes, a lo largo de cualquier curva cerrada orientada $\gamma$ se cumple $\Gamma(\vec{B}) = \mu_0\, i_{\text{conc}}$, donde $i_{\text{conc}}$ es la corriente enlazada por $\gamma$, es decir, la corriente que atraviesa cualquier superficie cuyo contorno sea $\gamma$. Consulta el tema dedicado a las fuentes del campo magnético.
:::

:::osservazione{#problema-condensatore titolo="La ley de Ampère y la carga de un condensador"}
Un condensador plano se carga a través de un hilo por el que circula una corriente $i$. Elegimos una circunferencia $\gamma$ alrededor del hilo y dos superficies cuyo contorno es $\gamma$. El hilo atraviesa la superficie plana $S_1$, de modo que la corriente enlazada es $i$. La superficie $S_2$, en forma de bolsa, pasa entre las placas, donde no hay cargas en movimiento, por lo que la corriente que la atraviesa es nula. Con estas dos superficies, la ley de Ampère daría dos valores distintos para la misma circulación $\Gamma(\vec{B})$. Por tanto, la ley en la forma que acabamos de recordar no es aplicable a corrientes variables.

Sin embargo, entre las placas hay un campo eléctrico que aumenta a medida que se carga el condensador, y su flujo a través de $S_2$ también aumenta. Maxwell completó la ley de Ampère con un término que contiene la tasa de variación de este flujo.

::grafico{assi=0 uguale=1 linee="0,0 5,0;6,0 10,0;5,-1.4 5,1.4;6,-1.4 6,1.4" curve="2.5+0.25*cos(t),sin(t),0,6.29" segmenti="2.5,1,3.2,1.7;3.2,1.7,4.2,1.95;4.2,1.95,5.5,1.95;5.5,1.95,5.5,-1.95;5.5,-1.95,4.2,-1.95;4.2,-1.95,3.2,-1.7;3.2,-1.7,2.5,-1" vettori="0.4,0,1.5,0,i;7.6,0,8.7,0,i" etichette="2.0,1.2,γ;1.8,-0.55,S₁;3.6,2.25,S₂;4.4,-1.15,+q;6.2,-1.15,−q" xmin=-0.3 xmax=10.3 ymin=-2.5 ymax=2.6 legenda=0 titolo="Carga de un condensador. La corriente atraviesa la superficie plana $S_1$ y vale $i$, mientras que la superficie $S_2$, con el mismo contorno $\gamma$, pasa entre las placas, donde no hay cargas en movimiento"}

:::

:::definizione{#corrente-di-spostamento titolo="Corriente de desplazamiento"}
La **corriente de desplazamiento** a través de una superficie es
$$
i_s = \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} ,
$$
donde $\Phi(\vec{E})$ es el flujo del campo eléctrico a través de la superficie. La corriente de desplazamiento se mide en amperios, porque $\varepsilon_0 \Phi(\vec{E})$ se mide en $\mathrm{C^2/(N\cdot m^2)} \cdot \mathrm{N\cdot m^2/C} = \mathrm{C}$ y, por tanto, su derivada respecto al tiempo se mide en $\mathrm{C/s} = \mathrm{A}$. A diferencia de la corriente de conducción, la corriente de desplazamiento *no* corresponde a un movimiento de cargas, pues se debe únicamente a la variación del campo eléctrico. Si el campo uniforme entre dos placas de área $S = 0{,}025\,\mathrm{m^2}$ aumenta a razón de $\dfrac{dE}{dt} = 2{,}0 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$, el flujo es $E S$ y la corriente de desplazamiento es
$$
i_s = \varepsilon_0 S \frac{dE}{dt} = 8{,}85 \cdot 10^{-12} \cdot 0{,}025 \cdot 2{,}0 \cdot 10^{12}\,\mathrm{A} \approx 0{,}44\,\mathrm{A} .
$$
:::

:::esempio{#corrente-spostamento-condensatore titolo="Corriente de desplazamiento en un condensador plano"}
Un condensador plano en el vacío tiene placas de área $S$ y se carga con una corriente $i = \dfrac{dq}{dt}$, donde $q$ es la carga de la placa positiva. Si se desprecian los efectos de borde, el campo entre las placas es uniforme y vale $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{q}{\varepsilon_0 S}$. Por tanto, el flujo a través de una superficie paralela a las placas y situada entre ellas es
$$
\Phi(\vec{E}) = E S = \frac{q}{\varepsilon_0} ,
\qquad \text{por tanto} \qquad
i_s = \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} = \frac{dq}{dt} = i .
$$
La corriente de desplazamiento entre las placas es igual a la corriente en los hilos y da continuidad a la corriente de conducción allí donde esta se interrumpe. Con $i = 0{,}50\,\mathrm{A}$ y $S = 0{,}010\,\mathrm{m^2}$, el campo entre las placas aumenta a razón de $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 S} = \dfrac{0{,}50}{8{,}85 \cdot 10^{-12} \cdot 0{,}010}\,\mathrm{V/(m\cdot s)} \approx 5{,}6 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$.
:::

:::teorema{#legge-ampere-maxwell titolo="Ley de Ampère-Maxwell"}
Para cualquier curva cerrada orientada $\gamma$ y cualquier superficie cuyo contorno sea $\gamma$ y que esté orientada según la regla de la mano derecha, se cumple
$$
\Gamma(\vec{B}) = \mu_0 \left( i_{\text{conc}} + i_s \right) = \mu_0\, i_{\text{conc}} + \mu_0 \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} ,
$$
donde $i_{\text{conc}}$ es la corriente de conducción que atraviesa la superficie y $\Phi(\vec{E})$ es el flujo del campo eléctrico a través de esa misma superficie. Se trata de un postulado de Maxwell confirmado por el descubrimiento experimental de las ondas electromagnéticas.

La ley establece que tanto las corrientes como los campos eléctricos que varían con el tiempo generan un campo magnético. Con corrientes constantes, el flujo $\Phi(\vec{E})$ no varía y se recupera la ley de Ampère. En un condensador que se carga con $i = 0{,}50\,\mathrm{A}$, la circulación a lo largo de $\gamma$ vale $\mu_0 i = 4\pi \cdot 10^{-7} \cdot 0{,}50\,\mathrm{T\cdot m} \approx 6{,}3 \cdot 10^{-7}\,\mathrm{T\cdot m}$ tanto si se utiliza la superficie $S_1$, atravesada por la corriente de conducción, como si se utiliza la superficie $S_2$, atravesada por la corriente de desplazamiento.
:::

:::esempio{#campo-magnetico-condensatore titolo="Campo magnético entre las placas de un condensador"}
Un condensador plano de placas circulares de radio $R$ se carga con una corriente $i$. Entre las placas, el campo eléctrico es uniforme. El ritmo al que aumenta se calcula como en el ejemplo de la corriente de desplazamiento en un condensador plano, con $S = \pi R^2$, es decir, $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 \pi R^2}$. Por simetría, las líneas de $\vec{B}$ son circunferencias coaxiales con las placas. Aplicamos la ley de Ampère-Maxwell a una circunferencia de radio $r$ paralela a las placas y situada entre ellas. Ninguna corriente de conducción atraviesa el círculo que delimita.

- Si $r \leq R$, el flujo es $\Phi(\vec{E}) = E\,\pi r^2$, por lo que $2\pi r\,B = \mu_0 \varepsilon_0\,\pi r^2 \dfrac{i}{\varepsilon_0 \pi R^2}$ y $B = \dfrac{\mu_0\, i\, r}{2\pi R^2}$.
- Si $r \geq R$, el campo eléctrico fuera de las placas es nulo, de modo que $\Phi(\vec{E}) = E\,\pi R^2$ y $B = \dfrac{\mu_0\, i}{2\pi r}$, como en el caso de un hilo rectilíneo.

Con $R = 4{,}0\,\mathrm{cm}$ y $i = 1{,}0\,\mathrm{A}$, el campo en el borde de las placas vale $B = \dfrac{4\pi \cdot 10^{-7} \cdot 1{,}0}{2\pi \cdot 0{,}040}\,\mathrm{T} = 5{,}0 \cdot 10^{-6}\,\mathrm{T}$.

::grafico{f="min(1.25*x,20/x)" punti="4,5,pieno" segmenti="4,0,4,5" xmin=0 xmax=12 ymin=0 ymax=6 nomi="r,B" legenda=0 titolo="Campo magnético en $\mu\mathrm{T}$ en función de la distancia $r$ al eje en $\mathrm{cm}$, para $R = 4{,}0\,\mathrm{cm}$ y $i = 1{,}0\,\mathrm{A}$. Crece linealmente hasta el borde de las placas y luego disminuye como $\dfrac{1}{r}$"}

:::

## Ecuaciones de Maxwell

:::teorema{#equazioni-di-maxwell titolo="Ecuaciones de Maxwell"}
En el vacío, para cualquier superficie cerrada y cualquier curva cerrada orientada, el campo eléctrico y el campo magnético satisfacen las cuatro ecuaciones
$$
\begin{cases}
\Phi(\vec{E}) = \dfrac{Q}{\varepsilon_0} & \text{(superficie cerrada)} \\[10pt]
\Phi(\vec{B}) = 0 & \text{(superficie cerrada)} \\[10pt]
\Gamma(\vec{E}) = -\dfrac{d\Phi(\vec{B})}{dt} & \text{(línea cerrada)} \\[10pt]
\Gamma(\vec{B}) = \mu_0 \left( i_{\text{conc}} + \varepsilon_0 \dfrac{d\Phi(\vec{E})}{dt} \right) & \text{(línea cerrada)}
\end{cases}
$$
donde $Q$ es la carga encerrada por la superficie cerrada. En las dos últimas ecuaciones, los flujos se calculan a través de una superficie cuyo contorno es la curva. Estas ecuaciones son postulados y reúnen la ley de Gauss para el campo eléctrico, la ley de Gauss para el campo magnético, la ley de Faraday-Neumann y la ley de Ampère-Maxwell.

Las ecuaciones de Maxwell, junto con la fuerza de Lorentz $\vec{F} = q\vec{E} + q\,\vec{v} \times \vec{B}$, que describe la acción de los campos sobre las cargas, explican todos los fenómenos eléctricos y magnéticos de la física clásica. Por ejemplo, según la primera ecuación, una carga de $2{,}0\,\mathrm{nC}$ encerrada por una superficie cerrada produce a través de ella un flujo $\Phi(\vec{E}) = \dfrac{2{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{V\cdot m} \approx 2{,}3 \cdot 10^{2}\,\mathrm{V\cdot m}$, sea cual sea la forma de la superficie.
:::

:::osservazione{#significato-equazioni-maxwell titolo="Significado de las cuatro ecuaciones"}
- La ley de Gauss para el campo eléctrico establece que las cargas eléctricas son las fuentes del campo eléctrico. Así, las líneas de $\vec{E}$ salen de las cargas positivas y llegan a las cargas negativas.
- La ley de Gauss para el campo magnético establece que el flujo de $\vec{B}$ a través de una superficie cerrada siempre es nulo. Por tanto, no hay polos magnéticos aislados y las líneas de $\vec{B}$ son cerradas.
- La ley de Faraday-Neumann establece que un campo magnético variable genera un campo eléctrico con líneas cerradas y circulación distinta de cero.
- La ley de Ampère-Maxwell establece que las corrientes y los campos eléctricos variables generan un campo magnético.

Cuando los campos no varían con el tiempo, las derivadas de los flujos son nulas y las ecuaciones de $\vec{E}$ se separan de las de $\vec{B}$. Se recuperan así la electrostática y la magnetostática.
:::

:::osservazione{#campi-che-si-generano titolo="Campos que se generan mutuamente"}
En una región sin cargas ni corrientes se tiene $Q = 0$ y $i_{\text{conc}} = 0$, y las dos últimas ecuaciones se reducen a
$$
\Gamma(\vec{E}) = -\frac{d\Phi(\vec{B})}{dt} ,
\qquad
\Gamma(\vec{B}) = \mu_0 \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} .
$$
Un campo magnético variable genera un campo eléctrico variable que, a su vez, genera un campo magnético variable. Los dos campos pueden así mantenerse mutuamente incluso lejos de las cargas que los produjeron y propagarse por el espacio. De esta propiedad dedujo Maxwell la existencia de las **ondas electromagnéticas**.
:::

## Ondas electromagnéticas

:::osservazione{#produzione-onde titolo="Cómo se producen las ondas electromagnéticas"}
Una carga en reposo solo produce un campo electrostático. Una carga con movimiento rectilíneo uniforme produce además un campo magnético que se desplaza con ella. Una carga **acelerada** emite una onda electromagnética que se aleja de la carga. En una antena, los electrones oscilan a lo largo de un conductor con la frecuencia $f$ de la corriente alterna que produce un circuito oscilante. La antena emite una onda de esa misma frecuencia. Para repasar el circuito $LC$, consulta el tema dedicado a la corriente alterna y al transformador.

Entre 1886 y 1888 Hertz produjo y detectó las ondas que había predicho Maxwell. Una descarga oscilante entre dos conductores emitía la onda y, a unos metros de distancia, saltaba una chispa en la abertura de un anillo metálico que servía de receptor. Hertz midió la longitud de onda y la frecuencia de las ondas producidas y obtuvo a partir de ellas una velocidad de propagación próxima a la de la luz.
:::

:::definizione{#onda-elettromagnetica titolo="Onda electromagnética"}
Una **onda electromagnética** consiste en la propagación por el espacio de un campo eléctrico y un campo magnético variables, relacionados mediante las ecuaciones de Maxwell. Lejos de la fuente, la onda presenta las siguientes propiedades.

- En cada punto $\vec{E}$ y $\vec{B}$ son perpendiculares entre sí y a la dirección de propagación. Por tanto, la onda es **transversal**.
- El producto vectorial $\vec{E} \times \vec{B}$ tiene el sentido de propagación de la onda.
- Los dos campos oscilan en fase, es decir, se anulan y alcanzan el valor máximo en los mismos instantes.
- La onda también se propaga en el vacío, sin necesidad de un medio material.

La luz de la Luna, situada a unos $3{,}84 \cdot 10^{8}\,\mathrm{m}$ de la Tierra, atraviesa el espacio vacío y llega al cabo de $\dfrac{3{,}84 \cdot 10^{8}}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 1{,}28\,\mathrm{s}$.

::grafico{assi=0 uguale=1 linee="0,0 10.2,0;0,0 0,2.2;0,0 -1.1,-1.1" curve="t,1.5*sin(t),0,9.42;t-0.6*sin(t),-0.6*sin(t),0,9.42" vettori="1.571,0,1.571,1.5,E;1.571,0,0.971,-0.6,B;8.6,-1.5,10.1,-1.5,c" etichette="10.4,-0.05,x;0.15,2.35,y;-1.4,-1.3,z" xmin=-1.7 xmax=10.8 ymin=-2 ymax=2.6 legenda=0 titolo="Onda electromagnética que se propaga a lo largo del eje $x$. El campo eléctrico oscila a lo largo de $y$ y el campo magnético a lo largo de $z$, ambos en fase. El sentido de $\vec{E} \times \vec{B}$ es el de propagación"}

:::

:::teorema{#velocita-della-luce titolo="Velocidad de las ondas electromagnéticas"}
De las ecuaciones de Maxwell se deduce que en el vacío las ondas electromagnéticas se propagan con velocidad
$$
c = \frac{1}{\sqrt{\varepsilon_0 \mu_0}} .
$$
La deducción requiere herramientas matemáticas que se estudian en cursos posteriores a la secundaria. Aquí se presenta solo el resultado. El producto de las dos constantes es
$$
\varepsilon_0 \mu_0 = 8{,}85 \cdot 10^{-12} \cdot 4\pi \cdot 10^{-7}\,\mathrm{s^2/m^2} \approx 1{,}112 \cdot 10^{-17}\,\mathrm{s^2/m^2} ,
$$
por lo que
$$
c = \frac{1}{\sqrt{1{,}112 \cdot 10^{-17}}}\,\mathrm{m/s} = \frac{1}{3{,}335 \cdot 10^{-9}}\,\mathrm{m/s} \approx 3{,}00 \cdot 10^{8}\,\mathrm{m/s} .
$$
El valor coincide con la velocidad medida de la luz. De esta coincidencia, Maxwell concluyó que la luz es una onda electromagnética. La velocidad $c$ es independiente de la frecuencia y de la amplitud de la onda.
:::

:::teorema{#relazione-e-cb titolo="Relación entre los campos de una onda"}
En una onda electromagnética que se propaga en el vacío, los módulos de los dos campos satisfacen en cada punto y en cada instante la relación
$$
E = c B .
$$
Esta relación también se deduce de las ecuaciones de Maxwell. Permite calcular el campo magnético de una onda cuando se conoce el campo eléctrico. A un campo eléctrico de $600\,\mathrm{V/m}$ le corresponde un campo magnético $B = \dfrac{600}{3{,}00 \cdot 10^{8}}\,\mathrm{T} = 2{,}0 \cdot 10^{-6}\,\mathrm{T}$. Por tanto, sobre una carga que se mueve con velocidad $v \ll c$, la fuerza magnética de la onda, cuyo módulo es como máximo $q v B = q E \dfrac{v}{c}$, es mucho menor que la fuerza eléctrica $q E$.
:::

## Ondas planas sinusoidales

:::definizione{#onda-piana-sinusoidale titolo="Onda plana sinusoidal"}
Una onda se llama **plana** si en cada instante los campos son iguales en todos los puntos de cada plano perpendicular a la dirección de propagación. Lejos de una fuente pequeña, la onda es plana con muy buena aproximación. Una onda plana que se propaga en el sentido positivo del eje $x$ es **sinusoidal** si los campos son
$$
E(x,t) = E_0 \sin(kx - \omega t) ,
\qquad
B(x,t) = B_0 \sin(kx - \omega t) ,
$$
con $B_0 = \dfrac{E_0}{c}$. Las constantes positivas que aparecen en las fórmulas reciben los siguientes nombres.

- $E_0$ y $B_0$ son las **amplitudes** de los dos campos.
- $k = \dfrac{2\pi}{\lambda}$ es el **número de onda**, donde la **longitud de onda** $\lambda$ es la distancia entre dos crestas consecutivas en un instante dado.
- $\omega = \dfrac{2\pi}{T} = 2\pi f$ es la **frecuencia angular**, donde el **periodo** $T$ es el tiempo que dura una oscilación completa en un punto fijo y $f = \dfrac{1}{T}$ es la **frecuencia**.

El número de onda se mide en $\mathrm{rad/m}$ y la frecuencia angular en $\mathrm{rad/s}$. En el instante $t = 0$, el campo eléctrico es $E_0 \sin(kx)$. Su valor se repite cada vez que $x$ aumenta en $\lambda$, porque $k\lambda = 2\pi$.

::grafico{f="2*sin(pi*x/4)" segmenti="2,2.5,10,2.5;2,0,2,2;10,0,10,2" punti="2,2,pieno;10,2,pieno" etichette="5.7,2.75,λ;2.3,1.0,E₀" xmin=0 xmax=18 ymin=-3 ymax=3 nomi="x,E" titolo="Campo eléctrico de una onda sinusoidal en el instante $t = 0$. Dos crestas consecutivas están separadas por una longitud de onda $\lambda$ y la altura de una cresta es la amplitud $E_0$"}

:::

::::teorema{#relazione-lambda-f titolo="Relación entre la longitud de onda y la frecuencia"}
En una onda electromagnética sinusoidal en el vacío se cumplen las relaciones
$$
c = \lambda f = \frac{\omega}{k} .
$$
En un periodo, la onda avanza por tanto una longitud de onda. Si se conoce la frecuencia o la longitud de onda, esta relación permite hallar la otra magnitud. Las ondas de wifi, con $f = 2{,}4\,\mathrm{GHz}$, tienen una longitud de onda $\lambda = \dfrac{c}{f} = \dfrac{3{,}00 \cdot 10^{8}}{2{,}4 \cdot 10^{9}}\,\mathrm{m} = 0{,}125\,\mathrm{m}$.

:::dimostrazione
La idea es reconocer en la fórmula de la onda un perfil que se desplaza. Sacando factor común $k$ en el argumento del seno se tiene
$$
E(x,t) = E_0 \sin\left( k \left( x - \frac{\omega}{k}\, t \right) \right) .
$$
En el instante $t$, el campo en el punto $x$ es igual al campo que había en el instante $0$ en el punto $x - \dfrac{\omega}{k}\, t$. Por tanto, el perfil del campo se desplaza sin deformarse y en un tiempo $t$ recorre una distancia $\dfrac{\omega}{k}\, t$. Su velocidad es, pues, $\dfrac{\omega}{k}$. Esta velocidad es la velocidad $c$ de la onda, de modo que $c = \dfrac{\omega}{k}$. Al sustituir $\omega = \dfrac{2\pi}{T}$ y $k = \dfrac{2\pi}{\lambda}$ se obtiene
$$
c = \frac{2\pi}{T} \cdot \frac{\lambda}{2\pi} = \frac{\lambda}{T} = \lambda f .
$$
:::
::::

:::esempio{titolo="Cómo interpretar la ecuación de una onda"}
El campo eléctrico de una onda es $E(x,t) = 80 \sin\left( 1{,}0 \cdot 10^{7}\,x - 3{,}0 \cdot 10^{15}\,t \right)$, con $E$ en $\mathrm{V/m}$, $x$ en metros y $t$ en segundos. Al comparar con la fórmula de la onda sinusoidal se identifican $E_0 = 80\,\mathrm{V/m}$, $k = 1{,}0 \cdot 10^{7}\,\mathrm{rad/m}$ y $\omega = 3{,}0 \cdot 10^{15}\,\mathrm{rad/s}$. Por tanto,
$$
\lambda = \frac{2\pi}{k} \approx 6{,}3 \cdot 10^{-7}\,\mathrm{m} ,
\qquad
f = \frac{\omega}{2\pi} \approx 4{,}8 \cdot 10^{14}\,\mathrm{Hz} ,
\qquad
B_0 = \frac{E_0}{c} \approx 2{,}7 \cdot 10^{-7}\,\mathrm{T} .
$$
El cociente $\dfrac{\omega}{k} = 3{,}0 \cdot 10^{8}\,\mathrm{m/s}$ es igual a $c$, como corresponde a una onda en el vacío. La longitud de onda, de unos $630\,\mathrm{nm}$, corresponde a la luz visible.
:::

## Energía e intensidad

:::richiamo{titolo="Densidad de energía de los campos"}
En el vacío, la densidad de energía del campo eléctrico es $u_E = \dfrac{1}{2} \varepsilon_0 E^2$, como se deduce en el caso del condensador plano. La densidad de energía del campo magnético es $u_B = \dfrac{B^2}{2\mu_0}$, como se deduce para el solenoide en el tema de autoinducción, circuitos RL y energía magnética.
:::

::::teorema{#densita-energia-onda titolo="Densidad de energía de una onda"}
En una onda electromagnética en el vacío, las densidades de energía eléctrica y magnética son iguales en cada punto y en cada instante. La densidad de energía total es
$$
u = u_E + u_B = \varepsilon_0 E^2 .
$$
Por tanto, la mitad de la energía de la onda está asociada al campo magnético. En una onda sinusoidal, $E^2$ oscila y el valor medio de $\sin^2$ durante un periodo es $\dfrac{1}{2}$, como en la corriente alterna. Así, el valor medio de la densidad de energía es
$$
\bar{u} = \frac{1}{2} \varepsilon_0 E_0^2 = \varepsilon_0 E_{\text{eff}}^2 ,
\qquad \text{con} \qquad
E_{\text{eff}} = \frac{E_0}{\sqrt{2}} ,
$$
donde $E_{\text{eff}}$ es el **valor eficaz** del campo eléctrico. Con $E_{\text{eff}} = 50\,\mathrm{V/m}$ se tiene $\bar{u} = 8{,}85 \cdot 10^{-12} \cdot 50^2\,\mathrm{J/m^3} \approx 2{,}2 \cdot 10^{-8}\,\mathrm{J/m^3}$.

:::dimostrazione
Por la relación entre los campos de una onda se cumple $B = \dfrac{E}{c}$ y, por la expresión de la velocidad de las ondas electromagnéticas, $c^2 = \dfrac{1}{\varepsilon_0 \mu_0}$. Al sustituir en la densidad de energía magnética se obtiene
$$
u_B = \frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0 c^2} = \frac{\varepsilon_0 \mu_0 E^2}{2\mu_0} = \frac{1}{2} \varepsilon_0 E^2 = u_E .
$$
La densidad total es, por tanto, $u = 2 u_E = \varepsilon_0 E^2$.
:::
::::

:::definizione{#intensita-onda titolo="Intensidad de una onda"}
La **intensidad** $I$ de una onda es la energía media que atraviesa en un segundo una superficie de área $1\,\mathrm{m^2}$ perpendicular a la dirección de propagación. Si la onda transporta una potencia media $P$ distribuida uniformemente sobre una superficie perpendicular de área $S$, la intensidad es
$$
I = \frac{P}{S} ,
$$
y se mide en $\mathrm{W/m^2}$. Como la letra $I$ representa la intensidad de la onda, en todo el tema las corrientes se representan con la letra minúscula $i$. Un puntero láser que emite $1{,}0\,\mathrm{mW}$ sobre una sección de $1{,}0\,\mathrm{mm^2}$ produce una intensidad $I = \dfrac{1{,}0 \cdot 10^{-3}\,\mathrm{W}}{1{,}0 \cdot 10^{-6}\,\mathrm{m^2}} = 1{,}0 \cdot 10^{3}\,\mathrm{W/m^2}$.
:::

::::teorema{#intensita-campo-efficace titolo="Intensidad y campo eléctrico"}
La intensidad de una onda electromagnética sinusoidal en el vacío es
$$
I = c\,\bar{u} = c\,\varepsilon_0 E_{\text{eff}}^2 = \frac{1}{2}\, c\,\varepsilon_0 E_0^2 .
$$
La intensidad es proporcional al cuadrado del campo, por lo que, al duplicar la amplitud, la intensidad se multiplica por cuatro. Conocida la intensidad, se obtiene el campo eficaz $E_{\text{eff}} = \sqrt{\dfrac{I}{c\,\varepsilon_0}}$. Para el puntero láser de intensidad $1{,}0 \cdot 10^{3}\,\mathrm{W/m^2}$ se tiene
$$
E_{\text{eff}} = \sqrt{\frac{1{,}0 \cdot 10^{3}}{3{,}00 \cdot 10^{8} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{V/m} \approx 6{,}1 \cdot 10^{2}\,\mathrm{V/m} .
$$

::grafico{assi=0 uguale=1 linee="1,0 5,0;1,2 5,2" curve="5+0.35*cos(t),1+sin(t),0,6.29;1+0.35*cos(t),1+sin(t),-1.571,1.571" segmenti="1,-0.4,5,-0.4" vettori="5.5,1,7.3,1,c" etichette="2.7,-0.8,c Δt;5.45,2.2,S" xmin=0.2 xmax=7.8 ymin=-1.2 ymax=2.6 legenda=0 titolo="En un tiempo $\Delta t$ atraviesa la superficie $S$ la energía contenida en el cilindro de base $S$ y altura $c\,\Delta t$, es decir, $\bar{u}\,S\,c\,\Delta t$"}

:::dimostrazione
La onda avanza una distancia $c\,\Delta t$ en un tiempo $\Delta t$. Durante ese tiempo atraviesa la superficie $S$ toda la energía contenida en el cilindro de base $S$ y altura $c\,\Delta t$ situado delante de la superficie. El volumen del cilindro es $S\,c\,\Delta t$, por lo que la energía media que atraviesa $S$ es $\bar{u}\,S\,c\,\Delta t$. Dividiendo por el tiempo $\Delta t$ y por el área $S$ se obtiene la intensidad
$$
I = \frac{\bar{u}\,S\,c\,\Delta t}{S\,\Delta t} = c\,\bar{u} .
$$
Al sustituir $\bar{u} = \varepsilon_0 E_{\text{eff}}^2 = \dfrac{1}{2} \varepsilon_0 E_0^2$ se obtienen las otras dos expresiones.
:::
::::

:::teorema{#sorgente-puntiforme titolo="Intensidad de una fuente puntual"}
Una fuente puntual que emite una potencia media $P$ uniformemente en todas las direcciones, en un medio que no absorbe energía, produce a una distancia $r$ una intensidad
$$
I = \frac{P}{4\pi r^2} .
$$
La fórmula se deduce de la conservación de la energía. En efecto, la potencia $P$ atraviesa cualquier esfera centrada en la fuente y se distribuye uniformemente sobre la superficie de la esfera, de área $4\pi r^2$. Por tanto, la intensidad disminuye como $\dfrac{1}{r^2}$ y el campo eficaz, proporcional a $\sqrt{I}$, disminuye como $\dfrac{1}{r}$. Una lámpara que emite $60\,\mathrm{W}$ de radiación electromagnética produce a $r = 3{,}0\,\mathrm{m}$ una intensidad $I = \dfrac{60}{4\pi \cdot 3{,}0^2}\,\mathrm{W/m^2} \approx 0{,}53\,\mathrm{W/m^2}$.
:::

## Cantidad de movimiento y presión de radiación

:::teorema{#quantita-di-moto-onda titolo="Cantidad de movimiento de la radiación"}
Una onda electromagnética que transporta en el vacío una energía $U$ transporta también una cantidad de movimiento de módulo
$$
p = \frac{U}{c} ,
$$
y orientada en el sentido de propagación. El resultado se deduce de las ecuaciones de Maxwell y se confirma al medir la fuerza que ejerce un haz de luz sobre un espejo suspendido de un hilo fino. El factor $\dfrac{1}{c}$ es muy pequeño, por lo que la cantidad de movimiento de la luz es pequeña incluso para energías grandes. Un pulso láser de energía $2{,}0\,\mathrm{J}$ transporta $p = \dfrac{2{,}0}{3{,}00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 6{,}7 \cdot 10^{-9}\,\mathrm{kg\cdot m/s}$.
:::

:::richiamo{titolo="Teorema del impulso"}
Si en el intervalo de tiempo $\Delta t$ la cantidad de movimiento de un cuerpo varía en $\Delta p$, el módulo de la fuerza media que actúa sobre el cuerpo es $F = \dfrac{\Delta p}{\Delta t}$.
:::

::::teorema{#pressione-di-radiazione titolo="Presión de radiación"}
Una onda de intensidad $I$ incide perpendicularmente sobre una superficie plana. La onda ejerce sobre la superficie una fuerza perpendicular a ella. El cociente entre el módulo de esa fuerza y el área se llama **presión de radiación** y vale

- $p_{\text{rad}} = \dfrac{I}{c}$ si la superficie absorbe toda la radiación.
- $p_{\text{rad}} = \dfrac{2I}{c}$ si la superficie refleja toda la radiación.

Cerca de la Tierra, fuera de la atmósfera, la radiación solar tiene una intensidad de unos $1360\,\mathrm{W/m^2}$. Sobre una superficie que la absorbe produce una presión $p_{\text{rad}} = \dfrac{1360}{3{,}00 \cdot 10^{8}}\,\mathrm{Pa} \approx 4{,}5 \cdot 10^{-6}\,\mathrm{Pa}$, aproximadamente $4 \cdot 10^{-11}$ veces la presión atmosférica. Esta presión solo produce efectos visibles sobre cuerpos muy ligeros de gran superficie, como las velas solares, y sobre el polvo de los cometas, que forma una cola en dirección opuesta al Sol.

:::dimostrazione
Sea $S$ el área de la superficie. En el tiempo $\Delta t$ llega a la superficie una energía $U = I\,S\,\Delta t$ que, según la ley de la cantidad de movimiento de la radiación, transporta una cantidad de movimiento $\dfrac{U}{c} = \dfrac{I\,S\,\Delta t}{c}$ perpendicular a la superficie. Si la superficie absorbe la radiación, recibe toda esa cantidad de movimiento. Si la refleja, la onda regresa con una cantidad de movimiento opuesta. Por tanto, la cantidad de movimiento de la radiación varía en $\dfrac{2U}{c}$ y la superficie recibe $\dfrac{2U}{c}$. Por el **teorema del impulso**, la fuerza media se obtiene dividiendo la cantidad de movimiento recibida por $\Delta t$.
$$
F = \frac{I\,S}{c} \quad \text{(absorción)} ,
\qquad
F = \frac{2 I\,S}{c} \quad \text{(reflexión)} .
$$
Al dividir por $S$ se obtienen las dos presiones.
:::
::::

## Polarización

:::definizione{#polarizzazione titolo="Polarización"}
Una onda electromagnética está **polarizada linealmente** si su campo eléctrico oscila siempre en una misma dirección, llamada dirección de polarización. La onda emitida por una antena rectilínea está polarizada en la dirección de la antena porque las cargas oscilan en esa dirección. En cambio, la luz del Sol o de una bombilla incandescente es **luz no polarizada**, porque resulta de la suma de las ondas emitidas por muchísimos átomos independientes, con direcciones del campo eléctrico distribuidas al azar y que cambian muy rápidamente.
:::

:::definizione{#filtro-polarizzatore titolo="Filtro polarizador"}
Un **filtro polarizador** es una lámina con una dirección privilegiada, llamada eje de transmisión. El filtro deja pasar la componente del campo eléctrico paralela al eje y absorbe la componente perpendicular. A la salida, la luz está polarizada en la dirección del eje del filtro. Si incide sobre el filtro luz no polarizada de intensidad $I_0$, la intensidad transmitida es
$$
I = \frac{I_0}{2} ,
$$
porque el valor medio de $\cos^2\theta$ para todas las direcciones del campo es $\dfrac{1}{2}$. Un haz no polarizado de $800\,\mathrm{W/m^2}$ sale de un polarizador con una intensidad $400\,\mathrm{W/m^2}$, sea cual sea la orientación del filtro.
:::

::::teorema{#legge-di-malus titolo="Ley de Malus"}
Una onda polarizada linealmente, de intensidad $I_0$, incide sobre un filtro polarizador cuyo eje de transmisión forma un ángulo $\theta$ con la dirección de polarización. La intensidad transmitida es entonces
$$
I = I_0 \cos^2\theta .
$$
La ley permite regular la intensidad de la luz girando el filtro. Con $\theta = 0^\circ$ pasa toda la luz, mientras que con $\theta = 90^\circ$ la luz queda completamente bloqueada. La luz de $400\,\mathrm{W/m^2}$ que sale de un primer filtro atraviesa un segundo filtro girado $30^\circ$ y sale con una intensidad $I = 400 \cdot \cos^2 30^\circ\,\mathrm{W/m^2} = 400 \cdot \dfrac{3}{4}\,\mathrm{W/m^2} = 300\,\mathrm{W/m^2}$.

::grafico{curve="t,cos(t*pi/180)^2,0,180" punti="0,1,pieno;90,0,pieno;180,1,pieno" xmin=0 xmax=200 ymin=0 ymax=1.2 nomi="θ,I" legenda=0 titolo="Intensidad transmitida por un polarizador, en unidades de $I_0$, en función del ángulo $\theta$ expresado en grados. Es máxima para $\theta = 0^\circ$ y $\theta = 180^\circ$ y nula para $\theta = 90^\circ$"}

:::dimostrazione
Sea $E_0$ la amplitud del campo eléctrico de la onda incidente. El filtro solo deja pasar la componente del campo paralela al eje, cuya amplitud es $E_0 \cos\theta$. Según la fórmula que relaciona la intensidad y el campo eléctrico, la intensidad es proporcional al cuadrado de la amplitud, por lo que
$$
\frac{I}{I_0} = \frac{\left( E_0 \cos\theta \right)^2}{E_0^2} = \cos^2\theta .
$$
:::
::::

## Espectro electromagnético

:::definizione{#spettro-elettromagnetico titolo="Espectro electromagnético"}
Todas las ondas electromagnéticas tienen la misma naturaleza y se propagan en el vacío con la misma velocidad $c$. Se distinguen por la frecuencia o, de forma equivalente, por la longitud de onda $\lambda = \dfrac{c}{f}$. El conjunto de todas las frecuencias se llama **espectro electromagnético** y se divide en bandas que reciben distintos nombres según la forma de producir y detectar las ondas. Los límites entre las bandas son aproximados.

- Ondas de radio, con $\lambda$ mayor que unos $1\,\mathrm{m}$. Se utilizan en las transmisiones de radio y televisión.
- Microondas, con $\lambda$ entre unos $1\,\mathrm{mm}$ y $1\,\mathrm{m}$. Se utilizan en el radar, la telefonía móvil, el wifi y los hornos de microondas.
- Infrarrojo, con $\lambda$ entre unos $750\,\mathrm{nm}$ y $1\,\mathrm{mm}$. Lo emiten los cuerpos calientes y se utiliza en mandos a distancia y cámaras termográficas.
- Luz visible, con $\lambda$ entre unos $380\,\mathrm{nm}$ (violeta) y $750\,\mathrm{nm}$ (rojo).
- Ultravioleta, con $\lambda$ entre unos $10\,\mathrm{nm}$ y $380\,\mathrm{nm}$. Broncea la piel y se utiliza para esterilizar.
- Rayos X, con $\lambda$ entre unos $0{,}01\,\mathrm{nm}$ y $10\,\mathrm{nm}$. Se utilizan en las radiografías.
- Rayos gamma, con $\lambda$ menor que unos $0{,}01\,\mathrm{nm}$. Se emiten en las desintegraciones nucleares y se utilizan en radioterapia.

A los límites de la luz visible les corresponden las frecuencias $\dfrac{3{,}00 \cdot 10^{8}}{750 \cdot 10^{-9}}\,\mathrm{Hz} = 4{,}0 \cdot 10^{14}\,\mathrm{Hz}$ y $\dfrac{3{,}00 \cdot 10^{8}}{380 \cdot 10^{-9}}\,\mathrm{Hz} \approx 7{,}9 \cdot 10^{14}\,\mathrm{Hz}$. Un horno de microondas funciona a una frecuencia $f = 2{,}45\,\mathrm{GHz}$, por lo que $\lambda = \dfrac{3{,}00 \cdot 10^{8}}{2{,}45 \cdot 10^{9}}\,\mathrm{m} \approx 12\,\mathrm{cm}$.

::grafico{assi=0 uguale=1 poligoni="-14,0 3,0 3,0.8 -14,0.8;-6.42,0 -6.12,0 -6.12,0.8 -6.42,0.8" segmenti="-11,0,-11,0.8;-8,0,-8,0.8;-3,0,-3,0.8;0,0,0,0.8" linee="-12,0 -12,-0.2;-9,0 -9,-0.2;-6,0 -6,-0.2;-3,0 -3,-0.2;0,0 0,-0.2;3,0 3,-0.2" vettori="-6.27,2.0,-6.27,0.95" etichette="-12.8,0.3,γ;-9.8,0.3,X;-7.5,0.3,UV;-4.8,0.3,IR;-2.6,0.3,microondas;1.1,0.3,radio;-7.1,2.25,visible;-12.6,-0.6,1 pm;-9.6,-0.6,1 nm;-6.6,-0.6,1 μm;-3.7,-0.6,1 mm;-0.4,-0.6,1 m;2.4,-0.6,1 km" xmin=-14.5 xmax=3.5 ymin=-1.1 ymax=2.7 legenda=0 titolo="Espectro electromagnético con la longitud de onda en escala logarítmica. Hacia la izquierda, $\lambda$ disminuye y la frecuencia $f = \dfrac{c}{\lambda}$ aumenta. La luz visible ocupa la estrecha banda comprendida entre $380\,\mathrm{nm}$ y $750\,\mathrm{nm}$"}

:::
