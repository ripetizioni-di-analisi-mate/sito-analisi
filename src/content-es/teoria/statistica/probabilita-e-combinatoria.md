---
titolo: "Probabilidad y combinatoria"
sommario: "De los sucesos y los axiomas de la probabilidad a los recuentos con restricciones y las extracciones de una población finita."
---

En este capítulo veremos cómo calcular la probabilidad de un resultado antes de observarlo cuando hay un número finito de resultados posibles. Por ejemplo, de un lote de ocho piezas, tres de ellas defectuosas, se eligen tres al azar. Con los métodos de este capítulo se obtiene que la probabilidad de encontrar exactamente una pieza defectuosa entre las tres es $\dfrac{15}{28}$, aproximadamente $0{,}54$, y que la probabilidad de encontrar al menos una es $\dfrac{23}{28}$, aproximadamente $0{,}82$.

Se enumeran los resultados posibles, se asigna a cada uno una probabilidad y se suman las probabilidades de los resultados que interesan. Cuando todos los resultados tienen la misma probabilidad, la probabilidad de un suceso es el número de casos favorables dividido por el número de casos posibles. Así, el problema se reduce a contar. Hay $56$ muestras de tres piezas extraídas de un conjunto de ocho, mientras que las muestras de diez piezas extraídas de un conjunto de cien son unos diecisiete billones. Por eso, la segunda mitad del capítulo presenta la combinatoria, es decir, las fórmulas que permiten obtener estos números sin enumerar los casos.

En los capítulos 1 y 2 se resumen datos ya recogidos, por ejemplo, mediante la frecuencia relativa. La probabilidad, en cambio, se asigna antes de observar el resultado. Con este capítulo comienza la parte del curso dedicada a la probabilidad, que abarca los capítulos 3 a 7 y permite medir el error que se comete al pasar de la muestra a toda la población. Aquí se calculan las probabilidades de la muestra aleatoria simple del capítulo 1, extraída sin reemplazamiento. En el capítulo 4 se estudia cómo cambia una probabilidad cuando ya se conoce parte del resultado y se introduce la independencia. En el capítulo 5 se utilizan los recuentos de este capítulo para construir las distribuciones binomial e hipergeométrica, que volverán a aparecer al estudiar la inferencia estadística en los capítulos 8 a 12.

## Resultados, sucesos y operaciones

