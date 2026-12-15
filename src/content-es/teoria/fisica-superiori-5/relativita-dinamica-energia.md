---
titolo: "Dinámica y energía en la relatividad especial"
sommario: "Cómo se expresan la cantidad de movimiento y la energía de una partícula en relatividad, por qué la masa equivale a una energía y cómo se conservan la energía y la cantidad de movimiento en los choques, las desintegraciones y la creación de pares. Energía liberada en la fisión y la fusión de núcleos y principio de equivalencia de la relatividad general."
---

## Cantidad de movimiento relativista

:::richiamo{titolo="Factor de Lorentz"}
Para una velocidad $v$ con $0 \leq v < c$ se definen $\beta = \dfrac{v}{c}$ y $\gamma = \dfrac{1}{\sqrt{1 - \frac{v^2}{c^2}}} = \dfrac{1}{\sqrt{1 - \beta^2}}$. El número $\gamma$ vale $1$ para $v = 0$, es mayor que $1$ para $v > 0$ y tiende a $+\infty$ para $v \to c$. Véase el tema sobre el espacio y el tiempo en la relatividad especial.
:::

:::definizione{#quantita-di-moto-relativistica titolo="Cantidad de movimiento relativista"}
En todo este tema, $m$ representa la **masa** de una partícula medida cuando está en reposo, también llamada masa en reposo. La masa es una propiedad de la partícula y tiene el mismo valor en cualquier sistema de referencia. Una partícula de masa $m$ que se mueve con velocidad $\vec{v}$ tiene una **cantidad de movimiento relativista** dada por
$$
\vec{p} = \gamma\, m\, \vec{v} ,
\qquad
p = \gamma\, m\, v = \frac{m v}{\sqrt{1 - \dfrac{v^2}{c^2}}} .
$$
Para velocidades pequeñas en comparación con $c$ se tiene $\gamma \approx 1$ y se recupera la cantidad de movimiento clásica $m v$. Para velocidades próximas a $c$, la cantidad de movimiento relativista es mucho mayor que $m v$. Por ejemplo, para un electrón con $v = 0{,}80\,c = 2{,}40 \cdot 10^{8}\,\mathrm{m/s}$ se tiene $\gamma = \dfrac{5}{3} \approx 1{,}67$, por lo que
$$
p = \frac{5}{3} \cdot 9{,}11 \cdot 10^{-31} \cdot 2{,}40 \cdot 10^{8}\,\mathrm{kg\cdot m/s} \approx 3{,}64 \cdot 10^{-22}\,\mathrm{kg\cdot m/s} ,
$$
mientras que $m v \approx 2{,}19 \cdot 10^{-22}\,\mathrm{kg\cdot m/s}$.

::grafico{f="x/sqrt(1-x^2);x" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=6 nomi="β,p" legenda="\gamma\beta;\beta" titolo="Cantidad de movimiento en unidades de $mc$ en función de $\beta$. La cantidad de movimiento relativista $\gamma m v$ coincide con $m v$ para valores pequeños de $\beta$ y tiende a $+\infty$ para $\beta \to 1$"}

:::

:::osservazione{#perche-gamma-mv titolo="Por qué cambia la expresión de la cantidad de movimiento"}
En mecánica clásica, la cantidad de movimiento total de un sistema aislado se conserva en cualquier sistema inercial. Si se calculan las velocidades mediante la composición relativista de velocidades, la suma de las cantidades $m v$ antes y después de un choque puede ser la misma en un sistema de referencia y distinta en otro. En cambio, la suma vectorial de las cantidades $\gamma m v$ se conserva en todos los sistemas inerciales, como exige el primer postulado de Einstein. Por eso se toma esta expresión como cantidad de movimiento en relatividad especial.
:::

:::attenzione
En algunos libros, el producto $\gamma m$ se denomina «masa relativista» y se dice que la masa aumenta con la velocidad. En este tema, la masa $m$ es siempre la masa en reposo, que es independiente de la velocidad. Un electrón tiene una masa $9{,}11 \cdot 10^{-31}\,\mathrm{kg}$ tanto si está en reposo como si se mueve a $0{,}80\,c$. Lo que aumenta con la velocidad es el factor $\gamma$ que aparece en la cantidad de movimiento y en la energía.
:::

:::osservazione{#secondo-principio-relativistico titolo="Segunda ley de la dinámica en relatividad"}
La segunda ley de la dinámica sigue siendo válida si se escribe en función de la cantidad de movimiento relativista. De esta forma, la fuerza media que actúa sobre una partícula durante el intervalo $\Delta t$ es
$$
\vec{F} = \frac{\Delta \vec{p}}{\Delta t} .
$$
En cambio, la expresión $\vec{F} = m \vec{a}$ solo es válida para $v \ll c$. Por ejemplo, si un electrón parte del reposo y durante $10\,\mathrm{ns}$ se le aplica una fuerza constante de $1{,}6 \cdot 10^{-13}\,\mathrm{N}$, su cantidad de movimiento final es $p = F\,\Delta t = 1{,}6 \cdot 10^{-21}\,\mathrm{kg\cdot m/s}$, como en mecánica clásica. La velocidad correspondiente se calcula mediante la relación entre energía y cantidad de movimiento.
:::

## Energía total y energía en reposo

:::definizione{#energia-totale titolo="Energía total y energía en reposo"}
La **energía total** de una partícula de masa $m$ que se mueve con velocidad $v$ es
$$
E = \gamma\, m c^2 .
$$
Para $v = 0$ se tiene $\gamma = 1$ y la energía total se reduce a la **energía en reposo**
$$
E_0 = m c^2 ,
$$
que la partícula posee incluso cuando está en reposo. Como $\gamma > 1$ para $v > 0$, la energía total de una partícula en movimiento es mayor que su energía en reposo. Por ejemplo, un protón tiene una energía en reposo
$$
E_0 = 1{,}67 \cdot 10^{-27} \cdot \left( 3{,}00 \cdot 10^{8} \right)^2\,\mathrm{J} \approx 1{,}50 \cdot 10^{-10}\,\mathrm{J} ,
$$
y a $v = 0{,}60\,c$, donde $\gamma = 1{,}25$, tiene una energía total $E = 1{,}25 \cdot 1{,}50 \cdot 10^{-10}\,\mathrm{J} \approx 1{,}88 \cdot 10^{-10}\,\mathrm{J}$.
:::

:::teorema{#equivalenza-massa-energia titolo="Equivalencia entre masa y energía"}
A cada masa $m$ le corresponde una energía en reposo $E_0 = m c^2$ y viceversa. Si un sistema en reposo cede al exterior una energía $\Delta E$, por ejemplo en forma de radiación o de calor, su masa disminuye en
$$
\Delta m = \frac{\Delta E}{c^2} .
$$
Este resultado de Einstein, que aquí aceptamos sin demostración, ha sido confirmado por las mediciones de la física nuclear y de partículas. El factor $c^2 = 9{,}00 \cdot 10^{16}\,\mathrm{m^2/s^2}$ es muy grande, de modo que a una masa pequeña le corresponde una energía enorme. Por ejemplo, a $1\,\mathrm{g}$ de materia le corresponde una energía $10^{-3} \cdot 9{,}00 \cdot 10^{16}\,\mathrm{J} = 9{,}0 \cdot 10^{13}\,\mathrm{J}$, que una central eléctrica de $1\,\mathrm{GW}$ produce en $9{,}0 \cdot 10^{4}\,\mathrm{s}$, es decir, en unas $25$ horas. En los procesos químicos y térmicos, en cambio, la variación de masa suele ser demasiado pequeña para medirla.
:::

## Energía cinética relativista

:::definizione{#energia-cinetica-relativistica titolo="Energía cinética relativista"}
La **energía cinética** $K$ de una partícula es la diferencia entre su energía total y su energía en reposo.
$$
K = E - E_0 = (\gamma - 1)\, m c^2 .
$$
Representamos por $W$ el trabajo de la fuerza resultante que actúa sobre la partícula. El teorema de la energía cinética $W = \Delta K$ sigue siendo válido con esta expresión de $K$. Si una partícula de carga $q$ parte del reposo y atraviesa una diferencia de potencial $\Delta V$, el trabajo de la fuerza eléctrica es $|q|\,\Delta V$, por lo que $K = |q|\,\Delta V$ y $\gamma = 1 + \dfrac{K}{m c^2}$. Para un protón que se mueve a $v = 0{,}60\,c$ se tiene $K = 0{,}25 \cdot 1{,}50 \cdot 10^{-10}\,\mathrm{J} \approx 3{,}8 \cdot 10^{-11}\,\mathrm{J}$, mientras que la fórmula clásica da $\dfrac{1}{2} m v^2 = \dfrac{1}{2} \cdot 0{,}36\, m c^2 \approx 2{,}7 \cdot 10^{-11}\,\mathrm{J}$, es decir, un $28\%$ menos.
:::

:::richiamo{titolo="Aproximación mediante la diferencial"}
Si $f$ es derivable en $x_0$, para valores pequeños de $h$ se cumple $f(x_0 + h) \approx f(x_0) + f'(x_0)\,h$, con un error que, dividido entre $h$, tiende a $0$ para $h \to 0$. Véase el tema de las derivadas de Matemáticas de 5.º curso.
:::

::::teorema{#limite-classico-energia-cinetica titolo="Límite clásico de la energía cinética"}
Para $v \ll c$, la energía cinética relativista se aproxima mediante la energía cinética clásica.
$$
K = (\gamma - 1)\, m c^2 \approx \frac{1}{2} m v^2 .
$$
Por tanto, la mecánica clásica es el caso límite de la relatividad para velocidades pequeñas en comparación con $c$ y se pueden utilizar sus fórmulas mientras $\beta$ sea pequeño. Para un electrón con $v = 0{,}10\,c$, la fórmula relativista da $K \approx 2{,}574\,\mathrm{keV}$ y la clásica da $2{,}555\,\mathrm{keV}$, con una diferencia inferior al $1\%$.

:::dimostrazione
La idea es aproximar $\gamma$ mediante la diferencial. Tomamos $x = \dfrac{v^2}{c^2}$, que es pequeño porque $v \ll c$, de modo que $\gamma = (1 - x)^{-\frac{1}{2}}$. Consideremos la función $f(x) = (1 - x)^{-\frac{1}{2}}$. Por la regla de la cadena, su derivada es
$$
f'(x) = -\frac{1}{2}\,(1 - x)^{-\frac{3}{2}} \cdot (-1) = \frac{1}{2}\,(1 - x)^{-\frac{3}{2}} ,
$$
por lo que $f(0) = 1$ y $f'(0) = \dfrac{1}{2}$. Por la **aproximación mediante la diferencial** en $x_0 = 0$, para valores pequeños de $x$ se cumple
$$
(1 - x)^{-\frac{1}{2}} \approx 1 + \frac{x}{2} .
$$
Al sustituir $x = \dfrac{v^2}{c^2}$ se obtiene $\gamma \approx 1 + \dfrac{v^2}{2 c^2}$, de modo que $\gamma - 1 \approx \dfrac{v^2}{2 c^2}$ y
$$
K = (\gamma - 1)\, m c^2 \approx \frac{v^2}{2 c^2}\, m c^2 = \frac{1}{2} m v^2 .
$$
:::
::::

::grafico{f="1/sqrt(1-x^2)-1;x^2/2" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=4 nomi="β,K" legenda="\gamma - 1;\dfrac{\beta^2}{2}" titolo="Energía cinética en unidades de $mc^2$. La fórmula relativista $(\gamma - 1)\,mc^2$ y la clásica $\dfrac{1}{2} m v^2$ dan valores casi iguales para $\beta < 0{,}3$ y se separan a velocidades mayores"}

## Unidades de medida en física de partículas

:::definizione{#elettronvolt-mev titolo="Electronvoltio, MeV y unidades derivadas"}
El **electronvoltio** es la energía cinética que adquiere una partícula de carga $e$ al atravesar una diferencia de potencial de $1\,\mathrm{V}$.
$$
1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{J} ,
\qquad
1\,\mathrm{keV} = 10^{3}\,\mathrm{eV} ,
\qquad
1\,\mathrm{MeV} = 10^{6}\,\mathrm{eV} = 1{,}60 \cdot 10^{-13}\,\mathrm{J} .
$$
Una energía dividida entre $c^2$ es una masa, como muestra la relación $E_0 = m c^2$, y una energía dividida entre $c$ es una cantidad de movimiento, ya que $\mathrm{J}/(\mathrm{m/s}) = \mathrm{kg\cdot m/s}$. Por eso se utilizan las siguientes unidades de masa y de cantidad de movimiento
$$
1\,\mathrm{MeV}/c^2 = \frac{1{,}60 \cdot 10^{-13}}{\left( 3{,}00 \cdot 10^{8} \right)^2}\,\mathrm{kg} \approx 1{,}78 \cdot 10^{-30}\,\mathrm{kg} ,
\qquad
1\,\mathrm{MeV}/c = \frac{1{,}60 \cdot 10^{-13}}{3{,}00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 5{,}33 \cdot 10^{-22}\,\mathrm{kg\cdot m/s} .
$$
Con estas unidades se pueden aplicar las fórmulas sin convertir la energía a julios. Por ejemplo, una partícula de masa $938\,\mathrm{MeV}/c^2$ tiene una energía en reposo $938\,\mathrm{MeV}$. Con los valores más precisos de las constantes, el electrón tiene $m_e c^2 = 0{,}511\,\mathrm{MeV}$ y el protón $m_p c^2 = 938\,\mathrm{MeV}$. Con los valores redondeados $m_e = 9{,}11 \cdot 10^{-31}\,\mathrm{kg}$ y $c = 3{,}00 \cdot 10^{8}\,\mathrm{m/s}$ se obtiene $0{,}512\,\mathrm{MeV}$.
:::

:::esempio{titolo="Energía de un protón en MeV"}
Un protón se mueve a $v = 0{,}60\,c$, de modo que $\gamma = 1{,}25$. Con $m_p c^2 = 938\,\mathrm{MeV}$ se obtiene
$$
E = 1{,}25 \cdot 938\,\mathrm{MeV} \approx 1{,}17 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K = 0{,}25 \cdot 938\,\mathrm{MeV} \approx 235\,\mathrm{MeV} ,
$$
y la cantidad de movimiento es $p = \gamma\, m\, v = \gamma \beta\, m c = 1{,}25 \cdot 0{,}60 \cdot 938\,\mathrm{MeV}/c \approx 704\,\mathrm{MeV}/c$. Al dividir los valores en julios calculados en la definición de energía total entre $1{,}60 \cdot 10^{-13}\,\mathrm{J/MeV}$, se obtienen aproximadamente los mismos valores en $\mathrm{MeV}$.
:::

## Energía y cantidad de movimiento

::::teorema{#relazione-energia-quantita-di-moto titolo="Relación entre energía y cantidad de movimiento"}
Para una partícula de masa $m$, energía total $E$ y cantidad de movimiento de módulo $p$ se cumple
$$
E^2 = p^2 c^2 + m^2 c^4 .
$$
La relación vincula $E$ y $p$ sin necesidad de calcular la velocidad. Las tres magnitudes $E$, $pc$ y $m c^2$ se miden en $\mathrm{MeV}$ y forman un triángulo rectángulo de hipotenusa $E$. Por ejemplo, para un protón con $K = 500\,\mathrm{MeV}$ se tiene $E = 938 + 500 = 1438\,\mathrm{MeV}$, de modo que
$$
p c = \sqrt{E^2 - m^2 c^4} = \sqrt{1438^2 - 938^2}\,\mathrm{MeV} \approx 1{,}09 \cdot 10^{3}\,\mathrm{MeV} ,
$$
es decir, $p \approx 1{,}09 \cdot 10^{3}\,\mathrm{MeV}/c$.

::grafico{assi=0 uguale=1 linee="0,0 3.127,0 3.127,3.633 0,0;2.927,0 2.927,0.2 3.127,0.2" etichette="1.3,-0.4,mc² = 938 MeV;3.3,1.75,pc ≈ 1090 MeV;0.55,2.15,E = 1438 MeV" xmin=-0.5 xmax=5.5 ymin=-0.8 ymax=4 legenda=0 titolo="Las magnitudes $mc^2$, $pc$ y $E$ de un protón con $K = 500\,\mathrm{MeV}$ forman un triángulo rectángulo, ya que $E^2 = p^2 c^2 + m^2 c^4$"}

:::dimostrazione
Calculamos $E^2 - p^2 c^2$ a partir de las definiciones $E = \gamma m c^2$ y $p = \gamma m v$.
$$
\begin{aligned}
E^2 - p^2 c^2 &= \gamma^2 m^2 c^4 - \gamma^2 m^2 v^2 c^2 \\[6pt]
&= \gamma^2 m^2 c^4 \left( 1 - \frac{v^2}{c^2} \right) .
\end{aligned}
$$
Por la definición del factor de Lorentz se tiene $\gamma^2 = \dfrac{1}{1 - \frac{v^2}{c^2}}$ y, por tanto, $\gamma^2 \left( 1 - \dfrac{v^2}{c^2} \right) = 1$. Así pues, $E^2 - p^2 c^2 = m^2 c^4$ y, al pasar $p^2 c^2$ al segundo miembro, se obtiene la relación buscada.
:::
::::

:::osservazione{#velocita-da-energia titolo="Velocidad a partir de la energía y la cantidad de movimiento"}
Al dividir $p = \gamma m v$ entre $E = \gamma m c^2$ se simplifica el factor $\gamma m$ y se obtiene
$$
\frac{p}{E} = \frac{v}{c^2} ,
\qquad \text{es decir} \qquad
\beta = \frac{v}{c} = \frac{p c}{E} .
$$
La fórmula permite calcular la velocidad cuando se conocen $E$ y $pc$. Para el protón con $K = 500\,\mathrm{MeV}$ se tiene $\beta = \dfrac{1090}{1438} \approx 0{,}758$. En el caso del electrón sometido a la fuerza constante del ejemplo de la segunda ley de la dinámica en relatividad, $p = 1{,}6 \cdot 10^{-21}\,\mathrm{kg\cdot m/s}$ y $m c = 2{,}73 \cdot 10^{-22}\,\mathrm{kg\cdot m/s}$, por lo que $\dfrac{p}{mc} \approx 5{,}85$ y
$$
\beta = \frac{p c}{\sqrt{p^2 c^2 + m^2 c^4}} = \frac{5{,}85}{\sqrt{5{,}85^2 + 1}} \approx 0{,}986 .
$$
La fórmula clásica $v = \dfrac{p}{m}$ daría $1{,}76 \cdot 10^{9}\,\mathrm{m/s}$, un valor mayor que $c$.
:::

::::teorema{#particelle-massa-nulla titolo="Partículas de masa nula"}
En una partícula de masa nula, la energía y la cantidad de movimiento están relacionadas mediante
$$
E = p c ,
$$
y la partícula se mueve con velocidad $c$ en cualquier sistema de referencia inercial. La partícula de masa nula más conocida es el **fotón**, el cuanto de energía de la luz, que se estudia en el tema sobre el cuerpo negro, el efecto fotoeléctrico y el efecto Compton. Por ejemplo, un fotón de luz visible de energía $E = 2{,}0\,\mathrm{eV}$ tiene una cantidad de movimiento
$$
p = \frac{E}{c} = \frac{2{,}0 \cdot 1{,}60 \cdot 10^{-19}}{3{,}00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 1{,}1 \cdot 10^{-27}\,\mathrm{kg\cdot m/s} .
$$

:::dimostrazione
En la relación entre energía y cantidad de movimiento se toma $m = 0$ y se obtiene $E^2 = p^2 c^2$. Como $E$ y $p$ son positivos, $E = pc$. De la fórmula de la velocidad en función de la energía y de la cantidad de movimiento se deduce entonces $\beta = \dfrac{p c}{E} = 1$, es decir, $v = c$.
:::
::::

## La velocidad de la luz como velocidad límite

::::teorema{#velocita-limite titolo="La velocidad de la luz como velocidad límite"}
Una partícula de masa $m > 0$ tiene una velocidad menor que $c$ por mucha energía que reciba. Para que su velocidad se acerque cada vez más a $c$ se necesita una energía cinética que crece sin límite, ya que
$$
\lim_{v \to c^-} (\gamma - 1)\, m c^2 = +\infty .
$$
Por ejemplo, para acelerar un protón desde el reposo hasta $0{,}90\,c$, $0{,}99\,c$ y $0{,}999\,c$ se necesitan, respectivamente, las energías cinéticas
$$
K \approx 1{,}21 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K \approx 5{,}71 \cdot 10^{3}\,\mathrm{MeV} ,
\qquad
K \approx 2{,}00 \cdot 10^{4}\,\mathrm{MeV} ,
$$
con $\gamma \approx 2{,}29$, $7{,}09$ y $22{,}4$. Cada cifra $9$ adicional en la velocidad exige más del triple de energía.

:::dimostrazione
Para $v \to c^-$, el radicando $1 - \dfrac{v^2}{c^2}$ tiende a $0$ sin dejar de ser positivo, por lo que $\sqrt{1 - \dfrac{v^2}{c^2}} \to 0^+$ y $\gamma \to +\infty$. Como $m c^2$ es una constante positiva, también $K = (\gamma - 1)\, m c^2$ tiende a $+\infty$. Una partícula que recibe una energía finita $K$ tiene, por tanto, un valor finito de $\gamma = 1 + \dfrac{K}{m c^2}$ y, en consecuencia, $v < c$.
:::
::::

:::osservazione{#acceleratori titolo="Velocidad y energía en los aceleradores"}
En los aceleradores de partículas, los protones y los electrones adquieren energías cinéticas mucho mayores que su energía en reposo, pero su velocidad sigue siendo menor que $c$. Un electrón con $K = 4{,}50\,\mathrm{MeV}$ tiene $\gamma = 1 + \dfrac{4{,}50}{0{,}511} \approx 9{,}81$ y $\beta = \sqrt{1 - \dfrac{1}{\gamma^2}} \approx 0{,}995$. Al duplicar la energía, su velocidad aumenta menos del $0{,}5\%$. Por eso, a altas energías, la energía recibida hace que aumente sobre todo $\gamma$ y, por tanto, la cantidad de movimiento, mientras que la velocidad se mantiene muy próxima a $c$.
:::

## Conservación de la energía y de la cantidad de movimiento

:::teorema{#conservazione-energia-quantita-di-moto titolo="Conservación de la energía total y de la cantidad de movimiento"}
En un sistema aislado de partículas, la energía total $\sum E = \sum \gamma m c^2$ y la cantidad de movimiento total $\sum \vec{p} = \sum \gamma m \vec{v}$ se conservan en cualquier sistema de referencia inercial. Es una ley experimental que se ha comprobado en todos los choques y las desintegraciones observados, incluso cuando las partículas cambian de naturaleza. En los problemas, se igualan las energías totales antes y después del proceso y se hace lo mismo con cada componente de la cantidad de movimiento. Las energías totales incluyen las energías en reposo, de modo que la ley tiene en cuenta también la transformación de energía cinética en masa y viceversa.
:::

:::attenzione
En relatividad, la suma de las masas de las partículas no se conserva en general. Si un núcleo en reposo de masa $M$ se divide en dos fragmentos de masas $m_1$ y $m_2$ que se alejan entre sí, la conservación de la energía da $M c^2 = \gamma_1 m_1 c^2 + \gamma_2 m_2 c^2$ y, como $\gamma_1 > 1$ y $\gamma_2 > 1$, se obtiene $m_1 + m_2 < M$. La diferencia de masa se ha convertido en energía cinética de los fragmentos.
:::

:::esempio{#urto-anelastico-relativistico titolo="Choque completamente inelástico"}
Dos cuerpos iguales de masa $m$ se mueven uno hacia el otro sobre la misma recta, con velocidades $0{,}60\,c$ y $-0{,}60\,c$, y tras el choque quedan unidos. La cantidad de movimiento total es nula, por lo que el cuerpo resultante está en reposo y su energía total coincide con su energía en reposo $M c^2$. Con $\gamma = 1{,}25$, la conservación de la energía da
$$
M c^2 = 2 \gamma m c^2
\qquad \Longrightarrow \qquad
M = 2 \cdot 1{,}25\, m = 2{,}5\, m .
$$
La masa final es mayor que $2m$. La energía cinética inicial $2 (\gamma - 1)\, m c^2 = 0{,}50\, m c^2$ se ha transformado en un aumento de la energía en reposo, $(M - 2m)\, c^2 = 0{,}50\, m c^2$.
:::

::::teorema{#decadimento-due-corpi titolo="Desintegración de una partícula en reposo en dos partículas"}
Una partícula en reposo de masa $M$ se desintegra en dos partículas de masas $m_1$ y $m_2$, con $M > m_1 + m_2$. Las dos partículas se mueven en sentidos opuestos y sus cantidades de movimiento tienen el mismo módulo $p$. La energía total de la primera es
$$
E_1 = \frac{M^2 + m_1^2 - m_2^2}{2M}\, c^2 ,
$$
mientras que para la segunda se intercambian $m_1$ y $m_2$. Por tanto, las energías de las dos partículas quedan determinadas únicamente por las masas. Por ejemplo, un pion en reposo, con energía en reposo $139{,}6\,\mathrm{MeV}$, se desintegra en un muon, con $105{,}7\,\mathrm{MeV}$, y un neutrino de masa despreciable. El muon tiene una energía
$$
E_1 = \frac{139{,}6^2 + 105{,}7^2}{2 \cdot 139{,}6}\,\mathrm{MeV} \approx 109{,}8\,\mathrm{MeV} ,
$$
es decir, una energía cinética $109{,}8 - 105{,}7 = 4{,}1\,\mathrm{MeV}$.

::grafico{assi=0 uguale=1 vettori="0,0,2.6,0,p₁;0,0,-2.6,0,p₂" punti="0,0,pieno" etichette="-0.25,0.35,M;2.75,0.3,m₁;-3.1,0.3,m₂" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=1 legenda=0 titolo="La partícula en reposo de masa $M$ se desintegra en dos partículas con cantidades de movimiento opuestas, $\vec{p}_1 = -\vec{p}_2$"}

:::dimostrazione
Antes de la desintegración, la cantidad de movimiento es nula, por lo que después de la desintegración $\vec{p}_1 + \vec{p}_2 = \vec{0}$. Las dos cantidades de movimiento son, por tanto, opuestas y tienen el mismo módulo $p$. La energía total antes de la desintegración es $M c^2$, de modo que
$$
E_1 + E_2 = M c^2 .
$$
Escribimos la **relación entre energía y cantidad de movimiento** para las dos partículas, $E_1^2 = p^2 c^2 + m_1^2 c^4$ y $E_2^2 = p^2 c^2 + m_2^2 c^4$, y restamos las ecuaciones miembro a miembro. El término $p^2 c^2$ se cancela y se obtiene
$$
E_1^2 - E_2^2 = \left( m_1^2 - m_2^2 \right) c^4 .
$$
El primer miembro es una diferencia de cuadrados igual a $(E_1 - E_2)(E_1 + E_2) = (E_1 - E_2)\, M c^2$. Al dividir entre $M c^2$ se obtiene $E_1 - E_2 = \dfrac{m_1^2 - m_2^2}{M}\, c^2$. Al sumar esta igualdad a $E_1 + E_2 = M c^2$ se obtiene
$$
2 E_1 = M c^2 + \frac{m_1^2 - m_2^2}{M}\, c^2 = \frac{M^2 + m_1^2 - m_2^2}{M}\, c^2 ,
$$
y al dividir entre $2$ se llega al resultado buscado. La condición $M > m_1 + m_2$ es necesaria para que las dos partículas se separen. La energía total de cada partícula es mayor o igual que su energía en reposo, de modo que $M c^2 = E_1 + E_2 \geq (m_1 + m_2)\, c^2$. La igualdad solo se da si ambas quedan en reposo.
:::
::::

## Creación y aniquilación de pares

:::definizione{#antiparticella titolo="Antipartícula"}
A cada partícula le corresponde una **antipartícula** con la misma masa y carga eléctrica opuesta. La antipartícula del electrón es el **positrón**, que tiene masa $m_e$ y carga $+e$. Una partícula y su antipartícula pueden surgir juntas a partir de energía en la creación de pares o desaparecer juntas y transformarse en fotones en la aniquilación. En ambos procesos se conserva la carga total, porque tanto el par como los fotones tienen carga total nula. Por ejemplo, la energía en reposo de un par electrón-positrón es $2\, m_e c^2 = 1{,}022\,\mathrm{MeV}$.
:::

:::esempio{#annichilazione titolo="Aniquilación de un electrón y un positrón en reposo"}
Un electrón y un positrón, ambos en reposo, se aniquilan. La cantidad de movimiento inicial es nula y la energía inicial es $2\, m_e c^2 = 1{,}022\,\mathrm{MeV}$. Un solo fotón tendría una cantidad de movimiento $p = \dfrac{E}{c}$ distinta de cero, de modo que no se conservaría la cantidad de movimiento. En la aniquilación en dos fotones, estos tienen cantidades de movimiento opuestas y la misma energía porque $E = pc$.
$$
E_\gamma = m_e c^2 = 0{,}511\,\mathrm{MeV} .
$$
En estos dos fotones, emitidos en sentidos opuestos, se basa la tomografía por emisión de positrones (PET) que se utiliza en el diagnóstico médico.
:::

:::osservazione{#creazione-di-coppie titolo="Creación de un par a partir de un fotón"}
Un fotón con energía suficiente puede transformarse en un par electrón-positrón al pasar cerca de un núcleo. Este proceso es imposible para un fotón aislado en el vacío. En efecto, para cada partícula del par se cumple $E_i = \sqrt{p_i^2 c^2 + m_e^2 c^4} > p_i c$. Por tanto, la energía total del par es mayor que $(p_1 + p_2)\, c$, que a su vez es mayor o igual que el módulo de la cantidad de movimiento total multiplicado por $c$. En cambio, la energía del fotón es exactamente igual a $pc$, de modo que no pueden conservarse a la vez la energía y la cantidad de movimiento. El núcleo absorbe parte de la cantidad de movimiento y, como su masa es muy grande, recibe una energía cinética despreciable. En esta aproximación, la energía mínima del fotón es la energía en reposo del par, $1{,}022\,\mathrm{MeV}$. Un fotón de $3{,}00\,\mathrm{MeV}$ produce un par con una energía cinética total $3{,}00 - 1{,}022 \approx 1{,}98\,\mathrm{MeV}$.

::grafico{assi=0 uguale=1 curve="t,0.15*sin(6*t),-4,-0.35" vettori="0,0,2.6,1.3,e⁻;0,0,2.6,-1.1,e⁺" punti="0,0,pieno" etichette="-0.6,-0.5,núcleo;-3.6,0.45,fotón" xmin=-4.3 xmax=3.6 ymin=-1.6 ymax=1.8 legenda=0 titolo="Un fotón que pasa cerca de un núcleo se transforma en un electrón y un positrón. El núcleo recibe parte de la cantidad de movimiento"}

:::

## Energía de enlace de los núcleos

:::definizione{#unita-di-massa-atomica titolo="Unidad de masa atómica"}
Las masas de los núcleos y de los átomos se miden en **unidades de masa atómica**. Una de estas unidades equivale a la doceava parte de la masa de un átomo de carbono-12.
$$
1\,\mathrm{u} = 1{,}6605 \cdot 10^{-27}\,\mathrm{kg} .
$$
Con los valores más precisos de las constantes, la energía en reposo correspondiente es $1\,\mathrm{u} \cdot c^2 = 931{,}5\,\mathrm{MeV}$, de modo que una diferencia de masa de $0{,}001\,\mathrm{u}$ equivale a $0{,}9315\,\mathrm{MeV}$. El protón tiene una masa $m_p = 1{,}007276\,\mathrm{u}$ y el neutrón, $m_n = 1{,}008665\,\mathrm{u}$. Un núcleo con $Z$ protones y $N$ neutrones tiene un **número másico** $A = Z + N$. Los protones y los neutrones reciben en conjunto el nombre de **nucleones**.
:::

:::definizione{#difetto-di-massa titolo="Defecto de masa y energía de enlace"}
El **defecto de masa** de un núcleo con $Z$ protones, $N$ neutrones y masa $m_{\text{núcleo}}$ es
$$
\Delta m = Z\, m_p + N\, m_n - m_{\text{núcleo}} .
$$
La masa de un núcleo ligado es siempre menor que la suma de las masas de sus nucleones por separado, de modo que $\Delta m > 0$. La **energía de enlace** $B = \Delta m\, c^2$ es la energía que hay que suministrar al núcleo para separar todos sus nucleones. Es también la energía que se libera cuando se forma el núcleo a partir de ellos. El núcleo de helio-4, con $2$ protones, $2$ neutrones y masa $4{,}001506\,\mathrm{u}$, tiene
$$
\begin{aligned}
\Delta m &= (2 \cdot 1{,}007276 + 2 \cdot 1{,}008665 - 4{,}001506)\,\mathrm{u} = 0{,}030376\,\mathrm{u} , \\[6pt]
B &= 0{,}030376 \cdot 931{,}5\,\mathrm{MeV} \approx 28{,}3\,\mathrm{MeV} .
\end{aligned}
$$
:::

:::osservazione{#masse-atomiche titolo="Cálculo con las masas de los átomos"}
Las tablas suelen indicar las masas de los átomos neutros, que incluyen los electrones. En los cálculos de la energía de enlace se utiliza entonces la masa del átomo de hidrógeno, $m_{\text{H}} = 1{,}007825\,\mathrm{u}$, en lugar de la del protón. De este modo, los $Z$ electrones aparecen una vez en $Z\, m_{\text{H}}$ y otra en la masa del átomo, por lo que su masa se cancela. Lo mismo ocurre en las reacciones nucleares en las que el número total de electrones de los átomos es igual antes y después. La energía de enlace de los electrones, de unos pocos $\mathrm{eV}$ o $\mathrm{keV}$, es despreciable frente a las energías nucleares.
:::

:::definizione{#energia-di-legame-per-nucleone titolo="Energía de enlace por nucleón"}
La **energía de enlace por nucleón** es el cociente $\dfrac{B}{A}$ entre la energía de enlace y el número másico. Cuanto mayor es, más estable es el núcleo en general. Para el helio-4 se tiene $\dfrac{B}{A} = \dfrac{28{,}3}{4}\,\mathrm{MeV} \approx 7{,}07\,\mathrm{MeV}$. Al aumentar $A$, el cociente crece deprisa en los núcleos ligeros, alcanza un máximo de unos $8{,}8\,\mathrm{MeV}$ cerca del hierro-56 y disminuye lentamente en los núcleos pesados, hasta unos $7{,}6\,\mathrm{MeV}$ para el uranio-235. De ahí que se libere energía tanto al unir dos núcleos ligeros en la **fusión** como al dividir un núcleo pesado en dos de masa intermedia en la **fisión**. En ambos casos, los nucleones pasan a formar parte de núcleos con mayor energía de enlace por nucleón.

::grafico{linee="2,1.11 4,7.07 6,5.33 12,7.68 16,7.98 20,8.03 28,8.45 40,8.55 56,8.79 62,8.79 84,8.72 120,8.51 138,8.39 208,7.87 235,7.59" punti="4,7.07,pieno;56,8.79,pieno;235,7.59,pieno" etichette="15,6.2,⁴He;50,9.3,⁵⁶Fe;220,8.15,²³⁵U" vettori="20,4,70,4,fusión;230,4,150,4,fisión" xmin=0 xmax=250 ymin=0 ymax=10 nomi="A,MeV" legenda=0 titolo="Energía de enlace por nucleón $\dfrac{B}{A}$, en MeV, de algunos núcleos en función del número másico $A$. La fusión de núcleos ligeros y la fisión de núcleos pesados acercan los productos al máximo situado cerca del hierro"}

:::

:::esempio{#fissione-fusione titolo="Energía liberada en la fisión y la fusión"}
En la fisión $\,^{235}\mathrm{U} + n \to {}^{141}\mathrm{Ba} + {}^{92}\mathrm{Kr} + 3n$, las masas de los átomos son $m(^{235}\mathrm{U}) = 235{,}043930\,\mathrm{u}$, $m(^{141}\mathrm{Ba}) = 140{,}914411\,\mathrm{u}$ y $m(^{92}\mathrm{Kr}) = 91{,}926156\,\mathrm{u}$. La masa de los átomos y los neutrones antes de la reacción es $236{,}052595\,\mathrm{u}$ y después es $235{,}866562\,\mathrm{u}$. La masa disminuye en $0{,}186033\,\mathrm{u}$, por lo que la energía liberada es
$$
Q = 0{,}186033 \cdot 931{,}5\,\mathrm{MeV} \approx 173\,\mathrm{MeV} ,
$$
unos $0{,}73\,\mathrm{MeV}$ por cada uno de los $236$ nucleones iniciales. En la fusión $\,^{2}\mathrm{H} + {}^{3}\mathrm{H} \to {}^{4}\mathrm{He} + n$, con las masas atómicas $m(^{2}\mathrm{H}) = 2{,}014102\,\mathrm{u}$, $m(^{3}\mathrm{H}) = 3{,}016049\,\mathrm{u}$ y $m(^{4}\mathrm{He}) = 4{,}002603\,\mathrm{u}$, la masa disminuye en $0{,}018883\,\mathrm{u}$ y se liberan $17{,}6\,\mathrm{MeV}$, unos $3{,}5\,\mathrm{MeV}$ por nucleón. La energía liberada se manifiesta como energía cinética de los productos. Una sola fisión libera más energía, mientras que la fusión libera más energía por unidad de masa de combustible.
:::

## Introducción a la relatividad general

:::teorema{#principio-di-equivalenza titolo="Principio de equivalencia"}
En una región del espacio suficientemente pequeña y durante un tiempo suficientemente breve, los efectos de un campo gravitatorio uniforme son indistinguibles de los de un sistema de referencia con aceleración constante. Este es el postulado del que partió Einstein para construir la **relatividad general**, la teoría de la gravitación que extiende la relatividad especial a sistemas acelerados. Por ejemplo, en una cabina cerrada, alejada de cualquier masa y que acelera hacia arriba con $a = 9{,}81\,\mathrm{m/s^2}$, un objeto que se deja caer se mueve hacia el suelo igual que en la Tierra. En una cabina en caída libre en el campo terrestre, los objetos flotan como si estuvieran lejos de cualquier masa.
:::

:::osservazione{#deflessione-della-luce titolo="Desviación de la luz"}
En una cabina que acelera hacia arriba, un rayo de luz que entra horizontalmente por una pared llega a la pared opuesta a menor altura, porque mientras tanto la cabina ha subido. Para un observador de la cabina, la trayectoria del rayo es curva. Por el principio de equivalencia, la luz también debe curvarse en un campo gravitatorio. La relatividad general predice que la luz de una estrella que pasa rozando el Sol se desvía $1{,}75$ segundos de arco. Durante el eclipse total de 1919 se midieron las posiciones de estrellas próximas al borde del Sol eclipsado y se compararon con las de las mismas estrellas fotografiadas de noche, lejos del Sol. El desplazamiento medido concordaba con la predicción de la relatividad general.

::grafico{assi=0 uguale=1 poligoni="0.800,0.000 0.773,0.207 0.693,0.400 0.566,0.566 0.400,0.693 0.207,0.773 0.000,0.800 -0.207,0.773 -0.400,0.693 -0.566,0.566 -0.693,0.400 -0.773,0.207 -0.800,0.000 -0.773,-0.207 -0.693,-0.400 -0.566,-0.566 -0.400,-0.693 -0.207,-0.773 0.000,-0.800 0.207,-0.773 0.400,-0.693 0.566,-0.566 0.693,-0.400 0.773,-0.207" curve="t,1.2-0.1*(t+sqrt(t^2+1)),-6,6" segmenti="6,-0.01,-6,2.38" punti="-6,1.19,pieno;-6,2.38,vuoto;6,-0.01,pieno" etichette="-6.1,0.75,estrella;-6.4,2.75,posición aparente;5.6,-0.45,Tierra;-0.3,-0.15,Sol" xmin=-7 xmax=7 ymin=-1.2 ymax=3.2 legenda=0 titolo="La luz de una estrella se desvía al pasar cerca del Sol. Desde la Tierra, la estrella se ve en la dirección del rayo que llega, desplazada respecto a su posición real (ángulo muy ampliado)"}

:::

:::osservazione{#dilatazione-gravitazionale titolo="Dilatación gravitatoria del tiempo y GPS"}
La relatividad general predice que, en un campo gravitatorio, un reloj situado a menor altura marcha más despacio que otro idéntico situado más arriba. Cerca de la superficie terrestre, para un desnivel $h$ pequeño comparado con el radio de la Tierra, la fracción en que el reloj más alto marcha más deprisa es $\dfrac{g h}{c^2}$. Para $h = 1000\,\mathrm{m}$ vale $\dfrac{9{,}81 \cdot 1000}{9{,}00 \cdot 10^{16}} \approx 1{,}1 \cdot 10^{-13}$. Los relojes de los satélites GPS, situados a unos $20\,200\,\mathrm{km}$ de altitud, se adelantan por el efecto gravitatorio unos $45\,\mu\mathrm{s}$ al día respecto a los de la superficie terrestre. Por la dilatación del tiempo de la relatividad especial, debida a su velocidad de unos $3{,}9\,\mathrm{km/s}$, se retrasan unos $7\,\mu\mathrm{s}$ al día. El efecto neto es un adelanto de unos $38\,\mu\mathrm{s}$ al día que el sistema corrige. Sin esa corrección, la luz recorrería en ese tiempo $3{,}00 \cdot 10^{8} \cdot 38 \cdot 10^{-6}\,\mathrm{m} \approx 11\,\mathrm{km}$ y las posiciones calculadas tendrían un error que aumentaría en unos $11\,\mathrm{km}$ al día.
:::
