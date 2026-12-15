---
titolo: Campos vectoriales y teorema de Green
sommario: Campos vectoriales en el plano y en el espacio, trabajo a lo largo de una curva, campos conservativos y potencial, campos irrotacionales y dominios simplemente conexos, teorema de Green y cálculo de áreas.
---

## Campos vectoriales

:::definizione{#campo-vettoriale titolo="Campo vectorial"}
Un **campo vectorial** en un abierto $A \subseteq \mathbb{R}^2$ es una función $F : A \to \mathbb{R}^2$ que asigna a cada punto un vector,
$$
F(x, y) = \bigl( F_1(x, y),\; F_2(x, y) \bigr),
$$
donde $F_1$ y $F_2$, las **componentes** del campo, son funciones escalares en $A$. En el espacio, un campo vectorial en $A \subseteq \mathbb{R}^3$ tiene tres componentes, $F = (F_1, F_2, F_3)$. Se dice que el campo es de clase $C^k$ si sus componentes son de clase $C^k$. Un campo vectorial es el modelo matemático de una fuerza que depende del punto, como el campo gravitatorio o un campo eléctrico. La representación habitual muestra en cada punto del plano una flecha con la dirección y la longitud del vector asociado.
:::

:::esempio
$F(x, y) = (-y, x)$ es un campo vectorial de clase $C^{\infty}$ en $\mathbb{R}^2$. En cada punto, el vector $(-y, x)$ es perpendicular al vector de posición $(x, y)$, puesto que el producto escalar $(-y) \cdot x + x \cdot y$ es nulo, por lo que las flechas **giran alrededor del origen** en sentido antihorario. Un ejemplo en el espacio es el campo $F(x, y, z) = (yz, xz, xy)$, de clase $C^{\infty}$ en $\mathbb{R}^3$.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 vettori="0.8,0,0.8,0.32;1.48,0.61,1.23,1.2;2.4,0,2.4,0.96;0.57,0.57,0.34,0.79;0.61,1.48,0.02,1.72;1.7,1.7,1.02,2.38;0,0.8,-0.32,0.8;-0.61,1.48,-1.2,1.23;0,2.4,-0.96,2.4;-0.57,0.57,-0.79,0.34;-1.48,0.61,-1.72,0.02;-1.7,1.7,-2.38,1.02;-0.8,0,-0.8,-0.32;-1.48,-0.61,-1.23,-1.2;-2.4,0,-2.4,-0.96;-0.57,-0.57,-0.34,-0.79;-0.61,-1.48,-0.02,-1.72;-1.7,-1.7,-1.02,-2.38;0,-0.8,0.32,-0.8;0.61,-1.48,1.2,-1.23;0,-2.4,0.96,-2.4;0.57,-0.57,0.79,-0.34;1.48,-0.61,1.72,-0.02;1.7,-1.7,2.38,-1.02" titolo="El campo $F(x, y) = (-y, x)$ en algunos puntos de tres circunferencias centradas en el origen. Las flechas giran en sentido antihorario y se alargan al alejarse del origen"}

:::

:::osservazione
Toda función escalar $f$ de clase $C^1$ en un abierto $A$ genera un campo vectorial, su **gradiente** $\nabla f = (f_x, f_y)$. La cuestión central de este capítulo es la *inversa*, dado un campo $F$, determinar si existe una función escalar cuyo gradiente sea $F$. Para el gradiente se remite al capítulo sobre cálculo diferencial.
:::

## Trabajo y circulación

:::richiamo{titolo="Integral de línea de segunda especie"}
Sea $F$ un campo vectorial continuo en un abierto $A$ y sea $\gamma$ una curva regular a trozos con traza en $A$ y parametrización $r : [a, b] \to A$. La integral de línea de $F$ a lo largo de $\gamma$ es
$$
\int_{\gamma} F \cdot dr = \int_{a}^{b} F(r(t)) \cdot r'(t) \, dt ,
$$
donde el punto indica el producto escalar. La integral **cambia de signo** si se invierte el sentido de recorrido y *no* depende de la parametrización elegida, siempre que el sentido sea el mismo. La definición y las propiedades se encuentran en el capítulo sobre curvas e integrales de línea.
:::

