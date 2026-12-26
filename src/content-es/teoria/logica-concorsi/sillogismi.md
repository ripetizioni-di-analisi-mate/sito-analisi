---
titolo: "Silogismos y cuantificadores"
sommario: "Cómo leer y negar enunciados con «todos», «ninguno» y «algunos», qué pares de enunciados pueden ser verdaderos o falsos a la vez y cómo usar diagramas de Venn para decidir si una conclusión se deduce necesariamente de las premisas."
---

## Cuantificadores

:::definizione{#quantificatori titolo="Cuantificadores universales y existenciales"}
Muchas preguntas de prueba se refieren a una **categoría** de personas o cosas (solicitantes, oficinas, trenes) y dicen cuántos de sus miembros tienen una propiedad en particular. Las palabras que indican esta cantidad se llaman **cuantificadores**.

- El **cuantificador universal** se aplica a *todos* los miembros de la categoría. Se expresa por "todos", "todos" o "cualquiera", y en declaraciones negativas por "no" o "ninguno"
- El **cuantificador existencial** se aplica a *al menos un* miembro de la categoría. Se expresa por "algunos", "cierto", "al menos uno", "existe" o "existe"

La afirmación "Cada contador de servicio está abierto" es universal, y, por tanto, un único contador cerrado lo hace falso. La afirmación "Hay un contador de servicio abierto" es existencial, y, por tanto, un solo contador abierto lo hace cierto.
:::

:::osservazione{#alcuni-in-senso-logico titolo="«Algunos» significa «al menos uno»"}
En lógica, "algunos" significa *al menos uno, posiblemente todos*. La afirmación "Algunos empleados hablan inglés" es cierta si solo un empleado habla inglés, y también es cierto si todos lo hacen. En el habla cotidiana, alguien que dice "algunos" a menudo significa "algunos hacen y otros no". En las preguntas de prueba, la declaración no transmite esta información adicional. Por tanto, "Al menos un empleado habla inglés" sigue de "Algunos empleados hablan inglés", mientras que "Algunos empleados no hablan inglés" no lo hace.
:::

:::osservazione{#categorie-non-vuote titolo="Categorías con al menos un miembro"}
La plaza tradicional de oposición supone que la categoría de sujeto tiene al menos un miembro. En las preguntas que permiten categorías vacías, nombrar una categoría no establece que tiene un miembro. Por ejemplo, "Algunos oficiales del turno de noche tienen una licencia de conducir" sigue de "Todos los oficiales del turno de noche tienen una licencia de conducir" si al menos un oficial trabaja ese turno. La pregunta puede indicar la información requerida explícitamente, por ejemplo, diciendo "Hay $12$ libros en el estante"
:::

## Las cuatro formas

:::definizione{#forma-universale-affermativa titolo="Todos los A son B"}
La declaración "Los $A$ son $B$" dice que cada miembro de la categoría $A$ también pertenece a la categoría $B$. En un diagrama de Venn, el círculo para $A$ se encuentra dentro del círculo para $B$. La declaración no dice nada sobre los miembros de $B$ fuera de $A$, y, por tanto, "Todos los miembros de los Carabinieri han pasado un examen médico" no implica que todos los que han pasado un examen médico sean miembros de los Carabinieri.

::venn{tipo="incluso" zone="a,ab" nomi="B,A" titolo="Todos los $A$ son $B$. Las regiones coloreadas pueden contener miembros, y no hay parte de $A$ fuera de $B$"}

:::

:::definizione{#forma-universale-negativa titolo="Ningún A es B"}
La declaración "No $A$ es $B$" dice que ningún miembro pertenece a ambas categorías. Los dos círculos están separados. La declaración funciona en cualquier dirección, y, por tanto, "Ningún médico en el departamento es residente" y "Ningún residente es médico en el departamento" dicen lo mismo.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" titolo="Ningún $A$ es $B$. Las dos categorías no tienen elementos en común"}

:::

:::definizione{#forma-particolare-affermativa titolo="Algunos A son B"}
La declaración "Unos $A$ son $B$" dice que al menos un miembro pertenece a $A$ y $B$. En el diagrama, el símbolo $\times$ marca el solapamiento, que debe contener al menos un miembro. Las otras regiones pueden estar vacías o no vacías. Esta declaración también funciona en cualquier dirección, y, por tanto, "Algunos turistas son franceses" es equivalente a "Algunos franceses son turistas", porque ambos afirman la existencia de un turista francés.

::venn{zone="a,ab,b" nomi="A,B" elementi="ab:×" titolo="Algunos $A$ son $B$. El símbolo $\times$ indica que el solapamiento contiene al menos un miembro."}

:::

:::definizione{#forma-particolare-negativa titolo="Algunos A no son B"}
La declaración "Unos $A$ no son $B$" dice que al menos un miembro de $A$ está fuera de $B$. El símbolo $\times$ va en la parte de $A$ fuera de $B$. A diferencia de "No $A$ es $B$" y "Algunos $A$ son $B$", esta afirmación no se puede revertir. "Algunos graduados no son gerentes" puede ser cierto en una oficina donde todos los gerentes son graduados, y, por tanto, no implica "Algunos gerentes no son graduados"

::venn{zone="a,ab,b" nomi="A,B" elementi="a:×" titolo="Algunos $A$ no son $B$. Al menos un miembro de $A$ se encuentra fuera de $B$"}

:::

:::osservazione{#frasi-equivalenti titolo="Enunciados equivalentes en preguntas de test"}
Dos enunciados son **equivalentes** si son verdaderos exactamente en las mismas situaciones. Los avisos de exámenes y las preguntas de exámenes usan muchas expresiones diferentes para los cuatro formularios.

| formulación de la pregunta | forma |
| --- | --- |
| Todo $A$ es $B$ / Quien es $A$ es $B$ / Solo los $B$ son $A$ | Todos los $A$ son $B$ |
| Ningún $A$ es $B$ / Ningún $B$ es $A$ / No existe ningún $A$ que sea $B$ | Ningún $A$ es $B$ |
| Al menos un $A$ es $B$ / Existe un $A$ que es $B$ / Algunos $B$ son $A$ | Algunos $A$ son $B$ |
| No todos los $A$ son $B$ / Al menos un $A$ no es $B$ | Algunos $A$ no son $B$ |

La declaración "Solo los empleados con cinco años de servicio pueden solicitar una transferencia" significa que cualquier persona elegible para solicitar una transferencia debe ser un empleado con cinco años de servicio. Por tanto, es equivalente a "Todo aquel que puede solicitar una transferencia es un empleado con cinco años de servicio". La dirección de la implicación con "solo" se cubre en detalle en el tema sobre las condiciones necesarias y suficientes.
:::

## Negación de enunciados cuantificados

:::teorema{#negazione-quantificatori titolo="Negaciones de las cuatro formas"}
La **negación** de una declaración es verdadera exactamente cuando la declaración original es falsa. Las cuatro formas tienen las siguientes negaciones.

| enunciado | negación |
| --- | --- |
| Todos los $A$ son $B$ | Algunos $A$ no son $B$ (al menos un $A$ no es $B$) |
| Algunos $A$ no son $B$ | Todos los $A$ son $B$ |
| Ningún $A$ es $B$ | Algunos $A$ son $B$ (al menos un $A$ es $B$) |
| Algunos $A$ son $B$ | Ningún $A$ es $B$ |

La regla se mantiene porque una declaración universal es falsa tan pronto como hay un solo miembro para el que falla. Un solo contador cerrado hace que "Todos los contadores de servicio estén abiertos" sea falso, y, por tanto, la negación es "Al menos un contador de servicio no está abierto". Del mismo modo, "Ningún solicitante llegó tarde" es falso tan pronto como un solicitante ha llegado tarde.
:::

:::attenzione
La negación de "Todos los $A$ son $B$" *no* es "No $A$ es $B$". En una oficina con $10$ empleados, $7$ de los cuales son graduados, "Todos los empleados son graduados" es falso y "Ningún empleado es un graduado" también es falso. Dos afirmaciones que son falsas no pueden ser negaciones de la otra, y, por tanto, "Ningún empleado es un graduado" no es la negación requerida. La negación correcta es "Al menos un empleado no es un graduado", lo cual es cierto en esa oficina.
:::

:::esempio{titolo="Negar una propiedad compuesta"}
La declaración "Cada solicitante admitido pasó tanto la prueba escrita como la oral" es universal, y, por tanto, su negación dice que hay un solicitante admitido que *no* pasó ambas pruebas. Por las leyes de De Morgan, cubiertas en el tema sobre los conectivos, "no (escrito y oral)" es equivalente a "no escrito o no oral", con "o" inclusivo. La negación es por tanto "Al menos un solicitante admitido no pasó la prueba escrita o no pasó la prueba oral"
:::

## El cuadro de oposición

:::definizione{#quadrato-logico titolo="Contradictorios, contrarios y subcontrarios"}
El **cuadro de oposición** clasifica pares de enunciados de las cuatro formas con los mismos $A$ y $B$ según puedan ser ambos verdaderos o ambos falsos. Las tablas para el cuadrado suponen que la categoría $A$ objeto tiene al menos un miembro.

- Dos enunciados son **contradictorios** si no pueden ser ambos verdaderos ni ambos falsos, es decir, si uno es la negación del otro.
- Dos enunciados son **contrarios** si no pueden ser ambos verdaderos, pero sí ambos falsos.
- Dos enunciados son **subcontrarios** si pueden ser ambos verdaderos, pero no ambos falsos.

| par | relación | ambas verdaderas | ambas falsas |
| --- | --- | --- | --- |
| Todos los $A$ son $B$ / Algunos $A$ no son $B$ | contradictorias | no | no |
| Ningún $A$ es $B$ / Algunos $A$ son $B$ | contradictorias | no | no |
| Todos los $A$ son $B$ / Ningún $A$ es $B$ | contrarias | no | sí |
| Algunos $A$ son $B$ / Algunos $A$ no son $B$ | subcontrarias | sí | no |

Las afirmaciones "Todos los trenes están a tiempo" y "Ningún tren está a tiempo" son contrarias porque ambos son falsos en un día en que algunos trenes están a tiempo y otros no. Las afirmaciones "Algunos trenes están a tiempo" y "Algunos trenes no están a tiempo" son subcontrarias porque ambos son verdaderos en un día en que algunos trenes están a tiempo y otros no, y no pueden ser falsos, porque cada tren está o no está a tiempo.
:::

:::teorema{#vero-e-falso-nel-quadrato titolo="¿Qué sucede cuando una de las cuatro formas es verdadera o falsa?"}
Cuando se sabe que una de las cuatro formas es verdadera o falsa, la tabla da los valores de verdad de las otras tres. El símbolo ? significa que el valor de verdad es indeterminado.

| enunciado dado | Todos los $A$ son $B$ | Ningún $A$ es $B$ | Algunos $A$ son $B$ | Algunos $A$ no son $B$ |
| --- | --- | --- | --- | --- |
| «Todos los $A$ son $B$» es verdadero | V | F | V | F |
| «Todos los $A$ son $B$» es falso | F | ? | ? | V |
| «Ningún $A$ es $B$» es verdadero | F | V | F | V |
| «Ningún $A$ es $B$» es falso | ? | F | V | ? |
| «Algunos $A$ son $B$» es verdadero | ? | F | V | ? |
| «Algunos $A$ son $B$» es falso | F | V | F | V |
| «Algunos $A$ no son $B$» es verdadero | F | ? | ? | V |
| «Algunos $A$ no son $B$» es falso | V | F | V | F |

Cada fila se sigue de las relaciones en el cuadrado de oposición y la convención que $A$ tiene al menos un miembro. Por ejemplo, si "Todos los $A$ son $B$" es verdadero, cada miembro de $A$ también pertenece a $B$. Dado que $A$ tiene al menos un miembro, "Algunos $A$ son $B$" es cierto. "Algunos $A$ son $B$" se denomina el **subalterno** de "Todos $A$ son $B$".Si, en cambio, "Algunos $A$ son $B$" es verdadero, los otros miembros de $A$ pueden estar dentro o fuera $B$, por lo que la primera y última celdas en esa fila contienen ?.
:::

## El silogismo

:::definizione{#sillogismo titolo="Silogismo"}
Un **silogismo** es un argumento que consiste en dos afirmaciones cuantificadas llamadas **premisas** y una tercera declaración llamada **conclusión**. Las premisas comparten una categoría, el **término medio**, que no aparece en la conclusión. En el silogismo

- Todos los inspectores son funcionarios;
- todos los funcionarios han aprobado un examen competitivo;
- Por tanto, todos los inspectores han aprobado un examen competitivo,

El término medio es "funcionarios", y la conclusión vincula las dos categorías restantes, "inspectores" y "personas que han aprobado un examen competitivo"
:::

:::definizione{#sillogismo-valido titolo="Silogismo válido"}
Un silogismo es **válido** si su conclusión es verdadera en *cada* situación en la que las premisas son verdaderas. Así, en un silogismo válido no hay situación con premisas verdaderas y una conclusión falsa. Un silogismo inválido admite al menos una de esas situaciones, llamada **contraejemplo**.

Las preguntas de prueba se preguntan qué conclusión "se sigue necesariamente" de las premisas, en otras palabras, qué conclusión hace válido el silogismo. La verdad del mundo real de las premisas es irrelevante porque las aceptamos como verdaderas y comprobamos solo lo que sigue. El silogismo "Todos los gatos pueden nadar; Fufi es un gato; por tanto, Fufi puede nadar" es válido incluso si la primera premisa es falsa.
:::

## Silogismos válidos

:::teorema{#schemi-validi titolo="Formas válidas comunes"}
Los siguientes silogismos son válidos para cualquier elección de las categorías $A$, $B$ y $C$. El término medio es $B$.

| primera premisa | segunda premisa | conclusión |
| --- | --- | --- |
| Todos los $A$ son $B$ | Todos los $B$ son $C$ | Todos los $A$ son $C$ |
| Todos los $A$ son $B$ | Ningún $B$ es $C$ | Ningún $A$ es $C$ |
| Algunos $A$ son $B$ | Todos los $B$ son $C$ | Algunos $A$ son $C$ |
| Algunos $A$ son $B$ | Ningún $B$ es $C$ | Algunos $A$ no son $C$ |
| Todos los $B$ son $A$ | Algunos $B$ son $C$ | Algunos $A$ son $C$ |

La primera forma es válida porque si el círculo para $A$ se encuentra dentro del círculo para $B$ y el círculo para $B$ se encuentra dentro del círculo para $C$, entonces el círculo para $A$ se encuentra dentro del círculo para $C$. La segunda es válida porque $A$ se encuentra dentro de $B$ y $B$ no tiene elementos en común con $C$, y, por tanto, $A$ tampoco tiene elementos en común con $C$. En las tres últimas formas, considerar el elemento cuya existencia garantiza la premisa que contiene «algún». Las premisas indican a qué categorías pertenece.

::venn{tipo="tre" zone="abc,bc,c" nomi="A,B,C" titolo="Todos los $A$ son $B$ y todos los $B$ son $C$. La única región de $A$ que puede contener miembros se encuentra dentro de $C$"}

::venn{tipo="tre" zone="ab,b,c" nomi="A,B,C" titolo="Todos los $A$ son $B$ y ningún $B$ es $C$. La única región de $A$ que puede contener elementos está fuera de $C$"}

:::

:::esempio{titolo="Una premisa con «algunos»"}
"Algunos empleados de la oficina de registro reciben el boletín informativo" sigue de las premisas "Algunos empleados de la oficina de registro pertenecen al sindicato" y "Todos los miembros del sindicato reciben el boletín informativo". Dado que este empleado es miembro, recibe el boletín. Esto nos da un empleado de la oficina de registro que recibe el boletín. "Todos los empleados de la oficina de registro reciben el boletín de noticias" no sigue, porque los no miembros podrían no recibirlo.

::venn{tipo="tre" zone="a,ac,abc,bc,c" nomi="anagr.,sind.,newsletter" etichetteNomi="padrón,sindicato,boletín" elementi="abc:×" titolo="La región para los miembros del sindicato que no reciben el boletín está vacía, por lo que el miembro del sindicato $\times$ de la oficina de registro se encuentra en la región común a las tres categorías."}

:::

:::teorema{#sillogismi-con-un-individuo titolo="Silogismos sobre un individuo"}
Cuando una premisa se refiere a una sola persona, las dos formas siguientes son válidas.

- Si todos los $A$ son $B$ y Anna es un $A$, entonces Anna es un $B$.
- Si todos los $A$ son $B$ y Anna no es $B$, entonces Anna no es $A$.

La segunda forma es válida porque si Anna tuviera $A$ años, también tendría $B$ según la primera premisa. Así, "Paolo no trabaja en el departamento de ventas" se deduce de "Todos los empleados del departamento de ventas tienen un coche de la empresa" y "Paolo no tiene un coche de la empresa". El mismo razonamiento se aplica con una premisa negativa. Si ningún miembro del club es menor de edad y Giulia es menor de edad, Giulia no es miembro.
:::

## Comprobar la validez con diagramas y contraejemplos

:::definizione{#diagramma-delle-premesse titolo="Diagrama de las premisas"}
Para comprobar un silogismo, dibuja tres círculos que se intersectan, uno para cada categoría, y lee las premisas de uno en uno.

- Una premisa que contiene «todos» o «ningún» indica qué regiones están *vacías*. "Todos los $A$ son $B$" hace que las regiones de $A$ fuera $B$ estén vacías. "No $A$ es $B$" hace que las regiones comunes a $A$ y $B$ estén vacías.
- Una premisa que contiene «algunos» garantiza que existe *al menos un* miembro. Después de identificar las regiones que las premisas universales vacían, coloque un $\times$ en la región que debe contener este miembro. Si son posibles dos regiones, coloque la marca en su límite compartido para mostrar que al menos una de ellas contiene el miembro.

En los diagramas, las regiones vacías permanecen blancas y las otras están coloreadas. La conclusión se sigue necesariamente si ya se puede leer del diagrama. Para que "los $A$ sean $C$", cada región coloreada de $A$ debe estar dentro de $C$. Para que "algunos $A$ sean $C$", un $\times$ debe estar dentro de ambos $A$ y $C$. El método funciona porque el diagrama representa todas las situaciones consistentes con las premisas.
:::

:::osservazione{#controesempio titolo="Búsqueda de un contraejemplo"}
Para descartar una conclusión, basta una sola situación concreta con premisas verdaderas y una conclusión falsa. Dadas las premisas "Todos los gatos son mamíferos" y "Todos los perros son mamíferos", la conclusión "Todos los gatos son perros" es falsa en el mundo real a pesar de que las premisas son ciertas. Por tanto, la forma «Todos los $A$ son $B$, todos los $C$ son $B$, por tanto, todos los $A$ son $C$» **no es válida**. Para encontrar un contraejemplo, reemplace las categorías de la pregunta por otras familiares, como animales, números o ciudades.

::venn{tipo="tre" zone="ac,bc,c" nomi="gatti,cani,mammiferi" etichetteNomi="gatos,perros,mamíferos" titolo="Los gatos y los perros pertenecen a la categoría de mamíferos y no tienen miembros en común."}

:::

:::osservazione{#schemi-non-validi titolo="Formas inválidas habituales"}
Los siguientes formularios aparecen con frecuencia en las preguntas de prueba. Cada uno tiene un contraejemplo, y, por tanto, la conclusión declarada no se deduce de las premisas.

- **medio no distribuido**. "Todos los $A$ son $B$" y "Todos los $C$ son $B$" no implican "Todos los $A$ son $C$". El ejemplo con gatos, perros y mamíferos es un contraejemplo.
- **Dos premisas particulares**. "Algunos $A$ son $B$" y "Algunos $B$ son $C$" no implican "Algunos $A$ son $C$". Algunos números pares son múltiplos de $3$ y algunos múltiplos de $3$ son impares, pero ningún número par es impar.
- **Dos premisas negativas**. "No $A$ es $B$" y "No $B$ es $C$" no implican "No $A$ es $C$". Ningún gato es un pez y ningún pez es un mamífero, pero todos los gatos son mamíferos.
- **Afirmación del consecuente**. "Los $A$ son $B$" y "Luca es $B$" no implican "Luca es $A$". Todos los médicos tienen títulos y Luca tiene un título, pero Luca podría ser ingeniero.
- **Negar el antecedente**. "Todos los $A$ son $B$" y "Marco no es un $A$" no implican "Marco no es un $B$". Todos los miembros del club pagan una tarifa y Marco no es un miembro, pero puede pagar la tarifa de invitado.

Los dos últimos errores también aparecen en el tema sobre condiciones necesarias y suficientes, donde "Todos los $A$ son $B$" corresponde a la implicación "si alguien es un $A$, entonces son un $B$"
:::

:::esempio{titolo="Una conclusión que no se deduce de las premisas"}
"Todos los empleados del primer piso tienen títulos" y "Todos los empleados a tiempo parcial tienen títulos" no implican "Algunos empleados del primer piso trabajan a tiempo parcial". En el diagrama, la región común a los tres círculos es de color, y, por tanto, puede contener miembros. Dado que ninguna de las premisas coloca un $\times$ allí, también puede estar vacío. Una oficina en la que el personal de la primera planta trabaja a tiempo completo puede hacer que las premisas sean verdaderas y la conclusión falsa.

::venn{tipo="tre" zone="ab,abc,bc,b" nomi="1° p.,laureati,part-time" etichetteNomi="1.ª planta,titulados,tiempo parcial" titolo="Las regiones para los empleados del primer piso y a tiempo parcial fuera de los graduados están vacías. La región común a las tres categorías puede estar vacía o no vacía"}

:::

## Métodos breves para preguntas de test

:::osservazione{#metodi-rapidi titolo="Estrategias para preguntas de opción múltiple"}
Unos pocos pasos recurrentes ayudan a responder preguntas sobre cuantificadores rápidamente.

- **Reescribir las premisas con las cuatro formas**. "Solo $B$ son $A$" se convierte en "Todos $A$ son $B$", y "no todos" se convierte en "Algunos ... no son". Una vez que las premisas se reescriben, la forma del argumento se vuelve clara.
- **Utilice la tabla de negaciones**. La negación de una declaración con "todo" contiene "al menos uno ... no es", y la negación de una declaración afirmativa con "algunos" contiene "no". Las opciones que niegan "todo" con "no" pueden eliminarse inmediatamente.
- **Dibuja tres círculos en el margen**. Marcar las regiones vacías con "todos" y "no", luego marque $\times$ para "algunos". Compare cada opción con el diagrama.
- **Busca un contraejemplo para cada opción**. Una opción que es falsa en una situación consistente con las premisas no necesariamente sigue y puede ser eliminada. Categorías familiares como animales o números son suficientes.
- **Compruebe la dirección**. "Todos los $A$ son $B$" no se puede invertir para dar "Todos los $B$ son $A$", mientras que "No $A$ es $B$" y "Algunos $A$ son $B$" trabajan en cualquier dirección.

De dos premisas particulares o dos premisas negativas, no se sigue ninguna declaración que conecte los dos términos externos. Si estas son las premisas, la respuesta correcta es, por tanto, una opción como "ninguna de las conclusiones propuestas", si se ofrece. Para una pregunta que pregunte "qué afirmación no puede ser verdadera", busque una opción que contradiga una conclusión válida.
:::
