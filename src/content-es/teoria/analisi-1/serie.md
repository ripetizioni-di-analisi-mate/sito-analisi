---
titolo: Series numéricas
sommario: Qué significa sumar infinitos términos, con qué criterios se determina el carácter de una serie y cómo se estudia una serie de potencias.
---

## Repaso de las sucesiones

Dos resultados del capítulo sobre sucesiones que se utilizan a lo largo de este capítulo.

:::definizione{#successione titolo="Límite de una sucesión"}
Una **sucesión** es una función $a : \mathbb{N} \to \mathbb{R}$. Su valor en $n$ se denota por $a_n$. Se escribe $\displaystyle\lim_{n \to +\infty} a_n = L$, con $L \in \mathbb{R}$, si para todo $\varepsilon > 0$ existe un $N$ tal que $|a_n - L| < \varepsilon$ para todo $n > N$. Se escribe $\displaystyle\lim_{n \to +\infty} a_n = +\infty$ si para todo $M > 0$ existe un $N$ tal que $a_n > M$ para todo $n > N$, y análogamente para $-\infty$. Una sucesión con límite finito se llama **convergente**, una con límite infinito, **divergente**, y una sin límite, **oscilante**. Para los límites de sucesiones se cumplen los teoremas del capítulo sobre límites relativos a la unicidad, la conservación del signo, la comparación, el álgebra de límites, los límites notables y la jerarquía de los infinitos.

- $a_n = \dfrac{1}{n}$ converge a $0$.
- $a_n = n^2$ diverge a $+\infty$.
- $a_n = (-1)^n$ es oscilante, porque sus valores oscilan entre $-1$ y $1$.
:::

:::teorema{#successioni-monotone titolo="Sucesiones monótonas acotadas"}
Una sucesión creciente y acotada superiormente **converge** y su límite es el **supremo** de sus valores. Una sucesión creciente y no acotada superiormente diverge a $+\infty$. Para las sucesiones decrecientes se cumplen los enunciados simétricos. Por tanto, una sucesión monótona **siempre tiene límite**, finito o infinito. La demostración se encuentra en el capítulo sobre sucesiones. Este teorema es la base de toda la sección sobre series de términos no negativos, porque sus sumas parciales son crecientes.
:::

## Series, sumas parciales y carácter

:::definizione{#serie titolo="Serie, convergencia, suma"}
Dada una sucesión $(a_n)$, la **serie** de término general $a_n$ es la sucesión de las **sumas parciales**
$$
s_N = \sum_{n=1}^{N} a_n = a_1 + a_2 + \cdots + a_N .
$$
Según el límite de las sumas parciales, la serie $\displaystyle\sum_{n=1}^{\infty} a_n$

- **converge**, con suma $s \in \mathbb{R}$, si $s_N \to s$. En este caso se escribe $\displaystyle\sum_{n=1}^{\infty} a_n = s$.
- **diverge** a $+\infty$ o a $-\infty$ si $s_N \to +\infty$ o $s_N \to -\infty$.
- es **oscilante** si $s_N$ no tiene límite.

Estudiar el carácter de una serie significa determinar en cuál de los tres casos se encuentra. Por ejemplo, las sumas parciales de $\displaystyle\sum_{n=1}^{\infty} (-1)^n$ son $-1, 0, -1, 0, \dots$ y no tienen límite, por lo que la serie es oscilante.
:::

:::osservazione
El carácter de una serie **no depende de los primeros términos**. Si se modifica un número finito de términos, a partir de cierto índice las sumas parciales varían en una constante, por lo que se conservan la convergencia, la divergencia y la oscilación, mientras que la *suma* en general cambia. Por eso, en los criterios se exige que las hipótesis se cumplan **para índices suficientemente grandes**, es decir, a partir de cierto índice, y el índice inicial de la serie se elige de modo que el término general esté definido.
:::

## Series de referencia

Tres series de las que se conoce el carácter y, en los dos primeros casos, la suma.

::::teorema{#serie-geometrica titolo="Serie geométrica"}
Para $q \in \mathbb{R}$, la serie $\displaystyle\sum_{n=0}^{\infty} q^n$

- **converge** si $|q| < 1$, con suma $\dfrac{1}{1 - q}$.
- **diverge** a $+\infty$ si $q \geq 1$.
- es **oscilante** si $q \leq -1$.

Para $|q| < 1$ y cualquier índice inicial se cumple $\displaystyle\sum_{n=n_0}^{\infty} q^n = \dfrac{q^{n_0}}{1 - q}$. La suma es el *primer término* dividido entre $1 - q$. Es una de las pocas series cuya suma se conoce y sirve de referencia para la comparación en los criterios del cociente y de la raíz.

:::dimostrazione
Para $q \neq 1$, de la identidad $(1 - q)(1 + q + \cdots + q^N) = 1 - q^{N+1}$ se deduce
$$
s_N = \sum_{n=0}^{N} q^n = \frac{1 - q^{N+1}}{1 - q} .
$$
Si $|q| < 1$, entonces $q^{N+1} \to 0$, luego $s_N \to \dfrac{1}{1 - q}$. Si $q > 1$, entonces $q^{N+1} \to +\infty$, luego $s_N = \dfrac{q^{N+1} - 1}{q - 1} \to +\infty$. Si $q = 1$, entonces $s_N = N + 1 \to +\infty$. Si $q \leq -1$, la sucesión $q^{N+1}$ cambia de signo en cada paso sin tender a $0$, por lo que no tiene límite y, en consecuencia, $s_N$ tampoco lo tiene. La serie es **oscilante**.
:::
::::

:::esempio{titolo="Suma de una serie geométrica"}
$$
\sum_{n=1}^{\infty} \frac{1}{2^n} = \frac{\dfrac{1}{2}}{1 - \dfrac{1}{2}} = 1
$$
La razón es $q = \dfrac{1}{2}$, con $|q| < 1$, y el primer término es $\dfrac{1}{2}$, por lo que la **suma** es el primer término dividido entre $1 - q$.

::cursore{tipo="somme-parziali" titolo="Las sumas parciales $s_1, \dots, s_N$ de $\sum \dfrac{1}{2^n}$ crecen y se acercan a la suma $1$ (recta discontinua)"}

:::

:::definizione{#serie-telescopica titolo="Serie telescópica"}
Una serie es **telescópica** si el término general puede escribirse como $a_n = b_n - b_{n+1}$ para alguna sucesión $(b_n)$. En tal caso, los términos intermedios se cancelan y
$$
s_N = \sum_{n=1}^{N} (b_n - b_{n+1}) = b_1 - b_{N+1} ,
$$
por lo que la serie converge *si y solo si* $(b_n)$ converge, y su suma es $b_1 - \displaystyle\lim_{n \to +\infty} b_n$. Es el segundo caso en que se calcula la suma de forma exacta. La expresión $a_n = b_n - b_{n+1}$ se obtiene generalmente mediante la **descomposición en fracciones simples**.
:::

:::esempio{titolo="Serie de Mengoli"}
$$
\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = 1
$$
Puesto que $\dfrac{1}{n(n+1)} = \dfrac{1}{n} - \dfrac{1}{n+1}$, la serie es **telescópica** con $b_n = \dfrac{1}{n}$, por lo que $s_N = 1 - \dfrac{1}{N+1} \to 1$.
:::

::::teorema{#serie-armonica titolo="Serie armónica"}
La serie armónica
$$
\sum_{n=1}^{\infty} \frac{1}{n}
$$
**diverge** a $+\infty$, *aunque* el término general tiende a $0$. Sirve de referencia para comparar muchas series divergentes y es el contraejemplo que muestra que no basta con que el término general sea un infinitésimo para que la serie converja.

:::dimostrazione
Se agrupan los términos en bloques. Para todo $k \geq 1$, el bloque de términos cuyos índices van de $2^{k-1} + 1$ a $2^k$ contiene $2^{k-1}$ términos, cada uno de ellos mayor o igual que $\dfrac{1}{2^k}$, por lo que
$$
\frac{1}{2^{k-1} + 1} + \cdots + \frac{1}{2^k} \geq 2^{k-1} \cdot \frac{1}{2^k} = \frac{1}{2} .
$$
Al sumar los primeros $K$ bloques se obtiene $s_{2^K} \geq 1 + \dfrac{K}{2}$, luego la subsucesión $s_{2^K}$ tiende a $+\infty$. Las sumas parciales son **crecientes** porque los términos son positivos, por lo que también $s_N \to +\infty$.
:::
::::

:::teorema{#serie-armonica-generalizzata titolo="Serie armónica generalizada"}
Para $\alpha \in \mathbb{R}$, la serie $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{\alpha}}$

- **converge** si $\alpha > 1$.
- **diverge** a $+\infty$ si $\alpha \leq 1$.

Es la escala de referencia de la comparación asintótica. El carácter de muchas series se determina comparando el término general con $\dfrac{1}{n^{\alpha}}$. La demostración se deduce del **criterio de la integral** con $f(x) = \dfrac{1}{x^{\alpha}}$ y se deja para el capítulo sobre integrales impropias.
:::

## La condición necesaria

::::teorema{#condizione-necessaria titolo="Condición necesaria de convergencia"}
Si $\displaystyle\sum_{n=1}^{\infty} a_n$ converge, entonces $a_n \to 0$. De forma equivalente, si el término general *no* tiende a $0$, la serie **no converge**. Es la primera comprobación que se hace en toda serie, porque descarta de inmediato la convergencia cuando el término general no es un infinitésimo.
$$
\sum_{n=1}^{\infty} \frac{n}{n+1} \quad\text{no converge, porque } \frac{n}{n+1} \to 1 \neq 0 ;
$$
los términos son positivos, por lo que las sumas parciales crecen y la serie **diverge** a $+\infty$.

:::dimostrazione
Sea $s$ la suma de la serie. Puesto que $a_N = s_N - s_{N-1}$ y las dos sucesiones $s_N$ y $s_{N-1}$ tienden ambas a $s$, por el **álgebra de límites** se tiene $a_N \to s - s = 0$.
:::
::::

:::attenzione
La condición es *necesaria* y *no suficiente*. De $a_n \to 0$ **no se deduce la convergencia**. El término general de la serie armónica $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ es un infinitésimo y la serie diverge a $+\infty$.
:::

## Series de términos no negativos

:::teorema{#termini-non-negativi titolo="Carácter de las series de términos no negativos"}
Si $a_n \geq 0$ a partir de cierto índice, la serie **converge o diverge** a $+\infty$. El caso oscilante *no* se presenta. En efecto, las sumas parciales son crecientes a partir de cierto índice, por lo que, según el teorema de las sucesiones monótonas, tienen límite, finito o igual a $+\infty$. La serie converge *si y solo si* las sumas parciales están **acotadas**. En este hecho se basan todos los criterios de esta sección.
:::

::::teorema{#criterio-del-confronto titolo="Criterio de comparación"}
Si $0 \leq a_n \leq b_n$ a partir de cierto índice, entonces

- si $\displaystyle\sum_{n=1}^{\infty} b_n$ converge, también $\displaystyle\sum_{n=1}^{\infty} a_n$ converge.
- si $\displaystyle\sum_{n=1}^{\infty} a_n$ diverge, también $\displaystyle\sum_{n=1}^{\infty} b_n$ diverge.

Se aplica comparando la serie dada con una **serie geométrica** o con una **armónica generalizada** de carácter conocido.

:::dimostrazione
Supongamos que $0 \leq a_n \leq b_n$ para todo $n$. De aquí se deduce el caso en que la desigualdad solo se cumple a partir de cierto índice, porque el carácter no depende de los primeros términos. Si se denotan por $s_N$ y $t_N$ las sumas parciales de las dos series, al sumar las desigualdades término a término se obtiene $s_N \leq t_N$ para todo $N$, y ambas sucesiones son crecientes. Si $\sum b_n$ converge, entonces $t_N$ está acotada, por lo que $s_N$ también está acotada y, como es creciente, **converge**. Si $\sum a_n$ diverge, entonces $s_N \to +\infty$, de modo que, por comparación de límites, $t_N \to +\infty$.
:::
::::

:::esempio
$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2 + n + 1}$ **converge**, porque $\dfrac{1}{n^2 + n + 1} \leq \dfrac{1}{n^2}$ para todo $n \geq 1$ y $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ converge (armónica generalizada con $\alpha = 2$).
:::

::::teorema{#confronto-asintotico titolo="Criterio de comparación asintótica"}
Supongamos que $a_n \geq 0$ y $b_n > 0$ a partir de cierto índice, con
$$
\lim_{n \to +\infty} \frac{a_n}{b_n} = \ell .
$$

- Si $\ell \in (0, +\infty)$, las dos series tienen el **mismo carácter**. En particular, esto ocurre si $a_n \sim b_n$.
- Si $\ell = 0$ y $\sum b_n$ converge, entonces $\sum a_n$ converge.
- Si $\ell = +\infty$ y $\sum b_n$ diverge, entonces $\sum a_n$ diverge.

El criterio permite aplicar los límites notables a las series. El término general se sustituye por un **término asintóticamente equivalente** más sencillo, generalmente de la forma $\dfrac{1}{n^{\alpha}}$.

:::dimostrazione
Sea $\ell \in (0, +\infty)$. Por la definición de límite con $\varepsilon = \dfrac{\ell}{2}$, a partir de cierto índice se cumple $\dfrac{\ell}{2} < \dfrac{a_n}{b_n} < \dfrac{3\ell}{2}$, es decir,
$$
\frac{\ell}{2}\, b_n < a_n < \frac{3\ell}{2}\, b_n .
$$
Si $\sum b_n$ converge, también converge $\sum \dfrac{3\ell}{2} b_n$, así que, por el **criterio de comparación**, converge $\sum a_n$. Si $\sum b_n$ diverge, también diverge $\sum \dfrac{\ell}{2} b_n$, así que, por el criterio de comparación, diverge $\sum a_n$. Si $\ell = 0$, a partir de cierto índice se cumple $a_n < b_n$ (definición de límite con $\varepsilon = 1$) y se aplica la comparación. Si $\ell = +\infty$, a partir de cierto índice se cumple $a_n > b_n$ y se aplica de nuevo la comparación.
:::
::::

:::richiamo{titolo="Criterio de comparación"}
Si $0 \leq a_n \leq b_n$ a partir de cierto índice, la convergencia de $\sum b_n$ implica la de $\sum a_n$ y la divergencia de $\sum a_n$ implica la de $\sum b_n$.
:::

:::esempio{titolo="Límites notables en la comparación asintótica"}
$\displaystyle\sum_{n=1}^{\infty} \sin \frac{1}{n}$ **diverge**. Puesto que $\dfrac{1}{n} \to 0$, por el **límite notable del seno** se tiene $\sin \dfrac{1}{n} \sim \dfrac{1}{n}$, y la serie armónica diverge. $\displaystyle\sum_{n=1}^{\infty} \left( 1 - \cos \frac{1}{n} \right)$ **converge**, porque $1 - \cos \dfrac{1}{n} \sim \dfrac{1}{2n^2}$ y $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$ converge.
:::

:::teorema{#criterio-del-rapporto titolo="Criterio del cociente"}
Supongamos que $a_n > 0$ a partir de cierto índice y que existe el límite $\displaystyle\lim_{n \to +\infty} \frac{a_{n+1}}{a_n} = \ell$, finito o igual a $+\infty$.

- Si $\ell < 1$, la serie **converge**.
- Si $\ell > 1$ (incluido el caso $\ell = +\infty$), la serie **diverge** a $+\infty$.
- Si $\ell = 1$, el criterio *no* aporta información. Para $\sum \dfrac{1}{n}$ y para $\sum \dfrac{1}{n^2}$ el límite vale $1$, y la primera diverge y la segunda converge.

Es el criterio adecuado para términos con **factoriales** y potencias de exponente $n$, porque estos factores se simplifican en el cociente. Por ejemplo, $\displaystyle\sum_{n=1}^{\infty} \frac{2^n}{n!}$ converge porque $\dfrac{a_{n+1}}{a_n} = \dfrac{2}{n+1} \to 0 < 1$. Se omite la demostración, que compara la serie con una geométrica de razón comprendida entre $\ell$ y $1$.
:::

:::teorema{#criterio-della-radice titolo="Criterio de la raíz"}
Supongamos que $a_n \geq 0$ a partir de cierto índice y que existe el límite $\displaystyle\lim_{n \to +\infty} \sqrt[n]{a_n} = \ell$, finito o igual a $+\infty$.

- Si $\ell < 1$, la serie **converge**.
- Si $\ell > 1$ (incluido el caso $\ell = +\infty$), la serie **diverge** a $+\infty$.
- Si $\ell = 1$, el criterio *no* aporta información, como muestran los mismos ejemplos del criterio del cociente. Para $\sum \dfrac{1}{n}$ y $\sum \dfrac{1}{n^2}$ se tiene $\sqrt[n]{a_n} \to 1$.

Es el criterio adecuado cuando el término general es una **potencia** de exponente $n$. Por ejemplo, $\displaystyle\sum_{n=1}^{\infty} \left( \frac{n}{3n+1} \right)^{\! n}$ converge porque $\sqrt[n]{a_n} = \dfrac{n}{3n+1} \to \dfrac{1}{3} < 1$. Se omite la demostración, que compara la serie con una geométrica, como en el caso del cociente.
:::

:::teorema{#criterio-dell-integrale titolo="Criterio de la integral"}
Sea $f : [n_0, +\infty) \to \mathbb{R}$ una función *no negativa* y *decreciente*, con $a_n = f(n)$. Entonces
$$
\sum_{n=n_0}^{\infty} a_n \ \text{converge} \iff \int_{n_0}^{+\infty} f(x)\, dx \ \text{converge} .
$$
El criterio relaciona las series con las **integrales impropias**, que se estudian en el capítulo correspondiente. Con $f(x) = \dfrac{1}{x^{\alpha}}$ se obtiene la serie armónica generalizada. Por ejemplo, $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ **diverge**, porque la integral de $\dfrac{1}{x \ln x}$ en $[2, +\infty)$ vale $\displaystyle\lim_{t \to +\infty} \bigl( \ln \ln t - \ln \ln 2 \bigr) = +\infty$.

::grafico{f="1/x;1/ceil(x)+0*sqrt((x-1)*(8-x))" area="1/floor(x);0;1;7.999" segmenti="2,0,2,1.0000;3,0,3,0.5000;4,0,4,0.3333;5,0,5,0.2500;6,0,6,0.2000;7,0,7,0.1667;8,0,8,0.1429" xmin=-0.4 xmax=8.6 ymin=-0.1 ymax=1.25 titolo="Para $f(x) = \dfrac{1}{x}$, los rectángulos coloreados de base $[n, n + 1]$ y altura $a_n = \dfrac{1}{n}$ quedan por encima de la gráfica, por lo que $s_N \geq \int_1^{N+1} \dfrac{dx}{x}$. Los rectángulos de altura $a_{n+1}$, situados bajo la línea discontinua, quedan por debajo de la gráfica"}

:::

## Series de signo variable

:::teorema{#convergenza-assoluta titolo="Convergencia absoluta"}
La serie $\sum a_n$ **converge absolutamente** si converge la serie de los valores absolutos $\sum |a_n|$. La convergencia absoluta *implica* la convergencia y se cumple la desigualdad
$$
\left| \sum_{n=1}^{\infty} a_n \right| \leq \sum_{n=1}^{\infty} |a_n| .
$$
Una serie convergente que no converge absolutamente se llama **condicionalmente convergente**. El teorema reduce el estudio de una serie de signo arbitrario al de una serie de términos no negativos, a la que se aplican los criterios de la sección anterior. Se omite la demostración, que aplica el criterio de comparación a las desigualdades $0 \leq a_n + |a_n| \leq 2|a_n|$.
:::

:::teorema{#criterio-di-leibniz titolo="Criterio de Leibniz"}
Sea $(b_n)$ una sucesión tal que

$$
\begin{cases}
b_n \geq 0 \ \text{para todo } n \\[4pt]
b_{n+1} \leq b_n \ \text{para todo } n \\[4pt]
b_n \to 0
\end{cases}
$$

Entonces la serie alternada $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, b_n$ **converge** y, si se denota por $s$ su suma, para todo $N$ se cumple la **estimación del error**
$$
|s - s_N| \leq b_{N+1} :
$$
el error que se comete al detenerse en la suma parcial $s_N$ no supera el *primer término omitido*. El criterio determina la convergencia de las series alternadas cuando no hay convergencia absoluta. Por ejemplo, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$ converge porque $\dfrac{1}{n}$ es una sucesión decreciente e infinitesimal. La convergencia es **condicional**, puesto que la serie de los valores absolutos es la armónica, que diverge. Se omite la demostración, que utiliza la monotonía de las sumas parciales de índice par y de índice impar.

::grafico{punti="1,-1.0000,pieno;2,-0.5000,pieno;3,-0.8333,pieno;4,-0.5833,pieno;5,-0.7833,pieno;6,-0.6167,pieno;7,-0.7595,pieno;8,-0.6345,pieno;9,-0.7456,pieno;10,-0.6456,pieno;11,-0.7365,pieno;12,-0.6532,pieno" segmenti="1,-1.0000,2,-0.5000;2,-0.5000,3,-0.8333;3,-0.8333,4,-0.5833;4,-0.5833,5,-0.7833;5,-0.7833,6,-0.6167;6,-0.6167,7,-0.7595;7,-0.7595,8,-0.6345;8,-0.6345,9,-0.7456;9,-0.7456,10,-0.6456;10,-0.6456,11,-0.7365;11,-0.7365,12,-0.6532" asintoti="y=-0.6931" nomi="N,s" xmin=-0.5 xmax=13 ymin=-1.15 ymax=0.15 titolo="Las sumas parciales $s_N$ de $\sum \dfrac{(-1)^n}{n}$ se sitúan alternativamente por encima y por debajo de la suma $s = -\ln 2$ (recta discontinua), a una distancia $|s - s_N| \leq \dfrac{1}{N + 1}$"}

:::

## Operaciones con series

:::teorema{#operazioni-sulle-serie titolo="Linealidad de la suma"}
Si $\sum a_n$ y $\sum b_n$ convergen con sumas $s$ y $t$, entonces para todo $c \in \mathbb{R}$
$$
\sum_{n=1}^{\infty} (a_n + b_n) = s + t, \qquad
\sum_{n=1}^{\infty} c\, a_n = c\, s .
$$
Si $\sum a_n$ converge y $\sum b_n$ no converge, la serie $\sum (a_n + b_n)$ **no converge**. Si *ninguna* de las dos converge, **no se puede concluir nada** sobre el carácter de la suma, como muestran $a_n = \dfrac{1}{n}$ y $b_n = -\dfrac{1}{n}$. La linealidad permite descomponer una serie en series de suma conocida.
$$
\sum_{n=1}^{\infty} \left( \frac{1}{2^n} + \frac{1}{3^n} \right)
= 1 + \frac{1}{2} = \frac{3}{2} ,
$$
puesto que las dos series geométricas tienen sumas $1$ y $\dfrac{1}{2}$.
:::

## Series de potencias

:::definizione{#serie-di-potenze titolo="Serie de potencias"}
Una **serie de potencias** de centro $x_0$ y coeficientes $c_n$ es
$$
\sum_{n=0}^{\infty} c_n (x - x_0)^n ,
$$
donde se adopta la convención $(x - x_0)^0 = 1$ incluso para $x = x_0$. Para cada $x$ fijo es una serie numérica. El **conjunto de convergencia** es el conjunto de los valores de $x$ para los que la serie converge. En $x = x_0$ la serie converge *siempre*, con suma $c_0$. Las series de potencias representan funciones como sumas de infinitos monomios. Las sumas parciales son polinomios.
:::

:::teorema{#raggio-di-convergenza titolo="Radio de convergencia"}
Para toda serie de potencias existe un $R \in [0, +\infty]$, llamado **radio de convergencia**, tal que la serie

- **converge absolutamente** para todo $x$ con $|x - x_0| < R$.
- **no converge** para todo $x$ con $|x - x_0| > R$.

En los dos extremos $x = x_0 - R$ y $x = x_0 + R$, el comportamiento depende de la serie y se estudia *sustituyendo el valor* y aplicando los criterios de las series numéricas. El conjunto de convergencia es, por tanto, un intervalo de centro $x_0$, con los extremos incluidos o excluidos según el resultado del estudio. Se omite la demostración, que utiliza la comparación con series geométricas.
:::

:::teorema{#calcolo-del-raggio titolo="Cociente y raíz para el cálculo del radio"}
Si los coeficientes son distintos de cero a partir de cierto índice y existe el límite
$$
\lim_{n \to +\infty} \frac{|c_{n+1}|}{|c_n|} = \ell
\qquad\text{o}\qquad
\lim_{n \to +\infty} \sqrt[n]{|c_n|} = \ell ,
$$
finito o igual a $+\infty$, entonces $R = \dfrac{1}{\ell}$, con las convenciones $R = +\infty$ para $\ell = 0$ y $R = 0$ para $\ell = +\infty$. El enunciado se deduce aplicando el **criterio del cociente** o **de la raíz** a la serie de los valores absolutos. Por ejemplo, en $\displaystyle\sum_{n=0}^{\infty} \frac{x^n}{n!}$ se tiene $\dfrac{|c_{n+1}|}{|c_n|} = \dfrac{1}{n+1} \to 0$, por lo que $R = +\infty$ y la serie **converge** para *todo* $x \in \mathbb{R}$.
:::

:::esempio{titolo="Estudio de los extremos"}
$\displaystyle\sum_{n=1}^{\infty} \frac{x^n}{n}$. Puesto que $\dfrac{|c_{n+1}|}{|c_n|} = \dfrac{n}{n+1} \to 1$, el radio es $R = 1$ y la serie converge absolutamente en $(-1, 1)$. En $x = 1$ la serie es la armónica, que **diverge**. En $x = -1$ la serie es $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$, que **converge** por el **criterio de Leibniz**. El conjunto de convergencia es $[-1, 1)$.

::grafico{f="-log(1-x)+0*sqrt(x+1);x+x^2/2+x^3/3+x^4/4+x^5/5" asintoti="x=1" punti="-1,-0.6931,pieno" xmin=-1.8 xmax=1.6 ymin=-1.5 ymax=4 titolo="A partir de la serie de $\ln(1 + x)$, al tomar $-x$ en lugar de $x$, se obtiene que la suma de $\sum \dfrac{x^n}{n}$ es $-\ln(1 - x)$ (en color), definida en el conjunto de convergencia $[-1, 1)$. La línea discontinua representa la suma parcial hasta $\dfrac{x^5}{5}$"}

:::

:::teorema{#serie-di-taylor titolo="Series de Taylor elementales"}
Para todo $x \in \mathbb{R}$ se tiene
$$
e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}, \qquad
\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n\, x^{2n+1}}{(2n+1)!}, \qquad
\cos x = \sum_{n=0}^{\infty} \frac{(-1)^n\, x^{2n}}{(2n)!} .
$$
Para $|x| < 1$ se tiene
$$
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n , \qquad
\ln(1 + x) = \sum_{n=1}^{\infty} \frac{(-1)^{n+1}\, x^n}{n} \quad (\text{válida también en } x = 1).
$$
Estas igualdades se deducen de la **fórmula de Taylor con resto**, estudiada en el capítulo sobre derivadas, y aquí se dan por supuestas. Permiten calcular **sumas exactas** de series numéricas por sustitución. Con $x = 1$ en la primera se obtiene $\displaystyle\sum_{n=0}^{\infty} \frac{1}{n!} = e$ y con $x = 1$ en la última, $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$.

::grafico{f="sin(x);x-x^3/6;x-x^3/6+x^5/120-x^7/5040" xmin=-6.5 xmax=6.5 ymin=-2 ymax=2 titolo="$y = \sin x$ (en color) y las sumas parciales de su serie hasta $x^3$ (línea discontinua) y hasta $x^7$ (en rojo). Al tomar más términos, la gráfica de la suma parcial se mantiene cerca de la del seno en un intervalo más amplio"}

:::
