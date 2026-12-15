---
titolo: "Espacios Lᵖ y espacios de Hilbert"
sommario: "Normas integrales, desigualdad de Hölder, convergencia en Lᵖ, producto escalar, proyecciones, bases ortonormales, teorema de Riesz y convergencia débil."
---

## Espacios Lᵖ

:::definizione{#spazi-lp titolo="Normas integrales y clases de equivalencia"}
En un espacio de medida, para $1\le p<\infty$ se define
$$
L^p=\{f\text{ medible}:\int|f|^p\,d\mu<\infty\}\big/\sim,
\qquad \|f\|_p=\left(\int|f|^p\,d\mu\right)^{\frac1p},
$$
donde $f\sim g$ significa que las funciones son iguales en casi todas partes. Los elementos son, por tanto, clases de funciones. En $L^\infty$ la norma es $\operatorname{ess\,sup}|f|$, que no tiene en cuenta los conjuntos de medida nula.

En $(0,1)$, la función $x^{-\alpha}$ con $\alpha>0$ pertenece a $L^p$ si y solo si $\alpha p<1$. En efecto, la integral de $x^{-\alpha p}$ converge únicamente en este caso.
:::

:::esempio{titolo="Un pico aislado y el supremo esencial"}
En $[0,1]$ se define $f(x)=x$ para $x\ne\dfrac12$ y $f(\dfrac12)=3$. El conjunto en el que $|f|>1$ consta de un solo punto, por lo que tiene medida cero. Para todo $0\le a<1$, el conjunto en el que $|f|>a$ contiene el intervalo $(a,1]$ y tiene, por tanto, medida positiva. El supremo esencial es $1$, mientras que el máximo puntual es $3$. La clase de $f$ tiene la misma norma que la clase del monomio $x$.

::grafico{linee="0,0 1,1" punti="0.5,0.5,vuoto;0.5,3,pieno;1,1,pieno" segmenti="0,1,1,1" xmin=-0.1 xmax=1.16 ymin=-0.1 ymax=3.4 titolo="El punto de ordenada $3$ modifica el máximo puntual. La función supera cada nivel comprendido entre $0$ y $1$ en un conjunto de medida positiva."}

:::

:::osservazione
Para $p<\infty$, la igualdad $\|f-g\|_p=0$ significa que la integral de $|f-g|^p$ es cero. El integrando es no negativo, así que, para cada umbral positivo, el conjunto en el que lo supera tiene medida nula. La unión numerable de los conjuntos correspondientes a los umbrales $\dfrac1k$ contiene todos los puntos en los que $f\ne g$. Por tanto, la distancia es cero si y solo si las dos funciones son representantes de la misma clase.

Una potencia con una singularidad en el extremo de $(0,1)$ ilustra cómo el exponente $p$ determina qué picos son admisibles. En el caso $f(x)=x^{-\dfrac13}$, el integrando de $\|f\|_2^2$ crece como $x^{-\dfrac23}$ y el área cerca de cero es finita. En cambio, el integrando de $\|f\|_3^3$ crece como $x^{-1}$ y su integral diverge. Por tanto, $f\in L^2(0,1)$ pero $f\notin L^3(0,1)$.

::grafico{f="x^(-2/3);1/x" xmin=0.035 xmax=1.1 ymin=0 ymax=9 legenda="|f|^2;|f|^3" titolo="Ambas curvas crecen al acercarse a cero, pero para el exponente crítico $p=3$ la primitiva logarítmica da lugar a una integral divergente."}

:::

:::esempio{titolo="Una función con dos niveles"}
Sean $A$ y $B$ dos conjuntos medibles disjuntos, con $\mu(A)=1$ y $\mu(B)=4$. La función $f=3\mathbf1_A-\mathbf1_B$ vale tres en el primer conjunto y menos uno en el segundo. Como en la norma interviene el módulo, las dos contribuciones se suman. Se obtiene $\|f\|_1=7$, mientras que $\|f\|_2^2=9+4=13$. Para la norma uniforme esencial se toma el nivel de mayor módulo entre los que se alcanzan en conjuntos de medida positiva, de modo que $\|f\|_\infty=3$. Las medidas de $A$ y $B$ intervienen en el cálculo de las normas de exponente finito y permiten determinar qué niveles se tienen en cuenta para hallar el supremo esencial.
:::

:::attenzione
La condición $p\geq1$ es necesaria para la desigualdad triangular. Para $p=\dfrac12$ y dos funciones indicadoras $f$ y $g$ de conjuntos disjuntos de medida uno, la expresión $\left(\int |f|^{\frac12}\,d\mu\right)^2$ vale uno para cada función. Para la suma vale cuatro, porque su módulo es uno en un conjunto de medida dos. El valor de la expresión para la suma supera, por tanto, la suma de los dos valores. La misma fórmula con un exponente menor que uno define una cantidad que, en general, no es una norma.
:::

## Hölder y Minkowski

::::teorema{#holder titolo="Desigualdades integrales y completitud"}
Para $f\in L^p$ y $g\in L^q$, con $1\le p,q\le\infty$ y $\dfrac1p+\dfrac1q=1$, se cumple
$$
\int|fg|\,d\mu\le\|f\|_p\|g\|_q.
$$
Para $p=q=2$ se obtiene la desigualdad de Cauchy-Schwarz. La desigualdad de Minkowski da $\|f+g\|_p\le\|f\|_p+\|g\|_p$. Todo espacio $L^p$ con $1\le p\le\infty$ es completo.

La desigualdad de Hölder garantiza, por ejemplo, que el producto de dos elementos de $L^2$ es integrable. La completitud asegura que el límite en norma de una sucesión de Cauchy pertenece al mismo espacio.

:::dimostrazione
Para demostrar la desigualdad de Hölder con $1<p<\infty$, se normalizan los factores de modo que la integral de cada una de sus potencias sea uno. Si $\|f\|_p$ o $\|g\|_q$ es cero, el factor correspondiente es nulo en casi todas partes y se alcanza la igualdad. En caso contrario, se toman $a=\dfrac{|f|}{\|f\|_p}$ y $b=\dfrac{|g|}{\|g\|_q}$. Se aplica la desigualdad de Young y se integra.
$$
\begin{aligned}
\int ab\,d\mu
&\le \int\left(\frac{a^p}{p}+\frac{b^q}{q}\right)d\mu \\[5pt]
&= \frac{1}{p}+\frac{1}{q} \\[5pt]
&=1.
\end{aligned}
$$
Al multiplicar por $\|f\|_p\|g\|_q$ se obtiene la estimación. Para $p=1$ y $q=\infty$, se integra la desigualdad $|fg|\le |f|\|g\|_\infty$, válida en casi todas partes. El caso $p=\infty$ se obtiene intercambiando $f$ y $g$. La desigualdad de Minkowski se deduce de la de Hölder mediante la estimación de los dos productos que se presenta en la observación sobre la norma de la suma. La completitud se demuestra extrayendo una subsucesión tal que la serie de las normas de las diferencias entre términos consecutivos converja.
:::
::::

:::esempio{titolo="Integrabilidad del producto y uso de exponentes conjugados"}
En $(0,1)$, la función $x^{-\dfrac14}$ pertenece a $L^2$ porque su cuadrado es $x^{-\dfrac12}$ y su integral vale $2$. La función $x$ también pertenece a $L^2$ y tiene norma $\dfrac1{\sqrt3}$. La desigualdad de Cauchy-Schwarz da entonces $\int_0^1 x^{-\dfrac14}x\,dx\le\sqrt{\dfrac23}$. El cálculo directo da $\dfrac47$. La desigualdad garantiza, sobre todo, que el producto de dos elementos de $L^2$ pertenece a $L^1$, incluso cuando se estiman las dos normas sin conocer una primitiva del producto.
:::

:::osservazione{titolo="Normalización y caso de igualdad en la desigualdad de Hölder"}
Para exponentes conjugados $1<p,q<\infty$ y normas positivas, la condición de igualdad en la desigualdad de Hölder se deduce de la desigualdad de Young aplicada a los factores normalizados $a=\dfrac{|f|}{\|f\|_p}$ y $b=\dfrac{|g|}{\|g\|_q}$. En la estimación puntual se alcanza la igualdad cuando $a^p=b^q$. Como la diferencia entre ambos miembros es no negativa, para que haya igualdad tras la integración, dicha diferencia debe ser cero en casi todas partes. Por consiguiente, si ambas normas son positivas, se alcanza la igualdad en la desigualdad de Hölder si y solo si las dos potencias normalizadas coinciden en casi todas partes. En $(0,1)$, para $p=3$ y $q=\dfrac32$, se pueden tomar $f(x)=x$ y $g(x)=x^2$. Las dos potencias valen $x^3$ y la integral del producto vale $\dfrac14$, que coincide con el producto de las normas.
:::

:::osservazione
Sean $f,g\in L^p$ con $1<p<\infty$. Como $|f+g|^p\le 2^{p-1}(|f|^p+|g|^p)$, la suma pertenece a $L^p$. Se multiplica la desigualdad $|f+g|\le |f|+|g|$ por $|f+g|^{p-1}$ y se integra. Se aplica la desigualdad de Hölder a los dos productos del segundo miembro. La norma del factor común viene dada por $\big\||f+g|^{p-1}\big\|_q=\|f+g\|_p^{p-1}$, ya que $(p-1)q=p$. Si $\|f+g\|_p>0$, al dividir por ese factor se obtiene la desigualdad triangular. Cuando la norma es cero, la desigualdad se deduce de que el segundo miembro es no negativo.

Para vectores de dos componentes, la bola unidad de la norma $L^p$ con la medida de conteo es un rombo si $p=1$, un disco si $p=2$ y un cuadrado si $p=\infty$. Las distintas formas de las bolas unidad explican por qué una misma suma de vectores puede tener longitudes distintas según la norma.

::grafico{curve="cos(t),sin(t),0,6.283185307179586" linee="1,0 0,1 -1,0 0,-1 1,0;-1,-1 1,-1 1,1 -1,1 -1,-1" xmin=-1.28 xmax=1.28 ymin=-1.28 ymax=1.28 uguale=1 titolo="Fronteras de las bolas unidad en $\mathbb R^2$. El rombo corresponde a $p=1$, la circunferencia a $p=2$ y el cuadrado a $p=\infty$."}

:::

:::osservazione
Para demostrar la completitud, de una sucesión de Cauchy en $L^p$, con $p<\infty$, se extrae una subsucesión $g_k$ tal que $\|g_{k+1}-g_k\|_p\le 2^{-k}$. Por la desigualdad de Minkowski, las normas de las sumas parciales de los módulos de las diferencias están uniformemente acotadas. El teorema de la convergencia monótona, aplicado a las potencias de exponente $p$ de dichas sumas, muestra que la suma infinita de los módulos también pertenece a $L^p$. Esta suma es, por tanto, finita en casi todas partes, de modo que $g_k$ converge puntualmente fuera de un conjunto de medida nula. El límite $g$ satisface $|g-g_k|\le\sum_{j\ge k}|g_{j+1}-g_j|$. Al aplicar de nuevo la desigualdad de Minkowski a las sumas finitas y pasar al límite, se obtiene $\|g-g_k\|_p\le\sum_{j\ge k}2^{-j}$. La sucesión completa converge en norma al mismo límite por ser de Cauchy.

Para $p=\infty$, las diferencias satisfacen las mismas estimaciones uniformes fuera de un conjunto de medida nula para cada $k$. La unión de estos conjuntos sigue teniendo medida nula. En su complementario, las estimaciones se cumplen simultáneamente y la subsucesión converge uniformemente. El límite define una clase en $L^\infty$ y la sucesión converge en la norma del supremo esencial.
:::

## Inclusiones y tipos de convergencia

::::teorema{#convergenze-lp titolo="Inclusiones en espacios de medida finita"}
Si $\mu(X)<\infty$ y $1\le p<q\le\infty$, entonces
$$
L^q\subseteq L^p,\qquad
\|f\|_p\le\mu(X)^{\frac1p-\frac1q}\|f\|_q.
$$
Por ejemplo, en un espacio de medida uno la estimación da $\|f\|_1\le \|f\|_2$. En espacios de medida infinita, esta inclusión no se cumple en general.

Para $p<\infty$, la convergencia en la norma de $L^p$ implica la convergencia en medida, ya que $\mu\{|f_n-f|>\varepsilon\}\le\dfrac{\|f_n-f\|_p^p}{\varepsilon^p}$, y la existencia de una subsucesión que converge en casi todas partes.

:::dimostrazione
La inclusión se obtiene estimando la integral de $|f|^p$. Para $p<q<\infty$, se aplica la desigualdad de Hölder con exponentes $\dfrac qp$ y $\dfrac q{q-p}$. La potencia del primer factor $|f|^p$ es integrable porque $f\in L^q$, mientras que la potencia de la constante $1$ es integrable porque $\mu(X)<\infty$. Se sigue que
$$
\begin{aligned}
\int_X |f|^p\,d\mu
 &\le \left(\int_X |f|^q\,d\mu\right)^{\frac pq}
      \left(\int_X 1\,d\mu\right)^{1-\frac pq} \\[5pt]
 &=\|f\|_q^p\,\mu(X)^{1-\frac pq}.
\end{aligned}
$$
El segundo miembro es finito, por lo que $f\in L^p$. Al tomar la raíz de orden $p$ se obtiene la estimación de las normas. Para $q=\infty$ se integra la desigualdad $|f|^p\le\|f\|_\infty^p$, válida en casi todas partes. La desigualdad de Markov permite deducir la convergencia en medida. Para obtener la convergencia en casi todas partes se elige una subsucesión tal que la suma de las medidas de los conjuntos excepcionales sea finita.
:::
::::

:::esempio{titolo="La medida total en la comparación de normas"}
En $(0,2)$ con la medida de Lebesgue, la función constante $f=4$ satisface $\|f\|_1=8$ y $\|f\|_2=4\sqrt2$. En este caso, la norma con el exponente menor es la mayor de las dos. La desigualdad de Hölder da $\|f\|_1\leq\sqrt2\|f\|_2$ y la igualdad muestra que el factor $\sqrt2$ es necesario para que la comparación sea válida para toda función. Si $\mu(X)$ es positiva, se puede dividir la medida por $\mu(X)$. El nuevo espacio tiene medida uno y el factor de la estimación pasa a ser uno. Con la medida normalizada, la comparación adopta así la forma $\|f\|_p\leq\|f\|_q$.
:::

:::esempio{titolo="Sucesiones de funciones concentradas"}
Para $f_n=n^\alpha\mathbf1_{(0,\dfrac1n)}$,
$$
\|f_n\|_p^p=n^{\alpha p-1},\qquad
\|f_n\|_p=n^{\alpha-\frac1p}.
$$
Por tanto, en $L^p$ se tiene convergencia a cero si y solo si $\alpha<\dfrac1p$. Para $\alpha=\dfrac1p$ la norma se mantiene igual a $1$, mientras que el límite puntual en $(0,1)$ es cero.
:::

:::osservazione
La estimación que permite deducir la convergencia en medida se obtiene integrando $|f_n-f|^p$ en el conjunto en el que el módulo de la diferencia supera $\varepsilon$. En ese conjunto el integrando es al menos $\varepsilon^p$. Para extraer una subsucesión que converja en casi todas partes, se eligen índices $n_k$ tales que la medida de $\{|f_{n_k}-f|>2^{-k}\}$ sea menor que $2^{-k}$. La medida de la unión de los conjuntos con $k\ge K$ es entonces a lo sumo $\sum_{k\ge K}2^{-k}$ y tiende a cero al aumentar $K$. Casi todo punto pertenece solo a un número finito de estos conjuntos, por lo que la diferencia converge a cero en ese punto.
:::

:::esempio{titolo="Funciones indicadoras de intervalos diádicos"}
Se enumeran primero las indicadoras de las dos mitades de $[0,1)$, después las de los cuatro cuartos y así sucesivamente. En el nivel $k$, cada intervalo tiene medida $2^{-k}$ y su indicadora tiene norma $2^{-\dfrac kp}$, por lo que la sucesión completa tiende a cero en $L^p$ para $p<\infty$. Cada $x\in[0,1)$ pertenece exactamente a un intervalo de cada nivel. La indicadora correspondiente vale uno y las demás del mismo nivel valen cero. Así, en cada punto aparecen infinitos ceros e infinitos unos, por lo que no existe el límite puntual.

::grafico{linee="0,1 0.5,1;0.5,1.25 1,1.25;0,2 0.25,2;0.25,2.2 0.5,2.2;0.5,2.4 0.75,2.4;0.75,2.6 1,2.6" segmenti="0.65,0,0.65,2.8" punti="0.65,1.25,pieno;0.65,2.4,pieno" etichette="0.7,0.46,x = 0,65" xmin=-0.12 xmax=1.2 ymin=-0.1 ymax=3.05 titolo="Los segmentos representan los soportes de los dos primeros niveles. El punto fijado pertenece a un solo soporte de cada nivel."}

:::

:::teorema{#stima-convergenza-misura titolo="Convergencia en medida de funciones acotadas"}
Sea $X$ de medida finita. Supongamos que $f_n\to f$ en medida y que $|f_n|$ y $|f|$ están acotados superiormente en casi todas partes por una misma constante $M$. Entonces $f_n\to f$ en $L^p$ para todo $1\leq p<\infty$.

Para estimar la norma se fija un umbral $\varepsilon>0$. En el conjunto en el que el módulo de la diferencia supera el umbral se usa la cota superior $2M$ para dicho módulo. En el complementario se usa $\varepsilon$. Si se denota por $E_n$ el primer conjunto, se obtiene
$$
\|f_n-f\|_p^p\leq (2M)^p\mu(E_n)+\varepsilon^p\mu(X).
$$
El primer término tiende a cero por la convergencia en medida. Para que el segundo sea pequeño, basta elegir $\varepsilon$ suficientemente pequeño, ya que la medida total es finita. Por ejemplo, en $(0,1)$ la función $\mathbf1_{(0,\dfrac1n)}$ tiene módulo a lo sumo uno y converge en medida a cero al aumentar el índice. En este caso, el cálculo directo da $\|f_n\|_p=n^{-\dfrac1p}$ y confirma la conclusión.
:::

:::attenzione
La hipótesis de que el dominio tiene medida finita interviene en la estimación de la contribución por debajo del umbral. En $\mathbb R$, consideremos $f_n=\dfrac1n\mathbf1_{(0,n)}$. Para cada umbral positivo, el conjunto en el que el módulo lo supera es vacío si $n$ es suficientemente grande. Por tanto, las funciones convergen en medida a cero y están uniformemente acotadas. Sin embargo, en $L^1$ la base de longitud $n$ compensa la altura $\dfrac1n$, por lo que la norma sigue siendo uno. Para $p>1$ la norma vale $n^{\frac1p-1}$ y tiende a cero.
:::

:::attenzione
En un dominio de medida infinita, las inclusiones pueden fallar en ambos sentidos. En $(1,\infty)$, la función $x^{-\dfrac34}$ pertenece a $L^2$ pero no a $L^1$. En $(0,\infty)$, la función $x^{-\dfrac34}\mathbf1_{(0,1)}$ pertenece a $L^1$ pero no a $L^2$. En el primer caso, lo decisivo es el comportamiento en el infinito. En el segundo, la integrabilidad cerca del origen.
:::

## Espacios de Hilbert

:::definizione{#hilbert titolo="Producto escalar y completitud"}
Un producto escalar complejo es lineal en el primer argumento, antilineal en el segundo, hermítico y definido positivo. Induce la norma $\|x\|=\sqrt{\langle x,x\rangle}$. Un espacio completo con respecto a esta norma es un **espacio de Hilbert**.

En $L^2$ se define $\langle f,g\rangle=\int f\overline g\,d\mu$ y en $\ell^2$ se toma $\langle x,y\rangle=\sum_nx_n\overline{y_n}$. Se cumplen la desigualdad de Cauchy-Schwarz y la identidad del paralelogramo
$$
\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2.
$$
Esta última permite determinar si una norma procede de un producto escalar.
:::

:::esempio{titolo="El paralelogramo y el caso cuadrático"}
En $\mathbb R^2$ con la norma euclídea, se toman $u=(2,0)$ y $v=(1,2)$. Se tiene $\|u+v\|^2=13$ y $\|u-v\|^2=5$. La suma de estos valores es $18$, que coincide con $2\|u\|^2+2\|v\|^2=2\cdot4+2\cdot5$. En efecto, los vectores de las dos diagonales del paralelogramo son $u+v$ y $u-v$, salvo el sentido.

::grafico{vettori="0,0,2,0,u;0,0,1,2,v" linee="0,0 2,0 3,2 1,2 0,0;0,0 3,2;1,2 2,0" punti="3,2,pieno" xmin=-0.35 xmax=3.55 ymin=-0.42 ymax=2.52 uguale=1 titolo="Los vectores de las diagonales son $u+v$ y $u-v$. La identidad relaciona los cuadrados de sus longitudes."}

En cambio, con la norma $\ell^1$, para $u=(1,0)$ y $v=(0,1)$ se obtiene $\|u+v\|_1^2+\|u-v\|_1^2=8$ y $2\|u\|_1^2+2\|v\|_1^2=4$. Como toda norma inducida por un producto escalar satisface la identidad, esta norma no puede proceder de un producto escalar.
:::

:::osservazione{titolo="Del cuadrado de la norma al producto escalar"}
La norma de un espacio de Hilbert determina también el producto escalar. Al desarrollar los cuadrados de $\|u+v\|$ y $\|u-v\|$ y restarlos, se cancelan los términos correspondientes a las normas de los vectores por separado. La diferencia es cuatro veces la parte real de $\langle u,v\rangle$. En un espacio real esto basta para recuperar el producto escalar. En un espacio complejo, con la convención de linealidad en el primer argumento, se tiene $\langle u,iv\rangle=-i\langle u,v\rangle$. Así, al multiplicar el segundo argumento por la unidad imaginaria, la parte real del nuevo producto coincide con la parte imaginaria del original. Por tanto,
$$
\begin{aligned}
\operatorname{Re}\langle u,v\rangle
 &=\frac{\|u+v\|^2-\|u-v\|^2}{4},\\[6pt]
\operatorname{Im}\langle u,v\rangle
 &=\frac{\|u+iv\|^2-\|u-iv\|^2}{4}.
\end{aligned}
$$
En el caso $H=\mathbb C$, con $u=1$ y $v=i$, los dos primeros cuadrados valen dos. Los otros dos valen cero y cuatro porque $iv=-1$. Las fórmulas dan $\langle 1,i\rangle=-i$, de acuerdo con la conjugación del segundo argumento.
:::

## Proyección ortogonal

::::teorema{#proiezione titolo="Mejor aproximación en un subespacio cerrado"}
Si $M$ es un subespacio lineal cerrado de un espacio de Hilbert $H$, para cada $x\in H$ existe un único $p\in M$ que minimiza $\|x-p\|$. Lo caracteriza la condición $x-p\perp M$. Si $(e_j)$ es una base ortonormal finita de $M$, se tiene
$$
P_Mx=\sum_j\langle x,e_j\rangle e_j.
$$

:::dimostrazione
Por la identidad del paralelogramo, toda sucesión minimizante es de Cauchy. La completitud del espacio y el hecho de que el subespacio sea cerrado garantizan la existencia de un límite $p\in M$. La ortogonalidad se obtiene minimizando $\|x-p-ty\|^2$ para cada $y\in M$ respecto de $t$ real y, si $H$ es complejo, también respecto de valores imaginarios puros del parámetro. Por último, la identidad
$$
\|x-y\|^2=\|x-p\|^2+\|p-y\|^2
$$
garantiza que se alcanza el mínimo y que el minimizador es único.
:::
::::

:::esempio{titolo="Aproximación por una constante"}
En $L^2(0,1)$, la proyección de $x$ sobre las funciones constantes es la media $\dfrac12$. El error cuadrático mínimo es $\int_0^1(x-\dfrac12)^2\,dx=\dfrac1{12}$.
:::

:::esempio{titolo="Cómo determina el residuo el error mínimo"}
En $\mathbb R^2$, para $x=(3,2)$ y $M=\operatorname{span}(1,0)$ se tiene $p=(3,0)$. Si se considera otro candidato $q=(1,0)$, el segmento que une $x$ con $q$ es la hipotenusa del triángulo cuyos catetos corresponden a $x-p$ y $p-q$. El cuadrado de su longitud es $8$, mientras que el cuadrado de la longitud del residuo ortogonal es $4$. La identidad de Pitágoras permite aislar el aumento del error cuadrático al desplazarse por el subespacio.

::grafico{vettori="0,0,3,2,x" linee="1,0 3,0 3,2 1,0;2.78,0 2.78,0.22 3,0.22" punti="1,0,pieno,q;3,0,pieno,p" xmin=-0.2 xmax=3.65 ymin=-0.42 ymax=2.6 uguale=1 titolo="El residuo $x-p$ es ortogonal a $M$. El segmento oblicuo de $q$ a $x$ es más largo que el residuo."}

Para aproximar una función real $f\in L^2(a,b)$ por una constante, con $a<b$, la condición de ortogonalidad es $\int_a^b(f-c)\,dx=0$. La constante que mejor aproxima la función es, por tanto, $\dfrac1{b-a}\int_a^b f(x)\,dx$. Las partes positiva y negativa del residuo tienen integrales iguales. El error cuadrático, en cambio, se calcula con el cuadrado del residuo y es positivo salvo cuando $f$ es constante en casi todas partes.

::grafico{f="x;0.5" area="0.5;x;0;0.5|x;0.5;0.5;1" punti="0.5,0.5,pieno" xmin=0 xmax=1.12 ymin=0 ymax=1.14 legenda="x;\frac12" titolo="Las áreas de signo opuesto correspondientes al residuo $x-\dfrac12$ se compensan. La integral del cuadrado del residuo vale $\dfrac1{12}$."}

:::

:::osservazione
En la demostración del teorema de proyección, sea $d$ el ínfimo de las distancias y sean $p_j,p_k$ dos elementos de una sucesión minimizante. Su punto medio también pertenece a $M$ y su distancia a $x$ es al menos $d$. Por la identidad del paralelogramo,
$$
\|p_j-p_k\|^2
=2\|x-p_j\|^2+2\|x-p_k\|^2-4\left\|x-\dfrac{p_j+p_k}{2}\right\|^2
\le 2\|x-p_j\|^2+2\|x-p_k\|^2-4d^2.
$$
El segundo miembro tiende a cero. La sucesión converge en $H$ y el límite pertenece a $M$ porque el subespacio es cerrado. La hipótesis de que el subespacio sea cerrado es necesaria. En $\ell^2$, el subespacio de las sucesiones de soporte finito es denso, por lo que la distancia de $(2^{-n})_{n\ge1}$ a dicho subespacio es cero. Sin embargo, el vector tiene infinitas componentes no nulas y ninguna sucesión de soporte finito está a distancia cero de él.
:::

:::esempio{titolo="Aproximación afín con generadores no ortogonales"}
Se quiere proyectar $x^2$ sobre el subespacio generado por $1$ y $x$ en $L^2(0,1)$. El candidato es de la forma $a+bx$. El producto escalar de los generadores vale $\dfrac12$, por lo que los dos coeficientes se determinan conjuntamente. El residuo debe ser ortogonal a cada generador. Al integrar el residuo y su producto por $x$, se obtiene
$$
\begin{cases}
a+\dfrac b2=\dfrac13,\\[5pt]
\dfrac a2+\dfrac b3=\dfrac14.
\end{cases}
$$
Al restar de la segunda ecuación la mitad de la primera, se deduce $\dfrac b{12}=\dfrac1{12}$. Por tanto, $b=1$ y $a=-\dfrac16$. El residuo es $r(x)=x^2-x+\dfrac16$. Como la proyección pertenece al subespacio y el residuo es ortogonal a él, para calcular el cuadrado de la distancia se resta $\int_0^1(x-\dfrac16)^2\,dx=\dfrac7{36}$ de $\int_0^1x^4\,dx=\dfrac15$. Se obtiene $\|r\|_2^2=\dfrac1{180}$. Para otros generadores, se plantea el mismo sistema sustituyendo los productos escalares por los correspondientes a las funciones elegidas.
:::

## Bases ortonormales e identidad de Parseval

:::richiamo{titolo="Proyección sobre un subespacio cerrado"}
Sea $H$ un espacio de Hilbert y sea $M$ un subespacio lineal cerrado de dicho espacio. Para cada $x\in H$ existe un único $p\in M$ tal que $x-p\perp M$.
:::

::::teorema{#basi-hilbert titolo="Bessel y Parseval"}
Para un sistema ortonormal $(e_n)$ se cumple $\sum_n|\langle x,e_n\rangle|^2\le\|x\|^2$ (desigualdad de Bessel). Si el subespacio generado es denso, el sistema es una base ortonormal y se tiene
$$
x=\sum_n\langle x,e_n\rangle e_n\quad\text{en norma},\qquad
\|x\|^2=\sum_n|\langle x,e_n\rangle|^2.
$$
La segunda igualdad es la identidad de Parseval. Todo espacio de Hilbert separable admite una base ortonormal finita o numerable. En $L^2(-\pi,\pi)$, las funciones $\dfrac{e^{inx}}{\sqrt{2\pi}}$, con $n\in\mathbb Z$, forman una base ortonormal, por lo que se obtiene la convergencia en norma de las series de Fourier.

:::dimostrazione
Se calcula la norma del residuo tras conservar un número finito de coeficientes. El subespacio $M_N$ generado por $e_1,\ldots,e_N$ tiene dimensión finita y es cerrado, por lo que se puede aplicar el teorema de proyección. La proyección es la suma de los productos de los primeros $N$ coeficientes por los vectores correspondientes. Por ortonormalidad, el cuadrado de la norma de esta suma es la suma de los cuadrados de los módulos de los coeficientes. Como el residuo es ortogonal a $M_N$, por el teorema de Pitágoras se obtiene
$$
\left\|x-\sum_{n=1}^N\langle x,e_n\rangle e_n\right\|^2
=\|x\|^2-\sum_{n=1}^N|\langle x,e_n\rangle|^2.
$$
El primer miembro es no negativo, así que las sumas parciales de los cuadrados de los módulos de los coeficientes están acotadas superiormente por $\|x\|^2$. Al pasar al límite se obtiene la desigualdad de Bessel. Si el sistema es completo, para cada $\varepsilon>0$ existe una combinación lineal finita de los vectores cuya distancia a $x$ es menor que $\varepsilon$. Esta combinación pertenece a $M_N$ para $N$ suficientemente grande. La proyección minimiza la distancia, por lo que el residuo tiende a cero en norma. Al pasar al límite en la igualdad se obtiene la identidad de Parseval.
:::
::::

:::esempio{titolo="Una proyección trigonométrica incompleta"}
En $L^2(-\pi,\pi)$, consideremos $f(t)=\cos t+\dfrac12\cos(2t)$. Los dos cosenos son ortogonales y el cuadrado de la norma de cada uno vale $\pi$. La proyección sobre el subespacio generado por $\cos t$ es $\cos t$. El error cuadrático es $\dfrac{\pi}{4}$ y se debe al segundo modo. Al añadir $\cos(2t)$ a los generadores del subespacio, la proyección coincide con la función.

::grafico{f="cos(x)+cos(2*x)/2;cos(x)" xmin=-3.15 xmax=3.15 ymin=-1.1 ymax=1.62 legenda="f;\cos x" titolo="La proyección conserva el primer armónico. La diferencia es el segundo armónico, de amplitud $\dfrac12$."}

:::

:::esempio{titolo="Energía conservada y error de truncamiento"}
En el espacio $\ell^2$, consideremos la sucesión $u_n=2^{-n}$ para $n\geq1$. El cuadrado de la norma es la suma de la serie geométrica $\sum_{n\geq1}4^{-n}$ y vale $\dfrac13$. La proyección sobre el subespacio generado por los tres primeros vectores de la base canónica conserva las componentes $\dfrac12$, $\dfrac14$ y $\dfrac18$. El cuadrado de la distancia se obtiene sumando los cuadrados de las componentes a partir de $n=4$. El primer término de la cola es $4^{-4}$ y la razón es $\dfrac14$, por lo que la suma vale $\dfrac1{192}$.

En este ejemplo, el error se calcula sin volver a sumar toda la serie. Tras conservar los primeros $N$ términos, la distancia es $\dfrac{2^{-N}}{\sqrt3}$. Conservar una componente más reduce la distancia a la mitad, ya que el valor de la primera componente excluida también se reduce a la mitad y la cola sigue siendo geométrica. Para una sucesión con otro comportamiento, el método de proyección sigue siendo válido y la velocidad de convergencia depende de la suma de los cuadrados de los módulos de los coeficientes excluidos.
:::

## Representación de Riesz y convergencia débil

::::teorema{#riesz-debole titolo="Funcionales y convergencia débil"}
Sea $H$ un espacio de Hilbert sobre el cuerpo de escalares $\mathbb K$. Para cada funcional lineal continuo $\ell:H\to\mathbb K$ existe un único $y\in H$ tal que $\ell(x)=\langle x,y\rangle$ y se cumple $\|\ell\|=\|y\|$. Este es el teorema de Riesz. Para $\ell(f)=\int_0^1f(x)x\,dx$, el vector representante es $y(x)=x$ y la norma es $\dfrac1{\sqrt3}$.

Se escribe $x_n\rightharpoonup x$ si $\langle x_n,y\rangle\to\langle x,y\rangle$ para todo $y\in H$. Por la desigualdad de Bessel, una sucesión ortonormal converge débilmente a cero aunque su norma se mantenga constante e igual a $1$. La convergencia débil junto con $\|x_n\|\to\|x\|$ implica la convergencia en norma, como se comprueba al desarrollar el cuadrado de $\|x_n-x\|$.

:::dimostrazione
El representante se construye aislando la componente ortogonal al núcleo del funcional. Si $\ell=0$, se toma $y=0$. Si $\ell\ne0$, se elige $v$ tal que $\ell(v)\ne0$. El núcleo $K=\ker\ell$ es cerrado por continuidad, de modo que se puede proyectar $v$ sobre $K$. El residuo $u=v-P_Kv$ es ortogonal a $K$ y satisface $\ell(u)=\ell(v)\ne0$.

Para cada $x$, el vector $x-\dfrac{\ell(x)}{\ell(u)}u$ pertenece a $K$. Por tanto, su producto escalar con $u$ es cero. Se deduce que
$$
\ell(x)=\frac{\ell(u)}{\|u\|^2}\langle x,u\rangle
       =\left\langle x,\frac{\overline{\ell(u)}}{\|u\|^2}u\right\rangle.
$$
En el último paso se usa la conjugación en el segundo argumento. Si dos vectores representan a $\ell$, el producto escalar de cualquier vector $x$ con su diferencia es cero. Al tomar como vector de prueba la propia diferencia, se obtiene que su norma es cero. Por tanto, el representante es único. La desigualdad de Cauchy-Schwarz da $\|\ell\|\le\|y\|$ y, si $y\ne0$, con el vector $\dfrac{y}{\|y\|}$ se alcanza la igualdad. Para $y=0$ ambas normas son cero.
:::
::::

:::osservazione
El teorema de Riesz permite calcular la norma de un operador a partir de la norma de un vector. Para cada vector unitario $x$, la desigualdad de Cauchy-Schwarz da $|\ell(x)|\le\|y\|$. Si $y\ne0$, al elegir $x=\dfrac{y}{\|y\|}$ se alcanza la igualdad. En el caso complejo importa en qué argumento se conjuga. Con la convención adoptada, el funcional $f\mapsto\int f h$ tiene por representante a $\overline h$, mientras que el funcional $f\mapsto\int f\overline h$ tiene por representante a $h$.
:::

:::esempio{titolo="El producto escalar con un vector de prueba y la norma"}
En $\ell^2$, tomemos $y=(1,\dfrac12,\dfrac13,\ldots)$ y sea $e_n$ el vector cuya única componente no nula ocupa la posición $n$ y vale uno. Se tiene $\langle e_n,y\rangle=\dfrac1n$. Para cualquier vector de prueba $z\in\ell^2$, sus componentes $z_n$ tienden a cero porque la serie de los cuadrados de sus módulos converge. Por consiguiente, $\langle e_n,z\rangle\to0$, de modo que $e_n$ converge débilmente a cero. En cambio, cada norma $\|e_n\|$ vale uno.

::grafico{punti="1,1,pieno;2,0.5,pieno;3,0.3333333333333333,pieno;4,0.25,pieno;5,0.2,pieno;6,0.1666666666666667,pieno;7,0.1428571428571429,pieno" asintoti="y=0" xmin=0 xmax=7.7 ymin=-0.08 ymax=1.13 nomi="n,valor" titolo="Primeros valores del producto escalar $\langle e_n,y\rangle=\dfrac1n$ para el vector de prueba elegido. Todas las normas $\|e_n\|$ valen $1$."}

Para ver cómo la convergencia de las normas complementa la convergencia débil, se desarrolla el cuadrado de la distancia y se obtiene $\|x_n-x\|^2=\|x_n\|^2+\|x\|^2-2\operatorname{Re}\langle x_n,x\rangle$. Por la convergencia débil, el último producto escalar tiende a $\|x\|^2$. Si las normas también tienden a $\|x\|$, el cuadrado de la distancia tiende a cero.
:::

:::teorema{#norma-limite-debole titolo="Estimación de la norma del límite débil"}
Si $x_n\rightharpoonup x$ en un espacio de Hilbert, entonces $\|x\|\leq\liminf_n\|x_n\|$. Si $x=0$, la estimación se deduce de que la norma es no negativa. Para $x\ne0$ se toma como vector de prueba $\dfrac{x}{\|x\|}$. Los productos escalares con ese vector tienden a $\|x\|$ y sus módulos son a lo sumo $\|x_n\|$ por la desigualdad de Cauchy-Schwarz. Al tomar el límite inferior se obtiene la conclusión.

Por ejemplo, en $\ell^2$ se toma $v_n=2e_1+3e_n$ para $n\geq2$. El producto escalar de la componente en la dirección de $e_n$ con cualquier vector de prueba fijo tiende a cero. Por tanto, el límite débil es $2e_1$. Las normas de los términos valen $\sqrt{13}$ porque las dos componentes son ortogonales. En cambio, la norma del límite vale dos. En este caso la desigualdad es estricta y la distancia a $2e_1$ se mantiene igual a tres.
:::
