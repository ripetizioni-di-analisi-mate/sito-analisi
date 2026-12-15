---
titolo: Temperatura, calor y primera ley de la termodinámica
sommario: Cómo se mide la temperatura, cómo modifica el calor la temperatura y el estado de los cuerpos, cómo se describe un gas ideal y cómo relaciona la primera ley el calor, el trabajo y la energía interna en los procesos y ciclos.
---

## Temperatura y equilibrio térmico

:::definizione{#sistema-termodinamico titolo="Sistema termodinámico y variables de estado"}
Un **sistema termodinámico** es una porción de materia separada del resto, el entorno, por una superficie real o ideal. Un gas encerrado en un cilindro con un pistón es el ejemplo típico. El sistema es *cerrado* si no intercambia materia con el entorno y *aislado* si no intercambia ni materia ni energía. El estado de equilibrio de un sistema se describe mediante unas pocas magnitudes macroscópicas, las **variables de estado**, que para un gas son la presión $p$, el volumen $V$, la temperatura $T$ y la cantidad de sustancia $n$. Una magnitud que depende solo del estado y no de la forma en que el sistema ha llegado a él se denomina **función de estado**. El principal ejemplo será la energía interna.
:::

:::definizione{#equilibrio-termico titolo="Equilibrio térmico"}
Dos sistemas puestos en contacto a través de una pared que permite el intercambio de energía, llamada pared **diatérmica**, evolucionan hasta que sus variables de estado dejan de cambiar. En ese momento se dice que están en **equilibrio térmico**. Una pared que impide estos intercambios se denomina **adiabática**, y un termo se aproxima a un recipiente con paredes adiabáticas. Toda medida de temperatura se basa en el equilibrio térmico, ya que el termómetro indica su propio estado una vez alcanzado el equilibrio con el cuerpo cuya temperatura se mide.
:::

:::teorema{#principio-zero titolo="Ley cero de la termodinámica"}
Si dos sistemas $A$ y $B$ están cada uno en equilibrio térmico con un tercer sistema $C$, entonces $A$ y $B$ están en equilibrio térmico entre sí.

Se trata de un principio, es decir, de una afirmación que se deduce de la experiencia y no se puede demostrar a partir de otras leyes. Permite definir la **temperatura** como la magnitud que toma el mismo valor en todos los sistemas que están en equilibrio térmico entre sí y justifica el uso del termómetro. El termómetro desempeña el papel del sistema $C$. Si marca el mismo valor en contacto con $A$ y con $B$, entonces ambos cuerpos están en equilibrio térmico aunque nunca se hayan puesto en contacto.
:::

:::definizione{#scale-termometriche titolo="Escalas termométricas"}
Una **escala termométrica** asigna un número a la temperatura mediante una magnitud que varía con ella, como la longitud de una columna de mercurio o la presión de un gas a volumen constante, y dos puntos fijos reproducibles. Se utilizan tres escalas.

- En la escala Celsius, $0\,^\circ\mathrm{C}$ corresponde a la fusión del hielo y $100\,^\circ\mathrm{C}$ a la ebullición del agua a una presión de $1\,\mathrm{atm}$.
- La escala Kelvin o absoluta, que es la del Sistema Internacional, tiene los mismos intervalos que la escala Celsius y su origen en el **cero absoluto**, la temperatura mínima, que es inalcanzable. Se cumple $T = t_C + 273{,}15$, con $T$ en kelvin y $t_C$ en grados Celsius.
- En la escala Fahrenheit, el hielo se funde a $32\,^\circ\mathrm{F}$ y el agua hierve a $212\,^\circ\mathrm{F}$, por lo que cien grados Celsius equivalen a ciento ochenta grados Fahrenheit y $t_F = \dfrac{9}{5}\,t_C + 32$.

Puesto que el kelvin y el grado Celsius tienen la misma amplitud, una *diferencia* de temperatura tiene el mismo valor en ambas escalas, de modo que $\Delta T = 20\,\mathrm{K}$ equivale a $\Delta t_C = 20\,^\circ\mathrm{C}$. En cambio, en las fórmulas que contienen $T$ en lugar de $\Delta T$, como la ecuación de estado de los gases, se usa la temperatura en kelvin. Por ejemplo, $37\,^\circ\mathrm{C}$ equivalen a $310{,}15\,\mathrm{K}$ y a $\dfrac{9}{5} \cdot 37 + 32 = 98{,}6\,^\circ\mathrm{F}$.
:::

## Dilatación térmica

:::definizione{#dilatazione-lineare titolo="Dilatación lineal"}
Cuando aumenta la temperatura de un sólido, en general aumentan sus dimensiones. Para una barra de longitud $L_0$ a la temperatura $T_0$, en un intervalo de temperatura no demasiado amplio, el alargamiento es proporcional a la longitud inicial y a la variación de temperatura, de modo que
$$
\Delta L = \alpha\, L_0\, \Delta T, \qquad L = L_0\,(1 + \alpha\,\Delta T) .
$$
La constante $\alpha$ es el **coeficiente de dilatación lineal**, se mide en $\mathrm{K^{-1}}$ y depende del material. Su valor es de aproximadamente $1{,}2 \cdot 10^{-5}\,\mathrm{K^{-1}}$ para el acero y $2{,}3 \cdot 10^{-5}\,\mathrm{K^{-1}}$ para el aluminio. La ley es experimental y sirve para dimensionar las juntas de dilatación de puentes y vías férreas. Un carril de acero de $10\,\mathrm{m}$ de longitud que se calienta $30\,\mathrm{K}$ se alarga $1{,}2 \cdot 10^{-5} \cdot 10 \cdot 30\,\mathrm{m} = 3{,}6\,\mathrm{mm}$.
:::

:::teorema{#dilatazione-volumica titolo="Dilatación superficial y volumétrica"}
Sea un sólido homogéneo e isótropo con coeficiente de dilatación lineal $\alpha$. Para pequeños cambios de temperatura, las variaciones de una superficie $S_0$ y de un volumen $V_0$ del sólido son
$$
\Delta S = 2\alpha\, S_0\, \Delta T, \qquad \Delta V = \beta\, V_0\, \Delta T \quad \text{con } \beta = 3\alpha .
$$
En efecto, para un cubo de arista $\ell_0$ se tiene $V = \ell_0^3\,(1 + \alpha\,\Delta T)^3 = V_0\,(1 + 3\alpha\,\Delta T + 3\alpha^2 \Delta T^2 + \alpha^3 \Delta T^3)$, y puesto que $\alpha\,\Delta T$ es del orden de $10^{-3}$, los términos con $\alpha^2$ y $\alpha^3$ son despreciables. Para la superficie se razona del mismo modo con el cuadrado. Un orificio en una placa se dilata como si estuviese lleno del mismo material, y en este hecho se basa el montaje en caliente de anillos metálicos sobre un eje. Para los líquidos solo se considera la dilatación volumétrica, con un coeficiente $\beta$ que se mide directamente y suele ser mayor que el de los sólidos. Cuando un líquido llena un recipiente hasta el borde y ambos se calientan a la vez, el volumen que se derrama es $(\beta_{\ell} - 3\alpha_r)\,V_0\,\Delta T$, donde $\beta_{\ell}$ es el coeficiente del líquido y $\alpha_r$ el del recipiente.
:::

:::osservazione{#acqua-anomala titolo="Comportamiento del agua"}
Entre $0\,^\circ\mathrm{C}$ y $4\,^\circ\mathrm{C}$, el agua se contrae al calentarse, por lo que su densidad es máxima a unos $4\,^\circ\mathrm{C}$. Por este motivo, en un lago que se congela en invierno, el agua del fondo permanece a unos $4\,^\circ\mathrm{C}$, mientras que el hielo, menos denso que el agua líquida, se forma en la superficie.
:::

## Calor y calorimetría

:::definizione{#calore titolo="Calor"}
El **calor** $Q$ es la energía que pasa de un sistema a otro debido a una diferencia de temperatura. El calor es energía en tránsito. Un cuerpo *posee* energía interna e *intercambia* calor con otros cuerpos. Se mide en julios. La antigua unidad, la **caloría**, es el calor que eleva de $14{,}5\,^\circ\mathrm{C}$ a $15{,}5\,^\circ\mathrm{C}$ la temperatura de $1\,\mathrm{g}$ de agua y equivale a $1\,\mathrm{cal} = 4{,}186\,\mathrm{J}$. La equivalencia la estableció Joule, quien calentó una masa de agua con una rueda de paletas accionada por pesas en caída y comprobó que a un trabajo mecánico dado le corresponde siempre el mismo aumento de temperatura. Según el convenio adoptado, $Q > 0$ cuando el sistema absorbe calor y $Q < 0$ cuando lo cede.
:::

:::definizione{#capacita-termica titolo="Capacidad calorífica y calor específico"}
Si un cuerpo absorbe el calor $Q$ y su temperatura pasa de $T_i$ a $T_f$ sin cambios de estado, su **capacidad calorífica** es
$$
C = \frac{Q}{\Delta T}, \qquad \Delta T = T_f - T_i ,
$$
y se mide en $\mathrm{J/K}$. Para un cuerpo homogéneo de masa $m$, la capacidad calorífica es proporcional a la masa, $C = m\,c$, y la constante $c$ es el **calor específico** del material, en $\mathrm{J/(kg\cdot K)}$. De ello se deduce la ley de la calorimetría
$$
Q = m\,c\,\Delta T .
$$
Para el agua se tiene $c_a = 4186\,\mathrm{J/(kg\cdot K)}$, un valor elevado en comparación con el de los metales, de aproximadamente $900\,\mathrm{J/(kg\cdot K)}$ para el aluminio, $450$ para el hierro y $385$ para el cobre. Por tanto, para la misma masa y el mismo calor absorbido, el aumento de temperatura del agua es aproximadamente la undécima parte del aumento de temperatura del cobre. Para calentar $2{,}0\,\mathrm{kg}$ de agua de $20\,^\circ\mathrm{C}$ a $70\,^\circ\mathrm{C}$ se necesitan $2{,}0 \cdot 4186 \cdot 50\,\mathrm{J} \approx 4{,}2 \cdot 10^5\,\mathrm{J}$.
:::

:::osservazione{#calore-specifico-variabile titolo="Calor específico variable"}
El calor específico depende ligeramente de la temperatura y en los ejercicios se considera constante. Cuando esta dependencia no es despreciable, la ley se cumple para un intervalo infinitesimal, $\delta Q = m\,c(T)\,dT$, y el calor intercambiado se expresa mediante la integral
$$
Q = m \int_{T_i}^{T_f} c(T)\, dT .
$$
El símbolo $\delta Q$ recuerda que el calor no es la diferencial de una función de estado, ya que el calor intercambiado entre dos estados depende del proceso seguido, como muestra la primera ley.
:::

::::teorema{#temperatura-di-equilibrio titolo="Temperatura de equilibrio"}
Dos cuerpos de masas $m_1$, $m_2$, calores específicos $c_1$, $c_2$ y temperaturas iniciales $T_1$, $T_2$ se ponen en contacto en un recipiente de paredes adiabáticas y capacidad calorífica despreciable, denominado **calorímetro** ideal. Si no se producen cambios de estado, los dos cuerpos alcanzan la temperatura de equilibrio
$$
T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2} .
$$
$T_e$ es la media de las temperaturas iniciales ponderada por las capacidades caloríficas, por lo que está comprendida entre $T_1$ y $T_2$ y se acerca más a la temperatura del cuerpo de mayor capacidad calorífica. La fórmula se extiende a varios cuerpos sumando un término por cada uno y es válida tanto para temperaturas en grados Celsius como en kelvin, ya que el desplazamiento del cero se cancela entre el numerador y el denominador. Al mezclar $1{,}0\,\mathrm{kg}$ de agua a $80\,^\circ\mathrm{C}$ con $2{,}0\,\mathrm{kg}$ de agua a $20\,^\circ\mathrm{C}$ se obtiene $T_e = \dfrac{80 + 2 \cdot 20}{3}\,^\circ\mathrm{C} = 40\,^\circ\mathrm{C}$.

::grafico{f="40+40*exp(-x);40-20*exp(-x)" asintoti="y=40" xmin=0 xmax=5 ymin=0 ymax=100 nomi="t,T" etichette="0.25,88,cuerpo 1;0.25,12,cuerpo 2;3.4,46,Tₑ = 40 °C" titolo="Las temperaturas de $1{,}0\,\mathrm{kg}$ de agua a $80\,^\circ\mathrm{C}$ y de $2{,}0\,\mathrm{kg}$ de agua a $20\,^\circ\mathrm{C}$ tienden a $T_e = 40\,^\circ\mathrm{C}$. La temperatura del cuerpo con el doble de capacidad calorífica varía la mitad"}

:::dimostrazione
Las paredes son adiabáticas y el recipiente no absorbe calor, por lo que todo el calor que cede un cuerpo lo absorbe el otro y la suma de los calores intercambiados es nula, es decir,
$$
Q_1 + Q_2 = m_1 c_1 (T_e - T_1) + m_2 c_2 (T_e - T_2) = 0 .
$$
Al sacar factor común $T_e$ se obtiene $(m_1 c_1 + m_2 c_2)\,T_e = m_1 c_1 T_1 + m_2 c_2 T_2$, y puesto que $m_1 c_1 + m_2 c_2 > 0$, se puede dividir por esta cantidad, con lo que queda demostrado el enunciado.
:::
::::

:::osservazione{#equivalente-in-acqua titolo="Calorímetro real y equivalente en agua"}
Un calorímetro real absorbe parte del calor. Este efecto se tiene en cuenta mediante el **equivalente en agua** $m_e$, la masa de agua que tiene la misma capacidad calorífica que el conjunto del recipiente, el termómetro y el agitador. Por tanto, en el balance de calor el calorímetro interviene como una masa $m_e$ de agua a la temperatura inicial del líquido que contiene. El equivalente en agua se obtiene en un primer experimento en el que solo se usan masas de agua, y luego permite medir el calor específico de un material desconocido.
:::

## Cambios de estado y propagación del calor

:::definizione{#calore-latente titolo="Calor latente"}
Durante un **cambio de estado** a presión constante (fusión, solidificación, vaporización, condensación), la temperatura permanece constante y el calor absorbido modifica la estructura de la sustancia. El calor necesario para que una masa $m$ cambie de estado es
$$
Q = m\,\lambda ,
$$
donde $\lambda$ es el **calor latente** de la transformación, en $\mathrm{J/kg}$. Para el agua a $1\,\mathrm{atm}$, el calor latente de fusión es $\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg}$ a $0\,^\circ\mathrm{C}$ y el de vaporización es $\lambda_v = 2{,}26 \cdot 10^6\,\mathrm{J/kg}$ a $100\,^\circ\mathrm{C}$. En la transformación inversa (solidificación, condensación), la sustancia cede el mismo calor, por lo que $Q = -m\,\lambda$. Fundir $1\,\mathrm{kg}$ de hielo requiere tanto calor como calentar $1\,\mathrm{kg}$ de agua unos $80\,\mathrm{K}$.

::grafico{f="min(0,-20+20*x/0.418)+max(0,min(100,100*(x-3.748)/4.186))+max(0,20*(x-30.534)/0.402)+0*sqrt(30.936-x)" xmin=0 xmax=31 ymin=-40 ymax=160 nomi="Q,T" etichette="0.6,12,fusión;13,112,vaporización" titolo="Temperatura de $0{,}10\,\mathrm{kg}$ de agua en función del calor absorbido, desde el hielo a $-20\,^\circ\mathrm{C}$ hasta el vapor a $120\,^\circ\mathrm{C}$, con $Q$ en $10^4\,\mathrm{J}$. Los tramos horizontales corresponden a los cambios de estado"}

:::

:::osservazione{#bilancio-con-cambiamenti-di-stato titolo="Balances de calor con cambios de estado"}
Cuando se mezclan hielo y agua en un calorímetro, el estado final no se conoce de antemano. Se comparan entonces dos cantidades calculadas tomando $0\,^\circ\mathrm{C}$ como temperatura de referencia, el calor $Q_{\text{disp}}$ que cede el agua al enfriarse hasta $0\,^\circ\mathrm{C}$ y el calor $Q_{\text{fus}}$ necesario para llevar el hielo a $0\,^\circ\mathrm{C}$ y fundirlo por completo.

- Si $Q_{\text{disp}} > Q_{\text{fus}}$, el hielo se funde por completo y la temperatura final, superior a $0\,^\circ\mathrm{C}$, se obtiene del balance $\sum Q = 0$ con el término $m\,\lambda_f$.
- Si $Q_{\text{disp}} < Q_{\text{fus}}$, el hielo solo se funde en parte, la temperatura final es $0\,^\circ\mathrm{C}$ y la masa fundida se obtiene a partir del calor que queda disponible tras calentar el hielo hasta $0\,^\circ\mathrm{C}$.
- Si $Q_{\text{disp}}$ es inferior incluso al calor necesario para llevar el hielo a $0\,^\circ\mathrm{C}$ sin fundirlo, se solidifica parte del agua y se repite el razonamiento intercambiando los papeles.
:::

:::teorema{#legge-di-fourier titolo="Ley de Fourier de la conducción"}
A través de una pared plana de espesor $d$ y área $A$, cuyas caras se mantienen a temperaturas $T_1 > T_2$, fluye una cantidad de calor $Q$ en el tiempo $\Delta t$ con una potencia
$$
P = \frac{Q}{\Delta t} = k\,A\,\frac{T_1 - T_2}{d} .
$$
Es una ley experimental. La constante $k$ es la **conductividad térmica** del material, en $\mathrm{W/(m\cdot K)}$, elevada en los metales (unos $400$ para el cobre) y baja en los aislantes (unos $0{,}04$ para la lana de vidrio). En régimen estacionario, la temperatura en el interior de la pared disminuye linealmente de una cara a la otra. La ley permite estimar las pérdidas de calor de un edificio. Una pared de $10\,\mathrm{m^2}$ y $30\,\mathrm{cm}$ de espesor, con $k = 0{,}60\,\mathrm{W/(m\cdot K)}$ y las caras a $18\,^\circ\mathrm{C}$ y $4\,^\circ\mathrm{C}$, pierde calor a razón de $P = 0{,}60 \cdot 10 \cdot \dfrac{14}{0{,}30}\,\mathrm{W} = 280\,\mathrm{W}$.

::grafico{f="18-14*x/30+0*sqrt(x*(30-x))" area="20;0;0;30" xmin=-10 xmax=40 ymin=0 ymax=20 nomi="x,T" punti="0,18,pieno;30,4,pieno" etichette="1.5,19,T₁ = 18 °C;31,6,T₂ = 4 °C" titolo="Perfil de temperatura en la pared, con $x$ en centímetros. En régimen estacionario, $T$ decrece linealmente de $T_1$ a $T_2$"}

:::

:::osservazione{#convezione-e-irraggiamento titolo="Convección y radiación"}
La conducción transfiere energía sin desplazamiento de materia. En los fluidos, el calor también se propaga por **convección**, que implica un transporte de materia. El fluido calentado se dilata, se vuelve menos denso y asciende, y un fluido más frío ocupa su lugar. La **radiación** consiste en la emisión de ondas electromagnéticas y se produce también en el vacío. Un cuerpo de área $A$ y temperatura absoluta $T$ emite una potencia $P = e\,\sigma\,A\,T^4$ (**ley de Stefan-Boltzmann**), con $\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)}$ y emisividad $0 \le e \le 1$.
:::

## Gas ideal y ecuación de estado

:::definizione{#gas-perfetto titolo="Gas ideal"}
Un **gas ideal** es un modelo de gas en el que las moléculas tienen un volumen propio despreciable y solo interactúan mediante choques elásticos, sin fuerzas a distancia. Los gases reales enrarecidos, a presiones no demasiado altas y a temperaturas alejadas de la de licuefacción, se ajustan bien a este modelo. Un ejemplo es el aire a presión atmosférica y temperatura ambiente. La cantidad de gas se mide en **moles**. Un mol contiene $N_A = 6{,}022 \cdot 10^{23}$ partículas (**número de Avogadro**) y se cumple $n = \dfrac{m}{M}$, donde $M$ es la masa molar, que vale $32{,}0\,\mathrm{g/mol}$ para el oxígeno $\mathrm{O_2}$, $28{,}0\,\mathrm{g/mol}$ para el nitrógeno $\mathrm{N_2}$ y unos $29\,\mathrm{g/mol}$ para el aire.
:::

:::teorema{#leggi-dei-gas titolo="Leyes de Boyle y de Gay-Lussac"}
Para una cantidad fija de gas ideal se cumplen las siguientes leyes experimentales.

- Según la **ley de Boyle**, a temperatura constante se cumple $pV = \text{constante}$.
- Según la **primera ley de Gay-Lussac**, a presión constante se cumple $V = V_0\,(1 + \alpha_0\, t_C)$, es decir, $\dfrac{V}{T} = \text{constante}$.
- Según la **segunda ley de Gay-Lussac**, a volumen constante se cumple $p = p_0\,(1 + \alpha_0\, t_C)$, es decir, $\dfrac{p}{T} = \text{constante}$.

Aquí $V_0$ y $p_0$ son los valores a $0\,^\circ\mathrm{C}$, y $\alpha_0 = \dfrac{1}{273{,}15}\,\mathrm{K^{-1}}$ es el mismo para todos los gases. Al extrapolar las dos leyes de Gay-Lussac, se obtienen un volumen y una presión nulos a $t_C = -273{,}15\,^\circ\mathrm{C}$. De ahí surge la escala Kelvin, en la que las leyes se convierten en relaciones de proporcionalidad directa. Un gas encerrado en un recipiente rígido a $27\,^\circ\mathrm{C}$ y calentado hasta $327\,^\circ\mathrm{C}$ duplica su presión, ya que la temperatura absoluta pasa de $300\,\mathrm{K}$ a $600\,\mathrm{K}$.
:::

:::teorema{#equazione-di-stato titolo="Ecuación de estado del gas ideal"}
Los estados de equilibrio de $n$ moles de gas ideal satisfacen
$$
pV = nRT ,
$$
con $p$ en pascales, $V$ en metros cúbicos, $T$ en kelvin y $R = 8{,}314\,\mathrm{J/(mol\cdot K)}$ (**constante de los gases**). La ecuación resume en una sola relación las leyes de Boyle y de Gay-Lussac y la ley de Avogadro, según la cual volúmenes iguales de gases distintos, a la misma presión y temperatura, contienen el mismo número de moles. Al expresarla en función del número de moléculas $N = n N_A$, se obtiene $pV = N k_B T$, con $k_B = \dfrac{R}{N_A} = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}$ (**constante de Boltzmann**). Dos de las tres variables $p$, $V$, $T$ determinan la tercera, por lo que el estado de equilibrio de una cantidad fija de gas corresponde a un punto del **plano de Clapeyron** $(V, p)$. Un mol a $0\,^\circ\mathrm{C}$ y $1{,}013 \cdot 10^5\,\mathrm{Pa}$ ocupa $V = \dfrac{8{,}314 \cdot 273{,}15}{1{,}013 \cdot 10^5}\,\mathrm{m^3} = 22{,}4 \cdot 10^{-3}\,\mathrm{m^3}$, es decir, $22{,}4\,\mathrm{L}$.

::grafico{f="2/x;4/x;6/x" xmin=0 xmax=6 ymin=0 ymax=5 nomi="V,p" etichette="3.05,2.15,T₃;3.05,1.48,T₂;3.05,0.82,T₁" titolo="Isotermas del gas ideal en el plano $(V, p)$, en unidades arbitrarias. Son ramas de hipérbola $pV = nRT$, tanto más alejadas de los ejes cuanto mayor es la temperatura, con $T_1 < T_2 < T_3$"}

:::

## Trabajo termodinámico

:::definizione{#trasformazione-quasistatica titolo="Proceso cuasiestático"}
Un **proceso** es el paso de un sistema de un estado de equilibrio a otro. Es **cuasiestático** si se produce tan lentamente que el sistema pasa por una sucesión de estados de equilibrio. En ese caso, $p$, $V$ y $T$ están definidas en todo instante y el proceso se representa mediante una curva en el plano $(V, p)$. Un proceso cuasiestático sin rozamiento es **reversible**, ya que al invertir ligeramente las condiciones externas el sistema vuelve a recorrer los mismos estados en sentido contrario. Una expansión rápida, como la de un gas que sale de una botella perforada, es irreversible y en el plano $(V, p)$ solo se representan los estados inicial y final.
:::

:::definizione{#lavoro-termodinamico titolo="Trabajo termodinámico"}
Un gas a presión $p$ está encerrado en un cilindro mediante un pistón de área $A$. Si el pistón se desplaza $dx$ hacia el exterior, el gas ejerce la fuerza $pA$ en la dirección y el sentido del desplazamiento y realiza el trabajo $\delta L = pA\,dx = p\,dV$. En un proceso cuasiestático del volumen $V_i$ al volumen $V_f$, el **trabajo realizado por el sistema** es
$$
L = \int_{V_i}^{V_f} p\, dV .
$$
El trabajo es positivo en una expansión, en la que $dV > 0$, negativo en una compresión y nulo si el volumen no cambia. A presión constante, la integral vale $L = p\,(V_f - V_i)$. Un gas a $2{,}0 \cdot 10^5\,\mathrm{Pa}$ que se expande de $1{,}0\,\mathrm{L}$ a $3{,}0\,\mathrm{L}$ realiza un trabajo $L = 2{,}0 \cdot 10^5 \cdot 2{,}0 \cdot 10^{-3}\,\mathrm{J} = 400\,\mathrm{J}$. En las fórmulas, los volúmenes se expresan en metros cúbicos, con $1\,\mathrm{L} = 10^{-3}\,\mathrm{m^3}$.
:::

:::richiamo{titolo="Integral definida"}
Si $f$ es continua en $[a, b]$ y $F$ es una primitiva suya, entonces $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, y para $f \geq 0$ la integral es el área bajo la gráfica. En particular, para $a, b > 0$, $\displaystyle\int_a^b \frac{dx}{x} = \ln\frac{b}{a}$. Se remite al tema de las integrales de Cálculo I.
:::

:::osservazione{#lavoro-come-area titolo="Trabajo como área en el plano (V, p)"}
Puesto que $L$ es la integral de $p$ respecto de $V$, el trabajo de una expansión cuasiestática es el **área** bajo la curva del proceso en el plano $(V, p)$, entre $V_i$ y $V_f$. En una compresión, el área es la misma y el trabajo tiene signo negativo. Dos procesos con los mismos estados inicial y final pueden tener áreas distintas bajo la curva, por lo que el trabajo *depende del proceso* y no es una función de estado.

::grafico{f="6/x" area="6/x;0;1.5;4" punti="1.5,4,pieno,A;4,1.5,pieno,B" segmenti="1.5,0,1.5,4;4,0,4,1.5" xmin=0 xmax=6 ymin=0 ymax=5 nomi="V,p" titolo="El trabajo de la expansión de $A$ a $B$ es el área bajo la curva, $L = \displaystyle\int_{V_A}^{V_B} p\,dV$, con $V$ y $p$ en unidades arbitrarias"}

::grafico{vettori="1,1,1,3;1,3,4,3;1,1,4,1;4,1,4,3" area="3;0;1;4" punti="1,1,pieno,A;4,3,pieno,B;1,3,pieno,C;4,1,pieno,D" xmin=0 xmax=5 ymin=0 ymax=4 nomi="V,p" titolo="De $A$ a $B$ a lo largo de $ACB$, el trabajo es el área coloreada, $3 \cdot 3 = 9$ con $V$ y $p$ en unidades arbitrarias. A lo largo de $ADB$ es el área bajo el segmento $AD$, $3 \cdot 1 = 3$"}

:::

## Primera ley de la termodinámica

:::definizione{#energia-interna titolo="Energía interna"}
La **energía interna** $U$ de un sistema es la suma de las energías cinéticas de sus partículas, medidas en el sistema de referencia del centro de masas, y de las energías potenciales de sus interacciones. Es una función de estado, por lo que solo depende del estado del sistema y no de su historia. En un proceso importa la variación $\Delta U = U_f - U_i$, que es la misma para todos los procesos entre los mismos dos estados.
:::

:::teorema{#primo-principio titolo="Primera ley de la termodinámica"}
En todo proceso de un sistema cerrado entre dos estados de equilibrio se cumple
$$
\Delta U = Q - L ,
$$
donde $Q$ es el calor absorbido por el sistema y $L$ el trabajo realizado por el sistema. En forma infinitesimal, $dU = \delta Q - \delta L$.

Es un principio que se deduce de la experiencia. Los experimentos de Joule muestran que, entre dos estados dados, $Q$ y $L$ dependen del proceso, mientras que la diferencia $Q - L$ es siempre la misma. La primera ley extiende la conservación de la energía a los fenómenos térmicos, puesto que establece que el calor absorbido se reparte entre el aumento de energía interna y el trabajo realizado sobre el entorno. Si un gas absorbe $500\,\mathrm{J}$ de calor y realiza $200\,\mathrm{J}$ de trabajo al expandirse, su energía interna aumenta en $300\,\mathrm{J}$.
:::

:::osservazione{#casi-del-primo-principio titolo="Casos particulares de la primera ley"}
- En un sistema aislado, $Q = 0$ y $L = 0$, por lo que $\Delta U = 0$ y la energía interna se conserva.
- En un proceso adiabático, $Q = 0$, por lo que $\Delta U = -L$. Un gas que se expande sin intercambiar calor realiza trabajo a expensas de su propia energía interna.
- En un proceso a volumen constante, $L = 0$, por lo que $\Delta U = Q$.
- En un proceso cíclico, el estado final coincide con el inicial, por lo que $\Delta U = 0$ y $Q = L$.

La primera ley también se cumple en los cambios de estado. Cuando el agua hierve a presión atmosférica, parte del calor latente se convierte en trabajo de expansión del vapor y el resto aumenta la energía interna.
:::

## Energía interna y capacidades caloríficas molares del gas ideal

:::teorema{#energia-interna-gas-perfetto titolo="Energía interna del gas ideal"}
La energía interna de una cantidad fija de gas ideal solo depende de la temperatura, es decir, $U = U(T)$.

Es un resultado experimental obtenido por Joule mediante la **expansión libre**. Un gas enrarecido, encerrado en un recipiente de paredes rígidas y adiabáticas, se expande en el vacío en un segundo recipiente. El gas no intercambia calor y no realiza trabajo, ya que nada se opone a la expansión, por lo que, según la primera ley, $\Delta U = 0$. En la expansión cambian el volumen y la presión, mientras que la temperatura medida sigue siendo la misma. Por tanto, $U$ solo depende de $T$. Este resultado es el esperado en el modelo del gas ideal, puesto que las moléculas no interactúan a distancia y la energía interna es exclusivamente energía cinética.
:::

:::definizione{#calori-molari titolo="Capacidades caloríficas molares"}
La **capacidad calorífica molar** de un gas es el calor necesario para elevar en $1\,\mathrm{K}$ la temperatura de un mol. Su valor depende del proceso y se utilizan dos capacidades caloríficas molares,
$$
c_V = \frac{1}{n}\,\frac{\delta Q}{dT}\ \text{ a volumen constante}, \qquad c_p = \frac{1}{n}\,\frac{\delta Q}{dT}\ \text{ a presión constante},
$$
medidas en $\mathrm{J/(mol\cdot K)}$. Para un gas ideal, las capacidades caloríficas molares son constantes y sus valores dependen de la estructura de las moléculas.

- Para un gas **monoatómico** (helio, argón) se tiene $c_V = \dfrac{3}{2}R$ y $c_p = \dfrac{5}{2}R$.
- Para un gas **diatómico** a temperatura ambiente (nitrógeno, oxígeno, aire) se tiene $c_V = \dfrac{5}{2}R$ y $c_p = \dfrac{7}{2}R$.

Por tanto, el cociente $\gamma = \dfrac{c_p}{c_V}$ vale $\dfrac{5}{3}$ para los gases monoatómicos y $\dfrac{7}{5} = 1{,}40$ para los diatómicos, y aparece en los procesos adiabáticos. En un proceso a volumen constante, $n$ moles absorben $Q = n\,c_V\,\Delta T$ y en uno a presión constante, $Q = n\,c_p\,\Delta T$.
:::

::::teorema{#variazione-energia-interna titolo="Variación de energía interna del gas ideal"}
En *todo* proceso en el que $n$ moles de gas ideal pasan de la temperatura $T_i$ a la temperatura $T_f$ se cumple
$$
\Delta U = n\,c_V\,(T_f - T_i) ,
$$
incluso cuando el volumen no es constante. La fórmula da $\Delta U$ en todos los procesos del gas ideal. Por ejemplo, para $2{,}0\,\mathrm{mol}$ de gas monoatómico que pasan de $300\,\mathrm{K}$ a $400\,\mathrm{K}$ se tiene $\Delta U = 2{,}0 \cdot \dfrac{3}{2} \cdot 8{,}314 \cdot 100\,\mathrm{J} \approx 2{,}5\,\mathrm{kJ}$, cualquiera que sea el proceso.

:::dimostrazione
Sean $A$ y $B$ los estados inicial y final, con temperaturas $T_i$ y $T_f$, y sea $C$ el estado con el mismo volumen que $A$ y temperatura $T_f$. A lo largo de la isócora $AC$ el trabajo es nulo, por lo que, según la primera ley, $\Delta U_{AC} = Q_{AC} = n\,c_V\,(T_f - T_i)$. Los estados $C$ y $B$ tienen la misma temperatura y la energía interna del gas ideal solo depende de $T$, por lo que $\Delta U_{CB} = 0$. Puesto que $U$ es una función de estado, $\Delta U_{AB} = \Delta U_{AC} + \Delta U_{CB} = n\,c_V\,(T_f - T_i)$, cualquiera que sea el proceso de $A$ a $B$.
:::
::::

::::teorema{#relazione-di-mayer titolo="Relación de Mayer"}
Para un gas ideal se cumple
$$
c_p - c_V = R .
$$
A presión constante, además de aumentar su energía interna, el gas realiza trabajo al expandirse, por lo que, para la misma variación de temperatura, absorbe más calor que a volumen constante. La relación permite obtener una capacidad calorífica molar a partir de la otra y da $\gamma = 1 + \dfrac{R}{c_V}$.

:::dimostrazione
Se eleva en $dT$ la temperatura del gas a presión constante. El calor absorbido es $\delta Q = n\,c_p\,dT$ y la expresión de la variación de energía interna del gas ideal da $dU = n\,c_V\,dT$. Al diferenciar la ecuación de estado a $p$ constante se obtiene $p\,dV = nR\,dT$, por lo que el trabajo es $\delta L = p\,dV = nR\,dT$. Al sustituir en la primera ley $dU = \delta Q - \delta L$ se tiene
$$
n\,c_V\,dT = n\,c_p\,dT - nR\,dT ,
$$
y al dividir por $n\,dT$ se obtiene $c_V = c_p - R$, que es lo que se quería demostrar.
:::
::::

## Procesos del gas ideal

:::teorema{#trasformazione-isocora titolo="Proceso isocórico"}
En un proceso a volumen constante de $n$ moles de gas ideal se cumple
$$
\frac{p}{T} = \text{constante}, \qquad L = 0, \qquad Q = \Delta U = n\,c_V\,\Delta T .
$$
El trabajo es nulo porque $dV = 0$ y la primera ley da $Q = \Delta U$. En el plano $(V, p)$, la isócora es un segmento vertical y todo el calor absorbido aumenta la energía interna. Un recipiente rígido con $1{,}0\,\mathrm{mol}$ de aire que se calienta $10\,\mathrm{K}$ absorbe $Q = \dfrac{5}{2} \cdot 8{,}314 \cdot 10\,\mathrm{J} \approx 208\,\mathrm{J}$.
:::

:::teorema{#trasformazione-isobara titolo="Proceso isobárico"}
En un proceso a presión constante de $n$ moles de gas ideal se cumple
$$
\frac{V}{T} = \text{constante}, \qquad L = p\,\Delta V = nR\,\Delta T, \qquad \Delta U = n\,c_V\,\Delta T, \qquad Q = n\,c_p\,\Delta T .
$$
El trabajo es la integral de una constante y, según la ecuación de estado, $p\,\Delta V = nR\,\Delta T$. En el plano $(V, p)$, la isóbara es un segmento horizontal. Para un gas diatómico, los tres términos guardan la proporción $L : \Delta U : Q = 2 : 5 : 7$, por lo que $\dfrac{2}{7}$ del calor absorbido se convierten en trabajo.
:::

::::teorema{#trasformazione-isoterma titolo="Proceso isotérmico"}
En un proceso cuasiestático a temperatura constante $T$ de $n$ moles de gas ideal, desde el volumen $V_i$ hasta el volumen $V_f$, se cumple
$$
pV = \text{constante}, \qquad \Delta U = 0, \qquad Q = L = nRT \ln\frac{V_f}{V_i} .
$$
En una expansión isotérmica, el gas absorbe calor y lo devuelve íntegramente en forma de trabajo. En una compresión, cede al entorno en forma de calor el trabajo recibido. Puesto que $p_i V_i = p_f V_f$, el cociente de los volúmenes se puede sustituir por $\dfrac{p_i}{p_f}$. Para $1{,}0\,\mathrm{mol}$ a $300\,\mathrm{K}$ cuyo volumen se duplica, $L = 8{,}314 \cdot 300 \cdot \ln 2\,\mathrm{J} \approx 1{,}73\,\mathrm{kJ}$.

:::dimostrazione
La temperatura no cambia y la energía interna del gas ideal solo depende de $T$, por lo que $\Delta U = 0$ y, según la primera ley, $Q = L$. A lo largo del proceso se cumple $p = \dfrac{nRT}{V}$ con $T$ constante, por lo que
$$
L = \int_{V_i}^{V_f} \frac{nRT}{V}\, dV = nRT \int_{V_i}^{V_f} \frac{dV}{V} = nRT \ln\frac{V_f}{V_i} .
$$
:::
::::

::::teorema{#trasformazione-adiabatica titolo="Proceso adiabático"}
En un proceso adiabático cuasiestático de $n$ moles de gas ideal se cumple
$$
pV^{\gamma} = \text{constante}, \qquad TV^{\gamma - 1} = \text{constante}, \qquad Q = 0 ,
$$
y el trabajo realizado por el gas desde el estado $(p_i, V_i, T_i)$ hasta el estado $(p_f, V_f, T_f)$ es
$$
L = -\Delta U = n\,c_V\,(T_i - T_f) = \frac{p_i V_i - p_f V_f}{\gamma - 1} .
$$
Puesto que $\gamma > 1$, en el plano $(V, p)$ la adiabática que pasa por un punto es más inclinada que la isoterma que pasa por ese mismo punto. En una expansión adiabática, el gas realiza trabajo y se enfría. En una compresión se calienta, como el aire en una bomba de bicicleta. Un gas diatómico comprimido adiabáticamente hasta la mitad de su volumen pasa de $300\,\mathrm{K}$ a $300 \cdot 2^{0{,}40}\,\mathrm{K} \approx 396\,\mathrm{K}$.

::grafico{f="4/x;2*(2/x)^1.4" punti="2,2,pieno,A" xmin=0 xmax=6 ymin=0 ymax=6 nomi="V,p" etichette="4.8,1.05,isoterma;4.4,0.3,adiabática" titolo="Isoterma $pV = \text{constante}$ y adiabática $pV^{\gamma} = \text{constante}$ con $\gamma = 1{,}4$ que pasan por el mismo estado $A$, en unidades arbitrarias. La adiabática es más inclinada"}

:::dimostrazione
El calor intercambiado es nulo, por lo que, según la primera ley, $dU = -p\,dV$. Además, por la expresión de la variación de energía interna del gas ideal, $dU = n\,c_V\,dT$. Al sustituir $p = \dfrac{nRT}{V}$ se obtiene
$$
n\,c_V\,dT = -\frac{nRT}{V}\,dV
\quad\Longrightarrow\quad
\frac{dT}{T} = -\frac{R}{c_V}\,\frac{dV}{V} = -(\gamma - 1)\,\frac{dV}{V} ,
$$
donde, por la relación de Mayer, $\dfrac{R}{c_V} = \dfrac{c_p - c_V}{c_V} = \gamma - 1$. Al integrar entre el estado inicial y un estado genérico del proceso se obtiene
$$
\ln\frac{T}{T_i} = -(\gamma - 1) \ln\frac{V}{V_i}
\quad\Longrightarrow\quad
T V^{\gamma - 1} = T_i V_i^{\gamma - 1} ,
$$
y al sustituir $T = \dfrac{pV}{nR}$ se obtiene $pV^{\gamma} = p_i V_i^{\gamma}$. Por último, $L = -\Delta U = n\,c_V\,(T_i - T_f)$. Puesto que $nT = \dfrac{pV}{R}$ y $\dfrac{c_V}{R} = \dfrac{1}{\gamma - 1}$, el trabajo es $\dfrac{p_i V_i - p_f V_f}{\gamma - 1}$.
:::
::::

:::osservazione{#confronto-trasformazioni titolo="Resumen de los procesos"}
Para $n$ moles de gas ideal, las magnitudes de los cuatro procesos se obtienen siempre a partir de $\Delta U = n\,c_V\,\Delta T$ y de la primera ley $Q = \Delta U + L$.

- En la isócora, $L = 0$ y $Q = n\,c_V\,\Delta T$.
- En la isóbara, $L = p\,\Delta V$ y $Q = n\,c_p\,\Delta T$.
- En la isoterma, $\Delta U = 0$ y $Q = L = nRT\ln\dfrac{V_f}{V_i}$.
- En la adiabática, $Q = 0$ y $L = -n\,c_V\,\Delta T$.

En los ejercicios, las variables que faltan en cada estado se deducen de la ecuación de estado, se calculan $\Delta U$ y $L$ y se obtiene $Q$ por diferencia. El signo de cada magnitud se ha de contrastar con el sentido físico del proceso.
:::

## Ciclos termodinámicos

:::definizione{#ciclo-termodinamico titolo="Ciclo termodinámico"}
Un **ciclo** es una sucesión de procesos al término de la cual el sistema vuelve al estado inicial. Puesto que $U$ es una función de estado, en un ciclo $\Delta U = 0$ y, según la primera ley,
$$
Q_{\text{tot}} = L_{\text{tot}} ,
$$
donde $Q_{\text{tot}}$ es la suma algebraica de los calores intercambiados en los distintos procesos y $L_{\text{tot}}$ la suma de los trabajos. El calor *absorbido* $Q_{\text{ass}}$ es la suma de los términos positivos y el calor *cedido* $Q_{\text{ced}}$ es el valor absoluto de la suma de los términos negativos, por lo que $L_{\text{tot}} = Q_{\text{ass}} - Q_{\text{ced}}$. Un ciclo en el que se realiza trabajo positivo transforma en trabajo parte del calor absorbido y es el modelo de una máquina térmica. Para el rendimiento y los límites de esta transformación se remite al tema de la segunda ley de la termodinámica.
:::

::::teorema{#lavoro-di-un-ciclo titolo="Trabajo de un ciclo"}
El trabajo total de un ciclo cuasiestático es, en valor absoluto, el área encerrada por la curva del ciclo en el plano $(V, p)$. Es positivo si el ciclo se recorre en sentido horario y negativo si se recorre en sentido antihorario.

El resultado permite calcular el trabajo de un ciclo sin sumar las distintas contribuciones. En el ciclo rectangular de la figura, formado por dos isóbaras y dos isócoras y recorrido en sentido horario, se realiza el trabajo $L = (p_2 - p_1)(V_2 - V_1)$.

::grafico{vettori="1,1,1,3;1,3,4,3;4,3,4,1;4,1,1,1" area="3;1;1;4" punti="1,1,pieno,A;1,3,pieno,B;4,3,pieno,C;4,1,pieno,D" segmenti="0,1,1,1;0,3,1,3;1,0,1,1;4,0,4,1" etichette="0.25,3.15,p₂;0.25,1.15,p₁;1.1,0.3,V₁;4.1,0.3,V₂" xmin=0 xmax=5 ymin=0 ymax=4 nomi="V,p" titolo="Ciclo $ABCDA$ recorrido en sentido horario, en unidades arbitrarias. El trabajo total es positivo e igual al área del rectángulo, $(p_2 - p_1)(V_2 - V_1)$"}

:::dimostrazione
Se considera un ciclo recorrido en sentido horario y se divide en el tramo superior, recorrido de izquierda a derecha con $dV > 0$, y el tramo inferior, recorrido de derecha a izquierda con $dV < 0$. El trabajo del tramo superior es el área bajo dicho tramo con signo positivo. El trabajo del tramo inferior es el área bajo dicho tramo con signo negativo. La suma es la diferencia entre las dos áreas, es decir, el área encerrada por el ciclo. En sentido antihorario, los dos tramos intercambian sus papeles, por lo que el trabajo cambia de signo.
:::
::::
