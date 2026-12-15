---
titolo: "Las leyes de la dinámica"
sommario: "Diagramas de fuerzas, leyes de Newton, sistemas de cuerpos unidos, peso aparente y resultante radial."
---

## Fuerzas y cuerpo en estudio

:::definizione{#risultante titolo="Diagrama de fuerzas"}
Una **fuerza** es la acción que un cuerpo ejerce sobre otro, por ejemplo, un empuje, una tracción o la atracción de la Tierra. Es un vector, es decir, una magnitud con módulo (la intensidad), dirección y sentido. Se mide en newtons (símbolo $\mathrm N$). Una fuerza de $1\,\mathrm N$ comunica a una masa de $1\,\mathrm{kg}$ una aceleración de $1\,\mathrm{m/s^2}$, por lo que $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$.

El **diagrama de fuerzas** de un cuerpo representa todas las fuerzas que los *demás* cuerpos ejercen sobre él. Si el cuerpo se trata como una partícula, es decir, como un punto que tiene la masa del cuerpo y cuyas dimensiones se desprecian, las flechas pueden partir de un punto común. Si también se estudia la rotación, cada flecha parte de su punto de aplicación, porque de ese punto depende el momento de la fuerza, es decir, su capacidad de hacer girar el cuerpo.

Sobre un libro apoyado en una mesa actúan dos fuerzas.
- El **peso** es la atracción gravitatoria de la Tierra sobre el libro.
- La **normal** es la fuerza que ejerce la mesa sobre el libro, perpendicular a la superficie de la mesa («normal» significa perpendicular).

La fuerza con la que el libro presiona la mesa actúa sobre esta, por lo que pertenece al diagrama de la mesa.

La **resultante** es la suma **vectorial** de las fuerzas externas que actúan sobre el cuerpo elegido. Para fuerzas que actúan sobre la misma recta se fija un sentido positivo y se suman los valores con su signo. Si se toma la derecha como sentido positivo, una fuerza de $8\,\mathrm N$ hacia la derecha y una de $3\,\mathrm N$ hacia la izquierda dan $8-3=5\,\mathrm N$, es decir, una resultante de $5\,\mathrm N$ hacia la derecha. La suma solo depende de las fuerzas, por lo que es válida sea cual sea la velocidad del libro en ese instante.

Un **sistema** es un conjunto de cuerpos que se decide estudiar de forma conjunta. Una fuerza entre dos cuerpos del sistema es **interna** y una fuerza ejercida por un cuerpo que está fuera es **externa**. Las fuerzas internas se presentan en pares de fuerzas iguales y opuestas (tercera ley), por lo que se cancelan al sumar las ecuaciones de los distintos cuerpos. La distinción depende del sistema elegido. En el caso de dos carritos unidos por un hilo, si el sistema incluye los carritos y el hilo, las fuerzas entre el hilo y los carritos son internas. En cambio, si se aísla un solo carrito, la **tensión**, es decir, la fuerza con la que tira el hilo, aparece como fuerza externa en su diagrama.

En la figura, la fuerza $F$ empuja el libro hacia la derecha sobre un plano liso, es decir, de rozamiento despreciable. Las flechas del peso $P$ y de la normal $N$ tienen la misma longitud y sentidos opuestos, por lo que ambas fuerzas se compensan y la resultante es $F$.
:::

::grafico{assi=0 uguale=1 poligoni="-0.6,-0.4 0.6,-0.4 0.6,0.4 -0.6,0.4" segmenti="-2,-0.4,2,-0.4" vettori="0,0,0,1.5,N;0,0,0,-1.5,P;0,0,1.8,0,F" xmin=-2.7 xmax=2.7 ymin=-2 ymax=2 titolo="Sobre el libro empujado hacia la derecha actúan el peso, la normal y el empuje. El plano es liso."}

:::esempio{#confine-sistema titolo="Cuando los cuerpos tienen aceleraciones distintas"}
Dos carritos de masas $m_1=2\,\mathrm{kg}$ y $m_2=4\,\mathrm{kg}$ se empujan o tiran el uno del otro sobre la misma guía, por ejemplo, mediante un muelle. En el mismo instante, sobre un mismo eje orientado hacia la derecha, se miden $a_1=+3\,\mathrm{m/s^2}$ y $a_2=-1\,\mathrm{m/s^2}$. Por tanto, el primer carrito acelera hacia la derecha y el segundo hacia la izquierda.

Para cada carrito, la segunda ley (sección «La segunda ley») establece que la resultante es la masa por la aceleración. Se suman las dos ecuaciones. La fuerza que ejerce el primer carrito sobre el segundo y la que ejerce el segundo sobre el primero son iguales y opuestas, de modo que se cancelan y solo queda la resultante de las fuerzas externas:

$$
\sum F_{\mathrm{ext},x}=m_1a_1+m_2a_2=(2\cdot3+4\cdot(-1))\,\mathrm N=+2\,\mathrm N.
$$

El símbolo $\sum$ (sigma mayúscula) se lee «suma de». El subíndice $\mathrm{ext},x$ indica que se suman las componentes de las fuerzas externas a lo largo de $x$.

La resultante externa es positiva aunque uno de los carritos acelere hacia la izquierda. El producto de la masa total por una única aceleración tiene sentido solo cuando una ligadura, como un hilo tenso, hace que las aceleraciones sean iguales. En el caso general se utiliza la aceleración del **centro de masas**, que es la media de las aceleraciones ponderada por las masas:

$$
a_{\mathrm{CM},x}=\frac{m_1a_1+m_2a_2}{m_1+m_2}=\frac{2}{6}\,\mathrm{m/s^2}.
$$

Por tanto, $\sum F_{\mathrm{ext},x}=(m_1+m_2)\,a_{\mathrm{CM},x}$. En la figura, las flechas $a_1$ y $a_2$, medidas sobre el mismo eje, tienen sentidos opuestos.
:::

::grafico{assi=0 uguale=1 linee="-3.8,0 3.8,0" poligoni="-2.2,0 -1.2,0 -1.2,0.7 -2.2,0.7;0.7,0 2.3,0 2.3,0.7 0.7,0.7" vettori="-1.7,1,-0.2,1,a₁;1.5,1,1.0,1,a₂" etichette="-1.9,0.43,2 kg;1.29,0.43,4 kg" xmin=-3.2 xmax=3.2 ymin=-0.44 ymax=1.65 titolo="Los dos carritos pueden acelerar en sentidos opuestos. Para sumar las contribuciones se utiliza el mismo eje."}

## La primera ley

:::teorema{#inerzia titolo="Principio de inercia"}
Un **sistema de referencia** es el punto de vista desde el que se miden las posiciones y las velocidades, por ejemplo, el laboratorio o la cabina de un tren. Un sistema de referencia es **inercial** si en él todo cuerpo con resultante nula mantiene constante su vector velocidad, es decir, su módulo, dirección y sentido. El **principio de inercia** afirma que, en un sistema de referencia inercial, un cuerpo con resultante nula permanece en reposo o se desplaza con movimiento rectilíneo uniforme (en línea recta y a velocidad constante). El reposo es el caso particular $v=0$.

El sistema de referencia solidario con la Tierra se trata como inercial para movimientos breves en el laboratorio, aunque la Tierra gire. En cambio, el sistema de referencia de la cabina de un tren que acelera no es inercial. Un disco apoyado en el suelo liso de la cabina, sin fuerzas horizontales, se mueve respecto a la cabina (ejemplo siguiente).

Para cambiar la velocidad se necesita una fuerza resultante. Un movimiento a velocidad constante se produce con resultante nula. En un plano horizontal ideal sin rozamiento, el peso y la normal se compensan, por lo que un disco que ya está en movimiento sigue con movimiento rectilíneo uniforme incluso después de que cese el empuje. En un experimento real, el disco frena por el rozamiento. La disminución de la rapidez indica una resultante opuesta a la velocidad. Se mide a partir de la pendiente de la gráfica velocidad-tiempo, que es la aceleración.

Recorrer una curva con rapidez constante (la **rapidez** es el módulo de la velocidad) exige una resultante distinta de cero porque cambia la dirección de la velocidad. Para decidir si un movimiento se produce con resultante nula se comprueban, por tanto, tanto el módulo como la dirección de la velocidad.
:::

:::esempio{#riferimenti titolo="Mediciones de un mismo disco desde el suelo y desde la cabina"}
Un disco está en reposo respecto al laboratorio, apoyado en el suelo horizontal y liso de una cabina. La cabina, inicialmente en reposo, arranca hacia la derecha con una aceleración $2\,\mathrm{m/s^2}$. Desde el laboratorio, la velocidad horizontal del disco es nula porque sobre el suelo liso no actúan fuerzas horizontales sobre el disco.

La posición del disco respecto a la cabina es la diferencia entre la posición del disco y la de la cabina, ambas medidas desde el laboratorio: $x_{\mathrm{rel}}=x-x_{\mathrm c}$. Del mismo modo, la velocidad respecto a la cabina es la diferencia de las velocidades. Transcurrido un tiempo $t$, la cabina tiene una velocidad $2t$ (en $\mathrm{m/s}$, con $t$ en segundos) y el disco tiene velocidad nula, por lo que

$$
v_{\mathrm{rel}}=0-2t=-2t.
$$

La gráfica de la velocidad del disco medida desde la cabina tiene, por tanto, una pendiente $-2\,\mathrm{m/s^2}$, es decir, el disco se mueve hacia atrás respecto a la cabina cada vez más deprisa. Al cabo de $3\,\mathrm s$, la velocidad vale $-2\cdot3=-6\,\mathrm{m/s}$, como indica el punto relleno de la figura. Las dos medidas no coinciden porque la cabina acelera. Si la cabina siguiera a velocidad constante, la diferencia de las velocidades sería constante y las dos aceleraciones medidas coincidirían.
:::

::grafico{linee="0,0 3,0;0,0 3,-6" punti="3,-6,pieno" etichette="1.3,0.43,tierra;1.2,-3.36,cabina" xmin=0 xmax=3.6 ymin=-7.1 ymax=1.7 nomi="t (s),vₓ (m/s)" titolo="La velocidad horizontal del disco es constante vista desde el suelo y disminuye 2 m/s cada segundo vista desde la cabina."}

## La segunda ley

:::teorema{#secondo-principio titolo="Fuerza y aceleración"}
Para un cuerpo de masa constante $m$, en un sistema de referencia inercial se cumple la segunda ley de Newton:
$$
\sum\vec F=m\vec a.
$$
A la izquierda está la resultante y a la derecha, la masa por la aceleración. En un plano se fijan dos ejes perpendiculares $x$ y $y$ y se escribe la igualdad para cada componente, es decir, para la proyección con signo de cada vector sobre el eje: $\sum F_x=ma_x$ y $\sum F_y=ma_y$. La masa es positiva, así que la aceleración y la resultante tienen la misma dirección y el mismo sentido. Una resultante opuesta al movimiento reduce al principio la rapidez. Si la fuerza sigue actuando después de que la velocidad se anule, el cuerpo vuelve a ponerse en movimiento en sentido opuesto.

Para $m=4\,\mathrm{kg}$ y una resultante $(12,-16)\,\mathrm{N}$, es decir, $12\,\mathrm N$ a lo largo de $x$ y $-16\,\mathrm N$ a lo largo de $y$, se divide cada componente por la masa:
$$
a_x=\frac{12}{4}\,\mathrm{m/s^2}=3\,\mathrm{m/s^2},\qquad a_y=\frac{-16}{4}\,\mathrm{m/s^2}=-4\,\mathrm{m/s^2}.
$$
Por tanto, $\vec a=(3,-4)\,\mathrm{m/s^2}$. Por el teorema de Pitágoras, el módulo es $\sqrt{3^2+(-4)^2}\,\mathrm{m/s^2}=\sqrt{25}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. Si se duplica la masa sin cambiar las fuerzas, ambas componentes se reducen a la mitad y el sentido sigue siendo el mismo. En cambio, si se invierte solo una componente de la fuerza, también se invierte la componente correspondiente de la aceleración.

Cerca de la superficie terrestre, el peso es $\vec P=m\vec g$, donde $\vec g$ es la aceleración de la gravedad, dirigida hacia abajo y de módulo $g=9{,}81\,\mathrm{m/s^2}$ (en los ejercicios suele tomarse $10\,\mathrm{m/s^2}$). Por tanto, un objeto de masa $2\,\mathrm{kg}$ tiene un peso de módulo $2\cdot9{,}81\,\mathrm N=19{,}62\,\mathrm N$. La masa mide la inercia del cuerpo, es decir, la dificultad de cambiar su velocidad, y no depende del lugar. El peso, en cambio, depende de $g$. En un lugar con una gravedad distinta, la masa y la aceleración producida por la misma resultante siguen siendo las mismas, mientras que el peso cambia. Una balanza de muelle (dinamómetro) mide la fuerza de contacto que ejerce sobre el cuerpo. Su lectura coincide con el peso cuando solo actúan el peso y la normal y el movimiento vertical tiene aceleración nula.

En la gráfica de la fuerza $F$ en función de la aceleración $a$, la recta pasa por el origen y su pendiente es la masa. Para una aceleración de $3\,\mathrm{m/s^2}$ se necesitan $4\cdot3=12\,\mathrm N$ para $4\,\mathrm{kg}$ y $8\cdot3=24\,\mathrm N$ para $8\,\mathrm{kg}$.
:::

::grafico{f="4*x;8*x" punti="3,12,pieno;3,24,pieno" etichette="3.42,11.6,4 kg;3.2,26.8,8 kg" xmin=0 xmax=5 ymin=0 ymax=38 nomi="a (m/s²),F (N)" titolo="Para una misma aceleración, la fuerza necesaria aumenta con la masa"}

:::esempio{#proiezioni-rampa titolo="Análisis de una rampa con ejes adaptados a la ligadura"}
Una rampa lisa está inclinada $30^\circ$ respecto a la horizontal. Un bloque que pesa $50\,\mathrm N$ permanece en reposo sobre ella, sujeto por un hilo paralelo al plano. Se eligen un eje a lo largo del plano y otro perpendicular a él porque, con estos ejes, la tensión y la normal tienen una sola componente cada una. El peso, que es vertical, se descompone en dos partes. Si $\alpha$ (alfa) es el ángulo de la rampa, la componente paralela al plano tiene módulo $P\sin\alpha$ y la perpendicular tiene módulo $P\cos\alpha$. En un triángulo rectángulo, el seno es la razón entre el cateto opuesto y la hipotenusa, y el coseno es la razón entre el cateto adyacente y la hipotenusa.

A lo largo del plano, con sentido positivo hacia arriba, la componente del peso es $-50\sin30^\circ=-50\cdot\dfrac12=-25\,\mathrm N$. El bloque está en reposo, por lo que la suma a lo largo del plano es cero y el hilo ejerce una fuerza $T=25\,\mathrm N$. En la dirección perpendicular al plano, la aceleración es nula, así que la normal equilibra la otra componente: $N=50\cos30^\circ=50\cdot\dfrac{\sqrt3}{2}\simeq43{,}3\,\mathrm N$. En la figura, los dos catetos de trazo discontinuo representan las componentes del peso. El paralelo a la rampa mide lo mismo que la flecha de $T$ y el perpendicular, lo mismo que la flecha de $N$.

La normal se determina a partir de la proyección de todas las demás fuerzas sobre el eje perpendicular. En un plano horizontal coincide en módulo con el peso si ninguna otra fuerza tiene componente vertical. Incluso en un plano horizontal, una tracción oblicua hacia arriba con componente vertical $F_y$ reduce la normal a $N=P-F_y$ y, por tanto, reduce el límite del rozamiento estático.
:::

::grafico{assi=0 uguale=1 linee="-2.5,-1.943376 2.5,0.943376" vettori="0,0,0,-2,P;0,0,0.866025,0.5,T;0,0,-0.866025,1.5,N" segmenti="0,-2,-0.866025,-0.5;0,0,-0.866025,-0.5" punti="0,0,pieno" xmin=-2.7 xmax=2.7 ymin=-2.5 ymax=1.97 titolo="El cateto de trazo discontinuo paralelo a la rampa tiene la misma longitud que la flecha de T."}

:::osservazione{#attrito titolo="El umbral del rozamiento estático depende de la normal"}
El **rozamiento** es la fuerza paralela a la superficie que esta ejerce sobre un cuerpo en contacto con ella. Es **estático** si el cuerpo no se desliza y **dinámico** si se desliza. Los coeficientes $\mu_{\mathrm s}$ y $\mu_{\mathrm d}$ ($\mu$ se lee «mu») son números sin unidad de medida que dependen de las dos superficies.

El rozamiento estático toma el valor necesario para que el cuerpo no se deslice, hasta un valor máximo. Por tanto, se calcula imponiendo que no haya deslizamiento. Si el plano está fijo y el bloque se encuentra inicialmente en reposo, se impone una aceleración nula a lo largo del plano. El valor así obtenido es posible si $|F_{\mathrm s}|\leq\mu_{\mathrm s}N$, donde $|F_{\mathrm s}|$ es el módulo del rozamiento y $\mu_{\mathrm s}N$ es el límite del rozamiento estático. Cuando el valor necesario supera el límite, el bloque se desliza y se aplica el modelo de deslizamiento. El rozamiento tiene módulo $|F_{\mathrm d}|=\mu_{\mathrm d}N$ y sentido opuesto a la velocidad relativa entre las superficies.

Para $m=4\,\mathrm{kg}$ en un plano horizontal, con $g=10\,\mathrm{m/s^2}$, $\mu_{\mathrm s}=0{,}50$ y $\mu_{\mathrm d}=0{,}30$, la normal es $N=mg=40\,\mathrm N$. El límite del rozamiento estático vale, por tanto, $0{,}50\cdot40\,\mathrm N=20\,\mathrm N$ y, durante el deslizamiento, el módulo del rozamiento vale $0{,}30\cdot40\,\mathrm N=12\,\mathrm N$. Se representa con $F$ el módulo del empuje horizontal hacia la derecha.

| Estado del bloque | Fuerza aplicada | Resultado |
| --- | --- | --- |
| Inicialmente en reposo | $0\leq F\leq20\,\mathrm N$ | Reposo, rozamiento de módulo $F$ |
| Inicialmente en reposo | $F>20\,\mathrm N$ | Empieza a deslizarse hacia la derecha |
| Se desliza hacia la derecha | $F>12\,\mathrm N$ | La rapidez aumenta |
| Se desliza hacia la derecha | $F=12\,\mathrm N$ | La rapidez permanece constante |
| Se desliza hacia la derecha | $0\leq F<12\,\mathrm N$ | Frena hasta detenerse si el empuje se mantiene constante |

Por tanto, un empuje de $16\,\mathrm N$ puede mantener el bloque en reposo o hacer que aumente su rapidez, según el estado inicial. En el segundo caso, la resultante es $16-12=4\,\mathrm N$ y
$$
a_x=\frac{16-12}{4}\,\mathrm{m/s^2}=1\,\mathrm{m/s^2}.
$$
Si se retira el empuje durante el deslizamiento, el bloque frena. Cuando se detiene, antes de continuar el cálculo se vuelve a comprobar con el límite del rozamiento estático si permanece en reposo. En la figura, el segmento oblicuo representa el rozamiento en reposo, igual al empuje hasta $20\,\mathrm N$. El segmento horizontal representa el rozamiento durante el deslizamiento, constante e igual a $12\,\mathrm N$.
:::

::grafico{curve="t,t,0,20;t,12,0,31" segmenti="20,0,20,20" punti="20,20,pieno;16,16,pieno;16,12,pieno" etichette="11.8,17.4,reposo;24,12.9,deslizamiento" xmin=0 xmax=31 ymin=0 ymax=25 nomi="F (N),|rozamiento| (N)" titolo="Para F = 16 N, el módulo del rozamiento vale 16 N si el bloque está en reposo y 12 N si se está deslizando."}

:::esempio{#attrito-su-carrello titolo="Rozamiento estático con aceleración distinta de cero"}
Un paquete de $5\,\mathrm{kg}$ está apoyado en la plataforma horizontal de carga de un carrito que acelera hacia la derecha a $2\,\mathrm{m/s^2}$. Si no se desliza, el paquete tiene respecto al suelo del laboratorio la misma aceleración que el carrito. La única fuerza horizontal que actúa sobre él es el rozamiento estático, que debe valer, por tanto, $5\cdot2=10\,\mathrm N$ hacia la derecha.

Con $\mu_{\mathrm s}=0{,}30$ y $g=10\,\mathrm{m/s^2}$, el límite es $0{,}30\cdot5\cdot10\,\mathrm N=15\,\mathrm N$. Como $10\,\mathrm N\leq15\,\mathrm N$, el paquete permanece en reposo sobre la plataforma. La aceleración máxima que el rozamiento puede comunicar al paquete es $\dfrac{15}{5}\,\mathrm{m/s^2}=3\,\mathrm{m/s^2}$. Si el carrito acelerase por encima de $3\,\mathrm{m/s^2}$, el rozamiento disponible no bastaría para que el paquete acelerase junto con él. El paquete empezaría a deslizarse hacia atrás respecto a la plataforma. Respecto al laboratorio, seguiría acelerando hacia la derecha porque el rozamiento dinámico sobre el paquete seguiría apuntando hacia la derecha.
:::

## La tercera ley

:::teorema{#azione-reazione titolo="Fuerzas entre dos cuerpos"}
Si $A$ ejerce sobre $B$ la fuerza $\vec F_{A\to B}$ (el subíndice se lee «de $A$ sobre $B$»), entonces $B$ ejerce sobre $A$ la fuerza $\vec F_{B\to A}=-\vec F_{A\to B}$. Las dos acciones son simultáneas, tienen el mismo módulo y sentidos opuestos, y aparecen en los diagramas de cuerpos distintos, una en el de $B$ y la otra en el de $A$. Para establecer si dos fuerzas forman un par de acción y reacción, además de comparar su módulo y su sentido, se identifican los dos cuerpos que interactúan.

Sobre el libro en reposo, el peso y la normal pueden ser iguales y opuestos, pero ambos actúan sobre el libro, así que no forman un par de la tercera ley. La reacción al peso del libro es la atracción gravitatoria del libro sobre la Tierra. La reacción a la normal es la fuerza con la que el libro presiona la mesa.

Cuando chocan un camión y un coche, las fuerzas de contacto tienen el mismo módulo. Si esas fuerzas son mucho mayores que las demás y, por tanto, constituyen casi toda la resultante sobre cada vehículo, la aceleración de cada uno es la fuerza dividida por su masa. El camión tiene mayor masa, por lo que experimenta una aceleración de menor módulo. Así pues, fuerzas recíprocas de igual módulo producen aceleraciones muy distintas.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.5 -1,-0.5 -1,0.5 -2,0.5;1,-0.5 2,-0.5 2,0.5 1,0.5" vettori="-1.5,0,-0.2,0,F_BA;1.5,0,0.2,0,F_AB" etichette="-1.63,-0.27,A;1.35,-0.27,B" xmin=-2.5 xmax=2.5 ymin=-1 ymax=1 titolo="F_BA es la fuerza de B sobre A. F_AB es la fuerza de A sobre B."}

## Cuerpos unidos

:::osservazione{#sistemi-collegati titolo="Tensión y aceleración común"}
Un hilo **ideal** tiene masa despreciable y es **inextensible**, es decir, su longitud no cambia. Por tanto, mientras esté tenso, si un extremo se desplaza $1\,\mathrm{cm}$, el otro también se desplaza $1\,\mathrm{cm}$. En dos carritos situados sobre la misma guía, esta ligadura hace que tengan la misma aceleración. Una **polea** es una rueda por la que pasa el hilo y en la que cambia de dirección. Si los extremos se mueven a distintos lados de una polea, uno puede subir mientras el otro baja, por lo que los sentidos del movimiento pueden ser opuestos. La tensión tiene el mismo módulo en los dos tramos si el hilo y la polea tienen masa despreciable y la polea gira sin rozamiento.

Sobre un plano horizontal liso, una fuerza $F$ arrastra el carrito $m_1$, unido mediante un hilo al carrito $m_2$.
- En el sistema de los dos carritos, la tensión es interna, por lo que $F=(m_1+m_2)a$ y $a=\dfrac{F}{m_1+m_2}$.
- Al aislar el segundo carrito del primero, la única fuerza horizontal que actúa sobre él es $T$, de modo que $T=m_2a$.

Con $m_1=2\,\mathrm{kg}$, $m_2=3\,\mathrm{kg}$ y $F=10\,\mathrm{N}$ se obtienen $a=\dfrac{10}{2+3}\,\mathrm{m/s^2}=2\,\mathrm{m/s^2}$ y $T=3\cdot2\,\mathrm N=6\,\mathrm N$. Sobre la masa de la que se tira actúan $F$ hacia delante y $T$ hacia atrás, es decir, una resultante de $10-6=4\,\mathrm N$ que, sobre $2\,\mathrm{kg}$, produce la misma aceleración. Si se coloca el segundo carrito delante y se tira de él con $F$, la aceleración común sigue siendo la misma, pero la tensión arrastra al otro carrito y vale $T=m_1a=4\,\mathrm N$.

Una **máquina de Atwood** está formada por dos masas suspendidas de los extremos de un hilo que pasa por una polea. Con $m_2>m_1$, la masa más pesada baja y la más ligera sube. Para cada masa se elige como positivo el sentido en que se mueve, es decir, hacia abajo para la más pesada y hacia arriba para la más ligera. Así las dos aceleraciones tienen el mismo valor $a$. Sobre cada masa actúan el peso hacia abajo y la tensión hacia arriba, por lo que las ecuaciones son
$$
m_2g-T=m_2a,\qquad T-m_1g=m_1a.
$$
Al sumarlas, $T$ se cancela y queda $(m_2-m_1)g=(m_1+m_2)a$, es decir, $a=g\dfrac{m_2-m_1}{m_1+m_2}$. Como $m_2-m_1$ es menor que $m_1+m_2$, la aceleración es menor que $g$. La tensión se obtiene de una de las dos ecuaciones: $T=m_1(g+a)$ es mayor que el peso de la masa que sube y $T=m_2(g-a)$ es menor que el peso de la masa que baja. Si se obtiene lo contrario, hay que revisar el signo de $a$ en el diagrama individual.
:::

::grafico{assi=0 uguale=1 poligoni="-1.8,0 -0.8,0 -0.8,0.8 -1.8,0.8;0.8,0 1.8,0 1.8,0.8 0.8,0.8" segmenti="-2.5,0,3.4,0;-0.8,0.4,0.8,0.4" vettori="1.8,0.4,3.0,0.4,F" etichette="-1.3,0.5,m_2;1.3,0.5,m_1" xmin=-2.6 xmax=3.4 ymin=-0.5 ymax=1.3 titolo="La tensión del hilo de unión es interna al sistema de los dos carritos"}

:::osservazione{#massa-carrucola titolo="Cuando las tensiones de los dos tramos son distintas"}
Si la polea tiene masa, para cambiar su velocidad angular (la rapidez con la que gira) hace falta un momento de fuerza. El momento de inercia $I$ mide cuánto se opone la polea a una variación de la rotación, al igual que la masa se opone a una variación de la velocidad. Con un radio $R$ y un eje sin rozamiento, las tensiones $T_1$ y $T_2$ de los dos tramos producen el momento $(T_2-T_1)R$, que cumple $(T_2-T_1)R=I\alpha$, donde $\alpha$ es la aceleración angular. Si el hilo no se desliza sobre la polea, el borde se mueve como el hilo, por lo que $\alpha=\dfrac{a}{R}$ y $T_2-T_1=\dfrac{I}{R^2}\,a$. Las ecuaciones de las masas pasan a ser $m_2g-T_2=m_2a$ y $T_1-m_1g=m_1a$. Al sumarlas y sustituir la diferencia de tensiones se obtiene

$$
(m_2-m_1)g=\left(m_1+m_2+\frac{I}{R^2}\right)a.
$$

El término $\dfrac{I}{R^2}$ se mide en $\mathrm{kg\cdot m^2/m^2}=\mathrm{kg}$, es decir, tiene unidades de masa. Para los mismos pesos, aumenta la magnitud que se opone a la variación del movimiento, por lo que la aceleración disminuye. Con $I=0$ se recupera el modelo ideal y las dos tensiones coinciden.
:::

:::osservazione{#contatto-unilaterale titolo="Comprobar que la ligadura puede ejercer la fuerza"}
Dos bloques $A$ y $B$ están en contacto sobre una guía lisa, con $A$ a la izquierda. Un contacto simple solo puede empujar, es decir, ejercer una compresión. Por tanto, un empuje hacia la derecha aplicado a $A$ puede acelerar ambos bloques, porque la compresión ejercida por $A$ empuja a $B$ hacia la derecha (figura superior). Si el mismo empuje se aplica solo a $B$, se comprueba la hipótesis de aceleración común en el bloque $A$. Para acelerar a $A$ hacia la derecha haría falta que $B$ tirase de él. Sin pegamento ni enganche, el contacto no puede ejercer tracción, por lo que los bloques se separan, la fuerza de contacto se anula y $B$ se aleja de $A$ con una aceleración $\dfrac{F}{m_B}$ (figura inferior).

En cambio, un hilo tenso solo puede tirar, es decir, transmite tracción. Si la tensión calculada suponiendo fija la longitud del hilo tiene signo negativo, el hilo tendría que empujar. En ese caso, el hilo se afloja, la tensión es cero y las aceleraciones de los dos cuerpos se vuelven a calcular por separado.
:::

::grafico{assi=0 uguale=1 linee="-2.9,0 2.9,0;-2.9,1.8 2.9,1.8" poligoni="-0.9,0 0,0 0,0.65 -0.9,0.65;0.36,0 1.26,0 1.26,0.65 0.36,0.65;-0.9,1.8 0,1.8 0,2.45 -0.9,2.45;0,1.8 0.9,1.8 0.9,2.45 0,2.45" vettori="-2.3,2.125,-0.9,2.125,F;1.26,0.325,2.55,0.325,F" etichette="-0.55,2.24,A;0.38,2.24,B;-0.55,0.44,A;0.74,0.44,B" xmin=-3.1 xmax=3.1 ymin=-0.35 ymax=2.8 titolo="Arriba, el empuje sobre A se transmite a B por compresión. Abajo, B se aleja de A."}

## Aplicaciones al movimiento vertical y circular

:::teorema{#dinamica-circolare titolo="Peso aparente y fuerza radial"}
Una persona está sobre una báscula dentro de un ascensor. Mientras permanezca en contacto con la báscula, las fuerzas verticales que actúan sobre ella son el peso $mg$ hacia abajo y la normal $N$ hacia arriba. La báscula indica $N$, que también recibe el nombre de **peso aparente**. Con sentido positivo hacia arriba, la segunda ley da $N-mg=ma$, por lo que $N=m(g+a)$.
- Si el ascensor sube frenando, la velocidad apunta hacia arriba y su módulo disminuye, por lo que la aceleración apunta hacia abajo, $a<0$, y la lectura es inferior al peso.
- Si el ascensor baja frenando, $a>0$ y la lectura es superior al peso.
- Si el ascensor sube o baja a velocidad constante, $a=0$ y la lectura es igual al peso.

Lo que importa, por tanto, es el sentido de la aceleración, que puede ser distinto del de la velocidad.

Para $m=60\,\mathrm{kg}$, $g=10\,\mathrm{m/s^2}$ y una aceleración hacia abajo de $2\,\mathrm{m/s^2}$, es decir, $a=-2\,\mathrm{m/s^2}$, la normal mide $60\cdot(10-2)\,\mathrm N=480\,\mathrm N$, mientras que el peso sigue siendo $60\cdot10\,\mathrm N=600\,\mathrm N$. En caída libre solo actúa el peso, por lo que $a=-g$ y $N=m(g-g)=0$. El suelo solo puede empujar, así que el modelo de contacto no admite una normal negativa. Si la ecuación la exigiera, la persona habría perdido el contacto y habría que cambiar el modelo. En la figura, la recta $N=60\,(10+a)$ pasa por $480\,\mathrm N$ para $a=-2\,\mathrm{m/s^2}$, por $600\,\mathrm N$ para $a=0$ y se anula para $a=-10\,\mathrm{m/s^2}$.

En el movimiento circular con velocidad distinta de cero, la componente radial de la resultante, es decir, la que va a lo largo del radio hacia el centro, tiene módulo $\dfrac{mv^2}{r}$. Es la masa por la **aceleración centrípeta** $\dfrac{v^2}{r}$ del movimiento circular. Con la velocidad angular $\omega$ (omega, medida en radianes por segundo, $\mathrm{rad/s}$) se cumple $v=\omega r$, de modo que la aceleración centrípeta también se escribe $\omega^2r$. La componente radial es la suma de las componentes de las fuerzas reales a lo largo del radio, por lo que primero se dibujan las fuerzas que actúan y después se proyectan sobre el radio. Si la rapidez cambia, la resultante tiene también una componente tangente a la trayectoria y su módulo supera al de la componente radial.

En un coche que recorre una curva horizontal sin derrapar, la fuerza hacia el centro puede proceder del rozamiento estático de los neumáticos. En una curva vertical, el peso y la normal pueden contribuir con signos distintos si se toma como positivo el sentido hacia el centro.
- En el fondo de una hondonada, el centro está arriba, por lo que $N-mg=\dfrac{mv^2}{r}$.
- En la cima de una colina análoga, el centro está abajo, por lo que $mg-N=\dfrac{mv^2}{r}$ mientras se mantenga el contacto.
:::

::grafico{f="60*(10+x)" punti="-10,0,pieno;-2,480,pieno;0,600,pieno" xmin=-10 xmax=4 ymin=0 ymax=860 nomi="a (m/s²),N (N)" titolo="La báscula indica 480 N cuando la aceleración es de −2 m/s²"}

:::esempio{#soglia-curva titolo="La velocidad compatible con el contacto"}
Con $m=3\,\mathrm{kg}$, $r=4\,\mathrm m$, $v=4\,\mathrm{m/s}$ y $g=10\,\mathrm{m/s^2}$, la componente radial necesaria vale $\dfrac{mv^2}{r}=\dfrac{3\cdot4^2}{4}\,\mathrm N=12\,\mathrm N$ y el peso vale $30\,\mathrm N$. En la hondonada, $N$ supera al peso en $12\,\mathrm N$ y vale $30+12=42\,\mathrm N$. En la cima, $N$ es inferior al peso en $12\,\mathrm N$ y vale $30-12=18\,\mathrm N$. En la figura, el peso es igual en los dos puntos y la flecha de la normal es más larga en la hondonada.

Al aumentar la rapidez, la normal $N=mg-\dfrac{mv^2}{r}$ en la cima disminuye. Se anula cuando $mg=\dfrac{mv^2}{r}$, es decir, tras simplificar la masa, para $v=\sqrt{gr}$. En este caso, $\sqrt{10\cdot4}\,\mathrm{m/s}\simeq6{,}3\,\mathrm{m/s}$. A velocidades más altas, seguir la trayectoria de la carretera exigiría una normal dirigida hacia abajo, imposible para un simple apoyo, por lo que el cuerpo se separa de la superficie. En una pista horizontal, en cambio, se comprueba el rozamiento disponible, cuyo valor máximo es $\mu_{\mathrm s}mg$. La condición $\dfrac{mv^2}{r}\leq\mu_{\mathrm s}mg$ da, por tanto, $v\leq\sqrt{\mu_{\mathrm s}gr}$.
:::

::grafico{assi=0 uguale=1 curve="-2.4+t,-0.18+0.275*t^2,-1.6,1.6;2.4+t,-0.18-0.275*t^2,-1.6,1.6" vettori="-2.4,0,-2.4,1.68,N;-2.4,0,-2.4,-1.2,P;2.4,0,2.4,0.72,N;2.4,0,2.4,-1.2,P" punti="-2.4,0,pieno;2.4,0,pieno" etichette="-3.6,-1.6,depresión;2.65,-1.6,cima" xmin=-4.3 xmax=4.3 ymin=-1.93 ymax=2.08 titolo="El peso es igual en los dos puntos y las normales son distintas. El centro está arriba en la hondonada y abajo en la cima."}
