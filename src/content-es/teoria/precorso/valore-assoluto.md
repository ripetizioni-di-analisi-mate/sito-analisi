---
titolo: Ecuaciones e inecuaciones con valor absoluto
sommario: La definición por casos del valor absoluto, sus propiedades y los sistemas que resuelven ecuaciones e inecuaciones con uno o más valores absolutos.
---

## Definición y significado geométrico

:::definizione{#definizione-valore-assoluto titolo="Valor absoluto"}
El **valor absoluto** de un número real $x$ es
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\
-x & \text{si } x < 0
\end{cases}
$$
El resultado *nunca* es negativo, ya que, cuando $x < 0$, el número $-x$ es positivo. Por ejemplo, $|7| = 7$ y $|-7| = -(-7) = 7$. Todas las reglas de resolución de este capítulo se deducen de esta **definición por casos**.

::grafico{f="abs(x)" xmin=-5 xmax=5 ymin=-1 ymax=5 titolo="$y = |x|$ coincide con $y = x$ para $x \geq 0$ y con $y = -x$ para $x < 0$"}
:::

:::esempio{titolo="Un valor absoluto reescrito sin barras"}
Para escribir $|2x - 6|$ sin barras se estudia el signo del argumento, y $2x - 6 \geq 0$ para $x \geq 3$. Al aplicar la definición con $2x - 6$ en lugar de $x$ se obtiene
$$
|2x - 6| =
\begin{cases}
2x - 6 & \text{si } x \geq 3 \\
6 - 2x & \text{si } x < 3
\end{cases}
$$
Por ejemplo, en $x = 1$ se tiene $|2 - 6| = 4$ y, en efecto, $6 - 2 \cdot 1 = 4$. Esta reescritura es el primer paso del estudio por intervalos, donde se aplica a cada uno de los valores absolutos presentes.
:::

:::definizione{#modulo-come-distanza titolo="El valor absoluto como distancia"}
Para $x, c \in \mathbb{R}$, el número $|x - c|$ es la **distancia** entre $x$ y $c$ en la recta real; en particular, $|x|$ es la distancia de $x$ al origen. Esta interpretación traduce las ecuaciones y las inecuaciones en condiciones sobre puntos de la recta y permite comprobar los resultados. Por ejemplo, $|x - 3| = 2$ se cumple en los puntos que distan $2$ de $3$, es decir, $x = 1$ y $x = 5$.
:::

## Propiedades

:::teorema{#proprieta-valore-assoluto titolo="Propiedades del valor absoluto"}
Para todo $a, b \in \mathbb{R}$,
$$
|ab| = |a|\,|b|, \qquad |a|^2 = a^2, \qquad |a + b| \leq |a| + |b| .
$$
- **Valor absoluto de un producto.** El valor absoluto de un producto es el producto de los valores absolutos. Por ejemplo, $|(-3) \cdot 4| = |-12| = 12$ y $|-3| \cdot |4| = 3 \cdot 4 = 12$. La propiedad se comprueba examinando los cuatro casos para los signos de $a$ y $b$, y permite sacar un número fuera del valor absoluto, como en $|{-3x}| = |-3| \cdot |x| = 3\,|x|$.
- **Cuadrado del valor absoluto.** El número $|a|$ es igual a $a$ o a $-a$, y estos dos números tienen el mismo cuadrado, porque $(-a)^2 = a^2$; por tanto, $|a|^2 = a^2$. Por ejemplo, $|-5|^2 = 5^2 = 25$ y $(-5)^2 = 25$. Los valores absolutos son números no negativos y, de dos números no negativos, el mayor tiene el cuadrado mayor; por tanto, $|a| > |b|$ equivale a $a^2 > b^2$. Por ejemplo, $|-4| > |3|$ y $16 > 9$. Con esta equivalencia, $|A| > |B|$ se resuelve **elevando al cuadrado**.
- **Desigualdad triangular.** El valor absoluto de una suma es menor o igual que la suma de los valores absolutos. Por ejemplo, $|5 + (-3)| = 2$ y $|5| + |-3| = 8$. La desigualdad sirve para acotar superiormente el valor absoluto de una suma y aparece en el capítulo de límites de Análisis Matemático 1; el caso en que se cumple la igualdad se enuncia en el teorema de la desigualdad triangular.
:::

:::attenzione
El valor absoluto no se elimina reescribiendo $|A| = A$, ya que la igualdad se cumple *solo* donde $A \geq 0$. Por ejemplo, $|x - 5| = x - 5$ es **falsa** en $x = 0$, puesto que $|0 - 5| = 5$, mientras que $0 - 5 = -5$. Donde $A < 0$, en cambio, $|A| = -A$.

::grafico{f="abs(x-5);x-5" xmin=-1 xmax=9 ymin=-5 ymax=6 punti="0,5,pieno;0,-5,vuoto" titolo="$y = |x - 5|$ se obtiene a partir de $y = x - 5$ (discontinua) reflejando respecto al eje $x$ la parte que queda por debajo del eje; las dos gráficas coinciden solo para $x \geq 5$"}

:::

::::teorema{#valore-assoluto-quoziente titolo="Valor absoluto de un cociente"}
Para todo $a, b \in \mathbb{R}$ con $b \neq 0$,
$$
\left| \frac{a}{b} \right| = \frac{|a|}{|b|} .
$$
La propiedad permite separar el numerador y el denominador de una fracción que está dentro de un valor absoluto. Por ejemplo,
$$
\left| \frac{x - 2}{-4} \right| = \frac{|x - 2|}{4} ,
$$
y, por tanto, la ecuación $\left| \dfrac{x - 2}{-4} \right| = 1$ equivale a $|x - 2| = 4$, que tiene las soluciones $x = -2$ y $x = 6$.

:::dimostrazione
La idea es escribir $a$ como producto de $\dfrac{a}{b}$ por $b$ y aplicar la regla del producto. Puesto que $a = \dfrac{a}{b} \cdot b$, la propiedad $|ab| = |a|\,|b|$ da
$$
|a| = \left| \frac{a}{b} \right| |b| .
$$
Puesto que $b \neq 0$, se tiene $|b| > 0$, por lo que se pueden dividir ambos miembros entre $|b|$ y se obtiene la tesis.
:::
::::

::::teorema{#disuguaglianza-triangolare titolo="Desigualdad triangular"}
Para todo $a, b \in \mathbb{R}$,
$$
|a + b| \leq |a| + |b| ,
$$
y la igualdad se cumple si y solo si $ab \geq 0$, es decir, si $a$ y $b$ no tienen signos opuestos. La desigualdad sirve para acotar superiormente el valor absoluto de una suma. Por ejemplo, para $|x| \leq 2$ se tiene
$$
|x + 5| \leq |x| + 5 \leq 7 ,
$$
y el valor $7$ se alcanza en $x = 2$.

:::dimostrazione
Se comparan los cuadrados de los dos miembros, que son números no negativos. Puesto que $|a + b|^2 = (a + b)^2$, al desarrollar el cuadrado se obtiene
$$
|a + b|^2 = a^2 + 2ab + b^2 .
$$
Puesto que $ab \leq |ab| = |a|\,|b|$ y $a^2 = |a|^2$, $b^2 = |b|^2$, se deduce que
$$
|a + b|^2 \leq |a|^2 + 2|a|\,|b| + |b|^2 = \left( |a| + |b| \right)^2 .
$$
Dos números no negativos están en el mismo orden que sus cuadrados; por tanto, $|a + b| \leq |a| + |b|$. La igualdad se cumple cuando $ab = |ab|$, y esto ocurre exactamente para $ab \geq 0$.
:::
::::

:::attenzione
El valor absoluto *no* se distribuye respecto a una suma o a una diferencia: en general, $|x - 3| \neq |x| - 3$. Para $x = 1$ se tiene $|1 - 3| = 2$, mientras que $|1| - 3 = -2$. Para una suma solo se cumple la desigualdad triangular.
:::

:::osservazione{#radice-del-quadrato titolo="Raíz cuadrada de un cuadrado"}
Para todo $a \in \mathbb{R}$ se tiene $\sqrt{a^2} = |a|$, porque $\sqrt{a^2}$ es el número *no negativo* cuyo cuadrado es $a^2$, y $|a|$ tiene ambas propiedades. La igualdad $\sqrt{a^2} = a$, en cambio, solo se cumple para $a \geq 0$: para $a = -2$ se tiene $\sqrt{4} = 2$, que es distinto de $-2$. Por este motivo, una ecuación irracional como $\sqrt{x^2 - 6x + 9} = 2x - 3$ se convierte en la ecuación con valor absoluto $|x - 3| = 2x - 3$, puesto que $x^2 - 6x + 9 = (x - 3)^2$.
:::

## La ecuación |A| = k

:::teorema{#equazioni-con-modulo titolo="Ecuación de la forma |A| = k"}
$A$ es una expresión en la variable $x$ y $k$ es una constante. Los casos que se distinguen dependen del signo de $k$.

- $k > 0$: $\ |A| = k \iff A = k \ \vee \ A = -k$, porque los *únicos* números con valor absoluto $k$ son $k$ y $-k$. El símbolo $\vee$ se lee «o».
- $k = 0$: $\ |A| = 0 \iff A = 0$, porque el único número con valor absoluto cero es $0$.
- $k < 0$: **ninguna solución**, porque $|A| \geq 0$ para todo $x$.
:::

:::esempio
$|x - 4| = 6$. Puesto que $6 > 0$, la ecuación equivale a
$$
x - 4 = 6 \ \vee \ x - 4 = -6 ,
$$
por lo que $x = 10$ o $x = -2$, los dos puntos que se encuentran a **distancia** $6$ de $4$.

::grafico{f="abs(x-4);6" xmin=-4 xmax=12 ymin=-1 ymax=8 punti="-2,6,pieno;10,6,pieno" segmenti="-2,0,-2,6;10,0,10,6" titolo="La recta $y = 6$ corta la gráfica de $y = |x - 4|$ en los puntos de abscisas $-2$ y $10$"}

:::

:::esempio{titolo="Argumento de segundo grado"}
$|x^2 - 4| = 5$. Puesto que $5 > 0$, la ecuación equivale a
$$
x^2 - 4 = 5 \ \vee \ x^2 - 4 = -5 ,
$$
es decir, $x^2 = 9 \ \vee \ x^2 = -1$. La primera ecuación tiene las soluciones $x = -3$ y $x = 3$; la segunda no tiene soluciones reales, porque un cuadrado nunca es negativo. Las soluciones son, por tanto, $x = \pm 3$.
:::

## La ecuación |A| = |B|

:::teorema{#equazione-due-moduli titolo="Ecuación de la forma |A| = |B|"}
Dos números tienen el mismo valor absoluto cuando son **iguales** u **opuestos**; por tanto,
$$
|A| = |B| \iff A = B \ \vee \ A = -B .
$$
*No* hace falta ninguna condición adicional, porque los dos miembros nunca son negativos.
:::

:::esempio
$|2x - 1| = |x + 5|$ equivale a
$$
2x - 1 = x + 5 \ \vee \ 2x - 1 = -(x + 5) ,
$$
por lo que $x = 6$ o $3x = -4$, es decir, $x = -\dfrac{4}{3}$.

::grafico{f="abs(2*x-1);abs(x+5)" xmin=-7 xmax=8 ymin=-1 ymax=13 punti="-1.3333,3.6667,pieno;6,11,pieno" segmenti="-1.3333,0,-1.3333,3.6667;6,0,6,11" titolo="Las soluciones $x = -\dfrac{4}{3}$ y $x = 6$ de $|2x - 1| = |x + 5|$ son las abscisas de los puntos de intersección de $y = |2x - 1|$ e $y = |x + 5|$ (discontinua)"}

:::

## La ecuación |A| = B

:::teorema{#equazione-modulo-uguale-espressione titolo="Ecuación de la forma |A| = B"}
Si el segundo miembro es una expresión $B$ en la variable, el primer miembro nunca es negativo, por lo que la ecuación impone *también* la **condición** $B \geq 0$:
$$
|A| = B \iff
\begin{cases}
B \geq 0 \\
A = B
\end{cases}
\ \cup \
\begin{cases}
B \geq 0 \\
A = -B
\end{cases}
$$
El símbolo $\cup$ entre los dos sistemas indica que las soluciones de la ecuación son las del primer sistema junto con las del segundo. Las soluciones de las dos ecuaciones que no cumplen la condición $B \geq 0$ se **descartan**.
:::

:::esempio
$|x| = 2x - 3$:
$$
\begin{cases}
2x - 3 \geq 0 \\
x = 2x - 3
\end{cases}
\ \cup \
\begin{cases}
2x - 3 \geq 0 \\
x = -(2x - 3)
\end{cases}
$$
El primer sistema da $x = 3$, que cumple la condición puesto que $2 \cdot 3 - 3 = 3 \geq 0$; el segundo da $x = 1$, que *no* la cumple, puesto que $2 \cdot 1 - 3 = -1 < 0$. La solución es $x = 3$.

::grafico{f="abs(x);2*x-3" xmin=-3 xmax=5 ymin=-4 ymax=6 punti="3,3,pieno;1,-1,vuoto" titolo="$y = |x|$ y la recta $y = 2x - 3$ (discontinua) solo se cortan en $x = 3$; en $x = 1$ la recta tiene ordenada $-1 < 0$, por lo que $x = 1$ se descarta"}

:::

:::osservazione
La misma ecuación $|A| = B$ también se puede resolver estudiando el signo del argumento $A$, como en la definición:
$$
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
\ \cup \
\begin{cases}
A < 0 \\
-A = B
\end{cases}
$$
Para $|x| = 2x - 3$ el primer sistema da $x = 3$, que cumple $x \geq 0$; el segundo da $-x = 2x - 3$, es decir, $x = 1$, que no cumple $x < 0$. El resultado $x = 3$ coincide con el obtenido con la condición $B \geq 0$. Esta segunda forma es más cómoda cuando el signo de $A$ es más fácil de estudiar que el signo de $B$.
:::

## Las inecuaciones |A| < k y |A| ≤ k

:::teorema{#disequazioni-minore titolo="Inecuación de la forma |A| < k"}
La inecuación $|A| < k$ exige que $A$ se encuentre a una distancia **menor que** $k$ del origen.

- $k > 0$: $\ |A| < k$ equivale a la **doble desigualdad** $-k < A < k$, es decir, al sistema
$$
\begin{cases}
A < k \\
A > -k
\end{cases}
$$
- $k \leq 0$: **ninguna solución**, porque $|A| \geq 0$.

Para $|A| \leq k$ con $k > 0$ se tiene $-k \leq A \leq k$; para $k = 0$ queda *solo* la ecuación $A = 0$; para $k < 0$ no hay ninguna solución.
:::

:::esempio
$|x - 1| < 4$ equivale a $-4 < x - 1 < 4$, por lo que $-3 < x < 5$, el intervalo de los puntos que se encuentran a **distancia menor que** $4$ de $1$.

::grafico{f="abs(x-1);4" xmin=-5 xmax=7 ymin=-1 ymax=7 area="4;abs(x-1);-3;5" punti="-3,4,vuoto;5,4,vuoto" titolo="$y = |x - 1|$ queda por debajo de la recta $y = 4$ para $-3 < x < 5$"}

:::

:::attenzione
Las dos condiciones $A < k$ y $A > -k$ deben cumplirse *a la vez*, por lo que forman un sistema. Para $|x| < 2$ la unión $x < 2 \ \vee \ x > -2$ se cumple para todo número real, incluido $x = 5$, para el que $|5| = 5 > 2$; el sistema, en cambio, da el intervalo correcto $-2 < x < 2$.
:::

## Las inecuaciones |A| > k y |A| ≥ k

:::teorema{#disequazioni-maggiore titolo="Inecuación de la forma |A| > k"}
La inecuación $|A| > k$ exige que $A$ se encuentre a una distancia **mayor que** $k$ del origen.

- $k > 0$: $\ |A| > k \iff A < -k \ \vee \ A > k$, una **unión de dos semirrectas**.
- $k = 0$: $\ |A| > 0 \iff A \neq 0$.
- $k < 0$: la inecuación se cumple para *todo* $x$ para el que $A$ está definida, porque $|A| \geq 0 > k$.

Para $|A| \geq k$ con $k > 0$ se tiene $A \leq -k \ \vee \ A \geq k$; para $k \leq 0$ **se cumple en todas partes**.
:::

:::esempio
$|x + 2| > 3$ equivale a
$$
x + 2 < -3 \ \vee \ x + 2 > 3 ,
$$
por lo que $x < -5 \ \vee \ x > 1$.

::grafico{f="abs(x+2);3" xmin=-9 xmax=5 ymin=-1 ymax=8 punti="-5,3,vuoto;1,3,vuoto" titolo="$y = |x + 2|$ queda por encima de la recta $y = 3$ para $x < -5$ y para $x > 1$"}

:::

:::esempio{titolo="Segundo miembro nulo o negativo"}
La inecuación $|x - 7| \geq -2$ se cumple para todo $x \in \mathbb{R}$, puesto que $|x - 7| \geq 0 > -2$. Un valor absoluto vale cero solo donde su argumento vale cero; por tanto, la inecuación $|x^2 - 1| > 0$ equivale a $x^2 - 1 \neq 0$, y las soluciones son, por tanto, todos los $x$ con $x \neq -1$ y $x \neq 1$.
:::

## Inecuaciones con una expresión en el segundo miembro

:::teorema{#disequazione-modulo-espressione titolo="Inecuaciones de la forma |A| < B y |A| > B"}
Cuando el segundo miembro es una expresión $B$, las formas de resolución **siguen siendo las mismas** y los casos según el signo de $B$ ya están incluidos:
$$
|A| < B \iff
\begin{cases}
A < B \\
A > -B
\end{cases}
\qquad\qquad
|A| > B \iff A > B \ \vee \ A < -B .
$$
El sistema de la izquierda impone *por sí solo* $B > 0$, ya que de las condiciones $A < B$ y $-B < A$ se deduce que $-B < B$, es decir, $B > 0$. La unión de la derecha cubre también los puntos donde $B < 0$: si $A \geq 0$, entonces $A > B$; si $A < 0$, entonces $-A > 0 > B$, es decir, $A < -B$. Por tanto, ambas formas se usan **sin estudiar el signo** de $B$. Para $|A| \leq B$ y $|A| \geq B$ valen las mismas formas con **desigualdades no estrictas**.
:::

:::esempio{titolo="Valor absoluto menor que una expresión"}
$|x - 1| < 2x$:
$$
\begin{cases}
x - 1 < 2x \\
x - 1 > -2x
\end{cases}
\qquad
\begin{cases}
x > -1 \\
x > \dfrac{1}{3}
\end{cases}
$$
Las dos condiciones se cumplen *a la vez* para $x > \dfrac{1}{3}$.

::grafico{f="abs(x-1);2*x" xmin=-2 xmax=4 ymin=-3 ymax=7 punti="0.3333,0.6667,vuoto" titolo="La recta $y = 2x$ (discontinua) queda por encima de $y = |x - 1|$ para $x > \dfrac{1}{3}$; donde $2x \leq 0$ ningún punto cumple la inecuación"}

:::

:::esempio{titolo="Valor absoluto mayor que una expresión"}
$|x + 3| > 2x$ equivale a
$$
x + 3 > 2x \ \vee \ x + 3 < -2x ,
$$
es decir, $x < 3 \ \vee \ x < -1$. La **unión** de las dos semirrectas es $x < 3$.
:::

:::esempio{titolo="Argumento de segundo grado y segundo miembro con la variable"}
$|x^2 - 2x| < x$ equivale al sistema
$$
\begin{cases}
x^2 - 2x < x \\
x^2 - 2x > -x
\end{cases}
\qquad
\begin{cases}
x(x - 3) < 0 \\
x(x - 1) > 0
\end{cases}
\qquad
\begin{cases}
0 < x < 3 \\
x < 0 \ \vee \ x > 1
\end{cases}
$$
Las dos condiciones se cumplen a la vez para $1 < x < 3$. En $x = 2$ se tiene $|4 - 4| = 0 < 2$, mientras que en $x = \dfrac{1}{2}$ se tiene $\left| \dfrac{1}{4} - 1 \right| = \dfrac{3}{4}$, que es mayor que $\dfrac{1}{2}$.

::grafico{f="abs(x^2-2*x);x" xmin=-1 xmax=4 ymin=-1 ymax=5 area="x;abs(x^2-2*x);1;3" punti="1,1,vuoto;3,3,vuoto" titolo="$y = |x^2 - 2x|$ queda por debajo de la recta $y = x$ (discontinua) para $1 < x < 3$"}

:::

## Dos valores absolutos: estudio por intervalos

:::teorema{#due-valori-assoluti titolo="Estudio del signo por intervalos"}
Cuando aparecen dos o más valores absolutos con argumentos distintos, se buscan los puntos donde los argumentos **se anulan**; estos puntos dividen la recta real en **intervalos**, y en cada intervalo cada valor absoluto se reescribe sin barras según el signo de su argumento. En cada intervalo se resuelve el sistema formado por la condición del intervalo y la ecuación o inecuación reescrita; el conjunto de soluciones es la **unión** de los resultados de los intervalos. El procedimiento se deduce de la definición de valor absoluto aplicada a cada argumento.
:::

:::esempio
$|x| + |x - 2| = 4$. Los argumentos se anulan en $0$ y en $2$, por lo que hay tres intervalos. Para $x < 0$, tanto $x$ como $x - 2$ son negativos, por lo que $|x| = -x$ y $|x - 2| = 2 - x$. Para $0 \leq x < 2$ solo $x - 2$ es negativo, por lo que $|x| = x$ y $|x - 2| = 2 - x$. Para $x \geq 2$ ningún argumento es negativo, por lo que $|x| = x$ y $|x - 2| = x - 2$. La ecuación equivale, por tanto, a
$$
\begin{cases}
x < 0 \\
-x + (2 - x) = 4
\end{cases}
\ \cup \
\begin{cases}
0 \leq x < 2 \\
x + (2 - x) = 4
\end{cases}
\ \cup \
\begin{cases}
x \geq 2 \\
x + (x - 2) = 4
\end{cases}
$$
En el primer intervalo, $2 - 2x = 4$ da $x = -1$, que es aceptable puesto que $-1 < 0$; en el segundo, la ecuación $2 = 4$ es **falsa**; en el tercero, $2x - 2 = 4$ da $x = 3$, que es aceptable puesto que $3 \geq 2$. Las soluciones son $x = -1$ y $x = 3$.

::grafico{f="abs(x)+abs(x-2);4" xmin=-3 xmax=5 ymin=-1 ymax=7 punti="-1,4,pieno;3,4,pieno" titolo="$y = |x| + |x - 2|$ vale constantemente $2$ en el intervalo $0 \leq x \leq 2$, donde la ecuación no tiene soluciones; la recta $y = 4$ corta la gráfica en $x = -1$ y en $x = 3$"}

:::

:::osservazione{titolo="Los extremos de los intervalos"}
Cada punto donde se anula un argumento se asigna a *un solo* intervalo, de modo que ningún punto se cuenta dos veces. La elección del intervalo es indiferente, porque en ese punto el argumento vale $0$ y las dos reescrituras del valor absoluto dan el mismo valor: para $x = 2$ se tiene $x - 2 = 0 = 2 - x$. Con $n$ puntos distintos hay $n + 1$ intervalos.
:::

:::esempio{titolo="Diferencia de dos valores absolutos"}
$|x - 1| - |x + 1| > 1$. Los argumentos se anulan en $-1$ y en $1$, por lo que la inecuación equivale a
$$
\begin{cases}
x < -1 \\
(1 - x) - (-x - 1) > 1
\end{cases}
\ \cup \
\begin{cases}
-1 \leq x < 1 \\
(1 - x) - (x + 1) > 1
\end{cases}
\ \cup \
\begin{cases}
x \geq 1 \\
(x - 1) - (x + 1) > 1
\end{cases}
$$
En el primer intervalo el primer miembro vale $2$ y la desigualdad $2 > 1$ es verdadera, por lo que todo el intervalo $x < -1$ es solución. En el segundo se obtiene $-2x > 1$, es decir, $x < -\dfrac{1}{2}$, que junto con la condición del intervalo da $-1 \leq x < -\dfrac{1}{2}$. En el tercero el primer miembro vale $-2$ y la desigualdad es falsa. La unión es $x < -\dfrac{1}{2}$.

::grafico{f="abs(x-1)-abs(x+1);1" xmin=-4 xmax=4 ymin=-3 ymax=3 punti="-0.5,1,vuoto" titolo="$y = |x - 1| - |x + 1|$ vale $2$ para $x \leq -1$ y $-2$ para $x \geq 1$; queda por encima de la recta $y = 1$ para $x < -\dfrac{1}{2}$"}

:::
