---
titolo: "Fórmulas trigonométricas"
sommario: "Las fórmulas de la suma y la diferencia de ángulos y su demostración, las fórmulas del ángulo doble y del ángulo mitad, las fórmulas paramétricas, las de transformación de sumas en productos y las de Werner, el método del ángulo auxiliar, la comprobación de identidades y el cálculo exacto de las razones trigonométricas de ángulos como $15^\\circ$, $75^\\circ$ y $22{,}5^\\circ$."
---

## Identidades trigonométricas

:::richiamo{titolo="Funciones trigonométricas en la circunferencia"}
Sea $\alpha$ un número real y sea $P$ el punto de la circunferencia trigonométrica (de centro en el origen y radio $1$) que corresponde al ángulo orientado $\alpha$. Entonces
$$
P = (\cos\alpha, \sin\alpha) ,
\qquad
\sin^2\alpha + \cos^2\alpha = 1 ,
\qquad
\tan\alpha = \frac{\sin\alpha}{\cos\alpha} \quad \text{para } \alpha \neq \frac{\pi}{2} + k\pi .
$$
Para los ángulos opuestos y complementarios se cumple
$$
\cos(-\alpha) = \cos\alpha ,
\qquad
\sin(-\alpha) = -\sin\alpha ,
\qquad
\cos\left( \frac{\pi}{2} - \alpha \right) = \sin\alpha ,
\qquad
\sin\left( \frac{\pi}{2} - \alpha \right) = \cos\alpha .
$$
:::

:::definizione{#identita-goniometrica titolo="Identidad trigonométrica"}
Una **identidad trigonométrica** es una igualdad entre dos expresiones que contienen funciones trigonométricas de la misma variable y que se cumple para *todo* valor de la variable para el que ambos miembros están definidos. Por ejemplo,
$$
\tan x \cos x = \sin x
$$
es una identidad porque para $x \neq \dfrac{\pi}{2} + k\pi$ se tiene $\tan x \cos x = \dfrac{\sin x}{\cos x} \cdot \cos x = \sin x$. En cambio, la igualdad $\sin x = \dfrac{1}{2}$ solo se cumple para algunos valores de $x$, como $x = \dfrac{\pi}{6}$, y es una ecuación.

Una identidad permite sustituir una expresión por otra equivalente, por lo general más sencilla. Todas las fórmulas de este tema son identidades y cada una va acompañada del conjunto de valores para los que se cumple.
:::

:::osservazione{#uso-formule titolo="¿Para qué sirven las fórmulas trigonométricas?"}
Se conocen los valores exactos del seno y el coseno y, cuando está definida, de la tangente de los ángulos notables $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$ y $\dfrac{\pi}{2}$ y de sus ángulos asociados. Las fórmulas trigonométricas permiten expresar las razones trigonométricas de una suma o una diferencia de ángulos, de un ángulo doble o de un ángulo mitad en función de las de los ángulos de partida. Por ejemplo, $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$, así que el seno de $\dfrac{\pi}{12}$, es decir, de $15^\circ$, se calcula con los valores conocidos para $\dfrac{\pi}{3}$ y $\dfrac{\pi}{4}$.

Las mismas fórmulas sirven para simplificar expresiones y transformar ecuaciones e inecuaciones de modo que se puedan resolver. Véanse los temas sobre ecuaciones e inecuaciones trigonométricas.
:::

:::attenzione
En general, el seno de una suma de ángulos es distinto de la suma de sus senos. Para $\alpha = \beta = \dfrac{\pi}{6}$ se tiene
$$
\sin(\alpha + \beta) = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} ,
\qquad
\sin\alpha + \sin\beta = \frac{1}{2} + \frac{1}{2} = 1 ,
$$
y los dos números son distintos. El seno de una suma se calcula con la fórmula del seno de la suma.
:::

## Coseno de la diferencia y de la suma

:::richiamo{titolo="Distancia entre dos puntos"}
Dados dos puntos $A(x_A, y_A)$ y $B(x_B, y_B)$ del plano cartesiano, la distancia entre ellos es
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
:::

::::teorema{#coseno-differenza titolo="Coseno de la diferencia"}
Para todo par de números reales $\alpha$ y $\beta$ se cumple
$$
\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta .
$$
De esta fórmula se deducen todas las demás fórmulas del tema. Por ejemplo, como $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$,
$$
\cos\frac{\pi}{12} = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} = \frac{1}{2} \cdot \frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} + \sqrt{6}}{4} .
$$

:::dimostrazione
La idea es calcular de dos formas la longitud de una misma cuerda de la circunferencia trigonométrica. Sean $P(\cos\alpha, \sin\alpha)$ y $Q(\cos\beta, \sin\beta)$ los puntos que corresponden a los ángulos $\alpha$ y $\beta$. El ángulo orientado $Q\widehat{O}P$ mide $\alpha - \beta$. Por la fórmula de la distancia,
$$
\begin{aligned}
\overline{PQ}^2 &= (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2 \\[6pt]
&= \cos^2\alpha - 2\cos\alpha\cos\beta + \cos^2\beta + \sin^2\alpha - 2\sin\alpha\sin\beta + \sin^2\beta \\[6pt]
&= 2 - 2\,(\cos\alpha\cos\beta + \sin\alpha\sin\beta) ,
\end{aligned}
$$
donde en el último paso se ha utilizado dos veces la identidad fundamental, $\cos^2\alpha + \sin^2\alpha = 1$ y $\cos^2\beta + \sin^2\beta = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,-0.5,0.866,P;0,0,0.866,0.5,Q" linee="-0.5,0.866 0.866,0.5" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Los puntos $P(\cos\alpha, \sin\alpha)$ y $Q(\cos\beta, \sin\beta)$, en este caso con $\alpha = \dfrac{2\pi}{3}$ y $\beta = \dfrac{\pi}{6}$. El ángulo central $Q\widehat{O}P$ mide $\alpha - \beta$"}

