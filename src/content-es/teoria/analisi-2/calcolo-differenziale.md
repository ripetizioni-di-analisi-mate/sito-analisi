---
titolo: Cálculo diferencial en varias variables
sommario: Derivadas parciales y gradiente, diferenciabilidad y plano tangente, derivadas direccionales y fórmula del gradiente, regla de la cadena, derivadas segundas y fórmula de Taylor de segundo orden.
---

## Derivadas parciales y gradiente

:::definizione{#derivata-parziale titolo="Derivada parcial"}
Sea $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ y sea $(x_0, y_0)$ un punto interior de $A$. La **derivada parcial** de $f$ respecto de $x$ en $(x_0, y_0)$ es
$$
\frac{\partial f}{\partial x}(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t,\, y_0) - f(x_0, y_0)}{t},
$$
si el límite existe y es finito. La derivada parcial respecto de $y$ se define del mismo modo, con el incremento en la segunda variable. También se escribe $f_x(x_0, y_0)$ y $f_y(x_0, y_0)$. Si existen *ambas*, se dice que $f$ es **derivable** en $(x_0, y_0)$. En el cociente incremental de $f_x$ la variable $y$ se mantiene fija en el valor $y_0$, por lo que, para calcularlo, se deriva respecto de $x$ tratando $y$ como una **constante**, con las reglas de derivación en una variable.
:::

:::esempio
$f(x, y) = x^2 y^3 + \sin x$. Al derivar respecto de $x$ con $y$ constante se obtiene $f_x = 2x y^3 + \cos x$. Al derivar respecto de $y$ con $x$ constante se obtiene $f_y = 3 x^2 y^2$, porque $\sin x$ es **constante** respecto de $y$ y su derivada es nula.
:::

