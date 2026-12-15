---
titolo: "Ecuaciones, inecuaciones y sistemas"
sommario: "Cómo resolver ecuaciones polinómicas y racionales, determinar el signo de productos y trinomios y discutir sistemas y ecuaciones con parámetros."
---

## El dominio y las soluciones

:::definizione{#equazioni titolo="Conjunto de soluciones"}
En una ecuación, los dos miembros deben estar definidos para el mismo valor de la incógnita. El conjunto de valores para los que se pueden calcular ambos miembros es el **dominio** de la ecuación. Los números del dominio que hacen que los dos miembros sean iguales forman el **conjunto de soluciones**, que se denota por $S$.

En la ecuación $\dfrac{x+2}{x-1}=3$ el denominador se anula para $x=1$, por lo que el dominio es $\mathbb R\setminus\{1\}$. Para cada número del dominio podemos multiplicar por $x-1$ y deshacer la operación dividiendo por el mismo factor.

$$
\begin{aligned}
\frac{x+2}{x-1}=3
&\iff x+2=3(x-1) \\[4pt]
&\iff 2x=5 \\[4pt]
&\iff x=\frac52.
\end{aligned}
$$

Como $\dfrac52$ pertenece al dominio, el conjunto de soluciones es $S=\left\{\dfrac52\right\}$. El símbolo $\iff$ se lee *si y solo si*. Si se cumple la condición $x\neq1$, de cada línea se puede deducir la anterior.
:::

:::teorema{#equivalenza titolo="Transformaciones equivalentes"}
Dos ecuaciones son **equivalentes** cuando tienen el mismo conjunto de soluciones en el dominio considerado. Sumar la misma expresión a ambos miembros es una operación reversible donde la expresión está definida. Multiplicar o dividir ambos miembros por una misma expresión es reversible donde está definida y su valor es distinto de cero.

Cuando un factor puede valer cero, hay que distinguir los dos casos antes de dividir. Por ejemplo, en $x(x-4)=0$ el valor $x=0$ satisface la ecuación. Para $x\neq0$ podemos dividir por $x$ y obtenemos $x=4$. Así se hallan las dos soluciones.
:::

:::esempio{titolo="El producto nulo"}
Para cualquier par de números reales $u,v$, el producto $uv$ vale cero si y solo si al menos uno de los factores vale cero. En efecto, si $u\neq0$, se puede dividir la igualdad $uv=0$ por $u$ y se obtiene $v=0$.

Por tanto, $(x+3)(2x-5)=0$ equivale a $x+3=0$ o $2x-5=0$. Las soluciones son $-3$ y $\dfrac52$. El primer valor anula el primer factor y el segundo anula el segundo. Basta con que se anule un factor para que el producto sea cero.
:::

:::esempio{titolo="Una identidad en un dominio restringido"}
En la ecuación $\dfrac{x^2-4}{x-2}=x+2$ el dominio es $\mathbb R\setminus\{2\}$. Como $x^2-4=(x-2)(x+2)$, en ese dominio podemos dividir el numerador y el denominador por $x-2$. La ecuación se convierte en $x+2=x+2$ y es verdadera para todo valor admisible. El valor $x=2$ sigue excluido porque en el primer miembro aparecería una división por cero. Se llama **identidad** a una igualdad válida para todos los valores del dominio considerado.

Si en el segundo miembro se escribe $x+3$, la misma simplificación conduce a $x+2=x+3$. Al restar $x$ se obtiene $2=3$. El conjunto de soluciones es, por tanto, vacío. Geométricamente, se pasa de dos gráficas con la misma ordenada para cada abscisa del dominio a dos gráficas situadas sobre rectas paralelas con una separación vertical de $1$ para las abscisas admitidas.

::grafico{f="(x^2-4)/(x-2);x+3" xmin=-3 xmax=5 ymin=-2 ymax=9 punti="2,4,vuoto" titolo="En la recta, cada abscisa tiene ordenada $x+2$. El círculo abierto señala el único punto que la gráfica de la fracción excluye."}

:::

## Las ecuaciones de segundo grado

::::teorema{#secondo-grado titolo="Fórmula general"}
Sean $a,b,c\in\mathbb R$, con $a\neq0$. Llamamos **discriminante** al número $\Delta=b^2-4ac$. El número de raíces reales de $ax^2+bx+c=0$ depende del signo de $\Delta$.

- Si $\Delta>0$, hay dos soluciones distintas, $\dfrac{-b+\sqrt\Delta}{2a}$ y $\dfrac{-b-\sqrt\Delta}{2a}$.
- Si $\Delta=0$, hay una única solución $-\dfrac b{2a}$, llamada raíz doble.
- Si $\Delta<0$, el conjunto de soluciones reales es vacío.

:::dimostrazione
A partir de la ecuación se forma el cuadrado de $2ax+b$. Como $4a\neq0$, se puede multiplicar por $4a$ y después sumar $b^2-4ac$ a ambos miembros.

$$
\begin{aligned}
ax^2+bx+c=0
&\iff 4a^2x^2+4abx+4ac=0 \\[4pt]
&\iff 4a^2x^2+4abx+b^2=b^2-4ac \\[4pt]
&\iff (2ax+b)^2=\Delta.
\end{aligned}
$$

El cuadrado de un número real es siempre mayor o igual que cero. Para $\Delta>0$ las posibilidades son $2ax+b=\sqrt\Delta$ y $2ax+b=-\sqrt\Delta$. Para $\Delta=0$ debe cumplirse $2ax+b=0$. Al resolver estas ecuaciones lineales se obtienen las raíces del enunciado.
:::
::::

:::esempio{titolo="De la fórmula a la factorización"}
Para $2x^2-x-3=0$ se tiene $a=2$, $b=-1$ y $c=-3$. Al aplicar la fórmula se obtiene

$$
\begin{aligned}
\Delta &=(-1)^2-4\cdot 2\cdot(-3)=25,\\[4pt]
x_{1,2} &=\frac{1\pm5}{4}.
\end{aligned}
$$

Las raíces son $-1$ y $\dfrac32$. El polinomio se puede escribir como $2(x+1)\left(x-\dfrac32\right)=(x+1)(2x-3)$. El factor $2$ de la primera expresión conserva el coeficiente de $x^2$ del polinomio inicial. La factorización será útil para determinar dónde es positivo el trinomio.
:::

:::teorema{#somma-prodotto titolo="Suma y producto de las raíces"}
Si el trinomio $ax^2+bx+c$, con $a\neq0$, tiene raíces reales $r$ y $s$, que pueden coincidir, se puede escribir como $a(x-r)(x-s)$. Al desarrollar el producto se obtiene $ax^2-a(r+s)x+ars$. Al comparar los coeficientes se deduce que

$$
r+s=-\frac ba,\qquad rs=\frac ca.
$$

Por ejemplo, $x^2+2x-15$ tiene raíces $3$ y $-5$ porque su suma es $-2$ y su producto es $-15$. En efecto, al comprobarlo se obtiene $(x-3)(x+5)=x^2+2x-15$. Cuando se tarda demasiado en encontrar dos números cuya suma y producto sean los dados, se puede recurrir a la fórmula general.
:::

::::teorema{#segno-delle-radici titolo="Signo de las raíces a partir de su suma y su producto"}
Supongamos que el trinomio tiene dos raíces reales $r,s$, contando dos veces la raíz si es doble. Si el producto $rs$ es negativo, las raíces tienen signos opuestos. Si $rs>0$, las raíces tienen el mismo signo y la suma $r+s$ permite determinar cuál es. Cuando $rs=0$, al menos una raíz es cero y la otra es igual a la suma.

:::dimostrazione
Si $rs<0$, el producto es negativo, por lo que los dos factores son distintos de cero y tienen signos opuestos. Si $rs>0$, los signos son iguales. La suma de dos números positivos es positiva y la de dos números negativos es negativa, por lo que el signo de $r+s$ es el signo común. Si $rs=0$, se aplica la propiedad del producto nulo. Por ejemplo, si $r=0$, la suma es $s$.
:::
::::

:::esempio{titolo="Cómo reconocer dos raíces negativas sin calcularlas"}
Para $3x^2+13x+4=0$ el discriminante vale $\Delta=13^2-4\cdot3\cdot4=121>0$, por lo que hay dos raíces reales distintas. Su producto es $\dfrac43>0$ y su suma es $-\dfrac{13}{3}<0$. Por tanto, ambas son negativas. También se ve al desarrollar el producto $(3x+1)(x+4)=3x^2+13x+4$. De la factorización se deducen las raíces $-\dfrac13$ y $-4$.

Conviene comprobar el discriminante cuando aún no se sabe si hay raíces reales. Para $x^2+2x+5$, la suma formal sería $-2$ y el producto, $5$. Sin embargo, $\Delta=4-20<0$, por lo que esos dos valores no describen un par de raíces reales. En efecto, la gráfica de $(x+1)^2+4$ muestra un mínimo estrictamente positivo.

::grafico{f="(x+1)^2+4" xmin=-4 xmax=2 ymin=-1 ymax=12 punti="-1,4,pieno,V" titolo="Un mínimo positivo descarta la existencia de raíces reales antes de estudiar su signo"}

:::

## El signo de un producto

:::teorema{#prodotti titolo="Tabla de signos"}
Un producto de factores reales vale cero si al menos un factor vale cero. Cuando todos los factores son distintos de cero, cada factor negativo invierte el signo. Por tanto, el producto es positivo si el número de factores negativos es par y negativo si es impar.

Para cada factor lineal $x-r$, el signo es negativo a la izquierda de $r$ y positivo a la derecha. Para el factor $-2(x-r)$ los signos se invierten porque $-2<0$. Cuando los factores son polinomios no nulos, sus ceros dividen la recta real en intervalos. El signo de cada factor es constante en el interior de cada intervalo, por lo que se puede calcular el signo del producto en cada intervalo por separado.
:::

:::esempio{titolo="Un cero simple y otro doble"}
Para resolver $(x+1)^2(x-2)<0$ se marcan en la recta $-1$ y $2$. El factor $(x+1)^2$ es positivo a ambos lados de $-1$. El factor $x-2$ es negativo para $x<2$.

$$
\begin{array}{c|ccc}
x & (-\infty,-1) & (-1,2) & (2,+\infty)\\ \hline
(x+1)^2 & + & + & +\\
x-2 & - & - & +\\ \hline
(x+1)^2(x-2) & - & - & +
\end{array}
$$

Como la desigualdad es estricta, se excluyen ambos ceros. La solución es $(-\infty,-1)\cup(-1,2)$. En $-1$ la gráfica toca el eje de abscisas y queda por debajo de él a ambos lados. En $2$ la gráfica cruza el eje de abscisas y el signo cambia.

::grafico{f="(x+1)^2*(x-2)" xmin=-3.1 xmax=3.1 ymin=-13 ymax=12 punti="-1,0,pieno;2,0,pieno" titolo="El producto es negativo a la izquierda de $2$, salvo en el cero doble situado en $x=-1$"}

:::

:::osservazione
La **multiplicidad** de una raíz $r$ es el número de veces que aparece el factor $x-r$ en la factorización. Cerca de $r$, los demás factores conservan su signo. Por tanto, una multiplicidad par da el mismo signo a ambos lados y una multiplicidad impar da signos opuestos. En una inecuación con desigualdad no estricta, el cero pertenece al conjunto de soluciones en ambos casos, siempre que esté en el dominio.
:::

::::teorema{#segno-potenza-prodotto titolo="Por qué cambia el signo en los ceros de multiplicidad impar"}
Sea $P(x)=(x-r)^mQ(x)$, donde $m$ es un entero positivo y $Q(x)$ es un producto de factores polinómicos reales que no se anulan en $r$. En un intervalo suficientemente pequeño alrededor de $r$, el polinomio $P$ cambia de signo al pasar por $r$ si y solo si $m$ es impar.

:::dimostrazione
Cada factor de $Q$ tiene en $r$ un valor distinto de cero y, por continuidad, conserva ese signo en un intervalo alrededor de $r$. Si nos limitamos a la parte común de esos intervalos, el signo de $Q$ es constante. A la derecha de $r$, el factor $x-r$ es positivo y también lo son todas sus potencias. A la izquierda, $x-r$ es negativo, por lo que el signo de la potencia es $(-1)^m$. Si $m$ es par, ese signo es positivo. Si $m$ es impar, vale $-1$ e invierte el signo del producto.
:::
::::

:::esempio{titolo="Desigualdad estricta y punto aislado"}
El polinomio $P(x)=-(x+2)^2(x-1)$ es positivo para $x<1$, salvo en $x=-2$, y negativo para $x>1$. En efecto, el cuadrado es positivo excepto en su cero y el factor $-(x-1)$ es positivo a la izquierda de $1$. Por tanto, $P(x)>0$ da $(-\infty,-2)\cup(-2,1)$. En cambio, la inecuación $P(x)\leq0$ da $\{-2\}\cup[1,+\infty)$. El cero doble queda aislado en este segundo conjunto, ya que el polinomio es positivo en los puntos inmediatamente a su izquierda y a su derecha.

::grafico{f="-(x+2)^2*(x-1)" xmin=-4 xmax=3 ymin=-9 ymax=9 punti="-2,0,pieno;1,0,pieno" titolo="La gráfica del polinomio toca el eje en $-2$ y lo cruza en $1$"}

:::

## Las inecuaciones de segundo grado

:::teorema{#disequazioni titolo="Signo del trinomio"}
Al pasar todos los términos a un mismo miembro, una inecuación de segundo grado compara el trinomio $ax^2+bx+c$ con cero. Supongamos que $a\neq0$ y sea $\Delta$ su discriminante.

- Si $\Delta>0$ y las raíces son $r<s$, la expresión $a(x-r)(x-s)$ tiene el signo de $a$ fuera de $[r,s]$. En $(r,s)$ los factores lineales tienen signos opuestos, por lo que el trinomio tiene signo opuesto al de $a$.
- Si $\Delta=0$ y la raíz doble es $r$, el trinomio se escribe como $a(x-r)^2$. Vale cero en $r$ y tiene el signo de $a$ para todo $x\neq r$.
- Si $\Delta<0$, se cumple la identidad $4a(ax^2+bx+c)=(2ax+b)^2-\Delta$. Como $-\Delta>0$, el segundo miembro es positivo para todo $x$. Por tanto, el trinomio tiene el signo de $a$ en toda la recta real.
:::

:::esempio{titolo="El coeficiente de segundo grado es negativo"}
En $-x^2+x+6\geq0$, el trinomio se escribe como $-(x+2)(x-3)$. Para $-2<x<3$, el primer factor lineal es positivo y el segundo es negativo. El signo que precede al producto hace que el trinomio sea positivo en ese intervalo. A la izquierda del extremo inferior y a la derecha del superior, los factores lineales tienen el mismo signo y el trinomio es negativo. Al incluir los ceros se obtiene $[-2,3]$.

::grafico{f="-x^2+x+6" xmin=-4 xmax=5 ymin=-10 ymax=8 punti="-2,0,pieno;3,0,pieno" titolo="La parábola está por encima del eje para $-2<x<3$ y lo corta en los dos extremos"}

:::

:::esempio{titolo="Comparación de dos gráficas"}
La inecuación $x^2\leq x+2$ pide determinar dónde los puntos de la parábola $y=x^2$ están a la misma altura que la recta $y=x+2$ o por debajo de ella. La diferencia es $x^2-x-2=(x+1)(x-2)$. El producto es negativo entre los ceros $-1$ y $2$. Puesto que en los dos puntos de corte se cumple la igualdad, la solución es $[-1,2]$.

::grafico{f="x^2;x+2" xmin=-2.5 xmax=3.2 ymin=-1 ymax=8 punti="-1,1,pieno,A;2,4,pieno,B" titolo="Entre las abscisas de $A$ y $B$, la parábola queda por debajo de la recta"}

:::

:::esempio{titolo="El nivel coincide con la ordenada del vértice"}
La inecuación $-2x^2+8x-5\geq3$ compara una parábola abierta hacia abajo con una recta horizontal. Tras restar la ordenada de la recta, se saca factor común $-2$ y se reconoce un cuadrado.

$$
\begin{aligned}
-2x^2+8x-5-3&=-2(x^2-4x+4)\\[4pt]
&=-2(x-2)^2.
\end{aligned}
$$

El resultado es siempre menor o igual que cero y solo alcanza el valor cero para $x=2$. Por tanto, $x=2$ es la única solución. Al comparar la ordenada de la parábola inicial con el nivel dado mediante las desigualdades $\geq3$, $>3$ y $\leq3$ se obtienen, respectivamente, $\{2\}$, $\varnothing$ y $\mathbb R$. La diferencia entre estos conjuntos se debe a que el nivel coincide con la ordenada máxima.

::grafico{f="-2*x^2+8*x-5;3" xmin=-0.4 xmax=4.5 ymin=-6 ymax=5 punti="2,3,pieno,V" titolo="La recta de ordenada $3$ toca la gráfica en su punto más alto"}

:::

## Las ecuaciones e inecuaciones racionales

:::teorema{#fratte titolo="Signo del cociente"}
Sean $N(x)$ y $D(x)$ dos expresiones reales. En los puntos donde ambas están definidas y $D(x)\neq0$, la fracción $\dfrac{N(x)}{D(x)}$ se anula si y solo si $N(x)=0$. Es positiva cuando el numerador y el denominador tienen el mismo signo y negativa cuando tienen signos opuestos.

Cuando se compara la fracción con una expresión distinta de cero, se pasa todo a un mismo miembro y se reduce a común denominador. El dominio se obtiene a partir de los denominadores de la expresión inicial. Un factor puede desaparecer durante los cálculos, pero su cero sigue excluido.
:::

:::esempio{titolo="Una desigualdad con dos valores críticos"}
Para resolver $\dfrac{2}{x-1}\leq1$ se exige $x\neq1$. Se resta $1$ a ambos miembros y se escribe la diferencia como una sola fracción.

$$
\frac{2}{x-1}-1=\frac{2-(x-1)}{x-1}=\frac{3-x}{x-1}.
$$

Para $x<1$, el numerador es positivo y el denominador, negativo. Para $1<x<3$ ambos son positivos. Para $x>3$, el numerador es negativo y el denominador, positivo. El numerador se anula en $3$ y el denominador sigue siendo distinto de cero. Por tanto, la solución es $(-\infty,1)\cup[3,+\infty)$.
:::

:::attenzione
Multiplicar una inecuación por un número negativo invierte el sentido de la desigualdad. En $\dfrac{2}{x-1}\leq1$, el factor $x-1$ cambia de signo. Por ejemplo, para $x=0$ se cumple $-2\leq1$. Si se multiplicara sin invertir el sentido, se obtendría la condición $2\leq x-1$, que para $x=0$ es falsa. El estudio del signo de la fracción tiene en cuenta ambos casos.
:::

:::esempio{titolo="El punto excluido tras una simplificación"}
La expresión $\dfrac{x^2-9}{x-3}$ está definida para $x\neq3$. En ese dominio, el numerador es $(x-3)(x+3)$, por lo que la fracción se reduce a $x+3$. Para resolver $\dfrac{x^2-9}{x-3}\geq0$ se toma la intersección de $[-3,+\infty)$ con el dominio. La solución es $[-3,3)\cup(3,+\infty)$.

::grafico{f="(x^2-9)/(x-3)" xmin=-5 xmax=6 ymin=-2 ymax=10 punti="-3,0,pieno;3,6,vuoto" titolo="Para $x=3$ la fracción no está definida, como indica el círculo abierto"}

:::

::::teorema{#moltiplicazione-quadrato-denominatore titolo="Multiplicar por el cuadrado del denominador"}
Si $N(x)$ y $D(x)$ están definidos y $D(x)\neq0$, entonces $\dfrac{N(x)}{D(x)}$ tiene el mismo signo que $N(x)D(x)$. Por tanto, se puede transformar la comparación con cero en una comparación de un producto con cero, manteniendo explícita la condición $D(x)\neq0$.

:::dimostrazione
En el dominio, $D(x)^2$ es estrictamente positivo. Multiplicar por ese cuadrado conserva la igualdad y el sentido de cualquier desigualdad. El primer miembro se convierte en $\dfrac{N(x)}{D(x)}D(x)^2=N(x)D(x)$. Se deshace la operación dividiendo por la misma expresión positiva. Por tanto, la transformación es equivalente en todo el dominio.
:::
::::

:::esempio{titolo="Cero doble del numerador y cero simple del denominador"}
En $\dfrac{(x-2)^2}{x+1}\leq0$, el dominio excluye $-1$. En ese dominio, la inecuación equivalente con un producto es $(x-2)^2(x+1)\leq0$. El cuadrado es positivo para $x\neq2$, por lo que el producto es negativo cuando $x+1<0$, es decir, para $x<-1$. También se anula en $x=2$. El producto algebraico se anula en $x=-1$, pero allí el cociente inicial no está definido. El resultado es $(-\infty,-1)\cup\{2\}$.

::grafico{f="(x-2)^2/(x+1)" xmin=-5 xmax=6 ymin=-16 ymax=10 asintoti="x=-1" punti="2,0,pieno" titolo="El cero $2$ está admitido y la abscisa $-1$ queda fuera del dominio"}

:::

## Las condiciones simultáneas

:::definizione{#sistemi titolo="Intersección de las soluciones"}
En un **sistema**, todas las condiciones deben cumplirse para el mismo valor o el mismo par de valores. En un sistema de inecuaciones con una sola incógnita se resuelve cada inecuación y se toma la intersección de los resultados. Cuando basta con que se cumpla al menos una condición, se usa la unión.

Las condiciones $x^2\leq 9$ y $x>1$ dan $[-3,3]\cap(1,+\infty)=(1,3]$. Si se sustituye la conjunción *y* por la disyunción *o*, se obtiene $[-3,3]\cup(1,+\infty)=[-3,+\infty)$ porque todo valor mayor que $3$ cumple la segunda condición.
:::

:::esempio{titolo="Intersección de dos conjuntos formados por varios intervalos"}
Consideremos el sistema

$$
\begin{cases}
(x+2)(x-4)\geq0,\\
(x+5)(x-1)<0.
\end{cases}
$$

La primera inecuación da $(-\infty,-2]\cup[4,+\infty)$. La segunda da $(-5,1)$. El intervalo $[4,+\infty)$ queda por completo a la derecha de $1$. En cambio, la intersección con el primer intervalo va desde $-5$, excluido, hasta $-2$, incluido, por lo que la solución es $(-5,-2]$.
:::

:::esempio{titolo="Un sistema de dos ecuaciones con dos incógnitas"}
Los pares $(x,y)$ que satisfacen $y=x^2$ e $y=x+2$ pertenecen a ambas gráficas. Como en la segunda ecuación ya está despejada la incógnita $y$, se sustituye por $x+2$ en la primera. Se obtiene $(x+1)(x-2)=0$, de donde $x=-1$ o $x=2$.

Para $x=-1$ la segunda ecuación da $y=1$ y para $x=2$ da $y=4$. Ambos pares también satisfacen $y=x^2$. El conjunto de soluciones es $\{(-1,1),(2,4)\}$. Las abscisas por sí solas indican la posición de las intersecciones a lo largo del eje $x$, mientras que el sistema requiere ambas coordenadas.
:::

:::esempio{titolo="Dos condiciones pueden dejar un único punto"}
En el sistema formado por $x^2-2x-3\leq0$ y $x\geq3$, el trinomio se factoriza como $(x+1)(x-3)$. El primer conjunto de soluciones es $[-1,3]$. El segundo es $[3,+\infty)$. Ambos conjuntos contienen $3$, mientras que todo número menor que $3$ incumple la segunda condición y todo número mayor que $3$ incumple la primera. El resultado es $\{3\}$. Si la segunda desigualdad fuera estricta, la intersección sería vacía. En la gráfica, la vertical $x=3$ pasa por el punto en el que el trinomio se anula por segunda vez.

::grafico{f="x^2-2*x-3" xmin=-3 xmax=6 ymin=-5 ymax=9 punti="-1,0,pieno;3,0,pieno" segmenti="3,-5,3,8" titolo="La condición $x\geq3$ empieza a cumplirse donde termina el intervalo en el que el trinomio es menor o igual que cero"}

:::

## El papel del parámetro

:::teorema{#parametri titolo="Distinguir los casos antes de dividir"}
Un **parámetro** es un número que se mantiene fijo para cada ecuación de la familia. En $(k-2)x=k-2$, el parámetro es $k$ y la incógnita es $x$. Para todo $k\neq2$ se puede dividir por $k-2$ y obtener $x=1$. Para $k=2$ se obtiene $0=0$, por lo que cualquier número real es solución.

En la ecuación $A(k)x=B(k)$ hay tres posibilidades.

- Si $A(k)\neq0$, la única solución es $x=\dfrac{B(k)}{A(k)}$.
- Si $A(k)=0$ y $B(k)=0$, todo valor real de $x$ satisface la ecuación.
- Si $A(k)=0$ y $B(k)\neq0$, ningún valor real de $x$ satisface la ecuación.

En una expresión cuadrática con un parámetro se distingue primero el caso en que se anula el coeficiente de $x^2$. Se utiliza el discriminante en los casos en que la ecuación es efectivamente de segundo grado.
:::

:::esempio{titolo="El grado disminuye para un valor del parámetro"}
En la ecuación $(k-1)x^2-2x+1=0$, para $k=1$ queda $-2x+1=0$. La solución es $x=\dfrac12$ y la ecuación es lineal. Para $k\neq1$ se calcula

$$
\Delta=(-2)^2-4(k-1)=4(2-k).
$$

Para $k<2$ con $k\neq1$ se tienen dos raíces reales distintas. Para $k=2$ queda $x^2-2x+1=(x-1)^2=0$, por lo que se obtiene la raíz doble $x=1$. Para $k>2$ el discriminante es negativo y no hay raíces reales. Los valores $1$ y $2$ cambian el número de soluciones por motivos distintos. El primero cambia el grado y el segundo anula el discriminante.
:::

:::esempio{titolo="El parámetro desplaza una recta horizontal"}
Para discutir la ecuación $x^2-4x+1=k$ se completa el cuadrado. La condición se convierte en $(x-2)^2=k+3$. Si $k>-3$, las dos soluciones son $2-\sqrt{k+3}$ y $2+\sqrt{k+3}$. Si $k=-3$, los dos valores coinciden en $2$. Si $k<-3$, el segundo miembro es negativo y la ecuación no tiene solución real. El coeficiente de $x^2$ sigue siendo $1$ para todos los valores del parámetro, por lo que en este caso ningún valor reduce el grado.

En la gráfica se busca dónde corta la recta $y=k$ a la parábola $y=(x-2)^2-3$. El vértice es $(2,-3)$ y el parámetro alcanza su ordenada cuando vale $-3$. Para $k=1$, el cuadrado vale $4$ y los puntos de corte son $(0,1)$ y $(4,1)$, simétricos respecto al eje vertical de la parábola.

::grafico{f="(x-2)^2-3;1;-3" xmin=-1.5 xmax=5.5 ymin=-5 ymax=8 punti="0,1,pieno;2,-3,pieno,V;4,1,pieno" titolo="La recta de ordenada $1$ da dos puntos. A la altura del vértice las dos abscisas coinciden"}

:::

## Problemas y comprobación del resultado

:::esempio{#problemi titolo="Dimensiones de un rectángulo"}
Un rectángulo tiene un área de $40\,\mathrm{cm^2}$ y el lado largo supera al corto en $3\,\mathrm{cm}$. Si llamamos $x$ a la medida del lado corto en centímetros, el otro lado mide $x+3$. Una longitud es positiva, así que buscamos una solución con $x>0$.

$$
\begin{aligned}
x(x+3)&=40 \\[4pt]
x^2+3x-40&=0 \\[4pt]
(x-5)(x+8)&=0.
\end{aligned}
$$

La raíz $-8$ anula el polinomio, pero queda fuera del conjunto de medidas admisibles. La raíz $5$ da los lados $5\,\mathrm{cm}$ y $8\,\mathrm{cm}$. El producto de las medidas vale $40$ y la diferencia vale $3$, tal como exigen los datos del problema.
:::

:::esempio{titolo="Un área mínima con una longitud fija"}
Se cerca un espacio rectangular junto a una pared con $12\,\mathrm m$ de malla para los tres lados libres. Si los dos lados perpendiculares a la pared miden $x$ metros cada uno, el lado paralelo mide $12-2x$ metros. Ambas medidas son positivas, por lo que $0<x<6$. Se busca para qué longitudes el área es de al menos $16\,\mathrm{m^2}$.

$$
\begin{aligned}
x(12-2x)&\geq16 \\[4pt]
-2x^2+12x-16&\geq0 \\[4pt]
-2(x-2)(x-4)&\geq0 \\[4pt]
(x-2)(x-4)&\leq0.
\end{aligned}
$$

La última inecuación da $[2,4]$, intervalo contenido en el dominio geométrico. En los dos extremos el área es exactamente $16\,\mathrm{m^2}$. En el punto intermedio $x=3$, el lado paralelo mide $6\,\mathrm m$ y el área es $18\,\mathrm{m^2}$.

::grafico{f="x*(12-2*x)+0*sqrt(x*(6-x));16" xmin=-0.4 xmax=6.5 ymin=-3 ymax=21 punti="0,0,vuoto;2,16,pieno;4,16,pieno;6,0,vuoto" legenda="y=x(12-2x);y=16" titolo="La gráfica del área alcanza o supera el nivel $16$ para $2\leq x\leq4$"}

:::
