---
titolo: "Formulario de Cálculo II"
sommario: "Fórmulas de Cálculo II con sus hipótesis sobre límites y derivadas en varias variables, Dini, Lagrange, integrales de línea, dobles, triples y de superficie, Green, Gauss y Stokes, series de potencias y de Fourier."
descrizione: "Formulario de Cálculo II en PDF con límites en coordenadas polares, hessiana, Lagrange, integrales dobles y triples, Green, Gauss, Stokes, series de Taylor y Fourier."
---

## Límites y continuidad en dos variables

Las demostraciones y los ejemplos se encuentran en el capítulo [Funciones de varias variables](/es/analisi-2/funzioni-di-piu-variabili/teoria).

:::formula{#norma-e-distanza titolo="Norma, distancia y entorno"}
$$
\lVert (x, y) \rVert = \sqrt{x^2 + y^2},
\qquad
d(P, Q) = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}
$$
$$
B(P_0, r) = \{ P : \lVert P - P_0 \rVert < r \}
$$
Las fórmulas se cumplen para $P = (x_1, y_1)$, $Q = (x_2, y_2)$ y $r > 0$. En $\mathbb{R}^n$, la norma es la raíz cuadrada de la suma de los cuadrados de las $n$ componentes.
:::

:::formula{#condizioni-dominio titolo="Condiciones para el dominio natural"}
| Expresión | Condición |
| --- | --- |
| $\dfrac{A}{B}$ | $B \neq 0$ |
| $\sqrt[2k]{A}$ | $A \geq 0$ |
| $\ln A$ | $A > 0$ |
| $\arcsin A$, $\arccos A$ | $-1 \leq A \leq 1$ |

Las condiciones que aparecen en la expresión de $f(x, y)$ deben cumplirse simultáneamente, por lo que se reúnen en un sistema.
:::

:::formula{#teorema-delle-restrizioni titolo="Teorema de las restricciones"}
$$
\lim_{(x, y) \to P_0} f(x, y) = L
\implies
\lim_{t \to t_0} f(\gamma(t)) = L
$$
La implicación se cumple para toda curva $\gamma$ en el dominio tal que $\gamma(t) \to P_0$ y $\gamma(t) \neq P_0$ cuando $t \to t_0$. Por tanto, si dos restricciones tienen límites distintos, el límite de $f$ no existe. En el origen, las restricciones más utilizadas son $f(x, mx)$, $f(0, y)$ y $f(x, x^2)$.
:::

:::formula{#confronto-due-variabili titolo="Teorema del encaje"}
$$
|f(x, y) - L| \leq g(x, y),
\qquad
\lim_{(x, y) \to P_0} g(x, y) = 0
\implies
\lim_{(x, y) \to P_0} f(x, y) = L
$$
La desigualdad debe cumplirse en un entorno de $P_0$, salvo a lo sumo en $P_0$. El teorema se utiliza para demostrar que existe un límite.
:::

:::formula{#maggiorazioni-utili titolo="Cotas superiores útiles"}
$$
|x| \leq \sqrt{x^2 + y^2},
\qquad
x^2 \leq x^2 + y^2,
\qquad
|xy| \leq \frac{x^2 + y^2}{2}
$$
$$
0 \leq \frac{x^2}{x^2 + y^2} \leq 1,
\qquad
|\sin t| \leq |t|,
\qquad
|\sin t| \leq 1
$$
Se cumplen para todo $(x, y)$ y todo $t$ real, y el cociente para $(x, y) \neq (0, 0)$. También se cumplen con $y$ en lugar de $x$.
:::

:::formula{#limitata-per-infinitesima titolo="Producto de una función acotada por un infinitésimo"}
$$
|f(x, y)| \leq C,
\qquad
\lim_{(x, y) \to P_0} g(x, y) = 0
\implies
\lim_{(x, y) \to P_0} f(x, y)\, g(x, y) = 0
$$
La cota $|f| \leq C$ debe cumplirse en un entorno de $P_0$. El seno y el coseno de cualquier argumento y los cocientes $\dfrac{x^2}{x^2 + y^2}$ y $\dfrac{xy}{x^2 + y^2}$ están acotados.
:::

:::formula{#coordinate-polari-limiti titolo="Límites en coordenadas polares"}
$$
x = x_0 + \rho \cos\theta,
\qquad
y = y_0 + \rho \sin\theta,
\qquad
\rho > 0, \ \theta \in [0, 2\pi)
$$
$$
\begin{cases}
|f(x_0 + \rho \cos\theta,\, y_0 + \rho \sin\theta) - L| \leq g(\rho) \ \text{ para todo } \theta \\[4pt]
g(\rho) \to 0 \ \text{ para } \rho \to 0^+
\end{cases}
\implies
\lim_{(x, y) \to P_0} f(x, y) = L
$$
La función $g(\rho)$ debe ser **independiente de** $\theta$. Con $P_0 = (0, 0)$ se tiene $x^2 + y^2 = \rho^2$.
:::

:::formula{#limiti-notevoli-due-variabili titolo="Límites notables con argumento infinitésimo"}
$$
\begin{aligned}
\lim_{(x, y) \to P_0} \frac{\sin g(x, y)}{g(x, y)} &= 1,
\qquad
\lim_{(x, y) \to P_0} \frac{1 - \cos g(x, y)}{g(x, y)^2} = \frac{1}{2} \\[6pt]
\lim_{(x, y) \to P_0} \frac{\ln\bigl(1 + g(x, y)\bigr)}{g(x, y)} &= 1,
\qquad
\lim_{(x, y) \to P_0} \frac{e^{g(x, y)} - 1}{g(x, y)} = 1
\end{aligned}
$$
Se cumplen si $g(x, y) \to 0$ cuando $(x, y) \to P_0$ y $g(x, y) \neq 0$ en un entorno de $P_0$ del que se excluye $P_0$. En el origen, el argumento típico es $g = x^2 + y^2$.
:::

:::formula{#continuita-e-prolungamento titolo="Continuidad y extensión por continuidad"}
$$
f \text{ continua en } P_0 \iff \lim_{(x, y) \to P_0} f(x, y) = f(P_0)
$$
La definición se aplica a un punto $P_0$ del dominio que es punto de acumulación del dominio. Los polinomios y las funciones elementales son continuos en su dominio, al igual que las sumas, los productos, los cocientes con denominador no nulo y las composiciones de funciones continuas. Si $P_0$ no pertenece al dominio y el límite existe, es finito y vale $L$, la función se extiende por continuidad definiendo $\tilde{f}(P_0) = L$.
:::

:::attenzione
Las restricciones a las rectas pueden tener todas el mismo límite incluso cuando el límite no existe. Para $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ en el origen se tiene $f(x, mx) = \dfrac{mx}{x^2 + m^2} \to 0$ para todo $m$ y $f(0, y) = 0$, mientras que $f(x, x^2) = \dfrac{1}{2}$ para todo $x \neq 0$. Por tanto, el límite no existe.
:::

## Derivadas parciales, diferenciabilidad y plano tangente

Los enunciados completos y las demostraciones se encuentran en el capítulo [Cálculo diferencial en varias variables](/es/analisi-2/calcolo-differenziale/teoria).

:::formula{#derivate-parziali titolo="Derivadas parciales"}
$$
\begin{aligned}
f_x(x_0, y_0) &= \lim_{t \to 0} \frac{f(x_0 + t,\, y_0) - f(x_0, y_0)}{t} \\[6pt]
f_y(x_0, y_0) &= \lim_{t \to 0} \frac{f(x_0,\, y_0 + t) - f(x_0, y_0)}{t}
\end{aligned}
$$
Las derivadas existen si los límites existen y son finitos, con $(x_0, y_0)$ interior al dominio. En el cálculo de $f_x$, la variable $y$ se trata como una constante. En los puntos de unión de una función definida a trozos se utiliza la definición.
:::

:::formula{#gradiente titolo="Gradiente"}
$$
\nabla f(x_0, y_0) = \bigl( f_x(x_0, y_0),\; f_y(x_0, y_0) \bigr),
\qquad
\nabla f = (f_x,\, f_y,\, f_z) \ \text{ en } \mathbb{R}^3
$$
El gradiente está definido en los puntos en los que $f$ es derivable.
:::

:::formula{#differenziabilita titolo="Diferenciabilidad"}
$$
\lim_{(h, k) \to (0, 0)} \frac{f(x_0 + h,\, y_0 + k) - f(x_0, y_0) - f_x(x_0, y_0)\, h - f_y(x_0, y_0)\, k}{\sqrt{h^2 + k^2}} = 0
$$
$$
f(x_0 + h,\, y_0 + k) = f(x_0, y_0) + f_x\, h + f_y\, k + o\bigl(\sqrt{h^2 + k^2}\bigr)
$$
Las dos expresiones son equivalentes y requieren que $f$ sea derivable en $(x_0, y_0)$. La diferencial es la aplicación lineal $(h, k) \mapsto f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k$.
:::

:::formula{#differenziale-totale titolo="Teorema de la diferencial total"}
$$
f_x,\ f_y \ \text{continuas en } (x_0, y_0)
\implies
f \ \text{diferenciable en } (x_0, y_0)
$$
Las derivadas parciales deben existir en un entorno del punto. En particular, una función de clase $C^1(A)$ es diferenciable en todo punto del abierto $A$.
:::

:::formula{#schema-implicazioni titolo="Esquema de las implicaciones"}
$$
C^1 \implies \text{diferenciable} \implies \text{continua},
\qquad
\text{diferenciable} \implies \text{derivable}
$$
Ninguna de las implicaciones es reversible. Por tanto, una función discontinua en un punto no es diferenciable en ese punto.
:::

:::formula{#piano-tangente-grafico titolo="Plano tangente a la gráfica"}
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0)
$$
La ecuación representa el plano tangente a la gráfica en el punto $\bigl(x_0, y_0, f(x_0, y_0)\bigr)$ si $f$ es diferenciable en $(x_0, y_0)$. Un vector normal al plano es $\bigl(f_x(x_0, y_0),\, f_y(x_0, y_0),\, -1\bigr)$.
:::

## Derivada direccional, regla de la cadena y fórmula de Taylor

Las fórmulas se demuestran en el capítulo [Cálculo diferencial en varias variables](/es/analisi-2/calcolo-differenziale/teoria).

:::formula{#derivata-direzionale titolo="Derivada direccional"}
$$
D_{\mathbf{v}} f(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0)}{t}
$$
El vector $\mathbf{v} = (v_1, v_2)$ es un vector unitario, es decir, $v_1^2 + v_2^2 = 1$. Si la dirección viene dada por un vector $\mathbf{w}$ de módulo cualquiera, se utiliza $\mathbf{v} = \dfrac{\mathbf{w}}{|\mathbf{w}|}$.
:::

:::formula{#formula-del-gradiente titolo="Fórmula del gradiente"}
$$
D_{\mathbf{v}} f(x_0, y_0) = \nabla f(x_0, y_0) \cdot \mathbf{v} = f_x(x_0, y_0)\, v_1 + f_y(x_0, y_0)\, v_2
$$
La fórmula se cumple si $f$ es **diferenciable** en $(x_0, y_0)$. En los demás puntos, la derivada direccional se calcula mediante la definición.
:::

:::formula{#direzione-massima-crescita titolo="Dirección de máximo crecimiento"}
$$
\max_{|\mathbf{v}| = 1} D_{\mathbf{v}} f(x_0, y_0) = |\nabla f(x_0, y_0)|,
\qquad
\mathbf{v} = \frac{\nabla f(x_0, y_0)}{|\nabla f(x_0, y_0)|}
$$
Se cumple para $f$ diferenciable con $\nabla f(x_0, y_0) \neq (0, 0)$. El valor mínimo $-|\nabla f(x_0, y_0)|$ se alcanza en la dirección del vector unitario opuesto. En las direcciones ortogonales al gradiente, la derivada direccional es nula, por lo que el gradiente es ortogonal a la curva de nivel que pasa por el punto.
:::

:::formula{#regola-della-catena titolo="Regla de la cadena con un parámetro"}
$$
\frac{d}{dt} f\bigl(x(t), y(t)\bigr) = f_x\bigl(x(t), y(t)\bigr)\, x'(t) + f_y\bigl(x(t), y(t)\bigr)\, y'(t)
$$
Se cumple si $x(t)$ y $y(t)$ son derivables en $t$ y $f$ es diferenciable en el punto $\bigl(x(t), y(t)\bigr)$. En forma vectorial, la derivada es $\nabla f\bigl(x(t), y(t)\bigr) \cdot \bigl(x'(t), y'(t)\bigr)$.
:::

:::formula{#regola-della-catena-due-parametri titolo="Regla de la cadena con dos parámetros"}
$$
\frac{\partial F}{\partial s} = f_x\, \frac{\partial x}{\partial s} + f_y\, \frac{\partial y}{\partial s},
\qquad
\frac{\partial F}{\partial t} = f_x\, \frac{\partial x}{\partial t} + f_y\, \frac{\partial y}{\partial t}
$$
Se cumplen para $F(s, t) = f\bigl(x(s, t), y(s, t)\bigr)$, con $f$ diferenciable y $x$, $y$ con derivadas parciales. Las derivadas de $f$ se calculan en $\bigl(x(s, t), y(s, t)\bigr)$.
:::

:::formula{#teorema-di-schwarz titolo="Derivadas segundas y teorema de Schwarz"}
$$
f_{xy} = \frac{\partial}{\partial y} f_x,
\qquad
f_{yx} = \frac{\partial}{\partial x} f_y,
\qquad
f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)
$$
La igualdad de las derivadas mixtas se cumple si $f_{xy}$ y $f_{yx}$ existen en un entorno de $(x_0, y_0)$ y son continuas en el punto, en particular para toda $f$ de clase $C^2$.
:::

:::formula{#matrice-hessiana titolo="Matriz hessiana"}
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix},
\qquad
\det H_f = f_{xx} f_{yy} - f_{xy}^2
$$
Para $f$ de clase $C^2$, la matriz es simétrica por el teorema de Schwarz y la fórmula del determinante utiliza la igualdad $f_{xy} = f_{yx}$.
:::

:::formula{#formula-di-taylor-secondo-ordine titolo="Fórmula de Taylor de segundo orden"}
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) ={}& f(x_0, y_0) + f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k \\[6pt]
&+ \frac{1}{2} \Bigl( f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 \Bigr) \\[6pt]
&+ o\bigl(h^2 + k^2\bigr)
\end{aligned}
$$
Se cumple para $f$ de clase $C^2$ en un entorno de $(x_0, y_0)$ y para $(h, k) \to (0, 0)$, con $h = x - x_0$ y $k = y - y_0$. El término de segundo grado es $\dfrac{1}{2}\, (h, k)\, H_f(x_0, y_0)\, (h, k)^{T}$.
:::

## Funciones implícitas y teorema de Dini

Las demostraciones y los ejemplos se encuentran en el capítulo [Funciones implícitas](/es/analisi-2/funzioni-implicite/teoria).

:::formula{#teorema-di-dini titolo="Teorema de Dini en dos variables"}
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_y(x_0, y_0) \neq 0
\end{cases}
\implies
\varphi'(x) = -\,\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}
$$
Se cumple para $F$ de clase $C^1$ en un abierto que contiene a $(x_0, y_0)$. Bajo estas hipótesis existen un entorno $I$ de $x_0$, un entorno $J$ de $y_0$ y una única función $\varphi : I \to J$ de clase $C^1$ tal que $\varphi(x_0) = y_0$ y $F(x, \varphi(x)) = 0$ para todo $x \in I$. En particular, $\varphi'(x_0) = -\dfrac{F_x(x_0, y_0)}{F_y(x_0, y_0)}$.
:::

:::formula{#dini-scambio-variabili titolo="Función implícita de la variable y"}
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_x(x_0, y_0) \neq 0
\end{cases}
\implies
\psi'(y) = -\,\frac{F_y(\psi(y), y)}{F_x(\psi(y), y)}
$$
En este caso, cerca del punto, la curva $F = 0$ es la gráfica de $x = \psi(y)$. En los puntos en los que $F_x$ y $F_y$ son ambas nulas, el teorema no se aplica en ninguna de sus dos formas y los puntos se denominan singulares.
:::

:::formula{#derivata-seconda-implicita titolo="Derivada segunda de la función implícita"}
$$
\varphi''(x) = -\,\frac{F_{xx} F_y^2 - 2 F_{xy} F_x F_y + F_{yy} F_x^2}{F_y^3}
$$
Se cumple para $F$ de clase $C^2$ bajo las hipótesis del teorema de Dini, con todas las derivadas parciales calculadas en $(x, \varphi(x))$. El mismo resultado se obtiene derivando dos veces la identidad $F(x, \varphi(x)) = 0$.
:::

:::formula{#punti-stazionari-implicita titolo="Puntos estacionarios de la función implícita"}
$$
\varphi'(x_0) = 0 \iff F_x(x_0, y_0) = 0,
\qquad
\varphi''(x_0) = -\,\frac{F_{xx}(x_0, y_0)}{F_y(x_0, y_0)}
$$
Se cumplen para $F$ de clase $C^2$, $F(x_0, y_0) = 0$ y $F_y(x_0, y_0) \neq 0$. La segunda fórmula se cumple en los puntos en los que $F_x(x_0, y_0) = 0$. Si $\varphi''(x_0) < 0$, el punto $x_0$ es un punto de máximo local de $\varphi$. Si $\varphi''(x_0) > 0$, es un punto de mínimo local.
:::

:::formula{#retta-tangente-implicita titolo="Recta tangente a una curva de nivel"}
$$
F_x(x_0, y_0)\,(x - x_0) + F_y(x_0, y_0)\,(y - y_0) = 0
$$
Se cumple para $F$ de clase $C^1$ con $F(x_0, y_0) = 0$ y $\nabla F(x_0, y_0) \neq (0, 0)$. El gradiente $\nabla F(x_0, y_0)$ es ortogonal a la curva. Si $F_y(x_0, y_0) = 0$, la recta es vertical.
:::

:::formula{#teorema-di-dini-tre-variabili titolo="Teorema de Dini en tres variables"}
$$
\begin{cases}
F(x_0, y_0, z_0) = 0 \\[4pt]
F_z(x_0, y_0, z_0) \neq 0
\end{cases}
\implies
g_x = -\,\frac{F_x}{F_z},
\qquad
g_y = -\,\frac{F_y}{F_z}
$$
Se cumple para $F$ de clase $C^1$. Cerca de $(x_0, y_0, z_0)$, la superficie $F = 0$ es la gráfica de una función $z = g(x, y)$ de clase $C^1$ con $g(x_0, y_0) = z_0$ y las derivadas de $F$ se calculan en $(x, y, g(x, y))$.
:::

:::formula{#piano-tangente-superficie-livello titolo="Plano tangente a una superficie de nivel"}
$$
F_x(P_0)\,(x - x_0) + F_y(P_0)\,(y - y_0) + F_z(P_0)\,(z - z_0) = 0
$$
Se cumple para $F$ de clase $C^1$ con $F(P_0) = 0$ y $\nabla F(P_0) \neq (0, 0, 0)$, donde $P_0 = (x_0, y_0, z_0)$. El gradiente $\nabla F(P_0)$ es un vector normal a la superficie.
:::

:::formula{#dini-per-sistemi titolo="Teorema de Dini para sistemas"}
$$
\frac{\partial(F, G)}{\partial(y, z)}(P_0)
= \det \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix}(P_0) \neq 0
$$
$$
\begin{cases}
F_x + F_y\, y'(x) + F_z\, z'(x) = 0 \\[4pt]
G_x + G_y\, y'(x) + G_z\, z'(x) = 0
\end{cases}
$$
Si $F$ y $G$ son de clase $C^1$, $P_0$ es solución del sistema $F = 0$, $G = 0$ y el determinante jacobiano es no nulo, cerca de $P_0$ el sistema define las funciones $y = y(x)$ y $z = z(x)$ de clase $C^1$. Las derivadas $y'(x_0)$ y $z'(x_0)$ son solución del sistema lineal de incógnitas $y'$ y $z'$, con las derivadas de $F$ y $G$ calculadas en $P_0$.
:::

## Máximos y mínimos libres y condicionados

Los métodos y los ejemplos completos se encuentran en el capítulo [Máximos y mínimos libres y condicionados](/es/analisi-2/massimi-e-minimi/teoria).

:::formula{#punti-critici titolo="Puntos críticos y teorema de Fermat"}
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
$$
Si $(x_0, y_0)$ es un punto de extremo local interior al dominio y $f$ admite derivadas parciales en él, se cumple el sistema. Por tanto, los extremos libres se buscan entre los puntos críticos y los puntos interiores en los que $f$ no es derivable.
:::

:::formula{#criterio-della-hessiana titolo="Clasificación mediante la matriz hessiana"}
$$
\begin{aligned}
\det H > 0, \ f_{xx} > 0 &\implies \text{mínimo local} \\[4pt]
\det H > 0, \ f_{xx} < 0 &\implies \text{máximo local} \\[4pt]
\det H < 0 &\implies \text{punto de silla}
\end{aligned}
$$
Se cumple para $f$ de clase $C^2$ en un punto crítico, con $H = H_f(x_0, y_0)$ y las derivadas calculadas en el punto. Si $\det H = 0$, el criterio no permite decidir.
:::

:::formula{#caso-degenere titolo="Estudio del signo cuando la matriz hessiana es degenerada"}
$$
\begin{aligned}
f(x, y) - f(x_0, y_0) \geq 0 \ \text{ cerca de } (x_0, y_0) &\implies \text{mínimo local} \\[4pt]
f(x, y) - f(x_0, y_0) \leq 0 \ \text{ cerca de } (x_0, y_0) &\implies \text{máximo local}
\end{aligned}
$$
El estudio directo se utiliza cuando $\det H = 0$. Si en *todo* entorno la diferencia toma valores de ambos signos, el punto es de silla. Para demostrarlo bastan dos curvas que pasen por el punto y a lo largo de las cuales la diferencia tenga signos opuestos.
:::

:::formula{#weierstrass-metodo-compatto titolo="Teorema de Weierstrass y extremos absolutos"}
$$
K \ \text{compacto}, \ f \ \text{continua en } K
\implies
f \ \text{alcanza máximo y mínimo absolutos en } K
$$
Un conjunto de $\mathbb{R}^n$ es compacto si es cerrado y acotado. Los candidatos son los puntos críticos interiores, los puntos interiores en los que $f$ no es derivable y los puntos de extremo de la restricción a la frontera, incluidos los vértices. Al comparar los valores de $f$ en los candidatos se obtienen el máximo y el mínimo.
:::

:::formula{#studio-della-frontiera titolo="Restricción a la frontera"}
$$
g(t) = f(x_0 + r\cos t,\; y_0 + r\sin t),
\qquad
t \in [0, 2\pi]
$$
Es la restricción de $f$ a la circunferencia de centro $(x_0, y_0)$ y radio $r$. En el segmento $y = c$ con $x \in [a, b]$, la restricción es $g(x) = f(x, c)$ y se estudia en $[a, b]$, incluyendo los extremos del intervalo entre los candidatos.
:::

:::formula{#moltiplicatori-di-lagrange titolo="Multiplicadores de Lagrange con una restricción"}
$$
\begin{cases}
f_x(x, y) = \lambda\, g_x(x, y) \\[4pt]
f_y(x, y) = \lambda\, g_y(x, y) \\[4pt]
g(x, y) = 0
\end{cases}
$$
Se cumple para $f$ y $g$ de clase $C^1$. Si $(x_0, y_0)$ es un punto de extremo condicionado con $\nabla g(x_0, y_0) \neq (0, 0)$, existe $\lambda$ tal que $(x_0, y_0, \lambda)$ es solución del sistema. Si el conjunto definido por la restricción es compacto, el máximo y el mínimo se obtienen comparando los valores de $f$ en las soluciones y en los puntos de la restricción en los que $\nabla g = (0, 0)$.
:::

:::formula{#moltiplicatori-due-vincoli titolo="Multiplicadores de Lagrange con dos restricciones"}
$$
\begin{cases}
\nabla f(x, y, z) = \lambda\, \nabla g(x, y, z) + \mu\, \nabla h(x, y, z) \\[4pt]
g(x, y, z) = 0 \\[4pt]
h(x, y, z) = 0
\end{cases}
$$
Se cumple para $f$, $g$, $h$ de clase $C^1$ en los puntos en los que $\nabla g$ y $\nabla h$ son linealmente independientes. El sistema consta de cinco ecuaciones con incógnitas $x$, $y$, $z$, $\lambda$, $\mu$.
:::

:::formula{#quadrato-della-distanza titolo="Distancia a un punto"}
$$
d^2 = (x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2
$$
La raíz cuadrada es creciente, por lo que la distancia y su cuadrado tienen los mismos puntos de máximo y de mínimo. Por tanto, en los problemas de distancia mínima se optimiza $d^2$, que no contiene la raíz.
:::

:::attenzione
Los puntos de la restricción en los que $\nabla g = (0, 0)$ no figuran entre las soluciones del sistema de Lagrange. Con la restricción $g(x, y) = y^3 - x^2 = 0$, la función $f(x, y) = y$ tiene un mínimo condicionado en el origen, ya que sobre la restricción se cumple $y = x^{\frac{2}{3}} \geq 0$. En el origen, el sistema exige $(0, 1) = \lambda\,(0, 0)$, que no tiene solución. El punto debe añadirse a los candidatos.
:::

## Curvas, longitud e integrales de línea

Las definiciones y las demostraciones se encuentran en el capítulo [Curvas e integrales de línea](/es/analisi-2/curve-e-integrali-di-linea/teoria).

:::formula{#curva-regolare titolo="Curva regular y vector tangente unitario"}
$$
\gamma'(t) = \bigl(x'(t),\, y'(t),\, z'(t)\bigr) \neq \mathbf{0},
\qquad
T(t) = \frac{\gamma'(t)}{\lVert \gamma'(t) \rVert}
$$
La curva $\gamma : [a, b] \to \mathbb{R}^n$ es regular si es de clase $C^1$ y $\gamma'(t) \neq \mathbf{0}$ para todo $t \in (a, b)$. Es regular a trozos si es continua y regular en cada intervalo de una partición de $[a, b]$.
:::

:::formula{#retta-tangente-curva titolo="Recta tangente a una curva paramétrica"}
$$
r(s) = \gamma(t_0) + s\, \gamma'(t_0),
\qquad
s \in \mathbb{R}
$$
Se cumple en los puntos en los que $\gamma'(t_0) \neq \mathbf{0}$. Para una curva plana con $x'(t_0) \neq 0$, la pendiente de la recta tangente es $\dfrac{y'(t_0)}{x'(t_0)}$.
:::

:::formula{#formula-della-lunghezza titolo="Longitud de una curva"}
$$
L(\gamma) = \int_a^b \lVert \gamma'(t) \rVert \, dt = \int_a^b \sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2} \, dt
$$
Se cumple para $\gamma$ regular a trozos. Para una curva plana se omite el término $z'(t)^2$. Si la curva recorre varias veces el mismo arco, la fórmula suma las longitudes de los recorridos. Para las curvas simples da la longitud de la traza.
:::

:::formula{#lunghezza-grafico-polare titolo="Longitud de una gráfica y de una curva polar"}
$$
L = \int_a^b \sqrt{1 + f'(x)^2} \, dx,
\qquad
L = \int_{\theta_1}^{\theta_2} \sqrt{\rho(\theta)^2 + \rho'(\theta)^2} \, d\theta
$$
La primera fórmula se cumple para la gráfica de $f$ de clase $C^1$ en $[a, b]$. La segunda se cumple para la curva $\rho = \rho(\theta)$, es decir, $\gamma(\theta) = \bigl(\rho(\theta)\cos\theta,\, \rho(\theta)\sin\theta\bigr)$, con $\rho$ de clase $C^1$.
:::

:::formula{#ascissa-curvilinea titolo="Abscisa curvilínea"}
$$
s(t) = \int_a^t \lVert \gamma'(\tau) \rVert \, d\tau,
\qquad
ds = \lVert \gamma'(t) \rVert \, dt
$$
Para $\gamma$ regular, la función $s$ es estrictamente creciente de $[a, b]$ sobre $[0, L(\gamma)]$. La cantidad $ds$ es el elemento de longitud de las integrales de línea.
:::

:::formula{#parametrizzazioni-curve titolo="Parametrizaciones habituales"}
$$
\begin{aligned}
\text{segmento de } P \text{ a } Q \qquad & \gamma(t) = P + t\,(Q - P), \quad t \in [0, 1] \\[4pt]
\text{circunferencia} \qquad & \gamma(t) = (x_0 + r\cos t,\; y_0 + r\sin t), \quad t \in [0, 2\pi] \\[4pt]
\text{elipse} \qquad & \gamma(t) = (a\cos t,\; b\sin t), \quad t \in [0, 2\pi] \\[4pt]
\text{hélice} \qquad & \gamma(t) = (\cos t,\; \sin t,\; t), \quad \lVert \gamma'(t) \rVert = \sqrt{2}
\end{aligned}
$$
La circunferencia y la elipse se recorren en sentido antihorario al crecer $t$. En la circunferencia se tiene $\lVert \gamma'(t) \rVert = r$.
:::

:::formula{#integrale-prima-specie titolo="Integral de línea de primera especie"}
$$
\int_\gamma f \, ds = \int_a^b f(\gamma(t))\, \lVert \gamma'(t) \rVert \, dt
$$
Se cumple para $\gamma$ regular y $f$ continua en la traza. Para una curva regular a trozos se suman las contribuciones de los tramos. El valor no depende de la parametrización ni del sentido de recorrido y, para $f = 1$, es la longitud.
:::

:::formula{#massa-baricentro-filo titolo="Masa y centro de masas de un hilo"}
$$
m = \int_\gamma \delta \, ds,
\qquad
\bar{x} = \frac{1}{m} \int_\gamma x\, \delta \, ds,
\qquad
\bar{y} = \frac{1}{m} \int_\gamma y\, \delta \, ds
$$
La densidad lineal $\delta \geq 0$ es continua en la traza. En el espacio se añade $\bar{z}$. Para un hilo homogéneo, $\bar{x} = \dfrac{1}{L} \displaystyle\int_\gamma x \, ds$. Si el hilo es homogéneo y la traza es simétrica respecto de una recta, el centro de masas pertenece a esa recta.
:::

:::formula{#integrale-seconda-specie titolo="Integral de línea de segunda especie"}
$$
\int_\gamma F \cdot d\gamma = \int_a^b F(\gamma(t)) \cdot \gamma'(t) \, dt
= \int_a^b \bigl( F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t) \bigr) \, dt
$$
Se cumple para $\gamma$ regular y $F = (F_1, F_2)$ continuo en la traza. En el espacio se añade $F_3(\gamma(t))\, z'(t)$. Con formas diferenciales, la integral se escribe $\displaystyle\int_\gamma F_1 \, dx + F_2 \, dy$. Si $F$ es un campo de fuerzas, la integral es el trabajo.
:::

:::formula{#orientazione-integrali-linea titolo="Integrales de línea y orientación"}
$$
\int_{-\gamma} f \, ds = \int_\gamma f \, ds,
\qquad
\int_{-\gamma} F \cdot d\gamma = -\int_\gamma F \cdot d\gamma
$$
La curva opuesta es $(-\gamma)(t) = \gamma(a + b - t)$ con $t \in [a, b]$. Por tanto, la integral de segunda especie depende del sentido de recorrido indicado en el enunciado.
:::

## Campos conservativos, potencial y teorema de Green

Los enunciados y sus demostraciones se encuentran en el capítulo [Campos vectoriales y teorema de Green](/es/analisi-2/campi-vettoriali/teoria).

:::formula{#campo-conservativo titolo="Campo conservativo y potencial"}
$$
\nabla U = F,
\qquad
U_x = F_1, \quad U_y = F_2, \quad U_z = F_3
$$
El campo $F$ es continuo en un abierto conexo $A$ y el potencial $U$ es de clase $C^1$ en $A$. En el plano se omite la tercera igualdad. Dos potenciales del mismo campo en $A$ difieren en una constante.
:::

:::formula{#lavoro-campo-conservativo titolo="Trabajo de un campo conservativo"}
$$
\int_\gamma F \cdot d\gamma = U(Q) - U(P),
\qquad
\oint_\gamma F \cdot d\gamma = 0 \ \text{ si } \gamma \text{ es cerrada}
$$
Se cumple para $F = \nabla U$ en $A$ y $\gamma$ regular a trozos en $A$ de $P$ a $Q$. Por tanto, si la circulación de $F$ a lo largo de una curva cerrada contenida en $A$ es distinta de cero, $F$ no es conservativo en $A$.
:::

:::formula{#campo-irrotazionale titolo="Campo irrotacional"}
$$
\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} \ \text{ en } A,
\qquad
\operatorname{rot} F = (0, 0, 0) \ \text{ en } A \subseteq \mathbb{R}^3
$$
Para $F$ de clase $C^1$, la condición es *necesaria* para que $F$ sea conservativo. Por tanto, si las derivadas cruzadas son distintas, el campo no es conservativo.
:::

:::formula{#criterio-campi-conservativi titolo="Criterio para campos conservativos"}
$$
\begin{cases}
F \ \text{de clase } C^1 \text{ e irrotacional en } A \\[4pt]
A \ \text{simplemente conexo}
\end{cases}
\implies
F \ \text{conservativo en } A
$$
Son simplemente conexos $\mathbb{R}^2$, $\mathbb{R}^3$, los conjuntos convexos, los semiplanos y $\mathbb{R}^3$ sin un punto. No lo son $\mathbb{R}^2 \setminus \{(0, 0)\}$, las coronas circulares y $\mathbb{R}^3$ sin una recta.
:::

:::formula{#potenziale-integrazione-successiva titolo="Potencial por integración sucesiva"}
$$
U(x, y) = \int F_1(x, y) \, dx + c(y),
\qquad
c'(y) = F_2(x, y) - \frac{\partial}{\partial y} \int F_1(x, y) \, dx
$$
La primitiva respecto de $x$ se calcula manteniendo fija $y$. Si el campo es conservativo, el segundo miembro de la ecuación para $c'(y)$ depende solo de $y$. Se integra respecto de $y$ y se obtiene $c(y)$ salvo una constante.
:::

:::formula{#potenziale-spezzata titolo="Potencial como trabajo a lo largo de una línea poligonal"}
$$
U(x, y) = \int_{x_0}^{x} F_1(t, y_0) \, dt + \int_{y_0}^{y} F_2(x, t) \, dt
$$
$$
U(x, y, z) = \int_{x_0}^{x} F_1(t, y_0, z_0) \, dt + \int_{y_0}^{y} F_2(x, t, z_0) \, dt + \int_{z_0}^{z} F_3(x, y, t) \, dt
$$
Se cumplen para $F$ conservativo en un abierto que contiene la línea poligonal de $(x_0, y_0)$ a $(x, y)$ con lados paralelos a los ejes, o en el espacio de $(x_0, y_0, z_0)$ a $(x, y, z)$. A menudo el punto inicial es el origen.
:::

:::formula{#teorema-di-green titolo="Teorema de Green"}
$$
\oint_{\partial D} F_1 \, dx + F_2 \, dy
= \iint_D \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right) dx \, dy
$$
Se cumple para $D$ dominio regular con frontera $\partial D$ regular a trozos y orientada positivamente, y para $F = (F_1, F_2)$ de clase $C^1$ en un abierto que contiene a $D$. La frontera está orientada positivamente si al recorrerla se deja $D$ a la izquierda, en sentido antihorario en la frontera exterior y horario en las fronteras de los agujeros.
:::

:::formula{#area-con-green titolo="Área mediante la fórmula de Green"}
$$
\operatorname{area}(D)
= \oint_{\partial D} x \, dy
= -\oint_{\partial D} y \, dx
= \frac{1}{2} \oint_{\partial D} (x \, dy - y \, dx)
$$
Se cumplen para $D$ dominio regular con frontera orientada positivamente. Para la elipse $r(t) = (a\cos t,\, b\sin t)$, $t \in [0, 2\pi]$, la tercera fórmula da $\pi a b$.
:::

:::attenzione
Un campo irrotacional en un abierto que no sea simplemente conexo puede no ser conservativo. El campo $F(x, y) = \left( \dfrac{-y}{x^2 + y^2},\, \dfrac{x}{x^2 + y^2} \right)$ es irrotacional en $\mathbb{R}^2 \setminus \{(0, 0)\}$, pero su circulación a lo largo de la circunferencia unidad recorrida en sentido antihorario vale $2\pi$. Por tanto, el campo no es conservativo en $\mathbb{R}^2 \setminus \{(0, 0)\}$. En el semiplano $x > 0$, un potencial es $\arctan \dfrac{y}{x}$.
:::

## Integrales dobles y triples y fórmulas de reducción

Las demostraciones y los ejemplos se encuentran en el capítulo [Integrales dobles y triples](/es/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#teorema-di-fubini titolo="Teorema de Fubini en rectángulos"}
$$
\iint_{[a, b] \times [c, d]} f(x, y)\, dx\, dy
= \int_a^b \left( \int_c^d f(x, y)\, dy \right) dx
= \int_c^d \left( \int_a^b f(x, y)\, dx \right) dy
$$
Se cumple para $f$ continua en el rectángulo. Los dos órdenes de integración dan el mismo valor.
:::

:::formula{#variabili-separate titolo="Funciones de variables separadas"}
$$
\iint_{[a, b] \times [c, d]} g(x)\, h(y)\, dx\, dy
= \left( \int_a^b g(x)\, dx \right) \left( \int_c^d h(y)\, dy \right)
$$
Se cumple para $g$ continua en $[a, b]$ y $h$ continua en $[c, d]$, *solo* en dominios rectangulares. Lo mismo se cumple para tres factores en un paralelepípedo.
:::

:::formula{#riduzione-domini-normali titolo="Fórmulas de reducción en dominios normales"}
$$
D = \left\{ (x, y) :
\begin{cases}
a \leq x \leq b \\
g_1(x) \leq y \leq g_2(x)
\end{cases}
\right\}
\implies
\iint_D f\, dx\, dy = \int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y)\, dy \right) dx
$$
$$
D = \left\{ (x, y) :
\begin{cases}
c \leq y \leq d \\
h_1(y) \leq x \leq h_2(y)
\end{cases}
\right\}
\implies
\iint_D f\, dx\, dy = \int_c^d \left( \int_{h_1(y)}^{h_2(y)} f(x, y)\, dx \right) dy
$$
Se cumplen para $f$ continua en $D$ y funciones $g_1 \leq g_2$, $h_1 \leq h_2$ continuas. La variable exterior recorre un intervalo fijo.
:::

:::formula{#scambio-ordine titolo="Cambio del orden de integración"}
$$
\int_0^1 \left( \int_x^1 f(x, y)\, dy \right) dx
= \int_0^1 \left( \int_0^y f(x, y)\, dx \right) dy
$$
Las dos expresiones describen el mismo triángulo de vértices $(0, 0)$, $(0, 1)$, $(1, 1)$, normal respecto de ambos ejes. En el caso general se dibuja el dominio y se describe respecto del otro eje.
:::

:::formula{#proprieta-integrale titolo="Linealidad, aditividad y monotonía"}
$$
\iint_{D_1 \cup D_2} f = \iint_{D_1} f + \iint_{D_2} f,
\qquad
\left| \iint_D f \right| \leq \iint_D |f|
$$
La aditividad se cumple si $D_1$ y $D_2$ no tienen puntos interiores comunes. La integral es lineal y, si $f \leq g$ en $D$, entonces $\displaystyle\iint_D f \leq \iint_D g$.
:::

:::formula{#simmetrie titolo="Simetrías del dominio"}
$$
f(-x, y) = -f(x, y) \implies \iint_D f \, dx\, dy = 0,
\qquad
f(-x, y) = f(x, y) \implies \iint_D f \, dx\, dy = 2 \iint_{D^+} f \, dx\, dy
$$
Se cumplen para $f$ continua en $D$ simétrico respecto del eje $y$, donde $D^+$ es la parte de $D$ en la que $x \geq 0$. Al intercambiar $x$ y $y$ se obtienen las fórmulas para los dominios simétricos respecto del eje $x$. En las integrales triples se cumplen las fórmulas análogas respecto de los planos coordenados.
:::

:::formula{#integrazione-per-fili titolo="Integración por segmentos"}
$$
\iiint_E f\, dx\, dy\, dz
= \iint_D \left( \int_{\alpha(x, y)}^{\beta(x, y)} f(x, y, z)\, dz \right) dx\, dy
$$
Se cumple para $E = \{ (x, y, z) : (x, y) \in D, \ \alpha(x, y) \leq z \leq \beta(x, y) \}$, con $\alpha \leq \beta$ continuas en $D$ y $f$ continua en $E$. Se utiliza para los sólidos comprendidos entre dos gráficas.
:::

:::formula{#integrazione-per-strati titolo="Integración por secciones"}
$$
\iiint_E f\, dx\, dy\, dz = \int_a^b \left( \iint_{E_z} f(x, y, z)\, dx\, dy \right) dz,
\qquad
\iiint_E g(z)\, dx\, dy\, dz = \int_a^b g(z)\, \operatorname{Area}(E_z)\, dz
$$
Se cumplen para $E$ comprendido entre los planos $z = a$ y $z = b$, donde $E_z$ es la sección a la altura $z$ y los integrandos son continuos. La segunda fórmula se utiliza cuando la función depende solo de $z$.
:::

## Cambios de variable y jacobiano

Las fórmulas se explican con demostraciones y ejemplos en el capítulo [Integrales dobles y triples](/es/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#cambiamento-di-variabili titolo="Cambio de variables"}
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f\bigl( x(u, v),\, y(u, v) \bigr)\, |J(u, v)|\, du\, dv,
\qquad
J = \det
\begin{pmatrix}
\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[10pt]
\dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}
\end{pmatrix}
$$
Se cumple para $\Phi(u, v) = \bigl(x(u, v), y(u, v)\bigr)$ de clase $C^1$, inyectiva en el interior de $D'$, con $J \neq 0$ en el interior de $D'$, $D = \Phi(D')$ y $f$ continua en $D$. En las integrales triples, $J$ es el determinante de la matriz $3 \times 3$ de las derivadas parciales.
:::

:::formula{#jacobiano-inverso titolo="Jacobiano de la transformación inversa"}
$$
\det \frac{\partial(x, y)}{\partial(u, v)} = \frac{1}{\det \dfrac{\partial(u, v)}{\partial(x, y)}}
$$
Se cumple cuando las nuevas variables vienen dadas por $u = u(x, y)$, $v = v(x, y)$ y el determinante del denominador es no nulo. Para $u = xy$ y $v = \dfrac{y}{x}$ en el primer cuadrante se obtiene $dx\, dy = \dfrac{du\, dv}{2v}$.
:::

:::formula{#trasformazioni-lineari titolo="Transformaciones lineales"}
$$
u = a_1 x + b_1 y,
\quad
v = a_2 x + b_2 y
\implies
dx\, dy = \frac{du\, dv}{|a_1 b_2 - a_2 b_1|}
$$
Se cumple para $a_1 b_2 - a_2 b_1 \neq 0$. Un paralelogramo cuyos lados están en las rectas a lo largo de las cuales $u$ o $v$ es constante se transforma en un rectángulo del plano $uv$.
:::

:::formula{#coordinate-polari titolo="Coordenadas polares"}
$$
x = \rho \cos\theta,
\qquad
y = \rho \sin\theta,
\qquad
dx\, dy = \rho \, d\rho\, d\theta
$$
Se cumplen para $\rho \geq 0$ y $\theta \in [0, 2\pi)$, con $x^2 + y^2 = \rho^2$. El disco de centro en el origen y radio $R$ se transforma en $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$. La corona de radios $R_1 < R_2$ se transforma en $R_1 \leq \rho \leq R_2$. Centradas en $(x_0, y_0)$, las coordenadas se escriben $x = x_0 + \rho\cos\theta$, $y = y_0 + \rho\sin\theta$, con el mismo jacobiano.
:::

:::formula{#coordinate-ellittiche titolo="Coordenadas elípticas"}
$$
x = a \rho \cos\theta,
\qquad
y = b \rho \sin\theta,
\qquad
dx\, dy = a b \rho \, d\rho\, d\theta
$$
Se cumplen para $a, b > 0$, $\rho \geq 0$ y $\theta \in [0, 2\pi)$. La elipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \leq 1$ se transforma en $0 \leq \rho \leq 1$, $0 \leq \theta \leq 2\pi$ y su área es $\pi a b$.
:::

:::formula{#coordinate-cilindriche titolo="Coordenadas cilíndricas"}
$$
x = \rho \cos\theta,
\qquad
y = \rho \sin\theta,
\qquad
z = z,
\qquad
dx\, dy\, dz = \rho \, d\rho\, d\theta\, dz
$$
Se cumplen para $\rho \geq 0$ y $\theta \in [0, 2\pi)$. Se utilizan para los sólidos cuyo eje de simetría es el eje $z$. El cilindro $x^2 + y^2 \leq R^2$, $0 \leq z \leq h$ se transforma en un paralelepípedo y el cono $z = \sqrt{x^2 + y^2}$ tiene ecuación $z = \rho$.
:::

:::formula{#coordinate-sferiche titolo="Coordenadas esféricas"}
$$
x = r \sin\varphi \cos\theta,
\quad
y = r \sin\varphi \sin\theta,
\quad
z = r \cos\varphi,
\qquad
dx\, dy\, dz = r^2 \sin\varphi \, dr\, d\varphi\, d\theta
$$
Se cumplen para $r \geq 0$, $\varphi \in [0, \pi]$, colatitud medida desde el semieje $z$ positivo, y $\theta \in [0, 2\pi)$, con $x^2 + y^2 + z^2 = r^2$. La bola de radio $R$ se transforma en $0 \leq r \leq R$, $0 \leq \varphi \leq \pi$, $0 \leq \theta \leq 2\pi$. En la semibola con $z \geq 0$ se tiene $0 \leq \varphi \leq \dfrac{\pi}{2}$.
:::

:::attenzione
El elemento de área en coordenadas polares contiene el factor $\rho$ del jacobiano. Para el disco de radio $R$ se tiene $\displaystyle\int_0^{2\pi} \int_0^R \rho \, d\rho \, d\theta = \pi R^2$. Sin el factor $\rho$ se obtendría $2\pi R$, que es la longitud de la circunferencia.
:::

## Áreas, volúmenes, masas y centros de masas

Las definiciones y los ejemplos de cálculo se encuentran en el capítulo [Integrales dobles y triples](/es/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#area-e-volume titolo="Área y volumen como integrales"}
$$
\operatorname{Area}(D) = \iint_D dx\, dy,
\qquad
\operatorname{Vol}(E) = \iiint_E dx\, dy\, dz,
\qquad
\operatorname{Vol} = \iint_D \bigl( f(x, y) - g(x, y) \bigr)\, dx\, dy
$$
La tercera fórmula da el volumen del sólido comprendido entre las gráficas de $g$ y $f$ en $D$, con $g \leq f$ continuas. Para $g = 0$ y $f \geq 0$ es el volumen bajo la gráfica de $f$.
:::

:::formula{#massa-baricentro-lamina titolo="Masa y centro de masas de una lámina"}
$$
m = \iint_D \delta \, dx\, dy,
\qquad
\bar{x} = \frac{1}{m} \iint_D x\, \delta \, dx\, dy,
\qquad
\bar{y} = \frac{1}{m} \iint_D y\, \delta \, dx\, dy
$$
La densidad superficial $\delta(x, y) \geq 0$ es continua en $D$. Si la lámina es homogénea, $\delta$ se simplifica y $\bar{x} = \dfrac{1}{\operatorname{Area}(D)} \displaystyle\iint_D x\, dx\, dy$. Si la lámina es homogénea y $D$ es simétrico respecto de una recta, el centro de masas pertenece a esa recta.
:::

:::formula{#massa-baricentro-solido titolo="Masa y centro de masas de un sólido"}
$$
m = \iiint_E \delta \, dx\, dy\, dz,
\qquad
\bar{z} = \frac{1}{m} \iiint_E z\, \delta \, dx\, dy\, dz
$$
La densidad $\delta(x, y, z) \geq 0$ es continua en $E$. Las coordenadas $\bar{x}$ y $\bar{y}$ se escriben del mismo modo con $x$ y $y$ en lugar de $z$.
:::

:::formula{#volumi-notevoli titolo="Volúmenes notables"}
| Sólido | Volumen |
| --- | --- |
| bola de radio $R$ | $\dfrac{4}{3} \pi R^3$ |
| cilindro de radio $R$ y altura $h$ | $\pi R^2 h$ |
| cono de radio $R$ y altura $h$ | $\dfrac{1}{3} \pi R^2 h$ |
| elipsoide de semiejes $a$, $b$, $c$ | $\dfrac{4}{3} \pi a b c$ |
| $x^2 + y^2 \leq z \leq h$ | $\dfrac{1}{2} \pi h^2$ |

Los valores se obtienen mediante coordenadas esféricas y cilíndricas, mediante integración por secciones y, en el caso del elipsoide, mediante la transformación $x = a u$, $y = b v$, $z = c w$, de jacobiano $abc$.
:::

## Superficies paramétricas e integrales de superficie

Las demostraciones se encuentran en el capítulo [Superficies, flujos y teoremas de Gauss y Stokes](/es/analisi-2/superfici-e-flussi/teoria).

:::formula{#vettore-normale titolo="Vector normal y superficie regular"}
$$
\mathbf{N}(u, v) = \mathbf{r}_u(u, v) \wedge \mathbf{r}_v(u, v),
\qquad
\mathbf{n} = \frac{\mathbf{N}}{\lVert \mathbf{N} \rVert}
$$
Se cumplen para $\mathbf{r} : D \to \mathbb{R}^3$ de clase $C^1$. La superficie es regular si $\mathbf{r}$ es inyectiva en los puntos interiores de $D$ y $\mathbf{N} \neq \mathbf{0}$ en los puntos interiores de $D$.
:::

:::formula{#prodotto-vettoriale titolo="Producto vectorial"}
$$
\mathbf{r}_u \wedge \mathbf{r}_v =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
x_u & y_u & z_u \\[4pt]
x_v & y_v & z_v
\end{vmatrix}
= \bigl( y_u z_v - z_u y_v,\;\; z_u x_v - x_u z_v,\;\; x_u y_v - y_u x_v \bigr)
$$
El vector obtenido es ortogonal a $\mathbf{r}_u$ y a $\mathbf{r}_v$, y su norma es el área del paralelogramo cuyos lados son esos dos vectores.
:::

:::formula{#piano-tangente-superficie titolo="Plano tangente a una superficie paramétrica"}
$$
N_1\, (x - x_0) + N_2\, (y - y_0) + N_3\, (z - z_0) = 0
$$
Se cumple en el punto $P_0 = \mathbf{r}(u_0, v_0) = (x_0, y_0, z_0)$, con $(u_0, v_0)$ interior a $D$ y $\mathbf{N}(u_0, v_0) = (N_1, N_2, N_3) \neq \mathbf{0}$.
:::

:::formula{#superficie-cartesiana titolo="Superficie cartesiana"}
$$
\mathbf{r}(x, y) = \bigl( x,\, y,\, f(x, y) \bigr),
\qquad
\mathbf{N} = \bigl( -f_x,\, -f_y,\, 1 \bigr),
\qquad
\lVert \mathbf{N} \rVert = \sqrt{1 + f_x^2 + f_y^2}
$$
Se cumple para $f$ de clase $C^1$ en $D$. La superficie es siempre regular y $\mathbf{N}$ apunta hacia arriba.
:::

:::formula{#sfera-e-cilindro titolo="Parametrizaciones de la esfera y el cilindro"}
$$
\begin{aligned}
\mathbf{r}(\varphi, \theta) &= \bigl( R \sin\varphi \cos\theta,\; R \sin\varphi \sin\theta,\; R \cos\varphi \bigr),
\qquad \lVert \mathbf{N} \rVert = R^2 \sin\varphi \\[6pt]
\mathbf{r}(\theta, t) &= \bigl( R \cos\theta,\; R \sin\theta,\; t \bigr),
\qquad \mathbf{N} = (R\cos\theta,\; R\sin\theta,\; 0)
\end{aligned}
$$
Para la esfera de radio $R$ se tiene $(\varphi, \theta) \in [0, \pi] \times [0, 2\pi]$ y $\mathbf{N} = \mathbf{r}_\varphi \wedge \mathbf{r}_\theta = R \sin\varphi \; \mathbf{r}(\varphi, \theta)$, que apunta hacia fuera. Para el cilindro $x^2 + y^2 = R^2$ se tiene $(\theta, t) \in [0, 2\pi] \times [0, h]$ y $\mathbf{N} = \mathbf{r}_\theta \wedge \mathbf{r}_t$ apunta hacia fuera.
:::

:::formula{#area-di-una-superficie titolo="Área de una superficie"}
$$
\operatorname{Area}(\Sigma) = \iint_D \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv,
\qquad
d\sigma = \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv
$$
Se cumple para $\Sigma = \mathbf{r}(D)$ regular. El valor no depende de la parametrización. La cantidad $d\sigma$ es el elemento de área.
:::

:::formula{#area-superficie-cartesiana titolo="Área de una superficie cartesiana"}
$$
\operatorname{Area}(\Sigma) = \iint_D \sqrt{1 + f_x^2 + f_y^2} \; dx \, dy
$$
Se cumple para la gráfica de $f$ de clase $C^1$ en $D$. Para el paraboloide $z = x^2 + y^2$ sobre el disco unidad se obtiene $\dfrac{\pi}{6} \bigl( 5\sqrt{5} - 1 \bigr)$.
:::

:::formula{#area-superficie-di-rotazione titolo="Área de una superficie de revolución"}
$$
\operatorname{Area}(\Sigma) = 2\pi \int_a^b g(t) \, \sqrt{g'(t)^2 + h'(t)^2} \; dt
$$
$\Sigma$ se obtiene al girar una vuelta completa alrededor del eje $z$ la curva regular $x = g(t)$, $z = h(t)$, $t \in [a, b]$, del semiplano $y = 0$, con $g \geq 0$ y $g$, $h$ de clase $C^1$.
:::

:::formula{#aree-notevoli titolo="Áreas notables"}
| Superficie | Área |
| --- | --- |
| esfera de radio $R$ | $4 \pi R^2$ |
| casquete esférico de altura $h$ | $2 \pi R h$ |
| superficie lateral del cilindro | $2 \pi R h$ |
| superficie lateral del cono | $\pi R \sqrt{R^2 + h^2}$ |

$R$ es el radio de la esfera, del cilindro y de la base del cono, y $h$ es la altura del casquete, del cilindro y del cono.
:::

:::formula{#integrale-di-superficie titolo="Integral de superficie"}
$$
\iint_\Sigma f \, d\sigma = \iint_D f\bigl( \mathbf{r}(u, v) \bigr) \, \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv
$$
Se cumple para $\Sigma = \mathbf{r}(D)$ regular y $f$ continua en $\Sigma$. Para $f = 1$ se obtiene el área. Si $f$ es una densidad superficial, la integral es la masa de la superficie.
:::

## Flujo, divergencia y rotacional, teoremas de Gauss y Stokes

Los enunciados y las demostraciones de los teoremas se encuentran en el capítulo [Superficies, flujos y teoremas de Gauss y Stokes](/es/analisi-2/superfici-e-flussi/teoria).

:::formula{#flusso titolo="Flujo de un campo vectorial"}
$$
\Phi_\Sigma(\mathbf{F}) = \iint_\Sigma \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iint_D \mathbf{F}\bigl( \mathbf{r}(u, v) \bigr) \cdot \bigl( \mathbf{r}_u \wedge \mathbf{r}_v \bigr) \, du \, dv
$$
Se cumple para $\Sigma$ regular orientada por $\mathbf{n}$ y $\mathbf{F}$ continuo en un abierto que contiene a $\Sigma$. La segunda igualdad se cumple si $\mathbf{r}_u \wedge \mathbf{r}_v$ tiene el mismo sentido que $\mathbf{n}$. Con el sentido opuesto, el flujo cambia de signo.
:::

:::formula{#flusso-superficie-cartesiana titolo="Flujo a través de una superficie cartesiana"}
$$
\Phi_\Sigma(\mathbf{F}) = \iint_D \bigl( -F_1\, f_x - F_2\, f_y + F_3 \bigr) \, dx \, dy
$$
Se cumple para la gráfica de $f$ de clase $C^1$ en $D$ orientada hacia arriba, con las componentes de $\mathbf{F}$ calculadas en $(x, y, f(x, y))$. Con la orientación hacia abajo, el flujo cambia de signo.
:::

:::formula{#divergenza titolo="Divergencia"}
$$
\operatorname{div} \mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}
$$
Está definida para $\mathbf{F}$ de clase $C^1$. El campo es solenoidal si $\operatorname{div} \mathbf{F} = 0$. Para $\mathbf{F} = (x, y, z)$ se tiene $\operatorname{div} \mathbf{F} = 3$.
:::

:::formula{#rotore titolo="Rotacional"}
$$
\operatorname{rot} \mathbf{F} =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt]
F_1 & F_2 & F_3
\end{vmatrix}
=
\left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;
\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;
\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right)
$$
Está definido para $\mathbf{F}$ de clase $C^1$. Para un campo plano $(F_1, F_2, 0)$ con componentes independientes de $z$ solo queda la tercera componente.
:::

:::formula{#proprieta-divergenza-rotore titolo="Identidades de la divergencia y del rotacional"}
$$
\operatorname{rot} (\nabla f) = \mathbf{0},
\qquad
\operatorname{div} (\operatorname{rot} \mathbf{F}) = 0
$$
Se cumplen para $f$ y $\mathbf{F}$ de clase $C^2$ en un abierto de $\mathbb{R}^3$. Por tanto, todo campo gradiente es irrotacional y todo rotacional es solenoidal.
:::

:::formula{#teorema-della-divergenza titolo="Teorema de la divergencia (Gauss)"}
$$
\iint_{\partial V} \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz
$$
Se cumple para $V$ dominio regular del espacio con frontera orientada por el vector normal unitario **exterior** y $\mathbf{F}$ de clase $C^1$ en un abierto que contiene a $V$. Para $\mathbf{F} = (x, y, z)$, el flujo saliente es $3 \operatorname{Vol}(V)$.
:::

:::formula{#chiusura-superficie titolo="Flujo a través de una superficie abierta"}
$$
\Phi_\Sigma(\mathbf{F}) = \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz - \Phi_{\Sigma'}(\mathbf{F})
$$
Se cumple cuando la superficie auxiliar $\Sigma'$ cierra $\Sigma$, es decir, cuando $\Sigma \cup \Sigma'$ es la frontera del dominio regular $V$, con ambas superficies orientadas por la normal exterior a $V$. Por lo general, $\Sigma'$ es un disco plano.
:::

:::formula{#teorema-di-stokes titolo="Teorema de Stokes"}
$$
\oint_{\partial\Sigma} \mathbf{F} \cdot d\mathbf{r}
= \iint_\Sigma \operatorname{rot} \mathbf{F} \cdot \mathbf{n} \; d\sigma
$$
Se cumple para $\Sigma$ regular y orientada, con borde $\partial\Sigma$ cerrado, regular a trozos y orientado de forma compatible, y para $\mathbf{F}$ de clase $C^1$ en un abierto que contiene a $\Sigma$. La orientación es compatible si un observador orientado según $\mathbf{n}$ que recorre el borde tiene la superficie a su izquierda. Para una gráfica orientada hacia arriba, el borde se recorre en sentido antihorario visto desde arriba.
:::

## Sucesiones y series de funciones

Las demostraciones y los contraejemplos se encuentran en el capítulo [Sucesiones y series de funciones](/es/analisi-2/successioni-e-serie-di-funzioni/teoria).

:::formula{#convergenza-puntuale titolo="Convergencia puntual"}
$$
\lim_{n \to +\infty} f_n(x) = f(x) \qquad \text{para todo } x \in A
$$
El límite se calcula para $x$ fijo, con los métodos de cálculo de límites de sucesiones, distinguiendo casos cuando la expresión lo requiere. La función $f$ es la candidata a límite para la convergencia uniforme.
:::

:::formula{#criterio-del-sup titolo="Convergencia uniforme y criterio del supremo"}
$$
f_n \to f \ \text{uniformemente en } A
\iff
M_n = \sup_{x \in A} |f_n(x) - f(x)| \xrightarrow[n \to +\infty]{} 0
$$
El valor $M_n$ suele obtenerse mediante el estudio de la derivada de $f_n - f$ en $A$. La convergencia uniforme implica la convergencia puntual y la respuesta depende del conjunto $A$.
:::

:::formula{#continuita-limite-uniforme titolo="Continuidad del límite uniforme"}
$$
f_n \ \text{continuas en } A, \ f_n \to f \ \text{uniformemente en } A
\implies
f \ \text{continua en } A
$$
Por tanto, si el límite puntual de funciones continuas es discontinuo, la convergencia no es uniforme.
:::

:::formula{#scambio-limite-integrale titolo="Paso al límite bajo el signo integral"}
$$
\lim_{n \to +\infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx,
\qquad
\left| \int_a^b f_n - \int_a^b f \right| \leq (b - a)\, M_n
$$
Se cumple para $f_n$ continuas en $[a, b]$ con $f_n \to f$ uniformemente en $[a, b]$.
:::

:::formula{#derivazione-per-successioni titolo="Derivación de sucesiones de funciones"}
$$
\begin{cases}
f_n(x_0) \ \text{converge para al menos un } x_0 \in [a, b] \\[4pt]
f_n' \to g \ \text{uniformemente en } [a, b]
\end{cases}
\implies
\left( \lim_{n \to +\infty} f_n \right)' = \lim_{n \to +\infty} f_n'
$$
Se cumple para $f_n \in C^1([a, b])$. Bajo estas hipótesis, $f_n$ converge uniformemente en $[a, b]$ a una función $f$ de clase $C^1$ con $f' = g$.
:::

:::formula{#convergenza-uniforme-serie titolo="Sumas parciales y resto de una serie de funciones"}
$$
s_N(x) = \sum_{n=1}^{N} f_n(x),
\qquad
\sup_{x \in A} \left| \sum_{n = N+1}^{\infty} f_n(x) \right| \xrightarrow[N \to +\infty]{} 0
$$
La serie converge puntualmente en $x$ si la serie numérica $\sum f_n(x)$ converge. La condición sobre el resto equivale a la convergencia uniforme en $A$.
:::

:::formula{#criterio-di-weierstrass titolo="Convergencia normal (criterio de Weierstrass)"}
$$
\begin{cases}
|f_n(x)| \leq M_n \ \text{ para todo } x \in A \\[4pt]
\displaystyle\sum_{n=1}^{\infty} M_n \ \text{ converge}
\end{cases}
\implies
\sum_{n=1}^{\infty} f_n \ \text{converge normalmente y, por tanto, uniformemente en } A
$$
La elección más precisa es $M_n = \sup_A |f_n|$. Se cumple la cadena de implicaciones normal $\implies$ uniforme $\implies$ puntual y la convergencia normal también implica la convergencia absoluta en cada punto de $A$.
:::

:::formula{#serie-di-confronto titolo="Series numéricas de comparación"}
$$
\sum_{n=1}^{\infty} \frac{1}{n^p} \ \text{converge} \iff p > 1,
\qquad
\sum_{n=0}^{\infty} q^n = \frac{1}{1 - q} \ \text{ para } |q| < 1
$$
Son las series más utilizadas para la sucesión $M_n$ de la convergencia normal.
:::

:::formula{#resto-di-leibniz titolo="Resto de una serie alternada"}
$$
\left| \sum_{n=1}^{\infty} (-1)^n a_n - \sum_{n=1}^{N} (-1)^n a_n \right| \leq a_{N+1}
$$
Se cumple para $(a_n)$ decreciente con $a_n \to 0$. Si $a_n = a_n(x)$ y $\sup_A a_{N+1}(x) \to 0$, la serie converge uniformemente en $A$ incluso cuando la convergencia no es normal.
:::

:::formula{#teoremi-termine-a-termine titolo="Continuidad, integración y derivación término a término"}
$$
\int_a^b \sum_{n=1}^{\infty} f_n(x)\,dx = \sum_{n=1}^{\infty} \int_a^b f_n(x)\,dx,
\qquad
\left( \sum_{n=1}^{\infty} f_n \right)' = \sum_{n=1}^{\infty} f_n'
$$
Si las $f_n$ son continuas y la serie converge uniformemente en $[a, b]$, la suma es continua y se cumple la primera igualdad. La segunda se cumple para $f_n \in C^1([a, b])$ si $\sum f_n(x_0)$ converge en al menos un punto y $\sum f_n'$ converge uniformemente en $[a, b]$, por lo general de forma normal.
:::

:::attenzione
La convergencia puntual no conserva la continuidad. Las funciones $f_n(x) = x^n$ son continuas en $[0, 1]$ y convergen puntualmente a la función que vale $0$ en $[0, 1)$ y $1$ en $x = 1$, que es discontinua. En $[0, 1)$ se tiene $\sup x^n = 1$ para todo $n$, por lo que la convergencia no es uniforme. En $[0, a]$ con $0 < a < 1$ se tiene $M_n = a^n \to 0$ y la convergencia es uniforme.
:::

## Series de potencias y radio de convergencia

Las demostraciones de los teoremas sobre el radio se encuentran en el capítulo [Series de potencias y de Taylor](/es/analisi-2/serie-di-potenze/teoria).

:::formula{#teorema-del-raggio titolo="Radio y conjunto de convergencia"}
$$
\begin{aligned}
|x - x_0| < R &\implies \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{converge absolutamente} \\[4pt]
|x - x_0| > R &\implies \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{no converge}
\end{aligned}
$$
$$
(x_0 - R,\; x_0 + R) \subseteq E \subseteq [x_0 - R,\; x_0 + R]
$$
El radio $R \in [0, +\infty]$ existe para toda serie de potencias. Las inclusiones para el conjunto de convergencia $E$ se cumplen para $0 < R < +\infty$. En los puntos $x_0 \pm R$ el teorema no da información y las dos series numéricas se estudian por separado.
:::

:::formula{#calcolo-raggio-rapporto titolo="Radio mediante el criterio del cociente"}
$$
\lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|} = \ell
\implies
R = \frac{1}{\ell}
$$
Se cumple para $a_n \neq 0$ a partir de cierto índice y $\ell \in [0, +\infty]$, con $R = +\infty$ si $\ell = 0$ y $R = 0$ si $\ell = +\infty$. Para $\displaystyle\sum \frac{x^n}{n!}$ se tiene $\ell = 0$, por lo que $R = +\infty$.
:::

:::formula{#calcolo-raggio-radice titolo="Radio mediante el criterio de la raíz"}
$$
\lim_{n \to \infty} \sqrt[n]{|a_n|} = \ell
\implies
R = \frac{1}{\ell}
$$
Se cumple con los mismos convenios que en el criterio del cociente. Se utiliza cuando $a_n$ es una potencia $n$-ésima. Para $a_n = \left( \dfrac{n}{2n + 1} \right)^{n}$ se tiene $\ell = \dfrac{1}{2}$, por lo que $R = 2$.
:::

:::formula{#serie-lacunari titolo="Series lacunarias"}
$$
\sum_{n=0}^{\infty} a_n x^{kn} = \sum_{n=0}^{\infty} a_n t^n,
\qquad
t = x^k,
\qquad
R = \sqrt[k]{R_t}
$$
$R$ es el radio de la serie en $x$, $R_t$ es el de la serie en $t$ y $k \geq 2$ es entero. Las fórmulas del cociente y de la raíz aplicadas a los coeficientes no se pueden utilizar en la serie en $x$, que tiene infinitos coeficientes nulos. Para $\displaystyle\sum \frac{x^{2n}}{4^n}$ se tiene $R_t = 4$, por lo que $R = 2$.
:::

:::formula{#comportamento-agli-estremi titolo="Comportamiento en los extremos"}
$$
\begin{aligned}
\sum_{n=1}^{\infty} x^n: &\quad E = (-1, 1) \\[4pt]
\sum_{n=1}^{\infty} \frac{x^n}{n}: &\quad E = [-1, 1) \\[4pt]
\sum_{n=1}^{\infty} \frac{x^n}{n^2}: &\quad E = [-1, 1]
\end{aligned}
$$
Las tres series tienen radio $1$. En $x = x_0 \pm R$ se estudia la serie numérica mediante la comparación, la comparación asintótica y el criterio de Leibniz.
:::

:::formula{#proprieta-della-somma titolo="Propiedades de la suma"}
$$
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{ es continua en } (x_0 - R,\; x_0 + R)
$$
Se cumple para $R > 0$, ya que para *todo* $0 < r < R$ la serie converge normalmente en $[x_0 - r, x_0 + r]$. Si $R < +\infty$ y la serie converge en $x_0 + R$, por el teorema de Abel se tiene $\displaystyle\lim_{x \to (x_0 + R)^-} f(x) = \sum_{n=0}^{\infty} a_n R^n$. Lo mismo se cumple en $x_0 - R$.
:::

:::formula{#derivazione-integrazione-potenze titolo="Derivación e integración término a término"}
$$
f'(x) = \sum_{n=1}^{\infty} n\, a_n (x - x_0)^{n-1},
\qquad
\int_{x_0}^{x} f(t)\, dt = \sum_{n=0}^{\infty} \frac{a_n}{n + 1} (x - x_0)^{n+1}
$$
Se cumplen para todo $x \in (x_0 - R,\, x_0 + R)$ con $R > 0$. Las dos series tienen el mismo radio $R$ que la serie inicial y $f$ es de clase $C^\infty$ en el intervalo abierto.
:::

## Desarrollos en serie de Taylor

Las series de Taylor y su validez se estudian en el capítulo [Series de potencias y de Taylor](/es/analisi-2/serie-di-potenze/teoria).

:::formula{#serie-di-taylor titolo="Serie de Taylor y unicidad del desarrollo"}
$$
\sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n,
\qquad
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n \implies a_n = \frac{f^{(n)}(x_0)}{n!}
$$
La serie está definida para $f$ de clase $C^\infty$ cerca de $x_0$. Para $x_0 = 0$ se denomina serie de Maclaurin. La implicación se cumple si el desarrollo es válido en un intervalo $(x_0 - \delta, x_0 + \delta)$ con $\delta > 0$. Por tanto, todo desarrollo obtenido a partir de desarrollos conocidos es la serie de Taylor de la función.
:::

:::formula{#criterio-di-sviluppabilita titolo="Criterio para el desarrollo en serie"}
$$
|f^{(n)}(x)| \leq M L^n \ \text{ para todo } n \text{ y todo } x \in I
\implies
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n \ \text{ en } I
$$
Se cumple para $f$ de clase $C^\infty$ en el intervalo $I$ centrado en $x_0$ y constantes $M, L > 0$. El desarrollo es válido *si y solo si* el resto $f(x) - T_n(x)$ tiende a $0$ cuando $n \to \infty$.
:::

:::formula{#sviluppi-esponenziale-seno-coseno titolo="Exponencial, seno y coseno"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots \\[6pt]
\sin x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots \\[6pt]
\cos x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{(2n)!} = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots
\end{aligned}
$$
Los tres desarrollos son válidos para todo $x \in \mathbb{R}$.
:::

:::formula{#sviluppi-serie-geometrica titolo="Serie geométrica y desarrollos relacionados"}
$$
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n,
\qquad
\frac{1}{1 + x} = \sum_{n=0}^{\infty} (-1)^n x^n,
\qquad
\frac{1}{1 + x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}
$$
Los tres desarrollos son válidos para $-1 < x < 1$.
:::

:::formula{#sviluppi-logaritmo-arcotangente titolo="Logaritmo y arcotangente"}
$$
\begin{aligned}
\ln(1 + x) &= \sum_{n=1}^{\infty} \frac{(-1)^{n+1} \, x^n}{n} && -1 < x \leq 1 \\[6pt]
-\ln(1 - x) &= \sum_{n=1}^{\infty} \frac{x^n}{n} && -1 \leq x < 1 \\[6pt]
\arctan x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{2n+1} && -1 \leq x \leq 1 \\[6pt]
\ln \frac{1 + x}{1 - x} &= 2 \sum_{n=0}^{\infty} \frac{x^{2n+1}}{2n+1} && -1 < x < 1
\end{aligned}
$$
La inclusión de los extremos se deduce del teorema de Abel. En particular, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$ y $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n}{2n+1} = \frac{\pi}{4}$.
:::

:::formula{#serie-binomiale titolo="Serie binomial"}
$$
(1 + x)^{\alpha} = \sum_{n=0}^{\infty} \binom{\alpha}{n} x^n,
\qquad
\binom{\alpha}{n} = \frac{\alpha (\alpha - 1) \cdots (\alpha - n + 1)}{n!},
\qquad
\binom{\alpha}{0} = 1
$$
$$
\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \cdots,
\qquad
\frac{1}{\sqrt{1 + x}} = 1 - \frac{x}{2} + \frac{3x^2}{8} - \frac{5x^3}{16} + \cdots
$$
El desarrollo es válido para $-1 < x < 1$ y $\alpha \in \mathbb{R}$. Para $\alpha \in \mathbb{N}$, la suma es finita y coincide con el binomio de Newton, válido para todo $x$.
:::

:::formula{#sviluppi-per-sostituzione titolo="Desarrollos por sustitución"}
$$
g(t) = \sum_{n=0}^{\infty} a_n t^n \ \text{ para } |t| < R
\implies
g(c\,x^k) = \sum_{n=0}^{\infty} a_n c^n x^{kn} \ \text{ para } |c\, x^k| < R
$$
Se cumple para $c \neq 0$ y $k \geq 1$ entero. La región de validez se obtiene imponiendo a la expresión sustituida la condición del desarrollo inicial. Por ejemplo, $e^{-x^2} = \displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{n!}$ para todo $x \in \mathbb{R}$.
:::

:::formula{#sviluppi-centrati titolo="Desarrollos centrados en un punto distinto del origen"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{e^{x_0}}{n!} (x - x_0)^n && x \in \mathbb{R} \\[6pt]
\frac{1}{x} &= \sum_{n=0}^{\infty} \frac{(-1)^n}{x_0^{n+1}} (x - x_0)^n && |x - x_0| < x_0 \\[6pt]
\ln x &= \ln x_0 + \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n\, x_0^n} (x - x_0)^n && 0 < x \leq 2 x_0
\end{aligned}
$$
Las dos últimas se cumplen para $x_0 > 0$. Se obtienen a partir de los desarrollos en $0$ con la sustitución $t = \dfrac{x - x_0}{x_0}$ o con $t = x - x_0$ para la exponencial.
:::

:::formula{#somme-serie-numeriche titolo="Sumas obtenidas por derivación"}
$$
\sum_{n=1}^{\infty} n\, x^{n-1} = \frac{1}{(1 - x)^2},
\qquad
\sum_{n=1}^{\infty} n\, x^{n} = \frac{x}{(1 - x)^2},
\qquad
\sum_{n=1}^{\infty} n^2 x^{n} = \frac{x (1 + x)}{(1 - x)^3}
$$
Se cumplen para $-1 < x < 1$. Una serie numérica con términos de esta forma se suma sustituyendo el valor de $x$. Para $x = \dfrac{1}{2}$ se obtienen $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n} = 2$ y $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{2^n} = 6$.
:::

## Series de Fourier

Las demostraciones y los ejemplos se encuentran en el capítulo [Series de Fourier](/es/analisi-2/serie-di-fourier/teoria).

:::formula{#coefficienti-di-fourier titolo="Coeficientes y serie de Fourier"}
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx \quad (n \geq 0),
\qquad
b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(nx)\, dx \quad (n \geq 1)
$$
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)
$$
Se cumplen para $f$ de período $2\pi$, integrable en $[-\pi, \pi]$. El término $\dfrac{a_0}{2}$ es el valor medio de $f$ en un período. La integral se puede calcular en cualquier intervalo de longitud $2\pi$.
:::

:::formula{#serie-di-coseni-e-di-seni titolo="Funciones pares y funciones impares"}
$$
\begin{aligned}
f \ \text{par} &\implies b_n = 0, \quad a_n = \frac{2}{\pi} \int_0^{\pi} f(x) \cos(nx)\, dx \\[6pt]
f \ \text{impar} &\implies a_n = 0, \quad b_n = \frac{2}{\pi} \int_0^{\pi} f(x) \sin(nx)\, dx
\end{aligned}
$$
Para una función par, la serie solo contiene cosenos y para una función impar solo contiene senos. Si se modifica $f$ en un número finito de puntos, los coeficientes no cambian.
:::

:::formula{#ortogonalita titolo="Ortogonalidad del sistema trigonométrico"}
$$
\begin{gathered}
\int_{-\pi}^{\pi} \cos(nx) \cos(mx)\, dx = \int_{-\pi}^{\pi} \sin(nx) \sin(mx)\, dx = 0 \quad (n \neq m) \\[6pt]
\int_{-\pi}^{\pi} \cos^2(nx)\, dx = \int_{-\pi}^{\pi} \sin^2(nx)\, dx = \pi,
\qquad
\int_{-\pi}^{\pi} \sin(nx) \cos(mx)\, dx = 0
\end{gathered}
$$
Se cumplen para todo par de enteros $n, m \geq 1$. Además, $\displaystyle\int_{-\pi}^{\pi} \cos(nx)\, dx = \int_{-\pi}^{\pi} \sin(nx)\, dx = 0$.
:::

:::formula{#integrali-coefficienti titolo="Integrales habituales en los coeficientes"}
$$
\begin{aligned}
\int x \cos(nx)\, dx &= \frac{x \sin(nx)}{n} + \frac{\cos(nx)}{n^2} + c \\[6pt]
\int x \sin(nx)\, dx &= -\frac{x \cos(nx)}{n} + \frac{\sin(nx)}{n^2} + c \\[6pt]
\cos(n\pi) &= (-1)^n, \qquad \sin(n\pi) = 0
\end{aligned}
$$
Las primitivas son válidas para $n \geq 1$ entero y se obtienen integrando por partes. Los valores en $n\pi$ son válidos para todo entero $n$.
:::

:::formula{#convergenza-puntuale-fourier titolo="Convergencia puntual"}
$$
\frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr) = \frac{f(x^+) + f(x^-)}{2}
$$
Se cumple en todo $x \in \mathbb{R}$ para $f$ de período $2\pi$ y regular a trozos. En los puntos de continuidad la suma es $f(x)$. En los puntos de salto es la media de los límites laterales y, para la extensión de una función dada en $[-\pi, \pi)$, los saltos pueden encontrarse en $\pm\pi$.
:::

:::formula{#convergenza-uniforme-fourier titolo="Convergencia uniforme"}
$$
\sum_{n=1}^{\infty} \bigl( |a_n| + |b_n| \bigr) \ \text{converge},
\qquad
|a_n \cos(nx) + b_n \sin(nx)| \leq |a_n| + |b_n|
$$
Se cumplen para $f$ de período $2\pi$, **continua en** $\mathbb{R}$ y regular a trozos. Por el criterio de Weierstrass, la serie converge entonces normalmente y, por tanto, uniformemente a $f$ en $\mathbb{R}$. Para una función dada en $[-\pi, \pi]$, la continuidad de la extensión requiere $f(-\pi) = f(\pi)$.
:::

:::formula{#uguaglianza-di-parseval titolo="Igualdad de Parseval"}
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} f(x)^2\, dx
= \frac{a_0^2}{2} + \sum_{n=1}^{\infty} \bigl( a_n^2 + b_n^2 \bigr)
$$
Se cumple para $f$ de período $2\pi$ con cuadrado integrable en $[-\pi, \pi]$. Se utiliza para sumar series numéricas con los cuadrados de los coeficientes.
:::

:::formula{#periodo-generico titolo="Período 2L"}
$$
a_n = \frac{1}{L} \int_{-L}^{L} f(x) \cos\!\left( \frac{n\pi x}{L} \right) dx,
\qquad
b_n = \frac{1}{L} \int_{-L}^{L} f(x) \sin\!\left( \frac{n\pi x}{L} \right) dx
$$
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left( a_n \cos\!\left( \frac{n\pi x}{L} \right) + b_n \sin\!\left( \frac{n\pi x}{L} \right) \right)
$$
Se cumplen para $f$ de período $2L$, con $L > 0$, integrable en $[-L, L]$. Los teoremas de convergencia y las fórmulas para funciones pares e impares siguen siendo válidos. En la igualdad de Parseval, el primer miembro pasa a ser $\dfrac{1}{L} \displaystyle\int_{-L}^{L} f(x)^2\, dx$.
:::

:::formula{#sviluppi-fourier-notevoli titolo="Desarrollos de Fourier notables"}
$$
\begin{aligned}
x &\sim \sum_{n=1}^{\infty} \frac{2\,(-1)^{n+1}}{n} \sin(nx) && x \in [-\pi, \pi) \\[6pt]
x^2 &\sim \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \cos(nx) && x \in [-\pi, \pi] \\[6pt]
|x| &\sim \frac{\pi}{2} - \frac{4}{\pi} \sum_{k=0}^{\infty} \frac{\cos\bigl((2k+1)x\bigr)}{(2k+1)^2} && x \in [-\pi, \pi] \\[6pt]
q(x) &\sim \frac{4}{\pi} \sum_{k=0}^{\infty} \frac{\sin\bigl((2k+1)x\bigr)}{2k+1} && x \in [-\pi, \pi)
\end{aligned}
$$
Los desarrollos corresponden a las extensiones de período $2\pi$ de las funciones indicadas. En la última línea, $q$ es la onda cuadrada, que vale $-1$ en $[-\pi, 0)$ y $1$ en $[0, \pi)$. Sus coeficientes son $b_n = \dfrac{2\bigl(1 - (-1)^n\bigr)}{n\pi}$.
:::

:::formula{#somme-con-fourier titolo="Sumas de series numéricas"}
$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6},
\qquad
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12},
\qquad
\sum_{k=0}^{\infty} \frac{1}{(2k+1)^2} = \frac{\pi^2}{8},
\qquad
\sum_{n=1}^{\infty} \frac{1}{n^4} = \frac{\pi^4}{90}
$$
Las tres primeras se obtienen de la convergencia puntual de los desarrollos de $x^2$ en $x = \pi$ y en $x = 0$ y de $|x|$ en $x = 0$. La cuarta se obtiene de la igualdad de Parseval para $x^2$.
:::

:::attenzione
Si $f$ tiene un punto de salto, la serie de Fourier no converge uniformemente en $\mathbb{R}$, ya que las sumas parciales son continuas y el límite uniforme de funciones continuas es continuo. Para la extensión de $f(x) = x$ a partir de $[-\pi, \pi)$, los límites laterales en $x = \pi$ son $\pi$ y $-\pi$, y la serie en $x = \pi$ converge a la media $0$. Por tanto, la convergencia es solo puntual.
:::
