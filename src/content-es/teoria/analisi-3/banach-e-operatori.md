---
titolo: "Espacios de Banach y operadores lineales"
sommario: "Completitud, normas de operadores, espacio dual, punto fijo, teorema de Baire, acotación uniforme, aplicación abierta, teorema de Hahn-Banach y compacidad."
---

## Espacios normados y completitud

:::definizione{#banach titolo="Espacio de Banach"}
Una norma en un espacio vectorial real o complejo es no negativa, solo se anula en el vector cero y satisface la homogeneidad absoluta y la desigualdad triangular. Una sucesión $(x_n)$ es de Cauchy si para todo $\varepsilon>0$ se cumple $\|x_n-x_m\|<\varepsilon$ para $n,m$ suficientemente grandes. Un espacio normado en el que converge toda sucesión de Cauchy es un **espacio de Banach**.

Los espacios $\mathbb R^d$, $L^p$ para $1\le p\le\infty$ y $C([a,b])$ con la norma del máximo son espacios de Banach. El espacio de los polinomios con la norma del máximo en $[0,1]$ no es completo. En efecto, las sumas parciales de la serie de Taylor de la exponencial forman una sucesión de Cauchy y convergen uniformemente a una función que no es un polinomio.
:::

:::esempio{titolo="Dos normas en el plano"}
En el plano, la norma euclídea de $(x,y)$ es su distancia al origen, mientras que la norma del máximo es el mayor de los valores absolutos de sus dos coordenadas. La bola unidad de la primera norma es el disco. Para la segunda, las condiciones $|x|\le1$ y $|y|\le1$ describen el cuadrado. El vector $(1,1)$ tiene norma del máximo igual a uno y norma euclídea $\sqrt{2}$. En general,
$$
\|(x,y)\|_\infty\le\|(x,y)\|_2\le\sqrt{2}\|(x,y)\|_\infty.
$$
Una sucesión de Cauchy respecto de una de las dos normas también lo es respecto de la otra, porque cada distancia está acotada por un múltiplo fijo de la otra. El hecho de que las dos constantes sean independientes de la sucesión permite trasladar la completitud de una norma a la otra.

::grafico{curve="cos(t),sin(t),0,6.283185" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" punti="1,1,pieno,P" uguale=1 xmin=-1.45 xmax=1.65 ymin=-1.45 ymax=1.55 titolo="El disco euclídeo está inscrito en el cuadrado de la norma del máximo"}
:::

:::esempio{titolo="Una sucesión de Cauchy cuyo límite queda fuera del espacio de los polinomios"}
Sea $p_n(x)=\sum_{k=0}^n \dfrac{x^k}{k!}$ en $[0,1]$. La diferencia entre dos sumas parciales está acotada en valor absoluto por la suma de los términos correspondientes de $\sum_k\dfrac{1}{k!}$, ya que $x^k\le1$ en todo el intervalo. La cota es válida simultáneamente en todos los puntos, por lo que las sumas parciales forman una sucesión de Cauchy en la norma uniforme. En el espacio más amplio $C([0,1])$, su límite es $e^x$. Si este límite fuera un polinomio de grado $d$, su derivada de orden $d+1$ sería idénticamente nula en el interior del intervalo, mientras que la de $e^x$ sigue siendo $e^x$. El ejemplo muestra por qué, antes de aplicar un teorema de existencia, hay que comprobar que el límite pertenece al espacio elegido.

::grafico{f="exp(x);1+x;1+x+x^2/2" xmin=0 xmax=1.1 ymin=-0.06 ymax=3.1 legenda="e^x;1+x;1+x+\dfrac{x^2}{2}" titolo="Las primeras aproximaciones polinómicas se acercan a $e^x$ en todo el intervalo $[0,1]$"}
:::

:::esempio{titolo="Truncamientos de una sucesión de cuadrado sumable"}
Sea $c_{00}$ el espacio de las sucesiones que solo tienen un número finito de coordenadas no nulas, con la norma de $\ell^2$. Para cada entero positivo $n$, consideremos el vector $x^{(n)}$ cuyas coordenadas son $2^{-k}$ para $1\le k\le n$ y cero para los índices siguientes. Si $m>n$, los dos vectores coinciden hasta la coordenada $n$, por lo que la distancia depende únicamente de la cola. En particular,
$$
\bigl\|x^{(m)}-x^{(n)}\bigr\|_2^2
=\sum_{k=n+1}^m 4^{-k}
\le\sum_{k=n+1}^{\infty}4^{-k}
=\frac{4^{-n}}3.
$$
La sucesión es de Cauchy. La norma de un vector es mayor o igual que el módulo de cada una de sus coordenadas. Por tanto, si existiera un límite en $c_{00}$, su coordenada de índice $k$ sería el límite de la coordenada correspondiente de los truncamientos y valdría $2^{-k}$. El vector así determinado pertenece a $\ell^2$ porque los cuadrados de sus coordenadas forman una serie geométrica convergente. Sin embargo, tiene infinitas coordenadas no nulas, por lo que la sucesión de Cauchy no converge en $c_{00}$. La misma estimación de la cola muestra que todo vector de $\ell^2$ es el límite de sus truncamientos, si se utiliza la convergencia de la serie de los cuadrados en lugar de la de la serie geométrica.
:::

## Operadores lineales continuos

::::teorema{#operatori titolo="Acotación y norma de un operador"}
Para un operador lineal $T:X\to Y$, la continuidad en cero, la continuidad en todo punto y la existencia de una constante $C$ tal que $\|Tx\|_Y\le C\|x\|_X$ son equivalentes. Su norma es
$$
\|T\|=\sup_{\|x\|\le1}\|Tx\|.
$$
Los operadores acotados forman el espacio $\mathcal L(X,Y)$, que es completo si $Y$ es un espacio de Banach. Para operadores que se pueden componer se cumple $\|ST\|\le\|S\|\|T\|$.

Para $Tf(x)=\int_0^x f(t)\,dt$ en $C([0,1])$, se tiene $|Tf(x)|\le x\|f\|_\infty$, por lo que $\|T\|\le1$. Con la función $f=1$ se alcanza la igualdad y se obtiene $\|T\|=1$.

:::dimostrazione
Por homogeneidad, la estimación local en un entorno de cero se extiende a todo el espacio. Si $T$ es continuo en cero, existe $\delta>0$ tal que $\|Tv\|_Y<1$ cuando $\|v\|_X<\delta$. Para todo $x\ne0$, el vector $v=\dfrac{\delta}{2\|x\|_X}x$ tiene norma $\dfrac{\delta}{2}$. Se deduce entonces que
$$
\begin{aligned}
\|Tx\|_Y
&=\frac{2\|x\|_X}{\delta}\|Tv\|_Y\\
&\le\frac{2}{\delta}\|x\|_X.
\end{aligned}
$$
Por linealidad, la estimación también es válida en cero. Recíprocamente, si se cumple una estimación global con constante $C$, entonces $\|Tx-Ty\|_Y=\|T(x-y)\|_Y\le C\|x-y\|_X$. De ahí se sigue la continuidad en todo punto y, en particular, en cero.

Toda constante admisible es mayor o igual que el supremo sobre la bola unidad. Para $x\ne0$, al aplicar la cota dada por ese supremo a $\dfrac{x}{\|x\|_X}$ y utilizar la homogeneidad, se recupera la estimación global. Por tanto, el supremo es la menor constante admisible.
:::
::::

:::esempio{titolo="Cota superior y función que la alcanza"}
Para un multiplicador continuo $m$ en $[0,1]$, el operador $Tf=mf$ satisface $\|Tf\|_\infty\le\|m\|_\infty\|f\|_\infty$. Para hallar la norma se necesita también una cota inferior. Con $f=1$ se obtiene exactamente $Tf=m$, por lo que $\|T\|=\|m\|_\infty$. Para $m(x)=x(1-x)$, al completar el cuadrado se obtiene
$$
x(1-x)=\frac{1}{4}-\left(x-\frac{1}{2}\right)^2.
$$
El máximo es $\dfrac{1}{4}$ y se alcanza en el interior del intervalo. Si solo se probaran los valores en los extremos, se obtendría cero y no se detectaría la amplificación que produce el operador.

::grafico{f="x*(1-x)" punti="0.5,0.25,pieno,M" segmenti="0.5,0,0.5,0.25" xmin=0 xmax=1 ymin=-0.04 ymax=0.33 titolo="Para el multiplicador $x(1-x)$, la norma es la ordenada del punto máximo"}
:::

:::osservazione
Para entender la completitud de $\mathcal L(X,Y)$, consideremos una sucesión de operadores $(T_n)$ que sea de Cauchy en la norma de operador. Para cada $x$ fijo, la estimación $\|(T_n-T_m)x\|\le\|T_n-T_m\|\|x\|$ implica que $(T_nx)$ es de Cauchy en $Y$. Se define entonces $Tx$ como su límite. El límite respeta las combinaciones lineales porque todos los $T_n$ las respetan. La estimación válida para todo $m$ suficientemente grande se conserva al pasar al límite en $m$, con la misma constante para cada $x$ de la bola unidad. Para todo $\varepsilon>0$ y todo $n$ suficientemente grande se tiene $\|(T-T_n)x\|\le\varepsilon\|x\|$. Para uno de estos índices, $\|Tx\|\le(\|T_n\|+\varepsilon)\|x\|$, por lo que $T$ es acotado. De la misma estimación se deducen $\|T-T_n\|\le\varepsilon$ y la convergencia en norma. La completitud que se requiere en este paso es la del codominio $Y$.
:::

:::esempio{titolo="Norma de una matriz inducida por la norma del máximo"}
En el plano con la norma del máximo, consideremos $T(x,y)=(2x-y,x+y)$. Si las coordenadas del vector inicial tienen módulo a lo sumo uno, la primera coordenada de su imagen tiene módulo a lo sumo tres y la segunda, a lo sumo dos. Por tanto, la norma de la imagen de cualquier vector de la bola unidad es a lo sumo tres. Para $(x,y)=(1,-1)$, la primera coordenada de la imagen vale tres y la segunda vale cero. Como el vector inicial tiene norma uno, se obtiene $\|T\|=3$.

El mismo cálculo da la norma de una matriz real cuando tanto el dominio como el codominio están dotados de la norma del máximo. En cada fila se suman los valores absolutos de los coeficientes, porque cada coordenada del vector inicial puede tener módulo uno. El máximo de las sumas por filas es una cota superior válida para todas las imágenes de los vectores de la bola unidad. Para la fila en la que se alcanza el máximo, se eligen las coordenadas del vector inicial con los signos de los coeficientes respectivos. Todos los productos de esa fila son entonces no negativos, por lo que la coordenada correspondiente de la imagen alcanza exactamente la cota superior.
:::

## Funcionales y espacio dual

:::definizione{#duale titolo="Espacio dual"}
El **dual** $X^*$ es el espacio de los funcionales lineales continuos $\ell:X\to\mathbb K$, con la norma $\|\ell\|=\sup_{\|x\|\le1}|\ell(x)|$. Siempre es un espacio de Banach. El funcional $\ell(f)=f(t_0)$ en $C([0,1])$ tiene norma $1$. En $L^p$, donde se identifican las funciones que coinciden casi en todas partes, la evaluación puntual no está bien definida en general.

Para $\ell(f)=\int_0^1f(t)g(t)\,dt$ y $g\in L^q$, con exponentes conjugados, la desigualdad de Hölder da $|\ell(f)|\le\|f\|_p\|g\|_q$. En el caso real, si $1<p<\infty$, la igualdad se alcanza con una función proporcional a $\operatorname{sgn}(g)|g|^{q-1}$, por lo que $\|\ell\|=\|g\|_q$.
:::

:::esempio{titolo="Evaluaciones con coeficientes de signos opuestos"}
En $C([0,1])$, sea $\ell(f)=f(0)-f(1)$. La desigualdad triangular da $|\ell(f)|\le2\|f\|_\infty$. Una función constante toma el mismo valor en ambos extremos, por lo que en este caso el funcional vale cero. Se puede alcanzar la cota eligiendo $f(x)=1-2x$, que toma valores entre $-1$ y $1$ y satisface $f(0)=1$, $f(1)=-1$. Por tanto, $\|\ell\|=2$. El signo que precede a cada evaluación determina qué valor debe tomar la función de prueba en el punto correspondiente.

::grafico{linee="0,1 1,-1" punti="0,1,pieno;1,-1,pieno" segmenti="0,1,1,1;0,-1,1,-1" xmin=-0.12 xmax=1.2 ymin=-1.35 ymax=1.35 titolo="La función $1-2x$ pertenece a la bola unidad y alcanza el máximo de $f(0)-f(1)$"}
:::

:::esempio{titolo="Norma de un funcional integral en dos espacios"}
Consideremos $\ell(f)=\int_0^1 t f(t)\,dt$. En $L^2([0,1])$, la desigualdad de Cauchy-Schwarz da una cota superior que depende de la norma cuadrática del peso $t$. En $C([0,1])$ con la norma uniforme, en cambio, se puede acotar $|f(t)|$ por la norma de la función en todo el intervalo. Se obtienen así las estimaciones
$$
|\ell(f)|\le \frac{\|f\|_2}{\sqrt{3}},
\qquad
|\ell(f)|\le \frac{\|f\|_\infty}{2},
$$
cada una en su espacio respectivo. Para la primera se toma $f(t)=\sqrt{3}\,t$, que tiene norma cuadrática uno y para la cual $\ell(f)=\dfrac{1}{\sqrt{3}}$. Para la segunda se toma $f=1$, que tiene norma uniforme uno y da $\ell(f)=\dfrac{1}{2}$. Por tanto, los dos valores son las normas exactas del funcional en los respectivos espacios. Los vectores de prueba son distintos porque, en el primer caso, la igualdad exige que la función sea proporcional al peso, mientras que en el segundo la función de norma uno puede alcanzar su máximo en todos los puntos donde el peso es positivo.
:::

## Contracciones y serie de Neumann

::::teorema{#punto-fisso titolo="Teorema del punto fijo de Banach"}
Sea $X$ un espacio métrico completo no vacío y sea $T:X\to X$ una contracción, es decir, $d(Tx,Ty)\le qd(x,y)$ con $0\le q<1$. Existe un único punto fijo $x_*$ y las iteraciones $x_{n+1}=Tx_n$ convergen a él. Se cumple
$$
d(x_n,x_*)\le\frac{q^n}{1-q}d(x_1,x_0).
$$

:::dimostrazione
Para aplicar la completitud de $X$, se acotan los incrementos entre iteraciones sucesivas. Para todo $k\ge0$, la propiedad de contracción da $d(x_{k+1},x_k)\le q^k d(x_1,x_0)$. Para $m>n$ se deduce que
$$
\begin{aligned}
d(x_m,x_n)
&\le\sum_{k=n}^{m-1} d(x_{k+1},x_k)\\
&\le d(x_1,x_0)\sum_{k=n}^{m-1}q^k\\
&\le\frac{q^n}{1-q}d(x_1,x_0).
\end{aligned}
$$
Como $0\le q<1$, la cota superior tiende a cero al crecer $n$ y la sucesión es de Cauchy. Sea $x_*$ su límite en $X$. La contracción es continua, por lo que $x_{n+1}=Tx_n$ también converge a $Tx_*$. Por la unicidad del límite, $Tx_*=x_*$. Si $y_*$ es otro punto fijo, se obtiene $(1-q)d(x_*,y_*)\le0$. La distancia es, por tanto, nula y los dos puntos coinciden. Por último, la estimación del enunciado se obtiene haciendo tender $m$ a infinito en la cota superior de $d(x_m,x_n)$.
:::
::::

::::teorema{#neumann titolo="Serie de Neumann"}
Si $A\in\mathcal L(X)$, $X$ es un espacio de Banach y $\|A\|<1$, entonces
$$
(I-A)^{-1}=\sum_{n=0}^{\infty}A^n,\qquad
\|(I-A)^{-1}\|\le\frac{1}{1-\|A\|}.
$$
La suma aplicada a $b$ resuelve $x=Ax+b$. Por ejemplo, si $A=\dfrac{1}{2} I$, la solución es $2b$.

:::dimostrazione
Se construye el inverso como límite en norma de las sumas parciales $S_N=\sum_{j=0}^{N}A^j$. De la desigualdad para la norma del producto se obtiene $\|A^j\|\le\|A\|^j$ y, para $M>N$,
$$
\begin{aligned}
\|S_M-S_N\|&\le\sum_{j=N+1}^M\|A\|^j\\
&\le\frac{\|A\|^{N+1}}{1-\|A\|}.
\end{aligned}
$$
La cota superior tiende a cero porque $\|A\|<1$, de modo que las sumas parciales forman una sucesión de Cauchy. El espacio $\mathcal L(X)$ es completo porque $X$ es un espacio de Banach, por lo que existe el límite $S$. Las identidades
$$
(I-A)S_N=S_N(I-A)=I-A^{N+1}
$$
se deducen al cancelar los términos de grado uno a $N$. El producto por $I-A$ es continuo en norma y $\|A^{N+1}\|\le\|A\|^{N+1}\to0$. Al pasar al límite se obtiene $(I-A)S=S(I-A)=I$. Por último, la estimación $\|S_N\|\le\sum_{j=0}^{N}\|A\|^j$ se conserva al pasar al límite y proporciona la cota superior para la norma del inverso.
:::
::::

:::esempio{titolo="Iteración, error e invariancia del intervalo"}
Para $T(x)=1+\dfrac{x}{2}$ se puede trabajar en el intervalo cerrado $[0,3]$. Las imágenes están entre $1$ y $\dfrac{5}{2}$, por lo que cada iteración permanece en el espacio en el que se aplica el teorema. El punto fijo satisface $x=1+\dfrac{x}{2}$ y vale $2$. Con $x_0=0$, las tres primeras iteraciones son $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$. Al restar $2$ en la relación de recurrencia se obtiene $x_{n+1}-2=\dfrac{1}{2}(x_n-2)$. En este caso el error exacto es $2^{1-n}$. Si se desconociera el punto fijo, se utilizaría $d(x_n,x_*)\le \dfrac{q}{1-q}d(x_n,x_{n-1})$ como criterio práctico de parada, ya que la distancia al siguiente término es a lo sumo $q$ veces el último incremento observado.

::grafico{f="x;1+x/2" linee="0,0 0,1 1,1 1,1.5 1.5,1.5 1.5,1.75 1.75,1.75" punti="2,2,pieno,P" uguale=1 xmin=-0.2 xmax=2.6 ymin=-0.2 ymax=2.6 titolo="En cada paso se lee $T(x_n)$ en la recta y se vuelve a la diagonal para obtener $x_{n+1}$"}
:::

:::esempio{titolo="Magnitud del resto de la serie de Neumann"}
Para $A=\dfrac{1}{2} I$, las sumas parciales $\sum_{j=0}^N A^j$ son múltiplos de la identidad con coeficientes $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$, y tienden a $2I$. En general, $\|A^j\|\le\|A\|^j$, por lo que la norma de la cola a partir del término siguiente al de orden $N$ es a lo sumo $\dfrac{\|A\|^{N+1}}{1-\|A\|}$. Esta es una estimación del error al aproximar el inverso como operador. Cuando se aplica el inverso a $b$ para resolver $x=Ax+b$, el error en la solución está acotado por la misma cota de la cola multiplicada por $\|b\|$. El resto puede ser menor si se anulan ciertas potencias de $A$.

::grafico{punti="0,1,pieno;1,1.5,pieno;2,1.75,pieno;3,1.875,pieno;4,1.9375,pieno" asintoti="y=2" nomi="N,s" xmin=-0.4 xmax=4.8 ymin=-0.06 ymax=2.25 titolo="Las sumas parciales escalares para $A=\dfrac{1}{2}I$ convergen a $2$"}
:::

:::esempio{titolo="Potencias de un operador integral y convergencia de la serie"}
En $C([0,1])$ con la norma uniforme, sea $Af(x)=\int_0^x f(t)\,dt$. La norma de $A$ es uno. Para estimar las potencias, se denota por $A^n$ la composición de $A$ consigo mismo $n$ veces. Se parte de $|Af(x)|\le x\|f\|_\infty$. Si la potencia de orden $n$ satisface la primera desigualdad, la de orden siguiente se estima integrando, de modo que
$$
|A^n f(x)|\le\frac{x^n}{n!}\|f\|_\infty,
\qquad
|A^{n+1} f(x)|
\le\int_0^x\frac{t^n}{n!}\|f\|_\infty\,dt
=\frac{x^{n+1}}{(n+1)!}\|f\|_\infty.
$$
Con la función constante uno se alcanza la igualdad en cada paso. En particular, tomando $x=1$ se deduce que $\|A^n\|=\dfrac{1}{n!}$. La serie de las normas converge y el espacio de operadores es completo, por lo que las sumas parciales convergen en la norma de operador. El producto de cada suma parcial por $I-A$ es $I-A^{N+1}$. Al pasar al límite se obtiene $I$, tanto si se multiplica por la derecha como por la izquierda, de modo que la suma es el inverso. Al aplicarlo a la función constante uno se obtiene la solución $u(x)=\sum_{n=0}^\infty\dfrac{x^n}{n!}=e^x$ de $u=1+Au$. La estimación de cada potencia explica la convergencia incluso cuando la norma de $A$ es igual a uno.
:::

## Teorema de Baire y acotación uniforme

::::teorema{#baire titolo="Teorema de Baire y principio de acotación uniforme"}
En un espacio métrico completo, toda unión numerable de conjuntos cerrados con interior vacío tiene interior vacío. Este es el teorema de Baire.

Si $X$ es un espacio de Banach, $Y$ es un espacio normado y la familia $(T_\alpha)\subset\mathcal L(X,Y)$ está puntualmente acotada, es decir, $\sup_\alpha\|T_\alpha x\|<\infty$ para cada $x$, entonces $\sup_\alpha\|T_\alpha\|<\infty$. Este es el principio de **acotación uniforme**. Se aplica el teorema de Baire a los cerrados $E_n=\{x:\sup_\alpha\|T_\alpha x\|\le n\}$. Uno de ellos contiene una bola y, por linealidad, se obtiene una cota en toda la bola unidad.

Toda sucesión débilmente convergente $(x_n)$ está acotada en norma. En efecto, por la convergencia débil, las evaluaciones $J(x_n)$, definidas por $J(x_n)(\ell)=\ell(x_n)$ en el dual $X^*$, están puntualmente acotadas. El principio se aplica al espacio de Banach $X^*$ y proporciona una cota uniforme para $\|J(x_n)\|$. Por el teorema de Hahn-Banach, esta norma coincide con $\|x_n\|$. La acotación puntual de los operadores es una condición sobre cada vector fijo, distinta de la acotación uniforme en la bola unidad.

:::dimostrazione
Para demostrar el teorema de Baire se construye, en un abierto no vacío $U$, un punto que no pertenece a ninguno de los cerrados $F_n$ de interior vacío. Se elige una bola cerrada $B_1$ de radio positivo a lo sumo $\dfrac{1}{2}$, contenida en $U\setminus F_1$. Una vez elegida $B_n$, su interior contiene el centro y, por tanto, no es vacío. Como $F_{n+1}$ tiene interior vacío, el interior de $B_n$ contiene un abierto no vacío disjunto de $F_{n+1}$. Dentro de este abierto se elige una bola cerrada $B_{n+1}$ de radio a lo sumo $2^{-(n+1)}$. Los centros forman una sucesión de Cauchy porque todos los de índice mayor o igual que $n$ pertenecen a $B_n$, cuyo diámetro tiende a cero. Por completitud, convergen a un punto $x$ que pertenece a cada bola $B_n$ por ser esta cerrada. Por tanto, $x\in U$ y $x\notin F_n$ para todo $n$.

Para demostrar el principio de acotación uniforme se aplica el teorema de Baire a los cerrados $E_n$. Cada $E_n$ es cerrado porque es la intersección de los cerrados $\{x:\|T_\alpha x\|\le n\}$. La acotación puntual implica $\bigcup_{n\ge1}E_n=X$, por lo que al menos uno de los $E_n$ tiene interior no vacío. Sea $B(x_0,r)\subseteq E_n$. Si $\|h\|<r$, los dos puntos $x_0$ y $x_0+h$ pertenecen a $E_n$, de modo que
$$
\begin{aligned}
\|T_\alpha h\|
&\le\|T_\alpha(x_0+h)\|+\|T_\alpha x_0\|\\
&\le2n .
\end{aligned}
$$
Para cada vector $u$ de norma uno, $h=\dfrac{r}{2}u$ satisface $\|h\|<r$. Por linealidad, $\|T_\alpha u\|\le\dfrac{4n}{r}$, con una constante que es válida para todo índice $\alpha$ y para todo vector unitario. Por tanto, $\sup_\alpha\|T_\alpha\|\le\dfrac{4n}{r}$.

::grafico{uguale=1 curve="1.7*cos(t),1.7*sin(t),0,6.283185;0.55+0.95*cos(t),0.95*sin(t),0,6.283185;0.82+0.45*cos(t),0.45*sin(t),0,6.283185" punti="0,0,pieno;0.55,0,pieno;0.82,0,pieno" xmin=-2 xmax=2 ymin=-1.95 ymax=1.95 titolo="Tres bolas cerradas encajadas. Cada centro pertenece a todas las bolas elegidas anteriormente"}
:::
::::

:::osservazione
Sea $(T_n)$ una sucesión de operadores lineales continuos de un espacio de Banach $X$ en un espacio normado $Y$. Si $T_nx$ converge en $Y$ para cada $x\in X$, entonces, para cada vector, las imágenes forman una sucesión acotada. El principio de acotación uniforme proporciona una constante común $M$ tal que $\|T_nx\|\le M\|x\|$ para todo $n$. Al pasar al límite se obtiene $\|Tx\|\le M\|x\|$, donde $Tx$ es el límite de las imágenes. La linealidad se conserva al pasar al límite en las sumas y en los productos por escalares. Por tanto, el operador límite es lineal y continuo.
:::

:::attenzione
La convergencia de $T_nx$ para cada $x$ puede darse incluso cuando la distancia en norma entre operadores permanece constante. En $\ell^2$, sea $P_n$ el truncamiento a las primeras $n$ coordenadas. Para cada $x$ fijo se tiene
$$
\|x-P_nx\|_2^2=\sum_{k=n+1}^{\infty}|x_k|^2\longrightarrow0,
$$
porque la serie de los cuadrados converge. En cambio, el vector unitario $e_{n+1}$, cuya única coordenada no nula es la de índice $n+1$ y vale uno, tiene imagen nula por $P_n$. Su imagen por $I-P_n$ sigue teniendo norma uno. Como quedarse solo con la cola no aumenta la norma, se concluye que $\|I-P_n\|=1$ para todo $n$. El vector para el que se alcanza este error cambia con $n$, mientras que en la convergencia puntual se considera siempre el mismo vector.
:::

## Aplicación abierta, gráfica cerrada y teorema de Hahn-Banach

:::teorema{#teoremi-banach titolo="Aplicación abierta y gráfica cerrada"}
Todo operador lineal continuo y sobreyectivo entre espacios de Banach es abierto. Por tanto, si también es inyectivo, su inverso es continuo. Un operador lineal $T:X\to Y$, definido en todo un espacio de Banach $X$ y con valores en un espacio de Banach $Y$, es continuo si y solo si su gráfica es cerrada en $X\times Y$. Ambos resultados se deducen del teorema de Baire.

Es necesario verificar las hipótesis relativas a la completitud y al dominio del operador. El operador de derivación $D:C^1([0,1])\to C([0,1])$ es acotado respecto de la norma $\|f\|_\infty+\|f'\|_\infty$, pero deja de serlo si en el dominio solo se utiliza $\|f\|_\infty$. En efecto, para $f_n(x)=\sin(nx)$ se tiene $\|f_n\|_\infty\le1$ y $\|f_n'\|_\infty=n$.
:::

:::teorema{#hahn-banach titolo="Teorema de extensión de Hahn-Banach"}
Si $M$ es un subespacio de un espacio normado $X$ y $\ell:M\to\mathbb K$ es lineal y continuo, existe una extensión continua $\widetilde\ell:X\to\mathbb K$ con la misma norma. En particular, para todo $x\ne0$ existe $\ell\in X^*$ tal que $\|\ell\|=1$ y $\ell(x)=\|x\|$.

Se parte del subespacio generado por $x$, en el que se define $\ell(\alpha x)=\alpha\|x\|$, y se aplica el teorema. Por tanto, los funcionales continuos separan los puntos del espacio.
:::

:::attenzione
Consideremos la misma familia $C^1([0,1])$ con dos normas. El espacio con la norma $\|f\|_\infty+\|f'\|_\infty$ es completo. En efecto, una sucesión de Cauchy da lugar a dos límites uniformes $f$ y $g$, el de las funciones y el de sus derivadas, respectivamente. La identidad $f_n(x)-f_n(0)=\int_0^x f_n'(t)\,dt$ se conserva al pasar al límite, de modo que $f'=g$. Con la norma uniforme únicamente, el espacio es incompleto, como se comprueba al aproximar $|x-\dfrac{1}{2}|$ mediante $\sqrt{(x-\dfrac{1}{2})^2+n^{-2}}$. La identidad del primer espacio en el segundo es continua y biyectiva, pero su inversa no es acotada, pues $\sin(nx)$ tiene norma uniforme a lo sumo uno y su norma en el primer espacio es al menos $n$. El teorema del inverso continuo exige que el codominio también sea completo.
:::

:::esempio{titolo="Proyección de una bola abierta"}
La proyección $P(x,y)=x$ es una aplicación continua y sobreyectiva de $\mathbb R^2$ en $\mathbb R$. La imagen de la bola unidad abierta euclídea es $(-1,1)$. En efecto, si $x^2+y^2<1$, entonces $|x|<1$, y para cada $|x|<1$ el punto $(x,0)$ es una preimagen en la bola. En general, el teorema de la aplicación abierta garantiza que la imagen de la bola unidad contiene un entorno de cero. Cuando el operador es además inyectivo, esta inclusión equivale a una cota de la norma de la preimagen en función de la norma del dato y, por tanto, a la continuidad del inverso. Para la gráfica cerrada se trabaja en el espacio producto. Si $x_n\to x$ y $Tx_n\to y$, la condición que se debe verificar es $y=Tx$.

::grafico{curve="cos(t),sin(t),0,6.283185" linee="-1,0 1,0" punti="-1,0,vuoto;1,0,vuoto;0.55,0,pieno" segmenti="0.55,0,0.55,0.75" uguale=1 xmin=-1.45 xmax=1.55 ymin=-1.25 ymax=1.25 titolo="La proyección horizontal del disco abierto es el intervalo abierto $(-1,1)$"}
:::

:::esempio{titolo="Un funcional de norma uno sobre la diagonal"}
En $\mathbb R^2$ con la norma euclídea, sea $u=\dfrac{(1,1)}{\sqrt2}$ y sea $M$ la recta generada por $u$. En $M$ se define el funcional $\ell(tu)=t$, que tiene norma uno. Una extensión es $\widetilde\ell(x,y)=\dfrac{x+y}{\sqrt2}$. En efecto, la desigualdad de Cauchy-Schwarz da $|\widetilde\ell(v)|\le\|v\|_2$ y se alcanza la igualdad en $v=u$. La recta de nivel $\widetilde\ell(v)=1$ toca la bola unidad precisamente en $u$. El cálculo utiliza el producto escalar del plano. El teorema de Hahn-Banach garantiza la existencia de una extensión que conserva la norma incluso cuando esta no proviene de un producto escalar.

::grafico{curve="cos(t),sin(t),0,6.283185" f="x;sqrt(2)-x" vettori="0,0,0.707107,0.707107,u" uguale=1 xmin=-1.25 xmax=1.8 ymin=-1.25 ymax=1.8 titolo="La recta de nivel $x+y=\sqrt2$ es tangente a la circunferencia unidad en el extremo del vector $u$"}
:::

:::osservazione
Para deducir el criterio de la gráfica cerrada a partir del teorema de la aplicación abierta, se considera la gráfica $G=\{(x,Tx):x\in X\}$ con la norma del producto $\|(x,y)\|=\|x\|_X+\|y\|_Y$. El producto es completo porque toda sucesión de Cauchy en él lo es en ambas coordenadas. Si $G$ es cerrada, entonces $G$ también es completa. La proyección $P:G\to X$ dada por $P(x,Tx)=x$ es continua, ya que la norma de la primera coordenada es a lo sumo la del par. Es biyectiva porque a cada $x$ le corresponde exactamente un punto de la gráfica. El teorema de la aplicación abierta implica entonces la continuidad de $P^{-1}$. La estimación de la inversa permite acotar $\|x\|_X+\|Tx\|_Y$ por un múltiplo de $\|x\|_X$, por lo que $T$ es continuo. Para la implicación recíproca, si los pares $(x_n,Tx_n)$ convergen a $(x,y)$ y $T$ es continuo, entonces $Tx_n$ también converge a $Tx$. Por la unicidad del límite se tiene $y=Tx$ y el par pertenece a la gráfica.
:::

:::esempio{titolo="Extensiones distintas con la misma norma"}
En $\mathbb R^2$ con la norma $\|(x,y)\|_1=|x|+|y|$, consideremos el funcional $\ell(x,0)=x$ sobre el eje horizontal. Toda extensión lineal es de la forma $\widetilde\ell_a(x,y)=x+ay$, donde $a$ es el valor asignado al vector $(0,1)$. Se tiene
$$
|x+ay|\le\max(1,|a|)(|x|+|y|).
$$
Con el vector $(1,0)$ se obtiene un valor absoluto igual a uno y con el vector $(0,1)$, un valor absoluto igual a $|a|$. Ambos son unitarios, por lo que la norma de la extensión es exactamente $\max(1,|a|)$. La norma original es uno y se conserva para todo $a\in[-1,1]$. Así, en este ejemplo, la condición sobre la norma permite elegir el valor que la extensión toma en el segundo vector de la base canónica dentro del intervalo indicado.
:::

## Operadores compactos y teorema de Arzelà-Ascoli

:::definizione{#compatti titolo="Compacidad y criterio de Arzelà-Ascoli"}
Un operador lineal es **compacto** si transforma conjuntos acotados en conjuntos relativamente compactos. De forma equivalente, de las imágenes de toda sucesión acotada se puede extraer una subsucesión convergente. Los operadores acotados de rango finito son compactos. La identidad en un espacio de Banach de dimensión infinita no es compacta.

Si $K$ es un espacio métrico compacto, una familia en $C(K)$ es relativamente compacta en la norma uniforme si y solo si es equicontinua y está puntualmente acotada. Este es el teorema de **Arzelà-Ascoli**. El operador $Tf(x)=\int_0^x f(t)\,dt$ transforma la bola unidad en una familia de funciones uniformemente acotadas y con constante de Lipschitz a lo sumo $1$, por lo que es compacto. En $\ell^2$, un operador diagonal $(x_n)\mapsto(a_nx_n)$ es compacto si y solo si $a_n\to0$, pues en ese caso se aproxima en norma mediante truncamientos de rango finito.
:::


:::esempio{titolo="La acotación uniforme y la equicontinuidad se comprueban por separado"}
La familia $f_n(x)=x^n$ en $[0,1]$ está uniformemente acotada por uno. Si fuera relativamente compacta, tendría una subsucesión uniformemente convergente. Todas las subsucesiones tienen el mismo límite puntual, que vale cero para $x<1$ y uno en $x=1$. Ese límite es discontinuo, mientras que el límite uniforme de funciones continuas es continuo. Por tanto, la familia no es relativamente compacta. También se puede identificar el punto en el que falla la equicontinuidad. Para $x_n=2^{-\dfrac{1}{n}}$, se tiene $x_n\to1$, pero $|f_n(1)-f_n(x_n)|=\dfrac{1}{2}$ para todo $n$.

::grafico{f="x;x^4;x^12" xmin=0 xmax=1 ymin=-0.12 ymax=1.14 titolo="Las funciones $x$, $x^4$ y $x^{12}$ siguen acotadas por uno, pero la pendiente cerca de $1$ es cada vez mayor"}
:::

::::teorema{#diagonali-compatti titolo="Criterio para operadores diagonales"}
Sea $(a_n)$ una sucesión acotada de escalares y sea $D:\ell^2\to\ell^2$ el operador definido por $(Dx)_n=a_nx_n$. El operador $D$ es compacto si y solo si $a_n\to0$. Por ejemplo, el coeficiente $a_n=\dfrac{1}{n}$ da un operador compacto de norma uno.

:::dimostrazione
Para demostrar la suficiencia se aproxima $D$ mediante los truncamientos $D_N$, que conservan las primeras $N$ coordenadas de $Dx$. Cada $D_N$ es acotado y de rango finito, por lo que es compacto. Para todo $x\in\ell^2$ se tiene
$$
\|(D-D_N)x\|_2^2
=\sum_{n>N}|a_n|^2|x_n|^2
\le\left(\sup_{n>N}|a_n|\right)^2\|x\|_2^2.
$$
Para $n>N$ también se tiene $\|(D-D_N)e_n\|_2=|a_n|$. Como los vectores $e_n$ son unitarios, las dos estimaciones dan $\|D-D_N\|=\sup_{n>N}|a_n|$. Si $a_n\to0$, el resto tiende a cero en norma. La imagen de la bola unidad por $D$ es totalmente acotada porque, para cada radio, se puede utilizar un recubrimiento finito de la imagen por un operador $D_N$ suficientemente próximo. El codominio $\ell^2$ es completo, de modo que la clausura de esa imagen es compacta.

Para demostrar la necesidad, si los coeficientes no tienden a cero, existen $\varepsilon>0$ e índices distintos $n_k$ tales que $|a_{n_k}|\ge\varepsilon$. Las imágenes de dos vectores distintos de la base canónica correspondientes a esos índices tienen sus coordenadas no nulas en posiciones diferentes, por lo que
$$
\|De_{n_k}-De_{n_j}\|_2
=\sqrt{|a_{n_k}|^2+|a_{n_j}|^2}
\ge\sqrt2\,\varepsilon\qquad(k\ne j).
$$
Las imágenes no tienen subsucesiones de Cauchy, aunque los vectores de partida sean unitarios. Esto excluye la compacidad.
:::
::::

:::esempio{titolo="Aproximación de un operador integral mediante operadores de rango finito"}
Consideremos de nuevo $Tf(x)=\int_0^x f(t)\,dt$ en $C([0,1])$. Para un entero $N\ge1$, elijamos los nodos $t_j=\dfrac{j}{N}$, con $0\le j\le N$, y definamos $T_N f$ como la función lineal a trozos que toma en los nodos los mismos valores que $Tf$. El operador es lineal porque los valores en los nodos dependen linealmente de $f$. Las imágenes pertenecen al espacio de las funciones poligonales con esos nodos, que tiene dimensión finita. Además, en cada intervalo entre dos nodos, el valor interpolado es una combinación convexa de los dos valores en los extremos, por lo que $\|T_N f\|_\infty\le\|Tf\|_\infty$.

Para $g=Tf$ se tiene $|g(x)-g(y)|\le\|f\|_\infty|x-y|$. Si $x=t_j+\dfrac{\theta}{N}$, con $0\le\theta\le1$, entonces
$$
\begin{aligned}
|Tf(x)-T_N f(x)|
&\le (1-\theta)|g(x)-g(t_j)|+\theta|g(x)-g(t_{j+1})|\\[6pt]
&\le\frac{2\theta(1-\theta)}{N}\|f\|_\infty
\le\frac{\|f\|_\infty}{2N}.
\end{aligned}
$$
La estimación es uniforme tanto respecto del punto como respecto de la función de norma uno. Se deduce que $T_N$ converge a $T$ en la norma de operador. Cada $T_N$ es compacto porque es acotado y de rango finito. El límite en norma es compacto porque se puede recubrir la imagen de la bola con un número finito de bolas de radio arbitrariamente pequeño, utilizando el recubrimiento correspondiente a una aproximación suficientemente cercana. La completitud del codominio implica entonces que la clausura de la imagen es compacta.
:::
