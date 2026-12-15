---
titolo: "Medida e integral de Lebesgue"
sommario: "Medibilidad, funciones simples, integral, convergencia monótona, lema de Fatou, convergencia dominada y teoremas de Tonelli y Fubini."
---

## Sigma-álgebras y medidas

:::definizione{#misura titolo="Espacio de medida"}
Una sigma-álgebra $\mathcal A$ sobre $X$ contiene a $X$ y es cerrada bajo la formación de complementarios y uniones numerables. Una **medida** es una función $\mu:\mathcal A\to[0,+\infty]$ tal que $\mu(\varnothing)=0$ y
$$
\mu\left(\bigcup_{n=1}^{\infty}E_n\right)=\sum_{n=1}^{\infty}\mu(E_n)
$$
para conjuntos medibles disjuntos dos a dos. La terna $(X,\mathcal A,\mu)$ es un espacio de medida. De la definición se deducen la monotonía y la subaditividad numerable. Una propiedad se cumple en casi todas partes si las excepciones están contenidas en un conjunto medible de medida nula. La medida de conteo asigna a cada conjunto el número de sus elementos, de modo que las integrales se convierten en sumas.
:::

:::osservazione
La sigma-álgebra especifica qué subconjuntos se pueden medir. La estabilidad bajo la formación de complementarios y uniones numerables implica también la estabilidad bajo intersecciones numerables. Si, por ejemplo, $E_n$ representa la condición de que un valor supere un umbral en el paso $n$, el suceso en el que la condición se cumple infinitas veces es $\bigcap_{k=1}^\infty\bigcup_{n\ge k}E_n$. Las dos operaciones de la sigma-álgebra garantizan que este conjunto también sea medible.

Para comprobar la aditividad numerable se necesita una familia de conjuntos disjuntos. Si los conjuntos se solapan, se puede sustituir cada uno por la parte que añade a los anteriores. Así se obtienen $E_1$, $E_2\setminus E_1$, $E_3\setminus(E_1\cup E_2)$ y así sucesivamente. La unión sigue siendo la misma y cada punto se cuenta una sola vez.
:::

:::esempio{titolo="Medida asignada a los bloques de una partición"}
Sea $X=\{1,2,3,4,5,6\}$ y considérense los bloques $A=\{1,2\}$, $B=\{3\}$ y $C=\{4,5,6\}$. La familia formada por todas las uniones de estos bloques es una sigma-álgebra. El complementario de una unión es la unión de los bloques excluidos, mientras que en cualquier unión numerable intervienen a lo sumo tres bloques distintos. Al asignar a los bloques las masas $\dfrac14$, $\dfrac13$ y $\dfrac5{12}$, respectivamente, se obtiene una medida de masa total uno. La medida de $A\cup C$ es $\dfrac14+\dfrac5{12}=\dfrac23$. El conjunto $\{1,3\}$ no pertenece a la sigma-álgebra porque solo contiene una parte del bloque $A$. Para medir un subconjunto en este espacio hay que saber si se puede formar con los bloques disponibles. Con la sigma-álgebra de todos los subconjuntos se podrían asignar masas por separado a los conjuntos unitarios.
:::

:::esempio{titolo="Dos intervalos que se solapan"}
Los intervalos $[0,3]$ y $[2,4]$ tienen medidas $3$ y $2$. El tramo común $[2,3]$ tiene medida $1$. Se puede sumar a la medida de $[0,3]$ la de la parte nueva $(3,4]$. Por tanto, la medida de la unión es $4$. Se obtiene el mismo valor al restar la medida de la intersección de la suma de las medidas.

::grafico{linee="0,1 3,1;2,2 4,2;0,3 4,3" segmenti="0,0,0,3;2,0,2,2;3,0,3,3;4,0,4,3" etichette="1,1.25,A;2.7,2.25,B;1.7,3.25,A ∪ B" xmin=-0.5 xmax=4.6 ymin=-0.3 ymax=3.8 titolo="Las proyecciones de los segmentos indican los extremos de $A=[0,3]$, $B=[2,4]$ y su unión."}

:::

## Medida de Lebesgue

:::definizione{#lebesgue titolo="Medida exterior y medibilidad"}
Para $E\subseteq\mathbb R$, se define
$$
m^*(E)=\inf\left\{\sum_n|I_n|:E\subseteq\bigcup_n I_n,\ I_n\text{ intervalos abiertos}\right\}.
$$
Un conjunto $E$ es medible en el sentido de Lebesgue si, para todo $A\subseteq\mathbb R$, se cumple $m^*(A)=m^*(A\cap E)+m^*(A\setminus E)$. La restricción $m=m^*$ a los conjuntos medibles es una medida completa. Esto significa que todo subconjunto de un conjunto de medida nula es también medible y de medida nula.

La medida de un intervalo es igual a su longitud. Los conjuntos unitarios tienen medida nula, por lo que todo conjunto numerable tiene medida nula. En particular, $\mathbb Q\cap[0,1]$ tiene medida cero a pesar de ser denso. En $\mathbb R^d$ se utilizan recubrimientos por rectángulos para realizar la construcción.
:::

:::esempio{titolo="Un conjunto denso de medida cero"}
Enumeremos los racionales de $[0,1]$ como $q_1,q_2,\ldots$. Fijado $\varepsilon>0$, se elige alrededor de $q_k$ un intervalo abierto de longitud $\varepsilon 2^{-k}$. El recubrimiento así obtenido contiene todos esos racionales y su longitud total es $\varepsilon$. De la definición de medida exterior se deduce $m^*(\mathbb Q\cap[0,1])\le\varepsilon$. Como la cota es válida para todo $\varepsilon>0$, la medida es cero. La densidad indica que todo subintervalo de longitud positiva contiene algún racional. La cota del recubrimiento se refiere a la suma de las longitudes asignadas a todos los racionales.

::grafico{linee="0.2,1 0.8,1;0.05,2 0.35,2;0.725,3 0.875,3" punti="0.5,1,pieno;0.2,2,pieno;0.8,3,pieno" etichette="0.51,1.28,q₁;0.22,2.28,q₂;0.8,3.28,q₃" xmin=-0.15 xmax=1.15 ymin=-0.1 ymax=3.65 titolo="Esquema de los tres primeros intervalos alrededor de los racionales enumerados. Las anchuras decrecen y el recubrimiento se prolonga para todos los índices."}

:::

:::osservazione
Para una sucesión creciente de conjuntos medibles, la medida de la unión es el límite de las medidas. Para demostrarlo se escribe la unión como unión disjunta del primer conjunto y los incrementos sucesivos. Para una sucesión decreciente se obtiene la propiedad análoga de continuidad desde arriba cuando el primer conjunto tiene medida finita. En efecto, se aplica el caso creciente a los complementarios relativos al primer conjunto. La finitud permite restar las medidas. En el caso de los intervalos $(n,+\infty)$, cada uno tiene medida infinita y la intersección es vacía.
:::

:::esempio{titolo="Un conjunto de medida nula obtenido al eliminar los tercios centrales abiertos"}
Se parte de $C_0=[0,1]$. En el primer paso se elimina el tercio central abierto y se conservan los dos intervalos cerrados restantes. En cada paso se repite la misma operación en cada intervalo. Tras $n$ pasos, el conjunto $C_n$ es la unión disjunta de $2^n$ intervalos de longitud $3^{-n}$, por lo que $m(C_n)=\left(\dfrac23\right)^n$. Los conjuntos forman una sucesión decreciente y $m(C_0)=1$. Por la continuidad desde arriba, la intersección $C=\bigcap_n C_n$ tiene, por tanto, medida cero. Los puntos de $C$ se pueden describir eligiendo en cada paso el intervalo de la izquierda o el de la derecha. Cada sucesión infinita de elecciones determina un punto, porque los intervalos son cerrados, están encajados y su longitud tiende a cero. Dos sucesiones de elecciones que difieren en algún paso dan puntos distintos, porque los dos intervalos elegidos en ese paso son disjuntos. Así pues, el conjunto tiene tantos puntos como sucesiones binarias infinitas, aunque su medida sea cero.
:::

## Funciones medibles y funciones simples

:::definizione{#semplici titolo="Medibilidad e integral de las funciones simples"}
Una función real $f$ es medible si $\{x:f(x)>t\}\in\mathcal A$ para todo $t\in\mathbb R$. Las funciones continuas en $\mathbb R$ son medibles con respecto a la sigma-álgebra de Borel, y los límites puntuales conservan la medibilidad. Una función simple es una suma finita $s=\sum_{j=1}^k a_j\mathbf1_{E_j}$ en la que los conjuntos son medibles y disjuntos. Para $a_j\ge0$,
$$
\int s\,d\mu=\sum_{j=1}^k a_j\mu(E_j),
$$
con el convenio $0\cdot\infty=0$. Por ejemplo, la integral de $2\mathbf1_{[0,1]}+3\mathbf1_{(1,3]}$ es $2+6=8$. Toda función medible no negativa es el límite de una sucesión creciente de funciones simples no negativas.
:::

:::esempio{titolo="Conjuntos de nivel y aproximaciones por debajo"}
Para $f(x)=x$ en $[0,1)$, el conjunto en el que $f>\dfrac12$ es el tramo situado a la derecha de $\dfrac12$. Su complementario en el dominio está formado por los puntos en los que $f\le\dfrac12$. Si se divide el eje de los valores en intervalos de amplitud $\dfrac14$, se obtienen cuatro franjas y se asigna a cada punto el extremo inferior de la franja en la que se encuentra su valor. La función simple resultante toma los valores $0$, $\dfrac14$, $\dfrac12$ y $\dfrac34$ en cuatro intervalos de igual medida. Por tanto, su integral es $\dfrac38$.

::grafico{curve="t,t,0,1" punti="1,1,vuoto" linee="0,0 0.25,0;0.25,0.25 0.5,0.25;0.5,0.5 0.75,0.5;0.75,0.75 1,0.75" segmenti="0.25,0,0.25,0.25;0.5,0,0.5,0.5;0.75,0,0.75,0.75" xmin=-0.1 xmax=1.12 ymin=-0.1 ymax=1.15 titolo="Escalones de un cuarto por debajo de $f(x)=x$ en $[0,1)$. Cada altura es el extremo inferior de la franja correspondiente."}

Para una función medible no negativa, el procedimiento consiste en redondear por defecto a múltiplos de $2^{-n}$ y truncar los valores que superan el nivel $n$. Las preimágenes de las franjas son medibles. Al aumentar $n$, el nivel de truncamiento sube y cada escalón se divide en dos. Las aproximaciones se mantienen por debajo de la función o coinciden con ella y crecen hasta alcanzar su valor en el límite en cada punto.
:::

:::osservazione
Para comprobar la medibilidad basta con considerar umbrales racionales. En efecto, si $f(x)>t$, existe un racional $q$ estrictamente comprendido entre $t$ y $f(x)$. Recíprocamente, de $f(x)>q>t$ se deduce $f(x)>t$. Por tanto,
$$
\{f>t\}=\bigcup_{\substack{q\in\mathbb Q\\q>t}}\{f>q\}.
$$
La unión del segundo miembro es numerable. El mismo criterio explica por qué el supremo de una sucesión de funciones medibles es medible. Su valor supera $t$ si y solo si al menos uno de los valores de la sucesión supera $t$. El conjunto de nivel es, por tanto, la unión de los conjuntos $\{f_n>t\}$. Esta propiedad también se cumple si el supremo toma el valor infinito. Al aplicarla a las funciones opuestas se obtiene la medibilidad de los ínfimos. En particular, los ínfimos de las colas de una sucesión de funciones medibles son medibles. Así, en la demostración del lema de Fatou se pueden integrar y se les puede aplicar el teorema de la convergencia monótona.
:::

## Integral de Lebesgue

:::definizione{#integrale-lebesgue titolo="Integral de una función medible"}
Para una función medible $f\ge0$ se define
$$
\int f\,d\mu=\sup\left\{\int s\,d\mu:0\le s\le f,\ s\text{ simple}\right\}.
$$
Para una función real $f$ se escribe $f=f^+-f^-$, donde $f^+=\max(f,0)$ y $f^-=\max(-f,0)$. La integral está definida si al menos una de las dos integrales es finita. La función es **integrable** si $\int|f|<\infty$, en cuyo caso $\int f=\int f^+-\int f^-$. En las funciones complejas se integra cada componente.

Dos funciones medibles iguales en casi todas partes tienen la misma integral cuando esta está definida. Por tanto, $\int_0^1\mathbf1_{\mathbb Q}\,dm=0$. Si una función es integrable en el sentido de Riemann en un intervalo compacto, su integral de Lebesgue tiene el mismo valor. En cambio, la convergencia meramente condicional de una integral impropia no garantiza la integrabilidad absoluta que exige $L^1$.
:::

:::esempio{titolo="Área con signo e integral del valor absoluto"}
Para $f(x)=x-1$ en $[0,2]$, la parte positiva coincide con $x-1$ a la derecha de $1$, mientras que la parte negativa coincide con $1-x$ a la izquierda. Cada una de las dos áreas vale $\dfrac12$. La integral de $f$ es su diferencia y vale cero. La integral de $|f|$ es su suma y vale uno. Para comprobar la integrabilidad se considera esta segunda operación.

::grafico{f="x-1" area="0;x-1;0;1|x-1;0;1;2" punti="1,0,pieno" xmin=-0.2 xmax=2.2 ymin=-1.3 ymax=1.3 titolo="Cada una de las dos áreas vale $\dfrac12$. La de la izquierda contribuye con signo negativo a la integral de $f$."}

:::

:::attenzione
Para $f(x)=\dfrac1x$ en $(-1,1)$, con un valor arbitrario en el origen, el valor principal simétrico es cero. Sin embargo, tanto la integral de la parte positiva como la de la parte negativa valen $+\infty$. La resta de estos dos infinitos es indeterminada, de modo que la integral de Lebesgue de $f$ no está definida. El valor principal impone una relación entre los dos cortes de integración. En cambio, la definición de integral considera las dos partes por separado.
:::

:::esempio{titolo="Comparación entre una singularidad y una cola"}
Considérese la función $x^{-\alpha}$ para $x>0$, con $\alpha$ real. La función es continua en todo intervalo cerrado contenido en la semirrecta positiva. Cerca de cero se integra primero en $[\varepsilon,1]$, con $0<\varepsilon<1$. Para $\alpha\ne1$ se obtiene $\dfrac{1-\varepsilon^{1-\alpha}}{1-\alpha}$. Si $\alpha<1$, la potencia de $\varepsilon$ tiende a cero y la integral vale $\dfrac1{1-\alpha}$. Si $\alpha>1$, la misma expresión tiende a infinito. Para $\alpha=1$, la integral truncada vale $-\log\varepsilon$ y diverge. En la cola se integra en $[1,R]$. Para $\alpha\ne1$ se obtiene $\dfrac{R^{1-\alpha}-1}{1-\alpha}$, cuyo límite es finito e igual a $\dfrac1{\alpha-1}$ si y solo si $\alpha>1$. Para $\alpha=1$ se obtiene $\log R$. En ambos casos, como el integrando es no negativo, los límites de los truncamientos dan la integral de Lebesgue por convergencia monótona. Las dos condiciones de integrabilidad son incompatibles, por lo que la integral en toda la semirrecta es infinita para cualquier $\alpha$.
:::

## Convergencia monótona y lema de Fatou

::::teorema{#convergenza-monotona titolo="Convergencia monótona"}
Sean $f_n$ y $f$ funciones medibles. Si $0\le f_n\le f_{n+1}$ y $f_n\to f$ en casi todas partes, entonces
$$
\int f\,d\mu=\lim_n\int f_n\,d\mu,
$$
incluso si el valor es infinito. De aquí se deduce que se pueden intercambiar la integral y la suma de funciones no negativas.

:::dimostrazione
La unión numerable de los conjuntos excepcionales tiene medida nula. Si en esa unión asignamos el valor cero a todas las funciones, las desigualdades y la convergencia se cumplen en todo punto y las integrales no cambian. Por monotonía, $\lim\int f_n\le\int f$. Dada una función simple $0\le s\le f$ y un número $0<c<1$, los conjuntos $E_n=\{f_n\ge cs\}$ forman una sucesión creciente y cubren $\{s>0\}$. Por tanto, $\int f_n\ge c\int_{E_n}s\to c\int s$. Se toma el supremo respecto de $s$ y luego se hace tender $c$ a $1$.
:::
::::

::::teorema{#fatou titolo="Lema de Fatou"}
Sea $(f_n)$ una sucesión de funciones medibles no negativas. Entonces
$$
\int\liminf_n f_n\,d\mu\le\liminf_n\int f_n\,d\mu.
$$
El lema permite acotar la integral del límite inferior incluso cuando no se dispone de una función mayorante integrable. Para $f_n=n\mathbf1_{(0,\frac1n)}$, el límite es cero en casi todas partes y las integrales valen $1$, de modo que la desigualdad es estricta.

:::dimostrazione
Se aproxima el límite inferior mediante los ínfimos de las colas. Para cada $n$, sea $h_n=\inf_{k\ge n} f_k$. La función $h_n$ es medible porque es el ínfimo de una familia numerable de funciones medibles. Además, $0\le h_n\le h_{n+1}$ y, por definición, $h_n\to\liminf_n f_n$ puntualmente. Por tanto, el **teorema de la convergencia monótona** es aplicable a $(h_n)$.

Para todo $k\ge n$ se cumple $h_n\le f_k$, de modo que $\int h_n\,d\mu\le\int f_k\,d\mu$. Al tomar el ínfimo sobre todos estos índices y después el límite respecto de $n$, se obtiene
$$
\begin{aligned}
\int\liminf_n f_n\,d\mu
&=\lim_{n\to\infty}\int h_n\,d\mu \\
&\le\lim_{n\to\infty}\inf_{k\ge n}\int f_k\,d\mu \\
&=\liminf_n\int f_n\,d\mu.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Truncamientos crecientes sin una mayorante integrable"}
En $(0,1)$ se define $f_n(x)=\min(n,\dfrac1x)$. Cada $f_n$ tiene integral finita y la sucesión crece puntualmente hacia $\dfrac1x$. Al separar el tramo constante del tramo en que la función vale $\dfrac1x$, se obtiene
$$
\int_0^1 f_n(x)\,dx
=\int_0^{\frac1n}n\,dx+\int_{\frac1n}^1\dfrac{dx}{x}
=1+\log n.
$$
El límite es infinito, de acuerdo con el teorema de la convergencia monótona. El teorema es aplicable porque las funciones son no negativas y están ordenadas punto a punto. La ausencia de una mayorante integrable es compatible con las hipótesis.

::grafico{f="min(2,1/x);min(4,1/x);min(8,1/x)" punti="0.5,2,pieno;0.25,4,pieno;0.125,8,pieno" xmin=0.005 xmax=1 ymin=0 ymax=9 legenda="f_2;f_4;f_8" titolo="Al aumentar $n$, sube el nivel de truncamiento. El área tiende a infinito como $1+\log n$."}

:::

:::osservazione
En los rectángulos del ejemplo del lema de Fatou, el soporte se estrecha y la altura aumenta. El producto de la base por la altura sigue siendo uno. Para cada $x>0$, el índice a partir del cual el soporte deja de contener a $x$ depende del punto, por lo que el límite puntual es cero aunque cada integral valga uno.

::grafico{linee="0,2 0.5,2 0.5,0;0,4 0.25,4 0.25,0;0,8 0.125,8 0.125,0" etichette="0.49,2.4,n = 2;0.27,4.38,n = 4;0.18,8.3,n = 8" xmin=-0.05 xmax=0.65 ymin=-0.2 ymax=9.1 titolo="Todos los rectángulos de la sucesión del ejemplo de Fatou tienen área $1$. Su soporte se estrecha hacia $0$."}

:::

:::esempio{titolo="Una suma de escalones de alturas crecientes"}
Para cada entero positivo $k$, sea $I_k=(2^{-k},2^{1-k}]$. Estos intervalos disjuntos cubren $(0,1]$. Se define $f(x)=k$ cuando $x\in I_k$. La función es medible y crece sin límite cuando $x$ tiende a cero por la derecha. La suma parcial $s_N=\sum_{k=1}^N k\mathbf1_{I_k}$ vale cero en los intervalos excluidos, por lo que $s_N$ crece puntualmente hacia $f$. Como cada intervalo tiene longitud $2^{-k}$,
$$
\int_0^1s_N\,dm=\sum_{k=1}^N \frac{k}{2^k}
=2-\frac{N+2}{2^N}.
$$
La última igualdad se demuestra por inducción. Se cumple para $N=1$ y el paso de $N$ a $N+1$ añade $\dfrac{N+1}{2^{N+1}}$ a ambos miembros. Como el término $\dfrac{N+2}{2^N}$ tiende a cero, el teorema de la convergencia monótona da una integral igual a dos. En este ejemplo, la disminución de la longitud de los intervalos compensa el aumento de las alturas.
:::

## Convergencia dominada

::::teorema{#dominata titolo="Convergencia dominada"}
Sean $f_n$ y $f$ funciones medibles. Si $f_n\to f$ en casi todas partes y existe $g\in L^1(\mu)$ tal que $|f_n|\le g$ en casi todas partes para todo $n$, entonces $f\in L^1(\mu)$ y
$$
\int|f_n-f|\,d\mu\to0,\qquad \int f_n\,d\mu\to\int f\,d\mu.
$$
Para $f_n(x)=\dfrac{e^{-x}}{1+\dfrac{x}{n}}$ en $(0,\infty)$, la función dominante $e^{-x}$ es integrable y coincide con el límite. Por tanto, el teorema proporciona el límite de las integrales sin necesidad de calcular la integral de cada cociente.

:::dimostrazione
Se aplica el lema de Fatou a la diferencia entre una mayorante integrable y el error. Fuera de la unión de los conjuntos excepcionales se cumplen todas las cotas y la convergencia puntual, por lo que también se cumple $|f|\le g$. La función límite y todos los términos de la sucesión son entonces integrables. Por la desigualdad triangular se tiene $0\le |f_n-f|\le 2g$ en casi todas partes. Así pues, las funciones $2g-|f_n-f|$ son medibles, son no negativas en casi todas partes y convergen a $2g$ en casi todas partes. Se pueden redefinir en un mismo conjunto de medida nula antes de aplicar el **lema de Fatou**, del que se obtiene
$$
\begin{aligned}
\int 2g\,d\mu
&\le\liminf_n\int (2g-|f_n-f|)\,d\mu \\
&=\int 2g\,d\mu-\limsup_n\int|f_n-f|\,d\mu.
\end{aligned}
$$
Como $\int 2g\,d\mu$ es finita, se deduce $\limsup_n\int|f_n-f|\,d\mu\le0$. Las integrales del error son no negativas y, por tanto, tienden a cero. Por último, $\left|\int f_n\,d\mu-\int f\,d\mu\right|\le\int|f_n-f|\,d\mu$, de modo que también convergen las integrales de las funciones.
:::
::::

:::esempio{titolo="Elección de una mayorante en una semirrecta"}
Para comprobar la dominación en el ejemplo, observamos que el denominador es mayor o igual que uno para todo $n$ y todo $x>0$. Por tanto, la exponencial es una mayorante independiente del índice. Se tiene $\int_0^\infty e^{-x}\,dx=1$, por lo que la mayorante es integrable en el dominio considerado. Para cada $x$ fijo, $\dfrac xn$ tiende a cero. El teorema permite concluir sin integrar el cociente para cada $n$.

::grafico{f="exp(-x);exp(-x)/(1+x);exp(-x)/(1+x/4)" xmin=0 xmax=5 ymin=0 ymax=1.12 legenda="e^{-x};f_1;f_4" titolo="La curva $e^{-x}$ acota superiormente a la vez a $f_1$ y a $f_4$ y coincide con el límite puntual."}

Cuando una función tiene una singularidad o el dominio es no acotado, se pueden elegir cotas distintas en las distintas partes del dominio. Por ejemplo, para $f_n(x)=\dfrac{1}{(1+x^2)(1+\dfrac{x}{n})}$ en $(0,\infty)$, se puede tomar como mayorante la función que vale $1$ en $(0,1]$ y $x^{-2}$ en $(1,\infty)$. Ambos tramos son integrables y el límite puntual es $\dfrac1{1+x^2}$. Por tanto, el límite de las integrales es $\dfrac{\pi}{2}$.
:::

:::osservazione
La convergencia en la norma de $L^1$ permite acotar el error en valor absoluto, lo que evita que las contribuciones positivas y negativas se cancelen antes de obtener la cota. El límite puntual identifica la función límite y la integrabilidad de $g$ permite efectuar la resta en la demostración.

Una sucesión de traslaciones como $\mathbf1_{(n,n+1)}$ en la recta muestra que el intercambio puede fallar incluso sin picos de altura creciente. La altura sigue siendo uno y las integrales valen uno, pero por cada punto fijo el rectángulo pasa a lo sumo una vez y el límite es cero. Una mayorante común debe valer al menos uno en todos esos intervalos y, por tanto, tiene integral infinita.
:::

:::esempio{titolo="Un cambio de variable antes de aplicar la convergencia dominada"}
En $(0,\infty)$, considérese $f_n(x)=\dfrac{ne^{-x}}{1+n^2x^2}$. Para cada $x>0$, la función tiende a cero porque el denominador crece cuadráticamente en $n$ mientras que el numerador crece linealmente. El cambio de variable $u=nx$ da
$$
\int_0^\infty f_n(x)\,dx
=\int_0^\infty \frac{e^{-\frac un}}{1+u^2}\,du .
$$
Para $u$ fijo, el integrando del segundo miembro tiende a $\dfrac1{1+u^2}$. Esta misma función es una mayorante integrable en toda la semirrecta, puesto que $e^{-\dfrac un}\le1$. Por tanto, la convergencia dominada da $\lim_n\int_0^\infty f_n\,dx=\dfrac{\pi}{2}$. En cambio, la función límite en las coordenadas originales tiene integral cero. El cambio de escala permite apreciar la contribución de los valores de $x$ cercanos a cero. Por ejemplo, la integral de $f_n$ en $(0,\dfrac1n)$ corresponde a la del nuevo integrando en $(0,1)$ y tiende a $\dfrac{\pi}{4}$. El límite positivo de la integral excluye la existencia de una mayorante integrable común en la variable $x$.
:::

## Tonelli y Fubini

:::teorema{#fubini titolo="Integrales en espacios producto"}
En espacios de medida sigma-finitos, el teorema de **Tonelli** establece la igualdad entre la integral doble y las integrales iteradas de funciones medibles no negativas, incluso cuando su valor es infinito. Si una función medible satisface $\int|f|<\infty$, el teorema de **Fubini** garantiza que las secciones son integrables en casi todas partes y que
$$
\int_{X\times Y}f\,d(\mu\otimes\nu)
=\int_X\left(\int_Y f\,d\nu\right)d\mu
=\int_Y\left(\int_X f\,d\mu\right)d\nu.
$$
Para $e^{-x-2y}$ en el cuadrante positivo, el teorema de Tonelli permite separar las integrales y da $\dfrac12$. Si la función cambia de signo, se comprueba primero la integrabilidad absoluta.
:::

:::esempio{titolo="Dos órdenes de integración en un mismo triángulo"}
Integremos $x$ en el dominio $D=\{(x,y):0<y<x<1\}$. El integrando $x\mathbf1_D$ es medible y no negativo, por lo que el teorema de Tonelli permite usar ambos órdenes. Para $x$ fijo, la sección vertical es $0<y<x$. Para $y$ fijo, la sección horizontal es $y<x<1$. Ambas expresiones dan el mismo valor
$$
\int_0^1\int_0^x x\,dy\,dx
=\int_0^1x^2\,dx=\dfrac13,
\qquad
\int_0^1\int_y^1 x\,dx\,dy
=\int_0^1\dfrac{1-y^2}{2}\,dy=\dfrac13.
$$

::grafico{poligoni="0,0 1,0 1,1" linee="0,0 1,1 1,0 0,0;0.7,0 0.7,0.7;0.3,0.3 1,0.3" xmin=-0.12 xmax=1.22 ymin=-0.12 ymax=1.16 uguale=1 titolo="El triángulo $D$ con una sección vertical en $x=\dfrac7{10}$ y otra horizontal en $y=\dfrac3{10}$."}

:::

:::attenzione
Para entender la función de la integrabilidad absoluta, considérese $a(i,j)=\mathbf1_{\{j=i\}}-\mathbf1_{\{j=i+1\}}$ en los naturales positivos, con la medida de conteo en ambas variables. La suma respecto de $j$ para $i$ fijo vale cero, porque cada fila contiene un $1$ y un $-1$. La suma respecto de $i$ para $j$ fijo vale uno para $j=1$ y cero para $j\ge2$, porque en la primera columna falta la contribución negativa. Las dos sumas iteradas dan, pues, cero y uno. La suma de $|a(i,j)|$ es infinita, de modo que no se cumple la hipótesis del teorema de Fubini.
:::

:::esempio{titolo="Cálculo de la integral a partir de la medida de los conjuntos de nivel"}
Sea $f(x)=\sqrt{x}$ en $(0,4)$. Para $x$ fijo, la integral de la función indicadora de la condición $0<t<f(x)$ respecto de $t$ es igual a $f(x)$. La indicadora es medible y no negativa, por lo que el teorema de Tonelli permite integrar primero respecto de $x$. Para $0<t<2$, la condición $\sqrt{x}>t$ equivale a $t^2<x<4$. La sección tiene, por tanto, medida $4-t^2$. Para $t\ge2$, la sección es vacía. Se deduce que
$$
\int_0^4\sqrt{x}\,dx
=\int_0^2 (4-t^2)\,dt
=\frac{16}{3}.
$$
El cálculo reduce la integral a medir, para cada altura, el conjunto de puntos en los que la función supera esa altura. La misma construcción es válida para una función medible no negativa en un espacio de medida sigma-finito. Para cada altura $t$, la contribución es la medida de $\{f>t\}$. La fórmula resulta útil cuando se conocen estas medidas, incluso si los valores de $f$ se distribuyen en conjuntos de forma irregular.
:::

## Integrales que dependen de un parámetro

::::teorema{#parametri titolo="Derivación bajo el signo integral"}
Sea $I$ un intervalo abierto. Supongamos que $F(t,x)$ es real, medible respecto de $x$ para cada $t$ e integrable respecto de $x$ para algún valor $t_0$. Supongamos además que $t\mapsto F(t,x)$ es diferenciable en $I$ para todo $x$ fuera de un conjunto fijo de medida nula. Supongamos, por último, que en cada subintervalo compacto de $I$ existe una función integrable que acota superiormente a $|\partial_tF(t,x)|$ de manera simultánea para todos los parámetros del subintervalo, salvo en un conjunto de medida nula de valores de $x$. Entonces
$$
\frac d{dt}\int F(t,x)\,d\mu(x)=\int\partial_tF(t,x)\,d\mu(x).
$$
Para $t>0$, al derivar $\int_0^\infty e^{-tx}\,dx=\dfrac1t$ se obtiene $\int_0^\infty xe^{-tx}\,dx=\dfrac1{t^2}$.

:::dimostrazione
Se utiliza la mayorante de la derivada para acotar los cocientes incrementales. Para todo $t\in I$, el segmento que une $t_0$ y $t$ está contenido en un subintervalo compacto $J$ de $I$. Al aplicar el **teorema del valor medio** respecto de $t$ se obtiene $|F(t,x)-F(t_0,x)|\le |t-t_0|g_J(x)$ en casi todas partes, donde $g_J$ es la mayorante integrable en el compacto. Como $F(t_0,\cdot)$ es integrable, también lo es $F(t,\cdot)$.

Fijado $t$, elijamos un intervalo compacto $K\subset I$ que contenga a $t$ en su interior. Para $h\ne0$ suficientemente pequeño en valor absoluto, el segmento de $t$ a $t+h$ está contenido en $K$. Una segunda aplicación del teorema del valor medio da
$$
\left|\frac{F(t+h,x)-F(t,x)}{h}\right|\le g_K(x)
$$
en casi todas partes, con la misma mayorante para todos estos incrementos. Los cocientes son medibles respecto de $x$ y, por diferenciabilidad, convergen en casi todas partes a $\partial_tF(t,x)$. A cada sucesión de incrementos que tiende a cero se le aplica el teorema de la **convergencia dominada**. El límite de las integrales de los cocientes es la integral de la derivada parcial, de modo que el límite del cociente incremental de la integral existe y tiene el valor indicado en el enunciado.
:::
::::

:::osservazione
La cota de la derivada puede depender del entorno del valor del parámetro en el que se desea derivar. En el caso exponencial, fijado $t_*>0$, se eligen los valores de $t$ entre $\dfrac{t_*}{2}$ y $\dfrac{3t_*}{2}$. Por el teorema del valor medio, los cocientes incrementales están dominados por $x e^{-\dfrac{t_*}{2}x}$. Esta cota se utiliza antes de pasar al límite. Para cada $x$, el cociente incremental converge a $-xe^{-t_*x}$. El teorema de la convergencia dominada justifica el paso de la derivada de la integral a la integral de la derivada.

::grafico{f="x*exp(-x/2);x*exp(-x);x*exp(-3*x/2)" xmin=0 xmax=9 ymin=0 ymax=0.84 legenda="xe^{-x/2};xe^{-x};xe^{-3x/2}" titolo="Para $t$ comprendido entre $\dfrac12$ y $\dfrac32$, la función $xe^{-\dfrac x2}$ domina a $|\partial_t e^{-tx}|$."}

Para calcular una integral mediante una primitiva respecto del parámetro se necesita también un valor inicial. Sea $G(t)=\int_0^1\dfrac{\log(1+tx)}{x}\,dx$ para $t>-1$. En un intervalo compacto contenido en $(-1,\infty)$, la derivada del integrando es $\dfrac1{1+tx}$ y está uniformemente acotada en $(0,1)$. Por tanto, $G'(t)=\dfrac{\log(1+t)}{t}$ para $t\ne0$ y $G'(0)=1$. Del valor $G(0)=0$ se deduce $G(t)=\int_0^t\dfrac{\log(1+s)}{s}\,ds$, donde el integrando se ha extendido por continuidad en cero.
:::

:::esempio{titolo="Diferencia de exponenciales dividida por la variable"}
Para $t>0$, considérese
$$
H(t)=\int_0^\infty \frac{e^{-x}-e^{-tx}}{x}\,dx .
$$
El integrando es medible respecto de $x$ y diferenciable respecto de $t$ para todo $x>0$. En $t=1$ es idénticamente nulo, por lo que es integrable para al menos un valor del parámetro. Su derivada respecto de $t$ es $e^{-tx}$. En un intervalo compacto $[a,b]\subset(0,\infty)$, la función $e^{-ax}$ es una mayorante de la derivada para todo $t$ y su integral vale $\dfrac1a$. Se cumplen, por tanto, las hipótesis de la derivación bajo el signo integral y se obtiene
$$
H'(t)=\int_0^\infty e^{-tx}\,dx=\frac1t .
$$
Al integrar respecto del parámetro entre $1$ y $t$ se obtiene $H(t)=\log t$. La elección de un valor inicial en el que se anula el numerador permite aplicar el teorema directamente a la diferencia. Si se separasen las dos exponenciales, se obtendrían dos integrales divergentes cerca de cero, porque cada numerador tiende a uno.
:::
