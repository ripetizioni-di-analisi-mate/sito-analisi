---
titolo: "Razonamiento lógico y problemas"
sommario: "Enunciados, condiciones, cuantificadores, conjuntos, restricciones y procedimientos con ejemplos, diagramas y comprobación de conclusiones."
---

## Enunciados y valores de verdad

:::definizione{#enunciati titolo="Enunciados y premisas"}
Un **enunciado**, también llamado proposición, es una oración de la que se puede decir que es verdadera o falsa. "El código contiene cuatro dígitos" es una declaración, porque al mirar el código se establece si es verdadero. "Entrar en el código" es una instrucción, y preguntar si una instrucción es verdadera no tiene sentido, y, por tanto, no es una declaración. Verdadero y falso se llaman **valores de verdad**.

Cada proposición se representa con una letra mayúscula, por ejemplo, $P$ = «el código contiene cuatro cifras». Dentro de un argumento la misma letra siempre denota la misma declaración.

Las **premisas** son los datos que el enunciado de la pregunta da por verdaderos. Una conclusión **se deduce** de las premisas si es verdadera en todas las situaciones en las que las premisas son verdaderas. Solo las premisas escritas en la pregunta cuentan. Si el texto dice que todos los vehículos eléctricos en el depósito son rojos, en esa cuestión lo son, a pesar de que los vehículos eléctricos de otros colores existen en otros lugares.
:::

:::esempio{titolo="Una conclusión posible y otra necesaria"}
Las instalaciones están "todas las muestras numeradas están catalogadas" y "la muestra $a$ está catalogada". La pregunta es si el número $a$ es el número.

La primera premisa dice que cada muestra con un número está en el catálogo, y no dice nada sobre las muestras sin un número. Por tanto, hay dos situaciones en las que ambas premisas son verdaderas.

- La muestra $a$ está catalogada y numerada.
- La muestra $a$ está catalogada y no tiene número.

Las premisas no permiten decidirlo, de modo que queda **indeterminado** si $a$ está numerado. En cambio, si la segunda premisa fuera «$a$ está numerado», la primera se aplicaría a $a$ y «$a$ está catalogado» sería una conclusión **necesaria**, es decir, una que se deduce de las premisas.

Un **contraejemplo** es una situación en la que las premisas son verdaderas y la conclusión propuesta es falsa. La segunda situación en la lista es un contraejemplo a la conclusión "$a$ está numerado". Un ejemplo es suficiente para rechazar una conclusión.
:::

:::osservazione
Las preguntas hacen tres cosas diferentes sobre las mismas premisas.

- "Puede ser verdad" pide al menos una situación, entre aquellas en las que las premisas son verdaderas, donde la frase es verdadera.
- "Debe ser verdad" pide que la frase sea verdadera en todas esas situaciones.
- "Es imposible" pide que la frase sea falsa en todas esas situaciones.

En el ejemplo de las muestras, "$a$ está numerado" puede ser verdadero, porque es verdadero en la primera situación, y no tiene por qué ser cierto, porque es falso en la segunda.
:::

## Conectores lógicos y negaciones

:::definizione{#connettivi titolo="Conjunción y disyunción"}
Una **conectiva** es una palabra, como «no», «y» u «o», que forma un nuevo enunciado a partir de uno o dos enunciados. Sean $P$ = «Luca tiene el billete» y $Q$ = «Luca tiene el documento».

- La **negación** "Luca no tiene el billete" se escribe $\neg P$ y se lee "no $P$". Es verdad cuando $P$ es falso y falso cuando $P$ es verdadero.
- La **conjunción** «Luca tiene el billete *y* el documento» se escribe $P\land Q$ y se lee «$P$ y $Q$». Es cierto cuando ambas afirmaciones son ciertas.
- La **disyunción** "Luca tiene el billete *o* el documento" se escribe $P\lor Q$ y se lee "$P$ o $Q$". Es verdadera cuando al menos una de las dos proposiciones es verdadera, incluso cuando ambas lo son. Por eso se llama *inclusiva*.

Una **tabla de verdad** muestra, en cada fila, una combinación de valores verdadero (V) y falso (F) para las proposiciones iniciales, junto con el valor de la proposición compuesta. Incluye todas las combinaciones posibles.

| $P$ | $Q$ | $P\land Q$ | $P\lor Q$ |
| --- | --- | --- | --- |
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

En la segunda fila Luca tiene el billete y no tiene el documento, y, por tanto, la conjunción es falsa y la disyunción es verdadera.

“Luca tiene exactamente una de las dos cosas” requiere al menos una afirmación para ser verdad y no ambas. Está escrito $(P\lor Q)\land\neg(P\land Q)$ y es verdadero en la segunda y tercera filas. En las preguntas de este capítulo, un "o" no calificado tiene el significado inclusivo.
:::

::::teorema{#de-morgan titolo="Leyes de De Morgan"}
Las leyes de De Morgan dicen cómo negar una oración construida con "y" o con "o".

- "No es cierto que Luca tenga el billete y el documento" significa que falta al menos uno, es decir, Luca no tiene el billete o no tiene el documento.
- "No es cierto que Luca tenga el billete o el documento" significa que ambos faltan, es decir, Luca no tiene el billete y no tiene el documento.

En símbolos, para cualquier declaración $P$ y $Q$,
$$
\neg(P\land Q)\iff(\neg P)\lor(\neg Q),
$$
$$
\neg(P\lor Q)\iff(\neg P)\land(\neg Q).
$$
El símbolo $\iff$ se lee "es equivalente a" e indica que las dos expresiones tienen el mismo valor de verdad en cada fila de la tabla.

:::dimostrazione
La conjunción $P\land Q$ es falsa en la segunda, tercera y cuarta filas de la tabla, es decir, en las filas donde al menos uno de $P$ y $Q$ es falso. Estas son las mismas filas donde $\neg P$ o $\neg Q$ es verdadero, y, por tanto, la primera equivalencia se mantiene. La disyunción $P\lor Q$ es falsa solo en la cuarta fila, que es la única en la que $\neg P$ y $\neg Q$ son ambas verdaderas, y, por tanto, la segunda se mantiene.
:::
::::

:::esempio{titolo="Requisitos para una solicitud"}
Una solicitud se completa exactamente cuando tiene una firma y al menos un detalle de contacto, teléfono o correo electrónico. Con $F$ = «hay una firma», $T$ = «hay un número de teléfono» y $E$ = «hay un correo electrónico», la solicitud está completa cuando $F\land(T\lor E)$ es verdadera. Es incompleta cuando la negación es verdadera, que se encuentra con las dos leyes de De Morgan, aplicadas primero a $\land$ y luego a $\lor$.
$$
\neg\bigl(F\land(T\lor E)\bigr)
\iff \neg F\lor\neg(T\lor E)
\iff \neg F\lor(\neg T\land\neg E).
$$
Por tanto, la solicitud está incompleta cuando falta la firma o cuando faltan el teléfono y el correo electrónico. Una solicitud con una firma y sin datos de contacto es incompleta.
:::

## Implicaciones y condiciones

:::definizione{#implicazione titolo="Implicación"}
Una **implicación** es una oración de la forma "si ..., entonces ...". Un padre le promete a su hijo: "Si apruebas el examen, te daré una bicicleta". Con $P$ = «el hijo aprueba el examen» y $Q$ = «el padre le regala la bicicleta», la promesa se escribe $P\Rightarrow Q$ y se lee «si $P$, entonces $Q$» o «$P$ implica $Q$». $P$ se llama **antecedente** y $Q$, **consecuente**.

La implicación es falsa cuando la promesa se rompe y es verdadera en todos los demás casos.

| $P$ | $Q$ | $P\Rightarrow Q$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

- Primera fila. El niño pasa el examen y recibe la bicicleta. La promesa se cumple, y, por tanto, la implicación es verdadera.
- Segunda fila. El niño pasa el examen y no recibe la bicicleta. La promesa se rompe, y, por tanto, la implicación es falsa.
- Tercera fila. El niño no pasa el examen y recibe la bicicleta de todos modos. El padre había dicho lo que sucedería si el examen se aprobó y nada sobre el caso contrario, y, por tanto, la promesa no se rompe y la implicación es verdadera.
- Cuarta fila. El niño no pasa el examen y no recibe la bicicleta. Aquí tampoco se rompe la promesa, y, por tanto, la implicación es verdadera.

La implicación es por tanto falsa en un caso solamente, con $P$ verdadero y $Q$ falso, y es verdad siempre que el antecedente es falso, cualquiera que sea $Q$ es. De manera similar, la regla "si el sensor detecta humo, envía una alerta" se rompe solo cuando el sensor detecta humo y no se envía ninguna alerta.

La implicación es verdadera exactamente en las filas donde $P$ es falsa o $Q$ es verdadera, y, por tanto, $P\Rightarrow Q$ es equivalente a $\neg P\lor Q$. Su negación es cierta solo en la segunda fila, y, por tanto, es equivalente a $P\land\neg Q$, es decir, a "el niño pasó el examen y no recibió la bicicleta".
:::

::::teorema{#contrapposta titolo="Contraposición y deducción"}
De la regla de "si llueve, el patio está mojado" se deduce que, si el patio no está mojado, no está lloviendo, porque con la lluvia el patio estaría mojado. La frase «si el patio no está mojado, no llueve» es la **contrarrecíproca** de la regla. Se obtiene intercambiando las dos sentencias y negando ambas.

En los símbolos, la implicación $P\Rightarrow Q$ es equivalente a su contra-positiva $\neg Q\Rightarrow\neg P$. Una implicación verdadera da dos deducciones.

- De $P\Rightarrow Q$ y $P$, $Q$ sigue. Llueve, y, por tanto, el patio está mojado.
- De $P\Rightarrow Q$ y $\neg Q$, $\neg P$ sigue. El patio no está mojado, y, por tanto, no está lloviendo.

:::dimostrazione
La implicación $P\Rightarrow Q$ es falsa solo cuando $P$ es verdadera y $Q$ es falsa. La contrarrecíproca solo es falsa cuando su antecedente $\neg Q$ es verdadero y su consecuente $\neg P$ es falso, es decir, en el mismo caso. Por tanto, las dos implicaciones tienen el mismo valor en cada fila de la tabla.

Si $P\Rightarrow Q$ y $P$ son verdaderos, entonces $Q$ es verdadero, porque con $Q$ falso la implicación sería falsa. Por la misma razón, si $P\Rightarrow Q$ es verdadero y $Q$ es falso, entonces $P$ es falso.
:::
::::

:::definizione{#necessario-sufficiente titolo="Condiciones necesarias y suficientes"}
La frase "si una persona nació en Roma, esa persona nació en Italia" es una implicación verdadera.

- Nacer en Roma es una condición **suficiente** para nacer en Italia, porque saber que una persona nació en Roma es suficiente para concluir que la persona nació en Italia.
- Nacer en Italia es una condición **necesaria** para nacer en Roma, porque quien no ha nacido en Italia tampoco ha nacido en Roma. La condición no es suficiente, dado que una persona nacida en Milán nació en Italia y no en Roma.

En general, cuando $P\Rightarrow Q$ es verdadero, $P$ es suficiente para $Q$ y $Q$ es necesario para $P$.

- "Una insignia es suficiente para la entrada" significa la entrada de la insignia $\Rightarrow$. La insignia es una condición suficiente, es decir, quien tiene la insignia entra.
- "La entrada solo se permite si se tiene una insignia" significa la insignia de la entrada $\Rightarrow$. La insignia es una condición necesaria, es decir, quien entró tenía la insignia. La frase es contradicha solo por una persona que entra sin una placa, mientras que una persona con la placa que se queda fuera lo deja cierto.
- "La entrada está permitida si y solo si se lleva a cabo una insignia" afirma ambas implicaciones y se escribe la insignia de la entrada $\iff$. La insignia es una condición necesaria y suficiente, y aquí el símbolo $\iff$ se lee "si y solo si".

Una oración con "a menos" es una implicación cuyo antecedente es la ausencia de la excepción. "La entrega se realiza mañana a menos que ocurra algo imprevisto" significa nada imprevisto $\Rightarrow$ entrega mañana. Si ocurre algo imprevisto, la entrega se realiza mañana o más tarde, y en ambos casos la sentencia es verdadera.
:::

:::attenzione
Desde "si llueve, el patio está mojado" y "el patio está mojado" no se sigue que esté lloviendo. Un patio recién lavado en un día soleado es un contraejemplo, porque las dos premisas son verdaderas y "está lloviendo" es falso. El mismo patio muestra que desde "no llueve" no se sigue que "el patio no esté mojado".

Las dos conclusiones erróneas usan, en lugar de la regla $P\Rightarrow Q$, una implicación que no es equivalente a ella.

- La **recíproca** $Q\Rightarrow P$, es decir, «si el patio está mojado, llueve».
- La **inversa** $\neg P\Rightarrow\neg Q$, es decir, "si no está lloviendo, el patio no está mojado".
:::

## Cuantificadores y conjuntos

:::definizione{#quantificatori titolo="Todos, algunos, ninguno"}
Un **cuantificador** es una palabra que dice a cuántos elementos de un grupo se refiere una oración.

- El cuantificador **universal** es "todos" o "todos". "Todos los estudiantes de la clase tienen el libro" dice que cada estudiante lo tiene, sin excepción. El símbolo es $\forall$ y se lee "para cada".
- El cuantificador **existencial** es "algo", o "hay". «Algunos estudiantes de la clase tienen el libro» indica que *al menos un* estudiante lo tiene. En lógica, "algunos" siempre tiene este significado, y, por tanto, la frase es cierta con un solo estudiante y también cuando todos tienen el libro. El símbolo es $\exists$ y se lee "existe".

Una oración con "todo" no afirma que existan elementos. Si el laboratorio no tiene microscopios, "todos los microscopios en el laboratorio han sido reparados" es cierto, porque contradecirlo requeriría un microscopio sin mantenimiento. Para concluir que existe un instrumento con servicio, se necesita otra premisa, a saber, que el laboratorio tenga al menos un microscopio.

Un **conjunto** es un grupo de objetos, llamados elementos, y la notación $x\in A$ se lee "$x$ pertenece a $A$". Sea el $A$ el grupo de los estudiantes en la clase y el $B$ el conjunto de los que tienen el libro. La **intersección** $A\cap B$ es el conjunto de elementos que pertenecen a ambos $A$ y $B$, y $\varnothing$ indica el conjunto vacío, es decir, el conjunto sin elementos.

- "Todos A son B" se escribe "$\forall x\in A$, $x\in B$", o $A\subseteq B$, que se lee "$A$ está contenido en $B$".
- "Algunos A son B" se escribe "$\exists x\in A$ de tal manera que $x\in B$", o $A\cap B\ne\varnothing$, es decir, la intersección es diferente del conjunto vacío.
- "No A es B" se escribe $A\cap B=\varnothing$, es decir, la intersección es el conjunto vacío.

En el diagrama de la primera frase, la región de $A$ se dibuja dentro de la de $B$, porque cada elemento de $A$ es también un elemento de $B$.

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Todos los A son B, es decir, A está contenido en B."}
:::

:::teorema{#negazione-quantificatori titolo="Negación de cuantificadores"}
Para contradecir "todos los estudiantes han entregado la tarea", un estudiante que no la ha entregado es suficiente. La negación de una oración con "todo" es por tanto una oración con "hay al menos uno", y viceversa.

- La negación de "todos los A son B" es "hay al menos una A que no es B".
- La negación de "algunos A son B" es "ningún A es B".
- La negación de "ningún A es B" es "al menos un A es B".
- La negación de "exactamente una A es B" es "ninguna A es B, o al menos dos A son B".

Con dos cuantificadores la regla se aplica a ambos. En "cada estudiante ha leído al menos un texto", "cada estudiante" se convierte en "hay un estudiante" y "al menos un texto" se convierte en "no hay texto", y, por tanto, la negación es "hay un estudiante que no ha leído ningún texto".
:::

:::attenzione
La negación de "todos los estudiantes han entregado la tarea" es "al menos un estudiante no la ha entregado", y no "ningún estudiante la ha entregado". En una clase de $20$ estudiantes, $19$ han entregado la tarea y $1$ no. La frase "todos lo han entregado" es falsa, y "ninguno lo ha entregado" también es falso. Una frase y su negación siempre tienen valores de verdad opuestos, y, por tanto, la segunda no es la negación de la primera. La frase "al menos un estudiante no lo ha entregado" es cierta.
:::

:::esempio{titolo="Un mismo testigo en dos premisas"}
Las instalaciones son "algunos técnicos son voluntarios" y "todos los voluntarios están asegurados". Por el primero hay al menos una persona que es tanto técnico como voluntario, llamado *testigo* de la premisa; llámala Marta. Marta es voluntaria, y, por tanto, por la segunda premisa está asegurada. **Algunos técnicos están asegurados**. Sobre los técnicos que no son voluntarios, las instalaciones no dicen nada, y, por tanto, "todos los técnicos están asegurados" no sigue.

De "algunos técnicos son voluntarios" y "algunos voluntarios son pensionistas", sin embargo, no se deduce que algunos técnicos sean pensionistas. Un contraejemplo es un grupo de dos personas, en el que Marta es una técnica y una voluntaria y no es una pensionista, mientras que Piero es una voluntaria y una pensionista y no es una técnica. Las dos premisas son verdaderas y ningún técnico es un pensionista. En el primer argumento las premisas se aplican a la misma persona; en este los dos testigos son diferentes.
:::

:::osservazione
El orden de los cuantificadores cambia el significado de una oración.

- «Cada estudiante consulta a un tutor». Para cada estudiante hay un tutor, que puede variar de un estudiante a otro.
- "Hay un tutor consultado por todos los estudiantes." El tutor es una sola persona, lo mismo para todos.

Si Anna y Bruno consultan al tutor Rossi y Carla consulta al tutor Bianchi, la primera frase es verdadera y la segunda es falsa, porque ninguno de los tutores es consultado por los tres. Cuando la segunda frase es verdadera, y, por tanto, es la primera, porque el tutor común es un tutor para cada estudiante.
:::

## Recuento mediante conjuntos

:::definizione{#conteggi-insiemi titolo="Regiones disjuntas"}
Para un conjunto finito $A$, el símbolo $|A|$ denota el número de sus elementos.

En un grupo de personas, que $A$ sea el conjunto de los que tocan un instrumento y $B$ el conjunto de los que juegan un deporte. Cada persona se encuentra en exactamente una de las cuatro regiones: A solamente, B solamente, ambas, ninguna. Las regiones son **disjuntas**, es decir, no tienen elementos en común, por lo que al sumar sus cantidades se cuenta a cada persona una sola vez y se obtiene el total $N$ del grupo.

::venn{tipo="due" nomi="A,B" universo="1" elementi="a:12;ab:5;b:8;u:7" titolo="Las cuatro regiones contienen 32 elementos en total."}

En el diagrama, el rectángulo representa el grupo entero y cada número indica cuántos elementos contiene su región.

- $|A|=12+5=17$, porque $A$ consiste en la región "A solamente" y la región común. De igual manera, $|B|=8+5=13$.
- La **unión** $A\cup B$ es el conjunto de elementos que pertenecen a al menos uno de los dos conjuntos, y contiene $12+5+8=25$ elementos.
- Los elementos con exactamente una propiedad, es decir, los que pertenecen a uno solo de los dos conjuntos, el número $12+8=20$.
- El conjunto contiene $N=25+7=32$ elementos.
:::

::::teorema{#inclusione-esclusione titolo="Principio de inclusión-exclusión"}
Para dos conjuntos finitos $A$ y $B$,
$$
|A\cup B|=|A|+|B|-|A\cap B|.
$$
Los elementos con un número de propiedad
$$
|A|+|B|-2|A\cap B|.
$$
Con los números en el diagrama, $|A\cup B|=17+13-5=25$ y los elementos con exactamente una propiedad número $17+13-2\cdot 5=20$, como en el recuento por regiones.

:::dimostrazione
En la suma $|A|+|B|$, un elemento que pertenece a un solo conjunto se cuenta una vez, mientras que un elemento común se cuenta dos veces, una vez en $|A|$ y una vez en $|B|$. En la unión cada elemento debe ser contado una vez, y, por tanto, $|A\cap B|$ es restado una vez. Entre los elementos con exactamente una propiedad, los comunes no deben contarse, y, por tanto, $|A\cap B|$ se resta dos veces.
:::
::::

:::esempio{titolo="Una cota inferior sin conocer la intersección"}
En un grupo de $N=30$ personas, $19$ hablan francés y forman el conjunto $A$, mientras que $16$ hablan alemán y forman el conjunto $B$. Se requiere el número mínimo de personas que hablan ambos idiomas.

La fórmula de inclusión y exclusión da $|A\cap B|=19+16-|A\cup B|=35-|A\cup B|$. Hay $30$ personas, y, por tanto, la unión tiene como máximo $30$ elementos y la intersección al menos $35-30=5$. El valor $5$ se alcanza con $14$ personas que hablan solo francés, $11$ que hablan solo alemán y $5$ que hablan ambos, porque $14+11+5=30$. La intersección está contenida en $B$, y, por tanto, tiene como máximo $16$ elementos, y el valor $16$ se alcanza cuando todas las personas que hablan alemán también hablan francés. En general,
$$
\max(0,|A|+|B|-N)\le |A\cap B|\le\min(|A|,|B|),
$$
donde $\le$ se lee "menor que o igual a", $\max$ denota el mayor y $\min$ el menor de los números enumerados. El $0$ es necesario cuando $|A|+|B|$ es menor que $N$. Un mínimo o un máximo se establece solo cuando se describe una distribución que lo alcanza.
:::

:::osservazione
Con tres conjuntos, se suman los tres recuentos, se restan las tres intersecciones por pares y se agrega la intersección de los tres. Un elemento común a los tres se cuenta tres veces en la suma y se elimina tres veces con las intersecciones por pares, y, por tanto, la adición final lo cuenta una vez. Por ejemplo, con conjuntos de $10$, $9$ y $8$ elementos, intersecciones por pares de $4$, $3$ y $2$ elementos y $1$ elementos comunes a los tres, la unión contiene $10+9+8-4-3-2+1=19$ elementos. En las preguntas la intersección de dos conjuntos también incluye los elementos comunes a los tres, a menos que se indique lo contrario.
:::

## Ordenaciones, asignaciones y redes

:::definizione{#vincoli titolo="Restricciones y configuraciones"}
Una **configuración** es una disposición completa de los elementos, por ejemplo, el orden de acabado de cuatro correderas. Una **restricción** es una condición que la configuración debe cumplir, por ejemplo "Anna termina antes de Bruno". La respuesta se busca entre las configuraciones que satisfacen todas las restricciones.

En un orden sin ataduras, es decir, sin dos elementos en la misma posición, $A<B$ significa "A precede a B". De $A<B$ y $B<C$ se deduce que $A<C$. "A está inmediatamente antes de B" también requiere que ningún elemento se encuentre entre A y B.

En una **asignación biunívoca** cada persona recibe una sola función y cada función se asigna a una sola persona. Las asignaciones se registran en una tabla con una fila por persona y una columna por rol, en la que se marcan las celdas descartadas por las restricciones. Dario, Elena y Franco comparten los roles de portero, defensor y delantero, con las limitaciones "Dario no es ni portero ni defensor" y "Elena no es portero".

| | Portero | Defensor | Delantero |
| --- | --- | --- | --- |
| Dario | no | no | |
| Elena | no | | |
| Franco | | | |

A Dario solo le queda una celda, y, por tanto, Dario es el delantero y este papel está descartado para Elena y Franco. Por tanto, Elena juega de defensa y Franco de portero. Cuando a cada persona le quedan varias celdas, los casos se examinan por separado y en cada uno se mantienen todas las restricciones originales.
:::

:::esempio{titolo="Un bloque de actividades consecutivas"}
Cuatro actividades A, B, C y D ocupan las franjas horarias $1$, $2$, $3$ y $4$. Hay tres restricciones. B se realiza inmediatamente después de A, C precede a A y D ocupa la última franja.

D ocupa la franja $4$, así que A, B y C ocupan las tres primeras franjas. A y B son consecutivas, por lo que ocupan las franjas $1$ y $2$ o las franjas $2$ y $3$. En el primer caso, A ocuparía la franja $1$ y no habría ninguna franja anterior para C. Queda el segundo caso, con C en la franja $1$. El orden es **C, A, B, D** y es el único que satisface las tres restricciones.

Con la única restricción "A precede a C" se permiten varios órdenes, entre ellos A, B, C, D y B, A, C, D y D, A, C, B. Cada uno de A, B y D *puede* ser el primero, porque es el primero en uno de estos órdenes. Ninguna actividad *debe* ser la primera, porque los pedidos válidos no comienzan todos con la misma.
:::

:::definizione{#reti titolo="Conexiones y recorridos"}
Una **red** consiste en puntos, llamados **vértices**, y **conexiones** entre pares de vértices. Los vértices representan lugares, por ejemplo las paradas de un bus, y la conexión entre A y B se escribe A-B. En una red *dirigida*, cada conexión tiene un sentido, como una calle de sentido único. En una red *no dirigida*, cada conexión se puede recorrer en ambos sentidos.

Una **ruta** es una secuencia de conexiones donde cada una comienza desde el vértice donde termina la anterior. Se puede llegar a un vértice desde otro cuando hay una ruta que se une a ellos, y esto se establece a partir de la lista de conexiones, no de lo cerca que están los vértices en el dibujo.

En la red no dirigida con conexiones A-B, B-C y B-D, la única conexión de A es A-B, y, por tanto, cada ruta de A a D pasa a través de B. La eliminación de B con sus conexiones deja a A separado de C y de D. Añadiendo la conexión A-D en su lugar, D se alcanza desde A sin pasar por B.

Las rutas entre dos vértices se cuentan por listado, vértice por vértice, las conexiones que lo dejan. En la red dirigida con conexiones A→B, A→C, B→D y C→D, desde A se puede ir a B o a C, y desde cada uno de esos nodos solo se puede ir a D. Por tanto, hay dos caminos de A a D, A→B→D y A→C→D.
:::

## Sucesiones, procedimientos y garantías

:::definizione{#procedure titolo="Estado inicial e instrucciones"}
Un **procedimiento** es una lista de instrucciones que se llevan a cabo en orden a partir de un valor dado, llamado **estado inicial**. En el procedimiento "comienza desde $4$, duplica, luego resta $1$" el estado inicial es $4$, la primera operación da $2\cdot 4=8$ y la segunda da $8-1=7$. "El valor después de dos operaciones" es $7$, mientras que "el segundo valor, contando el inicial" es $8$.

Una **secuencia** es una lista ordenada de números, llamada términos. El término en la posición $n$ se indica con $a_n$, que se lee "un sub $n$". Una sucesión es **periódica** si se repite sin cambios un bloque de $k$ términos. El resto de la división de $n$ por $k$ da el lugar de $a_n$ dentro del bloque, y un resto de $0$ corresponde al último lugar. En la secuencia $3, 5, 8, 3, 5, 8, \dots$ el bloque tiene $k=3$ términos. Dado que $20=3\cdot 6+2$, el resto es $2$ y $a_{20}$ es el segundo término del bloque, es decir, $5$.

Una sucesión se define **por recurrencia** si cada término se calcula a partir de los anteriores. La regla $a_{n+2}=a_{n+1}+a_n$ dice que cada término es la suma de los dos anteriores. La aplicación de la misma requiere los dos primeros términos, llamados condiciones iniciales. Con $a_1=1$ y $a_2=1$ esto da $a_3=1+1=2$, luego $a_4=2+1=3$ y $a_5=3+2=5$.
:::

:::attenzione
Una lista finita de números, sin una regla establecida, admite más de una continuación. La lista $2, 4, 8$ continúa con $16$ si cada término es el doble del anterior, y continúa con $14$ si las diferencias entre términos consecutivos son $+2$, $+4$, $+6$. Por esta razón, las preguntas establecen la regla, o preguntan cuál de las reglas propuestas produce todos los términos dados.
:::

::::teorema{#cassetti titolo="El principio del palomar"}
Si se colocan $7$ calcetines en $3$ cajones, al menos un cajón contiene al menos $3$ de ellos. De hecho, con un máximo de $2$ calcetines por cajón, habría un máximo de $3\cdot 2=6$ calcetines en total.

En general, si se distribuyen más de $kr$ objetos entre $k$ grupos, al menos un grupo contiene al menos $r+1$ objetos. En el ejemplo $k=3$, $r=2$ hay $7$ objetos, más de $kr=6$.

:::dimostrazione
Si cada grupo contuviera como máximo $r$ objetos, habría como máximo $kr$ objetos en total. Hay más de $kr$ objetos, y, por tanto, al menos un grupo contiene más de $r$, es decir, al menos $r+1$. Con $kr$ objetos la conclusión no está garantizada, porque $r$ objetos pueden ser puestos en cada grupo. Por tanto, $kr+1$ es el número más pequeño que garantiza un grupo con al menos $r+1$ objetos.
:::
::::

:::esempio{titolo="Cómo garantizar la aparición de un color o de una repetición"}
Una bolsa contiene $4$ fichas rojas y $6$ azules, que se dibujan sin mirar y sin volver a colocarlas. Un número de extracciones garantiza un resultado si se alcanza incluso en el peor de los casos.

Para garantizar al menos un token rojo, el peor de los casos es que los $6$ tokens azules salgan primero. Después de ellos, solo quedan fichas rojas en la bolsa, y, por tanto, se necesitan $6+1=7$ extracciones.

Para garantizar dos fichas del mismo color, el peor de los casos es que las dos primeras fichas tengan colores diferentes. El tercer token tiene el color de uno de los dos primeros, y, por tanto, $3$ sorteos son suficientes. Este es el principio de la paloma con $k=2$ colores y $r=1$.
:::

## Argumentos y comprobación de conclusiones

:::definizione{#argomentazioni titolo="Supuestos y conclusiones de un argumento"}
Un **argumento** es un razonamiento que parte de un hecho y llega a una conclusión. Consideremos que “el nuevo horario de la biblioteca es útil, porque la asistencia ha aumentado dado que entró en vigor”. El hecho es que el aumento de la asistencia y la conclusión es que el calendario es útil. El **supuesto implícito**, es decir, la premisa en la que se basa el argumento sin enunciarla, es que el aumento se debe al horario. El aumento, sin embargo, también tiene otras explicaciones, por ejemplo, un aumento en el número de miembros o una forma diferente de registrar la asistencia.

Un dato **refuerza** el argumento si hace más creíble el paso del hecho a la conclusión y lo **debilita** si lo hace menos creíble.

- "El número de miembros se ha mantenido igual" refuerza el argumento, porque descarta una explicación alternativa.
- "El número de miembros se ha duplicado" lo debilita, porque proporciona una explicación alternativa.

Fortalecer un argumento es menos que probar su conclusión, y debilitarlo es menos que probar la conclusión falsa.
:::

:::esempio{titolo="Una comparación controlada"}
Dos grupos de estudiantes toman la misma prueba. El grupo 1, que estudió con una nueva hoja de trabajo, obtiene $26$ puntos de $30$ en promedio. El grupo 2, que estudió sin la hoja de trabajo, puntúa $22$. El argumento es "la hoja de cálculo es útil, porque el grupo que la usó obtuvo $4$ puntos más".

- Si el grupo 1 ya tenía un lead de $4$ puntos antes de recibir la hoja de cálculo, el argumento se debilita, porque la diferencia se explica por el nivel de preparación inicial.
- Si antes de la hoja de trabajo los dos grupos tenían el mismo promedio y luego estudiaban durante el mismo número de horas, el argumento se fortalece, porque se descartan estas dos explicaciones alternativas.
:::

:::osservazione
Una respuesta se comprueba construyendo una situación concreta que satisfaga todos los datos de la pregunta y verificando que la respuesta sea verdadera en ella. En los problemas con los números, la comprobación es que un número de personas es un número entero no negativo y que las partes se suman al total dado. En los problemas verbales se comprueba qué significan «todos», «algunos» y «ninguno» y si las premisas que se combinan se refieren a la misma persona.

Una conclusión que requiere una premisa no escrita en la pregunta permanece indeterminada, incluso cuando la premisa parece razonable.
:::
