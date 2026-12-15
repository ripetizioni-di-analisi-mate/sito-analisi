---
titolo: "Fuerzas, peso, elasticidad y rozamiento"
sommario: "Peso y masa, ley de Hooke, reacciones de contacto y rozamiento estático y cinético."
---

## Interacciones y representación

:::definizione{#forza titolo="La fuerza como magnitud vectorial"}
Una **fuerza** es un empuje o una tracción que un cuerpo ejerce sobre otro. La mano que empuja una puerta ejerce una fuerza sobre ella. La Tierra atrae hacia abajo una piedra que se deja caer, por lo que ejerce una fuerza sobre la piedra. Toda fuerza surge de una **interacción**, es decir, de la acción mutua entre dos cuerpos.

- La fuerza de la mano sobre la puerta es una **fuerza de contacto**, porque solo existe mientras la mano toca la puerta.
- La fuerza de la Tierra sobre la piedra es una **fuerza a distancia**, porque la Tierra atrae la piedra sin tocarla. La piedra también experimenta esta fuerza en el vacío, donde no hay aire. Del mismo modo, un imán atrae un clip sin tocarlo.

La fuerza es una **magnitud vectorial**, es decir, una magnitud que se describe mediante tres datos. Por eso se representa con una flecha.

- El **módulo** es el valor de la fuerza, expresado mediante un número y su unidad de medida. En un dibujo a escala corresponde a la longitud de la flecha. Si $1\,\mathrm{cm}$ del dibujo representa $4\,\mathrm N$, una fuerza de $12\,\mathrm N$ se dibuja como una flecha de longitud $3\,\mathrm{cm}$.
- La **dirección** viene dada por la recta a lo largo de la cual se traza la flecha, por ejemplo, horizontal o vertical. Esta recta se llama recta de acción.
- El **sentido** lo indica la punta. En una recta horizontal hay dos sentidos, hacia la derecha y hacia la izquierda.

Para cada fuerza se indica también sobre qué cuerpo actúa. El dibujo de un solo cuerpo con las flechas de las fuerzas que actúan sobre él se llama **diagrama de fuerzas**. La fuerza de la mano sobre la puerta figura en el diagrama de la puerta. La fuerza de la puerta sobre la mano figura en el diagrama de la mano. En el capítulo sobre el equilibrio de un sólido rígido se usará la posición de la recta de acción respecto al pivote, que es el punto alrededor del cual gira el cuerpo, como la bisagra de una puerta.

El **newton**, de símbolo $\mathrm N$, es la unidad de medida de la fuerza en el Sistema Internacional (SI), el conjunto de unidades de medida utilizado en las ciencias, al que también pertenecen el metro y el kilogramo.

El **dinamómetro** es el instrumento que mide las fuerzas. Contiene un muelle y a cada alargamiento del muelle le corresponde un valor en newtons marcado en la escala. Esta correspondencia es válida dentro del intervalo de medida del instrumento, es decir, entre el cero y el último valor de la escala.

Cuando todas las fuerzas actúan sobre la misma recta, se elige un sentido positivo en ella. La recta con el sentido elegido se llama eje y se designa con una letra, por ejemplo $x$. La **componente** de una fuerza a lo largo del eje es su módulo con el signo $+$ si apunta en el sentido positivo y con el signo $-$ si apunta en sentido opuesto. La **resultante** es la fuerza que por sí sola equivale a todas las fuerzas que actúan sobre el cuerpo. Su componente es la suma de las componentes de las distintas fuerzas y se escribe $R_x$.
:::

:::esempio{titolo="Dos tracciones sobre una misma anilla"}
Dos cuerdas horizontales tiran de una anilla. La primera tira hacia la derecha con $8\,\mathrm N$ y la segunda hacia la izquierda con $5\,\mathrm N$. Se toma como sentido positivo del eje $x$ el que va hacia la derecha. La primera fuerza apunta en el sentido positivo y su componente es $+8\,\mathrm N$. La segunda apunta en sentido opuesto y su componente es $-5\,\mathrm N$. La componente de la resultante es la suma de ambas.
$$
R_x=8\,\mathrm N-5\,\mathrm N=3\,\mathrm N.
$$
El signo positivo indica que la resultante apunta hacia la derecha. La suma de los módulos, $8\,\mathrm N+5\,\mathrm N=13\,\mathrm N$, corresponde a la resultante de dos tracciones del mismo sentido. En un dibujo a escala, la flecha hacia la derecha tiene longitud $8$ y la flecha hacia la izquierda tiene longitud $5$ en las mismas unidades gráficas.
:::

::grafico{assi=0 uguale=1 vettori="0,0,8,0,8 N;0,0,-5,0,5 N" punti="0,0,pieno,O" xmin=-7 xmax=10 ymin=-1.5 ymax=1.5 titolo="Tracciones opuestas aplicadas a la anilla O, con longitudes proporcionales a los módulos"}

:::esempio{titolo="Dos fuerzas perpendiculares"}
Sobre un trineo actúan una fuerza horizontal de componente $F_x=6\,\mathrm N$ y una fuerza vertical de componente $F_y=-8\,\mathrm N$. Las dos flechas son perpendiculares, es decir, forman un ángulo recto. Son los catetos de un triángulo rectángulo y la resultante es la hipotenusa. Por el teorema de Pitágoras, el módulo de la resultante es
$$
R=\sqrt{(6\,\mathrm N)^2+(-8\,\mathrm N)^2}=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
:::

:::esempio{titolo="Dos carritos y los límites del sistema"}
Dos carritos $A$ y $B$ están unidos por un hilo tenso. La masa del hilo es despreciable, es decir, tan pequeña que no se tiene en cuenta su peso. Sobre $A$ se ejerce una fuerza de arrastre de $14\,\mathrm N$ hacia la derecha. El suelo ejerce fuerzas de resistencia de $2\,\mathrm N$ sobre $A$ y de $3\,\mathrm N$ sobre $B$, ambas hacia la izquierda. El hilo tira de $A$ hacia la izquierda y de $B$ hacia la derecha con fuerzas del mismo módulo $T$, llamado tensión. Se toma como positivo el sentido del arrastre. Sobre el carrito $A$ actúan $+14\,\mathrm N$ del arrastre, $-2\,\mathrm N$ del suelo y $-T$ del hilo, mientras que sobre el carrito $B$ actúan $+T$ del hilo y $-3\,\mathrm N$ del suelo. Los diagramas de fuerzas de los dos carritos dan, por tanto,

$$
R_{A,x}=(14-2)\,\mathrm N-T,\qquad
R_{B,x}=T-3\,\mathrm N.
$$

El **sistema** es el conjunto de cuerpos que se elige estudiar. Si el sistema está formado por ambos carritos, las fuerzas del hilo son **fuerzas internas**, porque se ejercen entre partes del sistema. El arrastre y las resistencias del suelo son **fuerzas externas**, porque proceden de cuerpos que no forman parte del sistema. Al sumar las dos resultantes, los términos $-T$ y $+T$ se anulan y queda la resultante de las fuerzas externas, $(14-2-3)\,\mathrm N=9\,\mathrm N$ hacia la derecha. Para hallar la resultante sobre un solo carrito se necesita, en cambio, el valor de la tensión. Si un sensor mide $T=6\,\mathrm N$, se obtienen $R_{A,x}=12\,\mathrm N-6\,\mathrm N=6\,\mathrm N$ y $R_{B,x}=6\,\mathrm N-3\,\mathrm N=3\,\mathrm N$. Las dos flechas de tensión actúan sobre cuerpos distintos, por lo que solo se suman cuando los límites del sistema incluyen ambos cuerpos.
:::

## Peso y masa

:::definizione{#peso titolo="El campo gravitatorio local"}
La **masa** $m$ es la cantidad de materia de un cuerpo. Se mide en kilogramos, de símbolo $\mathrm{kg}$, y es la misma en cualquier lugar. El **peso** es la fuerza gravitatoria con la que el planeta atrae al cuerpo en el lugar donde se encuentra. El peso se mide en newtons. Su dirección es vertical y su sentido es hacia abajo.

El **campo gravitatorio** $g$ de un lugar es el peso de un kilogramo en ese lugar. Se mide en $\mathrm{N/kg}$, que se lee «newtons por kilogramo». Cerca de la superficie de la Tierra vale aproximadamente $9{,}81\,\mathrm{N/kg}$. El valor es *local*, es decir, se refiere a un lugar. En una región pequeña en comparación con el planeta, $g$ es prácticamente *uniforme*, es decir, tiene el mismo valor en todos los puntos.

Si un kilogramo pesa $g$ newtons, $m$ kilogramos pesan $m$ veces esa cantidad. El módulo del peso es, por tanto, el producto de la masa por el campo.
$$
P=mg.
$$
Para un cuerpo de masa $2\,\mathrm{kg}$, usando $g=10\,\mathrm{N/kg}$, se obtiene $P=2\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=20\,\mathrm N$. Como $\mathrm{kg}\cdot\mathrm{N/kg}=\mathrm N$, el resultado del producto es una fuerza. De la misma fórmula se despejan la masa, $m=\dfrac{P}{g}$, y el campo, $g=\dfrac{P}{m}$. Un cuerpo que pesa $60\,\mathrm N$ donde $g=10\,\mathrm{N/kg}$ tiene una masa de $\dfrac{60\,\mathrm N}{10\,\mathrm{N/kg}}=6\,\mathrm{kg}$.

El valor $10\,\mathrm{N/kg}$ es una aproximación de $9{,}81\,\mathrm{N/kg}$ que se usa en muchos ejercicios. En los cálculos se adopta el valor indicado en el enunciado o el que se ha medido.
:::

:::esempio{titolo="La misma masa en dos lugares"}
Una muestra, es decir, un objeto utilizado para realizar una medida, tiene una masa de $3\,\mathrm{kg}$. En la Tierra, con $g=10\,\mathrm{N/kg}$, pesa $3\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=30\,\mathrm N$. En un lugar donde $g=4\,\mathrm{N/kg}$, pesa $3\,\mathrm{kg}\cdot4\,\mathrm{N/kg}=12\,\mathrm N$. La masa es la misma en ambos lugares, por lo que el cociente de los pesos es igual al cociente de los campos.
$$
\frac{12\,\mathrm N}{30\,\mathrm N}=\frac{2}{5},\qquad
\frac{4\,\mathrm{N/kg}}{10\,\mathrm{N/kg}}=\frac{2}{5}.
$$
Una balanza de dos platillos compara los pesos de dos cuerpos en el mismo lugar. En el cociente de los dos pesos, el campo $g$ aparece tanto en el numerador como en el denominador y se simplifica, por lo que la balanza compara las masas y da el mismo resultado en cualquier lugar. Un dinamómetro graduado en newtons indica, en cambio, la fuerza que lo alarga.
:::

::grafico{f="10*x;4*x" nomi="m (kg),P (N)" punti="3,30,pieno,A;3,12,pieno,B" xmin=0 xmax=5 ymin=0 ymax=55 titolo="Peso en función de la masa en dos lugares. Para 3 kg se leen 30 N en A y 12 N en B"}

:::esempio{titolo="Estimación del campo con el cero desplazado"}
El dinamómetro de este ejemplo, sin carga alguna, marca un valor $b$ distinto de cero, llamado error de cero, que se suma a cada medida. La lectura $P_\mathrm{lett}$ es, por tanto, la suma del peso $gm$ y el error.
$$
P_\mathrm{lett}=gm+b.
$$
Al suspender masas de $0{,}50\,\mathrm{kg}$ y $1{,}50\,\mathrm{kg}$, una cada vez, se leen respectivamente $7\,\mathrm N$ y $17\,\mathrm N$. El error es el mismo en ambas pruebas, por lo que el aumento de la lectura es el peso de la masa añadida únicamente. El campo se obtiene dividiendo la variación de la lectura entre la masa añadida.

$$
g=\frac{17-7}{1{,}50-0{,}50}\,\mathrm{N/kg}=\frac{10}{1{,}00}\,\mathrm{N/kg}=10\,\mathrm{N/kg}.
$$

En la primera prueba el peso es $0{,}50\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=5\,\mathrm N$. El error es la diferencia entre la lectura y el peso, por lo que $b=7\,\mathrm N-5\,\mathrm N=2\,\mathrm N$.

En la gráfica, la lectura se representa mediante una recta. La **pendiente** de una recta es el aumento de la magnitud del eje vertical por cada unidad adicional en el eje horizontal. Aquí la pendiente es $10\,\mathrm{N/kg}$ y mide el campo. La **ordenada en el origen** es el valor que se lee para $m=0$. Aquí es $2\,\mathrm N$ y mide el error del instrumento. Al dividir solo la primera lectura entre la masa se obtiene $\dfrac{7\,\mathrm N}{0{,}50\,\mathrm{kg}}=14\,\mathrm{N/kg}$, un valor que incluye tanto el campo como el error.

::grafico{f="10*x+2;10*x" nomi="m (kg),P (N)" punti="0,2,pieno;0.5,7,pieno,A;1.5,17,pieno,B" legenda="\text{lectura};\text{peso}" xmin=0 xmax=2 ymin=0 ymax=24 titolo="El error de 2 N desplaza la recta hacia arriba y mantiene invariable la pendiente."}
:::

## Muelles y ley de Hooke

::::teorema{#hooke titolo="Fuerza proporcional a la deformación"}
La **ley de Hooke** permite calcular la fuerza que un muelle estirado o comprimido ejerce sobre aquello que lo deforma. Se necesitan tres magnitudes.

- La **longitud libre** $L_0$ es la longitud del muelle cuando ninguna fuerza lo estira ni lo comprime. También se llama longitud natural o longitud en reposo.
- $L$ es la longitud del muelle bajo carga, es decir, mientras una fuerza lo deforma.
- La **deformación** es la diferencia $x=L-L_0$. Es positiva si el muelle está estirado y negativa si está comprimido.

El muelle considerado carece de precarga, es decir, cuando tiene su longitud libre no ejerce fuerza alguna.

Un extremo del muelle está fijo y el otro es móvil. El eje se orienta en el sentido en que se desplaza el extremo móvil al alargarse el muelle. El **tramo elástico lineal** es el intervalo de deformaciones en el que la fuerza es directamente proporcional a la deformación, es decir, se duplica cuando la deformación se duplica. En este tramo, la componente $F_{e,x}$ y el módulo $F_e$ de la fuerza elástica sobre el extremo móvil vienen dados por
$$
F_{e,x}=-kx,\qquad F_e=k\lvert x\rvert,
$$
con $k>0$ en $\mathrm{N/m}$. El subíndice $e$ significa elástica. El símbolo $\lvert x\rvert$ es el valor absoluto de $x$, es decir, el número $x$ sin el signo. La constante $k$ se llama **constante elástica** o **rigidez** e indica cuántos newtons se necesitan para deformar el muelle un metro.

El signo menos indica que la fuerza tiene sentido opuesto a la deformación. Para $x>0$ el muelle tira para recuperar su longitud natural. Para $x<0$ empuja para recuperar su longitud natural. Por eso la fuerza elástica también se llama fuerza recuperadora.

Del módulo se despejan la deformación, $\lvert x\rvert=\dfrac{F_e}{k}$, y la constante, $k=\dfrac{F_e}{\lvert x\rvert}$. Un muelle con $k=200\,\mathrm{N/m}$ del que se tira con $10\,\mathrm N$ se alarga $\dfrac{10\,\mathrm N}{200\,\mathrm{N/m}}=0{,}05\,\mathrm m$.

La relación es un modelo experimental, es decir, una ley deducida de las medidas. Su intervalo de validez se determina para el muelle estudiado. Más allá del **límite elástico**, el muelle, una vez liberado, queda más largo que antes y la ley deja de describirlo. Un muelle ideal es un muelle de masa despreciable que cumple exactamente la ley.

:::dimostrazione
Las medidas en el tramo lineal muestran que el módulo de la fuerza es directamente proporcional al valor absoluto de la deformación. El cociente entre ambos valores es, por tanto, una constante positiva $k$ y se cumple $F_e=k\lvert x\rvert$.

Se ha elegido $x$ positivo para el alargamiento. Si $x>0$, el muelle tira del extremo hacia atrás, por lo que la fuerza apunta en el sentido negativo y su componente es $-k\lvert x\rvert=-kx$. Si $x<0$, el muelle empuja el extremo hacia delante, por lo que la fuerza apunta en el sentido positivo y su componente es $+k\lvert x\rvert$. Como para $x<0$ se cumple $\lvert x\rvert=-x$, también en este caso la componente es $-kx$.
:::
::::

:::esempio{titolo="Alargamiento, compresión y escala"}
Se considera un muelle con $L_0=12\,\mathrm{cm}$ y $k=100\,\mathrm{N/m}$. La constante está expresada en newtons por metro, por lo que, antes de multiplicar por $k$, se expresa la deformación en metros, sabiendo que $1\,\mathrm{cm}=0{,}01\,\mathrm m$.

Al llevarlo a $15\,\mathrm{cm}$, el muelle está estirado y su deformación es $x=15\,\mathrm{cm}-12\,\mathrm{cm}=3\,\mathrm{cm}=0{,}03\,\mathrm m$. La componente de la fuerza es
$$
F_{e,x}=-100\,\mathrm{N/m}\cdot0{,}03\,\mathrm m=-3\,\mathrm N.
$$
El muelle tira en el sentido negativo.

Al llevarlo a $10\,\mathrm{cm}$, está comprimido y su deformación es $x=10\,\mathrm{cm}-12\,\mathrm{cm}=-2\,\mathrm{cm}=-0{,}02\,\mathrm m$. La componente de la fuerza es
$$
F_{e,x}=-100\,\mathrm{N/m}\cdot(-0{,}02\,\mathrm m)=+2\,\mathrm N.
$$
El muelle empuja en el sentido positivo.

En la gráfica, la deformación está en centímetros. Una constante de $100\,\mathrm{N/m}$ equivale a $1\,\mathrm N$ por cada centímetro, porque un metro contiene $100$ centímetros.
:::

::grafico{f="-x" nomi="x (cm),Fₑ (N)" punti="-2,2,pieno,C;3,-3,pieno,A" xmin=-4 xmax=5 ymin=-5 ymax=5 titolo="Componente de la fuerza elástica con k igual a 100 N/m. C representa la compresión y A el alargamiento"}

:::osservazione{titolo="Dos muelles tensos a ambos lados de una anilla"}
De una anilla tiran hacia la izquierda un muelle de rigidez $k_\mathrm s$ y hacia la derecha otro de rigidez $k_\mathrm d$. Los subíndices $\mathrm s$ y $\mathrm d$ corresponden a izquierda y derecha. Ambos muelles están estirados. En la posición de equilibrio la anilla está en reposo y las dos tracciones tienen el mismo módulo $T_0$.

Se desplaza la anilla $u$ hacia la derecha. El muelle de la izquierda se alarga otros $u$, por lo que su tracción aumenta en $k_\mathrm s u$. El muelle de la derecha se acorta $u$, por lo que su tracción disminuye en $k_\mathrm d u$.

Para $T_0=6\,\mathrm N$, $k_\mathrm s=100\,\mathrm{N/m}$, $k_\mathrm d=300\,\mathrm{N/m}$ y $u=0{,}01\,\mathrm m$ los módulos de las dos tracciones son
$$
T_\mathrm s=6\,\mathrm N+100\,\mathrm{N/m}\cdot0{,}01\,\mathrm m=7\,\mathrm N,\qquad
T_\mathrm d=6\,\mathrm N-300\,\mathrm{N/m}\cdot0{,}01\,\mathrm m=3\,\mathrm N.
$$
Tomando como positivo el sentido hacia la derecha, la componente de la fuerza total es $3\,\mathrm N-7\,\mathrm N=-4\,\mathrm N$. La resultante de $4\,\mathrm N$ apunta hacia la izquierda, es decir, hacia la posición inicial.

Si se hace el mismo cálculo con letras y ambos muelles siguen tensos y en el tramo lineal, se obtiene

$$
F_x=(T_0-k_\mathrm d u)-(T_0+k_\mathrm s u)
=-(k_\mathrm s+k_\mathrm d)u.
$$

Las dos rigideces se suman, como en el caso de dos muelles colocados uno junto al otro entre los mismos soportes (muelles en paralelo), que se alargan en la misma cantidad $x$ y tiran en el mismo sentido.

::grafico{curve="t,6+t,0,2;t,6-3*t,0,2" nomi="u (cm),T (N)" punti="0,6,pieno;1,7,pieno,A;1,3,pieno,B" legenda="T_\mathrm s;T_\mathrm d" xmin=0 xmax=2.35 ymin=0 ymax=9 titolo="Al desplazar la anilla, aumenta la tracción hacia la izquierda y disminuye la tracción hacia la derecha. A y B indican los módulos tras 1 cm."}
:::

## Comparación y calibración de muelles

:::osservazione{#taratura titolo="Pendiente de la gráfica de fuerza frente a alargamiento"}
**Calibrar** un muelle significa obtener a partir de las medidas su constante $k$ y, cuando sea necesario, también su longitud libre. Se miden pares de valores, alargamiento y fuerza, y se representan en una gráfica con el alargamiento $x$ en el eje horizontal y el módulo $F$ de la fuerza en el eje vertical.

Para $x\geq 0$ y en el tramo lineal, la gráfica es una recta que pasa por el origen, porque $F=kx$ y para $x=0$ la fuerza es nula. El cociente $\dfrac{F}{x}$ entre la ordenada y la abscisa tiene el mismo valor $k$ en todos los puntos con $x\ne0$.

Con dos puntos se mide **la pendiente** de la recta,
$$
k=\frac{\Delta F}{\Delta x}.
$$
La letra griega $\Delta$, que se lee «delta», indica una diferencia entre dos valores de la misma magnitud. Por ejemplo, una fuerza que pasa de $4\,\mathrm N$ a $10\,\mathrm N$ presenta una variación $\Delta F=10\,\mathrm N-4\,\mathrm N=6\,\mathrm N$.

La **resolución** de un instrumento es la menor diferencia que permite distinguir. Un pequeño error de lectura afecta menos a la pendiente si los dos puntos están alejados, es decir, si las diferencias medidas son grandes en comparación con la resolución.

Si en el eje horizontal se indica la longitud $L$ en lugar del alargamiento, la ley es $F=k(L-L_0)$ para $L\geq L_0$. La pendiente sigue siendo $k$. La recta corta el eje horizontal en el punto $L=L_0$, porque cuando el muelle tiene su longitud libre la fuerza es nula.

La constante $k$ mide la rigidez. Para una misma fuerza, el muelle más rígido se deforma menos.

Si en la gráfica el alargamiento está en centímetros, la pendiente se expresa en $\mathrm{N/cm}$. Como $1\,\mathrm{cm}=0{,}01\,\mathrm m$, una pendiente de $2\,\mathrm{N/cm}$ equivale a $\dfrac{2\,\mathrm N}{0{,}01\,\mathrm m}=200\,\mathrm{N/m}$.
:::

:::esempio{titolo="Calibración sin medir directamente la longitud libre"}
Un muelle tiene una longitud de $14\,\mathrm{cm}$ cuando la tracción es de $4\,\mathrm N$, y de $17\,\mathrm{cm}$ para una tracción de $10\,\mathrm N$. Ambas medidas corresponden al tramo lineal.

La fuerza aumenta en $10\,\mathrm N-4\,\mathrm N=6\,\mathrm N$ mientras que la longitud aumenta en $17\,\mathrm{cm}-14\,\mathrm{cm}=3\,\mathrm{cm}=0{,}03\,\mathrm m$. La constante es la pendiente.
$$
k=\frac{6\,\mathrm N}{0{,}03\,\mathrm m}=200\,\mathrm{N/m}.
$$
Con $4\,\mathrm N$ la deformación es
$$
x=\frac{4\,\mathrm N}{200\,\mathrm{N/m}}=0{,}02\,\mathrm m=2\,\mathrm{cm}.
$$
La longitud libre es, por tanto, $14\,\mathrm{cm}-2\,\mathrm{cm}=12\,\mathrm{cm}$.

Se comprueba el valor con la segunda medida. Para $17\,\mathrm{cm}$ la deformación es $17\,\mathrm{cm}-12\,\mathrm{cm}=5\,\mathrm{cm}=0{,}05\,\mathrm m$, de modo que $0{,}05\,\mathrm m\cdot200\,\mathrm{N/m}=10\,\mathrm N$, que es la tracción medida.
:::

::grafico{f="2*(x-12)" nomi="L (cm),F (N)" punti="12,0,pieno,O;14,4,pieno,A;17,10,pieno,B" xmin=12 xmax=18 ymin=0 ymax=13 titolo="Calibración con dos medidas A y B. La longitud libre se lee en el punto de corte O con el eje horizontal"}

:::attenzione
La constante obtenida a partir de dos puntos es la pendiente de la secante, es decir, de la recta que pasa por esos dos puntos. Para extender el modelo a otras cargas se comprueba que las demás medidas estén sobre la misma recta dentro de la resolución del instrumento.

Para alargamientos de $2\,\mathrm{cm}$ y $4\,\mathrm{cm}$ se miden tracciones de $6\,\mathrm N$ y $12\,\mathrm N$, respectivamente. La pendiente es $\dfrac{12\,\mathrm N-6\,\mathrm N}{4\,\mathrm{cm}-2\,\mathrm{cm}}=3\,\mathrm{N/cm}$. Ese modelo predice para $6\,\mathrm{cm}$ una tracción de $3\,\mathrm{N/cm}\cdot6\,\mathrm{cm}=18\,\mathrm N$. Sin embargo, el instrumento, cuya resolución es de $0{,}1\,\mathrm N$, indica $15\,\mathrm N$. Una lectura es compatible con una predicción cuando la diferencia entre ambas no supera el error del instrumento. Aquí la diferencia es de $3\,\mathrm N$, treinta veces la resolución, por lo que la lectura es incompatible con la predicción. Para $6\,\mathrm{cm}$ el muelle está fuera del tramo lineal.

Si al terminar la prueba el muelle recupera su longitud libre, la deformación medida es reversible. La recuperación de la longitud libre, por sí sola, no demuestra la proporcionalidad.

::grafico{f="3*x" nomi="x (cm),F (N)" punti="2,6,pieno;4,12,pieno;6,15,pieno,M;6,18,vuoto,R" legenda="\text{modelo lineal}" xmin=0 xmax=7 ymin=0 ymax=23 titolo="M es la medida para 6 cm. R es la predicción obtenida al prolongar la recta de los dos primeros datos."}
:::

## Reacción normal y tensión

:::definizione{#contatto titolo="Fuerzas de las ligaduras"}
Una **ligadura** es un objeto que impide que un cuerpo realice ciertos movimientos. Una mesa impide que descienda el libro apoyado sobre ella. Una cuerda tensa impide que se aleje el cuerpo atado.

La **reacción normal** es la componente de la fuerza de contacto perpendicular a la superficie. Normal significa perpendicular. Sobre una mesa horizontal es vertical y está dirigida hacia arriba. Sobre un plano inclinado es perpendicular a dicho plano.

En un apoyo sin adherencia, es decir, sin pegamento ni imanes, la superficie empuja el cuerpo hacia fuera y no lo retiene. La normal tiene, por tanto, un módulo $N\geq0$, donde el símbolo $\geq$ se lee «mayor o igual que».

La letra $N$ en cursiva indica el módulo de la normal. La letra $\mathrm N$ en redonda, escrita después de un número, es el símbolo del newton. En la expresión $N=35\,\mathrm N$ aparecen ambas.

Una **cuerda ideal** tiene masa despreciable y no se alarga. Cuando está tensa ejerce una fuerza de tracción dirigida a lo largo de la cuerda, desde el cuerpo hacia el punto al que está fijada. El módulo de esta fuerza se llama **tensión** y se representa por $T$. Una cuerda floja, es decir, sin tensar, tiene tensión nula.

Un cuerpo que permanece en reposo está en **equilibrio** y la resultante de las fuerzas que actúan sobre él es nula. Para las fuerzas verticales se toma como positivo el sentido hacia arriba y se escribe que la suma de las componentes es cero. Se presentan tres casos, calculados para un objeto de peso $P=50\,\mathrm N$ en reposo sobre una mesa horizontal.

- Sobre el objeto solo actúan el peso y la normal. Del equilibrio se obtiene $N-P=0$, de modo que $N=P=50\,\mathrm N$.
- Una cuerda tira de él hacia arriba con una tensión $T=20\,\mathrm N$. Del equilibrio se obtiene $N+T-P=0$, por lo que la normal disminuye hasta $N=P-T=30\,\mathrm N$. La fórmula es válida mientras este valor sea positivo.
- Al peso se suma un empuje vertical hacia abajo de módulo $S=10\,\mathrm N$. Del equilibrio se obtiene $N-P-S=0$, de modo que $N=P+S=60\,\mathrm N$.

En las ecuaciones intervienen las componentes de *todas* las fuerzas verticales que actúan sobre el cuerpo estudiado.
:::

:::esempio{titolo="Cuando la cuerda sostiene parte de la carga"}
Una caja en reposo pesa $60\,\mathrm N$. Una cuerda vertical ejerce sobre la caja una tensión de $25\,\mathrm N$ hacia arriba. La caja está en reposo, por lo que, tomando como positivo el sentido hacia arriba, la suma de las componentes es cero.
$$
N+25\,\mathrm N-60\,\mathrm N=0,
$$
por lo que $N=60\,\mathrm N-25\,\mathrm N=35\,\mathrm N$. La mesa soporta $35\,\mathrm N$ de la carga y la cuerda soporta $25\,\mathrm N$.

Con una tensión de $60\,\mathrm N$ la normal se anularía, porque $60\,\mathrm N-60\,\mathrm N=0$. Con una tensión mayor, por ejemplo $70\,\mathrm N$, la misma ecuación daría $N=-10\,\mathrm N$. Una mesa sin adherencia no ejerce una normal negativa, por lo que, superado el umbral de $60\,\mathrm N$, la caja deja de estar en reposo sobre la mesa y se eleva.
:::

::grafico{linee="0,60 60,0" nomi="T (N),N (N)" punti="0,60,pieno;25,35,pieno,A;60,0,pieno,B" xmin=0 xmax=70 ymin=0 ymax=65 titolo="Normal para una caja en reposo de peso 60 N. En B la cuerda sostiene todo el peso y termina el tramo de equilibrio con apoyo."}

:::esempio{titolo="Lectura bajo dos cajas"}
Una caja de peso $40\,\mathrm N$ descansa sobre una plataforma horizontal. La plataforma es una balanza que indica la normal que ejerce, $N_\mathrm{base}$. Una segunda caja, de peso $18\,\mathrm N$, está colocada sobre la primera y una cuerda tira de ella verticalmente hacia arriba con $6\,\mathrm N$. La normal entre las dos cajas se representa por $N_\mathrm{tra}$. El sentido positivo es hacia arriba.

Del equilibrio de la caja superior se obtiene $N_\mathrm{tra}+6\,\mathrm N-18\,\mathrm N=0$, por lo que
$$
N_\mathrm{tra}=18\,\mathrm N-6\,\mathrm N=12\,\mathrm N.
$$
Para el sistema de las dos cajas, la fuerza de contacto entre ellas es interna. Las fuerzas externas son la normal de la plataforma, la tensión y los dos pesos. Del equilibrio se obtiene $N_\mathrm{base}+6\,\mathrm N-40\,\mathrm N-18\,\mathrm N=0$. Para hallar la carga sobre la plataforma se resta la tensión de la suma de los pesos.

$$
N_\mathrm{base}=(40+18-6)\,\mathrm N=52\,\mathrm N.
$$

El resultado se comprueba considerando solo la caja inferior, sobre la que actúan su propio peso de $40\,\mathrm N$ y los $12\,\mathrm N$ con los que la presiona la caja superior. La suma $40\,\mathrm N+12\,\mathrm N=52\,\mathrm N$ es la lectura de la plataforma.

Para una tensión $T$ cualquiera, los mismos cálculos dan $N_\mathrm{tra}=18\,\mathrm N-T$ y $N_\mathrm{base}=58\,\mathrm N-T$, que corresponden a las dos rectas de la gráfica. Si se aumenta la tensión hasta $18\,\mathrm N$, la fuerza entre las cajas se anula. En ese instante, la plataforma solo sostiene la caja inferior e indica $40\,\mathrm N$. Las rectas son válidas hasta este umbral, superado el cual la caja superior se separa.

::grafico{f="58-x;18-x" nomi="T (N),N (N)" punti="6,52,pieno,A;6,12,pieno,B;18,40,pieno;18,0,pieno" legenda="N_\mathrm{base};N_\mathrm{tra}" xmin=0 xmax=18 ymin=0 ymax=63 titolo="Las normales disminuyen al aumentar la tracción hacia arriba. La diferencia entre ambas es el peso de 40 N de la caja inferior."}
:::

## Rozamiento por deslizamiento

:::definizione{#attrito titolo="Valor efectivo y límite estático"}
El **rozamiento por deslizamiento** es la componente de la fuerza de contacto paralela a la superficie. Se llama así por el deslizamiento de una superficie sobre otra. Una superficie con rozamiento se denomina rugosa y una superficie sin rozamiento se denomina lisa.

La fuerza de contacto tiene, por tanto, dos componentes perpendiculares entre sí, la normal y el rozamiento. Su módulo se obtiene mediante el teorema de Pitágoras. Con una normal de $12\,\mathrm N$ y un rozamiento de $5\,\mathrm N$, el módulo es $\sqrt{12^2+5^2}\,\mathrm N=\sqrt{169}\,\mathrm N=13\,\mathrm N$.

El **rozamiento estático** es el que actúa cuando las superficies no se deslizan una sobre otra. Su sentido es opuesto a la tendencia al deslizamiento, es decir, al sentido en el que se deslizaría el cuerpo si no hubiera rozamiento.

En el **modelo de Coulomb**, una descripción simplificada del rozamiento, el módulo $f_s$ del rozamiento estático está limitado por
$$
0\leq f_s\leq\mu_s N.
$$
Aquí $N$ es el módulo de la normal y $\mu_s$ es el **coeficiente de rozamiento estático**. La letra griega $\mu$ se lee «mu» y el subíndice $s$ indica que se trata del rozamiento estático. El coeficiente es un número que depende de los materiales de ambas superficies. Carece de unidades porque es el cociente entre dos fuerzas. El modelo no impone un límite superior al coeficiente, que para algunos pares de materiales es mayor que $1$.

El producto $\mu_sN$ es el **límite estático**, es decir, el rozamiento estático máximo. Al dividir el límite entre la normal se vuelve a obtener el coeficiente.

El valor efectivo del rozamiento estático se obtiene del balance de las componentes tangenciales, es decir, paralelas a la superficie. El cuerpo está en reposo, por lo que su suma es cero. El valor efectivo es igual al límite $\mu_sN$ únicamente en el **umbral de deslizamiento**, que es la situación en la que el cuerpo está a punto de empezar a deslizarse. Si para el equilibrio se necesita un rozamiento superior al límite, el reposo es imposible y el cuerpo se desliza.

Cuando las superficies se deslizan una respecto a la otra actúa el **rozamiento cinético**. El modelo da su módulo,
$$
f_d=\mu_d N,
$$
donde $\mu_d$ es el coeficiente de rozamiento cinético, también adimensional. Para los pares de materiales más comunes, $\mu_d$ es menor que $\mu_s$. La normal $N$ se obtiene del equilibrio de las fuerzas verticales. Una caja de peso $100\,\mathrm N$ de la que una cuerda vertical tira hacia arriba con $20\,\mathrm N$ tiene $N=80\,\mathrm N$. Con $\mu_d=0{,}5$, el rozamiento cinético es $0{,}5\cdot80\,\mathrm N=40\,\mathrm N$.

En el modelo de Coulomb, el límite estático y el rozamiento cinético solo dependen del coeficiente y de la normal, por lo que permanecen invariables si cambia el área de la cara apoyada. El rozamiento cinético tampoco varía si cambia la velocidad de deslizamiento.

El sentido del rozamiento cinético es opuesto al de la velocidad relativa de deslizamiento, que es la velocidad del cuerpo medida respecto a la superficie sobre la que se desliza. Una cinta transportadora avanza hacia la derecha a $3$ metros por segundo y un paquete recién colocado sobre ella avanza, visto desde el suelo, hacia la derecha a $1$ metro por segundo. Respecto a la cinta, el paquete se desliza hacia la izquierda, por lo que el rozamiento de la cinta sobre el paquete apunta hacia la derecha, en el mismo sentido en el que se mueve la cinta vista desde el suelo. Lo que importa es el movimiento del cuerpo *respecto a la cinta*.
:::

:::esempio{titolo="Medida del rozamiento estático y cinético"}
Un bloque tiene $N=40\,\mathrm N$, $\mu_s=0{,}4$ y $\mu_d=0{,}25$. El límite estático es
$$
\mu_sN=0{,}4\cdot40\,\mathrm N=16\,\mathrm N.
$$
Una tracción horizontal de $6\,\mathrm N$ requiere, para que haya equilibrio, un rozamiento estático de $6\,\mathrm N$ en sentido opuesto. Este valor es menor que el límite, por lo que el bloque permanece en reposo y el rozamiento efectivo es $6\,\mathrm N$.

Se aumenta la tracción de forma cuasiestática, es decir, tan lentamente que el bloque está en equilibrio en todo instante. El rozamiento tiene siempre el mismo módulo que la tracción, hasta $16\,\mathrm N$ (punto $B$ de la gráfica).

Cuando el bloque se desliza respecto al plano, el modelo predice un rozamiento cinético de
$$
\mu_dN=0{,}25\cdot40\,\mathrm N=10\,\mathrm N.
$$
El valor de $10\,\mathrm N$ se mide durante el deslizamiento. El valor de $16\,\mathrm N$ se mide justo antes de que comience el deslizamiento.
:::

::grafico{f="x" nomi="F (N),fₛ (N)" punti="6,6,pieno,A;16,16,pieno,B" xmin=0 xmax=16 ymin=0 ymax=18 titolo="Rozamiento estático para el bloque con una normal de 40 N. B indica el límite de 16 N"}

:::esempio{titolo="Un intervalo de fuerzas admisibles"}
Sobre un bloque en reposo actúa un muelle que tira hacia la izquierda con $10\,\mathrm N$. Una cuerda horizontal tira hacia la derecha con una fuerza regulable $F$. El límite estático en el contacto es $4\,\mathrm N$. Se buscan los valores de $F$ para los que el bloque permanece en reposo.

Se toma como positivo el sentido hacia la derecha y se representa por $f_x$ la componente del rozamiento. La suma de las componentes horizontales es cero, es decir, $F-10\,\mathrm N+f_x=0$. Para mantener el reposo, la componente del rozamiento debe ser, por tanto, $f_x=10\,\mathrm N-F$.

El módulo del rozamiento no supera el límite, por lo que $\lvert f_x\rvert\leq4\,\mathrm N$, es decir, $f_x$ está comprendida entre $-4\,\mathrm N$ y $+4\,\mathrm N$. Las dos condiciones se cumplen simultáneamente.

$$
\begin{cases}
10\,\mathrm N-F\leq4\,\mathrm N\\
10\,\mathrm N-F\geq-4\,\mathrm N
\end{cases}
$$

De la primera condición se obtiene $F\geq6\,\mathrm N$ y de la segunda $F\leq14\,\mathrm N$. El bloque permanece en reposo para

$$
6\,\mathrm N\leq F\leq14\,\mathrm N.
$$

Para $F=10\,\mathrm N$, el muelle y la cuerda ya se equilibran, por lo que el rozamiento es nulo. En el límite inferior, $F=6\,\mathrm N$, se cumple $f_x=+4\,\mathrm N$ y el rozamiento apunta hacia la derecha, porque predomina el muelle y el bloque tiende a deslizarse hacia la izquierda. En el límite superior, $F=14\,\mathrm N$, se cumple $f_x=-4\,\mathrm N$ y el rozamiento apunta hacia la izquierda, porque predomina la cuerda y el bloque tiende a deslizarse hacia la derecha. El rozamiento cambia de sentido porque se opone a la tendencia al deslizamiento.

::grafico{f="10-x" nomi="F (N),fₓ (N)" segmenti="6,-5,6,4;14,-4,14,5" punti="6,4,pieno,A;10,0,pieno;14,-4,pieno,B" xmin=4 xmax=16 ymin=-6 ymax=6 titolo="Rozamiento necesario para mantener el reposo. Solo es admisible el tramo entre A y B."}
:::

## Uso correcto de un modelo

:::osservazione{#modelli titolo="Hipótesis y comprobaciones físicas"}
Un **modelo** es una descripción simplificada de un fenómeno, válida en determinadas condiciones, llamadas hipótesis. Para elegir la ley se identifica primero qué interacción produce la fuerza.

- Para el peso se usa $P=mg$ con el campo $g$ del lugar.
- Para el muelle se usa $F_e=k\lvert x\rvert$ con una deformación dentro del tramo lineal.
- Para un contacto se obtiene la normal a partir del equilibrio y se comprueba que su sentido sea admisible, es decir, que resulte $N\geq0$.
- Para el rozamiento se determina si las superficies están en reposo relativo o si se deslizan entre sí.

En el diagrama de un mismo objeto aparecen el peso, la normal y el rozamiento, ya que sobre él actúan cuerpos distintos.

La comprobación de las unidades ayuda a detectar errores de modelo o de conversión. En $F=kx$ se debe obtener un newton, por lo que $k$ y $x$ deben expresarse con la misma unidad de longitud. Con $k$ en $\mathrm{N/m}$ y $x$ en metros se tiene $\mathrm{N/m}\cdot\mathrm m=\mathrm N$.

La comprobación del signo es distinta. Una fuerza elástica con componente negativa es físicamente correcta, como la componente de $-3\,\mathrm N$ del muelle estirado. En cambio, una normal negativa en un apoyo simple, como $N=-10\,\mathrm N$, indica que el equilibrio supuesto con ese contacto no es admisible.
:::

:::attenzione
El rozamiento estático máximo y el efectivo solo coinciden en el umbral. Por ejemplo, con $\mu_s N=16\,\mathrm N$ y una tracción horizontal de $6\,\mathrm N$, un rozamiento de $16\,\mathrm N$ dejaría una resultante de $16\,\mathrm N-6\,\mathrm N=10\,\mathrm N$ opuesta a la tracción, y el bloque en reposo empezaría a moverse hacia atrás. El equilibrio requiere, en cambio, un rozamiento de $6\,\mathrm N$.
:::
