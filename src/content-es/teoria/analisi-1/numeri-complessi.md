---
titolo: Números complejos
sommario: Qué son los números complejos, cómo se representan en forma algebraica, trigonométrica y exponencial, cómo se calculan potencias y raíces y cómo se resuelven ecuaciones en el cuerpo de los números complejos.
---

## Definición y forma algebraica

:::definizione{#numero-complesso titolo="Número complejo"}
Un **número complejo** es un par ordenado $(a, b)$ de números reales, con la suma y el producto definidos por
$$
\begin{gathered}
(a, b) + (c, d) = (a + c,\; b + d), \\[4pt]
(a, b) \cdot (c, d) = (ac - bd,\; ad + bc).
\end{gathered}
$$
El conjunto de los números complejos se denota por $\mathbb{C}$. Si se toma $i = (0, 1)$, de la definición de producto se deduce $i^2 = (0,1) \cdot (0,1) = (-1, 0)$, y al identificar $(a, 0)$ con el número real $a$ se obtiene la expresión
$$
z = (a, b) = a + i b, \qquad i^2 = -1 ,
$$
llamada **forma algebraica**. En forma algebraica se opera como con los polinomios en $i$, sustituyendo $i^2$ por $-1$ *cada vez* que aparece.
:::

:::definizione{#parte-reale-immaginaria titolo="Parte real y parte imaginaria"}
Para $z = a + ib$ con $a, b \in \mathbb{R}$ se define
$$
\operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b .
$$
La parte imaginaria es el número real $b$, *no* $ib$. Dos números complejos son **iguales** *si y solo si* tienen la misma parte real y la misma parte imaginaria. En esta propiedad se basa la resolución de ecuaciones mediante la sustitución $z = x + iy$, ya que una igualdad en $\mathbb{C}$ equivale a un **sistema de dos igualdades** en $\mathbb{R}$.
:::

:::osservazione
En $\mathbb{C}$ *no* se define ninguna **relación de orden** compatible con las operaciones, por lo que expresiones como $z_1 < z_2$ carecen de sentido entre números complejos no reales. Las desigualdades en $\mathbb{C}$ siempre se refieren a **cantidades reales**, como el módulo o la parte real.
:::

## Operaciones

:::definizione{#operazioni titolo="Suma, producto, inverso y cociente"}
Para $z = a + ib$ y $w = c + id$ se tiene
$$
\begin{gathered}
z + w = (a + c) + i(b + d), \\[4pt]
z \cdot w = (ac - bd) + i(ad + bc), \\[6pt]
\frac{1}{z} = \frac{a - ib}{a^2 + b^2} \quad (z \neq 0), \qquad
\frac{z}{w} = z \cdot \frac{1}{w} \quad (w \neq 0).
\end{gathered}
$$
El producto se obtiene desarrollando $(a + ib)(c + id)$ mediante la propiedad distributiva y efectuando la sustitución $i^2 = -1$. Para calcular el inverso y el cociente, se multiplican el numerador y el denominador por $c - id$, llamado **conjugado** del denominador $c + id$, de modo que el denominador se convierte en el número real $(c + id)(c - id) = c^2 + d^2$. Con estas operaciones, $\mathbb{C}$ es un **cuerpo** en el que se cumplen las mismas reglas algebraicas que en $\mathbb{R}$.
:::

:::esempio{titolo="Cociente en forma algebraica"}
$$
\frac{2 + i}{1 - 3i}
= \frac{(2 + i)(1 + 3i)}{(1 - 3i)(1 + 3i)}
= \frac{2 + 6i + i + 3i^2}{1 + 9}
= \frac{-1 + 7i}{10}
= -\frac{1}{10} + \frac{7}{10}\, i
$$
Se multiplican el numerador y el denominador por $1 + 3i$, conjugado del denominador. En el denominador se obtiene $1^2 + 3^2 = 10$, que es **real**, por lo que el resultado se descompone en parte real y parte imaginaria.
:::

## Conjugado

:::definizione{#coniugato titolo="Conjugado y sus propiedades"}
El **conjugado** de $z = a + ib$ es
$$
\bar{z} = a - ib .
$$
Para cualesquiera $z, w \in \mathbb{C}$ se cumplen las igualdades
$$
\begin{gathered}
\overline{z + w} = \bar{z} + \bar{w}, \qquad \overline{z \cdot w} = \bar{z} \cdot \bar{w}, \qquad \overline{\bar{z}} = z, \\[6pt]
z + \bar{z} = 2 \operatorname{Re}(z), \qquad z - \bar{z} = 2i \operatorname{Im}(z),
\end{gathered}
$$
y, además, $z = \bar{z}$ *si y solo si* $z$ es **real**. El conjugado permite convertir los denominadores en números reales y extraer la parte real y la parte imaginaria. También aparece en las ecuaciones con $\bar{z}$, que se resuelven tomando $z = x + iy$.
:::

:::definizione{#modulo titolo="Módulo y sus propiedades"}
El **módulo** de $z = a + ib$ es el número real
$$
|z| = \sqrt{a^2 + b^2} \geq 0 ,
$$
que se anula *solo* para $z = 0$. Para cualesquiera $z, w \in \mathbb{C}$ se cumplen las relaciones
$$
\begin{gathered}
z \cdot \bar{z} = |z|^2, \qquad |z \cdot w| = |z| \, |w|, \qquad \left| \frac{z}{w} \right| = \frac{|z|}{|w|} \ \ (w \neq 0), \\[6pt]
|z + w| \leq |z| + |w| \quad \text{(desigualdad triangular)}.
\end{gathered}
$$
La identidad $z \bar{z} = |z|^2$ se comprueba mediante el cálculo $(a + ib)(a - ib) = a^2 + b^2$. De ella se deducen la **fórmula del inverso**, $\dfrac{1}{z} = \dfrac{\bar{z}}{|z|^2}$, y la **propiedad multiplicativa del módulo**, $|zw|^2 = zw \, \overline{zw} = z \bar{z} \, w \bar{w} = |z|^2 |w|^2$. En el módulo se basan la forma trigonométrica y los lugares geométricos del plano descritos por ecuaciones como $|z - z_0| = r$.
:::

## Plano de Gauss

:::definizione{#piano-di-gauss titolo="Plano de Gauss"}
El número $z = a + ib$ se representa en el plano cartesiano mediante el punto de coordenadas $(a, b)$. El eje de abscisas contiene los números reales y el eje de ordenadas, los números imaginarios puros $ib$. Con esta identificación

- la suma $z + w$ es la suma de los vectores que unen el origen con los puntos $z$ y $w$ (**regla del paralelogramo**),
- el módulo $|z|$ es la **distancia** del punto $z$ al origen y $|z - w|$ es la distancia entre los puntos $z$ y $w$,
- el conjugado $\bar{z}$ es el **simétrico** de $z$ respecto del eje real.

La interpretación de $|z - w|$ como distancia permite expresar las ecuaciones e inecuaciones con módulos en términos de lugares geométricos. Así, $|z - z_0| = r$ es la circunferencia de centro $z_0$ y radio $r$, $|z - z_0| \leq r$ es el disco cerrado correspondiente y $|z - z_1| = |z - z_2|$ es la mediatriz del segmento de extremos $z_1$ y $z_2$.

::grafico{xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 nomi="Re,Im" vettori="0,0,3,1,z;0,0,1,2,w;0,0,4,3,z + w" segmenti="3,1,4,3;1,2,4,3" titolo="Regla del paralelogramo. Para $z = 3 + i$ y $w = 1 + 2i$, la suma $z + w = 4 + 3i$ es la diagonal del paralelogramo de lados $z$ y $w$"}

::grafico{xmin=-1 xmax=4.5 ymin=-1 ymax=5 uguale=1 nomi="Re,Im" vettori="0,0,3,4,z" segmenti="3,0,3,4;0,4,3,4" titolo="El módulo de $z = 3 + 4i$ es la distancia del punto $(3, 4)$ al origen, por lo que $|z| = \sqrt{3^2 + 4^2} = 5$"}

::grafico{xmin=-1 xmax=4.5 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" vettori="0,0,3,2,z;0,0,3,-2,z̄" segmenti="3,2,3,-2" titolo="El conjugado $\bar{z} = 3 - 2i$ es el simétrico de $z = 3 + 2i$ respecto del eje real"}

:::

:::esempio
$|z - i| = 2$ es la circunferencia de centro $(0, 1)$ y radio $2$. Si se toma $z = x + iy$, la ecuación se convierte en $\sqrt{x^2 + (y - 1)^2} = 2$, es decir, $x^2 + (y - 1)^2 = 4$, que es la **ecuación cartesiana** de la misma circunferencia.

::grafico{curve="2*cos(t),1+2*sin(t),0,6.29" xmin=-3 xmax=3 ymin=-1.5 ymax=3.5 uguale=1 nomi="Re,Im" punti="0,1,pieno,i" segmenti="0,1,2,1" titolo="Para $|z - i| = 2$, los puntos que distan $2$ del punto $i$ forman la circunferencia de centro $(0, 1)$ y radio $2$"}

:::

## Forma trigonométrica

:::definizione{#forma-trigonometrica titolo="Forma trigonométrica y argumento"}
Todo $z = a + ib \neq 0$ se escribe en la forma
$$
z = \rho \, (\cos\theta + i \sin\theta), \qquad \rho = |z| = \sqrt{a^2 + b^2},
$$
donde $\theta$, llamado **argumento** de $z$, es el ángulo que forma el vector de $z$ con el semieje real positivo y queda determinado por $\cos\theta = \dfrac{a}{\rho}$ y $\sin\theta = \dfrac{b}{\rho}$ salvo múltiplos de $2\pi$. El **argumento principal** es el valor $\theta \in (-\pi, \pi]$. Para $a \neq 0$ se obtiene a partir del arcotangente de $\dfrac{b}{a}$ aplicando la corrección correspondiente al cuadrante según la fórmula
$$
\theta =
\begin{cases}
\arctan \dfrac{b}{a} & \text{si } a > 0 \\[10pt]
\arctan \dfrac{b}{a} + \pi & \text{si } a < 0,\ b \geq 0 \\[10pt]
\arctan \dfrac{b}{a} - \pi & \text{si } a < 0,\ b < 0 \\[10pt]
\dfrac{\pi}{2} & \text{si } a = 0,\ b > 0 \\[10pt]
-\dfrac{\pi}{2} & \text{si } a = 0,\ b < 0
\end{cases}
$$
La corrección es necesaria porque el arcotangente devuelve *solo* ángulos de $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, es decir, los correspondientes a puntos con parte real positiva. La forma trigonométrica es la representación adecuada para productos, potencias y raíces.
:::

:::esempio{titolo="Forma trigonométrica de un número del segundo cuadrante"}
Para $z = -1 + i$, el módulo es $\rho = \sqrt{1 + 1} = \sqrt{2}$. Como $a = -1 < 0$ y $b = 1 \geq 0$, el argumento principal es $\theta = \arctan(-1) + \pi = -\dfrac{\pi}{4} + \pi = \dfrac{3\pi}{4}$, por lo que
$$
z = \sqrt{2} \left( \cos \frac{3\pi}{4} + i \sin \frac{3\pi}{4} \right).
$$

::grafico{curve="0.35*cos(t),0.35*sin(t),0,2.356" xmin=-2 xmax=1.5 ymin=-0.8 ymax=1.8 uguale=1 nomi="Re,Im" vettori="0,0,-1,1,z" segmenti="-1,0,-1,1;0,1,-1,1" etichette="0.12,0.5,θ" titolo="$z = -1 + i$ tiene módulo $\sqrt{2}$ y argumento principal $\theta = \dfrac{3\pi}{4}$"}

:::

:::teorema{#prodotto-quoziente-trigonometrico titolo="Producto y cociente en forma trigonométrica"}
Si $z = \rho (\cos\theta + i \sin\theta)$ y $w = \sigma (\cos\varphi + i \sin\varphi)$ con $\rho, \sigma > 0$, entonces
$$
\begin{gathered}
z \cdot w = \rho \sigma \, \bigl( \cos(\theta + \varphi) + i \sin(\theta + \varphi) \bigr), \\[6pt]
\frac{z}{w} = \frac{\rho}{\sigma} \, \bigl( \cos(\theta - \varphi) + i \sin(\theta - \varphi) \bigr).
\end{gathered}
$$
En el producto, los módulos se **multiplican** y los argumentos se **suman**. En el cociente, los módulos se dividen y los argumentos se restan. La fórmula del producto se obtiene desarrollando el producto de las dos formas trigonométricas y aplicando las fórmulas de adición del seno y del coseno. La del cociente se deduce aplicando la del producto a $\dfrac{z}{w}$ y $w$. Multiplicar por $w$ equivale, por tanto, a efectuar un giro de ángulo $\varphi$ y una dilatación de factor $\sigma$. Esta **interpretación geométrica** permite calcular las potencias de forma inmediata.

::grafico{xmin=-1 xmax=3 ymin=-0.8 ymax=3.5 uguale=1 nomi="Re,Im" vettori="0,0,2,1,z;0,0,1,1,w;0,0,1,3,zw" titolo="Para $z = 2 + i$ y $w = 1 + i$, este último de módulo $\sqrt{2}$ y argumento $\dfrac{\pi}{4}$, el producto $zw = 1 + 3i$ corresponde a $z$ girado un ángulo de $\dfrac{\pi}{4}$, con módulo $\sqrt{5} \cdot \sqrt{2} = \sqrt{10}$"}

:::

::::teorema{#de-moivre titolo="Fórmula de De Moivre"}
Para todo $\rho > 0$, $\theta \in \mathbb{R}$ y $n \in \mathbb{N}$, con $n \geq 1$, se cumple
$$
\bigl( \rho (\cos\theta + i \sin\theta) \bigr)^n = \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr).
$$
Reduce el cálculo de una potencia a la **multiplicación del argumento** por $n$. Para calcular $z^{10}$ basta con conocer la forma trigonométrica de $z$, en lugar de efectuar nueve productos sucesivos. Se utiliza para calcular potencias de exponente elevado y es el punto de partida para las raíces $n$-ésimas.

::grafico{xmin=-4.6 xmax=1.8 ymin=-0.8 ymax=2.8 uguale=1 nomi="Re,Im" vettori="0,0,1,1,z;0,0,0,2,z²;0,0,-2,2,z³;0,0,-4,0,z⁴" titolo="Entre las potencias de $z = 1 + i$ se tienen $z^2 = 2i$, $z^3 = -2 + 2i$, $z^4 = -4$. En cada paso, el módulo se multiplica por $\sqrt{2}$ y el argumento aumenta en $\dfrac{\pi}{4}$"}

:::dimostrazione
Se procede por **inducción** sobre $n$. Para $n = 1$, la fórmula afirma que $z^1 = \rho(\cos\theta + i\sin\theta)$, que es la forma trigonométrica de $z$, por lo que se verifica el caso base. Supóngase que la fórmula es cierta para $n$. Entonces
$$
\begin{aligned}
z^{n+1} &= z^n \cdot z \\[6pt]
&= \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr) \cdot \rho \, (\cos\theta + i \sin\theta) \\[6pt]
&= \rho^{n+1} \bigl( \cos(n\theta + \theta) + i \sin(n\theta + \theta) \bigr) \\[6pt]
&= \rho^{n+1} \bigl( \cos((n+1)\theta) + i \sin((n+1)\theta) \bigr),
\end{aligned}
$$
donde en el tercer paso se aplica la **fórmula del producto** en forma trigonométrica. La fórmula se cumple para $n + 1$, por lo que, por inducción, se cumple para *todo* $n \geq 1$.
:::
::::

:::richiamo{titolo="Producto en forma trigonométrica"}
Si $z = \rho(\cos\theta + i\sin\theta)$ y $w = \sigma(\cos\varphi + i\sin\varphi)$, entonces $z w = \rho\sigma \bigl( \cos(\theta + \varphi) + i \sin(\theta + \varphi) \bigr)$.
:::

## Forma exponencial

:::definizione{#forma-esponenziale titolo="Fórmula de Euler y forma exponencial"}
Para $\theta \in \mathbb{R}$ se define
$$
e^{i\theta} = \cos\theta + i \sin\theta
$$
(**fórmula de Euler**). Entonces todo $z \neq 0$ se escribe en **forma exponencial**
$$
z = \rho \, e^{i\theta}, \qquad \rho = |z|, \quad \theta = \arg z .
$$
La definición es coherente con las propiedades de las potencias, ya que del producto en forma trigonométrica se deduce $e^{i\theta} e^{i\varphi} = e^{i(\theta + \varphi)}$ y la fórmula de De Moivre se convierte en $\left( \rho e^{i\theta} \right)^n = \rho^n e^{in\theta}$. La forma exponencial es la más compacta para productos, cocientes, potencias y raíces. Además, $e^{i\theta} = e^{i\varphi}$ *si y solo si* $\theta - \varphi$ es un múltiplo entero de $2\pi$, y esta propiedad da lugar a las $n$ soluciones de las ecuaciones $z^n = w$.
:::

:::esempio
$e^{i\pi} = \cos\pi + i\sin\pi = -1$ e $i = e^{i\frac{\pi}{2}}$. El número $z = \sqrt{2}\, e^{\,i\frac{3\pi}{4}}$ es el número $-1 + i$ del ejemplo sobre la forma trigonométrica, escrito en forma exponencial.
:::

## Raíces n-ésimas

::::teorema{#radici-n-esime titolo="Raíces n-ésimas de un número complejo"}
Sean $w = \sigma \, e^{i\varphi} \neq 0$ y $n \geq 1$ entero. La ecuación $z^n = w$ tiene *exactamente* $n$ soluciones distintas dadas por
$$
z_k = \sqrt[n]{\sigma} \; e^{\,i \left( \frac{\varphi + 2k\pi}{n} \right)}, \qquad k = 0, 1, \dots, n - 1 .
$$
Las $n$ raíces tienen *todas* el mismo módulo $\sqrt[n]{\sigma}$ y sus argumentos consecutivos difieren en $\dfrac{2\pi}{n}$. En el plano de Gauss son los vértices de un **polígono regular** de $n$ lados inscrito en la circunferencia con centro en el origen y radio $\sqrt[n]{\sigma}$. Conocida una raíz, las demás se obtienen mediante giros sucesivos de ángulo $\dfrac{2\pi}{n}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.4 uguale=1 nomi="Re,Im" punti="2,0,pieno,z₀;0.618,1.902,pieno,z₁;-1.618,1.176,pieno,z₂;-1.618,-1.176,pieno,z₃;0.618,-1.902,pieno,z₄" segmenti="2,0,0.618,1.902;0.618,1.902,-1.618,1.176;-1.618,1.176,-1.618,-1.176;-1.618,-1.176,0.618,-1.902;0.618,-1.902,2,0" titolo="Las raíces quintas de $32$ son $z_k = 2\, e^{\,i \frac{2k\pi}{5}}$ con $k = 0, \dots, 4$, vértices de un pentágono regular inscrito en la circunferencia de radio $2$"}

:::dimostrazione
Si se toma $z = \rho \, e^{i\theta}$ con $\rho > 0$, por la **fórmula de De Moivre** la ecuación $z^n = w$ equivale a $\rho^n e^{in\theta} = \sigma e^{i\varphi}$, es decir, al sistema
$$
\begin{cases}
\rho^n = \sigma \\[4pt]
n\theta = \varphi + 2k\pi, \quad k \in \mathbb{Z} .
\end{cases}
$$
De la primera ecuación, puesto que $\rho$ y $\sigma$ son números reales positivos, se deduce $\rho = \sqrt[n]{\sigma}$, y de la segunda, $\theta = \dfrac{\varphi + 2k\pi}{n}$. Dos valores $k$ y $k'$ dan la misma solución *si y solo si* los respectivos argumentos difieren en un múltiplo de $2\pi$, es decir, si $k - k'$ es múltiplo de $n$. Por tanto, los valores $k = 0, 1, \dots, n-1$ dan $n$ soluciones **distintas** dos a dos, y cualquier otro valor de $k$ repite una de ellas.
:::
::::

:::definizione{#radici-unita titolo="Raíces n-ésimas de la unidad"}
Las soluciones de $z^n = 1$ son
$$
z_k = e^{\,i \frac{2k\pi}{n}}, \qquad k = 0, 1, \dots, n - 1 :
$$
vértices del polígono regular de $n$ lados inscrito en la **circunferencia unitaria**, con un vértice en $z_0 = 1$. Para $n = 4$, las raíces son $1, i, -1, -i$. Al multiplicar una raíz $n$-ésima cualquiera de $w$ por las $n$ raíces de la unidad se obtienen *todas* las raíces $n$-ésimas de $w$.

::grafico{curve="cos(t),sin(t),0,6.29" xmin=-1.6 xmax=1.6 ymin=-1.4 ymax=1.4 uguale=1 nomi="Re,Im" punti="1,0,pieno,1;0,1,pieno,i;-1,0,pieno,−1;0,-1,pieno,−i" segmenti="1,0,0,1;0,1,-1,0;-1,0,0,-1;0,-1,1,0" titolo="Las raíces cuartas de la unidad $1$, $i$, $-1$, $-i$ son los vértices de un cuadrado inscrito en la circunferencia unitaria"}

:::

## Ecuaciones en el cuerpo de los números complejos

:::teorema{#equazioni-secondo-grado titolo="Ecuaciones de segundo grado con coeficientes reales"}
La ecuación $a z^2 + b z + c = 0$ con $a, b, c \in \mathbb{R}$, $a \neq 0$ y discriminante $\Delta = b^2 - 4ac < 0$ tiene las dos **soluciones complejas conjugadas**
$$
z = \frac{-b \pm i \sqrt{-\Delta}}{2a} .
$$
La fórmula se deduce al **completar el cuadrado**, a partir de $\left( z + \dfrac{b}{2a} \right)^2 = \dfrac{\Delta}{4a^2} < 0$ y del hecho de que los números complejos cuyo cuadrado es el número real negativo $t$ son $\pm i\sqrt{-t}$. Por tanto, en $\mathbb{C}$ toda ecuación de segundo grado con coeficientes reales tiene **dos soluciones**, contadas con su multiplicidad.
:::

:::esempio
Para $z^2 - 2z + 5 = 0$, el discriminante es $\Delta = 4 - 20 = -16 < 0$, por lo que
$$
z = \frac{2 \pm i \sqrt{16}}{2} = 1 \pm 2i .
$$
Las dos soluciones son **conjugadas**, como ocurre *siempre* con los polinomios de coeficientes reales.
:::

:::definizione{#equazioni-in-c titolo="Ecuaciones con conjugado y módulo"}
Una ecuación en la que aparecen $\bar{z}$, $|z|$, $\operatorname{Re}(z)$ o $\operatorname{Im}(z)$ *no* es algebraica en la única variable $z$ y se resuelve tomando $z = x + iy$ con $x, y \in \mathbb{R}$. Al sustituir $\bar{z} = x - iy$ y $|z| = \sqrt{x^2 + y^2}$, la ecuación se descompone en **parte real y parte imaginaria** y se convierte en el sistema
$$
\begin{cases}
\operatorname{Re}(\text{primer miembro}) = \operatorname{Re}(\text{segundo miembro}) \\[4pt]
\operatorname{Im}(\text{primer miembro}) = \operatorname{Im}(\text{segundo miembro})
\end{cases}
$$
de dos **ecuaciones reales** con incógnitas $x$ e $y$. En cambio, las ecuaciones de la forma $z^n = w$ se resuelven mediante la fórmula de las raíces $n$-ésimas, *sin* recurrir a $x$ e $y$.
:::

:::esempio
Para $z + 2\bar{z} = 3 + i$, si se toma $z = x + iy$, el primer miembro es $x + iy + 2(x - iy) = 3x - iy$, por lo que la ecuación equivale al sistema
$$
\begin{cases}
3x = 3 \\[4pt]
-y = 1
\end{cases}
$$
de donde se obtiene $x = 1$, $y = -1$, es decir, $z = 1 - i$.
:::

## Teorema fundamental del álgebra

:::teorema{#teorema-fondamentale-algebra titolo="Teorema fundamental del álgebra"}
Todo polinomio $p(z) = a_n z^n + \dots + a_1 z + a_0$ con coeficientes complejos, de grado $n \geq 1$, tiene *al menos una* raíz en $\mathbb{C}$. Al aplicar repetidamente la división por $z - z_0$ se deduce que $p$ tiene *exactamente* $n$ raíces contadas con multiplicidad y se **factoriza** en la forma
$$
p(z) = a_n (z - z_1)(z - z_2) \cdots (z - z_n).
$$
En $\mathbb{C}$, a diferencia de lo que ocurre en $\mathbb{R}$, ninguna ecuación polinómica queda **sin soluciones**, pues el grado determina el número de raíces. La demostración requiere herramientas del análisis complejo y se da por supuesta.
:::

::::teorema{#radici-coniugate titolo="Raíces complejas conjugadas de los polinomios reales"}
Si $p$ es un polinomio con coeficientes reales y $z_0 \in \mathbb{C}$ es una de sus raíces, entonces $\bar{z}_0$ también es **raíz** de $p$, con la *misma* multiplicidad. Por tanto, las raíces no reales de un polinomio real aparecen en **pares conjugados**. En particular, un polinomio real de grado impar tiene *al menos una* raíz real.

:::dimostrazione
Sea $p(z) = a_n z^n + \dots + a_1 z + a_0$ con $a_k \in \mathbb{R}$ para todo $k$ y sea $p(z_0) = 0$. Como el conjugado de una suma es la suma de los conjugados y el conjugado de un producto es el producto de los conjugados, se tiene $\overline{z_0^{\,k}} = \bar{z}_0^{\,k}$ y, por tanto,
$$
\begin{aligned}
p(\bar{z}_0) &= \sum_{k=0}^{n} a_k \, \bar{z}_0^{\,k}
= \sum_{k=0}^{n} \overline{a_k} \; \overline{z_0^{\,k}} \\[6pt]
&= \overline{ \sum_{k=0}^{n} a_k \, z_0^{\,k} }
= \overline{p(z_0)} = \bar{0} = 0 ,
\end{aligned}
$$
donde en el segundo paso se usa $\overline{a_k} = a_k$, ya que los coeficientes son reales. Por tanto, $\bar{z}_0$ es **raíz** de $p$. En cuanto a la multiplicidad, si $z_0$ tiene multiplicidad $m$, entonces $p(z) = (z - z_0)^m q(z)$ con $q(z_0) \neq 0$. Al conjugar los coeficientes de la factorización se obtiene que $\bar{z}_0$ tiene **multiplicidad** $m$ en el polinomio conjugado, que coincide con $p$ porque los coeficientes son reales.
:::
::::

:::richiamo{titolo="Conjugado y operaciones"}
Para cualesquiera $z, w \in \mathbb{C}$ se cumple que $\overline{z + w} = \bar{z} + \bar{w}$ y $\overline{z \cdot w} = \bar{z} \cdot \bar{w}$. Además, $\bar{z} = z$ si y solo si $z$ es real.
:::

:::teorema{#fattorizzazione-reale titolo="Factorización real de los polinomios"}
Todo polinomio con coeficientes reales de grado $n \geq 1$ se factoriza en $\mathbb{R}$ como producto de **factores de primer grado** y **factores de segundo grado** con discriminante negativo. Esta factorización se obtiene a partir de la compleja emparejando cada raíz no real $z_0 = \alpha + i\beta$ con su **conjugada**. El producto
$$
(z - z_0)(z - \bar{z}_0) = z^2 - 2\alpha z + (\alpha^2 + \beta^2)
$$
tiene coeficientes reales y discriminante $4\alpha^2 - 4(\alpha^2 + \beta^2) = -4\beta^2 < 0$. Esta factorización se utiliza en la integración de funciones racionales, donde los factores irreducibles de segundo grado dan lugar a los términos con logaritmo y arcotangente.
:::

:::esempio
Para $p(z) = z^4 - 16$, las raíces son las raíces cuartas de $16$, es decir, $2, 2i, -2, -2i$. Al emparejar las raíces conjugadas $2i$ y $-2i$ se obtiene la **factorización real**
$$
z^4 - 16 = (z - 2)(z + 2)(z^2 + 4).
$$
El factor $z^2 + 4$ tiene discriminante negativo y en $\mathbb{R}$ **no se puede descomponer** más.
:::
