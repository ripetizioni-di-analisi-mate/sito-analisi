---
titolo: Integrales dobles y triples
sommario: Cómo se integra una función de dos o tres variables, cómo se reduce una integral múltiple a integrales simples, cómo simplifican el dominio los cambios de variable y cómo se calculan áreas, volúmenes, masas y centros de masas.
---

## La integral doble sobre rectángulos

:::definizione{#integrale-doppio titolo="Integral doble sobre un rectángulo"}
Sea $R = [a, b] \times [c, d]$ un rectángulo y sea $f : R \to \mathbb{R}$ una función acotada. Se divide $R$ en subrectángulos $R_{ij}$ mediante una malla de puntos, se elige un punto $(\xi_{ij}, \eta_{ij})$ en cada $R_{ij}$ y se forma la **suma de Riemann**
$$
S = \sum_{i,j} f(\xi_{ij}, \eta_{ij}) \, \operatorname{Area}(R_{ij}) .
$$
Si, al tender a $0$ las dimensiones de los subrectángulos, las sumas tienden a un mismo número para *cualquier* elección de los puntos, $f$ es **integrable** en $R$ y ese número es la **integral doble**
$$
\iint_R f(x, y)\, dx\, dy .
$$
Toda función continua en $R$ es integrable y la integrabilidad se conserva si $f$ es continua salvo en un número finito de curvas regulares. Para $f \geq 0$ la integral es el volumen del sólido comprendido entre el rectángulo $R$ y la gráfica de $f$, del mismo modo que en una variable la integral de una función positiva es el área bajo la gráfica.

::grafico{xmin=-0.3 xmax=5.4 ymin=-0.4 ymax=3.2 area="2;1.5;3.25;4" segmenti="1,0.5,1,2.5;1.75,0.5,1.75,2.5;2.5,0.5,2.5,2.5;3.25,0.5,3.25,2.5;4,0.5,4,2.5;1,0.5,4,0.5;1,1,4,1;1,1.5,4,1.5;1,2,4,2;1,2.5,4,2.5" punti="3.6,1.75" etichette="4.12,1.68,(ξᵢⱼ, ηᵢⱼ)" titolo="Una partición del rectángulo $R$ en subrectángulos. En el subrectángulo $R_{ij}$ coloreado se elige un punto $(\xi_{ij}, \eta_{ij})$"}

:::

:::teorema{#teorema-di-fubini titolo="Teorema de reducción (Fubini) en rectángulos"}
Si $f$ es continua en $R = [a, b] \times [c, d]$, entonces
$$
\iint_R f(x, y)\, dx\, dy
= \int_a^b \left( \int_c^d f(x, y)\, dy \right) dx
= \int_c^d \left( \int_a^b f(x, y)\, dx \right) dy .
$$
El teorema reduce la integral doble a **dos integrales simples sucesivas**. En la integral interior se fija una variable y se integra respecto de la otra. A continuación se integra a su vez el resultado, que es una función de una sola variable. La demostración se obtiene agrupando las sumas de Riemann por columnas o por filas y se remite a los textos de referencia. Los dos órdenes de integración dan el **mismo valor**, por lo que se elige el orden en el que los cálculos son más sencillos.
:::

:::esempio{titolo="Reducción en un rectángulo"}
$$
\begin{aligned}
\iint_{[0,1] \times [0,2]} x y^2 \, dx\, dy
&= \int_0^1 \left( \int_0^2 x y^2 \, dy \right) dx
= \int_0^1 x \cdot \frac{8}{3} \, dx \\[6pt]
&= \frac{8}{3} \cdot \frac{1}{2} = \frac{4}{3}
\end{aligned}
$$
En la integral interior $x$ es una **constante**, por lo que sale del signo de integral y queda $\displaystyle\int_0^2 y^2\, dy = \dfrac{8}{3}$.
:::

:::teorema{#variabili-separate titolo="Funciones de variables separadas"}
Si $f(x, y) = g(x)\, h(y)$ con $g$ continua en $[a, b]$ y $h$ continua en $[c, d]$, entonces
$$
\iint_{[a,b] \times [c,d]} g(x)\, h(y)\, dx\, dy
= \left( \int_a^b g(x)\, dx \right) \left( \int_c^d h(y)\, dy \right) .
$$
Se deduce del **teorema de Fubini**, puesto que en la integral interior el factor que no depende de la variable de integración sale del signo de integral. El resultado es válido *solo* en rectángulos. En un dominio genérico, los límites de la integral interior dependen de la otra variable y la factorización no es posible.
:::

## Dominios normales y fórmulas de reducción

:::definizione{#dominio-normale titolo="Dominio normal"}
Un conjunto $D \subseteq \mathbb{R}^2$ es un **dominio normal** respecto del eje $x$ si existen dos funciones continuas $g_1, g_2 : [a, b] \to \mathbb{R}$ con $g_1 \leq g_2$ tales que
$$
D = \left\{ (x, y) :
\begin{cases}
a \leq x \leq b \\
g_1(x) \leq y \leq g_2(x)
\end{cases}
\right\} .
$$
El dominio es normal respecto del eje $y$ si se describe del mismo modo intercambiando los papeles de las variables, es decir, $c \leq y \leq d$ y $h_1(y) \leq x \leq h_2(y)$. Un dominio normal respecto de $x$ se recorre mediante segmentos verticales que entran por la gráfica de $g_1$ y salen por la gráfica de $g_2$. Esta descripción proporciona directamente los **límites de integración**. El disco y el triángulo son normales respecto de ambos ejes. Muchas regiones que no son normales se descomponen en una unión de dominios normales.

::grafico{xmin=-0.4 xmax=4.8 ymin=-0.6 ymax=3.6 area="2.6+0.5*sin(x);0.4+0.15*(x-2.5)^2;0.8;4" curve="t,0.4+0.15*(t-2.5)^2,0.8,4;2.2,t,0.4135,3.0043;t,2.6+0.5*sin(t),0.8,4" segmenti="0.8,0,0.8,2.959;4,0,4,2.222" etichette="0.75,-0.45,a;3.95,-0.45,b;2.9,0.75,y = g₁(x);2.9,3.05,y = g₂(x)" titolo="Dominio normal respecto del eje $x$. El segmento vertical en el punto de abscisa $x$ entra por la gráfica de $g_1$ y sale por la gráfica de $g_2$"}

:::

:::teorema{#riduzione-domini-normali titolo="Fórmulas de reducción en dominios normales"}
Sea $f$ continua en $D$.

- Si $D$ es normal respecto del eje $x$, con $a \leq x \leq b$ y $g_1(x) \leq y \leq g_2(x)$, entonces
$$
\iint_D f(x, y)\, dx\, dy
= \int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y)\, dy \right) dx .
$$
- Si $D$ es normal respecto del eje $y$, con $c \leq y \leq d$ y $h_1(y) \leq x \leq h_2(y)$, entonces
$$
\iint_D f(x, y)\, dx\, dy
= \int_c^d \left( \int_{h_1(y)}^{h_2(y)} f(x, y)\, dx \right) dy .
$$

La variable exterior recorre un intervalo *fijo*, mientras que los límites de la integral interior son funciones de la variable exterior. Por tanto, el primer paso de cada ejercicio es la **descripción del dominio en forma normal**, con un dibujo de la región para identificar las funciones $g_1$ y $g_2$.
:::

:::esempio{titolo="Dominio entre una parábola y una recta"}
Sea $D$ la región comprendida entre la parábola $y = x^2$ y la recta $y = x$. Las dos curvas se cortan donde $x^2 = x$, es decir, en $x = 0$ y $x = 1$, y para $0 \leq x \leq 1$ se tiene $x^2 \leq x$. El dominio es **normal respecto del eje** $x$ y se escribe
$$
D = \left\{ (x, y) :
\begin{cases}
0 \leq x \leq 1 \\
x^2 \leq y \leq x
\end{cases}
\right\} ,
\qquad
\iint_D f \, dx\, dy = \int_0^1 \left( \int_{x^2}^{x} f(x, y)\, dy \right) dx .
$$

::grafico{xmin=-0.4 xmax=1.6 ymin=-0.3 ymax=1.5 uguale=1 f="x^2;x" area="x;x^2;0;1" segmenti="0.6,0.36,0.6,0.6" punti="0,0;1,1" etichette="1.2,0.95,y = x;0.9,1.38,y = x²" titolo="Dominio comprendido entre la parábola $y = x^2$ y la recta $y = x$. Cada segmento vertical entra por la parábola y sale por la recta"}

:::

:::osservazione{#scambio-ordine titolo="Cambio del orden de integración"}
Cuando un dominio es normal respecto de ambos ejes, las dos fórmulas de reducción dan el mismo valor, por lo que se puede cambiar el **orden de integración** escribiendo el dominio en la otra forma. El cambio es útil cuando la integral interior dada no se puede calcular en forma elemental. La función $e^{y^2}$ no tiene primitiva elemental respecto de $y$, por lo que la integral $\displaystyle\int_0^1 \int_x^1 e^{y^2}\, dy\, dx$ se calcula integrando primero respecto de $x$. Para cambiar el orden se dibuja la región descrita por los límites dados y se vuelve a describir respecto del otro eje. Los límites *no* se intercambian mecánicamente.

::grafico{xmin=-0.4 xmax=1.6 ymin=-0.3 ymax=1.4 uguale=1 f="x" area="1;x;0;1" segmenti="0,1,1,1;0.35,0.35,0.35,1;0,0.7,0.7,0.7" etichette="1.1,0.85,y = x" titolo="La región $0 \leq x \leq 1$, $x \leq y \leq 1$ descrita de las dos formas. El segmento vertical va de $y = x$ a $y = 1$ y el horizontal va de $x = 0$ a $x = y$"}

:::

## Propiedades de la integral doble

:::teorema{#proprieta-integrale titolo="Linealidad, aditividad y monotonía"}
Sean $f$ y $g$ integrables en $D$ y sean $\alpha, \beta \in \mathbb{R}$.

- **Linealidad**. Se cumple $\displaystyle\iint_D (\alpha f + \beta g)\, dx\, dy = \alpha \iint_D f\, dx\, dy + \beta \iint_D g\, dx\, dy$.
- **Aditividad respecto del dominio**. Si $D = D_1 \cup D_2$, donde $D_1$ y $D_2$ no tienen puntos interiores comunes, entonces $\displaystyle\iint_D f\, dx\, dy = \iint_{D_1} f\, dx\, dy + \iint_{D_2} f\, dx\, dy$.
- **Monotonía**. Si $f \leq g$ en $D$, entonces $\displaystyle\iint_D f\, dx\, dy \leq \iint_D g\, dx\, dy$. En particular, $\displaystyle\left| \iint_D f\, dx\, dy \right| \leq \iint_D |f|\, dx\, dy$.

Las propiedades son las mismas que las de la integral de una variable y se demuestran del mismo modo a partir de las sumas de Riemann. La linealidad permite integrar una suma término a término. La aditividad permite descomponer una región no normal en una unión de dominios normales e integrar sobre cada parte. La monotonía proporciona estimaciones cuando no es posible el cálculo explícito.
:::

## Cambio de variables

:::teorema{#cambiamento-di-variabili titolo="Cambio de variables y jacobiano"}
Sea $\Phi(u, v) = \bigl( x(u, v),\, y(u, v) \bigr)$ una transformación de clase $C^1$, inyectiva en el interior de un dominio $D'$ del plano $uv$, con imagen $D = \Phi(D')$, y sea
$$
J(u, v) = \det
\begin{pmatrix}
\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[10pt]
\dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}
\end{pmatrix}
\neq 0
$$
en el interior de $D'$. Entonces, para toda $f$ continua en $D$,
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f\bigl( x(u, v),\, y(u, v) \bigr)\, |J(u, v)|\, du\, dv .
$$
El determinante $J$ se llama **jacobiano** de la transformación y su valor absoluto mide cómo la transformación **dilata las áreas**. Un rectángulo pequeño de área $du\, dv$ en el plano $uv$ tiene como imagen una región de área aproximadamente igual a $|J|\, du\, dv$. El teorema es el análogo en dos variables de la **integración por sustitución** y se utiliza cuando las nuevas variables convierten el dominio en un rectángulo o simplifican la función. Un dominio delimitado por las curvas $xy = 1$, $xy = 4$, $y = x$, $y = 4x$ se convierte en el cuadrado $[1, 4] \times [1, 4]$ en las variables $u = xy$ y $v = \dfrac{y}{x}$. Para la demostración se remite a los textos de referencia.

::grafico{xmin=-0.3 xmax=3.5 ymin=-0.3 ymax=4.5 f="1/x;x;4*x" curve="t,4/t,0.85,3.5" area="4*x;1/x;0.5;1|4/x;x;1;2" punti="1,1;2,2;0.5,2;1,4" etichette="2.6,0.62,xy = 1;2.6,1.8,xy = 4;2.85,2.55,y = x;1.25,4.25,y = 4x" titolo="Región comprendida entre las hipérbolas $xy = 1$, $xy = 4$ y las rectas $y = x$, $y = 4x$. En las variables $u = xy$, $v = \dfrac{y}{x}$ se convierte en el cuadrado $[1, 4] \times [1, 4]$"}

:::

:::osservazione
Si las nuevas variables vienen dadas en la forma $u = u(x, y)$, $v = v(x, y)$, el jacobiano de la transformación inversa se obtiene sin invertir las fórmulas, puesto que los dos determinantes son **recíprocos**. En efecto, se cumple
$$
\det \frac{\partial(x, y)}{\partial(u, v)} = \left( \det \frac{\partial(u, v)}{\partial(x, y)} \right)^{\!-1} ,
$$
donde cada expresión indica el determinante de la matriz de las derivadas parciales indicadas. Por tanto, se calcula el determinante más sencillo y, si es necesario, se toma su recíproco.
:::

:::esempio{titolo="Transformación lineal para una elipse"}
Para integrar sobre la elipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \leq 1$ se toma $x = a u$, $y = b v$. La transformación lleva el disco unitario $u^2 + v^2 \leq 1$ a la elipse y su jacobiano es
$$
J = \det
\begin{pmatrix}
a & 0 \\
0 & b
\end{pmatrix}
= ab ,
$$
por lo que $dx\, dy = ab\, du\, dv$. El **área de la elipse** resulta ser $ab \cdot \pi = \pi a b$, puesto que el disco unitario tiene área $\pi$.
:::

:::teorema{#coordinate-polari titolo="Coordenadas polares"}
La transformación
$$
\begin{cases}
x = \rho \cos\theta \\
y = \rho \sin\theta
\end{cases}
\qquad \rho \geq 0, \quad \theta \in [0, 2\pi)
$$
tiene jacobiano
$$
J = \det
\begin{pmatrix}
\cos\theta & -\rho \sin\theta \\
\sin\theta & \rho \cos\theta
\end{pmatrix}
= \rho ,
$$
por lo que
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f(\rho \cos\theta,\, \rho \sin\theta)\, \rho \, d\rho\, d\theta .
$$
Las **coordenadas polares** son convenientes cuando el dominio es un disco, una corona circular o un sector circular, o cuando la función contiene la expresión $x^2 + y^2$, puesto que $x^2 + y^2 = \rho^2$. Un disco de centro en el origen y radio $R$ se convierte en el rectángulo $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$.

::grafico{xmin=-2.6 xmax=2.6 ymin=-2.3 ymax=2.4 uguale=1 area="sqrt(abs(4-x^2));-sqrt(abs(4-x^2));-2;-1|sqrt(abs(4-x^2));sqrt(abs(1-x^2));-1;1|-sqrt(abs(1-x^2));-sqrt(abs(4-x^2));-1;1|sqrt(abs(4-x^2));-sqrt(abs(4-x^2));1;2" curve="2*cos(t),2*sin(t),0,6.29;0.6216*t,0.7833*t,0,1.5;0.45*cos(t),0.45*sin(t),0,0.9;cos(t),sin(t),0,6.29" punti="0.932,1.175,pieno,P" etichette="0.2,0.85,ρ;0.55,0.18,θ" titolo="Corona circular $1 \leq \rho \leq 2$. El punto $P$ está a una distancia $\rho$ del origen y el segmento $OP$ forma el ángulo $\theta$ con el semieje $x$ positivo"}

:::

:::esempio{titolo="Integral sobre un disco"}
$$
\begin{aligned}
\iint_{x^2 + y^2 \leq 1} e^{-(x^2 + y^2)} \, dx\, dy
&= \int_0^{2\pi} \left( \int_0^1 e^{-\rho^2} \rho \, d\rho \right) d\theta \\[6pt]
&= 2\pi \left[ -\frac{e^{-\rho^2}}{2} \right]_0^1
= \pi \left( 1 - \frac{1}{e} \right)
\end{aligned}
$$
En coordenadas cartesianas, la función $e^{-x^2}$ *no* tiene primitiva elemental. En coordenadas polares, el factor $\rho$ que introduce el jacobiano hace que **la integración sea inmediata**, puesto que $\rho\, e^{-\rho^2}$ tiene primitiva $-\dfrac{e^{-\rho^2}}{2}$.
:::

:::attenzione
El **elemento de área** en coordenadas polares es $\rho\, d\rho\, d\theta$, *no* $d\rho\, d\theta$. Sin el factor $\rho$, el área del disco de radio $R$ sería $\displaystyle\int_0^{2\pi} \int_0^R d\rho\, d\theta = 2\pi R$ en lugar de $\pi R^2$.
:::

## Simetrías

::::teorema{#simmetrie titolo="Funciones impares en dominios simétricos"}
Sea $D$ simétrico respecto del eje $y$, es decir, $(x, y) \in D$ *si y solo si* $(-x, y) \in D$, y sea $f$ continua en $D$.

- Si $f$ es **impar** en $x$, es decir, $f(-x, y) = -f(x, y)$, entonces $\displaystyle\iint_D f \, dx\, dy = 0$.
- Si $f$ es **par** en $x$, es decir, $f(-x, y) = f(x, y)$, entonces $\displaystyle\iint_D f \, dx\, dy = 2 \iint_{D^+} f \, dx\, dy$, donde $D^+$ es la parte de $D$ con $x \geq 0$.

Lo mismo se cumple al intercambiar los papeles de $x$ y $y$ para dominios simétricos respecto del eje $x$, y también para integrales triples con simetrías respecto de los planos de coordenadas. El teorema permite anular sumandos enteros *sin hacer cálculos*. Sobre todo el disco unitario la integral de $x^3 + 3$ vale $0 + 3\pi$, puesto que $x^3$ es impar en $x$ y la constante $3$ se integra sobre el área $\pi$.

::grafico{xmin=-1.8 xmax=1.8 ymin=-1.3 ymax=1.5 uguale=1 curve="cos(t),sin(t),0,6.29" area="sqrt(abs(1-x^2));-sqrt(abs(1-x^2));0;1" segmenti="-0.55,0.45,0.55,0.45" punti="0.55,0.45;-0.55,0.45" etichette="0.28,0.58,(x, y);-0.72,0.58,(−x, y);0.35,-0.5,D⁺;-0.6,-0.5,D⁻" titolo="Dominio simétrico respecto del eje $y$. El punto $(x, y)$ pertenece a $D$ si y solo si también pertenece $(-x, y)$. En color, la parte $D^+$ con $x \geq 0$"}

:::dimostrazione
Sean $D^+$ y $D^-$ las partes de $D$ con $x \geq 0$ y $x \leq 0$. Por la aditividad, la integral sobre $D$ es la suma de las integrales sobre las dos partes. El cambio de variables $u = -x$, $v = y$ tiene un jacobiano de valor absoluto $1$ y lleva $D^+$ a $D^-$, por lo que
$$
\iint_{D^-} f(x, y)\, dx\, dy = \iint_{D^+} f(-u, v)\, du\, dv .
$$
Si $f$ es impar en $x$, la última integral vale $-\displaystyle\iint_{D^+} f(u, v)\, du\, dv$, por lo que la suma de las dos contribuciones es **nula**. Si $f$ es par en $x$, las dos contribuciones son iguales y la suma es el **doble** de la integral sobre $D^+$.
:::
::::

:::richiamo{titolo="Cambio de variables"}
Si $\Phi : D' \to D$ es $C^1$, inyectiva, con jacobiano $J \neq 0$ en el interior de $D'$, entonces $\displaystyle\iint_D f\, dx\, dy = \iint_{D'} (f \circ \Phi)\, |J|\, du\, dv$.
:::

## Integrales triples

:::definizione{#integrale-triplo titolo="Integral triple"}
La **integral triple** $\displaystyle\iiint_E f(x, y, z)\, dx\, dy\, dz$ de una función acotada en una región $E \subseteq \mathbb{R}^3$ se define mediante sumas de Riemann sobre particiones en paralelepípedos, como la integral doble, y toda función continua en una región cerrada y acotada delimitada por superficies regulares es integrable. Se cumplen la linealidad, la aditividad respecto del dominio, la monotonía y el teorema del cambio de variables, con el jacobiano dado por el determinante de la matriz $3 \times 3$ de las derivadas parciales. Para $f = 1$ la integral es el **volumen** de $E$. Si $f$ es una densidad, la integral es la **masa** del sólido.
:::

:::teorema{#integrazione-per-fili titolo="Integración por segmentos"}
Sea
$$
E = \left\{ (x, y, z) :
\begin{cases}
(x, y) \in D \\
\alpha(x, y) \leq z \leq \beta(x, y)
\end{cases}
\right\}
$$
con $D \subseteq \mathbb{R}^2$ y $\alpha, \beta$ continuas en $D$ y tales que $\alpha \leq \beta$. Entonces, para $f$ continua en $E$,
$$
\iiint_E f(x, y, z)\, dx\, dy\, dz
= \iint_D \left( \int_{\alpha(x, y)}^{\beta(x, y)} f(x, y, z)\, dz \right) dx\, dy .
$$
Para cada punto $(x, y)$ de la proyección $D$ se integra a lo largo del **segmento vertical** que entra en $E$ por la superficie $z = \alpha(x, y)$ y sale por la superficie $z = \beta(x, y)$. El resultado es una función de $(x, y)$ que se integra sobre $D$ con las técnicas de las integrales dobles. Es la reducción adecuada para los **sólidos comprendidos entre dos gráficas**, como la región entre un paraboloide y un plano.

::grafico{xmin=-2 xmax=3.4 ymin=-0.4 ymax=2.6 uguale=1 nomi="x,z" area="2.2-0.3*x^2;0.3+0.25*x^2;-1.5;1.5" curve="t,0.3+0.25*t^2,-1.5,1.5;t,2.2-0.3*t^2,-1.5,1.5" segmenti="-1.5,0.8625,-1.5,1.525;1.5,0.8625,1.5,1.525" vettori="0.6,0.39,0.6,2.092" etichette="1.6,0.75,z = α(x, y);1.6,1.75,z = β(x, y)" titolo="Sección vertical de un sólido $E$ comprendido entre dos gráficas. El segmento vertical entra en $E$ por la superficie $z = \alpha(x, y)$ y sale por la superficie $z = \beta(x, y)$"}

:::

:::teorema{#integrazione-per-strati titolo="Integración por secciones"}
Sea $E$ una región comprendida entre los planos $z = a$ y $z = b$ y, para cada $z \in [a, b]$, sea $E_z = \{ (x, y) : (x, y, z) \in E \}$ la **sección** de $E$ a la altura $z$. Entonces, para $f$ continua en $E$,
$$
\iiint_E f(x, y, z)\, dx\, dy\, dz
= \int_a^b \left( \iint_{E_z} f(x, y, z)\, dx\, dy \right) dz .
$$
El sólido se corta mediante planos horizontales y en cada sección se calcula una integral doble. La **reducción por secciones** es conveniente cuando las secciones tienen forma sencilla y la función depende *solo* de $z$. En ese caso, la integral interior vale $f(z) \cdot \operatorname{Area}(E_z)$ y el cálculo se reduce a una integral simple. Para $f = 1$ se obtiene el volumen como integral de las áreas de las secciones.
:::

:::esempio{titolo="Secciones de un paraboloide"}
Sea $E = \{ (x, y, z) : x^2 + y^2 \leq z \leq 1 \}$. La sección a la altura $z \in [0, 1]$ es el disco $x^2 + y^2 \leq z$, de área $\pi z$, por lo que
$$
\operatorname{Vol}(E) = \int_0^1 \pi z \, dz = \frac{\pi}{2} .
$$
El integrando es $1$ y depende solo de $z$, por lo que la integral doble sobre cada sección es el **área de la sección**.

::grafico{xmin=-1.8 xmax=1.8 ymin=-0.4 ymax=1.5 uguale=1 nomi="x,z" f="x^2;1+0*sqrt(1-x^2)" area="1;x^2;-1;1" segmenti="-0.7071,0.5,0.7071,0.5" punti="-0.7071,0.5;0.7071,0.5" etichette="0.82,0.42,(√z, z);-1.75,1.08,z = 1" titolo="Sección del sólido $E$ por el plano $y = 0$. A la altura $z$ la sección del sólido es el disco $x^2 + y^2 \leq z$, de radio $\sqrt{z}$"}

:::

## Coordenadas cilíndricas y esféricas

:::teorema{#coordinate-cilindriche titolo="Coordenadas cilíndricas"}
Las **coordenadas cilíndricas** son las coordenadas polares en el plano $xy$ con la altura $z$ inalterada, es decir,
$$
\begin{cases}
x = \rho \cos\theta \\
y = \rho \sin\theta \\
z = z
\end{cases}
\qquad \rho \geq 0, \quad \theta \in [0, 2\pi) .
$$
El jacobiano es $\rho$, el mismo que en coordenadas polares, por lo que $dx\, dy\, dz = \rho\, d\rho\, d\theta\, dz$. Son convenientes para los sólidos con un **eje de simetría**, como cilindros, conos y paraboloides de eje $z$. El cilindro $x^2 + y^2 \leq R^2$, $0 \leq z \leq h$ se convierte en el paralelepípedo $0 \leq \rho \leq R$, $0 \leq \theta \leq 2\pi$, $0 \leq z \leq h$, y el cono $z = \sqrt{x^2 + y^2}$ tiene ecuación $z = \rho$.
:::

:::teorema{#coordinate-sferiche titolo="Coordenadas esféricas"}
Las **coordenadas esféricas** determinan un punto mediante la distancia $r$ al origen, la **colatitud** $\varphi$ medida desde el semieje $z$ positivo y la **longitud** $\theta$, de modo que
$$
\begin{cases}
x = r \sin\varphi \cos\theta \\
y = r \sin\varphi \sin\theta \\
z = r \cos\varphi
\end{cases}
\qquad r \geq 0, \quad \varphi \in [0, \pi], \quad \theta \in [0, 2\pi) .
$$
El valor absoluto del jacobiano es $r^2 \sin\varphi$, por lo que $dx\, dy\, dz = r^2 \sin\varphi\, dr\, d\varphi\, d\theta$. Se cumple la identidad $x^2 + y^2 + z^2 = r^2$, por lo que las coordenadas esféricas son convenientes para esferas, casquetes y funciones de la distancia al origen. La bola $x^2 + y^2 + z^2 \leq R^2$ se convierte en el paralelepípedo $0 \leq r \leq R$, $0 \leq \varphi \leq \pi$, $0 \leq \theta \leq 2\pi$ y la semibola con $z \geq 0$ se obtiene con $0 \leq \varphi \leq \dfrac{\pi}{2}$.

::grafico{xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.5 uguale=1 nomi="x,z" curve="2*cos(t),2*sin(t),0,6.29;0.5646*t,0.8253*t,0,2;0.6*cos(t),0.6*sin(t),0.9708,1.5708" segmenti="1.1293,1.6507,0,1.6507;1.1293,1.6507,1.1293,0" punti="1.1293,1.6507,pieno,P" etichette="0.72,0.62,r;0.1,0.72,φ" titolo="Sección por el plano $y = 0$ en el semiplano $\theta = 0$. El punto $P$ está a una distancia $r$ del origen y tiene colatitud $\varphi$ medida desde el semieje $z$ positivo"}

:::

:::esempio{titolo="Volumen de la bola"}
$$
\begin{aligned}
\operatorname{Vol}\bigl( x^2 + y^2 + z^2 \leq R^2 \bigr)
&= \int_0^{2\pi} \int_0^{\pi} \int_0^R r^2 \sin\varphi \, dr\, d\varphi\, d\theta \\[6pt]
&= 2\pi \cdot \bigl[ -\cos\varphi \bigr]_0^{\pi} \cdot \frac{R^3}{3}
= \frac{4}{3} \pi R^3
\end{aligned}
$$
El integrando $r^2 \sin\varphi$ es un producto de factores en variables separadas y los límites son constantes, por lo que la integral triple es el **producto de las tres integrales simples**.
:::

## Aplicaciones al cálculo de áreas, volúmenes, masas y centros de masas

:::definizione{#area-e-volume titolo="Área y volumen como integrales"}
El área de un dominio $D \subseteq \mathbb{R}^2$ y el volumen de una región $E \subseteq \mathbb{R}^3$ son las **integrales de la función constante** $1$, es decir,
$$
\operatorname{Area}(D) = \iint_D dx\, dy ,
\qquad
\operatorname{Vol}(E) = \iiint_E dx\, dy\, dz .
$$
Si $E$ es el sólido comprendido entre el plano $xy$ y la gráfica de una función $f \geq 0$ sobre $D$, la integración por segmentos da
$$
\operatorname{Vol}(E) = \iint_D f(x, y)\, dx\, dy ,
$$
por lo que el volumen bajo una gráfica se calcula mediante una integral doble. El volumen del sólido comprendido entre dos gráficas $g \leq f$ sobre $D$ es la **integral de la diferencia** $f - g$.
:::

:::definizione{#massa-e-baricentro titolo="Masa y centro de masas"}
Sea $\delta(x, y) \geq 0$ la **densidad superficial** de una lámina plana $D$. La **masa** y el **centro de masas** $(\bar{x}, \bar{y})$ de la lámina son
$$
m = \iint_D \delta(x, y)\, dx\, dy ,
\qquad
\bar{x} = \frac{1}{m} \iint_D x\, \delta(x, y)\, dx\, dy ,
\qquad
\bar{y} = \frac{1}{m} \iint_D y\, \delta(x, y)\, dx\, dy .
$$
Para un sólido $E$ con densidad $\delta(x, y, z)$, las fórmulas son las mismas con integrales triples y la tercera coordenada $\bar{z}$. Si la lámina es homogénea, es decir, si $\delta$ es constante, la densidad se cancela entre el numerador y el denominador y el centro de masas depende *solo* de la forma. Cada coordenada del centro de masas es la media de los valores de la coordenada en el dominio. Si el dominio homogéneo es simétrico respecto de una recta, el centro de masas pertenece a esa recta, puesto que en la integral de la coordenada transversal el integrando es impar respecto de la simetría.
:::

:::esempio{titolo="Centro de masas de un rectángulo con densidad variable"}
La lámina $[0, 1] \times [0, 1]$ de densidad $\delta(x, y) = x$ tiene masa
$$
m = \int_0^1 \int_0^1 x \, dy\, dx = \frac{1}{2} ,
\qquad
\bar{x} = \frac{1}{m} \int_0^1 \int_0^1 x \cdot x \, dy\, dx = 2 \cdot \frac{1}{3} = \frac{2}{3} .
$$
El centro de masas tiene abscisa $\dfrac{2}{3} > \dfrac{1}{2}$, desplazada hacia la parte derecha de la lámina, donde la **densidad es mayor**. Por la simetría de la densidad respecto de la recta $y = \dfrac{1}{2}$ resulta $\bar{y} = \dfrac{1}{2}$.
:::
