---
titolo: "Magnitudes físicas y unidades de medida"
sommario: "Medidas en el SI, factores de conversión, notación científica y comprobación dimensional de las fórmulas."
---

Una medida consta de un número y una unidad, como en $2{,}4\,\mathrm m$. En este capítulo se estudia cómo se escribe una medida, cómo se pasa de una unidad a otra (por ejemplo, de $250\,\mathrm{cm}$ a $2{,}5\,\mathrm m$) y cómo se usan las unidades para comprobar una fórmula.

## Magnitudes y Sistema Internacional

:::definizione{#si titolo="Valor numérico y unidad"}
Una **magnitud física** es una propiedad de un objeto o de un fenómeno que se puede medir. La longitud de una mesa y la duración de una clase son magnitudes físicas. **Medir** significa comparar la magnitud con una **unidad de medida**, es decir, con una cantidad de referencia igual para todos, y contar cuántas veces cabe la unidad en la magnitud. Una mesa mide $2{,}4$ metros de largo cuando en su longitud caben dos metros enteros más cuatro décimas de metro.

El resultado se escribe $l=2{,}4\,\mathrm m$. En esta expresión,

- $l$ es la letra elegida para indicar la longitud,
- $2{,}4$ es el **valor numérico**, es decir, el número de veces que cabe la unidad en la magnitud,
- $\mathrm m$ es el símbolo de la unidad, que en este caso es el metro.

El número $2{,}4$ por sí solo no determina la longitud, porque $2{,}4\,\mathrm{cm}$ y $2{,}4\,\mathrm{km}$ son longitudes muy distintas. Al cambiar de unidad cambia el valor numérico y la longitud sigue siendo la misma.
:::

:::osservazione{#unita-base titolo="Unidades básicas y unidades derivadas"}
El **Sistema Internacional** (siglas **SI**) es el conjunto de unidades de medida adoptado en la ciencia y en casi todos los países. El SI establece siete **unidades básicas**, una para cada una de las siete magnitudes básicas. En este curso se usan a menudo tres de ellas.

- El metro (símbolo $\mathrm m$) para la longitud.
- El kilogramo (símbolo $\mathrm{kg}$) para la masa, es decir, para la cantidad de materia de un cuerpo.
- El segundo (símbolo $\mathrm s$) para el tiempo.

Las otras cuatro unidades básicas corresponden a la corriente eléctrica (amperio), la temperatura termodinámica, es decir, la temperatura medida en kelvin, la cantidad de sustancia (mol) y la intensidad luminosa (candela).

Una unidad **derivada** se obtiene multiplicando o dividiendo entre sí unidades básicas. Por ejemplo, la velocidad media en un tramo de carretera es la longitud del tramo dividida por el tiempo empleado en recorrerlo. Si se recorren $100\,\mathrm m$ en $20\,\mathrm s$, se obtiene
$$
\frac{100\,\mathrm m}{20\,\mathrm s}=5\,\mathrm{m/s}.
$$
La unidad $\mathrm{m/s}$ se lee «metros por segundo» y es derivada porque resulta de dividir el metro por el segundo.
:::

:::esempio{titolo="Lectura de una balanza"}
Una balanza indica $0{,}350\,\mathrm{kg}$. Esta lectura corresponde a la **masa** del objeto y el kilogramo es la unidad básica de masa. La última cifra que indica la balanza es la de las milésimas de kilogramo, es decir, la de los gramos.

El **peso** es la fuerza con la que un planeta atrae el objeto hacia su centro y se mide en **newtons** (símbolo $\mathrm N$). El **campo gravitatorio** de un planeta indica con qué fuerza atrae el planeta cada kilogramo de masa. Si se lleva el objeto a un planeta con un campo gravitatorio distinto, su masa sigue siendo $0{,}350\,\mathrm{kg}$ y su peso cambia. Así pues, las dos magnitudes también se distinguen por la unidad.
:::

:::osservazione{#simboli titolo="Cómo se escriben los símbolos"}
Para escribir una medida se indica el número, se deja un espacio y se añade el símbolo de la unidad, como en $7\,\mathrm{km}$. Las letras de un mismo símbolo se escriben juntas. El símbolo es el mismo en singular y en plural, por lo que se escribe $1\,\mathrm{km}$ y $7\,\mathrm{km}$.

Las mayúsculas y las minúsculas tienen significados distintos. En $\mathrm{mL}$, que significa mililitro, la L mayúscula indica el litro, mientras que la letra minúscula de $\mathrm m$ indica el metro.

Un espacio o un punto de multiplicación entre dos símbolos indica un producto de unidades. Por eso $\mathrm{ms}$ indica un milisegundo, es decir, una milésima de segundo, y $\mathrm{m\,s}$ indica el producto de un metro por un segundo.
:::

## Prefijos y conversiones lineales

:::definizione{#prefissi titolo="Múltiplos y submúltiplos"}
Una **potencia de diez** es un producto de factores todos iguales a $10$. El **exponente**, escrito arriba a la derecha, indica cuántos factores hay. Por ejemplo, $10^3=10\cdot10\cdot10=1000$. Si el exponente es negativo, se divide $1$ por la potencia con exponente positivo, por lo que $10^{-2}=\dfrac{1}{10^2}=\dfrac{1}{100}=0{,}01$.

Un **prefijo** es una parte de una palabra que se coloca delante del nombre de una unidad. El prefijo indica una potencia de diez que multiplica a la unidad. Se obtiene un **múltiplo** cuando la nueva unidad es mayor que la inicial y un **submúltiplo** cuando es menor.

| Prefijo | Símbolo | Valor | Ejemplo con el metro |
| --- | --- | --- | --- |
| kilo | $\mathrm k$ | $10^3=1000$ | $1\,\mathrm{km}=1000\,\mathrm m$ |
| deci | $\mathrm d$ | $10^{-1}=0{,}1$ | $1\,\mathrm{dm}=0{,}1\,\mathrm m$ |
| centi | $\mathrm c$ | $10^{-2}=0{,}01$ | $1\,\mathrm{cm}=0{,}01\,\mathrm m$ |
| mili | $\mathrm m$ | $10^{-3}=0{,}001$ | $1\,\mathrm{mm}=0{,}001\,\mathrm m$ |
| micro | $\mathrm{\mu}$ | $10^{-6}=0{,}000001$ | $1\,\mathrm{\mu m}=0{,}000001\,\mathrm m$ |

El símbolo $\mathrm{\mu}$ es la letra griega «mi». Un símbolo se lee en su totalidad. La primera letra indica el prefijo y el resto, la unidad. Por ejemplo, en $\mathrm{mm}$ la primera letra significa mili y la segunda, metro. Un milímetro equivale a una milésima de metro.

El mismo prefijo se aplica a cualquier unidad. Delante de gramo (símbolo $\mathrm g$), el prefijo kilo da lugar al kilogramo, por lo que $1\,\mathrm{kg}=1000\,\mathrm g$. Una masa de $700\,\mathrm g$ equivale, por tanto, a $\dfrac{700}{1000}\,\mathrm{kg}=0{,}7\,\mathrm{kg}$.
:::

::::teorema{#fattore-conversione titolo="Conversión mediante una razón unitaria"}
Un metro contiene cien centímetros, es decir, $1\,\mathrm m=100\,\mathrm{cm}$. Una longitud de $2{,}5\,\mathrm m$ está formada por $2{,}5$ tramos de $100\,\mathrm{cm}$, por lo que equivale a $2{,}5\cdot100\,\mathrm{cm}=250\,\mathrm{cm}$. En el sentido contrario se divide por $100$.

Sean $U$ y $W$ dos unidades de la misma magnitud y sea $c$ el número de unidades $W$ contenidas en una unidad $U$. Si $1\,U=c\,W$, el valor numérico de una magnitud expresada en $W$ es su valor en $U$ multiplicado por $c$. Para pasar de $W$ a $U$ se utiliza el factor **recíproco** $\dfrac{1}{c}$, es decir, se divide por $c$. El número $c$ es el **factor de conversión**. En el ejemplo, $U$ es el metro, $W$ es el centímetro y $c=100$.

Una **razón** es el resultado de una división. La fracción $\dfrac{100\,\mathrm{cm}}{1\,\mathrm m}$ tiene la misma longitud en el numerador y en el denominador, por lo que vale uno y se llama **razón unitaria**. Al multiplicar una medida por una razón unitaria, la magnitud sigue siendo la misma y cambia la unidad en la que se expresa.
$$
2{,}5\,\mathrm m\cdot\frac{100\,\mathrm{cm}}{1\,\mathrm m}=250\,\mathrm{cm}.
$$
Se cancela el metro y queda el centímetro.

:::dimostrazione
Las dos expresiones $1\,U$ y $c\,W$ indican la misma cantidad, por lo que su cociente es uno. Una medida $a\,U$ consta de $a$ unidades $U$. Al poner $c\,W$ en lugar de $1\,U$ en $a\,U$ se obtiene $a\cdot c\,W$, por lo que el valor numérico en $W$ es $a\cdot c$. Para el paso inverso se dividen por $c$ los dos **miembros** de la igualdad $1\,U=c\,W$, es decir, las expresiones situadas a la izquierda y a la derecha del signo igual. Se obtiene $1\,W=\dfrac{1}{c}\,U$, que es el valor de $1\,W$ expresado en $U$.
:::
::::

:::esempio{titolo="Medición de una misma longitud en dos escalas"}
Una tira de $250\,\mathrm{cm}$ mide $2{,}5\,\mathrm m$ porque $250\cdot\dfrac{1}{100}=2{,}5$. Para comprobar el sentido de la conversión se comparan las dos unidades. El metro es mayor que el centímetro, por lo que se necesitan menos metros que centímetros para cubrir la misma tira y el número disminuye.

En cambio, el milímetro es menor que el metro. Un metro contiene $1000\,\mathrm{mm}$, por lo que el producto $2{,}5\cdot1000$ da los milímetros a partir de la medida en metros. La tira mide $2500\,\mathrm{mm}$ y el número aumenta. En la gráfica, el punto A representa la tira.
:::

::grafico{f="0.01*x" xmin=0 xmax=300 ymin=0 ymax=3.1 punti="250,2.5,pieno,A" nomi="l (cm),l (m)" titolo="Lecturas de una misma longitud en centímetros y en metros"}

:::osservazione{#catena-unita titolo="Comprobación de una cadena de conversiones"}
Una **cadena de conversiones** es una conversión que se realiza en varios pasos, con una razón unitaria en cada paso. Antes de calcular, se comprueba la elección de los factores mediante las unidades. Por ejemplo, un calibre, es decir, un instrumento para medir espesores pequeños, indica $\ell=350\,\mathrm{\mu m}$. El símbolo $\ell$ es una ele cursiva e indica una longitud. El resultado debe anotarse en una tabla en centímetros. Se utilizan sucesivamente dos razones unitarias, obtenidas a partir de $1\,\mathrm{mm}=1000\,\mathrm{\mu m}$ y de $1\,\mathrm{cm}=10\,\mathrm{mm}$.
$$
\begin{aligned}
\ell
&=350\,\mathrm{\mu m}\cdot\dfrac{1\,\mathrm{mm}}{1000\,\mathrm{\mu m}}\\
&=0{,}350\,\mathrm{mm}\cdot\dfrac{1\,\mathrm{cm}}{10\,\mathrm{mm}}\\
&=0{,}0350\,\mathrm{cm}.
\end{aligned}
$$
En cada paso, la unidad de partida aparece también en el denominador, por lo que se cancela. Al final solo queda el centímetro, que es la unidad solicitada.

Se puede repetir el cálculo en un solo paso observando que un centímetro contiene $10\cdot1000=10000$ micrómetros. Al dividir $350$ por $10000$ se vuelve a obtener $0{,}0350$. El centímetro es mayor que el micrómetro, de modo que en la tabla el número de la columna de centímetros es menor que el de la columna de micrómetros. El esquema muestra los tres valores y las dos divisiones.

::grafico{assi=0 xmin=-1.2 xmax=22.4 ymin=-1.3 ymax=2.5 vettori="3.2,0,7.8,0,;12.3,0,17.0,0," punti="1,0,pieno;10,0,pieno;19.5,0,pieno" etichette="1,0.60,350 µm;10,0.60,0,350 mm;19.5,0.60,0,0350 cm;5.5,-0.60,÷ 1000;14.5,-0.60,÷ 10" titolo="El valor numérico disminuye a medida que aumenta la unidad elegida"}

En el cuaderno de una práctica de laboratorio, una misma magnitud aparece en unidades adecuadas para distintos instrumentos. Antes de copiar un dato en la columna solicitada, se identifica el tipo de unidad porque de él depende el factor.

- Una unidad **lineal** mide una longitud, como $\mathrm{cm}$.
- Una unidad **cuadrada** mide un área, como $\mathrm{cm}^2$ (centímetro cuadrado).
- Una unidad **cúbica** mide un volumen, como $\mathrm{cm}^3$ (centímetro cúbico).
- Una unidad es una **razón** cuando se obtiene al dividir dos unidades, como $\mathrm{m/min}$ (metros por minuto).

En la tabla se aplica este criterio a cuatro medidas que requieren factores distintos.

| Dato leído | Paso que se debe realizar | Valor en la columna de destino |
| --- | --- | --- |
| $350\,\mathrm{\mu m}$ | Un centímetro contiene $10000$ micrómetros. | $0{,}0350\,\mathrm{cm}$ |
| $3\,\mathrm{cm}^2$ | Un centímetro equivale a $10^{-2}\,\mathrm m$ en cada una de las dos direcciones. | $3\cdot10^{-4}\,\mathrm m^2$ |
| $40\,\mathrm{mL}$ | Cada mililitro equivale a un centímetro cúbico, es decir, a $10^{-6}\,\mathrm m^3$. | $4\cdot10^{-5}\,\mathrm m^3$ |
| $360\,\mathrm{m/min}$ | Se recorren los mismos $360\,\mathrm m$ en $60\,\mathrm s$. | $6\,\mathrm{m/s}$ |

En la última fila, el metro ya es la unidad solicitada para el numerador. La conversión afecta al minuto del denominador. Un minuto consta de sesenta segundos, por lo que en un segundo se recorre la sexagésima parte de los $360\,\mathrm m$, es decir, $\dfrac{360}{60}=6$ metros. El número disminuye porque el intervalo de referencia es ahora una sola de las sesenta partes en que se divide el minuto.
:::

## Superficies y volúmenes

::::teorema{#superfici-volumi titolo="Elevar también el factor de conversión"}
Para obtener un área se multiplican dos longitudes y para obtener un volumen se multiplican tres. Como $1\,\mathrm{cm}=10^{-2}\,\mathrm m$, se obtiene $1\,\mathrm{cm}^2=10^{-4}\,\mathrm m^2$ y $1\,\mathrm{cm}^3=10^{-6}\,\mathrm m^3$.

El centímetro cuadrado $\mathrm{cm}^2$ es el área de un cuadrado de un centímetro de lado. El centímetro cúbico $\mathrm{cm}^3$ es el volumen de un cubo de un centímetro de arista. Por ejemplo, una cartulina de $50\,\mathrm{cm}^2$ tiene un área de
$$
50\cdot10^{-4}\,\mathrm m^2=\frac{50}{10000}\,\mathrm m^2=0{,}005\,\mathrm m^2.
$$
En sentido contrario, $1\,\mathrm m^2=100\cdot100\,\mathrm{cm}^2=10000\,\mathrm{cm}^2$.

:::dimostrazione
En $1\,\mathrm{cm}^2$ se multiplican dos lados de un centímetro. Al sustituir cada lado por $10^{-2}\,\mathrm m$ se obtiene $10^{-2}\cdot10^{-2}\,\mathrm m^2$. Las potencias de diez se multiplican sumando sus exponentes, por lo que $10^{-2}\cdot10^{-2}=10^{-2-2}=10^{-4}$. Para el volumen se repite la misma operación con el tercer lado y se obtiene $10^{-2}\cdot10^{-2}\cdot10^{-2}=10^{-6}$. Los exponentes finales son, por tanto, $-4$ y $-6$, respectivamente.
:::
::::

:::esempio{titolo="Dos formas de calcular un área"}
Una hoja rectangular mide $20\,\mathrm{cm}$ por $15\,\mathrm{cm}$. Su área en metros cuadrados se puede calcular de dos formas.

- El primer método consiste en calcular el área en centímetros cuadrados, $A=20\,\mathrm{cm}\cdot15\,\mathrm{cm}=300\,\mathrm{cm}^2$, y utilizar el factor $10^{-4}$ para obtener $300\cdot10^{-4}\,\mathrm m^2=0{,}0300\,\mathrm m^2$.
- El segundo método consiste en convertir por separado las longitudes de los lados en $0{,}20\,\mathrm m$ y $0{,}15\,\mathrm m$. Su producto es $0{,}20\cdot0{,}15=0{,}0300$, por lo que se obtiene el mismo valor en metros cuadrados.

La coincidencia de los dos resultados confirma que el factor se ha aplicado a ambos lados del rectángulo.
:::

::grafico{assi=0 uguale=1 xmin=-3 xmax=24 ymin=-4 ymax=20 poligoni="0,0 20,0 20,15 0,15" etichette="10,-1.7,20 cm;22.1,7.5,15 cm;9.3,7.5,300 cm²" titolo="El área se obtiene multiplicando las longitudes de los dos lados medidas en la misma unidad"}

:::definizione{#capacita titolo="Litros y unidades cúbicas"}
La **capacidad** de un recipiente es el volumen que contiene cuando está lleno. El **litro** (símbolo $\mathrm L$) equivale a un decímetro cúbico, es decir, al volumen de un cubo de un decímetro de arista. Como $1\,\mathrm{dm}=0{,}1\,\mathrm m$, un decímetro cúbico equivale a $0{,}1\cdot0{,}1\cdot0{,}1\,\mathrm m^3=0{,}001\,\mathrm m^3$. Se deduce que $1\,\mathrm L=10^{-3}\,\mathrm m^3$ y que un metro cúbico contiene $1000$ litros.

El **mililitro** (símbolo $\mathrm{mL}$) es una milésima de litro. Un decímetro contiene $10\,\mathrm{cm}$, por lo que un litro equivale a $10\cdot10\cdot10\,\mathrm{cm}^3=1000\,\mathrm{cm}^3$. El mililitro es la milésima parte de este volumen, de modo que corresponde exactamente a un centímetro cúbico. Por tanto, se cumple $250\,\mathrm{mL}=250\,\mathrm{cm}^3=0{,}250\,\mathrm L$.

Estas igualdades permiten comparar una lectura de capacidad obtenida con un recipiente graduado, es decir, con marcas que indican los mililitros, y el volumen geométrico de un objeto, calculado a partir de sus medidas. En la gráfica, el punto A tiene el mismo valor en ambos ejes.
:::

::grafico{f="x" xmin=0 xmax=400 ymin=0 ymax=400 punti="250,250,pieno,A" nomi="V (mL),V (cm³)" titolo="Una misma lectura tiene el mismo valor numérico en mililitros y en centímetros cúbicos"}

:::esempio{#capienza-gradini titolo="Un depósito con dos secciones"}
La **sección** horizontal del depósito es la figura que se obtiene al cortarlo con un plano horizontal. La **cota** es la altura medida desde el fondo. El área de la sección es $300\,\mathrm{cm}^2$ en los primeros $5\,\mathrm{cm}$ de altura y $500\,\mathrm{cm}^2$ a cotas superiores. Se vierten $2{,}5\,\mathrm L$ de agua, es decir, $2500\,\mathrm{cm}^3$, y se busca el nivel $h$ que alcanza el agua.

En un tramo en el que la sección es la misma a cualquier altura, el volumen es el área de la sección multiplicada por la altura del tramo. Para elegir el área con la que se calcula el nivel, primero se busca el volumen $V_1$ necesario para llenar el tramo inferior. El volumen restante $V_2$ ocupa el tramo superior hasta una altura $h_2$, que se obtiene dividiendo $V_2$ por el área de la sección superior.
$$
\begin{aligned}
V_1 &= (300\,\mathrm{cm}^2)(5\,\mathrm{cm})=1500\,\mathrm{cm}^3,\\
V_2 &= 2500\,\mathrm{cm}^3-1500\,\mathrm{cm}^3=1000\,\mathrm{cm}^3,\\
h_2 &= \dfrac{1000\,\mathrm{cm}^3}{500\,\mathrm{cm}^2}=2\,\mathrm{cm}.
\end{aligned}
$$
El nivel final es, por tanto, $h=5\,\mathrm{cm}+2\,\mathrm{cm}=7\,\mathrm{cm}$. El primer volumen es menor que el vertido, de modo que el agua alcanza efectivamente la sección superior.

El producto de una sola área por la altura total solo sería válido si el depósito tuviera la misma sección a cualquier altura. La comprobación cambia si el volumen total es inferior a $1500\,\mathrm{cm}^3$, porque en ese caso solo interviene el área de la primera sección.

La gráfica muestra el volumen contenido, en litros, para cada nivel. Hasta $5\,\mathrm{cm}$, cada centímetro de nivel corresponde a $0{,}3\,\mathrm L$ y, por encima, a $0{,}5\,\mathrm L$. Por eso la línea asciende más deprisa, es decir, tiene una **pendiente** mayor.
:::

::grafico{linee="0,0 5,1.5 9,3.5" punti="5,1.5,pieno;7,2.5,pieno" xmin=0 xmax=10 ymin=0 ymax=4 nomi="h (cm),V (L)" titolo="La pendiente cambia a partir de 5 cm porque aumenta la sección del depósito"}

## Intervalos de tiempo

:::osservazione{#tempo titolo="Horas, minutos y segundos"}
Los símbolos de la hora, el minuto y el segundo son $\mathrm h$, $\mathrm{min}$ y $\mathrm s$. Un minuto contiene $60\,\mathrm s$ y una hora contiene $60\,\mathrm{min}$, por lo que $1\,\mathrm h=60\cdot60\,\mathrm s=3600\,\mathrm s$.

Cuando una duración incluye horas y minutos, se multiplica el número de horas por $3600$ y el de minutos por $60$. Ambos resultados se expresan en segundos y se suman. Por ejemplo, una duración de 2 horas y 15 minutos equivale a
$$
2\cdot3600\,\mathrm s+15\cdot60\,\mathrm s=7200\,\mathrm s+900\,\mathrm s=8100\,\mathrm s.
$$
Las horas y los minutos se cuentan de sesenta en sesenta, mientras que los prefijos siguen la escala decimal, es decir, las potencias de diez. Por eso $1\,\mathrm{ms}=10^{-3}\,\mathrm s$ y un segundo contiene mil milisegundos.
:::

:::esempio{titolo="Fracciones de hora y lecturas del reloj"}
El tiempo $1{,}25\,\mathrm h$ comprende una hora y $0{,}25$ horas. El número $0{,}25$ es igual a $\dfrac{25}{100}=\dfrac14$, por lo que $0{,}25$ horas equivalen a un cuarto de hora. Como $0{,}25\cdot60=15$, la duración es de una hora y quince minutos, es decir, de $60+15=75\,\mathrm{min}$.

En cambio, una lectura de 1 h 25 min representa $60+25=85\,\mathrm{min}$. La parte situada después de la coma en la expresión $1{,}25\,\mathrm h$ mide una fracción de hora en centésimas, mientras que un reloj indica por separado las horas y los minutos y cada minuto es una sexagésima parte de una hora.
:::

::grafico{assi=0 xmin=-5 xmax=100 ymin=-1 ymax=2 segmenti="0,0,60,0;60,0,75,0;75,0,85,0" punti="0,0;60,0;75,0;85,0" etichette="30,0.4,1 hora;66.8,0.7,15 min;80.4,-0.42,10 min" titolo="Al añadir un cuarto de hora se llega a 75 minutos. Al añadir 25 minutos se llega a 85"}

:::esempio{#tempo-campioni titolo="Lecturas e intervalos entre lecturas"}
Un sensor es un instrumento que registra medidas automáticamente. El sensor guarda una lectura al ponerse en marcha y otra cada $250\,\mathrm{ms}$. La última lectura guardada es la decimotercera.

Se indica con $n$ el número de orden de una lectura y con $t_n$ el instante en que se guarda, contado desde la puesta en marcha. La primera se realiza en $t_1=0$, la segunda en $t_2=250\,\mathrm{ms}$ y la tercera en $t_3=500\,\mathrm{ms}$. Cada lectura sigue a la anterior tras un intervalo, así que antes de la lectura número $n$ han transcurrido $n-1$ intervalos y la expresión general del instante es $t_n=(n-1)\cdot250\,\mathrm{ms}$. Por tanto, entre la primera y la última lectura transcurren
$$
t_{13}-t_1=12\cdot250\,\mathrm{ms}=3000\,\mathrm{ms}=3\,\mathrm s.
$$
Cada intervalo separa dos instantes consecutivos. Por eso el número de intervalos es inferior en una unidad al número de lecturas.

Si el sensor esperara a que transcurriera el primer intervalo antes de guardar la lectura inicial, cada lectura se desplazaría $250\,\mathrm{ms}$. La primera se efectuaría a los $250\,\mathrm{ms}$ y la decimotercera a los $13\cdot250\,\mathrm{ms}=3250\,\mathrm{ms}$ desde la puesta en marcha. El tiempo entre la primera y la última seguiría siendo $3250\,\mathrm{ms}-250\,\mathrm{ms}=3000\,\mathrm{ms}$. En la gráfica se señalan las tres primeras lecturas y la decimotercera.

::grafico{segmenti="1,0,13,3" xmin=0 xmax=14 ymin=0 ymax=4 punti="1,0,pieno;2,.25,pieno;3,.5,pieno;13,3,pieno" nomi="n,t (s)" titolo="La primera lectura tiene índice 1 y tiempo cero. La decimotercera se realiza 3 s después"}
:::

## Notación científica

:::definizione{#scientifica titolo="Separación del coeficiente y la potencia de diez"}
La **notación científica** consiste en escribir un número como producto de dos factores. El primero es un número $a$, llamado **coeficiente**, y el segundo es una potencia de diez $10^n$. Por ejemplo,
$$
42000=4{,}2\cdot10000=4{,}2\cdot10^4,\qquad
0{,}00042=\frac{4{,}2}{10000}=4{,}2\cdot10^{-4}.
$$
El exponente indica cuántos lugares se desplaza la coma para pasar del número al coeficiente. En $42000$ la coma se desplaza cuatro lugares hacia la izquierda y el exponente es $4$. En $0{,}00042$ se desplaza cuatro lugares hacia la derecha y el exponente es $-4$.

Un número distinto de cero en **notación científica normalizada** tiene la forma $a\cdot10^n$, con $1\leq \lvert a\rvert<10$ y $n$ entero. El símbolo $\lvert a\rvert$ es el valor absoluto de $a$, es decir, el número $a$ escrito sin signo. Un número entero es un número sin cifras después de la coma, como $-4$, $0$ o $4$. La condición exige, por tanto, que el coeficiente tenga una sola cifra antes de la coma y que esa cifra sea distinta de cero.

Las **cifras significativas** de una medida son las cifras que aportan información sobre su valor. El coeficiente indica las cifras significativas que se conservan en la expresión y la potencia de diez determina la posición de la coma. Si el número es negativo, el coeficiente es negativo y la potencia sigue siendo un factor positivo. Por ejemplo, $-42000=-4{,}2\cdot10^4$.
:::

:::osservazione{#calcoli-decimali titolo="Productos, cocientes y sumas"}
- **Producto.** Para multiplicar dos números en notación científica se multiplican los coeficientes y se suman los exponentes. Por ejemplo, $(2\cdot10^3)(4\cdot10^2)=(2\cdot4)\cdot10^{3+2}=8\cdot10^5$.
- **Cociente.** Para dividirlos se dividen los coeficientes y se restan los exponentes. Por ejemplo, $\dfrac{8\cdot10^5}{2\cdot10^3}=\dfrac82\cdot10^{5-3}=4\cdot10^2$.
- **Normalización.** Si el coeficiente queda fuera del intervalo de normalización, es decir, si es menor que $1$ o mayor o igual que $10$, se desplaza la coma y se compensa el cambio en el exponente. Por ejemplo, $(5\cdot10^3)(6\cdot10^2)=30\cdot10^5$. Al desplazar la coma un lugar hacia la izquierda, el coeficiente $30$ pasa a ser $3$, es decir, se divide por diez. Al aumentar el exponente en una unidad, la potencia se multiplica por diez, por lo que $30\cdot10^5=3\cdot10^6$.
- **Suma.** Para sumar dos números se escriben primero con la misma potencia de diez. De este modo, la suma de los coeficientes combina cantidades expresadas en la misma escala.
:::

:::esempio{titolo="Un exponente común"}
Se suman $3{,}4\cdot10^4$ y $8\cdot10^2$, es decir, $34000$ y $800$. Los **sumandos**, es decir, los números que se van a sumar, tienen distintas potencias de diez. Se expresa el segundo número como $0{,}08\cdot10^4$, desplazando la coma dos lugares hacia la izquierda y aumentando el exponente en dos unidades. La suma de los coeficientes es $3{,}4+0{,}08=3{,}48$, por lo que el resultado es $3{,}48\cdot10^4$, es decir, $34800$.

El **orden de magnitud** de un número es la potencia de diez de su expresión en notación científica normalizada. El segundo sumando tiene un orden de magnitud de $10^2$, cien veces menor que el del primero, que es $10^4$. Por tanto, el resultado se mantiene próximo a $3{,}4\cdot10^4$.
:::

:::esempio{#scarto-scientifico titolo="Resta de valores casi iguales"}
Una cinta entera mide $1{,}205\cdot10^4\,\mathrm{mm}$. Después de cortar y retirar un trozo, el tramo que queda mide $1{,}197\cdot10^4\,\mathrm{mm}$. La **diferencia** entre dos lecturas se obtiene restándolas y aquí corresponde a la longitud retirada. La diferencia entre dos valores de una magnitud se indica colocando la letra griega $\Delta$ («delta» mayúscula) delante del símbolo de la magnitud. Por ejemplo, si $s$ es un espesor, $\Delta s$ es la diferencia entre dos espesores. Las dos lecturas tienen la misma potencia de diez, por lo que los coeficientes se restan directamente.
$$
(1{,}205-1{,}197)\cdot10^4\,\mathrm{mm}
=0{,}008\cdot10^4\,\mathrm{mm}
=8\cdot10^1\,\mathrm{mm}.
$$
El trozo cortado mide $80\,\mathrm{mm}$.

**Redondear** un número a las centésimas significa sustituirlo por el número con dos cifras decimales más próximo. En caso de empate se elige el mayor. Se compara el resultado anterior con el que se obtiene al redondear primero los coeficientes. El coeficiente $1{,}205$ está a medio camino entre $1{,}20$ y $1{,}21$ y pasa a ser $1{,}21$, mientras que $1{,}197$ pasa a ser $1{,}20$. En ese caso se calcula $1{,}21-1{,}20=0{,}01$ y se obtienen $0{,}01\cdot10^4\,\mathrm{mm}=100\,\mathrm{mm}$.

El redondeo modifica las dos medidas en $50\,\mathrm{mm}$ y $30\,\mathrm{mm}$, cantidades pequeñas comparadas con los aproximadamente $12000\,\mathrm{mm}$ de cada lectura. La diferencia entre las lecturas es mucho menor que las medidas, de modo que los $20\,\mathrm{mm}$ que separan ambas correcciones hacen que pase de $80\,\mathrm{mm}$ a $100\,\mathrm{mm}$. Al dejar el redondeo para el resultado final, la resta se efectúa con todas las cifras de las lecturas.
:::

## Unidades derivadas y dimensiones

:::definizione{#dimensioni titolo="Las operaciones con las unidades"}
La **dimensión** de una magnitud es el tipo de magnitud de que se trata (longitud, masa, tiempo o una combinación de estas), independientemente de la unidad elegida. Un área tiene dimensión de longitud al cuadrado, tanto en metros cuadrados como en centímetros cuadrados. Una velocidad tiene dimensión de longitud dividida por tiempo, tanto en metros por segundo como en kilómetros por hora.

Con las unidades se realizan las mismas operaciones que con los números junto a los que se escriben. La **densidad** de un cuerpo es su masa dividida por su volumen. Para un cuerpo de masa $10\,\mathrm{kg}$ y volumen $2\,\mathrm m^3$ se obtiene
$$
\frac{10\,\mathrm{kg}}{2\,\mathrm m^3}=5\,\mathrm{kg/m^3}.
$$
En el cociente entre una masa en kilogramos y un volumen en metros cúbicos, las unidades dan $\mathrm{kg/m^3}$, que se lee «kilogramos por metro cúbico». Así se obtiene la unidad de densidad del SI.

La **frecuencia** es el número de sucesos que se producen en un segundo. Se mide en **hercios** (símbolo $\mathrm{Hz}$) y $1\,\mathrm{Hz}$ corresponde a un suceso por segundo. Por ejemplo, $12$ latidos en $4\,\mathrm s$ dan $\dfrac{12}{4}=3\,\mathrm{Hz}$.

El **caudal** es el volumen de líquido recogido en un segundo, es decir, el volumen dividido por el tiempo. Por ejemplo, $6\,\mathrm L$ recogidos en $3\,\mathrm s$ dan $\dfrac{6\,\mathrm L}{3\,\mathrm s}=2\,\mathrm{L/s}$. En el SI el caudal se mide en $\mathrm{m^3/s}$.

Un número que cuenta objetos o repeticiones carece de unidad y se dice que es **adimensional**. Por ejemplo, con $5$ vueltas de un hilo de $2\,\mathrm m$ de longitud cada una, la longitud total es $5\cdot2\,\mathrm m=10\,\mathrm m$. La unidad del resultado procede de los metros de una vuelta.
:::

:::esempio{#unit-composte titolo="Una velocidad con un numerador y un denominador"}
Una velocidad de $72\,\mathrm{km/h}$ corresponde a $72\,\mathrm{km}$ recorridos en una hora. Para convertirla en metros por segundo se sustituye el kilómetro por $1000\,\mathrm m$ y la hora por $3600\,\mathrm s$.
$$
72\,\frac{\mathrm{km}}{\mathrm h}
=\frac{72\cdot1000\,\mathrm m}{3600\,\mathrm s}
=\frac{72000}{3600}\,\mathrm{m/s}
=20\,\mathrm{m/s}.
$$
El factor de la hora se coloca en el denominador porque la hora ya aparecía allí en la expresión inicial. Como comprobación, un móvil que se desplaza a $20\,\mathrm{m/s}$ recorre $20\cdot3600=72000\,\mathrm m$ en una hora, es decir, $72\,\mathrm{km}$.
:::

:::attenzione{#test-dimensionale titolo="Una condición necesaria"}
Una igualdad física solo es válida si los dos miembros tienen la misma dimensión. La **comprobación dimensional** de una fórmula consiste en verificar esta propiedad.

Sean $b$ la base y $h$ la altura de un rectángulo, ambas longitudes. Para el área $A$ se descarta una fórmula como $A=b+h$, porque la suma de dos longitudes es una longitud, en metros, mientras que un área se mide en metros cuadrados.

En cambio, la fórmula $A=2bh$ tiene la dimensión de un área porque el producto de dos longitudes se expresa en metros cuadrados y el número $2$ carece de unidad. Sin embargo, para un rectángulo daría el doble del valor correcto. Con $b=3\,\mathrm m$ y $h=2\,\mathrm m$ se obtendrían $12\,\mathrm m^2$, mientras que el área es $3\,\mathrm m\cdot2\,\mathrm m=6\,\mathrm m^2$.

La igualdad de dimensiones en ambos miembros es, por tanto, una condición *necesaria*. Toda fórmula correcta la cumple y también la cumplen algunas fórmulas incorrectas. La comprobación dimensional permite detectar errores en la estructura de la fórmula, como una suma en lugar de un producto. El factor numérico lo determina la geometría o la ley física.
:::

:::osservazione{#termini-omogenei titolo="Las unidades de los coeficientes de una suma"}
Dos magnitudes son **homogéneas** cuando son del mismo tipo, como dos longitudes o dos tiempos. En una suma, todos los **términos**, es decir, los sumandos, son magnitudes homogéneas.

Un modelo, es decir, una fórmula que describe cómo varía una magnitud, expresa una longitud mediante $\ell=\ell_0+bt+ct^2$, donde $t$ es el tiempo. El símbolo $\ell_0$ se lee «ele sub cero» e indica la longitud en el instante $t=0$. Las letras $b$ y $c$ son los **coeficientes**, es decir, números fijos que multiplican a $t$ y $t^2$. Las expresiones $bt$ y $ct^2$ indican los productos $b\cdot t$ y $c\cdot t^2$.

Cada término de la suma debe tener dimensión de longitud. El término inicial $\ell_0$ ya es una longitud. En el término $bt$, la unidad de $b$ se multiplica por segundos y el resultado debe expresarse en metros. Para que esto ocurra, $b$ debe tener como unidad $\mathrm{m/s}$. Por el mismo motivo, $c$ tiene como unidad $\mathrm{m/s^2}$, es decir, metros divididos por segundos al cuadrado.
$$
[\ell_0]=\mathrm m,\qquad
[bt]=\dfrac{\mathrm m}{\mathrm s}\cdot\mathrm s=\mathrm m,\qquad
[ct^2]=\dfrac{\mathrm m}{\mathrm s^2}\cdot\mathrm s^2=\mathrm m.
$$
Los corchetes indican aquí la unidad de cada término. Con $\ell_0=3\,\mathrm m$, $b=2\,\mathrm{m/s}$ y $c=1\,\mathrm{m/s^2}$, al cabo de $2\,\mathrm s$ las tres contribuciones valen $3\,\mathrm m$, $2\,\mathrm{m/s}\cdot2\,\mathrm s=4\,\mathrm m$ y $1\,\mathrm{m/s^2}\cdot4\,\mathrm s^2=4\,\mathrm m$. La suma $11\,\mathrm m$ tiene sentido porque se suman tres longitudes. Si en la ficha de datos $c$ se expresara en $\mathrm{m/s}$, el término final tendría como unidad $\dfrac{\mathrm m}{\mathrm s}\cdot\mathrm s^2=\mathrm{m\,s}$, que es distinta del metro. Por tanto, el modelo y la ficha serían incompatibles.

En la gráfica se representan los tres términos y su suma.

::grafico{f="3+2*x+x*x;2*x;x*x" xmin=0 xmax=3 ymin=0 ymax=19 linee="0,3 3,3" punti="2,11,pieno" nomi="t (s),l (m)" etichette="2.25,2.16,término inicial 3 m" legenda="\text{suma};\text{término lineal};\text{término cuadrático}" titolo="Tres contribuciones expresadas en metros dan 11 m a los 2 s"}
:::

## Sumas y comparaciones

:::osservazione{#confronti titolo="Primero, una unidad común"}
Dos medidas de la misma magnitud se suman o se comparan directamente cuando se expresan en la misma unidad. Para añadir $35\,\mathrm{cm}$ a $2\,\mathrm m$, se convierten los centímetros en $0{,}35\,\mathrm m$. La suma es $2\,\mathrm m+0{,}35\,\mathrm m=2{,}35\,\mathrm m$. Del mismo modo, $0{,}8\,\mathrm m$ es mayor que $75\,\mathrm{cm}$ porque equivale a $80\,\mathrm{cm}$.

En los cocientes entre magnitudes homogéneas, las unidades se cancelan tras la conversión y queda un número adimensional. Por ejemplo, $50\,\mathrm{cm}$ es la cuarta parte de $2\,\mathrm m$ porque, en metros, el cociente es $\dfrac{0{,}5}{2}=0{,}25=\dfrac14$.
:::

:::esempio{titolo="De la medida a la parte utilizada"}
De un rollo de $3\,\mathrm m$ de longitud se cortan primero $70\,\mathrm{cm}$ y luego $800\,\mathrm{mm}$. Ambos cortes representan longitudes. En metros equivalen a $0{,}70$ y $0{,}80$, por lo que la parte utilizada es $0{,}70\,\mathrm m+0{,}80\,\mathrm m=1{,}50\,\mathrm m$. La parte restante es $3\,\mathrm m-1{,}50\,\mathrm m=1{,}50\,\mathrm m$, es decir, la mitad del rollo.

Al dividir por la longitud inicial se obtiene una fracción adimensional, ya que los metros se cancelan, y su valor es $\dfrac{1{,}50}{3}=0{,}50$. Un **porcentaje** es una fracción con denominador cien. El factor cien expresa la fracción como porcentaje, por lo que $0{,}50=\dfrac{50}{100}=50\%$.
:::

::grafico{assi=0 xmin=-0.1 xmax=3.2 ymin=-0.8 ymax=2 segmenti="0,0,0.7,0;0.7,0,1.5,0;1.5,0,3,0" punti="0,0;0.7,0;1.5,0;3,0" etichette="0.37,0.38,70 cm;1.1,0.38,800 mm;2.24,0.38,1,50 m restantes" titolo="Los dos trozos cortados y el tramo restante, todos representados en la escala en metros"}

:::osservazione{#rapporto-percentuale titolo="Distinción entre fracción y unidad"}
Una botella de $750\,\mathrm{mL}$ contiene $0{,}45\,\mathrm L$. La fracción llena $f$ es el volumen presente dividido por la capacidad. Para calcularla, se expresan el volumen presente y la capacidad en la misma unidad y se escribe $0{,}45\,\mathrm L=450\,\mathrm{mL}$.
$$
f=\dfrac{450\,\mathrm{mL}}{750\,\mathrm{mL}}=0{,}60=60\%.
$$
En el cociente se cancela el símbolo de la unidad. Si se cambia de unidad en el numerador y en el denominador, ambos valores numéricos se multiplican por el mismo factor y la fracción permanece invariable.

El volumen disponible corresponde a la fracción complementaria, es decir, a lo que falta para llegar a $1$, que es $1-0{,}60=0{,}40$. Para pasar del $40\%$ a un volumen se multiplica esta fracción por la capacidad, con lo que se obtiene $0{,}40\cdot750\,\mathrm{mL}=300\,\mathrm{mL}$. El cociente indica qué parte queda libre y es un número adimensional, mientras que el producto da la medida física del volumen en mililitros.

::grafico{assi=0 xmin=-2 xmax=13 ymin=-1 ymax=11 poligoni="0,0 6,0 6,10 0,10;0,0 6,0 6,6 0,6" segmenti="6,6,9,6;6,10,9,10" etichette="3,3,450 mL;3,8,300 mL;10,10,750 mL;10,6,450 mL" titolo="El esquema representa un recipiente de sección constante con 450 mL de una capacidad de 750 mL"}
:::