Ahora se gira la figura alrededor del origen un ángulo $-\beta$. Un giro conserva las distancias. El punto $Q$ se transforma en el punto $A(1, 0)$ y el punto $P$ se transforma en el punto $P'$ que corresponde al ángulo $\alpha - \beta$, es decir, $P'\big( \cos(\alpha - \beta), \sin(\alpha - \beta) \big)$. Por tanto, $\overline{PQ} = \overline{P'A}$ y
$$
\begin{aligned}
\overline{P'A}^2 &= \big( \cos(\alpha - \beta) - 1 \big)^2 + \sin^2(\alpha - \beta) \\[6pt]
&= \cos^2(\alpha - \beta) - 2\cos(\alpha - \beta) + 1 + \sin^2(\alpha - \beta) \\[6pt]
&= 2 - 2\cos(\alpha - \beta) .
\end{aligned}
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0,1,P′;0,0,1,0,A" linee="0,1 1,0" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Tras el giro de $-\beta$, la cuerda se transforma en $P'A$, con $P'\big( \cos(\alpha - \beta), \sin(\alpha - \beta) \big)$ y $A(1, 0)$. Su longitud es igual a la de $PQ$"}

Al igualar las dos expresiones se obtiene $2 - 2\cos(\alpha - \beta) = 2 - 2\,(\cos\alpha\cos\beta + \sin\alpha\sin\beta)$. Restando $2$ a ambos miembros y dividiendo entre $-2$ se obtiene la igualdad que se quería demostrar.
:::
::::

::::teorema{#coseno-somma titolo="Coseno de la suma"}
Para todo par de números reales $\alpha$ y $\beta$ se cumple
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta .
$$
Respecto a la fórmula de la diferencia solo cambia el signo que precede al producto de los senos. Por ejemplo, como $\dfrac{5\pi}{12} = \dfrac{\pi}{4} + \dfrac{\pi}{6}$,
$$
\cos\frac{5\pi}{12} = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4} .
$$

:::dimostrazione
Se escribe la suma como una diferencia, $\alpha + \beta = \alpha - (-\beta)$, y se aplica la fórmula del coseno de la diferencia con $-\beta$ en lugar de $\beta$.
$$
\cos(\alpha + \beta) = \cos\alpha\cos(-\beta) + \sin\alpha\sin(-\beta) .
$$
Como $\cos(-\beta) = \cos\beta$ y $\sin(-\beta) = -\sin\beta$, el segundo miembro es igual a $\cos\alpha\cos\beta - \sin\alpha\sin\beta$.
:::
::::

:::esempio{titolo="Coseno de una suma de ángulos a partir de sus cuadrantes"}
Sean $\cos\alpha = \dfrac{3}{5}$ con $0 < \alpha < \dfrac{\pi}{2}$ y $\sin\beta = \dfrac{5}{13}$ con $\dfrac{\pi}{2} < \beta < \pi$. Para aplicar las fórmulas también se necesitan $\sin\alpha$ y $\cos\beta$, que se obtienen a partir de la identidad fundamental. El ángulo $\alpha$ está en el primer cuadrante, por lo que su seno es positivo. El ángulo $\beta$ está en el segundo cuadrante, por lo que su coseno es negativo.
$$
\sin\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5} ,
\qquad
\cos\beta = -\sqrt{1 - \frac{25}{169}} = -\frac{12}{13} .
$$
Entonces
$$
\cos(\alpha + \beta) = \frac{3}{5} \cdot \left( -\frac{12}{13} \right) - \frac{4}{5} \cdot \frac{5}{13} = -\frac{56}{65} ,
\qquad
\cos(\alpha - \beta) = -\frac{36}{65} + \frac{20}{65} = -\frac{16}{65} .
$$
:::

:::attenzione
En general, el coseno de una diferencia es distinto de la diferencia de los cosenos. Para $\alpha = \beta = \dfrac{\pi}{3}$ se tiene $\cos(\alpha - \beta) = \cos 0 = 1$, mientras que $\cos\alpha - \cos\beta = 0$.
:::

## Seno y tangente de la suma y de la diferencia

::::teorema{#seno-somma-differenza titolo="Seno de la suma y de la diferencia"}
Para todo par de números reales $\alpha$ y $\beta$ se cumple
$$
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta ,
\qquad
\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta .
$$
En las fórmulas del seno aparecen productos mixtos, un seno por un coseno, y el signo que los separa es el mismo que el de la operación entre los ángulos. Por ejemplo,
$$
\sin\frac{\pi}{12} = \sin\left( \frac{\pi}{3} - \frac{\pi}{4} \right) = \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} - \frac{1}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{6} - \sqrt{2}}{4} .
$$
El resultado coincide con $\cos\dfrac{5\pi}{12}$, como cabía esperar, porque $\dfrac{\pi}{12}$ y $\dfrac{5\pi}{12}$ son ángulos complementarios.

:::dimostrazione
La idea es transformar el seno en un coseno mediante los ángulos complementarios. Como $\sin t = \cos\left( \dfrac{\pi}{2} - t \right)$ para todo $t$,
$$
\begin{aligned}
\sin(\alpha + \beta) &= \cos\left( \left( \frac{\pi}{2} - \alpha \right) - \beta \right) \\[6pt]
&= \cos\left( \frac{\pi}{2} - \alpha \right)\cos\beta + \sin\left( \frac{\pi}{2} - \alpha \right)\sin\beta \\[6pt]
&= \sin\alpha\cos\beta + \cos\alpha\sin\beta ,
\end{aligned}
$$
donde en el segundo paso se aplica la fórmula del coseno de la diferencia. La fórmula de $\sin(\alpha - \beta)$ se obtiene poniendo $-\beta$ en lugar de $\beta$, ya que $\cos(-\beta) = \cos\beta$ y $\sin(-\beta) = -\sin\beta$.
:::
::::

:::esempio{titolo="Seno de la suma y cuadrante del ángulo resultante"}
Con los ángulos del ejemplo sobre el coseno de la suma, es decir, $\sin\alpha = \dfrac{4}{5}$, $\cos\alpha = \dfrac{3}{5}$, $\sin\beta = \dfrac{5}{13}$ y $\cos\beta = -\dfrac{12}{13}$, se obtiene
$$
\sin(\alpha + \beta) = \frac{4}{5} \cdot \left( -\frac{12}{13} \right) + \frac{3}{5} \cdot \frac{5}{13} = -\frac{48}{65} + \frac{15}{65} = -\frac{33}{65} .
$$
El seno y el coseno de $\alpha + \beta$ son negativos, por lo que el ángulo $\alpha + \beta$ está en el tercer cuadrante. Esto concuerda con los datos, ya que de $0 < \alpha < \dfrac{\pi}{2}$ y $\dfrac{\pi}{2} < \beta < \pi$ se deduce $\dfrac{\pi}{2} < \alpha + \beta < \dfrac{3\pi}{2}$.
:::

::::teorema{#tangente-somma-differenza titolo="Tangente de la suma y de la diferencia"}
Sean $\alpha$, $\beta$ y $\alpha + \beta$ distintos de $\dfrac{\pi}{2} + k\pi$. Entonces
$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} .
$$
Si, en cambio, $\alpha$, $\beta$ y $\alpha - \beta$ son distintos de $\dfrac{\pi}{2} + k\pi$, entonces
$$
\tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta} .
$$
Las condiciones garantizan que estén definidas las tres tangentes que aparecen en la fórmula. Por ejemplo,
$$
\tan\frac{\pi}{12} = \tan\left( \frac{\pi}{3} - \frac{\pi}{4} \right) = \frac{\sqrt{3} - 1}{1 + \sqrt{3}} = \frac{\left( \sqrt{3} - 1 \right)^2}{3 - 1} = \frac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3} ,
$$
donde se ha racionalizado multiplicando el numerador y el denominador por $\sqrt{3} - 1$.

