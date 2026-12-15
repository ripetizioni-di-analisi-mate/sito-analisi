---
titolo: "Análisis complejo. Cauchy, Laurent y residuos"
sommario: "Caminos orientados, teorema y fórmula de Cauchy, series de Laurent, singularidades, residuos y cálculo de integrales reales."
---

## Integral a lo largo de un camino

:::definizione{#integrale-complesso titolo="Integral compleja y orientación"}
Para un camino $\gamma:[a,b]\to\mathbb C$ de clase $C^1$ a trozos y una función $f$ continua en su imagen, se define
$$
\int_\gamma f(z)\,dz=\int_a^b f(\gamma(t))\gamma'(t)\,dt.
$$
Al intercambiar los extremos de la parametrización, la integral cambia de signo. Se cumple la estimación $\left|\int_\gamma f\,dz\right|\le L(\gamma)\max_\gamma|f|$. Para $\gamma(t)=a+re^{it}$, con $0\le t\le2\pi$, se tiene $dz=ire^{it}dt$ y $\int_\gamma\dfrac{dz}{z-a}=2\pi i$. El sentido del recorrido es antihorario.
:::

:::esempio{titolo="Un segmento y una semicircunferencia con los mismos extremos"}
Para $f(z)=\overline z$, comparemos el segmento orientado de $-1$ a $1$ con la semicircunferencia superior recorrida desde el mismo punto inicial hasta el mismo punto final. En el segmento se cumple $\overline z=z=x$, de modo que la integral es $\int_{-1}^1 x\,dx=0$. La semicircunferencia se parametriza mediante $z=e^{it}$, haciendo que $t$ decrezca de $\pi$ a cero. En este caso, $\overline z=e^{-it}$ y $dz=ie^{it}\,dt$, por lo que el producto es $i\,dt$ y la integral vale $-i\pi$. La comparación muestra que conocer los extremos no basta cuando la función carece de primitiva en el dominio que contiene ambos caminos.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.6 xmax=1.6 ymin=-0.8 ymax=1.5 curve="cos(t),sin(t),0,3.141592653589793" linee="-1,0 1,0" vettori="-0.6,0,0.45,0;-0.22,0.98,0.23,0.98" punti="-1,0,pieno;1,0,pieno" titolo="Segmento y arco superior orientados de $-1$ a $1$. En el segundo camino el ángulo decrece"}
:::

:::osservazione
En la estimación en función de la longitud, el máximo se busca a lo largo del camino. En la circunferencia $|z|=R$ con $R>1$ se cumple $|z-1|\ge R-1$ por la desigualdad triangular inversa. Por tanto, el módulo de la integral de $\dfrac1{(z-1)^2}$ es a lo sumo $\dfrac{2\pi R}{(R-1)^2}$. Esta cota tiende a cero al aumentar $R$, aunque también aumenta la longitud de la curva. Al cerrar un segmento del eje real mediante un arco hay que comparar precisamente estos dos efectos.
:::

:::esempio{titolo="Una misma circunferencia recorrida varias veces"}
Sea $\gamma(t)=1+2e^{3it}$ con $0\le t\le2\pi$. Su imagen es la circunferencia de centro uno y radio dos. El argumento de $\gamma(t)-1$ aumenta en $6\pi$, por lo que el camino da tres vueltas en sentido antihorario. En la integral de $\dfrac1{z-1}$, el factor exponencial de $\gamma'(t)$ se cancela con el del denominador. Se obtiene
$$
\int_\gamma \frac{dz}{z-1}
=\int_0^{2\pi} \frac{6i e^{3it}}{2e^{3it}}\,dt
=6\pi i .
$$
Si se recorre la misma circunferencia una sola vez, el resultado es $2\pi i$. Por tanto, en este ejemplo la integral depende tanto del sentido del recorrido como del número de vueltas.
:::

## Primitivas y teorema de Cauchy

