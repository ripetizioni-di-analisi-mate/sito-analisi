---
titolo: "Fuerzas y equilibrio"
sommario: "Reacciones de los vínculos, muelles, rozamiento, planos inclinados, cuerdas y momentos de las fuerzas."
---

## Fuerza normal y tensión

:::definizione{#vincoli titolo="Fuerzas ejercidas por los vínculos"}
Un **vínculo** es un elemento que impide que un cuerpo realice ciertos movimientos, como el suelo bajo una caja o una cuerda que sostiene una lámpara. La fuerza que el vínculo ejerce sobre el cuerpo se llama **reacción del vínculo**. Su valor no se conoce de antemano y se obtiene a partir de la segunda ley de Newton, $\vec F_R=m\vec a$ (la resultante de las fuerzas es igual a la masa por la aceleración), junto con la condición impuesta por el vínculo, por ejemplo, «el cuerpo permanece sobre el suelo».

Una superficie plana ejerce una **fuerza normal** $\vec N$, es decir, perpendicular a la superficie («normal» en geometría significa perpendicular). La letra $N$ en cursiva indica el módulo de esta fuerza, mientras que $\mathrm N$ en redonda representa el newton, la unidad de medida de las fuerzas. Si hay rozamiento, la superficie ejerce también una componente **tangencial**, es decir, paralela a la superficie. Una cuerda tensa ejerce una fuerza llamada **tensión** $\vec T$, que tiene la dirección de la cuerda y apunta hacia su otro extremo.

En un plano horizontal, si el cuerpo no tiene aceleración vertical y solo actúan el peso $mg$ hacia abajo y la normal hacia arriba, la suma de las componentes verticales es $N-mg=0$, por lo que $N=mg$. Si además una cuerda tira hacia arriba con una componente vertical $T_y>0$ (el subíndice $y$ indica la componente a lo largo del eje vertical), la misma suma pasa a ser $N+T_y-mg=0$. Por tanto, $N=mg-T_y$ y la normal disminuye. Si, en cambio, una mano empuja el cuerpo hacia abajo, su fuerza se suma al peso y la normal aumenta. En todos los casos, la normal se obtiene a partir de la suma de las componentes perpendiculares a la superficie y solo coincide con el peso en el primer caso.

Una superficie sin **adherencia**, es decir, sin pegamento ni ventosas, puede empujar el cuerpo, pero no tirar de él, por lo que su normal siempre cumple $N\geq0$. Si la suma de fuerzas da $N<0$, la hipótesis de que el cuerpo permanece en contacto con la superficie es falsa. En el momento de la **separación**, la normal se anula y el movimiento posterior se estudia únicamente con las fuerzas que siguen actuando.
:::

::grafico{assi=0 uguale=1 poligoni="-0.7,0 0.7,0 0.7,0.8 -0.7,0.8" segmenti="-2,0,2,0" vettori="0,0.4,0,-1.5,P;0,0.4,0,1.4,N;0,0.4,1.8,1.3,T" xmin=-2.2 xmax=2.2 ymin=-1.8 ymax=1.9 titolo="La componente vertical de la tracción interviene en el balance de fuerzas en la dirección normal"}

:::osservazione{#confine-equilibrio titolo="Elección de los límites del sistema antes de plantear las ecuaciones"}
El **sistema** es el conjunto de cuerpos que se decide estudiar y su contorno es la línea cerrada que lo separa del resto. Las fuerzas entre cuerpos situados dentro del contorno se llaman **internas** y las que ejercen cuerpos situados fuera de él se llaman **externas**. En el balance del sistema solo intervienen las fuerzas externas. En efecto, cada fuerza interna aparece junto a su opuesta (tercera ley de Newton) y las dos se anulan al sumarlas.

Supongamos que una caja de peso $50\,\mathrm N$ contiene una carga de peso $20\,\mathrm N$ apoyada en el fondo y que ambas están en reposo sobre un suelo horizontal. Para hallar la fuerza que ejerce el suelo se incluyen la caja y la carga dentro del mismo contorno (figura de la izquierda). Las fuerzas de contacto que la caja y la carga ejercen entre sí son internas. Quedan dos pesos hacia abajo y una reacción externa hacia arriba, por lo que la normal del suelo es $(50+20)\,\mathrm N=70\,\mathrm N$.

Para calcular la fuerza con la que la carga presiona el fondo, se separa la carga de la caja (figura de la derecha). Ahora el contorno pasa entre la carga y el fondo, por lo que la normal del fondo es una fuerza externa. Sobre la carga aislada, la normal del fondo equilibra su peso y, por tanto, vale $20\,\mathrm N$. Para saber *dónde* ejerce el suelo la resultante de las fuerzas de contacto también hay que conocer la posición de la carga. Esta pregunta requiere el modelo de **sólido rígido**, un cuerpo extenso que no se deforma y en el que importan los puntos de aplicación de las fuerzas (se estudia en el último apartado).
:::

::grafico{assi=0 uguale=1 linee="-3.25,0 3.25,0" poligoni="-2.55,0 -0.55,0 -0.55,0.6 -2.55,0.6;0.55,0 2.55,0 2.55,0.6 0.55,0.6;-1.98,0.6 -1.13,0.6 -1.13,1.24 -1.98,1.24;1.12,0.6 1.97,0.6 1.97,1.24 1.12,1.24" segmenti="-2.82,-0.15, -0.27,-0.15;-0.27,-0.15,-0.27,1.47;-0.27,1.47,-2.82,1.47;-2.82,1.47,-2.82,-0.15;0.97,0.53,2.12,0.53;2.12,0.53,2.12,1.39;2.12,1.39,0.97,1.39;0.97,1.39,0.97,0.53" etichette="-2.64,1.76,caja y carga;0.88,1.76,solo carga" xmin=-3.35 xmax=3.35 ymin=-0.4 ymax=2.17 titolo="A la izquierda, el contorno encierra el contacto interno. A la derecha, separa el sistema del fondo de la caja."}

## La fuerza elástica

:::teorema{#hooke titolo="Ley de Hooke"}
Un **muelle ideal** es un muelle de masa despreciable cuya fuerza solo depende de cuánto se deforma. Su **longitud natural** $\ell_0$ (letra «ele» en cursiva) es la longitud en reposo, cuando nadie tira de él ni lo comprime. Se representa por $x$ la variación de longitud respecto a $\ell_0$, con su signo. Se cumple $x>0$ si el muelle está estirado y $x<0$ si está comprimido. La componente de la fuerza que ejerce el muelle sobre el extremo móvil es
$$
F_e=-kx,\qquad k>0.
$$
El número $k$ es la **constante elástica** e indica cuántos newtons se necesitan por cada metro de deformación. Se mide en $\mathrm{N/m}$, porque el producto $kx$ debe ser una fuerza. El signo menos indica que la fuerza tiene sentido opuesto al de la deformación. Un muelle estirado tira del extremo hacia atrás ($F_e<0$) y un muelle comprimido lo empuja hacia fuera ($F_e>0$), de modo que en ambos casos la fuerza tiende a devolver el extremo a la posición correspondiente a la longitud natural. Por eso también se llama **fuerza recuperadora**.

La ley de Hooke es un modelo **lineal**, es decir, la fuerza es directamente proporcional a la deformación. Al duplicar $x$ se duplica la fuerza. Es válida en el **intervalo elástico** del muelle, el intervalo de deformaciones desde las que el muelle, al soltarlo, recupera su longitud natural. Para comprobarla se mide, para distintos valores de $x$, la fuerza externa que mantiene el muelle en reposo. Esta fuerza equilibra $F_e$, por lo que vale $+kx$. La gráfica de la fuerza aplicada en función del alargamiento es, por tanto, una recta que pasa por el origen con **pendiente** $+k$, donde la pendiente es el aumento de la fuerza dividido por el aumento de $x$. La gráfica de la fuerza del muelle en función de $x$ tiene la pendiente opuesta, $-k$.

Una masa $m$ que cuelga en reposo de un muelle vertical ideal recibe del muelle una fuerza hacia arriba de módulo $kx$ y de la Tierra el peso $mg$ hacia abajo. El reposo exige que $kx=mg$, por lo que el alargamiento es
$$
x=\frac{mg}{k}.
$$
Con $m=0{,}40\,\mathrm{kg}$, $g=10\,\mathrm{m/s^2}$ y $k=100\,\mathrm{N/m}$, el peso vale $0{,}40\cdot10\,\mathrm N=4\,\mathrm N$, de modo que $x=\dfrac{4}{100}\,\mathrm m=0{,}040\,\mathrm m$. Si se añade una masa de $0{,}20\,\mathrm{kg}$, el peso pasa a ser $6\,\mathrm N$ y el nuevo alargamiento es $\dfrac{6}{100}\,\mathrm m=0{,}060\,\mathrm m$. La diferencia de dos centímetros es $\dfrac{2\,\mathrm N}{100\,\mathrm{N/m}}$, por lo que depende únicamente del peso añadido mientras el muelle se mantenga en el tramo lineal.

Dos muelles están **en serie** si se colocan uno a continuación del otro. En este caso, cada uno transmite toda la fuerza y los alargamientos se suman. Están **en paralelo** si se colocan uno al lado del otro con los extremos unidos, de modo que tienen el mismo alargamiento y sus fuerzas se suman. Con dos muelles de $100\,\mathrm{N/m}$ y una fuerza de $10\,\mathrm N$, en serie el alargamiento total es $(0{,}10+0{,}10)\,\mathrm m=0{,}20\,\mathrm m$. En paralelo, cada uno soporta $5\,\mathrm N$ y el alargamiento es $0{,}05\,\mathrm m$. La **constante equivalente**, es decir, la fuerza dividida por el alargamiento total, vale por tanto $50\,\mathrm{N/m}$ en serie y $200\,\mathrm{N/m}$ en paralelo.
:::

::grafico{f="100*x" punti="0.04,4,pieno;0.06,6,pieno" xmin=0 xmax=0.08 ymin=0 ymax=8.5 nomi="x (m),F (N)" titolo="La gráfica de la fuerza aplicada da un valor de k igual a 100 N/m"}

:::esempio{#calibrazione-molla titolo="Cálculo de la constante elástica y de la longitud natural"}
Supongamos que medimos la longitud total $\ell$ del muelle sin conocer su longitud natural $\ell_0$. La deformación es entonces $\ell-\ell_0$ y la fuerza aplicada es $F=k(\ell-\ell_0)$. Para mantener el muelle estirado hasta $14\,\mathrm{cm}$ se necesita una tracción de $4\,\mathrm N$, mientras que para alcanzar $18\,\mathrm{cm}$ se necesita una tracción de $12\,\mathrm N$. Al restar la relación de la primera medida de la de la segunda, se elimina $\ell_0$.
$$
(12-4)\,\mathrm N=k(0{,}18\,\mathrm m-\ell_0)-k(0{,}14\,\mathrm m-\ell_0)=k\,(0{,}18-0{,}14)\,\mathrm m.
$$
Por tanto, la constante es la pendiente
$$
k=\frac{12-4}{0{,}18-0{,}14}\,\mathrm{N/m}=\frac{8}{0{,}04}\,\mathrm{N/m}=200\,\mathrm{N/m}.
$$
En la primera medida, la deformación es $\dfrac{4}{200}\,\mathrm m=0{,}02\,\mathrm m=2\,\mathrm{cm}$, por lo que $\ell_0=(14-2)\,\mathrm{cm}=12\,\mathrm{cm}$. En la gráfica de la fuerza en función de la longitud total, la recta corta al eje horizontal, donde $F=0$, justo en $12\,\mathrm{cm}$. Este punto se llama **punto de corte** con el eje horizontal.

Dividir la fuerza por la longitud total de una sola medida daría una pendiente incorrecta, porque $0{,}14\,\mathrm m$ es la longitud del muelle y no su deformación.
:::

::grafico{curve="t,2*(t-12),12,21" punti="12,0,pieno;14,4,pieno;18,12,pieno" xmin=10 xmax=22 ymin=0 ymax=19 nomi="ℓ (cm),F (N)" titolo="El corte con el eje horizontal da la longitud natural. Cada centímetro de alargamiento requiere 2 N más."}

## Rozamiento estático y cinético

:::teorema{#attrito titolo="Modelo del rozamiento por deslizamiento"}
El **rozamiento por deslizamiento** es la fuerza tangencial que ejerce una superficie sobre un cuerpo apoyado en ella que se desliza o tiende a deslizarse. Este modelo también se llama **modelo de Coulomb**.

El **rozamiento estático** $f_s$ se opone al deslizamiento que tenderían a producir las demás fuerzas. Su módulo adopta el valor necesario para mantener el reposo, desde cero hasta el máximo
$$
f_{s,\max}=\mu_sN.
$$
La letra $\mu$ se lee «mu». El **coeficiente de rozamiento estático** $\mu_s$ es un número adimensional, es decir, sin unidades de medida, que depende de los dos materiales en contacto. Para un cuerpo en reposo, primero se calcula qué rozamiento sería necesario para el equilibrio. Si el módulo requerido es como máximo $\mu_sN$, el contacto permite mantener el reposo. En el límite, llamado **umbral** de deslizamiento, se alcanza $f_s=\mu_sN$.

Con una normal de $50\,\mathrm N$ y $\mu_s=0{,}40$, el límite es $0{,}40\cdot50\,\mathrm N=20\,\mathrm N$. Una tracción horizontal de $12\,\mathrm N$ es menor que $20\,\mathrm N$, por lo que queda equilibrada por una fuerza de rozamiento estático de $12\,\mathrm N$ en sentido opuesto. Si se asignara siempre al cuerpo un rozamiento de $20\,\mathrm N$ se obtendría una resultante de $(12-20)\,\mathrm N=-8\,\mathrm N$, es decir, una aceleración en sentido opuesto al de la tracción, incompatible con el reposo inicial.

Cuando el cuerpo se desliza, actúa el **rozamiento cinético**, de módulo $f_d=\mu_dN$ y sentido opuesto al del deslizamiento respecto a la superficie. El número adimensional $\mu_d$ es el **coeficiente de rozamiento cinético**. En la gráfica, con la misma normal de $50\,\mathrm N$, el rozamiento estático sigue el valor de la tracción hasta $20\,\mathrm N$. Durante el deslizamiento, el rozamiento vale $15\,\mathrm N$, por lo que $\mu_d=\dfrac{15\,\mathrm N}{50\,\mathrm N}=0{,}30$. Si el cuerpo se frena hasta detenerse, a partir de ese instante vuelve a aplicarse el caso estático y se comprueba de nuevo el límite $\mu_sN$ antes de continuar el cálculo. Un paquete que se deposita en reposo sobre una **cinta** transportadora que se mueve hacia la derecha se desliza hacia la izquierda respecto a la cinta. Por eso el rozamiento sobre el paquete apunta hacia la derecha, en el sentido en que el paquete se mueve respecto al suelo.
:::

::grafico{curve="t,t,0,20;t,15,0,27" punti="12,12,pieno;20,20,pieno" xmin=0 xmax=27 ymin=0 ymax=22 nomi="F (N),f (N)" titolo="El rozamiento estático sigue el valor de la tracción hasta 20 N. Durante el deslizamiento, en este caso vale 15 N"}

:::esempio{#trazione-obliqua titolo="Cuando la tracción también modifica el límite del rozamiento estático"}
Una caja pesa $60\,\mathrm N$ y está apoyada en un plano horizontal con $\mu_s=0{,}40$. La fuerza $F$ tira hacia la derecha y hacia arriba y forma con la horizontal un ángulo $\alpha$ (letra «alfa») con $\cos\alpha=0{,}80$ y $\sin\alpha=0{,}60$. En el triángulo rectángulo cuya hipotenusa es $F$, la componente horizontal es el cateto adyacente a $\alpha$, es decir, $F\cos\alpha$, y la componente vertical es el cateto opuesto, es decir, $F\sin\alpha$. En reposo se cumplen las siguientes condiciones.
- En la dirección horizontal, el rozamiento equilibra $F\cos\alpha$, por lo que el rozamiento requerido es $F\cos\alpha$.
- En la dirección vertical, $N+F\sin\alpha-60\,\mathrm N=0$, por lo que $N=60\,\mathrm N-F\sin\alpha$ y el rozamiento disponible es $\mu_s(60\,\mathrm N-F\sin\alpha)$.

Al aumentar $F$, el rozamiento requerido aumenta y el disponible disminuye. En el umbral, los dos valores son iguales.
$$
\begin{aligned}
F\cos\alpha&=\mu_s(60\,\mathrm N-F\sin\alpha),\\
0{,}80\,F&=0{,}40\cdot60\,\mathrm N-0{,}40\cdot0{,}60\,F,\\
(0{,}80+0{,}24)\,F&=24\,\mathrm N,\\
F&=\frac{24}{1{,}04}\,\mathrm N\simeq23{,}1\,\mathrm N.
\end{aligned}
$$
En la segunda línea, $\mu_s$ multiplica a los dos términos. En la tercera, los términos que contienen $F$ se pasan al primer miembro. Para ese valor, la normal es $60\,\mathrm N-0{,}60\,F\simeq46{,}2\,\mathrm N$, todavía positiva.

Con una tracción horizontal del mismo módulo, la normal seguiría siendo igual al peso y el límite de reposo sería $0{,}40\cdot60\,\mathrm N=24\,\mathrm N$. Antes de sustituir $f_d=\mu_dN$ se determina si la caja ya está deslizándose o si el rozamiento requerido supera el límite de reposo.
:::

::grafico{f="0.8*x;24-0.24*x" punti="23.076923,18.461538,pieno,A" etichette="26.7,27,pedido;28.5,13.5,disponible" xmin=0 xmax=41 ymin=0 ymax=33 nomi="F (N),f (N)" titolo="En el punto A, la fuerza de rozamiento necesaria para el reposo alcanza el límite disponible."}

:::osservazione{#attriti-piu-contatti titolo="Reparto de la carga entre distintos contactos"}
Si los dos patines de un trineo se apoyan sobre materiales distintos, cada patín tiene su propia normal y su propio coeficiente. Con $N_A=30\,\mathrm N$, $N_B=50\,\mathrm N$, $\mu_{s,A}=0{,}30$ y $\mu_{s,B}=0{,}50$, los dos límites de rozamiento estático valen
$$
0{,}30\cdot30\,\mathrm N=9\,\mathrm N,\qquad 0{,}50\cdot50\,\mathrm N=25\,\mathrm N.
$$
La suma, $34\,\mathrm N$, es un límite superior del rozamiento total en la dirección en la que se intenta arrastrar el trineo.

Esta comprobación solo se refiere a la **traslación**, el movimiento en el que todas las partes del trineo se desplazan del mismo modo, sin girar. Las fuerzas de rozamiento sobre los dos patines actúan en puntos distintos y, por tanto, también producen momentos, es decir, tienden a hacer girar el trineo. El equilibrio puede exigir que los dos rozamientos tengan valores distintos de sus máximos. Por tanto, antes de considerar alcanzable el máximo total, hay que comprobar que también puedan anularse los momentos entre sí.
:::

## Plano inclinado

:::teorema{#piano-inclinato titolo="Descomposición del peso"}
Un **plano inclinado** es una superficie plana que forma un ángulo $\theta$ (letra «theta») con la horizontal. Se eligen un eje a lo largo del plano, positivo en el sentido de bajada, y un eje perpendicular al plano, positivo hacia fuera (eje **normal saliente**). El peso se descompone según estos dos ejes.
- La componente (o proyección) a lo largo del plano vale $P_\parallel=mg\sin\theta$ y apunta en el sentido de bajada.
- La componente perpendicular empuja el cuerpo hacia el interior del plano y tiene módulo $P_\perp=mg\cos\theta$.

El peso es la hipotenusa del triángulo rectángulo que forman las dos componentes. El ángulo entre el peso y la normal entrante es igual a $\theta$, porque el peso es perpendicular a la horizontal, la normal es perpendicular al plano y, al girar dos direcciones un mismo ángulo recto, el ángulo que forman se mantiene. Por tanto, la componente perpendicular, adyacente a $\theta$, contiene el coseno, y la componente a lo largo del plano, opuesta a $\theta$, contiene el seno.

Si no actúan otras fuerzas perpendiculares y el cuerpo permanece sobre el plano, la suma de las componentes perpendiculares es $N-mg\cos\theta=0$, por lo que $N=mg\cos\theta$. Sin rozamiento, la única fuerza a lo largo del plano es $mg\sin\theta$, por lo que $ma=mg\sin\theta$ y la aceleración en el sentido de bajada vale $g\sin\theta$, la misma para cualquier masa. Si el cuerpo baja con rozamiento cinético, el rozamiento $\mu_dN=\mu_dmg\cos\theta$ apunta en el sentido de subida, por lo que $ma=mg\sin\theta-\mu_dmg\cos\theta$. Al dividir por $m$ se obtiene
$$
a=g(\sin\theta-\mu_d\cos\theta).
$$
Si, por el contrario, el cuerpo sube, el rozamiento apunta hacia abajo a lo largo del plano y se suma a la componente del peso, de modo que, tomando como positivo el sentido de bajada, $a=g(\sin\theta+\mu_d\cos\theta)$.

Si el cuerpo parte del reposo, puede seguir en reposo si la componente del peso a lo largo del plano no supera el rozamiento estático máximo, es decir, si $mg\sin\theta\leq\mu_smg\cos\theta$. Para $0\leq\theta<90^\circ$, el producto $mg\cos\theta$ es positivo, por lo que al dividir por él se obtiene la condición equivalente $\tan\theta\leq\mu_s$, donde la **tangente** es $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$. Esta comprobación se realiza antes de usar la fórmula del rozamiento cinético. Si para un cuerpo que ya está bajando esta fórmula da un resultado negativo, la aceleración apunta en el sentido de subida y, por tanto, disminuye la **rapidez** de bajada (el módulo de la velocidad). Una vez detenido el cuerpo, el rozamiento cinético deja de actuar, por lo que se vuelve al balance estático, que permite determinar si el cuerpo sigue en reposo. El cuerpo no cambia de sentido automáticamente.
:::

:::esempio{#distacco-piano titolo="La proyección del peso y la normal son dos resultados distintos"}
Un trineo de peso $60\,\mathrm N$ baja por una rampa de $60^\circ$ sin perder el contacto con ella. Una fuerza auxiliar $F$ es perpendicular al plano y apunta hacia fuera. La componente normal del peso tiene módulo $60\cos60^\circ\,\mathrm N=60\cdot0{,}5\,\mathrm N=30\,\mathrm N$ y apunta hacia dentro. Mientras se cumpla la condición del vínculo, la aceleración perpendicular al plano es nula, por lo que la suma de las componentes perpendiculares es $N+F-30\,\mathrm N=0$ y
$$
N=30\,\mathrm N-F.
$$
Para $F=18\,\mathrm N$, la rampa todavía ejerce $(30-18)\,\mathrm N=12\,\mathrm N$. La separación se produce en el límite $F=30\,\mathrm N$, cuando la normal se anula. Para un valor mayor de $F$, la fórmula daría $N<0$, es decir, un empuje de la rampa hacia dentro, por lo que deja de cumplirse la hipótesis de contacto. La proyección del peso se mantiene en $30\,\mathrm N$ para cualquier valor de $F$, mientras que la normal cambia con $F$.

Mientras hay contacto, la fuerza auxiliar es perpendicular a la rampa y no tiene proyección a lo largo de ella. Si el plano es rugoso, $F$ modifica de todos modos la fuerza tangencial, porque cambia la normal y, por tanto, el rozamiento $\mu_dN$.
:::

::grafico{assi=0 uguale=1 linee="-1.0,-2.14705 1.49,2.16576" vettori="0,0,0,-2,P;0,0,-0.519615,0.3;0,0,-0.34641,0.2" segmenti="0,-2,-0.866025,-1.5;0,0,-0.866025,-1.5" punti="0,0,pieno" etichette="-.65,.39,F;-.30,.38,N" xmin=-1.76 xmax=1.72 ymin=-2.37 ymax=2.46 titolo="En la dirección normal, la suma de F y N equilibra la proyección del peso hacia dentro."}

## Equilibrio de una partícula

:::teorema{#equilibrio titolo="Resultante nula"}
Una **partícula** es un cuerpo cuyas dimensiones se desprecian y que se representa mediante un solo punto. La partícula está en **equilibrio de traslación** cuando la suma de las componentes de las fuerzas es nula en cada uno de los dos ejes.
$$
\sum F_x=0,\qquad \sum F_y=0.
$$
El símbolo $\sum$ (sigma mayúscula) indica la suma sobre todas las fuerzas. Por la segunda ley de Newton, estas condiciones implican que la aceleración es nula. Para que haya **equilibrio estático**, la partícula debe además estar inicialmente en reposo. Un **nudo** en el que se unen varias cuerdas ideales se trata como una partícula y cada cuerda tira del nudo en su propia dirección, hacia el exterior del nudo.

Un peso $P$ está sostenido por dos hilos simétricos con una inclinación $\theta$ por encima de la horizontal y la misma tensión $T$. La tensión de cada hilo tiene una componente horizontal $T\cos\theta$ y una componente vertical $T\sin\theta$. Por simetría, las componentes horizontales tienen sentidos opuestos y se anulan entre sí. En la dirección vertical, las dos componentes sostienen el peso, por lo que
$$
2T\sin\theta=P,\qquad T=\frac{P}{2\sin\theta}.
$$
Con $\theta=30^\circ$ se tiene $\sin30^\circ=\dfrac12$, por lo que $T=\dfrac{P}{2\cdot\frac12}=P$ y cada tensión es igual al peso total. Cuando los hilos son casi horizontales, el seno se aproxima a cero y, por tanto, se necesitan tensiones muy grandes para proporcionar el mismo apoyo vertical.

Con ángulos distintos, las tensiones son distintas y hay que resolver las dos ecuaciones. Los subíndices $L$ y $R$ indican el hilo izquierdo y el derecho. Para $\theta_L=30^\circ$ y $\theta_R=60^\circ$, las relaciones son
$$
\begin{aligned}
&\text{horizontal:}\quad T_L\cos30^\circ=T_R\cos60^\circ,\\
&\text{vertical:}\quad T_L\sin30^\circ+T_R\sin60^\circ=P.
\end{aligned}
$$
Como $\cos30^\circ=\dfrac{\sqrt3}{2}$ y $\cos60^\circ=\dfrac12$, la primera se convierte en $\dfrac{\sqrt3}{2}T_L=\dfrac12T_R$, por lo que $T_R=\sqrt3\,T_L$. Al sustituir en la segunda, con $\sin30^\circ=\dfrac12$ y $\sin60^\circ=\dfrac{\sqrt3}{2}$, se obtiene
$$
\frac12T_L+\sqrt3\,T_L\cdot\frac{\sqrt3}{2}=\frac12T_L+\frac32T_L=2T_L=P,
$$
por lo que $T_L=\dfrac P2$ y $T_R=\dfrac{\sqrt3}{2}P$. En este ejemplo, el hilo más próximo a la vertical soporta la tensión mayor.
:::

::grafico{assi=0 uguale=1 vettori="0,0,-0.8660,0.5,T_L;0,0,0.8660,1.5,T_R;0,0,0,-2,P" xmin=-1.7 xmax=1.7 ymin=-2.2 ymax=1.9 titolo="Las proyecciones horizontales tienen el mismo módulo aunque las tensiones sean distintas"}

:::esempio{#portata-funi titolo="¿Qué cuerda alcanza antes su límite?"}
Para el nudo con inclinaciones de $30^\circ$ a la izquierda y $60^\circ$ a la derecha, supongamos que las tensiones máximas admisibles son $32\,\mathrm N$ para la cuerda izquierda y $36\,\mathrm N$ para la derecha. Del balance se obtienen $T_L=\dfrac P2$ y $T_R=\dfrac{\sqrt3}{2}P$. Por tanto, cada límite da una condición para el peso.
$$
\begin{aligned}
\frac P2\leq32\,\mathrm N\quad&\Longrightarrow\quad P\leq64\,\mathrm N,\\
\frac{\sqrt3}{2}P\leq36\,\mathrm N\quad&\Longrightarrow\quad P\leq\frac{72}{\sqrt3}\,\mathrm N\simeq41{,}6\,\mathrm N.
\end{aligned}
$$
Para que el nudo se mantenga en equilibrio sin que ninguna de las dos cuerdas supere su límite, las dos condiciones deben cumplirse a la vez. Por tanto, el peso admisible es el menor de los dos máximos, $41{,}6\,\mathrm N$. En este ejemplo, la cuerda derecha, pese a tener el límite de tensión más alto, determina el peso admisible porque su tensión aumenta más deprisa con el peso.
:::

## Momento y equilibrio de los cuerpos extensos

:::definizione{#momento-equilibrio titolo="Brazo de una fuerza"}
Las fuerzas aplicadas a un cuerpo que puede girar en torno a un punto fijo, el **pivote**, pueden ponerlo en rotación. La **recta de acción** de una fuerza es la recta que contiene la flecha que la representa. El **brazo** $b$ es la distancia perpendicular desde el pivote hasta la recta de acción de la fuerza. En el plano, el **momento** de la fuerza respecto al pivote tiene módulo
$$
M=bF=rF|\sin\theta|,
$$
donde $r$ es la distancia del punto de aplicación al pivote y $\theta$ es el ángulo entre el vector de posición (el segmento dirigido desde el pivote hasta el punto de aplicación) y la fuerza. Las dos expresiones coinciden porque, en el triángulo rectángulo de hipotenusa $r$, el brazo es el cateto opuesto a $\theta$, es decir, $b=r|\sin\theta|$. El momento se mide en $\mathrm{N\cdot m}$ (newton metro). El momento también tiene un signo que indica el sentido de giro. A menudo se toma como positivo el sentido **antihorario**, opuesto al de las agujas del reloj.

Dos fuerzas iguales pueden tener momentos distintos respecto al mismo pivote, porque el momento depende de la recta de acción. Si la recta pasa por el pivote, el brazo es nulo y, por tanto, el momento también. Una fuerza de $20\,\mathrm N$ aplicada a $0{,}40\,\mathrm m$ del pivote con un ángulo de $30^\circ$ tiene un brazo $0{,}40\cdot\sin30^\circ\,\mathrm m=0{,}20\,\mathrm m$ y un momento de módulo $0{,}20\cdot20\,\mathrm{N\cdot m}=4\,\mathrm{N\cdot m}$. Si la fuerza fuera perpendicular al radio, el brazo sería $0{,}40\,\mathrm m$ y el momento sería el doble, $8\,\mathrm{N\cdot m}$.

Una viga es un cuerpo extenso que, además de trasladarse, puede girar. Para una viga libre en el plano, el equilibrio estático exige que se anulen tanto la resultante como el momento total, es decir, la suma de los momentos con su signo. Cuando el momento total es nulo, la viga está en **equilibrio de rotación**. Un **par de fuerzas** está formado por dos fuerzas de igual módulo y sentidos opuestos sobre rectas paralelas distintas. El par da una resultante nula, pero los dos momentos tienen el mismo signo y se suman.

Una **palanca** es una barra rígida que gira en torno a un pivote, llamado también **fulcro**. El pivote ejerce sobre la palanca una reacción, por lo general desconocida. Al calcular los momentos respecto al pivote, esta reacción tiene brazo nulo y no aparece en la ecuación de momentos. Después se utiliza el balance de fuerzas para calcular dicha reacción. Una **articulación** es un pivote fijo que permite girar a la viga unida a él. Su reacción tiene, en general, una componente horizontal y otra vertical. El peso de un cuerpo extenso actúa en su **centro de gravedad**, que en una barra **uniforme**, con la masa repartida por igual a lo largo de toda su longitud, es el punto medio. El peso de la palanca se puede despreciar cuando es muy pequeño frente a las demás fuerzas o, en la ecuación de momentos respecto al pivote, cuando su recta de acción pasa por el pivote. En este segundo caso, el peso sigue interviniendo en el balance de fuerzas y, por tanto, en la reacción del pivote.
:::

::grafico{assi=0 uguale=1 segmenti="0,0,4,0;0,0,1,-1.73205;1,-1.73205,4,0" vettori="4,0,5.73205,1,F" punti="0,0,pieno,O;1,-1.73205,pieno,H" xmin=-0.4 xmax=6.2 ymin=-2.1 ymax=1.5 titolo="El segmento OH es perpendicular a la recta de acción, por lo que representa el brazo"}

:::esempio{#momento-coordinate titolo="Cálculo del momento a partir de las componentes con signo"}
El **polo** es el punto respecto al que se calculan los momentos (en una palanca suele ser el pivote). Con el polo en el origen, los ejes orientados hacia la derecha y hacia arriba y el sentido antihorario positivo, una fuerza de componentes $(F_x;F_y)$ aplicada en el punto $(x;y)$ tiene un momento
$$
M_O=xF_y-yF_x.
$$
El primer producto es la contribución de la componente vertical, cuyo brazo horizontal es $x$. Para $x>0$ y $F_y>0$, el giro es antihorario y la contribución es positiva. El segundo producto procede de la componente horizontal, cuyo brazo es $y$. Una fuerza horizontal positiva aplicada por encima del polo tiende a producir un giro en sentido horario, de ahí el signo menos.

Para $\vec r=(0{,}20;0{,}10)\,\mathrm m$, posición del punto de aplicación, y $\vec F=(-4;6)\,\mathrm N$, las dos contribuciones son positivas.
$$
M_O=\bigl(0{,}20\cdot6-0{,}10\cdot(-4)\bigr)\,\mathrm{N\cdot m}=(1{,}2+0{,}4)\,\mathrm{N\cdot m}=+1{,}6\,\mathrm{N\cdot m}.
$$
Al cambiar el signo de una componente de la fuerza cambia el signo de la contribución correspondiente.
:::

:::esempio{#coppia-forze titolo="El momento de un par de fuerzas se conserva al cambiar de polo"}
Una fuerza de $10\,\mathrm N$ hacia abajo actúa en el punto $O$ de coordenada $x=0$ y una fuerza igual hacia arriba actúa en el punto $B$ situado en $x=0{,}60\,\mathrm m$. La resultante es $(-10+10)\,\mathrm N=0$.
- Si el polo está en $O$, la fuerza aplicada en $O$ tiene brazo nulo. Solo contribuye la fuerza aplicada en $B$, dirigida hacia arriba a la derecha del polo, y el momento es $+10\cdot0{,}60\,\mathrm{N\cdot m}=+6\,\mathrm{N\cdot m}$.
- Si el polo es el punto medio $C$, cada fuerza tiene un brazo de $0{,}30\,\mathrm m$. La fuerza en $O$ apunta hacia abajo a la izquierda de $C$ y la fuerza en $B$ apunta hacia arriba a la derecha de $C$, por lo que ambas producen un giro en sentido antihorario y cada una aporta $+10\cdot0{,}30\,\mathrm{N\cdot m}=+3\,\mathrm{N\cdot m}$. La suma sigue siendo $+6\,\mathrm{N\cdot m}$.

Al desplazar el polo una distancia $d$ hacia la derecha, la coordenada de cada punto respecto al nuevo polo pasa a ser $x-d$. Por tanto, cada momento $xF_y$ pasa a ser $(x-d)F_y=xF_y-dF_y$ y el momento total varía en $-d\sum F_y$. La variación es proporcional a la resultante y se anula cuando esta es nula. Si, en cambio, se mantiene solo una de las dos fuerzas, la resultante no es nula y al cambiar el polo cambia el momento.
:::

::grafico{assi=0 uguale=1 linee="-0.32,0 2.02,0" vettori="0,0,0,-0.9,F;1.8,0,1.8,0.9,F" punti="0,0,pieno;0.9,0,pieno;1.8,0,pieno" etichette="-.14,.24,O;.81,.27,C;1.68,-.27,B" xmin=-.55 xmax=2.34 ymin=-1.14 ymax=1.16 titolo="Los sentidos son opuestos. Respecto al polo C, ambas fuerzas producen un giro en sentido antihorario."}

:::esempio{#appoggi-limite titolo="Comprobación de que ambos apoyos pueden ejercer una reacción"}
Una tabla uniforme de longitud $3\,\mathrm m$ y peso $60\,\mathrm N$ se apoya en el punto A situado en $x=0$ y en el punto B situado en $x=2\,\mathrm m$. Un **apoyo simple** empuja la tabla hacia arriba, pero no la sujeta, como ocurre con la normal de una superficie. Dado que la tabla es uniforme, su peso actúa en el punto medio, situado en $x=1{,}5\,\mathrm m$. Se aplica un peso adicional $Q$ en $x=3\,\mathrm m$.

Se calculan los momentos respecto al primer apoyo porque la reacción $N_A$ tiene brazo nulo. Las distancias y las fuerzas se expresan en unidades del Sistema Internacional (SI), es decir, en metros y newtons. La fuerza $N_B$ hacia arriba en $2\,\mathrm m$ da $+2N_B$, el peso en $1{,}5\,\mathrm m$ da $-60\cdot1{,}5$ y $Q$ en $3\,\mathrm m$ da $-3Q$. El momento total es nulo, por lo que
$$
2N_B=60\cdot1{,}5+3Q,\qquad N_B=\frac{90+3Q}{2}.
$$
La suma de las componentes verticales da $N_A+N_B-60\,\mathrm N-Q=0$, es decir, $N_A=60\,\mathrm N+Q-N_B$.

| Carga en el extremo (N) | Reacción en A (N) | Reacción en B (N) |
| ---: | ---: | ---: |
| 0 | 15 | 45 |
| 20 | 5 | 75 |
| 30 | 0 | 90 |

La carga adicional alivia el apoyo A, es decir, hace que disminuya $N_A$, aunque el peso total aumente. El motivo es que $Q$ se encuentra más allá de B y tiende a hacer girar la tabla en torno a B, levantando el extremo situado en A. Para $Q>30\,\mathrm N$, las dos ecuaciones darían $N_A<0$, es decir, se necesitaría una fuerza hacia abajo que un apoyo simple no puede ejercer. Por tanto, se pierde el contacto en A y la tabla puede girar en torno a B.
:::

::grafico{assi=0 uguale=1 linee="-0.16,0 3.26,0" poligoni="-0.18,-.32 0,0 .18,-.32;1.82,-.32 2,0 2.18,-.32" vettori="0,0,0,.32,N_A;2,0,2,1.92,N_B;1.5,0,1.5,-1.92,P;3,0,3,-.32,Q" punti="0,0,pieno;1.5,0,pieno;2,0,pieno;3,0,pieno" etichette="-.13,-.53,A;1.88,-.53,B" xmin=-.58 xmax=3.56 ymin=-2.26 ymax=2.24 titolo="Para Q = 10 N, A ejerce 10 N y B, 60 N. El peso de la tabla se aplica en su centro."}
