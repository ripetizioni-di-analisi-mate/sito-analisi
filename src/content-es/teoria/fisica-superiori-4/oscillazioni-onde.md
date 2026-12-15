---
titolo: "Oscilaciones y ondas mecánicas"
sommario: "Movimiento armónico, osciladores elásticos, péndulo, propagación, superposición y modos estacionarios en una cuerda."
---

## Período, frecuencia y fase

:::definizione{#periodo-frequenza titolo="Magnitudes de una oscilación"}
Un movimiento es **periódico** cuando se repite a intervalos de tiempo regulares. El **período** $T$ es el intervalo más corto tras el cual vuelve a empezar el ciclo. Un cuerpo que se mueve a lo largo de una recta puede pasar dos veces por la misma posición en un ciclo. El ciclo se completa cuando se recuperan tanto la posición como la velocidad iniciales. Un cuerpo que pasa por la posición de equilibrio primero hacia la derecha y después hacia la izquierda ha recorrido medio ciclo.

Si en un intervalo $\Delta t$ se cuentan $N$ oscilaciones completas, la **frecuencia** $f$ es
$$
f=\frac{N}{\Delta t}=\frac{1}{T},
\qquad
\omega=2\pi f=\frac{2\pi}{T}.
$$
La frecuencia se mide en hercios, con $1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$. La frecuencia angular $\omega$ se mide en radianes por segundo porque la **fase** avanza $2\pi$ radianes en un ciclo.
:::

:::esempio{titolo="Lectura de las medidas y de los intervalos"}
Si el cronómetro mide $20\,\mathrm{s}$ para $40$ oscilaciones completas, se obtiene $f=2{,}0\,\mathrm{Hz}$ y cada oscilación dura $T=0{,}50\,\mathrm{s}$. Un sensor puede registrar el primer máximo en $t=0$ y el quinto en $t=2\,\mathrm{s}$. Entre cinco máximos hay cuatro intervalos completos, por lo que también en esta medida $T=\dfrac{2}{4}\,\mathrm{s}=0{,}50\,\mathrm{s}$.

Para comparar dos oscilaciones de la misma frecuencia se pueden comparar los instantes de los máximos. Un retraso de $\dfrac{T}{4}$ corresponde a un desfase de valor absoluto $\dfrac{\pi}{2}$. Al cabo de medio período, una sinusoide toma el valor opuesto. Por eso un desfase de $\pi$ radianes se llama **oposición de fase**.
:::

:::attenzione
La frecuencia angular y la frecuencia describen la misma oscilación con números distintos. Un oscilador con $\omega=20\,\mathrm{rad/s}$ realiza $f=\dfrac{20}{2\pi}\,\mathrm{Hz}\simeq3{,}18\,\mathrm{Hz}$ y cada ciclo dura $T=\dfrac{2\pi}{20}\,\mathrm{s}\simeq0{,}314\,\mathrm{s}$. Si se interpretase $20$ como la frecuencia, se obtendría $T=\dfrac{1}{20}\,\mathrm{s}=0{,}050\,\mathrm{s}$, un período $2\pi$ veces más corto que el verdadero.
:::

## Movimiento armónico

:::definizione{#moto-armonico titolo="Ecuación de posición del movimiento armónico"}
Sea $x=0$ la posición de equilibrio. En el movimiento armónico el desplazamiento es
$$
x(t)=A\cos(\omega t+\varphi),
\qquad A>0.
$$
La amplitud $A$ es el valor máximo de $|x|$. La fase inicial $\varphi$ determina el estado en el instante $t=0$. Para $\varphi=0$ el cuerpo parte de $x=A$. Para $\varphi=\dfrac{\pi}{2}$ parte de $x=0$ y, para tiempos positivos pequeños, entra en la región $x<0$.

La proyección de un movimiento circular uniforme de radio $A$ y frecuencia angular $\omega$ da la misma ecuación de posición. Al proyectar la velocidad tangencial y la aceleración centrípeta sobre el mismo eje se obtiene
$$
v(t)=-\omega A\sin(\omega t+\varphi),
\qquad
a(t)=-\omega^2x(t).
$$
En cualquier posición distinta de la de equilibrio, $a$ tiene signo opuesto a $x$. Al pasar por el equilibrio, $|v|=\omega A$ y $a=0$. En los extremos, $v=0$ y $|a|=\omega^2 A$, por lo que el cuerpo cambia de sentido.
:::

:::osservazione{titolo="Proyección del movimiento circular uniforme"}
El punto $P$ recorre la circunferencia de radio $A$ con velocidad angular $\omega$ y su radio forma con el eje $x$ el ángulo $\omega t+\varphi$. La proyección $Q$ de $P$ sobre el eje tiene abscisa $A\cos(\omega t+\varphi)$, que es la ecuación de posición del movimiento armónico. Una vuelta completa de $P$ corresponde a una oscilación completa de $Q$, por lo que el tiempo de una vuelta es el período $T$ y el ángulo descrito en un segundo es la frecuencia angular $\omega$. La amplitud es el radio de la circunferencia y la fase inicial es el ángulo de $P$ en $t=0$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="-2.6,0,2.9,0;0,0,1.414,1.414,A" segmenti="1.414,1.414,1.414,0" punti="1.414,1.414,pieno,P;1.414,0,pieno,Q" etichette="2.95,0.3,x" xmin=-3 xmax=3.2 ymin=-2.5 ymax=2.5 titolo="El punto $Q$ es la proyección de $P$ sobre el eje $x$ y describe un movimiento armónico de amplitud $A$"}

:::

:::esempio{titolo="Posición, velocidad y sentido del movimiento"}
Con $A=0{,}050\,\mathrm{m}$, $T=0{,}50\,\mathrm{s}$ y $\varphi=0$ se tiene $\omega=4\pi\,\mathrm{rad/s}$. En $t=\dfrac{T}{4}=0{,}125\,\mathrm{s}$ la fase es $\dfrac{\pi}{2}$, por lo que $x=0$ y $v=-4\pi\cdot 0{,}050\,\mathrm{m/s}\simeq -0{,}628\,\mathrm{m/s}$. En $t=\dfrac{3T}{4}$ la posición vuelve a ser $x=0$, pero el seno vale $-1$ y la velocidad es positiva. Así, el mismo punto del recorrido corresponde a dos estados distintos.

::grafico{f="cos(pi*x/250);-sin(pi*x/250)" xmin=0 xmax=500 ymin=-1.3 ymax=1.3 nomi="t,cociente" legenda="\dfrac{x}{A};\dfrac{v}{\omega A}" punti="125,0,pieno;125,-1,pieno;375,0,pieno;375,1,pieno" titolo="En un período de 0,50 s el cuerpo pasa por el equilibrio primero con velocidad negativa y luego con velocidad positiva. Tiempos en milisegundos."}

:::

:::esempio{titolo="Fase inicial a partir de las condiciones iniciales"}
Un oscilador con $A=0{,}050\,\mathrm{m}$ y $\omega=4\pi\,\mathrm{rad/s}$ se encuentra en $t=0$ en el instante $x=0{,}025\,\mathrm{m}$ y se mueve hacia la posición de equilibrio. De $x(0)=A\cos\varphi$ se obtiene $\cos\varphi=\dfrac{1}{2}$, por lo que $\varphi=\dfrac{\pi}{3}$ o bien $\varphi=-\dfrac{\pi}{3}$. La velocidad inicial $v(0)=-\omega A\sin\varphi$ debe ser negativa porque $x$ disminuye, de modo que $\sin\varphi>0$ y la fase es $\varphi=\dfrac{\pi}{3}$. Se tiene entonces $v(0)=-4\pi\cdot0{,}050\cdot\dfrac{\sqrt{3}}{2}\,\mathrm{m/s}\simeq-0{,}544\,\mathrm{m/s}$. La posición inicial por sí sola deja dos fases posibles, que se diferencian por el sentido del movimiento.
:::

::::teorema{#velocita-posizione titolo="Velocidad en función de la posición"}
En el movimiento armónico de amplitud $A$ y frecuencia angular $\omega$, el módulo de la velocidad en una posición $x$ es
$$
|v|=\omega\sqrt{A^2-x^2}.
$$
La relación da el módulo de la velocidad a partir de una sola medida de posición, sin conocer el instante. Con $A=0{,}040\,\mathrm{m}$, $T=0{,}50\,\mathrm{s}$ y $x=0{,}024\,\mathrm{m}$ se tiene $\omega=4\pi\,\mathrm{rad/s}$ y $|v|=4\pi\sqrt{0{,}040^2-0{,}024^2}\,\mathrm{m/s}=4\pi\cdot0{,}032\,\mathrm{m/s}\simeq0{,}402\,\mathrm{m/s}$, menor que el máximo $\omega A\simeq0{,}503\,\mathrm{m/s}$.

:::dimostrazione
De la ecuación de posición se deducen $x=A\cos(\omega t+\varphi)$ y $v=-\omega A\sin(\omega t+\varphi)$. Al elevar al cuadrado se obtienen $x^2=A^2\cos^2(\omega t+\varphi)$ y $v^2=\omega^2A^2\sin^2(\omega t+\varphi)$. Como $\sin^2\alpha=1-\cos^2\alpha$, se cumple $v^2=\omega^2A^2\left(1-\cos^2(\omega t+\varphi)\right)=\omega^2\left(A^2-x^2\right)$. La raíz cuadrada de ambos miembros da el módulo $|v|$.
:::
::::

## Masa, muelle y energía

::::teorema{#massa-molla titolo="Período del oscilador elástico"}
Una masa $m$ sometida únicamente a la fuerza recuperadora de un muelle ideal de constante $k$, a lo largo del eje del muelle, oscila con frecuencia angular y período
$$
\omega=\sqrt{\frac{k}{m}},
\qquad
T=2\pi\sqrt{\frac{m}{k}}.
$$
Una masa mayor responde con menor aceleración al mismo desplazamiento, por lo que el período aumenta. Para $m=0{,}50\,\mathrm{kg}$ y $k=200\,\mathrm{N/m}$ se tiene $\omega=20\,\mathrm{rad/s}$ y $T=\dfrac{\pi}{10}\,\mathrm{s}$. Si la masa se cuadruplica manteniendo fijo el valor de $k$, el período se duplica.

:::dimostrazione
Se mide $x$ desde la posición de equilibrio. La ley de Hooke da $F=-kx$. Como $ma=F$, se tiene $a=-\dfrac{k}{m}x$. La aceleración es proporcional al desplazamiento y de signo opuesto, por lo que el movimiento es armónico y $\omega^2=\dfrac{k}{m}$. De $T=\dfrac{2\pi}{\omega}$ se deduce el período. El mismo razonamiento se aplica a un muelle vertical si $x$ se mide desde la posición de equilibrio estático, donde la fuerza elástica equilibra el peso.
:::
::::

:::esempio{titolo="Muelle vertical y alargamiento estático"}
Una masa $m=0{,}20\,\mathrm{kg}$ suspendida de un muelle vertical lo alarga $\Delta\ell=9{,}81\,\mathrm{cm}$ en el equilibrio. En esa posición la fuerza elástica equilibra el peso, $k\Delta\ell=mg$, por lo que $k=\dfrac{mg}{\Delta\ell}=\dfrac{0{,}20\cdot9{,}81}{0{,}0981}\,\mathrm{N/m}=20\,\mathrm{N/m}$. El período es $T=2\pi\sqrt{\dfrac{m}{k}}=2\pi\sqrt{\dfrac{0{,}20}{20}}\,\mathrm{s}\simeq0{,}628\,\mathrm{s}$. Como $\dfrac{m}{k}=\dfrac{\Delta\ell}{g}$, también puede escribirse $T=2\pi\sqrt{\dfrac{\Delta\ell}{g}}$, que da el mismo valor a partir únicamente del alargamiento estático.
:::

:::attenzione
El período de un oscilador armónico no depende de la amplitud. Con $m=0{,}50\,\mathrm{kg}$ y $k=200\,\mathrm{N/m}$ se tiene $T=\dfrac{\pi}{10}\,\mathrm{s}\simeq0{,}314\,\mathrm{s}$ tanto para $A=0{,}050\,\mathrm{m}$ como para $A=0{,}100\,\mathrm{m}$. Al duplicar la amplitud, la energía $\dfrac{1}{2}kA^2$ se cuadruplica, de $0{,}25\,\mathrm{J}$ a $1{,}00\,\mathrm{J}$, y el módulo máximo de la velocidad $\omega A$ se duplica, de $1{,}0\,\mathrm{m/s}$ a $2{,}0\,\mathrm{m/s}$.
:::

::::teorema{#molle-parallelo-serie titolo="Muelles en paralelo y en serie"}
Dos muelles ideales de constantes $k_1$ y $k_2$, unidos a la misma masa de modo que experimentan el mismo alargamiento (en paralelo), equivalen a un muelle de constante
$$
k=k_1+k_2.
$$
Dos muelles unidos uno a continuación del otro, que transmiten la misma fuerza (en serie), equivalen a un muelle de constante
$$
\frac{1}{k}=\frac{1}{k_1}+\frac{1}{k_2}.
$$
La constante equivalente permite utilizar $T=2\pi\sqrt{\dfrac{m}{k}}$ para el sistema completo. Con $k_1=100\,\mathrm{N/m}$, $k_2=300\,\mathrm{N/m}$ y $m=0{,}30\,\mathrm{kg}$, en paralelo se tiene $k=400\,\mathrm{N/m}$ y $T=2\pi\sqrt{\dfrac{0{,}30}{400}}\,\mathrm{s}\simeq0{,}172\,\mathrm{s}$. En serie se tiene $\dfrac{1}{k}=\dfrac{1}{100}+\dfrac{1}{300}=\dfrac{4}{300}$, es decir, $k=75\,\mathrm{N/m}$ y $T=2\pi\sqrt{\dfrac{0{,}30}{75}}\,\mathrm{s}\simeq0{,}397\,\mathrm{s}$.

:::dimostrazione
En paralelo, para un alargamiento $x$ los dos muelles ejercen fuerzas $k_1x$ y $k_2x$ del mismo sentido. La fuerza total tiene un módulo $(k_1+k_2)x$, que corresponde a la fuerza de un muelle de constante $k_1+k_2$.

En serie, el punto de unión tiene masa despreciable, por lo que los dos muelles transmiten la misma fuerza $F$. Los alargamientos son $\dfrac{F}{k_1}$ y $\dfrac{F}{k_2}$ y el alargamiento total es $x=F\left(\dfrac{1}{k_1}+\dfrac{1}{k_2}\right)$. Con la misma fuerza, un muelle equivalente de constante $k$ tiene un alargamiento $x=\dfrac{F}{k}$. La comparación de los dos alargamientos proporciona la fórmula.
:::
::::

:::richiamo{titolo="Ecuación de posición del oscilador elástico"}
Una masa $m$ unida a un muelle ideal de constante $k$ se mueve con $x(t)=A\cos(\omega t+\varphi)$ y $v(t)=-\omega A\sin(\omega t+\varphi)$, donde $\omega=\sqrt{\dfrac{k}{m}}$, por lo que $m\omega^2=k$.
:::

::::teorema{#energia-armonica titolo="Energía del oscilador elástico"}
Para un oscilador elástico ideal sin disipación, eligiendo una energía potencial nula en el equilibrio, la energía mecánica es
$$
E=\frac{1}{2}mv^2+\frac{1}{2}kx^2
=\frac{1}{2}kA^2.
$$
La última igualdad se obtiene evaluando la energía en uno de los dos extremos. Allí $|x|=A$ y la velocidad es nula. A la mitad del desplazamiento extremo, $x=\dfrac{A}{2}$, la parte elástica es $\dfrac{E}{4}$, por lo que la parte cinética es $\dfrac{3E}{4}$. De la conservación de la energía se deduce
$$
|v|=\sqrt{\frac{k}{m}(A^2-x^2)}.
$$
Esta relación da el módulo de la velocidad en una posición conocida. El signo depende del sentido del movimiento en ese instante.

:::dimostrazione
La energía cinética en función del tiempo es $\dfrac{1}{2}mv^2=\dfrac{1}{2}m\omega^2A^2\sin^2(\omega t+\varphi)$. Como $m\omega^2=k$, se convierte en $\dfrac{1}{2}kA^2\sin^2(\omega t+\varphi)$. La energía elástica es $\dfrac{1}{2}kx^2=\dfrac{1}{2}kA^2\cos^2(\omega t+\varphi)$. En la suma aparece $\sin^2(\omega t+\varphi)+\cos^2(\omega t+\varphi)=1$, por lo que $E=\dfrac{1}{2}kA^2$ en todo instante. El resultado no depende del tiempo, de modo que la energía mecánica se conserva. De $\dfrac{1}{2}mv^2=E-\dfrac{1}{2}kx^2=\dfrac{1}{2}k\left(A^2-x^2\right)$ se obtiene después $v^2=\dfrac{k}{m}\left(A^2-x^2\right)$.
:::
::::

:::esempio{titolo="Balance en una posición intermedia"}
Con $k=200\,\mathrm{N/m}$, $m=0{,}50\,\mathrm{kg}$ y $A=0{,}050\,\mathrm{m}$ se tiene $E=0{,}25\,\mathrm{J}$. En $x=0{,}030\,\mathrm{m}$ la energía potencial vale $0{,}090\,\mathrm{J}$, por lo que $K=0{,}160\,\mathrm{J}$. De $K=\dfrac{1}{2}mv^2$ se deduce $|v|=0{,}80\,\mathrm{m/s}$. La velocidad es negativa si en ese momento el cuerpo se acerca a $x=0$, porque se encuentra a la derecha de la posición de equilibrio.

::grafico{f="10*x^2;250-10*x^2" xmin=-5 xmax=5 ymin=0 ymax=300 nomi="x,E (mJ)" legenda="\text{energía elástica};\text{energía cinética}" punti="3,90,pieno;3,160,pieno" titolo="Energías en función de $x$, con $x$ en centímetros y energías en milijulios. En $x=3\,\mathrm{cm}$ la energía elástica es $90\,\mathrm{mJ}$ y la cinética $160\,\mathrm{mJ}$, con un total de $250\,\mathrm{mJ}$"}

:::

## Péndulo simple y resonancia

::::teorema{#pendolo titolo="Pequeñas oscilaciones del péndulo"}
Un péndulo simple está formado por una masa puntual suspendida de un hilo inextensible de longitud $\ell$ y masa despreciable. Con rozamientos despreciables y ángulos pequeños en torno a la vertical, el período vale
$$
T=2\pi\sqrt{\frac{\ell}{g}}.
$$
Con $\ell=1{,}0\,\mathrm{m}$ y $g=9{,}81\,\mathrm{m/s^2}$ el período es aproximadamente $2{,}01\,\mathrm{s}$. La masa se simplifica al calcular la aceleración. Para un péndulo de la cuarta parte de longitud, el período se reduce a la mitad con el mismo valor de $g$.

:::dimostrazione
Medimos el ángulo $\theta$ desde la vertical dirigida hacia abajo y el desplazamiento con signo $s=\ell\theta$ a lo largo del arco. La tensión del hilo es radial, por lo que la fuerza tangencial es la componente del peso $-mg\sin\theta$. Al dividir entre $m$ se obtiene $a_{\mathrm{tan}}=-g\sin\theta$. Para un ángulo $\theta$ pequeño, expresado en radianes, $\sin\theta\simeq\theta$. Se deduce $a_{\mathrm{tan}}\simeq-\dfrac{g}{\ell}s$, por lo que el movimiento a lo largo del arco es aproximadamente armónico con $\omega=\sqrt{\dfrac{g}{\ell}}$ y el período es el indicado.
:::
::::

:::osservazione{titolo="Fuerzas sobre la masa del péndulo"}
Sobre la masa actúan el peso $m\vec{g}$ y la tensión del hilo. El peso se descompone en una componente $mg\cos\theta$ a lo largo del hilo, que junto con la tensión determina la aceleración centrípeta y no produce aceleración a lo largo del arco, y una componente $mg\sin\theta$ tangente al arco, dirigida hacia la posición de equilibrio. Solo esta última acelera la masa a lo largo de la trayectoria.

::grafico{assi=0 uguale=1 linee="-1.2,4 1.2,4;0,4 2.571,0.936" segmenti="0,4,0,-0.4;2.571,0.936,1.832,0.316;2.571,0.936,3.31,0.056" curve="4*sin(t),4-4*cos(t),-0.8,0.8" vettori="2.571,0.936,2.571,-0.564,mg;2.571,0.936,1.832,0.316,;2.571,0.936,3.31,0.056," punti="0,4,pieno,O;2.571,0.936,pieno" etichette="1.3,2.9,ℓ;0.18,3.1,θ;1.6,0.05,mg sinθ;3.45,-0.1,mg cosθ" xmin=-1.5 xmax=4.5 ymin=-1 ymax=4.6 titolo="El peso se descompone en la componente a lo largo del hilo y la tangente al arco, dirigida hacia la posición de equilibrio"}

:::

:::esempio{titolo="Longitud para un período dado"}
Un péndulo tiene un período $T=2{,}00\,\mathrm{s}$, es decir, realiza media oscilación en $1{,}00\,\mathrm{s}$. De $T=2\pi\sqrt{\dfrac{\ell}{g}}$ se obtiene $\ell=\dfrac{gT^2}{4\pi^2}=\dfrac{9{,}81\cdot4{,}00}{4\pi^2}\,\mathrm{m}\simeq0{,}994\,\mathrm{m}$. Para que el período sea el triple, la longitud debe ser nueve veces mayor, es decir, aproximadamente $8{,}95\,\mathrm{m}$.
:::

:::attenzione
La fórmula del período se basa en la aproximación $\sin\theta\simeq\theta$. Para una amplitud de $60^\circ$ se tiene $\theta=\dfrac{\pi}{3}\,\mathrm{rad}$ y $\sin\theta=\dfrac{\sqrt{3}}{2}$, aproximadamente un $17\%$ menos que $\theta$. Para ángulos grandes, la fuerza recuperadora se aparta de la ley lineal y el período también depende de la amplitud.
:::

:::osservazione{titolo="Período exacto y amplitud"}
El cálculo numérico del período sin la aproximación $\sin\theta\simeq\theta$ da, respecto al valor $2\pi\sqrt{\dfrac{\ell}{g}}$, un aumento de aproximadamente $0{,}2\%$ para una amplitud de $10^\circ$, de alrededor de $1{,}7\%$ para $30^\circ$ y de cerca de $7{,}3\%$ para $60^\circ$. Por tanto, para $10^\circ$ y un período de $2{,}0\,\mathrm{s}$ la diferencia es de aproximadamente $4\,\mathrm{ms}$.
:::

:::osservazione
El rozamiento resta energía a un oscilador y reduce su amplitud con el tiempo. Una fuerza periódica externa puede compensar la disipación. En presencia de un amortiguamiento débil, la amplitud en régimen estacionario alcanza un máximo para una frecuencia de la fuerza próxima a la frecuencia propia del sistema. Este es el fenómeno de la **resonancia**. Por ejemplo, si se empuja un columpio una vez por ciclo en el sentido en que pasa el asiento, la energía aumenta con cada empujón. La disipación limita la amplitud alcanzada.
:::

:::esempio{titolo="Frecuencia propia y curva de resonancia"}
Un péndulo de longitud $\ell=2{,}50\,\mathrm{m}$ tiene un período $T=2\pi\sqrt{\dfrac{2{,}50}{9{,}81}}\,\mathrm{s}\simeq3{,}17\,\mathrm{s}$ y, por tanto, una frecuencia propia $f_0=\dfrac{1}{T}\simeq0{,}315\,\mathrm{Hz}$. Un empujón repetido a esta frecuencia transfiere energía en cada ciclo. Si los empujones tienen una frecuencia $\dfrac{f_0}{2}$ o $2f_0$, la amplitud alcanzada es mucho menor, como muestra la curva.

::grafico{f="1/sqrt((1-x^2)^2+0.04*x^2)" xmin=0 xmax=2 ymin=0 ymax=6 nomi="f/f₀,A" titolo="Variación cualitativa de la amplitud en régimen estacionario, en unidades arbitrarias, en función de $\dfrac{f}{f_0}$ para un amortiguamiento débil"}

:::

## Propagación y lectura de gráficas

:::definizione{#onda titolo="Onda mecánica y velocidad de propagación"}
Una **onda mecánica** es una perturbación que se propaga a través de un medio. En una cuerda fijamos el eje $x$ a lo largo de la cuerda en reposo. El valor $y(x,t)$ es el desplazamiento transversal del punto de la cuerda cuya posición de equilibrio es $x$. Durante el paso de la onda, el punto se desplaza en dirección transversal. Una cresta avanza a lo largo de la cuerda porque puntos sucesivos alcanzan el máximo en instantes sucesivos. Por tanto, la cresta y un punto material tienen velocidades distintas. En una onda longitudinal, como una onda sonora en un fluido, los desplazamientos locales son paralelos a la dirección de propagación.

La **longitud de onda** $\lambda$ es la distancia entre dos crestas consecutivas observadas en el mismo instante. El **período** $T$ es el tiempo transcurrido entre los pasos de dos crestas consecutivas por el mismo punto. Como una cresta recorre $\lambda$ durante $T$, el módulo de la velocidad de propagación es
$$
u=\frac{\lambda}{T}=\lambda f.
$$
:::

:::osservazione{titolo="Frentes de onda"}
En la superficie del agua una fuente puntual produce crestas circulares que se alejan de la fuente. Un **frente de onda** es el conjunto de puntos a los que llega la perturbación con la misma fase, y dos frentes consecutivos de la misma fase distan $\lambda$. La dirección de propagación es perpendicular a los frentes. Con $f=4{,}0\,\mathrm{Hz}$ y $\lambda=0{,}050\,\mathrm{m}$ se tiene $u=\lambda f=0{,}20\,\mathrm{m/s}$. Al cabo de $5{,}0\,\mathrm{s}$ desde la activación de la fuente, el primer frente tiene un radio $r=ut=1{,}0\,\mathrm{m}$ y entre la fuente y ese frente se cuentan $\dfrac{1{,}0}{0{,}050}=20$ longitudes de onda.

::grafico{assi=0 uguale=1 curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29;4*cos(t),4*sin(t),0,6.29" vettori="0,0,2.12,2.12," segmenti="1,0,2,0" punti="0,0,pieno,S" etichette="1.5,0.3,λ" xmin=-4.6 xmax=4.6 ymin=-4.4 ymax=4.4 titolo="Frentes de onda circulares de una fuente puntual $S$, separados por $\lambda$. La flecha indica la dirección de propagación"}

:::

:::esempio{titolo="Una fotografía y un registro de la misma onda"}
En la primera gráfica se fija $t=0$ y el eje horizontal representa la posición $x$. Las crestas distan $2\,\mathrm{m}$, por lo que $\lambda=2\,\mathrm{m}$. La segunda gráfica sigue únicamente el punto $x=0$. El eje horizontal representa el tiempo $t$ y los máximos están separados por $0{,}20\,\mathrm{s}$, por lo que $T=0{,}20\,\mathrm{s}$. La onda se propaga a $u=\dfrac{2}{0{,}20}\,\mathrm{m/s}=10\,\mathrm{m/s}$.

::grafico{f="3*cos(pi*x)" xmin=0 xmax=4.2 ymin=-4 ymax=4 nomi="x,y (cm)" punti="0,3,pieno;2,3,pieno;4,3,pieno" titolo="Perfil en t = 0, con crestas en x = 0 m, 2 m y 4 m. Abscisas en metros."}

::grafico{f="3*cos(pi*x/100)" xmin=0 xmax=400 ymin=-4 ymax=4 nomi="t,y (cm)" punti="0,3,pieno;200,3,pieno;400,3,pieno" titolo="Desplazamiento del punto x = 0, con máximos en t = 0 ms, 200 ms y 400 ms. Tiempos en milisegundos."}

La distancia entre una cresta y el mínimo adyacente es $\dfrac{\lambda}{2}=1\,\mathrm{m}$. La diferencia vertical entre los mismos puntos es $6\,\mathrm{cm}$, el doble de la amplitud, porque las ordenadas son $+3\,\mathrm{cm}$ y $-3\,\mathrm{cm}$. La longitud de onda se lee en el eje $x$ y la amplitud en el eje $y$.
:::

:::attenzione
La velocidad de propagación $u$ y la velocidad de un punto de la cuerda son magnitudes distintas. Para una onda con $A=3{,}0\,\mathrm{cm}$ y $T=0{,}20\,\mathrm{s}$ que se propaga a $u=10\,\mathrm{m/s}$, un punto de la cuerda tiene una velocidad transversal máxima $\omega A=\dfrac{2\pi}{0{,}20}\cdot0{,}030\,\mathrm{m/s}\simeq0{,}94\,\mathrm{m/s}$, unas once veces menor que $u$. El punto se mueve en dirección transversal mientras la perturbación avanza a lo largo de la cuerda.
:::

## Ecuación de una onda armónica

:::definizione{#equazione-onda titolo="Número de onda y sentido de propagación"}
Para una onda armónica que viaja en el sentido de los valores crecientes de $x$ se escribe
$$
y(x,t)=A\cos(kx-\omega t+\varphi),
\qquad
k=\frac{2\pi}{\lambda},
\qquad
u=\frac{\omega}{k}.
$$
El número de onda $k$ expresa la variación de fase por unidad de longitud y se mide en $\mathrm{rad/m}$. En este apartado el símbolo $k$ indica el número de onda, porque multiplica una longitud. Para hallar el sentido de propagación se sigue una cresta, que mantiene la misma fase. Entre dos instantes se cumple $k\Delta x-\omega\Delta t=0$, por lo que $\Delta x=\dfrac{\omega}{k}\Delta t>0$ para $\Delta t>0$. Si la fase es $kx+\omega t+\varphi$, la misma condición da $\Delta x=-\dfrac{\omega}{k}\Delta t<0$.

Para un instante fijo, la diferencia de fase entre dos posiciones es $k\Delta x$. Por tanto, dos puntos separados por $\dfrac{\lambda}{2}$ tienen desplazamientos opuestos en el mismo instante. Para una posición fija, en la onda dirigida hacia valores crecientes de $x$, la fase varía en $-\omega\Delta t$. Una longitud de onda completa en el espacio o un período completo en el tiempo devuelven el coseno al mismo valor.
:::

:::esempio{titolo="La cresta avanza mientras el punto situado en la cresta está en reposo"}
Para $y(x,t)=0{,}03\cos(2\pi x-8\pi t)$, con distancias en metros y tiempos en segundos, obtenemos $\lambda=1\,\mathrm{m}$ y $u=4\,\mathrm{m/s}$. La cresta que pasa por el origen en $t=0$ cumple $2\pi x-8\pi t=0$, por lo que en $t=0{,}10\,\mathrm{s}$ se encuentra en $x=0{,}40\,\mathrm{m}$. En ese instante ese punto material está en el máximo de su oscilación, por lo que su velocidad transversal instantánea es cero. El módulo máximo de esa velocidad, que se alcanza al pasar por el equilibrio, es $\omega A=0{,}24\pi\,\mathrm{m/s}$.
:::

:::esempio{titolo="Onda dirigida hacia las x negativas"}
Para $y(x,t)=0{,}040\cos(\pi x+6\pi t)$, con distancias en metros y tiempos en segundos, la fase contiene $+\omega t$, por lo que la propagación se produce hacia valores decrecientes de $x$. Al comparar con la forma general se tiene $k=\pi\,\mathrm{rad/m}$ y $\omega=6\pi\,\mathrm{rad/s}$. Se deducen $\lambda=\dfrac{2\pi}{k}=2\,\mathrm{m}$, $f=\dfrac{\omega}{2\pi}=3\,\mathrm{Hz}$ y $u=\dfrac{\omega}{k}=6\,\mathrm{m/s}$, que coincide con $\lambda f$.
:::

:::esempio{titolo="Diferencia de fase entre dos puntos"}
En una onda con $\lambda=1{,}0\,\mathrm{m}$, dos puntos situados en $x_1=0{,}10\,\mathrm{m}$ y $x_2=0{,}35\,\mathrm{m}$ tienen en el mismo instante una diferencia de fase $k\Delta x=\dfrac{2\pi}{1{,}0}\cdot0{,}25=\dfrac{\pi}{2}$. Para $\Delta x=0{,}50\,\mathrm{m}$ la diferencia es $\pi$ y los puntos están en oposición de fase. Para $\Delta x=1{,}0\,\mathrm{m}$ es $2\pi$ y los puntos están en fase.
:::

:::teorema{#velocita-su-corda titolo="Velocidad en una cuerda tensa"}
Para pequeñas perturbaciones transversales en una cuerda uniforme ideal, sometida a una tensión $F_T$ y con masa por unidad de longitud $\mu$, se cumple
$$
u=\sqrt{\frac{F_T}{\mu}}.
$$
Al tensar la misma cuerda con una fuerza cuatro veces mayor, la velocidad se duplica. Si un tramo de cuerda de longitud $2{,}0\,\mathrm{m}$ tiene una masa $20\,\mathrm{g}$, se tiene $\mu=0{,}010\,\mathrm{kg/m}$. Con $F_T=100\,\mathrm{N}$ se obtiene $u=100\,\mathrm{m/s}$. La fuente impone la frecuencia. Al pasar a una cuerda con distinta velocidad de propagación, los dos tramos deben oscilar con la misma frecuencia en el punto de unión, por lo que cambia $\lambda=\dfrac{u}{f}$.
:::

:::osservazione{titolo="Dependencia de la tensión y de la densidad lineal"}
El cociente $\dfrac{F_T}{\mu}$ tiene unidades de $\dfrac{\mathrm{kg\cdot m/s^2}}{\mathrm{kg/m}}=\mathrm{m^2/s^2}$, por lo que su raíz cuadrada es una velocidad. Una cuerda más tensa transmite la perturbación más deprisa porque la fuerza que devuelve un tramo hacia la posición de equilibrio es mayor. Una cuerda con mayor masa por unidad de longitud responde más despacio porque en cada tramo hay más masa que acelerar. Para una misma tensión, una densidad $\mu$ cuatro veces mayor reduce la velocidad a la mitad.
:::

## Superposición y reflexión

:::teorema{#sovrapposizione titolo="Suma de las perturbaciones"}
En el régimen lineal, el desplazamiento resultante es la suma algebraica de los desplazamientos que producirían las mismas ondas por separado. Para dos ondas iguales en fase, la suma tiene amplitud $2A$. Para dos ondas iguales en oposición de fase, el desplazamiento resultante se anula. Si están en oposición de fase pero tienen amplitudes $5\,\mathrm{cm}$ y $2\,\mathrm{cm}$, la amplitud resultante en el punto de superposición es $3\,\mathrm{cm}$. Cuando la primera perturbación está en $+5\,\mathrm{cm}$, la segunda está en $-2\,\mathrm{cm}$ y el desplazamiento total es $+3\,\mathrm{cm}$.

La suma se aplica a los **desplazamientos**. En igualdad de las demás condiciones, las magnitudes energéticas dependen del cuadrado de la amplitud, por lo que la distribución de la energía también depende de la fase relativa.
:::

:::esempio{titolo="Pulso reflejado en los dos tipos de extremo"}
Supongamos que llega un pulso con desplazamiento positivo. En un extremo fijo el desplazamiento total debe ser nulo en todo instante. Por tanto, el pulso reflejado debe producir en el extremo un desplazamiento opuesto al del incidente y regresa invertido. Un extremo libre ideal puede desplazarse. La condición de contorno es que la pendiente sea nula y los pulsos incidente y reflejado tienen el mismo signo. En ambos casos el pulso reflejado se propaga en sentido opuesto al incidente.
:::

:::osservazione{titolo="Tiempo de ida y vuelta"}
En una cuerda de longitud $L=12\,\mathrm{m}$ con $u=40\,\mathrm{m/s}$, un pulso reflejado en el extremo lejano vuelve al punto de partida al cabo de $\Delta t=\dfrac{2L}{u}=\dfrac{24}{40}\,\mathrm{s}=0{,}60\,\mathrm{s}$, sea cual sea el tipo de extremo, porque solo cambia el signo del pulso. Ese mismo tiempo es el período del modo fundamental de una cuerda fija en ambos extremos, ya que $\dfrac{2L}{u}=\dfrac{1}{f_1}$.
:::

:::attenzione
Dos ondas que se superponen no se anulan de manera definitiva. Dos pulsos con desplazamientos $+5\,\mathrm{cm}$ y $-5\,\mathrm{cm}$ que se encuentran en una cuerda producen, en el instante en que coinciden, un desplazamiento nulo en todos los puntos. Después los pulsos continúan sin cambios, cada uno en su propio sentido, porque la superposición es una suma de desplazamientos. En el instante de la coincidencia la cuerda está recta, pero sus puntos tienen una velocidad transversal distinta de cero y toda la energía es cinética.
:::

:::richiamo{titolo="Fórmula de transformación de una suma de cosenos en producto"}
Para cualquier par de ángulos $\alpha$ y $\beta$ se cumple $\cos\alpha+\cos\beta=2\cos\!\left(\dfrac{\alpha+\beta}{2}\right)\cos\!\left(\dfrac{\alpha-\beta}{2}\right)$.
:::

::::teorema{#interferenza-armonica titolo="Suma de dos ondas armónicas desfasadas"}
Dos ondas con la misma frecuencia y la misma amplitud $A$, que se propagan en el mismo sentido con una diferencia de fase $\delta$, tienen como suma
$$
A\cos(kx-\omega t)+A\cos(kx-\omega t+\delta)=2A\cos\!\left(\dfrac{\delta}{2}\right)\cos\!\left(kx-\omega t+\dfrac{\delta}{2}\right).
$$
La amplitud resultante es $2A\left|\cos\dfrac{\delta}{2}\right|$. Vale $2A$ para $\delta=2m\pi$ y se anula para $\delta=(2m+1)\pi$, con $m$ entero. Si las dos ondas parten en fase de fuentes distintas y llegan a un punto después de recorrer caminos que difieren en $\Delta r$, se tiene $\delta=k\,\Delta r=\dfrac{2\pi\,\Delta r}{\lambda}$. Las ondas se refuerzan para $\Delta r=m\lambda$ y se anulan para $\Delta r=\left(m+\dfrac{1}{2}\right)\lambda$.

Con $\lambda=0{,}50\,\mathrm{m}$, en un punto situado a $2{,}00\,\mathrm{m}$ y a $2{,}75\,\mathrm{m}$ de las dos fuentes se tiene $\Delta r=0{,}75\,\mathrm{m}=\dfrac{3}{2}\lambda$, por lo que $\delta=3\pi$ y la amplitud es nula. En un punto con $\Delta r=1{,}00\,\mathrm{m}=2\lambda$ se tiene $\delta=4\pi$ y la amplitud es $2A$. Para $\delta=\dfrac{\pi}{2}$ la amplitud resultante es $2A\cos\dfrac{\pi}{4}=\sqrt{2}A\simeq1{,}41\,A$, como muestra la gráfica.

::grafico{f="cos(pi*x);cos(pi*x+pi/2);sqrt(2)*cos(pi*x+pi/4)" xmin=0 xmax=4 ymin=-2 ymax=2 nomi="x,y/A" legenda="\text{onda 1};\text{onda 2};\text{suma}" titolo="Perfiles en $t=0$ de dos ondas desfasadas en $\dfrac{\pi}{2}$ y de su suma, de amplitud $\sqrt{2}A$. Abscisas en metros, con $\lambda=2\,\mathrm{m}$"}

:::dimostrazione
Se toma $\alpha=kx-\omega t$ y $\beta=kx-\omega t+\delta$. La semisuma es $\dfrac{\alpha+\beta}{2}=kx-\omega t+\dfrac{\delta}{2}$ y la semidiferencia es $\dfrac{\alpha-\beta}{2}=-\dfrac{\delta}{2}$. El coseno es una función par, por lo que $\cos\!\left(-\dfrac{\delta}{2}\right)=\cos\dfrac{\delta}{2}$ y la fórmula de transformación de la suma en producto da la igualdad enunciada. El factor $2A\cos\dfrac{\delta}{2}$ no depende de $x$ ni de $t$, mientras que el segundo coseno oscila entre $-1$ y $1$, por lo que la amplitud es $2A\left|\cos\dfrac{\delta}{2}\right|$. El coseno de $\dfrac{\delta}{2}$ vale $\pm1$ si $\dfrac{\delta}{2}=m\pi$, es decir, $\delta=2m\pi$, y vale $0$ si $\dfrac{\delta}{2}=\dfrac{\pi}{2}+m\pi$, es decir, $\delta=(2m+1)\pi$. Por último, una diferencia de caminos $\Delta r$ equivale a una diferencia de fase $k\,\Delta r$, porque la fase varía en $k$ por cada metro.
:::
::::

## Ondas estacionarias en una cuerda

::::teorema{#onde-stazionarie titolo="Nodos, vientres y armónicos"}
En una cuerda ideal de longitud $L$ y fija en ambos extremos, un modo estacionario individual tiene longitud de onda y frecuencia
$$
\lambda_n=\frac{2L}{n},
\qquad
f_n=\frac{nu}{2L},
\qquad n=1,2,3,\ldots
$$
Los **nodos** son puntos en los que el desplazamiento permanece nulo en todo instante. Entre dos nodos consecutivos hay un **vientre**, es decir, un punto donde la amplitud de la oscilación es máxima. Los nodos consecutivos distan $\dfrac{\lambda_n}{2}$ y entre un nodo y el vientre adyacente la distancia es $\dfrac{\lambda_n}{4}$. El modo $n=1$ es el fundamental.

:::dimostrazione
Dos ondas sinusoidales iguales que viajan en sentidos opuestos se pueden representar mediante $A\sin(kx-\omega t)$ y $A\sin(kx+\omega t)$. Al sumarlas con la fórmula de adición del seno se obtiene
$$
y(x,t)=2A\sin(kx)\cos(\omega t).
$$
La amplitud local es $2A|\sin(kx)|$, por lo que sus ceros son fijos en el espacio. Para tener un nodo en $x=L$, además del que hay en $x=0$, debe cumplirse $kL=n\pi$. Utilizando $k=\dfrac{2\pi}{\lambda_n}$ se obtiene $L=n\dfrac{\lambda_n}{2}$ y de $u=\lambda_n f_n$ se deduce la frecuencia permitida.
:::
::::

:::esempio{titolo="Tercer armónico de una cuerda"}
En una cuerda de $3\,\mathrm{m}$ con $u=60\,\mathrm{m/s}$, la frecuencia fundamental es $f_1=10\,\mathrm{Hz}$. El tercer armónico tiene una frecuencia $f_3=30\,\mathrm{Hz}$ y una longitud de onda $\lambda_3=2\,\mathrm{m}$, porque tres intervalos de un metro ocupan toda la cuerda. Por tanto, los nodos internos se encuentran en $x=1\,\mathrm{m}$ y $x=2\,\mathrm{m}$. Los tres vientres están en los puntos medios de los intervalos entre nodos. En algunos instantes la cuerda entera coincide con la línea de equilibrio, pero los vientres la atraviesan con una velocidad de módulo máximo. Solo los nodos permanecen en reposo.

::grafico{f="sin(pi*x/3);sin(pi*x)" xmin=0 xmax=3 ymin=-1.3 ymax=1.3 nomi="x,perfil" legenda="\text{fundamental};\text{tercer armónico}" punti="0,0,pieno;1,0,pieno;2,0,pieno;3,0,pieno" titolo="Perfiles del modo fundamental y del tercer armónico. Los puntos destacados son nodos del tercer armónico. Abscisas en metros."}

:::

:::attenzione
Los nodos de un modo no tienen por qué ser nodos de los demás modos. En una cuerda de longitud $L=1{,}0\,\mathrm{m}$ fija en los extremos, el punto medio $x=0{,}50\,\mathrm{m}$ es un vientre del modo fundamental, porque $\sin\dfrac{\pi\cdot0{,}50}{1{,}0}=1$, y es un nodo del segundo armónico, porque $\sin\dfrac{2\pi\cdot0{,}50}{1{,}0}=\sin\pi=0$.
:::

:::esempio{titolo="Cuerda de guitarra"}
Una cuerda con $L=0{,}65\,\mathrm{m}$, $\mu=4{,}0\cdot10^{-3}\,\mathrm{kg/m}$ y tensión $F_T=80\,\mathrm{N}$ tiene una velocidad de propagación $u=\sqrt{\dfrac{80}{4{,}0\cdot10^{-3}}}\,\mathrm{m/s}=\sqrt{20000}\,\mathrm{m/s}\simeq141\,\mathrm{m/s}$ y una frecuencia fundamental $f_1=\dfrac{u}{2L}\simeq109\,\mathrm{Hz}$. Al pulsar la cuerda contra el mástil a la mitad de su longitud, la parte vibrante se reduce a $L'=0{,}325\,\mathrm{m}$ y la frecuencia se duplica hasta unos $218\,\mathrm{Hz}$, porque $f_1$ es inversamente proporcional a $L$.
:::
