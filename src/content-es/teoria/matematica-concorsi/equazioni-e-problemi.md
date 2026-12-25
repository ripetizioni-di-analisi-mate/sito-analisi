---
titolo: "Ecuaciones y problemas de enunciado verbal"
sommario: "Operaciones con expresiones algebraicas, resolución de ecuaciones de primer y segundo grado, sistemas de dos ecuaciones e inecuaciones lineales y planteamiento de ecuaciones para problemas de números, edades, herencias, monedas y precios."
---

## Expresiones algebraicas

:::definizione{#espressione-letterale titolo="Expresión algebraica"}
Una **expresión algebraica** usa letras para representar números. Cada letra representa un número, y la sustitución de los números de las letras da el **valor de la expresión**. Para el número $a = 4$ y $b = -1$, el valor de $3a + 2b$ es
$$
3 \cdot 4 + 2 \cdot (-1) = 12 - 2 = 10 .
$$
Las expresiones algebraicas nos permiten usar una fórmula para un cálculo que se repite con diferentes números. El coste de $n$ entradas a $8$ euros cada una, con una tarifa plana de $2$ euros, es de $8n + 2$ euros. Para $n = 5$, el coste es de $42$ euros.
:::

:::definizione{#monomi titolo="Monomios y términos semejantes"}
Un **monomio** es un número, llamado coeficiente, multiplicado por variables elevadas a potencias enteras no negativas. En $-5a^2b$ el coeficiente es $-5$ y la parte variable es $a^2b$. Dos monomios son **como términos** si tienen la misma parte variable.

- Para añadir términos semejantes, mantenga la misma parte variable y sume los coeficientes, como en $3x^2 + 5x^2 = 8x^2$. Los monomios $3x^2$ y $5x$ son diferentes de los términos, y, por tanto, su suma permanece $3x^2 + 5x$.
- Para multiplicar dos monomios, multiplica sus coeficientes y suma los exponentes de cada variable, como en $(2a^2b) \cdot (3ab^3) = 6a^3b^4$.

La regla del exponente se sigue de la definición de una potencia porque $a^2 \cdot a = a \cdot a \cdot a = a^3$.
:::

:::definizione{#polinomi titolo="Polinomios y sus productos"}
Un **polinomio** es una suma de monomios, como $2x^2 - 3x + 1$. Para simplificarlo, suma monomios con la misma parte variable. Esto se llama combinar términos semejantes. Para multiplicar dos polinomios, utilice la **propiedad distributiva**, multiplicando cada término del primero por cada término del segundo.
$$
\begin{aligned}
(x + 3)(2x - 1) &= 2x^2 - x + 6x - 3 \\[6pt]
&= 2x^2 + 5x - 3 .
\end{aligned}
$$
Un signo menos antes de una expresión invierte el signo de cada término, y, por tanto, $5x - (2x - 4) = 5x - 2x + 4 = 3x + 4$. Estos cálculos nos ayudan a poner una ecuación en su forma más simple antes de resolverla.
:::

:::attenzione
El signo menos antes de $x - 3$ cambia los signos de *ambos* términos, y, por tanto, $7 - (x - 3) = 10 - x$. Cambiar solo el signo del primer término da $7 - x - 3 = 4 - x$, una expresión diferente. De hecho, en $x = 1$ la primera expresión es igual a $9$ y la segunda es igual a $3$.
:::

## Identidades notables

:::teorema{#prodotti-notevoli titolo="Identidades notables"}
Para dos números cualesquiera $a$ y $b$, se mantienen las siguientes identidades.
$$
\begin{aligned}
(a + b)^2 &= a^2 + 2ab + b^2 , \\[6pt]
(a - b)^2 &= a^2 - 2ab + b^2 , \\[6pt]
(a + b)(a - b) &= a^2 - b^2 .
\end{aligned}
$$
Siguen expandiendo cada producto con la propiedad distributiva. Por ejemplo, $(a + b)(a + b) = a^2 + ab + ba + b^2$, y los dos términos $ab$ y $ba$ se combinan para dar el **doble del producto**, $2ab$. Las fórmulas acortan los cálculos algebraicos y también pueden simplificar la aritmética mental.
$$
103^2 = (100 + 3)^2 = 10\,000 + 600 + 9 = 10\,609 ,
$$
$$
51 \cdot 49 = (50 + 1)(50 - 1) = 2500 - 1 = 2499 .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="1.25,1.35,a²;3.75,3.85,b²;3.7,1.35,ab;1.2,3.85,ab;1.4,-0.55,a;3.9,-0.55,b;-0.6,1.35,a;-0.6,3.85,b" xmin=-1 xmax=6 ymin=-1 ymax=6 titolo="El cuadrado de lado $a + b$ está formado por los cuadrados $a^2$ y $b^2$ y dos rectángulos de área $ab$, por lo que $(a + b)^2 = a^2 + 2ab + b^2$. Cuando $a = 3$ y $b = 2$, las áreas de las cuatro piezas son $9$, $4$, $6$ y $6$ y su suma es $25 = 5^2$"}

:::

:::attenzione
El cuadrado de una suma *no* es la suma de los cuadrados. Con $a = 3$ y $b = 2$, se deduce que $(3 + 2)^2 = 25$, mientras que $3^2 + 2^2 = 13$. La diferencia, $12$, es el doble del producto, $2 \cdot 3 \cdot 2$. La opción $a^2 + b^2$ aparece a menudo en los cuestionarios para probar este error.
:::

:::osservazione{#scomposizione titolo="Factores comunes y factorización"}
Leídas de derecha a izquierda, estas fórmulas permiten escribir un polinomio como producto, es decir, **factorizarlo**.

- **Factorizar un factor común** toma el factor compartido por cada término fuera de los paréntesis, como en $4x^2 + 6x = 2x\,(2x + 3)$.
- La diferencia de dos cuadrados es el producto de la suma y la diferencia de sus bases, como en $x^2 - 9 = (x + 3)(x - 3)$.
- Un trinomio que consiste en dos cuadrados y dos veces el producto de sus bases es el cuadrado de un binomio, como en $x^2 - 10x + 25 = (x - 5)^2$.

El factoraje ayuda a resolver ecuaciones cuadráticas con un término faltante y simplifica las expresiones racionales. Por ejemplo, para $x \neq 3$ se sigue que $\dfrac{x^2 - 9}{x - 3} = x + 3$.
:::

## Ecuaciones lineales

:::definizione{#equazione titolo="Ecuaciones y soluciones"}
Una **ecuación** establece que dos expresiones que involucran un número desconocido son iguales. El número que se encuentra, llamado **desconocido**, se denota generalmente por $x$. Una **solución** es un valor de lo desconocido que hace que la ecuación sea verdadera. Resolver la ecuación significa encontrar todas sus soluciones. El número $4$ es una solución de $2x + 3 = 11$ porque $2 \cdot 4 + 3 = 11$, mientras que $3$ no es porque $2 \cdot 3 + 3 = 9$. Sustituir un valor para ver si la ecuación se mantiene se llama comprobar la solución. Esto también puede ayudar a identificar la elección correcta en un cuestionario.
:::

:::teorema{#principi-di-equivalenza titolo="Propiedades de la igualdad"}
Dos ecuaciones son **equivalentes** si tienen las mismas soluciones. Las siguientes dos operaciones transforman una ecuación en una equivalente.

- Primero, agregue el mismo número o expresión a ambos lados, o reste ambos lados. Se tiene se puede **mover un término a través del signo de iguales** cambiando su signo.
- En segundo lugar, multiplica o divide ambos lados por el mismo número distinto de cero.

Estas reglas se mantienen porque aplicar la misma operación a dos cantidades iguales preserva la igualdad. Para resolver $5x - 7 = 2x + 8$, mueva los términos que contienen $x$ a la izquierda y las constantes a la derecha. Esto da $3x = 15$. Dividir por $3$ da $x = 5$.

::grafico{f="5*x-7;2*x+8" punti="5,18,pieno" segmenti="5,0,5,18" xmin=-1 xmax=8 ymin=-10 ymax=40 legenda="y = 5x - 7;y = 2x + 8" titolo="Los dos miembros de $5x - 7 = 2x + 8$ coinciden en el punto de corte de las rectas, en $x = 5$, donde ambos valen $18$."}

:::

:::teorema{#equazione-primo-grado titolo="Resolver una ecuación lineal"}
En una ecuación lineal, lo desconocido ocurre solo a la potencia $1$. Para resolverlo, limpie los denominadores numéricos multiplicando cada término por su mínimo común múltiplo. Desarrollar los productos, mueve los términos que contienen $x$ a un lado y las constantes al otro, y combina términos semejantes. Esto da la forma $a\,x = b$, con tres casos a considerar.

- Si es $a \neq 0$, la ecuación tiene una **solución única**, $x = \dfrac{b}{a}$.
- Si $a = 0$ y $b \neq 0$, la ecuación **no tiene solución** porque $0 \cdot x = b$ es falso para cualquier valor de $x$. Por ejemplo, $2x + 1 = 2x + 5$ se reduce a $0 \cdot x = 4$.
- Si es $a = 0$ y $b = 0$, la ecuación es una **identidad** y cada número es una solución. Por ejemplo, $2\,(x + 1) = 2x + 2$ se reduce a $0 \cdot x = 0$.

::grafico{f="2*x+1;2*x+5" xmin=-4 xmax=4 ymin=-8 ymax=12 legenda="y = 2x + 1;y = 2x + 5" titolo="Las gráficas de los dos miembros de $2x + 1 = 2x + 5$ son rectas paralelas distintas, por lo que no tienen puntos en común y la ecuación no tiene solución."}
:::

:::esempio{titolo="Ecuación con denominadores"}
Para resolver
$$
\frac{x}{2} + \frac{x + 1}{3} = 7
$$
multiplicar cada término por $6$, el mínimo común múltiplo de $2$ y $3$, para obtener
$$
\begin{aligned}
3x + 2\,(x + 1) &= 42 \\[6pt]
5x + 2 &= 42 \\[6pt]
5x &= 40 \\[6pt]
x &= 8 .
\end{aligned}
$$
La comprobación da $\dfrac{8}{2} + \dfrac{9}{3} = 4 + 3 = 7$, y, por tanto, la solución es correcta. El lado derecho $7$ también se convierte en $42$ porque cada término se multiplica por $6$, incluyendo términos sin un denominador escrito.
:::

## De un problema a una ecuación

:::osservazione{#impostare-un-problema titolo="Planteamiento de un problema de enunciado verbal"}
Un problema de palabras con una incógnita puede resolverse en cuatro pasos.

1. Sea $x$ la cantidad que se busca o la cantidad de la que se puede encontrar directamente.
2. Escribir las otras cantidades en el problema en términos de $x$.
3. Escribir una ecuación para la declaración que relaciona las cantidades.
4. Resolver la ecuación y comprobar que el resultado tenga sentido en contexto. Por ejemplo, un número de personas o monedas debe ser un número entero no negativo, y una edad no puede ser negativa. Si el problema requiere una cantidad estrictamente positiva, también se descarta cero.

Por ejemplo, si un número más tres veces ese número es igual a $48$, escriba $x + 3x = 48$, y, por tanto, $4x = 48$ y $x = 12$.
:::

:::esempio{#traduzione-del-testo titolo="Traducción de frases habituales a expresiones algebraicas"}
Las siguientes frases ocurren con frecuencia en problemas de palabras.

- Dos veces un número, tres veces el número, y la mitad del número son $2x$, $3x$ y $\dfrac{x}{2}$. Un número aumentado en $5$ es $x + 5$.
- La afirmación "$a$ excede $b$ por $7$" se convierte en $a = b + 7$, y "$a$ es tres veces $b$" se convierte en $a = 3b$.
- Tres números naturales consecutivos son $x$, $x + 1$ y $x + 2$. Dos enteros pares consecutivos son $2n$ y $2n + 2$, y dos enteros impares consecutivos son $2n + 1$ y $2n + 3$.

Si la suma de tres enteros consecutivos es $72$, se deduce que $x + (x + 1) + (x + 2) = 72$, o $3x + 3 = 72$, y, por tanto, $x = 23$ y los enteros son $23$, $24$ y $25$.
:::

:::esempio{#problemi-sulle-eta titolo="Problemas de edades"}
Después de $n$ años, la edad de cada persona ha aumentado en $n$ años, y, por tanto, la diferencia entre las edades de dos personas sigue siendo la misma. Un padre tiene $40$ años y su hijo $10$. Para saber cuántos años pasará antes de que el padre tenga el doble de edad que su hijo, sea $x$ el número de años y escriba
$$
40 + x = 2\,(10 + x)
\iff
40 + x = 20 + 2x
\iff
x = 20 .
$$
En $20$ años el padre tendrá $60$ años y el hijo $30$, y la diferencia de edad seguirá siendo $30$ años. Para una pregunta sobre el pasado preguntando "hace cuántos años", resta $x$ de ambas edades.
:::

:::esempio{#problemi-di-ripartizione titolo="Herencias y repartos"}
Tres hermanos comparten una herencia de $72\,000$ euros. El primero recibe el doble de la cuota del segundo hermano, y el tercero recibe $8000$ euros más que el segundo. Sea el $x$ la parte del segundo hermano porque las otras partes se pueden expresar en términos de ella. La ecuación es
$$
2x + x + (x + 8000) = 72\,000
\iff
4x = 64\,000
\iff
x = 16\,000 .
$$
Las partes son $32\,000$, $16\,000$ y $24\,000$ euros, y su suma es $72\,000$. Cuando las partes se expresan como fracciones del total, se toma el total como incógnita. Si el primer hermano recibe $\dfrac{1}{3}$ de la herencia, el segundo recibe $\dfrac{1}{4}$, y el tercero recibe los $25\,000$ euros restantes, la fracción del tercer hermano del total es $1 - \dfrac{1}{3} - \dfrac{1}{4} = \dfrac{5}{12}$, y, por tanto, el total es $25\,000 \cdot \dfrac{12}{5} = 60\,000$ euros.
:::

:::esempio{#problemi-con-le-monete titolo="Monedas y precios unitarios"}
Una alcancía contiene $30$ monedas en $1$ euros y $2$ euros, por un valor de $42$ euros en total. Si $x$ es el número de monedas de $2$ euros, el número de monedas de $1$ euros es $30 - x$. El valor de cada grupo es el número de monedas multiplicado por el valor por moneda, por lo que
$$
2x + 1 \cdot (30 - x) = 42
\iff
x + 30 = 42
\iff
x = 12 .
$$
El número de monedas de $2$ euros es $12$, y el número de monedas de $1$ euros es $18$. En efecto, $24 + 18 = 42$. La misma configuración funciona para boletos vendidos a dos precios diferentes y productos vendidos a diferentes precios unitarios.
:::

## Sistemas de dos ecuaciones lineales

:::definizione{#sistema-lineare titolo="Dos ecuaciones con dos incógnitas"}
Cuando un problema tiene dos cantidades desconocidas y da dos piezas de información, escribe un **sistema**, un par de ecuaciones que deben mantenerse simultáneamente.
$$
\begin{cases}
x + y = 10 \\
x - y = 2
\end{cases}
$$
Una **solución** del sistema es un par ordenado $(x, y)$ que satisface *ambas* ecuaciones. Aquí la solución es $x = 6$, $y = 4$, porque $6 + 4 = 10$ y $6 - 4 = 2$. El par $x = 7$, $y = 3$ satisface la primera ecuación pero no la segunda, y, por tanto, no es una solución. En el plano de coordenadas, cada ecuación lineal en $x$ y $y$ representa una línea, y la solución de este sistema es el punto donde las líneas se encuentran.

::grafico{f="10-x;x-2" punti="6,4,pieno" segmenti="6,0,6,4;0,4,6,4" xmin=-2 xmax=12 ymin=-4 ymax=12 legenda="x + y = 10;x - y = 2" titolo="Las rectas $x + y = 10$ y $x - y = 2$ se cortan en $(6, 4)$, la solución del sistema."}

:::

:::teorema{#metodo-di-sostituzione titolo="Sustitución"}
Resolver una ecuación para una desconocida y sustituir la expresión resultante en la otra ecuación, dejando una ecuación en una desconocida. En el sistema
$$
\begin{cases}
y = 2x - 1 \\
3x + y = 14
\end{cases}
$$
La primera ecuación ya da $y$. La sustitución en el segundo da $3x + 2x - 1 = 14$, o $5x = 15$, y, por tanto, $x = 3$ y $y = 2 \cdot 3 - 1 = 5$. El método funciona porque la primera ecuación dice que $y$ y $2x - 1$ son el mismo número y, por tanto, pueden ser sustituidos por el otro. Este es el método más rápido cuando una incógnita tiene un coeficiente $1$.
:::

:::teorema{#metodo-di-riduzione titolo="Método de reducción"}
Sumar o resta los lados correspondientes de las ecuaciones, primero multiplicándolos por números adecuados si es necesario, de modo que uno desconocido tenga coeficientes iguales u opuestos. En el sistema
$$
\begin{cases}
2x + 3y = 13 \\
2x - y = 1
\end{cases}
$$
los coeficientes de $x$ son iguales, y, por tanto, restando la segunda ecuación de la primera da $4y = 12$, o $y = 3$. Sustituyendo en $2x - y = 1$ da $2x = 4$, o $x = 2$. El método funciona porque la adición de cantidades iguales a cantidades iguales da resultados iguales.
:::

:::osservazione{#sistemi-impossibili titolo="Sistemas incompatibles y compatibles indeterminados"}
Cuando la eliminación cancela ambas incógnitas, hay dos posibilidades.

- Una declaración falsa como $0 = 2$ significa que el sistema es **inconsistente**. En el sistema formado por $x + y = 3$ y $2x + 2y = 10$, dividir la segunda ecuación por $2$ da $x + y = 5$, lo que contradice la primera. Las dos líneas son paralelas y no tienen ningún punto en común.
- Un enunciado siempre verdadero, como $0 = 0$, indica que el sistema es **compatible indeterminado** y tiene infinitas soluciones. En el sistema formado por $x + y = 3$ y $2x + 2y = 6$, la segunda ecuación es la primera multiplicada por $2$, y las dos líneas coinciden.

::grafico{f="3-x;5-x" xmin=-1 xmax=7 ymin=-3 ymax=7 legenda="x + y = 3;x + y = 5" titolo="Las rectas $x + y = 3$ y $x + y = 5$ son paralelas y distintas, por lo que el sistema no tiene solución."}

:::

:::esempio{#problemi-con-due-incognite titolo="Problemas con dos incógnitas"}
Una noche, un teatro vende $40$ entradas, algunas al precio completo de $12$ euros y otras al precio reducido de $8$ euros, con $412$ euros. Si $x$ es el número de billetes a precio completo y $y$ es el número de billetes a precio reducido, el recuento de billetes y los recibos totales le dan al sistema
$$
\begin{cases}
x + y = 40 \\
12x + 8y = 412
\end{cases}
$$
Multiplicar la primera ecuación por $8$ da $8x + 8y = 320$. Restar eso de la segunda da $4x = 92$, o $x = 23$. Por tanto, hay $23$ boletos a precio completo y $17$ boletos a precio reducido. En efecto, $12 \cdot 23 + 8 \cdot 17 = 276 + 136 = 412$. El mismo problema puede resolverse también utilizando uno desconocido escribiendo $40 - x$ en lugar de $y$, como en el problema de la moneda.
:::

## Ecuaciones de segundo grado

:::definizione{#equazione-secondo-grado titolo="Ecuación de segundo grado"}
Una **ecuación cuadrática** puede ser escrita en la forma
$$
a x^2 + b x + c = 0 , \qquad a \neq 0 .
$$
El número $\Delta = b^2 - 4ac$ es el **discriminante**. Su signo determina el número de raíces reales. De lo que sigue para $x^2 - 5x + 6 = 0$ son $a = 1$, $b = -5$, $c = 6$ y $\Delta = 25 - 24 = 1$. Para leer los coeficientes, primero mueva todos los términos a la izquierda. Por ejemplo, $x^2 = 3x + 4$ se convierte en $x^2 - 3x - 4 = 0$, con $b = -3$ y $c = -4$.
:::

:::teorema{#formula-risolutiva titolo="Fórmula general de la ecuación de segundo grado"}
Las raíces reales de $a x^2 + b x + c = 0$, cuando existen, son
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$

- Si es $\Delta > 0$, hay dos raíces reales distintas.
- Si $\Delta = 0$, las dos raíces coinciden e igualan $x = -\dfrac{b}{2a}$.
- Si es $\Delta < 0$, no hay raíces reales porque un número negativo no tiene raíz cuadrada real.

La fórmula sigue completando el cuadrado de la izquierda, utilizando las fórmulas especiales del producto. Para $x^2 - 5x + 6 = 0$ el discriminante es $\Delta = 1$, y, por tanto, $x = \dfrac{5 \pm 1}{2}$, u $x_1 = 2$ y $x_2 = 3$. Las raíces son las coordenadas horizontales de los puntos donde la parábola $y = ax^2 + bx + c$ se encuentra con el eje $x$.

::grafico{f="x^2-5*x+6" punti="2,0,pieno;3,0,pieno" xmin=-1 xmax=6 ymin=-2 ymax=12 legenda="y = x^2 - 5x + 6" titolo="La parábola $y = x^2 - 5x + 6$ corta el eje $x$ en $x = 2$ y $x = 3$, las raíces de la ecuación, ya que $\Delta = 1 > 0$"}

::grafico{f="x^2-4*x+4;x^2-4*x+5" punti="2,0,pieno" xmin=-1 xmax=5 ymin=-2 ymax=10 legenda="y = x^2 - 4x + 4;y = x^2 - 4x + 5" titolo="Para $x^2 - 4x + 4 = 0$, el discriminante es $\Delta = 0$ y la parábola toca el eje $x$ solo en $x = 2$. Para $x^2 - 4x + 5 = 0$, el discriminante es $\Delta = -4 < 0$ y la parábola no corta el eje $x$."}

:::

:::teorema{#equazioni-incomplete titolo="Ecuaciones de segundo grado incompletas"}
Cuando $b = 0$ o $c = 0$, la ecuación se puede resolver sin la fórmula cuadrática.

- Si es $b = 0$, la ecuación es $a x^2 + c = 0$, y, por tanto, $x^2 = -\dfrac{c}{a}$. A partir de $x^2 - 49 = 0$ el resultado es $x^2 = 49$, o $x = 7$ u $x = -7$. Por el contrario, $x^2 + 4 = 0$ no tiene raíces reales porque un cuadrado nunca es negativo.
- Si es $c = 0$, factorizar $x$ para obtener $x\,(ax + b) = 0$. Un producto es cero si y solo si al menos un factor es cero, y, por tanto, $x = 0$ o $x = -\dfrac{b}{a}$. A partir de $3x^2 - 12x = 0$ el resultado es $3x\,(x - 4) = 0$, o $x = 0$ u $x = 4$.

La regla usada en el segundo caso es la **propiedad del producto nulo**. Se aplica a cualquier ecuación escrita como un producto igual a cero. Por ejemplo, $(x - 2)(x + 5) = 0$ tiene raíces $x = 2$ y $x = -5$.
:::

:::attenzione
Dividir ambos lados de $3x^2 = 12x$ por $x$ da $x = 4$ y pierde la solución $x = 0$ porque dividir por $x$ requiere $x \neq 0$.
:::

:::teorema{#somma-e-prodotto titolo="Suma y producto de las raíces"}
Si $\Delta \geq 0$, las raíces $x_1$ y $x_2$ de $a x^2 + b x + c = 0$ satisfacen
$$
x_1 + x_2 = -\frac{b}{a} ,
\qquad
x_1 \cdot x_2 = \frac{c}{a} .
$$
Estas identidades se derivan de la fórmula cuadrática. En la suma, los dos términos que contienen $\sqrt{\Delta}$ tienen signos opuestos y se cancelan. En el producto, la identidad de diferencia de cuadrados da $\dfrac{b^2 - \Delta}{4a^2} = \dfrac{4ac}{4a^2} = \dfrac{c}{a}$. Las identidades tienen dos usos.

- Da la suma o el producto de las raíces sin resolver la ecuación. Para $2x^2 - 6x + 1 = 0$, que tiene $\Delta = 28 > 0$, la suma de las raíces es $3$ y su producto es $\dfrac{1}{2}$.
- Cuando tienen $a = 1$ años, pueden ayudar a encontrar las raíces mentalmente. Para $x^2 - 7x + 12 = 0$, busque dos números con la suma $7$ y el producto $12$, a saber, $3$ y $4$.

Por el contrario, dos números con la suma $s$ y el producto $p$ son las raíces de $x^2 - s\,x + p = 0$.
:::

:::esempio{#problemi-di-secondo-grado titolo="Problemas que conducen a una ecuación de segundo grado"}
Un rectángulo tiene perímetro $34\ \text{m}$ y área $60\ \text{m}^2$. Dos lados adyacentes suman la mitad del perímetro, y, por tanto, si uno tiene longitud $x$, el otro tiene longitud $17 - x$. El área da la ecuación
$$
\begin{aligned}
x\,(17 - x) &= 60 \\[6pt]
x^2 - 17x + 60 &= 0 .
\end{aligned}
$$
El discriminante es $\Delta = 289 - 240 = 49$, y, por tanto, $x = \dfrac{17 \pm 7}{2}$, dando $x = 12$ u $x = 5$. Ambas soluciones describen el mismo rectángulo, cuyos lados son $12\ \text{m}$ y $5\ \text{m}$. Cuando lo desconocido es una longitud, una edad o un recuento de objetos, descarta las soluciones negativas. Si el producto de dos números naturales consecutivos es $132$, entonces $x\,(x + 1) = 132$, o $x^2 + x - 132 = 0$, con raíces $11$ y $-12$. El valor válido es $11$, y los dos números son $11$ y $12$.
:::

## Inecuaciones lineales

:::definizione{#disequazione titolo="Inecuación"}
Una **inecuación** compara dos expresiones que contienen una incógnita usando uno de los símbolos $<$, $>$, $\leq$ u $\geq$. Las soluciones de una inecuación lineal son generalmente todos los números por encima o por debajo de un valor fijo. Por ejemplo, $2x - 6 > 0$ se mantiene para números mayores que $3$. La sustitución $x = 4$ da $2 > 0$, que es verdadero, mientras que $x = 1$ da $-4 > 0$, que es falso. Las desigualdades pueden responder preguntas como "¿Cuántos elementos se necesitan?" y "¿Cuál es el mayor valor permitido?"

::grafico{f="2*x-6" area="2*x-6;0;3;8" punti="3,0,vuoto" xmin=-2 xmax=8 ymin=-9 ymax=12 legenda="y = 2x - 6" titolo="La recta $y = 2x - 6$ se encuentra por encima del eje $x$ para $x > 3$, por lo que las soluciones de $2x - 6 > 0$ son todos los números mayores que $3$."}

:::

:::teorema{#principi-disequazioni titolo="Reglas para resolver inecuaciones"}
Las reglas para resolver las inecuaciones son las mismas que para las ecuaciones, con un cambio a la segunda regla.

- Sumar o restar el mismo número en ambos miembros conserva la dirección de la desigualdad.
- Multiplicar o dividir ambos miembros por un número *positivo* preserva la dirección de la desigualdad.
- Al multiplicar o dividir ambos miembros por un número *negativo*, se **invierte** el sentido de la desigualdad, por lo que $<$ se transforma en $>$ y $\leq$ en $\geq$.

La tercera regla se cumple porque cambiar los signos de dos números invierte su orden. Por ejemplo, $2 < 5$, mientras que $-2 > -5$. Para resolver $5 - 2x \geq 11$, mueva $5$ al otro lado para obtener $-2x \geq 6$. Dividir por $-2$ revierte la desigualdad, dando $x \leq -3$.
:::

:::esempio{#problemi-con-disequazioni titolo="Comparación de costes"}
Un gimnasio cuesta $8$ euros por visita. También ofrece una membresía que cuesta $50$ euros más $3$ euros por visita. Para $n$ visitas, la membresía cuesta menos que pagar por visita si
$$
50 + 3n < 8n
\iff
50 < 5n
\iff
n > 10 .
$$
Con $10$ visitas, ambos planes cuestan $80$ euros, y, por tanto, la membresía cuesta menos a partir de $11$ visitas. Cuando el problema pide el número mínimo de visitas, elija el entero más pequeño que satisfaga la inecuación y compruebe el valor límite por separado.
:::

## Métodos abreviados para preguntas de opción múltiple

:::osservazione{#verifica-delle-opzioni titolo="Comprobar las opciones de respuesta"}
En una prueba de opción múltiple, la solución está entre las opciones de respuesta. A menudo se puede encontrar sustituyendo las opciones en el problema sin resolver la ecuación. Un padre tiene $36$ años y su hijo $8$. Para saber cuántos años le tomará al padre tener tres veces más edad que a su hijo, pruebe las opciones $3$, $4$, $5$, $6$ y $8$.

- En $4$ años, el padre tendrá $40$ años y el hijo $12$. Dado que $3 \cdot 12 = 36$ difiere de $40$, descartar $4$.
- En $6$ años, el padre tendrá $42$ años y el hijo $14$. Dado que $3 \cdot 14 = 42$, la respuesta es $6$.

En un sistema, la opción correcta satisface *todas* las ecuaciones. Un par que satisface solo una ecuación a menudo aparece entre las opciones incorrectas y, por tanto, verifica cada condición en el problema. Si las opciones están en orden creciente y la diferencia entre los dos lados es estrictamente creciente o estrictamente decreciente, pruebe primero el valor medio. El signo de la diferencia y la dirección en la que cambia muestran qué lado buscar y pueden descartar dos opciones a la vez.
:::

:::osservazione{#controlli-rapidi titolo="Métodos abreviados y comprobaciones"}
Algunas observaciones pueden acortar el cálculo y descartar opciones sin trabajar en cada paso.

- La suma de un número impar de enteros consecutivos es igual al número entero medio multiplicado por el número de enteros. Si tres enteros consecutivos suman $72$, el medio es $\dfrac{72}{3} = 24$.
- Si es $x + y = s$ y $x - y = d$, sumar y restar las ecuaciones da $x = \dfrac{s + d}{2}$ y $y = \dfrac{s - d}{2}$. Por tanto, dos números con suma $40$ y diferencia $12$ son $26$ y $14$.
- Un número de personas o monedas es un entero no negativo. Es positivo si el problema requiere al menos una persona o moneda. Un hijo es menor que su padre y, cuando varios herederos reciben partes positivas, cada una es menor que el total. Descartar inmediatamente las opciones que violan estas restricciones.

Las elecciones incorrectas a menudo dan un resultado intermedio, como cuando $3x = 15$ se lee como $x = 15$, o el valor del otro desconocido.
:::
