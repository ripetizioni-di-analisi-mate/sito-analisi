---
titolo: "Estimación puntual y máxima verosimilitud"
sommario: "Estimadores, error cuadrático medio, método de los momentos y máxima verosimilitud, con ejemplos de consistencia y eficiencia."
---

En cinco turnos elegidos al azar, una oficina técnica registra $1,0,2,1,1$ solicitudes de intervención y quiere saber cuántas recibe por término medio en un turno, teniendo en cuenta todos los turnos y no solo los cinco observados. La media de los cinco recuentos vale $1$ y este número se utiliza como valor aproximado de la media de todos los turnos. Un número calculado a partir de los datos para aproximar una magnitud desconocida de la población se llama estimación puntual y es el objeto de este capítulo.

El capítulo responde a dos preguntas. La primera es qué regla se utiliza para calcular la estimación. Para responderla se presentan el método de los momentos y el método de máxima verosimilitud, que proporcionan una regla para cada modelo cuya distribución se conoce salvo por un parámetro. La segunda es de qué magnitud es el error de la regla. Para responderla se calculan el sesgo, es decir, cuánto se aparta en promedio la estimación del valor verdadero, y el error cuadrático medio. Por ejemplo, para los datos $2,5,8$, la suma de los cuadrados de las desviaciones respecto a la media vale $18$. Al dividir por $3$ se obtiene $6$ y al dividir por $2$ se obtiene $9$. Solo la segunda regla da en promedio el valor de la varianza de la población.

Para calcular esperanzas y varianzas se utilizan las variables aleatorias de los capítulos 5 a 7 y los resultados sobre la media muestral del capítulo 8. En el capítulo 10 se parte de un estimador y de su distribución para construir un intervalo de valores que contiene el parámetro con una probabilidad fijada, por ejemplo, $0{,}95$. En los contrastes de hipótesis del capítulo 11 y en la regresión del capítulo 12 se utilizan los estimadores de este capítulo, en particular la media muestral $\bar X$ y la varianza muestral corregida $S^2$.

## Parámetro, estimador y estimación

