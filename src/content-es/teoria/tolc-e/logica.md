---
titolo: "Lógica"
sommario: "Enunciados, conectores lógicos y negaciones, implicaciones, silogismos y conjuntos, ordenaciones, declaraciones verdaderas y falsas, sucesiones, razonamiento numérico y lectura de tablas."
---

## Enunciados y conectores lógicos

:::definizione{#enunciati titolo="Enunciados y premisas"}
Un **enunciado** es una oración verdadera o falsa. «Turín está en el Piamonte» es un enunciado verdadero y «$9$ es un número par» es falso. Las preguntas y las órdenes no son enunciados porque no son verdaderas ni falsas. Los enunciados se denotan con las letras $p$, $q$ y $r$.

En un problema de lógica, los enunciados dados se llaman **premisas** y se suponen verdaderos incluso cuando describen situaciones inventadas. Una **conclusión** es válida si es verdadera en *todas* las situaciones en las que las premisas son verdaderas.

De la premisa «todos los clientes del banco tienen tarjeta de crédito» se deduce que Paolo, cliente del banco, tiene tarjeta de crédito. La premisa también permite que alguien tenga tarjeta de crédito sin ser cliente del banco. Por tanto, de ella no se deduce que «quien tiene tarjeta de crédito es cliente del banco».
:::

:::definizione{#connettivi titolo="Negación, conjunción y disyunción"}
Los **conectores lógicos** *no*, *y* y *o* permiten formar un nuevo enunciado a partir de uno o dos enunciados.

- La **negación** de $p$ se lee «no $p$» y se escribe $\lnot p$. Es verdadera cuando $p$ es falso y falsa cuando $p$ es verdadero.
- La **conjunción** de $p$ y $q$ se lee «$p$ y $q$» y se escribe $p \land q$. Solo es verdadera cuando $p$ y $q$ son verdaderos.
- La **disyunción** de $p$ y $q$ se lee «$p$ o $q$» y se escribe $p \lor q$. Es verdadera cuando *al menos uno* de los enunciados es verdadero, incluso cuando ambos son verdaderos.

La **tabla de verdad** enumera todos los casos posibles. V significa «verdadero» y F significa «falso».

| $p$ | $q$ | $p \land q$ | $p \lor q$ |
|:-:|:-:|:-:|:-:|
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

Si una convocatoria exige tener un título universitario *y* saber inglés, un titulado que no sepa inglés no cumple el requisito. Si exige tener un título *o* saber inglés, el mismo candidato sí lo cumple, al igual que quien reúne ambas condiciones.

Las expresiones «pero», «sin embargo» y «tanto … como» tienen el valor lógico de la conjunción. La frase «ni $p$ ni $q$» significa «no $p$ y no $q$».
:::

## Negaciones

:::definizione{#negazione titolo="Negación de un enunciado"}
La negación de un enunciado es verdadera cuando el enunciado es falso y falsa cuando el enunciado es verdadero. Por eso la negación de «el precio es mayor que $50$ euros» es «el precio es menor o igual que $50$ euros».

Decir que «el precio es inferior a $50$ euros» excluye el caso en que el precio es exactamente $50$ euros. En ese caso son falsos tanto este enunciado como el original, mientras que los valores de verdad de un enunciado y de su negación siempre son opuestos.

Al negar dos veces se recupera el enunciado original. «No es cierto que Sara no trabaje» significa «Sara trabaja».
:::

:::teorema{#leggi-di-de-morgan titolo="Leyes de De Morgan"}
Dos enunciados son **equivalentes** si tienen el mismo valor de verdad en todos los casos. Las leyes de De Morgan permiten negar una conjunción o una disyunción.

- «No ($p$ y $q$)» equivale a «no $p$ *o* no $q$».
- «No ($p$ o $q$)» equivale a «no $p$ *y* no $q$».

La conjunción «$p$ y $q$» es falsa cuando al menos uno de los dos enunciados es falso, tal como expresa «no $p$ o no $q$». La disyunción «$p$ o $q$» solo es falsa cuando ambos enunciados son falsos, es decir, cuando se cumple «no $p$ y no $q$». Por tanto, al negar se cambia «y» por «o» y «o» por «y».

La negación de «Luca estudia y trabaja» es «Luca no estudia o no trabaja». La negación de «el tren se retrasa o se cancela» es «el tren no se retrasa y no se cancela».
:::

:::definizione{#quantificatori titolo="Cuantificadores"}
Los **cuantificadores** indican a cuántos elementos de un grupo se refiere una propiedad.

- «Todos», «cada uno» y «cualquiera» atribuyen la propiedad a todos los elementos, sin excepción. «Ninguno» la niega para todos ellos.
- «Existe», «al menos uno» y «algunos» afirman que uno o más elementos cumplen la propiedad.

En lógica, «algunos» significa «al menos uno» y no excluye la posibilidad de que sean todos. Si los $20$ empleados de una oficina hablan inglés, es cierto que «algunos empleados de la oficina hablan inglés».

Un enunciado con «todos» es falso si algún elemento no cumple la propiedad. Ese elemento se llama **contraejemplo**. El enunciado «todos los números impares son primos» es falso porque $9$ es impar y $9 = 3 \cdot 3$.
:::

:::teorema{#negazione-quantificatori titolo="Negación de enunciados con cuantificadores"}
Para negar el enunciado, se cambia «todos» por «al menos uno» o «al menos uno» por «todos» y se niega la propiedad.

| Enunciado | Negación |
|---|---|
| Todos los $A$ son $B$ | Al menos un $A$ no es $B$ |
| Al menos un $A$ es $B$ | Ningún $A$ es $B$ |
| Ningún $A$ es $B$ | Al menos un $A$ es $B$ |
| Al menos un $A$ no es $B$ | Todos los $A$ son $B$ |

Basta que una tienda del centro esté cerrada para que sea falso que «todas las tiendas del centro están abiertas». Por tanto, la negación es «al menos una tienda del centro está cerrada».
:::

:::attenzione
«Nadie ha aprobado el examen» no es la negación de «todos los estudiantes han aprobado el examen». En una clase de $30$ estudiantes en la que $12$ aprobaron, ambas frases son falsas, mientras que la negación de una frase falsa es verdadera. La negación correcta es «al menos un estudiante no ha aprobado el examen».
:::

## Implicación y condiciones

:::definizione{#implicazione titolo="Implicación"}
La **implicación** es el enunciado «si $p$, entonces $q$», que se escribe $p \Rightarrow q$. El enunciado $p$ se llama **hipótesis** y el enunciado $q$ se llama **tesis**. La implicación solo es falsa cuando la hipótesis es verdadera y la tesis es falsa.

| $p$ | $q$ | $p \Rightarrow q$ |
|:-:|:-:|:-:|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Una tienda promete a Anna que si gasta más de $80$ euros, el envío será gratuito. Solo incumple la promesa si Anna gasta más de $80$ euros y tiene que pagar el envío. Para un gasto de $60$ euros, la promesa no impone ninguna condición y se cumple tanto si el envío es de pago como si es gratuito.

La negación de «si $p$, entonces $q$» es «$p$ y no $q$». La negación de la promesa de la tienda es «el gasto supera los $80$ euros y el envío no es gratuito».
:::

:::teorema{#contronominale titolo="Contrarrecíproca, recíproca e inversa"}
A partir de «si $p$, entonces $q$» se pueden formular otras tres implicaciones.

| Nombre | Enunciado | ¿Equivale a «si $p$, entonces $q$»? |
|---|---|:-:|
| Contrarrecíproca | si no $q$, entonces no $p$ | sí |
| Recíproca | si $q$, entonces $p$ | no |
| Inversa | si no $p$, entonces no $q$ | no |

La **contrarrecíproca** equivale a la implicación original porque ambas son falsas en el mismo caso, cuando $p$ es verdadero y $q$ es falso.

La implicación «si un número termina en $0$, es divisible por $5$» es verdadera. También lo es su contrarrecíproca, «si un número no es divisible por $5$, no termina en $0$». La recíproca, «si un número es divisible por $5$, termina en $0$», es falsa porque $15$ es divisible por $5$ y termina en $5$. El mismo número $15$ refuta la inversa, «si un número no termina en $0$, no es divisible por $5$».
:::

:::definizione{#condizione-necessaria-sufficiente titolo="Condición suficiente y condición necesaria"}
Cuando «si $p$, entonces $q$» es verdadera, se dice que $p$ es **condición suficiente** para $q$ y que $q$ es **condición necesaria** para $p$. *Suficiente* significa que $p$ garantiza $q$. *Necesaria* significa que sin $q$ no puede darse $p$, como afirma la contrarrecíproca.

Las tres frases siguientes son equivalentes a «si $p$, entonces $q$».

- $p$ es suficiente para $q$.
- $q$ es necesaria para $p$.
- $p$ solo si $q$.

Nacer en Nápoles es suficiente para haber nacido en Italia, pero no es necesario, pues quien nace en Bari también nace en Italia. La regla «para participar en el concurso es necesario tener un título universitario» equivale a «si alguien participa en el concurso, tiene un título universitario». No se deduce que todos los titulados puedan participar, ya que puede haber otros requisitos.

El enunciado «$p$ si y solo si $q$», que se escribe $p \Leftrightarrow q$, afirma a la vez «si $p$, entonces $q$» y «si $q$, entonces $p$». Cada condición es **necesaria y suficiente** para la otra. Por ejemplo, un número entero es par si y solo si es divisible por $2$.
:::

:::teorema{#deduzioni titolo="Deducciones válidas e inválidas"}
Una **deducción** se obtiene a partir de dos o más premisas. Si la primera premisa es «si $p$, entonces $q$», hay cuatro posibilidades para la segunda.

| Segunda premisa | ¿Qué se deduce? |
|---|---|
| $p$ es verdadero | $q$ es verdadero |
| $q$ es falso | $p$ es falso |
| $q$ es verdadero | No se deduce nada sobre $p$ |
| $p$ es falso | No se deduce nada sobre $q$ |

En la segunda fila se aplica la contrarrecíproca. En las dos últimas, el otro enunciado puede ser verdadero o falso sin que se contradigan las premisas. Por eso no se puede deducir su valor de verdad.

La premisa es «si una empresa cotiza en bolsa, publica su balance». Alfa cotiza en bolsa, por lo que publica su balance. Beta no publica su balance, por lo que no cotiza en bolsa. Gamma publica su balance, pero de las premisas no se deduce si cotiza en bolsa. Delta no cotiza en bolsa y de las premisas no se deduce si publica su balance.

Dos implicaciones pueden encadenarse. De «si llueve, el partido se aplaza» y «si el partido se aplaza, se reembolsan las entradas» se deduce «si llueve, se reembolsan las entradas».
:::

## Silogismos y conjuntos

:::definizione{#insiemi-e-quantificatori titolo="Cuantificadores y diagramas de Venn"}
Un **conjunto** es una colección de objetos, llamados **elementos**, definida por una propiedad, como el conjunto de estudiantes de un curso o el de las personas que hablan inglés. En un **diagrama de Venn**, cada conjunto se representa mediante una región cerrada del plano y sus elementos mediante puntos de su interior. Los enunciados con cuantificadores se corresponden con tres diagramas.

- «Todos los $A$ son $B$» significa que la región de $A$ está contenida en la de $B$.
- «Ningún $A$ es $B$» significa que las dos regiones no tienen puntos en común.
- «Algunos $A$ son $B$» significa que la intersección de las dos regiones contiene al menos un elemento.
:::

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Todos los $A$ son $B$. El conjunto $A$ está contenido en el conjunto $B$"}

::venn{tipo="disgiunti" nomi="A,B" titolo="Ningún $A$ es $B$. Los dos conjuntos no tienen elementos en común"}

::venn{zone="ab" nomi="A,B" elementi="ab:x" titolo="Algunos $A$ son $B$. La intersección contiene al menos un elemento $x$"}

:::teorema{#sillogismi titolo="Silogismos"}
Un **silogismo** es una deducción con dos premisas y una conclusión en la que intervienen tres conjuntos. Uno de ellos, el **término medio**, aparece en ambas premisas y no figura en la conclusión. Con $B$ como término medio, los siguientes esquemas son válidos.

| Primera premisa | Segunda premisa | Conclusión |
|---|---|---|
| Todos los $A$ son $B$ | Todos los $B$ son $C$ | Todos los $A$ son $C$ |
| Todos los $A$ son $B$ | Ningún $B$ es $C$ | Ningún $A$ es $C$ |
| Algunos $A$ son $B$ | Todos los $B$ son $C$ | Algunos $A$ son $C$ |
| Algunos $A$ son $B$ | Ningún $B$ es $C$ | Algunos $A$ no son $C$ |

Cada esquema puede comprobarse con un dibujo. En el primero, la región de $A$ está contenida en la de $B$ y esta a su vez en la de $C$, por lo que la región de $A$ está contenida en la de $C$. De «todos los contables son titulados universitarios» y «todos los titulados universitarios hicieron el examen final de bachillerato» se deduce que «todos los contables hicieron el examen final de bachillerato».
:::

:::attenzione
De «todos los $A$ son $B$» y «algunos $B$ son $C$» no se deduce que «algunos $A$ son $C$». Todos los gatos son mamíferos y algunos mamíferos son perros, pero ningún gato es un perro. Las premisas dicen que parte de $B$ está en $C$ y esa parte podría quedar fuera de $A$.
:::

:::teorema{#conteggi-con-insiemi titolo="Recuentos con dos conjuntos"}
La **unión** $A \cup B$ contiene los elementos que pertenecen a $A$ o a $B$. La **intersección** $A \cap B$ contiene los elementos que pertenecen a $A$ y a $B$ a la vez. Si $n(A)$ denota el número de elementos de $A$, se cumple que
$$
n(A \cup B) = n(A) + n(B) - n(A \cap B).
$$
En la suma $n(A) + n(B)$ los elementos comunes se cuentan dos veces, por lo que se restan una vez.

En un grupo de $40$ estudiantes, $25$ hablan inglés, $18$ hablan francés y $8$ hablan ambos idiomas. Los estudiantes que hablan al menos una de las dos lenguas son $25 + 18 - 8 = 35$, por lo que los que no hablan ninguna de ellas son $40 - 35 = 5$. Los estudiantes que hablan sólo inglés son $25 - 8 = 17$ y los que hablan sólo francés son $18 - 8 = 10$.
:::

::venn{zone="ab" nomi="I,F" universo=1 elementi="a:17;ab:8;b:10;u:5" titolo="El conjunto $U$ de $40$ estudiantes incluye el conjunto $I$ de quienes hablan inglés y el conjunto $F$ de quienes hablan francés. Hay $17$ estudiantes que solo hablan inglés, $8$ que hablan ambos idiomas, $10$ que solo hablan francés y $5$ que no hablan ninguno de los dos"}

## Ordenaciones, disposiciones y declaraciones

:::definizione{#relazioni-ordine titolo="Ordenaciones"}
Las relaciones «es más alto que», «cuesta más que» y «llega antes que» tienen la propiedad **transitiva**. Si $a$ precede a $b$ y $b$ precede a $c$, entonces $a$ precede a $c$. Esta propiedad permite reunir los datos en una cadena.

Supongamos que Anna gana más que Bruno, Carla gana menos que Bruno y Darío gana más que Anna. Usamos sus iniciales y escribimos $A > B$ para indicar que Anna gana más que Bruno. Los tres datos son $A > B$, $B > C$ y $D > A$, así que la cadena es
$$
D > A > B > C.
$$
Darío tiene el salario más alto y Carla el más bajo.

Los datos no siempre determinan un orden completo. Si añadimos que Elena gana más que Carla, Elena puede ocupar cualquier posición antes de Carla. No podemos saber si gana más o menos que Anna.
:::

:::definizione{#disposizioni-con-vincoli titolo="Disposiciones con restricciones"}
En un problema de **disposición**, las personas o los objetos ocupan posiciones numeradas, como los asientos de una fila, los días de la semana o las plantas de un edificio. El enunciado da **restricciones** que debe cumplir la disposición. Se empieza por la que deja menos posibilidades y se examinan los casos uno a uno. Se descartan los que incumplan alguna restricción.

Aldo, Bea, Ciro y Dina se sientan en fila en los asientos $1$, $2$, $3$ y $4$, numerados de izquierda a derecha. Bea se sienta en el lugar inmediatamente a la derecha de Aldo. Ciro no se sienta en un extremo. Dina se sienta a la izquierda de Aldo.

La pareja formada por Aldo y Bea ocupa los asientos $1$ y $2$, o $2$ y $3$, o $3$ y $4$. Dina se sienta a la izquierda de Aldo, así que Aldo no ocupa el lugar $1$. Si la pareja ocupa los asientos $2$ y $3$, para Ciro sólo quedan los asientos $1$ y $4$, que son los extremos. La pareja ocupa los asientos $3$ y $4$, Ciro se sienta en el lugar $2$ y Dina en el lugar $1$.

| Lugar | $1$ | $2$ | $3$ | $4$ |
|---|:-:|:-:|:-:|:-:|
| Persona | Dina | Ciro | Aldo | Bea |
:::

:::definizione{#vero-e-falso titolo="Declaraciones verdaderas y falsas"}
En estos problemas cada personaje hace una declaración y se indica cuántas son verdaderas. Se examina cada hipótesis, se cuentan las declaraciones verdaderas y se descarta la hipótesis si la cifra no coincide con la indicada. También se descarta si conduce a una **contradicción**, es decir, a dos afirmaciones que no pueden ser verdaderas a la vez.

Una de estas tres personas rompió un jarrón y solo una de sus declaraciones es verdadera. Ivo afirma «Fue Lea». Lea dice «Yo no fui». Max dice «Yo no fui».

| Posible culpable | Ivo | Lea | Max | Declaraciones verdaderas |
|---|:-:|:-:|:-:|:-:|
| Ivo | F | V | V | $2$ |
| Lea | V | F | V | $2$ |
| Max | F | V | F | $1$ |

Solo la hipótesis «fue Max» da lugar a una única declaración verdadera. Por tanto, Max rompió el jarrón.

La declaración de Ivo es la negación de la de Lea. Por tanto, una es verdadera y la otra falsa. Como solo hay una declaración verdadera, la de Max debe ser falsa. Así se llega a la misma conclusión sin usar la tabla.
:::

## Sucesiones de números y de letras

:::definizione{#successioni-numeriche titolo="Sucesiones numéricas"}
Una **sucesión** es una lista ordenada de números, llamados términos, que se obtiene siguiendo una regla. Se pide hallar el término siguiente o el que falta. Para descubrir la regla, se calculan las diferencias entre términos consecutivos y, si no aparece un patrón, los cocientes.

| Regla | Sucesión | Término siguiente |
|---|---|:-:|
| Siempre se añade $7$ | $4,\ 11,\ 18,\ 25$ | $32$ |
| Siempre se multiplica por $2$ | $3,\ 6,\ 12,\ 24$ | $48$ |
| Las diferencias aumentan en $1$ | $2,\ 3,\ 5,\ 8,\ 12$ | $17$ |
| Cada término es la suma de los dos anteriores | $1,\ 3,\ 4,\ 7,\ 11$ | $18$ |
| Las operaciones $\cdot\, 3$ y $-2$ se alternan | $2,\ 6,\ 4,\ 12,\ 10,\ 30$ | $28$ |
| Se alternan dos sucesiones | $5,\ 20,\ 7,\ 18,\ 9,\ 16$ | $11$ |

En la última fila, los términos de las posiciones impares $5$, $7$, $9$ aumentan en $2$ y los de las posiciones pares $20$, $18$, $16$ disminuyen en $2$. El término buscado ocupa una posición impar y vale $9 + 2 = 11$.
:::

:::definizione{#successioni-di-lettere titolo="Sucesiones de letras"}
Para convertir una sucesión de letras en una sucesión numérica, se sustituye cada letra por su posición en el alfabeto indicado en la pregunta. El alfabeto italiano tiene $21$ letras.

| Letras | Posiciones |
|---|:-:|
| A, B, C, D, E, F, G | De $1$ a $7$ |
| H, I, L, M, N, O, P | De $8$ a $14$ |
| Q, R, S, T, U, V, Z | De $15$ a $21$ |

La sucesión B, E, H, M corresponde a los números $2$, $5$, $8$, $11$, que aumentan en $3$. El siguiente número es $14$, por lo que la siguiente letra es P.
:::

## Razonamiento numérico

:::teorema{#problemi-di-eta titolo="Problemas de edades"}
En los problemas de edades, una letra representa una edad actual y las demás edades se expresan en función de ella. Al cabo de $k$ años cada persona tendrá $k$ años más. Por eso la diferencia de edades se mantiene constante.

Hoy un padre tiene el triple de la edad de su hijo y dentro de $12$ años tendrá el doble. Si $x$ es la edad actual del hijo, el padre tiene $3x$ años. Dentro de $12$ años tendrán $x + 12$ y $3x + 12$ años, por lo que
$$
\begin{aligned}
3x + 12 &= 2(x + 12)\\[6pt]
3x + 12 &= 2x + 24\\[6pt]
x &= 12.
\end{aligned}
$$
El hijo tiene $12$ años y su padre tiene $36$. Dentro de $12$ años tendrán $24$ y $48$ años, y $48$ es el doble de $24$.
:::

:::teorema{#tempi-e-lavori titolo="Problemas de tiempo y trabajo"}
Si una persona termina un trabajo en $t$ horas, en una hora realiza la fracción $\dfrac{1}{t}$ del trabajo. Cuando dos personas trabajan juntas se suman las fracciones que realiza cada una en una hora.

Un empleado puede archivar todos los expedientes en $6$ horas y su compañero en $3$ horas. En una hora, entre ambos archivan
$$
\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}
$$
del total de expedientes, por lo que terminan en $2$ horas. Juntos tardan menos que cualquiera de los dos por separado, ya que cada uno realiza solo una parte del trabajo.
:::

:::teorema{#resti-e-cicli titolo="Restos y fenómenos periódicos"}
Al dividir un número natural $a$ entre un número natural $b$ distinto de cero se obtiene un cociente $q$ y un **resto** $r$ menor que $b$, con $a = b \cdot q + r$. Al dividir $100$ entre $7$ se obtiene cociente $14$ y resto $2$, porque $100 = 7 \cdot 14 + 2$.

El resto permite situarse dentro de un ciclo que se repite. Los días de la semana se repiten cada $7$ días. Tras un múltiplo de $7$ días volvemos al mismo día de la semana. Si hoy es martes, dentro de $100$ días habrán pasado $14$ semanas completas y $2$ días más, así que será jueves.
:::

:::teorema{#conteggi titolo="Recuentos"}
En las preguntas de recuento se encuentran dos esquemas.

- **Objetos y intervalos.** A lo largo de una línea con dos extremos, $n$ objetos en fila están separados por $n - 1$ intervalos. En una avenida de $120\,\mathrm{m}$ con un árbol cada $10\,\mathrm{m}$, incluyendo los dos extremos, los intervalos son $\dfrac{120}{10} = 12$ y los árboles son $13$.
- **Parejas.** En un grupo de $n$ personas se pueden formar $\dfrac{n(n-1)}{2}$ parejas. Cada una de las $n$ personas se puede emparejar con cada una de las otras $n - 1$, pero así se cuenta dos veces cada pareja. Si $6$ personas se dan la mano una sola vez por pareja, el número de apretones de manos es $\dfrac{6 \cdot 5}{2} = 15$.
:::

:::definizione{#media titolo="Media aritmética"}
La **media aritmética** de varios números es su suma dividida entre la cantidad de números. Por tanto, la suma es igual a la media multiplicada por la cantidad de números.

Un estudiante tiene una nota media de $25$ en $4$ exámenes, así que sus notas suman $4 \cdot 25 = 100$. Si en el quinto examen obtiene $30$, la nueva media es
$$
\frac{100 + 30}{5} = 26.
$$
:::

## Lectura de tablas y datos

:::definizione{#tabelle titolo="Lectura de una tabla"}
En una tabla, cada dato se encuentra en el cruce de una fila y una columna. Las cabeceras dicen lo que representa el dato y en qué unidad de medida se expresa. El siguiente cuadro muestra los ingresos de tres tiendas en dos años consecutivos, en miles de euros.

| Tienda | Primer año | Segundo año |
|---|:-:|:-:|
| Centro | $200$ | $230$ |
| Puerto | $120$ | $150$ |
| Estación | $80$ | $70$ |
| Total | $400$ | $450$ |

De un cuadro se obtienen tres tipos de información.

- La **diferencia** entre dos datos. Los ingresos de la tienda Centro aumentan en $230 - 200 = 30$ mil euros y los de la tienda Puerto también aumentan en $30$ mil euros.
- La **variación porcentual** es el cociente entre la diferencia y el valor inicial. Para la tienda Centro es $\dfrac{30}{200} = 15\%$ y para la tienda Puerto es $\dfrac{30}{120} = 25\%$. El mismo aumento en euros da porcentajes distintos si los valores iniciales son diferentes.
- La **proporción** que representa una parte del total. En el segundo año, la tienda Puerto aporta $\dfrac{150}{450} = \dfrac{1}{3}$ de los ingresos totales, es decir, aproximadamente $33{,}3\%$.

Para calcular los porcentajes, véase el capítulo sobre números y porcentajes.
:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione
La sección de lógica del TOLC-E consta de $13$ preguntas en $30$ minutos, algo más de dos minutos por pregunta. Cada pregunta ofrece cinco opciones, de las que solo una es correcta. Un acierto suma $1$ punto. Dejar una pregunta en blanco vale $0$ puntos y un error resta $0{,}25$ puntos.
:::

:::esempio{titolo="Negación en dos pasos"}
Para negar una frase con un cuantificador y un conector, se cambia el cuantificador y se niega el resto mediante las leyes de De Morgan. De «todos los socios pagaron la cuota y firmaron el formulario» se obtiene «al menos un socio no pagó la cuota o no firmó el formulario».
:::

:::esempio{titolo="Representación de las premisas con flechas"}
Una flecha entre letras permite visualizar cada implicación y su contrarrecíproca. Si $P$ representa «sube el precio», $V$ «bajan las ventas» y $R$ «se reduce la producción», las premisas «si sube el precio, bajan las ventas» y «si bajan las ventas, se reduce la producción» se escriben $P \Rightarrow V \Rightarrow R$. Si la producción no se ha reducido, al aplicar las contrarrecíprocas en orden inverso deducimos primero que las ventas no han bajado y después que el precio no ha subido.
:::

:::esempio{titolo="Uso de un contraejemplo para descartar una respuesta"}
Una conclusión solo es válida si es verdadera en todas las situaciones compatibles con las premisas. Para descartarla basta un caso en que las premisas sean verdaderas y la conclusión falsa. Ante «todos los directivos hablan inglés», basta imaginar a un empleado que hable inglés sin ser directivo para descartar «todo el que habla inglés es directivo».
:::

:::esempio{titolo="Comprobación de las respuestas por sustitución"}
En problemas de edades, restos o disposiciones se puede comprobar cada opción directamente en el enunciado. Ante la pregunta «¿qué número, al dividirlo entre $7$, da resto $3$?», se comprueba la respuesta $45$ mediante $45 = 7 \cdot 6 + 3$.
:::

:::esempio{titolo="Declaraciones contradictorias"}
Si la declaración de una persona es la negación de la de otra, una de las dos es verdadera y la otra falsa. Si solo hay una declaración falsa, debe ser una de estas dos y todas las demás son verdaderas.
:::
