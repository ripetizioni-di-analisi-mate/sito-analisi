---
titolo: "Inecuaciones de segundo grado y racionales"
sommario: "Signo de trinomios y cocientes, intervalos con puntos excluidos, sistemas y dominios con radicales."
---

En una inecuación de segundo grado, el mayor exponente de la incógnita tras reducir los términos semejantes es dos, como en $x^2-5x+6>0$. En este capítulo se determina para qué valores de $x$ se cumple una inecuación de este tipo. Se buscan los valores para los que la expresión se anula y se estudia su signo en los intervalos que determinan esos valores. El mismo método se aplica a las fracciones, en las que también se excluyen los valores que anulan el denominador.

## Dominio, signo y representación

:::definizione{#intervalli titolo="Comparación con cero en el dominio dado"}
Una **inecuación** es una comparación entre dos expresiones mediante uno de los símbolos $<$ (menor que), $\le$ (menor o igual que), $>$ (mayor que), $\ge$ (mayor o igual que). Por ejemplo, $x^2\le3x+4$ es una inecuación. La expresión situada a la izquierda del símbolo es el **primer miembro** y la situada a la derecha es el **segundo miembro**. Los símbolos $<$ y $>$ indican una comparación **estricta**, que excluye la igualdad. Los símbolos $\le$ y $\ge$ indican una comparación **no estricta**, que la admite. El **sentido** de la inecuación es el sentido del símbolo.

El **dominio** es el conjunto de valores de $x$ para los que están definidas ambas expresiones. Por ejemplo, $\dfrac1x$ no está definida en $x=0$, porque no se puede dividir entre cero. Resolver una inecuación consiste en hallar todos los valores del dominio para los que se cumple la comparación. Estos valores forman el **conjunto de soluciones**, que se denota por $S$.

Para comparar $A(x)$ y $B(x)$, se estudia el signo de la diferencia $A(x)-B(x)$ en los puntos en los que están definidas ambas expresiones. La desigualdad $A(x)\le B(x)$ se cumple cuando esa diferencia es menor o igual que cero. La igualdad solo se admite si el símbolo la incluye y el punto pertenece al dominio.

Los conjuntos de soluciones se expresan mediante **intervalos**. Los dos números que delimitan un intervalo acotado son sus **extremos**. Los corchetes indican que el extremo está incluido y los paréntesis, que está excluido.

- $[2,5]$ es el conjunto de los números $x$ que cumplen $2\le x\le5$.
- $(2,5)$ es el conjunto de los números $x$ que cumplen $2<x<5$.
- $[2,5)$ incluye $2$ y excluye $5$.
- $(-\infty,3]$ contiene todos los números menores o iguales que $3$ y $(5,+\infty)$ contiene todos los números mayores que $5$. El símbolo $\infty$ se lee «infinito» y siempre lleva al lado un paréntesis porque no es un número.

En este capítulo también se utilizan los siguientes símbolos.

- $x\in[2,5]$ se lee «$x$ pertenece a $[2,5]$».
- $\mathbb R$ es el conjunto de todos los números reales.
- $\{3\}$ es el conjunto formado únicamente por el número $3$.
- $\varnothing$ es el **conjunto vacío**, que no contiene ningún número. Es el conjunto de soluciones de una inecuación que nunca se cumple.
- $A\cup B$ es la **unión** de $A$ y $B$, es decir, el conjunto de los números que pertenecen al menos a uno de los dos. Por ejemplo, $(-\infty,1]\cup[3,+\infty)$ contiene $0$ y $4$, pero no $2$.
- $A\cap B$ es la **intersección** de $A$ y $B$, es decir, el conjunto de los números que pertenecen a ambos.
- $\mathbb R\setminus\{3\}$ es el conjunto de los números reales excepto $3$.
- $\forall x$ se lee «para todo $x$».
- $\lor$ se lee «o».
:::

:::esempio{titolo="Cómo identificar dónde queda una curva por debajo de otra"}
La gráfica de $y=x^2$ es una curva llamada **parábola** y la gráfica de $y=3x+4$ es una recta. La primera coordenada de un punto del plano es la **abscisa** $x$ y la segunda es la **ordenada** $y$. La inecuación $x^2\le3x+4$ pide determinar en qué puntos la parábola queda por debajo de la recta o la corta.

Al pasar todos los términos al primer miembro se obtiene la diferencia
$$
x^2-3x-4=(x+1)(x-4).
$$
La factorización se comprueba desarrollando el producto $(x+1)(x-4)=x^2-4x+x-4=x^2-3x-4$. El producto se anula para $x=-1$ y para $x=4$, por lo que las dos gráficas se cortan en los puntos de abscisas $-1$ y $4$. Para $x=0$, el valor de la parábola es $0$ y el de la recta es $4$. Como $0\le4$, el cero pertenece al conjunto de soluciones. Entre $-1$ y $4$, el factor $x+1$ es positivo y $x-4$ es negativo, por lo que el producto es negativo. Fuera de ese tramo, los dos factores tienen el mismo signo y el producto es positivo. Por tanto, la solución es $[-1,4]$, como muestra la figura.

::grafico{f="x^2;3*x+4" xmin=-2.2 xmax=5.3 ymin=-2.3 ymax=26.6 nomi="x,y" legenda="y=x^2;y=3x+4" punti="-1,1,pieno;4,16,pieno;0,0,pieno;0,4,pieno" segmenti="-1,0,-1,1;4,0,4,16" titolo="Las abscisas de los puntos de intersección son los valores que delimitan la solución de la inecuación"}
:::

## Dos raíces reales distintas

::::teorema{#segno titolo="Cómo cambia el signo al pasar por los dos ceros"}
Un **trinomio de segundo grado** es una expresión de la forma $P(x)=ax^2+bx+c$, donde los **coeficientes** $a$, $b$ y $c$ son números y se cumple $a\ne0$. El **coeficiente principal** es $a$. La gráfica de $y=P(x)$ es una parábola que se abre hacia arriba si $a>0$ y hacia abajo si $a<0$. Una **raíz** o **cero** del trinomio es un valor de $x$ para el que el trinomio vale cero. Si el trinomio tiene dos raíces reales distintas $r_1<r_2$ (se leen «erre sub uno» y «erre sub dos»), tiene el signo de $a$ fuera del intervalo comprendido entre las raíces y el signo opuesto en su interior. En $r_1$ y $r_2$ vale cero.

:::dimostrazione
Un trinomio con raíces $r_1$ y $r_2$ se factoriza como $P(x)=a(x-r_1)(x-r_2)$. El factor $x-r_1$ es negativo cuando $x<r_1$ y positivo cuando $x>r_1$. Lo mismo ocurre con $x-r_2$ respecto a $r_2$.

- Si $x<r_1$, el número $x$ es menor que ambas raíces, por lo que los dos factores son negativos.
- Si $r_1<x<r_2$, el primer factor es positivo y el segundo, negativo.
- Si $x>r_2$, ambos factores son positivos.

El producto de dos números del mismo signo es positivo y el de dos números de signos opuestos es negativo. Por tanto, antes de multiplicar por $a$, el producto es positivo en los dos intervalos exteriores y negativo en el central. Si $a>0$, los signos se mantienen. Si $a<0$, el último factor invierte los tres signos.
:::

| Intervalo | $x<r_1$ | $r_1<x<r_2$ | $x>r_2$ |
| --- | --- | --- | --- |
| $x-r_1$ | $-$ | $+$ | $+$ |
| $x-r_2$ | $-$ | $-$ | $+$ |
| $(x-r_1)(x-r_2)$ | $+$ | $-$ | $+$ |
::::

:::esempio{titolo="El mismo par de raíces con coeficientes opuestos"}
En el trinomio $P(x)=(x-2)(x-3)$ se cumple $a=1>0$, de modo que es negativo entre las raíces. Por tanto, la solución de $P(x)\le0$ es $[2,3]$, con los extremos incluidos porque en $2$ y en $3$ el trinomio vale cero.

La inecuación $-P(x)<0$ equivale a $P(x)>0$, porque al multiplicar ambos miembros por $-1$ se invierte el sentido de la desigualdad. Se obtiene $(-\infty,2)\cup(3,+\infty)$. En esta última comparación se excluyen los extremos porque cero no es estrictamente negativo.

En la figura, las dos parábolas tienen los mismos ceros $2$ y $3$. En el punto $x=2{,}5$, la primera toma el valor $-0{,}25$ y la segunda, $0{,}25$.

::grafico{f="(x-2)*(x-3);-(x-2)*(x-3)" xmin=0.2 xmax=4.8 ymin=-5.2 ymax=5.2 nomi="x,y" legenda="P(x);-P(x)" punti="2,0,pieno;3,0,pieno;2.5,-0.25,pieno;2.5,0.25,pieno" titolo="Las dos parábolas tienen ceros comunes y signos opuestos en los tres intervalos"}
:::

:::esempio{titolo="Una superficie mínima entre dos valores límite"}
Un rectángulo tiene lados de $x$ y $12-x$ metros, con $0<x<12$ porque las longitudes de ambos lados son positivas. El área es el producto de las longitudes de los lados. Para alcanzar como mínimo $35\,\mathrm{m}^2$ se exige $x(12-x)\ge35$. Al pasar $35$ al primer miembro se obtiene
$$
x(12-x)-35=-x^2+12x-35=-(x^2-12x+35)=-(x-5)(x-7).
$$
Entre las raíces $5$ y $7$, el producto $(x-5)(x-7)$ es negativo y el signo menos lo convierte en positivo. El área alcanza exactamente el mínimo exigido en los dos extremos, por lo que se admiten los valores $[5,7]$, que ya están comprendidos entre $0$ y $12$. Para $x=6$, el área es $6\cdot6=36\,\mathrm{m}^2$. Para $x=8$ es $8\cdot4=32\,\mathrm{m}^2$, inferior al mínimo.
:::

## Raíz doble y ausencia de raíces

::::teorema{#discriminante titolo="El signo cuando el discriminante es cero o negativo"}
Para el trinomio $ax^2+bx+c$, con $a\ne0$, el **discriminante** es el número $\Delta=b^2-4ac$ (la letra griega $\Delta$ se lee «delta»). El número de raíces reales del trinomio depende del signo del discriminante. Hay dos si $\Delta>0$, una si $\Delta=0$ y ninguna si $\Delta<0$.

Si $\Delta=0$, existe una **raíz doble** $r=-\dfrac{b}{2a}$, que recibe este nombre porque el trinomio se escribe como $a(x-r)^2$ y el factor $x-r$ aparece dos veces. El trinomio solo se anula en $r$. En los demás puntos tiene el signo de $a$. Si $\Delta<0$, el trinomio tiene el signo de $a$ para todo número real $x$.

:::dimostrazione
Se saca factor común $a$ y se **completa el cuadrado**, es decir, se suma y se resta el mismo número para obtener el cuadrado de un binomio.
$$
\begin{aligned}
ax^2+bx+c&=a\left[x^2+\frac ba x+\frac ca\right]\\[4pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{b^2}{4a^2}+\frac ca\right]\\[4pt]
&=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right].
\end{aligned}
$$

La igualdad se cumple para todo $x$ y se comprueba desarrollando el cuadrado, ya que el término constante dentro del corchete es $\dfrac{b^2-\Delta}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac ca$. Si $\Delta=0$, dentro del corchete queda un cuadrado que solo se anula cuando $x=-\dfrac b{2a}$ y es positivo en los demás puntos. Si $\Delta<0$, el número $-\Delta$ es positivo y $4a^2$ es positivo, por lo que al cuadrado se le suma $\dfrac{-\Delta}{4a^2}>0$. La expresión entre corchetes es siempre positiva, así que el signo del trinomio es el de $a$.
:::
::::

:::esempio{titolo="El cero aislado al comparar un cuadrado con cero"}
El cuadrado de un número real es siempre mayor o igual que cero. En $(x-2)^2>0$, todo número real distinto de $2$ es solución, es decir, $S=\mathbb R\setminus\{2\}$. En $2$, el cuadrado vale cero y hay que excluir ese punto. Si la comparación es $(x-2)^2\le0$, el único valor admitido es $2$, es decir, $S=\{2\}$. En la figura, la raíz doble corresponde a un **punto de tangencia**. La parábola toca el eje $x$ en $2$ sin atravesarlo. El signo sigue siendo positivo tanto a la izquierda como a la derecha.

::grafico{f="(x-2)^2" xmin=-0.7 xmax=4.7 ymin=-0.8 ymax=7 nomi="x,y" punti="2,0,pieno" titolo="La parábola toca el eje en $2$ y permanece por encima de él en los demás puntos"}
:::

:::esempio{titolo="Un extremo que no coincide con el cero"}
El trinomio $-x^2+4x-5$ equivale a $-(x-2)^2-1$, como se comprueba al desarrollar el cuadrado en $-(x^2-4x+4)-1=-x^2+4x-5$. Como un cuadrado es siempre mayor o igual que cero, $-(x-2)^2$ vale como máximo $0$. Por tanto, el trinomio tiene un máximo de $-1$ que se alcanza en $x=2$. Así pues, el conjunto de soluciones de la inecuación $-x^2+4x-5\ge0$ es vacío, mientras que la desigualdad estricta $-x^2+4x-5<0$ se cumple para todo número real. El discriminante conduce al mismo resultado. Con $a=-1$, $b=4$ y $c=-5$ se tiene $\Delta=4^2-4(-1)(-5)=16-20=-4<0$, y como $a<0$, el trinomio es siempre negativo.

::grafico{f="-(x-2)^2-1" xmin=-0.5 xmax=4.5 ymin=-7.6 ymax=1.2 nomi="x,y" punti="2,-1,pieno" segmenti="2,0,2,-1" titolo="El punto más alto es $(2,-1)$ y queda por debajo del eje de abscisas"}
:::

## De la expresión inicial a la solución

:::esempio{#procedimento titolo="Comparar con cero y comprobar los extremos"}
Vamos a resolver $4-2x^2\ge0$.

1. Se suma $2x^2$ a ambos miembros y se obtiene $4\ge2x^2$, es decir, $2x^2\le4$.
2. Se dividen ambos miembros entre $2$, que es positivo, por lo que se conserva el sentido de la desigualdad y se obtiene $x^2\le2$, es decir, $2-x^2\ge0$.
3. La expresión $2-x^2$ es una diferencia de cuadrados porque $2=(\sqrt2)^2$, de modo que se factoriza como $(\sqrt2-x)(\sqrt2+x)$.
4. Entre $-\sqrt2$ y $\sqrt2$, ambos factores son no negativos, es decir, positivos o nulos. Fuera del intervalo, un factor es negativo y el otro, positivo.

Por tanto, se obtiene $[-\sqrt2,\sqrt2]$.

Para comprobar la solución se usa la expresión inicial $4-2x^2$. En el origen toma el valor $4$, que se admite. En ambos extremos toma el valor $4-2\cdot2=0$, admitido por $\ge$. Para $x=2$ toma el valor $4-8=-4$, que se excluye. Un **punto de prueba** es un valor que se elige dentro de un intervalo para determinar el signo de la expresión. Sirve para comprobar el signo asignado a un intervalo una vez que se han identificado todos los ceros y se ha establecido que el signo permanece constante entre dos ceros consecutivos.
:::

:::osservazione
El **grado** de una inecuación polinómica es el mayor exponente de la incógnita que queda tras pasar todos los términos al primer miembro y reducir los términos semejantes. Por ejemplo, $2x^2+3x\ge 2x^2+5$ contiene dos términos cuadráticos iguales. Al restar $2x^2$ a ambos miembros queda $3x\ge5$ y se obtiene un único valor límite $\dfrac53$. Si los términos lineales, es decir, de primer grado, también fueran iguales, quedaría una comparación entre números que se cumpliría en todo el dominio (como $0\ge-1$) o sería imposible (como $0\ge5$). La simplificación inicial permite determinar si hay que estudiar una expresión de segundo grado o resolver una inecuación de menor grado.
:::

## Fracciones y puntos excluidos

::::teorema{#fratte titolo="Estudiar el signo del cociente en su dominio"}
Una **inecuación racional** contiene la incógnita en el denominador. Para un cociente $\dfrac{P(x)}{Q(x)}$, es decir, una fracción entre dos expresiones, se exige en primer lugar $Q(x)\ne0$, porque no se puede dividir entre cero. El cociente es positivo cuando el numerador y el denominador tienen el mismo signo y negativo cuando tienen signos opuestos, como ocurre con $\dfrac{-6}{-2}=3$ y $\dfrac{6}{-2}=-3$. El cociente solo vale cero en los ceros del numerador que pertenecen al dominio.

:::dimostrazione
En el dominio se cumple $Q(x)\ne0$, de modo que $Q(x)^2$ es el cuadrado de un número distinto de cero y es estrictamente positivo. Al multiplicar ambos miembros de la comparación con cero por un número positivo, se conserva el sentido de la desigualdad. Como $\dfrac{P(x)}{Q(x)}\cdot Q(x)^2=P(x)\,Q(x)$, comparar $\dfrac{P(x)}{Q(x)}$ con cero equivale a comparar $P(x)Q(x)$ con cero. El producto muestra cómo se combinan los signos. Aunque se use directamente el producto, la condición $Q(x)\ne0$ sigue siendo necesaria porque el producto también está definido donde la fracción no lo está.
:::
::::

:::esempio{titolo="Distinguir un cero de un valor que anula el denominador"}
En $\dfrac{x+2}{x-1}\le0$, los **puntos críticos**, es decir, los valores que anulan el numerador o el denominador, son $-2$ y $1$. En $-2$ el cociente vale cero y en $1$ no está definido. El primero se puede incluir porque la comparación admite la igualdad. El segundo se excluye sea cual sea el símbolo de la desigualdad. La tabla muestra el signo de cada factor en los tres intervalos.

| Intervalo | $(-\infty,-2)$ | $(-2,1)$ | $(1,+\infty)$ |
| --- | --- | --- | --- |
| Numerador | $-$ | $+$ | $+$ |
| Denominador | $-$ | $-$ | $+$ |
| Cociente | $+$ | $-$ | $+$ |

El cociente solo es negativo en $(-2,1)$. Se añade $-2$, donde vale cero. Se obtiene $[-2,1)$. El signo del cociente cambia en $1$, pero la gráfica no tiene ningún punto con esa abscisa. En la figura, las rectas discontinuas $x=1$ y $y=1$ son **asíntotas**, rectas a las que la curva se acerca indefinidamente y que, en este ejemplo, no llega a tocar. Un valor de prueba del intervalo es $0$, para el que el cociente vale $\dfrac{2}{-1}=-2$.

::grafico{f="(x+2)/(x-1)" asintoti="x=1;y=1" xmin=-5 xmax=5 ymin=-7 ymax=7 punti="-2,0,pieno" titolo="El cociente es no positivo entre $-2$, incluido, y $1$, excluido"}
:::

:::attenzione{#buco titolo="Al simplificar se conserva el dominio inicial"}
En la fracción $\dfrac{(x-1)(x+3)}{x-1}$ se excluye $x=1$. En los puntos admitidos, el factor $x-1$ es distinto de cero, de modo que se puede simplificar en el numerador y el denominador y queda $x+3$. La comparación con cero mediante el símbolo $\ge$ da $x\ge-3$ y $x\ne1$. La solución es $[-3,1)\cup(1,+\infty)$. En $1$, la recta obtenida al simplificar tendría ordenada $4$, pero el valor de la fracción sigue sin estar definido. La figura lo indica con un círculo vacío.

::grafico{f="x+3" xmin=-4.6 xmax=3.1 ymin=-1.75 ymax=6.6 punti="-3,0,pieno;1,4,vuoto" titolo="El círculo vacío en $(1,4)$ indica el valor que sigue excluido tras la simplificación"}

Si el segundo miembro de la comparación inicial es distinto de cero, se pasan todos los términos a la izquierda y se usa un denominador común. Por ejemplo, con $x\ne1$,
$$
\frac{2}{x-1}\le1
\quad\Longleftrightarrow\quad
\frac{2}{x-1}-\frac{x-1}{x-1}\le0
\quad\Longleftrightarrow\quad
\frac{3-x}{x-1}\le0.
$$
El símbolo $\Longleftrightarrow$ indica que las dos inecuaciones tienen las mismas soluciones. El numerador $3-x$ es positivo para $x<3$ y el denominador es positivo para $x>1$.

- Para $x<1$, el cociente es negativo.
- Para $1<x<3$, es positivo.
- Para $x>3$, es negativo.

El estudio de los signos da, por tanto, $(-\infty,1)\cup[3,+\infty)$. En $3$, el cociente inicial vale $\dfrac22=1$, tal como exige la comparación no estricta.
:::

:::esempio{titolo="Un denominador positivo con un punto excluido"}
En la inecuación $\dfrac{x+1}{(x-2)^2}\ge0$, el dominio es $x\ne2$. El denominador es el cuadrado de un número distinto de cero, por lo que es estrictamente positivo para todos los valores de $x$ admitidos. Así pues, se multiplican ambos miembros por ese denominador y se obtiene $x+1\ge0$ sin cambiar el sentido de la desigualdad. La condición da $x\ge-1$, de donde se elimina $2$. El resultado es $[-1,2)\cup(2,+\infty)$. El factor cuadrático del denominador tiene el mismo signo a ambos lados del cero. Aun así, el punto $2$ separa dos intervalos porque la fracción no está definida en ese punto.
:::

## Productos y multiplicidad

:::teorema{#prodotti titolo="La paridad del exponente indica si cambia el signo"}
La **multiplicidad** de una raíz $r$ es el número de veces que aparece el factor $x-r$ en la factorización. En $(x-1)^2(x+2)$, la raíz $1$ tiene multiplicidad $2$ y la raíz $-2$ tiene multiplicidad $1$.

Si el factor $x-r$ aparece exactamente $m$ veces, el polinomio se escribe como $(x-r)^mG(x)$, con $G(r)\ne0$. El valor $G(r)$ es distinto de cero y, por la continuidad del polinomio, el signo de $G$ permanece constante cerca de $r$. En efecto, los valores de $G$ en los puntos próximos a $r$ están cerca de $G(r)$ y, por tanto, tienen su mismo signo. Cuando $m$ es impar, $x-r$ y $(x-r)^m$ tienen el mismo signo, como ocurre con $(-2)^3=-8$. Cuando $m$ es par, $(x-r)^m$ es positivo a ambos lados de $r$, como ocurre con $(-2)^2=4$ y $2^2=4$. Así pues, el signo del polinomio cambia al pasar por una raíz de multiplicidad impar y se mantiene al pasar por una raíz de multiplicidad par. Por eso una raíz de multiplicidad par puede dividir el conjunto de soluciones de una desigualdad estricta en dos partes sin que cambie el signo.
:::

:::esempio{titolo="Un cero simple y uno doble en el mismo producto"}
En $(x-1)^2(x+2)>0$, el factor cuadrático es positivo para $x\ne1$. Por tanto, el signo depende de $x+2$, que es positivo para $x>-2$. En los puntos situados a la derecha de $-2$, el producto es positivo excepto en $1$, donde se anula. La solución es $(-2,1)\cup(1,+\infty)$. Con la comparación $\ge0$ también se admitirían los dos ceros y se obtendría $[-2,+\infty)$.
:::

## Sistemas e intersección

:::definizione{#sistemi titolo="Cada valor debe cumplir todas las condiciones"}
Un **sistema de inecuaciones** es un conjunto de inecuaciones que deben cumplirse a la vez. Se escribe con una llave. Sus soluciones son las soluciones comunes, es decir, la intersección de los conjuntos de soluciones. Un extremo solo se incluye si cumple todas las inecuaciones del sistema. Por ejemplo, el sistema
$$
\begin{cases}
x>1\\
x\le4
\end{cases}
$$
tiene como solución $(1,+\infty)\cap(-\infty,4]=(1,4]$. Para condiciones alternativas unidas por «o» se utiliza la unión, porque basta con pertenecer al menos a uno de los conjuntos.
:::

:::esempio{titolo="Un intervalo y un punto aislado"}
Vamos a resolver el sistema
$$
\begin{cases}
x^2-4x+3\ge0\\
0\le x\le3
\end{cases}
$$
Como el trinomio equivale a $(x-1)(x-3)$, el primer conjunto es $(-\infty,1]\cup[3,+\infty)$. Al hallar su intersección con $[0,3]$ se obtienen $[0,1]$ y el punto aislado $3$, es decir, $S=[0,1]\cup\{3\}$. El valor $3$ cumple ambas condiciones con igualdad y debe incluirse. En la figura, la primera fila muestra la solución de la inecuación, la segunda muestra la restricción $[0,3]$ y la tercera, su intersección.

::grafico{assi=0 xmin=-1.8 xmax=4.9 ymin=-0.25 ymax=3.28 vettori="-1.47,2.66,4.53,2.66;-1.47,1.64,4.53,1.64;-1.47,0.59,4.53,0.59" area="2.74;2.58;-1.4;1|2.74;2.58;3;4.38|1.72;1.56;0;3|0.67;0.51;0;1" punti="1,2.66,pieno;3,2.66,pieno;0,1.64,pieno;3,1.64,pieno;0,0.59,pieno;1,0.59,pieno;3,0.59,pieno" etichette="0,0.15,0;1,0.15,1;3,0.15,3" titolo="El sistema conserva el intervalo $[0,1]$ y el punto aislado $3$"}
:::

:::esempio{titolo="Intersección de las soluciones de una inecuación racional y una lineal"}
Hay que resolver simultáneamente las dos condiciones $\dfrac{x-1}{x+1}>0$ y $x\le0$. La primera da $(-\infty,-1)\cup(1,+\infty)$, porque el numerador y el denominador son ambos negativos a la izquierda de $-1$ y ambos positivos a la derecha de $1$. Entre $-1$ y $1$ tienen signos opuestos. Al hallar la intersección con $(-\infty,0]$ solo queda $(-\infty,-1)$. El extremo $-1$ sigue excluido, ya que la nueva restricción solo afecta al valor de $x$ y la fracción sigue sin estar definida en ese punto. El cero también cumple la restricción $x\le0$, pero el cociente en cero vale $\dfrac{-1}{1}=-1$, por lo que el cero no cumple la primera condición.
:::

## Raíces cuadradas y restricciones del problema

:::osservazione{#domini titolo="Intersección de las condiciones de existencia"}
El **radicando** es la expresión situada bajo el signo de raíz. En los números reales no existe la raíz cuadrada de un número negativo porque ningún cuadrado es negativo. Por tanto, para la raíz cuadrada $\sqrt{A(x)}$ se exige $A(x)\ge0$. Si la raíz constituye todo el denominador o es uno de sus factores, el denominador solo puede ser distinto de cero si la raíz también lo es, por lo que se exige $A(x)>0$. Por ejemplo, $\sqrt{x^2-4}$ también está definida en los ceros $-2$ y $2$ del radicando. En $\dfrac{1}{\sqrt{x^2-4}}$ se excluyen esos dos valores y se obtiene $(-\infty,-2)\cup(2,+\infty)$.

Si la raíz es un **sumando** del denominador, es decir, uno de los términos de una suma, se comprueba el valor de la suma completa. Para $\dfrac{1}{\sqrt{x}+1}$ basta con $x\ge0$, porque en el dominio de la raíz se cumple $\sqrt x\ge0$ y, por tanto, el denominador siempre vale al menos uno. El valor $x=0$ está admitido y la fracción vale $1$.

En $\dfrac{\sqrt{(x-1)(4-x)}}{x-2}$, la condición de que el radicando sea no negativo admite $[1,4]$, porque el producto $(x-1)(4-x)$ equivale a $-(x-1)(x-4)$ y, por tanto, es no negativo entre las raíces $1$ y $4$. El denominador excluye $2$. Así pues, el dominio es $D=[1,2)\cup(2,4]$. En $1$ y en $4$, la raíz del numerador vale cero y el denominador sigue siendo distinto de cero. En la figura se incluyen los puntos rellenos $1$ y $4$ y se excluye el círculo vacío $2$.

::grafico{assi=0 xmin=-0.5 xmax=5.5 ymin=-0.85 ymax=0.9 vettori="-0.15,0,5.18,0" area="0.075;-0.075;1;2|0.075;-0.075;2;4" punti="1,0,pieno;2,0,vuoto;4,0,pieno" etichette="1,-0.35,1;2,-0.35,2;4,-0.35,4;5.01,-0.35,x" titolo="Se admiten los ceros del radicando en los extremos. El denominador excluye el punto interior $2$"}
:::

:::esempio{titolo="Valor absoluto y condición de existencia"}
El **valor absoluto** $|a|$ de un número es el propio número si $a\ge0$ y su opuesto si $a<0$, como en $|3|=3$ y $|-3|=3$. La raíz $\sqrt{(x-1)^2}$ está definida para todo número real y vale $|x-1|$, porque da la cantidad no negativa cuyo cuadrado es el radicando. Por ejemplo, con $x=-2$ se tiene $\sqrt{(-3)^2}=\sqrt9=3=|-3|$. Sin embargo, en la fracción $\dfrac{\sqrt{(x-1)^2}}{x-1}$ hay que excluir $1$. Para $x>1$, el numerador vale $x-1$, por lo que el cociente vale $1$. Para $x<1$, el numerador vale $1-x$, por lo que el cociente vale $-1$. El punto en el que se pasa de una fórmula a otra es precisamente el punto excluido.
:::

:::esempio{titolo="Un límite algebraico y una longitud positiva"}
Un rectángulo tiene lados de $x$ y $x+3$ metros y un área de $40\,\mathrm{m}^2$ como máximo. Se exige $x>0$, porque $x$ es una longitud, y también $x(x+3)\le40$. Al pasar todos los términos a la izquierda se obtiene $x^2+3x-40\le0$. Dos números cuyo producto es $-40$ y cuya suma es $3$ son $8$ y $-5$, por lo que $x^2+3x-40=(x+8)(x-5)$. En el trinomio se cumple $a=1>0$ y su valor es no positivo entre las raíces, lo que da la solución $[-8,5]$. Al hallar la intersección con $x>0$ queda $(0,5]$. Se admiten cinco metros porque el área es $5\cdot8=40\,\mathrm{m}^2$. Si el lado menor debe medir un número entero de metros, las únicas medidas posibles van de uno a cinco.
:::

## Una familia de parábolas con un parámetro

:::esempio{#parametri titolo="Comprobar el valor máximo antes de calcular los ceros"}
Un **parámetro** es una letra, en este caso $k$, que representa un número fijo cuyo valor no se especifica. La solución se expresa para cada valor posible de $k$. Se considera $k-(x-1)^2\ge0$, con $k$ real y fijo. Para todo $x$, el cuadrado es no negativo, así que el valor más alto del miembro izquierdo es $k$ y se alcanza en $x=1$. El punto más alto de la parábola, $(1,k)$, es su **vértice**.

- Para $k<0$, ni siquiera el máximo cumple la comparación y el conjunto de soluciones es vacío.
- Para $k=0$, el único valor admitido es $x=1$, que anula el cuadrado.
- Para $k>0$, la condición $(x-1)^2\le k$ da $-\sqrt k\le x-1\le\sqrt k$, es decir, $[1-\sqrt{k},1+\sqrt{k}]$.

En el último caso se incluyen ambos extremos. Por ejemplo, con $k=1$ se obtiene $[0,2]$. Si se usa el símbolo $>$, se excluyen esos dos puntos y con $k=0$ no queda ninguna solución. Por tanto, el parámetro distingue tres casos y el símbolo determina cómo se interpretan las intersecciones con el eje. En la figura, las tres parábolas corresponden a $k=-1$, $k=0$ y $k=1$.

::grafico{f="-1-(x-1)^2;-(x-1)^2;1-(x-1)^2" xmin=-1.34 xmax=3.34 ymin=-4.8 ymax=1.55 nomi="x,y" legenda="k=-1;k=0;k=1" punti="1,-1,pieno;1,0,pieno;1,1,pieno;0,0,pieno;2,0,pieno" titolo="El vértice sube al aumentar $k$. Las tres parábolas tienen, respectivamente, cero, uno y dos puntos sobre el eje"}
:::

:::esempio{titolo="Cuándo hace el parámetro que el trinomio sea siempre no negativo"}
Se buscan los valores de $k$ para los que $(k-1)x^2-2x+1\ge0$ se cumple para todos los números reales. En $x=1$, el primer miembro vale $(k-1)-2+1=k-2$. Si $k<2$, este valor es negativo, por lo que la condición $k\ge2$ es **necesaria**. Sin ella, la inecuación no se cumple para todos los números reales. Con esta condición se puede escribir el trinomio como
$$
(k-1)x^2-2x+1=(x^2-2x+1)+(k-2)x^2=(x-1)^2+(k-2)x^2.
$$
Los dos sumandos son no negativos para todo $x$, de modo que la condición también es **suficiente**. Basta para garantizar que la inecuación se cumpla para todos los números reales. Para $k=2$ queda un cuadrado que se anula en $1$. Para $k=1$, el coeficiente cuadrático es cero y se obtiene la inecuación lineal $-2x+1\ge0$, que solo se cumple para $x\le\dfrac12$.
:::
