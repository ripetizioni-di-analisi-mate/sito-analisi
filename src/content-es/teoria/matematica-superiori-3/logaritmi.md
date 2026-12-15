---
titolo: "Logaritmos, ecuaciones e inecuaciones"
sommario: "Desde la definición de logaritmo hasta la resolución de ecuaciones, inecuaciones y problemas con umbrales."
---

## Definición y valores exactos

:::definizione{#definizione titolo="El exponente que buscamos"}
Al calcular una potencia se obtiene un número a partir de la base y el exponente. Cuando se conocen la base y el resultado de la potencia, el **logaritmo** da el exponente. Sean $a>0$, $a\ne1$ y $b>0$. La expresión $\log_a b$ representa el único número real $x$ tal que
$$
\log_a b=x \quad\Longleftrightarrow\quad a^x=b.
$$
Aquí $a$ es la **base** y $b$ es el **argumento** del logaritmo. La función exponencial de base $a$ toma cada valor estrictamente positivo una sola vez, por lo que el exponente que buscamos existe y es único. Por ejemplo, $2^3=8$, así que $\log_2 8=3$.
:::

:::esempio{titolo="Inversos y raíces"}
Buscamos el exponente al que hay que elevar $3$ para obtener $\dfrac{1}{9}$. Como $9=3^2$, tomar el inverso equivale a cambiar el signo del exponente. Para expresar una raíz se utiliza un exponente fraccionario.
$$
\begin{aligned}
3^{-2}&=\frac{1}{9} &
&\Longrightarrow \log_3\dfrac{1}{9}=-2,\\[6pt]
16^{\frac34}&=\left(\sqrt[4]{16}\right)^3=8 &
&\Longrightarrow \log_{16}8=\frac34.
\end{aligned}
$$
Si la base es menor que $1$, una potencia de exponente positivo puede dar un argumento menor que $1$. Por ejemplo, $\left(\dfrac13\right)^{2}=\dfrac19$, así que $\log_{\frac13}\dfrac19=2$.
:::

:::osservazione{titolo="Valores notables"}
De $a^0=1$ y $a^1=a$ se deducen $\log_a1=0$ y $\log_a a=1$. Si la base es $e$ se escribe $\ln$, mientras que para la base diez se puede escribir $\log_{10}$. En base diez, $0{,}001=10^{-3}$ y, por tanto, $\log_{10}(0{,}001)=-3$.
:::

:::esempio{titolo="Un valor entre dos exponentes enteros"}
Para hacerse una idea del orden de magnitud de $\log_3 20$, se buscan dos potencias consecutivas de $3$ entre las que se encuentre el argumento. Se cumple que $3^2=9$ y $3^3=27$, por lo que
$$
3^2<20<3^3
\quad\Longleftrightarrow\quad
2<\log_3 20<3.
$$
Se conserva el sentido de las desigualdades porque la base es mayor que $1$. Si la base es $\dfrac13$, el valor que buscamos pasa a ser $-\log_3 20$ y se encuentra entre $-3$ y $-2$. En efecto, $\left(\dfrac13\right)^{-3}=27$ y $\left(\dfrac13\right)^{-2}=9$. La comparación permite determinar el intervalo incluso cuando ningún exponente entero da exactamente el argumento.

::grafico{f="3^x;20" xmin=0 xmax=3.3 ymin=-1 ymax=33 punti="2,9;2.72683303,20,pieno,P;3,27" segmenti="2,0,2,9;3,0,3,27" legenda="3^x;20" titolo="La abscisa de $P$ está entre $2$ y $3$ porque $20$ está entre las ordenadas $9$ y $27$"}

:::

## Propiedades de las operaciones

::::teorema{#proprieta titolo="Producto, cociente y potencia"}
Sean $a>0$, $a\ne1$, $u>0$, $v>0$ y $r\in\mathbb R$. Se cumplen las siguientes relaciones
$$
\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\[4pt]
\log_a\dfrac uv&=\log_a u-\log_a v,\\[4pt]
\log_a(u^r)&=r\log_a u.
\end{aligned}
$$
Estas fórmulas permiten expresar las sumas y diferencias de logaritmos de la misma base mediante un único logaritmo.

:::dimostrazione
Escribimos $u=a^s$ y $v=a^t$, con $s=\log_a u$ y $t=\log_a v$. Para calcular los tres logaritmos basta con hallar el exponente al que hay que elevar la base $a$ para obtener cada una de las expresiones.
$$
uv=a^{s+t},\qquad
\frac{u}{v}=a^{s-t},\qquad
u^r=(a^s)^r=a^{sr}.
$$
Por definición, los resultados son $s+t$, $s-t$ y $sr$, respectivamente.
:::
::::

:::esempio{titolo="Cómo agrupar los términos"}
En $\log_2 6+\log_2 12-\log_2 9$ todos los argumentos son positivos y la base es la misma. Por tanto, podemos combinar primero los dos sumandos y después restar el tercer término.
$$
\begin{aligned}
\log_2 6+\log_2 12-\log_2 9
&=\log_2(6\cdot12)-\log_2 9\\[4pt]
&=\log_2\frac{72}{9}\\[4pt]
&=\log_2(2^3)=3.
\end{aligned}
$$
Calcular primero el valor decimal de cada logaritmo exigiría recurrir a aproximaciones, mientras que el cociente se reconoce como una potencia exacta.
:::

:::attenzione{titolo="La suma de los argumentos"}
Para aplicar la propiedad del logaritmo de un producto, el argumento debe ser un producto. Por ejemplo, $\log_2(2+6)=\log_2 8=3$, mientras que $\log_2 2+\log_2 6=\log_2 12$. Los valores son distintos porque $8$ y $12$ son distintos y la función es inyectiva.
:::

:::esempio{titolo="Cómo separar los factores conservando el dominio"}
Consideremos $\ln\bigl((x-2)^2\bigr)$ para $x\ne2$. El cuadrado es positivo incluso cuando $x-2<0$. Por tanto, para aplicar la propiedad del logaritmo de una potencia en todo el dominio, escribimos $(x-2)^2=|x-2|^2$.
$$
\ln\bigl((x-2)^2\bigr)=\ln\bigl(|x-2|^2\bigr)=2\ln|x-2|.
$$
El valor absoluto hace que la base de la potencia que aparece dentro del logaritmo sea positiva. Para $x=1$ se obtiene $2\ln1=0$. El término $\ln(x-2)$, por sí solo, no estaría definido en ese mismo punto.
:::

:::esempio{titolo="Desplazamiento vertical debido a un factor"}
Para $x>0$, pasar del argumento $x$ al argumento $4x$ suma siempre la misma cantidad al logaritmo en base $2$, sea cual sea el valor de $x$. En efecto, $4$ es una potencia de la base y
$$
\log_2(4x)=\log_2 4+\log_2 x=2+\log_2 x.
$$
La segunda curva pasa por $(1,2)$ porque la gráfica original pasa por $(1,0)$. Para $x=2$ las ordenadas son $1$ y $3$. La distancia vertical es siempre $2$. Si, en cambio, se utiliza el argumento $x+4$, el incremento es $\log_2\left(1+\dfrac4x\right)$ y depende de la abscisa. Para que el incremento sea constante, el factor debe ser constante.

::grafico{f="log(x)/log(2);log(4*x)/log(2)" xmin=-0.35 xmax=5 ymin=-3.2 ymax=4.5 punti="1,0;1,2;2,1;2,3" segmenti="1,0,1,2;2,1,2,3" legenda="\log_2x;\log_2(4x)" titolo="Los segmentos de abscisas $1$ y $2$ tienen ambos una altura de $2$"}

:::

## Cambio de base

::::teorema{#base titolo="Cociente de logaritmos de la misma base"}
Sean $a,c>0$, $a\ne1$, $c\ne1$ y $b>0$. El **cambio de base** permite expresar un logaritmo mediante dos logaritmos en base $c$.
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$

:::dimostrazione
Si hacemos $x=\log_a b$, se cumple $a^x=b$. Como ambos miembros son positivos, podemos tomar logaritmos en base $c$ en los dos miembros. Por la propiedad del logaritmo de una potencia se obtiene $x\log_c a=\log_c b$. Como $a\ne1$, el factor $\log_c a$ es distinto de cero y podemos dividir por él.
:::
::::

:::esempio{titolo="Cambio de base sin calculadora"}
Como $4$ y $8$ son potencias de $2$, al elegir la base $c=2$ obtenemos números enteros tanto en el numerador como en el denominador.
$$
\log_4 8=\frac{\log_2 8}{\log_2 4}=\frac32.
$$
Para comprobar el valor podemos volver a la definición. En efecto, $4^{\frac32}=(\sqrt4)^3=8$. Cuando no resulta evidente qué base común elegir, el cociente $\dfrac{\ln b}{\ln a}$ permite obtener una aproximación con la calculadora.
:::

:::esempio{titolo="Comparación de logaritmos de distintas bases"}
Si mantenemos el argumento, al cambiar la base cambia el denominador en la fórmula del cambio de base. Por ejemplo, para comparar $\log_2 7$ y $\log_3 7$ escribimos los dos cocientes
$$
\frac{\ln7}{\ln2}
\qquad\text{y}\qquad
\frac{\ln7}{\ln3}.
$$
Como $0<\ln2<\ln3$ y el numerador es positivo, el primer cociente es mayor. Si mantenemos las dos bases y utilizamos un argumento entre $0$ y $1$, el numerador pasa a ser negativo y se invierte el orden de los cocientes. Esto explica por qué el orden de las bases, por sí solo, no determina el de los logaritmos.
:::

## Dominio

:::teorema{#dominio titolo="El argumento debe ser positivo"}
Para una base fija $a>0$ con $a\ne1$, la expresión $\log_a f(x)$ está definida en los puntos en los que existe $f(x)$ y se cumple $f(x)>0$. Cuando aparece más de un logaritmo, las condiciones deben cumplirse a la vez. Si la base $a(x)$ también depende de $x$, añadimos las restricciones $a(x)>0$ y $a(x)\ne1$. La condición de positividad se aplica al argumento del logaritmo, incluso cuando es un cociente o un producto.
:::

:::esempio{titolo="Dominio de un logaritmo cuyo argumento es una fracción"}
Para $\ln\dfrac{x-1}{x+2}$ se estudia el signo del cociente. El numerador se anula en $1$ y el denominador en $-2$, por lo que los signos se mantienen constantes en cada uno de los tres intervalos de la tabla.

| Intervalo | $(-\infty,-2)$ | $(-2,1)$ | $(1,+\infty)$ |
|---|---|---|---|
| $x-1$ | $-$ | $-$ | $+$ |
| $x+2$ | $-$ | $+$ | $+$ |
| $\dfrac{x-1}{x+2}$ | $+$ | $-$ | $+$ |

Los dos intervalos de signo positivo forman el dominio. Se excluye $-2$ porque en ese punto el cociente no está definido y se excluye $1$ porque en ese punto el argumento es cero. Por tanto, el dominio es $(-\infty,-2)\cup(1,+\infty)$.
:::

:::attenzione{titolo="El dominio antes de agrupar los logaritmos"}
En $\ln(x-1)+\ln(x+1)$ las dos condiciones exigen que $x>1$. En cambio, la expresión $\ln(x^2-1)$ también está definida para $x<-1$, porque el producto de dos factores negativos es positivo. La identidad se cumple para $x>1$, donde están definidos todos los logaritmos de la expresión inicial.
:::

:::esempio{titolo="Logaritmo en el denominador"}
Para hallar el dominio de $g(x)=\dfrac1{\log_2(x-3)}$ se imponen dos condiciones. Para que exista el logaritmo, $x-3$ debe ser positivo. Como el logaritmo también es un denominador, debe ser distinto de cero.
$$
\begin{cases}
x-3>0,\\
\log_2(x-3)\ne0
\end{cases}
\Longleftrightarrow
\begin{cases}
x>3,\\
x-3\ne1.
\end{cases}
$$
Obtenemos $(3,4)\cup(4,+\infty)$. Los dos puntos se excluyen por motivos distintos. En $x=3$ el argumento del logaritmo es cero. En $x=4$ el logaritmo está definido y vale cero, por lo que es el cociente el que no está definido.
:::

:::esempio{titolo="Composición de dos logaritmos"}
En $\log_2(\log_3 x)$, el argumento del logaritmo exterior es el valor del logaritmo interior. Partimos de $x>0$, donde existe $\log_3 x$. El logaritmo exterior exige además que $\log_3 x>0$. Como el interior es creciente y se anula en $1$, el dominio es $(1,+\infty)$. Para comprobarlo, podemos comparar dos valores. En $x=\dfrac13$ el logaritmo interior vale $-1$ y el exterior no está definido. En $x=9$ el logaritmo interior vale $2$ y la expresión compuesta vale $\log_2 2=1$.
:::

:::esempio{titolo="La base pasa por el valor uno"}
En la expresión $\log_{x-1}(4-x)$ comprobamos por separado que $x-1$ sea positivo, que sea distinto de $1$ y que $4-x$ sea positivo. El conjunto resultante es $(1,2)\cup(2,4)$. Los extremos exteriores vienen determinados por los ceros de las expresiones lineales. El punto interior $2$ queda excluido aunque ambas sean positivas.
$$
\left.
\begin{aligned}
x-1=1\\
4-x=2
\end{aligned}
\right\}
\quad (x=2).
$$
La exclusión se justifica porque la base $1$ elevada a cualquier exponente da $1$, mientras que aquí el argumento vale $2$. En cambio, en $x=3$ se cumplen las condiciones y el valor es $\log_2 1=0$. El argumento debe ser positivo, mientras que el valor del logaritmo puede ser cero.

::grafico{f="x-1;4-x;1" xmin=0 xmax=4.5 ymin=-0.6 ymax=4.2 punti="1,0;2,1,vuoto;4,0" segmenti="2,0,2,1" legenda="x-1;4-x;1" titolo="La base $x-1$ alcanza el valor excluido $1$ en $x=2$"}

:::

## Gráfica y función inversa

:::definizione{#funzione titolo="Inversa de la función exponencial"}
Para $a>0$ y $a\ne1$, la función $y=\log_a x$ tiene dominio $(0,+\infty)$ y recorrido $\mathbb R$. Al invertir la relación $a^u=v$ se obtiene $\log_a v=u$, por lo que la gráfica se construye intercambiando las coordenadas de los puntos de $y=a^x$. Este intercambio equivale a una simetría respecto de la recta $y=x$. Para la base $2$, al punto $(1,2)$ de la gráfica de la exponencial le corresponde el punto $(2,1)$ de la gráfica del logaritmo.

::grafico{f="2^x;log(x)/log(2);x" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 punti="1,2,pieno,P;2,1,pieno,Q" legenda="2^x;\log_2 x;x" titolo="Los puntos $P(1,2)$ y $Q(2,1)$ son simétricos respecto de $y=x$"}

:::

:::osservazione{titolo="Monotonía, signo y asíntota"}
El logaritmo es creciente si $a>1$ y decreciente si $0<a<1$. Para determinar su signo comparamos el argumento con $1$, ya que $\log_a1=0$. Así obtenemos los signos de la tabla.

| Base | $0<x<1$ | $x=1$ | $x>1$ |
|---|---|---|---|
| $a>1$ | $-$ | $0$ | $+$ |
| $0<a<1$ | $+$ | $0$ | $-$ |

El eje $y$ es una **asíntota vertical**. En efecto, cuando $x$ se aproxima a cero por la derecha, $\log_a x$ decrece sin límite para $a>1$ y crece sin límite para $0<a<1$. Para la base $2$ podemos observar la sucesión de argumentos $\dfrac12,\dfrac14,\dfrac18,\ldots$, a los que corresponden los valores $-1,-2,-3,\ldots$.

::grafico{f="log(x)/log(2);log(x)/log(0.5)" xmin=-0.5 xmax=5 ymin=-3.5 ymax=3.5 punti="1,0" legenda="\log_2 x;\log_{\frac12}x" titolo="Las dos gráficas pasan por $(1,0)$ y tienen sentidos de variación opuestos"}

:::

:::osservazione{titolo="Simetría respecto del eje de abscisas"}
Las bases $a$ y $\dfrac1a$ admiten el mismo conjunto de argumentos. El cambio de base muestra que los valores de los logaritmos son opuestos, ya que $\ln(\frac1a)=-\ln a$.
$$
\log_{\frac1a}x=\frac{\ln x}{-\ln a}=-\log_a x .
$$
Por tanto, la gráfica del logaritmo de base inversa se obtiene cambiando el signo de las ordenadas. El único punto común es $(1,0)$, al que corresponde el único valor que coincide con su opuesto. Para $x>1$, de los logaritmos de bases $2$ y $\dfrac12$, el creciente es el que queda por encima del eje de abscisas. Para $0<x<1$ es el decreciente.
:::

:::esempio{titolo="Traslación y punto de corte"}
En $y=\log_2(x-2)-1$ el argumento es positivo para $x>2$, por lo que la asíntota se desplaza de $x=0$ a $x=2$. El punto $(1,0)$ se desplaza dos unidades hacia la derecha y una unidad hacia abajo hasta llegar a $(3,-1)$. El corte con el eje $x$ se obtiene haciendo $y=0$.
$$
\log_2(x-2)=1 \quad\Longleftrightarrow\quad x-2=2^1 \quad\Longleftrightarrow\quad x=4.
$$

::grafico{f="log(x-2)/log(2)-1" xmin=0 xmax=8 ymin=-4 ymax=2.5 asintoti="x=2" punti="3,-1;4,0" titolo="La asíntota es $x=2$ y el punto de corte con el eje horizontal es $(4,0)$"}

:::

::::teorema{titolo="Por qué el logaritmo conserva la monotonía de la exponencial"}
Sean $0<u<v$ y $a>0$ con $a\ne1$. Si $a>1$, entonces $\log_a u<\log_a v$. Si $0<a<1$, entonces $\log_a u>\log_a v$.

:::dimostrazione
Escribimos $u=a^p$ y $v=a^q$. Para $a>1$, la condición $p\geq q$ daría $a^p\geq a^q$, lo que contradice $u<v$, así que $p<q$. Para $0<a<1$, la condición $p\leq q$ daría $a^p\geq a^q$ porque la exponencial es decreciente. Por tanto, $p>q$. Los números $p$ y $q$ son precisamente $\log_a u$ y $\log_a v$.
:::
::::

:::esempio{titolo="Sentido de variación con un argumento decreciente"}
Estudiemos $g(x)=\log_{\frac12}(4-x)$ para $x<4$. Sea $x_1<x_2<4$. Al restar las abscisas de $4$ se obtiene $4-x_1>4-x_2>0$. El logaritmo en base $\dfrac12$ vuelve a invertir el sentido de la desigualdad, por lo que
$$
\log_{\frac12}(4-x_1)<\log_{\frac12}(4-x_2).
$$
La función compuesta es, por tanto, creciente. Se anula en $x=3$, ya que $4-3=1$. Cuando $x$ se aproxima a $4$ por la izquierda, el argumento se aproxima a cero por valores positivos y el logaritmo crece sin límite. La asíntota queda, por tanto, a la derecha del dominio, en la recta $x=4$.

::grafico{f="log(4-x)/log(0.5)" xmin=-0.5 xmax=4.8 ymin=-3 ymax=3.8 asintoti="x=4" punti="2,-1;3,0,pieno,P;3.5,1" legenda="\log_{\frac12}(4-x)" titolo="La curva es creciente en su dominio y se aproxima a la recta $x=4$ por la izquierda"}

:::

## Ecuaciones

:::teorema{#equazioni titolo="Igualdad en el dominio común"}
Sea $a>0$ con $a\ne1$. Como el logaritmo es **inyectivo**, en cada punto en el que $f(x)$ y $g(x)$ son positivos, $\log_a f(x)=\log_a g(x)$ equivale a $f(x)=g(x)$. Cuando el segundo miembro es un número real $k$, podemos expresarlo como $k=\log_a(a^k)$ o aplicar directamente la definición. En ambos casos se obtiene $f(x)=a^k$ y el argumento debe pertenecer al dominio del logaritmo.
:::

:::esempio{titolo="Dos candidatos y una solución"}
Consideremos $\ln(x-1)+\ln(x+1)=\ln8$. Las condiciones $x-1>0$ y $x+1>0$ dan $x>1$. En este intervalo se puede aplicar la propiedad del logaritmo de un producto.
$$
\begin{aligned}
\ln\bigl((x-1)(x+1)\bigr)&=\ln8\\[4pt]
(x-1)(x+1)&=8\\[4pt]
x^2&=9.
\end{aligned}
$$
Las raíces de la última ecuación son $-3$ y $3$. El primer valor queda fuera del dominio porque hace negativos ambos argumentos. Para $x=3$ los argumentos son $2$ y $4$, cuyo producto es $8$, de modo que la solución es $3$.
:::

:::esempio{titolo="Una ecuación de segundo grado en el logaritmo"}
En $(\log_2 x)^2-\log_2 x-2=0$ la incógnita aparece siempre en la misma expresión $\log_2 x$. Para $x>0$ hacemos $u=\log_2 x$. Como el recorrido del logaritmo es $\mathbb R$, a cada raíz real obtenida para $u$ le corresponde un valor admisible de $x$.
$$
\begin{aligned}
u^2-u-2&=(u-2)(u+1)=0,\\[4pt]
u=2 &\Longrightarrow x=2^2=4,\\[4pt]
u=-1 &\Longrightarrow x=2^{-1}=\frac12.
\end{aligned}
$$
Los dos valores de $x$ son positivos. Con la base $2$, las soluciones negativas en $u$ corresponden a argumentos comprendidos entre $0$ y $1$.
:::

:::esempio{titolo="Ecuación con bases distintas"}
En la ecuación $\log_9x+\log_3x=3$ el dominio es $x>0$. Como $9=3^2$, conviene expresar el primer logaritmo en la base del segundo.
$$
\begin{aligned}
\log_9 x&=\frac{\log_3 x}{\log_3 9}=\frac12\log_3x,\\[4pt]
\frac12\log_3x+\log_3x&=\frac32\log_3x=3,\\[4pt]
\log_3x&=2,\qquad x=9 .
\end{aligned}
$$
Los dos sumandos iniciales valen $\log_9 9=1$ y $\log_3 9=2$. Por tanto, su suma satisface la ecuación. La propiedad del logaritmo de un producto solo se puede aplicar una vez que los sumandos se han escrito en la misma base.
:::

:::esempio{titolo="Un parámetro determina el número de soluciones"}
En la ecuación $\ln(x^2+1)=k$ el argumento es positivo para todo $x$. El segundo miembro representa la ordenada de la recta horizontal que se compara con la gráfica. Al pasar a la forma exponencial obtenemos
$$
x^2+1=e^k
\quad\Longleftrightarrow\quad
x^2=e^k-1 .
$$
- Si $k<0$, el segundo miembro es negativo, por lo que la recta queda por debajo de la gráfica y la ecuación no tiene solución.
- Si $k=0$, el segundo miembro vale cero y se obtiene una única solución $x=0$.
- Si $k>0$, se obtienen las dos soluciones opuestas $-\sqrt{e^k-1}$ y $\sqrt{e^k-1}$.

Por ejemplo, para $k=\ln 2$ el segundo miembro de la ecuación para el cuadrado de la abscisa es $1$ y la curva alcanza la altura buscada en las abscisas $-1$ y $1$. La simetría se deduce de $( -x)^2=x^2$.

::grafico{f="log(x^2+1);log(2)" xmin=-3 xmax=3 ymin=-0.45 ymax=2.6 punti="-1,0.69314718;0,0;1,0.69314718" legenda="\ln(x^2+1);\ln 2" titolo="La recta de ordenada $\ln 2$ corta a la curva en las abscisas opuestas $-1$ y $1$"}

:::

## Inecuaciones

:::teorema{#disequazioni titolo="El sentido de la desigualdad depende de la base"}
En el **dominio común** comparamos los argumentos utilizando la monotonía del logaritmo.

- Si $a>1$, de $\log_a f(x)<\log_a g(x)$ se deduce $f(x)<g(x)$ y también se cumple la implicación recíproca.
- Si $0<a<1$, de $\log_a f(x)<\log_a g(x)$ se deduce $f(x)>g(x)$ y también se cumple la implicación recíproca.

El mismo razonamiento se aplica a $\leq$, $\geq$ y $>$. Si el segundo miembro es una constante $k$, la comparación se hace con el argumento $a^k$.
:::

:::esempio{titolo="Logaritmo creciente y dominio"}
En $\log_2(x-1)\leq3$ escribimos $3=\log_2 8$. Como el logaritmo en base $2$ es creciente, $x-1$ debe ser como máximo $8$. Combinamos esta condición con la de que el argumento sea positivo.
$$
\begin{cases}
x-1>0,\\
x-1\leq8
\end{cases}
\Longleftrightarrow
1<x\leq9.
$$
El extremo $9$ está incluido porque se admite la igualdad. En $x=1$ el argumento se anula, por lo que el extremo izquierdo queda excluido.
:::

:::esempio{titolo="Logaritmo decreciente y comparación de dos argumentos"}
Sea $\log_{\frac12}(x+1)<\log_{\frac12}(2x-1)$. Del dominio común se obtiene $x>\dfrac12$. La base está comprendida entre $0$ y $1$, por lo que al menor valor del logaritmo le corresponde el argumento mayor.
$$
\begin{aligned}
x+1 &> 2x-1\\
x &<2.
\end{aligned}
$$
Se obtiene $\dfrac12<x<2$. La gráfica confirma que la primera curva queda por debajo de la segunda hasta el punto de corte $(2,\log_{\frac12}3)$.

::grafico{f="log(x+1)/log(0.5);log(2*x-1)/log(0.5)" xmin=0 xmax=4 ymin=-3.5 ymax=3 asintoti="x=0.5" punti="2,-1.5849625,pieno,P" legenda="\log_{\frac12}(x+1);\log_{\frac12}(2x-1)" titolo="A la izquierda de $P$, la curva de $\log_{\frac12}(x+1)$ queda más abajo en el dominio común"}

:::

:::esempio{titolo="El sentido cambia según la base sea mayor o menor que uno"}
En la inecuación $\log_{x+1}4\geq2$ la base depende de $x$. Para que exista el logaritmo, la base debe cumplir $x+1>0$ y $x+1\ne1$, por lo que $x>-1$ y $x\ne0$. En estos intervalos se cumple $2=\log_{x+1}\bigl((x+1)^2\bigr)$. El sentido de la comparación entre $4$ y $(x+1)^2$ depende de la base.

- Para $x>0$ la base es mayor que $1$ y la comparación da $4\geq(x+1)^2$. Como $x+1>0$, obtenemos $x+1\leq2$ y, por tanto, $0<x\leq1$.
- Para $-1<x<0$ la base es menor que $1$ y la comparación da $4\leq(x+1)^2$. En todo este intervalo se cumple $(x+1)^2<1$, de modo que no hay soluciones.

El conjunto de soluciones es $(0,1]$. En $x=1$ la base es $2$ y se cumple $\log_2 4=2$, de modo que el último extremo está incluido.
:::

:::esempio{titolo="Resolución de una inecuación entre dos niveles"}
Para hallar dónde se cumple $-1\leq\log_2(x+2)<2$, expresamos los niveles como $\log_2(\frac12)$ y $\log_2 4$. Como el logaritmo es creciente, las desigualdades entre los argumentos mantienen el mismo sentido.
$$
\frac12\leq x+2<4
\quad\Longleftrightarrow\quad
-\frac32\leq x<2.
$$
El argumento es positivo en todo el intervalo obtenido, ya que vale al menos $\dfrac12$. En el extremo izquierdo se cumple la igualdad con el límite inferior. El punto del extremo derecho tiene ordenada $2$ y queda excluido. Por tanto, si el argumento tiene una cota inferior positiva, el resultado puede cumplir ya la condición del dominio.

::grafico{f="log(x+2)/log(2);-1;2" xmin=-2.5 xmax=4 ymin=-3 ymax=3 punti="-1.5,-1,pieno,A;2,2,vuoto,B" segmenti="-1.5,-1,-1.5,0;2,0,2,2" asintoti="x=-2" legenda="\log_2(x+2);-1;2" titolo="La parte de la curva comprendida entre $A$, incluido, y $B$, excluido, queda entre los dos niveles pedidos"}

:::

## Umbrales y escalas logarítmicas

:::esempio{#modelli titolo="Tiempo exacto y primera observación"}
Una población se describe mediante $N(t)=100\cdot2^t$ para $t\ge0$, donde $t$ es el tiempo en horas. El instante exacto en que la población alcanza $500$ se obtiene tras dividir por el valor inicial $100$.
$$
\begin{aligned}
2^t&=5,\\[4pt]
t&=\log_2 5=\frac{\ln 5}{\ln 2}\approx 2{,}322.
\end{aligned}
$$
Si solo se realizan observaciones cuando ha transcurrido un número entero de horas, buscamos el menor entero para el que $100\cdot2^t\ge500$. Como $N(2)=400$ y $N(3)=800$, la primera observación en la que se alcanza o se supera el umbral tiene lugar al cabo de $3$ horas. También podemos hacer la comparación sin aproximar el logaritmo, porque $2^2<5<2^3$.
:::

:::esempio{titolo="Una diferencia en una escala logarítmica"}
En una escala descrita por $L=10\log_{10}\dfrac{I}{I_0}$, el valor $I>0$ es la intensidad medida y $I_0>0$ es la intensidad de referencia, que es la misma para todas las medidas. Si las intensidades son $I_1$ y $I_2$, la diferencia entre los niveles depende de su cociente.
$$
\begin{aligned}
L_2-L_1
 &=10\left(\log_{10}\frac{I_2}{I_0}
           -\log_{10}\frac{I_1}{I_0}\right)\\[6pt]
 &=10\log_{10}\frac{I_2}{I_1}.
\end{aligned}
$$
Cuando la intensidad se multiplica por $100$, el nivel aumenta en $10\log_{10}100=20$. Si invertimos el razonamiento, una disminución de $10$ unidades en el nivel equivale a multiplicar la intensidad por un factor de $10^{-1}=\dfrac1{10}$.
:::

:::osservazione{titolo="Un umbral en un modelo decreciente"}
Para una cantidad que se reduce a la mitad cada hora, el modelo $Q(t)=80\left(\dfrac12\right)^t$ toma exactamente el valor $10$ en $t=3$. En cambio, la condición $Q(t)<10$ exige que $t>3$. La base es menor que $1$, por lo que las cantidades inferiores al umbral se obtienen en instantes posteriores. Si observamos la cantidad a intervalos de una hora, al cabo de $3$ horas todavía se obtiene $10$ y la primera observación que cumple la condición se produce al cabo de cuatro horas.
:::

:::esempio{titolo="Tiempo de espera con un valor de fondo"}
Una pantalla parte de una luminosidad de $50$ unidades. El modelo $L(t)=2+48\left(\dfrac12\right)^{\frac t4}$, con $t$ en horas, describe una parte variable que se reduce a la mitad cada cuatro horas y una luminosidad de fondo de $2$. Buscamos el primer instante en el que el valor es como máximo $8$. Restamos el valor de fondo antes de dividir por el valor inicial de la parte variable.
$$
\begin{aligned}
L(t)\leq 8
 &\quad\Longleftrightarrow\quad
 \left(\frac12\right)^{\frac t4}\leq \frac{8-2}{48} \\[4pt]
 &\quad\Longleftrightarrow\quad
 \left(\frac12\right)^{\frac t4}\leq \left(\frac12\right)^3\\[4pt]
 &\quad\Longleftrightarrow\quad t\geq 12.
\end{aligned}
$$
En la última comparación se invierte el sentido de la desigualdad porque la base es menor que $1$. El valor en $t=12$ es $2+48\cdot\dfrac18=8$, por lo que el primer instante pedido se alcanza al cabo de doce horas. En cambio, para alcanzar un umbral igual al valor de fondo $2$, la exponencial tendría que valer cero. El modelo se aproxima a ese nivel y se mantiene por encima de él para todo tiempo finito.

::grafico{f="2+48*0.5^(x/4);8" xmin=-0.5 xmax=22 ymin=-1 ymax=53 nomi="t,L" asintoti="y=2" punti="0,50;8,14;12,8,pieno,P;16,5" segmenti="12,0,12,8" legenda="2+48\left(\frac12\right)^{\frac{t}{4}};8" titolo="El valor alcanza el umbral $8$ en $P$ y se aproxima al valor de fondo $2$"}

:::

::::teorema{titolo="Primera observación en un instante entero al alcanzar un umbral en un modelo creciente"}
Sean $N_0>0$, $a>1$ y $S>N_0$. Para el modelo $N(t)=N_0a^t$ con $t\geq0$, el tiempo exacto que se tarda en alcanzar $S$ es $\tau=\log_a\dfrac{S}{N_0}$. Si solo se observa en instantes enteros, el primero para el que $N(t)\geq S$ es $\lceil\tau\rceil$, es decir, el menor entero mayor o igual que $\tau$. En cambio, el primero para el que $N(t)>S$ es $\lfloor\tau\rfloor+1$, donde $\lfloor\tau\rfloor$ es el mayor entero menor o igual que $\tau$.

:::dimostrazione
Como la base $a$ supera a $1$, de la comparación $N_0a^t\geq S$ se obtiene $t\geq\tau$ al aplicar el logaritmo al cociente. Con la desigualdad estricta se obtiene, en cambio, $t>\tau$. En los dos casos se elige el primer entero admisible. Si $\tau$ es entero, la primera desigualdad admite precisamente $\tau$, mientras que la segunda exige el entero siguiente. Si $\tau$ no es entero, ambas dan el mismo primer instante.
:::
::::
