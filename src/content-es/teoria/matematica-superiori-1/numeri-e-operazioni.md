---
titolo: "Números, operaciones y fracciones"
sommario: "Conjuntos numéricos, orden, operaciones con signos, divisibilidad y formas de expresar los números racionales."
---

## Naturales, enteros y racionales

:::definizione{#insiemi-numerici titolo="Conjuntos numéricos y expresiones equivalentes"}
Un conjunto es un grupo de objetos, en este capítulo números, reunidos bajo un mismo nombre.

- Los **números naturales** son los que sirven para contar, es decir, $0,1,2,3,\ldots$, donde los puntos suspensivos indican que la lista continúa indefinidamente. Su conjunto se representa por $\mathbb N$. En este curso, el cero pertenece a $\mathbb N$.
- Los **números enteros** son los naturales y sus opuestos. El opuesto de un número es el mismo número con el signo cambiado. Por ejemplo, el opuesto de $2$ es $-2$. Su conjunto es $\mathbb Z=\{\ldots,-2,-1,0,1,2,\ldots\}$, donde las llaves encierran la lista de los números del conjunto.
- Los **números racionales** son los que se pueden escribir como una fracción $\dfrac ab$, con $a$ y $b$ enteros y $b$ distinto de cero. El número de arriba, $a$, es el numerador y el de abajo, $b$, es el denominador. La fracción indica el resultado de la división $a:b$, por ejemplo, $\dfrac32=3:2$. Su conjunto es $\mathbb Q$.

En símbolos, las condiciones que deben cumplir $a$ y $b$ son $a,b\in\mathbb Z$ y $b\ne0$, donde $\in$ se lee «pertenece a» y $\ne$ se lee «es distinto de». El denominador se elige siempre positivo, es decir, $b>0$, porque cambiar el signo del numerador y del denominador mantiene el resultado de la división. Por ejemplo, $\dfrac{3}{-4}=\dfrac{-3}{4}=-\dfrac34$.

Todo entero $a$ es también racional, porque se puede escribir como $\dfrac a1$, por ejemplo, $5=\dfrac51$. En símbolos, $\mathbb N\subsetneq\mathbb Z\subsetneq\mathbb Q$, donde $\subsetneq$ se lee «está contenido en, sin coincidir con» e indica que el segundo conjunto contiene todos los números del primero y algunos más. Una inclusión de este tipo se llama estricta. La primera es estricta porque $-1$ es entero y está a la izquierda del cero, donde no hay naturales. La segunda es estricta porque $\dfrac12$ es racional y está entre $0$ y $1$, dos enteros consecutivos, es decir, uno inmediatamente después del otro.
:::

:::osservazione{titolo="Cuándo el resultado de una operación pertenece al mismo conjunto"}
Si solo se dispone de los números naturales, la resta $5-8$ no tiene resultado porque el número que se va a restar, $8$, es mayor que el número de partida, $5$. En los enteros, el resultado existe y es $5-8=-3$.

En una división $a:b$, el número $a$ es el **dividendo**, el número $b$ es el **divisor** y el resultado es el **cociente**. Al dividir dos enteros, el cociente solo es entero en algunos casos. Por ejemplo, $6:3=2$ es entero. El cociente $7:3=\dfrac73$ no es entero porque $2\cdot3=6$ y $3\cdot3=9$, por lo que se encuentra entre $2$ y $3$.

En $\mathbb Q$, es decir, en el conjunto de los racionales, la suma, la diferencia y el producto de dos números siguen siendo números racionales. Lo mismo ocurre con el cociente cuando el divisor es distinto de cero. Para comprobar que un resultado es racional basta con escribirlo como una fracción de numerador y denominador enteros.
:::

:::esempio{titolo="Situar fracciones entre enteros consecutivos"}
La **recta numérica** es una recta en la que a cada número le corresponde un punto. El cero es el punto de partida, los positivos se sitúan a su derecha y los negativos a su izquierda. El tramo entre dos enteros consecutivos es la **unidad**.

Para situar $-\dfrac32$, se divide cada unidad en dos partes iguales porque el denominador es $2$ y, desde el cero, se avanza tres medias unidades hacia la izquierda. Dos medias unidades llevan exactamente a $-1$ y la tercera lleva al punto $P$, a mitad de camino entre $-2$ y $-1$. A la derecha del cero, media unidad lleva al punto $Q$, que representa $\dfrac12$.

No hay ningún entero estrictamente entre $0$ y $1$, es decir, entre los dos números sin coincidir con ninguno de ellos. En cambio, hay otros racionales, por ejemplo, $\dfrac13$ y $\dfrac23$.

::grafico{xmin=-2.65 xmax=2.55 ymin=-0.62 ymax=0.67 uguale=1 assi=0 vettori="-2.43,0,2.28,0" linee="-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08" punti="-1.5,0,pieno,P;0.5,0,pieno,Q" etichette="-2.11,-0.27,−2;-1.11,-0.27,−1;-0.05,-0.27,0;0.97,-0.27,1;1.97,-0.27,2;2.35,0.09,x" titolo="P representa menos tres medios y Q representa un medio"}
:::

## Orden, valor absoluto y distancia

:::definizione{#retta titolo="Orden y distancia en la recta numérica"}
El número que corresponde a un punto de la recta numérica es la **coordenada** del punto. El punto de coordenada $0$ es el origen. De dos puntos, el que está más a la derecha tiene la coordenada mayor. El símbolo $<$ se lee «es menor que» y el símbolo $>$ se lee «es mayor que». El punto $-5$ está a la izquierda del punto $-2$, por lo que $-5<-2$, aunque $-5$ esté más lejos del origen.

El **valor absoluto** de un número $a$, también llamado módulo, se escribe $|a|$ y es la distancia de su punto al origen. Una distancia es una longitud, por lo que es positiva o nula. Por ejemplo, $|4|=4$. Expresada con letras, la regla es

$$
|a|=\begin{cases}a&\text{si }a\ge0\\-a&\text{si }a<0.\end{cases}
$$

El símbolo $\ge$ se lee «es mayor o igual que». En el segundo caso, $a$ es negativo, por lo que su opuesto $-a$ es positivo, como en $|-4|=-(-4)=4$.

Los puntos de coordenadas $-4$ y $4$ están a la misma distancia del cero y representan números opuestos. En la figura, las dos flechas parten del cero y llegan a $-4$ y a $4$.

::grafico{xmin=-5.45 xmax=5.45 ymin=-0.82 ymax=1.15 uguale=1 assi=0 vettori="-5.17,0,5.06,0;0,0.51,-4,0.51;0,0.51,4,0.51" punti="-4,0,pieno;0,0,pieno;4,0,pieno" segmenti="-4,0.05,-4,0.53;0,0.05,0,0.53;4,0.05,4,0.53" etichette="-4.18,-0.38,−4;-0.07,-0.38,0;3.91,-0.38,4;-2.13,0.78,4;1.88,0.78,4;5.13,0.12,x" titolo="Los puntos de coordenadas −4 y 4 están ambos a 4 unidades del cero"}
:::

::::teorema{titolo="Fórmula del punto medio"}
El **punto medio** entre dos puntos de la recta es el punto que está a la misma distancia de ambos.

Sean $a$ y $b$ las coordenadas de los dos puntos, llamados extremos, con $a\le b$. El símbolo $\le$ se lee «es menor o igual que». El punto medio tiene por coordenada $m=\dfrac{a+b}{2}$, que es la **media aritmética** de las coordenadas de los dos extremos, es decir, su suma dividida entre dos. La distancia del punto medio a cada extremo es la mitad de $b-a$.

La distancia entre $a$ y $b$ se escribe $|b-a|$ porque esta expresión no cambia al intercambiar los extremos. Por ejemplo, $|5-2|=|3|=3$ y $|2-5|=|-3|=3$.
:::dimostrazione
El punto buscado se obtiene partiendo de $a$ y avanzando hacia $b$ hasta recorrer la mitad de la distancia $b-a$. Su coordenada es

$$
m=a+\frac{b-a}{2}=\frac{2a}{2}+\frac{b-a}{2}=\frac{2a+b-a}{2}=\frac{a+b}{2}.
$$

En el segundo paso se ha escrito el número $a$ como $\dfrac{2a}{2}$, de modo que las dos fracciones tienen el mismo denominador y se suman los numeradores.

La distancia del punto a $a$ es $m-a=\dfrac{b-a}{2}$. La distancia a $b$ es $b-m=(b-a)-\dfrac{b-a}{2}=\dfrac{b-a}{2}$. Las dos distancias son iguales, por lo que el punto de coordenada $m$ es el punto medio. Si $a=b$, la fórmula da $m=\dfrac{a+a}{2}=a$ y las dos distancias son nulas.
:::
::::

:::esempio{titolo="Misma distancia, distintas coordenadas"}
Los puntos $A$ y $B$ tienen coordenadas $-3$ y $5$. La distancia entre ellos es $5-(-3)=5+3=8$. La mitad de la distancia es $4$, por lo que el punto medio $M$ se encuentra cuatro unidades a la derecha de $A$ y tiene por coordenada $m=-3+4=1$. El punto medio está a la derecha del cero porque el extremo derecho $5$ está más lejos del origen que el extremo izquierdo $-3$.

Los puntos situados a una distancia $d>0$ de un punto de coordenada $m$, llamado centro, tienen coordenadas $m-d$ y $m+d$.

::grafico{xmin=-5 xmax=7 ymin=-1 ymax=1 uguale=1 assi=0 vettori="-4.6,0,6.5,0" punti="-3,0,pieno,A;1,0,pieno,M;5,0,pieno,B" linee="0,-0.08 0,0.08" segmenti="-3,0.09,-3,0.45;-3,0.45,1,0.45;1,0.09,1,0.45;1,0.45,5,0.45;5,0.09,5,0.45" etichette="-3.12,-0.28,−3;-0.11,-0.28,0;0.89,-0.28,1;4.89,-0.28,5;-1.05,0.59,4;2.95,0.59,4;6.63,0.08,x" titolo="El punto medio M divide la distancia entre A y B en dos tramos de 4 unidades"}
:::

:::esempio{titolo="Comparar dos fracciones negativas"}
Cuando dos fracciones tienen el mismo denominador positivo, es menor la que tiene el numerador menor. Para comparar $-\dfrac56$ y $-\dfrac79$, se elige el denominador común positivo $18$, que es múltiplo de $6$ y de $9$.

$$
-\frac56=-\frac{5\cdot3}{6\cdot3}=-\frac{15}{18},\qquad
-\frac79=-\frac{7\cdot2}{9\cdot2}=-\frac{14}{18}.
$$

Los numeradores son $-15$ y $-14$. Como $-15<-14$, la primera fracción es menor, es decir, $-\dfrac56<-\dfrac79$.

Se llega a la misma conclusión al comparar las distancias al cero, $\dfrac{15}{18}$ y $\dfrac{14}{18}$, porque, de dos números negativos, es menor el que está más lejos del cero. En la figura, $P$ representa $-\dfrac56$ y $Q$ representa $-\dfrac79$.

::grafico{xmin=-0.908 xmax=-0.697 ymin=-0.067 ymax=0.084 uguale=1 assi=0 vettori="-0.894,0,-0.712,0" punti="-0.833333333,0,pieno,P;-0.777777778,0,pieno,Q" etichette="-0.844,-0.035,−5/6;-0.787,-0.035,−7/9;-0.71,0.018,x" titolo="El número menos cinco sextos se encuentra a la izquierda de menos siete novenos"}

El **inverso** de un número $a$ distinto de cero es el número que, multiplicado por $a$, da $1$, es decir, $\dfrac1a$. De dos números positivos, el menor tiene el inverso mayor, es decir, para $0<a<b$ se cumple que los inversos verifican $\dfrac1a>\dfrac1b$. En efecto, su diferencia es

$$
\frac1a-\frac1b=\frac{b}{ab}-\frac{a}{ab}=\frac{b-a}{ab}>0,
$$

porque tanto el numerador $b-a$ como el denominador $ab$ son positivos. La expresión $ab$ indica el producto $a\cdot b$. Esta comparación permite ordenar directamente fracciones positivas con el mismo numerador. Por ejemplo, $\dfrac37>\dfrac38$, porque $7<8$.
:::

## Signos, agrupaciones y prioridad de las operaciones

:::definizione{#operazioni titolo="Suma, diferencia y orden de las operaciones"}
Los números que se suman se llaman sumandos y los que se multiplican se llaman factores. En la recta numérica, sumar un número positivo equivale a desplazarse hacia la derecha. Un sumando negativo corresponde, en cambio, a un desplazamiento hacia la izquierda.

La **diferencia** entre $a$ y $b$ es el número que, sumado a $b$, da $a$. Restar $b$ equivale a sumar su opuesto, es decir, $a-b=a+(-b)$. En efecto, $(a+(-b))+b=a$. Por ejemplo, $5-(-3)=5+3=8$.

Una expresión es una forma de escribir varias operaciones. Los paréntesis forman una **agrupación**, es decir, indican una parte de la expresión que se calcula en conjunto y en primer lugar. Dentro de cada agrupación y, después, en la expresión completa, las operaciones siguen este orden.

1. Las potencias. Una **potencia** es un producto de factores iguales, por ejemplo, $2^3=2\cdot2\cdot2=8$. El número que se escribe arriba, $3$, es el exponente e indica cuántos factores hay.
2. Las multiplicaciones y las divisiones, de izquierda a derecha.
3. Las sumas y las restas, de izquierda a derecha.

Por ejemplo, $20-2\cdot3^2=20-2\cdot9=20-18=2$. El punto $\cdot$ indica la multiplicación y los dos puntos $:$ indican la división.
:::

:::definizione{#proprieta-operazioni titolo="Propiedades conmutativa, asociativa y distributiva"}
Tres propiedades permiten cambiar la forma de un cálculo sin alterar su resultado.

- Propiedad **conmutativa**. Al intercambiar los sumandos de una suma o los factores de un producto, el resultado sigue siendo el mismo. Por ejemplo, $3+5=5+3$ y $3\cdot5=5\cdot3$. Con letras, $a+b=b+a$ y $ab=ba$.
- Propiedad **asociativa**. En una suma de tres sumandos o en un producto de tres factores, el resultado es el mismo con independencia del par de términos contiguos con el que se opere primero. Por ejemplo, $(2+3)+4=2+(3+4)=9$. Con letras, $(a+b)+c=a+(b+c)$ y $(ab)c=a(bc)$.
- Propiedad **distributiva**. Multiplicar un número por una suma equivale a multiplicarlo por cada sumando y sumar los dos productos. Por ejemplo, $2\cdot(3+4)=2\cdot3+2\cdot4=14$. Con letras, $a(b+c)=ab+ac$. La misma igualdad, leída de derecha a izquierda, sirve para sacar factor común, como en $6+8=2\cdot3+2\cdot4=2\cdot(3+4)$.

La resta no permite los mismos intercambios ni agrupaciones. Por ejemplo, $(9-5)-2=4-2=2$, mientras que $9-(5-2)=9-3=6$. Para calcular una diferencia mediante las propiedades de la suma, primero se escribe cada resta como una suma del opuesto. Por ejemplo, $9-5-2=(9+(-5))+(-2)$ y, por la propiedad asociativa, $9+((-5)+(-2))=9+(-7)=2$. Con letras, se pasa así de $(a+(-b))+(-c)$ a $a+((-b)+(-c))$.
:::

:::esempio{titolo="Dos desplazamientos sucesivos"}
Se parte de $-5$, se suma $8$ y después se resta $2$. En la figura, la primera flecha mide $8$ unidades y parte de $-5$ hacia la derecha. Para llegar al cero se necesitan $5$ unidades y quedan $8-5=3$, por lo que el primer desplazamiento sobrepasa el cero en tres unidades y llega a $3$. La segunda flecha, de $2$ unidades hacia la izquierda, lleva de $3$ a $1$. En forma de expresión matemática, $-5+8-2=3-2=1$.

Si se suman primero los dos desplazamientos, la variación total es $8-2=6$ y, por tanto, $-5+6=1$.

::grafico{xmin=-6.5 xmax=4.5 ymin=-0.65 ymax=1.55 uguale=1 assi=0 vettori="-6.1,0,4.18,0;-5,0.54,3,0.54;3,1.13,1,1.13" punti="-5,0,pieno;1,0,pieno;3,0,pieno" segmenti="-5,0.05,-5,0.56;1,0.05,1,1.13;3,0.05,3,1.13" etichette="-5.17,-0.29,−5;0.92,-0.29,1;2.93,-0.29,3;-1.24,0.77,+8;1.84,1.35,−2;4.24,0.09,x" titolo="Suma de números con signo en la recta numérica"}
:::

::::teorema{titolo="Signo del producto y del cociente"}
Dos números distintos de cero son **del mismo signo** si ambos son positivos o ambos son negativos y **de distinto signo** si uno es positivo y el otro negativo.

El producto de dos factores distintos de cero es positivo si los factores tienen el mismo signo y negativo si tienen distinto signo. El mismo criterio se aplica al cociente cuando el dividendo y el divisor son ambos distintos de cero.

Por ejemplo, $(-3)\cdot(-4)=12$, $3\cdot(-4)=-12$ y $(-12):4=-3$.
:::dimostrazione
Sean $a$ y $b$ dos números positivos. La suma de un número y su opuesto es cero, por lo que $b+(-b)=0$. Se multiplica por $a$ y se aplica la propiedad distributiva.

$$
ab+a(-b)=a\cdot(b+(-b))=a\cdot0=0.
$$

Los números $ab$ y $a(-b)$ suman cero, por lo que $a(-b)$ es el opuesto de $ab$, es decir, $a(-b)=-ab$. Como $ab$ es positivo, el producto $a(-b)$ es negativo. Del mismo modo se obtiene $(-a)b=-ab$.

Para el producto de dos números negativos, se aplica de nuevo la propiedad distributiva a $(-a)(b+(-b))$. Se obtiene $(-a)b+(-a)(-b)=(-a)\cdot0=0$. El producto $(-a)(-b)$ es, por tanto, el opuesto de $(-a)b=-ab$, es decir, $(-a)(-b)=ab$, que es positivo.

El signo del cociente se deduce del signo del producto porque $a:b$ es el número que, multiplicado por $b$, debe dar $a$.
:::
::::

:::attenzione{titolo="Divisor cero y prioridad de las operaciones"}
Para $b\ne0$ se cumple $0:b=0$. Por ejemplo, $0:5=0$, porque $0\cdot5=0$.

El cociente $a:0$ queda siempre excluido.

- Cuando $a\ne0$, por ejemplo en $7:0$, ningún número multiplicado por cero da $7$, porque cualquier número multiplicado por cero da cero.
- Cuando $a=0$, es decir, en $0:0$, cualquier número multiplicado por cero da cero. El cociente no sería único, es decir, no habría un solo número como resultado.

En la cadena de operaciones $24:6\cdot2$, la división y la multiplicación tienen la misma prioridad, por lo que se empieza por la izquierda y se calcula $(24:6)\cdot2=4\cdot2=8$. Si el divisor debe ser $6\cdot2$, hay que escribir $24:(6\cdot2)$ y el resultado es $24:12=2$. Las dos agrupaciones dan lugar a cálculos diferentes.
:::

:::esempio{titolo="Distribuir el signo en una suma"}
Se quiere calcular $14-(9-2(4-7))$. Se empieza por la agrupación más interna, que es $4-7$.

$$
\begin{aligned}
4-7&=-3\\[6pt]
2(4-7)&=2\cdot(-3)=-6\\[6pt]
9-2(4-7)&=9-(-6)=9+6=15\\[6pt]
14-(9-2(4-7))&=14-15=-1.
\end{aligned}
$$

Se llega al mismo número distribuyendo el signo menos entre los términos del grupo que se resta. Restar $9-2(4-7)$ equivale a multiplicarlo por $-1$ y sumar. Por la propiedad distributiva, el factor $-1$ cambia el signo de cada término, por lo que $-(9-2(4-7))=-9+2(4-7)$. Se obtiene

$$
14-9+2(4-7)=5+2\cdot(-3)=5-6=-1.
$$
:::

## Divisibilidad y múltiplos comunes

:::definizione{#divisibilita titolo="Divisores, máximo común divisor y mínimo común múltiplo"}
En este bloque los números son enteros positivos. El número $d$ es un **divisor** de $a$ cuando $a=dq$ para algún entero $q$, es decir, cuando $a:d$ es entero. También se dice que $a$ es múltiplo de $d$. Por ejemplo, $4$ es divisor de $12$ porque $12=4\cdot3$.

- El **máximo común divisor** $\operatorname{MCD}(a,b)$, abreviado MCD, es el mayor de los divisores positivos comunes.
- El **mínimo común múltiplo** $\operatorname{mcm}(a,b)$, abreviado mcm, es el menor de los múltiplos positivos comunes.

Para $8$ y $12$, los divisores comunes son $1,2,4$, por lo que $\operatorname{MCD}(8,12)=4$. Los múltiplos de $8$ son $8,16,24,\ldots$ y los de $12$ son $12,24,\ldots$, por lo que $\operatorname{mcm}(8,12)=24$.

Si el MCD es $1$, los dos números son coprimos o primos entre sí. Por ejemplo, $9$ y $10$ son coprimos porque los divisores de $9$ son $1,3,9$ y los de $10$ son $1,2,5,10$. Lo son aunque cada uno tenga divisores propios, es decir, distintos de $1$ y del propio número.

Un número primo es un entero mayor que $1$ cuyos únicos divisores son $1$ y él mismo, como $2,3,5,7,11$. Todo entero mayor que $1$ se puede escribir como producto de números primos. Esta expresión es la descomposición en factores primos. Para descomponer $72$, se divide entre el primo más pequeño mientras la división dé un entero y después se pasa al primo siguiente.

$$
72=2\cdot36=2\cdot2\cdot18=2\cdot2\cdot2\cdot9=2\cdot2\cdot2\cdot3\cdot3=2^3\cdot3^2.
$$

Del mismo modo, $120=2^3\cdot3\cdot5$. De las descomposiciones se obtienen el MCD y el mcm.

- Un divisor común contiene cada primo, como máximo, con el exponente menor, porque debe dividir a ambos números. Por tanto, el MCD es el producto de los primos comunes elevados al menor de sus exponentes.
- Un múltiplo común contiene cada primo, como mínimo, con el exponente mayor, porque debe ser divisible entre ambos números. Por tanto, el mcm es el producto de todos los primos que aparecen en las descomposiciones, elevados al mayor de sus exponentes.

Para $72$ y $120$ se obtiene

$$
\operatorname{MCD}(72,120)=2^3\cdot3=24,\qquad
\operatorname{mcm}(72,120)=2^3\cdot3^2\cdot5=360.
$$

Los cocientes $72:24=3$ y $120:24=5$ son coprimos porque al dividir entre el MCD se elimina todo el factor común.
:::

::::teorema{titolo="Algoritmo de Euclides"}
Un **algoritmo** es un procedimiento formado por pasos que se repiten hasta obtener el resultado. El algoritmo de Euclides calcula el MCD mediante una serie de divisiones, sin descomponer los números en factores primos.

La **división entera** de $a$ entre $b$ permite hallar el cociente $q$, es decir, cuántas veces cabe $b$ en $a$, y el **resto** $r$, es decir, cuánto sobra. En forma de fórmula, $a=bq+r$ con $0\le r<b$. Por ejemplo, $17=5\cdot3+2$.

Para dos enteros positivos $a$ y $b$, si $a=bq+r$ expresa su división entera, se cumple

$$
\operatorname{MCD}(a,b)=\begin{cases}\operatorname{MCD}(b,r)&\text{si }r>0\\ b&\text{si }r=0.\end{cases}
$$

Se repite entonces la división tomando cada vez el divisor y el resto del paso anterior, hasta obtener resto cero.
:::dimostrazione
Si un número $d$ divide a dos números $dh$ y $dk$, entonces también divide a su suma y a su diferencia, porque por la propiedad distributiva se cumple que $dh+dk=d(h+k)$ y $dh-dk=d(h-k)$. Además, si $d$ divide a $b$, también divide a su múltiplo $bq$.

Sea $d$ un divisor de $a$ y de $b$. Entonces $d$ divide a $bq$ y, por tanto, también divide a la diferencia $a-bq=r$. Recíprocamente, sea $d$ un divisor de $b$ y de $r$. Entonces $d$ divide a $bq$ y, por tanto, también divide a la suma $bq+r=a$. Así pues, los dos pares tienen los mismos divisores comunes.

Si $r=0$, entonces $a=bq$ y, por tanto, $b$ divide a $a$. Como ningún divisor de $b$ supera a $b$, el MCD es $b$.

En cada división el resto es menor que el divisor y el divisor es el resto del paso anterior. Al repetir la división, los restos positivos disminuyen en cada paso, por lo que en algún momento el resto es cero. El último divisor utilizado es el MCD.
:::
::::

:::esempio{titolo="Calcular el MCD mediante los restos"}
Para $132$ y $84$ se efectúan las divisiones enteras. En cada fila, el divisor y el resto pasan a ser el dividendo y el divisor de la fila siguiente.

$$
\begin{aligned}
132&=84\cdot1+48\\
84&=48\cdot1+36\\
48&=36\cdot1+12\\
36&=12\cdot3+0.
\end{aligned}
$$

El resto de la última división es cero, por lo que el máximo común divisor es el último divisor utilizado y vale $12$. Los números $132:12=11$ y $84:12=7$, obtenidos al dividir los datos iniciales entre $12$, tienen como único divisor común el $1$.
:::

:::esempio{titolo="Hallar el instante en que vuelven a coincidir dos señales"}
Dos señales, A y B, se emiten juntas en el instante $0$ y se repiten cada $8$ y cada $12$ segundos, respectivamente. Se busca el primer instante después del inicio en el que vuelven a emitirse juntas.

Los primeros instantes positivos de la señal A son $8$, $16$ y $24$, múltiplos de $8$. Los de la señal B son $12$ y $24$, múltiplos de $12$. Para que las señales coincidan se necesita un instante común a las dos sucesiones, es decir, un múltiplo común de $8$ y de $12$, y el primero es $\operatorname{mcm}(8,12)=24$. Las señales vuelven a coincidir, por tanto, al cabo de $24\,\mathrm{s}$, donde $\mathrm{s}$ es el símbolo del segundo.

El **periodo** de una señal es el tiempo que transcurre entre una repetición y la siguiente. El instante $24\,\mathrm{s}$ corresponde a $24:8=3$ periodos de la señal A y a $24:12=2$ periodos de la señal B. En la figura, la fila superior muestra los instantes de A y la inferior los de B.

::grafico{xmin=-2 xmax=27 ymin=-1.2 ymax=3.2 assi=0 vettori="-1,0,25.9,0" linee="0,2 24,2;0,1 24,1" punti="0,2,pieno;8,2,pieno;16,2,pieno;24,2,pieno;0,1,pieno;12,1,pieno;24,1,pieno" segmenti="24,0.05,24,2.13" etichette="-1,2.56,A;-1,1.47,B;0,-0.67,0;7.65,-0.67,8;11.5,-0.67,12;15.55,-0.67,16;23.5,-0.67,24;26,0.25,t" titolo="La primera coincidencia después del inicio se produce a los 24 segundos"}
:::

## Fracciones equivalentes y operaciones

::::teorema{#frazioni titolo="Equivalencia y comparación de fracciones"}
Dos fracciones son **equivalentes** cuando representan el mismo número. Al multiplicar el numerador y el denominador por un mismo número distinto de cero, se obtiene una fracción equivalente, por ejemplo, $\dfrac23=\dfrac{2\cdot2}{3\cdot2}=\dfrac46$. La operación inversa, es decir, dividir ambos términos entre un divisor común, se llama simplificar la fracción.

Para $a,b,c,d\in\mathbb Z$, con $b\ne0$ y $d\ne0$, se cumple $\dfrac ab=\dfrac cd$ *si y solo si* $ad=bc$. La expresión «si y solo si» indica que las dos igualdades son ambas verdaderas o ambas falsas. Los productos $ad$ y $bc$ se llaman **productos cruzados**. Para $\dfrac23$ y $\dfrac46$ se cumple que $2\cdot6=12$ y $3\cdot4=12$.

Si, además, los dos denominadores son positivos, el orden de las fracciones es el mismo que el de $ad$ y $bc$. Para $\dfrac23$ y $\dfrac34$, los productos son $2\cdot4=8$ y $3\cdot3=9$. Como $8<9$, se tiene $\dfrac23<\dfrac34$.
:::dimostrazione
Los dos **miembros** de una igualdad son las expresiones situadas a la izquierda y a la derecha del signo igual. Se multiplican los dos miembros de $\dfrac ab=\dfrac cd$ por $bd$, que es distinto de cero porque $b$ y $d$ lo son. En el miembro izquierdo se simplifica $b$ y queda $ad$, y en el derecho se simplifica $d$ y queda $bc$. Así se pasa de la igualdad entre fracciones a la igualdad entre productos $ad=bc$. Recíprocamente, al dividir entre $bd$ ambos miembros de $ad=bc$ se vuelve a la expresión inicial.

Para comparar se utiliza una propiedad de las desigualdades. Al multiplicar ambos miembros por un número positivo, se conserva el sentido de la desigualdad. Cuando $b>0$ y $d>0$, también $bd$ es positivo, por lo que la multiplicación por $bd$ conserva el sentido. Por tanto, $\dfrac ab<\dfrac cd$ equivale a $ad<bc$.
:::
::::

:::esempio{titolo="Simplificar y elegir un denominador común"}
Reducir una fracción a su **forma irreducible** significa dividir el numerador y el denominador entre su MCD. Para $\dfrac{18}{24}$, el MCD de $18$ y $24$ es $6$, por lo que

$$
\frac{18}{24}=\frac{18:6}{24:6}=\frac34.
$$

El numerador y el denominador pasan a ser coprimos.

Para sumar $\dfrac23$ y $\dfrac14$, se elige una partición de la unidad común a los dos sumandos, es decir, una división de la unidad en partes iguales que permita medir tanto los tercios como los cuartos. Se pueden usar doceavos porque $12$ es múltiplo de $3$ y de $4$.

$$
\frac23=\frac{2\cdot4}{3\cdot4}=\frac8{12},\qquad
\frac14=\frac{1\cdot3}{4\cdot3}=\frac3{12}.
$$

Dos tercios ocupan ocho doceavos y un cuarto ocupa tres. Cuando el denominador es el mismo, se suman los numeradores.

$$
\frac23+\frac14=\frac8{12}+\frac3{12}=\frac{11}{12}.
$$

En la figura, la unidad está dividida en $12$ partes y las dos cantidades aparecen una al lado de la otra. La última parte queda vacía porque todavía falta un doceavo para llegar a uno.

::grafico{xmin=-0.8 xmax=12.8 ymin=-0.65 ymax=2.25 assi=0 poligoni="0,0.68 8,0.68 8,1.45 0,1.45;8,0.68 11,0.68 11,1.45 8,1.45" linee="0,0.68 12,0.68 12,1.45 0,1.45 0,0.68;1,0.68 1,1.45;2,0.68 2,1.45;3,0.68 3,1.45;4,0.68 4,1.45;5,0.68 5,1.45;6,0.68 6,1.45;7,0.68 7,1.45;8,0.68 8,1.45;9,0.68 9,1.45;10,0.68 10,1.45;11,0.68 11,1.45" etichette="3.31,1.84,8 partes;8.71,1.84,3 partes;0,-0.05,0;11.79,-0.05,1" titolo="Suma de ocho doceavos y tres doceavos en la misma unidad"}
:::

::::teorema{titolo="Multiplicación y división de fracciones"}
El producto de dos fracciones tiene por numerador el producto de los numeradores y por denominador el producto de los denominadores. Por ejemplo, $\dfrac23\cdot\dfrac45=\dfrac{2\cdot4}{3\cdot5}=\dfrac8{15}$.

El inverso de una fracción distinta de cero se obtiene intercambiando el numerador y el denominador. El inverso de $\dfrac45$ es $\dfrac54$ porque $\dfrac45\cdot\dfrac54=\dfrac{20}{20}=1$. Dividir entre una fracción equivale a multiplicar por su inverso. Por ejemplo, $\dfrac23:\dfrac45=\dfrac23\cdot\dfrac54=\dfrac{10}{12}=\dfrac56$.

Para expresarlo con letras, sean $\dfrac ab$ y $\dfrac cd$ dos racionales con $b\ne0$ y $d\ne0$. El producto es $\dfrac{ac}{bd}$. Si $c\ne0$, el cociente es $\dfrac ab\cdot\dfrac dc$. El número $\dfrac dc$ es el inverso del divisor.
:::dimostrazione
La fracción $\dfrac ab$ es el producto de $a$ por $\dfrac1b$, que es el inverso de $b$. Por tanto, $\dfrac ab\cdot\dfrac cd=a\cdot\dfrac1b\cdot c\cdot\dfrac1d$. Para calcular el producto se agrupan los numeradores y los inversos de los denominadores, porque la multiplicación es asociativa y conmutativa. Se obtiene $(ac)\cdot\left(\dfrac1b\cdot\dfrac1d\right)$. El número $\dfrac1b\cdot\dfrac1d$ es el inverso de $bd$ porque al multiplicarlo por $bd$ se obtiene $1$. Así se obtiene el producto de los numeradores dividido entre el de los denominadores, $\dfrac{ac}{bd}$.

Para la división se busca un racional $q$ que cumpla $q\cdot\dfrac cd=\dfrac ab$, es decir, el número que multiplicado por el divisor da el dividendo. Como $\dfrac cd\cdot\dfrac dc=1$, al multiplicar ambos miembros por $\dfrac dc$ queda $q$ a la izquierda y se obtiene $q=\dfrac ab\cdot\dfrac dc$. La comprobación mediante la operación inversa confirma que el valor hallado permite recuperar el dividendo, porque $\dfrac ab\cdot\dfrac dc\cdot\dfrac cd=\dfrac ab\cdot1=\dfrac ab$.
:::
::::

:::esempio{titolo="Una fracción de una fracción"}
Se toman tres cuartos de dos tercios de un rectángulo de área unidad, es decir, de área $1$. Tomar «tres cuartos de» una cantidad significa multiplicarla por $\dfrac34$. Se divide el rectángulo en tres columnas iguales y cuatro filas iguales. Se forman $3\cdot4=12$ celdas iguales. Dos columnas representan $\dfrac23$ del rectángulo. Si se toman tres de las cuatro filas de esas dos columnas, es decir, sus $\dfrac34$, se seleccionan $2\cdot3=6$ de las doce celdas en total. Son las celdas coloreadas en la figura. El área seleccionada es, por tanto, $\dfrac{6}{12}=\dfrac12$, tal como se obtiene con la regla del producto $\dfrac34\cdot\dfrac23=\dfrac{3\cdot2}{4\cdot3}=\dfrac6{12}$.

::grafico{xmin=-0.45 xmax=3.45 ymin=-0.35 ymax=4.65 uguale=1 assi=0 poligoni="0,0 2,0 2,3 0,3" linee="0,0 3,0 3,4 0,4 0,0;1,0 1,4;2,0 2,4;0,1 3,1;0,2 3,2;0,3 3,3" titolo="Dos columnas por tres filas dan seis de las doce celdas"}
:::

:::attenzione{titolo="Simplificar un factor común a todos los términos"}
En una fracción solo se puede simplificar un número cuando es factor de todo el numerador y de todo el denominador. En la fracción $\dfrac{6+9}{3}$, el numerador es una suma. El número $3$ es factor de ambos sumandos, por lo que se saca factor común en toda la suma, $6+9=3(2+3)$, y se simplifica con el denominador.

$$
\frac{6+9}{3}=\frac{3(2+3)}3=2+3=5.
$$

El cálculo $\dfrac{6+9}{6}=1+9$ es incorrecto porque el $6$ del denominador se ha simplificado solo con el primer sumando. Dividir entre seis significa dividir cada sumando entre seis, por lo que el valor es $\dfrac{15}{6}=\dfrac52$, mientras que $1+9=10$.
:::

## Decimales exactos y periódicos

::::teorema{#decimali titolo="Resto de la división y expresión decimal"}
La expresión decimal de una fracción se obtiene dividiendo el numerador entre el denominador. Hay dos casos.

- La división termina. La expresión decimal es **exacta**, es decir, tiene un número finito de cifras después de la coma, como en $\dfrac34=0{,}75$.
- La división no termina y, a partir de cierto punto, un grupo de cifras, el **periodo**, se repite indefinidamente. La expresión decimal es **periódica**, como en $\dfrac13=0{,}333\ldots$, y el periodo se escribe una sola vez con una barra encima, $\dfrac13=0{,}\overline3$.

Un racional tiene una expresión decimal exacta o periódica.

Para una fracción irreducible con denominador positivo, la expresión decimal es exacta si y solo si el denominador, descompuesto en factores primos, contiene como únicos primos posibles el $2$ y el $5$. En forma de fórmula, el denominador es de la forma $2^u5^v$, con $u,v$ enteros no negativos, es decir, mayores o iguales que cero. Una potencia de exponente cero vale $1$, por lo que también el denominador $1=2^0\cdot5^0$ cumple la condición.

Por ejemplo, $\dfrac7{40}$ tiene una expresión decimal exacta porque $40=2^3\cdot5$, mientras que $\dfrac7{24}$ tiene una expresión decimal periódica porque $24=2^3\cdot3$ contiene el primo $3$.
:::dimostrazione
Después de la parte entera, cada cifra decimal se obtiene multiplicando el resto por $10$ y dividiendo entre el denominador $b$. El resto de una división entre $b$ es menor que $b$, por lo que los restos posibles son $0,1,\ldots,b-1$. Si aparece el cero, la división termina y la expresión decimal es exacta. En caso contrario, los restos están entre $1$ y $b-1$, por lo que en un máximo de $b$ pasos aparece un resto que ya se había obtenido. Los pasos siguientes se repiten porque parten del mismo valor y la expresión decimal es periódica.

Un decimal con $k$ cifras después de la coma es una fracción con denominador $10^k$, por ejemplo, $0{,}175=\dfrac{175}{1000}$ con $k=3$. Como $10=2\cdot5$, se tiene $10^k=2^k5^k$. Después de simplificar, el denominador es un divisor de $10^k$, por lo que los únicos primos posibles son el $2$ y el $5$.

Recíprocamente, si el denominador es $2^u5^v$, se elige $k\ge\max(u,v)$, donde $\max(u,v)$ indica el mayor de los números $u$ y $v$. El denominador divide a $10^k=2^k5^k$ porque sus exponentes son menores o iguales que $k$. Al multiplicar el numerador y el denominador por el cociente entre $10^k$ y $2^u5^v$, se obtiene una fracción equivalente con denominador $10^k$, por lo que la expresión decimal es exacta. Para $\dfrac7{40}$ se tiene que $k=3$ y $\dfrac7{40}=\dfrac{7\cdot25}{40\cdot25}=\dfrac{175}{1000}=0{,}175$.
:::
::::

:::esempio{titolo="Identificar el periodo a partir de los restos"}
Se divide $7$ entre $24$. El $24$ cabe cero veces en el $7$, por lo que la parte entera es cero y el primer resto es $7$. En cada paso se multiplica el resto por $10$ y se divide entre $24$. El cociente es la nueva cifra decimal y el resto pasa a la fila siguiente de la tabla.

| Resto inicial | Diez veces el resto | Cifra | Nuevo resto |
| --- | --- | --- | --- |
| $7$ | $70$ | $2$ | $22$ |
| $22$ | $220$ | $9$ | $4$ |
| $4$ | $40$ | $1$ | $16$ |
| $16$ | $160$ | $6$ | $16$ |

En la última fila vuelve a aparecer el resto $16$, por lo que en cada paso siguiente se obtiene la cifra $6$. La expresión decimal es $0{,}291666\ldots=0{,}291\overline6$. El periodo es $6$. Las cifras $291$ forman la parte decimal que precede al periodo, llamada parte no periódica o **anteperiodo**.
:::

:::esempio{titolo="De la expresión decimal periódica a la fracción"}
La fracción que corresponde a una expresión decimal dada se llama **fracción generatriz**. Se busca la de $z=0{,}2\overline{15}=0{,}2151515\ldots$. El anteperiodo es $2$ y el periodo es $15$.

Al multiplicar por $10$, la coma pasa al inicio del periodo. Si se vuelve a multiplicar por $100$, la coma se desplaza dos posiciones, tantas como cifras tiene el periodo, y queda la misma sucesión de cifras después de la coma. Por tanto,

$$
\begin{aligned}
10z&=2{,}\overline{15}\\
1000z&=215{,}\overline{15}\\
1000z-10z&=215{,}\overline{15}-2{,}\overline{15}\\
990z&=213\\
z&=\frac{213}{990}=\frac{71}{330}.
\end{aligned}
$$

Las partes periódicas se cancelan al restar. En el último paso se divide entre $990$ y se simplifica entre $3$. El valor obtenido es mayor que $0{,}2$ y menor que $0{,}22$, de acuerdo con las dos primeras cifras de la expresión inicial.
:::

## Operaciones e interpretación en los problemas

:::esempio{#problemi titolo="Elegir el cociente e interpretar el resto"}
Una caja contiene $31$ bolígrafos rojos y $23$ azules. Cada paquete completo contiene $4$ rojos y $3$ azules. Se busca el número de paquetes completos y el de bolígrafos que sobran.

Las divisiones enteras $31=7\cdot4+3$ y $23=7\cdot3+2$ muestran que tanto los rojos como los azules alcanzan para $7$ paquetes. Para formar un octavo paquete harían falta en total $8\cdot4=32$ bolígrafos rojos y $8\cdot3=24$ azules, cantidades superiores a las disponibles. Por tanto, quedan fuera de los paquetes tres rojos y dos azules. Si los dos cocientes fueran distintos, el número de paquetes completos sería el menor de los dos.

Si se regalan dos paquetes, quedan $7-2=5$ paquetes y los $3+2=5$ bolígrafos sueltos. Cada paquete contiene $4+3=7$ bolígrafos, por lo que el total es de $5\cdot7+5=40$ bolígrafos. Se obtiene el mismo resultado restando los $2\cdot7=14$ bolígrafos regalados de los $31+23=54$ iniciales, porque $54-14=40$.

El cociente cuenta los paquetes completos y el resto cuenta los bolígrafos sueltos. Los paquetes y los bolígrafos son dos unidades de medida distintas, por lo que los $5$ paquetes se convierten en bolígrafos mediante el producto $5\cdot7$ antes de sumar los $5$ bolígrafos sueltos. Las dos unidades de medida también permiten distinguir los pasos de la comprobación.
:::

:::esempio{titolo="Identificar el todo al que se refiere una fracción"}
Un recipiente contiene agua hasta los $\dfrac34$ de su capacidad, es decir, de la cantidad máxima que puede contener. Se extrae $\dfrac13$ del agua que contiene. Como el tercio se refiere al agua, la cantidad extraída corresponde a $\dfrac13\cdot\dfrac34=\dfrac3{12}=\dfrac14$ de la capacidad total. La parte que queda es

$$
\frac34-\frac14=\frac24=\frac12.
$$

Se comprueba el resultado observando que, tras extraer $\dfrac13$ del agua, queda $1-\dfrac13=\dfrac23$. El producto $\dfrac23\cdot\dfrac34=\dfrac6{12}=\dfrac12$ da la misma fracción de la capacidad.

En la figura, el recipiente está dividido en cuatro partes iguales. Las dos primeras siguen llenas y la tercera representa el agua extraída.

::grafico{xmin=-0.6 xmax=4.6 ymin=-0.65 ymax=1.85 assi=0 poligoni="0,0.08 2,0.08 2,0.86 0,0.86;2,0.08 3,0.08 3,0.86 2,0.86" linee="0,0.08 4,0.08 4,0.86 0,0.86 0,0.08;1,0.08 1,0.86;2,0.08 2,0.86;3,0.08 3,0.86" etichette="0.48,1.22,Queda;2.14,1.22,Extracción" titolo="La tercera parte representa el agua extraída"}
:::
