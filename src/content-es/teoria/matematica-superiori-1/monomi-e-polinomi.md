---
titolo: "Monomios y polinomios"
sommario: "Forma reducida, grado, operaciones con polinomios y uso de expresiones algebraicas para demostrar identidades y calcular medidas."
---

## Coeficiente y parte literal

:::definizione{#monomi titolo="El monomio"}
En álgebra, una letra como $x$ o $y$ representa un número que aún no se ha elegido. Un **producto** es el resultado de una multiplicación y los números que se multiplican se llaman **factores**. Una **potencia** es un producto de factores iguales. La expresión $x^2$ se lee «$x$ al cuadrado» y significa $x\cdot x$. En $x^2$, la letra $x$ es la **base** y el número $2$ es el **exponente**, es decir, el número de factores. Una letra escrita sin exponente tiene exponente uno, porque $y=y^1$.

Un **monomio** es el producto de un número por potencias de letras. El número se llama **coeficiente** y es un número real, es decir, un número cualquiera, ya sea un entero, una fracción o un número con decimales, positivo, negativo o igual a cero. Los exponentes de las letras son enteros no negativos, es decir, $0,1,2,3,\dots$. El producto de las potencias de las letras se llama **parte literal**.

En el monomio $-3x^2y$ se distinguen los siguientes elementos.

- El coeficiente es $-3$.
- La parte literal es $x^2y$.
- El exponente de $x$ es dos y el exponente de $y$ es uno.

El signo de multiplicación entre el número y las letras se sobreentiende, por lo que $-3x^2y$ significa $(-3)\cdot x\cdot x\cdot y$. Al sustituir las letras por números se obtiene el valor del monomio. Con $x=2$ e $y=5$ se tiene $(-3)\cdot2\cdot2\cdot5=-60$. La parte literal indica qué factores se multiplican incluso antes de conocer esos números.

Dos monomios son **semejantes** si tienen la misma parte literal, es decir, si cada letra tiene el mismo exponente en los dos monomios. El orden en que se escriben las letras no importa, porque en una multiplicación se puede cambiar el orden de los factores. Por ejemplo, $5yx^2$ y $-3x^2y$ son semejantes porque el producto $yx^2$ coincide con $x^2y$.

En el monomio $x^2y$ aparece dos veces el factor $x$ y en $xy^2$ aparece dos veces el factor $y$. En ambos, la suma de los exponentes, que se llama grado total, es $2+1=3$. Sin embargo, las partes literales son distintas, por lo que los dos monomios no son semejantes.
:::

:::esempio{titolo="Opuestos y cambio de signo"}
El **opuesto** de un número es el número con el signo cambiado. El opuesto de $12$ es $-12$. Dos monomios son **opuestos** si tienen la misma parte literal y coeficientes opuestos, como $3x^2y$ y $-3x^2y$.

Al fijar $y=1$, los dos monomios se convierten en $3x^2$ y $-3x^2$. Para cada valor de $x$, el valor del segundo es el opuesto del primero.

La figura representa los dos monomios en un plano con dos ejes. En el eje horizontal se lee el valor de $x$, que se llama **abscisa**. En el eje vertical se lee el valor del monomio, que se llama **ordenada**. Cada curva está formada por los puntos cuya abscisa es un valor de $x$ y cuya ordenada es el valor correspondiente del monomio. Los dos puntos marcados tienen abscisa $2$. El punto de la primera curva tiene ordenada $3\cdot2^2=12$ y el de la segunda tiene ordenada $-3\cdot2^2=-12$. Las dos ordenadas están a la misma distancia del eje horizontal y se sitúan a lados opuestos del eje.

::grafico{f="3*x^2;-3*x^2" xmin=-2.4 xmax=2.4 ymin=-14 ymax=14 punti="2,12;2,-12" legenda="y=3x^2;y=-3x^2" titolo="Los monomios opuestos tienen ordenadas opuestas"}
:::

:::osservazione{titolo="Las constantes y el monomio nulo"}
Una **constante** es un número escrito sin letras, como $-7$. Una constante distinta de cero es un monomio. Su parte literal es $1$, porque $-7=-7\cdot1$. Su grado es cero porque no hay letras.

Si el coeficiente es cero, el monomio vale cero sean cuales sean los números que se asignen a las letras, porque un producto con un factor igual a cero vale cero. Por tanto, $0x^4$, $0y^2$ y $0$ representan el mismo monomio, que se llama **monomio nulo**. En este capítulo no se asigna un grado al monomio nulo.

El **cociente** es el resultado de una división y se escribe como una fracción. El cociente $\dfrac{x}{3}$ es el producto $\dfrac13\cdot x$, por lo que es un monomio de coeficiente $\dfrac13$.

En el cociente $\dfrac{3}{x}$, la letra está en el denominador, es decir, debajo de la raya de fracción. La división entre cero no está definida, por lo que la expresión solo tiene valor para $x\ne0$ (el símbolo $\ne$ se lee «distinto de»). Si se escribe como producto, la expresión pasa a ser $3x^{-1}$, donde $x^{-1}$ indica $\dfrac1x$. El exponente $-1$ es negativo, mientras que los exponentes de un monomio son enteros no negativos. Por eso $\dfrac3x$ no es un monomio.
:::

## Forma reducida y grado

:::definizione{#grado titolo="El polinomio y su grado"}
Un **polinomio** es una suma de un número finito de monomios, que se llaman sus **términos**. Por ejemplo, $3x^2+2x-1$ es la suma de los tres términos $3x^2$, $2x$ y $-1$. Un polinomio con dos términos, como $x+3$, se llama **binomio**. Uno con tres términos se llama **trinomio**.

Un polinomio está en **forma reducida** cuando contiene un solo término por cada parte literal. La forma reducida se obtiene sumando los coeficientes de los monomios semejantes y omitiendo los términos de coeficiente cero. En $5x+2x^2-3x$, los términos $5x$ y $-3x$ son semejantes y $5-3=2$, por lo que la forma reducida es $2x^2+2x$.

El **término independiente** es el término sin letras, es decir, aquel cuya parte literal es $1$. En $3x^2+2x-1$, el término independiente es $-1$. Cuando no aparece ningún término sin letras, como en $2x^2+2x$, el término independiente vale cero.

El **grado total** de un monomio no nulo es la suma de los exponentes de sus letras. Su **grado respecto de una letra** es el exponente de esa letra y vale cero si la letra no aparece. El monomio $x^2y$ tiene grado total $2+1=3$, grado dos respecto de $x$ y grado uno respecto de $y$.

En un polinomio no nulo, los grados se determinan a partir de los términos que quedan después de la reducción. El grado total del polinomio es el mayor de los grados totales de sus términos. El grado respecto de una letra es el mayor de los exponentes de esa letra. Si todos los coeficientes de la forma reducida son cero, el polinomio es el **polinomio nulo** y, al igual que al monomio nulo, no se le asigna un grado.

En un polinomio con una sola letra $x$, los términos reciben su nombre según su grado. El término con $x$ es el término **lineal** (primer grado), el que contiene $x^2$ es el término **cuadrático** (segundo grado) y el que contiene $x^3$ es el término **cúbico** (tercer grado).

En algunos polinomios aparece, además de $x$, un **parámetro**, es decir, una letra como $k$ que representa un número fijo que aún no se ha elegido. Estudiar el grado «según varíe $k$» significa hallar el grado para cada valor de $k$. Por ejemplo, $(k-1)x^2+3x$ tiene grado dos para $k\ne1$ y grado uno para $k=1$, porque para $k=1$ el coeficiente $k-1$ vale cero.
:::

:::esempio{titolo="Exponente máximo de cada letra"}
La expresión $P(x,y)$ se lee «$P$ de $x$ e $y$» y es el nombre de un polinomio en las letras $x$ e $y$. Considérese

$$
\begin{aligned}
P(x,y)&=2x^2y+5x^4-x^2y-5x^4+4\\[6pt]
      &=x^2y+4.
\end{aligned}
$$

En este paso se suman los monomios semejantes. Se tiene $2x^2y-x^2y=(2-1)x^2y=x^2y$ y $5x^4-5x^4=0$. El término en $x^4$ tiene coeficiente cero en la forma reducida, por lo que su exponente $4$ no interviene en el cálculo de los grados.

El grado total es tres, dado por los exponentes $2$ y $1$ de $x^2y$. El grado respecto de $x$ es dos y el grado respecto de $y$ es uno. En este ejemplo, la suma $2+1$ de los grados respecto de cada letra coincide con el grado total porque los dos exponentes mayores se encuentran en el mismo monomio.

En el polinomio $x^3+y^4$, los exponentes mayores, tres para $x$ y cuatro para $y$, se encuentran en términos distintos. El primer término tiene grado total tres y el segundo tiene grado total cuatro. Por tanto, el grado total del polinomio es cuatro, mientras que la suma de los grados respecto de las dos letras es $3+4=7$.
:::

:::esempio{titolo="Cancelación del término principal"}
La expresión $P(x)$ se lee «$P$ de $x$» y es el nombre de un polinomio en la letra $x$. La expresión $P(1)$ indica el valor que se obtiene al asignar el valor $1$ a la letra $x$. En un polinomio de una sola letra, el **término principal** es el término de mayor grado.

Sean $P(x)=4x^3-2x+1$ y $Q(x)=-4x^3+x+6$. Los términos principales son $4x^3$ y $-4x^3$, que son opuestos. La suma se calcula agrupando los términos por grados.

- El coeficiente de $x^3$ es $4-4=0$.
- El coeficiente de $x$ es $-2+1=-1$.
- El término independiente es $1+6=7$.

Se obtiene $P(x)+Q(x)=-x+7$, de grado uno, mientras que los dos polinomios iniciales tienen grado tres.

En la gráfica se leen las tres ordenadas correspondientes a $x=1$. Se tiene $P(1)=4-2+1=3$ y $Q(1)=-4+1+6=3$, mientras que la suma vale $-1+7=6$. La gráfica de un polinomio de primer grado es una recta. La suma está representada por una recta porque los términos cúbicos se cancelan para cada valor de $x$.

::grafico{f="4*x^3-2*x+1;-4*x^3+x+6;7-x" xmin=-1.45 xmax=1.45 ymin=-8 ymax=16 punti="1,3;1,6" legenda="P(x);Q(x);P(x)+Q(x)" titolo="La gráfica de la suma de los dos polinomios cúbicos es una recta"}
:::

:::osservazione{titolo="Cuándo conserva la suma el mayor de los grados"}
Se consideran dos polinomios no nulos con una sola letra, que también se llama **variable**. Si su suma no es nula, el grado de la suma es menor o igual que el mayor de los dos grados. En efecto, en la suma solo pueden aparecer potencias que ya estaban presentes en al menos uno de los dos polinomios.

Si los dos grados son distintos, el grado de la suma es igual al mayor de los dos. El término principal del polinomio de mayor grado no tiene ningún término semejante en el otro polinomio, por lo que su coeficiente permanece igual en la suma. Por ejemplo, $(4x^3-2x+1)+(x^2+5)=4x^3+x^2-2x+6$ tiene grado tres.
:::

## Sumas, diferencias y opuestos

::::teorema{#somme titolo="Suma de monomios semejantes"}
Para sumar dos monomios semejantes se suman los coeficientes y se mantiene la parte literal. Por ejemplo, $4x^2y+3x^2y=(4+3)x^2y=7x^2y$.

Si $L$ es una parte literal y $a,b$ son dos coeficientes, la suma de $aL$ y $bL$ vale $(a+b)L$. En una suma de polinomios, esta regla permite reunir en un solo término todos los monomios con la misma parte literal.

:::dimostrazione
Los **sumandos** son los números que se suman. Por la **propiedad distributiva**, multiplicar una suma por un número equivale a multiplicar cada sumando por ese número y después sumar los resultados. Por ejemplo, $(4+3)\cdot5=4\cdot5+3\cdot5=35$.

Aplicada a la suma $a+b$ y al factor $L$, la propiedad distributiva da $(a+b)L=aL+bL$. Al leer la igualdad de derecha a izquierda se pasa de $aL+bL$ a $(a+b)L$. Esta operación se llama **extraer** el factor común $L$, es decir, el factor presente en ambos términos. Por ejemplo, $4x^2y-7x^2y=(4-7)x^2y=-3x^2y$.

Cuando las partes literales son distintas, como en $4x^2y-7xy^2$, los coeficientes $4$ y $-7$ multiplican a factores diferentes. Por tanto, los dos coeficientes no se suman y la expresión ya está reducida.
:::
::::

:::esempio{titolo="Resta de un polinomio completo"}
Restar un polinomio equivale a sumar su opuesto. El opuesto de un polinomio se obtiene multiplicando todos sus términos por $-1$, es decir, cambiando el signo de cada término. El opuesto de $Q(x)=x^2-4x+5$ es $-x^2+4x-5$. Por tanto, el término $-4x$ pasa a ser $+4x$.

$$
\begin{aligned}
(3x^2+2x-1)-(x^2-4x+5)
&=3x^2+2x-1-x^2+4x-5\\[6pt]
&=(3-1)x^2+(2+4)x+(-1-5)\\[6pt]
&=2x^2+6x-6.
\end{aligned}
$$

La tabla muestra los coeficientes de uno en uno y en la tercera fila figura la suma de las dos primeras. Por ejemplo, el término independiente vale $-1-5=-6$.

| Polinomio | Coeficiente de $x^2$ | Coeficiente de $x$ | Término independiente |
| --- | --- | --- | --- |
| $3x^2+2x-1$ | $3$ | $2$ | $-1$ |
| $-(x^2-4x+5)$ | $-1$ | $4$ | $-5$ |
| Diferencia | $2$ | $6$ | $-6$ |

Para comprobar todo el cálculo se suma $Q$ a la diferencia y se recuperan los coeficientes $2+1=3$, $6-4=2$ y $-6+5=-1$ de $3x^2+2x-1$.
:::

:::esempio{titolo="Una diferencia dentro de otra diferencia"}
Considérese $P-(Q-R)$, donde $P=x^2+2x-3$, $Q=3x^2-x+1$ y $R=2x^2-x-4$. Para restar $Q-R$ se suma su opuesto, es decir, se multiplica por $-1$ toda la diferencia, tanto $Q$ como $-R$. Se obtiene $-Q+R$, por lo que

$$
\begin{aligned}
P-(Q-R)&=P-Q+R\\[6pt]
&=(1-3+2)x^2+(2+1-1)x+(-3-1-4)\\[6pt]
&=2x-8.
\end{aligned}
$$

El término $-R$ que se encuentra dentro de la diferencia se convierte en $+R$ al tomar el opuesto. Los términos cuadráticos se cancelan, porque $1-3+2=0$, y el grado se reduce a uno. El término independiente se comprueba mediante un cálculo aparte, sustituyendo cada $x$ por cero. De $P$, $Q$ y $R$ quedan los términos independientes $-3$, $1$ y $-4$. Se obtiene $-3-(1-(-4))=-3-5=-8$.
:::

## Productos y propiedad distributiva

::::teorema{#prodotti titolo="Productos de monomios y polinomios"}
Para calcular los productos se utilizan tres reglas.

- **Monomio por monomio.** Se multiplican los coeficientes y, para cada letra, se suman los exponentes de los factores.
- **Monomio por polinomio.** El monomio multiplica a cada término de la suma. Por ejemplo, $2x(x+3)=2x\cdot x+2x\cdot3=2x^2+6x$.
- **Polinomio por polinomio.** Cada término del primer factor multiplica a cada término del segundo.

Efectuar un producto y escribir el resultado como suma de monomios se llama **desarrollar** el producto.

:::dimostrazione
En el caso de dos monomios, se agrupan los factores numéricos y las potencias de la misma letra. El resultado no cambia porque en un producto se puede cambiar el orden de los factores. Por ejemplo,

$$
(3x^2y)(-2xy^3)=(3\cdot(-2))(x^2\cdot x)(y\cdot y^3)=-6x^3y^4.
$$

El producto $x^2\cdot x$ es $(x\cdot x)\cdot x$ y contiene tres factores iguales a $x$, por lo que vale $x^3$. Por eso se suman los exponentes.

En el caso de dos binomios se aplica la propiedad distributiva primero a los términos del primer factor y después una vez a cada producto obtenido. Con cuatro símbolos $A,B,C,D$ que representan cuatro monomios cualesquiera, el cálculo es

$$
\begin{aligned}
(A+B)(C+D)&=A(C+D)+B(C+D)\\[6pt]
          &=AC+AD+BC+BD.
\end{aligned}
$$

En la primera línea, la suma $C+D$ se trata como un único factor.
:::
::::

:::esempio{titolo="Una división en cuatro áreas"}
El área de un rectángulo es el producto de las medidas de dos lados consecutivos. Para $x>0$ (el símbolo $>$ se lee «mayor que») se considera un rectángulo de lados $x+3$ y $x+2$. El lado horizontal se divide en los tramos $x$ y $3$, y el vertical, en los tramos $x$ y $2$. El rectángulo queda así dividido en las cuatro regiones indicadas en la figura, cuyas áreas son las siguientes.

- $x\cdot x=x^2$;
- $3\cdot x=3x$;
- $x\cdot2=2x$;
- $3\cdot2=6$.

El número $6$ es el producto de las dos medidas constantes. Las dos áreas de primer grado, $3x$ y $2x$, se suman para dar $5x$ porque son monomios semejantes.

::struttura{poligoni="0,0 2,0 2,2 0,2;2,0 5,0 5,2 2,2;0,2 2,2 2,4 0,4;2,2 5,2 5,4 2,4" riferimento=0 etichette="1,-0.4,x;3.5,-0.4,3;-0.38,1,x;-0.38,3,2;1,1,x^2;3.5,1,3x;1,3,2x;3.5,3,6" titolo="Las cuatro regiones corresponden a los cuatro productos"}
$$
(x+3)(x+2)=x^2+3x+2x+6=x^2+5x+6.
$$

La figura exige que los lados tengan longitudes positivas. La igualdad entre las dos expresiones se obtiene mediante la propiedad distributiva, sin recurrir a la figura, y se cumple para todo número real $x$.
:::

::::teorema{titolo="Grado de un producto en una variable"}
El grado del producto de dos polinomios no nulos en una variable es la suma de los grados de los dos factores. Un polinomio de grado dos multiplicado por uno de grado uno da un polinomio de grado $2+1=3$. En lenguaje algebraico, si los dos polinomios tienen grados $m$ y $n$, el producto tiene grado $m+n$.

:::dimostrazione
En el producto, cada término del primer polinomio multiplica a cada término del segundo y se suman los exponentes. Para obtener el exponente $m+n$ hay que elegir en cada factor el término de exponente máximo, es decir, el término principal. Si uno de los dos exponentes es menor, la suma también es menor que $m+n$. Por tanto, ningún otro producto es semejante al producto de los dos términos principales.

Los coeficientes de los dos términos principales son distintos de cero, por lo que su producto también es distinto de cero. Así, el término de grado $m+n$ se conserva en la forma reducida. Por ejemplo, en $(2x^2-1)(-3x+4)$ los términos principales son $2x^2$ y $-3x$. El coeficiente de $x^3$ es $2\cdot(-3)=-6$, por lo que el producto tiene grado tres.
:::
::::

## División y valores excluidos

::::teorema{#quozienti titolo="Simplificación de un cociente de monomios"}
El cociente de dos monomios se escribe como una fracción, con el primer monomio en el numerador (encima de la raya de fracción) y el segundo en el denominador (debajo). Para simplificarlo se dividen los coeficientes y, para cada letra presente tanto arriba como abajo, se resta el exponente del denominador al exponente del numerador. Por ejemplo, para $x\ne0$,

$$
\frac{10x^5}{2x^2}=\frac{10}{2}\cdot x^{5-2}=5x^3.
$$

El cociente solo tiene valor si el denominador es distinto de cero. Para ello deben cumplirse dos requisitos, que se llaman **condiciones de existencia** del cociente.

- El coeficiente del denominador es distinto de cero.
- Cada letra del denominador con exponente positivo toma un valor distinto de cero.

Si en el resultado queda un exponente negativo, permanece un factor literal en el denominador. Por ejemplo, para $x\ne0$, en $\dfrac{x^2}{x^5}$ la resta da $2-5=-3$ y el resultado es $\dfrac1{x^3}$.

:::dimostrazione
Se separan los coeficientes de los factores literales. Cada letra distinta de cero se simplifica como en una fracción numérica, es decir, dividiendo el numerador y el denominador entre el mismo factor. Para $x\ne0$ se tiene

$$
\frac{x^5}{x^2}=\frac{x\cdot x\cdot x\cdot x\cdot x}{x\cdot x}=x\cdot x\cdot x=x^3.
$$

Los dos factores iguales a $x$ del denominador se cancelan con dos de los cinco factores del numerador y quedan $5-2=3$.

El razonamiento es el mismo para dos exponentes cualesquiera $a$ y $b$. Supongamos que $x\ne0$ y que $a\ge b$, es decir, que $a$ es mayor o igual que $b$. Se cumple la igualdad $x^a=x^b x^{a-b}$ porque en un producto se suman los exponentes y $b+(a-b)=a$. Al dividir entre $x^b$ las expresiones situadas a ambos lados del signo $=$ se obtiene $\dfrac{x^a}{x^b}=x^{a-b}$. Si $a<b$, se escribe $x^b=x^a x^{b-a}$. Al simplificar el factor $x^a$ queda $\dfrac{x^a}{x^b}=\dfrac1{x^{b-a}}$.
:::
::::

:::esempio{titolo="El valor que sigue excluido después de simplificar"}
En el cociente $\dfrac{12x^2}{3x}$, la letra $x$ está en el denominador, por lo que la condición de existencia es $x\ne0$. Al simplificar para $x\ne0$ se obtiene

$$
\frac{12x^2}{3x}=\frac{12}{3}\cdot\frac{x^2}{x}=4x.
$$

La expresión $4x$ vale cero para $x=0$. En cambio, el cociente inicial tiene denominador $3\cdot0=0$ para $x=0$ y, por tanto, carece de valor. La gráfica del cociente es la recta $y=4x$ sin el origen, es decir, sin el punto en el que se cortan los dos ejes. En la figura, el origen se representa mediante un punto hueco y el punto relleno tiene abscisa $1$ y ordenada $4$. La simplificación permite calcular los valores del cociente para cada valor admisible de $x$ y conserva la condición $x\ne0$.

::grafico{f="4*x" xmin=-2.2 xmax=2.2 ymin=-8 ymax=8 punti="0,0,vuoto;1,4" legenda="y=4x,\ x\ne0" titolo="El origen sigue excluido después de simplificar"}
:::

:::osservazione{titolo="Las condiciones dependen del denominador"}
En la fracción $\dfrac{18x^2y^3}{6y^2}$ solo aparece $y$ en el denominador, por lo que únicamente se exige que $y\ne0$. También se admite $x=0$ porque $x$ solo aparece en el numerador. El cociente vale $\dfrac{18}{6}\,x^2y^{3-2}=3x^2y$ y se anula para $x=0$.

En cambio, en el cociente $\dfrac{18x^2y}{6y^2}$, el exponente de $y$ pasa a ser $1-2=-1$, por lo que queda un factor $y$ en el denominador. Se obtiene $\dfrac{3x^2}{y}$, con la misma condición $y\ne0$.

En ambos casos se comprueba el resultado multiplicándolo por el denominador inicial. Para los valores admisibles, el producto reproduce el numerador. En el primer caso, por ejemplo, $3x^2y\cdot6y^2=18x^2y^3$.

La condición sobre $y$ se establece antes de simplificar. En efecto, al simplificar se dividen el numerador y el denominador entre una potencia de $y$ y la división solo está definida si el divisor es distinto de cero.
:::

## Potencias y signo

:::teorema{#potenze-di-monomi titolo="Potencia de un monomio"}
La potencia de un monomio es el producto de varios factores iguales a ese monomio. Por ejemplo,

$$
(2x^3y)^2=(2x^3y)(2x^3y)=(2\cdot2)(x^3\cdot x^3)(y\cdot y)=4x^6y^2.
$$

El coeficiente $2$ se eleva al cuadrado y cada exponente se multiplica por dos.

En lenguaje algebraico, la regla se expresa del siguiente modo. Sea $k$ un entero positivo y sea $ax^my^n$ un monomio de coeficiente $a$, con exponentes $m$ y $n$. Al calcular $(ax^my^n)^k$ se producen los siguientes cambios.

- El coeficiente pasa a ser $a^k$.
- El exponente de $x$ pasa a ser $mk$ porque en el producto de $k$ factores iguales se suman $k$ copias de $m$.
- Del mismo modo, el exponente de $y$ pasa a ser $nk$.

Un coeficiente negativo elevado a un exponente par da un número positivo. Elevado a un exponente impar da un número negativo. En el cuadrado de $-2x$, el coeficiente es $(-2)\cdot(-2)=4$ y el exponente de $x$ es dos, por lo que $(-2x)^2=4x^2$. En el cubo, el coeficiente es $(-2)\cdot(-2)\cdot(-2)=-8$ y el exponente es tres, por lo que $(-2x)^3=-8x^3$.

Si el coeficiente es una fracción, se elevan a la potencia tanto el numerador como el denominador. Por ejemplo, $\left(-\dfrac23x\right)^3=-\dfrac{8}{27}x^3$, porque $2^3=8$ y $3^3=27$.

La gráfica representa $4x^2$ y $-8x^3$. Para $x=1$, las ordenadas son $4$ y $-8$. Para $x=-1$, el cubo vale $-8\cdot(-1)^3=-8\cdot(-1)=8$ porque el factor $x^3$ también es negativo.

::grafico{f="4*x^2;-8*x^3" xmin=-1.3 xmax=1.3 ymin=-14 ymax=14 punti="1,4;1,-8;-1,8" legenda="y=(-2x)^2;y=(-2x)^3" titolo="Cuadrado y cubo del mismo monomio"}
:::

## Valores numéricos

:::esempio{#valore titolo="Sustitución de un valor en cada término"}
El **valor** de un polinomio para un número dado se calcula sustituyendo la letra por ese número en cada término. El valor de un término también se llama **contribución** de ese término. Para $P(x)=2x^2-3x+4$ se calculan por separado el término cuadrático $2x^2$, el término lineal $-3x$ y el término independiente $4$.

Cuando $x=-2$ se obtienen los siguientes valores.

- La contribución del término cuadrático es $2\cdot(-2)^2=2\cdot4=8$.
- La contribución del término lineal es $(-3)\cdot(-2)=6$.
- El término independiente es $4$.

El valor final es

$$
P(-2)=2(-2)^2-3(-2)+4=8+6+4=18.
$$

Para $x=2$, la contribución del término cuadrático sigue siendo $8$ porque $2^2=(-2)^2=4$. La contribución del término lineal vale $(-3)\cdot2=-6$. Por tanto, $P(2)=8-6+4=6$.

Los dos valores $18$ y $6$ difieren en $12$. La diferencia se debe únicamente al término lineal, mientras que los otros dos términos tienen el mismo valor en ambos casos. En la gráfica, los puntos $A$ y $B$ tienen abscisas $-2$ y $2$, a la misma distancia del origen, y ordenadas $18$ y $6$.

::grafico{f="2*x^2-3*x+4" xmin=-2.8 xmax=3 ymin=-1 ymax=22 punti="-2,18,pieno,A;2,6,pieno,B;0,4" legenda="y=P(x)" titolo="El mismo polinomio en los puntos de abscisas $-2$ y $2$"}
:::

:::osservazione{titolo="El valor en cero da el término independiente"}
En una variable, el valor $P(0)$ es el término independiente. En efecto, todos los términos de grado positivo contienen un factor $x$ y valen cero para $x=0$.

Si el polinomio está escrito como producto, la misma sustitución da el término independiente sin desarrollar todo el producto. Por ejemplo, $Q(x)=(x-3)(x+5)+2$ da $Q(0)=(-3)\cdot5+2=-15+2=-13$.

Cuando hay varias letras, se sustituye cada una de ellas por el valor correspondiente. En la expresión $R(-1,2)$, el primer número es el valor de $x$ y el segundo es el valor de $y$, en el orden en que aparecen las letras en $R(x,y)$. Para $R(x,y)=3x^2y-2xy^2$, con $x=-1$ e $y=2$, las dos contribuciones son

$$
3x^2y=3\cdot(-1)^2\cdot2=6,\qquad -2xy^2=-2\cdot(-1)\cdot2^2=8.
$$

Por tanto, $R(-1,2)=6+8=14$. Al intercambiar los dos valores se obtiene otro cálculo, $R(2,-1)=3\cdot4\cdot(-1)-2\cdot2\cdot1=-12-4=-16$.
:::

:::osservazione{titolo="El valor en uno da la suma de los coeficientes"}
En una variable, para $x=1$ todas las potencias valen uno, porque un producto de factores iguales a uno vale uno. Cada término vale entonces lo mismo que su coeficiente. Por tanto, el valor $P(1)$ es la suma de los coeficientes de la forma reducida.

Para $P(x)=x(x-2)(x+4)$, la sustitución en el producto da $1\cdot(1-2)\cdot(1+4)=1\cdot(-1)\cdot5=-5$. El desarrollo es $x(x^2+2x-8)=x^3+2x^2-8x$ y la suma de sus coeficientes es $1+2-8=-5$, que coincide con el valor hallado.
:::

## Modelos de área y perímetro

Un modelo es una expresión con letras que proporciona una medida, por ejemplo un área, para cada valor de $x$.

:::esempio{#modelli titolo="Cálculo de medidas mediante la suma de regiones"}
El **perímetro** de un rectángulo es la suma de las longitudes de sus cuatro lados. El **área** es el producto de la base por la altura.

Un rectángulo tiene base $3x+2$ y altura $x$, con $x>0$. Al dividir la base en los tramos $3x$ y $2$ se obtienen dos regiones con la misma altura $x$. Las áreas parciales son $3x\cdot x=3x^2$ y $2\cdot x=2x$. La figura se ha dibujado para $x=2$. En ese caso, la base mide $8$ y las dos regiones tienen áreas $3\cdot2^2=12$ y $2\cdot2=4$.

::struttura{poligoni="0,0 6,0 6,2 0,2;6,0 8,0 8,2 6,2" riferimento=0 etichette="3,-0.4,3x;7,-0.4,2;-0.45,1,x" titolo="Dos regiones de igual altura en el rectángulo"}

$$
\begin{aligned}
A&=x(3x+2)=3x^2+2x,\\[6pt]
P&=2((3x+2)+x)=8x+4.
\end{aligned}
$$

En el perímetro $P$, la base y la altura aparecen dos veces cada una porque los lados opuestos de un rectángulo son iguales. Su suma es $(3x+2)+x=4x+2$ y $2(4x+2)=8x+4$.

El perímetro se calcula a partir de los cuatro lados exteriores. La línea que divide las dos regiones sirve para calcular el área y no forma parte del perímetro. Si las longitudes se expresan en centímetros, el perímetro se expresa en centímetros y el área en centímetros cuadrados porque es el producto de dos longitudes.
:::

:::esempio{titolo="Diferencia de áreas con una altura común"}
Dos cartulinas rectangulares tienen la misma altura $2x$ y bases $x+4$ y $x+1$, con $x>0$. Se superponen los dos rectángulos alineándolos por el lado izquierdo. Del rectángulo más ancho queda al descubierto una franja de base $(x+4)-(x+1)=x+4-x-1=3$ y altura $2x$. Por tanto, el área adicional es $3\cdot2x=6x$.

Se obtiene el mismo resultado desarrollando las expresiones de las dos áreas y restando la segunda de la primera.

$$
\begin{aligned}
2x(x+4)&=2x^2+8x,\\[6pt]
2x(x+1)&=2x^2+2x,\\[6pt]
(2x^2+8x)-(2x^2+2x)&=6x.
\end{aligned}
$$

Los términos cuadráticos se cancelan porque describen regiones iguales. El término $2x^2$ es el área de la región de base $x$ y altura $2x$, que aparece en ambas cartulinas.

::struttura{linee="0,0 6,0 6,4 0,4 0,0;0,0 3,0 3,4 0,4 0,0" poligoni="3,0 6,0 6,4 3,4" riferimento=0 etichette="1.5,-0.45,x+1;4.5,-0.45,3;-0.55,2,2x" titolo="La diferencia de áreas corresponde a la franja de base $3$"}
:::

:::osservazione{titolo="Efecto de un factor de escala"}
Un **factor de escala** es un número $k>0$ por el que se multiplican todas las longitudes de una figura. Si la base $b$ y la altura $h$ de un rectángulo se multiplican por $k$, las medidas cambian del siguiente modo.

- El perímetro $P=2(b+h)$ pasa a ser $2(kb+kh)=k\cdot2(b+h)=kP$ porque cada lado de la suma se multiplica por $k$.
- El área $A=bh$ pasa a ser $(kb)(kh)=k^2bh=k^2A$ porque ambos factores del producto se multiplican por $k$.

Por ejemplo, al duplicar los lados de un rectángulo de área $12$, la nueva área es $2^2\cdot12=4\cdot12=48$.
:::

## Identidades y contraejemplos

:::definizione{#identita titolo="Identidades polinómicas"}
En una igualdad, la expresión a la izquierda del signo $=$ se llama **primer miembro** y la de la derecha se llama **segundo miembro**. El **dominio** es el conjunto de valores admisibles para las letras. En el caso de los polinomios, el dominio está formado por todos los números reales.

Una igualdad es una **identidad** si se cumple para todos los valores de las letras en el dominio considerado. Por ejemplo, $2(x+3)=2x+6$ es una identidad.

Una identidad entre polinomios se demuestra llevando ambas expresiones a la misma forma reducida. En el ejemplo, al desarrollar el primer miembro se obtiene $2\cdot x+2\cdot3=2x+6$, que es el segundo miembro.

Para establecer que una igualdad no es una identidad basta con hallar un solo valor admisible para el que los dos miembros sean distintos. Ese valor es un **contraejemplo**. La igualdad $2(x+3)=2x+3$ no es una identidad porque, para $x=0$, el primer miembro vale $6$ y el segundo vale $3$.
:::

:::attenzione
Las expresiones $x^2$ y $x$ tienen el mismo valor para $x=0$ y para $x=1$. Para $x=2$ valen $4$ y $2$, respectivamente. El valor $x=2$ es un contraejemplo, por lo que $x^2=x$ no es una identidad. La coincidencia en dos puntos, por sí sola, es insuficiente para concluir lo contrario.

En la gráfica, las dos curvas se cortan en los puntos de abscisas $0$ y $1$ y tienen ordenadas distintas para la abscisa $2$.

::grafico{f="x^2;x" xmin=-0.7 xmax=2.45 ymin=-1 ymax=5 punti="0,0;1,1;2,2;2,4" legenda="y=x^2;y=x" titolo="Dos intersecciones y un contraejemplo en $x=2$"}
:::

:::osservazione{titolo="Dos sustituciones para expresiones lineales"}
Una expresión **lineal** en $x$ tiene la forma $ax+b$, donde $a$ y $b$ son dos números. Si la expresión no es el polinomio nulo, su grado es como máximo uno, es decir, uno o cero. Para determinar si $ax+b$ y $cx+d$ coinciden para todo $x$ bastan las sustituciones $x=0$ y $x=1$.

- Para $x=0$, las dos expresiones valen $b$ y $d$. La primera sustitución exige, por tanto, que $b=d$.
- Para $x=1$, las dos expresiones valen $a+b$ y $c+d$. La segunda sustitución exige que $a+b=c+d$ y, como los términos independientes son iguales, se obtiene $a=c$.

Si ambos coeficientes son iguales a sus correspondientes en la otra expresión, las dos expresiones coinciden para todo $x$.

La hipótesis de que las expresiones sean de la forma lineal indicada permite este razonamiento porque en ese caso solo hay que comparar dos coeficientes. Si una de las expresiones es de segundo grado, como ocurre al comparar $x^2$ y $x$, las mismas dos sustituciones no bastan.
:::

:::esempio{titolo="Un coeficiente que hace que se cumpla una identidad"}
Se busca un número $c$ para el que la igualdad $c(x+1)+2(x-1)=5x+1$ se cumpla para todo número real $x$. Se desarrolla el primer miembro.

$$
\begin{aligned}
c(x+1)+2(x-1)&=cx+c+2x-2\\[6pt]
&=(c+2)x+(c-2).
\end{aligned}
$$

Para $x=0$, la igualdad se convierte en $c-2=1$, por lo que $c=3$. Con ese valor, el coeficiente de $x$ es $c+2=5$. El primer miembro es entonces $5x+1$, igual al segundo, y la identidad se cumple para todo $x$.

Si a la derecha se escribe $5x+4$, la condición sobre el término independiente es $c-2=4$ y exige que $c=6$. En ese caso el coeficiente del término lineal es $6+2=8$ y el primer miembro es $8x+4$. Para $x=1$, el primer miembro vale $12$ y el segundo vale $5+4=9$. Por tanto, no existe ningún valor de $c$ que haga que esta segunda igualdad se cumpla para todo $x$.
:::
