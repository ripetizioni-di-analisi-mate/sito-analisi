---
titolo: Flujo eléctrico y ley de Gauss
sommario: Qué mide el flujo del campo eléctrico a través de una superficie, por qué el flujo saliente de una superficie cerrada depende solo de la carga encerrada, cómo se obtiene mediante la ley de Gauss el campo de las distribuciones con simetría esférica, cilíndrica y plana, y cuál es la forma local de esta ley.
---

## Flujo del campo eléctrico

En todo este tema las cargas están en reposo en un sistema de referencia inercial y se encuentran en el vacío.

:::richiamo{titolo="Flujo de un campo vectorial"}
Sea $S$ una superficie regular orientada, con vector unitario normal $\hat{n}$ que varía de forma continua sobre la superficie, y sea $\vec{F}$ un campo vectorial continuo en $S$. El flujo de $\vec{F}$ a través de $S$ es la integral de superficie $\displaystyle\iint_S \vec{F} \cdot \hat{n}\, dA$, donde $dA$ es el elemento de área. Véase el tema sobre superficies, flujos y teoremas de Gauss y Stokes de Cálculo II.
:::

:::definizione{#flusso-campo-elettrico titolo="Flujo del campo eléctrico"}
Sea $S$ una superficie orientada, con vector unitario normal $\hat{n}$. El **flujo del campo eléctrico** a través de $S$ es
$$
\Phi_E = \iint_S \vec{E} \cdot \hat{n}\, dA = \iint_S E \cos\theta \, dA ,
$$
donde $\theta$ es el ángulo entre $\vec{E}$ y $\hat{n}$ en el punto de la superficie considerado. El flujo es una magnitud escalar y se mide en $\mathrm{N \cdot m^2/C}$. El producto $\hat{n}\,dA$ se denota también por $d\vec{A}$ y se llama vector elemento de superficie.

Si la superficie es plana, de área $A$, y el campo es uniforme, el integrando es constante y
$$
\Phi_E = E A \cos\theta .
$$
El flujo es máximo cuando el campo es perpendicular a la superficie, es decir, paralelo a $\hat{n}$, y es nulo cuando el campo es paralelo a la superficie. El flujo que atraviesa un cuadrado de lado $0{,}10\,\mathrm{m}$ en un campo uniforme de $2{,}0 \cdot 10^3\,\mathrm{N/C}$ que forma un ángulo $\theta = 30^\circ$ con la normal es $2{,}0 \cdot 10^3 \cdot 0{,}010 \cdot \cos 30^\circ\,\mathrm{N \cdot m^2/C} \approx 17\,\mathrm{N \cdot m^2/C}$.

::grafico{assi=0 uguale=1 linee="1.972,2.726 4.028,0.274" segmenti="0,0.4,5.8,0.4;0,0.95,5.8,0.95;0,1.5,5.8,1.5;0,2.05,5.8,2.05;0,2.6,5.8,2.6" vettori="0.1,2.6,1.5,2.6,E;3,1.5,3.996,2.336,n̂" punti="3,1.5,pieno" etichette="3.908,1.728,θ;1.622,2.826,S" xmin=-0.2 xmax=6 ymin=-0.1 ymax=3.1 titolo="Superficie plana $S$ en un campo uniforme. El flujo $\Phi_E = E A \cos\theta$ depende del ángulo $\theta$ entre $\vec{E}$ y la normal $\hat{n}$"}

:::

:::osservazione{#flusso-e-linee-di-campo titolo="Flujo y líneas de campo"}
Las líneas de campo se dibujan con una densidad proporcional al módulo del campo, es decir, de modo que el número de líneas que atraviesan una pequeña superficie perpendicular al campo sea proporcional a $E\,dA$. Con esta convención, el flujo a través de una superficie es proporcional al número de líneas que la atraviesan, contadas con signo positivo si pasan en el sentido de $\hat{n}$ y con signo negativo si pasan en sentido opuesto. Al inclinar una superficie plana respecto a un campo uniforme, el número de líneas que la atraviesan disminuye en proporción a $\cos\theta$, de acuerdo con la fórmula $E A \cos\theta$. Para el trazado de las líneas de campo, véase el tema sobre el campo eléctrico.
:::

## Flujo a través de una superficie cerrada

:::definizione{#flusso-superficie-chiusa titolo="Flujo saliente de una superficie cerrada"}
Una superficie cerrada $S$, como una esfera o la superficie de un cubo, divide el espacio en una región interior acotada y una región exterior. En una superficie cerrada se elige por convenio en cada punto el vector unitario normal **saliente** de la región interior, y el flujo
$$
\Phi_E = \oint_S \vec{E} \cdot \hat{n}\, dA
$$
se llama flujo saliente de $S$. El círculo que aparece en el signo de integral indica que la superficie es cerrada. Donde el campo sale de la superficie, la contribución al flujo es positiva, y donde entra, es negativa. Por tanto, un flujo saliente positivo indica que salen de $S$ más líneas de campo de las que entran, y un flujo nulo indica que salen tantas como entran.
:::

:::esempio{titolo="Cubo en un campo uniforme"}
Un cubo de arista $\ell$ se encuentra en un campo uniforme $\vec{E} = E\,\hat{\imath}$, con las caras paralelas a los planos coordenados. En la cara por la que entra el campo, el vector unitario saliente es $-\hat{\imath}$, por lo que el flujo es $-E\ell^2$. En la cara opuesta, el vector unitario saliente es $\hat{\imath}$ y el flujo es $+E\ell^2$. En las otras cuatro caras el campo es paralelo a la superficie, por lo que el flujo es nulo. El flujo saliente total es
$$
\Phi_E = -E\ell^2 + E\ell^2 + 0 = 0 .
$$
Cada línea de campo que entra en el cubo sale de él, y las dos contribuciones se compensan. Con $E = 2{,}0 \cdot 10^3\,\mathrm{N/C}$ y $\ell = 0{,}10\,\mathrm{m}$, el flujo a través de cada una de las dos caras perpendiculares al campo tiene módulo $20\,\mathrm{N \cdot m^2/C}$ y el flujo total es cero.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="2,0.5 4,0.5 4,2.5 2,2.5" segmenti="0,0.9,6,0.9;0,1.5,6,1.5;0,2.1,6,2.1" vettori="0.1,2.1,1.4,2.1,E;2,1.5,1,1.5,n̂₁;4,1.5,5,1.5,n̂₂" etichette="2.1,2.75,cara 1;3.35,2.75,cara 2" xmin=-0.1 xmax=6.1 ymin=0.1 ymax=3.1 titolo="Cubo en un campo uniforme visto de lado. El flujo es $-E\ell^2$ a través de la cara 1, $+E\ell^2$ a través de la cara 2 y nulo a través de las caras paralelas al campo, por lo que el flujo total es cero"}

:::

## Ley de Gauss

:::richiamo{titolo="Campo de una carga puntual"}
Una carga puntual $q$ en reposo en el punto $O$ genera, en el punto situado a una distancia $r$ de $O$, el campo $\vec{E} = \dfrac{1}{4\pi\varepsilon_0} \dfrac{q}{r^2}\,\hat{r}$, donde $\hat{r}$ es el vector unitario dirigido desde $O$ hacia dicho punto. Véase el tema sobre el campo eléctrico.
:::

::::teorema{#flusso-carica-puntiforme titolo="Flujo del campo de una carga puntual a través de una esfera"}
El flujo saliente del campo de una carga puntual $q$ a través de una esfera de radio $R$ centrada en ella es
$$
\Phi_E = \frac{q}{\varepsilon_0} ,
$$
sea cual sea el radio $R$. El resultado depende de la ley $\dfrac{1}{r^2}$ que sigue el campo, ya que el área de la esfera crece como $R^2$ y los dos factores se compensan. Para una carga de $1{,}0\,\mathrm{nC}$, el flujo vale $\dfrac{1{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{N \cdot m^2/C} \approx 113\,\mathrm{N \cdot m^2/C}$.

:::dimostrazione
En la esfera, el vector unitario normal saliente es $\hat{n} = \hat{r}$ y el campo tiene el mismo módulo en todos los puntos, por lo que $\vec{E} \cdot \hat{n} = \dfrac{q}{4\pi\varepsilon_0 R^2}$ es constante en toda la superficie. Por tanto,
$$
\Phi_E = \frac{q}{4\pi\varepsilon_0 R^2} \oint_S dA = \frac{q}{4\pi\varepsilon_0 R^2} \cdot 4\pi R^2 = \frac{q}{\varepsilon_0} .
$$
:::
::::

:::definizione{#angolo-solido titolo="Ángulo sólido"}
Sea $dA$ un elemento de superficie situado a una distancia $r$ de un punto $O$, con vector unitario normal $\hat{n}$ que forma un ángulo $\alpha$ con el vector unitario $\hat{r}$ dirigido desde $O$ hacia el elemento. El **ángulo sólido** bajo el que se ve el elemento desde $O$ es
$$
d\Omega = \frac{\hat{r} \cdot \hat{n}\, dA}{r^2} = \frac{dA \cos\alpha}{r^2} .
$$
El producto $dA\cos\alpha$ es la proyección del elemento sobre la esfera de centro $O$ y radio $r$. Al dividir por $r^2$ se obtiene el área que delimita sobre la esfera de radio unidad el cono de vértice $O$ que se apoya en el elemento. El ángulo sólido se mide en estereorradianes ($\mathrm{sr}$), es adimensional y tiene el signo de $\cos\alpha$. Una esfera de radio $R$ se ve desde su centro bajo un ángulo sólido $\dfrac{4\pi R^2}{R^2} = 4\pi$, que es el valor máximo y corresponde a todas las direcciones del espacio.

::grafico{unicolore=1 assi=0 uguale=1 curve="4*cos(t),4*sin(t),0.176,0.543;cos(t),sin(t),0.236,0.483" linee="3.267,1.712 4.25,1.024" segmenti="0,0,3.659,1.918;0,0,4.76,1.147;3.759,1.368,4.98,1.813" vettori="0,0,3.759,1.368;3.759,1.368,4.447,2.351,n̂" punti="0,0,pieno,q" etichette="4.483,1.736,α;4.2,0.574,dA;1.15,0.3,dΩ;1.9,0.95,r" xmin=-0.5 xmax=5.6 ymin=-0.6 ymax=2.9 titolo="El elemento $dA$, cuya normal $\hat{n}$ forma un ángulo $\alpha$ con la dirección radial, se ve desde la carga $q$ bajo un ángulo sólido $d\Omega = \dfrac{dA \cos\alpha}{r^2}$, que delimita en la esfera de radio unidad un área $d\Omega$"}

:::

::::teorema{#legge-di-gauss titolo="Ley de Gauss"}
Sea $S$ una superficie cerrada sin cargas puntuales sobre ella y sea $q_{\text{int}}$ la carga total contenida en la región encerrada por $S$. El flujo del campo eléctrico que sale de $S$ es
$$
\oint_S \vec{E} \cdot \hat{n}\, dA = \frac{q_{\text{int}}}{\varepsilon_0} .
$$
El campo $\vec{E}$ es el generado por *todas* las cargas, interiores y exteriores, mientras que el flujo depende *solo* de las cargas interiores. Si la carga se distribuye con una densidad volumétrica $\rho$, la carga interior es $q_{\text{int}} = \displaystyle\iiint_V \rho\, dV$, donde $V$ es la región encerrada por $S$. La ley relaciona el campo con las cargas que lo generan y, para distribuciones con un alto grado de simetría, permite calcular el campo sin sumar las contribuciones de las cargas individuales. El flujo saliente de una superficie cerrada que encierra las cargas $+3{,}0\,\mathrm{nC}$ y $-1{,}0\,\mathrm{nC}$ es $\dfrac{2{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{N \cdot m^2/C} \approx 226\,\mathrm{N \cdot m^2/C}$, sea cual sea la forma de la superficie.

::grafico{assi=0 uguale=1 curve="2.6*cos(t)+0.3*cos(2*t),1.6*sin(t)+0.25*sin(3*t),0,6.29" punti="-1,0.35,pieno,+q₁;0.9,-0.45,pieno,−q₂;3.7,1.3,pieno,+q₃" etichette="-2.1,1.45,S" xmin=-3.2 xmax=4.6 ymin=-2 ymax=2 titolo="El flujo del campo a través de la superficie cerrada $S$ es $\dfrac{q_1 - q_2}{\varepsilon_0}$. La carga exterior $q_3$ modifica el campo en $S$ sin contribuir al flujo total"}

:::dimostrazione
Se considera en primer lugar una carga puntual $q$ en el punto $O$. Por la definición de ángulo sólido, la contribución al flujo del elemento $dA$ de la superficie es
$$
\vec{E} \cdot \hat{n}\, dA = \frac{q}{4\pi\varepsilon_0}\,\frac{\hat{r} \cdot \hat{n}\, dA}{r^2} = \frac{q}{4\pi\varepsilon_0}\, d\Omega ,
$$
por lo que el flujo es $\dfrac{q}{4\pi\varepsilon_0}$ multiplicado por el ángulo sólido total, con su signo, bajo el que se ve $S$ desde $O$. Un cono elemental de vértice $O$ y ángulo sólido $d\Omega$ delimita en $S$ un elemento cada vez que la atraviesa, y cada uno de estos elementos aporta $+d\Omega$ si el cono sale de $S$ y $-d\Omega$ si entra.

- Si $O$ está en el interior de $S$, cada semirrecta que parte de $O$ atraviesa la superficie un número impar de veces, saliendo y entrando alternativamente. Las contribuciones se anulan por parejas y para cada dirección queda la contribución $+d\Omega$ de una salida. Por tanto, el ángulo sólido total es $4\pi$ y $\Phi_E = \dfrac{q}{4\pi\varepsilon_0} \cdot 4\pi = \dfrac{q}{\varepsilon_0}$.
- Si $O$ está en el exterior de $S$, cada semirrecta que parte de $O$ y corta la superficie la atraviesa un número par de veces, entrando y saliendo alternativamente. Las contribuciones se anulan por parejas, por lo que el ángulo sólido total es nulo y $\Phi_E = 0$.

Para una distribución cualquiera de cargas puntuales, el campo es la suma de los campos de las cargas individuales, por el **principio de superposición**, y el flujo depende linealmente del campo. Por tanto, el flujo total es la suma de los flujos de los campos de las cargas individuales, es decir, $\dfrac{q_i}{\varepsilon_0}$ por cada carga $q_i$ interior y cero por cada carga exterior, y la suma vale $\dfrac{q_{\text{int}}}{\varepsilon_0}$. Para una distribución continua se repite el razonamiento con los elementos de carga $\rho\,dV$.
:::
::::

:::osservazione{#cariche-esterne titolo="Papel de las cargas exteriores"}
Una carga exterior a $S$ modifica el campo en cada punto de la superficie y, por tanto, el flujo a través de cada porción de $S$. Las contribuciones positivas y negativas que produce se compensan y el flujo total permanece invariable. Por ejemplo, una carga puntual positiva situada fuera de una esfera produce un flujo entrante a través de la parte de la esfera orientada hacia la carga y un flujo saliente a través de la parte opuesta, cuya suma es nula. Análogamente, si las cargas interiores suman cero, el flujo saliente es nulo incluso cuando el campo en la superficie es distinto de cero.
:::

:::attenzione{#gauss-e-simmetria}
La ley de Gauss es válida para *toda* superficie cerrada y determina el valor de una integral del campo. En general, el valor del campo en cada punto queda indeterminado. Un dipolo eléctrico formado por las cargas $+q$ y $-q$ y encerrado en una esfera centrada en su punto medio tiene una carga neta interior nula, por lo que el flujo saliente de la esfera es cero. Sin embargo, el campo en la esfera es distinto de cero en casi todos los puntos, saliente del lado de $+q$ y entrante del lado de $-q$. La ley de Gauss permite obtener el módulo del campo solo cuando la simetría de la distribución permite sacarlo de la integral.
:::

## Cálculo del campo mediante la ley de Gauss

:::osservazione{#superficie-gaussiana titolo="Método de la superficie gaussiana"}
El campo de una distribución de carga con un alto grado de simetría se obtiene a partir de la ley de Gauss en cuatro pasos.

1. De la simetría de la distribución se deducen la dirección del campo y las variables de las que depende su módulo. Por ejemplo, para una distribución con simetría esférica, el campo es radial y su módulo depende solo de la distancia al centro.
2. Se elige una superficie cerrada, llamada **superficie gaussiana**, que pasa por el punto en el que se busca el campo y está formada por partes en las que el campo es perpendicular a la superficie y tiene módulo constante, y por partes en las que el campo es paralelo a la superficie.
3. Se calcula el flujo, que resulta ser el producto de la componente del campo por un área, y se calcula la carga interior a la superficie.
4. Se iguala el flujo a $\dfrac{q_{\text{int}}}{\varepsilon_0}$ y se despeja la componente del campo.

Las superficies gaussianas más utilizadas son la esfera concéntrica con la distribución para la simetría esférica, el cilindro coaxial para la simetría cilíndrica y el cilindro con las bases paralelas al plano cargado para la simetría plana. La superficie gaussiana es una superficie imaginaria y puede atravesar la distribución de carga.
:::

## Distribuciones con simetría esférica

::::teorema{#campo-guscio-sferico titolo="Campo de una corteza esférica cargada"}
Considérese una corteza esférica delgada de radio $R$ con carga $Q$ distribuida uniformemente sobre la superficie, con densidad superficial $\sigma = \dfrac{Q}{4\pi R^2}$. El campo en el punto situado a una distancia $r$ del centro es
$$
\vec{E} =
\begin{cases}
\vec{0} & \text{si } r < R \\[8pt]
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q}{r^2}\,\hat{r} & \text{si } r > R
\end{cases}
$$
donde $\hat{r}$ es el vector unitario radial dirigido hacia fuera desde el centro. En el exterior, la corteza genera el mismo campo que una carga puntual $Q$ situada en el centro, y en el interior el campo es nulo. Con $Q = 5{,}0\,\mathrm{nC}$ y $R = 0{,}20\,\mathrm{m}$, a $0{,}40\,\mathrm{m}$ del centro el campo vale $\dfrac{8{,}99 \cdot 10^9 \cdot 5{,}0 \cdot 10^{-9}}{0{,}40^2}\,\mathrm{N/C} \approx 281\,\mathrm{N/C}$, y en todos los puntos interiores vale cero. El mismo resultado se aplica a la fuerza gravitatoria de una corteza esférica de masa. Véase el tema sobre la gravitación de Física I.

:::dimostrazione
La distribución permanece invariable ante cualquier rotación alrededor de un eje que pase por el centro, por lo que el campo también debe permanecer invariable. De ello se deduce que el módulo del campo depende solo de la distancia $r$ al centro y que el campo es radial, $\vec{E} = E(r)\,\hat{r}$, ya que una componente perpendicular a $\hat{r}$ cambiaría de dirección al girar alrededor de la recta que une el centro con el punto, mientras que la distribución permanecería invariable.

Se elige como superficie gaussiana la esfera de radio $r$ concéntrica con la corteza. En ella se cumple $\hat{n} = \hat{r}$ y $E(r)$ es constante, por lo que el flujo saliente es
$$
\Phi_E = E(r) \cdot 4\pi r^2 .
$$
Si $r < R$, la esfera gaussiana no contiene cargas, por lo que $E(r) \cdot 4\pi r^2 = 0$ y $E(r) = 0$. Si $r > R$, la esfera gaussiana contiene toda la carga $Q$, por lo que $E(r) \cdot 4\pi r^2 = \dfrac{Q}{\varepsilon_0}$ y $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$.
:::
::::

::::teorema{#campo-sfera-piena titolo="Campo de una esfera uniformemente cargada"}
Considérese una esfera de radio $R$ con carga $Q$ distribuida uniformemente en el volumen, con densidad $\rho = \dfrac{3Q}{4\pi R^3}$, por ejemplo, una esfera de material aislante. El campo es $\vec{E} = E(r)\,\hat{r}$, con
$$
E(r) =
\begin{cases}
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q\,r}{R^3} = \dfrac{\rho\, r}{3\varepsilon_0} & \text{si } r \leq R \\[12pt]
\dfrac{1}{4\pi\varepsilon_0}\,\dfrac{Q}{r^2} & \text{si } r \geq R
\end{cases}
$$
El módulo del campo crece linealmente desde el centro hasta la superficie, donde alcanza el valor máximo $\dfrac{kQ}{R^2}$, y en el exterior coincide con el de una carga puntual $Q$ situada en el centro. Para una esfera con $Q = 10\,\mathrm{nC}$ y $R = 10\,\mathrm{cm}$, el campo vale aproximadamente $8{,}99 \cdot 10^3\,\mathrm{N/C}$ en la superficie y la mitad, aproximadamente $4{,}5 \cdot 10^3\,\mathrm{N/C}$, a $5{,}0\,\mathrm{cm}$ del centro.

::grafico{f="x<0 ? NaN : (x<=1 ? x : 1/x^2);x<0 ? NaN : (x<1 ? 0 : 1/x^2)" xmin=-0.3 xmax=4.2 ymin=-0.2 ymax=1.35 nomi="r,E" segmenti="1,0,1,1" etichette="1.05,-0.12,R" legenda="\text{esfera maciza};\text{corteza esférica}" titolo="Módulo del campo en función de la distancia al centro, con $r$ en unidades de $R$ y $E$ en unidades de $\dfrac{kQ}{R^2}$. Para $r > R$ los dos campos coinciden con el de una carga puntual"}

:::dimostrazione
La simetría es la misma que la de la corteza esférica, por lo que $\vec{E} = E(r)\,\hat{r}$ y el flujo saliente de la esfera gaussiana de radio $r$ concéntrica con la distribución es $E(r) \cdot 4\pi r^2$. Si $r \leq R$, la esfera gaussiana encierra la fracción $\dfrac{r^3}{R^3}$ del volumen cargado, por lo que $q_{\text{int}} = Q\,\dfrac{r^3}{R^3}$, y de la **ley de Gauss** se obtiene
$$
E(r) \cdot 4\pi r^2 = \frac{Q\,r^3}{\varepsilon_0 R^3}
\quad\Longrightarrow\quad
E(r) = \frac{Q\,r}{4\pi\varepsilon_0 R^3} .
$$
Al sustituir $Q = \dfrac{4}{3}\pi R^3 \rho$ se obtiene $E(r) = \dfrac{\rho\, r}{3\varepsilon_0}$. Si $r \geq R$, la carga interior es $Q$ y se obtiene $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$.
:::
::::

:::osservazione{#distribuzioni-sferiche-non-uniformi titolo="Distribuciones esféricas no uniformes y por capas"}
El método se aplica a cualquier densidad que dependa solo de la distancia al centro, $\rho = \rho(r)$, ya que la distribución sigue teniendo simetría esférica. La carga contenida en la esfera de radio $r$ se calcula sumando las cargas de las cortezas esféricas de radio $s$ y espesor $ds$, cuyo volumen es $4\pi s^2\,ds$,
$$
q_{\text{int}}(r) = \int_0^r \rho(s)\, 4\pi s^2\, ds ,
\qquad
E(r) = \frac{q_{\text{int}}(r)}{4\pi\varepsilon_0 r^2} .
$$
Con $\rho = \rho_0\,\dfrac{r}{R}$ para $r \leq R$, por ejemplo, se tiene $q_{\text{int}}(r) = \dfrac{\pi\rho_0 r^4}{R}$, por lo que en el interior $E(r) = \dfrac{\rho_0\, r^2}{4\varepsilon_0 R}$, que crece como el cuadrado de la distancia. Para una esfera hueca de radio interior $a$ y radio exterior $b$, uniformemente cargada entre ambos radios, el campo es nulo en la cavidad y para $a \leq r \leq b$ la carga interior es $\dfrac{4}{3}\pi\rho\,(r^3 - a^3)$. Para las distribuciones en capas concéntricas, como una esfera maciza rodeada por una corteza, el campo en cada región se obtiene del mismo modo, sumando las cargas de las capas contenidas en la esfera gaussiana.
:::

## Distribuciones con simetría cilíndrica

::::teorema{#campo-filo-infinito titolo="Campo de un hilo rectilíneo infinito"}
Considérese un hilo rectilíneo infinito con carga distribuida uniformemente, de densidad lineal $\lambda$. El campo en el punto situado a una distancia $r$ del hilo es perpendicular al hilo, está sobre la recta que une el punto con el hilo y tiene componente radial
$$
E(r) = \frac{\lambda}{2\pi\varepsilon_0 r} = \frac{2k\lambda}{r} .
$$
El campo decrece como $\dfrac{1}{r}$, más lentamente que el campo de una carga puntual. El modelo del hilo infinito describe un hilo cargado de longitud finita en los puntos cuya distancia al hilo es pequeña en comparación con la distancia a los extremos. Para $\lambda = 2{,}0\,\mathrm{nC/m}$, a $10\,\mathrm{cm}$ del hilo el campo vale $\dfrac{2 \cdot 8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-9}}{0{,}10}\,\mathrm{N/C} \approx 360\,\mathrm{N/C}$. El mismo resultado se obtiene integrando las contribuciones de los elementos del hilo. Véase el tema sobre el campo eléctrico.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="-1.5,-1 1.5,-1 1.5,1 -1.5,1" curve="1.5*cos(t),1+0.25*sin(t),0,6.29;1.5*cos(t),-1+0.25*sin(t),0,6.29" linee="0,-2.3 0,2.3" segmenti="0,-1.6,1.5,-1.6;1.75,-1,1.75,1" vettori="0.05,0.45,2.5,0.45,E;-0.05,0.45,-2.5,0.45;0.05,-0.45,2.5,-0.45;-0.05,-0.45,-2.5,-0.45;0.8,1,0.8,1.8,n̂" etichette="0.65,-1.95,r;1.9,0.05,h;-0.45,2.1,λ;0.12,-1.9,+;0.12,-1.3,+;0.12,1.3,+;0.12,1.9,+" xmin=-2.8 xmax=2.8 ymin=-2.4 ymax=2.4 titolo="La superficie gaussiana para el hilo infinito es un cilindro coaxial de radio $r$ y altura $h$. El campo es radial, perpendicular a la superficie lateral y paralelo a las bases"}

:::dimostrazione
La distribución permanece invariable bajo las traslaciones a lo largo del hilo, las rotaciones alrededor del hilo y las reflexiones respecto a un plano perpendicular al hilo o a un plano que lo contenga. La reflexión respecto al plano perpendicular al hilo que pasa por el punto invertiría el sentido de una componente del campo paralela al hilo, y la reflexión respecto al plano que contiene el hilo y el punto invertiría el sentido de una componente tangente a las circunferencias alrededor del hilo. Por tanto, ambas componentes son nulas. El campo es, pues, radial y, por la simetría de traslación y de rotación, su módulo depende solo de la distancia $r$.

Se elige como superficie gaussiana un cilindro coaxial con el hilo, de radio $r$ y altura $h$. En las dos bases el campo es paralelo a la superficie, por lo que el flujo a través de ellas es nulo. En la superficie lateral el campo es perpendicular a la superficie y tiene una componente constante $E(r)$, por lo que el flujo es $E(r) \cdot 2\pi r h$. El cilindro encierra un tramo de hilo de longitud $h$, con carga $\lambda h$, y de la **ley de Gauss** se obtiene
$$
E(r) \cdot 2\pi r h = \frac{\lambda h}{\varepsilon_0}
\quad\Longrightarrow\quad
E(r) = \frac{\lambda}{2\pi\varepsilon_0 r} .
$$
La altura $h$ se simplifica, ya que se elige arbitrariamente al definir la superficie gaussiana.
:::
::::

::::teorema{#campo-cilindro-carico titolo="Campo de un cilindro uniformemente cargado"}
Considérese un cilindro infinito de radio $R$ con carga distribuida uniformemente en el volumen con densidad $\rho$, y sea $\lambda = \rho\,\pi R^2$ la carga por unidad de longitud. El campo es radial y su componente radial a una distancia $r$ del eje es
$$
E(r) =
\begin{cases}
\dfrac{\rho\, r}{2\varepsilon_0} & \text{si } r \leq R \\[12pt]
\dfrac{\lambda}{2\pi\varepsilon_0 r} = \dfrac{\rho R^2}{2\varepsilon_0 r} & \text{si } r \geq R
\end{cases}
$$
En el exterior, el cilindro genera el mismo campo que un hilo situado en el eje con la misma carga por unidad de longitud. En el interior, el campo crece linealmente desde el eje hasta la superficie. Para $\rho = 1{,}0\,\mathrm{\mu C/m^3}$ y $R = 1{,}0\,\mathrm{cm}$, el campo en la superficie vale $\dfrac{1{,}0 \cdot 10^{-6} \cdot 0{,}010}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} \approx 565\,\mathrm{N/C}$.

::grafico{f="x<0 ? NaN : (x<=1 ? x : 1/x)" xmin=-0.3 xmax=5.2 ymin=-0.2 ymax=1.35 nomi="r,E" segmenti="1,0,1,1" etichette="1.05,-0.12,R" legenda="E(r)" titolo="Campo de un cilindro uniformemente cargado, con $r$ en unidades de $R$ y $E$ en unidades de $\dfrac{\rho R}{2\varepsilon_0}$. El campo crece linealmente en el interior y decrece como $\dfrac{1}{r}$ en el exterior"}

:::dimostrazione
La simetría es la misma que la del hilo infinito, por lo que el campo es radial y el flujo saliente del cilindro gaussiano coaxial de radio $r$ y altura $h$ es $E(r) \cdot 2\pi r h$. Si $r \leq R$, el cilindro gaussiano encierra un volumen $\pi r^2 h$ de material cargado y una carga $\rho\,\pi r^2 h$, por lo que
$$
E(r) \cdot 2\pi r h = \frac{\rho\,\pi r^2 h}{\varepsilon_0}
\quad\Longrightarrow\quad
E(r) = \frac{\rho\, r}{2\varepsilon_0} .
$$
Si $r \geq R$, la carga encerrada es $\rho\,\pi R^2 h = \lambda h$ y se obtiene de nuevo el campo del hilo infinito.
:::
::::

:::osservazione{#guscio-cilindrico titolo="Superficies cilíndricas cargadas y cable coaxial"}
Una superficie cilíndrica infinita de radio $R$, con carga $\lambda$ por unidad de longitud distribuida uniformemente, genera un campo nulo para $r < R$, ya que el cilindro gaussiano de radio $r < R$ no encierra cargas, y el campo del hilo infinito para $r > R$. Para dos superficies cilíndricas coaxiales de radios $a < b$, con cargas por unidad de longitud $\lambda_1$ y $\lambda_2$, como en el *cable coaxial*, el cilindro gaussiano de radio $r$ encierra cero, una o dos superficies cargadas, y de la ley de Gauss se obtiene
$$
E(r) =
\begin{cases}
0 & \text{si } r < a \\[8pt]
\dfrac{\lambda_1}{2\pi\varepsilon_0 r} & \text{si } a < r < b \\[12pt]
\dfrac{\lambda_1 + \lambda_2}{2\pi\varepsilon_0 r} & \text{si } r > b
\end{cases}
$$
Cuando $\lambda_2 = -\lambda_1$, el campo es distinto de cero solo entre las dos superficies. Para el cable coaxial como condensador, véase el tema sobre conductores, condensadores y dieléctricos.
:::

## Distribuciones con simetría plana

::::teorema{#campo-piano-infinito titolo="Campo de un plano infinito cargado"}
Considérese un plano infinito con carga distribuida uniformemente, de densidad superficial $\sigma$. El campo es perpendicular al plano y tiene en todos los puntos el módulo
$$
E = \frac{\sigma}{2\varepsilon_0}
$$
y, para $\sigma > 0$, se dirige hacia fuera del plano a ambos lados de este. En cada uno de los dos semiespacios el campo es uniforme e independiente de la distancia al plano. El modelo describe una lámina delgada cargada de dimensiones finitas en los puntos cuya distancia a la lámina es pequeña en comparación con la distancia a los bordes. Para $\sigma = 1{,}0\,\mathrm{nC/m^2}$ se tiene $E = \dfrac{1{,}0 \cdot 10^{-9}}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} \approx 56\,\mathrm{N/C}$. El mismo resultado se obtiene como límite del campo de un disco cargado cuando el radio tiende a infinito. Véase el tema sobre el campo eléctrico.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="-1.2,-0.7 1.2,-0.7 1.2,0.7 -1.2,0.7" curve="1.2+0.22*cos(t),0.7*sin(t),0,6.29;-1.2+0.22*cos(t),0.7*sin(t),0,6.29" linee="0,-2.2 0,2.2" vettori="1.2,0,2.5,0,E;-1.2,0,-2.5,0;0.1,1.15,2.5,1.15;-0.1,1.15,-2.5,1.15;0.1,-1.15,2.5,-1.15;-0.1,-1.15,-2.5,-1.15" etichette="0.95,-1,A;-1.45,-1,A;-0.4,2.05,σ;0.1,-1.9,+;0.1,-1.35,+;0.1,1.35,+;0.1,1.9,+" xmin=-2.8 xmax=2.8 ymin=-2.3 ymax=2.3 titolo="Plano infinito cargado visto de canto y cilindro gaussiano que lo atraviesa. El flujo sale solo por las dos bases de área $A$"}

:::dimostrazione
La distribución permanece invariable bajo las traslaciones paralelas al plano, las rotaciones alrededor de una recta perpendicular al plano y la reflexión respecto al propio plano. Por tanto, el campo es perpendicular al plano, su módulo depende solo de la distancia al plano y en dos puntos simétricos respecto al plano el campo tiene el mismo módulo y sentidos opuestos. Se elige como superficie gaussiana un cilindro de eje perpendicular al plano con las bases de área $A$ a la misma distancia del plano y a lados opuestos de este. En la superficie lateral el campo es paralelo a la superficie y el flujo es nulo. En cada base el campo es perpendicular y saliente, de módulo $E$. El cilindro encierra una porción del plano de área $A$, con carga $\sigma A$, por lo que
$$
2 E A = \frac{\sigma A}{\varepsilon_0}
\quad\Longrightarrow\quad
E = \frac{\sigma}{2\varepsilon_0} .
$$
:::
::::

::::teorema{#campo-due-piani titolo="Campo de dos planos paralelos con cargas opuestas"}
Considérense dos planos infinitos paralelos con densidades superficiales uniformes $+\sigma$ y $-\sigma$. El campo es nulo en las dos regiones exteriores a los planos, mientras que en la región comprendida entre ellos es uniforme, perpendicular a los planos, dirigido del plano positivo al plano negativo y de módulo
$$
E = \frac{\sigma}{\varepsilon_0} .
$$
Esta es la disposición de las placas del condensador plano, para el que se remite al tema sobre conductores, condensadores y dieléctricos. Para $\sigma = 2{,}0\,\mathrm{nC/m^2}$, el campo entre los planos vale aproximadamente $226\,\mathrm{N/C}$.

::grafico{unicolore=1 assi=0 uguale=1 linee="0,-2 0,2;3,-2 3,2" vettori="0.25,1.2,2.75,1.2,E;0.25,0,2.75,0;0.25,-1.2,2.75,-1.2" etichette="-0.38,-1.6,+;-0.38,-0.8,+;-0.38,0,+;-0.38,0.8,+;-0.38,1.6,+;3.12,-1.6,−;3.12,-0.8,−;3.12,0,−;3.12,0.8,−;3.12,1.6,−;-1.7,0.1,E = 0;3.8,0.1,E = 0;-0.25,2.25,+σ;2.8,2.25,−σ" xmin=-2 xmax=5 ymin=-2.2 ymax=2.5 titolo="Dos planos paralelos con densidades $+\sigma$ y $-\sigma$. Los campos de los dos planos se suman entre las placas y se anulan en el exterior"}

:::dimostrazione
Por el **principio de superposición**, el campo es la suma de los campos de los dos planos, cada uno de módulo $\dfrac{\sigma}{2\varepsilon_0}$. El campo del plano positivo sale del plano y el del plano negativo entra en él. Entre los planos, ambos campos se dirigen del plano positivo al plano negativo, por lo que los módulos se suman y $E = \dfrac{\sigma}{\varepsilon_0}$. En cada una de las dos regiones exteriores, los dos campos tienen el mismo módulo y sentidos opuestos, por lo que su suma es nula.
:::
::::

::::teorema{#campo-lastra-carica titolo="Campo de una lámina uniformemente cargada"}
Considérese una lámina infinita de espesor $d$ con carga distribuida uniformemente en el volumen con densidad $\rho$, y sea $x$ el eje perpendicular a la lámina con origen en el plano medio. El campo es paralelo al eje $x$ y su componente es
$$
E_x(x) =
\begin{cases}
-\dfrac{\rho\, d}{2\varepsilon_0} & \text{si } x \leq -\dfrac{d}{2} \\[12pt]
\dfrac{\rho\, x}{\varepsilon_0} & \text{si } -\dfrac{d}{2} \leq x \leq \dfrac{d}{2} \\[12pt]
\dfrac{\rho\, d}{2\varepsilon_0} & \text{si } x \geq \dfrac{d}{2}
\end{cases}
$$
En el exterior, la lámina genera el mismo campo que un plano con densidad superficial $\sigma = \rho d$, igual a la carga por unidad de área de la lámina. En el interior, el campo varía linealmente y es nulo en el plano medio. Para $\rho = 1{,}0 \cdot 10^{-5}\,\mathrm{C/m^3}$ y $d = 1{,}0\,\mathrm{cm}$, el campo exterior vale aproximadamente $5{,}6 \cdot 10^3\,\mathrm{N/C}$.

::grafico{f="x<-1 ? -1 : (x>1 ? 1 : x)" xmin=-3.2 xmax=3.2 ymin=-1.5 ymax=1.5 nomi="x,Eₓ" segmenti="-1,-1.5,-1,1.5;1,-1.5,1,1.5" etichette="1.08,-0.3,½d;-1.6,0.3,−½d" legenda="E_x(x)" titolo="Componente $E_x$ del campo de una lámina uniformemente cargada de espesor $d$, en unidades de $\dfrac{\rho d}{2 \varepsilon_0}$. El campo varía linealmente en el interior y es constante en el exterior"}

:::dimostrazione
La simetría es la del plano infinito y la distribución también permanece invariable bajo la reflexión respecto al plano medio. Por tanto, el campo es paralelo al eje $x$, depende solo de $x$ y satisface $E_x(-x) = -E_x(x)$. Se elige como superficie gaussiana un cilindro con el eje paralelo al eje $x$ y las bases de área $A$ en las posiciones $-x$ y $x$, con $x > 0$. El flujo a través de la superficie lateral es nulo y en cada base el flujo saliente es $E_x(x)\,A$, por lo que el flujo total es $2E_x(x)\,A$. Si $x \leq \dfrac{d}{2}$, el cilindro encierra la carga $\rho \cdot 2xA$, por lo que
$$
2E_x(x)\,A = \frac{2\rho\, x A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_x(x) = \frac{\rho\, x}{\varepsilon_0} .
$$
Si $x \geq \dfrac{d}{2}$, la carga encerrada es $\rho\, d A$ y se obtiene $E_x(x) = \dfrac{\rho\, d}{2\varepsilon_0}$. Los valores para $x < 0$ se deducen de la relación $E_x(-x) = -E_x(x)$.
:::
::::

:::osservazione{#discontinuita-campo titolo="Discontinuidad del campo al atravesar una superficie cargada"}
Al atravesar un plano con densidad $\sigma$, la componente del campo perpendicular al plano pasa de $-\dfrac{\sigma}{2\varepsilon_0}$ a $+\dfrac{\sigma}{2\varepsilon_0}$, es decir, presenta un salto de $\dfrac{\sigma}{\varepsilon_0}$. Se produce el mismo salto al atravesar cualquier superficie cargada. En efecto, al aplicar la ley de Gauss a un pequeño cilindro con las bases paralelas a la superficie y muy próximas a ella, a lados opuestos de esta, el flujo a través de la superficie lateral se hace despreciable y se obtiene
$$
E_{n,2} - E_{n,1} = \frac{\sigma}{\varepsilon_0} ,
$$
donde $\sigma$ es la densidad superficial en el punto considerado y $E_{n,1}$, $E_{n,2}$ son las componentes del campo a lo largo de la normal orientada del lado 1 al lado 2. Para la corteza esférica, por ejemplo, el campo pasa de $0$ a $\dfrac{Q}{4\pi\varepsilon_0 R^2} = \dfrac{\sigma}{\varepsilon_0}$. Una distribución volumétrica de densidad acotada, como la lámina, genera un campo continuo. El salto se utiliza para calcular el campo cerca de la superficie de un conductor. Véase el tema sobre conductores, condensadores y dieléctricos.
:::

## Forma local de la ley de Gauss

:::richiamo{titolo="Teorema de la divergencia"}
Sea $V$ un dominio regular del espacio con frontera $S$ orientada mediante el vector unitario normal saliente $\hat{n}$ y sea $\vec{F}$ un campo vectorial de clase $C^1$ en un abierto que contiene a $V$. Entonces
$$
\oint_S \vec{F} \cdot \hat{n}\, dA = \iiint_V \nabla \cdot \vec{F}\, dV ,
\qquad
\nabla \cdot \vec{F} = \frac{\partial F_x}{\partial x} + \frac{\partial F_y}{\partial y} + \frac{\partial F_z}{\partial z} .
$$
Véase el tema sobre superficies, flujos y teoremas de Gauss y Stokes de Cálculo II.
:::

::::teorema{#forma-locale-gauss titolo="Forma local de la ley de Gauss"}
Si la carga se distribuye con una densidad volumétrica $\rho$ continua y el campo eléctrico es de clase $C^1$, en cada punto se cumple
$$
\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0} .
$$
La forma integral de la ley de Gauss se refiere a una superficie y a la carga que encierra. La forma local relaciona las derivadas del campo en un punto con la densidad de carga en ese mismo punto y permite obtener la densidad de carga a partir de un campo conocido. Donde no hay cargas, la divergencia del campo es nula. Las líneas de campo nacen donde $\rho > 0$ y terminan donde $\rho < 0$. El campo $\vec{E} = a\,x\,\hat{\imath}$, con $a$ constante, tiene, por ejemplo, divergencia $a$, por lo que lo genera la densidad uniforme $\rho = \varepsilon_0 a$. Esta relación es la primera de las ecuaciones de Maxwell, para las que se remite al tema sobre ecuaciones de Maxwell y ondas electromagnéticas.

:::dimostrazione
Sea $V$ un dominio regular cualquiera con frontera $S$. Por el **teorema de la divergencia** y por la ley de Gauss,
$$
\iiint_V \nabla \cdot \vec{E}\, dV = \oint_S \vec{E} \cdot \hat{n}\, dA = \frac{1}{\varepsilon_0} \iiint_V \rho\, dV ,
$$
por lo que la función $g = \nabla \cdot \vec{E} - \dfrac{\rho}{\varepsilon_0}$, que es continua, tiene integral nula sobre todo dominio regular. Si en un punto $P_0$ se cumpliera $g(P_0) > 0$, por el teorema de conservación del signo se tendría $g > 0$ en una esfera de centro $P_0$ y la integral de $g$ sobre esa esfera sería positiva. Del mismo modo se descarta $g(P_0) < 0$. Por tanto, $g = 0$ en cada punto, es decir, $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$.
:::
::::

:::esempio{titolo="Divergencia del campo de una esfera uniformemente cargada"}
En el interior de una esfera uniformemente cargada el campo es $\vec{E} = \dfrac{\rho}{3\varepsilon_0}\, r\,\hat{r}$, y $r\,\hat{r} = x\,\hat{\imath} + y\,\hat{\jmath} + z\,\hat{k}$ es el vector de posición $\vec{r}$. Por tanto,
$$
\nabla \cdot \vec{E} = \frac{\rho}{3\varepsilon_0}\left( \frac{\partial x}{\partial x} + \frac{\partial y}{\partial y} + \frac{\partial z}{\partial z} \right) = \frac{\rho}{3\varepsilon_0} \cdot 3 = \frac{\rho}{\varepsilon_0} ,
$$
de acuerdo con la forma local. En el exterior, el campo es $\vec{E} = \dfrac{Q}{4\pi\varepsilon_0}\,\dfrac{\vec{r}}{r^3}$. Dado que $\dfrac{\partial}{\partial x}\left( \dfrac{x}{r^3} \right) = \dfrac{1}{r^3} - \dfrac{3x^2}{r^5}$, y análogamente para $y$ y $z$, la suma de las tres derivadas es
$$
\frac{3}{r^3} - \frac{3\,(x^2 + y^2 + z^2)}{r^5} = \frac{3}{r^3} - \frac{3}{r^3} = 0 ,
$$
por lo que la divergencia es nula, de acuerdo con $\rho = 0$ fuera de la esfera.
:::
