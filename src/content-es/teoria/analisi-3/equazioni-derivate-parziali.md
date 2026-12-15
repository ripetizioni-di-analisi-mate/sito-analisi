---
titolo: "Ecuaciones en derivadas parciales"
sommario: "Clasificación, características, separación de variables, ecuaciones del calor, de ondas y de Laplace y formulación débil."
---

## Ecuaciones y datos

:::definizione{#classificazione titolo="Ecuación en derivadas parciales"}
Una ecuación en derivadas parciales relaciona una función de varias variables con sus derivadas. Es lineal si el miembro que contiene la incógnita es una combinación lineal de la función y sus derivadas, con coeficientes dados en función de las variables independientes. En dos variables, la parte principal
$$
A u_{xx}+2B u_{xy}+C u_{yy}
$$
es elíptica si $B^2-AC<0$, parabólica si el discriminante es cero y la matriz de la parte principal tiene rango uno, e hiperbólica si el discriminante es positivo. La clasificación se realiza punto por punto. Donde $A=B=C=0$ se anulan todos los términos de segundo orden. La ecuación de Laplace es elíptica, la del calor es parabólica y la de ondas es hiperbólica.

El tipo depende de la parte principal, es decir, de los coeficientes de las derivadas de mayor orden. Para plantear un problema se especifican también el dominio y las condiciones. En un segmento con extremos fijos, la ecuación de ondas requiere la posición y la velocidad iniciales. La ecuación del calor con temperaturas dadas en los extremos requiere una distribución inicial de temperaturas. En efecto, los dos problemas son de distinto orden respecto del tiempo.
:::

:::esempio{titolo="Clasificación en presencia de una derivada mixta"}
En $u_{xx}+4u_{xy}+u_{yy}=0$, el coeficiente de la derivada mixta es $2B$, por lo que $B=2$. De aquí se deduce que $B^2-AC=4-1=3>0$ y que la ecuación es hiperbólica. La matriz simétrica de la parte principal es
$$
M=\begin{pmatrix}1&2\\2&1\end{pmatrix}.
$$
Los vectores $(1,1)$ y $(1,-1)$ son autovectores de autovalores $3$ y $-1$, respectivamente. La dirección de cada autovector define un nuevo eje. El cambio de ejes es ortogonal y conserva las longitudes. Sean $\xi=\dfrac{x+y}{\sqrt2}$ y $\eta=\dfrac{x-y}{\sqrt2}$ las nuevas coordenadas y denotemos por $v$ la función expresada en estas coordenadas. Al aplicar la regla de la cadena se obtiene
$$
u_{xx}+4u_{xy}+u_{yy}=3v_{\xi\xi}-v_{\eta\eta}.
$$
En la ecuación transformada aparece una derivada segunda con coeficiente positivo y otra con coeficiente negativo. El criterio del discriminante también permite detectar que los signos son opuestos, pues $\det M=AC-B^2$ es el producto de los autovalores.

::grafico{uguale=1 nomi="x,y" xmin=-2.4 xmax=2.4 ymin=-2.4 ymax=2.4 vettori="0,0,1.6,1.6,λ=3;0,0,1.6,-1.6,λ=−1" titolo="En el ejemplo con derivada mixta, los ejes principales son las diagonales. A lo largo de la primera, la forma tiene signo positivo y, a lo largo de la segunda, signo negativo."}

:::

:::osservazione
La clasificación es local cuando los coeficientes dependen del punto. Para $u_{xx}+x u_{yy}=0$, el discriminante es $-x$. La ecuación es elíptica para $x>0$, hiperbólica para $x<0$ y parabólica en sentido local sobre la recta $x=0$, donde la parte principal tiene rango uno y la ecuación cambia de tipo. En la ecuación del calor, la derivada primera respecto del tiempo es indispensable aunque no aparezca en la matriz de las derivadas segundas. Esta derivada determina la evolución a partir del dato inicial.
:::

:::esempio{titolo="Un operador en forma de evolución"}
En la ecuación del calor con difusividad positiva, si las variables son $x$ y $t$, la parte principal de $u_t-\kappa u_{xx}=0$ solo contiene la derivada segunda espacial. Su discriminante es cero y su rango es uno. El término $u_t$ determina cómo varía la función con el tiempo. Por ejemplo, en el segmento $(0,\pi)$, el perfil $\sin x$ tiene derivada segunda igual a $-\sin x$. Si la solución es el producto de ese perfil por una función del tiempo, la derivada de dicha función es proporcional a su valor. El dato inicial fija la constante de integración de la ecuación de primer orden así obtenida. Para la ecuación de ondas, el mismo procedimiento da una ecuación de segundo orden, de modo que los dos datos iniciales fijan dos constantes.
:::

## Características y transporte

::::teorema{#trasporto titolo="Ecuación de transporte"}
En la recta, para $u_t+c u_x=0$ con velocidad constante $c\in\mathbb R$ y dato inicial $u(0,x)=f(x)$, donde $f\in C^1(\mathbb R)$, se cumple
$$
u(t,x)=f(x-ct).
$$
A lo largo de la recta que une $(0,x-ct)$ con $(t,x)$ se puede calcular el valor final a partir del dato inicial.

::grafico{nomi="x,t" xmin=-3 xmax=6 ymin=0 ymax=3.2 linee="-2,0 4,3;0,0 6,3;2,0 6,2" punti="0,0,pieno;4,2,pieno" segmenti="4,0,4,2" titolo="Las características para $c=2$ son rectas paralelas. Para conocer $u(2,4)$ se sigue la recta hasta $t=0$, donde se toma el valor del dato en $x_0=0$."}

Si la fuente $g$ y la derivada $\partial_x g$ son continuas, la ecuación $u_t+cu_x=g(t,x)$ admite la solución clásica
$$
u(t,x)=f(x-ct)+\int_0^t g(s,x-c(t-s))\,ds.
$$
Para demostrar las dos fórmulas se integra la ecuación a lo largo de la misma recta, teniendo en cuenta el valor de la fuente en cada punto.

:::dimostrazione
Fijemos el punto de llegada $(t,x)$ y denotemos por $s$ el tiempo que varía a lo largo de la trayectoria. La abscisa de la trayectoria es $x(s)=x-c(t-s)$, por lo que $x'(s)=c$. Al aplicar la regla de la cadena, la derivada de $s\mapsto u(s,x(s))$ se convierte en el miembro izquierdo de la ecuación. En ausencia de fuente, la derivada vale cero y el valor de la función es constante. Si hay una fuente, la derivada vale $g(s,x(s))$. Al integrar entre $0$ y $t$ se obtiene la fórmula y se identifica el dato inicial en el punto de abscisa $x-ct$.

La misma fórmula se cumple para toda solución clásica, por lo que demuestra también la unicidad. En cuanto a la existencia, la integral tiene derivadas primeras continuas por las hipótesis sobre $g$ y $\partial_x g$. La derivada temporal da el término correspondiente al extremo superior $g(t,x)$ y una integral en la que el factor $-c$ multiplica a $\partial_x g$. El término $cu_x$ contiene la misma integral con el factor opuesto. La suma da la fuente y el valor en $t=0$ coincide con $f$.
:::
::::

:::esempio{titolo="Contribución de la fuente a lo largo de una característica"}
Sean $u_t+2u_x=x$ y $u(0,x)=0$. Para calcular $u(t,x)$ se recorre en sentido inverso la característica que llega al punto dado. En el instante $s$ su abscisa es $x-2(t-s)$, de modo que la fuente toma el valor $x-2t+2s$ a lo largo de la trayectoria. Al integrar se obtiene
$$
u(t,x)=\int_0^t(x-2t+2s)\,ds=tx-t^2.
$$
En efecto, $u_t=x-2t$ y $2u_x=2t$, por lo que su suma es $x$. Si en la integral se utilizara únicamente el valor final de la fuente, se obtendría $tx$, que no satisface la ecuación.
:::

:::esempio{titolo="Traslación del dato gaussiano"}
Para una velocidad $c=2$ y un dato inicial $f(x)=e^{-x^2}$, la solución sin fuente es $e^{-(x-2t)^2}$. El valor máximo del perfil es siempre uno y se alcanza en el punto en que $x-2t=0$. En los puntos $x=2t\pm d$ situados a distancia $d$ del máximo, el valor es $e^{-d^2}$ en todo instante. Por tanto, el perfil cambia de posición y conserva su altura y su anchura.

::grafico{f="exp(-x^2);exp(-(x-2)^2);exp(-(x-4)^2)" nomi="x,u" xmin=-2 xmax=6 ymin=0 ymax=1.17 punti="0,1,pieno;2,1,pieno;4,1,pieno" legenda="u(0,x);u(1,x);u(2,x)" titolo="En el transporte sin fuente a velocidad $2$, el máximo del perfil gaussiano se encuentra en $x=0$, $x=2$ y $x=4$ en los instantes $0$, $1$ y $2$, respectivamente. El perfil conserva su forma."}

:::

:::osservazione
En el semieje $x>0$ con velocidad $c>0$, una característica recorrida hacia atrás solo alcanza $t=0$ cuando $x\ge ct$. En caso contrario, llega a $x=0$ en el instante $t-\dfrac xc$. En el segundo caso se toma, por tanto, el valor prescrito en la frontera de entrada. Si el dato inicial es $f$ y el de entrada es $h$, la solución en cada una de las dos ramas es, respectivamente, $f(x-ct)$ y $h(t-\dfrac xc)$. La continuidad sobre la recta $x=ct$ exige que $f(0)=h(0)$. Para que las derivadas primeras sean continuas en la unión de las ramas también se requiere que $h'(0)=-c f'(0)$, pues las derivadas temporales de las dos ramas en esa unión son $-c f'(0)$ y $h'(0)$. Por tanto, aunque los valores del dato inicial y del dato de contorno sean compatibles, la solución puede ser continua y tener derivadas discontinuas. El punto en el que se impone el dato depende de la dirección de las características.
:::

:::attenzione
Un dato en la frontera de salida impondría una condición adicional a los valores que proceden del interior. En el semieje positivo, para una velocidad $c=-1$, la característica que termina en $(t,x)$ procede del punto de abscisa $x+t$. El dato inicial determina, por tanto, $u(t,x)=f(x+t)$ hasta la frontera. La traza en $x=0$ vale $f(t)$ y cualquier valor prescrito en la frontera debe coincidir con ella. Por ejemplo, con el dato inicial $f(x)=x$ la traza es $t$, aunque el perfil inicial valga cero en la frontera.
:::

## Separación de variables

:::definizione{#separazione titolo="Autofunciones y condiciones de contorno"}
Para buscar soluciones de una ecuación lineal homogénea se plantea $u(t,x)=T(t)X(x)$. En el segmento $(0,L)$ con condiciones de Dirichlet homogéneas, el problema espacial es
$$
-X''=\lambda X,\qquad X(0)=X(L)=0.
$$
Las soluciones no nulas corresponden a $\lambda_n=\left(\dfrac{n\pi}L\right)^2$ y $X_n(x)=\sin\left(\dfrac{n\pi x}L\right)$, con $n\ge1$. Para $\lambda\le0$, las condiciones imponen la solución nula y, para $\lambda>0$, imponen que $\sqrt\lambda L=n\pi$.

El dato inicial se desarrolla en esta base con coeficientes $b_n=\dfrac2L\int_0^L f(x)\sin\left(\dfrac{n\pi x}L\right)\,dx$. Para un dato en $L^2$, el desarrollo converge en la norma de ese espacio. La derivación término a término requiere estimaciones adicionales de los coeficientes.
:::

:::osservazione
Al multiplicar $-X''=\lambda X$ por $\overline X$ e integrar de $0$ a $L$, el término de frontera desaparece porque $X$ se anula en los extremos. Queda
$$
\int_0^L |X'|^2\,dx=\lambda\int_0^L |X|^2\,dx.
$$
Si $X$ no es idénticamente nula, la integral de $|X'|^2$ es positiva, pues una solución constante compatible con las dos condiciones sería nula. Por tanto, $\lambda>0$. Se resuelve entonces la ecuación mediante senos y cosenos. La condición en cero elimina el coseno. La condición en $L$ selecciona las frecuencias para las que el seno vuelve a anularse.

::grafico{f="sin(pi*x)+0*sqrt(x*(1-x));sin(2*pi*x)+0*sqrt(x*(1-x));sin(3*pi*x)+0*sqrt(x*(1-x))" nomi="x,X" xmin=0 xmax=1 ymin=-1.22 ymax=1.22 punti="0,0,pieno;1,0,pieno" legenda="\sin(\pi x);\sin(2\pi x);\sin(3\pi x)" titolo="En $[0,1]$, las tres primeras autofunciones de Dirichlet se anulan en ambos extremos. Tienen, respectivamente, cero, uno y dos nodos interiores."}

:::

:::esempio{titolo="Datos de contorno no homogéneos"}
Para la ecuación del calor en $(0,L)$ con temperaturas fijas $A$ a la izquierda y $B$ a la derecha, se toma $w=u-p$, donde $p(x)=A+(B-A)\dfrac{x}{L}$. El perfil $p$ tiene derivada segunda nula y satisface los dos datos de contorno. Por tanto, $w$ satisface la misma ecuación con condiciones de contorno homogéneas y dato inicial $f-p$. Tras desarrollar $f-p$ en serie de senos, se vuelve a sumar $p$. La separación debe aplicarse al dato corregido, pues cada seno se anula en los extremos y una suma de modos regulares de la ecuación del calor conserva ese valor.
:::

:::esempio{titolo="Autofunciones con derivada nula en los extremos"}
Si los extremos del segmento están aislados, las condiciones homogéneas son $X'(0)=X'(L)=0$. Para $\lambda>0$, al escribir $X$ como suma de un seno y un coseno, la condición en cero elimina el seno. La derivada del coseno debe anularse en $L$, por lo que las frecuencias positivas siguen siendo $\dfrac{n\pi}{L}$ con $n\ge1$. También aparece $\lambda=0$. En efecto, en ese caso $X''=0$ y las condiciones imponen una pendiente nula, de modo que quedan las funciones constantes. Para $\lambda<0$, la identidad integral que se obtiene al integrar por partes, con término de frontera nulo por $X'=0$, excluye las soluciones no nulas. En la ecuación del calor, el factor temporal del modo constante es constante. Este modo representa la media inicial, que se conserva porque el flujo a través de ambos extremos es nulo.
:::

## Ecuación del calor

::::teorema{#calore titolo="Ecuación del calor en un segmento"}
Consideremos la ecuación $u_t=\kappa u_{xx}$ con $\kappa>0$ en el intervalo $0<x<L$, con condiciones de contorno $u(t,0)=u(t,L)=0$ y dato inicial $u(0,x)=f(x)$. Si $f\in L^2(0,L)$, la solución es
$$
u(t,x)=\sum_{n=1}^{\infty}b_n
e^{-\kappa\left(\frac{n\pi}L\right)^2t}
\sin\left(\frac{n\pi x}L\right).
$$
La serie converge al dato inicial en $L^2$ cuando $t\downarrow0$ y es regular para $t>0$. El coeficiente temporal de cada modo satisface $T_n'=-\kappa\lambda_nT_n$ y, por tanto, decae exponencialmente. Para $L=\pi$ y $f=\sin(2x)$ se obtiene $e^{-4\kappa t}\sin(2x)$.

Para una solución clásica real, suficientemente regular hasta los extremos, al integrar por partes se obtiene
$$
\frac d{dt}\frac12\int_0^L u^2\,dx
=-\kappa\int_0^L u_x^2\,dx.
$$
La energía decrece. Al aplicar la identidad a la diferencia de dos soluciones con los mismos datos, se obtiene la unicidad en la clase de soluciones que satisfacen el balance de energía y convergen en norma al dato inicial.

:::dimostrazione
La separación de variables transforma la ecuación en una sucesión de problemas escalares. La ortogonalidad de los senos determina el coeficiente inicial de cada problema. Para todo tiempo estrictamente positivo, la exponencial multiplica los coeficientes de Fourier por un factor que decrece más rápidamente que cualquier potencia inversa del índice. Los coeficientes del dato inicial están acotados porque forman una sucesión de cuadrado sumable. Cada derivada espacial o temporal introduce a lo sumo una potencia del índice. Por tanto, para tiempos acotados inferiormente por una constante positiva, la serie resultante converge uniformemente y se puede verificar la ecuación término a término.

En cuanto al dato inicial, el cuadrado de la norma de la diferencia entre la solución y el dato es la suma de los cuadrados de los coeficientes de la diferencia multiplicada por $\dfrac L2$. Cada coeficiente tiende a cero y su módulo está acotado por el del coeficiente inicial. La suma de los cuadrados de los coeficientes iniciales converge, por lo que la norma de la diferencia tiende a cero. Para obtener el balance de energía, se multiplica la ecuación por $u$ y se integra por partes respecto de la variable espacial. El término de frontera vale cero porque $u$ se anula en los dos extremos.
:::
::::

:::esempio{titolo="Dos modos y selección de frecuencias"}
En $(0,\pi)$, con $\kappa=1$ y dato $f(x)=\sin x+\sin(3x)$, los coeficientes son $b_1=b_3=1$. La solución es $e^{-t}\sin x+e^{-9t}\sin(3x)$. Transcurrido un tiempo $t=\dfrac14$, el primer coeficiente vale $e^{-\dfrac14}$ y el tercero vale $e^{-\dfrac94}$. El cociente entre las dos amplitudes es $e^{-2}$. Esta diferencia explica por qué las oscilaciones espaciales de mayor frecuencia se atenúan antes. En el punto $x=\dfrac\pi2$, los dos modos tienen valores iniciales opuestos. Por tanto, la suma en ese punto en el instante inicial vale cero. Para $t>0$ se cumple $e^{-t}-e^{-9t}>0$, pues el tercer modo tiene menor amplitud que el primero. El valor en el centro cambia porque los modos decaen a ritmos distintos. Los ceros de cada componente por separado permanecen fijos.

::grafico{f="sin(x)+sin(3*x);exp(-0.25)*sin(x)+exp(-2.25)*sin(3*x);exp(-1)*sin(x)+exp(-9)*sin(3*x)" xmin=0 xmax=3.14159265 ymin=-0.45 ymax=2 nomi="x,u" legenda="u(0,x);u(\frac14,x);u(1,x)" titolo="Para el dato $\sin x+\sin(3x)$, los perfiles en los instantes $0$, $\dfrac14$ y $1$ muestran la rápida atenuación del tercer modo."}

:::

:::osservazione
La energía utilizada en la estimación es la mitad del cuadrado de la norma de la solución. El flujo en la frontera no contribuye a la derivada de la energía porque $u$ se anula en los extremos. Para un solo modo de frecuencia $n$, la energía vale $\dfrac L4 b_n^2 e^{-2\kappa\lambda_n t}$. La tasa de decaimiento de la energía es el doble de la del coeficiente del modo.
:::

:::osservazione
Para estimar el decaimiento de la solución completa con valores nulos en los extremos basta conocer el menor autovalor. Para cada modo se cumple $e^{-\kappa\lambda_nt}\le e^{-\kappa\lambda_1t}$. De la identidad de Parseval se deduce que
$$
\|u(t,\cdot)\|_{L^2(0,L)}\le e^{-\kappa\lambda_1t}\|f\|_{L^2(0,L)}.
$$
Si el primer coeficiente es cero, se puede utilizar el autovalor del primer modo que tenga coeficiente no nulo. Por ejemplo, con el dato $\sin(2x)$ en $(0,\pi)$, la tasa de decaimiento de la estimación es $4\kappa$. Con extremos aislados, el modo constante tiene autovalor cero, por lo que la estimación con decaimiento exponencial se aplica a la diferencia entre la solución y su media.
:::

## Ecuación de ondas

::::teorema{#onde titolo="Fórmula de d'Alembert y modos en un segmento"}
En la recta, para $u_{tt}=c^2u_{xx}$ con $c>0$, $u(0,x)=f(x)$ y $u_t(0,x)=g(x)$, donde $f\in C^2$ y $g\in C^1$, se tiene
$$
u(t,x)=\frac{f(x-ct)+f(x+ct)}2+
\frac1{2c}\int_{x-ct}^{x+ct}g(s)\,ds.
$$
La fórmula distingue entre la posición inicial, que se evalúa en dos puntos, y la velocidad inicial, que se integra entre esos dos puntos.

::grafico{nomi="x,t" uguale=1 xmin=-4 xmax=4 ymin=0 ymax=3.6 poligoni="-3,0 3,0 0,3" linee="-3,0 0,3 3,0" punti="-3,0,pieno;3,0,pieno;0,3,pieno" titolo="Para $c=1$, el valor en el punto $(x,t)=(0,3)$ depende de $f$ en los dos extremos $-3$ y $3$ y de $g$ en todo el intervalo $[-3,3]$."}

En el segmento con extremos fijos se tiene
$$
u(t,x)=\sum_{n=1}^{\infty}
\left[a_n\cos(\omega_nt)+\frac{g_n}{\omega_n}\sin(\omega_nt)\right]
\sin\left(\frac{n\pi x}L\right),
\quad \omega_n=\frac{cn\pi}L,
$$
donde $a_n,g_n$ son los coeficientes de Fourier de la posición y de la velocidad, respectivamente. Para sumas finitas, la fórmula da una solución clásica. Si la posición inicial pertenece a $H_0^1(0,L)$ y la velocidad a $L^2(0,L)$, la serie da una solución de energía. Las sumas parciales convergen en $H_0^1$ y sus derivadas temporales convergen en $L^2$, en ambos casos uniformemente en todo intervalo compacto de tiempo. En efecto, la energía del resto de la serie se estima mediante la suma de las energías iniciales de los modos de ese resto, que tiende a cero por la identidad de Parseval. La ecuación se interpreta en sentido débil como límite de las ecuaciones de las sumas parciales.

La energía $\dfrac12\int_0^L(u_t^2+c^2u_x^2)\,dx$ es constante para las soluciones clásicas reales con extremos fijos.

:::dimostrazione
En la recta se utilizan las coordenadas características $\xi=x-ct$ y $\eta=x+ct$. La regla de la cadena da $u_{tt}-c^2u_{xx}=-4c^2v_{\xi\eta}$, donde $v$ es la solución expresada en las nuevas coordenadas. Como $v_{\xi\eta}=0$, la derivada respecto de $\xi$ depende únicamente de $\xi$. Al integrar se obtiene la suma $F(\xi)+G(\eta)$. La posición inicial impone $F+G=f$. La velocidad inicial impone $-cF'+cG'=g$. Al sumar y restar las dos relaciones entre las derivadas se obtienen $F'=\dfrac12 f'-\dfrac1{2c}g$ y $G'=\dfrac12 f'+\dfrac1{2c}g$. Se toma el mismo punto de partida para las dos primitivas de $g$. Las constantes que quedan suman cero porque $F+G=f$. Queda la integral de $g$ entre los dos extremos determinados por las características.

En el segmento, para cada modo espacial de autovalor $\lambda_n$, el coeficiente temporal satisface la ecuación del oscilador de frecuencia angular $c\sqrt{\lambda_n}$. Al evaluar en cero el coeficiente y su derivada se fijan, respectivamente, los factores del coseno y del seno. El balance de energía en el segmento se obtiene utilizando la ecuación e integrando por partes respecto de la variable espacial.
:::
::::

:::esempio{titolo="Contribución de una velocidad inicial no nula"}
Con $f=0$, $g(x)=x$ y velocidad de propagación $c>0$, la fórmula de d'Alembert da
$$
u(t,x)=\frac{(x+ct)^2-(x-ct)^2}{4c}=xt.
$$
El resultado satisface $u_{tt}=c^2u_{xx}$ porque ambas derivadas segundas son nulas. Además, $u(0,x)=0$ y $u_t(0,x)=x$. En la expresión inicial, la división por $2c$ compensa la longitud $2ct$ del intervalo. Más precisamente, la integral de la velocidad inicial es la longitud del intervalo multiplicada por la velocidad media en él, que en este caso es $x$.
:::

:::esempio{titolo="Dos perfiles que se propagan en sentidos opuestos"}
Para $c=1$, con posición inicial $f(x)=e^{-x^2}$ y velocidad inicial nula, la fórmula de d'Alembert da la media de $e^{-(x-t)^2}$ y $e^{-(x+t)^2}$. La primera gaussiana está centrada en $t$ y la segunda en $-t$. A medida que transcurre el tiempo, los centros de las dos componentes se alejan entre sí y cada una conserva su perfil. En el origen, la suma ponderada vale $e^{-t^2}$ y decrece para $t>0$.

::grafico{f="exp(-x^2);0.5*(exp(-(x-2)^2)+exp(-(x+2)^2))" xmin=-5 xmax=5 ymin=0 ymax=1.16 nomi="x,u" legenda="u(0,x);u(2,x)" titolo="Para la ecuación de ondas con $c=1$, posición inicial gaussiana y velocidad inicial nula, el perfil en el instante $2$ es la semisuma de dos gaussianas trasladadas en sentidos opuestos."}

:::

:::osservazione
En el segmento con extremos fijos, la identidad de conservación de la energía se obtiene derivando respecto del tiempo e integrando el término $c^2\int u_xu_{xt}\,dx$ por partes respecto de $x$. El término de frontera es cero porque $u_t=0$ en los puntos donde $u$ se mantiene igual a cero en todo instante. La integral restante se cancela con $\int u_tu_{tt}\,dx$ en virtud de la ecuación. Incluso cuando el modo pasa por la configuración $u=0$, la energía se conserva, pues en ese instante se concentra íntegramente en el término que contiene $u_t$.
:::

:::esempio{titolo="Propagación desde un intervalo acotado"}
Si la posición y la velocidad iniciales se anulan fuera de $[-a,a]$, la solución se anula para $|x|>a+ct$ en el instante $t\ge0$. En efecto, todo el intervalo $[x-ct,x+ct]$ queda a la derecha de $a$ cuando $x>a+ct$ y a la izquierda de $-a$ cuando $x<-a-ct$. En ambas regiones, tanto los valores de la posición en los extremos como la contribución de la velocidad son nulos. En cambio, cuando un intervalo interseca el soporte de $g$ sin que ninguno de sus extremos pertenezca al soporte de $f$, la velocidad puede generar una solución distinta de cero aunque la contribución directa de la posición sea nula.
:::

## Laplace y problemas de Dirichlet

::::teorema{#laplace-edp titolo="Ecuación de Laplace y unicidad"}
Una función de clase $C^2$ es armónica si $\Delta u=0$. En un dominio acotado, el máximo y el mínimo de una función armónica real y continua hasta la frontera, tomados en la clausura del dominio, coinciden con el máximo y el mínimo en la frontera. Este principio garantiza la unicidad de la solución del problema de Dirichlet en esa clase de funciones.

En el rectángulo $0<x<\pi$, $0<y<H$, con el dato $\sin(nx)$ en el lado superior y cero en los demás lados, fijemos un entero $n\ge1$. La solución es
$$
u(x,y)=\frac{\sinh(ny)}{\sinh(nH)}\sin(nx).
$$
En efecto, $u_{xx}=-n^2u$, $u_{yy}=n^2u$ y los valores en la frontera coinciden con los prescritos. En el disco unidad, el dato $\cos(n\theta)$, con $n$ entero positivo, da $u(r,\theta)=r^n\cos(n\theta)$.

:::dimostrazione
Para demostrar el principio del máximo, se suma a $u$ una pequeña perturbación cuadrática que hace que el laplaciano sea estrictamente positivo. En dimensión $d$, el laplaciano de $u(x)+\varepsilon|x|^2$ vale $2d\varepsilon$. En un punto de máximo interior, todas las derivadas segundas puras serían menores o iguales que cero, por lo que su suma también sería menor o igual que cero. El máximo de la función perturbada se alcanza, por tanto, en la frontera. Como el dominio es acotado, la perturbación tiende uniformemente a cero cuando $\varepsilon\downarrow0$. Así se obtiene el principio del máximo. Para el mínimo se aplica este principio a $-u$. La diferencia de dos soluciones con los mismos datos se anula en la frontera, por lo que su máximo y su mínimo valen cero y las soluciones coinciden.
:::
::::

:::esempio{titolo="Propagación de un dato sinusoidal desde la frontera"}
En el rectángulo, las condiciones homogéneas en los lados verticales seleccionan los modos sinusoidales. El dato prescrito en el lado superior selecciona el modo $X(x)=\sin(nx)$. La ecuación elíptica da $Y''=n^2Y$. El valor nulo en el lado inferior selecciona $\sinh(ny)$ y el valor prescrito en el lado superior determina el factor $\dfrac1{\sinh(nH)}$. Si se prescriben dos modos en el lado superior, a cada uno le corresponde su propio factor y las soluciones se suman por linealidad. Fijada una altura tal que $0<y<H$, el cociente $\dfrac{\sinh(ny)}{\sinh(nH)}$ decae exponencialmente al aumentar $n$. Por tanto, las oscilaciones de alta frecuencia impuestas en el lado superior se perciben sobre todo en sus proximidades.

::grafico{f="sinh(x)/sinh(1);sinh(3*x)/sinh(3)" xmin=0 xmax=1 ymin=0 ymax=1.15 nomi="y,Y" punti="0,0,pieno;1,1,pieno" legenda="\dfrac{\sinh y}{\sinh 1};\dfrac{\sinh(3y)}{\sinh 3}" titolo="En el rectángulo de altura $1$, los factores verticales del primer modo y del tercero valen ambos $1$ en el lado superior. El tercero se atenúa más rápidamente al descender hacia el interior."}

:::

:::esempio{titolo="Un dato de contorno con dos frecuencias en el disco"}
En la circunferencia se prescribe el dato $1+2\cos\theta-\sin(3\theta)$. El término constante se prolonga como función constante. En coordenadas polares, para un modo no constante, el laplaciano contiene la derivada segunda radial, la derivada radial dividida por el radio y la derivada segunda angular dividida por el cuadrado del radio. Para un modo de orden $n$, los tres términos se cancelan al tomar el factor radial $r^n$. En el caso dado se obtiene
$$
u(r,\theta)=1+2r\cos\theta-r^3\sin(3\theta).
$$
El tercer modo es regular también en el origen, porque $r^3\sin(3\theta)$ es la parte imaginaria de $(x+iy)^3$, es decir, $3x^2y-y^3$. La función resultante es armónica en todo el disco y toma el valor prescrito en la circunferencia.
:::

## Ecuación de Poisson y soluciones débiles

:::definizione{#debole titolo="Derivada débil y espacio H¹"}
Sea $\Omega$ un abierto de $\mathbb R^d$ y sea $u\in L^1_{\mathrm{loc}}(\Omega)$. Una función $v\in L^1_{\mathrm{loc}}(\Omega)$ es la derivada débil $\partial_j u$ si
$$
\int_\Omega u\,\partial_j\varphi\,dx=-\int_\Omega v\varphi\,dx
\qquad\text{para todo }\varphi\in C_c^\infty(\Omega).
$$
El espacio $H^1(\Omega)$ está formado por las funciones de $L^2$ cuyas derivadas primeras débiles pertenecen todas a $L^2$. El cuadrado de la norma es $\int(|u|^2+|\nabla u|^2)$. El espacio $H_0^1$ es la clausura de las funciones suaves de soporte compacto en esta norma. Para $-\,\Delta u=f$ con $f\in L^2(\Omega)$ y dato de contorno nulo, la formulación débil consiste en buscar $u\in H_0^1(\Omega)$ tal que
$$
\int_\Omega\nabla u\cdot\nabla v\,dx=\int_\Omega fv\,dx
\qquad \text{para todo }v\in H_0^1(\Omega).
$$
Esta formulación se obtiene multiplicando la ecuación por una función de prueba e integrando por partes. En ella solo intervienen las derivadas primeras de $u$ y de la función de prueba.
:::

:::esempio{titolo="Derivada débil de una función con un punto anguloso"}
Para $u(x)=|x|$ en $(-1,1)$, se divide la integral en dos tramos y se integra por partes en cada uno. Los términos de los extremos exteriores se anulan por el soporte de la función de prueba. Los términos en cero se cancelan porque los valores laterales de $u$ coinciden. La derivada débil vale $-1$ a la izquierda y $1$ a la derecha y pertenece a $L^2(-1,1)$. Por tanto, la función pertenece a $H^1(-1,1)$. Si se repite el procedimiento con la derivada, se obtiene una contribución concentrada en cero igual al doble del valor de la función de prueba en cero, que no puede representarse mediante una función de $L^2$. Por consiguiente, $u$ no pertenece a $H^2(-1,1)$.

::grafico{f="abs(x)" nomi="x,u" xmin=-1 xmax=1 ymin=0 ymax=1.16 punti="0,0,pieno" vettori="-0.85,0.85,-0.45,0.45,−1;0.45,0.45,0.85,0.85,+1" titolo="La derivada débil de $|x|$ vale $-1$ a la izquierda y $1$ a la derecha. El único punto en el que no existe la derivada clásica no impide que la función pertenezca a $H^1$."}

:::

:::attenzione
Un salto entre los valores laterales produce un término adicional al integrar por partes. Consideremos en $(-1,1)$ la función indicadora del intervalo $(0,1)$. Su derivada clásica es cero en los dos intervalos abiertos separados por el cero. Sin embargo, para una función de prueba se obtiene
$$
-\int_{-1}^{1}\mathbf1_{(0,1)}(x)\varphi'(x)\,dx=\varphi(0).
$$
Esta evaluación no puede expresarse como la integral del producto de $\varphi$ por una función de $L^2(-1,1)$. En efecto, se pueden elegir funciones de prueba que valgan uno en cero, estén acotadas en módulo por uno y tengan soportes que se contraigan hacia cero. Su norma en $L^2$ tiende a cero, por lo que, por la desigualdad de Cauchy-Schwarz, la integral de su producto por cualquier función de $L^2$ tendería a cero. En cambio, el valor en cero sigue siendo uno. La función indicadora pertenece a $L^2$. El término de evaluación impide que pertenezca también a $H^1$. El mismo argumento excluye la existencia de una derivada segunda en $L^2$ para el valor absoluto, porque su derivada primera presenta un salto de amplitud dos.
:::

## Existencia y método de la energía

::::teorema{#lax-milgram titolo="Teorema de Lax-Milgram para la ecuación de Poisson"}
En un espacio de Hilbert real $H$, si una forma bilineal $a$ es continua y coerciva, es decir, si $|a(u,v)|\le C\|u\|\|v\|$ y $a(u,u)\ge\alpha\|u\|^2$ con $C,\alpha>0$ y para todo $u,v\in H$, entonces para cada funcional lineal continuo $\ell$ sobre $H$ existe un único $u\in H$ tal que $a(u,v)=\ell(v)$ para todo $v\in H$.

En un dominio acotado con frontera de Lipschitz, la desigualdad de Poincaré hace que $\|\nabla u\|_2$ sea una norma equivalente a la de $H^1$ en $H_0^1$. Para $f\in L^2$, la forma $a(u,v)=\int\nabla u\cdot\nabla v$ y el funcional $\ell(v)=\int fv$ satisfacen las hipótesis. Por tanto, el problema débil de Poisson tiene una única solución, que minimiza la energía $\dfrac{1}{2}\int|\nabla u|^2-\int fu$.

:::dimostrazione
El teorema de representación de Riesz transforma la forma bilineal en un operador sobre $H$. Para cada $w\in H$, el funcional $v\mapsto a(w,v)$ es continuo, por lo que existe un único $Tw\in H$ tal que $(Tw,v)_H=a(w,v)$ para todo $v$. Por la unicidad del representante, $T$ es lineal. La continuidad de la forma da $\|Tw\|\le C\|w\|$, mientras que la coercividad y la desigualdad de Cauchy-Schwarz dan
$$
\alpha\|w\|^2\le (Tw,w)_H\le\|Tw\|\|w\|.
$$
Por consiguiente, $\|Tw\|\ge\alpha\|w\|$. Esta estimación implica que $T$ es inyectivo y que su imagen es cerrada. En efecto, si $Tw_n$ converge, entonces $w_n$ es de Cauchy y converge en $H$. Por la continuidad de $T$, el límite de $Tw_n$ pertenece a la imagen.

Si $z$ es ortogonal a la imagen, entonces $(Tw,z)_H=0$ para todo $w$. Tomando $w=z$ se obtiene $a(z,z)=0$, de donde $z=0$ por coercividad. La imagen es cerrada y su complemento ortogonal es trivial, por lo que coincide con $H$. Sea $g$ el representante de Riesz de $\ell$. La sobreyectividad y la inyectividad de $T$ garantizan que existe un único $u$ tal que $Tu=g$, es decir, tal que $a(u,v)=\ell(v)$ para todo $v\in H$.

Para la ecuación de Poisson se aplica el resultado a $H_0^1$, que es completo, con la forma simétrica asociada al gradiente. Las desigualdades de Cauchy-Schwarz y de Poincaré garantizan la continuidad de $a$ y de $\ell$ y la coercividad de $a$. Para todo $w\in H_0^1$, al desarrollar $J(u+w)-J(u)$ se obtiene
$$
\begin{aligned}
J(u+w)-J(u)&=a(u,w)-\ell(w)+\frac{1}{2}a(w,w), \\
&=\frac{1}{2}a(w,w).
\end{aligned}
$$
La igualdad se obtiene aplicando la formulación débil con la función de prueba $w$. El miembro derecho es positivo para $w\ne0$, por lo que $u$ es el único minimizador.
:::
::::

:::esempio{titolo="Unicidad e interpretación del mínimo de energía"}
Si $u_1$ y $u_2$ resuelven el mismo problema débil, su diferencia $w$ satisface $\int_\Omega \nabla w\cdot\nabla v=0$ para todo $v\in H_0^1(\Omega)$. La elección $v=w$ da $\|\nabla w\|_2=0$. Por la desigualdad de Poincaré se tiene entonces $\|w\|_2=0$, es decir, las dos soluciones coinciden casi en todas partes. Para interpretar el mínimo de energía, denotemos por $J$ el funcional y comparemos $u$ con $u+w$. Al desarrollar el cuadrado se obtiene
$$
J(u+w)-J(u)=\frac12\int_\Omega|\nabla w|^2\,dx,
$$
porque el término lineal se anula en virtud de la ecuación débil con $v=w$. El mínimo es estricto para toda perturbación no nula en $H_0^1$. En una dimensión, para $f=2$ en $(0,1)$, la solución $u=x(1-x)$ se anula en los extremos y satisface $-u''=2$. Para el perfil de prueba $\alpha u$, la energía es $\dfrac{\alpha^2}{6}-\dfrac\alpha3$. El mínimo se alcanza para $\alpha=1$, de acuerdo con el cálculo general.

::grafico{f="x^2/6-x/3" nomi="α,J" xmin=-0.55 xmax=2.55 ymin=-0.23 ymax=0.28 punti="1,-0.166667,pieno" segmenti="1,-0.166667,1,0" titolo="Entre los perfiles $\alpha x(1-x)$ para la ecuación de Poisson con fuente $2$, el funcional alcanza su mínimo en $\alpha=1$, donde su valor es $-\dfrac16$."}

:::

:::osservazione
En $(0,1)$, la coercividad se puede verificar directamente. Para una función suave de traza nula, el teorema fundamental del cálculo da $v(x)=\int_0^x v'(s)\,ds$. Por la desigualdad de Cauchy-Schwarz, $|v(x)|^2\le x\int_0^1|v'|^2$. Al integrar respecto de $x$ se obtiene $\|v\|_2^2\le\dfrac12\|v'\|_2^2$. La desigualdad se extiende a $H_0^1(0,1)$ por densidad. De aquí se deduce que la forma $\int u'v'$ controla la norma completa, incluida la parte que mide los valores de la función. Si se suprimiera la condición de traza nula, las constantes no nulas tendrían derivada cero. Por tanto, en este problema es la condición de contorno la que permite utilizar únicamente la norma de la derivada.
:::

:::esempio{titolo="Un dato de contorno afín y la formulación débil"}
En $(0,1)$, consideremos $-u''=1$ con $u(0)=1$ y $u(1)=2$. Se resta la función afín $p(x)=1+x$, que toma los dos valores prescritos. La diferencia $w=u-p$ tiene traza nula y satisface la misma ecuación porque $p''=0$. En la formulación débil, el término $\int_0^1p'v'\,dx$ vale $v(1)-v(0)=0$ para las funciones de prueba de $H_0^1(0,1)$. Por tanto, se puede aplicar el resultado de existencia y unicidad a la diferencia $w$. Al resolver la ecuación de segundo orden se obtiene $w=\dfrac12x(1-x)$ y se suma $p$ para recuperar $u$. La función afín permite reducir el problema a la clase de funciones de traza nula, que es un espacio lineal adecuado para la formulación variacional.
:::

:::esempio{titolo="Salto de la fuente y unión de los tramos de la solución"}
Consideremos una fuente $f$ constante a trozos con un salto en $x=a$. Se puede buscar una solución débil de $-u''=f$ integrando dos veces en cada intervalo. La continuidad de $u$ en la unión de los tramos impide que la función presente un salto, mientras que la continuidad de $u'$ elimina las contribuciones interiores al integrar por partes. En efecto, los términos evaluados en los dos tramos tienen signos opuestos y dan un coeficiente proporcional a la diferencia entre los valores laterales de $u'$. Si esta diferencia fuera distinta de cero, se obtendría una fuente concentrada en $a$, además de la función a trozos dada. Por tanto, el salto en $f$ permite un salto en la curvatura, mientras que el perfil y la tangente permanecen continuos.
:::
