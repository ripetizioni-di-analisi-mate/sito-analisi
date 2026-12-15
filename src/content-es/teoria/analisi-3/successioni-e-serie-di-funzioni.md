---
titolo: Sucesiones y series de funciones
sommario: La convergencia puntual y la convergencia uniforme de una sucesión de funciones, los teoremas de paso al límite para la continuidad, la integral y la derivada, y la convergencia normal de las series de funciones.
---

## Sucesiones de funciones y convergencia puntual

:::definizione{#successione-di-funzioni titolo="Sucesión de funciones"}
Una **sucesión de funciones** es una familia $(f_n)_{n \in \mathbb{N}}$ de funciones $f_n : A \to \mathbb{R}$, todas definidas en el mismo conjunto $A \subseteq \mathbb{R}$. Para cada $x \in A$ fijo, los valores $f_1(x), f_2(x), f_3(x), \dots$ forman una sucesión numérica. Son ejemplos $f_n(x) = x^n$ en $[0, 1]$ y $f_n(x) = \dfrac{\sin(n x)}{n}$ en $\mathbb{R}$. El capítulo responde a dos preguntas, en qué sentido puede tender $f_n$ a una función límite $f$ y qué propiedades de $f_n$ (continuidad, integral, derivada) se transmiten a la función $f$.
:::

:::definizione{#convergenza-puntuale titolo="Convergencia puntual"}
La sucesión $(f_n)$ **converge puntualmente** a $f$ en $A$ si para todo $x \in A$ la sucesión numérica $f_n(x)$ converge a $f(x)$, es decir, si
$$
\lim_{n \to +\infty} f_n(x) = f(x) \qquad \text{para todo } x \in A .
$$
En la definición con $\varepsilon$, para todo $x \in A$ y para todo $\varepsilon > 0$ existe $N$ tal que $|f_n(x) - f(x)| < \varepsilon$ para todo $n \geq N$. El índice $N$ depende de $\varepsilon$ y *también* del punto $x$. La convergencia puntual se estudia con los métodos de cálculo de límites de sucesiones de Cálculo I, punto por punto, y determina la función candidata a límite $f$. Todas las demás nociones de convergencia del capítulo comparan $f_n$ con esta función.
:::

:::esempio{titolo="La sucesión xⁿ en [0, 1]"}
$f_n(x) = x^n$ en $[0, 1]$. Para $0 \leq x < 1$ la sucesión geométrica $x^n$ tiende a $0$. Para $x = 1$ se tiene $f_n(1) = 1$ para todo $n$. El límite puntual es, por tanto,
$$
f(x) =
\begin{cases}
0 & \text{si } 0 \leq x < 1 \\[4pt]
1 & \text{si } x = 1
\end{cases}
$$
Al aumentar $n$ la gráfica desciende hacia el eje $x$ en todo el intervalo $[0, 1)$, pero *cada* curva vuelve a subir hasta el punto $(1, 1)$.

::grafico{f="x^3" xmin=0 xmax=1.15 ymin=0 ymax=1.15 punti="1,1" titolo="Para $y = x^3$, la curva ya está cerca de $0$ en la mitad del intervalo, pero aun así llega a $(1, 1)$"}

::grafico{f="x^15" xmin=0 xmax=1.15 ymin=0 ymax=1.15 punti="1,1" titolo="Para $y = x^{15}$, casi toda la gráfica se pega al eje $x$ y luego sube bruscamente hacia $(1, 1)$"}
:::

:::attenzione
El límite puntual de funciones continuas puede no ser continuo. Cada $f_n(x) = x^n$ es continua en $[0, 1]$, pero el límite puntual vale $0$ en $[0, 1)$ y $1$ en el punto $1$, por lo que es discontinuo. La convergencia puntual **no conserva la continuidad**. Para conservarla se necesita una noción más fuerte, la convergencia uniforme.

::grafico{f="0*sqrt(1-x);x^2;x^12" xmin=0 xmax=1.2 ymin=-0.15 ymax=1.2 punti="1,0,vuoto;1,1,pieno" etichette="0.62,0.5,y = x²;0.86,0.12,y = x¹²" titolo="$y = x^2$ y $y = x^{12}$ con el límite puntual (en color), que vale $0$ en $[0, 1)$, sobre el eje $x$, y $1$ en el punto $x = 1$"}
:::

## Convergencia uniforme

:::definizione{#convergenza-uniforme titolo="Convergencia uniforme"}
La sucesión $(f_n)$ **converge uniformemente** a $f$ en $A$ si para todo $\varepsilon > 0$ existe $N$ tal que
$$
|f_n(x) - f(x)| < \varepsilon \qquad \text{para todo } n \geq N \text{ y para todo } x \in A .
$$
La diferencia respecto de la convergencia puntual radica en el orden de las condiciones. El *mismo* índice $N$ sirve para *todos* los puntos $x \in A$ simultáneamente. Desde el punto de vista geométrico, para $n \geq N$ la gráfica de $f_n$ está contenida en el tubo de radio $\varepsilon$ alrededor de la gráfica de $f$, es decir, en la franja comprendida entre $f - \varepsilon$ y $f + \varepsilon$. La convergencia uniforme implica la puntual. El recíproco no es cierto, como muestra la sucesión $x^n$ en $[0, 1)$.

::grafico{f="sin(x)+0.2*sin(5*x);sin(x)" area="sin(x)+0.3;sin(x)-0.3;0;6.6" xmin=0 xmax=6.6 ymin=-1.6 ymax=1.6 titolo="Franja entre $f - \varepsilon$ y $f + \varepsilon$ con $f(x) = \sin x$ (línea de trazos) y $\varepsilon = \dfrac{3}{10}$. La gráfica de $f_5(x) = \sin x + \dfrac{\sin(5x)}{5}$ está enteramente dentro de la franja, porque $|f_5(x) - f(x)| \leq \dfrac{1}{5}$ para todo $x$"}
:::

:::teorema{#criterio-del-sup titolo="Criterio del supremo"}
$(f_n)$ converge uniformemente a $f$ en $A$ *si y solo si*
$$
M_n = \sup_{x \in A} \, |f_n(x) - f(x)| \xrightarrow[n \to +\infty]{} 0 .
$$
La equivalencia se deduce de la definición, puesto que la condición $|f_n(x) - f(x)| < \varepsilon$ para todo $x \in A$ implica $M_n \leq \varepsilon$ y, recíprocamente, la condición $M_n < \varepsilon$ implica $|f_n(x) - f(x)| < \varepsilon$ para todo $x \in A$. El criterio transforma el estudio de la convergencia uniforme en un problema de Cálculo I. Para cada $n$ se busca el máximo de $|f_n - f|$ en $A$, por lo general mediante el estudio de la derivada, y luego se calcula el límite de la sucesión numérica $M_n$.
:::

:::esempio{titolo="Criterio del supremo mediante el estudio de la derivada"}
$f_n(x) = x\,e^{-n x}$ en $[0, +\infty)$. Para cada $x \geq 0$ fijo, $e^{-n x} \to 0$ si $x > 0$ y $f_n(0) = 0$, por lo que el límite puntual es $f = 0$. Puesto que $f_n \geq 0$, se estudia la propia $f_n$
$$
f_n'(x) = e^{-n x} (1 - n x),
$$
por lo que $f_n$ crece en $\left[0, \dfrac{1}{n}\right]$ y después decrece, y el máximo es
$$
M_n = f_n\!\left(\frac{1}{n}\right) = \frac{1}{n e} \xrightarrow[n \to +\infty]{} 0 .
$$
Por tanto, la convergencia es **uniforme** en $[0, +\infty)$.

::grafico{f="x*exp(-x);x*exp(-3*x);x*exp(-8*x)" xmin=0 xmax=4 ymin=-0.04 ymax=0.45 punti="1,0.3679,pieno;0.3333,0.1226,pieno;0.125,0.046,pieno" etichette="1.1,0.39,n = 1;0.42,0.15,n = 3;0.2,0.075,n = 8" titolo="$y = x\,e^{-nx}$ para $n = 1, 3, 8$. El máximo se encuentra en $x = \dfrac{1}{n}$, vale $\dfrac{1}{ne}$ y tiende a $0$"}
:::

:::attenzione
Una misma sucesión puede converger uniformemente en un conjunto y no en otro. $f_n(x) = x^n$ converge puntualmente a $0$ en $[0, 1)$, pero $\sup_{x \in [0,1)} x^n = 1$ para todo $n$, por lo que la convergencia **no es uniforme** en $[0, 1)$. En $[0, a]$ con $0 < a < 1$ se obtiene $M_n = a^n \to 0$, por lo que la convergencia es **uniforme** en *todo* intervalo $[0, a]$. El conjunto en el que se trabaja forma parte de la respuesta.

::grafico{f="x^8" xmin=0 xmax=1.2 ymin=-0.1 ymax=1.2 punti="0.8,0.1678,pieno;1,1,vuoto" segmenti="0.8,0,0.8,0.1678;0,0.1678,0.8,0.1678" etichette="0.78,-0.08,a" titolo="$y = x^8$ con $a = \dfrac{4}{5}$. En $[0, a]$ el máximo es $a^8 \approx 0{,}17$, mientras que en $[0, 1)$ los valores se acercan a $1$ cuando $x \to 1^-$"}
:::

:::osservazione
El estudio de una sucesión de funciones sigue un esquema en dos etapas. Primero se calcula el límite puntual $f$, punto por punto, distinguiendo los casos cuando la expresión lo requiere. Después se estudia $M_n = \sup |f_n - f|$ en el conjunto dado y en los posibles subconjuntos en los que mejora la convergencia, como en los ejemplos $[0, a] \subset [0, 1)$ o bien $[\delta, +\infty) \subset (0, +\infty)$.
:::

::::teorema{#condizione-di-cauchy-uniforme titolo="Condición de Cauchy para la convergencia uniforme"}
La sucesión $(f_n)$ converge uniformemente en $A$ *si y solo si* para todo $\varepsilon > 0$ existe $N$ tal que
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{para todo } n, m \geq N \text{ y para todo } x \in A .
$$
En la condición intervienen solo los términos de la sucesión y no la función límite, lo que permite demostrar la convergencia uniforme cuando no se conoce el límite.

:::dimostrazione
Si $(f_n)$ converge uniformemente a $f$, fijado $\varepsilon > 0$ existe $N$ tal que $|f_n(x) - f(x)| < \dfrac{\varepsilon}{2}$ para todo $n \geq N$ y todo $x \in A$. Para $n, m \geq N$ la desigualdad triangular da
$$
|f_n(x) - f_m(x)| \leq |f_n(x) - f(x)| + |f(x) - f_m(x)| < \varepsilon .
$$
Recíprocamente, supongamos que se cumple la condición. Para cada $x \in A$ fijo la sucesión numérica $\bigl(f_n(x)\bigr)$ satisface la condición de Cauchy, por lo que converge. Se denota por $f(x)$ su límite. Fijados $\varepsilon > 0$ y el correspondiente $N$, en la desigualdad $|f_n(x) - f_m(x)| < \varepsilon$ se mantiene fijo $n \geq N$ y se hace tender $m$ a $+\infty$. Se obtiene
$$
|f_n(x) - f(x)| \leq \varepsilon \qquad \text{para todo } n \geq N \text{ y para todo } x \in A ,
$$
con el mismo $N$ para todos los puntos, es decir, la convergencia uniforme.
:::
::::

:::richiamo{titolo="Criterio de Cauchy para las sucesiones numéricas"}
Una sucesión de números reales $(a_n)$ es convergente si y solo si para todo $\varepsilon > 0$ existe $N$ tal que $|a_n - a_m| < \varepsilon$ para todo $n, m \geq N$.
:::

## Continuidad del límite uniforme

::::teorema{#continuita-del-limite-uniforme titolo="Continuidad del límite uniforme"}
Si las $f_n$ son continuas en $A$ y $f_n \to f$ uniformemente en $A$, entonces $f$ es **continua** en $A$. El teorema también se utiliza *por contraposición*. Si el límite puntual de funciones continuas es discontinuo, como ocurre con $x^n$ en $[0, 1]$, la convergencia **no puede ser uniforme**.

:::dimostrazione
Fijemos $x_0 \in A$ y $\varepsilon > 0$. Por la convergencia uniforme existe un índice $n$ tal que
$$
|f_n(x) - f(x)| < \frac{\varepsilon}{3} \qquad \text{para todo } x \in A .
$$
Puesto que $f_n$ es continua en $x_0$, existe $\delta > 0$ tal que $|f_n(x) - f_n(x_0)| < \dfrac{\varepsilon}{3}$ para todo $x \in A$ con $|x - x_0| < \delta$. Para tales $x$, de la **desigualdad triangular** se deduce
$$
\begin{aligned}
|f(x) - f(x_0)|
&\leq |f(x) - f_n(x)| + |f_n(x) - f_n(x_0)| + |f_n(x_0) - f(x_0)| \\[4pt]
&< \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon ,
\end{aligned}
$$
por lo que $f$ es continua en $x_0$. Puesto que $x_0$ es un punto cualquiera de $A$, $f$ es **continua** en $A$.
:::
::::

:::attenzione
El recíproco del teorema *no* es cierto. El límite puntual puede ser continuo incluso cuando la convergencia no es uniforme. $f_n(x) = n x (1 - x)^n$ en $[0, 1]$ converge puntualmente a $0$, que es una función continua. El máximo se encuentra en $x = \dfrac{1}{n+1}$ y vale $\left(\dfrac{n}{n+1}\right)^{n+1} \to \dfrac{1}{e} \neq 0$, por lo que la convergencia **no es uniforme**.

::grafico{f="3*x*(1-x)^3;10*x*(1-x)^10;40*x*(1-x)^40" xmin=0 xmax=1.05 ymin=-0.04 ymax=0.45 asintoti="y=0.3679" etichette="0.42,0.3,n = 3;0.17,0.39,n = 10;0.04,0.41,n = 40" titolo="$y = nx(1 - x)^n$ para $n = 3, 10, 40$. El pico se desplaza hacia $0$, pero su altura tiende a $\dfrac{1}{e}$ (recta de trazos)"}
:::

## Paso al límite bajo el signo integral

:::teorema{#scambio-limite-integrale titolo="Paso al límite bajo el signo integral"}
Si las $f_n$ son continuas en $[a, b]$ y $f_n \to f$ uniformemente en $[a, b]$, entonces $f$ es continua y, por tanto, integrable, y
$$
\lim_{n \to +\infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx .
$$
La tesis se deduce de la cota superior
$$
\left| \int_a^b f_n(x)\,dx - \int_a^b f(x)\,dx \right|
\leq \int_a^b |f_n(x) - f(x)|\,dx
\leq (b - a) \, M_n ,
$$
puesto que $M_n = \sup_{[a,b]} |f_n - f| \to 0$ por la convergencia uniforme. El teorema permite calcular el límite de una sucesión de integrales sin calcular *cada una* de las integrales, integrando directamente la función límite.
:::

:::attenzione
Con la *sola* convergencia puntual el intercambio de límite e integral **puede no ser válido**. $f_n(x) = 2 n^2 x \, e^{-n^2 x^2}$ en $[0, 1]$ converge puntualmente a $0$, pero
$$
\int_0^1 2 n^2 x \, e^{-n^2 x^2} dx
= \Bigl[ -e^{-n^2 x^2} \Bigr]_0^1
= 1 - e^{-n^2} \xrightarrow[n \to +\infty]{} 1 \neq 0 .
$$
El área bajo la gráfica se concentra en un pico cada vez más alto y estrecho cerca de $0$, que la convergencia puntual no controla.

::grafico{f="2*x*exp(-x*x);8*x*exp(-4*x*x);32*x*exp(-16*x*x)" area="32*x*exp(-16*x*x);0;0;1" xmin=0 xmax=1.15 ymin=-0.2 ymax=3.8 etichette="0.75,1,n = 1;0.42,1.85,n = 2;0.22,3.55,n = 4" titolo="$y = 2n^2 x\,e^{-n^2 x^2}$ para $n = 1, 2, 4$. El pico crece y se estrecha cerca de $0$, mientras que el área en $[0, 1]$, coloreada para $n = 4$, vale $1 - e^{-n^2}$"}
:::

## Derivación de sucesiones de funciones

:::teorema{#derivazione-per-successioni titolo="Teorema de derivación de sucesiones de funciones"}
Sean $f_n \in C^1([a, b])$ tales que
$$
\begin{cases}
f_n(x_0) \text{ converge en al menos un punto } x_0 \in [a, b] \\[4pt]
f_n' \to g \text{ uniformemente en } [a, b]
\end{cases}
$$
Entonces $f_n$ converge uniformemente en $[a, b]$ a una función $f \in C^1([a, b])$ y se cumple $f' = g$, es decir,
$$
\left( \lim_{n \to +\infty} f_n \right)' = \lim_{n \to +\infty} f_n' .
$$
La hipótesis de convergencia uniforme se refiere a las derivadas $f_n'$, *no* a las $f_n$. La convergencia uniforme de las $f_n$ por sí sola no proporciona información alguna sobre las derivadas, como muestra el contraejemplo siguiente. En la demostración se escribe $f_n(x) = f_n(x_0) + \displaystyle\int_{x_0}^{x} f_n'(t)\,dt$ y se aplica a las derivadas el **paso al límite bajo el signo integral**.
:::

:::attenzione
$f_n(x) = \dfrac{\sin(n^2 x)}{n}$ converge uniformemente a $0$ en $\mathbb{R}$, porque $\sup_{\mathbb{R}} |f_n| = \dfrac{1}{n} \to 0$. Las derivadas son $f_n'(x) = n \cos(n^2 x)$ y en $x = 0$ se tiene $f_n'(0) = n \to +\infty$, mientras que la derivada del límite es $0$. Por tanto, de la convergencia uniforme de las $f_n$ **no se deduce** la convergencia de las derivadas.

::grafico{f="sin(9*x)/3;3*x" xmin=-1.5 xmax=1.5 ymin=-1.1 ymax=1.1 uguale=1 titolo="$y = \dfrac{\sin(9x)}{3}$, es decir, $n = 3$. Los valores se mantienen entre $-\dfrac{1}{3}$ y $\dfrac{1}{3}$, pero la recta tangente en el origen (línea de trazos) tiene pendiente $3 = n$"}
:::

## Series de funciones

:::definizione{#serie-di-funzioni titolo="Series de funciones y convergencia puntual"}
Dada una sucesión de funciones $f_n : A \to \mathbb{R}$, la **serie de funciones** $\displaystyle\sum_{n=1}^{\infty} f_n$ es la sucesión de las **sumas parciales**
$$
s_N(x) = \sum_{n=1}^{N} f_n(x) .
$$
La serie **converge puntualmente** en $x \in A$ si la serie numérica $\displaystyle\sum_{n=1}^{\infty} f_n(x)$ converge. La suma es la función $f(x) = \displaystyle\lim_{N \to +\infty} s_N(x)$, definida en el conjunto de convergencia. Para cada $x$ fijo se aplican los criterios de las series numéricas (comparación, cociente, raíz, Leibniz), para los que se remite al capítulo sobre series de Cálculo I.
:::

:::definizione{#convergenza-uniforme-serie titolo="Convergencia uniforme de una serie"}
La serie $\sum f_n$ **converge uniformemente** en $A$ si la sucesión de las sumas parciales $s_N$ converge uniformemente en $A$ a la suma $f$, es decir, si
$$
\sup_{x \in A} \, \bigl| f(x) - s_N(x) \bigr|
= \sup_{x \in A} \, \left| \sum_{n = N+1}^{\infty} f_n(x) \right|
\xrightarrow[N \to +\infty]{} 0 .
$$
La cantidad que se debe controlar es el **resto** $N$-ésimo de la serie. Puesto que, en general, no se conoce la suma $f$ en forma explícita, esta condición rara vez se comprueba directamente. El criterio de convergencia normal la sustituye por una condición que solo se refiere a los términos $f_n$.
:::

:::definizione{#convergenza-totale titolo="Convergencia normal"}
La serie $\sum f_n$ **converge normalmente** en $A$ si existe una sucesión numérica $(M_n)$ tal que
$$
\begin{cases}
|f_n(x)| \leq M_n \ \text{ para todo } x \in A \\[4pt]
\displaystyle\sum_{n=1}^{\infty} M_n \ \text{ converge}
\end{cases}
$$
La elección más precisa es $M_n = \sup_{A} |f_n|$. La convergencia normal equivale a la convergencia de la serie numérica $\sum_n \sup_A |f_n|$. La condición se comprueba acotando superiormente cada término, *sin* conocer la suma de la serie, y por ello es la herramienta habitual en los ejercicios.
:::

::::teorema{#totale-implica-uniforme titolo="Criterio de Weierstrass por el que la convergencia normal implica la uniforme"}
Si $\sum f_n$ converge normalmente en $A$, entonces converge **absolutamente** en cada punto de $A$ y **uniformemente** en $A$. La cadena de implicaciones entre las nociones de convergencia es
$$
\text{normal} \implies \text{uniforme} \implies \text{puntual},
$$
y *ninguna* de las dos implicaciones es reversible.

:::dimostrazione
Sea $(M_n)$ como en la definición de convergencia normal. Para cada $x \in A$ fijo se tiene $0 \leq |f_n(x)| \leq M_n$ y la serie $\sum M_n$ converge, por lo que, por el **criterio de comparación**, la serie $\sum |f_n(x)|$ converge. Por tanto, la serie converge absolutamente, luego puntualmente, y tiene una suma $f(x)$ en cada punto de $A$. Para el resto $N$-ésimo, para todo $x \in A$ se tiene
$$
\bigl| f(x) - s_N(x) \bigr|
= \left| \sum_{n=N+1}^{\infty} f_n(x) \right|
\leq \sum_{n=N+1}^{\infty} |f_n(x)|
\leq \sum_{n=N+1}^{\infty} M_n ,
$$
por lo que $\sup_{A} |f - s_N| \leq \displaystyle\sum_{n=N+1}^{\infty} M_n$. Puesto que la serie $\sum M_n$ converge, su cola tiende a $0$ cuando $N \to +\infty$, por lo que la convergencia es **uniforme** en $A$.
:::
::::

:::richiamo{titolo="Criterio de comparación"}
Si $0 \leq a_n \leq b_n$ a partir de cierto índice y $\sum b_n$ converge, entonces $\sum a_n$ **converge**.
:::

:::esempio{titolo="Convergencia normal en ℝ"}
$\displaystyle\sum_{n=1}^{\infty} \frac{\cos(n x)}{2^n}$ en $\mathbb{R}$. Puesto que $|\cos(n x)| \leq 1$ para todo $x$, se tiene
$$
\left| \frac{\cos(n x)}{2^n} \right| \leq \frac{1}{2^n} = M_n ,
$$
y la serie geométrica $\sum \dfrac{1}{2^n}$ converge. Por tanto, la serie **converge normalmente** en $\mathbb{R}$, por lo que también converge uniformemente y puntualmente en cada punto.

::grafico{f="(0.5*cos(x)-0.25)/(1.25-cos(x));cos(x)/2;cos(x)/2+cos(2*x)/4" legenda="y = f(x);y = s_1(x);y = s_2(x)" xmin=-3.5 xmax=3.5 ymin=-0.8 ymax=1.2 titolo="Suma de la serie (en color) y sumas parciales $s_1$ (línea de trazos) y $s_2$ (roja). En todo $\mathbb{R}$ la diferencia entre $s_N$ y la suma es a lo sumo $\dfrac{1}{2^N}$"}
:::

:::attenzione
La convergencia normal es una condición *suficiente* pero *no necesaria* para la convergencia uniforme. La serie $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n + x^2}$ converge puntualmente en $\mathbb{R}$ por el **criterio de Leibniz** y el resto satisface $|f(x) - s_N(x)| \leq \dfrac{1}{N + 1 + x^2} \leq \dfrac{1}{N+1} \to 0$, por lo que la convergencia es **uniforme** en $\mathbb{R}$. Sin embargo, $\sup_{\mathbb{R}} \left| \dfrac{(-1)^n}{n + x^2} \right| = \dfrac{1}{n}$ y la serie armónica diverge, por lo que la convergencia **no es normal**.
:::

:::richiamo{titolo="Criterio de Leibniz"}
Si $(a_n)$ es decreciente y $a_n \to 0$, la serie $\sum (-1)^n a_n$ **converge** y el resto satisface $|s - s_N| \leq a_{N+1}$.
:::

## Continuidad, integración y derivación término a término

Los teoremas de paso al límite para las sucesiones, aplicados a las sumas parciales $s_N$, dan los tres resultados siguientes.

:::teorema{#continuita-della-somma titolo="Continuidad de la suma"}
Si las $f_n$ son continuas en $A$ y la serie $\sum f_n$ converge uniformemente en $A$ (en particular, si converge normalmente), la suma $f$ es **continua** en $A$. El enunciado se deduce de la **continuidad del límite uniforme**, puesto que las sumas parciales $s_N$ son continuas por ser sumas finitas de funciones continuas. La continuidad es una propiedad local. Si el dominio es un intervalo, para concluir que $f$ es continua en $A$ basta la convergencia normal en *todo* intervalo cerrado y acotado contenido en $A$. Esta observación se utiliza cuando no hay convergencia normal en todo $A$.
:::

:::teorema{#integrazione-termine-a-termine titolo="Integración término a término"}
Si las $f_n$ son continuas en $[a, b]$ y la serie $\sum f_n$ converge uniformemente en $[a, b]$ con suma $f$, entonces
$$
\int_a^b f(x)\,dx = \sum_{n=1}^{\infty} \int_a^b f_n(x)\,dx .
$$
El enunciado se deduce del **paso al límite bajo el signo integral** aplicado a las $s_N$, puesto que la integral de $s_N$ es la suma parcial de la serie de las integrales. El teorema transforma la integral de una suma infinita, que en general no se puede calcular directamente, en la serie numérica de las integrales de cada uno de los términos.
:::

:::teorema{#derivazione-termine-a-termine titolo="Derivación término a término"}
Sean $f_n \in C^1([a, b])$ tales que
$$
\begin{cases}
\displaystyle\sum f_n(x_0) \ \text{ converge en al menos un punto } x_0 \in [a, b] \\[4pt]
\displaystyle\sum f_n' \ \text{ converge uniformemente en } [a, b]
\end{cases}
$$
Entonces la serie $\sum f_n$ converge uniformemente en $[a, b]$, la suma $f$ es de clase $C^1$ y
$$
f'(x) = \sum_{n=1}^{\infty} f_n'(x) .
$$
El enunciado es el **teorema de derivación de sucesiones de funciones** aplicado a las sumas parciales. En los ejercicios la hipótesis sobre la serie de las derivadas se comprueba casi siempre mediante la **convergencia normal** de $\sum f_n'$.
:::

:::esempio{titolo="Derivación término a término"}
$f(x) = \displaystyle\sum_{n=1}^{\infty} \frac{\sin(n x)}{n^3}$ en $\mathbb{R}$. La serie **converge normalmente** en $\mathbb{R}$ porque $\left| \dfrac{\sin(n x)}{n^3} \right| \leq \dfrac{1}{n^3}$ y $\sum \dfrac{1}{n^3}$ converge, por lo que $f$ está definida y es **continua** en $\mathbb{R}$. La serie de las derivadas es
$$
\sum_{n=1}^{\infty} \frac{\cos(n x)}{n^2},
$$
que converge normalmente en $\mathbb{R}$ con $M_n = \dfrac{1}{n^2}$. *Ambas* hipótesis del teorema se cumplen en todo intervalo $[-a, a]$, por lo que $f \in C^1(\mathbb{R})$ y $f'(x) = \displaystyle\sum_{n=1}^{\infty} \frac{\cos(n x)}{n^2}$.
:::
