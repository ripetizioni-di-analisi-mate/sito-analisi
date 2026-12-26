---
titolo: "Problemas de deducción y tablas lógicas"
sommario: "Cómo averiguar quién hace qué a partir de una serie de pistas mediante tablas de deducción lógica, ordenaciones en fila o alrededor de una mesa, turnos de trabajo, acertijos de veraces y mentirosos y problemas con un número fijo de afirmaciones verdaderas."
---

## ¿Qué es un problema de deducción?

:::definizione{#problema-di-deduzione titolo="Problema de deducción"}
Un **problema de deducción** describe un grupo de personas, características que se les asignan (un trabajo, una ciudad, un puesto en línea o un día de servicio) y una lista de **pistas**, también llamadas restricciones. Resolverlo significa encontrar cada tarea que satisfaga cada pista. El problema casi siempre especifica que las características son distintas: cada persona recibe exactamente un valor de una característica dada, y no hay dos personas que compartan ese valor.

Si Anna, Bruno y Carla trabajan en tres oficinas diferentes, el registro civil, la oficina de registros y la oficina de impuestos, exactamente una de ellas trabaja en cada oficina. La pista "Carla no trabaja en el registro civil ni en la oficina de impuestos" le deja una sola oficina posible, y, por tanto, Carla trabaja en la oficina de registros.
:::

:::osservazione{#soluzione-unica titolo="Una solución o varias"}
Las pistas de una pregunta bien construida pueden dejar una posible asignación o varias. En el primer caso la pregunta es directa ("¿Quién trabaja en la oficina de impuestos?"). En el segundo se pregunta qué contiene cada solución, o qué información adicional determinaría una sola. Dos soluciones también pueden diferir solo en detalles, la pregunta no es: si Luca y Nicola pueden intercambiar el jugo y el agua, "¿Quién tiene el café?" aún puede tener una sola respuesta.
:::

## Tablas de deducción lógica

:::definizione{#griglia-di-deduzione titolo="Tabla de deducción lógica"}
Una **cuadrícula lógica** es una tabla de doble entrada con una fila por persona y una columna por cada valor posible de una característica. Marcar una casilla con ✗ si las pistas descartan la correspondencia y con ✓ si la confirman. La cuadrícula registra lo que ya se ha deducido para que no todo tenga que ser tenido en cuenta.

Tres amigos, Davide, Elisa y Fabio, cada uno tiene una mascota diferente: un gato, un perro o un loro. Davide no tiene el gato, y Fabio no tiene ni el gato ni el perro. Después de que estas pistas son ingresadas, la cuadrícula se ve como sigue.

| | gato | perro | loro |
| --- | --- | --- | --- |
| Davide | ✗ | | |
| Elisa | | | |
| Fabio | ✗ | ✗ | |
:::

::::teorema{#caselle-escluse-e-certe titolo="La regla de fila y columna"}
Si cada persona tiene exactamente un valor y cada valor pertenece a exactamente una persona, se aplican dos reglas a una cuadrícula lógica.

- Si todas las casillas de una fila o columna salvo una tienen una ✗, la restante debe llevar una ✓.
- Si una casilla tiene una ✓, todas las demás de su fila y de su columna deben llevar una ✗.

En la tabla de las mascotas, la fila de Fabio tiene dos marcas ✗, por lo que Fabio tiene el loro. Por tanto, en la columna del loro se marca una ✗ en las filas de Davide y Elisa.

:::dimostrazione
Cada fila contiene exactamente una ✓ porque a cada persona le corresponde un único valor. Si se descartan todos los demás valores, solo queda uno. Del mismo modo, cada columna contiene exactamente una ✓ porque cada valor corresponde a una única persona. Así, una ✓ descarta todas las demás casillas de su columna y de su fila.
:::
::::

:::esempio{#propagazione-dei-vincoli titolo="Propagación de restricciones"}
Al aplicar una regla se obtiene una nueva ✓ o ✗ que permite aplicar otra regla. Este proceso se llama **propagación de restricción**. En el problema de las mascotas, una vez marcada la ✓ de Fabio en la columna del loro, la fila de Davide contiene una ✗ para el gato y otra para el loro, por lo que Davide tiene el perro. En la columna del gato hay ahora una ✗ tanto para Davide como para Fabio, de modo que el gato es de Elisa.

| | gato | perro | loro |
| --- | --- | --- | --- |
| Davide | ✗ | ✓ | ✗ |
| Elisa | ✓ | ✗ | ✗ |
| Fabio | ✗ | ✗ | ✓ |

Cada paso utiliza una sola pista o regla. La tabla está completa cuando cada fila tiene una ✓.
:::

:::definizione{#griglie-con-piu-categorie titolo="Tablas con dos características"}
Con dos características, como ocupación y ciudad, usar una tabla con una fila por persona y una columna por característica. Registrar valores excluidos junto a él. Una pista que vincula características, como "el maestro vive en Roma", puede conectar información sobre cualquiera de las características con la otra. Si el maestro vive en Roma y Giulia vive en Nápoles, entonces Giulia no es la maestra. Este paso utiliza la **contrarrecíproca** de la pista: "si una persona es el maestro, entonces esa persona vive en Roma" es equivalente a "si una persona no vive en Roma, entonces esa persona no es el maestro". La equivalencia entre una implicación y su contrarrecíproca se discute en el tema sobre conectivos, negaciones e implicaciones.
:::

:::attenzione
La pista "el maestro vive en Roma" *no* dice que quien vive en Roma es el maestro, a menos que el problema especifique que solo una persona vive en cada ciudad. Con tres personas en tres ciudades diferentes, las dos declaraciones son equivalentes. Con cuatro personas en dos ciudades, una de ellas Roma, alguien que no enseña también podría vivir en Roma.
:::

## Ordenaciones en fila

:::definizione{#disposizioni-in-fila titolo="Ordenaciones en fila"}
En una **disposición lineal**, las personas ocupan puestos numerados $1, 2, 3, \ldots$. En una fila de espera, la posición $1$ pertenece a la persona atendida primero. En una fila de sillas o espacios de estacionamiento, la posición $1$ es la más a la izquierda. Cada pista se convierte en una condición en los números de posición.

| indicio | condición |
| --- | --- |
| «Bea está justo detrás de Ciro» | posición de Bea $=$ posición de Ciro $+ 1$ |
| «Dina está detrás de Ezio» | el número de la posición de Dina es mayor que el de Ezio |
| «Ilda está junto a Gianni» | las posiciones difieren en $1$ |
| «Lino está en un extremo» | Lino ocupa la primera o la última posición |

La tabla expresa todas las pistas de la misma forma para que puedan ser comparadas.
:::

:::esempio{titolo="Cuatro personas en una cola"}
Gianni, Ilda, Lino y Mia están esperando en la cola en un mostrador. Lino está en un extremo de la línea y por delante de Mia. Ilda está inmediatamente detrás de Gianni. Mia no está al lado de Lino.

Dado que Lino está por delante de Mia, no puede ser el último, y, por tanto, es el primero. Mia no está al lado de Lino, y, por tanto, está en la posición $3$ o $4$. Si estuviera en la posición $3$, las posiciones $2$ y $4$ se dejarían para Gianni e Ilda, pero esas posiciones no son consecutivas. Así Mia es cuarta, Gianni segundo, e Ilda tercero. El orden es
$$
\text{Lino},\ \text{Gianni},\ \text{Ilda},\ \text{Mia}.
$$
:::

:::attenzione
"Detrás" e "inmediatamente detrás" hay diferentes pistas. "Dina está detrás de Ezio" se mantiene incluso si otras personas se interponen entre ellos, mientras que "Dina está inmediatamente detrás de Ezio" requiere posiciones consecutivas. En la línea Ezio, Aldo, Dina, la primera afirmación es verdadera y la segunda es falsa.
:::

## Distribución de asientos alrededor de una mesa

:::definizione{#tavolo-rotondo titolo="Distribución de asientos alrededor de una mesa redonda"}
En los problemas de mesa redonda los asientos están igualmente espaciados y todos miran hacia el centro. Visto desde arriba, la persona inmediatamente a la **derecha** de alguien ocupa el siguiente asiento en sentido antihorario, y la persona inmediatamente a su **izquierda** ocupa el siguiente asiento en sentido horario. Si el número de asientos es par, la persona que está *enfrente* se encuentra a una distancia igual a la mitad del número de asientos. Con seis asientos, mueva tres asientos.

Rotar a todos por el mismo número de asientos no cambia quién se sienta al lado de quién. Por tanto, la posición de una persona puede ser fija y todos los demás colocados en relación con esa persona. Numerar los asientos $0, 1, 2, \ldots$ en sentido antihorario comenzando con esa persona. Para la persona en el asiento $k$, el asiento a la derecha es $k + 1$ y el asiento a la izquierda es $k - 1$. Después del último asiento la numeración vuelve a $0$.
:::

:::esempio{titolo="Seis personas alrededor de una mesa"}
Carlo, Dafne, Ennio, Fulvia, Gino e Ilda se sientan alrededor de una mesa redonda con seis asientos, mirando hacia el centro. Fulvia está al lado de Carlo. Dafne está a la derecha de Carlo. Gino está al lado de Dafne. Ilda no está al lado de Fulvia.

Coloca a Carlo en el asiento $0$. Fulvia, frente a él, está en el asiento $3$, y Dafne, a su derecha, está en el asiento $1$. Gino está frente a Dafne, y, por tanto, está en el asiento $1 + 3 = 4$. Esto deja los asientos $2$ y $5$. El asiento $2$ está al lado del asiento $3$ de Fulvia, y, por tanto, Ilda está en el asiento $5$ y Ennio en el asiento $2$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" punti="0,-2,pieno;1.732,-1,pieno;1.732,1,pieno;0,2,pieno;-1.732,1,pieno;-1.732,-1,pieno" segmenti="0,-2,0,2;1.732,-1,-1.732,1;1.732,1,-1.732,-1" etichette="-0.4,-2.65,Carlo;2.05,-1.3,Dafne;2.05,1.15,Ennio;-0.45,2.4,Fulvia;-2.95,1.15,Gino;-2.75,-1.3,Ilda" xmin=-3.6 xmax=3.6 ymin=-3.1 ymax=2.9 legenda=0 titolo="La mesa vista desde arriba. A partir de Carlo, en sentido antihorario, el orden es Dafne, Ennio, Fulvia, Gino e Ilda. Los segmentos discontinuos unen a las personas sentadas frente a frente."}

:::

:::attenzione
En la vista superior, el lado derecho de alguien sentado en la parte superior de la mesa aparece a la izquierda del lector. En el diagrama de seis asientos, el vecino de Fulvia es Gino, atraído a la izquierda de Fulvia porque la sigue en sentido antihorario. Por esta razón, determine la derecha y la izquierda usando la convención en sentido antihorario en lugar de las posiciones en la página.
:::

## Horarios y turnos de trabajo

:::definizione{#turni-e-calendari titolo="Horarios y turnos de trabajo"}
En un problema de programación, los días o intervalos de tiempo tienen un orden fijo y pueden tratarse como posiciones en una línea, con el lunes como posición $1$, el martes como posición $2$, y así sucesivamente. "El día después" corresponde a "inmediatamente atrás", y "dos días consecutivos" a "dos posiciones adyacentes". Si cada persona trabaja varios turnos, ponga los días en columnas de una tabla e ingrese a la persona de guardia en cada columna.

Supongamos que Aldo, Bruno y Ciro cubren seis noches, dos cada uno, y nadie trabaja en noches consecutivas. Quien trabaja el lunes no puede trabajar el martes. Una sola pista de este tipo, por tanto, descarta a esa persona tanto en el día anterior como en el siguiente.
:::

:::esempio{titolo="Cuatro compañeros de trabajo en cuatro días"}
Ornella, Piero, Teresa y Ugo trabajan en la oficina una vez al día de lunes a jueves. Ornella no trabaja ni el lunes ni el jueves. Piero trabaja el día después de Ornella. Teresa trabaja después de Ugo. Teresa no trabaja el martes.

Ornella trabaja el martes o el miércoles. Si trabajaba el miércoles, Piero trabajaría el jueves, dejando el lunes y el martes para Ugo y Teresa. Teresa tendría que trabajar el martes porque trabaja después de Ugo, contradiciendo la última pista. Así Ornella trabaja el martes y Piero el miércoles. Dado que Teresa trabaja después de Ugo, Ugo trabaja el lunes y Teresa el jueves.
:::

## Veraces y mentirosos

:::definizione{#veri-e-bugiardi titolo="Los dos tipos de hablantes"}
En los problemas de **veraces y mentirosos**, cada persona pertenece a uno de dos tipos. Una persona **veraz** siempre dice algo verdadero y una persona **mentirosa** siempre dice algo falso. Se tiene una declaración es verdadera si y solo si su orador es veraz. Esta regla permite razonar desde las declaraciones hasta los tipos de los oradores y viceversa.

Si Lucio es veraz y dice "Mirta es una mentirosa", entonces Mirta es una mentirosa. Si Lucio es un mentiroso, su afirmación es falsa, y, por tanto, Mirta es una persona que dice la verdad.
:::

::::teorema{#metodo-per-ipotesi titolo="Razonamiento por hipótesis y contradicción"}
Para determinar el tipo de una persona, suponga que la persona es veraz y deduzca las consecuencias de las declaraciones. Si esto conduce a una contradicción, con alguien que debe ser tanto veraz como un mentiroso, la suposición es falsa y la persona original es un mentiroso. Si no hay contradicción, prueba también la suposición opuesta. Si solo una suposición permite una asignación consistente, se determina el tipo de esa persona. La solución completa es única si hay exactamente una asignación consistente de tipos para todos.

:::dimostrazione
Cada persona es veraz o mentirosa y no puede ser ambas cosas a la vez. Si la suposición de que "esta persona es veraz" conduce a una contradicción, no puede ser verdad. Solo queda la otra posibilidad.
:::
::::

:::esempio{titolo="Dos afirmaciones sobre los hablantes"}
Marco dice: "Nadia es una mentirosa". Nadia dice: "Marco y yo somos del mismo tipo"

Suponer que Marco es un mentiroso. Su declaración es entonces falsa, y, por tanto, Nadia es veraz. Por tanto, su declaración debe ser cierta, lo que haría que Marco fuera veraz como ella, contradiciendo la suposición. Por tanto, Marco es **veraz** y Nadia es **mentirosa**. Como cheque, la declaración de Nadia es falsa porque los dos son de tipos diferentes, consistente con la mentira de Nadia.
:::

:::osservazione{#frasi-ricorrenti titolo="Tres afirmaciones recurrentes"}
Algunas declaraciones ocurren con frecuencia. Cada uno tiene una consecuencia fija que puede derivarse probando ambos tipos posibles para el altavoz.

- Nadie puede decir «soy mentiroso». Una persona veraz estaría diciendo algo falso y una mentirosa algo verdadero. Ninguna de las dos situaciones es posible.
- Si $X$ dice "$Y$ es veraz", entonces $X$ y $Y$ son del mismo tipo. Si el número $X$ dice "$Y$ es un mentiroso", son de diferentes tipos. Una persona veraz describe correctamente $Y$, mientras que un mentiroso asigna el tipo opuesto.
- Si $X$ dice «$Y$ y yo somos del mismo tipo», entonces $Y$ es veraz, sea cual sea el tipo de $X$. Si $X$ es veraz, $Y$ es el mismo tipo y, por tanto, veraz. Si $X$ es un mentiroso, $Y$ es un tipo diferente de $X$ y, por tanto, de nuevo veraz.

Estas consecuencias a menudo establecen el tipo de alguien sin tener que probar suposiciones.
:::

## ¿Quién lo hizo? Afirmaciones contradictorias

:::definizione{#affermazioni-contraddittorie titolo="Afirmaciones contradictorias"}
Dos enunciados son **contradictorios** si uno es la negación del otro, por lo que uno es verdadero y el otro falso. "Bruno lo hizo" y "Bruno no lo hizo" son contradictorias. La afirmación de una persona y la afirmación de otra persona de que "esa persona está mintiendo" también son contradictorias porque la segunda dice que la primera es falsa. La negación de las declaraciones compuestas se trata en el tema sobre los conectores, negaciones e implicaciones.
:::

:::teorema{#chi-e-stato titolo="Problemas con un número fijo de afirmaciones verdaderas"}
En muchos problemas, una persona ha realizado una acción, varias personas hacen una afirmación cada una y el enunciado especifica cuántas afirmaciones son verdaderas, por ejemplo, «solo una es falsa». Un par de afirmaciones contradictorias contiene exactamente una verdadera y una falsa, lo que permite determinar cuántas de las restantes son verdaderas. Si no hay pares contradictorios, pruebe cada posible culpable y cuente las declaraciones verdaderas. El culpable es la persona para quien el conteo está de acuerdo con el problema.

Este método funciona porque cada declaración es verdadera o falsa y, una vez que el culpable está fijo, se determina el valor de verdad de cada declaración.
:::

:::esempio{titolo="Exactamente una afirmación falsa"}
Exactamente uno de Aldo, Bruno, Carlo y Dino dejó la ventana de la oficina abierta. Aldo dice: "Bruno lo hizo". Bruno dice: "Carlo lo hizo". Carlo dice: "Bruno está mintiendo". Dino dice: "Yo no lo hice". Exactamente una de las cuatro declaraciones es falsa.

Las declaraciones de Bruno y Carlo son contradictorias, y, por tanto, una de ellas es la única falsa. Por tanto, Aldo y Dino dicen la verdad, y la declaración de Aldo implica que **Bruno** lo hizo. Como cheque, si Bruno lo hizo, su propia declaración es falsa y las otras tres son verdaderas.

| culpable | Aldo | Bruno | Carlo | Dino | afirmaciones falsas |
| --- | --- | --- | --- | --- | --- |
| Aldo | F | F | V | V | $2$ |
| Bruno | V | F | V | V | $1$ |
| Carlo | F | V | F | V | $2$ |
| Dino | F | F | V | F | $3$ |
:::

## Preguntas sobre las opciones de respuesta

:::definizione{#necessariamente-vera titolo="Necesario, posible o imposible"}
Cuando las pistas admiten varias soluciones, las preguntas usan tres expresiones con significados precisos.

- Un enunciado es **necesariamente verdadero** si lo es en *todas* las soluciones.
- Un enunciado *podría ser verdadero* si lo es en al menos una solución.
- Un enunciado *no puede ser verdadero* si es falso en todas las soluciones.

Alfio, Bruna y Cora están esperando en la fila. Alfio no es el primero, y Bruna está por delante de Cora. Las dos soluciones son Bruna, Alfio, Cora y Bruna, Cora, Alfio. Así, "Bruna es primero" es necesariamente cierto, "Alfio es el último" podría ser cierto, y "Cora es primero" no puede ser cierto.
:::

:::osservazione{#informazione-aggiuntiva titolo="Información adicional"}
Otra pregunta común es: "¿Qué información adicional determina de forma única la solución?" Enumere cada solución a las pistas originales y verifique cuántos permanecen bajo cada opción. La opción correcta deja exactamente uno. Una opción verdadera en cada solución no agrega información. En la línea de Alfio, Bruna y Cora, "Cora es segundo" deja una sola solución. "Bruna es primero" ya sigue de las pistas y deja ambas soluciones.
:::

## Métodos rápidos para preguntas cronometradas

:::osservazione{#vincolo-piu-forte titolo="Empezar por la restricción más fuerte"}
Lee todas las pistas y aplícalas en un orden específico.

- Primero, aplica pistas que fijen un valor: "Gina es la tercera", "Ugo está en el primer piso" o "el gerente está en el cuarto piso"
- A continuación, utilice los que establecen una relación fija entre dos personas: "inmediatamente detrás", "opuesto" o "el día después". Una pareja que necesita posiciones consecutivas tiene solo unas pocas ubicaciones posibles. Enumerarlos a todos.
- Finalmente, utilice exclusiones ("no es primero", "no está al lado") para eliminar las ubicaciones restantes que las violan.

En una mesa redonda, arreglar a la persona mencionada con más frecuencia. En los problemas de mentirosos y de veraces, comience con las declaraciones recurrentes que determinan el tipo de una persona sin una suposición.
:::

:::osservazione{#provare-le-opzioni titolo="Comprobar las opciones una a una"}
Las opciones de respuesta reducen el número de casos a examinar. En una pregunta de "¿quién lo hizo?", cada opción da un posible culpable, y, por tanto, cuenta las declaraciones verdaderas para cada uno. En una pregunta de "¿quién es el tercero?", ponga a la persona nombrada por cada opción en tercer lugar y verifique si las pistas pueden ser satisfechas. Para descartar una opción "necesariamente verdadera", una solución en la que la declaración es falsa es suficiente: es un contraejemplo.

Las opciones equivocadas a menudo surgen de errores recurrentes: intercambiar a la derecha y a la izquierda en una mesa, leer "detrás" como "inmediatamente atrás" o revertir una pista. Una opción como "no hay información insuficiente" es correcta solo cuando se han encontrado dos soluciones que dan respuestas diferentes.
:::

:::osservazione{#schema-a-margine titolo="Diagramas para dibujar en el margen"}
Cada tipo de problema tiene un diagrama que tarda unos segundos en dibujar el margen.

- Para relacionar personas con características, utilizar una tabla con ✗ y ✓.
- Para las líneas y clasificaciones, utilice una fila de casillas numeradas.
- Para las mesas, dibuja un círculo con los asientos y una flecha que muestre el movimiento en sentido antihorario, que corresponde a la derecha de la persona sentada.
- Para turnos, use una tabla con un día por columna.
- En los problemas de veraces y mentirosos y en los de identificación del culpable, utilizar una tabla con una hipótesis o un posible culpable por fila e indicar el valor de verdad V o F de cada afirmación.

Comprobar la solución contra el diagrama revisando cada pista por turnos.
:::
