---
titolo: "Funciones reales y modelos económicos"
sommario: "Qué es una función real, cómo hallar su dominio, su gráfica, su inversa y la composición de funciones, cómo se comportan las funciones lineales, cuadráticas, exponenciales y logarítmicas y cómo describen la demanda, la oferta, los costes, los ingresos y los beneficios."
---

## Conjuntos e intervalos

:::definizione{#insiemi titolo="Conjuntos y operaciones"}
Un **conjunto** es una colección de objetos llamados elementos. La expresión $x \in A$ significa que $x$ es un elemento de $A$, mientras que $A \subseteq B$ indica que todos los elementos de $A$ pertenecen también a $B$. Dados dos conjuntos $A$ y $B$, se definen las siguientes operaciones.

- La **unión** $A \cup B$ está formada por los elementos que pertenecen a $A$ o a $B$.
- La **intersección** $A \cap B$ está formada por los elementos que pertenecen tanto a $A$ como a $B$.
- La **diferencia** $A \setminus B$ está formada por los elementos de $A$ que no pertenecen a $B$.

Los conjuntos numéricos que usaremos en este curso son $\mathbb{N} \subseteq \mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$, es decir, los naturales, los enteros, los racionales y los reales. El conjunto de soluciones de un sistema de inecuaciones es la *intersección* de los conjuntos de soluciones de cada inecuación, porque las soluciones deben satisfacerlas todas a la vez. Para profundizar en la teoría de conjuntos, consulta el tema correspondiente de Cálculo I.
:::

:::definizione{#intervalli titolo="Intervalos"}
Un **intervalo** es un conjunto de números reales comprendidos entre dos extremos. Para $a < b$ se tiene
$$
[a, b] = \{x \in \mathbb{R} : a \leq x \leq b\},
\qquad
(a, b) = \{x \in \mathbb{R} : a < x < b\},
$$
y, de forma análoga, $[a, b)$ incluye el extremo $a$ y excluye $b$, mientras que $(a, b]$ incluye $b$ y excluye $a$. Las semirrectas, como $[a, +\infty) = \{x \in \mathbb{R} : x \geq a\}$ y $(-\infty, b) = \{x \in \mathbb{R} : x < b\}$, son intervalos no acotados. Los símbolos $\pm\infty$ no representan números y, por tanto, nunca pertenecen a un intervalo. Las cantidades producidas o vendidas no pueden ser negativas, por lo que las variables de los modelos económicos suelen tomar valores en $[0, +\infty)$.
:::

## Funciones, dominio y gráfica

:::definizione{#funzione titolo="Función real de variable real"}
Sean $A \subseteq \mathbb{R}$ y $B \subseteq \mathbb{R}$. Una **función** $f : A \to B$ asigna a *cada* $x \in A$ *uno y solo un* elemento $f(x) \in B$. El conjunto $A$ es el **dominio**, $x$ es la **variable independiente** y $f(x)$ es la **imagen** de $x$. El conjunto de todas las imágenes,
$$
f(A) = \{f(x) : x \in A\},
$$
es el **recorrido** de la función y está contenido en $B$. Por ejemplo, la función $f(x) = x^2$, definida en $\mathbb{R}$, tiene por recorrido $[0, +\infty)$, porque un cuadrado nunca es negativo y todo número $y \geq 0$ es el cuadrado de $\sqrt{y}$.
:::

:::definizione{#grafico titolo="Gráfica de una función"}
La **gráfica** de $f : A \to \mathbb{R}$ es el conjunto de puntos del plano
$$
G_f = \{(x, f(x)) : x \in A\} .
$$
Como a cada $x$ le corresponde un único valor, cada recta vertical $x = x_0$ corta la gráfica en *a lo sumo* un punto. En concreto, la corta en un punto si $x_0 \in A$ y en ninguno si $x_0 \notin A$. Por eso una circunferencia no es la gráfica de una función $y = f(x)$, mientras que su semicircunferencia superior sí lo es. El punto $(x_0, y_0)$ pertenece a la gráfica *si y solo si* $x_0 \in A$ y $y_0 = f(x_0)$. Para $f(x) = x^2 - 3$, el punto $(2, 1)$ pertenece a la gráfica porque $2^2 - 3 = 1$, pero el punto $(1, 1)$ queda fuera porque $1^2 - 3 = -2$.

::grafico{f="sqrt(4-x^2)" curve="2*cos(t),2*sin(t),0,6.29" segmenti="1,-2.6,1,2.6" punti="1,1.732,pieno;1,-1.732,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="y = \sqrt{4 - x^2};x^2 + y^2 = 4" titolo="La recta $x = 1$ corta la circunferencia $x^2 + y^2 = 4$ en dos puntos, por lo que esta no es la gráfica de una función. La misma recta corta la semicircunferencia $y = \sqrt{4 - x^2}$ en un solo punto"}

:::

## Monotonía, función inversa y composición

:::definizione{#monotonia titolo="Funciones crecientes y decrecientes"}
Sea $f$ una función definida en un intervalo $I$. La función es **creciente** en $I$ si para cualesquiera $x_1, x_2 \in I$ se cumple
$$
x_1 < x_2 \implies f(x_1) < f(x_2),
$$
y es **decreciente** si $x_1 < x_2$ implica $f(x_1) > f(x_2)$. Si se admiten las desigualdades no estrictas $f(x_1) \leq f(x_2)$ y $f(x_1) \geq f(x_2)$, se habla de función **no decreciente** y **no creciente**, respectivamente. Por ejemplo, $x^3$ es creciente en $\mathbb{R}$, mientras que $\dfrac{1}{x}$ es decreciente en $(0, +\infty)$, porque para $0 < x_1 < x_2$ se cumple $\dfrac{1}{x_1} > \dfrac{1}{x_2}$.
:::

:::definizione{#iniettiva titolo="Función inyectiva"}
Una función $f : A \to \mathbb{R}$ es **inyectiva** si a valores distintos de la variable les corresponden imágenes distintas.
$$
x_1 \neq x_2 \implies f(x_1) \neq f(x_2) .
$$
Cada recta horizontal corta la gráfica en *a lo sumo* un punto. Una función creciente o decreciente en un intervalo es inyectiva, porque para dos valores distintos $x_1 < x_2$ una de las imágenes es menor que la otra. La función $f(x) = x^2$ *no* es inyectiva en $\mathbb{R}$, porque $f(-2) = f(2) = 4$, pero sí lo es en $[0, +\infty)$, donde es creciente.
:::

:::definizione{#funzione-inversa titolo="Función inversa"}
Sea $f : A \to \mathbb{R}$ una función inyectiva de recorrido $f(A)$. La **función inversa** $f^{-1} : f(A) \to A$ asigna a cada $y \in f(A)$ el único $x \in A$ tal que $f(x) = y$.
$$
f^{-1}(y) = x \iff f(x) = y .
$$
Para hallarla se resuelve la ecuación $y = f(x)$ respecto de $x$. Al aplicar primero $f$ y luego $f^{-1}$ se recupera el valor inicial, de modo que $f^{-1}(f(x)) = x$ para todo $x \in A$ y $f(f^{-1}(y)) = y$ para todo $y \in f(A)$. Si volvemos a representar la variable en el eje horizontal, la gráfica de $f^{-1}$ es simétrica a la de $f$ respecto a la recta $y = x$, porque el punto $(x, y)$ pertenece a la gráfica de $f$ si y solo si $(y, x)$ pertenece a la de $f^{-1}$.
:::

:::esempio{titolo="Inversa de una función lineal"}
La función $f(x) = 2x + 3$ es creciente en $\mathbb{R}$, por lo que es inyectiva, y su recorrido es $\mathbb{R}$. Al resolver $y = 2x + 3$ respecto de $x$ se obtiene
$$
f^{-1}(y) = \frac{y - 3}{2}, \qquad y \in \mathbb{R} .
$$
Para comprobarlo, observamos que $f(1) = 5$ y $f^{-1}(5) = \dfrac{5 - 3}{2} = 1$. Al aplicar el mismo procedimiento a la función de demanda $q = 100 - 4p$ se obtiene la demanda inversa $p = 25 - \dfrac{q}{4}$, es decir, el precio al que se vende la cantidad $q$.
:::

:::definizione{#funzione-composta titolo="Función compuesta"}
Sean $f : A \to \mathbb{R}$ y $g : B \to \mathbb{R}$, y sea $x \in A$ tal que $f(x) \in B$. La **función compuesta** $g \circ f$ aplica primero $f$ y luego $g$.
$$
(g \circ f)(x) = g(f(x)) .
$$
Su dominio está formado por los valores de $x \in A$ para los que $f(x)$ pertenece al dominio de $g$. El orden de composición importa. Por ejemplo, con $f(x) = x + 1$ y $g(x) = x^2$ se obtienen $g(f(x)) = (x + 1)^2$ y $f(g(x)) = x^2 + 1$, que son funciones distintas.
:::

## Funciones lineales

:::definizione{#funzione-lineare titolo="Función lineal y pendiente"}
Una función **lineal** (en sentido estricto, afín) es una función de la forma
$$
f(x) = m x + k, \qquad m, k \in \mathbb{R},
$$
y su gráfica es una recta. El número $k = f(0)$ es la **ordenada en el origen**, es decir, la ordenada del punto en el que la recta corta el eje vertical. El número $m$ es la **pendiente**. Para dos valores cualesquiera $x_1 \neq x_2$, el cociente entre la variación de $f$ y la variación de la variable es
$$
\frac{f(x_2) - f(x_1)}{x_2 - x_1} = \frac{m x_2 - m x_1}{x_2 - x_1} = m ,
$$
por lo que $m$ representa la variación de $f$ por cada unidad en que aumenta la variable. Esta variación es siempre la misma. Si $m > 0$, la función es creciente, si $m < 0$, es decreciente y, si $m = 0$, es constante. En los modelos económicos, la función de coste lineal $C(q) = 200 + 12q$ tiene como ordenada en el origen el coste fijo, $200$, y como pendiente el coste de cada unidad adicional, $12$.

::grafico{f="0.5*x+1" punti="0,1,pieno;2,2,pieno;6,4,pieno" segmenti="2,2,6,2;6,2,6,4" etichette="3.4,1.6,Δx = 4;6.2,3,Δy = 2" xmin=-2 xmax=8 ymin=-1 ymax=6 legenda="y = \dfrac{1}{2}\,x + 1" titolo="Para $f(x) = \dfrac{1}{2}\,x + 1$, la ordenada en el origen es $1$ y a un aumento $\Delta x = 4$ le corresponde $\Delta y = 2$, por lo que la pendiente es $\dfrac{2}{4} = \dfrac{1}{2}$"}

:::

:::teorema{#retta-per-due-punti titolo="Recta que pasa por dos puntos"}
Sean $(x_1, y_1)$ y $(x_2, y_2)$ dos puntos con $x_1 \neq x_2$. Existe una única función lineal cuya gráfica pasa por ambos.
$$
f(x) = y_1 + m\,(x - x_1),
\qquad
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
Los dos puntos determinan la pendiente, que debe ser igual al cociente entre la variación de $y$ y la de $x$. Una vez fijada $m$, solo hay una recta que pase por $(x_1, y_1)$ con esa pendiente. Por sustitución se comprueba que $f(x_1) = y_1$ y que $f(x_2) = y_1 + (y_2 - y_1) = y_2$. Por ejemplo, para la recta que pasa por $(1, 3)$ y $(4, 9)$ se tiene
$$
m = \frac{9 - 3}{4 - 1} = 2,
\qquad
f(x) = 3 + 2\,(x - 1) = 2x + 1 .
$$
:::

## Funciones cuadráticas

:::teorema{#vertice-parabola titolo="Vértice de la parábola"}
Sea $f(x) = a x^2 + b x + c$ con $a \neq 0$. Su gráfica es una parábola de eje vertical cuyo vértice es el punto
$$
x_V = -\frac{b}{2a},
\qquad
y_V = f(x_V) = c - \frac{b^2}{4a} .
$$

- Si $a > 0$, la parábola se abre hacia arriba y $y_V$ es el **valor mínimo** de $f$.
- Si $a < 0$, la parábola se abre hacia abajo y $y_V$ es el **valor máximo** de $f$.

Las fórmulas se obtienen completando el cuadrado.
$$
\begin{aligned}
a x^2 + b x + c
&= a \left( x^2 + \frac{b}{a}\,x \right) + c \\[6pt]
&= a \left( x + \frac{b}{2a} \right)^2 - \frac{b^2}{4a} + c .
\end{aligned}
$$
El cuadrado $\left( x + \dfrac{b}{2a} \right)^2$ es no negativo y se anula *solo* para $x = -\dfrac{b}{2a}$. Por tanto, si $a > 0$, el valor $c - \dfrac{b^2}{4a}$ es el menor que alcanza $f$ y, si $a < 0$, es el mayor. Cuando el precio depende linealmente de la cantidad, las funciones cuadráticas permiten describir los ingresos y los beneficios. El vértice de cada parábola indica la cantidad que maximiza la magnitud correspondiente.

::grafico{f="-x^2+4*x+1" punti="2,5,pieno;-0.236,0,pieno;4.236,0,pieno" segmenti="2,0,2,5" xmin=-2 xmax=6 ymin=-4 ymax=6 titolo="En la parábola $f(x) = -x^2 + 4x + 1$ se cumple $a < 0$, de modo que el vértice $(2, 5)$ es el punto de máximo. Sus ceros son $2 \pm \sqrt{5}$"}

:::

:::esempio{titolo="Ceros y signo de una función cuadrática"}
Los ceros de $f(x) = a x^2 + b x + c$ son las soluciones de la ecuación $a x^2 + b x + c = 0$ y dependen del discriminante $\Delta = b^2 - 4ac$.

- Si $\Delta > 0$, hay dos ceros $x_1 < x_2$ y el signo de $f$ coincide con el de $a$ fuera del intervalo $[x_1, x_2]$ y es el opuesto en su interior.
- Si $\Delta = 0$, hay un solo cero en la abscisa del vértice y en los demás puntos $f$ tiene el signo de $a$.
- Si $\Delta < 0$, no hay ceros y $f$ tiene siempre el signo de $a$.

Para $f(x) = x^2 - 2x - 3$ se tiene $\Delta = 4 + 12 = 16 > 0$ y los ceros son $-1$ y $3$. Como $a = 1 > 0$, la función es positiva para $x < -1$ y para $x > 3$ y negativa para $-1 < x < 3$.
:::

## Potencias, exponenciales y logaritmos

:::definizione{#esponenziale titolo="Función exponencial"}
Sea $a > 0$ con $a \neq 1$. La **función exponencial** de base $a$ se define por
$$
f(x) = a^{x}, \qquad x \in \mathbb{R} .
$$
Es siempre positiva y toma el valor $1$ en $x = 0$. Es creciente si $a > 1$ y decreciente si $0 < a < 1$. Las propiedades de las potencias se expresan como $a^{x + y} = a^{x} a^{y}$ y $(a^{x})^{y} = a^{xy}$. La propiedad que caracteriza a la exponencial es que a incrementos iguales de la variable les corresponden *cocientes* iguales entre los valores de la función. En efecto, $\dfrac{a^{x + 1}}{a^{x}} = a$ para todo $x$. Si se invierten $1000$ euros al $5\%$ anual y los intereses se suman al capital al final de cada año, al cabo de $t$ años el capital asciende a $1000 \cdot 1{,}05^{t}$ euros, porque cada año se multiplica por $1{,}05$. La base más utilizada en análisis es el número $e \approx 2{,}718$, que se definirá como un límite al estudiar los límites de sucesiones.
:::

:::definizione{#logaritmo titolo="Logaritmo"}
Sean $a > 0$ con $a \neq 1$ y $y > 0$. El **logaritmo** en base $a$ de $y$ es el exponente al que hay que elevar $a$ para obtener $y$.
$$
\log_a y = x \iff a^{x} = y .
$$
La función $\log_a$, definida para $y > 0$, es la inversa de la exponencial de base $a$. Se escribe $\ln$ para el logaritmo en base $e$. Para $x, y > 0$ se cumplen las igualdades
$$
\log_a (xy) = \log_a x + \log_a y,
\qquad
\log_a \frac{x}{y} = \log_a x - \log_a y,
\qquad
\log_a x^{k} = k \log_a x ,
$$
y la fórmula del cambio de base $\log_a x = \dfrac{\ln x}{\ln a}$. El logaritmo permite hallar un exponente desconocido. Por ejemplo, el capital de la definición anterior se duplica cuando $1{,}05^{t} = 2$. Al tomar logaritmos en ambos miembros se obtiene
$$
t = \frac{\ln 2}{\ln 1{,}05} \approx 14{,}2 \text{ años} .
$$

::grafico{f="exp(x);log(x)" segmenti="-3,-3,5,5" punti="0,1,pieno;1,0,pieno" xmin=-3 xmax=5 ymin=-3 ymax=5 uguale=1 legenda="y = e^{x};y = \ln x" titolo="Las gráficas de $e^{x}$ y de $\ln x$ son simétricas respecto a la recta $y = x$ porque las dos funciones son inversas entre sí"}

:::

:::osservazione{#crescita-lineare-esponenziale titolo="Crecimiento lineal y crecimiento exponencial"}
Por cada unidad en que aumenta la variable, una función lineal creciente aumenta en una *cantidad* fija y una exponencial de base $a > 1$ aumenta en un *porcentaje* fijo. Por eso, a partir de cierto valor de la variable, la exponencial supera a cualquier función lineal. Las funciones $1000 \cdot 1{,}05^{t}$ y $1000 + 50\,t$ toman ambas el valor $1000$ para $t = 0$ y el valor $1050$ para $t = 1$, pero al cabo de $40$ años la primera vale unos $7040$ euros y la segunda, $3000$ euros. Estas dos leyes corresponden a la capitalización compuesta y a la capitalización simple, que se estudian en el tema de matemáticas financieras.

::grafico{f="1000*1.05^x+0*sqrt(x);1000+50*x+0*sqrt(x)" xmin=-5 xmax=45 ymin=-1000 ymax=9000 nomi="t,M" legenda="M = 1000 \cdot 1{,}05^{t};M = 1000 + 50\,t" titolo="Evolución de un capital de $1000$ euros al $5\%$ anual con crecimiento exponencial (capitalización compuesta) y lineal (capitalización simple)"}

:::

## Dominio natural

:::definizione{#dominio-naturale titolo="Dominio natural"}
Cuando una función se especifica únicamente mediante su fórmula, su **dominio natural** es el conjunto de números reales $x$ para los que la fórmula tiene sentido. Se deben cumplir las siguientes condiciones.

- Los denominadores deben ser distintos de cero.
- Los radicandos de las raíces de índice par deben ser mayores o iguales que cero.
- Los argumentos de los logaritmos deben ser estrictamente positivos.

Cuando hay varias condiciones, deben cumplirse todas a la vez. El dominio es la intersección de sus conjuntos de soluciones. Las raíces de índice impar, las exponenciales y los polinomios no imponen restricciones.
:::

:::esempio{titolo="Dominio de una función con raíz y logaritmo"}
Para $f(x) = \sqrt{x - 1} + \ln(5 - x)$, la raíz exige $x - 1 \geq 0$ y el logaritmo exige $5 - x > 0$. Las dos condiciones deben cumplirse simultáneamente.
$$
\begin{cases}
x - 1 \geq 0 \\[4pt]
5 - x > 0
\end{cases}
\iff
\begin{cases}
x \geq 1 \\[4pt]
x < 5
\end{cases}
$$
Por tanto, el dominio es el intervalo $[1, 5)$. El extremo $1$ pertenece al dominio porque $\sqrt{0} = 0$. El extremo $5$ queda excluido porque $\ln 0$ no está definido.
:::

## Demanda, oferta y equilibrio de mercado

:::definizione{#domanda-offerta titolo="Funciones de demanda y de oferta"}
La **función de demanda** $q_d(p)$ indica la cantidad de un bien que los consumidores compran al precio $p$. La **función de oferta** $q_s(p)$ indica la cantidad que los productores ponen a la venta a ese mismo precio. En general, la demanda es decreciente, la oferta es creciente y todas las magnitudes son no negativas. En economía se suele representar el precio en el eje vertical y la cantidad en el horizontal. En ese caso, la curva de demanda es la gráfica de la demanda inversa, que expresa el precio en función de la cantidad. El precio mínimo por encima del cual los productores ofrecen el bien es aquel para el que $q_s(p) = 0$. El precio máximo que los consumidores están dispuestos a pagar es aquel para el que $q_d(p) = 0$.
:::

:::definizione{#equilibrio-di-mercato titolo="Equilibrio de mercado"}
El mercado está en **equilibrio** al precio $p^*$ para el que la cantidad demandada coincide con la ofrecida,
$$
q_d(p^*) = q_s(p^*) ,
$$
y la **cantidad de equilibrio** es $q^* = q_d(p^*) = q_s(p^*)$. En la gráfica con la cantidad en el eje de abscisas y el precio en el de ordenadas, el punto de equilibrio $(q^*, p^*)$ es la intersección de las curvas de demanda y de oferta. A un precio superior a $p^*$, la oferta supera a la demanda (exceso de oferta). A un precio inferior, la demanda supera a la oferta (exceso de demanda).
:::

:::esempio{titolo="Equilibrio con demanda y oferta lineales"}
La demanda inversa y la oferta inversa de un bien son $p = 50 - 2q$ y $p = 10 + 3q$, con $q \geq 0$. En equilibrio, el precio es el mismo en ambas curvas, por lo que
$$
50 - 2q = 10 + 3q
\iff
5q = 40
\iff
q^* = 8,
\qquad
p^* = 50 - 2 \cdot 8 = 34 .
$$
El mercado alcanza el equilibrio a un precio de $34$ euros y se intercambian $8$ unidades. Lo comprobamos en la curva de oferta, donde $10 + 3 \cdot 8 = 34$. Al precio de $40$ euros, la demanda es de $q = \dfrac{50 - 40}{2} = 5$ unidades y la oferta es de $q = \dfrac{40 - 10}{3} = 10$, por lo que hay un exceso de oferta de $5$ unidades.

::grafico{f="50-2*x+0*sqrt(x*(25-x));10+3*x+0*sqrt(x)" punti="8,34,pieno" segmenti="8,0,8,34;0,34,8,34;5,40,10,40" xmin=-2 xmax=18 ymin=-10 ymax=90 nomi="q,p" legenda="p = 50 - 2q;p = 10 + 3q" titolo="La demanda y la oferta se cortan en el punto de equilibrio $(8, 34)$. Al precio $40$, el segmento horizontal entre ambas curvas representa el exceso de oferta de $10 - 5 = 5$ unidades"}

:::

## Coste, ingreso y beneficio

:::definizione{#costo-ricavo-profitto titolo="Coste, ingreso y beneficio"}
Para una empresa que produce y vende la cantidad $q$ se definen las siguientes magnitudes.

- El **coste total** $C(q)$ es la suma del **coste fijo** $C(0)$, que no depende de $q$, y del **coste variable** $C(q) - C(0)$.
- El **ingreso** es $R(q) = p\,q$, donde $p$ es el precio unitario, constante en competencia perfecta o determinado por la demanda inversa $p(q)$.
- El **beneficio** es la diferencia $\pi(q) = R(q) - C(q)$.

Con un precio constante $p = 20$ y un coste $C(q) = 200 + 12q$, el beneficio es $\pi(q) = 20q - 200 - 12q = 8q - 200$ y cada unidad vendida aporta un margen de $8$ euros. Con la demanda inversa $p = 50 - 2q$, el ingreso es $R(q) = (50 - 2q)\,q = 50q - 2q^2$, una función cuadrática.
:::

:::definizione{#punto-di-pareggio titolo="Punto de equilibrio de la empresa"}
El **punto de equilibrio** o umbral de rentabilidad (*break-even point*) es la cantidad $q_0$ para la que el ingreso cubre exactamente el coste.
$$
R(q_0) = C(q_0), \qquad \text{es decir} \qquad \pi(q_0) = 0 .
$$
Con un precio constante $p$ y un coste lineal $C(q) = F + c\,q$, donde $F$ es el coste fijo y $c$ el coste variable unitario, si $p > c$, de la ecuación $p\,q = F + c\,q$ se obtiene
$$
q_0 = \frac{F}{p - c} .
$$
El denominador $p - c$ es el margen por unidad. Se alcanza el punto de equilibrio cuando la suma de los márgenes cubre el coste fijo. Con $F = 200$, $p = 20$ y $c = 12$ se obtiene $q_0 = \dfrac{200}{8} = 25$, de modo que por debajo de $25$ unidades la empresa tiene pérdidas y por encima obtiene beneficios.

::grafico{f="20*x+0*sqrt(x);200+12*x+0*sqrt(x)" punti="25,500,pieno" segmenti="25,0,25,500" xmin=-5 xmax=45 ymin=-100 ymax=900 nomi="q,€" legenda="R = 20q;C = 200 + 12q" titolo="Las curvas de ingreso y de coste se cortan en el punto de equilibrio $q_0 = 25$, donde ambas magnitudes valen $500$ euros"}

:::

:::definizione{#costo-medio titolo="Coste medio"}
El **coste medio** (o unitario) es el coste total dividido por la cantidad producida.
$$
\bar{C}(q) = \frac{C(q)}{q}, \qquad q > 0 .
$$
Para un coste lineal $C(q) = F + c\,q$ se tiene $\bar{C}(q) = \dfrac{F}{q} + c$. A medida que aumenta $q$, el coste fijo se reparte entre más unidades, de modo que el coste medio disminuye y se acerca al coste variable unitario $c$ sin alcanzarlo. Con $C(q) = 200 + 12q$, el coste medio es de $32$ euros para $q = 10$ y de $14$ euros para $q = 100$. El comportamiento para valores grandes de $q$ se describe mediante límites. Cuando el coste no es lineal, el coste medio mínimo se halla mediante derivadas en el estudio de funciones.

::grafico{f="200/x+12+0*sqrt(x)" asintoti="y=12" punti="10,32,pieno;100,14,pieno" xmin=-20 xmax=180 ymin=-5 ymax=45 nomi="q,C̄" legenda="\bar{C}(q) = \dfrac{200}{q} + 12" titolo="El coste medio $\bar{C}(q) = \dfrac{200}{q} + 12$ es de $32$ euros para $q = 10$ y de $14$ euros para $q = 100$ y se aproxima a $12$ euros al aumentar la cantidad"}

:::
