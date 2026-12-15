---
titolo: "Potencias, proporciones y porcentajes"
sommario: "Propiedades de las potencias, órdenes de magnitud, razones entre medidas, modelos de proporcionalidad y variaciones porcentuales."
---

En este capítulo se hacen cálculos con potencias, se escriben números como $0{,}0032$ mediante potencias de diez, se resuelven proporciones como $2:3=8:x$ y se calculan descuentos y aumentos. Los exponentes volverán a aparecer en el cálculo con letras. En estadística, los porcentajes servirán para expresar las frecuencias relativas, es decir, para indicar qué parte de un grupo presenta una determinada característica.

## Base, exponente y signo

:::definizione{#base-e-segno titolo="La base de una potencia"}
En una multiplicación, los números que se multiplican se llaman factores y el resultado se llama producto. Una **potencia** es un producto de factores iguales. El producto $2\cdot2\cdot2\cdot2$ tiene cuatro factores iguales a $2$ y se escribe $2^4$, que se lee «dos elevado a la cuarta» y vale $16$. El número que se repite es la **base**. El número escrito arriba a la derecha es el **exponente** e indica cuántos factores hay.

Si se emplean letras y $n$ es un entero positivo (uno de los números $1,2,3,\dots$), la potencia $a^n$ es el producto de $n$ factores iguales a $a$. En particular, $a^1=a$.

Una base negativa se escribe entre paréntesis. En la expresión $(-2)^n$ cada factor es $-2$. El producto de dos números negativos es positivo, por lo que los primeros valores son

$$
\begin{aligned}
(-2)^1&=-2,\\[6pt]
(-2)^2&=(-2)\cdot(-2)=4,\\[6pt]
(-2)^3&=4\cdot(-2)=-8,\\[6pt]
(-2)^4&=(-8)\cdot(-2)=16.
\end{aligned}
$$

Si $n$ es par (es decir, $2,4,6,\dots$), los factores negativos se agrupan en parejas y cada pareja da un producto positivo, por lo que la potencia es positiva. Si $n$ es impar (es decir, $1,3,5,\dots$), después de formar las parejas queda un factor negativo y la potencia es negativa. En la figura, los puntos $v=(-2)^n$ se sitúan alternativamente por debajo y por encima del eje horizontal.

::grafico{xmin=0 xmax=4.6 ymin=-10 ymax=18 nomi="n,v" punti="1,-2,pieno;2,4,pieno;3,-8,pieno;4,16,pieno" segmenti="2,0,2,4;3,0,3,-8;4,0,4,16" titolo="Los valores $v=(-2)^n$ alternan de signo para $n=1,2,3,4$"}

En la expresión $-2^4$, sin paréntesis, el exponente solo afecta al número $2$, por lo que la base de la potencia es $2$. Primero se calcula $2^4=16$ y después se toma su opuesto, es decir, el mismo número con el signo cambiado. Se obtiene $-2^4=-16$, mientras que $(-2)^4=16$.

Las dos expresiones $(-2)^3$ y $-2^3$ valen $-8$. Los dos valores coinciden porque el exponente es impar y, en ese caso, la potencia de base negativa tiene el mismo signo que el opuesto de $2^3$.
:::

::::teorema{#potenze titolo="Producto, cociente y potencia de una potencia"}
Las cuatro propiedades siguientes permiten calcular con potencias sin escribir todos los factores. En las fórmulas, $m$ y $n$ son enteros positivos. El símbolo $\ne$ se lee «distinto de».

- **Producto de potencias de la misma base.** Se suman los exponentes. Por ejemplo, $2^3\cdot2^2=(2\cdot2\cdot2)\cdot(2\cdot2)=2^5$. La fórmula es $a^m a^n=a^{m+n}$.
- **Potencia de una potencia.** Se multiplican los exponentes. Por ejemplo, $(2^3)^2=2^3\cdot2^3=2^6$. La fórmula es $(a^m)^n=a^{mn}$.
- **Cociente de potencias de la misma base.** El cociente es el resultado de una división y se escribe con dos puntos o con una raya de fracción. Se restan los exponentes. Por ejemplo, $2^5:2^2=\dfrac{2\cdot2\cdot2\cdot2\cdot2}{2\cdot2}=2^3$. En símbolos, para $a\ne0$ y $m>n$ se tiene $\dfrac{a^m}{a^n}=a^{m-n}$. Se exige que $a\ne0$ porque la división entre cero no está definida.
- **Producto de potencias del mismo exponente.** Se multiplican las bases. Por ejemplo, $2^3\cdot5^3=(2\cdot5)\cdot(2\cdot5)\cdot(2\cdot5)=10^3$. La fórmula es $a^n b^n=(ab)^n$.

En la expresión $2^{3^2}$, sin paréntesis, se calcula primero el exponente $3^2=9$, por lo que $2^{3^2}=2^9=512$. En cambio, la potencia de una potencia $(2^3)^2$ vale $2^6=64$.

:::dimostrazione
En el producto $a^m a^n$ se escriben uno a continuación del otro dos grupos de factores iguales a $a$. El primer grupo contiene $m$ factores y el segundo $n$, por lo que en total hay $m+n$ factores.

En la potencia $(a^m)^n$, el grupo de $m$ factores se repite $n$ veces, por lo que en total hay $mn$ factores.

En el cociente $\dfrac{a^m}{a^n}$, el numerador tiene $m$ factores y el denominador tiene $n$. Simplificar significa dividir el numerador y el denominador entre un mismo número distinto de cero. Como $a\ne0$, se cancelan los $n$ factores del denominador con $n$ factores del numerador. En el numerador quedan $m-n$ factores y en el denominador queda $1$.

En el producto $a^n b^n$ hay $n$ factores iguales a $a$ y $n$ factores iguales a $b$. En una multiplicación se puede cambiar el orden de los factores, por lo que se empareja cada factor $a$ con un factor $b$ y se obtienen $n$ factores iguales a $ab$.
:::
::::

:::esempio{titolo="Elección de la propiedad según la forma del producto"}
En el producto $2^4\cdot5^4$ las bases son distintas y los exponentes son iguales. Por tanto, se multiplican las bases y se obtiene $(2\cdot5)^4=10^4=10000$.

En el producto $2^4\cdot 2^5$ las bases son iguales. El primer grupo tiene cuatro factores iguales a $2$ y el segundo tiene cinco, por lo que el producto vale $2^{4+5}=2^9=512$.

Las propiedades anteriores se aplican a productos y cocientes. En la suma $2^4+2^5$, en cambio, se extrae factor común. Como $2^5=2^4\cdot2$, el factor $2^4$ aparece en ambos sumandos y se extrae como factor común, es decir, se escribe una sola vez delante de la suma de lo que queda.

$$
\begin{aligned}
2^4+2^5&=2^4\cdot1+2^4\cdot2\\[6pt]
&=2^4\cdot(1+2)\\[6pt]
&=16\cdot3=48.
\end{aligned}
$$
:::

## Exponentes nulos y negativos

::::teorema{#esponenti-non-positivi titolo="Valor de la potencia cuando el exponente disminuye hasta cero"}
Las potencias de $2$ con exponentes $3$, $2$ y $1$ valen $8$, $4$ y $2$. Cada vez que el exponente disminuye en una unidad, el valor se divide entre la base $2$. Si se sigue dividiendo entre $2$, se asigna un valor también a las potencias de exponentes $0$, $-1$ y $-2$.

$$
2^1=2,\qquad 2^0=1,\qquad 2^{-1}=\frac12,\qquad 2^{-2}=\frac14.
$$

En lenguaje algebraico, para una base $a\ne0$ y un entero positivo $n$ se define

$$
a^0=1,\qquad a^{-n}=\frac{1}{a^n}.
$$

El **inverso** de un número distinto de cero es $1$ dividido entre ese número. La potencia $a^{-n}$ es, por tanto, el inverso de $a^n$. Por ejemplo, $3^{-2}=\dfrac{1}{3^2}=\dfrac19$.

Con estas definiciones, la propiedad del cociente $\dfrac{a^m}{a^n}=a^{m-n}$ se cumple para todos los enteros positivos $m$ y $n$, incluso cuando $m$ es menor o igual que $n$. Por ejemplo, $\dfrac{3^2}{3^5}=3^{2-5}=3^{-3}=\dfrac1{27}$.

El inverso de una fracción se obtiene intercambiando el numerador y el denominador. Para $a\ne0$ y $b\ne0$ se tiene, por tanto, $\left(\dfrac ab\right)^{-n}=\left(\dfrac ba\right)^n$. Por ejemplo, $\left(\dfrac23\right)^{-2}=\left(\dfrac32\right)^2=\dfrac94$.

Como cada paso hacia un exponente menor consiste en dividir entre la base, se pueden deducir el signo y la magnitud del resultado antes de efectuar el cálculo. Por ejemplo, $2^{-3}$ es positivo y menor que $1$ porque se obtiene a partir de $1$ dividiendo tres veces entre $2$.

:::dimostrazione
*Exponente cero.* Sea $n$ un entero positivo. Como $a\ne0$, también $a^n$ es distinto de cero. Un número distinto de cero dividido entre sí mismo da $1$, por lo que $\dfrac{a^n}{a^n}=1$. Si al mismo cociente se le aplica la resta de exponentes, se obtiene $a^{n-n}=a^0$. Las dos expresiones indican el mismo cociente, por lo que se define $a^0=1$.

*Exponente negativo.* Se exige que la propiedad del producto se cumpla también para el exponente $-n$, es decir, que $a^{-n}\cdot a^n=a^{-n+n}=a^0=1$. Los dos miembros de una igualdad son las expresiones que figuran a la izquierda y a la derecha del signo $=$. Al dividir ambos miembros entre $a^n$, que es distinto de cero, se obtiene $a^{-n}=\dfrac1{a^n}$.

*Comprobación de la propiedad del producto.* Sean $r$ y $s$ enteros positivos. Si ambos exponentes son negativos, se tiene $a^{-r}a^{-s}=\dfrac{1}{a^ra^s}=\dfrac1{a^{r+s}}=a^{-r-s}$. Si los exponentes tienen signos opuestos, el producto $a^{-r}a^s$ es el cociente $\dfrac{a^s}{a^r}$. Una vez simplificados los factores comunes, se distinguen tres casos.

- Si $s>r$, quedan $s-r$ factores en el numerador.
- Si $s<r$, quedan $r-s$ factores en el denominador.
- Si $s=r$, el cociente vale $1$.

En cada caso, el resultado es $a^{s-r}$ y $s-r$ es la suma de los exponentes $-r$ y $s$.
:::

En la figura, cada punto $v=2^n$, para $n$ desde $-2$ hasta $3$, está al doble de altura que el punto situado a su izquierda.

::grafico{xmin=-2.6 xmax=3.6 ymin=-0.7 ymax=9.4 nomi="n,v" punti="-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno" titolo="Al dar un paso hacia la izquierda, el valor $v=2^n$ se reduce a la mitad"}
::::

:::esempio{titolo="Inverso de una potencia de base negativa"}
Se calcula $\left(-\dfrac23\right)^{-3}$. Primero se calcula la potencia con el exponente positivo $3$ y después se toma su inverso.

$$
\begin{aligned}
\left(-\frac23\right)^3&=\left(-\frac23\right)\cdot\left(-\frac23\right)\cdot\left(-\frac23\right)=-\frac8{27},\\[6pt]
\left(-\frac23\right)^{-3}&=-\frac{27}{8}.
\end{aligned}
$$

El cubo, es decir, la potencia de exponente $3$, es negativo porque el exponente es impar. El inverso tiene el mismo signo, por lo que sigue siendo negativo.

Al multiplicar los dos resultados se obtiene $\left(-\dfrac8{27}\right)\cdot\left(-\dfrac{27}8\right)=1$. En efecto, la suma de los exponentes es $3+(-3)=0$ y una potencia de exponente cero vale $1$.

El valor absoluto de un número es el número sin su signo. El valor absoluto del resultado, $\dfrac{27}{8}$, es mayor que $1$ porque es el inverso de $\dfrac8{27}$, que es menor que $1$.
:::

:::attenzione
Cero elevado a un exponente positivo vale cero, por ejemplo, $0^2=0\cdot0=0$. Con un exponente negativo, la definición daría $0^{-2}=\dfrac{1}{0^2}=\dfrac10$ y la división entre cero no está definida, por lo que $0^{-2}$ carece de valor. En este curso tampoco se asigna un valor a $0^0$, porque el cociente $\dfrac{a^n}{a^n}$ que se utiliza para justificar $a^0=1$ requiere una base distinta de cero.
:::

## Potencias de diez y notación científica

:::definizione{#notazione titolo="Coeficiente y exponente en notación científica"}
Una potencia de diez de exponente positivo se escribe con la cifra $1$ seguida de tantos ceros como indique el exponente, por ejemplo, $10^3=1000$. Si el exponente es negativo, se toma el inverso, por ejemplo, $10^{-3}=\dfrac1{1000}=0{,}001$.

La **notación científica** consiste en escribir un número positivo como un producto $c\cdot10^n$. El número $c$ se llama **coeficiente** y es mayor o igual que $1$ y menor que $10$, en símbolos, $1\le c<10$. El exponente $n$ es un entero positivo, negativo o nulo. Por ejemplo,

$$
4500=4{,}5\cdot1000=4{,}5\cdot10^3,\qquad
0{,}0032=3{,}2\cdot0{,}001=3{,}2\cdot10^{-3}.
$$

El exponente indica cuántos lugares se ha desplazado la coma para obtener el coeficiente. En $4500$, la coma se desplaza tres lugares hacia la izquierda y el exponente es $3$. En $0{,}0032$ se desplaza tres lugares hacia la derecha y el exponente es $-3$.

Para un número negativo se escribe el signo menos delante de la expresión en notación científica de su valor absoluto. El cero se escribe $0$.

La condición $1\le c<10$ garantiza que la representación sea única. En efecto, al multiplicar por $10^n$ los tres términos de la condición se obtiene $10^n\le c\cdot10^n<10^{n+1}$, de modo que el número está comprendido entre dos potencias de diez consecutivas y el exponente $n$ es el de la menor de las dos. Por ejemplo, $0{,}0032$ está comprendido entre $10^{-3}=0{,}001$ y $10^{-2}=0{,}01$, por lo que su exponente es $-3$ y se escribe $3{,}2\cdot10^{-3}$.
:::

:::esempio{titolo="Normalización del coeficiente después de multiplicar"}
En el producto $(3\cdot10^4)(4\cdot10^2)$ se multiplican entre sí los coeficientes y, por separado, las potencias de diez.

$$
(3\cdot10^4)(4\cdot10^2)=(3\cdot4)\cdot(10^4\cdot10^2)=12\cdot10^{4+2}=12\cdot10^6.
$$

El coeficiente $12$ es mayor que $10$, por lo que $12\cdot10^6$ aún no está en notación científica. **Normalizar** significa volver a situar el coeficiente entre $1$ y $10$ sin cambiar el número. Como $12=1{,}2\cdot10$, se tiene

$$
12\cdot10^6=1{,}2\cdot10\cdot10^6=1{,}2\cdot10^7.
$$

El coeficiente se ha dividido entre diez y la potencia se ha multiplicado por diez, por lo que el producto ha permanecido igual. En la figura, el punto $12$ está fuera del tramo que va de $1$ a $10$, mientras que el punto $1{,}2$ está dentro.

::grafico{xmin=0 xmax=13.4 ymin=-1 ymax=3.1 assi=0 vettori="0,0,13,0" linee="1,-0.2 1,0.2;10,-0.2 10,0.2" punti="1.2,0,pieno;12,0,pieno" etichette="1,-0.55,1;10,-0.55,10;1.3,0.62,1.2;12,0.62,12;5.4,0.62,1 ≤ c < 10" titolo="$12\cdot10^6$ y $1{,}2\cdot10^7$ representan el mismo número. El segundo coeficiente está dentro del intervalo de la notación científica"}

El mismo procedimiento es válido con un exponente negativo. Por ejemplo, $38\cdot10^{-7}=3{,}8\cdot10\cdot10^{-7}=3{,}8\cdot10^{-6}$.

Para sumar, primero se escriben los dos números con la misma potencia de diez. En $4{,}2\cdot10^5+8\cdot10^4$ se reescribe el segundo número. Como $8=0{,}8\cdot10$, se tiene $8\cdot10^4=0{,}8\cdot10\cdot10^4=0{,}8\cdot10^5$. Ahora ambos coeficientes expresan centenas de millar y se suman.

$$
4{,}2\cdot10^5+0{,}8\cdot10^5=(4{,}2+0{,}8)\cdot10^5=5\cdot10^5.
$$

El exponente común sigue siendo $5$.
:::

## Razones y proporciones

::::teorema{#rapporti titolo="Equivalencia entre una proporción y la igualdad de los productos"}
La **razón** entre dos números $a$ y $b$, con $b\ne0$, es el cociente $\dfrac ab$. También se escribe $a:b$ y se lee «$a$ es a $b$». Una razón no cambia si sus dos términos se multiplican o se dividen por un mismo número distinto de cero. Por ejemplo, $3:5$ y $6:10$ representan la misma razón.

Una **proporción** es la igualdad entre dos razones. La expresión $a:b=c:d$ indica que $\dfrac ab=\dfrac cd$, con $b\ne0$ y $d\ne0$. Por ejemplo, $2:3=8:12$, porque $\dfrac8{12}$ se simplifica a $\dfrac23$. El primer término y el último, $a$ y $d$, se llaman **extremos**. Los dos términos centrales, $b$ y $c$, se llaman **medios**.

Con $b\ne0$ y $d\ne0$, la proporción $a:b=c:d$ equivale a la igualdad $ad=bc$. En palabras, el producto de los extremos es igual al producto de los medios. En $2:3=8:12$ los dos productos son $2\cdot12=24$ y $3\cdot8=24$.

:::dimostrazione
Una igualdad sigue siendo cierta si se multiplican o se dividen ambos miembros por un mismo número distinto de cero.

Se parte de $\dfrac ab=\dfrac cd$ y se multiplican ambos miembros por $bd$. A la izquierda se simplifica $b$ y queda $ad$. A la derecha se simplifica $d$ y queda $bc$. Se obtiene así $ad=bc$.

A la inversa, se parte de $ad=bc$ y se dividen ambos miembros entre $bd$. A la izquierda se simplifica $d$ y queda $\dfrac ab$. A la derecha se simplifica $b$ y queda $\dfrac cd$.

El número $bd$ es distinto de cero porque $b\ne0$ y $d\ne0$. Por tanto, de cada una de las igualdades se deduce la otra.
:::

En $2:3=8:x$, la letra $x$ es la incógnita, es decir, el número que se busca. La incógnita es un divisor, por lo que se exige que $x\ne0$. Los valores admisibles de la incógnita forman el dominio. La igualdad de los productos da $2\cdot x=3\cdot8$, es decir, $2x=24$. Si se dividen ambos miembros entre $2$ se obtiene $x=12$. El valor $12$ es distinto de cero, por lo que pertenece al dominio. Al sustituirlo se tiene $\dfrac8{12}=\dfrac23$, de modo que la proporción es verdadera.

En la proporción $0:5=3:x$, la igualdad de los productos da $0\cdot x=5\cdot3=15$. El producto $0\cdot x$ vale $0$ para cualquier $x$, por lo que la proporción no tiene solución.

Se multiplican dos razones que tienen un término en común para obtener una tercera razón. Si $A:B=2:3$ y $B:C=3:7$, entonces $\dfrac AC=\dfrac AB\cdot\dfrac BC=\dfrac23\cdot\dfrac37=\dfrac27$, es decir, $A:C=2:7$.
::::

:::esempio{titolo="Un reparto en cinco partes iguales"}
Repartir $60$ euros en la razón $2:3$ significa hallar dos cantidades cuya suma sea $60$ euros y cuya razón sea $\dfrac23$. La primera cantidad se representa mediante dos partes iguales y la segunda mediante tres partes iguales a las anteriores. En total hay $2+3=5$ partes y todas tienen el mismo valor, por lo que cada parte vale $\dfrac{60}{5}=12$ euros. Las dos cantidades son

$$
2\cdot12=24\ \text{euros},\qquad 3\cdot12=36\ \text{euros}.
$$

La razón entre las cantidades es $\dfrac{24}{36}=\dfrac23$. Respecto al total, la primera cantidad equivale a $\dfrac{24}{60}=\dfrac25$, es decir, a dos partes de cinco. En la figura, la barra está dividida en cinco casillas iguales, dos para la cantidad de $24$ euros (símbolo €) y tres para la de $36$ euros.

::struttura{riferimento=0 poligoni="0,0 2,0 2,0.8 0,0.8;2,0 5,0 5,0.8 2,0.8" linee="1,0 1,0.8;2,0 2,0.8;3,0 3,0.8;4,0 4,0.8" etichette="1,1.15,24 €;3.5,1.15,36 €" titolo="El total de 60 euros comprende cinco partes de 12 euros cada una. Las dos primeras valen 24 euros y las otras tres, 36 euros"}
:::

:::osservazione
Una **magnitud** es una propiedad que se mide, como una longitud, un tiempo o un coste. La **unidad de medida** es la cantidad que se elige como referencia, por ejemplo, el metro (símbolo $\mathrm m$) o el centímetro (símbolo $\mathrm{cm}$).

Para hallar la razón entre dos longitudes se expresan las dos medidas en la misma unidad. Como $1\,\mathrm m=100\,\mathrm{cm}$, la razón entre un metro y $25\,\mathrm{cm}$ es $\dfrac{100}{25}=4$. El resultado es un número sin unidades.

En la razón entre magnitudes de distinto tipo, las unidades se conservan en el resultado. Una distancia de $180\,\mathrm{km}$ (kilómetros) recorrida en $3\,\mathrm h$ (horas) da una velocidad media de $\dfrac{180}{3}=60$ kilómetros por hora, que se escribe $60\,\mathrm{km/h}$. Este valor indica los kilómetros que se recorren de media en una hora.
:::

## Proporcionalidad directa y cuota fija

:::definizione{#proporzionalita titolo="La razón constante en la proporcionalidad directa"}
Un cuaderno cuesta $3$ euros. Dos cuadernos cuestan $6$ euros y cuatro cuadernos cuestan $12$ euros. En cada pareja de valores, la razón entre el coste y el número de cuadernos es la misma, ya que $\dfrac31=\dfrac62=\dfrac{12}4=3$.

Dos magnitudes $x$ e $y$ son **directamente proporcionales** si $y=kx$, donde $k$ es una constante, es decir, un número que permanece igual para todas las parejas de valores. El número $k$ se llama constante de proporcionalidad. Para cada $x\ne0$, el cociente $\dfrac yx$ vale $k$. Si $x$ se duplica, $y$ también se duplica.

En el ejemplo, $x$ es el número de cuadernos, $y$ es el coste en euros y $y=3x$. La constante $k=3$ se mide en euros por cuaderno y es el **precio unitario**, es decir, el precio de un solo cuaderno.

Si entre los valores de $x$ también figura $x=0$, se tiene $y=k\cdot0=0$. Por tanto, la gráfica de $y=kx$ es una recta que pasa por el origen, es decir, por el punto en el que se cortan los dos ejes.
:::

:::esempio{titolo="El coste por unidad y el coste total"}
Una tarifa es la regla que se utiliza para calcular un coste. Se comparan dos tarifas en las que $x$ es el número de unidades y $C$ es el coste en euros.

- En la tarifa $C=3x$, cada unidad cuesta $3$ euros.
- En la tarifa $C=3x+5$, cada unidad sigue costando $3$ euros y además se paga una **cuota fija** de $5$ euros, la misma para cualquier número de unidades.

Para cuatro unidades, la primera tarifa da $3\cdot4=12$ euros y la segunda, $3\cdot4+5=17$ euros.

El coste medio por unidad es el coste total dividido entre el número de unidades. En la primera tarifa siempre vale $3$ euros. En la segunda vale $\dfrac{3+5}{1}=8$ euros para una unidad y $\dfrac{17}{4}=4{,}25$ euros para cuatro unidades.

En la figura, las dos tarifas se representan mediante dos rectas paralelas. La primera parte del origen y la segunda, del punto de altura $5$.

::grafico{f="3*x;3*x+5" xmin=-0.55 xmax=5.5 ymin=-1 ymax=22 nomi="x,C" legenda="C=3x;C=3x+5" punti="0,0,pieno;0,5,pieno;4,12,pieno;4,17,pieno" segmenti="4,0,4,17" titolo="En las dos tarifas el coste aumenta lo mismo por cada unidad. La segunda parte de 5 euros"}

Una tabla permite distinguir entre una razón constante y un incremento constante. Cuando $x$ pasa de $1$ a $4$, es decir, aumenta en tres unidades, ambas tarifas suben $9$ euros. Al dividir cada coste entre el número de unidades correspondiente, solo la primera tarifa da siempre el mismo valor, por lo que solo en ella el coste es directamente proporcional al número de unidades.

| Unidades $x$ | Coste $3x$ | Coste $3x+5$ | Media por unidad en la segunda tarifa |
| --- | --- | --- | --- |
| $1$ | $3$ | $8$ | $8$ |
| $4$ | $12$ | $17$ | $\dfrac{17}{4}$ |
:::

## Proporcionalidad inversa y cantidad que se conserva

:::definizione{#proporzionalita-inversa titolo="El producto constante en la proporcionalidad inversa"}
Un rectángulo de área $12$ puede tener base $2$ y altura $6$, o bien base $3$ y altura $4$, o bien base $4$ y altura $3$. En cada pareja de valores el producto es el mismo, porque $2\cdot6=3\cdot4=4\cdot3=12$.

Dos magnitudes positivas $x$ e $y$ son **inversamente proporcionales** si su producto es constante, es decir, si $xy=k$ con $k>0$ fijo. Al dividir ambos miembros entre $x$ se obtiene $y=\dfrac{k}{x}$.

Si $x$ se duplica, $y$ se reduce a la mitad. Para un factor cualquiera, que se representa con la letra griega $\lambda$ (se lee «lambda») y es mayor que cero, multiplicar $x$ por $\lambda$ equivale a dividir $y$ entre $\lambda$ para mantener el producto. En efecto, el producto $(\lambda x)\cdot\dfrac{y}{\lambda}$ sigue siendo $xy=k$.

En la gráfica de $y=\dfrac kx$, con $x$ e $y$ positivos, cuando $x$ aumenta, $y$ disminuye. En una tabla se reconoce la proporcionalidad inversa multiplicando los dos valores de cada pareja, porque todos los productos son iguales a $k$.
:::

:::esempio{titolo="Máquinas idénticas que realizan el mismo trabajo"}
Una sola máquina tarda $24$ horas en realizar un trabajo. Una **hora-máquina** es el trabajo que realiza una máquina en una hora, por lo que el trabajo completo equivale a $24$ horas-máquina.

Se supone que $m$ máquinas idénticas trabajan juntas al mismo ritmo y que el trabajo se puede repartir entre ellas. En $t$ horas, las $m$ máquinas realizan $m\cdot t$ horas-máquina de trabajo. El trabajo termina cuando $m\cdot t=24$, de modo que $t=\dfrac{24}{m}$. El número de máquinas y la duración son inversamente proporcionales.

Con $3$ máquinas se necesitan $\dfrac{24}3=8$ horas y con $6$ máquinas se necesitan $\dfrac{24}6=4$. Los dos productos $3\cdot8$ y $6\cdot4$ valen $24$. En la figura se han marcado los puntos correspondientes a $2$, $3$ y $6$ máquinas.

::grafico{f="24/x" xmin=0.9 xmax=8.4 ymin=-0.6 ymax=16.2 nomi="m,t" legenda="t=\dfrac{24}{m}" punti="2,12,pieno;3,8,pieno;6,4,pieno" segmenti="3,0,3,8;6,0,6,4" titolo="Los puntos marcados representan los números enteros $m=2,3,6$ y las duraciones correspondientes en horas"}

Las horas-máquina también permiten calcular el trabajo que queda cuando el número de máquinas cambia durante la tarea. Si tres máquinas han trabajado durante dos horas, han realizado $3\cdot2=6$ horas-máquina de trabajo. Quedan $24-6=18$ horas-máquina. Con seis máquinas se necesitan otras $\dfrac{18}6=3$ horas.
:::

:::osservazione
Se supone que el trabajo requiere además una hora de preparación, independientemente del número de máquinas. La duración total es entonces $t=1+\dfrac{24}{m}$. Con dos máquinas el total es de $1+12=13$ horas y con cuatro, de $1+6=7$ horas. Los productos $2\cdot13=26$ y $4\cdot7=28$ son distintos, por lo que la duración total no es inversamente proporcional al número de máquinas. El tiempo dedicado exclusivamente a la producción, $\dfrac{24}m$, sigue siendo inversamente proporcional a $m$.
:::

## Porcentajes, parte y base de comparación

:::definizione{#percentuali titolo="El total respecto al que se calcula el porcentaje"}
Un **porcentaje** es una fracción con denominador $100$. El símbolo $\%$ se lee «por ciento», por lo que $20\%=\dfrac{20}{100}=\dfrac15$.

El $p\%$ de una cantidad $Q$ es $Q\cdot\dfrac p{100}$. Por ejemplo, el $20\%$ de $80$ es $16$.

A la inversa, si se conocen la parte $P$ y el total $Q$, con $Q$ positivo, el porcentaje es $p=100\cdot\dfrac PQ$. La razón $\dfrac PQ$ entre la parte y el total también se llama frecuencia relativa. En un grupo de $80$ estudiantes faltan $16$. Como $\dfrac{16}{80}=\dfrac15$ y $100\cdot\dfrac15=20$, los ausentes representan el $20\%$ del grupo. Hay $80-16=64$ estudiantes presentes, es decir, el $80\%$, porque $\dfrac{64}{80}=\dfrac45$.

Los dos porcentajes tienen como denominador el mismo total $Q=80$ y su suma es $100\%$. Cada uno es el porcentaje complementario del otro, es decir, el que le falta para llegar al $100\%$. En la figura, el tramo de los presentes mide cuatro veces lo que mide el de los ausentes, del mismo modo que $80\%$ es cuatro veces $20\%$.

::struttura{riferimento=0 poligoni="0,0 8,0 8,0.9 0,0.9;8,0 10,0 10,0.9 8,0.9" linee="8,0 8,0.9" etichette="4,1.25,64 presentes;9,1.25,16 ausentes;4,0.4,80%;9,0.4,20%" titolo="Las 80 unidades del total se dividen en dos grupos. Las longitudes de los dos tramos son proporcionales a sus respectivos porcentajes"}

Para calcular el porcentaje conjunto de dos grupos sin personas en común, se suman por un lado las partes y por otro los totales. En el primer grupo participan $6$ personas de $20$, es decir, el $30\%$. En el segundo participan $18$ personas de $30$, es decir, el $60\%$. En total participan $6+18=24$ personas de $20+30=50$, por lo que el porcentaje global es

$$
100\cdot\frac{6+18}{20+30}=100\cdot\frac{24}{50}=48.
$$

La media aritmética de dos números es su suma dividida entre dos. La media aritmética de $30\%$ y $60\%$ es $45\%$ y difiere de $48\%$ porque asigna el mismo peso a dos grupos que tienen distinto número de personas.

Los porcentajes de cada grupo sirven para comprobar el resultado. En cada grupo participa al menos el $30\%$ de las personas, por lo que en el conjunto de ambos grupos también participa al menos el $30\%$. Del mismo modo, en cada grupo participa como máximo el $60\%$, de modo que el porcentaje global está comprendido entre $30\%$ y $60\%$. El valor $48\%$ está más cerca de $60\%$ porque el grupo con el $60\%$ es el más numeroso.
:::

:::esempio{titolo="Puntos porcentuales y variación relativa"}
Una proporción, es decir, una parte del total expresada en porcentaje, sube del $40\%$ al $50\%$. La diferencia entre los dos porcentajes es $50-40=10$ y se mide en **puntos porcentuales**.

La **variación relativa** es la diferencia dividida entre el valor inicial. Para expresarla en porcentaje se multiplica por $100$.

$$
100\cdot\frac{50-40}{40}=100\cdot\frac{10}{40}=100\cdot\frac14=25.
$$

Por tanto, la proporción ha aumentado un $25\%$ respecto a su valor inicial. Como comprobación, $40\cdot1{,}25=50$.
:::

## Variaciones sucesivas y recuperación del valor inicial

::::teorema{#variazioni-successive titolo="El producto de los factores de variación"}
Un precio de $200$ euros aumenta un $10\%$. El $10\%$ de $200$ es $20$, por lo que el nuevo precio es de $200+20=220$ euros. Se obtiene el mismo resultado con una sola multiplicación, $200\cdot1{,}1=220$. El número $1{,}1$ es el **factor de variación**, es decir, el número por el que se multiplica el valor inicial para obtener el final.

Para una cantidad positiva $Q$ se cumplen las siguientes fórmulas.

- Un aumento del $p\%$ da $Q\left(1+\dfrac p{100}\right)$.
- Una reducción del $p\%$, con $0\le p\le100$, da $Q\left(1-\dfrac p{100}\right)$.

En dos variaciones sucesivas, la segunda se calcula sobre el valor ya modificado por la primera. Cada factor multiplica el valor obtenido hasta ese momento, por lo que el factor global es el producto de los dos factores.

:::dimostrazione
El aumento añade a $Q$ el $p\%$ de su valor, es decir, la cantidad $Q\cdot\dfrac p{100}$. El nuevo valor es $Q+Q\cdot\dfrac p{100}$. El factor $Q$ aparece en ambos sumandos y se extrae como factor común, por lo que se obtiene $Q\left(1+\dfrac p{100}\right)$.

En la reducción se resta esa misma cantidad. El nuevo valor es $Q-Q\cdot\dfrac p{100}=Q\left(1-\dfrac p{100}\right)$.

Para dos variaciones sucesivas se representan los dos factores mediante $a$ y $b$. Tras la primera variación el valor es $Qa$. La segunda variación multiplica este valor por $b$ y da $(Qa)b=Q(ab)$.
:::
::::

:::esempio{titolo="Aumento y reducción del mismo porcentaje"}
Se parte de $100$. El aumento del $10\%$ da $100\cdot1{,}1=110$. La reducción posterior del $10\%$ se calcula sobre $110$ y vale $11$, por lo que se llega a $110-11=99$.

Al invertir el orden, la reducción del $10\%$ lleva primero a $90$. El aumento del $10\%$ se calcula sobre $90$ y vale $9$, por lo que se llega de nuevo a $99$. El valor final es el mismo porque en ambos casos el factor global es $1{,}1\cdot0{,}9=0{,}99$.

En la figura, los dos recorridos parten de $100$, pasan por los valores intermedios $110$ y $90$ y llegan ambos a $99$.

::grafico{xmin=-0.45 xmax=2.65 ymin=85 ymax=115 nomi="paso,valor" linee="0,100 1,110 2,99;0,100 1,90 2,99" punti="0,100,pieno;1,110,pieno;1,90,pieno;2,99,pieno" etichette="1.02,112.5,110;1.02,87.6,90;2.28,97.6,99" titolo="A partir de 100, las variaciones del 10 % conducen a 99 pasando por dos valores intermedios distintos"}

Para recuperar el valor inicial se divide el valor final entre el factor de variación. Un descuento es una reducción del precio. Si un descuento del $20\%$ deja el precio en $64$ euros, el factor es $1-\dfrac{20}{100}=\dfrac{80}{100}=\dfrac45$. Dividir entre $\dfrac45$ equivale a multiplicar por su inverso $\dfrac54$, por lo que el precio inicial es

$$
64\cdot\frac54=80\ \text{euros}.
$$

Para volver de $64$ a $80$ euros se añaden $16$ euros. Respecto al nuevo precio de $64$ euros, el aumento es $\dfrac{16}{64}=\dfrac14$, es decir, el $25\%$. Por tanto, un descuento del $20\%$ se compensa con un aumento del $25\%$, porque los dos porcentajes se calculan sobre precios distintos.
:::

:::attenzione
Una reducción del $100\%$ tiene como factor $1-\dfrac{100}{100}=0$. Cualquier valor inicial se convierte en cero, como ocurre, por ejemplo, tanto en $50$ como en $80$. Por tanto, el valor final por sí solo no permite deducir el valor inicial.
:::

## Escalas, conversiones y medidas de superficie

:::definizione{#scale titolo="La razón entre la medida en el dibujo y la medida real"}
La **escala** de un mapa o de un dibujo es la razón entre una longitud en el dibujo y la longitud real correspondiente, medidas en la misma unidad. En una escala $1:k$, con $k>0$, a una unidad en el dibujo le corresponden $k$ unidades del mismo tipo en la realidad.

A escala $1:50000$, un centímetro en el mapa corresponde a $50000\,\mathrm{cm}$ en la realidad. Un metro contiene $100$ centímetros y un kilómetro contiene $1000$ metros, por lo que

$$
50000\,\mathrm{cm}=\frac{50000}{100}\,\mathrm m=500\,\mathrm m=0{,}5\,\mathrm{km}.
$$

Por tanto, seis centímetros en el mapa corresponden a $6\cdot0{,}5\,\mathrm{km}=3\,\mathrm{km}$.

A la inversa, para saber cuánto mide en el mapa una distancia real de $2\,\mathrm{km}$, primero se expresa en centímetros. Se tiene $2\,\mathrm{km}=2000\,\mathrm m=200000\,\mathrm{cm}$. Al dividir entre $50000$ se obtiene $\dfrac{200000}{50000}=4$, es decir, $4\,\mathrm{cm}$ en el mapa.

En la figura, $c$ es la longitud en el mapa en centímetros y $d$ es la distancia real en kilómetros. Las dos magnitudes son directamente proporcionales, con $d=0{,}5\,c$. Los dos puntos marcados son los que ya se han calculado.

::grafico{f="0.5*x" xmin=-0.35 xmax=7.2 ymin=-0.35 ymax=4.1 nomi="c,d" legenda="d=0{,}5c" punti="4,2,pieno;6,3,pieno" segmenti="4,0,4,2;0,2,4,2;6,0,6,3;0,3,6,3" titolo="A escala $1:50000$, a cada centímetro $c$ en el mapa le corresponde medio kilómetro real $d$"}
:::

:::esempio{titolo="Del factor de longitud al factor de área"}
En un plano a escala $1:200$, un rectángulo mide $3\,\mathrm{cm}$ por $5\,\mathrm{cm}$. Cada longitud real es $200$ veces la del dibujo, por lo que los lados reales miden

$$
3\,\mathrm{cm}\cdot200=600\,\mathrm{cm}=6\,\mathrm m,\qquad
5\,\mathrm{cm}\cdot200=1000\,\mathrm{cm}=10\,\mathrm m.
$$

El área de un rectángulo es el producto de las longitudes de sus dos lados contiguos. El área real es $6\,\mathrm m\cdot10\,\mathrm m=60\,\mathrm{m}^2$ (metros cuadrados).

Se obtiene el mismo resultado si se parte del área en el dibujo, que es $3\,\mathrm{cm}\cdot5\,\mathrm{cm}=15\,\mathrm{cm}^2$ (centímetros cuadrados). Ambos lados se multiplican por $200$, por lo que el área se multiplica por $200\cdot200=200^2=40000$.

$$
15\,\mathrm{cm}^2\cdot200^2=15\,\mathrm{cm}^2\cdot40000=600000\,\mathrm{cm}^2.
$$

Un metro cuadrado es un cuadrado de $100\,\mathrm{cm}$ de lado, por lo que contiene $100\cdot100=10000$ centímetros cuadrados. Al dividir se obtiene de nuevo $\dfrac{600000}{10000}=60$, es decir, $60\,\mathrm{m}^2$.
:::
