---
titolo: Resolución gráfica de inecuaciones
sommario: Cómo representar la región del plano descrita por una inecuación en x e y con rectas, parábolas, circunferencias, elipses e hipérbolas para cada signo, y cómo preparar la región para el estudio de dominios, integrales dobles y máximos y mínimos.
---

## Introducción

En Cálculo II las funciones dependen de dos o más variables. Cuando hay dos variables, los conjuntos con los que se trabaja son regiones del plano descritas por inecuaciones en $x$ e $y$.

:::definizione{#dove-servono titolo="Aplicaciones de la resolución gráfica de inecuaciones"}
Una **inecuación de resolución gráfica** es una inecuación en $x$ e $y$ que se resuelve representando en el plano cartesiano el conjunto de puntos que la satisfacen. Estas regiones aparecen en tres apartados del temario.

- **Dominio de una función.** Las condiciones de existencia forman un sistema de inecuaciones y el dominio es la región que lo satisface.
- **Integrales dobles.** El conjunto de integración se debe expresar como un dominio normal respecto del eje $x$ o del eje $y$, porque de esta expresión se obtienen los límites de integración.
- **Máximos y mínimos en un conjunto, libres o condicionados.** Hay que identificar el conjunto y descomponerlo en puntos interiores, tramos de la frontera y vértices, porque los candidatos se buscan por separado en cada parte.

En los tres casos, el primer paso es pasar de las inecuaciones a la figura.
:::

:::esempio{titolo="Una región, tres usos"}
La región $D$ comprendida entre la parábola $y = x^2$ y la recta $y = x + 2$ viene descrita por el sistema
$$
\begin{cases}
y \geq x^2 \\[4pt]
y \leq x + 2
\end{cases}
$$
Las dos curvas se cortan en los puntos $A(-1, 1)$ y $B(2, 4)$.

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 linee="1,1 1,3" punti="1,1,pieno;1,3,pieno;-1,1,pieno,A;2,4,pieno,B" titolo="La región $D$ con un segmento vertical que la atraviesa"}

- Como **dominio**: $D$ es el dominio de la función $f(x, y) = \sqrt{y - x^2} + \sqrt{x + 2 - y}$.
- Como **conjunto de integración**: $D$ se expresa mediante $-1 \leq x \leq 2$, $x^2 \leq y \leq x + 2$, y de esta expresión se obtienen los límites de la integral doble:
$$
\iint_D f(x, y)\, dx\, dy = \int_{-1}^{2} \left( \int_{x^2}^{x + 2} f(x, y)\, dy \right) dx .
$$
- Como **conjunto para el estudio de máximos y mínimos**: los candidatos se buscan entre los puntos interiores, en el arco de parábola, en el segmento de recta y en los vértices $A$ y $B$.
:::

## Inecuaciones en dos variables

