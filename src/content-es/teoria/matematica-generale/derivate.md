---
titolo: "Derivadas, funciones marginales y elasticidad"
sommario: "Qué es la derivada y cómo se calcula mediante las reglas de derivación, qué miden el coste, el ingreso y el beneficio marginales y la elasticidad de la demanda, y qué establecen los teoremas de Fermat, Rolle y Lagrange y la regla de L’Hôpital."
---

## Cociente incremental y derivada

:::definizione{#derivata titolo="Derivada en un punto"}
Sea $f$ una función definida en un intervalo abierto que contiene a $x_0$. El **cociente incremental** de $f$ entre $x_0$ y $x_0 + h$, con $h \neq 0$, es
$$
\frac{f(x_0 + h) - f(x_0)}{h} ,
$$
es decir, la variación de $f$ dividida por la variación de la variable. En la gráfica es la pendiente de la recta secante que pasa por los puntos de abscisas $x_0$ y $x_0 + h$. La función es **derivable** en $x_0$ si existe y es finito el límite
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} ,
$$
que se llama **derivada** de $f$ en $x_0$ y se denota también por $\dfrac{df}{dx}(x_0)$. Para $f(x) = x^2$ y $x_0 = 3$ el cociente incremental es $\dfrac{(3 + h)^2 - 9}{h} = \dfrac{6h + h^2}{h} = 6 + h$, que tiende a $6$, por lo que $f'(3) = 6$. La función $x \mapsto f'(x)$, definida donde $f$ es derivable, se llama **función derivada**.
:::

