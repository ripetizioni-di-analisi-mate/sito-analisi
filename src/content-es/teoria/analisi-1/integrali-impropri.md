---
titolo: Integrales impropias
sommario: Cómo se extiende la integral a intervalos no acotados y a funciones no acotadas, qué integrales se toman como referencia y cómo los criterios de comparación determinan la convergencia sin calcular una primitiva.
---

## Integral en un intervalo no acotado

:::definizione{#integrale-su-intervallo-illimitato titolo="Integral en un intervalo no acotado"}
Sea $f : [a, +\infty) \to \mathbb{R}$ una función integrable en $[a, t]$ para todo $t > a$. La **integral impropia** de $f$ en $[a, +\infty)$ es
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx .
$$
La integral se llama

- **convergente** si el límite existe y es finito.
- **divergente** si el límite es $+\infty$ o $-\infty$.
- **oscilante** si el límite no existe.

En $(-\infty, b]$ la definición utiliza el límite cuando $t \to -\infty$ de la integral en $[t, b]$. El problema que se aborda en este capítulo es determinar en cuál de los tres casos se encuentra una integral, es decir, su **carácter**.

::grafico{f="1/x^2" area="1/x^2;0;1;4" punti="4,0,pieno,t" xmin=-0.5 xmax=9 ymin=-0.15 ymax=1.25 titolo="La integral en $[1, t]$ es el área coloreada bajo $y = \dfrac{1}{x^2}$ y vale $1 - \dfrac{1}{t}$. La integral impropia es el límite de esta área cuando $t \to +\infty$, es decir, $1$"}

:::

:::esempio{titolo="Los tres tipos de comportamiento"}
$$
\int_1^{t} \frac{dx}{x^2} = 1 - \frac{1}{t} \to 1, \qquad
\int_1^{t} \frac{dx}{x} = \ln t \to +\infty, \qquad
\int_0^{t} \cos x \,dx = \sin t .
$$
La primera integral **converge** y vale $1$. La segunda **diverge**. La tercera es **oscilante**, porque $\sin t$, cuando $t \to +\infty$, oscila entre $-1$ y $1$ sin tener límite.
:::

:::osservazione
El carácter depende *únicamente* del comportamiento cerca del punto crítico. Para $a < b$ las integrales en $[a, +\infty)$ y en $[b, +\infty)$ difieren en la integral ordinaria en $[a, b]$, por lo que tienen el **mismo carácter**. Por eso, los criterios de este capítulo solo exigen que las hipótesis se cumplan **para valores suficientemente grandes**, es decir, a partir de cierto punto.
:::

## Integral de una función no acotada

:::definizione{#integrale-di-funzione-illimitata titolo="Integral de una función no acotada cerca de un extremo"}
Sea $f : (a, b] \to \mathbb{R}$ una función integrable en $[t, b]$ para todo $t \in (a, b]$ y no acotada cerca de $a$. Se define
$$
\int_a^{b} f(x)\,dx = \lim_{t \to a^{+}} \int_t^{b} f(x)\,dx ,
$$
con la misma terminología de integral convergente, divergente u oscilante. Si $f$ no está acotada cerca de $b$, se utiliza el límite cuando $t \to b^{-}$ de la integral en $[a, t]$. Un extremo cerca del cual la función no está acotada, al igual que un extremo infinito, se llama **punto crítico** de la integral.
:::

:::esempio
$$
\int_t^{1} \frac{dx}{x} = -\ln t \to +\infty \quad (t \to 0^{+}),
\qquad
\int_t^{1} \frac{dx}{\sqrt{x}} = 2 - 2\sqrt{t} \to 2 .
$$
La integral de $\dfrac{1}{x}$ en $(0, 1]$ **diverge**, mientras que la de $\dfrac{1}{\sqrt{x}}$ **converge** y vale $2$, aunque *ambos* integrandos tienden a $+\infty$ cuando $x \to 0^{+}$.

::grafico{f="1/sqrt(x);1/x" area="1/sqrt(x);0;0.0001;1" segmenti="1,0,1,1" xmin=-0.3 xmax=3 ymin=-0.3 ymax=6 titolo="En $(0, 1]$ el área coloreada bajo $y = \dfrac{1}{\sqrt{x}}$ es finita y vale $2$. Bajo $y = \dfrac{1}{x}$ (línea discontinua), que crece más rápidamente cerca de $0$, el área es infinita"}

:::

## Varios puntos críticos

:::definizione{#piu-punti-critici titolo="Integral con varios puntos críticos"}
Si hay más de un punto crítico (ambos extremos o puntos interiores cerca de los cuales la función no está acotada), se fijan puntos intermedios y la integral **se descompone** en una suma de integrales con un solo punto crítico cada una. La integral converge si convergen *todas* las partes y su valor es la suma de sus valores. Si *al menos una* parte no converge, la integral **no converge**. Por la aditividad de la integral, el carácter y el valor no dependen de la elección de los puntos intermedios.
$$
\int_0^{+\infty} \frac{dx}{\sqrt{x}\,(1 + x)}
= \int_0^{1} \frac{dx}{\sqrt{x}\,(1 + x)} + \int_1^{+\infty} \frac{dx}{\sqrt{x}\,(1 + x)}
$$
La primera parte tiene como punto crítico $0$, donde el integrando no está acotado. La segunda tiene como punto crítico $+\infty$.
:::

:::attenzione
La **fórmula fundamental del cálculo integral** se aplica cuando el integrando es continuo en *todo* el intervalo cerrado. Para $\displaystyle\int_{-1}^{1} \frac{dx}{x^2}$ el cálculo directo con la primitiva $-\dfrac{1}{x}$ daría $-2$, un valor negativo para una función positiva. El punto crítico $x = 0$ es interior y cada una de las dos integrales en $[-1, 0)$ y en $(0, 1]$ **diverge**.

::grafico{f="1/x^2" area="1/x^2;0;-1;-0.001|1/x^2;0;0.001;1" asintoti="x=0" xmin=-2 xmax=2 ymin=-0.5 ymax=8 titolo="$y = \dfrac{1}{x^2}$ es positiva en $[-1, 0)$ y en $(0, 1]$ y no está acotada cerca de $0$. Cada una de las dos regiones coloreadas tiene área infinita"}

:::

## Integrales de referencia

Los criterios de comparación reducen el estudio de cada integral al de unas pocas **integrales de referencia**, calculadas de una vez por todas.

::::teorema{#integrali-campione titolo="Integrales de referencia de potencias"}
Para $\alpha \in \mathbb{R}$ se tiene
$$
\int_1^{+\infty} \frac{dx}{x^{\alpha}}
\ \text{converge si y solo si } \alpha > 1,
\qquad
\int_0^{1} \frac{dx}{x^{\alpha}}
\ \text{converge si y solo si } \alpha < 1 .
$$
En caso de convergencia, los valores son $\dfrac{1}{\alpha - 1}$ y $\dfrac{1}{1 - \alpha}$. En el infinito convergen las integrales de las potencias que tienden a $0$ *más rápidamente* que $\dfrac{1}{x}$. Cerca de $0$ convergen las integrales de las potencias que tienden a infinito *más lentamente* que $\dfrac{1}{x}$. Las dos condiciones son incompatibles, por lo que $\displaystyle\int_0^{+\infty} \frac{dx}{x^{\alpha}}$ **no converge** para ningún valor de $\alpha$. Estas integrales sirven de referencia en los criterios de comparación.

::grafico{f="1/sqrt(x);1/x;1/x^2" segmenti="1,0,1,1" punti="1,1,pieno" xmin=-0.3 xmax=5 ymin=-0.3 ymax=4 titolo="$y = \dfrac{1}{\sqrt{x}}$ (en color), $y = \dfrac{1}{x}$ (línea discontinua), $y = \dfrac{1}{x^2}$ (en rojo). Para $x > 1$ la curva más baja es la de $\dfrac{1}{x^2}$ y para $0 < x < 1$ la más baja es la de $\dfrac{1}{\sqrt{x}}$"}

:::dimostrazione
Para $\alpha \neq 1$ una primitiva de $x^{-\alpha}$ es $\dfrac{x^{1 - \alpha}}{1 - \alpha}$, por lo que
$$
\int_1^{t} \frac{dx}{x^{\alpha}} = \frac{t^{1 - \alpha} - 1}{1 - \alpha} .
$$
Si $\alpha > 1$, el exponente $1 - \alpha$ es negativo, por lo que $t^{1 - \alpha} \to 0$ y la integral **converge** al valor $\dfrac{1}{\alpha - 1}$. Si $\alpha < 1$, el exponente es positivo, por lo que $t^{1 - \alpha} \to +\infty$ y la integral **diverge**. Para $\alpha = 1$ se tiene $\displaystyle\int_1^{t} \frac{dx}{x} = \ln t \to +\infty$. Cerca de $0$, para $\alpha \neq 1$,
$$
\int_t^{1} \frac{dx}{x^{\alpha}} = \frac{1 - t^{1 - \alpha}}{1 - \alpha} ;
$$
cuando $t \to 0^{+}$, la potencia $t^{1 - \alpha}$ tiende a $0$ si $\alpha < 1$, en cuyo caso la integral converge al valor $\dfrac{1}{1 - \alpha}$, y tiende a $+\infty$ si $\alpha > 1$, en cuyo caso la integral diverge. Para $\alpha = 1$ se tiene $\displaystyle\int_t^{1} \frac{dx}{x} = -\ln t \to +\infty$.
:::
::::

:::esempio{titolo="Un área finita y un área infinita"}
El área bajo la gráfica de $y = \dfrac{1}{x^{2}}$ en $[1, +\infty)$ es **finita** y vale $1$, mientras que el área bajo la gráfica de $y = \dfrac{1}{x}$ es **infinita**, aunque ambas funciones tienden a $0$. El carácter de la integral mide la *velocidad* con la que el integrando tiende a $0$.

::grafico{f="1/x" area="1/x;0;1;10" punti="1,1,pieno" xmin=-0.5 xmax=10 ymin=-0.15 ymax=1.25 titolo="Para $y = \dfrac{1}{x}$ en $[1, +\infty)$ la integral diverge"}

::grafico{f="1/x^2" area="1/x^2;0;1;10" punti="1,1,pieno" xmin=-0.5 xmax=10 ymin=-0.15 ymax=1.25 titolo="Para $y = \dfrac{1}{x^2}$ en $[1, +\infty)$ la integral converge y vale $1$"}

:::

::::teorema{#campione-logaritmico titolo="Integral de referencia con logaritmo"}
Para $\beta \in \mathbb{R}$ se tiene
$$
\int_2^{+\infty} \frac{dx}{x\,(\ln x)^{\beta}} \ \text{converge si y solo si } \beta > 1 .
$$
Para $\beta > 0$ el integrando tiende a $0$ más rápidamente que $\dfrac{1}{x}$ y más lentamente que cualquier $\dfrac{1}{x^{\alpha}}$ con $\alpha > 1$, por lo que la comparación con las potencias deja el carácter *sin determinar*. Esta integral de referencia cubre los **casos intermedios**.

:::dimostrazione
Con la sustitución $u = \ln x$, $du = \dfrac{dx}{x}$,
$$
\int_2^{t} \frac{dx}{x\,(\ln x)^{\beta}} = \int_{\ln 2}^{\ln t} \frac{du}{u^{\beta}} ,
$$
y $\ln t \to +\infty$ cuando $t \to +\infty$, por lo que la integral tiene el mismo carácter que $\displaystyle\int_{\ln 2}^{+\infty} \frac{du}{u^{\beta}}$. El desplazamiento del extremo inferior de $1$ a $\ln 2$ no cambia el carácter, por lo que de la integral de referencia de potencias se deduce la **convergencia** *si y solo si* $\beta > 1$.
:::
::::

## Criterio de comparación

::::teorema{#criterio-del-confronto titolo="Criterio de comparación"}
Sean $f, g : [a, +\infty) \to \mathbb{R}$ funciones integrables en $[a, t]$ para todo $t > a$, con $0 \leq f(x) \leq g(x)$ para todo $x \geq a$.

- Si $\displaystyle\int_a^{+\infty} g(x)\,dx$ converge, entonces $\displaystyle\int_a^{+\infty} f(x)\,dx$ converge.
- Si $\displaystyle\int_a^{+\infty} f(x)\,dx$ diverge, entonces $\displaystyle\int_a^{+\infty} g(x)\,dx$ diverge.

El enunciado también es válido para un punto crítico finito si se cumplen las desigualdades cerca del punto crítico. El criterio determina el carácter comparando el integrando con una función de referencia, *sin* buscar una primitiva.

:::dimostrazione
La función integral $F(t) = \displaystyle\int_a^{t} f(x)\,dx$ es creciente, puesto que para $t_1 < t_2$ la diferencia $F(t_2) - F(t_1) = \displaystyle\int_{t_1}^{t_2} f(x)\,dx$ es no negativa, dado que $f \geq 0$. Supongamos que la integral de $g$ converge al valor $S$. También $G(t) = \displaystyle\int_a^{t} g(x)\,dx$ es creciente porque $g \geq f \geq 0$. Puesto que $G$ es creciente y tiende a $S$, se cumple $G(t) \leq S$ para todo $t$. De la monotonía de la integral respecto del integrando se deduce entonces
$$
F(t) \leq G(t) \leq S \qquad \text{para todo } t > a ,
$$
por lo que $F$ es **creciente y acotada superiormente**. Si se toma $\Lambda = \sup F \in \mathbb{R}$, para todo $\varepsilon > 0$ existe un $t_0$ con $F(t_0) > \Lambda - \varepsilon$, y para todo $t > t_0$ la monotonía da
$$
\Lambda - \varepsilon < F(t_0) \leq F(t) \leq \Lambda ,
$$
por lo que $F(t) \to \Lambda$ cuando $t \to +\infty$ y la integral de $f$ **converge**. La segunda parte es la **contrarrecíproca** de la primera, puesto que, si la integral de $g$ convergiera, por lo que se acaba de demostrar también convergería la de $f$.
:::
::::

:::osservazione
Para una función no negativa, la función integral es creciente, por lo que su límite **siempre existe**, finito o igual a $+\infty$, por el argumento de monotonía de la demostración anterior. Por tanto, la integral de una función no negativa converge o diverge a $+\infty$. El comportamiento oscilante *solo* puede darse con integrandos que cambian de signo, como $\cos x$.
:::

:::esempio
$$
\int_1^{+\infty} \frac{2 + \sin x}{x^3}\,dx
$$
Para todo $x$ se cumple $1 \leq 2 + \sin x \leq 3$, por lo que $0 \leq \dfrac{2 + \sin x}{x^{3}} \leq \dfrac{3}{x^{3}}$. La integral de $\dfrac{3}{x^{3}}$ en $[1, +\infty)$ converge, porque es la integral de referencia con $\alpha = 3$ multiplicada por la constante $3$, de modo que la integral dada **converge** por el **criterio de comparación**.
:::

## Comparación asintótica

::::teorema{#confronto-asintotico titolo="Criterio de comparación asintótica"}
Sean $f$ y $g$ funciones positivas cerca del punto crítico $c$ (un extremo infinito o un punto finito) e integrables en los intervalos cerrados y acotados que no contienen a $c$. Si $f(x) \sim g(x)$ cuando $x \to c$, entonces las integrales de $f$ y de $g$ cerca de $c$ tienen el **mismo carácter**. En la práctica, $g$ es una función de referencia que se obtiene mediante las equivalencias asintóticas de los límites notables o mediante los desarrollos de Taylor.

:::dimostrazione
Puesto que $\dfrac{f(x)}{g(x)} \to 1$, la definición de límite con $\varepsilon = \dfrac{1}{2}$ proporciona un entorno de $c$ en el que $\dfrac{1}{2} < \dfrac{f(x)}{g(x)} < \dfrac{3}{2}$, es decir,
$$
\frac{1}{2}\,g(x) < f(x) < \frac{3}{2}\,g(x) .
$$
Si la integral de $g$ converge, también converge la de $\dfrac{3}{2}\,g$, por lo que la de $f$ converge por el **criterio de comparación**. Si la integral de $g$ diverge, también diverge la de $\dfrac{1}{2}\,g$ y, puesto que $f > \dfrac{1}{2}\,g$, de nuevo por comparación diverge la de $f$. Para integrandos positivos los comportamientos posibles son *solo* la convergencia y la divergencia, por la observación sobre la monotonía de la función integral, de modo que en los dos casos las integrales de $f$ y de $g$ tienen el mismo carácter.
:::
::::

:::richiamo{titolo="Criterio de comparación"}
Si $0 \leq f(x) \leq g(x)$ cerca del punto crítico, de la convergencia de la integral de $g$ se deduce la convergencia de la integral de $f$, y de la divergencia de la integral de $f$ se deduce la divergencia de la integral de $g$.
:::

:::osservazione
Si $f$ y $g$ son positivas y $\dfrac{f(x)}{g(x)} \to L$ cuando $x \to c$, la comparación se adapta a los tres casos.

- $L \in (0, +\infty)$. Entonces $f \sim L\,g$ y las integrales tienen el mismo carácter, porque la constante $L$ *no* cambia el carácter.
- $L = 0$. Suficientemente cerca del punto crítico se cumple $f(x) < g(x)$, por lo que, si la integral de $g$ converge, la de $f$ converge.
- $L = +\infty$. Suficientemente cerca del punto crítico se cumple $f(x) > g(x)$, por lo que, si la integral de $g$ diverge, la de $f$ diverge.
:::

:::esempio
$$
\int_0^{1} \frac{dx}{\sin x}
$$
Cuando $x \to 0^{+}$ se cumple $\sin x \sim x$ (límite notable), por lo que $\dfrac{1}{\sin x} \sim \dfrac{1}{x}$. La integral de referencia con $\alpha = 1$ en $(0, 1]$ diverge, por lo que la integral **diverge** por **comparación asintótica**.

::grafico{f="1/sin(x);1/x" xmin=-0.2 xmax=2 ymin=-0.5 ymax=6 titolo="Cerca de $0$ las gráficas de $y = \dfrac{1}{\sin x}$ y de $y = \dfrac{1}{x}$ (línea discontinua) casi coinciden porque $\sin x \sim x$"}

:::

## Orden de infinitésimo y de infinito del integrando

:::definizione{#ordine-di-infinitesimo titolo="Orden de infinitésimo y de infinito"}
Una función positiva $f$ es un **infinitésimo de orden** $p > 0$ cuando $x \to +\infty$ si $f(x) \sim \dfrac{c}{x^{p}}$ con $c > 0$. Es un **infinito de orden** $p > 0$ cuando $x \to x_0$ si $f(x) \sim \dfrac{c}{|x - x_0|^{p}}$. De la comparación asintótica con las integrales de referencia se deduce la clasificación completa.

- Cuando $x \to +\infty$, la integral **converge** si $p > 1$ y **diverge** si $p \leq 1$.
- En el punto crítico finito, la integral **converge** si $p < 1$ y **diverge** si $p \geq 1$.

El orden se determina sustituyendo los factores del integrando por funciones asintóticamente equivalentes más sencillas, obtenidas a partir de los límites notables y de los desarrollos de Taylor. Estas herramientas se estudian en el capítulo sobre límites y en el de cálculo diferencial.
:::

:::esempio{titolo="Cálculo del orden mediante un desarrollo de Taylor"}
$$
\int_0^{1} \frac{x - \sin x}{x^{\frac{7}{2}}}\,dx
$$
Del desarrollo $\sin x = x - \dfrac{x^{3}}{6} + o(x^{3})$ se deduce que $x - \sin x \sim \dfrac{x^{3}}{6}$ cuando $x \to 0^{+}$, por lo que el integrando es asintóticamente equivalente a $\dfrac{x^{3}}{6\,x^{\frac{7}{2}}} = \dfrac{1}{6\sqrt{x}}$. El **orden de infinito** en el punto crítico $0$ es $\dfrac{1}{2} < 1$, por lo que la integral **converge**.
:::

:::esempio{titolo="Cálculo del orden mediante un límite notable"}
$$
\int_1^{+\infty} \ln\!\left(1 + \frac{1}{x^{2}}\right) dx
$$
Cuando $x \to +\infty$ se tiene $\dfrac{1}{x^{2}} \to 0$, y $\ln(1 + t) \sim t$ cuando $t \to 0$, por lo que el integrando es asintóticamente equivalente a $\dfrac{1}{x^{2}}$. El **orden de infinitésimo** es $2 > 1$, por lo que la integral **converge**.
:::

## Convergencia absoluta

:::teorema{#convergenza-assoluta titolo="La convergencia absoluta implica la convergencia"}
La integral de $f$ **converge absolutamente** si converge la integral de $|f|$. Si $\displaystyle\int_a^{+\infty} |f(x)|\,dx$ converge, entonces $\displaystyle\int_a^{+\infty} f(x)\,dx$ converge y se cumple la desigualdad
$$
\left| \int_a^{+\infty} f(x)\,dx \right| \leq \int_a^{+\infty} |f(x)|\,dx .
$$
En la demostración se aplica el criterio de comparación a la función no negativa $f + |f| \leq 2\,|f|$ y se escribe $f = (f + |f|) - |f|$. El mismo enunciado es válido para los puntos críticos finitos. Los criterios de comparación requieren integrandos *no negativos*, por lo que, con integrandos de signo variable, se toma el valor absoluto y se aplica este teorema.
:::

:::esempio
$$
\int_1^{+\infty} \frac{\cos x}{x^{2}}\,dx
$$
Se cumple $\left| \dfrac{\cos x}{x^{2}} \right| \leq \dfrac{1}{x^{2}}$ y la integral de referencia con $\alpha = 2$ converge, por lo que la integral **converge absolutamente** y, por tanto, **converge**.
:::

:::attenzione
La implicación recíproca *no* se cumple. La integral $\displaystyle\int_1^{+\infty} \frac{\sin x}{x}\,dx$ converge, pero $\displaystyle\int_1^{+\infty} \frac{|\sin x|}{x}\,dx$ diverge, por lo que la convergencia **no implica** la convergencia absoluta.

::grafico{f="sin(x)/x;abs(sin(x))/x" area="sin(x)/x;0;1;20" xmin=-0.5 xmax=20.5 ymin=-0.4 ymax=1.1 titolo="Las áreas coloreadas por debajo y por encima del eje, delimitadas por $y = \dfrac{\sin x}{x}$, se compensan y la integral converge. La gráfica de $y = \dfrac{|\sin x|}{x}$ (línea discontinua) refleja los arcos negativos por encima del eje y su área es infinita"}

:::

## Integrales notables

:::teorema{#integrali-notevoli titolo="Tres integrales notables"}
$$
\int_0^{+\infty} e^{-x}\,dx = 1, \qquad
\int_{-\infty}^{+\infty} e^{-x^{2}}\,dx = \sqrt{\pi}, \qquad
\int_0^{+\infty} \frac{\sin x}{x}\,dx = \frac{\pi}{2} .
$$
La primera se calcula mediante la definición, puesto que $\displaystyle\int_0^{t} e^{-x}\,dx = 1 - e^{-t} \to 1$. La segunda es la **integral de la función gaussiana**, en la que se basa el cálculo de probabilidades. Converge por comparación, dado que para $x \geq 1$ se cumple $x^{2} \geq x$ y, por tanto, por el carácter creciente de la exponencial, $e^{-x^{2}} \leq e^{-x}$. Hay dos puntos críticos, el integrando es par y en $[0, 1]$ la integral es ordinaria, por lo que basta con la convergencia en $[1, +\infty)$. El valor $\sqrt{\pi}$ se obtiene mediante integrales dobles y su cálculo se estudia en el curso de Análisis 2. La tercera converge, como se demuestra mediante una integración por partes, pero **no converge absolutamente**. El valor $\dfrac{\pi}{2}$ requiere herramientas más avanzadas y se da por supuesto. En $0$ el integrando $\dfrac{\sin x}{x}$ admite una extensión continua porque tiende a $1$, por lo que $0$ *no* es un punto crítico.

::grafico{f="exp(-x^2);exp(-x)" area="exp(-x^2);0;-3.2;3.2" xmin=-3.3 xmax=3.3 ymin=-0.2 ymax=1.3 titolo="El área coloreada bajo la gaussiana $y = e^{-x^2}$ vale $\sqrt{\pi}$. Para $x \geq 1$ su gráfica queda por debajo de la de $y = e^{-x}$ (línea discontinua)"}

:::
