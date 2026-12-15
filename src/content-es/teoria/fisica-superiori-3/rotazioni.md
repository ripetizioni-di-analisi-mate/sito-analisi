---
titolo: "Rotaciones, momento angular y rodadura"
sommario: "Cinemática y dinámica angulares, trabajo, conservación del momento angular y rodadura sin deslizamiento."
---

## Cinemática angular

:::definizione{#cinematica-angolare titolo="Velocidad y aceleración angulares"}
Un cuerpo gira alrededor de una recta fija, el **eje de rotación**, como una rueda alrededor de su pivote. Al mirar el eje desde uno de sus extremos, se elige cuál de los dos sentidos de rotación es positivo, por lo general el antihorario. Un ángulo recorrido en el sentido positivo tiene signo $+$ y un ángulo recorrido en sentido opuesto tiene signo $-$.

El ángulo $\theta$ (se lee «theta») se mide en **radianes**. Un ángulo de $1\,\mathrm{rad}$ subtiende un arco de longitud igual al radio y una vuelta completa equivale a $2\pi\simeq6{,}28\,\mathrm{rad}$. En una circunferencia de radio $R$, el ángulo $\Delta\theta$ subtiende un arco de longitud $R\Delta\theta$ (la letra $\Delta$, delta, indica una variación). El arco tiene el mismo signo que el ángulo y por eso su longitud se denomina longitud orientada. Para llevar la cuenta de varias vueltas, se permite que $\theta$ crezca más allá de $2\pi$, de modo que, después de tres vueltas, $\theta$ vale $6\pi$. Una velocidad en revoluciones por minuto se convierte en radianes por segundo multiplicando por $2\pi$ y dividiendo por $60$. Por ejemplo, $120$ revoluciones por minuto son $2$ revoluciones por segundo, es decir, $4\pi\,\mathrm{rad/s}$.

La **velocidad angular** $\omega$ (omega) es el ángulo recorrido dividido por el tiempo empleado, $\omega=\dfrac{\Delta\theta}{\Delta t}$, y se mide en $\mathrm{rad/s}$. La **aceleración angular** $\alpha$ (alfa) es la variación de la velocidad angular dividida por el tiempo, $\alpha=\dfrac{\Delta\omega}{\Delta t}$, y se mide en $\mathrm{rad/s^2}$. Ambas tienen signo y $\omega>0$ indica una rotación en sentido positivo. Si $\alpha$ es constante en un intervalo de duración $t$, con velocidad angular inicial $\omega_0$ y ángulo inicial $\theta_0$,
$$
\omega=\omega_0+\alpha t,\qquad
\theta-\theta_0=\omega_0t+\frac12\alpha t^2.
$$
Son las leyes del movimiento rectilíneo uniformemente acelerado, con $\theta$ en lugar de la posición, $\omega$ en lugar de la velocidad y $\alpha$ en lugar de la aceleración.

En la segunda fórmula, el término $\omega_0t$ es el ángulo que recorrería el cuerpo si girase siempre a $\omega_0$ y el término $\dfrac12\alpha t^2$ es el ángulo adicional debido a la aceleración. Se obtiene el mismo resultado calculando el área bajo la gráfica $\omega$-$t$. La gráfica es un segmento, por lo que la figura que queda debajo de él es un trapecio de bases $\omega_0$ y $\omega$ y altura $t$, con área $\dfrac{\omega_0+\omega}{2}\,t$. El área es orientada, es decir, las partes situadas por encima del eje de los tiempos se cuentan con signo $+$ y las situadas por debajo, con signo $-$. Cuando $\omega$ pasa por cero, la suma de las dos partes con sus signos da el ángulo neto, es decir, la posición final con respecto a la inicial. Para calcular el ángulo total recorrido, en cambio, se suman los módulos de las áreas, es decir, sus valores sin signo.

Un **cuerpo rígido** es un cuerpo que no se deforma, de modo que todos sus puntos giran el mismo ángulo en el mismo tiempo y tienen los mismos valores de $\omega$ y $\alpha$. Sin embargo, un punto situado a una distancia $R$ del eje recorre una circunferencia de radio $R$, por lo que los puntos situados a distintas distancias del eje tienen velocidades de distinto módulo. La velocidad del punto es tangente a la circunferencia (velocidad tangencial) y tiene módulo $v=|\omega|R$. La aceleración del punto tiene dos componentes.

- La componente tangencial tiene módulo $a_t=|\alpha|R$ y modifica el módulo de la velocidad.
- La componente radial está dirigida hacia el centro, tiene módulo $\omega^2R$ y modifica la dirección de la velocidad. Es la aceleración centrípeta del movimiento circular.

Incluso cuando $\omega$ es constante y, por tanto, $a_t=0$, el punto tiene aceleración radial porque la dirección de su velocidad cambia continuamente.
:::

:::esempio{titolo="Aceleraciones en un punto del disco"}
Al mirar el disco desde un extremo del eje, se elige como positivo el sentido antihorario. Se considera el punto del borde derecho, a $R=0{,}35\,\mathrm m$ del centro, en el instante en que $\omega=-6\,\mathrm{rad/s}$. El signo menos indica una rotación horaria, por lo que el punto del borde derecho desciende con velocidad de módulo
$$
v=|\omega|R=6\cdot0{,}35=2{,}1\,\mathrm{m/s}.
$$
En ese mismo instante $\alpha=+4\,\mathrm{rad/s^2}$. La aceleración tangencial vale $a_t=4\cdot0{,}35=1{,}4\,\mathrm{m/s^2}$ y, como $\alpha$ tiene sentido antihorario, en el borde derecho está dirigida hacia arriba. En ese instante, el módulo de la velocidad disminuye porque la componente tangencial es opuesta a la velocidad. La aceleración radial vale $\omega^2R=36\cdot0{,}35=12{,}6\,\mathrm{m/s^2}$ y se dirige hacia el centro $O$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.283185" linee="0,0 2,0" vettori="2,0,2,-1.45,v;2,0,2,1.05,a_t;2,0,.48,0,a_r" punti="0,0,pieno,O;2,0,pieno" xmin=-2.35 xmax=2.85 ymin=-2.35 ymax=2.35 titolo="En el borde derecho, la velocidad y la aceleración tangencial son opuestas. Las flechas muestran las direcciones."}
:::

:::esempio{titolo="Parada e inversión del sentido de giro"}
Un disco tiene $\omega_0=4\,\mathrm{rad/s}$ y $\alpha=-2\,\mathrm{rad/s^2}$. Al cabo de $3\,\mathrm s$, la velocidad angular es
$$
\omega=4+(-2)\cdot3=-2\,\mathrm{rad/s}.
$$
El disco se detiene cuando $4-2t=0$, es decir, en $t=2\,\mathrm s$, y luego gira en sentido opuesto. La gráfica corta el eje de los tiempos en $2\,\mathrm s$ y forma dos triángulos.

- De $0$ a $2\,\mathrm s$ el triángulo está por encima del eje y su área vale $\dfrac12\cdot2\cdot4=4\,\mathrm{rad}$.
- De $2$ a $3\,\mathrm s$ el triángulo está por debajo del eje y su área vale $-\dfrac12\cdot1\cdot2=-1\,\mathrm{rad}$.

El ángulo neto es $4-1=3\,\mathrm{rad}$, mientras que el módulo del ángulo recorrido vale $4+1=5\,\mathrm{rad}$.

::grafico{linee="0,4 3,-2" area="4-2*x;0;0;2|4-2*x;0;2;3" punti="2,0,pieno" xmin=0 xmax=3.6 ymin=-3 ymax=5 nomi="t (s),ω (rad/s)" titolo="Las áreas por encima y por debajo del eje tienen signos opuestos"}
:::

:::esempio{titolo="De los datos de un sensor a la aceleración"}
Un sensor registra los ángulos $0{,}20$, $0{,}68$ y $1{,}28\,\mathrm{rad}$ en los instantes $0$, $0{,}20$ y $0{,}40\,\mathrm s$. En los dos intervalos, el ángulo aumenta en $0{,}68-0{,}20=0{,}48\,\mathrm{rad}$ y en $1{,}28-0{,}68=0{,}60\,\mathrm{rad}$. Por tanto, las velocidades medias son
$$
\frac{0{,}48}{0{,}20}=2{,}40\,\mathrm{rad/s},\qquad \frac{0{,}60}{0{,}20}=3{,}00\,\mathrm{rad/s}.
$$
Con aceleración angular constante, $\omega$ aumenta de manera uniforme, por lo que cada media es la velocidad en el instante central de su intervalo, es decir, en $0{,}10\,\mathrm s$ y en $0{,}30\,\mathrm s$.

Los dos instantes centrales están separados por $0{,}20\,\mathrm s$, por lo que $\alpha=\dfrac{3{,}00-2{,}40}{0{,}20}=3{,}0\,\mathrm{rad/s^2}$. Si se retrocede $0{,}10\,\mathrm s$ a partir de la primera media, hasta el instante $0$, se obtiene $\omega_0=2{,}40-3{,}0\cdot0{,}10=2{,}10\,\mathrm{rad/s}$. Con una cuarta lectura se podría comprobar si la aceleración es realmente constante. Algunos sensores indican siempre el ángulo dentro de una vuelta, es decir, vuelven a empezar de cero después de $2\pi$. En ese caso, antes de calcular las diferencias, se suman $2\pi$ por cada vuelta completa.
:::

## Momento de inercia

:::definizione{#inerzia-rotazione titolo="Distancia de la masa al eje"}
El **momento de inercia** de un conjunto de masas puntuales con respecto a un eje es la suma de los productos de cada masa por el cuadrado de su distancia al eje,
$$
I=\sum_i m_ir_i^2=m_1r_1^2+m_2r_2^2+\ldots
$$
El símbolo $\sum$ (sigma mayúscula) indica la suma sobre todas las masas, numeradas con el índice $i$. La distancia $r_i$ se mide sobre la perpendicular trazada desde el punto hasta el eje. El momento de inercia se mide en $\mathrm{kg\cdot m^2}$. Una masa situada en el eje tiene $r_i=0$ y su contribución es nula. Como la distancia aparece al cuadrado, trasladar una masa al doble de distancia cuadruplica su contribución. Un cuerpo extenso se divide en porciones de masa cada vez más pequeñas, cada una de ellas casi puntual, y se les aplica la misma suma.

Un cuerpo **homogéneo** tiene la masa distribuida de manera uniforme. Para cuerpos de masa $m$ y radio $R$, el cálculo da los siguientes valores.

- Un aro delgado, con respecto al eje central perpendicular a su plano, tiene $I=mR^2$.
- Un disco macizo homogéneo, con respecto al mismo eje, tiene $I=\dfrac12mR^2$.
- Una esfera maciza homogénea, con respecto a un diámetro, tiene $I=\dfrac25mR^2$.

Las fórmulas describen distribuciones distintas. En el aro, toda la masa está a una distancia $R$ del eje. En el disco y en la esfera, parte de la masa está más cerca del eje. Para una máquina compuesta por varias piezas se suman los momentos de inercia de las piezas, todos referidos al mismo eje.

El **centro de masas** (CM) es el punto cuyas coordenadas son las medias de las coordenadas de las masas, ponderadas por la masa correspondiente. En un cuerpo homogéneo y simétrico coincide con el centro geométrico. Si $I_{CM}$ es el momento de inercia con respecto a un eje que pasa por el centro de masas, para un eje paralelo al anterior y situado a una distancia $d$ se cumple el **teorema de los ejes paralelos** $I=I_{CM}+md^2$.
:::

:::osservazione{titolo="Elección del eje y distribución de la masa"}
El cociente $b=\dfrac{I_{CM}}{mR^2}$ es adimensional, es decir, es un número puro, porque tanto el numerador como el denominador se miden en $\mathrm{kg\cdot m^2}$. Para los cuerpos de la tabla, $R$ es el radio exterior y $I_{CM}$ se refiere al eje indicado. El coeficiente $b$ indica a qué fracción de $mR^2$ equivale el momento de inercia, por lo que permite comparar cuerpos de igual masa y radio en función de la distribución de la masa. Un valor mayor de $b$ corresponde a una masa más alejada del eje.

| Cuerpo | Eje | $b$ |
| --- | --- | ---: |
| Aro delgado | Central, perpendicular al plano | $1$ |
| Disco macizo homogéneo | Central, perpendicular al plano | $\dfrac{1}{2}$ |
| Esfera maciza homogénea | Diámetro | $\dfrac{2}{5}$ |

Para deducir el teorema de los ejes paralelos, se sitúa el origen de los ejes $x$ e $y$ en el centro de masas. La masa $m_i$ tiene coordenadas $(x_i,y_i)$ y el cuadrado de su distancia al eje central es $x_i^2+y_i^2$. Se traslada el eje una distancia $d$ en la dirección $x$ y el cuadrado de la distancia pasa a ser
$$
(x_i-d)^2+y_i^2=x_i^2+y_i^2-2dx_i+d^2.
$$
Al multiplicar por $m_i$ y sumar para todas las masas se obtienen tres términos.

- El término $\sum_i m_i\left(x_i^2+y_i^2\right)$ es $I_{CM}$.
- La suma de los términos mixtos es $-2d\sum_i m_ix_i=0$, porque el origen es el centro de masas y, por tanto, la media ponderada de las $x_i$ es cero.
- El término restante es $d^2\sum_i m_i=md^2$.

Este paso requiere que los ejes sean paralelos.

::grafico{f="x^2/100" punti="20,4,pieno;40,16,pieno" etichette="21.2,3.4,4;40.8,15.1,16" xmin=0 xmax=50 ymin=0 ymax=25 nomi="r (cm),I (10⁻² kg·m²)" titolo="Para una masa puntual de 1 kg, al pasar de 0,20 a 0,40 m la contribución se cuadruplica"}
:::

:::esempio{titolo="Un disco con respecto a dos ejes"}
Un disco homogéneo de $4\,\mathrm{kg}$ y radio $0{,}50\,\mathrm m$, con respecto al eje que pasa por el centro $C$, tiene un momento de inercia
$$
I_{CM}=\frac12\cdot4\cdot0{,}50^2=0{,}50\,\mathrm{kg\cdot m^2}.
$$
Al desplazar el eje paralelamente hasta el punto $B$ del borde, la distancia entre los dos ejes es $d=R=0{,}50\,\mathrm m$, por lo que se suma $4\cdot0{,}50^2\,\mathrm{kg\cdot m^2}=1\,\mathrm{kg\cdot m^2}$. El total vale $1{,}50\,\mathrm{kg\cdot m^2}$. El término añadido es positivo porque, con respecto al nuevo eje, el cuadrado de las distancias de las masas aumenta en promedio.

::grafico{uguale=1 assi=0 curve=".5*cos(t),.5*sin(t),0,6.283185" linee="0,0.5,0" punti="0,0,pieno,C;.5,0,pieno,B" xmin=-.7 xmax=.8 ymin=-.7 ymax=.7 titolo="Los ejes son perpendiculares al dibujo y pasan por C y B"}
:::

## Ecuación de la rotación

:::teorema{#dinamica-rotazione titolo="Momento resultante y aceleración angular"}
El **momento** $M$ de una fuerza con respecto a un eje es el producto de la fuerza por la distancia entre el eje y la recta sobre la que actúa la fuerza, con un signo que indica el sentido de rotación que produce. Para una fuerza $F$ aplicada a una distancia $r$ del eje, en el plano perpendicular al eje, el módulo del momento se calcula de tres maneras equivalentes.

- $M=rF\sin\phi$, donde $\phi$ (fi) es el ángulo entre el radio, es decir, el segmento que va desde el eje hasta el punto de aplicación, y la fuerza.
- $M=rF_t$, donde $F_t=F\sin\phi$ es la componente tangencial de la fuerza, perpendicular al radio.
- $M=F d_\perp$, donde el **brazo** $d_\perp=r\sin\phi$ es la distancia perpendicular desde el eje hasta la recta de acción, es decir, la recta que contiene la fuerza.

El momento se mide en $\mathrm{N\cdot m}$. Se asigna después el signo $+$ si la fuerza tiende a hacer girar el cuerpo en sentido positivo y el signo $-$ en caso contrario. Una fuerza cuya recta de acción pasa por el eje, por ejemplo una fuerza radial, tiene brazo nulo y, por tanto, momento nulo, aunque se aplique lejos del eje.

Para un cuerpo rígido que gira alrededor de un eje fijo y tiene $I$ constante, la suma algebraica de los momentos de las fuerzas con respecto al eje, es decir, la suma con sus signos, es
$$
\sum_jM_j=I\alpha.
$$
Es la expresión análoga a la segunda ley de la dinámica $F=ma$, con el momento en lugar de la fuerza y el momento de inercia en lugar de la masa.

Dos momentos opuestos se restan. Un momento resultante nulo implica $\alpha=0$, por lo que la velocidad angular permanece constante y un cuerpo que ya está girando sigue girando. En una polea con inercia, los dos hilos tiran con tensiones $T_1$ y $T_2$ tangentes al borde, de modo que ambas tienen brazo $R$. Si se elige como positivo el sentido de $T_1$, el momento de las tensiones es $(T_1-T_2)R$. Si la aceleración no es nula, $(T_1-T_2)R=I\alpha$ es distinto de cero, por lo que las dos tensiones son distintas y su diferencia proporciona el momento necesario. Si, en cambio, la inercia de la polea es despreciable, también lo es $I\alpha$ y las dos tensiones son casi iguales.
:::

:::esempio{titolo="Momento con signo y brazo perpendicular"}
Se toma el eje $x$ hacia la derecha, el eje $y$ hacia arriba y el eje $z$ hacia el observador, de modo que el momento antihorario es positivo. Para una fuerza de componentes $(F_x,F_y)$ aplicada en el punto $(x,y)$, la componente a lo largo de $z$ del producto vectorial $\vec r\times\vec F$ es
$$
M_z=xF_y-yF_x.
$$
La fuerza $\vec F=(3,-4)\,\mathrm N$, es decir, $3\,\mathrm N$ hacia la derecha y $4\,\mathrm N$ hacia abajo, se aplica en $A=(0{,}40,0)\,\mathrm m$. La componente horizontal tiene su recta de acción a lo largo del eje $x$, que pasa por $O$, por lo que su momento es nulo, mientras que la vertical da
$$
M_z=0{,}40\cdot(-4)-0\cdot3=-1{,}6\,\mathrm{N\cdot m}.
$$
El signo menos indica un momento horario. El módulo de la fuerza es $\sqrt{3^2+4^2}=5\,\mathrm N$ y la recta de acción dista $d_\perp=r\sin\phi=0{,}40\cdot\dfrac45=0{,}32\,\mathrm m$ de $O$, con $\sin\phi=\dfrac45$ porque la componente perpendicular al radio vale $4\,\mathrm N$ de un total de $5\,\mathrm N$, por lo que el producto $F d_\perp$ da el módulo $5\cdot0{,}32=1{,}6\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 linee="0,0.4,0" segmenti=".12,.373333,.64,-.32;0,0,.256,.192" vettori=".4,0,.58,-.24,F" punti="0,0,pieno,O;.4,0,pieno,A;.256,.192,pieno" etichette=".092,.14,d_⊥" xmin=-.07 xmax=.73 ymin=-.36 ymax=.45 titolo="El brazo indicado es perpendicular a la recta de acción. El momento de la fuerza es horario."}
:::

:::esempio{titolo="Momentos de signo opuesto"}
Sobre una rueda con $I=2\,\mathrm{kg\cdot m^2}$ actúan dos momentos, $+6\,\mathrm{N\cdot m}$ y $-2\,\mathrm{N\cdot m}$. La suma y la aceleración valen
$$
\sum M=6-2=+4\,\mathrm{N\cdot m},\qquad \alpha=\frac{4}{2}=+2\,\mathrm{rad/s^2}.
$$
Si la rueda gira inicialmente en sentido negativo, $\alpha$ tiene signo opuesto a $\omega$, por lo que esta aceleración frena la rueda hasta que se detiene. Tras la parada, la velocidad angular aumenta en sentido positivo mientras sigan actuando los mismos momentos.
:::

:::osservazione{titolo="Las dos tensiones de una polea"}
Sobre una polea de radio $0{,}20\,\mathrm m$ actúa una tracción de $30\,\mathrm N$ hacia abajo en el lado izquierdo y de $10\,\mathrm N$ hacia abajo en el lado derecho. Las tensiones son tangentes al borde, por lo que su brazo es el radio. Tomando como positivo el sentido antihorario, el hilo de la izquierda hace girar la polea en sentido antihorario y el de la derecha en sentido horario, por lo que, con respecto al pivote $O$, las tensiones producen los momentos
$$
+30\cdot0{,}20=+6\,\mathrm{N\cdot m},\qquad -10\cdot0{,}20=-2\,\mathrm{N\cdot m}.
$$
El pivote ejerce una reacción cuya recta de acción pasa por el eje, por lo que su momento es nulo. Si el rozamiento del pivote también es despreciable, el momento resultante es $+4\,\mathrm{N\cdot m}$, como en el ejemplo de la rueda.

::grafico{assi=0 uguale=1 curve=".2*cos(t),.2*sin(t),0,6.283185" linee="-.2,0.2,0" vettori="-.2,0,-.2,-.3,T_1;.2,0,.2,-.1,T_2" punti="0,0,pieno,O" xmin=-.36 xmax=.43 ymin=-.37 ymax=.27 titolo="T1 y T2 están dirigidas hacia abajo y producen momentos opuestos con respecto a O"}
:::

## Energía y trabajo en la rotación

:::teorema{#energia-rotazione titolo="Energía cinética de rotación"}
En la rotación alrededor de un eje fijo, la masa $m_i$ situada a una distancia $r_i$ del eje tiene una velocidad de módulo $|\omega|r_i$ y, por tanto, una energía cinética $\dfrac12m_i\omega^2r_i^2$. Al sumar para todas las masas y sacar el factor común $\dfrac12\omega^2$, se obtiene la **energía cinética de rotación**
$$
K_{\mathrm{rot}}=\frac12\omega^2\sum_i m_ir_i^2=\frac12I\omega^2.
$$
Para un mismo valor de $I$, duplicar la velocidad angular cuadruplica la energía. Como $\omega$ aparece al cuadrado, cambiar el sentido de rotación deja invariable la energía.

Mientras el cuerpo gira un ángulo $\Delta\theta$, un momento constante con respecto al eje realiza un trabajo $W=M\Delta\theta$, con el ángulo expresado en radianes y con signo. Es el análogo del trabajo $Fs$ de una fuerza constante. El trabajo es positivo si el momento y la rotación tienen el mismo sentido y negativo si tienen sentidos opuestos, como ocurre con un freno. Para un momento variable, en cambio, hay que calcular el área orientada en la gráfica del momento frente al ángulo. El trabajo de todos los momentos que actúan es igual a la variación de la energía cinética de rotación. La potencia mecánica instantánea, es decir, el trabajo realizado por unidad de tiempo, vale $P=M\omega$ y se mide en vatios ($1\,\mathrm W=1\,\mathrm{J/s}$). Con potencia constante, el trabajo en un tiempo $t$ es $Pt$. El momento se mide en newton metro, unidad equivalente al julio ($1\,\mathrm J=1\,\mathrm{N\cdot m}$), pero es el producto del momento por el ángulo recorrido el que representa el trabajo en julios.

El movimiento plano de un cuerpo rígido, como una rueda que avanza girando, se descompone en dos partes. Una es la traslación del centro de masas, con velocidad $v_{CM}$, y la otra es la rotación alrededor del centro de masas, con velocidad angular $\omega$. La energía total es
$$
K=\frac12mv_{CM}^2+\frac12I_{CM}\omega^2.
$$
En el cálculo aparecen también términos mixtos, que contienen el producto de las dos velocidades. Estos términos se anulan entre sí porque, con respecto al centro de masas, la suma ponderada de las posiciones de los puntos es cero.
:::

:::esempio{titolo="Trabajo para variar el módulo de la velocidad angular"}
Un volante de inercia con $I=0{,}50\,\mathrm{kg\cdot m^2}$ pasa de $4$ a $8\,\mathrm{rad/s}$. La energía pasa de
$$
K_i=\frac12\cdot0{,}50\cdot4^2=4\,\mathrm J\qquad\text{a}\qquad K_f=\frac12\cdot0{,}50\cdot8^2=16\,\mathrm J,
$$
por lo que el trabajo resultante es $16-4=12\,\mathrm J$. Si el momento a lo largo del eje es constante e igual a $3\,\mathrm{N\cdot m}$, se necesita un desplazamiento angular $\Delta\theta=\dfrac{12}{3}=4\,\mathrm{rad}$.
:::

:::esempio{titolo="Trabajo a partir de una gráfica del momento frente al ángulo"}
Un motor imprime un momento resultante de $4\,\mathrm{N\cdot m}$ mientras un árbol recorre los primeros $3\,\mathrm{rad}$ en sentido positivo. En los siguientes $2\,\mathrm{rad}$, el momento pasa a ser $-2\,\mathrm{N\cdot m}$. El trabajo es la suma de las áreas de los dos rectángulos,
$$
W=4\cdot3+(-2)\cdot2=12-4=8\,\mathrm J.
$$
Con una energía cinética inicial de $10\,\mathrm J$, la energía sube a $10+12=22\,\mathrm J$ y luego baja a $22-4=18\,\mathrm J$. Durante el segundo tramo, la potencia $P=M\omega$ del momento es negativa, porque el momento es negativo y la velocidad positiva. La velocidad sigue siendo positiva porque la energía solo baja hasta $18\,\mathrm J$ y no se anula.

::grafico{linee="0,4 3,4;3,-2 5,-2" segmenti="3,4,3,-2" area="4;0;0;3|-2;0;3;5" xmin=0 xmax=5.65 ymin=-3 ymax=5 nomi="θ (rad),M (N·m)" titolo="El primer rectángulo representa 12 J y el segundo −4 J"}
:::

:::esempio{titolo="Dos maneras de calcular la misma energía"}
El disco de masa $4\,\mathrm{kg}$ y radio $0{,}50\,\mathrm m$ gira alrededor de un pivote fijo en el borde con $\omega=4\,\mathrm{rad/s}$. Si se describe todo el movimiento como una rotación alrededor del pivote, el momento de inercia con respecto al borde vale $1{,}50\,\mathrm{kg\cdot m^2}$, por lo que
$$
K=\frac12\cdot1{,}50\cdot4^2=12\,\mathrm J.
$$
Si se separan la traslación y la rotación, el centro recorre una circunferencia de radio $0{,}50\,\mathrm m$ alrededor del pivote con una velocidad de módulo $4\cdot0{,}50=2\,\mathrm{m/s}$. Su traslación contribuye con $\dfrac12\cdot4\cdot2^2=8\,\mathrm J$ y la rotación con respecto al centro con $\dfrac12\cdot0{,}50\cdot4^2=4\,\mathrm J$, lo que da un total de $12\,\mathrm J$. En el teorema de los ejes paralelos, el término $mR^2=1\,\mathrm{kg\cdot m^2}$, multiplicado por $\dfrac12\omega^2=8\,\mathrm{rad^2/s^2}$, da precisamente los $8\,\mathrm J$ de la traslación. Sumarlos a la energía ya calculada con respecto al pivote supondría contarlos dos veces.
:::

## Momento angular

:::teorema{#momento-angolare titolo="Balance con respecto a un eje"}
El **momento angular** de una partícula con respecto a un punto $O$ es $\vec L=\vec r\times\vec p$, el producto vectorial del vector de posición $\vec r$, que va de $O$ a la partícula, por la cantidad de movimiento $\vec p=m\vec v$. Su módulo es $L=rp\sin\phi$, donde $\phi$ es el ángulo entre $\vec r$ y $\vec p$. Vale $rp$ si la cantidad de movimiento es perpendicular al radio y cero si está dirigida a lo largo de la recta que pasa por $O$. Se mide en $\mathrm{kg\cdot m^2/s}$. Para una rotación alrededor de un eje fijo se usa la componente a lo largo de ese eje, $L=I\omega$, que tiene el signo de $\omega$.

Un momento externo es el momento de una fuerza ejercida por un cuerpo que no forma parte del sistema. El **balance del momento angular** establece que la variación de $L$ es igual al impulso del momento externo con respecto al mismo eje. El impulso de un momento constante $M$ que actúa durante un tiempo $\Delta t$ es $M\Delta t$, por lo que $\Delta L=M\Delta t$. Para un momento variable, el impulso es el área orientada de la gráfica $M$-$t$. Con un momento externo resultante nulo, $L$ no cambia, por lo que
$$
I_i\omega_i=I_f\omega_f.
$$
En esta relación, $I$ puede cambiar porque varían las posiciones de las masas con respecto al eje, aunque la masa total siga siendo la misma. Durante el desplazamiento se puede usar $L=I\omega$ si todas las masas tienen la misma velocidad angular. En ese caso, la variación de $L$ depende tanto del cambio de $\omega$ como del cambio de $I$. Cuando el momento de inercia es constante, $\Delta L=I\Delta\omega$. Al dividir por $\Delta t$, el balance se convierte en $\sum M=I\alpha$ y se recupera la ecuación de la rotación.

Un patinador que gira sobre sí mismo y acerca los brazos al eje reduce $I$. El momento externo a lo largo del eje es despreciable, por lo que $L$ sigue siendo el mismo y el módulo de $\omega$ aumenta. Al sustituir $\omega=\dfrac LI$ en $K_{\mathrm{rot}}=\dfrac12I\omega^2$ se obtiene
$$
K_{\mathrm{rot}}=\frac{L^2}{2I}.
$$
Por tanto, con un momento angular fijo, la energía aumenta cuando $I$ disminuye. La energía adicional procede del trabajo de los músculos del patinador, que tiran de los brazos hacia el eje. Estas fuerzas son internas al sistema, por lo que su trabajo aumenta la energía cinética sin aportar un momento externo.
:::

:::esempio{titolo="Comprobación de las dos magnitudes por separado"}
Para $I_i=3\,\mathrm{kg\cdot m^2}$, $\omega_i=2\,\mathrm{rad/s}$ y $I_f=1{,}5\,\mathrm{kg\cdot m^2}$, el momento angular vale $L=3\cdot2=6\,\mathrm{kg\cdot m^2/s}$. Como $L$ se conserva, resulta que
$$
\omega_f=\frac{6}{1{,}5}=4\,\mathrm{rad/s}.
$$
La energía pasa de $\dfrac12\cdot3\cdot2^2=6\,\mathrm J$ a $\dfrac12\cdot1{,}5\cdot4^2=12\,\mathrm J$. El momento angular permanece constante mientras la energía aumenta en $6\,\mathrm J$. En la gráfica, la curva $\omega=\dfrac6I$ contiene todos los estados con $L=6\,\mathrm{kg\cdot m^2/s}$ y el sistema pasa de $A$ a $B$.

::grafico{f="6/x" punti="3,2,pieno,A;1.5,4,pieno,B" xmin=1 xmax=4 ymin=0 ymax=7 nomi="I (kg·m²),ω (rad/s)" titolo="Al reducir I se asciende por la curva de momento angular constante"}
:::

:::esempio{titolo="Variación del momento angular en dos intervalos"}
El área orientada de la gráfica $M$–$t$ es el impulso angular. Un rotor tiene $L_i=-2\,\mathrm{kg\cdot m^2/s}$. Un momento de $+3\,\mathrm{N\cdot m}$ durante $2\,\mathrm s$ y luego otro de $-1\,\mathrm{N\cdot m}$ durante los siguientes $3\,\mathrm s$ modifican $L$ de la siguiente manera.
$$
\begin{aligned}
L_1&=-2+3\cdot2=+4\,\mathrm{kg\cdot m^2/s},\\[6pt]
L_f&=4+(-1)\cdot3=+1\,\mathrm{kg\cdot m^2/s}.
\end{aligned}
$$
En todo el intervalo, el impulso es $6-3=+3\,\mathrm{N\cdot m\cdot s}$, cuya unidad equivale a $\mathrm{kg\cdot m^2/s}$ porque $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$. Si dos impulsos se compensan, el valor final coincide con el inicial aunque haya variaciones intermedias.

::grafico{linee="0,3 2,3;2,-1 5,-1" segmenti="2,3,2,-1" area="3;0;0;2|-1;0;2;5" xmin=0 xmax=5.65 ymin=-2 ymax=4 nomi="t (s),M (N·m)" titolo="Las dos áreas dan impulsos de +6 y −3 N·m·s"}
:::

:::esempio{titolo="Dos volantes de inercia acoplados mediante un embrague"}
Dos volantes de inercia coaxiales, es decir, montados sobre el mismo eje, tienen un momento de inercia $0{,}80\,\mathrm{kg\cdot m^2}$ cada uno. El primero gira a $10\,\mathrm{rad/s}$ y el segundo está en reposo. Un embrague interno, un dispositivo que los une por rozamiento, acopla los dos volantes y el impulso de los momentos externos a lo largo del eje es despreciable. El momento angular inicial es $0{,}80\cdot10=8\,\mathrm{kg\cdot m^2/s}$. Cuando los volantes giran juntos, se divide este valor por el momento de inercia total y se obtiene
$$
\omega_f=\frac{8}{0{,}80+0{,}80}=5\,\mathrm{rad/s}.
$$
La energía cinética inicial es $\dfrac12\cdot0{,}80\cdot10^2=40\,\mathrm J$ y la final $\dfrac12\cdot1{,}60\cdot5^2=20\,\mathrm J$. Durante el deslizamiento, el embrague ejerce momentos opuestos sobre los dos volantes, pero estos tienen velocidades diferentes. El momento sobre el volante rápido se opone a su rotación y su trabajo negativo supera en módulo al trabajo positivo sobre el volante lento, por lo que el trabajo total del embrague es negativo. La energía cinética perdida se transforma en energía interna del embrague y de los volantes, mientras que el momento angular total permanece constante.
:::

## Rodadura sin deslizamiento

:::teorema{#rotolamento titolo="Relación entre la traslación y la rotación"}
Una rueda de radio $R$ rueda sin deslizar sobre un plano en reposo cuando su punto de contacto tiene velocidad instantánea nula con respecto al plano. La velocidad de cada punto de la rueda es la suma de la velocidad del centro, igual para todos los puntos, y la velocidad debida a la rotación alrededor del centro, tangente al borde y de módulo $|\omega|R$. En el punto de contacto, las dos contribuciones son opuestas y, como su suma es nula, tienen el mismo módulo. Para los módulos se obtiene
$$
v_{CM}=|\omega|R.
$$
En el punto superior, las dos contribuciones tienen el mismo sentido y el módulo vale $v_{CM}+|\omega|R=2v_{CM}$. Mientras la rueda gira un ángulo $\Delta\theta$, el centro avanza $R|\Delta\theta|$, por lo que en una vuelta avanza una longitud igual a la de la circunferencia, $2\pi R$. La condición se refiere a la velocidad del punto de contacto, que cambia de un instante a otro. Cada punto material del borde se aleja después del suelo. Si la superficie se mueve, como una cinta transportadora, la rodadura sin deslizamiento exige que el punto de contacto tenga la misma velocidad que la superficie.

El **rozamiento estático** es la fuerza de rozamiento entre dos superficies que no se deslizan una sobre otra. Cuando la rodadura es pura y sin disipación de energía (ninguna energía se transforma en calor) sobre un plano fijo, el rozamiento estático puede producir un momento con respecto al centro sin realizar trabajo, porque actúa en el punto de contacto, que está en reposo. Si el cuerpo parte del reposo y desciende un desnivel $h$, la energía potencial $mgh$ se convierte en energía cinética de traslación y de rotación. Con $\omega=\dfrac{v_{CM}}{R}$,
$$
mgh=\frac12 m v_{CM}^2+\frac12 I_{CM}\frac{v_{CM}^2}{R^2}.
$$
Si se toma $b=\dfrac{I_{CM}}{mR^2}$, es decir, $I_{CM}=bmR^2$, el segundo término se convierte en $\dfrac12bmv_{CM}^2$. Al dividir por $m$ se tiene $gh=\dfrac12(1+b)v_{CM}^2$, por lo que
$$
v_{CM}=\sqrt{\frac{2gh}{1+b}}.
$$
Para el disco macizo homogéneo $b=\dfrac12$ y para el aro $b=1$. El disco llega con mayor velocidad porque, a igualdad de masa, radio y velocidad, almacenaría menos energía en la rotación y le quedaría más para la traslación. El criterio es válido cuando el rozamiento estático es suficiente para mantener el contacto sin deslizamiento durante todo el recorrido.
:::

:::esempio{titolo="Velocidad de los puntos de una rueda"}
Con $R=0{,}40\,\mathrm m$ y $|\omega|=5\,\mathrm{rad/s}$, el centro avanza a $v_{CM}=5\cdot0{,}40=2\,\mathrm{m/s}$. En el punto superior, la rotación añade otros $2\,\mathrm{m/s}$ en el mismo sentido, lo que da un total de $4\,\mathrm{m/s}$. El punto inferior $C$ tiene, en cambio, una contribución de la rotación de $2\,\mathrm{m/s}$ hacia atrás y queda instantáneamente en reposo, porque $2-2=0$.

::grafico{uguale=1 assi=0 curve="0.4*cos(t),0.4+0.4*sin(t),0,6.283185" linee="-.6,0 1.05,0" vettori="0,.4,.3,.4,v_CM;0,.8,.6,.8,v" punti="0,0,pieno,C" xmin=-.65 xmax=1.1 ymin=-.2 ymax=1.05 titolo="El vector velocidad en el punto superior mide el doble que el del centro"}
:::

:::esempio{titolo="Cuánto rozamiento se necesita en una rampa"}
Un cuerpo desciende por un plano fijo de inclinación $\beta$ (beta) con el centro de masas en el eje geométrico. El peso y la **normal**, es decir, la fuerza que ejerce el plano perpendicularmente a su superficie, tienen rectas de acción que pasan por el centro, por lo que la única fuerza con momento con respecto al centro es el rozamiento estático $F_s$, dirigido cuesta arriba y aplicado a una distancia $R$. Cuando se cumple la condición de rodadura, $v_{CM}=\omega R$ se cumple en todo instante, por lo que la aceleración del centro es $a=\alpha R$ y
$$
F_sR=I_{CM}\frac aR.
$$
Con $I_{CM}=bmR^2$, esta ecuación da $F_s=bma$. A lo largo del plano se cumple $ma=mg\sin\beta-F_s$. Al sustituir $F_s=bma$ se tiene $(1+b)ma=mg\sin\beta$ y se obtiene
$$
a=\frac{g\sin\beta}{1+b},\qquad
F_s=\frac{bmg\sin\beta}{1+b}.
$$
La normal vale $mg\cos\beta$. El rozamiento estático no supera $\mu_s mg\cos\beta$, donde $\mu_s$ es el coeficiente de rozamiento estático entre las dos superficies. El rozamiento disponible es, por tanto, suficiente si $F_s\leq\mu_s mg\cos\beta$. Al dividir por $mg\cos\beta$ y usar $\tan\beta=\dfrac{\sin\beta}{\cos\beta}$, la condición se convierte en $\mu_s\geq\dfrac{b}{1+b}\tan\beta$. Para $\beta=30^\circ$, con $\tan30^\circ\simeq0{,}577$, el límite es aproximadamente $\dfrac13\cdot0{,}577\simeq0{,}192$ para el disco y $\dfrac12\cdot0{,}577\simeq0{,}289$ para el aro. Si $\mu_s=0{,}22$, el disco puede mantener la rodadura pura porque $0{,}22>0{,}192$, y el aro empieza a deslizar porque $0{,}22<0{,}289$. Por tanto, en esta rampa, el balance sin disipación se aplica al disco. La figura muestra el rozamiento necesario como porcentaje del peso, $\dfrac{100F_s}{mg}=\dfrac{50b}{1+b}$ a $30^\circ$, que aumenta con $b$.

::grafico{f="50*x/(1+x)" punti=".5,16.66667,pieno,D;1,25,pieno,A" xmin=0 xmax=1.2 ymin=0 ymax=31 nomi="b,100 F_s/(mg)" titolo="A 30°, el rozamiento necesario como porcentaje del peso aumenta con b. D representa el disco y A, el aro."}
:::
