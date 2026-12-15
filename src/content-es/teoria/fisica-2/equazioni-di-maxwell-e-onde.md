---
titolo: Ecuaciones de Maxwell y ondas electromagnéticas
sommario: Cómo completa la corriente de desplazamiento la ley de Ampère, cuáles son las cuatro ecuaciones de Maxwell, por qué de ellas se deduce la existencia de ondas que se propagan a la velocidad de la luz y cuánta energía y cantidad de movimiento transportan estas ondas.
---

## Corriente de desplazamiento

En todo el tema los campos se encuentran en el vacío, salvo que se indique expresamente lo contrario, y las intensidades de corriente se representan con la letra minúscula $i$, porque la letra $I$ indica la intensidad de una onda.

:::richiamo{titolo="Ley de Ampère"}
En régimen estacionario, para toda curva cerrada orientada $\gamma$ se cumple $\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{conc}}$, donde $i_{\text{conc}}$ es la corriente enlazada por $\gamma$, es decir, la corriente que atraviesa cualquier superficie cuyo borde sea $\gamma$, con el sentido positivo fijado por la regla de la mano derecha. Véase el tema sobre las fuentes del campo magnético.
:::

:::osservazione{#incoerenza-legge-ampere titolo="Ley de Ampère y condensador en proceso de carga"}
Considérese un condensador plano que se carga a través de un hilo por el que circula la corriente $i$, y una curva cerrada $\gamma$ que rodea el hilo. El hilo atraviesa la superficie plana $S_1$, por lo que la corriente que la atraviesa vale $i$. La superficie $S_2$, que tiene el mismo borde, pasa entre las placas, donde no hay cargas en movimiento, por lo que la corriente que la atraviesa es nula. La ley de Ampère daría, por tanto, dos valores distintos para la misma circulación $\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l}$ y, en la forma que se acaba de recordar, solo es válida para corrientes estacionarias.

Sin embargo, entre las placas hay un campo eléctrico que aumenta mientras se carga el condensador, y su flujo a través de $S_2$ varía con el tiempo. Maxwell añadió a la ley de Ampère un término proporcional a la rapidez de variación de ese flujo.

::grafico{assi=0 uguale=1 unicolore=1 linee="0,0 4,0;5,0 9,0;4,-1.6 4,1.6;5,-1.6 5,1.6" curve="2.5+0.25*cos(t),1.0*sin(t),0,6.29" segmenti="2.5,1,2.9,1.6;2.9,1.6,3.5,2.05;3.5,2.05,4.1,2.1;4.1,2.1,4.5,1.85;4.5,1.85,4.5,-1.85;4.5,-1.85,4.1,-2.1;4.1,-2.1,3.5,-2.05;3.5,-2.05,2.9,-1.6;2.9,-1.6,2.5,-1" vettori="0.6,0,1.6,0,i;6.8,0,7.8,0,i" etichette="2.0,1.2,γ;1.85,-0.65,S₁;3.3,2.35,S₂;3.35,-1.25,+q;5.15,-1.25,−q" xmin=-0.2 xmax=9.2 ymin=-2.6 ymax=2.7 titolo="Condensador en proceso de carga. La superficie plana $S_1$ está atravesada por la corriente $i$, mientras que la superficie $S_2$ con el mismo borde $\gamma$ pasa entre las placas, donde solo circula la corriente de desplazamiento"}

:::

