---
titolo: "Ecuaciones, inecuaciones y sistemas"
sommario: "Ecuaciones de primer y segundo grado y reducibles a ellas, sistemas lineales, inecuaciones, ecuaciones e inecuaciones racionales, irracionales y con valor absoluto."
---

## Ecuaciones de primer grado

:::definizione{#equazione-e-soluzione titolo="Ecuación y solución"}
Una **ecuación** es una igualdad entre dos expresiones en la que aparece una letra, llamada **incógnita** y representada normalmente por $x$. Buscamos los valores que hacen verdadera la igualdad. La expresión a la izquierda de $=$ es el **primer miembro** y la situada a la derecha es el **segundo miembro**. Una **solución** es un número que, al sustituir a la incógnita, hace que los dos miembros sean iguales.

El número $4$ es solución de la ecuación $3x - 5 = 7$ porque $3 \cdot 4 - 5 = 7$. En cambio, $2$ no es solución porque $3 \cdot 2 - 5 = 1$, que es distinto de $7$. Resolver una ecuación consiste en hallar todas sus soluciones.
:::

:::teorema{#principi-di-equivalenza titolo="Principios de equivalencia"}
Dos ecuaciones son **equivalentes** si tienen las mismas soluciones. Para resolver una ecuación la transformamos en otras equivalentes cada vez más sencillas mediante dos reglas.

- **Primer principio.** Sumar o restar el mismo número o la misma expresión a ambos miembros da una ecuación equivalente.
- **Segundo principio.** Multiplicar o dividir ambos miembros por un mismo número distinto de cero da una ecuación equivalente.

Las dos reglas son válidas porque aplicar la misma operación conserva la igualdad, y la operación inversa permite recuperar la ecuación inicial. Del primer principio se deduce que, al pasar un término al otro miembro, cambia de signo.
$$
\begin{aligned}
5x - 3 &= 2x + 9\\[6pt]
5x - 2x &= 9 + 3\\[6pt]
3x &= 12\\[6pt]
x &= 4
\end{aligned}
$$
En el segundo paso, el término $2x$ ha pasado al primer miembro como $-2x$ y el término $-3$ ha pasado al segundo como $+3$. En el último paso hemos dividido ambos miembros por $3$.
:::

:::definizione{#equazioni-di-primo-grado titolo="Ecuación de primer grado"}
Una **ecuación de primer grado**, o lineal, se puede reducir a la forma $ax = b$, donde $a$ y $b$ son números. Hay tres casos.

- Si $a \neq 0$ (el símbolo $\neq$ significa «distinto de»), la ecuación tiene una única solución $x = \dfrac{b}{a}$.
- Si $a = 0$ y $b \neq 0$, la ecuación **no tiene solución**, porque $0 \cdot x$ vale $0$ para cualquier $x$.
- Si $a = 0$ y $b = 0$, la ecuación es una **identidad**, es decir, se cumple para todos los números reales.

La ecuación $2(x + 1) = 2x + 5$ se reduce a $2x + 2 = 2x + 5$, es decir, $0 \cdot x = 3$, por lo que no tiene solución. La ecuación $3(x - 2) = 3x - 6$ se reduce a $0 \cdot x = 0$, así que cualquier número real es solución.
:::

:::esempio{titolo="Ecuación con coeficientes fraccionarios"}
Para eliminar los denominadores numéricos multiplicamos ambos miembros por su mínimo común múltiple. En la ecuación $\dfrac{x - 1}{2} - \dfrac{x + 2}{3} = 1$, el mínimo común múltiple de los denominadores es $6$.
$$
\begin{aligned}
3(x - 1) - 2(x + 2) &= 6\\[6pt]
3x - 3 - 2x - 4 &= 6\\[6pt]
x &= 13
\end{aligned}
$$
El signo menos que precede a la segunda fracción afecta a todo el numerador $x + 2$, por lo que el producto $-2(x + 2)$ vale $-2x - 4$. Al sustituir comprobamos que $\dfrac{12}{2} - \dfrac{15}{3} = 6 - 5 = 1$.
:::

## Ecuaciones de segundo grado

:::definizione{#equazioni-di-secondo-grado titolo="Ecuación de segundo grado"}
Una **ecuación de segundo grado** o cuadrática se puede escribir en la forma
$$
ax^2 + bx + c = 0, \qquad a \neq 0.
$$
Los números $a$, $b$ y $c$ son los **coeficientes**. A $c$ también se le llama **término independiente**. La ecuación $3x^2 = 5x + 2$ se escribe $3x^2 - 5x - 2 = 0$, con $a = 3$, $b = -5$ y $c = -2$. Una ecuación de segundo grado tiene a lo sumo dos soluciones reales.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Ecuaciones cuadráticas incompletas"}
Cuando falta uno de los términos, podemos resolver la ecuación sin recurrir a la fórmula general.

- Si $b = 0$, la ecuación no tiene término lineal y adopta la forma $ax^2 + c = 0$. Despejamos $x^2$. Si el número obtenido es positivo, hay dos soluciones opuestas. Si es negativo no hay soluciones reales porque un cuadrado no puede ser negativo.
- Si $c = 0$, la ecuación no tiene término independiente y adopta la forma $ax^2 + bx = 0$. Al sacar factor común $x$ obtenemos $x(ax + b) = 0$. Para que un producto sea cero tiene que anularse al menos un factor, así que las soluciones son $x = 0$ y $x = -\dfrac{b}{a}$.

La ecuación sin término lineal $2x^2 - 50 = 0$ se reduce a $x^2 = 25$, de donde $x = \pm 5$. La expresión $x = \pm 5$ se lee «$x$ igual a más o menos $5$» y representa las dos soluciones $x = 5$ y $x = -5$. La ecuación $x^2 + 9 = 0$ no tiene soluciones reales porque exigiría que $x^2 = -9$. Para la ecuación sin término independiente $4x^2 + 6x = 0$ escribimos
$$
\begin{aligned}
4x^2 + 6x &= 0\\[6pt]
2x(2x + 3) &= 0\\[6pt]
x = 0 \;\vee\; x &= -\frac{3}{2}
\end{aligned}
$$
El símbolo $\vee$ se lee «o».
:::

:::attenzione
Al dividir ambos miembros por $x$ se pierde la solución $x = 0$. La ecuación $x^2 = 5x$ tiene las soluciones $x = 0$ y $x = 5$, pero al dividir por $x$ solo obtenemos $x = 5$. El segundo principio de equivalencia exige que el divisor sea distinto de cero y la incógnita puede valer cero.
:::

:::teorema{#formula-risolutiva titolo="Discriminante y fórmula general"}
Llamamos **discriminante** de la ecuación $ax^2 + bx + c = 0$ al número
$$
\Delta = b^2 - 4ac,
$$
donde $\Delta$ es la letra griega delta mayúscula. El signo del discriminante determina el número de soluciones reales.

- Si $\Delta > 0$, hay dos soluciones reales distintas que se obtienen mediante la **fórmula general** $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$.
- Si $\Delta = 0$, las dos soluciones coinciden en un único valor $x = -\dfrac{b}{2a}$.
- Si $\Delta < 0$, la ecuación no tiene soluciones reales.

Al multiplicar la ecuación por $4a$ y completar el cuadrado obtenemos $(2ax + b)^2 = \Delta$. Como un cuadrado no puede ser negativo, si $\Delta < 0$ ningún número real cumple la igualdad. Si $\Delta \geq 0$, obtenemos $2ax + b = \pm\sqrt{\Delta}$ y de ahí se deduce la fórmula.

Para $3x^2 - 5x - 2 = 0$ calculamos
$$
\begin{aligned}
\Delta &= (-5)^2 - 4 \cdot 3 \cdot (-2)\\[6pt]
&= 25 + 24 = 49\\[6pt]
x &= \frac{5 \pm 7}{6}
\end{aligned}
$$
Las soluciones son $x = \dfrac{12}{6} = 2$ y $x = \dfrac{-2}{6} = -\dfrac{1}{3}$. En la ecuación $4x^2 - 4x + 1 = 0$ se cumple $\Delta = 16 - 16 = 0$ y la única solución es $x = \dfrac{4}{8} = \dfrac{1}{2}$. En la ecuación $x^2 + 2x + 5 = 0$ se cumple $\Delta = 4 - 20 = -16$, de modo que no hay soluciones reales.
:::

:::teorema{#somma-e-prodotto titolo="Suma y producto de las soluciones"}
Si $\Delta \geq 0$, las soluciones $x_1$ y $x_2$ de la ecuación $ax^2 + bx + c = 0$ satisfacen las igualdades
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}.
$$
Al sumar las dos expresiones de la fórmula general, los términos que contienen $\sqrt{\Delta}$ tienen signos opuestos y se anulan. Queda $\dfrac{-2b}{2a} = -\dfrac{b}{a}$.

Si $a = 1$, la ecuación tiene la forma $x^2 - sx + p = 0$, donde $s$ es la suma de las soluciones y $p$ es su producto. Para resolver $x^2 - 7x + 10 = 0$ buscamos dos números de suma $7$ y producto $10$. Esos números son $2$ y $5$, las soluciones de la ecuación.

A partir de las raíces también obtenemos la factorización del trinomio, $ax^2 + bx + c = a(x - x_1)(x - x_2)$, que utilizamos en el capítulo sobre polinomios. Por ejemplo, $3x^2 - 5x - 2 = 3(x - 2)\left(x + \dfrac{1}{3}\right) = (x - 2)(3x + 1)$.
:::

## Ecuaciones reducibles a primer y segundo grado

:::teorema{#annullamento-del-prodotto titolo="Propiedad del producto nulo"}
Un producto es cero si y solo si al menos uno de sus factores es cero. Para dos expresiones $A(x)$ y $B(x)$ se cumple, por tanto,
$$
\begin{aligned}
&A(x) \cdot B(x) = 0\\[6pt]
&\Leftrightarrow\quad A(x) = 0 \;\vee\; B(x) = 0
\end{aligned}
$$
donde la doble flecha $\Leftrightarrow$ se lee «si y solo si». Para resolver la ecuación $(x + 4)(2x - 3) = 0$ igualamos a cero cada factor por separado.
$$
\begin{aligned}
&(x + 4)(2x - 3) = 0\\[6pt]
&\Rightarrow\quad x = -4 \;\vee\; x = \frac{3}{2}
\end{aligned}
$$
La flecha simple $\Rightarrow$ se lee «implica» e indica que de la expresión de la izquierda se deduce la de la derecha.

Esta propiedad permite resolver ecuaciones de grado superior a dos. Pasamos todos los términos al primer miembro, factorizamos el polinomio con los métodos del capítulo sobre polinomios e igualamos a cero cada factor por separado.
$$
\begin{aligned}
x^3 - 4x &= 0\\[6pt]
x(x - 2)(x + 2) &= 0\\[6pt]
x = 0 \;\vee\; x &= \pm 2
\end{aligned}
$$
En la ecuación $x^3 - 3x^2 - x + 3 = 0$ factorizamos el polinomio por agrupación de términos.
$$
\begin{aligned}
x^2(x - 3) - (x - 3) &= 0\\[6pt]
(x - 3)\left(x^2 - 1\right) &= 0\\[6pt]
x = 3 \;\vee\; x &= \pm 1
\end{aligned}
$$
:::

:::attenzione
La propiedad solo se aplica a productos iguales a cero. De la ecuación $x(x - 2) = 8$ no se deduce $x = 8$, pues para $x = 8$ el producto vale $8 \cdot 6 = 48$. La ecuación se puede escribir como $x^2 - 2x - 8 = 0$ y tiene las soluciones $x = 4$ y $x = -2$.
:::

:::definizione{#equazioni-biquadratiche titolo="Ecuación bicuadrada"}
Una **ecuación bicuadrada** tiene la forma $ax^4 + bx^2 + c = 0$, con $a \neq 0$. Solo aparecen $x^4$, $x^2$ y el término independiente. Como $x^4 = \left(x^2\right)^2$, al hacer el cambio $t = x^2$ obtenemos la ecuación de segundo grado $at^2 + bt + c = 0$ en la incógnita $t$. Para cada solución $t$ resolvemos después la ecuación $x^2 = t$, que solo tiene soluciones reales si $t \geq 0$.

Para $x^4 - 5x^2 + 4 = 0$ obtenemos $t^2 - 5t + 4 = 0$, con soluciones $t = 1$ y $t = 4$. De $x^2 = 1$ se deduce $x = \pm 1$ y de $x^2 = 4$ se deduce $x = \pm 2$, así que hay cuatro soluciones. Para $x^4 - 3x^2 - 4 = 0$ obtenemos $t = 4$ y $t = -1$. Descartamos $t = -1$ porque $x^2 = -1$ no tiene soluciones reales y quedan las soluciones $x = \pm 2$.
:::

## Sistemas lineales y problemas

:::definizione{#sistema-lineare titolo="Sistema lineal de dos ecuaciones"}
Un **sistema de ecuaciones** es un conjunto de ecuaciones que deben cumplirse a la vez para los mismos valores de las incógnitas. Escribimos las ecuaciones una debajo de otra y las agrupamos con una llave. El sistema es **lineal** si todas las ecuaciones son de primer grado. Una **solución** de un sistema con incógnitas $x$ y $y$ es un par ordenado de números, escrito $(x; y)$, que satisface todas las ecuaciones.
$$
\begin{cases} x + y = 7\\ x - y = 3 \end{cases}
$$
El par $(5; 2)$ es solución porque $5 + 2 = 7$ y $5 - 2 = 3$.
:::

:::teorema{#sostituzione-e-riduzione titolo="Métodos de sustitución y reducción"}
El **método de sustitución** consiste en despejar una incógnita en una ecuación y sustituir la expresión obtenida en la otra. Así obtenemos una ecuación con una sola incógnita.
$$
\begin{cases} y = 2x - 1\\ 3x + 2y = 12 \end{cases}
$$
Al sustituir $y = 2x - 1$ en la segunda ecuación obtenemos $3x + 2(2x - 1) = 12$, es decir, $7x = 14$ y $x = 2$. De la primera ecuación se deduce $y = 2 \cdot 2 - 1 = 3$, así que la solución es $(2; 3)$.

En el **método de reducción** multiplicamos las ecuaciones por números elegidos de modo que, al sumarlas o restarlas miembro a miembro, se elimine una incógnita. Al sumar cantidades iguales a cantidades iguales, la igualdad se mantiene.
$$
\begin{cases} 2x + 3y = 12\\ 4x - 3y = 6 \end{cases}
$$
Al sumar miembro a miembro se anulan los términos $3y$ y $-3y$ y queda $6x = 18$, es decir, $x = 3$. Al sustituir $x = 3$ en la primera ecuación obtenemos $6 + 3y = 12$. Por tanto, $y = 2$ y la solución es $(3; 2)$.
:::

::grafico{f="4-2*x/3;(4*x-6)/3" xmin=-1.5 xmax=7 ymin=-3 ymax=6 legenda=0 punti="3,2,pieno" segmenti="3,0,3,2;0,2,3,2" etichette="4.6,1.5,2x + 3y = 12;2.2,5.3,4x − 3y = 6;2.85,2.5,P" titolo="Las ecuaciones $2x + 3y = 12$ y $4x - 3y = 6$ representan dos rectas, que se encuentran en el punto $P = (3; 2)$: las coordenadas de $P$ son la solución del sistema"}

:::teorema{#numero-di-soluzioni-di-un-sistema titolo="Sistemas compatibles determinados, indeterminados e incompatibles"}
Un sistema lineal de dos ecuaciones con dos incógnitas es **compatible determinado** si tiene una única solución, **incompatible** si no tiene ninguna y **compatible indeterminado** si tiene infinitas. Para el sistema
$$
\begin{cases} ax + by = c\\ a'x + b'y = c' \end{cases}
$$
con $a'$, $b'$ y $c'$ distintos de cero, los cocientes entre los coeficientes permiten distinguir los tres casos.

| Relación entre los coeficientes | Sistema |
|---|---|
| ${\dfrac{a}{a'} \neq \dfrac{b}{b'}}$ | compatible determinado |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}}$ | incompatible |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}}$ | compatible indeterminado |

El sistema formado por $x + y = 7$ y $x - y = 3$ es compatible determinado porque los cocientes $\dfrac{1}{1}$ y $\dfrac{1}{-1}$ son distintos. El sistema formado por $x + 2y = 3$ y $2x + 4y = 10$ es incompatible. En efecto, al multiplicar la primera ecuación por $2$ obtenemos $2x + 4y = 6$, que contradice $2x + 4y = 10$. El sistema formado por $x + 2y = 3$ y $2x + 4y = 6$ es compatible indeterminado. La segunda ecuación es el doble de la primera y ambas tienen las mismas soluciones, es decir, todos los pares que cumplen $x = 3 - 2y$, como $(3; 0)$ y $(1; 1)$.

En el plano cartesiano, cada ecuación de primer grado en $x$ y $y$ representa una recta, como veremos en el capítulo de geometría analítica. Los tres casos corresponden, respectivamente, a dos rectas que se cortan en un punto, a dos rectas paralelas distintas y a dos rectas coincidentes.
:::

:::esempio{titolo="Problema que se traduce en un sistema"}
Un cine vende entradas de tarifa general a $8$ euros y entradas de tarifa reducida a $5$ euros. Una noche vende $120$ entradas y recauda $810$ euros. Llamamos $x$ al número de entradas de tarifa general y $y$ al de entradas de tarifa reducida. Cada dato del enunciado se traduce en una ecuación.
$$
\begin{cases} x + y = 120\\ 8x + 5y = 810 \end{cases}
$$
De la primera ecuación obtenemos $y = 120 - x$. Al sustituir en la segunda resulta $8x + 5(120 - x) = 810$, es decir, $3x = 210$, de donde $x = 70$ y $y = 50$. Comprobamos que la recaudación es de $8 \cdot 70 + 5 \cdot 50 = 560 + 250 = 810$ euros. En un problema solo podemos aceptar soluciones que tengan sentido en su contexto. En este caso ambos números son enteros positivos.
:::

## Inecuaciones de primer y segundo grado

:::definizione{#disequazioni-e-intervalli titolo="Inecuaciones e intervalos"}
Una **inecuación** es una desigualdad entre dos expresiones en la que aparece una incógnita. Usamos los símbolos $<$ (menor que), $>$ (mayor que), $\leq$ (menor o igual que) y $\geq$ (mayor o igual que). Por lo general hay infinitas soluciones, que forman uno o varios **intervalos** de la recta real.

| Condición | Intervalo | Números del intervalo |
|---|---|---|
| $2 < x \leq 5$ | $(2, 5]$ | los números entre $2$ y $5$, sin incluir $2$ e incluyendo $5$ |
| $x \geq 0$ | $[0, +\infty)$ | los números mayores o iguales a $0$ |
| $x < 1 \;\vee\; x > 3$ | $(-\infty, 1) \cup (3, +\infty)$ | los números menores de $1$ y los números mayores de $3$ |

Un corchete indica que el extremo pertenece al intervalo y un paréntesis indica que queda excluido. Los símbolos $+\infty$ y $-\infty$ se leen «más infinito» y «menos infinito». Indican que el intervalo se prolonga indefinidamente y siempre van con paréntesis porque no representan números reales. El símbolo $\cup$ se lee «unión» y reúne los números de ambos intervalos.
:::

:::teorema{#disequazioni-di-primo-grado titolo="Inecuaciones de primer grado"}
Para las inecuaciones se aplican principios de equivalencia similares a los de las ecuaciones. Hay que tener en cuenta el sentido de la desigualdad.

- Sumar o restar el mismo número a ambos miembros mantiene el sentido de la desigualdad.
- Multiplicar o dividir ambos miembros por un número *positivo* mantiene el sentido de la desigualdad.
- Multiplicar o dividir ambos miembros por un número *negativo* **invierte** el sentido de la desigualdad.

Podemos comprobar la tercera regla con números. Se cumple $2 < 5$ y, al multiplicar ambos miembros por $-1$, obtenemos $-2 > -5$.
$$
\begin{aligned}
3 - 2x &\geq 7\\[6pt]
-2x &\geq 4\\[6pt]
x &\leq -2
\end{aligned}
$$
En el último paso hemos dividido ambos miembros por $-2$ y por eso se ha invertido el sentido de la desigualdad. El conjunto de soluciones es el intervalo $(-\infty, -2]$.
:::

:::teorema{#segno-del-trinomio titolo="Inecuaciones de segundo grado y signo del trinomio"}
Una inecuación de segundo grado se puede escribir en la forma $ax^2 + bx + c > 0$ o en la misma forma con cualquiera de los otros tres signos de desigualdad. La gráfica de $y = ax^2 + bx + c$ es una **parábola**, que estudiamos en el capítulo de geometría analítica y que abre hacia arriba si $a > 0$. Las soluciones de la ecuación asociada $ax^2 + bx + c = 0$ son las abscisas de los puntos de corte de la parábola con el eje $x$. El trinomio es positivo donde la parábola queda por encima del eje $x$ y negativo donde queda por debajo. Si $a > 0$, distinguimos tres casos.

- Si $\Delta > 0$ y las raíces son $x_1 < x_2$, el trinomio es positivo para $x < x_1 \;\vee\; x > x_2$ y negativo para $x_1 < x < x_2$.
- Si $\Delta = 0$ y la única raíz es $x_1$, el trinomio es positivo para todo $x \neq x_1$ y no es negativo para ningún $x$.
- Si $\Delta < 0$, el trinomio es positivo para todo $x$ real.

Si $\Delta > 0$, el trinomio es positivo para los valores **exteriores** al intervalo entre las raíces y negativo para los **interiores**. Con los signos $\geq$ y $\leq$ se incluyen también los valores en los que el trinomio se anula. Si $a < 0$, multiplicamos ambos miembros por $-1$ e invertimos el sentido de la desigualdad.

El trinomio $x^2 - x - 6$ se anula para $x = -2$ y para $x = 3$. Las soluciones de la inecuación $x^2 - x - 6 > 0$ son $x < -2 \;\vee\; x > 3$, mientras que las de $x^2 - x - 6 \leq 0$ son $-2 \leq x \leq 3$.
:::

::grafico{f="x^2-x-6" xmin=-4.5 xmax=5.5 ymin=-7.5 ymax=7.5 punti="-2,0,pieno;3,0,pieno" etichette="-4.2,2.6,y > 0;3.9,2.6,y > 0;0.7,-3.6,y < 0" titolo="La parábola $y = x^2 - x - 6$ se encuentra con el eje $x$ en las abscisas $-2$ y $3$. Queda por encima del eje para $x < -2$ y para $x > 3$, bajo el eje para $-2 < x < 3$"}

:::esempio{titolo="Discriminante nulo o negativo y coeficiente negativo"}
- El trinomio $x^2 - 4x + 4$ es el cuadrado $(x - 2)^2$, que se anula para $x = 2$ y es positivo para cualquier otro $x$. La inecuación $x^2 - 4x + 4 > 0$ se cumple para todo $x \neq 2$, mientras que $x^2 - 4x + 4 \leq 0$ solo se cumple para $x = 2$.
- En el trinomio $x^2 + x + 1$ se cumple $\Delta = 1 - 4 = -3$ y $a > 0$, así que es positivo para todo $x$. La inecuación $x^2 + x + 1 < 0$ no tiene solución.
- La inecuación $-x^2 + 4x - 3 > 0$ equivale a $x^2 - 4x + 3 < 0$. El trinomio $x^2 - 4x + 3$ se anula para $x = 1$ y para $x = 3$, así que las soluciones son $1 < x < 3$.
:::

:::attenzione
La inecuación $x^2 > 9$ no equivale a $x > 3$. El número $-4$ es solución porque $(-4)^2 = 16 > 9$. Al escribir $x^2 - 9 > 0$ y tomar los valores exteriores al intervalo entre las raíces $-3$ y $3$, obtenemos $x < -3 \;\vee\; x > 3$.
:::

:::definizione{#sistemi-di-disequazioni titolo="Sistema de inecuaciones"}
Las soluciones de un **sistema de inecuaciones** son los números que satisfacen todas las inecuaciones a la vez. Resolvemos cada inecuación y tomamos la parte común de los conjuntos de soluciones, llamada **intersección**.
$$
\begin{cases} 2x - 1 > 3\\ x + 4 \geq 3x - 6 \end{cases}
$$
La primera inecuación da $2x > 4$, es decir, $x > 2$. La segunda da $-2x \geq -10$, es decir, $x \leq 5$. Los números que cumplen ambas condiciones forman el intervalo $(2, 5]$.
:::

::grafico{assi=0 uguale=1 poligoni="2,-0.07 5,-0.07 5,0.07 2,0.07" linee="-0.8,0 7.8,0;7.55,0.15 7.8,0 7.55,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;2,1.5 7.6,1.5;-0.6,0.8 5,0.8" punti="2,1.5,vuoto;5,0.8,pieno;2,0,vuoto;5,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;-2.2,1.4,x > 2;-2.2,0.7,x ≤ 5" xmin=-2.5 xmax=8.2 ymin=-0.9 ymax=2 titolo="Las soluciones de $x > 2$ y $x \leq 5$ en la recta real: los números comunes a los dos conjuntos forman el intervalo $(2, 5]$"}

## Ecuaciones e inecuaciones racionales

:::definizione{#equazioni-fratte titolo="Ecuaciones racionales y condiciones de existencia"}
Una ecuación es **racional** si la incógnita aparece en al menos un denominador. Una fracción con denominador cero no está definida, por lo que excluimos los valores de $x$ que anulan algún denominador. Las restricciones que los excluyen se llaman **condiciones de existencia** y se abrevian C. E.

Una vez establecidas las condiciones de existencia, multiplicamos ambos miembros por el denominador común, distinto de cero para los valores admitidos. Resolvemos la ecuación resultante y descartamos las soluciones que incumplen alguna condición.
En la ecuación $\dfrac{x + 4}{x - 2} = 3$ la condición de existencia es $x \neq 2$.
$$
\begin{aligned}
x + 4 &= 3(x - 2)\\[6pt]
x + 4 &= 3x - 6\\[6pt]
x &= 5
\end{aligned}
$$
El valor $x = 5$ cumple la condición y es la solución. En la ecuación $\dfrac{x^2}{x - 3} = \dfrac{9}{x - 3}$ la condición es $x \neq 3$. Al multiplicar por $x - 3$ obtenemos $x^2 = 9$, es decir, $x = \pm 3$. Descartamos $x = 3$ y queda la única solución $x = -3$.
:::

:::teorema{#disequazioni-fratte titolo="Inecuaciones racionales y estudio del signo"}
Para escribir una inecuación racional en la forma $\dfrac{N(x)}{D(x)} > 0$ o con otro signo de desigualdad, pasamos todos los términos al primer miembro y los reunimos en una sola fracción. Una fracción es positiva cuando numerador y denominador tienen el mismo signo y negativa cuando tienen signos opuestos. El **estudio del signo** consta de tres pasos.

1. Hallamos los valores de $x$ para los que el numerador es positivo.
2. Hallamos los valores de $x$ para los que el denominador es positivo.
3. Anotamos los signos en una tabla y determinamos el signo de la fracción en cada intervalo.

Para $\dfrac{x - 1}{x + 2} \geq 0$, el numerador es positivo si $x > 1$ y el denominador es positivo si $x > -2$.

::grafico{assi=0 uguale=1 linee="-4,4 3.7,4;3.5,4.12 3.7,4 3.5,3.88;-2,3.92 -2,4.08;1,3.92 1,4.08;-5.7,1.6 3.7,1.6" segmenti="-2,4,-2,0.4;1,4,1,0.4" punti="1,3.1,pieno;-2,2.2,pieno;1,0.9,pieno;-2,0.9,vuoto" etichette="-2.2,4.3,−2;0.93,4.3,1;-5.6,3,x − 1;-5.6,2.1,x + 2;-5.6,0.8,fracción;-3.2,3,−;-0.6,3,−;2.3,3,+;-3.2,2.1,−;-0.6,2.1,+;2.3,2.1,+;-3.2,0.8,+;-0.6,0.8,−;2.3,0.8,+" xmin=-5.8 xmax=4 ymin=0.2 ymax=4.8 titolo="Esquema de signos de $\dfrac{x - 1}{x + 2}$: las dos primeras líneas muestran los signos de numerador y denominador, la tercera el signo de la fracción, que vale cero para $x = 1$ y no existe para $x = -2$"}

Según la tabla, la fracción es positiva para $x < -2$ y para $x > 1$. Se anula para $x = 1$, que por tanto es solución. El valor $x = -2$ anula el denominador y queda excluido. Las soluciones son $x < -2 \;\vee\; x \geq 1$.

La misma tabla sirve para estudiar el signo de un producto de factores y para resolver inecuaciones de grado superior a dos escritas en forma factorizada.
:::

:::attenzione
En una inecuación racional no podemos eliminar el denominador multiplicando ambos miembros sin estudiar antes su signo. Este depende de $x$ y determina si debemos invertir la desigualdad. Al multiplicar $\dfrac{1}{x} < 1$ por $x$ obtendríamos $x > 1$, pero $x = -1$ también es solución porque $\dfrac{1}{-1} = -1 < 1$. Al pasar todos los términos al primer miembro obtenemos $\dfrac{1 - x}{x} < 0$ y el estudio del signo da las soluciones $x < 0 \;\vee\; x > 1$.
:::

## Ecuaciones e inecuaciones irracionales

:::definizione{#equazioni-irrazionali titolo="Ecuación irracional"}
Una ecuación es **irracional** cuando la incógnita aparece bajo un signo de raíz. En la forma $\sqrt{A(x)} = B(x)$ eliminamos la raíz elevando ambos miembros al cuadrado. La ecuación resultante, $A(x) = B(x)^2$, puede tener soluciones adicionales porque dos números opuestos tienen el mismo cuadrado. Como una raíz cuadrada es no negativa, solo admitimos las soluciones que cumplen $B(x) \geq 0$.
$$
\sqrt{A(x)} = B(x) \;\Leftrightarrow\; \begin{cases} B(x) \geq 0\\ A(x) = B(x)^2 \end{cases}
$$
La condición $A(x) \geq 0$ se cumple automáticamente porque $A(x)$ es igual a un cuadrado. Otra opción es comprobar cada solución sustituyéndola en la ecuación original.

Para $\sqrt{2x + 5} = x + 1$ obtenemos $2x + 5 = x^2 + 2x + 1$, es decir, $x^2 = 4$ y $x = \pm 2$. Para $x = 2$ los dos miembros valen $\sqrt{9} = 3$ y $2 + 1 = 3$, así que $x = 2$ es solución. Para $x = -2$ el primer miembro vale $\sqrt{1} = 1$ y el segundo $-1$, así que descartamos $x = -2$. Una ecuación como $\sqrt{x + 4} = -3$ no tiene solución porque el segundo miembro es negativo.
:::

:::teorema{#disequazioni-irrazionali titolo="Inecuaciones irracionales"}
Elevar al cuadrado conserva el orden entre números no negativos, es decir, de $0 \leq a < b$ se deduce $a^2 < b^2$. Entre números negativos se invierte el orden, como muestran $-3 < -2$ y $9 > 4$. Por eso, antes de elevar al cuadrado ambos miembros de una inecuación irracional debemos determinar su signo.
$$
\sqrt{A(x)} < B(x) \;\Leftrightarrow\; \begin{cases} A(x) \geq 0\\ B(x) > 0\\ A(x) < B(x)^2 \end{cases}
$$
$$
\begin{aligned}
\sqrt{A(x)} > B(x) \;\Leftrightarrow\;\; &\begin{cases} B(x) < 0\\ A(x) \geq 0 \end{cases}\\[6pt]
\vee\;\; &\begin{cases} B(x) \geq 0\\ A(x) > B(x)^2 \end{cases}
\end{aligned}
$$
En la primera equivalencia la raíz existe para $A(x) \geq 0$ y solo puede ser menor que $B(x)$ si $B(x)$ es positivo. En la segunda, cuando $B(x)$ es negativo la inecuación se cumple en todo el dominio de la raíz, ya que una raíz cuadrada no puede ser negativa.

Para $\sqrt{x + 3} < 3$ las condiciones son $x + 3 \geq 0$ y $x + 3 < 9$, así que las soluciones son $-3 \leq x < 6$. Para $\sqrt{x + 2} > x$ el primer sistema da $-2 \leq x < 0$. El segundo exige $x \geq 0$ y $x + 2 > x^2$, es decir, $x^2 - x - 2 < 0$, que se cumple para $-1 < x < 2$, por lo que da $0 \leq x < 2$. Al unir ambos conjuntos obtenemos $-2 \leq x < 2$.
:::

## Ecuaciones e inecuaciones con valor absoluto

:::teorema{#equazioni-con-valore-assoluto titolo="Ecuaciones con valor absoluto"}
El valor absoluto $|a|$ de un número, definido en el capítulo sobre números, es la distancia del punto $a$ al cero en la recta real. Vale $a$ si $a \geq 0$ y $-a$ si $a < 0$. Hay dos números cuyo valor absoluto es $k > 0$, que son $k$ y $-k$. Para una expresión $A(x)$ y un número $k$ distinguimos tres casos.

- Si $k > 0$, la ecuación $|A(x)| = k$ equivale a $A(x) = k \;\vee\; A(x) = -k$.
- Si $k = 0$, la ecuación equivale a $A(x) = 0$.
- Si $k < 0$, la ecuación no tiene solución porque un valor absoluto no puede ser negativo.

Para $|2x - 1| = 5$ resolvemos $2x - 1 = 5$, que da $x = 3$, y $2x - 1 = -5$, que da $x = -2$.

Si el segundo miembro también contiene la incógnita, distinguimos los dos casos de la definición. Solo aceptamos cada solución si cumple la condición de su caso. Para $|x - 2| = 2x - 1$ escribimos
$$
\begin{cases} x \geq 2\\ x - 2 = 2x - 1 \end{cases} \,\vee\, \begin{cases} x < 2\\ 2 - x = 2x - 1 \end{cases}
$$
En el primer sistema la ecuación da $x = -1$, que incumple $x \geq 2$ y se descarta. En el segundo da $3x = 3$, es decir, $x = 1$, que cumple $x < 2$. La única solución es $x = 1$.
:::

:::teorema{#disequazioni-con-valore-assoluto titolo="Inecuaciones con valor absoluto"}
Llamamos $A$ a una expresión que contiene la incógnita. Para un número $k > 0$ se cumplen las equivalencias
$$
\begin{aligned}
|A| < k \;&\Leftrightarrow\; -k < A < k\\[6pt]
|A| > k \;&\Leftrightarrow\; A < -k \;\vee\; A > k
\end{aligned}
$$
En efecto, $|A|$ es la distancia de $A$ al cero. Esta distancia es menor que $k$ para los números comprendidos entre $-k$ y $k$ y mayor que $k$ para los números exteriores al intervalo.

La inecuación $|x - 1| < 3$ equivale a $-3 < x - 1 < 3$. Al sumar $1$ a los tres miembros obtenemos $-2 < x < 4$. Las soluciones son los puntos de la recta que distan menos de $3$ del punto $1$. La inecuación $|x - 1| \geq 3$ tiene las soluciones $x \leq -2 \;\vee\; x \geq 4$.

Si $k$ es negativo, basta con recordar que el valor absoluto es siempre no negativo. La inecuación $|x + 4| > -1$ se cumple para todo $x$ y la inecuación $|x + 4| < -1$ no tiene solución.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.07 4,-0.07 4,0.07 -2,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-2,0,vuoto;4,0,vuoto;1,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;-1.4,0.45,distancia 3;1.7,0.45,distancia 3" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="Las soluciones de $|x - 1| < 3$ son los puntos que se encuentran a menos de $3$ del punto $1$: forman el intervalo $(-2, 4)$, con los extremos excluidos"}

## Métodos rápidos para preguntas de opción múltiple

:::esempio{titolo="Sustitución de las respuestas"}
Si las opciones son números, podemos comprobar cada uno sustituyéndolo en la ecuación. Para la ecuación $\sqrt{x + 12} = x$ y las opciones $x = -3$ y $x = 4$, al sustituir $x = 4$ los dos miembros valen $\sqrt{16} = 4$ y $4$, así que $4$ es solución. Al sustituir $x = -3$ el primer miembro vale $\sqrt{9} = 3$ y el segundo $-3$, así que $-3$ no es solución. En las ecuaciones racionales e irracionales, la sustitución permite comprobar a la vez la igualdad y las condiciones de existencia.
:::

:::esempio{titolo="Valor de prueba en una inecuación"}
Para distinguir dos conjuntos de soluciones distintos buscamos un número que pertenezca a uno solo de ellos. En $\dfrac{x - 5}{x + 1} < 0$ podemos distinguir las respuestas $-1 < x < 5$ y $x < -1 \;\vee\; x > 5$ usando $x = 0$. Para $x = 0$ la fracción vale $\dfrac{-5}{1} = -5$, que es negativo. Por tanto, $x = 0$ es solución y la respuesta correcta entre las dos es $-1 < x < 5$.
:::

:::esempio{titolo="Extremos incluidos y excluidos"}
Si dos respuestas solo difieren en un extremo, basta con sustituir ese extremo. En la inecuación $\dfrac{x - 5}{x + 1} \leq 0$ el valor $x = 5$ anula el numerador y es solución. El valor $x = -1$ anula el denominador y queda excluido. El conjunto de soluciones es $(-1, 5]$.
:::

:::esempio{titolo="Suma y producto en lugar de la fórmula"}
Cuando el coeficiente de $x^2$ es $1$, dos números son soluciones si su suma es $-b$ y su producto es $c$. En $x^2 + 3x - 28 = 0$ los números $4$ y $-7$ suman $-3$ y su producto es $-28$, así que son las soluciones. La pareja $-4$ y $7$ tiene el mismo producto, pero su suma es $3$, por lo que no es la solución.
:::