:::teorema{#retta-tangente titolo="Recta tangente"}
Si $f$ es derivable en $x_0$, la **recta tangente** a la gráfica en el punto $(x_0, f(x_0))$ es
$$
y = f(x_0) + f'(x_0)\,(x - x_0) .
$$
Cuando $h$ tiende a $0$, el segundo punto de la secante se aproxima al primero y la secante tiende a la recta que pasa por $(x_0, f(x_0))$ con pendiente $f'(x_0)$. La fórmula es la de la recta que pasa por un punto y tiene una pendiente dada. Para $f(x) = x^2$ en $x_0 = 3$ la tangente es $y = 9 + 6\,(x - 3) = 6x - 9$.

::grafico{f="x^2;6*x-9;5*x-6" punti="3,9,pieno;2,4,pieno" xmin=-1 xmax=5 ymin=-2 ymax=18 legenda="y = x^2;y = 6x - 9;y = 5x - 6" titolo="La secante que pasa por los puntos de abscisas $2$ y $3$ tiene pendiente $5$. Al acercarse el segundo punto a $3$, la secante tiende a la tangente $y = 6x - 9$, de pendiente $f'(3) = 6$"}

:::

::::teorema{#derivabile-continua titolo="Derivabilidad y continuidad"}
Si $f$ es derivable en $x_0$, entonces $f$ es continua en $x_0$.

El recíproco es falso. Por ejemplo, $f(x) = |x|$ es continua en $0$, pero el cociente incremental $\dfrac{|h|}{h}$ vale $1$ para $h > 0$ y $-1$ para $h < 0$, por lo que no tiene límite y la función no es derivable en $0$. En la gráfica, el punto $(0, 0)$ es un **punto anguloso**, en el que las pendientes por la derecha y por la izquierda son distintas.

::grafico{f="abs(x)" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="La gráfica de $|x|$ tiene pendiente $-1$ a la izquierda de $0$ y pendiente $1$ a la derecha, por lo que en $(0, 0)$ presenta un punto anguloso y la función no es derivable en $0$"}

:::dimostrazione
La diferencia $f(x_0 + h) - f(x_0)$ se expresa como el producto del cociente incremental por $h$ y se obtiene
$$
f(x_0 + h) - f(x_0) = \frac{f(x_0 + h) - f(x_0)}{h} \cdot h \to f'(x_0) \cdot 0 = 0 ,
$$
porque el primer factor tiende al número finito $f'(x_0)$ y el segundo a $0$. Por tanto, $f(x_0 + h) \to f(x_0)$, es decir, $f$ es continua en $x_0$.
:::
::::

## Derivadas de las funciones elementales

:::teorema{#derivate-elementari titolo="Derivadas de las funciones elementales"}
Las fórmulas de la tabla son válidas en los puntos del dominio de cada función en los que esta es derivable.

| $f(x)$ | $f'(x)$ |
| --- | --- |
| $k$ (constante) | $0$ |
| $x^{a}$, con $a$ real | $a\,x^{a-1}$ |
| $e^{x}$ | $e^{x}$ |
| $a^{x}$, con $a > 0$ | $a^{x} \ln a$ |
| $\ln x$ | $\dfrac{1}{x}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |

Las fórmulas se deducen de la definición mediante los límites notables. Para la función exponencial se tiene
$$
\frac{e^{x + h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} \to e^{x} ,
$$
y para el logaritmo, con $x > 0$,
$$
\frac{\ln(x + h) - \ln x}{h} = \frac{1}{x} \cdot \frac{\ln\left( 1 + \dfrac{h}{x} \right)}{\dfrac{h}{x}} \to \frac{1}{x} .
$$
La fórmula de las potencias incluye las raíces y los recíprocos. Así, $\left( \sqrt{x} \right)' = \left( x^{\frac{1}{2}} \right)' = \dfrac{1}{2\sqrt{x}}$ y $\left( \dfrac{1}{x} \right)' = \left( x^{-1} \right)' = -\dfrac{1}{x^2}$. La función $\sqrt{x}$ no es derivable en $0$, donde $\dfrac{1}{2\sqrt{x}}$ no está definida.
:::

## Reglas de derivación

::::teorema{#regole-di-derivazione titolo="Reglas de derivación"}
Sean $f$ y $g$ dos funciones derivables en $x$ y sea $k$ un número real. Se cumplen las siguientes reglas de derivación.

- $(k f)' = k f'$ y $(f + g)' = f' + g'$.
- Por la **regla del producto**, $(f g)' = f' g + f g'$.
- Por la **regla del cociente**, $\left( \dfrac{f}{g} \right)' = \dfrac{f' g - f g'}{g^2}$, donde $g(x) \neq 0$.
- Por la **regla de la cadena**, si $f$ es derivable en $g(x)$, entonces $\big( f(g(x)) \big)' = f'(g(x)) \cdot g'(x)$.

Para aplicar la regla de la cadena se deriva la función exterior, se evalúa su derivada en la función interior y se multiplica el resultado por la derivada de la función interior. Por ejemplo,
$$
\left( x^2 e^{x} \right)' = 2x\,e^{x} + x^2 e^{x},
\qquad
\left( \frac{x}{x + 1} \right)' = \frac{(x + 1) - x}{(x + 1)^2} = \frac{1}{(x + 1)^2},
\qquad
\left( e^{-x^2} \right)' = -2x\,e^{-x^2} .
$$

:::dimostrazione
Las dos primeras reglas se deducen de las propiedades de los límites. Para el producto, la idea es sumar y restar $f(x + h)\,g(x)$ en el numerador del cociente incremental. Así se obtiene
$$
\begin{aligned}
\frac{f(x + h)\,g(x + h) - f(x)\,g(x)}{h}
&= f(x + h)\,\frac{g(x + h) - g(x)}{h} + g(x)\,\frac{f(x + h) - f(x)}{h} \\[6pt]
&\to f(x)\,g'(x) + g(x)\,f'(x) ,
\end{aligned}
$$
donde $f(x + h) \to f(x)$ porque $f$, al ser derivable, es continua. La regla del cociente se deduce aplicando la del producto a $f \cdot \dfrac{1}{g}$, con $\left( \dfrac{1}{g} \right)' = -\dfrac{g'}{g^2}$ por la regla de la cadena. Para la demostración de la regla de la cadena, véase el tema de cálculo diferencial de Cálculo I.
:::
::::

:::definizione{#derivate-successive titolo="Derivadas sucesivas"}
Si la función derivada $f'$ es a su vez derivable, su derivada se llama **segunda derivada** y se denota por $f''$. Del mismo modo se definen la tercera derivada $f'''$ y las sucesivas. La segunda derivada mide cómo cambia la pendiente. Para $f(x) = x^3$ se tiene $f'(x) = 3x^2$ y $f''(x) = 6x$. El signo de la segunda derivada determina la concavidad de la gráfica, como se verá en el tema de estudio de funciones y optimización.
:::

## Funciones marginales

:::definizione{#funzioni-marginali titolo="Coste, ingreso y beneficio marginales"}
Sean $C(q)$, $R(q)$ y $\pi(q) = R(q) - C(q)$ las funciones derivables que expresan el coste, el ingreso y el beneficio para la cantidad $q$. Sus derivadas se llaman **coste marginal** $C'(q)$, **ingreso marginal** $R'(q)$ y **beneficio marginal** $\pi'(q) = R'(q) - C'(q)$. El coste marginal es la tasa a la que crece el coste al aumentar la producción. Para un aumento pequeño $\Delta q$ se cumple la aproximación
$$
C(q + \Delta q) - C(q) \approx C'(q)\,\Delta q ;
$$
con $\Delta q = 1$ el coste marginal es aproximadamente el coste de producir una unidad más. Para $C(q) = 1000 + 20q + 0{,}01\,q^2$ se tiene $C'(q) = 20 + 0{,}02\,q$, por lo que $C'(100) = 22$ euros, mientras que el coste efectivo de la centésima primera unidad es de $C(101) - C(100) = 22{,}01$ euros. Con la demanda inversa $p = 100 - 0{,}5\,q$ el ingreso es $R(q) = 100q - 0{,}5\,q^2$ y el ingreso marginal es $R'(q) = 100 - q$, por lo que, para $q = 60$, una unidad más aporta unos $40$ euros, menos que el precio de $70$ euros, porque para venderla hay que bajar el precio de todas las unidades.

::grafico{f="1000+20*x+0.01*x^2+0*sqrt(x);22*x+900+0*sqrt(x)" punti="100,3100,pieno" segmenti="100,0,100,3100" xmin=-40 xmax=360 ymin=-1000 ymax=9000 nomi="q,C" legenda="C(q) = 1000 + 20q + 0{,}01\,q^2;y = 22q + 900" titolo="El coste marginal $C'(100) = 22$ es la pendiente de la tangente a la gráfica del coste en el punto $(100, 3100)$"}
:::

:::osservazione{#marginale-e-medio titolo="Coste marginal y coste medio"}
El coste medio $\bar{C}(q) = \dfrac{C(q)}{q}$ y el coste marginal son magnitudes distintas. El primero es el coste por unidad de toda la producción y el segundo permite estimar el coste de producir una unidad adicional. Por la regla del cociente se obtiene
$$
\bar{C}'(q) = \frac{C'(q)\,q - C(q)}{q^2} = \frac{1}{q} \left( C'(q) - \bar{C}(q) \right) ,
$$
por lo que el coste medio crece donde el coste marginal supera al coste medio y decrece donde el coste marginal es menor. Una unidad que cuesta más que la media eleva la media y una que cuesta menos la reduce. En el punto de coste medio mínimo, si existe, ambos costes coinciden. El razonamiento se completa en el tema de estudio de funciones y optimización.
:::

## Elasticidad

:::definizione{#elasticita titolo="Elasticidad"}
Sea $f$ derivable, con $f(x) \neq 0$. La **elasticidad** de $f$ en el punto $x$ es
$$
\varepsilon_f(x) = \frac{x}{f(x)}\,f'(x) .
$$
Para una variación pequeña $\Delta x$ de la variable, $\dfrac{\Delta f}{f} \approx \varepsilon_f(x)\,\dfrac{\Delta x}{x}$ porque $\Delta f \approx f'(x)\,\Delta x$. Por tanto, la elasticidad es aproximadamente la variación porcentual de $f$ provocada por una variación del $1\%$ de la variable y es un número adimensional, independiente de las unidades de medida. Para una función de demanda $q(p)$, la **elasticidad de la demanda** respecto del precio, $\varepsilon(p) = \dfrac{p}{q(p)}\,q'(p)$, suele ser negativa y se dice que la demanda es

- **inelástica** (rígida) si $|\varepsilon| < 1$, es decir, si la cantidad varía porcentualmente menos que el precio,
- **elástica** si $|\varepsilon| > 1$, es decir, si la cantidad varía porcentualmente más que el precio,
- **de elasticidad unitaria** si $|\varepsilon| = 1$.

Para la demanda $q(p) = 200 - 4p$ se tiene $\varepsilon(p) = \dfrac{-4p}{200 - 4p}$. Al precio de $20$, la elasticidad vale $-\dfrac{2}{3}$ y la demanda es inelástica. Al precio de $30$, vale $-\dfrac{3}{2}$ y la demanda es elástica. Al precio de $25$, la elasticidad es unitaria.
:::

::::teorema{#elasticita-e-ricavo titolo="Elasticidad e ingreso"}
Sea $q(p)$ una función de demanda derivable, con $q(p) > 0$, y sea $R(p) = p\,q(p)$ el ingreso en función del precio. Entonces
$$
R'(p) = q(p)\,\big( 1 + \varepsilon(p) \big) .
$$
Por tanto, como $q > 0$, una subida de precio incrementa el ingreso si la demanda es inelástica ($-1 < \varepsilon < 0$) y lo reduce si es elástica ($\varepsilon < -1$). El ingreso es estacionario donde la elasticidad es unitaria. Para la demanda $q(p) = 200 - 4p$, el ingreso $R(p) = 200p - 4p^2$ es máximo en $p = 25$, precisamente donde $\varepsilon = -1$.

:::dimostrazione
Por la regla del producto se tiene $R'(p) = q(p) + p\,q'(p)$. Al sacar $q(p)$ como factor común se obtiene
$$
R'(p) = q(p) \left( 1 + \frac{p}{q(p)}\,q'(p) \right) = q(p)\,\big( 1 + \varepsilon(p) \big) ,
$$
porque el cociente $\dfrac{p}{q(p)}\,q'(p)$ es la elasticidad de la demanda.
:::
::::

## Teoremas de Fermat, Rolle y Lagrange

::::teorema{#teorema-di-fermat titolo="Teorema de Fermat"}
Sea $f$ una función definida en un intervalo $I$ y sea $x_0$ un punto interior de $I$ en el que $f$ tiene un máximo o un mínimo relativo, es decir, $f(x_0) \geq f(x)$ o bien $f(x_0) \leq f(x)$ para todo $x$ próximo a $x_0$. Si $f$ es derivable en $x_0$, entonces
$$
f'(x_0) = 0 .
$$
Los puntos en los que la derivada se anula se llaman **puntos estacionarios**. Según el teorema, los máximos y mínimos relativos interiores de una función derivable deben buscarse entre ellos. La condición es *necesaria* pero *no suficiente*. Por ejemplo, $f(x) = x^3$ cumple $f'(0) = 0$, pero en $0$ no tiene máximo ni mínimo.

::grafico{f="x^3" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-4 ymax=4 titolo="La función $x^3$ tiene tangente horizontal en $0$ porque $f'(0) = 0$, pero es creciente, por lo que $0$ no es un punto de máximo ni de mínimo"}

:::dimostrazione
Supongamos que $x_0$ es un punto de máximo relativo. El caso del mínimo es análogo. Para $h$ suficientemente pequeño se tiene $f(x_0 + h) - f(x_0) \leq 0$. Para $h > 0$ el cociente incremental es, por tanto, $\leq 0$ y su límite por la derecha, que es $f'(x_0)$, es $\leq 0$. Para $h < 0$ el cociente incremental es $\geq 0$ porque tanto el numerador como el denominador son no positivos, y su límite por la izquierda, que también es $f'(x_0)$, es $\geq 0$. Las dos desigualdades juntas dan $f'(x_0) = 0$.
:::
::::

::::teorema{#teorema-di-lagrange titolo="Teoremas de Rolle y de Lagrange"}
Sea $f$ continua en $[a, b]$ y derivable en $(a, b)$.

- Por el **teorema del valor medio de Lagrange**, existe $c \in (a, b)$ tal que $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
- Por el **teorema de Rolle**, si además $f(a) = f(b)$, existe $c \in (a, b)$ tal que $f'(c) = 0$.

El teorema de Lagrange afirma que en al menos un punto la pendiente de la tangente es igual a la pendiente media en el intervalo, es decir, a la de la secante que pasa por los extremos. El teorema de Rolle corresponde al caso en el que la secante es horizontal. Del teorema de Lagrange se deduce la relación entre el signo de la derivada y la monotonía, que se enuncia a continuación. Para $f(x) = x^3$ en $[0, 2]$ la pendiente media es $\dfrac{8 - 0}{2} = 4$ y de $3c^2 = 4$ se obtiene $c = \dfrac{2}{\sqrt{3}} \approx 1{,}15$.

::grafico{f="x^3;4*x-3.0792" segmenti="0,0,2,8" punti="0,0,pieno;2,8,pieno;1.1547,1.5396,pieno" xmin=-1 xmax=3 ymin=-2 ymax=10 legenda="y = x^3;y = 4x - \dfrac{16}{3\sqrt{3}}" titolo="Para $x^3$ en $[0, 2]$, la secante trazada en línea discontinua que pasa por $(0, 0)$ y $(2, 8)$ tiene pendiente $4$. La tangente en $c = \dfrac{2}{\sqrt{3}}$ tiene la misma pendiente y es paralela a la secante"}

::grafico{f="x*(x-3)^2" segmenti="-0.5,4,2.5,4" punti="0,0,pieno;3,0,pieno;1,4,pieno" xmin=-1 xmax=4 ymin=-1 ymax=6 titolo="La función $x\,(x - 3)^2$ vale $0$ en $0$ y en $3$. Por el teorema de Rolle, tiene un punto interior con tangente horizontal, $c = 1$, donde vale $4$"}

:::dimostrazione
Primero se demuestra el teorema de Rolle. Como $f$ es continua en $[a, b]$, por el **teorema de Weierstrass** $f$ alcanza en $[a, b]$ un valor máximo $M$ y un valor mínimo $m$.

- Si $M = m$, la función es constante en $[a, b]$, por lo que $f'(c) = 0$ para todo $c \in (a, b)$.
- Si $M > m$, al menos uno de los dos valores es distinto de $f(a) = f(b)$, por lo que se alcanza en un punto $c$ interior al intervalo. El punto $c$ es un extremo relativo interior y $f$ es derivable en $c$, de modo que, por el **teorema de Fermat**, $f'(c) = 0$.

Para demostrar el teorema de Lagrange se define la función
$$
g(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}\,(x - a) ,
$$
es decir, la diferencia entre $f$ y la recta secante que pasa por los puntos $(a, f(a))$ y $(b, f(b))$. La función $g$ es continua en $[a, b]$ y derivable en $(a, b)$ porque es la suma de $f$ y un polinomio de primer grado. Además, $g(a) = 0$ y $g(b) = f(b) - f(a) - \bigl( f(b) - f(a) \bigr) = 0$. Por tanto, se cumplen las hipótesis del **teorema de Rolle** y existe $c \in (a, b)$ con $g'(c) = 0$. Como
$$
g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a} ,
$$
de $g'(c) = 0$ se deduce $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::
::::

:::richiamo{titolo="Teorema de Weierstrass"}
Si $f$ es continua en el intervalo cerrado y acotado $[a, b]$, entonces $f$ tiene máximo y mínimo en $[a, b]$.
:::

:::richiamo{titolo="Teorema de Fermat"}
Si $x_0$ es un punto interior de máximo o mínimo relativo de $f$ y $f$ es derivable en $x_0$, entonces $f'(x_0) = 0$.
:::

::::teorema{#monotonia-e-derivata titolo="Signo de la derivada y monotonía"}
Sea $f$ derivable en un intervalo $I$.

- Si $f'(x) > 0$ para todo $x \in I$, entonces $f$ es creciente en $I$.
- Si $f'(x) < 0$ para todo $x \in I$, entonces $f$ es decreciente en $I$.
- Si $f'(x) = 0$ para todo $x \in I$, entonces $f$ es constante en $I$.

Este es el criterio que se emplea en el estudio de funciones para hallar los intervalos de crecimiento y decrecimiento. No se puede omitir la hipótesis de que $I$ sea un intervalo. Por ejemplo, $\dfrac{1}{x}$ tiene derivada negativa en su dominio, pero no es decreciente en todo el dominio porque $\dfrac{1}{-1} < \dfrac{1}{1}$.

::grafico{f="x^3-3*x;3*x^2-3" punti="-1,2,pieno;1,-2,pieno" segmenti="-1,0,-1,2;1,0,1,-2" xmin=-3 xmax=3 ymin=-4 ymax=6 legenda="y = x^3 - 3x;y = 3x^2 - 3" titolo="La derivada $3x^2 - 3$ es positiva para $x < -1$ y para $x > 1$, donde $x^3 - 3x$ crece, y es negativa en $(-1, 1)$, donde $x^3 - 3x$ decrece"}

:::dimostrazione
Sean $x_1 < x_2$ dos puntos de $I$. Como $I$ es un intervalo, $[x_1, x_2] \subseteq I$, de modo que $f$ es continua en $[x_1, x_2]$ y derivable en $(x_1, x_2)$. Por el **teorema de Lagrange**, existe $c \in (x_1, x_2)$ tal que
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
El factor $x_2 - x_1$ es positivo, por lo que $f(x_2) - f(x_1)$ tiene el signo de $f'(c)$.

- Si $f' > 0$ en $I$, entonces $f(x_2) > f(x_1)$, por lo que $f$ es creciente en $I$.
- Si $f' < 0$ en $I$, entonces $f(x_2) < f(x_1)$, por lo que $f$ es decreciente en $I$.
- Si $f' = 0$ en $I$, entonces $f(x_2) = f(x_1)$. Como $x_1$ y $x_2$ son dos puntos cualesquiera de $I$, $f$ es constante en $I$.
:::
::::

:::richiamo{titolo="Teorema del valor medio de Lagrange"}
Si $f$ es continua en $[a, b]$ y derivable en $(a, b)$, existe $c \in (a, b)$ con $f(b) - f(a) = f'(c)\,(b - a)$.
:::

## Regla de L’Hôpital

:::teorema{#de-l-hopital titolo="Regla de L’Hôpital"}
Sean $f$ y $g$ derivables en un entorno de $x_0$, salvo quizá en $x_0$, con $g'(x) \neq 0$, y sea $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$ un límite de la forma $\dfrac{0}{0}$ o $\dfrac{\infty}{\infty}$. Si existe el límite del cociente de las derivadas, entonces
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)} .
$$
La regla también es válida para $x_0 = \pm\infty$ y para los límites por la derecha y por la izquierda. Se derivan el numerador y el denominador *por separado* sin derivar el cociente. Se puede aplicar varias veces, comprobando en cada paso que la forma siga siendo indeterminada, como en los ejemplos siguientes.
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2} = \lim_{x \to 0} \frac{e^{x} - 1}{2x} = \lim_{x \to 0} \frac{e^{x}}{2} = \frac{1}{2},
\qquad
\lim_{x \to +\infty} \frac{\ln x}{x} = \lim_{x \to +\infty} \frac{\dfrac{1}{x}}{1} = 0 .
$$
El segundo ejemplo confirma la comparación de infinitos estudiada en el tema de límites. La demostración se basa en una variante del teorema de Lagrange y puede consultarse en el tema de cálculo diferencial de Cálculo I.
:::

## Aproximación lineal

:::teorema{#approssimazione-lineare titolo="Aproximación lineal"}
Sea $f$ derivable en $x_0$. Para $h$ pequeño se tiene
$$
f(x_0 + h) \approx f(x_0) + f'(x_0)\,h ,
$$
y el error cometido, dividido por $h$, tiende a $0$ cuando $h \to 0$. Así, cerca de $x_0$ se sustituye la función por su recta tangente. El término $f'(x_0)\,h$ se llama **diferencial** de $f$ en $x_0$. Por ejemplo, $\sqrt{4{,}1} \approx \sqrt{4} + \dfrac{1}{2\sqrt{4}} \cdot 0{,}1 = 2{,}025$, frente al valor $2{,}0248\ldots$. Para un coste $C(q)$, la misma fórmula da $C(q + \Delta q) \approx C(q) + C'(q)\,\Delta q$, que es la estimación mediante el coste marginal.

::grafico{f="sqrt(x);x/4+1" punti="4,2,pieno" xmin=-1 xmax=9 ymin=-1 ymax=4 legenda="y = \sqrt{x};y = \dfrac{x}{4} + 1" titolo="Cerca de $x_0 = 4$ la gráfica de $\sqrt{x}$ y la tangente $y = \dfrac{x}{4} + 1$ casi coinciden, por lo que $\sqrt{4{,}1} \approx \dfrac{4{,}1}{4} + 1 = 2{,}025$"}
:::
