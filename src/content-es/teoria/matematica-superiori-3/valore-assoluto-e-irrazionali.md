---
titolo: "Valor absoluto y ecuaciones irracionales"
sommario: "Cómo interpretar el valor absoluto como distancia y resolver ecuaciones e inecuaciones con valores absolutos y raíces reales."
---

## El valor absoluto como distancia

:::definizione{#assoluto titolo="Valor absoluto"}
El **valor absoluto** de un número real $u$ es su distancia al cero. Si $u\geq0$, la distancia es $u$. Si $u<0$, la distancia es $-u$, que en este caso es un número positivo. Así, $|-5|=5$ y $|5|=5$. En general, $|u|$ es no negativo y solo vale cero cuando $u=0$.

La diferencia $x-a$ es el desplazamiento con signo desde $a$ hasta $x$. Por tanto, $|x-a|$ es la distancia entre estos dos puntos. Por ejemplo, $|1-4|=3$ y $|7-4|=3$, así que $1$ y $7$ se encuentran a ambos lados de $4$, a la misma distancia.
:::

:::esempio{titolo="La gráfica de los dos tramos"}
En $y=|x-2|$, el argumento $x-2$ es negativo a la izquierda de $2$ y no negativo a la derecha y en el propio punto. La gráfica consta, por tanto, de la semirrecta $y=2-x$ para $x<2$ y la semirrecta $y=x-2$ para $x\geq2$. Las dos rectas se cortan en $(2,0)$. Al alejarse una unidad de $2$ en cualquiera de los dos sentidos, la ordenada aumenta una unidad.

::grafico{f="abs(x-2)" xmin=-2 xmax=6 ymin=-1 ymax=5 punti="1,1,pieno;2,0,pieno;3,1,pieno" titolo="Los puntos de abscisas $1$ y $3$ distan ambos $1$ de $2$"}

:::

::::teorema{#distanza-proprieta titolo="Simetría de la distancia y factores constantes"}
Para cualquier par de números reales $u,v$ se cumplen $|-u|=|u|$ y $|uv|=|u||v|$. En consecuencia, si $a\neq0$, el valor absoluto de $ax+b$ es $|a|\left|x+\dfrac ba\right|$. La distancia se mide, pues, desde el punto $-\dfrac ba$ y se multiplica por $|a|$.

:::dimostrazione
Para todo número real $u$, el producto $u^2$ es no negativo y su raíz cuadrada es la distancia de $u$ al cero. Como $(-u)^2=u^2$, se cumple $|-u|=|u|$. Además, $|u||v|$ es no negativo y su cuadrado vale $u^2v^2=(uv)^2$, por lo que coincide con $|uv|$. En el caso de una expresión afín, se extrae el factor común $a$, se obtiene $ax+b=a\left(x+\dfrac ba\right)$ y se aplica el resultado sobre el producto.
:::
::::

:::esempio{titolo="Cómo identificar el centro y la amplitud en una misma fórmula"}
Escribimos $|6-2x|=2|x-3|$. El factor $2$ multiplica la distancia a $3$. Por tanto, a la altura $4$ le corresponde una distancia horizontal de $2$ a ese centro. Se obtienen las abscisas $1$ y $5$. Para comprobarlo, en $x=1$ el argumento vale $4$ y en $x=5$ vale $-4$. Las pendientes de la curva en los dos tramos son $-2$ y $2$. Para ir desde la abscisa $3$ hasta cada una de las dos abscisas halladas, se recorren dos unidades en horizontal y se suben cuatro en vertical.

::grafico{f="abs(6-2*x);4" xmin=-0.3 xmax=6.3 ymin=-1 ymax=7 punti="1,4,pieno;3,0,pieno,V;5,4,pieno" titolo="El factor $2$ transforma una distancia horizontal de $2$ en una ordenada de $4$"}

:::

## Ecuaciones con valor absoluto

:::teorema{#equazioni titolo="Dos posibilidades para la distancia"}
Sea $f$ una función definida para los valores de $x$ que se estudian. Para $r>0$, la ecuación $|f(x)|=r$ equivale a $f(x)=r$ o $f(x)=-r$. Si $r=0$, queda una única condición, $f(x)=0$. Si $r<0$, no hay soluciones porque el valor absoluto siempre es no negativo.

Si el segundo miembro es una expresión $g(x)$, su signo depende de $x$. Por ello, se trabaja en el dominio común con la restricción $g(x)\geq0$ y se resuelven las dos ecuaciones $f(x)=g(x)$ y $f(x)=-g(x)$. Solo se conservan las raíces que pertenecen al dominio y cumplen la restricción.
:::

:::esempio{titolo="Un segundo miembro que cambia de signo"}
En $|2x-3|=x$, el miembro de la derecha es no negativo para $x\geq0$. En el primer caso, $2x-3=x$, de donde $x=3$. En el segundo, $2x-3=-x$, de modo que $3x=3$ y $x=1$. Los dos candidatos cumplen $x\geq0$ y, en efecto, $|6-3|=3$ y $|2-3|=1$.

::grafico{f="abs(2*x-3);x" xmin=-1 xmax=4.5 ymin=-1 ymax=6 punti="1,1,pieno;3,3,pieno" titolo="Las dos intersecciones dan las soluciones de $|2x-3|=x$"}

:::

:::esempio{titolo="¿Cuántas intersecciones hay según el valor del parámetro?"}
Consideremos $|x-1|=k+2$ con $k$ real. En la gráfica se buscan los puntos de corte de la curva $y=|x-1|$ con la recta horizontal $y=k+2$. La altura mínima de la curva es $0$ y se alcanza en $x=1$. El valor del parámetro que sitúa la recta a esa altura es $k=-2$.

- Para $k<-2$, la recta queda por debajo del vértice, por lo que no hay intersecciones.
- Para $k=-2$, la recta solo pasa por el vértice de la curva y la solución es $x=1$.
- Para $k>-2$, la recta corta ambas ramas. Al resolver $x-1=k+2$ o $x-1=-(k+2)$ se obtienen $x=k+3$ y $x=-k-1$.

Por ejemplo, para $k=0$ se obtiene la altura $2$ y las soluciones $-1$ y $3$. La gráfica muestra por qué el número de soluciones depende de la altura y por qué las dos abscisas coinciden en el caso límite.

::grafico{f="abs(x-1);2;-1" xmin=-3 xmax=5 ymin=-2 ymax=5 punti="-1,2,pieno;1,0,pieno;3,2,pieno" titolo="A la altura $2$ hay dos intersecciones, a la altura $0$ solo se encuentra el vértice y a la altura $-1$ no hay ninguna"}

:::

:::esempio{titolo="El único punto de la recta que equidista de los extremos es el punto medio"}
En $|x+2|=|x-6|$ se buscan los puntos equidistantes de $-2$ y de $6$. Su punto medio es $2$. Para comprobar que es la única solución, se pueden elevar al cuadrado ambos miembros, puesto que los dos son no negativos.

$$
\begin{aligned}
(x+2)^2&=(x-6)^2\\[4pt]
x^2+4x+4&=x^2-12x+36\\[4pt]
16x&=32\\[4pt]
x&=2.
\end{aligned}
$$

Los dos polinomios tienen el mismo término en $x^2$, que se cancela. Al sustituir se obtiene $|2+2|=|2-6|=4$. Las dos curvas son simétricas respecto a la vertical que pasa por el punto medio. Por ejemplo, en $x=0$ las distancias son $2$ y $6$, mientras que en $x=4$ son $6$ y $2$.

::grafico{f="abs(x+2);abs(x-6)" xmin=-4 xmax=8 ymin=-1 ymax=8 punti="-2,0,pieno;6,0,pieno;2,4,pieno,P" titolo="Las distancias a $-2$ y a $6$ son iguales en $x=2$"}

:::

## Distancias inferiores a un umbral

:::teorema{#interne titolo="Distancia menor que un radio"}
Para $r>0$, la condición $|f(x)|<r$ equivale a $-r<f(x)<r$. El número $f(x)$ debe estar a la vez a la derecha de $-r$ y a la izquierda de $r$. Con $|f(x)|\leq r$, las dos desigualdades dejan de ser estrictas y se admiten los extremos. Para $r=0$, la desigualdad estricta es imposible, mientras que la no estricta solo admite los ceros de $f$. Para $r<0$, ambas desigualdades son imposibles.
:::

:::esempio{titolo="Signo del coeficiente de la incógnita"}
En $|5-2x|<3$, la doble desigualdad es $-3<5-2x<3$. Al restar $5$ se obtiene $-8<-2x<-2$. Al dividir entre $-2$ se invierte el sentido de las dos desigualdades y queda $4>x>1$. El conjunto de soluciones es $(1,4)$. En el punto $x=4$ se obtiene $|5-8|=3$, por lo que queda excluido. El punto $x=2$ es interior y da $|5-4|=1<3$.
:::

::::teorema{#modulo-minore-variabile titolo="Un límite que depende de la incógnita"}
Sean $f$ y $g$ dos funciones definidas en un mismo punto. La condición $|f(x)|\leq g(x)$ equivale a que se cumplan simultáneamente las dos desigualdades $-g(x)\leq f(x)$ y $f(x)\leq g(x)$. Si la desigualdad de partida es estricta, las otras dos también deben serlo. Estos dos límites ya obligan a que $g(x)$ sea no negativo en el primer caso y positivo en el segundo.

:::dimostrazione
Si $|f(x)|\leq g(x)$, tanto $f(x)$ como $-f(x)$ son menores o iguales que $g(x)$, porque el valor absoluto es el mayor de los dos. Al multiplicar $-f(x)\leq g(x)$ por $-1$ se obtiene $f(x)\geq-g(x)$. Recíprocamente, de las dos desigualdades se deduce que tanto $f(x)$ como $-f(x)$ son menores o iguales que $g(x)$, por lo que su máximo también lo es. En el caso estricto se aplica el mismo razonamiento con ambas desigualdades estrictas.
:::
::::

:::esempio{titolo="La comparación se reduce a dos condiciones lineales"}
Para $|2x-1|\leq x+2$ se imponen $-x-2\leq2x-1$ y $2x-1\leq x+2$. La primera da $-1\leq3x$, es decir, $x\geq-\dfrac13$. La segunda da $x\leq3$. El resultado es $\left[-\dfrac13,3\right]$. En todo este intervalo el segundo miembro $x+2$ es positivo. En el punto $x=-\dfrac13$, la gráfica del valor absoluto y la recta tienen ordenada $\dfrac53$. En el punto $x=3$ tienen ordenada $5$. Entre estas dos abscisas, la gráfica del valor absoluto queda a la altura de la recta o por debajo de ella, aunque el umbral varíe con $x$.

::grafico{f="abs(2*x-1);x+2" xmin=-2 xmax=4.5 ymin=-1 ymax=8 punti="-0.3333333333,1.6666666667,pieno;3,5,pieno" titolo="El umbral aumenta con $x$ y su recta corta las dos ramas de la gráfica del valor absoluto"}

:::

:::esempio{titolo="Dos tolerancias para una misma medida"}
Una pieza cuya longitud en milímetros es $x$ supera el primer control si esa longitud dista como máximo $2$ de $50$. El segundo control exige que la desviación sea estrictamente menor que $2$ respecto a $51$. Las condiciones son $|x-50|\leq2$ y $|x-51|<2$. La primera da $[48,52]$. La segunda da $(49,53)$. Para superar ambos controles se toma la intersección, de modo que $x\in(49,52]$.

El valor $49$ supera el primer control porque la desviación es $1$. En el segundo la desviación es $2$, por lo que $49$ queda excluido. En $52$, la desviación respecto al primer centro es $2$ y respecto al segundo es $1$, ambas admisibles. Si bastara con superar al menos uno de los controles, se tomaría la unión $[48,53)$. Así, los extremos que se conservan dependen del requisito.
:::

## Distancias superiores a un umbral

:::teorema{#esterne titolo="Distancia mayor que un radio"}
Para $r>0$, la condición $|f(x)|>r$ equivale a $f(x)<-r$ o $f(x)>r$. Los valores admitidos de la expresión interior forman dos semirrectas en la recta real, por lo que se usa una unión. Para $|f(x)|\geq r$ se añaden los valores en los que $f(x)=-r$ o $f(x)=r$. Si $r=0$, la desigualdad $|f(x)|>0$ excluye los ceros de $f$, mientras que $|f(x)|\geq0$ se cumple en todo el dominio. Si $r<0$, ambas desigualdades se cumplen en todo el dominio.
:::

:::esempio{titolo="Un umbral que da lugar a dos intervalos"}
La inecuación $|x+1|\geq2$ pide hallar los puntos que distan al menos $2$ de $-1$. La primera rama corresponde a $x+1\leq-2$, de donde $x\leq-3$. La segunda corresponde a $x+1\geq2$, de donde $x\geq1$. La gráfica de la distancia y la recta $y=2$ se cortan en $x=-3$ y $x=1$. La solución es la unión $(-\infty,-3]\cup[1,+\infty)$.

::grafico{f="abs(x+1);2" xmin=-5 xmax=3 ymin=-1 ymax=5 punti="-3,2,pieno;1,2,pieno" titolo="La distancia es mayor o igual que $2$ a la izquierda de $-3$ o a la derecha de $1$, incluidos los extremos"}

:::

:::esempio{titolo="El exterior de un intervalo y un punto adicional"}
En $|x^2-9|\geq9$ se pide que el cuadrado difiera de $9$ en al menos $9$. El primer caso es $x^2-9\leq-9$. Al sumar $9$ se obtiene $x^2\leq0$, lo que da un único valor, $x=0$. El otro caso es $x^2-9\geq9$, que equivale a $x^2\geq18$. Como $\sqrt{18}=3\sqrt2$, se obtienen las semirrectas definidas por $x\leq-3\sqrt2$ y $x\geq3\sqrt2$. La solución es la unión de estas semirrectas con el punto $0$. En $x=1$, el valor absoluto es $8$, lo que explica por qué el punto central queda separado de la rama derecha. Por la simetría del cuadrado, ocurre lo mismo a la izquierda.

::grafico{f="abs(x^2-9);9" xmin=-5.2 xmax=5.2 ymin=-1 ymax=18 punti="-4.2426406871,9,pieno;0,9,pieno;4.2426406871,9,pieno" titolo="La altura $9$ también se alcanza en $x=0$, que es una solución aislada"}

:::

## Radicales y dominio

:::definizione{#radicali titolo="Raíz cuadrada real"}
Para $u\geq0$, $\sqrt u$ es el único número real no negativo cuyo cuadrado vale $u$. El número $u$ se llama **radicando**. Por ejemplo, $\sqrt9=3$, porque $3\geq0$ y $3^2=9$. Por la misma definición, $\sqrt{x^2}=|x|$. En particular, si $x=-4$, entonces $\sqrt{x^2}=4$.

Una raíz de índice par exige que el radicando sea mayor o igual que cero. Una raíz de índice impar, como $\sqrt[3]{x}$, también está definida para $x<0$. Si aparece un denominador, hay que exigir además que sea distinto de cero. En $\dfrac1{\sqrt{x-2}}$ esto significa que $x-2>0$.
:::

:::esempio{titolo="Dos condiciones de existencia"}
En la expresión $\dfrac{\sqrt{x+2}}{\sqrt{5-x}}$, el numerador existe para $x+2\geq0$. El denominador debe existir y ser positivo, por lo que $5-x>0$. Las dos condiciones exigen, respectivamente, $x\geq-2$ y $x<5$. El dominio es $[-2,5)$. En $-2$, el numerador vale cero y el cociente está definido. En $5$ se anula el denominador, por lo que el cociente no está definido.
:::

:::esempio{titolo="Un cociente dentro de la raíz"}
Para hallar el dominio de $\sqrt{\dfrac{x-1}{x+2}}$, se exige que el cociente esté definido y sea no negativo. Su denominador vale cero en $-2$ y su numerador vale cero en $1$. Estos dos puntos dividen la recta en tres intervalos. Para $x<-2$, tanto $x-1$ como $x+2$ son negativos, por lo que el cociente es positivo. Para $-2<x<1$, el numerador es negativo y el denominador positivo. Para $x>1$, ambos son positivos. En $x=1$, el cociente vale cero y se admite. Se obtiene así $(-\infty,-2)\cup[1,+\infty)$.

Si la raíz estuviera a su vez en el denominador, el radicando tendría que ser estrictamente positivo y se excluiría también $1$. Por ejemplo, en $x=0$ el cociente vale $-\dfrac12$ y ninguna de las dos funciones tendría un valor real. En $x=1$, en cambio, la función que solo contiene la raíz vale cero y la fracción que tiene esa raíz en el denominador sigue sin estar definida.

::grafico{f="sqrt((x-1)/(x+2))" xmin=-6 xmax=6 ymin=-0.5 ymax=4 asintoti="x=-2" punti="1,0,pieno" titolo="La rama derecha empieza en el punto $x=1$, donde el radicando vale cero"}

:::

## Ecuaciones con una raíz

::::teorema{#irrazionali titolo="Cuándo se obtiene una ecuación equivalente al elevar al cuadrado"}
Sean $f$ y $g$ expresiones reales definidas en el dominio común que se estudia. La ecuación $\sqrt{f(x)}=g(x)$ equivale al sistema

$$
\begin{cases}
g(x)\geq0,\\
f(x)=g(x)^2.
\end{cases}
$$

:::dimostrazione
Si se cumple la igualdad, el segundo miembro es no negativo porque es igual a una raíz cuadrada. Al elevar al cuadrado se obtiene $f(x)=g(x)^2$. En sentido inverso, si $f(x)=g(x)^2$, entonces $f(x)\geq0$ y la raíz existe. Como $g(x)\geq0$, $g(x)$ es el número no negativo cuyo cuadrado vale $f(x)$. Por tanto, es precisamente $\sqrt{f(x)}$.
:::
::::

:::esempio{titolo="Un candidato que aparece al elevar al cuadrado y no es solución"}
En la ecuación $\sqrt{x+2}=x$ se necesita que $x\geq0$. Al elevar al cuadrado se obtiene $x^2-x-2=(x-2)(x+1)=0$. Los candidatos son $2$ y $-1$. En $-1$ el radicando es positivo, pero los miembros de la ecuación inicial valen $1$ y $-1$. Para $x=2$, ambos valen $2$, por lo que la solución es $\{2\}$.

::grafico{f="sqrt(x+2);x" xmin=-3 xmax=4 ymin=-2 ymax=4 punti="2,2,pieno;-1,1,pieno;-1,-1,pieno" segmenti="-1,-1,-1,1" titolo="En $x=-1$, los cuadrados coinciden, pero las ordenadas son opuestas"}

:::

:::esempio{titolo="Dos radicales y el signo antes de elevar al cuadrado"}
Resolvamos $\sqrt{x+4}=2-\sqrt x$. Las dos raíces existen para $x\geq0$. Además, el miembro de la derecha debe ser no negativo, así que $\sqrt x\leq2$ y la restricción se convierte en $0\leq x\leq4$. En este intervalo se puede elevar al cuadrado.

$$
\begin{aligned}
x+4&=(2-\sqrt x)^2\\[4pt]
&=4-4\sqrt x+x,\\[4pt]
4\sqrt x&=0,\\[4pt]
x&=0.
\end{aligned}
$$

Para $x=0$, los dos miembros iniciales valen $2$. Para todo $x>0$ del dominio, $\sqrt{x+4}>2$ y $2-\sqrt x<2$. Por tanto, las dos curvas se alejan de la altura común en cuanto nos desplazamos a la derecha de $0$. El punto $(0,2)$ es la única intersección.

::grafico{f="sqrt(x+4)+0*sqrt(x);2-sqrt(x)" legenda="y=\sqrt{x+4};y=2-\sqrt{x}" xmin=-0.8 xmax=6 ymin=-1 ymax=4 punti="0,2,pieno" titolo="Las dos curvas solo tienen la misma ordenada en el extremo $x=0$"}

:::

::::teorema{#uguaglianza-di-radici titolo="Dos raíces cuadradas en la misma ecuación"}
Sean $f$ y $g$ dos funciones definidas en un conjunto $D$. La ecuación $\sqrt{f(x)}=\sqrt{g(x)}$ equivale a $f(x)=g(x)$ exactamente para los valores en que ambos radicandos son no negativos. Sigue siendo necesario comprobar el dominio incluso cuando, tras los cálculos, los radicandos resultan iguales.

:::dimostrazione
Si las raíces son iguales, están definidas y ambas son no negativas. Al elevarlas al cuadrado se recuperan, respectivamente, $f(x)$ y $g(x)$, de donde se deduce la igualdad de los radicandos. Recíprocamente, si los radicandos son iguales y no negativos, por definición tienen la misma raíz cuadrada. Los dos sentidos de la demostración establecen la equivalencia en el dominio común.
:::
::::

:::esempio{titolo="El candidato común puede quedar fuera del dominio"}
Consideremos $\sqrt{x+1}=\sqrt{2x-1}$. El dominio común es $x\geq\dfrac12$. Al igualar los radicandos se obtiene $x+1=2x-1$, de donde $x=2$. El candidato pertenece al dominio y da $\sqrt3$ en ambos miembros.

Si, en cambio, se comparan $\sqrt{x-5}$ y $\sqrt{2x-6}$, el dominio común es $x\geq5$. La igualdad de los radicandos lleva a $x-5=2x-6$, de donde $x=1$. En esa abscisa ambos radicandos valen $-4$, por lo que ninguna de las dos raíces es real. Las dos gráficas existen a partir de $5$ y la segunda queda por encima de la primera, ya que $2x-6-(x-5)=x-1>0$ en ese tramo.

::grafico{f="sqrt(x-5);sqrt(2*x-6)" xmin=0 xmax=10 ymin=-1 ymax=4 punti="5,0,pieno;3,0,pieno;5,2,pieno" titolo="Donde existen ambas raíces, sus gráficas tienen ordenadas distintas"}

:::

:::esempio{titolo="Diferencia de dos raíces y suma conjugada"}
En $\sqrt{x+16}-\sqrt x=2$, ambas raíces existen para $x\geq0$. Llamemos $u=\sqrt{x+16}$ y $v=\sqrt x$. A partir de la condición $u-v=2$ se puede deducir también la suma. En efecto, la diferencia de los cuadrados vale $16$, independientemente de la abscisa.

$$
\begin{aligned}
u^2-v^2&=(x+16)-x=16,\\[4pt]
(u-v)(u+v)&=16,\\[4pt]
u+v&=8.
\end{aligned}
$$

Se puede dividir entre $u-v$ porque, en cualquier solución, vale $2$. Al restar $u-v=2$ de $u+v=8$ se obtiene $2v=6$, de donde $\sqrt x=3$ y $x=9$. La comprobación en la ecuación original da $\sqrt{25}-\sqrt9=5-3=2$. En este caso basta con resolver un sistema lineal cuyas incógnitas son las dos raíces. La comprobación final confirma que los valores $u=5$ y $v=3$ proceden efectivamente de un mismo valor de $x$.
:::

## Inecuaciones con una raíz

:::teorema{#confronti titolo="Comparación de cantidades no negativas"}
La función cuadrado es estrictamente creciente en el conjunto de los números no negativos. En efecto, para $v>u\geq0$ se cumple $v^2-u^2=(v-u)(v+u)>0$. Si los dos miembros de una inecuación son no negativos, al elevarlos al cuadrado se conserva el sentido de la desigualdad.

Supongamos que $c\geq0$. Entonces $\sqrt{f(x)}\leq c$ equivale a $0\leq f(x)\leq c^2$. La primera desigualdad determina el dominio y la segunda impone la comparación. Si se sustituye $c$ por $g(x)$, cuando $g(x)<0$ la desigualdad $\sqrt{f(x)}\leq g(x)$ es imposible. En ese mismo caso, la desigualdad $\sqrt{f(x)}>g(x)$ se cumple automáticamente donde esté definida la raíz. Para $g(x)\geq0$ se comparan los cuadrados y se mantiene la condición de existencia.
:::

:::esempio{titolo="La recta corta el eje"}
Para $\sqrt{x+2}>x$, el dominio es $x\geq-2$. En $[-2,0)$ el miembro de la izquierda es no negativo y el de la derecha es negativo, de modo que se cumple la desigualdad. Para $x\geq0$ se puede elevar al cuadrado y se obtiene

$$
\begin{aligned}
x+2>x^2&\iff (x-2)(x+1)<0 \\[4pt]
&\iff -1<x<2.
\end{aligned}
$$

Al intersecar la solución del segundo caso con $x\geq0$ se obtiene $[0,2)$. Al unir los dos casos, la solución es $[-2,2)$. Se incluye $-2$ porque $0>-2$, mientras que $2$ se excluye porque las ordenadas son iguales.
:::

:::esempio{titolo="Un umbral entre cero y uno"}
Para $\sqrt{x}\leq x$, el dominio es $[0,+\infty)$. El segundo miembro también es no negativo, así que al elevar al cuadrado se obtiene una inecuación equivalente. Resulta $x\leq x^2$, es decir, $x(x-1)\geq0$. El producto es positivo para $x<0$ o para $x>1$. Vale cero en $0$ y en $1$. Al tomar la intersección con el dominio se obtiene $\{0\}\cup[1,+\infty)$. El punto $0$ queda aislado en el conjunto de soluciones, porque entre $0$ y $1$ la raíz es mayor que su radicando. Por ejemplo, en $x=\dfrac14$ el primer miembro vale $\dfrac12$, que es mayor que $\dfrac14$. En $x=4$, en cambio, la raíz vale $2$ y se cumple la desigualdad.

::grafico{f="sqrt(x);x" xmin=-0.5 xmax=4 ymin=-0.5 ymax=4 punti="0,0,pieno;1,1,pieno;0.25,0.5,pieno" titolo="La gráfica de la raíz y la recta se cortan en $0$ y en $1$"}

:::

## Expresiones definidas a trozos

:::esempio{#tratti titolo="Una suma de distancias"}
En $|x-1|+|x-4|$ se suman las distancias de $x$ a $1$ y a $4$. En el tramo $1\leq x\leq4$, esas dos distancias cubren el segmento que va de $1$ a $4$, por lo que la suma siempre vale $3$. A la izquierda de $1$ los dos argumentos son negativos y la suma vale $5-2x$. A la derecha de $4$ los argumentos son positivos y la suma vale $2x-5$.

Al resolver $|x-1|+|x-4|=5$, en el primer tramo se obtiene $5-2x=5$, de donde $x=0$. El tramo central está a la altura $3$ y no contiene soluciones. En el tercero se obtiene $2x-5=5$, de donde $x=5$. Los candidatos $0$ y $5$ pertenecen a los tramos en los que se han calculado. En cambio, con el umbral $3$, todos los puntos del intervalo $[1,4]$ serían soluciones.

::grafico{f="abs(x-1)+abs(x-4);5" xmin=-2 xmax=7 ymin=-1 ymax=9 punti="0,5,pieno;1,3,pieno;4,3,pieno;5,5,pieno" titolo="La suma de las distancias es constante entre $1$ y $4$"}

:::

:::osservazione
Si dos valores absolutos cambian de expresión en puntos distintos, se divide la recta por los ceros de todos los argumentos. A cada tramo le corresponde una fórmula válida en ese tramo. Tras resolver la ecuación o la inecuación de cada tramo, se toma la intersección de la solución con el propio tramo antes de unir los resultados. Esta comprobación evita que una fórmula utilizada fuera de su intervalo introduzca soluciones extrañas.
:::

:::esempio{titolo="Dos distancias con pesos distintos"}
Consideremos $F(x)=|x|+2|x-3|$. La expresión cambia donde se anulan los argumentos, es decir, en $0$ y en $3$. Para $x<0$, la fórmula es $-x+2(3-x)=6-3x$. Para $0\leq x\leq3$, es $x+2(3-x)=6-x$. Para $x>3$, pasa a ser $x+2(x-3)=3x-6$. En $x=0$ las dos primeras fórmulas dan $6$, mientras que en $x=3$ las dos últimas dan $3$. En los dos tramos a la izquierda de $3$ el valor disminuye. En el tramo de la derecha aumenta. El mínimo es, por tanto, $F(3)=3$ y se alcanza cuando se anula la distancia que tiene el doble de peso.

Al resolver $F(x)\leq5$, el primer tramo no aporta soluciones porque $6-3x>6$ para $x<0$. En el tramo central se necesita que $6-x\leq5$, de donde $x\geq1$ dentro de $[0,3]$. En el tramo derecho, $3x-6\leq5$ da $x\leq\dfrac{11}{3}$ en el tramo definido por $x>3$. Al unir los tramos que cumplen la condición se obtiene $\left[1,\dfrac{11}{3}\right]$. Al comprobar el extremo izquierdo se obtiene $1+2\cdot2=5$. En el extremo derecho el valor es $3\cdot\dfrac{11}{3}-6=5$. Ambos extremos están incluidos.

::grafico{f="abs(x)+2*abs(x-3);5" xmin=-1.5 xmax=5 ymin=-1 ymax=10 punti="0,6,pieno;1,5,pieno;3,3,pieno;3.6666666667,5,pieno" titolo="La suma ponderada de las dos distancias alcanza su mínimo en $x=3$ y queda por debajo del umbral entre los dos puntos de corte"}

:::
