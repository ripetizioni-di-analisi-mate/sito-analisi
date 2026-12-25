---
titolo: "Vectores, componentes y productos"
sommario: "Representación de vectores, cálculo de sus componentes y resultantes y uso de los productos escalar y vectorial en problemas de física."
---

## Magnitudes escalares y vectoriales

:::definizione{#scalari titolo="Escalares y vectores"}
Una **magnitud escalar** se describe mediante un valor y, cuando sea necesario, una unidad. Por ejemplo, la masa de un objeto puede ser dada como $2\,\mathrm{kg}$. Una **magnitud vectorial** también especifica una dirección y un sentido. Un desplazamiento de $2\,\mathrm{m}$ hacia el este difiere de un desplazamiento de $2\,\mathrm{m}$ hacia el oeste, a pesar de que tienen la misma magnitud. Ambos se encuentran a lo largo de la recta este-oeste. Sus direcciones distinguen las dos formas de moverse a lo largo de esa recta.

Un vector está representado por un segmento de recta dirigida. La cola marca el punto de partida de la flecha, y la cabeza muestra hacia dónde apunta. La **magnitud** es la longitud de la flecha en la escala elegida. Las flechas paralelas de la misma longitud que apuntan de la misma manera representan el mismo vector libre, incluso si sus colas están en diferentes puntos. Para una fuerza aplicada a un cuerpo rígido, el punto de aplicación importa cuando se calcula su efecto de rotación.
:::

:::esempio{titolo="Desplazamiento y distancia recorrida"}
Una persona viaja de $P$ a $Q$, moviéndose $3\,\mathrm{m}$ hacia el este, luego de $Q$ a $R$, moviéndose $4\,\mathrm{m}$ hacia el norte. Los ejes $x$ y $y$ positivos apuntan hacia el este y el norte, respectivamente. La distancia recorrida es de $3\,\mathrm{m}+4\,\mathrm{m}=7\,\mathrm{m}$. El desplazamiento total se representa por la flecha de $P$ a $R$. Los dos desplazamientos a lo largo de los ejes son $3$ y $4\,\mathrm{m}$, y, por tanto, la magnitud del desplazamiento total es
$$
|\vec s|=\sqrt{(3\,\mathrm{m})^2+(4\,\mathrm{m})^2}
=5\,\mathrm{m}.
$$
La distancia recorrida depende del camino. El desplazamiento depende solo de las posiciones inicial y final. Alguien que llega a $R$ a lo largo de una recta desde $P$ tiene el mismo desplazamiento total y viaja una distancia de $5\,\mathrm{m}$.

::grafico{uguale=1 xmin=-1.1 xmax=4.8 ymin=-1.3 ymax=5.4 vettori="0,0,3,0;3,0,3,4;0,0,3,4" punti="0,0,pieno;3,0,pieno;3,4,pieno,R" etichette="-0.45,0.35,P;3.2,0.25,Q;1.3,-0.6,3 m;3.24,2,4 m" titolo="La trayectoria recorre los dos catetos del triángulo. La flecha de $P$ a $R$ representa el desplazamiento."}
:::

:::osservazione{titolo="El vector nulo"}
Un camino que termina donde comenzó tiene el desplazamiento $\vec 0$. El vector cero tiene magnitud cero. Todos sus componentes son cero, y, por tanto, su dirección es indefinida. Se puede añadir a otros vectores porque la adición se realiza componente por componente, incluso cuando todos las componentes de un término son cero.
:::

:::esempio{titolo="Coordenadas y elección del sistema de referencia"}
El ascensor se eleva $4\,\mathrm{m}$. Si el eje vertical apunta hacia arriba, la componente de desplazamiento es $+4\,\mathrm{m}$. Si el mismo eje apunta hacia abajo, la componente es $-4\,\mathrm{m}$. En ambos casos, la flecha representa el mismo desplazamiento en el espacio. Solo la descripción ha cambiado. Por tanto, el sistema de referencia debe elegirse antes de asignar signos. Cuando dos observaciones utilizan ejes que apuntan en direcciones opuestas, exprese ambos en el mismo marco antes de comparar sus componentes.
:::

## Coordenadas, componentes y módulo

:::definizione{#componenti titolo="Componentes a lo largo de ejes cartesianos"}
Elegir dos ejes perpendiculares con la misma escala de longitud y traduzca la cola de un vector libre al origen. Las coordenadas de su cabeza son sus **componentes cartesianos**. Para $\vec A=(A_x,A_y)$, $A_x$ es el desplazamiento con signo a lo largo $x$, y $A_y$ es el desplazamiento con signo a lo largo $y$. Una componente negativo apunta en dirección opuesta a la dirección positiva de su eje. En tres dimensiones, añadir $A_z$ a lo largo de un tercer eje perpendicular a los otros dos.

Si la flecha va de $P=(x_P,y_P)$ a $Q=(x_Q,y_Q)$, sus componentes son los cambios en las coordenadas:
$$
\overrightarrow{PQ}=(x_Q-x_P,\;y_Q-y_P).
$$
Por ejemplo, pasar de $P=(2,1)\,\mathrm{m}$ a $Q=(-1,5)\,\mathrm{m}$ da $\overrightarrow{PQ}=(-3,4)\,\mathrm{m}$. Siempre resta la coordenada de la cola de la de la cabeza. El intercambio de los dos puntos invierte los signos de ambas componentes.
:::

:::definizione{#modulo titolo="Módulo a partir de las componentes"}
La **magnitud** de un vector en el plano se deduce del teorema de Pitágoras. Las longitudes de los catetos del triángulo son los valores absolutos de los componentes, y, por tanto, $|\vec A|=\sqrt{A_x^2+A_y^2}$. En tres dimensiones, aplicar el teorema primero en el plano $xy$, luego al triángulo cuyos catetos tienen longitudes iguales a la magnitud de la proyección en el plano y $|A_z|$. Esto da
$$
|\vec A|=\sqrt{A_x^2+A_y^2+A_z^2}.
$$
Para $\vec A=(-3,4)\,\mathrm{m}$ la magnitud es $5\,\mathrm{m}$ aunque la primera componente es negativo. El signo da la dirección en la dirección del eje, mientras que el cuadrado mide la contribución de la componente a la magnitud.

::grafico{uguale=1 xmin=-4.7 xmax=2 ymin=-1.3 ymax=5.4 vettori="0,0,-3,4,A" segmenti="-3,0,-3,4;0,4,-3,4" punti="-3,4,pieno" etichette="-3.5,-0.66,−3;0.2,4.2,4" titolo="Las proyecciones sobre los ejes dan las componentes $-3$ y $4$. El vector tiene módulo $5$."}
:::

:::esempio{titolo="Componentes a partir del módulo y del ángulo"}
Consideremos un vector distinto de cero de magnitud $A=|\vec A|$. El ángulo $\theta$ se mide en sentido antihorario desde el eje positivo $x$. La trigonometría da $A_x=A\cos\theta$ y $A_y=A\sin\theta$. Un vector de magnitud $6\,\mathrm{N}$ en un ángulo de $120^\circ$ se encuentra en el segundo cuadrante, y, por tanto, su componente horizontal es negativo y su componente vertical positiva.
$$
\begin{aligned}
A_x&=6\,\mathrm{N}\cdot\left(-\frac12\right)
=-3\,\mathrm{N}\\[6pt]
A_y&=6\,\mathrm{N}\cdot\frac{\sqrt3}{2}
=3\sqrt3\,\mathrm{N}.
\end{aligned}
$$
La comprobación de la magnitud da $\sqrt{9+27}\,\mathrm{N}=6\,\mathrm{N}$. Si las componentes son conocidos y se requiere el ángulo, la relación $\dfrac{A_y}{A_x}$ da la tangente solo cuando $A_x\ne 0$. Usar los signos de ambas componentes para identificar el cuadrante, dado que los ángulos que difieren en $180^\circ$ tienen la misma tangente.
:::

:::esempio{titolo="Desplazamiento en tres dimensiones"}
Una sonda se mueve desde la posición $(1,2,3)\,\mathrm{m}$ a la posición $(3,1,5)\,\mathrm{m}$. La resta de las coordenadas iniciales de las coordenadas finales da el desplazamiento $(2,-1,2)\,\mathrm{m}$. Su proyección sobre el plano $xy$ tiene una magnitud $\sqrt{2^2+(-1)^2}\,\mathrm{m}=\sqrt5\,\mathrm{m}$. El desplazamiento total tiene una magnitud de $\sqrt{5+2^2}\,\mathrm{m}=3\,\mathrm{m}$. Estos valores difieren porque la altura cambia. Si las terceras coordenadas de las dos posiciones fueran iguales, la componente vertical sería cero y la proyección sobre el plano tendría la misma magnitud que el desplazamiento.
:::

## Suma y resta

:::osservazione{#somma titolo="Suma por componentes y regla del triángulo"}
Un desplazamiento $\vec A$ seguido de un desplazamiento $\vec B$ da dos desplazamientos sucesivos a lo largo de cada eje. Los cambios de coordenadas se suman,
$$
\vec A+\vec B=(A_x+B_x,\;A_y+B_y)
$$
en el avión. El mismo cálculo se aplica al tercer componente en el espacio. En el diagrama, coloque la cola de $\vec B$ en la cabeza de $\vec A$. El resultado va desde la cola inicial hasta la cabeza final. Dado que la adición de componentes es conmutativa, hacer los desplazamientos en orden inverso da el mismo punto final.

$\vec A=(3,1)$ y $\vec B=(-1,2)$. Las componentes de la suma son $3-1=2$ y $1+2=3$, y, por tanto, $\vec A+\vec B=(2,3)$. En la figura, la flecha que representa $\vec B$ tiene su cola en $(3,1)$, pero sus componentes son todavía $(-1,2)$.

::grafico{uguale=1 xmin=-1.2 xmax=5.2 ymin=-1.1 ymax=4.5 vettori="0,0,3,1,A;3,1,2,3,B;0,0,2,3" punti="3,1;2,3" etichette="0.56,1.68,R" titolo="La resultante $R$ completa la construcción por el método del polígono para $A=(3,1)$ y $B=(-1,2)$."}
:::

:::osservazione{titolo="La resta y el sentido del vector opuesto"}
El vector $-\vec B$ tiene componentes $(-B_x,-B_y)$. Para los no cero $\vec B$, tiene la misma magnitud y se encuentra a lo largo de la misma recta, apuntando en la dirección opuesta. La diferencia $\vec A-\vec B$ es la suma $\vec A+(-\vec B)$. Si los dos vectores comparten una cola, la diferencia va desde la cabeza de $\vec B$ a la cabeza de $\vec A$. Su negativo, $\vec B-\vec A$, corre a lo largo del mismo segmento en la dirección opuesta.

Con $\vec A=(3,1)$ y $\vec B=(-1,2)$, se deduce que $\vec A-\vec B=(4,-1)$. La primera componente aumenta porque se resta un valor negativo. El segundo se vuelve negativo porque la componente correspondiente de $\vec B$ excede al de $\vec A$.
:::

:::esempio{titolo="Resultante de dos fuerzas"}
Dos fuerzas con las componentes $(4,2)\,\mathrm{N}$ y $(-1,-6)\,\mathrm{N}$ actúan sobre una partícula. El signo negativo del segundo componente de la segunda fuerza indica su dirección a lo largo $-y$. Añadir las fuerzas da
$$
\begin{aligned}
\vec F_{\mathrm{res}}&=(4-1,\;2-6)\,\mathrm{N}=(3,-4)\,\mathrm{N}\\[6pt]
|\vec F_{\mathrm{res}}|&=\sqrt{3^2+(-4)^2}\,\mathrm{N}=5\,\mathrm{N}.
\end{aligned}
$$
Calcular la magnitud a partir de la resultante. Sumar las magnitudes de las fuerzas individuales daría la magnitud resultante solo si las fuerzas fueran paralelas y apuntaran en la misma dirección.
:::

:::esempio{titolo="Una fuerza que cancela una resultante"}
Una partícula está sujeta a las fuerzas $\vec F_1=(2,-3)\,\mathrm{N}$ y $\vec F_2=(1,5)\,\mathrm{N}$. Su resultado es $(3,2)\,\mathrm{N}$. Para que la fuerza total sea cero, una tercera fuerza debe anular ambas componentes de la resultante. La tercera fuerza tiene por tanto componentes $(-3,-2)\,\mathrm{N}$. Para comprobarlo, añade todos las componentes horizontales y todos los verticales. Esto da $(2+1-3,-3+5-2)\,\mathrm{N}=(0,0)\,\mathrm{N}$. En un plano, la fuerza neta cero impone dos condiciones simultáneas. Si solo la componente horizontal desaparece, una fuerza neta vertical permanece.
:::

## Múltiplos escalares y vectores unitarios

:::definizione{#versori titolo="Múltiplos escalares y normalización"}
Para un número real $k$, el producto $k\vec A$ se encuentra multiplicando cada componente por $k$. Su magnitud es $|k||\vec A|$ porque cada componente al cuadrado contiene el factor $k^2$. Para $\vec A\ne\vec 0$, la dirección permanece igual si $k>0$ y se invierte si $k<0$. Con $k=0$ el resultado es el vector cero.

Un **vector unitario** es un vector de módulo uno. Dado $\vec A\ne\vec0$, el vector unitario $\widehat A$ que apunta en la dirección de $\vec A$ es
$$
\widehat A=\frac{\vec A}{|\vec A|}.
$$
El divisor es positivo por lo que la división conserva la dirección del vector. La nueva magnitud es $\dfrac{|\vec A|}{|\vec A|}=1$. Si las componentes de $\vec A$ tienen unidades, las mismas unidades aparecen tanto en el numerador como en el denominador. Las componentes del vector unitario son, por tanto, adimensionales.
:::

:::esempio{titolo="Una dirección y un módulo dados"}
El vector $\vec A=(3,-4)$ tiene magnitud $5$. El vector unitario en la dirección de $\vec A$ es
$$
\widehat A=\left(\frac35,-\frac45\right).
$$
Para obtener una fuerza de magnitud $10\,\mathrm{N}$ en la dirección opuesta, multiplica el vector unitario por $-10\,\mathrm{N}$. Esto da
$$
\vec F=(-6,8)\,\mathrm{N}.
$$
La primera componente es ahora negativo y el segundo positivo. La magnitud es $\sqrt{36+64}\,\mathrm{N}=10\,\mathrm{N}$.

::grafico{uguale=1 xmin=-7.5 xmax=5.1 ymin=-5.5 ymax=9.4 vettori="0,0,3,-4,A;0,0,-6,8,F" punti="3,-4;-6,8" titolo="Los dos vectores se encuentran en la misma línea y apuntan en direcciones opuestas."}
:::

:::osservazione{titolo="Vectores unitarios a lo largo de los ejes"}
Los vectores unitarios cartesianos $\hat\imath=(1,0,0)$, $\hat\jmath=(0,1,0)$ y $\hat k=(0,0,1)$ apuntan en las tres direcciones de eje positivo. Cualquier vector en el espacio puede escribirse como $A_x\hat\imath+A_y\hat\jmath+A_z\hat k$. En el plano $xy$, el coeficiente de $\hat k$ es cero. Esta notación deja claro qué eje pertenece a cada componente. Por ejemplo, $(2,-3,0)\,\mathrm{m}$ significa $2\,\mathrm{m}$ a lo largo de $\hat\imath$ y $-3\,\mathrm{m}$ a lo largo de $\hat\jmath$.
:::

:::osservazione{titolo="Comparación de dos vectores paralelos"}
Dos vectores distintos de cero son paralelos si uno es un múltiplo escalar del otro. Por ejemplo, $\vec A=(2,6)$ y $\vec B=(-1,-3)$ satisfacen $\vec B=-\dfrac12\vec A$. Se dirigen en direcciones opuestas porque el factor es negativo. Esta relación se puede comprobar incluso cuando una componente es cero. Para $\vec U=(0,4)$ y $\vec V=(0,8)$, el factor $2$ funciona porque lleva ambas componentes de $\vec U$ a las componentes correspondientes de $\vec V$. Buscando un factor común evita la división por cero.
:::

## Producto escalar y proyección

:::definizione{#scalare titolo="Producto escalar"}
Para calcular el **producto escalar**, multiplique las componentes correspondientes y agregue los productos. En tres dimensiones,
$$
\vec A\cdot\vec B=A_xB_x+A_yB_y+A_zB_z.
$$
En el plano, el tercer término es cero. El resultado es un escalar cuya unidad es el producto de las unidades de los dos vectores. Si ambos vectores son distintos de cero y $\theta$ indica el ángulo entre ellos, medido entre $0$ y $180^\circ$, entonces
$$
\vec A\cdot\vec B=|\vec A|\,|\vec B|\cos\theta.
$$
Las dos expresiones dan el mismo número. De hecho, la suma de los cuadrados de las componentes de la diferencia $\vec A-\vec B$ es $|\vec A|^2+|\vec B|^2-2\vec A\cdot\vec B$. La ley de los cosenos da la misma expresión con el término final $-2|\vec A||\vec B|\cos\theta$. Igualar las dos expresiones da la fórmula geométrica.
:::

:::esempio{titolo="Condición para la perpendicularidad"}
$\vec A=(1,-2)$ y $\vec B=(4,2)$. Su producto escalar es
$$
\vec A\cdot\vec B=1\cdot4+(-2)\cdot2=0.
$$
Ambas magnitudes son positivas, y, por tanto, la fórmula geométrica implica $\cos\theta=0$. En el intervalo de ángulos entre dos vectores, esto ocurre en $90^\circ$. Por tanto, el producto escalar comprueba la perpendicularidad sin encontrar el ángulo de cada vector con respecto al eje $x$.
:::

:::definizione{#proiezioni titolo="Proyección escalar con signo"}
Dado $\vec B\ne\vec 0$, la **proyección escalar** de $\vec A$ en la dirección de $\vec B$ es $\vec A\cdot\widehat B$. La proyección vectorial es $(\vec A\cdot\widehat B)\widehat B$. El primero es un número con signo, mientras que el segundo es un vector a lo largo de la recta de $\vec B$. Para $\vec B=(4,0)$ el vector unitario es $(1,0)$. El vector $\vec A=(-2,3)$ tiene por tanto una proyección escalar $-2$ y una proyección vectorial $(-2,0)$. El signo negativo indica una dirección opuesta a $\vec B$.

::grafico{uguale=1 xmin=-3.7 xmax=5.5 ymin=-1.5 ymax=4.6 vettori="0,0,-2,3,A;0,0,4,0,B;0,-0.32,-2,-0.32" segmenti="-2,0,-2,3" punti="-2,0;-2,3" etichette="-2.95,-0.8,−2" titolo="La proyección de $A$ en la dirección de $B$ es negativa porque el pie de la perpendicular tiene una coordenada horizontal $-2$."}
:::

::::teorema{#scomposizione titolo="Descomposición de un vector según una dirección elegida"}
Sea $\vec B\ne\vec0$, y sea $\widehat B$ su vector unitario. Cada vector $\vec A$ puede escribirse como la suma $\vec A=\vec A_{\parallel}+\vec A_{\perp}$, con
$$
\vec A_{\parallel}=(\vec A\cdot\widehat B)\,\widehat B,
\qquad
\vec A_{\perp}=\vec A-\vec A_{\parallel}.
$$
Se deduce que $\vec A_{\perp}\cdot\vec B=0$, y, por tanto, $\vec A_{\perp}$, cuando no es cero, es perpendicular a $\vec B$. Esta descomposición resuelve el peso de un objeto en un plano inclinado en una componente a lo largo del plano y uno perpendicular a él. En el caso de $\vec A=(1,3)$ y $\vec B=(2,0)$, se deduce que $\widehat B=(1,0)$, y, por tanto, $\vec A_{\parallel}=(1,0)$ y $\vec A_{\perp}=(0,3)$.

:::dimostrazione
Tomar el producto escalar de $\vec A_{\perp}$ con $\widehat B$. El vector unitario tiene magnitud uno, y, por tanto, $\widehat B\cdot\widehat B=1$. La propiedad distributiva del producto escalar da
$$
\begin{aligned}
\vec A_{\perp}\cdot\widehat B
&=\vec A\cdot\widehat B-(\vec A\cdot\widehat B)\,(\widehat B\cdot\widehat B)\\[6pt]
&=\vec A\cdot\widehat B-\vec A\cdot\widehat B=0.
\end{aligned}
$$
Dado que $\vec B=|\vec B|\,\widehat B$, $\vec A_{\perp}\cdot\vec B=|\vec B|\,(\vec A_{\perp}\cdot\widehat B)$ también es cero.
:::
::::

:::esempio{titolo="Cálculo del ángulo a partir de las componentes"}
Los vectores $\vec A=(2,0)$ y $\vec B=(1,\sqrt3)$ tienen ambos magnitud $2$. Su producto escalar es $2$, así que
$$
\cos\theta=\frac{2}{2\cdot2}=\frac12.
$$
El ángulo entre los vectores se encuentra entre cero y 180 grados, y, por tanto, $\theta=60^\circ$. Es aguda porque el producto escalar es positivo. Para vectores no colineales, un producto escalar negativo da un coseno negativo y un ángulo obtuso. Comprobar el signo es útil cuando se compara la respuesta de una calculadora en radianes con un diagrama marcado en grados.
:::

::::teorema{#modulo-somma titolo="Módulo de la suma de dos vectores"}
Para dos vectores $\vec A$ y $\vec B$,
$$
|\vec A+\vec B|^2=|\vec A|^2+|\vec B|^2+2\,\vec A\cdot\vec B.
$$
Si ambos vectores son distintos de cero y $\theta$ es el ángulo entre ellos, el doble de su producto escalar es $2|\vec A|\,|\vec B|\cos\theta$. Para $\theta=90^\circ$ este término desaparece y la fórmula se reduce al teorema de Pitágoras. La fórmula da la magnitud de la resultante de dos fuerzas de sus magnitudes y el ángulo entre ellas, sin tener que calcular sus componentes. Por ejemplo, dos fuerzas de $3\,\mathrm{N}$ y $5\,\mathrm{N}$ en un ángulo de $60^\circ$ tienen una magnitud resultante
$$
|\vec F_{\mathrm{res}}|
=\sqrt{9+25+2\cdot3\cdot5\cdot\frac12}\,\mathrm{N}
=\sqrt{49}\,\mathrm{N}=7\,\mathrm{N}.
$$

:::dimostrazione
Escribir el cuadrado de la magnitud como el producto escalar de un vector consigo mismo. Para cada vector $\vec V$ se sigue que $\vec V\cdot\vec V=V_x^2+V_y^2+V_z^2=|\vec V|^2$. Aplicar esta identidad a $\vec V=\vec A+\vec B$ y usar la propiedad distributiva, que se deduce de la fórmula de la componente:
$$
\begin{aligned}
|\vec A+\vec B|^2&=(\vec A+\vec B)\cdot(\vec A+\vec B)\\[6pt]
&=\vec A\cdot\vec A+\vec A\cdot\vec B+\vec B\cdot\vec A+\vec B\cdot\vec B.
\end{aligned}
$$
El producto escalar es conmutativo porque $A_xB_x=B_xA_x$, y lo mismo es cierto para los otros componentes. Los dos términos medios son por tanto iguales y suman $2\,\vec A\cdot\vec B$. Dado que $\vec A\cdot\vec A=|\vec A|^2$ y $\vec B\cdot\vec B=|\vec B|^2$, el resultado sigue. La segunda expresión para el doble del producto escalar se deduce de la fórmula geométrica para el producto escalar.
:::
::::

:::esempio{titolo="Componente en una dirección oblicua"}
$\vec A=(7,1)$ y $\vec B=(3,4)$. La magnitud de $\vec B$ es $5$, y, por tanto, el vector unitario es $\left(\dfrac35,\dfrac45\right)$. La proyección escalar es
$$
\vec A\cdot\widehat B
=7\cdot\frac35+1\cdot\frac45
=5.
$$
La proyección vectorial es, por tanto, $5\widehat B=(3,4)$. Restándole $\vec A$ hojas $(4,-3)$. El producto escalar de este resto con $\vec B$ es $4\cdot3+(-3)\cdot4=0$, y, por tanto, el resto es perpendicular a la dirección elegida. Cualquier vector puede ser resuelto de esta manera con relación a una dirección dada. Una componente es paralelo a la dirección y el otro perpendicular. La primera componente de la fuerza es la que contribuye al trabajo, ya que el producto escalar de la segunda por el desplazamiento es nulo.
:::

## Trabajo realizado por una fuerza constante

:::osservazione{#lavoro titolo="Componente de la fuerza a lo largo del desplazamiento"}
Para una fuerza constante $\vec F$ y un desplazamiento $\vec s$, el trabajo realizado es $W=\vec F\cdot\vec s$. El producto escalar recoge la componente de la fuerza a lo largo del desplazamiento. Si la fuerza y el desplazamiento son ambos distintos de cero, esta componente es $|\vec F|\cos\theta$, donde $\theta$ es el ángulo entre los vectores. El trabajo es positivo para $\theta<90^\circ$, cero para $\theta=90^\circ$ y negativo para $\theta>90^\circ$. Si cualquiera de los vectores es cero, el trabajo también es cero. Su unidad es el julio, igual a un newton veces un metro.

El signo puede leerse directamente de las componentes cuando el desplazamiento es paralelo a un eje. Si $\vec s=(s_x,0)$ con $s_x>0$, entonces $W=F_xs_x$. El producto de las componentes verticales de fuerza y desplazamiento es cero. Una fuerza vertical puede tener un efecto físico sustancial mientras se realiza un trabajo cero durante un desplazamiento horizontal.
:::

:::esempio{titolo="Trabajo positivo y negativo"}
Una fuerza constante de magnitud $10\,\mathrm{N}$ forma un ángulo de $60^\circ$ con un desplazamiento horizontal de $2\,\mathrm{m}$. El coseno es la mitad, y, por tanto, la proyección de la fuerza a lo largo del desplazamiento es $5\,\mathrm{N}$.
$$
W=10\,\mathrm{N}\cdot 2\,\mathrm{m}\cdot\frac12
=10\,\mathrm{J}.
$$
Si una segunda fuerza tiene la misma magnitud y forma un ángulo de $120^\circ$ con el mismo desplazamiento, el coseno de este ángulo es $-\dfrac12$. La proyección de la segunda fuerza es $-5\,\mathrm{N}$ y su trabajo es $-10\,\mathrm{J}$. La figura distingue la dirección de la fuerza de la de su componente a lo largo del desplazamiento.

::grafico{uguale=1 xmin=-6.5 xmax=6.5 ymin=-1.5 ymax=10.5 vettori="0,0,5,8.660254;0,0,-5,8.660254;0,0,2,0,s" etichette="3.08,4.2,F₁;-4.02,4.6,F₂" segmenti="5,0,5,8.660254;-5,0,-5,8.660254" titolo="Las proyecciones en la dirección del movimiento son $5\,\mathrm{N}$ y $-5\,\mathrm{N}$. La flecha del desplazamiento indica solo la dirección."}
:::

:::attenzione
Para calcular el trabajo a partir de una fuerza constante y un desplazamiento, utilice el ángulo entre esos dos vectores. El ángulo que la fuerza hace con la horizontal es igual al ángulo requerido cuando el desplazamiento es en la dirección horizontal positiva. Si el desplazamiento es hacia la izquierda, una fuerza inclinada en $60^\circ$ con respecto al eje horizontal positivo forma un ángulo de $120^\circ$ con el desplazamiento. Este cambio de ángulo invierte el signo de la obra.
:::

:::esempio{titolo="Trabajo realizado por dos fuerzas durante el mismo desplazamiento"}
Un objeto sufre un desplazamiento $\vec s=(4,0)\,\mathrm{m}$ bajo las fuerzas $\vec F_1=(8,2)\,\mathrm{N}$ y $\vec F_2=(-3,0)\,\mathrm{N}$. El trabajo realizado por cada uno es $8\cdot4\,\mathrm{J}=32\,\mathrm{J}$ y $(-3)\cdot4\,\mathrm{J}=-12\,\mathrm{J}$, respectivamente. El trabajo total es, por tanto, $20\,\mathrm{J}$. El mismo resultado sigue encontrando primero el producto $(5,2)\,\mathrm{N}$ resultante y luego tomando su producto escalar con el desplazamiento. Esta igualdad se deriva de la propiedad distributiva del producto escalar sobre la adición. El signo del total depende de las contribuciones combinadas en la dirección del movimiento.
:::

## Producto vectorial y orientación

:::definizione{#vettoriale titolo="El producto vectorial en tres dimensiones"}
El **producto vectorial** $\vec A\times\vec B$ es un vector. Para dos vectores no paralelos, es perpendicular al plano que los contiene. Su magnitud es $|\vec A||\vec B|\sin\theta$, el área del paralelogramo abarcado por los dos vectores. Para encontrar su dirección usando la regla de la mano derecha, curva los dedos de tu mano derecha desde el primer vector hacia el segundo a través del ángulo más pequeño. Su pulgar apunta en la dirección del producto vectorial. Invertir el orden invierte la dirección y deja la magnitud sin cambios. Si los vectores son paralelos o si cualquiera de los vectores es cero, el resultado es $\vec0$.

En un sistema de coordenadas cartesianas diestras, las componentes son
$$
\vec A\times\vec B=
\bigl(A_yB_z-A_zB_y,\;
A_zB_x-A_xB_z,\;
A_xB_y-A_yB_x\bigr).
$$
Si $\vec A$ y $\vec B$ están en el plano $xy$, las componentes $x$ y $y$ de su producto vectorial desaparecen. Solo queda el término $A_xB_y-A_yB_x$ a lo largo de $z$. Con $x$ apuntando a la derecha y $y$ apuntando hacia arriba, la dirección positiva $z$ señala fuera de la página.
:::

:::esempio{titolo="Área y orientación en el plano"}
Para $\vec A=(3,0,0)$ y $\vec B=(1,2,0)$, la componente a lo largo $z$ es $3\cdot2-0\cdot1=6$. El paralelogramo tiene base $3$ y altura perpendicular $2$, y, por tanto, su área es $6$. En la figura, la rotación de $\vec A$ a $\vec B$ es en sentido antihorario cuando se ve desde el lado positivo del eje $z$. Así, el producto vectorial es $(0,0,6)$.

::grafico{uguale=1 xmin=-1.1 xmax=5.4 ymin=-1.2 ymax=4.1 vettori="0,0,3,0,A;0,0,1,2,B" poligoni="0,0 3,0 4,2 1,2" linee="3,0 4,2 1,2" segmenti="1,0,1,2" etichette="1.2,1.07,2;2.6,2.7,+z sale del plano" titolo="El paralelogramo tiene el área $6$. Tomar $A$ primero y $B$ segundo da la dirección positiva $z$."}
:::

:::osservazione{titolo="Comprobación mediante productos escalares"}
El producto vectorial es ortogonal a ambos factores. Para comprobar un cálculo en tres dimensiones, tome dos productos escalares. Por ejemplo, $\vec A=(1,2,0)$ y $\vec B=(0,1,1)$ dan $\vec A\times\vec B=(2,-1,1)$. Sus productos escalares con $\vec A$ y $\vec B$ son $2-2=0$ y $-1+1=0$, respectivamente. Esto confirma la ortogonalidad. Para comprobar la dirección, utilice la regla de la derecha o verifique el signo de una componente con la fórmula de producto vectorial.
:::

:::esempio{titolo="Producto vectorial de dos vectores de tres componentes"}
$\vec A=(2,-1,3)$ y $\vec B=(1,4,-2)$. Dado que ambas componentes verticales no son cero, el producto vectorial puede tener componentes a lo largo de los tres ejes. Calcular las componentes en el orden $x$, $y$, $z$ da
$$
\begin{aligned}
(\vec A\times\vec B)_x&=(-1)(-2)-3\cdot4=-10\\[6pt]
(\vec A\times\vec B)_y&=3\cdot1-2(-2)=7\\[6pt]
(\vec A\times\vec B)_z&=2\cdot4-(-1)\cdot1=9.
\end{aligned}
$$
Para comprobar el cálculo, verifique que $2(-10)-7+3\cdot9=0$ y $(-10)+4\cdot7-2\cdot9=0$. Estas igualdades confirman que el resultado es perpendicular a ambos vectores. Revertir el orden de los factores da $(10,-7,-9)$.
:::

## Momento de una fuerza

:::definizione{#momento titolo="Momento de una fuerza respecto de un punto"}
Sea $O$ el punto sobre el cual se ha de estudiar la rotación, y sea $P$ el punto en el cual actúa la fuerza $\vec F$. El vector de posición $\vec r$ va desde $O$ a $P$. El **momento** respecto a $O$ es $\vec M_O=\vec r\times\vec F$. Su magnitud es igual a la magnitud de la fuerza por el brazo de momento, la distancia perpendicular de $O$ a la línea de acción de la fuerza. Si la línea de acción pasa por $O$, el brazo de palanca es cero y la fuerza produce momento cero alrededor de ese punto.

En el plano $xy$ el resultado es $M_{O,z}=r_xF_y-r_yF_x$. Un momento positivo es en sentido antihorario cuando se ve desde el lado positivo del eje $z$. Un momento negativo es en sentido horario desde el mismo punto de vista. La unidad es el newton metro. Aunque tiene las mismas dimensiones que el julio, el newton metro representa aquí la unidad del momento de una fuerza, que es una magnitud vectorial.
:::

:::esempio{titolo="Una fuerza oblicua aplicada a una palanca"}
Una fuerza con las componentes $(3,-6,0)\,\mathrm{N}$ actúa en un punto $0{,}40\,\mathrm{m}$ desde el pivote en la dirección del eje $x$ positivo. El vector de posición es $\vec r=(0{,}40;\,0;\,0)\,\mathrm{m}$. La figura utiliza diferentes escalas para la posición y la fuerza.
$$
\begin{aligned}
M_{O,z}&=r_xF_y-r_yF_x\\[6pt]
&=0{,}40\,\mathrm{m}\cdot(-6\,\mathrm{N})-0\\[6pt]
&=-2{,}4\,\mathrm{N\,m}.
\end{aligned}
$$
La componente horizontal de fuerza tiene una línea de acción a través del pivote, y, por tanto, no produce momento. La componente vertical apunta hacia abajo y actúa a la derecha del pivote. En esta posición tiende a girar la palanca en sentido horario, de acuerdo con el signo del momento calculado.

::grafico{assi=0 uguale=1 xmin=-1.2 xmax=6.2 ymin=-3.8 ymax=1.7 riferimento="0.45,-2.3,0,1,x,y" linee="0,0 4,0" vettori="4,0,5.5,-3,F;4,0,4,-3;4,0,5.5,0" segmenti="4,-3,5.5,-3;5.5,0,5.5,-3" punti="0,0,pieno;4,0,pieno,P" etichette="-0.4,0.38,O;0.9,0.3,0,40 m;4.2,-2.35,−6 N;4.5,0.6,3 N" titolo="La componente vertical contribuye al momento de la fuerza. La componente horizontal es paralela a la palanca."}
:::

:::esempio{titolo="Momentos de sentido opuesto respecto de un mismo punto"}
Dos fuerzas descendentes actúan sobre una palanca horizontal. Una fuerza de $12\,\mathrm{N}$ actúa $0{,}30\,\mathrm{m}$ a la izquierda del pivote. Una fuerza de $8\,\mathrm{N}$ actúa $0{,}45\,\mathrm{m}$ a la derecha. Para la primera fuerza, $r_x<0$ y $F_y<0$, y, por tanto, su momento es positivo e igual a $3{,}6\,\mathrm{N\,m}$. Para la segunda fuerza, $r_x>0$ y $F_y<0$, y, por tanto, su momento es negativo e igual a $-3{,}6\,\mathrm{N\,m}$. Los dos momentos se cancelan alrededor del pivote. Sin embargo, las fuerzas apuntan en la misma dirección por lo que la fuerza vertical neta es $20\,\mathrm{N}$ hacia abajo. El equilibrio de momentos y el equilibrio de fuerzas describen efectos distintos y se comprueban mediante ecuaciones diferentes.
:::

:::osservazione{titolo="Elección del punto respecto al que se calcula el momento de una fuerza"}
La misma fuerza puede producir diferentes momentos sobre diferentes puntos. Una fuerza descendente que actúa a la derecha de un pivote produce un momento en sentido horario alrededor del pivote. Su momento respecto al punto de aplicación es cero porque el vector de posición es cero. Si el punto elegido se encuentra en la misma recta vertical que la fuerza, el brazo de momento es de nuevo cero. La elección del punto es, por tanto, parte del problema, incluso cuando la fuerza y su punto de aplicación ya son conocidos.
:::
