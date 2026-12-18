---
titolo: Lógica elemental
sommario: Qué es una proposición, cómo se combinan las proposiciones mediante conectivos, cómo se niegan los enunciados con cuantificadores y cómo se construyen las demostraciones.
---

## Proposiciones

:::definizione{#proposizioni titolo="Proposición"}
Una **proposición** es un enunciado del que tiene sentido preguntarse si es verdadero o falso, y que tiene *exactamente uno* de los dos valores de verdad. Las proposiciones se denotan con letras como $p$, $q$, $r$. Una igualdad entre números y un teorema son ejemplos de proposiciones.

- «$7$ es un número primo»: proposición verdadera.
- «$2 + 2 = 5$»: proposición falsa.
- «$x + 1 = 3$»: enunciado con una variable, que se convierte en proposición cuando se asigna un valor a $x$. Un enunciado de este tipo se llama **predicado** y se denota por $p(x)$; los predicados también se convierten en proposiciones mediante cuantificadores.
:::

:::attenzione
Un predicado en el que la variable no tiene un valor asignado *no* es una proposición. El enunciado «$x^2 > 4$» es verdadero para $x = 3$, porque $9 > 4$, y falso para $x = 1$, porque $1 < 4$; por tanto, tiene un valor de verdad solo después de haber elegido $x$ o después de haber cuantificado la variable. «$100$ es un número grande» tampoco es una proposición, porque el adjetivo *grande* no tiene un significado matemático preciso.
:::

## Conectivos lógicos

Los conectivos construyen nuevas proposiciones a partir de proposiciones dadas; el valor de verdad del resultado depende solo de los valores de verdad de las partes, según las tablas de verdad.

:::definizione{#negazione titolo="Negación"}
La **negación** de $p$, denotada por $\lnot p$ («no $p$»), es la proposición que es verdadera cuando $p$ es falsa y falsa cuando $p$ es verdadera.
$$
\begin{array}{c|c}
p & \lnot p \\
\hline
\text{V} & \text{F} \\
\text{F} & \text{V}
\end{array}
$$
La negación de «$7$ es primo» es «$7$ no es primo». La doble negación devuelve la proposición original: $\lnot(\lnot p)$ tiene la misma tabla de verdad que $p$. La negación aparece en los contraejemplos y en las demostraciones por reducción al absurdo.
:::

:::definizione{#congiunzione-disgiunzione titolo="Conjunción y disyunción"}
La **conjunción** $p \land q$ («$p$ y $q$») es verdadera cuando $p$ y $q$ son *ambas* verdaderas. La **disyunción** $p \lor q$ («$p$ o $q$») es verdadera cuando *al menos una* de $p$ y $q$ es verdadera, incluidos los casos en que lo son ambas.
$$
\begin{array}{c|c|c|c}
p & q & p \land q & p \lor q \\
\hline
\text{V} & \text{V} & \text{V} & \text{V} \\
\text{V} & \text{F} & \text{F} & \text{V} \\
\text{F} & \text{V} & \text{F} & \text{V} \\
\text{F} & \text{F} & \text{F} & \text{F}
\end{array}
$$
Para $x = 2$, la proposición «$x > 0 \land x > 3$» es falsa, porque la segunda parte es falsa; la proposición «$x > 0 \lor x > 3$» es verdadera, porque la primera parte es verdadera.

El **conjunto de verdad** de un predicado $p(x)$ es el conjunto de los valores de $x$ para los que $p(x)$ es verdadero. Por ejemplo, el conjunto de verdad de «$x > 3$» está formado por los números mayores que $3$. En las figuras, $P$ y $Q$ son los conjuntos de verdad de $p(x)$ y $q(x)$.

::venn{zone="ab" nomi="P,Q" universo=1 titolo="$P$ y $Q$ son los conjuntos de verdad de $p(x)$ y $q(x)$: $p \land q$ es verdadera en la intersección $P \cap Q$"}

::venn{zone="a,ab,b" nomi="P,Q" universo=1 titolo="$p \lor q$ es verdadera en la unión $P \cup Q$, incluida la parte común a los dos conjuntos"}

:::

:::osservazione
En matemáticas, la «o» es **inclusiva**: $p \lor q$ es verdadera también cuando $p$ y $q$ son verdaderas a la vez. El enunciado «$6$ es par o $6$ es divisible entre $3$» es verdadero, y ambas partes son verdaderas.
:::

:::esempio{titolo="Tabla de verdad de una proposición compuesta"}
La tabla de verdad de $(p \lor q) \land \lnot p$ se construye columna por columna: primero se calculan $p \lor q$ y $\lnot p$, y después su conjunción.
$$
\begin{array}{c|c|c|c|c}
p & q & p \lor q & \lnot p & (p \lor q) \land \lnot p \\
\hline
\text{V} & \text{V} & \text{V} & \text{F} & \text{F} \\
\text{V} & \text{F} & \text{V} & \text{F} & \text{F} \\
\text{F} & \text{V} & \text{V} & \text{V} & \text{V} \\
\text{F} & \text{F} & \text{F} & \text{V} & \text{F}
\end{array}
$$
La proposición es verdadera solo en la tercera fila, es decir, cuando $p$ es falsa y $q$ es verdadera; por tanto, tiene la misma tabla de verdad que $\lnot p \land q$. En esta equivalencia se basa el razonamiento por eliminación: si «$p$ o $q$» es verdadera y $p$ es falsa, entonces $q$ es verdadera. Por ejemplo, de «$x = 1$ o $x = 4$» y de $x \neq 1$ se deduce que $x = 4$.
:::

::::teorema{#leggi-di-de-morgan titolo="Leyes de De Morgan"}
$$
\lnot (p \land q) \equiv \lnot p \lor \lnot q,
\qquad
\lnot (p \lor q) \equiv \lnot p \land \lnot q .
$$
El símbolo $\equiv$ indica que las dos proposiciones tienen la **misma tabla de verdad**. La negación intercambia «y» con «o» y niega cada una de las partes. Estas leyes se usan siempre que se niega una condición compuesta, por ejemplo, un par de desigualdades; se verifican comparando las tablas de verdad fila por fila.

::venn{zone="a,b,u" nomi="P,Q" titolo="$\lnot(p \land q)$ es verdadera en el complementario de $P \cap Q$, es decir, fuera de $P$ o fuera de $Q$: es el conjunto de verdad de $\lnot p \lor \lnot q$"}

::venn{zone="u" nomi="P,Q" titolo="$\lnot(p \lor q)$ es verdadera en el complementario de $P \cup Q$, es decir, fuera de $P$ y fuera de $Q$: es el conjunto de verdad de $\lnot p \land \lnot q$"}

:::dimostrazione
Se comparan las tablas de verdad fila por fila. Para la primera ley:
$$
\begin{array}{c|c|c|c|c|c|c}
p & q & p \land q & \lnot (p \land q) & \lnot p & \lnot q & \lnot p \lor \lnot q \\
\hline
\text{V} & \text{V} & \text{V} & \text{F} & \text{F} & \text{F} & \text{F} \\
\text{V} & \text{F} & \text{F} & \text{V} & \text{F} & \text{V} & \text{V} \\
\text{F} & \text{V} & \text{F} & \text{V} & \text{V} & \text{F} & \text{V} \\
\text{F} & \text{F} & \text{F} & \text{V} & \text{V} & \text{V} & \text{V}
\end{array}
$$
La columna de $\lnot (p \land q)$ y la de $\lnot p \lor \lnot q$ coinciden en las cuatro filas; por tanto, las dos proposiciones son equivalentes.

La segunda ley se deduce de la primera aplicada a las proposiciones $\lnot p$ y $\lnot q$. Se obtiene $\lnot (\lnot p \land \lnot q) \equiv \lnot \lnot p \lor \lnot \lnot q$ y, puesto que la doble negación devuelve la proposición original, $\lnot (\lnot p \land \lnot q) \equiv p \lor q$. Negando ambos miembros se obtiene $\lnot p \land \lnot q \equiv \lnot (p \lor q)$.
:::

::::

:::esempio{titolo="Negación de una conjunción"}
La negación de «$x > 0$ y $x < 5$» es «$x \leq 0$ o $x \geq 5$». Por las **leyes de De Morgan**, la negación de una conjunción es la disyunción de las dos negaciones; puesto que negar $x > 0$ significa afirmar $x \leq 0$ y negar $x < 5$ significa afirmar $x \geq 5$, se obtiene $x \leq 0 \lor x \geq 5$.
:::

:::esempio{titolo="Negación de una disyunción"}
La negación de «$x < -1$ o $x > 1$» es «$x \geq -1$ y $x \leq 1$», es decir, $-1 \leq x \leq 1$. Por la segunda **ley de De Morgan**, la negación de una disyunción es la conjunción de las dos negaciones. La disyunción $x < -1 \lor x > 1$ describe las soluciones de la inecuación $x^2 > 1$; por tanto, su negación describe las soluciones de $x^2 \leq 1$.

::grafico{f="x^2;1" xmin=-3 xmax=3 ymin=-1 ymax=6 area="1;x^2;-1;1" punti="-1,1,pieno;1,1,pieno" legenda="y = x^2;y = 1" titolo="Para $-1 \leq x \leq 1$ la gráfica de $y = x^2$ queda por debajo de la recta $y = 1$ o la toca, y estos valores forman el conjunto de verdad de la negación de $x < -1 \lor x > 1$"}

:::

:::attenzione
La negación de «$x > 0$ y $x < 5$» *no* es «$x \leq 0$ y $x \geq 5$». Una proposición y su negación tienen siempre valores de verdad opuestos, es decir, cuando una es falsa la otra es verdadera. Para $x = 7$ esto no ocurre.

- «$x > 0$ y $x < 5$» es falsa, porque $7 < 5$ es falsa.
- «$x \leq 0$ y $x \geq 5$» es falsa, porque $7 \leq 0$ es falsa.

Las dos proposiciones son ambas falsas, así que la segunda no es la negación de la primera. La negación correcta es «$x \leq 0$ o $x \geq 5$», que para $x = 7$ es **verdadera**, porque $7 \geq 5$ es verdadera.
:::

## Implicación

:::definizione{#implicazione titolo="Implicación"}
La **implicación** $p \Rightarrow q$ («si $p$, entonces $q$») tiene $p$ como **hipótesis** y $q$ como **tesis**, y es falsa en *un solo caso*: $p$ verdadera y $q$ falsa.
$$
\begin{array}{c|c|c}
p & q & p \Rightarrow q \\
\hline
\text{V} & \text{V} & \text{V} \\
\text{V} & \text{F} & \text{F} \\
\text{F} & \text{V} & \text{V} \\
\text{F} & \text{F} & \text{V}
\end{array}
$$
Cuando $p$ es falsa, la implicación es **verdadera** sea cual sea $q$, porque la implicación afirma algo *solo* en los casos en que la hipótesis es verdadera. Por ejemplo, «si $x > 3$, entonces $x > 1$» es verdadera para todo $x$ real; para $x = 0$ la hipótesis es falsa y la implicación sigue siendo verdadera. Todo teorema tiene esta forma; por tanto, la tabla de verdad de la implicación rige el uso de los teoremas.

::venn{tipo="incluso" zone="ab" nomi="Q,P" universo=1 titolo="$p(x) \Rightarrow q(x)$ verdadera para todo $x$: el conjunto de verdad $P$ de la hipótesis está contenido en el conjunto de verdad $Q$ de la tesis"}

:::

::::teorema{#negazione-dell-implicazione titolo="Negación de una implicación"}
$$
\lnot (p \Rightarrow q) \equiv p \land \lnot q .
$$
La implicación es falsa solo cuando la hipótesis es verdadera y la tesis es falsa; por tanto, negarla significa afirmar exactamente este caso: la negación de una implicación es una **conjunción**. Para mostrar que «si $x > 1$, entonces $x^2 > 4$» es falsa, se presenta un valor con $x > 1$ y $x^2 \leq 4$, por ejemplo, $x = \dfrac{3}{2}$, para el que $x^2 = \dfrac{9}{4} \leq 4$.

:::dimostrazione
Se comparan las tablas de verdad de las dos proposiciones.
$$
\begin{array}{c|c|c|c|c|c}
p & q & p \Rightarrow q & \lnot (p \Rightarrow q) & \lnot q & p \land \lnot q \\
\hline
\text{V} & \text{V} & \text{V} & \text{F} & \text{F} & \text{F} \\
\text{V} & \text{F} & \text{F} & \text{V} & \text{V} & \text{V} \\
\text{F} & \text{V} & \text{V} & \text{F} & \text{F} & \text{F} \\
\text{F} & \text{F} & \text{V} & \text{F} & \text{V} & \text{F}
\end{array}
$$
La columna de $\lnot (p \Rightarrow q)$ se obtiene invirtiendo la de la implicación, y es verdadera solo en la segunda fila. La proposición $p \land \lnot q$ también es verdadera solo en la segunda fila, porque es la única fila en la que $p$ es verdadera y $q$ es falsa. Las dos columnas coinciden; por tanto, las dos proposiciones son equivalentes.
:::

::::

:::osservazione
De la misma tabla se deduce que $p \Rightarrow q \equiv \lnot p \lor q$, porque ambas proposiciones son falsas solo cuando $p$ es verdadera y $q$ es falsa. Aplicando la segunda ley de De Morgan a $\lnot p \lor q$ se vuelve a obtener la negación de la implicación: $\lnot (\lnot p \lor q) \equiv \lnot \lnot p \land \lnot q \equiv p \land \lnot q$. Por ejemplo, «si $x > 3$, entonces $x > 1$» equivale a «$x \leq 3$ o $x > 1$», que es verdadera para todo $x$ real.
:::

:::definizione{#inversa-contronominale titolo="Recíproca y contrarrecíproca"}
Dada la implicación $p \Rightarrow q$:

- la **recíproca** es $q \Rightarrow p$ (se intercambian hipótesis y tesis);
- la **contrarrecíproca** es $\lnot q \Rightarrow \lnot p$ (se intercambian hipótesis y tesis y se niegan ambas).

La contrarrecíproca es **equivalente** a la implicación original: $p \Rightarrow q \equiv \lnot q \Rightarrow \lnot p$, porque las dos tablas de verdad coinciden. En cambio, la recíproca tiene una tabla de verdad *distinta*; por tanto, puede ser falsa aunque la implicación sea verdadera. La demostración por contrarrecíproco se basa en la equivalencia con la contrarrecíproca.
:::

:::esempio
Implicación: «si $n$ es múltiplo de $4$, entonces $n$ es par», verdadera. Contrarrecíproca: «si $n$ es impar, entonces $n$ no es múltiplo de $4$», verdadera, como garantiza la equivalencia. Recíproca: «si $n$ es par, entonces $n$ es múltiplo de $4$», **falsa**, porque $n = 6$ es par y $6 = 4 \cdot 1 + 2$ tiene resto $2$ en la división entre $4$.

::venn{tipo="incluso" nomi="Pares,M" zone="ab" elementi="a:2,6,10;ab:4,8,12;u:1,3,5" titolo="El conjunto $M$ de los múltiplos de $4$ está contenido en el conjunto de los números pares: un número impar queda fuera de los pares y, por tanto, fuera de los múltiplos de $4$, mientras que $2$, $6$, $10$ son pares y no son múltiplos de $4$"}

:::

:::attenzione
De $p \Rightarrow q$ verdadera y $q$ verdadera *no* se deduce que $p$ sea verdadera. La implicación «si $x > 2$, entonces $x^2 > 4$» es verdadera; para $x = -3$ la tesis $x^2 > 4$ es verdadera y la hipótesis $x > 2$ es falsa.
:::

:::attenzione
La proposición $\lnot p \Rightarrow \lnot q$, que niega hipótesis y tesis *sin* intercambiarlas, *no* es equivalente a $p \Rightarrow q$. La implicación «si $n$ es múltiplo de $4$, entonces $n$ es par» es verdadera, mientras que «si $n$ no es múltiplo de $4$, entonces $n$ es impar» es falsa, porque $n = 6$ no es múltiplo de $4$ y es par. La proposición $\lnot p \Rightarrow \lnot q$ es la contrarrecíproca de la recíproca $q \Rightarrow p$; por tanto, tiene la misma tabla de verdad que la recíproca.
:::

## Condición necesaria y suficiente

:::definizione{#necessaria-sufficiente titolo="Condición necesaria y condición suficiente"}
Si la implicación $p \Rightarrow q$ es verdadera:

- $p$ es **condición suficiente** para $q$: la verdad de $p$ *basta* para garantizar la verdad de $q$;
- $q$ es **condición necesaria** para $p$: si $q$ es falsa, entonces $p$ también es falsa, por la contrarrecíproca $\lnot q \Rightarrow \lnot p$; por tanto, $p$ puede ser verdadera *solo si* $q$ es verdadera.

Si se cumplen tanto $p \Rightarrow q$ como $q \Rightarrow p$, se escribe $p \Leftrightarrow q$ («$p$ si y solo si $q$») y cada una de las dos es **condición necesaria y suficiente** para la otra. En los teoremas, la hipótesis es condición suficiente para la tesis; reconocer qué sentido de la implicación se ha demostrado permite usar el teorema en el sentido correcto.
:::

:::esempio
Para un número natural $n$, «ser múltiplo de $4$» es condición *suficiente* para «ser par», porque todo múltiplo de $4$ es par; en consecuencia, «ser par» es condición *necesaria* para «ser múltiplo de $4$». En cambio, la condición «ser par» no es suficiente para «ser múltiplo de $4$», porque $n = 6$ es par y tiene resto $2$ en la división entre $4$. En los números reales se cumple $x = 2 \Leftrightarrow x^3 = 8$, porque el cubo toma cada valor una sola vez; por tanto, cada igualdad es condición necesaria y suficiente para la otra.
:::

:::esempio{titolo="Condiciones con una desigualdad"}
Para $x$ real se comparan «$x^2 < 4$» y «$x < 2$». La inecuación $x^2 < 4$ tiene las soluciones $-2 < x < 2$, y cada uno de estos valores satisface $x < 2$; por tanto, la implicación $x^2 < 4 \Rightarrow x < 2$ es verdadera. La implicación opuesta es falsa, porque $x = -3$ satisface $x < 2$ y para este valor $x^2 = 9 \geq 4$. Por tanto, «$x^2 < 4$» es condición **suficiente y no necesaria** para «$x < 2$», y «$x < 2$» es condición **necesaria y no suficiente** para «$x^2 < 4$».

::grafico{f="x^2;4" xmin=-4 xmax=4 ymin=-1 ymax=10 area="4;x^2;-2;2" punti="-2,4,pieno;2,4,pieno;-3,9,pieno" segmenti="-3,0,-3,9" legenda="y = x^2;y = 4" titolo="Para $-2 < x < 2$ la gráfica de $y = x^2$ queda por debajo de la recta $y = 4$; el valor $x = -3$ satisface $x < 2$ y tiene $x^2 = 9$"}

:::

:::osservazione
La expresión «$p$ solo si $q$» significa $p \Rightarrow q$, es decir, afirma que $q$ es condición necesaria para $p$. La frase «un entero es múltiplo de $6$ solo si es par» es verdadera, porque $6k = 2 \cdot 3k$; la frase «un entero es par solo si es múltiplo de $6$» es falsa, porque $4$ es par y no es múltiplo de $6$. En «$p$ si y solo si $q$», la parte «si $q$» expresa la implicación $q \Rightarrow p$ y la parte «solo si $q$» expresa la implicación $p \Rightarrow q$.
:::

## Cuantificadores

:::definizione{#quantificatori titolo="Cuantificador universal y existencial"}
Un predicado $p(x)$ se convierte en proposición cuando se cuantifica la variable:

- $\forall x \in A : p(x)$ («para todo $x$ de $A$ se cumple $p(x)$») es verdadera cuando $p(x)$ es verdadero para *todos* los elementos de $A$;
- $\exists x \in A : p(x)$ («existe al menos un $x$ de $A$ para el que se cumple $p(x)$») es verdadera cuando $p(x)$ es verdadero para *al menos un* elemento de $A$.

El símbolo $\in$ se lee «pertenece a», y $A$ es el conjunto de los valores que puede tomar la variable $x$; $\mathbb{R}$ denota el conjunto de los números reales y $\mathbb{N}$ el conjunto de los números naturales $0, 1, 2, \dots$

Para demostrar una proposición universal se necesita un razonamiento válido para cada elemento, y basta un solo **contraejemplo** para refutarla; para demostrar una proposición existencial basta presentar un elemento que satisfaga el predicado.
:::

:::esempio
«$\forall x \in \mathbb{R} : x^2 \geq 0$» es **verdadera**, porque el cuadrado de todo número real es mayor o igual que cero. «$\forall x \in \mathbb{R} : x^2 > 0$» es **falsa**, porque para $x = 0$ se tiene $x^2 = 0$; por tanto, $x = 0$ es un contraejemplo. «$\exists x \in \mathbb{R} : x^2 = 2$» es verdadera, porque $x = \sqrt{2}$ satisface la igualdad.

::grafico{f="x^2;2" xmin=-3 xmax=3 ymin=-1 ymax=5 punti="0,0,pieno;1.4142,2,pieno;-1.4142,2,pieno" etichette="0.2,-0.6,x = 0;1.6,1.5,x = √2;-2.35,1.5,x = −√2" titolo="$y = x^2$ queda por encima del eje $x$ en todos los puntos distintos de $x = 0$, que es el contraejemplo para $x^2 > 0$; la recta $y = 2$ corta la gráfica en $x = \sqrt{2}$ y en $x = -\sqrt{2}$"}

:::

:::esempio{titolo="El papel del conjunto"}
Con $A = \{1, 2, 3, 4\}$ la proposición «$\forall x \in A : x^2 \leq 16$» es verdadera, porque los cuadrados de los elementos de $A$ son $1$, $4$, $9$, $16$ y todos son menores o iguales que $16$. La proposición «$\exists x \in A : x^2 = 8$» es falsa, porque ninguno de los cuatro cuadrados es igual a $8$; en cambio, «$\exists x \in \mathbb{R} : x^2 = 8$» es verdadera, porque $x = 2\sqrt{2}$ satisface $x^2 = 4 \cdot 2 = 8$. Por tanto, el conjunto en el que varía la variable forma parte de la proposición, y cambiar el conjunto puede cambiar el valor de verdad.
:::

:::teorema{#negazione-dei-quantificatori titolo="Negación de los cuantificadores"}
$$
\lnot \bigl( \forall x \in A : p(x) \bigr) \equiv \exists x \in A : \lnot p(x),
\qquad
\lnot \bigl( \exists x \in A : p(x) \bigr) \equiv \forall x \in A : \lnot p(x) .
$$
La negación **intercambia** $\forall$ con $\exists$ y **niega el predicado**. Con varios cuantificadores se procede de fuera hacia dentro, intercambiándolos uno a uno, y al final se niega el predicado. Esta regla se necesita en todo el Análisis, porque las definiciones de límite contienen cadenas de cuantificadores y su negación es el primer paso de muchas verificaciones y demostraciones.
:::

:::attenzione
La negación de una proposición universal cambia el cuantificador además del predicado. La proposición «$\forall x \in \mathbb{R} : x^2 > 0$» es falsa, porque para $x = 0$ se tiene $x^2 = 0$. Su negación es «$\exists x \in \mathbb{R} : x^2 \leq 0$», que es verdadera precisamente para $x = 0$. Si se niega solo el predicado, se obtiene en cambio «$\forall x \in \mathbb{R} : x^2 \leq 0$», que es falsa, porque para $x = 1$ se tiene $x^2 = 1 > 0$. Esta proposición y la original son ambas falsas, así que *no* son una la negación de la otra, porque una proposición y su negación tienen siempre valores de verdad opuestos.
:::

:::esempio{titolo="Negación con dos cuantificadores"}
La proposición «$\forall x \in \mathbb{R} \ \exists y \in \mathbb{R} : y > x$» es verdadera, porque para todo $x$ el número $y = x + 1$ satisface $y > x$. Su negación es «$\exists x \in \mathbb{R} \ \forall y \in \mathbb{R} : y \leq x$», que afirma la existencia de un número real mayor o igual que todo número real; puesto que es la negación de una proposición verdadera, es **falsa**.
:::

:::osservazione
El *orden* de los cuantificadores **cambia el significado**. «$\forall x \ \exists y : y > x$» es verdadera en los reales, porque $y$ puede depender de $x$; «$\exists y \ \forall x : y > x$» es falsa, porque exige un único $y$ mayor que todos los $x$, incluido el propio $y$.
:::

## Técnicas de demostración

Las tres técnicas siguientes demuestran una implicación $p \Rightarrow q$ de maneras distintas.

:::definizione{#dimostrazione-diretta titolo="Demostración directa"}
Se supone verdadera la hipótesis $p$ y, mediante una **cadena de deducciones**, se llega a la tesis $q$. Esta es la estructura de la mayoría de las demostraciones y de todo ejercicio resuelto: cada paso es una pequeña deducción a partir de lo que ya se ha establecido.
:::

:::esempio{titolo="La suma de dos números pares es par"}
Por hipótesis $m$ y $n$ son pares; por tanto, $m = 2a$ y $n = 2b$ con $a$ y $b$ enteros. Entonces
$$
m + n = 2a + 2b = 2(a + b) .
$$
La suma es el doble del entero $a + b$; por tanto, es **par**.
:::

:::attenzione
Una proposición universal *no* se demuestra comprobando un número finito de casos. El número $n^2 + n + 41$ es primo para todo $n$ natural desde $0$ hasta $39$; sin embargo, para $n = 40$ se tiene
$$
40^2 + 40 + 41 = 40 \cdot (40 + 1) + 41 = 41 \cdot 40 + 41 = 41^2 = 1681 ,
$$
que no es primo. Por tanto, la proposición «$\forall n \in \mathbb{N} : n^2 + n + 41$ es primo» es falsa y $n = 40$ es un **contraejemplo**.
:::

:::definizione{#dimostrazione-per-contronominale titolo="Demostración por contrarrecíproco"}
Para demostrar $p \Rightarrow q$ se demuestra la **contrarrecíproca** $\lnot q \Rightarrow \lnot p$, que es una proposición **equivalente**. Conviene cuando la negación de la tesis es más fácil de manejar que la hipótesis, como en los enunciados sobre números pares e impares.
:::

:::esempio{titolo="Si n² es par, entonces n es par"}
La contrarrecíproca es: si $n$ es impar, entonces $n^2$ es impar. Por hipótesis $n = 2a + 1$ con $a$ entero; por tanto,
$$
n^2 = 4a^2 + 4a + 1 = 2(2a^2 + 2a) + 1 ,
$$
que es un número impar. La contrarrecíproca es verdadera; por tanto, la implicación original también es **verdadera**.
:::

:::definizione{#dimostrazione-per-assurdo titolo="Demostración por reducción al absurdo"}
Se supone que la tesis es *falsa* y, deduciendo correctamente, se llega a una **contradicción**, es decir, a una proposición falsa o a la negación de la hipótesis. Puesto que de premisas verdaderas solo se siguen conclusiones verdaderas, la suposición era falsa; por tanto, la tesis es **verdadera**. Para demostrar $p \Rightarrow q$ por reducción al absurdo se supone $p \land \lnot q$, que es la negación de la implicación.
:::

:::esempio{titolo="La raíz cuadrada de 2 es irracional"}
Se supone, **por reducción al absurdo**, que $\sqrt{2}$ es racional, es decir, que $\sqrt{2} = \dfrac{m}{n}$ con $m$ y $n$ enteros positivos sin factores comunes. Elevando al cuadrado se obtiene $m^2 = 2n^2$; por tanto, $m^2$ es par. Puesto que el cuadrado de un número impar es impar, $m$ es par, es decir, $m = 2k$ con $k$ entero. Sustituyendo se obtiene $4k^2 = 2n^2$, es decir, $n^2 = 2k^2$; por tanto, por el mismo razonamiento, $n$ también es par. Entonces $m$ y $n$ tienen el factor común $2$, en contra de la elección hecha al principio. La suposición lleva a una contradicción; por tanto, $\sqrt{2}$ es **irracional**.
:::