:::dimostrazione
Se escribe la tangente como cociente entre el seno y el coseno y se utilizan las fórmulas de la suma.
$$
\tan(\alpha + \beta) = \frac{\sin\alpha\cos\beta + \cos\alpha\sin\beta}{\cos\alpha\cos\beta - \sin\alpha\sin\beta} .
$$
Por hipótesis, $\cos\alpha \neq 0$ y $\cos\beta \neq 0$, de modo que se pueden dividir el numerador y el denominador entre $\cos\alpha\cos\beta$. El numerador se convierte en $\dfrac{\sin\alpha}{\cos\alpha} + \dfrac{\sin\beta}{\cos\beta} = \tan\alpha + \tan\beta$ y el denominador en $1 - \dfrac{\sin\alpha}{\cos\alpha} \cdot \dfrac{\sin\beta}{\cos\beta} = 1 - \tan\alpha\tan\beta$. La fórmula de la diferencia se obtiene poniendo $-\beta$ en lugar de $\beta$, ya que $\tan(-\beta) = -\tan\beta$.
:::
::::

:::esempio{titolo="Ángulo entre dos rectas"}
Una recta de pendiente $m$ forma con el eje $x$ un ángulo $\theta$ tal que $\tan\theta = m$. Las rectas $y = 3x$ y $y = \dfrac{x}{2}$ forman con el eje $x$ dos ángulos $\theta_1$ y $\theta_2$ con $\tan\theta_1 = 3$ y $\tan\theta_2 = \dfrac{1}{2}$. El ángulo entre estas dos rectas es la diferencia $\theta_1 - \theta_2$ y, por la fórmula de la tangente de la diferencia,
$$
\tan(\theta_1 - \theta_2) = \frac{3 - \dfrac{1}{2}}{1 + 3 \cdot \dfrac{1}{2}} = \frac{\dfrac{5}{2}}{\dfrac{5}{2}} = 1 .
$$
Como $\theta_1 - \theta_2$ está comprendido entre $0$ y $\dfrac{\pi}{2}$, el ángulo entre las dos rectas es $\dfrac{\pi}{4}$.

::grafico{f="3*x;x/2" xmin=-1 xmax=3 ymin=-1 ymax=4 uguale=1 titolo="Las rectas $y = 3x$ y $y = \dfrac{x}{2}$ forman un ángulo de $\dfrac{\pi}{4}$ porque la tangente de la diferencia de sus inclinaciones vale $1$"}

:::

:::osservazione
Si $\tan\alpha\tan\beta = 1$, el denominador de la fórmula de la tangente de la suma es cero. En este caso, $\alpha + \beta = \dfrac{\pi}{2} + k\pi$ y la tangente de $\alpha + \beta$ no está definida. Por ejemplo, con $\tan\alpha = 2$ y $\tan\beta = \dfrac{1}{2}$ y ambos ángulos agudos, se tiene $\cos(\alpha + \beta) = \cos\alpha\cos\beta\,(1 - \tan\alpha\tan\beta) = 0$, por lo que $\alpha + \beta = \dfrac{\pi}{2}$.
:::

## Fórmulas del ángulo doble

::::teorema{#duplicazione titolo="Fórmulas del ángulo doble"}
Para todo número real $\alpha$ se cumple
$$
\sin 2\alpha = 2\sin\alpha\cos\alpha ,
\qquad
\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1 .
$$
Si además $\alpha \neq \dfrac{\pi}{2} + k\pi$ y $\alpha \neq \dfrac{\pi}{4} + k\dfrac{\pi}{2}$, se cumple
$$
\tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha} .
$$
Las tres expresiones del coseno permiten elegir la que solo contiene el dato disponible. Si se conoce $\sin\alpha$, se utiliza $1 - 2\sin^2\alpha$, y si se conoce $\cos\alpha$, se utiliza $2\cos^2\alpha - 1$. Por ejemplo, con $\cos\alpha = \dfrac{1}{3}$ se obtiene $\cos 2\alpha = 2 \cdot \dfrac{1}{9} - 1 = -\dfrac{7}{9}$ sin calcular $\sin\alpha$.

:::dimostrazione
Se toma $\beta = \alpha$ en las fórmulas de la suma.
$$
\sin 2\alpha = \sin\alpha\cos\alpha + \cos\alpha\sin\alpha = 2\sin\alpha\cos\alpha ,
\qquad
\cos 2\alpha = \cos\alpha\cos\alpha - \sin\alpha\sin\alpha = \cos^2\alpha - \sin^2\alpha .
$$
Al sustituir $\cos^2\alpha = 1 - \sin^2\alpha$ se obtiene $\cos 2\alpha = 1 - 2\sin^2\alpha$. Si se sustituye $\sin^2\alpha = 1 - \cos^2\alpha$, se obtiene $\cos 2\alpha = 2\cos^2\alpha - 1$. La fórmula de la tangente se deduce de la tangente de la suma con $\beta = \alpha$. Las condiciones garantizan que estén definidas $\tan\alpha$ y $\tan 2\alpha$, es decir, $\alpha \neq \dfrac{\pi}{2} + k\pi$ y $2\alpha \neq \dfrac{\pi}{2} + k\pi$.
:::
::::

:::esempio{titolo="Razones trigonométricas del doble de un ángulo del segundo cuadrante"}
Sea $\sin\alpha = \dfrac{3}{5}$ con $\dfrac{\pi}{2} < \alpha < \pi$. En el segundo cuadrante el coseno es negativo, por lo que $\cos\alpha = -\sqrt{1 - \dfrac{9}{25}} = -\dfrac{4}{5}$. Por las fórmulas del ángulo doble,
$$
\sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \left( -\frac{4}{5} \right) = -\frac{24}{25} ,
\qquad
\cos 2\alpha = 1 - 2 \cdot \frac{9}{25} = \frac{7}{25} ,
\qquad
\tan 2\alpha = \frac{\sin 2\alpha}{\cos 2\alpha} = -\frac{24}{7} .
$$
De la condición $\dfrac{\pi}{2} < \alpha < \pi$ se deduce $\pi < 2\alpha < 2\pi$. El seno negativo y el coseno positivo indican que $2\alpha$ está en el cuarto cuadrante.
:::

:::attenzione
En general, el seno del ángulo doble es distinto del doble del seno. Para $x = \dfrac{\pi}{2}$ se tiene $\sin 2x = \sin\pi = 0$, mientras que $2\sin x = 2$. Las gráficas de las dos funciones son distintas. En efecto, $\sin 2x$ tiene periodo $\pi$ y toma valores entre $-1$ y $1$, mientras que $2\sin x$ tiene periodo $2\pi$ y toma valores entre $-2$ y $2$.

::grafico{f="sin(2*x);2*sin(x)" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 titolo="Gráficas de $\sin 2x$ y de $2\sin x$. La primera función tiene periodo $\pi$ y amplitud $1$, y la segunda, periodo $2\pi$ y amplitud $2$"}

:::

