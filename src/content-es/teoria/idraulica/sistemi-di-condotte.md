---
titolo: "Sistemas de tuberías en serie, en paralelo y en red"
sommario: "Resistencia hidráulica de un ramal, tuberías en serie y en paralelo, tuberías equivalentes, extracción distribuida, problema de los tres depósitos, redes ramificadas y resolución de redes malladas por el método de Hardy Cross."
---

## Resistencia hidráulica de un ramal

Una red de tuberías consiste en secciones de tuberías conectadas en nodos. Cada sección se comporta como una tubería larga, y, por tanto, su comportamiento puede expresarse mediante un único coeficiente relacionado con la pérdida de carga al caudal.

:::richiamo{titolo="Pérdida de carga por fricción según Darcy–Weisbach"}
En un tubo circular de diámetro $D$ y longitud $L$ que lleva un caudal $Q$ constante, la pérdida de carga de fricción es
$$
\Delta H = \lambda\,\frac{L}{D}\,\frac{v^2}{2g} ,
\qquad
v = \frac{Q}{A} = \frac{4\,Q}{\pi D^2} ,
$$
con el factor de rozamiento de Darcy $\lambda$ leído del diagrama de Moody usando el número de Reynolds $Re = \dfrac{v D}{\nu}$ y la rugosidad relativa $\dfrac{\varepsilon}{D}$. Véase el capítulo sobre fricción y pérdidas menores de carga.
:::

:::richiamo{titolo="Modelo de tubería larga"}
Cuando un tubo es largo en comparación con su diámetro, las cargas de velocidad y las pérdidas menores son pequeñas en relación con las pérdidas por fricción y pueden descuidarse. La carga total es igual a la carga piezométrica, las líneas de energía e hidráulica coinciden, y la diferencia entre las elevaciones de superficie libre de dos depósitos es igual a la suma de las pérdidas por fricción. Vea el capítulo sobre tuberías largas y sistemas de bombeo.
:::

