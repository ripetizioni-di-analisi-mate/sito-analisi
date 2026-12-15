---
titolo: "Espacio y tiempo en la relatividad especial"
sommario: "Qué afirman los postulados de Einstein y cómo se deducen de ellos la relatividad de la simultaneidad, la dilatación del tiempo, la contracción de las longitudes, las transformaciones de Lorentz, la nueva ley de composición de velocidades y el intervalo invariante. Se estudian también los diagramas de Minkowski y la paradoja de los gemelos."
---

## Relatividad galileana

:::definizione{#sistema-inerziale titolo="Suceso y sistema de referencia inercial"}
Un **suceso** es algo que ocurre en un punto del espacio y en un instante, como la explosión de un petardo o la llegada de un rayo de luz a un espejo. Para describirlo hacen falta las tres coordenadas espaciales $x$, $y$ y $z$ y el tiempo $t$, que un observador mide con reglas y relojes en reposo respecto a él. El conjunto de estas reglas y relojes se llama **sistema de referencia**. Un sistema de referencia es **inercial** si en él se cumple el principio de inercia, es decir, si un cuerpo sobre el que la fuerza resultante es nula permanece en reposo o se mueve con movimiento rectilíneo uniforme.

Un sistema que se mueve con movimiento rectilíneo uniforme respecto a un sistema inercial también es inercial. Por ejemplo, con muy buena aproximación, son inerciales el andén de una estación y un tren que viaja a velocidad constante por una vía recta. Un tren que frena *no* es inercial, porque un objeto situado sobre su suelo liso se desliza hacia delante sin que ninguna fuerza lo empuje.
:::

:::definizione{#trasformazioni-galileo titolo="Transformaciones de Galileo"}
Consideremos dos sistemas inerciales $S$ y $S'$ con los ejes paralelos. El sistema $S'$ se mueve respecto a $S$ con velocidad constante $v$ en el sentido positivo del eje $x$ y los dos orígenes $O$ y $O'$ coinciden en el instante $t = t' = 0$. Mantendremos esta disposición de los sistemas a lo largo de todo el tema. Si el tiempo transcurre del mismo modo en ambos sistemas, un suceso que en $S$ tiene coordenadas $(x, y, z, t)$ tiene en $S'$ las coordenadas
$$
\begin{cases}
x' = x - v t \\
y' = y \\
z' = z \\
t' = t
\end{cases}
$$
Estas relaciones se llaman **transformaciones de Galileo**. La primera indica que en el instante $t$ el origen $O'$ se ha desplazado $vt$, por lo que la distancia del suceso a $O'$ es $x - vt$. La última expresa la hipótesis del **tiempo absoluto**, según la cual todos los observadores miden el mismo tiempo. Por ejemplo, si un tren $S'$ viaja a $v = 20\,\mathrm{m/s}$ y en el instante $t = 3{,}0\,\mathrm{s}$ explota un petardo en el punto $x = 100\,\mathrm{m}$ del andén, en el sistema del tren la explosión se produce en $x' = 100\,\mathrm{m} - 20 \cdot 3{,}0\,\mathrm{m} = 40\,\mathrm{m}$.

::grafico{assi=0 uguale=1 unicolore=1 vettori="0,0,8.6,0;0,0,0,3.4;3,0.35,8.6,0.35;3,0.35,3,3.4;4.2,3.0,5.6,3.0" punti="6.5,2.2,pieno,P" segmenti="6.5,2.2,6.5,0;0,-0.45,3,-0.45;3,-0.85,6.5,-0.85" etichette="8.7,-0.25,x;-0.35,3.4,y;8.7,0.55,x′;3.15,3.4,y′;-0.35,-0.3,O;2.55,0.65,O′;1.25,-0.75,vt;4.5,-1.15,x′;4.75,3.3,v" xmin=-0.8 xmax=9.3 ymin=-1.5 ymax=3.8 titolo="El sistema $S'$ se mueve respecto a $S$ con velocidad $v$ a lo largo del eje $x$. En el instante $t$ el origen $O'$ se encuentra a una distancia $vt$ de $O$, por lo que el suceso $P$ tiene abscisa $x' = x - vt$"}

:::

:::osservazione{#composizione-galileiana titolo="Composición galileana de velocidades"}
Un cuerpo se mueve a lo largo del eje $x$ y en un intervalo de tiempo $\Delta t$ experimenta en $S$ un desplazamiento $\Delta x$. Por las transformaciones de Galileo, $\Delta x' = \Delta x - v\,\Delta t$ y $\Delta t' = \Delta t$. Al dividir, se obtiene la siguiente relación entre la velocidad $u = \dfrac{\Delta x}{\Delta t}$ en $S$ y la velocidad $u' = \dfrac{\Delta x'}{\Delta t'}$ en $S'$
$$
u = u' + v .
$$
Un pasajero que camina a $u' = 1{,}5\,\mathrm{m/s}$ hacia la parte delantera de un tren que viaja a $v = 20\,\mathrm{m/s}$ tiene respecto al andén una velocidad $u = 21{,}5\,\mathrm{m/s}$. Si se aplicara a la luz, la misma ley daría una velocidad de la luz distinta en los dos sistemas, porque un rayo emitido hacia delante desde el tren tendría respecto al andén una velocidad $c + v$.
:::

:::teorema{#principio-relativita-galileiana titolo="Principio de relatividad de Galileo"}
Las leyes de la mecánica tienen la misma forma en todos los sistemas de referencia inerciales. Se trata de un principio experimental enunciado por Galileo. De él se deduce que ningún experimento de mecánica realizado dentro de un sistema inercial permite establecer si ese sistema está en reposo o se mueve con movimiento rectilíneo uniforme. Por ejemplo, una pelota que se deja caer desde una altura de $1{,}0\,\mathrm{m}$ en un tren que viaja a velocidad constante toca el suelo al cabo de $\sqrt{\dfrac{2 \cdot 1{,}0}{9{,}8}}\,\mathrm{s} \approx 0{,}45\,\mathrm{s}$, justo debajo del punto de partida, igual que en un tren en reposo.
:::

## Velocidad de la luz y postulados de Einstein

:::osservazione{#michelson-morley titolo="Experimento de Michelson y Morley"}
En el siglo XIX se pensaba que la luz se propagaba en un medio llamado éter y que $c$ era su velocidad respecto al éter. La Tierra se mueve alrededor del Sol a unos $3 \cdot 10^{4}\,\mathrm{m/s}$. Por tanto, según la composición galileana de velocidades, la velocidad de la luz respecto a la Tierra debería variar según la dirección de propagación.

En 1887 Michelson y Morley utilizaron un interferómetro para comparar los tiempos que tardaba la luz en recorrer dos brazos perpendiculares de igual longitud. Si los tiempos hubieran sido distintos, las franjas de interferencia se habrían desplazado al girar el aparato. Dentro de los límites de precisión del instrumento no se observó el desplazamiento previsto. Otros experimentos cada vez más precisos confirmaron el resultado. Se concluye que, para un observador situado en la Tierra, la velocidad de la luz es la misma en todas las direcciones, en contra de lo que predice la composición galileana.
:::

:::teorema{#postulati-einstein titolo="Postulados de Einstein"}
En 1905 Einstein fundamentó la **relatividad especial** en dos postulados.

- El **principio de relatividad** establece que todas las leyes de la física, tanto las de la mecánica como las del electromagnetismo, tienen la misma forma en todos los sistemas de referencia inerciales.
- La **invariancia de la velocidad de la luz** significa que la luz se propaga en el vacío con la misma velocidad $c = 3{,}00 \cdot 10^{8}\,\mathrm{m/s}$ en todos los sistemas inerciales, sea cual sea el movimiento de la fuente.

Estos postulados se aceptan sin demostración. Todos los experimentos confirman sus consecuencias. El segundo postulado es incompatible con la composición galileana $u = u' + v$, por lo que hay que sustituir las transformaciones de Galileo y, con ellas, la hipótesis del tiempo absoluto. Por ejemplo, la luz que emiten hacia delante los faros de un tren que viaja a $20\,\mathrm{m/s}$ tiene velocidad $c$ tanto respecto al tren como respecto al andén, y no $c + 20\,\mathrm{m/s}$.
:::

## Relatividad de la simultaneidad

:::definizione{#eventi-simultanei titolo="Sucesos simultáneos y relojes sincronizados"}
Dos sucesos que ocurren en puntos distintos de un sistema inercial son **simultáneos** en ese sistema si los relojes en reposo en esos puntos marcan el mismo instante. Los relojes deben estar **sincronizados**. Para sincronizarlos se utiliza la luz, que, de acuerdo con el segundo postulado, tiene velocidad $c$ en cualquier dirección. Una lámpara situada en el punto medio entre los relojes emite un destello y cada reloj se pone en marcha cuando le llega la luz. El destello llega a los dos relojes a la vez porque recorre la misma distancia con la misma velocidad. Por ejemplo, dos relojes separados por $600\,\mathrm{m}$ reciben el destello emitido desde el punto medio al cabo de $\dfrac{300}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 1{,}00\,\mu\mathrm{s}$, ambos en el mismo instante.
:::

:::esempio{#treno-di-einstein titolo="El vagón de Einstein"}
Un vagón se mueve con velocidad $v = 0{,}60\,c$ respecto al andén. Una lámpara en el centro del vagón emite un destello hacia los dos extremos, la parte trasera $A$ y la delantera $B$. En el sistema $S'$ del vagón, la lámpara equidista de $A$ y de $B$ y la luz tiene velocidad $c$ en ambos sentidos. Por tanto, el destello llega a $A$ y a $B$ en el mismo instante, es decir, las dos llegadas son **simultáneas** en $S'$.

En el sistema $S$ del andén, la luz sigue teniendo velocidad $c$ en ambos sentidos, pero la parte trasera $A$ se acerca a la luz y la delantera $B$ se aleja de ella. Si en $S$ el vagón mide $48\,\mathrm{m}$ de largo, al principio cada extremo está a una distancia $24\,\mathrm{m}$ de la lámpara. Según las medidas del andén, la distancia entre la luz y la parte trasera disminuye a razón de $c + v$ en $S$, mientras que la distancia entre la luz y la parte delantera disminuye a razón de $c - v$. Por tanto, en $S$
$$
t_A = \frac{24\,\mathrm{m}}{c + v} = \frac{24}{1{,}60 \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{s} = 5{,}0 \cdot 10^{-8}\,\mathrm{s} ,
\qquad
t_B = \frac{24\,\mathrm{m}}{c - v} = \frac{24}{0{,}40 \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{s} = 2{,}0 \cdot 10^{-7}\,\mathrm{s} .
$$
Para un observador en el andén, el destello llega primero a la parte trasera y $1{,}5 \cdot 10^{-7}\,\mathrm{s}$ después a la delantera. Por tanto, las dos llegadas *no* son simultáneas en $S$.

::grafico{assi=0 uguale=1 poligoni="0,0 8,0 8,1.6 0,1.6" punti="4,0.8,pieno" vettori="3.6,0.8,0.4,0.8;4.4,0.8,7.6,0.8;5,2.3,7,2.3" linee="-1,-0.25 9.5,-0.25" etichette="-0.45,0.65,A;8.2,0.65,B;1.9,1.05,c;5.9,1.05,c;5.85,2.55,v" xmin=-1.2 xmax=9.7 ymin=-0.6 ymax=2.9 titolo="En el sistema del vagón, el destello emitido en el centro llega a la vez a la parte trasera $A$ y a la delantera $B$. Para un observador en el andén, respecto al cual el vagón tiene velocidad $v$, la luz llega antes a $A$, que se acerca a ella"}

:::

:::osservazione{#relativita-simultaneita titolo="Relatividad de la simultaneidad"}
Dos sucesos que ocurren en puntos distintos y son simultáneos en un sistema inercial *no* son simultáneos en otro sistema inercial que se mueve respecto al primero a lo largo de la recta que une esos puntos. Así pues, la simultaneidad depende del sistema de referencia. El retraso se calcula con las transformaciones de Lorentz y solo es apreciable cuando $v$ se aproxima a $c$. Por ejemplo, en el vagón de Einstein con $v = 20\,\mathrm{m/s}$, las dos llegadas estarían separadas en $S$ por unos $10^{-14}\,\mathrm{s}$.
:::

## Dilatación del tiempo

:::definizione{#fattore-di-lorentz titolo="Factor de Lorentz"}
Para un sistema que se mueve con velocidad $v$ menor que $c$ se definen
$$
\beta = \frac{v}{c} ,
\qquad
\gamma = \frac{1}{\sqrt{1 - \dfrac{v^2}{c^2}}} = \frac{1}{\sqrt{1 - \beta^2}} .
$$
El número $\gamma$ se llama **factor de Lorentz**. Es adimensional, vale $1$ para $v = 0$, siempre es mayor que $1$ para $0 < v < c$ y crece sin límite cuando $v$ se acerca a $c$. Algunos de sus valores son
$$
\beta = 0{,}60 \;\Rightarrow\; \gamma = 1{,}25 ,
\qquad
\beta = 0{,}80 \;\Rightarrow\; \gamma \approx 1{,}67 ,
\qquad
\beta = 0{,}99 \;\Rightarrow\; \gamma \approx 7{,}09 .
$$
Por ejemplo, con $\beta = 0{,}80$ se tiene $1 - \beta^2 = 1 - 0{,}64 = 0{,}36$ y, por tanto, $\gamma = \dfrac{1}{\sqrt{0{,}36}} = \dfrac{1}{0{,}60} \approx 1{,}67$.

::grafico{f="1/sqrt(1-x^2)" punti="0.6,1.25,pieno;0.8,1.667,pieno" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=8 nomi="β,γ" legenda=0 titolo="Factor de Lorentz $\gamma = \dfrac{1}{\sqrt{1 - \beta^2}}$ en función de $\beta = \dfrac{v}{c}$. Se mantiene próximo a $1$ hasta $\beta \approx 0{,}3$ y tiende a $+\infty$ cuando $\beta \to 1$"}

:::

:::definizione{#tempo-proprio titolo="Tiempo propio"}
Consideremos dos sucesos que en un sistema inercial ocurren *en el mismo punto*, como dos pulsos de un reloj en reposo en ese sistema. El intervalo de tiempo entre ambos sucesos medido en ese sistema se llama **tiempo propio** y se representa por $\Delta t_0$. El tiempo propio se mide con un solo reloj. En cualquier otro sistema inercial en movimiento relativo, los dos sucesos ocurren en puntos distintos y el intervalo se mide con dos relojes sincronizados. Por ejemplo, una hora marcada por el reloj de un astronauta en reposo en su nave es un tiempo propio en el sistema de la nave.
:::

::::teorema{#dilatazione-tempi titolo="Dilatación del tiempo"}
Consideremos dos sucesos que en un sistema inercial $S'$ ocurren en el mismo punto, separados por un tiempo propio $\Delta t_0$. En un sistema inercial $S$ respecto al cual $S'$ se mueve con velocidad $v$, el intervalo de tiempo entre ambos sucesos es
$$
\Delta t = \gamma\, \Delta t_0 .
$$
Como $\gamma > 1$, el intervalo medido en $S$ es más largo que el tiempo propio. Por tanto, para el observador de $S$ el reloj en movimiento marcha más despacio. Por ejemplo, si una nave viaja a $v = 0{,}80\,c$ respecto a la Tierra, una hora marcada por el reloj de a bordo dura para los observadores terrestres $\Delta t = 1{,}67 \cdot 60\,\mathrm{min} \approx 100\,\mathrm{min}$.

::grafico{assi=0 uguale=1 linee="-0.6,0 0.6,0;-0.6,3 0.6,3;2.4,0 3.6,0;4.4,3 5.6,3;6.4,0 7.6,0" vettori="0,0.05,0,2.95;3,0.05,4.97,2.95;5.03,2.95,7,0.05;3.4,-0.75,6.6,-0.75" segmenti="5,0,5,3" etichette="0.2,1.4,d;5.15,1.4,d;3.4,1.75,ℓ;6.2,1.75,ℓ;4.75,-1.2,vΔt" xmin=-1 xmax=8 ymin=-1.5 ymax=3.5 legenda=0 titolo="A la izquierda, un reloj de luz en reposo en $S'$. A la derecha, el mismo reloj visto desde $S$, respecto al cual se mueve con velocidad $v$. En $S$ la luz recorre los dos lados oblicuos, cada uno de longitud $\ell = \dfrac{c\,\Delta t}{2}$"}

:::dimostrazione
La idea es medir el mismo intervalo con un **reloj de luz** formado por dos espejos paralelos separados por una distancia $d$ y en reposo en $S'$. La separación entre los espejos es perpendicular a la velocidad $v$. Un pulso de luz va de un espejo al otro y vuelve. Los dos sucesos son la salida del pulso del espejo inferior y su regreso al mismo espejo.

En $S'$ el pulso recorre la distancia $2d$ con velocidad $c$, por lo que
$$
\Delta t_0 = \frac{2d}{c} .
$$
En $S$ el reloj se mueve con velocidad $v$. Durante el viaje de ida y vuelta del pulso, el espejo inferior avanza $v\,\Delta t$. El pulso recorre, por tanto, los dos lados oblicuos de la figura, cada uno de longitud $\ell$. De acuerdo con el segundo postulado, también en $S$ la luz tiene velocidad $c$, por lo que $2\ell = c\,\Delta t$, es decir, $\ell = \dfrac{c\,\Delta t}{2}$. La distancia $d$ entre los espejos es perpendicular al movimiento y es la misma en ambos sistemas. Cada lado oblicuo es la hipotenusa de un triángulo rectángulo de catetos $d$ y $\dfrac{v\,\Delta t}{2}$. Aplicando el **teorema de Pitágoras** se obtiene
$$
\left( \frac{c\,\Delta t}{2} \right)^2 = d^2 + \left( \frac{v\,\Delta t}{2} \right)^2 .
$$
Se multiplican ambos miembros por $4$ y se sustituye $4d^2 = c^2 \Delta t_0^2$, que se deduce de $2d = c\,\Delta t_0$. Se obtiene así
$$
c^2 \Delta t^2 = c^2 \Delta t_0^2 + v^2 \Delta t^2 .
$$
Al pasar a la izquierda el término que contiene $\Delta t^2$ y dividir por $c^2$ se obtiene
$$
\Delta t^2 \left( 1 - \frac{v^2}{c^2} \right) = \Delta t_0^2 .
$$
Se divide por $1 - \dfrac{v^2}{c^2}$, que es positivo porque $v < c$, y se extrae la raíz cuadrada. Como $\Delta t$ y $\Delta t_0$ son positivos,
$$
\Delta t = \frac{\Delta t_0}{\sqrt{1 - \dfrac{v^2}{c^2}}} = \gamma\, \Delta t_0 .
$$
Por el principio de relatividad, todos los relojes en reposo en $S'$, del tipo que sean, deben retrasarse de la misma manera. De lo contrario, al comparar dos relojes distintos sería posible medir el movimiento de $S'$.
:::
::::

:::attenzione
La dilatación del tiempo es recíproca. Un reloj en reposo en $S$ también marcha más despacio para el observador de $S'$, porque para él es el reloj de $S$ el que se mueve con velocidad $v$. En todos los casos, el tiempo propio es el que se mide en el sistema en el que ambos sucesos ocurren en el mismo punto. Para la hora que marca el reloj de la nave, el tiempo propio es $60\,\mathrm{min}$, medido a bordo, y $100\,\mathrm{min}$ es el intervalo medido en la Tierra.
:::

## Contracción de las longitudes

:::definizione{#lunghezza-propria titolo="Longitud propia"}
La **longitud propia** $L_0$ de un objeto es su longitud medida en el sistema inercial en el que está en reposo. En un sistema en el que el objeto se mueve, su longitud se mide registrando las posiciones de ambos extremos *en el mismo instante* de ese sistema. Debido a la relatividad de la simultaneidad, esta medida da un resultado distinto de $L_0$. Por ejemplo, una nave de longitud $L_0 = 100\,\mathrm{m}$ según las medidas de la tripulación mide solo $60\,\mathrm{m}$ para los observadores terrestres si se mueve respecto a ellos con $v = 0{,}80\,c$, como establece el teorema de la contracción de las longitudes.
:::

::::teorema{#contrazione-lunghezze titolo="Contracción de las longitudes"}
Un objeto de longitud propia $L_0$ se mueve con velocidad $v$ respecto a un sistema inercial $S$ en la dirección de su longitud. La longitud del objeto medida en $S$ es
$$
L = \frac{L_0}{\gamma} = L_0 \sqrt{1 - \frac{v^2}{c^2}} .
$$
Como $\gamma > 1$, la longitud medida en $S$ es menor que la longitud propia. Las dimensiones perpendiculares a la velocidad *no* cambian. Con $L_0 = 100\,\mathrm{m}$ y $v = 0{,}80\,c$ se tiene $\sqrt{1 - 0{,}64} = 0{,}60$ y, por tanto, $L = 60\,\mathrm{m}$.

:::dimostrazione
La idea es medir en ambos sistemas el tiempo que tarda el objeto en pasar por delante de un punto fijo $P$ de $S$. Los dos sucesos son el paso del extremo delantero del objeto por $P$ y el del extremo trasero por $P$.

En $S$ ambos sucesos ocurren en el mismo punto $P$, por lo que el intervalo entre ellos es un tiempo propio $\Delta t_0$. En ese tiempo, el objeto, cuya longitud es $L$ en $S$, avanza una distancia igual a su longitud, de modo que
$$
L = v\, \Delta t_0 .
$$
En el sistema $S'$ del objeto, el punto $P$ se mueve con velocidad $v$ en sentido opuesto y recorre toda la longitud propia $L_0$, desde la parte delantera hasta la trasera. Los dos sucesos ocurren en puntos distintos de $S'$ y están separados por el intervalo $\Delta t$, por lo que
$$
L_0 = v\, \Delta t .
$$
Por la **dilatación del tiempo**, $\Delta t = \gamma\, \Delta t_0$. Dividiendo miembro a miembro las dos igualdades se obtiene
$$
\frac{L}{L_0} = \frac{v\, \Delta t_0}{v\, \gamma\, \Delta t_0} = \frac{1}{\gamma} ,
$$
es decir, $L = \dfrac{L_0}{\gamma}$.
:::
::::

:::esempio{#muoni titolo="Los muones de los rayos cósmicos"}
Los **muones** son partículas inestables que se producen en las capas altas de la atmósfera al chocar los rayos cósmicos con las moléculas del aire. Un muon en reposo se desintegra con una **vida media** $\tau = 2{,}2\,\mu\mathrm{s}$. Esto significa que, según una ley experimental, de un grupo de muones en reposo, al cabo de un tiempo $t$ sobrevive una fracción $e^{-\frac{t}{\tau}}$. Consideremos muones producidos a $h = 6{,}0\,\mathrm{km}$ de altitud que descienden verticalmente con $v = 0{,}995\,c$, de modo que $\gamma \approx 10{,}0$.

- En el sistema de la Tierra el viaje dura $\Delta t = \dfrac{h}{v} = \dfrac{6000}{0{,}995 \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{s} \approx 20\,\mu\mathrm{s}$, unas $9$ vidas medias. Sin la dilatación del tiempo llegaría al suelo una fracción $e^{-9{,}1} \approx 1 \cdot 10^{-4}$ de los muones, aproximadamente uno de cada diez mil.
- Debido a la **dilatación del tiempo**, para los muones el viaje dura un tiempo propio $\Delta t_0 = \dfrac{\Delta t}{\gamma} \approx 2{,}0\,\mu\mathrm{s}$, inferior a una vida media. Por tanto, llega al suelo una fracción $e^{-\frac{2{,}0}{2{,}2}} \approx 0{,}40$.
- En el sistema de los muones, la Tierra se acerca a ellos con velocidad $v$. El espesor de la atmósfera que han de atravesar se contrae hasta $\dfrac{h}{\gamma} \approx 600\,\mathrm{m}$, distancia que se recorre en $\dfrac{600\,\mathrm{m}}{v} \approx 2{,}0\,\mu\mathrm{s}$. La **contracción de las longitudes** da, por tanto, el mismo resultado.

En efecto, a nivel del mar se mide un flujo de muones mucho mayor que el previsto sin la relatividad. Comparar los recuentos en altura y a nivel del suelo permite comprobar experimentalmente la dilatación del tiempo.
:::

## Transformaciones de Lorentz

:::teorema{#trasformazioni-lorentz titolo="Transformaciones de Lorentz"}
Si los sistemas $S$ y $S'$ se disponen como en las transformaciones de Galileo, un suceso que en $S$ tiene coordenadas $(x, y, z, t)$ tiene en $S'$ las coordenadas
$$
\begin{cases}
x' = \gamma \left( x - v t \right) \\[4pt]
y' = y \\[4pt]
z' = z \\[4pt]
t' = \gamma \left( t - \dfrac{v\, x}{c^2} \right)
\end{cases}
$$
Estas relaciones se llaman **transformaciones de Lorentz**. Son las únicas transformaciones lineales compatibles con los dos postulados de Einstein y se deducen de ellos, aunque aquí se omite la demostración. Las transformaciones inversas se obtienen intercambiando las coordenadas con prima y sin prima y cambiando el signo de $v$, porque $S$ se mueve respecto a $S'$ con velocidad $-v$. Por ejemplo, $x = \gamma \left( x' + v t' \right)$.

Las transformaciones permiten pasar las coordenadas de cualquier suceso de un sistema a otro. De ellas se deducen la dilatación del tiempo, la contracción de las longitudes y la relatividad de la simultaneidad. Por ejemplo, con $v = 0{,}60\,c$ y $\gamma = 1{,}25$, el suceso con $x = 3000\,\mathrm{m}$ y $t = 10\,\mu\mathrm{s}$ tiene en $S'$ las coordenadas
$$
x' = 1{,}25 \left( 3000 - 1{,}80 \cdot 10^{8} \cdot 1{,}0 \cdot 10^{-5} \right) \mathrm{m} = 1{,}25 \cdot 1200\,\mathrm{m} = 1500\,\mathrm{m} ,
$$
$$
t' = 1{,}25 \left( 1{,}0 \cdot 10^{-5} - \frac{0{,}60 \cdot 3000}{3{,}00 \cdot 10^{8}} \right) \mathrm{s} = 1{,}25 \cdot 4{,}0 \cdot 10^{-6}\,\mathrm{s} = 5{,}0\,\mu\mathrm{s} .
$$
:::

:::osservazione{#lorentz-intervalli titolo="Transformaciones de las diferencias de coordenadas"}
Las transformaciones de Lorentz son lineales, por lo que también se aplican a las diferencias de coordenadas entre dos sucesos, que se transforman en $\Delta x' = \gamma \left( \Delta x - v\, \Delta t \right)$ y $\Delta t' = \gamma \left( \Delta t - \dfrac{v\, \Delta x}{c^2} \right)$. Estas fórmulas permiten recuperar la relatividad de la simultaneidad y la dilatación del tiempo.

- Si dos sucesos son **simultáneos** en $S$, es decir, $\Delta t = 0$, y distan $\Delta x \neq 0$ entre sí, en $S'$ están separados por $\Delta t' = -\gamma\, \dfrac{v\, \Delta x}{c^2} \neq 0$, de modo que no son simultáneos. Con $v > 0$ y $\Delta x > 0$ se obtiene $\Delta t' < 0$. Por tanto, en $S'$ ocurre primero el suceso que se encuentra más adelantado a lo largo del eje $x$.
- Según la transformación inversa $\Delta t = \gamma \left( \Delta t' + \dfrac{v\, \Delta x'}{c^2} \right)$, dos sucesos que en $S'$ ocurren en el mismo punto, $\Delta x' = 0$, están separados en $S$ por $\Delta t = \gamma\, \Delta t'$. Es la dilatación del tiempo.

En el caso del vagón de Einstein, la longitud propia es $L_0 = \gamma \cdot 48\,\mathrm{m} = 60\,\mathrm{m}$. Las dos llegadas del destello, simultáneas en $S'$, están separadas en $S$ por $\Delta t = \gamma\, \dfrac{v\, L_0}{c^2} = 1{,}25 \cdot \dfrac{0{,}60 \cdot 60}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 1{,}5 \cdot 10^{-7}\,\mathrm{s}$, el mismo valor obtenido con las velocidades de acercamiento.
:::

:::osservazione{#limite-classico titolo="Límite clásico"}
Cuando $v \ll c$, es decir, cuando $v$ es mucho menor que $c$, el factor $\gamma$ es prácticamente igual a $1$ y el término $\dfrac{v\, x}{c^2}$ es despreciable. Así, las transformaciones de Lorentz se reducen a las transformaciones de Galileo $x' = x - vt$ y $t' = t$. Por tanto, la mecánica clásica es un caso límite de la relatividad especial, válido para velocidades pequeñas en comparación con la de la luz. Para un avión con $v = 300\,\mathrm{m/s}$ se tiene $\gamma - 1 \approx 5 \cdot 10^{-13}$ y, para un suceso a $x = 3000\,\mathrm{m}$, el término $\dfrac{v\, x}{c^2}$ vale $\dfrac{300 \cdot 3000}{9{,}00 \cdot 10^{16}}\,\mathrm{s} = 1{,}0 \cdot 10^{-11}\,\mathrm{s}$. Ningún cronómetro ordinario permite detectar correcciones tan pequeñas.
:::

## Composición relativista de velocidades

:::teorema{#composizione-velocita titolo="Composición relativista de velocidades"}
Un cuerpo se mueve a lo largo del eje $x$ con velocidad $u'$ respecto al sistema $S'$, que a su vez se mueve con velocidad $v$ respecto a $S$. La velocidad del cuerpo respecto a $S$ es
$$
u = \frac{u' + v}{1 + \dfrac{u'\, v}{c^2}} .
$$
La fórmula se deduce de las transformaciones inversas de Lorentz dividiendo $\Delta x = \gamma \left( \Delta x' + v\, \Delta t' \right)$ por $\Delta t = \gamma \left( \Delta t' + \dfrac{v\, \Delta x'}{c^2} \right)$ y, a continuación, el numerador y el denominador por $\Delta t'$. Las velocidades $u'$ y $v$ llevan signo, que es positivo en el sentido del eje $x$. Cuando $u' \ll c$ o $v \ll c$, el denominador es prácticamente igual a $1$ y se recupera la composición galileana $u = u' + v$.

Por ejemplo, una nave que se aleja de la Tierra a $v = 0{,}60\,c$ lanza hacia delante una sonda con velocidad $u' = 0{,}80\,c$ respecto a la nave. Respecto a la Tierra, la velocidad de la sonda es
$$
u = \frac{0{,}60\,c + 0{,}80\,c}{1 + 0{,}60 \cdot 0{,}80} = \frac{1{,}40\,c}{1{,}48} \approx 0{,}95\,c ,
$$
mientras que la composición galileana daría $1{,}40\,c$, una velocidad superior a la de la luz.

::grafico{f="(x+0.5)/(1+0.5*x);x+0.5" asintoti="y=1;y=-1" xmin=-1 xmax=1 ymin=-1 ymax=1.6 uguale=1 nomi="u′,u" legenda="u = \dfrac{u' + 0{,}5\,c}{1 + 0{,}5\,\frac{u'}{c}};u = u' + 0{,}5\,c" titolo="Velocidad $u$ respecto a $S$ en función de la velocidad $u'$ respecto a $S'$, ambas en unidades de $c$, para $v = 0{,}5\,c$. La composición relativista se mantiene entre $-c$ y $c$, mientras que la galileana supera $c$"}

:::

:::osservazione{#velocita-luce-composta titolo="Composición de la velocidad de la luz con otra velocidad"}
Si en $S'$ se propaga un rayo de luz con $u' = c$, la fórmula de composición da
$$
u = \frac{c + v}{1 + \dfrac{c\, v}{c^2}} = \frac{c + v}{1 + \dfrac{v}{c}} = \frac{c + v}{\dfrac{c + v}{c}} = c ,
$$
sea cual sea $v$. La ley de composición es, por tanto, coherente con el segundo postulado, según el cual la luz tiene velocidad $c$ en todos los sistemas inerciales. Además, si los módulos de $u'$ y $v$ son menores que $c$, el módulo de $u$ también es menor que $c$. Por tanto, $c$ es la velocidad límite de los cuerpos materiales, como se estudia en el tema de dinámica relativista. Por ejemplo, al componer dos velocidades de $0{,}90\,c$ en el mismo sentido se obtiene $\dfrac{1{,}80\,c}{1{,}81} \approx 0{,}994\,c$.
:::

## Intervalo invariante y diagramas de Minkowski

:::teorema{#intervallo-invariante titolo="Intervalo invariante"}
En $S$ dos sucesos están separados por un intervalo de tiempo $\Delta t$ y por una distancia $\Delta x$ a lo largo del eje $x$, con $\Delta y = \Delta z = 0$. La magnitud
$$
(\Delta s)^2 = (c\, \Delta t)^2 - (\Delta x)^2
$$
se llama **intervalo** entre los dos sucesos y tiene el mismo valor en todos los sistemas inerciales, es decir, $(c\, \Delta t')^2 - (\Delta x')^2 = (c\, \Delta t)^2 - (\Delta x)^2$. Esta igualdad se comprueba sustituyendo las transformaciones de Lorentz para las diferencias de coordenadas. Si la separación también tiene componentes a lo largo de $y$ y de $z$, se restan además $(\Delta y)^2$ y $(\Delta z)^2$.

El intervalo permite comparar las medidas de distintos observadores sin escribir las transformaciones. Por ejemplo, para dos sucesos con $\Delta x = 1200\,\mathrm{m}$ y $\Delta t = 5{,}0\,\mu\mathrm{s}$, es decir, $c\, \Delta t = 1500\,\mathrm{m}$, se obtiene $(\Delta s)^2 = \left( 1500^2 - 1200^2 \right) \mathrm{m^2} = 8{,}1 \cdot 10^{5}\,\mathrm{m^2}$. En un sistema $S'$ con $v = 0{,}60\,c$, las transformaciones dan $\Delta x' = 375\,\mathrm{m}$ y $c\, \Delta t' = 975\,\mathrm{m}$, y se comprueba que $975^2 - 375^2 = 8{,}1 \cdot 10^{5}$.
:::

:::definizione{#tipi-di-intervallo titolo="Intervalos de tipo temporal, espacial y luminoso"}
Según el signo del intervalo se distinguen tres casos.

- **Tipo temporal**, $(\Delta s)^2 > 0$. Un cuerpo que se mueve más despacio que la luz puede estar presente en ambos sucesos. Existe un sistema en el que los dos sucesos ocurren en el mismo punto. En él, el intervalo de tiempo que los separa es el tiempo propio $\Delta t_0 = \dfrac{\Delta s}{c}$.
- **Tipo luminoso**, $(\Delta s)^2 = 0$. Una señal luminosa que parte del primer suceso llega exactamente al lugar y en el instante del segundo.
- **Tipo espacial**, $(\Delta s)^2 < 0$. Ni siquiera la luz puede ir de un suceso al otro. Existe un sistema en el que los dos sucesos son simultáneos y en él la distancia entre ellos es $\sqrt{(\Delta x)^2 - (c\, \Delta t)^2}$.

El tipo de intervalo es el mismo en todos los sistemas inerciales, porque $(\Delta s)^2$ es invariante. En el ejemplo con $\Delta x = 1200\,\mathrm{m}$ y $c\, \Delta t = 1500\,\mathrm{m}$, el intervalo es de tipo temporal, con $\Delta s = 900\,\mathrm{m}$. Por tanto, existe un sistema en el que ambos sucesos ocurren en el mismo punto con una separación temporal de $\Delta t_0 = \dfrac{900}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 3{,}0\,\mu\mathrm{s}$.
:::

:::definizione{#diagramma-minkowski titolo="Diagrama de Minkowski y línea de universo"}
Un **diagrama de Minkowski** representa los sucesos de un sistema $S$ como puntos de un plano, con la coordenada $x$ en horizontal y la magnitud $ct$ en vertical, medidas en la misma unidad. La sucesión de los acontecimientos que constituyen la historia de un cuerpo forma una línea que se llama **línea de universo** del cuerpo.

- La línea de universo de un cuerpo en reposo en $S$ es una recta vertical.
- La línea de universo de un cuerpo que se mueve con velocidad constante $v$ es una recta con $ct = \dfrac{c}{v}\, x + \text{constante}$ que forma con el eje $ct$ un ángulo $\alpha$ tal que $\tan \alpha = \beta$.
- La línea de universo de un rayo de luz es una recta inclinada $45^\circ$, porque $\beta = 1$.

En el diagrama también se dibujan los ejes del sistema $S'$. El eje $ct'$ es la línea de universo del origen $O'$, es decir, la recta $ct = \dfrac{x}{\beta}$. El eje $x'$ está formado por los sucesos con $t' = 0$, es decir, con $t = \dfrac{v\, x}{c^2}$, y es la recta $ct = \beta x$. Los dos ejes son simétricos respecto a la línea de universo de la luz. Por ejemplo, con $\beta = 0{,}5$ el eje $ct'$ forma con el eje $ct$ un ángulo de unos $27^\circ$, porque $\tan \alpha = 0{,}5$. Las rectas paralelas al eje $x'$ unen sucesos simultáneos en $S'$ que en $S$ ocurren en instantes distintos. De este modo, el diagrama permite visualizar la relatividad de la simultaneidad.

::grafico{f="2*x;0.5*x" segmenti="0,0,4,4" punti="2,4,pieno,A" xmin=0 xmax=5 ymin=0 ymax=5 uguale=1 nomi="x,ct" etichette="2.15,4.8,ct′;4.3,1.8,x′;3.5,3.85,luz" legenda="ct = 2x;ct = 0{,}5\,x" titolo="Diagrama de Minkowski del sistema $S$ con los ejes del sistema $S'$ para $\beta = 0{,}5$. La línea de puntos a $45^\circ$ es la línea de universo de un rayo de luz y el suceso $A$ está en el eje $ct'$"}

:::

:::definizione{#cono-di-luce titolo="Cono de luz y causalidad"}
Las dos rectas $ct = x$ y $ct = -x$ que pasan por un suceso $O$ son las líneas de universo de los rayos de luz que pasan por $O$ y dividen el diagrama en tres regiones. Si se consideran también las direcciones $y$ y $z$, estas rectas generan una superficie cónica llamada **cono de luz** del suceso $O$.

- Los sucesos con $ct > |x|$ forman el **futuro** de $O$. Los separa de $O$ un intervalo de tipo temporal y son posteriores a $O$ en todos los sistemas inerciales.
- Los sucesos con $ct < -|x|$ forman el **pasado** de $O$ y son anteriores a $O$ en todos los sistemas inerciales.
- Los sucesos con $|ct| < |x|$ forman el **exterior del cono de luz**. Los separa de $O$ un intervalo de tipo espacial y su orden temporal respecto a $O$ depende del sistema de referencia.

Un suceso solo puede ser causa de otro si el segundo se encuentra en el futuro del primero o sobre su cono de luz, porque ninguna señal puede viajar más rápido que la luz. Por eso el orden entre causa y efecto es el mismo para todos los observadores. Por ejemplo, el suceso $B$ con $x = 3\,\mathrm{m}$ y $ct = 1\,\mathrm{m}$ está fuera del cono de luz del origen, porque $1 < 3$. Ninguna señal emitida desde el origen puede alcanzarlo.

::grafico{f="x;-x" area="4;abs(x);-4;4|-abs(x);-4;-4;4" punti="1,3,pieno,A;3,1,pieno,B;2,2,pieno,C" etichette="-1.1,3.5,futuro;-1.1,-3.5,pasado;-3.9,0.4,exterior;2.3,-0.6,exterior" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 nomi="x,ct" legenda="ct = x;ct = -x" titolo="Cono de luz del origen. El suceso $A$ está en el futuro (intervalo de tipo temporal), el suceso $B$ en el exterior del cono (tipo espacial) y el suceso $C$ sobre el cono (tipo luminoso)"}

:::

## Paradoja de los gemelos

:::osservazione{#paradosso-gemelli titolo="Paradoja de los gemelos"}
Dos gemelos tienen la misma edad. El primero se queda en la Tierra y el segundo parte en una nave hacia una estrella situada a $4{,}0$ años luz. Un **año luz** es la distancia que recorre la luz en un año. El segundo gemelo viaja a $v = 0{,}80\,c$ y, en cuanto llega, emprende el regreso con la misma rapidez. El tiempo y la velocidad del viaje se miden desde la Tierra, que se considera un sistema inercial.

- Para el gemelo que permanece en la Tierra, el viaje dura $\Delta t = \dfrac{2 \cdot 4{,}0\,\text{años luz}}{0{,}80\,c} = 10$ años.
- El gemelo viajero está presente en la partida, el cambio de sentido y el regreso, por lo que su reloj mide el tiempo propio de cada trayecto. Por la dilatación del tiempo, la duración total para él es de $\Delta t_0 = \dfrac{10\ \text{años}}{\gamma} = 10 \cdot 0{,}60\ \text{años} = 6{,}0$ años.

Al regreso, el gemelo viajero es, por tanto, $4{,}0$ años más joven. La **paradoja** surge al invertir el razonamiento. Para el viajero es la Tierra la que se mueve, por lo que debería ser el gemelo que se ha quedado en la Tierra el que envejeciera menos.
:::

:::osservazione{#gemelli-spiegazione titolo="Explicación a partir del cambio de sistema de referencia"}
La situación de los gemelos no es simétrica. El gemelo terrestre permanece todo el tiempo en el mismo sistema inercial. El viajero utiliza dos sistemas inerciales distintos, el de la ida y el de la vuelta. Al invertir el sentido del viaje cambia de sistema y experimenta una aceleración que puede percibir. La fórmula de la dilatación del tiempo se aplica a medidas realizadas en un sistema inercial. Por tanto, el cálculo correcto es el realizado en el sistema de la Tierra.

El diagrama de Minkowski del sistema de la Tierra, con $x$ y $ct$ en años luz, muestra lo que sucede. El valor de $ct$ en años luz coincide con el de $t$ en años. Las rectas discontinuas unen el cambio de sentido con los sucesos terrestres que el viajero considera simultáneos a él. En el sistema de la ida, la recta tiene pendiente $\beta$ y corta el eje $ct$ en $ct = 5{,}0 - 0{,}80 \cdot 4{,}0 = 1{,}8$ años luz, es decir, en el instante terrestre $t = 1{,}8$ años. En el sistema de la vuelta tiene pendiente $-\beta$ y lo corta en el instante $t = 5{,}0 + 3{,}2 = 8{,}2$ años. Cada trayecto dura para el viajero $3{,}0$ años. Durante cada trayecto, el viajero considera que el reloj de la Tierra marcha más despacio y calcula que marca un intervalo de $\dfrac{3{,}0\ \text{años}}{\gamma} = 1{,}8$ años. En cambio, al pasar de un sistema a otro, los instantes terrestres simultáneos al cambio de sentido pasan de $1{,}8$ a $8{,}2$ años. Al sumar $1{,}8 + 6{,}4 + 1{,}8 = 10$ años, el viajero obtiene también el tiempo medido en la Tierra.

::grafico{linee="0,0 4,5 0,10" segmenti="4,5,0,1.8;4,5,0,8.2" punti="4,5,pieno,G;0,1.8,pieno;0,8.2,pieno;0,10,pieno" etichette="0.2,1.4,1,8;0.2,7.7,8,2;2.35,2.2,ida;2.35,7.9,vuelta" xmin=-1 xmax=5 ymin=0 ymax=11 nomi="x,ct" legenda=0 titolo="Viaje del gemelo en el sistema de la Tierra, con $x$ y $ct$ en años luz. Los ejes tienen escalas distintas (un año luz en el eje $ct$ se dibuja más corto que en el eje $x$), por lo que las líneas de universo de la luz no aparecen inclinadas $45^\circ$. La línea de universo de la Tierra es el eje $ct$. Desde el cambio de sentido $G$, las rectas discontinuas llegan a los sucesos terrestres simultáneos a $G$ para el viajero en los trayectos de ida y vuelta"}

El efecto se ha comprobado con relojes atómicos transportados en aviones y comparados a su regreso con relojes que permanecieron en tierra, así como con partículas inestables que recorren órbitas cerradas en aceleradores.
:::
