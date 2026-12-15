---
titolo: "Ecuaciones y sistemas no lineales"
sommario: "Factorización, ecuaciones bicuadradas, ecuaciones con radicales o valor absoluto, sistemas y comprobación de las soluciones."
---

## Resolver una ecuación por factorización

::::teorema{#fattorizzazione titolo="Propiedad del producto nulo"}
Los **factores** de un producto son las expresiones que se multiplican. En $x(x-3)(x+3)$ los factores son $x$, $x-3$ y $x+3$. Una **raíz** o **solución** de una ecuación es un valor de la incógnita que hace que la igualdad se cumpla. El **dominio** es el conjunto de valores de la incógnita para los que están definidas todas las expresiones.

La **propiedad del producto nulo** establece que, si dos o más factores están definidos en el dominio considerado, su producto es cero si y solo si al menos uno de ellos es cero. El **primer miembro** de una ecuación es la expresión situada a la izquierda del signo $=$ y el **segundo miembro** es la situada a la derecha. Por tanto, para resolver una ecuación cuyo segundo miembro es cero, se escribe el primero como un producto y se iguala cada factor a cero por separado.
:::dimostrazione
Si un factor vale cero, el producto vale cero, porque cualquier número multiplicado por cero da cero.

Recíprocamente, sean $a$ y $b$ dos factores tales que $ab=0$ y supongamos que $a\ne0$. Al multiplicar ambos miembros por el inverso $\dfrac1a$ se obtiene $\dfrac1a\cdot ab=\dfrac1a\cdot0$, es decir, $b=0$. Por tanto, al menos uno de los dos factores se anula. Si hay tres o más factores, se repite el razonamiento considerando el producto de los primeros como un solo factor.
:::
::::

:::esempio{titolo="Cada factor da lugar a un caso"}
En $x^3-9x=0$ se **saca factor común** $x$, es decir, se escribe una sola vez delante de lo que queda de los dos términos. Después se factoriza $x^2-9$ mediante la **diferencia de cuadrados** $a^2-b^2=(a-b)(a+b)$, con $a=x$ y $b=3$.

$$
\begin{aligned}
x^3-9x&=x(x^2-9)\\[6pt]
&=x(x-3)(x+3)=0.
\end{aligned}
$$

Cada factor da una raíz. Primero se obtiene $x=0$, después $x-3=0$, es decir, $x=3$, y por último $x+3=0$, es decir, $x=-3$. El **conjunto de soluciones** es, por tanto, $\{-3,0,3\}$. En la gráfica, las tres soluciones son las **abscisas** (coordenadas $x$) de los tres puntos en los que la curva corta al eje $x$.

Si se dividiera directamente entre $x$, se obtendría $x^2=9$ y se perdería la raíz cero. La división entre $x$ solo tiene sentido si $x\ne0$, así que antes de dividir hay que estudiar por separado el caso $x=0$.

::grafico{f="x^3-9*x" xmin=-3.8 xmax=3.8 ymin=-14 ymax=14 punti="-3,0,pieno;0,0,pieno;3,0,pieno" titolo="Los tres factores lineales determinan tres puntos de corte con el eje"}
:::

:::osservazione{titolo="Ceros distintos y multiplicidad"}
En $x^2(x-2)^3=0$ hay dos raíces distintas, $0$ y $2$. El factor $x$ aparece dos veces, porque $x^2=x\cdot x$, y el factor $x-2$ aparece tres veces. El número de veces que aparece el factor correspondiente a una raíz es la **multiplicidad** de esa raíz. El cero tiene multiplicidad $2$ y el número $2$ tiene multiplicidad $3$. En este ejemplo, la suma de las multiplicidades, $2+3=5$, coincide con el **grado** del polinomio, es decir, con el mayor exponente de la incógnita. El coeficiente del término de mayor grado es el **coeficiente principal**. Si vale $1$, el polinomio es **mónico**, como $x(x+1)(x-2)=x^3-x^2-2x$.

Cerca de cero, $x^2$ es positivo a ambos lados y $(x-2)^3$ es negativo. El producto es, por tanto, negativo a la izquierda y a la derecha de $0$, de modo que la gráfica toca el eje en $0$ y se mantiene por debajo. Al pasar por $2$, el factor cúbico cambia de signo y $x^2$ sigue siendo positivo, por lo que la gráfica cruza el eje. En general, en una raíz de multiplicidad par la gráfica toca el eje sin cruzarlo y en una de multiplicidad impar lo cruza. Contar los factores permite distinguir la multiplicidad del número de raíces.
:::

## Ecuaciones bicuadradas

::::teorema{#biquadratiche titolo="De la incógnita a su cuadrado y viceversa"}
Una ecuación **bicuadrada** tiene la forma $ax^4+bx^2+c=0$ con $a\ne0$. Solo puede contener $x^4$, $x^2$ y un término independiente. Como $x^4=(x^2)^2$, se introduce la **incógnita auxiliar** $t=x^2$ y se obtiene una ecuación de segundo grado en $t$.

$$
at^2+bt+c=0.
$$

Se resuelve la ecuación en $t$, se conservan solo las raíces **no negativas**, es decir, las que cumplen $t\ge0$, y se vuelve a $x$ resolviendo $x^2=t$.

- Cada $t>0$ da dos valores opuestos, $x=-\sqrt t$ y $x=\sqrt t$, que se escriben conjuntamente como $x=\pm\sqrt t$ (el signo se lee «más o menos»).
- $t=0$ solo da $x=0$.
- $t<0$ no da ningún valor real de $x$.
:::dimostrazione
Para todo número real $x$, el cuadrado $t=x^2$ es no negativo y se cumple $x^4=(x^2)^2=t^2$. Por tanto, cada solución $x$ da una solución $t\ge0$ de la ecuación en $t$. Recíprocamente, de cada $t>0$ obtenido se deducen $x=-\sqrt t$ y $x=\sqrt t$, cuyos cuadrados valen $t$. El valor $t=0$ solo da $x=0$. Ningún $t<0$ puede ser el cuadrado de un número real. Estos casos abarcan todas las posibilidades.
:::
::::

:::esempio{titolo="Cuatro raíces o solo tres"}
En $x^4-5x^2+4=0$ se hace el cambio $t=x^2$ y se obtiene $t^2-5t+4=0$. Los números $1$ y $4$ suman $5$ y su producto es $4$, por lo que $t^2-5t+4=(t-1)(t-4)$ y los dos valores de $t$ son $1$ y $4$. Como son distintos y positivos, de $x^2=1$ se obtiene $x=\pm1$ y de $x^2=4$ se obtiene $x=\pm2$.

En $x^4-4x^2=0$, en cambio, la ecuación en $t$ es $t^2-4t=t(t-4)=0$ y da $t=0$ y $t=4$. De $t=0$ solo se obtiene $0$ y de $t=4$ se obtienen $-2$ y $2$, por lo que las soluciones son $-2$, $0$ y $2$. En la gráfica, la curva toca el eje en cero sin cambiar de signo, porque $x^4-4x^2=x^2(x^2-4)$ y el factor $x^2$ hace que el cero tenga multiplicidad dos.

::grafico{f="x^4-4*x^2" xmin=-2.65 xmax=2.65 ymin=-5 ymax=10 punti="-2,0,pieno;0,0,pieno;2,0,pieno" titolo="t = 0 da una sola abscisa y t = 4 da dos"}
:::

:::esempio{titolo="Una solución auxiliar que no da ningún valor real de x"}
Para resolver $x^4+x^2-2=0$, se hace el cambio $t=x^2$ y se obtiene $t^2+t-2=(t+2)(t-1)=0$, con $t=-2$ y $t=1$. Hay que descartar el valor $-2$ antes de extraer cualquier raíz, porque un cuadrado nunca es negativo. De $t=1$ se obtienen $-1$ y $1$.

Si la ecuación auxiliar fuese $(t-3)^2=0$, el valor $t=3$ sería una **raíz doble**, con el factor $t-3$ repetido dos veces, y aun así daría dos números reales distintos, $-\sqrt3$ y $\sqrt3$. Por tanto, también es importante distinguir los valores de $t$ de los de $x$ cuando hay una raíz doble.
:::

:::osservazione{titolo="Cómo reconocer de antemano el caso de tres raíces"}
Una ecuación bicuadrada tiene exactamente tres raíces reales distintas cuando las raíces de la ecuación auxiliar son cero y un número estrictamente positivo, es decir, mayor que cero.

El cero es raíz de $at^2+bt+c=0$ si y solo si $c=0$, porque al sustituir $t=0$ queda $c=0$. El número $c$ es el **término independiente**, el que no contiene la incógnita. Cuando este término es cero, se saca factor común $t$, es decir, $at^2+bt=t(at+b)$, y la otra raíz es $-\dfrac ba$. Por tanto, el criterio es el siguiente.

$$
\begin{cases}
c=0,\\[4pt]
-\frac ba>0.
\end{cases}
$$

Si la otra raíz es negativa o coincide con cero, solo queda $x=0$. Un valor positivo de $t$ nunca da una sola abscisa real.
:::

## Ecuaciones con una raíz cuadrada

::::teorema{#irrazionali titolo="Cuándo es reversible elevar al cuadrado"}
Una ecuación es **irracional** cuando la incógnita aparece bajo el signo radical. El **radicando** es la expresión que figura bajo ese signo. En $\sqrt{x+6}$ el radicando es $x+6$. El símbolo $\sqrt a$ representa la **raíz cuadrada principal** de $a$, es decir, el número no negativo cuyo cuadrado es $a$. Por ejemplo, $\sqrt9=3$, aunque también se cumple $(-3)^2=9$. Las notaciones $A(x)$ y $B(x)$ representan dos expresiones que contienen $x$.

En los puntos en los que $A(x)$ y $B(x)$ están definidas, la relación $\sqrt{A(x)}=B(x)$ equivale a

$$
\begin{cases}
A(x)\ge0,\\
B(x)\ge0,\\
A(x)=B(x)^2.
\end{cases}
$$

La condición $B(x)\ge0$ hace que el paso sea **reversible**, es decir, que el conjunto de soluciones no cambie.

:::dimostrazione
La raíz cuadrada real de un número existe si el radicando es no negativo y su valor es no negativo. Por tanto, si $\sqrt{A(x)}=B(x)$, se cumplen $A(x)\ge0$ y $B(x)\ge0$. Dos números iguales tienen cuadrados iguales, así que $A(x)=B(x)^2$.

Recíprocamente, si $A(x)=B(x)^2$ y $B(x)\ge0$, entonces $B(x)$ es un número no negativo cuyo cuadrado es $A(x)$. Por tanto, $B(x)$ coincide con la raíz principal $\sqrt{A(x)}$.
:::
::::

:::esempio{titolo="Un candidato tiene el signo incorrecto"}
En $\sqrt{x+6}=x$ el radicando exige que $x+6\ge0$, es decir, $x\ge-6$, y el segundo miembro exige que $x\ge0$. Al elevar al cuadrado se obtiene

$$
\begin{aligned}
x+6&=x^2\\[6pt]
x^2-x-6&=0\\[6pt]
(x-3)(x+2)&=0.
\end{aligned}
$$

Los valores $3$ y $-2$ son **candidatos**, es decir, valores que hay que comprobar en la ecuación inicial. El candidato $-2$ solo cumple la condición del dominio de la raíz, pero $\sqrt{-2+6}=\sqrt4=2$, que es distinto de $-2$. Este tipo de candidato se denomina **solución extraña**. El candidato $3$ cumple $\sqrt9=3$, de modo que la única solución es $x=3$. En la gráfica, las dos curvas originales solo se cortan en un punto, $P=(3,3)$.

Una función es **creciente** si su valor aumenta al aumentar $x$ y **decreciente** si disminuye. Como $\sqrt x$ es creciente y $2-x$ es decreciente, la ecuación $\sqrt x=2-x$ tiene a lo sumo una solución, que es $x=1$.

::grafico{f="sqrt(x+6);x" legenda="y=\sqrt{x+6};y=x" xmin=-6.7 xmax=5.5 ymin=-3 ymax=5.7 punti="3,3,pieno,P" titolo="Solo x = 3 iguala los dos miembros de la ecuación original"}
:::

:::osservazione{titolo="El mismo cuadrado con signos distintos"}
El dominio de la ecuación $\sqrt{x^2}=x$ es $\mathbb R$, el conjunto de todos los números reales, porque $x^2\ge0$ para todo $x$. Si solo se igualaran los cuadrados, se obtendría $x^2=x^2$, que es una **identidad**, es decir, una igualdad que se cumple para cualquier valor de $x$.

Sin embargo, la relación inicial exige que $x\ge0$, porque el primer miembro es el **valor absoluto** $|x|$. El valor absoluto de un número es el propio número si es no negativo y su opuesto si es negativo. Por ejemplo, $|5|=5$ y $|-3|=3$. Este caso muestra que la ecuación transformada puede llegar a ser una identidad aunque la igualdad original solo se cumpla en una parte del dominio.
:::

:::osservazione{titolo="Raíces de índice impar"}
La **raíz cúbica** $\sqrt[3]a$ es el número real que, elevado al cubo, da $a$. Por ejemplo, $\sqrt[3]8=2$ y $\sqrt[3]{-27}=-3$, ya que $(-3)^3=-27$. La función raíz cúbica real es la inversa de la función cubo en toda la recta real. Por tanto, puede tomar valores negativos. Elevar al cubo conserva la equivalencia sin imponer condiciones de signo a los miembros, porque dos números distintos tienen cubos distintos.

Por ejemplo, $\sqrt[3]{x-2}=-3$ equivale a $x-2=(-3)^3=-27$, de donde se deduce $x=-25$. Si el segundo miembro contiene la incógnita, se aplica el mismo principio. De $\sqrt[3]x=-x$ se deduce $x=(-x)^3=-x^3$, es decir, $x^3+x=x(x^2+1)=0$. El factor $x^2+1$ vale al menos $1$, de modo que solo queda la solución $0$, que también cumple la relación inicial.
:::

## Ecuaciones con dos radicales

:::esempio{#due-radicali titolo="Aislar el radical y mantener la condición de signo"}
En $\sqrt{x+1}+\sqrt x=3$ ambos radicandos deben ser no negativos y basta con exigir $x\ge0$, que implica también $x+1\ge0$. Se **aísla** la primera raíz, es decir, se deja sola en el primer miembro y se obtiene $\sqrt{x+1}=3-\sqrt x$. El segundo miembro debe ser no negativo y $3-\sqrt x\ge0$ significa que $\sqrt x\le3$, es decir, $x\le9$. Por tanto, en el intervalo $0\le x\le9$ se puede elevar al cuadrado sin perder la equivalencia.

En el segundo miembro se aplica la fórmula del **cuadrado de un binomio** $(a-b)^2=a^2-2ab+b^2$, con $a=3$ y $b=\sqrt x$. El término $-2ab=-6\sqrt x$ es el **doble producto** o término mixto.

$$
\begin{aligned}
x+1&=9-6\sqrt x+x\\[6pt]
\sqrt x&=\frac43\\[6pt]
x&=\frac{16}{9}.
\end{aligned}
$$

En el segundo paso se resta $x$ a ambos miembros, se obtiene $6\sqrt x=8$ y se divide entre $6$. La última elevación al cuadrado es reversible porque $\dfrac43>0$.

El valor pertenece al intervalo admitido y las dos raíces originales son $\sqrt{\dfrac{25}{9}}=\dfrac53$ y $\sqrt{\dfrac{16}{9}}=\dfrac43$, cuya suma es $3$. Ha sido necesario desarrollar el cuadrado del binomio para conservar el término mixto, que es precisamente el que permite despejar $\sqrt x$. En la gráfica, el segmento vertical en $x=9$ señala el punto en el que $y=3-\sqrt x$ llega al eje.

::grafico{f="sqrt(x+1);3-sqrt(x)" legenda="y=\sqrt{x+1};y=3-\sqrt x" xmin=-0.7 xmax=10.6 ymin=-0.6 ymax=4.3 punti="1.777777778,1.666666667,pieno,P;9,0,pieno" segmenti="9,0,9,3.4" titolo="La gráfica del miembro 3 − √x debe estar sobre el eje o por encima de él"}
:::

:::attenzione{titolo="Comprobar el signo puede bastar para concluir el cálculo"}
En $\sqrt{x+4}+\sqrt x=1$ el dominio es $x\ge0$. Para $x\ge0$ el radicando $x+4$ vale al menos $4$, así que el primer radical vale al menos $2$ y el otro es no negativo. Por tanto, la suma vale al menos $2$ y no puede valer $1$.

Si se aísla la primera raíz, $\sqrt{x+4}=1-\sqrt x$, y se eleva al cuadrado sin comprobar el signo, se llega a

$$
\begin{aligned}
x+4&=1-2\sqrt x+x\\[6pt]
2\sqrt x&=-3\\[6pt]
\sqrt x&=-\frac32.
\end{aligned}
$$

Si se volviera a elevar al cuadrado, aparecería el candidato $\dfrac94$, pero la raíz principal no puede ser negativa. Detenerse en la primera condición imposible evita que aparezca una solución extraña.
:::

:::esempio{titolo="Una diferencia de radicales y un valor límite"}
En $\sqrt{x+4}-\sqrt x=k$ la letra $k$ es un **parámetro**, es decir, un número fijo cuyo valor no se especifica. Se buscan las soluciones para $k>0$, con dominio $x\ge0$. Al aislar la primera raíz se obtiene $\sqrt{x+4}=k+\sqrt x$. El segundo miembro es positivo en todo el dominio, porque $k>0$ y $\sqrt x\ge0$. Al elevar al cuadrado se obtiene

$$
\begin{aligned}
x+4&=k^2+2k\sqrt x+x\\[6pt]
4&=k^2+2k\sqrt x\\[6pt]
\sqrt x&=\frac{4-k^2}{2k}.
\end{aligned}
$$

Se puede dividir entre $2k$ porque $k>0$. El resultado es igual a $\sqrt x$, por lo que debe ser no negativo. Como el denominador $2k$ es positivo, se requiere que $4-k^2\ge0$, es decir, $k^2\le4$. Para $k=2$ se tiene $\sqrt x=0$ y la única solución es $x=0$. Para $k=1$ se tiene $\sqrt x=\dfrac32$ y $x=\dfrac94$. Al sustituir se obtiene $\sqrt{\dfrac{25}{4}}-\sqrt{\dfrac94}=\dfrac52-\dfrac32=1$. Si $k>2$, el valor $\dfrac{4-k^2}{2k}$ es negativo, de modo que no se cumple la condición de signo y no hay soluciones. Por eso no se vuelve a elevar al cuadrado.
:::

## Valor absoluto y distinción de casos

::::teorema{#assoluto titolo="El signo determina qué rama se utiliza"}
El **argumento** de un valor absoluto es la expresión que contiene. En $|2x-1|$ el argumento es $2x-1$. Para que se cumpla $|A(x)|=B(x)$ es necesario que $B(x)\ge0$, ya que el valor absoluto nunca es negativo. A continuación, se divide el dominio en dos **ramas** según el signo del argumento.

- En los puntos en los que $A(x)\ge0$ se cumple $|A(x)|=A(x)$ y se resuelve $A(x)=B(x)$.
- En los puntos en los que $A(x)<0$ se cumple $|A(x)|=-A(x)$ y se resuelve $-A(x)=B(x)$.

Cada solución debe cumplir la condición de signo de la rama correspondiente.
:::dimostrazione
Esto se deduce de la definición del valor absoluto, que da $A(x)$ en el primer caso y su opuesto en el segundo. Los dos casos abarcan todos los puntos del dominio. Si $A(x)=0$, ambas expresiones valen cero, así que ese punto solo satisface la ecuación si también se cumple $B(x)=0$.
:::
::::

:::esempio{titolo="Comprobar a qué rama pertenece cada solución"}
Para que se cumpla $|2x-1|=x+2$ se necesita que $x+2\ge0$, es decir, $x\ge-2$. El argumento $2x-1$ se anula en $x=\dfrac12$, punto que separa las dos ramas.

- En la rama $x\ge\dfrac12$ el argumento es no negativo y se resuelve $2x-1=x+2$, de donde se obtiene $x=3$.
- En la rama $-2\le x<\dfrac12$ el argumento es negativo, de modo que $|2x-1|=1-2x$. Se resuelve $1-2x=x+2$, es decir, $-3x=1$, y se obtiene $x=-\dfrac13$.

Ambas soluciones pertenecen a sus respectivos intervalos, ya que $3\ge\dfrac12$ y $-2\le-\dfrac13<\dfrac12$. Las **ordenadas** (coordenadas $y$) correspondientes, $5$ y $\dfrac53$, son los valores comunes de los dos miembros en los puntos de corte de las gráficas. Las soluciones son las abscisas. El punto $\left(\dfrac12,0\right)$ de la gráfica es aquel en el que $y=|2x-1|$ cambia de rama.

::grafico{f="abs(2*x-1);x+2" legenda="y=|2x-1|;y=x+2" xmin=-2.5 xmax=4.15 ymin=-0.7 ymax=7.25 punti="-0.333333333,1.666666667,pieno;3,5,pieno;0.5,0,pieno" titolo="Cada solución pertenece a la rama utilizada para hallarla"}
:::

:::osservazione{titolo="Distancia y conjunto de soluciones"}
En la recta numérica, $|x-2|$ es la distancia entre $x$ y $2$. Resolver $|x-2|=3$ consiste, por tanto, en buscar las abscisas que están a una distancia $3$ de $2$, es decir, $2-3=-1$ y $2+3=5$. Los dos valores son simétricos respecto de $2$, que es su **punto medio** $\dfrac{-1+5}{2}$. Por la misma razón, como $|x+1|=|x-(-1)|$, resolver la ecuación $|x-3|=|x+1|$ consiste en buscar el punto equidistante de $3$ y de $-1$, es decir, su punto medio $x=\dfrac{3+(-1)}{2}=1$. Si en la primera ecuación se sustituye la distancia $3$ por cero, solo queda $x=2$, y si se sustituye por un número negativo, no hay soluciones.

Si el segundo miembro es variable, el número de soluciones puede volver a cambiar. En $|x-1|=x-1$ todos los valores $x\ge1$ cumplen la igualdad, porque el argumento ya es no negativo, mientras que para $x<1$ el segundo miembro es negativo. El conjunto de soluciones es, por tanto, el intervalo $[1,+\infty)$, formado por todos los números mayores o iguales que $1$. El corchete indica que $1$ está incluido.

Si la incógnita solo aparece en $|x|$, se hace el cambio $t=|x|$, con $t\ge0$. En $\bigl||x|-2\bigr|=1$ se obtiene $|t-2|=1$, es decir, $t=1$ o $t=3$, y cada $t>0$ da dos valores opuestos, de modo que se obtiene $x=\pm1$ y $x=\pm3$.
:::

:::esempio{titolo="Otra forma de proceder cuando hay dos valores absolutos"}
En $|x-5|=|2x-1|$ ambos miembros son no negativos. Igualar los cuadrados es un paso reversible y da $(x-5)^2=(2x-1)^2$. Se pasan todos los términos al primer miembro y se factoriza la diferencia de cuadrados con $a=x-5$ y $b=2x-1$.

$$
\begin{aligned}
(x-5)^2-(2x-1)^2&=0\\[6pt]
\bigl[(x-5)-(2x-1)\bigr]\bigl[(x-5)+(2x-1)\bigr]&=0\\[6pt]
(-x-4)(3x-6)&=0.
\end{aligned}
$$

Los candidatos son $-4$ y $2$. Para el primer valor, los dos argumentos valen $-9$. Para el segundo, valen $-3$ y $3$. Por tanto, dos valores absolutos son iguales cuando sus argumentos coinciden o son opuestos.
:::

## Sistemas con una ecuación lineal y otra no lineal

::::teorema{#sistemi titolo="Sustituir y reconstruir el par"}
Un **sistema** es un conjunto de ecuaciones que deben cumplirse a la vez. En un sistema con dos incógnitas, cada solución es un **par ordenado** $(x,y)$. El orden importa, ya que $(1,2)$ y $(2,1)$ son pares distintos. El sistema es **no lineal** cuando al menos una ecuación no es de primer grado, como ocurre con $y=x^2$. La notación $y=g(x)$ indica que $y$ viene dada por una expresión en $x$, como $y=2x+3$, y $F(x,y)=0$ representa otra ecuación en $x$ e $y$.

En un sistema con $y=g(x)$ y $F(x,y)=0$, se puede resolver $F(x,g(x))=0$ en los puntos en los que las expresiones están definidas. Es el **método de sustitución**. Se escribe $g(x)$ en lugar de $y$ y solo queda la incógnita $x$. A cada valor admisible de $x$ se le asocia el par $(x,g(x))$.
:::dimostrazione
Un par que es solución del sistema satisface la primera ecuación, por lo que $y=g(x)$, y al escribir $g(x)$ en lugar de $y$ en la segunda se mantiene la igualdad. Recíprocamente, si se cumple la ecuación obtenida tras la sustitución y el par reconstruido es admisible, ese mismo par satisface ambas ecuaciones del sistema. Por eso se utiliza en cada par el valor $y=g(x)$ que corresponde a esa $x$.
:::
::::

:::esempio{titolo="La recta corta a la parábola en dos puntos"}
La gráfica de $y=x^2$ es una **parábola** y la de $y=2x+3$ es una recta. En los puntos de corte las dos ordenadas son iguales, de modo que $x^2=2x+3$, es decir, $x^2-2x-3=0$. Al factorizar se obtiene $(x-3)(x+1)=0$.

Para $x=-1$ la recta da $y=2\cdot(-1)+3=1$. Para $x=3$ da $y=2\cdot3+3=9$. Se obtienen $(-1,1)$ y $(3,9)$. Si se intercambiaran las ordenadas obtenidas, se formarían pares que no satisfacen el sistema. La comprobación consiste en calcular la ordenada con ambas ecuaciones.

::grafico{f="x^2;2*x+3" legenda="y=x^2;y=2x+3" xmin=-2 xmax=3.8 ymin=-1.4 ymax=11.8 punti="-1,1,pieno;3,9,pieno" segmenti="-1,0,-1,1;3,0,3,9" titolo="En cada punto de corte, las dos curvas dan la misma ordenada"}
:::

:::esempio{titolo="De la ausencia de intersecciones a la tangencia"}
Dadas $y=x^2$ y $y=2x+m$, donde $m$ es un parámetro, al igualar las ordenadas se obtiene $x^2-2x=m$. Se **completa el cuadrado**, es decir, se suma $1$ a ambos miembros para que el primero quede en la forma $x^2-2x+1=(x-1)^2$.

$$
(x-1)^2=m+1.
$$

- Si $m<-1$, el segundo miembro es negativo, por lo que no puede ser igual al cuadrado de un número real y no hay puntos de corte.
- Si $m=-1$, se tiene $(x-1)^2=0$, por lo que $x=1$ y se obtiene un único par $(1,1)$. La recta es **tangente** a la parábola, es decir, la toca en un solo punto sin cruzarla.
- Si $m>-1$, se tiene $x-1=\pm\sqrt{m+1}$ y los dos signos dan dos abscisas distintas y, por tanto, dos pares.

En la gráfica, la recta $y=2x-1$, con $m=-1$, toca la parábola en $(1,1)$, mientras que $y=2x-2$, con $m=-2$, queda por debajo. Si la recta fuese vertical, como $x=2$, se sustituiría el valor de $x$ en la ecuación de la parábola y se obtendría $(2,4)$.

::grafico{f="x^2;2*x-1;2*x-2" legenda="y=x^2;y=2x-1;y=2x-2" xmin=-1.25 xmax=3.15 ymin=-2.65 ymax=6.8 punti="1,1,pieno" titolo="Una recta es tangente y la otra queda por debajo de la parábola"}
:::

## Sistemas simétricos

::::teorema{#somma-prodotto titolo="Hallar las incógnitas a partir de su suma y su producto"}
Un sistema es **simétrico** cuando al intercambiar $x$ e $y$ las ecuaciones no cambian, como ocurre en el siguiente sistema de suma $s$ y producto $p$.

$$
\begin{cases}
x+y=s,\\
xy=p.
\end{cases}
$$

Las incógnitas son las raíces de la ecuación auxiliar $t^2-st+p=0$. Su **discriminante** es $\Delta=s^2-4p$ (la letra griega «delta» representa el discriminante), la cantidad que aparece bajo el signo radical en la fórmula general.

- Dos raíces reales distintas $t_1$ y $t_2$ dan dos pares ordenados, $(t_1,t_2)$ y $(t_2,t_1)$.
- Una raíz doble $t_1$ da un único par, $(t_1,t_1)$.
- Si las raíces no son reales, es decir, si $\Delta<0$, no hay pares de números reales.
:::dimostrazione
Para cada par que es solución del sistema, al desarrollar el producto se obtiene

$$
(t-x)(t-y)=t^2-(x+y)t+xy=t^2-st+p,
$$

por lo que $x$ e $y$ son las raíces de $t^2-st+p$. Recíprocamente, las dos raíces reales del polinomio tienen suma $s$ y producto $p$ por las **relaciones de Viète**, que vinculan la suma y el producto de las raíces con los coeficientes. Al intercambiarlas, se siguen cumpliendo ambas ecuaciones. El intercambio solo da lugar a un segundo par si las raíces son distintas.
:::
::::

:::esempio{titolo="Hallar el producto a partir de la suma de los cuadrados"}
Supongamos que $x+y=5$ y $x^2+y^2=13$. Al desarrollar el cuadrado de la suma y sustituir los datos se obtiene

$$
\begin{aligned}
(x+y)^2&=x^2+y^2+2xy\\[6pt]
25&=13+2xy\\[6pt]
xy&=6.
\end{aligned}
$$

La ecuación $t^2-5t+6=(t-2)(t-3)=0$ da $2$ y $3$. El sistema admite los pares $(2,3)$ y $(3,2)$, en los que la suma es $5$ y la suma de los cuadrados es $4+9=13$. Como $(x+y)^3=x^3+y^3+3xy(x+y)$, también se cumple $x^3+y^3=(x+y)^3-3xy(x+y)=125-3\cdot6\cdot5=35$. En la gráfica, la primera condición corresponde a la recta $y=5-x$. La segunda corresponde a la **circunferencia** de centro en el origen y radio $\sqrt{13}$ (los puntos que están a una distancia $\sqrt{13}$ del origen). Los puntos $P$ y $Q$ son las dos soluciones. Si se añade la condición $x\le y$, solo queda $(2,3)$.

::grafico{f="5-x" curve="sqrt(13)*cos(t),sqrt(13)*sin(t),0,6.283185307" legenda="y=5-x;x^2+y^2=13" xmin=-3.95 xmax=5.2 ymin=-3.95 ymax=5.2 uguale=1 punti="2,3,pieno,P;3,2,pieno,Q" titolo="Al intercambiar las coordenadas, se siguen cumpliendo las dos relaciones"}
:::

:::osservazione{titolo="Una condición previa a la aplicación de la fórmula"}
Para cualquier par de números reales se cumple

$$
(x+y)^2-4xy=x^2+2xy+y^2-4xy=x^2-2xy+y^2=(x-y)^2.
$$

Como $(x-y)^2\ge0$, se deduce que $s^2-4p\ge0$, es decir, $p\le\dfrac{s^2}{4}$. Si la suma es $2$, el producto máximo es $\dfrac{2^2}{4}=1$, de modo que exigir que la suma sea $2$ y el producto $3$ incumple la condición. Si la suma es $2$ y el producto es $1$, se tiene $(x-y)^2=4-4=0$, la diferencia debe ser cero y el único par es $(1,1)$. Como $s^2-4p$ es el discriminante $\Delta$, la condición equivale a $\Delta\ge0$.
:::

:::esempio{titolo="Una circunferencia de radio insuficiente"}
En el sistema $x+y=4$, $x^2+y^2=q$, se utiliza la igualdad $(x+y)^2+(x-y)^2=2(x^2+y^2)$, que se obtiene sumando los desarrollos de los cuadrados. De ella se deduce que

$$
(x-y)^2=2(x^2+y^2)-(x+y)^2=2q-16.
$$

Por tanto, se necesita que $2q-16\ge0$, es decir, $q\ge8$. Si $q=8$, las incógnitas son iguales y el único par es $(2,2)$. Para $q>8$ las diferencias posibles son $\sqrt{2q-16}$ y $-\sqrt{2q-16}$, opuestas y distintas. Cada una, junto con la suma $4$, determina un par. Por ejemplo, con $q=10$ las diferencias valen $2$ y $-2$ y, junto con $x+y=4$, dan $(3,1)$ y $(1,3)$.

La ecuación $x^2+y^2=q$ representa, para valores positivos del parámetro, una circunferencia de radio $\sqrt q$. Cuando $0\le q<8$, no hay puntos comunes con la recta, pues el radio es insuficiente y en el caso de radio cero solo queda el origen. Al aumentar el radio hasta el valor límite $\sqrt8$ se produce la tangencia.
:::

## Dominio y condiciones del problema

:::esempio{#dominio titolo="Simplificar un factor sin volver a admitir su cero"}
La **condición de existencia** de una fracción es que el denominador sea distinto de cero. En $\dfrac{x(x-2)(x+2)}{x-2}=0$ el denominador exige que $x\ne2$. Para $x\ne2$ el factor $x-2$ es común al numerador y al denominador y se puede simplificar, de modo que en el dominio la ecuación se convierte en $x(x+2)=0$.

Quedan $x=0$ y $x=-2$, que anulan el numerador sin anular el denominador. La expresión simplificada valdría $2\cdot4=8$ en $x=2$, pero la gráfica de la fracción no contiene ese punto, marcado con un círculo vacío. Hay que mantener la condición de existencia aunque cambie la forma de la expresión.

::grafico{f="x*(x+2)" xmin=-3.3 xmax=2.9 ymin=-2 ymax=10 punti="-2,0,pieno;0,0,pieno;2,8,vuoto" titolo="La gráfica tiene dos ceros admisibles y le falta el punto (2, 8)"}
:::

:::esempio{titolo="El problema puede imponer un orden"}
Dos lados adyacentes de un rectángulo miden $x$ y $y$ centímetros. Las medidas cumplen $x+y=7$ y $xy=12$. Las raíces del polinomio auxiliar $t^2-7t+12=(t-3)(t-4)$ son $3$ y $4$, ambas positivas. Se obtienen los pares ordenados $(3,4)$ y $(4,3)$.

Si $x$ representa específicamente el lado más corto, debe cumplirse $x<y$ y solo se conserva $(3,4)$. Esta elección mantiene el área $12\,\mathrm{cm}^2$ y el perímetro $14\,\mathrm{cm}$. La restricción procede de la descripción de las medidas, pues las dos ecuaciones por sí solas son simétricas.
:::

:::esempio{titolo="El radicando también aparece en el denominador"}
En $\sqrt{x-4}=\dfrac1{x-4}$ el radicando exige que $x\ge4$ y el denominador exige que $x\ne4$. Las dos condiciones juntas dan el dominio $x>4$.

Se hace el cambio $u=\sqrt{x-4}$. Entonces $u>0$ y $x-4=u^2$, de modo que la ecuación se convierte en $u=\dfrac1{u^2}$. Al multiplicar ambos miembros por $u^2$ se obtiene $u^3=1$ y el único número real cuyo cubo es $1$ es $u=1$. De $\sqrt{x-4}=1$ se deduce $x-4=1$, es decir, $x=5$. La condición $u>0$ hace reversible el paso en el que se multiplica por $u^2$, porque $u^2$ es distinto de cero. En $x=5$ los dos miembros originales valen $1$.
:::
