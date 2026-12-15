---
titolo: Fuentes del campo magnético
sommario: Cómo producen las corrientes el campo magnético, desde la ley de Biot-Savart hasta los campos de hilos, espiras y arcos, la fuerza entre hilos paralelos y la definición del amperio, la ley de Ampère y sus aplicaciones al hilo, el cable coaxial, el solenoide y el toroide, el flujo del campo magnético y una breve introducción a los materiales magnéticos.
---

## Ley de Biot-Savart

En todo el tema las corrientes son estacionarias, los conductores se encuentran en el vacío, salvo al tratar los materiales magnéticos, y los hilos son filiformes, es decir, su sección es despreciable en comparación con las distancias consideradas.

:::richiamo{titolo="Producto vectorial"}
El producto vectorial $\vec{a} \times \vec{b}$ es el vector de módulo $a\,b\sin\varphi$, donde $\varphi \in [0, \pi]$ es el ángulo entre los dos vectores, perpendicular tanto a $\vec{a}$ como a $\vec{b}$ y orientado según la regla de la mano derecha. En particular, $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$. Véase el tema sobre vectores de Álgebra lineal.
:::

:::teorema{#legge-di-biot-savart titolo="Ley de Biot-Savart"}
Considérese un circuito filiforme recorrido por una corriente estacionaria $I$. Un tramo infinitesimal del hilo, representado por el vector $d\vec{l}$ tangente al hilo y orientado en el sentido de la corriente, produce en el punto $P$ el campo magnético
$$
d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l} \times \hat{r}}{r^2} ,
$$
donde $\vec{r}$ es el vector que va del tramo al punto $P$, $r$ es su módulo y $\hat{r}$ su vector unitario. El campo de todo el circuito se obtiene sumando todas las contribuciones
$$
\vec{B}(P) = \frac{\mu_0 I}{4\pi} \oint \frac{d\vec{l} \times \hat{r}}{r^2} .
$$
La constante $\mu_0 = 4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ es la **permeabilidad magnética del vacío**. La ley de Biot-Savart es una ley experimental, deducida en 1820 a partir de las medidas del campo producido por hilos de diversas formas, y proporciona el campo magnético de las corrientes del mismo modo que la ley de Coulomb proporciona el campo eléctrico de las cargas.

El módulo de la contribución es $dB = \dfrac{\mu_0}{4\pi}\,\dfrac{I\,dl\,\sin\varphi}{r^2}$, donde $\varphi$ es el ángulo entre $d\vec{l}$ y $\vec{r}$, y es nulo en los puntos alineados con el tramo. Por ejemplo, un tramo de longitud $1{,}0\,\mathrm{mm}$ de un hilo recorrido por una corriente $10\,\mathrm{A}$ produce, en un punto situado a $5{,}0\,\mathrm{cm}$ en dirección perpendicular al hilo, una contribución $dB = 10^{-7} \cdot \dfrac{10 \cdot 1{,}0 \cdot 10^{-3}}{(5{,}0 \cdot 10^{-2})^2}\,\mathrm{T} = 4{,}0 \cdot 10^{-7}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="4.200,3.000 4.192,3.038 4.170,3.070 4.138,3.092 4.100,3.100 4.062,3.092 4.030,3.070 4.008,3.038 4.000,3.000 4.008,2.962 4.030,2.930 4.062,2.908 4.100,2.900 4.138,2.908 4.170,2.930 4.192,2.962 4.200,3.000;4.030,2.930 4.170,3.070;4.030,3.070 4.170,2.930;0,-0.6 0,4.6" vettori="0,1.4,0,2.3;0,1.85,3.4,3.6,r" punti="3.4,3.6,pieno,P" etichette="-0.85,1.75,I dl;0.25,2.55,φ;4.35,2.85,dB" xmin=-1 xmax=5.2 ymin=-0.8 ymax=4.6 titolo="El tramo $d\vec{l}$ del hilo produce en $P$ la contribución $d\vec{B}$, perpendicular tanto a $d\vec{l}$ como a $\vec{r}$. En este caso entra en el plano del papel"}

:::

:::osservazione{#regola-mano-destra titolo="Dirección y sentido del campo"}
La contribución $d\vec{B}$ es perpendicular al plano que contiene $d\vec{l}$ y $\vec{r}$ y su sentido se obtiene con la **regla de la mano derecha**. Con el pulgar en el sentido de la corriente, los dedos curvados indican el sentido en que el campo gira alrededor del hilo. En las figuras, el símbolo $\odot$ indica un vector saliente del plano del papel y el símbolo $\otimes$ un vector entrante.

Una corriente estacionaria circula por un circuito cerrado, por lo que solo la integral extendida a todo el circuito tiene un significado medible. La contribución de una parte, por ejemplo, la de un tramo rectilíneo, debe sumarse a la del resto del circuito, o bien se puede despreciar la del resto si este se encuentra lejos.
:::

## Campo de un hilo rectilíneo

::::teorema{#campo-segmento-rettilineo titolo="Campo de un tramo rectilíneo"}
Considérense un tramo rectilíneo de un circuito, recorrido por una corriente $I$, y un punto $P$ situado a una distancia $d$ de la recta del tramo. Sea $H$ el pie de la perpendicular trazada desde $P$ a la recta y sea $s$ la coordenada a lo largo de la recta con origen en $H$ y orientada en el sentido de la corriente. El tramo va de $s_1$ a $s_2$, con $s_1 < s_2$. La contribución del tramo al campo en $P$ es perpendicular al plano que contiene el hilo y $P$, y tiene módulo
$$
B = \frac{\mu_0 I}{4\pi d} \left( \frac{s_2}{\sqrt{s_2^2 + d^2}} - \frac{s_1}{\sqrt{s_1^2 + d^2}} \right) = \frac{\mu_0 I}{4\pi d}\,(\sin\theta_2 - \sin\theta_1) ,
$$
donde $\theta_1$ y $\theta_2$ son los ángulos que forma $PH$ con las rectas que unen $P$ con los extremos, tomados como positivos en el lado hacia el que fluye la corriente y negativos en el lado opuesto.

La fórmula es útil para circuitos formados por tramos rectilíneos, como una espira cuadrada o rectangular, ya que el campo en un punto es la suma vectorial de las contribuciones de sus lados. Para un tramo de longitud $30\,\mathrm{cm}$ recorrido por una corriente $5{,}0\,\mathrm{A}$, en un punto situado a $d = 10\,\mathrm{cm}$ de su punto medio se tiene $s_2 = -s_1 = 0{,}15\,\mathrm{m}$, por lo que $B = \dfrac{10^{-7} \cdot 5{,}0}{0{,}10} \cdot 2 \cdot \dfrac{0{,}15}{\sqrt{0{,}15^2 + 0{,}10^2}}\,\mathrm{T} \approx 8{,}3 \cdot 10^{-6}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="0.853,2.200 0.845,2.239 0.823,2.273 0.789,2.295 0.750,2.303 0.711,2.295 0.677,2.273 0.655,2.239 0.647,2.200 0.655,2.161 0.677,2.127 0.711,2.105 0.750,2.097 0.789,2.105 0.823,2.127 0.845,2.161 0.853,2.200;-1.5,0 3.5,0" vettori="1.1,0,2.3,0,I" segmenti="0,2.2,-1.5,0;0,2.2,3.5,0;0,2.2,0,0" punti="0.750,2.200,pieno;0,2.2,pieno,P;0,0,pieno,H;-1.5,0,pieno;3.5,0,pieno" etichette="-0.62,1.3,θ₁;0.32,1.45,θ₂;-0.38,0.75,d;-1.75,-0.5,s₁;3.35,-0.5,s₂;0.95,2.05,B" xmin=-2.2 xmax=4.2 ymin=-0.9 ymax=2.8 titolo="Tramo rectilíneo de $s_1$ a $s_2$ y punto $P$ a una distancia $d$. Con la corriente hacia la derecha, el campo en $P$ sale del plano del papel"}

:::dimostrazione
Se eligen el eje $x$ a lo largo del hilo, con origen en $H$ y orientado en el sentido de la corriente, y el eje $y$ hacia $P$, de modo que $P = (0, d)$. El tramo infinitesimal en la posición $s$ es $d\vec{l} = ds\,\hat{\imath}$ y el vector que va del tramo a $P$ es $\vec{r} = -s\,\hat{\imath} + d\,\hat{\jmath}$, de módulo $\sqrt{s^2 + d^2}$. Puesto que $\hat{\imath} \times \hat{\imath} = \vec{0}$ y $\hat{\imath} \times \hat{\jmath} = \hat{k}$,
$$
d\vec{l} \times \vec{r} = d\,ds\,\hat{k} ,
\qquad
d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l} \times \vec{r}}{r^3} = \frac{\mu_0 I}{4\pi}\,\frac{d\,ds}{(s^2 + d^2)^{\frac{3}{2}}}\,\hat{k} .
$$
Todas las contribuciones tienen, por tanto, la dirección y el sentido de $\hat{k}$ y sus módulos se suman. Con la sustitución $s = d\tan u$ se tiene $ds = \dfrac{d}{\cos^2 u}\,du$ y $(s^2 + d^2)^{\frac{3}{2}} = \dfrac{d^3}{\cos^3 u}$, por lo que
$$
\int \frac{d\,ds}{(s^2 + d^2)^{\frac{3}{2}}} = \frac{1}{d} \int \cos u\,du = \frac{\sin u}{d} = \frac{s}{d\sqrt{s^2 + d^2}} + c .
$$
Al evaluar la primitiva entre $s_1$ y $s_2$ se obtiene la tesis. Por último, $\dfrac{s_i}{\sqrt{s_i^2 + d^2}} = \sin\theta_i$, porque $s_i$ es el cateto opuesto a $\theta_i$ en el triángulo rectángulo de cateto $PH = d$.
:::
::::

