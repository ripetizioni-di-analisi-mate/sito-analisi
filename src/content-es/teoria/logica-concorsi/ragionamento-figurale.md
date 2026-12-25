---
titolo: "Razonamiento con figuras y razonamiento espacial"
sommario: "Cómo describir los cambios de una figura (giro, reflexión, relleno, número y posición) y resolver problemas sobre series y matrices de figuras, identificación de la figura que no encaja, giros e imágenes especulares, desarrollos planos del cubo y recuento de triángulos, cuadrados y cubos unitarios."
---

## Transformaciones de una figura

:::definizione{#caratteristiche-di-una-figura titolo="Casillas y características de una figura"}
En las preguntas de razonamiento figurativo, cada dibujo aparece en un recuadro llamado **celda**. Algunas **características** describen el contenido de una celda:

- la *forma* de las figuras (círculo, cuadrado, triángulo, flecha o letra);
- el *relleno* (sin relleno, gris, sólido o rayado);
- el *número* de copias de una figura;
- la *posición* de la figura en la celda (centro, arriba a la izquierda, derecha, ...);
- la *orientación*, o la dirección en la que se gira la figura (una flecha apuntando hacia arriba o hacia la derecha).

Pasar de una celda a la siguiente cambia una o más características y deja las otras sin cambios. En la siguiente secuencia, la forma, el número y el relleno permanecen iguales. Solo cambia la orientación de la flecha.

::figura{tipo="serie" celle="freccia pieno | freccia pieno r90 | freccia pieno r180" titolo="Tres celdas en las que solo cambia la orientación de la flecha"}
:::

:::definizione{#rotazione titolo="Giro"}
Una **rotación** hace girar la figura en un ángulo dado alrededor del centro de la celda sin cambiar su forma. La dirección es *en sentido horario* si la figura gira en la misma dirección que las manecillas de un reloj y *en sentido contrario* si gira en la dirección opuesta. Los ángulos en estas preguntas son casi siempre $45°$, $90°$ y $180°$.

::figura{tipo="serie" celle="freccia pieno | freccia pieno r45 | freccia pieno r90 | freccia pieno r180 | freccia pieno r-90" titolo="La flecha original y sus giros de $45°$, $90°$ y $180°$ en sentido horario y de $90°$ en sentido antihorario"}

Dos rotaciones a través del mismo ángulo en direcciones opuestas se cancelan, y una rotación a través de $360°$ devuelve una figura a su posición original. Por tanto, la rotación $90°$ en sentido antihorario da el mismo resultado que la rotación $270°$ en sentido horario, y una rotación $180°$ da el mismo resultado en cualquier dirección. Una flecha que apunta hacia arriba giró $90°$ puntos en sentido antihorario a la izquierda, como si hubiera sido girada en sentido horario tres veces a través de $90°$.
:::

:::definizione{#simmetria-assiale titolo="Reflexión respecto de una recta"}
Una **simetría respecto de una recta** produce la *imagen especular* de la figura. La reflexión a través de una línea vertical cambia a izquierda y derecha. La reflexión a través de una línea horizontal cambia arriba y abajo.

::figura{tipo="serie" celle="lettera:F | lettera:F specchio | lettera:F specchio-o" titolo="La letra F y sus simetrías respecto de una recta vertical y otra horizontal"}

Los dos trazos horizontales de la letra F se extienden a la derecha de su tallo. En su reflexión a través de una línea vertical se extienden hacia la izquierda. En su reflexión a través de una línea horizontal, el tallo se queda a la izquierda y los trazos están en la parte inferior.
:::

:::definizione{#riempimento-numero-posizione titolo="Relleno, número y posición"}
Tres transformaciones más ocurren con frecuencia.

- Un **cambio de relleno** conserva la forma y modifica el sombreado de su interior, a menudo según un orden que se repite (sin relleno, gris, sólido, sin relleno…).
- Un **cambio en el número** agrega o elimina copias de una figura, a menudo de una en una.
- Un **desplazamiento** mueve una figura de una posición a otra dentro de la celda. La figura generalmente se mueve en sentido horario o en sentido contrario alrededor del borde de la celda, una posición a la vez.

::figura{tipo="serie" celle="stella | stella grigio | stella pieno | stella righe" titolo="Cuatro rellenos para la misma forma: sin relleno, gris, sólido y rayado"}

::figura{tipo="serie" celle="punto no | punto n | punto ne | punto e | punto se" titolo="El punto se mueve en sentido horario alrededor del borde de la celda, una posición a la vez."}
:::

:::osservazione{#descrivere-la-trasformazione titolo="Describir el cambio de una celda a la siguiente"}
Para encontrar la regla, compare las celdas adyacentes una característica a la vez, en la forma de orden, relleno, número, posición y orientación. Describir el cambio en cada característica en palabras. La lista de cambios da la regla. En la secuencia debajo de la forma y el relleno permanecen iguales, la orientación cambia en $90°$ en sentido horario en cada paso, y la figura permanece en el centro. La regla es por tanto "el triángulo rectángulo gira $90°$ en sentido horario". El triángulo en la cuarta celda ha girado $270°$ en sentido horario desde la primera, equivalente a $90°$ en sentido contrario.

::figura{tipo="serie" celle="squadra grigio | squadra grigio r90 | squadra grigio r180 | squadra grigio r-90" titolo="El triángulo rectángulo gira $90°$ en sentido horario de una celda a la siguiente"}
:::

## Series de figuras

:::definizione{#serie-di-figure titolo="Series de figuras"}
Una **serie de figuras** es una fila de celdas construida según una regla que permite pasar de cada celda a la siguiente. La pregunta muestra las primeras celdas y una celda con un signo de interrogación, y pregunta qué opción continúa la secuencia. La respuesta es la celda obtenida aplicando la regla a la última celda mostrada.

::figura{tipo="serie" celle="cerchio piccolo x1 | cerchio piccolo x2 | cerchio piccolo x3 | cerchio piccolo x4 | ?" titolo="Se añade un círculo en cada paso, por lo que la quinta celda contiene $5$ círculos."}

La forma y el relleno permanecen iguales a lo largo de la secuencia, mientras que el número de círculos aumenta en uno en cada paso. Por tanto, la celda que falta contiene cinco círculos sin rellenar.
:::

:::teorema{#regole-indipendenti titolo="Varias reglas simultáneas"}
Cuando varias características cambian, cada una generalmente sigue su propia regla, independientemente de las otras. La celda que falta puede construirse entonces una característica a la vez aplicando la regla correspondiente a cada característica. Esto funciona porque las reglas se refieren a diferentes características, y el valor elegido para una característica no afecta a las otras.

::figura{tipo="serie" celle="freccia pieno; punto no | freccia pieno r90; punto no; punto ne | freccia pieno r180; punto no; punto ne; punto se | ?" titolo="La flecha gira $90°$ en sentido horario a medida que el número de puntos aumenta en uno."}

En la secuencia, la flecha gira $90°$ en sentido horario en cada paso, y, por tanto, apunta a la izquierda en la cuarta celda. El número de puntos aumenta en uno, y los puntos aparecen en las esquinas en el orden de las agujas del reloj comenzando en la parte superior izquierda. Por tanto, la cuarta celda contiene una flecha que apunta a la izquierda y cuatro puntos, uno en cada esquina.
:::

:::osservazione{#cicli titolo="Reglas cíclicas"}
Muchas reglas se repiten después de un cierto número de pasos, llamado el *período*. Un relleno que pasa por vacío, gris y sólido tiene un período $3$. Un punto que se mueve alrededor de las cuatro esquinas de una celda tiene un período $4$. Para encontrar lo que aparece en una celda distante, usa el resto después de dividir el número de pasos por el período. Si el punto comienza en la esquina superior izquierda de la primera celda y se mueve a la siguiente esquina en sentido horario en cada celda, ha dado $9$ pasos por la décima celda. Dado que $9 = 2 \cdot 4 + 1$, ha hecho dos circuitos completos y se ha movido un paso más, y, por tanto, está en la parte superior derecha.
:::

:::attenzione{#rotazioni-invisibili titolo="Giros que dejan una figura inalterada"}
Una rotación *no* siempre cambia la apariencia de una figura. Un cuadrado girado a través $90°$ y una cruz girada a través $90°$ coinciden con sus figuras originales, y, por tanto, no se puede detectar una rotación a través $90°$ en una secuencia de cuadrados. Por esta razón, las secuencias de rotación usan figuras cuya orientación es visible, como una flecha, un triángulo rectángulo o una figura con un punto cerca de un lado.
:::

## Matrices de figuras

:::definizione{#matrice-di-figure titolo="Matriz de figuras"}
Una **matriz de figuras** es una cuadrícula de celdas, generalmente $3 \times 3$, faltando la celda inferior derecha. Las celdas siguen una regla a lo largo de las filas, hacia abajo de las columnas o en ambas direcciones. Dado que las dos primeras filas están completas, la regla puede inferirse de ellas y aplicarse a la tercera fila.
:::

:::teorema{#regola-per-riga titolo="Reglas por filas y columnas"}
Dos tipos de reglas son especialmente comunes en las matrices.

- **Tres valores en cada fila.** Cada fila contiene exactamente una vez cada uno de los tres valores de una característica, como las tres formas círculo, cuadrado y triángulo. El valor que falta en la tercera fila es el que aún no ha aparecido.
- **Progresión a lo largo de una fila.** Al pasar de una celda a la siguiente, la característica cambia siempre de la misma manera, por ejemplo, mediante un giro de $90°$ o la adición de un elemento. A veces, la tercera celda se obtiene de las dos primeras mediante una operación como sumar su número de elementos.

Ambas reglas pueden aplicarse a diferentes características al mismo tiempo, una a través de las filas y la otra por las columnas.

::figura{tipo="matrice" celle="cerchio | quadrato grigio | triangolo pieno | quadrato | triangolo grigio | cerchio pieno | triangolo | cerchio grigio | ?" titolo="Cada fila contiene un círculo, un cuadrado y un triángulo, y cada columna tiene su propio relleno."}

A la tercera fila le falta un cuadrado, y el relleno en la tercera columna es sólido. Por tanto, la celda que falta contiene un cuadrado sólido.
:::

:::definizione{#sovrapposizione titolo="Unión y diferencia simétrica por superposición"}
En matrices de **superposición**, la tercera celda de cada fila se forma superponiendo las dos primeras.

- Para la **unión**, la tercera celda contiene cada elemento presente en al menos una de las dos primeras celdas.
- Para la **diferencia simétrica**, la tercera celda contiene solo los elementos presentes en exactamente una de las dos primeras celdas. Elementos presentes en ambos cancelan.

Estas son las mismas dos operaciones introducidas en el tema de conjuntos y diagramas de Venn, aplicados a los conjuntos de segmentos o puntos dibujados en las celdas.

::figura{tipo="serie" celle="linea; linea r45 | linea; linea r90 | linea; linea r45; linea r90" titolo="Unión: el segmento vertical común aparece una vez, junto con los otros dos"}

::figura{tipo="serie" celle="linea; linea r45 | linea; linea r90 | linea r45; linea r90" titolo="Diferencia simétrica. El segmento vertical común se anula"}
:::

:::attenzione{#unione-o-differenza titolo="Comprobar la operación en dos filas"}
La unión y la diferencia simétrica dan el mismo resultado solo cuando las dos primeras celdas *no* tienen elementos en común. Para distinguir las operaciones, busque en las filas completas un elemento que aparece tanto en la primera como en la segunda celda. Si aparece en la tercera celda, la operación es unión. Si falta, la operación es diferencia simétrica.
:::

## La figura que no encaja

:::definizione{#figura-estranea titolo="La figura que no encaja"}
Las preguntas sobre **la figura que no encaja** presentan cinco figuras. Cuatro siguen una regla común, y la respuesta es la que no lo hace. Al igual que en una secuencia, busca la regla comparando una característica a la vez.

::figura{tipo="opzioni" celle="triangolo | quadrato grigio | pentagono | esagono pieno | stella" titolo="Cuatro figuras son polígonos convexos, mientras que el contorno de la estrella presenta entrantes hacia el centro."}

En estas cinco figuras el relleno y el número de lados varían sin un patrón. Las esquinas del triángulo, cuadrado, pentágono y hexágono apuntan hacia afuera. La estrella tiene cinco esquinas que apuntan hacia adentro. Por tanto, E es la figura extraña.
:::

:::osservazione{#relazioni-interne titolo="Reglas sobre las partes de una figura"}
A menudo, la regla común es una relación entre dos partes de la célula. Tres relaciones son especialmente comunes.

- Un recuento es igual a otro, como cuando el número de puntos es igual al número de lados del polígono.
- Una dirección, como cuando una flecha apunta hacia un punto.
- Una simetría, como cuando la figura tiene un eje a través del cual coincide con su propio reflejo.

::figura{tipo="opzioni" celle="freccia r45; punto ne | freccia r180; punto s | freccia r90; punto o | freccia r-90; punto o | freccia; punto n" titolo="En cuatro celdas la flecha apunta hacia el punto. En la celda C apunta en sentido contrario"}

En las celdas A, B, D y E, la flecha apunta hacia el punto. En la celda C, la flecha apunta a la derecha y el punto está a la izquierda, y, por tanto, C es la figura impar.
:::

:::attenzione{#una-sola-regola titolo="Una regla que distingue una sola figura"}
Una característica que señala una figura *no* es suficiente para identificarla como la extraña. La regla debe ser válida para las otras cuatro figuras. Si se eligiera la "figura no llena" como regla en el ejemplo de polígono, se excluirían dos figuras, el cuadrado gris y el hexágono sólido, y, por tanto, la regla no responde a la pregunta.
:::

## Giros y reflexiones de figuras planas

:::teorema{#rotazione-o-specchio titolo="Figuras giradas e imágenes especulares"}
Consideremos una figura sin ejes de simetría, como las letras F, R, G o L. Las rotaciones nunca pueden convertir la figura en su imagen especular. Dos reflexiones sucesivas, una a través del eje vertical y otra a través del eje horizontal, son equivalentes a una rotación $180°$.

::figura{tipo="opzioni" celle="lettera:F r90 | lettera:F r180 | lettera:F specchio | lettera:F specchio r90 | lettera:F r-90" titolo="Las figuras A, B y E son rotaciones de la letra F. Las figuras C y D son imágenes especulares, con D también rotada."}

Para ver por qué, traza el contorno de la letra. Al seguir el tallo de la F hacia arriba desde su pie, los dos trazos horizontales están a su derecha. Rotar toda la letra deja los trazos a tu derecha mientras sigues el tallo. En la imagen de espejo, los trazos están a su izquierda mientras sigue el tallo, y ninguna rotación puede llevarlos de vuelta a su derecha.
:::

:::osservazione{#riconoscere-lo-specchio titolo="Reconocimiento de una imagen especular"}
Para decidir si una figura ha sido rotada o reflejada, elija una parte de referencia, como el vástago de la F o la pata de la R. Mentalmente gire la figura para devolver esa parte a su posición original. Si el resto de la figura coincide con el original, la figura se gira. Si el resto está en el lado opuesto, la figura es una imagen especular. En la figura D en el ejemplo, el vástago es horizontal. Girando la figura $90°$ en sentido antihorario se hace vertical el vástago y se colocan los trazos a la izquierda, y, por tanto, D es una imagen especular.
:::

:::attenzione{#figure-simmetriche titolo="Figuras con un eje de simetría"}
Para una figura con un eje de simetría, una imagen especular *no puede* distinguirse de una rotación. Una flecha que apunta hacia arriba coincide con su propia reflexión a través del eje vertical, y su reflexión a través del eje horizontal es una flecha que apunta hacia abajo, que es la flecha original girada $180°$. Por esta razón, las preguntas sobre rotaciones y reflexiones usan letras o figuras compuestas sin ejes de simetría, como una flecha con un punto al lado.
:::

## Desarrollos planos del cubo

:::definizione{#sviluppo-del-cubo titolo="Desarrollo plano de un cubo"}
El **desarrollo** de un cubo es la figura plana que se obtiene al cortarlo por algunas aristas y desplegar sus seis caras sobre un plano. Consta de seis cuadrados unidos a lo largo de sus lados. Plegar los cuadrados a lo largo de sus bordes comunes vuelve a ensamblar el cubo. Hay $11$ redes cúbicas diferentes, la más conocida de las cuales es la cruz latina.

::figura{tipo="sviluppo" schema=".x..|xxxx|.x.." celle="punto | cerchio | croce pieno | anello | quadrato grigio | x" titolo="Una cruz latina con un símbolo en cada cara"}

En estas preguntas, las caras llevan símbolos que se ven iguales después de una rotación a través de $90°$, como un círculo, una cruz o un cuadrado. Por tanto, solo las caras son asuntos adyacentes. La orientación del dibujo en cada cara no hace ninguna diferencia.
:::

:::teorema{#facce-opposte titolo="Caras opuestas"}
Dos reglas se mantienen para una red que se pliega en un cubo.

- Si tres caras se suceden en línea recta, la primera y la tercera son **opuestas**, porque la cara central se pliega entre ellas como el fondo de una caja entre dos paredes.
- Si cuatro caras forman una Z, con dos caras en una recta seguidas por otro par en una línea paralela un paso más, la primera y la última son opuestas.

En la red de la cruz latina, la fila horizontal contiene el círculo, la cruz sólida, el anillo y el cuadrado gris. El círculo y el anillo son la primera y tercera caras en una recta de tres, y, por tanto, son opuestos. Por la misma razón, la cruz sólida y el cuadrado gris son opuestos. En la columna vertical, el punto, la cruz sólida y la cruz diagonal se encuentran en recta, y, por tanto, el punto y la cruz diagonal son opuestos. Dos caras opuestas nunca aparecen juntas en una vista del cubo, lo que descarta muchas opciones.
:::

:::teorema{#sviluppi-che-non-si-chiudono titolo="Disposiciones que no forman un cubo al plegarse"}
Seis cuadrados unidos a lo largo de sus bordes *no* siempre forman una red cúbica. Tres disposiciones comunes no se pliegan en un cubo:

- cuatro cuadrados forman un bloque $2 \times 2$;
- cinco cuadrados se encuentran en una fila recta;
- cuatro cuadrados se encuentran en una fila recta y los otros dos están unidos al mismo lado de la fila.

En el primer caso, cuatro caras se encuentran en el mismo punto, mientras que solo tres se encuentran en cada vértice de un cubo. En el segundo caso, cuatro caras en una fila se envuelven alrededor del cubo, y el quinto se superpone al primero. En el tercer caso, los dos cuadrados unidos al mismo lado terminan en la misma cara, dejando la otra cara descubierta.

::figura{tipo="sviluppo" schema="xx..|xxxx" celle="- | - | - | - | - | -" titolo="Una disposición que no permite formar un cubo al plegarla. Las dos caras superiores están al mismo lado de la fila de cuatro"}

::figura{tipo="sviluppo" schema="x...|xxxx|..x." celle="- | - | - | - | - | -" titolo="Un desarrollo que permite formar un cubo al plegarlo. Las dos caras exteriores a la fila están en lados opuestos"}
:::

:::teorema{#facce-attorno-a-un-vertice titolo="Caras que coinciden en un vértice"}
Si tres caras se tocan en un punto de la red, se encuentran en un vértice cuando el cubo está doblado y conservan su orden en sentido horario como se ve desde fuera del cubo. En un dibujo del cubo, las caras visibles son las caras superior, frontal y derecha. En sentido horario alrededor del vértice más cercano al espectador, el orden es superior, derecho, luego frontal.

En la cruz latina, el punto, el círculo y la cruz se encuentran en la esquina superior izquierda de la cruz. Su orden en sentido horario es círculo, punto, cruz. Por tanto, un cubo con el punto en la parte superior puede tener la cruz a la derecha y el círculo en frente. De este desarrollo *no se puede* obtener un cubo con el punto arriba, la cruz delante y el círculo a la derecha.

::figura{tipo="cubi" celle="punto / cerchio / croce pieno | punto / croce pieno / cerchio" etichette="sí,no" titolo="El primer cubo se puede obtener del desarrollo en forma de cruz latina. El segundo tiene las mismas tres caras en el orden inverso"}
:::

:::osservazione{#metodo-per-i-cubi titolo="Resolución de preguntas sobre cubos"}
Las preguntas que preguntan qué cubo se puede formar a partir de una red se pueden verificar en dos pasos.

1. Escribir los tres pares de caras opuestas en el margen y elimina los cubos que muestran ambas caras de cualquier par opuesto.
2. Para los cubos restantes, verifique el orden de las tres caras visibles alrededor del vértice. Si esas caras se encuentran en un punto de la red, lea su orden allí. Del opuesto, sigue las caras mientras doblas la red mentalmente hasta que se encuentren.
:::

## Recuento de figuras

:::teorema{#contare-triangoli titolo="Triángulos con un vértice común"}
Considerar un triángulo en el que los segmentos del vértice superior dividen la base en $k$ partes. Cada triángulo en la figura tiene el vértice superior y dos puntos finales en la base, elegidos de los $k + 1$ puntos de división. El número de pares de puntos es
$$
\frac{k\,(k + 1)}{2},
$$
Así que este es el número de triángulos. Con tres segmentos interiores, la base se divide en $k = 4$ partes y hay $\dfrac{4 \cdot 5}{2} = 10$ triángulos.

::figura{tipo="linee" segmenti="0,10,10,10;0,10,5,0;10,10,5,0;5,0,2.5,10;5,0,5,10;5,0,7.5,10" titolo="Tres segmentos del vértice dividen la base en $4$ partes, dando $10$ triángulos."}

El recuento también se puede verificar por el número de partes. Hay $4$ triángulos que consisten en una sola parte, $3$ que consisten en dos partes adyacentes, $2$ que consisten en tres partes, y el triángulo completo, para un total de $4 + 3 + 2 + 1 = 10$.
:::

:::teorema{#contare-quadrati titolo="Cuadrados en una cuadrícula"}
En una cuadrícula de $n \times n$ cuadrados pequeños, el número de cuadrados de longitud lateral $1$ es $n^2$. Para la longitud lateral $2$ el número es $(n-1)^2$, y así sucesivamente hasta el cuadrado entero. El número total de cuadrados es
$$
1^2 + 2^2 + \dots + n^2 .
$$
Esta regla se cumple porque la esquina superior izquierda de un cuadrado de longitud lateral $\ell$ puede ocupar $n - \ell + 1$ posiciones a lo largo de una fila y el mismo número a lo largo de una columna. En una cuadrícula $3 \times 3$ hay $9 + 4 + 1 = 14$ cuadrados. Contar solo los cuadrados pequeños da $9$.

::figura{tipo="linee" segmenti="1,1,10,1;1,4,10,4;1,7,10,7;1,10,10,10;1,1,1,10;4,1,4,10;7,1,7,10;10,1,10,10" titolo="Una rejilla $3 \times 3$: $9$ cuadrados de lado $1$, $4$ de lado $2$, y $1$ de lado $3$."}
:::

:::osservazione{#conteggio-ordinato titolo="Contar sistemáticamente"}
Cuando no hay un patrón regular, cuente las figuras por tamaño, comenzando con el más pequeño, y registre los subtotales en el margen. En un cuadrado con ambas diagonales dibujadas hay $4$ triángulos pequeños, cada uno con un lado del cuadrado, y $4$ triángulos formados por dos triángulos pequeños adyacentes, cada uno cubriendo la mitad del cuadrado. El número total de triángulos es $8$.

::figura{tipo="linee" segmenti="1,1,10,1;10,1,10,10;10,10,1,10;1,10,1,1;1,1,10,10;10,1,1,10" titolo="Un cuadrado con ambas diagonales dibujadas contiene $4$ triángulos pequeños y $4$ triángulos que cada uno cubre la mitad del cuadrado."}
:::

:::definizione{#costruzioni-di-cubetti titolo="Construcción por capas de cubos unitarios"}
Una estructura hecha de cubos idénticos puede ser descrita por una **vista superior**: una cuadrícula cuyas entradas dan el número de cubos apilados en cada columna. Cada cubo descansa sobre la mesa o sobre otro cubo, y, por tanto, el número en cada cuadrado es la altura de su pila. El número total de cubos es la suma de los números en la cuadrícula.

::figura{tipo="matrice" celle="lettera:2 | lettera:1 | lettera:3 | lettera:1 | lettera:0 | lettera:2 | lettera:3 | lettera:2 | lettera:1" titolo="Vista superior de una estructura en una base $3 \times 3$: el número en cada cuadrado es la altura de su pila"}

La estructura mostrada contiene $2 + 1 + 3 + 1 + 0 + 2 + 3 + 2 + 1 = 15$ unidades de cubos. Para completar un cubo $3 \times 3 \times 3$, que contiene $27$ unidades de cubo, se necesitan $27 - 15 = 12$ más. El mismo número se obtiene sumando, para cada cuadrado, la diferencia entre $3$ y el número mostrado.
:::

## Métodos rápidos para preguntas cronometradas

:::osservazione{#metodi-rapidi titolo="Notas en el margen y eliminación de opciones"}
Algunos hábitos consistentes hacen que las preguntas de razonamiento figural sean más rápidas de resolver.

- **Una característica a la vez**: compare las celdas primero por forma, luego por relleno, número, posición y orientación. Tenga en cuenta la regla para cada característica en el margen.
- **Eliminación**: para cada función, elimine las opciones que no tienen el valor requerido. Normalmente solo queda una opción después de dos características.
- **Período**: para las reglas cíclicas, encuentre el período y use el resto después de la división para determinar dónde estará la figura en una celda distante.
- **Matrices**: inferir la regla de las dos primeras filas y comprobar que hacia abajo las columnas también. Para las superposiciones, verifique lo que sucede con los elementos comunes.
- **Imágenes espejo**: mentalmente llevar una parte de referencia a su posición original y comprobar de qué lado está el resto de la figura.
- **Cubos**: primero verifica los pares opuestos de caras, luego el orden en sentido horario de las caras alrededor de un vértice.
- **Recuento**. Contar las figuras según su tamaño o el número de partes. Para una cuadrícula, use la suma de cuadrados.
:::
