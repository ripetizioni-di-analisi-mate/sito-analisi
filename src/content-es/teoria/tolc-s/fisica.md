---
titolo: "Física para el TOLC-S"
sommario: "Medidas, movimiento, fuerzas, energía, fluidos, calor, ondas, óptica, electromagnetismo y física moderna mediante modelos, ejemplos y gráficas."
---

## Medidas, unidades y vectores

:::definizione{#misure titolo="Magnitud física y unidad de medida"}
Una **cantidad física** es una propiedad que puede ser medida, como una longitud, una masa o una duración. Medir una magnitud significa compararla con un patrón, la **unidad de medida**. La medida $2\,\mathrm{m}$ indica que la longitud equivale a dos veces el metro. Las unidades utilizadas en física son las del **Sistema Internacional** (SI). Aquí se usan el metro ($\mathrm{m}$) para la longitud, el kilogramo ($\mathrm{kg}$) para la masa, el segundo ($\mathrm{s}$) para el tiempo, el kelvin ($\mathrm{K}$) para la temperatura y el amperio ($\mathrm{A}$) para la intensidad de corriente eléctrica. Las demás unidades son productos y cocientes de estas, como el metro por segundo para la velocidad.

Un **prefijo** multiplica la unidad por una potencia de diez: kilo ($\mathrm{k}$) por $10^{3}$, centi ($\mathrm{c}$) por $10^{-2}$, mili ($\mathrm{m}$) por $10^{-3}$. Una **conversión** cambia el número y la unidad juntos y deja la cantidad sin cambios, como en $1{,}5\,\mathrm{km}=1500\,\mathrm{m}$. En un área o en un volumen se eleva al cuadrado o al cubo tanto la unidad como el factor de conversión.
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm{m})^2=10^{-4}\,\mathrm{m^2},\qquad
1\,\mathrm{cm^3}=(10^{-2}\,\mathrm{m})^3=10^{-6}\,\mathrm{m^3}.
$$
Un litro es $1\,\mathrm{L}=1000\,\mathrm{cm^3}=10^{-3}\,\mathrm{m^3}$, y, por tanto, medio litro ocupa $5\cdot10^{-4}\,\mathrm{m^3}$.
:::

:::esempio{titolo="Conversión de unidades de rapidez"}
Un coche circula a $72\,\mathrm{km/h}$. Un kilómetro es $1000\,\mathrm{m}$ y una hora es $3600\,\mathrm{s}$, así que
$$
72\,\frac{\mathrm{km}}{\mathrm{h}}
=72\,\frac{1000\,\mathrm{m}}{3600\,\mathrm{s}}
=20\,\mathrm{m/s}.
$$
La relación de una longitud a un tiempo tiene la unidad de una velocidad. Una fórmula correcta es **dimensionalmente homogénea**. Solo se suman o igualan magnitudes de la misma dimensión, por lo que no se pueden sumar una velocidad y una distancia.
:::

