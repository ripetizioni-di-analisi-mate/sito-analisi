---
titolo: Geometría analítica y cónicas
sommario: Puntos y rectas en el plano cartesiano, después parábola, circunferencia, elipse e hipérbola, con el método para reconocer una cónica a partir de su ecuación y dibujarla.
---

## El plano cartesiano

:::definizione{#distanza-e-punto-medio titolo="Distancia entre dos puntos y punto medio"}
En el **plano cartesiano** dos rectas perpendiculares, el eje $x$ horizontal y el eje $y$ vertical, se cortan en el **origen** $O$. Cada punto $P$ está determinado por un par de números $(x, y)$: la **abscisa** $x$ se lee en el eje horizontal y la **ordenada** $y$ en el eje vertical. Los ejes dividen el plano en cuatro **cuadrantes**, numerados en sentido antihorario a partir de aquel en el que $x > 0$ e $y > 0$.

Dados $A(x_1, y_1)$ y $B(x_2, y_2)$, la distancia entre los dos puntos y el punto medio $M$ del segmento $AB$ son
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},
\qquad
M\left( \frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2} \right) .
$$
La fórmula de la distancia se deduce del **teorema de Pitágoras** aplicado al triángulo rectángulo de catetos $|x_2 - x_1|$ y $|y_2 - y_1|$; el punto medio tiene como coordenadas las medias de las coordenadas. Estas dos fórmulas se usan en todo el capítulo: la circunferencia, la elipse y la hipérbola se definen *precisamente* mediante distancias.
:::

:::esempio
$A(1, 2)$ y $B(4, 6)$: la distancia es $\overline{AB} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$ y el punto medio es $M\left(\dfrac{5}{2}, 4\right)$.

::grafico{f="4/3*x+2/3+0*sqrt(x-1)+0*sqrt(4-x)" uguale=1 xmin=-1.5 xmax=7 ymin=-1 ymax=7 punti="1,2,pieno,A;4,6,pieno,B;2.5,4,pieno,M" legenda=0 segmenti="1,2,4,2;4,2,4,6" etichette="2.4,1.5,3;4.2,3.9,4;1.4,4,5" titolo="Distancia entre $A(1, 2)$ y $B(4, 6)$: los catetos miden $3$ y $4$, la hipotenusa $AB$ mide $5$; $M$ es el punto medio"}
:::

:::attenzione
La distancia *no* es la suma de las diferencias de las coordenadas. Para $A(1, 2)$ y $B(4, 6)$ se tiene $|4 - 1| + |6 - 2| = 7$, mientras que $\overline{AB} = 5$. El número $7$ es la suma de los dos catetos del triángulo rectángulo de hipotenusa $AB$, y la hipotenusa es más corta que la suma de los catetos.
:::

:::esempio{titolo="Extremo de un segmento dado el punto medio"}
El segmento $AB$ tiene extremo $A(-1, 4)$ y punto medio $M(2, 1)$. De las fórmulas del punto medio $\dfrac{-1 + x_B}{2} = 2$ y $\dfrac{4 + y_B}{2} = 1$, por lo que $x_B = 4 + 1 = 5$ e $y_B = 2 - 4 = -2$. El otro extremo es $B(5, -2)$, es decir, el **simétrico** de $A$ respecto de $M$, de coordenadas $x_B = 2x_M - x_A$ e $y_B = 2y_M - y_A$.
:::

## La recta

