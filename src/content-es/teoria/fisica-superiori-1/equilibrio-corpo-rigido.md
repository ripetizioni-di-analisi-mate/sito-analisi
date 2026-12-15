---
titolo: "Equilibrio del sólido rígido"
sommario: "Momentos, palancas, pares de fuerzas, reacciones en vigas, centros de gravedad y estabilidad."
---

## Momento de una fuerza

:::definizione{#momento titolo="Fuerza y distancia perpendicular"}
Un **sólido rígido** es un objeto que no se deforma, es decir, un objeto en el que la distancia entre dos puntos cualesquiera permanece siempre igual. Una puerta y una llave inglesa se tratan como sólidos rígidos. El sólido rígido es un *modelo*, es decir, una descripción simplificada del objeto real, que al someterse a un esfuerzo se deforma un poco.

Un sólido rígido, además de trasladarse, gira, por lo que para describir su equilibrio también se considera la rotación. Una puerta gira alrededor de las bisagras y el mismo empuje la abre con más facilidad cuando se aplica lejos de las bisagras, cerca del tirador. También importa la dirección del empuje. Una fuerza dirigida a lo largo de la puerta hacia las bisagras tiene un efecto de rotación nulo respecto a ellas.

El **momento** de una fuerza es la magnitud que mide el efecto de rotación de la fuerza alrededor de un punto elegido, llamado punto de referencia y representado por $O$. Para calcularlo se utilizan tres términos.

- El *módulo* $F$ es la intensidad de la fuerza. Se mide en newtons ($\mathrm N$), la unidad de fuerza del Sistema Internacional (SI), el sistema de unidades que se utiliza en física.
- La **recta de acción** es la recta que pasa por el punto en el que se aplica la fuerza y tiene la dirección de la fuerza.
- El **brazo** $b$ es la distancia perpendicular desde el punto $O$ hasta la recta de acción. *Perpendicular* significa que forma un ángulo recto, es decir, de $90^\circ$, con la recta de acción.

El módulo del momento en el plano vale $\lvert M_O\rvert=Fb$. El símbolo $M_O$ se lee «momento respecto a $O$» y las barras verticales indican el valor sin signo. Como se multiplica una fuerza en newtons por una distancia en metros (símbolo $\mathrm m$), la unidad del momento es el newton metro, de símbolo $\mathrm{N\,m}$. Una fuerza de $25\,\mathrm N$ con brazo $0{,}3\,\mathrm m$ tiene un momento de $25\,\mathrm N\cdot0{,}3\,\mathrm m=7{,}5\,\mathrm{N\,m}$.

En muchos ejercicios se dan la distancia $r$ desde $O$ hasta el punto de aplicación de la fuerza y el ángulo $\theta$ (letra griega *theta*) entre el segmento $r$ y la fuerza. El segmento $r$, el brazo $b$ y un tramo de la recta de acción forman un triángulo rectángulo. En este triángulo, $r$ es la hipotenusa, es decir, el lado opuesto al ángulo recto, y $b$ es el cateto opuesto al ángulo $\theta$. El **seno** del ángulo, que se escribe $\sin\theta$, es la razón entre el cateto opuesto al ángulo y la hipotenusa, es decir, $\sin\theta=\dfrac br$. Entonces $b=r\lvert\sin\theta\rvert$, con las barras porque el brazo es una distancia. Los valores más utilizados son $\sin30^\circ=\dfrac12$, $\sin60^\circ=\dfrac{\sqrt3}{2}\approx0{,}87$ y $\sin90^\circ=1$.

El módulo también se obtiene multiplicando $r$ por la componente de la fuerza perpendicular al segmento. Esta *componente perpendicular* vale $F_\perp=F\lvert\sin\theta\rvert$. La otra parte de la fuerza está dirigida a lo largo del segmento. Su recta de acción pasa por $O$, por lo que su brazo es cero y su momento es nulo.
:::

:::esempio{titolo="Una llave inclinada respecto al empuje"}
Sobre una llave de longitud $0{,}30\,\mathrm m$ se ejerce una fuerza de $40\,\mathrm N$ que forma un ángulo $30^\circ$ con la llave. El punto de referencia $O$ es el tornillo, situado en un extremo de la llave. La fuerza se aplica en el otro extremo, por lo que $r=0{,}30\,\mathrm m$.

La componente útil, es decir, la perpendicular a la llave, es $40\sin30^\circ\,\mathrm N=40\cdot\dfrac12\,\mathrm N=20\,\mathrm N$. Al multiplicarla por $0{,}30\,\mathrm m$ se obtiene el momento, que vale $6\,\mathrm{N\,m}$.

El brazo es $b=0{,}30\,\mathrm m\cdot\dfrac12=0{,}15\,\mathrm m$. Si se utilizara la longitud total como brazo se obtendría $40\,\mathrm N\cdot0{,}30\,\mathrm m=12\,\mathrm{N\,m}$, es decir, el doble del resultado real.
:::

::grafico{assi=0 uguale=1 linee="0,0 3,0;0,0 0.75,-1.3;0.75,-1.3 4.73,1" vettori="3,0,4.73,1,F" punti="0,0,pieno,O;3,0,pieno,A" etichette="1.6,0.35,r;0.2,-0.8,b" xmin=-1 xmax=5.4 ymin=-2 ymax=1.8 titolo="El brazo b es perpendicular a la recta de acción. El segmento OA indica la distancia desde el tornillo hasta el punto de aplicación"}

:::esempio{titolo="Cálculo con las dos componentes de la fuerza"}
El **pivote** es el punto fijo alrededor del cual gira un cuerpo. Aquí el pivote está en $O$. El punto $A$, en el que se aplica la fuerza, se encuentra a $x=0{,}40\,\mathrm m$ hacia la derecha y a $y=0{,}30\,\mathrm m$ hacia arriba respecto a $O$.

Una fuerza oblicua se descompone en dos componentes, como en el capítulo sobre vectores. La componente horizontal $F_x$ es positiva hacia la derecha y la componente vertical $F_y$ es positiva hacia arriba.

- La componente vertical $F_y$ tiene una recta de acción vertical que dista $x$ de $O$, por lo que su brazo es $x$ y tiende a producir un giro en sentido antihorario si $F_y>0$. El sentido antihorario es el contrario al de las agujas del reloj.
- La componente horizontal $F_x$ tiene una recta de acción horizontal que dista $y$ de $O$, por lo que su brazo es $y$ y tiende a producir un giro en sentido horario, es decir, en el sentido de las agujas del reloj, si $F_x>0$.

Tomando como positivo el sentido antihorario, se tiene
$$
M_O=xF_y-yF_x.
$$
Con $F_x=40\,\mathrm N$ y $F_y=30\,\mathrm N$, los dos productos $0{,}40\cdot30$ y $0{,}30\cdot40$ valen ambos $12\,\mathrm{N\,m}$, por lo que el momento es nulo. La figura muestra que en este caso la recta de acción de la fuerza pasa por $O$, de modo que el brazo es cero. Esto sucede porque la fuerza tiene la misma inclinación que el segmento $OA$. En efecto, $\dfrac{F_y}{F_x}=\dfrac{30}{40}=\dfrac34$ y $\dfrac yx=\dfrac{0{,}30}{0{,}40}=\dfrac34$.

Si se reduce a la mitad solo $F_y$, que pasa a ser $15\,\mathrm N$, el primer producto vale $0{,}40\,\mathrm m\cdot15\,\mathrm N=6\,\mathrm{N\,m}$ y el segundo sigue valiendo $12\,\mathrm{N\,m}$. El momento pasa a ser $6-12=-6\,\mathrm{N\,m}$, por lo que predomina el sentido horario.

::grafico{assi=0 uguale=1 linee="0,0 .4,0 .4,.3;0,0 .75,.5625" vettori=".4,.3,.75,.5625,F" punti="0,0,pieno,O;.4,.3,pieno,A" etichette=".2,-.06,0,40 m;.49,.13,0,30 m" xmin=-.12 xmax=.93 ymin=-.14 ymax=.69 titolo="La resultante de las componentes sigue la dirección de OA cuando coinciden las razones entre las componentes y entre las coordenadas"}
:::

## Signos de los momentos

:::osservazione{#segni titolo="Sentido horario y antihorario"}
El momento tiene un signo que indica el sentido en el que la fuerza tiende a hacer girar el cuerpo. Si se observa el plano siempre desde el mismo lado, se puede tomar como positivo el sentido antihorario. El sentido horario es entonces negativo. Para asignar el signo se considera qué sentido de rotación tendería a producir cada fuerza por separado alrededor del punto elegido, como si las demás fuerzas estuvieran ausentes. Un empuje hacia abajo a la derecha de un pivote hace bajar el lado derecho, por lo que tiende a producir un giro horario y tiene un momento negativo. A la izquierda, el mismo empuje hace bajar el lado izquierdo, tiende a producir un giro antihorario y tiene un momento positivo.

Una **viga** es una barra rígida larga y recta. Para una viga sobre el eje $x$ con el pivote en el origen, es decir, en el punto $x=0$, y fuerzas únicamente verticales, el signo se obtiene del cálculo escribiendo $M_O=xF_y$, con las componentes con su signo. La coordenada $x$ del punto de aplicación es positiva a la derecha del pivote y negativa a la izquierda. La componente $F_y$ es positiva hacia arriba y negativa hacia abajo.

Si una fuerza de $12\,\mathrm N$ hacia abajo actúa en $x=-0{,}4\,\mathrm m$, entonces $F_y=-12\,\mathrm N$ y el producto $(-0{,}4)(-12)$ vale $+4{,}8\,\mathrm{N\,m}$. Con otra fuerza hacia abajo de $8\,\mathrm N$ en $x=+0{,}3\,\mathrm m$ se añade $(+0{,}3)(-8)=-2{,}4\,\mathrm{N\,m}$. El momento total es $+4{,}8-2{,}4=+2{,}4\,\mathrm{N\,m}$, positivo, por lo que predomina el sentido antihorario.
:::

:::esempio{titolo="El mismo sistema respecto a dos puntos"}
Sobre una barra actúan $10\,\mathrm N$ hacia abajo en $x=-1\,\mathrm m$ y $20\,\mathrm N$ hacia arriba en $x=2\,\mathrm m$.

Tomando $O$ en $x=0$, las contribuciones son $(-1)(-10)=10$ y $(2)(20)=40$, en newton metro. Tienen el mismo signo porque ambas fuerzas tienden a hacer girar la barra en sentido antihorario alrededor de $O$, y el momento total es $50\,\mathrm{N\,m}$.

Si se toma como referencia $O'$ en $x=1\,\mathrm m$, las coordenadas de los puntos de aplicación respecto a $O'$ pasan a ser $-1-1=-2$ y $2-1=1\,\mathrm m$. Las contribuciones pasan a ser $(-2)(-10)=20$ y $(1)(20)=20\,\mathrm{N\,m}$, con un total de $40\,\mathrm{N\,m}$.

Desplazar la referencia $1\,\mathrm m$ hacia la derecha ha restado $50-40=10\,\mathrm{N\,m}$ al momento total. La **resultante** es la suma de todas las fuerzas. Aquí la resultante vertical es de $-10\,\mathrm N+20\,\mathrm N=10\,\mathrm N$ hacia arriba. El momento restado es igual al momento de la resultante correspondiente a ese desplazamiento, es decir, $10\,\mathrm N\cdot1\,\mathrm m=10\,\mathrm{N\,m}$.

::grafico{assi=0 uguale=1 linee="-1.7,0 2.7,0" vettori="-1,0,-1,-.8,10 N;2,0,2,1.6,20 N" punti="0,0,pieno,O;1,0,pieno,O′" etichette="-1,-1.1,x = −1 m;2,-.35,x = 2 m" xmin=-2 xmax=3.2 ymin=-1.4 ymax=2 titolo="Cambiar la referencia de O a O′ modifica ambos brazos y el momento total"}
:::

## Equilibrio del sólido rígido

::::teorema{#equilibrio-rigido titolo="Las sumas de fuerzas y de momentos deben anularse"}
Un cuerpo está en **equilibrio** cuando permanece en reposo. Un sólido rígido en reposo sometido a fuerzas en el plano permanece en equilibrio si son nulas la resultante de las fuerzas y la suma de los momentos respecto a un mismo punto $O$. La primera condición se refiere a la traslación y la segunda a la rotación. Las condiciones son
$$
\sum F_x=0,\qquad \sum F_y=0,\qquad \sum M_O=0.
$$
El símbolo $\sum$ es la letra griega *sigma* mayúscula y se lee «suma de». La expresión $\sum F_x$ indica la suma de las componentes horizontales de todas las fuerzas, $\sum F_y$ la suma de las componentes verticales y $\sum M_O$ la suma de los momentos respecto a $O$, cada uno con su signo.

La elección de $O$ es libre. Una **reacción** es la fuerza que un soporte, como un apoyo o un pivote, ejerce sobre el cuerpo. Para simplificar los cálculos se elige a menudo un punto de la recta de acción de una reacción desconocida. Respecto a ese punto, la reacción tiene brazo cero, por lo que no aparece en la ecuación de momentos.

:::dimostrazione
Se demuestra que, cuando la resultante es nula, la suma de los momentos tiene el mismo valor respecto a cualquier punto.

Se considera una barra sobre el eje $x$ con fuerzas verticales. El punto $O$ está en el origen y el punto $O'$ se encuentra a una distancia $d$ a la derecha de $O$. Una fuerza de componente $F_y$ aplicada en el punto de coordenada $x$ tiene un momento $xF_y$ respecto a $O$. Respecto a $O'$, su coordenada es $x-d$, por lo que el momento es
$$
(x-d)F_y=xF_y-dF_y.
$$
Por tanto, al desplazar la referencia de $O$ a $O'$ se resta a cada momento la contribución $dF_y$. Al sumar sobre todas las fuerzas, las contribuciones restadas dan $d\sum F_y$. Este producto es el momento de la resultante calculado con el mismo desplazamiento $d$. Por tanto,
$$
\sum M_{O'}=\sum M_O-d\sum F_y.
$$
Cuando la resultante es cero, esta variación es cero. Así pues, si la suma de los momentos respecto a $O$ es nula, también lo es respecto a $O'$.

Para fuerzas de dirección cualquiera, el razonamiento es el mismo. En lugar de $d$ se utiliza el vector $\overrightarrow{OO'}$, es decir, la flecha que va de $O$ a $O'$, y a cada momento se le resta la contribución de este vector y de la fuerza correspondiente.
:::
::::

:::attenzione
Un sistema de dos fuerzas opuestas con rectas de acción distintas tiene resultante nula y momento distinto de cero. Por ejemplo, dos fuerzas de $10\,\mathrm N$, una hacia arriba y otra hacia abajo, aplicadas a una distancia $0{,}5\,\mathrm m$ entre sí, tienen resultante $10\,\mathrm N-10\,\mathrm N=0$. Respecto al punto de aplicación de la primera, el momento tiene un módulo de $10\,\mathrm N\cdot0{,}5\,\mathrm m=5\,\mathrm{N\,m}$.

Una sola fuerza cuya recta de acción pasa por el pivote tiene momento nulo respecto al pivote y resultante distinta de cero. Cada uno de los dos balances permite detectar un aspecto distinto del equilibrio.
:::

:::osservazione{titolo="Interpretación por separado de los dos balances"}
La tabla compara la resultante y el momento total respecto a $O$. En los dos casos con fuerzas opuestas se supone que estas tienen el mismo módulo. En cada caso se consideran todas las **fuerzas externas**, es decir, las fuerzas que otros objetos ejercen sobre el cuerpo, incluidas las posibles reacciones.

| Sistema de fuerzas | Resultante | Momento en $O$ |
| --- | --- | --- |
| Dos opuestas sobre la misma recta | Nula | Nulo |
| Una que pasa por $O$ | No nula | Nulo |
| Dos opuestas sobre rectas distintas | Nula | No nulo |
| Una con brazo distinto de cero | No nula | No nulo |

Una reacción puede anular la resultante de una carga y dejar un momento si las rectas de acción son distintas, como en el tercer caso de la tabla.

Un **punto material** es un cuerpo tan pequeño que se trata como un punto, de modo que todas las fuerzas se aplican en ese punto y se excluye la rotación. Cuando todas las fuerzas son verticales, para un punto material basta con comprobar su suma. Para que un sólido rígido esté en equilibrio también debe anularse el momento total.

Si el dibujo contiene una fuerza horizontal y las demás son verticales, la suma $\sum F_x$ contiene un solo término y es distinta de cero. El equilibrio horizontal exige entonces una segunda fuerza con una componente opuesta, por lo general la reacción de un pivote. La ecuación de momentos por sí sola no determina esa componente, por ejemplo cuando actúa a lo largo del eje de la viga, porque entonces tiene brazo cero. Su valor se obtiene de $\sum F_x=0$.
:::

:::esempio{titolo="Articulación y cuerda con reacciones en dos ejes"}
Una **articulación** es un pivote fijado a la pared que mantiene inmóvil un punto de la barra y permite que esta gire, de modo que su reacción tiene en general una componente horizontal y otra vertical. La **tensión** es la fuerza, dirigida a lo largo de la cuerda, con la que una cuerda tensa tira del objeto al que está atada.

Una barra horizontal de peso despreciable tiene una longitud de $1{,}20\,\mathrm m$ y está articulada a la pared en A. Una carga de $96\,\mathrm N$ actúa en el punto medio de la barra, es decir, a $0{,}60\,\mathrm m$ de A. Una cuerda une el extremo libre B a un punto más alto de la pared, que en la figura está $0{,}90\,\mathrm m$ por encima de A.

La barra, la pared y la cuerda forman un triángulo rectángulo con catetos $1{,}20\,\mathrm m$ y $0{,}90\,\mathrm m$. Por el teorema de Pitágoras, la cuerda, que es la hipotenusa, tiene una longitud de
$$
\sqrt{1{,}20^2+0{,}90^2}\,\mathrm m=\sqrt{2{,}25}\,\mathrm m=1{,}50\,\mathrm m.
$$
La tensión se dirige desde B hacia la pared y hacia arriba. Sus componentes guardan con el módulo $T$ la misma proporción que los catetos con la hipotenusa. Puesto que $\dfrac{1{,}20}{1{,}50}=\dfrac45$ y $\dfrac{0{,}90}{1{,}50}=\dfrac35$, si el módulo de la tensión es $T$, su componente horizontal vale $-\dfrac45T$ y la componente vertical $\dfrac35T$. El signo menos indica el sentido hacia la izquierda, hacia la pared.

Al tomar momentos respecto a A, la reacción de la articulación desaparece porque pasa por A. La componente horizontal de la tensión también tiene brazo nulo porque actúa a lo largo de la barra y pasa por A. Quedan el momento antihorario de la componente vertical de la tensión, con brazo $1{,}20\,\mathrm m$, y el momento horario de la carga, con brazo $0{,}60\,\mathrm m$. En el equilibrio, ambos momentos tienen el mismo módulo.
$$
\dfrac35T\cdot1{,}20=96\cdot0{,}60
\qquad\Longrightarrow\qquad T=80\,\mathrm N.
$$
El primer miembro vale $0{,}72\,T$ y el segundo vale $57{,}6\,\mathrm{N\,m}$, por lo que $T=\dfrac{57{,}6}{0{,}72}\,\mathrm N=80\,\mathrm N$.

Las componentes de la tensión valen $-\dfrac45\cdot80=-64\,\mathrm N$ y $+\dfrac35\cdot80=+48\,\mathrm N$. La reacción de la articulación anula las sumas de las fuerzas horizontales y verticales, por lo que los balances dan una reacción de $64\,\mathrm N$ hacia la derecha y de $96-48=48\,\mathrm N$ hacia arriba. La articulación y la cuerda sostienen cada una la mitad del peso en vertical. Las componentes horizontales se compensan, es decir, suman cero, porque la cuerda tira hacia la pared y la articulación empuja hacia fuera.

::grafico{assi=0 uguale=1 linee="0,-.21 0,1.03;0,0 1.2,0;0,.90 1.2,0" punti="0,0,pieno,A;1.2,0,pieno,B" vettori=".6,0,.6,-.42,96 N;1.2,0,.78,.315,T" etichette=".6,.12,0,60 m;1.13,-.13,1,20 m" xmin=-.24 xmax=1.43 ymin=-.5 ymax=1.12 titolo="La componente vertical de T equilibra el momento de la carga respecto a la articulación A"}
:::

## Palancas

:::teorema{#leve titolo="Igualdad de los módulos de momentos opuestos"}
Una **palanca** es una barra rígida que gira alrededor de un pivote, llamado **fulcro**. El balancín y las tijeras son palancas. La palanca es *ideal* cuando se desprecia su peso y el pivote carece de rozamiento.

En una palanca ideal con pivote sin rozamiento, dos fuerzas que tienden a producir giros en sentidos opuestos se equilibran respecto al fulcro si $F_1b_1=F_2b_2$, siempre que los demás momentos sean nulos o ya estén compensados. Los símbolos $b_1$ y $b_2$ son los brazos de las dos fuerzas respecto al fulcro. Los dos momentos tienen entonces el mismo módulo y sentidos opuestos, por lo que su suma es cero.

La **fuerza resistente** es la que hay que vencer, por ejemplo el peso de una carga. La **fuerza motriz** es la que se aplica para equilibrarla. La razón entre la fuerza resistente y la fuerza motriz es la razón inversa de sus brazos. Si $F_1$ es la fuerza resistente y $F_2$ la fuerza motriz, al dividir ambos miembros de $F_1b_1=F_2b_2$ entre $F_2b_1$ se obtiene
$$
\frac{F_1}{F_2}=\frac{b_2}{b_1}.
$$
Esta razón es la **ventaja mecánica** de la palanca. Si el brazo de la fuerza motriz es el doble que el de la fuerza resistente, la ventaja mecánica vale $2$ y la fuerza motriz es la mitad de la resistente.

La reacción del fulcro se obtiene por separado, a partir del equilibrio de las fuerzas.
:::

:::esempio{titolo="Equilibrio con un fulcro que sostiene ambas fuerzas"}
Una fuerza de $45\,\mathrm N$ actúa hacia abajo a $0{,}2\,\mathrm m$ a la izquierda del fulcro. A $0{,}6\,\mathrm m$ a la derecha se aplican $15\,\mathrm N$ hacia abajo. La primera fuerza tiende a hacer girar la palanca en sentido antihorario y la segunda en sentido horario. Puesto que $45\cdot0{,}2=9$ y $15\cdot0{,}6=9$, sus momentos son $+9$ y $-9\,\mathrm{N\,m}$, con suma cero. Las dos fuerzas hacia abajo suman $60\,\mathrm N$, por lo que el fulcro aporta $60\,\mathrm N$ hacia arriba para anular la suma vertical. Su recta de acción pasa por el fulcro, de modo que la reacción tiene brazo cero y no altera la ecuación que acaba de utilizarse.
:::

::grafico{assi=0 uguale=1 linee="-1.8,0 3.8,0;-0.32,-0.55 0,0 0.32,-0.55 -0.32,-0.55" vettori="-1,0,-1,-1.8,45 N;3,0,3,-0.6,15 N;0,0,0,2.4,60 N" etichette="-0.5,0.45,0,2 m;1.65,0.45,0,6 m" xmin=-2.5 xmax=4.4 ymin=-2.3 ymax=3 titolo="Palanca con momentos opuestos y reacción del fulcro hacia arriba"}

:::esempio{titolo="Fuerzas opuestas en el mismo lado del fulcro"}
Una carga de $60\,\mathrm N$ actúa hacia abajo a $0{,}30\,\mathrm m$ a la derecha del fulcro. Una mano levanta la barra a $0{,}90\,\mathrm m$ del fulcro, en el mismo lado, con una fuerza $F$ hacia arriba. Ambos puntos de aplicación están a la derecha del fulcro y las fuerzas actúan en sentidos opuestos. La carga hace bajar el lado derecho y tiene un momento horario, por tanto negativo. La mano eleva el lado derecho, de modo que su fuerza tiene un momento positivo.
$$
0{,}90F-0{,}30\cdot60=0,\qquad F=20\,\mathrm N.
$$
El cálculo da $0{,}90\,F=18\,\mathrm{N\,m}$, por lo que $F=\dfrac{18}{0{,}90}\,\mathrm N=20\,\mathrm N$.

Al comprobar las fuerzas verticales, la mano eleva la barra con $20\,\mathrm N$ mientras que la carga empuja hacia abajo con $60\,\mathrm N$. El fulcro debe aportar los $60\,\mathrm N-20\,\mathrm N=40\,\mathrm N$ restantes hacia arriba. El sentido de los empujes en ese lado es lo que hace que los momentos sean opuestos.

::grafico{assi=0 uguale=1 linee="-.26,0 1.05,0;-.06,-.1 0,0 .06,-.1 -.06,-.1" vettori=".3,0,.3,-.3,60 N;.9,0,.9,.1,20 N;0,0,0,.2,40 N" etichette=".3,.07,0,30 m;.85,-.09,0,90 m" xmin=-.35 xmax=1.2 ymin=-.39 ymax=.32 titolo="La carga y la mano están en el mismo lado del fulcro. Sus fuerzas verticales tienen sentidos opuestos."}
:::

## Pares de fuerzas

::::teorema{#coppie titolo="Resultante nula y momento distinto de cero"}
Un **par de fuerzas** está formado por dos fuerzas paralelas con el mismo módulo $F$, sentidos opuestos y rectas de acción distintas. Las dos manos que giran un volante, una empujando hacia arriba y la otra hacia abajo, ejercen un par. La resultante es nula porque las dos fuerzas tienen el mismo módulo y sentidos opuestos. El módulo del momento, en cambio, es $F d$, donde $d$ es la distancia perpendicular entre las rectas.

:::dimostrazione
Para calcular el momento se elige un punto de la recta de acción de una de las fuerzas. Esa fuerza tiene brazo cero, por lo que su momento es nulo. La otra tiene brazo $d$, de modo que el momento total tiene módulo $Fd$.

Según la demostración del equilibrio del sólido rígido, cambiar el punto de referencia resta al momento total el momento de la resultante. Como la resultante del par es nula, el resultado es independiente de la elección del punto.
:::
::::

::grafico{assi=0 uguale=1 linee="-2,-2 -2,2;2,-2 2,2" vettori="-2,0,-2,1.6,F;2,0,2,-1.6,F" etichette="0,0.2,d" xmin=-3 xmax=3 ymin=-2.4 ymax=2.4 titolo="Fuerzas verticales opuestas separadas por una distancia d. Ambas tienden a hacer girar el cuerpo en sentido horario respecto al punto central"}

:::esempio{titolo="Suma de pares de distinto sentido"}
El primer par está formado por fuerzas verticales de módulo $35\,\mathrm N$ separadas por $0{,}40\,\mathrm m$. La fuerza de la izquierda apunta hacia abajo y la de la derecha hacia arriba, por lo que el momento es antihorario y vale $+35\cdot0{,}40=+14\,\mathrm{N\,m}$. Un segundo par de fuerzas de módulo $20\,\mathrm N$ separadas por $0{,}30\,\mathrm m$ tiende a producir un giro horario. Su contribución vale $-20\cdot0{,}30=-6\,\mathrm{N\,m}$. Cada par tiene resultante nula, por lo que juntos dan una resultante nula con momento $+14-6=+8\,\mathrm{N\,m}$. Un tercer par horario de $8\,\mathrm{N\,m}$ anularía el momento total.

::grafico{assi=0 uguale=1 linee="0,0 .4,0;.7,0 1,0" vettori="0,0,0,-.28,35 N;.4,0,.4,.28,35 N;.7,0,.7,.16,20 N;1,0,1,-.16,20 N" etichette=".2,.07,0,40 m;.85,-.08,0,30 m" xmin=-.13 xmax=1.14 ymin=-.37 ymax=.36 titolo="Par antihorario a la izquierda y horario a la derecha. Los momentos se suman con su signo."}
:::

## Vigas con dos apoyos

:::osservazione{#travi titolo="Cálculo de las reacciones"}
Un **apoyo** es un soporte sobre el que descansa la viga y que la empuja hacia arriba con una reacción vertical. Las reacciones de dos apoyos A y B se representan por $R_A$ y $R_B$.

En una viga horizontal de longitud $L$ entre dos apoyos, un único peso $P$ aplicado a una distancia $a$ del apoyo A produce una reacción $R_B=\dfrac{Pa}{L}$ en el otro apoyo si el peso de la viga es despreciable. La fórmula se obtiene tomando momentos respecto a A, lo que elimina $R_A$, porque $R_A$ se aplica en A y tiene brazo cero. El peso $P$ tiene brazo $a$ y momento horario, y la reacción $R_B$ tiene brazo $L$ y momento antihorario. La suma de los momentos es nula, por lo que
$$
R_BL-Pa=0,\qquad R_B=\frac{Pa}{L}.
$$
El equilibrio vertical $R_A+R_B-P=0$ permite obtener a continuación $R_A=P-R_B$.

Para $L=4\,\mathrm m$, $a=1\,\mathrm m$ y $P=100\,\mathrm N$ se obtiene
$$
R_B=\frac{100\,\mathrm N\cdot1\,\mathrm m}{4\,\mathrm m}=25\,\mathrm N,\qquad
R_A=100\,\mathrm N-25\,\mathrm N=75\,\mathrm N.
$$
Si la viga tiene peso propio, este se añade como fuerza vertical aplicada en su **centro de gravedad**, que es el punto en el que se considera aplicado el peso de un cuerpo. Una viga es **homogénea** cuando está hecha del mismo material y tiene el mismo espesor en todos sus tramos. Su centro de gravedad está entonces en el punto medio. Si la viga homogénea pesa $40\,\mathrm N$, se suman $20\,\mathrm N$ a cada reacción porque el peso propio actúa en el centro. Las reacciones pasan a ser $R_B=45\,\mathrm N$ y $R_A=95\,\mathrm N$.

El mismo resultado se comprueba tomando momentos respecto a B, que dan $R_A\cdot4=100\cdot3+40\cdot2=380$, en newton metro, por lo que $R_A=95\,\mathrm N$.
:::

:::esempio{titolo="Pérdida de contacto con un apoyo al aplicar una carga en voladizo"}
Una carga está **en voladizo** cuando se aplica en un tramo de la viga que sobresale más allá de un apoyo. Un **apoyo simple** solo empuja hacia arriba, porque la viga descansa sobre él sin estar fijada.

Los apoyos A y B distan $3\,\mathrm m$. Una viga de peso despreciable sobresale a la derecha de B. Una carga de $90\,\mathrm N$ está a $4\,\mathrm m$ de A, es decir, $1\,\mathrm m$ más allá de B. El momento alrededor de A exige $3R_B=90\cdot4$, por lo que $R_B=\dfrac{360}{3}\,\mathrm N=120\,\mathrm N$. El equilibrio vertical daría $R_A=90-120=-30\,\mathrm N$. En A se necesitaría una fuerza hacia abajo, que un apoyo simple no ejerce, de modo que la viga se separa de A y gira alrededor de B.

Un **contrapeso** es un peso añadido para equilibrar otro. Con un contrapeso de $60\,\mathrm N$ a $0{,}50\,\mathrm m$ de A, se añade el término $60\cdot0{,}50$ a los momentos respecto a A y el peso total pasa a ser $90\,\mathrm N+60\,\mathrm N=150\,\mathrm N$. En este caso se cumple
$$
R_B=\frac{90\cdot4+60\cdot0{,}50}{3}\,\mathrm N=130\,\mathrm N,\qquad
R_A=150\,\mathrm N-130\,\mathrm N=20\,\mathrm N.
$$
Ahora los apoyos pueden proporcionar ambas reacciones porque están dirigidas hacia arriba.

Una comprobación independiente consiste en tomar momentos respecto a B, con respecto al cual $R_A$ está a $3\,\mathrm m$ a la izquierda, la carga a $1\,\mathrm m$ a la derecha y el contrapeso a $2{,}50\,\mathrm m$ a la izquierda. Se obtiene la suma $-20\cdot3-90\cdot1+60\cdot2{,}50=-60-90+150=0$, en newton metro.

::grafico{assi=0 uguale=1 linee="-.25,0 4.32,0;-.16,-.28 0,0 .16,-.28 -.16,-.28;2.84,-.28 3,0 3.16,-.28 2.84,-.28" vettori=".5,0,.5,-.56,60 N;4,0,4,-.84,90 N" punti="0,0,pieno,A;3,0,pieno,B" etichette=".62,.24,0,50 m;2.75,.24,3 m;4.05,.24,4 m" xmin=-.55 xmax=4.7 ymin=-1.07 ymax=.55 titolo="Con el contrapeso de 60 N, ambos apoyos pueden sostener la carga situada más allá de B"}
:::

## Centro de gravedad

:::definizione{#baricentro titolo="Posición de la resultante de los pesos"}
Cada parte de un cuerpo tiene su propio peso. El **centro de gravedad**, representado por $G$, es el punto en el que se aplica el peso total para obtener el mismo momento que producen en conjunto los pesos de las distintas partes.

El peso de una masa $m$ es $P=mg$. La masa se mide en kilogramos, cuyo símbolo es $\mathrm{kg}$. La letra $g$ indica el peso de cada kilogramo y en la superficie terrestre vale aproximadamente $9{,}8\,\mathrm{N/kg}$. El campo gravitatorio es *uniforme* cuando $g$ tiene el mismo valor en todos los puntos del cuerpo. El **centro de masas** es el punto cuya posición es la media de las posiciones de las masas, en la que cada posición cuenta en proporción a su masa. En un campo uniforme, el centro de gravedad ocupa la misma posición que el centro de masas.

Una masa de $1\,\mathrm{kg}$ está fijada en $x=0$ y otra de $3\,\mathrm{kg}$ en $x=4\,\mathrm m$. La coordenada del centro de gravedad se calcula multiplicando cada masa por su posición, sumando los productos y dividiendo entre la masa total.
$$
x_G=\frac{1\,\mathrm{kg}\cdot0\,\mathrm m+3\,\mathrm{kg}\cdot4\,\mathrm m}{1\,\mathrm{kg}+3\,\mathrm{kg}}=\frac{12\,\mathrm{kg\,m}}{4\,\mathrm{kg}}=3\,\mathrm m.
$$
El centro de gravedad está más cerca de la masa mayor.

En notación algebraica se numeran las masas $m_1,m_2,\dots$ y sus posiciones $x_1,x_2,\dots$. La expresión $m_i$ indica cualquiera de estas masas y $x_i$ su posición. Para masas $m_i$ fijadas a lo largo de una recta en las posiciones $x_i$, la coordenada del centro de gravedad es $x_G=\dfrac{\sum m_i x_i}{\sum m_i}$. Una media calculada de esta forma se denomina **media ponderada**.

La fórmula se obtiene imponiendo que el peso total aplicado en $x_G$ tenga el mismo momento que la suma de los pesos individuales. Para dos masas, con los momentos calculados respecto al origen,
$$
(m_1+m_2)\,g\,x_G=m_1g\,x_1+m_2g\,x_2.
$$
El campo $g$ se simplifica porque multiplica todos los términos. Al dividir entre $m_1+m_2$ se obtiene la fórmula.

Por simetría, el punto medio es el centro de gravedad de una barra homogénea de sección constante, es decir, del mismo espesor en todos sus puntos. En efecto, a cada tramo a la izquierda del punto medio le corresponde un tramo igual a la derecha. Si se añade una masa a la derecha del centro de gravedad inicial, la media ponderada se desplaza hacia la derecha. La nueva coordenada queda comprendida entre la coordenada anterior y la de la masa añadida.
:::

:::esempio{titolo="Cómo devolver el centro de gravedad al punto medio"}
Una barra homogénea de masa $3\,\mathrm{kg}$ se extiende desde $x=0$ hasta $x=2\,\mathrm m$. Su centro de gravedad está en el punto medio, $1\,\mathrm m$. En el cálculo, la barra cuenta por tanto como una masa de $3\,\mathrm{kg}$ situada en $x=1\,\mathrm m$. Al añadir $1\,\mathrm{kg}$ al extremo derecho, en $x=2\,\mathrm m$, se obtiene
$$
x_G=\frac{3\cdot1+1\cdot2}{3+1}\,\mathrm m=1{,}25\,\mathrm m.
$$
El desplazamiento es de $1{,}25\,\mathrm m-1\,\mathrm m=0{,}25\,\mathrm m=25\,\mathrm{cm}$ (centímetros), hacia la masa añadida.

Para devolver el centro de gravedad a $x=1\,\mathrm m$ se puede añadir una masa en $x=0$. Al comprobar los momentos alrededor del punto medio, el peso de la barra tiene brazo nulo y los dos pesos añadidos tienen brazos iguales, de $1\,\mathrm m$, en lados opuestos. Sus momentos tienen sentidos opuestos y se anulan si los dos pesos son iguales. Por tanto, el equilibrio requiere otra masa de $1\,\mathrm{kg}$. Se obtiene el mismo resultado imponiendo que la media ponderada vuelva al valor inicial. En efecto, $\dfrac{1\cdot0+3\cdot1+1\cdot2}{1+3+1}\,\mathrm m=\dfrac55\,\mathrm m=1\,\mathrm m$.

En la figura, $P_a$ es el peso de la barra, aplicado en el punto medio $C$, y $P_m$ es el peso de la masa añadida en $B$.

::grafico{assi=0 uguale=1 linee="-.12,0 2.12,0" vettori="1,0,1,-.45,P_a;2,0,2,-.15" punti="0,0,pieno,O;1,0,pieno,C;1.25,0,pieno,G;2,0,pieno,B" etichette=".94,.24,1 m;1.35,-.26,1,25 m;2,.22,2 m;2.07,-.19,P_m" xmin=-.25 xmax=2.43 ymin=-.6 ymax=.42 titolo="Antes de colocar el contrapeso, G está entre el punto medio C de la barra y la masa añadida en B"}
:::

## Estabilidad y vuelco

:::teorema{#stabilita titolo="La vertical del centro de gravedad"}
La **base de apoyo** es la parte del plano delimitada por los puntos en los que un cuerpo toca el plano. En una caja es la cara inferior. La *vertical del centro de gravedad* es la recta vertical que pasa por el centro de gravedad, es decir, la recta de acción del peso.

Si solo actúan el peso y las reacciones de un apoyo horizontal, el equilibrio exige que la vertical del centro de gravedad corte la base de apoyo. Si llega al borde, el sistema se encuentra en el **umbral**, es decir, en el caso límite entre el equilibrio y el vuelco. Cuando la vertical cae más allá del borde, el peso produce un momento que tiende a volcar el cuerpo alrededor de la arista, es decir, del borde de la base alrededor del cual gira el cuerpo.

Un empuje horizontal $F$ aplicado a una altura $h$ tiene un momento $Fh$ respecto a la arista hacia la que el cuerpo tiende a girar. El brazo es $h$ porque la recta de acción del empuje es horizontal y pasa a una distancia $h$ de la arista, que está en el plano. Si el peso es $P$ y su recta de acción dista $b$ de la arista, el peso tiene un momento $Pb$ de sentido opuesto que mantiene el cuerpo apoyado. En el umbral se cumple $Fh=Pb$.

También es necesario que el rozamiento disponible sea suficiente para evitar el deslizamiento antes de alcanzar ese umbral. El **rozamiento estático** es la fuerza con la que el plano se opone al deslizamiento de un cuerpo en reposo. Su valor máximo es el producto del coeficiente de rozamiento estático por la reacción vertical del plano, como en el capítulo sobre fuerzas.
:::

:::esempio{titolo="Comparación entre deslizamiento y vuelco"}
Una caja de peso $200\,\mathrm N$ descansa sobre un plano horizontal. La vertical del centro de gravedad dista $0{,}20\,\mathrm m$ de la arista de vuelco. Con un empuje horizontal aplicado a $0{,}80\,\mathrm m$ de altura, el umbral de rotación, dado por $Fh=Pb$, se alcanza para
$$
F_{\mathrm{rib}}=\frac{200\cdot0{,}20}{0{,}80}\,\mathrm N=50\,\mathrm N.
$$
El subíndice «rib» indica el *vuelco*.

Antes del movimiento, la reacción vertical vale $200\,\mathrm N$ porque equilibra el peso. Con un coeficiente de rozamiento estático $0{,}20$, el rozamiento máximo es $0{,}20\cdot200\,\mathrm N=40\,\mathrm N$. Al aumentar lentamente el empuje, se alcanzan primero los $40\,\mathrm N$ y después los $50\,\mathrm N$, por lo que la caja empieza a deslizarse. Con un coeficiente $0{,}40$, el umbral de deslizamiento sube a $0{,}40\cdot200\,\mathrm N=80\,\mathrm N$. Como $50\,\mathrm N$ es menor que $80\,\mathrm N$, se alcanza primero el umbral de vuelco y la caja vuelca. La fórmula de los momentos determina la posible rotación, mientras que el rozamiento determina si la caja permanece en reposo el tiempo suficiente para alcanzarla.

En la gráfica, la curva $F=\dfrac{40}{h}$ representa el empuje necesario para el vuelco en función de la altura $h$ y las dos rectas horizontales son los umbrales de deslizamiento.

::grafico{f="40/x;40;80" legenda="\text{vuelco};\text{rozamiento 0,20};\text{rozamiento 0,40}" punti=".8,50,pieno,R;.8,40,pieno,S;.8,80,pieno,T" xmin=.45 xmax=1.1 ymin=30 ymax=96 nomi="h (m),F (N)" titolo="A 0,80 m, el umbral de rotación está entre los dos umbrales de deslizamiento"}
:::

:::osservazione{titolo="Cuando se inclina el plano de apoyo"}
Un plano inclinado es un plano que forma un ángulo $\theta$ con la horizontal. El lado *pendiente abajo* es el más bajo. Para una caja sobre un plano inclinado se mide $h$ perpendicularmente a la base, desde el plano hasta el centro de gravedad, y $b$ a lo largo del plano, desde la proyección ortogonal del centro de gravedad hasta el borde inferior. La **proyección ortogonal** del centro de gravedad es el punto de la base al que se llega al descender desde el centro de gravedad perpendicularmente al plano.

El peso sigue siendo vertical, por lo que, cuando el plano se inclina un ángulo $\theta$, la vertical del peso corta la base más abajo en la pendiente que la proyección ortogonal. El centro de gravedad, su proyección y el punto en el que la vertical corta la base forman un triángulo rectángulo. Uno de los catetos es $h$. El ángulo en el centro de gravedad, entre la perpendicular al plano y la vertical, es igual a $\theta$. La **tangente** de un ángulo, que se escribe $\tan\theta$, es la razón entre el cateto opuesto al ángulo y el otro cateto. Por tanto, el cateto opuesto a $\theta$, es decir, la distancia entre la proyección y el punto en el que la vertical corta la base, mide $h\tan\theta$.

El cuerpo está en el umbral cuando esta distancia es igual a $b$, porque entonces la vertical llega al borde, de modo que el umbral de vuelco es $h\tan\theta=b$. Con $h=0{,}30\,\mathrm m$ y $b=0{,}15\,\mathrm m$, la condición para alcanzar el umbral es
$$
\tan\theta=\frac{b}{h}=\frac{0{,}15}{0{,}30}=0{,}50,
$$
que corresponde a un ángulo de aproximadamente $27^\circ$.

En un plano inclinado, el deslizamiento empieza cuando $\tan\theta$ alcanza el coeficiente de rozamiento estático, porque $\tan\theta$ es la razón entre la componente del peso paralela al plano y la componente perpendicular al plano. Con un coeficiente de rozamiento estático inferior a $0{,}50$, el deslizamiento empezaría antes.
:::
