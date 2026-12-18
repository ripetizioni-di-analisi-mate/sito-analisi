---
titolo: Leyes del movimiento y equilibrio
sommario: Cómo determinan las fuerzas la aceleración, cuándo permanece un cuerpo en equilibrio y cómo se usan las leyes de Newton para calcular fuerzas normales, tensiones y fuerzas de rozamiento.
---

## El cuerpo en estudio y las fuerzas externas que actúan sobre él

:::definizione{#punto-materiale titolo="El modelo de partícula"}
Al estudiar el movimiento de un cuerpo, se pueden despreciar sus dimensiones si su rotación y su forma tienen efectos despreciables en el problema. En ese caso, el cuerpo se representa como una **partícula** con la misma masa que el cuerpo.

Un carrito que se mueve por una vía recta se puede describir mediante la posición de su centro. Este modelo permite calcular la aceleración del carrito sin tener en cuenta cómo giran las ruedas. Sin embargo, para estudiar si el carrito vuelca, también hay que tener en cuenta sus dimensiones y los puntos donde actúan las fuerzas.

Las **fuerzas externas** son las fuerzas que otros cuerpos ejercen sobre el cuerpo en estudio. Sobre un libro apoyado en una mesa actúan dos fuerzas. La atracción gravitatoria de la Tierra da al libro su peso, y la mesa ejerce una fuerza de apoyo. Por tanto, la lista de fuerzas depende del cuerpo que se estudia.
:::

:::definizione{#risultante titolo="Fuerza resultante"}
La **fuerza resultante** $\vec R$ que actúa sobre un cuerpo es la suma vectorial de todas las fuerzas aplicadas sobre él. Para dos fuerzas, se escribe
$$
\vec R=\vec F_1+\vec F_2.
$$
A lo largo de un eje, se suman las componentes con sus signos. Si una fuerza es de $8\,\mathrm{N}$ hacia la derecha y otra es de $3\,\mathrm{N}$ hacia la izquierda, al tomar como positivo el sentido hacia la derecha se obtiene $R_x=8-3=5\,\mathrm{N}$. Por tanto, la fuerza resultante está dirigida hacia la derecha.

Un dibujo que muestra solo las fuerzas que actúan sobre el cuerpo en estudio se llama **diagrama de cuerpo libre**. Cada flecha representa una fuerza que actúa sobre el mismo cuerpo. La flecha de la fuerza resultante representa su suma y no corresponde a una interacción adicional.

::grafico{assi=0 uguale=1 poligoni="-0.5,-0.4 0.5,-0.4 0.5,0.4 -0.5,0.4" vettori="0,0,4,0,F₁ = 8 N;0,0,-1.5,0,F₂ = 3 N" xmin=-2.5 xmax=5 ymin=-1.5 ymax=1.5 titolo="Sobre el cuerpo actúan dos fuerzas opuestas. La fuerza resultante tiene módulo $5\,\mathrm{N}$ y está dirigida hacia la derecha. Una unidad del dibujo representa $2\,\mathrm{N}$"}
:::

## Primera ley de Newton

:::definizione{#riferimento-inerziale titolo="Sistema de referencia inercial"}
Un **sistema de referencia inercial** es un sistema en el que un cuerpo mantiene una velocidad constante cuando la fuerza resultante que actúa sobre él es nula. Por tanto, el cuerpo puede permanecer en reposo o moverse en línea recta sin cambiar de velocidad.

Para los tiempos breves y las distancias limitadas que se consideran aquí, el sistema ligado al suelo se trata como inercial. Un sistema que se mueve con velocidad constante sin girar respecto de un sistema inercial también es inercial. En cambio, un autobús que frena es un sistema acelerado. Las leyes escritas en el sistema del suelo necesitan términos adicionales para aplicarse en el sistema del autobús.
:::

:::teorema{#primo-principio titolo="Primera ley de Newton del movimiento"}
Existen sistemas de referencia inerciales. En un sistema inercial, si la fuerza resultante sobre un cuerpo es nula, su velocidad se mantiene constante. Este enunciado es el **principio de inercia**, una ley empírica de la mecánica.

Por ejemplo, un carrito que se mueve a $2\,\mathrm{m/s}$ sobre una vía horizontal sigue moviéndose a $2\,\mathrm{m/s}$ si la fuerza resultante sobre él es nula. En el mismo intervalo, un carrito inicialmente en reposo, sometido también a una fuerza resultante nula, permanece en reposo. La diferencia entre los dos movimientos depende de la velocidad inicial.

Un objeto que se desliza por el suelo normalmente frena porque el suelo y el aire ejercen fuerzas resistentes. Por tanto, la disminución de la rapidez indica una fuerza resultante opuesta al movimiento.
:::

## Segunda ley de Newton

:::teorema{#secondo-principio titolo="Fuerza resultante y aceleración"}
En un sistema inercial, la fuerza resultante sobre un cuerpo de masa constante $m$ es igual a su masa por su aceleración,
$$
\vec R=m\vec a.
$$
Esta es la **segunda ley de Newton del movimiento**, una ley empírica. La aceleración tiene la misma dirección y el mismo sentido que la fuerza resultante, ya que la masa es positiva. A lo largo de un eje, la relación se convierte en $R_x=ma_x$.

La masa mide cuánto cambia la velocidad bajo una fuerza dada. Con la misma fuerza resultante, una masa mayor tiene una aceleración menor, ya que
$$
a_x=\frac{R_x}{m}.
$$
Con una fuerza resultante horizontal de $12\,\mathrm{N}$, una masa de $3\,\mathrm{kg}$ tiene una aceleración de $4\,\mathrm{m/s^2}$, mientras que una masa de $6\,\mathrm{kg}$ tiene una aceleración de $2\,\mathrm{m/s^2}$. La unidad de fuerza cumple la relación $1\,\mathrm{N}=1\,\mathrm{kg\cdot m/s^2}$.
:::

:::esempio{titolo="Dos fuerzas opuestas sobre un carrito"}
Sobre un carrito de masa $2\,\mathrm{kg}$ actúan una fuerza de $10\,\mathrm{N}$ hacia la derecha y una fuerza de $4\,\mathrm{N}$ hacia la izquierda. La vía es horizontal y las fuerzas verticales se compensan. Al tomar como positivo el sentido hacia la derecha se obtiene
$$
\begin{aligned}
R_x&=10\,\mathrm{N}-4\,\mathrm{N}=6\,\mathrm{N},\\[6pt]
a_x&=\frac{6\,\mathrm{N}}{2\,\mathrm{kg}}=3\,\mathrm{m/s^2}.
\end{aligned}
$$
Si el carrito parte del reposo y las fuerzas se mantienen constantes durante $2\,\mathrm{s}$, la ecuación $v=v_0+at$ da $v=6\,\mathrm{m/s}$. Así, la dinámica se utiliza para hallar la aceleración y la ecuación del movimiento con aceleración constante para hallar la velocidad.
:::


:::osservazione{titolo="De la situación física a la ecuación del movimiento"}
Para escribir la ecuación del movimiento de un cuerpo, en primer lugar se identifican los objetos con los que interactúa. El peso del cuerpo es la atracción gravitatoria que la Tierra ejerce sobre él. Una superficie de apoyo puede ejercer una fuerza normal y rozamiento, y una cuerda tensa ejerce una tensión. Por tanto, cada fuerza del diagrama corresponde a una interacción física identificable.

A continuación, se elige un eje y se asigna un signo a cada componente. El módulo de una fuerza sigue siendo positivo, mientras que su componente puede ser negativa si la fuerza tiene sentido contrario al eje positivo. Para el carrito del ejemplo, si se tomara en cambio como positivo el sentido hacia la izquierda, se obtendría $R_x=-6\,\mathrm{N}$ y $a_x=-3\,\mathrm{m/s^2}$. Ambas descripciones indican una fuerza resultante y una aceleración dirigidas hacia la derecha.

La velocidad inicial completa la descripción del movimiento. Si el mismo carrito se moviera inicialmente hacia la izquierda, frenaría hasta que su velocidad se anulara. Si la fuerza resultante siguiera dirigida hacia la derecha, el carrito se movería después hacia la derecha. Las fuerzas determinan el sentido de la aceleración, mientras que el sentido del movimiento depende también de cómo se movía el cuerpo inicialmente.
:::

## Tercera ley de Newton

:::teorema{#terzo-principio titolo="Las fuerzas de una interacción"}
Si un cuerpo $A$ ejerce una fuerza sobre un cuerpo $B$, entonces el cuerpo $B$ ejerce simultáneamente sobre $A$ una fuerza del mismo módulo, paralela a la primera y de sentido opuesto. Indicando qué cuerpo ejerce cada fuerza y sobre qué cuerpo actúa, se escribe
$$
\vec F_{A\to B}=-\vec F_{B\to A}.
$$
Esta es la **tercera ley de Newton del movimiento**, una ley empírica. Las dos fuerzas actúan sobre cuerpos distintos.

Si una mano empuja una pared con una fuerza de $20\,\mathrm{N}$, la pared ejerce sobre la mano una fuerza de $20\,\mathrm{N}$ en sentido opuesto. El diagrama de cuerpo libre de la mano muestra la fuerza de la pared sobre la mano. El diagrama de la pared muestra la fuerza de la mano sobre la pared.
:::

:::attenzione{titolo="Fuerzas iguales y opuestas sobre cuerpos distintos"}
Las dos fuerzas de una interacción no se anulan en el diagrama de cuerpo libre de un solo cuerpo. Dos carritos de masas $2\,\mathrm{kg}$ y $4\,\mathrm{kg}$ sobre una vía sin rozamiento interactúan mediante un muelle que ejerce $8\,\mathrm{N}$ sobre cada uno. Sus aceleraciones tienen módulos $4\,\mathrm{m/s^2}$ y $2\,\mathrm{m/s^2}$ y sentidos opuestos. Las fuerzas tienen el mismo módulo, pero las masas distintas dan aceleraciones distintas.
:::

## Equilibrio y fuerza normal

:::teorema{#equilibrio titolo="Equilibrio de una partícula"}
La **condición de equilibrio** de una partícula es que la fuerza resultante sobre ella sea nula. En ese caso, su aceleración es nula. Si inicialmente está en reposo, permanece en **equilibrio estático**. Si su velocidad inicial es distinta de cero, mantiene esa velocidad y se dice que está en equilibrio dinámico.

En un problema bidimensional, ambas componentes deben anularse, por lo que
$$
\begin{cases}
R_x=0,\\[4pt]
R_y=0.
\end{cases}
$$
Por ejemplo, si sobre un cuerpo actúa una fuerza de $7\,\mathrm{N}$ hacia la derecha y el cuerpo debe permanecer en reposo, una segunda fuerza horizontal debe tener una componente de $-7\,\mathrm{N}$. Esta condición se aplica a una partícula. Para estudiar un cuerpo extenso cuya rotación también es relevante, se necesitan condiciones adicionales sobre los momentos de las fuerzas.
:::

:::definizione{#reazione-normale titolo="Fuerza normal"}
Una superficie que sostiene un cuerpo ejerce una fuerza perpendicular a la superficie, llamada **fuerza normal**. Su módulo se representa con $N$. La palabra normal significa perpendicular.

Un libro en reposo sobre una superficie horizontal está sometido a su peso $P=mg$ hacia abajo y a la fuerza normal $N$ hacia arriba. Al tomar como positivo el sentido hacia arriba, el equilibrio da
$$
N-mg=0,
\qquad N=mg.
$$
Para un libro de masa $1\,\mathrm{kg}$ con $g=9{,}81\,\mathrm{m/s^2}$, la fuerza normal es de $9{,}81\,\mathrm{N}$. El peso y la fuerza normal actúan sobre el mismo libro, por lo que se compensan. La fuerza asociada al peso del libro según la tercera ley es la atracción gravitatoria que el libro ejerce sobre la Tierra.

::grafico{assi=0 uguale=1 linee="-3,-0.5 3,-0.5" poligoni="-0.8,-0.5 0.8,-0.5 0.8,0.5 -0.8,0.5" vettori="0,0,0,2.2,N;0,0,0,-2.2,P" xmin=-3.5 xmax=3.5 ymin=-3 ymax=3 titolo="Diagrama de cuerpo libre de un cuerpo en reposo sobre una superficie horizontal. La fuerza normal y el peso tienen el mismo módulo y sentidos opuestos"}
:::

:::osservazione{titolo="La fuerza normal depende de las demás fuerzas"}
Si sobre el libro actúa también una fuerza vertical $F$ hacia abajo, el equilibrio da $N-mg-F=0$, por lo que $N=mg+F$. Por ejemplo, con una masa de $1\,\mathrm{kg}$ y $F=3\,\mathrm{N}$, se obtiene $N=12{,}81\,\mathrm{N}$. Cuando el peso y la fuerza normal son las únicas fuerzas verticales, la relación $N=mg$ se deduce de que la aceleración vertical es nula. En general, la fuerza normal se obtiene de la ecuación del movimiento incluyendo todas las fuerzas verticales. Un contacto ordinario puede empujar el cuerpo. Un valor negativo de $N$ indicaría que hay que reconsiderar la hipótesis de contacto.
:::

## Tensión de una cuerda

:::definizione{#tensione titolo="Tensión"}
Una cuerda tensa tira del cuerpo al que está sujeta a lo largo de la cuerda, en sentido contrario al cuerpo. El módulo de esta fuerza se llama **tensión** y se representa con $T$. En el modelo de cuerda ideal, se desprecian la masa y el alargamiento de la cuerda. Si pasa por una polea ideal, también se desprecian la masa y el rozamiento de la polea.

Para una masa colgada de una sola cuerda vertical, las fuerzas son la tensión hacia arriba y el peso hacia abajo. Cuando el cuerpo está en reposo o se mueve con velocidad constante, $T=mg$. Si acelera verticalmente, al tomar como positivo el sentido hacia arriba se obtiene
$$
T-mg=ma,
\qquad T=m(g+a).
$$
Para una masa de $2\,\mathrm{kg}$ que acelera hacia arriba a $1\,\mathrm{m/s^2}$ con $g=9{,}81\,\mathrm{m/s^2}$, la tensión es de $21{,}62\,\mathrm{N}$. Puesto que la tensión supera al peso, la fuerza resultante está dirigida hacia arriba.

::grafico{assi=0 uguale=1 linee="-2,2.8 2,2.8;0,2.8 0,0.5" poligoni="-0.5,-0.5 0.5,-0.5 0.5,0.5 -0.5,0.5" vettori="0,0,0,2,T;0,0,0,-1.5,P" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=3.2 titolo="Una masa colgada acelera hacia arriba cuando la tensión supera a su peso. Las flechas muestran solo las fuerzas que actúan sobre la masa"}
:::

## Rozamiento estático

:::definizione{#attrito-statico titolo="Rozamiento entre superficies en reposo relativo"}
El **rozamiento estático** es una fuerza tangente a la superficie de contacto que puede impedir que empiece el deslizamiento. Su módulo se ajusta a la fuerza necesaria para impedir el deslizamiento, hasta un valor máximo. En el modelo que se utiliza aquí,
$$
0\leq F_s\leq\mu_sN.
$$
El número $\mu_s$ es el **coeficiente de rozamiento estático**. Depende de las superficies y no tiene unidades. El rozamiento estático máximo es $F_{s,\max}=\mu_sN$.

Se tira horizontalmente de una caja situada sobre una superficie horizontal con una fuerza de $5\,\mathrm{N}$ y la caja permanece en reposo. La fuerza de rozamiento sobre ella es de $5\,\mathrm{N}$ en sentido opuesto. Si $\mu_sN=12\,\mathrm{N}$, este equilibrio es posible porque $5\leq12$. El valor $12\,\mathrm{N}$ es el rozamiento máximo disponible. La fuerza de rozamiento real en esta situación es de $5\,\mathrm{N}$.

Cuando la fuerza necesaria para mantener la caja en reposo supera el límite, la caja empieza a deslizar. La igualdad corresponde al caso límite del modelo de rozamiento estático.
:::

## Rozamiento cinético y aceleración

:::definizione{#attrito-dinamico titolo="Rozamiento durante el deslizamiento"}
Cuando las superficies deslizan una respecto de la otra, el modelo de **rozamiento cinético** da el módulo de la fuerza de rozamiento como
$$
F_d=\mu_dN,
$$
donde $\mu_d$ es el coeficiente de rozamiento cinético. La fuerza se opone al deslizamiento relativo. La fórmula describe un modelo aproximado, adecuado para problemas en los que los coeficientes se tratan como constantes.

Sobre una superficie horizontal, con una fuerza de tracción horizontal $F$, sin otras fuerzas verticales y con aceleración vertical nula, $N=mg$. Si el cuerpo desliza hacia la derecha y $F$ está dirigida hacia la derecha, al tomar como positivo el sentido hacia la derecha, la segunda ley de Newton da
$$
F-\mu_dmg=ma.
$$
Para una caja de masa $5\,\mathrm{kg}$ con $\mu_d=0{,}20$ y una fuerza de tracción $F=20\,\mathrm{N}$, tomando aquí $g=10\,\mathrm{m/s^2}$ se obtiene una fuerza de rozamiento de $10\,\mathrm{N}$. Por tanto, la fuerza resultante es de $10\,\mathrm{N}$ y la aceleración es de $2\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 linee="-3,-0.5 3,-0.5" poligoni="-0.6,-0.5 0.6,-0.5 0.6,0.5 -0.6,0.5" vettori="0,0,2,0,F;0,0,-1,0,Fd;0,0,0,5,N;0,0,0,-5,P" xmin=-3.5 xmax=3.5 ymin=-6 ymax=6 titolo="Un cuerpo que desliza hacia la derecha sobre una superficie. El rozamiento cinético está dirigido hacia la izquierda, mientras que el peso y la fuerza normal se compensan"}
:::

:::osservazione{titolo="Frenado por la sola acción del rozamiento"}
Si se suprime la tracción mientras el cuerpo desliza hacia la derecha, la fuerza resultante horizontal es $-\mu_dmg$. Al dividir entre la masa se obtiene $a=-\mu_dg$ mientras el cuerpo sigue deslizando. Con $\mu_d=0{,}20$ y $g=10\,\mathrm{m/s^2}$, la aceleración es $-2\,\mathrm{m/s^2}$. Una vez que el cuerpo se detiene, se vuelve al caso estático. El modelo de frenado no describe que el cuerpo se mueva espontáneamente hacia atrás después de detenerse.
:::