:::definizione{#corrente-di-spostamento titolo="Corriente de desplazamiento"}
Sea $S$ una superficie orientada y sea $\Phi_E = \displaystyle\iint_S \vec{E} \cdot \hat{n}\, dA$ el flujo del campo eléctrico a través de ella. La **corriente de desplazamiento** a través de $S$ es
$$
i_s = \varepsilon_0 \frac{d\Phi_E}{dt} .
$$
Se mide en amperios, como una corriente de conducción, porque el producto $\varepsilon_0 \Phi_E$ se mide en $\mathrm{C^2/(N\cdot m^2)} \cdot \mathrm{N\cdot m^2/C} = \mathrm{C}$. La corriente de desplazamiento *no* corresponde a un movimiento de cargas. Por ejemplo, si el campo uniforme entre las placas de un condensador de área $A = 0{,}010\,\mathrm{m^2}$ aumenta a razón de $\dfrac{dE}{dt} = 1{,}0 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$, la corriente de desplazamiento es $i_s = \varepsilon_0 A \dfrac{dE}{dt} = 8{,}85 \cdot 10^{-12} \cdot 0{,}010 \cdot 1{,}0 \cdot 10^{12}\,\mathrm{A} \approx 0{,}089\,\mathrm{A}$.
:::

::::teorema{#corrente-spostamento-condensatore titolo="Corriente de desplazamiento en un condensador plano"}
Considérese un condensador plano en el vacío, con placas de área $A$, conectado a un circuito por el que circula la corriente $i = \dfrac{dq}{dt}$, donde $q$ es la carga de la placa positiva, y despréciense los efectos de borde. Entonces la corriente de desplazamiento a través de una superficie que pasa entre las placas y es paralela a ellas es igual a la corriente de conducción en los hilos:
$$
i_s = i .
$$
La corriente de desplazamiento da así continuidad entre las placas a la corriente de conducción, que se interrumpe en ellas. Por tanto, las superficies $S_1$ y $S_2$, que tienen el mismo borde $\gamma$, dan la misma corriente enlazada. Por un condensador que se carga con $i = 2{,}0\,\mathrm{A}$ circula una corriente de desplazamiento de $2{,}0\,\mathrm{A}$, sean cuales sean el área de las placas y la distancia entre ellas.

:::dimostrazione
Si se desprecian los efectos de borde, el campo entre las placas es uniforme, perpendicular a ellas y de módulo $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{q}{\varepsilon_0 A}$, mientras que en el exterior es nulo. Por tanto, el flujo a través de la superficie, orientada de la placa positiva a la negativa, es
$$
\Phi_E = E A = \frac{q}{\varepsilon_0} .
$$
Al derivar respecto al tiempo se obtiene $i_s = \varepsilon_0 \dfrac{d\Phi_E}{dt} = \dfrac{dq}{dt} = i$.
:::
::::

## Ley de Ampère-Maxwell

:::teorema{#legge-ampere-maxwell titolo="Ley de Ampère-Maxwell"}
Para toda curva cerrada orientada $\gamma$ y para toda superficie $S$ cuyo borde sea $\gamma$, orientada según la regla de la mano derecha,
$$
\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{conc}} + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt} = \mu_0 \left( i_{\text{conc}} + i_s \right) ,
$$
donde $i_{\text{conc}}$ es la corriente de conducción que atraviesa $S$ y $\Phi_E$ es el flujo del campo eléctrico a través de $S$. Es un postulado que Maxwell introdujo para hacer compatible la ley de Ampère con la conservación de la carga y que fue confirmado por el descubrimiento experimental de las ondas electromagnéticas.

La ley establece que tanto las corrientes como los campos eléctricos que varían con el tiempo generan un campo magnético. En régimen estacionario, el flujo $\Phi_E$ es constante y se recupera la ley de Ampère. Por ejemplo, si un condensador se carga con $i = 2{,}0\,\mathrm{A}$, la circulación de $\vec{B}$ a lo largo de una curva que rodea el hilo vale $\mu_0 i \approx 2{,}5 \cdot 10^{-6}\,\mathrm{T\cdot m}$ incluso si se considera una superficie que pasa entre las placas.
:::

::::teorema{#campo-magnetico-nel-condensatore titolo="Campo magnético entre las placas de un condensador"}
Considérese un condensador plano en el vacío con placas circulares de radio $R$, que se carga con una corriente $i$, y despréciense los efectos de borde. En la región comprendida entre los planos de las placas, las líneas del campo magnético son circunferencias coaxiales con las placas y, a una distancia $r$ del eje, el módulo del campo es

- $B = \dfrac{\mu_0\, i\, r}{2\pi R^2}$ para $0 \le r \le R$;
- $B = \dfrac{\mu_0\, i}{2\pi r}$ para $r \ge R$.

El campo aumenta linealmente con $r$ hasta el borde de las placas, donde alcanza el valor máximo $\dfrac{\mu_0 i}{2\pi R}$, y en el exterior coincide con el campo de un hilo rectilíneo por el que circula la corriente $i$. Con $R = 5{,}0\,\mathrm{cm}$ e $i = 2{,}0\,\mathrm{A}$, el campo máximo es $\dfrac{4\pi \cdot 10^{-7} \cdot 2{,}0}{2\pi \cdot 0{,}050}\,\mathrm{T} = 8{,}0\,\mu\mathrm{T}$.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="2,0 1.879,0.684 1.532,1.286 1,1.732 0.347,1.970 -0.347,1.970 -1,1.732 -1.532,1.286 -1.879,0.684 -2,0 -1.879,-0.684 -1.532,-1.286 -1,-1.732 -0.347,-1.970 0.347,-1.970 1,-1.732 1.532,-1.286 1.879,-0.684" curve="cos(t),sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" vettori="0.45,1.0,-0.45,1.0,B;0.7,3.0,-0.7,3.0,B" segmenti="0,0,1.414,-1.414" etichette="0.75,-0.55,R;-0.12,-0.12,⊙;-1.45,0.15,⊙;1.25,0.15,⊙;-0.12,-1.45,⊙;-0.95,-1.0,⊙" xmin=-3.6 xmax=3.6 ymin=-3.4 ymax=3.6 legenda=0 titolo="Vista desde arriba. Entre las placas, el campo $\vec{E}$ sale del plano del papel y aumenta. Las líneas del campo magnético son circunferencias coaxiales que se recorren en sentido antihorario tanto dentro como fuera del borde de las placas"}

::grafico{f="min(x,1/x)+0*sqrt(x)" punti="1,1,pieno" segmenti="1,0,1,1" xmin=-0.3 xmax=4.2 ymin=-0.15 ymax=1.3 nomi="r,B" titolo="Módulo del campo magnético en función de la distancia al eje, con $r$ en unidades de $R$ y $B$ en unidades de $\dfrac{\mu_0 i}{2\pi R}$. La gráfica es una recta hasta el borde de las placas y después varía como $\dfrac{1}{r}$"}

:::dimostrazione
El campo eléctrico entre las placas es uniforme y vale $E = \dfrac{q}{\varepsilon_0 \pi R^2}$, por lo que $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 \pi R^2}$. Por la simetría de rotación en torno al eje, el campo magnético es tangente a las circunferencias coaxiales y su módulo es constante en cada una de ellas. Se aplica la ley de Ampère-Maxwell a la circunferencia $\gamma$ de radio $r$, situada en un plano paralelo a las placas y comprendido entre ellas, tomando como superficie el círculo delimitado por $\gamma$. Ninguna corriente de conducción atraviesa el círculo, por lo que
$$
2\pi r\, B = \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt} .
$$
Si $r \le R$, el flujo es $\Phi_E = E\,\pi r^2$, de modo que $2\pi r\, B = \mu_0 \varepsilon_0\, \pi r^2\, \dfrac{i}{\varepsilon_0 \pi R^2} = \mu_0\, i\, \dfrac{r^2}{R^2}$, de donde se obtiene la primera fórmula. Si $r \ge R$, el campo eléctrico es nulo fuera de las placas, por lo que $\Phi_E = E\,\pi R^2 = \dfrac{q}{\varepsilon_0}$ y $2\pi r\, B = \mu_0\, i$, de donde se obtiene la segunda.
:::
::::

## Ecuaciones de Maxwell

:::richiamo{titolo="Flujo y circulación"}
El flujo de un campo vectorial $\vec{F}$ a través de una superficie orientada $S$ con vector unitario normal $\hat{n}$ es la integral de superficie $\displaystyle\iint_S \vec{F} \cdot \hat{n}\, dA$. Para una superficie cerrada se escribe $\displaystyle\oint_S \vec{F} \cdot \hat{n}\, dA$, con $\hat{n}$ dirigido hacia el exterior. La circulación de $\vec{F}$ a lo largo de una curva cerrada orientada $\gamma$ es la integral de línea $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l}$. Véanse los temas de Análisis Matemático II sobre curvas e integrales de línea y sobre superficies, flujos y teoremas de Gauss y Stokes.
:::

:::teorema{#equazioni-di-maxwell titolo="Ecuaciones de Maxwell en forma integral"}
En el vacío, en presencia de cargas y corrientes, el campo eléctrico y el campo magnético satisfacen, para toda superficie cerrada $S$ y para toda curva cerrada orientada $\gamma$ que sea el borde de una superficie fija $\Sigma$, orientada según la regla de la mano derecha, las cuatro ecuaciones
$$
\begin{cases}
\displaystyle\oint_S \vec{E} \cdot \hat{n}\, dA = \frac{Q_{\text{int}}}{\varepsilon_0} \\[14pt]
\displaystyle\oint_S \vec{B} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_\gamma \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt} \\[14pt]
\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{conc}} + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}
\end{cases}
$$
donde $Q_{\text{int}}$ es la carga contenida en $S$, $\Phi_B$ y $\Phi_E$ son los flujos de ambos campos a través de $\Sigma$ e $i_{\text{conc}}$ es la corriente de conducción que atraviesa $\Sigma$. Son postulados que reúnen la ley de Gauss, la ley de Gauss para el magnetismo, la ley de Faraday-Neumann-Lenz y la ley de Ampère-Maxwell. Los experimentos confirman sus consecuencias siempre que los efectos cuánticos sean despreciables.

