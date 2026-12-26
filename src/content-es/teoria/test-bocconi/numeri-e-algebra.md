---
titolo: "Números, conjuntos y álgebra"
sommario: "Números reales, porcentajes, conjuntos, fórmulas, ecuaciones, inecuaciones y sistemas."
---

## Números reales, orden y operaciones aritméticas

:::definizione{#numeri-reali titolo="Números en la recta real"}
Los puntos en la recta numérica representan los **números reales**. El cero es el origen y los números aumentan a la derecha. La notación $a<b$ coloca $a$ a la izquierda de $b$. La misma regla ordena dos números negativos. Por ejemplo, $-9<-4$ porque $-9$ está más a la izquierda.

Un **intervalo** contiene todos los números entre dos puntos finales. El intervalo $[a,b)$ incluye $a$ y excluye $b$, por lo que $x\in[a,b)$ es equivalente a $a\le x<b$. Un punto final infinito siempre toma un soporte redondo.
:::

:::osservazione{titolo="Operaciones con números con signo"}
La adición de un número negativo mueve un punto a la izquierda. La resta $b$ es equivalente a sumar su opuesto $-b$. Por ejemplo, $2-(-5)=2+5=7$. Al multiplicar o dividir dos números distintos de cero, el resultado es positivo si los signos coinciden y negativo si son opuestos. Si cualquiera de los dos factores es cero, el producto es cero. Un divisor debe ser distinto de cero.

En $-3^2+10$ la exponenciación tiene prioridad sobre el signo menos, por lo que el resultado es $-9+10=1$. En $(-3)^2+10$, la base es $-3$, por lo que el resultado es $19$.
:::

:::definizione{titolo="Fracciones y comparaciones"}
La fracción $\dfrac{a}{b}$ es el cociente de $a$ y $b$, con $b\ne 0$. Multiplicar el numerador y el denominador por el mismo número distinto de cero conserva el cociente. Esto nos permite usar un denominador común para sumar o comparar fracciones.

Si $b$ y $d$ son positivos, comparar $\dfrac{a}{b}$ y $\dfrac{c}{d}$ es equivalente a comparar $ad$ y $bc$, porque multiplicar ambos números por $bd>0$ conserva su orden. Si los denominadores pueden ser negativos, ayuda mover cualquier signo menos al numerador primero.

Dividir por $\dfrac{c}{d}\ne 0$ es equivalente a multiplicar por su recíproco $\dfrac{d}{c}$. El cálculo $\dfrac{5}{6}\div\dfrac{10}{9}$ da, por tanto, $\dfrac{5}{6}\cdot\dfrac{9}{10}=\dfrac34$.
:::

:::esempio{titolo="Comparación de fracciones negativas"}
Para comparar $-\dfrac{7}{12}$ y $-\dfrac{3}{5}$, utilice el denominador común $60$. Las dos fracciones se convierten en $-\dfrac{35}{60}$ y $-\dfrac{36}{60}$. Como $-35>-36$, el número mayor es $-\dfrac{7}{12}$.
:::

:::definizione{titolo="Valor absoluto y distancia"}
El **valor absoluto** $|x|$ es la distancia de $x$ desde cero. Es igual a $x$ cuando $x\ge 0$ y $-x$ cuando $x<0$. La distancia entre los puntos $x$ y $a$ es $|x-a|$, por lo que $|4-(-2)|=6$.

Por ejemplo, $|x+1|\le 3$ describe los puntos cuya distancia desde $-1$ es como máximo $3$. Los puntos finales son $-1-3=-4$ y $-1+3=2$, ambos incluidos. En el gráfico de $y=|x+1|$, la misma condición selecciona alturas por debajo o en la recta $y=3$.

::grafico{f="abs(x+1);3" xmin=-6 xmax=4 ymin=-1 ymax=6 punti="-4,3;2,3" titolo="La distancia a −1 es 3 para x = −4 y para x = 2."}
:::

## Razones, porcentajes y unidades

:::definizione{#rapporti-percentuali titolo="Razones, proporciones y valores de referencia"}
Una **relación** relaciona dos cantidades. Si el concentrado y el agua están en la proporción $2:7$, hay $7$ partes de agua por cada $2$ partes de concentrado. Hay $9$ partes en total, por lo que el concentrado constituye $\dfrac29$ de la mezcla. La relación de concentrado a agua es $\dfrac27$.

En una **proporción**, dos proporciones son iguales. Si $4$ portátiles idénticos cuestan $7\,\mathrm{EUR}$, el precio unitario es $\dfrac74\,\mathrm{EUR}$. Al mismo precio unitario, $10$ portátiles cuestan $10\cdot\dfrac74=17{,}50\,\mathrm{EUR}$. El precio total es proporcional al número de cuadernos porque el coste por artículo se mantiene constante.
:::

:::definizione{titolo="Porcentajes y variación relativa"}
Un porcentaje $p\,\%$ de un valor de referencia $B$ es $\dfrac{p}{100}B$. Si el valor de referencia es el precio original, un aumento de $p\,\%$ lo multiplica por $1+\dfrac{p}{100}$. Una disminución de $p\,\%$, con $0\le p\le 100$, utiliza el factor $1-\dfrac{p}{100}$.

Para recuperar el valor de referencia del valor final, divida por el factor, siempre que no sea cero. Cuando un valor inicial $B>0$ cambia a un valor final $F$, su cambio relativo es $\dfrac{F-B}{B}$. El signo indica si el valor aumentó o disminuyó.
:::

:::esempio{titolo="Variaciones porcentuales sucesivas"}
Un precio de $80\,\mathrm{EUR}$ sube en $25\,\%$, por lo que se convierte en $80\cdot 1{,}25=100\,\mathrm{EUR}$. Una reducción posterior de $20\,\%$ vale $20\,\mathrm{EUR}$ porque el valor de referencia es ahora $100\,\mathrm{EUR}$. Por tanto, el precio vuelve a ser $80\,\mathrm{EUR}$. Los dos cambios corresponden a multiplicar los factores $1{,}25\cdot 0{,}8=1$.
:::

:::osservazione{titolo="Porcentajes y puntos porcentuales"}
Si una acción sube de $30\,\%$ a $36\,\%$, la diferencia es de $6$ **puntos porcentuales**. El aumento relativo de la cuota es de $\dfrac{36-30}{30}=\dfrac15=20\,\%$. El segundo cálculo utiliza la cuota inicial como valor de referencia.
:::

:::definizione{titolo="Conversión de unidades"}
El factor de conversión de longitud es cuadrado para las áreas y al cubo para los volúmenes. Por ejemplo, $1\,\mathrm{m}=100\,\mathrm{cm}$,
$$
\begin{aligned}
1\,\mathrm{m}^2 &= 10\,000\,\mathrm{cm}^2,\\[6pt]
1\,\mathrm{m}^3 &= 1\,000\,000\,\mathrm{cm}^3.
\end{aligned}
$$

Con las unidades compuestas, maneje el numerador y el denominador por separado. Como $1\,\mathrm{km}=1\,000\,\mathrm{m}$ y $1\,\mathrm{h}=3\,600\,\mathrm{s}$, el resultado es $54\,\mathrm{km/h}=\dfrac{54\cdot 1\,000}{3\,600}\,\mathrm{m/s}=15\,\mathrm{m/s}$.
:::

## Conjuntos y diagramas

:::definizione{#insiemi titolo="Pertenencia e inclusión"}
Un **conjunto** es una colección de elementos. La notación $x\in A$ dice que $x$ es un elemento de $A$. Escribimos $A\subseteq B$ si cada elemento de $A$ también pertenece a $B$. La inclusión se refiere a dos conjuntos, por lo que un número y el conjunto que contiene solo ese número juegan diferentes roles. Si es $A=\{1,4\}$, entonces $1\in A$ y $\{1\}\subseteq A$.

El conjunto vacío $\varnothing$ es un subconjunto de cada conjunto. Cuando cada uno de los dos conjuntos es un subconjunto del otro, tienen los mismos elementos y, por tanto, son iguales.
:::

:::definizione{titolo="Unión, intersección y complementario"}
La **unión** $A\cup B$ contiene los elementos que pertenecen a al menos uno de los dos conjuntos. La **intersección** $A\cap B$ contiene las que pertenecen a ambos. El complemento de $A$ con respecto a un conjunto universal $U\supseteq A$ es $A^c=U\setminus A$ y consiste en los elementos de $U$ fuera $A$.

Para un universo finito, podemos contar a través de cuatro regiones disjuntas. Cada elemento está en $A$ solamente, en $B$ solamente, en ambos o en ninguno. Como $\lvert A\rvert+\lvert B\rvert$ cuenta la intersección dos veces, el número de elementos en la unión es $\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$.
:::

:::esempio{titolo="De una lista a un diagrama"}
Sean $U=\{1,2,3,4,5,6,7,8\}$, $A=\{1,3,4,8\}$ y $B=\{3,5,8\}$. Se deduce que $A\cap B=\{3,8\}$ porque $3$ y $8$ son elementos compartidos. La Unión tiene $4+3-2=5$ elementos. Los elementos fuera de la unión son, por tanto, $2$, $6$ y $7$.

::venn{tipo="due" nomi="A,B" ambiente="U" universo=1 zone="ab" elementi="a:1,4;ab:3,8;b:5;u:2,6,7" titolo="Los elementos 3 y 8 pertenecen a la intersección de A y B."}
:::

:::definizione{titolo="Producto cartesiano"}
El **producto cartesiano** $A\times B$ consiste en pares ordenados $(a,b)$ con $a\in A$ y $b\in B$. Cada elemento de $A$ puede emparejarse con cada elemento de $B$, por lo que para conjuntos finitos $\lvert A\times B\rvert=\lvert A\rvert\,\lvert B\rvert$.

Por ejemplo, si $A=\{p,q\}$ y $B=\{1,2\}$, entonces $A\times B=\{(p,1),(p,2),(q,1),(q,2)\}$. En $B\times A$, la primera entrada de cada par es un número. El orden del par registra el papel de cada elección.
:::

:::osservazione{titolo="Complementarios de uniones e intersecciones"}
Un elemento de $U$ está fuera de la unión si está fuera de ambos conjuntos. Por tanto, $(A\cup B)^c=A^c\cap B^c$. Un elemento de $U$ está fuera de la intersección si está fuera de al menos uno de los conjuntos. Por tanto, $(A\cap B)^c=A^c\cup B^c$.
:::

## Polinomios y factorización

:::definizione{#polinomi titolo="Términos semejantes y operaciones"}
Un polinomio en $x$ es una suma finita de términos $ax^n$, donde cada coeficiente $a$ es real y cada exponente $n$ es un entero no negativo. Los coeficientes de términos con la misma potencia se pueden añadir. Por ejemplo, $3x^2-5x+2x^2=5x^2-5x$.

Para multiplicar dos polinomios, la ley distributiva empareja cada término del primero con cada término del segundo. Por ejemplo, $(x-6)(x+2)=x^2+2x-6x-12=x^2-4x-12$. Los términos cruzados determinan el coeficiente de $x$.
:::

:::definizione{titolo="Identidades y factores comunes"}
La ley distributiva permite tanto la expansión como la factorización. Por ejemplo, $12x^3-8x^2=4x^2(3x-2)$ porque $4x^2$ divide ambos términos.

Las identidades más útiles son
$$
\begin{aligned}
(a+b)^2 &= a^2+2ab+b^2,\\[6pt]
(a-b)^2 &= a^2-2ab+b^2,\\[6pt]
(a-b)(a+b) &= a^2-b^2.
\end{aligned}
$$
Los dos primeros siguen multiplicando dos binomios idénticos. En el tercero, los términos cruzados se cancelan. Así es como se puede reconocer una diferencia de cuadrados como $25x^2-9=(5x-3)(5x+3)$.
:::

:::esempio{titolo="Factorización de un trinomio de segundo grado mónico"}
Supongamos que queremos el factor $x^2-x-20$. Para escribirlo como $(x+r)(x+s)$, necesitamos $r+s=-1$ y $rs=-20$. Los números $4$ y $-5$ cumplen con estas condiciones, por lo que
$$
x^2-x-20=(x+4)(x-5).
$$
La factorización resuelve la ecuación correspondiente porque el producto es cero exactamente cuando $x=-4$ o $x=5$.
:::

:::attenzione{titolo="Dominio antes de simplificar"}
La fracción $\dfrac{x^2-16}{x-4}$ se define para $x\ne 4$. En este dominio, la cancelación del factor $x-4$ da $x+4$. La expresión original permanece indefinida en $x=4$ aunque $x+4$ sea igual a $8$. Los valores excluidos provienen del problema original.
:::

:::osservazione{titolo="Divisibilidad por un factor lineal"}
Dividir el polinomio $P(x)$ por $x-r$ da un cociente $Q(x)$ y un resto constante $k$. Por tanto, $P(x)=(x-r)Q(x)+k$. Sustituyendo a $x=r$ da $P(r)=k$. Por tanto, $P(x)$ es divisible por $x-r$ exactamente cuando $P(r)=0$. Por ejemplo, $P(x)=x^3-2x+1$ tiene el factor $x-1$, porque $P(1)=1-2+1=0$.
:::

## Potencias y radicales

:::definizione{#potenze-radicali titolo="Exponentes enteros"}
Para un número entero positivo $n$, $a^n$ indica el producto de $n$ factores igual a $a$. Para $a\ne0$, establecemos $a^0=1$ y $a^{-n}=\dfrac1{a^n}$. La base $0$ se permite con exponentes enteros positivos.

Cuando las expresiones están definidas, las reglas son
$$
a^m a^n=a^{m+n},\qquad
\frac{a^m}{a^n}=a^{m-n},\qquad
(a^m)^n=a^{mn}.
$$
El cociente requiere $a\ne0$. Por ejemplo, $\dfrac{2^7}{2^4}=2^{7-4}=8$. Ninguna regla correspondiente añade exponentes cuando se añaden las potencias mismos.
:::

:::definizione{titolo="Raíces de índice par e impar"}
La raíz cuadrada $\sqrt{u}$ se define para $u\ge0$ y es el **número no negativo** cuyo cuadrado es $u$. $\sqrt{x^2}=|x|$, incluso cuando $x$ es negativo. Por ejemplo, $\sqrt{(-7)^2}=7$. La ecuación $x^2=49$ tiene tanto $7$ como $-7$ como soluciones.

Una raíz de índice impar admite cualquier radicando real. Por ejemplo, $\sqrt[3]{-27}=-3$ porque $(-3)^3=-27$. Para $a>0$, la potencia racional $a^{\frac{m}{n}}$ indica $\sqrt[n]{a^m}$, donde $m$ es un número entero y $n$ un número entero positivo.
:::

:::esempio{titolo="Radicales semejantes y dominio"}
Teniendo en cuenta que $72=36\cdot 2$ y $8=4\cdot 2$,
$$
\sqrt{72}-2\sqrt{8}
=6\sqrt{2}-4\sqrt{2}
=2\sqrt{2}.
$$

Para la fracción $\dfrac{1}{\sqrt{2x-6}}$, elradicado debe ser no negativo y el denominador debe ser distinto decero. En conjunto, estas condiciones dan $2x-6>0$, por lo que $x>3$.
:::

:::attenzione{titolo="Raíz de una suma"}
Para $u,v\ge0$, el producto $\sqrt{u}\sqrt{v}$ es igual a $\sqrt{uv}$. La raíz cuadrada de una suma sigue una regla diferente. Con $u=9$ y $v=16$, se deduce que $\sqrt{9+16}=5$, mientras que $\sqrt9+\sqrt{16}=7$. La ley distributiva se aplica a la multiplicación sobre la adición.
:::

:::esempio{titolo="Racionalización de un denominador"}
Como $(\sqrt{11}+3)(\sqrt{11}-3)=11-9=2$,
$$
\frac{2}{\sqrt{11}+3}
=\frac{2(\sqrt{11}-3)}{(\sqrt{11}+3)(\sqrt{11}-3)}
=\sqrt{11}-3.
$$
La expresión $\sqrt{11}-3$ es el conjugado del denominador. Multiplicar el numerador y el denominador por el conjugado hace que el nuevo denominador sea una diferencia de cuadrados.
:::

:::esempio{titolo="Ecuaciones con una raíz cuadrada"}
La ecuación $\sqrt{u}=v$ requiere $v\geq 0$ y $u=v^2$. La cuadrática da la segunda condición, y la raíz cuadrada toma valores no negativos. Para $\sqrt{5-x}=x-3$, esto da $x\geq 3$ y $5-x=(x-3)^2$. La segunda condición es equivalente a $(x-1)(x-4)=0$. Solo $x=4$ satisface $x\geq 3$, y ambos lados son iguales a $1$.
:::

## Fórmulas y ecuaciones

:::definizione{#formule-equazioni titolo="Ecuaciones equivalentes"}
Una **ecuación** es una igualdad que contiene una incógnita. Sus soluciones son los valores de la incógnita que hacen verdadera la igualdad. Sumar o restar la misma cantidad en ambos lados conserva las soluciones. La división por una cantidad es válida siempre que no sea cero. Si depende de un parámetro o de la incógnita, se considera por separado el caso en que vale cero.

Para una ecuación $ax=b$ con $a\ne0$, se deduce que $x=\dfrac{b}{a}$. Si es $a=0$, cada número real satisface la ecuación cuando es $b=0$, y ninguno lo satisface cuando es $b\ne0$.
:::

:::esempio{titolo="Despeje de una variable en una fórmula"}
La relación $P=2(l+w)$ da el perímetro de un rectángulo con los lados $l$ y $w$. Dividiendo por $2$ rendimientos $\dfrac{P}{2}=l+w$, así
$$
w=\frac{P}{2}-l.
$$
Si es $P=42\,\mathrm{cm}$ y $l=13\,\mathrm{cm}$, el resultado es $w=8\,\mathrm{cm}$. En el modelo geométrico, la anchura es positiva, por lo que los datos deben satisfacer generalmente $P>2l$.
:::

:::esempio{titolo="Condiciones de dominio al despejar"}
En el modelo $v=\dfrac{s}{t}$, con $t>0$, $v$ es la distancia $s$ recorrida dividida por el tiempo tomado. Multiplicar por $t$ da $s=vt$, que es válido para cada elección admisible de las cantidades originales. Para obtener $t=\dfrac{s}{v}$ también necesitamos $v\ne0$. Si es $s=v=0$, la relación original se mantiene por cada $t>0$. Por tanto, los dos reordenamientos requieren condiciones diferentes.
:::

:::definizione{titolo="Ecuaciones de segundo grado"}
Una ecuación cuadrática tiene la forma $ax^2+bx+c=0$ con $a\ne0$. Su **discriminante** es $\Delta=b^2-4ac$. Cuando $\Delta>0$, hay dos raíces reales distintas. Cuando $\Delta=0$, hay una raíz real repetida. Cuando $\Delta<0$, no hay raíces reales. En los dos primeros casos, utilizamos
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}.
$$

La fórmula sigue multiplicando la ecuación por $4a$ y completando el cuadrado, que produce $(2ax+b)^2=\Delta$. Un número real al cuadrado no es negativo, por lo que el signo de $\Delta$ determina los tres casos.
:::

:::esempio{titolo="Elección de una raíz y comprobación del resultado"}
Un rectángulo tiene lados $x$ y $x+5$ en centímetros y área $36\,\mathrm{cm}^2$. El modelo requiere $x>0$, por lo que resolvemos $x(x+5)=36$ bajo esta condición. Los factores de la ecuación como $(x+9)(x-4)=0$. Las raíces son $-9$ y $4$, por lo que la anchura es $4\,\mathrm{cm}$. El otro lado es $9\,\mathrm{cm}$ y su producto es $36\,\mathrm{cm}^2$.
:::

## Inecuaciones y valor absoluto

:::definizione{#disequazioni titolo="Orden e inversión del sentido de la desigualdad"}
Una **desigualdad** compara dos expresiones usando $<$, $\leq$, $>$ u $\geq$. Sus soluciones son los valores de la incógnita para los que la comparación es verdadera. Agregar la misma cantidad en ambos lados preserva la dirección. Multiplicar o dividir por un número positivo también lo conserva. Un multiplicador o divisor negativo invierte la dirección porque invierte el orden en la recta numérica.

Por ejemplo, $5-3x>11$ es equivalente a $-3x>6$. Por tanto, dividir por $-3$ da $x<-2$.
:::

:::definizione{titolo="Signo de un producto o cociente"}
Los ceros de los factores dividen la recta numérica en intervalos. En cada intervalo, los signos de los factores determinan el signo del producto. Para un cociente, los ceros del denominador también separan intervalos y siempre se excluyen de la solución.

Un factor $(x-a)^2$ es positivo en ambos lados de $a$ y cero en $a$, por lo que su signo no cambia entre los dos intervalos adyacentes. Si la desigualdad incluye igualdad, incluya los ceros del numerador donde el denominador es distinto de cero.
:::

:::esempio{titolo="Signo de un polinomio de segundo grado"}
Consideremos $-x^2+3x+4\ge0$. El cuadrático es $-(x+1)(x-4)$, por lo que sus ceros son $x=-1$ y $x=4$. Entre ellos, $x+1$ es positivo y $x-4$ es negativo. El signo menos hace que el positivo cuadrático. En los intervalos exteriores los dos factores tienen el mismo signo, por lo que el cuadrático es negativo. La solución es $[-1,4]$, con ambos ceros incluidos.

::grafico{f="-x^2+3*x+4" xmin=-3 xmax=6 ymin=-10 ymax=8 punti="-1,0;4,0" titolo="La función cuadrática es no negativa entre sus ceros, incluidos ambos extremos."}
:::

:::definizione{titolo="Ecuaciones e inecuaciones con valor absoluto"}
Para $r>0$, la ecuación $|u|=r$ es equivalente a $u=r$ u $u=-r$. La condición $|u|\le r$ es equivalente a $-r\le u\le r$. Para un intervalo exterior, $|u|>r$ es equivalente a $u<-r$ o $u>r$. El intervalo interno recoge pequeñas distancias desde cero. Los dos intervalos exteriores contienen grandes distancias.

Cuando $r=0$, la desigualdad $|u|\le0$ se mantiene exactamente cuando $u=0$. Para un umbral negativo $r<0$, $|u|\le r$ es imposible y $|u|>r$ se mantiene en todo el dominio. Cuando ambos miembros contienen la incógnita, se pueden distinguir casos según el signo de la expresión que hay dentro de cada valor absoluto.
:::

:::esempio{titolo="Distancia a un valor de referencia"}
Consideremos $|2x-5|>3$. En el primer caso, $2x-5<-3$, por lo que $x<1$. En el segundo caso, $2x-5>3$, por lo que $x>4$. La solución es $(-\infty,1)\cup(4,+\infty)$. Los puntos finales corresponden a distancias exactamente iguales al umbral y se excluyen.
:::

## Sistemas con dos incógnitas

:::definizione{#sistemi titolo="Soluciones como pares ordenados"}
Una solución de un **sistema** es un par ordenado $(x,y)$ que satisface cada ecuación. El método de sustitución consiste en despejar una incógnita en una ecuación y sustituir su expresión en la otra. El método de reducción combina las ecuaciones para eliminar una incógnita. Si ambas ecuaciones en un sistema lineal con dos variables representan rectas, sus soluciones son los puntos compartidos por las rectas. Las rectas pueden encontrarse en un punto, ser distintas y paralelas, o coincidir.
:::

:::esempio{titolo="Eliminación de una variable"}
Considerar
$$
\begin{cases}
3x+2y=17,\\
x-2y=3.
\end{cases}
$$
Sumando las dos ecuaciones se obtiene $4x=20$, por lo que $x=5$. La segunda ecuación da $5-2y=3$, por lo que $y=1$. En el primero, $3\cdot 5+2\cdot 1=17$, confirmando que $(5,1)$ satisface ambas ecuaciones.
:::

:::osservazione{titolo="Rectas paralelas y coincidentes"}
Las ecuaciones $2x+y=4$ y $4x+2y=9$ son inconsistentes, porque doblar la primera da $4x+2y=8$. Si la constante a la derecha de la segunda ecuación fuera $8$, satisfacer la primera implicaría la segunda. Las soluciones serían todas pares $(x,4-2x)$ a medida que varía $x$.
:::

:::esempio{titolo="Sistema con una condición de segundo grado"}
Queremos los pares cuya suma sea $7$ y cuyo producto sea $10$. La ecuación $x+y=7$ da $y=7-x$. La segunda condición $xy=10$ da $x(7-x)=10$, o $x^2-7x+10=0$. Factorización de rendimientos
$$
(x-2)(x-5)=0.
$$
Para el $x=2$ el resultado es $y=5$. Para el $x=5$ el resultado es $y=2$. Ambos pares satisfacen las condiciones de suma y producto, por lo que el conjunto de soluciones es $\{(2,5),(5,2)\}$.
:::

:::osservazione{titolo="Comprobación de un par ordenado"}
En un sistema no lineal, la sustitución a menudo produce una ecuación cuadrática. Su discriminante puede producir dos, una o cero posibilidades para la variable restante. Cada candidato determina un par que puede ser comparado con ambas ecuaciones originales. La sustitución descarta cualquier solución adicional introducida por la cuadratura. Si se divide por una expresión que contiene la incógnita, se comprueban por separado los valores que anularían el divisor.
:::
