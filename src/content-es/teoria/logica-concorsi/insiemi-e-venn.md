---
titolo: "Conjuntos y diagramas de Venn"
sommario: "Qué son los conjuntos y sus elementos, cómo representar uniones, intersecciones, diferencias y complementarios con diagramas de Venn, cómo elegir el diagrama que representa tres categorías y cómo contar elementos en problemas con dos o tres conjuntos."
---

## Conjuntos y elementos

:::definizione{#insieme titolo="Los conjuntos y sus elementos"}
Un **conjunto** es una colección de objetos para la que se puede determinar sin ambigüedad si un objeto cualquiera pertenece a ella. Los objetos que pertenecen al conjunto se llaman sus **elementos**. Los conjuntos se indican con letras mayúsculas, como $A$, $B$ y $C$. Para decir que $x$ es un elemento de $A$, escribimos $x \in A$, que se lee como "$x$ pertenece a $A$". Para decir que no es un elemento, escribimos $x \notin A$.

Los días de la semana forman un conjunto $G$, y, por tanto, martes $\in G$ y enero $\notin G$. Las "ciudades más bellas de Italia" no forman un conjunto porque no hay un criterio acordado para decidir si una ciudad pertenece a ella.
:::

:::definizione{#rappresentazione-insiemi titolo="Notación por extensión y por comprensión"}
Un conjunto puede describirse de dos maneras.

- En la **notación de lista**, sus elementos se enumeran entre llaves, separadas por comas. El conjunto de vocales es $V = \{a, e, i, o, u\}$.
- En la **notación por comprensión** se indica una propiedad que cumplen todos los elementos del conjunto y solo ellos. El conjunto $P = \{x \mid x \text{ es un número par entre } 1 \text{ y } 9\}$ se lee como "el conjunto de todos los $x$ de tal manera que $x$ es un número par entre $1$ y $9$"

Ambas descripciones dan el mismo conjunto, dado que $P = \{2, 4, 6, 8\}$. La lista de los elementos es práctica cuando solo hay unos pocos. Dar una propiedad es práctico cuando hay muchas, como con los múltiplos de $3$ menos de $1000$. El orden de una lista no importa, y un elemento repetido se cuenta una sola vez, y, por tanto, $\{1, 2, 3\}$ y $\{3, 1, 2, 1\}$ son el mismo conjunto.
:::

:::definizione{#numero-di-elementi titolo="Número de elementos"}
El **número de elementos** en un conjunto finito $A$ se indica por $|A|$. Para el conjunto de vocales, $|V| = 5$, y para el conjunto de números pares entre $1$ y $9$, $|P| = 4$. Los problemas de conteo en los exámenes de servicio público preguntan cuántos elementos pertenecen a un conjunto formado por otros conjuntos, como el número de empleados que hablan dos idiomas o el número de estudiantes que no practican deportes.
:::

## Subconjuntos, el conjunto vacío y el conjunto universal

:::definizione{#sottoinsieme titolo="Subconjunto"}
Un conjunto $B$ es un **subconjunto** de $A$, escrito $B \subseteq A$, si *cada* elemento de $B$ también pertenece a $A$. También decimos que $B$ está **contenido** en $A$. El conjunto de perros está contenido en el conjunto de mamíferos porque cada perro es un mamífero. El conjunto $\{2, 4\}$ está contenido en $\{1, 2, 3, 4\}$. El conjunto $\{2, 5\}$ no está contenido en $\{1, 2, 3, 4\}$ porque $5$ no pertenece a él.

::venn{tipo="incluso" nomi="Mammiferi,Cani" etichetteNomi="Mamíferos,Perros" zone="ab" titolo="El conjunto de perros está contenido en el conjunto de mamíferos, por lo que el círculo para perros se encuentra completamente dentro del círculo para mamíferos."}

La inclusión expresa declaraciones de la forma "todos ... son ...." La declaración "todos los perros son mamíferos" dice que el conjunto de perros está contenido en el conjunto de mamíferos. Las declaraciones con "todos", "algunos" y "ninguno" se estudian en el capítulo sobre silogismos.
:::

:::definizione{#insieme-vuoto titolo="Conjunto vacío"}
El **conjunto vacío** es el conjunto que no tiene elementos. Se denota por $\emptyset$ y $|\emptyset| = 0$. Por ejemplo, el conjunto de meses con $32$ días está vacío. El conjunto vacío expresa el hecho de que una región de un diagrama no contiene elementos, como en la región para perros que no son mamíferos.
:::

:::definizione{#insieme-universo titolo="Conjunto universal"}
El **conjunto universal**, denotado por $U$, es el conjunto de todos los elementos bajo consideración en un problema. Los otros conjuntos en el problema son sus subconjuntos. En una pregunta sobre los $40$ empleados en una oficina, el conjunto universal consta de los $40$ empleados, y el conjunto de empleados que hablan inglés es uno de sus subconjuntos. En un diagrama, el conjunto universal se dibuja como un rectángulo. También contiene elementos que no pertenecen a ninguno de los otros conjuntos, como los empleados que no hablan idiomas extranjeros.
:::

:::definizione{#diagramma-di-venn titolo="diagrama de Venn"}
Un **diagrama de Venn** representa conjuntos por curvas cerradas, generalmente círculos, dibujados dentro del rectángulo que representa el conjunto universal. Cada elemento se coloca en la región correspondiente a los conjuntos a los que pertenece. Dos círculos superpuestos dividen el rectángulo en cuatro regiones: elementos en el primer conjunto solamente, elementos en ambos conjuntos, elementos en el segundo conjunto solamente, y elementos en ninguno de los conjuntos.

Consideremos $U = \{1, 2, \ldots, 10\}$, el conjunto $A$ de números pares, y el conjunto $B$ de múltiplos de $3$. El número $6$ es par y es múltiplo de $3$, y, por tanto, va en la región común a los dos círculos. Los números $1$, $5$ y $7$ no son ni pares ni múltiplos de $3$, y, por tanto, van dentro del rectángulo, sino fuera de ambos círculos.

::venn{nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="Números del $1$ al $10$: $A$ es el conjunto de números pares y $B$ es el conjunto de múltiplos de $3$"}

:::

## Operaciones con conjuntos

:::definizione{#unione titolo="Unión"}
La **unión** de $A$ y $B$, denotada por $A \cup B$, es el conjunto de elementos que pertenecen a $A$ *o* $B$, incluyendo los que pertenecen a ambos. El "o" en una unión es, por tanto, inclusivo. Tomando los números pares y los múltiplos de $3$ entre los números de $1$ a $10$ da
$$
A \cup B = \{2, 3, 4, 6, 8, 9, 10\},
$$
$6$. se escribe una sola vez. Si $A$ es el conjunto de empleados que hablan inglés y $B$ es el conjunto de empleados que hablan francés, $A \cup B$ es el conjunto de empleados que hablan *al menos uno* de los dos idiomas.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="La unión $A \cup B$ consiste en las tres regiones dentro de los dos círculos."}

:::

:::definizione{#intersezione titolo="Intersección"}
La **intersección** de $A$ y $B$, que se representa por $A \cap B$, es el conjunto de los elementos que pertenecen *tanto* a $A$ *como* a $B$. Para los números pares y los múltiplos de $3$ entre $1$ y $10$, $A \cap B = \{6\}$. En el ejemplo de la oficina, $A \cap B$ es el conjunto de empleados que hablan inglés y francés. Dos conjuntos son **disjuntos** si no tienen elementos en común, es decir, si $A \cap B = \emptyset$. Los números pares y los números impares forman dos conjuntos disjuntos.

::venn{zone="ab" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="La intersección $A \cap B$ es la región común a los dos círculos"}

:::

:::definizione{#differenza titolo="Diferencia"}
La **diferencia** de $A$ y $B$, denotada por $A \setminus B$, es el conjunto de elementos que pertenecen a $A$ y *no* pertenecen a $B$. Para los números pares y los múltiplos de $3$ entre $1$ y $10$, $A \setminus B = \{2, 4, 8, 10\}$. En el ejemplo de la oficina, $A \setminus B$ es el conjunto de empleados que hablan inglés y no hablan francés, es decir, aquellos que *solo* hablan inglés de los dos idiomas. El orden de los conjuntos es importante porque $B \setminus A = \{3, 9\}$ es un conjunto diferente de $A \setminus B$.

::venn{zone="a" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="La diferencia $A \setminus B$ es la parte del círculo $A$ fuera del círculo $B$."}

:::

:::definizione{#complementare titolo="Complementario"}
El **complemento** de $A$, denotado por $\overline{A}$, es el conjunto de elementos en el conjunto universal que no pertenecen a $A$. Con $U = \{1, 2, \ldots, 10\}$ y $A$ el conjunto de números pares, $\overline{A} = \{1, 3, 5, 7, 9\}$. El complemento depende del conjunto universal. Dado que cada elemento de $U$ pertenece a $A$ o a $\overline{A}$, se tiene
$$
|\overline{A}| = |U| - |A| .
$$
En una oficina de $40$ empleados, $26$ de los cuales hablan inglés, el número que no habla inglés es $40 - 26 = 14$.

::venn{zone="b,u" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="El complemento $\overline{A}$ comprende toda la región interior al rectángulo y exterior al círculo $A$."}

:::

:::teorema{#complementare-unione titolo="Complementarios de uniones e intersecciones"}
Para dos conjuntos $A$ y $B$, las **leyes de De Morgan** establecen que
$$
\overline{A \cup B} = \overline{A} \cap \overline{B},
\qquad
\overline{A \cap B} = \overline{A} \cup \overline{B} .
$$
Un elemento está fuera de la unión si no pertenece ni a $A$ ni a $B$, y, por tanto, pertenece a $\overline{A}$ y a $\overline{B}$. Un elemento está fuera de la intersección si nopertenece a al menos uno de los dos conjuntos, y, por tanto, pertenecea $\overline{A}$ o a $\overline{B}$. La primera ley se aplica a preguntas como “¿Cuántos juegan *ni* fútbol *ni* tenis?” porque las personas en cuestión forman el complemento del sindicato. Entre los números de $1$ a $10$, los elementos que no son ni pares ni múltiplos de $3$ son $1$, $5$ y $7$. Las leyes correspondientes para las declaraciones aparecen en el capítulo sobre conectivos y negaciones.

::venn{zone="u" nomi="A,B" elementi="a:2,4,8,10;ab:6;b:3,9;u:1,5,7" titolo="El complemento de la unión $\overline{A \cup B} = \overline{A} \cap \overline{B}$ es la región fuera de ambos círculos"}

:::

## Relaciones entre categorías

:::definizione{#relazioni-tra-due-categorie titolo="Inclusión, solapamiento y conjuntos disjuntos"}
Dos categorías de personas u objetos, considerados como conjuntos, tienen una de las siguientes relaciones.

- Una categoría está **incluida** en otra si cada uno de sus elementos pertenece a la otra, como ocurre con los italianos y los europeos. En el diagrama, un círculo se encuentra dentro del otro.
- Dos categorías **se solapan** si tienen elementos en común y cada una tiene además elementos que no pertenecen a la otra, como ocurre con los médicos y las mujeres. En el diagrama, los dos círculos se superponen en parte.
- Dos categorías son **disjuntas** si no tienen elementos en común, como ocurre con los peces y las aves. En el diagrama, los dos círculos están separados.

En cuestiones de este tipo, la relación está determinada por los significados ordinarios de las palabras.

::venn{tipo="incluso" nomi="Europei,Italiani" etichetteNomi="Europeos,Italianos" titolo="Inclusión: cada italiano es un europeo"}

::venn{nomi="Medici,Donne" etichetteNomi="Médicos,Mujeres" zone="ab" titolo="Intersección no vacía. Hay mujeres que son médicas, hombres que son médicos y mujeres que no son médicas."}

::venn{tipo="disgiunti" nomi="Pesci,Uccelli" etichetteNomi="Peces,Aves" titolo="Conjuntos disjuntos. Ningún pez es un ave"}

:::

:::osservazione{#come-si-stabilisce-la-relazione titolo="Cómo determinar la relación"}
Para determinar la relación entre dos categorías, busque un ejemplo concreto para cada región del diagrama. En el caso de los perros y mamíferos, no hay ningún perro que no sea mamífero. La región para perros fuera del conjunto de mamíferos está, por tanto, vacía, y el círculo para perros se dibuja dentro del círculo para mamíferos.
:::

:::definizione{#tre-categorie titolo="Diagramas con tres categorías"}
Con tres categorías, examine los tres pares uno a la vez y combine sus relaciones en un solo diagrama. Un diagrama representa correctamente las tres categorías si contiene una región para cada combinación que realmente ocurre y ninguna para combinaciones imposibles. Seis casos ocurren con mayor frecuencia en los exámenes.

- Animales, mamíferos, perros: cada perro es un mamífero y cada mamífero es un animal, y, por tanto, los tres círculos están anidados.
- Mamíferos, perros, gatos: perros y gatos forman conjuntos disjuntos, y ambos son mamíferos, y, por tanto, dos círculos separados se encuentran dentro de un tercero.
- Músicos, pianistas, violinistas: pianistas y violinistas son músicos, y algunas personas tocan ambos instrumentos, y, por tanto, dos círculos superpuestos se encuentran dentro de un tercio.
- Médicos, hombres, italianos: cada par se superpone, y hay hombres italianos que son médicos, y, por tanto, los tres círculos se superponen para formar siete regiones.
- Perros, gatos, animales blancos: perros y gatos forman conjuntos disjuntos, y hay perros blancos, gatos blancos y animales blancos que no son perros ni gatos, y, por tanto, el círculo para los animales blancos se superpone a los otros dos, que permanecen separados.
- Peces, pájaros, reptiles: las tres categorías están separadas por pares, y, por tanto, los tres círculos están separados.

::grafico{assi=0 uguale=1 legenda=0 curve="5.0+4.3*cos(t),16+4.3*sin(t),0,6.29;5.5+2.9*cos(t),15.6+2.9*sin(t),0,6.29;6.0+1.5*cos(t),15.3+1.5*sin(t),0,6.29;16.0+4.3*cos(t),16+4.3*sin(t),0,6.29;14.4+1.4*cos(t),16+1.4*sin(t),0,6.29;17.6+1.4*cos(t),16+1.4*sin(t),0,6.29;27.0+4.3*cos(t),16+4.3*sin(t),0,6.29;26.0+1.9*cos(t),16+1.9*sin(t),0,6.29;28.0+1.9*cos(t),16+1.9*sin(t),0,6.29;3.9+2.4*cos(t),5.9+2.4*sin(t),0,6.29;6.1+2.4*cos(t),5.9+2.4*sin(t),0,6.29;5.0+2.4*cos(t),4+2.4*sin(t),0,6.29;13.6+2.2*cos(t),5+2.2*sin(t),0,6.29;18.4+2.2*cos(t),5+2.2*sin(t),0,6.29;16.0+1.6*cos(t),5+1.6*sin(t),0,6.29;24.6+1.7*cos(t),6.7+1.7*sin(t),0,6.29;29.4+1.7*cos(t),6.7+1.7*sin(t),0,6.29;27.0+1.7*cos(t),2.9+1.7*sin(t),0,6.29" etichette="0.1,20.4,1;11.1,20.4,2;22.1,20.4,3;0.1,9.4,4;11.1,9.4,5;22.1,9.4,6" xmin=-0.5 xmax=32.5 ymin=-0.5 ymax=21.5 titolo="Los seis diagramas en el orden indicado: 1 animales, mamíferos, perros; 2 mamíferos, perros, gatos; 3 músicos, pianistas, violinistas; 4 médicos, hombres, italianos; 5 perros, gatos, animales blancos; 6 peces, aves, reptiles"}

:::

:::esempio{#scelta-del-diagramma titolo="Frutas, manzanas, objetos rojos"}
¿Qué diagrama representa las categorías "fruta", "manzanas" y "objetos rojos"? Cada manzana es una fruta, y, por tanto, el círculo de las manzanas se encuentra dentro del círculo de la fruta. Algunas manzanas son rojas y otras son verdes, y, por tanto, el círculo de los objetos rojos se superpone a parte del círculo de las manzanas. Las fresas son frutas rojas pero no son manzanas, y, por tanto, el círculo de objetos rojos también se extiende en la parte del círculo de frutas fuera del círculo de manzanas. Finalmente, un bolígrafo rojo no es una fruta, y, por tanto, el círculo para objetos rojos se extiende fuera del círculo de la fruta. El diagrama correcto, por tanto, tiene un círculo dentro de otro y un tercer círculo que se superpone a ambos y se extiende fuera de ellos.
:::

:::attenzione
Dos categorías asociadas en la vida cotidiana pueden ser disjuntas. Entre los "médicos, hospitales, pacientes", los médicos y los pacientes se superponen porque un médico puede ser hospitalizado. Los hospitales son edificios más que personas, y, por tanto, su círculo está separado de los otros dos.
:::

## Recuento de los elementos de dos conjuntos

::::teorema{#principio-inclusione-esclusione titolo="Número de elementos en una unión"}
Para dos conjuntos finitos $A$ y $B$, se tiene
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
En una oficina, $18$ empleados hablan inglés, $12$ hablan francés y $5$ hablan ambos idiomas. El número de empleados que hablan al menos uno de estos idiomas es
$$
18 + 12 - 5 = 25 .
$$
Si $A$ y $B$ están separados, $|A \cap B| = 0$ y el número de elementos en la unión es la suma $|A| + |B|$.

::venn{zone="a,ab,b" nomi="I,F" elementi="a:13;ab:5;b:7" titolo="Empleados que hablan inglés ($I$) y francés ($F$). Hay $13$ que solo hablan inglés, $5$ que hablan ambos idiomas y $7$ que solo hablan francés, en total $25$"}

:::dimostrazione
En la suma $|A| + |B|$, los elementos de $A \cap B$ se cuentan dos veces, una como elementos de $A$ y una vez como elementos de $B$. Restar $|A \cap B|$ significa que cada elemento de la unión se cuenta exactamente una vez.
:::
::::

:::esempio{#nessuno-dei-due titolo="¿Cuántos no practican ninguno de los dos deportes?"}
En una clase de $30$ estudiantes, $17$ juegan al fútbol, $14$ juegan al tenis y $6$ juegan ambos deportes. El número que juega al menos uno de los dos deportes es
$$
17 + 14 - 6 = 25,
$$
$30 - 25 = 5$ estudiantes no practican ningún deporte. Estos estudiantes forman el complemento de la unión. Los $17$ futbolistas incluyen a los $6$ que también juegan al tenis, y, por tanto, $17 - 6 = 11$ juegan solo fútbol y $14 - 6 = 8$ juegan solo tenis.

::venn{zone="u" nomi="C,T" elementi="a:11;ab:6;b:8;u:5" titolo="Estudiantes que juegan al fútbol ($C$) y tenis ($T$): la región sombreada contiene a los $5$ estudiantes que no practican ningún deporte"}

:::

:::osservazione{#zone-due-insiemi titolo="Las cuatro regiones y la cantidad que falta"}
Con dos conjuntos, los elementos se dividen en cuatro regiones: $A$ solamente, ambas, $B$ solamente, y ninguna. Los cuatro recuentos suman $|U|$. Una pregunta da algunos de los recuentos y pide uno que falta. Por lo general, la superposición se rellena primero, y los otros recuentos se encuentran por resta. En una oficina de $50$ empleados, $32$ viajan al trabajo en automóvil, $25$ usan el transporte público y $4$ no usan ninguno. El número de personas que utilizan al menos una de estas formas de transporte es $50 - 4 = 46$, y, por tanto, la fórmula para un sindicato da
$$
|A \cap B| = 32 + 25 - 46 = 11
$$
empleados que utilizan tanto un automóvil como el transporte público.
:::

:::osservazione{#tabella-doppia-entrata titolo="Tabla de doble entrada"}
Las cuatro regiones de dos conjuntos se pueden recoger en una **tabla de doble entrada**. Las filas indican si un elemento pertenece a $A$, las columnas indican si pertenece a $B$, y la última fila y columna dan los totales. La tabla para la clase de $30$ estudiantes se muestra a continuación.

| | Tennis | No tennis | Total |
| --- | --- | --- | --- |
| Soccer | $6$ | $11$ | $17$ |
| No soccer | $8$ | $5$ | $13$ |
| Total | $14$ | $16$ | $30$ |

Cada fila y columna suma el total mostrado al final, y, por tanto, una entrada faltante se puede encontrar por resta. Esta tabla se utiliza para clasificar a las personas por dos características, por ejemplo, hombres y mujeres por empleo a tiempo completo o parcial.
:::

:::attenzione
La declaración "$17$ juegan al fútbol" incluye a los que también juegan al tenis a menos que el problema especifique "juega *solo* fútbol". Sumar $17$ y $14$ sin restar los $6$ estudiantes en ambos grupos da $31$, lo que excede el tamaño de la clase porque los $6$ estudiantes en ambos grupos fueron contados dos veces. Este error se llama **doble conteo**.
:::

## Recuento de los elementos de tres conjuntos

:::teorema{#unione-di-tre-insiemi titolo="Número de elementos en la unión de tres conjuntos"}
Para tres conjuntos finitos $A$, $B$ y $C$, se tiene
$$
|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C| .
$$
Un elemento que pertenece a los tres conjuntos se cuenta tres veces en la suma $|A| + |B| + |C|$ y se resta tres veces a través de las tres intersecciones por pares, y, por tanto, debe ser añadido una vez en el término final. La fórmula da el número de elementos en la unión sin dibujar el diagrama. Resulta útil para calcular cuántos elementos no pertenecen a ninguno de los tres conjuntos o cuántos pertenecen a los tres.
:::

:::osservazione{#dal-centro-verso-esterno titolo="Rellenar un diagrama desde el centro hacia el exterior"}
En el diagrama completo de tres conjuntos de Venn, los círculos forman siete regiones dentro de ellos, más la región exterior. El diagrama se rellena desde el centro hacia el exterior.

- Escribir $|A \cap B \cap C|$ en el centro.
- En la región para $A$ y $B$ pero no $C$, escriba $|A \cap B| - |A \cap B \cap C|$. Usar el mismo método para las otras dos regiones que pertenecen a exactamente dos conjuntos.
- En la región "solo $A$", escribe $|A|$ menos los tres recuentos ya introducidos dentro del círculo $A$. Haz lo mismo con $B$ y $C$.
- Fuera de los círculos, escribe $|U|$ menos la suma de los recuentos en las siete regiones.

El centro se rellena primero porque las figuras dadas para "$A$ y $B$" incluyen elementos que pertenecen a los tres conjuntos.
:::

:::esempio{titolo="Tres idiomas en una oficina"}
En una oficina de $60$ empleados, $30$ hablan inglés, $20$ hablan francés y $15$ hablan alemán. De ellos, $10$ hablan inglés y francés, $6$ hablan inglés y alemán, $5$ hablan francés y alemán, y $3$ hablan los tres idiomas. El centro cuenta con $3$ empleados. Las regiones para exactamente dos idiomas contienen
$$
10 - 3 = 7,
\qquad
6 - 3 = 3,
\qquad
5 - 3 = 2
$$
empleados. Las regiones para exactamente un idioma contienen
$$
30 - 7 - 3 - 3 = 17,
\qquad
20 - 7 - 2 - 3 = 8,
\qquad
15 - 3 - 2 - 3 = 7
$$
empleados, para inglés, francés y alemán, respectivamente. Los recuentos en las siete regiones suman $47$, y, por tanto, $60 - 47 = 13$ empleados no hablan ninguno de los tres idiomas. La fórmula de la unión da el mismo recuento porque $30 + 20 + 15 - 10 - 6 - 5 + 3 = 47$.

::venn{tipo="tre" nomi="I,F,T" elementi="a:17;b:8;c:7;ab:7;ac:3;bc:2;abc:3;u:13" titolo="Empleados que hablan inglés ($I$), francés ($F$) y alemán ($T$), con las regiones rellenadas desde el centro hacia el exterior"}

:::

:::definizione{#esattamente-uno-esattamente-due titolo="Al menos uno, exactamente uno, exactamente dos"}
En las preguntas que involucran tres conjuntos, las siguientes expresiones se refieren a diferentes grupos de regiones.

- La membresía en **al menos uno** de los tres conjuntos significa membresía en el sindicato, que cubre las siete regiones dentro de los círculos. En la oficina, esto representa $47$ empleados.
- La membresía en **exactamente uno** se refiere a las tres regiones "solo $A$", "solo $B$" y "solo $C$". En la oficina, esto representa $17 + 8 + 7 = 32$ empleados.
- La pertenencia a **exactamente dos** conjuntos se refiere a las tres regiones comunes a dos conjuntos y excluye la región central. En la oficina, esto representa $7 + 3 + 2 = 12$ empleados.

Los tres recuentos de "exactamente uno", "exactamente dos" y "los tres" se suman al tamaño de la unión, dado que $32 + 12 + 3 = 47$. En la suma $|A| + |B| + |C|$, cada elemento perteneciente a "exactamente dos" se cuenta dos veces, y cada elemento perteneciente a "los tres" se cuenta tres veces, de modo que:
$$
|A| + |B| + |C| = (\text{exactamente uno}) + 2 \cdot (\text{exactamente dos}) + 3 \cdot (\text{los tres}) .
$$
En efecto, en la oficina se sigue que $30 + 20 + 15 = 65$ y $32 + 2 \cdot 12 + 3 \cdot 3 = 65$. Esta relación es útil cuando una pregunta da los totales de los tres conjuntos y pregunta cuántos elementos pertenecen exactamente a dos de ellos.
:::

:::attenzione
La declaración "$10$ hablan inglés y francés" da $|I \cap F|$, que incluye a aquellos que también hablan alemán. La declaración "$10$ habla *solo* inglés y francés" se refiere a la región excluyendo el centro. En el primer caso, el número introducido en esa región es $10 - 3 = 7$. En el segundo, es $10$.
:::

## Tamaño mínimo y máximo de una intersección

::::teorema{#intersezione-minima-massima titolo="Número mínimo y máximo de elementos en común"}
Sea $A$ y $B$ subconjuntos de un conjunto universal finito $U$. El número de elementos que tienen en común satisface
$$
|A| + |B| - |U| \leq |A \cap B| \leq \min\big(|A|, |B|\big),
$$
donde $\min$ denota el menor de los dos números. Si $|A| + |B| - |U|$ es negativo, el mínimo es $0$. En una clase de $30$ estudiantes, $20$ nombran las matemáticas y $18$ nombran la historia como una asignatura favorita. Pueden elegir más de uno. El número que nombra a ambos sujetos es al menos $20 + 18 - 30 = 8$ y como máximo $18$.

:::dimostrazione
La unión está contenida en $U$, y, por tanto, $|A| + |B| - |A \cap B| \leq |U|$, lo que equivale a la inecuación de la izquierda. La intersección está contenida tanto en $A$ como en $B$, y, por tanto, no tiene más elementos que el más pequeño de los dos.
:::
::::

:::esempio{titolo="Encontrar un mínimo usando porcentajes"}
En una empresa, $75\%$ de los empleados usan un ordenador y $45\%$ una impresora. Tomando $U$ para representar $100\%$, el porcentaje de empleados que usan ambos es al menos
$$
75\% + 45\% - 100\% = 20\% .
$$
El mínimo ocurre cuando cada empleado usa al menos uno de los dos dispositivos. El máximo, $45\%$, ocurre cuando todos los que usan una impresora también usan una computadora.
:::

## Métodos rápidos para preguntas de examen

:::osservazione{#metodi-rapidi titolo="Cómo trazar un diagrama para un problema de recuento"}
Un diagrama dibujado en el margen le permite resolver un problema de conteo en unos pocos pasos.

- Dibujar dos o tres círculos en un rectángulo e ingresa el conteo de la región central primero.
- Rellena las otras regiones por resta, trabajando desde el centro hacia afuera.
- Comprobar que los recuentos de todas las regiones, incluida la región exterior, sumen el número total de elementos.

Las opciones de respuesta incorrectas suelen surgir de errores reconocibles. Una elección igual a $|U| - |A| - |B|$ viene de restar la intersección dos veces. Una elección igual a $|A|$ en lugar de $|A| - |A \cap B|$ viene de confundir "jugar al fútbol" con "jugar solo al fútbol". Un resultado negativo o un resultado mayor que el total indica un error. Una posible causa es el doble conteo.
:::

:::osservazione{#metodi-rapidi-diagrammi titolo="Elección de un diagrama por eliminación"}
Para seleccionar el diagrama que representa tres categorías, examine los tres pares uno a la vez.

- Si una categoría está contenida en otra, elimine los diagramas en los que su círculo se extiende fuera del otro círculo.
- Si dos categorías son distintas, elimine los diagramas en los que sus círculos se superponen.
- Si un elemento pertenece a las tres categorías, elimine los diagramas sin una región común a los tres círculos.

Un ejemplo concreto es suficiente para descartar un diagrama. La existencia de un italiano que es médico, por ejemplo, descarta cada diagrama sin una región común a los médicos, hombres e italianos. Después de dos o tres comprobaciones, por lo general solo queda una opción.
:::
