---
titolo: "Razonamiento numérico con relojes, calendarios y clasificaciones"
sommario: "Cómo hallar el ángulo entre las agujas de un reloj, leer la hora en un reloj que adelanta o atrasa, calcular el tiempo transcurrido entre husos horarios y determinar el día de la semana al cabo de cierto número de días. Otros problemas tratan sobre posiciones en una fila o clasificación, comparación de edades, el número mínimo de extracciones que garantiza el principio del palomar y las relaciones de parentesco."
---

## Relojes y ángulo entre las agujas

:::definizione{#quadrante-orologio titolo="La esfera del reloj"}
La cara de un reloj analógico es un círculo dividido en $12$ horas. Cada hora se divide en $5$ marcas de un minuto, para un total de $60$ marcas. Un giro completo mide $360°$, y, por tanto, cada hora en el dial corresponde a
$$
\frac{360°}{12} = 30°
$$
y cada minuto corresponde a $\dfrac{360°}{60} = 6°$. La posición de una mano se mide en grados en sentido horario desde $12$.

- El **minutero** hace un giro completo en $60$ minutos, y, por tanto, se mueve $6°$ por minuto.
- La **aguja horaria** da una vuelta completa en $12$ horas, por lo que avanza $30°$ por hora. Dado que una hora dura $60$ minutos, avanza $\dfrac{30°}{60} = 0{,}5°$ por minuto.

A las 3:00 la aguja horaria está en $90°$ y el minutero está en $0°$. Veinte minutos después, el minutero está en $20 \cdot 6° = 120°$, mientras que la aguja horaria ha avanzado a $90° + 20 \cdot 0{,}5° = 100°$.
:::

::::teorema{#angolo-lancette titolo="El ángulo entre las agujas"}
A las $h$ horas y $m$ minutos, con $h$ contados del $0$ al $11$ en el dial, la aguja horaria está a $30h + 0{,}5m$ grados y el minutero está a $6m$ grados. La separación angular es
$$
\alpha = \left| \, 30h - 5{,}5\,m \, \right| .
$$
Si $\alpha$ excede de $180°$, el ángulo más pequeño entre las agujas es $360° - \alpha$. La fórmula responde preguntas como "¿Qué ángulo forman las agujas en ...?" sin un dibujo. A las 15:40, utilice $h = 3$ porque la hora 15 corresponde a $3$ en el dial. Esto da $\alpha = |90 - 220| = 130°$.

::grafico{assi=0 uguale=1 curve="3*cos(t),3*sin(t),0,6.29" linee="0,2.75 0,3;1.375,2.382 1.5,2.598;2.382,1.375 2.598,1.5;2.75,0 3,0;2.382,-1.375 2.598,-1.5;1.375,-2.382 1.5,-2.598;0,-2.75 0,-3;-1.375,-2.382 -1.5,-2.598;-2.382,-1.375 -2.598,-1.5;-2.75,0 -3,0;-2.382,1.375 -2.598,1.5;-1.375,2.382 -1.5,2.598" vettori="0,0,1.597,-0.581;0,0,-2.252,-1.3" punti="0,0,pieno" etichette="-0.2,2.25,12;2.05,-0.1,3;-0.08,-2.45,6;-2.3,-0.1,9;-0.3,-1.15,130°;0.9,0.05,hora;-2.2,-0.6,minuto" xmin=-3.4 xmax=3.4 ymin=-3.4 ymax=3.4 legenda=0 titolo="A las 15:40 la aguja horaria forma un ángulo de $90° + 40 \cdot 0{,}5° = 110°$ en sentido horario desde $12$ y el minutero está en $40 \cdot 6° = 240°$, por lo que el ángulo entre ambos es $130°$"}

:::dimostrazione
En $h$ horas y $m$ minutos la aguja horaria se mueve $30h$ grados durante las horas completas y $0{,}5m$ grados durante los minutos, mientras que el minutero se mueve $6m$ grados. La diferencia entre sus posiciones es $30h + 0{,}5m - 6m = 30h - 5{,}5m$. Su valor absoluto da su separación angular.
:::
::::

:::attenzione
Entre las horas exactas, la aguja horaria *no* está en el número de horas. A las 3:30 el ángulo entre las agujas es $|90 - 165| = 75°$ porque la aguja horaria está a medio camino entre $3$ y $4$. Dejarlo en $3$ da $90°$, el ángulo a las 3:00 y un distractor común.
:::

:::osservazione{#sovrapposizioni titolo="Cuando coinciden las agujas"}
El minutero se mueve $6°$ por minuto y la aguja horaria se mueve $0{,}5°$ por minuto, y, por tanto, el minutero gana $5{,}5°$ por minuto en la aguja horaria. Después de que las agujas coinciden, coinciden cuando el minutero ha ganado un turno completo. Esto requiere
$$
\frac{360}{5{,}5} = \frac{720}{11} = 65 + \frac{5}{11} \ \text{minutos}.
$$
Las agujas coinciden $11$ veces en $12$ horas y $22$ veces en un día. Después del mediodía coinciden por primera vez justo después de las 13:05. No coinciden estrictamente entre las 11:00 y las 12:00.
:::

## Relojes que adelantan o atrasan

:::definizione{#orologio-avanti-indietro titolo="Un reloj que adelanta o atrasa"}
Un reloj **adelanta** $a$ minutos por hora si sus agujas avanzan $60 + a$ minutos en una hora real. **Pierde** $a$ minutos por hora si avanzan $60 - a$ minutos. En estos problemas, el reloj funciona a una velocidad constante, y, por tanto, el error acumulado es proporcional al tiempo transcurrido. Un reloj establecido correctamente a las 8:00 que gana $3$ minutos por hora será $6 \cdot 3 = 18$ minutos rápido a las 14:00, y, por tanto, leerá 14:18.
:::

:::esempio{titolo="Cálculo de la hora real"}
Un reloj establecido correctamente a las 9:00 gana $4$ minutos por hora y ahora dice 12:12. Cada hora corresponde a $64$ minutos en el reloj. El reloj ha avanzado $192$ minutos desde las 9:00, y, por tanto, el número de horas reales que ha transcurrido es
$$
\frac{192}{64} = 3 ,
$$
y el tiempo real es 12:00. Al restar $4$ minutos por cada hora *indicada* por el reloj, es decir, $3{,}2 \cdot 4 = 12{,}8$ minutos en total, se obtiene un resultado próximo al correcto, pero inexacto. Para el cálculo exacto, divida el tiempo transcurrido entre el número de minutos que avanza el reloj en una hora real.
:::

:::teorema{#ora-esatta-di-nuovo titolo="Cuando un reloj vuelve a mostrar la hora correcta"}
Un reloj analógico que gana o pierde tiempo a una velocidad constante muestra el momento correcto cuando el error acumulado alcanza las $12$ horas, o $720$ minutos, porque las agujas repiten sus posiciones cada $12$ horas. Un reloj que se retrasa $2$ minutos al día vuelve a marcar la hora correcta al cabo de
$$
\frac{720}{2} = 360 \ \text{días}.
$$
Para un reloj digital que muestra las horas de 00:00 a 23:59, el error debe llegar a $24$ horas, o $1440$ minutos. Un reloj analógico detenido es un caso limitante. Sus manos siempre muestran el mismo horario, que es correcto dos veces al día.
:::

## Tiempo transcurrido, medianoche y husos horarios

:::definizione{#durate-mezzanotte titolo="Tiempo transcurrido"}
El **tiempo transcurrido** entre dos lecturas de reloj es el tiempo que pasa de la primera a la segunda. Una hora contiene $60$ minutos, y, por tanto, cuando se toma prestado en una resta, una hora vale $60$ minutos en lugar de $100$. De 9:45 a 14:10, $4$ horas y $25$ minutos. Hay $15$ minutos de 9:45 a 10:00, luego $4$ horas de 10:00 a 14:00, y finalmente $10$ minutos. Cuando el intervalo cruza la medianoche, agregue la hora antes de las 24:00 a la hora después de las 00:00. Un turno de noche de 22:45 a 6:20 dura
$$
1\ \text{h}\ 15\ \text{min} + 6\ \text{h}\ 20\ \text{min} = 7\ \text{h}\ 35\ \text{min}.
$$
:::

:::attenzione
Las horas del reloj *no se pueden* restar como si fuesen números decimales. Escribir $14{,}10 - 9{,}45 = 4{,}65$ daría "$4$ horas y $65$ minutos", equivalente a $5$ horas y $5$ minutos. La duración real es de $4$ horas y $25$ minutos. El mismo error lleva a escribir $1{,}5$ horas como "$1$ horas y $50$ minutos", aunque $1{,}5$ horas es $1$ horas y $30$ minutos.
:::

:::definizione{#fusi-orari titolo="Husos horarios"}
Dos lugares en diferentes **zonas horarias** tienen diferentes horarios locales al mismo tiempo. Cada problema da la diferencia en horas que se aplica al viaje. Sumar la hora de viaje a la hora de salida en la zona horaria de salida, luego agregue o reste la diferencia de hora para obtener la hora de llegada local. Supongamos que Nueva York está $6$ horas por detrás de Roma. Un vuelo que sale de Roma a las 10:30 y dura $9$ horas y $15$ minutos llega a las 19:45 hora de Roma, o 13:45 hora de Nueva York. En el viaje de regreso, agregue la diferencia porque el destino está en una zona horaria donde la hora local es más tarde.
:::

## Calendarios, meses y años bisiestos

:::definizione{#giorni-dei-mesi titolo="Días en un mes y en un año"}
En el calendario utilizado en Italia, los meses tienen diferentes longitudes.

- Enero, marzo, mayo, julio, agosto, octubre y diciembre tienen $31$ días cada uno.
- Abril, junio, septiembre y noviembre tienen $30$ días cada uno.
- Febrero tiene $28$ días, o $29$ en un año bisiesto.

Un año común tiene $365$ días y un año bisiesto tiene $366$. Dado que $365 = 52 \cdot 7 + 1$, un año común contiene $52$ semanas completas y un día extra. Julio y agosto son meses consecutivos que tienen $31$ días, al igual que diciembre y enero.
:::

:::teorema{#anno-bisestile titolo="La regla del año bisiesto"}
Un año es **bisiesto** si su número cumple una de las condiciones siguientes.

- Es divisible por $4$ y no divisible por $100$, como en 2028 y 2032.
- Es divisible por $400$, como en 2000.

Siglos como 1900 y 2100 son divisibles por $4$, pero no por $400$, y, por tanto, son años comunes. La razón de esta regla es que un año solar dura unos $365{,}2422$ días. Agregar un día cada $4$ años agrega un promedio de $0{,}25$ días por año, un poco más. Omitir el día bisiesto en tres de cada cuatro años de siglo elimina $3$ días cada $400$ años.
:::

:::osservazione{#stesso-giorno-anno-dopo titolo="La misma fecha un año después"}
Dado que $365$ días son $52$ semanas y un día adicional, la misma fecha normalmente cae un día de la semana más tarde el año siguiente. Si el 29 de febrero cae dentro del intervalo, hay $366$ días y el día de la semana avanza por dos. El 15 de junio de 2026 es un lunes, y, por tanto, el 15 de junio de 2027 es un martes. El 15 de junio de 2028 es un jueves porque el 29 de febrero de 2028 cae entre esas dos fechas.
:::

## El día de la semana al cabo de n días

::::teorema{#resto-per-sette titolo="Resto de la división entre 7"}
Después de $n$ días, el día de la semana avanza en $r$ lugares, donde $r$ es el resto cuando $n$ se divide por $7$. Si hoy es miércoles, entonces dentro de $100$ días será viernes, ya que
$$
100 = 14 \cdot 7 + 2
$$
y avanzando $2$ puestos desde el miércoles da viernes. Asimismo, hace $100$ días era lunes porque el día de la semana retrocede $2$ lugares.

:::dimostrazione
Cada bloque de $7$ días nos lleva de vuelta al mismo día de la semana. Escribir $n = 7q + r$ con $0 \le r \le 6$. Las $q$ semanas completas no cambian el día de la semana, dejando $r$ días para contar uno a la vez.
:::
::::

:::esempio{#contare-giorni titolo="Días entre dos fechas"}
El 10 de marzo de 2027 es miércoles. Para encontrar el día de la semana el 4 de mayo de 2027, cuente los días que separan las dos fechas, un mes a la vez.
$$
(31 - 10) + 30 + 4 = 21 + 30 + 4 = 55 .
$$
Los $21$ días son los que quedan en marzo después del 10, los $30$ días son todos de abril, y los $4$ días son del 1 de mayo al 4 de mayo inclusive. Dado que $55 = 7 \cdot 7 + 6$, el día de la semana avanza por $6$ lugares, y, por tanto, el 4 de mayo de 2027 es un martes. Avanzar $6$ lugares da el mismo resultado que retroceder $1$.
:::

:::attenzione
Del 3 al 10 de un mes, $10 - 3 = 7$ días transcurren. Si se cuentan tanto el 3 como el 10, el período incluye $8$ fechas. Una clase que se reúne diariamente del 3 al 10 tiene $8$ reuniones. Las opciones de respuesta un día lejos de la respuesta correcta a menudo reflejan confusión entre estos dos conteos.
:::

:::definizione{#ricorrenze titolo="Sucesos periódicos"}
Un evento tiene un **período** de $a$ días si ocurre cada $a$ días. Dos eventos con períodos $a$ y $b$ que coinciden en un día particular a continuación coinciden $\operatorname{mcm}(a, b)$ días después. Aquí $\operatorname{mcm}$ denota el mínimo común múltiplo, como se discute en "Números, fracciones y aritmética" en Matemáticas para exámenes públicos. Una farmacia está de servicio cada $6$ días, y un mercado se celebra cada $8$ días. Si ambos ocurren un lunes, coinciden $24$ días después. Dado que $24 = 3 \cdot 7 + 3$, ese día es un jueves.
:::

:::esempio{titolo="¿Cuántas veces aparece un día de la semana en un año?"}
El año 2027 es un año común, y el 1 de enero de 2027 es un viernes. Las $52$ semanas completas contienen $52$ viernes, y el día extra es el 31 de diciembre, también un viernes. Así, 2027 tiene $53$ viernes y $52$ ocurrencias de cada uno entre semana. En un año bisiesto dos días laborables se producen $53$ veces cada uno, el día laborable del 1 de enero y el que lo sigue inmediatamente.
:::

## Ordenaciones y comparaciones

:::definizione{#confronti-transitivi titolo="Comparaciones y propiedad transitiva"}
Las relaciones "es más alto que", "es más viejo que" y "llega antes" tienen la **propiedad transitiva**. Si Anna es más alta que Bruno y Bruno es más alto que Carlo, entonces Anna es más alta que Carlo. Para ordenar a varias personas, coloque sus nombres en una línea de mayor a menor, agregando una comparación a la vez. "Elena es más alta que Darío", "Dario es más alto que Franco" y "Gina es más alta que Elena" dan la orden Gina, Elena, Darío, Franco. Gina es por tanto, la más alta.
:::

:::attenzione
Dos comparaciones con un término común *no* siempre determinan el orden de las tres personas. "Anna es más alta que Bruno" y "Carlo es más alto que Bruno" establecen solo que Bruno es el más corto. Tanto "Anna es más alta que Carlo" como "Carlo es más alto que Anna" encajan en las pistas, y, por tanto, la respuesta a "¿Quién es más alto?" es "No se puede determinar"
:::

:::teorema{#posizioni-in-fila titolo="Posición en una fila"}
En una línea de $n$ personas, si una persona está en la posición $k$ desde la izquierda y la posición $h$ desde la derecha, entonces
$$
n = k + h - 1 .
$$
Sumar $k$ y $h$ cuenta a todos en la fila, con la persona en cuestión contada dos veces. El tercero por la izquierda y el quinto por la derecha está en una fila de $3 + 5 - 1 = 7$ personas. Entre las personas en las posiciones $p$ y $q$, donde $p < q$, hay $q - p - 1$ personas.

::grafico{assi=0 uguale=1 punti="1,0,vuoto;2,0,vuoto;3,0,pieno;4,0,vuoto;5,0,vuoto;6,0,vuoto;7,0,vuoto" etichette="-1.6,0.4,por la izquierda;0.85,0.45,1.º;1.85,0.45,2.º;2.85,0.45,3.º;2.85,-0.7,5.º;3.85,-0.7,4.º;4.85,-0.7,3.º;5.85,-0.7,2.º;6.85,-0.7,1.º;7.4,-0.75,por la derecha" xmin=-1.8 xmax=9.2 ymin=-1.1 ymax=0.9 titolo="El punto sólido es tercero por la izquierda y quinto por la derecha, por lo que el número de personas es $3 + 5 - 1 = 7$."}

:::

:::osservazione{#posizioni-classifica titolo="Clasificaciones y adelantamientos"}
En un ranking sin ataduras, cada lugar es ocupado por una persona. Un corredor que adelanta a la persona en segundo lugar ocupa el segundo lugar, y el otro corredor cae al tercero. En una carrera con $20$ competidores, si Luca está $8$o desde el frente, entonces $20 - 8 = 12$ competidores están detrás de él. Contando desde atrás, es el $13$o, de acuerdo con $n = k + h - 1$.
:::

:::definizione{#eta-relative titolo="Comparación de edades"}
La diferencia de edad entre dos personas sigue siendo la misma a lo largo de sus vidas porque cada uno envejece un año cada año. La proporción de sus edades cambia. Marta tiene $30$ años y su hija $6$, por lo que Marta tiene cinco veces más que su hija. En $x$ años la edad de la madre será tres veces la de su hija si
$$
30 + x = 3\,(6 + x)
\iff
30 + x = 18 + 3x
\iff
x = 6 ,
$$
En $6$ años, tendrán $36$ y $12$ años. La diferencia es de $24$ años.
:::

## El principio del palomar y el peor de los casos

::::teorema{#principio-dei-cassetti titolo="El principio del palomar"}
Si se colocan $n + 1$ objetos en $n$ cajas, al menos una caja contiene al menos $2$ objetos. Más generalmente, si se colocan $k \cdot n + 1$ objetos en $n$ cajas, al menos una contiene al menos $k + 1$. El principio garantiza una coincidencia sin identificar dónde ocurre. En un grupo de $13$ personas nacieron al menos dos en el mismo mes porque hay $12$ meses. En un grupo de $25$ personas, al menos $3$ nacieron en el mismo mes, dado que $25 = 2 \cdot 12 + 1$.

:::dimostrazione
Si cada caja tuviera como máximo $k$ objetos, habría como máximo $k \cdot n$ objetos en total, menos de $k \cdot n + 1$. Esto contradice el total dado, y, por tanto, al menos una caja contiene al menos $k + 1$ objetos.
:::
::::

:::definizione{#caso-peggiore titolo="Razonamiento en el peor de los casos"}
En las preguntas del tipo «¿Cuántos elementos hay que extraer sin mirar para tener la *certeza* de…?» se considera el orden de extracción menos favorable, es decir, el **peor de los casos**. El número requerido de sorteos debe cumplir la condición incluso en ese caso. Supongamos que un cajón contiene $10$ calcetines negros y $10$ calcetines azules.

- Para garantizar dos calcetines del mismo color, bastan $3$ dibujos. En el peor de los casos, los dos primeros calcetines tienen colores diferentes, y el tercero debe coincidir con uno de ellos.
- Para garantizar dos calcetines negros, se necesitan $12$ sorteos porque los $10$ calcetines azules podrían salir antes que los $2$ negros.

En general, con $c$ colores, $c + 1$ dibujos garantizan dos objetos del mismo color. Este es el principio de la paloma con colores que toman el lugar de las cajas.
:::

:::attenzione
"Dos del mismo color" y "dos de un color especificado" dan respuestas diferentes. Con $5$ guantes rojos, $4$ guantes verdes y $3$ guantes amarillos, $4$ tiros son suficientes para dos guantes del mismo color, mientras que garantizar dos guantes amarillos requiere $5 + 4 + 2 = 11$.
:::

## Relaciones de parentesco

:::definizione{#parentele titolo="Términos de parentesco"}
Los problemas de parentesco describen a una persona a través de una cadena de relaciones familiares. Comience con la persona que conoce y trabaje en una relación a la vez, dibujando un pequeño árbol genealógico con padres por encima de sus hijos.

- Los **hermanos** comparten padres. Los **primos** hermanos son hijos de hermanos.
- Los **tíos y tías** son los hermanos y hermanas del padre o de la madre y sus cónyuges.
- La palabra italiana **nipote** puede significar un nieto (el hijo de un hijo o hija) o un sobrino (el hijo de un hermano o hermana).
- El **suegro** y la **suegra** son los padres de un cónyuge. Un **cuñado** es el hermano de un cónyuge o el esposo de una hermana.

"El hijo del único hermano de mi padre" describe a mi primo, porque el hermano de mi padre es mi tío y su hijo es mi primo.
:::

:::esempio{titolo="Cómo recorrer una cadena de relaciones"}
Paolo señala una fotografía y dice: "No tengo hermanos ni hermanas, y el padre de este hombre es el hijo de mi padre". Paolo no tiene hermanos, y, por tanto, él mismo es el único hijo de su padre. La declaración por tanto dice que Paolo es el padre del hombre en la fotografía. El hombre de la fotografía es el hijo de Paolo. Respondiendo "Es Paolo" trata al "hijo de mi padre" como una descripción del hombre en la foto en lugar de su padre.
:::

## Métodos breves para preguntas cronometradas

:::osservazione{#metodi-rapidi titolo="Comprobaciones rápidas de las opciones de respuesta"}
Las comprobaciones que tardan solo unos segundos pueden eliminar muchas opciones antes de que se complete un cálculo.

- **Ángulos entre las agujas del reloj**. El ángulo $|30h - 5{,}5m|$ tiene una parte fraccionaria $0{,}5$ cuando la lectura de minutos es impar y es un número entero cuando es par. A las 7:25 el ángulo es $|210 - 137{,}5| = 72{,}5°$, y, por tanto, las opciones de número entero se pueden descartar inmediatamente.
- **Resto en división por 7**. Después de $7$, $14$, $70$ u $700$ días, el día de la semana es el mismo. Elimina un múltiplo cercano de $7$ del número de días. Después de $73$ días, el día de la semana avanza por $3$ lugares porque $73 = 70 + 3$.
- **Calendarios**. Comprobar si el 29 de febrero cae dentro del intervalo y si sus puntos finales cuentan. Cualquier error puede producir una respuesta un día lejos de la correcta.
- El **peor caso**. Tomar el mayor número de objetos que se pueden dibujar sin cumplir la condición y agregue $1$. El resultado no depende de la probabilidad.
:::

:::osservazione{#schemi-a-margine titolo="Bocetos para dibujar en el margen"}
Para cada tipo de pregunta, un boceto rápido le permite leer la respuesta.

- Para ordenar problemas, dibuje una línea vertical con los nombres en orden descendente. Mantenga comparaciones incompletas en ramas separadas.
- Para las personas en una línea, dibuje una fila de casillas numeradas. Para los rankings, escribe una columna de posiciones.
- Para los calendarios, escriba los siete días de semana en orden comenzando con el conocido, con restos de $0$ a $6$ debajo.
- Para las relaciones familiares, dibuja un árbol genealógico con los cónyuges en la misma línea y los hijos a continuación.

Un boceto también le permite comprobar una opción de respuesta sustituyéndola en la información dada y probando todas las condiciones del problema.
:::
