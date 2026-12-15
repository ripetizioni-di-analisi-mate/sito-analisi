---
titolo: "Probabilidad elemental"
sommario: "Modelos equiprobables, sucesos, recuento mediante diagramas de árbol y tablas, probabilidad condicionada y análisis de las frecuencias observadas."
---

## Experimento, resultados y sucesos

:::definizione{#eventi titolo="El espacio muestral y la elección de qué registrar"}
Un **experimento aleatorio** es una prueba cuyo resultado se desconoce antes de realizarla, como lanzar un dado o extraer una bola de una urna. Cada uno de los resultados posibles se llama **resultado elemental**.

El **espacio muestral** es el conjunto de todos los resultados posibles y se denota por $\Omega$, la letra griega omega mayúscula. Al lanzar un dado se tiene $\Omega=\{1,2,3,4,5,6\}$.

Un **suceso** es un subconjunto de $\Omega$, es decir, un grupo de resultados, y se escribe $E\subseteq\Omega$ (el símbolo $\subseteq$ se lee «está contenido en»). El suceso $E$ ocurre si el resultado obtenido pertenece a $E$. Al lanzar un dado, «sale un número par» es el suceso $E=\{2,4,6\}$ y ocurre si sale $4$.

Hay dos sucesos especiales.

- El conjunto vacío $\varnothing$, que no contiene ningún resultado, es el **suceso imposible**.
- Todo el espacio $\Omega$ es el **suceso seguro**, porque cualquier resultado pertenece a él.

Los resultados dependen de lo que se decida registrar. Al lanzar dos veces una moneda se puede tener en cuenta el orden de los lanzamientos. Usamos $T$ para representar la cara y $C$ para representar la cruz. El espacio muestral es $\{TT,TC,CT,CC\}$, donde $TC$ significa que sale cara en el primer lanzamiento y cruz en el segundo. El suceso «exactamente una cara» contiene dos resultados, $TC$ y $CT$. Si, en cambio, solo se registra el número de caras, hay tres valores posibles, $0$, $1$ y $2$. El valor $1$ agrupa los dos resultados $TC$ y $CT$ del modelo anterior.
:::

:::esempio{titolo="Resultados que dan lugar a un mismo recuento"}
El diagrama sitúa cada resultado ordenado en una casilla. El primer lanzamiento determina la fila y el segundo, la columna. El suceso «exactamente una cara» corresponde a las dos casillas situadas fuera de la diagonal, $TC$ y $CT$.

Con una moneda **equilibrada**, es decir, con cara y cruz igual de probables, y con lanzamientos que no influyen unos en otros, las cuatro casillas tienen el mismo peso $\dfrac14$. Al agruparlas por el número de caras se obtienen, por tanto, pesos distintos.

- $0$ caras, solo $CC$, con peso $\dfrac14$.
- $1$ cara, $TC$ y $CT$, con peso $\dfrac24=\dfrac12$.
- $2$ caras, solo $TT$, con peso $\dfrac14$.

::grafico{assi=0 xmin=-0.75 xmax=3.2 ymin=-0.7 ymax=3.2 linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;1.3,0 1.3,2.6;0,1.3 2.6,1.3" etichette="0.65,1.95,TT;1.95,1.95,TC;0.65,0.65,CT;1.95,0.65,CC;0.65,2.92,T;1.95,2.92,C;-0.32,1.95,T;-0.32,0.65,C" titolo="El primer lanzamiento determina la fila y el segundo, la columna"}
:::

## Probabilidad clásica y peso de las categorías

::::teorema{#classica titolo="Recuento de resultados equiprobables"}
Los resultados se llaman **equiprobables** cuando todos tienen la misma probabilidad. Una elección al azar se hace **de manera uniforme** cuando todos los objetos tienen la misma probabilidad de ser elegidos, como al extraer sin mirar una bola de una urna de bolas idénticas al tacto y bien mezcladas.

Si $\Omega$ tiene $N>0$ resultados equiprobables y el suceso $E$ contiene $n$ de ellos, la probabilidad de $E$ es
$$
P(E)=\frac{n}{N}=\frac{\text{número de casos favorables}}{\text{número de casos posibles}}.
$$
Por ejemplo, con un dado **equilibrado**, es decir, con las seis caras igual de probables, el suceso «sale un número par» contiene $3$ resultados de $6$, por lo que $P(\text{par})=\dfrac36=\dfrac12$. El número de elementos de un suceso también se escribe $|E|$ o $\#E$, de modo que $P(E)=\dfrac{|E|}{|\Omega|}$.

Como $0\le n\le N$, el cociente está entre $0$ y $1$. Vale $0$ para el suceso imposible, en el que $n=0$, y $1$ para el suceso seguro, en el que $n=N$.

La misma idea se aplica a una ruleta que se detiene en un punto elegido de manera uniforme. Un sector circular de amplitud $\alpha$ grados ($\alpha$ es la letra griega alfa) tiene probabilidad $\dfrac{\alpha}{360}$. Por tanto, un sector de $90^\circ$ tiene probabilidad $\dfrac{90}{360}=\dfrac14$.

:::dimostrazione
Los $N$ resultados son **incompatibles** dos a dos, es decir, no pueden darse dos resultados distintos a la vez. Además, abarcan todas las posibilidades. Por tanto, sus probabilidades suman $1$. Si todas tienen el mismo valor $p$, la suma es $Np=1$, de modo que $p=\dfrac1N$. El suceso $E$ está formado por $n$ resultados incompatibles, cada uno de probabilidad $\dfrac1N$, por lo que
$$
P(E)=n\cdot\frac1N=\frac nN.
$$
:::
::::

:::esempio{titolo="Colores distintos y fichas individuales equiprobables"}
Una bolsa contiene cuatro fichas naranjas y dos violetas, todas idénticas al tacto. Los resultados equiprobables son las fichas individuales. Al numerar las fichas del $1$ al $6$ se ven los seis resultados elementales. Cuatro fichas son naranjas y dos son violetas, por lo que
$$
P(\text{naranja})=\frac46=\frac23,\qquad P(\text{violeta})=\frac26=\frac13.
$$
Solo hay dos colores. Si se tomaran los dos colores como casos posibles equiprobables, cada uno tendría probabilidad $\dfrac12$, es decir, se daría el mismo peso a categorías que contienen un número distinto de fichas.

::grafico{assi=0 xmin=-0.1 xmax=3.55 ymin=-0.8 ymax=4.8 poligoni="0.48,0 1.34,0 1.34,4 0.48,4;2,0 2.86,0 2.86,2 2,2" linee="0.15,0 3.21,0" etichette="0.4,-0.42,Naranja;2.05,-0.42,Violeta;0.83,4.37,4;2.35,2.37,2" titolo="La altura de las barras indica el número de resultados elementales de cada color"}
:::

:::esempio{titolo="Un mismo dado y dos modelos de probabilidad"}
En un dado **trucado**, el $6$ tiene el doble de peso que cada una de las otras caras, que tienen el mismo peso entre sí. El **peso** de una cara es su probabilidad. Si cada una de las caras del $1$ al $5$ tiene peso $p$, el $6$ tiene peso $2p$. La suma de los pesos de las seis caras vale $1$, por lo que
$$
5p+2p=1,\qquad 7p=1,\qquad p=\frac17.
$$
El suceso «sale un número par» contiene $2$, $4$ y $6$. En este modelo tiene probabilidad
$$
\frac17+\frac17+\frac27=\frac47.
$$

En cambio, con un dado equilibrado, esas mismas tres caras tienen una probabilidad conjunta de $\dfrac36=\dfrac12$. Los dos modelos tienen el mismo espacio muestral y pesos distintos. Cuando los resultados no son equiprobables, no se puede aplicar el cociente $\dfrac nN$ y la probabilidad de un suceso se calcula sumando los pesos de sus resultados.
:::

## Suceso complementario y problemas con «al menos uno»

::::teorema{#complementare titolo="Restar de la probabilidad del suceso seguro"}
El **complementario** de $E$ es el suceso formado por los resultados de $\Omega$ que no pertenecen a $E$. Se escribe $E^c=\Omega\setminus E$ (se lee «omega menos $E$») o $\overline E$ y también se llama **suceso contrario**. Ocurre exactamente cuando no ocurre $E$. Se cumple
$$
P(E^c)=1-P(E).
$$
Con un dado equilibrado, el complementario de «sale $6$» es «sale un número del $1$ al $5$» y tiene probabilidad $1-\dfrac16=\dfrac56$.

:::dimostrazione
Cada resultado pertenece a uno solo de los sucesos $E$ y $E^c$, y los dos juntos forman todo $\Omega$. Por tanto, $P(E)+P(E^c)=P(\Omega)=1$. Al restar $P(E)$ a ambos miembros se obtiene $P(E^c)=1-P(E)$.
:::
::::

:::esempio{titolo="Al menos un seis en dos lanzamientos"}
Se lanza dos veces un dado equilibrado de forma independiente. Los resultados son los $6\cdot6=36$ pares ordenados $(\text{primero},\text{segundo})$, todos equiprobables. El suceso «al menos un seis» ocurre si sale un seis en el primer lanzamiento, en el segundo o en ambos. Al sumar los casos «seis en el primero» y «seis en el segundo», el par $(6,6)$ se contaría dos veces.

Es más sencillo contar los resultados del complementario. El complementario de «al menos un seis» es «ningún seis» y, en ese caso, cada lanzamiento admite cinco valores, del $1$ al $5$. Por tanto, el complementario contiene $5\cdot5=25$ pares de $36$ y se obtiene
$$
P(\text{al menos un seis})=1-\frac{25}{36}=\frac{36-25}{36}=\frac{11}{36}.
$$
En la cuadrícula se destacan la fila y la columna que contienen un seis. El punto $(6,6)$ pertenece a ambas y representa un solo par, de modo que hay $6+6-1=11$ puntos.

::grafico{xmin=0 xmax=7 ymin=0 ymax=7 linee="1,6 6,6 6,1" punti="1,6;2,6;3,6;4,6;5,6;6,6;6,1;6,2;6,3;6,4;6,5" nomi="Primero,Segundo" titolo="Once pares ordenados tienen al menos una coordenada igual a 6"}
:::

## Unión, intersección e incompatibilidad

::::teorema{#unione titolo="Suma de probabilidades de dos sucesos con intersección"}
Dados dos sucesos $A$ y $B$, se utilizan tres operaciones ya estudiadas con los conjuntos.

- La **unión** $A\cup B$ («$A$ o $B$») contiene los resultados que pertenecen al menos a uno de los dos sucesos.
- La **intersección** $A\cap B$ («$A$ y $B$») contiene los resultados que pertenecen a ambos.
- La **diferencia** $A\setminus B$ («$A$ pero no $B$») contiene los resultados de $A$ que no pertenecen a $B$.

Se cumple
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$
Por ejemplo, al lanzar un dado equilibrado, sean $A$ el suceso «sale un número par» y $B$ el suceso «sale un número mayor que $3$». Entonces $A\cap B=\{4,6\}$ y $P(A\cup B)=\dfrac36+\dfrac36-\dfrac26=\dfrac46$, ya que $A\cup B=\{2,4,5,6\}$.

:::dimostrazione
La unión se divide en tres regiones sin resultados comunes, $A\setminus B$, $A\cap B$ y $B\setminus A$. Por tanto, $P(A\cup B)$ es la suma de las probabilidades de las tres regiones. En la suma $P(A)+P(B)$, la región $A\setminus B$ aparece una vez, dentro de $P(A)$, y la región $B\setminus A$ aparece una vez, dentro de $P(B)$. En cambio, la región central $A\cap B$ aparece dos veces porque está tanto en $A$ como en $B$. Al restar una vez $P(A\cap B)$, cada región queda contada una sola vez y se obtiene $P(A\cup B)$.
:::
::::

:::esempio{titolo="Calcular la parte común a partir de los tres totales"}
De cien participantes, $56$ han elegido la actividad $A$, $38$ han elegido la actividad $B$ y $74$ han elegido al menos una actividad. Se elige una persona de manera uniforme, por lo que cada probabilidad es el resultado de dividir el recuento correspondiente entre cien. La fórmula de la unión también se aplica a los recuentos, de modo que el número de personas que han elegido ambas actividades es
$$
56+38-74=20.
$$
A partir de aquí se obtienen las demás regiones del diagrama.

- Solo $A$, con $56-20=36$.
- Solo $B$, con $38-20=18$.
- Ninguna de las dos, con $100-74=26$.

Las cuatro regiones suman $36+20+18+26=100$.

::venn{zone="ab" elementi="a:36;ab:20;b:18;u:26" nomi="A,B" universo=1 titolo="El centro indica el número de personas que pertenecen a ambos grupos"}

Dos sucesos son **incompatibles** cuando no pueden ocurrir a la vez, es decir, cuando $A\cap B=\varnothing$. En ese caso $P(A\cap B)=0$ y la fórmula se convierte en $P(A\cup B)=P(A)+P(B)$, porque cada resultado se cuenta como máximo una vez. En el ejemplo, la región central contiene a veinte personas, por lo que la suma directa $56+38=94$ supera en $20$ el número $74$ de personas de la unión.
:::

:::esempio{titolo="Comprobar si dos probabilidades pueden pertenecer al mismo modelo"}
Sean $P(A)=\dfrac34$ y $P(B)=\dfrac23$. La suma es $\dfrac34+\dfrac23=\dfrac{17}{12}$, mayor que uno. Como $P(A\cup B)\le1$, de la fórmula de la unión se deduce
$$
P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge\frac34+\frac23-1=\frac{9+8-12}{12}=\frac5{12}.
$$
El valor más pequeño, $\dfrac5{12}$, se obtiene cuando la unión es todo el espacio muestral, es decir, cuando ningún resultado queda fuera de ambos sucesos. Un modelo que alcanza ese valor tiene doce resultados equiprobables distribuidos de la siguiente manera.

- Cinco en la región central $A\cap B$.
- Cuatro solo en $A$, de modo que $|A|=4+5=9$ y $P(A)=\dfrac9{12}=\dfrac34$.
- Tres solo en $B$, de modo que $|B|=3+5=8$ y $P(B)=\dfrac8{12}=\dfrac23$.

Las tres regiones suman $5+4+3=12$.

En cambio, si se propusiera una intersección de probabilidad $\dfrac13=\dfrac4{12}$, se obtendría $P(A\cup B)=\dfrac{9+8-4}{12}=\dfrac{13}{12}$, que es mayor que uno. Por tanto, la propuesta es incompatible con las **probabilidades marginales** dadas, es decir, con las probabilidades $P(A)$ y $P(B)$ de los sucesos por separado. El recuento de las regiones permite descartar la propuesta y demuestra que se puede alcanzar el límite $\dfrac5{12}$.
:::

## Experimentos compuestos y uso del diagrama de árbol

:::definizione{#composti titolo="Caminos y pares ordenados"}
Un experimento puede constar de varias pruebas consecutivas, como dos lanzamientos de un dado. Un resultado completo indica el resultado de cada prueba en el orden en que se realiza. Con dos pruebas, el resultado es un **par ordenado**, en el que el orden importa. Así, $(1,6)$ y $(6,1)$ son resultados distintos.

Un **diagrama de árbol** representa estas pruebas.

- Cada **nodo** (punto del árbol) describe la situación alcanzada hasta ese momento.
- Cada **rama** (o arco) va desde el nodo hasta el resultado de la prueba siguiente e indica la probabilidad de ese resultado en la situación descrita por el nodo.
- Un **camino** va desde el principio hasta el final del árbol y corresponde a un resultado completo.

La probabilidad de un camino se obtiene multiplicando las probabilidades de las ramas que lo forman. Si un suceso está formado por varios caminos, se suman sus probabilidades porque dos resultados completos distintos son incompatibles. Por ejemplo, al lanzar dos veces una moneda equilibrada de forma independiente, el camino «cara y luego cruz» tiene probabilidad $\dfrac12\cdot\dfrac12=\dfrac14$. El suceso «una cara y una cruz» reúne los dos caminos $TC$ y $CT$, de modo que tiene probabilidad $\dfrac14+\dfrac14=\dfrac12$.
:::

:::esempio{titolo="Dos sumas con distinto peso al lanzar un dado"}
Se lanza dos veces un dado equilibrado. Los lanzamientos son independientes, es decir, no influyen el uno en el otro. Hay $36$ pares ordenados, todos equiprobables.

- La suma $7$ se obtiene con los seis pares $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$, por lo que tiene probabilidad $\dfrac6{36}=\dfrac16$.
- La suma $8$ se obtiene con los cinco pares $(2,6),(3,5),(4,4),(5,3),(6,2)$, por lo que tiene probabilidad $\dfrac5{36}$.

Al pasar de un par al siguiente, el primer número aumenta en una unidad y el segundo disminuye en una unidad, de modo que la suma se mantiene y los puntos están en una diagonal. Para la suma $8$, el par $(4,4)$ tiene las dos coordenadas iguales y al intercambiarlas se obtiene el mismo par, por lo que solo se cuenta una vez.

::grafico{xmin=0 xmax=7 ymin=0 ymax=7 linee="1,6 6,1;2,6 6,2" punti="1,6;2,5;3,4;4,3;5,2;6,1;2,6;3,5;4,4;5,3;6,2" nomi="Primero,Segundo" titolo="La diagonal de la suma 7 tiene seis puntos. La de la suma 8 tiene cinco."}
:::

## Independencia

:::definizione{#indipendenza titolo="Comprobar la independencia mediante la intersección"}
Dos sucesos $A$ y $B$ son **independientes** si
$$
P(A\cap B)=P(A)P(B).
$$
En otras palabras, la probabilidad de que ocurran ambos es el producto de las dos probabilidades. Para comprobar la independencia se calculan los dos miembros y se comparan. Si son distintos, se dice que los sucesos son **dependientes**.

Un caso típico son las extracciones **con reemplazamiento**, en las que la bola extraída se devuelve a la urna antes de la extracción siguiente. La urna vuelve cada vez a su estado inicial, de modo que el resultado de la primera extracción no cambia las probabilidades de la segunda. Si en la urna hay dos bolas rojas de un total de cinco, la probabilidad de que salgan dos bolas rojas en dos extracciones con reemplazamiento es
$$
\frac25\cdot\frac25=\frac4{25}.
$$
:::

:::esempio{titolo="Dos preguntas sobre el mismo número"}
Se elige de manera uniforme un número entero del $1$ al $8$. Sea $A$ el suceso «el número es par» y $B$ el suceso «el número es mayor que $4$». Ambos contienen cuatro resultados de ocho, por lo que $P(A)=P(B)=\dfrac12$. Los números comunes son $6$ y $8$, de modo que
$$
\begin{aligned}
P(A\cap B)&=\frac28=\frac14,\\[6pt]
P(A)P(B)&=\frac12\cdot\frac12=\frac14.
\end{aligned}
$$
Los dos valores son iguales, por lo que $A$ y $B$ son independientes. El motivo es que la proporción de números pares es la misma a un lado y a otro del límite $4$. En efecto, entre $1,2,3,4$ hay dos pares de un total de cuatro y entre $5,6,7,8$ hay también dos pares de cuatro. Por tanto, dos sucesos de un mismo experimento también pueden ser independientes.

::venn{zone="ab" elementi="a:2,4;ab:6,8;b:5,7;u:1,3" nomi="A,B" universo=1 titolo="La parte común contiene dos de los ocho resultados"}

Dos sucesos incompatibles con probabilidades positivas no son independientes. En efecto, el producto $P(A)P(B)$ es positivo, mientras que $P(A\cap B)=0$ porque la intersección es vacía. Con un dado equilibrado, las probabilidades de «sale $1$» y «sale $2$» tienen producto $\dfrac16\cdot\dfrac16=\dfrac1{36}$ y la probabilidad de la intersección es $0$.
:::

:::osservazione{titolo="Independencia y complementario de uno de los sucesos"}
Sean $A$ y $B$ independientes. Los resultados de $A$ se dividen en los que también pertenecen a $B$ y los que pertenecen a $B^c$, de modo que $P(A)=P(A\cap B)+P(A\cap B^c)$. Al restar $P(A\cap B)$ se obtiene
$$
\begin{aligned}
P(A\cap B^c)&=P(A)-P(A\cap B)\\[6pt]
&=P(A)-P(A)P(B)\\[6pt]
&=P(A)(1-P(B))=P(A)P(B^c).
\end{aligned}
$$
En el segundo paso se ha usado la independencia y en el tercero se ha sacado factor común $P(A)$ y se ha utilizado $1-P(B)=P(B^c)$. Por tanto, $A$ y $B^c$ también son independientes.

Por ejemplo, dos pruebas independientes tienen probabilidades de éxito $\dfrac23$ y $\dfrac14$. «Tener éxito solo en la primera» significa tener éxito en la primera y fallar en la segunda. La probabilidad de fallar en la segunda es $1-\dfrac14=\dfrac34$, por lo que
$$
P(\text{solo la primera})=\frac23\cdot\frac34=\frac12.
$$
:::

## Extracciones sin reemplazamiento

:::esempio{#dipendenza titolo="Actualizar el contenido de la urna tras el primer resultado"}
En las extracciones **sin reemplazamiento**, la bola extraída queda fuera de la urna. Tras cada extracción cambian el número total de bolas y el número de bolas del color que ha salido.

Una urna contiene tres bolas rojas $R$ y dos azules $B$. Se realizan dos extracciones de manera uniforme y sin reemplazamiento.

- Si la primera es roja, quedan dos rojas y dos azules, es decir, cuatro bolas.
- Si la primera es azul, quedan tres rojas y una azul.

Por tanto, las probabilidades de las ramas de la segunda extracción dependen del primer resultado. En el árbol, el primer nodo intermedio corresponde a la urna con dos bolas rojas y dos azules, y el segundo, a la urna con tres rojas y una azul.

::grafico{assi=0 xmin=-0.7 xmax=7.6 ymin=-4 ymax=4 linee="0,0 3,2 6,3;3,2 6,1;0,0 3,-2 6,-1;3,-2 6,-3" etichette="1.5,1.85,3/5;1.5,-1.85,2/5;4.5,3.1,2/4;4.5,0.9,2/4;4.5,-0.9,3/4;4.5,-3.1,1/4;6.6,3,RR;6.6,1,RB;6.6,-1,BR;6.6,-3,BB" titolo="Los dos nodos intermedios describen composiciones distintas de la urna"}

La probabilidad de cada camino es el producto de las probabilidades de sus dos ramas.

| Camino | Primer paso | Segundo paso | Probabilidad del camino |
|---|---|---|---|
| $RR$ | $\dfrac35$ | $\dfrac24$ | $\dfrac3{10}$ |
| $RB$ | $\dfrac35$ | $\dfrac24$ | $\dfrac3{10}$ |
| $BR$ | $\dfrac25$ | $\dfrac34$ | $\dfrac3{10}$ |
| $BB$ | $\dfrac25$ | $\dfrac14$ | $\dfrac1{10}$ |

El suceso «dos colores distintos» está formado por los caminos $RB$ y $BR$, por lo que tiene probabilidad $\dfrac3{10}+\dfrac3{10}=\dfrac35$.

Se obtiene el mismo valor mediante un recuento directo. Si se numeran las cinco bolas, en la primera extracción hay $5$ opciones y en la segunda $4$, de modo que hay $5\cdot4=20$ pares ordenados. Los pares de colores distintos son $3\cdot2=6$ si sale primero la roja y $2\cdot3=6$ si sale primero la azul, en total $12$, y $\dfrac{12}{20}=\dfrac35$. La suma de los cuatro pesos de la tabla vale $1$ porque los caminos abarcan todas las posibilidades.
:::

:::esempio{titolo="El segundo color cuando se desconoce el primero"}
Una urna contiene $r$ bolas rojas y $b$ azules, con al menos una bola de cada color y $n=r+b$ bolas en total. Se realizan dos extracciones sin reemplazamiento y no se mira la primera bola. Hay dos caminos en los que la segunda bola es roja.

- Si sale primero una roja y luego otra roja, tras la primera extracción quedan $r-1$ bolas rojas de un total de $n-1$.
- Si sale primero una azul y luego una roja, tras la primera extracción siguen quedando $r$ bolas rojas de un total de $n-1$.

Al sumar las probabilidades de los dos caminos y sacar factor común $r$ en el numerador, se obtiene
$$
\frac rn\cdot\frac{r-1}{n-1}
+\frac bn\cdot\frac r{n-1}
=\frac{r(r-1)+br}{n(n-1)}
=\frac{r(r+b-1)}{n(n-1)}=\frac rn,
$$
donde en el último paso se ha utilizado $r+b-1=n-1$. Por tanto, la probabilidad de que la segunda bola sea roja, considerada por separado, es igual a la probabilidad de que la primera sea roja.

En cambio, si se sabe que la primera era roja, solo queda una rama, con probabilidad $\dfrac{r-1}{n-1}$. Con cinco bolas rojas y tres azules, los dos valores son $\dfrac58$, sin información previa, y $\dfrac47$, si se sabe que la primera era roja. Por tanto, conocer el resultado de la primera extracción cambia el cálculo.
:::

## Probabilidad condicionada

::::teorema{#condizionata titolo="Limitar los casos posibles según la información disponible"}
La **probabilidad condicionada** de $A$ dado $B$ es la probabilidad de $A$ cuando se sabe que ha ocurrido $B$. Se escribe $P(A\mid B)$ y se lee «probabilidad de $A$ dado $B$». Si $P(B)>0$, se calcula mediante
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
Saber que ha ocurrido $B$ limita los casos posibles a los de $B$. Por ejemplo, al lanzar un dado equilibrado, si se sabe que ha salido un número par, la probabilidad de que haya salido $6$ es
$$
P(\{6\}\mid\text{par})=\frac{\frac16}{\frac36}=\frac13.
$$

:::dimostrazione
Se considera un modelo finito con resultados equiprobables. Sean $N$ el número total de resultados, $n_B$ el número de resultados de $B$ y $n_{AB}$ el número de resultados de $A\cap B$. Si se sabe que ha ocurrido $B$, los casos posibles son los $n_B$ resultados de $B$ y los favorables son los $n_{AB}$ resultados que también pertenecen a $A$, de modo que $P(A\mid B)=\dfrac{n_{AB}}{n_B}$. Al dividir el numerador y el denominador entre $N$ se obtiene
$$
\frac{n_{AB}}{n_B}=\frac{\frac{n_{AB}}{N}}{\frac{n_B}{N}}=\frac{P(A\cap B)}{P(B)}.
$$
Cuando los resultados tienen probabilidades distintas, se aplica la misma regla usando las sumas de los pesos en lugar de los recuentos.
:::
::::

:::esempio{titolo="El dato disponible determina qué total usar"}
De $80$ estudiantes, $50$ han hecho un simulacro de examen (suceso $B$) y $40$ han aprobado el examen (suceso $A$). Ambas condiciones se cumplen para $30$ de ellos. Los recuentos se recogen en una **tabla de doble entrada**, en la que cada casilla indica cuántos estudiantes cumplen la característica de su fila y la de su columna. Las demás casillas se calculan por diferencia. Por ejemplo, $50-30=20$ estudiantes han hecho el simulacro sin aprobar el examen.

| | Examen aprobado | Examen no aprobado | Total |
|---|---:|---:|---:|
| Con simulacro | 30 | 20 | 50 |
| Sin simulacro | 10 | 20 | 30 |
| Total | 40 | 40 | 80 |

- Entre quienes han hecho el simulacro, la proporción de aprobados es $P(A\mid B)=\dfrac{30}{50}=\dfrac35$. Se lee la fila «Con simulacro».
- Entre quienes han aprobado el examen, la proporción de los que han hecho el simulacro es $P(B\mid A)=\dfrac{30}{40}=\dfrac34$. Se lee la columna «Examen aprobado».

El numerador es el mismo, $30$, mientras que el denominador es el total del grupo indicado por el dato disponible.

::venn{zone="ab" elementi="a:10;ab:30;b:20;u:20" nomi="A,B" universo=1 titolo="Las dos probabilidades condicionadas usan la región central, pero cambia la región de referencia"}

Al multiplicar por $P(B)$ ambos miembros de la definición se obtiene
$$
P(A\cap B)=P(B)P(A\mid B).
$$
Es el producto que se utiliza al recorrer una rama del árbol cuando la segunda probabilidad depende del primer resultado. Si $A$ y $B$ son independientes y $P(B)>0$, al sustituir $P(A\cap B)=P(A)P(B)$ en la definición se obtiene $P(A\mid B)=\dfrac{P(A)P(B)}{P(B)}=P(A)$, es decir, saber que ha ocurrido $B$ no cambia la probabilidad de $A$.
:::

## Frecuencias relativas y comparación con el modelo

:::definizione{#frequenza titolo="Probabilidad teórica y datos observados"}
Se repite un experimento $N>0$ veces y se cuenta cuántas veces ocurre el suceso $E$. Si $E$ ocurre $n_E$ veces, la **frecuencia relativa** de $E$ es
$$
f_E=\frac{n_E}{N}.
$$
Expresada en porcentaje, vale $100f_E\%$. Por ejemplo, $13$ caras en $20$ lanzamientos dan $f=\dfrac{13}{20}=0{,}65$, es decir, el $65\%$.

La probabilidad y la frecuencia relativa son dos magnitudes distintas. En un modelo de moneda equilibrada, la probabilidad de obtener cara es $\dfrac12$ y la fija el modelo. En cambio, el número de caras observadas es un dato recogido que varía de una serie de lanzamientos a otra.
:::

:::esempio{titolo="Frecuencia acumulada tras bloques de veinte lanzamientos"}
En una serie de lanzamientos de una moneda se obtienen $13$ caras tras $20$ lanzamientos y $51$ tras $100$. La **frecuencia relativa acumulada** tras cierto número de lanzamientos es el número de caras obtenidas desde el inicio hasta ese momento dividido entre el número de lanzamientos realizados. La tabla y la gráfica muestran su valor al final de cada uno de los cinco bloques de veinte lanzamientos.

| Total de lanzamientos | Total de caras | Frecuencia relativa acumulada |
|---:|---:|---:|
| 20 | 13 | $0{,}650$ |
| 40 | 23 | $0{,}575$ |
| 60 | 32 | $\dfrac8{15}$ |
| 80 | 42 | $0{,}525$ |
| 100 | 51 | $0{,}510$ |

::grafico{assi=0 xmin=-12 xmax=117 ymin=0.427 ymax=0.725 linee="12,0.69 12,0.46 105,0.46;20,0.46 20,0.454;40,0.46 40,0.454;60,0.46 60,0.454;80,0.46 80,0.454;100,0.46 100,0.454" segmenti="12,0.5,105,0.5" punti="20,0.65;40,0.575;60,0.533333333;80,0.525;100,0.51" etichette="17,0.440,20;37,0.440,40;57,0.440,60;77,0.440,80;96,0.440,100;-1,0.497,0,50;-1,0.547,0,55;-1,0.597,0,60;-1,0.647,0,65;12,0.711,Frecuencia;74,0.475,Lanzamientos" titolo="Puntos observados y recta horizontal de la probabilidad teórica 0,5"}

En esta serie, las frecuencias relativas acumuladas se acercan a la probabilidad teórica $\dfrac12$. Tras sesenta lanzamientos, la frecuencia es $\dfrac8{15}\approx0{,}533$.

El dato tras $40$ lanzamientos incluye ya los veinte primeros. El número de caras obtenidas solo en el segundo bloque se halla restando los recuentos acumulados, $23-13=10$. Por tanto, la frecuencia del segundo bloque por separado es $\dfrac{10}{40-20}=\dfrac{10}{20}=\dfrac12$.
:::

:::esempio{titolo="Combinar grupos de tamaños distintos"}
Dos clases lanzan la misma moneda. La primera registra $8$ caras en $10$ lanzamientos, con frecuencia $0{,}8$, y la segunda, $18$ caras en $30$ lanzamientos, con frecuencia $0{,}6$. Para calcular la frecuencia global se suman por separado las caras y los lanzamientos.
$$
\frac{8+18}{10+30}=\frac{26}{40}=0{,}65.
$$
La media simple de los dos cocientes sería $\dfrac{0{,}8+0{,}6}{2}=0{,}70$, un valor distinto. En la frecuencia global, cada lanzamiento cuenta lo mismo, por lo que el grupo de treinta lanzamientos pesa el triple que el de diez. Por eso $0{,}65$ está más cerca de $0{,}6$, el cociente del grupo más numeroso.
:::
