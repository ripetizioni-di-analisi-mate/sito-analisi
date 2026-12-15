---
titolo: "Números reales y radicales"
sommario: "Raíces reales, dominios, extracción de factores, racionalización y exponentes racionales con comprobaciones exactas y comparación de signos."
---

## Números racionales e irracionales

:::definizione{#reali titolo="Racionales e irracionales"}
Un número es **racional** si se puede escribir como una fracción $\dfrac pq$, donde $p$ y $q$ son números enteros y $q\ne0$. Por ejemplo, $\dfrac38$ es racional y, al efectuar la división $3:8$, se obtiene su expresión decimal $0{,}375$. La expresión decimal de un número racional es finita, como $0{,}375$, o **periódica**, es decir, tiene un grupo de cifras que se repite indefinidamente, como $\dfrac13=0{,}333\ldots$

Los **números reales** son todos los números que tienen una expresión decimal, finita o infinita. Los reales que no son racionales se llaman **irracionales**. Su expresión decimal es infinita y no periódica.

Un **radical** es una expresión como $\sqrt2$, formada por el signo de la raíz y el número que se escribe debajo, llamado **radicando**. La **raíz cuadrada** $\sqrt a$ de un número $a\ge0$ (el símbolo $\ge$ se lee «mayor o igual que») es el número positivo o nulo que elevado al cuadrado da $a$. Por ejemplo, $\sqrt9=3$, porque $3\ge0$ y $3^2=9$.

La diagonal de un cuadrado de lado $1$ mide $\sqrt2$. En efecto, la diagonal divide el cuadrado en dos triángulos rectángulos cuyos catetos miden $1$. Por el teorema de Pitágoras, el cuadrado de la diagonal es $1^2+1^2=2$, por lo que la diagonal es el número positivo cuyo cuadrado es $2$. Su medida exacta es el radical $\sqrt2$. Los números $1{,}41$ y $1{,}42$ son, respectivamente, una aproximación por defecto y otra por exceso de esa medida, ya que
$$
1{,}41^2=1{,}9881<2,\qquad 1{,}42^2=2{,}0164>2.
$$
De estos cuadrados se deduce que $1{,}41<\sqrt2<1{,}42$, porque, entre dos números no negativos, el que tiene el cuadrado menor es también el menor. Esta propiedad se demuestra en la última sección del capítulo.

::struttura{linee="0,0 2,0 2,2 0,2 0,0;0,0 2,2" riferimento=0 etichette="1,-0.33,1;-0.32,1,1;1.07,1.42,√2" titolo="La diagonal de un cuadrado de lado unidad tiene longitud $\sqrt2$"}
:::

::::teorema{titolo="Raíces cuadradas de números enteros"}
Un entero es un **cuadrado perfecto** si es el cuadrado de un entero, como $0$, $1$, $4$, $9$, $16$, $25$.

Para un entero $m\ge0$, la raíz $\sqrt m$ es racional si y solo si $m$ es un cuadrado perfecto. «Si y solo si» significa que las dos afirmaciones son ambas verdaderas o ambas falsas. Por ejemplo, $\sqrt{25}=5$ es racional, mientras que $\sqrt2$, $\sqrt3$ y $\sqrt5$ son irracionales.
:::dimostrazione
Supongamos que $\sqrt m$ es racional. Entonces se puede escribir $\sqrt m=\dfrac pq$ con $q>0$ y con la fracción reducida a su **forma irreducible**, es decir, sin que $p$ y $q$ tengan divisores comunes mayores que $1$. Dos enteros con esta propiedad se llaman **primos entre sí**.

Al elevar al cuadrado se obtiene $m=\dfrac{p^2}{q^2}$, de donde se deduce $p^2=mq^2$. Por tanto, $q^2$ divide a $p^2$.

Si el numerador es cero, la fracción irreducible ya tiene denominador uno. En otro caso, los factores primos de un cuadrado son los mismos que los de su base. Como $p$ y $q$ no tienen factores primos comunes, $p^2$ y $q^2$ tampoco los tienen. El único número positivo que divide a $p^2$ sin tener factores primos comunes con $p^2$ es $1$, por lo que $q^2=1$ y $q=1$. Se deduce que $m=p^2$, es decir, $m$ es un cuadrado perfecto.

Recíprocamente, si $m=p^2$ para un entero $p$, entonces $\sqrt m$ es el número no negativo de entre $p$ y $-p$. Este entero es racional.
:::
::::

:::esempio{titolo="Cómo varía la racionalidad al operar"}
La raíz $\sqrt2$ es irracional por el teorema anterior, porque $2$ no es un cuadrado perfecto. De este hecho se deducen otros casos.

- El número $3\sqrt2$ es irracional. Si fuera igual a un número racional $r$, entonces $\sqrt2=\dfrac r3$ sería racional, porque el cociente de dos racionales es racional si el divisor es distinto de cero.
- El producto de dos irracionales puede ser racional. Por ejemplo, $\sqrt8=2\sqrt2$ es irracional y $\sqrt2\cdot\sqrt8=\sqrt{16}=4$.
- La suma de dos irracionales también puede ser racional. En efecto, $\sqrt2+(5-\sqrt2)=5$. El segundo **sumando** (término de la suma), $5-\sqrt2$, es irracional. Si fuera igual a un racional $r$, entonces $\sqrt2=5-r$ sería racional, porque la diferencia de dos racionales es racional, lo que contradice la demostración anterior.
:::

## Raíces de índice par e impar

:::definizione{#definizione titolo="El valor del radical real"}
El **índice** de una raíz es el número entero $n\ge2$ que se escribe en pequeño sobre el signo de la raíz, como el $3$ de $\sqrt[3]8$. Cuando el índice es $2$, se omite, por lo que $\sqrt a$ indica la raíz cuadrada.

Si $n$ es par y $a\ge0$, el símbolo $\sqrt[n]{a}$ indica el único número no negativo $r$ que cumple $r^n=a$. Se llama también **raíz principal**. Por ejemplo, $\sqrt[4]{16}=2$, porque $2\ge0$ y $2^4=16$. También se cumple $(-2)^4=16$, pero la raíz principal es el valor no negativo $2$. Para $a<0$, la raíz de índice par no es un número real, porque una potencia de base real y exponente par siempre es mayor o igual que cero, como en $(-3)^2=9$.

Si $n$ es impar, $\sqrt[n]{a}$ es el único número real $r$ que cumple $r^n=a$ y está definida para todo número real $a$. El resultado tiene el mismo signo que $a$, porque una potencia de exponente impar conserva el signo de la base. Por ejemplo, $\sqrt[3]{-8}=-2$, porque $(-2)^3=(-2)\cdot(-2)\cdot(-2)=-8$. La raíz de cero vale cero tanto si el índice es par como si es impar.
:::

:::esempio{titolo="Una raíz y las soluciones de una ecuación"}
La ecuación $u^2=4$ tiene dos soluciones, $-2$ y $2$, porque $(-2)^2=4$ y $2^2=4$. En cambio, la raíz $\sqrt4$ es un solo número, $2$, es decir, la solución no negativa.

En la gráfica de $y=x^2$, las dos soluciones son las **abscisas** (coordenadas $x$) de los puntos $A=(-2,4)$ y $B=(2,4)$, que tienen la misma **ordenada** (coordenada $y$), igual a $4$. La gráfica de $y=\sqrt x$ contiene el punto $C=(4,2)$, porque $\sqrt4=2$. Al intercambiar las coordenadas de $B$ se obtiene $C$, de modo que en la figura $B$ y $C$ son simétricos respecto de la recta $y=x$. Del mismo modo, la gráfica de la raíz es la simétrica, respecto de esa recta, de la rama de la parábola que cumple $x\ge0$. Por eso la raíz da un único valor.

::grafico{f="x^2;sqrt(x);x" xmin=-2.6 xmax=4.8 ymin=-0.65 ymax=5.3 punti="-2,4,pieno,A;2,4,pieno,B;4,2,pieno,C" legenda="y=x^2;y=\sqrt{x};y=x" titolo="Al valor $4$ le corresponde la raíz cuadrada $2$"}
:::

## Condiciones de existencia

:::osservazione{#dominio titolo="Qué expresiones deben estar definidas"}
El **dominio** de una expresión que contiene una letra $x$ es el conjunto de los números reales que, al sustituir a $x$, dan como resultado un número real. Las condiciones que lo determinan se llaman **condiciones de existencia**.

- Un radical de índice par exige que el radicando esté definido y sea mayor o igual que cero.
- Si ese radical constituye todo el denominador de una fracción, su valor debe ser además distinto de cero, porque la división entre cero no está definida. Una raíz de índice par solo vale cero cuando el radicando es cero, por lo que la condición pasa a ser que el radicando sea estrictamente positivo ($>0$).
- Un radical de índice impar no exige que el radicando tenga un signo concreto, pero este sí debe estar definido.

La raíz $\sqrt{2x-6}$ existe cuando el radicando es no negativo.
$$
2x-6\ge0\iff 2x\ge6\iff x\ge3.
$$
El símbolo $\iff$ se lee «equivale a». Primero se suma $6$ a ambos miembros y después se dividen los dos entre $2$, que es positivo. En $x=3$ la raíz vale $\sqrt0=0$. El inverso $\dfrac1{\sqrt{2x-6}}$ tiene la raíz en el denominador, por lo que exige $2x-6>0$, es decir, $x>3$. En forma de intervalo, los dos dominios se escriben $[3,+\infty)$ y $(3,+\infty)$. El símbolo $[$ indica que el extremo $3$ está incluido, el símbolo $($ indica que está excluido y $+\infty$ (más infinito) indica que el intervalo se prolonga indefinidamente hacia la derecha.

En la figura, el punto $A=(3,0)$ pertenece a la gráfica de la raíz. La recta vertical discontinua $x=3$ indica el valor excluido del dominio del inverso. El punto $B=\left(\dfrac72,1\right)$ pertenece a ambas gráficas, porque para $x=\dfrac72$ el radicando vale $7-6=1$ y, por tanto, la raíz y su inverso valen $1$.

::grafico{f="sqrt(2*x-6);1/sqrt(2*x-6)" xmin=-0.6 xmax=7.4 ymin=-0.6 ymax=3.6 punti="3,0,pieno,A;3.5,1,pieno,B" asintoti="x=3" legenda="y=\sqrt{2x-6};y=\dfrac1{\sqrt{2x-6}}" titolo="La raíz admite $x=3$ y su inverso excluye ese valor"}
:::

:::esempio{titolo="Un cociente dentro del radical"}
En $\sqrt{\dfrac{x-1}{x+2}}$, el cociente debe estar definido y ser mayor o igual que cero. El denominador $x+2$ se anula en $-2$, por lo que se excluye $x=-2$. El numerador $x-1$ se anula en $1$, donde el denominador vale $3$ y el cociente vale cero. Los números $-2$ y $1$ dividen la recta en tres intervalos. En cada uno se determina el signo de los dos factores. El cociente es positivo si los factores tienen el mismo signo y negativo si tienen signos opuestos.

| Intervalo | $x-1$ | $x+2$ | Cociente |
| --- | --- | --- | --- |
| $x<-2$ | $-$ | $-$ | $+$ |
| $-2<x<1$ | $-$ | $+$ | $-$ |
| $x>1$ | $+$ | $+$ | $+$ |

El dominio es $(-\infty,-2)\cup[1,+\infty)$. El símbolo $-\infty$ (menos infinito) indica que el primer intervalo se prolonga indefinidamente hacia la izquierda y el símbolo $\cup$ (unión) indica que se toman los números de ambos intervalos en conjunto. El valor $-2$ queda excluido y $1$ está admitido. Por ejemplo, $x=-3$ pertenece a la rama de la izquierda y da el punto $(-3,2)$ de la figura.
$$
\frac{-3-1}{-3+2}=\frac{-4}{-1}=4,\qquad\sqrt4=2.
$$
La recta vertical discontinua indica el valor excluido $-2$. Para valores de $x$ muy grandes o muy negativos, el cociente se aproxima a $1$ y la gráfica se aproxima a la recta horizontal discontinua $y=1$.

::grafico{f="sqrt((x-1)/(x+2))" xmin=-7 xmax=7 ymin=-0.5 ymax=3.2 punti="-3,2;1,0,pieno,A" asintoti="x=-2;y=1" legenda="y=\sqrt{\dfrac{x-1}{x+2}}" titolo="La raíz está definida a la izquierda de $-2$ y a partir de $1$"}
:::

:::esempio{titolo="Restricciones de dos raíces anidadas"}
En la expresión $\sqrt{2-\sqrt x}$, una raíz está contenida en la otra.

- La raíz interior $\sqrt x$ exige $x\ge0$.
- La raíz exterior exige $2-\sqrt x\ge0$, es decir, $\sqrt x\le2$.

Para $x\ge0$, los dos miembros de $\sqrt x\le2$ son no negativos. Entre números no negativos, elevar al cuadrado conserva el orden, por lo que $\sqrt x\le2$ equivale a $x\le4$. Las dos condiciones deben cumplirse a la vez.
$$
\begin{cases}
x\ge0\\
x\le4
\end{cases}
$$
Por tanto, el dominio es el intervalo $[0,4]$, con ambos extremos incluidos. En $x=4$ la raíz interior vale $2$ y la exterior vale $\sqrt{2-2}=0$.
:::

:::osservazione{titolo="El denominador puede contener varios términos"}
Cuando el denominador es una suma o una diferencia, la comprobación se hace en dos pasos. Primero se comprueba que exista cada radical y después que el denominador completo sea distinto de cero.

- En $\dfrac1{\sqrt x+1}$, la raíz exige $x\ge0$. El denominador $\sqrt x+1$ siempre es mayor o igual que $1$, por lo que no se anula. También se admite $x=0$, porque en ese punto el denominador vale $1$.
- En $\dfrac1{\sqrt x-1}$, la raíz vuelve a exigir $x\ge0$. El denominador se anula cuando $\sqrt x=1$, es decir, para $x=1$. Por tanto, se excluye $x=1$, donde la raíz existe pero la diferencia vale cero.

En el inverso $\dfrac1{\sqrt[3]{x-2}}$, la raíz tiene índice impar, por lo que existe para todo $x$. Basta, pues, con excluir $x=2$, donde el denominador vale $\sqrt[3]0=0$. Por ejemplo, en $x=1$ la raíz del denominador es $\sqrt[3]{-1}=-1$, por lo que el valor del inverso es $-1$.
:::

## Extracción de factores y reducción del índice

::::teorema{#semplificazione titolo="Factores cuadrados y valor absoluto"}
El **valor absoluto** (o **módulo**) $|k|$ de un número $k$ es el propio número sin su signo. Vale $|k|=k$ si $k\ge0$ y $|k|=-k$ si $k<0$. Por ejemplo, $|5|=5$ y $|-5|=5$. En la recta numérica, $|k|$ es la distancia de $k$ a $0$ y $|x-3|$ es la distancia de $x$ a $3$.

Para $a\ge0$ y cualquier número real $k$ (en símbolos, $k\in\mathbb R$, donde $\mathbb R$ indica el conjunto de los números reales) se cumple
$$
\sqrt{k^2a}=|k|\sqrt a.
$$
Sacar de la raíz un factor de esta manera se llama **extracción** del factor. En particular, con $a=1$ se tiene $\sqrt{x^2}=|x|$ para todo número real $x$. Por ejemplo, $\sqrt{(-3)^2}=\sqrt9=3=|-3|$.
:::dimostrazione
Por definición, $\sqrt{k^2a}$ es el único número no negativo cuyo cuadrado es $k^2a$. Comprobemos, pues, dos propiedades del número $|k|\sqrt a$.

- Es no negativo, porque es el producto de dos números no negativos.
- Su cuadrado es $(|k|\sqrt a)^2=|k|^2(\sqrt a)^2=k^2a$, porque $|k|^2=k^2$ y $(\sqrt a)^2=a$.

Por tanto, $|k|\sqrt a$ tiene las dos propiedades que caracterizan a la raíz cuadrada de $k^2a$ y coincide con ella.
:::
::::

:::esempio{titolo="Extracción con distintos coeficientes e índices"}
Para extraer un factor se escribe el radicando como un producto en el que aparece un cuadrado. Como $72=36\cdot2=6^2\cdot2$, se tiene
$$
\sqrt{72}=\sqrt{6^2\cdot2}=6\sqrt2.
$$
Si el factor depende de la letra, fuera de la raíz aparece el valor absoluto.
$$
\sqrt{18x^2}=\sqrt{(3x)^2\cdot2}=|3x|\sqrt2=3|x|\sqrt2.
$$
Para $x=-2$, esta expresión vale $3\cdot2\sqrt2=6\sqrt2$.

El orden de las operaciones implica condiciones distintas.

- En $(\sqrt x)^2$ se calcula primero la raíz, por lo que solo se admite $x\ge0$ y se obtiene $x$.
- En $\sqrt{x^2}$ se calcula primero el cuadrado, que es no negativo para todo $x$. Por tanto, la expresión también está definida para $x=-2$ y en ese punto vale $\sqrt4=2$.

**Reducir el índice** significa escribir un radical con un índice menor. Si el radicando es una potencia de base positiva, se dividen el índice y el exponente de esa potencia entre un divisor común positivo. Por ejemplo, $\sqrt[4]9=\sqrt[4]{3^2}=\sqrt3$, porque $\sqrt3$ es positivo y $(\sqrt3)^4=3^2=9$.

Cuando el radicando contiene una letra, hay que comprobar el cambio de índice mediante la definición. La raíz $\sqrt[3]{|x|}$ es no negativa y su sexta potencia es
$$
\left(\sqrt[3]{|x|}\right)^6=\left(\left(\sqrt[3]{|x|}\right)^3\right)^2=|x|^2=x^2.
$$
Por tanto, $\sqrt[6]{x^2}=\sqrt[3]{|x|}$ para todo número real $x$. El valor absoluto es necesario, porque en el punto $x=-8$ se tiene $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$, mientras que $\sqrt[3]{-8}=-2$. En la figura, estos valores corresponden a los puntos $A=(-8,2)$ y $B=(-8,-2)$. Para $x\ge0$, las dos gráficas coinciden, como ocurre en el punto $(8,2)$.

::grafico{f="cbrt(abs(x));cbrt(x)" xmin=-10 xmax=10 ymin=-2.8 ymax=2.8 punti="-8,2,pieno,A;-8,-2,pieno,B;8,2" legenda="y=\sqrt[6]{x^2};y=\sqrt[3]{x}" titolo="La raíz sexta de $x^2$ sigue siendo no negativa incluso para $x<0$"}
:::

:::attenzione{titolo="Un factor nulo puede dar lugar a un punto aislado"}
El radicando $x^2(x-1)$ es el producto de $x^2$, que siempre es mayor o igual que cero, y de $x-1$. El producto es no negativo en dos casos.

- Para $x\ge1$, porque ambos factores son no negativos.
- Para $x=0$, porque el factor $x^2$ vale cero y, por tanto, el producto vale $0\cdot(-1)=0$.

Al extraer el factor $x^2$ se obtiene la forma $|x|\sqrt{x-1}$, que solo está definida para $x\ge1$ porque contiene $\sqrt{x-1}$. Las dos formas coinciden en ese intervalo, pero la fórmula inicial admite también $x=0$. En la figura corresponde al punto $A=(0,0)$, un **punto aislado**, es decir, separado del resto de la gráfica, que empieza en $B=(1,0)$.

::grafico{f="sqrt(x*x*(x-1))" xmin=-1.5 xmax=4.0 ymin=-0.65 ymax=7.5 punti="0,0,pieno,A;1,0,pieno,B;2,2" legenda="y=\sqrt{x^2(x-1)}" titolo="El dominio también incluye $0$, aunque $x-1$ sea negativo en ese punto"}
:::

## Operaciones con radicales

::::teorema{#operazioni titolo="Productos y cocientes de radicales del mismo índice"}
Para multiplicar dos radicales del mismo índice se multiplican los radicandos, como en $\sqrt3\cdot\sqrt{12}=\sqrt{36}=6$. Si el índice $n$ es par, se supone que $a,b\ge0$. Si es impar, se admiten todos los números reales $a,b$. Entonces
$$
\sqrt[n]{a}\sqrt[n]{b}=\sqrt[n]{ab}.
$$
Si además $b\ne0$, se cumple $\dfrac{\sqrt[n]a}{\sqrt[n]b}=\sqrt[n]{\dfrac ab}$. Por ejemplo, $\dfrac{\sqrt{75}}{\sqrt3}=\sqrt{25}=5$.
:::dimostrazione
Se eleva el producto $\sqrt[n]a\sqrt[n]b$ a la potencia $n$. Por la regla $(xy)^n=x^ny^n$ se obtiene $(\sqrt[n]a)^n(\sqrt[n]b)^n=ab$.

- Si $n$ es par, los dos factores son no negativos, por lo que el producto también es no negativo. El único número no negativo cuya potencia de exponente $n$ es igual a $ab$ es $\sqrt[n]{ab}$, así que el producto coincide con él.
- Si $n$ es impar, existe un único número real cuya potencia de exponente $n$ es igual a $ab$, a saber, $\sqrt[n]{ab}$, por lo que el producto coincide con él.

Para el cociente se procede del mismo modo con la regla $\left(\dfrac xy\right)^n=\dfrac{x^n}{y^n}$, tras comprobar que el denominador sea distinto de cero.
:::
::::

:::esempio{titolo="Agrupación de términos tras la extracción"}
Dos radicales son **semejantes** cuando tienen el mismo índice y el mismo radicando, como $4\sqrt3$ y $-2\sqrt3$. Los números $4$ y $-2$ que los multiplican se llaman **coeficientes**. Los radicales semejantes se suman sumando sus coeficientes, como los monomios semejantes. Los radicales con distintos radicandos pueden convertirse en semejantes tras la extracción.
$$
\begin{aligned}
\sqrt{48}-\sqrt{12}+\sqrt8
&=\sqrt{16\cdot3}-\sqrt{4\cdot3}+\sqrt{4\cdot2}\\[6pt]
&=4\sqrt3-2\sqrt3+2\sqrt2\\[6pt]
&=(4-2)\sqrt3+2\sqrt2\\[6pt]
&=2\sqrt3+2\sqrt2.
\end{aligned}
$$
Los términos con $\sqrt3$ tienen coeficientes $4$ y $-2$ y se agrupan. El término con $\sqrt2$ tiene otro radicando, por lo que forma un grupo aparte.

En general, la raíz de una suma es distinta de la suma de las raíces. Por ejemplo, $\sqrt{9+16}=\sqrt{25}=5$, mientras que $\sqrt9+\sqrt{16}=3+4=7$.
:::

:::attenzione{titolo="El producto dentro de una raíz puede tener un dominio más amplio"}
El producto $\sqrt{x-1}\sqrt{x+2}$ exige que existan ambos factores.
$$
\begin{cases}
x-1\ge0\\
x+2\ge0
\end{cases}
\iff
\begin{cases}
x\ge1\\
x\ge-2
\end{cases}
\iff x\ge1.
$$
El radical $\sqrt{(x-1)(x+2)}$ solo exige que el producto $(x-1)(x+2)$ sea no negativo. Esto ocurre para $x\ge1$ y también para $x\le-2$, porque en este intervalo los dos factores son negativos o nulos y su producto es no negativo. Por ejemplo, en $x=-3$ el producto vale $(-4)\cdot(-1)=4$ y su raíz vale $2$, mientras que las dos raíces por separado, $\sqrt{-4}$ y $\sqrt{-1}$, no son reales. Por tanto, la igualdad $\sqrt{x-1}\sqrt{x+2}=\sqrt{(x-1)(x+2)}$ solo se cumple para $x\ge1$.
:::

:::esempio{titolo="El dominio de un cociente tras la simplificación"}
En el cociente $\dfrac{\sqrt{x^2-1}}{\sqrt{x-1}}$, el denominador es una raíz, por lo que exige $x-1>0$, es decir, $x>1$. Se factoriza el radicando del numerador como diferencia de cuadrados, $x^2-1=(x-1)(x+1)$. Para $x>1$, ambos factores son positivos, por lo que la condición $x>1$ también basta para el numerador. En los puntos admitidos se aplica la regla del cociente y se simplifica el factor $x-1$, que es distinto de cero.
$$
\begin{aligned}
\frac{\sqrt{x^2-1}}{\sqrt{x-1}}
&=\sqrt{\frac{(x-1)(x+1)}{x-1}}\\[6pt]
&=\sqrt{x+1}.
\end{aligned}
$$
La raíz final, por sí sola, estaría definida para $x\ge-1$. En cambio, el cociente inicial no está definido para $x\le1$. Por ejemplo, en $x=1$ el denominador $\sqrt{x-1}$ vale cero. Por tanto, los valores de la forma final solo se pueden utilizar si se mantiene la restricción $x>1$.
:::

## Racionalización de un solo radical

:::definizione{#razionalizzazione titolo="Un factor que completa la potencia"}
**Racionalizar** una fracción significa eliminar los radicales de su denominador. Si el denominador es numérico, se busca una fracción equivalente, es decir, del mismo valor, que tenga el denominador racional. Se multiplican el numerador y el denominador por un mismo factor distinto de cero, de modo que se conserva el valor del cociente. Por ejemplo, al multiplicar por $\sqrt3$,
$$
\frac4{\sqrt3}=\frac{4\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{4\sqrt3}{3}.
$$

Para el índice $n$, se considera un denominador $\sqrt[n]{b^r}$ en cuyo radicando aparece una potencia de un número racional positivo $b$, con $1\le r<n$. Se multiplica por $\sqrt[n]{b^{n-r}}$. El producto es
$$
\sqrt[n]{b^r}\cdot\sqrt[n]{b^{n-r}}=\sqrt[n]{b^{r+n-r}}=\sqrt[n]{b^n}=b,
$$
porque los exponentes se suman y su suma es $n$. Por tanto, el nuevo denominador es el número racional $b$.
:::

:::esempio{titolo="Racionalización con una raíz cúbica"}
El denominador es $\sqrt[3]9=\sqrt[3]{3^2}$. Bajo la raíz cúbica hay dos factores iguales a $3$, mientras que para obtener la tercera potencia $3^3$ se necesitan tres. El factor que falta es, por tanto, $\sqrt[3]3$, que es positivo. Se multiplican el numerador y el denominador por ese factor.
$$
\begin{aligned}
\frac{5}{\sqrt[3]9}
&=\frac{5\sqrt[3]3}{\sqrt[3]{9\cdot3}}\\[6pt]
&=\frac{5\sqrt[3]3}{\sqrt[3]{27}}\\[6pt]
&=\frac{5\sqrt[3]3}{3}.
\end{aligned}
$$
Si el denominador depende de $x$, se comprueba que el factor elegido esté definido y sea distinto de cero para todos los valores del dominio, ya que, de lo contrario, la multiplicación modificaría el dominio. Por ejemplo, $\dfrac1{\sqrt x}$ está definida para $x>0$. En este dominio $\sqrt x\ne0$ y $\sqrt x\cdot\sqrt x=x$, por lo que $\dfrac1{\sqrt x}$ se puede escribir como $\dfrac{\sqrt x}{x}$.
:::

:::esempio{titolo="El signo de un denominador con una raíz de índice impar"}
Para el denominador $\sqrt[3]{-2}$ se elige el factor $\sqrt[3]4$, porque $(-2)\cdot4=-8=(-2)^3$ es un cubo. El nuevo denominador es la raíz cúbica de $-8$, es decir, $-2$.
$$
\frac1{\sqrt[3]{-2}}
=\frac{\sqrt[3]4}{\sqrt[3]{-8}}
=\frac{\sqrt[3]4}{-2}
=-\frac{\sqrt[3]4}{2}.
$$
El factor elegido es positivo, por lo que el resultado tiene el mismo signo que el cociente inicial. Ambos son negativos, porque $\sqrt[3]{-2}<0$. El procedimiento utiliza la raíz cúbica del número negativo $-8$, que existe porque el índice es impar.
:::

## El conjugado

::::teorema{#coniugato titolo="Producto de una suma por la diferencia correspondiente"}
Sean $u$ y $v$ dos expresiones reales. Al racionalizar un denominador, la suma $u+v$ y la diferencia $u-v$ se llaman **conjugadas**. Por ejemplo, $\sqrt5+\sqrt2$ y $\sqrt5-\sqrt2$ son conjugadas. Su producto es
$$
(u+v)(u-v)=u^2-v^2.
$$
Si $u$ y $v$ son raíces cuadradas cuyos radicandos no contienen radicales, los cuadrados $u^2$ y $v^2$ ya no contienen raíces, por lo que este producto elimina los radicales de un denominador formado por dos términos.
:::dimostrazione
Por la propiedad distributiva, se multiplica cada término de la primera expresión por cada término de la segunda.
$$
(u+v)(u-v)=u^2-uv+vu-v^2.
$$
Los términos cruzados $-uv$ y $vu$ son opuestos y se anulan. Quedan $u^2$ y $-v^2$. Si $u=\sqrt a$ y $v=\sqrt b$, con $a,b\ge0$, se tiene $u^2=a$ y $v^2=b$, por lo que el resultado es $a-b$.
:::
::::

:::esempio{titolo="Una diferencia de raíces en el denominador"}
En $\dfrac1{\sqrt5-\sqrt2}$, el conjugado del denominador es $\sqrt5+\sqrt2$, que es positivo y, por tanto, distinto de cero. Se multiplican el numerador y el denominador por él.
$$
\frac1{\sqrt5-\sqrt2}
=\frac{\sqrt5+\sqrt2}{(\sqrt5-\sqrt2)(\sqrt5+\sqrt2)}
=\frac{\sqrt5+\sqrt2}{5-2}
=\frac{\sqrt5+\sqrt2}{3}.
$$
El mismo procedimiento es válido para cualquier denominador $\sqrt a-\sqrt b$ distinto de cero. En ese caso $\sqrt a\ne\sqrt b$, por lo que al menos uno de los dos radicales es positivo. Su suma es entonces positiva y, por tanto, es un factor no nulo para todos los valores del dominio de la fracción.
:::

:::attenzione{titolo="El conjugado de una suma puede anularse"}
La fracción $\dfrac1{\sqrt x+2}$ está definida para $x\ge0$, porque el denominador $\sqrt x+2$ vale como mínimo $2$. En cambio, el conjugado $\sqrt x-2$ se anula en $x=4$, porque $\sqrt4=2$. En ese punto, la fracción inicial vale $\dfrac1{2+2}=\dfrac14$. Para $x\ge0$ y $x\ne4$ se cumple
$$
\frac1{\sqrt x+2}
=\frac{\sqrt x-2}{(\sqrt x+2)(\sqrt x-2)}
=\frac{\sqrt x-2}{x-4}.
$$
La nueva fórmula no está definida en $x=4$, donde el denominador $x-4$ vale cero. Por tanto, para representar la función inicial completa, hay que añadir a la forma con denominador $x-4$ el valor $\dfrac14$ en $x=4$. En la figura, el círculo abierto $A=\left(4,\dfrac14\right)$ indica el valor que falta únicamente en la fórmula transformada. El punto $B=\left(0,\dfrac12\right)$ representa el valor en $x=0$, donde el denominador inicial vale $2$.

::grafico{f="1/(sqrt(x)+2)" xmin=-1.25 xmax=11 ymin=-0.09 ymax=0.65 punti="4,0.25,vuoto,A;0,0.5,pieno,B" legenda="y=\dfrac{\sqrt{x}-2}{x-4}\quad(x\ge0,\ x\ne4)" titolo="El cociente con denominador $x-4$ pierde el punto $(4,\dfrac14)$"}
:::

## Potencias de exponente racional

::::teorema{#potenze titolo="Una potencia para cada exponente racional"}
Un exponente fraccionario indica una raíz. El denominador del exponente es el índice de la raíz y el numerador es el exponente del radicando. Para $a>0$, con $p$ entero y $q$ entero positivo, se define
$$
a^{\frac pq}=\sqrt[q]{a^p}=(\sqrt[q]a)^p.
$$
Por ejemplo, $4^{\frac32}=(\sqrt4)^3=2^3=8$. Para $q=1$ se entiende la potencia de exponente entero habitual $a^p$. El valor depende solo del número $\dfrac pq$, independientemente de la fracción que lo represente. Por ejemplo, $8^{\frac13}=\sqrt[3]8=2$ y $8^{\frac26}=\sqrt[6]{64}=2$.
:::dimostrazione
Las dos expresiones con raíz son números positivos. Al elevarlas a la potencia $q$, ambas dan $a^p$.
$$
\left(\sqrt[q]{a^p}\right)^q=a^p,\qquad
\left((\sqrt[q]a)^p\right)^q=\left((\sqrt[q]a)^q\right)^p=a^p.
$$
Existe un único número positivo cuya potencia de exponente $q$ es igual a $a^p$ (unicidad de la raíz positiva), por lo que las dos expresiones coinciden.

Si $\dfrac pq=\dfrac rs$ con $s>0$, entonces $ps=rq$, y $a^{\frac rs}$ también es positivo. Al elevar las dos potencias a $qs$ se obtiene
$$
\left(a^{\frac pq}\right)^{qs}=\left(\left(a^{\frac pq}\right)^q\right)^s=(a^p)^s=a^{ps},\qquad
\left(a^{\frac rs}\right)^{qs}=\left(\left(a^{\frac rs}\right)^s\right)^q=(a^r)^q=a^{rq}.
$$
Como $ps=rq$, los dos resultados son iguales. Por la unicidad de la raíz positiva de índice $qs$, también coinciden $a^{\frac pq}$ y $a^{\frac rs}$.
:::
::::

:::esempio{titolo="Exponente negativo y elección de la base"}
Un exponente negativo indica el inverso, es decir, $a^{-m}=\dfrac1{a^m}$. Para calcular $27^{-\frac23}$ se toma primero el inverso, después la raíz cúbica $\sqrt[3]{27}=3$ y por último el cuadrado.
$$
27^{-\frac23}=\frac1{27^{\frac23}}=\frac1{\left(\sqrt[3]{27}\right)^2}=\frac1{3^2}=\frac19.
$$
La definición se puede extender a la base cero para exponentes positivos estableciendo que $0^{\frac pq}=0$ cuando $p>0$ y $q>0$. Un exponente negativo con base cero exigiría el inverso de cero, que no está definido.

La demostración anterior utiliza una base positiva y esta restricción es necesaria. Si se aplicara de todos modos $\sqrt[q]{a^p}$ con $a=-8$, las fracciones equivalentes $\dfrac13$ y $\dfrac26$ darían valores distintos. En efecto,
$$
\sqrt[3]{-8}=-2,\qquad\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2.
$$
:::

:::esempio{titolo="Comparación de dos potencias de la misma base"}
Para $x>0$ se tiene $x^{\frac32}=\sqrt{x^3}=\sqrt{x^2\cdot x}=x\sqrt x$. Por tanto, $x^{\frac32}$ se obtiene multiplicando $\sqrt x=x^{\frac12}$ por $x$.

- Si $0<x<1$, al multiplicar por $x$ disminuye el valor positivo $\sqrt x$, porque $x$ es menor que $1$. Por tanto, $x^{\frac32}<x^{\frac12}$.
- Si $x>1$, al multiplicar por $x$ aumenta ese valor. Por tanto, $x^{\frac32}>x^{\frac12}$.
- Para $x=1$, las dos potencias valen $1$ y sus gráficas se cortan en el punto $A=(1,1)$.

Por ejemplo, en $x=2{,}25$ se tiene $\sqrt{2{,}25}=1{,}5$ y $2{,}25\cdot1{,}5=3{,}375$. Estos son los dos puntos señalados a la derecha. El origen pertenece a las dos gráficas porque, para exponentes positivos, se establece que $0^{\frac pq}=0$.

::grafico{f="sqrt(x);x*sqrt(x)" xmin=-0.35 xmax=2.85 ymin=-0.3 ymax=4.75 punti="0,0,pieno;1,1,pieno,A;2.25,1.5,pieno;2.25,3.375,pieno" legenda="y=x^{\frac12};y=x^{\frac32}" titolo="En $x=1$ coinciden las dos potencias y se invierte su orden"}
:::

:::osservazione{titolo="Potencia de una potencia de exponente racional"}
También con exponentes racionales se calcula la potencia de una potencia multiplicando los exponentes. Por ejemplo, $8^{\frac23}=(\sqrt[3]8)^2=2^2=4$ y $\left(8^{\frac23}\right)^{\frac12}=\sqrt4=2$. Al multiplicar los exponentes se obtiene $\dfrac23\cdot\dfrac12=\dfrac13$, de modo que se llega directamente a $8^{\frac13}=2$.

En general, sea $a>0$ y sean $\dfrac pq$ y $\dfrac rs$ dos exponentes con $q,s>0$. Los dos números positivos $(a^{\frac pq})^{\frac rs}$ y $a^{\frac{pr}{qs}}$ dan ambos $a^{pr}$ al elevarlos a la potencia $qs$. Para el segundo, esto se deduce de la definición. El primero, elevado a la potencia $s$, da $(a^{\frac pq})^r$. Al elevar después el resultado a la potencia $q$ se obtiene $(a^p)^r=a^{pr}$. Por la unicidad de la raíz positiva de índice $qs$, las dos expresiones coinciden.
:::

## Orden y comparaciones exactas

:::osservazione{#confronti titolo="Comparación de cuadrados tras comprobar el signo"}
Entre números no negativos, elevar al cuadrado conserva el orden. Si $0\le u<v$, entonces
$$
v^2-u^2=(v-u)(v+u)>0,
$$
porque ambos factores son positivos. En efecto, $v-u>0$ puesto que $u<v$, y $v+u>0$ puesto que $v>0$. Por tanto, $u^2<v^2$.

También se cumple el recíproco. Si $u^2<v^2$ para dos números no negativos, entonces $u<v$. En efecto, $u\ge v$ es imposible, porque, por la regla anterior, implicaría $u^2\ge v^2$.

Con esta regla se comparan dos radicales positivos sin aproximarlos. Por ejemplo, $2\sqrt3<3\sqrt2$, porque sus cuadrados son $(2\sqrt3)^2=4\cdot3=12$ y $(3\sqrt2)^2=9\cdot2=18$, y $12<18$.

Para ordenar los números negativos $-2\sqrt3$ y $-3\sqrt2$ se parte de la comparación de sus opuestos positivos, $2\sqrt3<3\sqrt2$. Al multiplicar por $-1$ los dos miembros de una desigualdad se invierte su sentido, por lo que $-2\sqrt3>-3\sqrt2$.
:::

:::osservazione{titolo="Comparación mediante cubos"}
Elevar al cubo conserva el orden entre todos los números reales.

- Si $0\le u<v$, el producto $(v-u)(v^2+uv+u^2)$ vale $v^3-u^3$. El primer factor es positivo y el segundo también, porque $v^2>0$ y los otros dos términos son no negativos. Por tanto, $u^3<v^3$.
- Si los dos números son negativos, se toman sus opuestos positivos, se comparan sus cubos y se vuelve a cambiar de signo, ya que $(-u)^3=-u^3$.
- Si un número es negativo y el otro es no negativo, el cubo del número negativo es negativo y el del otro es no negativo, por lo que se conserva el orden.

Lo mismo ocurre con las raíces cúbicas, porque el cubo de $\sqrt[3]a$ es $a$. Por ejemplo, $\sqrt[3]{-9}<-2$, porque el cubo de $\sqrt[3]{-9}$ es $-9$, el cubo de $-2$ es $-8$ y $-9<-8$.
:::

:::esempio{titolo="Estimación de una suma de dos raíces"}
Se puede situar $\sqrt7+\sqrt2$ entre $4$ y $5$ sin redondear.

- Como $7<9$, se tiene $\sqrt7<\sqrt9=3$. Como $2<4$, se tiene $\sqrt2<\sqrt4=2$. Al sumar se obtiene $\sqrt7+\sqrt2<3+2=5$.
- Para hallar la cota inferior se calcula el cuadrado de la suma con la fórmula del cuadrado de un binomio, $(u+v)^2=u^2+2uv+v^2$.
$$
(\sqrt7+\sqrt2)^2=7+2\sqrt7\sqrt2+2=9+2\sqrt{14}.
$$
Ahora bien, $2\sqrt{14}>7$, porque los dos números son positivos y sus cuadrados son $4\cdot14=56$ y $49$. Por tanto, el cuadrado de la suma es mayor que $9+7=16=4^2$. Como la suma es positiva, se deduce que $\sqrt7+\sqrt2>4$.
:::

:::esempio{titolo="Comparación de diferencias de raíces"}
La diferencia entre dos raíces próximas se puede reescribir utilizando el conjugado. Para $x\ge0$, la suma $\sqrt{x+1}+\sqrt x$ es positiva, por lo que se pueden multiplicar el numerador y el denominador por ella.
$$
\begin{aligned}
\sqrt{x+1}-\sqrt x
&=\frac{(\sqrt{x+1}-\sqrt x)(\sqrt{x+1}+\sqrt x)}{\sqrt{x+1}+\sqrt x}\\[6pt]
&=\frac{(x+1)-x}{\sqrt{x+1}+\sqrt x}\\[6pt]
&=\frac1{\sqrt{x+1}+\sqrt x}.
\end{aligned}
$$
Al aumentar $x$, crecen las dos raíces del denominador, de modo que el denominador aumenta y el inverso disminuye. Por ejemplo, $\sqrt5-\sqrt4$ corresponde a $x=4$ y $\sqrt{50}-\sqrt{49}$ corresponde a $x=49$. Como $4<49$, se tiene $\sqrt5-\sqrt4>\sqrt{50}-\sqrt{49}$. El punto $A$ de la gráfica corresponde a $x=0$, donde la diferencia vale $\sqrt1-\sqrt0=1$.

::grafico{f="sqrt(x+1)-sqrt(x)" xmin=-0.7 xmax=12 ymin=-0.25 ymax=1.23 punti="0,1,pieno,A" legenda="y=\sqrt{x+1}-\sqrt{x}" titolo="La diferencia es positiva y disminuye porque crece la suma del denominador de la expresión equivalente"}
:::
