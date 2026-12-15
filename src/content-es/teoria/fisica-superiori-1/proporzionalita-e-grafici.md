---
titolo: "Proporcionalidad y gráficas"
sommario: "Lectura de tablas, escalas y gráficas. Modelos directos, inversos, afines y cuadráticos."
---

En este capítulo se aprende a leer una gráfica y una tabla de medidas y a reconocer la fórmula que relaciona dos magnitudes, por ejemplo $V=3t$ para el volumen $V$ de agua que vierte un grifo en un tiempo $t$.

## Ejes y escalas

:::definizione{#assi titolo="Relacionar coordenadas y magnitudes"}
Una **magnitud** es una propiedad que se mide, como una longitud, un tiempo o una fuerza. El resultado de una medida es un número seguido de una **unidad de medida**, por ejemplo $4\,\mathrm{cm}$ (centímetros) o $10\,\mathrm N$. El símbolo $\mathrm N$ se lee *newton* y representa la unidad de medida de la fuerza.

Una gráfica tiene dos **ejes**, es decir, dos rectas graduadas, una horizontal y otra vertical. Junto a cada eje se indican la magnitud y su unidad. Un punto de la gráfica representa un par de valores medidos conjuntamente y se escribe $(x;y)$. El primer número, $x$, se llama **abscisa** y se lee en el eje horizontal. El segundo número, $y$, se llama **ordenada** y se lee en el eje vertical. En una gráfica con la longitud en centímetros en el eje horizontal y la fuerza en newtons en el eje vertical, el punto $(4;15)$ indica que a una longitud de $4\,\mathrm{cm}$ le corresponde una fuerza de $15\,\mathrm N$. La expresión «gráfica de $y$ frente a $x$», o «de $y$ en función de $x$», indica que $y$ está en el eje vertical y $x$ en el horizontal.

La **escala** de un eje es el valor que corresponde a un cuadrado de la cuadrícula. Las dos escalas se eligen de forma independiente. Por eso una distancia de dos cuadrados representa $4\,\mathrm{cm}$ en un eje en el que cada cuadrado vale $2\,\mathrm{cm}$ y representa $10\,\mathrm N$ en un eje en el que cada cuadrado vale $5\,\mathrm N$. Si un eje va de $10\,\mathrm s$ a $30\,\mathrm s$ (segundos) en cinco cuadrados iguales, cada cuadrado vale $\dfrac{30-10}{5}\,\mathrm s=4\,\mathrm s$. A tres cuadrados del inicio del eje se lee $10+3\cdot4=22\,\mathrm s$.

Para comparar dos puntos se usan los valores que se leen en las escalas. El ángulo que forma una línea sobre el papel depende de las dos escalas elegidas para el dibujo.
:::

:::esempio{#unita-pendenza titolo="De la cuadrícula a las magnitudes"}
La **pendiente** de una recta en una gráfica es el cociente, es decir, el resultado de la división, de dos diferencias. En el numerador (encima de la raya de fracción) aparece el incremento de la magnitud del eje vertical y en el denominador (debajo), el incremento de la magnitud del eje horizontal. La diferencia entre dos valores se indica con la letra griega $\Delta$, que se lee *delta*. La expresión $\Delta l$ indica la diferencia entre dos longitudes y $\Delta F$ la diferencia entre dos fuerzas.

En la gráfica de una fuerza $F$ en función de una longitud $l$, cada cuadrado vale $2\,\mathrm{cm}$ en horizontal y $5\,\mathrm N$ en vertical. Para ir de un punto $P$ a un punto $Q$ de la recta se avanza dos cuadrados y se sube tres. Al aplicar las escalas se obtiene
$$
\Delta l=2\cdot2\,\mathrm{cm}=4\,\mathrm{cm},\qquad \Delta F=3\cdot5\,\mathrm N=15\,\mathrm N.
$$
La pendiente es $\dfrac{\Delta F}{\Delta l}=\dfrac{15}{4}\,\mathrm{N/cm}=3{,}75\,\mathrm{N/cm}$. La unidad $\mathrm{N/cm}$ se lee *newton por centímetro*.

El cociente entre los números de cuadrados, $\dfrac32$, solo describe la inclinación de la recta sobre el papel. Para obtener la pendiente se convierten los cuadrados en newtons y centímetros mediante las escalas.

El valor numérico de una pendiente depende de las unidades empleadas. En un metro hay $100\,\mathrm{cm}$, por lo que la misma recta tiene una pendiente de $3{,}75\cdot100=375\,\mathrm{N/m}$ (newtons por metro).
:::

::grafico{f="15*x/4" xmin=0 xmax=6 ymin=0 ymax=24 punti="0,0,pieno,P;4,15,pieno,Q" segmenti="0,0,4,0;4,0,4,15" nomi="l (cm),F (N)" titolo="El cociente entre las diferencias de coordenadas es igual a 15 N divididos entre 4 cm"}

:::esempio{titolo="Dos escalas verticales para los mismos datos"}
Un **dinamómetro** es un instrumento que mide fuerzas. Un dinamómetro indica $18\,\mathrm N$ en el instante $1\,\mathrm s$ y $20\,\mathrm N$ en el instante $5\,\mathrm s$. La **pendiente media** entre las dos lecturas es la diferencia entre las fuerzas dividida entre la diferencia entre los tiempos.
$$
\dfrac{20-18}{5-1}\,\mathrm{N/s}=\dfrac{2}{4}\,\mathrm{N/s}=0{,}50\,\mathrm{N/s}.
$$
Los mismos dos puntos se representan de dos formas.

- Si el eje vertical empieza en $17\,\mathrm N$, el segmento entre las dos lecturas ocupa buena parte del dibujo y se aprecia la subida.
- Si el eje vertical empieza en cero, el aumento de $2\,\mathrm N$ es pequeño en comparación con los $20\,\mathrm N$ del eje y el segmento parece casi horizontal.

El valor inicial de la escala cambia el aspecto de la figura. En ambos dibujos la variación de la fuerza sigue siendo $20-18=2\,\mathrm N$ y la pendiente media sigue siendo $0{,}50\,\mathrm{N/s}$, porque se calculan con los valores que se leen en las escalas.

Si se intercambian los ejes, con la fuerza en horizontal y el tiempo en vertical, la pendiente pasa a ser $\dfrac{5-1}{20-18}\,\mathrm{s/N}=\dfrac42\,\mathrm{s/N}=2\,\mathrm{s/N}$. Las dos pendientes tienen significados distintos. La primera indica en cuántos newtons aumenta por término medio la fuerza en un segundo. La segunda indica cuántos segundos transcurren por término medio para que aumente un newton.
:::

::grafico{segmenti="1,18,5,20" punti="1,18,pieno,A;5,20,pieno,B" xmin=0 xmax=6 ymin=17 ymax=22 nomi="t (s),F (N)" titolo="La fuerza aumenta 2 N entre 1 s y 5 s. La escala vertical empieza en 17 N."}

## Proporcionalidad directa

:::definizione{#diretta titolo="Cociente constante"}
Un grifo vierte $3$ litros de agua por minuto. En $1\,\mathrm{min}$ se recogen $3\,\mathrm L$, en $2\,\mathrm{min}$ se recogen $6\,\mathrm L$ y en $4\,\mathrm{min}$ se recogen $12\,\mathrm L$ ($\mathrm L$ es el símbolo del litro y $\mathrm{min}$ el del minuto). Al dividir cada volumen entre su tiempo se obtiene siempre el mismo número.
$$
\frac31=\frac62=\frac{12}{4}=3.
$$
Dos magnitudes $x$ e $y$ guardan una relación de **proporcionalidad directa** cuando $y=kx$. El número $k$ es una **constante**, es decir, es el mismo para todos los pares, y se llama **coeficiente de proporcionalidad**. Para $x\neq0$ ($x$ distinto de cero) el cociente $\dfrac yx$ vale $k$. En el ejemplo, el volumen $V$ y el tiempo $t$ cumplen $V=3t$, con $k=3\,\mathrm{L/min}$ (litros por minuto). Una fórmula que describe un fenómeno, como $V=3t$, se llama también **ley** o **modelo**.

- Las unidades de $k$ son las de $y$ divididas entre las de $x$.
- El **dominio** es el conjunto de valores de $x$ para los que se usa la fórmula. Cuando el cero pertenece al dominio, para $x=0$ la fórmula da $y=k\cdot0=0$. La gráfica es entonces una recta que pasa por el origen, es decir, por el punto $(0;0)$.
- Si se multiplica $x$ por un número, $y$ también se multiplica por ese número. El **caudal** es el volumen de líquido que sale por unidad de tiempo. Cuando se recoge agua con un caudal constante, al duplicar el tiempo transcurrido desde el inicio se duplica el volumen recogido. En la figura se pasa del punto $A=(1;3)$ al punto $B=(2;6)$.
:::

::grafico{f="3*x" xmin=0 xmax=4 ymin=0 ymax=12 nomi="t (min),V (L)" punti="1,3,pieno,A;2,6,pieno,B" titolo="Con un caudal de 3 L/min, al duplicar el tiempo se duplica el volumen recogido"}

:::esempio{#diretta-inversa titolo="Del volumen al tiempo"}
El volumen recogido sigue la ley $V=3t$, con $V$ en litros y $t$ en minutos. Se busca el tiempo necesario para recoger $7{,}5\,\mathrm L$. Los **miembros** de una igualdad son las dos expresiones situadas a la izquierda y a la derecha del signo igual. En la ley el tiempo está multiplicado por $3$, de modo que para despejarlo se dividen los dos miembros entre $3$.
$$
\begin{aligned}
7{,}5&=3t\\[6pt]
t&=\frac{7{,}5}{3}=2{,}5\,\mathrm{min}.
\end{aligned}
$$
En la gráfica se parte de $7{,}5$ en el eje vertical, se avanza en horizontal hasta la recta y se lee la abscisa del punto alcanzado. Al sustituir $2{,}5$ en la ley se recupera el volumen pedido, porque $3\cdot2{,}5=7{,}5\,\mathrm L$.
:::

:::esempio{titolo="El cambio de unidades conserva la ley física"}
Una bomba suministra, es decir, proporciona, $1{,}2\,\mathrm L$ cada $30\,\mathrm s$. El volumen suministrado es directamente proporcional al tiempo y el coeficiente de proporcionalidad es el caudal de la bomba.

- En litros y segundos el coeficiente es $\dfrac{1{,}2}{30}\,\mathrm{L/s}=0{,}04\,\mathrm{L/s}$ (litros por segundo).
- En mililitros y minutos el coeficiente es $2400\,\mathrm{mL/min}$. Un litro contiene $1000\,\mathrm{mL}$ (mililitros), por lo que $1{,}2\,\mathrm L=1200\,\mathrm{mL}$. Un minuto consta de dos intervalos de $30\,\mathrm s$, por lo que en un minuto la bomba suministra $2\cdot1200=2400\,\mathrm{mL}$.

Los dos coeficientes describen la misma bomba, como muestra el volumen suministrado en $90\,\mathrm s$.

- Con el primer coeficiente se obtiene $0{,}04\cdot90=3{,}6\,\mathrm L$.
- Con el segundo coeficiente se expresa el tiempo en minutos, $90\,\mathrm s=1{,}5\,\mathrm{min}$, y se obtiene $2400\cdot1{,}5=3600\,\mathrm{mL}$.

Como $3600\,\mathrm{mL}=3{,}6\,\mathrm L$, los dos resultados indican el mismo volumen. El coeficiente en litros por segundo se multiplica por un tiempo en segundos. Si se usara con un tiempo en minutos, en las unidades quedaría un cociente entre minutos y segundos que aún habría que convertir.

Si el recipiente ya contiene $2\,\mathrm L$ antes de que la bomba empiece a funcionar, el volumen añadido por la bomba sigue siendo directamente proporcional al tiempo y vale $0{,}04\,t$. El volumen total es $2+0{,}04\,t$ y en el instante $t=0$ vale $2\,\mathrm L$, por lo que no es directamente proporcional al tiempo. En un experimento, la pregunta precisa cuál de los dos volúmenes se mide.
:::

## Proporcionalidad inversa

:::definizione{#inversa titolo="Producto constante"}
Con $12\,\mathrm{cm}^3$ (centímetros cúbicos) de un material se forma una capa de espesor uniforme, es decir, igual en todos los puntos. El volumen de la capa es el área $A$ de la base multiplicada por el espesor $h$, por lo que $A\cdot h=12\,\mathrm{cm}^3$.

- Para un área de $2\,\mathrm{cm}^2$ (centímetros cuadrados) el espesor es $\dfrac{12}{2}=6\,\mathrm{cm}$.
- Para un área de $4\,\mathrm{cm}^2$ el espesor es $\dfrac{12}{4}=3\,\mathrm{cm}$.

El área se ha duplicado y el espesor se ha reducido a la mitad, mientras que el producto ha mantenido su valor de $2\cdot6=4\cdot3=12$.

Dos magnitudes positivas $x$ e $y$ guardan una relación de **proporcionalidad inversa** cuando su producto es constante, es decir, $xy=c$ con $c>0$ ($c$ mayor que cero). Al dividir ambos miembros entre $x$ se obtiene la ley explícita, es decir, con $y$ despejada en el primer miembro, $y=\dfrac{c}{x}$, con $x>0$. El valor $x=0$ queda excluido porque la división entre cero no está definida. Al duplicar la primera magnitud se reduce la segunda a la mitad, porque el producto sigue siendo igual a $c$. En la gráfica la curva desciende al aumentar $x$. El cociente $\dfrac yx$ cambia de un punto a otro. En el ejemplo vale $\dfrac62=3$ en el primer punto y $\dfrac34=0{,}75$ en el segundo.
:::

::grafico{f="12/x" xmin=1 xmax=7 ymin=0 ymax=13 nomi="A (cm²),h (cm)" punti="2,6,pieno,A;4,3,pieno,B" titolo="Al duplicar el área, el espesor se reduce a la mitad. En ambos puntos el volumen es de 12 cm³"}

:::attenzione{#calo-non-inverso titolo="Una disminución por sí sola"}
Que una magnitud disminuya mientras la otra aumenta no implica que sean inversamente proporcionales. A partir de la ley $y=12-2x$ se calculan tres pares de valores y sus productos.

- Para $x=2$ se tiene $y=12-2\cdot2=8$ y el producto es $2\cdot8=16$.
- Para $x=4$ se tiene $y=12-2\cdot4=4$ y el producto es $4\cdot4=16$.
- Para $x=3$ se tiene $y=12-2\cdot3=6$ y el producto es $3\cdot6=18$.

Los tres productos son distintos, por lo que la ley $y=12-2x$ no expresa una proporcionalidad inversa. Solo en los puntos $x=2$ y $x=4$ da los mismos valores que la ley inversa $y=\dfrac{16}{x}$. Dos observaciones son, por tanto, compatibles con más de un modelo. Para distinguir un descenso de pendiente constante de una proporcionalidad inversa se comparan los valores también en otros puntos o se parte de la ley física del fenómeno.
:::

:::esempio{titolo="La variación porcentual se obtiene a partir del factor recíproco"}
Un **porcentaje** es una fracción con denominador $100$. Por ejemplo, $25\%=\dfrac{25}{100}=0{,}25$.

Se recorre un trayecto de $120\,\mathrm{km}$ (kilómetros) a velocidad constante. La velocidad $v$, en kilómetros por hora ($\mathrm{km/h}$), multiplicada por el tiempo $t$, en horas ($\mathrm h$), da la distancia. La distancia es fija, de modo que $vt=120\,\mathrm{km}$ y las dos magnitudes son inversamente proporcionales.

- Para una velocidad de $60\,\mathrm{km/h}$ el tiempo es $\dfrac{120}{60}\,\mathrm h=2\,\mathrm h$.
- Al aumentar la velocidad un $25\%$, se pasa a $60+0{,}25\cdot60=75\,\mathrm{km/h}$. El nuevo tiempo es $\dfrac{120}{75}\,\mathrm h=1{,}6\,\mathrm h$.

Como $\dfrac{1{,}6}{2}=0{,}80$, el nuevo tiempo es el $80\%$ del anterior, por lo que el tiempo disminuye un $20\%$.

El **recíproco** de una fracción se obtiene intercambiando el numerador y el denominador. La velocidad se ha multiplicado por $\dfrac{75}{60}=\dfrac54$. El producto $vt$ se mantiene constante, por lo que el tiempo se ha multiplicado por el recíproco $\dfrac45=0{,}80$. Del cociente entre las dos velocidades se obtiene así directamente el cociente entre los tiempos.

Una disminución del $25\%$ daría un tiempo de $2-0{,}25\cdot2=1{,}5\,\mathrm h$. A $75\,\mathrm{km/h}$ en $1{,}5\,\mathrm h$ se recorren $75\cdot1{,}5=112{,}5\,\mathrm{km}$, menos que los $120\,\mathrm{km}$ del trayecto. Los porcentajes de las dos variaciones coinciden únicamente si el valor inicial y el final coinciden, y en ese caso ambos valen $0\%$.

En un viaje con una parada fija de media hora, el producto de la velocidad por el tiempo de marcha sigue siendo la distancia. El tiempo total incluye también la parada y vale $\dfrac{120}{v}+0{,}5$, es decir, la suma de un término inversamente proporcional a la velocidad y una constante. A $60\,\mathrm{km/h}$ el tiempo total es $2{,}5\,\mathrm h$ y a $75\,\mathrm{km/h}$ es $2{,}1\,\mathrm h$. En la figura la curva del tiempo total está $0{,}5\,\mathrm h$ por encima de la del tiempo de marcha.
:::

::grafico{f="120/x;120/x+0.5" xmin=35 xmax=93 ymin=0 ymax=4 punti="60,2,pieno;75,1.6,pieno;60,2.5,pieno;75,2.1,pieno" legenda="\text{tiempo en movimiento};\text{con parada}" nomi="v (km/h),t (h)" titolo="A 75 km/h se viaja durante 1,6 h. Una parada fija añade 0,5 h."}

:::esempio{titolo="Diseñar una medición que distinga dos modelos"}
La **incertidumbre** de una medida indica cuánto puede diferir como máximo el valor verdadero del valor leído. La expresión $5{,}5\pm0{,}4$ (el símbolo $\pm$ se lee *más o menos*) indica el intervalo de valores comprendidos entre $5{,}5-0{,}4=5{,}1$ y $5{,}5+0{,}4=5{,}9$.

Las leyes $y=12-2x$ y $y=\dfrac{16}{x}$ coinciden para $x=2$, donde ambas valen $8$, y para $x=4$, donde ambas valen $4$. Una medida más precisa repetida en uno de esos dos puntos seguiría dando el mismo valor previsto por los dos modelos. Para distinguirlos se elige $x=3$, donde la primera ley predice $12-2\cdot3=6$ y la segunda predice $\dfrac{16}{3}\simeq5{,}33$ (el símbolo $\simeq$ se lee *aproximadamente igual a*).

En $x=3$ se obtiene una nueva lectura de $5{,}5\pm0{,}4$. El intervalo va de $5{,}1$ a $5{,}9$, por lo que contiene el valor $5{,}33$ previsto por la ley inversa y no contiene el valor $6$ previsto por la ley $y=12-2x$.

Si la incertidumbre fuera $0{,}6$, el intervalo iría de $5{,}5-0{,}6=4{,}9$ a $5{,}5+0{,}6=6{,}1$ y contendría los dos valores previstos. Para distinguir las dos leyes se necesitan, por tanto, una abscisa en la que las predicciones sean distintas y una medida suficientemente precisa. La concordancia observada corresponde a la abscisa $x=3$. Por sí sola no demuestra que la ley inversa se cumpla para todas las abscisas.
:::

## Relaciones afines

:::definizione{#affine titolo="Pendiente y valor inicial"}
Un recipiente ya contiene $4\,\mathrm L$ de agua y recibe $2\,\mathrm L$ cada minuto. Al cabo de $t$ minutos el volumen es $V=2t+4$. En el instante $t=0$ vale $4\,\mathrm L$, al cabo de un minuto $6\,\mathrm L$ y al cabo de dos minutos $8\,\mathrm L$.

Una **relación afín** es una ley de la forma $y=mx+q$, con $m$ y $q$ constantes. Su gráfica es una recta.

- El coeficiente $m$ es la **pendiente**, también llamada **coeficiente angular**. Mide la variación de $y$ cuando $x$ aumenta una unidad. En el ejemplo $m=2\,\mathrm{L/min}$.
- El número $q$ es la **ordenada en el origen**, es decir, el valor que da el modelo en $x=0$. En la gráfica es la ordenada del punto donde la recta corta al eje vertical. Si se puede observar el cero, la ordenada en el origen representa el dato inicial. En el ejemplo $q=4\,\mathrm L$.

Con $q=0$ se recupera la proporcionalidad directa $y=mx$. Si $q$ es distinto de cero, el cociente $\dfrac yx$ depende de $x$. En el ejemplo vale $\dfrac61=6$ al cabo de un minuto y $\dfrac82=4$ al cabo de dos minutos. Dos puntos con abscisas distintas bastan para hallar $m$ y $q$ en el modelo afín.

Si $y$ disminuye al aumentar $x$, la pendiente es negativa. La ley $y=12-2x$ tiene $m=-2$ y $q=12$. Su recta corta al eje horizontal en el punto en que $y=0$. De $0=12-2x$ se obtiene $2x=12$ y, por tanto, $x=6$. Una recta horizontal, como $y=6$, tiene pendiente cero.
:::

::::teorema{#due-punti titolo="Obtener la pendiente y la ordenada en el origen"}
Una recta $y=mx+q$ pasa por los puntos $(x_1;y_1)$ y $(x_2;y_2)$, con $x_1\neq x_2$. Los números pequeños escritos en la parte inferior, llamados subíndices, distinguen el primer punto del segundo. Entonces se cumple
$$
m=\frac{y_2-y_1}{x_2-x_1},\qquad q=y_1-mx_1.
$$
La pendiente es la diferencia de las ordenadas dividida entre la diferencia de las abscisas, tomadas en el mismo orden.

Para los puntos $(0;4)$ y $(3;10)$ se obtiene
$$
m=\frac{10-4}{3-0}=\frac63=2,\qquad q=4-2\cdot0=4,
$$
por lo que la recta es $y=2x+4$. Para los puntos $(0;0)$ y $(3;6)$ se obtiene $m=\dfrac{6-0}{3-0}=2$ y $q=0$, de modo que la recta es $y=2x$. En la figura las dos rectas representan los volúmenes de dos recipientes que reciben ambos $2\,\mathrm{L/min}$. El recipiente A empieza vacío y el recipiente B empieza con $4\,\mathrm L$.

:::dimostrazione
Los dos puntos pertenecen a la recta, por lo que sus coordenadas satisfacen la ley.
$$
y_1=mx_1+q,\qquad y_2=mx_2+q.
$$
Se resta la primera igualdad de la segunda, miembro a miembro. La ordenada en el origen se cancela porque $q-q=0$ y queda
$$
y_2-y_1=mx_2-mx_1=m(x_2-x_1).
$$
En el último paso se ha extraído el factor común $m$. La diferencia de las abscisas $x_2-x_1$ es distinta de cero, por lo que se dividen los dos miembros entre $x_2-x_1$ y se obtiene la fórmula de $m$. Al restar $mx_1$ de ambos miembros de la primera igualdad se obtiene $q=y_1-mx_1$.
:::
::::

::grafico{f="2*x;2*x+4" xmin=0 xmax=4 ymin=0 ymax=13 nomi="t (min),V (L)" legenda="\text{recipiente A};\text{recipiente B}" punti="0,0,pieno;0,4,pieno;3,6,pieno;3,10,pieno" titolo="Los recipientes empiezan con volúmenes distintos y se llenan con el mismo caudal"}

:::esempio{#confronti-modelli titolo="El punto de encuentro de dos rectas"}
En otra prueba dos recipientes contienen $V_A=2t+4$ y $V_B=4t$, con volúmenes en litros y tiempos en minutos.

Al principio A lleva una ventaja de cuatro litros. Cada minuto B recoge $4-2=2$ litros más que A, por lo que la ventaja desaparece al cabo de $\dfrac42=2\,\mathrm{min}$. Se obtiene el mismo resultado al imponer que los dos volúmenes sean iguales.
$$
\begin{aligned}
2t+4&=4t\\[6pt]
4&=4t-2t=2t\\[6pt]
t&=2\,\mathrm{min}.
\end{aligned}
$$
En ese instante ambos recipientes contienen $8\,\mathrm L$. La **intersección** de dos rectas es el punto que pertenece a ambas, y la igualdad $2t+4=4t$ expresa esta condición. En la gráfica es el punto $P=(2;8)$. En el cálculo aparece la diferencia de las pendientes, $4-2$, porque ambos volúmenes cambian con el tiempo.
:::

::grafico{f="2*x+4;4*x" xmin=0 xmax=4 ymin=0 ymax=16 punti="2,8,pieno,P" nomi="t (min),V (L)" legenda="A;B" titolo="Las rectas se cortan cuando los volúmenes son iguales en el mismo instante"}

:::esempio{titolo="Una recta alcanza un límite de capacidad"}
La **capacidad** de un recipiente es el volumen máximo que puede contener. Un recipiente contiene $4\,\mathrm L$ y recibe $3\,\mathrm{L/min}$. Su capacidad es $16\,\mathrm L$ y, una vez lleno, el líquido que entra se desborda, es decir, sale por el borde. Antes de ese momento el volumen $V$ en litros sigue la ley $V=4+3t$, con $t$ en minutos. El recipiente está lleno cuando
$$
\begin{aligned}
4+3t&=16\\[6pt]
3t&=16-4=12\\[6pt]
t&=\frac{12}{3}=4\,\mathrm{min}.
\end{aligned}
$$
A partir del cuarto minuto el volumen contenido se mantiene en $16\,\mathrm L$. Al cabo de $6\,\mathrm{min}$ la bomba ha suministrado $3\cdot6=18\,\mathrm L$. En el recipiente solo se han añadido $16-4=12\,\mathrm L$ a los cuatro iniciales. Los otros $18-12=6\,\mathrm L$ se han derramado.

La gráfica del volumen contenido consta de dos tramos que describen el mismo recipiente en condiciones distintas.

- De $0$ a $4\,\mathrm{min}$ el tramo es un segmento que sube de $(0;4)$ a $(4;16)$, con pendiente $3\,\mathrm{L/min}$.
- De $4$ a $6\,\mathrm{min}$ el tramo es horizontal, con pendiente cero.

El punto $(4;16)$ es común a ambos tramos. La pendiente se lee por separado antes y después de alcanzar la capacidad. El volumen suministrado por la bomba, $3t$, sigue creciendo según el caudal dado incluso cuando el nivel del recipiente ha dejado de subir.
:::

::grafico{segmenti="0,4,4,16;4,16,6,16" punti="0,4,pieno;4,16,pieno;6,16,pieno" xmin=0 xmax=6.4 ymin=0 ymax=21 nomi="t (min),V (L)" titolo="Al cabo de 4 min el volumen contenido alcanza su valor máximo. Los dos tramos tienen pendientes distintas."}

## Lectura de una tabla

:::osservazione{#tabelle titolo="Elegir una relación compatible con los datos"}
Una tabla de medidas recoge pares $(x;y)$. La comprobación que se realiza depende del modelo.

- **Modelo directo.** Se calcula el cociente $\dfrac yx$ para los pares en los que $x$ es distinto de cero. El modelo se cumple si el cociente es siempre el mismo. Para $(1;7)$, $(2;14)$ y $(3;21)$ todos los cocientes valen $7$, de modo que $y=7x$.
- **Modelo inverso.** Se calcula el producto $xy$. El modelo se cumple si el producto es siempre el mismo. Para $(2;12)$, $(3;8)$ y $(6;4)$ todos los productos valen $24$, de modo que $y=\dfrac{24}{x}$.
- **Modelo afín.** Se pasa de cada par al siguiente y se divide la diferencia de las ordenadas entre la diferencia de las abscisas. El modelo se cumple si todos estos cocientes son iguales. Para $(1;3)$, $(2;5)$ y $(5;11)$ se obtiene $\dfrac{5-3}{2-1}=2$ y $\dfrac{11-5}{5-2}=2$, por lo que los puntos pertenecen a una recta de pendiente $2$.

Las abscisas están **equiespaciadas** cuando la diferencia entre una abscisa y la siguiente es siempre la misma, como en $1$, $2$ y $3$. En este caso, para que se cumpla el modelo afín basta con que las diferencias entre ordenadas sucesivas sean iguales.

Las medidas experimentales tienen una incertidumbre. Por eso unos cocientes que no sean exactamente iguales pueden corresponder a la misma ley. La **desviación** es la diferencia entre un valor medido y el valor que da la ley. La ley concuerda con los datos si las desviaciones son menores que las incertidumbres de las medidas.
:::

:::esempio{#residui titolo="Una desviación respecto al modelo"}
El **residuo** de una medida es el valor medido menos el valor previsto por el modelo.

El volumen previsto por $V=2t+1$ en $t=4\,\mathrm{min}$ es $2\cdot4+1=9\,\mathrm L$. Una medida de $8{,}8\,\mathrm L$ tiene un residuo de $8{,}8-9=-0{,}2\,\mathrm L$. El residuo es negativo porque la lectura es inferior a la predicción.

Con una incertidumbre de $0{,}3\,\mathrm L$ la lectura es $8{,}8\pm0{,}3\,\mathrm L$ y su intervalo va de $8{,}5$ a $9{,}1\,\mathrm L$. El valor previsto, $9\,\mathrm L$, está dentro del intervalo, por lo que la medida concuerda con el modelo.

La comprobación en un solo punto se limita a esa observación. Al comparar los residuos de todos los puntos de la gráfica se determina si las desviaciones siguen un patrón reconocible.
:::

:::osservazione{#dominio titolo="Predicciones dentro y fuera del intervalo de datos"}
Las abscisas de las medidas van de un valor mínimo a un valor máximo.

- Una **interpolación** es una predicción del modelo para una abscisa comprendida entre las observadas.
- Una **extrapolación** es una predicción para una abscisa fuera de ese intervalo. Solo es fiable si el fenómeno sigue la misma ley también fuera del intervalo de medidas.

Por ejemplo, un modelo de llenado continuo describe el volumen mientras quede espacio en el recipiente. Con $V=4+3t$ y una capacidad de $16\,\mathrm L$, la recta alcanza el límite en $t=4\,\mathrm{min}$, por lo que el modelo se usa para valores de $t$ comprendidos entre $0$ y $4\,\mathrm{min}$.
:::

:::esempio{titolo="Una tabla permite distinguir la pendiente del cociente"}
Se mide una fuerza $F$ en distintas posiciones $x$ y se consideran exactos los números de la tabla. La tercera columna recoge el cociente entre fuerza y posición.

| x (cm) | F (N) | F/x (N/cm) |
| ---: | ---: | ---: |
| 1 | 7 | 7 |
| 2 | 11 | 5,50 |
| 4 | 19 | 4,75 |
| 5 | 23 | 4,60 |

Las posiciones están espaciadas de manera irregular, porque de $2$ a $4\,\mathrm{cm}$ el paso es el doble. Por eso la pendiente se comprueba dividiendo cada incremento de fuerza entre el correspondiente incremento de posición.

- Del primer punto al segundo se obtiene $\dfrac{11-7}{2-1}=\dfrac41=4\,\mathrm{N/cm}$.
- Del segundo punto al tercero se obtiene $\dfrac{19-11}{4-2}=\dfrac82=4\,\mathrm{N/cm}$.
- Del tercer punto al cuarto se obtiene $\dfrac{23-19}{5-4}=\dfrac41=4\,\mathrm{N/cm}$.

Los tres cocientes entre incrementos valen $4\,\mathrm{N/cm}$, por lo que los puntos están **alineados**, es decir, pertenecen a una misma recta de pendiente $m=4\,\mathrm{N/cm}$. Una relación cuya gráfica es una recta se llama **lineal**. Los valores de la tercera columna son distintos entre sí, por lo que la relación no es de proporcionalidad directa.

De la primera fila se deduce la ordenada en el origen $q=7-4\cdot1=3\,\mathrm N$. El modelo es $F=4x+3$. En $3\,\mathrm{cm}$, entre dos abscisas observadas, el modelo predice $4\cdot3+3=15\,\mathrm N$ y esta predicción es una interpolación. Predecir $4\cdot7+3=31\,\mathrm N$ en $7\,\mathrm{cm}$ sería una extrapolación y exigiría comprobar que la relación sigue siendo lineal más allá de las medidas.
:::

::grafico{f="4*x+3" punti="1,7,pieno;2,11,pieno;3,15,vuoto;4,19,pieno;5,23,pieno" xmin=0 xmax=6 ymin=0 ymax=27 nomi="x (cm),F (N)" titolo="Hay cuatro puntos medidos. El punto hueco en 3 cm representa la interpolación de 15 N."}

:::esempio{titolo="El comportamiento de los residuos indica qué parámetro conviene revisar"}
Para un modelo $V=3t+2$, con el volumen en litros y el tiempo en minutos, se obtienen lecturas de $6$, $14$ y $22\,\mathrm L$ en $t=1$, $3$ y $5\,\mathrm{min}$.

- En $t=1$ la predicción es $3\cdot1+2=5\,\mathrm L$ y el residuo es $6-5=1\,\mathrm L$.
- En $t=3$ la predicción es $3\cdot3+2=11\,\mathrm L$ y el residuo es $14-11=3\,\mathrm L$.
- En $t=5$ la predicción es $3\cdot5+2=17\,\mathrm L$ y el residuo es $22-17=5\,\mathrm L$.

Los residuos $1$, $3$ y $5\,\mathrm L$ crecen con el tiempo. Sumar o restar una cantidad fija a todas las predicciones cambiaría los tres residuos en la misma cantidad y dejaría, por tanto, inalterada la diferencia de $2\,\mathrm L$ entre un residuo y el siguiente. Las medidas crecen $14-6=8$ litros cada dos minutos, es decir, a razón de $\dfrac82=4\,\mathrm{L/min}$, mientras que el modelo tiene pendiente $3\,\mathrm{L/min}$.

Si se sigue suponiendo un modelo afín, se mantiene la ordenada en el origen en dos litros y se aumenta la pendiente de tres a cuatro. El modelo $V=4t+2$ da $6$, $14$ y $22\,\mathrm L$ y reproduce las tres lecturas.

Este caso es distinto del de residuos iguales entre sí, en el que se revisa la ordenada en el origen. Unos residuos iguales podrían deberse a una **tara**, es decir, una cantidad fija que interviene en cada lectura, como el peso del recipiente vacío en una balanza. Con datos reales, antes de cambiar el modelo se compara la magnitud de los residuos con la precisión de las lecturas.
:::

## Dependencias del cuadrado

:::osservazione{#quadratica titolo="Factores de escala"}
El área de un cuadrado de lado $x$ es $x^2$, es decir, $x\cdot x$. Para lados de $1$, $2$, $3$ y $4\,\mathrm{cm}$ el área vale $1$, $4$, $9$ y $16\,\mathrm{cm^2}$. Cuando el lado se duplica de $2$ a $4\,\mathrm{cm}$, el área pasa de $4$ a $16\,\mathrm{cm^2}$ y, por tanto, se multiplica por cuatro. El número por el que se multiplica una magnitud se llama **factor de escala**.

- Cuando $y=cx^2$ y $c>0$, duplicar $x>0$ multiplica $y$ por cuatro, porque $c(2x)^2=4cx^2$. Este caso se reconoce por el cociente $\dfrac{y}{x^2}$, que es constante y vale $c$. La gráfica de $y=cx^2$ es una curva llamada **parábola**.
- Cuando $y=\dfrac{c}{x^2}$, ley denominada **ley del inverso del cuadrado**, la misma duplicación divide $y$ entre cuatro, porque $\dfrac{c}{(2x)^2}=\dfrac14\cdot\dfrac{c}{x^2}$. Este caso se reconoce por el producto $yx^2$, que es constante y vale $c$.

El área del cuadrado es un ejemplo del primer caso, con $c=1$. Si el lado aumenta de $x$ a $x+1$, el incremento de área es
$$
(x+1)^2-x^2=(x+1)(x+1)-x^2=x^2+2x+1-x^2=2x+1.
$$
El incremento depende de $x$. En una relación afín, en cambio, incrementos iguales de la abscisa dan siempre el mismo incremento vertical.
:::

::grafico{f="x^2" xmin=0 xmax=4 ymin=0 ymax=16 nomi="l (cm),A (cm²)" punti="1,1,pieno;2,4,pieno;3,9,pieno" titolo="Aumentos iguales del lado producen aumentos distintos del área"}

:::esempio{titolo="Interpretar una ley transformando la abscisa"}
Para la ley $y=2x^2$ se define una nueva magnitud $u=x^2$ y se representa $y$ en función de $u$.

La ley pasa a ser $y=2u$, que es una proporcionalidad directa. La nueva gráfica es una recta que pasa por el origen y su pendiente es el coeficiente $2$ de la ley.

Las unidades del eje horizontal cambian. Si $x$ se expresa en centímetros, $u$ se expresa en centímetros cuadrados. La gráfica transformada sirve para comprobar el modelo, siempre que en los nuevos ejes se indiquen la magnitud $u=x^2$ y su unidad. Para una ley $y=\dfrac{c}{x^2}$ la magnitud que se usa como abscisa es $u=\dfrac{1}{x^2}$, porque entonces $y=cu$.
:::

:::esempio{titolo="El mismo lado determina de distinta forma el área y el perímetro"}
Una baldosa cuadrada tiene lado $\ell$. El perímetro es $4\ell$ y el área es $\ell^2$.

- Con $\ell=4\,\mathrm{cm}$ el perímetro es $4\cdot4=16\,\mathrm{cm}$ y el área es $4^2=16\,\mathrm{cm^2}$.
- Si se triplica el lado, $\ell=12\,\mathrm{cm}$. El perímetro pasa a ser $4\cdot12=48\,\mathrm{cm}$ y el área pasa a ser $12^2=144\,\mathrm{cm^2}$.

El perímetro se ha multiplicado por $3$ y el área por $\dfrac{144}{16}=9$, es decir, por $3^2$. El coeficiente cuatro en la ley del perímetro indica el número de lados. El exponente dos (el número pequeño situado arriba) en la ley del área indica que se multiplican dos longitudes, ambas triplicadas.

El cociente entre el área y el perímetro tiene como unidad $\dfrac{\mathrm{cm^2}}{\mathrm{cm}}=\mathrm{cm}$, por lo que es una longitud. Vale $\dfrac{16}{16}=1\,\mathrm{cm}$ para el cuadrado pequeño y $\dfrac{144}{48}=3\,\mathrm{cm}$ para el grande.

Se busca ahora una baldosa de área doble que la pequeña, es decir, de $32\,\mathrm{cm^2}$. El lado debe cumplir $\ell^2=32\,\mathrm{cm^2}$. La raíz cuadrada de $32$, que se escribe $\sqrt{32}$, es el número positivo cuyo cuadrado es $32$. Como $32=16\cdot2$, se obtiene
$$
\ell=\sqrt{32}=\sqrt{16}\cdot\sqrt2=4\sqrt2\,\mathrm{cm}\simeq5{,}66\,\mathrm{cm}.
$$
En la gráfica del área se lee la abscisa del punto donde la curva corta a la recta horizontal de altura $32\,\mathrm{cm^2}$. Un lado de ocho centímetros produciría en cambio un área de $64\,\mathrm{cm^2}$, que es el cuádruple de $16\,\mathrm{cm^2}$. El cociente entre las áreas es el cuadrado del cociente entre los lados. Para pasar del cociente entre las áreas al cociente entre los lados se toma la raíz positiva.
:::

::grafico{f="x^2;32" punti="4,16,pieno;5.65685425,32,pieno" segmenti="5.65685425,0,5.65685425,32" xmin=0 xmax=8 ymin=0 ymax=65 nomi="l (cm),A (cm²)" titolo="Aumentar el área de 16 cm² a 32 cm² requiere un lado de unos 5,66 cm."}

:::esempio{titolo="Pendientes en tramos de la misma anchura"}
En el modelo $A=\ell^2$ para un cuadrado se comparan dos incrementos del lado, ambos de un centímetro.

- Pasar de $1$ a $2\,\mathrm{cm}$ aumenta el área en $4-1=3\,\mathrm{cm^2}$.
- Pasar de $3$ a $4\,\mathrm{cm}$ aumenta el área en $16-9=7\,\mathrm{cm^2}$.

Al alargar en $1\,\mathrm{cm}$ el lado de un cuadrado se añaden dos franjas de longitud igual al lado y de anchura $1\,\mathrm{cm}$, además de un pequeño cuadrado de lado $1\,\mathrm{cm}$ en la esquina. El segundo aumento es mayor porque las dos franjas son más largas. Las pendientes medias se miden en $\mathrm{cm^2/cm}$ y sus valores numéricos son tres y siete.

En una relación afín los dos incrementos darían pendientes iguales. En la gráfica que representa el área en función de $u=\ell^2$, las abscisas de los lados $1$, $2$, $3$ y $4\,\mathrm{cm}$ pasan a ser $1$, $4$, $9$ y $16\,\mathrm{cm^2}$. Ahora los incrementos horizontales también son $4-1=3$ y $16-9=7$, por lo que las pendientes valen $\dfrac33=1$ y $\dfrac77=1$. La ley se ha vuelto lineal porque en el eje horizontal se ha colocado $\ell^2$ en lugar de $\ell$.
:::
