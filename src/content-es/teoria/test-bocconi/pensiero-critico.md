---
titolo: "Pensamiento crítico"
sommario: "Deducción de conclusiones a partir de datos o restricciones y evaluación de afirmaciones a la luz de un texto breve."
---

## Información dada y proposiciones

:::definizione{#dati-e-proposizioni titolo="Consecuencia de la información dada"}
Las **premisas** son las afirmaciones que la pregunta da por verdaderas. Una **proposición** es un enunciado que puede ser verdadero o falso una vez fijada la situación. Una situación es *compatible con las premisas* si las satisface todas. Una proposición es necesariamente verdadera si se mantiene en cada una de esas situaciones y necesariamente falsa si es falsa en cada una de ellas.

En un pasaje, las premisas pueden aparecer junto a los detalles del fondo. Una deducción comienza identificando de quién o de qué se trata la proposición y qué hechos se aplican a ellos. Si dos frases se refieren a diferentes grupos o períodos, la información sobre el primero también se aplica al segundo solo si el texto establece una conexión.
:::

:::esempio{titolo="Horario de apertura y duración"}
Un laboratorio abre a las 9:00 y cierra a las 13:00. Una encuesta empieza a las 11:00 y se realiza íntegramente dentro del horario de apertura. Dura como máximo dos horas, ya que debe terminar a más tardar a las 13:00. No puede durar tres horas, pues en ese caso terminaría a las 14:00. Una duración de dos horas es compatible con las premisas porque la encuesta podría terminar exactamente a la hora de cierre. Una duración de una hora también se ajusta a los hechos. Por tanto, la duración real sigue siendo indeterminada.
:::

:::osservazione
La pregunta determina cuántas situaciones deben considerarse. Para demostrar que una proposición es *posible*, basta con encontrar una situación en la que sea verdadera y todas las premisas se mantengan. Para demostrar que es *necesario*, el razonamiento debe aplicarse en cada situación. En el ejemplo de las horas de apertura, el límite de dos horas sigue directamente a la hora de cierre y se mantiene cualquiera que sea la duración. Una situación en la que la encuesta dura dos horas muestra que solo se puede alcanzar el límite.
:::

:::esempio{titolo="Información completa e incompleta"}
Una habitación tiene exactamente nueve sillas. Cada silla es de un solo color, rojo o azul. Cinco son rojos. Como estos colores son las únicas posibilidades, cuatro sillas son azules. Si el total y el número de sillas rojas se daban sin restricción de colores, las otras cuatro sillas podrían ser todas azules, todas verdes o una mezcla de colores. La lista completa de posibilidades, junto con el total, determina el número de sillas azules.
:::

## Cuantificadores y conjuntos

:::definizione{#quantificatori-e-insiemi titolo="Todos, ninguno y al menos uno"}
Un **cuantificador** indica a cuántos elementos se aplica una propiedad. Sea $A$ y $B$ los subconjuntos de un universo $U$ cuyos elementos satisfacen dos propiedades. Decir que cada $A$ es un $B$ significa que $A$ está contenido en $B$, escrito en $A\subseteq B$. Decir que no $A$ es un $B$ significa que la intersección $A\cap B$ está vacía. Decir que algunos $A$ son $B$ significa que $A\cap B$ contiene al menos un elemento.

Una inclusión describe dónde se encuentran los elementos de $A$, si los hay. Una afirmación universal es, por tanto, compatible con un $A$ vacío. Concluir que hay un elemento compartido requiere una premisa de existencia, como los hechos de que $A$ no está vacío y que $A\subseteq B$.
:::

:::esempio{titolo="Una inclusión con un elemento conocido"}
Cada archivo con una etiqueta azul ha sido catalogado. El archivo 12 tiene una etiqueta azul. Sea $A$ el conjunto de archivos con etiquetas azules y $B$ el conjunto de archivos catalogados. Entonces $A\subseteq B$. Como el archivo 12 pertenece a $A$, también pertenece a $B$. Por tanto, se ha catalogado al menos un archivo. El texto deja abierta la posibilidad de que un archivo con una etiqueta diferente también haya sido catalogado.

::venn{tipo="incluso" nomi="B,A" zone="ab" elementi="ab:12" titolo="El expediente 12 pertenece a A y, por tanto, también a B."}

:::

:::osservazione
La negación de «todo $A$ es un $B$» requiere que haya al menos un $A$ fuera de $B$. Por ejemplo, el archivo etiquetado con azul 35 que aún está esperando la catalogación sería suficiente para refutar la regla sobre las etiquetas, incluso si todos los demás archivos etiquetados con azul se hubieran catalogado. La negación de «ningún $A$ es un $B$» requiere al menos un elemento en la intersección. Un contraejemplo debe satisfacer todas las premisas que aún están en vigor.
:::

:::esempio{titolo="Cotas de una cantidad"}
Un grupo incluye al menos tres asistentes y como máximo cinco. El número $n$ de asistentes satisface $3\leq n\leq 5$, por lo que puede ser 3, 4 o 5, siempre que los otros hechos lo permitan. La afirmación "el grupo tiene menos de cinco asistentes" excluiría a 5. Para concluir que el grupo tiene exactamente cinco ayudantes haría falta otro dato, como un mínimo de cinco.
:::

## Condiciones e implicaciones

:::definizione{#condizioni-e-implicazioni titolo="Condiciones suficientes y necesarias"}
Sean $P$ y $Q$ dos proposiciones. La **implicación** $P\implies Q$ establece que cuando $P$ es verdad, $Q$ también es verdad. Aquí $P$ es una condición *suficiente* para $Q$ y $Q$ es una condición *necesaria* para $P$. Por tanto, la expresión «$P$ solo si $Q$» se traduce por $P\implies Q$. «$P$ si $Q$» indica el sentido $Q\implies P$.

Si se cumple $P\implies Q$ y $Q$ es falsa, entonces $P$ es falsa. En efecto, si $P$ fuera verdadera, $Q$ también tendría que serlo. Esta inferencia es la **contraposición**. Cuando todo lo que se sabe es que $Q$ es verdadero, la implicación deja abierta tanto la posibilidad de que $P$ sea verdadero como la posibilidad de que sea falso.
:::

:::esempio{titolo="Una norma de acceso"}
Una habitación solo se puede abrir con una tarjeta de acceso autorizada. La Proposición $P$ dice que una persona abrió la habitación. La Proposición $Q$ dice que usaron una tarjeta de acceso autorizada. La regla es $P\implies Q$. Si la persona abrió la habitación, utilizó una tarjeta autorizada. Si usaron una tarjeta autorizada, la regla deja el resultado abierto. Por ejemplo, todavía se podría bloquear una segunda cerradura. En esa situación $Q$ es verdadero y $P$ es falso, y la regla sigue vigente.
:::

:::osservazione
La frase "si y solo si" tiene dos implicaciones. Por ejemplo, una orden se completa si y solo si pasa la inspección y se ha recibido el pago. Para cada pedido completado, se cumplen ambas condiciones. Pasar la inspección *junto con* el recibo del pago también es suficiente para completarlo.

En lógica, "$P$ o $Q$" incluye la posibilidad de que ambos sean verdaderos a menos que el texto requiera *exactamente uno*. Si una regla permite a los solicitantes proporcionar un recibo o un código de transacción, ambos cumplen con el requisito mínimo. Si se les exige que elijan un solo método de presentación, los dos métodos son mutuamente excluyentes. La redacción de la regla determina qué interpretación se aplica.
:::

## Restricciones y ordenación

:::definizione{#vincoli-e-ordinamenti titolo="Situaciones posibles"}
Una **restricción** limita las situaciones posibles. En un problema con varias limitaciones, una situación es factible si satisface todas ellas *al mismo tiempo*. Cuando hay pocos casos, es útil enumerar los permitidos por algunos de los hechos y luego descartar cualquier que viole una segunda condición. Una propiedad se deduce de las instalaciones si se mantiene en todos los casos restantes.

En una secuencia, "antes" es una relación transitiva. Si $A$ es anterior a $B$ y $B$ es anterior a $C$, entonces $A$ es anterior a $C$. La frase "inmediatamente antes" requiere posiciones consecutivas. La distancia entre las dos posiciones es, por tanto, una segunda condición.
:::

:::esempio{titolo="Ordenación de cuatro tareas"}
Cuatro tareas distintas $A$, $B$, $C$ y $D$ ocupan cuatro posiciones, comenzando con la primera. $B$ viene inmediatamente después de $D$, mientras que $A$ viene antes de $D$. Además, $C$ debe ocupar el último lugar. Esto deja las posiciones 1, 2 y 3 para $A$, $D$ y $B$. Como $D$ requiere una posición antes de ella y otra después de ella, ocupa la posición 2. Por tanto, la orden es $A,D,B,C$.

Si se elimina la última colocación de restricción $C$, la secuencia $A,C,D,B$ se vuelve factible. $A$ todavía viene antes de $D$, y el par $D,B$ ocupa posiciones consecutivas. El primer orden muestra que $D$ puede ser segundo, mientras que el segundo orden muestra que puede ser tercero.
:::

:::esempio{titolo="Asignación a lugares distintos"}
Tres citas $L$, $M$ y $N$ se asignan a tres habitaciones, una por habitación. $L$ solo pueden usar las habitaciones 1 y 2. $N$ utiliza la habitación 3. $M$ también pueden usar solo las habitaciones 1 y 2. Hay dos asignaciones factibles.

| Sala 1 | Sala 2 | Sala 3 |
| --- | --- | --- |
| $L$ | $M$ | $N$ |
| $M$ | $L$ | $N$ |

En cada asignación, $L$ o $M$ utiliza la sala 1. Por tanto, esta disyunción se deriva de las premisas. La asignación de las habitaciones 1 a $L$ es simplemente posible. La tabla distingue las dos reivindicaciones sin introducir preferencias entre las habitaciones.
:::

## Excepciones y alcance de una norma

:::definizione{#eccezioni-e-ambito titolo="Alcance y excepciones"}
El **alcance** de una regla es el grupo de personas, objetos o tiempos a los que se aplica. En la frase "las solicitudes no urgentes pasan por una revisión estándar", la condición *no urgente* identifica las solicitudes sujetas al procedimiento. Para determinar qué sucede con las solicitudes urgentes, hay que ver si el texto también establece un procedimiento para ellas o las excluye expresamente de la revisión estándar.

La redacción como "la regla se aplica a las aplicaciones no urgentes" define el alcance, mientras que "las aplicaciones urgentes están exentas de revisión" corrige un resultado para las aplicaciones urgentes. Las fechas también forman parte del alcance. Si se aplica una regla a partir del lunes, la información del viernes anterior queda fuera del período especificado.
:::

:::esempio{titolo="Una condición para dos grupos"}
Los visitantes que no son proveedores utilizan la entrada oeste. Los proveedores con entregas programadas utilizan la entrada norte. Una persona que asiste a la visita es un proveedor y tiene una entrega programada. La segunda regla se aplica a esa persona, por lo que la entrada designada es la del norte. Para un proveedor sin cita, el texto no asigna entrada. El resultado para ese proveedor es indeterminado a pesar de que la aprobación da una regla para los proveedores con citas.
:::

:::osservazione
"Al menos", "a lo sumo" y "solo" pueden aplicarse a una parte de una oración. "Cada turno tiene al menos una persona con experiencia" no requiere que todos los trabajadores en el turno tengan experiencia. "Solo los trabajadores del turno de noche tienen acceso al almacenamiento" implica que cualquier trabajador con acceso trabaja en el turno de la noche. Un trabajador de turno de noche puede todavía no tener acceso. Así, "solo" limita el grupo que puede tener la propiedad sin asignarla a cada miembro de ese grupo.
:::

:::esempio{titolo="Periodo de observación"}
Un registro cubre del 3 al 7 de junio y enumera todas las solicitudes presentadas en esas fechas. En ese periodo figuran once solicitudes, todas completas. Del registro se deduce que «todas las solicitudes presentadas del 3 al 7 de junio estaban completas». La misma declaración para todo junio es indeterminada. Una solicitud incompleta fechada el 12 de junio la haría falsa y sería compatible con el registro. Un mes en el que todas las demás aplicaciones estuvieran completas sería igualmente consistente.
:::

## Verdadero, falso o indeterminado

:::definizione{#vero-falso-indeterminato titolo="Las tres valoraciones posibles"}
Cuando una pregunta ofrece las opciones **Verdadero**, **Falso** y **No se puede determinar**, la respuesta se basa en el texto. Hay tres casos.

- **Verdadero** si la afirmación se deduce de la información dada. Puede ser indicado en el texto o establecido por deducción.
- **Falso** si su negación se deriva de los hechos. El texto descarta toda situación en la que la afirmación sea verdadera.
- **No se puede determinar** si los hechos permiten al menos una situación en la que la afirmación es verdadera y al menos una en la que es falsa.

Para la tercera sentencia, dos ejemplos completamente especificados son útiles. Las dos situaciones pueden diferir solo en el hecho perdido. En ambos casos, deben preservarse las cantidades, las limitaciones y el alcance dados.
:::

:::esempio{titolo="Dos horas posibles de llegada"}
Un ferry sale a las 8 a.m. y tarda al menos 40 minutos y como máximo una hora. "Llega antes de las 8:30 a.m." es falso porque la llegada más temprana es a las 8:40 a.m. "Llega a las 9 a.m." es cierto porque la duración máxima pone la llegada a las 9 a.m. "Llega antes de las 8:50 a.m." no se puede determinar. Un cruce de 45 minutos hace que la afirmación sea verdadera, y un cruce de 55 minutos lo hace falso. Ambas duraciones cumplen con los límites dados.
:::

:::osservazione
«El texto permite descartar $P$» y «el texto permite concluir $P$» son dos afirmaciones distintas. Encontrar un solo contraejemplo consistente descarta que $P$ sea necesariamente cierto. Para clasificar a $P$ como falso, su negación debe sostenerse en cada caso. En el ejemplo del ferry, un cruce de 55 minutos descarta la necesidad de llegar antes de las 8:50 a.m. Un cruce de 45 minutos confirma que la llegada antes de las 8:50 a.m. aún es posible.
:::

:::esempio{titolo="Negación de una afirmación de existencia"}
Si un gabinete contiene exactamente cuatro carpetas y todas están cerradas, "al menos una carpeta está abierta" es falso porque cada una de las cuatro está cerrada. Si el texto dice que una de las cuatro carpetas está cerrada, al menos una de las otras tres podría estar abierta. También podrían estar todos cerrados. En este caso, no se puede determinar la misma reclamación.
:::

## Afirmaciones basadas en datos

:::definizione{#affermazioni-sui-dati titolo="Comparación de cantidades y proporciones"}
Un **recuento absoluto** indica el número de unidades. Una **proporción** expresa ese recuento en relación con su total. Comparando dos cuentas responde una pregunta diferente de comparar sus proporciones. Al pasar de un grupo a otro, se debe identificar el total relevante para cada valor.

En una tabla con un valor para cada grupo y período, una celda se refiere a la intersección de su fila y columna. Un total puede interpretarse como la suma de las entradas solo si las partes son disjuntas y agotan el grupo, o si el texto define explícitamente ese total de esta manera.
:::

:::esempio{titolo="Dos muestras de distinto tamaño"}
En una inspección ilustrativa, 15 componentes en un lote de 60 y 16 componentes en un lote de 80 pasan una prueba adicional. El segundo lote tiene más componentes que superan la prueba en términos absolutos porque $16>15$. Las dos proporciones son

$$
\frac{15}{60}=\frac{1}{4}=25\%, \qquad \frac{16}{80}=\frac{1}{5}=20\%.
$$

Por tanto, el primer lote tiene la mayor proporción. Los recuentos establecen la comparación entre los lotes observados. Atribuir la diferencia al proceso de fabricación requeriría información que aísle su efecto de las diferencias en materiales, equipos y condiciones de medición.
:::

:::osservazione
Dos cuentas para las categorías superpuestas pueden contar algunos elementos dos veces. Por ejemplo, si 12 visitas por mes incluyen la habitación principal y 8 incluyen la habitación lateral, hay 20 visitas distintas a al menos una de las dos habitaciones solo si no hay visita incluye ambas. Si tres visitas incluyen ambas, hay $12+8-3=17$ visitas distintas. Si la superposición es desconocida, la suma de 20 es el total más grande posible y el número exacto permanece indeterminado.
:::

:::esempio{titolo="Una cota a partir de resultados incompletos"}
Se programan veinticuatro controles durante un turno. Hasta ahora, doce controles han dado un resultado favorable y otros cinco han dado un resultado desfavorable. Quedan $24-12-5=7$ controles. Aunque los siete den un resultado favorable, habrá $12+7=19$ resultados favorables. Por tanto, «en este turno podría haber al menos 20 resultados favorables» es falso. El recuento final todavía puede variar de 12 a 19.
:::

## Preguntas con varias proposiciones

:::definizione{#combinazioni-di-proposizioni titolo="Evaluación de cada proposición por separado"}
Cuando una pregunta presenta varias proposiciones numeradas, cada una se evalúa en función de las mismas premisas. Una proposición listada es una afirmación para evaluar y no se convierte en una premisa para los demás. Una respuesta como "I y III solamente" afirma que las dos proposiciones cumplen el criterio especificado, mientras que las otras caen fuera de él.

Si el criterio es "que son necesariamente verdaderas", una proposición que no puede ser determinada se excluye junto con las que son falsas bajo las premisas. Si el criterio es "que son necesariamente falsos", una proposición que no puede ser determinada es nuevamente excluida. Un cambio en el criterio puede cambiar la respuesta aunque las premisas sigan siendo las mismas.
:::

:::esempio{titolo="Tres afirmaciones sobre una norma"}
En una asociación todos los miembros adultos pueden votar. Al menos un miembro adulto está presente. El texto también establece que los visitantes no son miembros. Considerar las tres proposiciones I: "Al menos un miembro puede votar", II: "Ningún miembro adulto está presente" y III: "Cada miembro puede votar".

| Propuesta | Evaluación | Paso decisivo |
| --- | --- | --- |
| I | Verdadero | El miembro adulto presente puede votar. |
| II | Falso | Se dice que un miembro adulto está presente. |
| III | No se puede determinar | Los derechos de voto de los miembros que son menores de edad no están especificados. |

En cuanto a III, una asociación en la que todos los socios son adultos cumple la afirmación. Una asociación con al menos un miembro que es menor de edad y está prohibido votar también se ajusta a las premisas, pero falsifica la reclamación. Por tanto, la respuesta a «¿Cuáles son necesariamente verdaderas?» es «Solo I». Para «¿Cuáles son necesariamente falsas?» la respuesta es «Solo II».
:::

:::osservazione
"¿Qué proposición es compatible con las premisas?" pregunta lo que es posible. "¿Qué proposición debe sostener?" pregunta lo que sigue de las premisas. La respuesta a "¿Cuál de los siguientes no puede ser verdad?" es la proposición cuya *negación* se sigue de las premisas. Para las afirmaciones emparejadas, registrar el juicio para cada una primero ayuda a evitar tratar las similitudes entre las opciones como implicaciones lógicas.
:::
