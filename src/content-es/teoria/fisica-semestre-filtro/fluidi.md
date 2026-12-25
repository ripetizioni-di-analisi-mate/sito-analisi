---
titolo: "Mecánica de fluidos y modelos de circulación"
sommario: "Presiones manométrica y absoluta, equilibrio y empuje, conservación de la masa y la energía, viscosidad y redes hidráulicas, interfaces y capilaridad."
---
:::osservazione{titolo="Tres balances para fluidos"}
Un fluido es una sustancia que fluye, es decir, un **líquido** o un gas. El capítulo tiene tres partes. El primero se refiere a los fluidos en reposo, en los que la presión depende de la profundidad. El segundo se refiere a los fluidos en movimiento, descritos mediante la conservación de la masa y de la energía y el rozamiento interno, llamado viscosidad. La tercera se refiere a la superficie de los líquidos, que se comporta como una película estirada. La mayoría de los ejemplos provienen de la circulación sanguínea y la respiración.
:::

## Estados de la materia, densidad y presión

:::osservazione{titolo="Sólidos, líquidos y gases"}
Un sólido tiene su propia forma y volumen. Un fluido no tiene forma propia y toma la de su recipiente. Los fluidos son de dos tipos.

- Un **líquido** tiene su propio volumen. Es casi **incompresible**, es decir, su densidad permanece prácticamente igual incluso si la presión aumenta mucho.
- Un **gas** no tiene volumen propio y ocupa todo el espacio disponible. Es compresible, es decir, su densidad cambia con la presión.
:::

