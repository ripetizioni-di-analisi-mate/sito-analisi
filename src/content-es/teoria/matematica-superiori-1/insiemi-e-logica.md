---
titolo: "Conjuntos y lógica elemental"
sommario: "Operaciones con conjuntos y recuento de elementos, relaciones y funciones, condiciones necesarias y suficientes, negaciones y contraejemplos."
---

## Elementos y subconjuntos

:::definizione{#concetti titolo="Pertenencia e inclusión"}
Un **conjunto** es una agrupación de objetos que permite determinar, para cada objeto, si forma parte de ella o no. Los objetos que forman parte del conjunto se llaman **elementos**. Un conjunto se representa con una letra mayúscula y sus elementos se escriben entre llaves, separados por punto y coma. El orden en que se escriben no importa, de modo que $\{1;2;3\}$ y $\{3;1;2\}$ son el mismo conjunto.

El símbolo $\in$ se lee «pertenece a». La expresión $x\in A$ indica que $x$ es un elemento de $A$. El símbolo $\notin$ se lee «no pertenece a». Para $A=\{1;2;3\}$ se cumple que $2\in A$ y $5\notin A$.

Hay dos formas de definir un conjunto.

- Por extensión, es decir, enumerando todos sus elementos, como en $A=\{1;2;3\}$.
- Por comprensión, es decir, indicando la condición que cumplen sus elementos, como en $A=\{x\in\mathbb Z\mid 1\le x<4\}$.

En la segunda notación, la barra vertical se lee «tal que». El símbolo $\mathbb Z$ representa el conjunto de los números enteros $\ldots,-2,-1,0,1,2,\ldots$, entre los que se buscan los elementos. La desigualdad $1\le x<4$ determina qué enteros se seleccionan. El signo $\le$ se lee «menor o igual que» e incluye el $1$, mientras que el signo $<$ excluye el $4$. Los enteros que cumplen la condición son $1$, $2$ y $3$, por lo que las dos expresiones representan el mismo conjunto.

Un conjunto $A$ es un **subconjunto** de $B$ cuando todo elemento de $A$ pertenece también a $B$. Se escribe $A\subseteq B$ y se lee «$A$ está incluido en $B$». Esta relación se llama inclusión. Por ejemplo, $\{1;3\}\subseteq\{1;2;3\}$. Si además existe algún elemento de $B$ que no pertenece a $A$, la inclusión es propia y se escribe $A\subsetneq B$. En el ejemplo, la inclusión es propia porque $2$ pertenece al segundo conjunto y no al primero.

El **universo** $U$ es el conjunto de todos los objetos que se consideran en un problema. El conjunto vacío $\varnothing$ es el conjunto que tiene cero elementos y es subconjunto de cualquier conjunto $B$. En efecto, para refutar la inclusión $\varnothing\subseteq B$ haría falta un elemento de $\varnothing$ que no perteneciera a $B$, pero $\varnothing$ carece de elementos.
:::

:::esempio{titolo="Identificar una propiedad y una inclusión"}
Sea $U=\{0;1;2;3;4;5;6;7\}$. Un múltiplo de $2$ es un número que se obtiene multiplicando $2$ por un entero, y lo mismo ocurre con los múltiplos de $4$. Sean $B$ el conjunto de los múltiplos de $2$ en $U$ y $A$ el conjunto de los múltiplos de $4$ en $U$.

Como $0=4\cdot0$, el cero es múltiplo de $4$ y pertenece a $A$. Se obtienen $A=\{0;4\}$ y $B=\{0;2;4;6\}$.

Todo múltiplo de $4$ se escribe $4k$, donde $k$ es un entero. Como $4k=2(2k)$, ese mismo número también es el producto de $2$ por el entero $2k$, por lo que es múltiplo de $2$ y pertenece a $B$. De ahí se deduce que $A\subseteq B$. El número $2$ pertenece a $B$ y no pertenece a $A$, por lo que la inclusión es propia y $A\subsetneq B$.

En la figura, los números $1$, $3$, $5$, $7$ son los elementos de $U$ que quedan fuera de $B$.

::venn{tipo="incluso" nomi="B,A" zone="ab" universo=1 elementi="a:2,6;ab:0,4;u:1,3,5,7" titolo="La región de $A$ está contenida en la de $B$"}
:::

::::teorema{#doppia-inclusione titolo="Igualdad por doble inclusión"}
Dos conjuntos son iguales cuando tienen los mismos elementos. Dos conjuntos $A$ y $B$ son iguales si y solo si $A\subseteq B$ y $B\subseteq A$. La expresión «si y solo si» indica que cada una de las dos afirmaciones es verdadera exactamente cuando lo es la otra. Este criterio resulta útil cuando un mismo conjunto se describe mediante propiedades expresadas de distintas formas.

:::dimostrazione
Si $A=B$, los dos conjuntos tienen los mismos elementos, de modo que cada elemento de uno pertenece también al otro y se cumplen las dos inclusiones. Recíprocamente, si se cumplen las dos inclusiones, todo elemento de $A$ pertenece a $B$ por la primera inclusión y todo elemento de $B$ pertenece a $A$ por la segunda. Por tanto, los conjuntos tienen los mismos elementos.
:::
::::

:::attenzione
El símbolo $\in$ relaciona un elemento con un conjunto, mientras que $\subseteq$ relaciona dos conjuntos.

Sea $A=\{0;2\}$. El cero es un elemento de $A$, por lo que $0\in A$. En cambio, la expresión $\{0\}$ designa el conjunto cuyo único elemento es el cero. El conjunto $\{0\}$ es un subconjunto de $A$ porque su único elemento pertenece a $A$, y se escribe $\{0\}\subseteq A$.

El conjunto $\varnothing$ tiene cero elementos, mientras que $\{0\}$ tiene un elemento, por lo que son distintos.

Un conjunto puede ser un elemento de otro conjunto. En $C=\{\varnothing;4\}$ hay dos elementos, el conjunto vacío y el número $4$, por lo que $\varnothing\in C$.
:::

## Unión, intersección y diferencia

:::definizione{#regole titolo="Operaciones y pertenencia"}
Sean $A$ y $B$ dos subconjuntos del universo $U$. A partir de $A$ y $B$ se construyen cuatro nuevos conjuntos.

- La **unión** $A\cup B$ reúne los elementos que pertenecen al menos a uno de los dos conjuntos, incluidos los que pertenecen a ambos.
- La **intersección** $A\cap B$ reúne los elementos comunes, es decir, los que pertenecen tanto a $A$ como a $B$.
- La diferencia $A\setminus B$ reúne los elementos de $A$ que no pertenecen a $B$.
- El **complementario** $A^c=U\setminus A$ comprende todos los elementos de $U$ que no pertenecen a $A$.

Para $U=\{1;2;3;4;5\}$, $A=\{1;2;3\}$ y $B=\{3;4\}$ se obtiene
$$
\begin{aligned}
A\cup B&=\{1;2;3;4\},& A\cap B&=\{3\},\\[6pt]
A\setminus B&=\{1;2\},& A^c&=\{4;5\}.
\end{aligned}
$$
El complementario depende de $U$, mientras que para determinar la diferencia $A\setminus B$ basta con conocer los conjuntos $A$ y $B$.

Cada elemento $x$ de $U$ se encuentra en exactamente una de las cuatro regiones determinadas por $A$ y $B$. La tabla distingue las regiones incluso cuando alguna de ellas está vacía.

| Pertenencia a $A$ | Pertenencia a $B$ | Región de $x$ |
|---|---|---|
| $x\in A$ | $x\in B$ | $x\in A\cap B$ |
| $x\in A$ | $x\notin B$ | $x\in A\setminus B$ |
| $x\notin A$ | $x\in B$ | $x\in B\setminus A$ |
| $x\notin A$ | $x\notin B$ | $x\in U\setminus(A\cup B)$ |

La unión reúne las tres primeras regiones. Si se pide que un elemento pertenezca a «exactamente uno de los dos conjuntos», solo se consideran la segunda región y la tercera. Dos conjuntos se llaman **disjuntos** cuando la primera región está vacía, es decir, cuando $A\cap B=\varnothing$.
:::

:::esempio{titolo="Cuatro regiones con elementos dados"}
Sean $U=\{-2;0;1;2;3;4;5\}$, $A=\{-2;0;3\}$ y $B=\{0;2;4\}$. El número $0$ es el único elemento común, por lo que $A\cap B=\{0\}$. Para obtener la unión se conservan todos los elementos de $A$ y de $B$ se añaden solo $2$ y $4$, porque $0$ ya figura en el primer conjunto. Se obtiene $A\cup B=\{-2;0;2;3;4\}$.

::venn{tipo="due" zone="a,ab,b" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="La unión comprende las tres regiones interiores a los círculos"}

Para hallar la diferencia $A\setminus B$ se parte de $A$ y se elimina el elemento $0$, que también pertenece a $B$. Se obtiene $A\setminus B=\{-2;3\}$. Al invertir el orden, se parte de $B$ y se vuelve a eliminar $0$, por lo que $B\setminus A=\{2;4\}$.

::venn{tipo="due" zone="b" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="Para hallar la diferencia $B\setminus A$ se parte del círculo de $B$"}

Para hallar el complementario de $A$ se parte de $U$ y se eliminan $-2$, $0$ y $3$. Se obtiene $U\setminus A=\{1;2;4;5\}$. El complementario comprende $2$ y $4$, que pertenecen a $B$, además de los elementos que quedan fuera de ambos conjuntos. Los dos números que quedan fuera de ambos son $1$ y $5$.

::venn{tipo="due" zone="b,u" universo=1 elementi="a:-2,3;ab:0;b:2,4;u:1,5" titolo="El complementario de $A$ comprende todas las regiones exteriores a su círculo"}
:::

:::esempio{titolo="Cuando la intersección es vacía"}
En $U=\{1;2;3;4;5;6\}$, sean $P$ el conjunto de los números pares y $D$ el de los impares, es decir, $P=\{2;4;6\}$ y $D=\{1;3;5\}$. Al dividir un entero entre $2$ se obtiene un único resto. El resto es $0$ para los pares y $1$ para los impares. Por tanto, ningún número es a la vez par e impar y los dos conjuntos son disjuntos. Como todo número de $U$ es par o impar, su unión es todo $U$.

::venn{tipo="disgiunti" nomi="P,D" zone="a,b" universo=1 elementi="a:2,4,6;b:1,3,5" titolo="La paridad divide $U$ en dos conjuntos disjuntos"}
:::

## Recuento de los elementos de cada región

::::teorema{#metodo titolo="La fórmula de la unión"}
Un conjunto es finito cuando se pueden contar sus elementos hasta llegar al último. Dados dos conjuntos finitos $A$ y $B$, se representa mediante $|A|$ el número de elementos de $A$, llamado también cardinal de $A$. Para $A=\{1;2;3\}$ se tiene $|A|=3$. Se cumple la fórmula
$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$
La suma $|A|+|B|$ cuenta dos veces los elementos comunes, una vez en $A$ y otra en $B$. Al restar $|A\cap B|$, cada elemento se cuenta una sola vez. Para $A=\{1;2;3\}$ y $B=\{3;4\}$, la unión es $\{1;2;3;4\}$ y la fórmula da $3+2-1=4$.

Los tres datos de la derecha determinan el número total de personas que cumplen al menos una de las dos condiciones. Cuando se conoce el total $|A\cup B|$, se despeja $|A\cap B|$ en la misma fórmula y se obtiene $|A\cap B|=|A|+|B|-|A\cup B|$.

:::dimostrazione
Para contar los elementos de la unión se parte de $A$ y se añaden solo los elementos de $B\setminus A$, ya que son los únicos elementos de $B$ que quedan por contar. Por tanto, $|A\cup B|=|A|+|B\setminus A|$. El conjunto $B$ se divide en la parte común $A\cap B$ y la parte exterior $B\setminus A$, que son disjuntas. En consecuencia, $|B|=|A\cap B|+|B\setminus A|$, es decir, $|B\setminus A|=|B|-|A\cap B|$. Al sustituir este valor en la suma $|A|+|B\setminus A|$ se obtiene la fórmula.
:::
::::

:::esempio{titolo="De la región exterior a la intersección"}
De un total de $30$ estudiantes, $17$ asisten al taller de teatro y $14$ al de música. Cinco estudiantes no asisten a ningún taller. Se designa por $T$ el conjunto de quienes asisten al taller de teatro y por $M$ el conjunto de quienes asisten al de música. Los cinco estudiantes que no asisten a ningún taller quedan fuera de la unión $T\cup M$, por lo que el número de quienes participan en al menos uno de los dos es $30-5=25$. De la fórmula de la unión se deduce
$$
\begin{aligned}
|T\cap M|&=|T|+|M|-|T\cup M|\\[6pt]
&=17+14-25\\[6pt]
&=6.
\end{aligned}
$$
Seis estudiantes asisten a ambos talleres. En la región de quienes solo asisten al de teatro quedan $17-6=11$ estudiantes y en la de quienes solo asisten al de música quedan $14-6=8$. Quienes asisten a exactamente un taller se encuentran en una de estas dos regiones, por lo que el total que se pediría en ese caso sería $11+8=19$. Las cuatro regiones abarcan toda la clase, ya que $11+6+8+5=30$.

En la figura, cada número indica el cardinal de una región.

::venn{tipo="due" nomi="T,M" zone="a,b" universo=1 elementi="a:11;ab:6;b:8;u:5" titolo="Los estudiantes de las dos regiones coloreadas asisten a exactamente un taller"}
:::

:::osservazione{titolo="Comprobación de la compatibilidad de los recuentos"}
Sean $A$ y $B$ subconjuntos de un universo finito $U$. La intersección está contenida en cada uno de los dos conjuntos, por lo que tiene como máximo tantos elementos como el menor de los dos. Se escribe $|A\cap B|\le\min(|A|,|B|)$, donde $\min$ indica el menor de los dos números.

La unión está contenida en $U$, por lo que $|A\cup B|\le |U|$. Por la fórmula de la unión, esta desigualdad se escribe $|A|+|B|-|A\cap B|\le|U|$, de donde se deduce que $|A\cap B|\ge |A|+|B|-|U|$.

Si en un grupo de $20$ personas hay $14$ que utilizan un servicio y $12$ que utilizan otro, al menos $14+12-20=6$ utilizan ambos servicios y como máximo $12$ utilizan los dos. Si se atribuyeran $4$ personas a la intersección, la unión tendría $14+12-4=22$ personas. El grupo tiene $20$, por lo que ese dato es incompatible con el universo dado.
:::

## Operaciones compuestas y leyes de De Morgan

::::teorema{#applicazioni titolo="Complementario de las operaciones"}
Un elemento queda fuera de la unión de dos conjuntos cuando queda fuera de ambos. Un elemento queda fuera de la intersección cuando queda fuera de al menos uno de los dos conjuntos. Estas dos reglas se llaman leyes de De Morgan. Si $A$ y $B$ son subconjuntos de $U$, se escriben
$$
\begin{aligned}
(A\cup B)^c&=A^c\cap B^c,\\[6pt]
(A\cap B)^c&=A^c\cup B^c.
\end{aligned}
$$
Estas leyes permiten expresar condiciones como «ninguna de las dos condiciones se cumple» mediante los complementarios correspondientes a cada condición.

:::dimostrazione
Se demuestra que los dos conjuntos de cada igualdad tienen los mismos elementos. Sea $x$ un elemento de $U$. Pertenecer a $(A\cup B)^c$ significa estar fuera de la unión, es decir, fuera de ambos conjuntos. Esto equivale a pertenecer tanto a $A^c$ como a $B^c$ y, por tanto, a $A^c\cap B^c$.

Para la segunda igualdad, $x$ pertenece a $(A\cap B)^c$ cuando queda fuera de la parte común. En ese caso falla al menos una de las dos pertenencias, es decir, $x\notin A$ o $x\notin B$. Esto equivale a exigir que $x$ pertenezca al menos a uno de los complementarios y, por tanto, a $A^c\cup B^c$. En ambos casos, la equivalencia se cumple para todo $x$ de $U$, por lo que los dos conjuntos son iguales.
:::
::::

:::esempio{titolo="Fuera de la parte común"}
Sean $U=\{0;1;2;3;4;5;6\}$, $A=\{0;2;4;6\}$ y $B=\{4;5;6\}$. Los elementos comunes son $4$ y $6$, por lo que $A\cap B=\{4;6\}$. Al eliminar $4$ y $6$ de $U$ se obtiene el complementario $(A\cap B)^c=\{0;1;2;3;5\}$.

Se obtiene el mismo conjunto si se calculan primero los complementarios y después la unión. Se tiene $A^c=\{1;3;5\}$ y $B^c=\{0;1;2;3\}$, por lo que $A^c\cup B^c=\{0;1;2;3;5\}$. El número $5$ pertenece a $B$ y queda fuera de $A$, por lo que permanece en el complementario de la intersección.

::venn{tipo="due" zone="a,b,u" ambiente="U" elementi="a:0,2;ab:4,6;b:5;u:1,3" titolo="Fuera de la intersección quedan tres regiones de $U$"}
:::

::::teorema{#distributiva titolo="Propiedad distributiva de la intersección respecto de la unión"}
En una expresión con varias operaciones se efectúa primero la operación escrita entre paréntesis. Para tres subconjuntos $A,B,C$ de $U$ se cumple
$$
A\cap(B\cup C)=(A\cap B)\cup(A\cap C).
$$
La expresión situada a la izquierda del signo igual se llama primer miembro y la situada a la derecha, segundo miembro.

:::dimostrazione
Se demuestran las dos inclusiones y la igualdad se deduce de la doble inclusión. Un elemento del primer miembro está en $A$ y en al menos uno de los conjuntos $B$ y $C$. Si pertenece a $B$, está en $A\cap B$. Si pertenece a $C$, está en $A\cap C$. Por tanto, pertenece a la unión del segundo miembro. Recíprocamente, un elemento del segundo miembro pertenece a una de las dos intersecciones. Esto garantiza que pertenece a $A$ y al menos a uno de los conjuntos $B$ y $C$ y, por tanto, al primer miembro.
:::

También se cumple $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$. Para pertenecer a ambas uniones basta con estar en $A$. Si un elemento queda fuera de $A$, tiene que estar tanto en $B$ como en $C$, es decir, en $B\cap C$. En ambos casos, el elemento pertenece a $A\cup(B\cap C)$.
::::

:::esempio{titolo="Una condición común a dos posibilidades"}
Sean $A=\{1;2;3;4\}$, $B=\{2;3;5\}$ y $C=\{3;4;5;6\}$. Primero se calcula la unión $B\cup C=\{2;3;4;5;6\}$. Los elementos de $A$ que pertenecen a esta unión son $2$, $3$ y $4$, por lo que $A\cap(B\cup C)=\{2;3;4\}$.

Al aplicar la propiedad distributiva se calculan primero $A\cap B=\{2;3\}$ y $A\cap C=\{3;4\}$ y después se halla su unión. Se obtiene de nuevo $\{2;3;4\}$. El número $3$ cumple las dos condiciones posibles y aparece una sola vez en el resultado.

En la figura, el universo también incluye el $7$, que queda fuera de los tres conjuntos.

::venn{tipo="tre" zone="ab,ac,abc" universo=1 elementi="a:1;ab:2;ac:4;abc:3;bc:5;c:6;u:7" titolo="Están coloreadas las partes de $A$ contenidas en al menos uno de los conjuntos $B$ y $C$"}
:::

## Pares, producto cartesiano y relaciones

:::definizione{#relazioni titolo="Pares ordenados y producto cartesiano"}
Un **par ordenado** $(a;b)$ está formado por dos objetos escritos en un orden fijo. El objeto $a$ es la primera coordenada y $b$ es la segunda. Los pares $(a;b)$ y $(c;d)$ coinciden cuando se cumplen las dos condiciones
$$
\begin{cases}
a=c\\
b=d
\end{cases}
$$
Por tanto, los pares $(1;2)$ y $(2;1)$ son distintos, mientras que los conjuntos $\{1;2\}$ y $\{2;1\}$ son iguales.

El **producto cartesiano** $A\times B$ es el conjunto de todos los pares cuya primera coordenada pertenece a $A$ y cuya segunda coordenada pertenece a $B$. Una **relación** de $A$ en $B$ es un subconjunto de $A\times B$, es decir, una selección de algunos de estos pares.

Si $A$ y $B$ son finitos, cada elemento de $A$ da lugar a exactamente $|B|$ pares, uno por cada elemento de $B$. Los pares generados por dos elementos distintos de $A$ tienen primeras coordenadas distintas, por lo que son pares distintos. Por eso se suman todos los recuentos y se obtiene $|A\times B|=|A|\,|B|$. Si uno de los dos conjuntos es vacío, no hay ninguna posibilidad de elegir una de las dos coordenadas. Por tanto, no se forma ningún par y el producto es vacío.
:::

:::esempio{titolo="Seis pares y una relación"}
Sean $A=\{-1;2\}$ y $B=\{0;1;3\}$. El producto $A\times B$ tiene $2\cdot3=6$ pares. Los pares cuya primera coordenada es $-1$ son $(-1;0)$, $(-1;1)$ y $(-1;3)$. Los otros tres tienen como primera coordenada $2$ y son $(2;0)$, $(2;1)$ y $(2;3)$.

La relación que exige $a<b$ conserva los tres pares con $a=-1$, porque $-1$ es menor que $0$, que $1$ y que $3$. De los pares con $a=2$ conserva solo $(2;3)$ porque $2<3$, mientras que $2<0$ y $2<1$ son falsas. Por tanto, la relación es $\{(-1;0);(-1;1);(-1;3);(2;3)\}$.

Para decidir si $(3;2)$ pertenece a la relación, se comprueban primero las coordenadas. Como $3\notin A$, el par ni siquiera pertenece al producto $A\times B$.

En el plano cartesiano, el par $(a;b)$ corresponde al punto al que se asigna el valor $a$ en el eje horizontal $x$ y el valor $b$ en el eje vertical $y$. La primera coordenada de un punto se llama abscisa y la segunda, ordenada. Los tres puntos de abscisa $-1$ están en una recta vertical y los tres puntos de abscisa $2$, en otra.

::grafico{xmin=-2 xmax=3 ymin=-1 ymax=4 punti="-1,0;-1,1;-1,3;2,0;2,1;2,3" titolo="Los seis puntos de $A\times B$ se distribuyen en dos rectas verticales"}
:::

## Relaciones que son funciones

:::definizione{#funzioni titolo="Dominio, codominio e imágenes"}
Una **función** $f$ de $A$ en $B$ es una relación que asigna a cada elemento $a$ de $A$ un único elemento de $B$. Este elemento se llama imagen de $a$ y se representa por $f(a)$, que se lee «$f$ de $a$». El conjunto $A$ es el **dominio** y $B$ es el **codominio**. Se escribe $f:A\to B$. La flecha $\mapsto$ relaciona un elemento con su imagen y $a\mapsto f(a)$ se lee «$a$ se transforma en $f(a)$».

También se puede definir una función mediante una fórmula. Para la función $f(x)=2x+3$, la imagen de $-1$ se calcula sustituyendo el valor $-1$ en lugar de $x$, y se obtiene $f(-1)=2\cdot(-1)+3=1$. Cuando el dominio y el codominio son el conjunto $\mathbb R$ de los números reales, es decir, de todos los números que se representan en la recta, se escribe $f:\mathbb R\to\mathbb R$.

El conjunto imagen $f(A)$ reúne los elementos de $B$ que se obtienen efectivamente como imagen de algún elemento de $A$.

Para comprobar si una relación finita es una función, se agrupan los pares según su primera coordenada. La relación es una función cuando cada elemento del dominio aparece como primera coordenada en exactamente un par.
:::

:::esempio{titolo="El codominio incluye valores que la función no alcanza"}
Sean $A=\{0;1;2\}$ y $B=\{1;3;5;8\}$ y considérese la regla $f(x)=2x+1$. Las imágenes son
$$
\begin{aligned}
f(0)&=2\cdot0+1=1,\\[6pt]
f(1)&=2\cdot1+1=3,\\[6pt]
f(2)&=2\cdot2+1=5.
\end{aligned}
$$
La regla da lugar a los pares $(0;1)$, $(1;3)$, $(2;5)$. Cada elemento de $A$ aparece una sola vez como primera coordenada y todas las segundas coordenadas pertenecen a $B$, por lo que la regla define una función de $A$ en $B$. El codominio contiene también el $8$, que no es imagen de ningún elemento, mientras que el conjunto imagen es $f(A)=\{1;3;5\}$.

En la gráfica, a cada valor dado de $x$ le corresponde un único punto.

::grafico{xmin=-1 xmax=3 ymin=0 ymax=9 punti="0,1;1,3;2,5" titolo="La gráfica contiene solo los puntos correspondientes al dominio dado"}
:::

:::attenzione
Sean $A=\{0;1;2\}$ y $B=\{3;4\}$.

- La relación $\{(0;3);(1;4)\}$ omite el $2$, es decir, ningún par tiene $2$ como primera coordenada. Por tanto, estos pares no definen una función de $A$ en $B$.
- La relación $\{(0;3);(0;4);(1;3);(2;3)\}$ asigna dos imágenes a $0$, por lo que no define una función por un motivo distinto.
- La relación $\{(0;3);(1;3);(2;4)\}$, en cambio, cumple ambas condiciones y es una función.

En la tercera relación, los dos elementos $0$ y $1$ tienen la misma imagen $3$. Esto está permitido porque a cada uno de ellos se le asigna un único valor.
:::

## Proposiciones y tablas de verdad

:::definizione{#esempi titolo="Proposiciones y conectivas"}
Una **proposición**, también llamada enunciado, es una oración de la que se puede decir si es verdadera o falsa. Verdadero y falso son los dos valores de verdad. «$7$ es par» es una proposición falsa. La expresión «$x>3$» depende del valor de $x$, por lo que solo se convierte en una proposición cuando se asigna un valor a $x$. Con $x=5$, el enunciado resultante, «$5>3$», es verdadero.

Las letras $p$ y $q$ representan proposiciones. Una **conectiva** es un símbolo que permite formar una nueva proposición a partir de una o dos proposiciones dadas.

- La conjunción $p\land q$ se lee «$p$ y $q$». Es verdadera cuando $p$ y $q$ son ambas verdaderas.
- La disyunción $p\lor q$ se lee «$p$ o $q$». Es verdadera cuando al menos una de las proposiciones $p$ y $q$ es verdadera.
- La negación $\neg p$ se lee «no $p$». Intercambia los dos valores, por lo que es verdadera cuando $p$ es falsa y es falsa cuando $p$ es verdadera.

Una **tabla de verdad** enumera, una por fila, todas las combinaciones de los valores de $p$ y $q$ junto con el valor de las proposiciones compuestas.

| $p$ | $q$ | $p\land q$ | $p\lor q$ | $\neg p$ |
|---|---|---|---|---|
| V | V | V | V | F |
| V | F | F | V | F |
| F | V | F | V | V |
| F | F | F | F | V |

Al leer las filas, **V** significa verdadero y **F**, falso. En la primera fila, $p$ y $q$ son ambas verdaderas y la disyunción es verdadera, por lo que la «o» representada por $\lor$ es inclusiva, es decir, comprende el caso en que se cumplen ambas proposiciones. El enunciado «exactamente una de las dos proposiciones $p$ y $q$ es verdadera» corresponde solo a las dos filas centrales.
:::

:::esempio{titolo="Lectura de una expresión compuesta"}
Sean $p$ el enunciado «$9$ es impar» y $q$ el enunciado «$9$ es mayor que $10$». El primero es verdadero y el segundo es falso.

Para evaluar la expresión $p\land\neg q$, primero se calcula $\neg q$. Como $q$ es falsa, $\neg q$ es verdadera. Las proposiciones $p$ y $\neg q$ son ambas verdaderas, por lo que $p\land\neg q$ es verdadera.

Para evaluar la expresión $\neg(p\land q)$, primero se calcula la conjunción $p\land q$. Como $q$ es falsa, $p\land q$ es falsa, de donde se deduce que $\neg(p\land q)$ es verdadera.

Con estos valores de $p$ y $q$, las dos expresiones tienen el mismo valor. Dos expresiones se llaman **equivalentes** cuando tienen el mismo valor en todas las filas de la tabla.

| $p$ | $q$ | $p\land\neg q$ | $\neg(p\land q)$ |
|---|---|---|---|
| V | V | F | F |
| V | F | V | V |
| F | V | F | V |
| F | F | F | V |

En la cuarta fila, donde $p$ y $q$ son ambas falsas, la primera expresión es falsa y la segunda es verdadera. Por tanto, las dos expresiones no son equivalentes. La coincidencia en una sola fila no permite establecer la equivalencia.
:::

## Implicación, recíproca y contrarrecíproca

::::teorema{#problemi titolo="Condición suficiente y condición necesaria"}
La **implicación** $p\Rightarrow q$ se lee «si $p$, entonces $q$» o «$p$ implica $q$». La proposición $p$ es la hipótesis y $q$ es la conclusión. La implicación $p\Rightarrow q$ es falsa exactamente cuando $p$ es verdadera y $q$ es falsa.

| $p$ | $q$ | $p\Rightarrow q$ | $\neg q$ | $\neg p$ | $\neg q\Rightarrow\neg p$ |
|---|---|---|---|---|---|
| V | V | V | F | F | V |
| V | F | F | V | F | F |
| F | V | V | F | V | V |
| F | F | V | V | V | V |

Considérese el enunciado «si un entero es múltiplo de $4$, entonces es par». El número $8$ es múltiplo de $4$ y es par, como en la primera fila. El número $6$ es par sin ser múltiplo de $4$, como en la tercera fila. El número $3$ corresponde a la cuarta fila. Ninguno de los tres refuta el enunciado. Solo lo refutaría un múltiplo impar de $4$, que corresponde a la segunda fila.

Si se cumple $p\Rightarrow q$, $p$ es condición **suficiente** para $q$, porque basta con que $p$ sea verdadera para que se cumpla $q$. Además, $q$ es condición **necesaria** para $p$, porque cuando $q$ es falsa, $p$ también es falsa. En el ejemplo, ser múltiplo de $4$ es suficiente para ser par y ser par es necesario para ser múltiplo de $4$.

La **contrarrecíproca** de $p\Rightarrow q$ es la implicación $\neg q\Rightarrow\neg p$. La contrarrecíproca siempre tiene el mismo valor de verdad que la implicación original.

:::dimostrazione
Una implicación solo es falsa cuando su hipótesis es verdadera y su conclusión es falsa. La contrarrecíproca tiene como hipótesis $\neg q$ y como conclusión $\neg p$, por lo que es falsa cuando $\neg q$ es verdadera y $\neg p$ es falsa, es decir, cuando $q$ es falsa y $p$ es verdadera. Es el mismo caso en el que $p\Rightarrow q$ es falsa. Las dos implicaciones son falsas en el mismo caso y verdaderas en los demás, por lo que son equivalentes. En la tabla coinciden la tercera columna y la sexta.
:::
::::

:::esempio{titolo="El sentido del criterio"}
Todo entero múltiplo de $12$ es múltiplo de $4$. En efecto, un múltiplo de $12$ se escribe $12k$ con $k$ entero, y de la expresión $12k=4(3k)$ se deduce la divisibilidad por $4$. Por tanto, ser múltiplo de $12$ es suficiente para ser múltiplo de $4$.

La **recíproca** de una implicación se obtiene intercambiando la hipótesis y la conclusión. Aquí la recíproca afirma que todo múltiplo de $4$ es múltiplo de $12$. Un **contraejemplo** es un caso que cumple la hipótesis de un enunciado y no su conclusión, y un solo contraejemplo basta para demostrar que el enunciado es falso. El entero $8$ es múltiplo de $4$ porque $8=4\cdot2$ y no es múltiplo de $12$. El entero $8$ cumple la hipótesis de la recíproca y no la conclusión, por lo que es un contraejemplo y la recíproca es falsa.

En cambio, la contrarrecíproca del criterio inicial dice que todo entero que no sea múltiplo de $4$ tampoco es múltiplo de $12$.

La expresión $a\mid b$ se lee «$a$ divide a $b$» e indica que $b$ es múltiplo de $a$. La expresión $a\nmid b$ se lee «$a$ no divide a $b$». Con estos símbolos, $4\mid 8$ y $12\nmid 8$. Aquí la barra tiene un significado distinto del que tiene al escribir un conjunto, donde se lee «tal que».
:::

## Cuantificadores y negaciones

:::definizione{#quantificatori titolo="Todos, al menos uno, ninguno"}
Sea $D$ un conjunto y sea $P(x)$ una propiedad de los elementos de $D$, es decir, una oración que pasa a ser verdadera o falsa cuando se sustituye $x$ por un elemento de $D$. Los **cuantificadores** son los dos símbolos $\forall$ y $\exists$, que indican cuántos elementos de $D$ cumplen la propiedad.

- El símbolo $\forall$ se lee «para todo». El enunciado $\forall x\in D,\ P(x)$ significa que todo elemento de $D$ cumple la propiedad y se llama enunciado universal.
- El símbolo $\exists$ se lee «existe al menos un». El enunciado $\exists x\in D,\ P(x)$ significa que al menos un elemento de $D$ cumple la propiedad y se llama enunciado existencial.

Sea $D$ el conjunto de los estudiantes de una clase y sea $P(x)$ la propiedad «$x$ ha entregado la tarea». «Nadie ha entregado la tarea» se escribe $\forall x\in D,\ \neg P(x)$.

Para negar «todo elemento cumple la propiedad» hace falta un elemento que la incumpla. La negación de «todos han entregado la tarea» es «al menos un estudiante no ha entregado la tarea». Para negar «al menos un elemento cumple la propiedad» hace falta que todos los elementos la incumplan. La negación de «al menos uno ha entregado la tarea» es «nadie ha entregado la tarea».
$$
\begin{aligned}
\neg\bigl(\forall x\in D,\ P(x)\bigr)&\iff\exists x\in D,\ \neg P(x),\\[6pt]
\neg\bigl(\exists x\in D,\ P(x)\bigr)&\iff\forall x\in D,\ \neg P(x).
\end{aligned}
$$
El símbolo $\iff$ se lee «equivale a» o «si y solo si». Indica que los dos enunciados son ambos verdaderos o ambos falsos.
:::

:::esempio{titolo="Búsqueda de un contraejemplo especificando el dominio"}
Sea $D=\{-2;-1;0;1;2\}$ y considérese la propiedad $x^2>x$. El número $-1$ la cumple, puesto que $(-1)^2=1$ y $1>-1$. Por tanto, el enunciado existencial es verdadero. Un elemento que hace verdadero un enunciado existencial se llama testigo y, en este caso, $-1$ es un testigo.

El número $0$ incumple la propiedad, puesto que $0^2=0$ y la desigualdad $0>0$ es falsa. El número $0$ es un contraejemplo del enunciado universal, que es, por tanto, falso.

La negación de $x^2>x$ es $x^2\le x$. Hay que incluir la igualdad porque una desigualdad estricta de este tipo se incumple tanto cuando el primer número es menor que el segundo como cuando los dos números son iguales.
:::

:::esempio{titolo="El orden de dos cuantificadores"}
En $D=\{0;1\}$ es cierto que para todo $x\in D$ existe un $y\in D$ tal que $x+y=1$. En este enunciado primero se fija $x$ y después se busca un valor de $y$ adecuado para ese $x$. Cuando $x=0$ se elige $y=1$, porque $0+1=1$. Cuando $x=1$ se necesita $y=0$, porque $1+0=1$.

Si se lee primero «existe un $y\in D$» y después «para todo $x\in D$», el enunciado exige elegir un mismo valor de $y$ que sirva para las dos comprobaciones. Con $y=0$, al probar $x=0$ se obtiene $0+0=0$. Con $y=1$, al probar $x=1$ se obtiene $1+1=2$. Las dos comprobaciones requieren valores distintos de $y$, por lo que este segundo enunciado es falso.
:::

:::osservazione{titolo="Cuando el dominio es vacío"}
En el dominio vacío, un enunciado universal es verdadero porque para demostrar que es falso haría falta un contraejemplo y el dominio carece de elementos. Un enunciado existencial es falso porque no existe ningún elemento que pueda cumplirlo. El mismo razonamiento explica por qué $\varnothing$ es subconjunto de todo conjunto $B$. El enunciado «todo elemento de $\varnothing$ pertenece a $B$» es universal y su dominio es vacío.
:::

## Identificación del tipo de respuesta

:::osservazione{#controlli titolo="Conjunto, elemento y cardinal"}
Si $A=\{2;5\}$ y $B=\{5;6\}$, la intersección es el conjunto $\{5\}$, su único elemento es el número $5$ y su cardinal es $1$. Las tres respuestas se distinguen por el tipo de objeto que se pide.

En las preguntas con un enunciado universal, la misma comprobación permite identificar qué objeto puede servir de contraejemplo. El enunciado «todo elemento de $A$ pertenece a $B$» se refiere a los elementos de $A$, por lo que un contraejemplo es un elemento de $A$. Para refutarlo basta con $2$, dado que está en $A$ y queda fuera de $B$.
:::

:::esempio{titolo="Del enunciado a las regiones y viceversa"}
En $U=\{1;2;3;4;5;6;7;8\}$, sean $A=\{2;4;6;8\}$ los elementos pares y $B=\{5;6;7;8\}$ los mayores que $4$. La condición «par o mayor que $4$» selecciona los elementos que están en al menos uno de los dos conjuntos, es decir, $A\cup B$.

Su negación selecciona el complementario $(A\cup B)^c$. Por la primera ley de De Morgan, este conjunto es $A^c\cap B^c$. Los elementos de $A^c$ son los impares y los de $B^c$ son los números menores o iguales que $4$, por lo que $A^c\cap B^c$ está formado por los números impares menores o iguales que $4$. Se obtiene $\{1;3\}$, por lo que el cardinal pedido es $2$. La comprobación directa confirma que $1$ y $3$ quedan fuera de ambos conjuntos.

::venn{tipo="due" zone="u" universo=1 elementi="a:2,4;ab:6,8;b:5,7;u:1,3" titolo="La negación de la disyunción determina la región exterior a los dos círculos"}
:::
