---
titolo: "Factorización de polinomios"
sommario: "Extracción de factores comunes, identidades notables en sentido inverso, trinomios, raíces y comprobación de las factorizaciones."
---

## Extracción de un factor común a todos los términos

::::teorema{#comune titolo="Sacar factor común"}
Un **monomio** es un producto de números y letras, como $6x^2$. El número $6$ es su **coeficiente** y $2$ es el exponente de la letra $x$. Un **polinomio** es una suma de monomios, que se llaman **sumandos** o **términos** del polinomio. **Factorizar** un polinomio significa escribirlo como un producto. Las expresiones que se multiplican son los **factores**.

Con números se cumple $5\cdot2+5\cdot7=45$ y también $5\cdot(2+7)=5\cdot9=45$. El número $5$ multiplica a ambos sumandos, por lo que se escribe una sola vez delante de la suma. Esta regla es la **propiedad distributiva** y también se aplica a los polinomios. Si cada sumando de un polinomio $P$ es el producto de un mismo polinomio $M$ por otro polinomio, entonces $M$ es un **factor común** y se extrae delante de la suma. Con tres sumandos $MA$, $MB$ y $MC$ se obtiene

$$
P=MA+MB+MC=M(A+B+C).
$$

La expresión tiene la misma forma con dos sumandos o con más de tres. Esta igualdad es una **identidad**, es decir, se cumple para cualquier valor que se asigne a las letras. Se dice que la extracción de factor común es *total* porque el factor es común a todos los sumandos.

En un polinomio no nulo con coeficientes enteros, el máximo factor común es un monomio que se construye en dos pasos.

- Como parte numérica se toma el **máximo común divisor (MCD)** de los coeficientes, es decir, el mayor entero que los divide a todos. Los coeficientes se toman en **valor absoluto**, es decir, sin el signo. El valor absoluto de $-8$ es $8$.
- Para cada letra se toma el menor de los exponentes con los que aparece en los sumandos. Una letra que falta en un sumando se considera elevada a cero, porque $x^0=1$, y por tanto queda fuera del factor común.

:::dimostrazione
Por la propiedad distributiva, al multiplicar $M$ por cada sumando de $A+B+C$ se obtienen $MA$, $MB$ y $MC$, es decir, los sumandos de $P$ en el mismo orden.

Un monomio *divide* a otro monomio cuando el cociente, es decir, el resultado de la división, sigue siendo un monomio de coeficiente entero. Por ejemplo, $3x$ divide a $6x^2$ porque $6x^2=3x\cdot2x$. Un monomio divide a todos los sumandos cuando su coeficiente divide a todos los coeficientes y el exponente de cada una de sus letras es menor o igual que el que tiene esa letra en cada sumando. El MCD de los coeficientes y los exponentes mínimos satisfacen ambas condiciones.

Cualquier otro monomio que divida a todos los sumandos tiene como coeficiente un divisor común de los coeficientes, que por tanto divide a su MCD, y tiene exponentes menores o iguales que los mínimos. Por eso divide al monomio construido en los dos pasos.
:::
::::

:::esempio{titolo="Una altura común a dos rectángulos"}
En la expresión $6x^2+9x$ el MCD de los coeficientes $6$ y $9$ es $3$ y el menor exponente de $x$ es $1$. El factor común es, por tanto, $3x$. Del primer término queda $2x$, porque $3x\cdot2x=6x^2$, y del segundo queda $3$, porque $3x\cdot3=9x$. Por tanto,

$$
6x^2+9x=3x\cdot 2x+3x\cdot 3=3x(2x+3).
$$

Si $x>0$, los dos sumandos son las áreas de dos rectángulos de altura $3x$ y bases $2x$ y $3$. Al colocarlos uno junto al otro se obtiene un rectángulo de la misma altura y base $2x+3$. En la figura se ha elegido $x=2$, de modo que las dos piezas tienen bases $4$ y $3$ y altura $6$.

::struttura{linee="0,0 4,0 4,6 0,6 0,0" poligoni="4,0 7,0 7,6 4,6" riferimento=0 etichette="2,-0.55,2x;5.5,-0.55,3;-0.65,3,3x" titolo="Dos rectángulos con la misma altura"}
:::

:::attenzione
En una igualdad, el **primer miembro** es la expresión situada a la izquierda del signo igual y el **segundo miembro** es la situada a la derecha. La identidad $-4x^2-8x=-4x(x+2)$ se obtiene al reconocer los productos $-4x^2=-4x\cdot x$ y $-8x=-4x\cdot2$. Solo intervienen multiplicaciones, por lo que la identidad se cumple para todos los valores de $x$. Para $x=0$ ambos miembros valen $0$.

En cambio, la fracción $\dfrac{-4x^2-8x}{-4x}$ exige que $x\ne0$, porque para $x=0$ el denominador vale cero y la división por cero no está definida.

Un **binomio** es un polinomio de dos términos. Al sacar $-4x$ como factor común, con el signo menos, el binomio restante $x+2$ tiene los coeficientes positivos. Si se saca $4x$, se obtiene $4x(-x-2)$, que es el mismo polinomio.
:::

:::esempio{titolo="Una letra presente en un solo sumando"}
En $12x^3y+18x^2+6x^2z$ el MCD de los coeficientes $12$, $18$ y $6$ es $6$. La letra $x$ aparece con los exponentes $3$, $2$ y $2$, así que su menor potencia es $x^2$. La letra $y$ solo aparece en el primer sumando y la $z$ solo en el tercero, por lo que ninguna de las dos forma parte del factor común. El factor común es $6x^2$ y las partes que quedan son

$$
\frac{12x^3y}{6x^2}=2xy,\qquad \frac{18x^2}{6x^2}=3,\qquad \frac{6x^2z}{6x^2}=z.
$$

Se obtiene

$$
12x^3y+18x^2+6x^2z=6x^2(2xy+3+z).
$$

El término $3$ del factor restante es un **término constante**, es decir, sin letras. Procede del sumando $18x^2$, que contiene $x$ elevada exactamente al cuadrado. Si se sacara $x^3$, de $18x^2$ quedaría $\dfrac{18x^2}{x^3}=\dfrac{18}{x}$, que tiene la letra $x$ en el denominador y por ello no es un polinomio. Con el factor $6x^2$ cada parte que queda es un monomio.
:::

## Factorización por agrupación

::::teorema{#parziale titolo="El mismo factor en grupos distintos"}
En la **factorización por agrupación** se dividen los sumandos de un polinomio en grupos y, en cada grupo, se extrae un factor común a los sumandos de ese grupo. Si tras este paso los grupos se escriben como $UQ$ y $VQ$, es decir, contienen el mismo factor $Q$, su suma es

$$
UQ+VQ=Q(U+V).
$$

El factor $Q$ puede ser cualquier polinomio, incluso con varios términos, como $y+3$.

:::dimostrazione
Por la **propiedad conmutativa** del producto, al cambiar el orden de los factores el resultado sigue siendo el mismo. Por tanto, $UQ=QU$ y $VQ=QV$. Por la propiedad distributiva se puede sacar el factor $Q$ delante de la suma.

$$
UQ+VQ=QU+QV=Q(U+V).
$$

En estos pasos solo aparecen multiplicaciones y en ningún momento se divide por $Q$. Por ello, la igualdad también se cumple para los valores de las letras que hacen que $Q$ sea igual a cero.
:::
::::

:::esempio{titolo="Cuatro productos en una tabla"}
En $xy+3x+2y+6$ no hay ningún factor común a los cuatro términos. En el grupo de los dos términos que contienen $x$ se saca $x$ y se obtiene $xy+3x=x(y+3)$. En el grupo de los dos términos restantes se saca $2$ y se obtiene $2y+6=2(y+3)$. Los dos grupos contienen el mismo binomio $y+3$, que se extrae a su vez como factor común.

$$
\begin{aligned}
xy+3x+2y+6
&=x(y+3)+2(y+3)\\[6pt]
&=(x+2)(y+3).
\end{aligned}
$$

Para $x=4$ y $y=5$, la figura muestra un rectángulo dividido en cuatro partes. La base está dividida en dos segmentos de longitudes $y$ y $3$, y la altura en dos segmentos de longitudes $x$ y $2$. Las cuatro partes tienen áreas $xy$, $3x$, $2y$ y $6$, que son los cuatro términos del polinomio.

Las dos piezas de una misma fila tienen la misma altura y las dos de una misma columna tienen la misma base. Los grupos del cálculo corresponden a las dos filas. Al agrupar por columnas se tiene $xy+2y=y(x+2)$ y $3x+6=3(x+2)$, por lo que se llega al mismo producto con los factores en orden inverso, $(y+3)(x+2)$.

::struttura{linee="0,0 5,0 5,4 0,4 0,0;0,4 5,4 5,6 0,6 0,4" poligoni="5,0 8,0 8,4 5,4;5,4 8,4 8,6 5,6" riferimento=0 etichette="2.5,-0.55,y;6.5,-0.55,3;-0.65,2,x;-0.65,5,2" titolo="El producto de las dimensiones es la suma de las cuatro áreas"}
:::

:::esempio{titolo="Binomios opuestos"}
Dos polinomios son **opuestos** cuando tienen los mismos términos con todos los signos cambiados. En $3x(x-2)+4(2-x)$ los binomios $x-2$ y $2-x$ son opuestos, es decir, $2-x=-(x-2)$. Por tanto, el segundo grupo se escribe como $4(2-x)=-4(x-2)$. Ahora el primer grupo contiene $3x$ veces $x-2$ y el segundo contiene $-4$ veces ese mismo factor.

$$
\begin{aligned}
3x(x-2)+4(2-x)&=3x(x-2)-4(x-2)\\[6pt]
&=(x-2)(3x-4).
\end{aligned}
$$

Cuando la primera agrupación deja factores distintos, se cambia el orden de los sumandos. En $xy+3x+2y+6$ los grupos $xy+6$ y $3x+2y$ no tienen ningún factor común que se pueda extraer, mientras que los grupos $xy+3x$ y $2y+6$ dan ambos el binomio $y+3$.
:::

## Diferencias de cuadrados y trinomios cuadrados perfectos

::::teorema{#quadrati titolo="Identidades notables en sentido inverso"}
Un **producto notable** es un producto de polinomios cuyo resultado tiene una forma fija. Con números se cumple $7^2-3^2=49-9=40$ y también $(7-3)(7+3)=4\cdot10=40$.

Para cualquier par de polinomios $A$ y $B$ (en particular, números o monomios) se cumplen las identidades

$$
\begin{aligned}
A^2-B^2&=(A-B)(A+B),\\[4pt]
A^2+2AB+B^2&=(A+B)^2,\\[4pt]
A^2-2AB+B^2&=(A-B)^2.
\end{aligned}
$$

Leídas de izquierda a derecha, estas identidades permiten factorizar el primer miembro. Las expresiones $A$ y $B$ que se elevan al cuadrado son las **bases** de los cuadrados.

- En la primera identidad, el polinomio es una **diferencia de cuadrados**. Las bases determinan los dos factores $A-B$ y $A+B$, llamados **conjugados** porque solo se diferencian en el signo que separa los dos términos.
- En las otras dos identidades el polinomio es un **trinomio**, es decir, tiene tres términos. Dos de ellos son los cuadrados $A^2$ y $B^2$. El trinomio es el cuadrado de un binomio cuando el término central es el **doble producto** de las bases. Con $2AB$ es el cuadrado de $A+B$ y con $-2AB$ es el cuadrado de $A-B$.

En $x^2+6x+9$ las bases son $x$ y $3$ y el doble producto es $2\cdot x\cdot3=6x$, por lo que $x^2+6x+9=(x+3)^2$. Del mismo modo, $x^2-6x+9=(x-3)^2$.

:::dimostrazione
Cada producto se desarrolla multiplicando cada término del primer factor por cada término del segundo. Los **productos cruzados** son los que se forman entre $A$ y $B$. En la primera identidad los productos cruzados son $AB$ y $-AB$, por lo que su suma es cero.

$$
(A-B)(A+B)=A^2+AB-AB-B^2=A^2-B^2.
$$

Al desarrollar $(A+B)(A+B)$ se obtienen los cuadrados $A^2$ y $B^2$ y dos productos cruzados iguales a $AB$.

$$
(A+B)(A+B)=A^2+AB+AB+B^2=A^2+2AB+B^2.
$$

En el producto $(A-B)(A-B)$ los dos productos cruzados son iguales a $-AB$, mientras que $(-B)(-B)=B^2$.

$$
(A-B)(A-B)=A^2-AB-AB+B^2=A^2-2AB+B^2.
$$
:::
::::

:::esempio{titolo="La diferencia de dos áreas"}
Para $A\ge B\ge0$, el número $A^2-B^2$ es el área que queda al quitar un cuadrado de lado $B$ de un cuadrado de lado $A$. En la figura, $A=6$ y $B=2$, y el cuadrado pequeño se ha retirado de la esquina superior derecha. El área restante es $36-4=32$.

La región restante se divide en dos rectángulos. El inferior tiene base $6$ y altura $4$, y el superior tiene base $4$ y altura $2$. Al girar la pieza superior un cuarto de vuelta, su altura pasa a ser $4$ y su base pasa a ser $2$. Al colocar una junto a otra las dos piezas, que ahora tienen la misma altura, se obtiene un rectángulo de altura $6-2=4$ y anchura $6+2=8$. Su área es $4\cdot8=32$, es decir, $(A-B)(A+B)$.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;6,4 4,4 4,6" poligoni="0,0 6,0 6,4 0,4;0,4 4,4 4,6 0,6" riferimento=0 etichette="3,-0.56,6;-0.65,2,4;5,5,2" titolo="El cuadrado pequeño ocupa la esquina superior derecha"}

La misma relación se aplica al cálculo con letras. En $9x^2-16y^2$ el primer término es el cuadrado de $3x$, porque $(3x)^2=9x^2$, y el segundo es el cuadrado de $4y$, porque $(4y)^2=16y^2$. Las bases son $3x$ y $4y$, por lo que

$$
9x^2-16y^2=(3x-4y)(3x+4y).
$$
:::

:::attenzione
Un trinomio con dos términos cuadrados es el cuadrado de un binomio solo si el término central también es el que corresponde. En $x^2-4x+9$ las bases son $x$ y $3$ porque $9=3^2$. El doble producto de las bases es $2\cdot x\cdot3=6x$, por lo que $(x-3)^2=x^2-6x+9$, con término central $-6x$. En cambio, el trinomio dado tiene $-4x$, por lo que es distinto de $(x-3)^2$.

Para $x=3$ el trinomio vale $9-12+9=6$, mientras que el cuadrado vale $(3-3)^2=0$. En la gráfica, las curvas de las dos expresiones son distintas y sobre $x=3$ se han marcado los puntos de alturas $0$ y $6$.

::grafico{f="(x-3)^2;x^2-4*x+9" xmin=0 xmax=5 ymin=-1 ymax=11 punti="3,0,pieno;3,6,pieno" titolo="El cambio en el término central modifica el valor en x = 3"}
:::

## Trinomios con coeficiente principal igual a uno

::::teorema{#trinomio titolo="Suma y producto en los factores lineales"}
En $x^2+5x+6$ el **grado** de un término es el exponente de $x$. El **coeficiente principal** es el coeficiente del término de mayor grado, en este caso $1$. El término de primer grado $5x$ también se llama **lineal**. El número $6$, sin la $x$, es el **término independiente**. Un **factor lineal** es un binomio de primer grado, como $x+2$. Un polinomio con coeficiente principal $1$ se llama **mónico**.

Al multiplicar dos factores lineales mónicos se obtiene

$$
(x+2)(x+3)=x^2+3x+2x+6=x^2+5x+6.
$$

El coeficiente $5$ es la suma $2+3$ y el término independiente $6$ es el producto $2\cdot3$.

Sean $b$, $c$, $r$, $s$ **números reales**, es decir, enteros, fracciones o números como $\sqrt2$. El trinomio $x^2+bx+c$ es igual a $(x+r)(x+s)$ si y solo si

$$
\begin{cases}
r+s=b\\
rs=c
\end{cases}
$$

Para factorizar el trinomio se buscan, por tanto, dos números cuya suma sea $b$ y cuyo producto sea $c$. Cuando se buscan factores con coeficientes enteros y $c\ne0$, los dos números son divisores enteros de $c$, positivos o negativos. Se examinan entonces los pares de divisores cuyo producto es $c$ y se calcula la suma de cada par.

:::dimostrazione
Al desarrollar el producto de los dos binomios resulta

$$
(x+r)(x+s)=x^2+sx+rx+rs=x^2+(r+s)x+rs.
$$

El coeficiente de $x$ procede de los dos productos cruzados $sx$ y $rx$. El término independiente procede únicamente del producto $rs$. Dos polinomios son iguales para todo valor de $x$ solo si tienen los mismos coeficientes. Si $x^2+bx+c$ es igual a $(x+r)(x+s)$, entonces $b=r+s$ y $c=rs$. Recíprocamente, si $r+s=b$ y $rs=c$, el desarrollo anterior es precisamente $x^2+bx+c$.
:::
::::

:::osservazione
Los signos de $b$ y de $c$ indican los signos de los dos números buscados.

- Si $c>0$, los dos números tienen el mismo signo, porque su producto es positivo. Para $b>0$ ambos son positivos. En $x^2+5x+6$ son $2$ y $3$. Para $b<0$ ambos son negativos. En $x^2-12x+11$ son $-1$ y $-11$.
- Si $c<0$, los dos números tienen signos opuestos. Si los valores absolutos son distintos, la suma $b$ tiene el signo del número de mayor valor absoluto. Si son iguales, la suma es cero. En $x^2-5x-14$ los números son $2$ y $-7$, y la suma $-5$ es negativa al igual que $-7$.
- Si $c=0$, uno de los dos números es cero y el otro es $b$. El trinomio se reduce a $x^2+bx$ y al sacar factor común se obtiene $x(x+b)$. Por ejemplo, $x^2+5x=x(x+5)$.
:::

:::esempio{titolo="Pares de divisores y elección del signo"}
En $x^2-5x-14$ se buscan dos enteros cuyo producto sea $-14$ y cuya suma sea $-5$. El producto es negativo, por lo que los dos números tienen signos opuestos. La suma es negativa, por lo que el número de mayor valor absoluto es el negativo. Los divisores positivos de $14$ son $1$, $2$, $7$ y $14$, y hay que examinar dos pares.

| Par | Suma | Producto |
|---|---:|---:|
| $1,-14$ | $-13$ | $-14$ |
| $2,-7$ | $-5$ | $-14$ |

El par cuya suma es $-5$ es $2,-7$, por lo que

$$
x^2-5x-14=(x+2)(x-7).
$$

Una **raíz** de un polinomio es un valor de $x$ para el que el polinomio vale cero. La forma desarrollada $x^2-5x-14$ muestra el coeficiente $-5$ del término lineal. La forma factorizada muestra las raíces. El factor $x+2$ se anula para $x=-2$ y el factor $x-7$ para $x=7$.

La gráfica de un polinomio de segundo grado es una curva llamada **parábola**. En la figura, la parábola corta el eje $x$ en las dos raíces.

::grafico{f="(x+2)*(x-7)" xmin=-4 xmax=9 ymin=-24 ymax=24 punti="-2,0,pieno;7,0,pieno" titolo="Los dos factores permiten prever dónde corta la parábola el eje x"}
:::

:::attenzione
El número de pares de divisores es finito, por lo que se examinan todos. Cuando ninguno tiene la suma necesaria, el trinomio carece de factores lineales con coeficientes enteros. En $x^2+x+6$ el producto $6$ y la suma $1$ son positivos, por lo que los dos números tendrían que ser positivos. Los únicos pares son $1,6$ y $2,3$, cuyas sumas son $7$ y $5$. Ninguna de las dos sumas es $1$, de modo que $x^2+x+6$ no se puede descomponer en factores con coeficientes enteros.
:::

:::osservazione
En el trinomio $x^2+bx+c$ con $b=0$ falta el término lineal.

- Para $b=0$ y $c>0$ ningún par de enteros satisface las dos condiciones, porque dos enteros de producto positivo son distintos de cero y tienen el mismo signo, por lo que su suma es distinta de cero. Un ejemplo es $x^2+4$.
- Para $b=0$ y $c<0$ la suma de los dos números es cero, por lo que son opuestos, es decir, son de la forma $k$ y $-k$. Su producto es $-k^2=c$, por lo que $-c$ tiene que ser el cuadrado de un entero. En $x^2-49$ se tiene $-c=49=7^2$, las bases son $x$ y $7$, y $x^2-49=(x-7)(x+7)$.

El número $\sqrt2$ es el número real positivo cuyo cuadrado es $2$ y no es ni un entero ni una fracción. En $x^2-2$ el número $2$ no es el cuadrado de un entero, pero si se admiten coeficientes reales se obtiene $x^2-2=(x-\sqrt2)(x+\sqrt2)$. Por este motivo, el enunciado de un ejercicio indica en qué conjunto se buscan los coeficientes de los factores, es decir, entre los enteros o entre los reales.
:::

## Trinomios con coeficiente principal distinto de uno

::::teorema{#trinomio-generale titolo="Descomposición del término de primer grado"}
Sean $a$, $b$, $c$ enteros con $a\ne0$. Para descomponer $ax^2+bx+c$ en dos factores lineales con coeficientes enteros se buscan dos enteros $m$ y $n$ tales que

$$
\begin{cases}
m+n=b\\
mn=ac
\end{cases}
$$

El producto exigido es $ac$, es decir, el coeficiente principal por el término independiente. Una vez hallado un par, se escribe el término de primer grado como suma de dos términos, $bx=mx+nx$, y se factoriza por agrupación la expresión de cuatro términos obtenida.

:::dimostrazione
Una factorización siempre proporciona un par $m$, $n$. En efecto, al desarrollar un producto de dos factores lineales con coeficientes enteros se obtiene

$$
(ux+v)(wx+z)=uw\,x^2+(uz+vw)x+vz.
$$

Al comparar los coeficientes con los de $ax^2+bx+c$ se deduce que $a=uw$, $b=uz+vw$ y $c=vz$. Los números $m=uz$ y $n=vw$ tienen suma $b$ y producto $uz\cdot vw=uw\cdot vz=ac$.

Recíprocamente, de un par $m$, $n$ con $m+n=b$ y $mn=ac$ se obtiene una factorización. Se ilustra cada paso con el caso $2x^2+7x+3$, con $m=6$ y $n=1$.

1. Sea $d$ el MCD de $|a|$ y $|m|$, donde las barras indican el valor absoluto. Se escribe $a=d\,a_1$ y $m=d\,m_1$. Los enteros $a_1$ y $m_1$ son **primos entre sí**, es decir, su MCD es $1$, porque los divisores comunes ya están incluidos en $d$. En el caso numérico, $d=2$, $a_1=1$ y $m_1=3$.
2. De $mn=ac$ se deduce $d\,m_1n=d\,a_1c$. Al dividir ambos miembros por $d$ se obtiene $m_1n=a_1c$.
3. El entero $a_1$ divide al producto $m_1n$ y es primo con $m_1$. Un entero que divide a un producto y es primo con uno de sus dos factores divide al otro factor, por lo que $a_1$ divide a $n$. Se escribe $n=a_1e$, con $e$ entero. En el caso numérico, $1=1\cdot e$, por lo que $e=1$.
4. Al sustituir $n=a_1e$ en el paso 2 se tiene $m_1a_1e=a_1c$. Al dividir por $a_1$ se obtiene $c=m_1e$.
5. El trinomio con el término de primer grado descompuesto se escribe entonces

$$
\begin{aligned}
ax^2+mx+nx+c&=d\,a_1x^2+d\,m_1x+a_1e\,x+m_1e\\[6pt]
&=dx(a_1x+m_1)+e(a_1x+m_1)\\[6pt]
&=(dx+e)(a_1x+m_1).
\end{aligned}
$$

En el caso numérico, los dos grupos son $2x(x+3)$ y $1\cdot(x+3)$.
:::
::::

:::esempio{titolo="El par que permite recuperar el coeficiente lineal"}
Para $2x^2+7x+3$ el producto $ac$ es $2\cdot3=6$ y la suma que se busca es $7$. Los pares de enteros positivos cuyo producto es $6$ son $1,6$ y $2,3$, y sus sumas son $7$ y $5$. Por tanto, se escribe $7x$ como $6x+x$ y se saca $2x$ como factor común de los dos primeros términos.

$$
\begin{aligned}
2x^2+7x+3&=2x^2+6x+x+3\\[6pt]
&=2x(x+3)+(x+3)\\[6pt]
&=(2x+1)(x+3).
\end{aligned}
$$

En el segundo grupo se extrae el factor $1$, porque $x+3=1\cdot(x+3)$. Para comprobar el resultado, los productos cruzados de $(2x+1)(x+3)$ son $2x\cdot3=6x$ y $1\cdot x=x$, que suman $7x$.

El factor $x+3$ vale cero para $x=-3$. El factor $2x+1$ vale cero cuando $2x=-1$, es decir, para $x=-\dfrac12$. Esta raíz es una fracción porque el coeficiente de $x$ en el factor es $2$. La gráfica corta el eje $x$ en estos dos puntos.

::grafico{f="(2*x+1)*(x+3)" xmin=-4 xmax=1 ymin=-4 ymax=12 punti="-3,0,pieno;-0.5,0,pieno" titolo="Una raíz entera y otra fraccionaria en el mismo trinomio"}
:::

:::esempio{titolo="Una decisión previa cuando el coeficiente principal es negativo"}
En $-4x^2+5x+6$ el coeficiente principal es negativo. Se saca $-1$ como factor común, es decir, se cambia el signo de cada término y se escribe un signo menos delante, con lo que se obtiene $-4x^2+5x+6=-(4x^2-5x-6)$. En el trinomio $4x^2-5x-6$ el producto del coeficiente principal por el término independiente es $4\cdot(-6)=-24$ y la suma buscada es $-5$. Los números $-8$ y $3$ tienen producto $-24$ y suma $-5$, por lo que $-5x=-8x+3x$.

$$
\begin{aligned}
-4x^2+5x+6&=-(4x^2-8x+3x-6)\\[6pt]
&=-\bigl(4x(x-2)+3(x-2)\bigr)\\[6pt]
&=-(4x+3)(x-2).
\end{aligned}
$$

El signo menos extraído al principio multiplica a todo el producto, por lo que se conserva en el resultado. Para $x=0$ el resultado vale $-(0+3)(0-2)=-3\cdot(-2)=6$, que coincide con el término independiente del trinomio inicial. El término de mayor grado del resultado es $-(4x\cdot x)=-4x^2$, con el signo negativo del trinomio inicial.
:::

## Factorizaciones en varios pasos

:::esempio{#completa titolo="Extraer el monomio y estudiar el factor restante"}
Factorizar *completamente* un polinomio significa continuar hasta que ningún factor se pueda seguir descomponiendo. En $3x^3-3x$ se extrae primero el monomio común $3x$. El factor restante, $x^2-1$, tiene dos términos separados por un signo menos y el número $1$ es un cuadrado, porque $1=1^2$. Se trata, por tanto, de una diferencia de cuadrados de bases $x$ y $1$.

$$
\begin{aligned}
3x^3-3x&=3x(x^2-1)\\[6pt]
&=3x(x-1)(x+1).
\end{aligned}
$$

El factor $3x$ extraído en el primer paso se conserva en el segundo, en el que se factoriza $x^2-1$. Las tres raíces proceden de tres factores distintos. El factor $3x$ vale cero para $x=0$, el factor $x-1$ para $x=1$ y el factor $x+1$ para $x=-1$. La gráfica corta el eje $x$ en estos tres puntos.

::grafico{f="3*x^3-3*x" xmin=-1.7 xmax=1.7 ymin=-10 ymax=10 punti="-1,0,pieno;0,0,pieno;1,0,pieno" titolo="El factor extraído da la raíz situada en el origen"}
:::

:::osservazione
En $x^4-16$ el primer término es el cuadrado de $x^2$, porque $(x^2)^2=x^4$, y el segundo es el cuadrado de $4$. Tras el primer paso, el factor $x^2-4$ sigue siendo una diferencia de cuadrados, con bases $x$ y $2$.

$$
\begin{aligned}
x^4-16&=(x^2-4)(x^2+4)\\[6pt]
&=(x-2)(x+2)(x^2+4).
\end{aligned}
$$

El cuadrado de un número real es mayor o igual que cero, por lo que $x^2+4\ge4$ para todo $x$ real. Un factor lineal con coeficientes reales, como $x-k$, vale cero para $x=k$ y, por tanto, daría una raíz real. Como $x^2+4$ carece de raíces reales, también carece de factores lineales con coeficientes reales.

La misma comprobación se aplica a un trinomio que tenga término de primer grado, una vez escrito como el cuadrado de un binomio más un número. Esta operación se llama **completar el cuadrado**. En $x^2-8x+20$ el término $-8x$ es el doble producto de $x$ y $-4$, y $(x-4)^2=x^2-8x+16$. Como $20=16+4$, se tiene $x^2-8x+20=(x-4)^2+4$. Por tanto, el trinomio vale como mínimo $4$, así que carece de raíces reales y de factores lineales con coeficientes reales.

También $x^4-5x^2+4$ contiene el cuadrado de $x^2$. Al hacer $u=x^2$ se obtiene el trinomio $u^2-5u+4=(u-1)(u-4)$. Volviendo a $x$, se tiene $x^4-5x^2+4=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2)$.

El punto en el que termina una factorización depende, por tanto, del conjunto en el que se buscan los coeficientes y del grado de los factores restantes.
:::

## Ceros y signo de los productos

::::teorema{#zeri titolo="Anulación del producto y factores repetidos"}
Un polinomio *se anula* en un número cuando su valor en ese número es cero. Se considera un producto de polinomios con coeficientes reales evaluado para valores reales de $x$. Por la **propiedad del producto nulo**, todo cero del producto es un cero de al menos uno de los factores y todo cero de un factor es un cero del producto. Por tanto, los ceros de $(x+11)(x-1)$ son $-11$ y $1$.

Un **intervalo** es un tramo de la recta numérica, como el comprendido entre dos ceros. El signo del producto en un intervalo se obtiene a partir de los signos de todos los factores mediante la **regla de los signos**. Si ningún factor es cero, el producto es negativo cuando hay un número impar de factores negativos y, en caso contrario, es positivo.

Un factor está *repetido* cuando aparece varias veces, como $x-1$ en $(x-1)^2$. Cuando un factor lineal aparece con un exponente par y los demás factores no se anulan en su raíz, el producto tiene el mismo signo a ambos lados de esa raíz. Si el factor lineal aparece una sola vez y los demás no se anulan en su raíz, esta se llama **cero simple**.

:::dimostrazione
Si un factor vale cero, el producto vale cero, como en $3\cdot0=0$. Si todos los factores son distintos de cero, su producto también es distinto de cero.

Un factor lineal $x-k$ es negativo para $x<k$ y positivo para $x>k$, por lo que solo cambia de signo en su cero $k$. Entre dos ceros consecutivos del producto, cada factor lineal mantiene el mismo signo y, por la regla de los signos, el producto también lo mantiene.

Un factor elevado a un exponente par es el producto de un número par de factores iguales, por lo que, salvo en su cero, es positivo por la regla de los signos.
:::
::::

:::esempio{titolo="Una raíz con cambio de signo y otra sin él"}
Un cero de un polinomio también se llama **raíz**. Para $P(x)=(x-1)^2(x+2)$ los ceros son $1$, que procede del factor $(x-1)^2$, y $-2$, que procede del factor $x+2$. Los dos ceros dividen la recta en tres intervalos. La tabla muestra en cada intervalo el signo de los dos factores y del producto.

| Intervalo | $(x-1)^2$ | $x+2$ | $P(x)$ |
|---|---:|---:|---:|
| $x<-2$ | $+$ | $-$ | $-$ |
| $-2<x<1$ | $+$ | $+$ | $+$ |
| $x>1$ | $+$ | $+$ | $+$ |

A la izquierda de $-2$ el factor lineal $x+2$ es negativo y a la derecha es positivo, por lo que el producto cambia de signo en $-2$. En las proximidades de $1$, a ambos lados de ese punto, los dos factores son positivos, por lo que el producto sigue siendo positivo. Por tanto, en la gráfica la curva atraviesa el eje $x$ en $-2$ y en $1$ toca el eje sin pasar por debajo de él.

::grafico{f="(x-1)^2*(x+2)" xmin=-3 xmax=2.4 ymin=-17 ymax=12 punti="-2,0,pieno;1,0,pieno" titolo="El producto solo cambia de signo en el cero simple"}
:::

## MCD y mcm de monomios

::::teorema{#mcd-mcm titolo="Comparación de coeficientes y exponentes"}
En el caso de los números, el máximo común divisor (MCD) de $12$ y $18$ es $6$, el mayor entero que divide a ambos. El **mínimo común múltiplo (mcm)** de $12$ y $18$ es $36$, el menor entero positivo que es múltiplo de ambos.

Los mismos conceptos se aplican a dos monomios con coeficientes enteros positivos.

- El **MCD de los dos monomios** tiene como coeficiente el MCD de los coeficientes y, para cada letra, el menor de los dos exponentes.
- El **mcm de los dos monomios** tiene como coeficiente el mcm de los coeficientes y, para cada letra, el mayor de los dos exponentes.

Una letra que falta en un monomio se considera elevada a cero. Para $4x$ y $6xz$ el MCD es $2x$ y el mcm es $12xz$.

:::dimostrazione
Un divisor común tiene un coeficiente que divide a ambos coeficientes y, para cada letra, un exponente menor o igual que los dos exponentes dados. El MCD de los coeficientes y los exponentes mínimos son los mayores valores que satisfacen estas condiciones.

En cambio, un múltiplo común tiene un coeficiente múltiplo de ambos coeficientes y, para cada letra, un exponente mayor o igual que los dos exponentes dados. El mcm de los coeficientes y los exponentes máximos son los menores valores que satisfacen estas condiciones.
:::
::::

:::esempio{titolo="Por qué se usan el mínimo y el máximo"}
Se consideran $12x^3y^2$ y $18x^2y^4$. En un divisor común, la letra $x$ aparece a lo sumo elevada al cuadrado, porque el segundo monomio solo contiene $x^2$. En un múltiplo común, la letra $y$ aparece como mínimo elevada a la cuarta potencia, porque el segundo monomio contiene $y^4$. La comparación completa es

$$
\begin{aligned}
\operatorname{MCD}(12x^3y^2,18x^2y^4)&=6x^2y^2,\\[4pt]
\operatorname{mcm}(12x^3y^2,18x^2y^4)&=36x^3y^4.
\end{aligned}
$$

Al dividir los dos monomios por el MCD se obtienen los cocientes $2x$ y $3y^2$, porque $12x^3y^2=6x^2y^2\cdot2x$ y $18x^2y^4=6x^2y^2\cdot3y^2$. El MCD hallado es, por tanto, un factor de ambos monomios. El mcm se obtiene multiplicando el primer monomio por $3y^2$ o el segundo por $2x$, porque $12x^3y^2\cdot3y^2=36x^3y^4$ y $18x^2y^4\cdot2x=36x^3y^4$.

La misma comparación sirve para elegir el denominador común de dos fracciones algebraicas, es decir, fracciones con polinomios en el numerador y en el denominador.
:::

:::osservazione{titolo="Cálculo del mcm a partir del producto y del MCD"}
Un número primo es un entero mayor que $1$ y divisible únicamente por $1$ y por sí mismo. Los **factores primos** de un entero son los números primos que lo dividen, como $2$ y $3$ en $12=2^2\cdot3$ y en $18=2\cdot3^2$. Para cada factor primo de los coeficientes y para cada letra, el menor exponente sumado al mayor da la suma de los dos exponentes iniciales. En el producto de dos potencias de la misma base se suman los exponentes. Por tanto, para dos monomios $M$ y $N$ con coeficientes enteros positivos,

$$
\operatorname{MCD}(M,N)\cdot\operatorname{mcm}(M,N)=MN.
$$

De esta identidad se deduce el mcm cuando se conocen el producto y el MCD. Si el producto es $60x^5y^3$ y el MCD es $2x^2y$, se dividen los coeficientes y se restan los exponentes de cada letra.

$$
\operatorname{mcm}(M,N)=\frac{60x^5y^3}{2x^2y}=30x^{5-2}y^{3-1}=30x^3y^2.
$$

La identidad también se cumple cuando una letra aparece solo en uno de los dos monomios. En ese caso su menor exponente es cero y el mayor es el exponente con el que aparece la letra, por lo que toda la potencia pasa al mcm.
:::

## Comprobación de una factorización

:::osservazione{#controlli titolo="Comprobar todos los coeficientes"}
**Desarrollar** un producto significa efectuar las multiplicaciones y sumar los términos con la misma potencia de $x$. Una factorización es correcta cuando el desarrollo del producto tiene los mismos coeficientes que el polinomio dado. Se comparan el coeficiente principal, los términos intermedios y el término independiente. Por ejemplo,

$$
(2x-1)(x+4)=2x^2+8x-x-4=2x^2+7x-4.
$$

El coeficiente principal es $2$, el término lineal es $8x-x=7x$ y el término independiente es $-4$. Por tanto, el producto $(2x-1)(x+4)$ es una factorización de $2x^2+7x-4$.
:::

:::attenzione
Sustituir $x$ por un número es una comprobación parcial. Si las dos expresiones dan valores distintos, la factorización contiene un error. Si dan el mismo valor para uno o dos números, queda por comparar el desarrollo.

Las expresiones $x^2-1$ y $x-1$ valen ambas $-1$ en $x=0$ y ambas valen cero en $x=1$. En cambio, en $x=2$ valen $3$ y $1$. Por tanto, las dos primeras comprobaciones eran insuficientes para concluir que las dos expresiones eran iguales para todo $x$. En la gráfica, las dos curvas tienen en común los puntos situados sobre $x=0$ y $x=1$ y presentan alturas distintas sobre $x=2$.

::grafico{f="x^2-1;x-1" xmin=-1.5 xmax=3 ymin=-3 ymax=8 punti="0,-1,pieno;1,0,pieno;2,3,pieno;2,1,pieno" titolo="Dos puntos comunes y valores distintos para x = 2"}
:::
