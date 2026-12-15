---
titolo: "Trabajo, energía y potencia"
sommario: "Signo del trabajo, balances de energía mecánica, rozamiento, potencia y rendimiento."
---

## Trabajo de una fuerza constante

:::definizione{#lavoro titolo="Componente a lo largo del desplazamiento"}
El **trabajo** de una fuerza es la energía que transfiere la fuerza mientras se desplaza su **punto de aplicación**, es decir, el punto del cuerpo sobre el que actúa la fuerza. Consideremos una fuerza $\vec F$ constante, es decir, cuyo módulo, dirección y sentido no cambian durante el movimiento (el **módulo** de un vector es su intensidad, que en el caso de una fuerza se mide en newtons). El desplazamiento del punto de aplicación es el vector $\Delta\vec r$ que va desde la posición inicial hasta la final (la letra griega $\Delta$, «delta», indica una variación). Si se representa por $s=|\Delta\vec r|$ el módulo del desplazamiento y por $\theta$ («theta») el ángulo que forman los dos vectores, el trabajo es
$$
W=\vec F\cdot\Delta\vec r=(F\cos\theta)s .
$$
El símbolo $\vec F\cdot\Delta\vec r$ indica el **producto escalar** de los dos vectores, es decir, el producto de los módulos por el coseno del ángulo que forman. El factor $F_s=F\cos\theta$ es la **componente** de la fuerza a lo largo del desplazamiento, es decir, la proyección de $\vec F$ sobre la recta del desplazamiento, tomada con su signo. El signo coincide con el del coseno:
- para un ángulo agudo ($\theta<90^\circ$), el coseno es positivo y, por tanto, el trabajo es positivo;
- para un ángulo obtuso ($90^\circ<\theta\le180^\circ$), el coseno es negativo y, por tanto, el trabajo es negativo;
- para $\theta=90^\circ$, el coseno vale cero y, por tanto, el trabajo es nulo.

Si el punto de aplicación permanece en reposo, $s=0$ y el trabajo es nulo incluso para una fuerza intensa. El trabajo es un **escalar**, es decir, un número con signo y sin dirección, y se mide en julios ($\mathrm J$), con $1\,\mathrm J=1\,\mathrm{N\cdot m}$. Un julio es el trabajo que realiza una fuerza de un newton en un desplazamiento de un metro en la misma dirección y sentido.

Si la fuerza y el desplazamiento se dan mediante sus componentes sobre dos ejes perpendiculares, $\vec F=(F_x,F_y)$ y $\Delta\vec r=(\Delta x,\Delta y)$, el producto escalar es la suma de los productos de las componentes correspondientes, $W=F_x\Delta x+F_y\Delta y$. Por ejemplo, con $\vec F=(6,2)\,\mathrm N$ y $\Delta\vec r=(3,-1)\,\mathrm m$ se obtiene $W=(6\cdot3-2\cdot1)\,\mathrm J=16\,\mathrm J$.

Cuando actúan varias fuerzas, el trabajo total se puede calcular de dos maneras:
- se calcula el trabajo de cada fuerza y se suman los resultados con su signo;
- se calcula primero la **resultante**, es decir, la suma vectorial de las fuerzas, y se toma su componente a lo largo del desplazamiento.

Los dos procedimientos dan el mismo valor, ya que el producto escalar es distributivo: $(\vec F_1+\vec F_2)\cdot\Delta\vec r=\vec F_1\cdot\Delta\vec r+\vec F_2\cdot\Delta\vec r$. En un plano horizontal fijo, por ejemplo, el peso y la **normal** (la fuerza que ejerce el plano perpendicularmente a su superficie) son verticales y, por tanto, perpendiculares al desplazamiento horizontal, de modo que su trabajo es cero. Sin embargo, las dos fuerzas intervienen en el equilibrio vertical, que permite obtener el valor de la normal y, por tanto, el del rozamiento.
:::

:::esempio{titolo="Tracción inclinada y resistencia horizontal"}
Una cuerda tira de una caja con una fuerza de $20\,\mathrm N$ a $60^\circ$ por encima de la horizontal. La caja recorre $4\,\mathrm m$ hacia la derecha y el rozamiento, opuesto al movimiento, vale $6\,\mathrm N$. La componente de la tensión a lo largo del desplazamiento es $20\cos 60^\circ\,\mathrm N=20\cdot0{,}5\,\mathrm N=10\,\mathrm N$, por lo que la tensión realiza un trabajo de $10\cdot4\,\mathrm J=40\,\mathrm J$. El rozamiento forma un ángulo de $180^\circ$ con el desplazamiento y realiza un trabajo de $-6\cdot4\,\mathrm J=-24\,\mathrm J$. El trabajo total (subíndice «net», es decir, neto) es
$$
W_{\mathrm{net}}=10\cdot4\,\mathrm J-6\cdot4\,\mathrm J=16\,\mathrm J.
$$
El trabajo total es positivo, por lo que aumenta la energía cinética de la caja, según establece el teorema de la energía cinética. Los $40\,\mathrm J$ aportados por la tracción superan los $24\,\mathrm J$ que resta el rozamiento con la superficie.

::grafico{assi=0 uguale=1 vettori="0,0,4,0,s;0,0,1.7,2.944,F;0,0,-1,0,f" xmin=-2 xmax=5 ymin=-1 ymax=4 titolo="La fuerza de tracción forma un ángulo de $60^\circ$ con el desplazamiento"}
:::

:::esempio{#trazione-inversa titolo="Cálculo de la tracción a partir del balance de trabajos"}
Un trineo recorre horizontalmente $6\,\mathrm m$, arrastrado por una cuerda inclinada $60^\circ$ respecto a la horizontal, mientras una resistencia constante de $4\,\mathrm N$ se opone al movimiento. El trabajo total es $36\,\mathrm J$ y se busca la tensión $F$ de la cuerda. El trabajo de la resistencia vale $-4\cdot6\,\mathrm J=-24\,\mathrm J$. El trabajo total es la suma de los dos trabajos, por lo que la tracción realiza un trabajo de $36\,\mathrm J-(-24\,\mathrm J)=60\,\mathrm J$. Al dividir entre el desplazamiento y luego entre $\cos60^\circ=0{,}5$ se obtiene:
$$
F\cos60^\circ=\dfrac{60\,\mathrm J}{6\,\mathrm m}=10\,\mathrm N,\qquad F=20\,\mathrm N.
$$
El balance da la componente horizontal y para hallar el módulo también se necesita el ángulo. Una cuerda perpendicular al desplazamiento realizaría un trabajo nulo para cualquier módulo de la tensión, de modo que el trabajo total no podría valer $36\,\mathrm J$.

Para una fuerza constante, la suma de los trabajos a lo largo de varios tramos es igual al trabajo calculado con el **desplazamiento neto**, es decir, el vector que va desde el punto de partida hasta el de llegada. Esto se debe a la propiedad distributiva: $\vec F\cdot\Delta\vec r_1+\vec F\cdot\Delta\vec r_2+\vec F\cdot\Delta\vec r_3=\vec F\cdot(\Delta\vec r_1+\Delta\vec r_2+\Delta\vec r_3)$. En el dibujo, el recorrido consta de $4\,\mathrm m$ hacia la derecha, $3\,\mathrm m$ hacia arriba y $3\,\mathrm m$ hacia la izquierda. El primer tramo y el último se compensan en tres metros, por lo que el desplazamiento neto de A a B tiene componentes $(1,3)\,\mathrm m$. La longitud recorrida, $10\,\mathrm m$, se utiliza en cambio para calcular el trabajo de una resistencia siempre opuesta al movimiento, porque esa fuerza cambia de sentido con el movimiento y, por tanto, no es constante.

::grafico{assi=0 uguale=1 vettori="0,0,4,0;4,0,4,3;4,3,1,3" segmenti="0,0,1,3" punti="0,0,pieno,A;1,3,pieno,B" xmin=-.52 xmax=4.51 ymin=-.50 ymax=3.56 titolo="La línea discontinua une los extremos A y B. La suma de los desplazamientos de cada tramo coincide con este vector."}
:::

## El trabajo en las gráficas

:::osservazione{#lavoro-variabile titolo="Área bajo la gráfica de fuerza frente a posición"}
Consideremos un movimiento rectilíneo a lo largo del eje $x$ con una componente $F_x$ de la fuerza que varía de un punto a otro. En un tramo pequeño $\Delta x$, la fuerza es casi constante, por lo que el trabajo en ese tramo es aproximadamente $F_x\,\Delta x$, es decir, el área de un rectángulo estrecho de base $\Delta x$ y altura $F_x$. Al sumar los rectángulos y hacerlos cada vez más estrechos, la suma se convierte en el **área con signo** entre la gráfica de $F_x$ y el eje de posiciones. «Con signo» significa que a cada región le corresponde un signo. En un movimiento en el sentido de los valores crecientes de $x$:
- las regiones situadas por encima del eje, donde $F_x>0$, se cuentan con signo positivo;
- las regiones situadas por debajo del eje, donde $F_x<0$, se cuentan con signo negativo.

Si se recorre el mismo tramo en sentido opuesto, los desplazamientos $\Delta x$ son negativos, por lo que el trabajo correspondiente a la misma ley $F_x(x)$ cambia de signo.

En la gráfica de fuerza frente a posición, la coordenada horizontal es la posición. En cambio, el área bajo una gráfica de fuerza frente a tiempo representa el **impulso**, es decir, la suma de los productos de la fuerza por la duración, porque sus unidades son $\mathrm{N\cdot s}$ en lugar de $\mathrm{N\cdot m}$. Cuando la gráfica $F_x$-$x$ se compone de tramos rectilíneos, el área se calcula mediante triángulos, rectángulos y trapecios. A los tramos de fuerza constante les corresponden rectángulos. En un tramo en el que la fuerza aumenta linealmente de $2$ a $4\,\mathrm N$ a lo largo de $3\,\mathrm m$, la región es un trapecio y el trabajo es la base por la media de las dos alturas, $\dfrac{(2+4)\cdot3}{2}\,\mathrm J=9\,\mathrm J$.
:::

:::esempio{titolo="Regiones de signos opuestos"}
De $0$ a $2\,\mathrm m$, la fuerza pasa linealmente de cero a $6\,\mathrm N$. De $2$ a $4\,\mathrm m$ vale $-1\,\mathrm N$. El primer tramo forma un triángulo por encima del eje de área $\dfrac{2\cdot6}{2}\,\mathrm J=6\,\mathrm J$. El rectángulo situado por debajo del eje aporta $-1\cdot2\,\mathrm J=-2\,\mathrm J$. La suma algebraica es, por tanto, $6\,\mathrm J-2\,\mathrm J=4\,\mathrm J$. El salto instantáneo de la fuerza en $x=2\,\mathrm m$ no añade trabajo, porque se produce en una sola posición y la región correspondiente tiene una base nula.

::grafico{linee="0,0 2,6;2,-1 4,-1" area="3*x;0;0;2|-1;0;2;4" punti="2,6,pieno;4,-1,pieno" xmin=0 xmax=5 ymin=-3 ymax=7 nomi="x (m),F_x (N)" titolo="El triángulo aporta $+6\,\mathrm J$ y el rectángulo $-2\,\mathrm J$"}
:::

:::esempio{#lavoro-accumulato titolo="Punto en el que se anula el trabajo acumulado"}
Una corredera avanza de $x=0$ a $x=6\,\mathrm m$ mientras la fuerza a lo largo del eje sigue la ley $F_x=(6-2x)\,\mathrm N$, con el valor de $x$ expresado en metros. El **trabajo acumulado** hasta una posición es el trabajo realizado desde el punto de partida hasta esa posición. La fuerza se anula donde $6-2x=0$, es decir, en $x=3\,\mathrm m$. Hasta ese punto, la gráfica forma un triángulo por encima del eje de base $3\,\mathrm m$ y altura $6\,\mathrm N$, por lo que el trabajo acumulado aumenta en $\dfrac{3\cdot6}{2}\,\mathrm J=9\,\mathrm J$. De $3$ a $6\,\mathrm m$, la fuerza es negativa y forma un triángulo igual por debajo del eje que aporta $-9\,\mathrm J$. Al final, el trabajo total es $9\,\mathrm J-9\,\mathrm J=0$. El trabajo acumulado aumenta mientras la fuerza es positiva y disminuye cuando la fuerza es negativa, por lo que alcanza su máximo donde la fuerza se anula y vuelve a cero donde las dos áreas se compensan.

::grafico{linee="0,6 6,-6" area="6-2*x;0;0;3|0;6-2*x;3;6" punti="0,6,pieno;3,0,pieno;6,-6,pieno" xmin=0 xmax=7 ymin=-7 ymax=8 nomi="x (m),F_x (N)" titolo="El trabajo acumulado aumenta hasta los 3 m y vuelve a cero a los 6 m"}

La misma regla de las áreas se aplica a otros pares de magnitudes. La unidad del área es el producto de las unidades de la **ordenada** (eje vertical) y de la **abscisa** (eje horizontal) e indica qué se está sumando. Un vatio por un segundo es un julio.

| Gráfica | Unidad del área | Magnitud |
| --- | --- | --- |
| $F_x$ frente a $x$ | $\mathrm{N\,m}$ | Trabajo |
| $F_x$ frente a $t$ | $\mathrm{N\,s}$ | Impulso |
| $P$ frente a $t$ | $\mathrm{W\,s}$ | Energía transferida |
:::

## Energía cinética

:::teorema{#energia-cinetica titolo="Teorema de la energía cinética"}
La **energía cinética** es la energía que posee un cuerpo por estar en movimiento. Para un **punto material** (un cuerpo cuyas dimensiones se desprecian) de masa $m$ constante, se cumple $K=\dfrac12mv^2$, donde $v$ es el módulo de la velocidad en metros por segundo. Una velocidad en $\mathrm{km/h}$ se convierte a $\mathrm{m/s}$ dividiendo entre $3{,}6$, porque $1\,\mathrm{km/h}=\dfrac{1000\,\mathrm m}{3600\,\mathrm s}$. Por ejemplo, $18\,\mathrm{km/h}=5\,\mathrm{m/s}$. Si la velocidad se da mediante sus componentes sobre dos ejes perpendiculares, por el teorema de Pitágoras $v^2=v_x^2+v_y^2$. La **cantidad de movimiento** de un cuerpo es el vector $\vec p=m\vec v$, de módulo $p=mv$. Al sustituir $v=\dfrac pm$ en la expresión de la energía cinética se obtiene $K=\dfrac{p^2}{2m}$. Por ejemplo, con $p=6\,\mathrm{kg\cdot m/s}$ y $m=2\,\mathrm{kg}$ se tiene $K=\dfrac{6^2}{2\cdot2}\,\mathrm J=9\,\mathrm J$.

El **teorema de la energía cinética** establece que, en un sistema de referencia inercial (un sistema de referencia en el que se cumple el principio de inercia), el trabajo de la resultante entre dos posiciones es igual a la variación de la energía cinética:
$$
W_{\mathrm{tot}}=K_f-K_i.
$$
Los subíndices $i$ y $f$ indican el estado inicial y el final. El teorema se demuestra para una fuerza constante a lo largo de un eje, con el mismo sentido positivo para la fuerza, el desplazamiento y la velocidad. Por la segunda ley de la dinámica, la resultante vale $ma$, por lo que su trabajo es $W_{\mathrm{tot}}=ma\Delta x$. En el movimiento uniformemente acelerado se cumple la ley $v_f^2-v_i^2=2a\Delta x$. Al multiplicar ambos miembros por $\dfrac12m$ se deduce $ma\Delta x=\dfrac12m(v_f^2-v_i^2)=K_f-K_i$. Para una fuerza variable se aplica el mismo razonamiento en intervalos breves, en los que la fuerza es casi constante. Al sumar los resultados de los intervalos, cada energía cinética intermedia aparece una vez como energía final y otra como energía inicial, por lo que se cancela y queda $K_f-K_i$.

La energía cinética es positiva para un cuerpo en movimiento y depende de la velocidad medida en el sistema de referencia elegido. En un sistema que se mueve con velocidad constante $\vec u$, la velocidad del cuerpo es $\vec v-\vec u$. Por ejemplo, un carrito que se mueve a $9\,\mathrm{m/s}$, visto desde un tren que viaja a $4\,\mathrm{m/s}$ en el mismo sentido, tiene una velocidad de $5\,\mathrm{m/s}$. Dos velocidades de igual módulo y sentidos opuestos dan la misma $K$, porque $v$ aparece al cuadrado. Si el trabajo total es nulo, entonces $K_f=K_i$, por lo que los módulos de las velocidades inicial y final coinciden. En cambio, el sentido puede cambiar, como en una curva recorrida con **rapidez** (el módulo de la velocidad) constante. En ese caso, la fuerza resultante es perpendicular a la velocidad en cada instante, por lo que no realiza trabajo y solo cambia la dirección del movimiento.
:::

:::esempio{titolo="Detención con una fuerza constante"}
Un carrito de $4\,\mathrm{kg}$ se mueve a $5\,\mathrm{m/s}$ y una fuerza resistente de $10\,\mathrm N$ lo detiene. La energía inicial es $\dfrac12\cdot4\cdot5^2\,\mathrm J=50\,\mathrm J$ y la final es cero. La fuerza se opone al desplazamiento $d$, por lo que el trabajo resistente es $-10d$ en julios cuando $d$ se expresa en metros. Por el teorema de la energía cinética, este trabajo es igual a $K_f-K_i=-50\,\mathrm J$, de modo que $-10d=-50$ da $d=5\,\mathrm m$. Con la masa y la fuerza fijas, la distancia de frenado es proporcional a la energía inicial, es decir, a $v^2$, por lo que al duplicar la velocidad se cuadruplica la distancia de frenado. Esta predicción deja de ser válida si la fuerza resistente cambia durante el frenado. La gráfica muestra la parábola $K=2v^2$ de este carrito (SI indica el Sistema Internacional de Unidades).

::grafico{f="2*x^2" punti="5,50,pieno,A;0,0,pieno,B" xmin=0 xmax=6 ymin=0 ymax=74 nomi="v (m/s),K (J)" titolo="Para este carrito, $K=2v^2$ en unidades del SI"}
:::

:::esempio{#frenata-parziale titolo="Frenado interrumpido a mitad del recorrido"}
Una fuerza resistente constante de módulo $F$ detendría un cuerpo en $12\,\mathrm m$. Por el teorema de la energía cinética, su trabajo a lo largo de esos $12\,\mathrm m$, es decir, $-F\cdot12\,\mathrm m$, es igual a $-K_i$. Después de $6\,\mathrm m$, el trabajo resistente es $-F\cdot6\,\mathrm m$, la mitad de ese valor, por lo que queda la mitad de la energía cinética inicial. La energía cinética es proporcional a $v^2$, por lo que el cociente de las velocidades es la raíz cuadrada del cociente de las energías:
$$
\dfrac{K}{K_i}=\dfrac{1}{2},\qquad \dfrac{v}{v_i}=\dfrac{1}{\sqrt 2}.
$$
La distancia que queda sigue siendo la mitad de la distancia de frenado, pero la velocidad es $\dfrac{1}{\sqrt2}\simeq0{,}71$ veces la inicial, aproximadamente el setenta por ciento. El resultado es válido incluso sin conocer la fuerza ni la masa, siempre que la resistencia sea constante a lo largo del tramo.

::grafico{curve="t,1-t/12,0,12;t,sqrt(1-t/12),0,12" punti="6,.5,pieno;6,.707107,pieno" segmenti="6,0,6,.707107" xmin=0 xmax=13 ymin=0 ymax=1.15 nomi="s (m),fracción" legenda="K/K_i;v/v_i" titolo="A mitad del recorrido de frenado queda la mitad de la energía cinética. El módulo de la velocidad es aproximadamente el 71% del inicial."}
:::

## Fuerzas conservativas y energía potencial

:::definizione{#potenziale titolo="Energía asociada a la configuración"}
Una fuerza es **conservativa** si el trabajo que realiza entre dos **configuraciones** (las posiciones de los cuerpos del sistema) depende únicamente de la configuración inicial y de la final, con independencia del camino seguido. El peso y la fuerza de un muelle son conservativos. El rozamiento no lo es, porque el valor absoluto de su trabajo aumenta con la longitud del recorrido. A cada configuración se le asigna una **energía potencial** $U$, elegida de modo que el trabajo de la fuerza conservativa sea el opuesto de la variación $\Delta U=U_f-U_i$:
$$
W_c=-\Delta U .
$$
Cuando la fuerza realiza un trabajo positivo, la energía potencial disminuye en la misma cantidad. En un recorrido cerrado, la configuración final coincide con la inicial, por lo que $\Delta U=0$ y el trabajo total de la fuerza conservativa es nulo. El nivel cero de $U$ se elige libremente. Un cambio del nivel cero desplaza todos los valores de $U$ en la misma cantidad y deja invariables las diferencias $\Delta U$ y el trabajo.

Cerca de la superficie terrestre, la gravedad es aproximadamente **uniforme**, es decir, tiene el mismo valor $g=9{,}81\,\mathrm{m/s^2}$ en todos los puntos (en los ejercicios también se usa $10\,\mathrm{m/s^2}$). Para el sistema cuerpo-Tierra se utiliza $U_g=mgh$, donde $h$ es la altura respecto al nivel elegido como cero. Por debajo de ese nivel, la altura $h$ es negativa y $U_g$ también es negativa. Si el cuerpo sube, $U_g$ aumenta y el peso realiza un trabajo negativo. Si el cuerpo baja, $U_g$ disminuye y el peso realiza un trabajo positivo. En la fórmula solo interviene el desnivel vertical, que en una rampa de longitud $s$ e inclinación $\alpha$ («alfa») vale $h=s\sin\alpha$. La fórmula se puede utilizar para trayectorias mucho más cortas que el radio terrestre, de unos $6400\,\mathrm{km}$. A distancias mayores, $g$ cambia apreciablemente con la altura y se utiliza el potencial gravitatorio del capítulo sobre gravitación.

Un muelle ideal ejerce la fuerza $F_x=-kx$ (ley de Hooke), donde $k$ es la **constante elástica**, en $\mathrm{N/m}$, y $x$ es la deformación respecto a la **longitud natural**, es decir, la longitud del muelle en reposo. La deformación es positiva en un alargamiento y negativa en una compresión. El signo menos indica que la fuerza se opone a la deformación. La gráfica de $F_x$ es una recta que pasa por el origen, por lo que de $x=0$ a $x=d$ la región comprendida entre la recta y el eje es un triángulo de base $d$ y altura $-kd$. El trabajo del muelle de $x=0$ a $x=d$ es, por tanto, $-\dfrac12 kd^2$. Como $W_c=-\Delta U$, se deduce $U_e=\dfrac12 kx^2$, tomando el cero en la longitud natural. Un alargamiento y una compresión de igual módulo almacenan la misma energía, porque la deformación aparece al cuadrado. En cambio, las fuerzas elásticas asociadas tienen signos opuestos.
:::

:::esempio{titolo="De la compresión al alargamiento"}
Para $k=200\,\mathrm{N/m}$, las configuraciones $x=-0{,}10\,\mathrm m$ y $x=+0{,}10\,\mathrm m$ tienen ambas una energía elástica de $\dfrac12\cdot200\cdot0{,}10^2\,\mathrm J=1\,\mathrm J$. Durante el recorrido, el muelle primero recupera su longitud natural y realiza un trabajo de $+1\,\mathrm J$, luego se alarga y realiza un trabajo de $-1\,\mathrm J$. El trabajo total del muelle es cero, porque la energía potencial tiene el mismo valor en los dos extremos, aunque cambie en cada tramo. En la gráfica, los puntos A y B, en $-10$ y $+10\,\mathrm{cm}$, se encuentran a la misma altura sobre la parábola.

::grafico{f=".01*x^2" punti="-10,1,pieno,A;10,1,pieno,B" xmin=-18 xmax=18 ymin=0 ymax=3.5 nomi="x (cm),Uₑ (J)" titolo="Las dos deformaciones tienen la misma energía elástica"}
:::

:::osservazione{#molla-verticale titolo="Posición de equilibrio de un muelle vertical"}
Consideremos una masa $m$ suspendida de un muelle vertical. Se toma el alargamiento $x$ como positivo hacia abajo y se fija el cero de la energía gravitatoria en la longitud natural. Cuando el muelle se alarga $x$, la masa se encuentra a una altura $-x$, por lo que $U_g=-mgx$. El **potencial total**, es decir, la suma de las energías elástica y gravitatoria, es
$$
U=\dfrac{1}{2}kx^2-mgx
  =\dfrac{1}{2}k\left(x-\dfrac{mg}{k}\right)^2-\dfrac{(mg)^2}{2k}.
$$
La segunda expresión se verifica desarrollando el cuadrado, que da $\dfrac12kx^2-mgx+\dfrac{(mg)^2}{2k}$, y restando el último término. El primer término de la segunda expresión nunca es negativo y se anula para $x=\dfrac{mg}{k}$, por lo que el mínimo se encuentra en $x=\dfrac{mg}{k}$. En ese punto $kx=mg$, es decir, la fuerza elástica compensa el peso. Las configuraciones equidistantes de este punto tienen el mismo potencial total. Para los cálculos se puede fijar el cero del potencial total en el mínimo sumando a todos los valores la constante $\dfrac{(mg)^2}{2k}$. Así se conserva la misma diferencia de energía entre configuraciones, porque la constante aparece tanto al principio como al final.

Con $k=200\,\mathrm{N/m}$, una masa $3\,\mathrm{kg}$ y $g=10\,\mathrm{m/s^2}$, el equilibrio se encuentra en $\dfrac{3\cdot10}{200}\,\mathrm m=0{,}15\,\mathrm m=15\,\mathrm{cm}$. En $5\,\mathrm{cm}$ y en $25\,\mathrm{cm}$ el potencial es el mismo, con el cero elegido en la longitud natural:
$$
\begin{aligned}
U(0{,}05\,\mathrm m)&=\left(100\cdot0{,}05^2-30\cdot0{,}05\right)\mathrm J=(0{,}25-1{,}5)\,\mathrm J=-1{,}25\,\mathrm J,\\[6pt]
U(0{,}25\,\mathrm m)&=\left(100\cdot0{,}25^2-30\cdot0{,}25\right)\mathrm J=(6{,}25-7{,}5)\,\mathrm J=-1{,}25\,\mathrm J.
\end{aligned}
$$
En el mínimo E, el potencial vale $-\dfrac{30^2}{2\cdot200}\,\mathrm J=-2{,}25\,\mathrm J$.

::grafico{f=".01*x^2-.3*x" punti="5,-1.25,pieno;15,-2.25,pieno,E;25,-1.25,pieno" segmenti="5,-1.25,25,-1.25;15,0,15,-2.25" xmin=0 xmax=34 ymin=-2.75 ymax=2 nomi="x (cm),U (J)" titolo="El potencial total tiene un mínimo en E, por debajo de la posición correspondiente a la longitud natural. Los puntos equidistantes de E tienen la misma energía."}
:::

## Conservación y disipación

:::teorema{#bilancio-energia titolo="Balance de energía mecánica"}
La **energía mecánica** de un sistema es la suma de su energía cinética y de las energías potenciales elegidas para describirlo, $E=K+U$. El trabajo total se divide en dos partes, el trabajo $W_c$ de las fuerzas conservativas y el trabajo $W_{\mathrm{nc}}$ de las demás fuerzas, llamadas no conservativas (rozamiento, empujes, tensiones). El teorema de la energía cinética da la primera igualdad. Al sustituir $W_c=-\Delta U$ y pasar $\Delta U$ al primer miembro se obtiene la segunda:
$$
\Delta K=W_c+W_{\mathrm{nc}},
\qquad
\Delta(K+U)=W_{\mathrm{nc}}.
$$
Primero se eligen el sistema y las configuraciones inicial y final, y después se decide qué interacciones se incluyen en $U$. Cada fuerza se cuenta una sola vez. Si la gravedad ya está incluida en $U_g$, añadir el trabajo del peso al segundo miembro supondría contar dos veces la misma transferencia. Si la suma de todos los trabajos no conservativos es nula, $E_i=E_f$, es decir, la energía mecánica se **conserva**. La normal de una guía fija es perpendicular al desplazamiento en cada instante, por lo que no realiza trabajo ni interviene en el balance. Para un cuerpo que desciende un desnivel $h$ sin rozamiento y parte del reposo, $K_i=0$ y $U$ disminuye en $mgh$, por lo que el balance da $\dfrac12mv^2=mgh$. La masa aparece en ambos miembros y se simplifica, de modo que queda $v=\sqrt{2gh}$. Si el cuerpo parte con velocidad $v_i$, el mismo balance da $v_f^2=v_i^2+2gh$.

El **rozamiento cinético** es la fuerza que ejerce una superficie sobre un cuerpo que se desliza sobre ella. Tiene sentido opuesto al movimiento y módulo $\mu_dN$, donde $\mu_d$ («mu sub de») es el coeficiente de rozamiento cinético, un número sin unidades, y $N$ es el módulo de la normal. El rozamiento cinético con una superficie fija disipa energía mecánica, es decir, la transforma en energía interna de los cuerpos en contacto, que se calientan. En una superficie horizontal, si las únicas fuerzas verticales son el peso y la normal, el equilibrio vertical da $N=mg$ y el trabajo del rozamiento a lo largo de un recorrido de longitud $s$ vale $W_{\mathrm{attr}}=-\mu_dmg\,s$. En un recorrido de ida y vuelta, por ejemplo, el rozamiento cambia de sentido junto con el movimiento y su trabajo es negativo en ambos tramos. En un recorrido compuesto por tramos distintos se calcula este trabajo en cada tramo con su longitud y la normal correspondiente, y después se suman los resultados. Cuando el plano tiene una inclinación $\alpha$ y ninguna otra fuerza tiene componente perpendicular al plano, $N=mg\cos\alpha$. En cambio, si una fuerza tira del cuerpo con una componente vertical $F_y$ hacia arriba, la normal sobre un plano horizontal se reduce a $N=mg-F_y$. Un trabajo no conservativo también puede ser positivo, como el de una persona que empuja una caja. En el balance se tiene en cuenta la suma de todos los trabajos no conservativos.
:::

:::esempio{titolo="Recorrido con un tramo disipativo"}
Un carrito de $2\,\mathrm{kg}$ parte del reposo y desciende $3\,\mathrm m$ sin rozamiento. En un tramo horizontal posterior, el rozamiento realiza un trabajo de $-12\,\mathrm J$. Con $g=9{,}81\,\mathrm{m/s^2}$, durante el descenso la energía potencial disminuye en $mgh=2\cdot9{,}81\cdot3\,\mathrm J=58{,}86\,\mathrm J$. El carrito parte del reposo y no hay rozamiento, por lo que al final del descenso su energía cinética vale $58{,}86\,\mathrm J$. Tras el tramo horizontal quedan $(58{,}86-12)\,\mathrm J=46{,}86\,\mathrm J$ de energía cinética. Con $m=2\,\mathrm{kg}$ se tiene $K=\dfrac12\cdot2\cdot v^2=v^2$ en unidades del SI, por lo que $v=\sqrt{46{,}86}\,\mathrm{m/s}\simeq6{,}85\,\mathrm{m/s}$. Si el valor absoluto del trabajo resistente dado superara $58{,}86\,\mathrm J$, el carrito se detendría antes del punto final. En ese caso, el balance daría una energía cinética negativa y una raíz de argumento negativo indica que ese punto no es alcanzable en las condiciones del problema.

::grafico{linee="0,3 3,0 6,0" punti="0,3,pieno,A;3,0,pieno,B;6,0,pieno,C" xmin=-.6 xmax=6.7 ymin=-.8 ymax=3.9 nomi="s,h (m)" titolo="El descenso de A a B precede al tramo disipativo de B a C. La posición horizontal es esquemática"}
:::

:::esempio{#contorno-sistema titolo="Rozamiento, límites del sistema y energía térmica"}
Un patín parte con $50\,\mathrm J$ de energía cinética y termina un tramo horizontal con $32\,\mathrm J$, por lo que su energía cinética varía en $(32-50)\,\mathrm J=-18\,\mathrm J$. El balance depende de qué cuerpos se incluyan en el sistema.
- Si el sistema se limita al patín, tratado como un punto material, el teorema de la energía cinética asigna a la resultante un trabajo de $-18\,\mathrm J$. Si la única fuerza que realiza trabajo es el rozamiento de la pista, el trabajo resistente tiene ese valor.
- Si el sistema incluye el patín y la pista y los intercambios con el exterior son despreciables, la pérdida de energía mecánica de $18\,\mathrm J$ corresponde a un aumento de la **energía interna** del conjunto, es decir, de la energía de agitación de las partículas de los dos cuerpos, que se observa como un aumento de temperatura.

Si una fuerza externa también realiza un trabajo sobre el sistema, el aumento de energía interna es la pérdida de energía mecánica más ese trabajo. El balance energético determina el aumento total. Para establecer cuánto se calienta cada cuerpo se necesita información sobre el contacto y los materiales.
:::

:::esempio{#vincolo-guida titolo="Energía y contacto en una guía circular"}
Una bolita puntiforme parte del reposo a una altura $H$ respecto al punto más bajo de una guía circular interior de radio $R$, es decir, un carril en forma de círculo vertical que se recorre por dentro. La guía es fija y lisa (sin rozamiento), por lo que la normal no realiza trabajo y la energía mecánica se conserva. En el punto más alto, situado a una altura $2R$, la normal y el peso apuntan hacia el centro. En un movimiento circular, la resultante hacia el centro es igual a la masa por la aceleración centrípeta $\dfrac{v^2}{R}$, por lo que en el punto más alto $N+mg=\dfrac{mv^2}{R}$. Cuando la bolita está a punto de perder el contacto, la normal vale cero, por lo que $\dfrac{v^2}{R}=g$, es decir, $v^2=gR$. El balance energético desde el punto de partida hasta el punto más alto, dividido entre la masa, da $gH=2gR+\dfrac{v^2}{2}$. Al sustituir $v^2=gR$ se obtiene $gH=2gR+\dfrac{gR}{2}=\dfrac{5gR}{2}$, de donde se deduce $H_{\rm min}=\dfrac{5R}{2}$. Durante la vuelta, la rapidez es mínima en el punto más alto, por lo que allí la fuerza necesaria hacia el centro es mínima, mientras que la componente del peso hacia el centro es máxima. Por eso la normal es mínima en el punto más alto y es este el que determina el requisito de contacto. El balance energético determina la rapidez, mientras que la ecuación en la dirección del radio establece si la guía puede ejercer la fuerza necesaria.

::grafico{assi=0 uguale=1 linee="-3,2.5 -2.65,2.5;-1.08,0 0,0" curve="-2.65+1.57*t,2.5*(1-3*t^2+2*t^3),0,1;cos(t),1+sin(t),0,6.283185" segmenti="-3,0,-.15,0;-2.95,0,-2.95,2.5;0,1,1,1" vettori="0,2,0,1.39,mg" punti="-2.65,2.5,pieno,A;0,2,pieno;0,0,pieno" etichette="-2.85,1.52,H;.44,1.08,R" xmin=-3.45 xmax=1.45 ymin=-.28 ymax=2.88 titolo="En el límite de contacto en el punto más alto solo queda el peso en la dirección del radio. Las alturas se miden desde el punto más bajo."}
:::

## Potencia y rendimiento

:::definizione{#potenza titolo="Ritmo de transferencia de energía"}
La **potencia** es la energía transferida, o el trabajo realizado, por unidad de tiempo. La **potencia media** de una transferencia durante un intervalo de duración $\Delta t$ es $P_m=\dfrac{W}{\Delta t}$. La potencia instantánea de una fuerza es el producto escalar $P=\vec F\cdot\vec v=Fv\cos\theta$, donde $\theta$ es el ángulo entre la fuerza y la velocidad. En un intervalo breve, el desplazamiento es $\Delta\vec r\simeq\vec v\,\Delta t$, por lo que el trabajo es $\vec F\cdot\Delta\vec r\simeq\vec F\cdot\vec v\,\Delta t$, y al dividir entre $\Delta t$ se obtiene $\vec F\cdot\vec v$. El signo depende de la componente de la fuerza en la dirección de la velocidad. Una resistencia aplicada cuando el cuerpo se mueve aporta una potencia mecánica negativa. El **vatio** ($\mathrm W$) equivale a un julio por segundo. El **kilovatio hora** ($\mathrm{kWh}$) mide energía, porque multiplica una potencia por un tiempo, y vale $1000\,\mathrm W\cdot3600\,\mathrm s=3{,}6\cdot10^6\,\mathrm J$.

El **rendimiento** $\eta$ («eta») de una máquina es el cociente entre la energía útil que suministra la máquina y la energía que recibe en el mismo intervalo, $\eta=\dfrac{E_{\text{útil}}}{E_{\mathrm{suministrada}}}$. Al escribir el cociente se especifica qué transferencias se incluyen en el numerador. El rendimiento es un número sin unidades, no superior a $1$, y también se expresa en porcentaje. Para una máquina que trabaja en **régimen estacionario**, es decir, siempre en las mismas condiciones, se puede utilizar el cociente de las potencias medias, puesto que ambas se refieren al mismo tiempo. Un rendimiento del $80\%$ significa que la parte útil es $0{,}80$ veces la energía recibida. Si se conoce la parte útil, la energía de entrada se obtiene dividiendo entre $0{,}80$. Si la energía pasa por dos máquinas sucesivamente, la salida de la primera es la entrada de la segunda, por lo que el rendimiento global es el producto de los dos rendimientos. Por ejemplo, con $0{,}90$ y $0{,}50$ se obtiene $0{,}90\cdot0{,}50=0{,}45$.
:::

:::esempio{titolo="Potencia necesaria durante el ascenso"}
Un montacargas eleva a velocidad constante una masa de $50\,\mathrm{kg}$ a una altura de $8\,\mathrm m$ en $10\,\mathrm s$. A velocidad constante, la energía cinética no cambia, por lo que el trabajo útil es el aumento de energía potencial. Con $g=9{,}81\,\mathrm{m/s^2}$, el trabajo útil es $mgh=50\cdot9{,}81\cdot8\,\mathrm J=3924\,\mathrm J$ y la potencia útil media es $\dfrac{3924\,\mathrm J}{10\,\mathrm s}=392{,}4\,\mathrm W$. Si el rendimiento global vale $0{,}75$, la potencia de entrada debe ser $\dfrac{392{,}4\,\mathrm W}{0{,}75}=523{,}2\,\mathrm W$. La diferencia de $(523{,}2-392{,}4)\,\mathrm W=130{,}8\,\mathrm W$ es la potencia que no se traduce en una elevación de la masa. En una fase con aceleración, la variación de la energía cinética sería un término adicional del trabajo útil.
:::

:::esempio{#potenza-ciclo titolo="Potencia media en las fases de un ciclo"}
Una máquina suministra $300\,\mathrm W$ durante $4\,\mathrm s$ y después permanece parada durante $6\,\mathrm s$, sin transferencias útiles en el intervalo de pausa. El trabajo útil del ciclo es $300\cdot4\,\mathrm J=1200\,\mathrm J$. La potencia media debe referirse a los diez segundos totales, incluida la pausa.
$$
P_m=\dfrac{300\cdot4\,\mathrm J}{10\,\mathrm s}=120\,\mathrm W.
$$
Una máquina que produjera constantemente $120\,\mathrm W$ suministraría la misma energía, $1200\,\mathrm J$, al cabo de un ciclo. Sin embargo, en los cuatro primeros segundos su energía útil sería $120\cdot4\,\mathrm J=480\,\mathrm J$, menor que los $1200\,\mathrm J$ de la primera máquina. La equivalencia entre potencias medias se refiere, por tanto, solo a los extremos del intervalo en el que se calcula la media. En la gráfica, la energía es el área bajo la curva de potencia y los dos rectángulos tienen la misma área.

::grafico{linee="0,300 4,300;4,0 10,0" area="300;0;0;4" segmenti="0,120,10,120;4,0,4,300" xmin=0 xmax=11 ymin=0 ymax=330 nomi="t (s),P (W)" titolo="El área del rectángulo que llega hasta los 4 s equivale a la correspondiente a 120 W durante los 10 s completos."}
:::