::::teorema{#campo-filo-rettilineo titolo="Campo de un hilo rectilíneo infinito"}
Un hilo rectilíneo infinito recorrido por una corriente $I$ produce, a una distancia $d$ del hilo, un campo de módulo
$$
B = \frac{\mu_0 I}{2\pi d} .
$$
Las líneas de campo son circunferencias centradas en el hilo, situadas en planos perpendiculares al hilo y recorridas en el sentido dado por la regla de la mano derecha. Un hilo **semiinfinito** que termina en el pie $H$ de la perpendicular trazada desde $P$ produce en $P$ un campo de módulo $\dfrac{\mu_0 I}{4\pi d}$, la mitad del anterior.

El hilo infinito es el modelo de un hilo rectilíneo largo para los puntos cuya distancia al hilo es pequeña en comparación con la distancia a sus extremos y al resto del circuito. Un hilo recorrido por una corriente $10\,\mathrm{A}$ produce a $2{,}0\,\mathrm{cm}$ un campo $B = \dfrac{4\pi \cdot 10^{-7} \cdot 10}{2\pi \cdot 0{,}020}\,\mathrm{T} = 1{,}0 \cdot 10^{-4}\,\mathrm{T}$, del mismo orden de magnitud que el campo magnético terrestre, cuyo valor es varias veces $10^{-5}\,\mathrm{T}$.

::grafico{punti="0.000,0.000,pieno" assi=0 uguale=1 unicolore=1 linee="0.116,0.000 0.107,0.044 0.082,0.082 0.044,0.107 0.000,0.116 -0.044,0.107 -0.082,0.082 -0.107,0.044 -0.116,0.000 -0.107,-0.044 -0.082,-0.082 -0.044,-0.107 -0.000,-0.116 0.044,-0.107 0.082,-0.082 0.107,-0.044 0.116,-0.000;1.00,0.00 0.98,0.17 0.94,0.34 0.87,0.50 0.77,0.64 0.64,0.77 0.50,0.87 0.34,0.94 0.17,0.98 0.00,1.00 -0.17,0.98 -0.34,0.94 -0.50,0.87 -0.64,0.77 -0.77,0.64 -0.87,0.50 -0.94,0.34 -0.98,0.17 -1.00,0.00 -0.98,-0.17 -0.94,-0.34 -0.87,-0.50 -0.77,-0.64 -0.64,-0.77 -0.50,-0.87 -0.34,-0.94 -0.17,-0.98 -0.00,-1.00 0.17,-0.98 0.34,-0.94 0.50,-0.87 0.64,-0.77 0.77,-0.64 0.87,-0.50 0.94,-0.34 0.98,-0.17 1.00,-0.00;2.00,0.00 1.97,0.35 1.88,0.68 1.73,1.00 1.53,1.29 1.29,1.53 1.00,1.73 0.68,1.88 0.35,1.97 0.00,2.00 -0.35,1.97 -0.68,1.88 -1.00,1.73 -1.29,1.53 -1.53,1.29 -1.73,1.00 -1.88,0.68 -1.97,0.35 -2.00,0.00 -1.97,-0.35 -1.88,-0.68 -1.73,-1.00 -1.53,-1.29 -1.29,-1.53 -1.00,-1.73 -0.68,-1.88 -0.35,-1.97 -0.00,-2.00 0.35,-1.97 0.68,-1.88 1.00,-1.73 1.29,-1.53 1.53,-1.29 1.73,-1.00 1.88,-0.68 1.97,-0.35 2.00,-0.00;3.00,0.00 2.95,0.52 2.82,1.03 2.60,1.50 2.30,1.93 1.93,2.30 1.50,2.60 1.03,2.82 0.52,2.95 0.00,3.00 -0.52,2.95 -1.03,2.82 -1.50,2.60 -1.93,2.30 -2.30,1.93 -2.60,1.50 -2.82,1.03 -2.95,0.52 -3.00,0.00 -2.95,-0.52 -2.82,-1.03 -2.60,-1.50 -2.30,-1.93 -1.93,-2.30 -1.50,-2.60 -1.03,-2.82 -0.52,-2.95 -0.00,-3.00 0.52,-2.95 1.03,-2.82 1.50,-2.60 1.93,-2.30 2.30,-1.93 2.60,-1.50 2.82,-1.03 2.95,-0.52 3.00,-0.00" vettori="2,0,2,1.15,B;0,3,-1.15,3;-1,0,-1,-0.75;0,-2,1.15,-2" segmenti="0,0,2,0" etichette="0.22,0.3,I;0.95,-0.42,d" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Las líneas de campo de un hilo infinito recorrido por una corriente $I$ saliente del plano del papel son circunferencias concéntricas recorridas en sentido antihorario, con $B = \dfrac{\mu_0 I}{2\pi d}$"}

:::dimostrazione
Se aplica el teorema sobre el campo de un tramo rectilíneo. Para el hilo infinito $s_1 \to -\infty$ y $s_2 \to +\infty$, por lo que $\sin\theta_1 \to -1$ y $\sin\theta_2 \to 1$, y
$$
B = \frac{\mu_0 I}{4\pi d}\,\bigl(1 - (-1)\bigr) = \frac{\mu_0 I}{2\pi d} .
$$
Para el hilo semiinfinito que termina en $H$ se tiene $s_1 = 0$ y $s_2 \to +\infty$, o bien $s_1 \to -\infty$ y $s_2 = 0$. En ambos casos la diferencia de los senos vale $1$ y $B = \dfrac{\mu_0 I}{4\pi d}$.
:::
::::

## Campo de una espira y de un arco

::::teorema{#campo-spira-asse titolo="Campo de una espira circular en su eje"}
Considérense una espira circular de radio $R$ recorrida por una corriente $I$ y un punto $P$ de su eje situado a una distancia $z$ del centro. El campo en $P$ está dirigido a lo largo del eje y tiene módulo
$$
B = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{\frac{3}{2}}} ,
$$
con el sentido dado por la regla de la mano derecha. Con los dedos curvados en el sentido de la corriente, el pulgar indica el sentido del campo. En el centro de la espira, es decir, para $z = 0$, el campo vale
$$
B = \frac{\mu_0 I}{2R} .
$$
Una bobina plana de $N$ espiras superpuestas produce un campo $N$ veces mayor. Para una espira de radio $10\,\mathrm{cm}$ recorrida por una corriente $5{,}0\,\mathrm{A}$, el campo en el centro es $\dfrac{4\pi \cdot 10^{-7} \cdot 5{,}0}{2 \cdot 0{,}10}\,\mathrm{T} \approx 3{,}1 \cdot 10^{-5}\,\mathrm{T}$. En el punto del eje con $z = R$ el denominador aumenta en un factor $2^{\frac{3}{2}} \approx 2{,}83$ y el campo disminuye hasta unos $1{,}1 \cdot 10^{-5}\,\mathrm{T}$.

::grafico{linee="0.129,2.300 0.119,2.349 0.091,2.391 0.049,2.419 0.000,2.429 -0.049,2.419 -0.091,2.391 -0.119,2.349 -0.129,2.300 -0.119,2.251 -0.091,2.209 -0.049,2.181 -0.000,2.171 0.049,2.181 0.091,2.209 0.119,2.251 0.129,2.300;0.129,-2.300 0.119,-2.251 0.091,-2.209 0.049,-2.181 0.000,-2.171 -0.049,-2.181 -0.091,-2.209 -0.119,-2.251 -0.129,-2.300 -0.119,-2.349 -0.091,-2.391 -0.049,-2.419 -0.000,-2.429 0.049,-2.419 0.091,-2.391 0.119,-2.349 0.129,-2.300;-0.091,-2.391 0.091,-2.209;-0.091,-2.209 0.091,-2.391" assi=0 uguale=1 curve="0.45*cos(t),2*sin(t),0,6.29" segmenti="-1.2,0,5.9,0;0,0,0,2" vettori="0,2,4,0,r;4,0,4.6,1.2,dB;4,0,5.2,0,B;4,0,4.6,-1.2,dB" punti="0.000,2.300,pieno;4,0,pieno,P;0,0,pieno" etichette="-0.45,1.0,R;1.9,-0.45,z;5.95,-0.4,eje" xmin=-1.4 xmax=6.6 ymin=-2.7 ymax=2.7 titolo="Espira vista de canto. Las contribuciones $d\vec{B}$ de dos tramos opuestos tienen componentes perpendiculares al eje de sentidos opuestos y queda la componente a lo largo del eje"}

:::dimostrazione
Se toma el eje $z$ a lo largo del eje de la espira. Cada tramo $d\vec{l}$ de la espira es tangente a la circunferencia y, por tanto, perpendicular al vector $\vec{r}$ que va del tramo a $P$ y que tiene módulo $r = \sqrt{R^2 + z^2}$. Por ello, la contribución tiene módulo
$$
dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl}{R^2 + z^2}
$$
y es perpendicular a $\vec{r}$, en el plano que contiene el eje y el punto de la espira donde se encuentra el elemento de corriente. El tramo diametralmente opuesto da una contribución del mismo módulo con la componente perpendicular al eje de sentido opuesto. Por tanto, las componentes perpendiculares al eje se anulan por parejas y queda la componente a lo largo del eje. Puesto que $d\vec{B}$ es perpendicular a $\vec{r}$, el ángulo entre $d\vec{B}$ y el eje es igual al ángulo entre $\vec{r}$ y el radio de la espira, cuyo coseno es $\dfrac{R}{r}$. Al sumar sobre toda la circunferencia, de longitud $2\pi R$,
$$
B = \oint \frac{\mu_0 I\,dl}{4\pi\,r^2}\,\frac{R}{r} = \frac{\mu_0 I R}{4\pi\,(R^2 + z^2)^{\frac{3}{2}}}\,2\pi R = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#campo-arco titolo="Campo en el centro de un arco de circunferencia"}
Un arco de circunferencia de radio $R$ y amplitud angular $\varphi$, medida en radianes, recorrido por una corriente $I$, produce en el centro $C$ de la circunferencia un campo perpendicular al plano del arco, de módulo
$$
B = \frac{\mu_0 I \varphi}{4\pi R} .
$$
Para $\varphi = 2\pi$ se recupera el campo en el centro de la espira. Los tramos rectilíneos radiales, es decir, alineados con el centro, no contribuyen al campo en $C$ porque en ellos $d\vec{l}$ es paralelo a $\vec{r}$ y el producto vectorial es nulo. Por tanto, el teorema proporciona el campo en el centro de circuitos formados por arcos y radios. Un circuito en forma de cuarto de círculo de radio $4{,}0\,\mathrm{cm}$, recorrido por una corriente $6{,}0\,\mathrm{A}$, produce en el centro el campo del arco, $B = \dfrac{\mu_0 I}{8R} = \dfrac{4\pi \cdot 10^{-7} \cdot 6{,}0}{8 \cdot 0{,}040}\,\mathrm{T} \approx 2{,}4 \cdot 10^{-5}\,\mathrm{T}$.

:::dimostrazione
Para cada tramo del arco, el vector $\vec{r}$ que va del tramo a $C$ está dirigido a lo largo del radio y tiene módulo $R$, mientras que $d\vec{l}$ es tangente. Por tanto, $|d\vec{l} \times \hat{r}| = dl$ y todas las contribuciones son perpendiculares al plano del arco y tienen el mismo sentido. Al sumar los módulos a lo largo del arco, de longitud $R\varphi$,
$$
B = \frac{\mu_0 I}{4\pi R^2} \int_{\text{arco}} dl = \frac{\mu_0 I}{4\pi R^2}\,R\varphi = \frac{\mu_0 I \varphi}{4\pi R} .
$$
:::
::::

:::osservazione{#spira-dipolo-magnetico titolo="La espira como dipolo magnético"}
A gran distancia de la espira, es decir, para $z \gg R$, se tiene $(R^2 + z^2)^{\frac{3}{2}} \approx z^3$ y el campo en el eje se convierte en
$$
B \approx \frac{\mu_0 I R^2}{2 z^3} = \frac{\mu_0\,\mu}{2\pi z^3} ,
$$
donde $\mu = I\pi R^2$ es el módulo del **momento magnético** $\vec{\mu} = I A\,\hat{n}$ de la espira, introducido en el tema sobre el campo magnético y la fuerza de Lorentz. La expresión tiene la misma forma que la del campo eléctrico en el eje de un dipolo, $E = \dfrac{p}{2\pi\varepsilon_0 z^3}$. Por eso una espira pequeña se denomina **dipolo magnético** y, a gran distancia, sus líneas de campo tienen la misma forma que las de un dipolo eléctrico y las de un imán pequeño.
:::

## Fuerza entre hilos paralelos y definición del amperio

:::richiamo{titolo="Fuerza magnética sobre un hilo rectilíneo"}
Un tramo rectilíneo de hilo de longitud $\ell$, recorrido por una corriente $I$ e inmerso en un campo magnético uniforme $\vec{B}$, experimenta la fuerza $\vec{F} = I\,\vec{\ell} \times \vec{B}$, donde $\vec{\ell}$ tiene módulo $\ell$ y el sentido de la corriente. Véase el tema sobre el campo magnético y la fuerza de Lorentz.
:::

::::teorema{#forza-tra-fili-paralleli titolo="Fuerza entre dos hilos paralelos"}
Considérense dos hilos rectilíneos infinitos y paralelos, separados por una distancia $d$ en el vacío, por los que circulan las corrientes $I_1$ e $I_2$. Sobre cada tramo de longitud $\ell$ de cada hilo actúa una fuerza perpendicular a los hilos, en el plano de ambos hilos, de módulo
$$
F = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
La fuerza es **atractiva** si las corrientes tienen el mismo sentido y **repulsiva** si tienen sentidos opuestos. Las fuerzas sobre los dos hilos son opuestas, de acuerdo con la tercera ley de Newton. La fuerza por unidad de longitud $\dfrac{F}{\ell}$ no depende de la longitud del tramo. Dos hilos separados por una distancia $1\,\mathrm{m}$, ambos recorridos por una corriente $1\,\mathrm{A}$, se atraen con una fuerza de $2 \cdot 10^{-7}\,\mathrm{N}$ por cada metro de longitud.

::grafico{assi=0 uguale=1 linee="3.537,3.000 3.530,3.033 3.511,3.061 3.483,3.080 3.450,3.087 3.417,3.080 3.389,3.061 3.370,3.033 3.363,3.000 3.370,2.967 3.389,2.939 3.417,2.920 3.450,2.913 3.483,2.920 3.511,2.939 3.530,2.967 3.537,3.000;3.389,2.939 3.511,3.061;3.389,3.061 3.511,2.939;0,0 0,4;3,0 3,4" vettori="0,0.4,0,1.4,I₁;3,0.4,3,1.4,I₂;0,2.4,0.95,2.4,F;3,2.4,2.05,2.4,F" segmenti="0,3.6,3,3.6" punti="0,2.4,pieno;3,2.4,pieno" etichette="1.42,3.75,d;3.65,2.85,B₁" xmin=-1 xmax=4.4 ymin=-0.3 ymax=4.2 titolo="Dos hilos paralelos con corrientes del mismo sentido. El campo $\vec{B}_1$ del primer hilo entra en el plano del papel en la posición del segundo y las fuerzas son atractivas"}

:::dimostrazione
Se coloca el hilo $1$ a lo largo del eje $z$, con la corriente $I_1$ hacia $+\hat{k}$, y el hilo $2$ en el plano $xz$ a una distancia $d$, en el punto de abscisa $x = d$. Por el teorema sobre el campo de un hilo rectilíneo infinito, en los puntos del hilo $2$ el campo del hilo $1$ tiene módulo $B_1 = \dfrac{\mu_0 I_1}{2\pi d}$. Por la regla de la mano derecha, su sentido es el de $+\hat{\jmath}$ y es el mismo a lo largo de todo el hilo $2$. Así pues, el campo es uniforme a lo largo del hilo $2$ y, por la expresión de la fuerza magnética sobre un hilo rectilíneo, si $I_2$ tiene el mismo sentido que $I_1$,
$$
\vec{F}_2 = I_2\,\ell\,\hat{k} \times B_1\,\hat{\jmath} = -\frac{\mu_0 I_1 I_2\,\ell}{2\pi d}\,\hat{\imath} .
$$
La fuerza está dirigida hacia el hilo $1$, es decir, es atractiva. Si $I_2$ tiene sentido opuesto, $\vec{\ell}$ cambia de sentido y con él la fuerza, que pasa a ser repulsiva.
:::
::::

:::definizione{#definizione-ampere titolo="Definición del amperio"}
Hasta 2019, el **amperio** se definía mediante la fuerza entre hilos paralelos. Era la intensidad de la corriente constante que, mantenida en dos conductores rectilíneos paralelos, de longitud infinita y sección despreciable, situados a una distancia de $1\,\mathrm{m}$ en el vacío, producía entre ellos una fuerza de $2 \cdot 10^{-7}\,\mathrm{N}$ por metro de longitud.

Desde 2019, el Sistema Internacional fija el valor exacto de la carga elemental, $e = 1{,}602176634 \cdot 10^{-19}\,\mathrm{C}$, y el amperio corresponde al paso de $\dfrac{1}{1{,}602176634 \cdot 10^{-19}}$ cargas elementales por segundo. Desde entonces, $\mu_0$ es una magnitud medida que difiere de $4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ en menos de una parte por cada mil millones, y en los cálculos se utiliza este último valor.
:::

## Ley de Ampère

:::richiamo{titolo="Circulación de un campo vectorial"}
La **circulación** de un campo vectorial $\vec{F}$ a lo largo de una curva cerrada orientada $\gamma$ es la integral de línea $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l}$, donde $d\vec{l}$ es el desplazamiento infinitesimal a lo largo de la curva en el sentido elegido. Si $\vec{F}$ es tangente a la curva y tiene módulo constante $F$ a lo largo de ella, la circulación vale $F$ multiplicado por la longitud de la curva. Véase el tema sobre curvas e integrales de línea de Cálculo II.
:::

:::teorema{#legge-di-ampere titolo="Ley de Ampère"}
Considérense un sistema de corrientes estacionarias en el vacío y una curva cerrada orientada $\gamma$. La circulación del campo magnético a lo largo de $\gamma$ es
$$
\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, I_{\text{conc}} ,
$$
donde $I_{\text{conc}}$ es la **corriente encerrada** por $\gamma$, es decir, la suma algebraica de las corrientes que atraviesan una superficie cuyo borde es $\gamma$. La ley se deduce de la ley de Biot-Savart para corrientes estacionarias. La demostración general requiere el cálculo vectorial y se omite, mientras que en el caso de un hilo rectilíneo infinito la ley se comprueba mediante el cálculo directo de la circulación.

La circulación de $\vec{B}$ a lo largo de una curva que encierra una corriente es distinta de cero, de modo que el campo magnético **no es conservativo** y no admite un potencial como el del campo electrostático. En distribuciones con un alto grado de simetría, la ley permite obtener el campo. Si a lo largo de una curva $\vec{B}$ es tangente y de módulo constante, la circulación es $B$ multiplicado por la longitud de la curva.
:::

:::osservazione{#corrente-concatenata titolo="Signo de las corrientes encerradas"}
El sentido en que se recorre $\gamma$ fija la orientación de la superficie cuyo borde es $\gamma$ mediante la regla de la mano derecha. Con los dedos curvados en el sentido del recorrido, el pulgar indica el sentido de la normal. Las corrientes que atraviesan la superficie en el sentido de la normal se cuentan como positivas y las que lo hacen en sentido opuesto como negativas. Las corrientes que no atraviesan la superficie no contribuyen, aunque su campo actúe a lo largo de $\gamma$.

::grafico{punti="-1.200,0.400,pieno;4.400,1.600,pieno" linee="-1.055,0.400 -1.066,0.455 -1.098,0.502 -1.145,0.534 -1.200,0.545 -1.255,0.534 -1.302,0.502 -1.334,0.455 -1.345,0.400 -1.334,0.345 -1.302,0.298 -1.255,0.266 -1.200,0.255 -1.145,0.266 -1.098,0.298 -1.066,0.345 -1.055,0.400;1.145,-0.500 1.134,-0.445 1.102,-0.398 1.055,-0.366 1.000,-0.355 0.945,-0.366 0.898,-0.398 0.866,-0.445 0.855,-0.500 0.866,-0.555 0.898,-0.602 0.945,-0.634 1.000,-0.645 1.055,-0.634 1.102,-0.602 1.134,-0.555 1.145,-0.500;0.898,-0.602 1.102,-0.398;0.898,-0.398 1.102,-0.602;4.545,1.600 4.534,1.655 4.502,1.702 4.455,1.734 4.400,1.745 4.345,1.734 4.298,1.702 4.266,1.655 4.255,1.600 4.266,1.545 4.298,1.498 4.345,1.466 4.400,1.455 4.455,1.466 4.502,1.498 4.534,1.545 4.545,1.600" assi=0 uguale=1 curve="3*cos(t)+0.4*cos(2*t),2*sin(t)+0.3*sin(3*t),0,6.29" vettori="-0.1,1.7,-0.95,1.7" etichette="-0.95,0.55,I₁;1.25,-0.35,I₂;4.65,1.75,I₃;2.55,1.95,γ" xmin=-3.6 xmax=5.4 ymin=-2.5 ymax=2.5 titolo="La curva $\gamma$, recorrida en sentido antihorario, tiene la normal saliente del plano del papel. La corriente encerrada es $I_1 - I_2$ e $I_3$ no contribuye"}

:::

:::esempio{titolo="Circulación alrededor de un hilo rectilíneo"}
Considérense un hilo rectilíneo infinito recorrido por una corriente $I$ y una curva cerrada $\gamma$ cualquiera en un plano perpendicular al hilo, descrita en coordenadas polares $(r, \phi)$ con el polo sobre el hilo. El campo es tangente a las circunferencias centradas en el hilo y tiene módulo $\dfrac{\mu_0 I}{2\pi r}$. El desplazamiento $d\vec{l}$ tiene una componente $r\,d\phi$ en esa dirección, por lo que
$$
\vec{B} \cdot d\vec{l} = \frac{\mu_0 I}{2\pi r}\,r\,d\phi = \frac{\mu_0 I}{2\pi}\,d\phi .
$$
Si $\gamma$ da una vuelta alrededor del hilo, el ángulo $\phi$ aumenta en $2\pi$ y la circulación vale $\mu_0 I$, sea cual sea la forma de la curva. Si $\gamma$ no rodea el hilo, el ángulo $\phi$ vuelve al valor inicial sin completar la vuelta y la circulación es nula. En ambos casos se cumple la ley de Ampère.
:::

:::osservazione{#ampere-forma-locale titolo="Forma local y límites de validez"}
Al aplicar el teorema de Stokes a la circulación y expresar la corriente encerrada como flujo de la densidad de corriente $\vec{J}$, la ley de Ampère adopta la forma local
$$
\nabla \times \vec{B} = \mu_0 \vec{J} .
$$
Para el teorema de Stokes, véase el tema sobre superficies, flujos y teoremas de Gauss y Stokes de Cálculo II. La ley es válida para corrientes estacionarias. Cuando las corrientes y los campos varían con el tiempo, hay que completarla con la corriente de desplazamiento, como se explica en el tema sobre las ecuaciones de Maxwell y las ondas electromagnéticas.
:::

## Aplicaciones de la ley de Ampère

::::teorema{#campo-filo-spesso titolo="Campo de un hilo cilíndrico"}
Un hilo rectilíneo infinito de sección circular de radio $R$, recorrido por una corriente $I$ distribuida uniformemente en la sección, produce a una distancia $r$ del eje un campo tangente a las circunferencias coaxiales, de módulo
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi R^2} & 0 \leq r \leq R \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & r \geq R
\end{cases}
$$
En el exterior, el hilo produce el mismo campo que un hilo de sección despreciable situado a lo largo del eje. En el interior, el campo crece linealmente con $r$, es nulo en el eje y máximo en la superficie. Un hilo de radio $1{,}0\,\mathrm{mm}$ recorrido por una corriente $20\,\mathrm{A}$ tiene en su superficie un campo $B = \dfrac{2 \cdot 10^{-7} \cdot 20}{1{,}0 \cdot 10^{-3}}\,\mathrm{T} = 4{,}0 \cdot 10^{-3}\,\mathrm{T}$.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" legenda="B(r)" nomi="r,B" xmin=0 xmax=4.3 ymin=0 ymax=1.3 titolo="Campo de un hilo cilíndrico en función de la distancia al eje, con $r$ en unidades de $R$ y $B$ en unidades de $\dfrac{\mu_0 I}{2\pi R}$. La gráfica es una recta en el interior y una hipérbola en el exterior"}

:::dimostrazione
Por la ley de Biot-Savart, cada contribución $d\vec{B}$ es perpendicular a $d\vec{l}$, que es paralelo al eje, por lo que el campo no tiene componente a lo largo del eje. La componente radial es nula por la ley de Gauss para el campo magnético aplicada a un cilindro coaxial. Las bases no contribuyen al flujo porque el campo no tiene componente axial, mientras que, por simetría, la componente radial tendría el mismo valor y el mismo signo en toda la superficie lateral y el flujo saliente sería distinto de cero. Por tanto, el campo es tangente a las circunferencias coaxiales y, por la simetría de rotación, su módulo solo depende de $r$.

Se aplica la ley de Ampère a la circunferencia coaxial de radio $r$, recorrida en el sentido que corresponde al de la corriente según la regla de la mano derecha. La circulación vale $B(r)\,2\pi r$. Si $r \geq R$, la circunferencia encierra toda la corriente $I$, por lo que $B\,2\pi r = \mu_0 I$. Si $r < R$, la corriente se distribuye uniformemente en la sección, de modo que la corriente encerrada es la fracción $\dfrac{\pi r^2}{\pi R^2}$ de la corriente total y
$$
B\,2\pi r = \mu_0 I\,\frac{r^2}{R^2}
\quad\Longrightarrow\quad
B = \frac{\mu_0 I\, r}{2\pi R^2} .
$$
:::
::::

::::teorema{#campo-cavo-coassiale titolo="Campo de un cable coaxial"}
Un cable coaxial infinito está formado por un conductor cilíndrico interior de radio $a$ y un conductor exterior en forma de cilindro hueco coaxial, de radios $b$ y $c$, donde $a < b < c$. Por los dos conductores circula la misma corriente $I$ en sentidos opuestos, distribuida uniformemente en sus respectivas secciones. El campo es tangente a las circunferencias coaxiales y su módulo vale
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi a^2} & 0 \leq r \leq a \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & a \leq r \leq b \\[10pt]
\dfrac{\mu_0 I}{2\pi r}\,\dfrac{c^2 - r^2}{c^2 - b^2} & b \leq r \leq c \\[10pt]
0 & r \geq c
\end{cases}
$$
En el exterior del cable el campo es nulo porque las dos corrientes se compensan. Por eso el cable coaxial transporta corriente sin producir un campo magnético en el exterior.

:::dimostrazione
La distribución presenta la misma simetría que la del hilo cilíndrico, por lo que el campo es tangente a las circunferencias coaxiales y solo depende de $r$. Al aplicar la ley de Ampère a la circunferencia de radio $r$ se tiene $B\,2\pi r = \mu_0 I_{\text{conc}}(r)$ y queda por calcular la corriente encerrada, tomando como positiva la corriente del conductor interior.

- Para $r \leq a$, la circunferencia encierra la fracción $\dfrac{r^2}{a^2}$ de la corriente interior, como en el hilo cilíndrico.
- Para $a \leq r \leq b$, encierra toda la corriente interior, $I_{\text{conc}} = I$.
- Para $b \leq r \leq c$, encierra la corriente interior y la parte de la corriente exterior que atraviesa la corona circular comprendida entre $b$ y $r$. Puesto que la corriente exterior se distribuye uniformemente, esa parte vale $I\,\dfrac{r^2 - b^2}{c^2 - b^2}$ e $I_{\text{conc}} = I - I\,\dfrac{r^2 - b^2}{c^2 - b^2} = I\,\dfrac{c^2 - r^2}{c^2 - b^2}$.
- Para $r \geq c$ se tiene $I_{\text{conc}} = I - I = 0$.

Al dividir entre $2\pi r$ se obtienen las cuatro expresiones.
:::
::::

## Solenoide y toroide

::::teorema{#campo-solenoide titolo="Campo de un solenoide ideal"}
Un **solenoide** es un hilo arrollado en hélice sobre un cilindro, con las espiras muy juntas. Considérese un solenoide ideal, es decir, infinitamente largo y con las espiras tan juntas que equivalen a una corriente distribuida sobre la superficie lateral, con $n$ espiras por unidad de longitud recorridas por una corriente $I$. En el interior, el campo es **uniforme**, paralelo al eje, de módulo
$$
B = \mu_0\, n I ,
$$
y en el exterior es nulo. El sentido se obtiene con la regla de la mano derecha, con los dedos curvados en el sentido de la corriente en las espiras. El modelo describe bien un solenoide real de longitud mucho mayor que el radio en puntos alejados de los extremos. Un solenoide con $1000$ espiras por metro recorrido por una corriente $2{,}0\,\mathrm{A}$ tiene en su interior $B = 4\pi \cdot 10^{-7} \cdot 1000 \cdot 2{,}0\,\mathrm{T} \approx 2{,}5 \cdot 10^{-3}\,\mathrm{T}$. Para un solenoide de longitud $\ell$ con $N$ espiras se tiene $n = \dfrac{N}{\ell}$.

::grafico{punti="0.250,1.000,pieno;0.750,1.000,pieno;1.250,1.000,pieno;1.750,1.000,pieno;2.250,1.000,pieno;2.750,1.000,pieno;3.250,1.000,pieno;3.750,1.000,pieno;4.250,1.000,pieno;4.750,1.000,pieno;5.250,1.000,pieno;5.750,1.000,pieno;6.250,1.000,pieno;6.750,1.000,pieno;7.250,1.000,pieno;7.750,1.000,pieno" linee="0.388,1.000 0.378,1.053 0.348,1.098 0.303,1.128 0.250,1.138 0.197,1.128 0.152,1.098 0.122,1.053 0.112,1.000 0.122,0.947 0.152,0.902 0.197,0.872 0.250,0.862 0.303,0.872 0.348,0.902 0.378,0.947 0.388,1.000;0.888,1.000 0.878,1.053 0.848,1.098 0.803,1.128 0.750,1.138 0.697,1.128 0.652,1.098 0.622,1.053 0.612,1.000 0.622,0.947 0.652,0.902 0.697,0.872 0.750,0.862 0.803,0.872 0.848,0.902 0.878,0.947 0.888,1.000;1.388,1.000 1.378,1.053 1.348,1.098 1.303,1.128 1.250,1.138 1.197,1.128 1.152,1.098 1.122,1.053 1.112,1.000 1.122,0.947 1.152,0.902 1.197,0.872 1.250,0.862 1.303,0.872 1.348,0.902 1.378,0.947 1.388,1.000;1.888,1.000 1.878,1.053 1.848,1.098 1.803,1.128 1.750,1.138 1.697,1.128 1.652,1.098 1.622,1.053 1.612,1.000 1.622,0.947 1.652,0.902 1.697,0.872 1.750,0.862 1.803,0.872 1.848,0.902 1.878,0.947 1.888,1.000;2.388,1.000 2.378,1.053 2.348,1.098 2.303,1.128 2.250,1.138 2.197,1.128 2.152,1.098 2.122,1.053 2.112,1.000 2.122,0.947 2.152,0.902 2.197,0.872 2.250,0.862 2.303,0.872 2.348,0.902 2.378,0.947 2.388,1.000;2.888,1.000 2.878,1.053 2.848,1.098 2.803,1.128 2.750,1.138 2.697,1.128 2.652,1.098 2.622,1.053 2.612,1.000 2.622,0.947 2.652,0.902 2.697,0.872 2.750,0.862 2.803,0.872 2.848,0.902 2.878,0.947 2.888,1.000;3.388,1.000 3.378,1.053 3.348,1.098 3.303,1.128 3.250,1.138 3.197,1.128 3.152,1.098 3.122,1.053 3.112,1.000 3.122,0.947 3.152,0.902 3.197,0.872 3.250,0.862 3.303,0.872 3.348,0.902 3.378,0.947 3.388,1.000;3.888,1.000 3.878,1.053 3.848,1.098 3.803,1.128 3.750,1.138 3.697,1.128 3.652,1.098 3.622,1.053 3.612,1.000 3.622,0.947 3.652,0.902 3.697,0.872 3.750,0.862 3.803,0.872 3.848,0.902 3.878,0.947 3.888,1.000;4.388,1.000 4.378,1.053 4.348,1.098 4.303,1.128 4.250,1.138 4.197,1.128 4.152,1.098 4.122,1.053 4.112,1.000 4.122,0.947 4.152,0.902 4.197,0.872 4.250,0.862 4.303,0.872 4.348,0.902 4.378,0.947 4.388,1.000;4.888,1.000 4.878,1.053 4.848,1.098 4.803,1.128 4.750,1.138 4.697,1.128 4.652,1.098 4.622,1.053 4.612,1.000 4.622,0.947 4.652,0.902 4.697,0.872 4.750,0.862 4.803,0.872 4.848,0.902 4.878,0.947 4.888,1.000;5.388,1.000 5.378,1.053 5.348,1.098 5.303,1.128 5.250,1.138 5.197,1.128 5.152,1.098 5.122,1.053 5.112,1.000 5.122,0.947 5.152,0.902 5.197,0.872 5.250,0.862 5.303,0.872 5.348,0.902 5.378,0.947 5.388,1.000;5.888,1.000 5.878,1.053 5.848,1.098 5.803,1.128 5.750,1.138 5.697,1.128 5.652,1.098 5.622,1.053 5.612,1.000 5.622,0.947 5.652,0.902 5.697,0.872 5.750,0.862 5.803,0.872 5.848,0.902 5.878,0.947 5.888,1.000;6.388,1.000 6.378,1.053 6.348,1.098 6.303,1.128 6.250,1.138 6.197,1.128 6.152,1.098 6.122,1.053 6.112,1.000 6.122,0.947 6.152,0.902 6.197,0.872 6.250,0.862 6.303,0.872 6.348,0.902 6.378,0.947 6.388,1.000;6.888,1.000 6.878,1.053 6.848,1.098 6.803,1.128 6.750,1.138 6.697,1.128 6.652,1.098 6.622,1.053 6.612,1.000 6.622,0.947 6.652,0.902 6.697,0.872 6.750,0.862 6.803,0.872 6.848,0.902 6.878,0.947 6.888,1.000;7.388,1.000 7.378,1.053 7.348,1.098 7.303,1.128 7.250,1.138 7.197,1.128 7.152,1.098 7.122,1.053 7.112,1.000 7.122,0.947 7.152,0.902 7.197,0.872 7.250,0.862 7.303,0.872 7.348,0.902 7.378,0.947 7.388,1.000;7.888,1.000 7.878,1.053 7.848,1.098 7.803,1.128 7.750,1.138 7.697,1.128 7.652,1.098 7.622,1.053 7.612,1.000 7.622,0.947 7.652,0.902 7.697,0.872 7.750,0.862 7.803,0.872 7.848,0.902 7.878,0.947 7.888,1.000;0.388,-1.000 0.378,-0.947 0.348,-0.902 0.303,-0.872 0.250,-0.862 0.197,-0.872 0.152,-0.902 0.122,-0.947 0.112,-1.000 0.122,-1.053 0.152,-1.098 0.197,-1.128 0.250,-1.138 0.303,-1.128 0.348,-1.098 0.378,-1.053 0.388,-1.000;0.152,-1.098 0.348,-0.902;0.152,-0.902 0.348,-1.098;0.888,-1.000 0.878,-0.947 0.848,-0.902 0.803,-0.872 0.750,-0.862 0.697,-0.872 0.652,-0.902 0.622,-0.947 0.612,-1.000 0.622,-1.053 0.652,-1.098 0.697,-1.128 0.750,-1.138 0.803,-1.128 0.848,-1.098 0.878,-1.053 0.888,-1.000;0.652,-1.098 0.848,-0.902;0.652,-0.902 0.848,-1.098;1.388,-1.000 1.378,-0.947 1.348,-0.902 1.303,-0.872 1.250,-0.862 1.197,-0.872 1.152,-0.902 1.122,-0.947 1.112,-1.000 1.122,-1.053 1.152,-1.098 1.197,-1.128 1.250,-1.138 1.303,-1.128 1.348,-1.098 1.378,-1.053 1.388,-1.000;1.152,-1.098 1.348,-0.902;1.152,-0.902 1.348,-1.098;1.888,-1.000 1.878,-0.947 1.848,-0.902 1.803,-0.872 1.750,-0.862 1.697,-0.872 1.652,-0.902 1.622,-0.947 1.612,-1.000 1.622,-1.053 1.652,-1.098 1.697,-1.128 1.750,-1.138 1.803,-1.128 1.848,-1.098 1.878,-1.053 1.888,-1.000;1.652,-1.098 1.848,-0.902;1.652,-0.902 1.848,-1.098;2.388,-1.000 2.378,-0.947 2.348,-0.902 2.303,-0.872 2.250,-0.862 2.197,-0.872 2.152,-0.902 2.122,-0.947 2.112,-1.000 2.122,-1.053 2.152,-1.098 2.197,-1.128 2.250,-1.138 2.303,-1.128 2.348,-1.098 2.378,-1.053 2.388,-1.000;2.152,-1.098 2.348,-0.902;2.152,-0.902 2.348,-1.098;2.888,-1.000 2.878,-0.947 2.848,-0.902 2.803,-0.872 2.750,-0.862 2.697,-0.872 2.652,-0.902 2.622,-0.947 2.612,-1.000 2.622,-1.053 2.652,-1.098 2.697,-1.128 2.750,-1.138 2.803,-1.128 2.848,-1.098 2.878,-1.053 2.888,-1.000;2.652,-1.098 2.848,-0.902;2.652,-0.902 2.848,-1.098;3.388,-1.000 3.378,-0.947 3.348,-0.902 3.303,-0.872 3.250,-0.862 3.197,-0.872 3.152,-0.902 3.122,-0.947 3.112,-1.000 3.122,-1.053 3.152,-1.098 3.197,-1.128 3.250,-1.138 3.303,-1.128 3.348,-1.098 3.378,-1.053 3.388,-1.000;3.152,-1.098 3.348,-0.902;3.152,-0.902 3.348,-1.098;3.888,-1.000 3.878,-0.947 3.848,-0.902 3.803,-0.872 3.750,-0.862 3.697,-0.872 3.652,-0.902 3.622,-0.947 3.612,-1.000 3.622,-1.053 3.652,-1.098 3.697,-1.128 3.750,-1.138 3.803,-1.128 3.848,-1.098 3.878,-1.053 3.888,-1.000;3.652,-1.098 3.848,-0.902;3.652,-0.902 3.848,-1.098;4.388,-1.000 4.378,-0.947 4.348,-0.902 4.303,-0.872 4.250,-0.862 4.197,-0.872 4.152,-0.902 4.122,-0.947 4.112,-1.000 4.122,-1.053 4.152,-1.098 4.197,-1.128 4.250,-1.138 4.303,-1.128 4.348,-1.098 4.378,-1.053 4.388,-1.000;4.152,-1.098 4.348,-0.902;4.152,-0.902 4.348,-1.098;4.888,-1.000 4.878,-0.947 4.848,-0.902 4.803,-0.872 4.750,-0.862 4.697,-0.872 4.652,-0.902 4.622,-0.947 4.612,-1.000 4.622,-1.053 4.652,-1.098 4.697,-1.128 4.750,-1.138 4.803,-1.128 4.848,-1.098 4.878,-1.053 4.888,-1.000;4.652,-1.098 4.848,-0.902;4.652,-0.902 4.848,-1.098;5.388,-1.000 5.378,-0.947 5.348,-0.902 5.303,-0.872 5.250,-0.862 5.197,-0.872 5.152,-0.902 5.122,-0.947 5.112,-1.000 5.122,-1.053 5.152,-1.098 5.197,-1.128 5.250,-1.138 5.303,-1.128 5.348,-1.098 5.378,-1.053 5.388,-1.000;5.152,-1.098 5.348,-0.902;5.152,-0.902 5.348,-1.098;5.888,-1.000 5.878,-0.947 5.848,-0.902 5.803,-0.872 5.750,-0.862 5.697,-0.872 5.652,-0.902 5.622,-0.947 5.612,-1.000 5.622,-1.053 5.652,-1.098 5.697,-1.128 5.750,-1.138 5.803,-1.128 5.848,-1.098 5.878,-1.053 5.888,-1.000;5.652,-1.098 5.848,-0.902;5.652,-0.902 5.848,-1.098;6.388,-1.000 6.378,-0.947 6.348,-0.902 6.303,-0.872 6.250,-0.862 6.197,-0.872 6.152,-0.902 6.122,-0.947 6.112,-1.000 6.122,-1.053 6.152,-1.098 6.197,-1.128 6.250,-1.138 6.303,-1.128 6.348,-1.098 6.378,-1.053 6.388,-1.000;6.152,-1.098 6.348,-0.902;6.152,-0.902 6.348,-1.098;6.888,-1.000 6.878,-0.947 6.848,-0.902 6.803,-0.872 6.750,-0.862 6.697,-0.872 6.652,-0.902 6.622,-0.947 6.612,-1.000 6.622,-1.053 6.652,-1.098 6.697,-1.128 6.750,-1.138 6.803,-1.128 6.848,-1.098 6.878,-1.053 6.888,-1.000;6.652,-1.098 6.848,-0.902;6.652,-0.902 6.848,-1.098;7.388,-1.000 7.378,-0.947 7.348,-0.902 7.303,-0.872 7.250,-0.862 7.197,-0.872 7.152,-0.902 7.122,-0.947 7.112,-1.000 7.122,-1.053 7.152,-1.098 7.197,-1.128 7.250,-1.138 7.303,-1.128 7.348,-1.098 7.378,-1.053 7.388,-1.000;7.152,-1.098 7.348,-0.902;7.152,-0.902 7.348,-1.098;7.888,-1.000 7.878,-0.947 7.848,-0.902 7.803,-0.872 7.750,-0.862 7.697,-0.872 7.652,-0.902 7.622,-0.947 7.612,-1.000 7.622,-1.053 7.652,-1.098 7.697,-1.128 7.750,-1.138 7.803,-1.128 7.848,-1.098 7.878,-1.053 7.888,-1.000;7.652,-1.098 7.848,-0.902;7.652,-0.902 7.848,-1.098" assi=0 uguale=1 etichette="2.75,0.12,a;5.08,0.12,b;5.08,2.3,c;2.75,2.3,d;3.9,0.5,h" segmenti="3,0.35,5,0.35;5,0.35,5,2.2;5,2.2,3,2.2;3,2.2,3,0.35" vettori="2.6,-0.45,5.4,-0.45,B" xmin=-0.3 xmax=8.3 ymin=-1.5 ymax=2.7 titolo="Sección de un solenoide con la trayectoria rectangular $abcd$. Solo el lado $ab$, situado en el interior, contribuye a la circulación, que vale $B h = \mu_0 n h I$"}

:::dimostrazione
Por la simetría del solenoide infinito, el campo interior es paralelo al eje y no depende de la posición a lo largo de este. Se considera una trayectoria rectangular con dos lados paralelos al eje, ambos interiores, a distintas distancias del eje. Los lados perpendiculares al eje no contribuyen a la circulación porque en ellos $\vec{B}$ es perpendicular a $d\vec{l}$, y la trayectoria no encierra corriente. Por la ley de Ampère, la circulación es nula, por lo que el campo tiene el mismo valor en los dos lados paralelos. Así pues, el campo interior es uniforme. El mismo razonamiento, con dos lados exteriores, muestra que el campo exterior es uniforme y, puesto que a gran distancia del solenoide el campo tiende a cero, el campo exterior es **nulo**.

Por último, se aplica la ley de Ampère al rectángulo $abcd$ de la figura, con el lado $ab$ de longitud $h$ en el interior y el lado $cd$ en el exterior. Los lados $bc$ y $da$ son perpendiculares a $\vec{B}$ en el tramo interior y se encuentran donde $\vec{B} = \vec{0}$ en el tramo exterior, y en $cd$ el campo es nulo. Por tanto, la circulación vale $B h$. El rectángulo está atravesado por $n h$ espiras, cada una recorrida por una corriente $I$, por lo que
$$
B h = \mu_0\, n h I
\quad\Longrightarrow\quad
B = \mu_0\, n I .
$$
:::
::::

::::teorema{#campo-toroide titolo="Campo de un toroide"}
Un **toroide** es un solenoide cerrado en forma de anillo, con $N$ espiras, recorridas por una corriente $I$, arrolladas sobre un anillo de radio interior $a$ y radio exterior $b$. El campo es nulo fuera del anillo, mientras que en su interior las líneas de campo son circunferencias coaxiales con el toroide y el módulo del campo a una distancia $r$ del eje es
$$
B = \frac{\mu_0 N I}{2\pi r} , \qquad a < r < b .
$$
El campo no es uniforme, ya que es máximo en el borde interior y mínimo en el exterior. Un toroide con $N = 600$ espiras, $I = 2{,}0\,\mathrm{A}$, $a = 8{,}0\,\mathrm{cm}$ y $b = 12\,\mathrm{cm}$ tiene $B = 3{,}0 \cdot 10^{-3}\,\mathrm{T}$ en el borde interior y $2{,}0 \cdot 10^{-3}\,\mathrm{T}$ en el exterior.

::grafico{punti="1.850,0.770,pieno;0.770,1.850,pieno;-0.770,1.850,pieno;-1.850,0.770,pieno;-1.850,-0.770,pieno;-0.770,-1.850,pieno;0.770,-1.850,pieno;1.850,-0.770,pieno" assi=0 uguale=1 linee="1.966,0.770 1.957,0.814 1.932,0.852 1.894,0.877 1.850,0.886 1.806,0.877 1.768,0.852 1.743,0.814 1.734,0.770 1.743,0.726 1.768,0.688 1.806,0.663 1.850,0.654 1.894,0.663 1.932,0.688 1.957,0.726 1.966,0.770;0.886,1.850 0.877,1.894 0.852,1.932 0.814,1.957 0.770,1.966 0.726,1.957 0.688,1.932 0.663,1.894 0.654,1.850 0.663,1.806 0.688,1.768 0.726,1.743 0.770,1.734 0.814,1.743 0.852,1.768 0.877,1.806 0.886,1.850;-0.654,1.850 -0.663,1.894 -0.688,1.932 -0.726,1.957 -0.770,1.966 -0.814,1.957 -0.852,1.932 -0.877,1.894 -0.886,1.850 -0.877,1.806 -0.852,1.768 -0.814,1.743 -0.770,1.734 -0.726,1.743 -0.688,1.768 -0.663,1.806 -0.654,1.850;-1.734,0.770 -1.743,0.814 -1.768,0.852 -1.806,0.877 -1.850,0.886 -1.894,0.877 -1.932,0.852 -1.957,0.814 -1.966,0.770 -1.957,0.726 -1.932,0.688 -1.894,0.663 -1.850,0.654 -1.806,0.663 -1.768,0.688 -1.743,0.726 -1.734,0.770;-1.734,-0.770 -1.743,-0.726 -1.768,-0.688 -1.806,-0.663 -1.850,-0.654 -1.894,-0.663 -1.932,-0.688 -1.957,-0.726 -1.966,-0.770 -1.957,-0.814 -1.932,-0.852 -1.894,-0.877 -1.850,-0.886 -1.806,-0.877 -1.768,-0.852 -1.743,-0.814 -1.734,-0.770;-0.654,-1.850 -0.663,-1.806 -0.688,-1.768 -0.726,-1.743 -0.770,-1.734 -0.814,-1.743 -0.852,-1.768 -0.877,-1.806 -0.886,-1.850 -0.877,-1.894 -0.852,-1.932 -0.814,-1.957 -0.770,-1.966 -0.726,-1.957 -0.688,-1.932 -0.663,-1.894 -0.654,-1.850;0.886,-1.850 0.877,-1.806 0.852,-1.768 0.814,-1.743 0.770,-1.734 0.726,-1.743 0.688,-1.768 0.663,-1.806 0.654,-1.850 0.663,-1.894 0.688,-1.932 0.726,-1.957 0.770,-1.966 0.814,-1.957 0.852,-1.932 0.877,-1.894 0.886,-1.850;1.966,-0.770 1.957,-0.726 1.932,-0.688 1.894,-0.663 1.850,-0.654 1.806,-0.663 1.768,-0.688 1.743,-0.726 1.734,-0.770 1.743,-0.814 1.768,-0.852 1.806,-0.877 1.850,-0.886 1.894,-0.877 1.932,-0.852 1.957,-0.814 1.966,-0.770;3.016,0.780 3.007,0.824 2.982,0.862 2.944,0.887 2.900,0.896 2.856,0.887 2.818,0.862 2.793,0.824 2.784,0.780 2.793,0.736 2.818,0.698 2.856,0.673 2.900,0.664 2.944,0.673 2.982,0.698 3.007,0.736 3.016,0.780;2.818,0.698 2.982,0.862;2.818,0.862 2.982,0.698;2.236,2.120 2.227,2.164 2.202,2.202 2.164,2.227 2.120,2.236 2.076,2.227 2.038,2.202 2.013,2.164 2.004,2.120 2.013,2.076 2.038,2.038 2.076,2.013 2.120,2.004 2.164,2.013 2.202,2.038 2.227,2.076 2.236,2.120;2.038,2.038 2.202,2.202;2.038,2.202 2.202,2.038;0.896,2.900 0.887,2.944 0.862,2.982 0.824,3.007 0.780,3.016 0.736,3.007 0.698,2.982 0.673,2.944 0.664,2.900 0.673,2.856 0.698,2.818 0.736,2.793 0.780,2.784 0.824,2.793 0.862,2.818 0.887,2.856 0.896,2.900;0.698,2.818 0.862,2.982;0.698,2.982 0.862,2.818;-0.664,2.900 -0.673,2.944 -0.698,2.982 -0.736,3.007 -0.780,3.016 -0.824,3.007 -0.862,2.982 -0.887,2.944 -0.896,2.900 -0.887,2.856 -0.862,2.818 -0.824,2.793 -0.780,2.784 -0.736,2.793 -0.698,2.818 -0.673,2.856 -0.664,2.900;-0.862,2.818 -0.698,2.982;-0.862,2.982 -0.698,2.818;-2.004,2.120 -2.013,2.164 -2.038,2.202 -2.076,2.227 -2.120,2.236 -2.164,2.227 -2.202,2.202 -2.227,2.164 -2.236,2.120 -2.227,2.076 -2.202,2.038 -2.164,2.013 -2.120,2.004 -2.076,2.013 -2.038,2.038 -2.013,2.076 -2.004,2.120;-2.202,2.038 -2.038,2.202;-2.202,2.202 -2.038,2.038;-2.784,0.780 -2.793,0.824 -2.818,0.862 -2.856,0.887 -2.900,0.896 -2.944,0.887 -2.982,0.862 -3.007,0.824 -3.016,0.780 -3.007,0.736 -2.982,0.698 -2.944,0.673 -2.900,0.664 -2.856,0.673 -2.818,0.698 -2.793,0.736 -2.784,0.780;-2.982,0.698 -2.818,0.862;-2.982,0.862 -2.818,0.698;-2.784,-0.780 -2.793,-0.736 -2.818,-0.698 -2.856,-0.673 -2.900,-0.664 -2.944,-0.673 -2.982,-0.698 -3.007,-0.736 -3.016,-0.780 -3.007,-0.824 -2.982,-0.862 -2.944,-0.887 -2.900,-0.896 -2.856,-0.887 -2.818,-0.862 -2.793,-0.824 -2.784,-0.780;-2.982,-0.862 -2.818,-0.698;-2.982,-0.698 -2.818,-0.862;-2.004,-2.120 -2.013,-2.076 -2.038,-2.038 -2.076,-2.013 -2.120,-2.004 -2.164,-2.013 -2.202,-2.038 -2.227,-2.076 -2.236,-2.120 -2.227,-2.164 -2.202,-2.202 -2.164,-2.227 -2.120,-2.236 -2.076,-2.227 -2.038,-2.202 -2.013,-2.164 -2.004,-2.120;-2.202,-2.202 -2.038,-2.038;-2.202,-2.038 -2.038,-2.202;-0.664,-2.900 -0.673,-2.856 -0.698,-2.818 -0.736,-2.793 -0.780,-2.784 -0.824,-2.793 -0.862,-2.818 -0.887,-2.856 -0.896,-2.900 -0.887,-2.944 -0.862,-2.982 -0.824,-3.007 -0.780,-3.016 -0.736,-3.007 -0.698,-2.982 -0.673,-2.944 -0.664,-2.900;-0.862,-2.982 -0.698,-2.818;-0.862,-2.818 -0.698,-2.982;0.896,-2.900 0.887,-2.856 0.862,-2.818 0.824,-2.793 0.780,-2.784 0.736,-2.793 0.698,-2.818 0.673,-2.856 0.664,-2.900 0.673,-2.944 0.698,-2.982 0.736,-3.007 0.780,-3.016 0.824,-3.007 0.862,-2.982 0.887,-2.944 0.896,-2.900;0.698,-2.982 0.862,-2.818;0.698,-2.818 0.862,-2.982;2.236,-2.120 2.227,-2.076 2.202,-2.038 2.164,-2.013 2.120,-2.004 2.076,-2.013 2.038,-2.038 2.013,-2.076 2.004,-2.120 2.013,-2.164 2.038,-2.202 2.076,-2.227 2.120,-2.236 2.164,-2.227 2.202,-2.202 2.227,-2.164 2.236,-2.120;2.038,-2.202 2.202,-2.038;2.038,-2.038 2.202,-2.202;3.016,-0.780 3.007,-0.736 2.982,-0.698 2.944,-0.673 2.900,-0.664 2.856,-0.673 2.818,-0.698 2.793,-0.736 2.784,-0.780 2.793,-0.824 2.818,-0.862 2.856,-0.887 2.900,-0.896 2.944,-0.887 2.982,-0.862 3.007,-0.824 3.016,-0.780;2.818,-0.862 2.982,-0.698;2.818,-0.698 2.982,-0.862;2.00,0.00 1.97,0.35 1.88,0.68 1.73,1.00 1.53,1.29 1.29,1.53 1.00,1.73 0.68,1.88 0.35,1.97 0.00,2.00 -0.35,1.97 -0.68,1.88 -1.00,1.73 -1.29,1.53 -1.53,1.29 -1.73,1.00 -1.88,0.68 -1.97,0.35 -2.00,0.00 -1.97,-0.35 -1.88,-0.68 -1.73,-1.00 -1.53,-1.29 -1.29,-1.53 -1.00,-1.73 -0.68,-1.88 -0.35,-1.97 -0.00,-2.00 0.35,-1.97 0.68,-1.88 1.00,-1.73 1.29,-1.53 1.53,-1.29 1.73,-1.00 1.88,-0.68 1.97,-0.35 2.00,-0.00;3.00,0.00 2.95,0.52 2.82,1.03 2.60,1.50 2.30,1.93 1.93,2.30 1.50,2.60 1.03,2.82 0.52,2.95 0.00,3.00 -0.52,2.95 -1.03,2.82 -1.50,2.60 -1.93,2.30 -2.30,1.93 -2.60,1.50 -2.82,1.03 -2.95,0.52 -3.00,0.00 -2.95,-0.52 -2.82,-1.03 -2.60,-1.50 -2.30,-1.93 -1.93,-2.30 -1.50,-2.60 -1.03,-2.82 -0.52,-2.95 -0.00,-3.00 0.52,-2.95 1.03,-2.82 1.50,-2.60 1.93,-2.30 2.30,-1.93 2.60,-1.50 2.82,-1.03 2.95,-0.52 3.00,-0.00" curve="2.5*cos(t),2.5*sin(t),0,6.29" vettori="-2.5,0,-2.5,-1.1,B" segmenti="0,0,1.77,1.77" etichette="0.75,1.15,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Toroide visto desde arriba. Las espiras salen del plano del papel en el borde interior y entran en él en el borde exterior. La circunferencia de radio $r$ encierra $N$ veces la corriente $I$"}

:::dimostrazione
Por la simetría de rotación en torno al eje del toroide, las líneas de campo son circunferencias coaxiales y el módulo del campo solo depende de la distancia $r$ al eje. Se aplica la ley de Ampère a la circunferencia coaxial de radio $r$, en el plano ecuatorial del anillo, y la circulación vale $B\,2\pi r$.

- Si $a < r < b$, cada una de las $N$ espiras atraviesa una vez la superficie delimitada por la circunferencia al pasar por el borde interior, por lo que $I_{\text{conc}} = N I$ y $B = \dfrac{\mu_0 N I}{2\pi r}$.
- Si $r < a$, ninguna espira atraviesa la superficie delimitada por la circunferencia, de modo que $I_{\text{conc}} = 0$.
- Si $r > b$, cada espira atraviesa la superficie dos veces, hacia arriba en el borde interior y hacia abajo en el borde exterior, por lo que $I_{\text{conc}} = N I - N I = 0$.
:::
::::

## Flujo del campo magnético y ley de Gauss

:::richiamo{titolo="Flujo de un campo vectorial"}
El **flujo** de un campo vectorial $\vec{F}$ a través de una superficie orientada $S$, con vector unitario normal $\hat{n}$, es la integral de superficie $\displaystyle\iint_S \vec{F} \cdot \hat{n}\,dA$. Si $S$ es plana, de área $A$, y $\vec{F}$ es uniforme, el flujo vale $F A\cos\theta$, donde $\theta$ es el ángulo entre $\vec{F}$ y $\hat{n}$. El teorema de la divergencia transforma el flujo saliente de una superficie cerrada en la integral de la divergencia sobre el volumen encerrado. Véase el tema sobre superficies, flujos y teoremas de Gauss y Stokes de Cálculo II.
:::

:::definizione{#flusso-campo-magnetico titolo="Flujo del campo magnético"}
El **flujo del campo magnético** a través de una superficie orientada $S$ es
$$
\Phi_B = \iint_S \vec{B} \cdot \hat{n}\,dA .
$$
Se mide en **webers**, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$. Para una superficie plana de área $A$ en un campo uniforme se tiene $\Phi_B = B A\cos\theta$, donde $\theta$ es el ángulo entre $\vec{B}$ y la normal. El flujo es máximo cuando el campo es perpendicular a la superficie y nulo cuando es paralelo. A través de una espira de radio $5{,}0\,\mathrm{cm}$ perpendicular a un campo uniforme de $0{,}25\,\mathrm{T}$ pasa un flujo $\Phi_B = 0{,}25 \cdot \pi \cdot 0{,}050^2\,\mathrm{Wb} \approx 2{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. Las variaciones del flujo producen las corrientes inducidas, que se estudian en el tema sobre la inducción electromagnética.
:::

:::teorema{#legge-gauss-magnetismo titolo="Ley de Gauss para el campo magnético"}
El flujo del campo magnético saliente de *cualquier* superficie cerrada $S$ es nulo
$$
\oint_S \vec{B} \cdot \hat{n}\,dA = 0 .
$$
Es una ley experimental, uno de los postulados del electromagnetismo, que expresa el hecho de que nunca se han observado cargas magnéticas aisladas, los llamados monopolos magnéticos.

De ello se deduce que las líneas del campo magnético no tienen principio ni fin, como ocurre en los campos del hilo, la espira y el solenoide. Además, por el teorema de la divergencia, la ley equivale a la forma local $\nabla \cdot \vec{B} = 0$, mientras que para el campo eléctrico la divergencia es proporcional a la densidad de carga.
:::

:::osservazione{#flusso-concatenato titolo="Flujo concatenado con una línea cerrada"}
Sean $S_1$ y $S_2$ dos superficies que tienen el mismo borde $\gamma$, orientadas de forma coherente con el sentido de recorrido de $\gamma$. Las dos superficies juntas forman una superficie cerrada en la que la normal saliente coincide con la de $S_1$ y con la opuesta a la de $S_2$, o viceversa. Por la ley de Gauss para el campo magnético, el flujo saliente total es nulo, de modo que
$$
\Phi_B(S_1) - \Phi_B(S_2) = 0 .
$$
Por tanto, el flujo solo depende de la línea cerrada $\gamma$ y se habla de **flujo concatenado** con $\gamma$. Para calcularlo se elige la superficie más conveniente, normalmente la plana. Para una bobina de $N$ espiras iguales atravesadas por el mismo campo, el flujo concatenado es $N$ veces el flujo a través de una espira. Por ejemplo, en un solenoide largo de sección $A$ con $N$ espiras, el flujo concatenado es $N \mu_0 n I A$.
:::

:::esempio{titolo="Flujo del campo de un hilo a través de una espira rectangular"}
Un hilo rectilíneo infinito, recorrido por una corriente $I$, se encuentra en el plano de una espira rectangular con dos lados de longitud $\ell$ paralelos al hilo, a distancias $a$ y $b$ del hilo, con $a < b$. El campo del hilo es perpendicular al plano de la espira pero no es uniforme, por lo que se divide la espira en franjas paralelas al hilo, de anchura $dr$ y área $\ell\,dr$, en cada una de las cuales el campo es constante,
$$
\Phi_B = \int_a^b \frac{\mu_0 I}{2\pi r}\,\ell\,dr = \frac{\mu_0 I \ell}{2\pi}\,\ln\frac{b}{a} .
$$
Con $I = 10\,\mathrm{A}$, $\ell = 20\,\mathrm{cm}$, $a = 2{,}0\,\mathrm{cm}$ y $b = 8{,}0\,\mathrm{cm}$ se obtiene $\Phi_B = 2 \cdot 10^{-7} \cdot 10 \cdot 0{,}20 \cdot \ln 4\,\mathrm{Wb} \approx 5{,}5 \cdot 10^{-7}\,\mathrm{Wb}$.

::grafico{assi=0 uguale=1 linee="1.590,1.500 1.583,1.534 1.564,1.564 1.534,1.583 1.500,1.590 1.466,1.583 1.436,1.564 1.417,1.534 1.410,1.500 1.417,1.466 1.436,1.436 1.466,1.417 1.500,1.410 1.534,1.417 1.564,1.436 1.583,1.466 1.590,1.500;1.436,1.436 1.564,1.564;1.436,1.564 1.564,1.436;3.390,1.500 3.383,1.534 3.364,1.564 3.334,1.583 3.300,1.590 3.266,1.583 3.236,1.564 3.217,1.534 3.210,1.500 3.217,1.466 3.236,1.436 3.266,1.417 3.300,1.410 3.334,1.417 3.364,1.436 3.383,1.466 3.390,1.500;3.236,1.436 3.364,1.564;3.236,1.564 3.364,1.436;1.590,2.700 1.583,2.734 1.564,2.764 1.534,2.783 1.500,2.790 1.466,2.783 1.436,2.764 1.417,2.734 1.410,2.700 1.417,2.666 1.436,2.636 1.466,2.617 1.500,2.610 1.534,2.617 1.564,2.636 1.583,2.666 1.590,2.700;1.436,2.636 1.564,2.764;1.436,2.764 1.564,2.636;3.390,2.700 3.383,2.734 3.364,2.764 3.334,2.783 3.300,2.790 3.266,2.783 3.236,2.764 3.217,2.734 3.210,2.700 3.217,2.666 3.236,2.636 3.266,2.617 3.300,2.610 3.334,2.617 3.364,2.636 3.383,2.666 3.390,2.700;3.236,2.636 3.364,2.764;3.236,2.764 3.364,2.636;0,-0.2 0,4.3;1,0.8 4,0.8 4,3.4 1,3.4 1,0.8" poligoni="2.2,0.8 2.5,0.8 2.5,3.4 2.2,3.4" vettori="0,1.6,0,2.6,I" segmenti="0,0.45,1,0.45;0,0.05,4,0.05" etichette="0.4,0.58,a;1.9,0.18,b;4.15,2.0,ℓ;2.1,3.62,dr" xmin=-0.6 xmax=5 ymin=-0.3 ymax=4.4 titolo="Espira rectangular en el plano de un hilo. El campo entra en el plano del papel y disminuye con la distancia, y a través de la franja de anchura $dr$ pasa un flujo $\dfrac{\mu_0 I}{2\pi r}\,\ell\,dr$"}

:::

## Materiales magnéticos

:::definizione{#permeabilita-relativa titolo="Magnetización y permeabilidad relativa"}
Los átomos de un material poseen momentos magnéticos debidos al movimiento orbital y al espín de los electrones. En presencia de un campo externo, estos momentos se orientan al menos en parte y el material adquiere una **magnetización** $\vec{M}$, es decir, un momento magnético por unidad de volumen, que se mide en $\mathrm{A/m}$. Un cilindro magnetizado uniformemente a lo largo del eje produce el mismo campo que una corriente superficial de $M$ amperios por metro de longitud, es decir, que un solenoide con $n I = M$.

Considérese un solenoide largo lleno de un material homogéneo. El campo interior es la suma del campo de las espiras y el del material, $B = \mu_0\,(n I + M)$. En los materiales **lineales** la magnetización es proporcional a $nI$, $M = \chi_m\, n I$, donde la constante adimensional $\chi_m$ es la **susceptibilidad magnética**. Por tanto,
$$
B = \mu_r\, \mu_0\, n I , \qquad \mu_r = 1 + \chi_m .
$$
La constante $\mu_r$ es la **permeabilidad magnética relativa** del material, análoga a la constante dieléctrica relativa $\varepsilon_r$. Por ejemplo, en un solenoide vacío con $500$ espiras por metro e $I = 0{,}40\,\mathrm{A}$ el campo vale $2{,}5 \cdot 10^{-4}\,\mathrm{T}$. Un núcleo de hierro que en estas condiciones tiene $\mu_r \approx 2000$ lo eleva hasta unos $0{,}50\,\mathrm{T}$.
:::

:::osservazione{#classi-materiali-magnetici titolo="Materiales diamagnéticos, paramagnéticos y ferromagnéticos"}
- En los **materiales diamagnéticos**, como el cobre, el agua y el bismuto, la susceptibilidad es negativa y muy pequeña en valor absoluto, por lo que la magnetización se opone al campo aplicado y el material es débilmente repelido por las zonas de campo intenso.
- En los **materiales paramagnéticos**, como el aluminio y el oxígeno, la susceptibilidad es positiva y pequeña porque la agitación térmica se opone a la orientación de los momentos magnéticos atómicos en el sentido del campo, que solo es parcial.
- En los **materiales ferromagnéticos**, como el hierro, el níquel y el cobalto, los momentos atómicos están alineados en regiones extensas, los dominios magnéticos, y la permeabilidad relativa alcanza valores de cientos a decenas de miles. La relación entre $M$ y $nI$ *no* es lineal y depende de la historia del material (histéresis). Puede quedar una magnetización incluso con corriente nula, como en los imanes permanentes.

Por encima de una temperatura característica, la **temperatura de Curie**, un material ferromagnético se vuelve paramagnético. Para el hierro, esta temperatura vale aproximadamente $770\,^\circ\mathrm{C}$. En los materiales diamagnéticos y paramagnéticos, el valor de $\mu_r$ está muy próximo a $1$ y en los cálculos suele utilizarse $\mu_0$ como en el vacío.
:::