:::definizione{#lavoro-e-circuitazione titolo="Trabajo y circulación"}
La integral de línea de segunda especie de un campo $F$ a lo largo de una curva orientada $\gamma$ se llama **trabajo** de $F$ a lo largo de $\gamma$. En el plano también se escribe en la forma
$$
\int_{\gamma} F_1 \, dx + F_2 \, dy ,
$$
que en el cálculo se convierte en $\displaystyle\int_a^b \bigl( F_1(r(t))\, x'(t) + F_2(r(t))\, y'(t) \bigr) dt$. Si la curva es cerrada, es decir, $r(a) = r(b)$, el trabajo se llama **circulación** de $F$ a lo largo de $\gamma$ y se denota por
$$
\oint_{\gamma} F \cdot dr .
$$
El nombre procede de la física. Si $F$ es una fuerza, la integral mide el trabajo realizado por la fuerza sobre una partícula que recorre la curva. La circulación permite identificar los campos **no conservativos**, como muestra el teorema de caracterización.
:::

:::esempio{titolo="Cálculo de un trabajo"}
Trabajo de $F(x, y) = (y, x^2)$ a lo largo del segmento de $(0, 0)$ a $(1, 1)$, parametrizado por $r(t) = (t, t)$ con $t \in [0, 1]$. Puesto que $r'(t) = (1, 1)$ y $F(r(t)) = (t, t^2)$, el trabajo es
$$
\int_0^1 (t \cdot 1 + t^2 \cdot 1) \, dt = \frac{1}{2} + \frac{1}{3} = \frac{5}{6} .
$$
:::

## Campos conservativos y potencial

:::definizione{#campo-conservativo titolo="Campo conservativo y potencial"}
Un campo vectorial $F$ continuo en un abierto conexo $A$ se llama **conservativo** en $A$ si *existe* una función $U : A \to \mathbb{R}$ de clase $C^1$ tal que
$$
\nabla U(x) = F(x) \qquad \text{para todo } x \in A .
$$
La función $U$ se llama **potencial** de $F$ en $A$. En el plano la condición significa que $U_x = F_1$ y $U_y = F_2$. En el espacio se añade $U_z = F_3$. La propiedad **depende del conjunto** $A$. El mismo campo puede ser conservativo en un abierto y no serlo en otro mayor, como muestra el contraejemplo del campo de rotación.
:::

:::esempio
$F(x, y) = (2x, 2y)$ es **conservativo** en $\mathbb{R}^2$ con potencial $U(x, y) = x^2 + y^2$, puesto que $U_x = 2x = F_1$ y $U_y = 2y = F_2$. También $U(x, y) = x^2 + y^2 + 7$ es un potencial del mismo campo, por lo que el potencial **no es único**.
:::

::::teorema{#lavoro-campo-conservativo titolo="Trabajo de un campo conservativo"}
Sea $F$ conservativo en un abierto conexo $A$ con potencial $U$ y sea $\gamma$ una curva regular a trozos con traza en $A$, desde el punto $P$ hasta el punto $Q$. Entonces
$$
\int_{\gamma} F \cdot dr = U(Q) - U(P) .
$$
El trabajo depende **solo de los extremos** de la curva y no del camino que los une. En particular, la circulación a lo largo de *toda* curva cerrada es nula. Este teorema es el análogo en varias variables del teorema fundamental del cálculo integral y en los ejercicios sustituye al cálculo directo de la integral de línea. Una vez hallado un potencial, el trabajo es una diferencia de dos valores.

::grafico{xmin=-0.5 xmax=5 ymin=-0.6 ymax=3.6 uguale=1 curve="0.5+3.5*t,0.5+2*t,0,1;0.5+3.5*t,0.5+2*t+1.5*sin(pi*t),0,1;0.5+3.5*t,0.5+2*t-1.2*sin(pi*t),0,1" vettori="1.97,1.34,2.53,1.66;1.97,0.178,2.53,0.498;1.97,2.793,2.53,3.113" punti="0.5,0.5,pieno,P;4,2.5,pieno,Q" etichette="2.9,1.45,γ₁;0.9,2.2,γ₂;3.4,0.75,γ₃" titolo="Tres curvas de $P$ a $Q$. Para un campo conservativo, el trabajo a lo largo de cada una vale $U(Q) - U(P)$"}

:::dimostrazione
Sea $r : [a, b] \to A$ una parametrización regular de $\gamma$ con $r(a) = P$ y $r(b) = Q$, y sea $g(t) = U(r(t))$. Puesto que $U$ es de clase $C^1$, por la **regla de la cadena** $g$ es derivable y
$$
g'(t) = \nabla U(r(t)) \cdot r'(t) = F(r(t)) \cdot r'(t) .
$$
Por tanto, según el **teorema fundamental del cálculo integral**,
$$
\int_{\gamma} F \cdot dr = \int_a^b g'(t) \, dt = g(b) - g(a) = U(Q) - U(P) .
$$
Si la curva es regular a trozos, se aplica el razonamiento en cada tramo y se suman los resultados. Los valores de $U$ en los puntos de unión aparecen una vez con signo más y otra con signo menos, por lo que se cancelan por parejas.
:::
::::

:::richiamo{titolo="Regla de la cadena"}
Si $U$ es de clase $C^1$ en $A$ y $r : [a, b] \to A$ es derivable, entonces $t \mapsto U(r(t))$ es derivable y su derivada es $\nabla U(r(t)) \cdot r'(t)$.
:::

:::osservazione
En un abierto conexo, dos potenciales del mismo campo **difieren en una constante**. En efecto, si $\nabla U = \nabla V = F$, la diferencia $W = U - V$ tiene gradiente nulo en todo punto. En un abierto conexo, una función $C^1$ con gradiente nulo es constante, por lo que $U = V + c$. Por este motivo, el potencial siempre se escribe con una constante aditiva arbitraria, como la primitiva de una función de una variable.
:::

## Independencia del camino

::::teorema{#caratterizzazione-conservativi titolo="Caracterización de los campos conservativos"}
Sea $F$ un campo vectorial continuo en un abierto conexo $A$. Las tres condiciones siguientes son equivalentes.

1. $F$ es conservativo en $A$.
2. El trabajo de $F$ depende *solo* de los extremos. Para cada par de curvas regulares a trozos en $A$ con los mismos extremos y el mismo sentido, los dos trabajos coinciden.
3. La circulación de $F$ a lo largo de toda curva cerrada regular a trozos en $A$ es nula.

El teorema proporciona un criterio para demostrar que un campo no es conservativo. Basta encontrar *una sola* curva cerrada con circulación distinta de cero para que no se cumpla la condición 3, por lo que el potencial **no existe**. La misma equivalencia justifica la construcción del potencial como trabajo a lo largo de una línea poligonal.

:::dimostrazione
La condición 1 implica la condición 2 por el teorema sobre el trabajo de un campo conservativo, puesto que el trabajo vale $U(Q) - U(P)$ sea cual sea la curva de $P$ a $Q$.

Las condiciones 2 y 3 son **equivalentes**. Si el trabajo depende solo de los extremos y $\gamma$ es cerrada con punto inicial y final $P$, se fija un punto $Q$ de la traza distinto de $P$ y se divide $\gamma$ en dos arcos, $\gamma_1$ de $P$ a $Q$ y un segundo arco de $Q$ a $P$, cuyo opuesto $\gamma_2$ va de $P$ a $Q$. Los trabajos a lo largo de $\gamma_1$ y de $\gamma_2$ coinciden, por lo que el trabajo a lo largo de $\gamma_1$ seguida de $\gamma_2$ en sentido inverso, es decir, a lo largo de $\gamma$, es nulo. Recíprocamente, si toda circulación es nula y $\gamma_1$, $\gamma_2$ son dos curvas de $P$ a $Q$, la curva que se obtiene al recorrer $\gamma_1$ y después $\gamma_2$ en sentido opuesto es cerrada, por lo que su trabajo es nulo y los trabajos a lo largo de $\gamma_1$ y de $\gamma_2$ coinciden.

La condición 2 implica la condición 1. Fijado $P_0 \in A$, para todo $x \in A$ se define $U(x)$ como el trabajo de $F$ a lo largo de una curva cualquiera regular a trozos en $A$ de $P_0$ a $x$. Tal curva existe porque un abierto conexo de $\mathbb{R}^n$ es conexo por poligonales y, por hipótesis, el valor no depende de la curva. Se comprueba que $U_x = F_1$ en el punto $(x, y)$. Para $h$ pequeño, el segmento horizontal de $(x, y)$ a $(x + h, y)$ está contenido en $A$ y, al elegir como camino hasta $(x + h, y)$ un camino hasta $(x, y)$ seguido del segmento, se obtiene
$$
U(x + h, y) - U(x, y) = \int_0^1 F_1(x + th, y)\, h \, dt ,
$$
puesto que en el segmento la segunda componente de la parametrización $r(t) = (x + th, y)$ es constante. Al dividir entre $h$ y pasar al límite cuando $h \to 0$, por la continuidad de $F_1$ el cociente incremental tiende a $F_1(x, y)$. El mismo razonamiento con segmentos verticales da $U_y = F_2$. Las derivadas parciales de $U$ coinciden con las componentes de $F$, que son continuas, por lo que $U$ es de clase $C^1$ y $\nabla U = F$.
:::
::::

:::richiamo{titolo="Trabajo de un campo conservativo"}
Si $F = \nabla U$ en $A$ y $\gamma$ es una curva regular a trozos en $A$ de $P$ a $Q$, entonces el trabajo de $F$ a lo largo de $\gamma$ es $U(Q) - U(P)$.
:::

## Campos irrotacionales

:::definizione{#campo-irrotazionale titolo="Campo irrotacional (campo cerrado)"}
Un campo $F = (F_1, F_2)$ de clase $C^1$ en un abierto $A \subseteq \mathbb{R}^2$ se llama **irrotacional**, o **cerrado**, si
$$
\frac{\partial F_1}{\partial y}(x, y) = \frac{\partial F_2}{\partial x}(x, y) \qquad \text{para todo } (x, y) \in A .
$$
En el espacio, el **rotacional** de un campo $F = (F_1, F_2, F_3)$ de clase $C^1$ es el campo vectorial
$$
\operatorname{rot} F = \left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;\; \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;\; \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
y se dice que $F$ es irrotacional si $\operatorname{rot} F = (0, 0, 0)$ en todo punto de $A$. La condición en el plano es el caso particular con $F_3 = 0$ y componentes independientes de $z$. Solo queda la tercera componente del rotacional. La irrotacionalidad se comprueba mediante un cálculo de derivadas parciales, por lo que en los ejercicios es siempre la *primera* comprobación que se hace sobre un campo dado.
:::

::::teorema{#conservativo-implica-irrotazionale titolo="Un campo conservativo de clase C¹ es irrotacional"}
Sea $F$ un campo de clase $C^1$ en un abierto conexo $A$. Si $F$ es conservativo en $A$, entonces $F$ es irrotacional en $A$. La condición es *necesaria* y se aplica por contraposición. Si las derivadas cruzadas no coinciden, el campo **no es conservativo** y termina la búsqueda del potencial.

:::dimostrazione
Sea $U$ un potencial de $F$ en el plano, con $U_x = F_1$ y $U_y = F_2$. Puesto que $F$ es de clase $C^1$, las derivadas segundas mixtas de $U$ existen y son continuas, por lo que se aplica el **teorema de Schwarz** y
$$
\frac{\partial F_1}{\partial y} = \frac{\partial^2 U}{\partial y \, \partial x} = \frac{\partial^2 U}{\partial x \, \partial y} = \frac{\partial F_2}{\partial x} .
$$
En el espacio, el mismo intercambio de derivadas, aplicado a los tres pares de variables, anula las tres componentes del rotacional.
:::
::::

:::richiamo{titolo="Teorema de Schwarz"}
Si las derivadas segundas mixtas de $U$ existen y son continuas en un abierto, entonces **coinciden** en cada punto del abierto. El enunciado completo se encuentra en el capítulo sobre cálculo diferencial.
:::

:::attenzione
La implicación recíproca *no* es cierta en general. Existen **campos irrotacionales no conservativos**. El contraejemplo clásico es el campo de rotación
$$
F(x, y) = \left( \frac{-y}{x^2 + y^2},\; \frac{x}{x^2 + y^2} \right),
$$
de clase $C^{\infty}$ en el abierto conexo $A = \mathbb{R}^2 \setminus \{(0, 0)\}$. El campo es irrotacional, puesto que ambas derivadas cruzadas valen
$$
\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} = \frac{y^2 - x^2}{(x^2 + y^2)^2} .
$$
A lo largo de la circunferencia unitaria $r(t) = (\cos t, \sin t)$ con $t \in [0, 2\pi]$, recorrida en sentido antihorario, se tiene $F(r(t)) = (-\sin t, \cos t) = r'(t)$, por lo que la circulación es
$$
\oint_{\gamma} F \cdot dr = \int_0^{2\pi} (\sin^2 t + \cos^2 t) \, dt = 2\pi \neq 0 .
$$
Por el **teorema de caracterización**, el campo **no es conservativo** en $A$. El obstáculo es el punto $(0,0)$ excluido del dominio. La noción de dominio simplemente conexo precisa esta idea.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="1,0,1,0.75;1.39,0.8,1.15,1.21;2.4,0,2.4,0.31;0.5,0.87,-0.15,1.24;0,1.6,-0.47,1.6;1.2,2.08,0.93,2.23;-0.5,0.87,-1.15,0.49;-1.39,0.8,-1.62,0.39;-1.2,2.08,-1.47,1.92;-1,0,-1,-0.75;-1.39,-0.8,-1.15,-1.21;-2.4,0,-2.4,-0.31;-0.5,-0.87,0.15,-1.24;0,-1.6,0.47,-1.6;-1.2,-2.08,-0.93,-2.23;0.5,-0.87,1.15,-0.49;1.39,-0.8,1.62,-0.39;1.2,-2.08,1.47,-1.92" punti="0,0,vuoto" titolo="En el campo de rotación, las flechas son tangentes a las circunferencias centradas en el origen y tienen longitud proporcional a $\dfrac{1}{\sqrt{x^2 + y^2}}$. El origen no pertenece al dominio"}

:::

## Dominios simplemente conexos

:::definizione{#semplicemente-connesso titolo="Abierto simplemente conexo"}
Un abierto conexo $A \subseteq \mathbb{R}^n$ se llama **simplemente conexo** si *toda* curva cerrada con traza en $A$ se puede deformar de manera continua, sin salir de $A$, hasta reducirla a un punto. En el plano la condición tiene una interpretación geométrica. El conjunto $A$ es simplemente conexo cuando **no tiene agujeros**, es decir, cuando la región encerrada por cada curva cerrada de $A$ está contenida por completo en $A$.

- Son simplemente conexos $\mathbb{R}^2$ y $\mathbb{R}^3$, los discos y las bolas, los rectángulos, todo conjunto convexo, todo semiplano y $\mathbb{R}^3$ sin un punto.
- No son simplemente conexos $\mathbb{R}^2 \setminus \{(0,0)\}$, una corona circular y $\mathbb{R}^3$ sin una recta.

En el plano, quitar un punto crea un agujero, puesto que una circunferencia alrededor del punto no puede contraerse sin atravesarlo. En el espacio, una curva cerrada puede evitar un punto excluido, por lo que $\mathbb{R}^3$ sin un punto sigue siendo simplemente conexo, mientras que una recta excluida *no* se puede evitar.

::grafico{xmin=-4 xmax=4.5 ymin=-1.6 ymax=2.1 uguale=1 area="sqrt(abs(1.69-(x+2.2)^2));-sqrt(abs(1.69-(x+2.2)^2));-3.5;-0.9|sqrt(abs(1.69-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));0.9;1.7|sqrt(abs(1.69-(x-2.2)^2));sqrt(abs(0.25-(x-2.2)^2));1.7;2.7|-sqrt(abs(0.25-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));1.7;2.7|sqrt(abs(1.69-(x-2.2)^2));-sqrt(abs(1.69-(x-2.2)^2));2.7;3.5" curve="-2.2+1.3*cos(t),1.3*sin(t),0,6.29;2.2+0.9*cos(t),0.9*sin(t),0,6.29;2.2+0.5*cos(t),0.5*sin(t),0,6.29;2.2+1.3*cos(t),1.3*sin(t),0,6.29" etichette="-3.9,1.6,simplemente conexo;0.7,1.6,no simplemente conexo" titolo="Un disco, que es simplemente conexo, y una corona circular, que no lo es. La curva trazada en línea discontinua rodea el agujero y no puede reducirse a un punto sin salir de la corona"}

:::

:::teorema{#irrotazionale-su-semplicemente-connesso titolo="Todo campo irrotacional en un abierto simplemente conexo es conservativo"}
Sea $F$ un campo de clase $C^1$ e irrotacional en un abierto simplemente conexo $A$. Entonces $F$ es **conservativo** en $A$. Junto con la condición necesaria, el teorema proporciona el criterio utilizado en los ejercicios, que consta de dos comprobaciones sucesivas
$$
\begin{cases}
\dfrac{\partial F_1}{\partial y} = \dfrac{\partial F_2}{\partial x} \ \text{en } A \\[10pt]
A \ \text{simplemente conexo}
\end{cases}
\implies F \ \text{conservativo en } A .
$$
En el plano, para un dominio cuya frontera es una curva cerrada contenida en $A$ junto con la región que encierra, la demostración se deduce del **teorema de Green**. La circulación es la integral doble de $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y}$, que es la función nula, por lo que toda circulación de este tipo es nula. La demostración general requiere la teoría de la homotopía y se omite. El contraejemplo del campo de rotación muestra que la hipótesis sobre el dominio *no* se puede suprimir. En un abierto que no es simplemente conexo, el teorema no proporciona información y el análisis pasa por el cálculo directo de las circulaciones alrededor de los agujeros.
:::

:::osservazione
Un campo irrotacional en un abierto cualquiera $A$ es **conservativo** en *todo* abierto simplemente conexo contenido en $A$. El campo de rotación, que no es conservativo en $\mathbb{R}^2 \setminus \{(0,0)\}$, es conservativo en el semiplano $x > 0$, donde un potencial es $U(x, y) = \arctan \dfrac{y}{x}$. Por tanto, ser conservativo es una **propiedad del par formado por el campo y el dominio**, no solo del campo.
:::

## Construcción del potencial

:::proposizione{#potenziale-per-integrazione-successiva titolo="Potencial por integración sucesiva"}
Sea $F = (F_1, F_2)$ conservativo en $A$. Todo potencial $U$ satisface el sistema
$$
\begin{cases}
U_x = F_1 \\[4pt]
U_y = F_2
\end{cases}
$$
y se construye en dos pasos. A partir de la primera ecuación, al integrar $F_1$ respecto de $x$ con $y$ fija, se obtiene
$$
U(x, y) = \int F_1(x, y) \, dx + c(y),
$$
donde la constante de integración $c(y)$ es una **función únicamente de** $y$, puesto que la derivada parcial respecto de $x$ de una función de $y$ es nula. Al derivar esta expresión respecto de $y$ e imponer la segunda ecuación se obtiene $c'(y)$, y al integrar respecto de $y$ se obtiene $c(y)$ salvo una constante. Si el campo es conservativo, $c'(y)$ resulta ser una función únicamente de $y$. Si en la expresión de $c'(y)$ queda la variable $x$, el campo **no es conservativo**. En el espacio el procedimiento consta de tres pasos, con una función $c(y, z)$ en el primero y una función $c(z)$ en el segundo.
:::

:::esempio{titolo="Construcción de un potencial"}
$F(x, y) = (2xy, \, x^2 + 1)$ en $\mathbb{R}^2$. Ambas derivadas cruzadas valen $2x$ y el dominio es simplemente conexo, por lo que el campo es **conservativo**. Al integrar $F_1 = 2xy$ respecto de $x$ se obtiene $U(x, y) = x^2 y + c(y)$. Al derivar respecto de $y$ e imponer $U_y = F_2$ se obtiene
$$
x^2 + c'(y) = x^2 + 1 ,
$$
luego $c'(y) = 1$ y, por tanto, $c(y) = y + k$. Los potenciales son $U(x, y) = x^2 y + y + k$ con $k \in \mathbb{R}$.
:::

::::proposizione{#potenziale-su-spezzate titolo="Potencial como trabajo a lo largo de una línea poligonal"}
Sea $F = (F_1, F_2)$ conservativo en un abierto $A$ que contiene el rectángulo de vértices opuestos $(x_0, y_0)$ y $(x, y)$. Un potencial es el **trabajo a lo largo de la línea poligonal** que va de $(x_0, y_0)$ a $(x, y_0)$ en horizontal y luego de $(x, y_0)$ a $(x, y)$ en vertical
$$
U(x, y) = \int_{x_0}^{x} F_1(t, y_0) \, dt + \int_{y_0}^{y} F_2(x, t) \, dt .
$$
En el espacio se añade el tercer tramo vertical, con el término $\displaystyle\int_{z_0}^{z} F_3(x, y, t) \, dt$. La fórmula sustituye a la integración sucesiva cuando las primitivas parciales son más sencillas a lo largo de la poligonal. A menudo conviene elegir $(x_0, y_0) = (0, 0)$.

::grafico{xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=3.3 uguale=1 vettori="0.5,0.5,3,0.5;3,0.5,3,2.5" punti="0.5,0.5;3,0.5;3,2.5" etichette="0.05,0.15,(x₀, y₀);3.12,0.15,(x, y₀);3.12,2.6,(x, y)" titolo="La poligonal de $(x_0, y_0)$ a $(x, y)$ consta de un primer tramo horizontal y un segundo tramo vertical"}

:::dimostrazione
Por el **teorema de caracterización**, el trabajo de un campo conservativo de $(x_0, y_0)$ a $(x, y)$ no depende del camino, y la función que asigna a cada punto dicho trabajo es un potencial. En el tramo horizontal, parametrizado por $r(t) = (t, y_0)$ con $t$ de $x_0$ a $x$, se tiene $r'(t) = (1, 0)$, por lo que el trabajo es la integral de $F_1(t, y_0)$. En el tramo vertical, parametrizado por $r(t) = (x, t)$ con $t$ de $y_0$ a $y$, se tiene $r'(t) = (0, 1)$, por lo que el trabajo es la integral de $F_2(x, t)$. La suma de los dos tramos da la fórmula enunciada.
:::
::::

## El teorema de Green

:::definizione{#bordo-orientato titolo="Dominio regular y borde orientado positivamente"}
Un dominio $D \subset \mathbb{R}^2$ se llama **normal** respecto del eje $x$ si
$$
D = \{ (x, y) : a \leq x \leq b, \ g_1(x) \leq y \leq g_2(x) \}
$$
con $g_1, g_2$ de clase $C^1$ en $[a, b]$ y $g_1 \leq g_2$. La definición respecto del eje $y$ intercambia los papeles de las variables. Un **dominio regular** es un dominio normal respecto de un eje o la unión de un número finito de dominios normales con interiores disjuntos dos a dos. El borde $\partial D$ está **orientado positivamente** cuando se recorre dejando el dominio a la izquierda. Para un dominio sin agujeros el sentido es antihorario y, si hay un agujero interior, la curva que lo delimita se recorre en sentido horario.

::grafico{xmin=-3.6 xmax=3.6 ymin=-2.5 ymax=2.6 uguale=1 area="2*sqrt(abs(1-x^2/9));-2*sqrt(abs(1-x^2/9));-3;-0.8|2*sqrt(abs(1-x^2/9));sqrt(abs(0.64-x^2));-0.8;0.8|-sqrt(abs(0.64-x^2));-2*sqrt(abs(1-x^2/9));-0.8;0.8|2*sqrt(abs(1-x^2/9));-2*sqrt(abs(1-x^2/9));0.8;3" curve="3*cos(t),2*sin(t),0,6.29;0.8*cos(t),0.8*sin(t),0,6.29;0.8*cos(t),0.8*sin(t),0,6.29" vettori="0.6,1.96,-0.6,1.96;-0.35,0.72,0.35,0.72" etichette="1.5,0.3,D" titolo="Borde orientado positivamente de un dominio con un agujero. La curva exterior se recorre en sentido antihorario y la interior en sentido horario, y en ambos casos $D$ queda a la izquierda"}

:::

::::teorema{#teorema-di-green titolo="Teorema de Green"}
Sea $D \subset \mathbb{R}^2$ un dominio regular con borde $\partial D$ regular a trozos y orientado positivamente, y sea $F = (F_1, F_2)$ un campo de clase $C^1$ en un abierto que contiene a $D$. Entonces
$$
\oint_{\partial D} F_1 \, dx + F_2 \, dy
= \iint_{D} \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right) dx \, dy .
$$
El teorema relaciona la **circulación a lo largo del borde** con una **integral doble sobre el dominio** y se utiliza en ambos sentidos. Transforma una circulación en una integral doble, por lo general más sencilla de calcular, y transforma el área de un dominio en una integral de línea a lo largo del borde, útil cuando el borde se da en forma paramétrica. Para el campo $F = (-y^3, x^3)$ en el disco $x^2 + y^2 \leq 4$, por ejemplo, la circulación a lo largo de la circunferencia es la integral doble de $3x^2 + 3y^2$, que en coordenadas polares vale $24\pi$.

:::dimostrazione
Se demuestra la identidad para un dominio $D$ normal respecto de ambos ejes. El caso general se deduce al descomponer el dominio regular en dominios normales y sumar las identidades, puesto que los cortes interiores se recorren dos veces en sentidos opuestos y sus contribuciones a la circulación **se cancelan**.

El primer paso consiste en demostrar la identidad $\displaystyle\oint_{\partial D} F_1 \, dx = - \iint_D \frac{\partial F_1}{\partial y} \, dx \, dy$ para $D$ normal respecto del eje $x$, con $a \leq x \leq b$ y $g_1(x) \leq y \leq g_2(x)$. Por el **teorema de reducción** y por el **teorema fundamental del cálculo integral** aplicado a la variable $y$,
$$
\begin{aligned}
\iint_D \frac{\partial F_1}{\partial y} \, dx \, dy
&= \int_a^b \left( \int_{g_1(x)}^{g_2(x)} \frac{\partial F_1}{\partial y}(x, y) \, dy \right) dx \\[6pt]
&= \int_a^b \bigl( F_1(x, g_2(x)) - F_1(x, g_1(x)) \bigr) \, dx .
\end{aligned}
$$
El borde orientado positivamente está formado por la gráfica de $g_1$ recorrida de izquierda a derecha, el segmento vertical $x = b$, la gráfica de $g_2$ recorrida de derecha a izquierda y el segmento vertical $x = a$. En los dos segmentos verticales $x$ es constante, por lo que $dx = 0$ y la contribución a la integral de $F_1 \, dx$ es **nula**. En la gráfica de $g_1$, con parametrización $(x, g_1(x))$ y $x$ de $a$ a $b$, la integral vale $\displaystyle\int_a^b F_1(x, g_1(x)) \, dx$. En la gráfica de $g_2$, recorrida en sentido opuesto, vale $\displaystyle -\int_a^b F_1(x, g_2(x)) \, dx$. Al sumar los cuatro tramos se obtiene
$$
\oint_{\partial D} F_1 \, dx
= \int_a^b \bigl( F_1(x, g_1(x)) - F_1(x, g_2(x)) \bigr) \, dx
= - \iint_D \frac{\partial F_1}{\partial y} \, dx \, dy .
$$

::grafico{xmin=-0.4 xmax=4.4 ymin=-0.6 ymax=3.8 area="3+0.4*sin(1.5*x);0.5+0.3*(x-2)^2;0.5;3.5" curve="t,0.5+0.3*(t-2)^2,0.5,3.5;2.6,t,0.608,2.725;t,3+0.4*sin(1.5*t),0.5,3.5" segmenti="0.5,0,0.5,3.273;3.5,0,3.5,2.656" vettori="1.3,0.647,1.9,0.503;1.9,3.115,1.3,3.372" etichette="0.45,-0.45,a;3.45,-0.45,b;2.6,0.15,y = g₁(x);2.3,3.3,y = g₂(x)" titolo="Dominio normal respecto del eje $x$. El borde orientado positivamente recorre la gráfica de $g_1$ de izquierda a derecha y la gráfica de $g_2$ de derecha a izquierda. En los lados verticales $dx = 0$"}

El segundo paso consiste en demostrar la identidad $\displaystyle\oint_{\partial D} F_2 \, dy = \iint_D \frac{\partial F_2}{\partial x} \, dx \, dy$ para $D$ normal respecto del eje $y$. El cálculo es el mismo intercambiando los papeles de $x$ y $y$. El signo es el *opuesto* porque, con la orientación positiva del borde, la gráfica de la función que delimita el dominio por la derecha se recorre de abajo arriba. Al sumar las dos identidades se obtiene la tesis.
:::
::::

:::richiamo{titolo="Teorema de reducción para integrales dobles"}
Si $f$ es continua en el dominio normal $D = \{ (x,y) : a \leq x \leq b, \ g_1(x) \leq y \leq g_2(x) \}$, entonces la integral doble de $f$ sobre $D$ es igual a la **integral iterada** $\displaystyle\int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y) \, dy \right) dx$.
:::

:::osservazione
El **teorema de Green** explica la relación entre la irrotacionalidad y las circulaciones. Si $F$ es irrotacional, el integrando $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y}$ es nulo, por lo que la circulación a lo largo del borde de todo dominio regular contenido junto con su interior en el dominio del campo es nula. Para el campo de rotación, la circulación a lo largo de la circunferencia unitaria vale $2\pi$ y el teorema de Green *no* se aplica al disco unitario, puesto que el campo no está definido en el origen. Las dos afirmaciones son **coherentes**.
:::

## Áreas mediante la fórmula de Green

::::proposizione{#area-con-green titolo="Fórmulas del área"}
Sea $D$ un dominio regular con borde orientado positivamente. El área de $D$ se calcula con *cualquiera* de las tres integrales de línea
$$
\operatorname{area}(D)
= \oint_{\partial D} x \, dy
= - \oint_{\partial D} y \, dx
= \frac{1}{2} \oint_{\partial D} ( x \, dy - y \, dx ) .
$$
Las fórmulas son útiles cuando se conoce el borde en forma paramétrica y resulta difícil describir el dominio en coordenadas cartesianas, como ocurre con la elipse o con las curvas cerradas dadas por $x = x(t)$, $y = y(t)$. La tercera fórmula suele ser la más cómoda para los bordes parametrizados mediante el seno y el coseno, puesto que en su integrando aparece la suma $\cos^2 t + \sin^2 t = 1$, como en la elipse.

:::dimostrazione
Se aplica el **teorema de Green** a tres campos. Para $F = (0, x)$ el integrando de la integral doble es $\dfrac{\partial F_2}{\partial x} - \dfrac{\partial F_1}{\partial y} = 1$, por lo que la circulación de $x \, dy$ es la integral doble de la constante $1$, es decir, el área. Para $F = (-y, 0)$ el integrando sigue siendo $1$, por lo que $-\oint y \, dx$ también es el área. La tercera fórmula es la **media aritmética** de las dos primeras.
:::
::::

:::esempio{titolo="Área de la elipse"}
La elipse de semiejes $a$ y $b$ tiene borde $r(t) = (a \cos t, \, b \sin t)$ con $t \in [0, 2\pi]$, recorrido en sentido antihorario. Con la tercera fórmula,
$$
\begin{aligned}
\operatorname{area}
&= \frac{1}{2} \int_0^{2\pi} \bigl( a \cos t \cdot b \cos t - b \sin t \cdot (-a \sin t) \bigr) \, dt \\[6pt]
&= \frac{ab}{2} \int_0^{2\pi} (\cos^2 t + \sin^2 t) \, dt = \pi a b .
\end{aligned}
$$
Para $a = b = R$ se obtiene de nuevo el **área del disco** $\pi R^2$.
:::