Junto con la **fuerza de Lorentz** $\vec{F} = q \left( \vec{E} + \vec{v} \times \vec{B} \right)$, que describe la acción de los campos sobre las cargas, las ecuaciones de Maxwell contienen todo el electromagnetismo clásico.
:::

:::osservazione{#significato-equazioni-maxwell titolo="Significado de las cuatro ecuaciones"}
- La ley de Gauss establece que las cargas son las fuentes del campo eléctrico. Véase el tema sobre el flujo del campo eléctrico y la ley de Gauss.
- La ley de Gauss para el magnetismo establece que el flujo del campo magnético a través de cualquier superficie cerrada es nulo, por lo que no existen cargas magnéticas aisladas y las líneas del campo magnético no tienen principio ni fin.
- La ley de Faraday-Neumann-Lenz establece que un campo magnético variable genera un campo eléctrico de circulación distinta de cero y, por tanto, *no* conservativo. Véase el tema sobre la inducción electromagnética.
- La ley de Ampère-Maxwell establece que las corrientes y los campos eléctricos variables generan el campo magnético.

En condiciones estáticas las derivadas respecto al tiempo son nulas y las ecuaciones de $\vec{E}$ y de $\vec{B}$ se desacoplan. Cuando los campos varían, la tercera y la cuarta ecuación los relacionan entre sí.
:::

:::osservazione{#maxwell-nel-vuoto titolo="Ecuaciones de Maxwell lejos de cargas y corrientes"}
En una región sin cargas ni corrientes se tiene $Q_{\text{int}} = 0$ e $i_{\text{conc}} = 0$, y las ecuaciones se reducen a
$$
\begin{cases}
\displaystyle\oint_S \vec{E} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_S \vec{B} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_\gamma \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt} \\[14pt]
\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}
\end{cases}
$$
Un campo magnético variable genera un campo eléctrico y un campo eléctrico variable genera un campo magnético. Por tanto, ambos campos pueden mantenerse mutuamente incluso lejos de las cargas que los han producido y propagarse por el espacio en forma de **ondas electromagnéticas**.
:::

## Forma local de las ecuaciones de Maxwell

:::richiamo{titolo="Teoremas de la divergencia y de Stokes"}
Sea $\vec{F}$ un campo vectorial de clase $C^1$. Para una región $V$ delimitada por una superficie cerrada $S$ con normal saliente se cumple $\displaystyle\oint_S \vec{F} \cdot \hat{n}\, dA = \iiint_V \nabla \cdot \vec{F}\, dV$, y para una superficie orientada $\Sigma$ cuyo borde $\gamma$ se orienta según la regla de la mano derecha se cumple $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l} = \iint_\Sigma \left( \nabla \times \vec{F} \right) \cdot \hat{n}\, dA$. Véase el tema de Análisis Matemático II sobre superficies, flujos y teoremas de Gauss y Stokes.
:::

::::teorema{#forma-locale-maxwell titolo="Ecuaciones de Maxwell en forma local"}
Supóngase que los campos son de clase $C^1$ y que las cargas y corrientes se describen mediante una densidad volumétrica de carga $\rho$ y una densidad de corriente $\vec{J}$ continuas. Entonces las ecuaciones de Maxwell en forma integral equivalen a las ecuaciones
$$
\begin{cases}
\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0} \\[10pt]
\nabla \cdot \vec{B} = 0 \\[10pt]
\nabla \times \vec{E} = -\dfrac{\partial \vec{B}}{\partial t} \\[10pt]
\nabla \times \vec{B} = \mu_0 \vec{J} + \mu_0 \varepsilon_0 \dfrac{\partial \vec{E}}{\partial t}
\end{cases}
$$
en cada punto y en cada instante. El término $\varepsilon_0 \dfrac{\partial \vec{E}}{\partial t}$ es la **densidad de corriente de desplazamiento**, cuya integral sobre una superficie fija da la corriente de desplazamiento.

:::dimostrazione
Se demuestra que la ley de Gauss implica la primera ecuación. Sea $V$ una región cualquiera de borde $S$. La carga contenida en ella es $Q_{\text{int}} = \displaystyle\iiint_V \rho\, dV$ y, por el teorema de la divergencia, la ley de Gauss se escribe
$$
\iiint_V \left( \nabla \cdot \vec{E} - \frac{\rho}{\varepsilon_0} \right) dV = 0 .
$$
El integrando es continuo. Si fuese distinto de cero en un punto, por la permanencia del signo, la integral sobre una pequeña esfera alrededor de dicho punto sería distinta de cero. Como la integral es nula en *toda* región, se tiene $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$ en todos los puntos. La segunda ecuación se deduce del mismo modo.

Para la tercera se aplica el teorema de Stokes a la ley de Faraday-Neumann-Lenz sobre una superficie fija $\Sigma$. Como $\Sigma$ no depende del tiempo, la derivada del flujo es el flujo de la derivada, y
$$
\iint_\Sigma \left( \nabla \times \vec{E} + \frac{\partial \vec{B}}{\partial t} \right) \cdot \hat{n}\, dA = 0
$$
para toda $\Sigma$. Al elegir pequeños discos perpendiculares al vector integrando, se concluye que este es nulo. La cuarta se obtiene del mismo modo, con $i_{\text{conc}} = \displaystyle\iint_\Sigma \vec{J} \cdot \hat{n}\, dA$. Las implicaciones inversas se obtienen por integración.
:::
::::

