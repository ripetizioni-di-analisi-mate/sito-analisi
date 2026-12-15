---
titolo: "Potencial eléctrico y condensadores"
sommario: "Trabajo de la fuerza eléctrica, energía potencial, tensión, superficies equipotenciales, capacidad y balances energéticos en los condensadores."
---

## Energía potencial y trabajo

:::definizione{#energia-potenziale titolo="Energía eléctrica de dos cargas"}
La fuerza electrostática es conservativa, por lo que el trabajo entre dos puntos solo depende de los extremos. Para dos cargas puntuales $Q$ y $q$ en el vacío, con energía nula a una distancia infinita, la energía potencial es
$$
U=k_e\frac{Qq}{r}.
$$
Aquí $r$ es la distancia y $k_e\simeq8{,}99\cdot10^9\,\mathrm{N\,m^2/C^2}$. En el producto $Qq$ intervienen ambos signos. Por tanto, las cargas del mismo signo tienen $U>0$, mientras que las de signos opuestos tienen $U<0$. Con $Q=+2{,}0\,\mathrm{nC}$, $q=-1{,}0\,\mathrm{nC}$ y $r=0{,}10\,\mathrm{m}$ se obtiene $U\simeq-1{,}80\cdot10^{-7}\,\mathrm{J}$.

El **trabajo de la fuerza eléctrica** es $W_{A\to B}=U_A-U_B=-\Delta U$. Si solo actúa la fuerza eléctrica, la energía mecánica $K+U$ se conserva, por lo que cada disminución de $U$ va acompañada de un aumento igual de $K$. En cambio, si un agente externo desplaza lentamente la carga, con una variación despreciable de energía cinética, el trabajo externo es $W_{\mathrm{est}}=\Delta U$. Para separar las dos cargas del ejemplo hay que llevar $U$ de un valor negativo a cero, por lo que el agente externo debe aportar energía.
:::

:::esempio{titolo="Energía de tres cargas"}
Tres cargas $+2{,}0\,\mathrm{nC}$, $-2{,}0\,\mathrm{nC}$ y $+2{,}0\,\mathrm{nC}$ ocupan los vértices de un triángulo equilátero de lado $0{,}10\,\mathrm m$. La energía del sistema es la suma de las energías de los tres pares, todos a la misma distancia $r=0{,}10\,\mathrm m$:
$$
U=k_e\frac{q^2}{r}\,(-1+1-1)\simeq-3{,}60\cdot10^{-7}\,\mathrm J.
$$
Este valor es el trabajo que realiza un agente externo para llevar lentamente las tres cargas desde el infinito hasta los vértices. Es negativo porque los dos pares de signos opuestos contribuyen más que el par del mismo signo.
:::

:::esempio{titolo="Energía en función de la distancia"}
Con $k_e\simeq9\cdot10^9\,\mathrm{N\,m^2/C^2}$, dos cargas de módulos $4\,\mathrm{nC}$ y $2\,\mathrm{nC}$ tienen $|U|=\dfrac{k_e|Qq|}{r}=\dfrac{72\,\mathrm{nJ\,m}}{r}$, es decir, $720\,\mathrm{nJ}$ a $10\,\mathrm{cm}$. Para $Qq>0$ (cargas del mismo signo), $U$ es positiva y disminuye hacia cero al aumentar $r$. Para $Qq<0$ (cargas de signos opuestos), $U$ es negativa y aumenta hacia cero.

::grafico{f="7200/x;-7200/x" xmin=0 xmax=60 ymin=-1000 ymax=1000 punti="10,720,pieno,A;10,-720,pieno,B" nomi="r,U" legenda="Qq>0;Qq<0" titolo="Distancia en centímetros y energía en nanojulios. Los puntos A y B están a $r=10\,\mathrm{cm}$."}
:::

:::attenzione
El signo de $U$ no coincide necesariamente con el signo del trabajo eléctrico. Dos cargas $+4\,\mathrm{nC}$ y $-2\,\mathrm{nC}$ se acercan desde $0{,}20\,\mathrm m$ hasta $0{,}10\,\mathrm m$. La energía pasa de $-360\,\mathrm{nJ}$ a $-720\,\mathrm{nJ}$ y sigue siendo negativa, mientras que el trabajo eléctrico $W=U_i-U_f=+360\,\mathrm{nJ}$ es positivo porque la fuerza de atracción tiene el mismo sentido que el desplazamiento.
:::

## Potencial y diferencia de potencial

:::definizione{#potenziale titolo="Energía potencial por unidad de carga"}
El **potencial eléctrico** $V$ en un punto es la energía potencial eléctrica por unidad de carga de prueba, $V=\dfrac{U}{q}$, con $q\ne0$. Para una fuente puntual $Q$ y un potencial nulo en el infinito,
$$
V=k_e\frac{Q}{r}.
$$
El potencial depende de la fuente y de la posición. Al introducir una carga de prueba, su energía potencial es $U=qV$ y depende también de su signo. A $0{,}10\,\mathrm{m}$ de $Q=+1{,}0\,\mathrm{nC}$ el potencial vale $89{,}9\,\mathrm{V}$. En el mismo punto, dos cargas de prueba $+2{,}0\,\mathrm{nC}$ y $-2{,}0\,\mathrm{nC}$ tienen energías opuestas. El potencial se mide en voltios, con $1\,\mathrm{V}=1\,\mathrm{J/C}$, mientras que $U$ se mide en julios.

Entre dos puntos se define $\Delta V=V_B-V_A$. Por tanto,
$$
\Delta U=q(V_B-V_A),\qquad W_{A\to B}=-q(V_B-V_A).
$$
Cambiar la referencia del cero equivale a sumar el mismo número a $V_A$ y $V_B$. El número se cancela en la diferencia, por lo que el trabajo es independiente de la referencia.
:::

:::esempio{titolo="Potencial nulo con campo distinto de cero"}
Los potenciales de varias fuentes **se suman algebraicamente** y los campos se suman como vectores. Las cargas son $+2{,}0\,\mathrm{nC}$ y $-2{,}0\,\mathrm{nC}$, separadas por una distancia $0{,}20\,\mathrm m$. El punto medio $P$ dista $0{,}10\,\mathrm m$ de cada una. Cada carga produce un campo de módulo $k_e\dfrac{Q}{r^2}\simeq1{,}80\cdot10^3\,\mathrm{N/C}$ y los dos campos tienen el mismo sentido, por lo que $E_P\simeq3{,}60\cdot10^3\,\mathrm{N/C}$. El potencial vale $k_e\dfrac{Q}{r}-k_e\dfrac{Q}{r}=0$, aunque el campo no es nulo. Una carga de prueba $+1{,}0\,\mathrm{nC}$ situada en $P$ experimenta una fuerza $3{,}6\,\mathrm{\mu N}$ y tiene energía potencial nula.

::grafico{assi=0 uguale=1 segmenti="1,2,5,2" vettori="3,2,4.4,2,E" punti="1,2,pieno,+Q;5,2,pieno,−Q;3,2,pieno,P" xmin=0 xmax=6 ymin=0.5 ymax=3.5 titolo="En el punto medio $P$ el campo se dirige hacia la carga negativa y el potencial es nulo."}
:::

:::esempio{titolo="Potencial de una sola fuente"}
Las curvas representan dos casos distintos, con una fuente $+1{,}0\,\mathrm{nC}$ o $-1{,}0\,\mathrm{nC}$. A distancias mayores, el valor absoluto del potencial disminuye como $\dfrac1r$ y el potencial se aproxima a cero desde lados opuestos.

::grafico{f="899/x;-899/x" xmin=0 xmax=60 ymin=-130 ymax=130 punti="10,89.9,pieno,A;10,-89.9,pieno,B" nomi="r,V" legenda="Q=+1\,\mathrm{nC};Q=-1\,\mathrm{nC}" titolo="Distancia en centímetros y potencial en voltios. Los puntos A y B están a $r=10\,\mathrm{cm}$."}
:::

## Campo uniforme y superficies equipotenciales

::::teorema{#campo-potenziale titolo="Diferencia de potencial en un campo uniforme"}
Sea $\vec E$ un campo uniforme de módulo $E$. Si el desplazamiento de $A$ a $B$ forma un ángulo $\theta$ con el campo, resulta
$$
V_B-V_A=-E\,d\cos\theta,
$$
donde $d$ es el módulo del desplazamiento. El potencial disminuye en el sentido del campo y permanece constante cuando el desplazamiento es perpendicular al campo.

:::dimostrazione
La fuerza sobre la carga de prueba es $q\vec E$. Su trabajo a lo largo de un desplazamiento $\vec d$ vale $q\vec E\cdot\vec d=qEd\cos\theta$. Al igualarlo a $-q(V_B-V_A)$ y dividir entre $q\ne0$ se obtiene la fórmula. Basta con la proyección del desplazamiento sobre el campo porque el producto escalar de la componente perpendicular con el campo es nulo.
:::
::::

:::osservazione{titolo="El campo como variación del potencial"}
Para un desplazamiento en el sentido del campo, la fórmula da $E=\dfrac{|\Delta V|}{d}$, por lo que el campo también se mide en $\mathrm{V/m}$ y $1\,\mathrm{V/m}=1\,\mathrm{N/C}$, ya que $\dfrac{\mathrm V}{\mathrm m}=\dfrac{\mathrm J}{\mathrm C\,\mathrm m}=\dfrac{\mathrm N}{\mathrm C}$. En un campo uniforme, el potencial es una función lineal de la posición en la dirección del campo, con pendiente $-E$.
:::

:::esempio{titolo="Potencial entre dos placas en función de la posición"}
Dos placas están separadas por $5{,}0\,\mathrm{cm}$ y tienen potenciales $100\,\mathrm V$ y $0\,\mathrm V$. El campo vale $E=\dfrac{100\,\mathrm V}{0{,}050\,\mathrm m}=2000\,\mathrm{V/m}$. A una distancia $x$ de la primera placa el potencial es $V(x)=100\,\mathrm V-\left(20\,\mathrm{V/cm}\right)x$. A $x=3{,}0\,\mathrm{cm}$ se tiene $V=40\,\mathrm V$.

::grafico{f="100-20*x" xmin=0 xmax=5 ymin=0 ymax=120 punti="3,40,pieno,P" nomi="x,V" titolo="Distancia a la primera placa en centímetros y potencial en voltios. La pendiente vale $-20\,\mathrm{V/cm}=-2000\,\mathrm{V/m}$."}
:::

:::attenzione
En el teorema interviene la proyección del desplazamiento sobre el campo, no la distancia entre los puntos. En un campo de $600\,\mathrm{V/m}$, un desplazamiento de $3{,}0\,\mathrm{cm}$ en el sentido del campo y de $4{,}0\,\mathrm{cm}$ en dirección perpendicular a él deja los dos puntos a una distancia $5{,}0\,\mathrm{cm}$. La diferencia de potencial es $-600\cdot0{,}030\,\mathrm V=-18\,\mathrm V$. Utilizar los $5{,}0\,\mathrm{cm}$ daría $-30\,\mathrm V$.
:::

:::definizione{#equipotenziali titolo="Superficies de potencial constante"}
Una superficie **equipotencial** contiene puntos con el mismo potencial. Entre dos de estos puntos la diferencia de potencial es cero, por lo que el trabajo eléctrico es cero a lo largo de cualquier recorrido. En los puntos en los que el campo es distinto de cero, es perpendicular a la superficie. Si tuviese una componente tangente, realizaría trabajo incluso en un pequeño desplazamiento sobre la superficie.

Para una fuente puntual las superficies equipotenciales son esferas concéntricas. Entre dos placas paralelas ideales son planos paralelos a las placas. Un conductor en equilibrio electrostático es equipotencial en todo el material y en la superficie, porque el campo en el interior del conductor es nulo. El potencial del conductor puede tener cualquier valor respecto a la referencia elegida.
:::

:::esempio{titolo="Superficies equipotenciales de una carga puntual"}
Sea $Q=+1{,}0\,\mathrm{nC}$, con $k_e\simeq9\cdot10^9\,\mathrm{N\,m^2/C^2}$. Las superficies a $90$, $60$ y $30\,\mathrm V$ son esferas de radios $10$, $15$ y $30\,\mathrm{cm}$, porque $r=\dfrac{k_eQ}{V}$. Entre superficies sucesivas la diferencia de potencial es la misma, $30\,\mathrm V$, mientras que las distancias son $5{,}0\,\mathrm{cm}$ y $15\,\mathrm{cm}$. Por tanto, el campo medio en las dos capas vale $\dfrac{30\,\mathrm V}{0{,}050\,\mathrm m}=600\,\mathrm{V/m}$ y $\dfrac{30\,\mathrm V}{0{,}15\,\mathrm m}=200\,\mathrm{V/m}$. Así, el campo es más intenso donde las superficies equipotenciales están más próximas.

::grafico{assi=0 uguale=1 curve="10*cos(t),10*sin(t),0,6.29;15*cos(t),15*sin(t),0,6.29;30*cos(t),30*sin(t),0,6.29" vettori="10,0,30,0,E" punti="0,0,pieno,+Q" etichette="0,11.5,90 V;0,16.5,60 V;0,31.5,30 V" xmin=-34 xmax=34 ymin=-34 ymax=34 titolo="Sección de las superficies equipotenciales de $+1{,}0\,\mathrm{nC}$. Las longitudes están en centímetros y el campo es radial hacia el exterior."}
:::

:::esempio{titolo="Desplazamiento oblicuo entre placas"}
Dos placas distan $4{,}0\,\mathrm{cm}$ y sus potenciales son $120\,\mathrm{V}$ y $0\,\mathrm{V}$. Lejos de los bordes, $E=\dfrac{120\,\mathrm{V}}{0{,}040\,\mathrm{m}}=3000\,\mathrm{V/m}$. Un punto a mitad de distancia tiene $V=60\,\mathrm{V}$. Todos los puntos del mismo plano paralelo a las placas tienen ese potencial. De $A$ a $B$ solo cuenta el desplazamiento perpendicular a las placas, igual a la mitad de la distancia entre ellas, por lo que $V_B-V_A=-60\,\mathrm V$ sea cual sea el desplazamiento paralelo a las placas.

::grafico{linee="1,1 1,5;3,1 3,5;5,1 5,5" vettori="1.25,2,2.75,2,E;3.25,2,4.75,2,E" punti="1,3.15,pieno,A;3,4.1,pieno,B" segmenti="1,3.15,3,4.1" etichette="1,5.35,120 V;3,5.35,60 V;5,5.35,0 V" xmin=0 xmax=6 ymin=0 ymax=6 assi=0 titolo="El campo apunta hacia la placa de menor potencial. La línea discontinua indica el desplazamiento de A a B."}
:::

## Aceleración mediante una tensión

:::teorema{#accelerazione-tensione titolo="Energía cinética adquirida"}
Si solo actúa la fuerza eléctrica, se cumple $K_f-K_i=q(V_i-V_f)$. Si la partícula parte del reposo,
$$
K_f=q(V_i-V_f)=\frac12mv^2.
$$
Para adquirir energía cinética, una carga positiva se desplaza hacia potenciales más bajos. En cambio, un electrón, que tiene $q=-e$, aumenta su energía cinética al desplazarse hacia potenciales más altos. La fórmula de la velocidad es clásica y se utiliza cuando $v$ es mucho menor que la velocidad de la luz.

El **electronvoltio** es la energía que adquiere una partícula con una carga de módulo $e$ al ser acelerada a través de una diferencia de potencial de valor absoluto $1\,\mathrm V$. Equivale a $1\,\mathrm{eV}\simeq1{,}60\cdot10^{-19}\,\mathrm{J}$. Un electrón acelerado a través de $100\,\mathrm{V}$ gana $100\,\mathrm{eV}$, es decir, $1{,}60\cdot10^{-17}\,\mathrm{J}$. Con $m_e=9{,}11\cdot10^{-31}\,\mathrm{kg}$, la velocidad clásica es $\sqrt{\dfrac{2K_f}{m_e}}\simeq5{,}93\cdot10^6\,\mathrm{m/s}$.
:::

:::esempio{titolo="Protón acelerado mediante 2,0 kV"}
Un protón parte del reposo y atraviesa una diferencia de potencial de $2{,}0\,\mathrm{kV}$ en el sentido en el que la fuerza eléctrica realiza un trabajo positivo. Su energía cinética es $2000\,\mathrm{eV}=3{,}20\cdot10^{-16}\,\mathrm J$. Con $m_p=1{,}67\cdot10^{-27}\,\mathrm{kg}$ la velocidad es
$$
v=\sqrt{\frac{2K_f}{m_p}}\simeq6{,}19\cdot10^5\,\mathrm{m/s}.
$$
Con la misma tensión, un electrón alcanzaría una velocidad unas $43$ veces mayor porque, a igual energía, la velocidad es inversamente proporcional a la raíz cuadrada de la masa.
:::

:::esempio{titolo="Electrón entre dos placas"}
Un electrón parte de la placa a $0\,\mathrm V$ y llega a la que está a $100\,\mathrm V$. El campo apunta hacia el potencial menor, es decir, hacia la izquierda en la figura. El electrón tiene carga negativa, por lo que la fuerza $\vec F=-e\vec E$ apunta hacia la derecha y su trabajo es positivo. La energía cinética final es $100\,\mathrm{eV}$.

::grafico{assi=0 uguale=1 linee="1,0.8 1,4.2;5,0.8 5,4.2" vettori="4.6,3.5,1.4,3.5,E;2.2,2.2,3.8,2.2,F" punti="2.2,2.2,pieno,e⁻" etichette="1,4.6,0 V;5,4.6,100 V" xmin=0 xmax=6 ymin=0 ymax=5.2 titolo="El campo $\vec E$ se dirige hacia el potencial menor y la fuerza $\vec F$ sobre el electrón apunta en sentido opuesto."}
:::

:::attenzione
La fórmula clásica exige $v\ll c$. Un electrón acelerado mediante $100\,\mathrm{kV}$ tiene $K_f=1{,}60\cdot10^{-14}\,\mathrm J$ y la fórmula daría $v\simeq1{,}87\cdot10^8\,\mathrm{m/s}$, es decir, el $62\%$ de la velocidad de la luz. A esta velocidad no se cumple la hipótesis y el resultado clásico no es fiable.
:::

## Capacidad eléctrica

:::definizione{#capacita titolo="Condensador y capacidad"}
Un **condensador** está formado por dos conductores separados por un aislante, con cargas opuestas $+Q$ y $-Q$. Aquí $Q>0$ es el valor absoluto de la carga de una sola placa y $\Delta V=V_+-V_->0$ es la tensión entre las placas. La capacidad es
$$
C=\frac{Q}{\Delta V},
$$
y se mide en faradios, con $1\,\mathrm{F}=1\,\mathrm{C/V}$. Un condensador de $2{,}0\,\mathrm{\mu F}$ a $12\,\mathrm{V}$ tiene cargas $+24\,\mathrm{\mu C}$ y $-24\,\mathrm{\mu C}$. La carga total de las dos placas es cero, mientras que en la definición aparece el valor absoluto de la carga de una sola.
:::

:::osservazione{titolo="La capacidad depende de la geometría"}
La capacidad es una propiedad del condensador. Depende de la forma, las dimensiones, la distancia y el dieléctrico, y es independiente de la carga. Un condensador de $2{,}0\,\mathrm{\mu F}$ con $Q=24\,\mathrm{\mu C}$ tiene $\Delta V=12\,\mathrm V$. Con $Q=48\,\mathrm{\mu C}$ tiene $\Delta V=24\,\mathrm V$ y el cociente $\dfrac{Q}{\Delta V}$ sigue valiendo $2{,}0\,\mathrm{\mu F}$.
:::

:::richiamo{titolo="Campo entre placas de cargas opuestas"}
Se supone que dos planos paralelos infinitos en el vacío tienen densidades superficiales de carga $+\sigma_q$ y $-\sigma_q$. Se quiere demostrar que, en el espacio entre ambos, el campo es uniforme, se dirige del plano positivo al negativo y su módulo es $E=\dfrac{\sigma_q}{\varepsilon_0}$.
:::

::::teorema{#capacita-piano titolo="Capacidad del condensador plano en el vacío"}
Un condensador plano ideal tiene placas de área $A$ separadas por una distancia $d$, mucho menor que sus dimensiones, con vacío entre ellas. Entonces
$$
C=\varepsilon_0\frac{A}{d}.
$$
Con un dieléctrico lineal homogéneo de permitividad $\varepsilon=\varepsilon_r\varepsilon_0$ en lugar del vacío, $\varepsilon_0$ pasa a ser $\varepsilon$. Con $A=0{,}010\,\mathrm{m^2}$ y $d=1{,}0\,\mathrm{mm}$ en el vacío la capacidad vale $88{,}5\,\mathrm{pF}$. El resultado permite diseñar un condensador de capacidad dada. Para $C=1{,}0\,\mathrm F$ con $d=1{,}0\,\mathrm{mm}$ haría falta $A=\dfrac{Cd}{\varepsilon_0}\simeq1{,}13\cdot10^8\,\mathrm{m^2}$, un cuadrado de unos $10{,}6\,\mathrm{km}$ de lado. Por eso los condensadores habituales tienen capacidades de microfaradios, nanofaradios o picofaradios.

::grafico{assi=0 uguale=1 poligoni="1,3.5 5,3.5 5,3.8 1,3.8;1,0.2 5,0.2 5,0.5 1,0.5" vettori="2,3.4,2,0.6,E;3,3.4,3,0.6,E;4,3.4,4,0.6,E" segmenti="5.4,0.5,5.9,0.5;5.4,3.5,5.9,3.5;5.65,0.5,5.65,3.5" etichette="0.3,3.65,+Q;0.3,0.35,−Q;3,4.3,A;6.2,2,d" unicolore=1 xmin=0 xmax=6.8 ymin=0 ymax=4.8 titolo="Placas de área $A$ separadas por una distancia $d$. Entre ellas el campo es uniforme y va de la placa positiva a la negativa."}

:::dimostrazione
En una placa de carga $Q$ y área $A$ la densidad superficial es $\sigma_q=\dfrac{Q}{A}$. Para el campo entre placas de cargas opuestas, $E=\dfrac{\sigma_q}{\varepsilon_0}=\dfrac{Q}{\varepsilon_0A}$. El campo es uniforme y paralelo al desplazamiento desde la placa positiva hasta la negativa, por lo que la diferencia de potencial en un campo uniforme da $\Delta V=Ed=\dfrac{Qd}{\varepsilon_0A}$. Al dividir $Q$ entre $\Delta V$ se obtiene $C=\dfrac{Q}{\Delta V}=\varepsilon_0\dfrac{A}{d}$ y se simplifica el factor $Q$.
:::
::::

## Condensadores en paralelo y en serie

::::teorema{#associazioni titolo="Capacidad equivalente"}
Dos condensadores conectados a los mismos nodos están en **paralelo**. Tienen la misma tensión y las cargas de las placas conectadas al mismo nodo se suman. Dos condensadores conectados en **serie** comparten un nodo intermedio. Si ese nodo está aislado de las demás ramas y es inicialmente neutro, sus dos placas tienen cargas iguales en valor absoluto y de signos opuestos. Por tanto, las tensiones se suman en serie y las cargas se suman en paralelo. Para dos condensadores se obtiene
$$
C_{\mathrm{eq,par}}=C_1+C_2,\qquad
\frac1{C_{\mathrm{eq,ser}}}=\frac1{C_1}+\frac1{C_2}.
$$

:::dimostrazione
En paralelo $Q_{\mathrm{tot}}=C_1\Delta V+C_2\Delta V$, por lo que el cociente entre esta carga y la tensión común es $C_1+C_2$. En serie $Q$ es el valor absoluto común de la carga y $\Delta V_{\mathrm{tot}}=\dfrac Q{C_1}+\dfrac Q{C_2}$. Al dividir entre $Q$ se obtiene el inverso de $C_{\mathrm{eq,ser}}$.
:::
::::

:::esempio{titolo="Cómo se reparte una tensión de 10 voltios"}
Dos condensadores de $2$ y $3\,\mathrm{\mu F}$ conectados en serie tienen una capacidad equivalente $1{,}2\,\mathrm{\mu F}$. A $10\,\mathrm V$, la carga en serie es $12\,\mathrm{\mu C}$ y las tensiones son $\dfrac{12}{2}\,\mathrm V=6\,\mathrm V$ y $\dfrac{12}{3}\,\mathrm V=4\,\mathrm V$. A igual carga, la caída de tensión es mayor en el condensador de menor capacidad. Si los mismos condensadores están en paralelo, cada uno tiene la tensión del generador y las cargas son, respectivamente, $20$ y $30\,\mathrm{\mu C}$. La capacidad equivalente vale entonces $5\,\mathrm{\mu F}$.

::schema{riferimento=0 linee="0,1.48 0,3 2.65,3;3.05,3 4.3,3;4.7,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.65,2.5 2.65,3.5;3.05,2.5 3.05,3.5;4.3,2.5 4.3,3.5;4.7,2.5 4.7,3.5" etichette="0.9,1.32,10 V;2.85,3.9,2 μF;4.5,3.9,3 μF" titolo="Los dos condensadores en serie están conectados a un generador de $10\,\mathrm V$"}
:::

:::attenzione
En serie la tensión no se divide necesariamente en partes iguales. Dos condensadores de $2\,\mathrm{\mu F}$ y $8\,\mathrm{\mu F}$ conectados a $10\,\mathrm V$ tienen $C_{\mathrm{eq}}=1{,}6\,\mathrm{\mu F}$ y $Q=16\,\mathrm{\mu C}$. Las tensiones son $\dfrac{16}{2}\,\mathrm V=8\,\mathrm V$ y $\dfrac{16}{8}\,\mathrm V=2\,\mathrm V$, en lugar de $5\,\mathrm V$ en cada uno. En general, $\Delta V_1=\Delta V\,\dfrac{C_2}{C_1+C_2}$.
:::

## Energía almacenada

:::teorema{#energia-condensatore titolo="Energía del campo eléctrico"}
Durante la carga de un condensador ideal, la tensión crece según $\Delta V=\dfrac QC$. Para una pequeña carga adicional $\Delta Q$, transferida de forma cuasiestática, el trabajo de carga es $\Delta V\,\Delta Q$. La energía final es el área del triángulo bajo la recta en la gráfica de tensión frente a carga y vale
$$
U_C=\frac12Q\Delta V=\frac12C(\Delta V)^2=\frac{Q^2}{2C}.
$$

::grafico{f="0.5*x" area="0.5*x;0;0;24" punti="24,12,pieno,A" xmin=0 xmax=30 ymin=0 ymax=16 nomi="Q,ΔV" legenda="C=2\,\mathrm{\mu F}" titolo="Carga en microculombios y tensión en voltios. El área del triángulo vale $144\,\mathrm{\mu J}$."}

El factor $\dfrac12$ aparece porque durante la carga la tensión parte de cero y aumenta hasta el valor final. Para un condensador plano en el vacío, al sustituir $C=\dfrac{\varepsilon_0 A}{d}$ y $\Delta V=Ed$ se obtiene $U_C=\dfrac12\varepsilon_0E^2Ad$. Al dividir entre el volumen $Ad$ se obtiene la densidad de energía $u_E=\dfrac12\varepsilon_0E^2$ en la región entre las placas, donde el campo es uniforme.
:::

:::esempio{titolo="Flash de una cámara fotográfica"}
Un condensador de $100\,\mathrm{\mu F}$ está cargado a $300\,\mathrm V$. La energía almacenada es
$$
U_C=\frac12\cdot100\cdot10^{-6}\cdot300^2\,\mathrm J=4{,}5\,\mathrm J.
$$
Si se descarga en $1{,}0\,\mathrm{ms}$, la potencia media es $\dfrac{4{,}5\,\mathrm J}{1{,}0\cdot10^{-3}\,\mathrm s}=4{,}5\,\mathrm{kW}$. El condensador acumula la energía lentamente y la devuelve en un tiempo breve, por lo que la potencia es mucho mayor que la del generador que lo carga.
:::

:::osservazione{titolo="Densidad de energía para dos valores del campo"}
Con $\varepsilon_0=8{,}85\cdot10^{-12}\,\mathrm{F/m}$, un campo de $3{,}0\cdot10^3\,\mathrm{V/m}$ tiene $u_E=\dfrac12\varepsilon_0E^2\simeq4{,}0\cdot10^{-5}\,\mathrm{J/m^3}$. En el aire se inicia una descarga alrededor de $3\cdot10^6\,\mathrm{V/m}$ y para ese campo $u_E\simeq40\,\mathrm{J/m^3}$. El campo es mil veces mayor y la densidad de energía un millón de veces mayor, porque $u_E$ depende del cuadrado de $E$.
:::

## Introducción de un dieléctrico

:::osservazione{#dielettrico titolo="Condensador aislado o conectado al generador"}
Si inicialmente hay vacío entre las placas y la geometría permanece fija, llenar el espacio con un dieléctrico lineal homogéneo multiplica la capacidad por $\varepsilon_r$. Si el condensador está **aislado**, la carga permanece constante, por lo que la tensión y la energía disminuyen según $\dfrac1C$. Si se mantiene conectado a un **generador ideal**, la tensión permanece constante, por lo que la carga y la energía almacenada aumentan en proporción a $C$.
:::

:::osservazione{titolo="Por qué el dieléctrico reduce el campo"}
Entre las placas, el campo polariza las moléculas del dieléctrico. En la cara próxima a la placa positiva aparece una carga de polarización negativa y en la cara próxima a la placa negativa, una carga positiva. Estas cargas generan un campo opuesto al de las placas. Con la carga $Q$ constante, el campo interior pasa a ser $E=\dfrac{E_0}{\varepsilon_r}$, donde $E_0$ es el campo en el vacío. Si se mantiene fijo el valor de $d$, también $\Delta V=Ed$ se divide entre $\varepsilon_r$, de acuerdo con $C'=\varepsilon_rC$. Para $\varepsilon_r=3$ la tensión pasa de $12\,\mathrm V$ a $4\,\mathrm V$.

::grafico{assi=0 uguale=1 poligoni="1,0.5 5,0.5 5,3.5 1,3.5" linee="0.5,3.5 5.5,3.5;0.5,0.5 5.5,0.5" etichette="0.2,4,+Q;0.2,0,−Q;1.6,3.1,− − − −;1.6,0.75,+ + + +;3,2,E = E₀/εᵣ" xmin=0 xmax=6 ymin=-0.5 ymax=4.5 titolo="El dieléctrico situado entre las placas presenta cargas de polarización en sus caras. El campo disminuye en un factor $\varepsilon_r$."}
:::

:::esempio{titolo="El mismo dieléctrico en dos circuitos"}
Un condensador de $2\,\mathrm{\mu F}$ está inicialmente a $12\,\mathrm V$, por lo que tiene $Q=24\,\mathrm{\mu C}$ y $U_C=144\,\mathrm{\mu J}$. Un dieléctrico con $\varepsilon_r=3$ eleva la capacidad a $6\,\mathrm{\mu F}$.

- Si se desconecta el condensador antes de introducir el dieléctrico, $Q=24\,\mathrm{\mu C}$. La tensión disminuye hasta $4\,\mathrm V$ y la energía hasta $\dfrac12\cdot24\cdot4\,\mathrm{\mu J}=48\,\mathrm{\mu J}$. La diferencia de $96\,\mathrm{\mu J}$ puede proporcionar trabajo mecánico o disiparse.
- Si el generador permanece conectado, $\Delta V=12\,\mathrm V$. La carga aumenta hasta $72\,\mathrm{\mu C}$ y la energía hasta $432\,\mathrm{\mu J}$. El generador desplaza $48\,\mathrm{\mu C}$ de carga a través de $12\,\mathrm V$ y aporta $576\,\mathrm{\mu J}$. De esta cantidad, $288\,\mathrm{\mu J}$ aumentan la energía del condensador. Los $288\,\mathrm{\mu J}$ restantes pueden transferirse en forma de trabajo mecánico o disiparse, según cómo se introduzca el dieléctrico.
:::

## Conductores esféricos

:::richiamo{titolo="Campo de una esfera conductora cargada"}
Se supone que una esfera conductora de radio $R$ está en equilibrio electrostático y tiene una carga total $Q$ en la superficie. Se quiere demostrar que el campo es nulo para $r<R$ y vale $E=k_e\dfrac{Q}{r^2}$ para $r>R$, como en el caso de una carga puntual $Q$ situada en el centro.
:::

::::teorema{#sfera-conduttrice titolo="Potencial y capacidad de una esfera conductora"}
Para una esfera conductora aislada de radio $R$ y carga $Q$, con potencial nulo en el infinito,
$$
V=\begin{cases}k_e\dfrac{Q}{r} & r\ge R,\\[8pt] k_e\dfrac{Q}{R} & r\le R.\end{cases}
$$
Por tanto, la esfera tiene una capacidad $C=\dfrac{Q}{V}=4\pi\varepsilon_0R$. La capacidad de un conductor aislado se mide tomando como referencia el infinito.

::grafico{f="x<10?899:8990/x" xmin=0 xmax=60 ymin=0 ymax=1000 punti="10,899,pieno,R" nomi="r,V" titolo="Distancia al centro en centímetros y potencial en voltios para $R=10\,\mathrm{cm}$ y $Q=10\,\mathrm{nC}$. En el interior el potencial es constante."}

:::dimostrazione
Fuera de la esfera el campo es igual al de una carga puntual $Q$ situada en el centro. Por tanto, las diferencias de potencial entre dos puntos exteriores son iguales y, con el cero en el infinito, el potencial es $k_e\dfrac{Q}{r}$. En la superficie vale $k_e\dfrac{Q}{R}$. Dentro de la esfera el campo es nulo, por lo que la diferencia de potencial entre dos puntos interiores cualesquiera es cero y el potencial es constante e igual al valor en la superficie. Por último, como $k_e=\dfrac{1}{4\pi\varepsilon_0}$, se obtiene $C=\dfrac{Q}{k_eQ/R}=4\pi\varepsilon_0R$.
:::
::::

:::esempio{titolo="La Tierra como conductor esférico"}
Con $R=6{,}37\cdot10^6\,\mathrm m$ la capacidad es $C=\dfrac{R}{k_e}\simeq7{,}09\cdot10^{-4}\,\mathrm F=709\,\mathrm{\mu F}$. Una esfera conductora de $10\,\mathrm{cm}$ de radio con $Q=10\,\mathrm{nC}$ tiene $V=\dfrac{8{,}99\cdot10^9\cdot10\cdot10^{-9}}{0{,}10}\,\mathrm V=899\,\mathrm V$ y su capacidad es $11{,}1\,\mathrm{pF}$.
:::

::::teorema{#sfere-collegate titolo="Esferas conductoras conectadas"}
Dos esferas conductoras de radios $R_1$ y $R_2$, muy alejadas entre sí, están conectadas por un hilo conductor delgado. Tienen el mismo potencial, sus cargas están en la proporción $\dfrac{Q_1}{Q_2}=\dfrac{R_1}{R_2}$ y sus densidades superficiales en la proporción $\dfrac{\sigma_1}{\sigma_2}=\dfrac{R_2}{R_1}$.

:::dimostrazione
El hilo y las dos esferas forman un solo conductor en equilibrio, por lo que los potenciales son iguales, $k_e\dfrac{Q_1}{R_1}=k_e\dfrac{Q_2}{R_2}$. Se deduce $\dfrac{Q_1}{Q_2}=\dfrac{R_1}{R_2}$. Como $\sigma=\dfrac{Q}{4\pi R^2}$, la razón entre las densidades es
$$
\frac{\sigma_1}{\sigma_2}=\frac{Q_1}{Q_2}\cdot\frac{R_2^2}{R_1^2}=\frac{R_1}{R_2}\cdot\frac{R_2^2}{R_1^2}=\frac{R_2}{R_1}.
$$
:::
::::

:::esempio{titolo="Efecto de las puntas"}
Dos esferas de radios $10\,\mathrm{cm}$ y $2{,}0\,\mathrm{cm}$ están conectadas y tienen una carga conjunta $12\,\mathrm{nC}$. Las cargas están en la proporción $5$, por lo que $Q_1=10\,\mathrm{nC}$ y $Q_2=2{,}0\,\mathrm{nC}$, y el potencial común es $899\,\mathrm V$. Los campos justo fuera de las superficies, $E=k_e\dfrac{Q}{R^2}$, valen $8{,}99\cdot10^3\,\mathrm{V/m}$ y $4{,}5\cdot10^4\,\mathrm{V/m}$. Donde el radio de curvatura es menor, la densidad de carga y el campo son mayores, y por eso una descarga se inicia más fácilmente en una punta.
:::

::::teorema{#condensatore-sferico titolo="Condensador esférico"}
Una esfera conductora de radio $R_1$ y carga $+Q$ está rodeada por una capa esférica conductora concéntrica de radio $R_2>R_1$, con carga total $-Q$. La tensión y la capacidad son
$$
\Delta V=k_eQ\left(\frac{1}{R_1}-\frac{1}{R_2}\right),\qquad
C=4\pi\varepsilon_0\frac{R_1R_2}{R_2-R_1}.
$$

:::dimostrazione
Para $R_1\le r\le R_2$ el potencial es la suma de dos contribuciones. La esfera interior aporta $k_e\dfrac{Q}{r}$. La capa, con una carga $-Q$ distribuida sobre una superficie esférica de radio $R_2$, produce en su interior un potencial constante, igual al valor en la superficie, es decir, $-k_e\dfrac{Q}{R_2}$. Por tanto, $V(r)=k_eQ\left(\dfrac{1}{r}-\dfrac{1}{R_2}\right)$. En la placa exterior $V(R_2)=0$ y en la interior $V(R_1)=k_eQ\left(\dfrac{1}{R_1}-\dfrac{1}{R_2}\right)$, que es la tensión $\Delta V$. Al dividir $Q$ entre $\Delta V$ y recordar que $k_e=\dfrac{1}{4\pi\varepsilon_0}$ se obtiene $C=\dfrac{R_1R_2}{k_e(R_2-R_1)}$.
:::
::::

:::osservazione{titolo="Comparación con el condensador plano"}
Con $R_1=5{,}0\,\mathrm{cm}$ y $R_2=6{,}0\,\mathrm{cm}$ se tiene $C\simeq33{,}4\,\mathrm{pF}$. Si el espacio entre las placas se reduce a $d=1{,}0\,\mathrm{mm}$, con $R_1=5{,}0\,\mathrm{cm}$ y $R_2=5{,}1\,\mathrm{cm}$, la fórmula da $283{,}6\,\mathrm{pF}$. El condensador plano con $A=4\pi R_1^2$ y la misma distancia da $\varepsilon_0\dfrac{A}{d}\simeq278{,}0\,\mathrm{pF}$, con una diferencia del $2{,}0\%$. Cuando $d\ll R_1$ las dos fórmulas coinciden porque $R_1R_2\simeq R_1^2$.
:::

## Conexión de condensadores cargados

::::teorema{#condensatori-collegati titolo="Tensión final y pérdida de energía"}
Dos condensadores de capacidades $C_1$ y $C_2$, con tensiones iniciales $V_1$ y $V_2$, se desconectan de los generadores y se conectan entre sí uniendo las placas positivas entre sí y las negativas entre sí. La tensión final común es
$$
V=\frac{C_1V_1+C_2V_2}{C_1+C_2},
$$
y la energía almacenada disminuye en
$$
\Delta U=\frac{1}{2}\,\frac{C_1C_2}{C_1+C_2}\,(V_1-V_2)^2\ge0.
$$

:::dimostrazione
Las placas positivas forman un sistema aislado, por lo que su carga total se conserva y vale $Q_1+Q_2=C_1V_1+C_2V_2$. Después de la conexión, los condensadores están en paralelo con una tensión común $V$, por lo que la carga total también vale $(C_1+C_2)V$. Al igualar se obtiene la fórmula de $V$. La energía final es $U_f=\dfrac{1}{2}(C_1+C_2)V^2=\dfrac{(C_1V_1+C_2V_2)^2}{2(C_1+C_2)}$ y la inicial es $U_i=\dfrac{1}{2}C_1V_1^2+\dfrac{1}{2}C_2V_2^2$. La diferencia es
$$
\begin{aligned}
U_i-U_f&=\frac{(C_1+C_2)(C_1V_1^2+C_2V_2^2)-(C_1V_1+C_2V_2)^2}{2(C_1+C_2)} \\[6pt]
&=\frac{C_1C_2V_1^2+C_1C_2V_2^2-2C_1C_2V_1V_2}{2(C_1+C_2)} \\[6pt]
&=\frac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}.
\end{aligned}
$$
El numerador es un cuadrado, por lo que $U_i-U_f\ge0$.
:::
::::

:::esempio{titolo="Un condensador cargado conectado a otro descargado"}
Un condensador de $4{,}0\,\mathrm{\mu F}$ a $12\,\mathrm V$ se conecta a otro de $2{,}0\,\mathrm{\mu F}$ descargado. La carga inicial es $48\,\mathrm{\mu C}$, por lo que $V=\dfrac{48}{6}\,\mathrm V=8{,}0\,\mathrm V$. La energía pasa de $288\,\mathrm{\mu J}$ a $\dfrac{1}{2}\cdot6\cdot8^2\,\mathrm{\mu J}=192\,\mathrm{\mu J}$. Se pierden $96\,\mathrm{\mu J}$, que equivalen a $\dfrac{1}{2}\cdot\dfrac{8}{6}\cdot12^2\,\mathrm{\mu J}$. La energía que falta se transforma en calor en los hilos, en una posible chispa y en radiación.
:::

:::attenzione
Si las placas se conectan con polaridad opuesta, la tensión del segundo condensador interviene con signo negativo. Con $4{,}0\,\mathrm{\mu F}$ a $12\,\mathrm V$ y $2{,}0\,\mathrm{\mu F}$ a $6{,}0\,\mathrm V$ conectados de positivo a negativo, se toma $V_2=-6{,}0\,\mathrm V$ y se obtiene $V=\dfrac{48-12}{6}\,\mathrm V=6{,}0\,\mathrm V$. Si se utilizase $+6{,}0\,\mathrm V$, se sumarían las cargas $48$ y $12\,\mathrm{\mu C}$ y se obtendría $10\,\mathrm V$. En este caso la energía pasa de $324\,\mathrm{\mu J}$ a $108\,\mathrm{\mu J}$.
:::
