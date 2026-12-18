---
titolo: Ecuaciones e inecuaciones trigonométricas
sommario: Seno, coseno y tangente en la circunferencia goniométrica, las identidades que los relacionan y los métodos de resolución de cada tipo de ecuación e inecuación trigonométrica.
---

## La circunferencia goniométrica

:::definizione{#circonferenza-goniometrica titolo="Circunferencia goniométrica, seno y coseno"}
En el plano cartesiano cada punto está determinado por dos coordenadas: la **abscisa**, que se lee en el eje horizontal, y la **ordenada**, que se lee en el eje vertical; el origen es el punto de coordenadas $(0, 0)$. La **circunferencia goniométrica** es la circunferencia de centro en el origen y radio $1$. Un ángulo $x$, medido en radianes a partir del semieje horizontal positivo en sentido antihorario, determina sobre ella un punto $P$, y se define
$$
\cos x = \text{abscisa de } P, \qquad \sin x = \text{ordenada de } P .
$$
Puesto que $P$ está en la circunferencia de radio $1$, se tiene $-1 \leq \sin x \leq 1$ y $-1 \leq \cos x \leq 1$. Sumar $2\pi$ al ángulo no cambia el punto $P$, por lo que el seno y el coseno son **periódicos** de periodo $2\pi$:
$$
\sin(x + 2\pi) = \sin x, \qquad \cos(x + 2\pi) = \cos x .
$$
A causa de esta periodicidad, una ecuación trigonométrica que tiene una solución tiene **infinitas**, y las soluciones se escriben como familias que dependen de un entero.

::grafico{curve="cos(t),sin(t),0,6.29;0.25*cos(t),0.25*sin(t),0,1.047" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="0,0,0.5,0.866" vettori="0,0,0.5,0;0.5,0,0.5,0.866,sin x" punti="0.5,0.866,pieno,P" etichette="0.28,0.2,x;0.1,-0.17,cos x" titolo="Circunferencia goniométrica: el ángulo $x$ determina el punto $P$, de abscisa $\cos x$ y ordenada $\sin x$"}
:::

:::osservazione
La medida en radianes de un ángulo es la longitud del arco que el ángulo determina sobre la circunferencia goniométrica. La vuelta completa mide $2\pi$, por lo que al ángulo de $180°$ le corresponde $\pi$. Si $\alpha$ es la medida en grados y $x$ la medida en radianes, se cumple por tanto la proporción $\alpha : 180 = x : \pi$, es decir,
$$
x = \frac{\pi}{180}\,\alpha .
$$
Por ejemplo, el ángulo de $150°$ mide $\dfrac{150}{180}\,\pi = \dfrac{5\pi}{6}$, y el ángulo de $45°$ mide $\dfrac{\pi}{4}$. Las soluciones de las ecuaciones trigonométricas se escriben en radianes, al igual que el periodo $2\pi$ que aparece en las familias de soluciones.
:::

:::definizione{#tangente titolo="Tangente"}
$$
\tan x = \frac{\sin x}{\cos x}, \qquad \text{para } \cos x \neq 0, \ \text{es decir, } x \neq \frac{\pi}{2} + n\pi, \ n \in \mathbb{Z} .
$$
La tangente es **periódica** de periodo $\pi$: sumar $\pi$ al ángulo cambia el signo tanto del seno como del coseno, por lo que su cociente **no cambia**. En la circunferencia goniométrica, $\tan x$ es la ordenada del punto en el que la recta que pasa por el origen y por $P$ corta a la recta tangente a la circunferencia en el punto $(1, 0)$.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.4 xmax=1.6 ymin=-1.3 ymax=1.4 segmenti="1,-1.3,1,1.4;0,0,1,1" vettori="1,0,1,1,tan x" punti="0.7071,0.7071,pieno,P;1,1,pieno,T" titolo="$\tan x$ es la ordenada del punto $T$ en el que la recta $OP$ corta a la recta tangente a la circunferencia en $(1, 0)$; aquí $x = \dfrac{\pi}{4}$ y $\tan x = 1$"}
:::

:::osservazione
El signo del seno y del coseno es el signo de las coordenadas de $P$, por lo que depende del cuadrante en el que se encuentra $P$; la tangente es positiva cuando el seno y el coseno tienen el mismo signo.

- Primer cuadrante, $0 < x < \dfrac{\pi}{2}$: $\sin x > 0$, $\cos x > 0$, $\tan x > 0$.
- Segundo cuadrante, $\dfrac{\pi}{2} < x < \pi$: $\sin x > 0$, $\cos x < 0$, $\tan x < 0$.
- Tercer cuadrante, $\pi < x < \dfrac{3\pi}{2}$: $\sin x < 0$, $\cos x < 0$, $\tan x > 0$.
- Cuarto cuadrante, $\dfrac{3\pi}{2} < x < 2\pi$: $\sin x < 0$, $\cos x > 0$, $\tan x < 0$.

Por ejemplo, $\dfrac{4\pi}{3} = \pi + \dfrac{\pi}{3}$ está en el tercer cuadrante, por lo que $\sin\dfrac{4\pi}{3} = -\dfrac{\sqrt{3}}{2}$ y $\cos\dfrac{4\pi}{3} = -\dfrac{1}{2}$, mientras que $\tan\dfrac{4\pi}{3} = \sqrt{3}$ es positiva. El signo en los cuadrantes sirve para elegir el signo correcto cuando un valor se obtiene a partir de la identidad fundamental.
:::

:::definizione{#valori-notevoli titolo="Valores notables"}
| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ | $\dfrac{3\pi}{2}$ |
|---|---|---|---|---|---|---|---|
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ | $-1$ |
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ | $0$ |
| $\tan x$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | no definida | $0$ | no definida |

Estos valores, junto con las simetrías de los ángulos asociados, cubren *todos* los ángulos notables de la circunferencia. Las soluciones de las ecuaciones trigonométricas de los ejercicios se expresan casi siempre con ángulos de esta tabla.
:::

## Las identidades

::::teorema{#identita-fondamentale titolo="Identidad fundamental"}
Para todo $x \in \mathbb{R}$,
$$
\sin^2 x + \cos^2 x = 1 .
$$
Es el **teorema de Pitágoras** aplicado al triángulo de catetos $|\cos x|$ y $|\sin x|$ e hipotenusa el radio $1$. Sirve para pasar de una función a la otra: dado $\sin x$, el valor de $\cos x$ queda determinado **salvo el signo**, y el signo se lee en el cuadrante en el que se encuentra el ángulo. En las ecuaciones permite escribir $\sin^2 x = 1 - \cos^2 x$, y con esta sustitución una ecuación que contiene ambas funciones se reduce a una que contiene *una sola* función.

:::dimostrazione
La idea es escribir que el punto $P$ está a distancia $1$ del origen. El punto $P = (\cos x, \sin x)$ está en la circunferencia de centro $O = (0, 0)$ y radio $1$, por lo que $\overline{OP} = 1$. Por la fórmula de la distancia entre dos puntos, que se encuentra en el capítulo de geometría analítica,
$$
\overline{OP} = \sqrt{(\cos x - 0)^2 + (\sin x - 0)^2} = \sqrt{\cos^2 x + \sin^2 x} .
$$
Por tanto, $\sqrt{\cos^2 x + \sin^2 x} = 1$. Ambos miembros son no negativos, por lo que al elevarlos al cuadrado se obtiene la igualdad equivalente $\cos^2 x + \sin^2 x = 1$.
:::
::::

:::esempio
Si $\sin x = \dfrac{3}{5}$ y $x$ está en el segundo cuadrante, entonces $\cos^2 x = 1 - \dfrac{9}{25} = \dfrac{16}{25}$. En el segundo cuadrante el coseno es **negativo**, por tanto $\cos x = -\dfrac{4}{5}$.
:::

:::osservazione
Al dividir la identidad fundamental por $\cos^2 x$, con $\cos x \neq 0$, se obtiene
$$
\frac{\sin^2 x}{\cos^2 x} + 1 = \frac{1}{\cos^2 x},
\qquad\text{es decir,}\qquad
1 + \tan^2 x = \frac{1}{\cos^2 x} .
$$
Esta forma permite obtener el coseno cuando se conoce la tangente. Si $\tan x = 2$ y $x$ está en el tercer cuadrante, entonces $\cos^2 x = \dfrac{1}{1 + 4} = \dfrac{1}{5}$. En el tercer cuadrante el coseno es negativo, por lo que $\cos x = -\dfrac{1}{\sqrt{5}} = -\dfrac{\sqrt{5}}{5}$, y de $\sin x = \tan x \cos x$ se deduce que $\sin x = -\dfrac{2\sqrt{5}}{5}$.
:::

:::teorema{#angoli-associati titolo="Ángulos asociados"}
Para todo $x \in \mathbb{R}$:

- $\sin(-x) = -\sin x$ y $\cos(-x) = \cos x$;
- $\sin(\pi - x) = \sin x$ y $\cos(\pi - x) = -\cos x$;
- $\sin(\pi + x) = -\sin x$ y $\cos(\pi + x) = -\cos x$;
- $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$ y $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$.

Se deducen de las **simetrías** de la circunferencia goniométrica respecto de los ejes y de la bisectriz del primer cuadrante. Permiten reducir *cualquier* ángulo al primer cuadrante y transformar un coseno en un seno, por ejemplo en las ecuaciones de la forma $\sin A = \cos B$. De la segunda línea se deduce que $\cos\dfrac{5\pi}{6} = \cos\left(\pi - \dfrac{\pi}{6}\right) = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt{3}}{2}$.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.7 xmax=1.7 ymin=-1.3 ymax=1.3 segmenti="0,0,0.866,0.5;0,0,-0.866,0.5;0,0,-0.866,-0.5;0,0,0.866,-0.5;-0.866,0.5,0.866,0.5;0.866,0.5,0.866,-0.5" punti="0.866,0.5;-0.866,0.5;-0.866,-0.5;0.866,-0.5" etichette="0.95,0.6,x;-1.35,0.62,π − x;-1.35,-0.72,π + x;0.95,-0.72,−x" titolo="Con $x = \dfrac{\pi}{6}$: el punto de $\pi - x$ es simétrico respecto del eje $y$, el de $-x$ respecto del eje $x$, el de $\pi + x$ respecto del origen"}
:::

:::teorema{#formule-di-addizione titolo="Fórmulas de adición y del ángulo doble"}
Para todo $a, b \in \mathbb{R}$:
$$
\begin{gathered}
\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b, \\[4pt]
\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b .
\end{gathered}
$$
Al tomar $b = a$ en las fórmulas con el signo más se obtienen las **fórmulas del ángulo doble**:
$$
\sin 2a = 2 \sin a \cos a, \qquad \cos 2a = \cos^2 a - \sin^2 a = 1 - 2\sin^2 a = 2\cos^2 a - 1 .
$$
Las dos formas alternativas de $\cos 2a$ se deducen de la **identidad fundamental** y se usan cuando una ecuación contiene $\cos 2x$ junto con $\sin x$ o con $\cos x$: la forma adecuada la transforma en una ecuación de segundo grado en una sola función.
:::

:::esempio
Con la **fórmula de la resta para el coseno**:
$$
\begin{aligned}
\cos\frac{\pi}{12} = \cos\left(\frac{\pi}{3} - \frac{\pi}{4}\right)
&= \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} \\[6pt]
&= \frac{1}{2}\cdot\frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2}\cdot\frac{\sqrt{2}}{2}
= \frac{\sqrt{2} + \sqrt{6}}{4} .
\end{aligned}
$$
:::

:::esempio
Sea $a$ un ángulo del segundo cuadrante con $\sin a = \dfrac{3}{5}$ y $\cos a = -\dfrac{4}{5}$. Con las **fórmulas del ángulo doble**:
$$
\begin{aligned}
\sin 2a &= 2 \cdot \frac{3}{5} \cdot \left(-\frac{4}{5}\right) = -\frac{24}{25}, \\[6pt]
\cos 2a &= 1 - 2 \cdot \frac{9}{25} = \frac{25 - 18}{25} = \frac{7}{25} .
\end{aligned}
$$
El seno de $2a$ es negativo y el coseno es positivo, por lo que el punto asociado al ángulo $2a$ está en el cuarto cuadrante.
:::

:::attenzione
El seno de una suma es en general distinto de la suma de los senos. Con $a = b = \dfrac{\pi}{4}$ se tiene
$$
\sin\left(\frac{\pi}{4} + \frac{\pi}{4}\right) = \sin\frac{\pi}{2} = 1,
\qquad
\sin\frac{\pi}{4} + \sin\frac{\pi}{4} = \sqrt{2} .
$$
Del mismo modo, $\sin 2x$ es distinto de $2\sin x$: para $x = \dfrac{\pi}{2}$ se tiene $\sin\pi = 0$, mientras que $2\sin\dfrac{\pi}{2} = 2$.
:::

## Las gráficas del seno y del coseno

:::osservazione
La gráfica del seno es la **sinusoide**: en un periodo parte de $0$, sube hasta $1$ en $\dfrac{\pi}{2}$, vuelve a $0$ en $\pi$, baja hasta $-1$ en $\dfrac{3\pi}{2}$ y vuelve a subir hasta $0$ en $2\pi$. La gráfica del coseno tiene la misma forma, desplazada $\dfrac{\pi}{2}$ hacia la izquierda, ya que $\cos x = \sin\left(x + \dfrac{\pi}{2}\right)$.

::grafico{f="sin(x)" xmin=-6.3 xmax=6.3 ymin=-1.5 ymax=1.5 titolo="$y = \sin x$ en dos periodos"}

::grafico{f="cos(x)" xmin=-6.3 xmax=6.3 ymin=-1.5 ymax=1.5 titolo="$y = \cos x$ en dos periodos"}

Las soluciones de las ecuaciones elementales se pueden leer en la gráfica: para $|k| < 1$ la recta horizontal $y = k$ corta a la sinusoide en **dos puntos** en cada periodo, por lo que las soluciones forman **dos familias**.
:::

## Ecuaciones elementales

:::teorema{#equazioni-elementari titolo="Ecuaciones elementales"}
Sean $k \in \mathbb{R}$ y $n \in \mathbb{Z}$.

- $\sin x = k$ con $|k| \leq 1$: si $\alpha$ es un ángulo con $\sin \alpha = k$, las soluciones son
$$
x = \alpha + 2n\pi \quad \text{o} \quad x = \pi - \alpha + 2n\pi .
$$
- $\cos x = k$ con $|k| \leq 1$: si $\alpha$ es un ángulo con $\cos \alpha = k$, las soluciones son
$$
x = \alpha + 2n\pi \quad \text{o} \quad x = -\alpha + 2n\pi .
$$
- $\tan x = k$, para todo $k \in \mathbb{R}$: si $\alpha$ es un ángulo con $\tan \alpha = k$, las soluciones son
$$
x = \alpha + n\pi .
$$
- $\sin x = k$ y $\cos x = k$ con $|k| > 1$ **no tienen soluciones**, ya que el seno y el coseno toman *solo* valores entre $-1$ y $1$.

En la circunferencia goniométrica: los puntos de ordenada $k$ son los dos puntos de ángulos $\alpha$ y $\pi - \alpha$, simétricos respecto del eje vertical; los puntos de abscisa $k$ son los dos puntos de ángulos $\alpha$ y $-\alpha$, simétricos respecto del eje horizontal. La tangente tiene periodo $\pi$, por lo que sus soluciones distan **media vuelta**.

::grafico{curve="cos(t),sin(t),0,6.29" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="-1.4,0.866,1.4,0.866;0,0,0.5,0.866;0,0,-0.5,0.866" punti="0.5,0.866,pieno,π/3;-0.5,0.866,pieno,2π/3" titolo="$\sin x = \dfrac{\sqrt{3}}{2}$: la recta $y = \dfrac{\sqrt{3}}{2}$ corta a la circunferencia en los dos puntos de ángulos $\dfrac{\pi}{3}$ y $\dfrac{2\pi}{3}$"}
:::

:::esempio{titolo="Tres ecuaciones elementales"}
- $\sin x = \dfrac{\sqrt{3}}{2}$: según la tabla $\alpha = \dfrac{\pi}{3}$, por tanto $x = \dfrac{\pi}{3} + 2n\pi$ o $x = \dfrac{2\pi}{3} + 2n\pi$.
- $\cos x = -\dfrac{1}{2}$: un ángulo con este coseno es $\alpha = \dfrac{2\pi}{3}$, por tanto $x = \pm\dfrac{2\pi}{3} + 2n\pi$.
- $\tan x = 1$: $\alpha = \dfrac{\pi}{4}$, por tanto $x = \dfrac{\pi}{4} + n\pi$.
:::

:::attenzione
El ángulo $\alpha$ leído en la tabla da *solo una* de las dos familias. Para $\sin x = \dfrac{1}{2}$ la familia $x = \dfrac{\pi}{6} + 2n\pi$ no contiene $\dfrac{5\pi}{6}$, que es solución porque $\sin\dfrac{5\pi}{6} = \sin\left(\pi - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$. La segunda familia se obtiene a partir del ángulo suplementario $\pi - \alpha$ para el seno y del ángulo opuesto $-\alpha$ para el coseno.
:::

:::osservazione
Para los valores $0$, $1$ y $-1$ las dos familias se reducen a una sola:

- $\sin x = 0$ para $x = n\pi$; $\sin x = 1$ para $x = \dfrac{\pi}{2} + 2n\pi$; $\sin x = -1$ para $x = -\dfrac{\pi}{2} + 2n\pi$;
- $\cos x = 0$ para $x = \dfrac{\pi}{2} + n\pi$; $\cos x = 1$ para $x = 2n\pi$; $\cos x = -1$ para $x = \pi + 2n\pi$.

Para $\sin x = 1$ se tiene $\alpha = \dfrac{\pi}{2}$ y $\pi - \alpha = \dfrac{\pi}{2}$, por lo que las dos familias coinciden. Para $\sin x = 0$ las familias $x = 2n\pi$ y $x = \pi + 2n\pi$ contienen juntas todos los múltiplos enteros de $\pi$, por lo que se escriben como $x = n\pi$.
:::

:::esempio{titolo="Argumento múltiplo de la incógnita"}
$\sin 2x = \dfrac{1}{2}$. La ecuación es elemental en la incógnita $2x$, por lo que
$$
2x = \frac{\pi}{6} + 2n\pi \quad \text{o} \quad 2x = \frac{5\pi}{6} + 2n\pi .
$$
Al dividir *todo* el segundo miembro por $2$, incluido el término $2n\pi$, se obtiene
$$
x = \frac{\pi}{12} + n\pi \quad \text{o} \quad x = \frac{5\pi}{12} + n\pi .
$$
Las soluciones se repiten cada $\pi$, por lo que en el intervalo $[0, 2\pi)$, es decir, para $0 \leq x < 2\pi$, hay cuatro: $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$, $\dfrac{13\pi}{12}$ y $\dfrac{17\pi}{12}$.

::grafico{f="sin(2*x);0.5" xmin=-0.3 xmax=6.6 ymin=-1.5 ymax=1.5 punti="0.2618,0.5,pieno;1.309,0.5,pieno;3.4034,0.5,pieno;4.4506,0.5,pieno" titolo="En $[0, 2\pi)$ la gráfica de $y = \sin 2x$ corta a la recta $y = \dfrac{1}{2}$ en $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$, $\dfrac{13\pi}{12}$ y $\dfrac{17\pi}{12}$"}
:::

## Ecuaciones reducibles a elementales

:::teorema{#riconducibili-a-elementari titolo="Igualdad de dos senos o de dos cosenos"}
Para $n \in \mathbb{Z}$:

- $\sin A = \sin B$ *si y solo si* $A = B + 2n\pi$ o $A = \pi - B + 2n\pi$;
- $\cos A = \cos B$ *si y solo si* $A = B + 2n\pi$ o $A = -B + 2n\pi$.

Las alternativas son las mismas que en las ecuaciones elementales: dos ángulos tienen el mismo seno cuando coinciden salvo vueltas completas o son **suplementarios** salvo vueltas completas, y el mismo coseno cuando coinciden o son **opuestos** salvo vueltas completas. Una ecuación de la forma $\sin A = \cos B$ se lleva a esta forma con los **ángulos asociados**, escribiendo $\cos B = \sin\left(\dfrac{\pi}{2} - B\right)$.
:::

:::esempio
$\sin 2x = \sin\left(x + \dfrac{\pi}{3}\right)$. Las dos alternativas son
$$
2x = x + \frac{\pi}{3} + 2n\pi \quad \text{o} \quad 2x = \pi - x - \frac{\pi}{3} + 2n\pi ,
$$
por tanto, la primera da $x = \dfrac{\pi}{3} + 2n\pi$, y la segunda da $3x = \dfrac{2\pi}{3} + 2n\pi$, es decir, $x = \dfrac{2\pi}{9} + \dfrac{2n\pi}{3}$.
:::

## Ecuaciones de segundo grado en seno o coseno

:::teorema{#secondo-grado-goniometriche titolo="Ecuaciones de segundo grado en seno o coseno"}
Una ecuación de la forma $a\sin^2 x + b\sin x + c = 0$ se resuelve con la **sustitución** $t = \sin x$, que la transforma en el sistema
$$
\begin{cases}
a t^2 + b t + c = 0 \\[4pt]
-1 \leq t \leq 1
\end{cases}
$$
Cada raíz $t$ con $|t| \leq 1$ da la ecuación elemental $\sin x = t$; una raíz con $|t| > 1$ **se debe descartar**, porque la condición $-1 \leq t \leq 1$ no se cumple. El mismo procedimiento se aplica con $t = \cos x$. Si la ecuación contiene tanto $\sin^2 x$ como $\cos x$, la sustitución $\sin^2 x = 1 - \cos^2 x$, que se deduce de la **identidad fundamental**, la expresa en términos de una sola función.
:::

:::esempio
$2\cos^2 x - \cos x - 1 = 0$. Con $t = \cos x$, la ecuación $2t^2 - t - 1 = 0$ tiene raíces $t = 1$ y $t = -\dfrac{1}{2}$, ambas **aceptables**. De $\cos x = 1$ se deduce que $x = 2n\pi$; de $\cos x = -\dfrac{1}{2}$ se deduce que $x = \pm\dfrac{2\pi}{3} + 2n\pi$.
:::

:::esempio{titolo="Ecuación sin término independiente"}
$2\sin^2 x - \sin x = 0$. Al sacar factor común $\sin x$, la ecuación se convierte en $\sin x\,(2\sin x - 1) = 0$, y un producto es nulo si y solo si al menos uno de sus factores es nulo. De $\sin x = 0$ se deduce que $x = n\pi$; de $\sin x = \dfrac{1}{2}$ se deduce que $x = \dfrac{\pi}{6} + 2n\pi$ o $x = \dfrac{5\pi}{6} + 2n\pi$. Dividir por $\sin x$ habría eliminado la familia $x = n\pi$, que está formada por soluciones porque para $x = n\pi$ ambos términos valen $0$.
:::

## Ecuaciones homogéneas y lineales

:::teorema{#omogenee-e-lineari titolo="Ecuaciones homogéneas de segundo grado"}
Una ecuación de la forma
$$
a\sin^2 x + b\sin x \cos x + c\cos^2 x = 0
$$
se llama **homogénea de segundo grado** en seno y coseno. Si $a \neq 0$, los puntos con $\cos x = 0$ *no* son soluciones, porque en ellos $\sin^2 x = 1$ y el primer miembro vale $a \neq 0$. Por tanto, se puede dividir por $\cos^2 x$ y se obtiene la ecuación de segundo grado
$$
a\tan^2 x + b\tan x + c = 0 ,
$$
cuyas raíces dan ecuaciones elementales en la tangente. Si $a = 0$, se saca factor común $\cos x$ y la ecuación **se descompone en dos factores**.
:::

:::esempio{titolo="Caso con $a = 0$"}
$\sin x \cos x - \sqrt{3}\cos^2 x = 0$. Falta el término en $\sin^2 x$, por lo que los puntos con $\cos x = 0$ son soluciones y dividir por $\cos^2 x$ los haría perder. Al sacar factor común $\cos x$ se obtiene
$$
\cos x\,\left(\sin x - \sqrt{3}\cos x\right) = 0 .
$$
El primer factor da $x = \dfrac{\pi}{2} + n\pi$. Los puntos con $\cos x = 0$ no anulan el segundo factor, porque en ellos $\sin x = \pm 1$; por tanto, se divide por $\cos x$ y se obtiene $\tan x = \sqrt{3}$, es decir, $x = \dfrac{\pi}{3} + n\pi$.
:::

:::osservazione
Una ecuación de la forma $a\sin^2 x + b\sin x \cos x + c\cos^2 x = d$, con $d \neq 0$, se reduce a una ecuación homogénea escribiendo $d = d\,(\sin^2 x + \cos^2 x)$, por la identidad fundamental. Por ejemplo
$$
\begin{aligned}
\sin^2 x + \sin x \cos x &= 1 \\[4pt]
\sin^2 x + \sin x \cos x &= \sin^2 x + \cos^2 x \\[4pt]
\sin x \cos x - \cos^2 x &= 0 \\[4pt]
\cos x\,(\sin x - \cos x) &= 0 .
\end{aligned}
$$
De $\cos x = 0$ se deduce que $x = \dfrac{\pi}{2} + n\pi$; de $\sin x = \cos x$, es decir, $\tan x = 1$, se deduce que $x = \dfrac{\pi}{4} + n\pi$.
:::

::::teorema{#angolo-aggiunto titolo="Método del ángulo auxiliar"}
Sean $a, b$ no ambos nulos y $R = \sqrt{a^2 + b^2}$. *Existe* un ángulo $\varphi$ tal que
$$
\begin{cases}
\cos\varphi = \dfrac{a}{R} \\[8pt]
\sin\varphi = \dfrac{b}{R}
\end{cases}
$$
y para todo $x$,
$$
a\sin x + b\cos x = R\sin(x + \varphi) .
$$
La igualdad se comprueba desarrollando $R\sin(x + \varphi)$ con la **fórmula de adición del seno**. Con esta forma, la ecuación lineal $a\sin x + b\cos x = c$ se convierte en la ecuación elemental $\sin(x + \varphi) = \dfrac{c}{R}$, que tiene soluciones *si y solo si* $|c| \leq R$.

:::dimostrazione
Se demuestra que el punto de coordenadas $\left(\dfrac{a}{R}, \dfrac{b}{R}\right)$ está en la circunferencia goniométrica y después se desarrolla $R\sin(x + \varphi)$. Puesto que $a$ y $b$ no son ambos nulos, $R > 0$ y las divisiones por $R$ están permitidas. Se tiene
$$
\left(\frac{a}{R}\right)^2 + \left(\frac{b}{R}\right)^2 = \frac{a^2 + b^2}{R^2} = 1 ,
$$
por lo que el punto está en la circunferencia goniométrica, y existe un ángulo $\varphi$ del cual es el punto asociado, es decir, con $\cos\varphi = \dfrac{a}{R}$ y $\sin\varphi = \dfrac{b}{R}$. Por la fórmula de adición del seno,
$$
\begin{aligned}
R\sin(x + \varphi) &= R\,(\sin x \cos\varphi + \cos x \sin\varphi) \\[6pt]
&= R\left(\sin x \cdot \frac{a}{R} + \cos x \cdot \frac{b}{R}\right) \\[6pt]
&= a\sin x + b\cos x .
\end{aligned}
$$
:::
::::

:::esempio
$\sin x + \sqrt{3}\cos x = 1$. Aquí $R = \sqrt{1 + 3} = 2$, y de $\cos\varphi = \dfrac{1}{2}$, $\sin\varphi = \dfrac{\sqrt{3}}{2}$ se deduce que $\varphi = \dfrac{\pi}{3}$. La ecuación se convierte en $2\sin\left(x + \dfrac{\pi}{3}\right) = 1$, es decir, $\sin\left(x + \dfrac{\pi}{3}\right) = \dfrac{1}{2}$, por tanto
$$
x + \frac{\pi}{3} = \frac{\pi}{6} + 2n\pi \quad \text{o} \quad x + \frac{\pi}{3} = \frac{5\pi}{6} + 2n\pi ,
$$
de donde $x = -\dfrac{\pi}{6} + 2n\pi$ o $x = \dfrac{\pi}{2} + 2n\pi$.

::grafico{f="sin(x)+sqrt(3)*cos(x);1" xmin=-3.5 xmax=6.5 ymin=-2.5 ymax=2.5 punti="-0.5236,1,pieno;1.5708,1,pieno,π/2;5.7596,1,pieno,11π/6" etichette="-1.75,1.3,−π/6" titolo="$y = \sin x + \sqrt{3}\cos x = 2\sin\left(x + \dfrac{\pi}{3}\right)$ oscila entre $-2$ y $2$ y corta a la recta $y = 1$ en $-\dfrac{\pi}{6}$ y $\dfrac{\pi}{2}$, salvo múltiplos de $2\pi$"}
:::

:::attenzione
Dividir por un factor que puede anularse **hace perder soluciones**. En la ecuación $\sin x \cos x = \cos x$, la factorización da $\cos x\,(\sin x - 1) = 0$, con las familias $x = \dfrac{\pi}{2} + n\pi$ (del primer factor) y $x = \dfrac{\pi}{2} + 2n\pi$ (del segundo, ya contenida en la primera); dividir por $\cos x$ habría dejado *solo* $\sin x = 1$.
:::

## Inecuaciones elementales

:::teorema{#disequazioni-goniometriche titolo="Inecuaciones elementales"}
La inecuación $\sin x > k$ con $|k| < 1$ se lee en la circunferencia goniométrica: las soluciones son los ángulos cuyo punto tiene ordenada mayor que $k$. El procedimiento en un periodo:

1. resolver la ecuación $\sin x = k$ en una vuelta, que da dos ángulos;
2. los dos puntos correspondientes dividen la circunferencia en dos arcos;
3. el arco cuyos puntos tienen ordenada mayor que $k$ da el intervalo de soluciones;
4. la solución general se obtiene sumando $2n\pi$ a los extremos del intervalo.

Para $\cos x > k$ el procedimiento es el mismo, con la abscisa en lugar de la ordenada. Si $k \geq 1$ la inecuación $\sin x > k$ **no tiene soluciones**, porque el seno no supera $1$; si $k = -1$ todos los $x$ son soluciones excepto $x = \dfrac{3\pi}{2} + 2n\pi$, donde el seno vale $-1$; si $k < -1$ *todo* $x \in \mathbb{R}$ es solución.
:::

:::esempio
$\sin x > \dfrac{1}{2}$. En $[0, 2\pi)$ la ecuación $\sin x = \dfrac{1}{2}$ tiene soluciones $\dfrac{\pi}{6}$ y $\dfrac{5\pi}{6}$; el arco de ordenada mayor que $\dfrac{1}{2}$ es el **superior**, por tanto las soluciones en un periodo son $\dfrac{\pi}{6} < x < \dfrac{5\pi}{6}$ y la solución general es
$$
\frac{\pi}{6} + 2n\pi < x < \frac{5\pi}{6} + 2n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{curve="cos(t),sin(t),0.5236,2.618;cos(t),sin(t),2.618,6.8068" uguale=1 xmin=-1.4 xmax=1.4 ymin=-1.3 ymax=1.3 segmenti="-1.4,0.5,1.4,0.5;0,0,0.866,0.5;0,0,-0.866,0.5" punti="0.866,0.5,vuoto,π/6;-0.866,0.5,vuoto,5π/6" titolo="$\sin x > \dfrac{1}{2}$: el arco continuo, de ordenada mayor que $\dfrac{1}{2}$, va de $\dfrac{\pi}{6}$ a $\dfrac{5\pi}{6}$, extremos excluidos"}
:::

:::esempio
$\cos x > -\dfrac{\sqrt{2}}{2}$. En $[0, 2\pi)$ la ecuación $\cos x = -\dfrac{\sqrt{2}}{2}$ tiene soluciones $\dfrac{3\pi}{4}$ y $\dfrac{5\pi}{4}$; el arco de abscisa mayor que $-\dfrac{\sqrt{2}}{2}$ es el que contiene el punto de ángulo $0$, por tanto las soluciones en $[0, 2\pi)$ son $\left[0, \dfrac{3\pi}{4}\right) \cup \left(\dfrac{5\pi}{4}, 2\pi\right)$, es decir, $0 \leq x < \dfrac{3\pi}{4}$ o $\dfrac{5\pi}{4} < x < 2\pi$, y la solución general es
$$
-\frac{3\pi}{4} + 2n\pi < x < \frac{3\pi}{4} + 2n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{f="cos(x);-0.7071" xmin=-6.5 xmax=6.5 ymin=-1.5 ymax=1.5 area="cos(x);-0.7071;-2.356;2.356|cos(x);-0.7071;3.927;6.5|cos(x);-0.7071;-6.5;-3.927" punti="-2.356,-0.7071,vuoto,−3π/4;2.356,-0.7071,vuoto,3π/4" titolo="$\cos x > -\dfrac{\sqrt{2}}{2}$: la gráfica del coseno está por encima de la recta $y = -\dfrac{\sqrt{2}}{2}$ para $-\dfrac{3\pi}{4} < x < \dfrac{3\pi}{4}$, salvo múltiplos de $2\pi$"}
:::

:::attenzione
Si el arco de soluciones contiene el punto de ángulo $0$, los ángulos hallados en $[0, 2\pi)$, tomados en el orden en que el arco los recorre, no forman un intervalo. Para $\cos x > -\dfrac{\sqrt{2}}{2}$ la expresión $\dfrac{5\pi}{4} + 2n\pi < x < \dfrac{3\pi}{4} + 2n\pi$ describe el conjunto vacío, porque $\dfrac{5\pi}{4} > \dfrac{3\pi}{4}$. El extremo $\dfrac{5\pi}{4}$ se sustituye por el ángulo $\dfrac{5\pi}{4} - 2\pi = -\dfrac{3\pi}{4}$, que determina el mismo punto, y se obtiene $-\dfrac{3\pi}{4} + 2n\pi < x < \dfrac{3\pi}{4} + 2n\pi$.
:::

:::esempio{titolo="Inecuación con la tangente"}
$\tan x > 1$. La tangente tiene periodo $\pi$ y es creciente en el intervalo $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, donde está definida. En este intervalo $\tan x = 1$ para $x = \dfrac{\pi}{4}$, por lo que la inecuación se cumple para $\dfrac{\pi}{4} < x < \dfrac{\pi}{2}$. El extremo $\dfrac{\pi}{2}$ queda excluido porque en él la tangente no está definida. Al sumar $n\pi$ se obtiene la solución general
$$
\frac{\pi}{4} + n\pi < x < \frac{\pi}{2} + n\pi, \qquad n \in \mathbb{Z} .
$$

::grafico{f="tan(x);1" xmin=-1.7 xmax=1.7 ymin=-3.5 ymax=3.5 asintoti="x=-1.5708;x=1.5708" segmenti="0.7854,0,0.7854,1" punti="0.7854,1,vuoto,π/4" titolo="$\tan x > 1$ en $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$: la gráfica de la tangente está por encima de la recta $y = 1$ para $\dfrac{\pi}{4} < x < \dfrac{\pi}{2}$"}
:::

## Inecuaciones reducibles a elementales

:::teorema{#disequazioni-riconducibili titolo="Inecuaciones de segundo grado y racionales"}
Una inecuación de segundo grado en una sola función trigonométrica, por ejemplo $a\sin^2 x + b\sin x + c > 0$, se resuelve con la sustitución $t = \sin x$:

1. resolver la inecuación algebraica $a t^2 + b t + c > 0$, que da uno o dos intervalos de valores de $t$;
2. intersecar estos intervalos con $[-1, 1]$, porque el seno toma solo valores en $[-1, 1]$;
3. cada condición sobre $t$ que queda es una inecuación elemental en $\sin x$, que se resuelve en la circunferencia goniométrica;
4. las soluciones de condiciones alternativas se unen, las de condiciones que deben cumplirse a la vez se intersecan.

En una inecuación racional $\dfrac{N(x)}{D(x)} > 0$ el signo de $N(x)$ y el de $D(x)$ se estudian por separado en un periodo y se comparan con la regla de los signos; los puntos en los que $D(x) = 0$ se excluyen en todo caso, porque en ellos la fracción no está definida.
:::

:::esempio
$2\sin^2 x - \sin x - 1 < 0$ en $[0, 2\pi)$. Con $t = \sin x$ el trinomio $2t^2 - t - 1$ tiene raíces $t = -\dfrac{1}{2}$ y $t = 1$, y puesto que el coeficiente de $t^2$ es positivo, el trinomio es negativo entre las raíces. Por tanto, la inecuación equivale al sistema
$$
\begin{cases}
\sin x > -\dfrac{1}{2} \\[8pt]
\sin x < 1
\end{cases}
$$
La primera inecuación se cumple en $\left[0, \dfrac{7\pi}{6}\right) \cup \left(\dfrac{11\pi}{6}, 2\pi\right)$, es decir, para $0 \leq x < \dfrac{7\pi}{6}$ o $\dfrac{11\pi}{6} < x < 2\pi$. La segunda se cumple para todo $x$ excepto $x = \dfrac{\pi}{2}$, donde el seno vale $1$. Por tanto, las soluciones son
$$
0 \leq x < \frac{\pi}{2}, \qquad \frac{\pi}{2} < x < \frac{7\pi}{6}, \qquad \frac{11\pi}{6} < x < 2\pi .
$$

::grafico{f="sin(x);-0.5;1" xmin=-0.3 xmax=6.6 ymin=-1.5 ymax=1.5 area="sin(x);-0.5;0;3.6652|sin(x);-0.5;5.7596;6.2832" punti="1.5708,1,vuoto,π/2;3.6652,-0.5,vuoto,7π/6;5.7596,-0.5,vuoto,11π/6" titolo="$-\dfrac{1}{2} < \sin x < 1$ en $[0, 2\pi)$: la gráfica del seno está por encima de la recta $y = -\dfrac{1}{2}$, y el punto $x = \dfrac{\pi}{2}$, donde $\sin x = 1$, queda excluido"}
:::
