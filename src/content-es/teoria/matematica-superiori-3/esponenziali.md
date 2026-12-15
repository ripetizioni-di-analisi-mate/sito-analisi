---
titolo: "Potencias y funciones exponenciales"
sommario: "Exponentes, gráficas, ecuaciones e inecuaciones exponenciales con aplicaciones al crecimiento y al decrecimiento."
---

## Potencias de base positiva

:::teorema{#potenze titolo="Exponentes enteros, racionales y reales"}
Con base $a>0$, la potencia $a^n$, para $n$ entero positivo, es el producto de $n$ factores iguales a $a$. Se define $a^0=1$. Una potencia de exponente negativo es la inversa de la potencia de exponente opuesto, mientras que una potencia de exponente fraccionario se expresa mediante una raíz.
$$
a^{-u}=\frac1{a^u},
\qquad
a^{\frac mn}=\sqrt[n]{a^m}
\quad (m,n\in\mathbb Z,\; n>0).
$$
Al extender la definición a los exponentes reales se conservan las propiedades de las potencias. Para $u,v\in\mathbb R$ se cumplen las siguientes igualdades
$$
\begin{aligned}
a^u\cdot a^v&=a^{u+v},\\[4pt]
\frac{a^u}{a^v}&=a^{u-v},\\[4pt]
(a^u)^v&=a^{uv}.
\end{aligned}
$$
El cociente siempre está definido porque $a^v>0$. Estas propiedades permiten expresar distintas potencias con la misma base.
:::

:::esempio{titolo="Raíz, potencia e inverso"}
Para calcular $16^{\frac34}$ se puede extraer la raíz cuarta de $16$ y después elevarla al cubo. Para calcular $16^{-\frac34}$ se toma el inverso del resultado.
$$
\begin{aligned}
16^{\frac34}&=\left(\sqrt[4]{16}\right)^3=2^3=8,\\[4pt]
16^{-\frac34}&=\frac1{16^{\frac34}}=\frac18.
\end{aligned}
$$
Si se escribe $16=2^4$, se obtiene el mismo resultado a partir de $16^{-\frac34}=\left(2^4\right)^{-\frac34}=2^{-3}$. La elección depende de qué base se reconozca más rápidamente.
:::

:::osservazione{titolo="Por qué se puede expresar el exponente como fracción irreducible"}
La definición de $a^{\frac mn}$ debe dar el mismo valor al escribir una fracción equivalente. Sea $u=\sqrt[n]{a^m}$, que es positivo porque $a>0$. Para todo entero $k>0$ se cumple
$$
u^{kn}=(u^n)^k=(a^m)^k=a^{km}.
$$
Como $u$ es positivo, es precisamente la raíz de índice $kn$ de $a^{km}$. Esto justifica la igualdad $a^{\frac mn}=a^{\frac{km}{kn}}$. Por ejemplo, $64^{\frac26}$ se puede interpretar como $\sqrt[6]{64^2}$ o como $64^{\frac13}=\sqrt[3]{64}=4$.
:::

:::attenzione{titolo="Una suma de potencias"}
Los exponentes se suman al multiplicar potencias de la misma base. En una suma se puede sacar una potencia como factor común. Por ejemplo, $2^x+2^{x+1}=2^x(1+2)=3\cdot2^x$. Para $x=1$, la suma vale $6$, mientras que $2^{x+x+1}$ daría $8$.
:::

::::teorema{titolo="Base inversa y signo del exponente"}
Si $a>0$ y $u\in\mathbb R$, entonces $\left(\dfrac1a\right)^u=a^{-u}$. Este paso permite expresar una potencia de base fraccionaria utilizando la base inversa. Si, por ejemplo, $a=3$, se puede estudiar $\left(\dfrac13\right)^{2-x}$ mediante la función creciente $3^v$ tras escribir correctamente el nuevo exponente $x-2$.

:::dimostrazione
Se sustituye $\dfrac1a=a^{-1}$ y se aplica la propiedad de la potencia de una potencia. El producto de los exponentes es $(-1)u=-u$, por lo que el resultado es $a^{-u}$.
:::
::::

:::esempio{titolo="La abscisa como exponente y como base"}
En la función $y=2^x$ la variable ocupa el lugar del exponente. En la función $y=x^2$ ocupa el lugar de la base. Ambas gráficas pasan por $(2,4)$ y $(4,16)$, pero su comportamiento es distinto. Para $x=3$, entre esas dos abscisas, se tiene $2^3=8<9=3^2$. En cambio, para $x=5$ se tiene $2^5=32>25=5^2$. Las intersecciones indicadas son puntos en los que coinciden las dos ordenadas y no implican que las dos funciones tengan la misma expresión.

::grafico{f="2^x;x^2" xmin=-0.15 xmax=5.3 ymin=-1 ymax=35 punti="2,4,pieno,A;4,16,pieno,B" legenda="2^x;x^2" titolo="Se compara el crecimiento de $2^x$ y de $x^2$ para las mismas abscisas"}

:::

## Función exponencial y su gráfica

:::definizione{#funzione titolo="Base positiva distinta de uno"}
La **función exponencial** de base $a>0$, con $a\ne1$, es $f(x)=a^x$. El exponente $x$ puede ser cualquier número real, por lo que el dominio es $\mathbb R$. Los valores de la función forman el intervalo $(0,+\infty)$. La gráfica pasa por $(0,1)$ porque $a^0=1$ y por $(1,a)$ porque $a^1=a$. El segundo punto permite hallar la base si se conoce la gráfica.
:::

::::teorema{#monotonia titolo="Monotonía de la función exponencial"}
Si $a>1$, la función es estrictamente creciente. Si $0<a<1$, la función es estrictamente decreciente. En ambos casos es **inyectiva**, por lo que a cada valor que toma la función le corresponde un único exponente.

:::dimostrazione
Sean $x_2>x_1$. El cociente entre los valores es $a^{x_2-x_1}$. El exponente de la potencia que aparece en el cociente es positivo, por lo que el cociente es mayor que $1$ si $a>1$ y menor que $1$ si $0<a<1$. Como $a^{x_1}>0$, esto equivale a $a^{x_2}>a^{x_1}$ en el primer caso y a $a^{x_2}<a^{x_1}$ en el segundo.
:::
::::

:::esempio{titolo="Gráficas de exponenciales con bases inversas"}
Como $\left(\dfrac12\right)^x=2^{-x}$, la gráfica de la exponencial de base $\dfrac12$ se obtiene reflejando la de base $2$ respecto del eje $y$. Al punto $(2,4)$ de la función creciente le corresponde el punto $(-2,4)$ de la función decreciente. Ambas curvas tienen el eje $x$ como **asíntota horizontal**, cada una por el lado en el que la función toma valores cada vez menores. Ninguna de las gráficas corta el eje porque ambas potencias son positivas para todo $x$.

::grafico{f="2^x;0.5^x" xmin=-4 xmax=4 ymin=-0.7 ymax=6.2 punti="-2,4;0,1;2,4" legenda="2^x;\left(\frac12\right)^x" titolo="Al pasar de $x$ a $-x$, la gráfica se refleja respecto del eje $y$"}

:::

:::osservazione{titolo="La base igual a uno"}
La expresión $f(x)=1^x=1$ está definida para todo $x$, pero representa una función constante. Por ejemplo, $1^x=1$ se cumple para todo $x$, mientras que $1^x=2$ es imposible. En una igualdad entre potencias de la misma base positiva, la condición $a\ne1$ permite concluir que los exponentes coinciden.
:::

:::esempio{titolo="Cómo obtener el factor de crecimiento a partir de dos puntos"}
Una curva de la forma $y=C a^x$, con $C>0$ y $a>0$, pasa por $(1,6)$ y $(3,54)$. Al dividir las ordenadas se elimina el factor $C$ y queda la potencia asociada a la diferencia entre las abscisas.
$$
\begin{aligned}
\frac{54}{6}&=\frac{Ca^3}{Ca^1}=a^2,\\[4pt]
a&=3,\\[4pt]
6&=C\cdot3,\qquad C=2.
\end{aligned}
$$
Las abscisas difieren en dos unidades. Por tanto, el cociente $9$ entre las ordenadas es el factor total correspondiente a dos pasos. El factor de un solo paso es la raíz cuadrada positiva $3$. La función buscada es $y=2\cdot3^x$.
:::

::::teorema{titolo="Comparación de dos bases positivas"}
Sean $a>b>0$. Para $x>0$ se cumple $a^x>b^x$, mientras que para $x<0$ se cumple $a^x<b^x$. Para $x=0$ se obtiene $a^0=b^0=1$. Este resultado permite comparar potencias con el mismo exponente y distintas bases.

:::dimostrazione
Como $b^x>0$, el orden de las potencias se puede determinar comparando su cociente con $1$. Se tiene $\dfrac{a^x}{b^x}=\left(\dfrac ab\right)^x$ y la base de la potencia que expresa el cociente es mayor que $1$. Por tanto, el cociente es mayor que $1$ si $x>0$, menor si $x<0$ e igual a $1$ si $x=0$. Al multiplicar por el denominador positivo se obtiene la comparación buscada.
:::
::::

:::esempio{titolo="Potencias de dos y de tres"}
Para $x=1$ las ordenadas son $2$ y $3$. Para $x=-1$ se obtienen los inversos $\dfrac12$ y $\dfrac13$, cuyo orden se invierte. Las dos curvas solo tienen en común el punto $(0,1)$ porque, para una misma abscisa distinta de cero, el cociente $\left(\dfrac32\right)^x$ es distinto de $1$.

::grafico{f="2^x;3^x" xmin=-2.5 xmax=1.9 ymin=-0.35 ymax=7.8 punti="0,1,pieno,P;1,2;1,3" legenda="2^x;3^x" titolo="La curva de $3^x$ está por encima de la de $2^x$ a la derecha de $P$ y por debajo a su izquierda"}

:::

## Ecuaciones con base común

:::teorema{#equazioni titolo="Igualdad de los exponentes"}
Sean $a>0$ y $a\ne1$. Para todos los valores de $x$ para los que están definidos ambos exponentes se cumple la equivalencia
$$
a^{f(x)}=a^{g(x)} \quad\Longleftrightarrow\quad f(x)=g(x).
$$
La inyectividad permite deducir de la igualdad de las potencias la igualdad de los exponentes. Si las bases son distintas pero se pueden reducir a una base común, primero se reescriben las potencias aplicando sus propiedades.
:::

:::esempio{titolo="Una base expresada como potencia de la otra"}
Resuelve $4^{x-1}=8$ escribiendo $4=2^2$ y $8=2^3$. Al aplicar la propiedad de la potencia de una potencia se multiplica el exponente $x-1$ por $2$.
$$
\begin{aligned}
\left(2^2\right)^{x-1}&=2^3,\\[4pt]
2^{2(x-1)}&=2^3,\\[4pt]
2x-2&=3,\\[4pt]
x&=\frac52.
\end{aligned}
$$
El resultado concuerda con la ecuación inicial, ya que $4^{\frac52-1}=4^{\frac32}=8$.
:::

:::esempio{titolo="Extracción de un factor común exponencial"}
Para resolver $3^{x+1}-3^x=18$ se escribe $3^{x+1}=3\cdot3^x$. Así, los dos términos contienen el mismo factor.
$$
\begin{aligned}
3\cdot3^x-3^x&=18,\\[4pt]
(3-1)3^x&=18,\\[4pt]
3^x&=9=3^2.
\end{aligned}
$$
Al comparar los exponentes se deduce que $x=2$. En una ecuación como $3^x=5$, en la que el segundo miembro no se reconoce como una potencia exacta de la base, la solución se escribe $x=\log_3 5$.
:::

:::attenzione{titolo="Para tomar logaritmos, el segundo miembro debe ser positivo"}
La ecuación $2^x=k$ tiene sentido para cualquier número real $k$. Para resolverla, primero se comprueba si $k$ pertenece al recorrido de la función exponencial. Si $k>0$, hay una solución y es $\log_2 k$. Si $k\leq0$, el conjunto de soluciones es vacío. Por ejemplo, $2^x+3=1$ llevaría a $2^x=-2$, lo que es imposible para todo $x$ real. Para reconocer este caso no hace falta usar la tecla de logaritmo de la calculadora.
:::

:::esempio{titolo="Un exponente con denominador"}
Para resolver $2^{\frac1{x-2}}=\dfrac12$, primero se excluye $x=2$, donde el exponente no está definido. El valor de referencia es $2^{-1}$. Por la inyectividad de $2^u$ se obtiene
$$
\frac1{x-2}=-1
\quad\Longleftrightarrow\quad
1=-(x-2)
\quad\Longleftrightarrow\quad
x=1.
$$
El paso es reversible porque en el dominio se cumple $x-2\ne0$. Se comprueba la solución sustituyendo $x=1$, lo que da el exponente $-1$. Para $x>2$ el exponente es positivo, por lo que la ordenada de la curva es mayor que $1$ y la curva no puede cortar la recta de ordenada $\dfrac12$. Así, la posición de las dos ramas permite comprobar geométricamente el resultado.

::grafico{f="2^(1/(x-2));0.5" xmin=-0.5 xmax=4.5 ymin=-0.2 ymax=4.2 asintoti="x=2" punti="1,0.5,pieno,P;3,2" legenda="2^{\frac1{x-2}};\frac12" titolo="La intersección $P$ está en la rama situada a la izquierda de la abscisa excluida $2$"}

:::

## Inecuaciones con base mayor que uno

:::teorema{#crescenti titolo="Conservación del sentido de la desigualdad"}
Para $a>1$ y para $x$ en el dominio común, $a^{f(x)}>a^{g(x)}$ equivale a $f(x)>g(x)$. La misma equivalencia se cumple con $\geq$, $<$ o $\leq$. Si en uno de los exponentes aparece un cociente o una raíz, la inecuación sigue sujeta a las restricciones del dominio de esa expresión.
:::

:::esempio{titolo="Una raíz en el exponente"}
Para $3^{\sqrt{x-1}}\leq27$ se necesita $x-1\geq0$. Como $27=3^3$ y la base es mayor que $1$, se conserva el sentido de la desigualdad al comparar los exponentes.
$$
\begin{aligned}
3^{\sqrt{x-1}}\leq3^3
 &\quad\Longleftrightarrow\quad \sqrt{x-1}\leq3\\[4pt]
 &\quad\Longleftrightarrow\quad x-1\leq9
 \quad (x\geq1).
\end{aligned}
$$
Al elevar al cuadrado se conserva el sentido de la desigualdad porque ambos miembros son no negativos. Al hallar la intersección de $x\leq10$ con el dominio se obtiene $[1,10]$. En $x=1$ el exponente es cero y la potencia vale $1$, por lo que el extremo izquierdo pertenece a la solución.
:::

:::esempio{titolo="Una inecuación con dos bases distintas"}
En la comparación $4^x\leq 2^{3-x}$ se expresa $4^x$ en base $2$. Como las dos potencias obtenidas tienen la misma base, mayor que $1$, el orden de los exponentes es el mismo que el de las potencias.
$$
2^{2x}\leq2^{3-x}
\quad\Longleftrightarrow\quad
2x\leq3-x
\quad\Longleftrightarrow\quad
x\leq1.
$$
En $x=1$ ambos miembros valen $4$. En cambio, para $x=0$ valen $1$ y $8$, respectivamente. En este problema el segundo miembro $2^{3-x}$ disminuye al aumentar $x$ porque su exponente disminuye. Al comparar directamente los exponentes también se tiene en cuenta esta diferencia.
:::

## Inecuaciones con base entre cero y uno

:::teorema{#decrescenti titolo="Inversión del sentido de la desigualdad"}
Para $0<a<1$ y para $x$ en el dominio común, $a^{f(x)}>a^{g(x)}$ equivale a $f(x)<g(x)$. La función es decreciente porque a un exponente mayor le corresponde un valor menor de la potencia. Si la desigualdad inicial no es estricta, se sigue admitiendo la igualdad.
:::

:::esempio{titolo="Un valor de referencia para una exponencial decreciente"}
Consideremos $\left(\dfrac12\right)^x\geq\dfrac18$. Como $\dfrac18=\left(\dfrac12\right)^3$, se pueden comparar potencias de la misma base.
$$
\left(\frac12\right)^x\geq
\left(\frac12\right)^3
\quad\Longleftrightarrow\quad x\leq3.
$$
En $x=3$ se cumple la igualdad. Para $x=2$ el valor es $\dfrac14$, que supera el valor de referencia, mientras que para $x=4$ se obtiene $\dfrac1{16}$, que es inferior al valor de referencia. La gráfica muestra a qué lado de la intersección queda la curva por encima de la recta.

::grafico{f="0.5^x;0.125" xmin=-0.4 xmax=5.5 ymin=-0.2 ymax=1.2 punti="3,0.125,pieno,P" segmenti="3,0,3,0.125" legenda="\left(\frac12\right)^x;\frac18" titolo="La curva queda por encima del nivel $y=\dfrac18$ a la izquierda de $P$"}

:::

:::esempio{titolo="Una inecuación en la que se invierte dos veces el sentido de la desigualdad"}
En la inecuación $\left(\dfrac12\right)^{4-2x}\geq\dfrac14$ el valor de referencia es $\left(\dfrac12\right)^2$. Como la base está entre cero y uno, al comparar los exponentes se invierte el sentido de la desigualdad. Al despejar $x$, la división por el coeficiente negativo vuelve a invertir el sentido de la desigualdad.
$$
\begin{aligned}
4-2x&\leq 2,\\
-2x&\leq -2,\\
x&\geq 1.
\end{aligned}
$$
El resultado concuerda con la gráfica. Al aumentar $x$ disminuye el exponente $4-2x$. Una base positiva menor que $1$ da un valor mayor para un exponente menor, por lo que la función compuesta es creciente. En $x=0$ la ordenada es $\dfrac1{16}$ y en $x=2$ es $1$. La intersección se produce en $x=1$, punto incluido en la solución de la inecuación.

::grafico{f="0.5^(4-2*x);0.25" xmin=-0.5 xmax=2.7 ymin=-0.1 ymax=1.9 punti="0,0.0625;1,0.25,pieno,P;2,1" legenda="\left(\frac12\right)^{4-2x};\frac14" titolo="La función crece y alcanza el valor de referencia $\dfrac14$ en $P$"}

:::

## Sustitución por una potencia positiva

:::teorema{#sostituzione titolo="Ecuaciones de segundo grado en la expresión exponencial"}
Como $a^{2x}=(a^x)^2$, si $a>0$ y $a\ne1$, una ecuación de la forma $a^{2x}-sa^x+p=0$ se reduce a $u^2-su+p=0$ haciendo el cambio de variable $u=a^x$. La condición $u>0$ se deduce del recorrido de la función exponencial. Se conservan todas las raíces positivas y a cada una le corresponde un único valor de $x$. Para una inecuación de la misma forma, primero se halla la intersección de los intervalos de $u$ con $(0,+\infty)$ y después se vuelve a $x$ teniendo en cuenta la monotonía.
:::

:::esempio{titolo="Una raíz que hay que descartar"}
En $4^x-2^x-2=0$ se hace la sustitución $u=2^x$ y se factoriza el trinomio.
$$
\begin{aligned}
u^2-u-2&=(u-2)(u+1)=0,\\[4pt]
u=2 &\Longrightarrow x=1.
\end{aligned}
$$
La otra raíz es $u=-1$. Se descarta porque $2^x$ es positivo para todo $x$. Por la misma razón, en una ecuación como $4^x-8\cdot2^x=0$ se descarta la raíz $u=0$ y queda $u=8$, es decir, $x=3$.
:::

:::esempio{titolo="Del intervalo de la nueva variable al intervalo de x"}
Resuelve $9^x-4\cdot3^x+3<0$. Con $u=3^x>0$ se obtiene $(u-1)(u-3)<0$. El producto es negativo para $1<u<3$ porque en este intervalo el primer factor es positivo y el segundo, negativo.
$$
1<3^x<3
\quad\Longleftrightarrow\quad
3^0<3^x<3^1
\quad\Longleftrightarrow\quad
0<x<1.
$$
En el último paso se utiliza el carácter creciente de la función exponencial. Los valores $1$ y $3$ son ordenadas de la función $3^x$, por lo que hay que hallar las abscisas a las que corresponden esas ordenadas. Los dos extremos se excluyen porque anulan el trinomio.
:::

:::osservazione{titolo="Coeficientes y número de soluciones"}
Para $4^x-c\cdot2^x+1=0$ se busca el número de raíces *positivas* de $u^2-cu+1=0$. El discriminante es $c^2-4$ y el producto de las raíces, cuando son reales, es $1$. Para $c>2$ las raíces son distintas, tienen el mismo signo y su suma es $c>0$, por lo que ambas son positivas. Para $c=2$ la raíz doble $u=1$ corresponde a un único valor de $x$. Si $|c|<2$, las raíces no son reales. Si $c\leq-2$, su suma es negativa y su producto es positivo, por lo que ambas son negativas, incluso en el caso de la raíz doble $u=-1$.
:::

:::esempio{titolo="Cómo volver a x cuando el cambio de variable es decreciente"}
Consideremos $4^{-x}-5\cdot2^{-x}+4\leq0$. Al hacer el cambio de variable $u=2^{-x}=\left(\dfrac12\right)^x$ se obtiene el producto $(u-1)(u-4)\leq0$. Por tanto, $1\leq u\leq4$. Los dos extremos son positivos, por lo que pertenecen al recorrido de la función elegida para el cambio de variable.
$$
2^0\leq2^{-x}\leq2^2
\quad\Longleftrightarrow\quad
0\leq-x\leq2
\quad\Longleftrightarrow\quad
-2\leq x\leq0.
$$
A la ordenada $1$ le corresponde la abscisa $0$, mientras que a la ordenada $4$ le corresponde $-2$. El orden de los extremos del intervalo se invierte porque el cambio de variable es decreciente. Por ejemplo, para $x=-1$ se obtiene $u=2$ y el producto vale $(2-1)(2-4)=-2$. En cambio, para $x=1$ se tiene $u=\dfrac12$ y el producto es positivo.

::grafico{f="4^(-x)-5*2^(-x)+4" xmin=-2.4 xmax=1.4 ymin=-3 ymax=8 punti="-2,0,pieno,A;0,0,pieno,B;-1,-2" legenda="4^{-x}-5\cdot2^{-x}+4" titolo="El primer miembro es menor o igual que cero entre las abscisas de $A$ y $B$, incluidos los extremos"}

:::

## Traslaciones y cambios de escala de las gráficas

:::teorema{#trasformazioni titolo="Traslación de la gráfica de una exponencial"}
Sean $a>0$, $a\ne1$ y $h,k\in\mathbb R$. La gráfica de $f(x)=a^{x-h}+k$ se obtiene desplazando la de $y=a^x$ en $h$ unidades en horizontal y $k$ en vertical. La traslación lleva el punto $(0,1)$ al punto $(h,1+k)$ y la asíntota $y=0$ a la recta $y=k$. El recorrido de la función es $(k,+\infty)$ porque $a^{x-h}$ toma todos los valores positivos.
:::

:::esempio{titolo="Asíntota y puntos de corte con los ejes tras una traslación"}
Para $f(x)=2^{x-1}-3$, el punto de referencia es $(1,-2)$ y la asíntota es $y=-3$. Se obtienen dos puntos de corte distintos haciendo primero $x=0$ y luego $y=0$.
$$
\begin{aligned}
f(0)&=2^{-1}-3=-\frac52,\\[4pt]
f(x)=0&\quad\Longleftrightarrow\quad 2^{x-1}=3\\[4pt]
 &\quad\Longleftrightarrow\quad x=1+\log_2 3.
\end{aligned}
$$
El recorrido es $(-3,+\infty)$, por lo que incluye el cero y la gráfica corta el eje $x$. Como $2<3<4$, la abscisa del punto de corte con el eje horizontal está entre $2$ y $3$.

::grafico{f="2^(x-1)-3" xmin=-2 xmax=4 ymin=-4 ymax=4 asintoti="y=-3" punti="0,-2.5;1,-2;2.5849625,0" titolo="La gráfica de $f(x)=2^{x-1}-3$ se mantiene por encima de $y=-3$"}

:::

:::osservazione{titolo="Un factor negativo delante de la potencia"}
En $f(x)=C a^{x-h}+k$, con $C<0$, el término $C a^{x-h}$ toma todos los valores negativos. El recorrido pasa a ser $(-\infty,k)$ y la asíntota sigue siendo $y=k$. El signo de $C$ también invierte el sentido de variación de la curva inicial. Por ejemplo, $3-2^x$ es decreciente, tiene recorrido $(-\infty,3)$ y su gráfica pasa por $(0,2)$.
:::

:::esempio{titolo="Un nivel que la gráfica no alcanza"}
Consideremos $f(x)=5-3^x$. Para averiguar si existe un punto de ordenada $L$, se plantea $5-3^x=L$. De aquí se deduce $3^x=5-L$. Como una potencia de base $3$ es positiva para todo $x$, la ordenada $L$ se alcanza si y solo si $L<5$.
$$
\begin{aligned}
L=4 &\quad\Longrightarrow\quad 3^x=1\quad\Longrightarrow\quad x=0,\\[4pt]
L=5 &\quad\Longrightarrow\quad 3^x=0.
\end{aligned}
$$
En el primer caso se obtiene el punto $(0,4)$. En el segundo, ninguna abscisa real satisface la ecuación. El hecho de que la curva se aproxime a la asíntota no permite incluir la ordenada de esta en el recorrido.
:::

::::teorema{titolo="Recorrido tras una reflexión y una traslación"}
Sean $a>0$, $a\ne1$, $C\ne0$ y $h,k\in\mathbb R$. Para $G(x)=C a^{x-h}+k$, el recorrido es $(k,+\infty)$ si $C>0$ y $(-\infty,k)$ si $C<0$. La ordenada $k$ no pertenece al recorrido en ninguno de los dos casos.

:::dimostrazione
Para averiguar si se alcanza la ordenada $y$, se resuelve $a^{x-h}=\dfrac{y-k}{C}$. Dado que el recorrido de $a^u$ es $(0,+\infty)$, existe una abscisa si y solo si el cociente es positivo. Con $C>0$ se requiere $y>k$, mientras que con $C<0$ se requiere $y<k$. En $y=k$ el cociente vale cero, que no pertenece al recorrido de la función exponencial.
:::
::::

:::esempio{titolo="Curvas a ambos lados de una misma asíntota"}
Las funciones $2+2^x$ y $2-2^x$ tienen la misma asíntota $y=2$. Para una misma abscisa, ambas curvas están a una distancia $2^x$ de la recta, una por encima y la otra por debajo. Por tanto, la gráfica de la segunda es el reflejo de la primera respecto de $y=2$. En $x=0$ las ordenadas valen $3$ y $1$, mientras que en $x=1$ pasan a valer $4$ y $0$.

::grafico{f="2+2^x;2-2^x" xmin=-3.5 xmax=2 ymin=-2.4 ymax=6.7 asintoti="y=2" punti="0,3;0,1;1,4;1,0" segmenti="1,0,1,4" legenda="2+2^x;2-2^x" titolo="Las dos curvas son simétricas respecto de $y=2$"}

:::

## Crecimiento y decrecimiento

:::definizione{#modelli titolo="Factor multiplicativo constante"}
El modelo $N(t)=N_0q^t$ describe una cantidad con valor inicial $N_0>0$ y factor $q>0$ por unidad de tiempo. En efecto, $N(0)=N_0$ y $N(t+1)=qN(t)$. Si la cantidad crece un $10\%$ en cada unidad de tiempo, al valor anterior se le suma el $10\%$ de ese mismo valor, por lo que $q=1{,}10$. Si disminuye un $20\%$, queda el $80\%$, por lo que $q=0{,}80$. El porcentaje de cada paso se calcula sobre el valor al principio de ese paso.
:::

:::esempio{titolo="Dos reducciones porcentuales sucesivas"}
Una cantidad inicial de $200$ disminuye un $20\%$ al día durante dos días consecutivos. Tras el primer día vale $200\cdot0{,}80=160$. Tras el segundo vale $160\cdot0{,}80=128$. El cociente entre el valor final y el inicial es
$$
\frac{128}{200}=(0{,}80)^2=0{,}64.
$$
Por tanto, queda el $64\%$ de la cantidad inicial, lo que supone una reducción total del $36\%$. La segunda disminución es de $32$ unidades porque el nuevo valor de referencia es $160$.
:::

:::esempio{titolo="Reducción a la mitad y duplicación"}
Si una cantidad se duplica cada $T>0$ unidades de tiempo, tras $t$ unidades han transcurrido $\dfrac tT$ periodos, por lo que $N(t)=N_0\cdot2^{\frac tT}$. Para una reducción a la mitad en el mismo intervalo se utiliza $N(t)=N_0\left(\dfrac12\right)^{\frac tT}$. Por ejemplo, si se parte de $80$ unidades y la cantidad se duplica cada $3$ horas, al cabo de $6$ horas se llega a $80\cdot 2^{\frac63}=320$.
:::

:::esempio{titolo="Comparación del crecimiento lineal y el exponencial"}
Dos cantidades valen inicialmente $100$. La primera aumenta $20$ unidades al día. La segunda aumenta cada día un $20\%$. Si se llama $t$ al número de días, se obtienen $A(t)=100+20t$ y $B(t)=100(1{,}20)^t$, respectivamente.

| $t$ | $A(t)$ | $B(t)$ |
|---|---|---|
| $0$ | $100$ | $100$ |
| $1$ | $120$ | $120$ |
| $2$ | $140$ | $144$ |
| $3$ | $160$ | $172{,}8$ |

El primer día los dos aumentos coinciden. A partir de entonces, el crecimiento porcentual se aplica a una cantidad mayor que $100$, por lo que el incremento es cada vez mayor. En el primer modelo, la diferencia $A(t+1)-A(t)$ se mantiene igual a $20$. En el segundo, el cociente de $B(t+1)$ entre $B(t)$ se mantiene igual a $1{,}20$. Estas dos propiedades permiten elegir un modelo comparando medidas tomadas a intervalos de tiempo iguales.
:::

:::osservazione{titolo="Cómo hallar el factor correspondiente a un periodo más corto"}
En un modelo con factor mensual constante, una cantidad pasa de $100$ a $121$ en dos meses. Para hallar el factor de un mes se resuelve $q^2=\dfrac{121}{100}$ eligiendo la raíz positiva, es decir, $q=\dfrac{11}{10}$. Por tanto, el aumento mensual es del $10\%$. Para una variación de $100$ a $81$ en dos meses, el mismo procedimiento da $q=\dfrac9{10}$, por lo que cada mes se pierde un $10\%$. En este segundo caso, la pérdida de $19$ unidades se reparte en $10$ unidades el primer mes y $9$ el segundo.
:::

:::esempio{titolo="Enfriamiento hasta aproximarse a la temperatura ambiente"}
Una bebida tiene una temperatura inicial de $80\,\mathrm{^\circ C}$ y se encuentra en una habitación a $20\,\mathrm{^\circ C}$. En el modelo, cada $5$ minutos se reduce a la mitad la diferencia entre la temperatura de la bebida y la del ambiente. La diferencia inicial es $60\,\mathrm{^\circ C}$, por lo que al cabo de $t$ minutos vale
$$
T(t)-20=60\left(\frac12\right)^{\frac t5}.
$$
Al cabo de $5$ minutos la diferencia es $30$ y la temperatura es $50\,\mathrm{^\circ C}$. Al cabo de $10$ minutos la diferencia es $15$ y la temperatura es $35\,\mathrm{^\circ C}$. El cociente entre las temperaturas de la bebida en esos dos instantes no es $\dfrac12$. Solo se reduce a la mitad la diferencia respecto de la temperatura ambiente. El valor de $T$ se mantiene por encima de $20\,\mathrm{^\circ C}$ y se aproxima a ese nivel, que corresponde a la asíntota del modelo.

::grafico{f="20+60*0.5^(x/5)" xmin=-0.5 xmax=22 ymin=0 ymax=86 asintoti="y=20" nomi="t,T" punti="0,80;5,50,pieno,A;10,35,pieno,B" segmenti="5,20,5,50;10,20,10,35" legenda="20+60\left(\frac12\right)^{\frac{t}{5}}" titolo="Las distancias a $20$ en los puntos $A$ y $B$ son $30$ y $15$, una la mitad de la otra"}

:::

:::esempio{titolo="Elección del modelo a partir de los cocientes"}
Una magnitud toma los valores $24$, $36$ y $54$ a intervalos de dos horas. Los dos cocientes consecutivos son iguales a $\dfrac32$, mientras que las diferencias son $12$ y $18$. Un modelo exponencial con un periodo de dos horas que reproduce los datos es
$$
M(t)=24\left(\frac32\right)^{\frac t2}.
$$
Calcular $M(1)$ equivale a considerar medio periodo. El factor por hora es $\sqrt{\dfrac32}$ y el modelo predice $M(1)=24\sqrt{\dfrac32}$. En cambio, la recta que interpola los dos primeros datos daría $30$ al cabo de una hora y quedaría por debajo del tercer dato. Tomar medidas a intervalos iguales permite identificar el factor exponencial. El valor entre dos medidas es una predicción del modelo y depende de la decisión de aplicar la misma ley entre los instantes de medición.

::grafico{f="24*1.5^(x/2);24+6*x" xmin=-0.35 xmax=5.3 ymin=0 ymax=73 nomi="t,M" punti="0,24;2,36;4,54,pieno,P;4,48" legenda="24\left(\frac32\right)^{\frac{t}{2}};24+6t" titolo="Al cabo de cuatro horas, el modelo exponencial reproduce el dato $54$, mientras que la recta da $48$"}

:::
