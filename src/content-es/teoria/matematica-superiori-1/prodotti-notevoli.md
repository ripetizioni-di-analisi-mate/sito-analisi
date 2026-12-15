---
titolo: "Productos notables"
sommario: "Identidades, demostraciones y aplicaciones de los cuadrados y los cubos para reconocer y transformar una expresión."
---

## Identidades e igualdades particulares

:::definizione{#identita titolo="Identidades entre expresiones"}

Una **expresión algebraica** es una combinación de números, letras y operaciones, como $x(x+2)$ o $x^2+2x$. Cada letra representa un **número real**, es decir, un número cualquiera, ya sea positivo, negativo o cero, entero, fraccionario o decimal.

Una **identidad** es una igualdad entre dos expresiones que se cumple para *cualquier* valor que se asigne a las letras. Por ejemplo, $x(x+2)=x^2+2x$ es una identidad. Para $x=3$ las dos expresiones valen $3\cdot5=15$ y $9+6=15$. Para $x=-1$ valen $(-1)\cdot1=-1$ y $1-2=-1$.

Estas comprobaciones solo se refieren a dos valores. La igualdad se cumple para todos los valores de $x$ por la **propiedad distributiva**. Para multiplicar un número por una suma, se multiplica el número por cada término de la suma y se suman los resultados. En símbolos, $x(x+2)=x\cdot x+x\cdot2=x^2+2x$.

- Los **sumandos** son los términos de una suma. Los **factores** son los términos de una multiplicación. En $x(x+2)$ los factores son $x$ y $x+2$, y los sumandos de $x+2$ son $x$ y $2$.
- Un **monomio** es un producto de un número y una o varias letras, como $4x^2$ o $-12x$. El número es el **coeficiente** del monomio. Un monomio sin letras, como $9$, se llama **término independiente**.
- Un **polinomio** es una suma de monomios, como $4x^2-12x+9$. Un polinomio de dos monomios es un **binomio** y uno de tres monomios es un **trinomio**.

En un polinomio las letras solo aparecen en sumas y productos, por lo que a cada letra se le puede asignar cualquier valor real. Los **productos notables** son identidades entre polinomios que dan el resultado de algunas multiplicaciones muy frecuentes, como el cuadrado de un binomio, sin tener que repetir el cálculo cada vez.

Dos expresiones relacionadas por una identidad pueden sustituirse la una por la otra dentro de una suma, un producto o una fórmula. Como tienen el mismo valor para cualquier valor de las letras, el resultado del cálculo no cambia.

:::

:::attenzione{titolo="Un valor favorable y un contraejemplo"}

Las expresiones $(x+2)^2$ y $x^2+4$ tienen el mismo valor para $x=0$, porque $(0+2)^2=4$ y $0^2+4=4$. En cambio, para $x=1$ valen $(1+2)^2=9$ y $1^2+4=5$.

La igualdad para $x=0$ se refiere a un solo valor. Un **contraejemplo** es un valor de las letras para el que una igualdad es falsa. El valor $x=1$ es un contraejemplo, y basta un solo contraejemplo para concluir que $(x+2)^2=x^2+4$ no es una identidad.

La diferencia entre los dos valores obtenidos para $x=1$ es $9-5=4$, es decir, $2\cdot1\cdot2$. Es el valor del término $2\cdot x\cdot2=4x$, que aparece en $(x+2)^2=x^2+4x+4$ y falta en $x^2+4$. Este término es el doble producto del cuadrado de un binomio.

En la gráfica, las dos curvas pasan por el punto de abscisa $x=0$ y altura $4$. En $x=1$, un segmento vertical de longitud $4$ une las alturas $9$ y $5$.

::grafico{f="(x+2)^2;x^2+4" xmin=-1.5 xmax=2.5 ymin=-1 ymax=21 punti="0,4,pieno;1,9,pieno;1,5,pieno" segmenti="1,5,1,9" titolo="Las curvas coinciden en $x=0$ y tienen valores distintos en $x=1$"}

:::

## Cuadrado de un binomio

::::teorema{#quadrati titolo="Cuadrado de una suma y de una diferencia"}

El cuadrado de un número es el número multiplicado por sí mismo, por ejemplo, $13^2=13\cdot13=169$. Para todos los números reales $a$ y $b$ se cumplen las dos identidades siguientes. En símbolos se escribe $a,b\in\mathbb R$, donde $\mathbb R$ es el conjunto de los números reales y $\in$ se lee «pertenece a».

$$
\begin{aligned}
(a+b)^2&=a^2+2ab+b^2,\\[6pt]
(a-b)^2&=a^2-2ab+b^2.
\end{aligned}
$$

**Desarrollar** un producto o una potencia significa efectuar las multiplicaciones hasta obtener una suma de monomios. La suma obtenida es el **desarrollo**. En el desarrollo de $(a+b)^2$ aparecen los cuadrados $a^2$ y $b^2$ de los dos términos y el **término cruzado** $2ab$, es decir, el término que contiene tanto $a$ como $b$. El término cruzado es dos veces el producto $ab$ y por eso se llama **doble producto**.

En el segundo desarrollo, el término cruzado lleva el signo menos porque contiene el factor $-b$ una sola vez. El cuadrado $b^2$ lleva el signo más en ambas fórmulas, porque $(-b)^2=(-b)\cdot(-b)=b^2$.

:::dimostrazione

Por definición de cuadrado, $(a+b)^2=(a+b)(a+b)$. Por la propiedad distributiva se multiplica cada sumando del primer binomio por cada sumando del segundo y se obtienen cuatro productos.

$$
\begin{aligned}
(a+b)^2&=(a+b)(a+b)\\[6pt]
&=a^2+ab+ba+b^2\\[6pt]
&=a^2+2ab+b^2.
\end{aligned}
$$

En el último paso se usa la propiedad conmutativa de la multiplicación, $ab=ba$, por lo que $ab+ba=2ab$.

Como $-b$ también es un número real, la fórmula que acabamos de demostrar se aplica a la suma $a+(-b)$, que es igual a $a-b$.

$$
\begin{aligned}
(a-b)^2&=a^2+2\cdot a\cdot(-b)+(-b)^2\\[6pt]
&=a^2-2ab+b^2.
\end{aligned}
$$

:::

::::

:::esempio{titolo="El cuadrado dividido en cuatro regiones"}

Cuando $a$ y $b$ son positivos (en símbolos, $a,b>0$), los dos números se interpretan como longitudes. El área de un cuadrado es el producto de la longitud del lado por sí misma, por lo que el cuadrado de lado $a+b$ tiene área $(a+b)^2$.

Cada lado del cuadrado se divide en un segmento de longitud $a$ y otro de longitud $b$. Una línea vertical y otra horizontal que pasan por los puntos de división forman cuatro regiones.

- Dos regiones, situadas en esquinas opuestas, son cuadrados de lados $a$ y $b$. Sus áreas son $a^2$ y $b^2$.
- Las otras dos regiones son rectángulos de lados $a$ y $b$. Cada uno tiene área $ab$, por lo que juntos tienen área $2ab$.

El área del cuadrado grande es la suma de las cuatro áreas, es decir, $a^2+2ab+b^2$. Por ejemplo, con $a=4$ y $b=2$ el lado mide $6$ y el área es $6^2=36=16+8+8+4$.

La figura requiere longitudes positivas. La demostración mediante la propiedad distributiva también es válida cuando $a$ o $b$ es cero o negativo.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,4 6,4" poligoni="4,0 6,0 6,4 4,4;0,4 4,4 4,6 0,6" etichette="2,2,a²;5,2,ab;2,5,ab;5,5,b²;2,-0.65,a;5,-0.65,b;-0.65,2,a;-0.65,5,b" riferimento=0 titolo="Los dos rectángulos tienen la misma área"}

:::

:::esempio{titolo="Dos términos con coeficientes"}

El binomio $2x-3$ es la suma de los términos $2x$ y $-3$, cada uno con su signo. Por tanto, en la fórmula $(a+b)^2=a^2+2ab+b^2$ se toma $a=2x$ y $b=-3$.

- El cuadrado del primer término es $(2x)^2=2x\cdot2x=4x^2$. También se eleva al cuadrado el coeficiente $2$.
- El doble producto es $2\cdot2x\cdot(-3)=-12x$. Su coeficiente es negativo porque contiene el factor negativo $-3$ una sola vez.
- El cuadrado del segundo término es $(-3)^2=(-3)\cdot(-3)=9$. Es positivo porque contiene dos veces el factor negativo.

$$
(2x-3)^2=4x^2-12x+9.
$$

Para $x=1$ el binomio vale $2\cdot1-3=-1$ y su cuadrado vale $(-1)^2=1$. El desarrollo da el mismo valor, $4-12+9=1$, lo que confirma los signos de los tres términos.

:::

:::attenzione{titolo="Opuesto del cuadrado y cuadrado del opuesto"}

El **opuesto** de un número es el número con el signo cambiado. El opuesto de $5$ es $-5$. El binomio $3-x$ es el opuesto de $x-3$, porque $-(x-3)=-x+3=3-x$.

Las expresiones $-(x-3)^2$ y $(3-x)^2$ indican dos cálculos distintos.

- En $-(x-3)^2$ se calcula primero el cuadrado de $x-3$ y después se cambia el signo del resultado. Se obtiene el opuesto de un cuadrado, que es negativo o cero.
- En $(3-x)^2$ se eleva al cuadrado el opuesto de $x-3$. Dos números opuestos tienen el mismo cuadrado, por lo que $(3-x)^2=(x-3)^2$. El resultado es positivo o cero.

Un número negativo o nulo y un número positivo o nulo solo son iguales si ambos valen cero. Por tanto, las dos expresiones tienen el mismo valor únicamente para $x=3$, donde $x-3=0$, aunque se diferencian en el signo de todo el cuadrado. En cambio, un valor para el que el binomio es distinto de cero da dos resultados diferentes. Para $x=0$ la primera expresión vale $-(0-3)^2=-9$ y la segunda $(3-0)^2=9$, por lo que las dos expresiones no están relacionadas por una identidad.

:::

## Suma por diferencia

::::teorema{#somma-differenza titolo="Diferencia de cuadrados"}

Para $a,b\in\mathbb R$ se cumple la identidad

$$
(a+b)(a-b)=a^2-b^2.
$$

Los dos factores tienen el mismo primer sumando $a$, mientras que los segundos sumandos $b$ y $-b$ son opuestos. El producto es el cuadrado del término común menos el cuadrado del término que cambia de signo. La identidad también se cumple si los factores se escriben en orden inverso, porque $(a-b)(a+b)=(a+b)(a-b)$.

Leída de derecha a izquierda, la identidad transforma la diferencia entre dos cuadrados en un producto, es decir, en su **forma factorizada**. Por ejemplo, $x^2-9=x^2-3^2=(x+3)(x-3)$.

:::dimostrazione

Por la propiedad distributiva se multiplica cada sumando de $a+b$ por cada sumando de $a-b$ y se obtienen cuatro productos.

$$
\begin{aligned}
(a+b)(a-b)&=a^2-ab+ba-b^2\\[6pt]
&=a^2-b^2.
\end{aligned}
$$

Como $ab=ba$, los productos cruzados $-ab$ y $+ba$ son opuestos, por lo que su suma es cero y quedan $a^2$ y $-b^2$.

:::

::::

:::esempio{titolo="De la figura en L a un rectángulo"}

Un cuadrado de lado $7$ tiene área $7^2=49$. De una de sus esquinas se quita un cuadrado de lado $2$, cuya área es $2^2=4$. Queda una figura en forma de L, de área $49-4=45$.

La figura en L se divide en dos rectángulos.

- El primero tiene lados $7$ y $7-2=5$, por lo que su área es $35$.
- El segundo tiene lados $5$ y $2$, por lo que su área es $10$.

Se gira el segundo rectángulo y se une al primero por un lado de longitud $5$. Las dos piezas forman un único rectángulo de lados $7+2=9$ y $7-2=5$. Su área es $9\cdot5=45$, igual al área de la figura en L. En símbolos, $7^2-2^2=(7+2)(7-2)$.

Se puede hacer el mismo corte con dos longitudes cualesquiera $a$ y $b$, con $a$ mayor que $b$ y $b$ positivo (en símbolos, $a>b>0$). Se obtiene $a^2-b^2=(a+b)(a-b)$.

::struttura{poligoni="0,0 7,0 7,5 0,5;0,5 5,5 5,7 0,7" tratteggi="5,5 7,5 7,7 5,7 5,5" etichette="3.5,2.5,35;2.5,6,10;3.5,-0.65,7;-0.65,2.5,5;6,6,4" riferimento=0 titolo="La zona rayada de área $4$ es el cuadrado que se ha quitado"}

::struttura{poligoni="0,0 7,0 7,5 0,5;7,0 9,0 9,5 7,5" etichette="3.5,2.5,35;8,2.5,10;3.5,-0.6,7;8,-0.6,2;-0.65,2.5,5" riferimento=0 titolo="Las dos piezas forman un rectángulo de área $45$"}

:::

:::esempio{titolo="Términos completos con varias letras"}

En el producto $(3x+2y)(3x-2y)$, el término común a los dos factores es $3x$ y el término que cambia de signo es $2y$. Por tanto, se toma $a=3x$ y $b=2y$. Cada término se eleva al cuadrado íntegramente, incluido el coeficiente, y se obtiene $(3x)^2=9x^2$ y $(2y)^2=4y^2$.

$$
(3x+2y)(3x-2y)=9x^2-4y^2.
$$

Para comprobarlo se pueden tomar valores de $x$ y $y$ tales que $3x=2y$, por ejemplo, $x=2$ y $y=3$. El segundo factor vale $6-6=0$, por lo que el producto vale cero. El desarrollo da $9\cdot4-4\cdot9=36-36=0$. El producto es cero porque uno de los factores es cero y el desarrollo es cero porque los dos cuadrados son iguales.

:::

## Cubo de un binomio

::::teorema{#cubi titolo="Cuatro términos en el desarrollo del cubo"}

El cubo de un número es el producto de tres factores iguales a ese número, por ejemplo, $4^3=4\cdot4\cdot4=64$. Para $a,b\in\mathbb R$ se cumplen las identidades siguientes.

$$
\begin{aligned}
(a+b)^3&=a^3+3a^2b+3ab^2+b^3,\\[6pt]
(a-b)^3&=a^3-3a^2b+3ab^2-b^3.
\end{aligned}
$$

La segunda fórmula se obtiene de la primera escribiendo $-b$ en lugar de $b$, porque $a-b=a+(-b)$. Los signos dependen del número de veces que aparece el factor $-b$ en cada término.

- En $3a^2b$ el factor $b$ aparece una vez, por lo que el término pasa a ser $-3a^2b$.
- En $3ab^2$ el factor $b$ aparece dos veces. Como $(-b)^2=b^2$, el término sigue siendo $3ab^2$.
- En $b^3$ el factor $b$ aparece tres veces. Como $(-b)\cdot(-b)\cdot(-b)=-b^3$, el término pasa a ser $-b^3$.

Esta comparación es válida cualquiera que sea el signo de $a$ y de $b$.

:::dimostrazione

Se escribe $(a+b)^3=(a+b)^2(a+b)$ y se sustituye $(a+b)^2$ por su desarrollo. Por la propiedad distributiva se multiplican los tres términos del desarrollo primero por $a$ y después por $b$. Por último, se suman los términos con las mismas letras y los mismos exponentes, con lo que se obtiene $2a^2b+a^2b=3a^2b$ y $ab^2+2ab^2=3ab^2$.

$$
\begin{aligned}
(a+b)^3
&=(a^2+2ab+b^2)(a+b)\\[6pt]
&=a^3+2a^2b+ab^2\\[-1pt]
&\quad{}+a^2b+2ab^2+b^3\\[6pt]
&=a^3+3a^2b+3ab^2+b^3.
\end{aligned}
$$

Al escribir $-b$ en lugar de $b$ se obtiene el desarrollo de $(a-b)^3$.

:::

::::

:::esempio{titolo="De las secciones del cubo a los volúmenes"}

Un cubo de arista $4$ tiene volumen $4^3=64$. Se escribe $4=3+1$ y se divide cada arista en un segmento de longitud $3$ y otro de longitud $1$.

Una **sección** del cubo es la figura que se obtiene al cortarlo con un plano paralelo a una cara y es un cuadrado de lado $4$. La figura muestra una sección dividida en cuatro regiones de áreas $9$, $3$, $3$ y $1$, como en el cuadrado de un binomio con $a=3$ y $b=1$.

El cubo está formado por dos capas superpuestas, una de espesor $3$ y otra de espesor $1$, y cada capa está dividida como la sección. El volumen de cada pieza es el área de su región multiplicada por el espesor de la capa.

- La capa de espesor $3$ contiene piezas de volumen $9\cdot3=27$, $3\cdot3=9$, $3\cdot3=9$ y $1\cdot3=3$.
- La capa de espesor $1$ contiene piezas de volumen $9$, $3$, $3$ y $1$.

Al agrupar los volúmenes iguales, las ocho piezas dan $27+3\cdot9+3\cdot3+1=64$. Con $a=3$ y $b=1$ estos números son $a^3=27$, $a^2b=9$, $ab^2=3$ y $b^3=1$.

En el producto $(a+b)(a+b)(a+b)$, cada término se forma eligiendo $a$ o $b$ de cada uno de los tres factores. Para $a^2b$ se elige $b$ de un solo factor, que se puede escoger de $3$ maneras. Para $ab^2$ se elige $b$ de dos factores, es decir, se deja fuera un solo factor, que también se puede elegir de $3$ maneras. Por eso los dos términos centrales tienen el mismo coeficiente $3$.

::struttura{linee="0,0 4,0 4,4 0,4 0,0;3,0 3,4;0,3 4,3" poligoni="0,0 3,0 3,3 0,3;3,3 4,3 4,4 3,4" etichette="1.5,1.5,9;3.5,1.5,3;1.5,3.5,3;3.5,3.5,1;1.5,-0.46,3;3.5,-0.46,1" riferimento=0 titolo="Áreas de la sección que se multiplican por el espesor de la capa"}

:::

:::esempio{titolo="Por qué el término lineal del cubo puede ser positivo"}

Para desarrollar $(2x-3)^3$ se usa la fórmula del cubo de una diferencia con $a=2x$ y $b=3$.

$$
\begin{aligned}
(2x-3)^3
&=(2x)^3-3\cdot(2x)^2\cdot3+3\cdot2x\cdot3^2-3^3\\[6pt]
&=8x^3-36x^2+54x-27.
\end{aligned}
$$

El término $-36x^2$ contiene dos factores $2x$ y un solo factor $-3$, por lo que su coeficiente es negativo. El **término lineal** es el término de primer grado, es decir, aquel en el que $x$ aparece sin exponente escrito. Aquí es $54x$ y contiene un factor $2x$ y dos factores $-3$. El producto $(-3)\cdot(-3)=9$ es positivo, por lo que el coeficiente $54$ es positivo.

El coeficiente $54$ es positivo, mientras que el valor de $54x$ depende de $x$. Para $x=-1$, por ejemplo, el término vale $54\cdot(-1)=-54$. El signo del coeficiente y el signo del valor del término son, por tanto, dos datos distintos.

:::

## Cuadrado de una suma de tres términos

::::teorema{#trinomio titolo="Tres cuadrados y tres dobles productos"}

Para $a,b,c\in\mathbb R$ se cumple la identidad

$$
\begin{aligned}
(a+b+c)^2&=a^2+b^2+c^2\\[6pt]
&\quad{}+2ab+2ac+2bc.
\end{aligned}
$$

El desarrollo contiene el cuadrado de cada uno de los tres términos y el doble producto de cada uno de los tres pares, formados por $a$ y $b$, $a$ y $c$, $b$ y $c$. Cada par da dos productos iguales, por ejemplo, $ab$ y $ba$, cuya suma es $2ab$.

Si un término es negativo, interviene con su signo en cada uno de los dos pares que lo contienen.

:::dimostrazione

Se considera $a+b$ como un único término. El trinomio $a+b+c$ es entonces la suma de los dos términos $(a+b)$ y $c$, y a esta suma se le aplica la fórmula del cuadrado de un binomio.

$$
\begin{aligned}
\bigl((a+b)+c\bigr)^2
&=(a+b)^2+2(a+b)c+c^2\\[6pt]
&=a^2+2ab+b^2+2ac+2bc+c^2.
\end{aligned}
$$

En el segundo paso se desarrolla $(a+b)^2=a^2+2ab+b^2$ con la misma fórmula. El producto $2(a+b)c$ se calcula mediante la propiedad distributiva y da $2ac+2bc$.

:::

::::

:::esempio{titolo="Las nueve regiones y los pares"}

Cuando $a$, $b$ y $c$ son positivos, cada lado de un cuadrado de lado $a+b+c$ se divide en tres segmentos de longitudes $a$, $b$ y $c$. Las líneas trazadas desde los puntos de división forman una cuadrícula de tres filas y tres columnas, es decir, nueve regiones.

Las tres regiones situadas en la diagonal que parte de la esquina inferior izquierda son cuadrados de áreas $a^2$, $b^2$ y $c^2$. Las otras seis son rectángulos. Al intercambiar la fila y la columna de un rectángulo se encuentra el rectángulo con los mismos lados. Por ejemplo, los rectángulos de áreas $bc$ y $cb$ ocupan posiciones intercambiadas y juntos dan el doble producto $2bc$.

Con $a=3$, $b=2$ y $c=1$ el lado mide $6$ y el área es $6^2=36$. Los tres cuadrados tienen áreas $9$, $4$ y $1$, cuya suma es $14$. Los pares de rectángulos tienen áreas $6$ y $6$, $3$ y $3$, $2$ y $2$, cuya suma es $22$. Se obtiene de nuevo $14+22=36$.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;5,0 5,6;0,3 6,3;0,5 6,5" poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5;5,5 6,5 6,6 5,6" etichette="1.5,1.5,9;4,1.5,6;5.5,1.5,3;1.5,4,6;4,4,4;5.5,4,2;1.5,5.5,3;4,5.5,2;5.5,5.5,1;1.5,-0.46,3;4,-0.46,2;5.5,-0.46,1" riferimento=0 titolo="Las áreas en posiciones intercambiadas son iguales"}

:::

:::esempio{titolo="Dobles productos con un término negativo"}

En $(x-y+2)^2$ los tres términos, cada uno con su signo, son $x$, $-y$ y $2$.

- Los cuadrados son $x^2$, $(-y)^2=y^2$ y $2^2=4$.
- El par formado por $x$ y $-y$ da $2\cdot x\cdot(-y)=-2xy$.
- El par formado por $x$ y $2$ da $2\cdot x\cdot2=4x$.
- El par formado por $-y$ y $2$ da $2\cdot(-y)\cdot2=-4y$.

$$
(x-y+2)^2=x^2+y^2+4-2xy+4x-4y.
$$

El resultado se comprueba haciendo $y=x$. En el miembro izquierdo se obtiene $(x-x+2)^2=2^2=4$. En el derecho, $4x-4x=0$ y $x^2+x^2-2x^2=0$, por lo que queda $4$.

:::

## Reconocer y completar un cuadrado

:::osservazione{#riconoscimento titolo="Comprobación del doble producto"}

Un **cuadrado perfecto** es un polinomio igual al cuadrado de otro polinomio.

Para determinar si un trinomio es el cuadrado de un binomio se hacen dos comprobaciones.

1. Se buscan dos términos cuyos cuadrados sean el primer y el último término del trinomio.
2. Se calcula el doble producto de los dos términos hallados y se compara con el término central, incluido el signo.

En $9x^2-24x+16$ el primer término es $9x^2=(3x)^2$ y el último es $16=4^2$. También $(-4)^2$ vale $16$, por lo que el segundo término del binomio es $4$ o $-4$. El cuadrado $16$ determina su **valor absoluto**, es decir, el número sin el signo. El signo se deduce del término central. Con $3x$ como primer término, el doble producto es $2\cdot3x\cdot4=24x$ si se toma $4$ y es $2\cdot3x\cdot(-4)=-24x$ si se toma $-4$. El término central del trinomio es $-24x$, por lo que el segundo término es $-4$ y

$$
9x^2-24x+16=(3x-4)^2.
$$

:::

::::teorema{#coefficienti titolo="Comparación de coeficientes hasta el segundo grado"}

Un polinomio de segundo grado en $x$ tiene la forma $Ax^2+Bx+C$, donde los números reales $A$, $B$ y $C$ son, respectivamente, el coeficiente no nulo de $x^2$, el coeficiente de $x$ y el término independiente.

Dos polinomios $Ax^2+Bx+C$ y $A'x^2+B'x+C'$ tienen el mismo valor para todo $x$ **si y solo si** tienen los mismos coeficientes, es decir, $A=A'$, $B=B'$ y $C=C'$. La expresión «si y solo si» reúne dos afirmaciones. Si los coeficientes son iguales, los valores son iguales para todo $x$. Si los valores son iguales para todo $x$, los coeficientes son iguales.

En consecuencia, si dos desarrollos tienen el mismo término en $x^2$ y el mismo término independiente, para determinar que forman una identidad basta comprobar el coeficiente central.

:::dimostrazione

Se resta el segundo polinomio del primero. La diferencia es el polinomio $ux^2+vx+w$, donde $u=A-A'$, $v=B-B'$ y $w=C-C'$.

Se supone que los dos polinomios tienen el mismo valor para todo $x$. Entonces la diferencia vale cero para todo $x$, en particular para $x=0$, $x=1$ y $x=-1$.

- Para $x=0$ la diferencia vale $w$, por lo que $w=0$.
- Para $x=1$ la diferencia vale $u+v+w$. Como $w=0$, se tiene $u+v=0$.
- Para $x=-1$ la diferencia vale $u-v+w$. Como $w=0$, se tiene $u-v=0$.

Al sumar las igualdades $u+v=0$ y $u-v=0$ se obtiene $2u=0$, por lo que $u=0$. De $u+v=0$ se deduce entonces $v=0$. Los tres números $u$, $v$ y $w$ son cero, por lo que $A=A'$, $B=B'$ y $C=C'$.

Recíprocamente, si los coeficientes correspondientes son iguales, la diferencia es cero para todo $x$.

:::

::::

:::esempio{titolo="El término que falta y su signo"}

Se busca el número $c$ para el que $4x^2-12x+c$ es el cuadrado de un binomio. El primer término es $4x^2=(2x)^2$, por lo que el binomio tiene la forma $2x+b$, con $b$ por determinar. Su desarrollo es

$$
(2x+b)^2=4x^2+4bx+b^2.
$$

El coeficiente de $x$ es $4b$ en el desarrollo y $-12$ en el trinomio. De la igualdad $4b=-12$ se deduce $b=-3$. El término independiente es entonces $c=b^2=(-3)^2=9$, y $4x^2-12x+9=(2x-3)^2$.

El trinomio $4x^2-6x+9$ tiene el mismo primer término y el mismo término independiente que $(2x-3)^2$, mientras que el coeficiente central es $-6$ en lugar de $-12$. Por comparación de coeficientes, los dos polinomios son distintos. En efecto, para $x=1$ valen $4-6+9=7$ y $(2-3)^2=1$.

En la gráfica, las dos curvas tienen en común el punto de abscisa $x=0$ y altura $9$, que es el término independiente, y en $x=1$ se encuentran a las alturas $1$ y $7$.

::grafico{f="(2*x-3)^2;4*x^2-6*x+9" xmin=-0.5 xmax=2.7 ymin=-1 ymax=23 punti="1,1,pieno;1,7,pieno;0,9,pieno" segmenti="1,1,1,7" titolo="El valor en $x=0$ coincide y el valor en $x=1$ permite distinguir las expresiones"}

:::

:::esempio{titolo="Dos signos posibles para el coeficiente"}

Se buscan los valores de $p$ para los que $16x^2+px+25$ es el cuadrado de un binomio. El primer término es $16x^2=(4x)^2$, por lo que se toma $4x$ como primer término del binomio. El cuadrado del segundo término es $25$, por lo que este vale $5$ o $-5$.

- Con $5$ el doble producto es $2\cdot4x\cdot5=40x$, por lo que $p=40$ y el trinomio es $(4x+5)^2$.
- Con $-5$ el doble producto es $2\cdot4x\cdot(-5)=-40x$, por lo que $p=-40$ y el trinomio es $(4x-5)^2$.

Si el problema solo pide que se obtenga un cuadrado perfecto, ambos valores son soluciones.

Una expresión **se anula** para un valor de $x$ cuando para ese valor es igual a cero. Si el problema pide además que el cuadrado se anule para un valor positivo de $x$, solo queda $p=-40$. El binomio $4x-5$ se anula cuando $4x=5$, es decir, para $x=\dfrac54$, que es positivo. El binomio $4x+5$ se anula cuando $4x=-5$, es decir, para $x=-\dfrac54$, que es negativo.

Cuando el término independiente del trinomio es cero solo hay una posibilidad. El cuadrado del segundo término del binomio es cero, por lo que ese término es cero y el doble producto también es cero. Por ejemplo, $16x^2+px$ es un cuadrado solo para $p=0$.

:::

## Diferencias de áreas y productos numéricos

:::esempio{#applicazioni titolo="Interpretación del doble producto"}

Un cuadrado tiene lado $x$, con $x$ positivo (en símbolos, $x>0$), y área $x^2$. Si el lado aumenta en $3$, el nuevo cuadrado tiene lado $x+3$ y área $(x+3)^2$. En la figura, el nuevo cuadrado está formado por el cuadrado inicial y tres regiones que se añaden.

- Dos franjas rectangulares de lados $3$ y $x$, cada una de área $3x$.
- Un cuadrado en la esquina, de lado $3$ y área $9$.

El aumento del área es la suma de las áreas de las tres regiones, es decir, $3x+3x+9=6x+9$. El término $6x$ es el doble producto $2\cdot x\cdot3$.

::struttura{linee="0,0 5,0 5,5 0,5 0,0" poligoni="5,0 8,0 8,5 5,5;0,5 5,5 5,8 0,8;5,5 8,5 8,8 5,8" etichette="2.5,-0.55,x;6.5,-0.55,3;-0.65,2.5,x;-0.65,6.5,3;6.5,2.5,3x;2.5,6.5,3x;6.5,6.5,9" riferimento=0 titolo="Las tres regiones suman el aumento del área $6x+9$"}

En el cálculo $(x+3)^2-x^2=x^2+6x+9-x^2$ los términos $x^2$ y $-x^2$ suman cero, por lo que queda una expresión de primer grado, es decir, sin $x^2$.

Del aumento del área se deduce la longitud del lado inicial. Con un aumento de $51$ el lado $x$ satisface la igualdad $6x+9=51$. Al restar $9$ se obtiene $6x=42$ y al dividir por $6$ se obtiene $x=7$. En la segunda línea de la fórmula, la flecha $\Longrightarrow$ se lee «entonces».

$$
\begin{aligned}
(x+3)^2-x^2&=6x+9,\\[6pt]
6x+9=51&\ \Longrightarrow\ x=7.
\end{aligned}
$$

Para $x=7$ el área nueva es $10^2=100$ y el área anterior es $7^2=49$. La diferencia es $100-49=51$, igual al aumento dado.

:::

:::esempio{titolo="Cálculos con un centro común"}

La **media** de dos números es su suma dividida por $2$. Para los factores del producto $103\cdot97$ la media es $\dfrac{103+97}{2}=100$. Cada factor dista $3$ de la media, porque $103=100+3$ y $97=100-3$. El producto se calcula entonces con la fórmula de la suma por la diferencia.

$$
103\cdot97=(100+3)(100-3)=100^2-3^2=10000-9=9991.
$$

Los factores de $105\cdot95$ también tienen media $100$, con una distancia de $5$. El producto vale $100^2-5^2=10000-25=9975$.

Con la misma media, a una distancia mayor le corresponde un cuadrado mayor que hay que restar y, por tanto, un producto menor. Así se pueden ordenar los dos productos sin calcularlos. El producto $105\cdot95$ es menor que $103\cdot97$ porque $5$ es mayor que $3$.

La gráfica muestra el mismo hecho con media $10$. Los factores son $10+d$ y $10-d$, donde $d$ es la distancia a la media, y el producto es $P=100-d^2$. Para $d=3$ se tiene $13\cdot7=91$. Para $d=5$ se tiene $15\cdot5=75$. La curva desciende cuando $d$ crece a partir de cero (en símbolos, $d\geq0$, que se lee «$d$ mayor o igual que cero»).

::grafico{f="100-x^2" xmin=-0.5 xmax=6.4 ymin=60 ymax=104 punti="3,91,pieno;5,75,pieno" nomi="d,P" legenda="P=100-d^2" titolo="Para los factores $10+d$ y $10-d$, el producto disminuye al aumentar $d\geq0$"}

:::

:::attenzione{titolo="Factores a distintas distancias"}

La fórmula $(a+b)(a-b)=a^2-b^2$ exige que los dos factores estén a la misma distancia $b$ del número $a$. En $201\cdot198$ los factores distan $1$ y $2$ de $200$, porque $201=200+1$ y $198=200-2$. Las distancias son distintas, por lo que el producto $(200+1)(200-2)$ se calcula mediante la propiedad distributiva.

Los cuatro productos son $200\cdot200=40000$, $200\cdot(-2)=-400$, $1\cdot200=200$ y $1\cdot(-2)=-2$. Los dos productos cruzados $-400$ y $200$ tienen suma $-200$, distinta de cero. El resultado es, por tanto, $40000-200-2=39798$. Los productos cruzados solo suman cero cuando las dos distancias son iguales.

:::

:::esempio{titolo="Área con perímetro fijo"}

El **perímetro** de un rectángulo es la suma de las longitudes de sus cuatro lados, es decir, dos veces la suma de las longitudes de dos lados consecutivos. Por tanto, en un rectángulo de perímetro $80\,\mathrm{cm}$ las longitudes de dos lados consecutivos suman $\dfrac{80}{2}=40\,\mathrm{cm}$. La media de las dos longitudes es $20\,\mathrm{cm}$.

Se representa con $d$ la distancia entre la longitud de cada lado y la media. Los lados miden $20+d$ y $20-d$ centímetros. Ambas longitudes son positivas cuando $d$ está comprendido entre $0$ y $20$, sin incluir $20$ (en símbolos, $0\le d<20$). El área del rectángulo es el producto de las longitudes de sus lados.

$$
(20+d)(20-d)=20^2-d^2=400-d^2.
$$

El área, en $\mathrm{cm^2}$, es $400$ menos el cuadrado $d^2$, que es positivo o cero. Por tanto, el área máxima es $400\,\mathrm{cm^2}$ y se obtiene para $d=0$, es decir, cuando ambos lados miden $20\,\mathrm{cm}$. Cualquier otro rectángulo con el mismo perímetro tiene un área menor y la diferencia con respecto a $400\,\mathrm{cm^2}$ es exactamente $d^2$.

El cálculo también se puede efectuar a la inversa, pasando del área a los lados. Si el área es $384\,\mathrm{cm^2}$, de $400-d^2=384$ se deduce $d^2=400-384=16$. Como $d$ es positivo o nulo, $d=4$. Los lados miden $20-4=16\,\mathrm{cm}$ y $20+4=24\,\mathrm{cm}$. Su suma es $40\,\mathrm{cm}$ y su producto es $16\cdot24=384\,\mathrm{cm^2}$.

Un área mayor que $400\,\mathrm{cm^2}$ exigiría un valor negativo de $d^2$, mientras que el cuadrado de un número real es positivo o cero.

:::

## Suma y resta de dos cuadrados relacionados

:::osservazione{#confronto-quadrati titolo="Términos que se anulan entre sí"}

Los cuadrados de los binomios $x+b$ y $x-b$ son $x^2+2bx+b^2$ y $x^2-2bx+b^2$. Los términos $x^2$ y $b^2$ son iguales en los dos desarrollos, mientras que los términos cruzados $2bx$ y $-2bx$ son opuestos. En la diferencia, los términos iguales se cancelan y queda $2bx-(-2bx)=4bx$. En la suma se cancelan los términos cruzados y queda $2x^2+2b^2$.

$$
\begin{aligned}
(x+b)^2-(x-b)^2&=4bx,\\[6pt]
(x+b)^2+(x-b)^2&=2x^2+2b^2.
\end{aligned}
$$

La primera fórmula también se obtiene mediante una sola identidad, la diferencia de cuadrados, como producto de la suma de los dos binomios por su diferencia. La suma es $(x+b)+(x-b)=2x$ y la diferencia es $(x+b)-(x-b)=2b$, por lo que el producto es $2x\cdot2b=4bx$.

Dos cantidades son **proporcionales** cuando una es igual a la otra multiplicada por un número fijo. Con $b$ fijo, la diferencia $4bx$ es $x$ multiplicado por $4b$, por lo que es proporcional a $x$. Para $b=3$ la diferencia es $12x$, que vale $12$ para $x=1$ y $24$, el doble, para $x=2$.

Para $b=3$ la suma es $2x^2+18$. Su valor no cambia cuando en lugar de $x$ se escribe su opuesto $-x$, porque $(-x)^2=x^2$. Para $x=2$ y para $x=-2$ la suma vale $2\cdot4+18=26$.

En la gráfica, la curva representa la suma, con los dos puntos de altura $26$ y el punto de altura $18$ en $x=0$. La recta representa la diferencia $12x$, que en $x=2$ vale $24$.

::grafico{f="2*x^2+18;12*x" xmin=-3.5 xmax=3.5 ymin=-26 ymax=48 punti="-2,26,pieno;2,26,pieno;2,24,pieno;0,18,pieno" titolo="Para $b=3$, la suma es la misma para valores opuestos de $x$"}

:::

:::esempio{titolo="Obtener los cuadrados a partir de la suma y la diferencia"}

Se conocen los valores de la suma y la diferencia de los dos cuadrados, $(x+b)^2+(x-b)^2=50$ y $(x+b)^2-(x-b)^2=30$. Se buscan los valores de los dos cuadrados.

- Al sumar las dos igualdades, $(x-b)^2$ y $-(x-b)^2$ suman cero. Se obtiene el doble del primer cuadrado, $2(x+b)^2=50+30=80$, por lo que $(x+b)^2=40$.
- Al restar la segunda igualdad de la primera se obtiene el doble del segundo cuadrado, $2(x-b)^2=50-30=20$, por lo que $(x-b)^2=10$.

Los dos cuadrados valen $40$ y $10$.

El cálculo da los valores de los cuadrados y deja indeterminado el signo de los binomios. Dos números opuestos tienen el mismo cuadrado, por lo que $x+b$ es uno de los dos números opuestos cuyo cuadrado es $40$, y lo mismo ocurre con $x-b$ y su cuadrado $10$.

:::
