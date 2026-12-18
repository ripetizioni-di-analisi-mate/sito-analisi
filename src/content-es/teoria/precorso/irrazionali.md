---
titolo: Ecuaciones e inecuaciones irracionales
sommario: Las condiciones de existencia de las raíces y los sistemas que resuelven ecuaciones e inecuaciones con raíces de índice par e impar.
---

## Condiciones de existencia

:::definizione{#condizioni-di-esistenza titolo="Condiciones de existencia de las raíces de índice par"}
La expresión $\sqrt{A}$, como toda raíz de índice par, tiene sentido *solo si* $A \geq 0$, y su valor es, por definición, el número **no negativo** cuyo cuadrado es $A$; por tanto, $\sqrt{A} \geq 0$ en todo punto donde la raíz está definida. Por ejemplo, $\sqrt{x - 2}$ está definida para $x \geq 2$, y $\sqrt{9} = 3$, no $\pm 3$. En los sistemas que se usan en este capítulo para resolver ecuaciones e inecuaciones, la condición $A \geq 0$ aparece explícitamente o es consecuencia de las demás condiciones, y en ambos casos debe comprobarse.

::grafico{f="sqrt(x-2)" xmin=-1 xmax=9 ymin=-1 ymax=3.5 punti="2,0,pieno" titolo="$y = \sqrt{x - 2}$: definida para $x \geq 2$, con valores no negativos"}
:::


:::esempio{titolo="Dominio de una expresión con dos raíces"}
La expresión $\sqrt{x + 1} + \dfrac{1}{\sqrt{4 - x}}$ está definida donde ambos radicandos son no negativos y el denominador es distinto de cero. El denominador $\sqrt{4 - x}$ se anula para $x = 4$, por lo que su radicando debe ser estrictamente positivo:
$$
\begin{cases}
x + 1 \geq 0 \\
4 - x > 0
\end{cases}
\qquad
\begin{cases}
x \geq -1 \\
x < 4
\end{cases}
$$
La expresión está definida, por tanto, para $-1 \leq x < 4$.
:::

:::attenzione
La igualdad $\sqrt{x^2} = x$ se cumple *solo* para $x \geq 0$. Para $x = -3$ se tiene $\sqrt{(-3)^2} = \sqrt{9} = 3$, que es distinto de $-3$. Puesto que $\sqrt{x^2}$ es el número no negativo cuyo cuadrado es $x^2$, para todo $x$ real se tiene $\sqrt{x^2} = |x|$.

::grafico{f="sqrt(x^2);x" xmin=-4 xmax=4 ymin=-4 ymax=4 punti="-3,3,pieno;-3,-3,vuoto" legenda="y = \sqrt{x^2};y = x" titolo="La gráfica de $y = \sqrt{x^2}$ coincide con la de $y = |x|$; la recta $y = x$ coincide con ella solo para $x \geq 0$"}
:::

## La ecuación √A = B

:::teorema{#equazione-radice-uguale titolo="Ecuación de la forma √A = B"}
$$
\sqrt{A} = B \iff
\begin{cases}
B \geq 0 \\
A = B^2
\end{cases}
$$
El primer miembro no es negativo, por lo que la ecuación exige $B \geq 0$; con ambos miembros no negativos, elevar al cuadrado **conserva la igualdad** en los dos sentidos. *No* hace falta añadir la condición de existencia $A \geq 0$, porque de $A = B^2$ se deduce que $A \geq 0$.
:::

:::esempio
$\sqrt{x + 3} = x + 1$:
$$
\begin{cases}
x + 1 \geq 0 \\
x + 3 = (x + 1)^2
\end{cases}
$$
La segunda ecuación es $x^2 + x - 2 = 0$, con raíces $x = 1$ y $x = -2$. Puesto que $-2 + 1 = -1 < 0$, el valor $x = -2$ no cumple la primera condición y se **descarta**; la solución es $x = 1$ y, en efecto, $\sqrt{4} = 2 = 1 + 1$.
:::

:::attenzione
Elevar al cuadrado ambos miembros sin la condición $B \geq 0$ introduce **soluciones extrañas**. A partir de $\sqrt{x} = x - 2$, al elevar al cuadrado se obtiene $x = x^2 - 4x + 4$, es decir, $x^2 - 5x + 4 = 0$, con raíces $x = 1$ y $x = 4$. Para $x = 1$ el primer miembro vale $\sqrt{1} = 1$ y el segundo vale $1 - 2 = -1$, por lo que $x = 1$ no resuelve la ecuación original; la única solución es $x = 4$. Dos números opuestos tienen el mismo cuadrado, como $1$ y $-1$; por tanto, la igualdad entre los cuadrados *no* garantiza la igualdad entre los dos miembros.

::grafico{f="sqrt(x);x-2;-sqrt(x)" xmin=-1 xmax=7 ymin=-3 ymax=4 punti="4,2,pieno;1,-1,vuoto" etichette="5.9,2.9,y = √x;4.6,-2.7,y = −√x" titolo="La recta $y = x - 2$ corta $y = \sqrt{x}$ solo en $x = 4$; en $x = 1$ corta $y = -\sqrt{x}$, en rojo"}
:::


:::osservazione
Cuando el segundo miembro es una constante negativa, el sistema de resolución contiene una condición falsa, por lo que la ecuación no tiene soluciones. Por ejemplo, $\sqrt{x + 7} = -1$ no tiene soluciones, porque la condición $-1 \geq 0$ es falsa. Cuando el segundo miembro es $0$, la condición $B \geq 0$ se cumple y la ecuación equivale a $A = 0$. Así, $\sqrt{x^2 - 4} = 0$ equivale a $x^2 - 4 = 0$, es decir, a $x = -2 \ \vee \ x = 2$.
:::

## La ecuación con dos raíces

:::teorema{#equazione-due-radici titolo="Ecuación de la forma √A = √B"}
$$
\sqrt{A} = \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
$$
Con ambos miembros no negativos, elevar al cuadrado conserva la igualdad y da $A = B$; basta entonces imponer $A \geq 0$, porque de $A = B$ se deduce que también se **cumple** la condición $B \geq 0$. En lugar de $A \geq 0$ se puede imponer $B \geq 0$, eligiendo el radicando **más sencillo**.
:::

:::esempio
$\sqrt{3x - 2} = \sqrt{x + 4}$:
$$
\begin{cases}
x + 4 \geq 0 \\
3x - 2 = x + 4
\end{cases}
$$
La ecuación da $x = 3$, que **cumple la condición** puesto que $3 + 4 = 7 \geq 0$; la solución es $x = 3$, y los dos radicandos valen ambos $7$.
:::


:::attenzione
Igualar los radicandos sin la condición $A \geq 0$ puede producir un valor en el que las raíces no existen. De $\sqrt{x - 5} = \sqrt{2x - 7}$ se obtiene $x - 5 = 2x - 7$, es decir, $x = 2$. Para $x = 2$ ambos radicandos valen $-3$, por lo que ninguna de las dos raíces está definida y la ecuación **no tiene soluciones**; en el sistema de resolución, en efecto, la condición $x - 5 \geq 0$ excluye $x = 2$.
:::

## La inecuación √A < B

::::teorema{#quadrato-conserva-ordine titolo="Elevar al cuadrado conserva el orden entre números no negativos"}
Sean $a \geq 0$ y $b \geq 0$. Entonces
$$
a < b \iff a^2 < b^2 .
$$
Esta propiedad justifica la elevación al cuadrado en los sistemas de resolución de las inecuaciones irracionales, donde ambos miembros son no negativos. Por ejemplo, $\sqrt{10}$ y $3$ son no negativos y sus cuadrados son $10$ y $9$; puesto que $10 > 9$, se tiene $\sqrt{10} > 3$.

:::dimostrazione
La idea es escribir la diferencia de los cuadrados como un producto:
$$
b^2 - a^2 = (b - a)(b + a) .
$$
Si $a = b = 0$, las dos desigualdades $a < b$ y $a^2 < b^2$ son falsas, por lo que la equivalencia se cumple. En caso contrario, $a + b > 0$, porque $a$ y $b$ son no negativos y no son ambos nulos. Entonces $b^2 - a^2$ tiene el mismo signo que $b - a$; por tanto, $b - a > 0$ si y solo si $b^2 - a^2 > 0$.
:::
::::

:::teorema{#disequazione-radice-minore titolo="Inecuación de la forma √A < B"}
$$
\sqrt{A} < B \iff
\begin{cases}
A \geq 0 \\
B > 0 \\
A < B^2
\end{cases}
$$
La condición $A \geq 0$ es la condición de existencia de la raíz. Puesto que $\sqrt{A} \geq 0$, la inecuación **exige** $B > 0$; con ambos miembros no negativos, elevar al cuadrado **conserva el sentido** y da $A < B^2$. Para $\sqrt{A} \leq B$ el sistema es el mismo con $B \geq 0$ y $A \leq B^2$.
:::

:::esempio
$\sqrt{x + 2} < 3$:
$$
\begin{cases}
x + 2 \geq 0 \\
3 > 0 \\
x + 2 < 9
\end{cases}
\qquad
\begin{cases}
x \geq -2 \\
x < 7
\end{cases}
$$
La condición $3 > 0$ es verdadera *para todo* $x$, por lo que la solución es $-2 \leq x < 7$.

::grafico{f="sqrt(x+2);3" xmin=-2.5 xmax=7.5 ymin=-1 ymax=4 area="3;sqrt(x+2);-2;7" punti="-2,0,pieno;7,3,vuoto" segmenti="7,0,7,3" titolo="La gráfica de $y = \sqrt{x + 2}$ queda por debajo de la recta $y = 3$ para $-2 \leq x < 7$"}
:::


:::attenzione
En el sistema de $\sqrt{A} < B$ la condición de existencia $A \geq 0$ es necesaria, porque no se deduce de las otras dos condiciones. Para $\sqrt{x + 1} < 2$ la comparación $x + 1 < 4$ por sí sola da $x < 3$, un conjunto que contiene también $x = -5$, donde el radicando vale $-4$ y la raíz no está definida. Con la condición $x + 1 \geq 0$ la solución es $-1 \leq x < 3$.
:::

:::osservazione
Si $B$ es una constante negativa o nula, la condición $B > 0$ es falsa, por lo que la inecuación $\sqrt{A} < B$ no tiene soluciones; por ejemplo, $\sqrt{x - 1} < -2$ no tiene soluciones. La inecuación no estricta $\sqrt{A} \leq 0$ equivale, en cambio, a $A = 0$, porque una raíz cuadrada es no negativa y, por tanto, es menor o igual que $0$ solo cuando vale $0$. Así, $\sqrt{x - 1} \leq 0$ equivale a $x = 1$.
:::

## La inecuación √A > B

:::teorema{#disequazione-radice-maggiore titolo="Inecuación de la forma √A > B"}
$$
\sqrt{A} > B \iff
\begin{cases}
B < 0 \\
A \geq 0
\end{cases}
\ \cup \
\begin{cases}
B \geq 0 \\
A > B^2
\end{cases}
$$
Donde $B < 0$ basta con que la raíz exista, porque un número no negativo es mayor que *cualquier* número negativo. Donde $B \geq 0$ los dos miembros son no negativos, por lo que elevar al cuadrado **conserva el sentido**; no hace falta añadir la condición $A \geq 0$ en el segundo sistema, porque se deduce de $A > B^2 \geq 0$. Para $\sqrt{A} \geq B$ se escribe $A \geq B^2$ en el segundo sistema.
:::

:::esempio
$\sqrt{2x + 3} > x$:
$$
\begin{cases}
x < 0 \\
2x + 3 \geq 0
\end{cases}
\ \cup \
\begin{cases}
x \geq 0 \\
2x + 3 > x^2
\end{cases}
$$
El primer sistema da $-\dfrac{3}{2} \leq x < 0$. En el segundo, la inecuación $2x + 3 > x^2$ se reescribe como $x^2 - 2x - 3 < 0$; el trinomio tiene raíces $-1$ y $3$ y es negativo entre las raíces, por lo que la inecuación equivale a $-1 < x < 3$; junto con $x \geq 0$ quedan, por tanto, los valores $0 \leq x < 3$. La **unión** de los dos sistemas da $-\dfrac{3}{2} \leq x < 3$.

::grafico{f="sqrt(2*x+3);x" xmin=-3 xmax=5 ymin=-3 ymax=4 area="sqrt(2*x+3);x;-1.5;3" punti="-1.5,0,pieno;3,3,vuoto" titolo="La gráfica de $y = \sqrt{2x + 3}$ queda por encima de la recta $y = x$ para $-\dfrac{3}{2} \leq x < 3$"}
:::


:::osservazione
Si $B$ es una constante negativa, todo valor en el que la raíz existe cumple la inecuación, porque un número no negativo es mayor que un número negativo. Entonces solo queda la condición de existencia: $\sqrt{x - 3} > -1$ equivale a $x - 3 \geq 0$, es decir, a $x \geq 3$.
:::

:::attenzione
Si se resuelve solo el segundo sistema, el que tiene $B \geq 0$, se excluyen las soluciones en las que el segundo miembro es negativo. Para $\sqrt{x + 7} > x + 1$ el segundo sistema es
$$
\begin{cases}
x + 1 \geq 0 \\
x + 7 > (x + 1)^2
\end{cases}
$$
y su segunda condición se reduce a $x^2 + x - 6 < 0$, es decir, a $-3 < x < 2$; el sistema da, por tanto, $-1 \leq x < 2$. El valor $x = -4$ no pertenece a este intervalo y, sin embargo, cumple la inecuación, puesto que $\sqrt{3} > -3$. El primer sistema, con $x + 1 < 0$ y $x + 7 \geq 0$, da el intervalo $-7 \leq x < -1$, y la solución completa es $-7 \leq x < 2$.

::grafico{f="sqrt(x+7);x+1" xmin=-8 xmax=4 ymin=-7 ymax=4 area="sqrt(x+7);x+1;-7;2" punti="-7,0,pieno;2,3,vuoto" segmenti="-1,0,-1,2.449" titolo="La gráfica de $y = \sqrt{x + 7}$ queda por encima de la recta $y = x + 1$ para $-7 \leq x < 2$; a la izquierda de $x = -1$ la recta está por debajo del eje $x$"}
:::

## Raíces de índice impar

:::teorema{#indice-dispari titolo="Raíces de índice impar"}
La raíz cúbica, como toda raíz de índice impar, está definida *para todo* número real y puede tomar valores negativos: $\sqrt[3]{-8} = -2$. Elevar al cubo **conserva siempre el orden**, porque la función $y = x^3$ es creciente en todo $\mathbb{R}$, es decir, un número mayor tiene un cubo mayor; por tanto,
$$
\sqrt[3]{A} = B \iff A = B^3 , \qquad\qquad \sqrt[3]{A} < B \iff A < B^3 ,
$$
sin condiciones de existencia ni casos según el signo de los dos miembros.
:::

:::esempio
$\sqrt[3]{x - 3} = -2$ equivale a $x - 3 = -8$, por lo que $x = -5$; la comprobación da $\sqrt[3]{-8} = -2$. La ecuación análoga con la raíz cuadrada, $\sqrt{x - 3} = -2$, **no tiene soluciones**, porque una raíz de índice par *nunca* es negativa.

::grafico{f="cbrt(x-3);-2;sqrt(x-3)" xmin=-7 xmax=9 ymin=-3 ymax=3 punti="-5,-2,pieno" etichette="5.5,2.3,y = √(x − 3);5.5,0.6,y = ∛(x − 3)" titolo="$y = \sqrt[3]{x - 3}$ vale $-2$ en $x = -5$; $y = \sqrt{x - 3}$, en rojo, nunca baja del eje $x$"}
:::

::::teorema{#cubo-crescente titolo="Monotonía de la función cubo"}
Para todo par de números reales $a$ y $b$
$$
a < b \iff a^3 < b^3 .
$$
Esta propiedad justifica la equivalencia $\sqrt[3]{A} < B \iff A < B^3$ sin condiciones sobre el signo de los dos miembros. Por ejemplo, de $-2 < 1$ se deduce que $(-2)^3 = -8 < 1 = 1^3$, mientras que los cuadrados $(-2)^2 = 4$ y $1^2 = 1$ están en el orden opuesto.

:::dimostrazione
La idea es factorizar la diferencia de los cubos:
$$
b^3 - a^3 = (b - a)\left(a^2 + ab + b^2\right) .
$$
El segundo factor se puede escribir como suma de cuadrados,
$$
a^2 + ab + b^2 = \left(a + \frac{b}{2}\right)^2 + \frac{3}{4}\, b^2 ,
$$
por lo que es no negativo y solo se anula para $a = b = 0$. Si $a \neq b$, los dos números no son ambos nulos; por tanto, $a^2 + ab + b^2 > 0$ y $b^3 - a^3$ tiene el mismo signo que $b - a$. Si $a = b$, las dos desigualdades son falsas y la equivalencia sigue cumpliéndose.
:::
::::

:::esempio{titolo="Raíz cúbica menor que una expresión"}
Por la monotonía de la función cubo, $\sqrt[3]{x^3 - 7} < x - 1$ equivale a
$$
x^3 - 7 < (x - 1)^3 = x^3 - 3x^2 + 3x - 1 .
$$
Los términos $x^3$ se cancelan y queda $3x^2 - 3x - 6 < 0$, es decir, $x^2 - x - 2 < 0$, que se cumple entre las raíces $-1$ y $2$. La solución es $-1 < x < 2$, obtenida sin condiciones de existencia y sin distinguir el signo del segundo miembro.

::grafico{f="cbrt(x^3-7);x-1" xmin=-3 xmax=4 ymin=-4 ymax=4 area="x-1;cbrt(x^3-7);-1;2" punti="-1,-2,vuoto;2,1,vuoto" legenda="y = \sqrt[3]{x^3 - 7};y = x - 1" titolo="La gráfica de $y = \sqrt[3]{x^3 - 7}$ queda por debajo de la recta $y = x - 1$ para $-1 < x < 2$"}
:::
