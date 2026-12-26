---
titolo: "Lógica"
sommario: "Negación de enunciados, uso de implicaciones y condiciones necesarias y suficientes, comprobación de silogismos mediante diagramas de Venn y resolución de preguntas sobre grupos de personas, ordenaciones, proporciones, series numéricas y símbolos que representan números."
---

## Enunciados y conectores lógicos

:::definizione{#enunciato titolo="Enunciados"}
Una **declaración** es una oración que es verdadera o falsa. "Milán está en Lombardía" es una afirmación verdadera, y "Una hora tiene $50$ minutos" es falsa. Las preguntas y los comandos no son declaraciones porque no son ni verdaderas ni falsas. Las letras mayúsculas representan proposiciones, por ejemplo, $A$ = «Luca tiene permiso de conducir». En las preguntas de lógica del TIEC, debes dar por verdaderas las afirmaciones del enunciado y determinar qué otras afirmaciones son necesariamente verdaderas o falsas.
:::

:::definizione{#connettivi titolo="Negación, conjunción y disyunción"}
Las palabras "no", "y" y "o" forman declaraciones compuestas de las simples. Se llaman **conectivos**, y el valor de verdad de una declaración compuesta depende solo de los valores de verdad de sus partes.

- La **negación** $\lnot A$ ("no $A$") es verdadera cuando $A$ es falsa.
- La **conjunción** $A \land B$ («$A$ y $B$») solo es verdadera cuando $A$ y $B$ son *ambas* verdaderas.
- La **disyunción** $A \lor B$ ("$A$ o $B$") es verdadera cuando *al menos una* de las dos afirmaciones es verdadera, incluso cuando ambas son verdaderas.

| $A$ | $B$ | $A \land B$ | $A \lor B$ |
| --- | --- | --- | --- |
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

La tabla, llamada **tabla de verdad**, enumera las cuatro posibilidades. Sean $A$ = «Sara habla inglés» y $B$ = «Sara habla alemán». Si Sara solo habla inglés, «Sara habla inglés y alemán» es falso, mientras que «Sara habla inglés o alemán» es verdadero. Las palabras "pero" y "todavía" tienen el mismo efecto en los valores de verdad que "y"
:::

:::osservazione{#o-esclusiva titolo="«O» inclusiva y exclusiva"}
A menos que se indique el opuesto, "o" es inclusivo. La disyunción **exclusiva** («o $A$ o $B$, pero no ambas») es verdadera cuando *exactamente una* de las dos partes es verdadera. Frases como "pero no ambos" y "solo uno de los dos" indican este significado. La afirmación "Giulia o Marco ganan el premio, pero no ambos" es falsa si ambos ganan.
:::

## Negación de enunciados

::::teorema{#de-morgan titolo="Leyes de De Morgan"}
$$
\lnot (A \land B) \equiv \lnot A \lor \lnot B,
\qquad
\lnot (A \lor B) \equiv \lnot A \land \lnot B .
$$
El símbolo $\equiv$ significa que las dos sentencias son verdaderas en los mismos casos. Negar una declaración unida por "y", negar ambas partes y cambiar "y" a "o". Negar una declaración unida por "o", negar ambas partes y cambiar "o" a "y". La negación de "El vuelo está a tiempo y el equipaje ha llegado" es "El vuelo no está a tiempo o el equipaje no ha llegado". La negación de "Marco va al cine o al teatro" es "Marco no va ni al cine"

:::dimostrazione
La conjunción $A \land B$ es falsa cuando al menos una de sus partes es falsa. Así su negación dice que al menos una parte es falsa, dando $\lnot A \lor \lnot B$. La disyunción $A \lor B$ es falsa solamente cuando ambas partes son falsas, y, por tanto, su negación es $\lnot A \land \lnot B$.
:::
::::

:::attenzione
La negación de "$A$ y $B$" *no* es "no $A$ y no $B$". Si el vuelo está a tiempo y el equipaje no ha llegado, "El vuelo está a tiempo y el equipaje ha llegado" es falso, y "El vuelo no está a tiempo y el equipaje no ha llegado" también es falso. Una declaración y su negación siempre tienen valores de verdad opuestos, y, por tanto, la segunda declaración no es la negación de la primera.
:::

:::teorema{#negazione-quantificatori titolo="Negación de enunciados con «todos», «algunos» y «ninguno»"}
Los cuantificadores «todos», «cada» y «ninguno» se refieren a la totalidad de una categoría. Los cuantificadores «algunos» y «al menos uno» indican que existe *como mínimo un elemento* que cumple la condición. En lógica, «algunos» no excluye que puedan ser todos.

| Enunciado | Negación |
| --- | --- |
| Todos los $A$ son $B$ | Al menos un $A$ no es $B$ |
| Al menos un $A$ no es $B$ | Todos los $A$ son $B$ |
| Ningún $A$ es $B$ | Al menos un $A$ es $B$ |
| Al menos un $A$ es $B$ | Ningún $A$ es $B$ |

Esto funciona porque una declaración sobre *todos* los miembros se vuelve falsa tan pronto como un solo miembro no la satisface. Solo un contador cerrado hace que "Todos los contadores estén abiertos" sea falso, y, por tanto, la negación es "Al menos un contador no está abierto", o equivalentemente, "No todos los contadores están abiertos"
:::

:::attenzione
La negación de "Todos los empleados son graduados universitarios" *no* es "Ninguno de los empleados son graduados universitarios". En una oficina con $10$ empleados, $7$ de los cuales son graduados, ambas declaraciones son falsas. "Solo algunos de los empleados son graduados universitarios" tampoco es la negación, porque es falsa en una oficina donde nadie es graduado y la declaración original también es falsa.
:::

:::esempio{titolo="Dos cuantificadores en un mismo enunciado"}
Negar "Cada sucursal tiene al menos un empleado que habla alemán" en dos pasos. Primero niega "cada rama", que se convierte en "al menos una rama". Luego niega el resto. La frase "tiene al menos un empleado que habla alemán" se convierte en "no tiene empleados que hablan alemán". Por tanto, la negación es "al menos una sucursal no tiene empleados que hablan alemán"
:::

## Implicaciones y condiciones necesarias y suficientes

:::definizione{#implicazione titolo="Implicación"}
La **implicación** «si $A$, entonces $B$», que se escribe $A \Rightarrow B$, es falsa en *un único* caso, cuando $A$ es verdadera y $B$ es falsa. La declaración $A$ se llama **antecedente** y $B$ **consecuente**.

| $A$ | $B$ | $A \Rightarrow B$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Solo un día lluvioso en el que se juega refuta "Si llueve, el juego se pospone". En un día sin lluvia, la condición no surge, y, por tanto, la declaración no se refuta. "Todos los $A$ son $B$" es equivalente a la implicación "si un elemento es un $A$, entonces es un $B$"
:::

:::teorema{#negazione-implicazione titolo="Negación de una implicación"}
$$
\lnot (A \Rightarrow B) \equiv A \land \lnot B .
$$
La implicación es falsa solo cuando $A$ es verdadera y $B$ es falsa, y, por tanto, su negación establece exactamente ese caso. La negación contiene una «y» y ningún «si». La negación de «si estudio, apruebo el examen» es «estudio y no apruebo el examen».
:::

:::teorema{#contronominale titolo="Contrarrecíproca, recíproca e inversa"}
Dada una implicación $A \Rightarrow B$, el **contrapositivo** $\lnot B \Rightarrow \lnot A$ es equivalente a la implicación original. La **recíproca** $B \Rightarrow A$ y la **inversa** $\lnot A \Rightarrow \lnot B$ no son equivalentes a la implicación original.

| $A$ | $B$ | $A \Rightarrow B$ | $\lnot B \Rightarrow \lnot A$ | $B \Rightarrow A$ |
| --- | --- | --- | --- | --- |
| V | V | V | V | V |
| V | F | F | F | V |
| F | V | V | V | F |
| F | F | V | V | V |

El contrapositivo se sostiene porque si $B$ es falso y $A$ era verdadero, la implicación haría que $B$ sea cierto. De "Si Giorgio vive en Nápoles, vive en Campania", se sigue que "Si Giorgio no vive en Campania, no vive en Nápoles". Lo contrario, "Si Giorgio vive en Campania, vive en Nápoles", falla para alguien que vive en Salerno.

::venn{tipo="incluso" zone="u" nomi="Campania,Naples" etichetteNomi="Campania,Nápoles" universo=1 titolo="Nápoles se encuentra dentro de Campania. Cualquier persona fuera de Campania, en la región sombreada, también está fuera de Nápoles."}

:::

:::definizione{#condizione-necessaria-sufficiente titolo="Condiciones necesarias y suficientes"}
Si se cumple $A \Rightarrow B$, entonces $A$ es una **condición suficiente** para $B$, y $B$ es una **condición necesaria** para $A$. Si ambos $A \Rightarrow B$ y $B \Rightarrow A$ se mantienen, entonces $A$ es **necesario y suficiente** para $B$. Escribimos $A \Leftrightarrow B$ ("$A$ si y solo si $B$").

- "$A$ es suficiente para $B$", "$A$ es suficiente para $B$", y "$B$ si $A$" significan $A \Rightarrow B$.
- "$B$ es necesario para $A$", "$B$ es necesario para $A$", y "$A$ solo si $B$" significan $A \Rightarrow B$.

"Un diploma de escuela secundaria es necesario para inscribirse en la universidad" significa "Si alguien está inscrito en la universidad, entonces tienen un diploma de escuela secundaria". No implica que todos con un diploma está inscrito porque un diploma por sí solo es insuficiente.
:::

:::teorema{#deduzioni-corrette titolo="Inferencias válidas"}
Dos inferencias válidas siguen de una implicación verdadera $A \Rightarrow B$.

- Si $A$ es verdadero, entonces $B$ es verdadero.
- Si $B$ es falso, entonces $A$ es falso.

La segunda inferencia aplica el contrapositivo a un caso específico. De "Si la cafetería está abierta, Lucia sale a desayunar" y "Lucia no salió a desayunar hoy", se deduce que la cafetería está cerrada hoy. Las inferencias pueden ser encadenadas. De $A \Rightarrow B$, $B \Rightarrow C$, y "$C$ es falso", se deduce que $B$ es falso, y, por tanto, que $A$ es falso.
:::

:::osservazione{#deduzioni-scorrette titolo="Inferencias no válidas"}
Dado $A \Rightarrow B$, no sigue nada sobre $A$ cuando $B$ es verdadero, o sobre $B$ cuando $A$ es falso. Deducir $A$ de $B$ es la falacia de **afirmación del consecuente**. Inferir $\lnot B$ de $\lnot A$ se llama **negar el antecedente**. Dado que "si Paolo pasa la prueba, se inscribe en el programa de economía", sabiendo que se inscribió en economía no nos dice si pasó la prueba, porque puede haber calificado de otra manera. En tales preguntas, la respuesta correcta es una elección como "No se puede determinar"
:::

:::definizione{#equivalenza titolo="Enunciados equivalentes"}
Dos proposiciones son **equivalentes** si son verdaderas exactamente en los mismos casos, es decir, si tienen tablas de verdad idénticas. Para encontrar qué enunciado es equivalente a uno dado, busque la opción que es verdadera y falsa en los mismos casos que el original. Junto con el contrapositivo, otra equivalencia útil es
$$
A \Rightarrow B \equiv \lnot A \lor B ,
$$
que se mantiene porque ambas sentencias son falsas exactamente en el mismo caso, cuando $A$ es verdadero y $B$ es falso. Por tanto, "Si salgo, tomo mi paraguas" es equivalente a "No salgo o tomo mi paraguas"
:::

## Silogismos y diagramas de Venn

:::definizione{#sillogismo titolo="Silogismos"}
Un **silogismo** es un argumento con dos premisas y una conclusión. Sus premisas se refieren a tres categorías, una de las cuales, el **término medio**, aparece en ambas. El silogismo es **válido** si la conclusión es verdadera en *cada* situación en la que las premisas son verdaderas. Si las premisas son verdaderas en el mundo real es irrelevante porque las preguntas las toman como verdaderas. Estas preguntas también suponen que cada categoría mencionada tiene al menos un miembro.
:::

:::teorema{#schemi-sillogismi titolo="Patrones válidos"}
Los siguientes silogismos son válidos para cualquier elección de las categorías $A$, $B$ y $C$.

| Primera premisa | Segunda premisa | Conclusión |
| --- | --- | --- |
| Todos los $A$ son $B$ | Todos los $B$ son $C$ | Todos los $A$ son $C$ |
| Todos los $A$ son $B$ | Ningún $B$ es $C$ | Ningún $A$ es $C$ |
| Algunos $A$ son $B$ | Todos los $B$ son $C$ | Algunos $A$ son $C$ |
| Algunos $A$ son $B$ | Ningún $B$ es $C$ | Algunos $A$ no son $C$ |

El primer patrón se mantiene porque si la circunferencia para $A$ se encuentra dentro de la circunferencia para $B$ y la circunferencia para $B$ se encuentra dentro de la circunferencia para $C$, entonces la circunferencia para $A$ se encuentra dentro de la circunferencia para $C$. En el tercer y cuarto patrón, consideremos al miembro cuya existencia está garantizada por la premisa que contiene "algunos". Ese miembro pertenece al $B$, y, por tanto, la segunda premisa nos dice si también pertenece al $C$.

::venn{tipo="tre" zone="abc,bc,c" nomi="A,B,C" titolo="Todos los $A$ son $B$ y todos los $B$ son $C$. Solo las regiones sombreadas pueden contener elementos y los que pertenecen a $A$ se encuentran dentro de $C$."}

:::

:::osservazione{#venn-tre-insiemi titolo="Comprobación de una conclusión con tres círculos"}
Para probar una conclusión, dibuje tres círculos, uno para cada categoría, y use las premisas de la siguiente manera.

- "Todos los $A$ son $B$" deja las regiones de $A$ fuera de $B$ vacías. «Ningún $A$ es $B$» deja las regiones comunes a $A$ y $B$ vacías.
- "Algunos $A$ son $B$" coloca una marca $\times$ en una de las regiones restantes comunes a $A$ y $B$.

La conclusión se deduce necesariamente si ya se puede leer del diagrama. Con las premisas "Todos los médicos son graduados universitarios" y "Algunos graduados universitarios son atletas", la marca $\times$ puede estar fuera del círculo de médicos, y, por tanto, "Algunos médicos son atletas" no sigue.

::venn{tipo="tre" zone="ab,abc,b,bc,c" nomi="doctors,grads,athletes" etichetteNomi="médicos,titulados,deportistas" elementi="bc:×" titolo="El titulado universitario que es deportista, señalado con $\times$, puede quedar fuera del círculo de los médicos, por lo que no se deduce la conclusión sobre los médicos y los deportistas."}

:::

## Problemas con datos de conjuntos

:::teorema{#conteggio-due-insiemi titolo="Recuento con dos conjuntos"}
Si $|A|$ indica el número de elementos en el conjunto $A$, entonces
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Sumar $|A|$ y $|B|$ cuenta los elementos comunes dos veces, y, por tanto, restarlos una vez. Esta fórmula es útil en preguntas sobre grupos de personas y las actividades que eligen. De $40$ clientes, $23$ tienen un plan telefónico, $19$ tienen un plan de Internet y $9$ tienen ambos. El número con al menos un plan es $23 + 19 - 9 = 33$, y, por tanto, $40 - 33 = 7$ no tienen ninguno. El número con solo un plan de teléfono es $23 - 9 = 14$.

::venn{zone="a,ab,b" nomi="T,I" elementi="a:14;ab:9;b:10;u:7" titolo="Contratos de telefonía ($T$) e internet ($I$). En total, $14 + 9 + 10 = 33$ clientes tienen al menos un contrato y $7$ no tienen ninguno."}

:::

:::teorema{#conteggio-tre-insiemi titolo="Recuento con tres conjuntos"}
Para tres conjuntos, se tiene
$$
|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C| .
$$
Un elemento común a los tres conjuntos se cuenta tres veces en la primera suma y se resta tres veces en las intersecciones por pares, y, por tanto, se agrega una vez al final. En la práctica, rellene el diagrama desde el centro hacia afuera. En una clase de $50$ estudiantes, $22$ estudian inglés, $18$ francés y $15$ español. De ellos, $7$ estudian inglés y francés, $5$ inglés y español, $4$ francés y español, y $2$ los tres idiomas. Coloque $2$ en el centro y $7 - 2 = 5$ en la región para inglés y francés, pero no español, y continúe hacia afuera. El número de personas que solo estudian inglés es $22 - 5 - 3 - 2 = 12$. El número de personas que estudian al menos un idioma es
$$
22 + 18 + 15 - 7 - 5 - 4 + 2 = 41 ,
$$
$9$ estudiantes no estudian ninguno de los idiomas.

::venn{tipo="tre" nomi="I,F,S" elementi="a:12;b:9;c:8;ab:5;ac:3;bc:2;abc:2;u:9" titolo="Estudiantes que estudian inglés ($I$), francés ($F$) y español ($S$), con las regiones rellenadas desde el centro hacia afuera."}

:::

## Ordenaciones y comparaciones

:::definizione{#relazioni-di-ordine titolo="Comparaciones"}
Frases como "es más alto que", "gana más que" y "llega antes" expresan **comparaciones**. Tienen la **propiedad transitiva**. Si Anna es más alta que Bruno y Bruno es más alto que Carla, entonces Anna es más alta que Carla. Para resolver una pregunta, exprese cada declaración usando $>$ en una dirección consistente y organice los nombres en una recta. Escribir "Carla es más corta que Bruno" como $B > C$. De $D > A$, $A > B$ y $B > C$, el resultado es la cadena
$$
D > A > B > C ,
$$
Así que Dario es más alto y Carla es más corta.
:::

:::osservazione{#ordinamenti-indeterminati titolo="Comparaciones que no se pueden determinar"}
A menudo la información es insuficiente para ordenar a todos. "Marco gana más que Luca" y "Paola gana más que Luca" nos dicen que Luca gana menos que ambos, pero dejan la comparación entre Marco y Paola indeterminada. Las preguntas que preguntan qué declaración es *necesariamente* verdadera requieren una relación que se mantenga en *cada* orden consistente con la información. Para eliminar una elección, dar un posible orden en el que es falso. Para posiciones en una recta o una carrera, escriba todos los arreglos posibles, generalmente dos o tres, y busque lo que tienen en común.
:::

## Proporciones y razonamiento numérico

:::teorema{#proporzionalita titolo="Proporcionalidad directa, inversa y compuesta"}
Dos magnitudes son **directamente proporcionales** si su cociente es constante e **inversamente proporcionales** si su producto es constante. Si $5$ portátiles cuestan $7{,}50$ euros, un portátil cuesta $1{,}50$ euros y $12$ portátiles cuestan $18$ euros. Si $6$ trabajadores completan un trabajo en $10$ días, el trabajo toma $60$ días-trabajador, y, por tanto, $4$ trabajadores necesitan $15$ días.

Cuando intervienen más de dos magnitudes, se calcula cuánto produce *una* unidad en *una* unidad de tiempo. Si $3$ máquinas producen $240$ piezas en $4$ horas, el número de piezas que una máquina produce en una hora es
$$
\frac{240}{3 \cdot 4} = 20 \text{ piezas},
$$
así que $5$ máquinas que trabajan durante $6$ horas producen $5 \cdot 6 \cdot 20 = 600$ piezas. Para ver proporciones y porcentajes, consulte el capítulo "Conjuntos, números y porcentajes"
:::

:::teorema{#miscele titolo="Medias ponderadas y mezclas"}
Cuando se mezclan $p$ kg de un producto cuyo precio es $a$ con $q$ kg de un producto cuyo precio es $b$, el precio por kilogramo de la mezcla es la **media ponderada**
$$
\frac{p \cdot a + q \cdot b}{p + q} .
$$
El numerador es el coste total y el denominador es el peso total. Si se mezclan $30$ kg de café a $4$ euros por kg con $20$ kg a $9$ euros por kg, la mezcla cuesta $\dfrac{120 + 180}{50} = 6$ euros por kg. La media ponderada siempre se sitúa entre $a$ y $b$, más cerca del precio del producto presente en la mayor cantidad.
:::

:::osservazione{#problemi-con-equazioni titolo="Traducción de problemas a ecuaciones"}
Muchas preguntas de razonamiento numérico se pueden resolver eligiendo una desconocida y escribiendo una ecuación o un sistema de ecuaciones. Un teatro vende $30$ entradas, entradas a precio completo a $8$ euros y entradas con descuento a $5$ euros, y recibe $204$ euros. Si $x$ entradas son a precio completo, entonces $30 - x$ están descontadas, por lo que
$$
8x + 5\,(30 - x) = 204
\iff
3x = 54
\iff
x = 18 .
$$
Hay $18$ boletos a precio completo y $12$ boletos con descuento. Como comprobación, $18 \cdot 8 + 12 \cdot 5 = 144 + 60 = 204$. Para sistemas, véase el capítulo "Ecuaciones, inecuaciones y sistemas"
:::

## Series numéricas y símbolos

:::definizione{#serie-numeriche titolo="Series numéricas"}
Una **sucesión numérica** que hay que completar es una lista de números generada según una regla. La pregunta pide el término que falta. Las siguientes reglas ocurren con mayor frecuencia.

- Diferencia constante. En $4, 7, 10, 13$, cada término aumenta en $3$.
- Diferencias que crecen en un patrón regular. En $1, 3, 7, 13, 21$, las diferencias son $2, 4, 6, 8$.
- Ratio constante. En $3, 6, 12, 24$, cada término es el doble del anterior.
- Dos operaciones en sucesión. En $2, 5, 11, 23$, cada término es el doble del anterior más $1$.
- Cuadrados, cubos y variaciones sobre ellos. Los números $2, 5, 10, 17, 26$ tienen la forma $n^2 + 1$.
- Cada término es la suma de los dos términos anteriores, como en $2, 3, 5, 8, 13$.

Siempre verifique primero la secuencia de diferencias entre términos consecutivos. Si las diferencias no muestran patrón, mire las proporciones.
:::

:::osservazione{#serie-intercalate titolo="Series alternas e intercaladas"}
En algunas secuencias se alternan dos reglas. En $3, 8, 6, 11, 9$, sumar $5$ y restar $2$, y, por tanto, el siguiente término es $14$. En otros, los términos impares y pares forman dos secuencias separadas. En $2, 30, 4, 27, 8, 24$, los términos impares $2, 4, 8$ se duplican y los términos pares $30, 27, 24$ disminuyen en $3$. Una secuencia larga con altibajos a menudo puede ser reconocida como intercalada.
:::

:::teorema{#simboli-numeri titolo="Símbolos que representan números"}
En las preguntas con formas o letras que representan números, cada símbolo es un desconocido y cada igualdad es una ecuación. Si $\triangle + \triangle + \square = 17$ y $\triangle + \square = 11$, restando la segunda ecuación de la primera da $\triangle = 6$, y, por tanto, $\square = 5$. Cuando los símbolos se producen en pares en tres ecuaciones, ayuda a sumar los tres. Dado
$$
\begin{cases}
\triangle + \square = 12 \\
\square + \bigcirc = 15 \\
\triangle + \bigcirc = 13
\end{cases}
$$
La adición da $2\,(\triangle + \square + \bigcirc) = 40$, o $\triangle + \square + \bigcirc = 20$. Restar cada ecuación de $20$ da $\bigcirc = 8$, $\triangle = 5$ y $\square = 7$.
:::

:::osservazione{#cifre-lettere titolo="Letras que representan dígitos"}
Cuando las letras representan cifras, un número de dos cifras escrito $AB$ tiene el valor $10A + B$. Esto traduce la pregunta en una ecuación. Por ejemplo, $AB + BA = 10A + B + 10B + A = 11\,(A + B)$, y, por tanto, la suma de un número de dos cifras y el número con sus cifras invertidos es siempre un múltiplo de $11$. Si es $AB + BA = 99$, entonces $A + B = 9$. Las cifras son números enteros de $0$ a $9$, y la primera cifra de un número no puede ser $0$. Estas restricciones descartan muchas posibilidades.
:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Métodos rápidos para preguntas de opción múltiple"}
Con un minuto por pregunta, muchos problemas de lógica se pueden resolver en unos pocos pasos.

- **Forma de la respuesta**. La negación de una implicación contiene "y" y no "si", por lo que las elecciones que contienen "si" pueden eliminarse inmediatamente. La negación de una declaración de "todos" contiene "al menos uno... no es" o "no todos"
- **Casos falsos**. La negación de una declaración describe exactamente los casos en que es falsa.
- **Contraejemplo**. Elimina una respuesta encontrando una situación consistente con la información dada en la que esa respuesta es falsa. Categorías familiares como animales, números o ciudades son suficientes para los silogismos.
- **Hacer un dibujo al margen**. Usar letras para las declaraciones, flechas para las implicaciones, una recta de $>$ símbolos para las órdenes y tres circunferencias para los conjuntos, rellenados desde el centro hacia afuera.
- **Probar las opciones de respuesta**. Para preguntas numéricas y de símbolos, sustitúyase cada elección por las condiciones de la pregunta. La respuesta es la que satisface a todos ellos. Para una secuencia, inserte el valor propuesto y compruebe que la regla se mantiene hasta el último término.
- **Orden de magnitud**. En un problema de proporción, el resultado debe aumentar o disminuir en la dirección esperada. Con menos trabajadores, se necesitan más días y, por tanto, cualquier respuesta más corta que el tiempo inicial puede eliminarse.
:::
