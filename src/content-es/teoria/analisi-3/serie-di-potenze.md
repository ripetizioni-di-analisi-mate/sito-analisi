---
titolo: Series de potencias y de Taylor
sommario: Dónde converge una serie de potencias, cómo se calculan el radio y el conjunto de convergencia, cómo se deriva y se integra término a término y cómo los desarrollos de Taylor representan las funciones elementales.
---

## Series de potencias y radio de convergencia

:::definizione{#serie-di-potenze titolo="Series de potencias"}
Una **serie de potencias** centrada en $x_0 \in \mathbb{R}$ es una serie de la forma
$$
\sum_{n=0}^{\infty} a_n (x - x_0)^n = a_0 + a_1 (x - x_0) + a_2 (x - x_0)^2 + \cdots
$$
donde los números $a_n$ son los **coeficientes** y $x_0$ es el **centro**. Por convenio, $(x - x_0)^0 = 1$ incluso en $x = x_0$. Para cada valor fijo de $x$ la serie es una serie numérica, por lo que estudiar una serie de potencias consiste en estudiar el conjunto de los puntos $x$ en los que converge esa serie numérica. En $x = x_0$ todos los términos con $n \geq 1$ son nulos, por lo que *toda* serie de potencias converge *al menos* en su centro, con suma $a_0$. Los criterios de convergencia para series numéricas se encuentran en el capítulo sobre series de Cálculo I.
:::

:::esempio{titolo="La serie geométrica como serie de potencias"}
La serie $\displaystyle\sum_{n=0}^{\infty} x^n$ es una serie de potencias centrada en $0$ con todos los coeficientes iguales a $1$. Para $|x| < 1$ es una serie geométrica convergente de suma $\dfrac{1}{1 - x}$. Para $|x| \geq 1$ el término general $x^n$ no tiende a $0$, por lo que la serie **no converge**. El conjunto de convergencia es el intervalo $(-1, 1)$, simétrico respecto del centro. El **teorema del radio de convergencia** muestra que esta forma del conjunto de convergencia es general.

::grafico{f="1/(1-x);1+x+x^2;(1-x^7)/(1-x)" xmin=-1.6 xmax=1.6 ymin=-3 ymax=8 asintoti="x=1" segmenti="-1,-3,-1,8" titolo="$y = \dfrac{1}{1 - x}$ con las sumas parciales $1 + x + x^2$ (línea de trazos) y $1 + x + \dots + x^6$ (línea roja). Dentro de $(-1, 1)$ se acercan a la suma y fuera se alejan de ella"}
:::

::::teorema{#teorema-del-raggio titolo="Teorema del radio de convergencia"}
Para toda serie de potencias $\sum a_n (x - x_0)^n$ existe un único $R \in [0, +\infty]$, llamado **radio de convergencia**, tal que

- si $|x - x_0| < R$, la serie converge absolutamente,
- si $|x - x_0| > R$, la serie no converge.

En los casos extremos, si $R = 0$ la serie converge solo en $x_0$ y si $R = +\infty$ la serie converge absolutamente para todo $x \in \mathbb{R}$. El teorema reduce el estudio de la convergencia al cálculo del número $R$. En los puntos con $|x - x_0| = R$ *no* afirma nada, por lo que los extremos requieren un estudio aparte.

:::dimostrazione
Se demuestra primero que, si la serie converge en un punto $x_1 \neq x_0$, entonces converge absolutamente en todo $x$ tal que $|x - x_0| < |x_1 - x_0|$. Puesto que la serie numérica $\sum a_n (x_1 - x_0)^n$ converge, por la **condición necesaria de convergencia** el término general tiende a $0$, por lo que está acotado. Existe $M > 0$ tal que $|a_n (x_1 - x_0)^n| \leq M$ para todo $n$. Fijado $x$ con $|x - x_0| < |x_1 - x_0|$, se toma $q = \dfrac{|x - x_0|}{|x_1 - x_0|} < 1$ y se obtiene la cota superior
$$
|a_n (x - x_0)^n|
= |a_n (x_1 - x_0)^n| \cdot q^n
\leq M q^n .
$$
La serie geométrica $\sum M q^n$ converge porque $0 \leq q < 1$, por lo que, según el **criterio de comparación**, la serie $\sum |a_n (x - x_0)^n|$ converge.

Se define ahora
$$
R = \sup \{ |x - x_0| : \text{la serie converge en } x \} ,
$$
supremo de un conjunto no vacío, ya que contiene a $0$. Si $|x - x_0| < R$, por definición de supremo existe un punto de convergencia $x_1$ con $|x - x_0| < |x_1 - x_0|$, por lo que, según el resultado inicial, la serie converge absolutamente en $x$. Si $|x - x_0| > R$, la serie **no converge** en $x$, ya que, en caso contrario, el número $|x - x_0|$ pertenecería al conjunto y sería mayor que su supremo, lo cual es absurdo.
:::
::::

:::richiamo{titolo="Condición necesaria de convergencia"}
Si la serie numérica $\sum a_n$ converge, entonces $a_n \to 0$. En particular, la sucesión $a_n$ está **acotada**.
:::

:::richiamo{titolo="Criterio de comparación"}
Si $0 \leq a_n \leq b_n$ a partir de cierto índice y $\sum b_n$ converge, entonces $\sum a_n$ **converge**.
:::

:::definizione{#insieme-di-convergenza titolo="Conjunto de convergencia"}
El **conjunto de convergencia** $E$ de una serie de potencias es el conjunto de los puntos $x$ en los que la serie converge. Para $0 < R < +\infty$, del teorema del radio se deduce
$$
(x_0 - R,\; x_0 + R) \subseteq E \subseteq [x_0 - R,\; x_0 + R] ,
$$
por lo que $E$ es un intervalo centrado en $x_0$ que contiene el intervalo abierto y puede incluir o excluir *cada uno* de los dos extremos. Por tanto, el estudio completo de una serie de potencias consta de dos pasos, el cálculo de $R$ y el estudio de la serie numérica en cada uno de los puntos $x_0 - R$ y $x_0 + R$.
:::

## Cálculo del radio

:::teorema{#calcolo-raggio-rapporto titolo="Criterio del cociente para el radio"}
Si $a_n \neq 0$ a partir de cierto índice y existe
$$
\lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|} = \ell \in [0, +\infty] ,
$$
entonces $R = \dfrac{1}{\ell}$, con los convenios $R = +\infty$ para $\ell = 0$ y $R = 0$ para $\ell = +\infty$. El enunciado se deduce aplicando el **criterio del cociente** a la serie de los valores absolutos. Para $x \neq x_0$, el cociente entre dos términos consecutivos tiende a $\ell \, |x - x_0|$, que es menor que $1$ *si y solo si* $|x - x_0| < \dfrac{1}{\ell}$, y mayor que $1$ (con un término general que no tiende a $0$) si $|x - x_0| > \dfrac{1}{\ell}$. Para la serie $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!}$, el cociente es $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1} \to 0$, por lo que $R = +\infty$.
:::

:::richiamo{titolo="Criterio del cociente para series numéricas"}
Sea $\sum b_n$ una serie de términos positivos con $\dfrac{b_{n+1}}{b_n} \to L$. Si $L < 1$, la serie **converge**. Si $L > 1$, la serie **diverge** y $b_n \to +\infty$.
:::

:::teorema{#calcolo-raggio-radice titolo="Criterio de la raíz para el radio"}
Si existe
$$
\lim_{n \to \infty} \sqrt[n]{|a_n|} = \ell \in [0, +\infty] ,
$$
entonces $R = \dfrac{1}{\ell}$, con los mismos convenios que en el criterio del cociente. La justificación es idéntica, con el **criterio de la raíz** en lugar del criterio del cociente. Este criterio es adecuado cuando el coeficiente $a_n$ es una potencia $n$-ésima. Para $\displaystyle\sum_{n=1}^{\infty} \left( \frac{n}{2n+1} \right)^{\! n} x^n$ se tiene $\sqrt[n]{|a_n|} = \dfrac{n}{2n+1} \to \dfrac{1}{2}$, por lo que $R = 2$.
:::

:::osservazione{#serie-lacunari titolo="Series lacunarias"}
Una serie de potencias es **lacunaria** si contiene *solo* algunas potencias, por ejemplo, solo las pares ($x^{2n}$), solo las impares ($x^{2n+1}$) o solo aquellas cuyos exponentes son múltiplos de tres ($x^{3n}$). Como hay infinitos coeficientes nulos, la fórmula del cociente de coeficientes consecutivos **no se puede aplicar** y el límite que exige la fórmula de la raíz puede no existir. En estos casos se estudia la serie mediante una sustitución. Para $\displaystyle\sum_{n=0}^{\infty} \frac{x^{2n}}{4^n}$ se toma $t = x^2$ y se obtiene la serie geométrica $\sum \left( \dfrac{t}{4} \right)^{\! n}$, que converge si y solo si $|t| < 4$, es decir, $x^2 < 4$, o sea, $|x| < 2$. Por tanto, el radio es $R = 2$ y *no* $4$. Como alternativa, se aplica el criterio del cociente o el de la raíz directamente a los términos de la serie, con $x$ como parámetro.
:::

## Comportamiento en los extremos

:::osservazione{#comportamento-agli-estremi titolo="Estudio de los extremos"}
En los puntos $x = x_0 - R$ y $x = x_0 + R$, el teorema del radio no da información y *no* existe un criterio general. Se sustituye cada uno de los dos valores en la serie y se estudia la serie numérica obtenida mediante los criterios de comparación y de comparación asintótica, el criterio de Leibniz para series alternadas y el criterio de la integral. Los dos extremos pueden comportarse de forma distinta y se dan todos los comportamientos posibles.
:::

:::esempio{titolo="Tres series con el mismo radio y conjuntos de convergencia distintos"}
Las series $\displaystyle\sum_{n=1}^{\infty} x^n$, $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$, $\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n^2}$ tienen todas radio $R = 1$.

- Para $\displaystyle\sum x^n$, en $x = \pm 1$ el término general no tiende a $0$, por lo que la serie **no converge** en ninguno de los dos extremos y $E = (-1, 1)$.
- Para $\displaystyle\sum \frac{x^n}{n}$, en $x = 1$ se obtiene la serie armónica, que diverge. En $x = -1$ se obtiene la serie $\sum \dfrac{(-1)^n}{n}$, que converge por el **criterio de Leibniz**. Por tanto, $E = [-1, 1)$.
- Para $\displaystyle\sum \frac{x^n}{n^2}$, en $x = \pm 1$ el valor absoluto del término general es $\dfrac{1}{n^2}$, término de una serie convergente, por lo que la serie **converge absolutamente** en ambos extremos y $E = [-1, 1]$.
:::

## Convergencia normal y continuidad de la suma

:::richiamo{titolo="Convergencia normal"}
La serie de funciones $\sum f_n$ converge normalmente en el conjunto $I$ si la serie numérica $\displaystyle\sum_{n} \, \sup_{x \in I} |f_n(x)|$ converge. La convergencia normal implica la **convergencia uniforme** en $I$. (Capítulo sobre sucesiones y series de funciones.)
:::

::::teorema{#convergenza-totale-compatti titolo="Convergencia normal en los compactos interiores"}
Sea $R > 0$ el radio de convergencia de la serie $\sum a_n (x - x_0)^n$. Para *todo* $r$ con $0 < r < R$, la serie **converge normalmente** en el intervalo $[x_0 - r,\; x_0 + r]$. De este teorema se deducen las propiedades de la suma, su continuidad y la posibilidad de derivar e integrar término a término.

:::dimostrazione
Para $x \in [x_0 - r, x_0 + r]$ se tiene $|a_n (x - x_0)^n| \leq |a_n| \, r^n$ y el valor $|a_n| \, r^n$ se alcanza en $x = x_0 + r$, por lo que
$$
\sup_{x \in [x_0 - r,\, x_0 + r]} |a_n (x - x_0)^n| = |a_n| \, r^n .
$$
Puesto que $r < R$, el punto $x_0 + r$ es interior al intervalo de convergencia, por lo que, según el **teorema del radio**, la serie converge absolutamente en ese punto, es decir, la serie $\sum |a_n| \, r^n$ converge. Por tanto, la serie de los supremos converge y la convergencia es **normal**.
:::
::::

:::teorema{#continuita-della-somma titolo="Continuidad de la suma"}
Sea $R > 0$. La función suma
$$
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n
$$
es **continua** en el intervalo abierto $(x_0 - R,\; x_0 + R)$. Cada punto del intervalo abierto pertenece a un compacto $[x_0 - r, x_0 + r]$ con $r < R$. En ese compacto la convergencia es **normal** y, por tanto, **uniforme**, y la suma de una serie uniformemente convergente de funciones continuas es continua, por el teorema de continuidad de la suma del capítulo sobre sucesiones y series de funciones.
:::

:::richiamo{titolo="Continuidad de la suma de una serie uniformemente convergente"}
Si las funciones $f_n$ son continuas en $I$ y la serie $\sum f_n$ converge uniformemente en $I$, entonces la suma es **continua** en $I$. (Capítulo sobre sucesiones y series de funciones.)
:::

:::teorema{#teorema-di-abel titolo="Teorema de Abel"}
Sea $0 < R < +\infty$. Si la serie converge en el extremo $x_0 + R$, entonces la suma $f$ es **continua** *también* en ese punto por la izquierda, es decir,
$$
\lim_{x \to (x_0 + R)^-} f(x) = \sum_{n=0}^{\infty} a_n R^n .
$$
El enunciado análogo se cumple en el extremo $x_0 - R$. Se omite la demostración. El teorema permite extender una igualdad entre una función y una serie de potencias hasta un extremo en el que la serie converge. Con este argumento se justifica, por ejemplo, la validez del desarrollo de $\ln(1 + x)$ en $x = 1$.
:::

## Derivación e integración término a término

:::teorema{#derivazione-termine-a-termine titolo="Derivación término a término"}
Sea $f(x) = \displaystyle\sum_{n=0}^{\infty} a_n (x - x_0)^n$ con radio $R > 0$. La serie de las derivadas
$$
\sum_{n=1}^{\infty} n \, a_n (x - x_0)^{n-1}
$$
tiene el *mismo* radio de convergencia $R$. La función $f$ es **derivable** en $(x_0 - R, x_0 + R)$ y su derivada es la suma de la serie de las derivadas. Por iteración, $f$ es de clase $C^{\infty}$ en el intervalo abierto y cada derivada se obtiene derivando la serie término a término. La demostración utiliza la convergencia normal en los compactos interiores y el **teorema de derivación de series de funciones**, y para ella se remite al capítulo sobre sucesiones y series de funciones.
:::

:::teorema{#integrazione-termine-a-termine titolo="Integración término a término"}
Bajo las mismas hipótesis, para todo $x \in (x_0 - R, x_0 + R)$ se cumple
$$
\int_{x_0}^{x} f(t) \, dt = \sum_{n=0}^{\infty} \frac{a_n}{n+1} (x - x_0)^{n+1} ,
$$
y la serie integrada tiene el *mismo* radio $R$. El intercambio entre integral y serie es lícito porque en el compacto de extremos $x_0$ y $x$ la convergencia es **normal** y, por tanto, **uniforme**. El teorema de integración de series de funciones se encuentra en el capítulo correspondiente. La derivación y la integración término a término permiten obtener nuevos desarrollos a partir de los conocidos, como los desarrollos de $\ln(1 + x)$ y de $\arctan x$.
:::

:::esempio{titolo="Derivada de la serie geométrica"}
Para $|x| < 1$ se cumple $\dfrac{1}{1 - x} = \displaystyle\sum_{n=0}^{\infty} x^n$. **Derivando término a término**, para $|x| < 1$ se obtiene
$$
\frac{1}{(1 - x)^2} = \sum_{n=1}^{\infty} n \, x^{n-1} ,
\qquad
\sum_{n=1}^{\infty} n \, x^{n} = \frac{x}{(1 - x)^2} .
$$
La segunda igualdad se obtiene multiplicando la primera por $x$ y se utiliza para sumar series numéricas como $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$.
:::

## Series de Taylor

:::definizione{#serie-di-taylor titolo="Series de Taylor y de Maclaurin"}
Sea $f$ de clase $C^{\infty}$ en un entorno de $x_0$. La **serie de Taylor** de $f$ centrada en $x_0$ es la serie de potencias
$$
\sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n ,
$$
cuyas sumas parciales son los polinomios de Taylor de $f$ en $x_0$. Para $x_0 = 0$ la serie se denomina **serie de Maclaurin**. La serie está definida para toda función $C^{\infty}$. Se debe comprobar en cada caso si su suma coincide con $f$ y dónde lo hace, por ejemplo, mediante el criterio de desarrollabilidad.
:::

::::teorema{#unicita-dello-sviluppo titolo="Unicidad del desarrollo en serie de potencias"}
Si $f(x) = \displaystyle\sum_{n=0}^{\infty} a_n (x - x_0)^n$ para todo $x$ en un intervalo $(x_0 - \delta, x_0 + \delta)$ con $\delta > 0$, entonces
$$
a_n = \frac{f^{(n)}(x_0)}{n!} \qquad \text{para todo } n .
$$
Por tanto, la *única* serie de potencias centrada en $x_0$ que puede representar a $f$ es su **serie de Taylor**. Por eso, un desarrollo obtenido por cualquiera de los procedimientos válidos (sustitución en un desarrollo conocido, suma, multiplicación por una potencia, derivación, integración) es automáticamente la serie de Taylor de la función, sin calcular las derivadas.

:::dimostrazione
Por el **teorema de derivación término a término**, $f$ es de clase $C^{\infty}$ en el intervalo y, al derivar $k$ veces, se obtiene
$$
f^{(k)}(x) = \sum_{n=k}^{\infty} n (n-1) \cdots (n-k+1) \, a_n (x - x_0)^{n-k} .
$$
En $x = x_0$ se anulan todos los términos con $n > k$ porque contienen una potencia positiva de $x - x_0$, por lo que queda *solo* el término con $n = k$, que vale $k! \, a_k$. Por tanto, $f^{(k)}(x_0) = k! \, a_k$, es decir, $a_k = \dfrac{f^{(k)}(x_0)}{k!}$.
:::
::::

:::richiamo{titolo="Derivación término a término"}
Si $f$ es la suma de una serie de potencias con radio $R > 0$, entonces $f$ es **derivable** en $(x_0 - R, x_0 + R)$ y $f'$ es la suma de la serie de las derivadas, que tiene el mismo radio.
:::

:::definizione{#funzione-analitica titolo="Función analítica"}
$f$ es **analítica** en $x_0$ (o **desarrollable en serie de Taylor** en $x_0$) si existe un entorno de $x_0$ en el que $f$ coincide con la suma de su serie de Taylor centrada en $x_0$. Es analítica en un abierto si lo es en cada uno de sus puntos. Las funciones elementales (exponenciales, logaritmos, potencias, funciones trigonométricas y sus inversas) son analíticas en cada punto interior del dominio, por lo que para estas funciones los desarrollos notables representan efectivamente la función en las regiones indicadas.
:::

:::attenzione
Ser de clase $C^{\infty}$ *no basta* para que una función sea analítica. La función $f(x) = e^{-1/x^2}$ para $x \neq 0$, extendida mediante $f(0) = 0$, es de clase $C^{\infty}$ en $\mathbb{R}$ y todas sus derivadas en $0$ son nulas, por lo que su serie de Maclaurin es la serie idénticamente nula, que converge para todo $x$ con suma $0$. La suma coincide con $f$ solo en $x = 0$, por lo que $f$ **no es analítica** en $0$.

::grafico{f="exp(-1/(x*x))" legenda="y = e^{-1/x^2}" xmin=-2.5 xmax=2.5 ymin=-0.2 ymax=1.1 punti="0,0,pieno" titolo="$y = e^{-1/x^2}$ extendida con el valor $0$ en el origen. Todas las derivadas en $0$ son nulas"}
:::

:::teorema{#criterio-di-sviluppabilita titolo="Criterio de desarrollabilidad"}
Sea $f$ de clase $C^{\infty}$ en el intervalo $I$ centrado en $x_0$ y sea $T_n$ su polinomio de Taylor de grado $n$. Entonces $f$ coincide con la suma de su serie de Taylor en $x \in I$ *si y solo si* el resto $R_n(x) = f(x) - T_n(x)$ tiende a $0$ cuando $n \to \infty$. Una condición suficiente es que existan constantes $M, L > 0$ tales que $|f^{(n)}(x)| \leq M L^n$ para todo $n$ y todo $x \in I$. En tal caso, $f$ es **desarrollable** en $I$, ya que por el **resto de Lagrange** se tiene
$$
|R_n(x)| \leq \frac{M L^{n+1} |x - x_0|^{n+1}}{(n+1)!} \xrightarrow[n \to \infty]{} 0 ,
$$
dado que $\dfrac{c^{\,n}}{n!} \to 0$ para todo $c$ fijo. Las derivadas de $\sin x$ y $\cos x$ están acotadas por $1$ en todo $\mathbb{R}$, y las de $e^x$ están acotadas por $e^K$ en cada intervalo $[-K, K]$, por lo que se cumple la condición y los desarrollos notables de $e^x$, $\sin x$ y $\cos x$ son válidos en todo $\mathbb{R}$.

::grafico{f="sin(x);x-x^3/6;x-x^3/6+x^5/120-x^7/5040+x^9/362880" xmin=-7 xmax=7 ymin=-2.5 ymax=2.5 titolo="$y = \sin x$ con los polinomios de Taylor $T_3$ (línea de trazos) y $T_9$ (línea roja) centrados en $0$. Al aumentar el grado, la aproximación es buena en intervalos cada vez más amplios"}
:::

:::richiamo{titolo="Fórmula de Taylor con resto de Lagrange"}
Si $f$ es de clase $C^{n+1}$ en un intervalo que contiene a $x_0$ y a $x$, existe $c$ entre $x_0$ y $x$ tal que $f(x) - T_n(x) = \dfrac{f^{(n+1)}(c)}{(n+1)!} (x - x_0)^{n+1}$. (Capítulo sobre derivadas de Cálculo I.)
:::

## Desarrollos notables de Maclaurin

:::teorema{#sviluppi-notevoli titolo="Desarrollos notables"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{x^n}{n!} && x \in \mathbb{R} \\[8pt]
\sin x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{(2n+1)!} && x \in \mathbb{R} \\[8pt]
\cos x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{(2n)!} && x \in \mathbb{R} \\[8pt]
\frac{1}{1 - x} &= \sum_{n=0}^{\infty} x^n && -1 < x < 1 \\[8pt]
\ln(1 + x) &= \sum_{n=1}^{\infty} \frac{(-1)^{n+1} \, x^n}{n} && -1 < x \leq 1 \\[8pt]
(1 + x)^{\alpha} &= \sum_{n=0}^{\infty} \binom{\alpha}{n} x^n && -1 < x < 1
\end{aligned}
$$
Los tres primeros son válidos en todo $\mathbb{R}$ por el **criterio de desarrollabilidad**. El cuarto es la suma de la serie geométrica. El quinto se obtiene integrando término a término la serie geométrica de razón $-x$ y es válido *también* en $x = 1$ por el **teorema de Abel**, ya que en ese punto la serie converge por el criterio de Leibniz. En particular, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$. En el sexto, denominado **serie binomial**, $\alpha \in \mathbb{R}$ y
$$
\binom{\alpha}{n} = \frac{\alpha (\alpha - 1) \cdots (\alpha - n + 1)}{n!} , \qquad \binom{\alpha}{0} = 1 ;
$$
para $\alpha \in \mathbb{N}$, los coeficientes con $n > \alpha$ son nulos, la suma es finita y el desarrollo se reduce al binomio de Newton, válido para todo $x$.
:::

:::esempio{titolo="Serie binomial con exponente un medio"}
Para $\alpha = \dfrac{1}{2}$ y $|x| < 1$ se tiene
$$
\sqrt{1 + x}
= 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} + \cdots
$$
Los coeficientes son $\dbinom{\frac{1}{2}}{1} = \dfrac{1}{2}$, $\dbinom{\frac{1}{2}}{2} = \dfrac{\frac{1}{2} \left( \frac{1}{2} - 1 \right)}{2} = -\dfrac{1}{8}$, y así sucesivamente. Los primeros términos de la **serie binomial** proporcionan las aproximaciones de las raíces utilizadas en los límites y en las integrales.
:::

## Nuevos desarrollos a partir de los conocidos

:::osservazione{#sviluppi-per-composizione titolo="Desarrollos por sustitución y combinación"}
Al sustituir en un desarrollo conocido $x$ por $c x$ o por una potencia $x^k$, multiplicar por una potencia de $x$, sumar desarrollos o descomponer la función, se obtienen series de potencias que, por la **unicidad del desarrollo**, son las series de Taylor de las funciones obtenidas. La región de validez se transforma en consecuencia. La condición sobre $x$ se obtiene exigiendo que la expresión sustituida pertenezca a la región del desarrollo inicial. Por ejemplo, de la serie exponencial, al sustituir $x$ por $-x^2$, se obtiene
$$
e^{-x^2} = \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{n!} , \qquad x \in \mathbb{R} ,
$$
desarrollo que, si se calculara mediante la definición, requeriría todas las derivadas de $e^{-x^2}$.
:::

:::osservazione{#sviluppi-per-derivazione-integrazione titolo="Desarrollos por derivación e integración"}
Al derivar o integrar término a término un desarrollo conocido se obtienen los desarrollos de la derivada y de las primitivas, con el *mismo* radio. El ejemplo principal es la arcotangente. Para $|t| < 1$, de la serie geométrica de razón $-t^2$ se obtiene
$$
\frac{1}{1 + t^2} = \sum_{n=0}^{\infty} (-1)^n \, t^{2n} ,
$$
y al integrar de $0$ a $x$, para $|x| < 1$,
$$
\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{2n+1} .
$$
En $x = \pm 1$ la serie converge por el **criterio de Leibniz**, por lo que, según el **teorema de Abel**, la igualdad se extiende a $[-1, 1]$. En particular, con $x = 1$,
$$
\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots
$$
Con el mismo procedimiento, integrando la serie geométrica de razón $-t$, se obtiene el desarrollo de $\ln(1 + x)$ de la lista de desarrollos notables.

::grafico{f="atan(x);x-x^3/3+x^5/5;x-x^3/3+x^5/5-x^7/7+x^9/9-x^11/11+x^13/13" xmin=-1.8 xmax=1.8 ymin=-2.2 ymax=2.2 asintoti="x=-1;x=1" titolo="$y = \arctan x$ con las sumas parciales de grado $5$ (línea de trazos) y $13$ (línea roja). Siguen la función entre las rectas $x = -1$ y $x = 1$ y se separan de ella fuera de ese intervalo"}
:::

## Aplicaciones

:::osservazione{#somma-di-serie-numeriche titolo="Suma de series numéricas"}
Una serie numérica cuyos términos siguen el patrón de los coeficientes de un desarrollo conocido es el valor de ese desarrollo en un punto. El procedimiento consta de tres pasos. Se reconoce el desarrollo, se identifica el punto $x$ que se debe sustituir y se comprueba que el punto pertenezca a la **región de validez**. Por ejemplo, para $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$ el desarrollo adecuado es $\displaystyle\sum_{n=1}^{\infty} n \, x^n = \frac{x}{(1-x)^2}$, obtenido al derivar la serie geométrica, y el punto es $x = \dfrac{1}{2}$, interior a $(-1, 1)$. Por tanto,
$$
\sum_{n=1}^{\infty} \frac{n}{2^n}
= \frac{\dfrac{1}{2}}{\left( 1 - \dfrac{1}{2} \right)^{\! 2}}
= 2 .
$$
:::

:::osservazione{#limiti-con-taylor titolo="Cálculo de límites"}
Para un límite de forma indeterminada cuando $x \to 0$ se sustituye cada función por su desarrollo de Maclaurin truncado en el orden necesario, con el resto escrito como o pequeña. La serie de Taylor proporciona los términos de *cualquier* orden, por lo que se puede prolongar el desarrollo hasta el orden que se necesite. Por ejemplo, puesto que $\cos x = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24} + o(x^4)$,
$$
\lim_{x \to 0} \frac{\cos x - 1 + \dfrac{x^2}{2}}{x^4}
= \lim_{x \to 0} \frac{\dfrac{x^4}{24} + o(x^4)}{x^4}
= \frac{1}{24} .
$$
Los dos primeros términos se cancelan con los del numerador, por lo que el orden necesario del desarrollo es el **cuarto**, el mismo que el del denominador.
:::
