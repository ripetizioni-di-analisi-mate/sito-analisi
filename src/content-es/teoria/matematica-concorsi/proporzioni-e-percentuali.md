---
titolo: "Razones, proporciones y porcentajes"
sommario: "Cómo calcular razones y proporciones, reconocer la proporcionalidad directa e inversa, repartir una cantidad proporcionalmente y resolver problemas de porcentajes, descuentos, aumentos, IVA y variaciones sucesivas."
---

## Razones

:::definizione{#rapporto titolo="Razón de dos números"}
La **razón** de dos números $a$ y $b$, con $b \neq 0$, es el cociente $\dfrac{a}{b}$. También se puede escribir $a : b$ y leer "$a$ a $b$". La relación dice cuántas veces $a$ contiene $b$, o qué fracción de $b$ se representa por $a$. Multiplicar o dividir ambos términos por el mismo número distinto de cero conserva la relación, y, por tanto, se puede expresar en forma más simple. En un grupo de $12$ hombres y $18$ mujeres, la proporción de hombres a mujeres es
$$
\frac{12}{18} = \frac{2}{3},
$$
Así que hay $2$ hombres por cada $3$ mujeres. La proporción de hombres respecto al número total de personas es de $\dfrac{12}{30} = \dfrac{2}{5}$. Las dos relaciones difieren, y, por tanto, la respuesta depende de qué cantidades se están comparando.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,2 0,2" linee="0,0 30,0 30,2 0,2 0,0;12,0 12,2" etichette="6,0.8,12 hombres;21,0.8,18 mujeres;15,3.2,30 personas" xmin=-1 xmax=31 ymin=-1 ymax=4.5 titolo="En un grupo de $30$ personas, la proporción de hombres a mujeres es de $\dfrac{12}{18} = \dfrac{2}{3}$, y la proporción de hombres al número total de personas es de $\dfrac{12}{30} = \dfrac{2}{5}$."}

:::

:::esempio{titolo="Escala de un mapa"}
La **escala** de un mapa es la relación entre una distancia en el mapa y la distancia correspondiente en el suelo. En un mapa con escala $1 : 25\,000$, cada centímetro en el mapa representa $25\,000$ centímetros en el suelo, o $250$ metros. Dos puntos separados $4$ cm en el mapa están por tanto tan separados en el suelo.
$$
4 \cdot 25\,000\ \text{cm} = 100\,000\ \text{cm} = 1\ \text{km} .
$$
Para convertir centímetros a kilómetros, divida por $100\,000$ porque $1$ km $= 1000$ m $= 100\,000$ cm.
:::

## Proporciones

::::teorema{#proprieta-fondamentale titolo="Propiedad de los productos cruzados"}
Una **proporción** indica que dos proporciones son iguales,
$$
a : b = c : d ,
$$
donde $a$ y $d$ son los **extremos** y $b$ y $c$ son los **medios**. En cada proporción, el producto de los medios es igual al producto de los extremos.
$$
a : b = c : d \iff a \cdot d = b \cdot c .
$$
Esta propiedad se puede utilizar para encontrar un término que falta. En la proporción $3 : 4 = 15 : x$, se deduce que $3 \cdot x = 4 \cdot 15$, por lo que
$$
x = \frac{4 \cdot 15}{3} = 20 .
$$
Para encontrar una media que falta, multiplica los extremos y divide por la otra media. Para encontrar un extremo que falta, multiplica los medios y divide por el otro extremo.

:::dimostrazione
La proporción dice que $\dfrac{a}{b} = \dfrac{c}{d}$. Multiplicando ambos lados por $b \cdot d$, que es distinto de cero, da $a \cdot d = c \cdot b$. Por el contrario, si $a \cdot d = b \cdot c$, dividir ambos lados por $b \cdot d$ da $\dfrac{a}{b} = \dfrac{c}{d}$.
:::
::::

:::teorema{#proprieta-del-comporre titolo="Propiedad de la suma en las proporciones"}
Si $a : b = c : d$, donde $a$ y $c$ son distintos de cero, entonces
$$
(a + b) : a = (c + d) : c
\qquad\text{y}\qquad
(a + b) : b = (c + d) : d .
$$
La expansión de los productos cruzados demuestra esta propiedad. Ayuda cuando se conoce la relación de dos cantidades y su suma. Para dividir $120$ en dos partes $x$ y $y$ con $x : y = 3 : 5$, escriba $(x + y) : x = (3 + 5) : 3$ o $120 : x = 8 : 3$. Esto da $x = \dfrac{120 \cdot 3}{8} = 45$, y, por tanto, $y = 120 - 45 = 75$. Contar partes iguales da el mismo resultado. Dividir $120$ en $3 + 5 = 8$ partes iguales de $15$ cada una. La parte $x$ tiene $3$ partes, y $y$ tiene $5$.
:::

## Proporcionalidad directa e inversa

:::definizione{#grandezze-direttamente-proporzionali titolo="Magnitudes directamente proporcionales"}
Dos magnitudes son **directamente proporcionales** si su razón es constante. Doblar uno dobla al otro, y triplicar uno triplica al otro. Si $x$ y $y$ son directamente proporcionales, entonces $y = k\,x$ para alguna constante $k$, y el gráfico de $y$ como una función de $x$ es una línea a través del origen. Los ejemplos incluyen el peso de los bienes y su precio total a un precio fijo por unidad, y la distancia y el tiempo a una rapidez constante. Si $3$ kg de manzanas cuestan $7{,}50$ euros, un kilogramo cuesta $2{,}50$ euros y $5$ kg cuesta $12{,}50$ euros.

::grafico{f="2.5*x+0*sqrt(x)" punti="3,7.5,pieno;5,12.5,pieno" segmenti="3,0,3,7.5;5,0,5,12.5" xmin=-1 xmax=7 ymin=-2 ymax=18 nomi="kg,€" legenda="y = 2{,}5\,x" titolo="Precio en función del peso a $2{,}50$ euros por kilogramo. El gráfico es una recta que pasa por el origen porque las dos cantidades son directamente proporcionales"}

:::

:::definizione{#grandezze-inversamente-proporzionali titolo="Magnitudes inversamente proporcionales"}
Dos magnitudes son **inversamente proporcionales** si su producto es constante. Duplicando una mitad la otra. Si $x$ y $y$ son inversamente proporcionales, entonces $x \cdot y = k$ para alguna constante $k$, o $y = \dfrac{k}{x}$, y el gráfico es una rama de una hipérbola. Los ejemplos incluyen el número de trabajadores y el tiempo necesario para completar un trabajo fijo a la misma rapidez por trabajador, y la rapidez y el tiempo de viaje en una distancia fija. Si $6$ trabajadores tardan $10$ días, el trabajo requiere $6 \cdot 10 = 60$ días de trabajo, y, por tanto, $4$ trabajadores toman $\dfrac{60}{4} = 15$ días.

::grafico{f="60/x+0*sqrt(x)" punti="4,15,pieno;6,10,pieno;10,6,pieno" xmin=-2 xmax=18 ymin=-4 ymax=36 nomi="x,y" legenda="y = \dfrac{60}{x}" titolo="Días de trabajo $y$ en función del número de trabajadores $x$ para una tarea que requiere $60$ jornadas de trabajo. El producto de ambas magnitudes es constante"}

:::

:::osservazione{#regola-del-tre titolo="La regla de tres"}
Cuando dos cantidades varían proporcionalmente, tres valores conocidos determinan una cuarta a través de una proporción. Este método se llama la **regla de tres**.

- Si las cantidades son directamente proporcionales, los valores correspondientes tienen la misma relación. Si $5$ cuadernos cuestan $7{,}50$ euros, $12$ cuestan $x$, donde $5 : 7{,}50 = 12 : x$, dando $x = 18$ euros.
- Si las cantidades son inversamente proporcionales, iguala los productos. Si $4$ grifos idénticos llenan un depósito en $6$ horas, entonces $3$ grifos lo llenan en $x$ horas, donde $4 \cdot 6 = 3 \cdot x$, dando $x = 8$ horas.

Antes de calcular, decide qué relación se aplica preguntando si aumentar una cantidad aumenta o disminuye la otra. Más grifos significan menos tiempo, y, por tanto, el resultado debe ser inferior a $6$ horas con más grifos y mayor con menos.
:::

## Reparto proporcional

:::definizione{#ripartizione-diretta titolo="Reparto de una cantidad en proporción directa"}
Repartir una cantidad $S$ en partes **directamente proporcionales** a los números $a$, $b$ y $c$ significa dividirla en tres partes $x$, $y$ y $z$ tales que
$$
x : a = y : b = z : c
\qquad\text{y}\qquad
x + y + z = S .
$$
Dividir $S$ por la suma $a + b + c$ para encontrar el valor de una parte. Multiplicar por cada número para obtener $x = \dfrac{S}{a + b + c} \cdot a$ y usa el mismo método para $y$ y $z$. Para dividir $900$ euros en proporción a $2$, $3$ y $4$, calcule $\dfrac{900}{9} = 100$. Las partes son de $200$, $300$ y $400$ euros. Para comprobarlo, las partes deben sumar $S$.

::grafico{assi=0 uguale=1 poligoni="2,0 5,0 5,2 2,2" linee="0,0 9,0 9,2 0,2 0,0;2,0 2,2;5,0 5,2" etichette="1,0.8,200 €;3.5,0.8,300 €;7,0.8,400 €;1,2.8,2 partes;3.5,2.8,3 partes;7,2.8,4 partes" xmin=-1 xmax=10 ymin=-1 ymax=4 titolo="$900$ euros divididos en proporción directa a $2$, $3$ y $4$, usando nueve partes iguales por valor de $100$ euros cada una"}

:::

:::definizione{#ripartizione-inversa titolo="Reparto de una cantidad en proporción inversa"}
Repartir $S$ en partes **inversamente proporcionales** a $a$, $b$ y $c$ significa repartirla en proporción directa a los inversos $\dfrac{1}{a}$, $\dfrac{1}{b}$ y $\dfrac{1}{c}$. Para evitar calcular con fracciones, escriba los recíprocos con un denominador común y use sus numeradores. Para dividir $600$ euros en proporción inversa a $2$, $3$ y $6$, escriba los recíprocos con el denominador $6$.
$$
\frac{1}{2} = \frac{3}{6},
\qquad
\frac{1}{3} = \frac{2}{6},
\qquad
\frac{1}{6} = \frac{1}{6},
$$
Por tanto, las partes son directamente proporcionales a $3$, $2$ y $1$. Dado que $\dfrac{600}{6} = 100$, las partes son de $300$, $200$ y $100$ euros. El número más pequeño de los números originales obtiene la mayor parte.

::grafico{assi=0 uguale=1 poligoni="6,0 10,0 10,2 6,2" linee="0,0 12,0 12,2 0,2 0,0;6,0 6,2;10,0 10,2" etichette="3,0.8,300 €;8,0.8,200 €;10.3,0.8,100 €;3,2.6,número 2;8,2.6,número 3;10.5,2.6,número 6" xmin=-1 xmax=13 ymin=-1 ymax=4 titolo="$600$ euros divididos en proporción inversa a $2$, $3$ y $6$. De las seis partes iguales, $100$ euros cada una, tres van a $2$, dos a $3$ y una a $6$"}

:::

## Porcentajes

:::definizione{#percentuale titolo="Porcentaje"}
Un **porcentaje** es una relación con el denominador $100$. La notación $p\%$ significa $\dfrac{p}{100}$. Así, $p\%$ de un número $N$ es
$$
\frac{p}{100} \cdot N .
$$
Dados dos de las tres cantidades $p$, $N$ y la parte $P = \dfrac{p}{100} \cdot N$, un problema porcentual pide el tercero.

- $15\%$ de $80$ es $\dfrac{15}{100} \cdot 80 = 12$.
- $18$ es $p\%$ de $72$, donde $p = \dfrac{18}{72} \cdot 100 = 25$, dando $25\%$.
- $30$ es $12\%$ de $N = \dfrac{30 \cdot 100}{12} = 250$.

Las tres fórmulas provienen de la proporción $P : N = p : 100$, resueltas para una incógnita diferente cada vez.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,2 0,2" linee="0,0 80,0 80,2 0,2 0,0" etichette="6,3.2,12;40,0.8,80 (100%);6,-1.2,15%" xmin=-5 xmax=85 ymin=-2.5 ymax=4.5 titolo="$15\%$ de $80$ es la parte sombreada, $\dfrac{15}{100} \cdot 80 = 12$"}

:::

:::osservazione{#percentuali-e-frazioni titolo="Porcentajes y fracciones"}
Reconocer las fracciones simples que corresponden a porcentajes comunes puede acortar muchos cálculos.
$$
50\% = \frac{1}{2},
\qquad
25\% = \frac{1}{4},
\qquad
20\% = \frac{1}{5},
\qquad
10\% = \frac{1}{10},
\qquad
12{,}5\% = \frac{1}{8},
\qquad
75\% = \frac{3}{4} .
$$
Por tanto, $25\%$ de $360$ es $\dfrac{360}{4} = 90$. Para encontrar $10\%$ de un número, mueva la coma decimal un lugar a la izquierda. Para $1\%$, muévalo dos lugares. Por ejemplo, $10\%$ de $345$ es $34{,}5$, y $1\%$ es $3{,}45$. Otros porcentajes se derivan de estos. Por ejemplo, $15\%$ es $10\%$ más la mitad de nuevo.
:::

## Incrementos, descuentos e IVA

:::teorema{#aumenti-e-sconti titolo="Aumentos porcentuales y descuentos"}
Un aumento de $p\%$ multiplica un valor por $1 + \dfrac{p}{100}$. Un descuento de $p\%$ multiplica por $1 - \dfrac{p}{100}$.
$$
V_{\text{nuevo}} = V \cdot \left( 1 + \frac{p}{100} \right),
\qquad
V_{\text{rebajado}} = V \cdot \left( 1 - \frac{p}{100} \right) .
$$
Aumentar $V$ por $p\%$ significa añadir a $V$ la cantidad $\dfrac{p}{100} \cdot V$. Factorizar $V$ da la primera fórmula. Para un descuento, resta esa cantidad. Un precio de $80$ euros aumentado en $15\%$ se convierte en $80 \cdot 1{,}15 = 92$ euros. Un precio de $45$ euros descontado por $20\%$ se convierte en $45 \cdot 0{,}8 = 36$ euros. El número por el que multiplicas, como $1{,}15$ o $0{,}8$, es el **multiplicador**.

::grafico{f="1.2*x+0*sqrt(x);0.8*x+0*sqrt(x)" punti="50,60,pieno;50,40,pieno" segmenti="50,0,50,60" xmin=-10 xmax=90 ymin=-10 ymax=90 nomi="x,y" legenda="y = 1{,}2\,x;y = 0{,}8\,x" titolo="Un aumento de $20\%$ multiplica el precio $x$ por $1{,}2$. Un descuento de $20\%$ lo multiplica por $0{,}8$. Un precio de $50$ euros se convierte en $60$ euros o $40$ euros, respectivamente"}

:::

:::esempio{titolo="Cálculo de precios con y sin IVA"}
El impuesto sobre el valor añadido (IVA) es un porcentaje que se añade al precio antes de impuestos, denominado **base imponible**. A un tipo de $22\%$, se convierte en un importe imponible de $150$ euros
$$
150 \cdot 1{,}22 = 183 \text{ euros} .
$$
El cálculo inverso, **quitar el IVA**, parte del precio con IVA y lo divide entre el factor multiplicativo para obtener la base imponible. Un precio de $244$ euros IVA incluido tiene un importe imponible de $\dfrac{244}{1{,}22} = 200$ euros e IVA de $44$ euros. Restarle $22\%$ del precio final daría la cantidad imponible equivocada porque la tasa $22\%$ se aplica al precio antes de impuestos. Restar $22\%$ de $244$ euros daría $190{,}32$ euros, lo cual es incorrecto.

::grafico{assi=0 uguale=1 poligoni="200,0 244,0 244,2 200,2" linee="0,0 244,0 244,2 0,2 0,0;200,0 200,2" etichette="100,0.8,base imponible 200;222,3.2,IVA 44;122,-1.2,precio con IVA 244" xmin=-10 xmax=254 ymin=-2.5 ymax=4.5 titolo="Precio de $244$ euros con el IVA del $22\%$ incluido. La base imponible es de $\dfrac{244}{1{,}22} = 200$ euros y el IVA sobre esa cantidad es de $44$ euros"}

:::

## Variaciones porcentuales

:::definizione{#variazione-percentuale titolo="Variación porcentual"}
Cuando una cantidad cambia de $V_1 > 0$ a $V_2$, su **cambio porcentual** es
$$
\frac{V_2 - V_1}{V_1} \cdot 100\% .
$$
Siempre divida por el valor *inicial*. El cambio porcentual es positivo para un aumento y negativo para una disminución. Una suscripción que sube de $40$ a $46$ euros aumenta en $\dfrac{6}{40} \cdot 100\% = 15\%$. Un precio que cae de $64$ a $48$ euros disminuye en $\dfrac{16}{64} \cdot 100\% = 25\%$.
:::

:::teorema{#variazioni-successive titolo="Variaciones porcentuales sucesivas"}
Cuando un valor sufre dos cambios porcentuales sucesivos, multiplique por ambos multiplicadores para encontrar el valor final.
$$
V_{\text{final}} = V \cdot \left( 1 \pm \frac{p}{100} \right) \cdot \left( 1 \pm \frac{q}{100} \right) .
$$
El segundo cambio se aplica al valor después del primer cambio, y, por tanto, multiplica los factores. Sumar los porcentajes sería usar la base equivocada. Los sucesivos descuentos de $10\%$ y $20\%$ dan el multiplicador $0{,}9 \cdot 0{,}8 = 0{,}72$, para un descuento total de $28\%$ en lugar de $30\%$. Una población que crece por $5\%$ durante dos años consecutivos se multiplica por $1{,}05^{2} = 1{,}1025$, y, por tanto, su crecimiento general es de $10{,}25\%$.
:::

:::attenzione
Un aumento y una disminución por el mismo porcentaje *no* se cancelan entre sí. Un precio de $100$ euros aumentado en $20\%$ se convierte en $120$ euros. Una disminución posterior de $20\%$ lo lleva a $120 \cdot 0{,}8 = 96$ euros porque el segundo $20\%$ se aplica a $120$ en lugar de $100$. El multiplicador total es $1{,}2 \cdot 0{,}8 = 0{,}96$, y, por tanto, el precio final es $4\%$ por debajo del precio original.

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 120,2 120,3.4 0,3.4;0,0 96,0 96,1.4 0,1.4" etichette="50,4.5,100 euros (precio inicial);60,2.5,120 euros (tras +20 %);48,0.5,96 euros (tras −20 %)" xmin=-5 xmax=130 ymin=-1 ymax=6.5 titolo="Un precio de $100$ euros después de un aumento de $20\%$ seguido de una disminución de $20\%$ es de $100 \cdot 1{,}2 \cdot 0{,}8 = 96$ euros"}

:::

:::osservazione{#punti-percentuali titolo="Puntos porcentuales"}
Cuando la cantidad que cambia es en sí misma un porcentaje, como una tasa de interés o una tasa de desempleo, distingue la diferencia en **puntos porcentuales** del cambio porcentual. Si la tasa de desempleo aumenta de $8\%$ a $10\%$, la diferencia es de $2$ puntos porcentuales, mientras que el cambio porcentual es de $\dfrac{10 - 8}{8} \cdot 100\% = 25\%$. Las preguntas de opción múltiple a menudo incluyen ambas figuras como opciones de respuesta.
:::

## Métodos abreviados para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Calcular los porcentajes mentalmente"}
En las pruebas cronometradas, tres técnicas pueden ayudarte a hacer muchos cálculos mentalmente.

- **Descomponer el porcentaje** en partes sencillas. Para encontrar $15\%$ de $360$, divídelo en $10\%$ y $5\%$ del mismo número. Estos son $36$ y $18$, que suman $54$.
- **Intercambiar los números.** El $p\%$ de $q$ es igual al $q\%$ de $p$ porque ambos valen $\dfrac{p \cdot q}{100}$. Así, $16\%$ de $25$ es $25\%$ de $16$, o $4$.
- **Estimación** antes de calcular. El valor de $19{,}8\%$ de $4012$ es cercano a $20\%$ de $4000$, o $800$. Por lo general, solo una opción de respuesta está cerca de la estimación. Los otros pueden estar apagados por un factor de $10$ o reflejar un error común, como aplicar un descuento a la cantidad equivocada.

Comprobar si el resultado cambia en la dirección esperada. Un precio con descuento está por debajo del precio inicial, una cantidad imponible está por debajo del precio incluido el IVA, y más trabajadores necesitan menos tiempo para hacer el mismo trabajo.
:::
