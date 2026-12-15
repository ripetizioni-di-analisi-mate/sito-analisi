---
titolo: "Cantidad de movimiento y choques"
sommario: "Impulso, centro de masas y leyes de conservación en los choques elásticos e inelásticos."
---

## Cantidad de movimiento

:::definizione{#quantita-moto titolo="Vector cantidad de movimiento"}
Un **sistema de referencia inercial** es aquel en el que se cumple la primera ley de Newton. Un cuerpo sobre el que no actúan fuerzas permanece en reposo o se mueve con movimiento rectilíneo uniforme. El suelo de un laboratorio es, con muy buena aproximación, un sistema de referencia inercial.

En un sistema de referencia inercial, un cuerpo de masa $m$ y velocidad $\vec v$ tiene una **cantidad de movimiento**
$$
\vec p=m\vec v.
$$
La cantidad de movimiento es un vector, es decir, una magnitud con un módulo (un valor positivo), una dirección y un sentido. La masa es positiva, por lo que $\vec p$ tiene la misma dirección y el mismo sentido que $\vec v$ y su módulo es $p=mv$. La unidad de medida es el kilogramo metro por segundo, $\mathrm{kg\cdot m/s}$.

En una dimensión, es decir, para movimientos a lo largo de una recta, se elige un eje con un sentido positivo. La **componente** $v_x$ de la velocidad vale $+v$ si el cuerpo se mueve en sentido positivo y $-v$ si se mueve en sentido contrario. La componente de la cantidad de movimiento es $p_x=mv_x$ y tiene el mismo signo que $v_x$. Si se usa un mismo eje para todos los cuerpos, las componentes de signos opuestos se restan al calcular el total.

La cantidad de movimiento de un sistema, es decir, de un conjunto de cuerpos, es la suma vectorial de las cantidades de movimiento de cada cuerpo.
$$
\vec P=\sum_jm_j\vec v_j=m_1\vec v_1+m_2\vec v_2+\dots
$$
El símbolo $\sum$ (sigma mayúscula) indica una suma y el índice $j$ numera los cuerpos. Dos cuerpos pueden tener $\vec P=0$ y estar ambos en movimiento si sus cantidades de movimiento tienen el mismo módulo y sentidos opuestos. En ese caso las energías cinéticas $K=\dfrac12mv^2$ son ambas positivas porque contienen el cuadrado de la velocidad y su suma sigue siendo positiva. Por tanto, las dos magnitudes proporcionan información distinta. La cantidad de movimiento es un vector y tiene en cuenta el sentido de los movimientos. La energía cinética es un **escalar**, es decir, un número sin dirección, y es una suma de términos que nunca son negativos.

La cantidad de movimiento depende del sistema de referencia porque la velocidad de un cuerpo depende de quién la mida. Si un observador se mueve con velocidad $\vec u$ respecto al suelo, la velocidad del cuerpo que mide es $\vec v\,'=\vec v-\vec u$. Por ejemplo, un ciclista que circula a $10\,\mathrm{m/s}$, visto por un observador que se mueve en el mismo sentido a $4\,\mathrm{m/s}$, tiene una velocidad $6\,\mathrm{m/s}$. Por tanto, para comparar los datos de todos los cuerpos se utiliza un único sistema de referencia, por lo general el suelo del laboratorio.

Un sistema es **cerrado** si no entra ni sale ningún cuerpo, por lo que su masa total $M$ se mantiene constante. Dos observadores inerciales atribuyen a $\vec P$ valores distintos porque cada velocidad cambia en $\vec u$ y, por tanto, $\vec P\,'=\vec P-M\vec u$. En un sistema cerrado el término $M\vec u$ es el mismo en todo instante, por lo que ambos observadores miden la misma variación de $\vec P$ entre dos instantes.
:::

:::esempio{titolo="Esferas en ejes perpendiculares"}
Una esfera de $2\,\mathrm{kg}$ avanza hacia el este a $3\,\mathrm{m/s}$ y otra de $1\,\mathrm{kg}$ avanza hacia el norte a $8\,\mathrm{m/s}$. Se toma el eje $x$ positivo hacia el este y el eje $y$ positivo hacia el norte.
- Para la primera esfera se tiene $\vec p_1=(2\cdot3,\;0)\,\mathrm{kg\cdot m/s}=(6,0)\,\mathrm{kg\cdot m/s}$.
- Para la segunda esfera se tiene $\vec p_2=(0,\;1\cdot8)\,\mathrm{kg\cdot m/s}=(0,8)\,\mathrm{kg\cdot m/s}$.

El total se obtiene sumando componente a componente, por lo que $\vec P=(6,8)\,\mathrm{kg\cdot m/s}$. Los ejes son perpendiculares y, por el teorema de Pitágoras, el módulo del total es $\sqrt{6^2+8^2}\,\mathrm{kg\cdot m/s}=\sqrt{100}\,\mathrm{kg\cdot m/s}=10\,\mathrm{kg\cdot m/s}$. La suma de los módulos, $14\,\mathrm{kg\cdot m/s}$, solo sería el módulo del total si los dos vectores fueran paralelos y del mismo sentido.

::grafico{uguale=1 vettori="0,0,6,0,p_1;6,0,6,8,p_2;0,0,6,8,P" xmin=-2 xmax=9 ymin=-2 ymax=10 nomi="pₓ (kg·m/s),pᵧ (kg·m/s)" titolo="El vector que apunta al norte se añade al extremo del vector que apunta al este"}
:::

:::esempio{titolo="Impulso cuando solo cambia la dirección"}
Una canica de $0{,}50\,\mathrm{kg}$ entra en una curva con una velocidad de $6\,\mathrm{m/s}$ hacia el este y sale de ella con la misma rapidez hacia el norte. La **rapidez** es el módulo de la velocidad. Si se toman como positivos el este y el norte, la cantidad de movimiento tiene un módulo de $0{,}50\cdot6\,\mathrm{kg\cdot m/s}=3\,\mathrm{kg\cdot m/s}$ tanto al principio como al final y se cumple
$$
\vec p_i=(3,0)\,\mathrm{kg\cdot m/s},\qquad
\vec p_f=(0,3)\,\mathrm{kg\cdot m/s}.
$$
La variación se calcula restando componente a componente.
$$
\Delta\vec p=\vec p_f-\vec p_i=(0-3,\;3-0)\,\mathrm{kg\cdot m/s}=(-3,3)\,\mathrm{kg\cdot m/s}.
$$
La componente $x$ es negativa y la componente $y$ es positiva, por lo que la variación apunta hacia el noroeste. Su módulo vale $\sqrt{3^2+3^2}\,\mathrm{kg\cdot m/s}$. La energía cinética vale $\dfrac12\cdot0{,}50\cdot6^2\,\mathrm J=9\,\mathrm J$ tanto al principio como al final. La diferencia entre los módulos vale cero, mientras que $\Delta\vec p$ tiene un módulo de $3\sqrt 2\,\mathrm{kg\cdot m/s}$. Por tanto, la variación de la cantidad de movimiento se obtiene restando las componentes de los vectores, no sus módulos.

En la figura, la flecha $J$ va del extremo de $\vec p_i$ al extremo de $\vec p_f$ y representa la variación $\Delta\vec p$, que recibe el nombre de impulso.

::grafico{vettori="0,0,3,0,p_i;0,0,0,3,p_f;3,0,0,3,J" uguale=1 xmin=-1 xmax=4 ymin=-1 ymax=4 nomi="pₓ,pᵧ" titolo="El impulso une el extremo del vector cantidad de movimiento inicial con el del vector cantidad de movimiento final. Unidades en kg·m/s."}
:::

## Impulso

:::teorema{#impulso titolo="Impulso y variación de la cantidad de movimiento"}
El **impulso** de una fuerza constante $\vec F$ que actúa durante un intervalo de tiempo $\Delta t$ (se lee «delta t») es el vector $\vec J=\vec F\,\Delta t$, con la misma dirección y el mismo sentido que la fuerza. La **resultante** $\vec F_{\mathrm{tot}}$ es la suma vectorial de todas las fuerzas que actúan sobre el cuerpo.

Para un cuerpo de masa constante, el impulso de la resultante entre dos instantes es igual a la variación de la cantidad de movimiento. Si la resultante es constante, la aceleración es constante y vale $\vec a=\dfrac{\vec v_f-\vec v_i}{\Delta t}$. Por la segunda ley de Newton, $\vec F_{\mathrm{tot}}=m\vec a$, se tiene entonces
$$
\vec J=\vec F_{\mathrm{tot}}\Delta t
      =m\vec a\,\Delta t=m(\vec v_f-\vec v_i)=\vec p_f-\vec p_i.
$$
La unidad del impulso es el newton segundo, $\mathrm{N\cdot s}$. Un newton equivale a $1\,\mathrm{kg\cdot m/s^2}$, por lo que $1\,\mathrm{N\cdot s}=1\,\mathrm{kg\cdot m/s}$, la unidad de la cantidad de movimiento.

Si la fuerza varía con el tiempo, se divide el intervalo en tramos breves en los que la fuerza es casi constante y se suman los impulsos de cada tramo. En una dimensión, en la gráfica de la componente $F_x$ en función del tiempo, el impulso de un tramo breve es el área de un rectángulo estrecho de base $\Delta t$ y altura $F_x$. Por tanto, el impulso total es el **área con signo** entre la gráfica $F_x(t)$ y el eje del tiempo. Las áreas por encima del eje, donde la fuerza es positiva, se cuentan con signo positivo. Las áreas por debajo del eje, donde la fuerza es negativa, se cuentan con signo negativo.

El impulso obtenido a partir de $\Delta\vec p$ es el impulso de la resultante, es decir, de todas las fuerzas en conjunto. Para aislar la contribución de una sola fuerza hacen falta datos adicionales sobre las demás fuerzas.

La **fuerza media** es la fuerza constante que produciría el mismo impulso en el mismo intervalo.
$$
\vec F_m=\frac{\Delta\vec p}{\Delta t}.
$$
Para una misma variación de la cantidad de movimiento, un tiempo más largo da una fuerza media de menor módulo. Esto explica el uso de amortiguadores y superficies deformables, que prolongan el tiempo de detención. El valor medio solo depende de la variación y de la duración, mientras que el **pico**, es decir, el valor máximo de la fuerza, depende de cómo cambia la fuerza en cada instante.
:::

:::esempio{titolo="Rebote y detención"}
Se toma como positivo el sentido de llegada. Una pelota de $0{,}20\,\mathrm{kg}$ llega a $5\,\mathrm{m/s}$, por lo que $v_i=+5\,\mathrm{m/s}$, y rebota a $3\,\mathrm{m/s}$ en sentido contrario, por lo que $v_f=-3\,\mathrm{m/s}$. Por tanto,
$$
J_x=m(v_f-v_i)=0{,}20\cdot(-3-5)\,\mathrm{N\cdot s}=0{,}20\cdot(-8)\,\mathrm{N\cdot s}=-1{,}6\,\mathrm{N\cdot s}.
$$
Si la pelota solo se hubiera detenido, la componente final habría sido cero y el impulso, $0{,}20\cdot(0-5)\,\mathrm{N\cdot s}=-1\,\mathrm{N\cdot s}$. El rebote requiere un impulso de mayor módulo porque la velocidad pasa de $+5$ a $0$ y después de $0$ a $-3\,\mathrm{m/s}$, de modo que cambia en total $8\,\mathrm{m/s}$ en vez de $5\,\mathrm{m/s}$.

::grafico{assi=0 vettori="0,1,5,1,v_i;0,0,-3,0,v_f" xmin=-4 xmax=6 ymin=-.8 ymax=2 titolo="El sentido positivo es hacia la derecha. Las longitudes representan los módulos de las dos velocidades"}
:::

:::esempio{titolo="Cómo separar el impulso de contacto del impulso del peso"}
Una pelota de masa $0{,}20\,\mathrm{kg}$ se mueve en vertical. El sentido positivo del eje es hacia arriba. La pelota llega al suelo con $v_i=-4\,\mathrm{m/s}$ y sale con $v_f=+3\,\mathrm{m/s}$. El contacto dura $0{,}020\,\mathrm s$, la resistencia del aire es despreciable y $g=10\,\mathrm{m/s^2}$.

La variación de la cantidad de movimiento vale
$$
\Delta p=m(v_f-v_i)=0{,}20\cdot\big(3-(-4)\big)\,\mathrm{N\cdot s}=0{,}20\cdot7\,\mathrm{N\cdot s}=1{,}4\,\mathrm{N\cdot s}.
$$
Durante el contacto actúan dos fuerzas, el peso y la fuerza del suelo, por lo que $\Delta p$ es la suma de sus impulsos. El peso vale $mg$ y se dirige hacia abajo, así que su impulso es $-mg\,\Delta t=-0{,}20\cdot10\cdot0{,}020\,\mathrm{N\cdot s}=-0{,}04\,\mathrm{N\cdot s}$. El impulso del suelo se obtiene restando del impulso total la contribución del peso.
$$
J_{\mathrm{pav}}=\Delta p-(-mg\,\Delta t)
                 =1{,}4+0{,}04=1{,}44\,\mathrm{N\cdot s}.
$$
El peso resta una pequeña parte de la cantidad de movimiento dirigida hacia arriba, por lo que el suelo debe proporcionar un impulso positivo ligeramente superior a la variación medida.
:::

:::esempio{titolo="Impulso a partir de cuatro muestras de un sensor"}
Un sensor registra la componente de la resultante a lo largo de un carril en cuatro instantes. Entre dos lecturas se aproxima la fuerza mediante el segmento que las une. La duración total es $0{,}20\,\mathrm s$.

| $t$ (s) | $F_x$ (N) | Intervalo siguiente |
| ---: | ---: | :--- |
| 0 | 0 | subida |
| 0,05 | 24 | bajada hasta cero |
| 0,15 | 0 | corrección negativa |
| 0,20 | −8 | fin de la medición |

::grafico{linee="0,0 50,24 150,0 200,-8" area=".48*x;0;0;50|36-.24*x;0;50;150|0;24-.16*x;150;200" punti="50,24,pieno;150,0,pieno;200,-8,pieno" xmin=0 xmax=250 ymin=-12 ymax=28 nomi="t (ms),Fₓ (N)" titolo="La gráfica utiliza milisegundos. El tramo negativo comienza a los 150 ms."}

En la gráfica el tiempo se expresa en milisegundos ($1\,\mathrm{ms}=0{,}001\,\mathrm s$). Las tres áreas son triángulos y el área de un triángulo es la mitad del producto de la base por la altura.
- De $0$ a $0{,}05\,\mathrm s$ se obtiene $\dfrac12\cdot0{,}05\cdot24\,\mathrm{N\cdot s}=0{,}60\,\mathrm{N\cdot s}$.
- De $0{,}05$ a $0{,}15\,\mathrm s$ se obtiene $\dfrac12\cdot0{,}10\cdot24\,\mathrm{N\cdot s}=1{,}20\,\mathrm{N\cdot s}$.
- De $0{,}15$ a $0{,}20\,\mathrm s$, por debajo del eje, se obtiene $\dfrac12\cdot0{,}05\cdot(-8)\,\mathrm{N\cdot s}=-0{,}20\,\mathrm{N\cdot s}$.

El total vale $(0{,}60+1{,}20-0{,}20)\,\mathrm{N\cdot s}=1{,}60\,\mathrm{N\cdot s}$. La fuerza media es $\dfrac{1{,}60}{0{,}20}\,\mathrm N=8\,\mathrm N$, inferior a la lectura máxima de $24\,\mathrm N$. El sensor solo registra cuatro valores, por lo que un pico entre dos lecturas quedaría fuera del modelo por segmentos y cambiaría la estimación. Con lecturas más próximas entre sí se mide el pico.
:::

## Sistemas aislados

:::teorema{#conservazione-moto titolo="Balance de la cantidad de movimiento total"}
Un sistema es el conjunto de cuerpos que se decide estudiar de forma conjunta, por ejemplo, dos carritos que chocan. En un sistema cerrado las fuerzas se dividen en dos grupos.
- Las **fuerzas internas** son las que un cuerpo del sistema ejerce sobre otro cuerpo del sistema.
- Las **fuerzas externas** son las que ejercen cuerpos que no forman parte del sistema, como la Tierra (el peso), el suelo o el aire.

Por la tercera ley de Newton (principio de acción y reacción), las fuerzas internas se presentan en pares de fuerzas iguales y opuestas y actúan durante el mismo tiempo, por lo que sus impulsos también se oponen por pares. Para cada cuerpo, la variación de la cantidad de movimiento es la suma del impulso interno y del impulso externo que recibe. Al sumar estas ecuaciones para todos los cuerpos, los impulsos internos se cancelan por pares, por lo que
$$
\vec P_f-\vec P_i=\vec J_{\mathrm{est}} .
$$
Un sistema se denomina **aislado** cuando el impulso externo total es nulo. En ese caso $\vec P_f=\vec P_i$, es decir, la cantidad de movimiento total se conserva. El mismo balance se aplica a una sola componente. Si el impulso externo a lo largo de un eje es nulo, la componente del total a lo largo de ese eje se conserva. En un carril horizontal, el peso y la **normal** (la fuerza con la que el carril sostiene el carrito, perpendicular al carril) son verticales, por lo que sus impulsos son verticales. Si se desprecia el rozamiento, el impulso externo a lo largo del carril es nulo y, por tanto, la componente a lo largo del carril se conserva aunque actúen fuerzas verticales sobre los carritos.

Un **choque** es una interacción breve entre dos cuerpos durante la cual estos intercambian fuerzas internas muy intensas. En un intervalo tan breve el impulso de las fuerzas externas suele ser pequeño en comparación con el impulso intercambiado entre los cuerpos y en ese caso se desprecia. Se comparan los impulsos, es decir, los productos de fuerza por tiempo, y no solo las fuerzas. Durante el contacto cambian las cantidades de movimiento de cada cuerpo. Su suma se conserva siempre que el sistema incluya todos los cuerpos que interactúan y se consideren las componentes para las que el impulso externo es despreciable.
:::

:::esempio{titolo="Comprobación de la hipótesis de aislamiento"}
Durante un choque de $0{,}010\,\mathrm s$, un carrito recibe de otro un impulso de módulo $3\,\mathrm{N\cdot s}$. La resistencia externa total vale como máximo $2\,\mathrm N$, por lo que el módulo de su impulso sobre el sistema es como máximo $2\cdot0{,}010\,\mathrm{N\cdot s}=0{,}020\,\mathrm{N\cdot s}$.

Se compara este impulso con el intercambiado entre los carritos y se obtiene $\dfrac{0{,}020}{3}\approx0{,}0067$, es decir, aproximadamente el $0{,}67\%$. Por tanto, el error que se comete al igualar las cantidades de movimiento totales antes y después del choque es inferior al uno por ciento del impulso intercambiado. En cambio, si el total está próximo a cero, el mismo impulso externo puede representar una fracción mucho mayor del total.

Con el mismo intercambio interno de $3\,\mathrm{N\cdot s}$ y un choque de distinta duración, la misma precisión del uno por ciento exige un impulso externo de como máximo $0{,}01\cdot3\,\mathrm{N\cdot s}=0{,}03\,\mathrm{N\cdot s}$. Con una fuerza de $2\,\mathrm N$ este impulso se alcanza al cabo de $\dfrac{0{,}03}{2}\,\mathrm s=0{,}015\,\mathrm s=15\,\mathrm{ms}$. Por tanto, la aproximación se mantiene dentro del uno por ciento para choques que duran hasta $15\,\mathrm{ms}$.

En la figura el impulso se expresa en milinewton segundo ($1\,\mathrm{mN\cdot s}=0{,}001\,\mathrm{N\cdot s}$) y el punto $A$ corresponde al choque de $10\,\mathrm{ms}$.

::grafico{linee="0,0 25,50;0,30 25,30" punti="10,20,pieno,A;15,30,pieno,B" xmin=0 xmax=30 ymin=0 ymax=55 nomi="t (ms),J (mN·s)" titolo="La recta creciente es el límite externo. El umbral de 30 mN·s, equivalente a 0,03 N·s, se alcanza a los 15 ms."}
:::

:::esempio{titolo="Una pared pasa de un lado al otro del límite del sistema"}
Un carrito de $2\,\mathrm{kg}$ se dirige a $3\,\mathrm{m/s}$ hacia una pared y rebota a $2\,\mathrm{m/s}$ en sentido contrario. Se elige como positivo el sentido que apunta hacia la pared, por lo que
$$
\Delta p=m(v_f-v_i)=2\cdot(-2-3)\,\mathrm{kg\cdot m/s}=-10\,\mathrm{N\cdot s}.
$$
- Si el sistema solo incluye el carrito, la fuerza de la pared es externa. El impulso de $-10\,\mathrm{N\cdot s}$ procede del exterior y cambia la cantidad de movimiento del sistema.
- Si el sistema incluye también la pared y la Tierra a la que está fijada, la misma fuerza de contacto es interna. Por la tercera ley de Newton, el conjunto pared-Tierra recibe un impulso de $+10\,\mathrm{N\cdot s}$ que compensa la variación del carrito.

La masa de la Tierra es de aproximadamente $6\cdot10^{24}\,\mathrm{kg}$, por lo que la variación de su velocidad es demasiado pequeña para observarla.

En la figura, la línea vertical es la pared. La flecha $J_1$ representa el impulso sobre el carrito, hacia la izquierda, y la flecha $J_2$, el impulso sobre la pared, hacia la derecha.

::grafico{assi=0 vettori="0,1,-3,1,J₁;0,0,3,0,J₂" linee="0,-.5 0,1.5" xmin=-5 xmax=5 ymin=-.8 ymax=1.8 titolo="Interacción entre el carrito y la pared. Los dos impulsos de contacto tienen el mismo módulo y sentidos opuestos."}
:::

## Centro de masas

:::definizione{#centro-massa titolo="Coordenadas y movimiento medio ponderado"}
La **media ponderada** de varios valores se calcula multiplicando cada valor por su peso, sumando los productos y dividiendo por la suma de los pesos. El **centro de masas** de un sistema es el punto cuya posición es la media de las posiciones de los cuerpos ponderada por sus masas. Si $\vec r_j$ es la posición del cuerpo $j$ y $M=\sum_jm_j$ es la masa total, se tiene
$$
\vec r_{CM}=\frac{\sum_jm_j\vec r_j}{M}.
$$
En una dimensión, con dos cuerpos, la coordenada es $x_{CM}=\dfrac{m_1x_1+m_2x_2}{m_1+m_2}$. La coordenada del centro de masas está comprendida entre las coordenadas mínima y máxima de los cuerpos. Si hay dos cuerpos, el centro de masas está más cerca del de mayor masa.

Entre dos instantes cada cuerpo se desplaza $\Delta\vec r_j$ y las masas no cambian, por lo que el centro de masas se desplaza $\Delta\vec r_{CM}=\dfrac{\sum_jm_j\Delta\vec r_j}{M}$. Al dividir por $\Delta t$ se obtiene la velocidad del centro de masas.
$$
\vec v_{CM}=\frac{\sum_jm_j\vec v_j}{M}=\frac{\vec P}{M}.
$$
Por tanto, si la masa total es constante y el impulso externo es nulo, $\vec P$ es constante y, en consecuencia, también lo es la velocidad del centro de masas. Durante un choque las velocidades individuales cambian, mientras que el centro de masas continúa con la misma velocidad. El **sistema de referencia del centro de masas** es el que se mueve con velocidad $\vec v_{CM}$. En él se resta $\vec v_{CM}$ de cada velocidad, por lo que la cantidad de movimiento total vale $\vec P-M\vec v_{CM}=0$. Este sistema de referencia simplifica el estudio de los choques elásticos.
:::

:::esempio{titolo="Una media que tiene en cuenta las masas"}
Una masa de $2\,\mathrm{kg}$ se encuentra en $x=0$ y una masa de $6\,\mathrm{kg}$ se encuentra en $x=4\,\mathrm m$. La coordenada del centro de masas es
$$
x_{CM}=\frac{2\cdot0+6\cdot4}{2+6}\,\mathrm m=\frac{24}{8}\,\mathrm m=3\,\mathrm m.
$$
El centro de masas dista $3\,\mathrm m$ de la masa menor y $1\,\mathrm m$ de la masa mayor.

Si se desplaza el origen tres metros hacia la derecha, cada coordenada disminuye $3\,\mathrm m$, por lo que las dos coordenadas pasan a ser $-3\,\mathrm m$ y $1\,\mathrm m$. El centro de masas tiene ahora la coordenada $\dfrac{2\cdot(-3)+6\cdot1}{8}\,\mathrm m=0$. El punto físico es el mismo y solo cambian las coordenadas.

::grafico{assi=0 linee="-0.4,0 4.58,0;0,-.14 0,.14;3,-.14 3,.14;4,-.14 4,.14" vettori="4.58,0,4.99,0" punti="0,0,pieno;3,0,pieno;4,0,pieno" etichette="-.08,.42,m₁;2.86,.42,CM;3.91,.42,m₂;-.03,-.38,0;2.95,-.38,3;3.95,-.38,4;4.5,.42,x (m)" xmin=-.65 xmax=5.25 ymin=-.65 ymax=.77 titolo="El centro de masas está más cerca de la masa mayor"}
:::

:::esempio{titolo="Desplazamiento interno sobre una plataforma libre"}
Una persona de $60\,\mathrm{kg}$ y una plataforma de $40\,\mathrm{kg}$ están inicialmente en reposo. El suelo es liso, es decir, sin rozamiento, y la persona camina $2\,\mathrm m$ respecto a la plataforma. Se toma como positivo el sentido en el que camina la persona y se denota por $d$ el desplazamiento con signo de la plataforma respecto al suelo, en metros. Respecto al suelo, el desplazamiento de la persona es la suma de su avance y del desplazamiento de la plataforma, es decir, $d+2$.

Sobre el sistema formado por la persona y la plataforma no actúan fuerzas horizontales externas y el sistema parte del reposo, por lo que el centro de masas permanece en reposo. Su desplazamiento es $\dfrac{60(d+2)+40d}{100}$, así que el numerador es cero.
$$
60(d+2)+40d=0,\qquad 100d+120=0,\qquad d=-1{,}2\,\mathrm m.
$$
La plataforma retrocede $1{,}2\,\mathrm m$ y el desplazamiento de la persona respecto al suelo vale $(-1{,}2+2)\,\mathrm m=+0{,}8\,\mathrm m$. Los dos desplazamientos multiplicados por las masas dan $60\cdot0{,}8=48$ y $40\cdot(-1{,}2)=-48$, por lo que se compensan exactamente.

::grafico{assi=0 linee="-1.55,-.33 1.34,-.33;-1.2,-.42 -1.2,-.24;0,-.42 0,-.24;.8,-.42 .8,-.24;-1.2,0 0,0;0,.9 .8,.9" vettori="0,.25,-1.2,.25,d;0,1.15,.8,1.15,Δx;1.34,-.33,1.6,-.33" etichette="-1.35,-.65,−1,2;-.03,-.65,0;.71,-.65,0,8;1.16,-.66,x (m)" xmin=-1.75 xmax=1.85 ymin=-.92 ymax=1.67 titolo="Los desplazamientos respecto al suelo son −1,2 m para la plataforma y +0,8 m para la persona."}
:::

:::osservazione{titolo="Uso del centro de masas de un cuerpo extenso"}
Una barra es **uniforme** si su masa se distribuye por igual a lo largo de toda su longitud, en cuyo caso su centro de masas es el punto medio. Una **carga puntual** es un cuerpo lo bastante pequeño como para tratarlo como un punto. Para calcular el centro de masas de una barra uniforme y una carga puntual se concentra toda la masa de la barra en su punto medio. Esta sustitución conserva el numerador de la media ponderada porque la suma de las contribuciones de los pequeños elementos de la barra es igual a la masa de la barra multiplicada por la coordenada del punto medio. Si la barra mide $4\,\mathrm m$ y va de cero a cuatro metros, su masa se sitúa en $x=2\,\mathrm m$. Por ejemplo, con una barra de $3\,\mathrm{kg}$ y una carga de $1\,\mathrm{kg}$ en $x=4\,\mathrm m$ se obtiene $x_{CM}=\dfrac{3\cdot2+1\cdot4}{3+1}\,\mathrm m=2{,}5\,\mathrm m$. En una barra más densa en un extremo, el centro de masas no coincide con el punto medio, por lo que primero hay que conocer o medir su posición.
:::

## Choque completamente inelástico y retroceso

:::teorema{#anelastico titolo="Cuerpos acoplados y separación"}
Un choque es **completamente inelástico** cuando los dos cuerpos permanecen unidos después del choque y, por tanto, tienen la misma velocidad final $\vec v_f$. Si se desprecia el impulso externo durante el choque, la cantidad de movimiento se conserva, es decir, $m_1\vec v_{1i}+m_2\vec v_{2i}=(m_1+m_2)\vec v_f$. Al dividir por la masa total se obtiene
$$
\vec v_f=\frac{m_1\vec v_{1i}+m_2\vec v_{2i}}{m_1+m_2}.
$$
Esta fórmula es la misma que la de la velocidad del centro de masas, por lo que la velocidad final coincide con la velocidad inicial del centro de masas.

La **velocidad relativa** de los dos cuerpos es la diferencia entre sus velocidades, $\vec v_{1i}-\vec v_{2i}$, es decir, la velocidad del primer cuerpo vista desde el segundo. La energía cinética inicial comprende la energía del movimiento común y la del movimiento relativo de los dos cuerpos. Cuando los cuerpos se acoplan, la velocidad relativa se hace cero y desaparece la parte correspondiente al movimiento relativo. La diferencia se manifiesta en deformaciones, calentamiento y otras transferencias de energía. Solo sería válido conservar la energía cinética además de la cantidad de movimiento si la velocidad relativa inicial fuera nula, es decir, si en el modelo no hubiera ningún choque.

El **retroceso** es el movimiento hacia atrás de un cuerpo que empuja a otro y lo aleja, como una barca desde la que se salta. Se consideran dos cuerpos inicialmente en reposo que se separan con impulso externo nulo. El total inicial es cero y debe seguir siendo cero, por lo que $m_1\vec v_1+m_2\vec v_2=0$, es decir, $m_1\vec v_1=-m_2\vec v_2$. Las dos cantidades de movimiento tienen el mismo módulo y sentidos opuestos, de modo que el cuerpo más ligero adquiere la velocidad de mayor módulo. Como $v=\dfrac pm$, la energía cinética también se escribe
$$
K=\frac12mv^2=\frac{p^2}{2m},
$$
por lo que, a igualdad de módulo de la cantidad de movimiento, el cuerpo más ligero también tiene la mayor energía cinética. La energía cinética final es positiva aunque la inicial sea cero porque se transforma energía interna, por ejemplo, cuando se suelta un muelle previamente comprimido entre los cuerpos.
:::

:::esempio{titolo="Acoplamiento con movimientos en sentidos opuestos"}
Un carrito de $3\,\mathrm{kg}$ se mueve hacia la derecha a $4\,\mathrm{m/s}$ y otro de $2\,\mathrm{kg}$ hacia la izquierda a $1\,\mathrm{m/s}$. Con el eje positivo hacia la derecha, antes del choque el total es
$$
P=\big(3\cdot4+2\cdot(-1)\big)\,\mathrm{kg\cdot m/s}=(12-2)\,\mathrm{kg\cdot m/s}=10\,\mathrm{kg\cdot m/s}.
$$
Después de acoplarse, los dos carritos forman un cuerpo de $5\,\mathrm{kg}$ con la misma cantidad de movimiento, por lo que se mueven hacia la derecha a $\dfrac{10}{5}\,\mathrm{m/s}=2\,\mathrm{m/s}$.

La energía cinética inicial vale $\dfrac12\cdot3\cdot4^2\,\mathrm J+\dfrac12\cdot2\cdot1^2\,\mathrm J=24\,\mathrm J+1\,\mathrm J=25\,\mathrm J$ y la final vale $\dfrac12\cdot5\cdot2^2\,\mathrm J=10\,\mathrm J$. Por tanto, se pierden $15\,\mathrm J$ de energía cinética, mientras que la cantidad de movimiento vale $10\,\mathrm{kg\cdot m/s}$ antes y después.

::grafico{assi=0 vettori="0,1.5,4,1.5,u₁;0,1,-1,1,u₂;0,0,2,0,v" xmin=-2 xmax=5 ymin=-.7 ymax=2.1 titolo="Antes del acoplamiento los movimientos tienen sentidos opuestos. Arriba, las velocidades iniciales. Abajo, la velocidad común."}
:::

:::osservazione{titolo="Cuánta energía cinética puede perderse en un acoplamiento"}
Sean $u_1$ y $u_2$ las velocidades con signo antes del choque y $V$ la velocidad del centro de masas, con $M=m_1+m_2$. Cada velocidad se escribe como $u_j=V+(u_j-V)$, es decir, la velocidad del centro de masas más la velocidad respecto al centro de masas. Al desarrollar el cuadrado del binomio,
$$
\frac12m_ju_j^2=\frac12m_jV^2+m_jV(u_j-V)+\frac12m_j(u_j-V)^2.
$$
Al sumar para los dos cuerpos se obtiene
$$
K_i=\frac{1}{2}(m_1+m_2)V^2+
    \frac{1}{2}m_1(u_1-V)^2+\frac{1}{2}m_2(u_2-V)^2.
$$
Los términos cruzados se anulan, ya que su suma es $V\big[m_1(u_1-V)+m_2(u_2-V)\big]$ y $m_1(u_1-V)+m_2(u_2-V)=m_1u_1+m_2u_2-MV=0$ por la definición de $V$. Si el sistema está aislado, $V$ se conserva y el primer término permanece igual. Después del acoplamiento ambos cuerpos tienen velocidad $V$, por lo que los dos términos del movimiento relativo se hacen cero. La energía cinética que queda es la del movimiento común, $\dfrac12MV^2$. Por ejemplo, si ambos cuerpos ya tenían la misma velocidad, los términos relativos también eran nulos antes del contacto y no se pierde energía.

Para dos cuerpos, las velocidades respecto al centro de masas son
$$
u_1-V=u_1-\frac{m_1u_1+m_2u_2}{M}=\frac{m_2(u_1-u_2)}{M},\qquad
u_2-V=-\frac{m_1(u_1-u_2)}{M}.
$$
Al sustituir en los dos términos relativos y sacar $\dfrac{m_1m_2(m_1+m_2)}{2M^2}=\dfrac{m_1m_2}{2M}$ como factor común, la pérdida en un acoplamiento es
$$
\Delta K_{\mathrm{perdida}}=\frac12\,\frac{m_1m_2}{M}(u_1-u_2)^2.
$$
La pérdida crece con el cuadrado de la velocidad relativa, por lo que al duplicar la velocidad relativa la pérdida se multiplica por cuatro. En el ejemplo de los dos carritos el factor que precede al cuadrado vale $\dfrac12\cdot\dfrac{3\cdot2}{5}\,\mathrm{kg}=0{,}60\,\mathrm{kg}$ y la velocidad de acercamiento vale $\big(4-(-1)\big)\,\mathrm{m/s}=5\,\mathrm{m/s}$, por lo que $\Delta K_{\mathrm{perdida}}=0{,}60\cdot5^2\,\mathrm J=15\,\mathrm J$, como en el cálculo directo.

En la figura, la curva es $\Delta K=0{,}6\,\Delta v^2$, donde $\Delta v$ es la velocidad relativa, y el punto $A$ corresponde al ejemplo.

::grafico{f="0.6*x^2" legenda=0 xmin=0 xmax=6 ymin=0 ymax=24 punti="0,0,pieno;5,15,pieno,A" nomi="Δv (m/s),ΔK (J)" titolo="Al ampliar el caso a distintas velocidades relativas, los 15 J del ejemplo corresponden al punto A."}
:::

## Choques elásticos

:::teorema{#elastico titolo="Dos leyes de conservación y velocidad relativa"}
Un choque es **elástico** cuando en un sistema aislado se conservan tanto la cantidad de movimiento total como la energía cinética total. En una dimensión se denotan por $u_1,u_2$ las velocidades iniciales y por $v_1,v_2$ las finales, todas con signo. Las dos leyes de conservación son $m_1u_1+m_2u_2=m_1v_1+m_2v_2$ y $\dfrac12m_1u_1^2+\dfrac12m_2u_2^2=\dfrac12m_1v_1^2+\dfrac12m_2v_2^2$. Al pasar al primer miembro los términos del primer cuerpo y multiplicar la segunda ecuación por $2$, se obtiene
$$
m_1(u_1-v_1)=m_2(v_2-u_2),\qquad
m_1(u_1^2-v_1^2)=m_2(v_2^2-u_2^2).
$$
En la segunda ecuación se utiliza la diferencia de cuadrados $a^2-b^2=(a-b)(a+b)$, por lo que $m_1(u_1-v_1)(u_1+v_1)=m_2(v_2-u_2)(v_2+u_2)$. En un choque efectivo, con intercambio de cantidad de movimiento, el primer cuerpo cambia de velocidad, de modo que $u_1-v_1\neq0$ y se puede dividir la segunda ecuación por la primera. Resulta $u_1+v_1=v_2+u_2$, es decir,
$$
v_2-v_1=u_1-u_2.
$$
La velocidad relativa cambia de signo y mantiene el módulo, es decir, los cuerpos se alejan con la misma rapidez con la que se acercaban. Esta ecuación y la conservación de la cantidad de movimiento forman un sistema que da las dos velocidades finales incluso cuando ambos cuerpos están en movimiento.

Si el segundo cuerpo está inicialmente en reposo, $u_2=0$ y, por tanto, $v_2=u_1+v_1$. Al sustituir en la ecuación de conservación de la cantidad de movimiento se tiene $m_1u_1=m_1v_1+m_2(u_1+v_1)$, de donde se obtiene
$$
v_1=\frac{m_1-m_2}{m_1+m_2}u_1,\qquad
v_2=\frac{2m_1}{m_1+m_2}u_1.
$$
- Con $m_1=m_2$ se tiene $v_1=0$ y $v_2=u_1$, por lo que las velocidades se intercambian.
- Con $m_1<m_2$ el coeficiente de $v_1$ es negativo, por lo que el primer cuerpo rebota.

En los problemas de varias dimensiones se conservan las componentes de la cantidad de movimiento y la energía cinética total. En el plano hay cuatro componentes finales desconocidas y tres ecuaciones, por lo que puede hacer falta un dato geométrico adicional, por ejemplo, la dirección de salida de uno de los cuerpos.
:::

:::esempio{titolo="Rebote de la masa menor"}
Con $m_1=1\,\mathrm{kg}$, $m_2=3\,\mathrm{kg}$, $u_1=4\,\mathrm{m/s}$ y $u_2=0$ las fórmulas dan
$$
v_1=\frac{1-3}{1+3}\cdot4\,\mathrm{m/s}=-2\,\mathrm{m/s},\qquad
v_2=\frac{2\cdot1}{1+3}\cdot4\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
La cantidad de movimiento inicial es $1\cdot4\,\mathrm{kg\cdot m/s}=4\,\mathrm{kg\cdot m/s}$ y la final es $\big(1\cdot(-2)+3\cdot2\big)\,\mathrm{kg\cdot m/s}=4\,\mathrm{kg\cdot m/s}$. La energía cinética inicial es $\dfrac12\cdot1\cdot4^2\,\mathrm J=8\,\mathrm J$ y la final es $\dfrac12\cdot1\cdot2^2\,\mathrm J+\dfrac12\cdot3\cdot2^2\,\mathrm J=2\,\mathrm J+6\,\mathrm J=8\,\mathrm J$. Ambas magnitudes se conservan, por lo que el resultado corresponde a un choque elástico.
:::

:::esempio{titolo="Choque elástico visto desde el centro de masas"}
Sobre una recta, una masa de $1\,\mathrm{kg}$ se mueve a $6\,\mathrm{m/s}$ y choca elásticamente con una masa de $2\,\mathrm{kg}$ en reposo. La velocidad del centro de masas es
$$
V=\frac{1\cdot6+2\cdot0}{1+2}\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
En el sistema de referencia del centro de masas se resta $V$ de cada velocidad, por lo que las velocidades iniciales son $6-2=+4\,\mathrm{m/s}$ y $0-2=-2\,\mathrm{m/s}$. En un choque elástico unidimensional con intercambio no nulo, en este sistema de referencia cada cuerpo invierte su velocidad y conserva su módulo. Así se obtienen $-4$ y $+2\,\mathrm{m/s}$. Al sumar de nuevo $2\,\mathrm{m/s}$ se recuperan en el laboratorio $-2$ y $+4\,\mathrm{m/s}$. En un solo paso, la velocidad final en el laboratorio es $v=2V-u$, por ejemplo, $2\cdot2-6=-2$.

Antes y después del choque la cantidad de movimiento vale $1\cdot6=1\cdot(-2)+2\cdot4=6\,\mathrm{kg\cdot m/s}$. La energía cinética vale $\dfrac12\cdot1\cdot6^2\,\mathrm J=18\,\mathrm J$ antes y $\big(\dfrac12\cdot1\cdot2^2+\dfrac12\cdot2\cdot4^2\big)\,\mathrm J=(2+16)\,\mathrm J=18\,\mathrm J$ después.

::grafico{assi=0 vettori="0,1.5,4,1.5,u₁;0,1,-2,1,u₂;0,0,-4,0,v₁;0,-.5,2,-.5,v₂" linee="0,-1 0,2" xmin=-5.2 xmax=5.2 ymin=-1.2 ymax=2.2 titolo="Arriba, las velocidades de acercamiento en el sistema de referencia del centro de masas. Abajo, la inversión tras el choque."}
:::

:::osservazione{titolo="Direcciones finales de dos masas iguales en el plano"}
El **producto escalar** de dos vectores es $\vec a\cdot\vec b=ab\cos\theta$, donde $\theta$ (se lee «theta») es el ángulo entre los dos vectores. Vale cero cuando los vectores son perpendiculares porque $\cos90^\circ=0$, y el producto escalar de un vector por sí mismo es el cuadrado de su módulo, $\vec a\cdot\vec a=a^2$.

Dos discos de la misma masa $m$ chocan elásticamente en un plano con impulso externo despreciable. Uno está inicialmente en reposo. Se denota por $\vec u$ la única velocidad inicial no nula y por $\vec v_1,\vec v_2$ las dos finales. La ecuación de conservación de la cantidad de movimiento, dividida por $m$, da $\vec u=\vec v_1+\vec v_2$. La ecuación de conservación de la energía cinética, dividida por $\dfrac12m$, da $u^2=v_1^2+v_2^2$. El cuadrado de la primera igualdad es
$$
u^2=(\vec v_1+\vec v_2)\cdot(\vec v_1+\vec v_2)=v_1^2+v_2^2+2\vec v_1\cdot\vec v_2.
$$
Al compararlo con la segunda igualdad queda $2\vec v_1\cdot\vec v_2=0$. Si ambos discos se mueven después del contacto, los módulos $v_1$ y $v_2$ son distintos de cero, por lo que $\cos\theta=0$ y las dos direcciones de salida son perpendiculares. Si uno se detiene, su vector es nulo y el producto también es nulo aunque no haya un ángulo definido.
:::
