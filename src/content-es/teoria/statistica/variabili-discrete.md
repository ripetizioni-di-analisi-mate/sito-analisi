---
titolo: "Variables aleatorias y distribuciones discretas"
sommario: "De la función de masa de probabilidad a la elección entre las distribuciones de Bernoulli, binomial, geométrica, de Poisson e hipergeométrica."
---

En los capítulos 3 y 4 calculamos la probabilidad de sucesos como «la pieza es defectuosa». En muchos problemas nos interesa un número que depende del resultado, como el número de piezas defectuosas de una muestra o el número de llamadas que recibe una centralita en una hora. Un número de este tipo se llama variable aleatoria. En este capítulo estudiaremos las variables que toman valores aislados, como los recuentos $0,1,2,\ldots$, y calcularemos para cada una de ellas la probabilidad de cada valor, la media y la dispersión en torno a la media.

Por ejemplo, cada pieza que produce una máquina es defectuosa con probabilidad $0{,}02$, independientemente de las demás, y en un control se examinan 100 piezas. La probabilidad de encontrar más de 4 piezas defectuosas se obtiene a partir de la distribución binomial y vale aproximadamente $0{,}05$. El número medio de piezas defectuosas es $100\cdot0{,}02=2$.

La esperanza y la varianza se calculan como la media y la varianza de los datos del capítulo 2, sustituyendo las frecuencias relativas por probabilidades. El capítulo 6 trata las variables que toman todos los valores de un intervalo, como la duración de un proceso. En el capítulo 7 se calculan probabilidades relativas a dos o más variables consideradas conjuntamente y se demuestran las reglas para las sumas que enunciamos aquí. La distribución binomial reaparece en el capítulo 8 porque la proporción de éxitos en una muestra es un recuento binomial dividido por el tamaño de la muestra. A partir de ahí interviene en las estimaciones y los contrastes de los capítulos 9 a 11.

## Valores posibles y función de masa de probabilidad

