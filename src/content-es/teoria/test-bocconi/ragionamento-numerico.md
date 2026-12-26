---
titolo: "Razonamiento numérico"
sommario: "Lectura de tablas y gráficos, comparación de datos, porcentajes, índices, medias y estimaciones."
---

## Encabezados, unidades y alcance de los datos

:::definizione{#intestazioni-e-unita titolo="Lectura de un dato"}
Una celda de tabla asocia un número con una cantidad, una categoría y un período. El título da la cantidad y su unidad. Las etiquetas de fila y columna identifican el grupo al que se refiere el número. Las notas especifican qué observaciones se incluyen en el recuento.

El mismo número puede describir cantidades diferentes. Un valor de $18$ en una columna medida en miles de euros es igual a $18\,000\,\mathrm{EUR}$. Una tasa de $18\%$ significa $18$ unidades por cada $100$ unidades en la población de referencia.
:::

:::esempio{titolo="Una fila con magnitudes distintas"}
El registro muestra las actividades de abril en dos salas cívicas.

| Sala | Eventos | Entradas (cientos) | Días abiertos |
| --- | ---: | ---: | ---: |
| Viola | 12 | 9 | 20 |
| Cedro | 16 | 8 | 25 |

Viola hall registró $9\cdot 100=900$ entradas. La división de $900$ por $12$ da $75$ entradas por evento, siempre que todas las entradas registradas estén relacionadas con los eventos. Dividir $900$ por $20$ en su lugar da un promedio de $45$ entradas por día abierto. El denominador se sigue de la pregunta. Una entrada es una visita registrada, por lo que la misma persona puede ser contada más de una vez si asiste a múltiples eventos.
:::

:::osservazione
Los números expresados en diferentes escalas se convierten en la misma unidad antes de la comparación. Un coste de $1{,}4$ mil euros equivale a $1\,400\,\mathrm{EUR}$. La diferencia con respecto a $950\,\mathrm{EUR}$ es $450\,\mathrm{EUR}$. Si la pregunta pide una relación entre dos costes en miles de euros, el factor común de $1\,000$ cancela.

El período también forma parte de los datos. Un recuento trimestral y un recuento mensual pueden describir el mismo fenómeno. La comparación de los dos valores absolutos responde a una pregunta diferente de la comparación de sus respectivos promedios mensuales.
:::

:::attenzione
Una nota en la clave puede distinguir cero de los datos faltantes. Si un guión indica "no registrado", una tabla con $80$ entradas el lunes y un guión el martes registra $80$ entradas solo para el lunes. El total para ambos días también requiere el valor del martes. Un cero indicado se incluye en la suma como un valor registrado.
:::

## Tablas, filtros y totales

:::definizione{#tabelle-e-totali titolo="Clasificación cruzada por categorías"}
Una tabla de dos vías clasifica las observaciones utilizando dos criterios. Un valor de celda interior pertenece tanto a su categoría de fila como a su categoría de columna. Un **total marginal** reúne todos los valores de una fila o de una columna cuando las categorías que se suman son disjuntas. Si la tabla ya muestra los totales, cada valor interior ya está incluido en sus sumas correspondientes.
:::

:::esempio{titolo="Proporciones con distintos grupos de referencia"}
Un taller registra $48$ inscripciones en dos modos de asistencia.

| Turno | En persona | A distancia | Total |
| --- | ---: | ---: | ---: |
| Mañana | 18 | 6 | 24 |
| Tarde | 8 | 16 | 24 |
| Total | 26 | 22 | 48 |

Entre las inscripciones de **tarde**, la proporción de asistentes a distancia es $\dfrac{16}{24}=\dfrac{2}{3}$. Entre quienes asisten **a distancia**, la proporción de inscritos por la tarde es $\dfrac{16}{22}=\dfrac{8}{11}$. El numerador es el mismo porque ambos cálculos cuentan los $16$ registros de noche remotos. Los denominadores difieren porque cada proporción utiliza un grupo de referencia diferente.

Para seleccionar a todos los inscritos por la mañana **o** en persona, agregue los dos totales marginales y reste la superposición, que se incluye en ambos. Esto da $24+26-18=32$.
:::

:::osservazione
Un valor que falta puede ser recuperado de un total fijo. Si $72$ parcelas caen exactamente en tres clases de pesodisjuntas y las dos primeras contienen $18$ y $24$, la tercera contiene$72-18-24=30$. La partición completa justifica la resta. Si la tercera categoría puede superponerse a las demás, el mismo cálculo ya no está justificado.
:::

:::attenzione
Cuando las proporciones se redondean por separado, su suma mostrada puede diferir de $100\%$. Tres categorías con proporciones exactas de $\dfrac{1}{3}$ muestran $33\%$ cuando se redondean al porcentaje entero más cercano. Los $99\%$ resultados combinados son de redondeo. Para reconstruir los recuentos exactos, utilice las frecuencias originales o indique el intervalo compatible con la precisión informada.
:::

## Gráficos de barras y series temporales

:::definizione{#grafici-e-scale titolo="Escala y comparación visual"}
La clave coincide con los colores, símbolos o estilos de línea de la serie de datos. Los ejes especifican variables, unidades y escalas. En un gráfico de barras con un eje lineal que comienza en cero, la longitud de la barra es proporcional al valor. En un gráfico de líneas, un punto empareja un tiempo con un valor registrado. Un segmento recto entre puntos muestra un cambio lineal entre observaciones. Los valores dentro del segmento son estimaciones a menos que los datos especifiquen una tasa constante durante ese intervalo.

En una escala lineal, las marcas de marca igualmente espaciadas representan incrementos numéricos iguales. Si el eje vertical muestra $40$, $50$ y $60$, un punto a mitad de camino entre las dos primeras marcas tiene una coordenada vertical de $45$.
:::

:::esempio{titolo="Variaciones en intervalos de distinta duración"}
El volumen de agua en un tanque se mide a intervalos irregulares. La coordenada horizontal $x$ da el tiempo transcurrido en horas. La coordenada vertical $y$ da volumen en litros.

::grafico{xmin=0 xmax=7 ymin=0 ymax=50 linee="0,12 2,24 6,36" punti="0,12,pieno;2,24,pieno;6,36,pieno" titolo="Volumen en litros al cabo de 0, 2 y 6 horas."}

Entre la primera y la segunda observaciones, el volumen crece en $24-12=12\,\mathrm{L}$ en $2\,\mathrm{h}$. La tasa promedio es, por tanto, $\dfrac{12}{2}=6\,\mathrm{L/h}$. Entre la segunda y tercera observaciones, el volumen aumenta en otros $12\,\mathrm{L}$ sobre $4\,\mathrm{h}$, por lo que la tasa promedio es $3\,\mathrm{L/h}$. Los aumentos absolutos son iguales, mientras que las tasas promedio difieren porque los intervalos tienen diferentes longitudes.
:::

:::esempio{titolo="Totales acumulados y producción diaria"}
Un archivo ha digitalizado un total de $30$ documentos para el final del lunes, $80$ para el final del martes y $110$ para el final del miércoles. Para encontrar la producción del miércoles solo, resta los dos totales acumulativos consecutivos. Esto da $110-80=30$. El mismo cálculo da $80-30=50$ para el martes, por lo que el martes tiene el mayor aumento de los dos días, a pesar de que el miércoles tiene el total acumulado más alto.
:::

:::osservazione
Algunos gráficos muestran dos escalas verticales. Leer cada serie contra el eje dado en la clave. Si una marca representa $6\,\mathrm{km}$ en la escala de distancia y $12$ minutos en la escala de duración, un punto en la segunda marca significa $12\,\mathrm{km}$ u $24$ minutos, dependiendo de su serie. Para comparar las alturas, primero conviértelas en las cantidades medidas.
:::

:::attenzione
Si la parte visible del eje comienza en $90$, aparece una barra que alcanza $110$ el doble de larga que una barra que alcanza $100$. Las cantidades mostradas son $110$ y $100$ y su relación es $\dfrac{110}{100}=1{,}1$. Para determinar cuánto más grande es el primero, lea la escala y calcule la diferencia o relación entre los valores.
:::

## Datos pertinentes y comparaciones coherentes

:::definizione{#dati-pertinenti titolo="Magnitud buscada y base de comparación"}
La **base para la comparación** es el grupo o unidad con relación a la cual se expresa un resultado. Para comparar la productividad de dos equipos, las medidas podrían ser artículos por empleado, por máquina o por hora. El significado se deriva de la base establecida en la pregunta. Si la tarifa solicitada es por empleado por hora, la base es el número de horas-persona que se gasta en el trabajo.

Escribir la unidad esperada ayuda a identificar las columnas que importan. El coste en euros por kilómetro y la distancia en kilómetros. Una columna de recuento de pasajeros introduce el cálculo si la pregunta pide euros por pasajero o euros por pasajero-kilómetro.
:::

:::esempio{titolo="Recuentos y tasas"}
Dos centros de apoyo utilizan la misma definición de una solicitud resuelta en el primer contacto.

| Centro | Solicitudes | Solicitudes resueltas en el primer contacto | Personal |
| --- | ---: | ---: | ---: |
| Alfa | 300 | 210 | 12 |
| Beta | 180 | 144 | 9 |

Alfa tiene el mayor número de solicitudes resueltas en el primer contacto porque $210>144$. La proporción de Alfa es $\dfrac{210}{300}=70\%$. Beta es $\dfrac{144}{180}=80\%$. Por tanto, la probabilidad de que una solicitud elegida al azar *dentro del centro* se haya resuelto en el primer contacto es mayor en Beta. El recuento de personal sería pertinente para una cuestión de productividad separada.
:::

:::esempio{titolo="Identificación de la población de referencia"}
Un informe registra $150$ respuestas recogidas en una semana, incluyendo $60$ de nuevos usuarios. La plataforma registró $400$ nuevos usuarios en el mismo período. El porcentaje de nuevos usuarios *entre los encuestados* utiliza $\dfrac{60}{150}=40\%$. Si cada nuevo usuario solo puede responder una vez, el porcentaje de nuevos usuarios *que respondieron* es $\dfrac{60}{400}=15\%$. Las dos formulaciones identifican diferentes poblaciones.
:::

:::osservazione
Cuando un recuento se refiere a un subconjunto, el numerador y el denominador deben referirse a la misma ventana de tiempo y usar la misma definición de las unidades que se están contando. La tasa de quejas por pedido para la primera mitad del mes también requiere el número de pedidos en esa mitad del mes. Una tabla que enumera solo el total de pedidos mensuales da una proporción diferente. Una tasa para el período más corto requiere su propio recuento de pedidos o suficiente información para obtenerla.
:::

## Porcentajes, diferencias y puntos porcentuales

:::definizione{#rapporti-e-percentuali titolo="Proporción, variación absoluta y variación relativa"}
Sea $V_0>0$ el valor inicial y $V_1$ el valor posterior. El **cambio absoluto** es $V_1-V_0$ y mantiene la unidad de los datos. El **cambio relativo** utiliza el valor inicial como base y es igual a
$$
r=\frac{V_1-V_0}{V_0}.
$$
El porcentaje correspondiente es $100r$. Si $V_0$ y $V_1$ ya están expresados como porcentajes, su diferencia en **puntos porcentuales** describe el cambio absoluto entre las dos proporciones.
:::

:::esempio{titolo="Diferencia entre dos tasas"}
La proporción de pedidos entregados en un día aumenta de $32\%$ a $40\%$. La diferencia es de $40-32=8$ puntos porcentuales. Dividir la diferencia de $8$ puntos por la parte inicial de $32\%$ da $\dfrac{8}{32}=\dfrac{1}{4}$. Por tanto, la acción ha aumentado en $25\%$ en relación con su valor inicial. Para encontrar el cambio en el número de pedidos entregados en un día, también se necesita el número total de pedidos detrás de cada tarifa.
:::

:::esempio{titolo="Variaciones sucesivas"}
Una ciudad reduce el consumo de agua en $20\%$ unidades respecto a las $500$ del año anterior. Su consumo es de $500\cdot 0{,}8=400$. Si el consumo aumenta en $20\%$ el año siguiente, ese aumento se basa en $400$. Esto da $400\cdot 1{,}2=480$. En comparación con las $500$ unidades iniciales, el cambio absoluto es de $-20$ unidades, o $-4\%$. Multiplicar los factores da $0{,}8\cdot 1{,}2=0{,}96$, lo que produce la misma comparación sin conocer el consumo inicial.
:::

:::attenzione
Una acción puede aumentar a medida que disminuye el recuento correspondiente. Si las entregas en el mismo día aumentan de $25\%$ de $1\,200$ pedidos a $30\%$ de $900$, los recuentos son $300$ y $270$. La cuota aumenta en $5$ puntos porcentuales, mientras que el recuento de entregas en el mismo día disminuye en $30$. La comparación relevante depende de la cantidad que la pregunta pide.
:::

## Índices y cálculo inverso de variaciones porcentuales

:::definizione{#indici-e-valori-inversi titolo="Índice de base 100 y valor inicial"}
Dado el valor de referencia $V_b>0$, el **índice en base 100** de un valor $V_t$ es
$$
I_t = 100\frac{V_t}{V_b}.
$$
Un índice de $108$ corresponde a un valor de $108\%$ de la base, que es $8\%$ más alto que el valor de la base. La relación de dos valores en la misma serie se puede obtener dividiendo sus índices porque tienen el factor común $100$ y la misma base $V_b$.

Un cambio relativo $r$ convierte el valor inicial $V_0$ en $V_1=(1+r)V_0$. Si $1+r$ es distinto de cero, el valor inicial puede recuperarse dividiendo $V_1$ por ese factor.
:::

:::esempio{titolo="Comparación de dos periodos en una serie de índices"}
El coste indexado de un servicio es de $125$ en junio y $115$ en septiembre en la misma base. La proporción de septiembre a junio es $\dfrac{115}{125}=0{,}92$. El coste de la inversión cayó $8\%$ veces en comparación con junio. El índice cayó $10$ puntos y la base para el cambio porcentual fue el índice de junio de $125$.

Si el coste en el período base es $240\,\mathrm{EUR}$, el índice de $115$ corresponde a $240\cdot 1{,}15=276\,\mathrm{EUR}$. El significado del índice determina cuál de los dos problemas se está resolviendo.
:::

:::esempio{titolo="Recuperación de un total y cálculo del valor anterior a una reducción"}
En una encuesta, $12\%$ de los encuestados, o $42$ personas, eligieron un intervalo de tiempo anterior. El total de $N$ satisface $0{,}12N=42$, por lo que $N=\dfrac{42}{0{,}12}=350$. El mismo principio se aplica a la reducción. Si una cantidad reducida en $30\%$ es igual a $126\,\mathrm{EUR}$, entonces $126\,\mathrm{EUR}$ es $70\%$ del valor original. Dividiendo por $0{,}7$ da $180\,\mathrm{EUR}$.
:::

:::osservazione
Si dos series comienzan a partir de valores reales diferentes, los índices iguales indican el mismo cambio a partir de sus bases respectivas. Para comparar los valores reales, multiplica cada índice por su propia base y divide por $100$. Un índice de $110$ para una ciudad con una base de $2\,000$ visitas corresponde a $2\,200$ visitas. El mismo índice con una base de $800$ corresponde a $880$ visitas.
:::

## Medias ponderadas y razones globales

:::definizione{#medie-e-aggregati titolo="Pesos y medias conjuntas"}
Una **media ponderada** combina valores que representan diferentes números de observaciones. Si $a_i$ representa el grupo $i$ y su peso es $w_i\ge 0$, con una suma positiva de pesos, la media es
$$
\overline{a}=\frac{\sum_i w_i a_i}{\sum_i w_i}.
$$
Para las medias de los grupos disjuntos, los pesos son los recuentos de las observaciones. Multiplicar una media de grupo por su recuento reconstruye el total del grupo. Si todos los recuentos de grupos son iguales, el factor común se cancela y la media combinada es la media aritmética de las medias de grupo.
:::

:::esempio{titolo="Reconstrucción de los totales de cada grupo"}
Una caja contiene $12$ paquetes con un peso medio de $90\,\mathrm{g}$ por paquete. Otro contiene $8$ paquetes con una media de $140\,\mathrm{g}$. El peso total es
$$
12\cdot 90+8\cdot 140=1\,080+1\,120=2\,200\,\mathrm{g}.
$$
Hay $20$ paquetes, por lo que el peso medio es $\dfrac{2\,200}{20}=110\,\mathrm{g}$. Es más cercano a $90\,\mathrm{g}$ porque el primer grupo tiene más paquetes. La media se refiere al peso del envase, por lo que cada envase tiene el mismo peso estadístico.
:::

:::esempio{titolo="Una razón para el conjunto de ambos grupos"}
La sucursal Norte maneja $36$ de $40$ solicitudes antes de la fecha límite. La rama Sur maneja $96$ de $120$. La tasa general utiliza el número total de éxitos y el número total de solicitudes. Es igual a $\dfrac{36+96}{40+120}=\dfrac{132}{160}=82{,}5\%$. El recuento de solicitudes da más peso a la rama Sur, por lo que la tasa general está más cerca de su propia tasa de $80\%$.
:::

:::osservazione
Una media ponderada con pesos positivos se encuentra entre los valores más pequeños y más grandes utilizados. Recuperar una media de grupo faltante invierte el cálculo. Si el promedio de $20$ mediciones $14$ y el promedio de $12$ primero $10$, el total total completo es $280$ y el total del grupo conocido es $120$. Las otras $8$ mediciones tienen por tanto una suma de $160$ y una media de $20$.
:::

## Estimación, umbrales y comprobación de resultados

:::definizione{#stime-e-controlli titolo="Aproximación y comparación exacta"}
Una **estimación** reemplaza una o más entradas con valores cercanos y da un resultado aproximado. Esto es útil para comprobar el orden de magnitud o comparar intervalos bien separados. Cuando una pregunta pregunta pregunta si una tasa alcanza un umbral, una comparación exacta puede ser más rápida que encontrar el porcentaje. Para $b>0$, la condición $\dfrac{a}{b}\ge r$ es equivalente a $a\ge rb$, porque multiplicando por $b$ conserva la dirección de la inecuación.
:::

:::esempio{titolo="Umbral y redondeo"}
Una biblioteca tiene como objetivo manejar al menos $80\%$ de $444$ solicitudes en un día. El umbral numérico es $0{,}8\cdot 444=355{,}2$. Como el recuento es un entero, se deben manejar al menos $356$ solicitudes. Un resultado de $355$ puede ser presentado como $80\%$ después de redondear a un porcentaje completo, pero permanece por debajo del umbral exacto.
:::

:::esempio{titolo="¿Qué afirmación se deduce de los datos?"}
Hay $196$ visitantes que pagan y cada boleto cuesta entre $18\,\mathrm{EUR}$ y $22\,\mathrm{EUR}$. Por tanto, los ingresos están entre $196\cdot 18=3\,528\,\mathrm{EUR}$ y $196\cdot 22=4\,312\,\mathrm{EUR}$. Los datos garantizan ingresos por encima de $3\,500\,\mathrm{EUR}$, mientras que permiten ingresos por debajo o por encima de $4\,000\,\mathrm{EUR}$. Una estimación central de aproximadamente $4\,000\,\mathrm{EUR}$ proviene de redondear $196$ a $200$ y usar el precio del punto medio de $20\,\mathrm{EUR}$. El intervalo establece qué afirmación es cierta.
:::

:::osservazione
Para comprobar si un resultado es coherente, considere su unidad, rango y signo. La proporción de un subconjunto se encuentra entre $0\%$ y $100\%$, mientras que un índice base-100 puede exceder $100$. Si un coste cae, su multiplicador final es inferior a $1$ y su cambio relativo desde el coste inicial es negativo.

En una pregunta de opción múltiple, el formulario solicitado también determina el último cálculo. Si se solicita el resultado "por hora", se expresa una duración de $45$ minutos como $\dfrac{3}{4}\,\mathrm{h}$. "Cuántos más" pide una diferencia. "Por qué porcentaje más" pide esa diferencia dividida por el valor de referencia.
:::
