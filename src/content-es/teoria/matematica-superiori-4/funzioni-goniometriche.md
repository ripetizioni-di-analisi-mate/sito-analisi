---
titolo: "Ángulos y funciones trigonométricas"
sommario: "Cómo se miden los ángulos en grados y en radianes, cómo se definen el seno, el coseno, la tangente y la cotangente en la circunferencia goniométrica, qué relaciones hay entre ellos, cuánto valen para los ángulos notables y los arcos asociados, cómo son las gráficas del seno, del coseno, de la tangente y de las sinusoides, cómo se describe el movimiento armónico y cómo se definen el arcoseno, el arcocoseno y el arcotangente."
---

## Ángulos orientados, grados y radianes

:::definizione{#angolo-orientato titolo="Ángulo orientado"}
Un ángulo puede entenderse como el giro que lleva una semirrecta hasta otra alrededor de su origen común $O$. La semirrecta de partida se llama **lado inicial** y la de llegada, **lado final**. Se dice que el ángulo es **orientado** cuando también se especifica el sentido del giro. Por convenio, el sentido *antihorario* es positivo y el horario es negativo.

Los ángulos orientados también permiten describir giros de más de una vuelta. Un giro de una vuelta y media en sentido antihorario mide $360^\circ + 180^\circ = 540^\circ$ y un giro de un cuarto de vuelta en sentido horario mide $-90^\circ$. Dos ángulos que difieren en un número entero de vueltas tienen el mismo lado final si parten del mismo lado inicial. Por ejemplo, $30^\circ$, $390^\circ$ y $-330^\circ$ llevan el lado inicial a la misma posición, porque $390^\circ = 30^\circ + 360^\circ$ y $-330^\circ = 30^\circ - 360^\circ$.
:::

:::definizione{#radiante titolo="Radián"}
Al medir en grados se divide la vuelta en $360$ partes iguales. El número $360$ se elige por convenio. Para medir en radianes se utiliza la longitud del arco. Se dibuja una circunferencia de radio $r > 0$ con centro en el vértice del ángulo. El ángulo central determina en la circunferencia un arco de longitud $s$. La **medida en radianes** del ángulo es el cociente
$$
\alpha = \frac{s}{r} .
$$
El cociente no depende del radio elegido, porque, para un mismo ángulo, la longitud del arco es proporcional al radio. Por ejemplo, al duplicar el radio también se duplica la longitud del arco. El ángulo que determina un arco de longitud igual al radio mide $1$ radián.

La circunferencia completa tiene longitud $2\pi r$, por lo que el ángulo completo mide $\dfrac{2\pi r}{r} = 2\pi$ radianes. En consecuencia, el ángulo llano mide $\pi$ y el ángulo recto mide $\dfrac{\pi}{2}$. Un radián equivale aproximadamente a $57{,}3^\circ$. Cuando la medida de un ángulo se escribe sin el símbolo de los grados, se entiende que está en radianes.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;2*cos(t),2*sin(t),0,1" vettori="0,0,2,0;0,0,1.081,1.683" etichette="0.9,-0.35,r;1.85,1.25,s = r;0.35,0.15,1 rad" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda=0 titolo="Un ángulo de $1$ radián determina en una circunferencia de radio $r$ un arco de longitud $s = r$"}

:::

:::teorema{#conversione-gradi-radianti titolo="Conversión entre grados y radianes"}
Sean $\alpha^\circ$ la medida de un ángulo en grados y $\alpha$ su medida en radianes. Las dos medidas son proporcionales y el ángulo llano mide $180^\circ$ o $\pi$ radianes, por lo que se cumple la proporción $\alpha^\circ : 180 = \alpha : \pi$. De ella se deducen las fórmulas
$$
\alpha = \frac{\pi}{180}\,\alpha^\circ ,
\qquad
\alpha^\circ = \frac{180}{\pi}\,\alpha .
$$
Por ejemplo, un ángulo de $45^\circ$ equivale a $\dfrac{\pi}{180} \cdot 45 = \dfrac{\pi}{4}$ y $\dfrac{5\pi}{6}$ radianes equivalen a $\dfrac{180}{\pi} \cdot \dfrac{5\pi}{6} = 150^\circ$. La variable de las funciones trigonométricas de este tema es un número real, por lo que a partir de ahora mediremos los ángulos en radianes.
:::

:::esempio{titolo="Ángulos más frecuentes en grados y en radianes"}
Con la fórmula de conversión se obtiene la tabla siguiente.

| grados | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| radianes | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\dfrac{2\pi}{3}$ | $\dfrac{3\pi}{4}$ | $\dfrac{5\pi}{6}$ | $\pi$ | $\dfrac{3\pi}{2}$ | $2\pi$ |

Cada valor se puede deducir de los tres primeros. Por ejemplo, $120^\circ = 4 \cdot 30^\circ$, por lo que un ángulo de $120^\circ$ equivale a $4 \cdot \dfrac{\pi}{6} = \dfrac{2\pi}{3}$.
:::

:::teorema{#arco-settore titolo="Longitud del arco y área del sector circular"}
Sea $\alpha$ la medida en radianes de un ángulo central de una circunferencia de radio $r$, con $0 < \alpha \leq 2\pi$. La longitud del arco que determina el ángulo y el área del sector circular correspondiente vienen dadas por
$$
s = r\,\alpha ,
\qquad
A = \frac{1}{2}\,r^2 \alpha .
$$
La primera fórmula se obtiene de la definición de radián multiplicando por $r$ ambos miembros de $\alpha = \dfrac{s}{r}$. Para la segunda, el área del sector es proporcional al ángulo y al ángulo completo $2\pi$ le corresponde todo el círculo, de área $\pi r^2$. Por tanto, $A = \pi r^2 \cdot \dfrac{\alpha}{2\pi} = \dfrac{1}{2}\,r^2 \alpha$.

Por ejemplo, en una circunferencia de radio $6\ \text{cm}$, el ángulo $\dfrac{\pi}{3}$ determina un arco de longitud $6 \cdot \dfrac{\pi}{3} = 2\pi\ \text{cm}$ y el sector tiene área $\dfrac{1}{2} \cdot 36 \cdot \dfrac{\pi}{3} = 6\pi\ \text{cm}^2$.
:::

## Circunferencia goniométrica, seno y coseno

:::definizione{#circonferenza-goniometrica titolo="Circunferencia goniométrica"}
En el plano cartesiano se llama **circunferencia goniométrica** a la circunferencia con centro en el origen $O$ y radio $1$, de ecuación $x^2 + y^2 = 1$. Se toma como lado inicial de los ángulos el semieje positivo de las $x$, por lo que el punto de partida es $A(1, 0)$.

A cada número real $\alpha$ se le asocia el punto $P$ en el que el lado final del ángulo orientado de medida $\alpha$ corta la circunferencia. Como el radio vale $1$, la medida en radianes del ángulo coincide con la longitud con signo del arco $AP$ recorrido. Por ejemplo, al ángulo $\dfrac{\pi}{2}$ le corresponde el punto $B(0, 1)$, al ángulo $\pi$ el punto $(-1, 0)$ y al ángulo $-\dfrac{\pi}{2}$ el punto $(0, -1)$.
:::

:::definizione{#seno-coseno titolo="Seno y coseno"}
Sea $\alpha$ un número real y sea $P$ el punto de la circunferencia goniométrica asociado al ángulo $\alpha$. El **coseno** de $\alpha$ es la abscisa de $P$ y el **seno** de $\alpha$ es la ordenada de $P$.
$$
P = (\cos\alpha, \sin\alpha) .
$$
En otras palabras, el coseno mide el desplazamiento horizontal del punto $P$ respecto a $O$ y el seno mide su desplazamiento vertical. El punto $P$ está en la circunferencia de radio $1$, por lo que sus coordenadas están comprendidas entre $-1$ y $1$.
$$
-1 \leq \sin\alpha \leq 1 ,
\qquad
-1 \leq \cos\alpha \leq 1 .
$$
De los puntos que ya hemos visto se deducen los valores $\cos 0 = 1$, $\sin 0 = 0$, $\cos\dfrac{\pi}{2} = 0$, $\sin\dfrac{\pi}{2} = 1$, $\cos\pi = -1$ y $\sin\pi = 0$. Las funciones $\alpha \mapsto \sin\alpha$ y $\alpha \mapsto \cos\alpha$ se llaman **funciones trigonométricas** y están definidas para todo número real.

::grafico{curve="cos(t),sin(t),0,6.29;0.3*cos(t),0.3*sin(t),0,0.927" vettori="0,0,0.6,0.8" segmenti="0.6,0,0.6,0.8;0,0.8,0.6,0.8" punti="0.6,0.8,pieno,P;1,0,pieno,A" etichette="0.32,-0.15,cos α;-0.55,0.85,sin α;0.33,0.22,α" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="El punto $P$ asociado al ángulo $\alpha$ tiene abscisa $\cos\alpha$ y ordenada $\sin\alpha$. Aquí $\cos\alpha = \dfrac{3}{5}$ y $\sin\alpha = \dfrac{4}{5}$"}

:::

:::osservazione{#segni-quadranti titolo="Signo del seno y del coseno en los cuatro cuadrantes"}
Los signos del seno y del coseno son los de las coordenadas de $P$, por lo que dependen del cuadrante en el que se encuentre $P$.

| cuadrante | ángulo | $\sin\alpha$ | $\cos\alpha$ |
| --- | --- | --- | --- |
| primero | $0 < \alpha < \dfrac{\pi}{2}$ | $+$ | $+$ |
| segundo | $\dfrac{\pi}{2} < \alpha < \pi$ | $+$ | $-$ |
| tercero | $\pi < \alpha < \dfrac{3\pi}{2}$ | $-$ | $-$ |
| cuarto | $\dfrac{3\pi}{2} < \alpha < 2\pi$ | $-$ | $+$ |

Por ejemplo, $\alpha = \dfrac{4\pi}{3}$ está comprendido entre $\pi$ y $\dfrac{3\pi}{2}$ porque $\dfrac{4\pi}{3} \approx 4{,}19$. Por tanto, $P$ está en el tercer cuadrante y tanto $\sin\dfrac{4\pi}{3}$ como $\cos\dfrac{4\pi}{3}$ son negativos.
:::

:::teorema{#periodicita-seno-coseno titolo="Ángulos que difieren en un múltiplo de 2π"}
Para todo número real $\alpha$ y todo entero $k$ se cumplen las igualdades
$$
\sin(\alpha + 2k\pi) = \sin\alpha ,
\qquad
\cos(\alpha + 2k\pi) = \cos\alpha .
$$
En efecto, los ángulos $\alpha$ y $\alpha + 2k\pi$ difieren en $k$ vueltas completas, por lo que tienen el mismo lado final y determinan el mismo punto $P$ en la circunferencia. Estas igualdades permiten reducir cualquier ángulo a uno comprendido entre $0$ y $2\pi$. Por ejemplo, $\dfrac{13\pi}{2} = \dfrac{\pi}{2} + 3 \cdot 2\pi$, de modo que $\sin\dfrac{13\pi}{2} = \sin\dfrac{\pi}{2} = 1$.
:::

## Tangente y cotangente

:::definizione{#tangente titolo="Tangente"}
Sea $\alpha$ un número real tal que $\cos\alpha \neq 0$. La **tangente** de $\alpha$ es el cociente entre el seno y el coseno.
$$
\tan\alpha = \frac{\sin\alpha}{\cos\alpha} .
$$
El coseno se anula cuando $P$ se encuentra en el punto $(0, 1)$ o en el punto $(0, -1)$, es decir, para $\alpha = \dfrac{\pi}{2} + k\pi$ con $k \in \mathbb{Z}$. Por tanto, la tangente está definida para
$$
\alpha \neq \frac{\pi}{2} + k\pi , \qquad k \in \mathbb{Z} .
$$
La tangente es positiva cuando el seno y el coseno tienen el mismo signo, es decir, en el primer y el tercer cuadrante, y es negativa en el segundo y el cuarto. Por ejemplo, si $P = \left( \dfrac{3}{5}, \dfrac{4}{5} \right)$, entonces $\tan\alpha = \dfrac{4}{5} \cdot \dfrac{5}{3} = \dfrac{4}{3}$.
:::

::::teorema{#significato-tangente titolo="Interpretación geométrica de la tangente"}
Sea $\alpha$ un ángulo tal que $\cos\alpha \neq 0$ y sea $T$ el punto en el que la recta $OP$ corta la recta $x = 1$, tangente a la circunferencia goniométrica en el punto $A(1, 0)$. Entonces
$$
T = (1, \tan\alpha) ,
$$
es decir, $\tan\alpha$ es la ordenada del punto $T$. Además, $\tan\alpha$ es la pendiente de la recta $OP$, cuya ecuación es $y = x\tan\alpha$.

Esta interpretación explica el nombre de la función y permite conocer de inmediato el signo y la magnitud de la tangente. Por ejemplo, para un ángulo ligeramente inferior a $\dfrac{\pi}{2}$, la recta $OP$ es casi vertical y corta la recta $x = 1$ a gran altura, por lo que la tangente toma valores muy grandes.

::grafico{curve="cos(t),sin(t),0,6.29" linee="1,-2 1,2;0,0 1,1.5" segmenti="0.555,0,0.555,0.832" punti="0.555,0.832,pieno,P;1,1.5,pieno,T;1,0,pieno,A" etichette="1.1,0.7,tan α;0.3,-0.2,cos α" xmin=-1.5 xmax=2 ymin=-1.5 ymax=2 uguale=1 legenda=0 titolo="La recta $OP$ corta la tangente $x = 1$ en el punto $T$, cuya ordenada es $\tan\alpha$. Aquí $\tan\alpha = \dfrac{3}{2}$"}

:::dimostrazione
La idea es que la recta $OP$ pasa por el origen, por lo que su ecuación queda determinada por su pendiente. La recta pasa por $O(0, 0)$ y por $P(\cos\alpha, \sin\alpha)$, con $\cos\alpha \neq 0$, así que su pendiente es
$$
m = \frac{\sin\alpha - 0}{\cos\alpha - 0} = \tan\alpha
$$
y su ecuación es $y = x\tan\alpha$. El punto $T$ está en la recta $x = 1$, por lo que se halla sustituyendo $x = 1$ en la ecuación de la recta $OP$. Se obtiene $y = \tan\alpha$, de donde $T = (1, \tan\alpha)$.
:::
::::

:::definizione{#cotangente titolo="Cotangente"}
Sea $\alpha$ un número real tal que $\sin\alpha \neq 0$. La **cotangente** de $\alpha$ es el cociente
$$
\cot\alpha = \frac{\cos\alpha}{\sin\alpha} .
$$
El seno se anula para $\alpha = k\pi$, por lo que la cotangente está definida para $\alpha \neq k\pi$, con $k \in \mathbb{Z}$. Cuando están definidas tanto la tangente como la cotangente, es decir, para $\alpha \neq k\,\dfrac{\pi}{2}$, cada una es la recíproca de la otra.
$$
\cot\alpha = \frac{1}{\tan\alpha} .
$$
La cotangente tiene el mismo signo que la tangente en cada cuadrante y, al igual que la tangente, tiene periodo $\pi$. Por ejemplo, si $\tan\alpha = \dfrac{4}{3}$, entonces $\cot\alpha = \dfrac{3}{4}$. Para $\alpha = \dfrac{\pi}{2}$, la tangente no está definida, mientras que la cotangente vale $\dfrac{\cos\frac{\pi}{2}}{\sin\frac{\pi}{2}} = \dfrac{0}{1} = 0$.
:::

## Identidades fundamentales

::::teorema{#relazione-fondamentale titolo="Primera identidad fundamental"}
Para todo número real $\alpha$ se cumple
$$
\sin^2\alpha + \cos^2\alpha = 1 .
$$
El símbolo $\sin^2\alpha$ indica el cuadrado del seno, $(\sin\alpha)^2$. La identidad permite calcular el coseno si se conoce el seno y viceversa, salvo el signo.
$$
\cos\alpha = \pm\sqrt{1 - \sin^2\alpha} ,
\qquad
\sin\alpha = \pm\sqrt{1 - \cos^2\alpha} .
$$
El signo se elige según el cuadrante en el que se encuentre el ángulo. Por ejemplo, si $\sin\alpha = \dfrac{5}{13}$ y $\alpha$ está en el segundo cuadrante, entonces $\cos^2\alpha = 1 - \dfrac{25}{169} = \dfrac{144}{169}$. El coseno es negativo en el segundo cuadrante, por lo que $\cos\alpha = -\dfrac{12}{13}$.

:::dimostrazione
La idea es aplicar el teorema de Pitágoras al triángulo cuya hipotenusa es el radio $OP$. Sea $P = (\cos\alpha, \sin\alpha)$ el punto asociado a $\alpha$ y sea $H = (\cos\alpha, 0)$ su proyección sobre el eje $x$. Si $P$ no está sobre un eje, el triángulo $OHP$ es rectángulo en $H$, sus catetos miden $|\cos\alpha|$ y $|\sin\alpha|$ y la hipotenusa $OP$ mide $1$ porque es un radio de la circunferencia goniométrica. Por el teorema de Pitágoras
$$
|\cos\alpha|^2 + |\sin\alpha|^2 = 1 ,
$$
y, como el cuadrado de un número es igual al cuadrado de su valor absoluto, se obtiene $\cos^2\alpha + \sin^2\alpha = 1$.

Si $P$ está sobre un eje, una coordenada es $0$ y la otra es $1$ o $-1$, así que la suma de los cuadrados sigue siendo $1$. De forma equivalente, la identidad expresa que las coordenadas de $P$ satisfacen la ecuación $x^2 + y^2 = 1$ de la circunferencia goniométrica.
:::
::::

::::teorema{#seconda-relazione titolo="Segunda identidad fundamental"}
Para todo número real $\alpha$ tal que $\cos\alpha \neq 0$, es decir, $\alpha \neq \dfrac{\pi}{2} + k\pi$, se cumple
$$
1 + \tan^2\alpha = \frac{1}{\cos^2\alpha} .
$$
Esta identidad permite calcular el coseno si se conoce la tangente, también salvo el signo.
$$
\cos\alpha = \pm\frac{1}{\sqrt{1 + \tan^2\alpha}} .
$$
Por ejemplo, si $\tan\alpha = 2$ y $\alpha$ está en el primer cuadrante, entonces $\cos^2\alpha = \dfrac{1}{1 + 4} = \dfrac{1}{5}$, de donde $\cos\alpha = \dfrac{1}{\sqrt{5}} = \dfrac{\sqrt{5}}{5}$. Por último, $\sin\alpha = \tan\alpha \cdot \cos\alpha = \dfrac{2\sqrt{5}}{5}$.

:::dimostrazione
La idea es dividir la primera identidad fundamental entre $\cos^2\alpha$. Por hipótesis, $\cos\alpha \neq 0$, así que se pueden dividir entre $\cos^2\alpha$ los dos miembros de $\sin^2\alpha + \cos^2\alpha = 1$.
$$
\frac{\sin^2\alpha}{\cos^2\alpha} + \frac{\cos^2\alpha}{\cos^2\alpha} = \frac{1}{\cos^2\alpha} .
$$
Como $\dfrac{\sin\alpha}{\cos\alpha} = \tan\alpha$, el primer sumando es el cuadrado de la tangente y el segundo vale $1$, por lo que $\tan^2\alpha + 1 = \dfrac{1}{\cos^2\alpha}$.
:::
::::

:::esempio{titolo="Cómo obtener todas las funciones trigonométricas a partir de una"}
Se sabe que $\cos\alpha = -\dfrac{3}{5}$ y que $\pi < \alpha < \dfrac{3\pi}{2}$. Por la primera identidad fundamental
$$
\sin^2\alpha = 1 - \frac{9}{25} = \frac{16}{25} .
$$
El ángulo está en el tercer cuadrante, donde el seno es negativo, por lo que $\sin\alpha = -\dfrac{4}{5}$. De las definiciones se deduce entonces
$$
\tan\alpha = \frac{-\frac{4}{5}}{-\frac{3}{5}} = \frac{4}{3} ,
\qquad
\cot\alpha = \frac{3}{4} .
$$
La tangente es positiva, como corresponde al tercer cuadrante. Para comprobarlo, $1 + \tan^2\alpha = 1 + \dfrac{16}{9} = \dfrac{25}{9}$, que es precisamente $\dfrac{1}{\cos^2\alpha}$.
:::

:::attenzione
Las expresiones $\sin^2\alpha$ y $\sin\left( \alpha^2 \right)$ representan, en general, números distintos. La primera es el cuadrado del seno y la segunda es el seno del cuadrado de la medida del ángulo. Para $\alpha = \dfrac{\pi}{2}$ se tiene $\sin^2\dfrac{\pi}{2} = 1$, mientras que $\sin\left( \dfrac{\pi^2}{4} \right) \approx \sin 2{,}47 \approx 0{,}62$.
:::

## Valores de las funciones en los ángulos notables

::::teorema{#valori-pi-quarti titolo="Seno y coseno de π/4"}
Se cumplen las igualdades
$$
\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2} ,
\qquad
\tan\frac{\pi}{4} = 1 .
$$
El ángulo $\dfrac{\pi}{4}$ equivale a $45^\circ$ y el punto $P$ asociado está en la bisectriz $y = x$ del primer cuadrante. Con estos valores se calculan expresiones como $\sin\dfrac{\pi}{4} \cdot \cos\dfrac{\pi}{4} = \dfrac{2}{4} = \dfrac{1}{2}$.

::grafico{linee="0,0 2,0 2,2 0,2 0,0;0,0 2,2" segmenti="0,0,2,2" etichette="1,-0.3,1;2.15,1,1;0.7,1.2,√2;0.5,0.15,45°" assi=0 xmin=-0.5 xmax=2.8 ymin=-0.6 ymax=2.4 uguale=1 titolo="La diagonal de un cuadrado de lado $1$ mide $\sqrt{2}$ y forma con el lado un ángulo de $\dfrac{\pi}{4}$"}

:::dimostrazione
La idea es obtener el seno y el coseno en un triángulo rectángulo isósceles. El punto $P = (\cos\dfrac{\pi}{4}, \sin\dfrac{\pi}{4})$ está en la bisectriz $y = x$ porque el ángulo $\dfrac{\pi}{4}$ es la mitad de un ángulo recto, así que $\sin\dfrac{\pi}{4} = \cos\dfrac{\pi}{4}$. Si llamamos $c$ a este valor común, que es positivo porque $P$ está en el primer cuadrante, la primera identidad fundamental da
$$
c^2 + c^2 = 1
\quad \Longrightarrow \quad
c^2 = \frac{1}{2}
\quad \Longrightarrow \quad
c = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} .
$$
La tangente es el cociente de dos números iguales y distintos de $0$, por lo que vale $1$. El mismo resultado para el seno y el coseno se observa en el cuadrado de lado $1$ de la figura, porque la diagonal mide $\sqrt{2}$ por el teorema de Pitágoras y el cociente entre el lado y la diagonal es $\dfrac{1}{\sqrt{2}}$.
:::
::::

::::teorema{#valori-pi-sesti-terzi titolo="Seno y coseno de π/6 y de π/3"}
Se cumplen las igualdades
$$
\sin\frac{\pi}{6} = \frac{1}{2} , \quad \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} ,
\qquad
\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} , \quad \cos\frac{\pi}{3} = \frac{1}{2} .
$$
En consecuencia, $\tan\dfrac{\pi}{6} = \dfrac{1}{\sqrt{3}} = \dfrac{\sqrt{3}}{3}$ y $\tan\dfrac{\pi}{3} = \sqrt{3}$. Los ángulos $\dfrac{\pi}{6}$ y $\dfrac{\pi}{3}$ equivalen a $30^\circ$ y a $60^\circ$. El seno de uno es el coseno del otro porque los dos ángulos son complementarios.

::grafico{linee="0,0 2,0 1,1.732 0,0" segmenti="1,0,1,1.732" etichette="0.45,-0.3,1;1.45,-0.3,1;0.1,1,2;1.1,0.8,√3;0.35,0.12,60°;0.82,1.2,30°" assi=0 xmin=-0.5 xmax=2.5 ymin=-0.6 ymax=2.1 uguale=1 titolo="La altura de un triángulo equilátero de lado $2$ mide $\sqrt{3}$ y divide el triángulo en dos triángulos rectángulos con ángulos de $\dfrac{\pi}{3}$ y $\dfrac{\pi}{6}$"}

:::dimostrazione
La idea es dividir por la mitad un triángulo equilátero. Consideremos un triángulo equilátero de lado $2$. Sus ángulos miden $\dfrac{\pi}{3}$. La altura correspondiente a uno de sus lados también es mediana y bisectriz, de modo que divide el triángulo en dos triángulos rectángulos congruentes. Cada uno tiene hipotenusa $2$, un cateto de longitud $1$ (la mitad del lado) y ángulos agudos $\dfrac{\pi}{3}$ y $\dfrac{\pi}{6}$. Por el teorema de Pitágoras, el otro cateto, es decir, la altura, mide
$$
h = \sqrt{2^2 - 1^2} = \sqrt{3} .
$$
En un triángulo rectángulo de hipotenusa $1$, la longitud del cateto opuesto a un ángulo agudo es el seno del ángulo y la del cateto adyacente es el coseno, porque el triángulo se puede colocar como el triángulo $OHP$ de la circunferencia goniométrica. El triángulo obtenido tiene hipotenusa $2$, así que se dividen las longitudes de los lados entre $2$. El cateto opuesto al ángulo $\dfrac{\pi}{6}$ es el de longitud $1$, por lo que
$$
\sin\frac{\pi}{6} = \frac{1}{2} ,
\qquad
\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} .
$$
Para el ángulo $\dfrac{\pi}{3}$ se intercambian los papeles de los catetos y se obtienen $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$ y $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$.
:::
::::

:::teorema{#tabella-angoli-notevoli titolo="Tabla de ángulos notables"}
A partir de los dos teoremas anteriores y de los puntos de la circunferencia situados sobre los ejes se obtiene la tabla siguiente.

| $\alpha$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ |
| --- | --- | --- | --- | --- | --- |
| $\sin\alpha$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ |
| $\cos\alpha$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ |
| $\tan\alpha$ | $0$ | $\dfrac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | sin definir |

En el primer cuadrante, al aumentar el ángulo, el seno crece de $0$ a $1$ y el coseno decrece de $1$ a $0$, como se aprecia en la posición de los tres puntos de la figura. La tabla sirve para calcular el valor exacto de expresiones como
$$
2\sin\frac{\pi}{6} + \tan^2\frac{\pi}{3} - 4\cos^2\frac{\pi}{4} = 2 \cdot \frac{1}{2} + 3 - 4 \cdot \frac{1}{2} = 2 .
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,0.707,0.707;0,0,0.5,0.866" segmenti="0.866,0,0.866,0.5;0.707,0,0.707,0.707;0.5,0,0.5,0.866" punti="0.866,0.5,pieno;0.707,0.707,pieno;0.5,0.866,pieno" etichette="0.95,0.5,π/6;0.78,0.78,π/4;0.5,0.98,π/3" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Puntos asociados a $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$ y $\dfrac{\pi}{3}$. Al aumentar el ángulo, la ordenada aumenta y la abscisa disminuye"}

:::

## Arcos asociados

:::teorema{#angoli-opposti titolo="Ángulos opuestos"}
Para todo número real $\alpha$ se cumplen las igualdades
$$
\sin(-\alpha) = -\sin\alpha ,
\qquad
\cos(-\alpha) = \cos\alpha ,
\qquad
\tan(-\alpha) = -\tan\alpha ,
$$
la última de ellas para $\alpha \neq \dfrac{\pi}{2} + k\pi$. En efecto, el ángulo $-\alpha$ representa el mismo giro que $\alpha$ en sentido contrario, por lo que su punto $P''$ es el simétrico de $P$ respecto al eje $x$. La simetría respecto al eje $x$ conserva la abscisa y cambia el signo de la ordenada. La tangente cambia de signo porque es el cociente entre un número que cambia de signo y otro que permanece igual. Por ejemplo, $\sin\left( -\dfrac{\pi}{6} \right) = -\dfrac{1}{2}$ y $\cos\left( -\dfrac{\pi}{6} \right) = \dfrac{\sqrt{3}}{2}$.
:::

:::teorema{#angoli-supplementari titolo="Ángulos suplementarios"}
Dos ángulos se llaman **suplementarios** si su suma es $\pi$. Para todo número real $\alpha$ se cumplen las igualdades
$$
\sin(\pi - \alpha) = \sin\alpha ,
\qquad
\cos(\pi - \alpha) = -\cos\alpha ,
\qquad
\tan(\pi - \alpha) = -\tan\alpha ,
$$
la última de ellas para $\alpha \neq \dfrac{\pi}{2} + k\pi$. Para un ángulo positivo, el arco que va desde $(-1, 0)$ hasta el punto $P'$ asociado a $\pi - \alpha$, recorrido en sentido horario, mide $\alpha$, al igual que el arco que va de $(1, 0)$ a $P$ en sentido antihorario. Los dos arcos son simétricos respecto al eje $y$, por lo que $P'$ es el simétrico de $P$ respecto al eje $y$. La simetría respecto al eje $y$ cambia el signo de la abscisa y conserva la ordenada. Por ejemplo,
$$
\sin\frac{5\pi}{6} = \sin\left( \pi - \frac{\pi}{6} \right) = \frac{1}{2} ,
\qquad
\cos\frac{5\pi}{6} = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2} .
$$
:::

:::teorema{#angoli-differenza-pi titolo="Ángulos que difieren en π"}
Para todo número real $\alpha$ se cumplen las igualdades
$$
\sin(\pi + \alpha) = -\sin\alpha ,
\qquad
\cos(\pi + \alpha) = -\cos\alpha ,
\qquad
\tan(\pi + \alpha) = \tan\alpha ,
$$
la última de ellas para $\alpha \neq \dfrac{\pi}{2} + k\pi$. Un giro adicional de $\pi$ lleva $P$ al punto diametralmente opuesto $P'''$, que es el simétrico de $P$ respecto al origen, por lo que ambas coordenadas cambian de signo. El cociente de dos números que cambian de signo permanece igual, por lo que la tangente no cambia. Por ejemplo, $\cos\dfrac{4\pi}{3} = \cos\left( \pi + \dfrac{\pi}{3} \right) = -\dfrac{1}{2}$ y $\tan\dfrac{5\pi}{4} = \tan\dfrac{\pi}{4} = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,-0.866,0.5;0,0,0.866,-0.5;0,0,-0.866,-0.5" punti="0.866,0.5,pieno,P;-0.866,0.5,pieno,P′;0.866,-0.5,pieno,P″;-0.866,-0.5,pieno,P‴" segmenti="-0.866,0.5,0.866,0.5;-0.866,-0.5,0.866,-0.5;0.866,-0.5,0.866,0.5;-0.866,-0.5,-0.866,0.5" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="Los puntos asociados a $\alpha$, $\pi - \alpha$, $-\alpha$ y $\pi + \alpha$ son simétricos respecto a los ejes y al origen. Aquí $\alpha = \dfrac{\pi}{6}$"}

:::

:::teorema{#angoli-complementari titolo="Ángulos complementarios"}
Dos ángulos se llaman **complementarios** si su suma es $\dfrac{\pi}{2}$. Para todo número real $\alpha$ se cumplen las igualdades
$$
\sin\left( \frac{\pi}{2} - \alpha \right) = \cos\alpha ,
\qquad
\cos\left( \frac{\pi}{2} - \alpha \right) = \sin\alpha ,
$$
y, donde están definidas, $\tan\left( \dfrac{\pi}{2} - \alpha \right) = \cot\alpha$. El punto asociado a $\dfrac{\pi}{2} - \alpha$ es el simétrico de $P$ respecto a la bisectriz $y = x$ y esta simetría intercambia las dos coordenadas. Por ejemplo, $\cos\dfrac{\pi}{3} = \sin\left( \dfrac{\pi}{2} - \dfrac{\pi}{3} \right) = \sin\dfrac{\pi}{6} = \dfrac{1}{2}$, que es la relación entre $\dfrac{\pi}{6}$ y $\dfrac{\pi}{3}$ que vimos en la tabla de ángulos notables.

Al sustituir $-\alpha$ en lugar de $\alpha$ y usar las fórmulas de los ángulos opuestos se obtienen también
$$
\sin\left( \frac{\pi}{2} + \alpha \right) = \cos\alpha ,
\qquad
\cos\left( \frac{\pi}{2} + \alpha \right) = -\sin\alpha .
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0.866,0.5;0,0,0.5,0.866" punti="0.866,0.5,pieno,P;0.5,0.866,pieno,Q" segmenti="-1.3,-1.3,1.3,1.3;0.866,0.5,0.5,0.866" etichette="1,1.25,y = x" xmin=-1.5 xmax=1.5 ymin=-1.5 ymax=1.5 uguale=1 legenda=0 titolo="El punto $Q$ asociado a $\dfrac{\pi}{2} - \alpha$ es el simétrico de $P$ respecto a la recta $y = x$, por lo que las coordenadas se intercambian"}

:::

:::esempio{titolo="Reducción al primer cuadrante"}
Mediante los arcos asociados y la periodicidad se calcula el valor exacto de las funciones trigonométricas de cualquier ángulo que difiera de un ángulo notable en un múltiplo de $\dfrac{\pi}{2}$.

- $\sin\dfrac{7\pi}{6} = \sin\left( \pi + \dfrac{\pi}{6} \right) = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$.
- $\cos\dfrac{5\pi}{3} = \cos\left( 2\pi - \dfrac{\pi}{3} \right) = \cos\left( -\dfrac{\pi}{3} \right) = \dfrac{1}{2}$, donde se ha usado primero la periodicidad y después la fórmula de los ángulos opuestos.
- $\tan\dfrac{3\pi}{4} = \tan\left( \pi - \dfrac{\pi}{4} \right) = -\tan\dfrac{\pi}{4} = -1$.
- $\cos\dfrac{17\pi}{4} = \cos\left( \dfrac{\pi}{4} + 2 \cdot 2\pi \right) = \cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.

En cada caso, el signo del resultado coincide con el que corresponde al cuadrante del ángulo de partida. Por ejemplo, $\dfrac{7\pi}{6}$ está en el tercer cuadrante, donde el seno es negativo.
:::

## Gráficas del seno, del coseno y de la tangente

:::definizione{#funzione-periodica titolo="Función periódica"}
Una función $f$ de dominio $D$ se llama **periódica** si existe un número $T > 0$ tal que el dominio es invariante al trasladarlo esa distancia y, para todo $x$ de $D$, también $x + T$ pertenece a $D$ y se cumple
$$
f(x + T) = f(x) .
$$
El menor número $T > 0$ con esta propiedad, si existe, se llama **periodo** de la función. La gráfica de una función periódica consta de un tramo de anchura $T$ que se repite sin cambios hacia la derecha y hacia la izquierda. Para dibujarla basta, por tanto, con estudiar la función en un intervalo de longitud $T$. Por ejemplo, la función $\sin x$ tiene periodo $2\pi$, como se deduce del teorema sobre los ángulos que difieren en un múltiplo de $2\pi$. Ningún número positivo menor que $2\pi$ tiene la misma propiedad porque el valor $1$ se alcanza en $\left[ 0, 2\pi \right)$ solo para $x = \dfrac{\pi}{2}$.
:::

:::teorema{#grafico-seno titolo="Gráfica de la función seno"}
Si $x$ indica la medida del ángulo en radianes, la función $y = \sin x$ tiene las siguientes propiedades.

- El dominio es $\mathbb{R}$ y el conjunto imagen es $[-1, 1]$.
- La función es periódica de periodo $2\pi$.
- La función es **impar**, es decir, $\sin(-x) = -\sin x$, por lo que su gráfica es simétrica respecto al origen.
- Los ceros son $x = k\pi$. El máximo $1$ se alcanza para $x = \dfrac{\pi}{2} + 2k\pi$ y el mínimo $-1$ para $x = \dfrac{3\pi}{2} + 2k\pi$, con $k \in \mathbb{Z}$.
- En el intervalo $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ la función es creciente y en el intervalo $\left[ \dfrac{\pi}{2}, \dfrac{3\pi}{2} \right]$ es decreciente.

Estas propiedades se observan en la circunferencia goniométrica siguiendo la ordenada de $P$ a medida que aumenta el ángulo. Por ejemplo, cuando $x$ varía de $0$ a $\dfrac{\pi}{2}$, el punto $P$ sube de $(1, 0)$ a $(0, 1)$ y su ordenada aumenta de $0$ a $1$. La gráfica se llama **sinusoide**.

::grafico{f="sin(x)" punti="1.571,1,pieno;4.712,-1,pieno;3.1416,0,pieno;6.283,0,pieno" etichette="3.2,0.35,π;6.3,0.35,2π" xmin=-7 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x" titolo="La sinusoide $y = \sin x$ tiene ceros en $k\pi$, máximo $1$ en $\dfrac{\pi}{2}$ y mínimo $-1$ en $\dfrac{3\pi}{2}$, que se repiten con periodo $2\pi$"}

:::

:::teorema{#grafico-coseno titolo="Gráfica de la función coseno"}
La función $y = \cos x$ tiene dominio $\mathbb{R}$, conjunto imagen $[-1, 1]$ y periodo $2\pi$. Es **par**, es decir, $\cos(-x) = \cos x$, por lo que su gráfica es simétrica respecto al eje $y$. Los ceros son $x = \dfrac{\pi}{2} + k\pi$. El máximo $1$ se alcanza para $x = 2k\pi$ y el mínimo $-1$ para $x = \pi + 2k\pi$, con $k \in \mathbb{Z}$. En el intervalo $[0, \pi]$ la función es decreciente y en el intervalo $[\pi, 2\pi]$ es creciente.

Por la fórmula de los ángulos complementarios se cumple $\cos x = \sin\left( x + \dfrac{\pi}{2} \right)$ para todo $x$. Por tanto, la gráfica del coseno es la del seno trasladada $\dfrac{\pi}{2}$ hacia la izquierda, por lo que se llama **cosinusoide** o también sinusoide. Por ejemplo, al máximo del seno en $\dfrac{\pi}{2}$ le corresponde el máximo del coseno en $0$.

::grafico{f="cos(x);sin(x)" punti="0,1,pieno;1.571,1,pieno;3.1416,-1,pieno" etichette="3.1,-1.4,π" xmin=-7 xmax=7 ymin=-2 ymax=2 legenda="y = \cos x;y = \sin x" titolo="La gráfica de $y = \cos x$ es la de $y = \sin x$ trasladada $\dfrac{\pi}{2}$ hacia la izquierda"}

:::

:::teorema{#grafico-tangente titolo="Gráfica de la función tangente"}
La función $y = \tan x$ tiene las siguientes propiedades.

- El dominio es $\mathbb{R} \setminus \left\{ \dfrac{\pi}{2} + k\pi \mid k \in \mathbb{Z} \right\}$ y el conjunto imagen es $\mathbb{R}$.
- La función es periódica de periodo $\pi$, por la fórmula de los ángulos que difieren en $\pi$.
- La función es impar y sus ceros son $x = k\pi$.
- En cada intervalo $\left( -\dfrac{\pi}{2} + k\pi, \dfrac{\pi}{2} + k\pi \right)$ la función es creciente.
- Las rectas $x = \dfrac{\pi}{2} + k\pi$ son **asíntotas verticales**. Cuando $x$ se aproxima a $\dfrac{\pi}{2}$ por la izquierda, la tangente toma valores positivos cada vez mayores y, cuando $x$ se aproxima a $\dfrac{\pi}{2}$ por la derecha, toma valores negativos cada vez mayores en valor absoluto.

Este comportamiento se explica por la interpretación geométrica de la tangente, ya que, para $\alpha$ menor que $\dfrac{\pi}{2}$ y próximo a $\dfrac{\pi}{2}$, el punto $T$ se encuentra a gran altura en la recta $x = 1$. Por ejemplo, $\tan 1{,}5 \approx 14{,}1$ y $\tan 1{,}56 \approx 92{,}6$.

::grafico{f="tan(x)" asintoti="x=-4.712;x=-1.571;x=1.571;x=4.712" punti="0.785,1,pieno;-0.785,-1,pieno;3.1416,0,pieno" xmin=-6 xmax=6 ymin=-4 ymax=4 legenda="y = \tan x" titolo="La función $y = \tan x$ tiene periodo $\pi$ y asíntotas verticales $x = \dfrac{\pi}{2} + k\pi$. Vale $1$ en $\dfrac{\pi}{4}$"}

:::

## Sinusoides y = A sin(ωx + φ) + b

:::definizione{#sinusoide titolo="Función sinusoidal"}
Muchos fenómenos periódicos se describen con funciones cuya gráfica tiene la forma de la del seno, pero con distinta altura, anchura y posición. Se llama **función sinusoidal** a una función de la forma
$$
y = A\sin(\omega x + \varphi) + b ,
$$
con $A > 0$, $\omega > 0$ y con $\varphi$ y $b$ reales. Los parámetros reciben los nombres siguientes.

- $A$ es la **amplitud** e indica cuánto sube y baja la gráfica respecto a la recta $y = b$.
- $\omega$ es la **frecuencia angular** e indica el número de oscilaciones que se realizan en un intervalo de longitud $2\pi$.
- $\varphi$ es la **fase inicial** e indica desde qué punto de la oscilación se parte para $x = 0$.
- $b$ es el desplazamiento vertical y la recta $y = b$ es la línea alrededor de la cual oscila la gráfica.

Por ejemplo, la función $y = 3\sin(2x)$ tiene amplitud $3$, frecuencia angular $2$, fase $0$ y $b = 0$. Se obtiene la misma forma con el coseno, porque $A\cos(\omega x + \varphi) + b = A\sin\left( \omega x + \varphi + \dfrac{\pi}{2} \right) + b$.
:::

::::teorema{#periodo-sinusoide titolo="Periodo, imagen y desfase de una sinusoide"}
Sea $y = A\sin(\omega x + \varphi) + b$ con $A > 0$ y $\omega > 0$. Entonces

- el periodo es $T = \dfrac{2\pi}{\omega}$,
- el conjunto imagen es $[b - A, b + A]$,
- la gráfica se obtiene trasladando horizontalmente la gráfica de $y = A\sin(\omega x) + b$ una cantidad $-\dfrac{\varphi}{\omega}$, es decir, hacia la derecha si $\varphi < 0$ y hacia la izquierda si $\varphi > 0$. El número $-\dfrac{\varphi}{\omega}$ se llama **desfase**.

Por ejemplo, $y = 5\sin\left( \dfrac{x}{2} \right)$ tiene periodo $\dfrac{2\pi}{\frac{1}{2}} = 4\pi$ e imagen $[-5, 5]$. La función $y = \sin(3x) - 2$ tiene periodo $\dfrac{2\pi}{3}$ e imagen $[-3, -1]$.

:::dimostrazione
La idea es que el argumento $\omega x + \varphi$ debe aumentar en $2\pi$ para que el seno repita sus valores. Sea $f(x) = A\sin(\omega x + \varphi) + b$. Para todo $x$ se tiene
$$
f\left( x + \frac{2\pi}{\omega} \right) = A\sin\left( \omega x + 2\pi + \varphi \right) + b = A\sin(\omega x + \varphi) + b = f(x) ,
$$
porque el seno tiene periodo $2\pi$. El número $\dfrac{2\pi}{\omega}$ es el menor que cumple esta propiedad, porque el argumento $\omega x + \varphi$ recorre un intervalo de longitud $\omega \cdot T$ cuando $x$ recorre un intervalo de longitud $T$ y el seno solo repite su ciclo tras un intervalo de longitud al menos $2\pi$.

El seno toma todos los valores de $[-1, 1]$, por lo que $A\sin(\omega x + \varphi)$ toma todos los valores de $[-A, A]$, ya que $A > 0$, y al sumar $b$ se obtiene el intervalo $[b - A, b + A]$.

Por último, $\omega x + \varphi = \omega\left( x + \dfrac{\varphi}{\omega} \right)$, así que $f(x) = g\left( x + \dfrac{\varphi}{\omega} \right)$ con $g(x) = A\sin(\omega x) + b$. La gráfica de $g\left( x - c \right)$ es la de $g$ trasladada $c$ en horizontal y en este caso $c = -\dfrac{\varphi}{\omega}$.
:::
::::

:::esempio{titolo="Estudio de una sinusoide"}
Estudiemos la función
$$
y = 2\sin\left( 2x - \frac{\pi}{3} \right) + 1 .
$$
La amplitud es $A = 2$ y la frecuencia angular es $\omega = 2$, por lo que el periodo es $T = \dfrac{2\pi}{2} = \pi$. La imagen es $[1 - 2, 1 + 2] = [-1, 3]$. El desfase es $-\dfrac{\varphi}{\omega} = \dfrac{\pi}{6}$, así que la gráfica es la de $y = 2\sin(2x) + 1$ trasladada $\dfrac{\pi}{6}$ hacia la derecha.

El máximo $3$ se alcanza cuando el argumento del seno vale $\dfrac{\pi}{2} + 2k\pi$.
$$
2x - \frac{\pi}{3} = \frac{\pi}{2} + 2k\pi
\quad \Longrightarrow \quad
2x = \frac{5\pi}{6} + 2k\pi
\quad \Longrightarrow \quad
x = \frac{5\pi}{12} + k\pi .
$$
La gráfica corta la recta $y = 1$ cuando el argumento es un múltiplo de $\pi$, es decir, para $x = \dfrac{\pi}{6} + k\,\dfrac{\pi}{2}$. El primero de estos puntos con $x \geq 0$ es $\left( \dfrac{\pi}{6}, 1 \right)$ y desde allí la gráfica sube hacia el máximo en $x = \dfrac{5\pi}{12} \approx 1{,}31$.

::grafico{f="2*sin(2*x-pi/3)+1;2*sin(2*x)+1" segmenti="-4,1,4,1" punti="1.309,3,pieno;0.524,1,pieno" xmin=-4 xmax=4 ymin=-2 ymax=4 legenda="y = 2\sin\left(2x - \frac{\pi}{3}\right) + 1;y = 2\sin(2x) + 1" titolo="La sinusoide $y = 2\sin\left( 2x - \dfrac{\pi}{3} \right) + 1$ tiene periodo $\pi$, oscila entre $-1$ y $3$ alrededor de la recta $y = 1$ y está trasladada $\dfrac{\pi}{6}$ hacia la derecha"}

:::

:::attenzione
Las funciones $\sin(2x)$ y $2\sin x$ son distintas. El coeficiente de $x$ cambia el periodo, mientras que el coeficiente del seno cambia la amplitud. Para $x = \dfrac{\pi}{2}$ se tiene $\sin(2x) = \sin\pi = 0$, mientras que $2\sin\dfrac{\pi}{2} = 2$. La primera función tiene periodo $\pi$ e imagen $[-1, 1]$ y la segunda tiene periodo $2\pi$ e imagen $[-2, 2]$.

::grafico{f="sin(2*x);2*sin(x)" punti="1.571,0,pieno;1.571,2,pieno" xmin=-4 xmax=4 ymin=-3 ymax=3 legenda="y = \sin(2x);y = 2\sin x" titolo="En $x = \dfrac{\pi}{2}$ la función $\sin(2x)$ vale $0$ y la función $2\sin x$ vale $2$"}

:::

:::esempio{titolo="De la gráfica a la fórmula"}
Una sinusoide del tipo $y = A\sin(\omega x) + b$, con $A > 0$ y $\omega > 0$, tiene máximo $4$, mínimo $-2$ y dos máximos consecutivos separados por una distancia de $\dfrac{2\pi}{3}$. La recta alrededor de la cual oscila está a media altura entre el máximo y el mínimo, por lo que
$$
b = \frac{4 + (-2)}{2} = 1 ,
\qquad
A = \frac{4 - (-2)}{2} = 3 .
$$
La distancia entre dos máximos consecutivos es el periodo, de modo que $\dfrac{2\pi}{\omega} = \dfrac{2\pi}{3}$ y $\omega = 3$. La función es $y = 3\sin(3x) + 1$.
:::

## Movimiento armónico

:::definizione{#moto-armonico titolo="Movimiento armónico"}
Un punto que se mueve a lo largo de una recta describe un **movimiento armónico** si su posición $x$ en el instante $t$ viene dada por
$$
x(t) = A\cos(\omega t + \varphi) ,
$$
con $A > 0$ y $\omega > 0$. El punto oscila entre las posiciones $-A$ y $A$ alrededor del centro de oscilación $x = 0$. Las magnitudes del movimiento son las siguientes.

- $A$ es la amplitud, medida en metros.
- $\omega$ es la frecuencia angular, medida en radianes por segundo.
- El **periodo** $T = \dfrac{2\pi}{\omega}$ es el tiempo que dura una oscilación completa, en segundos.
- La **frecuencia** $f = \dfrac{1}{T} = \dfrac{\omega}{2\pi}$ es el número de oscilaciones por segundo, en hercios ($\text{Hz}$).
- $\varphi$ es la fase inicial y determina la posición en el instante $t = 0$, que es $x(0) = A\cos\varphi$.

El movimiento armónico describe, por ejemplo, el de una masa colgada de un muelle que oscila sin rozamiento o el de un péndulo en pequeñas oscilaciones. El periodo de oscilación de un muelle se estudia en el curso de física.
:::

:::teorema{#moto-armonico-circolare titolo="Movimiento armónico y movimiento circular uniforme"}
Sea $Q$ un punto que recorre una circunferencia de centro $O$ y radio $A$ con velocidad angular constante $\omega$, partiendo de la posición determinada por el ángulo $\varphi$. Entonces la proyección de $Q$ sobre el eje $x$ describe un movimiento armónico de ecuación $x(t) = A\cos(\omega t + \varphi)$.

En efecto, en el instante $t$, el radio $OQ$ ha barrido un ángulo $\omega t$, por lo que forma con el semieje positivo de las $x$ un ángulo $\omega t + \varphi$. Las coordenadas de $Q$ son, por tanto, las del punto de la circunferencia goniométrica asociado a $\omega t + \varphi$ multiplicadas por el radio $A$, y su abscisa es $A\cos(\omega t + \varphi)$. Por este motivo, la frecuencia angular del movimiento armónico se mide en radianes por segundo, como la velocidad angular de $Q$.
:::

:::esempio{titolo="Una masa unida a un muelle"}
Una masa unida a un muelle oscila con amplitud $A = 10\ \text{cm}$ y periodo $T = 2\ \text{s}$. En el instante $t = 0$, la masa se encuentra en la posición $x = 10\ \text{cm}$. La frecuencia angular es
$$
\omega = \frac{2\pi}{T} = \frac{2\pi}{2} = \pi\ \text{rad/s} ,
$$
y la frecuencia es $f = \dfrac{1}{2}\ \text{Hz} = 0{,}5\ \text{Hz}$. Como $x(0) = A\cos\varphi = A$, se cumple $\cos\varphi = 1$ y se puede elegir $\varphi = 0$. Por tanto, la ecuación del movimiento, con $x$ en centímetros y $t$ en segundos, es
$$
x(t) = 10\cos(\pi t) .
$$
En el instante $t = 0{,}5\ \text{s}$, la masa pasa por el centro porque $x(0{,}5) = 10\cos\dfrac{\pi}{2} = 0$ y en el instante $t = 1\ \text{s}$ se encuentra en el otro extremo porque $x(1) = 10\cos\pi = -10$. En el instante $t = \dfrac{1}{3}\ \text{s}$ la posición es $x = 10\cos\dfrac{\pi}{3} = 5\ \text{cm}$.

::grafico{f="10*cos(pi*x)" punti="0,10,pieno;0.5,0,pieno;1,-10,pieno;2,10,pieno" nomi="t,x" xmin=0 xmax=4 ymin=-12 ymax=12 legenda="x(t) = 10\cos(\pi t)" titolo="Posición $x(t) = 10\cos(\pi t)$, en centímetros, de una masa que oscila con amplitud $10\ \text{cm}$ y periodo $2\ \text{s}$"}

:::

## Funciones trigonométricas inversas

:::definizione{#arcoseno titolo="Arcoseno"}
La función seno no es inyectiva en $\mathbb{R}$ porque, por ejemplo, $\sin\dfrac{\pi}{6} = \sin\dfrac{5\pi}{6} = \dfrac{1}{2}$. Para definir una inversa se restringe el seno al intervalo $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$. En este intervalo el seno es estrictamente creciente y, por tanto, inyectivo, y toma todos los valores de $[-1, 1]$.

Para todo $x \in [-1, 1]$, el **arcoseno** de $x$, que se denota por $\arcsin x$, es el único ángulo $y$ tal que
$$
\begin{cases}
\sin y = x \\[4pt]
-\dfrac{\pi}{2} \leq y \leq \dfrac{\pi}{2} .
\end{cases}
$$
La función $y = \arcsin x$ tiene, por tanto, dominio $[-1, 1]$ y conjunto imagen $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$. Es creciente e impar. Por ejemplo, $\arcsin\dfrac{1}{2} = \dfrac{\pi}{6}$, porque $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$ y $\dfrac{\pi}{6}$ pertenece al intervalo. En cambio, $\dfrac{5\pi}{6}$ no es el arcoseno de $\dfrac{1}{2}$ porque queda fuera del intervalo. Del mismo modo, $\arcsin(-1) = -\dfrac{\pi}{2}$.

La gráfica del arcoseno es la simétrica, respecto a la recta $y = x$, de la gráfica del seno restringido a $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, como ocurre con toda función inversa.

::grafico{f="asin(x)" curve="t,sin(t),-1.5708,1.5708" segmenti="-2,-2,2,2" punti="1,1.571,pieno;-1,-1.571,pieno;0.5,0.524,pieno" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda="y = \arcsin x;y = \sin x \text{ en } \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]" titolo="La gráfica de $y = \arcsin x$ es la simétrica respecto a la recta $y = x$ de la gráfica del seno restringido a $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$"}

:::

:::definizione{#arcocoseno titolo="Arcocoseno"}
El coseno es estrictamente decreciente en el intervalo $[0, \pi]$ y en él toma todos los valores de $[-1, 1]$. Para todo $x \in [-1, 1]$, el **arcocoseno** de $x$, que se denota por $\arccos x$, es el único ángulo $y$ tal que
$$
\begin{cases}
\cos y = x \\[4pt]
0 \leq y \leq \pi .
\end{cases}
$$
La función $y = \arccos x$ tiene dominio $[-1, 1]$ y conjunto imagen $[0, \pi]$ y es decreciente. Por ejemplo, $\arccos 0 = \dfrac{\pi}{2}$ y $\arccos\left( -\dfrac{1}{2} \right) = \dfrac{2\pi}{3}$, porque $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$ y $\dfrac{2\pi}{3}$ pertenece a $[0, \pi]$. El arcocoseno no es impar. Por la fórmula de los ángulos suplementarios se cumple $\arccos(-x) = \pi - \arccos x$ y, en efecto, $\arccos\left( -\dfrac{1}{2} \right) = \pi - \dfrac{\pi}{3}$.

::grafico{f="acos(x)" punti="-1,3.1416,pieno;0,1.571,pieno;1,0,pieno;-0.5,2.094,pieno" xmin=-2 xmax=2 ymin=-1 ymax=4 uguale=1 legenda="y = \arccos x" titolo="La función $y = \arccos x$ es decreciente y vale $\pi$ en $-1$, $\dfrac{\pi}{2}$ en $0$ y $0$ en $1$"}

:::

:::definizione{#arcotangente titolo="Arcotangente"}
La tangente es estrictamente creciente en el intervalo $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ y en él toma todos los valores reales. Para todo $x \in \mathbb{R}$, el **arcotangente** de $x$, que se denota por $\arctan x$, es el único ángulo $y$ tal que
$$
\begin{cases}
\tan y = x \\[4pt]
-\dfrac{\pi}{2} < y < \dfrac{\pi}{2} .
\end{cases}
$$
La función $y = \arctan x$ tiene dominio $\mathbb{R}$ y conjunto imagen $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$. Es creciente e impar. Las rectas $y = \dfrac{\pi}{2}$ y $y = -\dfrac{\pi}{2}$ son **asíntotas horizontales**, porque para $x$ positivo y muy grande el arcotangente se aproxima a $\dfrac{\pi}{2}$ y para $x$ negativo y muy grande en valor absoluto se aproxima a $-\dfrac{\pi}{2}$. Por ejemplo, $\arctan 1 = \dfrac{\pi}{4}$ y $\arctan\left( -\sqrt{3} \right) = -\dfrac{\pi}{3}$.

::grafico{f="atan(x)" asintoti="y=1.571;y=-1.571" punti="1,0.785,pieno;-1,-0.785,pieno" xmin=-6 xmax=6 ymin=-2 ymax=2 legenda="y = \arctan x" titolo="La función $y = \arctan x$ es creciente en $\mathbb{R}$ y tiene asíntotas horizontales $y = \dfrac{\pi}{2}$ y $y = -\dfrac{\pi}{2}$"}

:::

:::teorema{#composizione-inverse titolo="Composición con las funciones inversas"}
Se cumplen las igualdades
$$
\sin(\arcsin x) = x \quad \text{para } x \in [-1, 1] ,
\qquad
\arcsin(\sin x) = x \quad \text{para } x \in \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right] ,
$$
y las análogas para el coseno, con $x \in [0, \pi]$ en la segunda, y para la tangente, con cualquier número real en la primera y con $x \in \left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ en la segunda. La primera igualdad se deduce de la definición, porque $\arcsin x$ es un ángulo cuyo seno es $x$. La segunda exige que $x$ pertenezca al intervalo en el que se ha invertido el seno.

La primera identidad fundamental permite calcular también las demás funciones trigonométricas de un arcoseno. Por ejemplo, si tomamos $y = \arcsin\dfrac{3}{5}$, se cumple $\sin y = \dfrac{3}{5}$ y $y \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, intervalo en el que el coseno es no negativo. Por tanto, $\cos\left( \arcsin\dfrac{3}{5} \right) = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$.
:::

:::attenzione
Para un ángulo que quede fuera del intervalo $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, el arcoseno del seno es distinto del ángulo de partida. Para $x = \dfrac{5\pi}{6}$ se tiene $\sin\dfrac{5\pi}{6} = \dfrac{1}{2}$, por lo que
$$
\arcsin\left( \sin\frac{5\pi}{6} \right) = \arcsin\frac{1}{2} = \frac{\pi}{6} \neq \frac{5\pi}{6} .
$$
Del mismo modo, la ecuación $\sin x = \dfrac{1}{2}$ tiene infinitas soluciones y $\arcsin\dfrac{1}{2}$ solo proporciona una de ellas. Todas las soluciones se hallan en el tema de las ecuaciones trigonométricas.
:::
