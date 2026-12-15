---
titolo: "Equilibrio de una partícula"
sommario: "Diagramas de cuerpo libre, balance de componentes, planos inclinados, rozamiento y ligaduras."
---

## Condiciones de equilibrio

:::teorema{#condizioni titolo="Resultante nula"}
Una **fuerza** es un empuje o una tracción que un cuerpo ejerce sobre otro. Su unidad de medida es el **newton**, de símbolo $\mathrm N$. Un objeto de $100$ gramos de masa pesa aproximadamente $1\,\mathrm N$.

Una **partícula** o punto material es un cuerpo que se trata como si fuera un único punto. Este modelo es adecuado cuando la forma y las rotaciones del cuerpo no influyen en la respuesta a la pregunta. En el caso de una anilla de la que tiran tres cuerdas solo interesa saber si se desplaza, por lo que la anilla se trata como un punto.

Una partícula está en **equilibrio estático** si permanece en reposo respecto a un **sistema de referencia inercial**, es decir, un sistema de observación en el que un cuerpo sobre el que no actúan fuerzas permanece en reposo o se mueve a velocidad constante. En este capítulo, la referencia es el suelo del aula, que se considera inercial.

La **resultante** es la suma vectorial de todas las fuerzas externas, es decir, de las fuerzas que los demás cuerpos ejercen sobre la partícula. Se representa por $\vec R$, donde la flecha indica un vector, es decir, una magnitud con un módulo (en este caso la intensidad de la fuerza, en newtons), una dirección y un sentido. La condición de equilibrio es que la resultante sea el **vector nulo** $\vec 0$, es decir, el vector de módulo cero.

Para calcular la resultante se fijan dos ejes perpendiculares, $x$ y $y$, cada uno con un sentido positivo. La **componente** de una fuerza a lo largo de un eje es la parte de la fuerza que actúa a lo largo de ese eje. Tiene signo $+$ si coincide con el sentido positivo y signo $-$ si tiene el sentido opuesto. Con el eje $x$ positivo hacia la derecha, una fuerza de $6\,\mathrm N$ hacia la izquierda tiene componente $F_x=-6\,\mathrm N$. En el plano, la condición $\vec R=\vec 0$ equivale a dos ecuaciones independientes que deben cumplirse a la vez.
$$
\begin{cases}
R_x=\sum F_x=0,\\
R_y=\sum F_y=0.
\end{cases}
$$
El símbolo $\sum$ es la letra griega sigma mayúscula y se lee «suma de». La expresión $\sum F_x$ indica la suma de las componentes de todas las fuerzas a lo largo de $x$, cada una con su signo, y $R_x$ es la componente de la resultante a lo largo de $x$.

Si la partícula ya está en reposo y la resultante se mantiene nula, la partícula permanece en reposo. Si ya está en movimiento, una resultante nula mantiene su velocidad.
:::

:::esempio{titolo="Equilibrio de una anilla a lo largo de una guía"}
Una anilla está ensartada en una guía horizontal, es decir, en una varilla por la que se desliza. Dos cuerdas tiran de ella a lo largo de la guía. La primera ejerce una fuerza de $11\,\mathrm N$ hacia la derecha y la segunda, una fuerza de $6\,\mathrm N$ hacia la izquierda. Se elige el sentido positivo hacia la derecha, por lo que la primera fuerza tiene componente $+11\,\mathrm N$ y la segunda, $-6\,\mathrm N$. Su suma es
$$
R_x=11\,\mathrm N-6\,\mathrm N=5\,\mathrm N.
$$
Una tercera cuerda hace que la suma sea cero si su componente $F_{3x}$ cumple $5\,\mathrm N+F_{3x}=0$, es decir, $F_{3x}=-5\,\mathrm N$. Por tanto, la tercera cuerda ejerce $5\,\mathrm N$ hacia la izquierda.

Todas las fuerzas consideradas actúan a lo largo de la guía horizontal, por lo que ninguna tiene componente vertical y la ecuación $R_y=0$ ya se cumple.
:::

:::osservazione{titolo="Un balance nulo puede mantener distintas velocidades"}
Un carrito se encuentra sobre una guía horizontal sin **rozamiento**, es decir, sin la fuerza de contacto que se opone al deslizamiento. Sobre el carrito actúan una fuerza de $6\,\mathrm N$ hacia la derecha y otra de $6\,\mathrm N$ hacia la izquierda, por lo que $R_x=6\,\mathrm N-6\,\mathrm N=0$. En la dirección vertical, el peso queda compensado por la reacción de la guía, es decir, por la fuerza con la que la guía sostiene el carrito. Por tanto, la resultante es nula.

Si el carrito parte del reposo, permanece en la posición inicial. Si, en cambio, pasa por ese punto con una velocidad de $2\,\mathrm{m/s}$ hacia la derecha, conserva esa velocidad mientras el balance de fuerzas siga siendo el mismo. Por tanto, en los $3\,\mathrm s$ siguientes recorre
$$
2\,\mathrm{m/s}\cdot3\,\mathrm s=6\,\mathrm m.
$$
La condición $\vec R=\vec 0$ establece que la velocidad se conserva. Para concluir que el carrito permanece en reposo también hay que saber que su velocidad inicial es cero.

::grafico{f="2*x;0" nomi="t (s),x (m)" punti="3,6,pieno,A;3,0,pieno,B" legenda="\text{carrito en movimiento};\text{carrito en reposo}" xmin=0 xmax=4 ymin=-1 ymax=9 titolo="Con el mismo balance de fuerzas, la pendiente depende de la velocidad inicial."}
:::

## Representación y proyección de las fuerzas

:::osservazione{#componenti titolo="Un cuerpo cada vez"}
El **diagrama de cuerpo libre** es el dibujo de un solo cuerpo, aislado de los demás, con una flecha por cada fuerza externa que actúa sobre él. Para un gancho colgado de una cuerda hay dos flechas. La primera es el **peso**, es decir, la fuerza con la que la Tierra atrae al gancho, vertical y dirigida hacia abajo. La segunda es la **tensión**, es decir, la fuerza con la que la cuerda tensa tira del gancho. La fuerza que el gancho ejerce sobre la cuerda actúa sobre esta, por lo que pertenece al diagrama de la cuerda.

Una vez elegidos los ejes, se descompone cada fuerza, es decir, se calculan sus dos componentes. La componente a lo largo de un eje también se llama **proyección** y tiene signo positivo si su sentido coincide con el sentido positivo del eje. La expresión $\vec R=(6;8)\,\mathrm N$ indica $R_x=6\,\mathrm N$ y $R_y=8\,\mathrm N$.

La fuerza que equilibra un conjunto de fuerzas se llama **equilibrante** y es la opuesta a su resultante, es decir, tiene las mismas componentes con el signo cambiado. Para $\vec R=(6;8)\,\mathrm N$, la equilibrante es $\vec F=(-6;-8)\,\mathrm N$. Las dos componentes son los catetos de un triángulo rectángulo y la flecha de la fuerza es la hipotenusa. Por el teorema de Pitágoras, el módulo es
$$
F=\sqrt{6^2+8^2}\,\mathrm N=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
El resultado se comprueba sustituyendo ambas componentes en la suma, que da $6\,\mathrm N-6\,\mathrm N=0$ a lo largo de $x$ y $8\,\mathrm N-8\,\mathrm N=0$ a lo largo de $y$.
:::

::grafico{assi=0 uguale=1 vettori="0,0,6,0,6 N;0,0,0,8,8 N;0,0,-6,-8" punti="0,0,pieno,O" etichette="-2.1,-5,F" xmin=-8 xmax=8 ymin=-10 ymax=10 titolo="Equilibrante F de la anilla O. Las componentes de la flecha oblicua son opuestas a las dos fuerzas dadas"}

:::esempio{titolo="Un tirante de dirección dada"}
La resultante de las fuerzas que ya actúan sobre una anilla es $\vec R=(16;-18)\,\mathrm N$, es decir, $16\,\mathrm N$ hacia la derecha y $18\,\mathrm N$ hacia abajo. Se añade una cuerda orientada hacia la izquierda y hacia arriba, que asciende $3$ unidades por cada $4$ unidades de desplazamiento horizontal.

Un tramo de cuerda que avanza $4$ en horizontal y sube $3$ mide $\sqrt{4^2+3^2}=\sqrt{25}=5$, por el teorema de Pitágoras. La tensión $T$ tiene la dirección de la cuerda, por lo que sus componentes guardan con $T$ la misma proporción que los lados $4$ y $3$ con la longitud $5$. Los módulos de las componentes son $\dfrac45 T$ en horizontal y $\dfrac35 T$ en vertical.

El balance horizontal, con el sentido positivo hacia la derecha, es
$$
16\,\mathrm N-\frac45T=0
\quad\Longrightarrow\quad
T=16\,\mathrm N\cdot\frac54=20\,\mathrm N.
$$
La flecha $\Longrightarrow$ se lee «por tanto». Con esa tensión, la componente vertical de la fuerza de la cuerda es de $\dfrac35\cdot20\,\mathrm N=12\,\mathrm N$ hacia arriba, mientras que el equilibrio requiere $18\,\mathrm N$ hacia arriba. Faltan $18\,\mathrm N-12\,\mathrm N=6\,\mathrm N$. Por eso se añade un **tirante**, es decir, una segunda cuerda que trabaja a tracción, vertical y con una fuerza de $6\,\mathrm N$ hacia arriba. La suma de todas las fuerzas es
$$
\left(16-16;\,-18+12+6\right)\,\mathrm N=(0;0)\,\mathrm N,
$$
por lo que la anilla está en equilibrio.

En el dibujo, las fuerzas se disponen **punta con cola**, es decir, cada flecha parte de la punta de la anterior. La resultante es nula cuando las flechas forman un polígono cerrado. Desde el origen se traza la resultante dada. La tensión oblicua $T$, de componentes $(-16;12)\,\mathrm N$, lleva de nuevo el trazado al eje vertical, a la altura $-6\,\mathrm N$. El tirante vertical $T_v$ cierra el recorrido en el origen. Si se retira ese tirante, el polígono queda abierto en una distancia de $6\,\mathrm N$ y la resultante apunta hacia abajo.

::grafico{uguale=1 nomi="Fₓ (N),Fᵧ (N)" vettori="0,0,16,-18,R;16,-18,0,-6,T;0,-6,0,0,Tᵥ" punti="16,-18,pieno;0,-6,pieno" xmin=-6 xmax=20 ymin=-21 ymax=7 titolo="Para cerrar el polígono de fuerzas se necesita el tramo vertical de 6 N."}
:::

## Cuerdas verticales

::::teorema{#corde titolo="Reparto de una carga"}
Una **cuerda ideal** es una cuerda de masa despreciable que no se alarga. Cuando está tensa, tira del cuerpo al que está atada en su propia dirección, hacia el punto de suspensión. El módulo de esta fuerza es la tensión $T$.

Si un cuerpo en reposo de peso $P$ está sostenido por una sola cuerda vertical, la tensión es $T=P$. Con dos cuerdas verticales que lo sostienen desde arriba se tiene $T_1+T_2=P$, donde $T_1$ y $T_2$ son las tensiones de las dos cuerdas.

Cuando el enunciado da la masa $m$ en kilogramos ($\mathrm{kg}$), el peso se calcula mediante $P=mg$. El número $g$ es el peso de un kilogramo y se mide en newtons por kilogramo ($\mathrm{N/kg}$). En la Tierra vale aproximadamente $9{,}8\,\mathrm{N/kg}$, valor que en muchos ejercicios se redondea a $10\,\mathrm{N/kg}$. Con este valor, un cuerpo de masa $9\,\mathrm{kg}$ pesa $9\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=90\,\mathrm N$.

:::dimostrazione
Se elige como positivo el sentido vertical hacia arriba. Las tensiones tienen entonces componentes $+T_1$ y $+T_2$ y el peso tiene componente $-P$. La condición de equilibrio $R_y=0$ se convierte en $T_1+T_2-P=0$, es decir, $T_1+T_2=P$. Con una sola cuerda, la misma ecuación es $T-P=0$, es decir, $T=P$.
:::
::::

:::esempio{titolo="De la suma a la tensión de cada cuerda"}
Dos cuerdas verticales sostienen una anilla de peso $84\,\mathrm N$. La tensión medida en la primera cuerda es $30\,\mathrm N$. De la relación $T_1+T_2=P$ se obtiene la segunda.
$$
T_2=P-T_1=84\,\mathrm N-30\,\mathrm N=54\,\mathrm N.
$$
Si solo se conociera el peso, la relación admitiría varios pares de soluciones, como $40\,\mathrm N$ y $44\,\mathrm N$. El valor de $\dfrac{84}{2}\,\mathrm N=42\,\mathrm N$ para cada cuerda se obtiene añadiendo la hipótesis de que las dos tensiones son iguales.
:::

:::esempio{titolo="Carga que se puede sostener con dos límites"}
Una partícula de peso $90\,\mathrm N$ está sostenida por dos tirantes verticales. El primero soporta una tensión máxima de $35\,\mathrm N$ y el segundo, de $60\,\mathrm N$. Las dos tensiones suman el peso, por lo que $T_1+T_2=90\,\mathrm N$ y $T_2=90\,\mathrm N-T_1$.

El segundo tirante soporta como máximo $60\,\mathrm N$, por lo que el primero soporta al menos $90\,\mathrm N-60\,\mathrm N=30\,\mathrm N$. El primero soporta como máximo $35\,\mathrm N$, por lo que el segundo soporta al menos $90\,\mathrm N-35\,\mathrm N=55\,\mathrm N$. El símbolo $\leq$ se lee «menor o igual que». Las dos tensiones cumplen

$$
30\,\mathrm N\leq T_1\leq35\,\mathrm N,\qquad
55\,\mathrm N\leq T_2=90\,\mathrm N-T_1\leq60\,\mathrm N.
$$

Estos intervalos contienen los repartos admisibles, es decir, los que respetan ambos límites. Se puede elegir entre ellos si el ajuste de los tirantes lo permite. El par formado por $T_1=32\,\mathrm N$ y $T_2=58\,\mathrm N$ suma $90\,\mathrm N$ y respeta ambos límites. Un reparto por igual daría $45\,\mathrm N$ a cada tirante y superaría el límite de $35\,\mathrm N$ del primero.

::grafico{f="90-x" nomi="T₁ (N),T₂ (N)" punti="30,60,pieno,A;35,55,pieno,B" segmenti="27,60,30,60;35,52,35,55" xmin=27 xmax=39 ymin=50 ymax=64 titolo="El equilibrio determina la recta. Los límites mecánicos de los tirantes restringen las opciones al segmento de A a B."}
:::

## Muelles en equilibrio

:::teorema{#molla titolo="Deformación necesaria para sostener la carga"}
Un muelle sin cargas tiene una longitud propia, llamada **longitud natural**. El **alargamiento** $x$ es la diferencia entre la longitud del muelle estirado y su longitud natural. Un muelle estirado tira del cuerpo suspendido con una fuerza llamada **fuerza elástica** o fuerza recuperadora. En el **tramo elástico lineal**, es decir, mientras la fuerza sea directamente proporcional al alargamiento (si se duplica el alargamiento, también se duplica la fuerza), el módulo de la fuerza elástica es $kx$. El número $k$ es la **constante elástica** del muelle, también llamada rigidez. Se mide en newtons por metro ($\mathrm{N/m}$) e indica cuántos newtons se necesitan para alargar el muelle un metro.

Un cuerpo de peso $P$ colgado de un muelle vertical está en reposo, es decir, inmóvil, cuando la fuerza elástica hacia arriba equilibra el peso hacia abajo. Con $x\ge0$ (el símbolo $\ge$ se lee «mayor o igual que») se obtiene
$$
kx=P
\quad\Longrightarrow\quad
x=\frac Pk.
$$
El cociente $\dfrac{P}{k}$ es una longitud porque al dividir newtons por newtons por metro quedan metros.

Con $P=16\,\mathrm N$ y $k=200\,\mathrm{N/m}$ se obtiene
$$
x=\frac{16\,\mathrm N}{200\,\mathrm{N/m}}=0{,}08\,\mathrm m=8\,\mathrm{cm}.
$$
Si para este muelle la proporcionalidad solo se ha comprobado mediante mediciones hasta $0{,}06\,\mathrm m$, es decir, hasta una fuerza de $200\,\mathrm{N/m}\cdot0{,}06\,\mathrm m=12\,\mathrm N$, el resultado de $8\,\mathrm{cm}$ queda fuera del intervalo comprobado. Para conocer la deformación real se necesita una descripción del muelle más allá de ese límite.

El mismo balance se aplica en horizontal cuando la fuerza elástica equilibra las demás fuerzas a lo largo del eje del muelle. También es válido para un muelle comprimido, es decir, acortado respecto a su longitud natural. En ese caso, $x$ es el acortamiento y el muelle empuja. Dos muelles verticales colocados uno junto al otro, con la misma longitud natural y que sostienen el mismo cuerpo, tienen el mismo alargamiento $x$ y sus fuerzas se suman. Con constantes $100\,\mathrm{N/m}$ y $300\,\mathrm{N/m}$ y un peso de $24\,\mathrm N$ se tiene $(100+300)\,\mathrm{N/m}\cdot x=24\,\mathrm N$, por lo que $x=0{,}06\,\mathrm m$.
:::

::grafico{f="16" linee="0,0 6,12" segmenti="6,12,8,16" nomi="x (cm),F (N)" punti="6,12,pieno,B;8,16,vuoto,A" xmin=0 xmax=10 ymin=0 ymax=23 titolo="B delimita el tramo comprobado. La prolongación discontinua corta la línea de carga de 16 N en A, a 8 cm."}

:::esempio{titolo="Equilibrio de un muelle con tope"}
Un muelle vertical de rigidez $k=250\,\mathrm{N/m}$ sostiene una pesa que desciende una distancia $x$ a partir de la longitud natural del muelle. Debajo de la pesa, a una distancia $x_s=0{,}04\,\mathrm m=4\,\mathrm{cm}$, hay un tope, es decir, un plano rígido horizontal que detiene su descenso. El tope solo empuja la pesa hacia arriba. Este empuje es una **reacción normal**, es decir, una fuerza de contacto perpendicular a la superficie de apoyo. Su módulo se indica con $N$ en cursiva, mientras que la $\mathrm N$ en letra redonda es el símbolo del newton.

Sin el tope, una pesa de $18\,\mathrm N$ estaría en equilibrio con
$$
x=\frac{18}{250}\,\mathrm m=0{,}072\,\mathrm m=7{,}2\,\mathrm{cm},
$$
lo que queda más allá de la posición del tope. Por tanto, la pesa se detiene a $x_s$. En esa posición, el muelle ejerce $kx_s=250\,\mathrm{N/m}\cdot0{,}04\,\mathrm m=10\,\mathrm N$ hacia arriba. El balance vertical $10\,\mathrm N+N-18\,\mathrm N=0$ da $N=8\,\mathrm N$.

El contacto comienza cuando el peso vale $P=kx_s=10\,\mathrm N$. Se distinguen los dos casos siguientes.

- Para un peso menor que $10\,\mathrm N$, el cuerpo queda por encima del tope, por lo que $x=\dfrac Pk$ y $N=0$.
- Para un peso mayor que $10\,\mathrm N$, la posición sigue siendo $x_s$ y el muelle ejerce siempre $10\,\mathrm N$. Solo aumenta la reacción del tope, que vale $N=P-10\,\mathrm N$.

La ecuación de equilibrio cambia cuando cambia la **ligadura** activa, es decir, el objeto que limita el movimiento del cuerpo (aquí, el tope). Si la pesa está en contacto con el tope y su masa disminuye lentamente, al llegar a $P=10\,\mathrm N$ la reacción vuelve a ser nula. Por debajo de ese umbral, la pesa se separa del tope.

::grafico{linee="0,0 10,4 24,4" nomi="P (N),x (cm)" punti="10,4,pieno,C;18,4,pieno" xmin=0 xmax=24 ymin=0 ymax=6 titolo="En el punto C la normal sigue siendo nula. A partir de C, la reacción aumenta y el alargamiento se mantiene en 4 cm."}
:::

## Planos inclinados

::::teorema{#piano titolo="Ejes paralelo y perpendicular al plano"}
Un **plano inclinado** es una superficie plana en pendiente, como una rampa. Vista de lado, la rampa forma un triángulo rectángulo con altura $h$, base horizontal $b$ y lado inclinado $\ell$ (ele), que es la hipotenusa. El ángulo entre el plano y la horizontal se indica con la letra griega $\alpha$ (alfa), con $0\leq\alpha<90^\circ$.

En un triángulo rectángulo, el **seno** de un ángulo agudo, que se escribe $\sin\alpha$, es el cociente entre el cateto opuesto al ángulo y la hipotenusa. El **coseno**, que se escribe $\cos\alpha$, es el cociente entre el cateto adyacente al ángulo y la hipotenusa. En el triángulo de la rampa, el cateto opuesto a $\alpha$ es la altura y el adyacente es la base, por lo que
$$
\sin\alpha=\frac{h}{\ell},\qquad\cos\alpha=\frac{b}{\ell}.
$$
Para una rampa con $h=3\,\mathrm m$, $b=4\,\mathrm m$ y $\ell=5\,\mathrm m$ se tiene $\sin\alpha=\dfrac35$ y $\cos\alpha=\dfrac45$. Para un ángulo de $30^\circ$ se tiene $\sin30^\circ=\dfrac12$. Para un ángulo de $45^\circ$, los dos catetos son iguales, por lo que el seno y el coseno son iguales.

En el plano inclinado se eligen un eje paralelo al plano y otro perpendicular a él. El peso $P$, que es vertical, se descompone a lo largo de estos dos ejes. La componente paralela al plano se representa por $P_\parallel$, apunta cuesta abajo y tiene módulo $P_\parallel=P\sin\alpha$. La componente perpendicular se representa por $P_\perp$, apunta hacia el plano y tiene módulo $P_\perp=P\cos\alpha$.

:::dimostrazione
La vertical se obtiene girando la horizontal un ángulo recto. La dirección perpendicular al plano se obtiene girando la rampa un ángulo recto en el mismo sentido. Dos rectas que giran el mismo ángulo forman entre sí el mismo ángulo que antes. La rampa y la horizontal forman el ángulo $\alpha$, por lo que la perpendicular al plano y la vertical también forman el ángulo $\alpha$. El peso es vertical, de modo que el ángulo entre el peso y la dirección perpendicular hacia el plano es $\alpha$.

Las dos componentes y el peso forman un triángulo rectángulo en el que el peso $P$ es la hipotenusa. El cateto adyacente a $\alpha$ es $P_\perp$, por lo que $\cos\alpha=\dfrac{P_\perp}{P}$ y $P_\perp=P\cos\alpha$. El cateto opuesto a $\alpha$ es $P_\parallel$, por lo que $\sin\alpha=\dfrac{P_\parallel}{P}$ y $P_\parallel=P\sin\alpha$.
:::
::::

:::esempio{titolo="Normal y cuerda en una rampa lisa"}
Una rampa **lisa**, es decir, sin rozamiento, tiene $(h,b,\ell)=(3,4,5)\,\mathrm m$ y sostiene un cuerpo de peso $P=60\,\mathrm N$. Las componentes del peso son
$$
P_\parallel=60\,\mathrm N\cdot\frac35=36\,\mathrm N,\qquad
P_\perp=60\,\mathrm N\cdot\frac45=48\,\mathrm N.
$$
Una cuerda paralela a la rampa mantiene el cuerpo en reposo. A lo largo del eje paralelo solo actúan la tensión, cuesta arriba, y $P_\parallel$, cuesta abajo, por lo que $T=36\,\mathrm N$. A lo largo del eje perpendicular solo actúan la normal, que sale del plano, y $P_\perp$, por lo que $N=48\,\mathrm N$. Gracias a la descomposición, cada una de las dos fuerzas desconocidas aparece en una sola ecuación.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3" riferimento="2,1.5,36.87,1.5,x,y" vettori="2,1.5,2,-0.5,P" etichette="2.3,-0.3,4 m;4.4,1.5,3 m" xmin=-1 xmax=5.8 ymin=-1 ymax=4.4 titolo="Ejes girados con la rampa. El lado inclinado mide 5 m y la flecha del peso sigue siendo vertical"}

:::esempio{titolo="Un empuje horizontal en una rampa lisa"}
Una rampa lisa tiene altura $3\,\mathrm m$, base $4\,\mathrm m$ y lado inclinado $5\,\mathrm m$. Sobre un bloque de peso $50\,\mathrm N$ se ejerce una fuerza horizontal de $20\,\mathrm N$ dirigida hacia el extremo más alto de la rampa. Una cuerda paralela a la rampa lo mantiene en equilibrio.

El empuje es horizontal y la rampa forma el ángulo $\alpha$ con la horizontal, por lo que el ángulo entre el empuje y la rampa es $\alpha$. Las componentes del empuje son
$$
20\,\mathrm N\cdot\frac45=16\,\mathrm N\ \text{en el ascenso},\qquad
20\,\mathrm N\cdot\frac35=12\,\mathrm N\ \text{hacia el plano}.
$$
Las componentes del peso son
$$
50\,\mathrm N\cdot\frac35=30\,\mathrm N\ \text{en el descenso},\qquad
50\,\mathrm N\cdot\frac45=40\,\mathrm N\ \text{hacia el plano}.
$$
A lo largo de la rampa, con el sentido positivo cuesta arriba, el balance es $T+16\,\mathrm N-30\,\mathrm N=0$, por lo que la cuerda ejerce $T=(30-16)\,\mathrm N=14\,\mathrm N$. A lo largo del eje perpendicular, con el sentido positivo hacia fuera del plano, el balance es $N-40\,\mathrm N-12\,\mathrm N=0$, por lo que la normal vale $N=(40+12)\,\mathrm N=52\,\mathrm N$.

Por tanto, con los ejes orientados a lo largo de la rampa y perpendicularmente a ella, la fuerza horizontal aparece en ambas ecuaciones.
:::

## Rozamiento y posibilidad de reposo

:::teorema{#attrito-equilibrio titolo="Primero la fuerza necesaria, después el límite"}
El **rozamiento estático** es la fuerza paralela a la superficie de contacto con la que una superficie rugosa mantiene un cuerpo en reposo. Su módulo tiene un valor máximo, que es el producto $\mu_s N$. Aquí $N$ es el módulo de la normal y $\mu_s$ (letra griega mi, con la $s$ que indica el caso estático) es el **coeficiente de rozamiento estático**, un número sin unidad de medida que depende de las dos superficies. Con $\mu_s=0{,}4$ y $N=40\,\mathrm N$ el máximo es $0{,}4\cdot40\,\mathrm N=16\,\mathrm N$.

Para un cuerpo que se supone en reposo, primero se obtiene de las ecuaciones de equilibrio la fuerza de rozamiento necesaria, con su sentido. Después se compara su módulo, representado por $f_{\mathrm{rich}}$ (rozamiento necesario), con $\mu_s N$. El reposo es posible, es decir, el cuerpo permanece efectivamente en reposo, si $f_{\mathrm{rich}}\leq\mu_sN$ y el cuerpo sigue en contacto con la superficie. En una rampa sin otras fuerzas paralelas al plano, el rozamiento necesario compensa la componente del peso dirigida cuesta abajo, por lo que apunta cuesta arriba y vale $P_\parallel$.

Si una cuerda tira cuesta arriba con tensión $T$, el balance a lo largo de la rampa, con el eje positivo cuesta arriba, es $T+f_x-P_\parallel=0$, donde $f_x$ es la componente del rozamiento. Se obtiene $f_x=P_\parallel-T$. El signo de $f_x$ cambia cuando $T$ supera a $P_\parallel$. Con $P_\parallel=12\,\mathrm N$ y $T=15\,\mathrm N$ el resultado es
$$
f_x=12\,\mathrm N-15\,\mathrm N=-3\,\mathrm N.
$$
El signo negativo indica que el rozamiento necesario apunta cuesta abajo y su módulo es $3\,\mathrm N$. Si el límite $\mu_sN$ vale $4\,\mathrm N$, el reposo es posible porque $3\,\mathrm N\leq4\,\mathrm N$. Con los mismos datos, el reposo es posible para todas las tensiones comprendidas entre $12\,\mathrm N-4\,\mathrm N=8\,\mathrm N$ y $12\,\mathrm N+4\,\mathrm N=16\,\mathrm N$.
:::

:::osservazione{titolo="Pendiente máxima sin cuerda"}
En una rampa en la que solo actúan el peso, la normal y el rozamiento, el rozamiento necesario es de $P\sin\alpha$ cuesta arriba. El peso presiona el cuerpo contra el plano y la normal vale $N=P\cos\alpha$, por lo que el rozamiento máximo es $\mu_sP\cos\alpha$. Para $0\leq\alpha<90^\circ$, el número $P\cos\alpha$ es positivo, de modo que se dividen ambos miembros por $P\cos\alpha$ sin cambiar el sentido de la desigualdad. El cociente $\dfrac{\sin\alpha}{\cos\alpha}$ se llama **tangente** del ángulo y se escribe $\tan\alpha$. El símbolo $\Longleftrightarrow$ indica que las dos condiciones son equivalentes.

$$
P\sin\alpha\leq\mu_s P\cos\alpha
\quad\Longleftrightarrow\quad
\tan\alpha\leq\mu_s.
$$

En el triángulo de la rampa, la tangente es el cociente entre la altura y la base porque $\tan\alpha=\dfrac{h}{\ell}\cdot\dfrac{\ell}{b}=\dfrac hb$. Con $\mu_s=0{,}5$ y una base de $4\,\mathrm m$, la condición es $\dfrac{h}{4\,\mathrm m}\leq0{,}5$, por lo que la altura máxima es $0{,}5\cdot4\,\mathrm m=2\,\mathrm m$.

El peso $P$ no aparece en la condición final. Por tanto, dos bloques de distinto peso con el mismo coeficiente tienen la misma pendiente límite porque el peso multiplica tanto al rozamiento necesario como al rozamiento máximo. Con una tracción o un empuje adicional, ambas cantidades cambian de manera distinta y en lugar de $\tan\alpha\leq\mu_s$ se utiliza el balance completo.

La misma relación sirve para medir $\mu_s$. Se eleva lentamente un extremo de la rampa hasta que el bloque empieza a deslizarse. Si esto ocurre a $h=1{,}8\,\mathrm m$, con una base horizontal de $4\,\mathrm m$ medida en ese instante, la estimación es
$$
\mu_s=\frac{1{,}8\,\mathrm m}{4\,\mathrm m}=0{,}45,
$$
porque en el instante en que comienza el deslizamiento, el rozamiento necesario es igual al máximo. Una prueba aislada en la que el bloque permanece en reposo, por ejemplo a $h=1{,}6\,\mathrm m$ con la misma base, solo indica que $\mu_s\geq\dfrac{1{,}6}{4}=0{,}40$.

En la gráfica, la recta inclinada representa el cociente $\dfrac fN=\dfrac{h}{4\,\mathrm m}$ entre el rozamiento necesario y la normal.

::grafico{f="x/4;0.5" nomi="h (m),f/N" punti="2,0.5,pieno,C" legenda="\text{cociente pedido};\mu_s" xmin=0 xmax=3 ymin=0 ymax=1 titolo="Con una base fija de 4 m y un coeficiente de 0,5, las dos curvas se cortan a una altura de 2 m."}
:::

## Cuerdas inclinadas simétricas

::::teorema{#corde-inclinate titolo="Suma de las componentes verticales"}
Una anilla de peso $P$ cuelga de dos cuerdas, una que sube hacia la izquierda y otra que sube hacia la derecha. Las dos cuerdas forman el mismo ángulo $\alpha$ con la horizontal, con $0<\alpha\leq90^\circ$, y tiran de la anilla en sentidos horizontales opuestos. Si las dos tensiones tienen el mismo módulo $T$, la condición vertical de equilibrio es
$$
2T\sin\alpha=P.
$$
:::dimostrazione
Cada tensión es la hipotenusa de un triángulo rectángulo cuyos catetos son la componente horizontal y la vertical. El cateto opuesto al ángulo $\alpha$ es la componente vertical, que, por tanto, tiene módulo $T\sin\alpha$ y se dirige hacia arriba.

Las componentes horizontales de las dos tensiones tienen el mismo módulo y sentidos opuestos, por lo que su suma es cero. En vertical, con el sentido positivo hacia arriba, las dos tensiones dan $T\sin\alpha+T\sin\alpha$ y el peso da $-P$. La condición $R_y=0$ es $2T\sin\alpha-P=0$.
:::
::::

:::esempio{titolo="Sujeción con cuerdas poco inclinadas"}
Para $P=48\,\mathrm N$ y $\sin\alpha=\dfrac{3}{5}$, la condición $2T\sin\alpha=P$ se convierte en
$$
2T\cdot\frac35=48\,\mathrm N
\quad\Longrightarrow\quad
T=48\,\mathrm N\cdot\frac56=40\,\mathrm N.
$$
La componente vertical de la tensión de cada cuerda es $40\,\mathrm N\cdot\dfrac35=24\,\mathrm N$.

Si se reduce el ángulo sin cambiar el peso, $\sin\alpha$ disminuye, es decir, disminuye la fracción de la tensión que actúa en vertical. La tensión aumenta entonces para proporcionar la misma componente vertical de $24\,\mathrm N$. Con cuerdas perfectamente horizontales $\sin\alpha=0$, la componente vertical es nula para cualquier tensión y es imposible sostener el peso solo con el sistema descrito.
:::

::grafico{assi=0 uguale=1 vettori="0,0,-4,3,T;0,0,4,3;0,0,0,-6,P" etichette="2.4,1.25,T" punti="0,0,pieno,O" xmin=-5 xmax=5 ymin=-7 ymax=4 titolo="Lados horizontales de sentidos opuestos y lados verticales del mismo sentido. En la escala, 1 unidad gráfica representa 8 N"}

:::esempio{titolo="Cuerdas inclinadas con ángulos distintos"}
Una anilla de peso $50\,\mathrm N$ está sostenida por dos cuerdas con distintas inclinaciones. Las tensiones se representan por $T_\mathrm s$ para la cuerda izquierda y $T_\mathrm d$ para la derecha. La cuerda izquierda tiene componente horizontal $\dfrac45T_\mathrm s$ y vertical $\dfrac35T_\mathrm s$. La cuerda derecha tiene componente horizontal $\dfrac35T_\mathrm d$ y vertical $\dfrac45T_\mathrm d$.

En horizontal, las dos componentes son opuestas, por lo que tienen el mismo módulo y $\dfrac45T_\mathrm s=\dfrac35T_\mathrm d$, es decir, $4T_\mathrm s=3T_\mathrm d$ después de multiplicar por $5$. En vertical, ambas componentes se dirigen hacia arriba y su suma es el peso. Las dos ecuaciones se cumplen simultáneamente.

$$
\begin{cases}
4T_\mathrm s=3T_\mathrm d,\\[2pt]
\dfrac35T_\mathrm s+\dfrac45T_\mathrm d=50\,\mathrm N.
\end{cases}
$$

De la primera ecuación se obtiene $T_\mathrm d=\dfrac43 T_\mathrm s$, por lo que la tensión de la derecha es mayor que la de la izquierda. Se sustituye en la segunda ecuación.
$$
\begin{aligned}
\frac35T_\mathrm s+\frac45\cdot\frac43T_\mathrm s&=50\,\mathrm N\\[6pt]
\frac{9}{15}T_\mathrm s+\frac{16}{15}T_\mathrm s&=50\,\mathrm N\\[6pt]
\frac53T_\mathrm s&=50\,\mathrm N\\[6pt]
T_\mathrm s&=50\,\mathrm N\cdot\frac35=30\,\mathrm N.
\end{aligned}
$$
Por tanto, $T_\mathrm d=\dfrac43\cdot30\,\mathrm N=40\,\mathrm N$. Las componentes horizontales valen $\dfrac45\cdot30\,\mathrm N=24\,\mathrm N$ y $\dfrac35\cdot40\,\mathrm N=24\,\mathrm N$, con el mismo módulo. Las verticales valen $\dfrac35\cdot30\,\mathrm N=18\,\mathrm N$ y $\dfrac45\cdot40\,\mathrm N=32\,\mathrm N$ y su suma es $50\,\mathrm N$, es decir, todo el peso.

::grafico{assi=0 uguale=1 vettori="0,0,-24,18,Tₛ;0,0,24,32;0,0,0,-50,P" etichette="14.5,15.5,Tᵈ" punti="0,0,pieno,O" xmin=-28 xmax=28 ymin=-55 ymax=36 titolo="Las cuerdas tienen tensiones distintas. Las contribuciones horizontales se compensan y las verticales sostienen 50 N."}
:::

## Contacto con un plano

:::osservazione{#contatto titolo="Normal y fuerzas verticales"}
Un apoyo **sin adherencia** es una superficie a la que el cuerpo no está pegado ni enganchado. Una superficie de este tipo empuja el cuerpo y no lo retiene. Por tanto, en un apoyo horizontal sin adherencia, como una mesa, la normal apunta hacia arriba y su módulo cumple $N\geq0$.

Un cuerpo de peso $P$ se apoya sobre una mesa y una cuerda vertical sujeta al techo tira de él hacia arriba con una tensión $T$. Con el sentido positivo hacia arriba, el balance es $N+T-P=0$, por lo que $N=P-T$. Con $P=60\,\mathrm N$ y $T=25\,\mathrm N$ la normal vale $35\,\mathrm N$. La fórmula da $N\geq0$ solo para $0\leq T\leq P$. Con $T=P$ se obtiene el caso límite $N=0$. Para $T>P$, la fórmula daría una normal negativa, es decir, una fuerza de la mesa hacia abajo. Un apoyo simple no ejerce este tipo de fuerza, por lo que para $T>P$ el cuerpo no permanece en reposo sobre la mesa.

La normal es perpendicular a la superficie en el punto de contacto. Si la superficie está inclinada, la normal está inclinada respecto a la vertical. La normal carece de componente a lo largo de un eje paralelo al plano, por lo que no aparece en la ecuación de equilibrio escrita a lo largo de ese eje.
:::

:::esempio{titolo="Una normal dirigida hacia abajo"}
Un cuerpo de peso $P=26\,\mathrm N$ se presiona contra un techo horizontal mediante un empuje hacia arriba de módulo $S$. El techo está por encima del cuerpo y lo empuja alejándolo de su superficie, por lo que la normal del techo se dirige hacia abajo. Con el sentido positivo hacia arriba, el balance es $S-P-N=0$, es decir, $N=S-P$. Para $S=40\,\mathrm N$ se obtiene
$$
N=40\,\mathrm N-26\,\mathrm N=14\,\mathrm N,
$$
por lo que el techo ejerce $14\,\mathrm N$ hacia abajo. Un apoyo situado debajo del cuerpo ejercería la normal en el sentido opuesto, hacia arriba.

Si el empuje disminuye hasta $20\,\mathrm N$, la fórmula da $N=20\,\mathrm N-26\,\mathrm N=-6\,\mathrm N$. Para mantener el reposo, el techo tendría que tirar del cuerpo hacia arriba con $6\,\mathrm N$. Un contacto sin adherencia no proporciona esa fuerza, por lo que el cuerpo se separa del techo. Para $S=26\,\mathrm N$, el contacto está en el límite y la reacción vale cero.

::grafico{f="x-26" nomi="S (N),N (N)" punti="26,0,pieno,C;40,14,pieno,A" xmin=26 xmax=44 ymin=0 ymax=20 titolo="Para el empuje contra el techo, la rama de equilibrio tiene una normal no negativa y empieza en C."}
:::

## Cuerpos presionados contra una pared

:::teorema{#parete titolo="Normal horizontal y rozamiento vertical"}
Una fuerza horizontal de módulo $P$ mantiene un cuerpo de peso $S$ en reposo contra una pared vertical, como cuando se presiona un libro con la mano contra la pared. La pared es vertical, por lo que su normal es horizontal. Si no actúan otras fuerzas horizontales, el equilibrio horizontal da $N=S$. El rozamiento es paralelo a la pared, por lo que es vertical. Si el peso es la única otra fuerza vertical, el rozamiento necesario apunta hacia arriba y vale $P$. El rozamiento estático máximo es $\mu_sN=\mu_sS$, de modo que la pared sostiene el cuerpo siempre que
$$
P\leq\mu_s S.
$$
Para $P=15\,\mathrm N$ y $\mu_s=0{,}25$, la condición es $15\,\mathrm N\leq0{,}25\cdot S$, por lo que el empuje mínimo es
$$
S=\frac{15\,\mathrm N}{0{,}25}=60\,\mathrm N.
$$
Si el empuje aumenta hasta $72\,\mathrm N$, el rozamiento máximo aumenta hasta $0{,}25\cdot72\,\mathrm N=18\,\mathrm N$, mientras que el rozamiento efectivo sigue siendo $15\,\mathrm N$ porque lo determina el peso. El empuje horizontal hace que aumente la normal y, con ella, el valor máximo del rozamiento vertical.
:::

:::esempio{titolo="Rozamiento hacia abajo en la pared"}
Un cuerpo pesa $18\,\mathrm N$ y recibe un empuje oblicuo, con una componente $S_x=32\,\mathrm N$ hacia la pared y otra $S_y=24\,\mathrm N$ hacia arriba. En horizontal, la pared reacciona con una normal de $32\,\mathrm N$. En vertical, sin contar el rozamiento, la suma es de $24\,\mathrm N-18\,\mathrm N=6\,\mathrm N$ hacia arriba. Para mantener el reposo se necesita, por tanto, un rozamiento estático de módulo $6\,\mathrm N$ hacia abajo. Con $\mu_s=0{,}25$ el máximo es $0{,}25\cdot32\,\mathrm N=8\,\mathrm N$. Como $6\,\mathrm N\leq8\,\mathrm N$, la configuración es posible.

El sentido del rozamiento se determina sumando todas las demás componentes **tangenciales**, es decir, paralelas a la superficie de contacto. Aquí son el peso y $S_y$. Si solo actuara el peso en esa dirección, el rozamiento apuntaría hacia arriba. Como $S_y$ supera al peso, el rozamiento se dirige hacia abajo.
:::
