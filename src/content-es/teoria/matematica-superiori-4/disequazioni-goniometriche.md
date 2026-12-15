---
titolo: "Inecuaciones trigonométricas"
sommario: "Cómo se resuelven las inecuaciones trigonométricas elementales en la circunferencia goniométrica y en la gráfica, cómo se expresan las soluciones en un periodo y en toda la recta real, cómo se resuelven las inecuaciones reducibles a elementales, las lineales, las homogéneas, las fraccionarias y los sistemas, y cómo se halla el dominio de las funciones trigonométricas."
---

## Inecuaciones trigonométricas y periodicidad

:::definizione{#disequazione-goniometrica titolo="Inecuación trigonométrica"}
Una **inecuación trigonométrica** es una inecuación en la que la incógnita $x$ aparece en el argumento de al menos una función trigonométrica, como en los siguientes ejemplos
$$
2\sin x - 1 > 0 ,
\qquad
\cos^2 x \leq \frac{1}{4} ,
\qquad
\frac{\tan x - 1}{\cos x} \geq 0 .
$$
Resolverla consiste en hallar todos los números reales $x$, es decir, todos los ángulos medidos en radianes, que hacen verdadera la desigualdad. El conjunto de estos números se llama **conjunto de soluciones**. Por ejemplo, $x = \dfrac{\pi}{2}$ es solución de la primera inecuación porque $2\sin\dfrac{\pi}{2} - 1 = 1 > 0$, mientras que $x = 0$ no lo es porque $2\sin 0 - 1 = -1 < 0$.
:::

:::richiamo{titolo="Ecuaciones trigonométricas elementales"}
Sea $-1 \leq m \leq 1$. Entonces, para $k \in \mathbb{Z}$, se cumple
$$
\sin x = m \iff x = \arcsin m + 2k\pi \quad \text{o} \quad x = \pi - \arcsin m + 2k\pi ,
$$
$$
\cos x = m \iff x = \pm \arccos m + 2k\pi .
$$
Para todo $m$ real se cumple $\tan x = m \iff x = \arctan m + k\pi$.
:::

::::teorema{#periodicita-soluzioni titolo="Periodicidad del conjunto de soluciones"}
Si todas las funciones que aparecen en una inecuación son periódicas de periodo $T$, un número $x$ es solución si y solo si $x + T$ es solución. Por tanto, basta con resolver la inecuación en un intervalo de longitud $T$ que incluya al menos uno de sus extremos y sumar después $kT$, con $k \in \mathbb{Z}$, a los extremos de los intervalos obtenidos y a las posibles soluciones aisladas.

Por ejemplo, $\sin x$ es positivo para $0 < x < \pi$ en el intervalo $[0, 2\pi)$. El seno tiene periodo $2\pi$, de modo que el conjunto de soluciones de $\sin x > 0$ en $\mathbb{R}$ es
$$
2k\pi < x < \pi + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Para $k = 1$ se obtiene el intervalo $(2\pi, 3\pi)$ y para $k = -1$, el intervalo $(-2\pi, -\pi)$.

:::dimostrazione
La idea es que los dos miembros de la inecuación toman los mismos valores en $x$ y en $x + T$. Sea $f(x) > 0$ la inecuación, donde $f$ se construye a partir de funciones de periodo $T$. Entonces $f(x + T) = f(x)$ para todo $x$ en el que esté definida $f$. Si $x$ es solución se cumple $f(x) > 0$, de modo que también se cumple $f(x + T) > 0$ y $x + T$ es solución. Como la función tiene el mismo valor en $x - T$ que en $x$, también se puede retroceder un periodo desde cualquier solución. Así se obtiene la implicación recíproca.
:::
::::

:::osservazione{#intervallo-base titolo="Elección del periodo inicial"}
El intervalo en el que se resuelve la inecuación puede elegirse libremente, siempre que tenga longitud $T$ e incluya al menos uno de sus extremos. Se suele usar $[0, 2\pi)$, pero cuando las soluciones están cerca de $x = 0$, el intervalo $[-\pi, \pi)$ permite expresarlas de forma más compacta. Por ejemplo, las soluciones de la inecuación $\cos x > \dfrac{1}{2}$ en $[0, 2\pi)$ son
$$
0 \leq x < \frac{\pi}{3} \quad \text{o} \quad \frac{5\pi}{3} < x < 2\pi ,
$$
es decir, dos intervalos. En $[-\pi, \pi)$ las mismas soluciones forman un solo intervalo, $-\dfrac{\pi}{3} < x < \dfrac{\pi}{3}$, y en $\mathbb{R}$ se escriben como $-\dfrac{\pi}{3} + 2k\pi < x < \dfrac{\pi}{3} + 2k\pi$.
:::

## Inecuaciones elementales con el seno

:::teorema{#disequazioni-seno titolo="Inecuaciones elementales con el seno"}
En la circunferencia goniométrica el seno de $x$ es la ordenada del punto asociado al ángulo $x$. Por tanto, la inecuación $\sin x > m$ pide hallar los ángulos cuyos puntos están *por encima* de la recta horizontal $y = m$. Sean $-1 < m < 1$ y $\alpha = \arcsin m$, con $-\dfrac{\pi}{2} < \alpha < \dfrac{\pi}{2}$. La recta $y = m$ corta a la circunferencia en los puntos asociados a $\alpha$ y a $\pi - \alpha$, y para $k \in \mathbb{Z}$ se tiene
$$
\sin x > m \iff \alpha + 2k\pi < x < \pi - \alpha + 2k\pi ,
$$
$$
\sin x < m \iff \pi - \alpha + 2k\pi < x < 2\pi + \alpha + 2k\pi .
$$
Con $\geq$ o $\leq$ se incluyen los extremos. Cuando $m$ está fuera del intervalo $(-1, 1)$, se compara $m$ con el recorrido $[-1, 1]$ del seno.

- Si $m \geq 1$, la inecuación $\sin x > m$ no tiene soluciones, las soluciones de $\sin x \geq 1$ son $x = \dfrac{\pi}{2} + 2k\pi$ y la desigualdad $\sin x < m$ se cumple para todo $x$ real si $m > 1$.
- Si $m \leq -1$, la inecuación $\sin x < m$ no tiene soluciones y $\sin x > -1$ se cumple para todo $x \neq \dfrac{3\pi}{2} + 2k\pi$.

Para $m = \dfrac{1}{2}$ se tiene $\alpha = \dfrac{\pi}{6}$ y $\pi - \alpha = \dfrac{5\pi}{6}$, de modo que
$$
\sin x > \frac{1}{2} \iff \frac{\pi}{6} + 2k\pi < x < \frac{5\pi}{6} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),0.5236,2.618;cos(t),sin(t),2.618,6.8068;t,0.5,-1.4,1.4" vettori="0,0,0.866,0.5;0,0,-0.866,0.5" unicolore=1 punti="0.866,0.5,vuoto,π/6;-0.866,0.5,vuoto,5π/6" etichette="1.2,0.35,y = 1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Los puntos de la circunferencia de ordenada mayor que $\dfrac{1}{2}$ forman el arco de trazo continuo que va de $\dfrac{\pi}{6}$ a $\dfrac{5\pi}{6}$ y representan las soluciones de $\sin x > \dfrac{1}{2}$"}

:::

:::esempio{titolo="Resolución gráfica de una inecuación con el seno"}
Resolvemos $\sin x \leq -\dfrac{\sqrt{2}}{2}$. En el intervalo $[0, 2\pi)$ las soluciones de la ecuación $\sin x = -\dfrac{\sqrt{2}}{2}$ son $\dfrac{5\pi}{4}$ y $\dfrac{7\pi}{4}$ porque los ángulos correspondientes están en el tercer y el cuarto cuadrante y tienen como ángulo de referencia $\dfrac{\pi}{4}$. La gráfica de $y = \sin x$ está por debajo de la recta $y = -\dfrac{\sqrt{2}}{2}$ entre estos dos valores y la corta en los extremos. Por tanto, se obtiene
$$
\frac{5\pi}{4} + 2k\pi \leq x \leq \frac{7\pi}{4} + 2k\pi , \qquad k \in \mathbb{Z} .
$$

::grafico{f="sin(x);-0.7071" area="-0.7071;sin(x);3.927;5.4978" punti="3.927,-0.7071,pieno;5.4978,-0.7071,pieno" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \sin x;y = -\dfrac{\sqrt{2}}{2}" titolo="En el intervalo $[0, 2\pi)$ la gráfica del seno está por debajo de la recta $y = -\dfrac{\sqrt{2}}{2}$ o sobre ella para $\dfrac{5\pi}{4} \leq x \leq \dfrac{7\pi}{4}$"}

:::

:::attenzione
En la expresión $a + 2k\pi < x < b + 2k\pi$, el extremo izquierdo $a$ debe ser menor que el extremo derecho $b$. Para $\sin x < \dfrac{1}{2}$, los puntos de la circunferencia recorren el arco que va de $\dfrac{5\pi}{6}$ a $\dfrac{\pi}{6}$ pasando por $\dfrac{3\pi}{2}$, y la expresión $\dfrac{5\pi}{6} + 2k\pi < x < \dfrac{\pi}{6} + 2k\pi$ describe el conjunto vacío porque $\dfrac{5\pi}{6} > \dfrac{\pi}{6}$. Se suma entonces una vuelta al extremo derecho
$$
\frac{5\pi}{6} + 2k\pi < x < \frac{13\pi}{6} + 2k\pi .
$$
En $[0, 2\pi)$ las mismas soluciones se escriben como $0 \leq x < \dfrac{\pi}{6}$ o $\dfrac{5\pi}{6} < x < 2\pi$.
:::

## Inecuaciones elementales con el coseno y la tangente

:::teorema{#disequazioni-coseno titolo="Inecuaciones elementales con el coseno"}
El coseno de $x$ es la abscisa del punto asociado a $x$ en la circunferencia goniométrica, de modo que $\cos x > m$ pide hallar los puntos situados *a la derecha* de la recta vertical $x = m$. Sean $-1 < m < 1$ y $\beta = \arccos m$, con $0 < \beta < \pi$. Para $k \in \mathbb{Z}$ se tiene
$$
\cos x > m \iff -\beta + 2k\pi < x < \beta + 2k\pi ,
$$
$$
\cos x < m \iff \beta + 2k\pi < x < 2\pi - \beta + 2k\pi .
$$
Con $\geq$ o $\leq$ se incluyen los extremos. Los casos $m \geq 1$ y $m \leq -1$ se tratan como en el seno. Por ejemplo, las únicas soluciones de $\cos x \geq 1$ son $x = 2k\pi$.

Para $m = -\dfrac{1}{2}$ se tiene $\beta = \dfrac{2\pi}{3}$ y $2\pi - \beta = \dfrac{4\pi}{3}$, por lo que
$$
\cos x < -\frac{1}{2} \iff \frac{2\pi}{3} + 2k\pi < x < \frac{4\pi}{3} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),2.0944,4.1888;cos(t),sin(t),4.1888,8.3776;-0.5,t,-1.35,1.35" vettori="0,0,-0.5,0.866;0,0,-0.5,-0.866" unicolore=1 punti="-0.5,0.866,vuoto,2π/3;-0.5,-0.866,vuoto,4π/3" etichette="-0.45,1.3,x = −1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Los puntos de abscisa menor que $-\dfrac{1}{2}$ forman el arco de trazo continuo que va de $\dfrac{2\pi}{3}$ a $\dfrac{4\pi}{3}$ y representan las soluciones de $\cos x < -\dfrac{1}{2}$"}

:::

:::esempio{titolo="Una inecuación con el coseno cuyas soluciones están en torno a cero"}
Resolvemos $2\cos x - \sqrt{3} \geq 0$, es decir, $\cos x \geq \dfrac{\sqrt{3}}{2}$. Como $\arccos \dfrac{\sqrt{3}}{2} = \dfrac{\pi}{6}$, los puntos de abscisa mayor o igual que $\dfrac{\sqrt{3}}{2}$ forman el arco que va de $-\dfrac{\pi}{6}$ a $\dfrac{\pi}{6}$ pasando por el punto $(1, 0)$. Por tanto, se obtiene
$$
-\frac{\pi}{6} + 2k\pi \leq x \leq \frac{\pi}{6} + 2k\pi , \qquad k \in \mathbb{Z} .
$$
En el intervalo $[0, 2\pi]$ se toman $k = 0$ y $k = 1$ y las soluciones son $0 \leq x \leq \dfrac{\pi}{6}$ o $\dfrac{11\pi}{6} \leq x \leq 2\pi$.
:::

:::teorema{#disequazioni-tangente titolo="Inecuaciones elementales con la tangente"}
La tangente tiene periodo $\pi$, está definida para $x \neq \dfrac{\pi}{2} + k\pi$ y es **creciente** en cada intervalo $\left( -\dfrac{\pi}{2} + k\pi, \dfrac{\pi}{2} + k\pi \right)$, donde toma una y solo una vez cada valor real. Por tanto, para todo $m$ real y para $k \in \mathbb{Z}$, se cumple
$$
\tan x > m \iff \arctan m + k\pi < x < \frac{\pi}{2} + k\pi ,
$$
$$
\tan x < m \iff -\frac{\pi}{2} + k\pi < x < \arctan m + k\pi .
$$
El extremo $\pm\dfrac{\pi}{2} + k\pi$ siempre se excluye porque la tangente no está definida en él. El extremo $\arctan m + k\pi$ se incluye con $\geq$ o $\leq$. Por ejemplo, como $\arctan 1 = \dfrac{\pi}{4}$, se tiene
$$
\tan x \geq 1 \iff \frac{\pi}{4} + k\pi \leq x < \frac{\pi}{2} + k\pi .
$$

::grafico{f="tan(x);1" punti="0.7854,1,pieno;3.927,1,pieno" asintoti="x=1.5708;x=4.7124" xmin=-1.6 xmax=4.8 ymin=-4 ymax=4 legenda="y = \tan x;y = 1" titolo="La gráfica de la tangente corta la recta $y = 1$ en $\dfrac{\pi}{4}$ y queda por encima de ella hasta la asíntota $x = \dfrac{\pi}{2}$ y lo mismo ocurre tras cada periodo $\pi$"}

:::

:::osservazione{#disequazioni-cotangente titolo="Inecuaciones con la cotangente"}
La cotangente tiene periodo $\pi$, está definida para $x \neq k\pi$ y es **decreciente** en cada intervalo $(k\pi, \pi + k\pi)$. Sea $\gamma$ el ángulo de $(0, \pi)$ que cumple $\cot \gamma = m$. Entonces $\cot x > m$ se cumple para $k\pi < x < \gamma + k\pi$ y $\cot x < m$ se cumple para $\gamma + k\pi < x < \pi + k\pi$. Por ejemplo, $\cot \dfrac{\pi}{4} = 1$, por lo que las soluciones de $\cot x > 1$ son $k\pi < x < \dfrac{\pi}{4} + k\pi$.
:::

## Transformación del argumento y soluciones en un intervalo

:::teorema{#argomento-trasformato titolo="Inecuaciones con el argumento transformado"}
Una inecuación como $\sin(ax + b) > m$, con $a \neq 0$, se resuelve en dos pasos. Se hace el cambio $t = ax + b$ y se resuelve la inecuación elemental $\sin t > m$. Después se sustituye $ax + b$ en lugar de $t$ y se despeja $x$ en las desigualdades obtenidas. El periodo respecto de $x$ pasa a ser $\dfrac{2\pi}{|a|}$ para el seno y el coseno y $\dfrac{\pi}{|a|}$ para la tangente.

Por ejemplo, para $\cos\left( 2x - \dfrac{\pi}{3} \right) \leq \dfrac{1}{2}$ se hace el cambio $t = 2x - \dfrac{\pi}{3}$. Las soluciones de la inecuación $\cos t \leq \dfrac{1}{2}$ son $\dfrac{\pi}{3} + 2k\pi \leq t \leq \dfrac{5\pi}{3} + 2k\pi$, de modo que
$$
\begin{aligned}
\frac{\pi}{3} + 2k\pi \leq 2x - \frac{\pi}{3} \leq \frac{5\pi}{3} + 2k\pi
&\iff \frac{2\pi}{3} + 2k\pi \leq 2x \leq 2\pi + 2k\pi \\[6pt]
&\iff \frac{\pi}{3} + k\pi \leq x \leq \pi + k\pi .
\end{aligned}
$$
En el primer paso se ha sumado $\dfrac{\pi}{3}$ a todos los miembros y en el segundo se ha dividido por $2$. El término $2k\pi$ que recoge la periodicidad también se divide por $2$ y pasa a ser $k\pi$.
:::

:::attenzione
Cuando el coeficiente de $x$ es negativo, el sentido de las desigualdades se invierte al multiplicar por un número negativo. Para $\sin\left( \dfrac{\pi}{3} - x \right) \geq 0$ se tiene
$$
\begin{aligned}
2k\pi \leq \frac{\pi}{3} - x \leq \pi + 2k\pi
&\iff -\frac{\pi}{3} + 2k\pi \leq -x \leq \frac{2\pi}{3} + 2k\pi \\[6pt]
&\iff -\frac{2\pi}{3} - 2k\pi \leq x \leq \frac{\pi}{3} - 2k\pi .
\end{aligned}
$$
Como $k$ recorre todo $\mathbb{Z}$, también $-k$ recorre todo $\mathbb{Z}$ y las soluciones se escriben como $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{\pi}{3} + 2k\pi$. Para $x = 0$ se obtiene $\sin\dfrac{\pi}{3} > 0$ y, en efecto, $0$ pertenece al intervalo correspondiente a $k = 0$.
:::

:::teorema{#soluzioni-intervallo titolo="Soluciones en un intervalo dado"}
Cuando se piden las soluciones en un intervalo $[p, q]$, primero se escriben las soluciones en $\mathbb{R}$ y después se asignan a $k$ los valores enteros para los que los intervalos obtenidos tienen puntos en común con $[p, q]$. Las soluciones se obtienen al intersecar estos intervalos con $[p, q]$.

Para la inecuación $\cos\left( 2x - \dfrac{\pi}{3} \right) \leq \dfrac{1}{2}$ en el intervalo $[0, 2\pi]$ se necesitan tres valores de $k$.

- Para $k = -1$ se obtiene $\left[ -\dfrac{2\pi}{3}, 0 \right]$, cuyo único punto en común con $[0, 2\pi]$ es $0$.
- Para $k = 0$ se obtiene $\left[ \dfrac{\pi}{3}, \pi \right]$.
- Para $k = 1$ se obtiene $\left[ \dfrac{4\pi}{3}, 2\pi \right]$.

Por tanto, las soluciones en $[0, 2\pi]$ son $x = 0$, $\dfrac{\pi}{3} \leq x \leq \pi$ y $\dfrac{4\pi}{3} \leq x \leq 2\pi$. El punto $x = 0$ es solución porque $\cos\left( -\dfrac{\pi}{3} \right) = \dfrac{1}{2}$.

::grafico{f="cos(2*x-pi/3);0.5" area="0.5;cos(2*x-pi/3);1.0472;3.1416|0.5;cos(2*x-pi/3);4.1888;6.2832" punti="0,0.5,pieno;1.0472,0.5,pieno;3.1416,0.5,pieno;4.1888,0.5,pieno;6.2832,0.5,pieno" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \cos\left( 2x - \dfrac{\pi}{3} \right);y = \dfrac{1}{2}" titolo="En $[0, 2\pi]$, la gráfica de $\cos\left( 2x - \dfrac{\pi}{3} \right)$ está por debajo de la recta $y = \dfrac{1}{2}$ o sobre ella en $x = 0$, para $\dfrac{\pi}{3} \leq x \leq \pi$ y para $\dfrac{4\pi}{3} \leq x \leq 2\pi$"}

:::

## Inecuaciones reducibles a inecuaciones elementales

:::teorema{#disequazioni-sostituzione titolo="Inecuaciones con una sola función trigonométrica"}
Si en una inecuación aparece una sola función trigonométrica siempre con el mismo argumento, por ejemplo, solo $\sin x$, se hace el cambio $t = \sin x$ y se obtiene una inecuación algebraica en la variable $t$. Se resuelve esta inecuación, se vuelve a la variable $x$ mediante las inecuaciones elementales y se toma la unión de las soluciones obtenidas. Con $t = \sin x$ o $t = \cos x$, los únicos valores posibles de $t$ son los de $[-1, 1]$. Con $t = \tan x$ son posibles todos los valores reales.

Por ejemplo, la inecuación $2\cos^2 x - \cos x - 1 \leq 0$ se transforma, con $t = \cos x$, en
$$
2t^2 - t - 1 \leq 0 \iff (2t + 1)(t - 1) \leq 0 \iff -\frac{1}{2} \leq t \leq 1 .
$$
La condición $\cos x \leq 1$ se cumple para todo $x$, de modo que queda $\cos x \geq -\dfrac{1}{2}$, es decir,
$$
-\frac{2\pi}{3} + 2k\pi \leq x \leq \frac{2\pi}{3} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),-2.0944,2.0944;cos(t),sin(t),2.0944,4.1888;-0.5,t,-1.35,1.35" punti="-0.5,0.866,pieno,2π/3;-0.5,-0.866,pieno,−2π/3" etichette="-0.45,1.3,x = −1/2" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="Las soluciones de $2\cos^2 x - \cos x - 1 \leq 0$ corresponden a los puntos cuya abscisa cumple $\cos x \geq -\dfrac{1}{2}$, es decir, al arco de trazo continuo que va de $-\dfrac{2\pi}{3}$ a $\dfrac{2\pi}{3}$"}

:::

:::esempio{titolo="Transformación de una inecuación mediante las fórmulas del ángulo doble"}
Resolvemos $\cos 2x + 3\cos x + 2 \geq 0$. La inecuación contiene dos argumentos distintos, $2x$ y $x$. Con la fórmula del ángulo doble $\cos 2x = 2\cos^2 x - 1$, deducida en el tema de las fórmulas trigonométricas, se obtiene una inecuación en la que solo aparece $\cos x$
$$
2\cos^2 x + 3\cos x + 1 \geq 0 .
$$
Con $t = \cos x$, el trinomio $2t^2 + 3t + 1 = (2t + 1)(t + 1)$ tiene raíces $-1$ y $-\dfrac{1}{2}$ y su gráfica es una parábola abierta hacia arriba, de modo que es mayor o igual que $0$ para $t \leq -1$ o $t \geq -\dfrac{1}{2}$. Como $\cos x \geq -1$ para todo $x$, la condición $\cos x \leq -1$ equivale a $\cos x = -1$, es decir, a $x = \pi + 2k\pi$. La condición $\cos x \geq -\dfrac{1}{2}$ da $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{2\pi}{3} + 2k\pi$. Por tanto, las soluciones son
$$
-\frac{2\pi}{3} + 2k\pi \leq x \leq \frac{2\pi}{3} + 2k\pi \quad \text{o} \quad x = \pi + 2k\pi .
$$
Para $x = \pi$ el primer miembro vale $1 - 3 + 2 = 0$, de modo que los puntos $x = \pi + 2k\pi$ son soluciones. Como no hay otras soluciones en las proximidades de estos puntos, se llaman **soluciones aisladas**.
:::

:::attenzione
Dividir ambos miembros por una expresión que contiene $x$ puede alterar el conjunto de soluciones porque esa expresión puede ser negativa o nula. Por ejemplo, la inecuación $\sin^2 x > \sin x$, tras dividir por $\sin x$, se convertiría en $\sin x > 1$, que no tiene soluciones. Sin embargo, la inecuación inicial sí tiene soluciones, ya que para $x = \dfrac{3\pi}{2}$ se cumple $\sin^2 x = 1 > -1 = \sin x$. Se pasan todos los términos al primer miembro y se factoriza
$$
\sin x\,(\sin x - 1) > 0 .
$$
El factor $\sin x - 1$ es negativo para $x \neq \dfrac{\pi}{2} + 2k\pi$, por lo que el producto es positivo cuando $\sin x < 0$, es decir, para $\pi + 2k\pi < x < 2\pi + 2k\pi$.
:::

## Inecuaciones lineales en seno y coseno

:::definizione{#disequazioni-lineari titolo="Inecuación lineal en seno y coseno"}
Una **inecuación lineal** en seno y coseno tiene la forma
$$
a\sin x + b\cos x + c > 0 ,
$$
o la misma forma con $<$, $\geq$ o $\leq$, donde $a$, $b$ y $c$ son números reales con $a \neq 0$ y $b \neq 0$. Se llama lineal porque $\sin x$ y $\cos x$ aparecen elevados a la primera potencia. Por ejemplo, $\sin x + \sqrt{3}\cos x > 1$ es lineal con $a = 1$, $b = \sqrt{3}$ y $c = -1$. Las inecuaciones lineales se resuelven con el método del ángulo auxiliar, el método gráfico o las fórmulas paramétricas.
:::

:::richiamo{titolo="Fórmula del ángulo auxiliar"}
Sean $a$ y $b$ dos números reales que no son ambos nulos y sea $r = \sqrt{a^2 + b^2}$. Entonces existe un ángulo $\varphi$ tal que $\cos\varphi = \dfrac{a}{r}$ y $\sin\varphi = \dfrac{b}{r}$, y para todo $x$ real se cumple
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
:::

:::teorema{#metodo-angolo-aggiunto titolo="Método del ángulo auxiliar"}
Mediante la fórmula del ángulo auxiliar, la inecuación $a\sin x + b\cos x + c > 0$ se transforma en $r\sin(x + \varphi) > -c$. Como $r > 0$, al dividir por $r$ se conserva el sentido de la desigualdad y se obtiene la siguiente inecuación elemental con el argumento transformado
$$
\sin(x + \varphi) > -\frac{c}{r} .
$$
Para $\sin x + \sqrt{3}\cos x > 1$ se tiene $r = \sqrt{1 + 3} = 2$, $\cos\varphi = \dfrac{1}{2}$ y $\sin\varphi = \dfrac{\sqrt{3}}{2}$, de modo que $\varphi = \dfrac{\pi}{3}$ y
$$
2\sin\left( x + \frac{\pi}{3} \right) > 1 \iff \sin\left( x + \frac{\pi}{3} \right) > \frac{1}{2} .
$$
El argumento $x + \dfrac{\pi}{3}$ debe estar comprendido entre $\dfrac{\pi}{6} + 2k\pi$ y $\dfrac{5\pi}{6} + 2k\pi$. Al restar $\dfrac{\pi}{3}$ se obtiene
$$
-\frac{\pi}{6} + 2k\pi < x < \frac{\pi}{2} + 2k\pi .
$$
:::

:::teorema{#metodo-grafico-lineari titolo="Método gráfico"}
Se toma $X = \cos x$ y $Y = \sin x$. El punto $(X, Y)$ es el punto de la circunferencia goniométrica asociado al ángulo $x$, de modo que cumple $X^2 + Y^2 = 1$. La inecuación $a\sin x + b\cos x + c > 0$ se transforma en $aY + bX + c > 0$, que en el plano $XY$ describe un semiplano delimitado por la recta $aY + bX + c = 0$. Las soluciones son los ángulos cuyos puntos están en la circunferencia *y* en el semiplano
$$
\begin{cases}
aY + bX + c > 0 \\[4pt]
X^2 + Y^2 = 1
\end{cases}
$$
Para $\sin x + \sqrt{3}\cos x > 1$ la recta es $Y = 1 - \sqrt{3}X$. Al sustituir en la ecuación de la circunferencia se obtiene $X^2 + \left( 1 - \sqrt{3}X \right)^2 = 1$, es decir, $4X^2 - 2\sqrt{3}X = 0$, cuyas soluciones son $X = 0$ y $X = \dfrac{\sqrt{3}}{2}$. La recta corta, por tanto, a la circunferencia en los puntos $(0, 1)$ y $\left( \dfrac{\sqrt{3}}{2}, -\dfrac{1}{2} \right)$, asociados a los ángulos $\dfrac{\pi}{2}$ y $-\dfrac{\pi}{6}$, respectivamente. El origen no cumple $Y + \sqrt{3}X > 1$, de modo que el semiplano es el que *no* contiene al origen y el arco que representa las soluciones es el que va de $-\dfrac{\pi}{6}$ a $\dfrac{\pi}{2}$ pasando por $(1, 0)$. El resultado coincide con el del método del ángulo auxiliar.

::grafico{curve="cos(t),sin(t),-0.5236,1.5708;cos(t),sin(t),1.5708,5.7596;t,1-1.7321*t,-0.25,1.3" punti="0,1,vuoto,π/2;0.866,-0.5,vuoto,−π/6" etichette="0.75,0.35,Y = 1 − √3 X" nomi="X,Y" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.5 uguale=1 legenda=0 titolo="La recta $Y = 1 - \sqrt{3}X$ corta a la circunferencia en los puntos asociados a los ángulos $-\dfrac{\pi}{6}$ y $\dfrac{\pi}{2}$. El arco de trazo continuo está en el semiplano $Y + \sqrt{3}X > 1$"}

:::

:::osservazione{#metodo-parametriche titolo="Método de las fórmulas paramétricas"}
Para $x \neq \pi + 2k\pi$ se puede hacer el cambio $t = \tan\dfrac{x}{2}$ y usar las fórmulas paramétricas
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
La inecuación pasa a ser racional en $t$. Los valores $x = \pi + 2k\pi$, excluidos por el cambio de variable, se comprueban aparte en la inecuación inicial. Para $\sin x + \cos x > 1$ se multiplican ambos miembros por $1 + t^2$, que es positivo, y se obtiene
$$
2t + 1 - t^2 > 1 + t^2 \iff 2t\,(1 - t) > 0 \iff 0 < t < 1 .
$$
La condición $0 < \tan\dfrac{x}{2} < 1$ da $k\pi < \dfrac{x}{2} < \dfrac{\pi}{4} + k\pi$, es decir, $2k\pi < x < \dfrac{\pi}{2} + 2k\pi$. Para $x = \pi$ se tiene $\sin\pi + \cos\pi = -1$, que no es mayor que $1$, de modo que los valores excluidos no son soluciones.
:::

## Inecuaciones homogéneas

:::definizione{#disequazioni-omogenee titolo="Inecuación homogénea de segundo grado"}
Una inecuación **homogénea de segundo grado** en seno y coseno tiene la forma
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x > 0 ,
$$
o la misma forma con $<$, $\geq$ o $\leq$. Cada término tiene grado total $2$ en $\sin x$ y $\cos x$. Por ejemplo, $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x < 0$ es homogénea con $a = 1$, $b = -(1 + \sqrt{3})$ y $c = \sqrt{3}$.
:::

::::teorema{#risoluzione-omogenee titolo="Resolución de inecuaciones homogéneas"}
Para los valores de $x$ que cumplen $\cos x \neq 0$, la inecuación $a\sin^2 x + b\sin x\cos x + c\cos^2 x > 0$ equivale a
$$
a\tan^2 x + b\tan x + c > 0 .
$$
Para los valores de $x$ que cumplen $\cos x = 0$, es decir, para $x = \dfrac{\pi}{2} + k\pi$, el primer miembro vale $a$, de modo que estos valores son soluciones si y solo si $a > 0$.

En el ejemplo $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x < 0$ se obtiene, con $t = \tan x$,
$$
t^2 - (1 + \sqrt{3})\,t + \sqrt{3} < 0 \iff (t - 1)(t - \sqrt{3}) < 0 \iff 1 < t < \sqrt{3} .
$$
Por tanto, $\dfrac{\pi}{4} + k\pi < x < \dfrac{\pi}{3} + k\pi$. Para $x = \dfrac{\pi}{2} + k\pi$ el primer miembro vale $a = 1$, que no es negativo, de modo que no se añaden estos valores.

:::dimostrazione
La idea es dividir por $\cos^2 x$, que es positivo cuando $\cos x \neq 0$. Supongamos que $\cos x \neq 0$. Entonces $\cos^2 x > 0$ y, al dividir ambos miembros por un número positivo, se conserva el sentido de la desigualdad. Como $\dfrac{\sin^2 x}{\cos^2 x} = \tan^2 x$ y $\dfrac{\sin x\cos x}{\cos^2 x} = \tan x$, se obtiene $a\tan^2 x + b\tan x + c > 0$. Supongamos ahora que $\cos x = 0$. Entonces $\sin^2 x = 1 - \cos^2 x = 1$ y el primer miembro se reduce a $a \cdot 1 + b \cdot 0 + c \cdot 0 = a$.
:::
::::

:::esempio{titolo="Una inecuación homogénea con un coeficiente nulo"}
Resolvemos $\sin x\cos x + \cos^2 x \leq 0$, que es homogénea con $a = 0$. Para $\cos x \neq 0$ se divide por $\cos^2 x > 0$ y se obtiene $\tan x + 1 \leq 0$, es decir, $\tan x \leq -1$, que da $-\dfrac{\pi}{2} + k\pi < x \leq -\dfrac{\pi}{4} + k\pi$. Para $\cos x = 0$ el primer miembro vale $a = 0$ y la desigualdad $0 \leq 0$ es verdadera, de modo que los valores $x = -\dfrac{\pi}{2} + k\pi$ también son soluciones. Al unir las dos partes se obtiene
$$
-\frac{\pi}{2} + k\pi \leq x \leq -\frac{\pi}{4} + k\pi .
$$
Se llega al mismo resultado con la factorización $\cos x\,(\sin x + \cos x) \leq 0$.
:::

:::teorema{#riconducibili-omogenee titolo="Inecuaciones reducibles a homogéneas"}
Una inecuación del tipo $a\sin^2 x + b\sin x\cos x + c\cos^2 x > d$, con $d \neq 0$, se convierte en homogénea si se escribe el término independiente como $d = d\,(\sin^2 x + \cos^2 x)$ mediante la identidad trigonométrica fundamental. Por ejemplo,
$$
\sin^2 x + 2\sin x\cos x + 3\cos^2 x > 2
$$
se transforma en $\sin^2 x + 2\sin x\cos x + 3\cos^2 x - 2\sin^2 x - 2\cos^2 x > 0$, es decir,
$$
-\sin^2 x + 2\sin x\cos x + \cos^2 x > 0 .
$$
Para $\cos x \neq 0$ se obtiene $-t^2 + 2t + 1 > 0$ con $t = \tan x$, es decir, $t^2 - 2t - 1 < 0$, que se cumple para $1 - \sqrt{2} < t < 1 + \sqrt{2}$. Como $\tan\dfrac{\pi}{8} = \sqrt{2} - 1$ y $\tan\dfrac{3\pi}{8} = \sqrt{2} + 1$, valores que se deducen de las fórmulas del ángulo mitad, se tiene
$$
-\frac{\pi}{8} + k\pi < x < \frac{3\pi}{8} + k\pi .
$$
Para $\cos x = 0$ el primer miembro de la forma homogénea vale $a = -1$, que no es positivo, de modo que no se añaden otras soluciones.
:::

:::osservazione
Una inecuación homogénea también se puede resolver con las fórmulas del ángulo doble, que la transforman en una inecuación lineal en el seno y el coseno del ángulo $2x$. Como $\cos^2 x - \sin^2 x = \cos 2x$ y $2\sin x\cos x = \sin 2x$, la inecuación del ejemplo anterior se transforma en $\cos 2x + \sin 2x > 0$, es decir, en $\sqrt{2}\sin\left( 2x + \dfrac{\pi}{4} \right) > 0$ si se aplica el método del ángulo auxiliar. Las soluciones $0 + 2k\pi < 2x + \dfrac{\pi}{4} < \pi + 2k\pi$ dan de nuevo $-\dfrac{\pi}{8} + k\pi < x < \dfrac{3\pi}{8} + k\pi$.
:::

## Inecuaciones con productos y cocientes

:::teorema{#segno-prodotto-quoziente titolo="Estudio del signo de un producto o de un cociente"}
Una inecuación **con un producto** tiene la forma $f_1(x) \cdot f_2(x) \cdots f_n(x) > 0$ y una inecuación **fraccionaria** tiene la forma $\dfrac{N(x)}{D(x)} > 0$. También pueden tener las mismas formas con $<$, $\geq$ o $\leq$. Según la regla de los signos, el signo de un producto o de un cociente depende de los signos de los factores. Se siguen estos pasos.

- Se elige un intervalo cuya longitud sea igual a un periodo común a todos los factores, por lo general $[0, 2\pi)$.
- Se estudia el signo de cada factor en ese intervalo resolviendo la inecuación elemental $f_i(x) > 0$ y se señalan los ceros.
- Se anotan los signos en una **tabla de signos** y se deduce el signo del producto o del cociente en cada intervalo.
- Se eligen los intervalos pedidos y se tiene en cuenta la periodicidad. Los ceros del denominador siempre se excluyen.

Para $\cos x\,\big( 2\sin x - \sqrt{3} \big) > 0$ el periodo común es $2\pi$. El factor $2\sin x - \sqrt{3}$ es positivo para $\dfrac{\pi}{3} < x < \dfrac{2\pi}{3}$ y el factor $\cos x$ lo es para $0 \leq x < \dfrac{\pi}{2}$ y para $\dfrac{3\pi}{2} < x < 2\pi$. La tabla de signos en $[0, 2\pi)$ es

| | $\left( 0, \dfrac{\pi}{3} \right)$ | $\left( \dfrac{\pi}{3}, \dfrac{\pi}{2} \right)$ | $\left( \dfrac{\pi}{2}, \dfrac{2\pi}{3} \right)$ | $\left( \dfrac{2\pi}{3}, \dfrac{3\pi}{2} \right)$ | $\left( \dfrac{3\pi}{2}, 2\pi \right)$ |
| --- | --- | --- | --- | --- | --- |
| $2\sin x - \sqrt{3}$ | $-$ | $+$ | $+$ | $-$ | $-$ |
| $\cos x$ | $+$ | $+$ | $-$ | $-$ | $+$ |
| producto | $-$ | $+$ | $-$ | $+$ | $-$ |

El producto es positivo en el segundo y el cuarto intervalo, de modo que las soluciones son
$$
\frac{\pi}{3} + 2k\pi < x < \frac{\pi}{2} + 2k\pi \quad \text{o} \quad \frac{2\pi}{3} + 2k\pi < x < \frac{3\pi}{2} + 2k\pi .
$$

::grafico{assi=0 uguale=1 linee="1.0472,2 2.0944,2;0,1 1.5708,1;4.7124,1 6.2832,1;1.0472,0 1.5708,0;2.0944,0 4.7124,0" segmenti="0,2,1.0472,2;2.0944,2,6.2832,2;1.5708,1,4.7124,1;0,0,1.0472,0;1.5708,0,2.0944,0;4.7124,0,6.2832,0" punti="1.0472,2,pieno;2.0944,2,pieno;1.5708,1,pieno;4.7124,1,pieno;1.0472,0,vuoto;1.5708,0,vuoto;2.0944,0,vuoto;4.7124,0,vuoto" etichette="-2.14,2,2 sin x − √3;-2.14,1,cos x;-2.14,0,producto;0,2.6,0;0.86,2.6,π/3;1.47,3.04,π/2;2.22,2.6,2π/3;4.7124,2.6,3π/2;6.2832,2.6,2π;1.5708,2.25,+;0.52,0.25,−;1.31,0.25,+;1.83,0.25,−;3.4,0.25,+;5.5,0.25,−" xmin=-3 xmax=6.6 ymin=-0.5 ymax=3.35 titolo="Diagrama de signos de $\cos x\,\big( 2\sin x - \sqrt{3} \big)$ en $[0, 2\pi)$. La línea continua indica signo positivo y la discontinua, signo negativo"}

:::

:::esempio{titolo="Una inecuación fraccionaria"}
Resolvemos $\dfrac{1 - 2\sin x}{\sin x} \geq 0$ en $[0, 2\pi)$. El numerador es positivo para $\sin x < \dfrac{1}{2}$, es decir, para $0 \leq x < \dfrac{\pi}{6}$ y para $\dfrac{5\pi}{6} < x < 2\pi$, y se anula en $\dfrac{\pi}{6}$ y en $\dfrac{5\pi}{6}$. El denominador es positivo para $0 < x < \pi$ y se anula en $0$ y en $\pi$, valores que por tanto quedan excluidos. El signo del cociente se determina como sigue.

- Es positivo en $\left( 0, \dfrac{\pi}{6} \right)$ y en $\left( \dfrac{5\pi}{6}, \pi \right)$, donde ambos términos son positivos.
- Es negativo en $\left( \dfrac{\pi}{6}, \dfrac{5\pi}{6} \right)$, donde el numerador es negativo y el denominador es positivo.
- Es negativo en $(\pi, 2\pi)$, donde el numerador es positivo y el denominador es negativo.

Los ceros del numerador, $\dfrac{\pi}{6}$ y $\dfrac{5\pi}{6}$, hacen que el cociente sea igual a $0$ y se incluyen. Por tanto, las soluciones son $0 < x \leq \dfrac{\pi}{6}$ o $\dfrac{5\pi}{6} \leq x < \pi$, y en $\mathbb{R}$ se suma $2k\pi$.
:::

:::attenzione
Multiplicar ambos miembros de una inecuación fraccionaria por el denominador sin tener en cuenta su signo puede alterar el conjunto de soluciones cuando el denominador puede ser negativo. Por ejemplo, al multiplicar ambos miembros de $\dfrac{1 - 2\sin x}{\sin x} \geq 0$ por $\sin x$ se obtendría $1 - 2\sin x \geq 0$, que se cumple para $x = \dfrac{3\pi}{2}$. Sin embargo, para $x = \dfrac{3\pi}{2}$ el cociente vale $\dfrac{1 + 2}{-1} = -3$, de modo que $\dfrac{3\pi}{2}$ *no* es solución.
:::

:::osservazione{#fattori-segno-costante titolo="Factores de signo constante"}
Un factor de signo constante puede omitirse en la tabla de signos si se conservan las restricciones que impone y se invierte el sentido de la desigualdad cuando es negativo. Sus posibles ceros se estudian aparte. Por ejemplo, $2 + \cos x \geq 1$ para todo $x$, por lo que $\dfrac{\sin x}{2 + \cos x} > 0$ equivale a $\sin x > 0$. El factor $1 - \sin x$ es positivo para $x \neq \dfrac{\pi}{2} + 2k\pi$ y nulo para $x = \dfrac{\pi}{2} + 2k\pi$. Por tanto, $\dfrac{2\cos x + 1}{1 - \sin x} \geq 0$ equivale al sistema
$$
\begin{cases}
2\cos x + 1 \geq 0 \\[4pt]
x \neq \dfrac{\pi}{2} + 2k\pi
\end{cases}
$$
cuyas soluciones son $-\dfrac{2\pi}{3} + 2k\pi \leq x \leq \dfrac{2\pi}{3} + 2k\pi$ con $x \neq \dfrac{\pi}{2} + 2k\pi$.
:::

## Sistemas de inecuaciones trigonométricas

:::definizione{#sistemi-disequazioni titolo="Sistema de inecuaciones trigonométricas"}
Resolver un **sistema** de inecuaciones trigonométricas consiste en hallar los valores de $x$ que satisfacen *todas* las inecuaciones a la vez. Por tanto, el conjunto de soluciones es la **intersección** de los conjuntos de soluciones de cada inecuación. Se resuelve cada inecuación en el mismo intervalo de longitud igual a un periodo común, se intersecan los intervalos y, por último, se tiene en cuenta la periodicidad.

Consideremos, por ejemplo, el sistema
$$
\begin{cases}
2\sin x - 1 > 0 \\[4pt]
\tan x < 1
\end{cases}
$$
El seno tiene periodo $2\pi$ y la tangente tiene periodo $\pi$, por lo que un periodo común es $2\pi$ y se trabaja en $[0, 2\pi)$. Las soluciones de la primera inecuación son $\dfrac{\pi}{6} < x < \dfrac{5\pi}{6}$. Al resolver la segunda en los tres tramos de la gráfica de la tangente en $[0, 2\pi)$ se obtienen las soluciones
$$
0 \leq x < \frac{\pi}{4} , \qquad \frac{\pi}{2} < x < \frac{5\pi}{4} , \qquad \frac{3\pi}{2} < x < 2\pi .
$$
Los puntos comunes son los de $\left( \dfrac{\pi}{6}, \dfrac{\pi}{4} \right)$ y los de $\left( \dfrac{\pi}{2}, \dfrac{5\pi}{6} \right)$. Por tanto, las soluciones del sistema son
$$
\frac{\pi}{6} + 2k\pi < x < \frac{\pi}{4} + 2k\pi \quad \text{o} \quad \frac{\pi}{2} + 2k\pi < x < \frac{5\pi}{6} + 2k\pi .
$$

::grafico{curve="cos(t),sin(t),0.5236,0.7854;cos(t),sin(t),0.7854,1.5708;t,0.5,-1.4,1.4;cos(t),sin(t),1.5708,2.618;cos(t),sin(t),2.618,6.8068;t,t,-1.1,1.1" punti="0.866,0.5,vuoto,π/6;0.7071,0.7071,vuoto,π/4;0,1,vuoto,π/2;-0.866,0.5,vuoto,5π/6" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 legenda=0 titolo="La recta $y = \dfrac{1}{2}$ separa los puntos que cumplen $\sin x > \dfrac{1}{2}$ de los demás. La recta $y = x$ pasa por los puntos en los que $\tan x = 1$. Los arcos de trazo continuo, de $\dfrac{\pi}{6}$ a $\dfrac{\pi}{4}$ y de $\dfrac{\pi}{2}$ a $\dfrac{5\pi}{6}$, representan las soluciones del sistema"}

:::

:::osservazione
Como comprobación parcial de las soluciones de un sistema, se sustituye un valor interior de cada intervalo obtenido. En el sistema anterior, $x = \dfrac{2\pi}{3}$ da $2\sin x - 1 = \sqrt{3} - 1 > 0$ y $\tan x = -\sqrt{3} < 1$, de modo que es solución. El valor $x = \dfrac{\pi}{3}$ da $\tan x = \sqrt{3}$, que no es menor que $1$, por lo que no es solución aunque cumpla la primera inecuación.
:::

## Dominio de funciones trigonométricas

:::teorema{#dominio-funzioni-goniometriche titolo="Dominio de una función trigonométrica"}
El **dominio** de una función $y = f(x)$ es el conjunto de valores de $x$ para los que la expresión $f(x)$ tiene sentido. Para las funciones construidas a partir de funciones trigonométricas se aplican las siguientes condiciones.

- Todo denominador debe ser distinto de $0$.
- El radicando de una raíz de índice par debe ser mayor o igual que $0$.
- El argumento de un logaritmo debe ser mayor que $0$.
- El argumento de la tangente debe ser distinto de $\dfrac{\pi}{2} + k\pi$ y el de la cotangente, distinto de $k\pi$.
- El argumento de $\arcsin$ y el de $\arccos$ deben pertenecer a $[-1, 1]$.

Todas las condiciones deben cumplirse a la vez, por lo que se escriben en un sistema y el dominio es el conjunto de soluciones del sistema. Por ejemplo, la función $f(x) = \sqrt{2\sin x - 1}$ está definida cuando $2\sin x - 1 \geq 0$, es decir, cuando $\sin x \geq \dfrac{1}{2}$, por lo que su dominio es
$$
\frac{\pi}{6} + 2k\pi \leq x \leq \frac{5\pi}{6} + 2k\pi .
$$

::grafico{f="sqrt(2*sin(x)-1);sin(x)" punti="0.5236,0,pieno;2.618,0,pieno" segmenti="0.5236,0,0.5236,0.5;2.618,0,2.618,0.5" xmin=-0.5 xmax=6.6 ymin=-1.5 ymax=1.5 legenda="y = \sqrt{2\sin x - 1};y = \sin x" titolo="En $[0, 2\pi]$, la función $\sqrt{2\sin x - 1}$ solo está definida cuando $\sin x \geq \dfrac{1}{2}$, es decir, para $\dfrac{\pi}{6} \leq x \leq \dfrac{5\pi}{6}$"}

:::

:::esempio{titolo="Dominios con logaritmos y fracciones"}
La función $g(x) = \ln(\tan x)$ está definida cuando la tangente está definida y es positiva. El sistema
$$
\begin{cases}
x \neq \dfrac{\pi}{2} + k\pi \\[4pt]
\tan x > 0
\end{cases}
$$
tiene como soluciones $k\pi < x < \dfrac{\pi}{2} + k\pi$ porque en cada rama la tangente es positiva entre su cero $k\pi$ y la asíntota $\dfrac{\pi}{2} + k\pi$.

La función $h(x) = \dfrac{\sqrt{\cos x}}{2\sin x - 1}$ exige que el radicando sea no negativo y el denominador sea distinto de cero
$$
\begin{cases}
\cos x \geq 0 \\[4pt]
2\sin x - 1 \neq 0
\end{cases}
$$
En el intervalo $\left[ -\dfrac{\pi}{2}, \dfrac{3\pi}{2} \right)$ la primera condición da $-\dfrac{\pi}{2} \leq x \leq \dfrac{\pi}{2}$. La segunda excluye $\dfrac{\pi}{6}$ y $\dfrac{5\pi}{6}$, y de estos dos valores solo $\dfrac{\pi}{6}$ pertenece al intervalo obtenido. Por tanto, el dominio es
$$
-\frac{\pi}{2} + 2k\pi \leq x < \frac{\pi}{6} + 2k\pi \quad \text{o} \quad \frac{\pi}{6} + 2k\pi < x \leq \frac{\pi}{2} + 2k\pi .
$$
:::
