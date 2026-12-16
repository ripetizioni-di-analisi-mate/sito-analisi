---
titolo: "Límites y continuidad"
sommario: "Qué significa que una función se aproxime a un valor, cómo se calculan los límites y se resuelven las indeterminaciones, cómo se hallan las asíntotas, qué es una función continua y qué garantizan los teoremas de Bolzano y de Weierstrass."
---

## Límite finito en un punto

:::definizione{#limite-finito titolo="Límite finito en un punto"}
Sea $f$ una función definida en un intervalo abierto que contiene a $x_0$, salvo quizá en el propio punto $x_0$. Se escribe
$$
\lim_{x \to x_0} f(x) = L
$$
si para todo $\varepsilon > 0$ existe $\delta > 0$ tal que, para todo $x$ del dominio,
$$
0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon .
$$
En otras palabras, $f(x)$ está tan cerca de $L$ como se quiera, dentro de la tolerancia $\varepsilon$, siempre que $x$ esté suficientemente cerca de $x_0$, a una distancia menor que $\delta$. La condición $0 < |x - x_0|$ excluye el punto $x_0$, por lo que el valor $f(x_0)$, si existe, no influye en el límite. Para comprobar que $\displaystyle\lim_{x \to 1} (2x + 3) = 5$, una vez fijado $\varepsilon$, se tiene $|(2x + 3) - 5| = 2\,|x - 1|$, que es menor que $\varepsilon$ cuando $|x - 1| < \dfrac{\varepsilon}{2}$. Por tanto, basta con tomar $\delta = \dfrac{\varepsilon}{2}$.

::grafico{f="2*x+3" area="6;4;0.5;1.5" segmenti="-1,4,3,4;-1,6,3,6;0.5,0,0.5,4;1.5,0,1.5,6" punti="1,5,pieno" xmin=-1 xmax=3 ymin=-1 ymax=9 legenda="y = 2x + 3" titolo="Con $\varepsilon = 1$ y $\delta = \dfrac{1}{2}$, si $0 < |x - 1| < \dfrac{1}{2}$, el valor $2x + 3$ está en la franja $4 < y < 6$"}

:::

:::definizione{#limite-destro-sinistro titolo="Límite por la derecha y límite por la izquierda"}
Si en la definición de límite solo se consideran los valores $x > x_0$, se obtiene el **límite por la derecha**, $\displaystyle\lim_{x \to x_0^+} f(x)$. Si solo se consideran los valores $x < x_0$, se obtiene el **límite por la izquierda**, $\displaystyle\lim_{x \to x_0^-} f(x)$. El límite existe *si y solo si* existen el límite por la derecha y el límite por la izquierda y ambos son iguales. Los límites laterales son útiles para las funciones definidas a trozos, en los puntos donde se pasa de una fórmula a otra. Para la función que vale $5$ si $0 < x \leq 2$ y $8$ si $x > 2$, el límite por la izquierda en $2$ es $5$ y el límite por la derecha es $8$, por lo que el límite en $2$ no existe.

::grafico{linee="0,5 2,5;2,8 5,8" punti="0,5,vuoto;2,5,pieno;2,8,vuoto" segmenti="2,0,2,5" xmin=-1 xmax=5 ymin=-1 ymax=9 titolo="La función vale $5$ si $0 < x \leq 2$ y $8$ si $x > 2$, por lo que en $x = 2$ el límite por la izquierda es $5$ y el límite por la derecha es $8$"}

:::

## Límites infinitos y límites en el infinito

:::definizione{#limiti-infiniti titolo="Límites infinitos y en el infinito"}
Las demás situaciones se describen del mismo modo, sustituyendo los entornos de un número por semirrectas.

- $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ si para todo $M$ existe $\delta > 0$ tal que $f(x) > M$ cuando $0 < |x - x_0| < \delta$, es decir, si cerca de $x_0$ los valores de $f$ superan cualquier cota fijada de antemano. Del mismo modo se define el límite $-\infty$.
- $\displaystyle\lim_{x \to +\infty} f(x) = L$ si para todo $\varepsilon > 0$ existe $N$ tal que $|f(x) - L| < \varepsilon$ cuando $x > N$, es decir, si para valores grandes de la variable los valores de $f$ se mantienen cerca de $L$. Del mismo modo se define el límite cuando $x \to -\infty$.
- $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ si para todo $M$ existe $N$ tal que $f(x) > M$ cuando $x > N$.

Por ejemplo, $\dfrac{1}{x} \to 0$ cuando $x \to +\infty$ y $\dfrac{1}{x^2} \to +\infty$ cuando $x \to 0$, mientras que $\dfrac{1}{x}$ tiende a $+\infty$ cuando $x \to 0^+$ y a $-\infty$ cuando $x \to 0^-$. En los modelos económicos, el límite cuando $x \to +\infty$ describe lo que ocurre para cantidades grandes. Por ejemplo, el coste medio $\dfrac{200}{q} + 12$ tiende a $12$ cuando $q \to +\infty$.

::grafico{f="1/x" xmin=-5 xmax=5 ymin=-5 ymax=5 legenda="y = \dfrac{1}{x}" titolo="$\dfrac{1}{x}$ tiende a $0$ cuando $x \to \pm\infty$, por lo que el eje $x$ es una asíntota horizontal. Tiende a $+\infty$ cuando $x \to 0^+$ y a $-\infty$ cuando $x \to 0^-$"}

:::

## Reglas de cálculo e indeterminaciones

:::teorema{#algebra-dei-limiti titolo="Reglas de cálculo de límites"}
Si $f(x) \to A$ y $g(x) \to B$, con $A$ y $B$ números reales, entonces
$$
f(x) \pm g(x) \to A \pm B,
\qquad
f(x)\,g(x) \to A\,B,
\qquad
\frac{f(x)}{g(x)} \to \frac{A}{B} \quad (B \neq 0) .
$$
Las reglas se extienden a los límites infinitos con los convenios $+\infty + \infty = +\infty$, $a + \infty = +\infty$ para $a$ real, $a \cdot (+\infty) = +\infty$ para $a > 0$, $\dfrac{a}{\pm\infty} = 0$ y $\dfrac{a}{0^{+}} = +\infty$ para $a > 0$. Quedan excluidas las **formas indeterminadas**
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0},
$$
para las que el resultado depende de las funciones y se debe hallar transformando la expresión. En los puntos interiores de su dominio, las funciones elementales (polinomios, raíces, exponenciales, logaritmos y funciones trigonométricas) tienen como límite su valor en el punto. Por tanto, en esos puntos el límite se calcula por **sustitución**, como en $\displaystyle\lim_{x \to 2} (x^2 + 1) = 5$.
:::

:::osservazione{#tecniche-forme-indeterminate titolo="Técnicas para resolver indeterminaciones"}
Las indeterminaciones más frecuentes se resuelven con tres técnicas.

- **Factorización** para $\dfrac{0}{0}$ en cocientes de polinomios. El numerador y el denominador se anulan en $x_0$, por lo que ambos contienen el factor $x - x_0$, que se simplifica. Por ejemplo, $\dfrac{x^2 - 9}{x - 3} = \dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$ para $x \neq 3$ y el límite cuando $x \to 3$ es $6$.
- **Extracción de un factor común** igual a la potencia de mayor exponente para $\dfrac{\infty}{\infty}$ cuando $x \to \pm\infty$, como en $\dfrac{2x^2 + 1}{x^2 - 3x} = \dfrac{2 + \dfrac{1}{x^2}}{1 - \dfrac{3}{x}} \to 2$. Al igual que en las sucesiones, el límite en el infinito de un cociente de polinomios depende de la comparación de sus grados.
- **Racionalización** para $+\infty - \infty$ con raíces. Se multiplica y se divide por la suma, de modo que el numerador se convierte en una diferencia de cuadrados. Por ejemplo,
$$
\sqrt{x^2 + x} - x = \frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \dfrac{1}{x}} + 1} \to \frac{1}{2} \quad (x \to +\infty) .
$$
:::

## Límites notables y comparación de infinitos

:::teorema{#limiti-notevoli titolo="Límites notables"}
Se cumplen los siguientes límites
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{1}{x} \right)^{x} = e,
\qquad
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1,
\qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1,
\qquad
\lim_{x \to 0} \frac{\sin x}{x} = 1 .
$$
El primero extiende a las funciones el límite que define $e$ en el tema de sucesiones y series y aquí se admite sin demostración. El segundo se deduce del primero tomando $x = \dfrac{1}{t}$ y el tercero se deduce del segundo tomando $y = e^{x} - 1$. Para el cuarto, véase el tema de límites de Cálculo I. Para aplicar estos límites, se transforma la expresión mediante un cambio de variable hasta reducirla a uno de ellos. Por ejemplo, para $r > 0$ y con $t = \dfrac{x}{r}$,
$$
\lim_{x \to +\infty} \left( 1 + \frac{r}{x} \right)^{x} = \lim_{t \to +\infty} \left[ \left( 1 + \frac{1}{t} \right)^{t} \right]^{r} = e^{r} ,
$$
que es el factor de capitalización continua al tipo de interés $r$. Los límites notables servirán para calcular las derivadas de $\ln x$, $e^{x}$ y $\sin x$.
:::

:::teorema{#gerarchia-infiniti titolo="Comparación de infinitos"}
Cuando $x \to +\infty$, con $a > 1$, $\alpha > 0$ y $\beta > 0$,
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0,
\qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
En otras palabras, toda función exponencial de base mayor que $1$ crece más deprisa que cualquier potencia y toda potencia crece más deprisa que cualquier potencia del logaritmo. En un cociente o en una suma de infinitos se saca como factor común el término que crece más deprisa, como en $\dfrac{x^3 + 2^{x}}{3 \cdot 2^{x}} = \dfrac{\dfrac{x^3}{2^{x}} + 1}{3} \to \dfrac{1}{3}$.

::grafico{f="x^3;exp(x)" punti="1.857,6.406,pieno;4.536,93.35,pieno" segmenti="4.536,0,4.536,93.35" xmin=-1 xmax=6 ymin=-20 ymax=180 legenda="y = x^3;y = e^{x}" titolo="Las gráficas de $x^3$ y de $e^{x}$ se cortan en $x \approx 1{,}86$ y en $x \approx 4{,}54$. Para $x > 4{,}54$ aproximadamente, $e^{x}$ es mayor que $x^3$ y $\dfrac{x^3}{e^{x}} \to 0$"}

:::

## Asíntotas

:::definizione{#asintoti titolo="Asíntotas verticales, horizontales y oblicuas"}
Una **asíntota** es una recta a la que la gráfica se aproxima indefinidamente.

- La recta $x = x_0$ es una **asíntota vertical** si al menos uno de los límites de $f$ cuando $x \to x_0^+$ y cuando $x \to x_0^-$ es infinito. Se busca en los puntos excluidos del dominio y en los extremos abiertos del dominio.
- La recta $y = L$ es una **asíntota horizontal** por la derecha si $\displaystyle\lim_{x \to +\infty} f(x) = L$. Se define del mismo modo en $-\infty$.
- La recta $y = m x + q$ con $m \neq 0$ es una **asíntota oblicua** por la derecha si $\displaystyle\lim_{x \to +\infty} \big( f(x) - m x - q \big) = 0$.

Para hallar la asíntota oblicua, si $f(x) \to \pm\infty$ cuando $x \to +\infty$, se calculan
$$
m = \lim_{x \to +\infty} \frac{f(x)}{x},
\qquad
q = \lim_{x \to +\infty} \big( f(x) - m x \big) ,
$$
y la asíntota existe si ambos límites son finitos y $m \neq 0$. Las fórmulas se deducen de la definición, ya que, si $f(x) - m x - q \to 0$, al dividir por $x$ se obtiene $\dfrac{f(x)}{x} - m \to 0$.
:::

:::esempio{titolo="Asíntotas de una función racional"}
La función $f(x) = \dfrac{x^2 + 1}{x - 1}$ está definida para $x \neq 1$. En el punto excluido, el numerador vale $2$ y el denominador tiende a $0$, con valores positivos por la derecha y negativos por la izquierda. Así, $f(x) \to +\infty$ cuando $x \to 1^+$ y $f(x) \to -\infty$ cuando $x \to 1^-$, por lo que la recta $x = 1$ es una asíntota vertical. Cuando $x \to \pm\infty$, la función diverge porque el numerador es de mayor grado, de modo que no hay asíntotas horizontales. Para la asíntota oblicua se tiene
$$
m = \lim_{x \to \pm\infty} \frac{x^2 + 1}{x\,(x - 1)} = 1,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{x^2 + 1}{x - 1} - x \right) = \lim_{x \to \pm\infty} \frac{x + 1}{x - 1} = 1 ,
$$
por lo que la recta $y = x + 1$ es una asíntota oblicua tanto por la derecha como por la izquierda.

::grafico{f="(x^2+1)/(x-1)" asintoti="x=1" segmenti="-6,-5,8,9" xmin=-6 xmax=8 ymin=-12 ymax=16 titolo="Gráfica de $f(x) = \dfrac{x^2 + 1}{x - 1}$ con la asíntota vertical $x = 1$ y la asíntota oblicua $y = x + 1$ (en trazo discontinuo)"}

:::

## Continuidad

:::definizione{#continuita titolo="Función continua"}
Una función $f$ definida en un intervalo que contiene a $x_0$ es **continua** en $x_0$ si
$$
\lim_{x \to x_0} f(x) = f(x_0) ,
$$
es decir, si el límite existe, es finito y coincide con el valor de la función. La función es continua en un intervalo si es continua en cada uno de sus puntos. En los extremos que pertenecen al intervalo se utiliza el límite por la derecha o por la izquierda, según corresponda. Las funciones elementales son continuas en su dominio y las sumas, los productos, los cocientes (donde el denominador no se anula) y las composiciones de funciones continuas son funciones continuas. La gráfica de una función continua en un intervalo se puede trazar sin levantar el lápiz del papel.
:::

:::definizione{#discontinuita titolo="Puntos de discontinuidad"}
Si $f$ no es continua en $x_0$, se trata de un punto de **discontinuidad**. Se distinguen tres casos.

- La discontinuidad es **evitable** si el límite existe y es finito y la función $f$ en $x_0$ tiene un valor distinto del límite o no está definida. Si se redefine $f(x_0)$ asignándole el valor del límite, la función pasa a ser continua. Por ejemplo, $\dfrac{x^2 - 1}{x - 1}$ no está definida en $1$, pero su límite es $2$.
- La discontinuidad es **de salto** si los límites por la derecha y por la izquierda existen, son finitos y son distintos. Su diferencia es la amplitud del salto.
- La discontinuidad es **de segunda especie** si al menos uno de los límites por la derecha y por la izquierda es infinito o no existe, como ocurre con $\dfrac{1}{x}$ en $0$.

La función que vale $5$ si $0 < x \leq 2$ y $8$ si $x > 2$ presenta en $x = 2$ una discontinuidad de salto de amplitud $8 - 5 = 3$.

::grafico{f="x+1" punti="1,2,vuoto" segmenti="1,0,1,2" xmin=-2 xmax=4 ymin=-1 ymax=5 legenda="y = \dfrac{x^2 - 1}{x - 1}" titolo="La gráfica de $\dfrac{x^2 - 1}{x - 1}$ es la recta $y = x + 1$ sin el punto $(1, 2)$, por lo que la discontinuidad en $x = 1$ es evitable"}

:::

## Teoremas sobre funciones continuas

::::teorema{#teorema-degli-zeri titolo="Teorema de Bolzano"}
Sea $f$ continua en el intervalo cerrado $[a, b]$, con $f(a)$ y $f(b)$ de signos opuestos. Entonces existe al menos un punto $c \in (a, b)$ tal que $f(c) = 0$.

La gráfica es una curva sin interrupciones que une un punto situado a un lado del eje $x$ con otro situado al otro lado, por lo que corta al eje. El teorema garantiza que una ecuación tiene solución incluso cuando no se sabe resolverla y sirve de fundamento al **método de bisección** para aproximar esa solución. Se calcula $f$ en el punto medio del intervalo, se conserva la mitad en cuyos extremos $f$ toma valores de signos opuestos y se repite el procedimiento. Para $f(x) = x^3 + x - 1$ se tiene $f(0) = -1$ y $f(1) = 1$, por lo que hay un cero en $(0, 1)$. Como $f\left( \dfrac{1}{2} \right) = -\dfrac{3}{8}$ y $f\left( \dfrac{3}{4} \right) = \dfrac{11}{64}$, el cero está en $\left( \dfrac{1}{2}, \dfrac{3}{4} \right)$ y vale aproximadamente $0{,}682$.

::grafico{f="x^3+x-1" punti="0,-1,pieno;1,1,pieno;0.5,-0.375,pieno;0.75,0.1719,pieno;0.6823,0,vuoto" segmenti="0.5,0,0.5,-0.375;0.75,0,0.75,0.1719" xmin=-0.5 xmax=1.5 ymin=-1.5 ymax=2 titolo="$f(x) = x^3 + x - 1$ cambia de signo entre $0$ y $1$ y después entre $\dfrac{1}{2}$ y $\dfrac{3}{4}$. El cero vale aproximadamente $0{,}682$"}

:::dimostrazione
Supongamos que $f(a) < 0 < f(b)$. El caso contrario es análogo. Sea
$$
E = \{ x \in [a, b] : f(x) < 0 \} .
$$
El conjunto $E$ contiene a $a$ y está acotado superiormente por $b$, por lo que, por la **completitud de los números reales**, existe $c = \sup E$ y se cumple $c \in [a, b]$.

- Supongamos que $f(c) < 0$. Por la **conservación del signo**, $f$ es negativa en un entorno de $c$. Como $f(b) > 0$, se tiene $c < b$, por lo que el entorno contiene puntos de $E$ mayores que $c$. Esto es imposible porque $c$ es una cota superior de $E$.
- Supongamos que $f(c) > 0$. Por la **conservación del signo**, $f$ es positiva en un intervalo $(c - \delta, c + \delta)$. Como $f(a) < 0$, se tiene $c > a$. Ningún punto de $(c - \delta, c]$ pertenece a $E$ y ningún punto mayor que $c$ pertenece a $E$ porque $c = \sup E$. Por tanto, $c - \delta$ es una cota superior de $E$ menor que $c$, lo que contradice que $c$ sea la menor de las cotas superiores.

Por tanto, $f(c) = 0$. Por último, $c \neq a$ y $c \neq b$ porque $f(a) \neq 0$ y $f(b) \neq 0$, de modo que $c \in (a, b)$.
:::
::::

:::richiamo{titolo="Completitud de los números reales"}
Todo conjunto no vacío de números reales acotado superiormente tiene supremo, es decir, una cota superior menor o igual que cualquier otra cota superior.
:::

:::richiamo{titolo="Conservación del signo"}
Si $f$ es continua en $x_0$ y $f(x_0) \neq 0$, entonces $f$ tiene el mismo signo que $f(x_0)$ en todos los puntos de un entorno de $x_0$.
:::

::::teorema{#valori-intermedi titolo="Teorema de los valores intermedios"}
Sea $f$ continua en el intervalo $[a, b]$. Entonces $f$ toma todos los valores comprendidos entre $f(a)$ y $f(b)$.

El teorema sirve para establecer que una ecuación $f(x) = k$ tiene solución y para determinar el recorrido de una función continua. Por ejemplo, $f(x) = x^2$ es continua en $[1, 3]$, con $f(1) = 1$ y $f(3) = 9$, por lo que toma el valor $5$ en un punto de $(1, 3)$, que es $\sqrt{5}$.

:::dimostrazione
Sea $y_0$ un valor comprendido entre $f(a)$ y $f(b)$. Si $y_0 = f(a)$ o $y_0 = f(b)$, ese valor se alcanza en uno de los extremos del intervalo. En caso contrario, $y_0$ está estrictamente comprendido entre $f(a)$ y $f(b)$ y se define
$$
g(x) = f(x) - y_0 .
$$
La función $g$ es continua en $[a, b]$ porque es la diferencia entre $f$ y una constante. Los números $g(a) = f(a) - y_0$ y $g(b) = f(b) - y_0$ tienen signos opuestos, por lo que, según el **teorema de Bolzano**, existe $c \in (a, b)$ con $g(c) = 0$, es decir, $f(c) = y_0$.
:::
::::

:::richiamo{titolo="Teorema de Bolzano"}
Si $f$ es continua en $[a, b]$ y los valores $f(a)$ y $f(b)$ tienen signos opuestos, existe $c \in (a, b)$ con $f(c) = 0$.
:::

:::teorema{#weierstrass titolo="Teorema de Weierstrass"}
Sea $f$ continua en el intervalo cerrado y acotado $[a, b]$. Entonces $f$ alcanza un máximo y un mínimo en $[a, b]$, es decir, existen $x_1, x_2 \in [a, b]$ tales que
$$
f(x_1) \leq f(x) \leq f(x_2) \qquad \text{para todo } x \in [a, b] .
$$
No se puede prescindir de ninguna de las hipótesis. En un intervalo abierto puede no existir el máximo. Por ejemplo, $f(x) = x$ en $(0, 1)$ toma valores tan próximos a $1$ como se quiera, pero nunca toma el valor $1$. Sin continuidad, puede no existir el máximo incluso en un intervalo cerrado, como ocurre con la función que vale $x$ si $0 \leq x < 1$ y $0$ en $x = 1$. El teorema garantiza la existencia del máximo y del mínimo. En el tema de estudio de funciones y optimización se explica cómo hallarlos mediante las derivadas. Este teorema también se demuestra mediante la completitud de los números reales.

::grafico{f="x+0*sqrt(x*(1-x))" punti="0,0,vuoto;1,1,vuoto" segmenti="0,1,1,1;1,0,1,1" xmin=-1 xmax=2 ymin=-1 ymax=2 legenda="y = x" titolo="En $(0, 1)$, la función $f(x) = x$ toma valores tan próximos a $1$ como se quiera, pero no toma el valor $1$, por lo que no tiene máximo. Tampoco tiene mínimo"}

:::