:::teorema{#cauchy titolo="Primitivas y teorema de Cauchy"}
Si $F'=f$ en un abierto que contiene el camino, la regla de la cadena y el teorema fundamental del cálculo real dan
$$
\int_\gamma f\,dz=F(\gamma(b))-F(\gamma(a)).
$$
Por tanto, la integral a lo largo de un camino cerrado es nula. Si $f$ es holomorfa en un abierto simplemente conexo $\Omega$, el **teorema de Cauchy** garantiza que la integral a lo largo de cualquier camino cerrado contenido en $\Omega$ es nula. De aquí se deduce la existencia de una primitiva. Se fija $z_*$ y se define $F(z)$ como la integral de $z_*$ a $z$. Como las integrales a lo largo de caminos cerrados se anulan, el valor es independiente del camino. El resultado local del que se deduce el teorema es el lema de Goursat sobre las integrales a lo largo del borde de un triángulo.

Para $f(z)=z^2$, una primitiva es $\dfrac{z^3}3$. Para $\dfrac1z$ en el plano sin el origen, la integral a lo largo de la circunferencia unidad orientada positivamente vale $2\pi i$. En este caso, el dominio no es simplemente conexo.
:::

::::teorema{#lemma-goursat titolo="Lema de Goursat para un triángulo"}
Sea $T$ un triángulo cerrado contenido en un abierto en el que $f$ es holomorfa. En su borde orientado positivamente se cumple $\displaystyle\int_{\partial T}f(z)\,dz=0$. El lema permite demostrar que se anulan las integrales a lo largo de contornos poligonales que delimitan regiones triangulables en el abierto, porque cada lado interior se recorre en sentidos opuestos en las dos integraciones.

:::dimostrazione
La idea consiste en comparar la integral sobre el borde con las integrales sobre los bordes de triángulos cada vez más pequeños y aprovechar la derivabilidad en su punto común. Al unir los puntos medios de los lados se divide $T$ en cuatro triángulos. Las integrales sobre los lados interiores se cancelan y la suma de las cuatro integrales de contorno es la integral inicial. Por tanto, al menos uno de los cuatro triángulos tiene una integral cuyo módulo es mayor o igual que la cuarta parte del módulo de la integral inicial. Al repetir la elección se obtiene una sucesión de triángulos cerrados encajados $T_n$ cuyo diámetro es $2^{-n}$ veces el inicial. Los triángulos tienen un punto común $z_*$ y su perímetro también se reduce por el factor $2^{-n}$.

En un entorno de $z_*$, el módulo de la diferencia entre $f$ y su aproximación afín es a lo sumo $\varepsilon|z-z_*|$ para cada $\varepsilon>0$, siempre que el punto esté lo bastante cerca. La parte afín admite una primitiva polinómica, de modo que su integral a lo largo de un contorno cerrado es nula. Si $D$ y $L$ son, respectivamente, el diámetro y el perímetro de $T$, para $n$ suficientemente grande la estimación en función de la longitud da
$$
4^{-n}\left|\int_{\partial T}f(z)\,dz\right|
\le \left|\int_{\partial T_n}f(z)\,dz\right|
\le \varepsilon DL\,4^{-n}.
$$
Tras cancelar el factor común se puede hacer tender $\varepsilon$ a cero. Por tanto, la integral inicial es nula.
:::
::::

:::osservazione
Una curva cerrada puede estar enteramente contenida en un dominio sin que lo esté su interior. En el plano sin el origen, comparemos la circunferencia $|z|=1$ y la de radio $\dfrac12$ centrada en $2$, ambas orientadas positivamente. La primera rodea el origen y la integral de $\dfrac1z$ vale $2\pi i$. La segunda encierra un disco en el que el integrando es holomorfo y la integral vale cero. La posición del punto excluido explica la diferencia entre ambos resultados, aunque la función sea holomorfa en un entorno de cada curva.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.6 xmax=3 ymin=-1.5 ymax=1.5 curve="cos(t),sin(t),0,6.283185307179586;2+0.5*cos(t),0.5*sin(t),0,6.283185307179586" punti="0,0,vuoto,0;2,0,pieno,2" titolo="En el plano sin el origen, la curva de la izquierda rodea el punto excluido y la de la derecha encierra un disco contenido en el dominio"}
:::

## Fórmula de Cauchy y consecuencias

::::teorema{#formula-cauchy titolo="Fórmula integral de Cauchy"}
Sea $\gamma$ una curva simple, cerrada, orientada positivamente y de clase $C^1$ a trozos. Si $f$ es holomorfa en un abierto que contiene la curva y su interior, para todo punto interior $a$ y todo entero $n\ge0$ se cumple
$$
\int_\gamma\frac{f(z)}{(z-a)^{n+1}}\,dz=\frac{2\pi i}{n!}f^{(n)}(a).
$$
El caso $n=0$ se obtiene restando el valor $f(a)$ y aplicando el teorema de Cauchy. Los demás casos se obtienen derivando respecto de $a$. Para $f(z)=e^{2z}$ en $|z|=1$, la integral de $\dfrac{e^{2z}}{z^3}$ vale $4\pi i$.

En un disco cerrado de centro $a$ y radio $R>0$ contenido en el dominio de holomorfía, las **estimaciones de Cauchy** dan $|f^{(n)}(a)|\le\dfrac{n!M_R}{R^n}$, donde $M_R=\max_{|z-a|=R}|f(z)|$. Una función entera y acotada es constante, ya que para $n=1$ la cota tiende a cero cuando $R\to\infty$. Esta es la conclusión del teorema de Liouville.

:::dimostrazione
Para $n=0$ se escribe $f(z)=f(a)+(z-a)g(z)$. Por la definición de derivada, $g$ está acotada cerca de $a$. Como $g$ es holomorfa fuera de $a$, se puede deformar el contorno hasta obtener una pequeña circunferencia centrada en $a$. Un corte une las dos fronteras y permite aplicar el teorema de Cauchy a la región resultante. Las contribuciones de los dos lados del corte son opuestas y se cancelan. El módulo de la integral de $g$ es a lo sumo el producto de la longitud de esta circunferencia por una cota superior uniforme de $|g|$, por lo que, al hacer tender el radio a cero, se deduce que la integral es nula. El término que queda es $f(a)$ multiplicado por la integral de $\dfrac1{z-a}$, que vale $2\pi i$ sobre cualquier contorno simple orientado positivamente que rodee a $a$. Este valor se obtiene deformando el contorno hasta una pequeña circunferencia centrada en $a$. Para derivar respecto de $a$ basta restringir $a$ a un disco situado en el interior de la curva. La distancia positiva al contorno permite acotar uniformemente las derivadas del núcleo a lo largo del recorrido.
:::
::::

:::teorema{#identita-massimo titolo="Principio de identidad y principio del módulo máximo"}
En un dominio conexo, dos funciones holomorfas que coinciden en un conjunto con un punto de acumulación interior al dominio coinciden en todo él. El módulo de una función holomorfa no constante en un dominio conexo no admite máximos locales. Estos resultados se deducen del desarrollo local de Taylor y de la fórmula de Cauchy.

Por tanto, si una función es holomorfa en un entorno de un disco cerrado, el máximo de su módulo se busca en el borde. En el principio de identidad es necesaria la condición de acumulación en el interior, pues no basta con que los ceros se acumulen únicamente en un punto de la frontera.
:::

:::esempio{titolo="Una fórmula que depende de la posición del punto"}
Se quiere integrar sobre la circunferencia $|z|=2$ orientada positivamente la función $\dfrac{z^2+1}{z-a}$. Para $a=1$, el numerador es holomorfo en todo el disco y el punto es interior, por lo que la fórmula de Cauchy da $2\pi i(1^2+1)=4\pi i$. Para $a=3$, el cociente también es holomorfo en el disco y, por tanto, la integral vale cero. Para $a=2$, la fórmula no es aplicable porque el denominador se anula en el camino. Antes de evaluar el numerador se distinguen los tres casos comparando la distancia del punto al centro con el radio.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.6 xmax=3.7 ymin=-2.6 ymax=2.6 curve="2*cos(t),2*sin(t),0,6.283185307179586" punti="1,0,pieno,1;2,0,vuoto,2;3,0,pieno,3" titolo="El punto $1$ es interior, $2$ está en el borde y $3$ es exterior al disco delimitado por la circunferencia $|z|=2$"}
:::


:::esempio{titolo="Estimaciones de Cauchy y crecimiento lineal"}
Sea $f$ una función entera y supongamos que se cumple $|f(z)|\le A+B|z|$ para todo $z$, con $A,B\ge0$. En una circunferencia de centro $a$ y radio $R$ se tiene $|z|\le |a|+R$, por lo que las estimaciones de Cauchy dan
$$
|f''(a)|\le \frac{2\big(A+B|a|+BR\big)}{R^2}.
$$
El centro $a$ permanece fijo y el radio puede crecer indefinidamente porque la función es entera. El segundo miembro tiende a cero, por lo que $f''(a)=0$ en todo punto. Se deduce que $f'$ es constante y $f(z)=c_0+c_1z$. En este caso, la estimación se aplica a la segunda derivada porque el máximo del módulo en la circunferencia puede crecer linealmente con el radio.
:::

:::esempio{titolo="Módulo máximo y curvas de nivel de una potencia"}
Para $f(z)=z^2$ se tiene $|f(z)|=|z|^2$. Por tanto, las imágenes de puntos de igual módulo tienen el mismo módulo. En el disco $|z|\le2$, el valor máximo es $4$ y se alcanza en toda la circunferencia, mientras que en el interior el módulo es menor. El principio del módulo máximo afirma que tampoco puede haber un máximo interior para una función holomorfa no constante cuyas curvas de nivel tengan otra forma. Por ello, basta buscar el máximo del módulo en el borde del disco.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=2.7 ymin=-2.7 ymax=2.7 curve="2*cos(t),2*sin(t),0,6.283185307179586;cos(t),sin(t),0,6.283185307179586" etichette="1.05,1.85,|f| = 4;0.45,0.86,|f| = 1" titolo="Las curvas de nivel del módulo de $z^2$ de radios uno y dos muestran cómo varía el módulo con la distancia al origen"}
:::

## Desarrollos de Taylor y Laurent

::::teorema{#laurent titolo="Serie de Laurent"}
Si $f$ es holomorfa en la corona circular $r<|z-a|<R$, admite un único desarrollo
$$
f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,\qquad
c_n=\frac1{2\pi i}\int_{|\zeta-a|=\rho}\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,d\zeta,
$$
con $r<\rho<R$ y la circunferencia orientada positivamente. Las dos partes de la serie convergen uniformemente en los compactos de la corona. En un disco de holomorfía se anulan los coeficientes de índice negativo y se cumple $c_n=\dfrac{f^{(n)}(a)}{n!}$, de modo que se obtiene la serie de Taylor.

Para $0<|z|<2$,
$$
\frac1{z(z-2)}=-\frac1{2z}\frac1{1-\frac z2}
=-\sum_{n=0}^{\infty}\frac{z^{n-1}}{2^{n+1}}.
$$
Para $|z|>2$ se desarrolla en potencias de $\dfrac2z$. Con cada desarrollo se debe indicar su corona de convergencia.

:::dimostrazione
La idea es aplicar la fórmula de Cauchy entre dos circunferencias y desarrollar el núcleo de manera distinta en cada una. Fijado un punto $z$ de la corona, se eligen dos radios $\rho_-$ y $\rho_+$ tales que $r<\rho_-<|z-a|<\rho_+<R$. Se denotan por $\gamma_-$ y $\gamma_+$ las dos circunferencias de centro $a$, ambas recorridas en sentido antihorario. El punto $z$ está en la región comprendida entre las dos circunferencias. Se excluye un pequeño disco de centro $z$. Las dos fronteras interiores se unen a la exterior mediante dos cortes disjuntos, de modo que se puede aplicar el teorema de Cauchy a la región resultante. Las contribuciones de los dos lados de cada corte se cancelan. En la pequeña circunferencia centrada en $z$ se aplica la fórmula de Cauchy. Se obtiene
$$
f(z)=\frac1{2\pi i}\int_{\gamma_+}\frac{f(\zeta)}{\zeta-z}\,d\zeta
-\frac1{2\pi i}\int_{\gamma_-}\frac{f(\zeta)}{\zeta-z}\,d\zeta.
$$
El signo que precede a la segunda integral corresponde al sentido horario de la frontera interior de la región. En el borde exterior, el cociente $\dfrac{z-a}{\zeta-a}$ tiene módulo menor que uno. Por tanto, el desarrollo del núcleo en serie geométrica da potencias no negativas de $z-a$. En el borde interior, el cociente de módulo menor que uno es $\dfrac{\zeta-a}{z-a}$. En ese caso, el núcleo se desarrolla en la forma
$$
\frac1{\zeta-z}
=-\sum_{k=0}^{\infty}\frac{(\zeta-a)^k}{(z-a)^{k+1}},
$$
donde el signo menos se cancela con el de la contribución interior. Se obtienen así las potencias negativas de $z-a$. Si se eligen los dos radios de manera que entre ambos quede contenida toda una subcorona compacta, los módulos de los dos cocientes se mantienen uniformemente por debajo de uno. Esto justifica la integración término a término y la convergencia uniforme de la serie en los compactos.

Las integrales que determinan los coeficientes tienen el mismo valor en todas las circunferencias intermedias, por el teorema de Cauchy aplicado a la región comprendida entre dos cualesquiera de ellas. Para comprobar la unicidad se puede partir de cualquier desarrollo que converja uniformemente en los compactos. Al multiplicarlo por $(z-a)^{-n-1}$ e integrar sobre una circunferencia intermedia se aísla el término de grado $n$, porque la integral de cualquier otra potencia es nula. Se obtiene, por tanto, la misma fórmula para $c_n$.
:::
::::

:::osservazione
En el desarrollo de Laurent, el centro y las singularidades determinan los radios que se pueden utilizar. Para la función $\dfrac1{z(z-2)}$, el centro cero es un polo y el segundo polo está a una distancia de dos unidades. Para $0<|z|<2$, la serie utiliza la razón $\dfrac z2$, cuyo módulo es menor que uno. Para $|z|>2$ se reescribe la función como $z^{-2}\big(1-\dfrac2z\big)^{-1}$. La serie resultante empieza por el término $z^{-2}$ y contiene únicamente potencias negativas. El coeficiente de $z^{-1}$ vale, por tanto, cero en el desarrollo exterior, mientras que en el desarrollo local alrededor del primer polo vale $-\dfrac12$. Para calcular un residuo se utiliza el desarrollo en el disco perforado en el que la única singularidad excluida es la del centro.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.5 xmax=3.8 ymin=-3.4 ymax=3.4 curve="2*cos(t),2*sin(t),0,6.283185307179586;cos(t),sin(t),0,6.283185307179586;3*cos(t),3*sin(t),0,6.283185307179586" punti="0,0,vuoto,0;2,0,vuoto,2" titolo="Las circunferencias de radios uno y tres pertenecen a las dos coronas separadas por la circunferencia que pasa por el polo $z=2$"}
:::

## Singularidades y residuos

:::definizione{#singolarita titolo="Singularidades aisladas y residuos"}
Si $f$ es holomorfa en un disco perforado de centro $a$, la serie de Laurent permite clasificar la singularidad.

- Si todos los coeficientes de índice negativo se anulan, la singularidad es evitable.
- Si hay un número finito de términos de exponente negativo y el exponente mínimo es $-m$, se trata de un polo de orden $m$.
- Si hay infinitas potencias de exponente negativo con coeficiente no nulo, la singularidad es esencial.

El **residuo** es $c_{-1}$. Para un polo simple de $\dfrac gh$, con $g,h$ holomorfas, $h(a)=0$, $h'(a)\ne0$ y $g(a)\ne0$, se cumple $\operatorname{Res}(\dfrac gh,a)=\dfrac{g(a)}{h'(a)}$. Para un polo de orden $m$,
$$
\operatorname{Res}(f,a)=\frac1{(m-1)!}
\left[\frac{d^{m-1}}{dz^{m-1}}\big((z-a)^mf(z)\big)\right]_{z=a}.
$$
En cero, $\dfrac{\sin z}z$ tiene una singularidad evitable, $\dfrac1{z^3}$ tiene un polo triple con residuo cero y $e^{\frac1z}$ tiene una singularidad esencial con residuo $1$. Para $e^{\frac az}$, la serie $\sum_{n=0}^\infty\dfrac{a^n}{n!z^n}$ muestra que, si $a\ne0$, la singularidad es esencial y el residuo es $a$.
:::

:::esempio{titolo="Una singularidad aislada y un punto de acumulación"}
El cero es una singularidad esencial aislada de $e^{\frac1z}$, que es holomorfa en todo disco perforado centrado en cero. En el caso de $\dfrac1{\sin\bigl(\dfrac1z\bigr)}$, además de cero quedan excluidos todos los puntos $z_k=\dfrac1{k\pi}$ con $k\ne0$. Cada uno de estos puntos es un polo simple. En efecto, la derivada del denominador es $-\dfrac{\cos\bigl(\dfrac1z\bigr)}{z^2}$ y toma un valor distinto de cero en $z_k$. Como los polos se acumulan en el origen, no hay ningún disco perforado de centro cero en el que la función sea holomorfa. La clasificación mediante la serie de Laurent en un disco perforado se aplica a cada polo por separado, mientras que en cero falta la hipótesis de que la singularidad sea aislada.

::grafico{uguale=1 nomi="Re,Im" xmin=-0.55 xmax=0.55 ymin=-0.24 ymax=0.24 punti="-0.31831,0,vuoto;-0.15915,0,vuoto;-0.10610,0,vuoto;-0.07958,0,vuoto;0,0,vuoto;0.07958,0,vuoto;0.10610,0,vuoto;0.15915,0,vuoto;0.31831,0,vuoto" titolo="Los polos de $\dfrac{1}{\sin\bigl(\dfrac1z\bigr)}$, de abscisa $\dfrac1{k\pi}$, se acercan al origen por ambos lados. El origen es un punto de acumulación de los polos"}
:::

:::attenzione
Un residuo nulo proporciona información sobre un solo coeficiente. Por ejemplo, en el desarrollo
$$
e^{\frac1{z^2}}=\sum_{k=0}^{\infty}\frac{z^{-2k}}{k!}
$$
aparecen infinitas potencias de exponente negativo par, por lo que cero es una singularidad esencial. La potencia $z^{-1}$ no aparece y el residuo vale cero. Por tanto, la integral a lo largo de una circunferencia centrada en cero es nula, aunque el integrando tenga una singularidad esencial en su interior.
:::

## Teorema de los residuos e integrales reales

::::teorema{#residui titolo="Teorema de los residuos"}
Sea $\gamma$ una curva simple, cerrada, orientada positivamente y de clase $C^1$ a trozos. Si $f$ es holomorfa en un entorno de la curva y de su interior salvo en un número finito de singularidades aisladas interiores $a_j$, entonces
$$
\int_\gamma f(z)\,dz=2\pi i\sum_j\operatorname{Res}(f,a_j).
$$
Ninguna singularidad puede estar en el camino. Con orientación negativa cambia el signo. La fórmula permite sustituir la integración a lo largo del contorno por cálculos locales en los puntos singulares. Por ejemplo, para $f(z)=z^{-1}$ en la circunferencia unidad orientada positivamente basta conocer el residuo $1$ en cero.

:::dimostrazione
Se retiran pequeños discos disjuntos alrededor de las singularidades. Se unen las pequeñas circunferencias al borde exterior mediante cortes y se aplica el teorema de Cauchy a la región resultante. Cada corte se recorre dos veces en sentidos opuestos y su contribución se anula. Así, la integral exterior coincide con la suma de las integrales sobre las pequeñas circunferencias orientadas positivamente. En las series de Laurent, el único monomio cuya integral no se anula es $(z-a_j)^{-1}$, que da $2\pi i$. Por tanto, solo contribuyen los residuos.
:::
::::

:::esempio{titolo="Una integral racional en la recta real"}
Para $a>0$ y $R>a$ se integra $\dfrac1{z^2+a^2}$ sobre el segmento recorrido de $-R$ a $R$ y sobre la semicircunferencia superior recorrida en sentido antihorario. El polo interior $ia$ tiene residuo $\dfrac1{2ia}$. El módulo de la integral sobre el arco es a lo sumo $\dfrac{\pi R}{R^2-a^2}$, que tiende a cero. Por tanto,
$$
\int_{-\infty}^{\infty}\frac{dx}{x^2+a^2}=\frac\pi a.
$$
Si aparece un factor $e^{ibz}$, el signo de $b$ determina el semiplano en el que la exponencial permanece acotada. Para demostrar que la contribución del arco tiende a cero se necesita una estimación, por ejemplo, la del lema de Jordan cuando se cumplen sus hipótesis. Un polo sobre el camino impide aplicar directamente el teorema. Para una integral real se puede estudiar el valor principal, cuando existe.
:::

:::osservazione
En el teorema de los residuos, la frontera de la región que queda al retirar los discos consta del contorno exterior orientado positivamente y de las pequeñas circunferencias orientadas en sentido horario. Por tanto, la integral exterior menos la suma de las integrales interiores tomadas con orientación positiva es cero. Las singularidades exteriores a la curva no contribuyen a la integral sobre ese contorno. Por ejemplo, para $f(z)=\dfrac1{(z-1)(z+1)(z-4)}$ sobre la curva $|z|=2$ orientada positivamente solo se consideran los polos $1$ y $-1$. Sus respectivos residuos son $-\dfrac16$ y $\dfrac1{10}$. La suma es $-\dfrac1{15}$, por lo que la integral vale $-\dfrac{2\pi i}{15}$.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=4.8 ymin=-2.5 ymax=2.5 curve="2*cos(t),2*sin(t),0,6.283185307179586;-1+0.28*cos(t),0.28*sin(t),0,6.283185307179586;1+0.28*cos(t),0.28*sin(t),0,6.283185307179586" punti="-1,0,vuoto,−1;1,0,vuoto,1;4,0,vuoto,4" titolo="Los pequeños discos aíslan los polos interiores. El polo $4$ está fuera de la región de integración"}
:::

:::esempio{titolo="Elección del semiplano para una integral oscilatoria"}
Para $\dfrac{e^{iz}}{z^2+1}$, se cierra el segmento del eje real en el semiplano superior, ya que $|e^{iz}|=e^{-\operatorname{Im}z}\le1$ cuando $\operatorname{Im}z\ge0$. En el arco de radio $R>1$, el módulo del denominador es al menos $R^2-1$. El módulo de la integral sobre el arco queda entonces acotado por $\dfrac{\pi R}{R^2-1}$, que tiende a cero. El polo $i$ es el único interior y su residuo es $\dfrac{e^{-1}}{2i}$. Por paridad, la contribución del seno en la recta es nula, de modo que la integral real de $\dfrac{\cos x}{x^2+1}$ en $\mathbb R$ vale $\pi e^{-1}$. Con $e^{-iz}$ se utilizaría el semiplano inferior, teniendo en cuenta también el cambio de orientación.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.4 xmax=3.4 ymin=-1.6 ymax=3.4 curve="3*cos(t),3*sin(t),0,3.141592653589793" linee="-3,0 3,0" vettori="-0.65,0,0.65,0;0.45,2.96,-0.45,2.96" punti="0,1,vuoto,i;0,-1,vuoto,−i" titolo="El contorno orientado positivamente en el semiplano superior encierra el polo $i$ y deja fuera el polo $-i$"}
:::

