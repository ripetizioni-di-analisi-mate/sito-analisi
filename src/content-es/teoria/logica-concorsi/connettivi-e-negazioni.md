---
titolo: "Conectores lógicos, negaciones e implicaciones"
sommario: "Cómo combinar proposiciones mediante «no», «y», «o», «si… entonces» y «si y solo si», negar enunciados compuestos, traducir enunciados del italiano corriente a la notación lógica y reconocer enunciados equivalentes en las pruebas de lógica."
---

## Proposiciones y valores de verdad

:::definizione{#proposizione titolo="Proposición"}
Una **proposición** es una afirmación que es verdadera o falsa, sin tercera posibilidad. Su **valor de verdad** es V (verdadero) o F (falso). Denotamos proposiciones por letras mayúsculas como $A$, $B$ y $C$.

- "Turín está en Piamonte" es una proposición verdadera.
- “Un año tiene $13$ meses” es una proposición falsa.
- "Cerrar la puerta" y "¿Qué hora es?" no son proposiciones porque ni un mandato ni una pregunta son verdaderos o falsos.

En este tipo de pregunta lógica, cada declaración en el pasaje es una proposición. Se pide identificar qué otros enunciados son verdaderos o falsos cuando el enunciado dado es verdadero.
:::

:::definizione{#proposizioni-composte titolo="Proposiciones compuestas y tablas de verdad"}
Una proposición **compuesta** se forma combinando proposiciones más simples mediante palabras o expresiones como «no», «y», «o», «si… entonces» y «si y solo si», denominadas **conectores**. El valor de verdad de una proposición compuesta depende solo de los valores de verdad de sus partes. El enunciado «Anna está en la oficina y Bruno está de vacaciones» consta de las proposiciones $A$ = «Anna está en la oficina» y $B$ = «Bruno está de vacaciones».

Dos proposiciones dan cuatro casos posibles, TT, TF, FT y FF. Tres proposiciones dan ocho. Una tabla que enumera todos los casos y el valor de verdad de la proposición compuesta en cada caso se llama **tabla de verdad**. Las tablas de verdad muestran cuando una declaración es verdadera y comparemos dos declaraciones fila por fila.
:::

## Negación, conjunción y disyunción

:::definizione{#negazione titolo="Negación"}
La **negación** de $A$, escrita $\lnot A$ y leída "no $A$", es verdadera cuando $A$ es falsa y falsa cuando $A$ es verdadera.

| $A$ | $\lnot A$ |
| --- | --- |
| V | F |
| F | V |

La negación de "La tienda está abierta" es "La tienda no está abierta", que también se puede escribir como "No es cierto que la tienda esté abierta". Exactamente una de una declaración y su negación es verdadera. Negar una declaración dos veces da la declaración original, y, por tanto, "No es cierto que la tienda no está abierta" es equivalente a "La tienda está abierta"
:::

:::attenzione
Una afirmación en el extremo opuesto *no* es su negación. La negación de "El café está caliente" es "El café no está caliente". La afirmación "El café está frío" es diferente porque el café tibio hace que tanto "El café está caliente" como "El café está frío" sean falsos. Una declaración y su negación siempre tienen valores de verdad opuestos, y, por tanto, "El café está frío" no es la negación de "El café está caliente"
:::

:::definizione{#congiunzione titolo="Conjunción"}
La **conjunción** de $A$ y $B$, que se escribe $A \land B$ y se lee «$A$ y $B$», es verdadera cuando $A$ y $B$ son *ambas* verdaderas y falsa en todos los demás casos.

| $A$ | $B$ | $A \land B$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | F |
| F | F | F |

La declaración "Luca tiene una licencia de conducir y tiene un coche" es falsa si Luca tiene una licencia de conducir y no tiene un coche. Cuando un aviso de solicitud se une a los requisitos con "y", los solicitantes deben cumplir con todos ellos.
:::

:::definizione{#disgiunzione-inclusiva titolo="Disyunción inclusiva"}
La **disyunción** de $A$ y $B$, escrita en el $A \lor B$ y leída "$A$ o $B$", es verdadera cuando *al menos una* de las dos proposiciones es verdadera, incluso cuando ambas son verdaderas. Es falso solo cuando $A$ y $B$ son ambos falsos.

| $A$ | $B$ | $A \lor B$ |
| --- | --- | --- |
| V | V | V |
| V | F | V |
| F | V | V |
| F | F | F |

Este "o" se llama **inclusivo** y es el significado de "o" en la lógica a menos que el texto especifique lo contrario. Un aviso que admite "a cualquiera que tenga un título o cinco años de servicio" también admite a aquellos que cumplen con ambos requisitos y excluye solo a aquellos que no cumplen con ninguno.
:::

:::definizione{#disgiunzione-esclusiva titolo="Disyunción exclusiva"}
La **disyunción exclusiva** «o $A$ o $B$, pero no ambas» es verdadera cuando *exactamente una* de las dos proposiciones es verdadera. Se diferencia de la inclusión "o" solo en la primera fila, donde $A$ y $B$ son ambos verdaderos.

| $A$ | $B$ | $A \lor B$ | either $A$ or $B$, but not both |
| --- | --- | --- | --- |
| V | V | V | F |
| V | F | V | V |
| F | V | V | V |
| F | F | F | F |

En las pruebas, el "o" exclusivo se indica con "pero no con ambos" o expresiones como "solo uno de los dos". La declaración "El premio va a Giulia o a Marco, pero no a ambos" descarta el caso en el que ambos ganan. Sin tal calificación, "o" es inclusivo.
:::

## Enunciados equivalentes y leyes de De Morgan

:::definizione{#equivalenza-logica titolo="Proposiciones equivalentes"}
Dos proposiciones compuestas son **equivalentes** si tienen el mismo valor de verdad en todos los casos, es decir, si sus tablas de verdad coinciden fila por fila. Escribimos $P \equiv Q$. Las declaraciones equivalentes dicen lo mismo en palabras diferentes, y, por tanto, cuando una prueba pregunta "¿Qué declaración es equivalente a ...?" la respuesta es la opción con la misma tabla de verdad que la declaración dada. Por ejemplo, por doble negación, "No es cierto que Paolo no esté en la oficina" es equivalente a "Paolo está en la oficina"
:::

:::teorema{#de-morgan titolo="Leyes de De Morgan"}
$$
\lnot (A \land B) \equiv \lnot A \lor \lnot B,
\qquad
\lnot (A \lor B) \equiv \lnot A \land \lnot B .
$$
La negación de una conjunción es la disyunción de las negaciones, y la negación de una disyunción es la conjunción de las negaciones. En ambos casos, "y" se convierte en "o", "o" se convierte en "y", y cada parte es negada.

| $A$ | $B$ | $A \land B$ | $\lnot (A \land B)$ | $\lnot A \lor \lnot B$ |
| --- | --- | --- | --- | --- |
| V | V | V | F | F |
| V | F | F | V | V |
| F | V | F | V | V |
| F | F | F | V | V |

Una conjunción es falsa cuando al menos una parte es falsa, y, por tanto, su negación establece que al menos una parte es falsa, a saber, $\lnot A \lor \lnot B$. Las dos últimas columnas de la tabla coinciden. La segunda ley puede verificarse de la misma manera.
:::

:::esempio{titolo="Negar una conjunción y una disyunción"}
- La negación de "Marco habla inglés y habla alemán" es "Marco no habla inglés o no habla alemán". Si hay incluso uno de los dos idiomas que Marco no habla, la declaración original es falsa.
- La negación de «Esta noche Ilaria va al cine o al teatro» es «Esta noche Ilaria no va al cine y no va al teatro», que también puede expresarse como «Esta noche Ilaria no va ni al cine ni al teatro».
:::

:::attenzione
La negación de "$A$ y $B$" *no* es "no $A$ y no $B$." Si Marco habla inglés y no habla alemán, la afirmación "Marco habla inglés y habla alemán" es falsa, y "Marco no habla inglés y no habla alemán" también es falsa. Una declaración y su negación nunca son falsas, y, por tanto, la segunda declaración no es la negación de la primera. La opción de respuesta "no $A$ y no $B$" a menudo aparece en las pruebas precisamente debido a este error.
:::

:::osservazione{#negazione-quantificatori titolo="Enunciados con «todos», «algunos» y «ninguno»"}
Las declaraciones con "todos", "algunos" y "ninguno" tienen sus propias reglas para la negación, cubiertas en el tema sobre silogismos y cuantificadores. Por ejemplo, la negación de "Todos los empleados están presentes" es "Al menos un empleado está ausente". La declaración "Ningún empleado está presente" hace una afirmación mucho más fuerte, y elegirlo como la negación es un error común.
:::

## Implicaciones y bicondicionales

:::definizione{#implicazione titolo="Implicación"}
La **implicación** «si $A$, entonces $B$», que se escribe $A \Rightarrow B$, es falsa en *un solo* caso, cuando $A$ es verdadera y $B$ es falsa. La proposición $A$ se llama **antecedente**, y la proposición $B$ se llama **consecuente**.

| $A$ | $B$ | $A \Rightarrow B$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

La promesa "Si mañana hace sol, iremos a la playa" se rompe en un solo caso, cuando mañana hace sol y no vamos a la playa. Si mañana no hay sol, las circunstancias cubiertas por la promesa no han surgido, y, por tanto, la promesa no se rompe, hagamos lo que hagamos. Por eso en las dos últimas filas de la tabla aparece V.
:::

:::osservazione{#lettura-implicazione titolo="Lo que se desprende de una implicación"}
Supongamos que la afirmación "Si Anna gana la competencia, se mudará a Roma" es cierta.

- Si Anna gana la competencia, se mudará a Roma.
- Si Anna no se muda a Roma, entonces no ganó la competencia, porque de lo contrario se habría mudado.
- Si Anna se muda a Roma, no hay nada que hacer en la competencia porque Anna podría mudarse por otras razones.
- Si Anna no gana la competencia, no se sigue nada sobre si se moverá.

Las inferencias válidas y no válidas se discuten en el tema sobre las condiciones necesarias y suficientes.
:::

:::definizione{#doppia-implicazione titolo="Bicondicional"}
El **bicondicional** «$A$ si y solo si $B$», que se escribe $A \Leftrightarrow B$, es verdadero cuando $A$ y $B$ tienen el *mismo* valor de verdad, es decir, cuando ambas son verdaderas o ambas son falsas.

| $A$ | $B$ | $A \Leftrightarrow B$ |
| --- | --- | --- |
| V | V | V |
| V | F | F |
| F | V | F |
| F | F | V |

La bicondicional es equivalente a las dos implicaciones $A \Rightarrow B$ y $B \Rightarrow A$ tomadas juntas. La declaración "El bono se paga si y solo si se cumple el objetivo" dice que el bono se paga cuando se cumple el objetivo y no se paga cuando se pierde el objetivo. En cada fila, el bicondicional tiene el valor de verdad opuesto al exclusivo "o", por lo que la negación de "ya sea $A$ o $B$, pero no ambos" es "$A$ si y solo si $B$"
:::

## Negación de una implicación

:::teorema{#negazione-implicazione titolo="Negación de una implicación"}
$$
\lnot (A \Rightarrow B) \equiv A \land \lnot B .
$$
Una implicación es falsa solo cuando $A$ es verdadera y $B$ es falsa, y, por tanto, negarla significa afirmar este mismo caso. La negación de una implicación es, por tanto, una **conjunción**, sin "si" o "entonces". La negación de "Si llueve, Carlo toma el autobús" es "Llueve y Carlo no toma el autobús"
:::

:::attenzione
La negación de "si $A$, $B$" *no* es "si $A$, entonces no $B$". En un día sin lluvia, "Si llueve, Carlo toma el autobús" y "Si llueve, Carlo no toma el autobús" son ambos verdaderos porque su antecedente es falso. Una afirmación y su negación nunca son ambas verdaderas, y, por tanto, la segunda afirmación no es la negación de la primera.
:::

:::teorema{#implicazione-come-disgiunzione titolo="Implicación como disyunción"}
$$
A \Rightarrow B \equiv \lnot A \lor B .
$$

| $A$ | $B$ | $A \Rightarrow B$ | $\lnot A$ | $\lnot A \lor B$ |
| --- | --- | --- | --- | --- |
| V | V | V | F | V |
| V | F | F | F | F |
| F | V | V | V | V |
| F | F | V | V | V |

Las dos proposiciones son falsas exactamente en el mismo caso, cuando $A$ es verdadero y $B$ es falso, y, por tanto, tienen la misma tabla de verdad. La frase "Si Mario se va, se lleva su paraguas" es por tanto equivalente a "Mario no sale o se lleva su paraguas". Esta forma nos permite reconocer una implicación escrita sin "si" y negarla usando las leyes de De Morgan, porque $\lnot (\lnot A \lor B) \equiv A \land \lnot B$.
:::

## Recíproca, inversa y contrarrecíproca

:::definizione{#inversa-contraria-contronominale titolo="Recíproca, inversa y contrarrecíproca"}
Dada la implicación $A \Rightarrow B$, podemos construir tres implicaciones relacionadas.

- La **recíproca** $B \Rightarrow A$ intercambia el antecedente y el consecuente.
- La **inversa** $\lnot A \Rightarrow \lnot B$ niega el antecedente y el consecuente.
- La **contrarrecíproca** $\lnot B \Rightarrow \lnot A$ intercambia y los niega.

Para la afirmación "Si Giorgio vive en Nápoles, vive en Campania", lo recíproca es "Si Giorgio vive en Campania, vive en Nápoles", lo inversa es "Si Giorgio no vive en Nápoles, no vive en Campania", y lo contrarrecíproca positivo es "Si Giorgio no vive en Campania, no vive en Nápoles". Estas tres implicaciones aparecen a menudo entre las opciones cuando una prueba pregunta "¿Qué declaración es equivalente a ...?"
:::

:::teorema{#contronominale titolo="Equivalencia con la contrarrecíproca"}
Una implicación es equivalente a su contra-positivo.
$$
A \Rightarrow B \equiv \lnot B \Rightarrow \lnot A ,
$$
mientras que lo recíproca y lo inversa son equivalentes entre sí y *no* son equivalentes a la implicación original en general.

| $A$ | $B$ | $A \Rightarrow B$ | converse $B \Rightarrow A$ | inverse $\lnot A \Rightarrow \lnot B$ | contrapositive $\lnot B \Rightarrow \lnot A$ |
| --- | --- | --- | --- | --- | --- |
| V | V | V | V | V | V |
| V | F | F | V | V | F |
| F | V | V | F | F | V |
| F | F | V | V | V | V |

Las columnas para $A \Rightarrow B$ y su contrarrecíproca coinciden, mientras que las columnas para la recíproca y la inversa difieren de ellos en la segunda y tercera filas. La afirmación "Si Giorgio vive en Nápoles, vive en Campania" es cierta, como lo es su contrarrecíproca, "Si Giorgio no vive en Campania, no vive en Nápoles". Por el contrario, el contrario, "Si Giorgio vive en Campania, vive en Nápoles", es falso cuando Giorgio vive en Salerno.

::venn{tipo="incluso" zone="u" nomi="Campania,Napoli" etichetteNomi="Campania,Nápoles" universo=1 titolo="Nápoles está en Campania, por lo que cualquiera que viva fuera de Campania, en la región sombreada, también vive fuera de Nápoles. Alguien que vive en Campania puede vivir fuera de Nápoles."}

:::

## Del lenguaje corriente a los conectores lógicos

:::osservazione{#solo-se titolo="«Si», «solo si», «basta con que» y «es necesario que»"}
La palabra "si" por sí sola introduce el antecedente, incluso cuando viene más tarde en la oración. Así, "Luca toma el coche si llueve" significa "si llueve, entonces Luca toma el coche."

La expresión "solo si" introduce lo consecuente, y, por tanto, "$A$ solo si $B$" significa $A \Rightarrow B$. La declaración "Elena entra en la sala de servidores solo si tiene su placa" significa "si Elena entra en la sala de servidores, entonces ella tiene su placa". Tener una placa no garantiza que Elena ingrese, y, por tanto, la declaración no dice "si Elena tiene su placa, entonces ella ingresa"

- "$B$ si $A$", "es suficiente para $A$ para mantener para $B$ para mantener", y "$A$ es suficiente para $B$" todos significan $A \Rightarrow B$.
- "$A$ solo si $B$", "$B$ es necesario para $A$" y "$B$ es necesario para $A$" significan todos $A \Rightarrow B$.

La conexión entre estas fórmulas y las condiciones necesarias y suficientes se discute en el tema sobre las condiciones necesarias y suficientes.
:::

:::osservazione{#a-meno-che titolo="A menos que"}
La frase "$A$ a menos que $B$" significa "si no $B$, entonces $A$", es decir, $\lnot B \Rightarrow A$. Expresar la implicación como una disyunción da el equivalente "$A$ o $B$." En italiano, "a meno che" ("a menos") es seguido a menudo por "non", que no expresa la negación aquí. La declaración "El vuelo sale a las 18\:00 a menos que esté nublado" significa "si no está nublado, entonces el vuelo sale a las 18\:00". Por la contrarrecíproca, si el vuelo no sale a las 18\:00, entonces está nublado.
:::

:::osservazione{#ne-ne-e-ma titolo="«Ni… ni», «pero» y «no es cierto que»"}
- "Ni $A$ ni $B$" significa "ni $A$ ni $B$", es decir, $\lnot A \land \lnot B$, que según las leyes de De Morgan es la negación de "$A$ o $B$". La afirmación "Ni Chiara ni Enrico vienen a cenar" es cierta solo si ninguno de ellos viene.
- «Pero», «sin embargo» y «mientras que» tienen las mismas condiciones de verdad que «y». El enunciado «Sara estudió pero no aprobó el examen» es la conjunción $A \land \lnot B$, con $A$ = «Sara estudió» y $B$ = «Sara aprobó el examen». La palabra «pero» solo indica un contraste entre las dos partes.
- "No es cierto que..." niega toda la declaración que sigue. La afirmación "No es cierto que Sara estudió pero no pasó el examen" es de $\lnot (A \land \lnot B)$ años, que según las leyes de De Morgan es equivalente a $\lnot A \lor B$, es decir, "si Sara estudió, entonces aprobó el examen"
:::

:::esempio{titolo="Traducir el enunciado y después negarlo"}
La declaración "El paquete llegará el viernes solo si se envía hoy" significa "si el paquete llegará el viernes, entonces se envía hoy", porque "solo si" introduce el consecuente. Según la regla para negar una implicación, su negación es "El paquete llegará el viernes y no se envía hoy"
:::

## Tautologías y contradicciones

:::definizione{#tautologie-contraddizioni titolo="Tautología y contradicción"}
Una **tautología** es una proposición compuesta que es verdadera en todos los casos, independientemente de los valores de verdad de sus proposiciones componentes. Una **contradicción** es una proposición compuesta que es falsa en todos los casos. En la última columna de la tabla de verdad, una tautología solo tiene valores V y una contradicción solo tiene valores F.

| $A$ | $\lnot A$ | $A \lor \lnot A$ | $A \land \lnot A$ |
| --- | --- | --- | --- |
| V | F | V | F |
| F | V | V | F |

La afirmación "Lluvia mañana o no lloverá mañana" es cierta sea cual sea el clima, y, por tanto, es una tautología. La afirmación "llueven mañana y no lloverá mañana" es una contradicción. Una afirmación como “Lluvia mañana”, verdadera en algunos casos y falsa en otros, no es ni una tautología ni una contradicción.
:::

:::esempio{titolo="Comprobación mediante una tabla de verdad"}
La proposición $(A \land B) \Rightarrow A$ es una tautología.

| $A$ | $B$ | $A \land B$ | $(A \land B) \Rightarrow A$ |
| --- | --- | --- | --- |
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | V |

Una implicación es falsa solo cuando su antecedente es verdadero y su consecuencia es falsa. Cuando $A \land B$ es verdadero, $A$ también es verdadero, y, por tanto, ese caso nunca surge. La proposición $(A \lor B) \Rightarrow A$, por el contrario, no es una tautología porque cuando $A$ es falsa y $B$ es verdadera, su antecedente es verdadero y su consecuencia es falsa.
:::

:::osservazione{#tautologie-ed-equivalenze titolo="Tautologías y equivalencias"}
Dos proposiciones $P$ y $Q$ son equivalentes exactamente cuando $P \Leftrightarrow Q$ es una tautología, porque un bicondicional es verdadero solo en las filas donde $P$ y $Q$ tienen el mismo valor de verdad. Por ejemplo, dado que una implicación es equivalente a su contrarrecíproca, la proposición $(A \Rightarrow B) \Leftrightarrow (\lnot B \Rightarrow \lnot A)$ es una tautología.
:::

## Métodos rápidos para pruebas de lógica

:::osservazione{#metodi-rapidi titolo="Métodos rápidos para pruebas de lógica"}
Muchas preguntas sobre los conectivos y la negación pueden resolverse sin escribir toda la tabla de la verdad.

- **Notas simbólicas en el margen**. Asignar una letra a cada enunciado simple, por ejemplo $L$ = «Laura está de vacaciones». Traducir el texto a símbolos, aplicar la regla y volver a expresar el resultado con palabras.
- **El falso caso**. La negación de una declaración describe exactamente los casos en que la declaración es falsa. Una implicación es falsa solo cuando su antecedente es verdadero y su consecuencia es falsa. Una conjunción es falsa cuando al menos una parte es falsa. Una disyunción es falsa solo cuando cada parte es falsa.
- **Forma de las opciones de respuesta**. La negación de una implicación es verdadera exactamente cuando el antecedente es verdadero y el consecuente es falso. Descartar cualquier elección cuyos valores de verdad difieren de este patrón. En las preguntas de equivalencia, la implicación $A \Rightarrow B$ es equivalente a $\lnot B \Rightarrow \lnot A$ y $\lnot A \lor B$. La recíproca y la inversa son distractores habituales.
- **Contraejemplo**. Una opción puede descartarse encontrando un caso en el que la declaración dada es verdadera y la opción es falsa.

Las negaciones más comunes se resumen en la siguiente tabla.

| statement | negation |
| --- | --- |
| $A$ and $B$ | not $A$ or not $B$ |
| $A$ or $B$ | neither $A$ nor $B$ |
| if $A$ then $B$ | $A$ and not $B$ |
| $A$ if and only if $B$ | either $A$ or $B$, but not both |
| either $A$ or $B$, but not both | $A$ if and only if $B$ |
:::

:::esempio{titolo="Cómo resolver una pregunta identificando el caso falso"}
Hallar la negación de "Si Laura está de vacaciones, Piero la reemplaza" entre las opciones "Laura no está de vacaciones y Piero la reemplaza", "Si Laura está de vacaciones, Piero no la reemplaza", "Laura está de vacaciones y Piero no la reemplaza", "Si Laura no está de vacaciones, Piero no la reemplaza" y "Laura está de vacaciones y nosotros estamos de vacaciones y Piero tiene dos opciones". La declaración original es falsa solo cuando Laura está de vacaciones y Piero no la reemplaza, y, por tanto, entre las tres conjunciones restantes, su negación es "Laura está de vacaciones y Piero no la reemplaza"
:::
