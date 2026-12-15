---
titolo: "Gravitación y órbitas"
sommario: "Campo gravitatorio, energías, velocidades y períodos orbitales, leyes de Kepler y escape."
---

## La ley de gravitación

:::teorema{#legge-gravitazione titolo="Atracción entre masas"}
Una masa se considera **puntual** cuando las dimensiones del cuerpo son despreciables frente a la distancia a los demás cuerpos. Dos masas puntuales $m_1$ y $m_2$ separadas por una distancia $r$ se atraen con dos fuerzas de igual **módulo**, es decir, de igual intensidad:
$$
F=G\frac{m_1m_2}{r^2},\qquad G=6{,}67\cdot10^{-11}\,\mathrm{N\cdot m^2/kg^2}.
$$
$G$ es la **constante de gravitación universal** y tiene el mismo valor para cualquier par de cuerpos. Su unidad, newton por metro cuadrado dividido entre kilogramo cuadrado, es la que permite expresar la fuerza $F$ en newtons ($\mathrm N$). Por ejemplo, dos masas de $1000\,\mathrm{kg}$ separadas por $1\,\mathrm m$ se atraen con una fuerza de $F=6{,}67\cdot10^{-11}\cdot10^6\,\mathrm N=6{,}67\cdot10^{-5}\,\mathrm N$.

Cada fuerza se dirige hacia la otra masa. Las dos fuerzas forman un par de acción y reacción (tercera ley de la dinámica) y actúan sobre cuerpos distintos.

Un cuerpo tiene una **distribución de masa con simetría esférica** cuando la masa se distribuye del mismo modo en todas las direcciones alrededor del centro, como en una esfera formada por capas concéntricas. En el exterior de un cuerpo de este tipo, su campo (la fuerza ejercida sobre cada kilogramo de masa atraída, definida en el apartado «Campo y peso») es igual al de una masa puntual del mismo valor situada en el centro. En particular, para dos cuerpos esféricos de este tipo y disjuntos (es decir, que no se superponen), en la fórmula se utiliza la distancia entre los centros. En el interior de una esfera maciza solo cuenta la masa contenida dentro del radio que va del centro al punto considerado. En una esfera homogénea el campo vale cero en el centro y aumenta hasta la superficie.

Por encima de la superficie de un planeta de radio $R$, a la altura $h$ le corresponde una distancia $r=R+h$ al centro. Para la gravedad *en la superficie* se cumple $r=R$. Si en el denominador se pusiera la altura cero en lugar de $R$, el denominador sería nulo y la fórmula no daría ningún valor.

La fuerza es directamente proporcional al producto $m_1m_2$. Por tanto, si se duplica una masa manteniendo fija la distancia, se duplica la fuerza sobre ambos cuerpos. En cambio, sus aceleraciones dependen también de sus respectivas masas, ya que según la segunda ley $a=\dfrac Fm$. Si las masas se mantienen fijas, al triplicar la distancia se multiplica $r^2$ por $9$ y se reduce el módulo a la novena parte. Cuando cambian varias magnitudes, se calcula el cociente entre la nueva fuerza y la inicial, en el que se simplifica $G$.
:::

:::esempio{titolo="Sentidos del par de fuerzas gravitatorias"}
Para dos masas situadas sobre una recta, $m_1$ está a la izquierda y $m_2$ a la derecha. La fuerza sobre $m_1$ apunta hacia la derecha y la fuerza sobre $m_2$ apunta hacia la izquierda, con el mismo módulo $F$. Si $m_2=3m_1$, las aceleraciones valen $a_1=\dfrac F{m_1}$ y $a_2=\dfrac F{3m_1}$, por lo que la aceleración del segundo cuerpo tiene un módulo igual a un tercio del que corresponde al primero. La **cantidad de movimiento** es el producto $mv$ de la masa por la velocidad, y en un intervalo $\Delta t$ (la letra griega delta, $\Delta$, indica una variación) cambia en $F\Delta t$. Como las dos fuerzas tienen el mismo módulo y sentidos opuestos, las dos variaciones de la cantidad de movimiento tienen el mismo módulo y sentidos opuestos.

::grafico{assi=0 vettori="0,0,1,0,F_1;4,0,3,0,F_2" punti="0,0,pieno,m_1;4,0,pieno,m_2" xmin=-1 xmax=5 ymin=-1 ymax=1 titolo="Las dos fuerzas se aplican a cuerpos distintos"}
:::

:::esempio{titolo="Comprobación del modelo mediante medidas relativas"}
Un aparato mide, en tres posiciones, la fuerza entre dos masas pequeñas en comparación con la distancia entre sus centros. Para las distancias $r_1$, $2r_1$ y $3r_1$ la ley predice $F_1$, $\dfrac{F_1}{4}$ y $\dfrac{F_1}{9}$. Por tanto, el producto $Fr^2$ siempre vale $F_1r_1^2$:
$$
F_1r_1^2,\qquad \frac{F_1}{4}\,(2r_1)^2=F_1r_1^2,\qquad \frac{F_1}{9}\,(3r_1)^2=F_1r_1^2.
$$
Por eso la comparación entre los tres productos permite comprobar la ley aunque el sensor no esté calibrado con precisión en newtons, siempre que la calibración sea la misma en las tres medidas. En una medición real se comparan las diferencias entre los productos con la incertidumbre, es decir, con el posible error, de la distancia y de la fuerza. En el producto la distancia aparece al cuadrado, por lo que un error relativo del $1\%$ en $r$ produce aproximadamente un $2\%$ en $r^2$, ya que $1{,}01^2\simeq1{,}02$.

::grafico{f="100/x^2" punti="1,100,pieno;2,25,pieno;3,11.111111,pieno" xmin=.9 xmax=3.45 ymin=0 ymax=115 nomi="r/r_1,100 F/F_1" titolo="Al duplicar y triplicar la distancia, la fuerza disminuye hasta el 25% y aproximadamente el 11% del valor inicial"}
:::

## Campo y peso

:::definizione{#campo-gravitazionale titolo="Fuerza por unidad de masa de prueba"}
Una **masa de prueba** es una masa pequeña que se coloca en un punto para medir la atracción de las demás masas (las **fuentes**) sin desplazarlas. El **campo gravitatorio** en un punto es la fuerza sobre la masa de prueba dividida entre la masa de prueba, es decir, la fuerza por cada kilogramo. En el exterior de un cuerpo de masa $M$ con simetría esférica, al dividir $F=G\dfrac{Mm}{r^2}$ entre $m$ se obtiene el módulo
$$
g(r)=\frac{GM}{r^2},
$$
y el vector se dirige hacia el centro. La unidad $\mathrm{N/kg}$ equivale a $\mathrm{m/s^2}$, porque $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$. Sobre un cuerpo de masa $m$ actúa un **peso** de módulo $mg(r)$. El campo depende de la fuente y del punto y es independiente de la masa del cuerpo que lo mide, mientras que el peso es proporcional a esa masa.

A una distancia $2R$ del centro, $r^2$ es cuatro veces $R^2$, por lo que el campo es la cuarta parte del que hay en la superficie. A una *altura* $2R$ sobre la superficie, la distancia al centro es $R+2R=3R$, por lo que el campo se reduce a la novena parte. Si en un punto actúan varias fuentes, sus campos se suman como vectores:
- si dos campos tienen la misma dirección y el mismo sentido, el módulo total es la suma de los módulos,
- si tienen sentidos opuestos, el módulo total es la diferencia entre los módulos,
- si son perpendiculares, los dos campos son los catetos de un triángulo rectángulo y el módulo total se calcula con el teorema de Pitágoras. Con módulos $3$ y $4\,\mathrm{m/s^2}$ se obtiene $\sqrt{3^2+4^2}=5\,\mathrm{m/s^2}$.

En un eje, entre dos masas, las componentes de los dos campos tienen sentidos opuestos y pueden anularse entre sí aunque cada una sea distinta de cero. Fuera del segmento que une las masas, las dos componentes tienen el mismo sentido.
:::

:::esempio{titolo="Campo a una altura igual al radio"}
En un planeta con $g_0=12\,\mathrm{m/s^2}$ en la superficie, a una altura $R$ la distancia al centro es $2R$ y el campo es
$$
g=\frac{g_0}{4}=3\,\mathrm{m/s^2}.
$$
Un objeto de $2\,\mathrm{kg}$ pesa $2\cdot12=24\,\mathrm N$ en la superficie y $2\cdot3=6\,\mathrm N$ a esa altura. La masa sigue siendo la misma, por lo que la razón entre los pesos coincide con la razón entre los campos.

::grafico{f="12/x^2" punti="1,12,pieno,A;2,3,pieno,B" xmin=1 xmax=4 ymin=0 ymax=16 nomi="r/R,g (m/s²)" titolo="A está en la superficie y B al doble de distancia del centro"}
:::

:::esempio{titolo="Dónde se anula el campo de dos fuentes"}
Dos fuentes puntuales tienen masas $4M$ y $M$ y están separadas por $6\,\mathrm{km}$. En la recta que las une se representa con $x$ la distancia en kilómetros a la fuente mayor. La distancia a la menor es entonces $6-x$. Entre las fuentes los dos campos apuntan en sentidos opuestos, por lo que el campo total es nulo donde los módulos son iguales. Se igualan los módulos, se simplifica $GM$ y se toma la raíz cuadrada de ambos miembros:
$$
\frac{4}{x^2}=\frac{1}{(6-x)^2},
\qquad
\frac{2}{x}=\frac{1}{6-x}.
$$
Como ambas distancias son positivas, se ha elegido la raíz positiva. Al multiplicar en cruz se obtiene $2(6-x)=x$, es decir, $12=3x$, y resulta $x=4\,\mathrm{km}$. El punto está más cerca de la masa menor porque la menor distancia compensa la menor masa. Una masa de prueba situada allí se encuentra en un campo total nulo en el instante considerado, aunque cada una de las dos fuentes ejerza una fuerza sobre ella.

::grafico{assi=0 linee="0,0 6,0" punti="0,0,pieno,A;6,0,pieno,B;4,0,pieno,P" vettori="4,.52,2.5,.52,g_A;4,.52,5.5,.52,g_B" etichette="-.09,-.33,4M;5.88,-.33,M" xmin=-.65 xmax=6.65 ymin=-.72 ymax=1.15 titolo="En P, a 4 km de A y a 2 km de B, los dos campos tienen módulos iguales"}
:::

## Energía gravitatoria

:::teorema{#energia-gravitazionale titolo="Cero de energía en el infinito"}
Para la energía potencial gravitatoria se elige como cero la situación en la que los dos cuerpos están *infinitamente alejados*, es decir, tan distantes que la atracción es despreciable. Para una masa $m$ en el exterior de una fuente esférica de masa $M$, a una distancia $r$ del centro, la energía potencial vale
$$
U(r)=-\frac{GMm}{r}.
$$
El valor es negativo porque, al acercar el cuerpo desde el infinito, la gravedad realiza un trabajo positivo y la energía potencial desciende por debajo de cero. Por tanto, al acercar el cuerpo, $U$ se hace más negativa y al alejarlo, $U$ aumenta y se aproxima a cero.

Si el cuerpo se desplaza desde la distancia $r_i$ (inicial) hasta la distancia $r_f$ (final), la variación es $\Delta U=U(r_f)-U(r_i)$ y la gravedad realiza un trabajo
$$
W_g=-\Delta U=GMm\left(\frac1{r_f}-\frac1{r_i}\right).
$$
Si la distancia aumenta, $\dfrac1{r_f}$ es menor que $\dfrac1{r_i}$ y el trabajo es negativo. El trabajo solo depende de las distancias inicial y final, y es independiente del recorrido. Por tanto, en un recorrido cerrado, que vuelve al punto de partida, el trabajo de la gravedad es cero. Si sobre el mismo cuerpo actúan varias fuentes, las energías potenciales, que son números y no vectores, se suman con su signo. Dos contribuciones de $-18\,\mathrm{MJ}$ y $-7\,\mathrm{MJ}$ dan $-25\,\mathrm{MJ}$ (un megajulio, $\mathrm{MJ}$, equivale a $10^6\,\mathrm J$).

Para determinar si el cuerpo puede alejarse sin límite se suma a la energía potencial la energía cinética $K=\dfrac12mv^2$. La velocidad debe medirse respecto a la **fuente dominante**, es decir, la masa mucho mayor que las demás. Este sistema de referencia es aproximadamente **inercial** (un sistema en el que se cumple la primera ley de la dinámica) cuando la masa del cuerpo es despreciable frente a la de la fuente. Una velocidad medida respecto a un vehículo en movimiento daría una energía cinética distinta y un balance erróneo.

La energía potencial $U$ se expresa en julios y también depende de la masa $m$. En cambio, el **potencial gravitatorio** es $\Phi=\dfrac Um$ (la letra griega fi) y se expresa en julios por kilogramo. Si se fijan la fuente y la posición, al duplicar la masa de prueba se duplica $U$ y se mantiene $\Phi$.

Para un ascenso de altura $h$ desde la superficie, de radio $R$, la diferencia exacta es
$$
\begin{aligned}
U(R+h)-U(R)&=GMm\left(\frac1R-\frac1{R+h}\right)\\[6pt]
&=GMm\,\frac{(R+h)-R}{R(R+h)}=\frac{GMmh}{R(R+h)}.
\end{aligned}
$$
Si $h\ll R$ (se lee «$h$ mucho menor que $R$»), el denominador es aproximadamente $R\cdot R=R^2$. Como $g_0=\dfrac{GM}{R^2}$ es el campo en la superficie, la diferencia es aproximadamente $m g_0 h$, la fórmula de la energía potencial con gravedad constante. La razón entre la estimación y el valor exacto es
$$
\frac{mg_0h}{\dfrac{GMmh}{R(R+h)}}=\frac{GMmh}{R^2}\cdot\frac{R(R+h)}{GMmh}=\frac{R+h}{R}=1+\frac hR.
$$
Por tanto, a pequeñas alturas el error relativo $\dfrac hR$ es pequeño. Si $h$ es comparable con $R$, la estimación supera con creces la diferencia exacta. La fórmula $mg_0h$ suele utilizarse con el cero en el suelo. Esta elección no modifica la comparación, que solo concierne a diferencias de energía.
:::

:::esempio{titolo="Un traslado entre dos distancias"}
Cuando $r$ pasa de $R$ a $2R$, la energía potencial pasa de $-\dfrac{GMm}{R}$ a $-\dfrac{GMm}{2R}$. La variación es
$$
\Delta U=-\frac{GMm}{2R}-\left(-\frac{GMm}{R}\right)=\frac{GMm}{2R},
$$
positiva, por lo que para alejar el cuerpo hay que suministrar energía. La estimación con gravedad constante y $h=R$ vale $mg_0R=m\dfrac{GM}{R^2}R=\dfrac{GMm}{R}$, el doble de la diferencia exacta.

::grafico{f="-1/x" punti="1,-1,pieno,A;2,-.5,pieno,B" xmin=1 xmax=4 ymin=-1.5 ymax=.25 nomi="r/R,U/(GMm/R)" titolo="Al aumentar r, la energía potencial crece y se aproxima a cero"}
:::

:::esempio{titolo="Elección de la altura para una aproximación"}
Se quiere estimar el aumento de energía potencial mediante el campo en la superficie, con un error relativo máximo del $5\%$ respecto al valor exacto. La estimación supera el valor exacto en una fracción $\dfrac hR$ de dicho valor, por lo que se exige $\dfrac hR\le0{,}05$. Por tanto, la altura puede llegar hasta $0{,}05R$. Con $R=6400\,\mathrm{km}$ el límite es $0{,}05\cdot6400=320\,\mathrm{km}$. El campo a esa altura vale $\dfrac{g_0}{1{,}05^2}\simeq0{,}91\,g_0$, aproximadamente el $91\%$ del campo en la superficie. Los dos porcentajes miden magnitudes distintas, porque la energía depende del trabajo en todo el tramo, a lo largo del cual el campo varía entre el valor en la superficie y el correspondiente a la altura final.

::grafico{f="100*x/(1+x);100*x" punti="1,50,pieno;1,100,pieno" xmin=0 xmax=1.15 ymin=0 ymax=120 nomi="h/R,100 ΔU/(mg₀R)" legenda="100\,\dfrac{x}{1+x};100x" titolo="La curva da la variación exacta. La recta utiliza el campo constante g₀."}
:::

## Órbitas circulares

:::teorema{#orbite titolo="La gravedad como fuerza resultante centrípeta"}
Un **satélite** es un cuerpo que gira alrededor de una fuente de masa $M$ mucho mayor que la suya. El producto $\mu=GM$ (la letra griega mu) se llama **parámetro gravitatorio** de la fuente y se mide en $\mathrm{m^3/s^2}$. Un cuerpo que recorre una circunferencia de radio $r$ con una velocidad de módulo constante $v$ tiene una **aceleración centrípeta**, dirigida hacia el centro, de módulo $\dfrac{v^2}{r}$. En una órbita circular, la gravedad por sí sola produce esta aceleración, por lo que el campo $\dfrac{\mu}{r^2}$ es igual a $\dfrac{v^2}{r}$. Al multiplicar por $r$ se obtiene $v^2=\dfrac\mu r$. El **período** $T$ es el tiempo que se tarda en dar una vuelta, es decir, la longitud de la circunferencia $2\pi r$ dividida entre la velocidad. Al sustituir $v$ se obtiene
$$
v=\sqrt{\frac\mu r},\qquad
T=\frac{2\pi r}{v}=2\pi r\sqrt{\frac r\mu}=2\pi\sqrt{\frac{r^3}{\mu}}.
$$
La **velocidad angular** $\omega=\dfrac{2\pi}{T}$ (la letra griega omega) es el ángulo en radianes recorrido cada segundo y vale $v=\omega r$.

La fuerza disminuye de forma inversamente proporcional al cuadrado del radio, mientras que la velocidad orbital circular solo disminuye de forma inversamente proporcional a la raíz cuadrada del radio. Al cuadruplicar el radio, el campo se reduce a la dieciseisava parte y la velocidad a la mitad. En cambio, el período aumenta con el radio porque se recorre una circunferencia más larga a menor velocidad.

El cálculo supone que la gravedad es la única fuerza importante y que la velocidad es tangente a la circunferencia, es decir, perpendicular al radio. En la misma posición, una velocidad de módulo distinto o con una componente a lo largo del radio da lugar a una trayectoria distinta de la circular. A lo largo de una órbita circular la gravedad, que es radial, siempre es perpendicular a la velocidad, por lo que no realiza trabajo. Un astronauta en un vehículo en órbita no siente su propio peso porque el vehículo y el astronauta caen juntos, con aceleraciones gravitatorias casi idénticas. Por eso el piso no ejerce sobre el astronauta ninguna fuerza de apoyo, aunque el campo sea distinto de cero.
:::

:::esempio{titolo="Estimación de la masa central a partir de una órbita"}
Un satélite recorre una circunferencia de radio $8{,}0\cdot10^6\,\mathrm m$ en $7200\,\mathrm s$. La longitud de una vuelta dividida entre el período da
$$
v=\frac{2\pi\cdot8{,}0\cdot10^6\,\mathrm m}{7200\,\mathrm s}\simeq6{,}98\cdot10^3\,\mathrm{m/s}.
$$
La atracción proporciona la aceleración centrípeta que cambia la dirección de esa velocidad, por lo que $v^2=\dfrac\mu r$ y
$$
\mu=v^2r\simeq(6{,}98\cdot10^3)^2\cdot8{,}0\cdot10^6\,\mathrm{m^3/s^2}\simeq3{,}90\cdot10^{14}\,\mathrm{m^3/s^2}.
$$
Al dividir entre $G$ se estima la masa central, $M=\dfrac\mu G\simeq5{,}8\cdot10^{24}\,\mathrm{kg}$. Si se repite el cálculo para otra órbita del mismo planeta se debe obtener el mismo parámetro, dentro de la incertidumbre de las medidas. En el producto $v^2r$ se utilizan el radio medido desde el centro y la velocidad en el sistema de referencia en el que la fuente está aproximadamente en reposo.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.283185" linee="0,0 2,0" punti="0,0,pieno,O;2,0,pieno,S" vettori="2,0,2,1.33,v;2,0,.9,0,g" xmin=-2.35 xmax=2.9 ymin=-2.35 ymax=2.35 titolo="En S la velocidad es tangente y el campo apunta hacia el centro O"}
:::

:::esempio{titolo="Aumento del radio orbital"}
Dos órbitas circulares alrededor del mismo planeta tienen radios $r$ y $4r$. Como $v$ es proporcional a $\dfrac1{\sqrt r}$, la más amplia tiene una velocidad $\dfrac{v}{\sqrt4}=\dfrac v2$, la mitad de la otra. Su recorrido es cuatro veces más largo. Por tanto, el tiempo necesario para completar una vuelta se multiplica por $4\cdot2=8$. La masa de los satélites no aparece en $v$ ni en $T$, por lo que no interviene en la comparación.
:::

:::osservazione{titolo="El período como medida del radio"}
Para la misma fuente, de la fórmula de $T$ se deduce $\dfrac{T_2}{T_1}=\left(\dfrac{r_2}{r_1}\right)^{\frac32}$ y, por tanto, $\dfrac{r_2}{r_1}=\left(\dfrac{T_2}{T_1}\right)^{\frac23}$. A partir de la razón entre los períodos se obtiene la razón entre los radios. Al doble de período le corresponde un radio multiplicado por $2^{\frac23}\simeq1{,}59$. Por tanto, el radio crece menos que el período. En una órbita elíptica el mismo cálculo proporciona el **semieje mayor**, es decir, la mitad del eje más largo de la elipse. Para obtener las distancias mínima y máxima a la fuente hace falta conocer también la forma de la órbita.

::grafico{f="x^(3/2)" punti="1,1,pieno;1.587401,2,pieno;4,8,pieno" segmenti="0,2,1.587401,2;1.587401,0,1.587401,2" xmin=0 xmax=4.35 ymin=0 ymax=10 nomi="r/r_1,T/T_1" titolo="Al doble de período le corresponde un radio de aproximadamente 1,59 veces el de referencia"}
:::

## Las leyes de Kepler

:::teorema{#keplero titolo="Forma, áreas y períodos de las órbitas"}
Una **elipse** es la curva cerrada formada por los puntos para los que la suma de las distancias a dos puntos fijos, los **focos**, es siempre la misma. Una órbita es **ligada** cuando el cuerpo permanece a una distancia limitada de la fuente. El **momento angular** de un cuerpo que gira alrededor de un punto vale $L=mrv_\perp$, donde $v_\perp$ es la componente de la velocidad perpendicular al radio. Se considera el modelo de dos cuerpos, en el que una fuente dominante atrae a un cuerpo mucho más ligero. Las tres leyes de Kepler son las siguientes.
- **Primera ley.** Las órbitas ligadas con momento angular distinto de cero son elipses con la fuente en uno de los focos. La circunferencia es el caso en que los dos focos coinciden con el centro.
- **Segunda ley.** El segmento que va de la fuente al cuerpo, llamado **radio vector**, barre áreas iguales en tiempos iguales.
- **Tercera ley.** La razón entre el cuadrado del período y el cubo del semieje mayor $a$ es la misma para todas las órbitas alrededor de una misma fuente.

La segunda ley se deduce de la conservación del momento angular. El momento de una fuerza respecto a un punto es el producto de la fuerza por el **brazo**, la distancia entre el punto y la recta de acción de la fuerza. La recta de acción de la gravedad pasa por el foco, por lo que el brazo es nulo y el momento de la fuerza respecto al foco es cero. Por tanto, el momento angular permanece constante. El **pericentro** es el punto de la órbita más cercano a la fuente y el **apocentro** es el más alejado. Cerca del pericentro la distancia es menor, por lo que, para barrer la misma área, el radio vector debe girar un ángulo mayor. En los dos puntos extremos la velocidad es perpendicular al radio, de modo que $v_\perp=v$ y el producto $rv$ tiene el mismo valor en ambos, $r_pv_p=r_av_a$.

Según la tercera ley se cumple
$$
\frac{T^2}{a^3}=\frac{4\pi^2}{GM}.
$$
En una elipse, $a$ es la mitad de la suma de las distancias mínima y máxima al foco. Para dos movimientos alrededor de la misma fuente se cumple $\dfrac{T_2}{T_1}=\left(\dfrac{a_2}{a_1}\right)^{\frac32}$. Para fuentes distintas la constante cambia, porque depende de $GM=\mu$. En ese caso la comparación debe incluir los dos parámetros gravitatorios:
$$
\frac{T_2}{T_1}=\left(\frac{a_2}{a_1}\right)^{\frac32}\sqrt{\frac{\mu_1}{\mu_2}}.
$$
Por ejemplo, con el mismo semieje y $\mu_2=9\mu_1$, el segundo período es $\sqrt{\dfrac19}=\dfrac13$ del primero.
:::

:::osservazione{titolo="Excentricidad y área barrida"}
Llamemos $c$ a la distancia entre el centro de la elipse y un foco. La **excentricidad** es $e=\dfrac ca$. Vale $0$ para la circunferencia y se aproxima a $1$ para una elipse muy alargada. A lo largo del eje mayor el pericentro dista $a$ del centro y el foco dista $c$, por lo que $r_p=a-c=a(1-e)$. Del mismo modo, $r_a=a+c=a(1+e)$. El pericentro y el apocentro son los puntos en los que la componente radial de la velocidad vale cero porque allí la distancia deja de disminuir o de aumentar.

En un intervalo breve $\Delta t$, el área barrida es aproximadamente la de un triángulo de base $r$ y altura $v_\perp\Delta t$, es decir, $\dfrac12 rv_\perp\Delta t$. El producto $mrv_\perp$ es el momento angular y permanece constante, por lo que $\dfrac12rv_\perp$, el área barrida en un segundo, también permanece constante a lo largo de toda la órbita.
:::

:::esempio{titolo="Radios extremos y semieje"}
Un satélite pasa de una distancia mínima $2R$ a una distancia máxima $6R$. El semieje mayor vale $\dfrac{2R+6R}{2}=4R$. Su período es el mismo que el de un satélite en una órbita circular de radio $4R$ alrededor de la misma fuente. Sin embargo, las velocidades instantáneas son distintas. De $r_pv_p=r_av_a$ se deduce $v_p=\dfrac{6R}{2R}v_a=3v_a$, es decir, la velocidad en el pericentro es el triple de la velocidad en el apocentro.

::grafico{uguale=1 assi=0 curve="4*cos(t),3.464102*sin(t),0,6.283185" punti="2,0,pieno,F;4,0,pieno,P;-4,0,pieno,A" linee="-4,0 4,0" xmin=-5 xmax=5 ymin=-4 ymax=4 titolo="Los extremos P y A distan del foco F 2R y 6R, respectivamente"}
:::

:::esempio{titolo="Velocidad a lo largo de una órbita elíptica"}
Representemos con $r_p,r_a$ los radios en el pericentro y en el apocentro y con $v_p,v_a$ los módulos de las velocidades. La conservación del momento angular da $v_a=\dfrac{r_p}{r_a}v_p$. También se conserva la energía mecánica, que por unidad de masa vale $\dfrac12v^2-\dfrac\mu r$ en cada punto. Se igualan los valores en los dos extremos, se sustituye $v_a$ y se agrupan los términos:
$$
\begin{aligned}
\frac12v_p^2-\frac{\mu}{r_p}&=\frac12\,\frac{r_p^2}{r_a^2}\,v_p^2-\frac{\mu}{r_a}\\[6pt]
v_p^2\,\frac{(r_a-r_p)(r_a+r_p)}{r_a^2}&=2\mu\,\frac{r_a-r_p}{r_pr_a}\\[6pt]
v_p^2&=\frac{2\mu r_a}{r_p(r_p+r_a)}.
\end{aligned}
$$
En el segundo paso se han utilizado $1-\dfrac{r_p^2}{r_a^2}=\dfrac{r_a^2-r_p^2}{r_a^2}$ y $\dfrac1{r_p}-\dfrac1{r_a}=\dfrac{r_a-r_p}{r_pr_a}$. En el tercero se ha dividido entre $r_a-r_p$. Al sustituir $v_p^2$ en la energía en el pericentro se obtiene
$$
\frac Em=\frac{\mu r_a}{r_p(r_p+r_a)}-\frac{\mu}{r_p}=-\frac{\mu}{r_p+r_a}=-\frac{\mu}{2a}.
$$
El término $\dfrac Em$ es la energía mecánica por unidad de masa. Como permanece constante, a cualquier distancia se cumple $\dfrac12v^2-\dfrac\mu r=-\dfrac\mu{2a}$, es decir, $v^2=\mu\left(\dfrac2r-\dfrac1a\right)$. En la elipse con $a=4R$ el módulo de la velocidad varía entre los dos extremos indicados en la gráfica. El campo, dirigido hacia la fuente, aumenta la rapidez mientras el satélite se acerca y la disminuye mientras se aleja, porque la componente radial de la velocidad tiene sentidos opuestos en los dos tramos.

::grafico{curve="t,sqrt(24/t-3),2,6" punti="2,3,pieno,P;6,1,pieno,A" xmin=1.85 xmax=6.45 ymin=0 ymax=4 nomi="r/R,v/v_A" titolo="En la elipse de semieje 4R, la razón v/v_A disminuye de tres a uno entre el punto más cercano y el más alejado"}
:::

## Energía orbital y escape

:::teorema{#fuga titolo="Sistemas ligados y velocidad mínima de escape"}
En una órbita circular $v^2=\dfrac{GM}{r}$, por lo que la energía cinética es $K=\dfrac12mv^2=\dfrac{GMm}{2r}$, mientras que la energía potencial es $U=-\dfrac{GMm}{r}$. Por tanto, la energía cinética vale la mitad del valor absoluto de la energía potencial y la energía mecánica total es
$$
E=K+U=\frac{GMm}{2r}-\frac{GMm}{r}=-\frac{GMm}{2r},
$$
negativa si se toma el cero en el infinito. Se dice que el sistema está **ligado**.

La **velocidad mínima de escape** es la velocidad mínima con la que un cuerpo dirigido hacia el exterior puede llegar a una distancia infinita, donde su velocidad tiende a cero. Se desprecian la atmósfera, los obstáculos y los impulsos posteriores. En el infinito $U=0$ y $K=0$, por lo que se impone $E=0$, es decir, $\dfrac12mv^2=\dfrac{GMm}{r}$, de donde
$$
v_{\mathrm{fuga}}=\sqrt{\frac{2GM}{r}}.
$$
Para un mismo radio, la velocidad de escape es $\sqrt2$ veces la velocidad orbital circular, porque se necesita el doble de la energía cinética del movimiento circular. Con energía inicial positiva, en el infinito queda una energía cinética igual a $E$ y la velocidad tiende a un valor $v_\infty$ distinto de cero. De $\dfrac12mv^2-\dfrac{GMm}{r}=\dfrac12mv_\infty^2$ se obtiene $v^2=v_{\mathrm{fuga}}^2+v_\infty^2$. Por ejemplo, con $v_{\mathrm{fuga}}=8\,\mathrm{km/s}$ y $v_\infty=6\,\mathrm{km/s}$ se necesita $v=\sqrt{64+36}\,\mathrm{km/s}=10\,\mathrm{km/s}$. Con energía negativa el cuerpo no puede llegar a una distancia infinita.

Una órbita **geoestacionaria** es una órbita que mantiene al satélite siempre sobre el mismo punto de la superficie terrestre. Por eso la órbita es:
- circular,
- ecuatorial, es decir, situada en el plano del ecuador,
- recorrida en el mismo sentido que la rotación terrestre,
- de período igual a un **día sideral**, el tiempo que tarda la Tierra en dar una vuelta respecto a las estrellas (unos $23\,\mathrm h\;56\,\mathrm{min}$).

Una órbita inclinada respecto al ecuador y con el mismo período lleva al satélite alternativamente al norte y al sur del ecuador, por lo que su latitud vista desde tierra cambia y el satélite no permanece sobre el mismo punto.
:::

:::esempio{titolo="Energía que hay que aportar a un satélite"}
Un satélite en órbita circular tiene $K=4\,\mathrm{MJ}$ y $U=-8\,\mathrm{MJ}$. El total vale $4-8=-4\,\mathrm{MJ}$. Un impulso ideal del motor, aplicado a la misma distancia, debe añadir al menos $4\,\mathrm{MJ}$ de energía mecánica para alcanzar el umbral $E=0$. La energía potencial no cambia porque la distancia es la misma, por lo que la energía cinética pasa de $4$ a $8\,\mathrm{MJ}$. La energía cinética se duplica y la velocidad se multiplica por el factor $\sqrt2$.
:::

:::osservazione{titolo="Umbral y velocidad residual"}
La energía por unidad de masa es $\varepsilon=\dfrac12v^2-\dfrac{\mu}{r}$ (la letra griega épsilon). La tabla corresponde al modelo de dos cuerpos con momento angular distinto de cero. Se supone que el cuerpo puede continuar sin chocar con la superficie de la fuente ni con otros obstáculos. La parábola y la hipérbola son curvas abiertas que no se cierran sobre sí mismas.

| $\varepsilon$ | Trayectoria ideal | Comportamiento |
| --- | --- | --- |
| Negativa | Elipse o circunferencia | Distancia limitada |
| Nula | Parábola | Escape con $v_\infty=0$ |
| Positiva | Hipérbola | Escape con $v_\infty>0$ |

Para una misma posición inicial, la condición $\varepsilon=0$ fija la velocidad mínima de escape. A cualquier distancia finita esta velocidad sigue siendo positiva. Mientras el cuerpo asciende, la energía potencial tiende a cero y la energía cinética disminuye sin saltos. En cambio, con $\varepsilon>0$ queda en el infinito la energía cinética $m\varepsilon$. Si se elige otro cero para la energía potencial, el umbral de escape es el valor asignado a $U(\infty)$, porque la comparación física utiliza la diferencia entre la energía inicial y la energía en el infinito.

::grafico{f="sqrt(2/x);sqrt(2+2/x)" punti="1,1.414214,pieno;1,2,pieno" asintoti="y=1.414214" xmin=1 xmax=10 ymin=0 ymax=2.35 nomi="r/R,v/v_c(R)" legenda="\sqrt{2/x};\sqrt{2+2/x}" titolo="En el umbral de escape, la velocidad tiende a cero. Con energía inicial positiva, la velocidad tiende a un límite distinto de cero."}
:::