:::definizione{#retta titolo="Ecuación de una recta"}
Una recta no vertical tiene la **ecuación explícita**
$$
y = mx + q ,
$$
donde $m$ es la **pendiente**, que mide la inclinación de la recta, y $q$ es la ordenada del punto de intersección con el eje $y$. Una recta vertical tiene ecuación $x = c$. Toda recta, vertical o no, se puede escribir en **forma general**
$$
ax + by + c = 0, \qquad (a, b) \neq (0, 0) ;
$$
para $b \neq 0$ las dos formas se traducen una en otra mediante $m = -\dfrac{a}{b}$ y $q = -\dfrac{c}{b}$. En la forma explícita a cada $x$ le corresponde un único valor de $y$, por lo que la recta se dibuja calculando dos de sus puntos; por ejemplo, $y = 2x - 5$ pasa por $(0, -5)$ y $(1, -3)$. La forma general incluye *también* las rectas verticales y aparece en la fórmula de la distancia de un punto a una recta.
:::

:::definizione{#coefficiente-angolare titolo="Pendiente, rectas que pasan por un punto, paralelismo y perpendicularidad"}
La **pendiente** de la recta que pasa por dos puntos $A(x_1, y_1)$ y $B(x_2, y_2)$ con $x_1 \neq x_2$ es
$$
m = \frac{y_2 - y_1}{x_2 - x_1} ,
$$
el cociente entre la variación de $y$ y la variación de $x$. La recta de pendiente $m$ que pasa por el punto $P(x_0, y_0)$ es
$$
y - y_0 = m\,(x - x_0) .
$$
Dos rectas no verticales de pendientes $m_1$ y $m_2$ son **paralelas** si y solo si $m_1 = m_2$; son **perpendiculares** si y solo si $m_1 \, m_2 = -1$, es decir, $m_2 = -\dfrac{1}{m_1}$. Con estas tres fórmulas se escribe la recta pedida en casi todos los ejercicios: se halla $m$ a partir de los datos y se impone que la recta pase por el punto.
:::

:::esempio
La recta que pasa por $P(1, 3)$ y es perpendicular a $y = 2x - 5$ tiene pendiente $m = -\dfrac{1}{2}$, por tanto es $y - 3 = -\dfrac{1}{2}(x - 1)$, es decir, $y = -\dfrac{1}{2}x + \dfrac{7}{2}$.

::grafico{f="2*x-5;-0.5*x+3.5" uguale=1 xmin=-2.5 xmax=6 ymin=-4 ymax=4 punti="1,3,pieno,P" titolo="La recta discontinua pasa por $P(1, 3)$ y es perpendicular a $y = 2x - 5$"}
:::

::::teorema{#condizione-perpendicolarita titolo="Condición de perpendicularidad"}
Dos rectas no verticales de pendientes $m_1$ y $m_2$ son perpendiculares si y solo si $m_1 m_2 = -1$.

:::dimostrazione
La idea es aplicar el teorema de Pitágoras a un triángulo con un vértice en el punto de intersección. Si $m_1 = m_2$ las rectas son paralelas, y en efecto $m_1 m_2 = m_1^2 \geq 0$, por lo que la condición $m_1 m_2 = -1$ no se cumple. Si $m_1 \neq m_2$ las rectas se cortan en un punto. Una traslación que lleva ese punto al origen no cambia ni los ángulos ni las pendientes, por lo que se puede suponer que las dos rectas pasan por el origen $O$, con ecuaciones $y = m_1 x$ e $y = m_2 x$. Las rectas contienen los puntos $P_1(1, m_1)$ y $P_2(1, m_2)$. El ángulo en $O$ del triángulo $OP_1P_2$ es recto si y solo si $\overline{OP_1}^{\,2} + \overline{OP_2}^{\,2} = \overline{P_1P_2}^{\,2}$, por el teorema de Pitágoras y su recíproco. Con la fórmula de la distancia la igualdad se convierte en
$$
\begin{aligned}
(1 + m_1^2) + (1 + m_2^2) &= (m_1 - m_2)^2 \\[4pt]
2 + m_1^2 + m_2^2 &= m_1^2 - 2m_1 m_2 + m_2^2 \\[4pt]
m_1 m_2 &= -1 .
\end{aligned}
$$
Cada paso se puede recorrer en ambos sentidos, por tanto las rectas son perpendiculares si y solo si $m_1 m_2 = -1$.
:::

La condición permite calcular la pendiente de una recta perpendicular. Por ejemplo, la perpendicular a $y = \dfrac{2}{3}x$ tiene pendiente $-\dfrac{3}{2}$, porque $\dfrac{2}{3} \cdot \left( -\dfrac{3}{2} \right) = -1$.
::::

:::attenzione
Las fórmulas con $m$ son válidas solo para rectas *no* verticales. Para $A(2, 1)$ y $B(2, 5)$ el cociente $\dfrac{5 - 1}{2 - 2}$ tiene denominador nulo, por lo que la recta $AB$ no tiene pendiente; en efecto, es la recta vertical $x = 2$. La perpendicular a $x = 2$ que pasa por $P(0, 3)$ es la recta horizontal $y = 3$, de pendiente $0$, y la condición $m_1 m_2 = -1$ no se puede aplicar porque una de las dos pendientes no existe.
:::

:::esempio{titolo="Intersección de dos rectas"}
El punto común a las rectas $y = 2x - 1$ y $x + y = 5$ tiene coordenadas que satisfacen ambas ecuaciones, por lo que se resuelve el sistema
$$
\begin{cases}
y = 2x - 1 \\
x + y = 5 .
\end{cases}
$$
Al sustituir la primera ecuación en la segunda se obtiene $x + 2x - 1 = 5$, es decir, $3x = 6$ y $x = 2$; por tanto, $y = 2 \cdot 2 - 1 = 3$ y el punto de intersección es $(2, 3)$. El sistema tiene una única solución porque las pendientes $2$ y $-1$ son distintas; dos rectas paralelas distintas dan un sistema **incompatible**.

::grafico{f="2*x-1;5-x" uguale=1 xmin=-2 xmax=6 ymin=-2 ymax=6 punti="2,3,pieno,P" legenda="y = 2x - 1;x + y = 5" titolo="Las rectas $y = 2x - 1$ y $x + y = 5$ se cortan en $P(2, 3)$"}
:::

:::teorema{#distanza-punto-retta titolo="Distancia de un punto a una recta"}
La distancia del punto $P(x_0, y_0)$ a la recta $r$ de ecuación $ax + by + c = 0$ es
$$
d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}} .
$$
La recta se debe escribir en **forma general** antes de aplicar la fórmula. La distancia de un punto a una recta también se usa con las cónicas, por ejemplo para imponer que una recta sea tangente a una circunferencia: la **tangencia** equivale a la igualdad entre la distancia del centro a la recta y el radio.
:::

:::esempio
Distancia de $P(2, 1)$ a la recta $3x - 4y + 1 = 0$:
$$
d = \frac{|3 \cdot 2 - 4 \cdot 1 + 1|}{\sqrt{9 + 16}} = \frac{3}{5} .
$$

::grafico{f="(3*x+1)/4" uguale=1 xmin=-1 xmax=4 ymin=-1 ymax=3 punti="2,1,pieno,P;1.64,1.48,pieno,H" segmenti="2,1,1.64,1.48" titolo="La distancia de $P(2, 1)$ a la recta $3x - 4y + 1 = 0$ es la longitud del segmento $PH$, perpendicular a la recta"}
:::

## La parábola

:::definizione{#parabola titolo="Parábola y = ax² + bx + c"}
La gráfica de $y = ax^2 + bx + c$ con $a \neq 0$ es una **parábola** de eje de simetría vertical. El **vértice** tiene coordenadas
$$
V\left( -\frac{b}{2a},\; c - \frac{b^2}{4a} \right) ,
$$
y la ordenada del vértice también se puede calcular sustituyendo la abscisa $x_V = -\dfrac{b}{2a}$ en la ecuación; el eje de simetría es la recta $x = x_V$. La **concavidad** depende del signo de $a$:

- si $a > 0$ la parábola se abre hacia arriba y el vértice es el punto más bajo;
- si $a < 0$ la parábola se abre hacia abajo y el vértice es el punto más alto.

Las intersecciones con el eje $x$ son las soluciones de $ax^2 + bx + c = 0$: dos puntos si $\Delta > 0$, uno si $\Delta = 0$, ninguno si $\Delta < 0$. La intersección con el eje $y$ es el punto $(0, c)$. El vértice, la concavidad y las intersecciones bastan para dibujar la parábola.
:::

:::esempio
$y = x^2 - 2x - 3$: la abscisa del vértice es $x_V = -\dfrac{-2}{2 \cdot 1} = 1$ y la ordenada es $y_V = 1^2 - 2 \cdot 1 - 3 = -4$, por lo que el vértice es $V(1, -4)$; la parábola se abre hacia arriba ya que $a = 1 > 0$, las intersecciones con el eje $x$ son $(-1, 0)$ y $(3, 0)$, la intersección con el eje $y$ es $(0, -3)$.

::grafico{f="x^2-2*x-3" xmin=-3 xmax=5 ymin=-5 ymax=6 punti="1,-4,pieno,V" titolo="$y = x^2 - 2x - 3$ con vértice $V(1, -4)$"}
:::

::::teorema{#vertice-della-parabola titolo="Vértice de la parábola y forma canónica"}
Para $a \neq 0$ se cumple la identidad
$$
ax^2 + bx + c = a\left( x + \frac{b}{2a} \right)^2 + c - \frac{b^2}{4a} .
$$
En consecuencia, si $a > 0$ la función $y = ax^2 + bx + c$ toma el valor mínimo $c - \dfrac{b^2}{4a}$ solo en el punto $x = -\dfrac{b}{2a}$, y si $a < 0$ toma el valor máximo en ese punto; la gráfica es simétrica respecto de la recta $x = -\dfrac{b}{2a}$.

:::dimostrazione
Se saca $a$ como factor común de los términos en $x$ y se completa el cuadrado:
$$
\begin{aligned}
ax^2 + bx + c &= a\left( x^2 + \frac{b}{a}x \right) + c \\[4pt]
&= a\left[ \left( x + \frac{b}{2a} \right)^2 - \frac{b^2}{4a^2} \right] + c \\[4pt]
&= a\left( x + \frac{b}{2a} \right)^2 + c - \frac{b^2}{4a} .
\end{aligned}
$$
El cuadrado $\left( x + \dfrac{b}{2a} \right)^2$ es mayor o igual que cero y vale cero solo para $x = -\dfrac{b}{2a}$. Por tanto, si $a > 0$ el primer término es mayor o igual que cero, de donde $y \geq c - \dfrac{b^2}{4a}$, con igualdad solo en $x = -\dfrac{b}{2a}$; si $a < 0$ el primer término es menor o igual que cero y la desigualdad se invierte. Dos puntos a la misma distancia $h$ de $x_V = -\dfrac{b}{2a}$, es decir, $x_V + h$ y $x_V - h$, dan el mismo cuadrado $h^2$, por lo que tienen la misma ordenada, y por tanto la gráfica es simétrica respecto de la recta $x = x_V$.
:::

Con $V(x_V, y_V)$ la identidad se escribe $y = a(x - x_V)^2 + y_V$, y se usa cuando se conoce el vértice. Por ejemplo, la parábola de vértice $V(2, -1)$ y $a = 3$ es $y = 3(x - 2)^2 - 1 = 3x^2 - 12x + 11$.
::::

:::esempio{titolo="Parábola que pasa por tres puntos"}
La parábola $y = ax^2 + bx + c$ que pasa por $(0, 1)$, $(1, 0)$ y $(2, 3)$ tiene coeficientes que satisfacen a la vez las tres condiciones de paso:
$$
\begin{cases}
c = 1 \\
a + b + c = 0 \\
4a + 2b + c = 3 .
\end{cases}
$$
Al sustituir $c = 1$ se obtiene $a + b = -1$ y $4a + 2b = 2$, es decir, $2a + b = 1$; al restar la primera de la segunda se obtiene $a = 2$, por tanto $b = -1 - 2 = -3$. La parábola es $y = 2x^2 - 3x + 1$. Tres puntos no alineados de abscisas distintas determinan una única parábola de eje vertical.
:::

:::osservazione{#parabola-asse-orizzontale titolo="Parábola de eje horizontal"}
La ecuación $x = ay^2 + by + c$ con $a \neq 0$ se obtiene de la anterior intercambiando los papeles de $x$ e $y$, por lo que representa una parábola de eje de simetría **horizontal**: el vértice tiene ordenada $y_V = -\dfrac{b}{2a}$, el eje es la recta $y = y_V$, y la parábola se abre hacia la derecha si $a > 0$ y hacia la izquierda si $a < 0$. Esta curva *no* es la gráfica de una función $y = f(x)$, porque, para $a > 0$, a cada abscisa mayor que $x_V$ le corresponden dos puntos de la curva (para $a < 0$ esto ocurre en las abscisas menores que $x_V$).

Para $x = y^2 - 2y$ se tiene $y_V = 1$ y $x_V = 1 - 2 = -1$, por lo que $V(-1, 1)$; las intersecciones con el eje $y$ se hallan poniendo $x = 0$, es decir, $y^2 - 2y = 0$, y son $(0, 0)$ y $(0, 2)$.

::grafico{curve="t^2-2*t,t,-1.6,3.6" uguale=1 xmin=-2 xmax=5 ymin=-2 ymax=4 punti="-1,1,pieno,V;0,0;0,2" segmenti="-2,1,5,1" titolo="Parábola $x = y^2 - 2y$ con vértice $V(-1, 1)$ y eje horizontal $y = 1$, discontinuo"}
:::

## La circunferencia

:::definizione{#circonferenza titolo="Circunferencia"}
La circunferencia de centro $C(x_0, y_0)$ y radio $r > 0$ es el **lugar geométrico** de los puntos a distancia $r$ de $C$, es decir, el conjunto de todos los puntos del plano cuya distancia a $C$ es $r$; al elevar al cuadrado la fórmula de la distancia se obtiene la **ecuación canónica**
$$
(x - x_0)^2 + (y - y_0)^2 = r^2 .
$$
Al desarrollar los cuadrados se llega a la **forma general**
$$
x^2 + y^2 + ax + by + c = 0 ,
$$
con $a = -2x_0$, $b = -2y_0$ y $c = x_0^2 + y_0^2 - r^2$. A partir de la forma general se recuperan el centro y el radio:
$$
C\left( -\frac{a}{2},\; -\frac{b}{2} \right),
\qquad
r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c} ,
$$
*siempre que* la cantidad bajo la raíz sea positiva. Una circunferencia en forma general se reconoce por dos rasgos: $x^2$ e $y^2$ tienen el mismo coeficiente y no aparece el término $xy$.
:::

:::definizione{#completamento-dei-quadrati titolo="Completar el cuadrado"}
Para todo $a \in \mathbb{R}$,
$$
x^2 + ax = \left( x + \frac{a}{2} \right)^2 - \frac{a^2}{4} .
$$
**Completar el cuadrado** permite reescribir una ecuación de segundo grado en forma canónica sin fórmulas que memorizar: se agrupan los términos en $x$ y los términos en $y$, se completa cada grupo y se pasa la constante al segundo miembro. Es el procedimiento con el que se hallan el centro y el radio de una circunferencia y con el que se reduce cualquier cónica a su forma canónica.
:::

:::esempio
$x^2 + y^2 - 2x - 4y + 1 = 0$. Al completar los cuadrados: $x^2 - 2x = (x - 1)^2 - 1$ e $y^2 - 4y = (y - 2)^2 - 4$, por tanto la ecuación se convierte en
$$
(x - 1)^2 + (y - 2)^2 = 4 :
$$
una **circunferencia** de centro $C(1, 2)$ y radio $r = 2$. Para dibujarla, se marcan el centro y los cuatro puntos a distancia $2$ de él en las direcciones de los ejes: $(3, 2)$, $(-1, 2)$, $(1, 4)$ y $(1, 0)$.

::grafico{curve="1+2*cos(t),2+2*sin(t),0,6.29" uguale=1 xmin=-2 xmax=4.5 ymin=-1 ymax=5 punti="1,2,pieno,C;3,2;-1,2;1,4;1,0" segmenti="1,2,3,2" etichette="1.8,2.2,r = 2" titolo="$(x - 1)^2 + (y - 2)^2 = 4$: centro $C(1, 2)$, radio $2$ y los cuatro puntos en las direcciones de los ejes"}
:::

:::attenzione
*No* toda ecuación de la forma $x^2 + y^2 + ax + by + c = 0$ representa una circunferencia. En $x^2 + y^2 - 2x + 6 = 0$ al completar el cuadrado se obtiene $(x - 1)^2 + y^2 = -5$, y una suma de cuadrados no puede ser negativa, por tanto **ningún punto** satisface la ecuación.
:::

:::osservazione{#retta-e-circonferenza titolo="Posición de una recta respecto de una circunferencia"}
Sean $d$ la distancia del centro a la recta y $r$ el radio. La recta es
- **secante** si $d < r$, con dos puntos en común;
- **tangente** si $d = r$, con un único punto en común;
- **exterior** si $d > r$, sin puntos en común.

Los mismos tres casos se reconocen a partir del discriminante de la ecuación de segundo grado que se obtiene al sustituir la ecuación de la recta en la de la circunferencia: $\Delta > 0$, $\Delta = 0$, $\Delta < 0$. La comparación entre $d$ y $r$ da solo la posición, mientras que la sustitución da también las coordenadas de los puntos comunes. Por ejemplo, al sustituir $y = x + 1$ en $x^2 + y^2 = 13$ se obtiene $2x^2 + 2x - 12 = 0$, es decir, $x^2 + x - 6 = 0$, con soluciones $x = 2$ y $x = -3$, por lo que la recta es secante en los puntos $(2, 3)$ y $(-3, -2)$.
:::

:::esempio{titolo="Rectas tangentes con una dirección dada"}
Las rectas de pendiente $2$ tangentes a la circunferencia $x^2 + y^2 = 5$, de centro $O(0, 0)$ y radio $\sqrt{5}$, tienen ecuación $y = 2x + q$, es decir, $2x - y + q = 0$. La recta es tangente si y solo si la distancia del centro a la recta es igual al radio, por lo que
$$
\frac{|q|}{\sqrt{2^2 + 1^2}} = \sqrt{5}
\quad\Longrightarrow\quad
|q| = 5 ,
$$
por tanto las rectas tangentes son $y = 2x + 5$ e $y = 2x - 5$. Al sustituir $y = 2x + 5$ en la ecuación de la circunferencia se obtiene $5x^2 + 20x + 20 = 0$, es decir, $(x + 2)^2 = 0$, y el punto de tangencia es $(-2, 1)$; del mismo modo, la otra recta tangente toca la circunferencia en $(2, -1)$.

::grafico{curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.29" f="2*x+5;2*x-5" legenda="y = 2x + 5;y = 2x - 5;x^2 + y^2 = 5" uguale=1 xmin=-5 xmax=5 ymin=-4 ymax=4 punti="0,0,pieno,O;-2,1,pieno,T₁;2,-1,pieno,T₂" segmenti="0,0,-2,1;0,0,2,-1" titolo="Las rectas tangentes $y = 2x + 5$ e $y = 2x - 5$ a la circunferencia $x^2 + y^2 = 5$: los radios $OT_1$ y $OT_2$ son perpendiculares a las rectas tangentes"}
:::

## La elipse

:::definizione{#ellisse titolo="Elipse en forma canónica"}
La elipse en forma canónica, con centro en el origen y ejes de simetría sobre los ejes coordenados, tiene ecuación
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a, b > 0 .
$$
Los números $a$ y $b$ son los **semiejes**: la elipse corta al eje $x$ en los **vértices** $(\pm a, 0)$ y al eje $y$ en los vértices $(0, \pm b)$, y toda la gráfica está contenida en el rectángulo $-a \leq x \leq a$, $-b \leq y \leq b$. La elipse es el lugar geométrico de los puntos para los que la suma de las distancias a dos puntos fijos, los **focos**, es constante; este enunciado se admite. Los focos están en el eje del semieje mayor:

- si $a > b$ los focos son $(\pm c, 0)$ con $c^2 = a^2 - b^2$;
- si $b > a$ los focos son $(0, \pm c)$ con $c^2 = b^2 - a^2$.

Para dibujar la elipse, se marcan los cuatro vértices y se unen con una curva ovalada simétrica respecto de ambos ejes.
:::

:::esempio
$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$: los semiejes son $a = 3$ y $b = 2$, los vértices son $(\pm 3, 0)$ y $(0, \pm 2)$. Puesto que $a > b$, los focos están en el eje $x$: de $c^2 = 9 - 4 = 5$ se deduce que son $(\pm\sqrt{5}, 0)$.

::grafico{curve="3*cos(t),2*sin(t),0,6.29" uguale=1 xmin=-4 xmax=4 ymin=-3 ymax=3 punti="3,0;-3,0;0,2;0,-2;2.236,0,vuoto,F₁;-2.236,0,vuoto,F₂" titolo="Elipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$: vértices $(\pm 3, 0)$ y $(0, \pm 2)$, focos $F_1$ y $F_2$ en $(\pm\sqrt{5}, 0)$"}
:::

:::attenzione
Los semiejes se leen solo en la forma con segundo miembro igual a $1$. La ecuación $4x^2 + 9y^2 = 36$ *no* tiene semiejes $2$ en la dirección de $x$ y $3$ en la de $y$: el punto $(2, 0)$ da $4 \cdot 4 = 16 \neq 36$, por lo que no pertenece a la curva. Al dividir por $36$ se obtiene $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$, por tanto los semiejes son $3$ en la dirección de $x$ y $2$ en la de $y$, y en efecto el punto $(3, 0)$ da $4 \cdot 9 = 36$.
:::

## La hipérbola

:::definizione{#iperbole titolo="Hipérbola en forma canónica"}
La hipérbola en forma canónica con focos en el eje $x$ tiene ecuación
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a, b > 0 .
$$
Corta al eje $x$ en los vértices $(\pm a, 0)$ y no corta al eje $y$: la gráfica está formada por **dos ramas**, una a la derecha de $x = a$ y otra a la izquierda de $x = -a$. Los focos son $(\pm c, 0)$ con $c^2 = a^2 + b^2$, y la hipérbola es el lugar geométrico de los puntos para los que la **diferencia** de las distancias a los focos es constante en valor absoluto; este enunciado se admite. Las dos ramas se acercan tanto como se quiera a las **asíntotas**
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x .
$$
La ecuación $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$ representa una hipérbola con focos en el eje $y$, vértices $(0, \pm b)$ y las mismas asíntotas. Para dibujar una hipérbola, se traza el rectángulo de lados $x = \pm a$ e $y = \pm b$, se prolongan sus diagonales, que son las asíntotas, y se dibujan las ramas a partir de los vértices, acercándolas a las asíntotas.
:::

:::esempio
$\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$: los vértices son $(\pm 2, 0)$, de $c^2 = 4 + 9 = 13$ los focos son $(\pm\sqrt{13}, 0)$, las asíntotas son $y = \pm\dfrac{3}{2}x$. Las ramas pasan por los vértices y se acercan a las asíntotas a medida que se alejan del origen.

::grafico{curve="2/cos(t),3*tan(t),0,6.2832" uguale=1 xmin=-6.5 xmax=6.5 ymin=-6 ymax=6 segmenti="-4,-6,4,6;-4,6,4,-6;2,-3,2,3;-2,-3,-2,3;-2,3,2,3;-2,-3,2,-3" punti="2,0;-2,0;3.606,0,vuoto,F₁;-3.606,0,vuoto,F₂" titolo="Hipérbola $\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$: vértices $(\pm 2, 0)$, focos $(\pm\sqrt{13}, 0)$; las ramas se acercan a las asíntotas $y = \pm\dfrac{3}{2}x$, diagonales del rectángulo de lados $x = \pm 2$ e $y = \pm 3$"}
:::

:::osservazione{#iperbole-equilatera titolo="Hipérbola equilátera referida a sus asíntotas"}
Si $a = b$ las asíntotas $y = \pm x$ son perpendiculares y la hipérbola se llama **equilátera**. Girada $45°$, de modo que las asíntotas pasen a ser los ejes coordenados, tiene ecuación
$$
xy = k, \qquad k \neq 0 ,
$$
es decir, $y = \dfrac{k}{x}$; este hecho se admite. Para $k > 0$ las ramas están en el primer y en el tercer cuadrante, para $k < 0$ en el segundo y en el cuarto. Los vértices están en la bisectriz de los cuadrantes que contienen las ramas: para $xy = 4$ son $(2, 2)$ y $(-2, -2)$, porque $x = y$ y $x^2 = 4$. Esta ecuación contiene el término $xy$, por lo que no es de la forma $A x^2 + C y^2 + D x + E y + F = 0$ que se usa para reconocer las cónicas; la función $y = \dfrac{k}{x}$ aparece a menudo en Análisis Matemático 1 como ejemplo de función con asíntota vertical $x = 0$ y asíntota horizontal $y = 0$.

::grafico{f="4/x" legenda="xy = 4" uguale=1 xmin=-6 xmax=6 ymin=-6 ymax=6 punti="2,2,pieno;-2,-2,pieno" segmenti="-6,-6,6,6" etichette="2.3,1.6,(2, 2);-4.6,-2.4,(−2, −2)" titolo="Hipérbola equilátera $xy = 4$: las asíntotas son los ejes coordenados y los vértices $(2, 2)$ y $(-2, -2)$ están en la bisectriz $y = x$, discontinua"}
:::

## Reconocer una cónica

:::teorema{#riconoscere-una-conica titolo="Reconocer una cónica a partir de su ecuación"}
Una ecuación de segundo grado en $x$ e $y$ sin el término $xy$,
$$
A x^2 + C y^2 + D x + E y + F = 0 ,
$$
representa una cónica de ejes paralelos a los ejes coordenados. El tipo se lee en los coeficientes $A$ y $C$ de los términos de segundo grado:

- *solo* uno de los dos, $A$ o $C$, es no nulo, y la otra variable aparece en primer grado: parábola;
- $A = C \neq 0$: circunferencia;
- $A$ y $C$ tienen el mismo signo pero valores distintos: elipse;
- $A$ y $C$ tienen signos opuestos: hipérbola.

Tras completar los cuadrados la ecuación puede resultar un **caso degenerado**, que no es ninguna de las cuatro curvas.

- Una suma de cuadrados igual a cero la satisface un único punto; por ejemplo, $(x - 1)^2 + y^2 = 0$ se cumple solo en $(1, 0)$.
- Una suma de cuadrados igual a un número negativo no la satisface ningún punto.
- Una diferencia de cuadrados igual a cero representa un par de rectas.

Por este motivo, el tipo leído en los coeficientes se confirma tras la reducción.
:::

:::esempio{titolo="Un caso degenerado: un par de rectas"}
En $x^2 - 4y^2 - 2x + 1 = 0$ los coeficientes de segundo grado $1$ y $-4$ tienen signos opuestos, por lo que se espera una hipérbola. Al completar el cuadrado se obtiene $(x - 1)^2 - 4y^2 = 0$, con segundo miembro nulo, y la diferencia de cuadrados se factoriza:
$$
(x - 1 - 2y)(x - 1 + 2y) = 0 .
$$
Un producto es nulo si y solo si al menos uno de sus factores es nulo, por lo que la ecuación representa el par de rectas $y = \dfrac{x - 1}{2}$ e $y = -\dfrac{x - 1}{2}$, que se cortan en $(1, 0)$. Son las asíntotas que tendrían las hipérbolas $(x - 1)^2 - 4y^2 = k$ con $k \neq 0$.

::grafico{f="(x-1)/2;-(x-1)/2" uguale=1 xmin=-4 xmax=6 ymin=-3 ymax=3 punti="1,0,pieno" legenda="y = \dfrac{x - 1}{2};y = -\dfrac{x - 1}{2}" titolo="La ecuación $x^2 - 4y^2 - 2x + 1 = 0$ representa las dos rectas $y = \pm\dfrac{x - 1}{2}$, que se cortan en $(1, 0)$"}
:::

:::teorema{#ridurre-e-disegnare titolo="Procedimiento para reducir y dibujar"}
Para dibujar la cónica de ecuación $A x^2 + C y^2 + D x + E y + F = 0$:

1. sacar $A$ como factor común de los términos en $x$ y $C$ de los términos en $y$;
2. completar el cuadrado en cada grupo;
3. pasar la constante al segundo miembro y dividir por ella, con lo que se obtiene la **forma canónica** centrada en un punto $(x_0, y_0)$;
4. marcar el centro y los vértices y, para la hipérbola, las asíntotas, trasladados al centro.

La forma canónica es la de las secciones anteriores con $x - x_0$ e $y - y_0$ en lugar de $x$ e $y$: la cónica es la canónica **trasladada**, es decir, desplazada $x_0$ en horizontal e $y_0$ en vertical.
:::

:::esempio
$9x^2 + 4y^2 - 18x - 16y - 11 = 0$. Los coeficientes de los cuadrados son $9$ y $4$, del mismo signo y distintos, por tanto la ecuación representa una **elipse**. Al sacar factor común y completar:
$$
\begin{aligned}
9(x^2 - 2x) + 4(y^2 - 4y) - 11 &= 0 \\[4pt]
9(x - 1)^2 - 9 + 4(y - 2)^2 - 16 - 11 &= 0 \\[4pt]
9(x - 1)^2 + 4(y - 2)^2 &= 36 ,
\end{aligned}
$$
y al dividir por $36$:
$$
\frac{(x - 1)^2}{4} + \frac{(y - 2)^2}{9} = 1 .
$$
Es una elipse de centro $(1, 2)$ y semiejes $2$ en la dirección de $x$ y $3$ en la de $y$: los vértices son $(3, 2)$, $(-1, 2)$, $(1, 5)$ y $(1, -1)$. Puesto que el semieje mayor es **vertical**, de $c^2 = 9 - 4 = 5$ los focos son $(1, 2 \pm \sqrt{5})$.

::grafico{curve="1+2*cos(t),2+3*sin(t),0,6.29" uguale=1 xmin=-2.6 xmax=4.6 ymin=-1.5 ymax=5.5 segmenti="1,-1.5,1,5.5;-2.6,2,4.6,2" punti="1,2,pieno,C;3,2;-1,2;1,5;1,-1;1,4.236,vuoto,F₁;1,-0.236,vuoto,F₂" titolo="Elipse $\dfrac{(x - 1)^2}{4} + \dfrac{(y - 2)^2}{9} = 1$ con centro $C(1, 2)$: los focos están en el eje vertical $x = 1$"}
:::
