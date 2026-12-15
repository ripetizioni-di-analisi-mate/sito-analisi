---
titolo: Potencial eléctrico y energía electrostática
sommario: Por qué el campo electrostático es conservativo, cómo se definen la energía potencial y el potencial, cómo se calcula el potencial de cargas puntuales y de distribuciones continuas, cómo se obtiene el campo a partir del potencial y cómo se describe el movimiento de las cargas mediante la conservación de la energía.
---

## Trabajo de la fuerza eléctrica

En todo este tema las cargas fuente están en reposo en un sistema de referencia inercial y el campo que producen se denomina electrostático.

:::richiamo{titolo="Integral de línea de un campo vectorial"}
Para una curva regular $\gamma$ de $A$ a $B$ y un campo vectorial continuo $\vec{F}$, la integral de línea $\displaystyle\int_\gamma \vec{F} \cdot d\vec{\ell}$ es el límite de las sumas $\sum_i \vec{F}(P_i) \cdot \Delta\vec{\ell}_i$ sobre los pequeños tramos en los que se divide la curva. Si la curva es cerrada, la integral se escribe $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell}$ y se denomina **circulación**. Véase el tema sobre curvas e integrales de línea de Cálculo II.
:::

:::definizione{#lavoro-forza-elettrica titolo="Trabajo de la fuerza eléctrica"}
Una carga de prueba $q_0$ se mueve a lo largo de una curva $\gamma$ de $A$ a $B$ en un campo electrostático $\vec{E}$, y sobre ella actúa la fuerza $\vec{F} = q_0 \vec{E}$. El **trabajo** de la fuerza eléctrica es
$$
W_{A \to B} = \int_\gamma q_0\, \vec{E} \cdot d\vec{\ell} = q_0 \int_\gamma \vec{E} \cdot d\vec{\ell} .
$$
En esta asignatura el trabajo se denota por $W$, ya que la letra $L$ se reserva para la inductancia. El trabajo es proporcional a $q_0$, por lo que el cociente $\dfrac{W_{A \to B}}{q_0}$ depende solo del campo y de la curva. En un campo uniforme y a lo largo de un segmento $\vec{s}$, la definición se reduce a $W = q_0\, \vec{E} \cdot \vec{s}$. Por ejemplo, sobre un protón que se desplaza $2{,}0\,\mathrm{cm}$ en el sentido de un campo uniforme de $5{,}0 \cdot 10^3\,\mathrm{N/C}$, el campo realiza un trabajo $1{,}60 \cdot 10^{-19} \cdot 5{,}0 \cdot 10^3 \cdot 0{,}020\,\mathrm{J} = 1{,}6 \cdot 10^{-17}\,\mathrm{J}$.
:::

::::teorema{#lavoro-campo-carica-puntiforme titolo="Trabajo en el campo de una carga puntual"}
Sea $Q$ una carga puntual en reposo y sea $q_0$ una carga de prueba que se desplaza desde un punto $A$, a una distancia $r_A$ de $Q$, hasta un punto $B$, a una distancia $r_B$, a lo largo de una curva cualquiera. El trabajo de la fuerza eléctrica es
$$
W_{A \to B} = k Q q_0 \left( \frac{1}{r_A} - \frac{1}{r_B} \right) .
$$
El trabajo depende solo de las distancias inicial y final, por lo que es el mismo para todas las curvas que unen $A$ y $B$. Si las cargas tienen el mismo signo y $q_0$ se aleja de $Q$, el trabajo es positivo porque la componente radial de la fuerza repulsiva tiene el mismo sentido que el desplazamiento radial. Por ejemplo, con $Q = 4{,}0\,\mathrm{nC}$, $q_0 = 1{,}0\,\mathrm{nC}$, $r_A = 2{,}0\,\mathrm{cm}$ y $r_B = 6{,}0\,\mathrm{cm}$ se obtiene $W = 8{,}99 \cdot 10^9 \cdot 4{,}0 \cdot 10^{-18} \cdot (50 - 16{,}7)\,\mathrm{J} \approx 1{,}2 \cdot 10^{-6}\,\mathrm{J}$.

::grafico{assi=0 uguale=1 curve="(1.5+2*t-0.5*sin(pi*t))*cos(0.2618+0.8727*t+0.5*sin(pi*t)),(1.5+2*t-0.5*sin(pi*t))*sin(0.2618+0.8727*t+0.5*sin(pi*t)),0,1;3.5*cos(t),3.5*sin(t),0.2618,1.1345" linee="1.449,0.388 3.381,0.906" punti="0,0,pieno,+Q;1.449,0.388,pieno,A;1.479,3.172,pieno,B" etichette="0.35,2.3,γ₁;3.4,2.3,γ₂" xmin=-0.6 xmax=4.4 ymin=-0.5 ymax=4.4 legenda=0 titolo="Dos curvas de $A$ a $B$ en el campo de $Q$. A lo largo de $\gamma_2$, el tramo radial aporta todo el trabajo y el arco de circunferencia no aporta ninguno. A lo largo de $\gamma_1$ se obtiene el mismo trabajo"}

:::dimostrazione
El campo de $Q$ es $\vec{E} = \dfrac{kQ}{r^2}\,\hat{r}$, como se explica en el tema sobre el campo eléctrico. Un desplazamiento infinitesimal $d\vec{\ell}$ a lo largo de la curva se descompone en una parte en la dirección de $\hat{r}$, de longitud con signo $dr$, y en una parte perpendicular a $\hat{r}$. El campo es radial, por lo que la parte perpendicular no contribuye y $\vec{E} \cdot d\vec{\ell} = \dfrac{kQ}{r^2}\,dr$. Por tanto,
$$
W_{A \to B} = q_0 \int_{r_A}^{r_B} \frac{kQ}{r^2}\,dr = k Q q_0 \left[ -\frac{1}{r} \right]_{r_A}^{r_B} = k Q q_0 \left( \frac{1}{r_A} - \frac{1}{r_B} \right) .
$$
El resultado contiene solo $r_A$ y $r_B$, por lo que es independiente de la curva.
:::
::::

## Carácter conservativo del campo electrostático

::::teorema{#circuitazione-campo-elettrostatico titolo="Circulación del campo electrostático"}
El campo electrostático $\vec{E}$ producido por cualquier sistema de cargas en reposo es **conservativo**. El trabajo de la fuerza eléctrica sobre una carga de prueba entre dos puntos $A$ y $B$ es el mismo para todas las curvas que los unen. De forma equivalente, la circulación de $\vec{E}$ a lo largo de cualquier curva cerrada $\gamma$ es nula,
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = 0 .
$$
En esta propiedad se basan la energía potencial eléctrica y el potencial. El trabajo total que realiza el campo electrostático sobre una carga que recorre una curva cerrada y vuelve al punto de partida es nulo. Por este motivo, para que circule una corriente en un circuito cerrado se necesita un generador, como se explica en el tema sobre la corriente eléctrica y los circuitos de corriente continua.

:::dimostrazione
Para una sola carga puntual se aplica la expresión del **trabajo en el campo de una carga puntual**. En una curva cerrada, el punto inicial y el punto final coinciden, por lo que $r_A = r_B$ y el trabajo es nulo. Para un sistema de cargas $Q_1, \dots, Q_n$, el campo es la suma de los campos $\vec{E}_i$ de las cargas individuales, por el principio de superposición, y la integral de línea es lineal, por lo que
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = \sum_{i=1}^{n} \oint_\gamma \vec{E}_i \cdot d\vec{\ell} = 0 .
$$
Para una distribución continua, el razonamiento es el mismo, con una integral sobre la carga en lugar de la suma. Por último, si $\gamma_1$ y $\gamma_2$ son dos curvas de $A$ a $B$, la circulación a lo largo de la curva cerrada formada por $\gamma_1$ y por $\gamma_2$ recorrida en sentido inverso es nula. Por tanto, las integrales de $\vec{E}$ a lo largo de $\gamma_1$ y de $\gamma_2$ son iguales.
:::
::::

:::richiamo{titolo="Teorema de Stokes"}
Si $S$ es una superficie orientada con borde $\partial S$ orientado de forma compatible y $\vec{F}$ es un campo de clase $C^1$, entonces $\displaystyle\oint_{\partial S} \vec{F} \cdot d\vec{\ell} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n}\,dA$. Véase el tema sobre superficies, flujos y teoremas de Gauss y Stokes de Cálculo II.
:::

:::osservazione{#forma-locale-circuitazione titolo="Forma local de la condición de circulación nula"}
Por el teorema de Stokes, la circulación de $\vec{E}$ a lo largo del borde de una superficie es el flujo del rotacional de $\vec{E}$ a través de la superficie. La circulación es nula a lo largo de *toda* curva cerrada, por lo que el flujo del rotacional es nulo a través de cualquier superficie y, por tanto,
$$
\nabla \times \vec{E} = \vec{0}
$$
en cada punto. La relación es válida para los campos producidos por cargas en reposo. En presencia de campos magnéticos variables en el tiempo, la circulación del campo eléctrico puede ser distinta de cero. Véase el tema sobre la inducción electromagnética.
:::

## Energía potencial eléctrica

:::definizione{#energia-potenziale-elettrica titolo="Energía potencial eléctrica"}
Dado que el campo electrostático es conservativo, a una carga $q_0$ situada en un campo electrostático se le asocia una **energía potencial** $U$, función de la posición, tal que para cada par de puntos
$$
W_{A \to B} = U_A - U_B = -\Delta U .
$$
La energía potencial queda definida salvo una constante aditiva, que se fija eligiendo el punto en el que $U = 0$. Para cargas contenidas en una región acotada se suele elegir $U = 0$ a una distancia infinita. Se mide en julios. Cuando el campo realiza un trabajo positivo, la energía potencial disminuye, como ocurre con el peso de un cuerpo que desciende (tema sobre el trabajo y la energía).
:::

::::teorema{#energia-potenziale-due-cariche titolo="Energía potencial de dos cargas puntuales"}
Dos cargas puntuales $q_1$ y $q_2$ separadas una distancia $r$ tienen, tomando como cero la energía potencial a una distancia infinita, la energía potencial
$$
U(r) = \frac{k\, q_1 q_2}{r} .
$$
El signo de $U$ es el signo del producto $q_1 q_2$.

- Si las cargas tienen el mismo signo, $U > 0$ y $U$ disminuye al aumentar $r$. Para acercar las cargas se necesita un trabajo externo positivo.
- Si las cargas tienen signos opuestos, $U < 0$ y $U$ aumenta y tiende a $0$ al aumentar $r$. El sistema está ligado y para separar las cargas hasta una distancia infinita se necesita el trabajo externo $\dfrac{k\,|q_1 q_2|}{r}$.

Por ejemplo, en el átomo de hidrógeno el electrón y el protón están separados una distancia de aproximadamente $5{,}3 \cdot 10^{-11}\,\mathrm{m}$ y la energía potencial vale $U = -\dfrac{8{,}99 \cdot 10^9 \cdot (1{,}60 \cdot 10^{-19})^2}{5{,}3 \cdot 10^{-11}}\,\mathrm{J} \approx -4{,}3 \cdot 10^{-18}\,\mathrm{J}$.

::grafico{f="1/x;-1/x" xmin=0 xmax=5 ymin=-3 ymax=3 nomi="r,U" legenda="q_1 q_2 > 0;q_1 q_2 < 0" titolo="Energía potencial de dos cargas en función de la distancia. Es positiva y decreciente para cargas del mismo signo, y negativa y creciente hacia $0$ para cargas de signos opuestos"}

:::dimostrazione
Se mantiene fija $q_1$ y se considera $q_2$ como carga de prueba. Según la expresión del trabajo en el campo de una carga puntual, cuando $q_2$ pasa de la distancia $r$ a una distancia infinita, el campo de $q_1$ realiza el trabajo $W_{r \to \infty} = k q_1 q_2 \left( \dfrac{1}{r} - 0 \right)$. Por la definición de energía potencial, $W_{r \to \infty} = U(r) - U(\infty) = U(r)$, por lo que $U(r) = \dfrac{k q_1 q_2}{r}$.
:::
::::

## Potencial eléctrico y diferencia de potencial

:::definizione{#potenziale-elettrico titolo="Potencial eléctrico"}
El **potencial eléctrico** en un punto $P$ es la energía potencial por unidad de carga de una carga de prueba $q_0$ situada en $P$,
$$
V(P) = \frac{U(P)}{q_0} .
$$
El potencial depende solo de las cargas fuente y de la posición de $P$, y se mide en **voltios**, $1\,\mathrm{V} = 1\,\mathrm{J/C}$. La diferencia de potencial entre $B$ y $A$ es $\Delta V = V_B - V_A$, y el trabajo del campo sobre una carga $q$ que se desplaza de $A$ a $B$ es
$$
W_{A \to B} = -q\, \Delta V = q\,(V_A - V_B) .
$$
Una carga positiva que se deja libre se mueve hacia potenciales menores y una carga negativa hacia potenciales mayores. En ambos casos su energía potencial disminuye. Por ejemplo, sobre una carga de $3{,}0\,\mu\mathrm{C}$ que pasa de un punto a $120\,\mathrm{V}$ a otro a $20\,\mathrm{V}$, el campo realiza el trabajo $3{,}0 \cdot 10^{-6} \cdot 100\,\mathrm{J} = 3{,}0 \cdot 10^{-4}\,\mathrm{J}$.
:::

::::teorema{#differenza-di-potenziale-e-campo titolo="Diferencia de potencial y campo"}
En un campo electrostático $\vec{E}$, para cualquier curva $\gamma$ de $A$ a $B$ se cumple
$$
V_B - V_A = -\int_\gamma \vec{E} \cdot d\vec{\ell} .
$$
Por tanto, el potencial se obtiene a partir del campo mediante una integral de línea calculada a lo largo de la curva que resulte más conveniente. Con la referencia en el infinito se tiene $V(P) = \displaystyle\int_P^{\infty} \vec{E} \cdot d\vec{\ell}$. La fórmula muestra también que el campo se puede medir en voltios por metro y, en efecto, $1\,\mathrm{V/m} = 1\,\mathrm{J/(C \cdot m)} = 1\,\mathrm{N/C}$.

:::dimostrazione
Por la definición de trabajo de la fuerza eléctrica, $W_{A \to B} = q_0 \displaystyle\int_\gamma \vec{E} \cdot d\vec{\ell}$, y por la definición de potencial, $W_{A \to B} = q_0\,(V_A - V_B)$. Al igualar las dos expresiones y dividir por $q_0$ se obtiene el resultado enunciado. El resultado es independiente de $\gamma$, ya que la circulación del campo electrostático es nula.
:::
::::

::::teorema{#potenziale-campo-uniforme titolo="Diferencia de potencial en un campo uniforme"}
En un campo uniforme $\vec{E}$, para dos puntos cualesquiera $A$ y $B$ se cumple
$$
V_B - V_A = -\vec{E} \cdot \overrightarrow{AB} = -E\, d ,
$$
donde $d$ es la proyección del desplazamiento de $A$ a $B$ sobre la dirección de $\vec{E}$, positiva si tiene el mismo sentido que el campo. El potencial disminuye linealmente a lo largo de las líneas de campo y permanece constante en las direcciones perpendiculares al campo. Por ejemplo, entre dos placas planas y paralelas separadas una distancia $d = 5{,}0\,\mathrm{mm}$ con diferencia de potencial $200\,\mathrm{V}$, el campo, uniforme si los efectos de borde son despreciables, vale $E = \dfrac{\Delta V}{d} = 4{,}0 \cdot 10^4\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 linee="0,0 0,4.5;6,0 6,4.5" vettori="0.4,0.4,1.6,0.4;0.4,2.2,1.6,2.2,E;0.4,4,1.6,4;4.3,0.4,5.5,0.4;4.3,4,5.5,4" segmenti="1.5,1.2,4.5,3.4;1.5,1.2,4.5,1.2;4.5,1.2,4.5,3.4" punti="1.5,1.2,pieno,A;4.5,3.4,pieno,B" etichette="3,0.85,d;-0.35,2.25,+;6.3,2.25,−" xmin=-0.6 xmax=6.6 ymin=-0.3 ymax=4.8 titolo="En el campo uniforme entre dos placas solo importa la proyección $d$ del desplazamiento $\overrightarrow{AB}$ sobre la dirección del campo, y $V_B - V_A = -E d$"}

:::dimostrazione
Se elige como curva el segmento de $A$ a $B$. El campo es constante, por lo que se saca de la integral y
$$
\int_{AB} \vec{E} \cdot d\vec{\ell} = \vec{E} \cdot \int_{AB} d\vec{\ell} = \vec{E} \cdot \overrightarrow{AB} = E\, d ,
$$
porque el producto escalar es el módulo de $\vec{E}$ por la proyección de $\overrightarrow{AB}$ sobre la dirección del campo. Del teorema sobre la diferencia de potencial y el campo se deduce el resultado enunciado.
:::
::::

:::definizione{#elettronvolt titolo="Electronvoltio"}
El **electronvoltio** es el trabajo que realiza el campo sobre una carga $e$ cuando esta atraviesa una diferencia de potencial de $1\,\mathrm{V}$ hacia potenciales menores,
$$
1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{C} \cdot 1\,\mathrm{V} = 1{,}60 \cdot 10^{-19}\,\mathrm{J} .
$$
El electronvoltio es una unidad de energía, mientras que el voltio es la unidad del potencial. Se utiliza para las energías de electrones, iones y núcleos, que expresadas en julios son números muy pequeños. Un electrón acelerado desde el reposo por una diferencia de potencial de $2{,}0\,\mathrm{kV}$ adquiere una energía cinética $2{,}0\,\mathrm{keV} = 3{,}2 \cdot 10^{-16}\,\mathrm{J}$, y la energía potencial del átomo de hidrógeno vale aproximadamente $-27\,\mathrm{eV}$.
:::

## Potencial de cargas puntuales

::::teorema{#potenziale-carica-puntiforme titolo="Potencial de una carga puntual"}
El potencial de una carga puntual $Q$ a una distancia $r$, con $V = 0$ a una distancia infinita, es
$$
V(r) = \frac{kQ}{r} .
$$
El potencial tiene el signo de $Q$ y su valor absoluto decrece como $\dfrac{1}{r}$, más lentamente que el módulo del campo, que decrece como $\dfrac{1}{r^2}$. Por ejemplo, a $30\,\mathrm{cm}$ de una carga de $2{,}0\,\mathrm{nC}$, el potencial es $V = \dfrac{8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-9}}{0{,}30}\,\mathrm{V} \approx 60\,\mathrm{V}$.

:::dimostrazione
Según la expresión de la energía potencial de dos cargas puntuales, una carga de prueba $q_0$ a una distancia $r$ de $Q$ tiene energía potencial $U = \dfrac{kQq_0}{r}$. Por la definición de potencial se divide por $q_0$ y se obtiene $V = \dfrac{kQ}{r}$.
:::
::::

::::teorema{#sovrapposizione-potenziale titolo="Potencial de un sistema de cargas"}
El potencial producido en un punto $P$ por las cargas puntuales $Q_1, \dots, Q_n$, situadas a distancias $r_1, \dots, r_n$ de $P$, es la suma de los potenciales de las cargas individuales,
$$
V(P) = \sum_{i=1}^{n} \frac{k Q_i}{r_i} .
$$
La suma es de escalares, por lo que no requiere descomponer vectores en componentes y, por este motivo, el potencial se calcula más fácilmente que el campo. En el punto medio entre dos cargas $+q$ y $-q$, el potencial es nulo porque los dos términos son opuestos, mientras que el campo es distinto de cero porque los dos campos tienen el mismo sentido. El potencial en un punto mide el trabajo externo por unidad de carga necesario para llevar lentamente una carga desde el infinito hasta ese punto. El campo mide la fuerza por unidad de carga en ese punto.

:::dimostrazione
Por el principio de superposición, el campo es $\vec{E} = \sum_i \vec{E}_i$. Según la relación entre la diferencia de potencial y el campo, con la referencia en el infinito,
$$
V(P) = \int_P^{\infty} \vec{E} \cdot d\vec{\ell} = \sum_{i=1}^{n} \int_P^{\infty} \vec{E}_i \cdot d\vec{\ell} = \sum_{i=1}^{n} \frac{k Q_i}{r_i} ,
$$
donde en el último paso se ha utilizado el potencial de una carga puntual para cada término.
:::
::::

::::teorema{#potenziale-dipolo titolo="Potencial de un dipolo a gran distancia"}
Un dipolo está formado por las cargas $+q$ y $-q$ separadas una distancia $d$, con momento dipolar $\vec{p}$ de módulo $p = qd$, dirigido de la carga negativa a la positiva. En un punto $P$ situado a una distancia $r$ del centro del dipolo, con $r$ mucho mayor que $d$, y tal que el segmento que va del centro a $P$ forma un ángulo $\theta$ con $\vec{p}$, el potencial es
$$
V \approx \frac{k\, p \cos\theta}{r^2} .
$$
El potencial es nulo en el plano perpendicular al dipolo que pasa por su centro, donde $\theta = 90^\circ$, y decrece como $\dfrac{1}{r^2}$, más rápidamente que el de una carga puntual, porque a gran distancia las contribuciones de las dos cargas casi se compensan.

::grafico{assi=0 uguale=1 linee="-1.13,-0.59 -1.23,-0.57 -1.32,-0.53 -1.40,-0.48 -1.47,-0.41 -1.53,-0.34 -1.57,-0.26 -1.61,-0.17 -1.63,-0.06 -1.63,0.06 -1.61,0.17 -1.57,0.27 -1.52,0.35 -1.46,0.42 -1.39,0.48 -1.32,0.53 -1.22,0.57 -1.12,0.59 -0.99,0.59 -0.88,0.57 -0.79,0.54 -0.71,0.49 -0.64,0.43 -0.58,0.36 -0.53,0.27 -0.49,0.18 -0.47,0.07 -0.47,-0.04 -0.49,-0.16 -0.52,-0.25 -0.57,-0.34 -0.62,-0.41 -0.69,-0.47 -0.77,-0.53 -0.86,-0.57 -0.96,-0.59 -1.09,-0.60 -1.13,-0.59;-1.24,-0.96 -1.40,-0.93 -1.55,-0.87 -1.67,-0.80 -1.78,-0.71 -1.88,-0.60 -1.96,-0.48 -2.02,-0.34 -2.06,-0.19 -2.08,-0.01 -2.07,0.17 -2.03,0.33 -1.96,0.47 -1.89,0.59 -1.79,0.70 -1.68,0.79 -1.56,0.87 -1.42,0.92 -1.25,0.96 -1.06,0.96 -0.90,0.93 -0.76,0.87 -0.64,0.79 -0.53,0.69 -0.44,0.58 -0.37,0.45 -0.32,0.31 -0.29,0.14 -0.28,-0.05 -0.30,-0.23 -0.34,-0.38 -0.41,-0.52 -0.49,-0.64 -0.58,-0.74 -0.69,-0.83 -0.83,-0.90 -0.98,-0.95 -1.16,-0.96 -1.24,-0.96;-1.47,-1.47 -1.72,-1.43 -1.94,-1.35 -2.13,-1.24 -2.30,-1.10 -2.44,-0.95 -2.56,-0.77 -2.66,-0.57 -2.73,-0.34 -2.77,-0.07 -2.75,0.22 -2.70,0.46 -2.61,0.68 -2.50,0.87 -2.37,1.03 -2.21,1.18 -2.03,1.30 -1.83,1.39 -1.59,1.46 -1.31,1.47 -1.06,1.43 -0.84,1.34 -0.66,1.23 -0.50,1.08 -0.38,0.91 -0.27,0.71 -0.20,0.48 -0.16,0.23 -0.15,-0.06 -0.17,-0.33 -0.23,-0.58 -0.31,-0.79 -0.42,-0.98 -0.56,-1.14 -0.73,-1.28 -0.92,-1.38 -1.15,-1.45 -1.43,-1.47 -1.47,-1.47;1.30,-1.47 1.58,-1.46 1.82,-1.40 2.03,-1.30 2.21,-1.18 2.36,-1.04 2.50,-0.87 2.61,-0.68 2.70,-0.47 2.75,-0.23 2.77,0.06 2.73,0.33 2.66,0.56 2.57,0.76 2.45,0.94 2.30,1.10 2.14,1.23 1.95,1.34 1.73,1.42 1.47,1.47 1.20,1.46 0.96,1.40 0.76,1.30 0.59,1.17 0.44,1.01 0.33,0.83 0.24,0.62 0.18,0.38 0.15,0.11 0.15,-0.18 0.19,-0.44 0.26,-0.67 0.36,-0.88 0.48,-1.06 0.63,-1.21 0.81,-1.33 1.02,-1.42 1.27,-1.47 1.30,-1.47;1.07,-0.96 1.26,-0.96 1.43,-0.92 1.57,-0.86 1.69,-0.78 1.80,-0.69 1.89,-0.58 1.97,-0.46 2.03,-0.32 2.07,-0.16 2.08,0.02 2.06,0.20 2.02,0.35 1.95,0.49 1.87,0.61 1.78,0.71 1.67,0.80 1.54,0.88 1.40,0.93 1.23,0.96 1.04,0.96 0.88,0.92 0.74,0.86 0.62,0.78 0.52,0.68 0.43,0.56 0.36,0.43 0.31,0.28 0.28,0.11 0.28,-0.08 0.30,-0.25 0.35,-0.40 0.42,-0.54 0.50,-0.66 0.60,-0.76 0.71,-0.84 0.85,-0.91 1.00,-0.95 1.07,-0.96;0.96,-0.59 1.09,-0.60 1.20,-0.58 1.30,-0.54 1.38,-0.49 1.45,-0.43 1.51,-0.37 1.56,-0.29 1.60,-0.20 1.63,-0.09 1.63,0.03 1.62,0.14 1.58,0.24 1.54,0.32 1.48,0.40 1.42,0.46 1.34,0.52 1.25,0.56 1.15,0.59 1.03,0.60 0.91,0.58 0.82,0.55 0.73,0.50 0.66,0.45 0.60,0.38 0.55,0.30 0.50,0.21 0.48,0.11 0.47,-0.01 0.48,-0.12 0.51,-0.22 0.55,-0.31 0.61,-0.39 0.67,-0.46 0.74,-0.51 0.83,-0.55 0.93,-0.59 0.96,-0.59" segmenti="0,-3,0,3" punti="1,0,pieno;-1,0,pieno" etichette="0.15,2.6,V = 0;0.85,0.18,+q;-1.2,0.18,−q" xmin=-4.5 xmax=4.5 ymin=-3 ymax=3 titolo="Líneas equipotenciales de un dipolo en el plano que lo contiene. Son curvas cerradas alrededor de cada carga, con potenciales opuestos en posiciones simétricas, y el plano de simetría tiene potencial nulo"}

:::dimostrazione
Sean $r_+$ y $r_-$ las distancias de $P$ a las cargas $+q$ y $-q$. Según la expresión del potencial de un sistema de cargas,
$$
V = kq \left( \frac{1}{r_+} - \frac{1}{r_-} \right) = kq\, \frac{r_- - r_+}{r_+\, r_-} .
$$
Si $r$ es mucho mayor que $d$, los segmentos que van de $P$ a las dos cargas son casi paralelos. La diferencia $r_- - r_+$ es aproximadamente la proyección del segmento de longitud $d$ sobre la dirección de $P$, es decir, $d\cos\theta$, y el producto $r_+ r_-$ es aproximadamente $r^2$. Al sustituir se obtiene $V \approx \dfrac{kqd\cos\theta}{r^2} = \dfrac{kp\cos\theta}{r^2}$.
:::
::::

## Potencial de distribuciones continuas

:::osservazione{#potenziale-distribuzione-continua titolo="Potencial de una distribución continua"}
Se divide la distribución en elementos de carga $dq$, cada uno tan pequeño que puede considerarse puntual. El elemento situado a una distancia $r$ de $P$ aporta la contribución $\dfrac{k\,dq}{r}$ y, según la expresión del potencial de un sistema de cargas, el potencial total es la suma de las contribuciones, que en el límite se convierte en
$$
V(P) = k \int \frac{dq}{r} ,
$$
con $dq = \lambda\, d\ell$ para una distribución lineal, $dq = \sigma\, dA$ para una superficial y $dq = \rho\, d\tau$ para una volumétrica, donde $d\tau$ es el elemento de volumen. El integrando es un escalar, por lo que se evita el cálculo de las componentes necesario para el campo. Para las integrales múltiples, véase el tema sobre integrales dobles y triples de Cálculo II. La fórmula presupone $V = 0$ en el infinito y, por tanto, se aplica a las distribuciones contenidas en una región acotada.
:::

::::teorema{#potenziale-anello titolo="Potencial de un anillo en su eje"}
Un anillo delgado de radio $R$ tiene la carga $Q$ distribuida uniformemente. En un punto $P$ del eje del anillo situado a una distancia $x$ del centro, el potencial es
$$
V(x) = \frac{kQ}{\sqrt{R^2 + x^2}} .
$$
Para una carga positiva, el potencial es máximo en el centro, donde vale $\dfrac{kQ}{R}$, y para $x$ mucho mayor que $R$ tiende a $\dfrac{kQ}{|x|}$, el potencial de una carga puntual. Por ejemplo, para $R = 5{,}0\,\mathrm{cm}$ y $Q = 10\,\mathrm{nC}$, el potencial en el centro vale $\dfrac{8{,}99 \cdot 10^9 \cdot 1{,}0 \cdot 10^{-8}}{0{,}050}\,\mathrm{V} \approx 1{,}8\,\mathrm{kV}$.

::grafico{assi=0 uguale=1 curve="0.35*cos(t),2*sin(t),0,6.29" linee="-1,0 5.6,0" segmenti="0,2,4,0;0,0,0,2" punti="0,2,pieno,dq;4,0,pieno,P;0,0,pieno" etichette="-0.45,1,R;2,-0.35,x;2.25,1.35,r" xmin=-1.2 xmax=5.8 ymin=-2.4 ymax=2.6 titolo="Cada elemento $dq$ del anillo se encuentra a la misma distancia de $P$, igual a $r = \sqrt{R^2 + x^2}$, por lo que el potencial en $P$ es $\dfrac{kQ}{r}$"}

:::dimostrazione
Según la expresión del potencial de una distribución continua, $V = k \displaystyle\int \frac{dq}{r}$. Cada elemento $dq$ del anillo se encuentra a la misma distancia de $P$, igual a $r = \sqrt{R^2 + x^2}$, por el teorema de Pitágoras en el triángulo rectángulo de catetos $R$ y $x$. El denominador es constante y se saca de la integral, por lo que
$$
V = \frac{k}{\sqrt{R^2 + x^2}} \int dq = \frac{kQ}{\sqrt{R^2 + x^2}} .
$$
:::
::::

::::teorema{#potenziale-disco titolo="Potencial de un disco en su eje"}
Un disco delgado de radio $R$ tiene una carga distribuida uniformemente con densidad superficial $\sigma$. En un punto del eje del disco situado a una distancia $x > 0$ del centro, el potencial es
$$
V(x) = \frac{\sigma}{2\varepsilon_0} \left( \sqrt{R^2 + x^2} - x \right) .
$$
En el centro del disco el potencial vale $\dfrac{\sigma R}{2\varepsilon_0}$. Para $x$ mucho mayor que $R$ se tiene $\sqrt{R^2 + x^2} - x = \dfrac{R^2}{\sqrt{R^2 + x^2} + x} \approx \dfrac{R^2}{2x}$, por lo que $V \approx \dfrac{\sigma \pi R^2}{4\pi\varepsilon_0\, x} = \dfrac{kQ}{x}$, siendo $Q = \sigma \pi R^2$ la carga del disco, como en el caso de una carga puntual.

:::dimostrazione
Se divide el disco en anillos concéntricos de radio $s$ y espesor $ds$. Cada anillo tiene área $2\pi s\, ds$ y carga $dq = 2\pi\sigma s\, ds$. Según la expresión del potencial de un anillo en su eje, su contribución es $\dfrac{k\, dq}{\sqrt{s^2 + x^2}}$, por lo que
$$
\begin{aligned}
V &= \int_0^R \frac{2\pi k \sigma\, s}{\sqrt{s^2 + x^2}}\, ds \\[6pt]
&= 2\pi k \sigma \left[ \sqrt{s^2 + x^2} \right]_0^R \\[6pt]
&= \frac{\sigma}{2\varepsilon_0} \left( \sqrt{R^2 + x^2} - x \right) ,
\end{aligned}
$$
donde se han utilizado $2\pi k = \dfrac{2\pi}{4\pi\varepsilon_0} = \dfrac{1}{2\varepsilon_0}$ y $\sqrt{x^2} = x$ para $x > 0$.
:::
::::

:::richiamo{titolo="Campo de una distribución con simetría esférica"}
Para una carga $Q$ distribuida con simetría esférica en una esfera de radio $R$, el campo es radial y, a una distancia $r$ del centro, vale $E = \dfrac{kQ}{r^2}$ para $r \geq R$. En el interior, para $r < R$, el campo es nulo si la carga está sobre una corteza esférica delgada y vale $E = \dfrac{kQ\,r}{R^3}$ si la carga está distribuida uniformemente en el volumen (tema sobre el flujo del campo eléctrico y la ley de Gauss).
:::

::::teorema{#potenziale-sfera titolo="Potencial de una esfera cargada"}
Una carga $Q$ está distribuida con simetría esférica en una esfera de radio $R$. En el exterior, para $r \geq R$, el potencial es el de una carga puntual situada en el centro, $V(r) = \dfrac{kQ}{r}$. En el interior se distinguen dos casos.

- Para una corteza esférica delgada el potencial es constante, $V(r) = \dfrac{kQ}{R}$.
- Para una esfera uniformemente cargada en todo su volumen,
$$
V(r) = \frac{kQ\,(3R^2 - r^2)}{2R^3} .
$$

En el segundo caso, el potencial en el centro es $\dfrac{3}{2}$ del potencial en la superficie. En ambos casos $V$ es continuo en $r = R$, mientras que el campo de la corteza es discontinuo en la superficie.

::grafico{f="x<1 ? (3-x^2)/2 : 1/x;x<1 ? x : 1/x^2" segmenti="1,0,1,1.5" etichette="1.05,1.62,R" xmin=0 xmax=4 ymin=0 ymax=1.8 nomi="r,V  E" legenda="V(r);E(r)" titolo="Potencial y campo de una esfera uniformemente cargada, con $R = 1$ y $\dfrac{kQ}{R} = 1$ y el campo en unidades de $\dfrac{kQ}{R^2}$. El potencial tiene un máximo en el centro, donde el campo es nulo"}

:::dimostrazione
El campo es radial, por lo que se integra a lo largo de un radio y, según la relación entre la diferencia de potencial y el campo, $V(r) = \displaystyle\int_r^{\infty} E(s)\, ds$. Para $r \geq R$ se tiene $V(r) = \displaystyle\int_r^{\infty} \frac{kQ}{s^2}\, ds = \frac{kQ}{r}$. Para $r < R$ se divide la integral en $r = R$,
$$
V(r) = V(R) + \int_r^R E(s)\, ds = \frac{kQ}{R} + \int_r^R E(s)\, ds .
$$
Para la corteza, el campo interior es nulo, por lo que $V(r) = \dfrac{kQ}{R}$. Para la esfera uniformemente cargada,
$$
V(r) = \frac{kQ}{R} + \frac{kQ}{R^3} \cdot \frac{R^2 - r^2}{2} = \frac{kQ\,(3R^2 - r^2)}{2R^3} .
$$
:::
::::

::::teorema{#potenziale-filo-infinito titolo="Diferencia de potencial en el campo de un hilo infinito"}
Un hilo rectilíneo infinito tiene una carga distribuida uniformemente con densidad lineal $\lambda$. Para dos puntos situados a distancias $r_A$ y $r_B$ del hilo,
$$
V_B - V_A = \frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_A}{r_B} .
$$
No se puede fijar el potencial nulo en el infinito porque para $r_B \to +\infty$ el logaritmo diverge. En efecto, la carga del hilo se extiende hasta el infinito. Se elige entonces $V = 0$ a una distancia finita $r_0$ y se obtiene $V(r) = \dfrac{\lambda}{2\pi\varepsilon_0} \ln \dfrac{r_0}{r}$. Para $\lambda = 10\,\mathrm{nC/m}$, la diferencia entre el potencial a $1{,}0\,\mathrm{cm}$ y el potencial a $10\,\mathrm{cm}$ del hilo es $2k\lambda \ln 10 \approx 4{,}1 \cdot 10^2\,\mathrm{V}$.

:::dimostrazione
Por la ley de Gauss, el campo del hilo es radial y vale $E = \dfrac{\lambda}{2\pi\varepsilon_0\, r}$ (tema sobre el flujo del campo eléctrico y la ley de Gauss). Al integrar a lo largo de un radio, por la relación entre la diferencia de potencial y el campo,
$$
V_B - V_A = -\int_{r_A}^{r_B} \frac{\lambda}{2\pi\varepsilon_0\, r}\, dr = -\frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_B}{r_A} = \frac{\lambda}{2\pi\varepsilon_0} \ln \frac{r_A}{r_B} .
$$
:::
::::

## Superficies equipotenciales

:::definizione{#superfici-equipotenziali titolo="Superficies equipotenciales"}
Una **superficie equipotencial** es el conjunto de puntos en los que el potencial tiene un valor dado $V_0$, es decir, la superficie de ecuación $V(x, y, z) = V_0$. Para una carga puntual, las superficies equipotenciales son esferas centradas en la carga y, para un campo uniforme, son planos perpendiculares al campo. El trabajo del campo sobre una carga que se desplaza entre dos puntos de la misma superficie equipotencial es nulo, ya que $W = -q\,\Delta V$ y $\Delta V = 0$.

::grafico{assi=0 uguale=1 curve="cos(t),sin(t),0,6.29;1.5*cos(t),1.5*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" vettori="0.3,0,3.7,0;0,0.3,0,3.7;-0.3,0,-3.7,0;0,-0.3,0,-3.7;0.21,0.21,2.62,2.62,E;-0.21,0.21,-2.62,2.62;-0.21,-0.21,-2.62,-2.62;0.21,-0.21,2.62,-2.62" punti="0,0,pieno,+Q" etichette="0.68,-1.02,V₁;0.62,-1.66,V₂;2.98,-1.1,V₃" xmin=-4 xmax=4 ymin=-4 ymax=4 legenda=0 titolo="Superficies equipotenciales de una carga positiva con saltos de potencial iguales, $V_1 = 3V_3$ y $V_2 = 2V_3$. Las esferas están más separadas donde el campo es más débil y las líneas de campo las atraviesan perpendicularmente"}

:::

::::teorema{#campo-perpendicolare-equipotenziali titolo="Campo y superficies equipotenciales"}
En cada punto, el campo electrostático es perpendicular a la superficie equipotencial que pasa por ese punto y está dirigido hacia los potenciales decrecientes. Si dos superficies equipotenciales próximas difieren en $\Delta V$ y están separadas una distancia $\Delta s$, el módulo del campo entre ellas es aproximadamente
$$
E \approx \frac{|\Delta V|}{\Delta s} .
$$
Por tanto, el campo es más intenso donde las superficies equipotenciales con el mismo salto de potencial están más juntas. Las líneas de campo y las superficies equipotenciales se dibujan conjuntamente. Conocidas unas, las otras se trazan perpendiculares a ellas.

:::dimostrazione
Según la relación entre la diferencia de potencial y el campo, un desplazamiento infinitesimal $d\vec{\ell}$ produce la variación $dV = -\vec{E} \cdot d\vec{\ell}$. Si $d\vec{\ell}$ es tangente a la superficie equipotencial, $dV = 0$ y, por tanto, $\vec{E} \cdot d\vec{\ell} = 0$. El campo es perpendicular a cualquier dirección tangente, es decir, a la superficie. Si $d\vec{\ell}$ tiene el mismo sentido que $\vec{E}$, se cumple $dV = -E\, d\ell < 0$, por lo que el potencial disminuye en el sentido del campo. Por último, a lo largo de la normal las dos superficies están separadas una distancia $\Delta s$ y se cumple $|\Delta V| \approx E\, \Delta s$, de donde se deduce la estimación del módulo.
:::
::::

## Campo a partir del gradiente del potencial

:::richiamo{titolo="Gradiente"}
El gradiente de una función diferenciable $f(x, y, z)$ es el vector $\nabla f = \left( \dfrac{\partial f}{\partial x}, \dfrac{\partial f}{\partial y}, \dfrac{\partial f}{\partial z} \right)$, y la diferencial de $f$ es $df = \nabla f \cdot d\vec{r}$. El gradiente es perpendicular a los conjuntos de nivel de $f$ y está dirigido hacia los valores crecientes. Véase el tema sobre cálculo diferencial en varias variables de Cálculo II.
:::

::::teorema{#campo-gradiente-potenziale titolo="Campo a partir del gradiente del potencial"}
Si el potencial $V$ es diferenciable, el campo electrostático es
$$
\vec{E} = -\nabla V , \qquad \text{es decir} \qquad E_x = -\frac{\partial V}{\partial x} , \quad E_y = -\frac{\partial V}{\partial y} , \quad E_z = -\frac{\partial V}{\partial z} .
$$
Si $V$ depende solo de la distancia $r$ a un centro, el campo es radial con componente $E_r = -\dfrac{dV}{dr}$. El teorema permite calcular primero el potencial, que es una suma de escalares, y después el campo mediante una derivación. Por ejemplo, a partir del potencial de un anillo en su eje se obtiene
$$
E_x = -\frac{d}{dx}\, \frac{kQ}{\sqrt{R^2 + x^2}} = \frac{kQ\, x}{(R^2 + x^2)^{\frac{3}{2}}} ,
$$
que es el campo del anillo obtenido por integración en el tema sobre el campo eléctrico.

:::dimostrazione
Según la relación entre la diferencia de potencial y el campo, aplicada a un desplazamiento infinitesimal $d\vec{r}$, la variación del potencial es $dV = -\vec{E} \cdot d\vec{r}$. Por otra parte, $V$ es diferenciable, por lo que $dV = \nabla V \cdot d\vec{r}$. Al igualar se obtiene $(\vec{E} + \nabla V) \cdot d\vec{r} = 0$ para todo $d\vec{r}$, y un vector cuyo producto escalar con cualquier vector es nulo es el vector nulo. Por tanto, $\vec{E} = -\nabla V$.
:::
::::

:::esempio{titolo="Campo a partir de un potencial dado"}
En una región sin cargas el potencial es $V(x, y) = a\,(x^2 - y^2)$ con $a = 40\,\mathrm{V/m^2}$. A partir del gradiente del potencial se obtiene el campo
$$
E_x = -\frac{\partial V}{\partial x} = -2ax , \qquad E_y = -\frac{\partial V}{\partial y} = 2ay .
$$
En el punto de coordenadas $(1{,}0\,\mathrm{m};\ 0{,}50\,\mathrm{m})$ se tiene $\vec{E} = (-80\,\hat{\imath} + 40\,\hat{\jmath})\,\mathrm{V/m}$, de módulo $\sqrt{80^2 + 40^2}\,\mathrm{V/m} \approx 89\,\mathrm{V/m}$. Las líneas equipotenciales $x^2 - y^2 = \text{constante}$ son hipérbolas y el campo es perpendicular a ellas en cada punto.
:::

## Energía de un sistema de cargas

::::teorema{#energia-sistema-cariche titolo="Energía electrostática de un sistema de cargas"}
La energía potencial electrostática de un sistema de cargas puntuales $q_1, \dots, q_n$, siendo $r_{ij}$ la distancia entre $q_i$ y $q_j$, es la suma de las contribuciones de todos los pares, contando cada par una sola vez,
$$
U = \sum_{i < j} \frac{k\, q_i q_j}{r_{ij}} .
$$
El valor $U$ es el trabajo externo necesario para formar el sistema llevando las cargas una a una desde el infinito, con velocidad despreciable. El valor $-U$ es el trabajo externo necesario para volver a separarlas hasta distancias infinitas. Por ejemplo, para las cargas $+q$, $+q$, $-q$ en los vértices de un triángulo equilátero de lado $a$ hay tres pares y $U = \dfrac{kq^2}{a}(1 - 1 - 1) = -\dfrac{kq^2}{a}$. Con $q = 1{,}0\,\mu\mathrm{C}$ y $a = 3{,}0\,\mathrm{cm}$ se obtiene $U \approx -0{,}30\,\mathrm{J}$.

::grafico{assi=0 uguale=1 linee="0,0 4,0 2,3.464 0,0" punti="0,0,pieno,q₁;4,0,pieno,q₂;2,3.464,pieno,q₃" etichette="1.9,-0.4,r₁₂;0.55,1.85,r₁₃;3.05,1.85,r₂₃" xmin=-0.8 xmax=4.8 ymin=-0.8 ymax=4 titolo="Tres cargas y las tres distancias $r_{12}$, $r_{13}$, $r_{23}$. La energía del sistema tiene un término por cada par"}

:::dimostrazione
Se lleva $q_1$ desde el infinito hasta su posición. No hay otras cargas, por lo que no hay campo y el trabajo externo es nulo. A continuación se lleva $q_2$. La carga se mueve en el campo de $q_1$ y el trabajo externo, opuesto al trabajo del campo porque la energía cinética sigue siendo nula, es $q_2 V_1 = \dfrac{k q_1 q_2}{r_{12}}$, donde $V_1$ es el potencial de $q_1$ en la posición final de $q_2$. La carga $q_3$ se mueve en el campo de $q_1$ y $q_2$, por lo que, según la expresión del potencial de un sistema de cargas, el trabajo externo es $q_3 \left( \dfrac{k q_1}{r_{13}} + \dfrac{k q_2}{r_{23}} \right)$. Al continuar, la carga $q_j$ aporta un término por cada carga $q_i$ con $i < j$ ya presente, y la suma de todos los trabajos da el resultado enunciado.
:::
::::

:::osservazione{#energia-come-somma-potenziali titolo="Energía como suma de productos de cargas por potenciales"}
Si $V_i$ es el potencial en la posición de $q_i$ producido por todas las *demás* cargas, la energía del sistema se escribe
$$
U = \frac{1}{2} \sum_{i=1}^{n} q_i V_i .
$$
En efecto, la suma $\sum_i q_i V_i$ contiene cada par dos veces, una como $q_i \dfrac{k q_j}{r_{ij}}$ y otra como $q_j \dfrac{k q_i}{r_{ij}}$, y el factor $\dfrac{1}{2}$ permite contarlo una sola vez. Para una distribución continua, se forma el sistema añadiendo carga poco a poco. Para una corteza esférica de radio $R$ que ya tiene la carga $q$, el potencial en la superficie es $\dfrac{kq}{R}$ y llevar desde el infinito la carga $dq$ requiere el trabajo $\dfrac{kq}{R}\,dq$. Por tanto, la energía de una corteza con carga $Q$ es
$$
U = \int_0^Q \frac{kq}{R}\, dq = \frac{kQ^2}{2R} = \frac{1}{2} Q V .
$$
Para la energía almacenada en los condensadores y en el campo eléctrico, véase el tema sobre conductores, condensadores y dieléctricos.
:::

## Movimiento de cargas y conservación de la energía

:::richiamo{titolo="Teorema de la energía cinética"}
El trabajo total de las fuerzas que actúan sobre una partícula de masa $m$ que va de $A$ a $B$ es igual a la variación de su energía cinética, $W_{\text{tot}} = \dfrac{1}{2} m v_B^2 - \dfrac{1}{2} m v_A^2$ (tema sobre el trabajo y la energía).
:::

::::teorema{#conservazione-energia-cariche titolo="Conservación de la energía para una carga en un campo electrostático"}
Considérese una partícula de masa $m$ y carga $q$ sometida únicamente a la fuerza de un campo electrostático, con peso despreciable. Entonces se conserva la suma de la energía cinética y la energía potencial eléctrica. Para dos puntos $A$ y $B$ de la trayectoria,
$$
\frac{1}{2} m v_A^2 + q V_A = \frac{1}{2} m v_B^2 + q V_B .
$$
Una partícula que parte del reposo y atraviesa una diferencia de potencial de valor absoluto $|\Delta V|$, en el sentido en el que disminuye su energía potencial, alcanza la velocidad
$$
v = \sqrt{\frac{2\, |q|\, |\Delta V|}{m}} .
$$
Por ejemplo, un electrón acelerado desde el reposo con $100\,\mathrm{V}$ alcanza $v = \sqrt{\dfrac{2 \cdot 1{,}60 \cdot 10^{-19} \cdot 100}{9{,}11 \cdot 10^{-31}}}\,\mathrm{m/s} \approx 5{,}9 \cdot 10^6\,\mathrm{m/s}$. El peso del electrón, aproximadamente $9 \cdot 10^{-30}\,\mathrm{N}$, es despreciable frente a fuerzas eléctricas como $eE \approx 1{,}6 \cdot 10^{-17}\,\mathrm{N}$ en un campo de solo $100\,\mathrm{V/m}$.

:::dimostrazione
Por el teorema de la energía cinética, el trabajo de la fuerza eléctrica, que es la única fuerza, es igual a la variación de la energía cinética, $W_{A \to B} = \dfrac{1}{2} m v_B^2 - \dfrac{1}{2} m v_A^2$. Por la definición de potencial, $W_{A \to B} = q\,(V_A - V_B)$. Al igualar las dos expresiones y reordenar se obtiene el resultado enunciado. Con $v_A = 0$ se tiene $\dfrac{1}{2} m v_B^2 = q\,(V_A - V_B) = |q|\,|\Delta V|$, de donde se deduce la fórmula de la velocidad.
:::
::::

:::osservazione{#distanza-minima-avvicinamento titolo="Distancia de máxima aproximación"}
Una partícula de carga $q$ y energía cinética $K_0$, muy alejada de una carga fija $Q$ del mismo signo, se mueve hacia $Q$ a lo largo de la recta que las une. La fuerza es repulsiva, por lo que la partícula se frena hasta detenerse a la **distancia mínima** $r_{\min}$ y después retrocede. Por conservación de la energía, con $V = 0$ en el infinito,
$$
K_0 = \frac{k\, q Q}{r_{\min}} \quad\Longrightarrow\quad r_{\min} = \frac{k\, q Q}{K_0} .
$$
Para una partícula alfa, de carga $2e$, con $K_0 = 5{,}0\,\mathrm{MeV}$, que se dirige hacia un núcleo de oro de carga $79e$ considerado en reposo por tener una masa mucho mayor, se obtiene $r_{\min} = \dfrac{8{,}99 \cdot 10^9 \cdot 158 \cdot (1{,}60 \cdot 10^{-19})^2}{5{,}0 \cdot 10^6 \cdot 1{,}60 \cdot 10^{-19}}\,\mathrm{m} \approx 4{,}5 \cdot 10^{-14}\,\mathrm{m}$.

::grafico{f="2/x;1" punti="2,1,pieno" segmenti="2,0,2,1" etichette="2.4,0.2,r min;5.3,1.15,K₀" xmin=0 xmax=6 ymin=0 ymax=3 nomi="r,U" legenda="U(r) = \dfrac{kqQ}{r};K_0" titolo="La partícula solo puede encontrarse donde $U(r) \leq K_0$. La recta de ordenada $K_0$ corta la curva de la energía potencial en el punto de retorno $r_{\min}$"}

:::
