---
titolo: Gravitación
sommario: La ley de gravitación universal, el campo y la energía potencial gravitatorios, la variación de g con la altura, las órbitas circulares de los satélites, la velocidad de escape y las leyes de Kepler deducidas de la dinámica.
---

## Ley de gravitación universal

:::teorema{#legge-di-gravitazione-universale titolo="Ley de gravitación universal"}
Dos partículas de masas $m_1$ y $m_2$, situadas a una distancia $r$, se atraen con fuerzas dirigidas a lo largo de la recta que las une, de módulo
$$
F = G\,\frac{m_1 m_2}{r^2} ,
$$
donde $G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}$ es la **constante de gravitación universal**. En forma vectorial, si $\hat{u}_r$ es el vector unitario que va de $m_1$ hacia $m_2$, la fuerza que $m_1$ ejerce sobre $m_2$ es
$$
\vec{F}_{12} = -\,G\,\frac{m_1 m_2}{r^2}\,\hat{u}_r ,
$$
y la fuerza que $m_2$ ejerce sobre $m_1$ es $\vec{F}_{21} = -\vec{F}_{12}$, de acuerdo con la tercera ley de Newton.

Es una ley experimental, formulada por Newton y comprobada en el laboratorio por Cavendish con la balanza de torsión, con la que se midió por primera vez el valor de $G$. Sirve para calcular la fuerza entre dos cuerpos cuando sus dimensiones son pequeñas en comparación con la distancia y, por superposición, la fuerza entre cuerpos extensos. Dos personas de $70\,\mathrm{kg}$ y $60\,\mathrm{kg}$ a $1{,}0\,\mathrm{m}$ de distancia se atraen con una fuerza de $6{,}67 \cdot 10^{-11} \cdot \dfrac{70 \cdot 60}{1{,}0^2}\,\mathrm{N} = 2{,}8 \cdot 10^{-7}\,\mathrm{N}$, menos de una milmillonésima parte del peso de cada una. La gravitación *solo* adquiere importancia cuando al menos una de las masas es de escala astronómica.
:::