:::osservazione{#conservazione-carica-maxwell titolo="Conservación de la carga"}
Para campos de clase $C^2$ la divergencia de un rotacional es nula, por lo que, al calcular la divergencia de ambos miembros de la cuarta ecuación en forma local, se obtiene $0 = \mu_0 \nabla \cdot \vec{J} + \mu_0 \varepsilon_0 \dfrac{\partial}{\partial t} \left( \nabla \cdot \vec{E} \right)$. Al sustituir $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$ a partir de la primera ecuación,
$$
\nabla \cdot \vec{J} + \frac{\partial \rho}{\partial t} = 0 ,
$$
que es la **ecuación de continuidad**. Al integrarla sobre una región fija, se obtiene que la carga que sale de la región por unidad de tiempo es igual a la disminución de la carga que contiene. Sin el término de Maxwell, el mismo cálculo daría $\nabla \cdot \vec{J} = 0$, relación que no se cumple allí donde se acumula carga, como en las placas de un condensador que se está cargando. La corriente de desplazamiento hace, por tanto, que las ecuaciones de Maxwell sean compatibles con la conservación de la carga.
:::

## Ecuación de ondas y velocidad de la luz

:::definizione{#onda-piana titolo="Onda plana"}
Una onda electromagnética se denomina **plana** si, en cada instante, los campos son iguales en todos los puntos de cada plano perpendicular a una dirección fija, llamada dirección de propagación. Con el eje $x$ orientado a lo largo de la dirección de propagación, se considera el caso
$$
\vec{E} = E(x,t)\,\hat{\jmath} , \qquad \vec{B} = B(x,t)\,\hat{k} ,
$$
en el que el campo eléctrico está dirigido a lo largo de $y$ y el campo magnético a lo largo de $z$. De las ecuaciones de Maxwell en el vacío se deduce que las componentes de los campos en la dirección de propagación son constantes y en una onda se pueden tomar iguales a cero. Por eso las ondas electromagnéticas se denominan **transversales**. La onda emitida por una fuente pequeña tiene frentes esféricos que, lejos de la fuente, se pueden considerar planos con buena aproximación.
:::

:::richiamo{titolo="Teorema de Schwarz"}
Si una función $f(x,t)$ tiene derivadas parciales segundas mixtas continuas, entonces $\dfrac{\partial^2 f}{\partial x\, \partial t} = \dfrac{\partial^2 f}{\partial t\, \partial x}$. Véase el tema de Análisis Matemático II sobre el cálculo diferencial en varias variables.
:::

::::teorema{#equazione-delle-onde titolo="Ecuación de ondas"}
Considérese una onda plana en el vacío, en una región sin cargas ni corrientes, con $\vec{E} = E(x,t)\,\hat{\jmath}$ y $\vec{B} = B(x,t)\,\hat{k}$ de clase $C^2$. Entonces
$$
\frac{\partial E}{\partial x} = -\frac{\partial B}{\partial t} , \qquad \frac{\partial B}{\partial x} = -\mu_0 \varepsilon_0 \frac{\partial E}{\partial t} ,
$$
y cada uno de los dos campos satisface la **ecuación de ondas**
$$
\frac{\partial^2 E}{\partial x^2} = \mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} , \qquad \frac{\partial^2 B}{\partial x^2} = \mu_0 \varepsilon_0 \frac{\partial^2 B}{\partial t^2} .
$$
Las dos primeras relaciones vinculan la variación espacial de cada campo con la variación temporal del otro y permiten obtener $B$ cuando se conoce $E$. La constante $\mu_0 \varepsilon_0$ se mide en $\mathrm{s^2/m^2}$, por lo que es la inversa del cuadrado de una velocidad.

::grafico{assi=0 uguale=1 unicolore=1 linee="2,0 4.4,0 4.4,3 2,3 2,0" vettori="2,0.7,2,2.1,E(x);4.4,0.5,4.4,2.7,E(x+dx);3.6,3.35,3.0,3.35" etichette="3.0,1.4,⊙ B;3.0,-0.45,dx;1.15,1.4,h" riferimento="-0.6,-0.4,0,1.1,x,y" xmin=-1 xmax=6.6 ymin=-1 ymax=3.9 titolo="Rectángulo de lados $dx$ y $h$ en el plano $xy$, recorrido en sentido antihorario. La circulación de $\vec{E}$ es $\left[ E(x+dx) - E(x) \right] h$ y el campo $\vec{B}$, perpendicular al papel, atraviesa la superficie del rectángulo"}

:::dimostrazione
Se aplica la ley de Faraday-Neumann-Lenz al rectángulo del plano $xy$ cuyos lados son paralelos a los ejes, de longitudes $dx$ y $h$, con el lado izquierdo en la abscisa $x$, recorrido en sentido antihorario visto desde el semieje positivo de $z$, de modo que la normal es $\hat{k}$. En los lados paralelos al eje $x$, el campo eléctrico, dirigido a lo largo de $y$, es perpendicular al recorrido y no contribuye a la circulación. En el lado de abscisa $x + dx$, recorrido hacia arriba, la contribución es $E(x+dx,t)\,h$. En el lado de abscisa $x$, recorrido hacia abajo, es $-E(x,t)\,h$. A primer orden en $dx$ se tiene $E(x+dx,t) - E(x,t) = \dfrac{\partial E}{\partial x}\, dx$, y el flujo del campo magnético a través del rectángulo es $B\, h\, dx$, por lo que
$$
\frac{\partial E}{\partial x}\, h\, dx = -\frac{\partial B}{\partial t}\, h\, dx
\quad\Longrightarrow\quad
\frac{\partial E}{\partial x} = -\frac{\partial B}{\partial t} .
$$
A continuación se aplica la ley de Ampère-Maxwell, en ausencia de corrientes de conducción, al rectángulo del plano $xz$ de lados $dx$ y $h$, orientado con la normal $\hat{\jmath}$. Con esta orientación, el lado de abscisa $x$ se recorre en el sentido positivo del eje $z$ y el de abscisa $x + dx$ en el sentido negativo, por lo que la circulación de $\vec{B}$ es $\left[ B(x,t) - B(x+dx,t) \right] h = -\dfrac{\partial B}{\partial x}\, h\, dx$, mientras que el flujo del campo eléctrico es $E\, h\, dx$. Por tanto,
$$
-\frac{\partial B}{\partial x}\, h\, dx = \mu_0 \varepsilon_0 \frac{\partial E}{\partial t}\, h\, dx
\quad\Longrightarrow\quad
\frac{\partial B}{\partial x} = -\mu_0 \varepsilon_0 \frac{\partial E}{\partial t} .
$$
Al derivar la primera relación respecto a $x$ y la segunda respecto a $t$ e intercambiar el orden de derivación en virtud del **teorema de Schwarz**, se obtiene
$$
\begin{aligned}
\frac{\partial^2 E}{\partial x^2} &= -\frac{\partial^2 B}{\partial x\, \partial t} \\[6pt]
&= -\frac{\partial}{\partial t} \left( \frac{\partial B}{\partial x} \right) \\[6pt]
&= \mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} .
\end{aligned}
$$
La ecuación para $B$ se obtiene del mismo modo, derivando la primera relación respecto a $t$ y la segunda respecto a $x$.
:::
::::

::::teorema{#soluzioni-equazione-onde titolo="Ondas progresivas"}
Sea $v = \dfrac{1}{\sqrt{\mu_0 \varepsilon_0}}$ y sea $f$ una función de una variable de clase $C^2$. Entonces
$$
E(x,t) = f(x - vt)
$$
es una solución de la ecuación de ondas, y lo mismo ocurre con $E(x,t) = g(x + vt)$ si $g$ es de clase $C^2$. En el instante $t$, la gráfica de $f(x - vt)$ es la gráfica de $f$ trasladada una distancia $vt$ en el sentido positivo del eje $x$, por lo que el perfil del campo se desplaza sin deformarse con velocidad $v$. La función $g(x + vt)$ describe un perfil que se desplaza en el sentido negativo. Se demuestra además que toda solución de la ecuación de ondas es la suma $f(x - vt) + g(x + vt)$ de una onda que se propaga en el sentido de las $x$ crecientes y otra que se propaga en el sentido de las $x$ decrecientes (fórmula de d'Alembert).

::grafico{f="exp(-(x-2)^2);exp(-(x-6.5)^2)" vettori="2,1.18,6.5,1.18,v t₁" xmin=-0.5 xmax=9.5 ymin=-0.3 ymax=1.5 nomi="x,E" legenda="t = 0;t = t_1" titolo="Un pulso $E(x,t) = f(x - vt)$ en los instantes $0$ y $t_1$. El perfil es el mismo, trasladado una distancia $v t_1$ en el sentido de propagación"}

:::dimostrazione
Si se toma $s = x - vt$, por la regla de derivación de la función compuesta se tiene $\dfrac{\partial E}{\partial x} = f'(s)$ y $\dfrac{\partial E}{\partial t} = -v\, f'(s)$. Al derivar de nuevo se obtiene $\dfrac{\partial^2 E}{\partial x^2} = f''(s)$ y $\dfrac{\partial^2 E}{\partial t^2} = v^2 f''(s)$. Como $\mu_0 \varepsilon_0 v^2 = 1$,
$$
\mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} = \mu_0 \varepsilon_0\, v^2 f''(s) = f''(s) = \frac{\partial^2 E}{\partial x^2} .
$$
Para $g(x + vt)$ el cálculo es el mismo, con $v$ en lugar de $-v$ en la derivada respecto al tiempo.
:::
::::

:::teorema{#velocita-della-luce titolo="Velocidad de las ondas electromagnéticas"}
Las ondas electromagnéticas se propagan en el vacío con velocidad
$$
c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = \frac{1}{\sqrt{4\pi \cdot 10^{-7} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{m/s} \approx 3{,}00 \cdot 10^{8}\,\mathrm{m/s} .
$$
El resultado se deduce del teorema sobre las ondas progresivas y el valor coincide con la velocidad de la luz medida experimentalmente. A partir de esta coincidencia, Maxwell concluyó que la luz es una onda electromagnética. La velocidad no depende de la frecuencia ni de la amplitud de la onda. La luz del Sol, que dista $1{,}50 \cdot 10^{11}\,\mathrm{m}$ de la Tierra, tarda en llegar $\dfrac{1{,}50 \cdot 10^{11}}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 500\,\mathrm{s}$, es decir, unos $8{,}3$ minutos.
:::

:::osservazione{#sorgenti-onde titolo="Cómo se producen las ondas electromagnéticas"}
Las cargas **aceleradas** producen ondas electromagnéticas. En una antena, las cargas oscilan a lo largo de un conductor con la frecuencia $f$ de la corriente alterna que circula por él, y la antena emite una onda de la misma frecuencia. Un circuito oscilante genera la corriente en la antena. Sobre este circuito, véase el tema de las oscilaciones eléctricas y los circuitos de corriente alterna.
:::

## Ondas planas armónicas

:::definizione{#onda-armonica titolo="Onda armónica"}
Una onda plana que se propaga en el sentido positivo del eje $x$ se denomina **armónica** si el campo eléctrico tiene la forma
$$
E(x,t) = E_0 \sin(kx - \omega t) ,
$$
donde $E_0 > 0$ es la amplitud, $k > 0$ el número de onda y $\omega > 0$ la frecuencia angular. En un punto fijo el campo oscila con periodo $T = \dfrac{2\pi}{\omega}$ y frecuencia $f = \dfrac{1}{T}$. En un instante dado, el campo es periódico en el espacio con un periodo $\lambda = \dfrac{2\pi}{k}$, denominado **longitud de onda**. Como $E_0 \sin(kx - \omega t) = E_0 \sin\left( k \left( x - \dfrac{\omega}{k}\, t \right) \right)$, la onda es progresiva y se propaga con velocidad $\dfrac{\omega}{k}$, que en el vacío es igual a $c$. Por tanto,
$$
c = \frac{\omega}{k} = \lambda f ,
$$
es decir, en un periodo una cresta de la onda avanza una longitud de onda. El campo $E_0 \sin(kx + \omega t)$ describe una onda armónica que se propaga en el sentido negativo del eje $x$. Por ejemplo, para una onda de radio de frecuencia $f = 100\,\mathrm{MHz}$ se tiene $\lambda = \dfrac{3{,}00 \cdot 10^{8}}{1{,}00 \cdot 10^{8}}\,\mathrm{m} = 3{,}00\,\mathrm{m}$, $\omega = 2\pi f \approx 6{,}28 \cdot 10^{8}\,\mathrm{rad/s}$ y $k = \dfrac{2\pi}{\lambda} \approx 2{,}09\,\mathrm{rad/m}$.

::grafico{f="sin(pi*x/2)" segmenti="1,1.25,5,1.25;1,0,1,1;5,0,5,1" punti="1,1,pieno;5,1,pieno" etichette="2.85,1.38,λ;6.3,-1.25,E₀ sin(kx)" xmin=-0.5 xmax=9.2 ymin=-1.5 ymax=1.6 nomi="x,E" titolo="Campo eléctrico de una onda armónica en el instante $t = 0$, en unidades de $E_0$. Dos crestas consecutivas están separadas por una longitud de onda $\lambda$"}

:::

::::teorema{#relazione-e-cb titolo="Relación entre el campo eléctrico y el campo magnético"}
En una onda plana progresiva en el vacío que se propaga en el sentido positivo del eje $x$, con campo eléctrico $\vec{E} = E(x,t)\,\hat{\jmath}$, el campo magnético es $\vec{B} = B(x,t)\,\hat{k}$ con
$$
B(x,t) = \frac{E(x,t)}{c} .
$$
Por tanto, en cada punto y en cada instante los módulos satisfacen $E = cB$. Los dos campos oscilan en fase, son perpendiculares entre sí y a la dirección de propagación, y el producto vectorial $\vec{E} \times \vec{B}$ tiene el sentido de propagación de la onda. En cambio, para una onda que se propaga en el sentido negativo del eje $x$ se cumple $B = -\dfrac{E}{c}$, y $\vec{E} \times \vec{B}$ tiene la misma dirección y sentido que $-\hat{\imath}$. La relación permite obtener el campo magnético de una onda conocido el campo eléctrico. Por ejemplo, a $E_0 = 300\,\mathrm{V/m}$ le corresponde $B_0 = \dfrac{300}{3{,}00 \cdot 10^{8}}\,\mathrm{T} = 1{,}00\,\mu\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="0,0 10.2,0;0,0 0,2.3;0,0 -1.2,-1.2" curve="t,1.6*sin(t),0,9.42;t-0.75*sin(t),-0.75*sin(t),0,9.42" vettori="7.854,0,7.854,1.6,E;8.9,-1.4,10.3,-1.4,c;7.854,0,7.104,-0.75,B" etichette="10.35,-0.1,x;0.12,2.4,y;-1.55,-1.45,z" xmin=-1.8 xmax=10.8 ymin=-2 ymax=2.6 legenda=0 titolo="Onda plana armónica que se propaga a lo largo del eje $x$. El campo eléctrico oscila a lo largo de $y$ y el magnético a lo largo de $z$, ambos en fase, y $\vec{E} \times \vec{B}$ tiene el sentido de propagación"}

:::dimostrazione
Sea $E(x,t) = f(x - ct)$ y búsquese el campo magnético en la forma $B(x,t) = g(x - ct)$ de una onda que se propaga en el mismo sentido. La primera relación de la ecuación de ondas, $\dfrac{\partial E}{\partial x} = -\dfrac{\partial B}{\partial t}$, se convierte en
$$
f'(x - ct) = c\, g'(x - ct) ,
$$
por lo que $g = \dfrac{f}{c}$ salvo una constante aditiva. La constante representa un campo magnético estático y uniforme superpuesto a la onda, que no forma parte de ella y se toma igual a cero. Por tanto, $B = \dfrac{E}{c}$. Por último, $\vec{E} \times \vec{B} = E B \left( \hat{\jmath} \times \hat{k} \right) = \dfrac{E^2}{c}\,\hat{\imath}$, que tiene el sentido de $\hat{\imath}$ en todo punto en que $E \neq 0$. Para la onda que se propaga en el sentido negativo, con $E = f(x + ct)$ y $B = g(x + ct)$, la misma relación da $f' = -c\, g'$, es decir, $B = -\dfrac{E}{c}$.
:::
::::

:::osservazione{#sovrapposizione-onde titolo="Superposición de ondas"}
La ecuación de ondas es lineal, por lo que la suma de dos soluciones es también una solución. Dos ondas que se encuentran se superponen y el campo resultante es la suma vectorial de los campos. La interferencia y la difracción se basan en la superposición. Para su estudio, véase el tema sobre óptica geométrica y ondulatoria. Por ejemplo, la suma de dos ondas armónicas de la misma amplitud que se propagan en sentidos opuestos es
$$
E_0 \sin(kx - \omega t) + E_0 \sin(kx + \omega t) = 2 E_0 \sin(kx) \cos(\omega t) ,
$$
una **onda estacionaria** en la que el campo eléctrico es nulo en todo instante en los puntos donde $\sin(kx) = 0$, separados entre sí por una distancia $\dfrac{\lambda}{2}$.
:::

## Energía y vector de Poynting

:::richiamo{titolo="Densidad de energía del campo eléctrico y del campo magnético"}
En el vacío, el campo eléctrico tiene una densidad de energía $u_E = \dfrac{1}{2} \varepsilon_0 E^2$ y el campo magnético tiene una densidad de energía $u_B = \dfrac{B^2}{2\mu_0}$. Véanse los temas sobre conductores, condensadores y dieléctricos y sobre inducción electromagnética.
:::

::::teorema{#densita-energia-onda titolo="Densidad de energía de una onda"}
En una onda plana progresiva en el vacío, las densidades de energía eléctrica y magnética son iguales en cada punto y en cada instante, y la densidad de energía total es
$$
u = u_E + u_B = \varepsilon_0 E^2 = \frac{B^2}{\mu_0} .
$$
Para una onda armónica, la densidad $u = \varepsilon_0 E_0^2 \sin^2(kx - \omega t)$ oscila entre $0$ y $\varepsilon_0 E_0^2$, y su valor medio temporal es $\langle u \rangle = \dfrac{1}{2} \varepsilon_0 E_0^2$, porque el valor medio de $\sin^2$ en un periodo es $\dfrac{1}{2}$. Con $E_0 = 100\,\mathrm{V/m}$ se tiene $\langle u \rangle = \dfrac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot 100^2\,\mathrm{J/m^3} \approx 4{,}4 \cdot 10^{-8}\,\mathrm{J/m^3}$.

:::dimostrazione
Por la relación entre los campos se tiene $B = \dfrac{E}{c}$, y por la expresión de la velocidad de las ondas electromagnéticas se cumple $c^2 = \dfrac{1}{\mu_0 \varepsilon_0}$, por lo que
$$
u_B = \frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0 c^2} = \frac{\mu_0 \varepsilon_0 E^2}{2\mu_0} = \frac{1}{2} \varepsilon_0 E^2 = u_E .
$$
Al sumar se obtiene $u = \varepsilon_0 E^2$, y al sustituir $E = cB$ se obtiene $u = \varepsilon_0 c^2 B^2 = \dfrac{B^2}{\mu_0}$.
:::
::::

:::definizione{#vettore-di-poynting titolo="Vector de Poynting"}
El **vector de Poynting** es
$$
\vec{S} = \frac{1}{\mu_0}\, \vec{E} \times \vec{B} ,
$$
y se mide en $\mathrm{W/m^2}$, porque $\dfrac{\mathrm{V/m} \cdot \mathrm{T}}{\mathrm{T \cdot m/A}} = \mathrm{V \cdot A/m^2}$. En una onda plana progresiva, $\vec{S}$ está dirigido en el sentido de propagación y, puesto que $\vec{E}$ y $\vec{B}$ son perpendiculares y $B = \dfrac{E}{c}$, su módulo es
$$
S = \frac{EB}{\mu_0} = \frac{E^2}{\mu_0 c} .
$$
El módulo de $\vec{S}$ es la potencia que atraviesa una superficie de área unidad perpendicular a la dirección de propagación, como establece el teorema sobre el flujo de energía de una onda plana. En un punto en que $E = 300\,\mathrm{V/m}$ y $B = 1{,}00\,\mu\mathrm{T}$ se tiene $S = \dfrac{300 \cdot 1{,}00 \cdot 10^{-6}}{4\pi \cdot 10^{-7}}\,\mathrm{W/m^2} \approx 239\,\mathrm{W/m^2}$.
:::

::::teorema{#poynting-e-densita titolo="Flujo de energía de una onda plana"}
En una onda plana progresiva en el vacío, la energía que en el tiempo $dt$ atraviesa una superficie de área $A$ perpendicular a la dirección de propagación es $dU = S A\, dt$, con
$$
S = u\, c .
$$
Por tanto, la energía del campo viaja con la onda a la velocidad $c$ y el módulo del vector de Poynting es la potencia por unidad de área que transporta la onda.

::grafico{assi=0 uguale=1 linee="2,0 5,0;2,2 5,2" curve="5+0.35*cos(t),1+sin(t),0,6.29;2+0.35*cos(t),1+sin(t),0,6.29" vettori="5.4,1,7.2,1,S" segmenti="2,-0.45,5,-0.45" etichette="3.15,-0.85,c dt;4.95,0.85,A" xmin=0.8 xmax=7.8 ymin=-1.2 ymax=2.6 legenda=0 titolo="En el tiempo $dt$ atraviesa la superficie $A$ la energía contenida en el cilindro de base $A$ y altura $c\,dt$, es decir, $u A c\,dt$"}

:::dimostrazione
La onda avanza una distancia $c\, dt$ en el tiempo $dt$, por lo que atraviesa la superficie la energía contenida en el cilindro de base $A$ y altura $c\, dt$ situado justo antes de ella. Si $dt$ es lo bastante pequeño como para considerar constante la densidad de energía en el cilindro, $dU = u A c\, dt$. Por la expresión de la densidad de energía de una onda se tiene $u c = \varepsilon_0 c E^2$, y como $\varepsilon_0 c = \dfrac{\varepsilon_0 \mu_0 c^2}{\mu_0 c} = \dfrac{1}{\mu_0 c}$ se obtiene
$$
u\, c = \frac{E^2}{\mu_0 c} = \frac{E B}{\mu_0} = S .
$$
:::
::::

:::definizione{#intensita titolo="Intensidad de una onda"}
La **intensidad** $I$ de una onda es el valor medio temporal del módulo del vector de Poynting, es decir, la potencia media por unidad de área que transporta la onda, y se mide en $\mathrm{W/m^2}$. Para una onda armónica de amplitud $E_0$, como el valor medio de $\sin^2$ en un periodo es $\dfrac{1}{2}$,
$$
I = \langle S \rangle = \frac{E_0^2}{2\mu_0 c} = \frac{1}{2}\, c\, \varepsilon_0 E_0^2 = \frac{E_0 B_0}{2\mu_0} = c \langle u \rangle .
$$
La intensidad es proporcional al cuadrado de la amplitud, por lo que, al duplicarse la amplitud del campo eléctrico, la intensidad se cuadruplica. Conocida la intensidad, $E_0 = \sqrt{\dfrac{2I}{c\, \varepsilon_0}}$. La radiación solar fuera de la atmósfera terrestre tiene una intensidad $I \approx 1{,}36\,\mathrm{kW/m^2}$. Para una onda armónica con la misma intensidad se tiene $E_0 = \sqrt{\dfrac{2 \cdot 1360}{3{,}00 \cdot 10^{8} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{V/m} \approx 1{,}0 \cdot 10^{3}\,\mathrm{V/m}$ y $B_0 = \dfrac{E_0}{c} \approx 3{,}4\,\mu\mathrm{T}$.
:::

:::teorema{#sorgente-isotropa titolo="Intensidad de una fuente isótropa"}
Una fuente puntual que emite una potencia media $P$ de manera uniforme en todas las direcciones, denominada fuente **isótropa**, produce en un medio que no absorbe energía, a una distancia $r$, una intensidad
$$
I(r) = \frac{P}{4\pi r^2} .
$$
La fórmula se deduce de la conservación de la energía. La potencia media $P$ atraviesa toda esfera centrada en la fuente y se distribuye uniformemente sobre el área $4\pi r^2$. La intensidad disminuye de forma inversamente proporcional al cuadrado de la distancia y la amplitud del campo, proporcional a $\sqrt{I}$, de forma inversamente proporcional a la distancia. Una lámpara que emite una potencia luminosa $P = 10\,\mathrm{W}$ produce a $r = 2{,}0\,\mathrm{m}$ una intensidad $I = \dfrac{10}{4\pi \cdot 2{,}0^2}\,\mathrm{W/m^2} \approx 0{,}20\,\mathrm{W/m^2}$.
:::

## Cantidad de movimiento y presión de radiación

:::teorema{#quantita-di-moto-radiazione titolo="Cantidad de movimiento de una onda electromagnética"}
Una onda electromagnética que transporta en el vacío una energía $U$ transporta también una cantidad de movimiento de módulo
$$
p = \frac{U}{c} ,
$$
dirigida en el sentido de propagación. Este resultado se deduce de las ecuaciones de Maxwell y de la fuerza de Lorentz, aunque aquí se omite la demostración, y se confirma al medir la fuerza que ejerce la luz. El factor $\dfrac{1}{c}$ es muy pequeño. Por ejemplo, un pulso láser de $1{,}0\,\mathrm{J}$ transporta $p = \dfrac{1{,}0}{3{,}00 \cdot 10^{8}}\,\mathrm{kg \cdot m/s} \approx 3{,}3 \cdot 10^{-9}\,\mathrm{kg \cdot m/s}$.
:::

:::richiamo{titolo="Teorema del impulso"}
Si en el intervalo de tiempo $\Delta t$ la cantidad de movimiento de un cuerpo varía en $\Delta\vec{p}$, la fuerza media que actúa sobre el cuerpo es $\vec{F}_m = \dfrac{\Delta \vec{p}}{\Delta t}$. Véase el tema sobre sistemas de partículas, cantidad de movimiento y choques.
:::

::::teorema{#pressione-di-radiazione titolo="Presión de radiación"}
Considérese una onda plana de intensidad $I$ que incide perpendicularmente sobre una superficie plana de área $A$. La fuerza media que la onda ejerce sobre la superficie es perpendicular a ella y tiene el sentido de propagación de la onda. La **presión de radiación** $p_{\text{rad}} = \dfrac{F}{A}$ vale

- $p_{\text{rad}} = \dfrac{I}{c}$ si la superficie absorbe toda la radiación;
- $p_{\text{rad}} = \dfrac{2I}{c}$ si la superficie refleja toda la radiación.

Con $I = 1{,}36\,\mathrm{kW/m^2}$ y una superficie absorbente se tiene $p_{\text{rad}} = \dfrac{1360}{3{,}00 \cdot 10^{8}}\,\mathrm{Pa} \approx 4{,}5 \cdot 10^{-6}\,\mathrm{Pa}$, del orden de $10^{-11}$ veces la presión atmosférica. Por tanto, la presión de radiación solo es apreciable en cuerpos muy ligeros con una gran superficie, como las velas solares, y en granos de polvo muy pequeños.

:::dimostrazione
En el tiempo $\Delta t$ llega a la superficie una energía $U = I A\, \Delta t$ que, por el teorema sobre la cantidad de movimiento de una onda electromagnética, transporta una cantidad de movimiento $\dfrac{U}{c} = \dfrac{I A\, \Delta t}{c}$, perpendicular a la superficie. Si la superficie absorbe la radiación, recibe esta cantidad de movimiento. Si la refleja, la onda reflejada tiene una cantidad de movimiento opuesta a la de la onda incidente. Por tanto, la cantidad de movimiento de la radiación experimenta una variación de módulo $\dfrac{2U}{c}$ y la superficie recibe una cantidad de movimiento igual y opuesta a dicha variación. Por el **teorema del impulso**, la fuerza media es la cantidad de movimiento recibida dividida por $\Delta t$, de modo que
$$
F = \frac{I A}{c} \quad \text{(absorción)} , \qquad F = \frac{2 I A}{c} \quad \text{(reflexión)} ,
$$
y al dividir por $A$ se obtienen las dos presiones.
:::
::::

## Espectro electromagnético

:::definizione{#spettro-elettromagnetico titolo="Espectro electromagnético"}
Todas las ondas electromagnéticas tienen la misma naturaleza y, en el vacío, la misma velocidad $c$. Se distinguen por su frecuencia o, de forma equivalente, por su longitud de onda $\lambda = \dfrac{c}{f}$. El conjunto de todas las frecuencias posibles se denomina **espectro electromagnético** y se divide en bandas que reciben distintos nombres según la forma en que se producen y detectan las ondas. Los límites entre las bandas son convencionales y orientativos:

- ondas de radio, con $\lambda$ mayor que unos $1\,\mathrm{m}$, utilizadas en las transmisiones de radio y televisión;
- microondas, con $\lambda$ entre aproximadamente $1\,\mathrm{mm}$ y $1\,\mathrm{m}$, utilizadas en los radares, la telefonía móvil y los hornos de microondas;
- infrarrojo, con $\lambda$ entre aproximadamente $700\,\mathrm{nm}$ y $1\,\mathrm{mm}$, emitido en abundancia por los cuerpos calientes;
- luz visible, con $\lambda$ entre aproximadamente $400\,\mathrm{nm}$ (violeta) y $700\,\mathrm{nm}$ (rojo);
- ultravioleta, con $\lambda$ entre aproximadamente $10\,\mathrm{nm}$ y $400\,\mathrm{nm}$;
- rayos X, con $\lambda$ entre aproximadamente $0{,}01\,\mathrm{nm}$ y $10\,\mathrm{nm}$;
- rayos gamma, con $\lambda$ menor que unos $0{,}01\,\mathrm{nm}$, emitidos en los procesos nucleares.

La luz amarilla con $\lambda = 580\,\mathrm{nm}$ tiene una frecuencia $f = \dfrac{3{,}00 \cdot 10^{8}}{5{,}80 \cdot 10^{-7}}\,\mathrm{Hz} \approx 5{,}17 \cdot 10^{14}\,\mathrm{Hz}$.

::grafico{assi=0 poligoni="-13,0 3,0 3,0.8 -13,0.8;-6.4,0 -6.15,0 -6.15,0.8 -6.4,0.8" segmenti="-11,0,-11,0.8;-8,0,-8,0.8;-6.4,0,-6.4,0.8;-6.15,0,-6.15,0.8;-3,0,-3,0.8;0,0,0,0.8" linee="-12,0 -12,-0.18;-9,0 -9,-0.18;-6,0 -6,-0.18;-3,0 -3,-0.18;0,0 0,-0.18;3,0 3,-0.18" vettori="-6.27,2.0,-6.27,0.95" etichette="-12.3,0.3,γ;-9.75,0.3,X;-7.55,0.3,UV;-4.9,0.3,IR;-2.85,0.3,microondas;0.9,0.3,radio;-7.0,2.25,visible;-12.6,-0.6,1 pm;-9.6,-0.6,1 nm;-6.6,-0.6,1 μm;-3.7,-0.6,1 mm;-0.45,-0.6,1 m;2.4,-0.6,1 km" xmin=-13.5 xmax=3.5 ymin=-1.1 ymax=2.7 uguale=1 titolo="Espectro electromagnético en escala logarítmica de la longitud de onda $\lambda$, que disminuye hacia la izquierda mientras aumenta la frecuencia $f = \dfrac{c}{\lambda}$. La luz visible ocupa la estrecha banda comprendida entre $400\,\mathrm{nm}$ y $700\,\mathrm{nm}$"}

:::

:::osservazione{#onde-nei-mezzi titolo="Ondas electromagnéticas en los medios materiales"}
En un medio aislante y homogéneo de permitividad relativa $\varepsilon_r$ y permeabilidad magnética relativa $\mu_r$, lejos de las cargas libres, las ecuaciones de Maxwell tienen la misma forma con $\varepsilon_0 \varepsilon_r$ y $\mu_0 \mu_r$ en lugar de $\varepsilon_0$ y $\mu_0$, y la onda se propaga con velocidad
$$
v = \frac{1}{\sqrt{\mu_0 \mu_r\, \varepsilon_0 \varepsilon_r}} = \frac{c}{\sqrt{\mu_r\, \varepsilon_r}} .
$$
El cociente $n = \dfrac{c}{v}$ es el **índice de refracción** del medio, para cuyo estudio se remite al tema sobre óptica geométrica y ondulatoria. En los medios transparentes $\mu_r \approx 1$, y $\varepsilon_r$ depende de la frecuencia de la onda.
:::
