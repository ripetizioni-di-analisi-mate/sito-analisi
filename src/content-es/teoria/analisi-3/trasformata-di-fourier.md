---
titolo: "Transformada de Fourier y convolución"
sommario: "Convención de la transformada, propiedades, convolución, inversión, teorema de Plancherel, distribuciones y aplicaciones a la resolución de ecuaciones."
---

## Convención y existencia de la transformada

Las frecuencias de Fourier de una función periódica son discretas. Para una función definida en la recta, la frecuencia puede tomar cualquier valor real.

:::definizione{#fourier titolo="Transformada de Fourier"}
Para $f\in L^1(\mathbb R)$ se adopta la convención
$$
\widehat f(\xi)=\int_{\mathbb R}f(x)e^{-i\xi x}\,dx.
$$
La frecuencia $\xi$ es angular. La transformada es acotada y continua, satisface $\|\widehat f\|_\infty\le\|f\|_1$ y tiende a cero cuando $|\xi|\to\infty$ (lema de Riemann-Lebesgue). La continuidad se deduce del teorema de la convergencia dominada. Para demostrar que el límite en el infinito es cero, primero se prueba el resultado para las funciones escalonadas de soporte compacto y luego se aplica la densidad de estas funciones en $L^1$.

La convención determina los factores $2\pi$ que aparecen en la fórmula de inversión y en la identidad de Plancherel. En los ejercicios del capítulo se utiliza siempre esta definición.
:::

:::osservazione
El valor $\widehat f(0)=\int_{\mathbb R} f$ es la integral con signo de la función dada. Si la función es real, para $\xi\ne0$ se calcula la parte real ponderando $f$ con $\cos(\xi x)$ y la parte imaginaria ponderándola con $-\sin(\xi x)$. Si $f$ es real y par, el segundo integrando es impar y su integral es cero, mientras que para el primero basta con integrar en la semirrecta positiva y duplicar el resultado. Esta comprobación permite detectar un término imaginario espurio antes de terminar el cálculo.

Para demostrar la continuidad, se observa que, si $\xi_n\to\xi$, el factor $e^{-i\xi_nx}$ converge para todo $x$ y tiene módulo uno. La función $|f|$ es una cota superior común del módulo de los integrandos, por lo que la convergencia dominada da $\widehat f(\xi_n)\to\widehat f(\xi)$. Para estudiar el límite en el infinito, se considera la función indicadora de $[a,b]$. Su transformada es la diferencia de dos exponenciales dividida por $i\xi$ y su módulo es a lo sumo $\dfrac2{|\xi|}$. En el caso general, se aproxima $f$ en $L^1$ mediante una función escalonada $g$. La estimación $\|\widehat f-\widehat g\|_\infty\le\|f-g\|_1$ permite controlar el error para todas las frecuencias, incluso cuando tienden a infinito.
:::

:::osservazione
La continuidad es uniforme en toda la recta. Para comparar dos frecuencias separadas por una distancia $|h|$, se extrae el factor común $e^{-i\xi x}$, de módulo uno, y se obtiene la estimación
$$
\left|\widehat f(\xi+h)-\widehat f(\xi)\right|
\le \int_{\mathbb R}|f(x)|\left|e^{-ihx}-1\right|\,dx .
$$
El segundo factor del integrando de la derecha tiende a cero para todo $x$ y es a lo sumo dos. Por convergencia dominada se obtiene, por tanto, un límite independiente de $\xi$. Si $f$ se anula fuera de $[-A,A]$, con $A>0$, también se puede obtener una cota explícita. En efecto, $\left|e^{-ihx}-1\right|=2\left|\sin\left(\dfrac{hx}{2}\right)\right|\le |hx|$, por lo que el módulo de la diferencia entre las transformadas es a lo sumo $A|h|\|f\|_1$. Esta estimación describe la variación de la transformada al desplazar la frecuencia, mientras que el lema de Riemann-Lebesgue describe el valor de la transformada a altas frecuencias.
:::

## Transformadas elementales

:::esempio{#esempi-fourier titolo="Intervalos, exponenciales y gaussianas"}
Para $a>0$,
$$
\widehat{\mathbf1_{[-a,a]}}(\xi)=\frac{2\sin(a\xi)}{\xi},\qquad
\widehat{\mathbf1_{[-a,a]}}(0)=2a.
$$
Se integra la exponencial entre $-a$ y $a$. El valor en cero se obtiene por continuidad. Al integrar por separado en las dos semirrectas se obtiene
$$
\widehat{e^{-a|x|}}(\xi)=\frac1{a+i\xi}+\frac1{a-i\xi}
=\frac{2a}{a^2+\xi^2}.
$$
Para la gaussiana se cumple
$$
\widehat{e^{-ax^2}}(\xi)=\sqrt{\frac\pi a}\,e^{-\frac{\xi^2}{4a}}.
$$
Una forma de demostrar la fórmula consiste en derivar la transformada respecto de $\xi$ e integrar por partes para obtener la ecuación $F'=-\dfrac{\xi}{2a}F$. El dato inicial viene dado por la integral gaussiana $F(0)=\sqrt{\dfrac\pi a}$.
:::

:::osservazione
Para demostrar la fórmula de la gaussiana, sean $g(x)=e^{-ax^2}$ y $F=\widehat g$. Se puede derivar respecto de la frecuencia porque $xg$ es integrable. Como $g'=-2axg$, se obtiene
$$
F'(\xi)=\frac{i}{2a}\int_{\mathbb R}g'(x)e^{-i\xi x}\,dx.
$$
Por integración por partes, la integral de la derecha vale $i\xi F(\xi)$. El signo negativo de la ecuación $F'=-\dfrac{\xi}{2a}F$ procede, por tanto, de que $i^2=-1$. Al multiplicar por $e^{\frac{\xi^2}{4a}}$ se comprueba que $F(\xi)e^{\frac{\xi^2}{4a}}$ es constante. El valor de la constante se determina en cero. Este cálculo evita desplazar el camino de integración en el plano complejo y solo utiliza las dos operaciones que justifican las estimaciones de integrabilidad.
:::

:::esempio{titolo="De la duración de un pulso a la distancia entre los ceros"}
Para el pulso en $[-a,a]$, la transformada vale $2a$ en el centro. Sus ceros distintos del origen son $\xi=\dfrac{k\pi}{a}$ para $k\in\mathbb Z\setminus\{0\}$. Al duplicar $a$, se duplica el valor en cero y se reduce a la mitad la distancia entre dos ceros consecutivos distintos del origen situados en el mismo semieje. Por tanto, el pico central es más alto y más estrecho. La transformada alterna de signo de un intervalo entre ceros consecutivos al siguiente porque, en cada semirrecta, el denominador conserva su signo y el seno cambia de signo.

::grafico{f="2*sin(x)/x;2*sin(2*x)/x" punti="0,2,pieno;0,4,pieno;1.570796,0,pieno;3.141593,0,pieno" nomi="ξ,F" xmin=-10 xmax=10 ymin=-1.25 ymax=4.65 legenda="\frac{2\sin(\xi)}{\xi};\frac{2\sin(2\xi)}{\xi}" titolo="Las transformadas de los pulsos en $[-1,1]$ y $[-2,2]$ tienen su primer cero positivo en $\pi$ y $\dfrac{\pi}{2}$, respectivamente"}
:::

:::esempio{titolo="Dos ritmos de decaimiento a altas frecuencias"}
Para $a=1$, la exponencial bilateral y la gaussiana tienen transformadas positivas. La cola de la transformada de la primera es del orden de $\xi^{-2}$, porque al multiplicarla por $\xi^2$ el producto tiende a $2$. En el dominio de la frecuencia, la gaussiana decrece más deprisa que cualquier potencia inversa, ya que para todo $m>0$ se cumple $|\xi|^m e^{-\dfrac{\xi^2}{4}}\to0$. La diferencia también se puede explicar por la regularidad de la función original. La gaussiana admite derivadas integrables de todos los órdenes, mientras que la primera derivada de $e^{-|x|}$ presenta un salto en cero.

::grafico{f="2/(1+x^2);sqrt(pi)*exp(-x^2/4)" nomi="ξ,F" xmin=-7 xmax=7 ymin=-0.2 ymax=2.3 legenda="\frac{2}{1+\xi^2};\sqrt{\pi}e^{-\frac{\xi^2}{4}}" titolo="En el dominio de la frecuencia, la gaussiana decrece más deprisa que la transformada de la exponencial bilateral"}
:::

:::esempio{titolo="Dos pulsos de signo opuesto"}
Sea $p$ la diferencia entre la función indicadora de $[0,1]$ y la de $[1,2]$. Los dos intervalos tienen la misma longitud, por lo que la integral de $p$ es cero y $\widehat p(0)=0$. Para $\xi\ne0$, al integrar en ambos intervalos se obtiene
$$
\begin{aligned}
\widehat p(\xi)
&=\frac{1-e^{-i\xi}}{i\xi}
  -\frac{e^{-i\xi}-e^{-2i\xi}}{i\xi}\\[6pt]
&=\frac{(1-e^{-i\xi})^2}{i\xi}.
\end{aligned}
$$
El primer factor $1-e^{-i\xi}$ procede de la integración en un intervalo de longitud uno. El segundo aparece al restar la contribución del segundo intervalo, desplazado una unidad. Para $\xi$ próximo a cero, el cociente $\dfrac{1-e^{-i\xi}}{\xi}$ tiende a $i$, por lo que $\widehat p(\xi)=i\xi+o(\xi)$. Las integrales de los dos pulsos se cancelan, lo que explica el cero en el origen, mientras que el término lineal mide cómo varía la transformada cerca de ese cero.
:::

## Traslaciones, modulaciones y dilataciones

::::teorema{#proprieta-fourier titolo="Propiedades algebraicas"}
Para $f\in L^1$, $a,b\in\mathbb R$ y $c\ne0$,
$$
\begin{aligned}
\mathcal F[f(x-a)](\xi)&=e^{-ia\xi}\widehat f(\xi),\\
\mathcal F[e^{ibx}f(x)](\xi)&=\widehat f(\xi-b),\\
\mathcal F[f(cx)](\xi)&=\frac1{|c|}\widehat f\left(\frac\xi c\right).
\end{aligned}
$$
La transformada es lineal. Si $f$ es real y par, la transformada es real y par. Si es real e impar, la transformada es imaginaria pura e impar. Por tanto, una traslación en el espacio introduce un factor de fase, mientras que una modulación desplaza las frecuencias.

:::dimostrazione
Las tres integrales se reducen a la definición de $\widehat f$. La traslación y la dilatación conservan la integrabilidad, y la modulación equivale a multiplicar por un factor de módulo uno. Para la traslación se hace el cambio $y=x-a$ y se obtiene
$$
\begin{aligned}
\mathcal F[f(x-a)](\xi)
&=\int_{\mathbb R} f(y)e^{-i\xi(y+a)}\,dy\\
&=e^{-ia\xi}\widehat f(\xi).
\end{aligned}
$$
Para la modulación, al sumar los exponentes se obtiene
$$
\begin{aligned}
\mathcal F[e^{ibx}f(x)](\xi)
&=\int_{\mathbb R} f(x)e^{-i(\xi-b)x}\,dx\\
&=\widehat f(\xi-b).
\end{aligned}
$$
Para la dilatación, el cambio $y=cx$ introduce en la medida el factor $\dfrac1{|c|}$, porque si $c<0$ se invierten los límites de integración. El núcleo pasa a ser $e^{-i\frac{\xi}{c}y}$, por lo que
$$
\mathcal F[f(cx)](\xi)
=\frac1{|c|}\int_{\mathbb R} f(y)e^{-i\frac{\xi}{c}y}\,dy
=\frac1{|c|}\widehat f\left(\frac{\xi}{c}\right).
$$
La linealidad se deduce de la linealidad de la integral absolutamente convergente. Si la función original es real y par, su producto con el seno es impar y su producto con el coseno es par respecto de $x$. La primera integral se anula y la segunda es una función par de $\xi$. Si la función original es real e impar, se anula la contribución del coseno y queda la del seno, imaginaria e impar respecto de $\xi$.
:::
::::

:::esempio{titolo="Desplazamiento de una banda de frecuencias"}
Sea $g(x)=e^{-x^2}$ y defínase $f(x)=e^{3ix}g(x)$. Al multiplicar por $e^{-i\xi x}$ se combinan los exponentes y se obtiene $e^{-i(\xi-3)x}g(x)$. Por tanto, la transformada de $f$ es la gaussiana $\widehat g(\xi-3)$, con máximo en $\xi=3$. El factor real $\cos(3x)$ es la suma de las dos modulaciones $e^{3ix}$ y $e^{-3ix}$ dividida por dos. Así, para $g(x)\cos(3x)$ se obtienen dos copias desplazadas, centradas en $3$ y $-3$, cada una con coeficiente $\dfrac12$. La simetría del resultado concuerda con el hecho de que la función original es real y par.

::grafico{f="sqrt(pi)*exp(-x^2/4);sqrt(pi)*exp(-(x-3)^2/4);sqrt(pi)/2*(exp(-(x-3)^2/4)+exp(-(x+3)^2/4))" nomi="ξ,F" xmin=-8 xmax=8 ymin=-0.15 ymax=2.2 legenda="\widehat g(\xi);\widehat g(\xi-3);\mathcal F[g\cos(3x)]" titolo="La modulación compleja desplaza la gaussiana en el dominio de la frecuencia. El coseno da lugar a la suma de dos copias simétricas"}
:::

:::osservazione
En la dilatación también hay que considerar el caso $c<0$. Con el cambio $u=cx$ se invierte el sentido de integración y el factor del cambio de variable pasa a ser $\dfrac1{|c|}$. El signo de $c$ se conserva en el argumento $\dfrac{\xi}{c}$, por lo que se produce una reflexión en la frecuencia. Si $c>1$, la función original se comprime en la recta y la transformada se ensancha, a la vez que su valor en cero se reduce en un factor $c$. El valor en cero puede comprobarse directamente integrando la función dilatada.
:::

:::osservazione
Para una función real integrable, incluso si no es par ni impar, al tomar el conjugado de la integral se obtiene $\overline{\widehat f(\xi)}=\widehat f(-\xi)$. Por tanto, los valores de la transformada en frecuencias opuestas tienen el mismo módulo, partes reales iguales y partes imaginarias opuestas. Por ejemplo, si $g$ es real y par y se define $f(x)=g(x-1)$, entonces
$$
\widehat f(\xi)=(\cos\xi-i\sin\xi)\widehat g(\xi).
$$
En general, la traslación introduce una parte imaginaria. Como $\widehat g$ es real y par, el producto con el coseno da la parte real, que es par, y el término con el seno da la parte imaginaria, que es impar. En particular, el módulo de la transformada de la exponencial bilateral trasladada es par, aunque la función original esté centrada en un punto distinto del origen.
:::

## Derivadas y multiplicaciones

::::teorema{#derivate-fourier titolo="Derivación y frecuencia"}
Si $f$ es absolutamente continua en todo compacto y $f,f'\in L^1(\mathbb R)$, entonces
$$
\widehat{f'}(\xi)=i\xi\widehat f(\xi).
$$
Si $f$ y $xf$ pertenecen a $L^1$, entonces
$$
\frac d{d\xi}\widehat f(\xi)=-i\,\widehat{xf}(\xi),\qquad
\widehat{xf}(\xi)=i\,\widehat f'(\xi).
$$
Para las funciones de Schwartz se pueden repetir estas operaciones hasta cualquier orden. En particular, $\widehat{f''}=-\xi^2\widehat f$.

:::dimostrazione
Para demostrar la primera identidad, se integra por partes respecto de $x$. En $[-R,R]$, con $R>0$, se obtiene
$$
\int_{-R}^{R}f'(x)e^{-i\xi x}\,dx
=\big[f(x)e^{-i\xi x}\big]_{-R}^{R}
+i\xi\int_{-R}^{R}f(x)e^{-i\xi x}\,dx .
$$
Los límites de $f$ en ambos extremos existen porque la variación entre dos puntos de una misma cola es, a lo sumo, la integral del módulo de $f'$ entre esos puntos. Ambos límites son nulos por la integrabilidad de $f$. Por tanto, el término de frontera tiende a cero y las integrales convergen absolutamente. Para demostrar la segunda identidad, se deriva respecto de $\xi$. El módulo del cociente incremental del factor exponencial es a lo sumo $|x|$, de modo que el módulo de su producto por $f$ está acotado por $|xf(x)|$. Al pasar al límite bajo el signo integral aparece el factor $-ix$ y se obtiene la fórmula.
:::
::::

:::esempio{titolo="La derivada de una gaussiana"}
Para $g(x)=e^{-x^2}$ se tiene $g'(x)=-2xe^{-x^2}$. Como tanto $g$ como $g'$ son integrables y $g$ tiende a cero en ambos extremos, se puede integrar por partes en un intervalo finito y después pasar al límite. Se obtiene $\widehat{g'}(\xi)=i\xi\sqrt{\pi}e^{-\dfrac{\xi^2}{4}}$. La transformada es imaginaria pura, como cabe esperar de una derivada real e impar. Además, se anula en cero porque la integral de $g'$ es la diferencia de dos límites nulos. Para calcular la derivada de la transformada se puede derivar bajo el signo integral. El módulo del cociente incremental de la exponencial está acotado por $|x|$, por lo que la función dominante buscada es $|xg(x)|$.

::grafico{f="sqrt(pi)*exp(-x^2/4);sqrt(pi)*x*exp(-x^2/4)" nomi="ξ,F" xmin=-6 xmax=6 ymin=-1.9 ymax=2.05 legenda="\widehat g(\xi);\operatorname{Im}\widehat{g'}(\xi)" titolo="Derivar equivale a multiplicar por $i\xi$ en el dominio de la frecuencia. La gráfica representa la parte imaginaria de $\widehat{g'}$"}
:::

:::esempio{titolo="Curvatura de la transformada en la frecuencia cero"}
Para $f=\mathbf1_{[-2,2]}$, tanto la propia función como sus productos por $x$ y por $x^2$ son integrables. Por tanto, se puede derivar dos veces respecto de $\xi$. Cada derivación de la exponencial introduce un factor $-ix$. Al tomar $\xi=0$ después de derivar se obtiene
$$
\begin{aligned}
\widehat f'(0)&=-i\int_{-2}^{2}x\,dx=0,\\[6pt]
\widehat f''(0)&=-\int_{-2}^{2}x^2\,dx=-\frac{16}{3}.
\end{aligned}
$$
La primera integral es nula porque el integrando es impar. En la segunda aparece el signo menos porque $(-i)^2=-1$. Como $\widehat f(0)=4$, el desarrollo de Taylor en cero da $\widehat f(\xi)=4-\dfrac83\xi^2+o(\xi^2)$. Se obtiene el mismo coeficiente al desarrollar el seno en la fórmula $\dfrac{2\sin(2\xi)}{\xi}$. El cálculo a partir de los momentos también es válido cuando la integral de Fourier no se puede expresar mediante funciones elementales.
:::

## Convolución

:::definizione{#convoluzione titolo="Convolución y transformada"}
Para $f,g\in L^1(\mathbb R)$, la **convolución** se define por
$$
(f*g)(x)=\int_{\mathbb R}f(x-y)g(y)\,dy.
$$
En el caso de las funciones indicadoras, esta integral mide la superposición de los soportes. Por ejemplo, la intersección de $[0,1]$ y $[x-1,x]$ tiene longitud uno para $x=1$.
:::

::::teorema{#teorema-convoluzione titolo="Transformada de una convolución"}
Si $f,g\in L^1(\mathbb R)$, la convolución existe en casi todo punto, pertenece a $L^1$ y satisface $\|f*g\|_1\le\|f\|_1\|g\|_1$. Además, se cumple
$$
\widehat{f*g}=\widehat f\,\widehat g.
$$
Por ejemplo, la transformada de la función triangular que se obtiene al convolucionar dos indicadoras iguales es el cuadrado de la transformada de la indicadora.

:::dimostrazione
Primero se demuestra la integrabilidad absoluta del producto en las dos variables. El cambio $u=x-y$ conserva la medida en $x$. Por el teorema de Tonelli,
$$
\begin{aligned}
\int_{\mathbb R}\int_{\mathbb R}|f(x-y)|\,|g(y)|\,dy\,dx
&=\int_{\mathbb R}|g(y)|
 \left(\int_{\mathbb R}|f(u)|\,du\right)dy\\
&=\|f\|_1\|g\|_1.
\end{aligned}
$$
Este valor es finito. Por tanto, la integral interior existe para casi todo $x$ y la desigualdad triangular da la cota de $\|f*g\|_1$. El núcleo de la transformada tiene módulo uno, por lo que también se puede aplicar el teorema de Fubini a la integral compleja. Con el mismo cambio de variable se obtiene
$$
\begin{aligned}
\widehat{f*g}(\xi)
&=\int_{\mathbb R}\int_{\mathbb R}f(u)g(y)e^{-i\xi(u+y)}\,du\,dy\\
&=\left(\int_{\mathbb R}f(u)e^{-i\xi u}\,du\right)
 \left(\int_{\mathbb R}g(y)e^{-i\xi y}\,dy\right)\\
&=\widehat f(\xi)\widehat g(\xi).
\end{aligned}
$$
:::
::::

:::osservazione
Para las funciones de Schwartz también se cumple $\widehat{fg}=\dfrac1{2\pi}\widehat f*\widehat g$. La convolución de las indicadoras de dos intervalos mide la longitud de su superposición tras el desplazamiento. Para $\mathbf1_{[0,a]}*\mathbf1_{[0,a]}$ se obtiene la función triangular que vale $x$ en $[0,a]$, $2a-x$ en $[a,2a]$ y cero en el resto de la recta.
:::

:::esempio{titolo="Superposición de dos intervalos de distinta longitud"}
Para $f=\mathbf1_{[0,2]}$ y $g=\mathbf1_{[0,1]}$, si se fija $x$, la condición $f(x-y)=1$ equivale a $x-2\le y\le x$. Por tanto, el integrando vale uno en la intersección de $[x-2,x]$ con $[0,1]$ y cero fuera de ella. Al aumentar $x$, la longitud de la intersección crece de cero a uno en $[0,1]$, permanece igual a uno en $[1,2]$ y disminuye de uno a cero en $[2,3]$. Se obtiene un trapecio. Su área es $2$, que coincide con el producto de las masas $\int f=2$ y $\int g=1$.

::grafico{linee="0,0 1,1 2,1 3,0" poligoni="0,0 1,1 2,1 3,0" punti="1,1,pieno;2,1,pieno" xmin=-0.4 xmax=3.55 ymin=-0.2 ymax=1.4 titolo="La convolución de $\mathbf1_{[0,2]}$ y $\mathbf1_{[0,1]}$ es constante cuando el intervalo más corto queda completamente contenido en el otro"}
:::

:::osservazione
Para justificar el intercambio del orden de integración en la fórmula de la transformada de $f*g$, se considera primero la integral doble del módulo. Con $u=x-y$ se obtiene $\int |g(y)|\int|f(u)|\,du\,dy=\|f\|_1\|g\|_1$. Como este producto es finito, se puede aplicar el teorema de Fubini incluso en presencia del factor $e^{-i\xi x}$. Tras el cambio de variable se tiene $e^{-i\xi x}=e^{-i\xi u}e^{-i\xi y}$, de modo que cada factor depende de una sola variable y las dos integrales se separan.
:::

:::esempio{titolo="Media de una exponencial en un intervalo móvil"}
Sean $f(x)=e^{-|x|}$ y $g=\mathbf1_{[0,1]}$. En la convolución se toma primero como variable de integración la de la indicadora y después se hace el cambio $u=x-y$. Se obtiene
$$
(f*g)(x)=\int_0^1 e^{-|x-y|}\,dy
=\int_{x-1}^{x} e^{-|u|}\,du.
$$
El intervalo tiene longitud uno, por lo que esta integral es la media de $f$ en el intervalo cuyo extremo derecho es $x$. Si $x\le0$, todo el intervalo de integración está en la semirrecta negativa y el integrando vale $e^u$. Si $x\ge1$, el intervalo está en la semirrecta positiva y el integrando vale $e^{-u}$. Para $0<x<1$, el intervalo contiene el cero en su interior, por lo que se calculan por separado las dos contribuciones. Se obtiene así
$$
(f*g)(x)=\begin{cases}
e^x-e^{x-1},&x\le 0,\\
2-e^{x-1}-e^{-x},&0<x<1,\\
e^{1-x}-e^{-x},&x\ge1.
\end{cases}
$$
La función es positiva también fuera de $[0,1]$, porque la exponencial es positiva en toda la recta. Además, por el teorema fundamental del cálculo, la derivada de la media es $f(x)-f(x-1)$. Como $f$ es continua también en cero, la derivada de la convolución es continua en los dos puntos en los que cambia su expresión.
:::

## Inversión y teorema de Plancherel

::::teorema{#inversione-fourier titolo="Inversión e identidad de Plancherel"}
Si $f,\widehat f\in L^1$, entonces
$$
f(x)=\frac1{2\pi}\int_{\mathbb R}\widehat f(\xi)e^{i\xi x}\,d\xi
$$
en casi todo punto y en todo punto en el que $f$ sea continua. La transformada se extiende por densidad de $L^1\cap L^2$ a todo $L^2$. Si se denota por $\langle f,g\rangle=\int_{\mathbb R}f(x)\overline{g(x)}\,dx$ el producto escalar, se tiene
$$
\|\widehat f\|_2^2=2\pi\|f\|_2^2,\qquad
\langle\widehat f,\widehat g\rangle=2\pi\langle f,g\rangle.
$$
Este es el teorema de Plancherel. Para una función de la que solo se sabe que pertenece a $L^2$, la transformada se define mediante un límite en norma, sin suponer que la integral ordinaria converge. Con el factor $\dfrac1{\sqrt{2\pi}}$, la transformada es un operador unitario.

:::dimostrazione
**Inversión.** Se multiplica $\widehat f(\xi)$ por $e^{-\varepsilon \xi^2}$, con $\varepsilon>0$, para expresar la integral de inversión como una convolución. Al sustituir la definición de $\widehat f$ e intercambiar el orden de integración se obtiene
$$
\frac1{2\pi}\int_{\mathbb R} e^{-\varepsilon\xi^2}\widehat f(\xi)e^{i\xi x}\,d\xi
=\int_{\mathbb R}\frac{e^{-\frac{(x-y)^2}{4\varepsilon}}}{\sqrt{4\pi\varepsilon}}f(y)\,dy.
$$
El intercambio se justifica porque $\|f\|_1\int e^{-\varepsilon\xi^2}\,d\xi<\infty$ y la integral interior se calcula con la fórmula de la gaussiana. Cuando $\varepsilon\downarrow0$, en el primer miembro se usa que $\widehat f\in L^1$ para pasar al límite bajo el signo integral. En el segundo miembro, el núcleo tiene masa uno y se concentra en torno a $y=x$. En un punto de continuidad, la integral de la diferencia $f(y)-f(x)$ ponderada por el núcleo es pequeña en un entorno de $x$. Fuera de ese entorno, el módulo del término con $f(y)$ está acotado por el producto de $\|f\|_1$ y el máximo del núcleo en esa región, que tiende a cero. La masa de la cola multiplicada por $|f(x)|$ también tiende a cero. Se obtiene así la fórmula de inversión puntual en todo punto de continuidad.

El mismo cálculo da la igualdad en casi todo punto para cualquier función de $L^1$ con transformada integrable. Denotemos por $K_\varepsilon$ el núcleo gaussiano de la identidad anterior y por $F$ la integral de inversión sin el factor $e^{-\varepsilon \xi^2}$. La convergencia a $F$ es uniforme porque, para todo $x$, el error está acotado por
$$
\frac{1}{2\pi}\int_{\mathbb R}|\widehat f(\xi)|\big|e^{-\varepsilon\xi^2}-1\big|\,d\xi,
$$
que tiende a cero. Por otra parte, como la integral del núcleo es uno, la desigualdad triangular y el teorema de Tonelli dan
$$
\|K_\varepsilon*f-f\|_1
\le\int_{\mathbb R}K_\varepsilon(y)\|f(\cdot-y)-f\|_1\,dy.
$$
Las traslaciones son continuas en la norma de $L^1$. Esto se comprueba primero para las funciones continuas de soporte compacto y después se usa su densidad, ya que las traslaciones conservan la norma. Por tanto, cerca de cero la norma de la diferencia del segundo miembro es pequeña, mientras que lejos de cero es a lo sumo $2\|f\|_1$ y la masa del núcleo tiende a cero. Se deduce la convergencia en la norma de $L^1$ a $f$. En cada intervalo acotado, la convergencia uniforme implica también la convergencia en la norma de $L^1$ a $F$ en ese intervalo. Por la unicidad del límite, $F=f$ en casi todo punto.

**Plancherel.** Primero se demuestra la identidad del producto escalar para funciones de Schwartz, es decir, funciones suaves que decrecen rápidamente junto con todas sus derivadas. Se escribe la fórmula de inversión de $g$, se toma su conjugado y se sustituye en $\int f(x)\overline{g(x)}\,dx$. El factor $e^{-i\xi x}$ que aparece tras la conjugación es el de la definición de $\widehat f$. Se puede invertir el orden de integración porque tanto $f$ como $\widehat g$ pertenecen a $L^1$, de modo que
$$
\int_{\mathbb R} f(x)\overline{g(x)}\,dx
=\frac1{2\pi}\int_{\mathbb R}\widehat f(\xi)\overline{\widehat g(\xi)}\,d\xi.
$$
Con $g=f$ se obtiene la estimación necesaria para extender el resultado a funciones de $L^2$. En efecto, si $(f_n)$ es una sucesión de funciones de Schwartz que converge en $L^2$ a $f$, al aplicar la identidad a $f_n-f_m$ se comprueba que las transformadas forman una sucesión de Cauchy en $L^2$. Si se elige otra sucesión de aproximaciones, la identidad aplicada a la diferencia entre las dos aproximaciones muestra que ambos límites coinciden. En este sentido, la transformada en $L^2$ depende únicamente de la clase de equivalencia de $f$.

Si $f$ pertenece a $L^1\cap L^2$, las dos definiciones de la transformada coinciden en casi todo punto. Para comprobarlo, se aproxima $f$ mediante funciones suaves de soporte compacto. Primero se trunca la función y luego se regulariza cada truncamiento. Las aproximaciones se eligen de modo que converjan en ambas normas. La desigualdad $\|\widehat f_n-\widehat f\|_\infty\le\|f_n-f\|_1$ da la convergencia uniforme a la transformada definida por la integral. La identidad de Plancherel da la convergencia en $L^2$ a la transformada extendida. En cada intervalo acotado, ambos límites se obtienen también en la norma de $L^2$, por lo que coinciden en casi todo punto. Así pues, cuando la función satisface ambas hipótesis, se puede calcular la transformada por integración y aplicar después la identidad de las normas al resultado.

La transformada normalizada conserva la norma y su imagen es cerrada, ya que $L^2$ es completo. Para las funciones de Schwartz, la inversa que da la fórmula de inversión también es una función de Schwartz. En efecto, las identidades de derivación y multiplicación se pueden iterar, porque el producto de cualquier derivada de una función de Schwartz por una potencia de la variable es integrable. Por tanto, la imagen de la transformada normalizada contiene las funciones de Schwartz. Como estas son densas en $L^2$, la imagen coincide con todo $L^2$.
:::
::::

:::esempio{titolo="Cálculo de una integral con el teorema de Plancherel"}
Con $f(x)=e^{-|x|}$ se tiene $\int|f|^2=2\int_0^\infty e^{-2x}\,dx=1$. La transformada es $\dfrac2{1+\xi^2}$. De la identidad de las normas se deduce
$$
4\int_{\mathbb R}\frac{d\xi}{(1+\xi^2)^2}=2\pi,
\qquad
\int_{\mathbb R}\frac{d\xi}{(1+\xi^2)^2}=\frac{\pi}{2}.
$$
El factor $4$ procede del cuadrado del numerador de la transformada. El factor $2\pi$ depende de la convención elegida. Con la misma función se puede comprobar la constante de la fórmula de inversión en $x=0$. En efecto, $\dfrac1{2\pi}\int_{\mathbb R}\dfrac2{1+\xi^2}\,d\xi=1=f(0)$, ya que la integral de $\dfrac1{1+\xi^2}$ se calcula mediante la arcotangente.

::grafico{f="4/(1+x^2)^2" area="4/(1+x^2)^2;0;-4;4" nomi="ξ,E" xmin=-5 xmax=5 ymin=-0.25 ymax=4.55 titolo="La densidad de energía en el dominio de la frecuencia es $|\widehat f(\xi)|^2$. Su integral en toda la recta vale $2\pi$"}
:::

:::attenzione
Para $f=\mathbf1_{[-1,1]}$, la transformada $\dfrac{2\sin \xi}{\xi}$ pertenece a $L^2$, pero no a $L^1$. En efecto, en intervalos de longitud fija alrededor de los puntos en los que $|\sin\xi|=1$ se cumple $|\sin\xi|\ge\dfrac12$. La suma de las contribuciones de estos intervalos a la integral del módulo está acotada inferiormente por una constante positiva multiplicada por la serie armónica. Aun así, se puede aplicar el teorema de Plancherel porque $f$ es de cuadrado integrable. La hipótesis de integrabilidad absoluta que exige la fórmula de inversión enunciada aquí se debe comprobar por separado.
:::

## Distribuciones temperadas

:::definizione{#distribuzioni titolo="Distribuciones y delta de Dirac"}
El espacio de Schwartz $\mathcal S$ está formado por funciones suaves que, junto con sus derivadas, decrecen más deprisa que cualquier potencia inversa. Una distribución temperada es un funcional lineal continuo en $\mathcal S$. La delta de Dirac viene dada por $\langle\delta_a,\varphi\rangle=\varphi(a)$ y la derivada distribucional se define mediante
$$
\langle T',\varphi\rangle=-\langle T,\varphi'\rangle.
$$
La transformada se extiende por dualidad mediante $\langle\widehat T,\varphi\rangle=\langle T,\widehat\varphi\rangle$, con la convención bilineal de las distribuciones. Se obtiene $\widehat{\delta_a}(\xi)=e^{-ia\xi}$, $\widehat1=2\pi\delta_0$ y $\widehat{T'}=i\xi\widehat T$. La derivada distribucional de la función de Heaviside es $\delta_0$, de modo que el salto se convierte en una masa puntual.
:::

:::esempio{titolo="El salto de Heaviside y la derivada distribucional"}
Para una función de prueba $\varphi$, la distribución asociada a $H=\mathbf1_{(0,+\infty)}$ actúa integrando $\varphi$ en la semirrecta positiva. Por tanto,
$$
\langle H',\varphi\rangle=-\int_0^\infty\varphi'(x)\,dx=\varphi(0),
$$
porque $\varphi(x)\to0$ en el infinito. La derivada clásica de $H$ vale cero fuera del origen. La derivada distribucional recoge además el salto. En la figura, la flecha señala el punto en el que actúa la delta de masa uno.

::grafico{linee="-2,0 0,0;0,1 2,1" punti="0,0,pieno;0,1,vuoto" vettori="0,0,0,1.6,δ₀" xmin=-2.2 xmax=2.25 ymin=-0.25 ymax=1.9 titolo="El salto unitario de Heaviside en cero produce la masa $\delta_0$ en la derivada distribucional"}
:::

:::esempio{titolo="El salto en la derivada de una exponencial bilateral"}
Sea $g(x)=e^{-a|x|}$, con $a>0$. La función es continua y absolutamente continua en todo compacto. Su primera derivada en el sentido de las distribuciones coincide, por tanto, con la derivada ordinaria en casi todo punto. A la izquierda del origen, la derivada vale $ae^{ax}$ y su límite es $a$. A la derecha vale $-ae^{-ax}$ y su límite es $-a$. Se aplica ahora la definición de derivada distribucional a $g'$ y se integra por partes en las dos semirrectas. Para una función de prueba $\varphi$ se obtiene
$$
\begin{aligned}
\langle g'',\varphi\rangle
&=a^2\int_{\mathbb R}g(x)\varphi(x)\,dx
+(-a-a)\varphi(0),\\[6pt]
g''&=a^2g-2a\delta_0.
\end{aligned}
$$
El coeficiente de la masa es $-2a$ porque el salto es el límite por la derecha menos el límite por la izquierda. El término $a^2g$ representa la segunda derivada ordinaria en las dos semirrectas. Al aplicar la transformada se obtiene $-\xi^2\widehat g=a^2\widehat g-2a$. Como $a^2+\xi^2$ es positivo, se deduce que $\widehat g(\xi)=\dfrac{2a}{a^2+\xi^2}$. Se recupera así el resultado obtenido por integración directa. En este cálculo, el término concentrado en el origen determina el numerador de la transformada.
:::

## Aplicación a la ecuación del calor

:::esempio{#calore-fourier titolo="Transformación de un problema de Cauchy"}
Para $u_t=\kappa u_{xx}$ en la recta, con $\kappa>0$ y dato inicial $u_0$ de la clase de Schwartz, se aplica la transformada respecto de la variable $x$ y se obtiene
$$
\partial_t\widehat u=-\kappa\xi^2\widehat u,\qquad
\widehat u(t,\xi)=e^{-\kappa t\xi^2}\widehat u_0(\xi).
$$
La fórmula de inversión y el teorema de convolución dan
$$
u(t,x)=G_t*u_0(x),\qquad
G_t(x)=\frac1{\sqrt{4\pi\kappa t}}e^{-\frac{x^2}{4\kappa t}}.
$$
La integral del núcleo es $1$ y el núcleo se concentra en cero cuando $t\downarrow0$. La solución es suave para $t>0$ y converge al dato inicial en el límite.
:::


:::esempio{titolo="Evolución de un dato gaussiano"}
Para $u_0(x)=e^{-x^2}$ y $\kappa=1$ se parte de $\widehat u_0(\xi)=\sqrt{\pi}e^{-\dfrac{\xi^2}{4}}$. Al multiplicar por $e^{-t\xi^2}$, el exponente pasa a ser $-(t+\dfrac14)\xi^2$. Para invertir la transformada se reconoce la de una gaussiana de parámetro espacial $a=\dfrac1{1+4t}$. El factor que debe multiplicar a la transformada de esa gaussiana es $\dfrac1{\sqrt{1+4t}}$, por lo que
$$
u(t,x)=\frac1{\sqrt{1+4t}}e^{-\frac{x^2}{1+4t}}.
$$
Cuando $t$ aumenta, el valor en cero disminuye y la anchura aumenta. La integral respecto de $x$ se mantiene igual a $\sqrt{\pi}$, ya que el factor de amplitud se cancela con el que aparece en la integral gaussiana. En el dominio de la frecuencia se comprueba la misma conservación al evaluar en $\xi=0$, pues el multiplicador $e^{-t\xi^2}$ vale uno en ese punto.

::grafico{f="exp(-x^2);exp(-x^2/2)/sqrt(2);exp(-x^2/5)/sqrt(5)" xmin=-4 xmax=4 ymin=-0.1 ymax=1.18 legenda="t=0;t=\frac14;t=1" titolo="La difusión del calor ensancha el perfil inicial. Las tres curvas tienen la misma masa $\sqrt{\pi}$"}
:::

:::osservazione
Para comprobar que se recupera el dato inicial mediante el núcleo $G_t$, se escribe $(G_t*u_0)(x)-u_0(x)$ como la integral de $G_t(y)[u_0(x-y)-u_0(x)]$. Para $|y|<\delta$, la diferencia es pequeña por la continuidad uniforme de $u_0$. Para $|y|\ge\delta$, su módulo es a lo sumo $2\|u_0\|_\infty$, mientras que la masa del núcleo fuera de $(-\delta,\delta)$ tiende a cero. Esto se comprueba con el cambio $y=\sqrt{4\kappa t}\,z$, que hace que los extremos del intervalo se alejen hacia el infinito en la variable $z$. Las dos estimaciones dan la convergencia uniforme para un dato de la clase de Schwartz.

::grafico{f="exp(-x^2);exp(-x^2/4)" nomi="ξ,m" xmin=-5 xmax=5 ymin=-0.12 ymax=1.18 legenda="t=1;t=\frac14" titolo="El multiplicador $e^{-t\xi^2}$ siempre vale uno en cero y atenúa en mayor medida las frecuencias altas"}
:::

:::osservazione
La difusión también conserva el primer momento, es decir, la integral del producto del perfil por $x$. Si el dato es de la clase de Schwartz, el perfil en cada instante positivo también lo es y se puede derivar la transformada. La derivada del factor $e^{-\kappa t\xi^2}$ en la frecuencia cero es nula, mientras que el propio factor vale uno. Por tanto, la regla del producto da
$$
\partial_\xi\widehat u(t,0)=\widehat u_0'(0),\qquad
\int_{\mathbb R}x\,u(t,x)\,dx=\int_{\mathbb R}x\,u_0(x)\,dx .
$$
Por ejemplo, la integral del dato $u_0(x)=(x+1)e^{-(x+1)^2}$ es nula porque la función es impar respecto de $-1$. Para calcular el primer momento, el cambio $y=x+1$ conduce a la integral de $(y^2-y)e^{-y^2}$. La contribución del término impar se anula y la del término cuadrático vale $\dfrac{\sqrt\pi}{2}$ por integración por partes. Por tanto, la solución tiene masa cero y primer momento $\dfrac{\sqrt\pi}{2}$ en todo instante. Las dos integrales expresan propiedades distintas del dato y corresponden, respectivamente, al valor de la transformada y al de su derivada en cero.
:::
