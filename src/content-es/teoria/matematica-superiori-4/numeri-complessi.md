---
titolo: "Números complejos"
sommario: "Qué son los números complejos y cómo se opera con ellos en forma algebraica, trigonométrica y exponencial, cómo se representan en el plano de Gauss, cómo se calculan potencias y raíces con la fórmula de De Moivre y cómo se resuelven las ecuaciones de segundo grado con discriminante negativo."
---

## Unidad imaginaria y forma algebraica

:::definizione{#unita-immaginaria titolo="Unidad imaginaria"}
La ecuación $x^2 + 1 = 0$ no tiene soluciones reales, porque el cuadrado de un número real nunca es negativo y, por tanto, $x^2 + 1 \geq 1$. Para resolver ecuaciones de este tipo se introduce un número nuevo que no es real. Se llama **unidad imaginaria** al número $i$ tal que
$$
i^2 = -1 .
$$
Con este número, la ecuación $x^2 + 1 = 0$ tiene la solución $x = i$ y también la solución $x = -i$, porque $(-i)^2 = (-1)^2 \cdot i^2 = -1$. Del mismo modo, la ecuación $x^2 = -9$ tiene las soluciones $3i$ y $-3i$, porque $(3i)^2 = 9i^2 = -9$.
:::

:::definizione{#forma-algebrica titolo="Número complejo en forma algebraica"}
Un **número complejo** es una expresión del tipo
$$
z = a + bi ,
\qquad
\text{con } a, b \in \mathbb{R} .
$$
El número real $a$ se llama **parte real** de $z$ y se denota por $\operatorname{Re} z$. El número real $b$ se llama **parte imaginaria** y se denota por $\operatorname{Im} z$. La expresión $a + bi$ se llama **forma algebraica** de $z$ y el conjunto de los números complejos se denota por $\mathbb{C}$.

Por ejemplo, $z = 4 - 3i$ tiene $\operatorname{Re} z = 4$ y $\operatorname{Im} z = -3$. La parte imaginaria es el coeficiente de $i$, por lo que es el número real $-3$, sin la $i$.

- Si $b = 0$, el número $z = a$ es real. Por tanto, todo número real es también un número complejo y $\mathbb{R}$ está contenido en $\mathbb{C}$.
- Si $a = 0$ y $b \neq 0$, el número $z = bi$ se llama **imaginario puro**, como $5i$ o $-\dfrac{i}{2}$.
:::

:::definizione{#uguaglianza titolo="Igualdad de dos números complejos"}
Dos números complejos son iguales cuando tienen la misma parte real y la misma parte imaginaria.
$$
a + bi = c + di
\iff
\begin{cases}
a = c \\[4pt]
b = d
\end{cases}
$$
Una igualdad entre números complejos equivale, por tanto, a dos igualdades entre números reales y sirve para determinar dos incógnitas reales. Por ejemplo, la igualdad $(x - 1) + 6i = 3 + 2y\,i$, con $x$ y $y$ reales, equivale al sistema
$$
\begin{cases}
x - 1 = 3 \\
6 = 2y
\end{cases}
$$
de donde $x = 4$ y $y = 3$. En particular, $a + bi = 0$ si y solo si $a = 0$ y $b = 0$.
:::

:::attenzione
En los números complejos no se puede definir un orden total compatible con las operaciones y expresiones como $i > 0$ o $2 + i < 3$ carecen de sentido. Si se cumpliera $i > 0$, al multiplicar por el número positivo $i$ se obtendría $i \cdot i > 0$, es decir, $-1 > 0$, lo que es falso. Si se cumpliera $i < 0$, entonces $-i > 0$ y, al multiplicar por $-i$, se obtendría $(-i)^2 > 0$, es decir, de nuevo $-1 > 0$. Por tanto, las desigualdades solo se escriben entre números reales, como las partes reales, las partes imaginarias y los módulos.
:::

## Operaciones en forma algebraica

:::teorema{#somma-prodotto titolo="Suma, diferencia y producto"}
Las operaciones entre números complejos siguen las reglas del cálculo algebraico, tratando $i$ como una letra y sustituyendo $i^2$ por $-1$ cada vez que aparece. Para $z = a + bi$ y $w = c + di$ se obtiene
$$
\begin{aligned}
z + w &= (a + c) + (b + d)\,i , \\[6pt]
z - w &= (a - c) + (b - d)\,i , \\[6pt]
z \cdot w &= (ac - bd) + (ad + bc)\,i .
\end{aligned}
$$
La fórmula del producto se deduce de la propiedad distributiva. En efecto, $(a + bi)(c + di) = ac + adi + bci + bd\,i^2$ y, como $i^2 = -1$, el término $bd\,i^2$ se convierte en $-bd$. Por ejemplo,
$$
(2 + 3i)(1 - 2i) = 2 - 4i + 3i - 6i^2 = 2 - i + 6 = 8 - i .
$$
Las operaciones así definidas tienen las mismas propiedades que las operaciones entre números reales (conmutativa, asociativa y distributiva), por lo que también se cumplen las identidades notables. Por ejemplo, $(1 + i)^2 = 1 + 2i + i^2 = 2i$ y $(3 + i)(3 - i) = 9 - i^2 = 10$.
:::

:::teorema{#potenze-di-i titolo="Potencias de la unidad imaginaria"}
Las potencias de $i$ con exponente natural se repiten cada cuatro exponentes.
$$
i^0 = 1 ,
\qquad
i^1 = i ,
\qquad
i^2 = -1 ,
\qquad
i^3 = i^2 \cdot i = -i ,
\qquad
i^4 = i^2 \cdot i^2 = 1 .
$$
Como $i^4 = 1$, para todo número natural $n$ se cumple $i^{n + 4} = i^n \cdot i^4 = i^n$. Para calcular $i^n$ se divide, por tanto, $n$ entre $4$. Si $r$ es el resto, entonces $i^n = i^r$. Por ejemplo, $27 = 4 \cdot 6 + 3$, de modo que $i^{27} = i^3 = -i$. También $2026 = 4 \cdot 506 + 2$, de modo que $i^{2026} = i^2 = -1$.
:::

:::esempio{titolo="Cubo de un binomio"}
Calculamos $(2 - i)^3$ con la fórmula del cubo de un binomio, $(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$.
$$
\begin{aligned}
(2 - i)^3 &= 8 - 3 \cdot 4 \cdot i + 3 \cdot 2 \cdot i^2 - i^3 \\[6pt]
&= 8 - 12i - 6 + i \\[6pt]
&= 2 - 11i .
\end{aligned}
$$
En el segundo paso se han usado $i^2 = -1$ y $i^3 = -i$, por lo que $-i^3 = i$.
:::

## Conjugado y cociente

:::definizione{#coniugato titolo="Número complejo conjugado"}
El **conjugado** del número $z = a + bi$ es el número que tiene la misma parte real y la parte imaginaria opuesta.
$$
\bar z = a - bi .
$$
Por ejemplo, el conjugado de $3 + 2i$ es $3 - 2i$, el conjugado de $-5i$ es $5i$ y el conjugado de un número real es el propio número. El conjugado permite transformar un número complejo en un número real mediante una multiplicación y, por este motivo, se utiliza para calcular cocientes.
:::

::::teorema{#proprieta-coniugato titolo="Propiedades del conjugado"}
Para todo $z = a + bi$ y todo $w$ de $\mathbb{C}$ se cumplen las igualdades
$$
z + \bar z = 2a ,
\qquad
z \cdot \bar z = a^2 + b^2 ,
\qquad
\overline{z + w} = \bar z + \bar w ,
\qquad
\overline{z \cdot w} = \bar z \cdot \bar w .
$$
Las dos primeras igualdades indican que la suma y el producto de un número complejo y su conjugado son números **reales**. En particular, el producto es positivo si $z \neq 0$. Para $z = 3 + 2i$ se tiene $z + \bar z = 6$ y $z \cdot \bar z = 9 + 4 = 13$. Las dos últimas igualdades indican que el conjugado de una suma o de un producto se calcula tomando el conjugado de cada término o factor. Estas propiedades servirán para estudiar las ecuaciones con coeficientes reales.

:::dimostrazione
Las dos primeras se obtienen mediante un cálculo directo. La suma es $(a + bi) + (a - bi) = 2a$. El producto es una identidad notable del tipo suma por diferencia.
$$
(a + bi)(a - bi) = a^2 - b^2 i^2 = a^2 + b^2 .
$$
Para la tercera se toma $w = c + di$. La suma $z + w$ es $(a + c) + (b + d)\,i$, así que su conjugado es $(a + c) - (b + d)\,i$, que coincide con $\bar z + \bar w = (a - bi) + (c - di)$. Para la cuarta se comparan los dos miembros. El producto $z w$ es $(ac - bd) + (ad + bc)\,i$, por lo que su conjugado es $(ac - bd) - (ad + bc)\,i$. Por otra parte,
$$
\bar z \cdot \bar w = (a - bi)(c - di) = ac - adi - bci + bd\,i^2 = (ac - bd) - (ad + bc)\,i ,
$$
que coincide con $\overline{z w}$.
:::
::::

:::teorema{#quoziente titolo="Inverso y cociente"}
Sea $w = c + di$ distinto de $0$. Para calcular el cociente $\dfrac{z}{w}$ se multiplican el numerador y el denominador por el conjugado del denominador. El denominador se transforma en $w \bar w = c^2 + d^2$, que es un número real positivo, por lo que
$$
\frac{z}{w} = \frac{z \cdot \bar w}{c^2 + d^2} ,
\qquad
\frac{1}{w} = \frac{\bar w}{c^2 + d^2} = \frac{c}{c^2 + d^2} - \frac{d}{c^2 + d^2}\,i .
$$
Así se escribe el cociente en forma algebraica, con las partes real e imaginaria separadas. Por ejemplo,
$$
\frac{3 + i}{1 - i} = \frac{(3 + i)(1 + i)}{(1 - i)(1 + i)} = \frac{3 + 3i + i + i^2}{1 + 1} = \frac{2 + 4i}{2} = 1 + 2i .
$$
En particular, $\dfrac{1}{i} = \dfrac{-i}{1} = -i$, porque el conjugado de $i$ es $-i$ y $i \cdot (-i) = 1$.
:::

:::attenzione
El producto $z \cdot \bar z$ es, en general, distinto del cuadrado $z^2$. Para $z = 3 + 4i$ se tiene $z \cdot \bar z = 9 + 16 = 25$, mientras que
$$
z^2 = 9 + 24i + 16i^2 = -7 + 24i ,
$$
que no es un número real. Para convertir el denominador de un cociente en un número real se multiplican el numerador y el denominador por el *conjugado* del denominador.
:::

:::esempio{titolo="Una ecuación de primer grado"}
Resolvamos la ecuación $(2 + i)\,z = 1 + 3i$. El coeficiente $2 + i$ es distinto de $0$, por lo que se dividen los dos miembros entre $2 + i$.
$$
z = \frac{1 + 3i}{2 + i} = \frac{(1 + 3i)(2 - i)}{(2 + i)(2 - i)} = \frac{2 - i + 6i - 3i^2}{4 + 1} = \frac{5 + 5i}{5} = 1 + i .
$$
Así pues, las ecuaciones de primer grado se resuelven con las mismas reglas que en $\mathbb{R}$, calculando el cociente mediante el conjugado.
:::

## Plano de Gauss y módulo

:::definizione{#piano-di-gauss titolo="Plano de Gauss"}
Un número complejo $z = a + bi$ queda determinado por el par de números reales $(a, b)$. Por tanto, se puede representar mediante el punto $P(a, b)$ de un plano cartesiano en el que el eje $x$ se llama **eje real** y el eje $y$ se llama **eje imaginario**. Este plano se llama **plano de Gauss**. El número $z$ también se representa mediante el vector que va desde el origen $O$ hasta el punto $P$.

Los números reales se encuentran en el eje real y los imaginarios puros en el eje imaginario. Al conjugado $\bar z = a - bi$ le corresponde el punto $(a, -b)$, que es el simétrico de $P$ respecto al eje real. Al opuesto $-z$ le corresponde el punto $(-a, -b)$, simétrico de $P$ respecto al origen.

::grafico{vettori="0,0,3,2,3 + 2i;0,0,3,-2,3 − 2i;0,0,-3,-2,−3 − 2i" punti="3,2,pieno;3,-2,pieno;-3,-2,pieno" segmenti="3,2,3,0;3,2,0,2" xmin=-4 xmax=5 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" titolo="En el plano de Gauss, $z = 3 + 2i$ es el punto $(3, 2)$. Su conjugado $\bar z = 3 - 2i$ es el simétrico respecto al eje real y su opuesto $-z = -3 - 2i$ es el simétrico respecto al origen"}

:::

:::teorema{#somma-vettori titolo="Suma y regla del paralelogramo"}
En la suma $z + w$ se suman por separado las partes reales y las partes imaginarias, es decir, las componentes de los dos vectores. Por tanto, el vector que representa $z + w$ es la suma de los vectores que representan $z$ y $w$ y se construye mediante la **regla del paralelogramo**. Es la diagonal del paralelogramo que tiene por lados los dos vectores. Por ejemplo, con $z = 1 + 2i$ y $w = 3 + i$ se tiene $z + w = 4 + 3i$ y los puntos $O$, $(1, 2)$, $(4, 3)$ y $(3, 1)$ son los vértices de un paralelogramo. Del mismo modo, $z - w$ es el vector que va del punto $w$ al punto $z$.

::grafico{vettori="0,0,1,2,z;0,0,3,1,w;0,0,4,3,z + w" segmenti="1,2,4,3;3,1,4,3" punti="4,3,pieno" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 nomi="Re,Im" titolo="La suma de $z = 1 + 2i$ y $w = 3 + i$ es la diagonal $z + w = 4 + 3i$ del paralelogramo que tiene por lados los vectores $z$ y $w$"}

:::

:::definizione{#modulo titolo="Módulo de un número complejo"}
El **módulo** de $z = a + bi$ es la distancia del punto $(a, b)$ al origen, es decir, la longitud del vector que representa $z$. Por el teorema de Pitágoras
$$
|z| = \sqrt{a^2 + b^2} .
$$
El módulo es un número real no negativo y solo vale $0$ para $z = 0$. Por ejemplo, $|3 - 4i| = \sqrt{9 + 16} = 5$ y $|-2i| = 2$. Para un número real $a$, el módulo es $\sqrt{a^2}$, es decir, el valor absoluto $|a|$. Por este motivo se utiliza el mismo símbolo. De la propiedad $z \bar z = a^2 + b^2$ se deduce
$$
z \cdot \bar z = |z|^2 ,
$$
y, por tanto, el inverso de un número no nulo se escribe $\dfrac{1}{z} = \dfrac{\bar z}{|z|^2}$.
:::

::::teorema{#proprieta-modulo titolo="Módulo del producto y del cociente"}
Para cualesquiera $z$ y $w$ de $\mathbb{C}$ se cumplen las igualdades
$$
|\bar z| = |z| ,
\qquad
|z \cdot w| = |z| \cdot |w| ,
\qquad
\left| \frac{z}{w} \right| = \frac{|z|}{|w|} \quad \text{si } w \neq 0 .
$$
Estas igualdades permiten calcular el módulo de un producto o de un cociente sin efectuar la operación. Por ejemplo,
$$
\left| \frac{3 + 4i}{1 - i} \right| = \frac{5}{\sqrt{2}} = \frac{5\sqrt{2}}{2} .
$$
De la segunda igualdad se deduce también la **propiedad del producto nulo** en $\mathbb{C}$. Si $z w = 0$, entonces $|z| \cdot |w| = 0$, así que al menos uno de los dos módulos es $0$ y, por tanto, al menos uno de los dos números es $0$.

:::dimostrazione
La primera igualdad se cumple porque $\bar z = a - bi$ tiene módulo $\sqrt{a^2 + (-b)^2} = \sqrt{a^2 + b^2}$. Para la segunda se calcula el cuadrado del módulo mediante la fórmula $|u|^2 = u \bar u$ y la propiedad del conjugado de un producto.
$$
|z w|^2 = (z w) \cdot \overline{z w} = z w \bar z \bar w = (z \bar z)(w \bar w) = |z|^2 |w|^2 .
$$
Los dos miembros son números no negativos con el mismo cuadrado, por lo que son iguales. Para la tercera se toma $q = \dfrac{z}{w}$. Entonces $z = q w$ y, por la segunda igualdad, $|z| = |q| \cdot |w|$. Al dividir entre $|w| \neq 0$ se obtiene $|q| = \dfrac{|z|}{|w|}$.
:::
::::

:::esempio{titolo="Distancia entre dos números y circunferencias"}
Las partes real e imaginaria del número $z - w$ son las diferencias de las coordenadas de los dos puntos, por lo que $|z - w|$ es la **distancia** entre los puntos que representan $z$ y $w$. Por ejemplo, la distancia entre $1 + i$ y $4 + 5i$ es $|3 + 4i| = 5$.

En consecuencia, el conjunto de los números $z$ tales que $|z - z_0| = r$, con $r > 0$, es la circunferencia de centro $z_0$ y radio $r$. Para $|z - (1 + i)| = 2$, con $z = x + yi$, se tiene $z - (1 + i) = (x - 1) + (y - 1)\,i$ y la ecuación se convierte en
$$
\sqrt{(x - 1)^2 + (y - 1)^2} = 2
\iff
(x - 1)^2 + (y - 1)^2 = 4 ,
$$
donde se han elevado al cuadrado ambos miembros porque son no negativos. Es la circunferencia de centro $(1, 1)$ y radio $2$. La desigualdad $|z - (1 + i)| < 2$ describe, en cambio, los puntos interiores.

::grafico{curve="1+2*cos(t),1+2*sin(t),0,6.29" punti="1,1,pieno,1 + i;3,1,pieno;1,3,pieno" vettori="1,1,3,1,r = 2" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 nomi="Re,Im" legenda="|z - (1 + i)| = 2" titolo="Los números $z$ que cumplen $|z - (1 + i)| = 2$ forman la circunferencia de centro $1 + i$ y radio $2$. A ella pertenecen, por ejemplo, $3 + i$ y $1 + 3i$"}

:::

## Argumento y forma trigonométrica

:::definizione{#argomento titolo="Argumento de un número complejo"}
Sea $z = a + bi$ distinto de $0$ y representado por el punto $P(a, b)$. Se llama **argumento** de $z$ a cualquier ángulo $\theta$ tal que, al girar ese ángulo, el semieje real positivo coincida con la semirrecta $OP$. Se toma como positivo el sentido antihorario. Los argumentos de $z$ son infinitos y difieren en múltiplos enteros de $2\pi$. El que pertenece al intervalo $[0, 2\pi)$ se denota por $\arg z$. Algunos libros eligen el intervalo $(-\pi, \pi]$. Las dos elecciones dan el mismo número complejo.

El número $0$ tiene módulo $0$ y carece de argumento, porque el punto $O$ no determina ninguna semirrecta. Para los números situados sobre los ejes, el argumento se deduce de la posición del punto. Por ejemplo, $\arg 5 = 0$, $\arg (2i) = \dfrac{\pi}{2}$, $\arg (-3) = \pi$ y $\arg (-i) = \dfrac{3\pi}{2}$.
:::

:::teorema{#calcolo-argomento titolo="Cálculo del argumento"}
Sea $z = a + bi \neq 0$ y sea $\rho = |z|$. El punto $P(a, b)$ está en la circunferencia de centro $O$ y radio $\rho$, por lo que, según las definiciones del seno y del coseno, sus coordenadas son $a = \rho\cos\theta$ y $b = \rho\sin\theta$. Por tanto, el argumento $\theta$ es un ángulo que satisface a la vez
$$
\begin{cases}
\cos\theta = \dfrac{a}{\rho} \\[10pt]
\sin\theta = \dfrac{b}{\rho}
\end{cases}
$$
El signo de $\cos\theta$ y el de $\sin\theta$ indican el cuadrante. Para $z = -1 + \sqrt{3}\,i$, el módulo es $\rho = \sqrt{1 + 3} = 2$, así que $\cos\theta = -\dfrac{1}{2}$ y $\sin\theta = \dfrac{\sqrt{3}}{2}$. El coseno es negativo y el seno positivo, por lo que $\theta$ está en el segundo cuadrante y el ángulo asociado al ángulo notable $\dfrac{\pi}{3}$ es $\theta = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;0.6*cos(t),0.6*sin(t),0,2.094" vettori="0,0,-1,1.732,z" punti="-1,1.732,pieno" segmenti="-1,1.732,-1,0;-1,1.732,0,1.732" etichette="0.35,0.75,θ;-1.75,0.85,ρ = 2" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|z| = 2;\theta = \frac{2\pi}{3}" titolo="El número $z = -1 + \sqrt{3}\,i$ tiene módulo $2$ y argumento $\dfrac{2\pi}{3}$. Sus proyecciones sobre los ejes son $a = 2\cos\dfrac{2\pi}{3} = -1$ y $b = 2\sin\dfrac{2\pi}{3} = \sqrt{3}$"}

:::

:::attenzione
La condición $\tan\theta = \dfrac{b}{a}$ por sí sola no determina el argumento porque la tangente tiene periodo $\pi$ y, por tanto, toma el mismo valor en dos ángulos cuyos puntos son simétricos respecto al origen. Para $z = -1 - i$ se tiene $\dfrac{b}{a} = 1$ y $\arctan 1 = \dfrac{\pi}{4}$ es el argumento de $1 + i$, en el primer cuadrante. En cambio, el punto $(-1, -1)$ está en el tercer cuadrante y el argumento de $-1 - i$ es $\dfrac{\pi}{4} + \pi = \dfrac{5\pi}{4}$.
:::

:::definizione{#forma-trigonometrica titolo="Forma trigonométrica"}
Al sustituir $a = \rho\cos\theta$ y $b = \rho\sin\theta$ en la forma algebraica, todo número $z \neq 0$ se escribe
$$
z = \rho\,(\cos\theta + i\sin\theta) ,
$$
donde $\rho = |z| > 0$ y $\theta$ es un argumento de $z$. Esta expresión se llama **forma trigonométrica** de $z$. Para el número de la figura se tiene $-1 + \sqrt{3}\,i = 2\left( \cos\dfrac{2\pi}{3} + i\sin\dfrac{2\pi}{3} \right)$.

El paso inverso se realiza calculando el seno y el coseno. Por ejemplo,
$$
4\left( \cos\frac{7\pi}{6} + i\sin\frac{7\pi}{6} \right) = 4\left( -\frac{\sqrt{3}}{2} - \frac{1}{2}\,i \right) = -2\sqrt{3} - 2i .
$$
Dos números no nulos escritos en forma trigonométrica son iguales si y solo si tienen el mismo módulo y sus argumentos difieren en un múltiplo entero de $2\pi$. Esta condición servirá para calcular las raíces de índice $n$.
:::

:::esempio{titolo="Forma trigonométrica de algunos números"}
Para cada número se calcula el módulo y después se halla el argumento a partir del sistema formado por las ecuaciones del coseno y del seno.

- $1 + i$ tiene módulo $\sqrt{2}$ y $\cos\theta = \sin\theta = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, por lo que $1 + i = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right)$.
- $\sqrt{3} - i$ tiene módulo $2$, $\cos\theta = \dfrac{\sqrt{3}}{2}$ y $\sin\theta = -\dfrac{1}{2}$. El ángulo está en el cuarto cuadrante, por lo que $\theta = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.
- $-4$ tiene módulo $4$ y argumento $\pi$, así que $-4 = 4\,(\cos\pi + i\sin\pi)$.
- $-3i$ tiene módulo $3$ y argumento $\dfrac{3\pi}{2}$, así que $-3i = 3\left( \cos\dfrac{3\pi}{2} + i\sin\dfrac{3\pi}{2} \right)$.
:::

## Producto y cociente en forma trigonométrica

:::richiamo{titolo="Fórmulas de adición"}
Para cualesquiera números reales $\alpha$ y $\beta$ se cumplen las igualdades
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta ,
\qquad
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta .
$$
:::

::::teorema{#prodotto-trigonometrico titolo="Producto en forma trigonométrica"}
Sean $z_1 = \rho_1(\cos\theta_1 + i\sin\theta_1)$ y $z_2 = \rho_2(\cos\theta_2 + i\sin\theta_2)$. Entonces
$$
z_1 z_2 = \rho_1 \rho_2 \big( \cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2) \big) .
$$
En otras palabras, el módulo del producto es el **producto de los módulos** y uno de sus argumentos es la **suma de los argumentos**. Por tanto, multiplicar por $z_2$ significa multiplicar la longitud del vector $z_1$ por el factor $\rho_2$ y girarlo un ángulo $\theta_2$. Por ejemplo, con $z_1 = 2\left( \cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6} \right) = \sqrt{3} + i$ y $z_2 = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right) = 1 + i$, el producto tiene módulo $2\sqrt{2}$ y argumento $\dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{5\pi}{12}$. En forma algebraica, el mismo producto es $(\sqrt{3} + i)(1 + i) = (\sqrt{3} - 1) + (\sqrt{3} + 1)\,i$.

::grafico{vettori="0,0,1.732,1,z₁;0,0,1,1,z₂;0,0,0.732,2.732,z₁z₂" curve="0.7*cos(t),0.7*sin(t),0,1.309" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 nomi="Re,Im" legenda="\theta_1 + \theta_2 = \frac{5\pi}{12}" titolo="El producto de $z_1 = \sqrt{3} + i$, de argumento $\dfrac{\pi}{6}$, y de $z_2 = 1 + i$, de argumento $\dfrac{\pi}{4}$, tiene argumento $\dfrac{5\pi}{12}$ y módulo $2 \cdot \sqrt{2}$"}

:::dimostrazione
La idea es efectuar el producto en forma algebraica e identificar las fórmulas de adición. Se multiplican los módulos y los dos binomios.
$$
\begin{aligned}
z_1 z_2 &= \rho_1 \rho_2 (\cos\theta_1 + i\sin\theta_1)(\cos\theta_2 + i\sin\theta_2) \\[6pt]
&= \rho_1 \rho_2 \big( \cos\theta_1\cos\theta_2 + i\cos\theta_1\sin\theta_2 + i\sin\theta_1\cos\theta_2 + i^2\sin\theta_1\sin\theta_2 \big) \\[6pt]
&= \rho_1 \rho_2 \big( (\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i\,(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2) \big) .
\end{aligned}
$$
En el último paso se ha sustituido $i^2 = -1$ y se han agrupado los términos que contienen $i$. Por las fórmulas de adición, la primera expresión es $\cos(\theta_1 + \theta_2)$ y la segunda es $\sin(\theta_1 + \theta_2)$, con lo que queda demostrado el resultado.
:::
::::

:::esempio{titolo="Multiplicar por i equivale a un giro"}
El número $i$ tiene módulo $1$ y argumento $\dfrac{\pi}{2}$. Por el teorema del producto, multiplicar un número no nulo por $i$ deja invariable el módulo y suma $\dfrac{\pi}{2}$ al argumento, es decir, gira el vector un ángulo recto en sentido antihorario. Por ejemplo, $i\,(3 + 2i) = 3i + 2i^2 = -2 + 3i$ y, en efecto, el punto $(3, 2)$ girado $\dfrac{\pi}{2}$ alrededor del origen se transforma en el punto $(-2, 3)$. Esta observación es útil en problemas de geometría, por ejemplo, para construir un cuadrado a partir de un lado.
:::

::::teorema{#quoziente-trigonometrico titolo="Cociente en forma trigonométrica"}
Sean $z_1 = \rho_1(\cos\theta_1 + i\sin\theta_1)$ y $z_2 = \rho_2(\cos\theta_2 + i\sin\theta_2)$, con $z_2 \neq 0$. Entonces
$$
\frac{z_1}{z_2} = \frac{\rho_1}{\rho_2} \big( \cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2) \big) .
$$
Por tanto, el cociente tiene por módulo el cociente de los módulos y, si el numerador no es nulo, admite como argumento la diferencia de los argumentos. Con $z_1 = 6\left( \cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6} \right)$ y $z_2 = 2\left( \cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3} \right)$ se obtiene
$$
\frac{z_1}{z_2} = 3\left( \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} \right) = 3i .
$$
Si la diferencia de los argumentos principales es negativa, se le suma $2\pi$ para obtener el argumento en $[0, 2\pi)$. Con $z_1 = 1 = 1\,(\cos 0 + i\sin 0)$ y $z_2 = \rho\,(\cos\theta + i\sin\theta)$ se deduce el inverso $\dfrac{1}{z_2}$, que tiene módulo $\dfrac{1}{\rho}$ y argumento $-\theta$.

:::dimostrazione
La idea es comprobar que el número propuesto, multiplicado por $z_2$, da $z_1$. Sea
$$
q = \frac{\rho_1}{\rho_2} \big( \cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2) \big) .
$$
Por el teorema del producto, $q \cdot z_2$ tiene módulo $\dfrac{\rho_1}{\rho_2} \cdot \rho_2 = \rho_1$ y argumento $(\theta_1 - \theta_2) + \theta_2 = \theta_1$, de modo que $q \cdot z_2 = z_1$. Como $z_2 \neq 0$, la ecuación $w \cdot z_2 = z_1$ tiene como única solución $w = \dfrac{z_1}{z_2}$, que se obtiene dividiendo entre $z_2$. Por tanto, $q = \dfrac{z_1}{z_2}$.
:::
::::

## Fórmula de De Moivre

::::teorema{#de-moivre titolo="Fórmula de De Moivre"}
Sea $z = \rho(\cos\theta + i\sin\theta)$ y sea $n$ un número natural, $n \geq 1$. Entonces
$$
z^n = \rho^n \big( \cos(n\theta) + i\sin(n\theta) \big) .
$$
Por tanto, el módulo de la potencia es la potencia del módulo y su argumento es $n$ veces el argumento inicial. La fórmula permite calcular potencias de exponente elevado sin desarrollar el binomio. Por ejemplo, $1 + i = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right)$, así que
$$
(1 + i)^8 = \left( \sqrt{2} \right)^8 \big( \cos(2\pi) + i\sin(2\pi) \big) = 16 .
$$
Para $z \neq 0$, la fórmula también es válida para los exponentes enteros negativos, con $z^{-n} = \dfrac{1}{z^n}$.

:::dimostrazione
La idea es aplicar varias veces el teorema del producto. Con $z_1 = z_2 = z$, el teorema da
$$
z^2 = \rho \cdot \rho \,\big( \cos(\theta + \theta) + i\sin(\theta + \theta) \big) = \rho^2 \big( \cos(2\theta) + i\sin(2\theta) \big) .
$$
Supongamos ahora que la fórmula es válida para cierto exponente $n$. Como $z^{n + 1} = z^n \cdot z$, por el teorema del producto se obtiene para $z^{n + 1}$ el módulo $\rho^n \cdot \rho = \rho^{n + 1}$ y el argumento $n\theta + \theta = (n + 1)\,\theta$. Por tanto, la fórmula también es válida para el exponente $n + 1$. Partiendo de $n = 1$, para el que la fórmula es la forma trigonométrica de $z$, se obtiene así la fórmula para $n = 2$, después para $n = 3$ y para todo $n$. Este razonamiento se llama principio de inducción y se estudia en el tema de las sucesiones y progresiones.

Para los exponentes negativos se aplica el teorema del cociente a $\dfrac{1}{z^n}$, con $1 = 1\,(\cos 0 + i\sin 0)$, y se obtienen el módulo $\dfrac{1}{\rho^n} = \rho^{-n}$ y el argumento $0 - n\theta = -n\theta$.
:::
::::

:::esempio{titolo="Una potencia con argumento en el cuarto cuadrante"}
Calculamos $\left( 1 - \sqrt{3}\,i \right)^6$. El número tiene módulo $\sqrt{1 + 3} = 2$ y el coseno y el seno de su argumento son $\dfrac{1}{2}$ y $-\dfrac{\sqrt{3}}{2}$, respectivamente. Por tanto, está en el cuarto cuadrante y tiene argumento $\dfrac{5\pi}{3}$. Por la fórmula de De Moivre
$$
\left( 1 - \sqrt{3}\,i \right)^6 = 2^6 \left( \cos\frac{30\pi}{3} + i\sin\frac{30\pi}{3} \right) = 64\,(\cos 10\pi + i\sin 10\pi) = 64 ,
$$
porque $10\pi$ es múltiplo de $2\pi$ y, por tanto, $\cos 10\pi = 1$ y $\sin 10\pi = 0$. Si se desarrollara la sexta potencia del binomio, el mismo cálculo exigiría siete términos.
:::

:::esempio{titolo="Fórmulas del ángulo doble deducidas de la fórmula de De Moivre"}
Para $\rho = 1$ y $n = 2$, la fórmula de De Moivre da $(\cos\theta + i\sin\theta)^2 = \cos(2\theta) + i\sin(2\theta)$. El primer miembro se desarrolla como el cuadrado de un binomio.
$$
(\cos\theta + i\sin\theta)^2 = \cos^2\theta - \sin^2\theta + 2i\sin\theta\cos\theta .
$$
Por la igualdad de dos números complejos, las partes reales de los dos miembros coinciden y las imaginarias también, por lo que
$$
\cos(2\theta) = \cos^2\theta - \sin^2\theta ,
\qquad
\sin(2\theta) = 2\sin\theta\cos\theta ,
$$
que son las fórmulas del ángulo doble del tema de las fórmulas trigonométricas. Con $n = 3$ se deducen del mismo modo las fórmulas del ángulo triple.
:::

## Raíces n-ésimas de un número complejo

:::definizione{#radice-n-esima titolo="Raíz n-ésima compleja"}
Sea $n$ un número natural, $n \geq 2$, y sea $z$ un número complejo. Se llama **raíz de índice $n$** de $z$ a todo número complejo $w$ tal que
$$
w^n = z .
$$
En los números reales, el número $4$ tiene dos raíces cuadradas, $2$ y $-2$, mientras que $-4$ no tiene ninguna. En $\mathbb{C}$, también $-4$ tiene dos raíces cuadradas, $2i$ y $-2i$, porque $(2i)^2 = 4i^2 = -4$ y $(-2i)^2 = -4$. Para distinguir las raíces complejas de la raíz aritmética $\sqrt[n]{\ }$ de los números reales positivos, se escribe la ecuación $w^n = z$ en lugar del símbolo de raíz.
:::

::::teorema{#radici-n-esime titolo="Raíces n-ésimas en forma trigonométrica"}
Sea $z = \rho(\cos\theta + i\sin\theta)$ distinto de $0$ y supongamos que el índice es un número natural que cumple $n \geq 2$. Entonces $z$ tiene exactamente $n$ raíces distintas de índice $n$, dadas por
$$
w_k = \sqrt[n]{\rho}\left( \cos\frac{\theta + 2k\pi}{n} + i\sin\frac{\theta + 2k\pi}{n} \right) ,
\qquad
k = 0, 1, \dots, n - 1 ,
$$
donde $\sqrt[n]{\rho}$ es la raíz aritmética del número real positivo $\rho$. Todas las raíces tienen el mismo módulo y sus argumentos se obtienen a partir del primero, $\dfrac{\theta}{n}$, sumando cada vez $\dfrac{2\pi}{n}$. Por ejemplo, las raíces cúbicas de $8 = 8\,(\cos 0 + i\sin 0)$ tienen módulo $\sqrt[3]{8} = 2$ y argumentos $0$, $\dfrac{2\pi}{3}$ y $\dfrac{4\pi}{3}$.
$$
w_0 = 2 ,
\qquad
w_1 = -1 + \sqrt{3}\,i ,
\qquad
w_2 = -1 - \sqrt{3}\,i .
$$

::grafico{curve="2*cos(t),2*sin(t),0,6.29" linee="2,0 -1,1.732 -1,-1.732 2,0" punti="2,0,pieno,w₀;-1,1.732,pieno,w₁;-1,-1.732,pieno,w₂" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|w| = 2" titolo="Las raíces cúbicas de $8$ están en la circunferencia de radio $\sqrt[3]{8} = 2$ y son los vértices de un triángulo equilátero, con argumentos $0$, $\dfrac{2\pi}{3}$ y $\dfrac{4\pi}{3}$"}

:::dimostrazione
La idea es buscar $w$ en forma trigonométrica y comparar los módulos y los argumentos. Sea $w = r(\cos\varphi + i\sin\varphi)$ con $r > 0$. Por la fórmula de De Moivre, la ecuación $w^n = z$ se transforma en
$$
r^n \big( \cos(n\varphi) + i\sin(n\varphi) \big) = \rho\,(\cos\theta + i\sin\theta) .
$$
Dos números no nulos en forma trigonométrica son iguales si y solo si tienen el mismo módulo y sus argumentos difieren en un múltiplo de $2\pi$. Por tanto, deben cumplirse $r^n = \rho$ y $n\varphi = \theta + 2k\pi$ con $k$ entero. Como $r$ es un número real positivo, la primera condición da $r = \sqrt[n]{\rho}$ y la segunda da $\varphi = \dfrac{\theta + 2k\pi}{n}$.

Queda por contar las raíces distintas. Para $k = 0, 1, \dots, n - 1$, los ángulos $\dfrac{\theta + 2k\pi}{n}$ están en el intervalo $\left[ \dfrac{\theta}{n}, \dfrac{\theta}{n} + 2\pi \right)$, de amplitud $2\pi$, y son distintos entre sí, por lo que dan $n$ puntos distintos. El valor $k = n$ da el ángulo $\dfrac{\theta}{n} + 2\pi$, es decir, se obtiene de nuevo $w_0$. En general, $k$ y $k + n$ dan la misma raíz. Por tanto, hay exactamente $n$ raíces distintas.
:::
::::

:::osservazione{#poligono-regolare titolo="Las raíces son los vértices de un polígono regular"}
Las $n$ raíces de índice $n$ de $z \neq 0$ están en la circunferencia de centro $O$ y radio $\sqrt[n]{\rho}$, y dos raíces consecutivas forman con el origen un ángulo de $\dfrac{2\pi}{n}$. Por tanto, para $n \geq 3$, las raíces son los vértices de un **polígono regular** de $n$ lados inscrito en esa circunferencia. Por ejemplo, las raíces cuartas de $-16 = 16\,(\cos\pi + i\sin\pi)$ tienen módulo $\sqrt[4]{16} = 2$ y argumentos $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$ y $\dfrac{7\pi}{4}$,
$$
\sqrt{2} + \sqrt{2}\,i ,
\qquad
-\sqrt{2} + \sqrt{2}\,i ,
\qquad
-\sqrt{2} - \sqrt{2}\,i ,
\qquad
\sqrt{2} - \sqrt{2}\,i ,
$$
y son los vértices de un cuadrado de lado $2\sqrt{2}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" linee="1.414,1.414 -1.414,1.414 -1.414,-1.414 1.414,-1.414 1.414,1.414" punti="1.414,1.414,pieno,w₀;-1.414,1.414,pieno,w₁;-1.414,-1.414,pieno,w₂;1.414,-1.414,pieno,w₃" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|w| = 2" titolo="Las raíces cuartas de $-16$ tienen módulo $2$ y argumentos $\dfrac{\pi}{4} + \dfrac{k\pi}{2}$, por lo que son los vértices de un cuadrado inscrito en la circunferencia de radio $2$"}

Las raíces de índice $n$ de $1$ se llaman **raíces de índice $n$ de la unidad**. Tienen módulo $1$ y argumentos $\dfrac{2k\pi}{n}$, y una de ellas es siempre el número $1$. Las raíces sextas de la unidad, por ejemplo, son los vértices de un hexágono regular inscrito en la circunferencia de radio $1$.
:::

:::esempio{titolo="Raíces cuadradas en forma algebraica"}
Las raíces cuadradas también se pueden calcular en forma algebraica cuando el argumento no es un ángulo notable. Busquemos las raíces cuadradas de $3 + 4i$ en la forma $w = x + yi$, con $x$ y $y$ reales. Como $w^2 = x^2 - y^2 + 2xy\,i$, por la igualdad de dos números complejos debe cumplirse
$$
\begin{cases}
x^2 - y^2 = 3 \\[4pt]
2xy = 4
\end{cases}
$$
De la segunda ecuación se deduce $y = \dfrac{2}{x}$, con $x \neq 0$. Al sustituir en la primera se obtiene $x^2 - \dfrac{4}{x^2} = 3$, es decir, $x^4 - 3x^2 - 4 = 0$. Esta ecuación bicuadrada da $x^2 = 4$ o $x^2 = -1$ y hay que descartar la segunda posibilidad porque $x$ es real. Por tanto, $x = 2$ y $y = 1$, o bien $x = -2$ y $y = -1$, y las raíces cuadradas de $3 + 4i$ son $2 + i$ y $-2 - i$.
:::

## Forma exponencial y fórmula de Euler

:::teorema{#formula-eulero titolo="Fórmula de Euler"}
Para todo número real $\theta$ se define
$$
e^{i\theta} = \cos\theta + i\sin\theta .
$$
Esta igualdad se llama **fórmula de Euler**. El número $e^{i\theta}$ tiene módulo $\sqrt{\cos^2\theta + \sin^2\theta} = 1$ y argumento $\theta$, así que, al variar $\theta$, el punto que lo representa recorre la circunferencia de centro $O$ y radio $1$. Por ejemplo,
$$
e^{i\frac{\pi}{2}} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = i ,
\qquad
e^{i\pi} = \cos\pi + i\sin\pi = -1 .
$$
La segunda igualdad también se escribe $e^{i\pi} + 1 = 0$ y contiene los números $e$, $i$, $\pi$, $1$ y $0$. La justificación de la fórmula utiliza los desarrollos en serie de las funciones exponencial, seno y coseno, que se estudian en la universidad. En bachillerato se acepta como definición de la exponencial de exponente imaginario.

::grafico{curve="cos(t),sin(t),0,6.29;0.3*cos(t),0.3*sin(t),0,0.785" vettori="0,0,0.707,0.707,P" punti="0.707,0.707,pieno" segmenti="0.707,0.707,0.707,0;0.707,0.707,0,0.707" etichette="0.75,-0.15,cos θ;-0.45,0.72,sin θ;0.38,0.12,θ" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 nomi="Re,Im" legenda="|e^{i\theta}| = 1" titolo="El número $e^{i\theta} = \cos\theta + i\sin\theta$ es el punto de la circunferencia de radio $1$ con argumento $\theta$. En la figura, $\theta = \dfrac{\pi}{4}$"}

:::

:::definizione{#forma-esponenziale titolo="Forma exponencial"}
Por la fórmula de Euler, la forma trigonométrica $z = \rho(\cos\theta + i\sin\theta)$ se escribe de manera más breve como
$$
z = \rho\,e^{i\theta} ,
$$
que se llama **forma exponencial** de $z$. Por ejemplo, $1 + i = \sqrt{2}\,e^{i\frac{\pi}{4}}$, $-4 = 4\,e^{i\pi}$ y $-1 + \sqrt{3}\,i = 2\,e^{i\frac{2\pi}{3}}$.

Con esta notación, las reglas del producto, del cociente y de la fórmula de De Moivre coinciden con las propiedades de las potencias.
$$
\rho_1 e^{i\theta_1} \cdot \rho_2 e^{i\theta_2} = \rho_1 \rho_2\, e^{i(\theta_1 + \theta_2)} ,
\qquad
\frac{\rho_1 e^{i\theta_1}}{\rho_2 e^{i\theta_2}} = \frac{\rho_1}{\rho_2}\, e^{i(\theta_1 - \theta_2)} ,
\qquad
\left( \rho\,e^{i\theta} \right)^n = \rho^n e^{in\theta} .
$$
Por ejemplo, $\left( 2\,e^{i\frac{\pi}{6}} \right)^3 = 8\,e^{i\frac{\pi}{2}} = 8i$. El conjugado de $\rho\,e^{i\theta}$ es $\rho\,e^{-i\theta}$ porque el simétrico respecto al eje real tiene el mismo módulo y argumento opuesto.
:::

:::esempio{titolo="Cálculos en forma exponencial"}
Sean $z = 4\,e^{i\frac{5\pi}{6}}$ y $w = 2\,e^{i\frac{\pi}{3}}$. El producto y el cociente son
$$
z w = 8\,e^{i\left( \frac{5\pi}{6} + \frac{\pi}{3} \right)} = 8\,e^{i\frac{7\pi}{6}} ,
\qquad
\frac{z}{w} = 2\,e^{i\left( \frac{5\pi}{6} - \frac{\pi}{3} \right)} = 2\,e^{i\frac{\pi}{2}} = 2i .
$$
Para volver a la forma algebraica se calculan el coseno y el seno del argumento. Como $\cos\dfrac{7\pi}{6} = -\dfrac{\sqrt{3}}{2}$ y $\sin\dfrac{7\pi}{6} = -\dfrac{1}{2}$, se tiene $z w = -4\sqrt{3} - 4i$.
:::

## Ecuaciones en el cuerpo de los números complejos

::::teorema{#equazioni-secondo-grado titolo="Ecuaciones de segundo grado con discriminante negativo"}
Sea $a z^2 + b z + c = 0$ una ecuación de coeficientes reales, con $a \neq 0$ y discriminante $\Delta = b^2 - 4ac < 0$. Entonces la ecuación tiene en $\mathbb{C}$ las dos soluciones
$$
z_{1,2} = \frac{-b \pm i\sqrt{-\Delta}}{2a} ,
$$
que son **complejas conjugadas**. El número $-\Delta$ es positivo, por lo que $\sqrt{-\Delta}$ es una raíz aritmética real. Por ejemplo, la ecuación $z^2 - 4z + 13 = 0$ tiene $\Delta = 16 - 52 = -36$, así que
$$
z_{1,2} = \frac{4 \pm 6i}{2} = 2 \pm 3i .
$$
Las relaciones entre coeficientes y soluciones también se cumplen en este caso. Se tiene $z_1 + z_2 = 4 = -\dfrac{b}{a}$ y $z_1 z_2 = 4 + 9 = 13 = \dfrac{c}{a}$.

::grafico{punti="2,3,pieno,z₁ = 2 + 3i;2,-3,pieno,z₂ = 2 − 3i" segmenti="2,3,2,-3" xmin=-2 xmax=5 ymin=-4 ymax=4 uguale=1 nomi="Re,Im" titolo="Las soluciones de $z^2 - 4z + 13 = 0$ son $2 + 3i$ y $2 - 3i$, simétricas respecto al eje real por ser conjugadas"}

:::dimostrazione
La idea es completar el cuadrado, como se hace para obtener la fórmula de las soluciones en los números reales. Se multiplican los dos miembros por $4a \neq 0$ y, tras pasar el término independiente al segundo miembro, se suma $b^2$ a ambos miembros.
$$
4a^2 z^2 + 4ab z + b^2 = b^2 - 4ac
\iff
(2az + b)^2 = \Delta .
$$
Como $\Delta < 0$, se tiene $\Delta = -(-\Delta) = i^2 \left( \sqrt{-\Delta} \right)^2 = \left( i\sqrt{-\Delta} \right)^2$. La ecuación se convierte en una diferencia de cuadrados igual a $0$ que se factoriza de la siguiente manera.
$$
\left( 2az + b - i\sqrt{-\Delta} \right)\left( 2az + b + i\sqrt{-\Delta} \right) = 0 .
$$
Por la propiedad del producto nulo, que también se cumple en $\mathbb{C}$, uno de los dos factores es nulo, por lo que $2az + b = \pm i\sqrt{-\Delta}$. Al restar el término independiente y dividir entre $2a$ se obtienen las dos soluciones del enunciado.
:::
::::

:::teorema{#teorema-fondamentale-algebra titolo="Teorema fundamental del álgebra"}
Toda ecuación polinómica de grado $n \geq 1$ con coeficientes complejos,
$$
a_n z^n + a_{n-1} z^{n-1} + \dots + a_1 z + a_0 = 0 ,
\qquad
a_n \neq 0 ,
$$
tiene al menos una solución en $\mathbb{C}$. En consecuencia, el polinomio se descompone en un producto de $n$ factores de primer grado y la ecuación tiene exactamente $n$ soluciones si se cuenta cada raíz según su multiplicidad, es decir, tantas veces como aparece su factor en la descomposición. La demostración se estudia en la universidad.

El teorema garantiza que en $\mathbb{C}$ no hace falta introducir más números para resolver las ecuaciones polinómicas. Por ejemplo, la ecuación $z^3 - 1 = 0$ tiene grado $3$ y, en efecto, tiene tres soluciones. Al factorizar $z^3 - 1 = (z - 1)\left( z^2 + z + 1 \right)$ se obtiene $z = 1$ y, a partir del factor de segundo grado con $\Delta = -3$, las soluciones $-\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}\,i$. Son las raíces cúbicas de la unidad.
:::

:::osservazione{#radici-coniugate titolo="Polinomios de coeficientes reales"}
Si un polinomio $p(z)$ tiene coeficientes *reales* y $z_0$ es una de sus raíces, entonces $\bar z_0$ también es una raíz. En efecto, el conjugado de una suma es la suma de los conjugados y el conjugado de un producto es el producto de los conjugados. Por tanto, $\overline{p(z_0)} = p(\bar z_0)$, porque los coeficientes reales coinciden con sus conjugados. Como $p(z_0) = 0$, también $p(\bar z_0) = \bar 0 = 0$. Así pues, las raíces no reales de un polinomio con coeficientes reales aparecen en pares de conjugadas.

Por ejemplo, el polinomio $p(z) = z^3 - 3z^2 + 4z - 2$ se anula para $z = 1$ porque $1 - 3 + 4 - 2 = 0$. Mediante la regla de Ruffini se obtiene $p(z) = (z - 1)\left( z^2 - 2z + 2 \right)$ y el factor de segundo grado tiene $\Delta = 4 - 8 = -4$ y raíces $1 \pm i$, que son conjugadas.
:::
