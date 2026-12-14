---
titolo: Cálculo integral
sommario: Las primitivas y las técnicas de integración, la integral definida en el sentido de Riemann con el teorema fundamental del cálculo y el cálculo de áreas.
---

## Primitivas e integral indefinida

:::definizione{#primitiva titolo="Primitiva e integral indefinida"}
Sea $f : I \to \mathbb{R}$, donde $I$ es un intervalo. Una función $F : I \to \mathbb{R}$ es una **primitiva** de $f$ en $I$ si $F$ es derivable y $F'(x) = f(x)$ para todo $x \in I$. La **integral indefinida** de $f$ es el conjunto de todas las primitivas de $f$ y se denota por $\displaystyle\int f(x)\, dx$. Por ejemplo, $\dfrac{x^3}{3}$ es una primitiva de $x^2$, porque su derivada es $x^2$. El cálculo de primitivas es la *operación inversa* de la derivación y, mediante la fórmula fundamental del cálculo, permite reducir el cálculo de integrales definidas a la búsqueda de una primitiva.
:::

::::teorema{#due-primitive titolo="Dos primitivas difieren en una constante"}
Si $F$ y $G$ son primitivas de $f$ en el *intervalo* $I$, existe $c \in \mathbb{R}$ tal que $G(x) = F(x) + c$ para todo $x \in I$. Por tanto, una vez hallada una primitiva $F$, la integral indefinida se expresa mediante
$$
\int f(x)\, dx = F(x) + c, \qquad c \in \mathbb{R} .
$$

::grafico{f="x^3/3;x^3/3+1;x^3/3-1" xmin=-2.6 xmax=2.6 ymin=-4 ymax=4 titolo="Las tres primitivas de $x^2$ representadas son $\dfrac{x^3}{3}$ en color, $\dfrac{x^3}{3} + 1$ con línea discontinua y $\dfrac{x^3}{3} - 1$ en rojo. Cada gráfica es una traslación vertical de otra"}

:::dimostrazione
Sea $H = G - F$. La función $H$ es derivable en $I$ y $H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0$ para todo $x \in I$. Sean $x_1 < x_2$ dos puntos de $I$. Como $I$ es un intervalo, $[x_1, x_2] \subseteq I$, por lo que $H$ es continua en $[x_1, x_2]$ y derivable en $(x_1, x_2)$ y se puede aplicar el **teorema del valor medio de Lagrange**. Por tanto, existe $\xi \in (x_1, x_2)$ tal que
$$
H(x_2) - H(x_1) = H'(\xi)\,(x_2 - x_1) = 0 .
$$
Por tanto, $H$ toma el mismo valor en dos puntos cualesquiera de $I$, es decir, es **constante**, de modo que $H(x) = c$ para todo $x \in I$, de donde se deduce $G(x) = F(x) + c$.
:::
::::

:::richiamo{titolo="Teorema del valor medio de Lagrange"}
Si $f$ es continua en $[a, b]$ y derivable en $(a, b)$, existe $\xi \in (a, b)$ tal que $f(b) - f(a) = f'(\xi)\,(b - a)$.
:::

:::osservazione
*No* se puede prescindir de la hipótesis de que el dominio sea un intervalo. La función $\dfrac{1}{x}$ tiene dominio $(-\infty, 0) \cup (0, +\infty)$ y sus primitivas son $\ln|x| + c_1$ para $x > 0$ y $\ln|x| + c_2$ para $x < 0$, con **dos constantes independientes**. La expresión $\displaystyle\int \frac{1}{x}\, dx = \ln|x| + c$ presupone que se trabaja en uno de los dos intervalos.

::grafico{f="log(abs(x))+sign(x);log(abs(x))" xmin=-4 xmax=4 ymin=-3.5 ymax=3 asintoti="x=0" titolo="La primitiva de $\dfrac{1}{x}$ representada en color vale $\ln|x| + 1$ para $x > 0$ y $\ln|x| - 1$ para $x < 0$. La línea discontinua representa $\ln|x|$"}

:::

## La tabla de integrales elementales

:::teorema{#integrali-elementari titolo="Integrales elementales"}
Al leer la **tabla de derivadas** en sentido inverso se obtiene
$$
\begin{gathered}
\int x^{\alpha}\, dx = \frac{x^{\alpha+1}}{\alpha+1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{1}{x}\, dx = \ln|x| + c, \\[6pt]
\int e^{x}\, dx = e^{x} + c, \qquad
\int a^{x}\, dx = \frac{a^{x}}{\ln a} + c \ \ (a > 0,\ a \neq 1), \\[6pt]
\int \sin x\, dx = -\cos x + c, \qquad
\int \cos x\, dx = \sin x + c, \\[6pt]
\int \frac{1}{\cos^2 x}\, dx = \tan x + c, \qquad
\int \frac{1}{1+x^2}\, dx = \arctan x + c, \\[6pt]
\int \frac{1}{\sqrt{1-x^2}}\, dx = \arcsin x + c .
\end{gathered}
$$
*Cada* fórmula se comprueba derivando el segundo miembro.
:::

:::teorema{#integrali-quasi-immediati titolo="Integrales elementales en forma compuesta"}
Si en lugar de $x$ aparece una función $f(x)$ y en el integrando aparece el factor $f'(x)$, la **regla de derivación de la función compuesta**, aplicada en sentido inverso, da
$$
\begin{gathered}
\int f'(x)\, [f(x)]^{\alpha}\, dx = \frac{[f(x)]^{\alpha+1}}{\alpha+1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{f'(x)}{f(x)}\, dx = \ln|f(x)| + c, \\[6pt]
\int f'(x)\, e^{f(x)}\, dx = e^{f(x)} + c, \qquad
\int f'(x) \cos f(x)\, dx = \sin f(x) + c, \\[6pt]
\int \frac{f'(x)}{1 + [f(x)]^2}\, dx = \arctan f(x) + c .
\end{gathered}
$$
Estas integrales se llaman **casi inmediatas** porque en el integrando se reconoce la derivada $f'(x)$, salvo, en algunos casos, un factor constante.
:::

:::esempio
$$
\int \tan x\, dx = -\int \frac{-\sin x}{\cos x}\, dx = -\ln|\cos x| + c, \qquad
\int \cos x \, \sin^2 x\, dx = \frac{\sin^3 x}{3} + c
$$
En la primera integral, el numerador $-\sin x$ es la derivada del denominador $\cos x$, por lo que se aplica la **fórmula para** $\dfrac{f'}{f}$. En la segunda, el factor $\cos x$ es la derivada de $\sin x$, por lo que se aplica la fórmula para $f' f^{\alpha}$ con $\alpha = 2$.
:::

## Integración por partes

::::teorema{#per-parti titolo="Integración por partes"}
Sean $f$ y $g$ funciones derivables con derivada continua en un intervalo. Entonces
$$
\int f(x)\, g'(x)\, dx = f(x)\, g(x) - \int f'(x)\, g(x)\, dx ,
$$
y para la integral definida
$$
\int_a^b f(x)\, g'(x)\, dx = \bigl[ f(x)\, g(x) \bigr]_a^b - \int_a^b f'(x)\, g(x)\, dx .
$$
La fórmula sustituye la integral de $f g'$ por la de $f' g$. Resulta útil cuando la nueva integral es **más sencilla** que la inicial, es decir, cuando el factor elegido para derivar se simplifica al derivarlo.

:::dimostrazione
Por la **regla de derivación del producto**, $(f g)' = f' g + f g'$, por lo que $f g$ es una primitiva de $f' g + f g'$. Al integrar ambos miembros se obtiene
$$
\int f'(x)\, g(x)\, dx + \int f(x)\, g'(x)\, dx = f(x)\, g(x) + c ,
$$
y al pasar la primera integral al segundo miembro se obtiene la fórmula. La versión para la integral definida se deduce aplicando la **fórmula fundamental del cálculo** a la primitiva $f g$.
:::
::::

:::osservazione
Elección del factor que se deriva en los casos típicos

- En un producto de un polinomio por una exponencial o por un seno o un coseno, como $\displaystyle\int x e^x\, dx$, se **deriva el polinomio**, porque en cada paso disminuye su grado. Con un polinomio de grado $n$ se integra por partes $n$ veces.
- En las integrales del logaritmo y del arcotangente, como $\displaystyle\int \ln x\, dx$ y $\displaystyle\int \arctan x\, dx$, se deriva el logaritmo o el arcotangente y se toma $g'(x) = 1$.
- En el producto de una exponencial por un seno o un coseno, como $\displaystyle\int e^x \sin x\, dx$, se integra por partes dos veces y **reaparece la integral inicial**. En la igualdad obtenida se despeja la integral.
:::

:::esempio{titolo="El logaritmo con el factor 1"}
$$
\int \ln x\, dx = \int 1 \cdot \ln x\, dx = x \ln x - \int x \cdot \frac{1}{x}\, dx = x \ln x - x + c
$$
Se toman $f(x) = \ln x$ y $g'(x) = 1$, por lo que $f'(x) = \dfrac{1}{x}$ y $g(x) = x$. El producto $x \cdot \dfrac{1}{x}$ vale $1$, por lo que la nueva integral es **inmediata**.
:::

## Integración por sustitución

:::teorema{#per-sostituzione titolo="Integración por sustitución"}
Sean $f$ una función continua y $g$ una función derivable con derivada continua. Si $F$ es una primitiva de $f$, entonces
$$
\int f(g(x))\, g'(x)\, dx = F(g(x)) + c ,
$$
porque, por la regla de derivación de la función compuesta, la derivada de $F(g(x))$ es $f(g(x))\, g'(x)$. La fórmula se utiliza en *ambos sentidos*.

- En la **sustitución directa**, $t = g(x)$, se escribe $dt = g'(x)\, dx$ y la integral se convierte en $\displaystyle\int f(t)\, dt$. Una vez calculada una primitiva en la variable $t$, se vuelve a la variable $x$ mediante $t = g(x)$.
- En la **sustitución inversa**, $x = \varphi(t)$ con $\varphi$ derivable e invertible, se escribe $dx = \varphi'(t)\, dt$ y la integral $\displaystyle\int f(x)\, dx$ se convierte en $\displaystyle\int f(\varphi(t))\, \varphi'(t)\, dt$. Al final se vuelve a la variable $x$ mediante $t = \varphi^{-1}(x)$.

En la integral definida, la sustitución $t = g(x)$ transforma *también los límites de integración*, de modo que
$$
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt ,
$$
y el cálculo se completa en la variable $t$, *sin* volver a la variable $x$.
:::

:::esempio{titolo="Sustituciones típicas"}
- $t = e^x$ cuando el integrando es función de $e^x$. De $t = e^x$ se deduce $dt = e^x\, dx$, es decir, $dx = \dfrac{dt}{t}$.
- $t = \ln x$ cuando aparecen $\ln x$ y el factor $\dfrac{1}{x}$.
- $t = \sqrt{x}$, es decir, $x = t^2$, para eliminar la raíz. En general, $t = \sqrt[n]{ax+b}$.
- $x = \sin t$ con $t \in \left[ -\dfrac{\pi}{2},\ \dfrac{\pi}{2} \right]$ para integrandos que contienen $\sqrt{1 - x^2}$.

Por ejemplo, con la sustitución $t = \ln x$,
$$
\int \frac{1}{x \ln x}\, dx = \int \frac{1}{t}\, dt = \ln|t| + c = \ln\bigl|\ln x\bigr| + c .
$$
:::

## Integrales de funciones racionales

:::teorema{#funzioni-razionali titolo="Método de las fracciones simples"}
Para integrar $\dfrac{P(x)}{Q(x)}$, donde $P$ y $Q$ son polinomios, se procede como sigue.

- Si el grado de $P$ es mayor o igual que el grado de $Q$, se efectúa la **división con resto**, $\dfrac{P(x)}{Q(x)} = S(x) + \dfrac{R(x)}{Q(x)}$, donde el grado de $R$ es menor que el grado de $Q$. El polinomio $S$ se integra mediante la tabla.
- Se factoriza $Q$ y se descompone $\dfrac{R(x)}{Q(x)}$ en **fracciones simples**.
- A cada raíz real simple $x_0$ le corresponde un sumando $\dfrac{A}{x - x_0}$, cuya integral es $A \ln|x - x_0|$.
- A cada raíz real $x_0$ de multiplicidad $m$ le corresponden los sumandos $\dfrac{A_1}{x - x_0} + \dots + \dfrac{A_m}{(x - x_0)^m}$. Para $k \geq 2$, la integral de $\dfrac{A_k}{(x - x_0)^k}$ es $-\dfrac{A_k}{(k-1)\,(x - x_0)^{k-1}}$.
- A cada factor de segundo grado con discriminante negativo (raíces complejas conjugadas) le corresponde un sumando $\dfrac{Ax + B}{x^2 + px + q}$. En el numerador se aísla la derivada del denominador, que da lugar a un logaritmo, y al **completar el cuadrado** se reduce el resto a la forma $\dfrac{1}{u^2 + k^2}$, cuya integral es $\dfrac{1}{k} \arctan \dfrac{u}{k}$.

Las constantes de la descomposición se determinan mediante el **principio de identidad de los polinomios** o sustituyendo las raíces del denominador.
:::

:::esempio{titolo="Raíces reales simples"}
$$
\frac{3x}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2}, \qquad 3x = A(x+2) + B(x-1)
$$
Para $x = 1$ se obtiene $3 = 3A$, por lo que $A = 1$. Para $x = -2$ se obtiene $-6 = -3B$, por lo que $B = 2$. Por tanto,
$$
\int \frac{3x}{(x-1)(x+2)}\, dx = \ln|x-1| + 2 \ln|x+2| + c .
$$
:::

:::esempio{titolo="La forma del arcotangente"}
$$
\int \frac{1}{x^2 + 2x + 2}\, dx = \int \frac{1}{(x+1)^2 + 1}\, dx = \arctan(x+1) + c
$$
El trinomio $x^2 + 2x + 2$ tiene discriminante negativo, por lo que *no* tiene raíces reales y se **completa el cuadrado**.
:::

## La integral definida en el sentido de Riemann

:::definizione{#integrale-di-riemann titolo="Integral definida en el sentido de Riemann"}
Sea $f$ una función acotada en $[a, b]$. Una **partición** $P$ de $[a, b]$ es una elección de puntos $a = x_0 < x_1 < \dots < x_n = b$. Si se toman $m_i = \inf f$ y $M_i = \sup f$ en $[x_{i-1}, x_i]$, las sumas inferior y superior de $f$ correspondientes a $P$ son
$$
s(P) = \sum_{i=1}^{n} m_i\, (x_i - x_{i-1}), \qquad
S(P) = \sum_{i=1}^{n} M_i\, (x_i - x_{i-1}) .
$$
La función $f$ es **integrable en el sentido de Riemann** en $[a, b]$ si
$$
\sup_{P} s(P) = \inf_{P} S(P) ,
$$
y el valor común se llama **integral definida** de $f$ en $[a, b]$ y se denota por $\displaystyle\int_a^b f(x)\, dx$. Para $f \geq 0$, la integral es el área de la región comprendida entre la gráfica y el eje $x$. En general, es un *área con signo*, porque los tramos en los que $f < 0$ aportan una contribución negativa.

::cursore{tipo="riemann" titolo="Para $y = x^2$ en $[0, 2]$ con la partición en $n$ partes iguales, los rectángulos coloreados dan la suma inferior $s(P)$ y los delimitados por la línea discontinua, la suma superior $S(P)$. Al aumentar $n$, ambas sumas se acercan a la integral $\dfrac{8}{3}$"}

:::

:::teorema{#funzioni-integrabili titolo="Clases de funciones integrables"}
Si $f$ es continua en $[a, b]$ o monótona en $[a, b]$, entonces $f$ es **integrable** en $[a, b]$. Se omiten las demostraciones. *No* toda función acotada es integrable. Para la **función de Dirichlet**, que vale $1$ en los racionales y $0$ en los irracionales, toda suma inferior es igual a $0$ y toda suma superior es igual a $b - a$, por lo que la función no es integrable.
:::

## Propiedades de la integral y teorema del valor medio

:::teorema{#proprieta-integrale titolo="Propiedades de la integral definida"}
Sean $f$ y $g$ funciones integrables en $[a, b]$ y sean $\alpha, \beta \in \mathbb{R}$.

- La **linealidad** se expresa mediante la igualdad $\displaystyle\int_a^b \bigl( \alpha f(x) + \beta g(x) \bigr)\, dx = \alpha \int_a^b f(x)\, dx + \beta \int_a^b g(x)\, dx$.
- Por la **aditividad respecto del intervalo**, para todo $c \in [a, b]$ se tiene $\displaystyle\int_a^b f(x)\, dx = \int_a^c f(x)\, dx + \int_c^b f(x)\, dx$. Con el convenio $\displaystyle\int_b^a f(x)\, dx = -\int_a^b f(x)\, dx$, la fórmula se cumple cualquiera que sea el orden de los tres puntos.
- Por **monotonía**, si $f(x) \leq g(x)$ para todo $x \in [a, b]$, entonces $\displaystyle\int_a^b f(x)\, dx \leq \int_a^b g(x)\, dx$.
- La **desigualdad del valor absoluto** es $\displaystyle\left| \int_a^b f(x)\, dx \right| \leq \int_a^b |f(x)|\, dx$ y se deduce de la monotonía aplicada a $-|f| \leq f \leq |f|$.

La aditividad permite integrar las funciones definidas a trozos y las que contienen valores absolutos, dividiendo el intervalo en los puntos donde cambia la expresión.
:::

::::teorema{#teorema-della-media titolo="Teorema del valor medio para integrales"}
Si $f$ es continua en $[a, b]$, existe $c \in [a, b]$ tal que
$$
\int_a^b f(x)\, dx = f(c)\,(b - a) .
$$
El número $\dfrac{1}{b-a} \displaystyle\int_a^b f(x)\, dx$ es el **valor medio** de $f$ en $[a, b]$, por lo que el teorema afirma que una función continua **alcanza su valor medio**. Se utiliza en la demostración del teorema fundamental del cálculo.

::grafico{f="x^2" area="x^2;0;0;2" segmenti="0,1.3333,2,1.3333;2,0,2,1.3333;1.1547,0,1.1547,1.3333" punti="1.1547,1.3333,pieno;1.1547,0,pieno,c" xmin=-0.4 xmax=2.6 ymin=-0.4 ymax=4.6 titolo="Para $f(x) = x^2$ en $[0, 2]$, el valor medio es $\dfrac{4}{3}$. El rectángulo trazado con línea discontinua, de base $[0, 2]$ y altura $\dfrac{4}{3}$, tiene la misma área que la región coloreada, y $f(c) = \dfrac{4}{3}$ para $c = \dfrac{2}{\sqrt{3}}$"}

:::dimostrazione
Por el **teorema de Weierstrass**, $f$ tiene mínimo $m$ y máximo $M$ en $[a, b]$. Como $m \leq f(x) \leq M$ para todo $x \in [a, b]$, por la monotonía de la integral se tiene
$$
m\,(b - a) \leq \int_a^b f(x)\, dx \leq M\,(b - a) ,
$$
por lo que el número $\mu = \dfrac{1}{b-a} \displaystyle\int_a^b f(x)\, dx$ pertenece a $[m, M]$. Por el **teorema de los valores intermedios**, $f$ toma *todos* los valores comprendidos entre $m$ y $M$, por lo que existe $c \in [a, b]$ con $f(c) = \mu$, que es lo que se quería demostrar.
:::
::::

:::richiamo{titolo="Teorema de Weierstrass"}
Si $f$ es continua en $[a, b]$, alcanza un máximo y un mínimo, es decir, existen $x_m, x_M \in [a, b]$ tales que $f(x_m) \leq f(x) \leq f(x_M)$ para todo $x \in [a, b]$.
:::

:::richiamo{titolo="Teorema de los valores intermedios"}
Si $f$ es continua en $[a, b]$ con mínimo $m$ y máximo $M$, para todo $y \in [m, M]$ existe $x \in [a, b]$ con $f(x) = y$.
:::

## Función integral y teorema fundamental del cálculo

:::definizione{#funzione-integrale titolo="Función integral"}
Sea $f$ una función integrable en $[a, b]$. La **función integral** con punto inicial $a$ es
$$
F(x) = \int_a^x f(t)\, dt, \qquad x \in [a, b] .
$$
La variable $x$ es el límite superior de integración. La variable de integración $t$ es *muda* y se denota con una letra distinta de $x$. La función integral permite construir una nueva función a partir de $f$ incluso cuando las primitivas no se pueden expresar mediante funciones elementales, como ocurre con $f(t) = e^{-t^2}$.

::grafico{f="exp(-x^2)" area="exp(-x^2);0;0;1.2" punti="1.2,0,pieno,x" nomi="t,y" xmin=-2.5 xmax=2.5 ymin=-0.2 ymax=1.3 titolo="Para $x > 0$, $F(x) = \int_0^x e^{-t^2} dt$ es el área coloreada bajo la gráfica de $y = e^{-t^2}$ entre $0$ y $x$. Al desplazar $x$ cambia el área"}

:::

::::teorema{#teorema-fondamentale titolo="Teorema fundamental del cálculo"}
Sea $f$ una función continua en $[a, b]$. Entonces la función integral $F(x) = \displaystyle\int_a^x f(t)\, dt$ es derivable en $[a, b]$ y
$$
F'(x) = f(x) \qquad \text{para todo } x \in [a, b] ,
$$
donde en los extremos $a$ y $b$ se consideran la derivada por la derecha y la derivada por la izquierda, respectivamente. Por tanto, *toda* función continua en un intervalo **admite primitivas** y la función integral es una de ellas. El teorema relaciona la derivación y la integración y de él se deduce la fórmula fundamental del cálculo.

::grafico{f="2+sin(x)" area="2+sin(x);0;1;2" punti="1,0,pieno,x;2,0,pieno,x + h" nomi="t,y" xmin=-0.4 xmax=3.6 ymin=-0.4 ymax=3.6 titolo="$F(x + h) - F(x)$ es el área de la franja coloreada entre $x$ y $x + h$, bajo la gráfica de $f$. Por el teorema del valor medio, vale $f(c_h) \cdot h$"}

:::dimostrazione
Sean $x \in [a, b]$ y $h \neq 0$ con $x + h \in [a, b]$. Por la **aditividad** de la integral respecto del intervalo se tiene
$$
F(x + h) - F(x) = \int_x^{x+h} f(t)\, dt .
$$
Por el **teorema del valor medio** aplicado al intervalo de extremos $x$ y $x + h$, existe $c_h$, comprendido entre $x$ y $x + h$, tal que $\displaystyle\int_x^{x+h} f(t)\, dt = f(c_h)\, h$. Para $h < 0$ se aplica el teorema en $[x + h,\ x]$ y el convenio sobre el intercambio de los límites de integración da la misma igualdad. Por tanto,
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Cuando $h \to 0$, el punto $c_h$, comprendido entre $x$ y $x + h$, tiende a $x$. Como $f$ es continua en $x$, se tiene $f(c_h) \to f(x)$. Por tanto, $F$ es **derivable** en $x$ y $F'(x) = f(x)$.
:::
::::

:::richiamo{titolo="Teorema del valor medio para integrales"}
Si $f$ es continua en $[a, b]$, existe $c \in [a, b]$ tal que $\displaystyle\int_a^b f(x)\, dx = f(c)\,(b - a)$.
:::

:::teorema{#formula-fondamentale titolo="Fórmula fundamental del cálculo"}
Si $f$ es continua en $[a, b]$ y $G$ es una primitiva de $f$, entonces
$$
\int_a^b f(x)\, dx = G(b) - G(a) = \bigl[ G(x) \bigr]_a^b .
$$
Se deduce del **teorema fundamental**, ya que la función integral $F$ y $G$ son primitivas de la *misma* función en el intervalo $[a, b]$. Por tanto, $G = F + c$, de donde se deduce $G(b) - G(a) = F(b) - F(a) = \displaystyle\int_a^b f(x)\, dx$, dado que $F(a) = 0$.
:::

:::esempio
$$
\int_0^{\pi} \sin x\, dx = \bigl[ -\cos x \bigr]_0^{\pi} = -\cos \pi + \cos 0 = 2
$$
Una primitiva de $\sin x$ es $-\cos x$, por lo que se **evalúa la primitiva en los extremos** y se restan los valores obtenidos.
:::

:::teorema{#estremi-variabili titolo="Derivada de una función integral con límites de integración variables"}
Sean $f$ una función continua y $\alpha$, $\beta$ funciones derivables. Entonces la función
$$
H(x) = \int_{\alpha(x)}^{\beta(x)} f(t)\, dt
$$
es derivable y
$$
H'(x) = f(\beta(x))\, \beta'(x) - f(\alpha(x))\, \alpha'(x) .
$$
La fórmula se deduce escribiendo $H(x) = F(\beta(x)) - F(\alpha(x))$, donde $F$ es una primitiva de $f$, y derivando las **funciones compuestas**, ya que $F' = f$ por el **teorema fundamental**. Por ejemplo,
$$
\frac{d}{dx} \int_0^{x^3} \cos(t^2)\, dt = 3x^2 \cos(x^6) .
$$
:::

## Áreas entre curvas

:::teorema{#aree titolo="Área entre dos curvas"}
Sean $f$ y $g$ funciones continuas en $[a, b]$ con $f(x) \geq g(x)$ para todo $x \in [a, b]$. El área de la región comprendida entre ambas gráficas es
$$
\mathcal{A} = \int_a^b \bigl( f(x) - g(x) \bigr)\, dx .
$$
La fórmula se cumple *también* cuando las dos funciones toman valores negativos, porque en la integral aparece la diferencia $f - g$, que es no negativa. Si las gráficas se cortan, se resuelve $f(x) = g(x)$, se divide el intervalo en los puntos de intersección mediante la aditividad y en cada tramo se integra la **diferencia entre la función mayor y la menor**. Para $g = 0$ se obtiene el área entre la gráfica de $f$ y el eje $x$.

::grafico{f="1-x^2;-x-1" area="1-x^2;-x-1;-1;2" punti="-1,0,pieno;2,-3,pieno" xmin=-2 xmax=3 ymin=-4 ymax=2 titolo="La región entre $y = 1 - x^2$ y $y = -x - 1$ (línea discontinua) en $[-1, 2]$ se encuentra en gran parte por debajo del eje $x$. Su área es $\int_{-1}^{2} (2 + x - x^2) dx = \dfrac{9}{2}$"}

:::

:::attenzione
Cuando $f$ cambia de signo, la integral y el área son **números distintos**. Se tiene $\displaystyle\int_0^{2\pi} \sin x\, dx = 0$, mientras que el área entre la gráfica y el eje $x$ en $[0, 2\pi]$ vale $\displaystyle\int_0^{\pi} \sin x\, dx - \int_{\pi}^{2\pi} \sin x\, dx = 4$, porque los dos arcos delimitan áreas *iguales* y sus contribuciones a la integral son *opuestas*.

::grafico{f="sin(x)" area="sin(x);0;0;6.2832" etichette="1.45,0.4,+;4.55,-0.55,−" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 titolo="En $[0, 2\pi]$, los dos arcos de $y = \sin x$ delimitan regiones de área $2$, cuyas contribuciones a la integral son $+2$ y $-2$"}

:::

:::esempio
Área de la región comprendida entre la parábola $y = x^2$ y la recta $y = x$. De $x^2 = x$ se obtienen las intersecciones $x = 0$ y $x = 1$. En $[0, 1]$, la recta está **por encima** de la parábola, por lo que
$$
\mathcal{A} = \int_0^1 (x - x^2)\, dx = \left[ \frac{x^2}{2} - \frac{x^3}{3} \right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6} .
$$

::grafico{f="x;x^2" area="x;x^2;0;1" punti="0,0,pieno;1,1,pieno" xmin=-0.5 xmax=1.6 ymin=-0.4 ymax=1.6 titolo="El área de la región entre la recta $y = x$ y la parábola $y = x^2$ (línea discontinua) para $0 \leq x \leq 1$ es $\dfrac{1}{6}$"}

:::