::::teorema{#formule-abbassamento titolo="Fórmulas de reducción de grado"}
Para todo número real $\alpha$ se cumple
$$
\sin^2\alpha = \frac{1 - \cos 2\alpha}{2} ,
\qquad
\cos^2\alpha = \frac{1 + \cos 2\alpha}{2} .
$$
Estas fórmulas transforman el cuadrado de un seno o de un coseno en una expresión de primer grado en el coseno del ángulo doble. Por ejemplo,
$$
\sin^2\frac{\pi}{8} = \frac{1 - \cos\dfrac{\pi}{4}}{2} = \frac{1 - \dfrac{\sqrt{2}}{2}}{2} = \frac{2 - \sqrt{2}}{4} .
$$
La primera fórmula también muestra que la gráfica de $\sin^2 x$ es una curva cosenoidal de periodo $\pi$ que oscila entre $0$ y $1$ en torno al valor $\dfrac{1}{2}$.

::grafico{f="sin(x)^2;1/2" xmin=-1 xmax=7 ymin=-0.5 ymax=1.5 legenda="y = \sin^2 x;y = \dfrac{1}{2}" titolo="La gráfica de $\sin^2 x = \dfrac{1 - \cos 2x}{2}$ tiene periodo $\pi$ y oscila entre $0$ y $1$ en torno a la recta $y = \dfrac{1}{2}$"}

:::dimostrazione
De la expresión $\cos 2\alpha = 1 - 2\sin^2\alpha$ se despeja $2\sin^2\alpha = 1 - \cos 2\alpha$ y, al dividir entre $2$, se obtiene la primera fórmula. De la expresión $\cos 2\alpha = 2\cos^2\alpha - 1$ se obtiene del mismo modo la segunda.
:::
::::

:::esempio{titolo="Seno del ángulo triple"}
Combinando las fórmulas de la suma y del ángulo doble se obtienen las razones trigonométricas del ángulo triple. Se escribe $3\alpha = 2\alpha + \alpha$.
$$
\begin{aligned}
\sin 3\alpha &= \sin 2\alpha\cos\alpha + \cos 2\alpha\sin\alpha \\[6pt]
&= 2\sin\alpha\cos^2\alpha + \left( 1 - 2\sin^2\alpha \right)\sin\alpha \\[6pt]
&= 2\sin\alpha\left( 1 - \sin^2\alpha \right) + \sin\alpha - 2\sin^3\alpha \\[6pt]
&= 3\sin\alpha - 4\sin^3\alpha .
\end{aligned}
$$
Para $\alpha = \dfrac{\pi}{6}$, la fórmula da $3 \cdot \dfrac{1}{2} - 4 \cdot \dfrac{1}{8} = 1$, que es el valor de $\sin\dfrac{\pi}{2}$. Con el mismo procedimiento se obtiene $\cos 3\alpha = 4\cos^3\alpha - 3\cos\alpha$.
:::

## Fórmulas del ángulo mitad

::::teorema{#bisezione titolo="Fórmulas del ángulo mitad"}
Para todo número real $\alpha$ se cumple
$$
\sin\frac{\alpha}{2} = \pm\sqrt{\frac{1 - \cos\alpha}{2}} ,
\qquad
\cos\frac{\alpha}{2} = \pm\sqrt{\frac{1 + \cos\alpha}{2}} ,
$$
donde cada signo es el que tiene la función en el cuadrante en el que se encuentra el ángulo $\dfrac{\alpha}{2}$. Estas fórmulas permiten calcular las razones trigonométricas del ángulo mitad conociendo el coseno del ángulo original y el cuadrante del ángulo mitad. Por ejemplo, con $\alpha = \dfrac{\pi}{4}$, el ángulo mitad $\dfrac{\pi}{8}$ está en el primer cuadrante y
$$
\cos\frac{\pi}{8} = \sqrt{\frac{1 + \dfrac{\sqrt{2}}{2}}{2}} = \sqrt{\frac{2 + \sqrt{2}}{4}} = \frac{\sqrt{2 + \sqrt{2}}}{2} .
$$

:::dimostrazione
Se aplican las fórmulas de reducción de grado al ángulo $\dfrac{\alpha}{2}$, cuyo doble es $\alpha$.
$$
\sin^2\frac{\alpha}{2} = \frac{1 - \cos\alpha}{2} ,
\qquad
\cos^2\frac{\alpha}{2} = \frac{1 + \cos\alpha}{2} .
$$
Los segundos miembros son mayores o iguales que $0$ porque $-1 \leq \cos\alpha \leq 1$. Al extraer la raíz cuadrada se obtienen los valores absolutos, $\left| \sin\dfrac{\alpha}{2} \right| = \sqrt{\dfrac{1 - \cos\alpha}{2}}$ y $\left| \cos\dfrac{\alpha}{2} \right| = \sqrt{\dfrac{1 + \cos\alpha}{2}}$. Por tanto, el signo de $\sin\dfrac{\alpha}{2}$ y el de $\cos\dfrac{\alpha}{2}$ dependen del cuadrante del ángulo $\dfrac{\alpha}{2}$.
:::
::::

:::osservazione{#segno-bisezione titolo="Elección del signo en las fórmulas del ángulo mitad"}
El signo se determina a partir del cuadrante del ángulo mitad, que en general es distinto del cuadrante del ángulo original. Para $\alpha = \dfrac{4\pi}{3}$, en el tercer cuadrante, se tiene $\cos\alpha = -\dfrac{1}{2}$ y el ángulo mitad es $\dfrac{2\pi}{3}$, en el segundo cuadrante. En el segundo cuadrante el seno es positivo y el coseno es negativo, por lo que
$$
\sin\frac{2\pi}{3} = +\sqrt{\frac{1 + \dfrac{1}{2}}{2}} = \frac{\sqrt{3}}{2} ,
\qquad
\cos\frac{2\pi}{3} = -\sqrt{\frac{1 - \dfrac{1}{2}}{2}} = -\frac{1}{2} ,
$$
en consonancia con los valores conocidos.

::grafico{curve="cos(t),sin(t),0,6.29;0.25*cos(t),0.25*sin(t),0,4.19;0.45*cos(t),0.45*sin(t),0,2.09" vettori="0,0,-0.5,-0.866,α;0,0,-0.5,0.866,α/2" segmenti="-0.5,-0.866,-0.5,0.866" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="El ángulo $\alpha = \dfrac{4\pi}{3}$ está en el tercer cuadrante y su mitad $\dfrac{2\pi}{3}$ está en el segundo, por lo que en las dos fórmulas se emplea el signo $+$ para el seno y el signo $-$ para el coseno"}

Cuando solo se conoce un intervalo para $\alpha$, se dividen sus extremos entre $2$. De $\dfrac{3\pi}{2} < \alpha < 2\pi$ se deduce $\dfrac{3\pi}{4} < \dfrac{\alpha}{2} < \pi$, por lo que el ángulo mitad está en el segundo cuadrante.
:::

:::esempio{titolo="Mitad de un ángulo del cuarto cuadrante"}
Sea $\cos\alpha = \dfrac{1}{9}$ con $\dfrac{3\pi}{2} < \alpha < 2\pi$. El ángulo mitad cumple $\dfrac{3\pi}{4} < \dfrac{\alpha}{2} < \pi$, por lo que está en el segundo cuadrante, donde el seno es positivo y el coseno es negativo. Por las fórmulas del ángulo mitad,
$$
\sin\frac{\alpha}{2} = \sqrt{\frac{1 - \dfrac{1}{9}}{2}} = \sqrt{\frac{4}{9}} = \frac{2}{3} ,
\qquad
\cos\frac{\alpha}{2} = -\sqrt{\frac{1 + \dfrac{1}{9}}{2}} = -\sqrt{\frac{5}{9}} = -\frac{\sqrt{5}}{3} .
$$
:::

::::teorema{#tangente-bisezione titolo="Tangente del ángulo mitad"}
Para $\alpha \neq \pi + 2k\pi$ se cumple
$$
\tan\frac{\alpha}{2} = \frac{\sin\alpha}{1 + \cos\alpha} ,
$$
y para $\alpha \neq k\pi$ también se cumple
$$
\tan\frac{\alpha}{2} = \frac{1 - \cos\alpha}{\sin\alpha} .
$$
Estas dos fórmulas no contienen raíces, por lo que dan el signo correcto sin necesidad de examinar el cuadrante. Sin embargo, requieren conocer tanto $\sin\alpha$ como $\cos\alpha$. Por ejemplo,
$$
\tan\frac{\pi}{8} = \frac{1 - \cos\dfrac{\pi}{4}}{\sin\dfrac{\pi}{4}} = \frac{1 - \dfrac{\sqrt{2}}{2}}{\dfrac{\sqrt{2}}{2}} = \frac{2 - \sqrt{2}}{\sqrt{2}} = \sqrt{2} - 1 .
$$

:::dimostrazione
La idea es multiplicar el numerador y el denominador de $\dfrac{\sin\frac{\alpha}{2}}{\cos\frac{\alpha}{2}}$ por un factor que permita aplicar las fórmulas del ángulo doble. Para $\alpha \neq \pi + 2k\pi$ se tiene $\cos\dfrac{\alpha}{2} \neq 0$ y, al multiplicar por $2\cos\dfrac{\alpha}{2}$, se obtiene
$$
\tan\frac{\alpha}{2} = \frac{2\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}}{2\cos^2\dfrac{\alpha}{2}} = \frac{\sin\alpha}{1 + \cos\alpha} ,
$$
porque el numerador es $\sin\alpha$ por la fórmula del seno del ángulo doble y el denominador es $1 + \cos\alpha$ por la segunda fórmula de reducción de grado. Para $\alpha \neq k\pi$ se tiene también $\sin\dfrac{\alpha}{2} \neq 0$. Si se multiplica por $2\sin\dfrac{\alpha}{2}$, el numerador se convierte en $2\sin^2\dfrac{\alpha}{2} = 1 - \cos\alpha$ y el denominador en $\sin\alpha$.
:::
::::

## Fórmulas paramétricas

::::teorema{#parametriche titolo="Fórmulas paramétricas"}
Sea $x \neq \pi + 2k\pi$ y sea $t = \tan\dfrac{x}{2}$. Entonces
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
Si además $x \neq \dfrac{\pi}{2} + k\pi$, se cumple $\tan x = \dfrac{2t}{1 - t^2}$. Las fórmulas expresan el seno y el coseno mediante una sola incógnita $t$, sin raíces. Por eso, toda expresión racional en $\sin x$ y $\cos x$ se convierte en una expresión racional en $t$. Por ejemplo, con $t = 2$ se obtiene
$$
\sin x = \frac{4}{5} ,
\qquad
\cos x = \frac{1 - 4}{5} = -\frac{3}{5} .
$$

:::dimostrazione
Por la fórmula del seno del ángulo doble y la identidad fundamental se puede escribir
$$
\sin x = \frac{2\sin\dfrac{x}{2}\cos\dfrac{x}{2}}{1} = \frac{2\sin\dfrac{x}{2}\cos\dfrac{x}{2}}{\sin^2\dfrac{x}{2} + \cos^2\dfrac{x}{2}} .
$$
Por hipótesis, $x \neq \pi + 2k\pi$, de modo que $\dfrac{x}{2} \neq \dfrac{\pi}{2} + k\pi$ y $\cos\dfrac{x}{2} \neq 0$. Al dividir el numerador y el denominador entre $\cos^2\dfrac{x}{2}$ se obtiene $\sin x = \dfrac{2t}{t^2 + 1}$. Del mismo modo, $\cos x = \dfrac{\cos^2\dfrac{x}{2} - \sin^2\dfrac{x}{2}}{\cos^2\dfrac{x}{2} + \sin^2\dfrac{x}{2}}$, y la misma división da $\cos x = \dfrac{1 - t^2}{1 + t^2}$. El cociente de las dos fórmulas da la fórmula de $\tan x$.
:::
::::

:::osservazione{#significato-parametriche titolo="Significado geométrico del parámetro"}
Sea $P(\cos x, \sin x)$ un punto de la circunferencia trigonométrica distinto de $A(-1, 0)$. La recta $AP$ tiene pendiente
$$
\frac{\sin x - 0}{\cos x - (-1)} = \frac{\sin x}{1 + \cos x} = \tan\frac{x}{2} = t ,
$$
por la fórmula de la tangente del ángulo mitad. Por tanto, $t$ es la ordenada del punto $T$ en el que la recta $AP$ corta el eje $y$ y el ángulo orientado $O\widehat{A}P$ mide $\dfrac{x}{2}$, la mitad del ángulo central, si este se elige entre menos y más media vuelta. Al variar $t$ en $\mathbb{R}$, el punto $P$ recorre toda la circunferencia salvo el punto $A$, que corresponde a los ángulos $x = \pi + 2k\pi$ excluidos de las fórmulas.

::grafico{curve="cos(t),sin(t),0,6.29" linee="-1,0 1,1" vettori="0,0,0.6,0.8,P" punti="-1,0,pieno,A;0,0.5,pieno,T" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Para $t = \dfrac{1}{2}$, la recta que pasa por $A(-1, 0)$ y tiene pendiente $t$ corta la circunferencia en $P\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$ y el eje $y$ en $T\left( 0, \dfrac{1}{2} \right)$"}

:::

:::esempio{titolo="Transformación en una expresión racional"}
Se escribe $E = 2\sin x + \cos x - 1$ en función de $t = \tan\dfrac{x}{2}$, para $x \neq \pi + 2k\pi$.
$$
E = \frac{4t}{1 + t^2} + \frac{1 - t^2}{1 + t^2} - \frac{1 + t^2}{1 + t^2} = \frac{4t - 2t^2}{1 + t^2} = \frac{2t\,(2 - t)}{1 + t^2} .
$$
El denominador $1 + t^2$ es siempre positivo, por lo que $E = 0$ para $t = 0$ o $t = 2$. Por periodicidad, basta estudiar aparte el valor excluido $x = \pi$ y se obtiene $E = 2 \cdot 0 + (-1) - 1 = -2$, distinto de $0$.
:::

:::attenzione
Es necesario comprobar los valores $x = \pi + 2k\pi$ porque para ellos el cambio de variable no está definido. En la ecuación $\sin x + \cos x + 1 = 0$, el cambio de variable da
$$
\frac{2t + 1 - t^2 + 1 + t^2}{1 + t^2} = \frac{2t + 2}{1 + t^2} = 0 ,
$$
es decir, $t = -1$ y $x = -\dfrac{\pi}{2} + 2k\pi$. También $x = \pi$ satisface la ecuación, ya que $\sin\pi + \cos\pi + 1 = 0 - 1 + 1 = 0$. Por periodicidad, también son soluciones los ángulos que difieren de él en un número entero de vueltas. Con el cambio de variable por sí solo se perdería esta familia de soluciones. Véase el tema sobre ecuaciones trigonométricas.
:::

## Fórmulas de Werner y de transformación de sumas en productos

::::teorema{#werner titolo="Fórmulas de Werner"}
Para todo par de números reales $\alpha$ y $\beta$ se cumple
$$
\begin{aligned}
\sin\alpha\cos\beta &= \frac{1}{2}\big( \sin(\alpha + \beta) + \sin(\alpha - \beta) \big) , \\[6pt]
\cos\alpha\cos\beta &= \frac{1}{2}\big( \cos(\alpha + \beta) + \cos(\alpha - \beta) \big) , \\[6pt]
\sin\alpha\sin\beta &= \frac{1}{2}\big( \cos(\alpha - \beta) - \cos(\alpha + \beta) \big) .
\end{aligned}
$$
Las fórmulas de Werner transforman un producto de funciones trigonométricas en una suma. Por ejemplo,
$$
\cos\frac{5\pi}{12}\cos\frac{\pi}{12} = \frac{1}{2}\left( \cos\frac{\pi}{2} + \cos\frac{\pi}{3} \right) = \frac{1}{2}\left( 0 + \frac{1}{2} \right) = \frac{1}{4} .
$$

:::dimostrazione
Se suman miembro a miembro las fórmulas del seno de la suma y del seno de la diferencia.
$$
\sin(\alpha + \beta) + \sin(\alpha - \beta) = 2\sin\alpha\cos\beta ,
$$
porque los términos $\cos\alpha\sin\beta$ tienen signos opuestos y se anulan. Al dividir entre $2$ se obtiene la primera fórmula. Al sumar las fórmulas del coseno de la suma y del coseno de la diferencia se anulan los términos $\sin\alpha\sin\beta$ y se obtiene $\cos(\alpha + \beta) + \cos(\alpha - \beta) = 2\cos\alpha\cos\beta$. Si se resta la fórmula del coseno de la suma de la del coseno de la diferencia, se anulan los términos $\cos\alpha\cos\beta$ y se obtiene $\cos(\alpha - \beta) - \cos(\alpha + \beta) = 2\sin\alpha\sin\beta$.
:::
::::

::::teorema{#prostaferesi titolo="Fórmulas de transformación de sumas en productos"}
Para todo par de números reales $p$ y $q$ se cumple
$$
\begin{aligned}
\sin p + \sin q &= 2\sin\frac{p + q}{2}\cos\frac{p - q}{2} , \\[6pt]
\sin p - \sin q &= 2\cos\frac{p + q}{2}\sin\frac{p - q}{2} , \\[6pt]
\cos p + \cos q &= 2\cos\frac{p + q}{2}\cos\frac{p - q}{2} , \\[6pt]
\cos p - \cos q &= -2\sin\frac{p + q}{2}\sin\frac{p - q}{2} .
\end{aligned}
$$
Las fórmulas de transformación de sumas en productos convierten una suma o una diferencia en un producto. En cada fórmula aparecen la semisuma $\dfrac{p + q}{2}$ y la semidiferencia $\dfrac{p - q}{2}$ de los ángulos. Por ejemplo,
$$
\sin\frac{5\pi}{12} + \sin\frac{\pi}{12} = 2\sin\frac{\pi}{4}\cos\frac{\pi}{6} = 2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{6}}{2} .
$$
Un producto es cero si alguno de sus factores es cero, por lo que la forma de producto sirve para resolver ecuaciones, como se ve en el tema sobre ecuaciones trigonométricas.

:::dimostrazione
Se toman $\alpha = \dfrac{p + q}{2}$ y $\beta = \dfrac{p - q}{2}$, de modo que $\alpha + \beta = p$ y $\alpha - \beta = q$. La primera fórmula de Werner, multiplicada por $2$, se convierte en
$$
2\sin\frac{p + q}{2}\cos\frac{p - q}{2} = \sin p + \sin q ,
$$
que es la primera fórmula de transformación de sumas en productos. Con el mismo cambio de variables, la segunda fórmula de Werner da la tercera de transformación de sumas en productos y la tercera fórmula de Werner da $2\sin\dfrac{p + q}{2}\sin\dfrac{p - q}{2} = \cos q - \cos p$, es decir, la cuarta. La segunda fórmula se obtiene a partir de la primera escribiendo $-q$ en lugar de $q$, ya que $\sin(-q) = -\sin q$.
:::
::::

:::esempio{titolo="Una suma de dos sinusoides expresada como producto"}
Para la expresión $\sin 3x + \sin x$, la semisuma de los ángulos es $2x$ y la semidiferencia es $x$, por lo que
$$
\sin 3x + \sin x = 2\sin 2x\cos x .
$$
El factor $2\cos x$ varía entre $-2$ y $2$ y la gráfica de la suma queda comprendida entre las curvas $y = 2\cos x$ y $y = -2\cos x$, a las que toca en los puntos en los que $\sin 2x = \pm 1$. La expresión se anula cuando $\sin 2x = 0$ o $\cos x = 0$, es decir, para $x = k\dfrac{\pi}{2}$.

::grafico{f="sin(3*x)+sin(x);2*cos(x);-2*cos(x)" xmin=-4 xmax=4 ymin=-2.5 ymax=2.5 legenda="y = \sin 3x + \sin x;y = 2\cos x;y = -2\cos x" titolo="La gráfica de $\sin 3x + \sin x = 2\sin 2x\cos x$ queda comprendida entre las curvas $y = 2\cos x$ y $y = -2\cos x$ y se anula en los múltiplos de $\dfrac{\pi}{2}$"}

:::

:::attenzione
En la cuarta fórmula de transformación de sumas en productos es necesario el signo menos. Para $p = 0$ y $q = \pi$ se tiene $\cos 0 - \cos\pi = 1 - (-1) = 2$ y la fórmula da $-2\sin\dfrac{\pi}{2}\sin\left( -\dfrac{\pi}{2} \right) = -2 \cdot 1 \cdot (-1) = 2$. Sin el signo menos se obtendría $-2$.
:::

## Ángulo auxiliar

:::definizione{#angolo-aggiunto titolo="Ángulo auxiliar"}
Sean $a$ y $b$ dos números reales que no sean ambos nulos y sea $r = \sqrt{a^2 + b^2}$. Se llama **ángulo auxiliar** de la expresión $a\sin x + b\cos x$ a un ángulo $\varphi$ tal que
$$
\begin{cases}
\cos\varphi = \dfrac{a}{r} \\[8pt]
\sin\varphi = \dfrac{b}{r}
\end{cases}
$$
Las dos condiciones son compatibles porque $\left( \dfrac{a}{r} \right)^2 + \left( \dfrac{b}{r} \right)^2 = \dfrac{a^2 + b^2}{r^2} = 1$. En otras palabras, $r$ es la distancia del punto $(a, b)$ al origen y $\varphi$ es el ángulo que forma el segmento que va del origen a $(a, b)$ con el sentido positivo del eje $x$. Para $a = \sqrt{3}$ y $b = 1$ se tiene $r = 2$, $\cos\varphi = \dfrac{\sqrt{3}}{2}$ y $\sin\varphi = \dfrac{1}{2}$, de modo que se puede tomar $\varphi = \dfrac{\pi}{6}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;0.6*cos(t),0.6*sin(t),0,0.524" vettori="0,0,1.732,1,(a, b)" segmenti="1.732,0,1.732,1" etichette="0.8,0.18,φ" xmin=-2.5 xmax=2.5 ymin=-2.3 ymax=2.3 uguale=1 legenda=0 titolo="El punto $(a, b) = \left( \sqrt{3}, 1 \right)$ dista $r = 2$ del origen. El ángulo auxiliar $\varphi = \dfrac{\pi}{6}$ es el ángulo que forma el segmento que lo une al origen con el semieje horizontal positivo"}

Si $a > 0$, el ángulo $\varphi = \arctan\dfrac{b}{a}$ satisface las dos condiciones. Si $a < 0$, las satisface $\varphi = \arctan\dfrac{b}{a} + \pi$.
:::

::::teorema{#formula-angolo-aggiunto titolo="Fórmula del ángulo auxiliar"}
Sean $a$ y $b$ dos números que no sean ambos nulos, $r = \sqrt{a^2 + b^2}$ y $\varphi$ el ángulo auxiliar. Para todo $x$ real se cumple
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
Por tanto, la expresión $a\sin x + b\cos x$ es una sinusoide de amplitud $r$ y periodo $2\pi$. Toma todos los valores del intervalo $[-r, r]$, con máximo $r$ para $x + \varphi = \dfrac{\pi}{2} + 2k\pi$ y mínimo $-r$ para $x + \varphi = \dfrac{3\pi}{2} + 2k\pi$. Por ejemplo, $3\sin x + 4\cos x = 5\sin(x + \varphi)$ con $\varphi = \arctan\dfrac{4}{3}$, de modo que la expresión toma todos los valores comprendidos entre $-5$ y $5$ y solo esos.

:::dimostrazione
Se desarrolla el segundo miembro con la fórmula del seno de la suma y se utilizan las dos condiciones que definen $\varphi$.
$$
r\sin(x + \varphi) = r\sin x\cos\varphi + r\cos x\sin\varphi = r \cdot \frac{a}{r}\sin x + r \cdot \frac{b}{r}\cos x = a\sin x + b\cos x .
$$
:::
::::

:::esempio{titolo="Máximo y mínimo de una combinación de seno y coseno"}
Para $f(x) = \sqrt{3}\sin x + \cos x$ se tiene $r = 2$ y $\varphi = \dfrac{\pi}{6}$, por lo que
$$
f(x) = 2\sin\left( x + \frac{\pi}{6} \right) .
$$
El máximo $2$ se alcanza para $x + \dfrac{\pi}{6} = \dfrac{\pi}{2} + 2k\pi$, es decir, para $x = \dfrac{\pi}{3} + 2k\pi$. El mínimo $-2$ se alcanza para $x + \dfrac{\pi}{6} = \dfrac{3\pi}{2} + 2k\pi$, es decir, para $x = \dfrac{4\pi}{3} + 2k\pi$. La gráfica de $f$ se obtiene desplazando la de $2\sin x$ hacia la izquierda una distancia $\dfrac{\pi}{6}$.

::grafico{f="sqrt(3)*sin(x)+cos(x);2*sin(x)" punti="1.047,2,pieno;4.189,-2,pieno" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 legenda="y = \sqrt{3}\sin x + \cos x;y = 2\sin x" titolo="La gráfica de $\sqrt{3}\sin x + \cos x = 2\sin\left( x + \dfrac{\pi}{6} \right)$ es la de $2\sin x$ desplazada $\dfrac{\pi}{6}$ hacia la izquierda. El máximo $2$ se alcanza en $x = \dfrac{\pi}{3}$ y el mínimo $-2$ en $x = \dfrac{4\pi}{3}$"}

:::

:::esempio{titolo="Ángulo auxiliar en otro cuadrante"}
Para $\sin x - \cos x$ se tiene $a = 1$ y $b = -1$, por lo que $r = \sqrt{2}$, $\cos\varphi = \dfrac{\sqrt{2}}{2}$ y $\sin\varphi = -\dfrac{\sqrt{2}}{2}$. El punto $(1, -1)$ está en el cuarto cuadrante y $\varphi = -\dfrac{\pi}{4}$, así que
$$
\sin x - \cos x = \sqrt{2}\sin\left( x - \frac{\pi}{4} \right) .
$$
Para $-\sin x + \sqrt{3}\cos x$ se tiene $a = -1$ y $b = \sqrt{3}$, por lo que $r = 2$, $\cos\varphi = -\dfrac{1}{2}$ y $\sin\varphi = \dfrac{\sqrt{3}}{2}$. El punto $\left( -1, \sqrt{3} \right)$ está en el segundo cuadrante y $\varphi = \dfrac{2\pi}{3}$. Por tanto, $-\sin x + \sqrt{3}\cos x = 2\sin\left( x + \dfrac{2\pi}{3} \right)$.
:::

:::osservazione{#angolo-aggiunto-fisica titolo="Superposición de dos movimientos armónicos"}
En física, la fórmula del ángulo auxiliar describe la suma de dos oscilaciones con la misma frecuencia angular $\omega$. Si un punto se mueve según la ley $s(t) = 3\sin(\omega t) + 4\cos(\omega t)$, entonces $s(t) = 5\sin(\omega t + \varphi)$ con $\varphi = \arctan\dfrac{4}{3}$. El movimiento sigue siendo armónico, con amplitud $5$, la misma frecuencia angular y fase inicial $\varphi$. Para la gráfica de $y = A\sin(\omega x + \varphi)$, véase el tema sobre ángulos y funciones trigonométricas.
:::

## Identidades y ángulos no notables

:::osservazione{#verifica-identita titolo="Comprobación de una identidad"}
Para comprobar una identidad se determinan primero los valores de la variable para los que ambos miembros están definidos. Después se transforma uno de los miembros, normalmente el más complicado, hasta obtener el otro, o se transforman ambos hasta llegar a la misma expresión. Por ejemplo, en la igualdad
$$
\frac{\sin 2x}{1 + \cos 2x} = \tan x
$$
el primer miembro está definido para $\cos 2x \neq -1$, es decir, para $x \neq \dfrac{\pi}{2} + k\pi$, y el segundo miembro está definido para los mismos valores. Por las fórmulas del ángulo doble,
$$
\frac{\sin 2x}{1 + \cos 2x} = \frac{2\sin x\cos x}{1 + 2\cos^2 x - 1} = \frac{2\sin x\cos x}{2\cos^2 x} = \frac{\sin x}{\cos x} = \tan x ,
$$
donde se puede simplificar el factor $\cos x$ porque $\cos x \neq 0$. Por tanto, la identidad se cumple para todo $x \neq \dfrac{\pi}{2} + k\pi$.
:::

:::esempio{titolo="Dos identidades con las fórmulas del ángulo doble"}
Para todo $x$ real se cumple $\cos^4 x - \sin^4 x = \cos 2x$. En efecto, el primer miembro es una diferencia de cuadrados y
$$
\cos^4 x - \sin^4 x = \left( \cos^2 x - \sin^2 x \right)\left( \cos^2 x + \sin^2 x \right) = \cos 2x \cdot 1 = \cos 2x .
$$
Para todo $x$ real también se cumple $\sin 4x = 4\sin x\cos x\cos 2x$. Se aplica dos veces la fórmula del seno del ángulo doble, primero al ángulo $2x$ y después al ángulo $x$.
$$
\sin 4x = 2\sin 2x\cos 2x = 2 \cdot 2\sin x\cos x \cdot \cos 2x = 4\sin x\cos x\cos 2x .
$$
:::

:::teorema{#valori-non-notevoli titolo="Razones trigonométricas de 15°, 75°, 22,5° y 67,5°"}
Los valores son los que se indican en la tabla.

| ángulo | $\sin$ | $\cos$ | $\tan$ |
| --- | --- | --- | --- |
| $15^\circ = \dfrac{\pi}{12}$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $2 - \sqrt{3}$ |
| $75^\circ = \dfrac{5\pi}{12}$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $2 + \sqrt{3}$ |
| $22{,}5^\circ = \dfrac{\pi}{8}$ | $\dfrac{\sqrt{2 - \sqrt{2}}}{2}$ | $\dfrac{\sqrt{2 + \sqrt{2}}}{2}$ | $\sqrt{2} - 1$ |
| $67{,}5^\circ = \dfrac{3\pi}{8}$ | $\dfrac{\sqrt{2 + \sqrt{2}}}{2}$ | $\dfrac{\sqrt{2 - \sqrt{2}}}{2}$ | $\sqrt{2} + 1$ |

Los valores de $15^\circ$ se deducen de las fórmulas de la diferencia con $15^\circ = 45^\circ - 30^\circ$ y los de $22{,}5^\circ$, de las fórmulas del ángulo mitad con $\alpha = 45^\circ$. Los ángulos $75^\circ$ y $67{,}5^\circ$ son complementarios de $15^\circ$ y de $22{,}5^\circ$, respectivamente, por lo que el seno y el coseno se intercambian y la tangente se convierte en su inversa multiplicativa. Por ejemplo, $\dfrac{1}{2 - \sqrt{3}} = \dfrac{2 + \sqrt{3}}{4 - 3} = 2 + \sqrt{3}$. Mediante los ángulos asociados se obtienen después otros ángulos, como $\cos 105^\circ = \cos(180^\circ - 75^\circ) = -\dfrac{\sqrt{6} - \sqrt{2}}{4}$.
:::

:::esempio{titolo="Construcción geométrica de la tangente de 15°"}
Se considera el triángulo $ABC$, rectángulo en $C$, con $B\widehat{A}C = 60^\circ$ y $A\widehat{B}C = 30^\circ$ y con $\overline{AC} = 1$. Entonces $\overline{AB} = 2$ y $\overline{BC} = \sqrt{3}$. Se prolonga el cateto $CB$ más allá de $B$ hasta el punto $D$ con $\overline{BD} = \overline{AB} = 2$. El triángulo $ABD$ es isósceles de base $AD$ y el ángulo exterior $A\widehat{B}C = 30^\circ$ es la suma de los dos ángulos de la base, que son iguales. Por tanto, $A\widehat{D}C = 15^\circ$ y, en el triángulo rectángulo $ACD$,
$$
\tan 15^\circ = \frac{\overline{AC}}{\overline{CD}} = \frac{1}{2 + \sqrt{3}} = \frac{2 - \sqrt{3}}{4 - 3} = 2 - \sqrt{3} ,
$$
en consonancia con el valor obtenido con la fórmula de la tangente de la diferencia.

::grafico{assi=0 uguale=1 linee="-3.732,0 0,0 0,1 -3.732,0;-1.732,0 0,1" punti="0,0,pieno;0,1,pieno;-1.732,0,pieno;-3.732,0,pieno" etichette="0.15,-0.2,C;0.15,1.15,A;-1.732,-0.25,B;-3.85,-0.25,D;-0.9,-0.25,√3;-2.7,-0.25,2;0.2,0.5,1;-3.1,0.12,15°;-1.35,0.12,30°" xmin=-4.2 xmax=0.6 ymin=-0.5 ymax=1.4 titolo="El triángulo $ABD$ es isósceles con $\overline{BA} = \overline{BD} = 2$. El ángulo en $D$ mide $15^\circ$ y $\tan 15^\circ = \dfrac{1}{2 + \sqrt{3}} = 2 - \sqrt{3}$"}

:::

:::esempio{titolo="Expresiones con ángulos no notables"}
Mediante las fórmulas, muchas expresiones con ángulos no notables se reducen a un ángulo notable sin necesidad de utilizar la tabla. Por las fórmulas del seno y del coseno del ángulo doble,
$$
\sin 15^\circ\cos 15^\circ = \frac{1}{2}\sin 30^\circ = \frac{1}{4} ,
\qquad
\cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2} .
$$
Por la segunda fórmula de transformación de sumas en productos, con semisuma $45^\circ$ y semidiferencia $30^\circ$,
$$
\sin 75^\circ - \sin 15^\circ = 2\cos 45^\circ\sin 30^\circ = 2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{2}}{2} .
$$
Por último, por la fórmula de reducción de grado, $\cos^2 22{,}5^\circ = \dfrac{1 + \cos 45^\circ}{2} = \dfrac{2 + \sqrt{2}}{4}$.
:::