:::definizione{#gradiente titolo="Gradiente"}
Si $f$ es derivable en $(x_0, y_0)$, el **gradiente** de $f$ en $(x_0, y_0)$ es el vector de las derivadas parciales
$$
\nabla f(x_0, y_0) = \bigl( f_x(x_0, y_0),\; f_y(x_0, y_0) \bigr).
$$
Para una función de $n$ variables el gradiente tiene $n$ componentes. El gradiente aparece en la diferencial, en la fórmula de la derivada direccional y en la búsqueda de puntos críticos, por lo que casi todos los ejercicios de este capítulo empiezan con su cálculo. Para $f(x, y) = x^2 y^3 + \sin x$ se tiene $\nabla f(x, y) = (2x y^3 + \cos x,\; 3x^2 y^2)$.
:::

## Diferenciabilidad

:::definizione{#differenziabilita titolo="Función diferenciable"}
Sea $f : A \to \mathbb{R}$ y sea $(x_0, y_0)$ un punto interior de $A$. La función $f$ es **diferenciable** en $(x_0, y_0)$ si es derivable en $(x_0, y_0)$ y
$$
\lim_{(h, k) \to (0, 0)} \frac{f(x_0 + h,\, y_0 + k) - f(x_0, y_0) - f_x(x_0, y_0)\, h - f_y(x_0, y_0)\, k}{\sqrt{h^2 + k^2}} = 0 .
$$
La aplicación lineal $(h, k) \mapsto f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k$ se llama **diferencial** de $f$ en $(x_0, y_0)$. La condición expresa que el incremento de $f$ se aproxima mediante una **función lineal** de los incrementos $h$ y $k$, con un error que es $o\!\left(\sqrt{h^2 + k^2}\right)$, es decir,
$$
f(x_0 + h,\, y_0 + k) = f(x_0, y_0) + f_x\, h + f_y\, k + o\!\left(\sqrt{h^2 + k^2}\right).
$$
En los ejercicios se comprueba la diferenciabilidad en un punto calculando primero las derivadas parciales mediante la definición y luego este límite.
:::

:::osservazione
En una variable, la derivabilidad y la diferenciabilidad son **equivalentes**. En dos variables, la existencia de las derivadas parciales es una **condición más débil**, puesto que las derivadas parciales controlan $f$ *solo* a lo largo de las dos rectas que pasan por $(x_0, y_0)$ y son paralelas a los ejes, mientras que el límite de la definición de diferenciabilidad controla el incremento para *cualquier* forma de aproximarse al punto. Por ello, en varias variables la noción central del cálculo diferencial es la diferenciabilidad.
:::

::::teorema{#differenziabile-implica-continua titolo="La diferenciabilidad implica la continuidad"}
Si $f$ es diferenciable en $(x_0, y_0)$, entonces $f$ es **continua** en $(x_0, y_0)$. El teorema se utiliza a menudo en la forma siguiente. Si $f$ *no* es continua en un punto, entonces $f$ **no es diferenciable** en ese punto.

:::dimostrazione
Por la diferenciabilidad, para $(h, k) \to (0, 0)$ se tiene
$$
f(x_0 + h,\, y_0 + k) - f(x_0, y_0) = f_x\, h + f_y\, k + o\!\left(\sqrt{h^2 + k^2}\right).
$$
Los términos $f_x h$ y $f_y k$ tienden a $0$ porque son productos de una constante por un infinitésimo. El resto tiende a $0$ porque es un $o\!\left(\sqrt{h^2 + k^2}\right)$ y $\sqrt{h^2 + k^2} \to 0$. Por tanto, $f(x_0 + h,\, y_0 + k) \to f(x_0, y_0)$, lo que expresa la **continuidad** de $f$ en $(x_0, y_0)$.
:::
::::

:::attenzione
La existencia de las derivadas parciales en un punto *no* garantiza la continuidad en ese punto. La función
$$
f(x, y) =
\begin{cases}
\dfrac{xy}{x^2 + y^2} & (x, y) \neq (0, 0) \\[10pt]
0 & (x, y) = (0, 0)
\end{cases}
$$
es nula en los ejes, por lo que $f_x(0,0) = f_y(0,0) = 0$ y existen ambas derivadas parciales. A lo largo de la recta $y = x$ se tiene $f(t, t) = \dfrac{t^2}{2t^2} = \dfrac{1}{2}$ para todo $t \neq 0$, mientras que a lo largo del eje $x$ la función es nula, por lo que el límite de $f$ en $(0,0)$ no existe y $f$ **no es continua** en el origen. Puesto que la diferenciabilidad implica la continuidad, $f$ **no es diferenciable** en $(0,0)$.

::grafico{f="x;-x" punti="0,0,pieno" etichette="1.5,0.15,f = 0;0.1,1.9,f = 0" xmin=-2.2 xmax=2.2 ymin=-2 ymax=2.2 uguale=1 titolo="$f(x, y) = \dfrac{xy}{x^2 + y^2}$ vale $0$ en los ejes, $\dfrac{1}{2}$ en la recta $y = x$ (en color) y $-\dfrac{1}{2}$ en la recta $y = -x$ (de trazos), por lo que no tiene límite en el origen"}

:::

## Plano tangente

:::definizione{#piano-tangente titolo="Plano tangente a la gráfica"}
Si $f$ es diferenciable en $(x_0, y_0)$, el **plano tangente** a la gráfica de $f$ en el punto $\bigl(x_0, y_0, f(x_0, y_0)\bigr)$ es el plano de ecuación
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0).
$$
La diferenciabilidad expresa que la diferencia entre $f(x, y)$ y la altura del plano es $o$ de la distancia de $(x, y)$ a $(x_0, y_0)$, por lo que el plano aproxima la gráfica **hasta el primer orden**, al igual que la recta tangente aproxima la gráfica de una función de una variable. La ecuación adquiere este significado geométrico *solo* en los puntos de diferenciabilidad.
:::

:::esempio
$f(x, y) = x^2 + y^2$ en $(1, 1)$. Se tiene $f(1,1) = 2$, $f_x = 2x$ y $f_y = 2y$, por lo que $f_x(1,1) = f_y(1,1) = 2$. La ecuación del plano tangente es
$$
z = 2 + 2(x - 1) + 2(y - 1) = 2x + 2y - 2 .
$$
Las derivadas parciales son continuas en todo $\mathbb{R}^2$, por lo que la diferenciabilidad en $(1,1)$ se deduce del **teorema de la diferencial total**.
:::

## El teorema de la diferencial total

Comprobar la diferenciabilidad mediante la definición requiere calcular un límite en dos variables. El teorema de la diferencial total proporciona una condición *suficiente* mucho más rápida de comprobar.

::::teorema{#teorema-del-differenziale-totale titolo="Teorema de la diferencial total"}
Si las derivadas parciales de $f$ existen en un entorno de $(x_0, y_0)$ y son **continuas** en $(x_0, y_0)$, entonces $f$ es **diferenciable** en $(x_0, y_0)$. En particular, una función de clase $C^1(A)$, es decir, con derivadas parciales continuas en todo el abierto $A$, es diferenciable en cada punto de $A$. Con este teorema se reconoce la diferenciabilidad de las funciones dadas por una fórmula calculando las derivadas parciales. Para $f(x, y) = e^{xy} + x^2$ se tiene $f_x = y\,e^{xy} + 2x$ y $f_y = x\,e^{xy}$, continuas en $\mathbb{R}^2$ por ser composiciones de funciones continuas, por lo que $f$ es diferenciable en todo punto. Sigue siendo necesario recurrir a la definición en los puntos donde las derivadas parciales no son continuas, que suelen ser los **puntos de unión** de las funciones definidas a trozos.

:::dimostrazione
El incremento de $f$ se descompone en dos incrementos en las direcciones de los ejes de la siguiente manera
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) - f(x_0, y_0)
&= \bigl[ f(x_0 + h,\, y_0 + k) - f(x_0,\, y_0 + k) \bigr] \\[4pt]
&\quad + \bigl[ f(x_0,\, y_0 + k) - f(x_0, y_0) \bigr].
\end{aligned}
$$
La función $t \mapsto f(t,\, y_0 + k)$ es derivable en el intervalo de extremos $x_0$ y $x_0 + h$ porque en un entorno de $(x_0, y_0)$ existe $f_x$. Por tanto, por el **teorema del valor medio de Lagrange**, existe $\xi$ entre $x_0$ y $x_0 + h$ tal que el primer incremento vale $f_x(\xi,\, y_0 + k)\, h$. Por el mismo motivo, existe $\eta$ entre $y_0$ y $y_0 + k$ tal que el segundo incremento vale $f_y(x_0, \eta)\, k$. Por consiguiente, el numerador del límite de la definición de diferenciabilidad se convierte en
$$
\bigl[ f_x(\xi,\, y_0 + k) - f_x(x_0, y_0) \bigr] h + \bigl[ f_y(x_0, \eta) - f_y(x_0, y_0) \bigr] k .
$$
Puesto que $\dfrac{|h|}{\sqrt{h^2 + k^2}} \leq 1$ y $\dfrac{|k|}{\sqrt{h^2 + k^2}} \leq 1$, el valor absoluto del cociente de la definición de diferenciabilidad está acotado superiormente por
$$
\bigl| f_x(\xi,\, y_0 + k) - f_x(x_0, y_0) \bigr| + \bigl| f_y(x_0, \eta) - f_y(x_0, y_0) \bigr| .
$$
Para $(h, k) \to (0, 0)$ los puntos $(\xi,\, y_0 + k)$ y $(x_0, \eta)$ tienden a $(x_0, y_0)$, por lo que, por la continuidad de $f_x$ y $f_y$ en $(x_0, y_0)$, ambos sumandos tienden a $0$. Por el **teorema de comparación**, el cociente tiende a $0$, luego $f$ es **diferenciable** en $(x_0, y_0)$.
:::
::::

:::richiamo{titolo="Teorema del valor medio de Lagrange"}
Si $g$ es continua en $[a, b]$ y derivable en $(a, b)$, existe $c \in (a, b)$ tal que $g(b) - g(a) = g'(c)\,(b - a)$.
:::

:::osservazione
La condición del teorema es *suficiente* y el recíproco es **falso**. Existen funciones diferenciables en un punto cuyas derivadas parciales son discontinuas en ese punto, como $f(x, y) = (x^2 + y^2) \sin \dfrac{1}{\sqrt{x^2 + y^2}}$ prolongada mediante $f(0,0) = 0$, que es diferenciable en el origen con diferencial nula. Por tanto, el esquema de las implicaciones entre las nociones de este capítulo es
$$
C^1 \implies \text{diferenciable} \implies \text{continua},
\qquad
\text{diferenciable} \implies \text{derivable},
$$
y *ninguna* de las flechas se puede invertir, como muestran los contraejemplos de este capítulo.
:::

## Derivadas direccionales y fórmula del gradiente

:::definizione{#derivata-direzionale titolo="Derivada direccional"}
Sea $\mathbf{v} = (v_1, v_2)$ un **vector unitario**, es decir, un vector de módulo $1$. La **derivada direccional** de $f$ en $(x_0, y_0)$ en la dirección de $\mathbf{v}$ es
$$
D_{\mathbf{v}} f(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0)}{t},
$$
si el límite existe y es finito. Mide la **tasa de variación** de $f$ a lo largo de la recta que pasa por $(x_0, y_0)$ con dirección $\mathbf{v}$. Para $\mathbf{v} = (1, 0)$ y $\mathbf{v} = (0, 1)$ se recuperan las derivadas parciales $f_x$ y $f_y$. Cuando la dirección viene dada por un vector $\mathbf{w}$ de módulo cualquiera, primero se *normaliza* mediante $\mathbf{v} = \dfrac{\mathbf{w}}{|\mathbf{w}|}$.

::grafico{vettori="1,1,1.8,1.6,v;1,1,2,1;1,1,1,2" segmenti="-0.5,1,3.8,1;1,-0.5,1,3.1;-0.44,-0.08,3.4,2.8" punti="1,1,pieno" etichette="0.55,0.75,P₀;2.05,0.78,(1, 0);0.45,1.85,(0, 1)" xmin=-0.5 xmax=4 ymin=-0.5 ymax=3.2 uguale=1 titolo="Por $P_0 = (1, 1)$ pasan la recta de dirección $\mathbf{v}$, a lo largo de la cual se calcula $D_{\mathbf{v}} f$, y las rectas paralelas a los ejes, a lo largo de las cuales se calculan $f_x$ y $f_y$"}

:::

::::teorema{#formula-del-gradiente titolo="Fórmula del gradiente"}
Si $f$ es diferenciable en $(x_0, y_0)$, entonces para *todo* vector unitario $\mathbf{v} = (v_1, v_2)$ la derivada direccional **existe** y
$$
D_{\mathbf{v}} f(x_0, y_0) = \nabla f(x_0, y_0) \cdot \mathbf{v} = f_x(x_0, y_0)\, v_1 + f_y(x_0, y_0)\, v_2 .
$$
La fórmula reduce el cálculo de cualquier derivada direccional al de las **dos derivadas parciales**. Para $f(x, y) = x^2 + y^2$ en $(1, 0)$, que es diferenciable por ser de clase $C^1$, con $\mathbf{v} = \left( \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{2}}{2} \right)$ se obtiene $D_{\mathbf{v}} f(1, 0) = 2 \cdot \dfrac{\sqrt{2}}{2} + 0 \cdot \dfrac{\sqrt{2}}{2} = \sqrt{2}$.

::grafico{vettori="1,0,3,0,∇f;1,0,1.7071,0.7071,v" segmenti="3,0,2,1;1.7071,0.7071,2,1" punti="1,0,pieno;2,1,pieno" xmin=-0.5 xmax=3.5 ymin=-0.8 ymax=1.8 uguale=1 titolo="Para $f(x, y) = x^2 + y^2$ en $(1, 0)$, la derivada en la dirección de $\mathbf{v}$ es la proyección de $\nabla f(1, 0) = (2, 0)$ sobre la dirección de $\mathbf{v}$, de longitud $\sqrt{2}$"}

:::dimostrazione
En la definición de diferenciabilidad se toma $(h, k) = (t v_1,\, t v_2)$. Puesto que $|\mathbf{v}| = 1$, se tiene $\sqrt{h^2 + k^2} = |t|$. Por tanto, para $t \to 0$
$$
f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0) = t \,( f_x v_1 + f_y v_2 ) + o(|t|).
$$
Al dividir por $t$ se obtiene el cociente incremental de la derivada direccional, igual a $f_x v_1 + f_y v_2 + \dfrac{o(|t|)}{t}$. El último sumando tiende a $0$ por la definición de o pequeña, por lo que el límite **existe** y vale $f_x v_1 + f_y v_2$.
:::
::::

:::attenzione
Sin la hipótesis de diferenciabilidad, la **fórmula del gradiente** *no* se puede aplicar y la existencia de todas las derivadas direccionales en un punto no garantiza la diferenciabilidad ni la continuidad. Para la función $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$, prolongada mediante $f(0,0) = 0$, existen todas las derivadas direccionales en el origen. Sin embargo, a lo largo de la parábola $y = x^2$ se tiene $f(t, t^2) = \dfrac{t^4}{2t^4} = \dfrac{1}{2}$ para todo $t \neq 0$, por lo que $f$ **no es continua** en $(0,0)$ y, por tanto, **no es diferenciable** en $(0,0)$.
:::

:::teorema{#direzione-di-massima-crescita titolo="Dirección de máximo crecimiento"}
Sea $f$ diferenciable en $(x_0, y_0)$ con $\nabla f(x_0, y_0) \neq (0,0)$. Por la **desigualdad de Cauchy-Schwarz**, para todo vector unitario $\mathbf{v}$
$$
\bigl| D_{\mathbf{v}} f(x_0, y_0) \bigr| = \bigl| \nabla f(x_0, y_0) \cdot \mathbf{v} \bigr| \leq \bigl| \nabla f(x_0, y_0) \bigr|,
$$
con igualdad *si y solo si* $\mathbf{v}$ es paralelo al gradiente. Por tanto, la derivada direccional es **máxima** en la dirección del vector unitario $\mathbf{v} = \dfrac{\nabla f(x_0, y_0)}{|\nabla f(x_0, y_0)|}$, donde vale $|\nabla f(x_0, y_0)|$, y es mínima en la dirección del vector unitario opuesto, donde vale $-|\nabla f(x_0, y_0)|$. En las direcciones ortogonales al gradiente la derivada direccional es nula. Estas direcciones son tangentes a la curva de nivel de $f$ que pasa por el punto, por lo que el gradiente es **ortogonal a las curvas de nivel**. El resultado responde a la pregunta habitual de los ejercicios sobre en qué dirección crece $f$ más rápidamente y a qué ritmo.

::grafico{f="2/x;4/x" segmenti="0.25,3.5,2,0" vettori="1,2,3,3" punti="1,2,pieno" etichette="3.05,3.25,∇f;3,0.85,xy = 2;3.3,1.42,xy = 4" xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=4.3 uguale=1 titolo="Curvas de nivel de $f(x, y) = xy$. En $(1, 2)$ el gradiente $\nabla f = (2, 1)$ es ortogonal a la tangente a la curva $xy = 2$ y apunta hacia los niveles más altos (la curva $xy = 4$ se representa con trazos)"}

:::

## Regla de la cadena

::::teorema{#regola-della-catena titolo="Regla de la cadena"}
Sean $x(t)$ y $y(t)$ derivables en $t_0$ y sea $f$ diferenciable en $\bigl(x(t_0), y(t_0)\bigr)$. Entonces la función compuesta $F(t) = f\bigl(x(t), y(t)\bigr)$ es **derivable** en $t_0$ y
$$
F'(t_0) = f_x\bigl(x(t_0), y(t_0)\bigr)\, x'(t_0) + f_y\bigl(x(t_0), y(t_0)\bigr)\, y'(t_0),
$$
es decir, $F'(t_0) = \nabla f\bigl(x(t_0), y(t_0)\bigr) \cdot \bigl(x'(t_0), y'(t_0)\bigr)$. Si las variables intermedias dependen de dos parámetros, $x = x(s, t)$ y $y = y(s, t)$ con derivadas parciales en $(s_0, t_0)$, la función compuesta $F(s, t) = f\bigl(x(s,t), y(s,t)\bigr)$ tiene derivadas parciales
$$
\frac{\partial F}{\partial s} = f_x\, \frac{\partial x}{\partial s} + f_y\, \frac{\partial y}{\partial s},
\qquad
\frac{\partial F}{\partial t} = f_x\, \frac{\partial x}{\partial t} + f_y\, \frac{\partial y}{\partial t}.
$$
En cada caso, la derivada respecto de un parámetro es la **suma**, extendida a *todas* las variables intermedias, de la derivada de $f$ respecto de la variable multiplicada por la derivada de la variable respecto del parámetro. La regla permite derivar funciones compuestas sin escribirlas explícitamente y calcular la variación de $f$ a lo largo de una curva.

:::dimostrazione
Demostremos el caso de un parámetro. Tomando $h(\tau) = x(t_0 + \tau) - x(t_0)$ y $k(\tau) = y(t_0 + \tau) - y(t_0)$, por la diferenciabilidad de $f$ se tiene
$$
F(t_0 + \tau) - F(t_0) = f_x\, h(\tau) + f_y\, k(\tau) + \omega\bigl(h(\tau), k(\tau)\bigr) \sqrt{h(\tau)^2 + k(\tau)^2},
$$
donde $\omega(h, k) \to 0$ para $(h, k) \to (0, 0)$ y $\omega(0,0) = 0$. Al dividir por $\tau$ se obtiene
$$
\frac{F(t_0 + \tau) - F(t_0)}{\tau} = f_x\, \frac{h(\tau)}{\tau} + f_y\, \frac{k(\tau)}{\tau} + \omega\bigl(h(\tau), k(\tau)\bigr)\, \frac{\sqrt{h(\tau)^2 + k(\tau)^2}}{\tau}.
$$
Para $\tau \to 0$ se tiene $\dfrac{h(\tau)}{\tau} \to x'(t_0)$ y $\dfrac{k(\tau)}{\tau} \to y'(t_0)$ por la derivabilidad de $x$ y $y$. Además, $h(\tau) \to 0$ y $k(\tau) \to 0$ por la continuidad de $x$ y $y$, por lo que $\omega \to 0$. El factor $\dfrac{\sqrt{h^2 + k^2}}{|\tau|}$ tiende a $\sqrt{x'(t_0)^2 + y'(t_0)^2}$, por lo que está **acotado**, y el producto de una función acotada por un infinitésimo tiende a $0$. Por tanto, el cociente incremental de $F$ tiende a $f_x\, x'(t_0) + f_y\, y'(t_0)$. El caso de dos parámetros se deduce aplicando este resultado a las restricciones con un parámetro fijo.
:::
::::

:::esempio
$f(x, y) = x y^2$ con $x(t) = t^2$ y $y(t) = 3t$. Por la **regla de la cadena**, puesto que $f_x = y^2$ y $f_y = 2xy$,
$$
F'(t) = y^2 \cdot 2t + 2xy \cdot 3 = 9t^2 \cdot 2t + 2 \cdot t^2 \cdot 3t \cdot 3 = 18 t^3 + 18 t^3 = 36 t^3 .
$$
La **comprobación directa** confirma el resultado, ya que $F(t) = t^2 \cdot 9t^2 = 9t^4$, luego $F'(t) = 36 t^3$.
:::

::::teorema{#teorema-del-valor-medio titolo="Teorema del valor medio"}
Sea $f$ diferenciable en el abierto $A \subseteq \mathbb{R}^2$ y sean $P$, $Q$ dos puntos tales que el segmento de extremos $P$ y $Q$ esté contenido en $A$. Entonces existe un punto $C$ del segmento, distinto de los extremos, tal que
$$
f(Q) - f(P) = \nabla f(C) \cdot (Q - P) .
$$
En consecuencia, si $\|\nabla f\| \leq M$ en todos los puntos del segmento, se cumple la desigualdad
$$
|f(Q) - f(P)| \leq M\, \|Q - P\| ,
$$
llamada **teorema de los incrementos finitos**. El teorema extiende a las funciones de varias variables el teorema de Lagrange de Cálculo I y permite estimar la variación de $f$ entre dos puntos mediante el gradiente.

:::dimostrazione
El problema se reduce al de una función de una variable al restringir $f$ al segmento. Sea $F(t) = f\bigl(P + t\,(Q - P)\bigr)$ para $t \in [0, 1]$, de modo que $F(0) = f(P)$ y $F(1) = f(Q)$. Por la **regla de la cadena**, $F$ es derivable y
$$
F'(t) = \nabla f\bigl(P + t\,(Q - P)\bigr) \cdot (Q - P) .
$$
Por el **teorema de Lagrange** aplicado a $F$ en $[0, 1]$ existe $t_0 \in (0, 1)$ con $F(1) - F(0) = F'(t_0)$. Tomando $C = P + t_0\,(Q - P)$ se obtiene la igualdad del enunciado. La desigualdad se deduce de la **desigualdad de Cauchy-Schwarz**, pues $|\nabla f(C) \cdot (Q - P)| \leq \|\nabla f(C)\|\, \|Q - P\| \leq M\, \|Q - P\|$.
:::
::::

:::attenzione
Para las funciones de valores vectoriales no se cumple la igualdad del teorema del valor medio. La función $\gamma(t) = (\cos t, \sin t)$ satisface $\gamma(2\pi) - \gamma(0) = (0, 0)$, mientras que $\gamma'(t) = (-\sin t, \cos t)$ tiene norma $1$ para todo $t$, por lo que no se anula en ningún punto. No existe $t_0$ con $\gamma(2\pi) - \gamma(0) = 2\pi\, \gamma'(t_0)$. Para estas funciones *solo* sigue siendo válida la desigualdad de los incrementos finitos.
:::

::::teorema{#gradiente-nullo titolo="Funciones con gradiente nulo"}
Sea $f$ diferenciable en un abierto **conexo** $A \subseteq \mathbb{R}^2$. Si $\nabla f(x, y) = (0, 0)$ para todo $(x, y) \in A$, entonces $f$ es **constante** en $A$. El teorema extiende el resultado de Cálculo I sobre las funciones con derivada nula en un intervalo y se utiliza para establecer que dos potenciales del mismo campo vectorial difieren en una constante.

:::dimostrazione
Se aplica el teorema del valor medio a lo largo de una poligonal que une dos puntos. En un abierto conexo, dos puntos cualesquiera $P$ y $Q$ se pueden unir mediante una poligonal contenida en $A$, de vértices $P = P_0, P_1, \dots, P_m = Q$. Esta propiedad de los abiertos conexos no se demuestra. En cada segmento de extremos $P_{i-1}$ y $P_i$, el **teorema del valor medio** da
$$
f(P_i) - f(P_{i-1}) = \nabla f(C_i) \cdot (P_i - P_{i-1}) = 0 ,
$$
porque el gradiente es nulo en todo punto. Por tanto, $f(P_0) = f(P_1) = \dots = f(P_m)$, es decir, $f(P) = f(Q)$.
:::
::::

:::attenzione
Sin la hipótesis de conexión, la conclusión puede no cumplirse. En el abierto $A = \{ (x, y) : x \neq 0 \}$, formado por dos semiplanos disjuntos, la función que vale $1$ para $x > 0$ y $-1$ para $x < 0$ tiene gradiente nulo en todo punto y no es constante.
:::

## Derivadas segundas y matriz hessiana

:::definizione{#derivate-parziali-seconde titolo="Derivadas parciales segundas"}
Si $f_x$ y $f_y$ son a su vez derivables, sus derivadas parciales son las **derivadas segundas** de $f$, dadas por
$$
f_{xx} = \frac{\partial}{\partial x} f_x, \qquad
f_{xy} = \frac{\partial}{\partial y} f_x, \qquad
f_{yx} = \frac{\partial}{\partial x} f_y, \qquad
f_{yy} = \frac{\partial}{\partial y} f_y .
$$
En la notación $f_{xy}$ se deriva primero respecto de $x$ y luego respecto de $y$. Las derivadas $f_{xy}$ y $f_{yx}$ se llaman **derivadas segundas mixtas**. La función $f$ es **de clase** $C^2(A)$ si *todas* las derivadas segundas existen y son continuas en $A$. Las derivadas segundas describen la curvatura de la gráfica y aparecen en la fórmula de Taylor y en el estudio de máximos y mínimos.
:::

::::teorema{#teorema-di-schwarz titolo="Teorema de Schwarz"}
Si las derivadas segundas mixtas $f_{xy}$ y $f_{yx}$ existen en un entorno de $(x_0, y_0)$ y son continuas en $(x_0, y_0)$, entonces
$$
f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0).
$$
En particular, para una función de clase $C^2$ el **orden de derivación** *no* importa. En los ejercicios, el teorema reduce los cálculos a la mitad, puesto que de las cuatro derivadas segundas bastan tres, y en los ejercicios con funciones regulares la comparación entre $f_{xy}$ y $f_{yx}$ sirve de **comprobación de los cálculos**.

:::dimostrazione
Se escribe de dos maneras distintas el mismo incremento doble, aplicando en cada caso dos veces el teorema de Lagrange. Para $h \neq 0$ y $k \neq 0$ suficientemente pequeños, sea
$$
\Delta(h, k) = f(x_0 + h, y_0 + k) - f(x_0 + h, y_0) - f(x_0, y_0 + k) + f(x_0, y_0) .
$$
Tomando $\varphi(x) = f(x, y_0 + k) - f(x, y_0)$, se tiene $\Delta(h, k) = \varphi(x_0 + h) - \varphi(x_0)$. Por el **teorema de Lagrange** existe $\xi$ comprendido entre $x_0$ y $x_0 + h$ tal que
$$
\Delta(h, k) = h\, \varphi'(\xi) = h \bigl[ f_x(\xi, y_0 + k) - f_x(\xi, y_0) \bigr] .
$$
Aplicando de nuevo el teorema de Lagrange a la función $y \mapsto f_x(\xi, y)$ se obtiene $\eta$ comprendido entre $y_0$ y $y_0 + k$ con
$$
\Delta(h, k) = h\, k\, f_{xy}(\xi, \eta) .
$$
Se repite el razonamiento intercambiando los papeles de las variables. Tomando $\psi(y) = f(x_0 + h, y) - f(x_0, y)$, se tiene $\Delta(h, k) = \psi(y_0 + k) - \psi(y_0)$ y dos aplicaciones del teorema de Lagrange proporcionan un punto $(\xi', \eta')$, con $\xi'$ entre $x_0$ y $x_0 + h$ y $\eta'$ entre $y_0$ y $y_0 + k$, tal que
$$
\Delta(h, k) = h\, k\, f_{yx}(\xi', \eta') .
$$
Puesto que $h k \neq 0$, al comparar las dos expresiones se deduce $f_{xy}(\xi, \eta) = f_{yx}(\xi', \eta')$. Para $(h, k) \to (0, 0)$ los puntos $(\xi, \eta)$ y $(\xi', \eta')$ tienden a $(x_0, y_0)$. Las derivadas mixtas son continuas en $(x_0, y_0)$, por lo que, al pasar al límite, se obtiene $f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)$.
:::
::::

:::definizione{#matrice-hessiana titolo="Matriz hessiana"}
Si $f$ tiene todas las derivadas segundas en $(x_0, y_0)$, la **matriz hessiana** de $f$ en $(x_0, y_0)$ es
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix}.
$$
Por el **teorema de Schwarz**, si $f$ es de clase $C^2$ la matriz es **simétrica**. La matriz hessiana reúne las derivadas segundas al igual que el gradiente reúne las primeras. Proporciona el término cuadrático de la fórmula de Taylor y, en el capítulo sobre máximos y mínimos, permite clasificar los puntos críticos mediante el signo de sus valores propios.
:::

:::esempio
$f(x, y) = x^3 + x y^2$. A partir de las derivadas primeras $f_x = 3x^2 + y^2$ y $f_y = 2xy$ se obtienen $f_{xx} = 6x$, $f_{xy} = 2y$, $f_{yx} = 2y$ y $f_{yy} = 2x$, por lo que
$$
H_f(x, y) =
\begin{pmatrix}
6x & 2y \\[4pt]
2y & 2x
\end{pmatrix}.
$$
Las derivadas mixtas **coinciden**, de acuerdo con el **teorema de Schwarz**, puesto que $f$ es un polinomio y, por tanto, de clase $C^2$.
:::

## Fórmula de Taylor de segundo orden

:::teorema{#formula-di-taylor-secondo-ordine titolo="Fórmula de Taylor de segundo orden con resto de Peano"}
Si $f$ es de clase $C^2$ en un entorno de $(x_0, y_0)$, entonces para $(h, k) \to (0, 0)$
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) ={}& f(x_0, y_0) + f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k \\[6pt]
&+ \frac{1}{2} \Bigl( f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 \Bigr) \\[6pt]
&+ o\bigl(h^2 + k^2\bigr).
\end{aligned}
$$
El polinomio en $h = x - x_0$ y $k = y - y_0$ se llama **polinomio de Taylor de segundo orden** de $f$ centrado en $(x_0, y_0)$. El término de primer grado es $\nabla f \cdot (h, k)$ y el término de segundo grado es la **forma cuadrática** asociada a la matriz hessiana, con el factor $\dfrac{1}{2}$. La fórmula se obtiene aplicando la fórmula de Taylor de una variable a la función $g(t) = f(x_0 + t h,\, y_0 + t k)$, cuyas derivadas se calculan con la regla de la cadena. Para más detalles se remite a los textos de referencia. El polinomio aproxima $f$ cerca del punto con un error despreciable respecto del cuadrado de la distancia y, en el capítulo sobre máximos y mínimos, el **signo del término cuadrático** determina la naturaleza de los puntos críticos.
:::

:::esempio
$f(x, y) = e^x \cos y$ en $(0, 0)$. Se tiene $f(0,0) = 1$ y de las derivadas $f_x = e^x \cos y$, $f_y = -e^x \sin y$, $f_{xx} = e^x \cos y$, $f_{xy} = -e^x \sin y$, $f_{yy} = -e^x \cos y$ se obtienen los valores $f_x(0,0) = 1$, $f_y(0,0) = 0$, $f_{xx}(0,0) = 1$, $f_{xy}(0,0) = 0$ y $f_{yy}(0,0) = -1$. Por tanto, el polinomio de Taylor de segundo orden es
$$
T_2(x, y) = 1 + x + \frac{x^2}{2} - \frac{y^2}{2}.
$$
:::

:::osservazione
Si $f$ es un polinomio de grado a lo sumo $2$, el polinomio de Taylor de segundo orden centrado en un punto *cualquiera* **coincide con** $f$, porque la diferencia entre ambos es un polinomio de grado a lo sumo $2$ que es $o(h^2 + k^2)$ y, por tanto, es nulo. Esto proporciona una **comprobación inmediata** de los cálculos en los ejercicios con funciones polinómicas.
:::
