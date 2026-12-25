---
titolo: "Potencias, raíces y notación científica"
sommario: "Cálculos con exponentes enteros y fraccionarios, escritura de medidas en notación científica y comprobación del orden de magnitud y la precisión de los resultados."
---

## Potencias con exponentes enteros

:::definizione{#potenze titolo="Base, exponente y signo"}
Una **potencia** con un exponente entero positivo es la abreviatura de un producto de factores iguales. En $a^n$, el número real $a$ es la base, y el entero positivo $n$ nos dice cuántos factores de $a$ aparecen. Por ejemplo, $4^3=4\cdot4\cdot4=64$. Esta notación permite identificar los factores antes de calcular. En una fórmula que contiene dos factores iguales a una velocidad $v$, el producto $v\cdot v$ se convierte en $v^2$.

Cuando la base es negativa, los paréntesis muestran que el signo se aplica a cada factor. En $(-3)^2=(-3)(-3)=9$ ambos factores son negativos. En $(-3)^3=(-3)(-3)(-3)=-27$, un factor negativo permanece después de que se hayan emparejado dos. Por tanto, una base negativa da una potencia positiva cuando el exponente es par y una potencia negativa cuando es impar. Los gráficos de $y=x^2$ y $y=x^3$ ilustran estos signos. En $x=-2$, el primer gráfico tiene una coordenada vertical de $4$ y el segundo una coordenada vertical de $-8$.

::grafico{f="x^2;x^3" xmin=-2.5 xmax=2.5 ymin=-10 ymax=10 punti="-2,4;-2,-8;2,4;2,8" titolo="El cuadrado tiene el mismo valor en $2$ y $-2$. El cubo cambia de signo."}

:::

:::attenzione
En $-3^2$ el exponente se aplica a $3$. El resultado es, por tanto, $-(3^2)=-9$. En $(-3)^2$ la base es $-3$ y el resultado es $9$. Los paréntesis conservan esta distinción incluso cuando la base proviene de una medición o un cálculo intermedio.
:::

:::definizione{#esponente-negativo titolo="Exponente cero e inversos"}
Para una base $a\ne0$, define $a^0=1$. Si $n$ es un entero positivo, define $a^{-n}=\dfrac{1}{a^n}$. El recíproco es el número que da uno cuando se multiplica por $a^n$. $5^{-2}=\dfrac{1}{25}$ y $(-5)^{-2}=\dfrac{1}{25}$. Cuando la base es cero, cada potencia con un exponente entero positivo es cero. La definición que usa un recíproco requiere una base distinta de cero, dado que el denominador debe ser distinto de cero. La convención para un exponente cero también se aplica aquí a bases distintas de cero.

Las potencias de una base fija forman una secuencia. Cada paso al siguiente exponente multiplica el valor por la base. Para la base dos, los valores en los exponentes $-2$, $-1$, $0$, $1$ y $2$ son $\dfrac{1}{4}$, $\dfrac{1}{2}$, $1$, $2$ y $4$, respectivamente. Trabajando hacia atrás desde $2^0=1$, divida por dos en cada paso. Esto explica por qué una potencia de diez con un exponente negativo es una fracción positiva entre cero y uno.

::grafico{f="2^x" xmin=-2.75 xmax=2.65 ymin=-0.5 ymax=6 punti="-2,0.25;-1,0.5;0,1;1,2;2,4" nomi="n,2ⁿ" legenda="y=2^n" titolo="Los puntos de la curva con coordenadas horizontales enteras dan las potencias enteras de dos."}

:::

:::esempio{titolo="Interpretar una medición con un signo negativo"}
Un objeto tiene un desplazamiento $\Delta x=-2\,\mathrm{m}$ a lo largo de un eje orientado, donde $\Delta x$ significa posición final menos posición inicial. El signo negativo da la dirección. Si una fórmula requiere el cuadrado del desplazamiento, cuadrúplese tanto el valor numérico como la unidad.
$$
\begin{aligned}
(\Delta x)^2 &=(-2\,\mathrm{m})^2\\[6pt]
&=(-2)^2\cdot\mathrm{m^2}\\[6pt]
&=4\,\mathrm{m^2}.
\end{aligned}
$$
La unidad cuadrada nos dice qué tipo de cantidad representa el resultado. El desplazamiento es una longitud con signo. Su cuadrado es una cantidad no negativa expresada en metros cuadrados. En el cálculo inverso, tomar la raíz cuadrada da el valor absoluto del desplazamiento, y, por tanto, se necesita el signo original para recuperar su dirección.
:::

## Productos, cocientes y potencias

::::teorema{#proprieta titolo="Propiedades de las potencias de igual base"}
Para cualquier base real $a\ne0$ y números enteros $m$ y $n$,
$$
\begin{aligned}
a^m a^n &= a^{m+n},\\[6pt]
\frac{a^m}{a^n} &= a^{m-n},\\[6pt]
(a^m)^n &= a^{mn}.
\end{aligned}
$$
La multiplicación combina factores, la división cancela factores y elevar una potencia a una potencia repite grupos de factores. Estas tres operaciones nos permiten trabajar por separado con los exponentes y los coeficientes.

:::dimostrazione
Para exponentes positivos, el producto $a^m a^n$ contiene $m$ copias de $a$ seguido de otras $n$ copias, dando $m+n$ copias de $a$. El mismo razonamiento se aplica a $(a^m)^n$, que contiene $n$ grupos de $m$ factores, dando $mn$ factores. Para dividir $a^m$ por $a^n$, multiplica por $a^{-n}$. La definición de un exponente negativo nos permite cancelar un par $a\cdot a^{-1}$ a la vez, dado que cada par es igual a uno. Así, $m-n$ factores permanecen si hay más factores de $a$. Si hay más factores de $a^{-1}$, el resultado es el recíproco de la potencia correspondiente de la base. El mismo recuento usando recíprocos extiende la regla del producto a exponentes negativos. Cuando se eleva una potencia a una potencia, un exponente externo negativo toma el recíproco del producto ya calculado, invirtiendo el signo de su exponente. Cuando un exponente es cero, use $a^0=1$.
:::

::::

:::esempio{titolo="Cociente de potencias con exponentes negativos"}
Considerar el cociente con el numerador $10^{-4}$ y el denominador $10^{-7}$. Ambos exponentes son negativos, pero el denominador es más pequeño que el numerador. Por tanto, el cociente debe ser mayor que uno.
$$
\begin{aligned}
\frac{10^{-4}}{10^{-7}}
&=10^{-4-(-7)}\\[6pt]
&=10^3.
\end{aligned}
$$
El resultado concuerda con la comparación inicial. Los paréntesis en el exponente muestran qué número se está restando.
:::

:::osservazione{#basi-diverse titolo="Potencias de productos y cocientes"}
Para $a,b\ne0$ y un número entero $n$, se deduce que $(ab)^n=a^nb^n$ y $\left(\dfrac{a}{b}\right)^n=\dfrac{a^n}{b^n}$. Para un exponente positivo, simplemente reorganiza los factores. Para un exponente negativo, tome el recíproco de la potencia positiva correspondiente. Por ejemplo,
$$
\begin{aligned}
(2\cdot5)^3 &= 2^3\cdot5^3\\[6pt]
&=8\cdot125\\[6pt]
&=1000.
\end{aligned}
$$
Un exponente común permite combinar potencias con diferentes bases. Por ejemplo, $3^4\cdot2^4=(3\cdot2)^4=6^4$. Si los exponentes difieren, factorizar las bases puede dar una base común. En $4^3\cdot2^{-4}$, dado que $4=2^2$, el producto es igual a $2^6\cdot2^{-4}=2^2$. El resultado también puede comprobarse dividiendo $64$ por $16$.
:::

:::esempio{titolo="Potencias de una longitud medida"}
Un cubo con longitud de borde $\ell=2\cdot10^{-3}\,\mathrm{m}$ tiene volumen $V=\ell^3$. El coeficiente numérico, la potencia de diez y la unidad aparecen en cada uno de los tres factores iguales. Por tanto
$$
\begin{aligned}
V &=\bigl(2\cdot10^{-3}\,\mathrm{m}\bigr)^3\\[6pt]
&=2^3\cdot\bigl(10^{-3}\bigr)^3\,\mathrm{m^3}\\[6pt]
&=8\cdot10^{-9}\,\mathrm{m^3}.
\end{aligned}
$$
El exponente de diez se multiplica por tres porque la misma potencia aparece en los tres factores. Si el borde fuera diez veces más largo, el volumen sería mil veces más grande, dado que el factor de diez aparecería en cada una de las tres longitudes de borde que se multiplican. Esta comprobación de la relación de los volúmenes confirma el cambio de tres en el exponente.
:::

:::attenzione
Agregar potencias con la misma base requiere un paso diferente al multiplicarlos. Por ejemplo, $10^2+10^3=100+1000=1100$, mientras que $10^5=100000$. Uno puede factorizar una potencia común. En este caso $10^2+10^3=10^2(1+10)$, y, por tanto, el cálculo combina dos coeficientes en la misma escala. Con una base diferente, como en $2^3+2^4$, la suma es $2^3(1+2)=24$.
:::

## Notación científica y normalización

:::definizione{#scientifica titolo="El coeficiente y el exponente de diez"}
Cada número real positivo puede escribirse en **notación científica** en la forma $a\cdot10^n$, donde $n$ es un número entero y $1\le a<10$. El número $a$ es el coeficiente y el $n$ es el exponente de diez. Para un número negativo, normalice el valor absoluto y coloque un signo menos antes del producto. Escribir cero como $0$.

La normalización equivale a elegir el par único de potencias consecutivas de diez para las que
$$
10^n\le x<10^{n+1}.
$$
De hecho, dividir las tres partes de la desigualdad por el número positivo $10^n$ da $1\le\dfrac{x}{10^n}<10$. El cociente es, por tanto, el coeficiente requerido. Por ejemplo, $4600$ es al menos $1000$ y menos de $10000$. Por tanto, $n=3$, y dividiendo $4600$ por $1000$ da $a=4{,}6$. Este mismo intervalo incluye $1000$ y se detiene antes de $10000$, que pertenece al siguiente intervalo.

::grafico{xmin=-0.5 xmax=11.4 ymin=-1.7 ymax=3 punti="1,1.2,pieno;10,1.2,vuoto" linee="1,1.2 10,1.2" segmenti="1,0,1,1.2;10,0,10,1.2" etichette="1,2.05,10³;10,2.05,10⁴;5.5,1.9,n = 3" titolo="Una unidad en el eje horizontal representa $1000$. El intervalo para el exponente $n=3$ incluye $10^3$ y se detiene antes de $10^4$."}

:::

:::esempio{titolo="Números menores que uno y el signo de una medición"}
Consideremos $x=0{,}00038$. Dado que $10^{-4}=0{,}0001$ y $10^{-3}=0{,}001$, se sigue que $10^{-4}\le x<10^{-3}$. El coeficiente es, por tanto,
$$
\begin{aligned}
a &= \frac{0{,}00038}{0{,}0001}\\[6pt]
&=3{,}8.
\end{aligned}
$$
$0{,}00038=3{,}8\cdot10^{-4}$. Para comprobar el resultado, multiplica el coeficiente por el recíproco de $10^4$, es decir, divídelo por $10000$.

Un cambio de posición de $-0{,}00038\,\mathrm{m}$ puede escribirse como $-3{,}8\cdot10^{-4}\,\mathrm{m}$. El signo menos da la dirección del cambio con respecto al eje elegido. El exponente $-4$ indica la escala de potencia de diez de su valor absoluto. Una sola medición puede contener ambos signos, cada uno con un papel distinto.
:::

:::osservazione{#confronto-scientifico titolo="Comparación de valores en la misma escala"}
Para comparar dos números positivos en forma normalizada, primero compare sus exponentes. Si los exponentes son iguales, compare los coeficientes. Por ejemplo, $9{,}8\cdot10^{-6}$ es menor que $1{,}2\cdot10^{-5}$ porque el primer valor pertenece al intervalo que termina en $10^{-5}$ y el segundo al intervalo que comienza en $10^{-5}$. Expresando ambos valores en unidades de $10^{-6}$ da $9{,}8$ y $12$, respectivamente, confirmando la comparación.
:::

:::esempio{titolo="Identificación de escalas en una tabla"}
En un cuadro se enumeran dos cantidades de una sustancia, $0{,}0000024\,\mathrm{mol}$ y $0{,}000017\,\mathrm{mol}$, respectivamente. Para el primero, multiplicar por $10^6$ da $2{,}4$, y, por tanto, la forma normalizada es $2{,}4\cdot10^{-6}\,\mathrm{mol}$. Para el segundo, multiplicar por $10^5$ da $1{,}7\cdot10^{-5}\,\mathrm{mol}$. También podemos encontrar el factor por el cual las cantidades difieren. Cuando se expresan como múltiplos de $10^{-6}$, sus coeficientes son $2{,}4$ y $17$, y, por tanto, la relación de la segunda cantidad a la primera es entre siete y ocho. Un exponente mayor en uno indica un cambio al siguiente intervalo de potencia de diez. Los coeficientes también son necesarios para saber si la segunda cantidad es diez veces la primera.
:::

## Operaciones con coeficientes y exponentes

:::osservazione{#operazioni titolo="Productos y cocientes en notación científica"}
Para multiplicar dos números en notación científica, multiplica los coeficientes y suma los exponentes. Para dividir, divida los coeficientes y reste el exponente del denominador del numerador. Comprobar el coeficiente resultante y normalice si es necesario. Para una medición compuesta, también se combinan las unidades.

Por ejemplo, una disolución homogénea contiene $4{,}0\cdot10^{-2}\,\mathrm{g/L}$ de soluto. En $6{,}0\cdot10^{-3}\,\mathrm{L}$ de disolución, la masa del soluto es
$$
\begin{aligned}
m &= (4{,}0\cdot10^{-2}\,\mathrm{g/L})
      (6{,}0\cdot10^{-3}\,\mathrm{L})\\[6pt]
  &= 24\cdot10^{-5}\,\mathrm{g}\\[6pt]
  &= 2{,}4\cdot10^{-4}\,\mathrm{g}.
\end{aligned}
$$
Los litros se cancelan, dejando una unidad de masa. Dado que el coeficiente intermedio $24$ es igual a $2{,}4\cdot10$, el exponente aumenta de $-5$ a $-4$.
:::

::::teorema{#esponente-del-prodotto titolo="El exponente de un producto o cociente normalizado"}
Sea $x=a\cdot10^m$ y $y=b\cdot10^n$ dos números positivos en notación científica, con $1\le a<10$ y $1\le b<10$. Las siguientes expresiones se mantienen, y en cada uno el coeficiente es al menos $1$ y menor que $10$.

- Si es $ab<10$, entonces $xy=ab\cdot10^{m+n}$.
- Si es $ab\ge10$, entonces $xy=\dfrac{ab}{10}\cdot10^{m+n+1}$.
- Si es $a\ge b$, entonces $\dfrac{x}{y}=\dfrac{a}{b}\cdot10^{m-n}$.
- Si es $a<b$, entonces $\dfrac{x}{y}=\dfrac{10a}{b}\cdot10^{m-n-1}$.

Así, después de la multiplicación o división, la normalización cambia el exponente por lo más uno. Por ejemplo, en $(3\cdot10^4)(4\cdot10^{-2})$ se deduce que $ab=12\ge10$, y, por tanto, el exponente del resultado es $4-2+1=3$ y el producto es $1{,}2\cdot10^3$.

:::dimostrazione
Usar las desigualdades que definen los coeficientes para vincular su producto y cociente. Dado que $1\le a<10$ y $1\le b<10$, multiplicando los lados correspondientes de las desigualdades entre números positivos da $1\le ab<100$. Si es $ab<10$, el coeficiente $ab$ ya está normalizado. Si es $10\le ab<100$, dividiendo por $10$ da $1\le\dfrac{ab}{10}<10$. El factor de $10$ tomado del coeficiente es absorbido en la potencia de diez, cuyo exponente se convierte en $m+n+1$.

Para el cociente, $a\ge1$ y $b<10$ implican $\dfrac{a}{b}>\dfrac{1}{10}$, mientras que $a<10$ y $b\ge1$ implican $\dfrac{a}{b}<10$. Si $a\ge b$, entonces $\dfrac{a}{b}\ge1$ y el coeficiente se normalizan. Si $a<b$, entonces $\dfrac{1}{10}<\dfrac{a}{b}<1$, y, por tanto, $1<\dfrac{10a}{b}<10$. El factor extra de $10$ en el coeficiente se compensa usando el exponente $m-n-1$.
:::

::::

:::esempio{titolo="Normalización cuando el coeficiente es menor que uno"}
Consideremos el cociente de $2\cdot10^{-6}$ y $8\cdot10^{-4}$.
$$
\begin{aligned}
\frac{2\cdot10^{-6}}{8\cdot10^{-4}}
&=\frac{2}{8}\cdot10^{-6-(-4)}\\[6pt]
&=0{,}25\cdot10^{-2}\\[6pt]
&=2{,}5\cdot10^{-3}.
\end{aligned}
$$
Multiplicar el coeficiente $0{,}25$ por diez da $2{,}5$. Para preservar el valor del producto, divida la potencia de diez por diez.
:::

:::osservazione{#somma-scala-comune titolo="Sumas y diferencias con un exponente común"}
En una suma o diferencia, la potencia de diez sirve como unidad de conteo. Expresar los términos usando la misma potencia, luego suma o resta sus coeficientes. Elegir el más pequeño de los exponentes a menudo evita introducir decimales adicionales en los cálculos a mano.

Por ejemplo, $2\cdot10^{-3}=20\cdot10^{-4}$. Cuando se añade a $7\cdot10^{-4}$, el primer término contribuye $20$ unidades en la escala $10^{-4}$ y el segundo contribuye $7$.
$$
\begin{aligned}
2\cdot10^{-3}+7\cdot10^{-4}
&=(20+7)\cdot10^{-4}\\[6pt]
&=27\cdot10^{-4}\\[6pt]
&=2{,}7\cdot10^{-3}.
\end{aligned}
$$

::grafico{xmin=-2 xmax=30 ymin=-1.2 ymax=5 punti="0,2;20,2;27,2" vettori="0,2,20,2;20,2,27,2" segmenti="20,0,20,2;27,0,27,2" etichette="10,3,20 unidades;23.5,3,7 unidades;20.15,0.55,20;27.15,0.55,27" titolo="Los dos términos son 20 y 7 unidades en la misma escala, $10^{-4}$."}

En una diferencia, la cifra principal puede cancelar por lo que recalcular el exponente después de restar los coeficientes. Por ejemplo, $3{,}14\cdot10^5-3{,}11\cdot10^5=0{,}03\cdot10^5=3\cdot10^3$. El exponente del resultado es dos menos que ese de los términos originales, que se escribieron con el exponente cinco. Usando un exponente común muestra qué cifras se cancelan.
:::

:::esempio{titolo="Diferencia entre dos lecturas de masa"}
Dos lecturas tienen valores exactos $m_1=7{,}10\cdot10^{-3}\,\mathrm{g}$ y $m_2=6{,}85\cdot10^{-3}\,\mathrm{g}$. Determinar cuánto más pequeña es la segunda lectura que la primera. Los exponentes ya son iguales, y, por tanto, restan los coeficientes directamente.
$$
\begin{aligned}
m_1-m_2
&=(7{,}10-6{,}85)\cdot10^{-3}\,\mathrm{g}\\[6pt]
&=0{,}25\cdot10^{-3}\,\mathrm{g}\\[6pt]
&=2{,}5\cdot10^{-4}\,\mathrm{g}.
\end{aligned}
$$
La diferencia es positiva porque la primera lectura es más grande. Para comprobarlo, sume la diferencia a $m_2$. Expresado en unidades de $10^{-3}\,\mathrm{g}$, la suma es $6{,}85+0{,}25=7{,}10$, el coeficiente de la primera lectura.
:::

## Raíces y exponentes fraccionarios

:::definizione{#radici titolo="Raíces cuadradas y valor absoluto"}
Para $x\ge0$, la **raíz cuadrada** $\sqrt{x}$ es el número real no negativo cuyo cuadrado es igual a $x$. Por ejemplo, $\sqrt{49}=7$. La ecuación $y^2=49$ tiene dos soluciones, $7$ y $-7$. La notación $\sqrt{49}$ indica la solución no negativa.

Para cada $a$ real, se deduce que $\sqrt{a^2}=|a|$. De hecho, $|a|$ no es negativo y su cuadrado es $a^2$. Por ejemplo, $\sqrt{(-6)^2}=6$. En el gráfico de $y=x^2$, los puntos con coordenadas verticales $9$ tienen coordenadas horizontales $-3$ y $3$. La definición de la raíz cuadrada selecciona $3$. Esta opción se aplica cuando se calcula una longitud de un área o una velocidad de una energía.

::grafico{f="x^2;9" xmin=-3.9 xmax=3.9 ymin=0 ymax=10 punti="-3,9,pieno,A;3,9,pieno,B" segmenti="-3,0,-3,9;3,0,3,9" titolo="Ambos puntos tienen una coordenada vertical $9$. La raíz cuadrada $\sqrt{9}$ es la coordenada horizontal positiva $3$."}

:::

:::definizione{#radici-e-potenze-frazionarie titolo="Raíces con índices pares e impares"}
Para un índice entero $q\ge2$, la raíz $\sqrt[q]{x}$ es un número cuya potencia con el exponente $q$ es igual a $x$. Para incluso $q$, se requiere $x\ge0$ y elegir la raíz no negativa. Para el impar $q$, cada número real tiene una raíz real única con el mismo signo que el radicando. Por ejemplo, $\sqrt[3]{-27}=-3$, dado que $(-3)^3=-27$.

Para $x>0$, un número entero $p$, y $q\ge2$, se deduce que $x^{\frac{p}{q}}=\left(\sqrt[q]{x}\right)^p$. Por tanto, podemos tomar la raíz primero y luego elevarla a una potencia. Por ejemplo, $16^{\frac{3}{4}}=\left(\sqrt[4]{16}\right)^3=2^3=8$. Si el numerador es negativo, tome el recíproco del resultado para la potencia positiva, y, por tanto, $16^{-\frac{3}{4}}=\dfrac{1}{8}$.

:::

::::teorema{#radice-prodotto titolo="Raíz de un producto"}
Dejemos que $a\ge0$ y $b\ge0$, y deje $q\ge2$ ser un número entero. Entonces
$$
\sqrt[q]{ab}=\sqrt[q]{a}\,\sqrt[q]{b}.
$$
Si el índice $q$ es impar, la igualdad se mantiene para cualesquiera dos números reales $a$ y $b$. Esta propiedad permite separar el coeficiente de la potencia de diez cuando se toma la raíz de un número en notación científica. Por ejemplo, $\sqrt{4\cdot10^{-6}}=\sqrt{4}\,\sqrt{10^{-6}}=2\cdot10^{-3}$, porque $\left(10^{-3}\right)^2=10^{-6}$.

:::dimostrazione
Comprobamos que el lado derecho tiene las dos propiedades que definen la raíz $q$ de $ab$. Por la regla de poder para los productos,
$$
\left(\sqrt[q]{a}\,\sqrt[q]{b}\right)^q=\left(\sqrt[q]{a}\right)^q\left(\sqrt[q]{b}\right)^q=ab.
$$
Si $a\ge0$ y $b\ge0$, ambas raíces son no negativas, y, por tanto, su producto también es no negativo. Por tanto, $\sqrt[q]{a}\,\sqrt[q]{b}$ es el número no negativo cuya potencia $q$ es igual a $ab$, es decir $\sqrt[q]{ab}$. Si $q$ es impar, la raíz real de $ab$ es única. Es el único número cuya potencia $q$ es igual a $ab$, y, por tanto, el cálculo anterior es suficiente sin ninguna restricción de signo.
:::

::::

:::attenzione
La raíz de una suma generalmente difiere de la suma de las raíces. Por ejemplo, $\sqrt{9+16}=\sqrt{25}=5$, mientras que $\sqrt{9}+\sqrt{16}=3+4=7$. Por tanto, en $\sqrt{2{,}5\cdot10^{-7}+1{,}1\cdot10^{-7}}$, primero agregue los dos términos bajo el radical y luego tome la raíz.
:::

:::esempio{titolo="Raíz cuadrada de una potencia impar de diez"}
Consideremos $\sqrt{3{,}6\cdot10^{-5}}$. Para tomar la raíz cuadrada de la potencia de diez, reescribe el radicando con un exponente par.
$$
\begin{aligned}
\sqrt{3{,}6\cdot10^{-5}}
&=\sqrt{36\cdot10^{-6}}\\[6pt]
&=\sqrt{36}\,\sqrt{10^{-6}}\\[6pt]
&=6\cdot10^{-3}.
\end{aligned}
$$
El cambio de $3{,}6$ a $36$ se compensa disminuyendo el exponente en uno. El coeficiente $36$ tiene una raíz cuadrada entera, y el exponente $-6$ es divisible por dos. Para comprobar el resultado, calcule $\left(6\cdot10^{-3}\right)^2=36\cdot10^{-6}=3{,}6\cdot10^{-5}$.
:::

:::osservazione{#esponente-della-radice titolo="Factorización del radicando"}
Si $x=a\cdot10^n$ con $a>0$ y $n$ es un múltiplo del índice $q$, entonces $\sqrt[q]{x}=\sqrt[q]{a}\cdot10^{\frac{n}{q}}$. De hecho, elevar el producto a la potencia $q$ da $a\cdot10^n$. La misma factorización se mantiene para $a<0$ si el índice $q$ es impar. Por ejemplo, en $\sqrt[3]{-64\cdot10^{-9}}$ el resultado es $\sqrt[3]{-64}=-4$, y dividiendo el exponente $-9$ por el índice tres da $-3$. La raíz es $-4\cdot10^{-3}$.

Si $n$ no es un múltiplo de $q$, podemos elegir un exponente diferente y compensar ajustando el coeficiente. Para tomar la raíz cúbica de $2{,}7\cdot10^{-5}$, reescribe el radicando como $27\cdot10^{-6}$. El exponente $-6$ es un múltiplo de tres, y la raíz cúbica de $27$ es tres. Así el resultado es $3\cdot10^{-2}$.
:::

## Estimaciones y órdenes de magnitud

:::definizione{#stime titolo="Estimación de un resultado"}
Una **estimación** es un valor aproximado obtenido a partir de datos redondeados o límites simples. Se puede utilizar para comprobar la escala de un resultado antes de hacer el cálculo exacto. Por ejemplo, la relación $\dfrac{5{,}8\cdot10^6}{2{,}1\cdot10^3}$ está próxima a $\dfrac{6}{2}\cdot10^3=3\cdot10^3$. También se pueden usar dos desigualdades para verificar el tamaño del cociente. El numerador se encuentra entre $5\cdot10^6$ y $6\cdot10^6$, y el denominador se encuentra entre $2\cdot10^3$ y $2{,}5\cdot10^3$. Todos los valores son positivos. Dividiendo el límite inferior para el numerador por el límite superior para el denominador da $2\cdot10^3$. Dividir el límite superior del numerador por el límite inferior del denominador da $3\cdot10^3$. El cociente exacto se encuentra entre estos valores.

Las estimaciones también son útiles cuando se encuentra una raíz a mano. Dado que $4^2=16$ y $5^2=25$, $\sqrt{20}$ se encuentra entre $4$ y $5$. $4{,}5^2=20{,}25$ y, por tanto, $\sqrt{20}<4{,}5$. De manera similar, $\sqrt{20\cdot10^{-8}}$ se encuentra entre $4\cdot10^{-4}$ y $4{,}5\cdot10^{-4}$.
:::

:::definizione{#ordini-di-grandezza titolo="La potencia de diez más próxima en una escala multiplicativa"}
Aquí el **orden de magnitud** de un número positivo es la potencia de diez más cercana a él en una escala multiplicativa. Si $x=a\cdot10^n$ está normalizado, las dos potencias a comparar son $10^n$ y $10^{n+1}$. El factor entre $10^n$ y $x$ es $a$. El factor entre $x$ y $10^{n+1}$ es $\dfrac{10}{a}$. Por tanto, elegimos la potencia asociada con el factor más pequeño.

Los factores son iguales cuando $a^2=10$, es decir, cuando $a=\sqrt{10}\approx3{,}16$. Para $a<\sqrt{10}$, la potencia más cercana es $10^n$. Para $a>\sqrt{10}$, es $10^{n+1}$. Si los factores son iguales, las dos potencias están igualmente lejos en la escala multiplicativa. Por ejemplo, $2\cdot10^4$ es dos veces $10^4$ y una quinta parte de $10^5$. Su orden de magnitud es, por tanto, $10^4$. Para $8\cdot10^4$, los factores son $8$ y $1{,}25$, y, por tanto, $10^5$ está más cerca.

::grafico{f="x;10/x" xmin=0 xmax=8.4 ymin=0 ymax=9 punti="3.16227766,3.16227766,pieno" segmenti="3.16227766,0,3.16227766,3.16227766" nomi="a,fattore" legenda="a;\dfrac{10}{a}" titolo="Los dos factores $a$ y $\dfrac{10}{a}$ son iguales cuando $a=\sqrt{10}$."}

:::

:::esempio{titolo="Estimación de un producto de magnitudes medidas"}
Un objeto pequeño tiene masa $7{,}9\cdot10^{-4}\,\mathrm{kg}$ y una aceleración de magnitud $4{,}2\cdot10^2\,\mathrm{m/s^2}$. Para estimar la magnitud de la fuerza neta, utilice los coeficientes ocho y cuatro. El producto aproximado es
$$
(8\cdot10^{-4})(4\cdot10^2)\,\mathrm{N}
=32\cdot10^{-2}\,\mathrm{N}
=3{,}2\cdot10^{-1}\,\mathrm{N}.
$$
El resultado es del orden de unas décimas de newton. Un resultado de varios newtons sería aproximadamente diez veces esta estimación. Calcular el coeficiente intermedio da exactamente $7{,}9\cdot4{,}2=33{,}18$. Por tanto, la escala se puede comprobar incluso antes de decidir cuántos cifras informar.
:::

## Cifras significativas y redondeo

:::definizione{#cifre-significative titolo="Cifras significativas en una medición"}
En una medición expresada en forma decimal, las **cifras significativas** comienzan en la primera cifra distinta de cero. Los ceros antes de ese dígito localizan el punto decimal. Los ceros entre cifras distintos de cero cuentan. Los ceros posteriores después del punto decimal también cuentan cuando indican la precisión establecida de la medición.

Por ejemplo, $0{,}00450\,\mathrm{m}$ puede escribirse como $4{,}50\cdot10^{-3}\,\mathrm{m}$ y tiene tres figuras significativas. Escribir $4{,}5\cdot10^{-3}\,\mathrm{m}$ da el mismo valor numérico con dos cifras significativas. Cuando un número entero como $4500$ representa una medida, la notación científica distingue $4{,}5\cdot10^3$ de $4{,}500\cdot10^3$. Un recuento exacto de $4500$ objetos tiene un significado diferente de una medición redondeada.
:::

:::osservazione{#arrotondamenti titolo="Precisión de sumas, productos y cocientes"}
Una convención de redondeo común se aplica a los cálculos con datos medidos. Para sumas y diferencias, redondear al valor de posición más grosero de los últimos cifras significativos de las mediciones que se combinan. Por ejemplo, sumar $2{,}46\,\mathrm{m}$ y $1{,}3\,\mathrm{m}$ da $3{,}76\,\mathrm{m}$ antes de redondear. La segunda medida se da a la décima más cercana, y, por tanto, escribe $3{,}8\,\mathrm{m}$.

Para los productos y cocientes, el resultado generalmente tiene tantas cifras significativas como la medida con la menor cantidad. Por ejemplo, dividir $12{,}0\,\mathrm{m}$ por $3{,}5\,\mathrm{s}$ da aproximadamente $3{,}42857\,\mathrm{m/s}$. El tiempo tiene dos cifras significativas, y, por tanto, el resultado convencional es $3{,}4\,\mathrm{m/s}$. Un factor exacto, como $100$ en la relación entre metros y centímetros, deja la precisión sin cambios. Mantenga las cifras intermedios hasta el resultado final, dado que el redondeo demasiado pronto puede cambiar el última cifra reportado.

Para redondear un número positivo, mira la primera cifra que se eliminará. Si es menor de cinco, deje el última cifra retenido sin cambios. Si es mayor que cinco, o si es cinco seguido de al menos un dígito distinto de cero, aumente el última cifra retenido en uno. Un caso a mitad de camino requiere una convención. En los siguientes ejercicios, cuando un número positivo está a medio camino entre dos valores, elija el mayor.
:::

:::esempio{titolo="Redondeo que modifica la potencia de diez"}
Informe $9{,}96\cdot10^{-3}\,\mathrm{m}$ a dos cifras significativas. Inicialmente, mantenga el nueve en el lugar de los unos y el nueve en el décimo lugar del coeficiente. Dado que la primera cifra descartada es seis, sume una décima a $9{,}9$. Esto da $10$ en la escala original, y, por tanto, normalizar el coeficiente de nuevo. El resultado es, por tanto, $1{,}0\cdot10^{-2}\,\mathrm{m}$. El cero en el coeficiente es la segunda cifra significativa. La escritura $1\cdot10^{-2}\,\mathrm{m}$ perdería la indicación de la precisión requerida.
:::

:::osservazione
Cuando se restan dos mediciones muy próximas, las cifras iniciales pueden cancelarse. Por ejemplo, dos masas dadas a la centésima de gramo más cercana, $7{,}86\,\mathrm{g}$ y $7{,}61\,\mathrm{g}$, difieren en $0{,}25\,\mathrm{g}$. Ambas mediciones tienen tres cifras significativas. Su diferencia todavía se da a la centésima más cercana, pero tiene dos cifras significativas porque es menos de un gramo. En este caso, el decimal retenido indica la precisión de la resta.
:::

## Aplicaciones a mediciones y fórmulas

:::esempio{titolo="Masa a partir de la concentración y el volumen"}
En una disolución homogénea, la concentración de masa es $c_m=\dfrac{m}{V}$, donde $m$ es la masa de soluto y $V$ es el volumen de la disolución. Si es $c_m=3{,}20\cdot10^{-2}\,\mathrm{g/L}$ y $V=2{,}5\cdot10^{-3}\,\mathrm{L}$, encuentre la masa multiplicando la concentración por el volumen.
$$
\begin{aligned}
m &= c_m V\\[6pt]
  &= (3{,}20\cdot2{,}5)\cdot10^{-2+(-3)}\,\mathrm{g}\\[6pt]
  &= 8{,}0\cdot10^{-5}\,\mathrm{g}.
\end{aligned}
$$
La concentración tiene tres cifras significativas y el volumen tiene dos. El resultado se da por tanto a dos cifras significativas. La estimación con los coeficientes $3$ y $3$ da $9\cdot10^{-5}\,\mathrm{g}$, consistente con la escala del resultado. Los dos controles responden a preguntas diferentes. La cancelación de litros comprueba la unidad, y el producto aproximado comprueba el tamaño del resultado numérico.
:::

:::esempio{titolo="Rapidez a partir de la energía cinética y la masa"}
Para un objeto de masa $m>0$, la energía cinética es $E_c=\dfrac{1}{2}mv^2$, donde $v$ es la velocidad. Considerar los datos $E_c=9{,}0\cdot10^{-4}\,\mathrm{J}$ y $m=2{,}0\cdot10^{-1}\,\mathrm{kg}$. Aislar el cuadrado de la velocidad antes de tomar la raíz cuadrada.
$$
\begin{aligned}
v^2 &= \frac{2E_c}{m}\\[6pt]
&= \frac{2\cdot9{,}0}{2{,}0}\cdot10^{-4-(-1)}\,\mathrm{J/kg}\\[6pt]
&=9{,}0\cdot10^{-3}\,\mathrm{m^2/s^2},\\[6pt]
v &=\sqrt{9{,}0\cdot10^{-3}}\,\mathrm{m/s}\\[6pt]
&\approx9{,}5\cdot10^{-2}\,\mathrm{m/s}.
\end{aligned}
$$
Un julio es un kilogramo por metro cuadrado dividido por un segundo cuadrado, y, por tanto, la relación $\mathrm{J/kg}$ tiene unidades de $\mathrm{m^2/s^2}$. Tomando la raíz cuadrada da $\mathrm{m/s}$. El valor de $v^2$ es ligeramente menor que $10^{-2}\,\mathrm{m^2/s^2}$, y, por tanto, $v$ debe ser ligeramente menor que $10^{-1}\,\mathrm{m/s}$. Esta estimación confirma la escala antes de redondear a dos cifras significativas.
:::
