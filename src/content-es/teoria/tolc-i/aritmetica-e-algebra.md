---
titolo: "Aritmética y álgebra para el TOLC-I"
sommario: "Números, razones, potencias, ecuaciones e inecuaciones con ejemplos, restricciones de dominio e interpretación de resultados."
---

## Números racionales y cálculo exacto

:::definizione{#numeri-razionali titolo="Fracciones y formas de representación"}
Los números **enteros** son $0,1,2,3,\dots$ y sus opuestos $-1,-2,-3,\dots$ Una **fracción** $\dfrac ab$ denota la división de un número entero por otro: $a$ es el **numerador** y $b$ es el **denominador**, que es distinto de cero (en símbolos, $b\ne0$). El denominador indica en cuántas partes iguales se divide la unidad; el numerador indica cuántas de esas partes se toman. Una hora dividida en $4$ partes iguales da partes de $15$ minutos, y, por tanto, $\dfrac34$ de una hora es $3\cdot15=45$ minutos. Un **número racional** es un número que puede ser escrito como una fracción.

Multiplicar o dividir el numerador y el denominador por el mismo número distinto de cero da una fracción **equivalente**, que representa el mismo número:
$$
\frac34=\frac{3\cdot5}{4\cdot5}=\frac{15}{20},\qquad
\frac{18}{24}=\frac{18\div6}{24\div6}=\frac34.
$$
Una fracción está **en los términos más bajos** cuando su numerador y denominador no tienen divisor común mayor que uno, como para $\dfrac34$. La división da la forma decimal: $3\div4=0{,}75$.

Dos fracciones se comparan después de escribirlas con el mismo denominador positivo, porque entonces el que tiene el numerador más grande es más grande. Para $\dfrac58$ y $\dfrac7{12}$ un denominador común es $24$:
$$
\frac58=\frac{5\cdot3}{8\cdot3}=\frac{15}{24},\qquad
\frac7{12}=\frac{7\cdot2}{12\cdot2}=\frac{14}{24}.
$$
Dado que $15>14$, se sigue que $\dfrac58>\dfrac7{12}$. Si los denominadores son positivos, se lee la misma comparación a partir de los **productos cruzados** $5\cdot12=60$ y $7\cdot8=56$, que son los numeradores de las dos fracciones escritas con el denominador $8\cdot12=96$.
:::

:::teorema{#operazioni-frazioni titolo="Operaciones con fracciones"}
- **Suma y resta.** Si los denominadores son iguales, se suman los numeradores, como en $\dfrac27+\dfrac37=\dfrac57$. Con diferentes denominadores, las fracciones se reescriben primero con el mismo denominador.
- **Producto.** Se multiplican los numeradores entre sí y los denominadores entre sí.
- **Cociente**, es decir, el resultado de una división. El **recíproco** de una fracción distinta de cero se obtiene intercambiando su numerador y denominador: el recíproco de $\dfrac45$ es $\dfrac54$. Dividir por una fracción es equivalente a multiplicar por su recíproco.

Por ejemplo,
$$
\begin{aligned}
\frac12+\frac13&=\frac{1\cdot3}{2\cdot3}+\frac{1\cdot2}{3\cdot2}=\frac36+\frac26=\frac56,\\[6pt]
\frac23\cdot\frac45&=\frac{2\cdot4}{3\cdot5}=\frac8{15},\\[6pt]
\frac23\div\frac45&=\frac23\cdot\frac54=\frac{10}{12}=\frac56.
\end{aligned}
$$
Con las letras, para $b\ne0$ y $d\ne0$, las mismas reglas leen
$$
\frac ab+\frac cd=\frac{ad+bc}{bd},\qquad
\frac ab\cdot\frac cd=\frac{ac}{bd},\qquad
\frac ab\div\frac cd=\frac{ad}{bc}\quad(c\ne0).
$$
La última fórmula también requiere $c\ne0$, porque la fracción $\dfrac cd$ por la cual uno divide es no cero solo si su numerador es. En un producto, un numerador y un denominador con un divisor común se simplifican antes de multiplicar: en $\dfrac49\cdot\dfrac38$ se divide $4$ y $8$ por $4$, luego $3$ y $9$ por $3$, dejando $\dfrac13\cdot\dfrac12=\dfrac16$.
:::

:::esempio{titolo="Jerarquía de las operaciones y estimación"}
Las operaciones entre paréntesis se realizan primero, luego multiplicaciones y divisiones, finalmente sumas y restas. En $\left(2-\dfrac34\right)\div\dfrac56$ la diferencia se calcula primero, escribiendo $2$ como $\dfrac84$:
$$
\begin{aligned}
\left(2-\frac34\right)\div\frac56
&=\left(\frac84-\frac34\right)\div\frac56\\[6pt]
&=\frac54\div\frac56\\[6pt]
&=\frac54\cdot\frac65\\[6pt]
&=\frac{30}{20}=\frac32.
\end{aligned}
$$
El número $\dfrac56$ por el cual se divide es positivo y menor que uno, y, por tanto, el cociente excede $\dfrac54=1{,}25$, como lo hace $\dfrac32=1{,}5$. Esta estimación comprueba que el resultado es plausible; el valor exacto sigue siendo el calculado con fracciones.
:::

:::osservazione{#decimali titolo="Decimales exactos y periódicos"}
Un **número primo** es un número entero mayor que uno que es divisible solo por uno y por sí mismo: $2,3,5,7,11,\dots$ Todo número entero mayor que uno es un producto de números primos, sus **factores primos**: $40=2\cdot2\cdot2\cdot5$.

La expresión decimal de una fracción irreducible es **exacta**, es decir, tiene un número finito de cifras decimales, cuando los únicos factores primos del denominador son $2$ y $5$. En este caso, una fracción equivalente tiene un denominador $10$, $100$, $1000$ u otra potencia de diez. Multiplicar el denominador $40$ por $25=5\cdot5$ da $1000$:
$$
\frac7{40}=\frac{7\cdot25}{40\cdot25}=\frac{175}{1000}=0{,}175.
$$
Si el denominador tiene algún factor primo distinto de $2$ y $5$, la división no termina nunca y un grupo de cifras, el **período**, se repite indefinidamente. El bloque está marcado con una barra: $\dfrac13=0{,}333\dots=0.\overline3$.

Para convertir un decimal repetitivo a una fracción, se multiplica por la potencia de diez que cambia el punto decimal por un bloque. En $z=0.\overline{27}=0{,}272727\dots$ el bloque tiene dos dígitos, y, por tanto, uno se multiplica por $100$:
$$
\begin{aligned}
100z&=27{,}272727\dots=27+z\\
100z-z&=27\\
99z&=27\\
z&=\frac{27}{99}=\frac3{11}.
\end{aligned}
$$
El decimal de terminación $0{,}27=\dfrac{27}{100}$ es un número diferente del $0.\overline{27}$.
:::

## Divisibilidad, restos y aproximaciones

:::definizione{#divisibilita titolo="Divisores comunes y múltiplos comunes"}
Como $12=3\cdot4$, el número $3$ es un **divisor** de $12$ y $12$ es un **múltiplo** de $3$. Un entero positivo $d$ divide un entero $n$ cuando $n=d\cdot q$ para algún entero $q$, es decir, cuando se divide $n$ por $d$ no deja ningún resto.

- **El máximo común divisor** de dos enteros positivos, denotado aquí por $\operatorname{MCD}$, es el mayor entero que divide a ambos. Los divisores comunes de $12$ y $18$ son $1,2,3,6$, y, por tanto, su máximo común divisor es $6$.
- El **mínimo común múltiplo**, que aquí se denota por $\operatorname{mcm}$, es el menor múltiplo positivo de ambos números. Los múltiplos de $18$ son $18,36,54,\dots$ y el primero que es también un múltiplo de $12$ es $36$.

Para los números grandes se utiliza la factorización prima, escribiendo factores repetidos como potencias cuyo exponente cuenta las repeticiones: $12=2\cdot2\cdot3=2^2\cdot3$ y $18=2\cdot3\cdot3=2\cdot3^2$. El máximo común divisor es el producto de los factores primos comunes, cada uno con el exponente más pequeño. El mínimo común múltiplo es el producto de todos los factores primos presentes, cada uno con el exponente más grande:
$$
\operatorname{MCD}(12,18)=2\cdot3=6,\qquad
\operatorname{mcm}(12,18)=2^2\cdot3^2=36.
$$
El máximo común divisor se utiliza para grupos iguales sin nada más: $12$ plumas rojas y $18$ plumas azules llenan como máximo $6$ paquetes idénticos. El mínimo común múltiplo se utiliza para las coincidencias: dos autobuses que circulan cada $12$ y cada $18$ minutos que salen juntos lo hacen de nuevo después de $36$ minutos.
:::

:::definizione{#divisione-resto titolo="División euclídea"}
El número $7$ entra en $26$ tres veces con $5$ unidades restantes, y, por tanto, $26=7\cdot3+5$. El número $3$ es el **cociente** y el $5$ el **resto**. División con el resto de un número entero $a$ por un número entero positivo $b$ es la expresión
$$
a=bq+r,\qquad 0\le r<b,
$$
donde $q$ y $r$ son números enteros y el símbolo $\le$ se lee "menor que o igual a". El resto es por tanto positivo o cero y es menor que el divisor; con esta condición el cociente y el resto se determinan de forma única.

Para dividir $-26$ por $7$, se toma el múltiplo más grande de $7$ que no excede de $-26$, a saber $-28=7\cdot(-4)$. Dado que $-26=-28+2$, el cociente es $-4$ y el resto es $2$.

El resto de un producto es igual al resto del producto de los restantes factores. Al dividirse por $7$, los números $9$ y $10$ tienen los restos $2$ y $3$, y su producto $90=7\cdot12+6$ tiene el resto $6=2\cdot3$. Esta propiedad da **el resto de una potencia** sin calcular la potencia. Para el resto de $3^6$ en la división por $7$, uno comienza desde $3^2=9$, que tiene el resto $2$. Dado que $3^6=(3^2)^3$, el resto de $3^6$ es el de $2^3=8$, a saber, $1$. El cálculo directo lo confirma, porque $3^6=729=7\cdot104+1$.
:::

:::attenzione
La igualdad $-26=7\cdot(-3)-5$ también es verdadera, pero $-5$ es negativa y no satisface $0\le r<7$, y, por tanto, no es el resto.
:::

:::osservazione{#stime titolo="Estimaciones y precisión"}
**Redondear a la décima más cercana** significa sustituir un número por el múltiplo de $0{,}1$ más próximo, es decir, por el número más cercano con una sola cifra decimal. **Truncando a décimas** hacia cero significa eliminar los dígitos después del primer dígito decimal. El número $-2{,}76$ se encuentra entre $-2{,}8$ y $-2{,}7$; es $0{,}04$ del primero y $0{,}06$ del segundo, y, por tanto, redondeando al décimo más cercano da $-2{,}8$. El truncamiento borra el dígito $6$ y da $-2{,}7$.

Supongamos que el lado de un cuadrado mide entre $4{,}9$ y $5{,}1$ centímetros. De dos números positivos, el mayor tiene el cuadrado más grande, y, por tanto, el área se encuentra entre
$$
4{,}9^2=24{,}01\qquad\text{y}\qquad5{,}1^2=26{,}01
$$
centímetros cuadrados. De esta manera, un resultado se limita sin conocer cada dígito de los datos.
:::

## Razones, proporciones y porcentajes

:::definizione{#rapporti titolo="Razón y cantidad total"}
La **razón** entre dos cantidades de la misma naturaleza es el cociente de la primera entre la segunda. Si dos partes están en la relación $5$ a $3$, la primera contiene $5$ partes iguales y la segunda $3$. Escribiendo $k>0$ por el valor de una parte, las acciones son $5k$ y $3k$ y el total es $8k$. Para repartir $96$ euros en esta proporción se calcula primero $k$.
$$
8k=96,\qquad k=\frac{96}8=12,\qquad 5k=60,\qquad 3k=36.
$$

Una **proporción** es la igualdad de dos proporciones. Está escrito $a:b=c:d$ y significa $\dfrac ab=\dfrac cd$, con $b$ y $d$ no cero. Por ejemplo $6:4=9:6$, porque ambas relaciones son iguales a $1{,}5$. Las expresiones a cada lado del signo $=$ son los **lados** de la igualdad. Multiplicar ambos lados por $bd$ da $ad=bc$, es decir, el producto de los extremos $a$ y $d$ es igual al producto de los medios $b$ y $c$ (en el ejemplo, $6\cdot6=4\cdot9=36$).

En un mapa a una escala de $1$ a $250$, $1\,\mathrm{cm}$ en el dibujo corresponde a $250\,\mathrm{cm}$ en realidad. Para un segmento de $7{,}2\,\mathrm{cm}$ en el dibujo, la longitud real $x$ satisface $1:250=7{,}2:x$, es decir, $1\cdot x=250\cdot7{,}2$, de manera que:
$$
x=250\cdot7{,}2\,\mathrm{cm}=1800\,\mathrm{cm}=18\,\mathrm{m}.
$$
En un problema de escala, las dos longitudes se expresan en la misma unidad.

Dos cantidades son **directamente proporcionales** cuando su razón se mantiene constante, como la longitud en un plano a escala y la longitud real. Son **inversamente proporcionales** cuando su producto se mantiene constante. Si una se duplica, la otra se reduce a la mitad. Tres grifos idénticos llenan un tanque en $8$ horas, y, por tanto, el trabajo total es de $3\cdot8=24$ horas de grifo. Con cuatro toques el tiempo $t$ satisface $4\cdot t=24$, así que
$$
t=\frac{24}{4}=6\ \text{horas}.
$$
El número de toques ha aumentado y el tiempo ha disminuido.
:::

:::teorema{#percentuali titolo="Variaciones porcentuales"}
El símbolo $\%$ se lee "por ciento" y significa "dividido por cien": $12\%=\dfrac{12}{100}=0{,}12$. Así, $12\%$ de $50$ es $50\cdot\dfrac{12}{100}=6$, y $r\%$ de una cantidad $P$ es $P\cdot\dfrac r{100}$.

Si una cantidad de $50$ euros aumenta un $12\%$, el nuevo valor es
$$
50+50\cdot0{,}12=50\cdot(1+0{,}12)=50\cdot1{,}12=56 .
$$
Un aumento de $r\%$ multiplica por tanto la cantidad $P$ por $1+\dfrac r{100}$, y una disminución de $r\%$ la multiplica por $1-\dfrac r{100}$. Este multiplicador es el **factor de cambio**. El valor inicial se recupera dividiendo el valor final por el factor: $56$ euros después de un aumento de $12\%$ euros corresponden a $56\div1{,}12=50$ euros inicialmente.

El **cambio porcentual** de un valor inicial positivo $P$ a un valor final $Q$ es
$$
\frac{Q-P}{P}\cdot100\%.
$$
El denominador es el valor inicial contra el cual se mide el cambio. De $50$ a $56$ euros el cambio es de $\dfrac{56-50}{50}\cdot100\%=12\%$.
:::

:::esempio{titolo="Dos variaciones sucesivas"}
Un precio de $80$ euros aumenta en $20\%$ y luego disminuye en $20\%$. El segundo cambio se aplica al valor ya aumentado:
$$
\begin{aligned}
80\cdot1{,}20&=96,\\
96\cdot0{,}80&=76{,}80.
\end{aligned}
$$
El precio final es inferior a $80$ euros, porque el aumento es de $20\%$ de $80$ euros, es decir, $16$ euros, y el descuento es de $20\%$ de $96$ euros, es decir, $19{,}20$ euros. El factor global es $1{,}20\cdot0{,}80=0{,}96=1-\dfrac4{100}$, y, por tanto, los dos cambios juntos son equivalentes a una disminución de $4\%$.
:::

## Potencias y notación científica

:::teorema{#potenze titolo="Propiedades de las potencias"}
La **potencia** $a^n$, con $n$ un número entero positivo, es el producto de $n$ factores iguales a $a$. El número $a$ es la **base** y el $n$ es el **exponente**. Por ejemplo, $2^3=2\cdot2\cdot2=8$. Contar los factores da tres reglas:
$$
\begin{aligned}
2^3\cdot2^2&=(2\cdot2\cdot2)\cdot(2\cdot2)=2^5,\\[4pt]
\frac{2^5}{2^2}&=\frac{2\cdot2\cdot2\cdot2\cdot2}{2\cdot2}=2^3,\\[4pt]
(2^3)^2&=2^3\cdot2^3=2^6.
\end{aligned}
$$
Los exponentes se añaden en un producto de potencias con la misma base, se restan en un cociente y se multiplican en una potencia de una potencia.

Para una base $a\ne0$ se establece $a^0=1$ y $a^{-n}=\dfrac1{a^n}$, y, por tanto, que la regla de cociente se mantiene para cada par de exponentes: $\dfrac{2^3}{2^3}=1=2^{3-3}$ y $\dfrac{2^2}{2^5}=\dfrac1{2^3}=2^{2-5}$. La condición $a\ne0$ es necesaria en cocientes y con exponentes cero o negativos, porque esos casos implican división por $a$. Para los exponentes enteros $m$, $n$ y una base $a\ne0$, por tanto,
$$
a^ma^n=a^{m+n},\qquad
\frac{a^m}{a^n}=a^{m-n},\qquad
(a^m)^n=a^{mn},\qquad
a^{-n}=\frac1{a^n}.
$$
Una base negativa elevada a un exponente par da un resultado positivo, porque los signos menos se cancelan en pares. Con un exponente impar el resultado es negativo:
$$
(-2)^4=(-2)(-2)(-2)(-2)=16,\qquad(-2)^3=(-2)(-2)(-2)=-8.
$$
:::

:::attenzione
En la expresión $-2^4$ el exponente se aplica solo a $2$, y, por tanto, a $-2^4=-(2\cdot2\cdot2\cdot2)=-16$. El resultado $16$ se obtiene a partir de $(-2)^4$, donde la base es $-2$.
:::

:::definizione{#notazione-scientifica titolo="Órdenes de magnitud y potencias de diez"}
La **notación científica** de un número positivo es la expresión $c\cdot10^n$, con $1\le c<10$ y $n$ un número entero. El factor $c$ contiene los dígitos del número; la potencia $10^n$ indica su **orden de magnitud**:
$$
5300=5{,}3\cdot10^3,\qquad 0{,}00012=1{,}2\cdot10^{-4}.
$$
Multiplicar $5{,}3$ por $10^3=1000$ mueve el punto decimal tres lugares a la derecha; multiplicar $1{,}2$ por $10^{-4}=\dfrac1{10000}$ lo mueve cuatro lugares a la izquierda.

En un producto, los factores numéricos se multiplican y se suman los exponentes; si el factor obtenido no se encuentra entre $1$ y $10$, se reescribe:
$$
\begin{aligned}
(4\cdot10^{-2})(3\cdot10^{-3})
&=(4\cdot3)\cdot10^{-2+(-3)}\\
&=12\cdot10^{-5}\\
&=1{,}2\cdot10\cdot10^{-5}\\
&=1{,}2\cdot10^{-4}.
\end{aligned}
$$
Dos números con la misma potencia de diez se comparan a través de sus factores numéricos: $3\cdot10^5<7\cdot10^5$. Si las potencias son diferentes, un número se reescribe con el exponente del otro: $2\cdot10^6=20\cdot10^5$, y, por tanto, $2\cdot10^6>9\cdot10^5$, aunque $2<9$.
:::

:::osservazione
La **raíz** $n$ de un número positivo $a$, denotada por $\sqrt[n]{a}$, es el número positivo cuya potencia $n$ es $a$; el número $n$ es el **índice** de la raíz. Por ejemplo, $\sqrt[4]{16}=2$, porque $2^4=16$. $n=2$ uno escribe $\sqrt a$.

Un exponente fraccionario denota una raíz. Para $a>0$ uno establece $a^{\frac1n}=\sqrt[n]{a}$, y, por tanto, que la regla para una potencia de una potencia aún se mantiene: $\left(9^{\frac12}\right)^2=9^{\frac12\cdot2}=9$, y de hecho $9^{\frac12}=\sqrt9=3$. Para $m$ un número entero y $n$ un número entero positivo,
$$
a^{\frac mn}=\left(\sqrt[n]{a}\right)^m=\sqrt[n]{a^m}\qquad(a>0).
$$
Por ejemplo, calculando la raíz primero,
$$
16^{\frac34}=\left(\sqrt[4]{16}\right)^3=2^3=8.
$$
Con una base positiva existen todas las raíces y se cumplen las propiedades de las potencias. Con una base negativa, la existencia de la raíz depende de la paridad del índice y, por tanto, cada caso se verifica por separado.
:::

## Raíces y valor absoluto

:::definizione{#radici titolo="Raíz principal"}
La **raíz cuadrada** de un número $a\ge0$, denotada por $\sqrt a$, es el número positivo o cero cuyo cuadrado es $a$. El símbolo $\ge$ se lee "mayor o igual que" y el número $a$ bajo el signo raíz es el **radicando**. Dos números tienen el cuadrado $9$, es decir, $3$ y $-3$, porque $3^2=9$ y $(-3)^2=9$. El símbolo $\sqrt9$ indica solamente $3$.

Por esta razón $\sqrt{(-3)^2}=\sqrt9=3$. Para cada $x$ uno tiene $\sqrt{x^2}=|x|$, donde el valor absoluto $|x|$ es $x$ si $x\ge0$ y es $-x$ si $x<0$.

Con un índice impar, la raíz también existe para un radicando negativo: $\sqrt[3]{-8}=-2$, porque $(-2)^3=-8$. Con un índice par, el radicando es positivo o cero, porque una potencia con un exponente par nunca es negativa.

Para $a,b\ge0$ la raíz de un producto es el producto de las raíces, $\sqrt{ab}=\sqrt a\,\sqrt b$. Con esta regla se simplifica una raíz cuando el radicando contiene un factor que es un cuadrado:
$$
\sqrt{72}=\sqrt{36\cdot2}=\sqrt{36}\cdot\sqrt2=6\sqrt2.
$$
Dos términos con la misma raíz se añaden como múltiplos de la misma cantidad: $6\sqrt2-3\sqrt2=(6-3)\sqrt2=3\sqrt2$.
:::

:::attenzione
La regla del producto no tiene contrapartida para las sumas. $\sqrt{9+16}=\sqrt{25}=5$, mientras que $\sqrt9+\sqrt{16}=3+4=7$.
:::

:::esempio{#razionalizzazione titolo="Racionalización de un denominador"}
**Racionalizar** una fracción significa escribir otra equivalente sin raíces en el denominador. El numerador y el denominador se multiplican por el mismo número distinto de cero, y, por tanto, la forma de la fracción cambia y su valor no. Si el denominador es $\sqrt3$, uno se multiplica por $\sqrt3$, porque $\sqrt3\cdot\sqrt3=3$:
$$
\frac6{\sqrt3}=\frac{6\cdot\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{6\sqrt3}3=2\sqrt3.
$$
Si el denominador es la diferencia $\sqrt5-2$, se multiplica por la suma $\sqrt5+2$, llamada **conjugada**, porque al multiplicar la diferencia y la suma de los mismos términos solo quedan los cuadrados.
$$
\begin{aligned}
\frac1{\sqrt5-2}
&=\frac{1\cdot(\sqrt5+2)}{(\sqrt5-2)(\sqrt5+2)}\\[6pt]
&=\frac{\sqrt5+2}{\sqrt5\cdot\sqrt5+2\sqrt5-2\sqrt5-2\cdot2}\\[6pt]
&=\frac{\sqrt5+2}{5-4}\\[6pt]
&=\sqrt5+2.
\end{aligned}
$$
:::

:::definizione{#valore-assoluto titolo="Distancia en la recta real"}
Los **números reales**, cuyo conjunto se denota por $\mathbb R$, son los números racionales junto con los números que tienen infinitos dígitos decimales y ningún bloque repetitivo, como $\sqrt2=1{,}41421\dots$; se representan como puntos de una línea. El **valor absoluto** de un número real $x$, indicado por $|x|$, es la distancia desde cero del punto que representa $x$. Los puntos $5$ y $-5$ están ambos a una distancia $5$ de cero, y, por tanto, $|5|=5$ y $|-5|=5$. Como fórmula, $|x|=x$ si $x\ge0$ y $|x|=-x$ si $x<0$; por ejemplo $|-5|=-(-5)=5$.

Igualmente, $|x-a|$ es la distancia entre los puntos $x$ y $a$: entre $1$ y $3$ la distancia es $|1-3|=|-2|=2$. Para $r>0$ los puntos a una distancia menor que $r$ de $a$ son aquellos entre $a-r$ y $a+r$:
$$
|x-a|<r\quad\Longleftrightarrow\quad a-r<x<a+r.
$$
El símbolo $\Longleftrightarrow$ se lee "si y solo si" y significa que las dos sentencias son verdaderas para los mismos valores de $x$. Los otros dos casos son los siguientes.

- La igualdad $|x-a|=r$ se mantiene para los dos puntos a la distancia $r$ de $a$, a saber, $x=a-r$ y $x=a+r$.
- La desigualdad $|x-a|>r$ se mantiene para los puntos a una distancia mayor que $r$, es decir, para $x<a-r$ u $x>a+r$.

Con $\le$ y $\ge$ en lugar de $<$ y $>$, se incluyen también los puntos extremos $a-r$ y $a+r$. Para $r=0$ la igualdad $|x-a|=0$ es verdadera solo para $x=a$.

El **punto medio** entre dos puntos $a$ y $b$ de la línea es el punto a la misma distancia de ambos, y se calcula como el promedio $\dfrac{a+b}{2}$. Entre $1$ y $5$ el punto medio es $\dfrac{1+5}{2}=3$, que está a una distancia $2$ de ambos, porque $|3-1|=2$ y $|5-3|=2$.

Una **inecuación doble** como $1\le|x-3|<2$ impone dos condiciones simultáneas. La distancia de $x$ a $3$ es mayor o igual que $1$ y menor que $2$. La condición $|x-3|<2$ da $1<x<5$. La condición $|x-3|\ge1$ da $x\le2$ ó $x\ge4$. Los números que satisfacen a ambos son los que tienen $1<x\le2$ o $4\le x<5$.
:::

:::esempio{titolo="Distancia al número tres"}
La declaración $|x-3|<2$ pide los números a una distancia menor que $2$ de $3$. Con $a=3$ y $r=2$ se satisfacen
$$
3-2<x<3+2,\qquad\text{es decir}\qquad 1<x<5.
$$

En la figura, el gráfico de $y=|x-3|$, una línea discontinua, se encuentra por debajo de la recta horizontal $y=2$ para coordenadas horizontales entre $1$ y $5$; la **coordenada horizontal** de un punto es su valor de $x$. Los círculos huecos marcan los dos puntos finales, que se excluyen.

::grafico{f="abs(x-3);2" xmin=-1 xmax=7 ymin=-0.5 ymax=5 punti="1,2,vuoto;5,2,vuoto" titolo="Los puntos de corte delimitan las abscisas cuya distancia a tres es menor que dos."}
:::

## Polinomios y factorizaciones

:::definizione{#polinomi titolo="Términos semejantes y grado"}
Un **monomio** en $x$ es el producto de un número y una potencia de $x$ con un exponente entero positivo o cero, tal como $5x^2$, $-3x$ y $7=7x^0$. El número es el **coeficiente** del monomio y el exponente de $x$ es su grado. Un **polinomio** es una suma de monomios, como $2x^3-5x+1$. Un polinomio con dos monomios es un binomio, uno con tres trinomios.

Dos monomios con el mismo exponente son **términos semejantes**. Para sumarlos se suman sus coeficientes, como en $3x^2+5x^2=8x^2$. El **grado** de un polinomio es el máximo exponente entre sus monomios con coeficiente distinto de cero, después de que se hayan añadido términos similares. El **término constante** es el monomio de grado cero, es decir, el valor del polinomio para $x=0$.

En el producto de dos polinomios cada término del primero se multiplica por cada término del segundo (propiedad distributiva), luego se agregan términos similares.
$$
\begin{aligned}
(2x-3)(x+4)&=2x\cdot x+2x\cdot4-3\cdot x-3\cdot4\\
&=2x^2+8x-3x-12\\
&=2x^2+5x-12.
\end{aligned}
$$
El resultado tiene un grado $2$ y un término constante $-12$. El coeficiente de $x$ recoge los productos que contienen $x$, es decir, $8x$ y $-3x$, e iguala a $8-3=5$.

En el ejemplo siguiente, los términos de cuarto grado se cancelan y, por tanto, el polinomio tiene un grado $1$:
$$
\begin{aligned}
(x^2+1)(x^2-1)-x^4+5x&=x^4-x^2+x^2-1-x^4+5x\\
&=5x-1.
\end{aligned}
$$
:::

:::teorema{#scomposizioni titolo="Productos notables y factores comunes"}
**Factorizar** un polinomio significa escribirlo como producto de polinomios de menor grado. Sirve para encontrar los valores de $x$ en los que el polinomio es cero, para estudiar su signo y para simplificar las fracciones. Hay tres herramientas.

La primera es **sacar** un factor común a todos los términos. En $6x^2-15x$ ambos términos contienen $3x$, porque $6x^2=3x\cdot2x$ y $15x=3x\cdot5$. Por tanto, $6x^2-15x=3x(2x-5)$.

El segundo consiste en los **productos especiales**, dos identidades, es decir, las igualdades verdaderas para cada par de números reales $a$, $b$, que se derivan con la propiedad distributiva:
$$
\begin{aligned}
(a+b)^2&=(a+b)(a+b)=a^2+ab+ba+b^2=a^2+2ab+b^2,\\
(a-b)(a+b)&=a^2+ab-ba-b^2=a^2-b^2.
\end{aligned}
$$
El término $2ab$ del cuadrado proviene de los dos productos iguales $ab$ y $ba$. Con números, $13^2=(10+3)^2=100+2\cdot30+9=169$ y $13\cdot7=(10+3)(10-3)=100-9=91$. Leídas de derecha a izquierda, las dos identidades dan la factorización de un polinomio: $x^2+6x+9=(x+3)^2$ y $x^2-9=(x-3)(x+3)$.

El tercero se refiere al trinomio $x^2+sx+p$, llamado **monic** porque el coeficiente de $x^2$ es $1$. Como
$$
(x+u)(x+v)=x^2+(u+v)x+uv,
$$
los factores trinomios como $(x+u)(x+v)$ cuando $u$ y $v$ son dos números con suma $s$ y producto $p$. Para $x^2+x-20$ los números son $5$ y $-4$, porque $5+(-4)=1$ y $5\cdot(-4)=-20$. Por tanto, $x^2+x-20=(x+5)(x-4)$.
:::

:::teorema{#cubi-resto titolo="Cubos y restos de divisiones de polinomios"}
El cubo de un binomio se obtiene multiplicando el cuadrado por otro factor $a+b$:
$$
\begin{aligned}
(a+b)^3&=(a+b)(a^2+2ab+b^2)\\
&=a^3+2a^2b+ab^2+a^2b+2ab^2+b^3\\
&=a^3+3a^2b+3ab^2+b^3.
\end{aligned}
$$
El coeficiente $3$ de $a^2b$ cuenta las tres formas de elegir $b$ de solo uno de los tres factores $a+b$. Por ejemplo, $11^3=(10+1)^3=1000+300+30+1=1331$. La diferencia de dos cubos se factoriza con
$$
a^3-b^3=(a-b)(a^2+ab+b^2),
$$
que se verifica expandiendo el lado derecho: $a^3+a^2b+ab^2-a^2b-ab^2-b^3=a^3-b^3$. Con $a=x$ y $b=3$ se obtiene $x^3-27=(x-3)(x^2+3x+9)$.

Al igual que con los enteros, la división de un polinomio $P(x)$ por el binomial $x-c$, donde $c$ es un número, tiene un cociente $Q(x)$ y un resto $r$, que es un número:
$$
P(x)=(x-c)\,Q(x)+r.
$$
Para $x=c$ el factor $x-c$ es igual a cero, y, por tanto, $P(c)=0\cdot Q(c)+r=r$. El resto es por tanto $P(c)$, es decir, el valor del polinomio para $x=c$, y se encuentra sin llevar a cabo la división. Para $P(x)=x^3-x+2$ y $c=2$ el resto es $P(2)=2^3-2+2=8$.

Se deduce que $x-c$ es un factor de $P(x)$ exactamente cuando $P(c)=0$. Para $P(x)=x^3-27$ se tiene $P(3)=27-27=0$, y de hecho dividiendo $x^3-27$ por $x-3$ da el cociente $x^2+3x+9$ y el resto cero.
:::

:::attenzione{#frazioni-algebriche titolo="Simplificación y dominio"}
Una fracción se simplifica dividiendo el numerador y el denominador por un **factor** común, es decir, una expresión que multiplica el numerador entero y el denominador entero. Los sumandos, es decir, los términos de una suma, no se cancelan. Con números, $\dfrac{6\cdot5}{6\cdot7}=\dfrac57$, mientras que $\dfrac{6+5}{6+7}=\dfrac{11}{13}$.

En la fracción
$$
\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3
$$
El factor común es $x-3$. Para $x=3$, el denominador original es cero y la fracción no está definida, y, por tanto, la igualdad se mantiene para $x\ne3$ y esta condición se escribe junto al resultado. La expresión $x+3$ puede calcularse también para $x=3$, dando $6$, mientras que la fracción original no está definida allí.

En la fracción $\dfrac{x+3}x$, la letra $x$ en el numerador es un sumando, y, por tanto, no se cancela. Para $x=3$ la fracción es igual a $\dfrac{3+3}3=2$; en cambio, cancelar las dos letras $x$ daría $3$.
:::

## Ecuaciones y sistemas lineales

:::teorema{#equazioni-lineari titolo="Transformaciones equivalentes"}
Una **ecuación** es una igualdad que contiene una letra de valor desconocido, la **incógnita**, que suele representarse con $x$. Una **solución** es un valor de la incógnita que hace que los dos lados sean iguales; resolver la ecuación significa encontrarlos todos. En $2x+3=11$ el valor $x=4$ es una solución, porque $2\cdot4+3=11$.

Dos operaciones convierten una ecuación en otra con las mismas soluciones, y sirven para aislar la incógnita:

- añadir o restar de ambos lados el mismo número, o la misma expresión definida para todos los valores admisibles de la incógnita;
- Multiplicar o dividir ambos lados por el mismo número distinto de cero.

$$
\begin{aligned}
2x+3&=11\\
2x+3-3&=11-3\\
2x&=8\\
x&=\frac82=4.
\end{aligned}
$$
Una ecuación **lineal**, o ecuación del primer grado, tiene la forma $ax+b=0$, donde $a$ y $b$ se dan números. Si es $a\ne0$, restando $b$ y dividiendo por $a$ da la solución única $x=-\dfrac ba$. Si $a=0$ la ecuación se reduce a $b=0$, que no contiene la incógnita. Si $b=0$, cualquier número real es solución. Si $b\ne0$, la ecuación no tiene soluciones.

Si la incógnita aparece en un denominador, la **condición de existencia**, que excluye los valores que hacen cero al denominador, se escribe primero. En la ecuación $\dfrac{x+2}{x-1}=3$, la condición es $x\ne1$. Multiplicar ambos lados por $x-1$ da
$$
\begin{aligned}
x+2&=3(x-1)\\
x+2&=3x-3\\
2+3&=3x-x\\
5&=2x\\
x&=\frac52.
\end{aligned}
$$
El producto se expande, se resta $x$ de ambos lados, se añade $3$ a ambos lados, y finalmente se dividen por $2$. El valor $\dfrac52$ es diferente de $1$, y, por tanto, es aceptable, y satisface la ecuación original: el numerador es igual a $\dfrac92$, el denominador $\dfrac32$ y $\dfrac92\cdot\dfrac23=3$.
:::

:::definizione{#sistemi titolo="Condiciones simultáneas"}
Un **sistema** es un conjunto de ecuaciones que deben mantenerse unidas; se escribe con un corsé. Una solución de un sistema en las incógnitas $x$ y $y$ es un par de números $(x,y)$ que satisfacen todas las ecuaciones. En el sistema
$$
\begin{cases}
x+y=7,\\
2x-y=5,
\end{cases}
$$
La incógnita $y$ tiene coeficientes opuestos, $1$ y $-1$. Agregar los lados izquierdo y derecho elimina por separado $y$:
$$
\begin{aligned}
(x+y)+(2x-y)&=7+5\\
3x&=12\\
x&=4.
\end{aligned}
$$
Sustituyendo $x=4$ en la primera ecuación da $4+y=7$, y, por tanto, $y=3$. La solución es el par $(4,3)$, que también satisface la segunda ecuación, porque $2\cdot4-3=5$.

Una ecuación lineal en $x$ y $y$ representa una línea en el plano, y las soluciones del sistema son los puntos comunes a las dos líneas. Hay tres casos.

- Las líneas se encuentran en un punto y hay una solución, como en el ejemplo.
- Las líneas son paralelas y distintas y el sistema no tiene soluciones, como para $x+y=7$ y $2x+2y=10$, donde los coeficientes de las incógnitas se duplican y el término constante no lo es, y, por tanto, la segunda ecuación es equivalente a $x+y=5$.
- Las líneas coinciden y hay infinitas soluciones, como para $x+y=7$ y $2x+2y=14$, donde el término constante también se duplica.
:::

:::esempio{titolo="Modelización de una compra"}
Se compran dieciocho artículos de dos tipos, unos de $2$ euros y otros de $4$ euros, por un total de $54$ euros. Sea $x$ el número de artículos que cuestan $4$ euros. Los artículos que cuestan $2$ euros son entonces $18-x$. El coste es de $4x$ euros para el primero y de $2(18-x)$ euros para el segundo, por lo que
$$
\begin{aligned}
4x+2(18-x)&=54\\
4x+36-2x&=54\\
2x+36&=54\\
2x&=18\\
x&=9.
\end{aligned}
$$
Hay $9$ artículos de cada tipo y el coste es de $9\cdot4+9\cdot2=54$ euros. La incógnita es un número de elementos, y, por tanto, solo se acepta un número entero entre $0$ y $18$, tal como $9$.
:::

## Ecuaciones de segundo grado y parámetros

:::teorema{#equazioni-quadratiche titolo="Discriminante y raíces"}
Una ecuación **cuadrática**, o de segundo grado, tiene la forma $ax^2+bx+c=0$, donde los coeficientes $a$, $b$, $c$ son números dados y $a\ne0$. Sus soluciones también se llaman **raíces**.

Si se factoriza el lado izquierdo, se utiliza la **propiedad de producto cero**: un producto es cero exactamente cuando al menos un factor es cero. De $(x-2)(x-3)=0$ se deduce que $x-2=0$ o $x-3=0$, es decir, $x=2$ o $x=3$.

En los otros casos se calcula el **discriminante**, denotado por la letra griega $\Delta$ (delta):
$$
\Delta=b^2-4ac,\qquad x=\frac{-b\pm\sqrt\Delta}{2a}.
$$
La fórmula se obtiene completando el cuadrado. El símbolo $\pm$ se lee "más o menos" y denota dos valores, uno para cada signo. El número de soluciones depende del signo de $\Delta$.

- Si $\Delta>0$, la ecuación tiene dos soluciones reales distintas.
- Si $\Delta=0$ los dos valores coinciden y solo hay una solución, llamada raíz doble.
- Si $\Delta<0$, la ecuación no tiene soluciones reales, pues la raíz cuadrada de un número negativo no existe en los reales.

Para $x^2-5x+6=0$ los coeficientes son $a=1$, $b=-5$, $c=6$:
$$
\begin{aligned}
\Delta&=(-5)^2-4\cdot1\cdot6=25-24=1,\\[4pt]
x&=\frac{-(-5)\pm\sqrt1}{2\cdot1}=\frac{5\pm1}2,\\[4pt]
x_1&=\frac{5-1}2=2,\qquad x_2=\frac{5+1}2=3.
\end{aligned}
$$
Si las raíces son $x_1$ y $x_2$, los factores polinómicos son $a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2$. Comparando con $ax^2+bx+c$ da la suma y el producto de las raíces, sin calcularlas:
$$
x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca.
$$
En el ejemplo, $2+3=5$ y $2\cdot3=6$.
:::

:::esempio{titolo="Un parámetro y una raíz doble"}
Un **parámetro** es una letra, diferente de la incógnita, que representa un número fijo pero no especificado. En $x^2-8x+k=0$ el parámetro es $k$ y los coeficientes son $a=1$, $b=-8$, $c=k$. El discriminante es
$$
\Delta=(-8)^2-4\cdot1\cdot k=64-4k.
$$
La ecuación tiene una raíz doble cuando $\Delta=0$, es decir, cuando $64-4k=0$, que da $4k=64$ y $k=16$. Para $k=16$ la ecuación es $x^2-8x+16=0$, a saber $(x-4)^2=0$, y la única solución es $x=4$.

Cuando el parámetro aparece en el coeficiente de $x^2$, para los valores de parámetro que hacen que ese coeficiente sea cero, la ecuación tiene un grado como máximo. Para $k=0$ la ecuación $kx^2-8x+16=0$ se convierte en $-8x+16=0$, con la solución $x=2$. La fórmula con el discriminante requiere $a\ne0$, y, por tanto, estos valores se examinan por separado, junto con cualquier valor de parámetro que también haga que el coeficiente de $x$ sea cero.
:::

:::osservazione{#quadrato-completo titolo="Valores mínimos y sustituciones"}
**Completar el cuadrado** consiste en expresar un trinomio como la suma del cuadrado de un binomio y un número. En $x^2-8x+21$ los términos $x^2-8x$ son los dos primeros de la expansión $(x-4)^2=x^2-8x+16$, donde $4$ es la mitad de $8$. Por tanto
$$
\begin{aligned}
x^2-8x+21&=(x^2-8x+16)+5\\
&=(x-4)^2+5.
\end{aligned}
$$
El cuadrado $(x-4)^2$ es positivo o cero y es igual a cero solamente para $x=4$. El valor **mínimo** del trinomio es, por tanto, $5$, alcanzado para $x=4$.

Una ecuación **bicuadrática** contiene únicamente $x^4$, $x^2$ y el término independiente, como en $x^4-5x^2+4=0$. Al hacer $u=x^2$ se obtiene $x^4=u^2$ y la ecuación pasa a ser de segundo grado en la incógnita $u$.
$$
\begin{aligned}
u^2-5u+4&=0\\
\Delta&=25-16=9\\
u&=\frac{5\pm3}2,\quad\text{es decir}\quad u=1\ \text{o}\ u=4.
\end{aligned}
$$
A partir de $x^2=1$ se obtiene $x=\pm1$ y a partir de $x^2=4$ se obtiene $x=\pm2$, y, por tanto, hay cuatro soluciones. Un valor negativo de $u$ no da soluciones reales, porque $x^2$ nunca es negativo.
:::

## Inecuaciones y signos

:::teorema{#disequazioni titolo="Operaciones y orden"}
Una **inecuación** con una incógnita compara dos miembros mediante uno de los símbolos $<$, $>$, $\le$, $\ge$. Sus soluciones son los valores de la incógnita que hacen que la comparación sea verdadera. La **dirección** es la forma en que el símbolo señala.

A partir de la desigualdad verdadera $2<5$, sumando $3$ a ambos lados da $5<8$ y multiplicando por $3$ da $6<15$, ambos verdaderos. La multiplicación por $-1$ da $-2$ y $-5$, para los cuales $-2>-5$ se mantiene, con la dirección opuesta. Por tanto:

- Sumar o restar el mismo número en ambos lados conserva la dirección;
- multiplicar o dividir por un número positivo preserva la dirección;
- Multiplicar o dividir por un número negativo invierte la dirección.

En $-3x+6\le0$ se resta $6$ y luego se divide por $-3$, invirtiendo la dirección:
$$
\begin{aligned}
-3x+6&\le0\\
-3x&\le-6\\
x&\ge2.
\end{aligned}
$$
El valor $x=2$ está incluido, porque el símbolo $\le$ permite la igualdad.

Una expresión que contiene la incógnita, como $x-4$, es positiva para algunos valores de $x$ y negativa para otros, y, por tanto, multiplicando por ella deja la dirección indeterminada. Las inecuaciones con productos y cocientes se resuelven estudiando el signo de cada factor. Los valores en los que los factores son cero dividen la línea en tramos, y en cada uno de los factores mantiene su signo.
:::

:::esempio{#segni-prodotti titolo="Signo de un producto"}
La inecuación a resolver es $(x+3)(x-1)>0$. Un producto de dos números es positivo si tienen el mismo signo y negativo de lo contrario. El factor $x+3$ es igual a **cero** para $x=-3$, que es su cero, y es positivo para $x>-3$. El factor $x-1$ tiene el cero $x=1$ y es positivo para $x>1$. Los dos ceros dividen la línea en tres tramos, llamados **intervalos**. La tabla tiene una columna para cada intervalo y una fila para cada factor; la última fila da el signo del producto, obtenido de las dos filas anteriores.

| |$x<-3$|$-3<x<1$|$x>1$|
|---|:---:|:---:|:---:|
|$x+3$|$-$|$+$|$+$|
|$x-1$|$-$|$-$|$+$|
|$(x+3)(x-1)$|$+$|$-$|$+$|

El producto es positivo para $x<-3$ o $x>1$. Los valores $-3$ y $1$ se excluyen, porque allí el producto es cero y el símbolo $>$ excluye la igualdad.

En la figura, las soluciones son las coordenadas horizontales de los puntos en los que el gráfico de $y=(x+3)(x-1)$ se encuentra por encima del eje horizontal.

::grafico{f="(x+3)*(x-1)" xmin=-5 xmax=3 ymin=-5 ymax=10 punti="-3,0;1,0" titolo="El producto es positivo donde la gráfica queda por encima del eje horizontal."}
:::

:::osservazione{#segni-frazioni titolo="Ceros, denominadores e intersecciones"}
Un cociente es positivo cuando su numerador y denominador tienen el mismo signo, como un producto. Los valores en los que el denominador es cero siempre se excluyen, porque el cociente no está definido allí. Para $\dfrac{x+1}{x-4}\le0$, el numerador es igual a cero en $-1$ y el denominador en $4$.

| |$x<-1$|$-1<x<4$|$x>4$|
|---|:---:|:---:|:---:|
|$x+1$|$-$|$+$|$+$|
|$x-4$|$-$|$-$|$+$|
|cociente|$+$|$-$|$+$|

El cociente es negativo entre $-1$ y $4$. En $x=-1$ es igual a cero, y el símbolo $\le$ permite este valor. En el $x=4$ no está definido. Las soluciones son, por tanto, los números con $-1\le x<4$. Este conjunto se escribe $[-1,4)$, donde un corchete indica que el punto final está incluido y una ronda que está excluido.

Un conjunto sin punto final en un lado se escribe con el símbolo $\infty$ (infinito) y un corchete redondo: $x\ge2$ corresponde a $[2,+\infty)$ y $x<-3$ a $(-\infty,-3)$. El símbolo $\in$ se lee "pertenece a" y $\cup$ indica la **unión** de dos conjuntos. Las soluciones $x<-3$ ó $x>1$ del ejemplo anterior se escriben $x\in(-\infty,-3)\cup(1,+\infty)$. El **conjunto vacío**, sin elementos, se indica con $\varnothing$.

Cuando el lado derecho no es cero, como en $\dfrac{x+1}{x-4}\le2$, se mueve al lado izquierdo y se escribe una sola fracción, porque la tabla de signos compara un cociente con cero:
$$
\frac{x+1}{x-4}-2\le0,\qquad \frac{x+1-2(x-4)}{x-4}\le0,\qquad \frac{9-x}{x-4}\le0.
$$
El numerador $9-x$ es positivo para $x<9$ y el denominador $x-4$ es positivo para $x>4$. El cociente es por tanto negativo para $x<4$ o $x>9$, es igual a cero en $x=9$ y no está definido en $x=4$. Las soluciones son $x<4$ o $x\ge9$, es decir, $x\in(-\infty,4)\cup[9,+\infty)$. Multiplicar ambos lados por $x-4$ daría un conjunto diferente, porque $x-4$ es negativo para $x<4$ y la multiplicación por un número negativo invierte la dirección de la desigualdad.

Cuando varias condiciones deben mantenerse juntas, las soluciones son los números que satisfacen todas ellas, es decir, la **intersección** de los conjuntos de soluciones, denotados por $\cap$. El producto $(x-1)(x+3)$ es negativo entre $-3$ y $1$ e igual a cero en los puntos finales, y, por tanto, las soluciones de $(x-1)(x+3)\le0$ forman el intervalo $[-3,1]$. Con la condición $x>0$, los números con $0<x\le1$ permanecen, es decir, $[-3,1]\cap(0,+\infty)=(0,1]$. El cero no satisface $x>0$, mientras que el $1$ satisface ambas condiciones.
:::

## Restricciones de dominio y ecuaciones con radicales

:::definizione{#dominio titolo="Valores admisibles"}
El **dominio** de una expresión que contiene $x$ es el conjunto de números reales $x$ para los cuales se puede llevar a cabo cada operación indicada. Está determinado por las **condiciones de existencia**, siendo las dos más frecuentes las siguientes.

- Un denominador es distinto de cero. Para $\dfrac1{x-2}$ la condición es $x\ne2$ y el dominio está escrito $\mathbb R\setminus\{2\}$, es decir, todos los números reales excepto $2$.
- El radicando de una raíz de índice par es positivo o cero. Para $\sqrt{x-2}$ la condición es $x\ge2$.

Para una raíz cuadrada en un denominador ambos sostienen, y, por tanto, el radicando es mayor que cero. Para $\dfrac1{\sqrt{(x-1)(x+2)}}$ uno requiere $(x-1)(x+2)>0$. El producto es positivo cuando los dos factores tienen el mismo signo, es decir, para $x<-2$ o $x>1$.

Una simplificación mantiene las condiciones de existencia de la expresión original, como sucede con $\dfrac{x^2-9}{x-3}=x+3$ con $x\ne3$. Los números $3$ y $-3$ son diferentes y tienen el mismo cuadrado, y, por tanto, la igualdad de los cuadrados $A^2=B^2$ no implica $A=B$. Después de cuadrar ambos lados de una ecuación, se comprueba, para cada valor encontrado, que los dos lados originales tienen el mismo signo.
:::

:::esempio{#equazioni-irrazionali titolo="Eliminación de un radical"}
Una ecuación **radical** tiene la incógnita bajo un signo raíz, como $\sqrt{x+1}=x-1$. Hay dos condiciones. El radicando es positivo o cero. El lado derecho también es positivo o cero, porque es igual al lado izquierdo, que es una raíz cuadrada:
$$
\begin{cases}
x+1\ge0,\\
x-1\ge0.
\end{cases}
$$
Las dos condiciones, $x\ge-1$ y $x\ge1$, se mantienen juntas durante $x\ge1$. Al cuajar ambos lados se elimina la raíz:
$$
\begin{aligned}
x+1&=(x-1)^2\\
x+1&=x^2-2x+1\\
0&=x^2-3x\\
0&=x(x-3).
\end{aligned}
$$
El cuadrado se expande, $x+1$ se resta de ambos lados y $x$ se saca. Por la propiedad de producto cero los valores encontrados son $x=0$ y $x=3$. El valor $0$ no satisface $x\ge1$, y de hecho da $\sqrt1=1$ en el lado izquierdo y $-1$ en el lado derecho. El valor $3$ satisface la condición y da $\sqrt{3+1}=2$ y $3-1=2$. La única solución es $x=3$, y el conjunto de soluciones se escribe $\{3\}$.

En la figura, la curva es el gráfico de $y=\sqrt{x+1}$ y la línea es $y=x-1$. Se encuentran solo en el punto con coordenadas horizontales $3$.

::grafico{f="sqrt(x+1);x-1" xmin=-1 xmax=5 ymin=-1 ymax=4 punti="3,2,pieno" titolo="La raíz cuadrada y la recta solo coinciden en el punto de abscisa tres."}

Una **inecuación irracional** contiene la incógnita bajo un radical y un signo de desigualdad, como en $\sqrt{x-1}<2$. El radicando es positivo o cero, y, por tanto, $x\ge1$. Ambos lados son positivos o cero y entre números de este tipo la cuadratura conserva el orden, y, por tanto, la cuadratura da $x-1<4$, es decir, $x<5$. Las soluciones son los números con $1\le x<5$, es decir, el intervalo $[1,5)$. Para $\sqrt{x-1}>2$, la misma etapa da $x-1>4$, es decir, $x>5$, y la condición $x\ge1$ ya se satisface. Con un lado derecho negativo, la comparación se decide sin cálculos, porque una raíz cuadrada es positiva o cero. La inecuación $\sqrt{x-1}>-2$ es verdadera en todo el dominio $x\ge1$, mientras que $\sqrt{x-1}<-2$ no tiene soluciones.
:::

:::attenzione{titolo="División por la incógnita"}
Dividir ambos miembros de la ecuación $x(x-2)=0$ por $x$ da $x-2=0$, cuya única solución es $x=2$. Sin embargo, $x=0$ es también una solución de la ecuación original, porque $0\cdot(0-2)=0$. La división por $x$ requiere $x\ne0$, y, por tanto, ese valor se dejó de lado. La propiedad de producto cero da ambas soluciones, $x=0$ y $x=2$. Cuando una división es necesaria, el caso de un divisor cero se estudia por separado.

Lo mismo ocurre en ecuaciones con un parámetro, donde un coeficiente es cero para algunos valores de parámetros. En $kx=3$, la división por $k$ requiere $k\ne0$ y da $x=\dfrac3k$; para $k=0$ la ecuación se convierte en $0=3$ y no tiene soluciones.
:::