:::definizione{#variabile-discreta titolo="Variable aleatoria discreta"}
Se lanzan dos monedas. Los cuatro resultados cara-cara, cara-cruz, cruz-cara y cruz-cruz tienen probabilidad $\dfrac14$ cada uno. Al contar las caras, a cada resultado le corresponde un número, respectivamente $2$, $1$, $1$ y $0$.

Sea $\Omega$ el espacio muestral de un experimento, es decir, el conjunto de sus resultados (capítulo 3). Una **variable aleatoria** $X$ es una regla que asigna un número real a cada resultado de $\Omega$. La variable es **discreta** cuando los valores que toma con probabilidad positiva forman un conjunto finito o numerable y sus probabilidades suman $1$. Un conjunto numerable es un conjunto infinito cuyos elementos se pueden enumerar uno tras otro, como los números naturales $0,1,2,\ldots$ (capítulo 1).

El **soporte** discreto es el conjunto $S_X$ de los valores que tienen probabilidad estrictamente positiva. Para el número de caras se tiene $S_X=\{0,1,2\}$.

Dado un número $x$, se denota por $\{X=x\}$ el suceso formado por todos los resultados a los que $X$ asigna el valor $x$. En el ejemplo, $\{X=1\}$ contiene cara-cruz y cruz-cara, por lo que $P(X=1)=\dfrac14+\dfrac14=\dfrac12$.
:::

:::definizione{#massa titolo="Función de masa de probabilidad"}
Para el número $X$ de caras en dos lanzamientos se tiene $P(X=0)=\dfrac14$, $P(X=1)=\dfrac12$ y $P(X=2)=\dfrac14$. A partir de estas tres probabilidades se puede calcular cualquier otra probabilidad relativa a $X$. Por ejemplo, la probabilidad de obtener al menos una cara es $P(X=1)+P(X=2)=\dfrac34$.

La **función de masa de probabilidad** de $X$ asigna a cada número real $x$ la probabilidad $p_X(x)=P(X=x)$. Los valores $p_X(x)$ se llaman masas. Fuera del soporte, la masa es cero. En el ejemplo, $p_X(1{,}5)=0$. Las masas son no negativas y su suma en el soporte es $1$.

Dado un conjunto $A$ de valores, la probabilidad de que $X$ pertenezca a $A$ se obtiene sumando las masas de los valores de $A$.
$$
P(X\in A)=\sum_{x\in S_X\cap A}p_X(x).
$$
La fórmula es válida porque los sucesos $\{X=x\}$ correspondientes a valores distintos son disjuntos, por lo que sus probabilidades se suman.

La forma en que la probabilidad total $1$ se reparte entre los valores de $X$ se llama **ley** (o distribución) de $X$. Para una variable discreta, la ley viene dada por la función de masa de probabilidad. Las distribuciones más utilizadas tienen nombre propio y la notación $X\sim\ldots$, que se lee «$X$ sigue una distribución…», indica la distribución de $X$.
:::

:::esempio{titolo="Normalización de una distribución"}
El número $X$ de averías registradas por un contador toma los valores $0$, $1$ y $3$ con masas $c$, $3c$ y $4c$. Como estos son todos los valores posibles, la suma de las tres masas es $1$. Se obtiene
$$
c+3c+4c=1,\qquad c=\frac18.
$$
La constante es positiva, por lo que todas las masas son no negativas y la tabla define una función de masa de probabilidad. Al intervalo $(0,3]$ pertenecen $1$ y $3$, de modo que $P(0<X\le 3)=\dfrac38+\dfrac48=\dfrac78$. El extremo abierto excluye la masa en $0$ y el extremo cerrado incluye la masa en $3$.

::grafico{xmin=-0.7 xmax=3.8 ymin=-0.09 ymax=0.66 nomi="x,p_X(x)" legenda=0 linee="0,0 0,0.125;1,0 1,0.375;3,0 3,0.5" punti="0,0.125,pieno;1,0.375,pieno;3,0.5,pieno" etichette="0.16,0.17,⅛;1.16,0.42,⅜;3.13,0.545,½" titolo="Las masas en 1 y 3 contribuyen a la probabilidad del intervalo, mientras que la masa en 0 queda excluida."}
:::

:::attenzione
Una tabla de números que suman $1$ solo define una función de masa de probabilidad si todos los números son no negativos. Los números $-\dfrac14$, $\dfrac12$ y $\dfrac34$ suman $1$, pero el primero es negativo y, por tanto, no es una probabilidad.

Si las masas dependen de un parámetro, también se comprueba el signo de cada una. Las masas $\dfrac{1+c}{2}$ y $\dfrac{1-c}{2}$ suman $1$ para todo $c$, pero ambas son no negativas solo si $-1\le c\le1$.
:::

## Función de distribución y saltos

:::definizione{#ripartizione-discreta titolo="Función de distribución"}
Si $X$ es el número de caras en dos lanzamientos, la probabilidad de obtener a lo sumo una cara es $P(X\le1)=\dfrac14+\dfrac12=\dfrac34$. También se cumple $P(X\le1{,}5)=\dfrac34$, ya que entre $1$ y $1{,}5$ no hay valores posibles.

La **función de distribución** de $X$ es $F_X(t)=P(X\le t)$, donde $t$ es un umbral real cualquiera. Se obtiene sumando las masas de los valores que no superan el umbral. Además, para todo $a<b$, el suceso $\{X\le b\}$ es la unión de los dos sucesos disjuntos $\{X\le a\}$ y $\{a<X\le b\}$. Por tanto, la probabilidad de un intervalo es la diferencia entre dos valores de la función de distribución.
$$
F_X(t)=\sum_{\substack{x\in S_X\\x\le t}}p_X(x),
\qquad P(a<X\le b)=F_X(b)-F_X(a).
$$

La función es no decreciente porque, al aumentar $t$, se incorporan valores con masa no negativa. El valor de la función de distribución justo antes de $t$, es decir, su límite por la izquierda, se denota por $F_X(t^-)$ y es la probabilidad $P(X<t)$ de los valores estrictamente menores que $t$. Por tanto,
$$
p_X(t)=F_X(t)-F_X(t^-),
$$
es decir, la masa en $t$ es la altura del salto de la función de distribución en $t$. Así, a partir de la función de distribución se pueden recuperar todas las masas. De hecho, las tablas de las distribuciones más utilizadas recogen los valores de $F_X$.
:::

:::esempio{titolo="Interpretación de una función de distribución"}
Sea $X$ el número de solicitudes durante un breve periodo de observación, con masas $\dfrac14$, $\dfrac12$ y $\dfrac14$ en $0$, $1$ y $2$. La función de distribución vale $0$ antes de $0$, $\dfrac14$ entre $0$ incluido y $1$ excluido, $\dfrac34$ entre $1$ incluido y $2$ excluido y $1$ a partir de $2$. En particular, $F_X(1)=\dfrac34$ porque al llegar al valor $1$ ya se ha sumado su masa. En cambio, $F_X(1^-)=\dfrac14$. El salto entre los dos niveles es $\dfrac34-\dfrac14=\dfrac12$, que coincide con $P(X=1)$.

::grafico{linee="-1,0 0,0;0,0.25 1,0.25;1,0.75 2,0.75;2,1 3.2,1" punti="0,0,vuoto;0,0.25,pieno;1,0.25,vuoto;1,0.75,pieno;2,0.75,vuoto;2,1,pieno" xmin=-1 xmax=3.2 ymin=-0.15 ymax=1.2 nomi="t,F_X(t)" etichette="-0.25,0.25,¼;0.7,0.75,¾" legenda=0 titolo="Función de distribución con saltos en los valores 0, 1 y 2"}

La probabilidad $P(1<X\le 2)$ es $F_X(2)-F_X(1)=1-\dfrac34=\dfrac14$. Si se incluye el extremo inferior, se obtiene $P(1\le X\le 2)=F_X(2)-F_X(1^-)=1-\dfrac14=\dfrac34$. La diferencia entre los dos resultados es la masa en $1$.
:::

## Esperanza, varianza y transformaciones

:::definizione{#momenti titolo="Momentos de una variable discreta"}
Para el número $X$ de caras en dos lanzamientos, la media de los valores $0$, $1$, $2$ ponderados por sus probabilidades es
$$
0\cdot\frac14+1\cdot\frac12+2\cdot\frac14=1.
$$
Es la media ponderada del capítulo 2, en la que se han sustituido las frecuencias relativas por probabilidades.

La **esperanza** $E[X]$, también llamada valor esperado o media de $X$, es esta media ponderada.
$$
E[X]=\sum_{x\in S_X}x\,p_X(x).
$$
Cuando el soporte es infinito, la suma es una serie y la esperanza es finita si y solo si la serie converge absolutamente, es decir, si $\sum_{x\in S_X}|x|p_X(x)<\infty$. Si $X$ no toma valores negativos y la serie diverge, se escribe $E[X]=+\infty$.

Dada una función $g$, la esperanza de $g(X)$ se calcula a partir de la tabla de $X$ sustituyendo cada valor $x$ por $g(x)$,
$$
E[g(X)]=\sum_{x\in S_X}g(x)\,p_X(x),
$$
siempre que la suma converja absolutamente. Con $g(x)=x^2$ se obtiene $E[X^2]$. Para las dos monedas, $E[X^2]=0^2\cdot\dfrac14+1^2\cdot\dfrac12+2^2\cdot\dfrac14=\dfrac32$, que es distinto de $(E[X])^2=1$. El número $E[X^k]$ se llama momento de orden $k$. El primer momento es $E[X]$ y el segundo es $E[X^2]$.

Con $g(x)=a+bx$, la fórmula anterior da $E[a+bX]=a\sum_{x}p_X(x)+b\sum_{x}x\,p_X(x)=a+bE[X]$ porque las masas suman $1$. Además, para dos variables $X$ e $Y$ con esperanza finita,
$$
E[X+Y]=E[X]+E[Y],
$$
incluso cuando $X$ e $Y$ son dependientes. Este resultado se demuestra en el capítulo 7. Por ejemplo, para la suma de los resultados de dos dados se tiene $E[X+Y]=3{,}5+3{,}5=7$ porque la media de cada dado es $\dfrac{1+2+\cdots+6}{6}=3{,}5$. Esta propiedad se llama **linealidad** de la esperanza.

Sea $\mu=E[X]$. La letra griega $\mu$ se lee «mu». Las desviaciones de $X$ respecto a la media son $X-\mu$. Si $E[X^2]<\infty$, la **varianza** de $X$ es la media de los cuadrados de las desviaciones.
$$
\operatorname{Var}(X)=E[(X-\mu)^2]=E[X^2]-\mu^2.
$$
La segunda expresión se obtiene desarrollando el cuadrado, $(X-\mu)^2=X^2-2\mu X+\mu^2$, y aplicando la linealidad, lo que da $E[X^2]-2\mu E[X]+\mu^2=E[X^2]-\mu^2$. Para las dos monedas, las desviaciones valen $-1$, $0$, $1$, por lo que $\operatorname{Var}(X)=1\cdot\dfrac14+0\cdot\dfrac12+1\cdot\dfrac14=\dfrac12$. Con la segunda fórmula se obtiene $\dfrac32-1=\dfrac12$. La raíz cuadrada de la varianza se llama desviación típica y se expresa en las mismas unidades que $X$. Indica cuánto suelen apartarse los valores de $X$ de la media.

Dos variables discretas $X$ e $Y$ son independientes cuando, para cada par de valores $x$ e $y$, los sucesos $\{X=x\}$ y $\{Y=y\}$ son independientes en el sentido del capítulo 4, es decir, $P(X=x,\,Y=y)=P(X=x)\,P(Y=y)$, donde la coma indica que los dos sucesos se producen conjuntamente. Los resultados de dos dados distintos son independientes. Varias variables discretas $X_1,\ldots,X_n$ son independientes cuando, para cada elección de los valores $x_1,\ldots,x_n$, los sucesos $\{X_1=x_1\},\ldots,\{X_n=x_n\}$ son mutuamente independientes (capítulo 4). Si las variables son independientes y tienen varianza finita, la varianza de la suma es la suma de las varianzas, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$. Este resultado también se demuestra en el capítulo 7.
:::

:::esempio{titolo="Valor esperado de un premio"}
Un premio $X$ vale $0\,\mathrm{EUR}$ con probabilidad $\dfrac12$, $4\,\mathrm{EUR}$ con probabilidad $\dfrac14$ y $8\,\mathrm{EUR}$ con probabilidad $\dfrac14$. En euros se obtiene
$$
\begin{aligned}
E[X]&=0\cdot\frac12+4\cdot\frac14+8\cdot\frac14=3,\\[6pt]
E[X^2]&=0^2\cdot\frac12+4^2\cdot\frac14+8^2\cdot\frac14=20,\\[6pt]
\operatorname{Var}(X)&=20-3^2=11.
\end{aligned}
$$
La media vale $3\,\mathrm{EUR}$, aunque el premio solo puede tomar los tres importes indicados. La varianza vale $11\,\mathrm{EUR}^2$ y la desviación típica, $\sqrt{11}\approx3{,}32\,\mathrm{EUR}$. Si el billete cuesta $3\,\mathrm{EUR}$, la ganancia neta es $X-3$ y, por la linealidad, la ganancia neta esperada es $E[X]-3=0$. En cambio, la ganancia en una sola jugada es $-3$, $1$ o $5\,\mathrm{EUR}$, según el resultado.

::grafico{xmin=-0.8 xmax=9.3 ymin=-0.07 ymax=0.66 nomi="x,p_X(x)" legenda=0 linee="0,0 0,0.5;4,0 4,0.25;8,0 8,0.25" punti="0,0.5,pieno;4,0.25,pieno;8,0.25,pieno" segmenti="3,0,3,0.56" etichette="3,0.61,E[X] = 3;0.35,0.54,½;4.35,0.29,¼;8.35,0.29,¼" titolo="Masas del premio en euros. La media $E[X]=3$ está entre los valores posibles $0$ y $4$ y es un valor que $X$ nunca toma."}
:::

::::teorema{#momenti-affini titolo="Momentos de una transformación afín"}
Si se duplican los premios del ejemplo anterior y se añade $1\,\mathrm{EUR}$, el nuevo premio $Y=1+2X$ vale $1$, $9$ y $17\,\mathrm{EUR}$ con probabilidades $\dfrac12$, $\dfrac14$ y $\dfrac14$. El cálculo directo da $E[Y]=7=1+2\cdot3$ y $E[Y^2]=93$, por lo que $\operatorname{Var}(Y)=93-49=44=2^2\cdot11$. La constante que se suma no altera la varianza, mientras que el factor $2$ la multiplica por $4$.

En general, sea $Y=a+bX$, con $a,b\in\mathbb R$. Si $X$ tiene media finita, $E[Y]=a+bE[X]$. Si además su segundo momento es finito, $\operatorname{Var}(Y)=b^2\operatorname{Var}(X)$.

:::dimostrazione
La fórmula de la media se deduce de la linealidad de la esperanza. En consecuencia, la desviación de $Y$ respecto a su media es
$$
Y-E[Y]=a+bX-a-bE[X]=b(X-E[X]).
$$
Al elevar al cuadrado se obtiene $(Y-E[Y])^2=b^2(X-E[X])^2$. Tomando la esperanza y sacando la constante $b^2$ fuera de ella por la linealidad, se obtiene $\operatorname{Var}(Y)=b^2\operatorname{Var}(X)$.
:::

Por tanto, al duplicar los premios también se duplica la desviación típica, que es la raíz cuadrada de la varianza. Con $a=0$ y $b=-1$ se obtiene $\operatorname{Var}(-X)=\operatorname{Var}(X)$. Así, si $X$ e $Y$ son independientes, $X$ y $-Y$ también lo son y se cumple $\operatorname{Var}(X-Y)=\operatorname{Var}(X)+\operatorname{Var}(-Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$. Con varianzas $1$ y $4$, la diferencia tiene varianza $5$.
::::

## Bernoulli y recuento binomial

:::definizione{#bernoulli titolo="Indicador y distribución de Bernoulli"}
Al lanzar un dado, la variable que vale $1$ si sale un $6$ y $0$ en caso contrario toma el valor $1$ con probabilidad $\dfrac16$ y el valor $0$ con probabilidad $\dfrac56$.

Dado un suceso $A$ de probabilidad $p$, el **indicador** $I_A$ es la variable que vale $1$ cuando se produce $A$ y $0$ en caso contrario. Es el mismo indicador que se utilizó para contar datos en el capítulo 1. Se dice que $I_A$ sigue una distribución de **Bernoulli** de parámetro $p$, con $0\le p\le 1$, y se escribe $I_A\sim\operatorname{Bernoulli}(p)$. La esperanza es $E[I_A]=1\cdot p+0\cdot(1-p)=p$. Como $0^2=0$ y $1^2=1$, se tiene $I_A^2=I_A$, de modo que $E[I_A^2]=p$ y
$$
E[I_A]=p,\qquad
\operatorname{Var}(I_A)=p-p^2=p(1-p).
$$
Para el $6$ del dado, $E[I_A]=\dfrac16$ y $\operatorname{Var}(I_A)=\dfrac5{36}$.

Los indicadores permiten escribir un recuento como una suma. Si $A_i$ es el suceso «la unidad $i$ supera un control», el número de unidades que lo superan es $I_{A_1}+\cdots+I_{A_n}$. Con tres unidades cuyos resultados son apta, no apta y apta, la suma vale $1+0+1=2$. Por la linealidad, el número esperado de unidades aptas es $P(A_1)+\cdots+P(A_n)$. Este cálculo permite obtener la media de las distribuciones binomial e hipergeométrica.
:::

::::teorema{#binomiale titolo="Distribución binomial"}
Se lanza un dado tres veces y se cuenta el número de veces que sale un $6$. Hay tres secuencias con exactamente un $6$, según salga el $6$ en el primer lanzamiento, en el segundo o en el tercero. Por la independencia de los lanzamientos, cada secuencia tiene probabilidad $\dfrac16\left(\dfrac56\right)^2=\dfrac{25}{216}$. Por tanto, la probabilidad de que salga exactamente un $6$ es $3\cdot\dfrac{25}{216}=\dfrac{25}{72}$.

Cada repetición del experimento se llama ensayo y el resultado que se cuenta, éxito (aquí, el $6$). En general, se realizan $n\ge 1$ ensayos independientes, es decir, con resultados mutuamente independientes en el sentido del capítulo 4, todos con la misma probabilidad de éxito $p$. El número $X$ de éxitos sigue una distribución **binomial** de parámetros $n$ y $p$, y se escribe $X\sim\operatorname{Bin}(n,p)$. Para $0<p<1$,
$$
P(X=k)=\binom nk p^k(1-p)^{n-k},
\qquad k=0,\ldots,n,
$$
donde $\binom nk$ es el coeficiente binomial del capítulo 3, es decir, el número de formas de elegir $k$ objetos entre $n$. La media es $np$ y la varianza es $np(1-p)$. Cuando $p=0$ o $p=1$, el recuento es constante y vale $0$ o $n$, respectivamente. Las fórmulas de la media y de la varianza siguen siendo válidas. En los tres lanzamientos del dado, la media es $3\cdot\dfrac16=\dfrac12$.

:::dimostrazione
Fijemos las $k$ posiciones de los ensayos con éxito. Por la independencia, la secuencia con éxitos en esas posiciones y fracasos en las demás tiene probabilidad $p^k(1-p)^{n-k}$. Hay $\binom nk$ formas de elegir las posiciones y cada una da lugar a una secuencia distinta. Como los sucesos correspondientes son disjuntos, la masa se obtiene multiplicando el número de secuencias por la probabilidad de cada una.

Sea $I_i$ el indicador de éxito en el ensayo $i$, para $i=1,\ldots,n$. Entonces $X=I_1+\cdots+I_n$ y cada $I_i$ sigue una distribución de Bernoulli de parámetro $p$. Por la linealidad de la esperanza, $E[X]=p+\cdots+p=np$. Los indicadores son independientes porque lo son los ensayos. Para variables independientes, la varianza de la suma es la suma de las varianzas, por lo que $\operatorname{Var}(X)=n\,p(1-p)$.
:::

En el capítulo 8 se utilizará la proporción de éxitos $\dfrac Xn$ para estimar $p$ cuando se desconozca su valor.
::::

:::esempio{titolo="De un suceso definido por un umbral a su complementario"}
Se lanzan cuatro dados independientes y se denota por $X$ el número de veces que sale un $6$. Cada ensayo tiene probabilidad de éxito $\dfrac16$, por lo que $X\sim\operatorname{Bin}\left(4,\dfrac16\right)$. El suceso «sale al menos un $6$» es complementario del suceso «todos los ensayos fracasan». Por tanto,
$$
P(X\ge 1)=1-P(X=0)=1-\left(\frac56\right)^4.
$$
Numéricamente, $P(X=0)=\dfrac{625}{1296}$, de modo que $P(X\ge1)=\dfrac{671}{1296}\approx0{,}518$.

El complementario del suceso $X\ge2$ es $X\le1$, que comprende los dos valores $0$ y $1$. Por tanto, se restan de $1$ las dos masas $P(X=0)$ y $P(X=1)=4\cdot\dfrac16\left(\dfrac56\right)^3=\dfrac{500}{1296}$, y se obtiene $P(X\ge2)=\dfrac{171}{1296}\approx0{,}132$.

::grafico{xmin=-0.7 xmax=4.8 ymin=-0.06 ymax=0.6 nomi="k,P(X = k)" legenda=0 linee="0,0 0,0.482253;1,0 1,0.385802;2,0 2,0.115741;3,0 3,0.015432;4,0 4,0.000772" punti="0,0.482253,pieno;1,0.385802,pieno;2,0.115741,pieno;3,0.015432,pieno;4,0.000772,pieno" segmenti="0.5,0,0.5,0.52" etichette="2.4,0.47,X ≥ 1" titolo="Masas de $\operatorname{Bin}\left(4,\dfrac16\right)$. A la derecha de la línea se encuentran los recuentos correspondientes al suceso «al menos un $6$» y a la izquierda, los de su complementario."}
:::

:::attenzione
La fórmula binomial solo es válida si todos los ensayos tienen la misma probabilidad de éxito. Si dos ensayos independientes tienen probabilidades $\dfrac14$ y $\dfrac34$, la probabilidad de dos éxitos es $\dfrac14\cdot\dfrac34=\dfrac{3}{16}$ y el número medio de éxitos es $\dfrac14+\dfrac34=1$. Una distribución $\operatorname{Bin}\left(2,\dfrac12\right)$ tiene la misma media, igual a $1$, pero la probabilidad de dos éxitos es $\dfrac14$. Por tanto, en este caso dos recuentos con la misma media tienen distribuciones distintas.
:::

## Distribución geométrica y tiempo de espera hasta obtener varios éxitos

:::definizione{#geometrica titolo="Distribución geométrica"}
Se lanza un dado hasta que sale un $6$. La probabilidad de que el primer $6$ salga en el tercer lanzamiento es $\left(\dfrac56\right)^2\dfrac16=\dfrac{25}{216}$, porque los dos primeros lanzamientos deben ser fracasos y el tercero, un éxito. La probabilidad de que salga después del segundo lanzamiento es $\left(\dfrac56\right)^2=\dfrac{25}{36}$, porque basta con que los dos primeros lanzamientos sean fracasos.

En general, se repiten ensayos independientes con probabilidad de éxito constante $p$, con $0<p<1$. Sea $T$ el número del ensayo en el que se obtiene el primer éxito, incluido en el recuento. La variable $T$ se llama tiempo de espera hasta el primer éxito y sigue una distribución **geométrica** de parámetro $p$. Si se toma $q=1-p$, se tiene
$$
P(T=k)=q^{k-1}p,\quad k=1,2,\ldots,
\qquad P(T>m)=q^m,\quad m=0,1,\ldots.
$$
El suceso $T=k$ requiere $k-1$ fracasos seguidos de un éxito. En cambio, el suceso $T>m$ requiere que los primeros $m$ ensayos sean todos fracasos. La probabilidad $P(T>m)$ se llama **cola** de la distribución más allá de $m$ porque es la suma de las masas de todos los valores mayores que $m$.

La media es $E[T]=\dfrac1p$ y la varianza es $\operatorname{Var}(T)=\dfrac{1-p}{p^2}$. Con el dado, el primer $6$ sale, en promedio, en el sexto lanzamiento. En el caso $p=1$, excluido por la hipótesis, todos los ensayos son éxitos, por lo que $T=1$ con certeza y las fórmulas siguen dando $E[T]=1$ y $\operatorname{Var}(T)=0$. La variable $T-1$ cuenta únicamente los fracasos anteriores al primer éxito y su valor mínimo es $0$.
:::

:::osservazione
Las fórmulas de la media y la varianza de la distribución geométrica se obtienen a partir de las probabilidades de cola. Si $T$ vale $k$, se producen los sucesos $\{T>m\}$ para los que $m=0,1,\ldots,k-1$, es decir, exactamente $k$ sucesos. Por tanto, $T$ es la suma de los indicadores de los sucesos $\{T>m\}$ para $m=0,1,2,\ldots$ y su esperanza es la suma de las probabilidades de cola.
$$
E[T]=\sum_{m=0}^{\infty}P(T>m)=\sum_{m=0}^{\infty}q^m=\frac{1}{1-q}=\frac1p.
$$
La suma tiene infinitos términos. Se pueden intercambiar la esperanza y la suma porque los términos son no negativos.

Para la varianza se aplica la misma idea a $T(T-1)$. Si $T=k$, se tiene $k(k-1)=2\,(0+1+\cdots+(k-1))=2\sum_{m=0}^{k-1}m$, por lo que $T(T-1)$ es la suma de los números $2m$ para los que $T>m$, y
$$
E[T(T-1)]=2\sum_{m\ge0}m\,P(T>m)=2\sum_{m\ge0}m\,q^m.
$$
Sea $S=\sum_{m\ge0}m\,q^m$. Al multiplicar por $q$ se tiene $qS=\sum_{m\ge0}m\,q^{m+1}=\sum_{m\ge1}(m-1)q^m$, de modo que $S-qS=\sum_{m\ge1}q^m=\dfrac{q}{1-q}$. Como $1-q=p$, se deduce que $S=\dfrac{q}{p^2}$ y $E[T(T-1)]=\dfrac{2q}{p^2}$. Por tanto,
$$
E[T^2]=E[T(T-1)]+E[T]=\frac{2q}{p^2}+\frac1p,
\qquad
\operatorname{Var}(T)=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac{2q+p-1}{p^2}=\frac{q}{p^2},
$$
porque $p-1=-q$.
:::

:::esempio{titolo="Probabilidad puntual y probabilidad de cola"}
Sea $T$ el número del ensayo en el que se obtiene el primer éxito, con $p=\dfrac14$. La probabilidad de que el primer éxito se produzca en el cuarto ensayo es $\left(\dfrac34\right)^3\dfrac14=\dfrac{27}{256}\approx0{,}105$. La probabilidad de que se produzca después del cuarto ensayo es la probabilidad de cola $\left(\dfrac34\right)^4=\dfrac{81}{256}\approx0{,}316$. En el primer cálculo, el cuarto ensayo es un éxito y en el segundo, un fracaso. Si el éxito debe producirse a más tardar en el cuarto ensayo, el suceso complementario permite obtener $1-\left(\dfrac34\right)^4=\dfrac{175}{256}$.

::grafico{xmin=-0.6 xmax=9.5 ymin=-0.035 ymax=0.31 nomi="k,P(T = k)" legenda=0 linee="1,0 1,0.25;2,0 2,0.1875;3,0 3,0.140625;4,0 4,0.105469;5,0 5,0.079102;6,0 6,0.059326;7,0 7,0.044495;8,0 8,0.033371" punti="1,0.25,pieno;2,0.1875,pieno;3,0.140625,pieno;4,0.105469,pieno;5,0.079102,pieno;6,0.059326,pieno;7,0.044495,pieno;8,0.033371,pieno" segmenti="4.5,0,4.5,0.27" etichette="2.5,0.29,T ≤ 4;6.7,0.29,T > 4" titolo="Primeras ocho masas de la distribución geométrica con $p=\dfrac14$. Al prolongar la sucesión hasta el infinito, las masas a la derecha de la línea suman $\left(\dfrac34\right)^4$."}
:::

::::teorema{#geometrica-memoria titolo="Falta de memoria"}
Se lanza un dado hasta que sale un $6$ y en los tres primeros lanzamientos no ha salido ningún $6$. Como los lanzamientos son independientes, la probabilidad de que tampoco salga un $6$ en los dos lanzamientos siguientes es $\left(\dfrac56\right)^2$, la misma que se tenía al principio para los dos primeros lanzamientos.

En general, sea $T$ una variable geométrica con $0<p<1$. Para enteros $m,k\ge 0$ se tiene $P(T>m+k\mid T>m)=P(T>k)$. La probabilidad de tener que esperar más de $k$ ensayos adicionales, sabiendo que los primeros $m$ han sido fracasos, es la misma que se tenía antes de empezar.

:::dimostrazione
Por la definición de probabilidad condicionada (capítulo 4), $P(T>m+k\mid T>m)=\dfrac{P(\{T>m+k\}\cap\{T>m\})}{P(T>m)}$, con $P(T>m)=q^m>0$. Si los primeros $m+k$ ensayos han sido fracasos, también lo han sido los primeros $m$. Por tanto, $\{T>m+k\}$ está contenido en $\{T>m\}$ y la intersección es $\{T>m+k\}$. Se obtiene
$$
P(T>m+k\mid T>m)
=\frac{P(T>m+k)}{P(T>m)}
=\frac{q^{m+k}}{q^m}=q^k.
$$
:::

La distribución exponencial del capítulo 6 tiene la misma propiedad para los tiempos de espera medidos de forma continua.
::::

:::definizione{#binomiale-negativa titolo="Tiempo de espera hasta el r-ésimo éxito"}
Se lanza un dado hasta obtener dos veces un $6$. El segundo $6$ sale en el cuarto lanzamiento si en los tres primeros lanzamientos sale exactamente un $6$, en una de las $\binom31=3$ posiciones, y en el cuarto sale un $6$. La probabilidad es $3\left(\dfrac16\right)^2\left(\dfrac56\right)^2=\dfrac{25}{432}$.

En general, sea $T_r$ el número del ensayo en el que se obtiene el $r$-ésimo éxito, donde $r\ge1$ es fijo. En las mismas condiciones que para la distribución geométrica, $T_r$ sigue una distribución **binomial negativa**. Para $k\ge r$,
$$
P(T_r=k)=\binom{k-1}{r-1}p^r(1-p)^{k-r}.
$$
En los primeros $k-1$ ensayos deben producirse exactamente $r-1$ éxitos y el último ensayo debe ser un éxito.

El número de ensayos $T_r$ es la suma de $r$ tiempos de espera. Se cuentan los ensayos hasta el primer éxito, después los que transcurren desde el primero hasta el segundo y así sucesivamente. Los ensayos son independientes y tienen la misma probabilidad de éxito $p$, por lo que cada tiempo de espera sigue una distribución geométrica de parámetro $p$, con media $\dfrac1p$. Por la linealidad de la esperanza, $E[T_r]=\dfrac rp$. Para que salga dos veces un $6$ con el dado se necesitan, en promedio, $12$ lanzamientos. Para $r=1$ se recupera la distribución geométrica.
:::

## Distribución de Poisson

:::definizione{#poisson titolo="Ley de Poisson"}
Las llamadas a una centralita llegan de una en una y su número en una hora no tiene un máximo prefijado. Para recuentos de este tipo se utiliza la distribución de Poisson.

La **distribución de Poisson** de parámetro $\lambda>0$ (la letra griega $\lambda$ se lee «lambda») asigna a los recuentos $k=0,1,2,\ldots$ las masas
$$
P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}.
$$
Se escribe $X\sim\operatorname{Pois}(\lambda)$. Como la serie exponencial suma $\sum_{k\ge 0}\dfrac{\lambda^k}{k!}=e^\lambda$, las masas suman $e^{-\lambda}e^{\lambda}=1$. Se tiene $E[X]=\operatorname{Var}(X)=\lambda$, de modo que el parámetro $\lambda$ es el número medio de llegadas en el intervalo considerado. Por ejemplo, con $\lambda=2$, la probabilidad de que no haya ninguna llegada es $e^{-2}\approx0{,}135$.

El cociente entre dos masas consecutivas es $\dfrac{P(X=k+1)}{P(X=k)}=\dfrac{\lambda}{k+1}$, de modo que las masas crecen mientras $k+1<\lambda$ y después decrecen. Si $\lambda$ es entero, los valores $\lambda-1$ y $\lambda$ tienen la misma masa, que es la máxima. La distribución de Poisson de parámetro $np$ aproxima a la binomial $\operatorname{Bin}(n,p)$ cuando hay muchos ensayos y $p$ es pequeño, por ejemplo, con $n=100$ y $p=0{,}02$. Sin embargo, solo la distribución de Poisson asigna masa positiva a los recuentos mayores que $n$.

Un **proceso de Poisson homogéneo** de intensidad $r$ es un modelo de llegadas que se producen de una en una a lo largo del tiempo y que cumple dos propiedades.

- El número de llegadas en un intervalo de duración $t$ sigue una distribución de Poisson de parámetro $rt$.
- Los números de llegadas en intervalos disjuntos, es decir, sin tramos en común, son independientes.

Por tanto, la intensidad $r$ es el número medio de llegadas por unidad de tiempo, y la unidad de tiempo utilizada para expresar la tasa $r$ debe coincidir con la de la duración $t$. Por la segunda propiedad, saber cuántas llegadas ha habido en una hora no modifica la distribución del número de llegadas en la hora siguiente.
:::

:::esempio{titolo="Cambio de la duración del periodo de observación"}
Las solicitudes llegan a un servidor según un proceso de Poisson homogéneo de intensidad $6$ llegadas por hora. En $20\,\mathrm{min}$, es decir, $\dfrac13\,\mathrm{h}$, el parámetro es $6\cdot\dfrac13=2$. Si $X$ es el recuento en esos veinte minutos,
$$
P(X\le 1)=P(X=0)+P(X=1)=e^{-2}+2e^{-2}=3e^{-2}\approx0{,}406.
$$
El suceso complementario consiste en que el recuento sea al menos dos y tiene probabilidad $1-3e^{-2}\approx0{,}594$.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.045 ymax=0.37 nomi="k,p_X(k)" legenda=0 linee="0,0 0,0.135335;1,0 1,0.270671;2,0 2,0.270671;3,0 3,0.180447;4,0 4,0.090224;5,0 5,0.036089" punti="0,0.135335,pieno;1,0.270671,pieno;2,0.270671,pieno;3,0.180447,pieno;4,0.090224,pieno;5,0.036089,pieno" segmenti="1.5,0,1.5,0.3" etichette="0.67,0.327,hasta 1;3.5,0.327,desde 2" titolo="Primeros seis valores de la función de masa de Poisson de parámetro 2. La línea separa las dos masas de la suma de las masas del suceso complementario."}
:::

:::osservazione
La relación $P(X=k+1)=\dfrac{\lambda}{k+1}P(X=k)$ se deduce del cociente de las dos masas, puesto que $\lambda^{k+1}=\lambda\cdot\lambda^k$ y $(k+1)!=(k+1)\,k!$. Partiendo de $P(X=0)=e^{-\lambda}$ y multiplicando cada vez por $\dfrac{\lambda}{k+1}$ se obtienen todas las masas.

Si $\lambda=3$, el cociente vale $3$ para $k=0$ y $\dfrac32$ para $k=1$, de modo que las masas crecen de $0$ a $2$. Para $k=2$ el cociente vale $1$, por lo que $P(X=2)=P(X=3)=\dfrac92e^{-3}\approx0{,}224$. Para $k\ge3$ el cociente es menor que $1$ y las masas decrecen. Por tanto, $P(X=2)$ y $P(X=3)$ son las dos masas máximas.
:::

:::osservazione
Para $n=100$ y $p=0{,}02$, la probabilidad exacta de cero éxitos es $0{,}98^{100}\approx0{,}1326$, mientras que la distribución de Poisson de parámetro $np=2$ da $e^{-2}\approx0{,}1353$.

Fijemos $\lambda>0$ y tomemos $p_n=\dfrac{\lambda}{n}$ para que la media $np_n=\lambda$ se mantenga constante al aumentar $n$. Para cada $k$ fijo, la masa binomial en $k$ converge a la masa de Poisson cuando $n\to\infty$, pues sus dos factores tienen los siguientes límites.
$$
\binom nk\left(\frac{\lambda}{n}\right)^k=\frac{n(n-1)\cdots(n-k+1)}{n^k}\cdot\frac{\lambda^k}{k!}\longrightarrow\frac{\lambda^k}{k!},
\qquad
\left(1-\frac{\lambda}{n}\right)^{n-k}\longrightarrow e^{-\lambda}.
$$
El primer límite se obtiene porque cada uno de los $k$ cocientes $\dfrac nn,\dfrac{n-1}n,\ldots$ tiende a $1$. El segundo es el límite notable de la función exponencial.

Para los recuentos de $0$ a $5$, las masas de las dos distribuciones difieren en menos de $0{,}003$, pero los soportes siguen siendo distintos. La binomial con $n=100$ tiene soporte $\{0,1,\ldots,100\}$, mientras que el soporte de la distribución de Poisson es el conjunto de todos los números naturales.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.035 ymax=0.33 nomi="k,masa" legenda=0 linee="-0.1,0 -0.1,0.13262;0.9,0 0.9,0.270652;1.9,0 1.9,0.273414;2.9,0 2.9,0.182276;3.9,0 3.9,0.090208;4.9,0 4.9,0.035347" punti="-0.1,0.13262,pieno;0.9,0.270652,pieno;1.9,0.273414,pieno;2.9,0.182276,pieno;3.9,0.090208,pieno;4.9,0.035347,pieno;0.1,0.135335,vuoto;1.1,0.270671,vuoto;2.1,0.270671,vuoto;3.1,0.180447,vuoto;4.1,0.090224,vuoto;5.1,0.036089,vuoto" segmenti="0.1,0,0.1,0.135335;1.1,0,1.1,0.270671;2.1,0,2.1,0.270671;3.1,0,3.1,0.180447;4.1,0,4.1,0.090224;5.1,0,5.1,0.036089" titolo="Masas de $\operatorname{Bin}(100;\,0{,}02)$ en trazo continuo y de la distribución de Poisson con $\lambda=2$ en trazo discontinuo, para $k$ de $0$ a $5$. Las diferencias son menores que $0{,}003$."}
:::

::::teorema{#momenti-poisson titolo="Cálculo de los momentos de la distribución de Poisson"}
Sea $X$ una variable de Poisson de parámetro $\lambda>0$. El primer momento es $E[X]=\lambda$ y la esperanza del producto $X(X-1)$ es $\lambda^2$. El producto $X(X-1)$ cuenta los pares ordenados de llegadas distintas durante una observación. Con $3$ llegadas hay $3\cdot2=6$ pares. A partir de su esperanza se obtiene el segundo momento y, por tanto, la varianza.

:::dimostrazione
En el cálculo de $E[X]$, el término con $k=0$ es nulo. Para $k\ge1$ se cumple $\dfrac{k}{k!}=\dfrac{1}{(k-1)!}$. Se extrae el factor común $\lambda$ y se hace el cambio de índice $j=k-1$. Se obtiene
$$
E[X]=e^{-\lambda}\sum_{k=1}^{\infty}\frac{k\lambda^k}{k!}
=\lambda e^{-\lambda}\sum_{j=0}^{\infty}\frac{\lambda^j}{j!}
=\lambda e^{-\lambda}e^{\lambda}=\lambda.
$$
En el cálculo de $E[X(X-1)]$, los términos con $k=0$ y $k=1$ son nulos. Para $k\ge2$ se cumple $\dfrac{k(k-1)}{k!}=\dfrac{1}{(k-2)!}$. Se extrae el factor común $\lambda^2$ y se hace el cambio de índice $j=k-2$, de modo que la misma serie multiplicada por $\lambda^2 e^{-\lambda}$ da $\lambda^2$. Como $X^2=X(X-1)+X$, por la linealidad se tiene $E[X^2]=\lambda^2+\lambda$ y, por último, $\operatorname{Var}(X)=E[X^2]-(E[X])^2=\lambda^2+\lambda-\lambda^2=\lambda$.
:::

Así, para un recuento de Poisson de media $4$, la varianza es $4$ y la desviación típica es $\sqrt4=2$. La desviación típica se expresa en la misma unidad que el recuento, es decir, en número de llegadas.
::::

## Muestreo sin reemplazamiento

:::definizione{#ipergeometrica titolo="Distribución hipergeométrica"}
De un lote de $10$ piezas con $3$ defectuosas se extraen $2$ piezas sin reemplazamiento, de modo que todos los pares son equiprobables. Hay $\binom{10}2=45$ pares, de los que $\binom31\binom71=21$ contienen exactamente una pieza defectuosa, porque la defectuosa se elige entre $3$ y la otra pieza, entre $7$. Por tanto, la probabilidad de obtener exactamente una pieza defectuosa es $\dfrac{21}{45}=\dfrac7{15}$, como en las extracciones sin reemplazamiento del capítulo 3.

En general, una población de $N\ge1$ unidades contiene $R$ unidades de interés, con $0\le R\le N$. Se elige de manera uniforme un subconjunto de $n$ unidades, con $1\le n\le N$, es decir, de modo que los $\binom Nn$ subconjuntos de $n$ unidades tengan la misma probabilidad. El recuento $X$ de unidades de interés en la muestra sigue una distribución **hipergeométrica**. Para
$$
\max(0,n-(N-R))\le k\le\min(n,R)
$$
se tiene
$$
P(X=k)=\frac{\binom Rk\binom{N-R}{n-k}}{\binom Nn}.
$$
Se eligen $k$ unidades de interés entre las $R$ disponibles y $n-k$ entre las otras $N-R$. El denominador cuenta todas las muestras equiprobables.

Los extremos del soporte se deducen de la composición de la población. Se tiene $k\le n$ y $k\le R$, por lo que $k\le\min(n,R)$. Las otras $n-k$ unidades de la muestra no pueden superar las $N-R$ disponibles, de modo que $k\ge n-(N-R)$ y, además, $k\ge0$.
:::

:::esempio{titolo="Extremos del soporte y probabilidad exacta"}
Un lote contiene $7$ piezas conformes y $3$ defectuosas. Se extraen $8$ piezas de manera uniforme y sin reemplazamiento. Sea $X$ el número de piezas defectuosas extraídas. Como solo hay $7$ piezas conformes, al menos una de las extraídas es defectuosa. Como hay $3$ defectuosas en total, el soporte de $X$ es $\{1,2,3\}$. La probabilidad de extraer exactamente una pieza defectuosa es
$$
P(X=1)=\frac{\binom31\binom77}{\binom{10}8}
=\frac{3}{45}=\frac1{15}.
$$
El suceso requiere las siete piezas conformes, de modo que las tres muestras favorables solo se diferencian en la pieza defectuosa extraída. Con el mismo recuento se obtiene $P(X=2)=P(X=3)=\dfrac{21}{45}=\dfrac7{15}$, pues $\binom32\binom76=\binom33\binom75=21$.

::grafico{xmin=-0.6 xmax=4.3 ymin=-0.06 ymax=0.6 nomi="k,P(X = k)" legenda=0 linee="1,0 1,0.066667;2,0 2,0.466667;3,0 3,0.466667" punti="1,0.066667,pieno;2,0.466667,pieno;3,0.466667,pieno" etichette="1.3,0.11,1⁄15;2.3,0.51,7⁄15;3.3,0.51,7⁄15" titolo="Número de piezas defectuosas entre $8$ piezas extraídas de un lote de $7$ conformes y $3$ defectuosas. El valor $0$ tiene masa nula porque solo hay $7$ piezas conformes."}
:::

:::osservazione
Sea $p=\dfrac RN$ la proporción de unidades de interés en la población. Entonces $E[X]=np$. En efecto, si se extraen las $n$ unidades de una en una, en la posición $i$ puede aparecer con igual probabilidad cualquiera de las $N$ unidades, de modo que la probabilidad de obtener una unidad de interés es $p$. El recuento es la suma de los $n$ indicadores de las posiciones y, por la linealidad de la esperanza, $E[X]=np$, aunque los indicadores sean dependientes. Para $N>1$,
$$
\operatorname{Var}(X)=np(1-p)\frac{N-n}{N-1}.
$$
El factor $\dfrac{N-n}{N-1}$ se llama corrección por población finita. Si $n=N$, el recuento siempre vale $R$ y, en efecto, el factor vale cero y la varianza es cero. Cuando se extrae con reemplazamiento, los ensayos son independientes, por lo que el recuento es binomial y la varianza es $np(1-p)$. Con $N=10$, $R=3$ y $n=2$, la varianza vale $0{,}42\cdot\dfrac89=\dfrac{28}{75}\approx0{,}373$ sin reemplazamiento y $0{,}42$ con reemplazamiento.
:::

::::teorema{#dipendenza-campionamento titolo="Dependencia en el muestreo de una población finita"}
De un lote de $10$ piezas con $3$ defectuosas se extraen dos piezas sin reemplazamiento. La primera es defectuosa con probabilidad $\dfrac3{10}$. Si lo es, quedan $2$ defectuosas entre $9$ piezas, por lo que la probabilidad de que ambas sean defectuosas es $\dfrac3{10}\cdot\dfrac29=\dfrac1{15}\approx0{,}067$. Con extracciones independientes, esa probabilidad sería $\left(\dfrac3{10}\right)^2=0{,}09$.

En general, sea $X$ el número de unidades de interés en una muestra uniforme sin reemplazamiento, con $N>1$. Denotemos por $I_i$ el indicador de que la posición $i$ contiene una unidad de interés. Para dos posiciones distintas, la probabilidad de que ambos indicadores valgan $1$ es
$$
E[I_i I_j]=\frac{R(R-1)}{N(N-1)}.
$$
Como cada indicador tiene media $p=\dfrac RN$, la diferencia entre esta probabilidad conjunta y $p^2$ es $-\dfrac{p(1-p)}{N-1}$. A partir de esa diferencia se obtiene la varianza hipergeométrica $np(1-p)\dfrac{N-n}{N-1}$.

:::dimostrazione
Por la simetría de las posiciones, basta considerar las dos primeras extracciones. La primera unidad pertenece al grupo de interés con probabilidad $\dfrac RN$. Si la primera pertenece al grupo y $R>0$, la segunda pertenece a él con probabilidad $\dfrac{R-1}{N-1}$, porque tanto el número de unidades de interés como el número total de unidades se han reducido en una unidad. Al multiplicar las dos probabilidades se obtiene la fórmula, que también es válida para $R=0$, ya que en ese caso ambos indicadores son siempre nulos. La diferencia respecto a $p^2$ es
$$
\frac RN\cdot\frac{R-1}{N-1}-\frac RN\cdot\frac RN
=\frac RN\cdot\frac{N(R-1)-R(N-1)}{N(N-1)}
=\frac RN\cdot\frac{R-N}{N(N-1)}
=-\frac{p(1-p)}{N-1},
$$
porque $\dfrac{R-N}{N}=-(1-p)$.

Para calcular la varianza, observemos que $X-np$ es la suma de las desviaciones $I_i-p$ para $i=1,\ldots,n$ y que $\operatorname{Var}(X)=E[(X-np)^2]$. Al desarrollar el cuadrado de la suma aparecen $n$ términos individuales $(I_i-p)^2$ y $n(n-1)$ productos $(I_i-p)(I_j-p)$ entre posiciones distintas, teniendo en cuenta el orden. Cada término individual tiene media $E[(I_i-p)^2]=\operatorname{Var}(I_i)=p(1-p)$. La media de cada producto es
$$
E[(I_i-p)(I_j-p)]=E[I_iI_j]-p\,E[I_j]-p\,E[I_i]+p^2=E[I_iI_j]-p^2=-\frac{p(1-p)}{N-1}.
$$
Al sumar,
$$
\operatorname{Var}(X)=np(1-p)-\frac{n(n-1)p(1-p)}{N-1}=np(1-p)\left(1-\frac{n-1}{N-1}\right)=np(1-p)\frac{N-n}{N-1}.
$$
:::

Cuando $0<R<N$, la dependencia es negativa. Tras extraer una unidad de interés, la probabilidad de extraer otra disminuye (de $\dfrac3{10}$ a $\dfrac29$ en el ejemplo), mientras que tras extraer una unidad del otro grupo aumenta (a $\dfrac39$). Estas variaciones mantienen la misma probabilidad $p$ en cada posición, pero hacen que los recuentos extremos sean menos probables que en extracciones independientes con el mismo $p$. En el ejemplo, además de ser menos probable obtener dos piezas defectuosas, también es menos probable no obtener ninguna, con una probabilidad de $\dfrac7{10}\cdot\dfrac69=\dfrac7{15}\approx0{,}467$ frente a $0{,}7^2=0{,}49$. Si una de las categorías no tiene suficientes unidades para un recuento extremo, ese recuento es imposible sin reemplazamiento, como ocurre con cero piezas defectuosas entre $8$ piezas extraídas de un lote de $7$ conformes y $3$ defectuosas.
::::

## Sumas de recuentos y elección de la distribución

::::teorema{#somme titolo="Sumas de recuentos independientes"}
El número de caras en tres lanzamientos de una moneda sigue una distribución $\operatorname{Bin}\left(3,\dfrac12\right)$, el de otros cinco lanzamientos sigue una distribución $\operatorname{Bin}\left(5,\dfrac12\right)$ y el total es el número de caras en ocho lanzamientos, cuya distribución es $\operatorname{Bin}\left(8,\dfrac12\right)$.

En general, si $X$ e $Y$ son variables binomiales independientes con la misma probabilidad de éxito $p$ y con $n$ y $m$ ensayos, la suma sigue una distribución $\operatorname{Bin}(n+m,p)$. Si son variables de Poisson independientes de parámetros $\lambda_1$ y $\lambda_2$, la suma sigue una distribución $\operatorname{Pois}(\lambda_1+\lambda_2)$.

:::dimostrazione
Para demostrar la primera afirmación, observemos que, como $X$ e $Y$ son independientes, la probabilidad de cada par de valores $X=j$, $Y=i$ es el producto de las dos masas (la distribución del par, llamada distribución conjunta, se estudia en el capítulo 7). Se obtienen las mismas probabilidades contando los éxitos en dos grupos disjuntos de $n$ y $m$ ensayos, todos independientes y con el mismo valor de $p$. Por tanto, $X+Y$ tiene la distribución del número de éxitos en $n+m$ ensayos.

Para demostrar la segunda, el suceso $\{X+Y=k\}$ se expresa como la unión de los sucesos disjuntos $\{X=j,\,Y=k-j\}$ para $j=0,\ldots,k$. Por la independencia, cada uno tiene probabilidad $P(X=j)\,P(Y=k-j)$, de modo que
$$
\begin{aligned}
P(X+Y=k)
&=\sum_{j=0}^k e^{-\lambda_1}\frac{\lambda_1^j}{j!}\,e^{-\lambda_2}\frac{\lambda_2^{k-j}}{(k-j)!}\\[6pt]
&=e^{-(\lambda_1+\lambda_2)}\sum_{j=0}^k\frac{\lambda_1^j\lambda_2^{k-j}}{j!(k-j)!}\\[6pt]
&=\frac{e^{-(\lambda_1+\lambda_2)}}{k!}
\sum_{j=0}^k\binom kj\lambda_1^j\lambda_2^{k-j}\\[6pt]
&=e^{-(\lambda_1+\lambda_2)}\frac{(\lambda_1+\lambda_2)^k}{k!}.
\end{aligned}
$$
En el tercer paso se ha multiplicado y dividido por $k!$, utilizando $\dfrac{k!}{j!(k-j)!}=\binom kj$. La última igualdad corresponde al desarrollo de la potencia de un binomio mediante la fórmula de Newton, $(a+b)^k=\sum_{j=0}^k\binom kj a^j b^{k-j}$, con $a=\lambda_1$ y $b=\lambda_2$.
:::

Si dos flujos independientes producen, en promedio, dos y tres llegadas en una misma hora y los recuentos siguen distribuciones de Poisson, el total por hora sigue una distribución de Poisson de parámetro $2+3=5$. Por tanto, la probabilidad de que transcurra la hora sin llegadas es $e^{-5}\approx0{,}0067$.
::::

:::osservazione
La linealidad $E[X+Y]=E[X]+E[Y]$ también se cumple para variables dependientes, y la independencia garantiza que se cumpla la regla $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$. Si hay dependencia, a la suma de las varianzas se añade el término $2\operatorname{Cov}(X,Y)$, donde $\operatorname{Cov}$ es la covarianza del capítulo 7. En el caso extremo $Y=X$, la suma es $2X$ y, por la regla de las transformaciones afines, $\operatorname{Var}(2X)=4\operatorname{Var}(X)$, el doble de $\operatorname{Var}(X)+\operatorname{Var}(X)$.
:::

:::esempio{titolo="Cuatro preguntas sobre un mismo control"}
Un responsable inspecciona dispositivos y considera un éxito que un dispositivo supere el control.

- El número de dispositivos aptos en $10$ inspecciones independientes, con la misma probabilidad de superar el control, sigue una distribución binomial.
- El número de inspecciones hasta encontrar el primer dispositivo apto, en las mismas condiciones, sigue una distribución geométrica.
- El número de dispositivos conformes entre $10$ dispositivos elegidos sin reemplazamiento de un lote con un número conocido de dispositivos conformes sigue una distribución hipergeométrica.
- El número de avisos registrados en una hora sigue una distribución de Poisson si las llegadas forman un proceso de Poisson homogéneo.

En los cuatro casos, la variable es un recuento. El soporte y el procedimiento de recogida de datos determinan la distribución.
:::