:::definizione{#stimatore titolo="Estimador y estimación observada"}
De $20$ piezas inspeccionadas en una línea de producción, $3$ son defectuosas. Se desconoce la probabilidad $p$ de que una pieza de la línea sea defectuosa. Para la pieza $i$ se toma $X_i=1$ si es defectuosa y $X_i=0$ en caso contrario, de modo que $X_i$ sigue una distribución de Bernoulli de parámetro $p$ (capítulo 5). Cada valor de $p$ entre $0$ y $1$ da lugar a una distribución distinta para los datos. Por ejemplo, si $p=0{,}1$, una pieza es defectuosa con probabilidad $0{,}1$ y, si $p=0{,}2$, con probabilidad $0{,}2$.

El conjunto de distribuciones posibles de los datos, una por cada valor de un número desconocido, se llama modelo estadístico. El número desconocido es el **parámetro** del modelo y, en un modelo cualquiera, se denota por $\theta$, que se lee «theta». En el ejemplo, $\theta=p$. El conjunto de valores admisibles de $\theta$ se llama espacio paramétrico y se denota por $\Theta$, «theta mayúscula». En el ejemplo, $\Theta=[0,1]$. El parámetro tiene un valor fijo que se desconoce antes de observar los datos.

Las variables $X_1,\ldots,X_n$ representan los valores de las $n$ observaciones antes de recoger los datos. Un estadístico es una función de las observaciones y de cantidades conocidas (capítulo 8). En el ejemplo, la proporción de piezas defectuosas de la muestra, $\dfrac{X_1+\cdots+X_{20}}{20}$, es un estadístico elegido para aproximar $p$. En general, un **estimador** de $\theta$ es un estadístico $T=T(X_1,\ldots,X_n)$ elegido para aproximar $\theta$. Al sustituir las observaciones por sus valores observados $x_1,\ldots,x_n$ se obtiene la **estimación** $t=T(x_1,\ldots,x_n)$. En el ejemplo, $t=\dfrac{3}{20}=0{,}15$.

El estimador es una variable aleatoria porque en otras $20$ piezas puede haber $1$ o $5$ defectuosas y la proporción cambia. La estimación es el número ya calculado a partir de la muestra observada.

Cuando se estima una media, $\bar X$ denota la media muestral como variable aleatoria y $\bar x$ representa la media de los valores observados. Para un parámetro genérico también se escribe $\widehat{\theta}$, que se lee «theta sombrero». El contexto indica si se trata de la regla o de su valor para los datos observados.

En el resto del capítulo se comparan distintos estimadores de un mismo parámetro y se presentan dos métodos para construirlos. Los intervalos de confianza del capítulo 10 se construyen a partir de un estimador y de su distribución.
:::

:::esempio{titolo="Dos estimaciones a partir de los mismos datos"}
En cinco turnos elegidos de forma independiente se registran $1,0,2,1,1$ solicitudes de intervención. Para estimar el número medio de solicitudes por turno se utiliza $\bar X$ y con estos datos se obtiene $\bar x=1$. En cambio, para estimar la probabilidad de que en un turno haya al menos una solicitud se utiliza la media de los indicadores $\mathbf{1}_{\{X_i\ge 1\}}$, que valen $1$ en los turnos con al menos una solicitud y $0$ en los demás. La estimación correspondiente es $\dfrac45$, porque cuatro de los cinco turnos cumplen la condición. Los dos números estiman parámetros distintos. El primero indica cuántas solicitudes se reciben por término medio en un turno y el segundo en qué fracción de los turnos se recibe al menos una solicitud.

::grafico{xmin=-0.35 xmax=5.8 ymin=-0.35 ymax=2.6 nomi="i,xᵢ" punti="1,1;2,0;3,2;4,1;5,1" segmenti="1,0,1,1;3,0,3,2;4,0,4,1;5,0,5,1" linee="0.6,1 5.35,1" titolo="La línea horizontal indica la media de una solicitud por turno. Los puntos por encima de cero indican los cuatro turnos con al menos una solicitud."}
:::

:::osservazione
En otros cinco turnos, el estimador $\bar X$ toma otro valor. La distribución de un estimador $T$, calculada suponiendo que los datos siguen la distribución del modelo para cierto valor de $\theta$, se llama distribución muestral de $T$. Se escriben $E_\theta[T]$ y $\operatorname{Var}_\theta(T)$ para indicar que la esperanza y la varianza se calculan suponiendo que $\theta$ es el valor verdadero del parámetro.

Dos reglas pueden dar la misma estimación en una muestra y tener distribuciones muestrales distintas. Para los datos $1,0,2,1,1$, la media vale $1$ y la primera observación también vale $1$, por lo que las dos reglas dan la misma estimación. Sin embargo, al considerarlas como variables aleatorias, $X_1$ tiene varianza $\sigma^2$, la varianza de una sola observación, mientras que $\bar X$ tiene varianza $\dfrac{\sigma^2}{5}$ (capítulo 8, distribución de la media). Por tanto, si $\sigma^2>0$, en otra muestra la primera observación se aleja en promedio del valor esperado más que la media muestral.
:::

:::attenzione
Un estimador se calcula únicamente a partir de las observaciones y de cantidades conocidas. La expresión $X_1-\mu$ tiene esperanza cero cuando $E[X_1]=\mu$, pero contiene el parámetro desconocido $\mu$. Para calcularla con los datos $1,0,2,1,1$ haría falta conocer el valor de $\mu$, que es precisamente lo que se busca, por lo que la expresión no es un estadístico y no puede utilizarse como estimador.

La expresión $X_1-\mu$ solo se puede calcular cuando se conoce $\mu$. Por ejemplo, si $\mu$ es la masa certificada de una pesa patrón y $X_1$ es la medida de su masa en una balanza, $X_1-\mu$ es el error de medida. En cambio, la desviación $X_1-\bar X$ se calcula a partir de los datos y en el ejemplo de los turnos vale $1-1=0$. Es un estadístico, pero no estima ningún parámetro, ya que solo indica cuánto se aleja la primera observación de la media de la muestra.
:::

## Sesgo y error cuadrático medio

:::definizione{#eqm titolo="Sesgo e insesgadez"}
Sean $X_1,X_2,X_3$ tres observaciones con media $\mu$ y considérese el estimador $T=\dfrac{X_1+X_2+X_3}{4}$, que divide la suma por $4$ en lugar de por $3$. Por la linealidad de la esperanza, $E[T]=\dfrac{3\mu}{4}$. Si $\mu=8$, se tiene $E[T]=6$, por lo que las estimaciones valen en promedio $6$ mientras que el parámetro vale $8$, y la desviación media es $6-8=-2$.

Si $T$ tiene esperanza finita, el **sesgo** de $T$ es la diferencia media con signo entre el estimador y el parámetro
$$
b_\theta(T)=E_\theta[T]-\theta.
$$
En el ejemplo, $b_\mu(T)=\dfrac{3\mu}{4}-\mu=-\dfrac{\mu}{4}$, que para $\mu=8$ vale $-2$. Cuando el sesgo es positivo, las estimaciones superan en promedio al parámetro. Cuando es negativo, son en promedio inferiores.

El estimador es **insesgado** si el sesgo vale cero para todo $\theta\in\Theta$. Por ejemplo, $\bar X=\dfrac{X_1+X_2+X_3}{3}$ tiene esperanza $\mu$ para todo $\mu$, por lo que es insesgado. La insesgadez es una propiedad de la regla y se comprueba calculando la esperanza en función de $\theta$, sin conocer el valor verdadero del parámetro.

El sesgo indica en cuánto se equivoca en promedio una regla. Más adelante, en el teorema sobre la varianza muestral, se utiliza para elegir entre el divisor $n$ y el divisor $n-1$.
:::

::::teorema{#scomposizione-mse titolo="Descomposición del error cuadrático medio"}
Un estimador insesgado con varianza $100$ da estimaciones que en promedio coinciden con $\theta$, pero que tienen una desviación típica de $10$ en torno a $\theta$. Para medir conjuntamente el sesgo y la dispersión se utiliza la media del cuadrado del error $T-\theta$.

Para un estimador real $T$ con $E_\theta[T^2]$ finito, el **error cuadrático medio** es $MSE_\theta(T)=E_\theta[(T-\theta)^2]$. La sigla procede del inglés mean squared error. Se tiene
$$
MSE_\theta(T)=\operatorname{Var}_\theta(T)+b_\theta(T)^2.
$$
La varianza indica cuánto se dispersan las estimaciones en torno a la esperanza del estimador. El cuadrado del sesgo indica cuánto dista esta esperanza del parámetro. Para un estimador insesgado, el segundo término es nulo, de modo que comparar los errores cuadráticos medios de dos estimadores insesgados equivale a comparar sus varianzas. Por tanto, el estimador insesgado con varianza $100$ tiene error cuadrático medio $100$.

El error cuadrático medio permite también comparar un estimador insesgado con uno sesgado, como en el ejemplo siguiente.

:::dimostrazione
Se escribe el error $T-\theta$ como suma de una desviación respecto a la esperanza y una constante. Tomando $m=E_\theta[T]$, al desarrollar el cuadrado y aplicar la linealidad de la esperanza se obtiene
$$
\begin{aligned}
E_\theta[(T-\theta)^2]
&= E_\theta[((T-m)+(m-\theta))^2]\\[6pt]
&= E_\theta[(T-m)^2]
+2(m-\theta)E_\theta[T-m]+(m-\theta)^2\\[6pt]
&= \operatorname{Var}_\theta(T)+(m-\theta)^2 .
\end{aligned}
$$
El término mixto vale cero porque $E_\theta[T-m]=m-m=0$. La cantidad $m-\theta$ es el sesgo.
:::
::::

:::esempio{titolo="Comparación de dos reglas de estimación"}
Para un valor dado de $\theta$, el estimador $T$ es insesgado y tiene varianza $5$. El estimador $U$ tiene esperanza $\theta-1$, por lo que su sesgo es $-1$, y tiene varianza $3$. Los errores cuadráticos medios valen
$$
MSE_\theta(T)=5+0^2=5,\qquad
MSE_\theta(U)=3+(-1)^2=4.
$$
Para este valor de $\theta$, la varianza de $U$ es $2$ unidades menor que la de $T$, mientras que el cuadrado del sesgo solo añade $1$, de modo que $U$ tiene el menor error. Para concluir que $U$ es preferible para todos los valores del parámetro hay que repetir la comparación para cada $\theta\in\Theta$. El último ejemplo del capítulo muestra un caso en el que el resultado de la comparación cambia con $\theta$.

::grafico{f="exp(-x*x/10)/sqrt(10*PI);exp(-(x+1)^2/6)/sqrt(6*PI)" xmin=-8 xmax=7 ymin=-0.03 ymax=0.29 nomi="t,y" punti="0,0,pieno,θ" segmenti="-1,0,-1,0.2303" legenda="f_T;f_U" titolo="Densidades de $T$ y $U$, suponiendo que ambas variables son normales, para $\theta=0$. La densidad de $T$ está centrada en $0$ y tiene varianza $5$. La de $U$ está centrada en $-1$, es más estrecha y tiene varianza $3$."}
:::

## Media y varianza muestrales

:::teorema{#media-corretta titolo="Esperanza y varianza de la media muestral"}
Sean $X_1,\ldots,X_n$ variables aleatorias independientes e idénticamente distribuidas, con media $\mu$ y varianza finita $\sigma^2$. La media muestral es un estimador insesgado de $\mu$ y tiene varianza
$$
E[\bar X]=\frac{1}{n}\sum_{i=1}^nE[X_i]=\mu,\qquad
\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}.
$$
La fórmula de la esperanza se deduce de su linealidad. La fórmula de la varianza se deduce de la independencia, que anula las covarianzas entre observaciones distintas (capítulo 7), y coincide con el resultado del capítulo 8 sobre la distribución de la media. Con $n=16$ y $\sigma^2=36$, el error estándar de $\bar X$, es decir, su desviación típica, vale $\sqrt{\dfrac{36}{16}}=1{,}5$.

Como la varianza es $\dfrac{\sigma^2}{n}$, el error estándar disminuye como $\dfrac{1}{\sqrt n}$. Por tanto, para reducirlo a la mitad se necesita cuadruplicar el número de observaciones. Por ejemplo, con $n=64$ y $\sigma^2=36$ el error estándar vale $\sqrt{\dfrac{36}{64}}=0{,}75$.

::grafico{f="exp(-(x-20)^2/72)/(6*sqrt(2*PI));exp(-(x-20)^2/18)/(3*sqrt(2*PI));exp(-(x-20)^2/4.5)/(1.5*sqrt(2*PI))" xmin=0 xmax=41 ymin=-0.03 ymax=0.31 nomi="x̄,y" legenda="n=1;n=4;n=16" titolo="Densidad de $\bar X$ para una población normal con $\mu=20$ y $\sigma^2=36$. Para $n=1$, $4$ y $16$, las desviaciones típicas valen $6$, $3$ y $1{,}5$."}
:::

::::teorema{#varianza-corretta titolo="Insesgadez de la varianza muestral"}
Para estimar la varianza $\sigma^2$ de la población se puede partir de la varianza descriptiva del capítulo 2, que divide por $n$ la suma de los cuadrados de las desviaciones respecto a la media. El teorema muestra que esta regla da en promedio un valor menor que $\sigma^2$. Por ejemplo, para $n=3$ su esperanza vale $\dfrac23\sigma^2$.

Sea una muestra de tamaño $n>1$ formada por observaciones independientes e idénticamente distribuidas, con media $\mu$ y varianza finita $\sigma^2$. Se denota por $D=\sum_{i=1}^n(X_i-\bar X)^2$ la suma de los cuadrados de las desviaciones respecto a la media muestral. Entonces
$$
E[D]=(n-1)\sigma^2,\qquad
E[S^2]=\sigma^2,\qquad S^2=\frac{D}{n-1}.
$$
El estadístico $S^2$ es la **varianza muestral corregida** y es un estimador insesgado de $\sigma^2$. En cambio, con el divisor $n$, el estadístico $V_n=\dfrac{D}{n}$ tiene esperanza $\dfrac{n-1}{n}\sigma^2$, por lo que su sesgo vale $\dfrac{n-1}{n}\sigma^2-\sigma^2=-\dfrac{\sigma^2}{n}$.

El estadístico $S^2$ es el estimador de la varianza utilizado en los intervalos de confianza del capítulo 10 y en los contrastes de hipótesis del capítulo 11 cuando se desconoce $\sigma^2$.

:::dimostrazione
Se escriben las desviaciones respecto a la media muestral en función de las desviaciones respecto a la media de la población, $X_i-\bar X=(X_i-\mu)-(\bar X-\mu)$. Al elevar al cuadrado y sumar sobre $i$ se obtiene
$$
D=\sum_{i=1}^n(X_i-\mu)^2-2(\bar X-\mu)\sum_{i=1}^n(X_i-\mu)+n(\bar X-\mu)^2.
$$
Como $\sum_i(X_i-\mu)=n\bar X-n\mu=n(\bar X-\mu)$, el término central vale $-2n(\bar X-\mu)^2$, por lo que
$$
D=\sum_{i=1}^n(X_i-\mu)^2-n(\bar X-\mu)^2.
$$
Cada término $(X_i-\mu)^2$ tiene esperanza $\sigma^2$ por definición de varianza, de modo que el primer sumando tiene esperanza $n\sigma^2$. Como $\bar X$ tiene esperanza $\mu$ y varianza $\dfrac{\sigma^2}{n}$, el segundo sumando tiene esperanza $nE[(\bar X-\mu)^2]=n\cdot\dfrac{\sigma^2}{n}=\sigma^2$. Por tanto, $E[D]=n\sigma^2-\sigma^2=(n-1)\sigma^2$ y al dividir por $n-1$ se obtiene $E[S^2]=\sigma^2$.
:::
::::

:::esempio{titolo="La misma suma con dos divisores"}
Para los datos $2,5,8$, la media observada vale $5$. Las desviaciones son $-3,0,3$ y la suma de sus cuadrados vale $18$. La varianza muestral corregida observada es $s^2=\dfrac{18}{2}=9$, mientras que con el divisor $n$ se obtiene $v_n=\dfrac{18}{3}=6$. Los dos números se calculan con las mismas desviaciones y responden a dos preguntas distintas. El valor $6$ es la varianza descriptiva de los tres datos, es decir, la media de los cuadrados de sus desviaciones (capítulo 2). El valor $9$ es la estimación de la varianza de la población de la que proceden los datos, obtenida con una regla insesgada.
:::

:::attenzione
Si se conoce la media $\mu$ de la población, las desviaciones se calculan respecto a $\mu$ y no respecto a $\bar X$. Cada $(X_i-\mu)^2$ tiene esperanza $\sigma^2$, por lo que el estadístico $\dfrac1n\sum_i(X_i-\mu)^2$ tiene esperanza $\sigma^2$ y ya es insesgado. Por ejemplo, si se sabe que $\mu=4$ y los datos son $2,5,8$, las desviaciones respecto a $4$ son $-2,1,4$ y la estimación de $\sigma^2$ es $\dfrac{4+1+16}{3}=7$. El divisor $n-1$ solo es necesario cuando se usan las desviaciones respecto a la media estimada $\bar X$.
:::

:::attenzione
La desviación típica $\sigma$ se estima mediante $S=\sqrt{S^2}$. Como $\operatorname{Var}(S)=E[S^2]-E[S]^2\ge0$, se tiene $E[S]^2\le E[S^2]=\sigma^2$, por lo que $E[S]\le\sigma$. La igualdad solo se cumple cuando $\operatorname{Var}(S)=0$, es decir, cuando $S$ toma siempre el mismo valor. Por tanto, aunque $S$ es la raíz de un estimador insesgado, tiene sesgo negativo salvo cuando es constante.

Por ejemplo, se extraen dos observaciones independientes de una población que toma los valores $-1$ y $1$ con probabilidad $\dfrac12$ cada uno, con media $0$ y varianza $\sigma^2=1$. Se tiene $S^2=\dfrac{(X_1-X_2)^2}{2}$, que vale $0$ si las dos observaciones son iguales y $2$ si son distintas, cada caso con probabilidad $\dfrac12$. Por tanto, $E[S^2]=1=\sigma^2$, mientras que $E[S]=\dfrac12\cdot0+\dfrac12\sqrt2\approx0{,}71$, que es menor que $\sigma=1$.
:::

## Método de los momentos

:::definizione{#momenti titolo="Ecuaciones de los momentos"}
Supongamos que los datos $1,4,7$ proceden de una distribución uniforme en $[0,\theta]$ con $\theta$ desconocido. La media de esta distribución es $\dfrac\theta2$ (capítulo 6), mientras que la media observada es $\dfrac{1+4+7}{3}=4$. Al hacer $\dfrac\theta2=4$ se obtiene la estimación $\theta=8$.

El momento de orden $j$ de $X$, donde $j$ es un entero positivo, es $m_j(\theta)=E_\theta[X^j]$. El momento de orden $1$ es la media. A partir de los datos se calcula la correspondiente media de las potencias, llamada **momento empírico** de orden $j$
$$
m_j(\theta)=E_\theta[X^j],\qquad
\widehat m_j=\frac{1}{n}\sum_{i=1}^n X_i^j.
$$
El **método de los momentos** toma como estimación el valor de $\theta$ para el que los momentos de la distribución coinciden con los momentos empíricos. Se plantean tantas ecuaciones como parámetros desconocidos, utilizando los momentos de orden $1,2,\ldots$, que deben ser finitos. Con un solo parámetro se resuelve la ecuación $E_\theta[X]=\bar x$, como en el ejemplo de la distribución uniforme. Con dos parámetros se añade la ecuación $E_\theta[X^2]=\widehat m_2$.

El sistema puede tener varias soluciones o tener una solución fuera del espacio paramétrico. El segundo ejemplo que se presenta a continuación ilustra este último caso.

El método proporciona un estimador siempre que los momentos de la distribución se puedan expresar en función de los parámetros y solo requiere resolver ecuaciones. En el apartado «Soporte dependiente del parámetro» se muestra un caso en el que la estimación obtenida es menor que uno de los valores observados y el método de máxima verosimilitud da una estimación mejor.
:::

:::esempio{titolo="Una media con dos interpretaciones"}
Para una muestra de una distribución de Poisson se tiene $E_\lambda[X]=\lambda$, por lo que el método de los momentos da $\widehat\lambda=\bar X$. En cambio, para una muestra de una distribución exponencial de tasa $\lambda>0$ se cumple $E_\lambda[X]=\dfrac1\lambda$ (capítulo 6), de modo que se obtiene $\widehat\lambda=\dfrac{1}{\bar X}$ para $\bar X>0$. Si la media observada es $4$ en ambos casos, las estimaciones son $4$ y $\dfrac14$. La ecuación que hay que resolver cambia con la distribución, porque la media de la distribución es $\lambda$ en el primer caso y $\dfrac1\lambda$ en el segundo. En el modelo exponencial, $\dfrac1\lambda$ es la duración media, así que, si la media se expresa en minutos, la tasa $\lambda$ se expresa en $\mathrm{min}^{-1}$, es decir, por minuto.
:::

:::esempio{titolo="Dos momentos para la media y la varianza"}
Para una distribución normal $N(\mu,\sigma^2)$ con ambos parámetros desconocidos se tiene $E[X]=\mu$ y $E[X^2]=\operatorname{Var}(X)+E[X]^2=\sigma^2+\mu^2$. La primera ecuación da $\widehat\mu=\bar X$. Al sustituir en la segunda se obtiene
$$
\widehat{\sigma^2}=\frac{1}{n}\sum_{i=1}^n X_i^2-\bar X^2
=\frac{1}{n}\sum_{i=1}^n (X_i-\bar X)^2.
$$
La segunda igualdad se comprueba desarrollando el cuadrado, lo que da $\dfrac1n\sum_i(X_i-\bar X)^2=\dfrac1n\sum_iX_i^2-2\bar X\cdot\bar X+\bar X^2=\dfrac1n\sum_iX_i^2-\bar X^2$. Con los datos $1,3,5$ se tiene $\widehat\mu=3$ y $\widehat{\sigma^2}=\dfrac{1+9+25}{3}-9=\dfrac{35}{3}-9=\dfrac83$.

El estimador obtenido divide por $n$, por lo que coincide con el estimador $V_n$ del teorema sobre la varianza muestral y tiene sesgo $-\dfrac{\sigma^2}{n}$. El modelo normal exige además que $\sigma^2>0$. Si todos los datos son iguales, por ejemplo, $2,2,2$, se obtiene $\widehat{\sigma^2}=0$, que no pertenece al espacio paramétrico, por lo que el sistema no tiene una solución admisible.
:::

## Verosimilitud y búsqueda del máximo

:::definizione{#verosimiglianza titolo="Verosimilitud y logaritmo de la verosimilitud"}
Dos bombillas del mismo tipo duran $1$ año y $3$ años. Se supone que la duración sigue una distribución exponencial de tasa $\lambda$, con densidad $\lambda e^{-\lambda x}$ para $x>0$ (capítulo 6). Las dos duraciones son independientes, por lo que la densidad conjunta evaluada en los datos es el producto de las densidades (capítulo 7)
$$
\lambda e^{-\lambda\cdot1}\cdot\lambda e^{-\lambda\cdot3}=\lambda^2e^{-4\lambda}.
$$
Para $\lambda=\dfrac12$, esta cantidad vale $\dfrac{e^{-2}}{4}\approx0{,}034$ y para $\lambda=1$ vale $e^{-4}\approx0{,}018$. Por tanto, la densidad en los datos observados es aproximadamente $1{,}8$ veces mayor si $\lambda=\dfrac12$ que si $\lambda=1$.

Fijadas las observaciones $x_1,\ldots,x_n$, la **verosimilitud** es la función que asigna a cada valor $\theta$ del parámetro la densidad conjunta evaluada en los datos o, en el caso discreto, la masa de probabilidad conjunta. Para una muestra de observaciones independientes con densidad común $f_\theta$, o con función de masa común denotada de la misma forma, se cumple
$$
L(\theta;x_1,\ldots,x_n)=\prod_{i=1}^n f_\theta(x_i).
$$
En el ejemplo de las bombillas, $L(\lambda)=\lambda^2e^{-4\lambda}$, y con $n$ duraciones cuya suma es $s$ se obtiene $L(\lambda)=\lambda^ne^{-\lambda s}$.

Una **estimación de máxima verosimilitud** es un punto del espacio paramétrico en el que $L$ alcanza su valor máximo. Donde $L$ es positiva, se considera el logaritmo de la verosimilitud $\ell(\theta)=\log L(\theta)$. El logaritmo es estrictamente creciente, por lo que $L$ y $\ell$ alcanzan el máximo en los mismos puntos. Además, el logaritmo transforma el producto en una suma y la derivada de una suma se calcula término a término. En el ejemplo, $\ell(\lambda)=2\log\lambda-4\lambda$. El máximo se alcanza en $\lambda=\dfrac12$, como muestra el cálculo del ejemplo «Estimación de la tasa de una distribución exponencial».

El método se utiliza en cualquier modelo del que se sepa escribir la función de densidad o de masa. En el apartado siguiente se aplica a los modelos de Bernoulli, exponencial, de Poisson y normal.
:::

:::osservazione
Una constante aditiva en el logaritmo de la verosimilitud que no depende del parámetro deja inalterados los puntos de máximo, porque desplaza todos los valores de $\ell$ en la misma cantidad y deja inalterada la diferencia entre los valores en dos puntos. Por ejemplo, si $K$ sigue una distribución binomial con número de ensayos conocido $n$, observar $K=k$ introduce en la verosimilitud el coeficiente $\binom nk$. Para $n=10$ y $k=3$, el coeficiente vale $\binom{10}{3}=120$ y añade $\log120$ a cada valor de $\ell$. Como el coeficiente depende de los datos y de $n$, pero no de $p$, para optimizar basta con los términos $k\log p$ y $(n-k)\log(1-p)$.
:::

:::attenzione
La ecuación $\ell'(\theta)=0$ permite localizar los puntos de máximo que están en el interior del espacio paramétrico y en los que $\ell$ es derivable. Sin embargo, el máximo puede alcanzarse en un extremo del espacio paramétrico o puede no existir.

Para $L(\theta)=\theta^3$ con $\Theta=[0,1]$, la derivada $3\theta^2$ es positiva para $0<\theta<1$, por lo que no se anula en el interior, y el máximo se alcanza en el extremo $\theta=1$, donde $L$ vale $1$. Con $\Theta=(0,1)$, la función se aproxima a $1$ cuando $\theta\to1$ sin alcanzar ese valor, por lo que no tiene máximo.
:::

:::osservazione
La verosimilitud es una función de $\theta$ que se calcula manteniendo fijos los datos, y su integral respecto a $\theta$ puede ser distinta de $1$. En el caso de las bombillas, $\int_0^{+\infty}\lambda^2e^{-4\lambda}\,d\lambda=\dfrac{2}{4^3}=\dfrac{1}{32}$. Por tanto, el valor $L\!\left(\dfrac12\right)\approx0{,}034$ no es la probabilidad de que $\lambda$ valga $\dfrac12$ y la verosimilitud solo sirve para comparar entre sí los valores del parámetro.
:::

:::esempio{titolo="Comparación de valores discretos del parámetro"}
Considérense únicamente las probabilidades de éxito $\dfrac14$ y $\dfrac12$. En tres ensayos de Bernoulli independientes se observan, en este orden, dos éxitos y un fracaso. En este modelo, el espacio paramétrico contiene dos puntos, por lo que se comparan los dos valores de la verosimilitud.

$$
L\!\left(\frac14\right)=\left(\frac14\right)^2\frac34=\frac{3}{64},
\qquad
L\!\left(\frac12\right)=\left(\frac12\right)^3=\frac18 .
$$

Como $\dfrac18=\dfrac{8}{64}>\dfrac{3}{64}$, el valor del parámetro que maximiza la verosimilitud es $\dfrac12$. Si solo se observara el número de éxitos, cada uno de los dos valores se multiplicaría por $3$, es decir, por el número de secuencias con dos éxitos en tres ensayos. La comparación daría el mismo resultado.

En cambio, si el modelo admitiera cualquier $p\in[0,1]$, el máximo se alcanzaría en $\dfrac23$, es decir, en la proporción de éxitos observada.

::grafico{curve="t,t*t*(1-t),0,1" xmin=-0.1 xmax=1.12 ymin=-0.02 ymax=0.19 nomi="p,L" punti="0.25,0.046875,pieno;0.5,0.125,pieno;0.666667,0.148148,vuoto" segmenti="0.25,0,0.25,0.046875;0.5,0,0.5,0.125;0.666667,0,0.666667,0.148148" etichette="0.21,-0.012,¼;0.47,-0.012,½;0.64,-0.012,⅔" legenda="L(p)=p^2(1-p)" titolo="Verosimilitud de los datos observados. En los puntos admisibles vale $\dfrac{3}{64}$ en $\dfrac14$ y $\dfrac18$ en $\dfrac12$. En todo el intervalo $[0,1]$, el máximo $\dfrac{4}{27}$ se alcanza en $\dfrac23$."}
:::

:::osservazione{#invarianza-mle titolo="Estimación tras un cambio de parámetro"}
El modelo exponencial se escribe en función de la tasa $\lambda$ o de la duración media $\eta=\dfrac1\lambda$, donde $\eta$ se lee «eta». Si la estimación de máxima verosimilitud de la tasa es $\dfrac14$ por minuto, la de la duración media es $4$ minutos.

En un modelo cualquiera, sea $\eta=g(\theta)$ un nuevo parámetro, con $g$ biyectiva, es decir, tal que a cada valor admisible de $\eta$ le corresponde un único valor de $\theta$. La verosimilitud en función de $\eta$ es $L(g^{-1}(\eta))$, por lo que toma en el punto $\eta=g(\theta)$ el mismo valor que $L$ toma en $\theta$. Por tanto, si el máximo respecto a $\theta$ se alcanza en $\widehat\theta$, el máximo respecto a $\eta$ se alcanza en $g(\widehat\theta)$.

En cambio, la insesgadez, que depende de la esperanza, se comprueba por separado para cada parámetro. En el modelo exponencial, $\bar X$ es un estimador insesgado de $\eta=\dfrac1\lambda$, mientras que $\dfrac1{\bar X}$ tiene sesgo positivo como estimador de $\lambda$ (observación «Sesgo en la estimación de la tasa de una distribución exponencial»).
:::

## Máxima verosimilitud en modelos habituales

::::teorema{#mle-bernoulli titolo="Máxima verosimilitud en el modelo de Bernoulli"}
Sean $x_1,\ldots,x_n$ observaciones de ensayos de Bernoulli independientes con parámetro $p\in[0,1]$. Si $k=\sum_i x_i$ es el número de éxitos, la estimación de máxima verosimilitud es $\widehat p=\dfrac{k}{n}$, es decir, la proporción de éxitos de la muestra. Con $20$ piezas inspeccionadas y $3$ defectuosas se obtiene $\widehat p=\dfrac{3}{20}=0{,}15$.

:::dimostrazione
La verosimilitud es $L(p)=p^k(1-p)^{n-k}$. Si $0<k<n$, para $0<p<1$ el logaritmo de la verosimilitud es $\ell(p)=k\log p+(n-k)\log(1-p)$ y su derivada es
$$
\ell'(p)=\frac{k}{p}-\frac{n-k}{1-p}
=\frac{k-np}{p(1-p)}.
$$
El denominador es positivo, por lo que la derivada es positiva para $p<\dfrac{k}{n}$ y negativa para $p>\dfrac{k}{n}$. En los extremos la verosimilitud es nula, porque $p^k=0$ en $p=0$ con $k>0$ y $(1-p)^{n-k}=0$ en $p=1$ con $n-k>0$. Por tanto, el máximo se alcanza en $\dfrac kn$. Si $k=0$, la verosimilitud es $(1-p)^n$, que es decreciente, y el máximo se alcanza en $0$. Si $k=n$, es $p^n$, que es creciente, y el máximo se alcanza en $1$.
:::
::::

:::esempio{titolo="Estimación de la tasa de una distribución exponencial"}
Para observaciones independientes con distribución exponencial de tasa $\lambda>0$, sea $s=\sum_i x_i$ y supongamos que $s>0$. La verosimilitud es $L(\lambda)=\lambda^ne^{-\lambda s}$, por lo que su logaritmo vale $\ell(\lambda)=n\log\lambda-\lambda s$ y la derivada de este es $\ell'(\lambda)=\dfrac{n}{\lambda}-s$. El único cero es $\widehat\lambda=\dfrac ns$ y la derivada es positiva antes de este punto y negativa después, de modo que el máximo se alcanza en $\dfrac ns$. Para los tiempos de $2,3,7$ minutos se tiene $s=12$ y $\widehat\lambda=\dfrac{3}{12}=\dfrac14\,\mathrm{min}^{-1}$. La estimación $\dfrac14$ es el inverso de la media observada $4$, por lo que coincide con la estimación obtenida por el método de los momentos en el ejemplo «Una media con dos interpretaciones».

::grafico{f="3*log(x)-12*x" xmin=-0.06 xmax=0.9 ymin=-12.5 ymax=1.3 nomi="λ,ℓ" punti="0.25,-7.1589,pieno" segmenti="0.25,0,0.25,-7.1589" etichette="0.27,0.6,¼" legenda="\ell(\lambda)=3\log\lambda-12\lambda" titolo="Logaritmo de la verosimilitud para los tiempos de $2$, $3$ y $7$ minutos. El máximo se alcanza en $\lambda=\dfrac14$, donde vale $3\log\dfrac14-3\approx-7{,}16$."}
:::

:::osservazione{#mle-poisson titolo="Estimación de la intensidad de una distribución de Poisson"}
Para observaciones independientes con distribución de Poisson de parámetro $\lambda\ge0$, el producto de las masas de probabilidad es
$$
L(\lambda)=\frac{e^{-n\lambda}\lambda^{s}}{\prod_i x_i!},
\qquad s=\sum_i x_i.
$$
En el capítulo 5 se define la distribución de Poisson para $\lambda>0$. Aquí se admite también $\lambda=0$, que corresponde a una variable igual a $0$ con probabilidad $1$. Esta distribución se llama degenerada.

Si $s>0$, para $\lambda>0$ se tiene $\ell'(\lambda)=\dfrac{s}{\lambda}-n$. La derivada es positiva para $\lambda<\dfrac{s}{n}$ y negativa para $\lambda>\dfrac{s}{n}$, de modo que la estimación es $\dfrac{s}{n}=\bar x$. Con los recuentos $1,0,2,1,1$ se tiene $s=5$ y $\widehat\lambda=\dfrac55=1$.

Si $s=0$, es decir, si todos los recuentos son cero, el producto vale $e^{-n\lambda}$, que decrece en función de $\lambda$. Si se admite $\lambda=0$, el máximo se alcanza en $\lambda=0$. Si el modelo exige que $\lambda>0$, la verosimilitud se aproxima a $1$ cuando $\lambda\to0^+$ sin alcanzar ese valor, por lo que no tiene máximo.
:::

:::osservazione{#correzione-tasso titolo="Sesgo en la estimación de la tasa de una distribución exponencial"}
La distribución gamma de parámetro de forma $n$ y tasa $\lambda$ (capítulo 6) tiene densidad $\dfrac{\lambda^n}{\Gamma(n)}a^{n-1}e^{-\lambda a}$ para $a>0$. Para $n$ entero se cumple $\Gamma(n)=(n-1)!$, porque $\Gamma(1)=1$ y $\Gamma(k+1)=k\Gamma(k)$. La suma $A=\sum_iX_i$ de $n$ tiempos independientes con distribución exponencial de tasa $\lambda$ sigue esta distribución (capítulo 8), por lo que su densidad es
$$
f_A(a)=\frac{\lambda^n a^{n-1}e^{-\lambda a}}{(n-1)!},\qquad a>0.
$$
Para $n>1$, la esperanza de $\dfrac1A$ se obtiene integrando $\dfrac1a f_A(a)$. Como $(n-1)!=(n-1)\cdot(n-2)!$, se tiene
$$
E\left[\frac1A\right]=\int_0^{+\infty}\frac{\lambda^n a^{n-2}e^{-\lambda a}}{(n-1)!}\,da=\frac{\lambda}{n-1}\int_0^{+\infty}\frac{\lambda^{n-1}a^{n-2}e^{-\lambda a}}{(n-2)!}\,da=\frac{\lambda}{n-1}.
$$
La última integral vale $1$ porque es la integral de la densidad gamma de parámetro de forma $n-1$ y tasa $\lambda$.

Por tanto, el estimador de máxima verosimilitud $\dfrac nA$ tiene esperanza $\dfrac{n}{n-1}\lambda$ y sesgo positivo $\dfrac{\lambda}{n-1}$. Por ejemplo, para $n=4$ y $\lambda=3$, la esperanza vale $\dfrac43\cdot3=4$ y el sesgo vale $1$. En cambio, el estimador $\dfrac{n-1}{A}$ tiene esperanza $\lambda$, por lo que es insesgado. Para los tiempos de $2,3,7$ minutos, la estimación de máxima verosimilitud es $\dfrac{3}{12}=\dfrac14$, mientras que con el estimador insesgado se obtiene $\dfrac{2}{12}=\dfrac16$ por minuto.
:::

:::osservazione{#mle-normale titolo="Media y varianza en la distribución normal"}
Para una muestra de observaciones independientes con distribución normal de media $\mu$ y varianza $v=\sigma^2>0$, el logaritmo del producto de las densidades es
$$
\ell(\mu,v)=-\frac n2\log(2\pi v)-\frac{1}{2v}\sum_{i=1}^n(x_i-\mu)^2 .
$$
El logaritmo de la verosimilitud depende de $\mu$ únicamente a través de $\sum_i(x_i-\mu)^2$, con signo negativo. Al desarrollar el cuadrado y utilizar $\sum_i(x_i-\bar x)=0$ se obtiene
$$
\sum_{i=1}^n(x_i-\mu)^2
=\sum_{i=1}^n(x_i-\bar x)^2+n(\bar x-\mu)^2,
$$
que alcanza su mínimo en $\mu=\bar x$. Por tanto, con la varianza fijada, el máximo respecto a $\mu$ se alcanza en $\widehat\mu=\bar x$.

Si también se estima la varianza, se sustituye $\mu=\bar x$. Denotando por $d$ la suma de los cuadrados de las desviaciones respecto a $\bar x$, se obtiene
$$
\ell'(v)=-\frac{n}{2v}+\frac{d}{2v^2}
=\frac{d-nv}{2v^2}.
$$
Si $d>0$, la derivada es positiva para $v<\dfrac dn$ y negativa para $v>\dfrac dn$, por lo que el máximo se alcanza en $v=\dfrac dn$. El divisor es $n$, de modo que la estimación coincide con la varianza descriptiva del capítulo 2 y no con $s^2$. Con los datos $1,3,5$ se tiene $\widehat\mu=3$ y $\widehat v=\dfrac83$, los mismos valores que con el método de los momentos. Si la media es conocida, la suma de cuadrados se calcula respecto a la media conocida y el divisor sigue siendo $n$.

Si $d=0$, es decir, si todos los datos son iguales, el logaritmo de la verosimilitud crece sin límite cuando $v\to0^+$. Como el modelo normal no admite $v=0$, en este caso no hay máximo.
:::

## Soporte dependiente del parámetro

:::esempio{#uniforme titolo="Estimación del extremo de una distribución uniforme"}
Dos números extraídos de forma independiente de una distribución uniforme en $[0,\theta]$, con $\theta>0$ desconocido, valen $x_1=1$ y $x_2=2$. El conjunto de valores en los que la densidad es positiva se llama soporte y aquí es el intervalo $[0,\theta]$. En el capítulo 6 se define la densidad de $U(0,\theta)$ como la función que vale $\dfrac1\theta$ en $(0,\theta)$. Aquí se toma igual a $\dfrac1\theta$ también en los extremos $0$ y $\theta$, e igual a cero en el resto. Cambiar el valor de la densidad en un punto no altera ninguna probabilidad, porque la probabilidad de un solo punto es cero (capítulo 6, probabilidad en un punto).

Si $\theta<2$, el dato $2$ queda fuera del soporte, su densidad vale cero y, por tanto, $L(\theta)=0$. Si $\theta\ge2$, ambos datos están en $[0,\theta]$ y $L(\theta)=\dfrac1\theta\cdot\dfrac1\theta=\theta^{-2}$. El punto $(2,0)$ queda excluido del tramo de la izquierda, mientras que el punto $(2,\dfrac14)$ está incluido en el tramo de la derecha. El salto se produce en $\theta=2$, el primer valor para el que el dato $2$ pertenece a $[0,\theta]$.

En el caso de $n$ datos, sean $x_1,\ldots,x_n$ observaciones independientes de $U(0,\theta)$ con valores no negativos y máximo observado $m>0$. Los valores $\theta<m$ tienen verosimilitud cero, mientras que para $\theta\ge m$ se tiene $L(\theta)=\theta^{-n}$. La función es estrictamente decreciente para $\theta\ge m$, por lo que el máximo se alcanza en $\widehat\theta=m$.

La misma comprobación, dato por dato, es necesaria cuando el soporte se desplaza al variar $\theta$, como en el ejemplo «Un intervalo de máximos» al final de este apartado.

::grafico{curve="t,0,0.1,2;t,1/(t*t),2,5.3" xmin=-0.35 xmax=5.5 ymin=-0.075 ymax=0.39 punti="2,0,vuoto;2,0.25,pieno" segmenti="2,0,2,0.25" nomi="θ,L" legenda="L(\theta)=0;L(\theta)=\theta^{-2}" titolo="Para los datos 1 y 2, el máximo de L se alcanza en la frontera θ = 2."}
:::

::::teorema{#massimo-corretto titolo="Corrección del máximo muestral de una distribución uniforme"}
Con cuatro observaciones de $U(0,10)$, el máximo muestral nunca supera $10$, de modo que en promedio queda por debajo de $10$. Su esperanza vale $8$. Por tanto, el estimador de máxima verosimilitud que da la estimación $m$ está sesgado y el teorema proporciona el factor que corrige el sesgo.

Para una muestra de tamaño $n$ formada por observaciones independientes de $U(0,\theta)$, el máximo $M=\max_i X_i$ tiene esperanza $E[M]=\dfrac{n}{n+1}\theta$. Por tanto, el estimador $\dfrac{n+1}{n}M$ es insesgado para $\theta$.

En cambio, la estimación por el método de los momentos $2\bar x$ se deduce de la media teórica $\dfrac{\theta}{2}$. La regla insesgada utiliza solo el dato más grande, mientras que la estimación por el método de los momentos utiliza la media de todos los datos. Con los datos $2,3,9$, la primera da $\dfrac43\cdot9=12$ y la segunda $2\cdot\dfrac{14}{3}=\dfrac{28}{3}\approx9{,}33$.

::grafico{curve="t,4*t^3/10000,0,10" xmin=-0.8 xmax=12 ymin=-0.04 ymax=0.46 nomi="m,y" segmenti="10,0,10,0.4;8,0,8,0.2048" punti="8,0.2048,pieno;10,0.4,pieno" etichette="7.3,0.25,E[M] = 8" legenda="f_M(m)=\dfrac{4m^3}{10^4}" titolo="Densidad del máximo de cuatro observaciones de $U(0,10)$. Se concentra cerca del extremo $10$, pero su esperanza vale $\dfrac45\cdot10=8$."}

:::dimostrazione
El suceso $\{M\le m\}$ coincide con el suceso en el que todas las observaciones son menores o iguales que $m$. Para $0\le m\le\theta$, cada observación es a lo sumo $m$ con probabilidad $\dfrac m\theta$ y, por la independencia, las $n$ probabilidades se multiplican. Se obtiene
$$
P_\theta(M\le m)=\left(\frac{m}{\theta}\right)^n .
$$
La densidad de $M$ es la derivada de la función de distribución (capítulo 6), por lo que para $0<m<\theta$ vale $\dfrac{nm^{n-1}}{\theta^n}$. Por tanto,
$$
E[M]=\int_0^\theta m\cdot\frac{nm^{n-1}}{\theta^n}\,\mathrm dm=\frac{n}{\theta^n}\int_0^\theta m^n\,\mathrm dm
=\frac{n}{\theta^n}\cdot\frac{\theta^{n+1}}{n+1}=\frac{n}{n+1}\theta .
$$
Al multiplicar por $\dfrac{n+1}{n}$ se obtiene un estimador con esperanza $\theta$. Por ejemplo, con cuatro observaciones el factor es $\dfrac54$ y un máximo observado de $8$ da una estimación de $10$. El factor $\dfrac{n+1}{n}$ se aproxima a uno al aumentar $n$, porque la probabilidad de observar al menos un dato cercano al extremo aumenta con el número de observaciones independientes. Para $n=20$, el factor vale $1{,}05$.
:::
::::

:::attenzione
La estimación por el método de los momentos puede dar un extremo menor que un dato observado. Para los datos $1,1,7$ se tiene $\bar x=3$ y, por tanto, $2\bar x=6$, mientras que la observación $7$ exige un extremo al menos igual a $7$. El método de los momentos solo impone que la media de la distribución, $\dfrac\theta2$, sea igual a la media observada y no comprueba que cada dato esté en $[0,\theta]$. En el método de máxima verosimilitud, todo $\theta<7$ tiene verosimilitud cero, por lo que la estimación es $7$.
:::

:::esempio{titolo="Un intervalo de máximos"}
Para el modelo $U(\theta,\theta+2)$ se utiliza la densidad $\dfrac12$ en el intervalo cerrado $[\theta,\theta+2]$, que es el soporte. Si se denota por $a$ el mínimo observado y por $b$ el máximo observado, todos los datos están en el soporte si y solo si
$$
\begin{cases}
\theta\le a,\\
\theta+2\ge b.
\end{cases}
$$
Los valores de $\theta$ que satisfacen ambas condiciones forman el intervalo $[b-2,a]$, que no es vacío cuando $b-a\le2$. En ese intervalo, la densidad conjunta es constante porque cada observación aporta el mismo factor $\dfrac12$. Para los datos $3$ y $4$ se tiene $[b-2,a]=[2,3]$, por lo que todos los valores de $2$ a $3$, incluidos los extremos, maximizan la verosimilitud. En este modelo, la estimación de máxima verosimilitud no es única porque cada $\theta\in[2,3]$ es una estimación. En cambio, si $b-a>2$, para ningún valor de $\theta$ quedan todos los datos dentro del soporte y la verosimilitud vale cero para todo $\theta$.
:::

## Consistencia y eficiencia

:::definizione{#consistenza titolo="Consistencia en probabilidad"}
En ensayos de Bernoulli con $p=0{,}4$, la frecuencia relativa de éxitos $\bar X_n$ en $n$ ensayos se aparta de $0{,}4$ en al menos $0{,}1$ con probabilidad a lo sumo $\dfrac{0{,}4\cdot0{,}6}{n\cdot0{,}1^2}$, por la desigualdad de Chebyshev (capítulo 8). La cota vale $0{,}24$ para $n=100$ y $0{,}06$ para $n=400$, y tiende a cero al aumentar $n$.

Una sucesión de estimadores $T_n$, uno por cada tamaño muestral $n$, es **consistente** para $\theta$ si converge en probabilidad al parámetro (capítulo 8, ley de los grandes números), es decir, si para todo $\varepsilon>0$ y todo $\theta\in\Theta$ se cumple
$$
\lim_{n\to\infty}P_\theta(|T_n-\theta|>\varepsilon)=0.
$$
El símbolo $P_\theta$ denota una probabilidad calculada suponiendo que $\theta$ es el valor verdadero del parámetro, como se hace para $E_\theta$. El suceso $\{|T_n-\theta|>\varepsilon\}$ contiene las muestras en las que el error de la estimación supera el umbral $\varepsilon$.

Con un número de datos suficientemente grande, un estimador consistente proporciona una estimación que dista del parámetro menos de $\varepsilon$ con probabilidad próxima a $1$. En cambio, la insesgadez se refiere a la esperanza para un tamaño muestral fijo. Los dos ejemplos al final de este apartado muestran un estimador sesgado y consistente y otro insesgado e inconsistente.
:::

:::teorema{#consistenza-mse titolo="Error cuadrático medio y consistencia"}
Si $MSE_\theta(T_n)\to 0$ para todo $\theta\in\Theta$, entonces $T_n$ es consistente.

La desigualdad de Markov (capítulo 8) establece que si $Y\ge0$ tiene esperanza finita y $a>0$, entonces $P(Y\ge a)\le\dfrac{E[Y]}{a}$. Al aplicarla a $Y=(T_n-\theta)^2$ con $a=\varepsilon^2$, dado que el suceso $\{|T_n-\theta|>\varepsilon\}$ está contenido en $\{(T_n-\theta)^2\ge\varepsilon^2\}$, se obtiene
$$
P_\theta(|T_n-\theta|>\varepsilon)
\le \frac{MSE_\theta(T_n)}{\varepsilon^2}.
$$
El segundo miembro tiende a cero, por lo que también lo hace el primero. Como $MSE_\theta(T_n)=\operatorname{Var}_\theta(T_n)+b_\theta(T_n)^2$, la condición se cumple cuando tanto el sesgo como la varianza tienden a cero. Para la media de una muestra de observaciones independientes con varianza finita, el error cuadrático medio vale $\dfrac{\sigma^2}{n}$ y tiende a cero. Con $\sigma^2=9$, $\varepsilon=0{,}5$ y $n=100$, la cota vale $\dfrac{9}{100\cdot0{,}25}=0{,}36$.
:::

:::esempio{titolo="El sesgo y la consistencia pueden coexistir"}
El máximo $M_n$ de la muestra de $U(0,\theta)$ tiene esperanza $\dfrac{n}{n+1}\theta$, por lo que está sesgado para todo $n$. Cada observación está en $[0,\theta]$, de modo que $M_n\le\theta$, y el error $|M_n-\theta|$ supera $\varepsilon$ solo cuando $M_n<\theta-\varepsilon$. Para $0<\varepsilon<\theta$, utilizando $P_\theta(M_n\le m)=\left(\dfrac m\theta\right)^n$ con $m=\theta-\varepsilon$, se tiene
$$
P_\theta(|M_n-\theta|>\varepsilon)
=P_\theta(M_n<\theta-\varepsilon)
=\left(1-\frac{\varepsilon}{\theta}\right)^n.
$$
La base está comprendida entre cero y uno, por lo que la potencia tiende a cero. Para $\varepsilon\ge\theta$, la probabilidad ya es nula. El máximo muestral es, por tanto, consistente incluso sin corrección.

::grafico{xmin=-0.8 xmax=21.5 ymin=-0.08 ymax=1.1 nomi="n,P" punti="1,0.9;2,0.81;3,0.729;4,0.6561;5,0.5905;6,0.5314;7,0.4783;8,0.4305;9,0.3874;10,0.3487;11,0.3138;12,0.2824;13,0.2542;14,0.2288;15,0.2059;16,0.1853;17,0.1668;18,0.1501;19,0.1351;20,0.1216" titolo="Valores de $\left(1-\dfrac{\varepsilon}{\theta}\right)^n$ con $\dfrac{\varepsilon}{\theta}=\dfrac{1}{10}$, para $n$ de $1$ a $20$. Para $n=20$, la probabilidad de un error mayor que $\varepsilon$ es aproximadamente $0{,}12$."}
:::

:::attenzione
Considérese una muestra de una población con varianza positiva y el estimador $T_n=X_1$, que solo utiliza la primera observación cualquiera que sea $n$. Es insesgado para la media porque $E[X_1]=\mu$. Sin embargo, la distribución de $X_1$ no cambia al aumentar $n$. Si, por ejemplo, la población es normal con desviación típica $\sigma=1$, se tiene $P(|X_1-\mu|>1)\approx0{,}32$ para todo $n$ y esta probabilidad no tiende a cero. Por tanto, el estimador es insesgado para cualquier tamaño muestral, pero no es consistente.
:::

:::osservazione{#efficienza titolo="Comparación de la precisión en condiciones fijas"}
Para dos observaciones independientes con la misma media y la misma varianza $\sigma^2>0$, considérense $T=\dfrac{X_1+X_2}{2}$ y $U=\dfrac{3X_1+X_2}{4}$. Los pesos de ambas combinaciones suman uno, por lo que ambos estimadores son insesgados para la media. Por la fórmula de la varianza de una combinación lineal de variables independientes (capítulo 7), las varianzas son
$$
\operatorname{Var}(T)=\frac{1+1}{4}\sigma^2=\frac{\sigma^2}{2},\qquad
\operatorname{Var}(U)=\frac{9+1}{16}\sigma^2=\frac{5\sigma^2}{8}.
$$
La media $T$ es más precisa con los mismos datos porque su varianza es menor.

Para dos estimadores insesgados del mismo parámetro, bajo el mismo modelo y con el mismo tamaño muestral, la **eficiencia relativa** de $T$ respecto a $U$ es el cociente de las varianzas $\dfrac{\operatorname{Var}(U)}{\operatorname{Var}(T)}$. Aquí vale $\dfrac{5}{8}\cdot2=\dfrac54$, por lo que $T$ es más eficiente que $U$. Si las dos observaciones no son independientes, en la varianza aparece también el término que contiene la covarianza (capítulo 7).

Si uno de los dos estimadores está sesgado, se comparan los errores cuadráticos medios, que también tienen en cuenta el sesgo, como en el ejemplo siguiente.
:::

:::esempio{titolo="La comparación puede depender del parámetro"}
Sea $X$ una medida con media $\theta$ y varianza $1$. Se comparan $T=X$ y $U=\dfrac X2$. Para $T$, el error cuadrático medio es $1$. Para $U$, la varianza es $\dfrac14$ y el sesgo es $\dfrac\theta2-\theta=-\dfrac{\theta}{2}$, por lo que $MSE_\theta(U)=\dfrac14+\dfrac{\theta^2}{4}=\dfrac{1+\theta^2}{4}$. Para $\theta=0$, la segunda regla tiene error cuadrático medio $\dfrac14$, mientras que para $\theta=2$ tiene error cuadrático medio $\dfrac54$. El estimador $U$ divide la medida por dos, por lo que tiene una varianza menor que la de $T$ para todo $\theta$, pero el valor absoluto de su sesgo crece con $|\theta|$. Se cumple $\dfrac{1+\theta^2}{4}<1$ si y solo si $\theta^2<3$, de modo que $U$ tiene menor error para $|\theta|<\sqrt3$ y mayor para $|\theta|>\sqrt3$.

::grafico{f="1;(1+x^2)/4" xmin=-3.1 xmax=3.1 ymin=-0.25 ymax=2.9 nomi="θ,R" punti="-1.73205,1;1.73205,1;0,0.25;2,1.25" segmenti="-1.73205,0,-1.73205,1;1.73205,0,1.73205,1" legenda="MSE_\theta(T);MSE_\theta(U)" titolo="Cerca de cero, la curva de U queda por debajo de la recta de T. Los dos errores coinciden para θ igual a −√3 y √3."}
:::