:::definizione{#vettori titolo="Escalares y vectores"}
Una cantidad **escalar** se describe completamente por un número con su unidad: masa, temperatura y energía son escalares. Un **vector**, como el desplazamiento, la velocidad o la fuerza, tiene tres elementos.

- La **magnitud** es el valor con su unidad, positivo o cero.
- La **dirección** es la recta a lo largo de la cual se encuentra el vector.
- El **sentido** indica cuál de las dos formas de recorrer esa recta se sigue.

Un vector se dibuja como una flecha y se escribe $\vec F$; la letra sin la flecha, $F$, denota la magnitud.

Un **eje orientado** es una recta con sentido positivo. La **componente** a lo largo del eje de un vector paralelo a él es su magnitud con el signo $+$ si el vector apunta a lo largo del eje y $-$ si apunta en sentido opuesto. Los vectores en la misma línea se añaden añadiendo sus componentes: un desplazamiento de $10\,\mathrm{m}$ hacia el este y uno de $4\,\mathrm{m}$ hacia el oeste equivalen a $10\,\mathrm{m}-4\,\mathrm{m}=6\,\mathrm{m}$ hacia el este. Dos vectores perpendiculares de magnitudes $F_x$ y $F_y$ son los catetos de un triángulo rectángulo y su suma es la hipotenusa, de magnitud $\sqrt{F_x^2+F_y^2}$: $3\,\mathrm{m}$ al este y $4\,\mathrm{m}$ al norte conducen a $\sqrt{3^2+4^2}\,\mathrm{m}=5\,\mathrm{m}$ desde el punto de partida.

El **producto escalar** es el número $\vec F\cdot\vec s=Fs\cos\theta$, donde $\theta$ (theta) es el ángulo entre los dos vectores y $F\cos\theta$ es la componente de $\vec F$ en la dirección de $\vec s$. Se utiliza para definir el trabajo.
:::

:::osservazione
Cada medida tiene una **incertidumbre**. La notación $L=(12{,}0\pm0{,}2)\,\mathrm{cm}$, donde $\pm$ se lee "más o menos", indica una longitud entre $11{,}8\,\mathrm{cm}$ y $12{,}2\,\mathrm{cm}$. La **incertidumbre relativa** es el cociente entre la incertidumbre y el valor medido, $\dfrac{0{,}2\,\mathrm{cm}}{12{,}0\,\mathrm{cm}}\approx0{,}017$, aproximadamente $1{,}7\%$. El símbolo $\approx$ se lee «aproximadamente igual a». Los dígitos escritos muestran la precisión: $12{,}0\,\mathrm{cm}$ es una lectura a la décima de centímetro, y la escritura $12{,}00\,\mathrm{cm}$ reclamaría una precisión a la centésima que la medida no tiene.

Los **errores aleatorios** cambian las lecturas repetidas a veces hacia arriba y a veces hacia abajo, y, por tanto, el promedio reduce su efecto. Un **error sistemático**, como el de un equilibrio mal calibrado, cambia todas las lecturas de la misma manera y permanece en el promedio.
:::

## Posición, velocidad y aceleración

:::definizione{#cinematica titolo="Desplazamiento y velocidad media"}
El movimiento a lo largo de una recta se describe fijando un eje orientado y un **origen** en él. La **posición** $x$ es la distancia del cuerpo desde el origen, en metros, con el signo $+$ en el lado hacia el que apunta el eje y $-$ en el otro; $x(t)$ es la posición en el tiempo $t$.

La letra $\Delta$ (delta) delante de una cantidad denota su cambio: valor final menos valor inicial. El **desplazamiento** es $\Delta x=x_f-x_i$, positivo si el cuerpo se ha movido en el sentido del eje y negativo en caso contrario. La **distancia recorrida** es la longitud de todo el camino y es positiva o cero. La **velocidad media** es el desplazamiento dividido por el intervalo de tiempo $\Delta t$ en el que se produce,
$$
v_m=\frac{\Delta x}{\Delta t},
$$
y se mide en metros por segundo. La velocidad en un instante es la velocidad media en un intervalo muy corto alrededor de ese instante.

Un cuerpo que comienza desde $2\,\mathrm{m}$, alcanza $10\,\mathrm{m}$ y vuelve a $6\,\mathrm{m}$ en $4\,\mathrm{s}$ tiene un desplazamiento $6\,\mathrm{m}-2\,\mathrm{m}=4\,\mathrm{m}$, una distancia recorrida $8\,\mathrm{m}+4\,\mathrm{m}=12\,\mathrm{m}$ y una velocidad media $\dfrac{4\,\mathrm{m}}{4\,\mathrm{s}}=1\,\mathrm{m/s}$. Una vuelta completa de vuelta a la salida da cero desplazamiento, aunque la distancia recorrida es positiva.

En un **gráfico de posición-tiempo**, con $t$ horizontal y $x$ vertical, la velocidad promedio entre dos instantes es la pendiente del segmento que une los dos puntos. Una línea ascendente representa una velocidad positiva constante (**movimiento rectilíneo uniforme**); una recta horizontal representa un cuerpo en reposo. Donde los gráficos de dos cuerpos se encuentran, los cuerpos tienen la misma posición en el mismo instante.
:::

:::teorema{#moto-uniformemente-accelerato titolo="Movimiento con aceleración constante"}
La **aceleración** es el cambio de velocidad dividido por el intervalo de tiempo en el que se produce, $a=\dfrac{\Delta v}{\Delta t}$. Se mide en $\mathrm{m/s^2}$: con $a=2\,\mathrm{m/s^2}$ la velocidad aumenta en $2\,\mathrm{m/s}$ cada segundo. Si $a$ es constante y $x_0$, $v_0$ son la posición y la velocidad en el tiempo $t=0$, entonces
$$
v=v_0+at,\qquad x=x_0+v_0t+\frac12at^2.
$$
La eliminación del tiempo entre las dos leyes da $v^2-v_0^2=2a(x-x_0)$. Las cantidades son componentes a lo largo del mismo eje, y, por tanto, tienen un signo. Si la velocidad y la aceleración tienen el mismo signo, el cuerpo se acelera; si tienen signos opuestos, se ralentiza hasta que se detiene y luego, si la aceleración persiste, se mueve en el sentido opuesto.

Un coche que viaja en $v_0=20\,\mathrm{m/s}$ y frena con $a=-4\,\mathrm{m/s^2}$ paradas ($v=0$) después de $t=\dfrac{20\,\mathrm{m/s}}{4\,\mathrm{m/s^2}}=5\,\mathrm{s}$. Mientras frena cubre $x-x_0=\dfrac{0-(20\,\mathrm{m/s})^2}{2\cdot(-4\,\mathrm{m/s^2})}=50\,\mathrm{m}$.
:::

:::esempio{titolo="De una gráfica velocidad-tiempo a la distancia recorrida"}
Un cuerpo comienza desde el reposo, y, por tanto, $v_0=0$, y tiene una aceleración $2\,\mathrm{m/s^2}$ para $3\,\mathrm{s}$. La velocidad final es $2\,\mathrm{m/s^2}\cdot3\,\mathrm{s}=6\,\mathrm{m/s}$ y el desplazamiento es $\dfrac12\cdot2\,\mathrm{m/s^2}\cdot(3\,\mathrm{s})^2=9\,\mathrm{m}$. En un gráfico de velocidad-tiempo, el desplazamiento es el área entre el gráfico y el eje de tiempo, aquí un triángulo de base $3\,\mathrm{s}$ y altura $6\,\mathrm{m/s}$, del área $\dfrac12\cdot3\,\mathrm{s}\cdot6\,\mathrm{m/s}=9\,\mathrm{m}$. El producto de la velocidad final y el tiempo, $18\,\mathrm{m}$, es el doble del desplazamiento, porque el cuerpo alcanza $6\,\mathrm{m/s}$ solo al final.

::grafico{f="2*x" xmin=0 xmax=3.5 ymin=0 ymax=7 nomi="t,v" area="2*x;0;0;3" punti="3,6,pieno" legenda="v=2t" titolo="Tiempo en segundos y velocidad en m/s. El área representa un desplazamiento de 9 m."}
:::

:::osservazione
Cerca de la superficie de la Tierra, si la resistencia del aire es insignificante, todos los cuerpos caen con la misma aceleración, dirigida hacia abajo. Esta es la **aceleración de la gravedad** $g\approx9{,}8\,\mathrm{m/s^2}$. Para cálculos rápidos se usa $10\,\mathrm{m/s^2}$. Con el eje vertical apuntando hacia arriba, $a=-g$ tanto mientras el cuerpo se eleva como cuando cae.

Una piedra lanzada hacia arriba en $20\,\mathrm{m/s}$ tiene $v=20\,\mathrm{m/s}-10\,\mathrm{m/s^2}\cdot t$, y, por tanto, se detiene después de $2\,\mathrm{s}$, a la altura $20\,\mathrm{m/s}\cdot2\,\mathrm{s}-\dfrac12\cdot10\,\mathrm{m/s^2}\cdot(2\,\mathrm{s})^2=20\,\mathrm{m}$. En el punto más alto, la velocidad es cero durante un instante, mientras que la aceleración es todavía $-g$.
:::

## Fuerzas, equilibrio y movimiento circular

:::teorema{#dinamica titolo="Leyes de Newton"}
Una **fuerza** es una acción, como un empuje o un tirón, que un cuerpo ejerce sobre otro y que modifica su velocidad o lo deforma. Es un vector, medido en newtons ($\mathrm{N}$). La **masa** $m$, en kilogramos, mide cuánto resiste un cuerpo los cambios en la velocidad. La **resultante** $\sum\vec F$ es la suma vectorial de todas las fuerzas aplicadas a un cuerpo. El símbolo $\sum$ se lee «suma de». Las leyes de Newton se cumplen en un **sistema de referencia inercial**, el de un observador que no está acelerado. El sistema de un observador en reposo respecto al suelo es inercial con buena aproximación.

- **Primera ley.** Si la resultante es nula, la velocidad del cuerpo permanece constante, es decir, el cuerpo sigue en reposo o se desplaza en línea recta a la misma velocidad.
- **Segunda ley.** Para un cuerpo de masa constante se cumple $\sum\vec F=m\vec a$, de modo que la aceleración tiene la misma dirección y el mismo sentido que la resultante. La ley se escribe por separado a lo largo de cada eje. Se deduce que $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$.
- **Tercera ley.** Si un cuerpo A ejerce una fuerza sobre un cuerpo B, entonces B ejerce sobre A una fuerza de igual módulo y sentido opuesto. Las dos fuerzas, llamadas acción y reacción, actúan en diferentes cuerpos.

Sobre una caja de $4\,\mathrm{kg}$ se ejerce una fuerza de $18\,\mathrm{N}$ hacia la derecha y una fuerza de rozamiento de $6\,\mathrm{N}$ en sentido opuesto al movimiento. La resultante es $18\,\mathrm{N}-6\,\mathrm{N}=12\,\mathrm{N}$ en vez de $18\,\mathrm{N}$ y la aceleración es $\dfrac{12\,\mathrm{N}}{4\,\mathrm{kg}}=3\,\mathrm{m/s^2}$ hacia la derecha. Sobre un libro en reposo en una mesa actúan su peso y la fuerza que ejerce la mesa. Estas fuerzas se equilibran. La reacción al peso es la atracción que el libro ejerce sobre la Tierra.
:::

:::definizione{#forze-usuali titolo="Peso, elasticidad y rozamiento"}
- El **peso** es la fuerza con la que la Tierra atrae a un cuerpo, dirigido hacia abajo y de magnitud $P=mg$. Un cuerpo $2\,\mathrm{kg}$ pesa $2\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}=20\,\mathrm{N}$ en la Tierra; en la Luna, donde $g\approx1{,}6\,\mathrm{m/s^2}$, tiene la misma masa y pesa $3{,}2\,\mathrm{N}$.
- La **fuerza elástica** de un muelle estirado o comprimido por $x$ se dirige hacia la posición de reposo y tiene una magnitud $k|x|$. Las barras indican el valor absoluto y $k$ es la **constante elástica del muelle**, expresada en $\mathrm{N/m}$. Con $k=200\,\mathrm{N/m}$ y $x=0{,}05\,\mathrm{m}$, la fuerza vale $200\,\mathrm{N/m}\cdot0{,}05\,\mathrm{m}=10\,\mathrm{N}$.
- La **reacción normal** $N$ es la fuerza, perpendicular a la superficie, con la que un plano soporta el cuerpo que descansa sobre él. En un plano horizontal, sin otras fuerzas verticales, $N=mg$.
- La **fricción** es la fuerza paralela a la superficie de contacto que se opone al deslizamiento. En un cuerpo en reposo, la fricción estática es igual a la fuerza que tiende a moverlo, hasta el máximo $\mu_sN$: $F_s\leq\mu_sN$. En un cuerpo deslizante, la fricción cinética es $F_d=\mu_dN$ y es opuesta a la velocidad. Los coeficientes $\mu_s$ y $\mu_d$ (mu) son números sin unidades.

Una caja $5\,\mathrm{kg}$ en un suelo con $\mu_s=0{,}4$ tiene $N=5\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}=50\,\mathrm{N}$ y una fricción estática máxima $0{,}4\cdot50\,\mathrm{N}=20\,\mathrm{N}$. Empujado con $8\,\mathrm{N}$, permanece en reposo, y la fricción es $8\,\mathrm{N}$.

El **momento** de una fuerza respecto de un punto mide su capacidad de producir un giro y tiene módulo $Fb$, donde el brazo $b$ es la distancia del punto a la recta de acción de la fuerza. Un cuerpo extendido está en equilibrio si la resultante y la suma de los momentos son ambos cero, los momentos producen rotaciones opuestas que toman signos opuestos. En una sierra vertical, $300\,\mathrm{N}$ en $2\,\mathrm{m}$ desde el equilibrio de pivote $400\,\mathrm{N}$ en $1{,}5\,\mathrm{m}$ en el otro lado, porque $300\,\mathrm{N}\cdot2\,\mathrm{m}=400\,\mathrm{N}\cdot1{,}5\,\mathrm{m}=600\,\mathrm{N\,m}$.
:::

:::definizione{#moto-circolare titolo="Aceleración centrípeta"}
En un **movimiento circular uniforme**, un cuerpo se mueve alrededor de un círculo de radio $r$ a velocidad constante $v$. El **período** $T$ es el tiempo para una revolución; la **frecuencia** $f$ es el número de revoluciones por segundo, en hercios ($1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$). La velocidad es tangente al círculo y cambia de dirección continuamente, y, por tanto, el cuerpo tiene una aceleración, dirigida hacia el centro y llamada **aceleración centrípeta** $a_c$. Entonces
$$
v=\frac{2\pi r}{T},\qquad f=\frac1T,\qquad a_c=\frac{v^2}{r}.
$$
Por la segunda ley de Newton, el resultado apunta hacia el centro e iguala a $\dfrac{mv^2}{r}$: es la **fuerza centrípeta**, suministrada, por ejemplo, por la tensión de la cuerda, la fricción en una curva o la gravedad. Una piedra $0{,}5\,\mathrm{kg}$ que se desplaza en $4\,\mathrm{s}$ alrededor de un círculo de radio $2\,\mathrm{m}$ tiene $f=\dfrac1{4\,\mathrm{s}}=0{,}25\,\mathrm{Hz}$, $v=\dfrac{2\pi\cdot2\,\mathrm{m}}{4\,\mathrm{s}}\approx3{,}14\,\mathrm{m/s}$ y $a_c=\dfrac{(3{,}14\,\mathrm{m/s})^2}{2\,\mathrm{m}}\approx4{,}9\,\mathrm{m/s^2}$; la cuerda ejerce la fuerza $0{,}5\,\mathrm{kg}\cdot4{,}9\,\mathrm{m/s^2}\approx2{,}5\,\mathrm{N}$.

En el gráfico, en el punto P, la velocidad $v$ y la aceleración $a$ son perpendiculares.

::grafico{curve="2*cos(t),2*sin(t),0,6.283185" xmin=-3 xmax=4 ymin=-3 ymax=4 uguale=1 vettori="2,0,2,2,v;2,0,0.5,0,a" punti="2,0,pieno,P" legenda="x^2+y^2=4" titolo="En el punto P, la velocidad v es tangencial y la aceleración a es centrípeta."}
:::

## Trabajo, energía y cantidad de movimiento

:::definizione{#energia titolo="Trabajo y energía cinética"}
El **trabajo** realizado por una fuerza constante $\vec F$ sobre un cuerpo que se mueve a través de $\vec s$ es
$$
W=Fs\cos\theta,
$$
donde $\theta$ es el ángulo entre la fuerza y el desplazamiento. Es el producto del desplazamiento y el componente $F\cos\theta$ de la fuerza a lo largo de él, medido en julios, $1\,\mathrm{J}=1\,\mathrm{N\,m}$. El trabajo es positivo si la fuerza apunta de la misma manera que el desplazamiento ($\cos0^\circ=1$), cero si es perpendicular ($\cos90^\circ=0$), negativo si es opuesto ($\cos180^\circ=-1$), como para la fricción. Una fuerza de $10\,\mathrm{N}$ en $60^\circ$ a un desplazamiento de $4\,\mathrm{m}$ hace $10\,\mathrm{N}\cdot4\,\mathrm{m}\cdot\cos60^\circ=40\,\mathrm{J}\cdot\dfrac12=20\,\mathrm{J}$, porque el componente a lo largo del desplazamiento es $5\,\mathrm{N}$.

La **energía** es la capacidad de hacer trabajo, medida en julios. La **energía cinética** es la energía de un cuerpo en movimiento, $K=\dfrac12mv^2$: un cuerpo $2\,\mathrm{kg}$ en $3\,\mathrm{m/s}$ tiene $K=\dfrac12\cdot2\,\mathrm{kg}\cdot(3\,\mathrm{m/s})^2=9\,\mathrm{J}$. El trabajo total (el de la resultante) es igual al cambio en la energía cinética, $W_{\mathrm{tot}}=K_f-K_i$. El trabajo total negativo reduce la energía cinética, que aún permanece positiva o cero. Si el resultado hace $16\,\mathrm{J}$ en el cuerpo anterior, empezando por el reposo, la velocidad final es $\sqrt{\dfrac{2\cdot16\,\mathrm{J}}{2\,\mathrm{kg}}}=4\,\mathrm{m/s}$. La **potencia** es el trabajo realizado por unidad de tiempo, $P=\dfrac W{\Delta t}$, en vatios ($1\,\mathrm{W}=1\,\mathrm{J/s}$): un motor que hace $600\,\mathrm{J}$ en $3\,\mathrm{s}$ tiene potencia $\dfrac{600\,\mathrm{J}}{3\,\mathrm{s}}=200\,\mathrm{W}$.
:::

:::teorema{#conservazione-energia titolo="Energía mecánica"}
La **energía potencial** es la energía que tiene un cuerpo debido a su posición. Un cuerpo de masa $m$ a una altura $h$ por encima de un nivel de referencia tiene energía potencial gravitacional $U_g=mgh$; un muelle de constante $k$ deformado por $x$ tiene energía potencial elástica $U_e=\dfrac12kx^2$. La **energía mecánica** es la suma $K+U$ de las energías cinética y potencial. El peso y la fuerza elástica son fuerzas **conservativas**, es decir, su trabajo solo depende de las posiciones inicial y final y es igual a $-\Delta U$. El rozamiento es una fuerza no conservativa. Si las fuerzas no conservativas hacen cero trabajo, se conserva la energía mecánica. Para un cuerpo que comienza desde el reposo y desciende sin fricción a través de una caída vertical $h$, por tanto,
$$
mgh=\frac12mv^2,\qquad v=\sqrt{2gh}.
$$
La masa se cancela y la velocidad depende de la caída vertical, no de la longitud de la pendiente. Con la fricción, el cambio en la energía mecánica es igual al trabajo de las fuerzas no conservativas, que para la fricción es negativo.

Desde una corredera $1{,}8\,\mathrm{m}$ alta, con $g=10\,\mathrm{m/s^2}$, se alcanza el fondo en $\sqrt{2\cdot10\,\mathrm{m/s^2}\cdot1{,}8\,\mathrm{m}}=6\,\mathrm{m/s}$. Para un niño de $30\,\mathrm{kg}$ años la energía inicial es de $30\,\mathrm{kg}\cdot10\,\mathrm{m/s^2}\cdot1{,}8\,\mathrm{m}=540\,\mathrm{J}$. Si la fricción es $-300\,\mathrm{J}$, en el fondo $240\,\mathrm{J}$ de la energía cinética permanece y la velocidad es $\sqrt{\dfrac{2\cdot240\,\mathrm{J}}{30\,\mathrm{kg}}}=4\,\mathrm{m/s}$.
:::

:::definizione{#quantita-di-moto titolo="Impulso y choques"}
La **cantidad de movimiento** es el vector $\vec p=m\vec v$, expresado en $\mathrm{kg\,m/s}$. El **impulso** de una fuerza constante es $\vec J=\vec F\Delta t$ y se mide en $\mathrm{N\,s}$. El impulso de la fuerza resultante es igual a la variación de la cantidad de movimiento. Una fuerza de $10\,\mathrm{N}$ que actúa durante $0{,}5\,\mathrm{s}$ sobre un cuerpo de $2\,\mathrm{kg}$ en reposo le comunica una cantidad de movimiento $p=10\,\mathrm{N}\cdot0{,}5\,\mathrm{s}=5\,\mathrm{kg\,m/s}$, correspondiente a una velocidad de $\dfrac{5\,\mathrm{kg\,m/s}}{2\,\mathrm{kg}}=2{,}5\,\mathrm{m/s}$.

Un **sistema** es el conjunto de cuerpos que se está estudiando. Si el impulso de las fuerzas externas es despreciable, se conserva la suma vectorial de las cantidades de movimiento. Esto ocurre en una **colisión**. Según la tercera ley, los dos cuerpos ejercen entre sí fuerzas iguales y opuestas, de modo que la cantidad de movimiento que pierde uno la gana el otro. En un choque **elástico** también se conserva la energía cinética. En un choque **inelástico** parte de esa energía se transforma en deformación y calor. Si los cuerpos se pegan, la colisión es completamente inelástica y la velocidad común $v_f$ satisface $m_1v_1+m_2v_2=(m_1+m_2)v_f$, con velocidades con signo.

Un carrito de $2\,\mathrm{kg}$ que se desplaza a $3\,\mathrm{m/s}$ se acopla a otro de $1\,\mathrm{kg}$ que está en reposo, por lo que $v_f=\dfrac{2\,\mathrm{kg}\cdot3\,\mathrm{m/s}+0}{3\,\mathrm{kg}}=2\,\mathrm{m/s}$. La energía cinética pasa de $\dfrac12\cdot2\,\mathrm{kg}\cdot(3\,\mathrm{m/s})^2=9\,\mathrm{J}$ a $\dfrac12\cdot3\,\mathrm{kg}\cdot(2\,\mathrm{m/s})^2=6\,\mathrm{J}$, mientras que la cantidad de movimiento se mantiene en $6\,\mathrm{kg\,m/s}$.
:::

## Fluidos en reposo y en movimiento

:::definizione{#fluidi titolo="Densidad y presión"}
Un **fluido** es una sustancia que carece de forma propia, ya sea un líquido o un gas. La **densidad** es la relación de masa a volumen, $\rho=\dfrac mV$ ($\rho$ se lee rho), en $\mathrm{kg/m^3}$. El agua tiene $\rho=1000\,\mathrm{kg/m^3}$, y, por tanto, un litro de agua tiene masa $1\,\mathrm{kg}$. La **presión** es la relación de la fuerza que presiona perpendicularmente sobre una superficie a su área, $p=\dfrac{F_\perp}{A}$, en pascales ($1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$); $\perp$ se lee "perpendicular". Para la misma fuerza la presión es mayor en un área más pequeña: $600\,\mathrm{N}$ en $0{,}03\,\mathrm{m^2}$ dan $\dfrac{600\,\mathrm{N}}{0{,}03\,\mathrm{m^2}}=20000\,\mathrm{Pa}$. Por eso una punta afilada, que tiene un área muy pequeña, penetra con una fuerza modesta.

En un líquido en reposo de densidad uniforme, la presión aumenta con la profundidad, porque cada capa soporta el peso del líquido por encima de ella. La **ley de presión hidrostática** (ley de Stevin) da la presión a la profundidad $h$ debajo de la superficie:
$$
p=p_0+\rho gh,
$$
donde $p_0$ es la presión sobre la superficie. Para un líquido al aire libre, $p_0$ es la presión atmosférica, ejercida por el aire, aproximadamente $10^5\,\mathrm{Pa}$. Para el mismo líquido y el mismo $p_0$, la presión depende de la profundidad y no de la forma del recipiente. Por eso, en los recipientes comunicantes, los recipientes conectados en la parte inferior y abiertos a la misma presión, el mismo líquido alcanza la misma altura.
:::

:::esempio{titolo="Presión absoluta e incremento de presión"}
En el agua, con $g=10\,\mathrm{m/s^2}$, a una profundidad de $2\,\mathrm{m}$ el aumento de presión con respecto a la superficie es
$$
\rho gh=1000\,\mathrm{kg/m^3}\cdot10\,\mathrm{m/s^2}\cdot2\,\mathrm{m}=20000\,\mathrm{Pa}=20\,\mathrm{kPa}.
$$
Con $p_0=100000\,\mathrm{Pa}$, la presión total, llamada **absoluta**, es $100000\,\mathrm{Pa}+20000\,\mathrm{Pa}=120000\,\mathrm{Pa}$. El gráfico muestra el aumento $\Delta p=p-p_0$ en función de $h$: es una recta a través del origen, que se eleva en $10\,\mathrm{kPa}$ cada metro; el punto marcado corresponde a $2\,\mathrm{m}$ y $20\,\mathrm{kPa}$.

::grafico{f="10*x" xmin=0 xmax=4 ymin=0 ymax=45 nomi="h,Δp" punti="2,20,pieno" legenda="p-p_0=10h" titolo="Profundidad h en metros e incremento de presión Δp en kPa. Δp es la diferencia respecto a la presión en la superficie."}
:::

:::teorema{#archimede titolo="Empuje"}
Un cuerpo sumergido en un fluido recibe un empuje hacia arriba, porque la presión es mayor en su cara más profunda y más baja. El **principio de Arquímedes** establece que el empuje es igual al peso del fluido desplazado:
$$
F_A=\rho_fgV_{\mathrm{sum}},
$$
donde $\rho_f$ es la densidad del fluido y $V_{\mathrm{sum}}$ es el volumen sumergido. Una piedra de $2\cdot10^{-3}\,\mathrm{m^3}$ sumergida en agua recibe $1000\,\mathrm{kg/m^3}\cdot10\,\mathrm{m/s^2}\cdot2\cdot10^{-3}\,\mathrm{m^3}=20\,\mathrm{N}$.

Un cuerpo de volumen $V$ y una densidad media $\rho_c$ mayor que $\rho_f$ se hunde; si $\rho_c$ es menor que $\rho_f$ flota. Para un cuerpo que flota en equilibrio, sin otras fuerzas verticales, el empuje es igual al peso, $\rho_fgV_{\mathrm{sum}}=\rho_cgV$, y, por tanto, $\dfrac{V_{\mathrm{sum}}}{V}=\dfrac{\rho_c}{\rho_f}$. El hielo, de una densidad de aproximadamente $920\,\mathrm{kg/m^3}$, flota en agua con la fracción $\dfrac{920\,\mathrm{kg/m^3}}{1000\,\mathrm{kg/m^3}}=0{,}92$ de su volumen sumergida, o $92\%$; un cuerpo con la mitad de la densidad del líquido flota semi sumergido.
:::

:::definizione{#continuita titolo="Caudal volumétrico y continuidad"}
El **caudal** es el volumen de fluido que cruza una sección de una tubería por unidad de tiempo, $q_v=\dfrac{\Delta V}{\Delta t}$, en $\mathrm{m^3/s}$. Si la sección tiene el área $A$ y el fluido tiene la velocidad media $v$, entonces $q_v=Av$: con $A=4\cdot10^{-4}\,\mathrm{m^2}$ y $v=2\,\mathrm{m/s}$ el caudal es $8\cdot10^{-4}\,\mathrm{m^3/s}$. Un líquido es **incompresible**: mantiene su volumen. En una tubería sin fugas ni ramificaciones, en flujo **constante** (constante en el tiempo), el caudal es por tanto el mismo en cada sección. Esta es la **ecuación de continuidad** $A_1v_1=A_2v_2$, que expresa la conservación de la masa y no contiene la presión. Donde el tubo se estrecha, el líquido es más rápido: si la sección va de $4\,\mathrm{cm^2}$ a $1\,\mathrm{cm^2}$, la velocidad va de $2\,\mathrm{m/s}$ a $2\,\mathrm{m/s}\cdot\dfrac{4\,\mathrm{cm^2}}{1\,\mathrm{cm^2}}=8\,\mathrm{m/s}$. El flujo es **laminar** si el fluido se desplaza en capas ordenadas y **turbulento** si se forman remolinos y las capas se mezclan.

**El principio de Pascal** establece que un aumento de presión producido en un punto de un líquido encerrado en un recipiente se transmite a todos sus puntos. En una prensa hidráulica dos pistones de las áreas $A_1$ y $A_2$, a la misma altura, encierran el mismo líquido, y, por tanto, $\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}$. Con $A_2=10A_1$, una fuerza de $50\,\mathrm{N}$ sobre los pequeños equilibrios de pistón $10\cdot50\,\mathrm{N}=500\,\mathrm{N}$ sobre el pistón grande.
:::

## Temperatura, calor y gases

:::definizione{#calore titolo="Temperatura y transferencia de energía"}
La **temperatura** es la cantidad que indica lo caliente que está un cuerpo. La escala kelvin tiene grados del mismo tamaño que la escala Celsius y comienza desde el cero absoluto, la temperatura más baja posible, $-273{,}15\,{}^\circ\mathrm{C}$. Por tanto, la **temperatura absoluta** es $T=t_C+273{,}15$, con $T$ en kelvin y $t_C$ en grados Celsius. Así, $20\,{}^\circ\mathrm{C}$ corresponden a $(20+273{,}15)\,\mathrm{K}=293{,}15\,\mathrm{K}$. Una diferencia de temperatura tiene el mismo valor en las dos escalas, porque la constante se cancela en la resta: un aumento de $20\,{}^\circ\mathrm{C}$ es un aumento de $20\,\mathrm{K}$. En las proporciones de temperaturas, que aparecen en las leyes de los gases, se usa la temperatura absoluta.

El **calor** es la energía que pasa de un cuerpo a otro debido a una diferencia de temperatura, medida en julios. Pasa espontáneamente del cuerpo más caliente al más frío, hasta que los dos tienen la misma temperatura: esto es **equilibrio térmico**. El calor se transfiere de tres maneras.

- Por **conducción** cruza un material sin ningún movimiento de materia.
- Por **convección** es transportado por un fluido en movimiento.
- Por **radiación** es transportado por ondas electromagnéticas, como la luz, incluso a través de un vacío.
:::

:::teorema{#calorimetria titolo="Calor específico y cambios de fase"}
El **calor específico** $c$ de una sustancia es la energía necesaria para elevar un kelvin la temperatura de un kilogramo de esa sustancia. Se mide en $\mathrm{J/(kg\,K)}$ y para el agua vale aproximadamente $4200\,\mathrm{J/(kg\,K)}$. Si no se producen cambios de fase y $c$ es constante, el calor intercambiado por una masa $m$ cuya temperatura cambia en $\Delta T$ se
$$
Q=mc\Delta T,
$$
positivo si el cuerpo absorbe calor y negativo si lo emite. El calentamiento $0{,}5\,\mathrm{kg}$ de agua por $3\,\mathrm{K}$ toma $0{,}5\,\mathrm{kg}\cdot4200\,\mathrm{J/(kg\,K)}\cdot3\,\mathrm{K}=6300\,\mathrm{J}$.

Un **cambio de fase** es el paso entre los estados sólido, líquido y gaseoso, tal como la fusión. Mientras tiene lugar, a presión constante, la temperatura se mantiene constante y el calor intercambiado es $Q=mL$, donde el **calor latente específico** $L$ es la energía necesaria para un kilogramo, en $\mathrm{J/kg}$. Para el hielo $L\approx334000\,\mathrm{J/kg}$, y, por tanto, la fusión $0{,}2\,\mathrm{kg}$ requiere $0{,}2\,\mathrm{kg}\cdot334000\,\mathrm{J/kg}=66800\,\mathrm{J}$. Durante la fusión, a presión atmosférica, el calor absorbido cambia las cantidades de agua y hielo, que permanecen en $0\,{}^\circ\mathrm{C}$.

Para cambios de temperatura pequeños, una barra sólida de longitud $\ell_0$, calentada por $\Delta T$, se alarga por $\Delta\ell=\alpha\ell_0\Delta T$, donde $\alpha$ (alfa) es el coeficiente de expansión lineal, en $\mathrm{K^{-1}}$. Para el acero $\alpha\approx1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$: un carril $10\,\mathrm{m}$ calentado en $30\,\mathrm{K}$ se alarga en $1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}\cdot10\,\mathrm{m}\cdot30\,\mathrm{K}=3{,}6\cdot10^{-3}\,\mathrm{m}$, o $3{,}6\,\mathrm{mm}$.
:::

:::teorema{#gas-ideali titolo="Ecuación de los gases ideales"}
El estado de un gas se describe por su presión absoluta $p$, su volumen $V$ y su temperatura absoluta $T$. La cantidad de gas se mide en moles: un mol contiene aproximadamente $6{,}02\cdot10^{23}$ partículas, y $n$ es el número de moles. Un **gas ideal** es un gas cuyas partículas tienen un tamaño insignificante e interactúan solo en colisiones; el aire tiene estas propiedades en una buena aproximación. Para un gas ideal
$$
pV=nRT,
$$
con $R=8{,}31\,\mathrm{J/(mol\,K)}$. Para una cantidad fija de gas, la relación $\dfrac{pV}{T}$ es constante, y, por tanto, dos estados satisfacen $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$. En tres **procesos** (pasos de un estado a otro) una cantidad permanece constante.

- Transformación **isotérmica**, a temperatura constante. Se cumple $p_1V_1=p_2V_2$.
- Transformación **isócora**, a volumen constante, como en un recipiente rígido. Se cumple $\dfrac{p_1}{T_1}=\dfrac{p_2}{T_2}$.
- Transformación **isóbara**, a presión constante, como bajo un pistón que se mueve libremente. Se cumple $\dfrac{V_1}{T_1}=\dfrac{V_2}{T_2}$.
:::

:::esempio{titolo="Calentamiento de un cilindro"}
Un cilindro rígido contiene gas en $2\cdot10^5\,\mathrm{Pa}$ y $27\,{}^\circ\mathrm{C}$, y se calienta a $177\,{}^\circ\mathrm{C}$. El volumen es constante, y, por tanto, el proceso es isocórico. Las temperaturas absolutas son $T_1=(27+273)\,\mathrm{K}=300\,\mathrm{K}$ y $T_2=(177+273)\,\mathrm{K}=450\,\mathrm{K}$, por tanto
$$
p_2=p_1\frac{T_2}{T_1}=2\cdot10^5\,\mathrm{Pa}\cdot\frac{450\,\mathrm{K}}{300\,\mathrm{K}}=3\cdot10^5\,\mathrm{Pa}.
$$
:::

:::attenzione
En las leyes de los gases la temperatura es en kelvin. En el ejemplo, la relación de las temperaturas Celsius, $\dfrac{177}{27}\approx6{,}6$, daría una presión más de cuatro veces la correcta.
:::

## Balances de energía en termodinámica

:::teorema{#termodinamica titolo="Primer principio de la termodinámica"}
Aquí el sistema es un cuerpo, por ejemplo, un gas en un cilindro con un pistón. Todo lo demás constituye el **entorno**. La **energía interna** $U$ es la suma de las energías de las partículas del sistema, en julios. El sistema intercambia energía con el entorno como calor $Q$ y como trabajo $W$. El calor $Q$ es positivo si el sistema lo absorbe. El trabajo $W$ es positivo si el sistema lo hace en el entorno, como un gas en expansión, y negativo si el sistema lo recibe, como un gas comprimido. La **primera ley** establece que
$$
\Delta U=Q-W,
$$
Es decir, la energía que entró como calor y no salió como trabajo permanece en el sistema. Un gas que absorbe $500\,\mathrm{J}$ y hace $200\,\mathrm{J}$ de trabajo tiene $\Delta U=500\,\mathrm{J}-200\,\mathrm{J}=300\,\mathrm{J}$. Un gas comprimido con $200\,\mathrm{J}$ de trabajo, sin intercambio de calor, tiene $W=-200\,\mathrm{J}$ y $\Delta U=0-(-200\,\mathrm{J})=200\,\mathrm{J}$. La energía interna es una propiedad del estado del sistema; el calor y el trabajo son energías intercambiadas durante un proceso.
:::

:::esempio{titolo="Identificación de procesos a partir de sus restricciones"}
- En un recipiente rígido el gas no se expande, y, por tanto, $W=0$ y $\Delta U=Q$.
- En un proceso **adiabático** (sin intercambio de calor) $Q=0$ y $\Delta U=-W$.
- En un proceso isotérmico de un gas ideal, la energía interna, que depende solo de la temperatura, se mantiene constante, y, por tanto, $\Delta U=0$ y $Q=W$.

Un gas que se expande $\Delta V$ contra una presión externa constante funciona $W=p_{\mathrm{ext}}\Delta V$. Con $p_{\mathrm{ext}}=2\cdot10^5\,\mathrm{Pa}$ y $\Delta V=10^{-3}\,\mathrm{m^3}$ esto da $W=2\cdot10^5\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=200\,\mathrm{J}$. En un gráfico de presión-volumen, el trabajo es el área bajo la curva de un proceso cuasistático, tan lento que el gas siempre tiene una presión definida. El área cuenta como positiva hacia el aumento de los volúmenes (expansión) y negativa en el sentido opuesto (compresión).
:::

:::definizione{#rendimento titolo="Máquinas térmicas y rendimiento"}
Una **máquina térmica**, como un motor, convierte calor en trabajo al repetir un **ciclo**, una serie de procesos que devuelven el sistema a su estado inicial. En cada ciclo absorbe calor $Q_h$ de un depósito caliente, hace el trabajo $W$ y entrega calor $Q_c$ a un depósito frío; aquí $Q_h$ y $Q_c$ son cantidades positivas. En un ciclo $\Delta U=0$, y, por tanto, por la primera ley $W=Q_h-Q_c$. La **eficiencia** $\eta$ (eta) es la fracción del calor absorbido que se convierte en trabajo:
$$
\eta=\frac W{Q_h}=1-\frac{Q_c}{Q_h}.
$$
Con $Q_h=500\,\mathrm{J}$ y $Q_c=350\,\mathrm{J}$ el trabajo es $500\,\mathrm{J}-350\,\mathrm{J}=150\,\mathrm{J}$ y la eficiencia es $\dfrac{150\,\mathrm{J}}{500\,\mathrm{J}}=0{,}30$, o $30\%$. La **segunda ley** establece que ningún motor cíclico convierte en trabajo todo el calor absorbido desde un solo depósito, y, por tanto, $Q_c>0$ y $\eta<1$. Un refrigerador transfiere calor de un ambiente frío a uno caliente mediante el uso de trabajo suministrado desde el exterior.
:::

## Oscilaciones, ondas y sonido

:::definizione{#onde titolo="Periodo, frecuencia y longitud de onda"}
Una **oscilación** es un movimiento que se repite hacia adelante y hacia atrás alrededor de una posición de equilibrio, como la de un péndulo. El **período** $T$ es el tiempo para una oscilación completa; la **frecuencia** $f=\dfrac1T$ es el número de oscilaciones por segundo, en hercios; la **amplitud** $A$ es la mayor distancia desde la posición de equilibrio. Un péndulo que hace $10$ oscilaciones en $20\,\mathrm{s}$ tiene $T=2\,\mathrm{s}$ y $f=0{,}5\,\mathrm{Hz}$.

En el **movimiento armónico**, que es el de una masa unida a un muelle, la posición es $x=A\cos(\omega t+\varphi)$ y varía entre $-A$ y $A$. La frecuencia angular $\omega$ (omega) es $2\pi f$, en radianes por segundo, y la fase inicial $\varphi$ (phi) fija la posición en el tiempo $t=0$: con $\varphi=0$ el cuerpo comienza desde $x=A$. Un péndulo simple de longitud $\ell$, para pequeñas oscilaciones, tiene un período $T=2\pi\sqrt{\dfrac{\ell}{g}}$, independiente de la masa; con $\ell=1\,\mathrm{m}$ esto da $T=2\pi\sqrt{\dfrac{1\,\mathrm{m}}{9{,}8\,\mathrm{m/s^2}}}\approx2{,}0\,\mathrm{s}$. Una fuerza periódica con una frecuencia cercana a la frecuencia natural de un sistema le da energía en cada ciclo y aumenta su amplitud: esto es **resonancia**, como en un balanceo empujado en el tiempo con sus oscilaciones.

Una **onda** es una perturbación que se propaga y transporta energía sin transportar materia. Es **transversal** si los puntos del medio (el material por el que se propaga) oscilan perpendicularmente a la dirección de propagación, como en una cuerda, y **longitudinal** si oscilan en esa misma dirección. La **longitud de onda** $\lambda$ (lambda) es la distancia entre dos crestas sucesivas, es decir, entre dos puntos de desplazamiento máximo. En un período, la onda avanza en una longitud de onda, y, por tanto, la velocidad de propagación es
$$
v=\frac{\lambda}{T}=\lambda f.
$$
El **sonido** es una onda longitudinal. Se propaga en un medio material y no en el vacío, y en el aire su velocidad es de aproximadamente $340\,\mathrm{m/s}$. La luz es una onda electromagnética y también se propaga en el vacío.
:::

:::esempio{titolo="Lectura del perfil de una onda"}
El gráfico muestra una onda en un instante fijo: horizontalmente la posición en metros, verticalmente el desplazamiento de los puntos del medio en centímetros. Dos crestas sucesivas están en $x=1\,\mathrm{m}$ y en $x=5\,\mathrm{m}$, y, por tanto, $\lambda=5\,\mathrm{m}-1\,\mathrm{m}=4\,\mathrm{m}$; el desplazamiento máximo, $1\,\mathrm{cm}$, es la amplitud. El perfil no contiene información sobre el tiempo, y, por tanto, la frecuencia es un dato adicional. Con $f=3\,\mathrm{Hz}$ la velocidad es $v=\lambda f=4\,\mathrm{m}\cdot3\,\mathrm{Hz}=12\,\mathrm{m/s}$.

::grafico{f="sin(pi*x/2)" xmin=0 xmax=8 ymin=-1.5 ymax=1.5 nomi="x,y" legenda="y=\sin(\pi x/2)" punti="1,1,pieno;5,1,pieno" titolo="Coordenadas horizontales en metros y verticales en cm. La distancia entre crestas es de 4 m y la amplitud es de 1 cm."}
:::

:::osservazione
- Una onda que pasa de un medio a otro mantiene su frecuencia, fijada por la fuente. Si la velocidad cambia, $\lambda=\dfrac vf$ cambia en proporción: un sonido de $340\,\mathrm{Hz}$ tiene $\lambda=\dfrac{340\,\mathrm{m/s}}{340\,\mathrm{Hz}}=1\,\mathrm{m}$ en el aire y, a aproximadamente $1500\,\mathrm{m/s}$, $\lambda=\dfrac{1500\,\mathrm{m/s}}{340\,\mathrm{Hz}}\approx4{,}4\,\mathrm{m}$ en el agua.
- Donde dos ondas se encuentran, los desplazamientos añaden: esto es la **superposición**. Las olas en fase, con crestas en las crestas, se refuerzan entre sí; las ondas en fase opuesta, con crestas en los valles, se debilitan entre sí y, para amplitudes iguales, se cancelan.
- La **difracción** es la propagación de una onda más allá de una abertura o un obstáculo; se marca si el tamaño de la abertura está cerca de la longitud de onda.
- Por el **efecto Doppler**, si una fuente de sonido se acerca a un observador estacionario, las crestas llegan al observador más cerca y la frecuencia percibida es mayor que la emitida; si se aleja, es menor.
- Un **eco** es el sonido que se refleja en una pared. Para una pared a la distancia $d$, el sonido se desplaza $2d$, así, con la velocidad $v$ y el retardo $\Delta t$, $d=\dfrac{v\Delta t}{2}$.
:::

## Reflexión, refracción y lentes

:::teorema{#ottica titolo="Reflexión y ley de Snell"}
Un **rayo** es la trayectoria rectilínea que sigue la luz en un medio homogéneo, es decir, un medio que tiene las mismas propiedades en todos sus puntos. En la superficie entre dos medios, parte de la luz retrocede (**reflexión**) y parte pasa a través de ella, cambiando de dirección (**refracción**). Los ángulos se miden desde la **normal**, la perpendicular a la superficie en el punto de incidencia. En la reflexión, el ángulo reflejado es igual al ángulo incidente. Un espejo plano forma detrás de sí mismo, a la misma distancia que el objeto, una imagen **virtual**, de la cual los rayos parecen venir sin pasar a través de ella. Una persona situada a $1{,}5\,\mathrm{m}$ del espejo ve su propia imagen a una distancia de $1{,}5\,\mathrm{m}+1{,}5\,\mathrm{m}=3\,\mathrm{m}$.

El **índice de refracción** de un medio es $n=\dfrac cv$, la relación de la velocidad de la luz en un vacío, $c=3{,}0\cdot10^8\,\mathrm{m/s}$, a su velocidad en el medio; es aproximadamente $1$ para el aire, $1{,}33$ para el agua y $1{,}5$ para el vidrio, en el que la luz tiene velocidad $\dfrac{3{,}0\cdot10^8\,\mathrm{m/s}}{1{,}5}=2{,}0\cdot10^8\,\mathrm{m/s}$. **La ley de Snell** relaciona el ángulo de incidencia $\theta_1$ y el ángulo de refracción $\theta_2$:
$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$
Al entrar en un medio de mayor índice, un rayo oblicuo se dobla hacia la normal. Desde el aire, con $n_1=1$, a un líquido con $n_2=1{,}41$, para $\theta_1=45^\circ$, $\sin\theta_2=\dfrac{1\cdot\sin45^\circ}{1{,}41}=\dfrac{0{,}707}{1{,}41}\approx0{,}50$, y, por tanto, $\theta_2\approx30^\circ$. En el paso la frecuencia permanece sin cambios, mientras que la velocidad y la longitud de onda cambian.
:::

:::definizione{#riflessione-totale titolo="Ángulo crítico y dispersión"}
Cuando la luz pasa a un medio de menor índice ($n_2<n_1$) el rayo refractado se dobla lejos de la normal. A medida que aumenta el ángulo de incidencia, el ángulo de refracción alcanza $90^\circ$. El ángulo de incidencia para el que esto sucede es el **ángulo crítico** $\theta_c$; dado que $\sin90^\circ=1$, la ley de Snell da
$$
\sin\theta_c=\frac{n_2}{n_1}.
$$
Para ángulos de incidencia mayores de $\theta_c$ no hay rayos refractados y toda la luz se refleja: esto es **reflexión interna total**. Desde un medio del índice $2$ al aire $\sin\theta_c=\dfrac12$, y, por tanto, $\theta_c=30^\circ$.

La **dispersión** es la dependencia del índice de refracción de la longitud de onda, por tanto, del color. Por eso, un prisma desvía los colores en diferentes ángulos y separa la luz blanca.
:::

:::teorema{#lenti titolo="Lentes delgadas"}
Una **lente** desvía los rayos de luz por refracción. Una lente **convergente** concentra en un punto, el **foco**, los rayos que llegan paralelos a su eje, la recta perpendicular a la lente que pasa por su centro. Una lente **divergente** los separa. La **distancia focal** $f$ es la distancia del foco desde la lente, tomada como positiva para lentes convergentes y negativa para lentes divergentes. Sea $p$ la distancia del objeto desde la lente y $q$ la de la imagen. Para una lente delgada (grosor insignificante comparado con $f$) y rayos ligeramente inclinados con respecto al eje (aproximación paraxial),
$$
\frac1f=\frac1p+\frac1q,\qquad M=-\frac qp.
$$
El **aumento** $M$ es el cociente entre la altura de la imagen y la del objeto. Para un objeto colocado delante de la lente $p$ es positivo, y los signos de $q$ y $M$ describen la imagen.

- Si $q>0$, la imagen es **real**, pues se forma al otro lado de la lente y se puede proyectar sobre una pantalla. Si es $q<0$, es **virtual** y se encuentra en el lado del objeto.
- Si $M<0$, la imagen está invertida. Si $M>0$, está derecha.

Con $f=10\,\mathrm{cm}$ y $p=30\,\mathrm{cm}$, $\dfrac1q=\dfrac1{10\,\mathrm{cm}}-\dfrac1{30\,\mathrm{cm}}=\dfrac{3-1}{30\,\mathrm{cm}}=\dfrac1{15\,\mathrm{cm}}$, y, por tanto, $q=15\,\mathrm{cm}$ y $M=-\dfrac{15\,\mathrm{cm}}{30\,\mathrm{cm}}=-\dfrac12$; la imagen es por tanto real, invertida y la mitad de alta que el objeto. Con el objeto entre el foco y la lente, en $p=5\,\mathrm{cm}$, $\dfrac1q=\dfrac1{10\,\mathrm{cm}}-\dfrac1{5\,\mathrm{cm}}=-\dfrac1{10\,\mathrm{cm}}$, y, por tanto, $q=-10\,\mathrm{cm}$ y $M=-\dfrac{-10\,\mathrm{cm}}{5\,\mathrm{cm}}=2$; la imagen es por tanto virtual, vertical y dos veces más alta. Una lente divergente da una imagen virtual, vertical y reducida de un objeto.
:::

## Cargas, circuitos y magnetismo

:::teorema{#campo-elettrico titolo="Fuerza eléctrica y potencial eléctrico"}
La **carga eléctrica** es una propiedad de la materia, positiva o negativa, medida en culombios ($\mathrm{C}$). En los átomos, los protones tienen carga positiva y los electrones carga negativa, con el mismo valor absoluto $1{,}6\cdot10^{-19}\,\mathrm{C}$, llamado la carga elemental. Las cargas del mismo signo se repelen, las cargas de signo opuesto se atraen. En los **conductores**, como los metales, algunos electrones se mueven libremente. En los **aislantes**, los electrones permanecen ligados a los átomos. El frotamiento y el contacto transfieren electrones de un cuerpo a otro, y en un sistema aislado se conserva la carga total. Dos esferas conductoras idénticas con cargas $6\cdot10^{-6}\,\mathrm{C}$ y $-2\cdot10^{-6}\,\mathrm{C}$, puestas en contacto lejos de otros cuerpos, comparten igualmente, por simetría, la carga total $4\cdot10^{-6}\,\mathrm{C}$, y, por tanto, cada una tiene $2\cdot10^{-6}\,\mathrm{C}$.

Por **la ley de Coulomb**, dos cargas puntuales $q_1$ y $q_2$ (de tamaño insignificante en comparación con su separación $r$) en reposo en el vacío ejercen una fuerza cada una dirigida a lo largo de la línea que las une, de magnitud
$$
F=k\frac{|q_1q_2|}{r^2},
$$
con $k=9{,}0\cdot10^9\,\mathrm{N\,m^2/C^2}$. Dos cargas de $2\cdot10^{-6}\,\mathrm{C}$ a $0{,}3\,\mathrm{m}$ repelen con $9{,}0\cdot10^9\,\mathrm{N\,m^2/C^2}\cdot\dfrac{(2\cdot10^{-6}\,\mathrm{C})^2}{(0{,}3\,\mathrm{m})^2}=0{,}4\,\mathrm{N}$.

El **campo eléctrico** en un punto es la fuerza que actúa sobre una carga positiva $q$ colocada allí, dividida por $q$: $\vec E=\dfrac{\vec F}{q}$, en $\mathrm{N/C}$. Una carga en el campo experimenta la fuerza $q\vec E$, en el mismo sentido que el campo si es positiva y opuesta si es negativa: en un campo de $500\,\mathrm{N/C}$ una carga de $2\cdot10^{-6}\,\mathrm{C}$ experimenta $2\cdot10^{-6}\,\mathrm{C}\cdot500\,\mathrm{N/C}=10^{-3}\,\mathrm{N}$. Los campos de varias cargas se añaden como vectores. Dentro de un conductor cuyas cargas están en reposo (equilibrio electrostático) el campo es cero.

El **potencial eléctrico** $V$ en un punto es la energía potencial por unidad de carga, en voltios ($1\,\mathrm{V}=1\,\mathrm{J/C}$). La **diferencia de potencial** $\Delta V$ entre dos puntos, también llamada **tensión**, da el cambio en la energía potencial de una carga $q$ que pasa de uno a otro, $\Delta U=q\Delta V$; el trabajo realizado por el campo es $-\Delta U$. Una carga de $2\,\mathrm{C}$ que cruza $1{,}5\,\mathrm{V}$ cambia su energía por $2\,\mathrm{C}\cdot1{,}5\,\mathrm{V}=3\,\mathrm{J}$. Un **condensador** consta de dos placas conductoras con cargas opuestas de módulo $Q=C\Delta V$. La **capacidad** $C$ se mide en faradios ($1\,\mathrm{F}=1\,\mathrm{C/V}$). Con $C=2\cdot10^{-6}\,\mathrm{F}$ y $\Delta V=10\,\mathrm{V}$, $Q=2\cdot10^{-5}\,\mathrm{C}$.
:::

:::definizione{#circuiti titolo="Corriente y resistencia"}
La **corriente eléctrica** es un movimiento ordenado de cargas. La **intensidad de corriente** es la carga que atraviesa una sección del conductor por unidad de tiempo, $I=\dfrac{\Delta Q}{\Delta t}$, y se mide en amperios ($1\,\mathrm{A}=1\,\mathrm{C/s}$). Si pasan $5\,\mathrm{C}$ en $10\,\mathrm{s}$, la intensidad es $\dfrac{5\,\mathrm{C}}{10\,\mathrm{s}}=0{,}5\,\mathrm{A}$. La corriente convencional fluye de la manera en que se moverían las cargas positivas. Una **fuente**, tal como una batería, mantiene un voltaje $V$ entre sus terminales; un **circuito** es una trayectoria cerrada de conductores que conectan los dos terminales. La **resistencia** $R$ de un conductor es la relación entre la tensión a través de él y la corriente a través de él, en ohmios ($1\,\Omega=1\,\mathrm{V/A}$). Para un conductor metálico a temperatura constante $R$ no depende de la corriente, y **la ley de Ohm** $V=RI$ se mantiene. Una resistencia (una componente de resistencia fija) de $20\,\Omega$ en $10\,\mathrm{V}$ lleva $\dfrac{10\,\mathrm{V}}{20\,\Omega}=0{,}5\,\mathrm{A}$.

La **potencia** absorbida es $P=VI=I^2R=\dfrac{V^2}{R}$, en vatios, y en una resistencia se convierte en calor; a potencia constante la energía en el tiempo $\Delta t$ es $P\Delta t$. La resistencia anterior absorbe $10\,\mathrm{V}\cdot0{,}5\,\mathrm{A}=5\,\mathrm{W}$ ó $5\,\mathrm{W}\cdot60\,\mathrm{s}=300\,\mathrm{J}$ en un minuto.

- **En serie**, las resistencias llevan la misma corriente y $R_{\mathrm{eq}}=R_1+R_2$.
- **En paralelo** tienen la misma tensión y $\dfrac1{R_{\mathrm{eq}}}=\dfrac1{R_1}+\dfrac1{R_2}$.

La resistencia equivalente $R_{\mathrm{eq}}$ es la de una sola resistencia que reemplaza a las dos mientras deja la misma corriente en la fuente. Con $20\,\Omega$ y $30\,\Omega$ se obtiene $50\,\Omega$ en serie y, dado que $\dfrac1{20\,\Omega}+\dfrac1{30\,\Omega}=\dfrac{3+2}{60\,\Omega}=\dfrac1{12\,\Omega}$, $12\,\Omega$ en paralelo. En una unión (un punto donde tres o más cables se encuentran) la suma de las corrientes entrantes es igual a la de las salientes, porque la carga se conserva. Un interruptor abierto detiene la corriente en su propia rama, es decir, en el tramo de circuito en el que se inserta. Una fuente ideal mantiene la misma tensión que la corriente que suministra, y, por tanto, las otras ramas de una conexión en paralelo alimentadas por una fuente ideal permanecen en la misma tensión.

Un amperímetro mide la corriente, está conectado en serie e idealmente tiene cero resistencia. Un voltímetro mide el voltaje, está conectado en paralelo e idealmente tiene una resistencia infinita. La **fuerza electromotriz** $\mathcal E$ es la tensión de una fuente que no está suministrando corriente. Si la fuente tiene una resistencia interna $r$ y suministra corriente $I$, la tensión en sus terminales es $V=\mathcal E-Ir$: con $9\,\mathrm{V}$, $1\,\Omega$ y $0{,}5\,\mathrm{A}$ es $9\,\mathrm{V}-0{,}5\,\mathrm{A}\cdot1\,\Omega=8{,}5\,\mathrm{V}$.
:::

:::definizione{#magnetismo titolo="Campo magnético y fuerza de Lorentz"}
Un **imán** tiene dos polos, norte y sur: los polos iguales se repelen y los opuestos se atraen. Cada pieza de un imán roto tiene dos polos. Alrededor de un imán hay un **campo magnético** $\vec B$, un vector medido en teslas ($\mathrm{T}$) que en cada punto tiene la dirección de una aguja de brújula. En los materiales ferromagnéticos, como el hierro, pequeñas regiones magnetizadas llamadas dominios se alinean en el mismo sentido y el material se convierte en un imán. Una corriente también genera un campo magnético: alrededor de un cable recto, las líneas de campo, que en cada punto tienen la dirección del campo, son círculos centrados en el cable.

Una carga $q$ que se mueve con la velocidad $v$ es actuada por la **fuerza de Lorentz**, perpendicular a la velocidad y al campo, de magnitud $F=|q|vB\sin\theta$, donde $\theta$ es el ángulo entre la velocidad y el campo. Es cero si la velocidad es paralela al campo y mayor si es perpendicular. Un protón, de carga $1{,}6\cdot10^{-19}\,\mathrm{C}$, que se mueve en $2\cdot10^5\,\mathrm{m/s}$ perpendicularmente a un campo de $0{,}5\,\mathrm{T}$ experimenta $1{,}6\cdot10^{-19}\,\mathrm{C}\cdot2\cdot10^5\,\mathrm{m/s}\cdot0{,}5\,\mathrm{T}=1{,}6\cdot10^{-14}\,\mathrm{N}$. Dado que es perpendicular a la velocidad, la fuerza hace cero trabajo y cambia solo la dirección del movimiento. En un campo uniforme, con la velocidad perpendicular al campo y sin otras fuerzas, el movimiento es un movimiento circular uniforme.

El **flujo magnético** a través de un circuito mide cuánto campo cruza la superficie limitada por él; para un campo uniforme perpendicular a una superficie de área $A$ es igual a $BA$. Cuando el flujo cambia, se induce una fuerza electromotriz en el circuito: esto es **inducción electromagnética**. Por la ley de Lenz, la corriente inducida genera un campo que se opone al cambio en el flujo que la produjo.

Los campos eléctricos y magnéticos variables se generan entre sí y se propagan juntos como **ondas electromagnéticas**. En un vacío, todos tienen la velocidad $c$, y, por tanto, $c=\lambda f$: a $10^8\,\mathrm{Hz}$, la longitud de onda es $\dfrac{3{,}0\cdot10^8\,\mathrm{m/s}}{10^8\,\mathrm{Hz}}=3\,\mathrm{m}$. En orden de frecuencia creciente, y de longitud de onda decreciente, el espectro, el conjunto de todas estas ondas, comprende ondas de radio, microondas, infrarrojos, luz visible, ultravioleta, rayos X y rayos gamma.
:::

:::definizione{#corpo-nero titolo="Radiación térmica y cuerpos negros"}
Todo cuerpo emite ondas electromagnéticas debido a su temperatura: esta es la **radiación térmica**. Un **cuerpo negro** es un cuerpo ideal que absorbe toda la radiación que incide sobre él. La radiación que emite depende solo de la temperatura absoluta $T$, contiene todas las longitudes de onda (un espectro continuo) y tiene una intensidad máxima a una longitud de onda $\lambda_{\max}$. La **ley de desplazamiento de Wien** establece que $\lambda_{\max}T=b$, con $b=2{,}9\cdot10^{-3}\,\mathrm{m\,K}$. Cuanto mayor sea la temperatura de un cuerpo, menor será la longitud de onda a la que emite con máxima intensidad. Para la superficie del Sol, a unos $5800\,\mathrm{K}$, $\lambda_{\max}=\dfrac{2{,}9\cdot10^{-3}\,\mathrm{m\,K}}{5800\,\mathrm{K}}=5{,}0\cdot10^{-7}\,\mathrm{m}$, en luz visible. La **ley de Stefan-Boltzmann** da la potencia emitida por unidad de superficie, $\dfrac PA=\sigma T^4$, con $\sigma=5{,}67\cdot10^{-8}\,\mathrm{W/(m^2\,K^4)}$ ($\sigma$ es la letra sigma): si $T$ se duplica, la potencia se vuelve $2^4=16$ veces mayor.

Para explicar la forma del espectro, en 1900 Planck asumió que la materia intercambia energía con radiación de frecuencia $f$ solo en múltiplos de $hf$, donde $h=6{,}63\cdot10^{-34}\,\mathrm{J\,s}$ es la constante de Planck. Esta hipótesis está en el origen de la física cuántica.
:::

:::definizione{#fisica-moderna titolo="Fotones, niveles de energía y radiactividad"}
La luz de frecuencia $f$ transporta energía en paquetes indivisibles, **fotones**, cada uno de energía $E=hf=\dfrac{hc}{\lambda}$, y, por tanto, una frecuencia más alta corresponde a un fotón de mayor energía. Un fotón de luz verde, con $f=6{,}0\cdot10^{14}\,\mathrm{Hz}$, tiene $E=6{,}63\cdot10^{-34}\,\mathrm{J\,s}\cdot6{,}0\cdot10^{14}\,\mathrm{Hz}\approx4{,}0\cdot10^{-19}\,\mathrm{J}$. El **efecto fotoeléctrico** consiste en la emisión de electrones por un metal sobre el que incide la luz. Cada electrón absorbe un fotón y solo escapa si $hf$ supera el trabajo de extracción $W_0$ del metal, también llamado función de trabajo. La energía cinética máxima es $K_{\max}=hf-W_0$. Supongamos que $W_0=3{,}0\cdot10^{-19}\,\mathrm{J}$. Con luz verde se obtiene $K_{\max}=4{,}0\cdot10^{-19}\,\mathrm{J}-3{,}0\cdot10^{-19}\,\mathrm{J}=1{,}0\cdot10^{-19}\,\mathrm{J}$. Una luz más intensa de la misma frecuencia aporta más fotones y libera más electrones, todos con la misma energía máxima.

En un átomo, los electrones tienen solo ciertos valores de energía, los **niveles**. Al pasar de un nivel $E_2$ a un nivel inferior $E_1$ el átomo emite un fotón con $hf=E_2-E_1$.

El núcleo está formado por protones y neutrones. El **número atómico** $Z$ indica el número de protones y el **número másico** $A$ indica la suma de protones y neutrones. Un núcleo inestable se transforma emitiendo radiación, y esto es **desintegración radiactiva**.

- **Alfa.** El núcleo emite un núcleo de helio formado por dos protones y dos neutrones. Por tanto, $A$ disminuye en $4$ y $Z$ en $2$. El uranio-238, con $Z=92$, se convierte en torio-234, con $Z=90$.
- **Beta menos.** Un neutrón se convierte en un protón y emite un electrón y un antineutrino, una partícula neutra de muy pequeña masa, y, por tanto, $A$ permanece sin cambios y $Z$ aumenta en $1$.
- **Gamma.** El núcleo emite un fotón de alta energía y pierde energía, mientras que $A$ y $Z$ permanecen constantes.

El **periodo de semidesintegración** o semivida es el tiempo que tarda en desintegrarse la mitad de los núcleos presentes. Después de $n$ semividas, la fracción $\left(\dfrac12\right)^n$ de los núcleos iniciales permanece: el yodo-131, con una semivida de $8$ días, se reduce después de $24$ días a $\left(\dfrac12\right)^3=\dfrac18$.
:::
