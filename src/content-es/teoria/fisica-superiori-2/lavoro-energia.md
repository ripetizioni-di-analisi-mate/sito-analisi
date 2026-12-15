---
titolo: "Trabajo, energía y potencia"
sommario: "Trabajo con signo, energía cinética y potencial, balances con y sin rozamiento, potencia y rendimiento."
---

## Trabajo de una fuerza constante

:::definizione{#lavoro titolo="Fuerza y desplazamiento"}
El **trabajo** es la cantidad de energía que una fuerza transfiere a un cuerpo mientras este se desplaza. Una fuerza y un desplazamiento son vectores, es decir, magnitudes descritas por un valor (el **módulo**), una dirección y un sentido. Se indica con $\vec F$ la fuerza constante, con $\vec s$ el desplazamiento, con $F$ y $s$ sus módulos y con $\theta$ (se lee «theta») el ángulo entre ambos vectores. El trabajo se indica con $W$ y vale
$$
W=Fs\cos\theta=F_\parallel s,\qquad 1\,\mathrm{J}=1\,\mathrm{N\,m}.
$$
- $\cos\theta$ (se lee «coseno de theta») es el número por el que se multiplica la longitud de un vector inclinado un ángulo $\theta$ para obtener su proyección. Vale $1$ para $0^\circ$, $\dfrac12$ para $60^\circ$, $0$ para $90^\circ$ y $-1$ para $180^\circ$.
- $F_\parallel=F\cos\theta$ es la **componente paralela** de la fuerza, es decir, su proyección sobre la recta del desplazamiento, tomada con signo $+$ si tiene el sentido del desplazamiento y con signo $-$ si tiene el sentido opuesto.
- El trabajo se mide en **julios** ($\mathrm J$), la unidad de energía del Sistema Internacional (SI). Un julio es el trabajo de una fuerza de un newton ($\mathrm N$, la unidad de medida de la fuerza) a lo largo de un metro en su mismo sentido.

$F$ y $s$ son módulos, es decir, números positivos, por lo que el signo del trabajo procede de la proyección $F_\parallel$.
- Si el ángulo es menor que $90^\circ$, el coseno es positivo y el trabajo es **positivo**. La fuerza tiene una componente en el sentido del movimiento y cede energía al cuerpo.
- Si el ángulo supera $90^\circ$, el coseno es negativo y el trabajo es **negativo**. La fuerza tiene una componente opuesta al movimiento y resta energía al cuerpo. Con $\theta=180^\circ$ se tiene $\cos180^\circ=-1$, por lo que una fuerza de $8\,\mathrm N$ opuesta a un desplazamiento de $5\,\mathrm m$ realiza un trabajo de $-40\,\mathrm J$.
- Si la fuerza es perpendicular al desplazamiento ($\theta=90^\circ$), la proyección es nula y el trabajo es cero.

El trabajo es una magnitud **escalar**, es decir, un número con unidad de medida y sin dirección. Su signo indica si la energía entra en el cuerpo o sale de él, sin indicar un sentido en el espacio. Por eso el producto $Fs\cos\theta$ se llama **producto escalar** de los vectores $\vec F$ y $\vec s$ y se escribe $\vec F\cdot\vec s$.

Si actúan varias fuerzas, se calcula el trabajo de cada una y después se suman los resultados con su signo. La **resultante** es la fuerza que por sí sola equivale a todas las fuerzas aplicadas. Para fuerzas constantes su trabajo coincide con la suma de los trabajos, porque la proyección de la resultante es la suma de las proyecciones de cada fuerza.

Una fuerza constante, es decir, con módulo, dirección y sentido siempre iguales, puede actuar también a lo largo de una trayectoria curva, que se divide en tramos cortos casi rectilíneos. Para calcular el trabajo en cada tramo se usa la proyección de ese tramo sobre la dirección fija de la fuerza. Las proyecciones de los tramos se suman y dan la proyección del desplazamiento total, es decir, del segmento que va del punto de partida al de llegada. Por ejemplo, una fuerza horizontal de $12\,\mathrm N$ a lo largo de un arco que termina $3\,\mathrm m$ más a la derecha del punto de partida realiza un trabajo de $36\,\mathrm J$, sea cual sea la longitud del arco. Si el objeto vuelve al punto de partida, el desplazamiento total es nulo y el trabajo total de esa fuerza es cero.
:::

:::esempio{titolo="La proyección útil de una fuerza inclinada"}
Una maleta se desplaza $3\,\mathrm{m}$ por el suelo. Una cuerda tira de ella con una fuerza de $20\,\mathrm{N}$ que forma un ángulo de $60^\circ$ con el desplazamiento. Como $\cos60^\circ=\dfrac12$, la proyección sobre el suelo es $20\cos60^\circ\,\mathrm{N}=10\,\mathrm{N}$, por lo que el trabajo de la cuerda vale $10\cdot3\,\mathrm J=30\,\mathrm{J}$.

La componente vertical de la tracción es perpendicular al desplazamiento horizontal, por lo que su trabajo es nulo. Solo cambia las fuerzas de contacto, es decir, cuánto presiona la maleta contra el suelo. El peso y la **normal** (la fuerza con la que el suelo sostiene la maleta, perpendicular al suelo) también son verticales y realizan un trabajo nulo en este desplazamiento. Si la maleta se desliza con rozamiento, este se opone al movimiento y realiza un trabajo negativo adicional.

::grafico{assi=0 uguale=1 linee="-0.7,0 4.2,0" vettori="0,0,3,0,s;0,0,1.3,2.25,F" segmenti="1.3,0,1.3,2.25" xmin=-0.8 xmax=4.3 ymin=-0.6 ymax=2.8 titolo="La fuerza y el desplazamiento forman un ángulo de 60°. La proyección horizontal es la mitad de la fuerza."}
:::

:::osservazione{#area-lavoro titolo="El trabajo como área con signo"}
Se considera una gráfica con la posición $x$ del cuerpo a lo largo del movimiento en el eje horizontal y la componente paralela de la fuerza en el eje vertical. En un tramo en el que la fuerza es constante, la gráfica es un segmento horizontal y el trabajo $F_\parallel\cdot\Delta x$ es el área del rectángulo entre el segmento y el eje ($\Delta x$, «delta x», indica la longitud del tramo). La base se mide en metros y la altura en newtons, por lo que el área se mide en julios. El área se toma **con signo**. Un rectángulo por encima del eje representa trabajo positivo y uno por debajo del eje representa trabajo negativo.

Para una serie de tramos se suman las áreas con su signo. Una fuerza que crece linealmente, es decir, en cantidades iguales en tramos iguales, tiene como gráfica un segmento inclinado.
- Si parte de cero, el área es un triángulo y el trabajo es igual a la mitad del producto de la base por la altura.
- Si parte de un valor distinto de cero, el área es un trapecio. El trabajo es la **fuerza media**, es decir, la media entre la fuerza inicial y la final, multiplicada por la longitud del tramo. Una fuerza que aumenta de $4$ a $10\,\mathrm N$ en $3\,\mathrm m$ realiza un trabajo de $\dfrac{4+10}{2}\cdot3\,\mathrm J=21\,\mathrm J$.

Esta interpretación servirá para obtener la energía de un muelle.
:::

:::esempio{titolo="Área positiva y área negativa"}
Un carrito avanza por una guía horizontal. La componente de la fuerza en la dirección del movimiento vale $6\,\mathrm N$ en los primeros $4\,\mathrm m$ y $-4\,\mathrm N$ en los siguientes $3\,\mathrm m$.
- En el primer tramo la fuerza transfiere $6\cdot4\,\mathrm J=24\,\mathrm J$ al carrito.
- En el segundo tramo le resta $4\cdot3\,\mathrm J=12\,\mathrm J$, es decir, realiza un trabajo de $-12\,\mathrm J$.

El trabajo total es $(24-12)\,\mathrm J=12\,\mathrm J$ en una distancia recorrida de $7\,\mathrm m$. La suma de las dos áreas sin signo daría $36\,\mathrm J$ y no tendría en cuenta el cambio de sentido de la fuerza, por lo que el rectángulo situado bajo el eje se cuenta con signo negativo.

::grafico{linee="0,6 4,6;4,-4 7,-4" area="6;0;0;4|0;-4;4;7" segmenti="4,0,4,6;4,0,4,-4;7,0,7,-4" xmin=-0.3 xmax=7.8 ymin=-5.5 ymax=7.5 nomi="x (m),F (N)" titolo="El área entre 0 y 4 m vale +24 J. La situada entre 4 y 7 m vale −12 J."}
:::

## Energía cinética

::::teorema{#cinetica titolo="El trabajo total cambia la energía cinética"}
Una **partícula** es un cuerpo cuyas dimensiones no influyen en el problema estudiado. La **rapidez** $v$ es el módulo de la velocidad, es decir, cuántos metros recorre el cuerpo en un segundo, sin signo. Una partícula de masa $m$ y rapidez $v$ tiene una **energía cinética** de
$$
K=\frac12mv^2.
$$
Con la masa en kilogramos y la rapidez en metros por segundo se obtiene $\mathrm{kg\,m^2/s^2}$, que es el julio. La rapidez aparece al cuadrado, por lo que si se triplica, la energía cinética se multiplica por nueve.

El **trabajo total** $W_{\mathrm{tot}}$ es la suma de los trabajos de todas las fuerzas que actúan sobre el cuerpo durante un tramo. El **teorema de la energía cinética** afirma que el trabajo total es igual a la variación de energía cinética, es decir, a la energía final menos la inicial.
$$
W_{\mathrm{tot}}=\Delta K=K_f-K_i.
$$
El símbolo $\Delta$ («delta») indica siempre el valor final menos el valor inicial. Una fuerza individual puede realizar trabajo positivo mientras que otras realizan trabajo negativo. La variación de energía cinética depende de la suma. Si el trabajo total es positivo, el cuerpo acelera, si es negativo, disminuye su rapidez y, si es nulo, al final tiene la misma rapidez que al principio.
:::dimostrazione
Se considera un tramo rectilíneo a lo largo de un eje en el que la resultante $F_R$ es constante y está dirigida a lo largo del eje. El trabajo total es el trabajo de la resultante, es decir, $F_R\Delta x$.

La segunda ley de Newton afirma que $F_R=ma$, donde $a$ es la aceleración, con los signos tomados según el eje. Por tanto, $W_{\mathrm{tot}}=ma\Delta x$.

En el movimiento con aceleración constante se cumple la relación $v_f^2-v_i^2=2a\Delta x$, por lo que $a\Delta x=\dfrac{v_f^2-v_i^2}{2}$. Al sustituir se obtiene
$$
W_{\mathrm{tot}}=ma\Delta x=\frac12m(v_f^2-v_i^2)=K_f-K_i.
$$
El resultado también es válido cuando la fuerza varía. En ese caso se divide el movimiento en tramos cortos, en cada uno de los cuales la fuerza es casi constante, y se suman las variaciones de energía de los tramos. Los términos intermedios se cancelan porque la energía al final de cada tramo es la energía inicial del tramo siguiente, y queda $K_f-K_i$.
:::
::::

:::esempio{titolo="Frenar reduciendo la energía cinética"}
Un carrito de $2\,\mathrm{kg}$ reduce su rapidez de $6$ a $4\,\mathrm{m/s}$. Las energías cinéticas en los extremos son
$$
K_i=\frac12\cdot2\cdot6^2\,\mathrm J=36\,\mathrm J,\qquad K_f=\frac12\cdot2\cdot4^2\,\mathrm J=16\,\mathrm J.
$$
El trabajo total vale $(16-36)\,\mathrm J=-20\,\mathrm{J}$. El signo es negativo porque la rapidez disminuye.

Si la única fuerza horizontal es un rozamiento de módulo constante $f$ y el carrito recorre $5\,\mathrm{m}$, el trabajo del rozamiento es $-f\cdot5\,\mathrm m$. Al igualarlo a $-20\,\mathrm J$ se halla el módulo $f=\dfrac{20}{5}\,\mathrm{N}=4\,\mathrm{N}$.

Con $m=2\,\mathrm{kg}$ se tiene $K=\dfrac12\cdot2\cdot v^2=v^2$ en julios. En la gráfica I es el punto inicial y F el final.

::grafico{f="x^2" punti="4,16,pieno,F;6,36,pieno,I" xmin=0 xmax=6.7 ymin=0 ymax=44 nomi="v (m/s),K (J)" titolo="Para 2 kg la energía en julios es el cuadrado de la rapidez en m/s."}
:::

:::esempio{titolo="Transferir la energía de un tramo al siguiente"}
Un carrito de $2\,\mathrm{kg}$ entra en un tramo a $3\,\mathrm{m/s}$, por lo que tiene $K_i=\dfrac12\cdot2\cdot3^2\,\mathrm J=9\,\mathrm J$.
- En los primeros $4\,\mathrm m$ la resultante realiza un trabajo de $16\,\mathrm J$. Al cambiar de tramo el carrito tiene $(9+16)\,\mathrm J=25\,\mathrm J$. Como $v^2=\dfrac{2K}{m}=25\,\mathrm{m^2/s^2}$, avanza a $5\,\mathrm{m/s}$.
- En los siguientes $3\,\mathrm m$ un freno realiza un trabajo de $-9\,\mathrm J$. El segundo tramo parte de los $25\,\mathrm J$ ya alcanzados, por lo que quedan $(25-9)\,\mathrm J=16\,\mathrm J$ y la rapidez final es $4\,\mathrm{m/s}$.

En la gráfica de $K$ en función de la posición $x$, la **pendiente** de un segmento es el cociente entre el incremento de energía y la longitud del tramo. En cada tramo la resultante es constante, por lo que la pendiente coincide con la componente de la resultante en la dirección del movimiento. El primer segmento sube $16\,\mathrm J$ en $4\,\mathrm m$, de modo que la resultante vale $\dfrac{16}{4}\,\mathrm N=4\,\mathrm N$. El segundo baja $9\,\mathrm J$ en $3\,\mathrm m$, de modo que vale $-3\,\mathrm N$. Entre A y C la energía aumenta en $(16-9)\,\mathrm J=7\,\mathrm J$, es decir, en el trabajo total a lo largo de todo el recorrido.

::grafico{linee="0,9 4,25 7,16" punti="0,9,pieno,A;4,25,pieno,B;7,16,pieno,C" xmin=-0.4 xmax=7.8 ymin=0 ymax=31 nomi="x (m),K (J)" titolo="En B termina el empuje y comienza el tramo de frenado. La energía es continua en la transición."}
:::

## Energía potencial gravitatoria

:::definizione{#potenziale titolo="Energía asociada a la altura"}
El peso de un cuerpo de masa $m$ es la fuerza $mg$ dirigida hacia abajo, donde $g$ es la aceleración de la gravedad. Cerca del suelo $g$ se considera constante. Vale aproximadamente $9{,}8\,\mathrm{m/s^2}$ y en los ejercicios suele redondearse a $10\,\mathrm{m/s^2}$.

Se elige un nivel de **altura cero**, por ejemplo el suelo. La **altura** $h$ de un punto es su distancia vertical desde ese nivel y es positiva por encima del nivel elegido y negativa por debajo. La **energía potencial gravitatoria** del cuerpo es
$$
U_g=mgh.
$$

Entre una altura inicial $h_i$ y una final $h_f$ se cumplen las relaciones
$$
\Delta U_g=mg(h_f-h_i),\qquad W_g=mg(h_i-h_f)=-\Delta U_g.
$$
La segunda fórmula se deduce de la definición de trabajo. El peso es vertical y apunta hacia abajo, por lo que solo cuenta el desplazamiento vertical $h_f-h_i$, medido en sentido ascendente, y el trabajo del peso es $-mg(h_f-h_i)$.
- En el descenso $h_f<h_i$, por lo que la energía potencial disminuye y el peso realiza trabajo **positivo**.
- En el ascenso $h_f>h_i$, por lo que la energía potencial aumenta y el peso realiza trabajo **negativo**.
- En un recorrido que vuelve a la altura de partida, el trabajo del peso es cero.

Cambiar el nivel cero suma la misma constante a la energía de cada punto. La diferencia entre dos alturas no cambia, por lo que tampoco cambian $\Delta U_g$ ni el trabajo del peso.

El trabajo del peso solo depende de la variación de altura. Una rampa larga y otra más corta con los mismos extremos dan el mismo trabajo del peso, aunque el rozamiento reste cantidades de energía distintas en ambas rampas.
:::

:::esempio{titolo="Una altura de llegada por debajo de cero"}
Un cuerpo de $3\,\mathrm{kg}$ desciende de $h_i=2\,\mathrm{m}$ a $h_f=-1\,\mathrm{m}$, con $g=10\,\mathrm{m/s^2}$. Respecto a la referencia elegida
$$
U_i=3\cdot10\cdot2\,\mathrm J=60\,\mathrm{J},\qquad U_f=3\cdot10\cdot(-1)\,\mathrm J=-30\,\mathrm{J}.
$$
Por tanto, $\Delta U_g=(-30-60)\,\mathrm J=-90\,\mathrm{J}$ y el peso realiza un trabajo de $+90\,\mathrm{J}$. Si se elige el cero en el punto de llegada, las alturas pasan a ser $3\,\mathrm m$ y $0\,\mathrm m$, las energías $90$ y $0\,\mathrm{J}$, y la variación sigue siendo $-90\,\mathrm J$.

::grafico{f="30*x" punti="-1,-30,pieno,F;2,60,pieno,I" xmin=-1.6 xmax=2.5 ymin=-50 ymax=80 nomi="h (m),U (J)" titolo="El trabajo del peso es positivo porque la energía potencial disminuye de I a F."}
:::

:::esempio{titolo="El mismo desnivel y dos longitudes"}
Dos guías conectan los mismos puntos A y B. Ambas descienden $3\,\mathrm m$ (el **desnivel**, es decir, la diferencia de altura). La primera es el segmento AB, cuya longitud es $5\,\mathrm m$ por el teorema de Pitágoras, ya que $\sqrt{3^2+4^2}=5$. La segunda es la línea quebrada que desciende en vertical $3\,\mathrm m$ y después continúa en horizontal $4\,\mathrm m$, por lo que mide $7\,\mathrm m$. En el dibujo la vertical y la horizontal tienen la misma escala, y la línea quebrada representa una guía con un tramo de unión muy corto en la esquina.

Para un carrito de $2\,\mathrm{kg}$ con $g=10\,\mathrm{m/s^2}$, el peso realiza un trabajo de $2\cdot10\cdot3\,\mathrm J=60\,\mathrm J$ en ambos recorridos.

Si sobre el carrito actúa también una fuerza resistente **tangencial**, es decir, dirigida a lo largo de la guía y opuesta al movimiento, de módulo constante $4\,\mathrm N$, su trabajo depende de la longitud de la guía.
- En la primera guía vale $-4\cdot5\,\mathrm J=-20\,\mathrm J$ y el trabajo neto es $(60-20)\,\mathrm J=40\,\mathrm J$.
- En la segunda vale $-4\cdot7\,\mathrm J=-28\,\mathrm J$ y el trabajo neto es $(60-28)\,\mathrm J=32\,\mathrm J$.

Por tanto, el carrito recibe $8\,\mathrm J$ más de trabajo neto a lo largo del recorrido corto. Se supone que logra completar ambos recorridos.

::grafico{assi=0 uguale=1 linee="0,3 4,0;0,3 0,0 4,0" punti="0,3,pieno,A;4,0,pieno,B" segmenti="-0.35,0,-0.35,3" etichette="-1.02,1.45,3 m;1.85,1.77,5 m;1.15,-0.35,4 m" xmin=-1.35 xmax=4.9 ymin=-0.7 ymax=3.6 titolo="Las guías unen A y B con el mismo desnivel. La longitud de la línea quebrada es 3 m + 4 m."}
:::

## Energía elástica

:::teorema{#elastica titolo="Energía de un muelle ideal"}
La **longitud natural** de un muelle es su longitud cuando nada tira de él ni lo comprime. La **deformación** $x$ es la diferencia entre la longitud del muelle y su longitud natural. Es positiva si el muelle está estirado y negativa si está comprimido.

La fuerza del muelle sobre el cuerpo unido al extremo libre viene dada por la **ley de Hooke**
$$
F_e=-kx.
$$
- $k$ es la **constante elástica**, medida en newtons por metro ($\mathrm{N/m}$), e indica cuántos newtons se necesitan para deformar el muelle un metro.
- El signo menos indica que la fuerza elástica se opone a la deformación. El muelle estirado tira hacia atrás y el comprimido empuja hacia fuera.
- La ley se cumple en el **régimen lineal**, es decir, mientras la deformación sea lo bastante pequeña para no dañar el muelle. Un muelle ideal es un muelle de masa despreciable para el que la ley se cumple siempre.

Se estira el muelle **lentamente**, es decir, sin dar energía cinética al extremo, desde $0$ hasta una deformación $x>0$. La fuerza exterior necesaria es igual y opuesta a $F_e$, por lo que su módulo crece linealmente de cero a $kx$. Su trabajo es el área bajo la recta en la gráfica de fuerza frente a deformación, es decir, el área de un triángulo de base $x$ y altura $kx$.
$$
\frac12\cdot x\cdot kx=\frac12kx^2.
$$
Este trabajo queda almacenado en el muelle como **energía potencial elástica**,
$$
U_e=\frac12 kx^2.
$$
Una compresión del mismo módulo da la misma energía porque $(-x)^2=x^2$. A igualdad de deformación, la energía es proporcional a $k$. Para el mismo muelle, si se duplica la deformación la energía se multiplica por cuatro.

Cuando el muelle vuelve hacia su longitud natural, la fuerza elástica tiene el sentido del movimiento del extremo y realiza trabajo positivo. Entre una deformación inicial y una final, el trabajo de la fuerza elástica es
$$
W_e=U_{e,i}-U_{e,f}.
$$
El factor $\dfrac12$ aparece porque la fuerza es variable y durante la carga solo alcanza $kx$ al final. El producto $kx\cdot x$ de la fuerza final por la deformación completa es el área del rectángulo y vale el doble del trabajo de carga.
:::

:::esempio{titolo="Área bajo la gráfica de la fuerza necesaria para cargar un muelle"}
Un muelle con $k=100\,\mathrm{N/m}$ se estira $0{,}10\,\mathrm{m}$. La fuerza de carga aumenta hasta $100\cdot0{,}10\,\mathrm N=10\,\mathrm{N}$. La energía es el área del triángulo hasta el punto A.
$$
U_e=\frac12\cdot0{,}10\cdot10\,\mathrm{J}=0{,}50\,\mathrm{J}.
$$
El factor un medio aparece porque la fuerza crece linealmente, de modo que la fuerza media es $5\,\mathrm N$, la mitad de la final.

::grafico{f="100*x" area="100*x;0;0;0.10" punti="0.1,10,pieno,A" etichette="0.086,-0.58,0,10 m" xmin=0 xmax=0.12 ymin=0 ymax=13 nomi="x (m),F (N)" titolo="El área del triángulo durante la carga vale 0,50 J."}
:::

:::esempio{titolo="Descargar solo en parte un muelle"}
Un muelle con $k=250\,\mathrm{N/m}$ pasa de una compresión de $0{,}12\,\mathrm m$ a otra de $0{,}04\,\mathrm m$. Las deformaciones son negativas, $x_i=-0{,}12\,\mathrm m$ y $x_f=-0{,}04\,\mathrm m$, y el extremo libre se desplaza en el sentido positivo, es decir, hacia la longitud natural.
- La fuerza elástica vale inicialmente $-250\cdot(-0{,}12)\,\mathrm N=30\,\mathrm N$ y disminuye hasta $-250\cdot(-0{,}04)\,\mathrm N=10\,\mathrm N$.
- Las energías en los dos extremos son $\dfrac12\cdot250\cdot0{,}12^2\,\mathrm J=1{,}8\,\mathrm J$ y $\dfrac12\cdot250\cdot0{,}04^2\,\mathrm J=0{,}2\,\mathrm J$.
- Por tanto, la fuerza elástica realiza el trabajo positivo $W_e=(1{,}8-0{,}2)\,\mathrm J=1{,}6\,\mathrm J$.

En la gráfica la fuerza es positiva en todo el tramo. El área es un trapecio de base $0{,}08\,\mathrm m$ y fuerza media $\dfrac{30+10}{2}\,\mathrm N=20\,\mathrm N$, por lo que vale $20\cdot0{,}08\,\mathrm J=1{,}6\,\mathrm J$, el mismo trabajo obtenido a partir de la diferencia entre las dos energías. Cada una de las dos energías se calcula con su propia deformación medida desde la longitud natural y solo después se restan. El cálculo $\dfrac12\cdot250\cdot0{,}08^2\,\mathrm J=0{,}8\,\mathrm J$, realizado con la diferencia de las deformaciones, da un valor distinto.

::grafico{f="-250*x" area="-250*x;0;-0.12;-0.04" punti="-0.12,30,pieno,I;-0.04,10,pieno,F" etichette="-0.135,-2.25,−0,12 m;-0.054,-2.25,−0,04 m" xmin=-0.15 xmax=0.018 ymin=-4 ymax=38 nomi="x (m),F_e (N)" titolo="El muelle realiza trabajo positivo mientras el extremo se mueve de I hacia F."}
:::

## Conservación de la energía mecánica

:::teorema{#conservazione titolo="Transformaciones entre energía cinética y potencial"}
La **energía mecánica** de un cuerpo es la suma de su energía cinética y las energías potenciales de las fuerzas presentes, en este caso la gravitatoria y la elástica.
$$
E_m=K+U_g+U_e.
$$
Se supone que solo el peso y la fuerza elástica realizan trabajo. Entonces el trabajo total es
$$
W_{\mathrm{tot}}=W_g+W_e=-\Delta U_g-\Delta U_e.
$$
El teorema de la energía cinética da $\Delta K=W_{\mathrm{tot}}$, por lo que $\Delta K=-\Delta U_g-\Delta U_e$, es decir, $\Delta K+\Delta U_g+\Delta U_e=0$. Por tanto, la energía mecánica no cambia, $\Delta E_m=0$, y se cumple la **conservación de la energía mecánica**.
$$
K_i+U_{g,i}+U_{e,i}=K_f+U_{g,f}+U_{e,f}.
$$
El resultado también es válido en presencia de una **ligadura fija**, es decir, una guía, un plano o un hilo fijo que sostiene el cuerpo, si su fuerza es siempre perpendicular al desplazamiento, porque entonces su trabajo es nulo. Es el caso de la normal de una rampa lisa, es decir, sin rozamiento.

Un cuerpo parte del reposo y salva un desnivel $h$ en un descenso sin rozamiento. Toda la disminución de energía gravitatoria se transforma en energía cinética.
$$
mgh=\frac12mv^2.
$$
Se dividen los dos miembros entre $m$ y se multiplican por $2$, por lo que $v^2=2gh$ y $v=\sqrt{2gh}$. La masa se simplifica porque en este caso todas las energías que intervienen son proporcionales a $m$.
:::

:::osservazione{#energia-attrito titolo="Balance cuando actúan otras fuerzas"}
Se indica con $W_{\mathrm{oth}}$ el trabajo de las **demás fuerzas**, es decir, de todas las fuerzas que realizan trabajo excepto el peso y la fuerza elástica (el subíndice oth procede del inglés *other*, «otras»). El trabajo total es $W_g+W_e+W_{\mathrm{oth}}$ y el mismo razonamiento usado para la conservación da
$$
\Delta E_m=W_{\mathrm{oth}}.
$$
- Un rozamiento opuesto al deslizamiento a lo largo de un plano fijo realiza trabajo negativo sobre el cuerpo y reduce su energía mecánica. La energía extraída se transforma, por ejemplo, en **energía interna** del cuerpo y de la superficie, es decir, en energía asociada al movimiento de las partículas que los forman y que se manifiesta como calentamiento.
- En cambio, un motor o una mano pueden transferir energía al cuerpo y aumentar $E_m$.

El trabajo del peso ya está incluido en $\Delta U_g$ y el del muelle en $\Delta U_e$, por lo que estos dos trabajos no intervienen en $W_{\mathrm{oth}}$. Añadirlos también ahí supondría contarlos dos veces.

Por ejemplo, un bloque unido a un muelle parte del reposo y acaba en reposo sobre una guía horizontal, con $4\,\mathrm J$ de energía elástica inicial. La mano realiza un trabajo de $7\,\mathrm J$ y el rozamiento uno de $-2\,\mathrm J$, por lo que $E_m$ aumenta en $5\,\mathrm J$. Como $K$ y $U_g$ no cambian, la energía elástica final es $(4+5)\,\mathrm J=9\,\mathrm J$.
:::

:::esempio{titolo="El mismo desnivel con y sin rozamiento"}
Un carrito de $2\,\mathrm{kg}$ parte del reposo y desciende $5\,\mathrm{m}$ con $g=10\,\mathrm{m/s^2}$. La disminución de energía gravitatoria es $2\cdot10\cdot5\,\mathrm J=100\,\mathrm J$.
- Sin rozamiento $K_f=100\,\mathrm{J}$, por lo que $v^2=\dfrac{2\cdot100}{2}\,\mathrm{m^2/s^2}=100\,\mathrm{m^2/s^2}$ y la rapidez es $10\,\mathrm{m/s}$.
- Si el rozamiento realiza un trabajo de $-36\,\mathrm{J}$, el balance $\Delta E_m=W_{\mathrm{oth}}$ da $K_f=(100-36)\,\mathrm J=64\,\mathrm{J}$, por lo que $v^2=64\,\mathrm{m^2/s^2}$ y la rapidez es $8\,\mathrm{m/s}$.

La variación de altura es la misma, mientras que cambia el trabajo de las demás fuerzas. El resultado supone que el carrito llega al final del descenso.
:::

:::attenzione{titolo="Comprobar que el carrito alcanza el tramo siguiente"}
Un carrito de $2\,\mathrm{kg}$ entra a $4\,\mathrm{m/s}$ en un tramo horizontal de $4\,\mathrm m$ con una fuerza resistente constante de $5\,\mathrm N$. La energía cinética en la entrada es $\dfrac12\cdot2\cdot4^2\,\mathrm J=16\,\mathrm J$. Para atravesar todo el tramo el carrito tendría que ceder $5\cdot4\,\mathrm J=20\,\mathrm J$, más energía de la que posee, de modo que se detiene antes. En el punto de parada el trabajo resistente $5\,\mathrm N\cdot d$ le ha quitado los $16\,\mathrm J$ completos, por lo que $5d=16$ y la distancia desde la entrada es $d=3{,}2\,\mathrm m$.

Un motor situado después del tramo solo suministraría nueva energía si el carrito llegara hasta él. Por tanto, un balance entre la salida y la llegada solo es válido si en cada fase intermedia la energía cinética calculada es positiva.
:::

:::esempio{titolo="Descenso, tramo rugoso y compresión"}
Un carrito de $2\,\mathrm{kg}$ parte del reposo en A, a $2{,}5\,\mathrm m$ de altura respecto al plano horizontal. El descenso hasta B es liso. Entre B y C se desliza durante $2\,\mathrm m$ contra un rozamiento constante de $7\,\mathrm N$ (el tramo **rugoso**). Desde C entra en un tramo liso y comprime un muelle de constante $200\,\mathrm{N/m}$ hasta detenerse un instante en D. Se supone $g=10\,\mathrm{m/s^2}$ y se toma el plano horizontal como nivel de altura cero.

::grafico{assi=0 uguale=1 linee="0,2.5 0.8,2.42 1.6,2 2.3,1 3.1,0.22 4,0 8,0;6.48,0.22 6.64,0.34 6.86,0.1 7.08,0.34 7.3,0.1 7.52,0.34 7.7,0.22;7.7,0 7.7,0.6" punti="0,2.5,pieno,A;4,0,pieno,B;6,0,pieno,C;6.6,0,pieno,D" segmenti="4,-0.3,6,-0.3" etichette="4.72,-0.56,2 m" xmin=-0.7 xmax=8.45 ymin=-0.82 ymax=3.15 titolo="El descenso es liso. El freno actúa únicamente entre B y C. La compresión tiene lugar en el tramo liso."}

- En A toda la energía es gravitatoria, $2\cdot10\cdot2{,}5\,\mathrm J=50\,\mathrm J$. El descenso es liso, por lo que en B estos $50\,\mathrm J$ se han transformado en energía cinética.
- Entre B y C el rozamiento realiza un trabajo de $-7\cdot2\,\mathrm J=-14\,\mathrm J$. En C quedan $(50-14)\,\mathrm J=36\,\mathrm J$ de energía mecánica, aún toda cinética, porque el plano está a altura cero y el muelle todavía no se ha comprimido.

La tabla resume los estados, con $U=U_g+U_e$.

| Punto | $K$ (J) | $U$ (J) | $E_m$ (J) |
| --- | ---: | ---: | ---: |
| A | 0 | 50 | 50 |
| B | 50 | 0 | 50 |
| C | 36 | 0 | 36 |
| D | 0 | 36 | 36 |

De C a D el tramo es liso, por lo que la energía mecánica se conserva y se transfiere íntegramente al muelle. Por tanto, en D se cumple
$$
\frac12\cdot200x^2=36,\qquad x^2=\frac{36}{100}=0{,}36,
$$
y el módulo de la compresión es $0{,}60\,\mathrm m$. En todo el recorrido, la disminución de $E_m$ de $50$ a $36\,\mathrm J$ coincide con el trabajo del rozamiento, la única fuerza que realiza trabajo sin estar representada por una energía potencial. En cambio, las variaciones de $K$ en cada tramo son distintas porque la rapidez en B difiere de la de C.

::grafico{linee="4,50 6,36 6.6,36" punti="4,50,pieno,B;6,36,pieno,C;6.6,36,pieno,D" xmin=3.65 xmax=7.25 ymin=28 ymax=56 nomi="x (m),E_m (J)" titolo="En el plano, la energía mecánica solo disminuye durante el deslizamiento por el tramo rugoso."}
:::

## Potencia y rendimiento

:::definizione{#potenza titolo="Energía transferida por unidad de tiempo"}
La **potencia media** $\mathcal P_m$ es el trabajo dividido entre la duración $\Delta t$ del intervalo en que se realiza.
$$
\mathcal P_m=\frac{W}{\Delta t}.
$$
La duración es positiva. La potencia se mide en **vatios**. Un vatio ($\mathrm W$, en letra redonda, mientras que el trabajo $W$ va en cursiva) equivale a un julio por segundo. Un kilovatio equivale a $1\,\mathrm{kW}=1000\,\mathrm W$. Un motor que realiza un trabajo de $1400\,\mathrm J$ en $8\,\mathrm s$ tiene una potencia media de $\dfrac{1400}{8}\,\mathrm W=175\,\mathrm W$.

Dos motores pueden transferir la misma energía en tiempos distintos. El que la suministra en menos tiempo tiene mayor potencia media, porque se divide el mismo trabajo entre una duración menor.

Si la fuerza paralela y la velocidad son constantes, el desplazamiento es $s=v\,\Delta t$. Al sustituir en la expresión del trabajo $W=F_\parallel s$ se obtiene
$$
\mathcal P=\frac{F_\parallel v\,\Delta t}{\Delta t}=F_\parallel v.
$$
:::

:::esempio{titolo="Dos duraciones y una sola potencia media"}
Un motor suministra $120\,\mathrm W$ durante $2\,\mathrm s$ y después $45\,\mathrm W$ durante $8\,\mathrm s$. En la gráfica de la potencia en función del tiempo, cada tramo forma un rectángulo cuya base es la duración y cuya altura es la potencia, y su área es el trabajo de ese tramo.
- El primer rectángulo vale $120\cdot2\,\mathrm J=240\,\mathrm J$.
- El segundo vale $45\cdot8\,\mathrm J=360\,\mathrm J$.

El trabajo total es, por tanto, $600\,\mathrm J$ y, para $10\,\mathrm s$ de funcionamiento, la potencia media vale $\dfrac{600}{10}\,\mathrm W=60\,\mathrm W$.

El tramo a $45\,\mathrm W$ dura más y, por tanto, tiene mayor peso en el cálculo de la media. Por eso la potencia media está más cerca de $45\,\mathrm W$ que de $120\,\mathrm W$. Si entre los dos tramos se introduce una pausa con el motor apagado, el total en julios se mantiene igual mientras aumenta la duración sobre la que se calcula la media, por lo que la potencia media disminuye.

::grafico{linee="0,120 2,120;2,45 10,45" area="120;0;0;2|45;0;2;10" segmenti="2,0,2,120;10,0,10,45" xmin=-0.4 xmax=10.9 ymin=0 ymax=144 nomi="t (s),P (W)" titolo="Los dos rectángulos valen 240 J y 360 J. El segundo transfiere más energía pese a su menor potencia."}
:::

:::osservazione{titolo="Potencia de una fuerza y potencia resultante"}
Cuando la rapidez varía, el cociente $\dfrac{W}{\Delta t}$ sigue dando la potencia media en el intervalo. En cambio, el producto $F_\parallel v$ da la potencia de esa fuerza en un instante concreto, con la componente y la rapidez de ese instante. Una fuerza perpendicular a la velocidad tiene $F_\parallel=0$, por lo que en ese instante su potencia es nula.

Una grúa eleva a velocidad constante una masa de $100\,\mathrm{kg}$ a $0{,}20\,\mathrm{m/s}$, con $g=10\,\mathrm{m/s^2}$. La velocidad es constante, por lo que la fuerza de la grúa equilibra el peso y vale $100\cdot10\,\mathrm N=1000\,\mathrm N$ hacia arriba. Su potencia útil vale $1000\cdot0{,}20\,\mathrm W=200\,\mathrm W$. El peso se opone al movimiento y realiza trabajo con una potencia de $-200\,\mathrm W$. Por tanto, la potencia resultante sobre la carga es cero y la energía cinética permanece constante.
:::

:::definizione{#rendimento titolo="Fracción útil de la energía de entrada"}
Una máquina absorbe energía (por ejemplo, eléctrica) y devuelve una parte en la forma que se necesita, llamada **energía útil**. El resto se transforma en otras formas de energía, por ejemplo, calentando la máquina. El **rendimiento** $\eta$ (se lee «eta») es el cociente entre la energía útil $E_u$ y la energía absorbida $E_i$ («i» indica la entrada) en el mismo proceso, medidas durante el mismo intervalo.
$$
\eta=\frac{E_u}{E_i}=\frac{\mathcal P_u}{\mathcal P_i}.
$$
- El cociente entre las potencias es válido si ambas son potencias medias durante el mismo intervalo, porque dividir las dos energías entre la misma duración no cambia su cociente.
- La energía útil es una parte de la energía absorbida, por lo que $\eta$ es un número entre $0$ y $1$. El valor porcentual es $100\eta\,\%$.
- Si toda la energía útil de salida de un primer dispositivo entra en un segundo, el rendimiento del conjunto es el producto de los dos rendimientos. Por ejemplo, con $80\%$ y $75\%$ se tiene $0{,}80\cdot0{,}75=0{,}60$, es decir, $60\%$.

Si un motor absorbe $500\,\mathrm{J}$ y suministra $350\,\mathrm{J}$ útiles, el rendimiento vale $\dfrac{350}{500}=0{,}70$, es decir, $70\%$. Los $(500-350)\,\mathrm J=150\,\mathrm{J}$ restantes no forman parte de la salida útil. Si el proceso dura $5\,\mathrm{s}$, las dos potencias medias valen $\dfrac{500}{5}\,\mathrm W=100\,\mathrm{W}$ y $\dfrac{350}{5}\,\mathrm W=70\,\mathrm{W}$, y su cociente sigue siendo $0{,}70$.
:::