:::osservazione{#accelerazione-della-luna titolo="Aceleración de la Luna"}
La dependencia respecto de $\dfrac{1}{r^2}$ se comprueba mediante el movimiento de la Luna. La Luna recorre alrededor de la Tierra una órbita casi circular de radio $d = 3{,}84 \cdot 10^8\,\mathrm{m}$ en $T = 27{,}3$ días, por lo que su aceleración centrípeta es
$$
a_L = \frac{4\pi^2 d}{T^2} = 2{,}72 \cdot 10^{-3}\,\mathrm{m/s^2} .
$$
La distancia entre la Tierra y la Luna es de unas $60$ veces el radio terrestre $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$. Si la atracción terrestre decrece como $\dfrac{1}{r^2}$, a la distancia de la Luna la aceleración de la gravedad vale $g_0 \left( \dfrac{R_T}{d} \right)^2 = 2{,}70 \cdot 10^{-3}\,\mathrm{m/s^2}$, donde $g_0 = 9{,}81\,\mathrm{m/s^2}$ es el valor en la superficie terrestre. Los dos valores difieren en aproximadamente un $1\%$, por lo que la misma fuerza que hace caer los cuerpos en la Tierra mantiene la Luna en órbita.
:::

:::teorema{#principio-di-sovrapposizione titolo="Principio de superposición"}
Si una partícula de masa $m$ interacciona con las partículas $m_1, \dots, m_n$, la fuerza gravitatoria total sobre $m$ es la suma vectorial de las fuerzas que ejercería cada masa por sí sola.
$$
\vec{F} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n .
$$
Es un hecho experimental que la presencia de las demás masas no modifica la fuerza ejercida por cada una. El principio permite calcular la fuerza debida a varios cuerpos y, subdividiendo un cuerpo extenso en partes pequeñas, la fuerza debida a un cuerpo extenso. Las fuerzas se suman como vectores, por lo que en un problema en el plano se suman por separado las componentes $F_x$ y $F_y$.

::grafico{vettori="0,0,1.94,0.485,F₁;0,0,0.6,1.8,F₂;0,0,2.54,2.29,F" segmenti="1.94,0.485,2.54,2.29;0.6,1.8,2.54,2.29" punti="0,0,pieno,m;4,1,pieno,m₁;1,3,pieno,m₂" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=3.4 uguale=1 titolo="La fuerza total sobre $m$ es la suma vectorial de las fuerzas $\vec{F}_1$ y $\vec{F}_2$, dirigidas hacia $m_1$ y hacia $m_2$"}

:::

:::esempio{titolo="Fuerzas que se anulan entre sí"}
Un cuerpo de masa $m = 1{,}0\,\mathrm{kg}$ se encuentra en el origen de un eje $x$. Una masa de $3{,}0\,\mathrm{kg}$ se encuentra en $x = 0{,}30\,\mathrm{m}$ y una de $12\,\mathrm{kg}$ en $x = -0{,}60\,\mathrm{m}$. Las dos fuerzas tienen módulos
$$
F_1 = G\,\frac{3{,}0 \cdot 1{,}0}{0{,}30^2}\,\mathrm{N} = 2{,}2 \cdot 10^{-9}\,\mathrm{N},
\qquad
F_2 = G\,\frac{12 \cdot 1{,}0}{0{,}60^2}\,\mathrm{N} = 2{,}2 \cdot 10^{-9}\,\mathrm{N},
$$
puesto que $\dfrac{3{,}0}{0{,}09} = \dfrac{12}{0{,}36}$, y sentidos opuestos, por lo que la fuerza total sobre el cuerpo es **nula**. La masa mayor, al estar al doble de distancia, ejerce la misma fuerza que la masa menor.
:::

## Campo gravitatorio

:::definizione{#campo-gravitazionale titolo="Campo gravitatorio"}
Sea $\vec{F}$ la fuerza gravitatoria que ejerce un sistema de masas sobre una partícula de masa $m$ situada en $P$. El **campo gravitatorio** del sistema en el punto $P$ es
$$
\vec{g}(P) = \frac{\vec{F}}{m} .
$$
El campo no depende de $m$ porque la fuerza es proporcional a $m$. Depende únicamente de las masas que lo generan y de la posición de $P$. Se mide en $\mathrm{N/kg}$, unidad que equivale a $\mathrm{m/s^2}$. Una vez conocido el campo, la fuerza sobre cualquier masa situada en $P$ es $\vec{F} = m\,\vec{g}(P)$ y, si es la única fuerza que actúa, la aceleración de la masa es precisamente $\vec{g}(P)$.
:::

:::osservazione{#campo-di-una-massa-puntiforme titolo="Campo de una masa puntual"}
Según la ley de gravitación, el campo generado por una masa puntual $M$ a una distancia $r$ es
$$
\vec{g} = -\,\frac{GM}{r^2}\,\hat{u}_r , \qquad g = \frac{GM}{r^2} ,
$$
donde $\hat{u}_r$ es el vector unitario que va de $M$ hacia el punto considerado. El campo se dirige hacia la masa que lo genera y su módulo se reduce a la cuarta parte cuando la distancia se duplica. Por el **principio de superposición**, el campo de varias masas es la suma vectorial de los campos de cada una de ellas, $\vec{g} = \vec{g}_1 + \dots + \vec{g}_n$.

::grafico{curve="0.4*cos(t),0.4*sin(t),0,6.29" vettori="1.478,0.612,0.554,0.230;0.612,1.478,0.230,0.554;-0.612,1.478,-0.230,0.554;-1.478,0.612,-0.554,0.230;-1.478,-0.612,-0.554,-0.230;-0.612,-1.478,-0.230,-0.554;0.612,-1.478,0.230,-0.554;1.478,-0.612,0.554,-0.230;2.956,1.225,2.725,1.129;1.225,2.956,1.129,2.725;-1.225,2.956,-1.129,2.725;-2.956,1.225,-2.725,1.129;-2.956,-1.225,-2.725,-1.129;-1.225,-2.956,-1.129,-2.725;1.225,-2.956,1.129,-2.725;2.956,-1.225,2.725,-1.129" etichette="0.35,0.4,M" xmin=-3.6 xmax=3.6 ymin=-3.6 ymax=3.6 uguale=1 titolo="El campo de una masa $M$ apunta hacia $M$. Al doble de distancia, el módulo es $\dfrac{1}{4}$, como indica la longitud de las flechas"}

:::

:::esempio{titolo="Punto de campo nulo entre la Tierra y la Luna"}
Con $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$, $M_L = 7{,}35 \cdot 10^{22}\,\mathrm{kg}$ y una distancia $d = 3{,}84 \cdot 10^8\,\mathrm{m}$ entre los centros, se busca el punto del segmento Tierra-Luna, a una distancia $x$ de la Tierra, en el que ambos campos tienen el mismo módulo. Puesto que los dos campos tienen sentidos opuestos, el campo total es nulo si
$$
\frac{G M_T}{x^2} = \frac{G M_L}{(d - x)^2}
\quad\Longleftrightarrow\quad
\frac{x}{d - x} = \sqrt{\frac{M_T}{M_L}} = 9{,}01 ,
$$
donde se ha extraído la raíz cuadrada de dos cantidades positivas. Se obtiene $x = \dfrac{9{,}01}{10{,}01}\,d = 3{,}46 \cdot 10^8\,\mathrm{m}$, es decir, el punto se encuentra aproximadamente al $90\%$ de la distancia, cerca de la Luna.
:::

## Energía potencial gravitatoria

:::richiamo{titolo="Fuerza conservativa y energía potencial"}
Una fuerza es conservativa si su trabajo entre dos puntos $A$ y $B$ depende únicamente de $A$ y de $B$. En ese caso existe una función $U$, la energía potencial, definida salvo una constante, tal que el trabajo es $L_{A \to B} = U(A) - U(B)$ (tema sobre trabajo y energía).
:::

:::richiamo{titolo="Integral de una potencia"}
Para $0 < a < b$ se cumple $\displaystyle\int_a^b \frac{dx}{x^2} = \frac{1}{a} - \frac{1}{b}$, porque $-\dfrac{1}{x}$ es una primitiva de $\dfrac{1}{x^2}$ (tema sobre integrales de Cálculo I).
:::

::::teorema{#energia-potenziale-gravitazionale titolo="Energía potencial gravitatoria"}
Sea $M$ una masa puntual situada en el origen y sea $m$ una partícula a una distancia $r$ de ella. La fuerza gravitatoria de $M$ sobre $m$ es conservativa y su energía potencial, que se toma igual a cero a una distancia infinita, es
$$
U(r) = -\,\frac{G M m}{r} .
$$
La energía potencial es negativa a cualquier distancia finita y crece hacia $0$ al aumentar $r$, por lo que para alejar $m$ es necesario aportar energía. La fórmula también es válida cuando $M$ es una esfera con simetría esférica, para los puntos exteriores a la esfera, siendo $r$ la distancia a su centro, como se deduce del teorema de la corteza esférica. Por ejemplo, para llevar un cuerpo de $1\,\mathrm{kg}$ desde la superficie terrestre hasta una distancia infinita se requiere un trabajo $\dfrac{G M_T m}{R_T} = 6{,}25 \cdot 10^7\,\mathrm{J}$.

:::dimostrazione
Se calcula el trabajo de la fuerza a lo largo de un camino cualquiera desde un punto $A$ a una distancia $r_A$ hasta un punto $B$ a una distancia $r_B$. Un desplazamiento infinitesimal $d\vec{s}$ se descompone en una parte en la dirección de $\hat{u}_r$, de longitud $dr$, y en una parte perpendicular a $\hat{u}_r$. La fuerza $\vec{F} = -\dfrac{GMm}{r^2}\,\hat{u}_r$ es radial, por lo que la parte perpendicular no contribuye y $\vec{F} \cdot d\vec{s} = -\dfrac{GMm}{r^2}\,dr$. Por tanto,
$$
L_{A \to B} = \int_{r_A}^{r_B} \left( -\frac{GMm}{r^2} \right) dr = G M m \left( \frac{1}{r_B} - \frac{1}{r_A} \right) .
$$
El trabajo solo depende de $r_A$ y $r_B$, por lo que la fuerza es **conservativa**. El resultado se escribe como $L_{A \to B} = U(r_A) - U(r_B)$ con $U(r) = -\dfrac{GMm}{r} + c$, y la elección $U(\infty) = 0$ impone $c = 0$.
:::
::::

:::definizione{#potenziale-gravitazionale titolo="Potencial gravitatorio"}
El **potencial gravitatorio** en un punto $P$ es la energía potencial por unidad de masa, $V(P) = \dfrac{U}{m}$. Para una masa puntual $M$ a una distancia $r$ vale
$$
V(r) = -\,\frac{GM}{r} ,
$$
y se mide en $\mathrm{J/kg}$. El potencial es una magnitud escalar, por lo que el potencial de varias masas es la suma de los potenciales de cada una, sin necesidad de calcular componentes. Por ejemplo, en el punto medio entre dos masas iguales $M$ situadas a una distancia $2a$ el campo es nulo, mientras que el potencial vale $-\dfrac{2GM}{a}$.
:::

:::osservazione{#energia-di-un-sistema-di-masse titolo="Energía potencial de un sistema de masas"}
Para un sistema de partículas, la energía potencial gravitatoria es la suma de las contribuciones de todos los pares, contando cada par una sola vez,
$$
U = -\sum_{i < j} \frac{G m_i m_j}{r_{ij}} ,
$$
donde $r_{ij}$ es la distancia entre $m_i$ y $m_j$. El número $-U$ es el trabajo necesario para separar todas las masas llevándolas a una distancia infinita unas de otras. Para tres masas iguales $m$ en los vértices de un triángulo equilátero de lado $\ell$ hay tres pares, por lo que $U = -\dfrac{3Gm^2}{\ell}$.
:::

:::osservazione{#forza-ed-energia-potenziale titolo="Fuerza y energía potencial"}
La componente radial de la fuerza se obtiene derivando la energía potencial.
$$
F_r = -\,\frac{dU}{dr} = -\,\frac{d}{dr}\left( -\frac{GMm}{r} \right) = -\,\frac{GMm}{r^2} .
$$
El signo negativo indica que la fuerza se dirige en el sentido de las $r$ decrecientes, es decir, hacia $M$. Del mismo modo, el campo se deduce del potencial mediante $g_r = -\dfrac{dV}{dr}$. La derivada se trata en el tema sobre derivadas de Cálculo I. Esta relación permite pasar del potencial, que es un escalar, a la fuerza.
:::

:::osservazione{#energia-potenziale-vicino-alla-superficie titolo="Energía potencial cerca de la superficie"}
Para un cuerpo que asciende desde la superficie terrestre, a una distancia $R_T$ del centro, hasta la altura $h$, la variación de energía potencial es
$$
\Delta U = G M_T m \left( \frac{1}{R_T} - \frac{1}{R_T + h} \right) = \frac{G M_T m\,h}{R_T (R_T + h)} .
$$
Si $h$ es pequeña en comparación con $R_T$, el denominador es aproximadamente $R_T^2$ y, puesto que $\dfrac{G M_T}{R_T^2} = g_0$, se obtiene $\Delta U \approx m g_0 h$, la energía potencial asociada al peso que se utiliza cerca del suelo. La aproximación sobreestima $\Delta U$ en un factor $1 + \dfrac{h}{R_T}$, por lo que el error es del $0{,}016\%$ para $h = 1\,\mathrm{km}$ y del $16\%$ para $h = 1000\,\mathrm{km}$.

::grafico{f="x>=1 ? -1/x : NaN;x-2" punti="1,-1,pieno" xmin=0 xmax=6 ymin=-1.3 ymax=1.2 nomi="r,U" etichette="4.2,-0.5,U = −GMm/r;2.75,0.45,recta tangente" titolo="$U(r)$ para $r \geq R$, con $R = 1$ y $\dfrac{GMm}{R} = 1$. La recta tangente en $r = R$ tiene pendiente $mg_0$ y corresponde a $U \approx mg_0 h$"}

:::

## Cuerpos con simetría esférica

::::teorema{#teorema-del-guscio-sferico titolo="Teorema de la corteza esférica"}
Sea una corteza esférica delgada de centro $O$, radio $R$ y masa $M$ distribuida uniformemente, y sea $P$ un punto a una distancia $r$ de $O$. Entonces
$$
V(r) =
\begin{cases}
-\,\dfrac{GM}{r} & \text{si } r > R \\[10pt]
-\,\dfrac{GM}{R} & \text{si } r < R
\end{cases}
\qquad
g(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r > R \\[10pt]
0 & \text{si } r < R
\end{cases}
$$
En el exterior, la corteza atrae como si toda la masa estuviera concentrada en el centro. En el interior, el campo es nulo. El teorema justifica el uso de la distancia al centro en la ley de gravitación cuando los cuerpos son esferas, como los planetas, aunque sus dimensiones no sean pequeñas en comparación con la distancia.

:::dimostrazione
Se subdivide la corteza en anillos delgados de eje $OP$. El anillo determinado por el ángulo $\theta$ entre $OP$ y el radio, de anchura angular $d\theta$, tiene área $2\pi R^2 \sin\theta\,d\theta$. La superficie de la corteza es $4\pi R^2$, por lo que la masa del anillo es $dM = \dfrac{M}{2} \sin\theta\,d\theta$. Todos los puntos del anillo están a la misma distancia $s$ de $P$ y, por el teorema del coseno,
$$
s^2 = R^2 + r^2 - 2Rr\cos\theta .
$$
El potencial es escalar, de modo que la contribución del anillo es $dV = -\dfrac{G\,dM}{s}$. Al diferenciar la relación anterior se tiene $2s\,ds = 2Rr\sin\theta\,d\theta$, por lo que $\sin\theta\,d\theta = \dfrac{s\,ds}{Rr}$ y
$$
dV = -\,\frac{GM}{2s} \cdot \frac{s\,ds}{Rr} = -\,\frac{GM}{2Rr}\,ds .
$$
Cuando $\theta$ varía de $0$ a $\pi$, la distancia $s$ varía de $|r - R|$ a $r + R$. Si $r > R$, el intervalo de integración tiene longitud $(r + R) - (r - R) = 2R$, por lo que $V = -\dfrac{GM}{2Rr} \cdot 2R = -\dfrac{GM}{r}$. Si $r < R$, el intervalo va de $R - r$ a $R + r$ y tiene longitud $2r$, por lo que $V = -\dfrac{GM}{2Rr} \cdot 2r = -\dfrac{GM}{R}$, constante. El campo es $g_r = -\dfrac{dV}{dr}$. En el exterior vale $-\dfrac{GM}{r^2}$, es decir, tiene módulo $\dfrac{GM}{r^2}$ y se dirige hacia $O$, mientras que en el interior el potencial es constante y el campo es nulo.
:::
::::

::::teorema{#campo-di-una-sfera-omogenea titolo="Campo de una esfera homogénea"}
Sea una esfera maciza de radio $R$ y masa $M$ con densidad uniforme, y sea $r$ la distancia al centro. El módulo del campo gravitatorio es
$$
g(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r \geq R \\[10pt]
\dfrac{GM}{R^3}\,r & \text{si } r \leq R
\end{cases}
$$
En el exterior, la esfera se comporta como una masa puntual situada en el centro. En el interior, el campo aumenta linealmente con $r$ y es nulo en el centro. El resultado exterior es válido para cualquier esfera cuya densidad dependa únicamente de la distancia al centro, por lo que se aplica con buena aproximación a la Tierra y a los planetas. Por ejemplo, en el modelo homogéneo, a medio camino entre la superficie y el centro de la Tierra el campo vale $\dfrac{g_0}{2} = 4{,}9\,\mathrm{m/s^2}$.

::grafico{f="min(x,1/x^2)" segmenti="1,0,1,1" punti="1,1,pieno" etichette="1.1,1.15,r = R" xmin=0 xmax=4 ymin=0 ymax=1.3 nomi="r,g" titolo="Módulo del campo de una esfera homogénea con $R = 1$ y $\dfrac{GM}{R^2} = 1$. Crece linealmente en el interior y decrece como $\dfrac{1}{r^2}$ en el exterior"}

:::dimostrazione
Se subdivide la esfera en cortezas concéntricas delgadas y se aplica a cada una el **teorema de la corteza esférica**. Si $r \geq R$, el punto es exterior a todas las cortezas y cada una atrae como una masa puntual situada en el centro. Al sumar, la esfera atrae como la masa $M$ situada en el centro. Si $r < R$, las cortezas de radio mayor que $r$ generan un campo nulo, mientras que las de radio menor que $r$ forman una esfera de radio $r$. Puesto que la densidad es uniforme, la masa de esta esfera es proporcional al volumen, es decir, $M(r) = M\,\dfrac{r^3}{R^3}$. Por tanto,
$$
g(r) = \frac{G M(r)}{r^2} = \frac{G M r^3}{R^3 r^2} = \frac{GM}{R^3}\,r .
$$
:::
::::

## Aceleración de la gravedad y altura

:::definizione{#accelerazione-di-gravita-alla-superficie titolo="Aceleración de la gravedad en la superficie"}
Para un planeta esférico de masa $M$ y radio $R$, la **aceleración de la gravedad en la superficie** es el módulo del campo en la superficie,
$$
g_0 = \frac{GM}{R^2} .
$$
Con $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$ y $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$ se obtiene $g_0 = 9{,}81\,\mathrm{m/s^2}$. El valor medido varía ligeramente con la latitud debido a la rotación y al achatamiento de la Tierra, efectos que aquí se desprecian. La relación $GM = g_0 R^2$ permite sustituir el producto $GM$ por magnitudes que se pueden medir en la superficie. En sentido inverso, permite obtener la masa de la Tierra a partir de $g_0$, $R_T$ y $G$, de modo que $M_T = \dfrac{g_0 R_T^2}{G} = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$.
:::

:::richiamo{titolo="Aproximación de primer orden"}
Para $|x|$ pequeño se cumple $(1 + x)^{\alpha} \approx 1 + \alpha x$, que es la fórmula de Taylor de primer orden de la función $(1 + x)^{\alpha}$ en $x = 0$ (tema sobre derivadas de Cálculo I).
:::

::::teorema{#variazione-di-g-con-la-quota titolo="Variación de g con la altura"}
Sea $g_0$ la aceleración de la gravedad en la superficie de un planeta esférico de radio $R$. A una altura $h$ sobre la superficie, la aceleración de la gravedad es
$$
g(h) = g_0\,\frac{R^2}{(R + h)^2} ,
$$
y, para $h$ pequeña en comparación con $R$, se cumple la aproximación
$$
g(h) \approx g_0 \left( 1 - \frac{2h}{R} \right) .
$$
La primera fórmula da el valor exacto a cualquier altura. La segunda muestra que cerca de la superficie $g$ disminuye aproximadamente un $0{,}03\%$ por cada kilómetro de altura, puesto que $\dfrac{2}{6370} \approx 3 \cdot 10^{-4}$. Para $h = 300\,\mathrm{km}$, la fórmula exacta da $g = 8{,}95\,\mathrm{m/s^2}$ y la aproximada da $8{,}89\,\mathrm{m/s^2}$. A la altura $h = R$, el campo es la cuarta parte del que hay en la superficie.

:::dimostrazione
A la altura $h$, la distancia al centro es $R + h$, por lo que, según la expresión del **campo de una esfera homogénea** en el exterior, $g(h) = \dfrac{GM}{(R + h)^2}$. Al sustituir $GM = g_0 R^2$ se obtiene la primera fórmula. Al escribir $\dfrac{R^2}{(R + h)^2} = \left( 1 + \dfrac{h}{R} \right)^{-2}$ y aplicar la aproximación de primer orden con $x = \dfrac{h}{R}$ y $\alpha = -2$, se obtiene la segunda.
:::
::::

:::osservazione{#variazione-di-g-con-la-profondita titolo="Variación de g con la profundidad"}
En el modelo de Tierra homogénea, a una profundidad $d$ bajo la superficie, la distancia al centro es $R_T - d$, por lo que, según la expresión del **campo de una esfera homogénea** en el interior,
$$
g(d) = \frac{G M_T}{R_T^3}\,(R_T - d) = g_0 \left( 1 - \frac{d}{R_T} \right) .
$$
Cerca de la superficie, $g$ disminuye con la profundidad a un ritmo igual a la mitad de aquel con el que disminuye con la altura. En la Tierra real, la densidad aumenta hacia el centro, por lo que esta fórmula describe la variación de forma cualitativa y se utiliza en los ejercicios en los que se supone explícitamente que la densidad es uniforme.
:::

## Órbitas circulares y satélites

:::richiamo{titolo="Movimiento circular uniforme"}
Un punto que recorre una circunferencia de radio $r$ con velocidad de módulo constante $v$ tiene una aceleración dirigida hacia el centro de módulo $a_c = \dfrac{v^2}{r}$, y el período es $T = \dfrac{2\pi r}{v}$ (tema sobre movimiento en el plano).
:::

::::teorema{#orbita-circolare titolo="Velocidad y período en una órbita circular"}
Un satélite de masa $m$ recorre una órbita circular de radio $r$ alrededor de un cuerpo esférico de masa $M \gg m$, cuyo centro se considera en reposo, y está sometido únicamente a la fuerza gravitatoria. Entonces el movimiento es uniforme y
$$
v = \sqrt{\frac{GM}{r}} , \qquad T = 2\pi\,\sqrt{\frac{r^3}{GM}} .
$$
La velocidad y el período solo dependen de la masa del cuerpo central y del radio de la órbita, por lo que los satélites de masas distintas en la misma órbita se mueven juntos. Además, la velocidad disminuye al aumentar $r$. Para una órbita rasante a la superficie terrestre, $r = R_T$, se tiene $v = \sqrt{g_0 R_T} = 7{,}91\,\mathrm{km/s}$ y $T = 5{,}06 \cdot 10^3\,\mathrm{s}$, unos $84$ minutos.

::grafico{curve="3*cos(t),3*sin(t),0,6.29;0.5*cos(t),0.5*sin(t),0,6.29" vettori="2.298,1.928,1.270,3.154,v;2.298,1.928,1.379,1.157,a" segmenti="0,0,2.298,1.928" punti="2.298,1.928,pieno,m" etichette="0.1,-0.85,M;1.25,0.5,r" xmin=-4 xmax=4 ymin=-3.8 ymax=3.8 uguale=1 titolo="En una órbita circular, la velocidad $\vec{v}$ es tangente a la órbita y la aceleración $\vec{a}$, debida a la gravedad, se dirige hacia el centro"}

:::dimostrazione
La única fuerza que actúa sobre el satélite es la atracción gravitatoria, dirigida hacia el centro de la órbita y de módulo constante $\dfrac{GMm}{r^2}$. Por la segunda ley de Newton, la aceleración se dirige hacia el centro y carece de componente tangencial, por lo que el módulo de la velocidad es constante y el movimiento es circular uniforme. La aceleración es entonces la centrípeta $\dfrac{v^2}{r}$ y la segunda ley da
$$
\frac{GMm}{r^2} = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
v = \sqrt{\frac{GM}{r}} .
$$
El período es el tiempo que se tarda en recorrer la circunferencia, $T = \dfrac{2\pi r}{v} = 2\pi r \sqrt{\dfrac{r}{GM}} = 2\pi \sqrt{\dfrac{r^3}{GM}}$.
:::
::::

:::osservazione{#satellite-geostazionario titolo="Satélite geoestacionario"}
Un satélite **geoestacionario** recorre una órbita circular en el plano ecuatorial, en el mismo sentido que la rotación terrestre, con un período igual al de rotación de la Tierra, el día sidéreo $T = 86\,164\,\mathrm{s}$. Por ello, permanece siempre sobre el mismo punto del ecuador. De la fórmula del período se obtiene
$$
r = \sqrt[3]{\frac{G M_T T^2}{4\pi^2}} = 4{,}21 \cdot 10^7\,\mathrm{m} ,
$$
es decir, unos $36\,000\,\mathrm{km}$ de altura. Las antenas orientadas hacia estos satélites permanecen fijas, y por este motivo se utilizan estos satélites en las telecomunicaciones.
:::

:::osservazione{#assenza-di-peso-in-orbita titolo="Ingravidez en órbita"}
A la altura de la Estación Espacial Internacional, unos $400\,\mathrm{km}$, la **variación de g con la altura** da $g = 8{,}69\,\mathrm{m/s^2}$, aproximadamente el $89\%$ del valor a nivel del suelo. Los astronautas flotan porque la estación y sus cuerpos tienen la misma aceleración $\vec{g}$. Se encuentran juntos en caída libre, por lo que el suelo no ejerce ninguna fuerza de reacción. Lo que se percibe como peso es la reacción del apoyo, por lo que en caída libre el peso aparente es nulo aunque esté presente la fuerza gravitatoria.
:::

::::teorema{#energia-di-un-satellite titolo="Energía de un satélite en órbita circular"}
Bajo las hipótesis utilizadas para calcular la **velocidad y el período en una órbita circular**, las energías cinética, potencial y mecánica del satélite son
$$
K = \frac{GMm}{2r}, \qquad U = -\,\frac{GMm}{r}, \qquad E = K + U = -\,\frac{GMm}{2r} .
$$
Por tanto, se cumple que $E = -K$ y $U = 2E$. La energía mecánica es negativa y aumenta, acercándose a $0$, al aumentar $r$, por lo que para llevar un satélite a una órbita más alta es necesario realizar el trabajo $E_2 - E_1 > 0$, aunque en la nueva órbita su energía cinética sea *menor*. Un satélite de $1000\,\mathrm{kg}$ en órbita circular a una distancia $2R_T$ del centro de la Tierra tiene $E = -\dfrac{G M_T \cdot 1000}{4R_T} = -1{,}56 \cdot 10^{10}\,\mathrm{J}$.

:::dimostrazione
De la velocidad orbital $v^2 = \dfrac{GM}{r}$ se deduce $K = \dfrac{1}{2} m v^2 = \dfrac{GMm}{2r}$. La energía potencial viene dada por la expresión de la **energía potencial gravitatoria**, $U = -\dfrac{GMm}{r}$. Al sumar se tiene $E = \dfrac{GMm}{2r} - \dfrac{GMm}{r} = -\dfrac{GMm}{2r}$, que es el opuesto de $K$.
:::
::::

## Velocidad de escape y movimientos no ligados

:::richiamo{titolo="Conservación de la energía mecánica"}
Si solo realizan trabajo sobre el sistema fuerzas conservativas, la energía mecánica $E = K + U$ permanece constante durante el movimiento (tema sobre trabajo y energía).
:::

::::teorema{#velocita-di-fuga titolo="Velocidad de escape"}
Se lanza un cuerpo hacia el exterior desde la superficie de un planeta esférico de masa $M$ y radio $R$, sin atmósfera, y se desprecian la rotación del planeta y la atracción de los demás cuerpos. El cuerpo se aleja indefinidamente, sea cual sea la dirección de lanzamiento, si y solo si la velocidad inicial $v_0$ satisface $v_0 \geq v_f$, donde
$$
v_f = \sqrt{\frac{2GM}{R}} = \sqrt{2 g_0 R}
$$
es la **velocidad de escape**. Para la Tierra, $v_f = 11{,}2\,\mathrm{km/s}$, y para la Luna, $2{,}37\,\mathrm{km/s}$. La velocidad de escape no depende de la masa del cuerpo lanzado y, a igual distancia del centro, es $\sqrt{2}$ veces la velocidad de la órbita circular, puesto que $\sqrt{\dfrac{2GM}{r}} = \sqrt{2}\,\sqrt{\dfrac{GM}{r}}$.

:::dimostrazione
La única fuerza es la gravedad, que es conservativa, por lo que la energía mecánica se conserva.
$$
E = \frac{1}{2} m v^2 - \frac{GMm}{r} = \frac{1}{2} m v_0^2 - \frac{GMm}{R} .
$$
Si $E < 0$, puesto que $K \geq 0$, se tiene $\dfrac{GMm}{r} = K - E \geq |E|$, es decir, $r \leq \dfrac{GMm}{|E|}$, y el cuerpo no supera esta distancia. Si $E \geq 0$, para todo $r$ se cumple $\dfrac{1}{2} m v^2 = E + \dfrac{GMm}{r} > 0$, por lo que la velocidad nunca se anula y la energía no impone ningún límite a la distancia. En el lanzamiento vertical, el cuerpo siempre asciende y $r$ crece sin límite, mientras que para las demás direcciones la conclusión se deduce de la forma de las trayectorias descrita en los movimientos ligados y no ligados. Por tanto, el cuerpo escapa si y solo si $E \geq 0$, es decir, $\dfrac{1}{2} m v_0^2 \geq \dfrac{GMm}{R}$, lo que equivale a $v_0 \geq \sqrt{\dfrac{2GM}{R}}$. Con $GM = g_0 R^2$ se obtiene la segunda expresión.
:::
::::

:::definizione{#moti-legati-e-non-legati titolo="Movimientos ligados y no ligados"}
El movimiento de un cuerpo en el campo de una masa $M$ es **ligado** si la energía mecánica $E = \dfrac{1}{2} m v^2 - \dfrac{GMm}{r}$ es negativa y **no ligado** si $E \geq 0$. En un movimiento ligado, la distancia al centro no supera
$$
r_{\max} = \frac{GMm}{|E|} ,
$$
el valor para el que $U(r) = E$ y la energía cinética se anula. En un movimiento no ligado, el cuerpo llega a una distancia infinita con energía cinética $E$ y, por tanto, con velocidad $v_{\infty} = \sqrt{\dfrac{2E}{m}}$. Se demuestra además que las trayectorias son cónicas con un foco en el centro de $M$. Son elipses (o circunferencias) para $E < 0$, parábolas para $E = 0$ y ramas de hipérbola para $E > 0$. La demostración queda fuera del programa.

::grafico{f="x>=1 ? -1/x : NaN" segmenti="1,-0.5,2,-0.5;2,-0.5,2,0;1,0.3,6,0.3" punti="2,-0.5,pieno,r max" etichette="3.3,-0.5,E < 0 : movimiento ligado;3.3,0.45,E > 0 : movimiento no ligado;4.3,-0.13,U(r)" xmin=0 xmax=6 ymin=-1.2 ymax=0.8 nomi="r,U" titolo="Con $E < 0$, el cuerpo permanece en la región donde $U(r) \leq E$, es decir, hasta $r_{\max}$. Con $E > 0$, la condición $U(r) \leq E$ se cumple a cualquier distancia"}

:::

:::esempio{titolo="Altura máxima de un lanzamiento vertical"}
Se lanza un cuerpo verticalmente desde la superficie terrestre con $v_0 = 4{,}0\,\mathrm{km/s}$, inferior a la velocidad de escape, despreciando la atmósfera. En el punto más alto, la velocidad es nula, por lo que la conservación de la energía da
$$
\frac{1}{2} v_0^2 - \frac{G M_T}{R_T} = -\,\frac{G M_T}{r_{\max}}
\quad\Longrightarrow\quad
\frac{1}{r_{\max}} = \frac{1}{R_T} - \frac{v_0^2}{2 G M_T} ,
$$
de donde se obtiene $r_{\max} = 7{,}30 \cdot 10^6\,\mathrm{m}$ y una altura máxima de $9{,}3 \cdot 10^5\,\mathrm{m}$. La fórmula del movimiento uniformemente acelerado, $\dfrac{v_0^2}{2g_0} = 8{,}2 \cdot 10^5\,\mathrm{m}$, subestima la altura porque no tiene en cuenta la disminución de $g$ al ascender.
:::

## Leyes de Kepler

:::teorema{#leggi-di-keplero titolo="Leyes de Kepler"}
El movimiento de los planetas alrededor del Sol satisface tres leyes.

- Según la primera ley, cada planeta describe una elipse y el Sol ocupa uno de sus dos focos.
- Según la segunda ley, el segmento que une el Sol con el planeta barre áreas iguales en tiempos iguales.
- Según la tercera ley, el cuadrado del período de revolución es proporcional al cubo del semieje mayor $a$ de la órbita, $\dfrac{T^2}{a^3} = k$, con la misma constante $k$ para todos los planetas.

Son leyes experimentales, deducidas por Kepler de las observaciones de Tycho Brahe y publicadas entre $1609$ y $1619$. Newton las dedujo de la ley de gravitación y de los principios de la dinámica. La segunda se obtiene a partir de la conservación del momento angular y la tercera, en el caso de las órbitas circulares, a partir de la fórmula del período en una órbita circular. Las mismas leyes son válidas para las lunas que giran en torno a un planeta y para los satélites artificiales, con el planeta en lugar del Sol y una constante $k$ distinta.

::grafico{curve="4*cos(t),3*sin(t),0,6.29" area="0.926*(x-2.646);-0.926*(x-2.646);2.646;3.757|3*sqrt(1-(x/4)^2);-3*sqrt(1-(x/4)^2);3.757;4|0.03346*(2.646-x);-0.03346*(2.646-x);-3.989;2.646|3*sqrt(1-(x/4)^2);-3*sqrt(1-(x/4)^2);-4;-3.989" punti="2.646,0,pieno,S;-2.646,0,vuoto" etichette="3.6,1.6,perielio;-5,1.0,afelio" xmin=-5 xmax=5 ymin=-3.6 ymax=3.6 uguale=1 titolo="Las dos regiones coloreadas tienen la misma área y se barren en el mismo tiempo. Cerca del perihelio el planeta se mueve más deprisa que cerca del afelio"}

:::

:::richiamo{titolo="Producto vectorial"}
Para dos vectores $\vec{u}$ y $\vec{v}$ que forman un ángulo $\theta$ se cumple $|\vec{u} \times \vec{v}| = |\vec{u}|\,|\vec{v}|\sin\theta$, que es el área del paralelogramo de lados $\vec{u}$ y $\vec{v}$. Si $\vec{u}$ y $\vec{v}$ son paralelos, $\vec{u} \times \vec{v} = \vec{0}$. La derivada de un producto vectorial se calcula mediante la regla del producto, manteniendo el orden de los factores (tema sobre vectores de Álgebra lineal).
:::

::::teorema{#seconda-legge-di-keplero titolo="Segunda ley de Kepler"}
Sea $m$ una partícula sometida únicamente a la fuerza gravitatoria de una masa $M$ en reposo en el origen. Entonces el **momento angular** $\vec{L} = \vec{r} \times m\vec{v}$ respecto del origen es constante, el movimiento tiene lugar en el plano que pasa por el origen y es perpendicular a $\vec{L}$, y el área $A$ barrida por el radio vector satisface
$$
\frac{dA}{dt} = \frac{|\vec{L}|}{2m} = \text{constante} .
$$
La magnitud $\dfrac{dA}{dt}$ es la **velocidad areolar**. En los puntos de la órbita en los que la velocidad es perpendicular al radio vector, el perihelio y el afelio, se tiene $|\vec{L}| = m r v$, por lo que
$$
r_p v_p = r_a v_a ,
$$
y el planeta se mueve más deprisa donde está más cerca del Sol. Las distancias de la Tierra al Sol en el perihelio y el afelio son $1{,}471 \cdot 10^{11}\,\mathrm{m}$ y $1{,}521 \cdot 10^{11}\,\mathrm{m}$, respectivamente, por lo que en el perihelio se mueve un $3{,}4\%$ más deprisa que en el afelio.

:::dimostrazione
Al derivar el producto vectorial mediante la regla del producto se obtiene
$$
\frac{d\vec{L}}{dt} = \frac{d\vec{r}}{dt} \times m\vec{v} + \vec{r} \times m\frac{d\vec{v}}{dt} = \vec{v} \times m\vec{v} + \vec{r} \times \vec{F} .
$$
El primer término es nulo porque $\vec{v}$ y $m\vec{v}$ son paralelos. El segundo es nulo porque la fuerza gravitatoria está dirigida a lo largo de $\vec{r}$. Por tanto, $\vec{L}$ es constante. Puesto que $\vec{L}$ es perpendicular tanto a $\vec{r}$ como a $\vec{v}$, la posición permanece en el plano que pasa por el origen y es perpendicular a $\vec{L}$. En el tiempo $dt$, el radio vector pasa de $\vec{r}$ a $\vec{r} + \vec{v}\,dt$ y barre el triángulo de lados $\vec{r}$ y $\vec{v}\,dt$, cuya área es la mitad de la del paralelogramo correspondiente.
$$
dA = \frac{1}{2}\,|\vec{r} \times \vec{v}\,dt| = \frac{|\vec{L}|}{2m}\,dt .
$$
Al dividir por $dt$ se obtiene la tesis.
:::
::::

::::teorema{#terza-legge-di-keplero titolo="Tercera ley de Kepler para órbitas circulares"}
Para los cuerpos en órbita circular alrededor de la misma masa central $M$, bajo las hipótesis utilizadas para calcular la **velocidad y el período en una órbita circular**, se cumple
$$
\frac{T^2}{r^3} = \frac{4\pi^2}{GM} ,
$$
con la misma constante para todos los cuerpos. Para dos órbitas en torno al mismo cuerpo se tiene, por tanto, $\dfrac{T_1^2}{T_2^2} = \dfrac{r_1^3}{r_2^3}$, y para las órbitas elípticas la relación es válida con el semieje mayor $a$ en lugar de $r$. La ley permite medir la masa del cuerpo central a partir del movimiento de uno de sus satélites. De la órbita de la Tierra, con $r = 1{,}50 \cdot 10^{11}\,\mathrm{m}$ y $T = 3{,}156 \cdot 10^7\,\mathrm{s}$, se deduce $M_S = \dfrac{4\pi^2 r^3}{G T^2} = 2{,}0 \cdot 10^{30}\,\mathrm{kg}$.

::grafico{f="x" punti="0.058,0.058,pieno;0.378,0.378,pieno,Venus;1,1,pieno,Tierra;3.54,3.538,pieno,Marte" etichette="0.25,0.0,Mercurio" xmin=0 xmax=4 ymin=0 ymax=4 uguale=1 nomi="a³,T²" titolo="Con $a$ en unidades astronómicas y $T$ en años, los cuatro planetas interiores se sitúan en la recta $T^2 = a^3$"}

:::dimostrazione
A partir de la fórmula del período en una órbita circular, $T = 2\pi \sqrt{\dfrac{r^3}{GM}}$, al elevar al cuadrado se obtiene $T^2 = \dfrac{4\pi^2}{GM}\,r^3$. Al dividir por $r^3$ se obtiene la tesis. La constante $\dfrac{4\pi^2}{GM}$ depende únicamente de la masa central. La relación entre dos órbitas se obtiene dividiendo miembro a miembro las relaciones $T_1^2 = \dfrac{4\pi^2}{GM}\,r_1^3$ y $T_2^2 = \dfrac{4\pi^2}{GM}\,r_2^3$.
:::
::::
