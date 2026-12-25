---
titolo: "Electricidad, circuitos y magnetismo"
sommario: "De los signos de las cargas a los balances de energía, de los circuitos a los condensadores y de la fuerza magnética a la inducción."
---

## Elección del sistema para estudiar la carga y la interacción

:::osservazione
La **carga eléctrica** es una propiedad de las partículas que componen la materia. Existe en dos tipos, positivo y negativo. Los protones, en el núcleo del átomo, tienen carga positiva y los electrones, alrededor del núcleo, tienen carga negativa. Un cuerpo es **neutral** cuando contiene tantas cargas positivas como negativas. Cuando se frotan dos materiales, algunos electrones pasan de uno a otro. El que los recibe se vuelve negativo y el que los pierde se vuelve positivo, con cargas de igual valor. La carga no se crea ni se destruye: en un sistema aislado, la suma de todas las cargas, tomadas con su signo, se mantiene constante. Este es el **principio de conservación de la carga**.
:::

:::definizione{#coulomb titolo="Carga y ley de Coulomb"}
La carga se mide en culombios (C). La carga más pequeña que existe gratis es la **carga elemental**, $e\simeq1{,}602\cdot10^{-19}\,\mathrm C$. El protón tiene carga $+e$ y el electrón $-e$, y la carga de cada cuerpo es un múltiplo entero de $e$. Dos cargas ejercen una fuerza una sobre la otra. La **ley de Coulomb** da la magnitud de esta fuerza para dos cargas puntuales $q_1$ y $q_2$ en reposo, a distancia $r$ en el vacío:
$$
F=k_e\dfrac{|q_1q_2|}{r^2},\qquad k_e=\dfrac{1}{4\pi\varepsilon_0}\simeq8{,}99\cdot10^9\,\mathrm{N\,m^2/C^2}.
$$
La fuerza se dirige a lo largo de la línea que une las dos cargas. Las cargas del mismo signo se repelen y las cargas de signo opuesto se atraen.
:::

:::osservazione
La fuerza es proporcional al producto de las cargas e inversamente proporcional al cuadrado de la distancia. Si una carga se duplica, la fuerza se duplica. Si la distancia se duplica, la fuerza se convierte en un cuarto. Según la tercera ley de Newton, las dos cargas experimentan fuerzas iguales y opuestas, incluso si las cargas son diferentes. Dos cargas de $2{,}0\,\mu\mathrm C$ y $3{,}0\,\mu\mathrm C$ a una distancia de $0{,}30\,\mathrm m$ se repelen con una fuerza $F=8{,}99\cdot10^9\cdot\dfrac{2{,}0\cdot10^{-6}\cdot3{,}0\cdot10^{-6}}{0{,}30^2}\simeq0{,}60\,\mathrm N$. En el cálculo las cargas van en culombios y las distancias en metros. La fórmula da la magnitud, y el sentido se establece a partir de los signos de las cargas.

![Dos cargas opuestas con fuerzas de atracción de igual módulo. Comparación de la fuerza a distancias r y 2r.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/coulomb-es.svg)

Si varias cargas actúan sobre una carga, la fuerza total es la suma vectorial de las fuerzas ejercidas por cada una. Cada fuerza se calcula con la ley de Coulomb y luego se agregan los componentes. Con cargas en una línea, un eje es suficiente, y cada fuerza tiene el signo de su sentido.

La ley se aplica a las cargas puntuales, es decir, a las cargas pequeñas en comparación con la distancia que las separa, y a las esferas con carga uniformemente distribuida, utilizando la distancia entre los centros. Si dos pequeñas esferas conductoras idénticas con diferentes cargas se ponen en contacto, la carga total se divide por igual entre las dos.
:::

## El campo eléctrico como propiedad del espacio

:::osservazione
Una carga ejerce fuerzas sobre otras cargas incluso a distancia. Para describir este efecto, se dice que la carga crea alrededor de sí misma un **campo eléctrico**, presente en cada punto del espacio, incluso si no hay nada en ese punto. Para medirlo, se coloca una pequeña carga, llamada carga de prueba, en el punto y se mide la fuerza que experimenta.
:::

:::definizione{#campo-elettrico titolo="Campo, superposición y aceleración"}
El campo eléctrico en un punto es la fuerza que actúa sobre una carga colocada en ese punto, dividida por la propia carga, $\vec E=\dfrac{\vec F}{q}$. Es un vector. Tiene el sentido de la fuerza sobre una carga positiva, y una carga negativa experimenta una fuerza en el sentido opuesto. Conocer el campo da la fuerza en cualquier carga, $\vec F=q\vec E$. Por una carga puntual $Q$:
$$
\vec E=k_e\dfrac{Q}{r^2}\hat r,\qquad \vec E_{\mathrm{tot}}=\sum_i\vec E_i,\qquad \vec a=\dfrac{q\vec E}{m}.
$$
La primera fórmula dice que el campo de una carga puntual disminuye con el cuadrado de la distancia. Se dirige a lo largo de la recta que pasa por la carga, hacia fuera si $Q$ es positivo y hacia dentro si es negativo. El segundo es el **principio de superposición**: el campo de varias cargas es la suma vectorial de los campos de cada uno. El tercero da la aceleración de una partícula de masa $m$ y carga $q$ en el campo. El campo se mide en $\mathrm{N/C}$, una unidad equivalente a $\mathrm{V/m}$.
:::

:::osservazione
El campo está representado por **líneas de campo**, que siguen tres reglas.

- En cada punto la línea es tangente al campo.
- Las líneas dejan cargas positivas y entran en las negativas.
- Donde las líneas son más densas el campo es más fuerte.

Las líneas de campo indican la dirección de la fuerza y no la trayectoria de una carga. La fuerza determina la aceleración, y el camino también depende de la velocidad inicial.

Un **campo uniforme** tiene el mismo valor y dirección en todos los puntos. Se encuentra entre dos placas planas paralelas con cargas opuestas. Una partícula de carga $q$ entra con velocidad $v_0$ en la dirección $x$ en un campo uniforme dirigido a lo largo $y$. A lo largo de $x$ no hay fuerza y el movimiento es uniforme. A lo largo de $y$ la fuerza $qE$ es constante y el movimiento se acelera uniformemente:
$$
x=v_0t,\qquad y=\dfrac{qE}{2m}t^2,\qquad y=\dfrac{qE}{2mv_0^2}x^2.
$$
La trayectoria es una parábola, como la de un cuerpo lanzado horizontalmente en el campo gravitacional, con $\dfrac{qE}{m}$ en lugar de $g$. El tiempo que tarda la partícula en cruzar una zona de longitud $L$ depende solamente del movimiento a lo largo de $x$ y es $\dfrac{L}{v_0}$.

![Campo uniforme hacia arriba. Una carga positiva entra hacia la derecha y sigue una parábola distinta de las líneas verticales.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/campo-moto-es.svg)

Dos ejemplos muestran la suma de campos. En el punto medio entre dos cargas positivas iguales, los dos campos tienen la misma magnitud y sentidos opuestos, y, por tanto, el campo total es cero. En el punto medio entre dos cargas iguales de signo opuesto, ambos campos apuntan hacia la carga negativa, y, por tanto, el campo total es el doble que el de una sola carga.
:::

## Conservación del signo en los cálculos de potencial y energía

:::osservazione
Una carga en un campo eléctrico tiene una energía potencial, como una masa en el campo gravitacional. La **energía potencial eléctrica** $U$ depende de la carga y del punto donde está. El **potencial eléctrico** $V$ en un punto es la energía potencial de una carga colocada en ese punto, dividida por la carga $V=\dfrac Uq$. Depende solo de las cargas que crean el campo. Se mide en voltios, $1\,\mathrm V=1\,\mathrm{J/C}$. Solo importa la diferencia de potencial entre dos puntos, llamada también **tensión**, que es lo que mide un voltímetro. El punto de potencial cero se elige libremente.
:::

:::teorema{#potenziale titolo="Trabajo electrostático"}
Cuando una carga $q$ se mueve entre dos puntos con diferencia de potencial $\Delta V$, su energía potencial cambia en $\Delta U=q\,\Delta V$. El trabajo realizado por la fuerza eléctrica al pasar de A a B, y el cambio en la energía cinética, son:
$$
W_e=q(V_A-V_B)=-\Delta U,\qquad \Delta K=-q\Delta V+W_{\mathrm{ext}}.
$$
El término $W_{\mathrm{ext}}$ es el trabajo de cualquier otra fuerza. Si solo actúa la fuerza eléctrica, la energía cinética que gana la carga es igual a la energía potencial que pierde. Para cargas puntuales, con cero potencial a distancia infinita, el potencial en un punto P y la energía de un sistema de cargas son:
$$
V(P)=k_e\sum_i\dfrac{Q_i}{r_i},\qquad U_{\mathrm{sist}}=k_e\sum_{i<j}\dfrac{q_iq_j}{r_{ij}}.
$$
El potencial es un escalar, y, por tanto, las contribuciones de las cargas se suman como números, cada uno con el signo de su carga. En la energía del sistema, cada par de cargas aparece una sola vez.
:::

:::osservazione
Un electrón acelerado por una diferencia de potencial de $1\,\mathrm V$ gana una energía de $1{,}602\cdot10^{-19}\,\mathrm J$. Esta cantidad es una unidad de energía, el **electronvoltio**, $1\,\mathrm{eV}\simeq1{,}602\cdot10^{-19}\,\mathrm J$, utilizado para los átomos y la radiación. El voltio mide un potencial y el electronvoltio una energía.

En un campo uniforme, el potencial disminuye en el sentido del campo y la diferencia de potencial entre dos puntos separados por una distancia $d$ en la dirección del campo es $Ed$. Entre dos placas $2{,}0\,\mathrm{cm}$ separadas con una tensión de $100\,\mathrm V$, el campo es $\dfrac{100}{0{,}020}=5000\,\mathrm{V/m}$. En general, el campo es la pendiente del gráfico de potencial contra posición, con el signo cambiado, $E_x=-\dfrac{dV}{dx}$. El campo depende de la rapidez con que varía el potencial y no de su valor. Una **superficie equipotencial** consiste en puntos con el mismo potencial. El campo es perpendicular a él, y mover una carga a lo largo de él no requiere trabajo.

![Potencial linealmente decreciente y campo positivo constante. Cambiar la referencia no altera la pendiente.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/potenziale-es.svg)

Una carga positiva libre se mueve espontáneamente hacia puntos con menor potencial. Una carga negativa, como un electrón, se mueve hacia puntos con mayor potencial. En ambos casos la carga pierde energía potencial y gana energía cinética. Un electrón que comienza en reposo y cruza una diferencia de potencial de $100\,\mathrm V$ gana $100\,\mathrm{eV}=1{,}6\cdot10^{-17}\,\mathrm J$. Desde $K=\dfrac{mv^2}{2}$, con $m=9{,}11\cdot10^{-31}\,\mathrm{kg}$, su rapidez es $v=\sqrt{\dfrac{2K}{m}}\simeq5{,}9\cdot10^6\,\mathrm{m/s}$. Esta fórmula para la energía cinética se mantiene siempre que la rapidez sea mucho menor que la de la luz.
:::

## Las distintas respuestas de los conductores y los dieléctricos

:::osservazione
Los materiales se dividen en dos grupos según el comportamiento de sus cargas. En los **conductores**, como los metales, algunos de los electrones son libres de moverse por todo el material. En los **aislantes**, también llamados **dieléctricos**, como el vidrio y el plástico, los electrones permanecen ligados a sus átomos. Si una barra cargada positivamente se acerca a un conductor neutro, los electrones libres son atraídos y se mueven hacia el lado cercano a la barra. El lado cercano se vuelve negativo y el lado lejano positivo, mientras que la carga total permanece cero. Este fenómeno se llama **inducción electrostática**. El conductor es atraído por la varilla, porque las cargas negativas están más cerca que las positivas.
:::

:::definizione{#materiali titolo="Equilibrio y polarización"}
En un conductor en **equilibrio electrostático**, es decir, con cargas en reposo, se mantienen tres propiedades.

- El campo eléctrico dentro del conductor es cero.
- Todos los puntos del conductor tienen el mismo potencial.
- El exceso de carga se encuentra en la superficie.

En un dieléctrico las cargas no se mueven a través del material. En un campo eléctrico, sin embargo, en cada molécula las cargas positivas cambian ligeramente en un sentido y las negativas en el sentido opuesto. Este fenómeno se llama **polarización**.
:::

:::osservazione
La primera propiedad se explica de la siguiente manera. Si hubiera un campo dentro del conductor, los electrones libres experimentarían una fuerza y se moverían, y las cargas no estarían en reposo. Las propiedades se mantienen solo en equilibrio. En un cable que lleva una corriente las cargas se mueven, y hay un campo eléctrico en el cable. Además, el campo cero no significa potencial cero: el potencial del conductor es uniforme y generalmente tiene un valor distinto de cero.

![Conductor neutro con cargas separadas y dieléctrico con dipolos orientados por el campo externo.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/materiali-es.svg)

La **puesta a tierra** consiste en conectar un conductor a la tierra, que puede ceder o recibir electrones en cantidades prácticamente ilimitadas. Con él se carga un conductor por inducción, en tres pasos.

1. Una barra positiva se acerca al conductor neutro.
2. El conductor está conectado a tierra. Los electrones suben del suelo, atraídos por la varilla.
3. La conexión a tierra se retira y luego se quita la varilla. El conductor se queda con el exceso de electrones, y, por tanto, está cargado negativamente.

Un recinto cerrado de conducción protege su interior de los campos eléctricos externos. Este efecto se denomina **apantallamiento** y el recinto se conoce como jaula de Faraday.

En un dieléctrico polarizado las cargas desplazadas crean un campo opuesto al externo, y, por tanto, el campo dentro del material es más pequeño. La reducción se mide por la **permitividad relativa** $\varepsilon_r$, un número mayor que 1 que depende del material. Es aproximadamente 1 para el aire y aproximadamente 80 para el agua. En las fórmulas $\varepsilon=\varepsilon_r\varepsilon_0$ se usa en lugar de $\varepsilon_0$.
:::

## Interpretación de una medida de corriente y resistencia

:::osservazione
La **corriente eléctrica** es un movimiento ordenado de cargas. En los metales, los electrones se mueven. En soluciones, como los fluidos del cuerpo, los iones positivos y negativos se mueven. Por convención, la dirección de la corriente es aquella en la que las cargas positivas se moverían, y, por tanto, en los metales es opuesta a la dirección en la que se mueven los electrones. En un circuito no se agota la corriente: la corriente que entra en un componente es igual a la corriente que sale de él. Lo que absorbe el componente es energía.
:::

:::definizione{#ohm titolo="Corriente y leyes de Ohm"}
La **corriente** $I$ es la carga que cruza una sección del cable en un segundo, $I=\dfrac{\Delta q}{\Delta t}$. Se mide en amperios, $1\,\mathrm A=1\,\mathrm{C/s}$. Para hacer que una corriente fluya en un conductor, se necesita una diferencia de potencial a través de sus extremos. Para muchos conductores **la primera ley de Ohm** sostiene: la diferencia de potencial es proporcional a la corriente. La constante de proporcionalidad es la **resistencia** $R$, que mide cuánto se opone el conductor al flujo de corriente. **La segunda ley de Ohm** da la resistencia de un alambre:
$$
\Delta V=RI,\qquad R=\rho_e\dfrac{L}{A}.
$$
La resistencia se mide en ohmios, $1\,\Omega=1\,\mathrm{V/A}$. En la segunda ley $L$ es la longitud del alambre, $A$ el área de su sección y $\rho_e$ la **resistividad** del material, en $\Omega\,\mathrm m$. Un cable más largo tiene más resistencia y un cable más grueso tiene menos. Una resistencia $100\,\Omega$ conectada a una batería $9\,\mathrm V$ lleva una corriente $I=\dfrac{9}{100}=0{,}09\,\mathrm A$.
:::

:::osservazione
La resistividad es una propiedad del material: es baja en metales y extremadamente alta en aislantes. La resistencia es una propiedad del objeto individual, porque también depende de su forma. Si el radio de un cable se duplica, el área de la sección se cuadruplica y la resistencia se convierte en un cuarto. La resistividad de los metales aumenta con la temperatura.

![Gráfica de tensión frente a intensidad para dos resistencias óhmicas. La pendiente de V frente a I es la resistencia.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/ohm-es.svg)

Un conductor que sigue la primera ley de Ohm se llama **ohmico**. Su gráfico de tensión contra corriente es una recta a través del origen, y la pendiente de la línea es la resistencia. Si los ejes se intercambian, con corriente contra tensión, la pendiente es $\dfrac1R$. Para un componente no óhmico, como un diodo, el gráfico es una curva y la resistencia cambia con la tensión.

Un circuito necesita un **generador**, como una batería, que mantenga una diferencia de potencial entre sus dos terminales. Un generador ideal siempre mantiene el misma tensión, y la corriente depende de lo que está conectado a él. Se utilizan dos instrumentos para las mediciones.

- El **amperímetro** mide la corriente. Se inserta en serie con el componente, y, por tanto, que la corriente pasa a través de él, y tiene casi cero resistencia.
- El **voltímetro** mide la diferencia de potencial. Está conectado en paralelo, a través de los dos extremos del componente, y tiene una resistencia muy grande.
:::

## Resistencias, nudos y disipación

:::osservazione
Los componentes de un circuito están conectados de dos maneras.

- Dos componentes están **en serie** si están conectados uno tras otro en el mismo cable, sin ramas entre ellos. La misma corriente pasa a través de ellos.
- Dos componentes están **en paralelo** si sus extremos están conectados a los mismos dos puntos. Tienen la misma diferencia de potencial.

Un punto donde tres o más cables se encuentran se llama **nodo**. El tipo de conexión se reconoce siguiendo los cables, y no desde la posición de los componentes en el dibujo.
:::

:::teorema{#circuiti titolo="Redes de resistencias y efecto Joule"}
En un nodo la suma de las corrientes que entran es igual a la suma de las que salen, porque la carga se conserva. Varias resistencias conectadas son equivalentes a una sola resistencia, cuya **resistencia equivalente** es $R_s$ para resistencias en serie y $R_p$ para aquellas en paralelo:
$$
R_s=\sum_iR_i,\qquad \dfrac{1}{R_p}=\sum_i\dfrac{1}{R_i}.
$$
Una resistencia que lleva una corriente se calienta. Este fenómeno se llama **efecto Joule**. La energía eléctrica que se convierte en calor en un segundo es la energía:
$$
P=I\Delta V=RI^2=\dfrac{(\Delta V)^2}{R},\qquad E_{\mathrm{dis}}=Pt
$$
Las tres formas de la potencia son equivalentes y una pasa de una a otra con la ley de Ohm. En un tiempo $t$ la energía disipada es $Pt$. Un calentador $230\,\mathrm V$, $1000\,\mathrm W$ lleva $I=\dfrac{P}{\Delta V}\simeq4{,}3\,\mathrm A$ y en una hora consume $1000\cdot3600=3{,}6\cdot10^6\,\mathrm J$, es decir, un kilovatio-hora.
:::

:::osservazione
En serie, la resistencia equivalente es la suma de las resistencias y, por tanto, es mayor que cada una. La tensión del generador se divide entre las resistencias, en proporción a las resistencias. En paralelo, la resistencia equivalente es menor que la más pequeña, porque la corriente tiene más trayectorias. La corriente del generador se divide entre las ramas, y la corriente más grande pasa a través de la rama con menos resistencia. Un circuito con ambos tipos de conexión se resuelve en pasos: cada serie o grupo paralelo se reemplaza por su resistencia equivalente hasta que se obtiene una sola resistencia, se calcula la corriente total y luego se vuelve a trabajar para encontrar la tensión y la corriente de cada resistencia.

![Circuito de 12 V con una resistencia de 2 Ω en serie con el paralelo de 6 y 3 Ω. Se indican los nodos y las corrientes.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/circuito-es.svg)

En el circuito de la figura, una resistencia $2\,\Omega$ está en serie con dos resistencias de $6\,\Omega$ y $3\,\Omega$ en paralelo entre sí, y el generador es $12\,\mathrm V$. El cálculo se realiza en cuatro pasos.

1. El par paralelo da $\dfrac{1}{R_p}=\dfrac16+\dfrac13=\dfrac12$, y, por tanto, $R_p=2\,\Omega$.
2. La resistencia total es $2+2=4\,\Omega$ y la corriente total es $\dfrac{12}{4}=3\,\mathrm A$.
3. A través de la resistencia $2\,\Omega$, la tensión es $2\cdot3=6\,\mathrm V$. A través del par paralelo $12-6=6\,\mathrm V$ permanece.
4. A través de la resistencia $6\,\Omega$ $\dfrac66=1\,\mathrm A$ fluye y a través de la resistencia $3\,\Omega$ $\dfrac63=2\,\mathrm A$. La suma es $3\,\mathrm A$, como la corriente total.

Las potencias disipadas son $2\cdot3^2=18\,\mathrm W$, $6\cdot1^2=6\,\mathrm W$ y $3\cdot2^2=12\,\mathrm W$. La suma, $36\,\mathrm W$, es igual a la potencia suministrada por el generador, $12\cdot3=36\,\mathrm W$.

La resistencia que se disipa más depende de la conexión. En serie, la corriente es la misma, y en $P=RI^2$ la resistencia mayor se disipa más. En paralelo, la tensión es la misma, y en $P=\dfrac{(\Delta V)^2}{R}$ la resistencia más pequeña se disipa más. En un circuito abierto, es decir, uno roto, la corriente es cero y todo la tensión del generador aparece a través de la ruptura. En un **cortocircuito** los dos terminales del generador están unidos por un cable de casi cero resistencia. La corriente se vuelve muy grande, y solo la pequeña resistencia interna del generador la limita.
:::

## Geometría, carga y energía de los condensadores

:::osservazione
Un **condensador** es un dispositivo que almacena carga y energía. Se compone de dos conductores cercanos, llamados **placas**, separados por un aislante. Cuando se conecta a un generador, una placa adquiere una carga $+q$ y la otra una carga $-q$. Se forma un campo eléctrico entre las placas. La carga de los medios de condensador $q$, el valor de la carga en una de las dos placas.
:::

:::definizione{#condensatori titolo="Capacidad eléctrica y almacenamiento"}
La carga almacenada es proporcional a la tensión entre las placas. La **capacidad** $C=\dfrac{q}{\Delta V}$ es la carga almacenada por cada voltio de diferencia de potencial. Se mide en faradios, $1\,\mathrm F=1\,\mathrm{C/V}$. El faradio es una unidad muy grande y en la práctica se utilizan microfaradios y picofaradios. Para un condensador de placa paralela, compuesto por dos placas paralelas de área $A$ separadas por una distancia $d$, la capacidad y la energía almacenada son:
$$
C=\dfrac{\varepsilon A}{d},\qquad U_C=\dfrac12q\Delta V=\dfrac12C(\Delta V)^2=\dfrac{q^2}{2C}.
$$
La capacidad depende solamente de la forma del condensador y del material entre las placas. Es más grande con placas más grandes y más cercanas. Un condensador $10\,\mu\mathrm F$ cargado en $12\,\mathrm V$ almacena una carga $q=C\Delta V=120\,\mu\mathrm C$ y una energía $\dfrac12\cdot10\cdot10^{-6}\cdot12^2=7{,}2\cdot10^{-4}\,\mathrm J$.
:::

:::osservazione
El factor $\dfrac12$ aparece en la energía porque durante la carga la tensión no es constante: crece desde cero hasta el valor final $\Delta V$. Las primeras cargas se transfieren casi sin trabajo y las últimas contra la tensión total, y, por tanto, en promedio, cada carga se transfiere a la tensión $\dfrac{\Delta V}{2}$. La energía depende del cuadrado de la tensión, y, por tanto, con el doble de la tensión es cuatro veces mayor.

![Condensador de placas paralelas. Se compara la inserción de un dieléctrico a carga constante y a tensión constante.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/condensatore-es.svg)

Si el espacio entre las placas se llena con un dieléctrico de permitividad $\varepsilon_r$, la capacidad se hace $\varepsilon_r$ veces mayor. El efecto sobre las otras cantidades depende de cómo se conecte el condensador.

- **Condensador desconectado del generador.** La carga no puede cambiar. La capacidad aumenta, y, por tanto, la tensión $\Delta V=\dfrac qC$ y la energía $\dfrac{q^2}{2C}$ se hacen $\varepsilon_r$ veces más pequeñas.
- **Condensador conectado al generador.** La tensión no puede cambiar. La capacidad aumenta, y, por tanto, la carga $q=C\Delta V$ y la energía $\dfrac12C(\Delta V)^2$ se hacen $\varepsilon_r$ veces más grandes. El generador suministra la carga extra.

La **membrana celular** se comporta como un condensador. La bicapa lipídica es un aislante delgado, y los fluidos en sus dos lados son conductores. Las cargas opuestas se acumulan en las dos caras, produciendo un potencial de membrana de aproximadamente $70\,\mathrm{mV}$. La membrana es muy delgada, y, por tanto, muy pocas cargas son suficientes para producir este tensión, y la composición de los fluidos en los dos lados permanece prácticamente sin cambios.
:::

## Reconstrucción de las restricciones en redes de condensadores

:::osservazione
Los condensadores también están conectados en serie y en paralelo, y se reemplazan por un condensador equivalente. Las reglas se intercambian en comparación con las de las resistencias: las capacidades se agregan en paralelo y en serie sus recíprocos se agregan.
:::

:::teorema{#reti-condensatori titolo="Conexiones ideales"}
En paralelo, todos los condensadores tienen la misma tensión $\Delta V$, y la carga total es la suma de las cargas de cada uno:
$$
q_{\mathrm{tot}}=\sum_i C_i\Delta V,\qquad C_{\mathrm{eq}}=\sum_iC_i.
$$
En serie todos los condensadores tienen la misma carga $q$, y la tensión total es la suma de las tensiones de cada uno:
$$
\Delta V_{\mathrm{tot}}=\sum_i\dfrac{q}{C_i},\qquad \dfrac1{C_{\mathrm{eq}}}=\sum_i\dfrac1{C_i}.
$$
:::

:::osservazione
En serie la carga es la misma por la siguiente razón. Las dos placas conectadas entre sí, una de un condensador y otra de la siguiente, forman un conductor aislado, inicialmente neutro. Si la carga $-q$ aparece en uno, $+q$ aparece en el otro. Dado que $\Delta V_i=\dfrac{q}{C_i}$, en serie el condensador con la capacidad más pequeña tiene la tensión más grande.

![Condensadores de 3 y 6 μF en serie con la misma carga y en paralelo con la misma tensión.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/reti-capacita-es.svg)

Dos condensadores de $3\,\mu\mathrm F$ y $6\,\mu\mathrm F$ están conectados a un generador $12\,\mathrm V$.

- **En serie.** $\dfrac{1}{C_{\mathrm{eq}}}=\dfrac13+\dfrac16=\dfrac12$, por lo que $C_{\mathrm{eq}}=2\,\mu\mathrm F$. El precio es $q=2\cdot12=24\,\mu\mathrm C$ para ambos. Las tensiones son $\dfrac{24}{3}=8\,\mathrm V$ y $\dfrac{24}{6}=4\,\mathrm V$, con la suma $12\,\mathrm V$.
- **En paralelo.** $C_{\mathrm{eq}}=3+6=9\,\mu\mathrm F$. Ambos tienen $12\,\mathrm V$. Las cargas son $3\cdot12=36\,\mu\mathrm C$ y $6\cdot12=72\,\mu\mathrm C$.

En un circuito con una batería, la corriente fluye en los cables solo mientras el condensador se está cargando. Cuando se carga la corriente cae a cero, porque hay un aislante entre las placas. En corriente continua, un condensador cargado es por tanto equivalente a una interrupción en el circuito.
:::

## Cómo cambia el campo magnético la dirección sin realizar trabajo sobre una carga

:::osservazione
El **campo magnético** es el campo creado por los imanes y por las corrientes eléctricas. Está escrito en $\vec B$. El experimento de Oersted mostró la relación entre electricidad y magnetismo: una aguja de brújula cerca de un cable se mueve cuando una corriente fluye en el cable. Alrededor de un cable recto las líneas del campo magnético son círculos centrados en el cable. El sentido se encuentra con la mano derecha. Los puntos del pulgar en la dirección de la corriente, y los otros dedos, rizados, indican el sentido de las líneas. Las líneas de campo magnético siempre están cerradas, porque no existen cargas magnéticas aisladas.
:::

:::definizione{#lorentz titolo="Fuerza magnética y movimiento"}
El campo magnético se mide en teslas (T). Ejerce una fuerza sobre cargas móviles, llamada la **fuerza de Lorentz**. La fuerza total sobre una carga en presencia de un campo eléctrico y magnético es $\vec F=q(\vec E+\vec v\times\vec B)$. La parte magnética es:
$$
\vec F_B=q\vec v\times\vec B,\qquad F_B=|q|vB\sin\theta.
$$
En la fórmula $\theta$ es el ángulo entre la velocidad y el campo. La fuerza es perpendicular tanto a la velocidad como al campo. Es mayor cuando la carga se mueve perpendicular al campo y cero cuando se mueve paralelamente al campo o está en reposo. En un cable recto de longitud $\ell$ que lleva una corriente $I$ la fuerza es $\vec F=I\vec\ell\times\vec B$, con $\vec\ell$ en la dirección de la corriente.
:::

:::osservazione
El sentido de la fuerza en una carga positiva se encuentra con la mano derecha. El pulgar apunta a lo largo de la velocidad y los otros dedos a lo largo del campo. La fuerza sale de la palma. Para una carga negativa el sentido es opuesto. En los dibujos, un vector perpendicular a la página se muestra como $\odot$ si sale de la página hacia el espectador y como $\otimes$ si entra en la página.

![Carga positiva hacia la derecha en un campo entrante, con fuerza hacia arriba y trayectoria circular.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/lorentz-es.svg)

La fuerza magnética es siempre perpendicular a la velocidad, y, por tanto, no funciona. Cambia la dirección de la velocidad y no su magnitud, y la energía cinética de la partícula permanece constante. Por tanto, una partícula que entra en un campo uniforme con velocidad perpendicular al campo describe una circunferencia con rapidez constante. La fuerza magnética es la fuerza centrípeta:
$$
|q|vB=\dfrac{mv^2}{r},\qquad r=\dfrac{mv}{|q|B},\qquad T=\dfrac{2\pi m}{|q|B}.
$$
El radio $r$ es mayor para partículas más pesadas y más rápidas, y más pequeño en un campo más fuerte. El período $T$ no depende de la velocidad. Un protón ($m=1{,}67\cdot10^{-27}\,\mathrm{kg}$) con rapidez $1{,}0\cdot10^6\,\mathrm{m/s}$ en un campo de $0{,}50\,\mathrm T$ viaja alrededor de un círculo de radio $r=\dfrac{1{,}67\cdot10^{-27}\cdot1{,}0\cdot10^6}{1{,}602\cdot10^{-19}\cdot0{,}50}\simeq0{,}021\,\mathrm m$. Si la velocidad también tiene una componente paralela al campo, esta componente no cambia y la trayectoria es una hélice.
:::

## Inducción y oposición a la variación del flujo

:::osservazione
Un campo magnético que cambia con el tiempo produce una corriente en un circuito, incluso sin batería. Este fenómeno se llama **inducción electromagnética**. Si un imán se acerca a una bobina conectada a un amperímetro, el instrumento muestra una corriente mientras el imán se mueve. Cuando el imán está en reposo, la corriente es cero, incluso si el imán está cerca. La corriente aparece cuando el campo a través de la bobina cambia.
:::

:::teorema{#induzione titolo="Ley de Faraday–Neumann–Lenz"}
La cantidad que importa es el **flujo magnético** $\Phi_B$ a través del circuito, que mide cuánto campo cruza su superficie. Para un bucle plano de área $A$ en un campo uniforme es igual a $\Phi_B=BA\cos\theta$, donde $\theta$ es el ángulo entre el campo y la perpendicular al bucle. Se mide en webers, $1\,\mathrm{Wb}=1\,\mathrm{T\,m^2}$. El flujo cambia si el campo cambia, si el área cambia o si el bucle gira. La **ley de Faraday-Neumann-Lenz** establece que la variación del flujo produce en el circuito una **fuerza electromotriz** $\mathcal E$, es decir, una tensión igual a la rapidez con la que varía el flujo. Para una bobina de $N$ vueltas:
$$
\mathcal E=-N\dfrac{d\Phi_B}{dt},\qquad \mathcal E_{\mathrm m}=-N\dfrac{\Delta\Phi_B}{\Delta t}.
$$
La primera fórmula da el valor en un instante y la segunda el valor promedio sobre un intervalo $\Delta t$. Una bobina de 100 vueltas, en la que el flujo por vuelta aumenta $2{,}0\cdot10^{-3}\,\mathrm{Wb}$ en $0{,}10\,\mathrm s$, tiene una fuerza electromotriz promedio de magnitud $100\cdot\dfrac{2{,}0\cdot10^{-3}}{0{,}10}=2{,}0\,\mathrm V$. La fuerza electromotriz, a pesar de su nombre, es una tensión y se mide en voltios.
:::

:::osservazione
El signo menos en la fórmula es la **ley de Lenz**, que da la dirección de la corriente inducida: la corriente inducida crea un campo magnético que se opone al cambio en el flujo que lo produjo. Se opone al cambio, no al campo. Los dos casos son los siguientes.

- Si el flujo aumenta, el campo de la corriente inducida es opuesto al campo externo.
- Si el flujo disminuye, el campo de la corriente inducida tiene el mismo sentido que el campo externo.

Por ejemplo, una espira está situada en un campo magnético entrante cuya intensidad aumenta. La corriente inducida genera un campo saliente y, por la regla de la mano derecha, circula en sentido antihorario. Si la intensidad del mismo campo disminuye, la corriente inducida genera un campo entrante y circula en sentido horario.

![Espira en un campo entrante creciente. Corriente antihoraria y campo inducido saliente. La gráfica de flujo distingue la pendiente del valor.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/induzione-es.svg)

Si el circuito está cerrado y tiene resistencia $R$, la corriente inducida es $I=\dfrac{|\mathcal E|}{R}$. Si el circuito está abierto, la fuerza electromotriz sigue ahí y no fluye corriente.

La ley de Lenz es una consecuencia de la conservación de la energía. Cuando un imán se acerca a un bucle, la corriente inducida repele el imán. Por tanto, se debe trabajar para acercarla, y este trabajo se convierte en la energía eléctrica de la corriente, que se disipa como calor en el bucle.

En un gráfico de flujo contra el tiempo, la fuerza electromotriz es la pendiente, con el signo cambiado. Un gran flujo constante da cero fuerza electromotriz. Un flujo que cambia rápidamente da una gran fuerza electromotriz, incluso en el instante en que el flujo es cero.
:::