:::definizione{#resistenza-idraulica titolo="Resistencia hidráulica de un ramal"}
La **resistencia hidráulica** de una rama es el coeficiente $r$ en la expresión
$$
\Delta H = r\,Q^2 .
$$
Sustituyendo $v = \dfrac{4Q}{\pi D^2}$ en la ecuación de Darcy-Weisbach da
$$
r = \frac{8\,\lambda\,L}{g\,\pi^2 D^5} ,
$$
mientras que la ecuación de Gauckler-Strickler para un tubo circular completo con $R = \dfrac{D}{4}$ da
$$
r = \frac{10{,}29\,L}{k_s^2\,D^{\frac{16}{3}}} .
$$
La resistencia tiene dimensiones de $\mathrm{s^2/m^5}$ y depende solo de la geometría de la rama y la rugosidad. Para $\lambda = 0{,}022$, $L = 1000\,\mathrm{m}$ y $D = 0{,}300\,\mathrm{m}$, la resistencia es $r = 748\,\mathrm{s^2/m^5}$, y, por tanto, un caudal de $100\,\mathrm{L/s}$ produce la pérdida $\Delta H = 748 \cdot 0{,}100^2 = 7{,}48\,\mathrm{m}$. Este formulario se utiliza a lo largo del capítulo. Cada rama entra en el cálculo a través de su valor de $r$.
:::

:::osservazione{#ipotesi-del-capitolo titolo="Supuestos"}
Los siguientes resultados utilizan supuestos que deben ser revisados para cada sistema.

- El fluido es incompresible y el flujo es constante.
- Se aplica el modelo de tubería larga, y, por tanto, se descuidan las pérdidas menores y las cargas de velocidad.
- El factor de rozamiento $\lambda$ es constante dentro de cada rama.

La tercera suposición se mantiene para el flujo turbulento completamente rugoso, porque $\lambda$ depende entonces solo de la rugosidad relativa. Si $\lambda$ todavía depende de $Re$, la resistencia varía con el caudal, y la solución debe obtenerse iterativamente, actualizando $\lambda$ en cada paso.
:::

## Tuberías en serie

Dos ramas están en serie si todo el flujo que sale de la primera entra en la segunda. No se extrae ni se añade agua en la unión entre ellos.

::::teorema{#condotte-in-serie titolo="Resistencia de tuberías en serie"}
Se deben conectar $n$ ramas de resistencias $r_1, \dots, r_n$ en serie entre dos secciones extremas, sin retiradas en nodos intermedios. El caudal es entonces la misma en cada rama, y la pérdida total de carga es $\Delta H = r_{\mathrm{eq}}\,Q^2$, con
$$
r_{\mathrm{eq}} = \sum_{i=1}^{n} r_i .
$$

Toda la serie puede ser sustituida por una sola rama de resistencia $r_{\mathrm{eq}}$. Si se conoce la diferencia en las elevaciones del depósito, el caudal sigue directamente. Para dos secciones de tubería con $r_1 = 598{,}4\,\mathrm{s^2/m^5}$ y $r_2 = 1218\,\mathrm{s^2/m^5}$ que conectan depósitos con una diferencia de elevación $18\,\mathrm{m}$, el resultado es $Q = \sqrt{\dfrac{18}{1817}} = 0{,}0995\,\mathrm{m^3/s}$.

:::dimostrazione
La continuidad impone un caudal común, y el balance de energía agrega las pérdidas de carga individuales.

No hay retiradas en los nodos intermedios, y, por tanto, la continuidad da $Q_1 = Q_2 = \dots = Q_n = Q$.

Sean $H_0, H_1, \dots, H_n$ las cargas totales en secciones sucesivas. Entre cada par consecutivo, $H_{i-1} - H_i = r_i Q^2$. La adición de las $n$ ecuaciones cancela las cargas intermedias en pares y da
$$
\Delta H = H_0 - H_n = \sum_{i=1}^{n} r_i Q^2 = \Big(\sum_{i=1}^{n} r_i\Big) Q^2 .
$$
Comparando esta expresión con $\Delta H = r_{\mathrm{eq}} Q^2$, válida para cualquier $Q$, se demuestra el resultado.
:::
::::

::schema{nodi="A,3.5,17;N,15,12,-;V,28,0,-;P,30.5,20,-;Q,30.5,3,-" etichette="15.95,12.95,N;28.95,-0.95,V" condotte="A-N,0.7,tramo 1;N-V,0.6,tramo 2" acqua="0,13 3.5,13 3.5,20 0,20;26,-2 30.5,-2 30.5,3 26,3" solidi="0,12 3.5,12 3.5,13 0,13;26,-3 30.5,-3 30.5,-2 26,-2" pelo="0,3.5,20,aguas arriba;26,30.5,3,aguas abajo" piezometrica="3.5,20 15,14.07 28,3" quote="Q,P,18.00 m,1.2" titolo="Dos tuberías en serie: la línea piezométrica desciende de una superficie de depósito a la otra en dos pendientes diferentes"}

:::osservazione{#pendenza-della-piezometrica titolo="Lectura de la línea piezométrica"}
En el modelo de tubería larga, cada sección de tubería tiene un gradiente de energía $J_i = \dfrac{r_i Q^2}{L_i}$. La línea piezométrica es por tanto lineal a trozos, con un segmento recto para cada tubería y un cambio de pendiente en cada unión. La tubería más pequeña tiene el gradiente más grande y, por tanto, el segmento más empinado. Para obtener la carga piezométrica en un nodo intermedio, resta las pérdidas en todas las tuberías precedentes de la carga aguas arriba. La presión del nodo es $\dfrac{p}{\gamma} = h - z$, donde $z$ es la elevación de la línea central de la tubería.
:::

## Tuberías en paralelo

Dos ramas están en paralelo si comienzan en el mismo nodo y terminan en el mismo nodo.

::::teorema{#condotte-in-parallelo titolo="Resistencia de tuberías en paralelo"}
Dejemos que $n$ ramas con resistencias $r_1, \dots, r_n$ conecten los mismos dos nodos $M$ y $V$. Cada rama tiene entonces la misma pérdida de carga $\Delta H = h_M - h_V$, sus caudales se suman, y la resistencia equivalente es
$$
r_{\mathrm{eq}} = \frac{1}{\left(\displaystyle\sum_{i=1}^{n} \frac{1}{\sqrt{r_i}}\right)^{2}} .
$$

Este resultado permite que un grupo de ramas paralelas se represente como una rama única y predice el efecto de añadir una tubería en paralelo a una existente. Para dos ramas idénticas de resistencia $r$, el resultado es $r_{\mathrm{eq}} = \dfrac{r}{4}$, y, por tanto, el caudal se duplica para la misma diferencia de elevación.

:::dimostrazione
Cada nodo tiene una sola carga piezométrica. Todas las ramas que conectan los mismos dos nodos deben tener la misma pérdida de carga.

Sea $h_M$ y $h_V$ las cargas en los nodos, con $\Delta H = h_M - h_V > 0$. Por cada rama $\Delta H = r_i Q_i^2$, así
$$
Q_i = \sqrt{\frac{\Delta H}{r_i}} = \frac{\sqrt{\Delta H}}{\sqrt{r_i}} .
$$
La continuidad en el nodo $M$ da $Q = \sum_i Q_i$, por tanto
$$
Q = \sqrt{\Delta H}\,\sum_{i=1}^{n} \frac{1}{\sqrt{r_i}} .
$$
Cuadrando y resolviendo para $\Delta H$ da
$$
\Delta H = \frac{Q^2}{\left(\sum_i r_i^{-\frac{1}{2}}\right)^2} ,
$$
Comparado con $\Delta H = r_{\mathrm{eq}} Q^2$, el resultado es.
:::
::::

::schema{nodi="M,4,8;V,24,8,-;B,14,12,-;C,14,4,-" condotte="M-B-V,0.5,ramal 1;M-C-V,0.42,ramal 2" etichette="14,13.4,Q_1;14,2.4,Q_2;25.0,8.0,V" frecce="1,8,3.4,8,Q;24.6,8,27,8,Q" titolo="Dos ramas paralelas entre los nodos $M$ y $V$: sus pérdidas de carga son iguales y sus descargas se suman"}

:::osservazione{#ripartizione-parallelo titolo="Reparto del caudal entre ramales en paralelo"}
Las relaciones $Q_i = \sqrt{\dfrac{\Delta H}{r_i}}$ muestran que la relación de dos caudales de rama es independiente del caudal total:
$$
\frac{Q_1}{Q_2} = \sqrt{\frac{r_2}{r_1}} .
$$
El caudal es por tanto inversamente proporcional a la raíz cuadrada de la resistencia. La rama más corta de mayor diámetro lleva la mayor parte. Con $r_1 = 643\,\mathrm{s^2/m^5}$ y $r_2 = 2234\,\mathrm{s^2/m^5}$ la relación es $\sqrt{\dfrac{2234}{643}} = 1{,}86$. De un caudal total de $150\,\mathrm{L/s}$, la primera rama lleva $97{,}6\,\mathrm{L/s}$ y la segunda $52{,}4\,\mathrm{L/s}$.
:::

## La tubería equivalente

:::definizione{#condotta-equivalente titolo="Tubería equivalente"}
Una **tubería equivalente** para un sistema de ramas es una sola tubería que produce la misma pérdida de carga con el mismo caudal, y, por tanto, su resistencia es $r_{\mathrm{eq}}$. Para la longitud especificada $L_e$ y el factor de rozamiento $\lambda_e$, su diámetro se deduce de la definición de resistencia:
$$
D_e = \left(\frac{8\,\lambda_e\,L_e}{g\,\pi^2\,r_{\mathrm{eq}}}\right)^{\frac{1}{5}} .
$$
Se pueden usar tuberías equivalentes para comparar diseños y simplificar un sistema complejo antes de resolverlo. Por ejemplo, reemplazar ramas paralelas con su tubo equivalente deja una sola sección para combinar en serie con las otras.
:::

:::esempio{titolo="Sustitución de dos secciones de tubería en serie"}
Dos tubos en serie con resistencias $r_1 = 598{,}4\,\mathrm{s^2/m^5}$ y $r_2 = 1218\,\mathrm{s^2/m^5}$ tienen $r_{\mathrm{eq}} = 1817\,\mathrm{s^2/m^5}$. Un tubo equivalente de longitud $L_e = 1400\,\mathrm{m}$ con $\lambda_e = 0{,}023$ tiene diámetro
$$
D_e = \left(\frac{8 \cdot 0{,}023 \cdot 1400}{9{,}81 \cdot \pi^2 \cdot 1817}\right)^{\frac{1}{5}} = 0{,}271\,\mathrm{m} ,
$$
o $271\,\mathrm{mm}$. El siguiente tamaño estándar más grande es $300\,\mathrm{mm}$. Su resistencia es menor, y, por tanto, lleva más flujo para la misma diferencia de elevación que las tuberías originales.
:::

:::osservazione{#raddoppio titolo="Añadir una tubería paralela"}
Colocar un segundo tubo idéntico junto con uno existente reduce la resistencia de esa parte de la tubería a un cuarto de su valor original, según $r_{\mathrm{eq}} = \dfrac{r}{4}$. Si las tuberías discurren en paralelo sobre solo una parte de la longitud, el sistema consiste en dos elementos en serie: la sección paralela, de resistencia $\dfrac{r'}{4}$, y la tubería única restante, de resistencia $r''$. Con $n$ tubos idénticos en paralelo, la resistencia se convierte en $r_{\mathrm{eq}} = \dfrac{r}{n^2}$. A la misma diferencia de elevación, el caudal total es entonces $n$ veces el caudal original.
:::

:::attenzione
El diámetro equivalente de dos ramas paralelas no es la suma de los dos diámetros.

Dos tubos de igual longitud y diámetro $200\,\mathrm{mm}$ tienen $r_{\mathrm{eq}} = \dfrac{r}{4}$, y, por tanto, $D_e^5 = 4\,D^5$ y $D_e = 4^{\frac{1}{5}}\cdot 200 = 264\,\mathrm{mm}$, en lugar de $400\,\mathrm{mm}$. Un tubo de diámetro $400\,\mathrm{mm}$ tendría una resistencia $\dfrac{r}{32}$, ocho veces menor que la resistencia del par.
:::

## Extracción distribuida a lo largo de una tubería

En las redes de distribución, los clientes extraen agua en puntos a lo largo de las calles. El caudal en una tubería disminuye por tanto aguas abajo.

:::definizione{#portata-distribuita titolo="Extracción distribuida"}
Un tubo de longitud $L$ tiene retirada distribuida cuando pierde flujo continuamente a través de conexiones laterales. Sea $p$ la **tasa de retirada por unidad de longitud**, asumida constante. A una distancia $x$ del extremo aguas arriba, el caudal es
$$
Q(x) = Q_m - p\,x ,
\qquad
p = \frac{Q_m - Q_v}{L} ,
$$
donde $Q_m$ es el caudal de entrada en el extremo de aguas arriba y $Q_v = Q(L)$ es el **caudal de tránsito**, es decir, el que continúa hacia los tramos siguientes de la tubería. El caudal total extraída a lo largo de la tubería es $Q_m - Q_v = p\,L$.
:::

::schema{nodi="M,2,6;V,20,6" condotte="M-V,0.45," frecce="4,5.4,4,3.8,;6,5.4,6,3.8,;8,5.4,8,3.8,;10,5.4,10,3.8,;12,5.4,12,3.8,;14,5.4,14,3.8,;16,5.4,16,3.8,;18,5.4,18,3.8," etichette="2,7.6,Q_m;20,7.6,Q_v;11,2.8,extracción uniforme p" titolo="Tubo con extracción uniforme: la descarga cae de $Q_m$ a $Q_v$"}

:::richiamo{titolo="Integración por sustitución"}
Si $u = \varphi(x)$ es diferenciable con derivada continua y $f$ es continua, entonces
$$
\int_a^b f\big(\varphi(x)\big)\,\varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(u)\,du .
$$
Vea el capítulo sobre integración en Análisis Matemático 1.
:::

::::teorema{#perdita-con-erogazione titolo="Pérdida de carga con extracción uniforme"}
Considérese un tubo de resistencia $r$ y longitud $L$, con retirada uniforme, flujo de entrada $Q_m$ y flujo pasante $Q_v$. Suponer que su resistencia está uniformemente distribuida a lo largo de su longitud. La pérdida total de la carga es
$$
\Delta H = \frac{r}{3}\left(Q_m^2 + Q_m Q_v + Q_v^2\right) .
$$

La tubería puede tratarse como una rama ordinaria que lleva un caudal constante adecuada. La expresión también muestra que la pérdida es menor de lo que sería si todo el caudal $Q_m$ alcanzara la salida. Para $r = 1071\,\mathrm{s^2/m^5}$, $Q_m = 120\,\mathrm{L/s}$ y $Q_v = 60\,\mathrm{L/s}$, el resultado es $\Delta H = 9{,}00\,\mathrm{m}$, en comparación con $15{,}4\,\mathrm{m}$ si el cálculo se utiliza $Q_m$ en todo.

:::dimostrazione
Escribir la pérdida de carga sobre una longitud infinitesimal e integra a lo largo de la tubería.

La resistencia por unidad de longitud es $\dfrac{r}{L}$, y, por tanto, el elemento $dx$ a una distancia $x$ del extremo aguas arriba produce una pérdida $dH = \dfrac{r}{L}\,Q(x)^2\,dx$. La integración a lo largo de toda la tubería da
$$
\Delta H = \frac{r}{L}\int_0^L \left(Q_m - p\,x\right)^2 dx .
$$
$Q_m \neq Q_v$, y, por tanto, $p \neq 0$. Haga la sustitución $u = Q_m - p\,x$, que da $du = -p\,dx$. Los límites se convierten en $u(0) = Q_m$ y $u(L) = Q_v$, y por tanto
$$
\int_0^L \left(Q_m - p\,x\right)^2 dx = \frac{1}{p}\int_{Q_v}^{Q_m} u^2\,du = \frac{Q_m^3 - Q_v^3}{3\,p} .
$$
Dado que $p = \dfrac{Q_m - Q_v}{L}$ y $Q_m^3 - Q_v^3 = (Q_m - Q_v)\left(Q_m^2 + Q_m Q_v + Q_v^2\right)$, el factor $Q_m - Q_v$ cancela, dejando
$$
\Delta H = \frac{r}{L}\cdot\frac{L\left(Q_m^2 + Q_m Q_v + Q_v^2\right)}{3} = \frac{r}{3}\left(Q_m^2 + Q_m Q_v + Q_v^2\right) .
$$
Si en su lugar $Q_m = Q_v$, el entero es constante y la expresión se reduce a $\Delta H = r\,Q_m^2$, de acuerdo con la fórmula.
:::
::::

:::definizione{#portata-equivalente titolo="Caudal equivalente"}
El **caudal equivalente** de una tubería con extracción distribuida es el caudal constante que produce la misma pérdida de carga:
$$
Q_e = \sqrt{\frac{Q_m^2 + Q_m Q_v + Q_v^2}{3}} ,
\qquad
\Delta H = r\,Q_e^2 .
$$
El uso $Q_e$ en lugar del caudal real variable lleva la tubería dentro de las reglas en serie y en paralelo ya derivadas. Cuando se retira todo el caudal entrante, $Q_v = 0$. Entonces $Q_e = \dfrac{Q_m}{\sqrt{3}} = 0{,}577\,Q_m$ y la pérdida es un tercio de la calculada con $Q_m$.
:::

:::osservazione{#portata-media-pratica titolo="Aproximación práctica del caudal medio"}
Las redes de distribución a menudo se dimensionan utilizando el caudal medio
$$
Q_e \simeq Q_v + 0{,}55\,(Q_m - Q_v) ,
$$
que para $Q_v = 0$ da $0{,}55\,Q_m$, en comparación con el valor exacto $0{,}577\,Q_m$. La discrepancia en la pérdida de carga está dentro de $10\%$, comparable a la incertidumbre en la estimación de $\lambda$. Esta aproximación es aceptable para el diseño, pero las comprobaciones de capacidad se realizan mejor con la expresión exacta.
:::

## El problema de los tres depósitos

:::definizione{#nodo-di-diramazione titolo="Unión de tuberías"}
Una **unión** es un nodo en el que se encuentran tres o más ramas. El nodo tiene una única carga piezométrica $h_N$. Cada rama que la conecta a un depósito de elevación $z_i$ tiene por tanto pérdida de carga $|z_i - h_N|$, y su caudal, tomada como positiva hacia el nodo, es
$$
Q_i = \operatorname{sgn}(z_i - h_N)\,\sqrt{\frac{|z_i - h_N|}{r_i}} .
$$
El único desconocido es $h_N$. Una vez que se conoce, la fórmula anterior da los caudales de rama individuales.
:::

::schema{nodi="N,18,6,-;A,3.5,16;B,13,14;C,26,2,-" etichette="17.2,5.2,N;26.8,1.2,C" condotte="A-N,0.55,ramal A;B-N,0.45,ramal B;N-C,0.65,ramal C" acqua="0,13 3.5,13 3.5,20 0,20;10,14 13,14 13,17 10,17;26,-1 30,-1 30,5 26,5" solidi="0,12 3.5,12 3.5,13 0,13;10,13 13,13 13,14 10,14;26,-2 30,-2 30,-1 26,-1" pelo="0,3.5,20,z_A;10,13,17,z_B;26,30,5,z_C" titolo="Tres depósitos conectados a la unión $N$"}

:::richiamo{titolo="Teorema de Bolzano para la existencia de un cero"}
Sea $f$ continuo en $[a, b]$, con $f(a)\,f(b) < 0$. Hay unos $c \in (a, b)$ para los cuales $f(c) = 0$. Si $f$ es también estrictamente monótona, este $c$ es único. Vea el capítulo sobre funciones continuas en Análisis Matemático 1.
:::

::::teorema{#tre-serbatoi titolo="Existencia y unicidad de la carga en el nudo"}
Se deben conectar $n \geq 2$ depósitos en elevaciones $z_1, \dots, z_n$, no todos iguales, al nodo $N$ a través de ramas de resistencias $r_1, \dots, r_n$, sin retirada en el nodo. Exactamente una carga piezométrica $h_N$ satisface la continuidad, y se encuentra en el intervalo $\left[\min_i z_i,\ \max_i z_i\right]$.

Por tanto, los valores de prueba de $h_N$ se pueden ajustar hacia una solución única independientemente del valor inicial. La función cuyo cero se busca es monótona, y el signo del desequilibrio indica si se debe aumentar o disminuir el siguiente valor de prueba.

:::dimostrazione
Expresar la continuidad como una sola ecuación en $h_N$ y examinar su monotonía.

Para el real $h$, definir
$$
\Phi(h) = \sum_{i=1}^{n} \operatorname{sgn}(z_i - h)\,\sqrt{\frac{|z_i - h|}{r_i}} ,
$$
la suma de los caudales dirigidos al nodo. La continuidad requiere $\Phi(h_N) = 0$.

Cada término es continuo en $h$ porque $t \mapsto \operatorname{sgn}(t)\sqrt{|t|}$ es continuo. Es estrictamente decreciente porque $t \mapsto \operatorname{sgn}(t)\sqrt{|t|}$ es estrictamente creciente y $h \mapsto z_i - h$ es estrictamente decreciente. Por tanto, $\Phi$ es continua y estrictamente decreciente a lo largo de $\mathbb{R}$.

Sea $z_{\min}$ y $z_{\max}$ las elevaciones mínimas y máximas. A los $h = z_{\min}$ años, cada término es no negativo y al menos uno es positivo, dado que las elevaciones no son todas iguales. $\Phi(z_{\min}) > 0$. En $h = z_{\max}$ el mismo argumento da $\Phi(z_{\max}) < 0$.

El teorema del valor intermedio da un punto $h_N \in (z_{\min}, z_{\max})$ para el cual $\Phi(h_N) = 0$. La disminución estricta descarta cualquier otro cero.
:::
::::

::grafico{f="sqrt(abs(20-x))/27*(2*(x<20)-1)+sqrt(abs(15-x))/39*(2*(x<15)-1)-sqrt(abs(x-5))/20" xmin=5 xmax=21 ymin=-0.31 ymax=0.26 punti="12.71,0,pieno" nomi="h,Φ" titolo="La función $\Phi$ es estrictamente decreciente, por lo que tiene exactamente un cero, la carga de unión $h_N$"}

:::osservazione{#verso-ramo-centrale titolo="Sentido del flujo en el ramal del depósito intermedio"}
Para tres depósitos en elevaciones $z_A > z_B > z_C$, determinar la dirección del flujo en la rama media antes de resolver por la prueba $h_N = z_B$. En este valor, la rama $B$ no lleva flujo, y la continuidad requiere
$$
\sqrt{\frac{z_A - z_B}{r_A}} = \sqrt{\frac{z_B - z_C}{r_C}} .
$$
Comparar los dos lados:

- Si el lado izquierdo es más pequeño, la rama $C$ necesita más agua de la que llega desde $A$. Entonces $h_N < z_B$ y el depósito $B$ alimentan la unión.
- Si el lado izquierdo es más grande, llega más agua desde $A$ que la que fluye hacia $C$. A continuación $h_N > z_B$ y la unión alimenta el depósito $B$.
- Si los dos lados son iguales, $h_N = z_B$ y la rama media no lleva flujo.

Una vez que se conocen las direcciones de flujo, escriba las tres caudales con los signos apropiados. La ecuación de continuidad se convierte en $Q_A + Q_B = Q_C$ en el primer caso y $Q_A = Q_B + Q_C$ en el segundo.
:::

## Redes ramificadas

:::definizione{#rete-ramificata titolo="Red de tuberías ramificadas"}
Una **red de tuberías ramificadas** no contiene bucles cerrados. Cada nodo está conectado a la fuente por una sola ruta. Los caudales de ramificación se derivan de la continuidad sola, comenzando en los nodos terminales y volviendo a trabajar hacia la fuente. Cada rama lleva las demandas combinadas de todos los nodos aguas abajo. Una vez conocidas los caudales, calcular la pérdida de carga en cada rama y seguir las trayectorias aguas abajo del depósito para obtener la carga piezométrica en cada nodo.
:::

::schema{nodi="S,2,10;A,10,10;B,18,14;C,18,6,-;D,26,14" etichette="18.85,5.15,C" condotte="S-A,0.5,0;A-B,0.4,1;A-C,0.4,2;B-D,0.33,3" acqua="0,7 2,7 2,12 0,12" solidi="0,6 2,6 2,7 0,7" pelo="0,2,12,depósito" frecce="18.9,14,20.2,14,;18.9,6,20.2,6,;26.9,14,28.2,14," titolo="Red ramificada: una única ruta conduce desde cada nodo de vuelta al depósito"}

:::osservazione{#dimensionamento-rami titolo="Dimensionamiento de un ramal"}
Los datos de diseño incluyen la retirada de cada nodo y la presión mínima requerida $\dfrac{p_{\min}}{\gamma}$. Para una rama que se extiende desde el nodo $M$, de la carga $h_M$ conocida, al nodo $V$ terminal en la elevación $z_V$, la pérdida de carga disponible es
$$
\Delta H_{\mathrm{disp}} = h_M - z_V - \frac{p_{\min}}{\gamma} ,
$$
y el diámetro mínimo se encuentra por el ajuste $r\,Q^2 = \Delta H_{\mathrm{disp}}$, o
$$
D \geq \left(\frac{8\,\lambda\,L\,Q^2}{g\,\pi^2\,\Delta H_{\mathrm{disp}}}\right)^{\frac{1}{5}} .
$$
Elegir el siguiente diámetro estándar más grande y vuelva a calcular la pérdida real, que es más pequeña que la carga disponible. Como comprobación final, la velocidad debería estar dentro del intervalo habitual, aproximadamente $0{,}5$ a $2\,\mathrm{m/s}$.
:::

:::esempio{titolo="Presión en un nudo terminal"}
Un depósito con elevación $100{,}00\,\mathrm{m}$ de superficie libre alimenta la tubería $0$ ($r_0 = 571{,}2\,\mathrm{s^2/m^5}$) que lleva $120\,\mathrm{L/s}$ al nodo $A$. Las ramas $A\!-\!B$ ($r_B = 3563\,\mathrm{s^2/m^5}$, $40\,\mathrm{L/s}$) y $A\!-\!C$ ($r_C = 1861\,\mathrm{s^2/m^5}$, $80\,\mathrm{L/s}$) abandonan este nodo. El resultado es
$$
h_A = 100{,}00 - 571{,}2 \cdot 0{,}120^2 = 91{,}77\,\mathrm{m} ,
$$
$h_B = 91{,}77 - 3563 \cdot 0{,}040^2 = 86{,}07\,\mathrm{m}$ y $h_C = 91{,}77 - 1861 \cdot 0{,}080^2 = 79{,}86\,\mathrm{m}$. Con los nodos $B$ y $C$ en elevaciones $70{,}00\,\mathrm{m}$ y $65{,}00\,\mathrm{m}$, las presiones son equivalentes a $16{,}07\,\mathrm{m}$ y $14{,}86\,\mathrm{m}$ de agua, o $158\,\mathrm{kPa}$ y $146\,\mathrm{kPa}$.
:::

## Redes malladas de tuberías

En una red en bucle, más de una ruta llega a cada nodo. La continuidad por sí sola no puede determinar los caudales, y un balance de energía también debe ser escrito alrededor de cada bucle independiente.

:::definizione{#equazioni-ai-nodi titolo="Ecuaciones de nudos"}
En cada nodo, el flujo de entrada total es igual al flujo de salida total. Sea $E_j$ la retirada concentrada en el nodo $j$ y tome los flujos de entrada como positivos. Entonces
$$
\sum_{i \in j} Q_i = E_j .
$$
Una red con $n$ nodos da $n - 1$ ecuaciones de nodos independientes, dado que sumar todas las ecuaciones de nodos produce el equilibrio general de entradas y retiros y no agrega nueva información.
:::

:::definizione{#equazioni-alle-maglie titolo="Ecuaciones de malla"}
Elegir una dirección alrededor de un bucle cerrado y tomar el caudal de la rama como positiva cuando siga esa dirección. Dado que cada unión tiene una sola carga piezométrica, la suma algebraica de las pérdidas de carga alrededor del bucle es cero:
$$
\sum_{i \in \text{circuito}} r_i\,Q_i\,|Q_i| = 0 .
$$
El producto $Q_i |Q_i|$ se utiliza en lugar de $Q_i^2$ porque el cambio de carga debe indicarse de forma inversa cuando el flujo se invierte. Su valor es $Q_i^2$ cuando $Q_i > 0$.
:::

::schema{nodi="A,4,16;B,15,16;C,26,16;D,4,5;E,15,5;F,26,5" condotte="A-B,0.38,r_AB;B-C,0.38,r_BC;C-F,0.38,r_CF;E-F,0.38,r_EF;D-E,0.38,r_DE;A-D,0.38,r_AD;B-E,0.38,r_BE" frecce="4,19.5,4,17,Q" etichette="9.5,10.5,malla I;20.5,10.5,malla II" titolo="Red de dos bucles: la rama $B\!-\!E$ pertenece a ambos bucles"}

:::osservazione{#numero-di-equazioni titolo="Número de ecuaciones independientes"}
Una red con $l$ ramas y $n$ nodos tiene $l$ caudales desconocidos. Hay $n - 1$ ecuaciones de nodos independientes, y, por tanto, el número de ecuaciones de bucle necesarias es
$$
m = l - (n - 1) = l - n + 1 ,
$$
que es también el número de bucles independientes en esta red: los bucles elementales que no contienen otros. Para la red en la figura, con seis nodos y siete ramas, el recuento da $m = 7 - 6 + 1 = 2$, como se esperaba para sus dos bucles elementales. Las $n-1$ ecuaciones de nodos y las $m$ ecuaciones de bucle dan tantas ecuaciones como incógnitas. Las ecuaciones de bucle son cuadráticas, y, por tanto, se utiliza una solución iterativa.
:::

## El método de Hardy Cross

:::richiamo{titolo="El método de Newton"}
Sea el $F$ diferenciable, con el $F'(x_0) \neq 0$. Sustituyendo $F$ por su tangente en $x_0$ da la aproximación
$$
x_1 = x_0 - \frac{F(x_0)}{F'(x_0)}
$$
a un cero de $F$. Véase el capítulo sobre derivadas y sus aplicaciones en Cálculo I.
:::

::::teorema{#hardy-cross titolo="Corrección de Hardy Cross"}
Consideremos un bucle con una dirección positiva elegida y ramas de resistencias $r_i$. Sea $Q_i^{(0)}$ una distribución de flujo que satisfaga cada ecuación de nodo. Sumar la misma corrección $\Delta Q$ a todas los caudales de ramificación medidas en la dirección del bucle. Las ecuaciones de nodo continúan manteniéndose para cualquier $\Delta Q$. El valor que satisface la ecuación linealizada es
$$
\Delta Q = -\,\frac{\displaystyle\sum_i r_i\,Q_i^{(0)}\,\big|Q_i^{(0)}\big|}{2\displaystyle\sum_i r_i\,\big|Q_i^{(0)}\big|} .
$$

Esta es la iteración utilizada para resolver redes en bucle. Comenzando desde cualquier distribución de flujo consistente con continuidad, calcule $\Delta Q$ para cada bucle, corrija los caudales de ramificación y repita hasta que $\Delta Q$ caiga por debajo de la tolerancia especificada.

:::dimostrazione
Una corrección igual a todas las ramas de un bucle conserva el equilibrio en cada nodo. Un paso del método de Newton da la corrección al balance de energía del bucle.

Cada nodo en un bucle es compartido por dos ramas consecutivas. En la dirección del bucle elegido, uno lleva el flujo hacia el nodo y el otro lo lleva. Por tanto, la corrección $\Delta Q$ entra en el balance de nodos una vez con un signo más y una vez con un signo menos. La suma no cambia y, por tanto, las ecuaciones de nodos continúan manteniéndose.

Definir
$$
F(\Delta Q) = \sum_i r_i\left(Q_i^{(0)} + \Delta Q\right)\left|Q_i^{(0)} + \Delta Q\right| ,
$$
la suma de las pérdidas alrededor del bucle después de la corrección. La función $t \mapsto t\,|t|$ es diferenciable con la derivada $2|t|$, así que
$$
F'(\Delta Q) = 2\sum_i r_i\left|Q_i^{(0)} + \Delta Q\right| .
$$
La ecuación del bucle es $F(\Delta Q) = 0$. Aplicando el método de Newton de $\Delta Q = 0$ da
$$
\Delta Q = -\,\frac{F(0)}{F'(0)} = -\,\frac{\sum_i r_i\,Q_i^{(0)}\big|Q_i^{(0)}\big|}{2\sum_i r_i\big|Q_i^{(0)}\big|} ,
$$
Como se ha dicho. Además, $F$ es estrictamente creciente porque es una suma de funciones estrictamente crecientes con $r_i > 0$. La ecuación de bucle tiene por tanto una solución única en $\Delta Q$.
:::
::::

:::osservazione{#procedura-hardy-cross titolo="Procedimiento de cálculo"}
Establecer una tabla con una fila por rama y columnas para $r_i$, $Q_i$, $r_i Q_i |Q_i|$ y $r_i |Q_i|$. Suma las dos últimas columnas para encontrar $\Delta Q$. Los pasos son los siguientes.

- Elegir la dirección positiva alrededor de cada bucle y asigne signos a los caudales de la rama.
- Elegir una distribución de flujo inicial que satisfaga las ecuaciones de nodo.
- Calcular $\Delta Q$ a partir de la fórmula de corrección y añadir $\Delta Q$ a cada caudal de rama, observando su signo con relación al bucle.
- Una rama compartida por dos bucles recibe ambas correcciones, cada una con el signo correspondiente.
- Repetir hasta que $|\Delta Q|$ sea menor que la tolerancia especificada, por ejemplo $1\,\mathrm{L/s}$, o hasta que la suma $\sum r_i Q_i |Q_i|$ sea menor que unas pocas centésimas de metro.

Especifique el criterio de detención al principio porque determina cuántos cifras del resultado son significativos.
:::

## Una bomba en un ramal

:::osservazione{#pompa-in-un-ramo titolo="Ramal con bomba"}
Una bomba suministra la carga $H_p$ al fluido y de este modo aumenta la carga total $H_p$ desde su sección de succión a su sección de caudal. El equilibrio entre los nodos de ramificación $M$ y $V$ se convierte en
$$
h_M + H_p = h_V + r\,Q^2 ,
$$
y el término $-H_p$ representa la altura de la bomba en la ecuación de bucle, con $H_p$ positivo si la bomba actúa en la dirección de bucle y negativo si actúa en la dirección opuesta. La potencia de entrada de la bomba es $P = \dfrac{\gamma\,Q\,H_p}{\eta}$, donde $\eta$ es la eficiencia del sistema de bombeo. Si la carga varía, utilice la curva de bomba $H_p = H_p(Q)$. El equilibrio de la rama entonces tiene un desconocido $Q$. Consulte el capítulo sobre tuberías largas y sistemas de bombeo para conocer la curva de la bomba y el punto de operación.
:::

::schema{nodi="A,3.5,3;N,15,10;V,28,16" condotte="A-N,0.6,tramo 1;N-V,0.5,tramo 2" pompa="9,6.3,P" acqua="0,0 3.5,0 3.5,5 0,5;28,13 32,13 32,18 28,18" solidi="0,-1 3.5,-1 3.5,0 0,0;28,12 32,12 32,13 28,13" pelo="0,3.5,5,aspiración;28,32,18,impulsión" titolo="Bomba en una rama: la carga total aumenta en $H_p$ a través de la bomba"}

:::esempio{titolo="Altura manométrica de la bomba en un sistema en serie y paralelo"}
Una bomba se eleva $100\,\mathrm{L/s}$ desde un depósito con superficie libre en $10{,}00\,\mathrm{m}$ a otro con superficie libre en $50{,}00\,\mathrm{m}$. El tubo común tiene $r_0 = 714\,\mathrm{s^2/m^5}$ y las dos ramas aguas abajo en paralelo tienen una resistencia equivalente $r_p = 549\,\mathrm{s^2/m^5}$. Las pérdidas son $714 \cdot 0{,}100^2 = 7{,}14\,\mathrm{m}$ y $549 \cdot 0{,}100^2 = 5{,}49\,\mathrm{m}$, por lo que
$$
H_p = 40{,}00 + 7{,}14 + 5{,}49 = 52{,}63\,\mathrm{m} .
$$
Con la eficiencia $\eta = 0{,}72$, la potencia de entrada es $P = \dfrac{9{,}81 \cdot 0{,}100 \cdot 52{,}63}{0{,}72} = 71{,}7\,\mathrm{kW}$.
:::