:::definizione{#eventi titolo="Espacio muestral y sucesos"}
Se lanza dos veces una moneda y se registra el resultado de cada lanzamiento, usando $T$ para cara y $C$ para cruz. Antes de los lanzamientos se sabe que saldrá una de las cuatro secuencias $(T,T)$, $(T,C)$, $(C,T)$ y $(C,C)$, pero se desconoce cuál. Un experimento del que se conocen los resultados posibles, pero se desconoce cuál se obtendrá, se llama **experimento aleatorio**. También son experimentos aleatorios el lanzamiento de un dado y la extracción de una pieza de un lote para inspeccionarla.

Cada posible desenlace del experimento recibe el nombre de resultado o resultado elemental y se denota por $\omega$, que se lee «omega». El conjunto de todos los resultados se llama **espacio muestral** y se denota por $\Omega$, que se lee «omega mayúscula». En los dos lanzamientos de la moneda se tiene

$$
\Omega=\{(T,T),(T,C),(C,T),(C,C)\}.
$$

El resultado $(T,C)$ indica que sale cara en el primer lanzamiento y cruz en el segundo, por lo que es distinto del resultado $(C,T)$.

Una pregunta sobre el resultado, como «¿ha salido exactamente una cara?», permite identificar los resultados para los que la respuesta es afirmativa. Un subconjunto $A$ del espacio muestral, es decir, un conjunto $A\subseteq\Omega$, se llama **suceso**. En este capítulo, el espacio muestral siempre es finito y cada uno de sus subconjuntos es un suceso. El suceso «exactamente una cara» es

$$
A=\{(T,C),(C,T)\}.
$$

Se dice que el suceso $A$ ocurre cuando el resultado observado pertenece a $A$. Con el resultado $(T,C)$ ocurre el suceso $A$ y con el resultado $(C,C)$ no ocurre.
:::

:::definizione{#operazioni-eventi titolo="Unión, intersección y diferencia"}
Las operaciones entre conjuntos permiten obtener nuevos sucesos. Sean $A$ y $B$ sucesos definidos en el mismo espacio muestral.

- La intersección $A\cap B$ reúne los resultados comunes a los dos sucesos, por lo que corresponde a «ocurren tanto $A$ como $B$».
- La unión $A\cup B$ reúne los resultados que pertenecen al menos a uno de los dos sucesos, por lo que corresponde a «ocurre $A$ o $B$, o ambos».
- La diferencia $A\setminus B$ reúne los resultados de $A$ que no pertenecen a $B$, por lo que corresponde a «ocurre $A$ y no ocurre $B$».
- El complementario $A^c=\Omega\setminus A$ reúne todos los resultados para los que no ocurre $A$.

El símbolo $\varnothing$ denota el conjunto vacío. Como suceso se llama suceso imposible porque no contiene ningún resultado y, por tanto, nunca ocurre. El suceso $\Omega$ siempre ocurre y se llama suceso seguro.

Los sucesos $A$ y $B$ son **incompatibles** cuando $A\cap B=\varnothing$, es decir, cuando no pueden ocurrir a la vez. Al lanzar un dado, los sucesos «sale $1$» y «sale un número par» son incompatibles. Dos sucesos incompatibles también se llaman disjuntos, como los conjuntos que no tienen elementos en común. Varios sucesos $A_1,\ldots,A_m$ son incompatibles dos a dos cuando cada par de sucesos distintos es incompatible, de modo que ningún resultado pertenece a dos de ellos.

El símbolo $A\subseteq B$ indica que todo resultado de $A$ pertenece a $B$, de modo que si ocurre $A$, también ocurre $B$.
:::

:::esempio{titolo="Sucesos al lanzar un dado"}
Al lanzar un dado de seis caras, sean $A=\{2,4,6\}$ el suceso «sale un número par» y $B=\{4,5,6\}$ el suceso «sale al menos $4$». El resultado $6$ cumple ambas condiciones, el resultado $5$ solo la segunda y el resultado $2$ solo la primera, mientras que $1$ y $3$ quedan fuera de ambos sucesos.

$$
A\cap B=\{4,6\},\qquad A\cup B=\{2,4,5,6\}.
$$

Del mismo modo, se tiene $A\setminus B=\{2\}$, $B\setminus A=\{5\}$ y $A^c=\{1,3,5\}$, que es el suceso «sale un número impar».

El diagrama destaca los resultados que satisfacen ambas condiciones. La unión también incluye las dos regiones laterales.

::venn{zone="ab" nomi="A,B" elementi="a:2;ab:4,6;b:5;u:1,3" universo=1 ambiente="Ω" titolo="Número par y mayor o igual que cuatro"}

:::

:::osservazione
Un mismo experimento se puede describir mediante distintos espacios muestrales. En tres lanzamientos de una moneda se pueden registrar las secuencias de resultados, que son las ocho siguientes.

$$
TTT,\quad TTC,\quad TCT,\quad CTT,\quad TCC,\quad CTC,\quad CCT,\quad CCC.
$$

También se puede registrar únicamente el número de caras, en cuyo caso el espacio muestral es $\{0,1,2,3\}$. Este segundo espacio no indica en qué lanzamiento ha salido cara.

Una moneda se dice equilibrada cuando cara y cruz tienen la misma probabilidad, $\dfrac12$. Del mismo modo, un dado es equilibrado cuando cada una de las seis caras tiene probabilidad $\dfrac16$. Varios lanzamientos se dicen independientes cuando el resultado de uno de ellos no modifica las probabilidades de los resultados de los demás. La definición precisa de independencia se presenta en el capítulo 4. En este capítulo se utiliza una sola consecuencia. En lanzamientos independientes de monedas o dados equilibrados, todas las secuencias de resultados tienen la misma probabilidad, es decir, son equiprobables. Lo mismo ocurre en cualquier serie de ensayos independientes en la que todos los resultados de cada ensayo tienen la misma probabilidad.

Por tanto, en tres lanzamientos independientes de una moneda equilibrada, cada una de las ocho secuencias tiene probabilidad $\dfrac18$. Al número de caras $1$ le corresponden las tres secuencias $TCC$, $CTC$ y $CCT$, y al número $2$, las tres secuencias $TTC$, $TCT$ y $CTT$. En cambio, a $0$ y a $3$ les corresponde una sola secuencia a cada uno. Por tanto, las probabilidades de obtener $0,1,2,3$ caras son $\dfrac{1}{8}$, $\dfrac{3}{8}$, $\dfrac{3}{8}$ y $\dfrac{1}{8}$, respectivamente.

Así, en el espacio $\{0,1,2,3\}$ los cuatro resultados no son equiprobables y sus probabilidades se deducen del espacio de las secuencias. El mismo recuento de secuencias da lugar a la distribución binomial del capítulo 5.

::grafico{xmin=-0.6 xmax=3.8 ymin=-0.04 ymax=0.48 nomi="k,p" linee="0,0 0,0.125;1,0 1,0.375;2,0 2,0.375;3,0 3,0.125" punti="0,0.125;1,0.375;2,0.375;3,0.125" etichette="0,0.17,0,125;1,0.42,0,375;2,0.42,0,375;3,0.17,0,125" titolo="Probabilidad de obtener $k$ caras en tres lanzamientos. A los valores $1$ y $2$ les corresponden tres secuencias a cada uno."}
:::

## Axiomas y asignación de probabilidades

:::definizione{#assiomi titolo="Axiomas de la probabilidad"}
Al lanzar un dado equilibrado, se asigna a cada cara la probabilidad $\dfrac16$. Al suceso «sale un número par», que incluye tres caras, se le asigna la probabilidad $\dfrac16+\dfrac16+\dfrac16=\dfrac12$ y al suceso seguro $\Omega$, que incluye las seis caras, la probabilidad $1$. Si se repite el lanzamiento muchas veces, la frecuencia relativa de los números pares, definida en el capítulo 1, se aproxima a $\dfrac12$, tal como establece la ley de los grandes números del capítulo 8.

En el espacio muestral finito $\Omega$, una **probabilidad** $P$ es una regla que asigna a cada suceso $A$ un número real $P(A)$, que se lee «probabilidad de $A$», de forma que se cumplan las tres propiedades siguientes, llamadas axiomas de la probabilidad.

- $P(A)\ge 0$ para todo suceso $A$.
- $P(\Omega)=1$.
- Si $A_1,\ldots,A_m$ son sucesos incompatibles dos a dos, entonces
  $$
  P\left(\bigcup_{i=1}^{m} A_i\right)=\sum_{i=1}^{m}P(A_i).
  $$

La tercera propiedad se llama aditividad. En el primer miembro figura la probabilidad del suceso «ocurre uno de los $A_i$» y en el segundo, la suma de sus probabilidades. Al lanzar un dado, los sucesos «sale $1$» y «sale un número par» son incompatibles, por lo que el suceso «sale $1$ o un número par» tiene probabilidad $\dfrac16+\dfrac12=\dfrac23$.

En un espacio infinito, como en el caso de las variables continuas del capítulo 6, también se especifica qué subconjuntos son sucesos y se exige la aditividad para una sucesión infinita de sucesos incompatibles dos a dos, enumerados como los números naturales. En este capítulo, el espacio siempre es finito. De los tres axiomas se deducen todas las fórmulas del capítulo, como la del suceso complementario y la de inclusión y exclusión.
:::

::::teorema{#masse-elementari titolo="Probabilidad de los resultados elementales"}
En un dado equilibrado, la probabilidad de que salga un número par es la suma de las probabilidades de las caras $2$, $4$ y $6$. El teorema afirma que en un espacio finito toda probabilidad se calcula de este modo.

Sea $\Omega=\{\omega_1,\ldots,\omega_N\}$ un espacio con $N\ge 1$ resultados. A cada resultado $\omega_i$ se le asigna un número $p_i\ge 0$, llamado peso del resultado, de forma que los pesos sumen $1$, es decir, $\sum_{i=1}^N p_i=1$. Entonces la regla

$$
P(A)=\sum_{\omega_i\in A}p_i,
$$

que asigna a cada suceso $A$ la suma de los pesos de sus resultados, define una probabilidad en $\Omega$. Recíprocamente, toda probabilidad en este espacio se obtiene de este modo tomando $p_i=P(\{\omega_i\})$, donde $\{\omega_i\}$ es el suceso formado solo por el resultado $\omega_i$. Por tanto, para calcular la probabilidad de un suceso basta conocer las probabilidades de cada uno de los resultados.

:::dimostrazione
La idea consiste en descomponer cada suceso en sus resultados. Primero se comprueban los tres axiomas para la regla definida mediante la suma. Los pesos son no negativos, por lo que sus sumas también lo son. El suceso $\Omega$ contiene todos los resultados, de modo que $P(\Omega)=\sum_{i=1}^N p_i=1$. Si los sucesos $A_1,\ldots,A_m$ son incompatibles dos a dos, cada resultado de su unión pertenece a uno solo de ellos. Por tanto, la suma de los pesos de la unión se descompone en la suma de los pesos correspondientes a cada suceso.

Recíprocamente, sea $P$ una probabilidad. Todo suceso $A$ es la unión de los sucesos $\{\omega_i\}$ formados por cada uno de sus resultados y estos sucesos son incompatibles dos a dos. Por aditividad, $P(A)$ es, por tanto, la suma de las probabilidades $p_i=P(\{\omega_i\})$. Los números $p_i$ son no negativos por el primer axioma y suman $P(\Omega)=1$ por el segundo.
:::
::::

:::esempio{titolo="Tres resultados con probabilidades distintas"}
Una ruleta tiene tres sectores $R,S,T$ con probabilidades $\dfrac{1}{2}$, $\dfrac{1}{3}$ y $\dfrac{1}{6}$, respectivamente. Los pesos suman $1$, ya que $\dfrac36+\dfrac26+\dfrac16=1$. El suceso $A=\{R,T\}$ tiene probabilidad

$$
P(A)=\frac{1}{2}+\frac{1}{6}=\frac{2}{3}.
$$

El suceso $A$ contiene dos de los tres resultados y el valor $\dfrac23$ coincide por casualidad con la proporción de resultados. El suceso $\{S,T\}$ también contiene dos resultados, pero tiene probabilidad $\dfrac13+\dfrac16=\dfrac{1}{2}$.
:::

::::teorema{#complementare titolo="Suceso complementario y monotonía"}
Al lanzar un dado equilibrado, la probabilidad de que no salga $6$ es $1-\dfrac16=\dfrac56$. Además, el suceso «sale $6$» está incluido en «sale un número par» y, en efecto, $\dfrac16\le\dfrac12$. Las dos reglas son válidas en general.

Para todo suceso $A$ se cumple

$$
P(A^c)=1-P(A).
$$

Si $A\subseteq B$, entonces $P(A)\le P(B)$. Esta propiedad se llama monotonía. En particular, $P(\varnothing)=0$ y $0\le P(A)\le 1$ para todo suceso $A$.

La fórmula del complementario se utiliza cuando el suceso contrario contiene menos resultados que el suceso cuya probabilidad se busca, como ocurre con «ninguna cara» frente a «al menos una cara».

:::dimostrazione
El suceso $A$ y su complementario son incompatibles y su unión es $\Omega$. Por aditividad, $P(A)+P(A^c)=P(\Omega)=1$, de donde se deduce la fórmula.

Si $A\subseteq B$, los sucesos $A$ y $B\setminus A$ son incompatibles y su unión es $B$. Por aditividad, $P(B)=P(A)+P(B\setminus A)$, y por el primer axioma, $P(B\setminus A)\ge0$, de modo que $P(B)\ge P(A)$.

Por último, $\varnothing=\Omega^c$, por lo que $P(\varnothing)=1-P(\Omega)=0$. Todo suceso está incluido en $\Omega$, de modo que $P(A)\le P(\Omega)=1$ por monotonía, mientras que $P(A)\ge0$ por el primer axioma.

::venn{tipo="incluso" nomi="B,A" zone="a" universo=1 ambiente="Ω" titolo="Si $A\subseteq B$, el suceso $B$ es la unión de los dos sucesos incompatibles $A$ y $B\setminus A$, este último representado en color."}
:::
::::

:::esempio{titolo="Al menos un resultado favorable"}
Se lanza cuatro veces una moneda equilibrada de forma independiente. Cada lanzamiento tiene dos resultados posibles, por lo que hay $2\cdot2\cdot2\cdot2=2^4=16$ secuencias posibles, todas equiprobables. La única secuencia sin caras es $(C,C,C,C)$, cuya probabilidad es $\dfrac{1}{16}$. El suceso «al menos una cara» es el complementario del suceso formado por esa secuencia. Por la fórmula del complementario, su probabilidad es

$$
1-\frac{1}{16}=\frac{15}{16}.
$$
:::

:::definizione{#partizione titolo="Partición del espacio muestral"}
Al lanzar un dado, los tres sucesos «sale $1$ o $2$», «sale $3$ o $4$» y «sale $5$ o $6$» no tienen resultados en común y entre los tres abarcan todas las caras. Por tanto, sea cual sea el resultado, ocurre uno y solo uno de los tres sucesos.

Una **partición** de $\Omega$ es una familia de sucesos no vacíos, incompatibles dos a dos, cuya unión es $\Omega$. Por tanto, cada resultado pertenece a uno y solo uno de los sucesos de la familia. Los sucesos de la partición también se llaman partes o celdas. Si se conocen las probabilidades de las partes, por aditividad se obtiene la probabilidad de un suceso formado por varias partes completas sumando sus probabilidades.

En el capítulo sobre probabilidad condicionada se utilizan las particiones para distinguir los posibles orígenes de un mismo resultado. Por ejemplo, si una pieza defectuosa puede proceder de una de tres máquinas, los tres sucesos «producida por la máquina $1$», «producida por la máquina $2$» y «producida por la máquina $3$» forman una partición.
:::

:::esempio{titolo="Categorías de resultados incompatibles"}
Un lote puede aceptarse, someterse a una nueva inspección o rechazarse. Si el procedimiento asigna a cada lote uno solo de estos tres resultados, las tres categorías forman una partición. Si la probabilidad de una nueva inspección es $0{,}12$ y la de rechazo es $0{,}08$, la probabilidad de que el lote no se acepte en el primer control es $0{,}12+0{,}08=0{,}20$. La suma se justifica por la aditividad, ya que ningún lote se clasifica simultáneamente en las dos categorías. La aceptación es el suceso complementario de «no aceptado», por lo que su probabilidad es $1-0{,}20=0{,}80$.

::grafico{assi=0 uguale=1 xmin=-0.3 xmax=10.3 ymin=-1.1 ymax=4.2 poligoni="8,0 9.2,0 9.2,3 8,3;9.2,0 10,0 10,3 9.2,3" linee="0,0 10,0 10,3 0,3 0,0;8,0 8,3;9.2,0 9.2,3" segmenti="8.6,3,8.6,3.45;9.6,0,9.6,-0.45" etichette="2.6,1.5,Aceptado  0,80;6.4,3.75,Revisión  0,12;8.1,-0.8,Rechazado  0,08" titolo="Las tres categorías forman una partición de Ω. La zona coloreada representa el suceso «no aceptado», de probabilidad $0{,}12+0{,}08=0{,}20$."}
:::

:::osservazione
En $n$ lanzamientos independientes de una moneda equilibrada hay $2^n$ secuencias, todas equiprobables, y en una sola no sale ninguna cara. Por la fórmula del complementario se tiene

$$
P(\text{al menos una cara})=1-\frac{1}{2^n}.
$$

El mismo razonamiento se aplica a $n$ ensayos repetidos con dos resultados posibles, llamados éxito y fracaso, cuando la probabilidad de éxito es la misma en cada ensayo, $p$, y los ensayos son independientes. En el capítulo 4 se demuestra que, en este caso, la probabilidad de no obtener ningún éxito es el producto de las $n$ probabilidades de fracaso, es decir, $(1-p)^n$. Por la fórmula del complementario se tiene entonces

$$
P(\text{al menos un éxito})=1-(1-p)^n.
$$

Con tres ensayos y $p=0{,}2$, por ejemplo, se obtiene $1-0{,}8^3=1-0{,}512=0{,}488$. Con $p=\dfrac12$ se recupera la fórmula de la moneda, ya que $\left(1-\dfrac12\right)^n=\dfrac{1}{2^n}$.
:::

## Uniones de sucesos con resultados en común

::::teorema{#inclusione-esclusione titolo="Fórmula de inclusión y exclusión"}
Al lanzar un dado equilibrado, sean $A=\{2,4,6\}$ el suceso «sale un número par» y $B=\{4,5,6\}$ el suceso «sale al menos $4$». La suma $P(A)+P(B)=\dfrac36+\dfrac36=1$ es distinta de $P(A\cup B)=\dfrac46$ porque los resultados $4$ y $6$, comunes a los dos sucesos, se han contado dos veces. Al restar una vez su probabilidad, $P(A\cap B)=\dfrac26$, se obtiene $1-\dfrac26=\dfrac46$, que es el valor correcto.

Para dos sucesos $A,B$ del mismo espacio se cumple en general

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

La fórmula también se utiliza en sentido inverso cuando se conoce la probabilidad de la unión y se quiere hallar la de la intersección.

:::dimostrazione
La idea es separar la parte común. Los sucesos $A\setminus B$, $A\cap B$ y $B\setminus A$ son incompatibles dos a dos. Por aditividad se tiene

$$
\begin{aligned}
P(A)&=P(A\setminus B)+P(A\cap B),\\[6pt]
P(B)&=P(B\setminus A)+P(A\cap B),\\[6pt]
P(A\cup B)&=P(A\setminus B)+P(A\cap B)+P(B\setminus A),
\end{aligned}
$$

porque $A$ es la unión de los dos primeros sucesos, $B$ es la unión de los dos últimos y $A\cup B$ es la unión de los tres. Al sumar las dos primeras igualdades, en $P(A)+P(B)$ se cuentan una vez las probabilidades de las dos regiones exteriores y dos veces la de la intersección. Por tanto, al restar una vez $P(A\cap B)$ se obtiene la tercera línea, es decir, $P(A\cup B)$.
:::
::::

:::esempio{titolo="Dos controles sobre el mismo componente"}
Se selecciona un componente de un lote. La probabilidad de que supere el límite de masa es $0{,}08$, la de que supere el límite de diámetro es $0{,}10$ y la de que supere ambos es $0{,}03$. El suceso «supera al menos un límite» es la unión de los dos sucesos, por lo que su probabilidad es

$$
0{,}08+0{,}10-0{,}03=0{,}15.
$$

La probabilidad de superar un solo límite es $0{,}15-0{,}03=0{,}12$, porque la unión también incluye los componentes que superan ambos límites. La probabilidad de mantenerse dentro de los dos límites es la del complementario de la unión, $1-0{,}15=0{,}85$.
:::

:::osservazione
Para tres sucesos $A,B,C$, la fórmula se convierte en

$$
\begin{aligned}
P(A\cup B\cup C)={}&P(A)+P(B)+P(C)\\[6pt]
&-P(A\cap B)-P(A\cap C)-P(B\cap C)\\[6pt]
&+P(A\cap B\cap C).
\end{aligned}
$$

Un resultado común a los tres sucesos aparece en las tres probabilidades individuales y en las tres intersecciones por pares, que se restan. Al sumar el último término, el resultado se cuenta $3-3+1=1$ vez. Un resultado común a solo dos sucesos aparece en dos probabilidades individuales y en una sola intersección por pares, por lo que se cuenta $2-1=1$ vez.

La misma descomposición se aplica a los recuentos. El número de elementos de un conjunto finito $A$ se llama cardinal de $A$ y se denota por $|A|$. De $40$ estudiantes inscritos, $18$ asisten a un laboratorio, $13$ a un seminario y $9$ a un curso complementario. Las intersecciones por pares, es decir, laboratorio y seminario, laboratorio y curso, y seminario y curso, tienen $5$, $4$ y $3$ inscritos, respectivamente, y $2$ inscritos participan en las tres actividades. Por tanto, hay $18+13+9-5-4-3+2=30$ inscritos que participan al menos en una actividad y $40-30=10$ que no participan en ninguna.

::venn{tipo="tre" zone="a,b,c,ab,ac,bc,abc" nomi="L,S,C" elementi="a:11;b:7;c:4;ab:3;ac:2;bc:1;abc:2;u:10" universo=1 ambiente="Ω" titolo="En las regiones de la unión hay 30 inscritos que asisten al laboratorio, al seminario o al curso. Cada número corresponde a una región disjunta de las demás."}
:::

## Equiprobabilidad y elección de los resultados

:::definizione{#equiprobabilita titolo="Modelo finito equiprobable"}
Al lanzar un dado equilibrado, el suceso «sale un número par» incluye tres de las seis caras y tiene probabilidad $\dfrac36$, que se obtiene contando las caras.

Los resultados de un espacio finito se llaman **equiprobables** cuando todos tienen la misma probabilidad. Sea $\Omega$ un espacio con $N\ge 1$ resultados equiprobables. Las probabilidades de los $N$ resultados son iguales y suman $1$, por lo que cada resultado tiene probabilidad $\dfrac{1}{N}$. Por el teorema sobre la probabilidad de los resultados elementales, $P(A)$ es la suma de $|A|$ términos iguales a $\dfrac1N$, donde $|A|$ es el cardinal de $A$, es decir, el número de resultados que contiene. Se obtiene

$$
P(A)=\frac{|A|}{|\Omega|},
$$

es decir, el número de casos favorables dividido por el número de casos posibles.

Los recuentos del numerador y del denominador deben hacerse en el mismo espacio muestral, con el mismo criterio sobre el orden y las repeticiones. Si los resultados del lanzamiento de dos dados son pares ordenados, como $(2,5)$ y $(5,2)$, los resultados favorables también se cuentan como pares ordenados. Así, el cálculo de una probabilidad se reduce a dos recuentos, que son el objeto de estudio de la combinatoria.
:::

:::esempio{titolo="Sumas de dos dados"}
Se lanzan dos dados equilibrados de forma independiente. Un resultado es el par ordenado $(i,j)$ de los valores obtenidos, con $i$ en el primer dado y $j$ en el segundo. Hay $6\cdot6=36$ pares, todos equiprobables. La suma $7$ se obtiene con los seis pares $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$, por lo que su probabilidad es $\dfrac{6}{36}=\dfrac{1}{6}$. Para la suma $11$, los pares posibles son $(5,6)$ y $(6,5)$, de modo que su probabilidad es $\dfrac{2}{36}=\dfrac{1}{18}$.
:::

:::attenzione{titolo="Resultados agrupados con pesos distintos"}
Las once sumas posibles de dos dados equilibrados no son equiprobables. La suma $2$ tiene un único par favorable, $(1,1)$, mientras que la suma $3$ tiene dos, $(1,2)$ y $(2,1)$. Si se registran directamente las sumas, hay que asignar a cada suma la probabilidad total de los pares que la producen. Lo mismo ocurre si se agrupan los pares sin tener en cuenta el orden. El par de valores distintos $\{2,5\}$ corresponde a dos pares ordenados, $(2,5)$ y $(5,2)$, mientras que el doble $2$ corresponde únicamente al par $(2,2)$.

Sea $S$ la suma de los dos dados y sea $P(S=s)$ la probabilidad de que la suma valga $s$. Una magnitud como $S$, que toma un valor numérico para cada resultado, se llama variable aleatoria y se estudia en el capítulo 5. Para $s$ comprendido entre $2$ y $12$, el número de pares ordenados cuya suma es $s$ vale $6-|s-7|$. Para $s=7$, por ejemplo, vale $6-0=6$. Por tanto, las probabilidades de las sumas crecen desde $\dfrac{1}{36}$ hasta $\dfrac{6}{36}$ y luego decrecen de forma simétrica.

::grafico{xmin=0.6 xmax=12.8 ymin=-0.4 ymax=7 nomi="s,N" linee="2,0 2,1;3,0 3,2;4,0 4,3;5,0 5,4;6,0 6,5;7,0 7,6;8,0 8,5;9,0 9,4;10,0 10,3;11,0 11,2;12,0 12,1" punti="2,1;3,2;4,3;5,4;6,5;7,6;8,5;9,4;10,3;11,2;12,1" titolo="Número $N$ de pares ordenados cuya suma es $s$. Al dividir por $36$ se obtiene $P(S=s)$, que para $s=7$ vale $\dfrac{6}{36}=\dfrac{1}{6}$ y para $s=2$ vale $\dfrac{1}{36}$."}
:::

:::osservazione
De una urna con tres bolas rojas y una azul se extrae una bola después de mezclarlas de forma que cada una de las cuatro bolas tenga la misma probabilidad de salir. Una extracción en la que todos los objetos presentes tienen la misma probabilidad de ser elegidos se llama **uniforme**.

Hay dos colores posibles, pero no son equiprobables. Si se asigna un nombre a cada bola, $R_1$, $R_2$ y $R_3$ para las rojas y $B$ para la azul, el espacio muestral es $\{R_1,R_2,R_3,B\}$ y los cuatro resultados son equiprobables. El suceso «sale una bola roja» es $\{R_1,R_2,R_3\}$, por lo que su probabilidad es $\dfrac{3}{4}$, y la probabilidad de que salga la azul es $\dfrac14$.

Por tanto, la equiprobabilidad se establece entre los objetos individuales, a los que se da un nombre incluso cuando solo se observa el color. El mismo recurso se emplea en las permutaciones con objetos indistinguibles y en las extracciones de un lote.
:::

## Elecciones por etapas y permutaciones

::::teorema{#principio-prodotto titolo="Principio del producto"}
Un resultado se obtiene mediante $k$ elecciones sucesivas. La primera elección se puede hacer de $a_1$ maneras. Sea cual sea la primera elección, la segunda se puede hacer de $a_2$ maneras, y así sucesivamente hasta la elección número $k$, que se puede hacer de $a_k$ maneras. Entonces el número de resultados completos es

$$
a_1a_2\cdots a_k.
$$

Las opciones disponibles en una etapa pueden depender de las elecciones anteriores, siempre que su *número* sea el mismo. Con las letras $A$, $B$ y $C$ se forman secuencias de dos letras distintas. Si la primera letra es $A$, la segunda es $B$ o $C$. Si la primera es $B$, la segunda es $A$ o $C$. Las letras admitidas en la segunda posición cambian, pero siempre hay dos, por lo que el número de secuencias es $3\cdot2=6$. Del principio del producto se deducen las fórmulas de las permutaciones, las variaciones y las combinaciones.

:::dimostrazione
Tras la primera elección hay $a_1$ secuencias parciales, una por cada posible elección inicial. Cada una se puede prolongar de $a_2$ maneras con la segunda elección, por lo que tras dos elecciones hay $a_1a_2$ secuencias parciales. Cada secuencia de dos elecciones se puede prolongar de $a_3$ maneras, de modo que tras tres elecciones hay $a_1a_2a_3$ secuencias. Al repetir el razonamiento hasta la elección $k$ se obtiene el producto indicado.
:::

Los resultados se representan mediante un diagrama de árbol. Del punto inicial parten $a_1$ ramas y cada rama se divide a su vez en $a_2$ ramas. Cada nivel del árbol corresponde a una elección y cada punto final, llamado hoja, corresponde a un resultado completo. Con $a_1=2$ y $a_2=3$, cada una de las dos ramas del primer nivel se divide en tres, por lo que hay $2\cdot3=6$ hojas.

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=7.4 ymin=0 ymax=6 linee="0,3 3,4.5;0,3 3,1.5;3,4.5 6,5.5;3,4.5 6,4.5;3,4.5 6,3.5;3,1.5 6,2.5;3,1.5 6,1.5;3,1.5 6,0.5" punti="0,3;3,4.5;3,1.5;6,5.5;6,4.5;6,3.5;6,2.5;6,1.5;6,0.5" etichette="3,5,a;3,1,b;6.6,5.5,a1;6.6,4.5,a2;6.6,3.5,a3;6.6,2.5,b1;6.6,1.5,b2;6.6,0.5,b3" titolo="Diagrama de árbol de las elecciones con $a_1=2$ y $a_2=3$. Las seis hojas son los resultados completos."}
::::

:::esempio{titolo="Un código con cifras distintas"}
Un código tiene tres cifras distintas y la primera debe ser diferente de cero. Para la primera posición hay $9$ opciones, las cifras de $1$ a $9$. En la segunda posición también se puede utilizar el cero, pero se excluye la cifra ya elegida, por lo que sigue habiendo $9$ posibilidades. En la tercera posición se excluyen las dos cifras ya utilizadas y quedan $8$ cifras. El total es $9\cdot9\cdot8=648$. Las cifras disponibles para la segunda posición dependen de la primera cifra, pero su número siempre es $9$, por lo que se puede aplicar el principio del producto.
:::

:::definizione{#permutazioni titolo="Permutaciones de objetos distintos"}
Tres libros $A$, $B$ y $C$ se pueden colocar en fila en un estante de las seis maneras siguientes.

$$
ABC,\quad ACB,\quad BAC,\quad BCA,\quad CAB,\quad CBA.
$$

Una **permutación** de $n$ objetos distintos es una ordenación en la que se utiliza cada objeto una sola vez. La primera posición puede ocuparla cualquiera de los $n$ objetos, la segunda uno de los $n-1$ restantes, y así sucesivamente hasta la última, que ocupa el único objeto que queda. Por el principio del producto, el número de permutaciones es, por tanto,

$$
n!=n(n-1)\cdots 2\cdot 1.
$$

El símbolo $n!$ se lee «factorial de $n$». Para los tres libros se tiene $3!=3\cdot2\cdot1=6$. Se define $0!=1$ porque existe una sola ordenación del conjunto vacío, la que no ocupa ninguna posición. El factorial crece rápidamente, por ejemplo, $10!=3\,628\,800$, por lo que se utiliza la fórmula para contar las ordenaciones.
:::

:::esempio{titolo="Un par de objetos consecutivos"}
Hay que ordenar cinco libros distintos en un estante. Dos volúmenes de la misma colección deben quedar juntos. Los dos volúmenes se tratan como un solo bloque, de modo que se ordenan cuatro unidades, el bloque y los otros tres libros, de $4!=24$ maneras. Dentro del bloque, los dos volúmenes se pueden colocar en dos órdenes, por lo que el número de ordenaciones pedidas es $4!\cdot 2=48$. El recuento no repite ninguna ordenación, porque cada ordenación admisible corresponde a un único orden de las cuatro unidades y a un único orden de los dos volúmenes dentro del bloque.
:::

::::teorema{#permutazioni-ripetute titolo="Permutaciones con objetos indistinguibles"}
Con las letras de la palabra ORO se forman las palabras $ORO$, $OOR$ y $ROO$, es decir, tres palabras. Si se distinguen las dos letras O como $O_1$ y $O_2$, hay $3!=6$ ordenaciones. Sin embargo, al intercambiar $O_1$ y $O_2$ se obtiene la misma palabra, por lo que el número de palabras distintas es $\dfrac{6}{2}=3$.

Se ordenan $n$ objetos repartidos en $r$ grupos. En el grupo $i$ hay $n_i$ objetos indistinguibles, es decir, iguales entre sí como las dos letras O de ORO, y se cumple $n_1+\cdots+n_r=n$. El número de ordenaciones distinguibles es

$$
\frac{n!}{n_1!\cdots n_r!}.
$$

Por ejemplo, con las letras de MAMMA, es decir, tres M y dos A, se obtienen $\dfrac{5!}{3!\,2!}=\dfrac{120}{12}=10$ palabras distintas.

:::dimostrazione
Se asigna provisionalmente una etiqueta distinta a cada objeto, como $O_1$ y $O_2$. Así, todos los objetos son distintos y se obtienen $n!$ ordenaciones. Fijemos una ordenación sin etiquetas. Las posiciones ocupadas por el grupo $i$ están determinadas, pero las $n_i$ etiquetas de ese grupo se pueden colocar en esas posiciones de $n_i!$ maneras. Las formas de distribuir las etiquetas de grupos distintos se combinan mediante el principio del producto, por lo que a cada ordenación sin etiquetas le corresponden exactamente $n_1!\cdots n_r!$ ordenaciones con etiquetas. Al dividir $n!$ por este número se cuenta, por tanto, una sola vez cada ordenación sin etiquetas.
:::
::::

## Variaciones y combinaciones

:::definizione{#disposizioni titolo="Variaciones de longitud fija"}
Con las cifras $1$, $2$ y $3$ se forman códigos de dos cifras. Si se pueden repetir las cifras, los códigos son $3\cdot3=9$, es decir, $11,12,13,21,22,23,31,32,33$ en total. Si las dos cifras deben ser distintas, los códigos son $3\cdot2=6$, es decir, $12,13,21,23,31,32$ en total.

Una **variación** de longitud $k$ es una secuencia ordenada de $k$ elementos elegidos de un conjunto de $n\ge 1$ elementos. Si se admite la repetición, hay $n$ opciones para cada posición y el número de variaciones es $n^k$. Si los elementos deben ser distintos, es necesario que $0\le k\le n$, y el número de variaciones, que se denota por $D_{n,k}$, es

$$
D_{n,k}=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.
$$

El producto $n(n-1)\cdots(n-k+1)$ tiene $k$ factores, uno por cada posición. Con $k=0$, las dos fórmulas dan $n^0=1$ y $\dfrac{n!}{n!}=1$, que corresponden a la única secuencia vacía. Por ejemplo, asignar tres cargos distintos a tres personas diferentes elegidas entre siete da $D_{7,3}=7\cdot6\cdot5=210$ variaciones, mientras que el número de secuencias de tres cifras de $0$ a $9$, con repeticiones, es $10^3=1000$. Por tanto, las variaciones cuentan las elecciones en las que dos secuencias con los mismos elementos en distinto orden son resultados distintos, como ocurre con los cargos de una comisión o las cifras de un código.
:::

::::teorema{#combinazioni titolo="Combinaciones sin repetición"}
De cuatro personas $A$, $B$, $C$ y $D$ se elige una pareja sin asignar cargos. Las seis parejas son $\{A,B\}$, $\{A,C\}$, $\{A,D\}$, $\{B,C\}$, $\{B,D\}$ y $\{C,D\}$. En cambio, hay $D_{4,2}=4\cdot3=12$ secuencias ordenadas de dos personas distintas porque cada pareja, por ejemplo, $\{A,B\}$, aparece dos veces, como $AB$ y como $BA$. Por tanto, $\dfrac{12}{2}=6$.

Para $0\le k\le n$, el número de subconjuntos de $k$ elementos de un conjunto de $n$ elementos es

$$
\binom{n}{k}=\frac{n!}{k!(n-k)!}.
$$

El símbolo $\binom{n}{k}$ se lee «$n$ sobre $k$» y se llama **coeficiente binomial**. El coeficiente binomial cuenta las elecciones de $k$ objetos distintos en las que solo importa qué objetos se eligen, independientemente de su orden. Una comisión de tres miembros sin cargos específicos, formada entre ocho candidatos, se puede elegir de $\binom{8}{3}=\dfrac{8\cdot7\cdot6}{3\cdot2\cdot1}=56$ maneras. Los coeficientes binomiales permiten contar las muestras extraídas de un lote y vuelven a aparecer en la distribución binomial del capítulo 5.

:::dimostrazione
Primero se cuentan las secuencias ordenadas de $k$ elementos distintos, que son $D_{n,k}$. Para cada subconjunto de $k$ elementos existen $k!$ secuencias que utilizan todos sus elementos, una por cada orden posible. Las secuencias que proceden de subconjuntos distintos son distintas, por lo que las $D_{n,k}$ secuencias se dividen en grupos disjuntos de $k!$ secuencias, uno por cada subconjunto. Por tanto, $D_{n,k}=k!\binom{n}{k}$, y al dividir $D_{n,k}=\dfrac{n!}{(n-k)!}$ por $k!$ se obtiene la fórmula.
:::
::::

:::osservazione
Al elegir $k$ elementos también se determina qué $n-k$ elementos quedan fuera, de modo que $\binom{n}{k}=\binom{n}{n-k}$. Por ejemplo, $\binom83=\binom85=56$.

Además, se pueden contar los subconjuntos por separado según contengan o no un elemento fijo. En el primer caso se eligen los otros $k-1$ elementos entre los $n-1$ restantes. En el segundo se eligen los $k$ elementos entre los $n-1$ restantes. Los dos casos son incompatibles y abarcan todos los subconjuntos, por lo que para $1\le k<n$ se tiene

$$
\binom{n}{k}=\binom{n-1}{k-1}+\binom{n-1}{k}.
$$

Esta igualdad se llama fórmula de Pascal. Con $n=6$ y $k=2$, hay $\binom51=5$ pares que contienen el elemento fijo y $\binom52=10$ que lo excluyen. Se obtiene entonces $5+10=15=\binom62$.
:::

:::esempio{titolo="Posiciones de un símbolo en una secuencia"}
Una cadena de siete símbolos contiene exactamente tres A y cuatro B. Basta elegir las tres posiciones que ocupan las A, ya que las demás contienen la letra B. Las posiciones de las A forman un subconjunto de tres de las siete posiciones, por lo que el número de cadenas es $\binom{7}{3}=35$. Las cadenas están ordenadas, pero el conjunto de las posiciones de las A se cuenta sin tener en cuenta el orden. Se obtiene el mismo número mediante la fórmula de las permutaciones con objetos indistinguibles, dividiendo las $7!$ permutaciones con etiquetas por $3!\,4!$, ya que $\dfrac{5040}{6\cdot24}=35$.
:::

## Recuentos con restricciones

:::osservazione
Cuando el número de posibilidades en una etapa depende de las elecciones anteriores, el principio del producto no se puede aplicar directamente. Entonces se divide el conjunto que se quiere contar en casos incompatibles que abarcan todas las configuraciones pedidas. Se cuenta cada caso mediante el principio del producto o mediante combinaciones y se suman los resultados.

Por ejemplo, entre cuatro técnicos y tres administrativos se elige una comisión de tres personas con al menos dos técnicos. Hay $\binom42\binom31=18$ comisiones con exactamente dos técnicos y $\binom43=4$ con tres técnicos, por lo que el total es $18+4=22$.

Si resulta más breve contar los casos excluidos, se restan del total sin restricciones. Hay $\binom73=35$ comisiones posibles sin restricciones. Las que tienen menos de dos técnicos se dividen en $\binom33=1$ sin técnicos y $\binom41\binom32=12$ con un técnico. Se obtiene de nuevo $35-1-12=22$.
:::

:::esempio{titolo="Última cifra par y primera cifra distinta de cero"}
Se forman números de tres cifras distintas utilizando $0,1,2,3,4$. Un número es par si su última cifra es $0$, $2$ o $4$. Si la última cifra es $0$, para la primera hay $4$ opciones, las cifras de $1$ a $4$, y para la segunda hay $3$. Si la última es $2$ o $4$, la primera solo puede ser una de las otras tres cifras no nulas y para la segunda hay $3$ opciones, ya que se excluyen las dos cifras utilizadas, pero se puede utilizar el cero. Los dos casos son disjuntos, por lo que el total es

$$
4\cdot3+2\cdot3\cdot3=12+18=30.
$$

Es necesario distinguir entre el cero y las cifras pares no nulas porque la última cifra modifica el número de cifras que pueden ocupar la primera posición.

::grafico{assi=0 xmin=0 xmax=10.5 ymin=0.4 ymax=5.8 linee="2.4,3 3.6,4.4 6.9,4.4;2.4,3 3.6,1.6 6.9,1.6" etichette="0.15,3,Última cifra;3.85,4.75,Última 0;3.85,1.95,Última 2 o 4;7.2,4.3,4 × 3 = 12;7.2,1.5,2 × 3 × 3 = 18" titolo="A los 12 números que terminan en 0 se suman los 18 que terminan en 2 o 4."}
:::

:::esempio{titolo="Una comisión con dos perfiles profesionales"}
Entre cinco técnicos y cuatro administrativos se elige a cuatro personas con al menos un representante de cada perfil. Sin restricciones hay $\binom{9}{4}=126$ selecciones posibles. De ellas, $\binom{5}{4}=5$ incluyen solo a técnicos y $\binom{4}{4}=1$ incluye solo a administrativos. Los dos casos que se deben excluir son incompatibles, por lo que el número pedido es $126-5-1=120$.

Se obtiene el mismo total contando las composiciones con uno, dos o tres técnicos y eligiendo en cada caso a los administrativos que completan la comisión. Se tiene $\binom51\binom43+\binom52\binom42+\binom53\binom41=20+60+40=120$.
:::

## Extracciones sin reemplazamiento

::::teorema{#estrazioni titolo="Muestras uniformes sin reemplazamiento"}
Se extraen objetos uno a uno de una población finita, por ejemplo, piezas de un lote. La extracción es **sin reemplazamiento** cuando el objeto extraído no se devuelve a la población, de modo que no puede volver a salir. Es con reemplazamiento cuando el objeto se devuelve antes de la extracción siguiente. En este teorema, cada extracción es uniforme, es decir, cada uno de los objetos que quedan tiene la misma probabilidad de salir.

En una población de $N$ objetos distintos, $R$ tienen una característica determinada y $N-R$ carecen de ella. Se extraen $n$ objetos sin reemplazamiento, con $0\le n\le N$. Sea $K$ el número de objetos extraídos que tienen la característica y sea $P(K=k)$ la probabilidad de que haya exactamente $k$ objetos con esa característica en la muestra. Para todo entero $k$ comprendido entre $\max(0,n-N+R)$ y $\min(n,R)$ se cumple

$$
P(K=k)=\frac{\binom{R}{k}\binom{N-R}{n-k}}{\binom{N}{n}}.
$$

Los dos límites de $k$ se interpretan del siguiente modo. El límite superior indica que $k$ no supera ni el número $n$ de objetos extraídos ni el número $R$ de objetos con la característica. El límite inferior indica que el número de objetos extraídos sin la característica, $n-k$, no supera los $N-R$ disponibles, por lo que $k\ge n-(N-R)$. Por ejemplo, si de diez objetos, siete con la característica y tres sin ella, se extraen cinco, puede haber a lo sumo tres objetos sin la característica en la muestra. Por tanto, $k$ varía de $5-3=2$ a $5$. Para los valores de $k$ fuera de este intervalo el suceso es imposible.

Las probabilidades $P(K=k)$, al variar $k$, forman la distribución hipergeométrica, que se estudia entre las distribuciones discretas del capítulo 5.

:::dimostrazione
Todas las secuencias ordenadas de $n$ objetos distintos tienen la misma probabilidad de extraerse, porque en cada paso todos los objetos restantes tienen la misma probabilidad de salir. El valor común es $\dfrac{1}{N(N-1)\cdots(N-n+1)}$ y para calcularlo explícitamente se utiliza la regla del producto del capítulo 4. Cada subconjunto de $n$ objetos aparece en $n!$ secuencias, una por cada orden de extracción, por lo que los subconjuntos también son equiprobables.

Las muestras posibles, es decir, los subconjuntos de $n$ objetos, son $\binom{N}{n}$. Una muestra favorable se forma eligiendo $k$ objetos entre los $R$ que tienen la característica, de $\binom Rk$ maneras, y $n-k$ objetos entre los $N-R$ que carecen de ella, de $\binom{N-R}{n-k}$ maneras. Las dos elecciones se combinan mediante el principio del producto, por lo que el número de muestras favorables es el producto de los dos coeficientes binomiales. En el modelo equiprobable, la probabilidad es el cociente entre el número de muestras favorables y el de muestras posibles.
:::
::::

:::esempio{titolo="Tres piezas de un lote"}
Un lote contiene ocho piezas numeradas y, por tanto, distinguibles, de las cuales tres son defectuosas. Se extraen tres piezas de forma uniforme sin reemplazamiento. Para obtener una sola pieza defectuosa hay que elegir una entre las tres defectuosas y dos entre las cinco en buen estado, de modo que

$$
P(K=1)=\frac{\binom{3}{1}\binom{5}{2}}{\binom{8}{3}}
=\frac{3\cdot10}{56}=\frac{30}{56}=\frac{15}{28}.
$$

Para obtener al menos una pieza defectuosa basta excluir las muestras formadas únicamente por piezas en buen estado, que son $\binom53=10$. Por la fórmula del complementario, la probabilidad es $1-\dfrac{\binom{5}{3}}{\binom{8}{3}}=1-\dfrac{10}{56}=\dfrac{46}{56}=\dfrac{23}{28}$. Las probabilidades de los dos sucesos son distintas porque el segundo incluye también las muestras con dos o tres piezas defectuosas.

Con la misma fórmula se obtiene que los números de muestras con $k=0,1,2,3$ piezas defectuosas son $\binom{5}{3}=10$, $30$, $\binom{3}{2}\binom{5}{1}=15$ y $\binom{3}{3}=1$. Su suma es $56$, ya que cada muestra tiene un único número de piezas defectuosas.

::grafico{xmin=-0.7 xmax=3.9 ymin=-0.9 ymax=35 nomi="k,N" linee="0,0 0,10;1,0 1,30;2,0 2,15;3,0 3,1" punti="0,10;1,30,pieno;2,15;3,1" etichette="0.3,11.5,10;1.3,31.5,30;2.3,16.5,15;3.3,2.5,1" titolo="Número $N$ de muestras con $k$ piezas defectuosas de un total de $\binom{8}{3}=56$ muestras. Al valor $k=1$ le corresponde $P(K=1)=\dfrac{30}{56}=\dfrac{15}{28}$."}
:::

:::attenzione{titolo="Con y sin reemplazamiento"}
Una urna contiene dos bolas rojas y dos azules y se extraen dos bolas de forma uniforme. Sin reemplazamiento hay $\binom{4}{2}=6$ muestras de dos bolas y una sola contiene las dos azules. Por tanto, la probabilidad de obtener dos azules, es decir, ninguna roja, es $\dfrac{1}{6}$.

Con reemplazamiento se asigna un nombre a cada bola, $R_1$, $R_2$, $B_1$ y $B_2$. Hay $4\cdot4=16$ secuencias ordenadas de dos extracciones. Las extracciones son independientes y en cada una las cuatro bolas tienen la misma probabilidad, por lo que las $16$ secuencias son equiprobables. Hay $2\cdot2=4$ secuencias con dos bolas azules, de modo que la probabilidad de obtener dos azules es $\dfrac{4}{16}=\dfrac14=\left(\dfrac{1}{2}\right)^2$.

Las dos probabilidades son distintas porque, sin reemplazamiento, la primera extracción cambia la composición de la urna. En efecto, si sale una bola azul, quedan una azul y dos rojas y la probabilidad de que la segunda bola sea azul es $\dfrac13$ en lugar de $\dfrac12$. En el capítulo sobre probabilidad condicionada se estudia el cálculo en secuencias de extracciones en las que la probabilidad de un resultado cambia en función de los resultados anteriores.
:::