## Recuento de ceros

::::teorema{#argomento-rouche titolo="Principio del argumento y teorema de Rouché"}
Sea $\gamma$ una curva simple, cerrada, orientada positivamente y de clase $C^1$ a trozos. Si $f$ es meromorfa en un entorno de la curva y de su interior y no tiene ceros ni polos en la curva, se cumple
$$
\frac1{2\pi i}\int_\gamma\frac{f'}f\,dz=N-P,
$$
donde los ceros y los polos se cuentan con multiplicidad. Si $f,g$ son holomorfas en un entorno de la curva y de su interior y se cumple $|g|<|f|$ en la curva, el teorema de **Rouché** garantiza que $f$ y $f+g$ tienen el mismo número de ceros en el interior.

En $|z|=2$ se cumple $|z+1|\le3<8=|z^3|$. Por tanto, $z^3+z+1$ tiene tres ceros en el disco, lo que se deduce sin necesidad de calcular las raíces.

:::dimostrazione
Para demostrar el teorema de Rouché se aplica el principio del argumento a $F_t=f+tg$, con $0\le t\le1$. En el contorno se cumple $|F_t|\ge |f|-|g|$ y la diferencia del segundo miembro tiene un mínimo positivo porque es continua en una curva compacta. Así pues, todas las funciones $F_t$ se mantienen distintas de cero en el contorno. El cociente $\dfrac{F_t'}{F_t}$ es continuo a lo largo del camino y depende de forma continua de $t$, incluso cerca de los extremos del intervalo. Por tanto, su integral dividida por $2\pi i$ es una función continua de $t$. Como $F_t$ es holomorfa, el principio del argumento identifica este valor con el número de sus ceros interiores, contados con multiplicidad. Una función continua con valores enteros definida en un intervalo es constante. Los valores para $t=0$ y $t=1$ coinciden y cuentan, respectivamente, los ceros de $f$ y los de $f+g$.
:::
::::


:::osservazione
En el principio del argumento, para un cero de orden $m$ se escribe localmente $f(z)=(z-a)^m h(z)$, donde $h(a)\ne0$. De esta factorización se obtiene $\dfrac{f'}f=\dfrac{m}{z-a}+\dfrac{h'}h$. El segundo término es holomorfo cerca de $a$, mientras que el primero tiene residuo $m$. Para un polo de orden $m$, el exponente es $-m$, por lo que el residuo es $-m$. La fórmula que cuenta los ceros y los polos se deduce así del teorema de los residuos. En la interpretación geométrica, la imagen de $\gamma$ por $f$ da $N-P$ vueltas orientadas alrededor de cero.
:::

:::esempio{titolo="Comparación a lo largo del contorno mediante el teorema de Rouché"}
Para el polinomio $z^3+z+1$, fijado un punto $z$ con $|z|=2$, el valor $z^3$ tiene módulo $8$ y el módulo de la perturbación $z+1$ es a lo sumo $3$. Al pasar de $z^3$ a $z^3+z+1$, el segmento que describe $z^3+t(z+1)$ para $0\le t\le1$ se mantiene alejado del origen. Esto se cumple de manera uniforme en toda la circunferencia. Por tanto, el número de vueltas de la curva imagen no cambia durante la deformación. La curva $z^3$ recorre tres veces su circunferencia, por lo que el polinomio tiene tres ceros interiores, contados con multiplicidad.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.4 xmax=12.3 ymin=-4.7 ymax=4.7 curve="8+3*cos(t),3*sin(t),0,6.283185307179586" punti="0,0,pieno,0;8,0,pieno,8;11,0,pieno,11" vettori="8,0,10.7,0" titolo="En el plano de los valores, para $z=2$, la perturbación desplaza el valor inicial $z^3=8$ desde el centro hasta el borde del disco de radio $3$. El origen queda fuera del disco"}
:::

::::teorema{#media-sul-cerchio titolo="Propiedad del valor medio en la circunferencia"}
Si $f$ es holomorfa en un entorno del disco cerrado de centro $a$ y radio $r$, el valor $f(a)$ es la media de los valores de $f$ en la circunferencia. Esta identidad permite demostrar el principio local del módulo máximo. Para $f(z)=z^2$ y $a=0$, la media es cero porque, al recorrer la circunferencia, los valores de la función dan dos vueltas completas alrededor de cero a velocidad angular constante.

:::dimostrazione
En la fórmula de Cauchy para $n=0$ se usa la parametrización $z=a+re^{it}$. El factor $re^{it}$ aparece tanto en $dz$ como en el denominador y se cancela. Se obtiene
$$
f(a)=\frac1{2\pi}\int_0^{2\pi} f(a+re^{it})\,dt .
$$
Supongamos que $|f|$ tiene un máximo local en $a$ y que $f(a)\ne0$. Multiplicando $f$ por un número complejo de módulo uno se puede conseguir que $f(a)$ sea real y positivo. En toda circunferencia de radio suficientemente pequeño centrada en ese punto, la parte real de los valores de la función es a lo sumo $f(a)$ y su media es exactamente $f(a)$. Por continuidad, debe ser igual a $f(a)$ en cada punto de la circunferencia. Como el módulo también es a lo sumo $f(a)$, la parte imaginaria es nula. Al aplicar este razonamiento a todos los radios pequeños se deduce que $f$ es constante en un entorno. Si $f(a)=0$, el hecho de que haya un máximo local ya implica que $f$ se anula en un entorno.
:::
::::
