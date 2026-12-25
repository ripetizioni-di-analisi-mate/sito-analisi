---
titolo: "Líneas de influencia"
sommario: "Variación de una reacción de apoyo, del esfuerzo cortante o del momento flector cuando una carga se desplaza a lo largo de una viga. Construcción de la línea de influencia mediante el equilibrio o el principio de Müller-Breslau y cálculo de los efectos máximos y mínimos de las cargas móviles."
---

## Carga móvil y línea de influencia

Las cargas en capítulos anteriores tenían posiciones fijas. Aquí la carga se mueve, y estudiamos cómo cambia una respuesta específica con su posición.

:::definizione{#carico-unitario-viaggiante titolo="Carga unitaria móvil"}
Considerar una fuerza vertical descendente de magnitud $1$ en la coordenada $\xi$ en una viga horizontal. La coordenada $\xi$ se mide a lo largo del eje $x$ de la viga y puede tomar cualquier valor entre sus extremos, de ahí el nombre de **carga unitaria móvil**. Representa una carga que cambia de posición, como un vehículo en un puente, un carro de grúa que se mueve a lo largo de su pista o una multitud en una pasarela.

Trate la carga unitaria como si no tuviera dimensiones. Su respuesta es entonces adimensional para las fuerzas (reacciones y cizallas) y tiene dimensiones de longitud, en $\mathrm{m}$, por momentos. Multiplicar por una magnitud de carga real en $\mathrm{kN}$ da $\mathrm{kN}$ y $\mathrm{kN\,m}$, respectivamente.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2.5 0,0,-1.5,1" quote="A,2.5 0,ξ,1;A,B,L,1.6" titolo="Viga simplemente apoyada de la envergadura $L$ con la carga de la unidad móvil en $\xi$"}
:::

:::definizione{#linea-di-influenza titolo="Línea de influencia"}
Sea $X$ una respuesta de una estructura isostática, tal como una reacción de apoyo, esfuerzo cortante $T$ o momento flector $M$ en una sección fija $S$. La **línea de influencia** para $X$ es la función
$$
\eta_X(\xi) = \text{valor de } X \text{ cuando sobre la estructura solo actúa la carga unitaria en } \xi .
$$
Su gráfico, también llamado la línea de influencia, se dibuja a lo largo del eje de la viga, con ordenadas positivas por encima del eje y negativas por debajo. La ordenada $\eta_X(\xi)$ da el valor de $X$ cuando la carga unitaria está en $\xi$. Así, una carga puntual $P$ en $\xi$ produce la respuesta $P\,\eta_X(\xi)$, como se deduce del teorema para evaluar una respuesta a partir de su línea de influencia.

Para la viga simplemente apoyada mostrada, con un apoyo articulado en $A$ y un apoyo móvil en $B$, tomar momentos respecto a $A$ con la carga en $\xi$ da $V_B\,L - 1 \cdot \xi = 0$, por lo que
$$
\eta_{V_B}(\xi) = \frac{\xi}{L} .
$$
La reacción del apoyo móvil es cero cuando la carga está directamente sobre el apoyo articulado. Aumenta linealmente y alcanza $1$ cuando la carga está sobre el apoyo móvil.
:::

:::attenzione
Una línea de influencia y una fuerza interna o diagrama de momento describen diferentes funciones. En el diagrama, la carga permanece fija y la sección varía. En la línea de influencia, la sección permanece fija y la carga se mueve. Para la viga simplemente apoyada con $L = 6\,\mathrm{m}$ y la sección $S$ en $x = 2\,\mathrm{m}$, la línea de influencia para el cortante en $S$ tiene el valor en $\xi = 4\,\mathrm{m}$ dado por
$$
\eta_{T}(4) = \frac{1}{3} ,
$$
mientras que el diagrama de cortante producido por una carga unitaria fijada en $x = 2\,\mathrm{m}$, evaluada en la sección $x = 4\,\mathrm{m}$, da $-\dfrac{1}{3}$.
:::

## Método de equilibrio

La forma más directa de obtener una línea de influencia es aplicar equilibrio con la carga en una posición general, dejando $\xi$ como parámetro.

::::teorema{#linee-lineari-a-tratti titolo="Líneas de influencia de vigas isostáticas"}
Consideremos una viga horizontal isostática compuesta por uno o más cuerpos rígidos unidos por rótulas, con restricciones bilaterales sin fricción. Sea $X$ una reacción de apoyo o la resultante interno $M$ ó $T$ en una sección $S$ con coordenadas $s$. Entonces

- $\eta_X$ es lineal en cada intervalo durante el cual la carga permanece en el mismo cuerpo y en el mismo lado de $S$;
- $\eta_X$ es continua, excepto $\eta_T$, que tiene un salto a $\xi = s$ de magnitud $1$:
$$
\lim_{\xi \to s^+} \eta_T(\xi) - \lim_{\xi \to s^-} \eta_T(\xi) = 1 .
$$

Una línea de influencia es por tanto lineal por partes. Para dibujarlo, es suficiente encontrar las ordenadas donde cambia su pendiente: los extremos, los apoyos, las rótulas internas y la sección $S$.

:::dimostrazione
La posición de carga entra en las ecuaciones de equilibrio solo como un término lineal.

Escribir el equilibrio para cada cuerpo con la carga unitaria en $\xi$ en el cuerpo $k$. Las incógnitas son las reacciones de apoyo y las fuerzas articulares articuladas internas. Sus coeficientes dependen solo de la geometría, y la matriz del sistema es invertible porque la estructura es isostática. Los lados de la derecha se anulan excepto los del cuerpo $k$: $-1$ en equilibrio de fuerza vertical y $-(\xi - x_k)$ en equilibrio de momentos respecto a un punto $x_k$ en ese cuerpo. El vector del lado derecho es por tanto una función afín de $\xi$ mientras la carga permanece en el cuerpo $k$, y, por tanto, la solución es también afín.

Cuando la carga actúa en una rótula interna, el sistema de fuerza externa en toda la estructura es el mismo si la carga se asigna al cuerpo izquierdo o al cuerpo derecho. Las reacciones de apoyo, por tanto, están de acuerdo, y, por tanto, sus líneas de influencia son continuas incluso en las rótulas.

Hallar el momento y cortante en $S$ desde el equilibrio de la porción a la izquierda de $S$. Incluyen las reacciones en esa porción, que son funciones afines de $\xi$, y una contribución de carga solo para $\xi < s$: $-(s - \xi)$ al momento y $-1$ al cortante. El término $-(s - \xi)$ se anula para $\xi = s$, y, por tanto, $\eta_M$ es continuo. El término $-1$ está presente para $\xi < s$ y ausente para $\xi > s$, y, por tanto, $\eta_T$ tiene un salto ascendente en $S$ de magnitud $1$.
:::
::::

:::esempio{titolo="Reacciones de una viga biapoyada"}
Para una viga simplemente apoyada del tramo $L$ con un apoyo articulado en $A$ y un apoyo móvil en $B$, la carga unitaria en $\xi$ actúa verticalmente, y, por tanto, $H_A = 0$. Las ecuaciones para el equilibrio de fuerza vertical y el equilibrio de momentos respecto a $A$ son
$$
\begin{cases}
V_A + V_B - 1 = 0 \\
V_B\,L - 1 \cdot \xi = 0
\end{cases}
$$
y dar
$$
\eta_{V_A}(\xi) = \frac{L - \xi}{L} ,
\qquad
\eta_{V_B}(\xi) = \frac{\xi}{L} .
$$
Ambas líneas son segmentos rectos: $\eta_{V_A}$ disminuye de $1$ en $A$ a $0$ en $B$, mientras que $\eta_{V_B}$ aumenta de $0$ a $1$. En cada posición de carga su suma es $1$, como lo requiere el equilibrio de fuerza vertical.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,(1/6)*s" segni=1 titolo="Línea de influencia para $V_B$ en una viga simplemente apoyada con $L = 6\,\mathrm{m}$, dada por $\eta_{V_B}(\xi) = \dfrac{\xi}{6}$"}
:::

## Momento y cortante en una sección de una viga biapoyada

Usar la convención de signos del capítulo sobre fuerzas internas y momentos: $M > 0$ cuando las fibras inferiores están a tracción, y $T > 0$ cuando el cortante tiende a girar el elemento de viga en sentido horario.

::::teorema{#linee-trave-appoggiata titolo="Líneas de influencia para M y T en una viga biapoyada"}
Considérese una viga simplemente apoyada del tramo $L$ con un apoyo articulado en $A$ ($x = 0$) y un apoyo móvil en $B$ ($x = L$). Sea $S$ la sección en la coordenada $a$, con $0 < a < L$ y $b = L - a$. Entonces
$$
\eta_M(\xi) =
\begin{cases}
\dfrac{b}{L}\,\xi & \text{si } 0 \le \xi \le a \\[8pt]
\dfrac{a}{L}\,(L - \xi) & \text{si } a \le \xi \le L
\end{cases}
\qquad
\eta_T(\xi) =
\begin{cases}
-\dfrac{\xi}{L} & \text{si } 0 \le \xi < a \\[8pt]
\dfrac{L - \xi}{L} & \text{si } a < \xi \le L
\end{cases}
$$
La línea de influencia de momento es un triángulo con su pico en la sección y la ordenada máxima $\eta_M(a) = \dfrac{ab}{L}$. La línea de influencia de cizallamiento consiste en dos segmentos paralelos de pendiente $-\dfrac{1}{L}$, con ordenadas que cambian de $-\dfrac{a}{L}$ a $\dfrac{b}{L}$ a través de un salto de $1$ en $S$. Para $L = 6\,\mathrm{m}$ y $a = 2\,\mathrm{m}$ la ordenada máxima de $\eta_M$ es $\dfrac{2 \cdot 4}{6} = \dfrac{4}{3}\,\mathrm{m}$, y $\eta_T$ saltos de $-\dfrac{1}{3}$ a $\dfrac{2}{3}$.

:::dimostrazione
Tomar la porción que *no* contiene la carga en equilibrio, dado que lleva solo una reacción de apoyo.

Si la carga está a la derecha de $S$ ($\xi > a$), las únicas fuerzas y momentos en la porción $AS$ son la reacción $V_A = \dfrac{L - \xi}{L}$ y las resultantes internas en $S$. Tomando momentos respecto a $S$ y sumando fuerzas verticales da
$$
M = V_A\,a = \frac{a}{L}\,(L - \xi) ,
\qquad
T = V_A = \frac{L - \xi}{L} ,
$$
dado que el cortante positivo actúa hacia abajo en la porción izquierda. Si la carga está a la izquierda de $S$ ($\xi < a$), considere la porción $SB$, que lleva solo $V_B = \dfrac{\xi}{L}$ y los resultados internos en $S$. En la parte derecha, el cortante positivo actúa hacia arriba, por lo que
$$
M = V_B\,b = \frac{b}{L}\,\xi ,
\qquad
T + V_B = 0 \;\Longrightarrow\; T = -\frac{\xi}{L} .
$$
En $\xi = a$, ambas expresiones para el momento dan $\dfrac{ab}{L}$, mientras que las expresiones de cortante difieren en $\dfrac{L - a}{L} + \dfrac{a}{L} = 1$.
:::
::::

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,(2/3)*s;2,0,6,0,4/3+(-1/3)*s" segni=1 titolo="Línea de influencia de momento en $S$ ($\mathrm{m}$), con $L = 6\,\mathrm{m}$ y $a = 2\,\mathrm{m}$. La ordenada máxima es $\dfrac{ab}{L} = \dfrac{4}{3}$"}

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,(-1/6)*s;2,0,6,0,2/3+(-1/6)*s" segni=1 titolo="La línea de influencia de corte en $S$, con $L = 6\,\mathrm{m}$ y $a = 2\,\mathrm{m}$. El salto de $1$ toma la ordenada de $-\dfrac{1}{3}$ a $\dfrac{2}{3}$"}

:::osservazione{#costruzione-grafica titolo="Construcción gráfica de las líneas de influencia M y T"}
Extienda la rama derecha de $\eta_M$ hasta la vertical que pasa por $A$. Se encuentra con esta vertical en la ordenada $a$. De manera similar, la extensión de la rama izquierda a la vertical que pasa por $B$ da ordenada $b$. Para dibujar la línea de influencia del momento, marque la ordenada $a$ en la vertical que pasa por $A$ y la ordenada $b$ en la vertical que pasa por $B$. Une cada punto al apoyo opuesto y retiene la parte de cada segmento hasta la vertical que pasa por $S$. Los segmentos se encuentran en el pico, de la ordenada $\dfrac{ab}{L}$. Igualmente, las dos ramas de $\eta_T$ están situadas sobre las líneas $\eta = -\dfrac{\xi}{L}$ y $\eta = \dfrac{L - \xi}{L}$, que pasan a través de los apoyos, con las ordenadas $-1$ en $B$ y $1$ en $A$.
:::

## Vigas con tramos en voladizo y vigas en ménsula

:::osservazione{#travi-con-sbalzi titolo="Vigas con voladizos"}
En una viga con uno o dos salientes, una carga sobre un saliente actúa sobre el mismo cuerpo rígido que una carga dentro del tramo. Por el teorema para haces isostáticos, las expresiones encontradas para $\xi$ entre los apoyos se aplican también en los salientes. Las líneas de influencia para las reacciones y para $M$ y $T$ en una sección dentro del tramo se extienden por tanto en líneas rectas más allá de los apoyos.

Consideremos una viga con un apoyo articulado en $A$ ($x = 0$), un apoyo móvil en $B$ ($x = 6\,\mathrm{m}$), y un saliente $BC$ de longitud $2\,\mathrm{m}$. La ordenada de $\eta_{V_A} = \dfrac{6 - \xi}{6}$ es $-\dfrac{1}{3}$ con la carga en $C$, y la de $\eta_{V_B} = \dfrac{\xi}{6}$ es $\dfrac{4}{3}$. Una carga sobre el voladizo tiende a elevar la viga en $A$, y, por tanto, ese apoyo también debe restringir el movimiento hacia arriba. Por eso se asumen restricciones bilaterales.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,1+(-1/6)*s;6,0,8,0,(-1/6)*s" segni=1 titolo="Línea de influencia de $V_A$ en una viga con voladizo. La ordenada es negativa, $-\dfrac{1}{3}$, cuando la carga se sitúa en $C$"}
:::

:::teorema{#sezione-sullo-sbalzo titolo="Sección de un tramo en voladizo o de una ménsula"}
Sea $S$ una sección en la coordenada $s$ en un voladizo a derechas o un voladizo fijo a la izquierda, con el extremo derecho libre. Entonces
$$
\eta_M(\xi) =
\begin{cases}
0 & \text{si } \xi < s \\
-(\xi - s) & \text{si } \xi > s
\end{cases}
\qquad
\eta_T(\xi) =
\begin{cases}
0 & \text{si } \xi < s \\
1 & \text{si } \xi > s
\end{cases}
$$
Esto se deduce del equilibrio de la porción libre a la derecha de $S$. Si la carga se encuentra fuera de esta porción, las resultantes internas en $S$ son cero. Si la carga está en $\xi > s$ en la porción, el equilibrio de momentos respecto a $S$ da $M = -1 \cdot (\xi - s)$ y el equilibrio vertical da $T - 1 = 0$. Para la viga sobresaliente que se acaba de considerar, la sección $D$ en $x = 7\,\mathrm{m}$ da $\eta_M = -1\,\mathrm{m}$ cuando la carga está en $C$. Las cargas en el tramo $AB$ no afectan a las resultantes internas en el voladizo.
:::

:::esempio{titolo="Voladizo"}
Para un voladizo de longitud $L$, empotrado en $A$ ($x = 0$) y libre a la derecha, el equilibrio con la carga en $\xi$ da
$$
\begin{cases}
V_A - 1 = 0 \\
M_A - 1 \cdot \xi = 0
\end{cases}
$$
Por tanto, $\eta_{V_A}(\xi) = 1$ y $\eta_{M_A}(\xi) = \xi$, con $M_A$ en sentido antihorario. El momento de reacción final fijo aumenta linealmente con la distancia desde la carga hasta el apoyo. Para la sección $S$ en $x = 1{,}5\,\mathrm{m}$ en un voladizo de longitud $4\,\mathrm{m}$, el resultado para una sección en un voladizo da la línea mostrada, con la ordenada $-2{,}5\,\mathrm{m}$ en el extremo libre.

::struttura{nodi="A,0,0;S,1.5,0;B,4,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,1.5,0,0;1.5,0,4,0,(-1)*s" segni=1 titolo="Línea de influencia de momento en $S$ para un voladizo de longitud $4\,\mathrm{m}$, con $S$ a una distancia $1{,}5\,\mathrm{m}$ del apoyo ($\mathrm{m}$) sujeto"}
:::

## Método cinemático y principio de Müller-Breslau

El método de equilibrio requiere una ecuación para cada segmento. El principio del trabajo virtual da la forma de toda la línea de influencia en una sola construcción.

:::richiamo{titolo="Principio del trabajo virtual"}
Supuestos: un sistema de cuerpos rígidos con restricciones bilaterales sin fricción y desplazamientos virtuales infinitesimales compatibles con las restricciones.

El sistema está en equilibrio si y solo si las fuerzas aplicadas hacen cero trabajo virtual para cada desplazamiento virtual compatible. Véase el capítulo sobre el principio del trabajo virtual.
:::

:::definizione{#sconnessione-e-spostamento-coniugato titolo="Liberación de un vínculo y su desplazamiento conjugado"}
Para determinar $X$ por trabajo virtual, libere la restricción que proporciona $X$ y trate $X$ como una fuerza generalizada aplicada. El **desplazamiento conjugado** $\delta_X$ es la cantidad cinemática para la cual el trabajo virtual de $X$ es $X\,\delta_X$.

- Para la reacción vertical $V$ en un apoyo, retire la restricción vertical. Entonces $\delta_X$ es el desplazamiento vertical del punto, positivo hacia arriba.
- Para el momento de reacción $M_A$ en un empotramiento, sustituir el apoyo por un apoyo articulado. Entonces $\delta_X$ es la rotación $\varphi$ del cuerpo en $A$, positiva en sentido antihorario.
- Para el momento $M$ de flexión en $S$, introducir una rótula en $S$. Entonces $\delta_X = \Delta\varphi = \varphi_s - \varphi_d$, la rotación del segmento izquierdo menos la rotación del segmento derecho.
- Para el cortante $T$ en $S$, introducir en $S$ un vínculo de bielas paralelas con sus enlaces paralelos al eje de viga. Esto permite solamente un deslizamiento vertical relativo. Entonces $\delta_X = \Delta v = v_d - v_s$, el desplazamiento vertical del segmento derecho menos el del segmento izquierdo.

Las signos siguen de las convenciones para $M$ y $T$. Un momento positivo actúa en sentido antihorario en el segmento izquierdo y en sentido horario en el derecho, y, por tanto, su trabajo es $M\,\varphi_s - M\,\varphi_d$. El cortante positivo actúa hacia abajo en el segmento izquierdo y hacia arriba a la derecha, y, por tanto, su trabajo es $-T\,v_s + T\,v_d$.
:::

::::teorema{#teorema-di-muller-breslau titolo="principio de Müller-Breslau"}
Sea $X$ una reacción de apoyo o el valor de $M$ ó $T$ en una sección $S$ de una viga isostática compuesta por cuerpos rígidos con restricciones bilaterales sin fricción. Hacer la liberación correspondiente a $X$ y considerar el movimiento infinitesimal del mecanismo resultante para el cual el desplazamiento conjugado es $\delta_X = 1$. Entonces
$$
\eta_X(\xi) = v(\xi) ,
$$
donde $v(\xi)$ es el desplazamiento vertical, positivo hacia arriba, del punto en la viga en la coordenada $\xi$. En otras palabras, la línea de influencia para $X$ es el diagrama de desplazamiento vertical del mecanismo bajo un desplazamiento conjugado unitario.

:::dimostrazione
Aplicar el principio de trabajo virtual a la estructura liberada, tomando el movimiento infinitesimal del mecanismo como su desplazamiento virtual.

Dado que la estructura es isostática, la eliminación de la restricción escalar que proporciona $X$ proporciona un mecanismo con un grado de libertad. Sus posibles movimientos infinitesimales son todos proporcionales. Elije el que $\delta_X = 1$. Con la carga unitaria en $\xi$, la estructura original está en equilibrio. Si la estructura liberada lleva la carga y la fuerza generalizada $X$ como una fuerza aplicada, permanece en equilibrio con las mismas reacciones en las restricciones restantes. Su movimiento es compatible con estas restricciones sin fricción, y, por tanto, sus reacciones no funcionan. La carga unitaria se dirige hacia abajo y, por tanto, hace el trabajo $-1 \cdot v(\xi)$. Por el principio del trabajo virtual,
$$
X \cdot 1 - 1 \cdot v(\xi) = 0 ,
$$
$X = v(\xi)$. Por definición, el valor de $X$ con la carga unitaria en $\xi$ es $\eta_X(\xi)$, y, por tanto, $\eta_X(\xi) = v(\xi)$.
:::
::::

:::osservazione{#forma-della-linea-di-influenza titolo="Forma de la línea de influencia a partir del mecanismo"}
Cada cuerpo del mecanismo gira alrededor de su centro instantáneo con relación al suelo, y, por tanto, su desplazamiento vertical es $v = \varphi\,(x - x_C)$, donde $x_C$ es la coordenada horizontal de ese centro. Las siguientes propiedades permiten dibujar directamente la línea de influencia:

- en cada cuerpo rígido la línea es recta, con una pendiente igual a su rotación $\varphi$;
- la línea es cero en los apoyos articulados y apoyos móviles fijos restantes, que sirven como centros de rotación, y tiene pendiente cero a lo largo del segmento fijo;
- en la sección en la que se busca $M$, la línea tiene una esquina, con una diferencia de pendiente de $1$;
- en la sección en la que se busca $T$, las dos ramas son paralelas porque el vínculo de bielas paralelas impide la rotación relativa, y la línea salta en $1$.

Las ordenadas se pueden encontrar a partir de las rotaciones de los cuerpos, o aplicando el método de equilibrio en un punto en cada segmento.
:::

:::esempio{titolo="Momento en una sección de una viga simplemente apoyada"}
Para obtener el momento en $S$ ($x = a$) en la viga simplemente apoyada, introduzca una rótula en $S$. El segmento $AS$ gira alrededor de $A$ a $\varphi_1$, mientras que el segmento $SB$ gira alrededor de $B$ a $\varphi_2$. Los desplazamientos de los dos segmentos deben coincidir en $S$. Las condiciones que deben cumplirse conjuntamente son
$$
\begin{cases}
\varphi_1\,a = \varphi_2\,(a - L) \\
\varphi_1 - \varphi_2 = 1
\end{cases}
$$
Dando $\varphi_1 = \dfrac{b}{L}$ y $\varphi_2 = -\dfrac{a}{L}$. El desplazamiento de $S$ es $v(a) = \varphi_1\,a = \dfrac{ab}{L}$, de acuerdo con la ordenada encontrada por el equilibrio. La figura muestra el mecanismo para $L = 6\,\mathrm{m}$ y $a = 2\,\mathrm{m}$. La configuración desplazada, dibujada con trazos, coincide con la línea de influencia de momento en $S$.

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-S;S-B" cerniere="S" vincoli="A,cerniera;B,carrello" tratteggi="0,0 2,1.3333 6,0" punti="2,1.3333,S',pieno" etichette="0.9,1.05,φ_1;4.3,1.05,φ_2" titolo="Mecanismo con una articulación en $S$ y rotación relativa $\varphi_1 - \varphi_2 = 1$. El desplazamiento de $S$ es $\dfrac{ab}{L} = \dfrac{4}{3}\,\mathrm{m}$"}
:::

## Vigas Gerber

Los cuerpos en una viga Gerber están dispuestos en secuencia. El segmento de apoyo está conectado al suelo por apoyos determinados estáticamente, y el segmento suspendido descansa sobre él en una rótula interna. El principio de Müller-Breslau proporciona directamente la forma de sus líneas de influencia.

:::teorema{#linee-trave-gerber titolo="Líneas de influencia para vigas Gerber"}
Consideremos una viga Gerber compuesta de un tramo de apoyo y un tramo suspendido unidos en el nudo $C$ articulado interna. Entonces

- la línea de influencia para una respuesta del tramo suspendido (una de sus reacciones, o $M$ o $T$ en una de sus secciones) es cero a lo largo del tramo de apoyo;
- sobre el tramo suspendido, la línea de influencia para una respuesta del tramo de apoyo es el segmento recto desde la ordenada en $C$ a cero en el apoyo de tierra del tramo suspendido.

Esto se deduce del principio de Müller-Breslau. Una liberación en el tramo suspendido deja el tramo de apoyo sobre sus apoyos determinados estáticamente, y, por tanto, permanece en reposo y la línea de influencia es cero sobre él. Una liberación en el tramo de apoyo deja el tramo suspendido articulado en $C$ y soportado en el suelo. El tramo suspendido gira por tanto alrededor de su apoyo de tierra, y su línea de influencia es recta y llega a cero allí.
:::

:::esempio{titolo="Viga de Gerber con un tramo suspendido"}
En la viga mostrada, el tramo de apoyo $AC$ tiene un apoyo articulado en $A$, un apoyo móvil en $B$ y un saliente $BC$. El tramo suspendido $CD$ está conectado en $C$ y descansa sobre un apoyo móvil en $D$.

::struttura{nodi="A,0,0;B,6,0;C,8,0;D,12,0" aste="A-C;C-D" cerniere="C" vincoli="A,cerniera;B,carrello;D,carrello" quote="A,B,6 m;B,C,2 m;C,D,4 m" titolo="Viga Gerber con tramo de apoyo sobresaliente $AC$ y tramo suspendido $CD$"}

La reacción $V_D$ pertenece al tramo suspendido. La retirada del apoyo móvil en $D$ deja $AC$ estacionario, mientras que $CD$ gira alrededor de $C$. Con $v(D) = 1$, el resultado es $\eta_{V_D} = 0$ en $AC$ y $\eta_{V_D} = \dfrac{\xi - 8}{4}$ en $CD$.

El momento flector en $B$ pertenece al tramo de apoyo. Cuando se introduce una rótula en $B$, el segmento $AB$ permanece estacionario porque tiene un apoyo articulado en $A$ y un apoyo móvil en $B$. El segmento $BC$ gira alrededor de $B$ a $\varphi_d = -1$ porque $\varphi_s - \varphi_d = 1$ y $\varphi_s = 0$. El tramo $CD$ gira alrededor de $D$. El desplazamiento de $C$ es $v(C) = -1 \cdot 2 = -2\,\mathrm{m}$, por lo que
$$
\eta_{M_B}(\xi) =
\begin{cases}
0 & \text{si } 0 \le \xi \le 6 \\
-(\xi - 6) & \text{si } 6 \le \xi \le 8 \\
-\dfrac{12 - \xi}{2} & \text{si } 8 \le \xi \le 12
\end{cases}
$$
Una comprobación de equilibrio con la carga en $C$ es directa. La carga actúa sobre el voladizo a una distancia $2\,\mathrm{m}$ de $B$, dando $M_B = -2\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0;C,8,0;D,12,0" aste="A-C;C-D" cerniere="C" vincoli="A,cerniera;B,carrello;D,carrello" diagramma="0,0,6,0,0;6,0,8,0,(-1)*s;8,0,12,0,-2+(1/2)*s" segni=1 titolo="Línea de influencia de momento en $B$ ($\mathrm{m}$), cero en $AB$ y en su mínimo en $C$, con ordenadas $-2$"}
:::

## Evaluación de respuestas a cargas especificadas utilizando líneas de influencia

:::richiamo{titolo="Integral definida"}
Suposición: $f$ es continua a trozos en $[c, d]$.

Declaración: la integral $\displaystyle\int_c^d f(\xi)\,d\xi$ es igual al área firmada entre el gráfico de $f$ y el eje, positivo donde $f > 0$ y negativo donde $f < 0$. Véase el capítulo sobre integrales definidas en Análisis Matemático 1.
:::

::::teorema{#valore-con-la-linea-di-influenza titolo="Evaluar una respuesta desde su línea de influencia"}
Sea $\eta_X$ la línea de influencia para una respuesta $X$ de una viga isostática. Si las cargas $P_1, \dots, P_n$ de punto descendente actúan en las coordenadas $\xi_1, \dots, \xi_n$ y una carga $q(\xi)$ distribuida hacia abajo actúa sobre el intervalo $[c, d]$, entonces
$$
X = \sum_{i=1}^{n} P_i\,\eta_X(\xi_i) + \int_c^d q(\xi)\,\eta_X(\xi)\,d\xi .
$$
Para una carga uniforme $q$, la integral es $q\,\mathcal{A}$, donde $\mathcal{A}$ es el área firmada bajo la línea de influencia sobre el intervalo cargado. Un par $\mathcal{M}$ en sentido antihorario aplicado en $\xi_0$ contribuye $-\mathcal{M}\,\eta_X'(\xi_0)$, donde $\eta_X'$ es la pendiente de la línea de influencia en $\xi_0$.

:::dimostrazione
Aplicar el principio de los trabajos virtuales al mecanismo del principio de Müller-Breslau, con $\delta_X = 1$ y desplazamientos $v(\xi) = \eta_X(\xi)$. La fuerza descendente $P_i$ funciona $-P_i\,\eta_X(\xi_i)$. La carga distribuida consiste en fuerzas elementales $q(\xi)\,d\xi$, cuyo trabajo total es $-\displaystyle\int_c^d q(\xi)\,\eta_X(\xi)\,d\xi$. La par trabaja $\mathcal{M}\,\varphi(\xi_0)$, donde la rotación del cuerpo sobre el que actúa es la pendiente $\varphi(\xi_0) = \eta_X'(\xi_0)$. El trabajo total es cero, así que
$$
X - \sum_{i=1}^{n} P_i\,\eta_X(\xi_i) - \int_c^d q(\xi)\,\eta_X(\xi)\,d\xi + \mathcal{M}\,\eta_X'(\xi_0) = 0 ,
$$
como se requiera.
:::
::::

:::esempio{titolo="Momento en una sección bajo una carga puntual y una carga uniforme"}
Una viga simplemente apoyada con $L = 6\,\mathrm{m}$ lleva una carga puntual $P = 12\,\mathrm{kN}$ en $\xi = 4\,\mathrm{m}$ y una carga uniforme $q = 3\,\mathrm{kN/m}$ sobre todo el tramo. Para la sección $S$ en $x = 2\,\mathrm{m}$, la línea de influencia de momento tiene un pico $\dfrac{4}{3}\,\mathrm{m}$, una ordenada $\eta_M(4) = \dfrac{2}{6}\,(6 - 4) = \dfrac{2}{3}\,\mathrm{m}$ y un área $\mathcal{A} = \dfrac{1}{2} \cdot 6 \cdot \dfrac{4}{3} = 4\,\mathrm{m^2}$. Por tanto
$$
M_S = 12 \cdot \frac{2}{3} + 3 \cdot 4 = 8 + 12 = 20\,\mathrm{kN\,m} .
$$
El equilibrio directo da $V_A = 12 \cdot \dfrac{2}{6} + 3 \cdot 3 = 13\,\mathrm{kN}$ y $M_S = 13 \cdot 2 - 3 \cdot 2 \cdot 1 = 20\,\mathrm{kN\,m}$, el mismo resultado.
:::

## Posiciones críticas de las cargas en movimiento

El diseño de un puente o una grúa requiere los valores más altos y menos de una respuesta a medida que las cargas se mueven. Las líneas de influencia las determinan sin probar cada posición de carga posible.

:::teorema{#posizione-piu-sfavorevole titolo="Carga puntual y carga distribuida de longitud variable"}
Sea $\eta_X$ la línea de influencia para $X$, con un máximo de $\eta_{\max}$ y un mínimo de $\eta_{\min}$.

- Una fuerza móvil $P$ produce la respuesta máxima $P\,\eta_{\max}$ en la ordenada máxima y la respuesta mínima $P\,\eta_{\min}$ en la ordenada mínima.
- Una carga uniforme $q$ de longitud variable puede cubrir cualquier combinación de segmentos de vigaes. Produce el máximo $q\,\mathcal{A}^+$ cuando ocupa precisamente las partes donde $\eta_X > 0$ y el mínimo $q\,\mathcal{A}^-$ cuando ocupa precisamente las donde $\eta_X < 0$. Las cantidades $\mathcal{A}^+$ y $\mathcal{A}^-$ son las áreas firmadas positivas y negativas bajo la línea de influencia.

Esto se deduce de la fórmula para la respuesta usando una línea de influencia. Cada porción cargada contribuye a $X$ una cantidad $q\displaystyle\int \eta_X\,d\xi$, positiva donde $\eta_X > 0$ y negativa donde $\eta_X < 0$. Una carga de modelos de longitud variable aglomera o nieve, que puede cubrir cualquier parte de una estructura. Para una viga sobresaliente con la sección $S$ en el tramo principal, la carga del tramo por sí sola maximiza el momento, mientras que la carga solo lo minimiza el voladizo.
:::

:::richiamo{titolo="Teorema fundamental del cálculo"}
Supuestos: $f$ es continuo en un intervalo $I$ y $c \in I$.

Declaracion: la funcion $F(z) = \displaystyle\int_c^z f(\xi)\,d\xi$ es diferenciable en $I$ y $F'(z) = f(z)$. Véase el capítulo sobre integrales definidas en Análisis Matemático 1.
:::

::::teorema{#carico-di-lunghezza-assegnata titolo="Carga distribuida de longitud especificada"}
Sea $\eta_X$ continuo. Una carga uniforme $q$ de longitud prescrita $c$ cubre el intervalo $[z, z + c]$ y se mueve a lo largo de la viga a medida que varía $z$. La respuesta
$$
X(z) = q \int_z^{z + c} \eta_X(\xi)\,d\xi
$$
es estacionario cuando las ordenadas de la línea de influencia en los dos extremos de la carga son iguales, $\eta_X(z) = \eta_X(z + c)$. Si la línea de influencia es triangular y $c$ es menor que la longitud de su base, el máximo se produce en la posición única que da ordenadas de extremo iguales, con el intervalo cargado a horcajadas sobre el pico.

:::dimostrazione
Escribir $X(z) = q\,\big(F(z + c) - F(z)\big)$, donde $F$ es una antiderivada de $\eta_X$. Por el teorema fundamental del cálculo,
$$
X'(z) = q\,\big(\eta_X(z + c) - \eta_X(z)\big) ,
$$
que se anula si y solo si las ordenadas en los extremos son iguales. Para una línea triangular, mientras la carga descansa completamente sobre la rama ascendente, $\eta_X(z + c) > \eta_X(z)$ y $X$ aumenta. Cuando se encuentra completamente en la rama descendente, $X$ disminuye. Cuando la carga se extiende sobre el pico, $\eta_X(z)$ aumenta y $\eta_X(z + c)$ disminuye a medida que $z$ aumenta. Así, $X'$ cambia el signo una sola vez, de positivo a negativo, y el punto estacionario es el máximo.
:::
::::

:::esempio{titolo="Carga de longitud especificada en una viga biapoyada"}
Una viga simplemente apoyada con $L = 10\,\mathrm{m}$ lleva una carga $q = 8\,\mathrm{kN/m}$ de longitud $c = 5\,\mathrm{m}$. Para la sección $S$ en $x = 4\,\mathrm{m}$, la línea de influencia de momento tiene ramas $\eta = 0{,}6\,\xi$ y $\eta = 0{,}4\,(10 - \xi)$ y un pico $2{,}4\,\mathrm{m}$. Igualar las ordenadas finales da
$$
0{,}6\,z = 0{,}4\,(10 - z - 5) \quad\Longrightarrow\quad z = 2\,\mathrm{m} ,
$$
por lo que el intervalo cargado va de $2\,\mathrm{m}$ a $7\,\mathrm{m}$, con ordenadas de extremo iguales $1{,}2\,\mathrm{m}$. Una vertical a través de $S$ divide el área trapezoidal bajo la línea de influencia durante ese intervalo:
$$
\mathcal{A} = \frac{1{,}2 + 2{,}4}{2} \cdot 2 + \frac{2{,}4 + 1{,}2}{2} \cdot 3 = 3{,}6 + 5{,}4 = 9\,\mathrm{m^2} ,
$$
Por tanto, $M_{S,\max} = 8 \cdot 9 = 72\,\mathrm{kN\,m}$. Centrar la carga en la sección, de $1{,}5\,\mathrm{m}$ a $6{,}5\,\mathrm{m}$, daría $71\,\mathrm{kN\,m}$.

::grafico{f="min(0.6*x,0.4*(10-x))+0*sqrt(x*(10-x))" xmin=-0.5 xmax=10.8 ymin=-0.4 ymax=3 area="min(0.6*x,0.4*(10-x));0;2;7" segmenti="2,0,2,1.2;7,0,7,1.2;4,0,4,2.4" punti="4,2.4,pieno" etichette="4,2.7,2.4;2,1.5,1.2;7,1.5,1.2" nomi="ξ,η" titolo="Línea de influencia del momento en $S$ y posición de la carga de longitud $5\,\mathrm{m}$ que maximiza $M_S$. Las ordenadas en los extremos de la carga son iguales"}
:::

:::osservazione{#convoglio-di-carichi titolo="Tren de cargas móviles"}
Un **tren de carga** consiste en fuerzas puntuales $P_1, \dots, P_n$ a separaciones fijas, como para los ejes de un vehículo. Si $z$ es la posición de la primera fuerza y $d_i$ la distancia desde la primera a la $i$a fuerza, la respuesta es
$$
X(z) = \sum_{i=1}^{n} P_i\,\eta_X(z + d_i) .
$$
Cada término es lineal por partes en $z$, y, por tanto, $X(z)$ es también lineal por partes. Su máximo se produce en un punto final de uno de los segmentos lineales, cuando una fuerza está en una esquina de la línea de influencia o entra o sale de la viga. Para una línea triangular, pruebe cada fuerza en el pico. Dos fuerzas de $10\,\mathrm{kN}$ separadas $3\,\mathrm{m}$ sobre la viga simplemente apoyada en el ejemplo anterior dan $10 \cdot 2{,}4 + 10 \cdot 1{,}2 = 36\,\mathrm{kN\,m}$ cuando la primera fuerza está en $S$ y la segunda en $x = 7\,\mathrm{m}$, y $10 \cdot 0{,}6 + 10 \cdot 2{,}4 = 30\,\mathrm{kN\,m}$ cuando la segunda está en $S$ y la primera en $x = 1\,\mathrm{m}$. El máximo es $36\,\mathrm{kN\,m}$.
:::
