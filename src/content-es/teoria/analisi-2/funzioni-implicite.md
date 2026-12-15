---
titolo: Funciones implícitas
sommario: Cuándo una ecuación F(x, y) = 0 define una función y = φ(x), cómo se calculan las derivadas de φ sin conocerla y cómo se extiende el resultado a las superficies y a los sistemas.
---

## El problema

:::definizione{#equazione-implicita titolo="Ecuación implícita y conjunto de ceros"}
Sea $F : A \subseteq \mathbb{R}^2 \to \mathbb{R}$. La ecuación $F(x, y) = 0$ determina el **conjunto de ceros**
$$
Z = \{ (x, y) \in A : F(x, y) = 0 \},
$$
también llamado **curva de nivel cero** de $F$. Muchas curvas del plano se presentan de esta forma y *no* como gráficas, por ejemplo, la circunferencia $x^2 + y^2 - 1 = 0$, la elipse $\dfrac{x^2}{4} + y^2 - 1 = 0$ y la curva $x^3 + y^3 - 2xy = 0$. El problema de este capítulo consiste en determinar si, cerca de un punto de $Z$, el conjunto $Z$ coincide con la gráfica de una función $y = \varphi(x)$ y, en tal caso, calcular sus derivadas.

::grafico{curve="2*tan(t)/(1+tan(t)^3),2*tan(t)^2/(1+tan(t)^3),-1.53,1.56" segmenti="0.5,-1.8,0.5,2" punti="0.5,-1.0575,pieno;0.5,0.1271,pieno;0.5,0.9304,pieno" xmin=-2 xmax=2 ymin=-1.8 ymax=2 uguale=1 titolo="La curva $x^3 + y^3 - 2xy = 0$ queda cortada por la recta $x = \dfrac{1}{2}$ en tres puntos, por lo que la curva no es la gráfica de una función $y = \varphi(x)$"}

:::

:::definizione{#funzione-definita-implicitamente titolo="Función definida implícitamente"}
Sea $(x_0, y_0) \in Z$. Una función $\varphi : I \to \mathbb{R}$, donde $I$ es un entorno de $x_0$, está **definida implícitamente** por la ecuación $F(x, y) = 0$ cerca de $(x_0, y_0)$ si
$$
\begin{cases}
\varphi(x_0) = y_0 \\[4pt]
F(x, \varphi(x)) = 0 \quad \text{para todo } x \in I .
\end{cases}
$$
La noción es **local**, ya que la misma ecuación puede definir funciones distintas cerca de puntos distintos de la curva y puede no definir ninguna cerca de algunos puntos.
:::

:::esempio{titolo="La circunferencia no es una gráfica, aunque sí lo es localmente"}
Para $F(x, y) = x^2 + y^2 - 1$ el conjunto de ceros es la circunferencia unidad, que **no es la gráfica** de ninguna función $y = \varphi(x)$, ya que a cada $x \in (-1, 1)$ le corresponden *dos* puntos de la curva. Cerca del punto $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$ la curva coincide con la gráfica de $\varphi(x) = \sqrt{1 - x^2}$ y cerca de $\left( \dfrac{3}{5}, -\dfrac{4}{5} \right)$, con la gráfica de $-\sqrt{1 - x^2}$. Cerca de $(1, 0)$ **ninguna función** de $x$ describe la curva, porque todo entorno de $(1, 0)$ contiene, para un mismo valor $x < 1$, dos puntos de la circunferencia.

::grafico{f="sqrt(1-x*x)" xmin=-1.6 xmax=1.6 ymin=-0.3 ymax=1.4 uguale=1 punti="0.6,0.8,pieno" titolo="En la rama superior de la circunferencia, cerca de $\left(\dfrac{3}{5}, \dfrac{4}{5}\right)$, la curva es la gráfica de $y = \sqrt{1 - x^2}$"}

:::

:::osservazione
En general no es posible resolver $F(x, y) = 0$ respecto de $y$ por vía algebraica. La ecuación $y^5 + y + x = 0$ asocia a cada $x$ un *único* valor de $y$, puesto que la función $y \mapsto y^5 + y$ es estrictamente creciente y toma todos los valores reales. Sin embargo, la solución $y = \varphi(x)$ no se expresa mediante funciones elementales. El **teorema de Dini** garantiza la existencia, la unicidad local y la regularidad de la función implícita *sin* dar su expresión y proporciona sus derivadas.
:::

## El teorema de Dini

::::teorema{#teorema-di-dini titolo="Teorema de Dini (dos variables)"}
Sea $F$ de clase $C^1$ en un abierto $A \subseteq \mathbb{R}^2$ y sea $(x_0, y_0) \in A$ tal que
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_y(x_0, y_0) \neq 0 .
\end{cases}
$$
Entonces existen un entorno $I$ de $x_0$, un entorno $J$ de $y_0$ y una **única función** $\varphi : I \to J$ tal que $\varphi(x_0) = y_0$ y $F(x, \varphi(x)) = 0$ para todo $x \in I$. Además, $\varphi$ es **de clase** $C^1$ en $I$ y
$$
\varphi'(x) = -\,\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))} .
$$
El teorema se aplica en dos etapas. Primero se comprueban las dos condiciones en el punto dado y luego se calcula $\varphi'(x_0) = -\dfrac{F_x(x_0, y_0)}{F_y(x_0, y_0)}$ con los valores de las derivadas parciales en el punto, *sin* conocer $\varphi$.

:::dimostrazione
Supongamos que $F_y(x_0, y_0) > 0$ (en el caso contrario se razona con $-F$). Puesto que $F_y$ es continua, por la **conservación del signo** existe un rectángulo $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b] \subseteq A$ en el que $F_y > 0$. Por tanto, para cada $x$ fijo la función $y \mapsto F(x, y)$ es estrictamente creciente en $[y_0 - b, y_0 + b]$. Puesto que $F(x_0, y_0) = 0$, se tiene $F(x_0, y_0 - b) < 0 < F(x_0, y_0 + b)$. Por la continuidad de $F$ existe entonces $\delta \in (0, a]$ tal que
$$
F(x, y_0 - b) < 0 < F(x, y_0 + b) \qquad \text{para todo } x \in I = (x_0 - \delta,\, x_0 + \delta) .
$$
Fijado $x \in I$, la función continua $y \mapsto F(x, y)$ toma valores de signos opuestos en los extremos de $[y_0 - b, y_0 + b]$, por lo que, según el **teorema de Bolzano**, existe $y \in (y_0 - b, y_0 + b)$ tal que $F(x, y) = 0$. Este valor de $y$ es único por la monotonía estricta y se define $\varphi(x) = y$.

::grafico{f="sqrt(1-x*x)" segmenti="0.4,0.5,0.8,0.5;0.4,1.1,0.8,1.1;0.4,0.5,0.4,1.1;0.8,0.5,0.8,1.1" punti="0.6,0.8,pieno" etichette="0.47,0.43,F < 0;0.47,1.15,F > 0;0.85,0.95,R" xmin=-0.2 xmax=1.4 ymin=-0.15 ymax=1.35 uguale=1 titolo="En el caso de $F(x, y) = x^2 + y^2 - 1$ cerca de $(x_0, y_0) = \left(\dfrac{3}{5}, \dfrac{4}{5}\right)$, en el rectángulo $R$ la función es negativa en el lado inferior y positiva en el superior, y para cada $x$ el cero es único"}

Para obtener la fórmula de la derivada se considera el cociente incremental. Si se toma $P = (x, \varphi(x))$ y $v = (h, \varphi(x + h) - \varphi(x))$, los puntos $P$ y $P + v$ pertenecen al rectángulo y $F(P) = F(P + v) = 0$. Por el **teorema de Lagrange** aplicado a lo largo del segmento, existe un punto $Q_h$ del segmento tal que
$$
0 = F(P + v) - F(P) = F_x(Q_h)\, h + F_y(Q_h) \bigl( \varphi(x + h) - \varphi(x) \bigr) ,
$$
por lo que
$$
\frac{\varphi(x + h) - \varphi(x)}{h} = -\,\frac{F_x(Q_h)}{F_y(Q_h)} .
$$
En $R$ la función $|F_x|$ está acotada y $F_y$ tiene un mínimo positivo, por lo que el cociente incremental está acotado y $\varphi(x + h) \to \varphi(x)$ cuando $h \to 0$, es decir, $\varphi$ es continua. En consecuencia, $Q_h \to (x, \varphi(x))$ cuando $h \to 0$ y, puesto que $F_x$ y $F_y$ son continuas, el cociente incremental tiende a $-\dfrac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$. Por tanto, $\varphi$ es derivable y su derivada es la indicada en el enunciado, que es continua por ser composición de funciones continuas, de modo que $\varphi$ es de clase $C^1$.
:::
::::

:::richiamo{titolo="Teorema de Bolzano"}
Si $g$ es continua en $[a, b]$ y $g(a)\, g(b) < 0$, existe $c \in (a, b)$ tal que $g(c) = 0$.
:::

:::richiamo{titolo="Teorema de Lagrange a lo largo de un segmento"}
Si $F$ es diferenciable en un abierto que contiene el segmento de extremos $P$ y $P + v$, existe $t \in (0, 1)$ tal que $F(P + v) - F(P) = \nabla F(P + t\,v) \cdot v$.
:::

:::esempio{titolo="Aplicación a la circunferencia"}
$F(x, y) = x^2 + y^2 - 1$ en el punto $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$. Se tiene $F\!\left( \dfrac{3}{5}, \dfrac{4}{5} \right) = \dfrac{9}{25} + \dfrac{16}{25} - 1 = 0$ y $F_y\!\left( \dfrac{3}{5}, \dfrac{4}{5} \right) = \dfrac{8}{5} \neq 0$, por lo que se aplica el **teorema de Dini** y
$$
\varphi'\!\left( \tfrac{3}{5} \right)
= -\,\frac{F_x}{F_y}
= -\,\frac{2 \cdot \dfrac{3}{5}}{2 \cdot \dfrac{4}{5}}
= -\,\frac{3}{4} .
$$
El valor coincide con la derivada de $\sqrt{1 - x^2}$ en $x = \dfrac{3}{5}$, que en este caso se conoce. El teorema da el mismo resultado incluso cuando *no* existe la forma explícita.
:::

:::osservazione{#scambio-delle-variabili titolo="Intercambio de las variables"}
El teorema sigue siendo válido con los papeles de $x$ e $y$ **intercambiados**. Si $F(x_0, y_0) = 0$ y $F_x(x_0, y_0) \neq 0$, cerca del punto la curva es la gráfica de una función $x = \psi(y)$ con $\psi'(y) = -\dfrac{F_y}{F_x}$. Por tanto, en los puntos de la curva en los que $F_y = 0$ y $F_x \neq 0$, la curva sigue siendo localmente una gráfica respecto de la otra variable y la recta tangente es **vertical**. En los puntos en los que $F_x$ y $F_y$ son *ambas* nulas, el teorema no proporciona información en ninguna de las dos direcciones. Estos puntos se llaman **singulares** y deben estudiarse directamente.

::grafico{curve="cos(t),sin(t),0,6.29" segmenti="1,-1.3,1,1.3" punti="1,0,pieno" xmin=-1.6 xmax=2 ymin=-1.4 ymax=1.4 uguale=1 titolo="En la circunferencia $x^2 + y^2 = 1$, en el punto $(1, 0)$ se tiene $F_y = 0$ y $F_x = 2$, la tangente es vertical y cerca del punto la curva es la gráfica de $x = \sqrt{1 - y^2}$"}

:::

:::attenzione
La condición $F_y(x_0, y_0) \neq 0$ es *suficiente*, pero no *necesaria*. Para $F(x, y) = (y - x^2)^2$ el gradiente es nulo en todos los puntos del conjunto de ceros y, sin embargo, el conjunto es la gráfica de la función $y = x^2$. Cuando no se cumplen las hipótesis, **no se descarta** la existencia de la función implícita. Hay que determinarla estudiando la ecuación.
:::

## Derivadas sucesivas de la función implícita

:::proposizione{#derivata-seconda-implicita titolo="Segunda derivada de la función implícita"}
Si $F$ es de clase $C^2$ y se puede aplicar el teorema de Dini, la función implícita $\varphi$ es **de clase** $C^2$ y
$$
\varphi''(x) = -\,\frac{F_{xx} F_y^2 - 2 F_{xy} F_x F_y + F_{yy} F_x^2}{F_y^3} ,
$$
con todas las derivadas parciales calculadas en $(x, \varphi(x))$. La fórmula se obtiene derivando respecto de $x$ la igualdad $\varphi' = -\dfrac{F_x}{F_y}$ mediante la **regla de la cadena** y sustituyendo de nuevo $\varphi'$. En los puntos en los que $\varphi'(x_0) = 0$, es decir, $F_x(x_0, y_0) = 0$, la fórmula se reduce a
$$
\varphi''(x_0) = -\,\frac{F_{xx}(x_0, y_0)}{F_y(x_0, y_0)} .
$$
:::

:::richiamo{titolo="Regla de la cadena"}
Si $F$ es diferenciable y $t \mapsto (x(t), y(t))$ es derivable, entonces $h(t) = F(x(t), y(t))$ es derivable y $h'(t) = F_x\, x'(t) + F_y\, y'(t)$.
:::

:::esempio{titolo="Método práctico de derivación de la identidad"}
En los ejercicios conviene **derivar dos veces la identidad** $F(x, \varphi(x)) = 0$ en vez de aplicar la fórmula. Para la circunferencia $x^2 + y^2 = 1$, con $y = \varphi(x)$, la primera derivación da $2x + 2y\,y' = 0$, de donde $y' = -\dfrac{x}{y}$. Al derivar de nuevo se obtiene $2 + 2(y')^2 + 2y\,y'' = 0$, por lo que
$$
y'' = -\,\frac{1 + (y')^2}{y}
= -\,\frac{1 + \dfrac{x^2}{y^2}}{y}
= -\,\frac{x^2 + y^2}{y^3}
= -\,\frac{1}{y^3} ,
$$
donde en el último paso se ha utilizado la **ecuación de la curva**.
:::

:::osservazione{#studio-locale-implicita titolo="Estudio local de la función implícita"}
Las derivadas primera y segunda permiten estudiar $\varphi$ *sin* conocerla. El signo de $\varphi' = -\dfrac{F_x}{F_y}$ a lo largo de la curva determina la **monotonía**. Los **puntos estacionarios** de $\varphi$ son los puntos de la curva en los que $F_x = 0$ (con $F_y \neq 0$), y en esos puntos el signo de $\varphi''(x_0) = -\dfrac{F_{xx}}{F_y}$ determina si $x_0$ es un punto de máximo local ($\varphi'' < 0$) o de mínimo local ($\varphi'' > 0$). El signo de $\varphi''$ determina además la **concavidad** de la rama de la curva.
:::

## Recta tangente a una curva de nivel

:::proposizione{#retta-tangente-implicita titolo="Recta tangente a una curva definida implícitamente"}
Sea $F$ de clase $C^1$ y supóngase que $F(x_0, y_0) = 0$ y $\nabla F(x_0, y_0) \neq (0, 0)$. La **recta tangente** a la curva de nivel en $(x_0, y_0)$ tiene por ecuación
$$
F_x(x_0, y_0)\,(x - x_0) + F_y(x_0, y_0)\,(y - y_0) = 0 .
$$
Si $F_y(x_0, y_0) \neq 0$, esta recta coincide con la tangente a la gráfica de la función implícita, $y = y_0 + \varphi'(x_0)(x - x_0)$, puesto que $\varphi'(x_0) = -\dfrac{F_x}{F_y}$. Si $F_y(x_0, y_0) = 0$ y $F_x(x_0, y_0) \neq 0$, la recta es **vertical**, $x = x_0$. Por tanto, la forma con el gradiente abarca los dos casos con una **única ecuación**.
:::

:::esempio
Recta tangente a la curva $x^2 + 3y^2 = 4$ en el punto $(1, 1)$. Si se toma $F(x, y) = x^2 + 3y^2 - 4$, se tiene $F(1, 1) = 0$, $F_x(1, 1) = 2$ y $F_y(1, 1) = 6$, por lo que la tangente es
$$
2(x - 1) + 6(y - 1) = 0,
\qquad \text{es decir} \qquad
x + 3y = 4 .
$$

::grafico{curve="2*cos(t),2/sqrt(3)*sin(t),0,6.29;t,(4-t)/3,-1.5,4" vettori="1,1,1.5,2.5,∇F" punti="1,1,pieno" xmin=-2.5 xmax=4.2 ymin=-1.6 ymax=2.8 uguale=1 titolo="La elipse $x^2 + 3y^2 = 4$, la recta tangente $x + 3y = 4$ en el punto $(1, 1)$ (a trazos) y el gradiente $\nabla F(1, 1) = (2, 6)$, representado a escala reducida, ortogonal a la tangente"}

:::

:::osservazione{#gradiente-ortogonale titolo="El gradiente es ortogonal a las curvas de nivel"}
La ecuación de la recta tangente se escribe $\nabla F(x_0, y_0) \cdot (x - x_0,\; y - y_0) = 0$, es decir, el gradiente es **ortogonal** a la recta tangente y, por tanto, a la curva de nivel. Esta propiedad se retoma en el capítulo sobre máximos y mínimos condicionados, donde sirve de fundamento al **método de los multiplicadores de Lagrange**.
:::

## El teorema de Dini en tres variables

:::teorema{#teorema-di-dini-tre-variabili titolo="Teorema de Dini (tres variables)"}
Sea $F$ de clase $C^1$ en un abierto $A \subseteq \mathbb{R}^3$ y sea $P_0 = (x_0, y_0, z_0) \in A$ tal que
$$
\begin{cases}
F(x_0, y_0, z_0) = 0 \\[4pt]
F_z(x_0, y_0, z_0) \neq 0 .
\end{cases}
$$
Entonces existen un entorno $U$ de $(x_0, y_0)$ y una **única función** $g : U \to \mathbb{R}$ de clase $C^1$ tal que $g(x_0, y_0) = z_0$ y $F(x, y, g(x, y)) = 0$ en $U$, con
$$
g_x = -\,\frac{F_x}{F_z},
\qquad
g_y = -\,\frac{F_y}{F_z},
$$
donde las derivadas parciales de $F$ se calculan en $(x, y, g(x, y))$. La demostración reproduce la del caso de dos variables, sustituyendo la variable $x$ por el par $(x, y)$. Las fórmulas se deducen derivando la identidad $F(x, y, g(x, y)) = 0$ respecto de $x$ y respecto de $y$. El teorema afirma que cerca de $P_0$ la superficie de nivel $F = 0$ es la **gráfica de una función de dos variables**, cuyas derivadas parciales en $(x_0, y_0)$ se pueden calcular.
:::

:::proposizione{#piano-tangente-implicito titolo="Plano tangente a una superficie de nivel"}
Bajo las hipótesis del teorema, el **plano tangente** a la superficie $F = 0$ en $P_0$ es el plano tangente a la gráfica de $g$,
$$
z = z_0 + g_x(x_0, y_0)(x - x_0) + g_y(x_0, y_0)(y - y_0) ,
$$
que, al sustituir las fórmulas de $g_x$ y $g_y$, se convierte en
$$
F_x(P_0)(x - x_0) + F_y(P_0)(y - y_0) + F_z(P_0)(z - z_0) = 0 .
$$
Esta forma es válida en todo punto de la superficie en el que $\nabla F(P_0) \neq (0,0,0)$, *cualquiera* que sea la variable respecto de la que se aplique el teorema. El gradiente de $F$ es el **vector normal** al plano tangente y, por tanto, es **ortogonal** a la superficie de nivel.
:::

:::esempio
Plano tangente a la esfera $x^2 + y^2 + z^2 = 9$ en el punto $(1, 2, 2)$. Si se toma $F(x, y, z) = x^2 + y^2 + z^2 - 9$, se tiene $F(1, 2, 2) = 0$ y $\nabla F(1, 2, 2) = (2, 4, 4) \neq (0,0,0)$, por lo que el plano tangente es
$$
2(x - 1) + 4(y - 2) + 4(z - 2) = 0,
\qquad \text{es decir} \qquad
x + 2y + 2z = 9 .
$$
Puesto que $F_z(1,2,2) = 4 \neq 0$, cerca del punto la esfera es la **gráfica de una función** $z = g(x, y)$ con $g_x(1, 2) = -\dfrac{2}{4} = -\dfrac{1}{2}$ y $g_y(1, 2) = -1$.
:::

## Sistemas de ecuaciones y matriz jacobiana

:::teorema{#dini-per-sistemi titolo="El teorema de Dini para sistemas"}
Sean $F, G$ de clase $C^1$ en un abierto de $\mathbb{R}^3$ y sea $P_0 = (x_0, y_0, z_0)$ una solución del sistema
$$
\begin{cases}
F(x, y, z) = 0 \\[4pt]
G(x, y, z) = 0 .
\end{cases}
$$
Si el **determinante jacobiano** respecto de las variables $(y, z)$ es distinto de cero en $P_0$,
$$
\frac{\partial(F, G)}{\partial(y, z)}(P_0)
= \det \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix}(P_0) \neq 0 ,
$$
entonces, cerca de $P_0$, el sistema define dos funciones $y = y(x)$ y $z = z(x)$ de clase $C^1$ con $y(x_0) = y_0$ y $z(x_0) = z_0$. Geométricamente, cerca de $P_0$ la intersección de las dos superficies de nivel es una **curva** parametrizada por $x$. Las derivadas $y'(x_0)$ y $z'(x_0)$ se obtienen derivando las dos identidades respecto de $x$ y resolviendo el **sistema lineal** resultante. El mismo enunciado es válido en general para $m$ ecuaciones en $n + m$ variables. Si en el punto el bloque de la matriz jacobiana correspondiente a las $m$ variables elegidas como dependientes tiene determinante no nulo, el sistema las define como funciones $C^1$ de las otras $n$.
:::

:::esempio
El sistema de ecuaciones
$$
\begin{cases}
x^2 + y^2 - z - 1 = 0 \\[4pt]
x + y + z - 3 = 0
\end{cases}
$$
tiene la solución $P_0 = (1, 1, 1)$. El determinante jacobiano respecto de $(y, z)$ en $P_0$ es
$$
\det \begin{pmatrix} 2y & -1 \\ 1 & 1 \end{pmatrix}_{(1,1,1)} = 2 + 1 = 3 \neq 0 ,
$$
por lo que cerca de $P_0$ el sistema **define** $y = y(x)$ y $z = z(x)$. Al derivar las dos ecuaciones respecto de $x$ se obtiene, en el punto,
$$
\begin{cases}
2 + 2\,y'(1) - z'(1) = 0 \\[4pt]
1 + y'(1) + z'(1) = 0 ,
\end{cases}
$$
y al sumar las dos ecuaciones resulta $3 + 3\,y'(1) = 0$, por lo que $y'(1) = -1$ y $z'(1) = 0$.
:::
