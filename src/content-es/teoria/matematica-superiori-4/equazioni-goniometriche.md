---
titolo: "Ecuaciones trigonométricas"
sommario: "Cómo se resuelven las ecuaciones con senos, cosenos y tangentes, desde las ecuaciones elementales que se interpretan en la circunferencia goniométrica hasta las que se reducen a ellas, las lineales y las homogéneas, y cómo se expresan las soluciones en toda la recta real o en un intervalo dado."
---

## Ecuaciones trigonométricas y sus soluciones

:::definizione{#equazione-goniometrica titolo="Ecuación trigonométrica"}
Una **ecuación trigonométrica** es una ecuación en la que la incógnita $x$ aparece en el argumento de al menos una función trigonométrica, es decir, de un seno, un coseno, una tangente o una cotangente. Por ejemplo, son trigonométricas las ecuaciones
$$
2\sin x = 1 ,
\qquad
\cos (2x) = \cos x ,
\qquad
\tan^2 x - 3 = 0 .
$$
Una **solución** es un número real que pertenece al dominio de todas las expresiones de la ecuación y que, al sustituir a $x$, hace que los dos miembros sean iguales. El número $\dfrac{\pi}{6}$ es una solución de $2\sin x = 1$, porque $2 \sin \dfrac{\pi}{6} = 2 \cdot \dfrac{1}{2} = 1$. En cambio, el número $\dfrac{\pi}{3}$ no lo es, porque $2\sin\dfrac{\pi}{3} = \sqrt{3}$ y $\sqrt{3} \neq 1$.

Cuando la ecuación contiene una tangente o una fracción, antes de resolverla se escriben las **condiciones de existencia**. En la ecuación $\tan x = 2\sin x$ se exige $\cos x \neq 0$, es decir, $x \neq \dfrac{\pi}{2} + k\pi$, porque en los puntos excluidos la tangente no está definida.
:::

:::osservazione{#soluzioni-periodiche titolo="Infinitas soluciones y periodicidad"}
El seno y el coseno tienen periodo $2\pi$ y la tangente tiene periodo $\pi$. Si $x_0$ es solución de $2\sin x = 1$, también lo son $x_0 + 2\pi$, $x_0 + 4\pi$ y $x_0 - 2\pi$, porque el seno toma el mismo valor en estos puntos. Por tanto, si una ecuación trigonométrica periódica tiene una solución, tiene infinitas.

Para expresarlas todas a la vez se usa un número entero $k$, que puede ser positivo, negativo o nulo, y se escribe $k \in \mathbb{Z}$. Las soluciones de $2\sin x = 1$ que se obtienen a partir de $\dfrac{\pi}{6}$ son
$$
x = \frac{\pi}{6} + 2k\pi , \qquad k \in \mathbb{Z} .
$$
Con $k = 0$ se obtiene $\dfrac{\pi}{6}$, con $k = 1$ se obtiene $\dfrac{13\pi}{6}$ y con $k = -1$ se obtiene $-\dfrac{11\pi}{6}$. Una expresión de este tipo se llama **familia de soluciones** y la unión de todas las familias es la **solución general** de la ecuación. En todo el tema, $k$ representa siempre un número entero cualquiera.
:::

:::richiamo{titolo="Funciones trigonométricas inversas"}
Para $-1 \leq m \leq 1$ se cumple que
$$
\arcsin m \in \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right] \text{ y } \sin(\arcsin m) = m ,
\qquad
\arccos m \in [0, \pi] \text{ y } \cos(\arccos m) = m .
$$
Para todo $m$ real se cumple que
$$
\arctan m \in \left( -\frac{\pi}{2}, \frac{\pi}{2} \right) \text{ y } \tan(\arctan m) = m .
$$
:::

## Ecuaciones elementales con el seno

::::teorema{#equazione-seno titolo="Ecuación elemental sin x = m"}
Sea $m$ un número real.
- Si $m < -1$ o $m > 1$, la ecuación $\sin x = m$ **no tiene soluciones**.
- Si $-1 \leq m \leq 1$, tomando $\alpha = \arcsin m$, las soluciones son
$$
x = \alpha + 2k\pi
\qquad \text{o} \qquad
x = \pi - \alpha + 2k\pi ,
\qquad k \in \mathbb{Z} .
$$

Con este teorema, la ecuación se resuelve en dos pasos. Se busca un ángulo $\alpha$ cuyo seno sea $m$ y luego se escriben las dos familias. Para $\sin x = \dfrac{1}{2}$ se tiene $\alpha = \dfrac{\pi}{6}$, por lo que las soluciones son $x = \dfrac{\pi}{6} + 2k\pi$ o $x = \dfrac{5\pi}{6} + 2k\pi$, ya que $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5,P₁;0,0,-0.866,0.5,P₂" segmenti="-1.4,0.5,1.4,0.5;0.866,0,0.866,0.5;-0.866,0,-0.866,0.5" punti="0.866,0.5,pieno;-0.866,0.5,pieno" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="La recta $y = \dfrac{1}{2}$ corta la circunferencia goniométrica en $P_1$, de ángulo $\dfrac{\pi}{6}$, y en $P_2$, de ángulo $\dfrac{5\pi}{6}$. Son los dos puntos cuyo ángulo tiene seno $\dfrac{1}{2}$"}

:::dimostrazione
La idea es interpretar la ecuación en la circunferencia goniométrica, donde el seno de un ángulo es la ordenada del punto correspondiente. Resolver $\sin x = m$ equivale, por tanto, a hallar los puntos de la circunferencia de ordenada $m$, es decir, los puntos comunes a la circunferencia $X^2 + Y^2 = 1$ y a la recta horizontal $Y = m$.

Si $|m| > 1$, la recta $Y = m$ queda fuera de la franja $-1 \leq Y \leq 1$ que contiene la circunferencia, por lo que no tiene puntos en común con ella y la ecuación no tiene soluciones.

Si $|m| \leq 1$, el ángulo $\alpha = \arcsin m$ tiene seno $m$, así que el punto $P_1 = (\cos\alpha, \sin\alpha)$ pertenece a la recta. El punto $P_2$, simétrico de $P_1$ respecto del eje $y$, tiene la misma ordenada y corresponde al ángulo $\pi - \alpha$, porque $\sin(\pi - \alpha) = \sin\alpha$ por la fórmula de los arcos suplementarios. Una recta horizontal corta la circunferencia a lo sumo en dos puntos, por lo que $P_1$ y $P_2$ son los únicos puntos de ordenada $m$ y coinciden cuando la recta es tangente. Todo ángulo cuyo lado final pasa por $P_1$ difiere de $\alpha$ en un múltiplo de $2\pi$ y todo ángulo cuyo lado final pasa por $P_2$ difiere de $\pi - \alpha$ en un múltiplo de $2\pi$. Así se obtienen las dos familias del enunciado.
:::
::::

:::esempio{titolo="Una ecuación con un valor notable"}
Se resuelve $2\sin x + \sqrt{2} = 0$. Se despeja el seno y se obtiene $\sin x = -\dfrac{\sqrt{2}}{2}$, que está comprendido entre $-1$ y $1$. Se tiene $\alpha = \arcsin\left(-\dfrac{\sqrt{2}}{2}\right) = -\dfrac{\pi}{4}$, por lo que
$$
x = -\frac{\pi}{4} + 2k\pi
\qquad \text{o} \qquad
x = \pi + \frac{\pi}{4} + 2k\pi = \frac{5\pi}{4} + 2k\pi .
$$
La primera familia también se puede escribir como $x = \dfrac{7\pi}{4} + 2k\pi$, porque $-\dfrac{\pi}{4}$ y $\dfrac{7\pi}{4}$ difieren en $2\pi$. En $[0, 2\pi)$, las soluciones son $\dfrac{5\pi}{4}$ y $\dfrac{7\pi}{4}$, la primera en el tercer cuadrante y la segunda en el cuarto, donde el seno es negativo.
:::

:::esempio{titolo="Una ecuación con un valor no notable"}
La ecuación $3\sin x = 1$ equivale a $\sin x = \dfrac{1}{3}$. El número $\dfrac{1}{3}$ está comprendido entre $-1$ y $1$, pero no es el seno de un ángulo notable. Las soluciones se expresan mediante el arcoseno.
$$
x = \arcsin\frac{1}{3} + 2k\pi
\qquad \text{o} \qquad
x = \pi - \arcsin\frac{1}{3} + 2k\pi .
$$
Con la calculadora en modo radianes se obtiene $\arcsin\dfrac{1}{3} \approx 0{,}340$, por lo que en $[0, 2\pi)$ las soluciones son aproximadamente $0{,}340$ y $2{,}802$. En cambio, la ecuación $3\sin x = 4$ **no tiene soluciones**, porque equivale a $\sin x = \dfrac{4}{3}$ y $\dfrac{4}{3} > 1$.
:::

:::osservazione{titolo="Interpretación gráfica"}
Las soluciones de $\sin x = m$ son también las abscisas de los puntos en los que la gráfica de $y = \sin x$ corta la recta horizontal $y = m$. La gráfica permite visualizar en conjunto las infinitas soluciones. Para $m = \dfrac{1}{2}$, la distancia entre dos puntos consecutivos de una misma familia es $2\pi$ y los puntos de las dos familias se alternan.

::grafico{f="sin(x);0.5" punti="-5.7596,0.5,pieno;-3.6652,0.5,pieno;0.5236,0.5,pieno;2.6180,0.5,pieno;6.8068,0.5,pieno;8.9012,0.5,pieno" xmin=-7 xmax=10 ymin=-1.5 ymax=1.5 legenda="y = \sin x;y = \dfrac{1}{2}" titolo="La gráfica de $\sin x$ corta la recta $y = \dfrac{1}{2}$ en los puntos de abscisas $\dfrac{\pi}{6} + 2k\pi$ y $\dfrac{5\pi}{6} + 2k\pi$. Aquí se muestran los que cumplen $k = -1, 0, 1$"}

:::

:::teorema{#casi-particolari titolo="Casos particulares de las ecuaciones con el seno y el coseno"}
Para $m = 0$ y $m = \pm 1$, las dos familias se pueden reunir en una sola.
$$
\begin{aligned}
\sin x = 0 &\iff x = k\pi , \\[4pt]
\sin x = 1 &\iff x = \frac{\pi}{2} + 2k\pi , \\[4pt]
\sin x = -1 &\iff x = -\frac{\pi}{2} + 2k\pi , \\[4pt]
\cos x = 0 &\iff x = \frac{\pi}{2} + k\pi , \\[4pt]
\cos x = 1 &\iff x = 2k\pi , \\[4pt]
\cos x = -1 &\iff x = \pi + 2k\pi .
\end{aligned}
$$
Las fórmulas se deducen del teorema sobre la ecuación elemental. Para $\sin x = 1$ se tiene $\alpha = \dfrac{\pi}{2}$ y $\pi - \alpha = \dfrac{\pi}{2}$, por lo que las dos familias coinciden. En la circunferencia, la recta $Y = 1$ es tangente en el punto $(0, 1)$. Para $\sin x = 0$, las familias son $2k\pi$ y $\pi + 2k\pi$, es decir, todos los múltiplos pares e impares de $\pi$, que juntos forman $k\pi$. Por ejemplo, $\sin (3x) = 0$ da $3x = k\pi$, por lo que $x = \dfrac{k\pi}{3}$.
:::

## Ecuaciones elementales con el coseno y la tangente

::::teorema{#equazione-coseno titolo="Ecuación elemental cos x = m"}
Sea $m$ un número real.
- Si $m < -1$ o $m > 1$, la ecuación $\cos x = m$ **no tiene soluciones**.
- Si $-1 \leq m \leq 1$, tomando $\beta = \arccos m$, las soluciones son
$$
x = \beta + 2k\pi
\qquad \text{o} \qquad
x = -\beta + 2k\pi ,
\qquad k \in \mathbb{Z} ,
$$
que se escriben de forma abreviada como $x = \pm \beta + 2k\pi$.

Para $\cos x = -\dfrac{1}{2}$ se tiene $\beta = \arccos\left(-\dfrac{1}{2}\right) = \dfrac{2\pi}{3}$, por lo que las soluciones son $x = \pm\dfrac{2\pi}{3} + 2k\pi$. En $[0, 2\pi)$ se obtienen $\dfrac{2\pi}{3}$ y $-\dfrac{2\pi}{3} + 2\pi = \dfrac{4\pi}{3}$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,-0.5,0.866,P₁;0,0,-0.5,-0.866,P₂" segmenti="-0.5,-1.4,-0.5,1.4" punti="-0.5,0.866,pieno;-0.5,-0.866,pieno" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="La recta $x = -\dfrac{1}{2}$ corta la circunferencia goniométrica en $P_1$, de ángulo $\dfrac{2\pi}{3}$, y en $P_2$, de ángulo $-\dfrac{2\pi}{3}$, simétricos respecto del eje $x$"}

:::dimostrazione
La idea es la misma que en la ecuación con el seno, usando las abscisas en lugar de las ordenadas. El coseno de un ángulo es la abscisa del punto correspondiente de la circunferencia goniométrica, por lo que se buscan los puntos comunes a la circunferencia y a la recta vertical $X = m$.

Si $|m| > 1$, la recta es exterior a la circunferencia y no hay soluciones. Si $|m| \leq 1$, el ángulo $\beta = \arccos m$ tiene coseno $m$, por lo que el punto $P_1 = (\cos\beta, \sin\beta)$ pertenece a la recta. Su simétrico $P_2$ respecto del eje $x$ tiene la misma abscisa y corresponde al ángulo $-\beta$, porque $\cos(-\beta) = \cos\beta$ por la fórmula de los arcos opuestos. La recta vertical corta la circunferencia a lo sumo en dos puntos, que coinciden si la recta es tangente, por lo que las soluciones son los ángulos cuyo lado final pasa por $P_1$ o por $P_2$, es decir, $\beta + 2k\pi$ y $-\beta + 2k\pi$.
:::
::::

:::attenzione
La segunda familia de la ecuación con el coseno es $-\beta + 2k\pi$, mientras que la segunda familia de la ecuación con el seno es $\pi - \alpha + 2k\pi$. Intercambiar las dos fórmulas lleva a valores incorrectos. Para $\cos x = \dfrac{1}{2}$, la fórmula del seno daría $x = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$, pero $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$. El valor correcto de la segunda familia es $x = -\dfrac{\pi}{3}$, cuyo coseno es $\dfrac{1}{2}$.
:::

::::teorema{#equazione-tangente titolo="Ecuación elemental tan x = m"}
Para todo número real $m$, la ecuación $\tan x = m$ tiene las soluciones
$$
x = \arctan m + k\pi , \qquad k \in \mathbb{Z} .
$$

A diferencia del seno y del coseno, la tangente toma todos los valores reales, por lo que no hay ninguna condición sobre $m$ y basta una sola familia de periodo $\pi$. Para $\tan x = \sqrt{3}$ se tiene $\arctan\sqrt{3} = \dfrac{\pi}{3}$, por lo que $x = \dfrac{\pi}{3} + k\pi$. En $[0, 2\pi)$, las soluciones son $\dfrac{\pi}{3}$ y $\dfrac{4\pi}{3}$.

::grafico{curve="cos(t),sin(t),0,6.29" linee="1,-2 1,2" segmenti="-1.155,-2,1.155,2" punti="0.5,0.866,pieno,P₁;-0.5,-0.866,pieno,P₂;1,1.732,pieno,T" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda=0 titolo="El punto $T(1, \sqrt{3})$ pertenece a la recta $x = 1$. La recta $OT$ corta la circunferencia en $P_1$, de ángulo $\dfrac{\pi}{3}$, y en $P_2$, de ángulo $\dfrac{4\pi}{3}$, y ambos ángulos tienen tangente $\sqrt{3}$"}

:::dimostrazione
La idea es usar la recta tangente a la circunferencia goniométrica en el punto $(1, 0)$, es decir, la recta $X = 1$. Si el punto $P$ correspondiente al ángulo $x$ no está en el eje $y$, la recta $OP$ corta la recta $X = 1$ en el punto $T(1, \tan x)$, porque la recta $OP$ tiene pendiente $\dfrac{\sin x}{\cos x} = \tan x$. Resolver $\tan x = m$ equivale, por tanto, a hallar los ángulos cuyo lado final está contenido en la recta que pasa por $O$ y por $T(1, m)$.

Esta recta corta la circunferencia en dos puntos diametralmente opuestos. Uno de ellos corresponde al ángulo $\arctan m$, cuya tangente es $m$, y el otro corresponde al ángulo $\arctan m + \pi$. Las soluciones son los ángulos cuyo lado final pasa por uno de los dos puntos, es decir, $\arctan m + 2k\pi$ o $\arctan m + \pi + 2k\pi$. Los números de la forma $2k\pi$ y $\pi + 2k\pi$ constituyen, en conjunto, todos los múltiplos enteros de $\pi$, por lo que las dos familias se reúnen en $x = \arctan m + k\pi$.
:::
::::

:::osservazione{titolo="Ecuaciones con la cotangente"}
La cotangente se define como $\cot x = \dfrac{\cos x}{\sin x}$ para $x \neq k\pi$. Si $m \neq 0$, la ecuación $\cot x = m$ equivale a $\tan x = \dfrac{1}{m}$, porque en todo punto en que ambas están definidas, la cotangente es la recíproca de la tangente. Por ejemplo, $\cot x = -1$ equivale a $\tan x = -1$, que da $x = -\dfrac{\pi}{4} + k\pi$. Para $m = 0$, la ecuación $\cot x = 0$ equivale a $\cos x = 0$, con $\sin x \neq 0$, por lo que las soluciones son $x = \dfrac{\pi}{2} + k\pi$.
:::

## Ecuaciones con el mismo seno, coseno o tangente

:::teorema{#stesso-seno titolo="Ecuaciones del tipo sin f(x) = sin g(x)"}
Sean $f(x)$ y $g(x)$ dos expresiones en la incógnita $x$, definidas para los mismos valores. Se cumplen las equivalencias
$$
\begin{aligned}
\sin f(x) = \sin g(x) &\iff f(x) = g(x) + 2k\pi \ \text{ o } \ f(x) = \pi - g(x) + 2k\pi , \\[6pt]
\cos f(x) = \cos g(x) &\iff f(x) = g(x) + 2k\pi \ \text{ o } \ f(x) = -g(x) + 2k\pi , \\[6pt]
\tan f(x) = \tan g(x) &\iff f(x) = g(x) + k\pi ,
\end{aligned}
$$
donde en la última fila las dos tangentes deben estar definidas. Las equivalencias se deducen de los teoremas sobre las ecuaciones elementales. Fijado $x$, el número $m = \sin g(x)$ es el seno del ángulo $g(x)$ y los ángulos que tienen ese seno son $g(x) + 2k\pi$ y $\pi - g(x) + 2k\pi$.

Por ejemplo, $\sin (3x) = \sin x$ da dos ecuaciones de primer grado en $x$.
$$
\begin{aligned}
3x = x + 2k\pi &\implies 2x = 2k\pi \implies x = k\pi , \\[6pt]
3x = \pi - x + 2k\pi &\implies 4x = \pi + 2k\pi \implies x = \frac{\pi}{4} + \frac{k\pi}{2} .
\end{aligned}
$$
Al dividir por $2$ y por $4$ se divide también el término $2k\pi$, por lo que cambia el periodo de las familias.

::grafico{f="sin(3*x);sin(x)" punti="0,0,pieno;0.7854,0.7071,pieno;2.3562,0.7071,pieno;3.1416,0,pieno;3.9270,-0.7071,pieno;5.4978,-0.7071,pieno;6.2832,0,pieno" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \sin 3x;y = \sin x" titolo="En $[0, 2\pi]$, las gráficas de $\sin 3x$ y de $\sin x$ se cortan en los puntos de abscisas $0$, $\pi$, $2\pi$, $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$ y $\dfrac{7\pi}{4}$"}

:::

:::esempio{titolo="Una ecuación del tipo cos f(x) = cos g(x)"}
Se resuelve $\cos (2x) = \cos\left(x + \dfrac{\pi}{3}\right)$. Por el teorema anterior se tiene
$$
\begin{aligned}
2x = x + \frac{\pi}{3} + 2k\pi &\implies x = \frac{\pi}{3} + 2k\pi , \\[6pt]
2x = -x - \frac{\pi}{3} + 2k\pi &\implies 3x = -\frac{\pi}{3} + 2k\pi \implies x = -\frac{\pi}{9} + \frac{2k\pi}{3} .
\end{aligned}
$$
En la segunda familia se cambia de signo toda la expresión $x + \dfrac{\pi}{3}$. Para $x = \dfrac{\pi}{3}$, que pertenece a la primera familia, ambos miembros valen $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$.
:::

:::teorema{#seno-uguale-coseno titolo="Ecuaciones que se reducen a una igualdad de senos o de cosenos"}
Con las fórmulas de los arcos asociados, una ecuación con funciones distintas o con un signo menos se reduce a una de las equivalencias anteriores.
$$
\begin{aligned}
\sin f(x) = \cos g(x) &\iff \sin f(x) = \sin\left( \frac{\pi}{2} - g(x) \right) , \\[6pt]
\sin f(x) = -\sin g(x) &\iff \sin f(x) = \sin\big( -g(x) \big) , \\[6pt]
\cos f(x) = -\cos g(x) &\iff \cos f(x) = \cos\big( \pi - g(x) \big) .
\end{aligned}
$$
En la primera fila se usa $\cos\alpha = \sin\left(\dfrac{\pi}{2} - \alpha\right)$, en la segunda $-\sin\alpha = \sin(-\alpha)$ y en la tercera $-\cos\alpha = \cos(\pi - \alpha)$. Por ejemplo, $\sin x = \cos x$ se convierte en $\sin x = \sin\left(\dfrac{\pi}{2} - x\right)$. La primera familia da $2x = \dfrac{\pi}{2} + 2k\pi$, es decir, $x = \dfrac{\pi}{4} + k\pi$. La segunda da $x = \pi - \dfrac{\pi}{2} + x + 2k\pi$, es decir, $0 = \dfrac{\pi}{2} + 2k\pi$, que es falsa para todo $k$ entero, por lo que no aporta soluciones. Por tanto, las soluciones son $x = \dfrac{\pi}{4} + k\pi$.
:::

:::osservazione{#argomento-lineare titolo="Ecuaciones con argumento ax + b"}
Cuando el argumento es una expresión de primer grado $ax + b$, con $a \neq 0$, primero se resuelve la ecuación elemental respecto del ángulo $t = ax + b$ y luego se despeja $x$ en cada familia. El periodo de las familias de soluciones respecto de $x$ pasa a ser $\dfrac{2\pi}{|a|}$ para el seno y el coseno y $\dfrac{\pi}{|a|}$ para la tangente.

Para $\tan\left(2x - \dfrac{\pi}{4}\right) = 1$ se tiene $2x - \dfrac{\pi}{4} = \dfrac{\pi}{4} + k\pi$, por lo que $2x = \dfrac{\pi}{2} + k\pi$ y $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Las condiciones de existencia exigen $2x - \dfrac{\pi}{4} \neq \dfrac{\pi}{2} + k\pi$ y se cumplen para todas las soluciones obtenidas, porque en ellas la tangente vale $1$.
:::

## Ecuaciones que se reducen a ecuaciones elementales

:::teorema{#sostituzione titolo="Ecuaciones resueltas mediante un cambio de variable"}
Si en la ecuación aparece una sola función trigonométrica de la incógnita, por ejemplo, solo $\sin x$, se toma $t = \sin x$ y se resuelve la ecuación algebraica en $t$. Para cada solución $t_0$ se resuelve después la ecuación elemental $\sin x = t_0$. Con $t = \sin x$ o $t = \cos x$ solo se admiten las soluciones que cumplen la condición $-1 \leq t \leq 1$. Con $t = \tan x$ se admiten todas las soluciones reales.

Por ejemplo,
$$
2\sin^2 x - \sin x - 1 = 0
\qquad \xrightarrow{\ t \, = \, \sin x \ } \qquad
2t^2 - t - 1 = 0 .
$$
El discriminante es $\Delta = 1 + 8 = 9$, por lo que $t = \dfrac{1 \pm 3}{4}$, es decir, $t = 1$ o $t = -\dfrac{1}{2}$. Ambos valores están comprendidos entre $-1$ y $1$. La ecuación $\sin x = 1$ da $x = \dfrac{\pi}{2} + 2k\pi$ y la ecuación $\sin x = -\dfrac{1}{2}$ da $x = -\dfrac{\pi}{6} + 2k\pi$ o $x = \dfrac{7\pi}{6} + 2k\pi$.
:::

:::esempio{titolo="Un cambio de variable con un valor no admisible"}
La ecuación $2\cos^2 x + 3\sin x - 3 = 0$ contiene dos funciones distintas. Mediante la identidad fundamental $\cos^2 x = 1 - \sin^2 x$ se transforma en
$$
2 - 2\sin^2 x + 3\sin x - 3 = 0
\iff
2\sin^2 x - 3\sin x + 1 = 0 .
$$
Con $t = \sin x$ se tiene $2t^2 - 3t + 1 = 0$, cuyo discriminante es $\Delta = 9 - 8 = 1$ y cuyas soluciones son $t = 1$ y $t = \dfrac{1}{2}$. Por tanto, $x = \dfrac{\pi}{2} + 2k\pi$, $x = \dfrac{\pi}{6} + 2k\pi$ o $x = \dfrac{5\pi}{6} + 2k\pi$. En cambio, si se resuelve $\sin^2 x - 3\sin x + 2 = 0$, se obtienen $t = 1$ y $t = 2$. El valor $t = 2$ no es admisible, porque el seno no supera a $1$, y solo quedan las soluciones de $\sin x = 1$.
:::

:::teorema{#annullamento-prodotto titolo="Ecuaciones resueltas por factorización"}
Por la **propiedad del producto nulo**, un producto de factores es cero si y solo si al menos un factor es cero. Por tanto, en el dominio común de los factores, una ecuación escrita en la forma $A(x) \cdot B(x) = 0$ se descompone en las ecuaciones $A(x) = 0$ y $B(x) = 0$, y el conjunto de soluciones es la unión de los conjuntos de soluciones de ambas.

Por ejemplo, $2\sin x \cos x - \sin x = 0$ se factoriza sacando $\sin x$ como factor común.
$$
\sin x \, (2\cos x - 1) = 0 .
$$
El primer factor se anula para $x = k\pi$ y el segundo para $\cos x = \dfrac{1}{2}$, es decir, para $x = \pm\dfrac{\pi}{3} + 2k\pi$. Las soluciones forman estas tres familias.
:::

:::attenzione
Dividir ambos miembros por una expresión que contiene la incógnita puede hacer que se pierdan soluciones. En la ecuación $\sin x \cos x = \sin x$, la división por $\sin x$ lleva a $\cos x = 1$, es decir, a $x = 2k\pi$. Sin embargo, los valores $x = \pi + 2k\pi$ son soluciones de la ecuación inicial, porque $\sin\pi \cos\pi = 0 = \sin\pi$, y se han perdido al dividir. Si se saca factor común y se escribe $\sin x\,(\cos x - 1) = 0$, se obtienen todas las soluciones $x = k\pi$.
:::

:::teorema{#uso-formule titolo="Ecuaciones resueltas con fórmulas trigonométricas"}
Cuando la ecuación contiene ángulos distintos, como $x$ y $2x$, o sumas de senos y cosenos, las fórmulas trigonométricas permiten transformarla en una ecuación con un solo ángulo o en un producto. Las más usadas son las fórmulas del ángulo doble y las de transformación de sumas y diferencias en productos, que se estudian en el tema de fórmulas trigonométricas.

Por ejemplo, $\cos (2x) + \cos x = 0$ contiene los ángulos $2x$ y $x$. Con $\cos (2x) = 2\cos^2 x - 1$ se obtiene
$$
2\cos^2 x + \cos x - 1 = 0
\iff
(2\cos x - 1)(\cos x + 1) = 0 ,
$$
por lo que $\cos x = \dfrac{1}{2}$ o $\cos x = -1$, y las soluciones son $x = \pm\dfrac{\pi}{3} + 2k\pi$ o $x = \pi + 2k\pi$.
:::

:::richiamo{titolo="Fórmulas del ángulo doble y de transformación de sumas y diferencias en productos"}
Para cualesquiera números reales $\alpha$, $p$ y $q$ se cumple que
$$
\sin (2\alpha) = 2\sin\alpha\cos\alpha ,
\qquad
\cos (2\alpha) = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha ,
$$
$$
\sin p - \sin q = 2\cos\frac{p + q}{2}\sin\frac{p - q}{2} ,
\qquad
\sin p + \sin q = 2\sin\frac{p + q}{2}\cos\frac{p - q}{2} .
$$
:::

:::esempio{titolo="Una ecuación resuelta transformando una diferencia en producto"}
Se resuelve $\sin (3x) - \sin x = 0$. Al aplicar la fórmula de la diferencia de dos senos, con $p = 3x$ y $q = x$, se tiene $\dfrac{p + q}{2} = 2x$ y $\dfrac{p - q}{2} = x$, por lo que
$$
2\cos (2x) \sin x = 0 .
$$
El factor $\sin x$ se anula para $x = k\pi$. El factor $\cos (2x)$ se anula para $2x = \dfrac{\pi}{2} + k\pi$, es decir, para $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Se recuperan las soluciones de $\sin (3x) = \sin x$, obtenidas antes con el teorema sobre la igualdad de senos.
:::

:::esempio{titolo="Una ecuación con condiciones de existencia"}
En la ecuación $\tan x = 2\sin x$, la tangente está definida para $\cos x \neq 0$. Con esta condición se escribe $\tan x = \dfrac{\sin x}{\cos x}$ y se multiplican ambos miembros por $\cos x$.
$$
\sin x = 2\sin x\cos x
\iff
\sin x\,(1 - 2\cos x) = 0 .
$$
Se obtienen $\sin x = 0$, es decir, $x = k\pi$, y $\cos x = \dfrac{1}{2}$, es decir, $x = \pm\dfrac{\pi}{3} + 2k\pi$. En todos estos puntos el coseno vale $\pm 1$ o $\dfrac{1}{2}$, por lo que se cumplen las condiciones de existencia y todas las soluciones son admisibles.
:::

## Ecuaciones lineales en seno y coseno

:::definizione{#equazioni-lineari titolo="Ecuación lineal en seno y coseno"}
Una **ecuación lineal** en seno y coseno tiene la forma
$$
a\sin x + b\cos x = c ,
$$
donde $a$, $b$ y $c$ son números reales y tanto $a$ como $b$ son distintos de $0$. Si $c = 0$, la ecuación se llama **homogénea de primer grado** y se resuelve dividiendo por $\cos x$. La división es válida porque los puntos en los que $\cos x = 0$ no son soluciones. En efecto, en esos puntos $\sin x = \pm 1$, por lo que $a\sin x \neq 0$. Por ejemplo, $\sin x - \sqrt{3}\cos x = 0$ se convierte en $\tan x = \sqrt{3}$ y las soluciones son $x = \dfrac{\pi}{3} + k\pi$.

Si $c \neq 0$, la ecuación no se reduce a una sola función mediante una división. Para resolverla se usan tres métodos que se ilustran con la misma ecuación $\sin x + \cos x = 1$.
:::

:::richiamo{titolo="Ángulo auxiliar"}
Sean $a$ y $b$ dos números que no son ambos nulos y sea $r = \sqrt{a^2 + b^2}$. Existe un ángulo $\varphi$ tal que $\cos\varphi = \dfrac{a}{r}$ y $\sin\varphi = \dfrac{b}{r}$, y para todo $x$ real se cumple que
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
:::

:::teorema{#angolo-aggiunto titolo="Método del ángulo auxiliar"}
Con el ángulo auxiliar, la ecuación $a\sin x + b\cos x = c$ se convierte en
$$
r\sin(x + \varphi) = c
\iff
\sin(x + \varphi) = \frac{c}{r} ,
$$
que es una ecuación elemental de argumento $x + \varphi$. Se deduce que la ecuación lineal tiene soluciones si y solo si $|c| \leq r$, es decir, si y solo si $c^2 \leq a^2 + b^2$.

Para $\sin x + \cos x = 1$ se tiene $a = b = 1$ y $r = \sqrt{2}$, por lo que $\cos\varphi = \sin\varphi = \dfrac{1}{\sqrt{2}}$ y $\varphi = \dfrac{\pi}{4}$. La ecuación se convierte en $\sin\left(x + \dfrac{\pi}{4}\right) = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, así que
$$
x + \frac{\pi}{4} = \frac{\pi}{4} + 2k\pi
\qquad \text{o} \qquad
x + \frac{\pi}{4} = \frac{3\pi}{4} + 2k\pi ,
$$
es decir, $x = 2k\pi$ o $x = \dfrac{\pi}{2} + 2k\pi$. En cambio, la ecuación $\sin x + \cos x = 2$ no tiene soluciones porque $2 > \sqrt{2}$.
:::

:::richiamo{titolo="Fórmulas paramétricas"}
Si $x \neq \pi + 2k\pi$ y $t = \tan\dfrac{x}{2}$, entonces
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
:::

::::teorema{#metodo-parametriche titolo="Método de las fórmulas paramétricas"}
Para resolver $a\sin x + b\cos x = c$ se siguen dos pasos.
- Se comprueba por separado si los valores $x = \pi + 2k\pi$ son soluciones sustituyendo $\sin x = 0$ y $\cos x = -1$. Estos valores son soluciones si y solo si $-b = c$.
- Para $x \neq \pi + 2k\pi$ se aplican las fórmulas paramétricas con $t = \tan\dfrac{x}{2}$, se resuelve la ecuación en $t$ y se despeja $x$ a partir de $\tan\dfrac{x}{2} = t$.

Para $\sin x + \cos x = 1$, la comprobación da $0 + (-1) = -1 \neq 1$, por lo que $x = \pi + 2k\pi$ no es solución. Con las fórmulas paramétricas, al multiplicar por $1 + t^2 > 0$ se obtiene
$$
2t + 1 - t^2 = 1 + t^2
\iff
2t^2 - 2t = 0
\iff
2t\,(t - 1) = 0 .
$$
De $t = 0$ se deduce $\dfrac{x}{2} = k\pi$, es decir, $x = 2k\pi$. De $t = 1$ se deduce $\dfrac{x}{2} = \dfrac{\pi}{4} + k\pi$, es decir, $x = \dfrac{\pi}{2} + 2k\pi$.

:::dimostrazione
La comprobación por separado es necesaria porque las fórmulas paramétricas solo son válidas donde existe $\tan\dfrac{x}{2}$, es decir, para $\dfrac{x}{2} \neq \dfrac{\pi}{2} + k\pi$. Al multiplicar por $2$ se obtiene la condición $x \neq \pi + 2k\pi$. Por tanto, los valores $x = \pi + 2k\pi$ quedan excluidos del cambio de variable y la ecuación en $t$ no puede proporcionarlos ni siquiera cuando son soluciones. En estos puntos, $\sin x = 0$ y $\cos x = -1$, por lo que el primer miembro vale $-b$ y los puntos son soluciones si y solo si $-b = c$. Para los demás valores de $x$, la sustitución es una igualdad y la ecuación en $t$ es equivalente a la inicial.
:::
::::

:::esempio{titolo="Un caso en que x = π + 2kπ es solución"}
En la ecuación $\sin x - \cos x = 1$ se tiene $b = -1$ y $c = 1$, por lo que $-b = c$ y los valores $x = \pi + 2k\pi$ son soluciones, ya que $\sin\pi - \cos\pi = 0 + 1 = 1$. Con las fórmulas paramétricas se obtiene $2t - 1 + t^2 = 1 + t^2$, es decir, $t = 1$, de donde $x = \dfrac{\pi}{2} + 2k\pi$. Sin la comprobación por separado se habría perdido la familia $x = \pi + 2k\pi$. Por tanto, las soluciones son $x = \dfrac{\pi}{2} + 2k\pi$ o $x = \pi + 2k\pi$.
:::

:::teorema{#metodo-grafico titolo="Método gráfico"}
Se toman $X = \cos x$ y $Y = \sin x$. El punto $(X, Y)$ pertenece a la circunferencia goniométrica, por lo que la ecuación $a\sin x + b\cos x = c$ equivale al sistema
$$
\begin{cases}
bX + aY = c \\[4pt]
X^2 + Y^2 = 1
\end{cases}
$$
Las soluciones del sistema son los puntos en los que la recta $bX + aY = c$ corta la circunferencia. Para cada punto obtenido se determina el ángulo $x$ con $\cos x = X$ y $\sin x = Y$. La recta puede ser secante, tangente o exterior y, según el caso, la ecuación tiene dos familias de soluciones, una sola familia o ninguna solución.

Para $\sin x + \cos x = 1$, el sistema está formado por $X + Y = 1$ y $X^2 + Y^2 = 1$. Al sustituir $Y = 1 - X$ se obtiene $X^2 + 1 - 2X + X^2 = 1$, es decir, $2X\,(X - 1) = 0$. Las soluciones son $A(1, 0)$ y $B(0, 1)$, que corresponden a los ángulos $x = 2k\pi$ y $x = \dfrac{\pi}{2} + 2k\pi$.

::grafico{curve="cos(t),sin(t),0,6.29" segmenti="-0.4,1.4,1.4,-0.4" punti="1,0,pieno,A;0,1,pieno,B" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 nomi="X,Y" legenda=0 titolo="La recta $X + Y = 1$ corta la circunferencia goniométrica en $A(1, 0)$ y $B(0, 1)$, por lo que $\sin x + \cos x = 1$ para $x = 2k\pi$ y para $x = \dfrac{\pi}{2} + 2k\pi$"}

:::

:::osservazione{titolo="Comparación de los tres métodos"}
Los tres métodos dan las mismas soluciones. El método del ángulo auxiliar produce una ecuación elemental e indica de inmediato si hay soluciones mediante la condición $c^2 \leq a^2 + b^2$. Es el más rápido cuando $\dfrac{b}{a}$ es la tangente de un ángulo notable, como en los casos $\dfrac{b}{a} = 1$, $\sqrt{3}$, $\dfrac{1}{\sqrt{3}}$. El método de las fórmulas paramétricas siempre lleva a una ecuación de grado como máximo dos en $t$, incluso cuando el ángulo $\varphi$ no es notable, pero exige comprobar $x = \pi + 2k\pi$. En el método gráfico, el número de soluciones se deduce de la posición de la recta respecto de la circunferencia.
:::

## Ecuaciones homogéneas de segundo grado

:::definizione{#equazioni-omogenee titolo="Ecuación homogénea de segundo grado"}
Una ecuación **homogénea de segundo grado** en seno y coseno tiene la forma
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0 ,
$$
donde $a$, $b$ y $c$ son números reales que no son todos nulos. El nombre indica que el grado total de cada término en las dos variables es $2$, siendo estas $\sin x$ y $\cos x$.

Si $a \neq 0$, los puntos en los que $\cos x = 0$ no son soluciones, porque en ellos $\sin^2 x = 1$ y el primer miembro vale $a \neq 0$. Por tanto, se puede dividir por $\cos^2 x$ y se obtiene una ecuación de segundo grado en la tangente.
$$
a\tan^2 x + b\tan x + c = 0 .
$$
Por ejemplo, $\sin^2 x - (1 + \sqrt{3})\sin x\cos x + \sqrt{3}\cos^2 x = 0$ se convierte en $\tan^2 x - (1 + \sqrt{3})\tan x + \sqrt{3} = 0$. La suma de las raíces es $1 + \sqrt{3}$ y su producto es $\sqrt{3}$, por lo que las raíces son $\tan x = 1$ y $\tan x = \sqrt{3}$, y las soluciones son $x = \dfrac{\pi}{4} + k\pi$ o $x = \dfrac{\pi}{3} + k\pi$.
:::

:::attenzione
Si $a = 0$, los puntos en los que $\cos x = 0$ son soluciones y la división por $\cos^2 x$ hace que se pierdan. En la ecuación $\sin x\cos x - \sqrt{3}\cos^2 x = 0$, el coeficiente de $\sin^2 x$ es $a = 0$. Para $x = \dfrac{\pi}{2}$, el primer miembro vale $1 \cdot 0 - \sqrt{3} \cdot 0 = 0$, por lo que $\dfrac{\pi}{2}$ es una solución. En este caso se saca $\cos x$ como factor común
$$
\cos x\,(\sin x - \sqrt{3}\cos x) = 0 ,
$$
y se obtienen $x = \dfrac{\pi}{2} + k\pi$ del primer factor y $x = \dfrac{\pi}{3} + k\pi$ del segundo, que es homogéneo de primer grado.
:::

:::teorema{#riconducibili-omogenee titolo="Ecuaciones que se reducen a homogéneas"}
La ecuación
$$
a\sin^2 x + b\sin x\cos x + c\cos^2 x = d ,
$$
con $d \neq 0$ se transforma en una ecuación homogénea expresando el término independiente como $d = d\,(\sin^2 x + \cos^2 x)$. Esto es válido porque $\sin^2 x + \cos^2 x = 1$ para todo $x$. Si se anulan todos los coeficientes resultantes, la ecuación es una identidad. Al pasar todos los términos al primer miembro se obtiene
$$
(a - d)\sin^2 x + b\sin x\cos x + (c - d)\cos^2 x = 0 .
$$
Por ejemplo, $2\sin^2 x - \sqrt{3}\sin x\cos x + \cos^2 x = 1$ se convierte en
$$
2\sin^2 x - \sqrt{3}\sin x\cos x + \cos^2 x = \sin^2 x + \cos^2 x
\iff
\sin^2 x - \sqrt{3}\sin x\cos x = 0 .
$$
El coeficiente de $\sin^2 x$ es $1 \neq 0$, así que se divide por $\cos^2 x$ y se obtiene $\tan^2 x - \sqrt{3}\tan x = 0$, es decir, $\tan x\,(\tan x - \sqrt{3}) = 0$. Las soluciones son $x = k\pi$ o $x = \dfrac{\pi}{3} + k\pi$. Para $x = 0$, el primer miembro de la ecuación inicial vale $0 - 0 + 1 = 1$, de acuerdo con el resultado.
:::

:::osservazione{titolo="Ecuaciones con el producto sin x cos x"}
También se puede resolver de dos formas una ecuación que contiene $\sin x\cos x$ y un término independiente, como $\sin x\cos x = \dfrac{1}{4}$. Con la fórmula del ángulo doble $\sin x\cos x = \dfrac{1}{2}\sin(2x)$ se convierte en $\sin(2x) = \dfrac{1}{2}$, que es elemental. Con el método de las ecuaciones homogéneas se escribe $4\sin x\cos x = \sin^2 x + \cos^2 x$, es decir, $\tan^2 x - 4\tan x + 1 = 0$. La fórmula del ángulo doble da directamente $2x = \dfrac{\pi}{6} + 2k\pi$ o $2x = \dfrac{5\pi}{6} + 2k\pi$, por lo que $x = \dfrac{\pi}{12} + k\pi$ o $x = \dfrac{5\pi}{12} + k\pi$.
:::

## Soluciones en un intervalo y parámetros

:::teorema{#soluzioni-intervallo titolo="Soluciones en un intervalo dado"}
Para hallar las soluciones que pertenecen a un intervalo $[p, q]$ se escribe la solución general y, para cada familia, se buscan los enteros $k$ para los que la solución pertenece al intervalo. Para la familia $x = x_0 + kT$, de periodo $T > 0$, la condición es la doble desigualdad
$$
p \leq x_0 + kT \leq q ,
$$
que se resuelve respecto de $k$ para elegir después los valores enteros.

Por ejemplo, $\cos(2x) = \dfrac{1}{2}$ da $2x = \pm\dfrac{\pi}{3} + 2k\pi$, es decir, $x = \pm\dfrac{\pi}{6} + k\pi$. En el intervalo $[0, 2\pi]$, la familia $\dfrac{\pi}{6} + k\pi$ da los valores $\dfrac{\pi}{6}$ y $\dfrac{7\pi}{6}$ para $k = 0$ y $k = 1$. La familia $-\dfrac{\pi}{6} + k\pi$ da $\dfrac{5\pi}{6}$ y $\dfrac{11\pi}{6}$ para $k = 1$ y $k = 2$. Por tanto, hay cuatro soluciones y son las abscisas de los puntos comunes a la gráfica de $\cos(2x)$ y a la recta $y = \dfrac{1}{2}$.

::grafico{f="cos(2*x);0.5" punti="0.5236,0.5,pieno;2.6180,0.5,pieno;3.6652,0.5,pieno;5.7596,0.5,pieno" segmenti="6.2832,-1.5,6.2832,1.5" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 legenda="y = \cos 2x;y = \dfrac{1}{2}" titolo="En $[0, 2\pi]$, la ecuación $\cos 2x = \dfrac{1}{2}$ tiene las cuatro soluciones $\dfrac{\pi}{6}$, $\dfrac{5\pi}{6}$, $\dfrac{7\pi}{6}$, $\dfrac{11\pi}{6}$. La función $\cos 2x$ tiene periodo $\pi$, por lo que en $[0, 2\pi]$ la gráfica abarca dos periodos"}

:::

:::esempio{titolo="Elección de k mediante la doble desigualdad"}
Se buscan las soluciones de $\sin\left(3x\right) = 1$ en el intervalo $[0, \pi]$. Las soluciones generales son $3x = \dfrac{\pi}{2} + 2k\pi$, es decir, $x = \dfrac{\pi}{6} + \dfrac{2k\pi}{3}$. La condición es
$$
0 \leq \frac{\pi}{6} + \frac{2k\pi}{3} \leq \pi
\iff
-\frac{\pi}{6} \leq \frac{2k\pi}{3} \leq \frac{5\pi}{6}
\iff
-\frac{1}{4} \leq k \leq \frac{5}{4} .
$$
En el último paso se ha multiplicado por $\dfrac{3}{2\pi} > 0$. Los enteros comprendidos entre $-\dfrac{1}{4}$ y $\dfrac{5}{4}$ son $k = 0$ y $k = 1$, por lo que las soluciones en el intervalo son $\dfrac{\pi}{6}$ y $\dfrac{5\pi}{6}$.
:::

:::teorema{#discussione-parametro titolo="Número de soluciones al variar un parámetro"}
En una ecuación del tipo $\sin x = h(m)$, donde $h(m)$ depende de un parámetro real $m$, el número de soluciones en un intervalo se determina a partir de la gráfica de $y = \sin x$ en ese intervalo y de la recta horizontal $y = h(m)$, ya que cada punto común corresponde a una solución. Lo mismo ocurre con el coseno y la tangente.

Por ejemplo, la ecuación $2\sin x = m$ en el intervalo $[0, 2\pi)$ equivale a $\sin x = \dfrac{m}{2}$. De la gráfica de $y = 2\sin x$ en $[0, 2\pi)$ y de la recta $y = m$ se deduce lo siguiente.
- Para $m < -2$ o $m > 2$ no hay soluciones.
- Para $m = 2$ solo está la solución $\dfrac{\pi}{2}$ y para $m = -2$ solo la solución $\dfrac{3\pi}{2}$.
- Para $-2 < m < 2$ hay dos soluciones.

Para $m = 0$, las dos soluciones son $0$ y $\pi$. El punto $2\pi$ no pertenece al intervalo porque se excluye el extremo derecho, de modo que no aporta una tercera solución.

::grafico{f="2*sin(x)" segmenti="0,1,6.2832,1;0,2,6.2832,2" punti="0.5236,1,pieno;2.6180,1,pieno;1.5708,2,pieno;6.2832,0,vuoto" xmin=0 xmax=7 ymin=-3 ymax=3 legenda="y = 2\sin x" titolo="Gráfica de $2\sin x$ en $[0, 2\pi)$. La recta $y = 1$ la corta en dos puntos y la recta $y = 2$ en uno solo"}

:::

## Sistemas de ecuaciones trigonométricas

:::definizione{#sistemi-goniometrici titolo="Sistema de ecuaciones trigonométricas"}
Un **sistema de ecuaciones trigonométricas** está formado por dos o más ecuaciones con dos o más incógnitas. Al menos una de las ecuaciones es trigonométrica. En el caso de dos incógnitas, una solución es un par $(x, y)$ que satisface a la vez todas las ecuaciones. Se resuelve con los métodos de los sistemas algebraicos, es decir, sustituyendo una incógnita o combinando las ecuaciones.

En el sistema
$$
\begin{cases}
\sin x + \cos y = 1 \\[4pt]
\sin x - \cos y = 0
\end{cases}
$$
las incógnitas solo aparecen en $\sin x$ y en $\cos y$. Al sumar las dos ecuaciones se obtiene $2\sin x = 1$ y al restarlas se obtiene $2\cos y = 1$. Por tanto, $\sin x = \dfrac{1}{2}$ y $\cos y = \dfrac{1}{2}$, es decir, $x = \dfrac{\pi}{6} + 2k\pi$ o $x = \dfrac{5\pi}{6} + 2k\pi$, y $y = \pm\dfrac{\pi}{3} + 2h\pi$, con $h$ y $k$ enteros independientes. Cada valor de $x$ se puede combinar con cada valor de $y$.
:::

:::esempio{titolo="Un sistema con la suma de las incógnitas"}
Se resuelve, con $x$ e $y$ en el intervalo $[0, \pi]$, el sistema
$$
\begin{cases}
\sin x + \sin y = \sqrt{3} \\[4pt]
x + y = \pi
\end{cases}
$$
De la segunda ecuación se despeja $y = \pi - x$ y, por la fórmula de los arcos suplementarios, $\sin y = \sin(\pi - x) = \sin x$. La primera ecuación se convierte en $2\sin x = \sqrt{3}$, es decir, $\sin x = \dfrac{\sqrt{3}}{2}$. En $[0, \pi]$ se obtienen $x = \dfrac{\pi}{3}$ y $x = \dfrac{2\pi}{3}$, y los valores correspondientes $y = \pi - x$ también pertenecen a $[0, \pi]$. Las soluciones son los pares $\left(\dfrac{\pi}{3}, \dfrac{2\pi}{3}\right)$ y $\left(\dfrac{2\pi}{3}, \dfrac{\pi}{3}\right)$.
:::
