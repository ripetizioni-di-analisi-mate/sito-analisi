---
titolo: "Trigonometría y triángulos rectángulos"
sommario: "Uso de triángulos rectángulos, ángulos, funciones trigonométricas y proyecciones para calcular distancias, direcciones y componentes."
---

## Los lados de un triángulo rectángulo

:::definizione{titolo="Catetos e hipotenusa"}
Un **triángulo rectángulo** tiene un ángulo recto. Los dos lados que forman este ángulo son sus catetos. El lado opuesto es la hipotenusa. Una vez elegido uno de los ángulos agudos, el cateto situado enfrente se llama cateto *opuesto* y el otro, cateto *adyacente*. Cambiar el ángulo de referencia deja la hipotenusa sin cambios, pero cambia los roles de los catetos.

Esta distinción surge en problemas que involucran dos distancias perpendiculares. Por ejemplo, supongamos que alcanzamos un punto moviendo cuatro centímetros horizontalmente y luego tres verticalmente. Los dos segmentos son los catetos. La distancia directa desde el punto de partida hasta el punto final es la hipotenusa.
:::

::::teorema{#pitagora titolo="teorema de Pitágoras"}
En un triángulo rectángulo con catetos de longitudes $a$ y $b$ e hipotenusa de longitud $c$,
$$
c^2=a^2+b^2.
$$
Dado que las longitudes son positivas, la identidad da $c=\sqrt{a^2+b^2}$. Si se conocen la hipotenusa y el cateto $a$, el otro cateto tiene una longitud $b=\sqrt{c^2-a^2}$.

:::dimostrazione
Coloca una copia del triángulo en cada esquina de un cuadrado del lado $a+b$. A lo largo de cada lado del cuadrado exterior, los dos triángulos adyacentes ocupan un segmento de longitud $a$ y uno de longitud $b$. Sus cuatro hipotenusas forman los lados de la figura interna. Cada ángulo interior es un ángulo recto porque forma un ángulo recto junto con los dos ángulos agudos del triángulo. La figura interior es por tanto un cuadrado del lado $c$.

El área del cuadrado exterior es $(a+b)^2$. Restar cuatro veces el área de un triángulo da
$$
c^2=(a+b)^2-4\cdot\frac{ab}{2}=a^2+b^2.
$$
:::
::::

:::esempio{titolo="Distancia directa y trayecto con un giro en ángulo recto"}
Un punto se mueve $4\,\mathrm{cm}$ hacia la derecha de $A$ a $B$, luego $3\,\mathrm{cm}$ hacia arriba de $B$ a $C$. El ángulo en $B$ es un ángulo recto. La distancia de $A$ a $C$ es
$$
c=\sqrt{4^2+3^2}\,\mathrm{cm}
=\sqrt{25}\,\mathrm{cm}
=5\,\mathrm{cm}.
$$
La longitud del recorrido a lo largo de los catetos es $7\,\mathrm{cm}$. En un problema de desplazamiento, la hipotenusa da la distancia entre las posiciones inicial y final, mientras que la longitud del camino depende de los segmentos realmente recorridos.

::grafico{assi=0 uguale=1 xmin=-0.55 xmax=4.95 ymin=-0.52 ymax=3.55 linee="0,0 4,0 4,3 0,0;3.72,0 3.72,0.28 4,0.28" etichette="-0.15,-0.19,A;4.08,-0.19,B;4.08,3.05,C;1.79,-0.23,4 cm;4.18,1.38,3 cm;1.54,1.67,5 cm" titolo="Los catetos representan los desplazamientos horizontal y vertical. La hipotenusa representa la distancia en línea recta."}
:::

:::osservazione{titolo="Comprobar si un triángulo tiene un ángulo recto"}
La relación pitagórica también se puede usar para identificar un triángulo rectángulo. Supongamos que un triángulo tiene longitudes laterales $a,b,c$, con $c$ la más larga, y esa $c^2=a^2+b^2$. Construir un triángulo rectángulo con catetos de longitudes $a$ y $b$. Según el teorema de Pitágoras, su hipotenusa tiene una longitud de $c$. Los tres pares de lados correspondientes son por tanto iguales, y, por tanto, los dos triángulos son congruentes. Así, el ángulo opuesto $c$ en el triángulo original es también un ángulo recto.

Por ejemplo, las longitudes laterales de $8\,\mathrm{cm}$, $15\,\mathrm{cm}$ y $17\,\mathrm{cm}$ dan $8^2+15^2=64+225=289=17^2$. Por tanto, podemos tomar el lado $17\,\mathrm{cm}$ como la hipotenusa y aplicar las relaciones trigonométricas a los ángulos agudos.
:::

## Grados, radianes y longitud de arco

:::definizione{#radianti titolo="Medida en radianes"}
Un giro completo mide $360^\circ$. En un círculo de radio $r>0$, un ángulo central subtiende un arco. Si el arco tiene longitud $s$, la medida positiva del radio del ángulo es la relación $\theta=\dfrac{s}{r}$. Un **radian** es, por tanto, el ángulo que subtiende un arco de igual longitud al radio.

La circunferencia es $2\pi r$, y, por tanto, un giro completo mide $2\pi\,\mathrm{rad}$. Por tanto, un ángulo recto mide $180^\circ=\pi\,\mathrm{rad}$. Las dos medidas describen el mismo ángulo. La relación de la medida del radian a la medida del grado es por tanto constante.
$$
\begin{aligned}
\theta_{\mathrm{rad}}&=\theta_{\mathrm{grados}}\frac{\pi}{180},\\[6pt]
\theta_{\mathrm{grados}}&=\theta_{\mathrm{rad}}\frac{180}{\pi}.
\end{aligned}
$$
:::

:::esempio{titolo="Un arco tan largo como el radio"}
En un círculo de radio $2\,\mathrm{cm}$, un arco tiene una longitud $2\,\mathrm{cm}$ cuando el ángulo central es $1\,\mathrm{rad}$. En un círculo con el doble del radio, el mismo ángulo subtiende un arco dos veces más largo. Esto se debe a que la relación entre la longitud del arco y el radio no cambia.

::grafico{assi=0 uguale=1 xmin=-2.35 xmax=2.8 ymin=-2.26 ymax=2.3 curve="2*cos(t),2*sin(t),0,1;2*cos(t),2*sin(t),1,6.283185307179586;0.65*cos(t),0.65*sin(t),0,1" linee="2,0 0,0 1.080604612,1.682941970" etichette="0.73,0.19,1 rad;1.14,-0.22,r = 2 cm;1.72,1.27,arco de 2 cm" legenda=0 titolo="La relación entre la longitud del arco y el radio es uno, por lo que el ángulo mide un radián."}
:::

:::esempio{titolo="De grados a longitud de arco y de longitud de arco a grados"}
Una rueda de radio $24\,\mathrm{cm}$ gira a través de $150^\circ$. Para calcular la longitud del arco trazado por un punto en el borde, primero exprese el ángulo en radianes.
$$
\begin{aligned}
\theta&=150\cdot\frac{\pi}{180}\,\mathrm{rad}
=\frac{5\pi}{6}\,\mathrm{rad},\\[6pt]
s&=24\,\mathrm{cm}\cdot\frac{5\pi}{6}
=20\pi\,\mathrm{cm}.
\end{aligned}
$$
Como comprobación, observe que $150^\circ$ es cinco doceavos de vuelta. Cinco doceavos de la circunferencia, que es $48\pi\,\mathrm{cm}$, dan $20\pi\,\mathrm{cm}$. Para el cálculo inverso, divida la longitud del arco por el radio para obtener el ángulo en radianes. Por ejemplo, un arco de longitud $7\pi\,\mathrm{m}$ en un círculo de radio $9\,\mathrm{m}$ corresponde a $\dfrac{7\pi}{9}\,\mathrm{rad}$, u $140^\circ$.
:::

:::attenzione{titolo="Unidades en la fórmula de longitud de arco"}
La fórmula $s=r\theta$ utiliza el valor numérico del ángulo en radianes. Si un ángulo mide $90^\circ$ y el radio es $4\,\mathrm{m}$, el arco es un cuarto de la circunferencia. La conversión da $\theta=\dfrac{\pi}{2}\,\mathrm{rad}$, y, por tanto, $s=2\pi\,\mathrm{m}$. Usando el número $90$ en la fórmula daría $360\,\mathrm{m}$, más que toda la circunferencia.

Para el movimiento a lo largo del borde, la distancia recorrida se calcula a partir de la magnitud del ángulo barrido. Por ejemplo, una rotación en sentido horario de $90^\circ$ tiene un ángulo con signo de $-\dfrac{\pi}{2}\,\mathrm{rad}$, pero la distancia recorrida a lo largo del borde es positiva, $2\pi\,\mathrm{m}$.
:::

## Seno, coseno y tangente en un triángulo

:::definizione{#rapporti titolo="Razones trigonométricas de un ángulo agudo"}
Sea $\theta$ un ángulo agudo en un triángulo rectángulo. Se debe denotar $a$ el cateto opuesto $\theta$, $b$ el cateto adyacente, y $c$ la hipotenusa. Las tres relaciones son
$$
\begin{aligned}
\sin\theta&=\frac{a}{c},\\[6pt]
\cos\theta&=\frac{b}{c},\\[6pt]
\tan\theta&=\frac{a}{b}.
\end{aligned}
$$
Los lados se miden en la misma unidad, y, por tanto, las relaciones son adimensionales. Los triángulos rectángulos con el mismo ángulo agudo son similares, y, por tanto, sus longitudes laterales correspondientes son proporcionales. Por tanto, las tres relaciones dependen solo del ángulo, incluso si el triángulo está agrandado. Dividiendo seno por coseno da $\dfrac{\frac{a}{c}}{\frac{b}{c}}=\dfrac{a}{b}$, la tangente.
:::

:::esempio{titolo="Triángulos semejantes y razón entre sus catetos"}
En un triángulo rectángulo, el cateto opuesto $\theta$ tiene una longitud $1\,\mathrm{m}$ y el cateto adyacente tiene una longitud $2\,\mathrm{m}$. En un segundo triángulo, los catetos correspondientes miden $2\,\mathrm{m}$ y $4\,\mathrm{m}$. Cada lado del segundo triángulo es el doble de largo. Por tanto, las tangentes son ambas $\dfrac{1}{2}$. El mismo factor de escala se cancela en las relaciones para seno y coseno.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=7.85 ymin=-0.6 ymax=2.55 curve="0.59*cos(t),0.59*sin(t),0,0.463647609;3+0.59*cos(t),0.59*sin(t),0,0.463647609" legenda=0 linee="0,0 2,0 2,1 0,0;1.8,0 1.8,0.2 2,0.2;3,0 7,0 7,2 3,0;6.77,0 6.77,0.23 7,0.23" etichette="0.72,-0.29,2 m;2.12,0.44,1 m;4.64,-0.29,4 m;7.14,0.92,2 m;0.67,0.12,θ;3.69,0.12,θ" titolo="Los lados del segundo triángulo miden el doble que los del primero. La razón entre el cateto opuesto y el adyacente no cambia."}
:::

:::esempio{titolo="Cálculo del desnivel a partir de una distancia horizontal"}
Se observa un punto en un ángulo de elevación de $30^\circ$. La distancia horizontal desde el observador hasta la recta vertical que pasa por el punto es $9\,\mathrm{m}$. La elevación $h$ es el cateto opuesto, mientras que los nueve metros miden el cateto adyacente. Así, la relación que relaciona los dos es la tangente.
$$
\begin{aligned}
\frac{h}{9\,\mathrm{m}}&=\tan 30^\circ=\frac{1}{\sqrt{3}},\\[6pt]
h&=\frac{9}{\sqrt{3}}\,\mathrm{m}=3\sqrt{3}\,\mathrm{m}.
\end{aligned}
$$
La distancia de recta de visión es la hipotenusa. Para encontrarlo de la misma información, use coseno, que relaciona el cateto horizontal con la hipotenusa. La elección de la función depende, por tanto, de qué dos partes entran en el cálculo.
:::

:::osservazione{titolo="Pendiente, ángulo y unidades"}
La pendiente de un tramo recto cuesta arriba es su subida dividida por su distancia horizontal. Si estas distancias son $3\,\mathrm{m}$ y $12\,\mathrm{m}$, la pendiente es $\dfrac{1}{4}$, o $25\%$. Para un ángulo $\theta$ medido desde la horizontal, esta relación es igual a $\tan\theta$. En consecuencia, el ángulo es $\arctan\left(\dfrac{1}{4}\right)$, o aproximadamente $14{,}0^\circ$.

El número $25$ da el aumento en metros por cien metros horizontales. El ángulo en grados describe la inclinación del tramo a la horizontal. Un grado de $100\%$ corresponde a un ángulo de $45^\circ$ porque la elevación y la distancia horizontal son entonces iguales.
:::

## Valores trigonométricos exactos de ángulos notables

:::osservazione{titolo="El triángulo de 45 grados"}
En un triángulo rectángulo con las mismas catetos, los ángulos agudos son iguales. Suman $90^\circ$, y, por tanto, ambos miden $45^\circ$. Si cada cateto tiene una longitud de $1$, la hipotenusa tiene una longitud de $\sqrt{2}$ por el teorema de Pitágoras. En consecuencia,
$$
\sin45^\circ=\cos45^\circ=\frac{1}{\sqrt{2}}
=\frac{\sqrt{2}}{2},
\qquad \tan45^\circ=1.
$$
La elección de los catetos de longitud unitaria simplifica el cálculo. En un triángulo de un tamaño diferente, las relaciones tienen los mismos valores porque los ángulos son los mismos.
:::

:::osservazione{titolo="El triángulo de 30°, 60° y 90°"}
Un triángulo equilátero del lado $4$ tiene tres ángulos de $60^\circ$. Su altitud divide la base en dos segmentos de longitud $2$ y el ángulo del vértice en dos ángulos de $30^\circ$. Esto da dos triángulos rectángulos con hipotenusa $4$. La altitud tiene una longitud de $\sqrt{4^2-2^2}=2\sqrt{3}$.

Para el ángulo $30^\circ$, el cateto opuesto es la mitad de la base y el cateto adyacente es la altitud. Así, el seno es $\dfrac{2}{4}=\dfrac{1}{2}$ y el coseno es $\dfrac{2\sqrt{3}}{4}=\dfrac{\sqrt{3}}{2}$. Para el ángulo $60^\circ$ los catetos cambian de roles, y, por tanto, se intercambian los valores de seno y coseno.

::grafico{assi=0 uguale=1 xmin=-0.55 xmax=4.6 ymin=-0.45 ymax=3.85 linee="0,0 4,0 2,3.464101615 0,0;2,0 2,3.464101615;1.78,0 1.78,0.22 2,0.22" etichette="0.48,0.28,60°;1.65,2.22,30°;0.75,-0.23,2;2.82,-0.23,2;2.23,1.50,2√3;0.55,1.65,4" titolo="La altura biseca el ángulo del vértice y divide la base en dos partes iguales."}
:::

:::esempio{titolo="Calcular una longitud en forma radical"}
Una rampa de longitud $8\,\mathrm{m}$ forma un ángulo de $30^\circ$ con la horizontal. Su proyección horizontal es $8\cos30^\circ\,\mathrm{m}=4\sqrt{3}\,\mathrm{m}$ y su elevación es $8\sin30^\circ\,\mathrm{m}=4\,\mathrm{m}$. Los valores exactos se pueden comprobar usando el teorema de Pitágoras. Los cuadrados de los dos valores numéricos son $48$ y $16$. Su suma es $64$, lo que confirma que la hipotenusa tiene ocho metros de largo.
:::

:::osservazione{titolo="Seno y coseno de ángulos complementarios"}
En un triángulo rectángulo, los dos ángulos agudos son complementarios. Por tanto, el cateto opuesto a un ángulo es adyacente a la otra. Su relación con respecto a la hipotenusa es la misma, y, por tanto, $\sin\theta=\cos(90^\circ-\theta)$ para un ángulo agudo $\theta$. Del mismo modo, $\cos\theta=\sin(90^\circ-\theta)$.

La identidad nos ayuda a calcular una proyección cuando el diagrama da el ángulo desde el otro eje. Por ejemplo, un segmento de longitud $8\,\mathrm{m}$ en $60^\circ$ respecto a la horizontal tiene una proyección vertical $8\sin60^\circ\,\mathrm{m}=4\sqrt{3}\,\mathrm{m}$. Medir el ángulo desde la vertical da en cambio el mismo valor calculando $8\cos30^\circ\,\mathrm{m}$.
:::

:::osservazione{titolo="Valores exactos y aproximados"}
Cuando un ejercicio requiere una aproximación, el valor decimal se puede calcular después de encontrar la expresión radical. En el ejemplo de rampa, $4\sqrt{3}\,\mathrm{m}$ es aproximadamente $6{,}93\,\mathrm{m}$. El resultado exacto conserva la información necesaria para comprobar la relación pitagórica. Al cuajar el valor redondeado, el cheque también se aproxima.
:::

## La circunferencia unidad y los cuadrantes

:::definizione{#quadranti titolo="Coordenadas en la circunferencia unidad"}
Consideremos el círculo centrado en el origen $O$ con radio $1$. Un ángulo dirigido $\theta$ se mide desde el eje $x$ positivo, en sentido antihorario para ángulos positivos. Su lado terminal se encuentra con el círculo en un punto $P$. Definir $\cos\theta$ y $\sin\theta$ como las coordenadas horizontal y vertical de $P$, respectivamente. Para un ángulo agudo, el triángulo formado con el eje $x$ tiene una hipotenusa de longitud unitaria, y, por tanto, esta definición está de acuerdo con la definición basada en las relaciones laterales.

Las coordenadas determinan los signos en cada cuadrante. Ambas coordenadas son positivas en el primer cuadrante. En el segundo, la coordenada horizontal es negativa y la coordenada vertical es positiva. Ambos son negativos en el tercer cuadrante. En la cuarta, la coordenada horizontal es positiva y la coordenada vertical es negativa. Cuando el punto se encuentra en un eje, una coordenada es cero. Un giro completo devuelve el punto a la misma posición, y, por tanto, seno y coseno se repiten cuando se suman o restan múltiplos enteros de $360^\circ$.
:::

:::esempio{titolo="Ángulo de referencia en el segundo cuadrante"}
El ángulo $150^\circ$ se encuentra en el segundo cuadrante. El ángulo entre su radio y el eje $x$ negativo es $180^\circ-150^\circ=30^\circ$. Las magnitudes de sus coordenadas son, por tanto, las del punto correspondiente a $30^\circ$ en el primer cuadrante. En el segundo cuadrante, la coordenada horizontal cambia de signo y la coordenada vertical permanece positiva.
$$
\cos150^\circ=-\frac{\sqrt{3}}{2},
\qquad
\sin150^\circ=\frac{1}{2}.
$$

::grafico{uguale=1 xmin=-1.45 xmax=1.45 ymin=-1.35 ymax=1.35 curve="cos(t),sin(t),0,6.283185307179586;0.35*cos(t),0.35*sin(t),0,2.617993877991494" legenda=0 punti="-0.866025403784,0.5,pieno,P" linee="0,0 -0.866025403784,0.5" segmenti="-0.866025403784,0,-0.866025403784,0.5;-0.866025403784,0.5,0,0.5" etichette="0.12,0.39,150°" titolo="El punto P a 150° tiene una coordenada horizontal negativa y una coordenada vertical positiva."}
:::

::::teorema{#angoli-supplementari titolo="Seno y coseno de ángulos suplementarios"}
Para cada ángulo $\theta$,
$$
\begin{aligned}
\sin(180^\circ-\theta)&=\sin\theta,\\[6pt]
\cos(180^\circ-\theta)&=-\cos\theta.
\end{aligned}
$$
Las dos identidades expresan las funciones de un segundo ángulo de cuadrante en términos de un ángulo agudo. Por ejemplo, el ajuste $\theta=60^\circ$ da $\sin120^\circ=\sin60^\circ=\dfrac{\sqrt{3}}{2}$ y $\cos120^\circ=-\cos60^\circ=-\dfrac{1}{2}$.

:::dimostrazione
Los puntos en el circunferencia unidad correspondientes a $\theta$ y $180^\circ-\theta$ son reflexiones mutuas a través del eje $y$. La reflexión a través del eje $y$ toma el eje $x$ positivo al eje $x$ negativo e invierte la dirección de rotación. El radio en el ángulo $\theta$, medido en sentido antihorario desde el eje $x$ positivo, se refleja por tanto al radio en el ángulo $\theta$ medido en el sentido horario desde el eje $x$ negativo. Este último radio corresponde al ángulo $180^\circ-\theta$.

Así, el punto $(\cos\theta,\sin\theta)$ se mapea a $(\cos(180^\circ-\theta),\sin(180^\circ-\theta))$. La reflexión a través del eje $y$ invierte el signo de la coordenada horizontal y deja la coordenada vertical sin cambios, y, por tanto, $\cos(180^\circ-\theta)=-\cos\theta$ y $\sin(180^\circ-\theta)=\sin\theta$.
:::
::::

:::osservazione{titolo="Ángulos negativos y ángulos coterminales"}
El ángulo $-60^\circ$ se mide en sentido horario desde el eje $x$ positivo. Su lado terminal coincide con el de $300^\circ$ porque las dos medidas difieren en un giro completo. $\cos(-60^\circ)=\dfrac{1}{2}$ y $\sin(-60^\circ)=-\dfrac{\sqrt{3}}{2}$. La misma dirección en el plano puede representarse mediante diferentes medidas de ángulo dirigido. Si el problema pide un valor en $[0^\circ,360^\circ)$, la respuesta en este ejemplo es $300^\circ$.
:::

## Identidades trigonométricas y la tangente

::::teorema{#identita titolo="La identidad pitagórica para seno y coseno"}
Para cada ángulo real $\theta$,
$$
\sin^2\theta+\cos^2\theta=1.
$$
La identidad da la magnitud de una función trigonométrica cuando se conoce el valor de la otra. El cuadrante determina el signo.

:::dimostrazione
El punto que representa el ángulo en el circunferencia unidad tiene coordenadas $(\cos\theta,\sin\theta)$. Dado que su distancia desde el origen es $1$, la suma de los cuadrados de las coordenadas es igual al cuadrado de esa distancia. Esto da la identidad.
:::
::::

:::esempio{titolo="Cálculo del seno a partir del coseno y del cuadrante"}
Suponer $\cos\theta=-\dfrac{5}{13}$ en el tercer cuadrante. Por la identidad pitagórica, el cuadrado del seno es
$$
\begin{aligned}
\sin^2\theta
&=1-\frac{25}{169}\\[6pt]
&=\frac{144}{169}.
\end{aligned}
$$
El seno es negativo en el tercer cuadrante, y, por tanto, $\sin\theta=-\dfrac{12}{13}$. La tangente es $\dfrac{-12}{-5}=\dfrac{12}{5}$. Ambas coordenadas tienen el mismo signo, y, por tanto, su relación es positiva.
:::

:::attenzione{titolo="¿Cuándo está definida la tangente?"}
La tangente de $\theta$ es la relación $\dfrac{\sin\theta}{\cos\theta}$ para $\cos\theta\ne0$. En $90^\circ$ y $270^\circ$ el punto se encuentra en el eje vertical, y, por tanto, el denominador de la relación es cero y la tangente no está definida. En $0^\circ$ el punto tiene coordenadas $(1,0)$, y, por tanto, la tangente es cero. Si la proyección horizontal es cero, si el segmento apunta hacia arriba o hacia abajo determina su ángulo directamente, antes de que se necesite cualquier relación.
:::

::::teorema{#tangente-coseno titolo="Relación entre tangente y coseno"}
Para cada ángulo $\theta$ con $\cos\theta\ne0$,
$$
1+\tan^2\theta=\frac{1}{\cos^2\theta}.
$$
Esta relación da el coseno cuando se conoce la tangente, sin calcular el ángulo. Por ejemplo, si $\tan\theta=\dfrac{3}{4}$ y $\theta$ son agudos, entonces $\dfrac{1}{\cos^2\theta}=1+\dfrac{9}{16}=\dfrac{25}{16}$, y, por tanto, $\cos^2\theta=\dfrac{16}{25}$. El coseno de un ángulo agudo es positivo, y, por tanto, $\cos\theta=\dfrac{4}{5}$ y $\sin\theta=\tan\theta\cos\theta=\dfrac{3}{5}$.

:::dimostrazione
Inicio de la identidad $\sin^2\theta+\cos^2\theta=1$. Dado que $\cos\theta\ne0$, también se tiene $\cos^2\theta\ne0$, y, por tanto, ambos lados se pueden dividir por $\cos^2\theta$:
$$
\frac{\sin^2\theta}{\cos^2\theta}+\frac{\cos^2\theta}{\cos^2\theta}=\frac{1}{\cos^2\theta}.
$$
El primer término es el cuadrado de $\dfrac{\sin\theta}{\cos\theta}=\tan\theta$ y el segundo es $1$. $\tan^2\theta+1=\dfrac{1}{\cos^2\theta}$.
:::
::::

:::osservazione{titolo="Período de la tangente y comprobación de signos"}
Agregar un ángulo recto lleva el punto en el circunferencia unidad al otro extremo de un diámetro. Ambas coordenadas cambian de signo. Así, siempre que el coseno sea distinto de cero, la relación de las dos coordenadas permanece sin cambios. La tangente se repite cada $180^\circ$.

Por ejemplo, $\tan 45^\circ=1$ y $\tan225^\circ=1$. Para un segundo ángulo de cuadrante, sin embargo, el numerador es positivo y el denominador es negativo. En consecuencia, $\tan135^\circ=-1$. Comprobar los signos puede revelar un error incluso antes de calcular las magnitudes de las coordenadas.
:::

## Proyecciones y componentes ortogonales

:::definizione{#proiezioni titolo="Componentes a lo largo de los ejes de coordenadas"}
Un segmento dirigido de magnitud $A>0$ forma un ángulo $\theta$ con el eje positivo $x$. Su componente horizontal es $A_x=A\cos\theta$ y su componente vertical es $A_y=A\sin\theta$. De hecho, las componentes de un segmento de magnitud $1$ son las coordenadas del punto en el circunferencia unidad. Multiplicando su longitud por $A$ también multiplica cada componente por $A$.

Las componentes son cantidades con signo. Por ejemplo, si un segmento apunta hacia la izquierda y hacia arriba, su componente horizontal es negativo y su componente vertical es positivo. Las longitudes de las dos proyecciones son los valores absolutos de los componentes.
:::

:::esempio{titolo="Proyección cuando el ángulo se mide desde la vertical"}
Un segmento de longitud $6\,\mathrm{m}$ se encuentra en el primer cuadrante y forma un ángulo de $30^\circ$ con la vertical. El ángulo medido desde el eje $x$ positivo es $60^\circ$ porque los ejes son perpendiculares. La proyección horizontal tiene una longitud $6\cos60^\circ\,\mathrm{m}=3\,\mathrm{m}$ y la proyección vertical tiene una longitud $6\sin60^\circ\,\mathrm{m}=3\sqrt{3}\,\mathrm{m}$.

Usando el ángulo de la vertical da directamente el mismo resultado. En ese caso, la proyección horizontal es el cateto opuesto y la proyección vertical es el cateto adyacente. La elección entre seno y coseno depende por tanto del eje desde el cual se mide el ángulo.

::grafico{uguale=1 xmin=-0.65 xmax=4.45 ymin=-0.5 ymax=5.9 nomi="x,y" curve="1.17*cos(t),1.17*sin(t),1.047197551196598,1.570796326794897" legenda=0 vettori="0,0,3,5.196152423" segmenti="3,0,3,5.196152423;0,5.196152423,3,5.196152423" etichette="0.2,1.55,30°;2.12,3.08,6 m;0.72,-0.37,Proyección horizontal" titolo="El segmento forma un ángulo de 30° con la vertical y 60° con la horizontal."}
:::

:::esempio{titolo="Dos componentes negativas"}
Un desplazamiento de la longitud $12\,\mathrm{m}$ forma un ángulo de $210^\circ$ medido en sentido antihorario desde el eje positivo $x$. El ángulo se encuentra en el tercer cuadrante y su ángulo de referencia es $30^\circ$. Así, el coseno es $-\dfrac{\sqrt{3}}{2}$ y el seno $-\dfrac{1}{2}$. La componente horizontal es $-6\sqrt{3}\,\mathrm{m}$ y la componente vertical es $-6\,\mathrm{m}$.

Por tanto, el desplazamiento apunta hacia la izquierda y hacia abajo desde el punto de inicio. Sus proyecciones tienen longitudes $6\sqrt{3}\,\mathrm{m}$ y $6\,\mathrm{m}$. Sus cuadrados son $108\,\mathrm{m^2}$ y $36\,\mathrm{m^2}$. Su suma es el cuadrado de $12\,\mathrm{m}$, confirmando la magnitud del desplazamiento. El cálculo pitagórico comprueba las longitudes. El cuadrante determina por separado los signos de las componentes.
:::

## Cálculo del ángulo a partir de los lados o de las componentes

:::definizione{#inverse titolo="Funciones trigonométricas inversas"}
Las funciones trigonométricas toman el mismo valor en más de un ángulo. Para encontrar un ángulo a partir de una relación, primero determine el intervalo en el que buscarlo. En un triángulo rectángulo el ángulo buscado es agudo. En este intervalo, cada una de las tres relaciones, seno, coseno y tangente, determina un ángulo único.

Si la relación entre el cateto opuesto y la hipotenusa es $r$, el ángulo agudo es $\arcsin r$. Si se conoce la relación entre el cateto adyacente y la hipotenusa, use $\arccos r$. Si se conoce el cociente entre los dos catetos, se utiliza $\arctan r$. Por ejemplo, dos catetos iguales tienen una relación de uno, y, por tanto, el ángulo agudo es $\arctan 1=45^\circ$. La expresión $\arctan r$ denota un ángulo, mientras que $\dfrac{1}{\tan\theta}$ denota el recíproco de una relación.
:::

:::esempio{titolo="Direcciones con la misma tangente"}
Dos segmentos dirigidos tienen componentes $(1,1)$ y $(-1,-1)$. Para cada uno, la relación de la componente vertical a la horizontal es $1$. En el primer caso, ambas componentes son positivas, y, por tanto, el segmento se encuentra en el primer cuadrante y su dirección es $45^\circ$. En el segundo caso ambos son negativos, y, por tanto, el segmento se encuentra en el tercer cuadrante. Su dirección es, por tanto, $180^\circ+45^\circ=225^\circ$.

Las tangentes de los dos ángulos son iguales porque tanto el numerador como el denominador cambian de signo. Dados dos componentes, podemos encontrar primero el ángulo agudo usando la relación de sus magnitudes. Luego determinamos el ángulo dirigido desde el cuadrante. Si una componente es cero, basta con identificar el eje de coordenadas positivo o negativo a lo largo del cual apunta el segmento.

::grafico{assi=0 uguale=1 xmin=-1.55 xmax=1.6 ymin=-1.43 ymax=1.55 riferimento="0,0,0,1.42,x,y" vettori="0,0,1,1;0,0,-1,-1" linee="-1.42,0 0,0;0,-1.38 0,0" segmenti="1,0,1,1;-1,0,-1,-1" etichette="0.70,1.22,45°;-1.49,-1.20,225°;-0.17,0.10,O;0.97,-0.14,1;-1.08,0.08,−1" titolo="Los segmentos dirigidos opuestamente tienen la misma proporción de componentes y ángulos que difieren en 180°."}
:::

:::esempio{titolo="Medida de un ángulo con signo en el cuarto cuadrante"}
Un segmento dirigido tiene una componente horizontal $3\,\mathrm{m}$ y una componente vertical $-3\,\mathrm{m}$. La relación de sus magnitudes es $1$, y, por tanto, el ángulo de referencia agudo es $45^\circ$. Los signos colocan el segmento en el cuarto cuadrante. Su ángulo dirigido puede escribirse como $-45^\circ$. Para expresarlo en el intervalo $[0^\circ,360^\circ)$, añadir un giro completo para obtener $315^\circ$.

Para un segmento en la dirección del eje vertical, la relación de componente vertical a horizontal tendría un denominador cero. Si la componente vertical es positiva, la dirección es $90^\circ$. Si es negativo, la dirección es $270^\circ$. Un segmento de longitud cero tiene dos componentes cero y no determina un ángulo.
:::

## Componentes del peso en un plano inclinado

:::osservazione{#piano-inclinato titolo="Ejes paralelos y perpendiculares al plano"}
Consideremos un plano que se eleva de izquierda a derecha y forma un ángulo agudo $\alpha$ con la horizontal. Elegir el eje $x'$ positivo que apunta hacia arriba y el eje $y'$ positivo perpendicular al plano y que apunta lejos de él. El peso actúa verticalmente hacia abajo y tiene una magnitud $P=mg$, donde $m$ es la masa y $g$ la magnitud de la aceleración debido a la gravedad.

El eje $y'$ negativo forma el mismo ángulo $\alpha$ con la vertical hacia abajo que el plano con la horizontal. De hecho, girar cada dirección en noventa grados da el otro par de direcciones y conserva el ángulo. En el triángulo rectángulo formado por las proyecciones, el cateto opuesto $\alpha$ es paralela al plano. Su longitud es $P\sin\alpha$, mientras que la proyección perpendicular tiene una longitud $P\cos\alpha$.

Ambas componentes son negativas en el sistema de coordenadas elegido porque el peso apunta hacia abajo y hacia el plano.
$$
P_{x'}=-mg\sin\alpha,\qquad
P_{y'}=-mg\cos\alpha.
$$

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=6.4 ymin=-0.3 ymax=3.95 linee="0,0 5.75,0 5.75,3.319764048 0,0" riferimento="3.48,2.009178936,30,1.2,x′,y′" vettori="3.48,2.009178936,3.48,0.309178936;3.48,2.009178936,2.743878407,1.584178936;3.48,2.009178936,4.216121593,0.734178936" segmenti="2.743878407,1.584178936,3.48,0.309178936;4.216121593,0.734178936,3.48,0.309178936" etichette="0.83,0.19,α;3.09,0.25,P;1.87,0.70,P en x′;4.36,0.70,P en y′" titolo="Las proyecciones del peso apuntan cuesta abajo y hacia el interior del plano."}
:::

:::esempio{titolo="Cálculo de las dos componentes del peso"}
Un objeto de masa $6\,\mathrm{kg}$ descansa sobre un plano inclinado en $30^\circ$. $g=10\,\mathrm{m/s^2}$ para el cálculo. Su peso tiene magnitud $60\,\mathrm{N}$. Con $x'$ positivo apuntando cuesta arriba y $y'$ positivo apuntando lejos del plano, se obtiene
$$
\begin{aligned}
P_{x'}&=-60\sin30^\circ\,\mathrm{N}
=-30\,\mathrm{N},\\[6pt]
P_{y'}&=-60\cos30^\circ\,\mathrm{N}
=-30\sqrt{3}\,\mathrm{N}.
\end{aligned}
$$
Las componentes son perpendiculares, y, por tanto, la suma de sus cuadrados debe ser igual a $P^2$. Los valores encontrados dan $900+2700=3600$ en newtons al cuadrado, consistente con un peso de $60\,\mathrm{N}$. A medida que disminuye la inclinación, la magnitud de la componente paralela disminuye porque el seno de un ángulo agudo disminuye a medida que el ángulo se hace más pequeño. En un plano horizontal, esta componente es cero y todo el peso es perpendicular al plano.
:::
