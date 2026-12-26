---
titolo: "Probabilidad y datos para el TOLC-S"
sommario: "Espacios muestrales, recuento, sucesos, muestreo, frecuencias e interpretación de tablas y gráficos."
---

## Conjuntos y resultados

:::definizione{#insiemi-ed-esiti titolo="Experimento, resultado y suceso"}
Un **experimento aleatorio** es una acción cuyo resultado es desconocido antes de que se realice, como tirar un dado. Cada resultado posible se denomina **resultado elemental**. El conjunto de todos los resultados es el **espacio muestral** o espacio de resultados. Se representa mediante $\Omega$, la letra griega omega. Al lanzar un dado de seis caras,
$$
\Omega=\{1,2,3,4,5,6\}.
$$

Un **suceso** es un conjunto de resultados, es decir, un subconjunto de $\Omega$. Se representa con una letra mayúscula. El suceso «sale un número par» es $A=\{2,4,6\}$. Un suceso *ocurre* cuando el resultado del experimento es uno de sus elementos. Si sale 4, ocurre $A$. Si sale 3, no ocurre.

El **suceso seguro** contiene todos los resultados y coincide con $\Omega$. Al lanzar el dado, el suceso «sale un número menor que 7» es seguro. El **suceso imposible** no contiene ningún resultado y corresponde al conjunto vacío, que se representa mediante $\varnothing$. Al lanzar el dado, el suceso «sale un 7» es imposible.

La **probabilidad** de un suceso $A$ es un número entre 0 y 1 que mide cuánto se espera que ocurra $A$. Se escribe $P(A)$ y se lee «probabilidad de $A$». El suceso seguro tiene probabilidad $P(\Omega)=1$ y el suceso imposible tiene probabilidad $P(\varnothing)=0$. Un resultado negativo, o uno mayor que 1, por tanto, señala un error en el cálculo.
:::

:::teorema{#equiprobabilita titolo="Cuándo se pueden contar los resultados"}
Los resultados de un experimento son **equiprobables** cuando todos tienen la misma probabilidad. En un dado **equilibrado**, es decir, sin trucar, cada una de las seis caras tiene probabilidad $\dfrac{1}{6}$.

Si $\Omega$ consta de un número finito de resultados equiprobables, la probabilidad de un suceso $A$ es
$$
P(A)=\frac{|A|}{|\Omega|}.
$$
El símbolo $|A|$ es el número de resultados en $A$, los *casos favorables*. El símbolo $|\Omega|$ representa el número total de resultados, los *casos posibles*. Al lanzar un dado equilibrado, el suceso «sale un número par», $A=\{2,4,6\}$, tiene 3 casos favorables de 6 posibles, por lo que
$$
P(A)=\frac{3}{6}=\frac{1}{2}.
$$
La fórmula requiere resultados igualmente probables. En un dado cargado, el mismo suceso contiene todavía 3 caras de 6, pero su probabilidad es la suma de las probabilidades de las tres caras y depende de cómo se cargue el dado.

Se lanzan dos monedas equilibradas. La letra $H$ representa la cara y la letra $T$, la cruz. Cada resultado es un par ordenado de letras, una por moneda, de modo que $HT$ y $TH$ son resultados distintos. Hay cuatro resultados,
$$
\Omega=\{HH,HT,TH,TT\},
$$
y son igualmente probables, y, por tanto, cada uno tiene probabilidad $\dfrac{1}{4}$. El suceso «sale exactamente una cara» es $\{HT,TH\}$. Tiene 2 casos favorables de 4, y, por tanto, su probabilidad es $\dfrac{2}{4}=\dfrac{1}{2}$.
:::

:::attenzione
Al lanzar dos monedas, «ninguna cara», «una cara» y «dos caras» son tres resultados posibles, pero sus probabilidades son distintas, respectivamente $\dfrac{1}{4}$, $\dfrac{1}{2}$ y $\dfrac{1}{4}$. Considerarlos 3 resultados equiprobables daría el valor erróneo $\dfrac{1}{3}$ para «una cara».
:::

## Recuento con orden

:::teorema{#conteggi titolo="Elecciones sucesivas y regla del producto"}
La **regla del producto** permite contar los casos sin enumerarlos, incluso en problemas en los que nada se elige al azar. Si se hace una elección en dos etapas, con $m$ posibilidades en la primera y $n$ en la segunda, cualquiera que sea la primera elección, hay $m\cdot n$ opciones en total. Si hay 3 camisetas y 2 pantalones, cada camiseta se puede combinar con cada pantalón y hay $3\cdot2=6$ conjuntos posibles. Con más de dos etapas, las posibilidades de todas las etapas se multiplican.

Un código de 3 letras se forma a partir de las 4 letras $A,B,C,D$. El orden importa, porque $ABC$ y $CBA$ son códigos diferentes.

- **Todas las letras son diferentes.** La primera posición tiene 4 posibilidades. Se ha utilizado una letra, y, por tanto, la segunda tiene 3 y la tercera tiene 2. Hay $4\cdot3\cdot2=24$ códigos. Las secuencias ordenadas de $k$ objetos distintos elegidos entre $n$ se denominan **variaciones sin repetición**.
- **Las letras pueden repetirse.** Cada posición tiene 4 posibilidades, por lo que hay $4\cdot4\cdot4=4^3=64$ códigos. Las secuencias ordenadas en las que los objetos pueden repetirse se denominan **variaciones con repetición**. Con $n$ objetos y $k$ posiciones hay $n^k$ secuencias.

Una restricción en una posición reduce sus posibilidades. En un número de tres dígitos el primer dígito no es 0, y, por tanto, tiene 9 posibilidades, y los otros dos tienen 10 cada uno. Hay $9\cdot10\cdot10=900$ números de tres dígitos.
:::

:::definizione{#permutazioni titolo="Orden y permutaciones"}
Una **permutación** de $n$ objetos distintos es una forma de ponerlos todos en fila. Tres libros $A,B,C$ se pueden colocar en un estante de 6 maneras:
$$
ABC,\quad ACB,\quad BAC,\quad BCA,\quad CAB,\quad CBA.
$$
De hecho, el primer lugar tiene 3 posibilidades, el segundo tiene 2 y el tercero tiene 1, y $3\cdot2\cdot1=6$.

El producto de todos los enteros de 1 a $n$ se llama **factorial** de $n$. Se escribe $n!$ y se lee «$n$ factorial».
$$
n!=n\cdot(n-1)\cdot(n-2)\cdots2\cdot1.
$$
Por ejemplo, $4!=4\cdot3\cdot2\cdot1=24$ y $5!=5\cdot4!=120$; por convención $0!=1$. Hay $n!$ permutaciones de $n$ objetos distintos.

Si algunos de los objetos son idénticos, hay menos de $n!$ órdenes distinguibles. La palabra "mamma" tiene 3 letras $M$ y 2 letras $A$. Si las 5 letras fueran todas diferentes, tendrían $5!=120$ órdenes. El intercambio de las 3 letras $M$ entre sí, en $3!=6$ formas, no cambia la palabra, y lo mismo ocurre con los $2!=2$ intercambios de las letras $A$. Cada palabra se cuenta $6\cdot2=12$ veces, y el número de anagramas, es decir, de diferentes secuencias de las 5 letras, es
$$
\frac{5!}{3!\cdot2!}=\frac{120}{12}=10.
$$

Según la **regla de la suma**, si hay dos formas de elegir que no comparten ningún caso, se suman las posibilidades de ambas. Un menú ofrece 2 entrantes y 4 platos principales. Pedir un plato único significa elegir un entrante *o* un plato principal, y, por tanto, hay $2+4=6$ posibilidades. Pedir un entrante *y* un plato principal supone hacer dos elecciones sucesivas, por lo que hay $2\cdot4=8$ posibilidades. Si se permite tanto un solo plato como un par de platos, los dos casos no comparten opciones y hay $6+8=14$ posibilidades.
:::

:::esempio{titolo="Dos personas consecutivas en una fila"}
Cinco personas están en una cola, y Ada y Bruno están uno al lado del otro. El par se trata como un solo bloque. Hay 4 elementos que ordenar, el bloque y las otras 3 personas, y se pueden ordenar de $4!=24$ maneras. Dentro del bloque hay 2 órdenes, porque Ada está delante de Bruno o detrás de él. Por la regla del producto, hay $2\cdot24=48$ formas de organizar la fila.
:::

## Elecciones sin orden

:::definizione{#combinazioni titolo="Combinaciones y recuento de casos repetidos"}
Una **combinación** es un grupo de $k$ objetos elegidos entre $n$ objetos distintos, en los que el orden no importa.

De 4 personas $A,B,C,D$, 2 representantes son elegidos. Hay $4\cdot3=12$ pares ordenados. En esta lista cada pareja aparece dos veces, por ejemplo, como $AB$ y como $BA$. Por tanto, hay $\dfrac{12}{2}=6$ parejas sin tener en cuenta el orden.
$$
AB,\quad AC,\quad AD,\quad BC,\quad BD,\quad CD.
$$
Contar varias veces un mismo grupo se llama **sobrerrecuento**. En este caso se corrige dividiendo entre 2. En general, cada grupo de $k$ objetos aparece $k!$ veces entre las secuencias ordenadas, porque sus elementos tienen $k!$ órdenes. El número de grupos se representa mediante el **coeficiente binomial** $\dbinom{n}{k}$, que se lee «$n$ sobre $k$» y es igual a
$$
\binom nk=\frac{n!}{k!(n-k)!},\qquad 0\le k\le n.
$$
Un comité de 2 personas elegidas de 7 es un grupo sin orden, y, por tanto, el número de comités es
$$
\binom72=\frac{7!}{2!\cdot5!}=\frac{7\cdot6\cdot5!}{2\cdot5!}=\frac{42}{2}=21.
$$
Para elegir a un presidente y un secretario entre 7 personas, los cargos son distintos. Por eso importa el orden y hay $7\cdot6=42$ posibilidades.

Las combinaciones también se utilizan para contar las opciones de posiciones. Un camino en una cuadrícula con 3 pasos hacia la derecha y 2 hacia arriba queda determinado al elegir, entre las 5 posiciones, las 2 que ocupan los pasos hacia arriba. Por tanto, hay $\dbinom{5}{2}=\dfrac{5!}{2!\cdot3!}=\dfrac{120}{12}=10$ caminos.
:::

:::esempio{titolo="Exactamente dos elementos de una categoría"}
Una urna, recipiente del que se extraen objetos sin mirar, contiene 3 bolas rojas y 3 azules, todas numeradas para distinguirlas. Se extraen tres bolas a la vez. El orden no importa y todos los grupos de 3 bolas son equiprobables. Queremos la probabilidad de exactamente 2 bolas rojas.

Los casos posibles son los grupos de 3 bolas elegidas de 6, es decir, $\dbinom{6}{3}=\dfrac{6!}{3!\cdot3!}=\dfrac{720}{36}=20$. Un grupo con exactamente 2 bolas rojas se forma eligiendo 2 rojas de 3, en $\dbinom{3}{2}=3$ formas, y 1 azul de 3, en $\dbinom{3}{1}=3$ formas. Por la regla del producto, el número de casos favorables es
$$
N=\binom32\binom31=3\cdot3=9.
$$
La probabilidad requerida es $\dfrac{9}{20}$.

La palabra "exactamente" excluye los grupos con 1 bola roja y el grupo con 3 bolas rojas. Si se pide «al menos 2 bolas rojas», se añade el único grupo de 3 bolas rojas. Así se obtienen $9+1=10$ casos favorables y la probabilidad pasa a ser $\dfrac{10}{20}=\dfrac{1}{2}$.
:::

## Unión y complementario

:::definizione{#unione-e-complemento titolo="Operaciones con sucesos"}
Se lanza un dado y se consideran dos sucesos, $A=\{2,4,6\}$, «sale un número par», y $B=\{4,5,6\}$, «sale un número mayor que 3». A partir de dos sucesos, otros se construyen con tres operaciones.

- La **unión** $A\cup B$, que se lee «$A$ unión $B$», contiene los resultados que pertenecen al menos a uno de los dos sucesos. Significa "$A$ o $B$". Aquí $A\cup B=\{2,4,5,6\}$.
- La **intersección** $A\cap B$, leída "$A$ intersección $B$", consiste en los resultados que pertenecen a ambos sucesos. Significa "$A$ y $B$". Aquí $A\cap B=\{4,6\}$.
- El **complementario** de $A$ se escribe $A^c$ y se lee «complementario de $A$». Está formado por los resultados de $\Omega$ que no pertenecen a $A$. Significa "no $A$". Aquí $A^c=\{1,3,5\}$, es decir, «sale un número impar».

En los enunciados, «$A$ o $B$» incluye también el caso en que ocurren ambos sucesos. La expresión "exactamente uno de los dos" en cambio denota la unión sin la intersección, es decir, $\{2,5\}$.

Dos sucesos son **disjuntos** o incompatibles cuando no comparten resultados, es decir, cuando $A\cap B=\varnothing$. Los sucesos «sale un 1» y «sale un 2» son disjuntos. Los sucesos $A$ y $B$ comparten los resultados 4 y 6, así que no lo son.

En la figura, los dos círculos representan $A$ y $B$, y la región resaltada es la intersección $A\cap B$.

::venn{tipo="due" zone="ab" titolo="La intersección contiene solo los resultados comunes a los dos sucesos."}
:::

:::teorema{#regole-eventi titolo="Suma de probabilidades y probabilidad del suceso complementario"}
Para cada par de sucesos $A$ y $B$ se cumplen dos reglas.
$$
P(A^c)=1-P(A),\qquad
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$
**Regla del complementario.** Los sucesos $A$ y $A^c$ no comparten resultados y juntos forman todo el espacio $\Omega$. Por tanto, sus probabilidades suman 1. Al lanzar un dado equilibrado, «sale un 6» tiene probabilidad $\dfrac{1}{6}$ y «no sale un 6» tiene probabilidad $1-\dfrac{1}{6}=\dfrac{5}{6}$.

El complemento de "al menos uno" es "ninguno". Al lanzar dos monedas equilibradas, «ninguna cara» corresponde únicamente al resultado $TT$, que tiene probabilidad $\dfrac{1}{4}$. Por tanto, «al menos una cara» tiene probabilidad $1-\dfrac{1}{4}=\dfrac{3}{4}$.

**Regla de la unión.** En la suma $P(A)+P(B)$ los resultados comunes se cuentan dos veces. Al restar $P(A\cap B)$, cada uno se cuenta una sola vez. Para $A=\{2,4,6\}$ y $B=\{4,5,6\}$ se tiene que $P(A)=\dfrac{3}{6}$, $P(B)=\dfrac{3}{6}$ y $P(A\cap B)=\dfrac{2}{6}$, por lo que
$$
P(A\cup B)=\frac{3}{6}+\frac{3}{6}-\frac{2}{6}=\frac{4}{6}=\frac{2}{3}.
$$
De hecho, $A\cup B=\{2,4,5,6\}$ tiene 4 resultados de 6. Si se omitiera la resta para los sucesos «sale un número mayor que 1» y «sale un número par», se obtendría $\dfrac{5}{6}+\dfrac{3}{6}=\dfrac{8}{6}$, un valor mayor que 1. Si $A$ y $B$ son disjuntos, entonces $P(A\cap B)=0$ y la regla se reduce a $P(A\cup B)=P(A)+P(B)$.

Para "exactamente uno de los dos" la intersección se elimina de ambos sucesos, y, por tanto, se resta dos veces: $P(A)+P(B)-2P(A\cap B)=\dfrac{3}{6}+\dfrac{3}{6}-\dfrac{4}{6}=\dfrac{1}{3}$, es decir, 2 resultados de 6.

La notación $A\subseteq B$ se lee «$A$ está contenido en $B$» e indica que cada resultado de $A$ también pertenece a $B$. En este caso $P(A)\le P(B)$, porque $B$ contiene todos los resultados de $A$. Por ejemplo, el suceso «sale un 6» está contenido en «sale un número par» y, en efecto, $\dfrac{1}{6}\le\dfrac{3}{6}$.
:::

## Independencia y condicionamiento

:::definizione{#indipendenza-e-condizionamento titolo="Restricción de la población de referencia"}
Se lanza un dado equilibrado y sabemos que ha salido un número par, pero no cuál. Los resultados aún posibles son 2, 4 y 6, todos con la misma probabilidad. La probabilidad de que haya salido un 6 es ahora $\dfrac{1}{3}$, mientras que antes de conocer ese dato era $\dfrac{1}{6}$.

La **probabilidad condicionada** de $A$ dado $B$ es la probabilidad de $A$ calculada sabiendo que ha ocurrido $B$. Se escribe $P(A\mid B)$ y se lee «probabilidad de $A$ dado $B$». A la izquierda de la barra vertical se escribe el suceso cuya probabilidad se busca y a la derecha, la información conocida. Si $P(B)>0$, se define mediante la fórmula
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
La información restringe el espacio muestral al suceso $B$. Por eso $P(B)$ aparece en el denominador. Lo que queda de $A$ es la parte contenida en $B$, es decir, $A\cap B$, que es el numerador. La condición $P(B)>0$ evita la división por cero.

Para el dado, con $A=\{6\}$ y $B=\{2,4,6\}$, se obtiene $A\cap B=\{6\}$, $P(A\cap B)=\dfrac{1}{6}$ y $P(B)=\dfrac{3}{6}=\dfrac{1}{2}$. La fórmula da
$$
P(A\mid B)=\frac{\frac{1}{6}}{\frac{1}{2}}=\frac{1}{6}\cdot2=\frac{2}{6}=\frac{1}{3},
$$
el mismo valor que se encuentra al contar los resultados restantes. En las preguntas la probabilidad condicional se introduce por "dado que", "sabiendo que", "entre los que".
:::

:::attenzione
$P(A\mid B)$ y $P(B\mid A)$ son dos probabilidades diferentes, porque la información conocida es diferente. La probabilidad de que el 6 aparezca dado que el número es par es $\dfrac{1}{3}$. La probabilidad de que el número sea par sabiendo que ha salido un 6 es 1, porque 6 es par.
:::

:::definizione{#indipendenza titolo="Independencia e incompatibilidad"}
Una moneda equilibrada se lanza dos veces. Saber que en el primer lanzamiento salió cara no altera la probabilidad de obtener cara en el segundo, que sigue siendo $\dfrac{1}{2}$.

Dos sucesos $A$ y $B$ son **independientes** cuando la probabilidad de que ocurran ambos es el producto de sus probabilidades.
$$
P(A\cap B)=P(A)P(B).
$$
Si $P(B)>0$, al dividir ambos miembros por $P(B)$ se obtiene $\dfrac{P(A\cap B)}{P(B)}=P(A)$, es decir, $P(A\mid B)=P(A)$. Por tanto, saber que ha ocurrido $B$ no modifica la probabilidad de $A$.

En los dos lanzamientos, el suceso $A$, «sale cara en el primer lanzamiento», es $\{HH,HT\}$ y tiene probabilidad $\dfrac{2}{4}=\dfrac{1}{2}$. El suceso $B$, «sale cara en el segundo lanzamiento», es $\{HH,TH\}$ y tiene probabilidad $\dfrac{1}{2}$. La intersección es $\{HH\}$, con probabilidad $\dfrac{1}{4}$. Como $\dfrac{1}{2}\cdot\dfrac{1}{2}=\dfrac{1}{4}$, se cumple la igualdad y los sucesos son **independientes**. Por eso, incluso tras muchas caras consecutivas, la probabilidad de obtener cara en el siguiente lanzamiento sigue siendo $\dfrac{1}{2}$.

Tener la misma probabilidad no hace que dos sucesos sean independientes. En un dado equilibrado, los sucesos $A=\{2,4,6\}$ y $B=\{4,5,6\}$ tienen ambos probabilidad $\dfrac{1}{2}$. El producto de sus probabilidades es $\dfrac{1}{4}$, mientras que la intersección $\{4,6\}$ tiene probabilidad $\dfrac{2}{6}=\dfrac{1}{3}$. Por tanto, **no son independientes**.

Dos sucesos **incompatibles**, es decir, sucesos disjuntos, con probabilidades positivas no son independientes, porque su intersección tiene probabilidad 0 mientras que el producto $P(A)P(B)$ es positivo. En un dado equilibrado, los sucesos «sale un 1» y «sale un 2» son incompatibles. El producto de sus probabilidades es $\dfrac{1}{6}\cdot\dfrac{1}{6}=\dfrac{1}{36}$, distinto de 0. En efecto, saber que ha salido un 1 descarta que haya salido un 2.

La información adicional puede hacer que dos sucesos pierdan su independencia. Si sabemos que en los dos lanzamientos ha salido al menos una cara, quedan tres resultados equiprobables, $HH,HT,TH$. Entre estos, $A$ y $B$ tienen cada uno una probabilidad $\dfrac{2}{3}$ y la intersección $\{HH\}$ tiene una probabilidad $\dfrac{1}{3}$. Dado que $\dfrac{2}{3}\cdot\dfrac{2}{3}=\dfrac{4}{9}\ne\dfrac{1}{3}$, con esta información $A$ y $B$ ya no son independientes.

En los problemas, la independencia puede venir indicada en el enunciado («lanzamientos independientes» o «extracciones con reposición», en las que se devuelve el objeto extraído antes de la siguiente extracción) o comprobarse mediante la igualdad del producto. Si $A$ y $B$ son independientes, también lo son sus complementarios $A^c$ y $B^c$.
:::

:::esempio{titolo="Al menos uno de dos dispositivos"}
Dos dispositivos funcionan independientemente, el primero con probabilidad $\dfrac{4}{5}$ y el segundo con probabilidad $\dfrac{3}{4}$. Queremos la probabilidad de que al menos uno funcione; su complemento es "ninguno de los dos funciona". El primero falla con probabilidad $1-\dfrac{4}{5}=\dfrac{1}{5}$ y el segundo con probabilidad $1-\dfrac{3}{4}=\dfrac{1}{4}$. Los complementos también son independientes, y, por tanto, ninguno funciona con probabilidad $\dfrac{1}{5}\cdot\dfrac{1}{4}=\dfrac{1}{20}$. La probabilidad requerida es $1-\dfrac{1}{20}=\dfrac{19}{20}$. Si los dos dispositivos tuvieran una causa común de falla, como la misma fuente de alimentación, las fallas no serían independientes y el producto no se aplicaría.
:::

:::esempio{titolo="Exactamente tres caras en cuatro lanzamientos"}
Una moneda equilibrada se lanza 4 veces, con lanzamientos independientes. Cada secuencia de 4 resultados tiene una probabilidad de $\dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{1}{2}\cdot\dfrac{1}{2}=\dfrac{1}{16}$. Hay 4 secuencias con exactamente 3 caras, una por cada posición posible de la única cruz, $HHHT,HHTH,HTHH,THHH$. La probabilidad de exactamente 3 caras es, por tanto, $4\cdot\dfrac{1}{16}=\dfrac{1}{4}$.

Si la moneda está trucada y sale cara con probabilidad $p$ en cada lanzamiento, las secuencias con distinto número de caras dejan de ser equiprobables. Cada secuencia con 3 caras y 1 cruz tiene probabilidad $p\cdot p\cdot p\cdot(1-p)=p^3(1-p)$ y la probabilidad de obtener exactamente 3 caras es $4p^3(1-p)$. Lo mismo se aplica a cualquier serie de 4 ensayos independientes con probabilidad de éxito $p$.
:::

## Muestreo y diagramas de árbol

:::teorema{#estrazioni-e-diagrammi-ad-albero titolo="Probabilidad a lo largo de un camino"}
De la definición $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, multiplicando ambos lados por $P(A)$, se obtiene la **regla de multiplicación**, que se mantiene cuando $P(A)>0$:
$$
P(A\cap B)=P(A)P(B\mid A).
$$
La probabilidad de que tanto $A$ como $B$ ocurran es la probabilidad de $A$ veces la probabilidad de $B$ dado $A$. La regla también se cumple cuando $A$ y $B$ no se siguen entre sí en el tiempo.

De una urna con 3 bolas rojas y 2 azules se extraen dos bolas, una tras otra. Se busca la probabilidad de que ambas sean rojas. El suceso $A$ es «la primera bola es roja» y el suceso $B$ es «la segunda bola es roja».

- **Sin reposición**, es decir, sin devolver la primera bola a la urna. Hay 3 bolas rojas de 5, y, por tanto, $P(A)=\dfrac{3}{5}$. Después de una bola roja quedan 4 bolas, 2 de ellas rojas, y, por tanto, $P(B\mid A)=\dfrac{2}{4}$. La probabilidad requerida es $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}=\dfrac{3}{10}$.
- **Con reposición**, es decir, devolviendo la primera bola a la urna. La urna recupera su composición inicial, de modo que $P(B\mid A)=\dfrac{3}{5}$ y las dos extracciones son independientes. La probabilidad requerida es $\dfrac{3}{5}\cdot\dfrac{3}{5}=\dfrac{9}{25}$.

Un **diagrama de árbol** representa un experimento en varias etapas. Desde un punto de partida hay una rama por cada resultado de la primera etapa, y desde el final de cada rama comienzan las ramas de la segunda etapa. Cada rama lleva la probabilidad de ese resultado condicionada por las ramas anteriores. Un **camino** es una sucesión de ramas desde el punto de partida hasta la última etapa.

- Las probabilidades de las ramas a partir del mismo punto suman 1.
- Por la regla de la multiplicación, la probabilidad de un camino es el producto de las probabilidades de sus ramas.
- La probabilidad de un suceso es la suma de las probabilidades de los caminos que conducen a él, ya que corresponden a sucesos disjuntos.
:::

:::esempio{titolo="Diagrama de árbol de dos extracciones sin reemplazamiento"}
El árbol de dos extracciones sin reposición de la urna con 3 bolas rojas y 2 azules tiene cuatro caminos.

| Camino | Producto de las dos ramas |
| --- | :---: |
| roja, roja | $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}$ |
| roja, azul | $\dfrac{3}{5}\cdot\dfrac{2}{4}=\dfrac{6}{20}$ |
| azul, roja | $\dfrac{2}{5}\cdot\dfrac{3}{4}=\dfrac{6}{20}$ |
| azul, azul | $\dfrac{2}{5}\cdot\dfrac{1}{4}=\dfrac{2}{20}$ |

Si la primera bola es roja, quedan 2 rojas y 2 azules. Si es azul, quedan 3 rojas y 1 azul. La probabilidad de extraer una bola roja en la segunda extracción es $\dfrac{2}{4}$ o $\dfrac{3}{4}$ según el color de la primera. Por eso, sin reposición, las dos extracciones no son independientes. El suceso «dos bolas de distinto color» corresponde a los caminos «roja, azul» y «azul, roja» y tiene probabilidad $\dfrac{6}{20}+\dfrac{6}{20}=\dfrac{12}{20}=\dfrac{3}{5}$.
:::

:::esempio{#probabilita-totale titolo="Suma de probabilidades de varios caminos y cálculo de la probabilidad inversa"}
Una de las dos urnas se elige lanzando una moneda equilibrada, y, por tanto, cada urna tiene probabilidad $\dfrac{1}{2}$. La urna $U_1$ contiene 3 bolas rojas y 1 azul. La urna $U_2$ contiene 1 roja y 3 azules. Una bola se extrae de la urna elegida, y $R$ es el suceso "la bola es roja".

**Probabilidad de una bola roja.** El árbol tiene dos caminos que terminan con una bola roja, uno para cada urna:
$$
P(U_1\cap R)=\frac12\cdot\frac34=\frac38,\qquad
P(U_2\cap R)=\frac12\cdot\frac14=\frac18.
$$
Su suma es $P(R)=\dfrac{3}{8}+\dfrac{1}{8}=\dfrac{4}{8}=\dfrac{1}{2}$.

**Información en sentido inverso.** La bola extraída es roja y se pide la probabilidad de que proceda de $U_1$, es decir, $P(U_1\mid R)$. Por la definición de probabilidad condicional
$$
P(U_1\mid R)=\frac{P(U_1\cap R)}{P(R)}=\frac{\frac{3}{8}}{\frac{1}{2}}=\frac{3}{8}\cdot2=\frac{6}{8}=\frac{3}{4}.
$$
El numerador es la probabilidad del camino que pasa por $U_1$ y el denominador es la suma de las probabilidades de los caminos que terminan en una bola roja. Se puede extraer una bola roja de ambas urnas, pero al obtenerla la probabilidad de $U_1$ pasa de $\dfrac{1}{2}$ a $\dfrac{3}{4}$, porque $U_1$ contiene más bolas rojas que $U_2$.
:::

## Variables y frecuencias

:::definizione{#variabili titolo="Qué se observa"}
Una encuesta estadística recopila datos sobre personas u objetos, llamados **unidades**.

- La **población** es el conjunto de todas las unidades que conciernen a la encuesta, por ejemplo, los estudiantes de una escuela.
- La **muestra** es la parte de la población realmente observada, por ejemplo los 50 estudiantes entrevistados.
- Una **variable** es la característica que se registra para cada unidad, como el color de los ojos o la estatura.

Hay dos tipos de variables.

- Una variable **cualitativa** toma como valores distintas categorías, por ejemplo, el color de los ojos o la especie de una planta.
- Una variable **cuantitativa** toma valores numéricos. Es **discreta** cuando sus valores se obtienen contando, como el número de libros prestados. Es **continua** cuando sus valores se obtienen midiendo y pueden ser cualquier número de un intervalo, como una masa o una duración.

La masa sigue siendo una variable continua aunque la balanza redondee la medida a $2{,}3\,\mathrm{kg}$. Una variable cualitativa sigue siendo cualitativa incluso cuando las categorías tienen códigos numéricos: si tres especies están etiquetadas como 1, 2 y 3, la media de los códigos no tiene sentido, porque la media se calcula solo para variables cuantitativas.
:::

:::definizione{#frequenze titolo="Frecuencias absolutas, relativas y acumuladas"}
Se pregunta a dieciséis estudiantes cuántos libros han tomado prestados en un mes. La tabla resume las respuestas, y $N=16$ es el número total de observaciones.

| Libros | Frecuencia absoluta | Frecuencia relativa | Frecuencia acumulada |
| :---: | :---: | :---: | :---: |
| 0 | 5 | $\dfrac{5}{16}$ | 5 |
| 1 | 7 | $\dfrac{7}{16}$ | 12 |
| 2 | 3 | $\dfrac{3}{16}$ | 15 |
| 3 | 1 | $\dfrac{1}{16}$ | 16 |

- La **frecuencia absoluta** de un valor es el número de veces que se produce. Se escribe $n_i$, donde el subíndice $i$ numera los valores: $n_1=5$, $n_2=7$ y así sucesivamente. Las frecuencias absolutas suman $N$, de hecho $5+7+3+1=16$.
- La **frecuencia relativa** de un valor es la fracción de los datos con ese valor, es decir, $f_i=\dfrac{n_i}{N}$. El valor 1 tiene una frecuencia relativa $\dfrac{7}{16}=0{,}4375$, es decir, $43{,}75\%$ de los datos. Las frecuencias relativas suman 1.
- La **frecuencia acumulada** hasta un valor es el número de observaciones menores o iguales a ese valor. Se obtiene sumando las frecuencias absolutas de la primera fila a la fila del valor: $5$, luego $5+7=12$, luego $12+3=15$, luego $15+1=16$. Al pasar a valores mayores, la frecuencia acumulada nunca disminuye y la última es igual a $N$.

La diferencia entre dos frecuencias acumulativas consecutivas es una frecuencia absoluta. Las frecuencias acumuladas hasta 2 y hasta 1 son 15 y 12, y, por tanto, el valor 2 se produce $15-12=3$ veces.

Las frecuencias acumuladas muestran qué valor ocupa cada lugar en la lista de datos en orden creciente. Por la frecuencia acumulada 5, los lugares 1 a 5 contienen el valor 0. Por la frecuencia acumulada 12, los lugares 6 a 12 contienen el valor 1. Por tanto, las dos posiciones centrales de los 16 datos, la octava y la novena, contienen el valor 1. El valor central se llama mediana y aquí es 1.

Una frecuencia absoluta se interpreta junto con el total al que se refiere: 12 estudiantes de 30 son $40\%$, mientras que 12 estudiantes de 60 son $20\%$.

Si un cuestionario permite varias respuestas, la misma persona se cuenta en varias categorías y la suma de las frecuencias excede el número de personas. De cada 10 personas, 7 eligen el cine y 6 eligen el deporte, con un total de $7+6=13$.
:::

## Media, mediana y variables

:::definizione{#media-mediana-e-variabili titolo="Media y ponderaciones"}
La **media aritmética** de $N$ datos numéricos es su suma dividida por $N$. Se escribe $\bar x$ y se lee «$x$ barra». Las cuatro calificaciones $6,7,8,7$ tienen una media de
$$
\bar x=\frac{6+7+8+7}{4}=\frac{28}{4}=7.
$$
Cuando los datos se resumen en una tabla de frecuencias, el valor $x_i$ se produce $n_i$ veces, y, por tanto, contribuye el producto $n_ix_i$ a la suma. La media es entonces
$$
\bar x=\frac{\sum_i n_ix_i}{\sum_i n_i}.
$$
El símbolo $\sum$, la letra sigma mayúscula griega, se lee "suma". El numerador es la suma de los productos $n_ix_i$ sobre todos los valores, y el denominador es la suma de las frecuencias, es decir, $N$. Para los libros de los 16 estudiantes, con valores $0,1,2,3$ y frecuencias $5,7,3,1$, esto da
$$
\bar x=\frac{5\cdot0+7\cdot1+3\cdot2+1\cdot3}{16}=\frac{0+7+6+3}{16}=\frac{16}{16}=1.
$$
En esta fórmula, las frecuencias también se denominan **pesos** y la media se llama **media ponderada**.

La media tiene la misma unidad que los datos y se encuentra entre el valor más pequeño y el más grande. A partir de la media y el número de observaciones se obtiene la suma de los datos, $N\cdot\bar x$. Por ejemplo, cuatro calificaciones de media 7 suman $4\cdot7=28$. Los datos individuales y la mediana, es decir, el valor central de los datos ordenados, no se pueden obtener. Los datos $4,4,4,16$ también tienen la suma 28 y la media 7, pero su valor central es 4, mientras que el de las calificaciones ordenadas $6,7,7,8$ es 7.
:::

:::esempio{titolo="Media conjunta de dos grupos"}
Un grupo de 10 estudiantes tiene una media de 18 y un grupo de 30 estudiantes tiene una media de 26. La suma de las puntuaciones del primer grupo es $10\cdot18=180$ y la del segundo es $30\cdot26=780$. La media de los 40 estudiantes es
$$
\bar x=\frac{180+780}{40}=\frac{960}{40}=24.
$$
El resultado es más cercano a 26 que a 18, porque el segundo grupo es más grande. La media de las dos medias, $\dfrac{18+26}{2}=22$, es diferente de 24. Los dos valores coinciden solo para grupos con el mismo número de observaciones, o con medias iguales.
:::

:::definizione{#mediana-moda titolo="Posición central y dispersión"}
La **mediana** es el valor en el posición central cuando los datos se escriben en orden creciente, incluyendo repeticiones.

- Si el número $N$ de datos es impar, la posición central es la número $\dfrac{N+1}{2}$. Para los 5 valores $3,5,5,8,9$, la posición central es la $\dfrac{5+1}{2}=3$ y la mediana es el tercer valor, es decir, 5.
- Si $N$ es par, las posiciones centrales son $\dfrac{N}{2}$ y $\dfrac{N}{2}+1$, y la mediana es la media de los dos valores que las ocupan. Para los 4 valores $3,5,6,8$, las posiciones centrales son la segunda y la tercera, y la mediana es $\dfrac{5+6}{2}=5{,}5$.

Al menos la mitad de los datos son menores o iguales a la mediana y al menos la mitad son mayores o iguales a ella. La mediana solo requiere que los datos se puedan ordenar, y, por tanto, también existe para categorías ordenadas como "bajo", "medio", "alto".

En el ejemplo de los libros de los 16 estudiantes, las posiciones centrales son $\dfrac{16}{2}=8$ y $\dfrac{16}{2}+1=9$. Las frecuencias acumuladas 5 y 12 indican que ambas posiciones contienen el valor 1, por lo que la mediana es $\dfrac{1+1}{2}=1$.

La mediana de los dos grupos combinados se calcula a partir de la lista completa de datos. Las medianas de cada grupo no bastan para determinarla. Los grupos $1,2,9$ y $3,4,5$ tienen medianas 2 y 4, y combinados tienen una mediana $\dfrac{3+4}{2}=3{,}5$. Los grupos $2,2,2$ y $4,4,4$ también tienen medianas 2 y 4, pero combinados tienen una mediana $\dfrac{2+4}{2}=3$.

La **moda** es el valor con mayor frecuencia. En los datos $3,5,5,8,9$, la moda es 5. Si varios valores alcanzan la frecuencia máxima, hay varias modas. Por ejemplo, en los datos $1,1,2,2,3$, las modas son 1 y 2.

El **rango** es la diferencia entre el valor más grande y el más pequeño y mide la **dispersión**, es decir, qué tan separados están los datos. Para los datos $3,5,5,8,9$ es $9-3=6$.
:::

:::esempio{titolo="Un valor alejado de los demás"}
Los datos $1,2,3,4,100$ tienen la mediana 3 y la media $\dfrac{1+2+3+4+100}{5}=\dfrac{110}{5}=22$. Reemplazando 100 con 200, la mediana permanece 3 y la media se convierte en $\dfrac{210}{5}=42$. Un valor lejos de los otros cambia la media y deja la mediana sin cambios, porque la media depende de la suma de todos los datos y la mediana solo del valor central.

Sumar 10 a cada valor da $11,12,13,14,110$. La mediana pasa de 3 a 13 y la media de 22 a 32. Ambas aumentan en 10 y el rango sigue siendo $110-11=99$.
:::

## Tablas y porcentajes

:::esempio{#tabelle-e-percentuali titolo="Casilla, total marginal y denominador"}
Una **tabla de doble entrada** clasifica las mismas unidades según dos variables, una en las filas y otra en las columnas. Aquí los 40 estudiantes inscritos en dos cursos, A y B, se clasifican por asistencia a una lección.

| Curso | Presente | No asistieron | Total |
| --- | ---: | ---: | ---: |
| A | 12 | 8 | 20 |
| B | 9 | 11 | 20 |
| Total | 21 | 19 | 40 |

Cada **celda** interior cuenta las unidades que cumplen a la vez la condición de la fila y la de la columna. Por ejemplo, hay 9 estudiantes del curso B presentes. Los **totales marginales**, en la última fila y en la última columna, cuentan las unidades con una sola característica: 21 estudiantes están presentes y 20 están inscritos en el curso B.

Un estudiante es elegido al azar, con la misma probabilidad para todos. Tres preguntas usan la misma celda con tres denominadores diferentes.

- La probabilidad de que el estudiante esté matriculado en el curso B *y* esté presente es $\dfrac{9}{40}$. El denominador es el total, porque no hay información disponible.
- La probabilidad de que el estudiante esté en el curso B *dado que* el estudiante está presente es $\dfrac{9}{21}=\dfrac{3}{7}$. El denominador es el total de asistentes, porque la información limita la elección a los 21 estudiantes presentes.
- La probabilidad de que el estudiante esté presente *dado que* el estudiante está en el curso B es $\dfrac{9}{20}$. El denominador es el total de los 20 estudiantes matriculados en el curso B.
:::

:::osservazione{#percentuali-dati titolo="Porcentajes, puntos porcentuales y redondeo"}
Un **porcentaje** es una frecuencia relativa multiplicada por 100. El símbolo $\%$ se lee "por ciento" y denota centésimas. Nueve de los 20 alumnos inscritos son $\dfrac{9}{20}=0{,}45$, es decir, $45\%$.

El cambio en un porcentaje se expresa de dos maneras. Supongamos que una proporción pasa del $20\%$ al $25\%$.

- La diferencia $25-20=5$ se mide en **puntos porcentuales**: la proporción ha aumentado en 5 puntos porcentuales.
- El **cambio relativo** compara la diferencia con el valor inicial. Es $\dfrac{25-20}{20}=\dfrac{5}{20}=0{,}25$, y, por tanto, la proporción ha aumentado en $25\%$.

Para combinar dos grupos, se suman los recuentos y se divide la suma entre el total de ambos grupos. Si en una clase aprueban 18 de 20 estudiantes ($90\%$) y en otra 15 de 30 ($50\%$), en conjunto hay $18+15=33$ aprobados de 50, es decir, $66\%$. La media de los dos porcentajes, $70\%$, daría un resultado distinto.

Los porcentajes publicados se redondean, por ejemplo, al número entero más cercano. Diez de cada 30 personas son $\dfrac{10}{30}=0{,}333\ldots$, es decir, $33.\overline3\%$, donde la barra sobre el dígito 3 significa que se repite sin fin. Redondeado, el porcentaje se convierte en $33\%$. Por eso $30\cdot0{,}33=9{,}9$ no es un número entero. El recuento es de 10, el único número entero que da $33\%$ de 30 personas después del redondeo.
:::

## Gráficos e interpretación

:::definizione{#grafici titolo="Barras, sectores e histogramas"}
Un gráfico estadístico representa las frecuencias por alturas, ángulos o áreas.

- Un **gráfico de barras** tiene una barra por categoría o valor, con una altura igual a la frecuencia, que se lee en el eje vertical. Las alturas son proporcionales a las frecuencias cuando el eje vertical comienza desde 0. Si el eje empieza en 40, las barras de frecuencias 50 y 60 tienen alturas de 10 y 20. La segunda parece el doble de alta que la primera, aunque la razón entre las frecuencias es $\dfrac{60}{50}=1{,}2$.
- Un **gráfico circular**, o diagrama de sectores, divide un círculo en sectores, uno por categoría, con el ángulo proporcional a la frecuencia. El círculo entero mide $360^\circ$, y, por tanto, un sector de $\theta$ grados (la letra griega $\theta$ se lee "theta") representa la fracción $\dfrac{\theta}{360}$ del total. Un sector de $90^\circ$ representa $\dfrac{90}{360}=\dfrac{1}{4}$ del total, es decir, $25\%$.
- Un **histograma** representa una variable cuantitativa cuyos valores se agrupan en intervalos, llamados **clases**. Cada clase es un rectángulo cuya base es el intervalo de clase, y la frecuencia de clase es el **área** del rectángulo.

La altura de un rectángulo del histograma se llama **densidad de frecuencia** y es la frecuencia dividida por el amplitud de la clase, es decir, por la longitud de su intervalo. Si todas las clases tienen la misma amplitud, las alturas son proporcionales a las frecuencias.

Cada valor pertenece a una sola clase. En la notación $[0,2)$, el símbolo $[$ indica que el extremo 0 pertenece a la clase y el símbolo $)$ indica que el extremo 2 queda excluido. Con las clases $[0,2)$ y $[2,5)$, el valor 2 solo pertenece a la segunda.

En la figura, el eje horizontal muestra la variable $x$ y el eje vertical la densidad $d$. La clase de 0 a 2 tiene anchura 2 y altura 6, y, por tanto, su frecuencia es $2\cdot6=12$. La clase de 2 a 5 tiene una anchura 3 y una altura 4, y, por tanto, su frecuencia es $3\cdot4=12$. Las dos clases contienen el mismo número de observaciones, aunque el primer rectángulo es más alto. La suma de las áreas es el número total de observaciones, $12+12=24$; si las áreas representan frecuencias relativas, la suma es 1. Un histograma muestra cuántas observaciones caen en cada clase y no mantiene los valores individuales, y, por tanto, su media exacta requiere la lista completa.

::grafico{poligoni="0,0 2,0 2,6 0,6;2,0 5,0 5,4 2,4" xmin=-0.5 xmax=5.5 ymin=-0.5 ymax=7 nomi="x,d" titolo="Clases de amplitudes dos y tres con áreas iguales y alturas distintas."}
:::

:::osservazione{#campioni titolo="Qué se puede concluir a partir de los datos"}
Los cálculos en una tabla o un gráfico describen los datos recopilados. Las conclusiones que van más allá dependen de cómo se obtuvieron los datos.

- **Frecuencia observada y probabilidad.** Supongamos que al lanzar 10 veces una moneda equilibrada salen 7 caras. La frecuencia relativa observada del resultado «cara» es $\dfrac{7}{10}$. La probabilidad de obtener cara en el próximo lanzamiento sigue siendo $\dfrac{1}{2}$, porque la moneda está equilibrada y los lanzamientos son independientes. La frecuencia observada describe los 10 lanzamientos realizados.
- **Elección de la muestra.** El resultado de la muestra permite estimar el valor correspondiente a la población cuando la muestra se elige al azar y cada unidad tiene la misma probabilidad de formar parte de ella. Una encuesta deportiva abierta a cualquier persona es respondida principalmente por personas interesadas, y, por tanto, la proporción de personas que hacen deporte es mayor en la muestra que en la población, incluso con muchas respuestas.
- **Falta de respuestas.** Supongamos que se pregunta a 100 personas, 80 responden y 50 están a favor. Si los 20 que no respondieron fueran todos en contra, los que estaban a favor serían 50 de 100. Si todos estuvieran a favor, habría $50+20=70$ de cada 100. La proporción de los que están a favor entre las 100 personas es, por tanto, entre $50\%$ y $70\%$.
- **Relación y causa.** Supongamos que en los meses con mayores ventas de helados se registran más casos de quemaduras solares. Las dos variables aumentan juntas porque ambas dependen de una tercera, el número de días soleados. Una relación entre dos variables no prueba por sí misma que una cause la otra.
- **Totales y subgrupos.** La comparación entre dos porcentajes puede invertirse cuando se combinan subgrupos de tamaños muy distintos, ya que el resultado global también depende de sus tamaños.
:::

:::esempio{titolo="Una comparación que se invierte al agrupar los datos"}
Dos métodos de estudio, A y B, se prueban en preguntas fáciles y difíciles. Cada celda muestra el número de preguntas resueltas respecto al total de preguntas intentadas (datos del ejercicio).

| Preguntas | Método A | Método B |
| --- | :---: | :---: |
| Fáciles | 9 de 10 ($90\%$) | 80 de 100 ($80\%$) |
| Difíciles | 30 de 100 ($30\%$) | 2 de 10 ($20\%$) |
| Total | 39 de 110 (alrededor de $35\%$) | 82 de 110 (alrededor de $75\%$) |

El método A tiene el porcentaje más alto en las preguntas fáciles y difíciles, mientras que B prevalece en el total. La comparación se invierte porque con B casi solo se intentaron preguntas fáciles y con A casi solo preguntas difíciles.
:::
