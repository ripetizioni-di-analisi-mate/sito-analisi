---
titolo: "Las leyes de la dinámica"
sommario: "Cómo aislar un cuerpo, construir el diagrama de fuerzas y obtener la aceleración en un plano o en una curva."
---

## Fuerzas y resultante

:::definizione{#risultante titolo="La suma de las fuerzas"}
Una **fuerza** es un empuje o una tracción que un cuerpo ejerce sobre otro, como la mano que empuja un carrito o la Tierra que atrae una piedra. Por tanto, toda fuerza surge de una **interacción** entre dos cuerpos. La fuerza es un **vector**, es decir, se representa mediante una flecha que tiene un **módulo** (el valor numérico), una **dirección** (la recta sobre la que se encuentra) y un **sentido** (indicado por la punta). Se mide en **newtons**, de símbolo $\mathrm N$, la unidad de fuerza del Sistema Internacional (SI). La letra con la flecha, $\vec F$, indica el vector y la letra sin flecha, $F$, indica el módulo.

En este capítulo se estudia la **traslación** de un cuerpo, es decir, el movimiento en el que todas sus partes se desplazan del mismo modo, sin girar. Para estudiarla, primero se elige el cuerpo. Después se dibujan únicamente las fuerzas que otros cuerpos ejercen sobre el elegido. Este dibujo es el **diagrama de fuerzas**. Para un libro sobre la mesa, contiene el peso (fuerza de la Tierra sobre el libro) y la fuerza de la mesa sobre el libro, mientras que la fuerza del libro sobre la mesa pertenece al diagrama de la mesa.

La **resultante** $\vec F_R$ (el subíndice $R$ indica «resultante») es la suma vectorial de las flechas del diagrama, es decir, la fuerza que por sí sola equivale a todas ellas. Para calcularla se eligen dos ejes perpendiculares $x$ e $y$, cada uno con un sentido positivo. La **componente** de una fuerza a lo largo de un eje es su proyección sobre el eje, con signo $+$ si la fuerza apunta en el sentido positivo y $-$ en el caso opuesto. Se pueden sumar por separado las componentes a lo largo de los dos ejes.
$$
F_{Rx}=\sum_j F_{jx},\qquad F_{Ry}=\sum_j F_{jy}.
$$
El símbolo $\sum$ (sigma mayúscula) indica una suma y el índice $j$ numera las fuerzas, por lo que $F_{Rx}=F_{1x}+F_{2x}+\dots$

El signo de cada componente depende del sentido elegido para el eje. Por eso, una fuerza hacia la derecha y otra hacia la izquierda sobre la misma recta se suman con signos opuestos. En una mesa horizontal, el peso y la **normal**, es decir, la fuerza de la mesa perpendicular a su superficie, son verticales y solo contribuyen en el eje vertical. Dos empujes horizontales solo contribuyen en el otro eje. Una fuerza oblicua contribuye en ambos ejes.

El módulo de la resultante se obtiene mediante el teorema de Pitágoras, porque las dos componentes son los catetos de un triángulo rectángulo cuya hipotenusa es la resultante. Con $F_{Rx}=6\,\mathrm N$ y $F_{Ry}=8\,\mathrm N$ se tiene $F_R=\sqrt{6^2+8^2}\,\mathrm N=10\,\mathrm N$.
:::

:::esempio{titolo="Carrito empujado desde dos lados"}
Si se elige como positivo el sentido hacia la derecha, los empujes son $+9\,\mathrm{N}$ y $-5\,\mathrm{N}$. La componente horizontal de la resultante es $(9-5)\,\mathrm N=4\,\mathrm{N}$, positiva, por tanto hacia la derecha. En vertical actúan el peso $P$ y la normal $N$. Si el carrito permanece sobre el plano horizontal y no actúa ninguna otra fuerza en vertical, la normal compensa el peso. Al sumar los vectores queda, por tanto, únicamente la componente horizontal de $4\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1,-0.5 1,-0.5 1,0.5 -1,0.5" linee="-3,-0.55 3,-0.55" vettori="0,0,2.7,0,F₁;0,0,-1.5,0,F₂;0,0,0,1.2,N;0,0,0,-1.2,P" xmin=-3.2 xmax=3.4 ymin=-1.7 ymax=1.7 titolo="Diagrama del carrito. Los dos empujes tienen sentidos opuestos, al igual que el peso y la normal."}
:::

:::esempio{titolo="Compensación de una sola componente"}
Un trineo sobre una superficie horizontal de hielo recibe un empuje de $12\,\mathrm N$ hacia el este. Una segunda cuerda tira de él en una dirección comprendida entre el norte y el oeste, más próxima al norte. En los ejes horizontales con el este y el norte positivos, sus componentes valen $(-3;4)\,\mathrm N$. La notación $(a;b)$ indica la componente $a$ hacia el este y la componente $b$ hacia el norte, por lo que la cuerda tira con $3\,\mathrm N$ hacia el oeste y con $4\,\mathrm N$ hacia el norte. El peso y la normal se compensan en el eje vertical. Al sumar las componentes a lo largo de los dos ejes horizontales se obtiene

$$
\vec F_R=\bigl(12-3;0+4\bigr)\,\mathrm N=(9;4)\,\mathrm N.
$$

La cuerda reduce la componente hacia el este de $12\,\mathrm N$ a $9\,\mathrm N$ e introduce una componente de $4\,\mathrm N$ hacia el norte. Para que la resultante se dirija exactamente hacia el este, se añade una tracción de $4\,\mathrm N$ hacia el sur, de componentes $(0;-4)\,\mathrm N$, que anula la componente hacia el norte. Quedan entonces $9\,\mathrm N$ a lo largo del eje este-oeste. Si se invirtiera solo el sentido de ese eje, la componente pasaría a ser $-9\,\mathrm N$ y la fuerza seguiría apuntando hacia el este, porque lo que ha cambiado es el eje y la fuerza sigue siendo la misma. Por eso, junto con cada componente de fuerza o aceleración, se indica qué sentido del eje es positivo.
:::

## Primera ley

:::teorema{#inerzia titolo="Equilibrio y velocidad constante"}
En un **sistema de referencia inercial**, un cuerpo sometido a una resultante nula mantiene su velocidad vectorial. Si está en reposo, permanece en reposo. Si se mueve, sigue una línea recta con velocidad constante, es decir, describe un **movimiento rectilíneo uniforme**.

Un **sistema de referencia** es el cuerpo, con sus ejes, respecto al cual se miden posiciones y velocidades, por ejemplo el suelo del aula. Se denomina **inercial** si en él se cumple esta ley. Mantener la velocidad vectorial significa conservar su módulo, su dirección y su sentido. El módulo de la velocidad se llama **rapidez**.

Un laboratorio en reposo respecto al suelo se puede tratar como inercial en muchos experimentos de corta duración. Un sistema de ejes solidario con un vehículo que acelera, frena o toma una curva no es inercial. En una plataforma lisa que acelera hacia la derecha a $2\,\mathrm{m/s^2}$, por ejemplo, un disco sometido a una resultante nula tiene una aceleración $(0-2)\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$ respecto a la plataforma. Las leyes del capítulo se aplican en el sistema de referencia inercial elegido, por lo general el suelo.
:::

:::esempio{titolo="Reposo y traslación con resultante nula"}
Un libro en reposo sobre la mesa recibe una fuerza hacia abajo de la Tierra y otra hacia arriba de la mesa. Si los módulos coinciden, la suma vale cero y la velocidad sigue siendo nula. En una vía horizontal con rozamiento despreciable, un carrito que ya está en movimiento también tiene resultante nula, porque el peso y la normal se compensan y ninguna fuerza actúa en horizontal. El carrito sigue entonces con la velocidad que lleva. En ambos casos la resultante es cero y las velocidades son distintas, por lo que una resultante nula solo establece que la velocidad no cambia.

Si el carrito pasa delante de un sensor a $2\,\mathrm{m/s}$ y la resultante sigue siendo nula, en los $3\,\mathrm s$ siguientes recorre $(2)(3)\,\mathrm m=6\,\mathrm m$. En la gráfica de la velocidad en función del tiempo, al carrito le corresponde la recta $v=2\,\mathrm{m/s}$ (punto $A$ en $3\,\mathrm s$) y al libro la recta $v=0$ (punto $B$). La **pendiente** de una recta es el incremento de la magnitud vertical dividido entre el incremento de la horizontal. En esta gráfica es la aceleración, por lo que vale cero para ambas rectas. En cambio, la gráfica de la posición tendría pendiente $2\,\mathrm{m/s}$, porque en ella la pendiente es la velocidad. Para reconocer el movimiento uniforme se comprueba, por tanto, qué magnitud figura en el eje vertical. La altura de la gráfica de la velocidad indica con qué rapidez avanza el carrito, mientras que la pendiente indica la aceleración.

::grafico{f="2;0" punti="3,2,pieno,A;3,0,pieno,B" xmin=0 xmax=4 ymin=-1 ymax=4 nomi="t (s),v (m/s)" legenda="\text{carrito};\text{libro}" titolo="El carrito y el libro tienen velocidades distintas. Ambas rectas tienen pendiente cero."}
:::

:::attenzione
Una fuerza constante orientada en el sentido del movimiento hace variar la velocidad si las demás fuerzas no la compensan. En una carretera real, sobre una bicicleta actúan resistencias opuestas al movimiento, como la del aire. A velocidad constante, la resultante es nula, por lo que el empuje tiene el mismo módulo que el conjunto de las resistencias. En el modelo sin resistencias, el movimiento uniforme se mantiene incluso sin empuje.
:::

## Segunda ley

:::teorema{#newton titolo="Resultante, masa y aceleración"}
La **aceleración** es la variación de la velocidad dividida entre el tiempo en que se produce. Una aceleración de $3\,\mathrm{m/s^2}$ significa que la velocidad varía en $3\,\mathrm{m/s}$ cada segundo. En un sistema de referencia inercial, para un cuerpo de masa $m$ constante, la aceleración y la resultante están relacionadas por
$$
\vec F_R=m\vec a,\qquad F_{Rx}=ma_x,\qquad F_{Ry}=ma_y.
$$
La relación se cumple en todo instante y de ella se obtienen $a=\dfrac{F_R}{m}$ y $m=\dfrac{F_R}{a}$. Como $m$ es positiva, $\vec a$ tiene la misma dirección y el mismo sentido que $\vec F_R$, porque multiplicar un vector por un número positivo solo modifica su módulo. Una masa mayor requiere una resultante mayor para obtener la misma aceleración. De la relación también se deduce la unidad $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$. Un newton es la resultante que comunica a un kilogramo una aceleración de un metro por segundo al cuadrado.
:::

:::esempio{titolo="Aceleración a partir de una resultante con signo"}
Sobre un carrito de $2\,\mathrm{kg}$ actúa una resultante horizontal de $-6\,\mathrm{N}$, con la derecha positiva. Su aceleración es
$$
a_x=\frac{-6}{2}\,\mathrm{m/s^2}=-3\,\mathrm{m/s^2},
$$
es decir, apunta hacia la izquierda. Si inicialmente el carrito va hacia la derecha, la velocidad es positiva y la aceleración negativa, por lo que en un primer intervalo el carrito reduce su rapidez. En cambio, si va hacia la izquierda, la velocidad y la aceleración tienen el mismo signo, de modo que la rapidez aumenta. La ley determina la aceleración. Para saber cómo cambia la rapidez también se necesita la velocidad inicial.

En la gráfica de la resultante en función de la aceleración, la recta $F=2a$ pasa por el origen con pendiente igual a la masa. El punto $A$ corresponde a este ejemplo y $B$ a una resultante de $4\,\mathrm N$ con $a=2\,\mathrm{m/s^2}$.

::grafico{f="2*x" punti="-3,-6,pieno,A;2,4,pieno,B" xmin=-4 xmax=4 ymin=-9 ymax=9 nomi="a (m/s²),F (N)" titolo="Para una masa de 2 kg, la razón entre la resultante y la aceleración es constante."}
:::

:::osservazione{titolo="Resultante y fuerza que indica el sensor"}
Un motor tira de un carrito de $2\,\mathrm{kg}$ y un sensor de fuerza mide únicamente la tracción del motor. Para una tracción de $6\,\mathrm N$ se mide $a=2\,\mathrm{m/s^2}$ y para una de $10\,\mathrm N$ se mide $a=4\,\mathrm{m/s^2}$. Por la segunda ley, la resultante vale $(2)(2)\,\mathrm N=4\,\mathrm N$ en la primera prueba y $(2)(4)\,\mathrm N=8\,\mathrm N$ en la segunda. En ambas, la fuerza medida supera en $2\,\mathrm N$ a la resultante, por lo que sobre el carrito actúa también una resistencia constante de $2\,\mathrm N$ opuesta a la tracción. La **ordenada en el origen** de una recta es el valor en el que la recta corta el eje vertical. En la gráfica de la tracción en función de la aceleración, la ordenada en el origen es $2\,\mathrm N$ y representa la resistencia. En la gráfica de la resultante en función de la aceleración, la ordenada en el origen es cero.
:::

:::esempio{titolo="La lectura de una báscula en un ascensor"}
Una persona de masa $60\,\mathrm{kg}$ sube en un ascensor. En los últimos instantes antes de detenerse, el ascensor reduce su rapidez, por lo que la aceleración, de módulo $0{,}5\,\mathrm{m/s^2}$, se opone a la velocidad y apunta hacia abajo. Si se toma como positivo el sentido hacia arriba y se utiliza $g=10\,\mathrm{m/s^2}$, el peso tiene módulo $600\,\mathrm N$. La báscula ejerce hacia arriba una normal $N$ e indica su módulo, igual al de la fuerza con la que la persona la presiona (tercera ley, apartado siguiente). El balance vertical es

$$
\begin{aligned}
N-(60)(10)\,\mathrm N&=(60)(-0{,}5)\,\mathrm N,\\[6pt]
N-600\,\mathrm N&=-30\,\mathrm N,\\[6pt]
N&=(600-30)\,\mathrm N=570\,\mathrm N.
\end{aligned}
$$

Por tanto, la lectura de la báscula en newtons es $570\,\mathrm N$. El peso gravitatorio conserva el valor de $600\,\mathrm N$. La diferencia $30\,\mathrm N$ es el módulo de la resultante, dirigida hacia abajo durante el frenado. En cambio, una subida a velocidad constante daría $N=600\,\mathrm N$, como en un ascensor en reposo, porque en ambos casos la aceleración es nula y, por tanto, la resultante es cero.

::grafico{assi=0 uguale=1 poligoni="-0.35,-0.22 0.35,-0.22 0.35,0.55 -0.35,0.55" linee="-1,-0.25 1,-0.25" vettori="0,0,0,1.9,N;0,0,0,-2,P" xmin=-1.7 xmax=1.7 ymin=-2.5 ymax=2.5 titolo="Sobre la persona actúan una normal de 570 N hacia arriba y un peso de 600 N hacia abajo."}
:::

## Tercera ley

:::teorema{#azione-reazione titolo="Las dos fuerzas de una interacción"}
Si $A$ ejerce una fuerza sobre $B$, entonces $B$ ejerce sobre $A$ una fuerza de igual módulo y sentido opuesto.
$$
\vec F_{A\to B}=-\vec F_{B\to A}.
$$
El símbolo $\vec F_{A\to B}$ indica la fuerza de $A$ sobre $B$. El signo menos indica el vector opuesto. Las dos fuerzas son del mismo tipo (ambas de contacto o ambas gravitatorias), son simultáneas, es decir, existen en el mismo instante, y actúan sobre cuerpos distintos. Por tanto, en el diagrama de un solo cuerpo aparece únicamente una de las dos fuerzas del par.

Un **sistema** es un conjunto de cuerpos que se estudian conjuntamente. Las fuerzas **internas** son las que se ejercen entre sí los cuerpos del sistema y las **externas** proceden de cuerpos ajenos al sistema. Si se estudia el conjunto de los dos cuerpos, las dos fuerzas del par son internas y su suma es nula, de modo que la resultante sobre el sistema es la suma de las fuerzas externas únicamente.
:::

:::esempio{titolo="Dos patinadores que se empujan entre sí"}
Sobre hielo con un rozamiento casi nulo, dos patinadores de $40\,\mathrm{kg}$ y $60\,\mathrm{kg}$ se empujan entre sí. Si la fuerza horizontal de contacto es $60\,\mathrm{N}$, por la tercera ley cada uno recibe una fuerza de ese módulo y los sentidos son opuestos. Las aceleraciones tienen sentidos opuestos y sus módulos valen
$$
a_{40}=\frac{60}{40}\,\mathrm{m/s^2}=1{,}5\,\mathrm{m/s^2},\qquad a_{60}=\frac{60}{60}\,\mathrm{m/s^2}=1\,\mathrm{m/s^2}.
$$
El módulo de la fuerza es el mismo y las masas son distintas, por lo que el patinador de menor masa tiene la aceleración mayor.

::grafico{assi=0 uguale=1 poligoni="-2,-0.55 -1,-0.55 -1,0.55 -2,0.55;1,-0.55 2,-0.55 2,0.55 1,0.55" vettori="-1.5,0,-3.1,0,F;1.5,0,3.1,0,F" xmin=-3.7 xmax=3.7 ymin=-1.6 ymax=1.6 titolo="Las dos flechas de la fuerza horizontal corresponden a dos cuerpos distintos."}
:::

:::esempio{titolo="Dos carritos unidos por un hilo"}
Los carritos $A$ y $B$, de masas $2\,\mathrm{kg}$ y $4\,\mathrm{kg}$, están unidos por un hilo ideal tenso. Un **hilo ideal** tiene masa despreciable y es inextensible. El hilo tira de los dos carritos con fuerzas del mismo módulo $T$, llamado **tensión**. Del carrito $B$, situado delante de $A$, se tira hacia la derecha con $24\,\mathrm N$. Las resistencias horizontales son despreciables. Los dos carritos tienen la misma aceleración porque el hilo mantiene constante la distancia entre ellos.

En el sistema de los dos carritos, de masa $6\,\mathrm{kg}$, la tensión es interna y sus dos contribuciones se anulan, por lo que solo queda la fuerza de arrastre. Al considerar únicamente el carrito $A$, la única fuerza horizontal es la tensión hacia la derecha. El balance conjunto y el del carrito $A$ por separado dan

$$
\begin{aligned}
a&=\frac{24}{2+4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2},\\[6pt]
T&=(2)(4)\,\mathrm N=8\,\mathrm N.
\end{aligned}
$$

Como comprobación, sobre $B$ la tracción del hilo se dirige hacia la izquierda. Por tanto, la resultante sobre $B$ es $24\,\mathrm N-8\,\mathrm N=16\,\mathrm N$, igual a $(4)(4)\,\mathrm N$, es decir, la masa de $B$ por la aceleración común. El sistema de los dos carritos permite obtener la aceleración sin conocer la tensión y el carrito $A$ por separado permite calcular después la tensión.

::grafico{assi=0 uguale=1 poligoni="-2.6,-0.45 -1.4,-0.45 -1.4,0.45 -2.6,0.45;0.6,-0.45 1.8,-0.45 1.8,0.45 0.6,0.45" linee="-1.4,0 0.6,0" vettori="-2,0,-1.2,0,T;1.2,0,0.4,0,T;1.2,0,3.6,0,24 N" etichette="-2.2,0.28,A;1,0.28,B" xmin=-3 xmax=4.2 ymin=-1.2 ymax=1.2 titolo="El hilo tira de cada carrito hacia el otro. La fuerza de arrastre de 24 N actúa solo sobre B."}
:::

:::attenzione
El peso de un libro y la normal que la mesa ejerce sobre él pueden tener módulos iguales y sentidos opuestos. Sin embargo, no forman un par de la tercera ley porque ambas fuerzas se aplican al libro. La fuerza que forma pareja con el peso es la fuerza gravitatoria que el libro ejerce sobre la Tierra, aplicada a la Tierra. La que forma pareja con la normal es la fuerza de contacto que el libro ejerce sobre la mesa, aplicada a la mesa.

Por ejemplo, si el libro pesa $20\,\mathrm N$ y una mano lo presiona hacia abajo con $5\,\mathrm N$, la normal vale $25\,\mathrm N$ y deja de ser igual al peso. En cambio, los módulos de las dos fuerzas de un par de la tercera ley son siempre iguales.
:::

## Peso, muelle y rozamiento

:::definizione{#forze titolo="Modelos de las fuerzas más habituales"}
El **peso** es la fuerza con la que la Tierra atrae un cuerpo. Cerca de la superficie, su módulo es $P=mg$ y su dirección es vertical, con sentido hacia abajo. Aquí $g$ es la **aceleración de la gravedad**, es decir, la aceleración de un cuerpo sometido únicamente al peso. Depende del lugar y se utiliza el valor indicado en el ejercicio, a menudo $9{,}81\,\mathrm{m/s^2}$ cerca del suelo o el valor redondeado $10\,\mathrm{m/s^2}$. La masa se mide en kilogramos y describe la **inercia** del cuerpo, es decir, cuánto se opone a las variaciones de su velocidad. Es la misma en cualquier lugar. El peso se mide en newtons y depende de $g$. Un cuerpo de $2\,\mathrm{kg}$ pesa $(2)(9{,}81)\,\mathrm N=19{,}62\,\mathrm N$ donde $g=9{,}81\,\mathrm{m/s^2}$ y $(2)(1{,}6)\,\mathrm N=3{,}2\,\mathrm N$ donde $g=1{,}6\,\mathrm{m/s^2}$, como en la Luna. De la fórmula del peso se obtienen $m=\dfrac{P}{g}$ y $g=\dfrac{P}{m}$.

Un **muelle ideal** es un muelle de masa despreciable. Su **longitud natural** es la que tiene cuando ninguna fuerza lo deforma. La **deformación** $x$ es la longitud actual menos la natural, por lo que $x>0$ para un alargamiento y $x<0$ para una compresión. Un muelle de longitud natural $18\,\mathrm{cm}$ comprimido hasta $14\,\mathrm{cm}$ tiene $x=(0{,}14-0{,}18)\,\mathrm m=-0{,}04\,\mathrm m$. En el **régimen lineal**, es decir, para deformaciones suficientemente pequeñas, el muelle ejerce la fuerza dada por la **ley de Hooke**
$$
F_e=-kx.
$$
La letra $k$ es la **constante elástica**, o **rigidez**, en $\mathrm{N/m}$. Con $k=160\,\mathrm{N/m}$, el muelle ejerce $1{,}6\,\mathrm N$ por cada centímetro de deformación. El módulo $k\lvert x\rvert$ es directamente proporcional a la magnitud de la deformación y de él se obtienen $k=\dfrac{\lvert F_e\rvert}{\lvert x\rvert}$ y $\lvert x\rvert=\dfrac{\lvert F_e\rvert}{k}$. En la gráfica de $F_e$ en función de $x$, la ley se representa mediante una recta que pasa por el origen y tiene pendiente $-k$.

El signo menos indica que la fuerza es **recuperadora**, es decir, opuesta a la deformación. Con $x>0$ para un alargamiento, el muelle tira hacia la configuración natural. Con $x<0$ para una compresión, empuja en el sentido positivo. Para el muelle comprimido del ejemplo anterior con $k=160\,\mathrm{N/m}$ se tiene $F_e=-160\cdot(-0{,}04)\,\mathrm N=+6{,}4\,\mathrm N$. Si varios muelles actúan sobre el mismo cuerpo, sus fuerzas elásticas se suman como las demás fuerzas del diagrama.
:::

:::osservazione{#attrito titolo="Contacto, rozamiento estático y cinético"}
La normal es la componente de la fuerza de contacto perpendicular a la superficie y se representa por $N$ (en cursiva, mientras que el newton $\mathrm N$ se escribe en redonda). La componente paralela, o tangencial, es el **rozamiento**. En un plano horizontal, sin otras fuerzas verticales y con aceleración vertical nula, se tiene $N-mg=0$, por lo que $N=mg$. Si se tira hacia arriba o se cambia la inclinación, hay que volver a sumar las fuerzas perpendiculares. Con una tracción hacia arriba $T$ se tiene $N=mg-T$ y con un empuje hacia abajo $F$ se tiene $N=mg+F$.

Cuando el cuerpo **se desliza** sobre el plano, es decir, se mueve respecto a la superficie, actúa el **rozamiento cinético**. Su módulo es $\mu_dN$ y su sentido es opuesto al deslizamiento relativo, es decir, al movimiento del cuerpo respecto a la superficie. El número $\mu_d$ (la letra griega $\mu$ se lee «mu») es el **coeficiente de rozamiento cinético**. Depende de los materiales y carece de unidades porque es la razón $\dfrac{f_d}{N}$ entre dos fuerzas.

Cuando el cuerpo permanece en reposo respecto al plano, el **rozamiento estático** toma el valor que anula la suma de las fuerzas paralelas al plano, hasta el **límite estático** $\mu_sN$ ($\mu_s$ es el coeficiente de rozamiento estático). Si un empuje de $5\,\mathrm{N}$ puede equilibrarse y el límite es $12\,\mathrm{N}$, el rozamiento real vale $5\,\mathrm{N}$ en el sentido opuesto al empuje. Si el empuje supera el límite, ese contacto no puede mantener el reposo y el cuerpo se desliza. El coeficiente estático mínimo para el reposo es el rozamiento necesario dividido entre la normal. Con un rozamiento necesario de $8\,\mathrm N$ y $N=40\,\mathrm N$ se tiene $\mu_s\ge\dfrac{8}{40}=0{,}20$.
:::

:::esempio{titolo="Un empuje creciente y el umbral de deslizamiento"}
Se empuja horizontalmente un bloque en reposo. El rozamiento estático máximo vale $12\,\mathrm{N}$. Antes del deslizamiento, la suma de las fuerzas horizontales es cero, por lo que cada incremento del empuje exige un incremento igual del módulo del rozamiento (recta $f=F$ de la gráfica). En el punto $S$, el **umbral de deslizamiento**, el empuje es $12\,\mathrm N$ y el reposo está justo en el límite de lo posible. Con un empuje mayor, el bloque se desliza y el rozamiento cinético puede tener un módulo distinto. Para determinar la aceleración durante el deslizamiento se necesita entonces el coeficiente cinético.

::grafico{linee="0,0 12,12" punti="12,12,pieno,S" xmin=0 xmax=14 ymin=0 ymax=14 nomi="F (N),f (N)" titolo="Hasta el valor umbral, el módulo del rozamiento estático sigue al del empuje."}
:::

:::esempio{titolo="Del contacto en reposo al deslizamiento"}
Un bloque de $5\,\mathrm{kg}$ está inicialmente en reposo sobre un plano horizontal. Un hilo vertical tira de él hacia arriba con $10\,\mathrm N$. Con $g=10\,\mathrm{m/s^2}$ y aceleración vertical cero, el contacto ejerce $N=(50-10)\,\mathrm N=40\,\mathrm N$. Los coeficientes son $\mu_s=0{,}30$ y $\mu_d=0{,}20$. El límite estático es $0{,}30\cdot40\,\mathrm N=12\,\mathrm N$. Se compara cada empuje horizontal hacia la derecha con este umbral, suponiendo que el bloque parte del reposo.

| Empuje | Módulo del rozamiento | Aceleración hacia la derecha |
|---:|---:|---:|
| $8\,\mathrm N$ | $8\,\mathrm N$ | $0\,\mathrm{m/s^2}$ |
| $12\,\mathrm N$ | $12\,\mathrm N$ | $0\,\mathrm{m/s^2}$ |
| $15\,\mathrm N$ | $8\,\mathrm N$ durante el deslizamiento | $1{,}4\,\mathrm{m/s^2}$ |

Con $8\,\mathrm N$ y $12\,\mathrm N$, el empuje no supera el umbral, por lo que el bloque permanece en reposo y el rozamiento estático equilibra el empuje. En el tercer caso, para mantener el reposo se necesitaría una fuerza de rozamiento de $15\,\mathrm N$, que superaría el umbral, por lo que el bloque se desliza. Cuando el bloque se mueve respecto al plano, el módulo del rozamiento es $0{,}20\cdot40\,\mathrm N=8\,\mathrm N$ y su sentido es hacia la izquierda. El balance a lo largo del plano pasa a ser $a_x=\dfrac{15-8}{5}\,\mathrm{m/s^2}=1{,}4\,\mathrm{m/s^2}$. Así pues, primero se determina si hay deslizamiento y luego se elige el coeficiente.

::grafico{assi=0 uguale=1 poligoni="-0.55,-0.4 0.55,-0.4 0.55,0.42 -0.55,0.42" linee="-1.6,-0.42 1.8,-0.42" vettori="0,0,0,-2,P;0,0,0,1.6,N;0.4,0,0.4,0.4;0,0,0.6,0;0,0,-0.32,0" etichette="0.48,0.54,T 10 N;0.7,0.03,F 15 N;-0.74,0.15,f 8 N" xmin=-2 xmax=2 ymin=-2.4 ymax=2.1 titolo="Para el empuje de 15 N, la tracción vertical reduce la normal y el rozamiento cinético actúa hacia la izquierda."}
:::

## Plano inclinado y movimiento circular

:::teorema{#applicazioni titolo="Elección de los ejes según el movimiento"}
Un **plano inclinado** es una superficie plana que forma un ángulo $\alpha$ (letra griega «alfa») con la horizontal. El eje paralelo al plano resulta cómodo para estudiar el deslizamiento y el otro eje es perpendicular a la superficie. Con esta elección, la normal se sitúa por completo en el eje perpendicular y la aceleración en el paralelo, porque el cuerpo permanece sobre el plano.

El peso se descompone a lo largo de los dos ejes. En un triángulo rectángulo, el **seno** de un ángulo agudo es el cateto opuesto dividido entre la hipotenusa y el **coseno** es el cateto adyacente dividido entre la hipotenusa. El peso es la hipotenusa del triángulo formado por sus dos componentes y el ángulo entre el peso y el eje perpendicular al plano es igual a $\alpha$. Por tanto, el peso tiene una componente $mg\sin\alpha$ pendiente abajo y otra $mg\cos\alpha$ hacia el plano.

En ausencia de otras fuerzas perpendiculares y mientras se mantenga el contacto, la suma de las fuerzas perpendiculares es cero, es decir, $N-mg\cos\alpha=0$, por lo que $N=mg\cos\alpha$. El plano es **liso** si el rozamiento es despreciable. Si el plano es liso, a lo largo de él solo actúa la componente del peso y la aceleración pendiente abajo es
$$
a=\frac{mg\sin\alpha}{m}=g\sin\alpha.
$$
La masa se simplifica porque tanto el peso como la inercia corresponden al mismo cuerpo, por lo que cuerpos de distinta masa tienen la misma aceleración en el mismo plano liso. Para $\alpha=0$ se tiene $\sin0^\circ=0$, de modo que la aceleración es nula a lo largo del plano horizontal. Al aumentar el ángulo, el seno se aproxima a $1$, por lo que la aceleración se aproxima a $g$ en el límite vertical, mientras que la componente del peso a lo largo del plano se aproxima al peso total.
:::

:::esempio{titolo="Plano liso a treinta grados"}
Un bloque de $4\,\mathrm{kg}$ se desliza por una pendiente lisa de $30^\circ$ y se toma $g=10\,\mathrm{m/s^2}$. El peso vale $(4)(10)\,\mathrm N=40\,\mathrm{N}$. Como $\sin30^\circ=\dfrac12$, la componente a lo largo del plano es $40\sin30^\circ\,\mathrm{N}=20\,\mathrm{N}$. La normal compensa la componente perpendicular al plano, que vale $40\cos30^\circ\,\mathrm N\simeq34{,}6\,\mathrm N$. Al aplicar la segunda ley en el sentido descendente se obtiene $a=\dfrac{20}{4}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. En la figura, la normal $N$ es perpendicular al plano y $P_\parallel$ es la componente del peso a lo largo de la rampa.

::grafico{assi=0 uguale=1 linee="-3,-1.73 3,1.73" punti="0,0,pieno,B" vettori="0,0,0,-2,P;0,0,-0.866025,1.5,N;0,0,-0.866025,-0.5" etichette="-1.35,-0.5,P∥" xmin=-3.7 xmax=3.7 ymin=-2.5 ymax=2.3 titolo="N es perpendicular al plano. P∥ es la proyección del peso a lo largo de la rampa."}
:::

:::esempio{titolo="Un empuje horizontal sobre una rampa lisa"}
La altura, la base y el lado inclinado de una rampa están en la proporción $3:4:5$, es decir, la altura mide $3$ partes, la base $4$ y el lado inclinado $5$. El lado inclinado es la hipotenusa, de modo que $\sin\alpha=\dfrac35$ y $\cos\alpha=\dfrac45$. Se empuja horizontalmente un bloque de $5\,\mathrm{kg}$ hacia la parte alta con una fuerza de $25\,\mathrm N$. Se toma $g=10\,\mathrm{m/s^2}$, por lo que el peso vale $50\,\mathrm N$. El empuje es horizontal y forma con el plano el mismo ángulo $\alpha$ que forma la base, de modo que su componente paralela al plano se calcula con el coseno. El peso es vertical y su componente paralela se calcula con el seno, como en el bloque anterior. Los módulos de las componentes paralelas valen $25\cdot\dfrac45\,\mathrm N=20\,\mathrm N$ pendiente arriba para el empuje y $50\cdot\dfrac35\,\mathrm N=30\,\mathrm N$ pendiente abajo para el peso.

Si se toma la subida como positiva se obtiene $a_x=\dfrac{20-30}{5}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$, por lo que la aceleración apunta pendiente abajo. El empuje tiene también una componente perpendicular al plano, dirigida hacia él, de módulo $25\cdot\dfrac35\,\mathrm N=15\,\mathrm N$. El peso también presiona hacia el plano con $50\cdot\dfrac45\,\mathrm N=40\,\mathrm N$. Para que el bloque permanezca sobre la rampa, la suma de las fuerzas perpendiculares debe ser cero, por lo que se necesita $N=(40+15)\,\mathrm N=55\,\mathrm N$. En cambio, con un empuje paralelo de igual intensidad, la contribución perpendicular del empuje sería cero y la normal valdría $40\,\mathrm N$. Las dos fuerzas tienen igual módulo y proyecciones distintas.

::grafico{assi=0 uguale=1 linee="-3,-2.25 3,2.25" vettori="0,0,0,-2.5,P;0,0,1.25,0,F;0,0,-1.65,2.2,N" punti="0,0,pieno" xmin=-3.5 xmax=3.5 ymin=-3 ymax=2.8 titolo="El peso es vertical y el empuje es horizontal. Ninguno de los dos es paralelo al eje de la rampa."}
:::

:::osservazione{#risultante-radiale titolo="La resultante que mantiene al cuerpo en una curva"}
Un cuerpo que recorre una circunferencia de radio $r$ con rapidez constante $v$ describe un **movimiento circular uniforme**. La velocidad tiene módulo constante y cambia continuamente de dirección, porque en cada punto es tangente a la circunferencia. Por eso el cuerpo tiene una aceleración, llamada **aceleración centrípeta**, que vale $\dfrac{v^2}{r}$ y apunta hacia el centro. Por la segunda ley, la suma de las componentes de las fuerzas a lo largo del radio, tomadas como positivas hacia el centro, es por tanto
$$
F_R=m\frac{v^2}{r}.
$$
Como $v$ aparece al cuadrado, para una masa y un radio fijos, el doble de rapidez exige una resultante cuatro veces mayor. A rapidez fija, un radio menor exige una resultante mayor.

La resultante radial puede deberse al rozamiento con la carretera, a la tensión de un hilo o a una combinación de varias fuerzas. En un diagrama se representan las interacciones reales, es decir, las fuerzas que otros cuerpos ejercen sobre el cuerpo estudiado. La palabra *centrípeta* significa «dirigida hacia el centro» y especifica el sentido de la resultante necesaria. Si desaparece la resultante radial, por ejemplo porque se rompe el hilo, por la primera ley el cuerpo sigue en línea recta a lo largo de la tangente.
:::

:::esempio{titolo="Giro sobre un plano horizontal"}
Un cuerpo pequeño de $1\,\mathrm{kg}$ recorre una circunferencia de radio $2\,\mathrm{m}$ a $4\,\mathrm{m/s}$. El peso y la normal se equilibran en vertical. La fuerza horizontal necesaria es $1\cdot\dfrac{4^2}{2}\,\mathrm{N}=8\,\mathrm{N}$, hacia el centro. El cuerpo descansa sobre un disco que gira y es **solidario** con él, es decir, gira con el disco sin deslizarse. El cuerpo está en reposo respecto al disco, por lo que la fuerza dirigida hacia el centro es el rozamiento estático. Si el límite de este rozamiento es inferior a $8\,\mathrm{N}$, el cuerpo no puede seguir siendo solidario con el disco a esa distancia y con esa rapidez.

Con $\mu_s=0{,}5$ y $g=10\,\mathrm{m/s^2}$, la normal vale $(1)(10)\,\mathrm N=10\,\mathrm N$ y el límite de ese contacto vale $0{,}5\cdot10\,\mathrm N=5\,\mathrm N$. La rapidez máxima del movimiento solidario es aquella para la que la fuerza necesaria iguala el límite.
$$
\begin{aligned}
1\cdot\frac{v^2}{2}&=5,\\[6pt]
v^2&=10,\\[6pt]
v&=\sqrt{10}\,\mathrm{m/s}\simeq3{,}16\,\mathrm{m/s}.
\end{aligned}
$$
En la gráfica, la curva de la fuerza necesaria crece con el cuadrado de la rapidez. El punto $S$, donde corta la recta horizontal del límite, separa las rapideces admisibles de aquellas a las que el cuerpo comienza a deslizarse. En $A$, la fuerza necesaria de $8\,\mathrm N$ supera el límite.

::grafico{f="x^2/2;5" punti="3.16227766,5,pieno;4,8,pieno" etichette="2.96,5.46,S;4.11,7.83,A" xmin=0 xmax=4.5 ymin=0 ymax=11 nomi="v (m/s),F (N)" legenda="\text{resultante pedida};\text{límite estático}" titolo="La fuerza necesaria para tomar la curva alcanza el límite estático en S. En A, la rapidez es de 4 m/s y la fuerza necesaria supera el límite."}
:::