:::definizione{#soluzioni-due-variabili titolo="Soluciones de una inecuación en dos variables"}
Una **solución** de la inecuación $F(x, y) > 0$ es un par de números $(x_0, y_0)$ para el que se cumple $F(x_0, y_0) > 0$. Cada par es un punto del plano cartesiano, por lo que el conjunto de soluciones es una **región del plano**. Resolver gráficamente la inecuación significa representar esta región.

En la inecuación $x + y > 2$ el punto $(3, 1)$ es una solución, porque $3 + 1 = 4$ y $4 > 2$. El punto $(0, 0)$ no es una solución, porque $0 > 2$ es falsa.
:::

:::definizione{#frontiera-e-simboli titolo="Frontera y significado de los signos"}
La ecuación $F(x, y) = 0$ describe una curva que divide el plano en dos o más regiones. La curva se llama **frontera**. El signo de la inecuación determina si la frontera forma parte del conjunto de soluciones.

| Signo | Soluciones | Frontera en la figura |
| --- | --- | --- |
| $F = 0$ | solo los puntos de la curva | línea continua |
| $F < 0$, $F > 0$ | una o más regiones, sin incluir la curva | línea discontinua |
| $F \leq 0$, $F \geq 0$ | las mismas regiones y, además, la curva | línea continua |
| $F \neq 0$ | todo el plano salvo la curva | línea discontinua |

En la figura se eligen una curva y un signo y se observa qué región se colorea y cómo se traza la frontera.

::simboli{curva="circonferenza" simbolo="<=" titolo="Una curva y los seis signos: la región cambia según el signo"}
:::

:::richiamo{titolo="Teorema de Bolzano"}
**Hipótesis.** $\varphi$ es continua en $[a, b]$ y $\varphi(a)$, $\varphi(b)$ tienen signos opuestos.

**Tesis.** Existe $t_0 \in (a, b)$ tal que $\varphi(t_0) = 0$.
:::

::::teorema{#segno-costante titolo="Signo constante en las regiones"}
Sea $F$ una función continua en todo el plano, como lo son todos los polinomios en $x$ e $y$. Entonces, en cada una de las regiones en que la curva $F(x, y) = 0$ divide el plano, $F$ tiene **signo constante**.

El teorema justifica el **método del punto de prueba**. Se elige un punto de cada región y se calcula $F$ en ese punto. El signo obtenido es el signo de $F$ en toda la región.

:::dimostrazione
Sea $A$ una de las regiones, es decir, un conjunto de puntos en los que $F \neq 0$ y tal que dos puntos cualesquiera del conjunto se pueden unir mediante un arco continuo contenido en $A$. Se supone, por reducción al absurdo, que existen dos puntos $P$ y $Q$ de $A$ con $F(P) > 0$ y $F(Q) < 0$. Sea $\gamma : [0, 1] \to A$ un arco continuo con $\gamma(0) = P$ y $\gamma(1) = Q$. La función $\varphi(t) = F(\gamma(t))$ es continua en $[0, 1]$, porque es composición de funciones continuas, y se cumple que $\varphi(0) > 0$ y $\varphi(1) < 0$. Por el teorema de Bolzano, existe $t_0 \in (0, 1)$ tal que $F(\gamma(t_0)) = 0$. El punto $\gamma(t_0)$ pertenece a $A$, donde $F$ es distinta de cero, lo que constituye una contradicción. Por tanto, $F$ tiene el mismo signo en todos los puntos de $A$.
:::
::::

:::esempio{titolo="Punto de prueba"}
En la inecuación $x^2 + y^2 - 4 > 0$ la frontera es la circunferencia $x^2 + y^2 = 4$, que divide el plano en dos regiones. En el origen se tiene $F(0, 0) = -4$, por lo que $F$ es negativa en todos los puntos interiores. En el punto $(3, 0)$ se tiene $F(3, 0) = 5$, por lo que $F$ es positiva en todos los puntos exteriores. Por tanto, las soluciones son los **puntos exteriores** a la circunferencia.

::grafico{regione="x^2+y^2>4" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="0,0,pieno,F < 0;3,0,pieno,F > 0" titolo="$x^2 + y^2 - 4 > 0$ con los dos puntos de prueba"}
:::

:::teorema{#variabile-isolata titolo="Regla de la variable despejada"}
Cuando una de las dos variables está despejada, la región se deduce directamente de la inecuación.

- $y > f(x)$: los puntos **por encima** de la gráfica $y = f(x)$;
- $y < f(x)$: los puntos **por debajo** de la gráfica;
- $x > g(y)$: los puntos **a la derecha** de la curva $x = g(y)$;
- $x < g(y)$: los puntos **a la izquierda** de la curva.

En la recta vertical de abscisa $x_0$, el punto de la gráfica tiene ordenada $f(x_0)$ y un punto de la misma recta con mayor ordenada se encuentra más arriba. Para las curvas $x = g(y)$ se aplica el mismo razonamiento en las rectas horizontales. Por tanto, con la variable despejada se obtiene la región sin necesidad de un punto de prueba.
:::

:::attenzione
Para despejar una variable puede ser necesario dividir por un número negativo, en cuyo caso se invierte el sentido de la desigualdad. De $4x - 2y < 6$ se obtiene $-2y < -4x + 6$, luego $y > 2x - 3$. La región está **por encima** de la recta $y = 2x - 3$, aunque el signo $<$ de la inecuación inicial podría llevar a pensar en los puntos situados por debajo de la recta.
:::

## Rectas y semiplanos

:::definizione{#semipiano titolo="Semiplano"}
Una recta divide el plano en dos regiones llamadas **semiplanos**.

- Recta no vertical $y = mx + q$: la inecuación $y > mx + q$ describe el semiplano situado por encima de la recta y $y < mx + q$, el situado por debajo.
- Recta vertical $x = k$: la inecuación $x > k$ describe el semiplano situado a la derecha y $x < k$, el situado a la izquierda.

Para una recta en forma implícita $ax + by + c = 0$ se despeja una variable o se usa un punto de prueba. Si $c \neq 0$, la recta no pasa por el origen y el origen es el punto de prueba más cómodo, porque en él el primer miembro vale $c$.
:::

:::esempio{titolo="Cuatro semiplanos"}
En la inecuación $y \geq 2x - 1$ la variable $y$ está despejada, por lo que las soluciones son los puntos situados por encima de la recta, incluida la propia recta. En la inecuación $2x + 3y < 6$ se usa el origen como punto de prueba: $0 < 6$ es verdadera, por lo que el semiplano es el que contiene el origen, sin incluir la recta. La inecuación $x \geq -1$ describe el semiplano situado a la derecha de la recta vertical $x = -1$. En la inecuación $y > x$ la recta pasa por el origen, por lo que se toma $(0, 1)$ como punto de prueba: $1 > 0$ es verdadera y el semiplano es el situado por encima de la recta.

<div class="figure-affiancate">

::grafico{regione="y>=2*x-1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$y \geq 2x - 1$"}

::grafico{regione="2*x+3*y<6" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 titolo="$2x + 3y < 6$"}

::grafico{regione="x>=-1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x \geq -1$"}

::grafico{regione="y>x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 punti="0,1,pieno" titolo="$y > x$ con el punto de prueba $(0, 1)$"}

</div>
:::

:::definizione{#striscia titolo="Franja"}
Una inecuación doble con la misma expresión en el centro describe una **franja** comprendida entre dos rectas paralelas. La inecuación $|x| \leq 2$ equivale a $-2 \leq x \leq 2$. La inecuación $|y - x| < 1$ equivale a $-1 < y - x < 1$, es decir, a $x - 1 < y < x + 1$.

<div class="figure-affiancate">

::grafico{regione="x>=-2; x<=2" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$|x| \leq 2$: franja vertical, incluidas las rectas"}

::grafico{regione="y>x-1; y<x+1" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$|y - x| < 1$: franja entre $y = x - 1$ e $y = x + 1$, sin incluir las rectas"}

</div>

Las franjas aparecen en los dominios de las funciones $\arcsin$ y $\arccos$, cuyo argumento debe estar comprendido entre $-1$ y $1$.
:::

## Parábolas

En una parábola solo una variable aparece elevada al cuadrado. Si la variable elevada al cuadrado es $x$, el eje de la parábola es vertical; si es $y$, el eje es horizontal.

:::definizione{#parabola-asse-verticale titolo="Parábola de eje vertical"}
La ecuación es $y = ax^2 + bx + c$ con $a \neq 0$. El vértice tiene abscisa $x_V = -\dfrac{b}{2a}$ y ordenada $y_V = a x_V^2 + b x_V + c$. La concavidad está orientada hacia arriba si $a > 0$ y hacia abajo si $a < 0$.

- $y > ax^2 + bx + c$: los puntos **por encima** de la parábola;
- $y < ax^2 + bx + c$: los puntos **por debajo** de la parábola.

<div class="figure-affiancate">

::grafico{regione="y>=x^2" xmin=-3 xmax=3 ymin=-1 ymax=5 uguale=1 titolo="$y \geq x^2$"}

::grafico{regione="y<x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=4 uguale=1 punti="2,-1,pieno,V" titolo="$y < x^2 - 4x + 3$: vértice $(2, -1)$, intersecciones con el eje $x$ en $1$ y $3$"}

::grafico{regione="y<=2*x-x^2" xmin=-2 xmax=4 ymin=-3 ymax=3 uguale=1 punti="1,1,pieno,V" titolo="$y \leq 2x - x^2$: vértice $(1, 1)$, concavidad hacia abajo"}

</div>
:::

:::definizione{#parabola-asse-orizzontale titolo="Parábola de eje horizontal"}
La ecuación es $x = ay^2 + by + c$ con $a \neq 0$. Se intercambian los papeles de $x$ e $y$: el vértice tiene ordenada $y_V = -\dfrac{b}{2a}$ y abscisa $x_V = a y_V^2 + b y_V + c$. La parábola se abre hacia la derecha si $a > 0$ y hacia la izquierda si $a < 0$.

- $x > ay^2 + by + c$: los puntos **a la derecha** de la parábola;
- $x < ay^2 + by + c$: los puntos **a la izquierda** de la parábola.

<div class="figure-affiancate">

::grafico{regione="x>y^2" xmin=-1 xmax=5 ymin=-3 ymax=3 uguale=1 titolo="$x > y^2$"}

::grafico{regione="x<=-y^2+2*y+3" xmin=-2 xmax=5 ymin=-2.5 ymax=4.5 uguale=1 punti="4,1,pieno,V" titolo="$x \leq -y^2 + 2y + 3$: vértice $(4, 1)$, la parábola se abre hacia la izquierda"}

</div>

La gráfica de $y = \sqrt{x}$ es la mitad superior de la parábola $x = y^2$ y la de $y = -\sqrt{x}$ es la mitad inferior. Por eso las parábolas de eje horizontal aparecen siempre que hay una raíz cuadrada en un dominio o en una integral doble.
:::

:::definizione{#parabola-traslata titolo="Parábola con el vértice fuera del origen"}
Al completar el cuadrado, la ecuación adopta la forma $y - y_V = a(x - x_V)^2$ o $x - x_V = a(y - y_V)^2$. Es la parábola $y = ax^2$ o $x = ay^2$ trasladada de modo que el vértice sea $V(x_V, y_V)$. La forma canónica permite representar la parábola sin más cálculos.
:::

:::esempio{titolo="De la forma general al vértice"}
En la inecuación $y^2 - 4y - 2x + 6 \leq 0$ la variable elevada al cuadrado es $y$, por lo que se despeja $x$.
$$
\begin{aligned}
2x &\geq y^2 - 4y + 6 \\[6pt]
x &\geq \frac{1}{2} y^2 - 2y + 3 \\[6pt]
x &\geq \frac{1}{2} (y - 2)^2 + 1
\end{aligned}
$$
La frontera es la parábola de eje horizontal y vértice $(1, 2)$ que se abre hacia la derecha. La variable $x$ está despejada con el signo $\geq$, por lo que las soluciones son los puntos **a la derecha de la parábola**, incluida la propia parábola.

::grafico{regione="x>=0.5*(y-2)^2+1" xmin=-1 xmax=6 ymin=-1.5 ymax=5.5 uguale=1 punti="1,2,pieno,V" titolo="$y^2 - 4y - 2x + 6 \leq 0$"}
:::

## Circunferencias

:::definizione{#cerchio-interno-esterno titolo="Puntos interiores y exteriores a una circunferencia"}
La circunferencia de centro $C(x_0, y_0)$ y radio $r > 0$ tiene por ecuación $(x - x_0)^2 + (y - y_0)^2 = r^2$. El primer miembro es el cuadrado de la distancia del punto $(x, y)$ al centro.

- $(x - x_0)^2 + (y - y_0)^2 < r^2$: los puntos cuya distancia al centro es menor que $r$, es decir, los **puntos interiores**;
- $(x - x_0)^2 + (y - y_0)^2 > r^2$: los **puntos exteriores**.

Con $\leq$ y $\geq$ se añade la circunferencia al conjunto de soluciones. El conjunto de los puntos interiores junto con la circunferencia es el **círculo**, también llamado disco cerrado. La inecuación doble $r_1^2 < (x - x_0)^2 + (y - y_0)^2 < r_2^2$ describe una **corona circular**.
:::

:::teorema{#centro-e-raggio titolo="De la forma general al centro y al radio"}
La ecuación $x^2 + y^2 + \alpha x + \beta y + \gamma = 0$ se reescribe completando cuadrados:
$$
\left( x + \frac{\alpha}{2} \right)^2 + \left( y + \frac{\beta}{2} \right)^2 = \frac{\alpha^2}{4} + \frac{\beta^2}{4} - \gamma .
$$
Si se denota por $k$ el segundo miembro, se presentan tres casos.

- $k > 0$: circunferencia de centro $\left( -\dfrac{\alpha}{2}, -\dfrac{\beta}{2} \right)$ y radio $\sqrt{k}$;
- $k = 0$: solo el centro;
- $k < 0$: ningún punto.

La forma que muestra el centro y el radio permite identificar la región, por lo que completar cuadrados es el primer paso en toda inecuación con $x^2$ e $y^2$.
:::

:::esempio{titolo="Exterior de un círculo con el centro fuera del origen"}
En la inecuación $x^2 + y^2 - 2x + 4y - 4 > 0$ se completan cuadrados en $x$ y en $y$.
$$
\begin{aligned}
(x - 1)^2 - 1 + (y + 2)^2 - 4 - 4 &> 0 \\[6pt]
(x - 1)^2 + (y + 2)^2 &> 9
\end{aligned}
$$
La frontera es la circunferencia de centro $(1, -2)$ y radio $3$. El cuadrado de la distancia al centro es mayor que $9$, por lo que las soluciones son los **puntos exteriores**, sin incluir la circunferencia.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x^2 + y^2 \leq 4$"}

::grafico{regione="(x-1)^2+(y+2)^2>9" xmin=-3 xmax=5 ymin=-6 ymax=2 uguale=1 punti="1,-2,pieno,C" titolo="$(x - 1)^2 + (y + 2)^2 > 9$"}

::grafico{regione="x^2+y^2>1; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$1 < x^2 + y^2 \leq 4$: se excluye la circunferencia interior y se incluye la exterior"}

::grafico{regione="x^2+y^2<=2*x" xmin=-1.5 xmax=2.5 ymin=-2 ymax=2 uguale=1 punti="1,0,pieno,C" titolo="$x^2 + y^2 \leq 2x$, es decir, $(x - 1)^2 + y^2 \leq 1$"}

</div>
:::

:::osservazione{#semicirconferenze titolo="Semicircunferencias"}
Al despejar $y$ en la ecuación $x^2 + y^2 = 4$ se obtienen la semicircunferencia superior $y = \sqrt{4 - x^2}$ y la inferior $y = -\sqrt{4 - x^2}$. Por tanto, la inecuación doble $0 \leq y \leq \sqrt{4 - x^2}$ describe el semicírculo superior. Con esta notación, los círculos aparecen en los límites de las integrales dobles.

::grafico{regione="y>=0; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 tracce=0 titolo="$0 \leq y \leq \sqrt{4 - x^2}$"}
:::

:::osservazione{#cerchi-degeneri titolo="Casos degenerados"}
El único punto que satisface la inecuación $(x - 1)^2 + (y + 2)^2 \leq 0$ es $(1, -2)$, porque una suma de cuadrados solo se anula si ambos cuadrados son nulos. Todos los puntos del plano satisfacen la inecuación $(x - 1)^2 + (y + 2)^2 > -3$, porque una suma de cuadrados es mayor o igual que cero.
:::

## Elipses

:::definizione{#ellisse-interno-esterno titolo="Puntos interiores y exteriores a una elipse"}
La elipse de centro $C(x_0, y_0)$, semieje horizontal $a$ y semieje vertical $b$ tiene por ecuación
$$
\frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} = 1 .
$$
Los vértices son $(x_0 \pm a,\, y_0)$ y $(x_0,\, y_0 \pm b)$. En el centro, el primer miembro vale $0$, que es menor que $1$.

- primer miembro $< 1$: los **puntos interiores**;
- primer miembro $> 1$: los **puntos exteriores**.

Una ecuación $Ax^2 + By^2 + Cx + Dy + E = 0$ con $A$ y $B$ del mismo signo y distintos entre sí se reduce a esta forma completando cuadrados en $x$ y en $y$ y dividiendo por el término independiente. A partir de los semiejes se traza la elipse y a partir del signo se identifica la región.
:::

:::esempio{titolo="Elipse con el centro fuera del origen"}
En la inecuación $4x^2 + y^2 - 8x + 2y + 1 < 0$ se extrae como factor común el coeficiente de $x^2$ y se completan cuadrados.
$$
\begin{aligned}
4(x^2 - 2x) + (y^2 + 2y) + 1 &< 0 \\[6pt]
4(x - 1)^2 - 4 + (y + 1)^2 - 1 + 1 &< 0 \\[6pt]
4(x - 1)^2 + (y + 1)^2 &< 4 \\[6pt]
(x - 1)^2 + \frac{(y + 1)^2}{4} &< 1
\end{aligned}
$$
La frontera es la elipse de centro $(1, -1)$ con $a = 1$ y $b = 2$. El primer miembro es menor que $1$, por lo que las soluciones son los **puntos interiores**, sin incluir la elipse.

<div class="figure-affiancate">

::grafico{regione="x^2/9+y^2/4<=1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$\dfrac{x^2}{9} + \dfrac{y^2}{4} \leq 1$"}

::grafico{regione="4*x^2+y^2>4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$4x^2 + y^2 > 4$, es decir, $x^2 + \dfrac{y^2}{4} > 1$"}

::grafico{regione="(x-1)^2+(y+1)^2/4<1" xmin=-2 xmax=4 ymin=-4 ymax=2 uguale=1 punti="1,-1,pieno,C" titolo="$(x - 1)^2 + \dfrac{(y + 1)^2}{4} < 1$"}

</div>
:::

## Hipérbolas

La hipérbola consta de dos ramas, por lo que divide el plano en tres regiones.

:::definizione{#iperbole-rami-orizzontali titolo="Hipérbola con las ramas a la derecha y a la izquierda"}
$$
\frac{(x - x_0)^2}{a^2} - \frac{(y - y_0)^2}{b^2} = 1
$$
El centro es $C(x_0, y_0)$, los vértices son $(x_0 \pm a,\, y_0)$ y las asíntotas son las rectas $y - y_0 = \pm \dfrac{b}{a} (x - x_0)$. En el centro, el primer miembro vale $0$, que es menor que $1$.

- primer miembro $< 1$: la región **entre las dos ramas**, que contiene el centro;
- primer miembro $> 1$: las dos regiones **interiores a las ramas**, una a la derecha y otra a la izquierda.
:::

:::definizione{#iperbole-rami-verticali titolo="Hipérbola con las ramas hacia arriba y hacia abajo"}
$$
\frac{(y - y_0)^2}{b^2} - \frac{(x - x_0)^2}{a^2} = 1
$$
Los vértices son $(x_0,\, y_0 \pm b)$ y las asíntotas son las mismas. También en este caso, si el primer miembro es menor que $1$, se obtiene la región entre las dos ramas y, si el primer miembro es mayor que $1$, las dos regiones interiores a las ramas, una arriba y otra abajo. Por tanto, el signo menos delante de $x^2$ o de $y^2$ determina hacia qué lado se abren las ramas.

<div class="figure-affiancate">

::grafico{regione="x^2-y^2>=1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 segmenti="-4,-4,4,4;-4,4,4,-4" titolo="$x^2 - y^2 \geq 1$"}

::grafico{regione="y^2/4-x^2<1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 segmenti="-2,-4,2,4;-2,4,2,-4" titolo="$\dfrac{y^2}{4} - x^2 < 1$: vértices $(0, \pm 2)$, asíntotas $y = \pm 2x$"}

</div>
:::

:::definizione{#iperbole-equilatera titolo="Hipérbola equilátera referida a sus asíntotas"}
La hipérbola $xy = k$, con $k \neq 0$, tiene por asíntotas los ejes cartesianos. Las ramas se encuentran en el primer y el tercer cuadrante si $k > 0$, y en el segundo y el cuarto si $k < 0$. En el origen el producto $xy$ vale $0$. Por tanto, para $k > 0$ se tiene:

- $xy < k$: la región entre las dos ramas, que contiene el origen y los ejes;
- $xy > k$: las dos regiones más allá de las ramas.

Para $k < 0$, la región que contiene el origen es $xy > k$. La hipérbola $(x - x_0)(y - y_0) = k$ es la misma curva con asíntotas $x = x_0$ e $y = y_0$. Estas regiones aparecen en los dominios en los que un producto $xy$ es el argumento de un logaritmo o de una raíz.
:::

:::attenzione
Al dividir por $x$ los dos miembros de $xy > 1$, el sentido de la desigualdad depende del signo de $x$.

- Para $x > 0$ se obtiene $y > \dfrac{1}{x}$.
- Para $x < 0$ se obtiene $y < \dfrac{1}{x}$.

La inecuación $y > \dfrac{1}{x}$ describe una región distinta de la que describe $xy > 1$, porque para $x < 0$ contiene los puntos situados por encima de la rama del tercer cuadrante.

<div class="figure-affiancate">

::grafico{regione="x*y>1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="$xy > 1$"}

::grafico{regione="x>0; x*y>1 | x<0; x*y<1" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 tracce=0 titolo="$y > \dfrac{1}{x}$"}

</div>
:::

:::esempio{titolo="Hipérbola con el centro fuera del origen"}
En la inecuación $x^2 - 4y^2 - 2x - 16y - 19 \leq 0$ los coeficientes de $x^2$ e $y^2$ tienen signos opuestos, por lo que la frontera es una hipérbola.
$$
\begin{aligned}
(x^2 - 2x) - 4(y^2 + 4y) - 19 &\leq 0 \\[6pt]
(x - 1)^2 - 1 - 4(y + 2)^2 + 16 - 19 &\leq 0 \\[6pt]
(x - 1)^2 - 4(y + 2)^2 &\leq 4 \\[6pt]
\frac{(x - 1)^2}{4} - (y + 2)^2 &\leq 1
\end{aligned}
$$
El centro es $(1, -2)$, los vértices son $(-1, -2)$ y $(3, -2)$ y las asíntotas son $y + 2 = \pm \dfrac{1}{2} (x - 1)$. El primer miembro es menor o igual que $1$, por lo que las soluciones forman la **región entre las dos ramas**, incluidas ambas ramas.

::grafico{regione="(x-1)^2/4-(y+2)^2<=1" xmin=-4 xmax=6 ymin=-7 ymax=3 uguale=1 segmenti="-4,-4.5,6,0.5;-4,0.5,6,-4.5" punti="1,-2,pieno,C" titolo="$\dfrac{(x - 1)^2}{4} - (y + 2)^2 \leq 1$ con las asíntotas"}
:::

:::osservazione{#iperboli-degeneri titolo="Pares de rectas"}
La ecuación $x^2 - y^2 = 0$ equivale a $(x - y)(x + y) = 0$, es decir, a las dos rectas $y = x$ e $y = -x$. La inecuación $x^2 - y^2 > 0$ equivale a $|x| > |y|$ y describe los dos ángulos opuestos que contienen el eje $x$. Del mismo modo, $xy > 0$ describe el primer y el tercer cuadrante, sin incluir los ejes.

<div class="figure-affiancate">

::grafico{regione="x^2-y^2>0" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$x^2 - y^2 > 0$"}

::grafico{regione="x*y>0" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$xy > 0$"}

</div>
:::

## Identificación de la cónica y procedimiento

:::teorema{#riconoscere-la-conica titolo="Identificación de la cónica a partir de los coeficientes"}
En la ecuación $Ax^2 + By^2 + Cx + Dy + E = 0$, sin el término $xy$, la curva se identifica a partir de los coeficientes de $x^2$ e $y^2$.

| Coeficientes | Curva |
| --- | --- |
| $A = B \neq 0$ | circunferencia |
| $A$ y $B$ del mismo signo, $A \neq B$ | elipse |
| $A$ y $B$ de signos opuestos | hipérbola |
| $B = 0$, $A \neq 0$, $D \neq 0$ | parábola de eje vertical |
| $A = 0$, $B \neq 0$, $C \neq 0$ | parábola de eje horizontal |

Después de completar cuadrados pueden aparecer los casos degenerados: un punto, ningún punto, un par de rectas. La identificación indica de inmediato qué forma canónica se debe buscar y, por tanto, qué región cabe esperar.

En este capítulo el término $xy$ solo aparece en la hipérbola $xy = k$. Las cónicas con el término $xy$ tienen los ejes girados y se estudian en Álgebra lineal, en el capítulo sobre cónicas y cuádricas. Las formas canónicas de las cónicas y el procedimiento para completar el cuadrado se explican en el Curso preparatorio, en el capítulo de geometría analítica.
:::

:::osservazione{#procedimento titolo="Procedimiento"}
La resolución gráfica de una inecuación consta de cuatro pasos.

1. Se pasan todos los términos al primer miembro para comparar $F(x, y)$ con $0$, o se despeja una variable.
2. Se identifica la curva $F(x, y) = 0$ y se traza con línea continua para $\leq$, $\geq$, $=$ y con línea discontinua para $<$, $>$, $\neq$.
3. Se determina el signo de $F$ en cada región mediante la regla de la variable despejada o con un punto de prueba.
4. Se colorean las regiones en las que se cumple la inecuación.
:::

:::osservazione{#tabella-riassuntiva titolo="Tabla resumen"}
En las rectas y las parábolas el primer miembro es la variable despejada, $y$ o $x$.

| Frontera | Primer miembro menor | Primer miembro mayor |
| --- | --- | --- |
| $y = mx + q$ | por debajo de la recta | por encima de la recta |
| $x = k$ | a la izquierda | a la derecha |
| $y = ax^2 + bx + c$ | por debajo de la parábola | por encima de la parábola |
| $x = ay^2 + by + c$ | a la izquierda de la parábola | a la derecha de la parábola |
| $(x - x_0)^2 + (y - y_0)^2 = r^2$ | puntos interiores | puntos exteriores |
| $\dfrac{(x - x_0)^2}{a^2} + \dfrac{(y - y_0)^2}{b^2} = 1$ | puntos interiores | puntos exteriores |
| $\dfrac{(x - x_0)^2}{a^2} - \dfrac{(y - y_0)^2}{b^2} = 1$ | entre las dos ramas | regiones interiores a las ramas |
| $xy = k$, con $k > 0$ | entre las dos ramas | más allá de las ramas |
:::

## Curvas que no son cónicas

La regla de la variable despejada es válida para la gráfica de cualquier función, por lo que las regiones delimitadas por funciones exponenciales, logarítmicas y trigonométricas se representan del mismo modo.

:::definizione{#regioni-con-grafici titolo="Regiones delimitadas por la gráfica de una función"}
Sea $f$ una función definida en un intervalo $I$. La inecuación $y > f(x)$ describe los puntos situados por encima de la gráfica de $f$ y la inecuación $y < f(x)$, los situados por debajo, **solo para las abscisas** $x \in I$. Por tanto, la condición de existencia de $f$ forma parte de la descripción de la región: la inecuación $y < \ln x$ equivale al sistema formado por $x > 0$ e $y < \ln x$.

<div class="figure-affiancate">

::grafico{regione="y>exp(x)" xmin=-4 xmax=3 ymin=-1 ymax=6 uguale=1 titolo="$y > e^x$"}

::grafico{regione="y<log(x)" xmin=-1 xmax=6 ymin=-4 ymax=3 uguale=1 titolo="$y < \ln x$: la región se encuentra a la derecha del eje $y$"}

::grafico{regione="y>=sin(x); y<=1" xmin=-7 xmax=7 ymin=-2 ymax=2 uguale=1 titolo="$\sin x \leq y \leq 1$"}

::grafico{regione="x>=0; y<=sqrt(x)" xmin=-1 xmax=6 ymin=-3 ymax=4 uguale=1 tracce=0 titolo="$y \leq \sqrt{x}$: la curva es la mitad superior de $x = y^2$"}

</div>
:::

:::teorema{#funzioni-monotone titolo="Inecuaciones con logaritmos, exponenciales y raíces"}
Sean $F$ y $G$ dos expresiones en $x$ e $y$. Las funciones $\ln t$, $e^t$ y $\sqrt{t}$ son estrictamente crecientes, por lo que conservan el sentido de las desigualdades.

- $\ln F \geq 0$ equivale a $F \geq 1$ y $\ln F < 0$ equivale a $0 < F < 1$;
- $e^F > e^G$ equivale a $F > G$;
- $\sqrt{F} \leq c$, con $c \geq 0$, equivale a $0 \leq F \leq c^2$;
- $|F| \leq c$, con $c \geq 0$, equivale a $-c \leq F \leq c$.

Mediante estas equivalencias, una inecuación que contiene una función trascendente se reduce a una inecuación entre expresiones algebraicas y la frontera vuelve a ser una recta o una cónica.
:::

:::esempio{titolo="Dos dominios cuyo estudio se reduce al de una cónica"}
La función $f(x, y) = \sqrt{\ln(x^2 + y^2 - 1)}$ está definida donde $\ln(x^2 + y^2 - 1) \geq 0$, es decir, donde $x^2 + y^2 - 1 \geq 1$. Por tanto, el dominio es el conjunto $x^2 + y^2 \geq 2$, formado por los puntos exteriores a la circunferencia de centro en el origen y radio $\sqrt{2}$, incluida la propia circunferencia.

La función $g(x, y) = \arcsin(x^2 + y^2 - 2)$ está definida donde $-1 \leq x^2 + y^2 - 2 \leq 1$, es decir, donde $1 \leq x^2 + y^2 \leq 3$. El dominio es la **corona circular** comprendida entre las circunferencias de radios $1$ y $\sqrt{3}$, incluidas ambas.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2>=2" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Dominio de $f$: $x^2 + y^2 \geq 2$"}

::grafico{regione="x^2+y^2>=1; x^2+y^2<=3" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Dominio de $g$: $1 \leq x^2 + y^2 \leq 3$"}

</div>
:::

## Sistemas, productos y cocientes

:::definizione{#sistema-di-disequazioni titolo="Sistema de inecuaciones"}
Las soluciones de un sistema son los puntos que satisfacen *todas* las inecuaciones, es decir, la **intersección** de las regiones. Cada tramo de la frontera se representa según el signo de su inecuación. Un punto en el que una frontera incluida se corta con una frontera excluida no pertenece a la región.

<div class="figure-affiancate">

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 punti="-1,1,pieno;2,4,pieno" titolo="$y \geq x^2$ e $y \leq x + 2$: las curvas se cortan en $(-1, 1)$ y $(2, 4)$"}

::grafico{regione="x^2+y^2>=1; x^2+y^2<=4; x>=0; y>=0" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="$1 \leq x^2 + y^2 \leq 4$ con $x \geq 0$ e $y \geq 0$"}

::grafico{regione="x>=y^2; x<4" xmin=-1 xmax=6 ymin=-3.5 ymax=3.5 uguale=1 punti="4,2,vuoto;4,-2,vuoto" titolo="$x \geq y^2$ y $x < 4$: se excluyen los puntos $(4, \pm 2)$"}

</div>

Los dominios de las funciones de dos variables se describen casi siempre mediante sistemas, porque cada raíz, logaritmo o denominador añade una condición.
:::

:::esempio{titolo="Un dominio con tres signos distintos"}
La función $f(x, y) = \dfrac{\sqrt{y - x^2}}{\ln(4 - x^2 - y^2)}$ está definida donde el radicando es mayor o igual que cero, el argumento del logaritmo es mayor que cero y el denominador es distinto de cero. El logaritmo se anula cuando su argumento vale $1$, es decir, cuando $x^2 + y^2 = 3$.
$$
\begin{cases}
y \geq x^2 \\[4pt]
x^2 + y^2 < 4 \\[4pt]
x^2 + y^2 \neq 3
\end{cases}
$$
El dominio es la parte del círculo de radio $2$ situada por encima de la parábola, de la que se excluye el arco de circunferencia de radio $\sqrt{3}$. Se incluye la parábola y se excluyen las dos circunferencias.

::grafico{regione="y>=x^2; x^2+y^2<4; x^2+y^2!=3" xmin=-3 xmax=3 ymin=-2.5 ymax=3.5 uguale=1 punti="1.2496,1.5616,vuoto;-1.2496,1.5616,vuoto;1.1414,1.3028,vuoto;-1.1414,1.3028,vuoto" titolo="El dominio de $f$"}
:::

:::teorema{#prodotto-e-quoziente titolo="Producto y cociente"}
La inecuación $F(x, y) \cdot G(x, y) > 0$ se cumple en los puntos en los que $F$ y $G$ tienen el mismo signo. Las curvas $F = 0$ y $G = 0$ dividen el plano en regiones. En cada una se determina el signo de $F$ y el de $G$ y se aplica la regla de los signos, como en el estudio del signo de Cálculo I. Para un cociente, el procedimiento es el mismo y la curva en la que se anula el denominador queda *siempre* excluida.

<div class="figure-affiancate">

::grafico{regione="x^2+y^2>=1; y>=x | x^2+y^2<=1; y<=x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="$(x^2 + y^2 - 1)(y - x) \geq 0$"}

::grafico{regione="y>=x^2; x^2+y^2>4 | y<=x^2; x^2+y^2<4" xmin=-3.5 xmax=3.5 ymin=-3 ymax=4 uguale=1 punti="1.2496,1.5616,vuoto;-1.2496,1.5616,vuoto" titolo="$\dfrac{y - x^2}{x^2 + y^2 - 4} \geq 0$: se incluye la parábola y se excluye la circunferencia"}

</div>
:::

:::osservazione{#valore-assoluto-nel-piano titolo="Valor absoluto"}
Una inecuación con valores absolutos se resuelve distinguiendo casos según el signo de los argumentos. Cada caso es un sistema y la región es la unión de las regiones de los distintos casos. En la inecuación $|x| + |y| \leq 1$, en el primer cuadrante se obtiene $x + y \leq 1$ y en los demás cuadrantes se obtienen las rectas simétricas. La región es el cuadrado de vértices $(\pm 1, 0)$ y $(0, \pm 1)$.

<div class="figure-affiancate">

::grafico{regione="abs(x)+abs(y)<=1" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 titolo="$|x| + |y| \leq 1$"}

::grafico{regione="y>=abs(x)" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 titolo="$y \geq |x|$"}

</div>
:::

## Dominios normales para las integrales dobles

En las integrales dobles, la región viene dada mediante una figura o un sistema y debe reescribirse de modo que se puedan identificar los límites de integración.

:::definizione{#dominio-normale-x titolo="Dominio normal respecto del eje x"}
Un conjunto $D$ es un **dominio normal respecto del eje** $x$ si se puede escribir de la forma
$$
D = \{ (x, y) : a \leq x \leq b,\ g_1(x) \leq y \leq g_2(x) \}
$$
donde $g_1$ y $g_2$ son funciones continuas en $[a, b]$ y $g_1 \leq g_2$. Toda recta vertical de abscisa comprendida entre $a$ y $b$ corta a $D$ en un único segmento que va desde la gráfica de $g_1$, en la parte inferior, hasta la gráfica de $g_2$, en la parte superior.

En la figura, el control deslizante desplaza el segmento vertical por la región comprendida entre $y = x^2$ e $y = x + 2$. Para cada $x$ se leen la ordenada de entrada y la de salida.

::cursore{tipo="sezione-verticale" titolo="Segmentos verticales: desde $y = x^2$ hasta $y = x + 2$ para cada $x$ entre $-1$ y $2$"}
:::

:::definizione{#dominio-normale-y titolo="Dominio normal respecto del eje y"}
Un conjunto $D$ es un **dominio normal respecto del eje** $y$ si se puede escribir de la forma
$$
D = \{ (x, y) : c \leq y \leq d,\ h_1(y) \leq x \leq h_2(y) \}
$$
donde $h_1$ y $h_2$ son funciones continuas en $[c, d]$ y $h_1 \leq h_2$. Toda recta horizontal de ordenada comprendida entre $c$ y $d$ corta a $D$ en un único segmento que va desde la curva $x = h_1(y)$, a la izquierda, hasta la curva $x = h_2(y)$, a la derecha.

Los extremos del intervalo fijo y las dos funciones pasan a ser los límites de la integral doble. Las fórmulas de reducción se encuentran en el capítulo sobre integrales dobles y triples.
:::

:::osservazione{#forma-normale titolo="Procedimiento para obtener la forma normal"}
1. Se representa la región y se hallan los puntos en que se cortan las curvas de la frontera.
2. Para la forma respecto del eje $x$, el intervalo $[a, b]$ es la proyección de la región sobre el eje $x$. Se despeja $y$ en las ecuaciones de las curvas de la frontera: la curva inferior es $g_1$ y la superior es $g_2$.
3. Para la forma respecto del eje $y$, el intervalo $[c, d]$ es la proyección sobre el eje $y$. Se despeja $x$: la curva de la izquierda es $h_1$ y la de la derecha es $h_2$.

Si la curva de entrada o de salida cambia a lo largo del intervalo, la función correspondiente está definida a trozos. Entonces se divide la región en varios dominios normales, uno por cada tramo, y la integral doble es la suma de las integrales sobre cada uno de los dominios.
:::

:::esempio{titolo="La misma región en las dos formas"}
Sea $D$ la región comprendida entre la parábola $y = x^2$ y la recta $y = x + 2$, que se cortan en $(-1, 1)$ y $(2, 4)$.

Respecto del eje $x$, la proyección es el intervalo $[-1, 2]$. Cada segmento vertical entra por la parábola y sale por la recta, por lo que
$$
D = \{ (x, y) : -1 \leq x \leq 2,\ x^2 \leq y \leq x + 2 \} .
$$
Respecto del eje $y$, la proyección es el intervalo $[0, 4]$. Al despejar $x$, de la parábola se obtienen $x = -\sqrt{y}$ y $x = \sqrt{y}$, y de la recta se obtiene $x = y - 2$. La curva de la derecha es siempre $x = \sqrt{y}$. La curva de la izquierda es $x = -\sqrt{y}$ para $0 \leq y \leq 1$ y es la recta $x = y - 2$ para $1 \leq y \leq 4$, por lo que la función $h_1$ está definida a trozos. La región se expresa como unión de dos dominios normales, uno por cada tramo:
$$
\begin{gathered}
D_1 = \{ (x, y) : 0 \leq y \leq 1,\ -\sqrt{y} \leq x \leq \sqrt{y} \} \\[6pt]
D_2 = \{ (x, y) : 1 \leq y \leq 4,\ y - 2 \leq x \leq \sqrt{y} \}
\end{gathered}
$$
Respecto del eje $x$, los límites tienen **una sola expresión**, por lo que la integral doble se calcula mediante una sola integral iterada. Respecto del eje $y$ se necesitan dos.

::cursore{tipo="sezione-orizzontale" valore=2.5 titolo="Segmentos horizontales: por debajo de $y = 1$ entran por la parábola y por encima entran por la recta"}
:::

:::esempio{titolo="Tres regiones frecuentes"}
<div class="figure-affiancate">

::grafico{regione="y<=x; y>=0; x<=2" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 tracce=0 linee="1.3,0 1.3,1.3" punti="1.3,0,pieno;1.3,1.3,pieno" titolo="Triángulo de vértices $(0, 0)$, $(2, 0)$, $(2, 2)$"}

::grafico{regione="x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 linee="1,-1.732 1,1.732" punti="1,-1.732,pieno;1,1.732,pieno" titolo="Círculo $x^2 + y^2 \leq 4$"}

::grafico{regione="x>=y^2; x<=4" xmin=-1 xmax=6 ymin=-3.5 ymax=3.5 uguale=1 tracce=0 linee="1,1 4,1" punti="1,1,pieno;4,1,pieno" titolo="Región entre $x = y^2$ y $x = 4$"}

</div>

- **Triángulo.** Respecto del eje $x$: $0 \leq x \leq 2$, $0 \leq y \leq x$. Respecto del eje $y$: $0 \leq y \leq 2$, $y \leq x \leq 2$.
- **Círculo.** Respecto del eje $x$: $-2 \leq x \leq 2$, $-\sqrt{4 - x^2} \leq y \leq \sqrt{4 - x^2}$. Respecto del eje $y$: $-2 \leq y \leq 2$, $-\sqrt{4 - y^2} \leq x \leq \sqrt{4 - y^2}$.
- **Región entre $x = y^2$ y $x = 4$.** Respecto del eje $x$: $0 \leq x \leq 4$, $-\sqrt{x} \leq y \leq \sqrt{x}$. Respecto del eje $y$: $-2 \leq y \leq 2$, $y^2 \leq x \leq 4$.
:::

:::osservazione{#regioni-non-normali titolo="Regiones que no son normales"}
La corona $1 \leq x^2 + y^2 \leq 4$ no es un dominio normal respecto del eje $x$, porque la recta vertical $x = 0$ la corta en dos segmentos. Por simetría, tampoco es normal respecto del eje $y$. Una región de este tipo se divide en varios dominios normales o se describe en coordenadas polares.

::grafico{regione="x^2+y^2>=1; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 linee="0,1 0,2;0,-2 0,-1" punti="0,1,pieno;0,2,pieno;0,-1,pieno;0,-2,pieno" titolo="La recta $x = 0$ corta la corona en dos segmentos"}
:::

:::definizione{#regioni-polari titolo="Círculos, coronas y sectores en coordenadas polares"}
En las **coordenadas polares** $x = \rho \cos\theta$, $y = \rho \sin\theta$, el número $\rho \geq 0$ es la distancia del punto al origen y $\theta$ es el ángulo que forma el punto con el semieje positivo de las $x$. Se cumple $x^2 + y^2 = \rho^2$, por lo que las regiones delimitadas por circunferencias con centro en el origen y por semirrectas que parten del origen tienen límites constantes.

| Región | En coordenadas polares |
| --- | --- |
| $x^2 + y^2 \leq 4$ | $0 \leq \rho \leq 2,\ \ 0 \leq \theta \leq 2\pi$ |
| $1 \leq x^2 + y^2 \leq 4$ | $1 \leq \rho \leq 2,\ \ 0 \leq \theta \leq 2\pi$ |
| $x^2 + y^2 \leq 4$ con $y \geq 0$ | $0 \leq \rho \leq 2,\ \ 0 \leq \theta \leq \pi$ |
| $1 \leq x^2 + y^2 \leq 4$ con $x \geq 0$, $y \geq 0$ | $1 \leq \rho \leq 2,\ \ 0 \leq \theta \leq \dfrac{\pi}{2}$ |
| $x^2 + y^2 \leq 4$ con $y \geq x$ | $0 \leq \rho \leq 2,\ \ \dfrac{\pi}{4} \leq \theta \leq \dfrac{5\pi}{4}$ |
| $x^2 + y^2 \leq 2x$ | $-\dfrac{\pi}{2} \leq \theta \leq \dfrac{\pi}{2},\ \ 0 \leq \rho \leq 2\cos\theta$ |

En la última fila, la inecuación se convierte en $\rho^2 \leq 2\rho\cos\theta$, es decir, $\rho \leq 2\cos\theta$, lo que exige $\cos\theta \geq 0$. El teorema del cambio de variables, con el factor $\rho$ en la integral, se encuentra en el capítulo sobre integrales dobles y triples.
:::

## Interior, frontera y vértices para el estudio de máximos y mínimos

Al estudiar los máximos y mínimos en un conjunto, los candidatos se buscan por separado en los puntos interiores, en los tramos de la frontera y en los vértices. Por tanto, es necesario identificar el conjunto y descomponerlo en estas partes.

:::definizione{#scomposizione-di-una-regione titolo="Descomposición de una región"}
Sea $D$ una región descrita por un sistema de inecuaciones con los signos $\leq$ y $\geq$, delimitada por rectas y cónicas no degeneradas.

- Los **puntos interiores** son aquellos en los que todas las inecuaciones se cumplen con desigualdad estricta.
- Un **tramo de la frontera** se obtiene cuando una inecuación se convierte en una igualdad y las demás se mantienen. Es un arco de curva y se expresa mediante la ecuación de la curva y el intervalo en el que varía la variable libre.
- Los **vértices** son los puntos en que se encuentran dos tramos y se hallan resolviendo el sistema de las dos ecuaciones.

En cada tramo de la frontera, la función $f(x, y)$ se convierte en una función de una sola variable que se estudia con los métodos de Cálculo I. El método completo se encuentra en el capítulo sobre máximos y mínimos.
:::

:::esempio{titolo="Descomposición de tres conjuntos"}
Sea $D$ la región descrita por $y \geq x^2$ e $y \leq x + 2$.

- Puntos interiores: $x^2 < y < x + 2$.
- Primer tramo de la frontera: el arco de parábola $y = x^2$ con $-1 \leq x \leq 2$. En este tramo se estudia $f(x, x^2)$.
- Segundo tramo de la frontera: el segmento $y = x + 2$ con $-1 \leq x \leq 2$. En este tramo se estudia $f(x, x + 2)$.
- Vértices: $A(-1, 1)$ y $B(2, 4)$.

En el semicírculo $x^2 + y^2 \leq 4$ con $y \geq 0$, la semicircunferencia se expresa mediante $x = 2\cos t$, $y = 2\sin t$ con $0 \leq t \leq \pi$, el diámetro se expresa mediante $y = 0$ con $-2 \leq x \leq 2$ y los vértices son $(\pm 2, 0)$. El triángulo $x \geq 0$, $y \geq 0$, $x + y \leq 3$ tiene tres lados y los tres vértices $(0, 0)$, $(3, 0)$, $(0, 3)$.

<div class="figure-affiancate">

::grafico{regione="y>=x^2; y<=x+2" xmin=-3 xmax=4 ymin=-1 ymax=6 uguale=1 punti="-1,1,pieno,A;2,4,pieno,B" titolo="Arco de parábola, segmento y vértices $A$, $B$"}

::grafico{regione="y>=0; x^2+y^2<=4" xmin=-3 xmax=3 ymin=-2 ymax=4 uguale=1 tracce=0 punti="-2,0,pieno;2,0,pieno" titolo="Semicircunferencia, diámetro y dos vértices"}

::grafico{regione="x>=0; y>=0; x+y<=3" xmin=-1 xmax=4 ymin=-1 ymax=4 uguale=1 tracce=0 punti="0,0,pieno;3,0,pieno;0,3,pieno" titolo="Tres lados y tres vértices"}

</div>
:::

:::definizione{#vincolo-di-uguaglianza titolo="Restricción de igualdad"}
En los problemas de máximos y mínimos condicionados, el conjunto viene descrito por una ecuación $g(x, y) = 0$ llamada **restricción**. El conjunto es entonces solo la curva, sin puntos interiores, y se identifica por los coeficientes de $x^2$ e $y^2$, al igual que las fronteras de las regiones.

Al dividir la restricción $x^2 + 4y^2 = 4$ por $4$ se obtiene $\dfrac{x^2}{4} + y^2 = 1$. Es la elipse de centro en el origen y semiejes $a = 2$ y $b = 1$, que se recorre mediante $x = 2\cos t$, $y = \sin t$, $0 \leq t \leq 2\pi$. Identificar la curva permite parametrizarla y saber si es un conjunto acotado.

::grafico{regione="x^2+4*y^2=4" xmin=-3 xmax=3 ymin=-2 ymax=2 uguale=1 titolo="La restricción $x^2 + 4y^2 = 4$"}
:::

:::definizione{#limitati-e-chiusi titolo="Conjuntos acotados y conjuntos cerrados"}
Un conjunto del plano es **acotado** si está contenido en un círculo. Un conjunto descrito por un sistema en el que solo aparecen los signos $\leq$, $\geq$, $=$, con funciones continuas, es **cerrado**.

| Conjunto | Acotado |
| --- | --- |
| circunferencia, elipse | sí |
| círculo, puntos interiores a una elipse, corona circular | sí |
| recta, parábola, hipérbola | no |
| semiplano, franja, puntos exteriores a una circunferencia o a una elipse | no |
| regiones delimitadas por una sola parábola o una sola hipérbola | no |

En un conjunto cerrado y acotado, una función continua alcanza un máximo y un mínimo absolutos por el **teorema de Weierstrass**. Por tanto, comprobar que el conjunto es cerrado y acotado garantiza, antes de efectuar ningún cálculo, que existen el máximo y el mínimo. Las definiciones de conjunto abierto, cerrado y conexo se encuentran en el capítulo sobre funciones de varias variables.
:::
