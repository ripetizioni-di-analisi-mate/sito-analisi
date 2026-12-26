---
titolo: "Condiciones necesarias y suficientes"
sommario: "Qué significan las condiciones suficientes, necesarias y necesarias y suficientes, cómo traducir cada formulación a una implicación en el sentido correcto, qué deducciones son válidas y cómo responder a preguntas sobre cadenas de implicaciones, reglas y requisitos de admisión."
---

## Condiciones suficientes

:::definizione{#condizione-sufficiente titolo="Condición suficiente"}
Una **declaración**, o proposición, es una oración que es verdadera o falsa, como "está lloviendo hoy" o "Marco tiene licencia de conducir". Dadas dos declaraciones $A$ y $B$, decimos que $A$ es una **condición suficiente** para $B$ si, siempre que $A$ sea cierto, $B$ también es cierto. Expresamos esta relación diciendo "si $A$, entonces $B$". Esto se llama una **implicación**. El enunciado $A$ es su *antecedente* y $B$ es su *consecuente*. Las preguntas de examen expresan la misma implicación de varias maneras:

- "si $A$, entonces $B$", o "si $A$, $B$";
- "$A$ es suficiente para $B$" o "$A$ es suficiente para $B$";
- "cuando sea $A$, $B$", o "cuando sea $A$, $B$"

En la declaración "Si un paquete pesa más de $20$ kg, se aplica un recargo", que pesa más de $20$ kg es una condición suficiente para que se aplique el recargo. Si sabemos que un paquete pesa $25$ kg, podemos concluir que el recargo se aplica a ese paquete sin necesidad de más información.
:::

:::teorema{#quando-e-falsa titolo="Cuándo es falsa una implicación"}
La implicación "si $A$, entonces $B$" es falsa en un solo caso, cuando $A$ es verdadero y $B$ es falso. Es cierto en los otros tres casos.

| $A$ | $B$ | si $A$, entonces $B$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

La declaración "Si llueve, Luca toma el autobús" se refiere solo a los días lluviosos. Por tanto, solo un día cuando llueve y Luca no toma el autobús puede refutarlo. En un día sin lluvia, Luca puede tomar el autobús o caminar. En cualquier caso, la declaración sigue siendo verdadera. La tabla responde a preguntas que preguntan qué situación *no puede* ocurrir, porque la única situación descartada por "si $A$, entonces $B$" es aquella en la que $A$ es verdadera y $B$ es falsa.
:::

:::osservazione{#implicazione-e-inclusione titolo="Interpretar las implicaciones usando conjuntos"}
Cuando $A$ y $B$ describen propiedades de personas, animales o números, la afirmación "si un elemento tiene propiedad $A$, entonces tiene propiedad $B$" significa que el conjunto de elementos con propiedad $A$ está contenido en el conjunto de elementos con propiedad $B$. La afirmación "Si un animal es un gato, entonces es un mamífero" dice que el conjunto de gatos está contenido en el conjunto de mamíferos.

::venn{tipo="incluso" zone="ab" nomi="mammiferi,gatti" etichetteNomi="mamíferos,gatos" titolo="El conjunto de gatos está contenido en el conjunto de mamíferos, por lo que ser un gato es una condición suficiente para ser un mamífero."}

Un elemento del círculo más pequeño también se encuentra en el círculo más grande, y, por tanto, ser un gato es suficiente para ser un mamífero. Un elemento del círculo más grande, como un perro, puede estar fuera del más pequeño, y, por tanto, ser un mamífero no es suficiente para ser un gato.
:::

## Condiciones necesarias

:::definizione{#condizione-necessaria titolo="Condición necesaria"}
Decimos que $B$ es una **condición necesaria** para $A$ si $A$ no puede ser verdadero cuando $B$ es falso. Las formas más comunes de expresar esto son:

- "$A$ solo si $B$" o "$A$ solo cuando $B$";
- "para $A$ para sostener, $B$ es necesario", "$B$ es necesario", o "$B$ debe sostener";
- "sin $B$, no hay $A$";
- $B$ es indispensable para $A$

En la declaración "Usted puede entrar en la sala de examen solo si muestra identificación", mostrando identificación es una condición necesaria para la entrada. Por tanto, cualquiera que entró mostró identificación, y cualquiera que no mostró identificación no entró. La declaración no garantiza la entrada a cualquier persona que muestre identificación, porque incluso un candidato con identificación puede ser excluido por otra razón, como llegar tarde.
:::

:::teorema{#necessaria-e-implicazione titolo="Dos maneras de leer la misma implicación"}
$B$ es una condición *necesaria* para $A$ si y solo si se cumple la implicación «si $A$, entonces $B$». Así, las dos declaraciones

- "$A$ es una condición suficiente para $B$",
- "$B$ es una condición necesaria para $A$"

tienen el mismo significado. Cada implicación puede ser leída de dos maneras. El antecedente es suficiente para el consecuente, y el consecuente es necesario para el antecedente. Esta regla se cumple porque "$B$ es necesario para $A$" descarta solo el caso en el que $A$ es verdadero y $B$ es falso, el caso en el que "si $A$, entonces $B$" es falso.

Para un entero $n$, la oración "si $n$ es un múltiplo de $4$, entonces $n$ es par". Por tanto, ser un múltiplo de $4$ es suficiente para ser par, y ser par es necesario para ser un múltiplo de $4$, porque un número impar nunca es un múltiplo de $4$.
:::

:::attenzione{#solo-se titolo="«Solo si» y «si»"}
La declaración "$A$ solo si $B$" *no* es equivalente a "$A$ si $B$". La declaración "La puerta se abre solo si se inserta la insignia" se traduce como "si se abre la puerta, entonces se ha insertado la insignia". Insertar la insignia es necesario, y la declaración no dice que es suficiente. Si la puerta permanece cerrada cuando se inserta una insignia caducada, la declaración sigue siendo verdadera. Por el contrario, "La puerta se abre si se inserta la insignia" se traduce como "si se inserta la insignia, entonces la puerta se abre", que es la implicación en la dirección opuesta.
:::

## Condiciones necesarias y suficientes

:::definizione{#condizione-necessaria-e-sufficiente titolo="Condición necesaria y suficiente"}
$A$ es una **condición necesaria y suficiente** para $B$ cuando ambas implicaciones "si $A$, entonces $B$" y "si $B$, entonces $A$" se mantienen. En ese caso, $A$ y $B$ son ambos verdaderos o ambos falsos, y escribimos "$A$ *si y solo si* $B$". Otras formas de decir esto son "exactamente cuándo" y "todos y solo"

La declaración "Todos y solo aquellos miembros que han pagado sus cuotas reciben una tarjeta de membresía" contiene dos implicaciones. La palabra *todos* indica que cada socio que ha pagado recibe un carné. La palabra *solo* dice que cualquiera que reciba una tarjeta ha pagado. Así, un miembro que no recibió una tarjeta no ha pagado las cuotas, y un miembro que no ha pagado no recibe una tarjeta.
:::

:::esempio{titolo="Múltiplos de 6"}
Para un entero positivo $n$, ser un múltiplo de $6$ es una condición necesaria y suficiente para ser un múltiplo de $2$ y $3$. Si $n$ es un múltiplo de $6$, es decir, $n = 6k$ para algún número entero $k$, entonces $n = 2 \cdot 3k$ y $n = 3 \cdot 2k$, y, por tanto, $n$ es un múltiplo de $2$ y de $3$. Por el contrario, si $n$ es un múltiplo de $2$ y de $3$, la descomposición en factores primos de $n$ contiene tanto $2$ como $3$. Por tanto, $n$ es un múltiplo de $2 \cdot 3 = 6$.
:::

:::osservazione{#quattro-casi titolo="Los cuatro casos posibles"}
Para determinar qué tipo de condición $A$ es para $B$, compruebe las dos implicaciones una a la vez.

| si $A$, entonces $B$ | si $B$, entonces $A$ | $A$ como condición para $B$ |
| --- | --- | --- |
| se cumple | no se cumple | suficiente pero no necesaria |
| no se cumple | se cumple | necesaria pero no suficiente |
| se cumple | se cumple | necesaria y suficiente |
| no se cumple | no se cumple | ni necesaria ni suficiente |

Para demostrar que una implicación no se sostiene, basta un **contraejemplo**: un caso en el que el antecedente es verdadero y el consecuente es falso. Para un número entero $n$, "$n$ es un múltiplo de $4$" es una condición suficiente pero no necesaria para "$n$ es par", porque cada múltiplo de $4$ es par, mientras que $6$ es par pero no es un múltiplo de $4$. Por otro lado, "$n$ es un múltiplo de $3$" no es ni una condición necesaria ni suficiente para que "$n$ sea par", porque $3$ es un múltiplo de $3$ y es impar, y $2$ es par y no es un múltiplo de $3$.

::venn{tipo="incluso" zone="ab" nomi="pari,multipli di 4" etichetteNomi="pares,múltiplos de 4" elementi="a:2,6,10;ab:4,8,12" titolo="Los múltiplos de $4$ están contenidos en el conjunto de números pares, mientras que $2$, $6$ y $10$ son pares y no son múltiplos de $4$."}

:::

## Traducción de enunciados a implicaciones

:::teorema{#tabella-delle-formulazioni titolo="Formas comunes de expresar una implicación"}
Las declaraciones en la tabla pueden escribirse como implicaciones. En la columna derecha, la flecha representa "si ..., entonces ...", como en el tema de los conectores, negaciones e implicaciones. Indica desde la condición suficiente hasta la condición necesaria.

| formulación | implicación |
| --- | --- |
| si $A$, entonces $B$ | $A \Rightarrow B$ |
| basta con $A$ para que se cumpla $B$ | $A \Rightarrow B$ |
| siempre que se cumple $A$, se cumple $B$ | $A \Rightarrow B$ |
| $A$ solo si $B$ | $A \Rightarrow B$ |
| para que se cumpla $A$ es necesario que se cumpla $B$ | $A \Rightarrow B$ |
| sin $B$ no se cumple $A$ | $A \Rightarrow B$ |
| $A$ si $B$ | $B \Rightarrow A$ |
| $A$ a menos que $B$ | no $B \Rightarrow A$ |
| $A$ si y solo si $B$ | $A \Rightarrow B$ y $B \Rightarrow A$ |

Una sola regla determina la dirección de la flecha. Una condición introducida por "si", "es suficiente que" o "cuando quiera" va al comienzo de la flecha. Una condición introducida por "solo si", "es necesario que" o "se requiere que" va al final. La declaración "Se emite un reembolso solo si se envía el recibo", por tanto, se convierte en "reembolso emitido", seguido de la flecha y "recibo enviado"
:::

:::osservazione{#a-meno-che titolo="«A menos que»"}
En las preguntas lógicas, "$A$ a menos que $B$" se traduce como "si no $B$, entonces $A$". La declaración "El tren sale a tiempo a menos que haya una huelga" significa "si no hay huelga, el tren sale a tiempo". La declaración no dice lo que sucede durante una huelga, porque en ese caso el tren puede salir tarde o a tiempo. La expresión italiana "a meno che non ci sia uno sciopero" significa "a menos que haya una huelga": la palabra "non" después de "a meno che" es redundante y no niega la condición.
:::

:::teorema{#contronominale titolo="La contrarrecíproca de una implicación"}
La implicación "si $A$, entonces $B$" es equivalente a su **contrarrecíproca**, "si no $B$, entonces no $A$". En otras palabras, las dos afirmaciones son verdaderas en los mismos casos y falsas en los mismos casos. En efecto, el único caso en el que cualquiera de las implicaciones es falsa es aquel en el que $A$ es verdadero y $B$ es falso. La contrarrecíproca de "Si un candidato aprueba el examen escrito, se admite al examen oral" es "Si un candidato no es admitido al examen oral, no aprobó el examen escrito"

Las otras dos implicaciones asociadas a «si $A$, entonces $B$», es decir, la *recíproca*, «si $B$, entonces $A$», y la *inversa*, «si no $A$, entonces no $B$», no equivalen a la implicación original. Sin embargo, son equivalentes entre sí porque la inversa es la contrarrecíproca de la recíproca. Las tablas de verdad completas se dan en el tema sobre los conectivos, negaciones e implicaciones.
:::

## Deducciones válidas

:::teorema{#modus-ponens titolo="Modus ponens"}
Si las dos premisas "si $A$, entonces $B$" y "$A$" son verdaderas, entonces $B$ también es verdadera. Esta regla es la definición de una condición suficiente. De las premisas "Si un candidato aprueba el examen escrito, se admite al examen oral" y "Giorgio aprobó el examen escrito", se deduce que Giorgio es admitido al examen oral.
:::

::::teorema{#modus-tollens titolo="Modus tollens"}
Si las dos premisas "si $A$, entonces $B$" y "no $B$" son verdaderas, entonces "no $A$" es verdadera. De las premisas "Si un candidato aprueba el examen escrito, se admite al examen oral" y "Giorgio no se admite al examen oral", se deduce que Giorgio no aprobó el examen escrito. Esta regla es útil en cuestiones en las que el hecho dado es la negación de lo consecuente.

:::dimostrazione
Si $A$ fuera verdadero, entonces por modus ponens $B$ también sería cierto, mientras que la segunda premisa establece que $B$ es falso. $A$ es falso.
:::
::::

:::osservazione{#schema-delle-deduzioni titolo="Comparación de las cuatro deducciones"}
Dada la premisa "si $A$, entonces $B$" y una segunda premisa sobre solo una de las dos declaraciones, hay cuatro casos.

| premisas | conclusión | razonamiento |
| --- | --- | --- |
| $A \Rightarrow B$ y $A$ | $B$ | válido (modus ponens) |
| $A \Rightarrow B$ y no $B$ | no $A$ | válido (modus tollens) |
| $A \Rightarrow B$ y $B$ | $A$ | inválido (afirmación del consecuente) |
| $A \Rightarrow B$ y no $A$ | no $B$ | inválido (negación del antecedente) |

Las deducciones válidas comienzan con un antecedente verdadero o un falso consecuente. Si en cambio todo lo que sabemos es que el antecedente es falso o que el consecuente es verdadero, nada sigue sobre la otra afirmación.
:::

## Deducciones no válidas

:::attenzione{#affermazione-del-conseguente titolo="Afirmación del consecuente"}
De las premisas "si $A$, entonces $B$" y "$B$", *no* se deduce que $A$ sea verdad. De "Si llueve, el camino está mojado" y "El camino está mojado", no podemos concluir que está lloviendo, porque el equipo de limpieza de la calle puede haber lavado el camino. En la tabla de verdad para implicación, hay dos filas en las que $B$ es verdadero, una con $A$ verdadero y otra con $A$ falso. En ambas filas, la implicación es verdadera.
:::

:::attenzione{#negazione-dell-antecedente titolo="Negación del antecedente"}
De las premisas "si $A$, entonces $B$" y "*no* $A$", no se deduce que "no $B$" sea cierto. De "Si llueve, el camino está mojado" y "No está lloviendo hoy", no podemos concluir que el camino esté seco, por la misma razón: puede haber sido lavado. Cualquiera que cometa este error está usando la inversa, "si no $A$, entonces no $B$", que no es equivalente a la implicación dada.
:::

:::osservazione{#non-si-puo-stabilire titolo="La respuesta «no se puede determinar»"}
Muchas preguntas incluyen la opción de respuesta "no se puede determinar". Esto es correcto cuando hay dos situaciones consistentes con todas las premisas, y la afirmación en cuestión es verdadera en la primera pero falsa en la segunda. Las premisas "Si nieva, la escuela está cerrada" y "La escuela está cerrada hoy" son consistentes tanto con un día nevado como con un día en el que no está nevando y la escuela está cerrada para una elección. Por tanto, si está nevando hoy no se puede determinar.
:::

## Cadenas de implicaciones

:::teorema{#proprieta-transitiva titolo="Propiedad transitiva"}
Si "si $A$, entonces $B$" y "si $B$, entonces $C$" se mantienen, entonces "si $A$, entonces $C$" también se mantienen. De hecho, cuando $A$ es verdadero, la primera implicación hace $B$ verdadero, y el segundo entonces hace $C$ verdadero. De las premisas "Si Franco se va de vacaciones, María lo reemplaza" y "Si María lo reemplaza, Carlo también trabaja los sábados", se deduce que si Franco se va de vacaciones, Carlo también trabaja los sábados. Una cadena puede tener más enlaces, y la regla aplica un enlace a la vez.
:::

:::osservazione{#catene-all-indietro titolo="Recorrido de una cadena en sentido inverso"}
Reemplazar cada eslabón por su contrarrecíproca nos permite seguir la cadena en la dirección opuesta con todas las declaraciones negadas.

| cadena directa | cadena en sentido inverso |
| --- | --- |
| $A \Rightarrow B \Rightarrow C$ | no $C \Rightarrow$ no $B \Rightarrow$ no $A$ |

Si un empleado que participa en el proyecto toma el curso y todos los que toman el curso reciben el certificado, entonces un empleado sin certificado no tomó el curso y, por tanto, no participa en el proyecto. El hecho dado en una pregunta de examen es a menudo la negación del último enlace. Siguiendo la cadena hacia atrás se obtiene la respuesta mediante aplicaciones repetidas de modus tollens.
:::

:::attenzione{#catene-spezzate titolo="Flechas que no se conectan"}
Dos implicaciones forman una cadena solo si el consecuente de la primera es el antecedente de la segunda. Las premisas "Si hay huelga, Paola trabaja desde casa" y "Si nieva, Paola trabaja desde casa" no implican ninguna relación entre una huelga y la nevada. Ambas flechas apuntan a "Paola trabaja desde casa", por lo que saber que Paola trabaja desde casa no nos dice cuál de las dos causas ocurrió. Es posible que tampoco lo hiciera.
:::

## Reglas y requisitos de admisión

:::esempio{#requisiti-necessari titolo="«Solo pueden participar quienes…»"}
Una convocatoria de oposición establece que «Solo podrán participar los aspirantes que posean un título y el permiso de conducir de categoría B». Se traduce como «si un aspirante participa, entonces tiene un título y el permiso de conducir de categoría B», por lo que cada requisito es una condición *necesaria*.

- Cualquier persona que participe tiene un diploma y una licencia, por modus ponens.
- Cualquier persona que carece de un diploma o carece de una licencia no participa, por modus tollens. La ausencia de un solo requisito es suficiente.
- No se sabe si un candidato que cumple con ambos requisitos participa, porque el anuncio no dice que cumplir con los requisitos es suficiente.

La negación de "tiene un diploma y tiene una licencia" es "no tiene un diploma o no tiene una licencia", según las leyes de De Morgan, introducidas en el tema sobre conectivos.
:::

:::esempio{#requisiti-sufficienti titolo="Requisitos suficientes y «todos y solo ellos»"}
Dos conjuntos de reglas tratan a un candidato que obtuvo $18$ puntos en el examen escrito de manera diferente.

- "Scoring al menos $21$ puntos en el examen escrito es suficiente para la admisión al examen oral". La regla solo se dirige a aquellos que obtuvieron al menos $21$ puntos, y, por tanto, no podemos determinar si el candidato que obtuvo $18$ puntos es admitido.
- "Todos y solo aquellos candidatos que obtengan al menos $21$ puntos en el examen escrito son admitidos al examen oral". Anotar al menos $21$ puntos es necesario y suficiente, y, por tanto, no se admite al candidato que obtuvo $18$ puntos.
:::

:::osservazione{#necessariamente-vera titolo="«Debe ser verdadero», «puede ser verdadero» y «no puede ser verdadero»"}
Las preguntas de examen le piden que clasifique una declaración en relación con las premisas que se asumen que son verdaderas.

- Un enunciado **tiene que ser verdadero** si lo es en toda situación compatible con las premisas.
- Un enunciado **no puede ser verdadero** si es falso en toda situación compatible con las premisas.
- Un enunciado *puede ser verdadero* si existe al menos una situación compatible con las premisas en que es verdadero.

Dada la premisa "Si llueve, Luca toma el autobús", la afirmación "está lloviendo y Luca no toma el autobús" no puede ser cierta, porque este es el único caso en el que la implicación es falsa. La afirmación "no está lloviendo y Luca toma el autobús" puede ser cierta, y la afirmación "si Luca no toma el autobús, entonces no está lloviendo" debe ser cierta, porque es la contrarrecíproca de la premisa.
:::

## Métodos rápidos para preguntas de examen

:::osservazione{#metodi-rapidi titolo="Dibujar flechas en el margen y eliminar las opciones de respuesta"}
Las preguntas sobre las condiciones e implicaciones se pueden resolver con algunas notas en el margen.

- **Dibuja una flecha en el margen**: escribe la premisa como una flecha, usando iniciales para las oraciones. "Si", "es suficiente", y "cuando quiera" ir al principio de la flecha. "Solo si", "es necesario que" y "es necesario que" se van al final.
- **Solo una forma equivalente**: de la recíproca, lo inversa y lo contrarrecíproca, solo lo contrarrecíproca es equivalente a la implicación dada. Descartar las opciones que utilicen la recíproca o la inversa. Dado que lo recíproca y lo inversa son equivalentes entre sí, dos opciones que dicen lo mismo de diferentes maneras deben estar equivocadas cuando hay una sola respuesta correcta.
- **El caso prohibido**: dado "si es $A$, entonces $B$", la única situación imposible es "$A$ y no $B$". En las preguntas que preguntan qué "no puede ser verdad", busque la opción que afirma el antecedente y niega el consecuente.
- **Contraejemplo**: para descartar una elección de respuesta, es suficiente encontrar una situación consistente con las premisas en las que la elección es falsa.
- **Cadenas**: ordena las flechas en secuencia. Si el hecho dado niega el último eslabón, siga la cadena hacia atrás, negando cada eslabón.
:::
