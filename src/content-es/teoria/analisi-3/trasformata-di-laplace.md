---
titolo: "Transformada de Laplace"
sommario: "Semiplano de convergencia, transformadas elementales, retardos, convolución, transformada inversa y ecuaciones diferenciales con condiciones iniciales."
---

## Transformada unilateral y convergencia

:::definizione{#laplace titolo="Transformada de Laplace"}
Para una función localmente integrable en $[0,\infty)$ se define
$$
F(s)=\mathcal L[f](s)=\int_0^\infty e^{-st}f(t)\,dt,\qquad s\in\mathbb C,
$$
en los puntos de convergencia absoluta. Si $|f(t)|\le Me^{at}$ para $t$ suficientemente grande, la integral converge para $\operatorname{Re}s>a$. En el semiplano de convergencia absoluta, $F$ es holomorfa. La transformada se llama **unilateral** porque la integral solo considera tiempos no negativos. Por tanto, en los problemas de Cauchy los datos en cero son los límites por la derecha.

Para $f=1$, la integral vale $\dfrac1s$ si $\operatorname{Re}s>0$. Por tanto, la transformada viene dada por la fórmula junto con su semiplano de convergencia.
:::

:::osservazione
Escribamos $s=\sigma+i\omega$. El módulo del factor $e^{-st}$ es $e^{-\sigma t}$. Por tanto, la estimación que permite estudiar la convergencia depende de $\sigma$. Para $f(t)=e^t$, por ejemplo, el módulo del integrando es $e^{-(\sigma-1)t}$. Si $\sigma>1$, la integral del módulo es finita. Para $\sigma=1$, el módulo es constante, incluso cuando $\omega$ es distinto de cero. La integral que define la transformada converge absolutamente en el semiplano abierto situado a la derecha de la recta $\operatorname{Re}s=1$.

::grafico{nomi="σ,ω" xmin=-2 xmax=5 ymin=-3 ymax=3 uguale=1 poligoni="1,-3 5,-3 5,3 1,3" asintoti="x=1" punti="1,1,vuoto;2,1,pieno" titolo="Para $f(t)=e^t$, el punto $2+i$ pertenece al semiplano de convergencia absoluta. El punto $1+i$ está en la frontera, donde el módulo del integrando es igual a uno."}
:::

:::attenzione
La expresión racional obtenida en el semiplano también puede estar definida fuera de él. Para $f(t)=e^t$, la expresión es $\dfrac1{s-1}$ y en $s=0$ toma el valor $-1$. En cambio, la integral que define $\mathcal L[f](0)$ es $\int_0^\infty e^t\,dt$ y diverge. El valor $-1$ corresponde a la prolongación de la expresión racional.
:::

:::osservazione
Para derivar respecto de $s$ en un punto interior se elige un disco pequeño contenido por completo en el semiplano. Puede elegirse de modo que quede contenido también en un semiplano algo más amplio en el que siga habiendo convergencia absoluta. Al comparar con el peso del semiplano más amplio, la derivada introduce el factor $t$ y aún queda un margen de amortiguamiento exponencial. La función $t e^{-\varepsilon t}$ está acotada para $\varepsilon>0$, lo que permite obtener una cota integrable uniforme en el disco. El mismo razonamiento se aplica a cada potencia de $t$ y justifica la derivación bajo el signo integral.
:::

:::esempio{titolo="Una cota de crecimiento y el semiplano efectivo de convergencia"}
Sea $f(t)=e^{2t}-e^t$ para $t\ge0$. Basta con usar $2e^{3t}$ como cota superior para obtener la convergencia cuando $\operatorname{Re}s>3$. El semiplano exacto se determina factorizando $f$ en la forma $e^{2t}(1-e^{-t})$. Para $t\ge\log 2$, el factor $1-e^{-t}$ está comprendido entre $\dfrac12$ y $1$. Si escribimos $\sigma=\operatorname{Re}s$, el módulo del integrando queda, por tanto, comprendido entre
$$
\frac12 e^{-(\sigma-2)t}
\qquad\text{y}\qquad
e^{-(\sigma-2)t}.
$$
Para $\sigma>2$, la cota superior es integrable en la cola. Para $\sigma\le2$, la integral de la cota inferior diverge. En todo intervalo acotado el producto es continuo, por lo que la convergencia depende únicamente de la cola. El semiplano efectivo es $\operatorname{Re}s>2$. En él convergen ambas transformadas elementales y se obtiene
$$
F(s)=\frac1{s-2}-\frac1{s-1}
=\frac1{(s-2)(s-1)}.
$$
:::

:::attenzione
En la frontera hay que examinar el integrando. Por ejemplo, si $f(t)=\dfrac{e^{2t}}{(1+t)^2}$ y $\operatorname{Re}s=2$, el módulo es $\dfrac1{(1+t)^2}$, que es integrable en el semieje. Con $g(t)=\dfrac{e^{2t}}{1+t}$, en esa misma recta el módulo es $\dfrac1{1+t}$ y la integral diverge. Las dos funciones tienen el mismo semiplano abierto de convergencia. La diferencia en la frontera depende del factor que queda al cancelarse las dos exponenciales. Los puntos de la frontera en los que hay convergencia absoluta quedan fuera del semiplano abierto en el que se ha demostrado la holomorfía.
:::

## Transformadas elementales

:::teorema{#tabella-laplace titolo="Potencias, exponenciales y funciones trigonométricas"}
Para todo entero $n\ge0$, con $a\in\mathbb R$ y $b>0$, se cumple
$$
\begin{aligned}
\mathcal L[t^n](s)&=\frac{n!}{s^{n+1}}, &&\operatorname{Re}s>0,\\
\mathcal L[e^{at}](s)&=\frac1{s-a}, &&\operatorname{Re}s>a,\\
\mathcal L[\cos(bt)](s)&=\frac{s}{s^2+b^2}, &&\operatorname{Re}s>0,\\
\mathcal L[\sin(bt)](s)&=\frac b{s^2+b^2}, &&\operatorname{Re}s>0.
\end{aligned}
$$
Las transformadas de las potencias se calculan integrando por partes sucesivamente a partir de $\mathcal L[1]$. Para el seno y el coseno se usan exponenciales complejas. La linealidad permite combinar las fórmulas en un semiplano común. Por ejemplo, $\mathcal L[t^2+3e^{-t}]=\dfrac2{s^3}+\dfrac3{s+1}$ para $\operatorname{Re}s>0$.
:::

:::esempio{titolo="Cálculo de una transformada mediante integración por partes"}
Para $\operatorname{Re}s>0$, integramos primero en el intervalo $[0,R]$. Tomamos como primitiva de $e^{-st}$ la función $-\dfrac1s e^{-st}$. Se obtiene
$$
\begin{aligned}
\int_0^R t e^{-st}\,dt
&=-\frac{R e^{-sR}}s+\frac1s\int_0^R e^{-st}\,dt \\
&=-\frac{R e^{-sR}}s+\frac{1-e^{-sR}}{s^2}.
\end{aligned}
$$
El primer término tiende a cero porque $R e^{-\sigma R}\to0$ para todo $\sigma>0$. El segundo tiende a $\dfrac1{s^2}$. Si partimos de $t^2$, la integración por partes deja el doble de la integral que acabamos de calcular, dividido por $s$. En general, el factor $n!$ procede del producto de los factores sucesivos $n,n-1,\ldots,1$.

::grafico{f="x*exp(-x);x*exp(-2*x)" xmin=0 xmax=6 ymin=0 ymax=0.48 nomi="t,y" area="x*exp(-x);0;0;6" punti="1,0.367879,pieno;0.5,0.183940,pieno" legenda="te^{-t};te^{-2t}" titolo="El área bajo la curva $te^{-t}$ en todo el semieje es $\mathcal L[t](1)=1$. Al aumentar $s$ de $1$ a $2$, el peso pasa a ser $e^{-2t}$ y el área disminuye hasta $\dfrac14$."}
:::

:::esempio{titolo="Seno y coseno a partir de una misma integral"}
Para el coseno se escribe $\cos(bt)=\dfrac{e^{ibt}+e^{-ibt}}2$. Las dos transformadas elementales son $\dfrac1{s-ib}$ y $\dfrac1{s+ib}$, y ambas convergen para $\operatorname{Re}s>0$. Su semisuma tiene por numerador $s$ y por denominador $s^2+b^2$. En el caso del seno, el numerador se obtiene al dividir la diferencia de los mismos términos por $2i$ y vale $b$. El razonamiento es válido para valores complejos de $s$ porque se usa la identidad de Euler antes de integrar.
:::

:::esempio{titolo="Cancelación de un término creciente"}
Sean $f(t)=\cosh(2t)$ y $g(t)=\sinh(2t)$. En ambas funciones aparece el término creciente $\dfrac12e^{2t}$. Por tanto, las transformadas de las dos funciones están definidas para $\operatorname{Re}s>2$. A partir de la suma y la diferencia de exponenciales se obtiene
$$
\begin{aligned}
\mathcal L[f](s)&=\frac{s}{s^2-4},\\
\mathcal L[g](s)&=\frac{2}{s^2-4}.
\end{aligned}
$$
Al restar en el semiplano común se obtiene $\dfrac{s-2}{s^2-4}=\dfrac1{s+2}$. Para determinar dónde representa esta última fórmula la integral, se vuelve a examinar la señal. Como el término creciente tiene el mismo coeficiente en ambas funciones, la diferencia es $e^{-2t}$. Su integral de Laplace ya converge para $\operatorname{Re}s>-2$. En particular, la transformada de la diferencia existe en cero y allí vale $\dfrac12$, mientras que las integrales de las dos funciones por separado divergen. Así pues, la linealidad proporciona un semiplano en el que se garantiza la convergencia. El examen de la señal permite determinar el dominio exacto tras la cancelación.
:::

## Derivadas y condiciones iniciales

::::teorema{#derivate-laplace titolo="Transformada de las derivadas"}
Supongamos que $f,f'$ son localmente absolutamente continuas y que $f,f',f''$ son de orden exponencial. En un semiplano situado suficientemente a la derecha, la integración por partes da
$$
\mathcal L[f']=sF(s)-f(0^+),\qquad
\mathcal L[f'']=s^2F(s)-sf(0^+)-f'(0^+).
$$
Además, $\mathcal L[t^nf]=(-1)^nF^{(n)}(s)$ en los puntos interiores del semiplano de convergencia. Gracias a los términos iniciales, la transformada convierte un problema de Cauchy en una ecuación algebraica.

Para $y'+ay=0$, con $y(0)=c$, se tiene $(s+a)Y=c$ y, por tanto, $y(t)=ce^{-at}$. La condición inicial aparece en el numerador.

:::dimostrazione
La integración por partes separa la derivada de la señal de la del peso exponencial. En $[0,R]$, el término del extremo superior es $e^{-sR}f(R)$. Cuando $\operatorname{Re}s$ es mayor que el orden exponencial de $f$, el módulo de este término está acotado por una exponencial decreciente. En el extremo inferior el peso vale uno, por lo que queda $-f(0^+)$. La integral restante es $sF(s)$. Así se obtiene la fórmula para la primera derivada.

Para la segunda derivada se aplica el mismo procedimiento a $f'$. La hipótesis de crecimiento sobre $f'$ hace que el nuevo término del extremo superior también tienda a cero. Por tanto, $\mathcal L[f'']=s\mathcal L[f']-f'(0^+)$. Al sustituir la fórmula ya demostrada se entiende por qué $f(0^+)$ se multiplica por $s$ mientras que $f'(0^+)$ aparece sin ese factor. En cambio, la derivación respecto de $s$ actúa directamente sobre el núcleo de la integral. En cada derivación aparece un factor $-t$. La cota uniforme con un margen de amortiguamiento exponencial justifica el intercambio de cada derivada con la integral.
:::
::::

:::esempio{titolo="El término de borde y la derivada de la transformada"}
Para $f(t)=2+e^{-t}$ se tiene $f(0^+)=3$ y $F(s)=\dfrac2s+\dfrac1{s+1}$. Al calcular $sF(s)-3$ se obtiene $-\dfrac1{s+1}$, en concordancia con $f'(t)=-e^{-t}$. El término $3$ se obtiene al evaluar en el extremo inferior el producto $e^{-st}f(t)$ que aparece en la integración por partes.
$$
\int_0^R e^{-st} f'(t)\,dt
=e^{-sR}f(R)-f(0^+)+s\int_0^R e^{-st}f(t)\,dt.
$$
Para $s$ suficientemente a la derecha, la contribución en $R$ tiende a cero. En el mismo ejemplo, $-F'(s)=\dfrac2{s^2}+\dfrac1{(s+1)^2}$ es la transformada de $t(2+e^{-t})$. Al derivar respecto de $t$ se usa el término inicial. En cambio, la derivada respecto de $s$ procede del peso de la integral e introduce el factor $-t$.

::grafico{f="2+exp(-x);-exp(-x)" xmin=0 xmax=6 ymin=-1.4 ymax=3.6 nomi="t,y" punti="0,3,pieno;0,-1,pieno" asintoti="y=2" legenda="f(t);f^\prime(t)" titolo="La función $f(t)=2+e^{-t}$ parte de $3$. La fórmula para $\mathcal L[f']$ usa este valor, mientras que la gráfica de $f'$ parte de $-1$."}
:::

:::attenzione
La fórmula para $\mathcal L[f']$ exige que la señal sea regular al atravesar cada punto interior. Tomemos $f(t)=H(t-2)$. La derivada ordinaria vale cero en los dos tramos, por lo que su transformada es nula. Por otra parte, $f(0^+)=0$ y $F(s)=\dfrac{e^{-2s}}s$ para $\operatorname{Re}s>0$. Si se aplicara directamente $sF(s)-f(0^+)$, se obtendría $e^{-2s}$. El escalón presenta un salto en $2$, por lo que la función incumple la hipótesis de continuidad absoluta en un intervalo que contenga ese punto en su interior.

Para recuperar la transformada de la derivada ordinaria se integra por partes en cada tramo por separado. En $2$ se evalúa el término de borde una vez por la izquierda y otra por la derecha. La contribución total es
$$
e^{-2s}\bigl(f(2^-)-f(2^+)\bigr)=-e^{-2s}.
$$
Este término cancela $sF(s)$ y queda cero. En cambio, para una señal continua con un cambio de pendiente, los dos límites laterales de la función coinciden y los términos de borde interiores se anulan entre sí. Por eso, antes de usar la fórmula de las derivadas, un escalón y una rampa que se activan en el mismo instante requieren comprobaciones de regularidad distintas.
:::

## Traslaciones y retardos

::::teorema{#ritardi titolo="Traslaciones en frecuencia y en el tiempo"}
Si $F=\mathcal L[f]$ y $a\in\mathbb R$, entonces $\mathcal L[e^{at}f(t)](s)=F(s-a)$. Para $\tau>0$ y la función de Heaviside $H$ se tiene
$$
\mathcal L[H(t-\tau)f(t-\tau)](s)=e^{-\tau s}F(s).
$$
La segunda fórmula se deduce del cambio de variable $u=t-\tau$ en la integral cuyo límite inferior es $\tau$. Por ejemplo,
$$
\mathcal L[H(t-2)(t-2)^2]=\frac{2e^{-2s}}{s^3}.
$$
Un retardo modifica tanto el instante de activación como el argumento de la función. Para transformar $H(t-\tau)f(t)$ se reescribe $f(t)$ como función de $t-\tau$.

::grafico{f="x*exp(-x);x" xmin=0 xmax=4 ymin=0 ymax=2.5 nomi="t,y" punti="1,0.367879,pieno" legenda="te^{-t};t" titolo="Al multiplicar $t$ por $e^{-t}$, la gráfica sigue pasando por el origen y se atenúa. En la transformada se sustituye $s$ por $s+1$."}

:::dimostrazione
Para la traslación en frecuencia se combinan los dos pesos exponenciales. Para el retardo se traslada el origen al instante de activación. Si la integral de Laplace de $f$ converge absolutamente en el punto $s-a$, se tiene
$$
\begin{aligned}
\mathcal L[e^{at}f(t)](s)&=\int_0^\infty e^{-st}e^{at}f(t)\,dt\\
&=\int_0^\infty e^{-(s-a)t}f(t)\,dt\\
&=F(s-a).
\end{aligned}
$$
En el caso del retardo, el integrando es nulo antes de $\tau$. Si $F(s)$ converge absolutamente, el cambio de variable $u=t-\tau$ da
$$
\begin{aligned}
\int_\tau^\infty e^{-st}f(t-\tau)\,dt
&=\int_0^\infty e^{-s(u+\tau)}f(u)\,du\\
&=e^{-s\tau}\int_0^\infty e^{-su}f(u)\,du\\
&=e^{-s\tau}F(s).
\end{aligned}
$$
En la integral del módulo, el mismo cambio introduce el factor positivo $e^{-\tau\operatorname{Re}s}$. Por tanto, el dominio de convergencia absoluta de la señal retardada coincide con el de la señal original.
:::
::::

:::osservazione
Los dos cambios también se distinguen por su efecto sobre la convergencia absoluta. La multiplicación por $e^{at}$ sustituye el peso $e^{-\sigma t}$ por $e^{-(\sigma-a)t}$. Por tanto, una frontera de convergencia de parte real $\sigma_0$ se desplaza a $\sigma_0+a$. En el caso del retardo, el cambio $u=t-\tau$ muestra que la integral del módulo es la original multiplicada por $e^{-\sigma\tau}$. Por consiguiente, el retardo conserva el conjunto de convergencia absoluta, incluidos los puntos de la frontera que puedan pertenecer a él. Por ejemplo, $H(t-2)e^{t-2}$ converge para $\operatorname{Re}s>1$, al igual que $e^t$, mientras que $e^{-2t}e^t$ converge para $\operatorname{Re}s>-1$.
:::

:::esempio{titolo="Diferencia entre una rampa trasladada y una rampa truncada"}
Consideremos $H(t-2)t$ y $H(t-2)(t-2)$. Antes de $t=2$ ambas valen cero. Inmediatamente después de $t=2$, la primera tiene altura $2$, mientras que la segunda parte de cero. Al escribir $t=(t-2)+2$ para $t>2$, se obtiene
$$
\begin{aligned}
\mathcal L[H(t-2)t]
&=e^{-2s}\left(\frac1{s^2}+\frac2s\right),\\
\mathcal L[H(t-2)(t-2)]&=\frac{e^{-2s}}{s^2},
\qquad \operatorname{Re}s>0.
\end{aligned}
$$
El término adicional $\dfrac{2e^{-2s}}s$ representa el escalón de altura $2$ que separa las dos funciones. El valor asignado a $H(0)$ es irrelevante para la integral porque solo modifica la función en un punto.

::grafico{linee="0,0 2,0;2,0 5,3;2,2 5,5" segmenti="2,0,2,2" punti="2,0,pieno;2,2,vuoto" xmin=0 xmax=5.4 ymin=-0.5 ymax=5.7 nomi="t,y" titolo="Después de $t=2$, la rampa truncada $H(t-2)t$ está dos unidades por encima de la rampa retardada $H(t-2)(t-2)$. El segmento de trazos indica la altura del salto de la primera."}
:::

::::teorema{#segnali-periodici titolo="Transformada de una señal periódica"}
Sea $f$ una función localmente integrable y periódica de período $T>0$. Para $\operatorname{Re}s>0$ se cumple
$$
\mathcal L[f](s)=\frac{\displaystyle\int_0^T e^{-st}f(t)\,dt}{1-e^{-sT}}.
$$
La integral del numerador recoge la forma de la señal durante un período. El denominador describe la repetición de ese período en el tiempo.

:::dimostrazione
Descomponemos la integral en los intervalos $[kT,(k+1)T]$. En el tramo de índice $k$ hacemos el cambio $t=kT+u$, con $0\le u\le T$. Por periodicidad, $f(kT+u)=f(u)$ y el peso exponencial se descompone en el producto de $e^{-skT}$ por $e^{-su}$. Por tanto, cada integral es igual a la primera multiplicada por $e^{-skT}$. La suma de los valores absolutos de las integrales está acotada por una serie geométrica de razón $e^{-(\operatorname{Re}s)T}$ multiplicada por la integral del módulo en el primer período. Podemos, pues, sumar las contribuciones y aplicar la fórmula de la serie geométrica.
:::
::::

:::esempio{titolo="Período distinto del tiempo de activación"}
Para una señal de período $3$ que solo está activa con altura $2$ durante la primera unidad de tiempo de cada período, el numerador es $\dfrac{2(1-e^{-s})}{s}$. El denominador es $1-e^{-3s}$ porque la señal se activa en los instantes $0,3,6,\ldots$. Cuando $s>0$ es pequeño, el producto $sF(s)$ se aproxima a $\dfrac23$, es decir, al valor medio en un período. La señal sigue saltando entre cero y dos. El número $\dfrac23$ representa la media temporal, mientras que el valor final de la señal no existe.
:::

:::esempio{titolo="Una rampa interrumpida al cabo de dos unidades de tiempo"}
Sea $f$ una función nula hasta el instante $1$, igual a $t-1$ entre los instantes $1$ y $3$ y de nuevo nula a partir del instante $3$. La primera rampa comienza en $1$ y sigue creciendo hasta que un segundo término la cancela. Para $t>3$, la expresión de la rampa es $(t-3)+2$. Para cancelarla se necesitan, por tanto, una rampa y un escalón que se activen a la vez en $3$. Se obtiene
$$
f(t)=H(t-1)(t-1)-H(t-3)\bigl((t-3)+2\bigr)
$$
y, para $\operatorname{Re}s>0$,
$$
F(s)=\frac{e^{-s}}{s^2}
-e^{-3s}\left(\frac1{s^2}+\frac2s\right).
$$
La señal tiene soporte acotado, de modo que la integral converge para todo valor complejo de $s$. El punto $s=0$ se estudia mediante la expresión integral, ya que los términos por separado contienen potencias negativas de $s$. Con un peso igual a uno, la integral da el área del triángulo de base dos y altura dos, que vale $2$. Este valor es también el límite de la expresión conjunta cuando $s$ tiende a cero, pues el peso converge uniformemente a uno en el tramo en el que la señal está activa.
:::

## Convolución y transformada inversa

::::teorema{#convoluzione-laplace titolo="Convolución causal"}
Para funciones localmente integrables de orden exponencial se cumple
$$
(f*g)(t)=\int_0^t f(t-u)g(u)\,du,\qquad
\mathcal L[f*g](s)=F(s)G(s)
$$
en un semiplano común de convergencia. La convolución está definida y es finita en casi todo punto. El teorema de Fubini permite intercambiar el orden de integración. Para $a\ne b$ se tiene
$$
\mathcal L^{-1}\left[\frac1{(s+a)(s+b)}\right]
=\frac{e^{-at}-e^{-bt}}{b-a}.
$$
El resultado también se deduce de la descomposición en fracciones simples. La transformada inversa del término $\dfrac1{(s+a)^m}$ es $\dfrac{t^{m-1}}{(m-1)!}e^{-at}$. En la descomposición en fracciones simples, un polo de orden $m$ también puede dar lugar a potencias de menor orden en el denominador.

:::dimostrazione
El cambio de variables transforma la región triangular de integración $0\le u\le t$ en el primer cuadrante de las dos variables independientes $u$ y $v=t-u$. Si $\sigma=\operatorname{Re}s$ pertenece a un semiplano común de convergencia, se obtiene
$$
\begin{aligned}
\int_0^\infty\int_0^t e^{-\sigma t}|f(t-u)|\,|g(u)|\,du\,dt
&=\int_0^\infty\int_0^\infty e^{-\sigma(v+u)}|f(v)|\,|g(u)|\,dv\,du\\
&=\left(\int_0^\infty e^{-\sigma v}|f(v)|\,dv\right)
\left(\int_0^\infty e^{-\sigma u}|g(u)|\,du\right)\\
&<\infty.
\end{aligned}
$$
El determinante del cambio lineal tiene módulo uno. El producto es finito por la convergencia absoluta de ambos factores. Por tanto, el teorema de Fubini garantiza que la convolución existe en casi todo punto y permite separar las variables en la integral compleja. Se deduce que
$$
\begin{aligned}
\mathcal L[f*g](s)
&=\int_0^\infty\int_0^\infty e^{-s(v+u)}f(v)g(u)\,dv\,du\\
&=F(s)G(s).
\end{aligned}
$$
:::
::::

:::teorema{#inversione-laplace titolo="Unicidad y fórmula de inversión"}
Para funciones localmente integrables de orden exponencial, la igualdad de las transformadas en un semiplano implica la igualdad de las funciones en casi todo punto. Si son continuas, la igualdad se cumple en todos los puntos. Bajo hipótesis adecuadas de regularidad y crecimiento, por ejemplo, para funciones de clase $C^1$ a trozos y de orden exponencial cuya derivada satisface una cota análoga en cada tramo, la fórmula de inversión de Bromwich es
$$
f(t)=\lim_{R\to\infty}\frac1{2\pi i}\int_{\gamma-iR}^{\gamma+iR}e^{st}F(s)\,ds
$$
para $t>0$ en los puntos de continuidad, con $\gamma$ elegido en el semiplano de convergencia. Para las funciones racionales propias de los ejercicios, la descomposición en fracciones simples y la tabla permiten obtener directamente la transformada inversa.
:::

:::esempio{titolo="Dominio de integración y polos múltiples"}
Para mostrar por qué la transformada de la convolución es un producto, llamemos $u$ a la variable temporal de la integral interior y tomemos $v=t-u$. La región $0\le u\le t$ se convierte en el primer cuadrante del plano $(u,v)$. En un semiplano en el que ambas integrales convergen absolutamente, la integral del módulo en el cuadrante es el producto de las integrales de los módulos de $e^{-su}g(u)$ y $e^{-sv}f(v)$. El teorema de Fubini permite entonces separar las variables. Para un instante $t$ fijo, en la integral original solo intervienen los pares que cumplen $u+v=t$.

::grafico{nomi="u,v" xmin=0 xmax=4.6 ymin=0 ymax=4.1 uguale=1 poligoni="0,0 3,0 0,3" linee="0,3 3,0" etichette="1.8,1.52,u+v=3" punti="3,0,pieno;0,3,pieno" titolo="El triángulo coloreado contiene los pares que cumplen $u,v\ge0$ y $u+v\le3$. En el instante $t=3$ solo contribuyen los pares del segmento $u+v=3$."}
:::

:::esempio{titolo="Convolución de dos exponenciales iguales"}
Para $f=g=e^{-t}$, el producto $e^{-(t-u)}e^{-u}$ es constante respecto de $u$ y vale $e^{-t}$. Por tanto, la integral en $[0,t]$ es $te^{-t}$. En el dominio de Laplace, las dos transformadas coinciden y su producto tiene un polo doble en $-1$. Cuando los polos son distintos, la descomposición en fracciones simples da lugar a dos exponenciales. Cuando el polo es doble, el factor $t$ aparece directamente en la integral de convolución.

::grafico{f="x*exp(-x);exp(-x)-exp(-2*x)" xmin=0 xmax=6 ymin=0 ymax=0.47 nomi="t,y" punti="1,0.367879,pieno" legenda="te^{-t};e^{-t}-e^{-2t}" titolo="Con polos distintos en $-1$ y $-2$ se obtiene $e^{-t}-e^{-2t}$. Con un polo doble en $-1$ se obtiene $te^{-t}$, cuyo máximo se alcanza en $t=1$."}
:::

:::osservazione
Para elegir la recta de inversión hay que partir del semiplano en el que converge la integral de Laplace. Si $s=\gamma+i\omega$, entonces $F(\gamma+i\omega)$ es la transformada de Fourier de $e^{-\gamma t}f(t)$, prolongada por cero para $t<0$, según la convención con núcleo $e^{-i\omega t}$. La inversión respecto de $\omega$ devuelve la señal amortiguada. El factor $e^{\gamma t}$ de la fórmula de Bromwich permite recuperar la señal original. La unicidad de la transformada de Fourier para la señal amortiguada implica la unicidad de la transformada de Laplace.

::grafico{nomi="σ,ω" uguale=1 xmin=-3 xmax=3 ymin=-2.7 ymax=2.7 punti="-1,0,pieno;0,1,pieno;0,-1,pieno" vettori="1,-2.3,1,2.3,γ=1" titolo="Para $F(s)=\dfrac1{(s+1)(s^2+1)}$, una posible recta de inversión es $\operatorname{Re}s=1$, situada a la derecha de los polos $-1$ y $\pm i$."}
:::

:::esempio{titolo="Inversión de un cociente con un polo doble mediante residuos"}
Sea $F(s)=\dfrac{1}{(s+1)^2(s+2)}$. Para $t>0$ elegimos la recta vertical $\operatorname{Re}s=0$ y cerramos el contorno por la izquierda con una semicircunferencia de radio $R$ y centro en el origen. A lo largo del arco, el módulo de $e^{st}$ es a lo sumo uno. Para $R$ grande, el módulo de la función racional está acotado por una constante multiplicada por $R^{-3}$, mientras que la longitud del arco es $\pi R$. Por tanto, la integral sobre el arco tiende a cero. En el límite, los residuos en los dos polos interiores al contorno determinan la integral sobre la recta.
$$
\begin{aligned}
\operatorname{Res}_{s=-2}\frac{e^{st}}{(s+1)^2(s+2)}
&=e^{-2t},\\
\operatorname{Res}_{s=-1}\frac{e^{st}}{(s+1)^2(s+2)}
&=\left.\frac d{ds}\frac{e^{st}}{s+2}\right|_{s=-1}
=(t-1)e^{-t}.
\end{aligned}
$$
La suma es $(t-1)e^{-t}+e^{-2t}$. El polo simple da lugar a una sola exponencial. En el polo doble, la derivada actúa tanto sobre $e^{st}$ como sobre el factor que queda en el denominador, por lo que también aparece el término $te^{-t}$. El resultado se puede comprobar sumando las transformadas de los tres términos y reduciéndolas a común denominador. Para estimar la integral sobre el arco se ha usado el decrecimiento de la función racional, además del signo de $\operatorname{Re}s$ a lo largo del contorno.
:::

:::esempio{titolo="Convolución de una rampa retardada con una exponencial"}
Sean $f(t)=H(t-1)(t-1)$ y $g(t)=e^{-t}$. En la integral de convolución, el factor $f(t-u)$ solo está activo si $t-u>1$. Para $t\le1$, el integrando es idénticamente nulo. Para $t>1$, el intervalo se reduce a $0\le u\le t-1$. Al tomar $v=t-1$ se obtiene
$$
\begin{aligned}
(f*g)(t)
&=\int_0^v (v-u)e^{-u}\,du\\
&=v(1-e^{-v})-\bigl(1-(v+1)e^{-v}\bigr)\\
&=v-1+e^{-v}.
\end{aligned}
$$
Para obtener el segundo término de la línea intermedia se integra $u e^{-u}$ por partes, usando la primitiva $-e^{-u}$. En el dominio de Laplace, el mismo cálculo se expresa como $F(s)G(s)=\dfrac{e^{-s}}{s^2(s+1)}$. La descomposición del factor racional es
$$
\frac1{s^2(s+1)}=\frac1{s^2}-\frac1s+\frac1{s+1}.
$$
Antes de aplicar el retardo, la tabla da $t-1+e^{-t}$. El factor $e^{-s}$ activa la función en $1$ y sustituye $t$ por $t-1$, con lo que se recupera la expresión obtenida directamente. En el instante de activación, tanto el valor de la función como su derivada por la derecha son cero. El retardo de la convolución ya se aprecia en los límites de integración.
:::

## Problemas de Cauchy y términos de forzamiento

:::esempio{#cauchy-laplace titolo="Ecuación de segundo orden"}
Para $y''+y=1$, con $y(0)=0$ y $y'(0)=0$, se obtiene
$$
(s^2+1)Y(s)=\frac1s,\qquad
Y(s)=\frac1{s(s^2+1)}=\frac1s-\frac{s}{s^2+1}.
$$
Por tanto, $y(t)=1-\cos t$. Se comprueba que se cumplen $y''+y=1$ y las dos condiciones iniciales. Un término de forzamiento retardado introduce un factor $e^{-\tau s}$. Tras calcular la transformada inversa se aplica el retardo a la respuesta causal.
:::

:::esempio{titolo="Respuesta a un escalón retardado con condición inicial no nula"}
Sea $y'+2y=H(t-1)$ con $y(0)=1$. La transformada del primer miembro es $(s+2)Y(s)-1$. En la expresión
$$
Y(s)=\frac1{s+2}+\frac{e^{-s}}{s(s+2)}
$$
se identifican la respuesta libre y la respuesta forzada. Para hallar la transformada inversa del segundo término se usa la descomposición $\dfrac1{s(s+2)}=\dfrac12\left(\dfrac1s-\dfrac1{s+2}\right)$ y se aplica el retardo al resultado. Se obtiene
$$
y(t)=e^{-2t}+\frac12 H(t-1)\bigl(1-e^{-2(t-1)}\bigr).
$$
Antes de la activación solo está presente la respuesta libre. En el punto $t=1$, el término forzado se anula y la solución sigue siendo continua. La solución satisface la ecuación para $t\ne1$. La derivada por la derecha supera en una unidad a la derivada por la izquierda, en concordancia con el salto del término de forzamiento. Para tiempos grandes, la componente transitoria decae y queda el valor $\dfrac12$.

::grafico{f="exp(-2*x)+0.5*(1-exp(-2*(0.5*(x-1+abs(x-1)))));exp(-2*x)" xmin=0 xmax=5 ymin=0 ymax=1.15 nomi="t,y" segmenti="1,0,1,0.135335" punti="1,0.135335,pieno" asintoti="y=0.5" legenda="y(t);e^{-2t}" titolo="En $t=1$, el escalón cambia la pendiente de la solución sin provocar un salto en su valor. La curva de trazos representa únicamente la respuesta libre."}
:::

:::esempio{titolo="Un problema de Cauchy con término de forzamiento exponencial"}
Consideremos $y''+3y'+2y=e^{-3t}$ con $y(0)=1$ y $y'(0)=-1$. Si llamamos $Y$ a la transformada de $y$, el término $y''$ da lugar a $s^2Y-s+1$ y el término $3y'$ da lugar a $3sY-3$. Por tanto,
$$
(s^2+3s+2)Y(s)=s+2+\frac1{s+3}.
$$
El denominador se factoriza en la forma $(s+1)(s+2)$. La contribución de las condiciones iniciales se reduce a $\dfrac1{s+1}$ porque se cancela el factor $s+2$ del numerador. En cambio, la contribución del término de forzamiento conserva ambos factores del operador y añade el factor $s+3$. La descomposición en fracciones simples da
$$
\begin{aligned}
Y(s)
&=\frac1{s+1}+\frac1{(s+1)(s+2)(s+3)}\\
&=\frac{3}{2(s+1)}-\frac1{s+2}+\frac1{2(s+3)}.
\end{aligned}
$$
Por tanto, $y(t)=\dfrac32e^{-t}-e^{-2t}+\dfrac12e^{-3t}$. Las dos primeras exponenciales resuelven la ecuación homogénea. Al actuar sobre la tercera exponencial, el operador multiplica el coeficiente por $(-3)^2+3(-3)+2=2$, con lo que se obtiene precisamente $e^{-3t}$. La suma de los coeficientes es uno. La suma de los coeficientes multiplicados por los respectivos exponentes es menos uno. Estas dos comprobaciones permiten recuperar las condiciones iniciales sin volver a la ecuación algebraica para $Y$.
:::

## Valores iniciales y finales

:::osservazione{#valori-limite titolo="Hipótesis de los teoremas del valor inicial y del valor final"}
Para una función de orden exponencial y continua por la derecha en el origen se cumple $\lim_{s\to+\infty}sF(s)=f(0^+)$. En el caso de una función racional propia cuya transformada inversa es una función ordinaria continua para $t>0$, el teorema del valor final exige que todos los polos de $sF(s)$ tengan parte real estrictamente negativa. En ese caso, $\lim_{t\to\infty}f(t)=\lim_{s\to0^+}sF(s)$.

Para $F(s)=\dfrac1{s+2}$, el valor final es cero, en concordancia con $e^{-2t}$. Para $F(s)=\dfrac1{s^2+1}$, el producto $sF(s)$ tiene polos en el eje imaginario, por lo que el criterio no es aplicable. La función $\sin t$ carece de valor final aunque exista el límite de la expresión algebraica en cero.
:::

:::esempio{titolo="Comprobación de la estabilidad antes de calcular el valor final"}
Para $F(s)=\dfrac1{s(s+2)}$, el polo en el origen representa el nivel constante de la respuesta. Al multiplicar por $s$ solo queda el polo en $-2$, por lo que se puede aplicar el criterio del valor final y se obtiene $\dfrac12$. La transformada inversa $\dfrac12(1-e^{-2t})$ confirma el resultado. En cambio, para $F(s)=\dfrac1{s(s-2)}$, el producto $sF(s)$ tiene un polo positivo en $2$. La función $\dfrac12(e^{2t}-1)$ crece sin límite, aunque al sustituir formalmente $s=0$ en la expresión racional se obtenga el número finito $-\dfrac12$.

::grafico{f="0.5*(1-exp(-2*x));sin(x)" xmin=0 xmax=9 ymin=-1.2 ymax=1.2 nomi="t,y" asintoti="y=0.5" legenda="\dfrac12(1-e^{-2t});\sin t" titolo="La respuesta $\dfrac12(1-e^{-2t})$ converge a $\dfrac12$. La función $\sin t$ sigue oscilando y carece de valor final."}
:::

:::osservazione
El teorema del valor inicial se puede interpretar como una concentración del peso cerca del origen. Para $s>0$, la integral de la función $s e^{-st}$ en el semieje vale uno. Para todo $\varepsilon>0$, la integral de este peso desde $\varepsilon$ hasta el infinito es $e^{-s\varepsilon}$, que tiende a cero. Para deducir de esta observación el límite de $sF(s)$, se resta $f(0^+)$ del valor de la función en el integrando. En el intervalo $[0,\varepsilon]$, la diferencia es uniformemente pequeña por la continuidad por la derecha. En la cola, el peso domina el crecimiento exponencial de $f$ para $s$ grande, mientras que en un intervalo compacto alejado del origen la integral tiende a cero por el decrecimiento uniforme del peso. Por tanto, la contribución restante tiende a cero.
:::

:::osservazione
Para una función racional propia, el teorema del valor final se entiende descomponiendo $F$ en fracciones simples. Si todos los polos de $sF$ tienen parte real negativa, el único polo adicional que puede tener $F$ está en el origen y es a lo sumo simple. Las transformadas inversas de los términos asociados a los demás polos son exponenciales decrecientes que, en el caso de polos múltiples, están multiplicadas por polinomios. Todos estos términos tienden a cero. El término asociado al polo simple en el origen tiene la forma $\dfrac As$ y corresponde a una constante $A$. Al multiplicar por $s$ y tomar el límite en cero se obtiene precisamente ese coeficiente. En cambio, si hay un polo en el eje imaginario distinto del origen, los términos sinusoidales pueden persistir indefinidamente.
:::

:::esempio{titolo="Polos efectivos y valor final"}
Consideremos la función racional
$$
F(s)=\frac{s-2}{s(s-2)(s+1)} .
$$
El factor $s-2$ aparece en el numerador y en el denominador. En $2$, el cociente presenta una singularidad evitable, por lo que el criterio del valor final se aplica a la función simplificada. Se obtiene $sF(s)=\dfrac1{s+1}$, con un único polo en $-1$. Por tanto, el valor final es uno. De la descomposición $\dfrac1{s(s+1)}=\dfrac1s-\dfrac1{s+1}$ se deduce que la transformada inversa es $1-e^{-t}$, que en efecto tiende a uno.

A modo de comparación, si el numerador fuera $1$ y el denominador fuera $s(s-2)(s+1)$, el polo en $2$ sería efectivo. El coeficiente de la fracción $\dfrac1{s-2}$ sería $\dfrac16$, valor que se obtiene al multiplicar por $s-2$ y evaluar en $2$. Aparecería, pues, el término creciente $\dfrac16e^{2t}$. Los otros dos términos son una constante y una exponencial decreciente, por lo que no pueden compensar ese crecimiento.
:::