:::definizione{#pressione-densita titolo="Densidad y presión"}
Dos cantidades describen un fluido. La **densidad** $\rho$ es la masa contenida en una unidad de volumen. La **presión** $p$ es la fuerza que actúa perpendicularmente sobre una superficie, dividida por el área de la superficie.
$$
\rho=\dfrac{m}{V},\qquad p=\dfrac{F_\perp}{A}.
$$
La densidad se mide en $\mathrm{kg/m^3}$. El agua tiene una densidad de $1000\,\mathrm{kg/m^3}$ y la sangre de alrededor de $1060\,\mathrm{kg/m^3}$. La presión se mide en pascales, $\mathrm{Pa}=\mathrm{N/m^2}$. En un fluido en reposo la presión en un punto es la misma en todas las direcciones, y, por tanto, es un escalar. La fuerza que el fluido ejerce sobre una pared es siempre perpendicular a la pared.
:::

:::osservazione{titolo="Fuerza, referencia y conversiones"}
De la definición se deduce que $F=pA$. La misma fuerza en un área más pequeña produce una presión mayor. Una persona que pesa $700\,\mathrm{N}$ de pie sobre dos zapatos de área total $350\,\mathrm{cm^2}=0{,}035\,\mathrm{m^2}$ ejerce sobre el suelo una presión de $\dfrac{700}{0{,}035}=2{,}0\cdot10^4\,\mathrm{Pa}$. En tacones de aguja de área total $2\,\mathrm{cm^2}$ la presión es 175 veces mayor.

La presión se expresa de dos maneras, de acuerdo con el valor tomado como cero.

- La **presión absoluta** se mide a partir del vacío. Siempre es positivo.
- La **presión manométrica** es la diferencia entre la presión absoluta y la presión atmosférica. Es el que muestran casi todos los instrumentos, incluido el esfigmomanómetro utilizado para medir la presión arterial.
$$
p_{\mathrm{rel}}=p_{\mathrm{abs}}-p_{\mathrm{atm}}.
$$
Una presión manométrica negativa indica una presión absoluta por debajo de la atmosférica. Con $p_{\mathrm{atm}}=101\,\mathrm{kPa}$, una presión manométrica de $-20\,\mathrm{kPa}$ corresponde a una presión absoluta de $101-20=81\,\mathrm{kPa}$, como en la figura. En la diferencia entre dos presiones la presión atmosférica se cancela, y, por tanto, la diferencia es la misma en ambos sentidos.

En medicina la presión se mide en milímetros de mercurio, con $1\,\mathrm{mmHg}\simeq133{,}3\,\mathrm{Pa}$. La atmósfera estándar es $1\,\mathrm{atm}=101325\,\mathrm{Pa}=760\,\mathrm{mmHg}$. Una presión sanguínea de $120\,\mathrm{mmHg}$ es una presión manométrica y corresponde a $120\cdot133{,}3\simeq1{,}6\cdot10^4\,\mathrm{Pa}$. Para volúmenes y áreas se necesitan las conversiones $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$, $1\,\mathrm{mL}=10^{-6}\,\mathrm{m^3}$ y $1\,\mathrm{cm^2}=10^{-4}\,\mathrm{m^2}$.

![Escala con presión absoluta de 81 kPa, atmosférica de 101 kPa y manométrica de −20 kPa.](/figure/fisica-semestre-filtro/fluidi/pressure-es.svg)
:::

## Equilibrio hidrostático y manómetros

:::osservazione{titolo="Balance de una columna en reposo"}
En un líquido en reposo la presión aumenta con la profundidad, porque cada capa soporta el peso del líquido por encima de ella. Considerar una columna vertical de líquido, de área base $A$ y altura $h$. En la cara superior la presión es $p_0$ y en la base es $p$. La columna está en reposo, y, por tanto, la fuerza hacia arriba sobre la base, $pA$, equilibra la fuerza hacia abajo sobre la cara superior, $p_0A$, más el peso de la columna, $\rho Ahg$. De $pA=p_0A+\rho Ahg$, dividiendo por $A$, se obtiene la siguiente ley.
:::

:::teorema{#stevino titolo="Ley hidrostática"}
En un líquido en reposo de densidad $\rho$, la presión en la profundidad $h$ por debajo de un nivel en el que la presión es $p_0$ es:
$$
p=p_0+\rho gh.
$$
El área $A$ no aparece. Por tanto, la presión depende solo de la profundidad y no de la forma o anchura del recipiente. Se tiene dos puntos a la misma altura, en el mismo líquido en reposo sin interrupción entre ellos, tienen la misma presión. En el agua la presión aumenta en aproximadamente $1\,\mathrm{atm}$ cada $10\,\mathrm{m}$, porque $1000\cdot9{,}81\cdot10\simeq9{,}8\cdot10^4\,\mathrm{Pa}$.
:::

:::osservazione{titolo="Vasos y columnas manométricas"}
La ley de Stevin es el principio de trabajo de los instrumentos que miden la presión con una columna de líquido.

El **manómetro de tubo en U** es un tubo en forma de U que contiene un líquido. Un brazo está conectado al gas cuya presión se va a medir y el otro está abierto al aire. Si el gas tiene una presión por encima de la atmosférica, empuja el líquido hacia abajo en su propio brazo y lo hace subir en el otro. La diferencia de nivel $\Delta h$ entre los dos brazos da la presión manométrica del gas, $p_{\mathrm{gas}}-p_{\mathrm{atm}}=\rho g\Delta h$. En general, a lo largo de un tubo que contiene líquidos en reposo, la presión aumenta en $\rho gh$ cuando uno baja en $h$ y disminuye en la misma cantidad cuando uno sube. Si hay más de un líquido, en cada estiramiento se usa la densidad del líquido presente.

El **barómetro Torricelli** mide la presión atmosférica. Es un tubo lleno de mercurio, cerrado en la parte superior e invertido en un plato de mercurio. El mercurio cae hasta que la columna tiene alrededor de $760\,\mathrm{mm}$ de altura, y un espacio casi vacío se deja por encima de ella. La presión atmosférica, que actúa sobre el plato, apoya la columna:
$$
p_{\mathrm{atm}}-p_{\mathrm{sup}}=\rho_{\mathrm{Hg}}gh.
$$
La presión $p_{\mathrm{sup}}$ por encima de la columna es casi cero, y, por tanto, $p_{\mathrm{atm}}=\rho_{\mathrm{Hg}}gh$. Con $\rho_{\mathrm{Hg}}=13600\,\mathrm{kg/m^3}$ y $h=0{,}760\,\mathrm{m}$ se obtiene $13600\cdot9{,}81\cdot0{,}760\simeq1{,}01\cdot10^5\,\mathrm{Pa}$. La unidad milimétrica de mercurio proviene de este instrumento. La altura $h$ se mide verticalmente, incluso si el tubo está inclinado.
:::

:::esempio{titolo="Diferencia de altura"}
En una persona de pie, el corazón y un punto en el brazo bajado están separados verticalmente aproximadamente $0{,}40\,\mathrm{m}$. La sangre tiene una densidad de $1060\,\mathrm{kg/m^3}$. Si la sangre estuviera en reposo, la diferencia de presión entre los dos puntos sería:
$$
\Delta p=1060\cdot9{,}81\cdot0{,}40\,\mathrm{Pa}
\simeq4{,}16\cdot10^3\,\mathrm{Pa}\simeq31{,}2\,\mathrm{mmHg}.
$$
La presión es mayor en el punto inferior. Por esta razón, la presión arterial se mide en el brazo sostenido a la altura del corazón: a una altura diferente, el instrumento mostraría un valor más alto o más bajo en algunas decenas de mmHg.
:::

:::osservazione{titolo="Lectura de la gráfica de presión hidrostática"}
![Presión manométrica en agua en reposo. Recta de 0 a 19,62 kPa entre 0 y 2 m de profundidad.](/figure/fisica-semestre-filtro/fluidi/hydrostatic-es.svg)
:::

## Principio de Pascal y empuje

:::osservazione{titolo="Incrementos de presión en una prensa hidráulica"}
Un líquido encerrado en un recipiente transmite cambios de presión. Si se presiona un pistón, la presión aumenta en la misma cantidad en todos los puntos del líquido. Esta es la base de la **prensa hidráulica**, hecha de dos cilindros conectados de área diferente, llenos de líquido, cada uno cerrado por un pistón.
:::

:::teorema{#pascal-archimede titolo="Transmisión de la presión y empuje"}
**El principio de Pascal** establece que un cambio en la presión aplicada a un líquido cerrado se transmite sin cambios a todos los puntos del líquido. En la prensa hidráulica la presión bajo los dos pistones es la misma, así que:
$$
\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}.
$$
Una pequeña fuerza sobre el pistón pequeño produce una gran fuerza sobre el pistón grande. Con $A_2=10A_1$ la fuerza es diez veces mayor.

El **principio de Arquímedes** establece que un cuerpo sumergido en un fluido recibe una fuerza ascendente, llamada **empuje**, igual al peso del fluido que el cuerpo desplaza:
$$
F_A=\rho_f gV_{\mathrm{sum}}.
$$
En la fórmula $\rho_f$ es la densidad del fluido, no la del cuerpo, y $V_{\mathrm{sum}}$ es el volumen de la parte sumergida. Un cuerpo de volumen $2\,\mathrm{L}=2\cdot10^{-3}\,\mathrm{m^3}$ completamente sumergido en agua recibe una fuerza de flotación de $1000\cdot9{,}81\cdot2\cdot10^{-3}\simeq19{,}6\,\mathrm{N}$, cualquiera que sea el material del que esté hecho.
:::

:::osservazione{titolo="Flotación y fuerzas de vínculo"}
El empuje existe porque la presión aumenta con la profundidad. La cara inferior del cuerpo es más profunda que la superior, y, por tanto, el fluido la empuja hacia arriba con una fuerza mayor que la que empuja la cara superior hacia abajo. Sobre el cuerpo actúan dos fuerzas, el peso hacia abajo y el empuje hacia arriba. Su comparación determina lo que sucede.

- Si la densidad del cuerpo es mayor que la del fluido, el peso excedel empuje y el cuerpo se hunde.
- Si es más pequeño, el empuje excede el peso y el cuerpo se eleva hasta que flota, con parte de él fuera del fluido.

Un cuerpo flotante está en equilibrio, y, por tanto, el empuje en la parte sumergida es igual al peso, $\rho_fgV_{\mathrm{sum}}=\rho_cgV$. La fracción sumergida del volumen es la siguiente:
$$
\dfrac{V_{\mathrm{sum}}}{V}=\dfrac{\rho_c}{\rho_f}.
$$
El hielo tiene una densidad de $917\,\mathrm{kg/m^3}$. En el agua de mar, de densidad $1025\,\mathrm{kg/m^3}$, la fracción sumergida es $\dfrac{917}{1025}\simeq0{,}89$. Por tanto, alrededor del 11% de un iceberg emerge.

En un cuerpo totalmente sumergido, el empuje no depende de la profundidad porque el volumen desplazado se mantiene constante. Un cuerpo más denso que el fluido, colgado de una cuerda y sumergido, tira de la cuerda con una fuerza $T=mg-F_A$, menor que su peso. Pesar un cuerpo en el aire y en el agua por tanto da su volumen.

En la prensa hidráulica el líquido que sale de un cilindro entra en el otro, y, por tanto, los volúmenes movidos son iguales, $A_1s_1=A_2s_2$, donde $s$ es el desplazamiento de cada pistón. El pistón grande se mueve menos que el pequeño. El trabajo es el mismo en ambos lados, $F_1s_1=F_2s_2$: la prensa multiplica la fuerza y no la energía.

![Peso y empuje de igual módulo sobre un cubo flotante con el 60 % del volumen sumergido.](/figure/fisica-semestre-filtro/fluidi/buoyancy-es.svg)
:::

## Caudal y ecuación de continuidad

:::osservazione{titolo="Rapidez y caudal"}
Para un fluido que fluye en una tubería se utilizan dos cantidades. La **velocidad** $v$ indica la velocidad con la que se mueve el fluido. El **caudal** volumétrico $Q$ indica cuánto volumen de fluido cruza una sección de la tubería en un segundo. El corazón de un adulto en reposo, por ejemplo, tiene un caudal volumétrico de aproximadamente $5\,\mathrm{L/min}$.
:::

:::teorema{#continuita titolo="Conservación de la masa"}
El **caudal volumétrico** volumétrico es el volumen que cruza una sección dividida por el tiempo, $Q=\dfrac{\Delta V}{\Delta t}$, y se mide en $\mathrm{m^3/s}$. Es igual al área $A$ de la sección multiplicada por la velocidad media $\bar v$ del fluido. En un segundo, de hecho, un cilindro de fluido de base $A$ y altura $\bar v$ cruza la sección. El **caudal másico** $\dot m$ es la masa que atraviesa la sección en un segundo.
$$
Q=A\bar v,\qquad \dot m=\rho Q.
$$
En una tubería sin fugas ni ramas, en la que el movimiento no cambia con el tiempo (flujo **constante**), la masa que entra en un segundo es igual a la masa que sale. Esta es la **ecuación de continuidad**:
$$
\rho_1A_1\bar v_1=\rho_2A_2\bar v_2.
$$
Para un líquido la densidad es constante y se cancela, y, por tanto, $A_1\bar v_1=A_2\bar v_2$: el caudal volumétrico es el mismo en cada sección. Donde la tubería se estrecha, el líquido fluye más rápido, y donde se ensancha fluye más lentamente.
:::

:::osservazione{titolo="Conservación, acumulación y áreas"}
Para un tubo de sección circular $A=\pi r^2$, y, por tanto, el área depende del cuadrado del radio. Si el radio se reduce a la mitad, el área se convierte en un cuarto y la velocidad se cuadruplica.

La ecuación también se mantiene cuando la tubería se divide en varias ramas. En una unión, el caudal volumétrico que entra es igual a la suma de los caudales que salen. En la circulación, la aorta tiene una sección de aproximadamente $3\,\mathrm{cm^2}$ y la sangre fluye en ella a aproximadamente $30\,\mathrm{cm/s}$. Los capilares son extremadamente delgados, pero hay miles de millones de ellos, y su área total es de aproximadamente $3000\,\mathrm{cm^2}$, mil veces la de la aorta. El caudal volumétrico es el mismo, y, por tanto, en los capilares la velocidad es mil veces menor, aproximadamente $0{,}3\,\mathrm{mm/s}$. Esta lentitud da el tiempo necesario para los intercambios con los tejidos.

La ecuación de continuidad expresa la conservación de la masa, y, por tanto, también se mantiene para fluidos viscosos. En un gas cuya densidad varía a lo largo de la tubería se conserva el caudal másico, aunque el caudal volumétrico puede variar.

![Dos secciones circulares con diámetros en razón 2 a 1, áreas en razón 4 a 1 y velocidades en razón 1 a 4.](/figure/fisica-semestre-filtro/fluidi/continuity-es.svg)
:::

## Ecuación de Bernoulli y cambios de sección

:::osservazione{titolo="Trabajo de presión"}
La ecuación de Bernoulli es la conservación de la energía aplicada a un fluido que fluye. Un volumen de fluido tiene energía cinética, porque se mueve, y energía potencial, porque se encuentra a una cierta altura. Además, el fluido detrás de él lo empuja y trabaja en él, en proporción a la presión. Si no hay rozamiento, la suma de estas tres contribuciones permanece constante a lo largo de la tubería.
:::

:::teorema{#bernoulli titolo="Balance energético de un fluido ideal"}
Para un **fluido ideal**, es decir, incompresible y sin viscosidad, en flujo constante, a lo largo de la tubería:
$$
p+\dfrac12\rho v^2+\rho gz=\text{constante}.
$$
Los tres términos son energías por unidad de volumen y tienen la unidad de una presión. El término $p$ es la presión del fluido. El término $\dfrac12\rho v^2$ es la energía cinética por unidad de volumen. El término $\rho gz$ es la energía potencial por unidad de volumen, con $z$ la altura medida hacia arriba. Si uno de los tres aumenta, la suma de los otros dos disminuye en la misma cantidad.
:::

:::osservazione{titolo="Aplicaciones y límites de la ecuación de Bernoulli"}
En una tubería horizontal la altura es constante y la ecuación se reduce a $p+\dfrac12\rho v^2=\text{constante}$. Cuando el fluido es más rápido, la presión es menor. Junto con la ecuación de continuidad se deduce que en una velocidad de constricción aumenta y la presión disminuye. En la figura más adelante, el agua pasa de $1\,\mathrm{m/s}$ a $3\,\mathrm{m/s}$ y la presión cae en $\dfrac12\cdot1000\cdot(3^2-1^2)=4000\,\mathrm{Pa}$.

Un segundo caso es el vaciado de un tanque abierto a través de un pequeño agujero, a una profundidad $\Delta h$ por debajo de la superficie. En la superficie y en la salida del agujero la presión es atmosférica, y la superficie cae tan lentamente que su velocidad es descuidada. La ecuación de Bernoulli da $\rho g\Delta h=\dfrac12\rho v^2$, de ahí **la ley de Torricelli**:
$$
v=\sqrt{2g\Delta h}.
$$
Es la misma rapidez que la de un cuerpo que cae del reposo desde una altura $\Delta h$. Desde un agujero $0{,}80\,\mathrm{m}$ por debajo de la superficie sale agua en $\sqrt{2\cdot9{,}81\cdot0{,}80}\simeq4{,}0\,\mathrm{m/s}$. El valor es ideal, y en un tanque real el rozamiento lo reduce ligeramente.
:::

:::osservazione{#circolazione titolo="Estenosis, aneurisma y recuperación de presión"}
Las dos ecuaciones describen dos alteraciones de los vasos sanguíneos. En una **estenosis**, es decir, un estrechamiento de una arteria, la sección disminuye. La sangre fluye más rápido allí y su presión sobre la pared es menor. En un **aneurisma**, es decir, una dilatación, la sección aumenta. La sangre se ralentiza y la presión sobre la pared es más alta, lo que tiende a ampliar aún más la dilatación. El modelo ideal es una primera aproximación. En la sangre real, el rozamiento disipa energía, por lo que la presión aguas abajo de una estenosis sigue siendo menor que aguas arriba. Además, las paredes del vaso son elásticas.
:::

:::osservazione{titolo="Comparación de términos energéticos"}
![Balance horizontal ideal. Si la rapidez aumenta de 1 a 3 m/s, la presión estática disminuye 4 kPa y la suma de las energías se mantiene constante.](/figure/fisica-semestre-filtro/fluidi/bernoulli-es.svg)
:::

## Viscosidad y regímenes de flujo

:::osservazione{titolo="Origen de la tensión viscosa"}
Los fluidos reales tienen rozamiento interna, llamada **viscosidad**. La miel es más viscosa que el agua. Se piensa que el fluido está dividido en capas delgadas que se deslizan una sobre otra. La capa en contacto con una pared estacionaria está en reposo, y las capas más alejadas son progresivamente más rápidas. Cada capa ralentiza el deslizamiento más rápido junto a ella. Por tanto, se necesita una fuerza para mantener el movimiento, y la energía gastada se convierte en calor.
:::

:::definizione{#viscosita titolo="Fluidos newtonianos y regímenes de flujo"}
La fuerza de rozamiento entre dos capas dividida por el área de contacto se denomina **tensión tangencial** $\tau$. En un **fluido newtoniano** es proporcional a la rapidez con que la velocidad cambia de una capa a la siguiente, es decir, al gradiente de velocidad $\dfrac{dv}{dy}$:
$$
\tau=\eta\left|\dfrac{dv}{dy}\right|,
$$
La constante $\eta$ es la **viscosidad** del fluido y se mide en $\mathrm{Pa\,s}$. El agua a $20\,^\circ\mathrm{C}$ tiene una viscosidad de $1{,}0\cdot10^{-3}\,\mathrm{Pa\,s}$ y la sangre de aproximadamente $3{,}5\cdot10^{-3}\,\mathrm{Pa\,s}$. El agua es un fluido newtoniano. La sangre es una sola aproximadamente, porque contiene células y su viscosidad cambia con la velocidad y el diámetro del vaso.
:::

:::osservazione{titolo="Regímenes de flujo y número de Reynolds"}
Un fluido viscoso fluye en dos regímenes.

- En el **régimen laminar** las capas se deslizan en orden una sobre otra sin mezclar. El flujo es silencioso.
- En el **régimen turbulento** se forman vórtices irregulares y las capas se mezclan. El flujo disipa más energía y produce ruido.

Laminar y estable son propiedades diferentes. Estable significa que en cada punto la velocidad no cambia con el tiempo. El flujo sanguíneo en las arterias es laminar y no constante, porque pulsa con cada latido.

El régimen se predice con el **número de Reynolds**. Para un tubo de diámetro $D$:
$$
\mathrm{Re}=\dfrac{\rho\bar vD}{\eta}
$$
Es un número puro. En una tubería recta el flujo es laminar si $\mathrm{Re}$ es menor que aproximadamente 2000 y se vuelve turbulento para valores mucho mayores. El valor umbral depende de la forma del conducto. En la aorta, con $\rho=1060\,\mathrm{kg/m^3}$, $\bar v=0{,}30\,\mathrm{m/s}$, $D=0{,}020\,\mathrm{m}$ y $\eta=3{,}5\cdot10^{-3}\,\mathrm{Pa\,s}$, se obtiene $\mathrm{Re}\simeq1800$. El flujo es laminar, cerca del límite. En una estenosis la velocidad aumenta, el flujo se vuelve turbulento y produce un ruido, llamado soplo, que se escucha con un estetoscopio.

![Perfil parabólico normalizado en régimen laminar. Rapidez nula en las paredes, máxima en el eje y media igual a la mitad de la máxima.](/figure/fisica-semestre-filtro/fluidi/profile-es.svg)

En el flujo laminar en una tubería la velocidad es cero en la pared y mayor en el eje, y su perfil es una parábola. En el gráfico $x$ se muestra la posición a lo largo de un diámetro, con el origen en el eje de la tubería.
:::

## Ley de Poiseuille y resistencia hidráulica
:::teorema{#poiseuille titolo="Flujo laminar en una tubería cilíndrica"}
Para hacer que un fluido viscoso fluya en una tubería, se necesita una diferencia de presión entre los dos extremos, lo que compensal rozamiento. **La ley de Poiseuille** da el caudal volumétrico de un fluido newtoniano en flujo laminar en una tubería cilíndrica rígida de radio $r$ y longitud $L$:
$$
Q=\dfrac{\pi r^4}{8\eta L}\Delta p,\qquad
R_h=\dfrac{8\eta L}{\pi r^4},\qquad \Delta p=R_hQ.
$$
En la fórmula $\Delta p$ es la presión de entrada menos la presión de salida. La cantidad $R_h$ es la **resistencia hidráulica** de la tubería. Con él la ley toma la forma $\Delta p=R_hQ$, similar a la ley de Ohm de los circuitos eléctricos: la diferencia de presión corresponde a la tensión, el caudal volumétrico a la corriente. La resistencia aumenta con la viscosidad y con la longitud, y depende de la cuarta potencia del radio.
:::

:::osservazione{titolo="Perfil desarrollado y pérdidas de presión"}
La velocidad del fluido a una distancia $s$ del eje de la tubería es:
$$
v(s)=\dfrac{\Delta p}{4\eta L}(r^2-s^2),\qquad
v_{\max}=2\bar v.
$$
La velocidad es cero en la pared, donde $s=r$, y la mayor en el eje, donde $s=0$. La velocidad máxima es dos veces la velocidad media.

La dependencia de la cuarta potencia del radio es el resultado más importante. Si el radio se reduce a la mitad, la resistencia se vuelve $2^4=16$ veces mayor. Para la misma diferencia de presión, el caudal volumétrico cae a un dieciseisavo. Para mantener el mismo caudal volumétrico se necesita una diferencia de presión 16 veces mayor. Una reducción del 16% en el radio es suficiente para reducir a la mitad el caudal volumétrico, porque $0{,}84^4\simeq0{,}50$. El cuerpo regula la distribución de la sangre de esta manera: las arterias pequeñas cambian ligeramente su radio y el caudal volumétrico cambia mucho.
:::

:::teorema{#resistenze-idrauliche titolo="Conexiones en serie y en paralelo"}
Varios tubos conectados son equivalentes a un solo tubo, con una resistencia equivalente $R_{\mathrm{eq}}$. Hay dos tipos de conexión. Las tuberías **en serie** se conectan una tras otra. El mismo caudal volumétrico pasa a través de ellos y las diferencias de presión se suman, y, por tanto, las resistencias se suman:
$$
R_{\mathrm{eq}}=\sum_iR_i.
$$
Las tuberías **en paralelo** comienzan desde el mismo punto y llegan al mismo punto. Tienen la misma diferencia de presión y sus caudales suman, y, por tanto, los recíprocos de las resistencias suman:
$$
\dfrac1{R_{\mathrm{eq}}}=\sum_i\dfrac1{R_i}.
$$
:::

:::osservazione{titolo="Redes y restricciones de la bomba"}
En serie, la resistencia equivalente es mayor que cada resistencia. En paralelo es más pequeño que el más pequeño. Dos tuberías iguales en paralelo, por ejemplo, tienen una resistencia equivalente igual a la mitad de la de una sola. Los capilares son miles de millones de vasos en paralelo, y por esta razón su resistencia general es moderada, aunque cada uno tiene una resistencia enorme.

La potencia disipada por rozamiento en un tubo es $\mathcal P=\Delta p\,Q=R_hQ^2$. El corazón de un adulto en reposo empuja $Q=5\,\mathrm{L/min}\simeq8{,}3\cdot10^{-5}\,\mathrm{m^3/s}$ con una diferencia de presión media de aproximadamente $100\,\mathrm{mmHg}\simeq1{,}3\cdot10^4\,\mathrm{Pa}$, y, por tanto, suministra a la sangre una potencia de aproximadamente $1{,}1\,\mathrm{W}$.

![Red en serie con igual caudal y red en paralelo con igual diferencia de presión. Las reglas de asociación aparecen por separado.](/figure/fisica-semestre-filtro/fluidi/network-es.svg)
:::

## Tensión superficial y ley de Laplace

:::osservazione{titolo="Energía de interfaz"}
La superficie de un líquido se comporta como una película elástica estirada. Las moléculas dentro del líquido son atraídas por sus vecinas en todas las direcciones. Los que están en la superficie son atraídos solo hacia adentro y hacia los lados, y, por tanto, la superficie tiende a encogerse tanto como sea posible. Por esta razón, una gota libre es esférica, dado que la esfera es la forma con la superficie más pequeña para un volumen dado, y algunos insectos caminan sobre el agua.
:::

:::definizione{#laplace titolo="Interfaces planas y curvas"}
La **tensión superficial** $\gamma$ mide este efecto. Es la fuerza con la que la superficie tira a lo largo de uno de sus bordes, dividido por la longitud del borde. También es la energía necesaria para aumentar la superficie en una unidad de área. Para el agua a los $20\,^\circ\mathrm{C}$ es $0{,}073\,\mathrm{N/m}$.
$$
[\gamma]=\mathrm{N/m}=\mathrm{J/m^2}.
$$
Una superficie curva, precisamente porque está bajo tensión, presiona sobre el fluido que encierra. La presión en el lado cóncavo es, por tanto, mayor que en el lado convexo. **La ley de Laplace** da esta diferencia de presión en función de los dos radios de curvatura $R_1$ y $R_2$ de la superficie, medidos en dos direcciones perpendiculares:
$$
\Delta p=\gamma\left(\dfrac1{R_1}+\dfrac1{R_2}\right).
$$
Cuanto más curvada sea la superficie, es decir, cuanto más pequeños sean los radios, mayor será la diferencia de presión.
:::

:::osservazione{titolo="Curvaturas y número de interfaces"}
Hay cuatro casos especiales.

- **Esfera** de radio $r$, por ejemplo una gota o una burbuja de aire en un líquido. Ambos radios son iguales a $r$ y, por tanto, $\Delta p=\dfrac{2\gamma}{r}$.
- **Cilindro** de radio $r$. Un radio es $r$ y el otro es infinito, y, por tanto, $\Delta p=\dfrac{\gamma}{r}$.
- **Superficie plana**. Ambos radios son infinitos, y, por tanto, $\Delta p=0$.
- **Burbuja de jabón**. La pared es una película con dos superficies, una interna y otra externa, y, por tanto, el efecto es doble: $\Delta p=\dfrac{4\gamma}{r}$.

Los **alvéolos** pulmonares son pequeñas cavidades casi esféricas revestidas en su interior por una película de líquido. Según la ley de Laplace, un alveolo más pequeño requiere una mayor presión para permanecer abierto. Con la tensión superficial del agua los pequeños alvéolos colapsarían. El líquido, sin embargo, contiene una sustancia, **tensioactivo**, que reduce la tensión superficial, especialmente cuando el alvéolo es pequeño. Los bebés prematuros, que aún no producen surfactante, tienen dificultades respiratorias graves por esta razón.

![Curvaturas de un plano, un cilindro, una esfera con una interfaz y una burbuja de jabón con dos interfaces.](/figure/fisica-semestre-filtro/fluidi/laplace-es.svg)
:::

## Capilaridad

:::osservazione{titolo="Geometría del menisco"}
**Capilaridad** es la subida, o caída, de un líquido en un tubo muy delgado, llamado capilar. Depende de la atracción entre el líquido y la pared. Cuando la superficie del líquido toca la pared, forma un ángulo con ella, llamado **ángulo de contacto** $\theta$, medido en el lado del líquido. Si el líquido es atraído hacia la pared más que hacia sí mismo, como el agua sobre el vidrio, el ángulo es menor que $90^\circ$ y la superficie en el tubo, llamada menisco, es cóncava. Se dice que el líquido moja la pared. Si ocurre el opuesto, como ocurre con el mercurio en el vidrio, el ángulo es mayor que $90^\circ$ y el menisco es convexo.
:::

:::teorema{#capillarita titolo="Ascenso y descenso capilares"}
En un tubo vertical de radio $r$ sumergido en un líquido, la tensión superficial tira del líquido hacia arriba a lo largo de toda la circunferencia de contacto, de longitud $2\pi r$. La componente vertical de esta fuerza es $2\pi r\gamma\cos\theta$. El líquido sube hasta que esta fuerza es igual al peso de la columna elevada, de volumen $\pi r^2h$. La igualdad da la altura $h$, conocida como la **ley de Jurin**:
$$
2\pi r\gamma\cos\theta=\rho g\pi r^2h,
\qquad h=\dfrac{2\gamma\cos\theta}{\rho gr}.
$$
La altura es inversamente proporcional al radio: en un tubo de la mitad del radio el líquido sube dos veces más alto. Para el agua en un tubo de vidrio, con $\theta\simeq0$ y $r=0{,}50\,\mathrm{mm}$, se obtiene $h=\dfrac{2\cdot0{,}072}{1000\cdot9{,}81\cdot5{,}0\cdot10^{-4}}\simeq2{,}9\,\mathrm{cm}$, como en la figura más adelante.
:::

:::osservazione{titolo="Ascenso, descenso y límites del modelo"}
El signo de $h$ depende de $\cos\theta$.

- Si $\theta<90^\circ$, el coseno es positivo y el líquido sube en el tubo. Este es el caso del agua en vidrio.
- Si el coseno $\theta>90^\circ$ es negativo y el líquido en el tubo cae por debajo del nivel exterior. Este es el caso del mercurio en el vidrio.
- Si $\theta=90^\circ$, el nivel no cambia.

La misma ley se obtiene de la ley de Laplace. Bajo un menisco cóncavo la presión del líquido es menor que la del aire, en una cantidad $\dfrac{2\gamma\cos\theta}{r}$. El líquido sube hasta que la presión $\rho gh$ de la columna compensa esta diferencia. Una vez que se alcanza el equilibrio, el líquido permanece en reposo.

![Altura capilar en función del radio para agua con ángulo de contacto nulo. Se alcanzan 5,87 cm a 0,25 mm, 2,94 cm a 0,50 mm y 1,47 cm a 1,00 mm.](/figure/fisica-semestre-filtro/fluidi/capillary-es.svg)
:::
