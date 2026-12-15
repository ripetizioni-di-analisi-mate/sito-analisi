---
titolo: "Sucesiones y progresiones"
sommario: "Qué es una sucesión numérica, cómo se define mediante su término general o por recurrencia, cuándo es monótona o acotada y cómo funciona el principio de inducción. Se estudian las fórmulas del término general, la suma y el producto en las progresiones aritméticas y geométricas, sus aplicaciones a problemas de intereses, cuotas y geometría, y la suma de una progresión geométrica cuya razón tiene valor absoluto menor que 1."
---

## Sucesiones numéricas

:::definizione{#successione titolo="Sucesión numérica"}
Una **sucesión** numérica es una regla que asigna a cada número natural $n$, a partir de un índice inicial, un número real $a_n$. El número $n$ se llama *índice* e indica la posición. El número $a_n$ se llama **término** de posición $n$, o término $n$-ésimo, y es el valor que ocupa esa posición. La sucesión se representa mediante $(a_n)$ o enumerando sus términos en orden, $a_1, a_2, a_3, \ldots$. En este tema el índice empieza en $1$, salvo que un problema indique otra cosa.

Por tanto, una sucesión es una función cuyo dominio es el conjunto de los números naturales a partir del índice inicial. Por ejemplo, la sucesión de los números impares asigna a $1$ el número $1$, a $2$ el número $3$, a $3$ el número $5$, y así sucesivamente. El término que ocupa la posición $10$ es $19$.
:::

:::definizione{#termine-generale titolo="Término general"}
Una sucesión se define mediante el **término general** cuando se conoce una fórmula que da $a_n$ en función de $n$. Con esta fórmula se calcula directamente cada término sustituyendo $n$ por el número de la posición, sin necesidad de conocer los términos anteriores.

En la sucesión de los números impares el término general es $a_n = 2n - 1$ y el término de posición $50$ es $a_{50} = 2 \cdot 50 - 1 = 99$. Para $a_n = \dfrac{n}{n + 1}$ los primeros términos son
$$
a_1 = \frac{1}{2}, \qquad a_2 = \frac{2}{3}, \qquad a_3 = \frac{3}{4}, \qquad a_4 = \frac{4}{5} ,
$$
y el término que ocupa la posición $99$ es $a_{99} = \dfrac{99}{100}$.
:::

:::definizione{#successione-ricorsiva titolo="Sucesión definida por recurrencia"}
Una sucesión se define **por recurrencia**, o de forma recursiva, cuando se dan el primer término o los primeros términos y una regla que permite calcular cada término a partir de los anteriores. Por ejemplo, si cada término se obtiene a partir del anterior, para hallar $a_{10}$ por recurrencia hay que calcular, uno tras otro, los términos desde $a_1$ hasta $a_9$.

Por ejemplo, la sucesión
$$
\begin{cases}
a_1 = 3 \\[4pt]
a_{n+1} = 2a_n - 1
\end{cases}
$$
tiene los términos $a_2 = 2 \cdot 3 - 1 = 5$, $a_3 = 2 \cdot 5 - 1 = 9$, $a_4 = 2 \cdot 9 - 1 = 17$. Se necesitan las dos condiciones del sistema porque la regla por sí sola no indica de qué número hay que partir. En este caso se observa que cada término supera en $1$ a una potencia de $2$ y se obtiene el término general $a_n = 2^n + 1$. Para comprobar que se cumple para todo $n$ se utiliza el principio de inducción.
:::

:::esempio{titolo="La sucesión de Fibonacci"}
La sucesión de **Fibonacci** se define dando los dos primeros términos y una regla que utiliza los dos términos anteriores.
$$
\begin{cases}
F_1 = 1 \\[4pt]
F_2 = 1 \\[4pt]
F_{n+2} = F_{n+1} + F_n
\end{cases}
$$
Por tanto, a partir del tercero, cada término es la suma de los dos anteriores. Los primeros términos son $1, 1, 2, 3, 5, 8, 13, 21, 34$. Por ejemplo, $F_7 = F_6 + F_5 = 8 + 5 = 13$. Para esta sucesión existe una fórmula del término general que contiene $\sqrt{5}$ y se estudia en cursos universitarios. Los primeros términos se calculan más rápidamente por recurrencia.
:::

:::definizione{#grafico-successione titolo="Representación gráfica de una sucesión"}
La **gráfica** de una sucesión es el conjunto de puntos del plano cartesiano de coordenadas $(n, a_n)$. Los índices son números naturales, por lo que la gráfica está formada por puntos aislados, uno por cada abscisa entera del dominio, y los puntos *no* se unen con una línea. La gráfica permite ver enseguida si los términos aumentan, disminuyen u oscilan y si se aproximan a un valor.

Para $a_n = \dfrac{n}{n + 1}$ los puntos son $\left( 1, \dfrac{1}{2} \right)$, $\left( 2, \dfrac{2}{3} \right)$, $\left( 3, \dfrac{3}{4} \right)$, y así sucesivamente. Los términos aumentan. Se mantienen por debajo de $1$ porque el numerador siempre es menor que el denominador.

::grafico{punti="1,0.5,pieno;2,0.6667,pieno;3,0.75,pieno;4,0.8,pieno;5,0.8333,pieno;6,0.8571,pieno;7,0.875,pieno;8,0.8889,pieno;9,0.9,pieno" asintoti="y=1" xmin=0 xmax=10 ymin=0 ymax=1.3 nomi="n,a" titolo="Los primeros nueve términos de $a_n = \dfrac{n}{n + 1}$ se representan mediante puntos aislados que ascienden y se mantienen por debajo de la recta $y = 1$"}

:::

## Sucesiones monótonas y acotadas

:::definizione{#successione-monotona titolo="Sucesión monótona"}
Una sucesión $(a_n)$ se dice

- **creciente** si $a_{n+1} \geq a_n$ para todo $n$ y *estrictamente* creciente si $a_{n+1} > a_n$ para todo $n$,
- **decreciente** si $a_{n+1} \leq a_n$ para todo $n$ y *estrictamente* decreciente si $a_{n+1} < a_n$ para todo $n$,
- **constante** si $a_{n+1} = a_n$ para todo $n$.

Una sucesión creciente o decreciente se llama **monótona**. Para determinar si una sucesión es monótona se estudia el signo de la diferencia $a_{n+1} - a_n$ entre un término y el anterior. Para $a_n = \dfrac{n}{n + 1}$ se tiene
$$
a_{n+1} - a_n = \frac{n + 1}{n + 2} - \frac{n}{n + 1} = \frac{(n + 1)^2 - n(n + 2)}{(n + 1)(n + 2)} = \frac{1}{(n + 1)(n + 2)} .
$$
El numerador es $1$ y el denominador es positivo, por lo que la diferencia es positiva para todo $n$ y la sucesión es **estrictamente creciente**.
:::

:::definizione{#successione-limitata titolo="Sucesión acotada"}
Una sucesión $(a_n)$ está **acotada superiormente** si existe un número $M$ tal que $a_n \leq M$ para todo $n$ y está **acotada inferiormente** si existe un número $m$ tal que $a_n \geq m$ para todo $n$. Se dice que está **acotada** si lo está tanto superior como inferiormente, es decir, si todos sus términos están en un intervalo $[m, M]$.

Por ejemplo, al dividir el numerador por el denominador, la sucesión $a_n = \dfrac{2n + 3}{n + 1}$ se puede escribir como $a_n = 2 + \dfrac{1}{n + 1}$. La fracción $\dfrac{1}{n + 1}$ es positiva y su valor máximo es $\dfrac{1}{2}$, que se obtiene para $n = 1$. Por tanto, $2 < a_n \leq \dfrac{5}{2}$ para todo $n$ y la sucesión está acotada. La sucesión $a_n = n^2$ está acotada inferiormente por $1$ y no está acotada superiormente, porque supera cualquier número dado. Por ejemplo, $a_n > 10^6$ para todo $n > 1000$.
:::

:::esempio{titolo="Una sucesión acotada que no es monótona"}
La sucesión $a_n = \dfrac{(-1)^n}{n}$ tiene los términos
$$
-1, \quad \frac{1}{2}, \quad -\frac{1}{3}, \quad \frac{1}{4}, \quad -\frac{1}{5}, \quad \ldots
$$
Los términos de índice impar son negativos y los de índice par son positivos, por lo que la diferencia $a_{n+1} - a_n$ cambia de signo en cada paso y la sucesión *no* es monótona. El valor absoluto de cada término es $\dfrac{1}{n} \leq 1$. Además, el mayor término positivo es $a_2 = \dfrac{1}{2}$ y el menor término negativo es $a_1 = -1$. Por tanto, $-1 \leq a_n \leq \dfrac{1}{2}$ para todo $n$ y la sucesión está **acotada**.

::grafico{punti="1,-1,pieno;2,0.5,pieno;3,-0.3333,pieno;4,0.25,pieno;5,-0.2,pieno;6,0.1667,pieno;7,-0.1429,pieno;8,0.125,pieno;9,-0.1111,pieno" segmenti="0,0.5,10,0.5;0,-1,10,-1" xmin=0 xmax=10 ymin=-1.3 ymax=1 nomi="n,a" titolo="Los términos de $a_n = \dfrac{(-1)^n}{n}$ cambian de signo en cada paso y se mantienen entre $-1$ y $\dfrac{1}{2}$"}

:::

:::osservazione{#monotonia-definitiva titolo="Sucesiones monótonas a partir de cierto índice"}
El signo de $a_{n+1} - a_n$ puede cambiar para los primeros índices y después permanecer constante. Se dice entonces que la sucesión es monótona *a partir de cierto índice* o **finalmente** monótona. Para $a_n = n^2 - 6n$ se tiene
$$
a_{n+1} - a_n = (n + 1)^2 - 6(n + 1) - n^2 + 6n = 2n - 5 ,
$$
que es negativa para $n = 1$ y $n = 2$ y positiva para $n \geq 3$. En efecto, los términos son $-5, -8, -9, -8, -5, 0, 7, \ldots$, por lo que la sucesión decrece hasta $a_3 = -9$ y después crece. El término $a_3 = -9$ es el **mínimo** de la sucesión, de modo que está acotada inferiormente por $-9$. Cuando se estudia lo que ocurre para valores grandes de $n$, como en el tema de límites de quinto curso, los valores de los primeros términos no influyen.
:::

## Principio de inducción

:::teorema{#principio-induzione titolo="Principio de inducción"}
Sea $P(n)$ una afirmación que depende del número natural $n$. Si se cumplen las dos condiciones siguientes

- en el **caso base**, $P(1)$ es verdadera,
- en el **paso inductivo**, para todo $n \geq 1$, si $P(n)$ es verdadera, entonces $P(n + 1)$ también es verdadera,

entonces $P(n)$ es verdadera para *todo* $n \geq 1$. Si el caso base corresponde a otro índice $n_0$, la conclusión es válida para todo $n \geq n_0$.

La idea es la de una fila de fichas de dominó. La primera cae por el caso base. Cada ficha que cae hace caer a la siguiente por el paso inductivo. Por tanto, caen todas. El principio es una propiedad de los números naturales que se acepta como axioma y sirve para demostrar fórmulas que contienen $n$ sin tener que comprobarlas infinitas veces. En el paso inductivo, la afirmación $P(n)$ se llama **hipótesis de inducción** y se utiliza para deducir $P(n + 1)$.
:::

::::teorema{#somma-primi-naturali titolo="Suma de los primeros n números naturales"}
Para todo $n \geq 1$ se cumple
$$
1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2} .
$$
Por ejemplo, la suma de los números del $1$ al $100$ es $\dfrac{100 \cdot 101}{2} = 5050$ y la suma de los números del $1$ al $10$ es $\dfrac{10 \cdot 11}{2} = 55$.

:::dimostrazione
Se demuestra la fórmula por inducción sobre $n$.

*Caso base.* Para $n = 1$ el primer miembro es $1$ y el segundo miembro es $\dfrac{1 \cdot 2}{2} = 1$, por lo que se cumple la fórmula.

*Paso inductivo.* Se supone que la fórmula se cumple para cierto $n$, es decir, que $1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$. La suma hasta $n + 1$ se obtiene añadiendo $n + 1$ a la suma hasta $n$, por lo que, según la hipótesis de inducción,
$$
\begin{aligned}
1 + 2 + \dots + n + (n + 1) &= \frac{n(n + 1)}{2} + (n + 1) \\[6pt]
&= \frac{n(n + 1) + 2(n + 1)}{2} \\[6pt]
&= \frac{(n + 1)(n + 2)}{2} .
\end{aligned}
$$
La última expresión es la fórmula escrita con $n + 1$ en lugar de $n$, por lo que la fórmula también se cumple para $n + 1$. Por el principio de inducción, la fórmula se cumple para todo $n \geq 1$.
:::
::::

::::teorema{#somma-quadrati titolo="Suma de los cuadrados de los primeros n números naturales"}
Para todo $n \geq 1$ se cumple
$$
1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n + 1)(2n + 1)}{6} .
$$
Por ejemplo, $1 + 4 + 9 + 16 = 30$ y la fórmula con $n = 4$ da $\dfrac{4 \cdot 5 \cdot 9}{6} = 30$. La suma de los cuadrados de los números del $1$ al $10$ es $\dfrac{10 \cdot 11 \cdot 21}{6} = 385$.

:::dimostrazione
Se procede por inducción sobre $n$. Para $n = 1$ el primer miembro es $1$ y el segundo es $\dfrac{1 \cdot 2 \cdot 3}{6} = 1$, por lo que se verifica el caso base.

Se supone que la fórmula se cumple para $n$. Se suma $(n + 1)^2$ a los dos miembros de la hipótesis de inducción y se saca factor común $n + 1$, con lo que se obtiene
$$
\begin{aligned}
1^2 + \dots + n^2 + (n + 1)^2 &= \frac{n(n + 1)(2n + 1)}{6} + (n + 1)^2 \\[6pt]
&= \frac{(n + 1)\big( n(2n + 1) + 6(n + 1) \big)}{6} \\[6pt]
&= \frac{(n + 1)\left( 2n^2 + 7n + 6 \right)}{6} .
\end{aligned}
$$
El trinomio $2n^2 + 7n + 6$ se factoriza como $(n + 2)(2n + 3)$, tal como se comprueba al multiplicar. Por tanto, la suma vale $\dfrac{(n + 1)(n + 2)(2n + 3)}{6}$, que es la fórmula con $n + 1$ en lugar de $n$, ya que $2(n + 1) + 1 = 2n + 3$. Por el principio de inducción, la fórmula se cumple para todo $n \geq 1$.
:::
::::

::::teorema{#disuguaglianza-bernoulli titolo="Desigualdad de Bernoulli"}
Sea $x$ un número real con $x \geq -1$. Para todo $n \geq 1$ se cumple
$$
(1 + x)^n \geq 1 + nx .
$$
La desigualdad proporciona una cota inferior de las potencias. Por ejemplo, con $x = 0{,}1$ y $n = 10$ se obtiene $1{,}1^{10} \geq 1 + 10 \cdot 0{,}1 = 2$. El valor de la potencia es aproximadamente $2{,}59$. Esta estimación servirá para estudiar las potencias $q^n$ cuando $n$ toma valores grandes.

:::dimostrazione
Se procede por inducción sobre $n$. Para $n = 1$ los dos miembros valen $1 + x$, por lo que se cumple la desigualdad.

Supongamos que $(1 + x)^n \geq 1 + nx$. La idea es multiplicar ambos miembros por $1 + x$. Como $x \geq -1$, el número $1 + x$ es mayor o igual que $0$, por lo que la multiplicación conserva el sentido de la desigualdad.
$$
\begin{aligned}
(1 + x)^{n+1} &\geq (1 + nx)(1 + x) \\[6pt]
&= 1 + x + nx + nx^2 \\[6pt]
&= 1 + (n + 1)x + nx^2 .
\end{aligned}
$$
El término $nx^2$ es mayor o igual que $0$, de modo que la última expresión es mayor o igual que $1 + (n + 1)x$. Por tanto, $(1 + x)^{n+1} \geq 1 + (n + 1)x$, que es la desigualdad para $n + 1$. Por el principio de inducción, la desigualdad se cumple para todo $n \geq 1$.
:::
::::

:::attenzione
El paso inductivo por sí solo *no* basta. La afirmación «$n^2 + n + 1$ es un número par» cumple el paso inductivo porque
$$
(n + 1)^2 + (n + 1) + 1 = \left( n^2 + n + 1 \right) + 2(n + 1) ,
$$
y la suma de un número par y $2(n + 1)$ es par. En cambio, el caso base no se cumple porque para $n = 1$ se obtiene $3$, que es impar. En efecto, $n^2 + n + 1 = n(n + 1) + 1$ siempre es impar, ya que $n(n + 1)$ es el producto de dos números consecutivos y, por tanto, es par.
:::

## Progresiones aritméticas

:::definizione{#progressione-aritmetica titolo="Progresión aritmética"}
Una **progresión aritmética** es una sucesión en la que la diferencia entre cada término y el anterior es siempre la misma. Esta diferencia constante se llama **diferencia** de la progresión y se representa por $d$.
$$
a_{n+1} - a_n = d \qquad \text{para todo } n \geq 1 .
$$
Por tanto, cada término se obtiene sumando $d$ al anterior. Por ejemplo, $2, 5, 8, 11, 14, \ldots$ es una progresión aritmética de diferencia $d = 3$ y $20, 15, 10, 5, 0, -5, \ldots$ es una progresión aritmética de diferencia $d = -5$. La sucesión $1, 4, 9, 16$ de los cuadrados no es una progresión aritmética porque las diferencias $3, 5, 7$ no son iguales.

De la definición se deduce que una progresión aritmética es estrictamente creciente si $d > 0$, estrictamente decreciente si $d < 0$ y constante si $d = 0$, porque $a_{n+1} - a_n = d$ tiene el signo de $d$.
:::

::::teorema{#termine-generale-aritmetica titolo="Término general de una progresión aritmética"}
En una progresión aritmética de primer término $a_1$ y diferencia $d$ se cumple, para todo $n \geq 1$,
$$
a_n = a_1 + (n - 1)\,d .
$$
En general, para dos índices cualesquiera $n$ y $k$ se cumple $a_n = a_k + (n - k)\,d$. La fórmula indica que, para pasar del primer término al término de posición $n$, se suma $d$ un total de $n - 1$ veces. En la progresión $2, 5, 8, \ldots$ se tiene $a_{20} = 2 + 19 \cdot 3 = 59$ y el término general es $a_n = 2 + 3(n - 1) = 3n - 1$.

:::dimostrazione
Se demuestra la primera fórmula por inducción sobre $n$. Para $n = 1$ el segundo miembro es $a_1 + 0 \cdot d = a_1$, por lo que se cumple la fórmula.

Se supone que $a_n = a_1 + (n - 1)\,d$. Por definición de progresión aritmética, $a_{n+1} = a_n + d$, de modo que, por la hipótesis de inducción,
$$
a_{n+1} = a_1 + (n - 1)\,d + d = a_1 + n\,d ,
$$
que es la fórmula para $n + 1$. Por el principio de inducción, la fórmula se cumple para todo $n$.

Para obtener la segunda fórmula, se escriben $a_n = a_1 + (n - 1)\,d$ y $a_k = a_1 + (k - 1)\,d$ y se restan ambas igualdades. Se obtiene $a_n - a_k = (n - k)\,d$, es decir, $a_n = a_k + (n - k)\,d$.
:::
::::

:::esempio{titolo="Gráfica de una progresión aritmética"}
En la progresión $a_n = 3n - 1$, los puntos $(n, a_n)$ de la gráfica están en la recta $y = 3x - 1$, cuya pendiente es igual a la diferencia $d = 3$. Esto ocurre en toda progresión aritmética porque $a_n = a_1 + (n - 1)\,d = d\,n + (a_1 - d)$ es una expresión de grado a lo sumo uno en $n$. Por tanto, la gráfica está formada por puntos alineados y, a cada paso hacia la derecha, se suma $d$ a la ordenada.

::grafico{f="3*x-1" punti="1,2,pieno;2,5,pieno;3,8,pieno;4,11,pieno;5,14,pieno;6,17,pieno" segmenti="1,2,2,2;2,2,2,5" etichette="2.25,3.3,d = 3" xmin=0 xmax=7 ymin=-2 ymax=20 nomi="n,a" legenda="y = 3x - 1" titolo="Los términos de la progresión aritmética $a_n = 3n - 1$ se representan en la recta $y = 3x - 1$. En cada paso se suma a la ordenada la diferencia $d = 3$"}

:::

:::esempio{titolo="Progresión dada mediante dos términos"}
En una progresión aritmética se tiene $a_5 = 17$ y $a_{12} = 38$. Al aplicar la fórmula $a_n = a_k + (n - k)\,d$ con $n = 12$ y $k = 5$ se obtiene
$$
38 = 17 + 7d ,
\qquad
\text{por tanto}
\qquad
d = \frac{38 - 17}{7} = 3 .
$$
El primer término se deduce de $a_5 = a_1 + 4d$, es decir, $17 = a_1 + 12$, por lo que $a_1 = 5$ y el término general es $a_n = 5 + 3(n - 1) = 3n + 2$. El denominador $7$ es el número de pasos que separan el quinto término del duodécimo.
:::

:::teorema{#termini-equidistanti-aritmetica titolo="Términos equidistantes de los extremos"}
En los primeros $n$ términos de una progresión aritmética, la suma de dos términos equidistantes de los extremos es igual a la suma de los extremos.
$$
a_k + a_{n-k+1} = a_1 + a_n \qquad \text{para } 1 \leq k \leq n .
$$
Los términos $a_k$ y $a_{n-k+1}$ se llaman equidistantes de los extremos porque el primero tiene $k - 1$ términos antes de él y el segundo tiene $k - 1$ términos después de él. La propiedad se deduce del término general, ya que $a_k + a_{n-k+1} = a_1 + (k - 1)\,d + a_1 + (n - k)\,d = 2a_1 + (n - 1)\,d = a_1 + a_n$. Por ejemplo, para los términos $2, 5, 8, 11, 14, 17$ se tiene $2 + 17 = 5 + 14 = 8 + 11 = 19$.
:::

::::teorema{#somma-aritmetica titolo="Suma de los primeros n términos de una progresión aritmética"}
La suma $S_n = a_1 + a_2 + \dots + a_n$ de los primeros $n$ términos de una progresión aritmética es
$$
S_n = \frac{n\,(a_1 + a_n)}{2} = \frac{n\,\big( 2a_1 + (n - 1)\,d \big)}{2} .
$$
Se utiliza la primera forma cuando se conocen el primer término y el último, y la segunda cuando se conocen el primer término y la diferencia. Para la progresión $2, 5, 8, \ldots, 59$, que tiene $20$ términos, la suma es $S_{20} = \dfrac{20 \cdot (2 + 59)}{2} = 610$.

:::dimostrazione
La idea es escribir la suma dos veces, la segunda en orden inverso, y sumar por columnas.
$$
\begin{aligned}
S_n &= a_1 + a_2 + \dots + a_{n-1} + a_n \\[6pt]
S_n &= a_n + a_{n-1} + \dots + a_2 + a_1 .
\end{aligned}
$$
En cada columna aparecen dos términos equidistantes de los extremos y, por el teorema anterior, su suma es $a_1 + a_n$. Hay $n$ columnas, por lo que, al sumar las dos filas, se obtiene
$$
2S_n = n\,(a_1 + a_n) ,
\qquad
\text{es decir}
\qquad
S_n = \frac{n\,(a_1 + a_n)}{2} .
$$
La segunda forma se obtiene sustituyendo $a_n = a_1 + (n - 1)\,d$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 1,0 1,1 0,1;1,0 2,0 2,2 1,2;2,0 3,0 3,3 2,3;3,0 4,0 4,4 3,4;4,0 5,0 5,5 4,5" linee="0,0 5,0 5,6 0,6 0,0;0,1 1,1 1,2 2,2 2,3 3,3 3,4 4,4 4,5 5,5" etichette="2.5,-0.5,n = 5;5.7,3,a₁ + aₙ = 6" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="Dos copias de la suma $1 + 2 + 3 + 4 + 5$, una de ellas invertida, forman un rectángulo de dimensiones $5 \times 6$, de modo que $2S_5 = 30$ y $S_5 = 15$"}

::::

:::teorema{#media-aritmetica titolo="Media aritmética e interpolación de términos"}
Tres números $a$, $b$, $c$ son términos consecutivos de una progresión aritmética si y *solo si* el término central es la media aritmética de los otros dos.
$$
b = \frac{a + c}{2} .
$$
En efecto, las diferencias $b - a$ y $c - b$ son iguales si y solo si $2b = a + c$. Por ejemplo, entre $4$ y $10$ se intercala el número $\dfrac{4 + 10}{2} = 7$ y se obtiene $4, 7, 10$, una progresión aritmética de diferencia $3$.

En general, para intercalar $k$ números entre $A$ y $B$ de forma que $A$, los $k$ números y $B$ formen una progresión aritmética, se tiene en cuenta que $B$ ocupa la posición $k + 2$. Por la fórmula del término general se tiene $B = A + (k + 1)\,d$, por lo que
$$
d = \frac{B - A}{k + 1} .
$$
Para intercalar tres números entre $2$ y $18$ se obtiene $d = \dfrac{18 - 2}{4} = 4$ y la progresión es $2, 6, 10, 14, 18$. Los números intercalados se llaman **medios aritméticos** entre $A$ y $B$.
:::

## Progresiones geométricas

:::definizione{#progressione-geometrica titolo="Progresión geométrica"}
Una **progresión geométrica** es una sucesión de números distintos de $0$ en la que el cociente entre cada término y el anterior es siempre el mismo. Este cociente constante se llama **razón** y se representa por $q$.
$$
\frac{a_{n+1}}{a_n} = q \qquad \text{para todo } n \geq 1 .
$$
Por tanto, cada término se obtiene multiplicando el anterior por $q$ y la razón $q$ es distinta de $0$. Por ejemplo, $3, 6, 12, 24, \ldots$ es una progresión geométrica de razón $q = 2$ y $81, 27, 9, 3, 1, \ldots$ es una progresión geométrica de razón $q = \dfrac{1}{3}$. La sucesión $1, 2, 4, 7$ no es una progresión geométrica porque los cocientes $2$, $2$ y $\dfrac{7}{4}$ no son todos iguales.
:::

::::teorema{#termine-generale-geometrica titolo="Término general de una progresión geométrica"}
En una progresión geométrica de primer término $a_1$ y razón $q$ se cumple, para todo $n \geq 1$,
$$
a_n = a_1 \cdot q^{n-1} .
$$
En general, para dos índices cualesquiera $n$ y $k$ se cumple $a_n = a_k \cdot q^{n-k}$. Para pasar del primer término al que ocupa la posición $n$ se multiplica por $q$ un total de $n - 1$ veces. En la progresión $3, 6, 12, \ldots$ se tiene $a_8 = 3 \cdot 2^7 = 384$.

:::dimostrazione
Se procede por inducción sobre $n$. Para $n = 1$ el segundo miembro es $a_1 \cdot q^0 = a_1$, por lo que se cumple la fórmula. Se supone que $a_n = a_1 q^{n-1}$. Por definición de progresión geométrica, $a_{n+1} = a_n \cdot q$. Así, por la hipótesis de inducción, se obtiene $a_{n+1} = a_1 q^{n-1} \cdot q = a_1 q^n$, que es la fórmula para $n + 1$. Por el principio de inducción, la fórmula se cumple para todo $n$.

Para obtener la segunda fórmula, se divide $a_n = a_1 q^{n-1}$ entre $a_k = a_1 q^{k-1}$, que es distinto de $0$. Se obtiene $\dfrac{a_n}{a_k} = q^{n-k}$, es decir, $a_n = a_k\,q^{n-k}$.
:::
::::

:::attenzione
El exponente en la fórmula del término general es $n - 1$, que coincide con el número de veces que se multiplica por $q$. En la progresión con $a_1 = 3$ y $q = 2$, el cuarto término es $a_4 = 3 \cdot 2^3 = 24$, como se comprueba al enumerar los términos $3, 6, 12, 24$. Con el exponente $n$ se obtendría $3 \cdot 2^4 = 48$, que es el quinto término.
:::

:::esempio{titolo="Progresión dada mediante dos términos"}
En una progresión geométrica se tiene $a_2 = 6$ y $a_5 = 48$. Al aplicar la fórmula $a_n = a_k\,q^{n-k}$ con $n = 5$ y $k = 2$ se obtiene
$$
48 = 6\,q^3 ,
\qquad
\text{por tanto}
\qquad
q^3 = 8
\qquad
\text{y}
\qquad
q = 2 .
$$
La ecuación $q^3 = 8$ tiene una sola solución real porque el exponente es impar. El primer término es $a_1 = \dfrac{a_2}{q} = 3$. En cambio, si el exponente es par y el segundo miembro es positivo, por ejemplo, en $q^2 = 9$, se obtienen dos razones, $q = 3$ y $q = -3$, y, por tanto, dos progresiones distintas.
:::

:::osservazione{#andamento-geometrica titolo="Signo y monotonía de una progresión geométrica"}
El comportamiento de una progresión geométrica depende de la razón $q$. Se considera el caso $a_1 > 0$. Si $a_1 < 0$, todos los términos cambian de signo y se intercambian el crecimiento y el decrecimiento.

- Si $q > 1$, cada término es mayor que el anterior y la progresión es **estrictamente creciente**, como $3, 6, 12, 24, \ldots$
- Si $q = 1$, la progresión es constante.
- Si $0 < q < 1$, cada término es una fracción del anterior y la progresión es **estrictamente decreciente**, con términos positivos, como $8, 4, 2, 1, \dfrac{1}{2}, \ldots$
- Si $q < 0$, los términos tienen signos alternos y la progresión no es monótona. Por ejemplo, con $a_1 = 4$ y $q = -\dfrac{1}{2}$ se obtiene $4, -2, 1, -\dfrac{1}{2}, \dfrac{1}{4}, \ldots$

Por ejemplo, en el caso $0 < q < 1$ se tiene $a_{n+1} - a_n = a_n\,(q - 1)$, que es negativo porque $a_n > 0$ y $q - 1 < 0$. Los demás casos se justifican del mismo modo.

::grafico{punti="1,8,pieno;2,4,pieno;3,2,pieno;4,1,pieno;5,0.5,pieno;6,0.25,pieno;7,0.125,pieno" xmin=0 xmax=8 ymin=-1 ymax=9 nomi="n,a" titolo="En la progresión geométrica con $a_1 = 8$ y $q = \dfrac{1}{2}$, los términos siguen siendo positivos y cada uno es la mitad del anterior"}

::grafico{punti="1,4,pieno;2,-2,pieno;3,1,pieno;4,-0.5,pieno;5,0.25,pieno;6,-0.125,pieno;7,0.0625,pieno" xmin=0 xmax=8 ymin=-3 ymax=5 nomi="n,a" titolo="En la progresión geométrica con $a_1 = 4$ y $q = -\dfrac{1}{2}$, los términos cambian de signo a cada paso y se aproximan a $0$"}

:::

:::teorema{#media-geometrica titolo="Media geométrica e interpolación de términos"}
Tres números positivos $a$, $b$, $c$ son términos consecutivos de una progresión geométrica si y *solo si* el término central es la media geométrica de los otros dos.
$$
b = \sqrt{ac} .
$$
En efecto, los cocientes $\dfrac{b}{a}$ y $\dfrac{c}{b}$ son iguales si y solo si $b^2 = ac$ y, para números positivos, esta igualdad equivale a $b = \sqrt{ac}$. Por ejemplo, la media geométrica de $4$ y $9$ es $\sqrt{36} = 6$ y la sucesión $4, 6, 9$ es una progresión geométrica de razón $\dfrac{3}{2}$.

Para intercalar $k$ números positivos entre dos números positivos $A$ y $B$ de forma que se obtenga una progresión geométrica, se tiene en cuenta que $B$ ocupa la posición $k + 2$. Por la fórmula del término general se tiene $B = A\,q^{k+1}$, por lo que
$$
q = \sqrt[k+1]{\frac{B}{A}} .
$$
Para intercalar tres números positivos entre $3$ y $48$ se tiene $q^4 = 16$, de donde $q = 2$, y la progresión es $3, 6, 12, 24, 48$. Los números intercalados se llaman **medios geométricos**. Si no se exige que los términos sean positivos y el exponente $k + 1$ es par, también se admite la razón negativa $q = -2$, que da lugar a $3, -6, 12, -24, 48$.
:::

## Suma y producto de los términos de una progresión geométrica

::::teorema{#somma-geometrica titolo="Suma de los primeros n términos de una progresión geométrica"}
La suma de los primeros $n$ términos de una progresión geométrica de primer término $a_1$ y razón $q \neq 1$ es
$$
S_n = a_1 \cdot \frac{1 - q^n}{1 - q} .
$$
Si $q = 1$, todos los términos son iguales a $a_1$ y se cumple $S_n = n\,a_1$. Por ejemplo, $2 + 6 + 18 + 54 + 162$ es la suma de los primeros $5$ términos de la progresión con $a_1 = 2$ y $q = 3$, por lo que
$$
S_5 = 2 \cdot \frac{1 - 3^5}{1 - 3} = 2 \cdot \frac{-242}{-2} = 242 .
$$
Del mismo modo, $1 + 2 + 4 + \dots + 2^9 = \dfrac{1 - 2^{10}}{1 - 2} = 1023$.

:::dimostrazione
La idea es multiplicar la suma por $q$ y restar para que se cancelen casi todos los términos. Se escriben las dos expresiones
$$
\begin{aligned}
S_n &= a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{n-1} \\[6pt]
q\,S_n &= a_1 q + a_1 q^2 + \dots + a_1 q^{n-1} + a_1 q^n .
\end{aligned}
$$
Los términos desde $a_1 q$ hasta $a_1 q^{n-1}$ aparecen en ambas filas. Al restar la segunda fila de la primera solo quedan el primer término de la primera fila y el último de la segunda.
$$
S_n - q\,S_n = a_1 - a_1 q^n ,
\qquad
\text{es decir}
\qquad
S_n\,(1 - q) = a_1\,(1 - q^n) .
$$
Como $q \neq 1$, el número $1 - q$ es distinto de $0$ y, al dividir entre $1 - q$, se obtiene la fórmula.
:::
::::

::::teorema{#prodotto-geometrica titolo="Producto de los primeros n términos de una progresión geométrica"}
Sea $P_n = a_1 \cdot a_2 \cdots a_n$ el producto de los primeros $n$ términos de una progresión geométrica. Entonces
$$
P_n^2 = (a_1 \cdot a_n)^n ,
$$
y, si los términos son positivos,
$$
P_n = \sqrt{(a_1 \cdot a_n)^n} .
$$
Por ejemplo, el producto de los términos $3, 6, 12, 24$ es $5184$. Con la fórmula se obtiene $\sqrt{(3 \cdot 24)^4} = 72^2 = 5184$. Esta fórmula resulta útil cuando hay muchos términos y solo se conocen el primero y el último.

:::dimostrazione
La idea es la misma que para la suma de una progresión aritmética, pero se multiplica en lugar de sumar. El producto de dos términos equidistantes de los extremos es igual al producto de los extremos porque
$$
a_k \cdot a_{n-k+1} = a_1 q^{k-1} \cdot a_1 q^{n-k} = a_1^2\,q^{n-1} = a_1 \cdot a_1 q^{n-1} = a_1 \cdot a_n .
$$
Se escribe el producto dos veces, la segunda en orden inverso, y se multiplican los factores por columnas.
$$
P_n \cdot P_n = (a_1 a_n)(a_2 a_{n-1}) \cdots (a_n a_1) .
$$
En el segundo miembro hay $n$ factores y cada uno vale $a_1 a_n$, por lo que $P_n^2 = (a_1 a_n)^n$. Si los términos son positivos, $P_n$ también es positivo y $P_n$ es la raíz cuadrada positiva de $(a_1 a_n)^n$.
:::
::::

## Interés, capitalización y cuotas

:::definizione{#interesse-semplice titolo="Interés simple"}
Se deposita un capital $C$ a un **tipo de interés** anual $i$ expresado en forma decimal, de modo que a un tipo del $5\%$ le corresponde $i = 0{,}05$. En el régimen de **interés simple**, los intereses de cada año se calculan solo sobre el capital inicial y siempre ascienden a $C\,i$. El **montante**, es decir, el capital más los intereses, al cabo de $n$ años es
$$
M_n = C + n\,C\,i = C\,(1 + n\,i) .
$$
Por tanto, los montantes $M_0, M_1, M_2, \ldots$ forman una progresión aritmética de primer término $C$ y diferencia $C\,i$. Por ejemplo, con $C = 1000$ euros e $i = 0{,}05$, los intereses anuales son de $50$ euros y, al cabo de $4$ años, el montante es de $M_4 = 1000 \cdot (1 + 4 \cdot 0{,}05) = 1200$ euros.
:::

:::definizione{#interesse-composto titolo="Interés compuesto"}
En el régimen de **interés compuesto**, los intereses de cada año se suman al capital y, a su vez, generan intereses al año siguiente. Al final de cada año, el montante se multiplica por $1 + i$, por lo que los montantes forman una progresión geométrica de primer término $C$ y razón $1 + i$.
$$
M_n = C\,(1 + i)^n .
$$
Los índices empiezan en $0$ porque $M_0 = C$ es el capital inicial. Con $C = 1000$ euros e $i = 0{,}05$, al cabo de $4$ años el montante es
$$
M_4 = 1000 \cdot 1{,}05^4 = 1215{,}51 \text{ euros} ,
$$
redondeado al céntimo, es decir, $15{,}51$ euros más que con el interés simple. La diferencia se debe a los intereses que generan los propios intereses y aumenta con los años.

::grafico{punti="0,10,pieno;1,11,pieno;2,12,pieno;3,13,pieno;4,14,pieno;5,15,pieno;6,16,pieno;7,17,pieno;8,18,pieno;1,11,vuoto;2,12.1,vuoto;3,13.31,vuoto;4,14.641,vuoto;5,16.1051,vuoto;6,17.7156,vuoto;7,19.4872,vuoto;8,21.4359,vuoto" etichette="8.4,17.4,simple;8.4,22.2,compuesto" xmin=0 xmax=10 ymin=0 ymax=24 nomi="n,M" titolo="Montantes, en cientos de euros, de un capital de $1000$ euros al $10\%$ anual. Con el interés simple (puntos rellenos) crecen en progresión aritmética y con el interés compuesto (puntos huecos), en progresión geométrica"}

:::

:::esempio{titolo="Tiempo que tarda en duplicarse un capital"}
Se quiere saber cuántos años tarda en duplicarse un capital invertido al $5\%$ anual en régimen de interés compuesto. Debe cumplirse $C \cdot 1{,}05^n \geq 2C$, es decir, al dividir entre $C > 0$,
$$
1{,}05^n \geq 2 .
$$
Se resuelve la inecuación exponencial mediante logaritmos, como se explica en el tema de los logaritmos. El logaritmo natural es creciente, por lo que la inecuación equivale a $n \ln 1{,}05 \geq \ln 2$ y, como $\ln 1{,}05 > 0$,
$$
n \geq \frac{\ln 2}{\ln 1{,}05} \approx 14{,}2 .
$$
El número de años es entero, por lo que el capital alcanza o supera el doble de su valor inicial por primera vez al cabo de $15$ años. En efecto, $1{,}05^{14} \approx 1{,}98$ aún es menor que $2$, mientras que $1{,}05^{15} \approx 2{,}08$.
:::

:::esempio{#rate-costanti titolo="Aportaciones constantes"}
Al final de cada año, durante $n$ años, se ingresa la misma cantidad $R$ en una cuenta que ofrece un tipo de interés anual $i$ en régimen de interés compuesto. Al final del último año, la última aportación vale $R$, la del año anterior vale $R\,(1 + i)$ y la primera, que ha permanecido en la cuenta durante $n - 1$ años, vale $R\,(1 + i)^{n-1}$. El valor total es, por tanto, la suma de una progresión geométrica de primer término $R$ y razón $1 + i$,
$$
V = R + R\,(1 + i) + \dots + R\,(1 + i)^{n-1} = R \cdot \frac{(1 + i)^n - 1}{i} ,
$$
donde el denominador es $(1 + i) - 1 = i$ y se supone que el tipo de interés es distinto de cero. Con $R = 1000$ euros, $i = 0{,}02$ y $n = 5$ se obtiene
$$
V = 1000 \cdot \frac{1{,}02^5 - 1}{0{,}02} = 5204{,}04 \text{ euros} ,
$$
redondeado al céntimo. Las aportaciones suman $5000$ euros y los intereses generados ascienden a $204{,}04$ euros. El mismo razonamiento se aplica a las cuotas de un préstamo hipotecario y a los planes de ahorro.
:::

## Problemas de geometría con progresiones

:::esempio{titolo="Triángulo rectángulo con los lados en progresión aritmética"}
Se buscan los triángulos rectángulos cuyos lados están en progresión aritmética. Los tres lados se escriben como $a - d$, $a$, $a + d$, con $0 < d < a$, de modo que el término central sea $a$ y la diferencia sea $d$. La hipotenusa es el lado mayor, $a + d$, por lo que, según el teorema de Pitágoras,
$$
(a - d)^2 + a^2 = (a + d)^2 .
$$
Al desarrollar los cuadrados se obtiene $a^2 - 2ad + d^2 + a^2 = a^2 + 2ad + d^2$, es decir, $a^2 = 4ad$. Como $a > 0$, se divide entre $a$ y se obtiene $a = 4d$. Los lados son, por tanto, $3d$, $4d$, $5d$, de modo que todo triángulo rectángulo con los lados en progresión aritmética es semejante al triángulo de lados $3$, $4$, $5$. Si el perímetro es, por ejemplo, $24$, se tiene $12d = 24$, de donde $d = 2$, y los lados son $6$, $8$, $10$.
:::

:::esempio{#quadrati-inscritti titolo="Cuadrados inscritos unos en otros"}
Se parte de un cuadrado de lado $4$ y se construye un segundo cuadrado uniendo los puntos medios de sus lados. A continuación se repite la construcción con el segundo cuadrado y así sucesivamente. El lado del nuevo cuadrado es la hipotenusa de un triángulo rectángulo isósceles cuyos catetos miden la mitad del lado anterior. Si el lado anterior mide $\ell$, el nuevo lado mide
$$
\sqrt{\left( \frac{\ell}{2} \right)^2 + \left( \frac{\ell}{2} \right)^2} = \frac{\ell}{\sqrt{2}} .
$$
Por tanto, los lados forman una progresión geométrica de razón $\dfrac{1}{\sqrt{2}}$ y las áreas, que son los cuadrados de las longitudes de los lados, forman una progresión geométrica de razón $\dfrac{1}{2}$, es decir, $16, 8, 4, 2, \ldots$ La suma de las áreas de los primeros $5$ cuadrados es
$$
S_5 = 16 \cdot \frac{1 - \left( \frac{1}{2} \right)^5}{1 - \frac{1}{2}} = 16 \cdot \frac{31}{32} \cdot 2 = 31 .
$$

::grafico{assi=0 uguale=1 poligoni="-2,-2 2,-2 2,2 -2,2" linee="-2,-2 2,-2 2,2 -2,2 -2,-2;0,-2 2,0 0,2 -2,0 0,-2;-1,-1 1,-1 1,1 -1,1 -1,-1;0,-1 1,0 0,1 -1,0 0,-1" etichette="0,-2.5,ℓ = 4" xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Los vértices de cada cuadrado son los puntos medios de los lados del anterior. Las áreas $16$, $8$, $4$, $2$ forman una progresión geométrica de razón $\dfrac{1}{2}$"}

:::

## Progresiones para valores grandes de n y suma infinita

::::teorema{#potenze-qn titolo="Comportamiento de q elevado a n para valores grandes de n"}
Sea $q$ un número real.

- Si $q > 1$, las potencias $q^n$ superan cualquier número positivo $M$ dado para valores de $n$ suficientemente grandes.
- Si $|q| < 1$, las potencias $q^n$ se aproximan a $0$, es decir, para cualquier distancia $\varepsilon > 0$ dada se cumple $|q^n| < \varepsilon$ para valores de $n$ suficientemente grandes.
- Si $q = 1$, las potencias siempre valen $1$. Si $q \leq -1$, las potencias cambian de signo a cada paso y su valor absoluto no disminuye.

En el lenguaje de los límites, que se estudia en quinto curso, el primer caso se escribe $\displaystyle\lim_{n \to +\infty} q^n = +\infty$ y el segundo, $\displaystyle\lim_{n \to +\infty} q^n = 0$. Del teorema se deduce que los términos de una progresión geométrica $a_n = a_1 q^{n-1}$ con $|q| < 1$ se aproximan a $0$, mientras que, si $|q| > 1$, su valor absoluto crece sin límite. En una progresión aritmética con $d \neq 0$, el valor absoluto de los términos acaba superando cualquier número dado porque el valor absoluto del término $(n - 1)\,d$ crece sin límite. Por ejemplo, $0{,}9^n < 0{,}01$ para todo $n \geq 44$, como se deduce mediante logaritmos de $n > \dfrac{\ln 0{,}01}{\ln 0{,}9} \approx 43{,}7$.

:::dimostrazione
Se considera primero el caso $q > 1$ y se escribe $q = 1 + x$ con $x > 0$. Por la desigualdad de Bernoulli, $q^n \geq 1 + nx$. El segundo miembro supera a $M$ cuando $n > \dfrac{M - 1}{x}$, de modo que, para estos valores de $n$, también se cumple $q^n > M$.

Si $0 < |q| < 1$, el número $p = \dfrac{1}{|q|}$ es mayor que $1$. Por el caso anterior, aplicado con $M = \dfrac{1}{\varepsilon}$, se cumple $p^n > \dfrac{1}{\varepsilon}$ para valores de $n$ suficientemente grandes. Al tomar los inversos, que son positivos, se obtiene $|q|^n < \varepsilon$, y se tiene $|q^n| = |q|^n$. Si $q = 0$, todas las potencias son nulas. Para el último caso, cada paso multiplica el valor absoluto por un factor mayor o igual que uno y se cumple $|q^n| = |q|^n \geq 1$ para $|q| \geq 1$.
:::
::::

:::teorema{#somma-geometrica-infinita titolo="Suma de una progresión geométrica con razón de valor absoluto menor que 1"}
Sea $(a_n)$ una progresión geométrica de primer término $a_1$ y razón $q$ con $|q| < 1$. A medida que $n$ crece, la suma $S_n$ de los primeros $n$ términos se aproxima al número
$$
S = \frac{a_1}{1 - q} ,
$$
que se llama **suma** de la progresión geométrica y se escribe $S = a_1 + a_1 q + a_1 q^2 + \dots$ En efecto, $S_n = \dfrac{a_1}{1 - q} - \dfrac{a_1}{1 - q}\,q^n$ y el segundo término se aproxima a $0$ porque $q^n$ se aproxima a $0$. La definición precisa de esta suma infinita se da mediante límites en el tema correspondiente de quinto curso.

Por ejemplo, con $a_1 = \dfrac{1}{2}$ y $q = \dfrac{1}{2}$ se tiene $S_n = 1 - \left( \dfrac{1}{2} \right)^n$, por lo que las sumas parciales son $\dfrac{1}{2}, \dfrac{3}{4}, \dfrac{7}{8}, \dfrac{15}{16}, \ldots$ y
$$
\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \dots = \frac{\frac{1}{2}}{1 - \frac{1}{2}} = 1 .
$$

::grafico{punti="1,0.5,pieno;2,0.75,pieno;3,0.875,pieno;4,0.9375,pieno;5,0.96875,pieno;6,0.984375,pieno;7,0.9921875,pieno;8,0.99609375,pieno" asintoti="y=1" xmin=0 xmax=9 ymin=0 ymax=1.3 nomi="n,S" titolo="Las sumas parciales $S_n = 1 - \left( \dfrac{1}{2} \right)^n$ de $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \ldots$ se aproximan a $1$ sin superarlo"}

:::

:::esempio{titolo="Decimales periódicos como sumas de progresiones geométricas"}
El número $0{,}\overline{3} = 0{,}333\ldots$ es la suma $\dfrac{3}{10} + \dfrac{3}{100} + \dfrac{3}{1000} + \dots$, es decir, la suma de una progresión geométrica con $a_1 = \dfrac{3}{10}$ y $q = \dfrac{1}{10}$. Como $|q| < 1$,
$$
0{,}\overline{3} = \frac{\frac{3}{10}}{1 - \frac{1}{10}} = \frac{\frac{3}{10}}{\frac{9}{10}} = \frac{1}{3} .
$$
Del mismo modo, en $0{,}\overline{12} = \dfrac{12}{100} + \dfrac{12}{10000} + \dots$ se tiene $a_1 = \dfrac{12}{100}$ y $q = \dfrac{1}{100}$, por lo que su valor es $\dfrac{12}{100} \cdot \dfrac{100}{99} = \dfrac{12}{99} = \dfrac{4}{33}$. Así se justifica la regla para obtener la fracción generatriz de un decimal periódico.
:::

:::attenzione
La fórmula $\dfrac{a_1}{1 - q}$ solo es válida para $|q| < 1$. Con $a_1 = 1$ y $q = -1$ la fórmula daría $\dfrac{1}{2}$, pero las sumas parciales de $1 - 1 + 1 - 1 + \dots$ toman alternativamente los valores $1$ y $0$ y no se aproximan a ningún número. Con $a_1 = 1$ y $q = 2$ la fórmula daría $-1$, mientras que las sumas parciales $1, 3, 7, 15, \ldots$ son positivas y crecen sin límite.
:::
