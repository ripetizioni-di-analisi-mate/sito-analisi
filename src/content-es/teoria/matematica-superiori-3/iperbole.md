---
titolo: "Hipérbolas y funciones homográficas"
sommario: "Las ecuaciones de la hipérbola se deducen de la diferencia de las distancias a los focos. La forma canónica permite hallar los vértices, las asíntotas y las intersecciones antes de pasar al estudio de la función homográfica."
---

## Diferencia de las distancias

:::definizione{#definizione titolo="Definición focal"}
Sean $F_1$ y $F_2$ dos puntos distintos, llamados **focos**, separados por una distancia $2c$. Fijado $a$ con $0<a<c$, la **hipérbola** es el conjunto de puntos $P$ para los que se cumple
$$
|PF_1-PF_2|=2a.
$$
Si $PF_1-PF_2=2a$, el punto está más cerca de $F_2$. Si $PF_1-PF_2=-2a$, está más cerca de $F_1$. Los dos signos determinan las **dos ramas**. La perpendicular al segmento $F_1F_2$ por su punto medio las separa, porque en todos los puntos de esa recta la diferencia de las distancias es cero.
:::

:::esempio{titolo="Identificar una rama a partir de las distancias"}
Sean $F_1=(-5,0)$ y $F_2=(5,0)$. El punto $P=(3,0)$ dista $8$ de $F_1$ y $2$ de $F_2$, por lo que pertenece a la hipérbola de constante $2a=6$. Para el punto $Q=(-3,0)$ las distancias están intercambiadas y el punto pertenece a la otra rama. También $R=(5,\frac{16}{3})$ pertenece a la primera rama. Su distancia a $F_2$ es $\dfrac{16}{3}$ y su distancia a $F_1$ es
$$
\sqrt{10^2+\left(\frac{16}{3}\right)^2}
=\sqrt{\frac{900+256}{9}}=\frac{34}{3}.
$$
La diferencia es $\dfrac{34}{3}-\dfrac{16}{3}=6$, de modo que $R$ y $P$ cumplen la misma condición aunque sus distancias a los focos sean distintas.

::grafico{f="4*sqrt(x^2-9)/3;-4*sqrt(x^2-9)/3" xmin=-8 xmax=8 ymin=-6 ymax=8 uguale=1 punti="-5,0,pieno,F₁;5,0,pieno,F₂;3,0,pieno,P;-3,0,pieno,Q;5,5.333333333,pieno,R" segmenti="-5,0,5,5.333333333;5,0,5,5.333333333" legenda="y=\dfrac{4}{3}\sqrt{x^2-9};y=-\dfrac{4}{3}\sqrt{x^2-9}" titolo="Los segmentos $RF_1$ y $RF_2$ tienen longitudes distintas y su diferencia es $6$."}

:::

:::attenzione
El valor absoluto de la diferencia es como máximo $2c$, por la desigualdad triangular aplicada a los tres puntos $P,F_1,F_2$. Si $2a>2c$, el lugar geométrico es el conjunto vacío. Si $2a=2c$, se obtienen las dos semirrectas de la recta focal exteriores al segmento, incluidos sus extremos. Si $a=0$, se obtiene la mediatriz del segmento que une los focos. Estos casos límite justifican la hipótesis $0<a<c$.
:::

:::esempio{titolo="Interpretación de una diferencia con signo"}
En la recta de los focos $F_1=(-5,0)$ y $F_2=(5,0)$, las distancias de un punto de abscisa $-5\leq x\leq5$ a los focos son $x+5$ y $5-x$. Por tanto, su diferencia, tomada en el orden $PF_1-PF_2$, es $2x$. La condición $|2x|=6$ da los dos puntos $(-3,0)$ y $(3,0)$. Fuera del segmento que une los focos, el valor absoluto de esa misma diferencia siempre es $10$, porque el segmento que va hasta el foco más alejado contiene todo el segmento $F_1F_2$. Así se explican tanto el origen de los dos vértices como el límite impuesto a la constante $2a$. Ambas observaciones sirven también para resolver el problema inverso. Si una hipérbola con esos focos tiene un vértice de abscisa $4$, entonces el semieje transverso mide $4$ y la constante de la definición es $8$.

::grafico{xmin=-7 xmax=7 ymin=-1.5 ymax=2 uguale=1 punti="-5,0,pieno,F₁;5,0,pieno,F₂;-3,0,pieno,V₁;3,0,pieno,V₂" segmenti="3,0,-5,0;3,0,5,0" titolo="Sobre la recta focal, de $V_2$ a $F_1$ se cuentan $8$ unidades y de $V_2$ a $F_2$ se cuentan $2$."}

:::

## Ecuaciones canónicas y vértices

::::teorema{#assi titolo="Ecuación con centro en el origen"}
Con los focos en $(-c,0)$ y $(c,0)$, se establece que $b^2=c^2-a^2$. El **semieje transverso** $a$ es la distancia del centro a cada vértice. El número $b$, llamado **semieje conjugado**, determina junto con $a$ la inclinación de las asíntotas. Se obtiene la ecuación
$$
\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,
\qquad a,b>0.
$$
Los vértices se hallan haciendo $y=0$, porque el eje que contiene los focos corta a las ramas precisamente en esos puntos. Si los focos están en el eje $y$, la ecuación tiene la forma $\dfrac{y^2}{a^2}-\dfrac{x^2}{b^2}=1$ y los vértices son $(0,\pm a)$. La orientación depende del **término positivo**, incluso cuando su denominador es el menor de los dos.

:::dimostrazione
Representamos por $d_1$ y $d_2$ las distancias a $(-c,0)$ y $(c,0)$. En la rama derecha se cumple $d_1-d_2=2a$. A partir de los cuadrados de las dos distancias se obtiene
$$
\begin{aligned}
2a(d_1+d_2)&=d_1^2-d_2^2\\
&=(x+c)^2+y^2-(x-c)^2-y^2\\
&=4cx .
\end{aligned}
$$
Al restar $d_1-d_2=2a$ de $d_1+d_2=\dfrac{2cx}{a}$ y dividir entre $2$, se obtiene $d_2=\dfrac{cx}{a}-a$. Como $d_2^2=(x-c)^2+y^2$, se deduce que
$$
\begin{aligned}
\frac{c^2x^2}{a^2}-2cx+a^2&=x^2-2cx+c^2+y^2\\
\frac{c^2-a^2}{a^2}x^2-y^2&=c^2-a^2\\
\frac{x^2}{a^2}-\frac{y^2}{b^2}&=1.
\end{aligned}
$$
Recíprocamente, la ecuación canónica implica que $|x|\geq a$. Para $x\geq a$ se tiene $\dfrac{cx}{a}\geq c>a$. Al sustituir $y^2=b^2(\dfrac{x^2}{a^2}-1)$ en las dos fórmulas de las distancias se obtiene
$$
d_1^2=\left(\frac{cx}{a}+a\right)^2,
\qquad
d_2^2=\left(\frac{cx}{a}-a\right)^2.
$$
Las dos expresiones que se elevan al cuadrado son positivas antes de efectuar la operación, por lo que las distancias son $\dfrac{cx}{a}+a$ y $\dfrac{cx}{a}-a$. La diferencia es $2a$. La reflexión respecto del eje $y$ intercambia las distancias y da la otra rama, con el mismo valor absoluto de la diferencia.
:::
::::

:::esempio{titolo="Orientación y simetrías"}
Al dividir ambos miembros de la ecuación $9y^2-4x^2=36$ entre $36$ se obtiene $\dfrac{y^2}{4}-\dfrac{x^2}{9}=1$. Por tanto, $a=2$, $b=3$ y los vértices son $(0,2)$ y $(0,-2)$. La sustitución $x\mapsto -x$ conserva la ecuación y deja cada rama en su sitio. La sustitución $y\mapsto -y$ intercambia las dos ramas. La composición de las dos reflexiones es la simetría central respecto del origen.
:::

:::esempio{titolo="Forma vertical y franja sin puntos"}
En el ejemplo $9y^2-4x^2=36$ se puede despejar la ordenada en función de $x$. Para cada abscisa se obtiene un valor positivo y otro negativo.

$$
\begin{aligned}
9y^2&=36+4x^2\\
y^2&=4+\frac{4x^2}{9}\\
y&=\pm2\sqrt{1+\frac{x^2}{9}}.
\end{aligned}
$$

Como $y^2\geq4$, las dos ramas quedan contenidas por completo en los semiplanos $y\geq2$ y $y\leq-2$. Basta, por tanto, con conocer el signo de $y$ para identificar la rama. Por ejemplo, para $x=3$ se obtienen los puntos $(3,2\sqrt2)$ y $(3,-2\sqrt2)$, que pertenecen a ramas distintas. El punto $(3,0)$ es el punto medio del lado derecho del rectángulo de referencia, pero al sustituir sus coordenadas el primer miembro vale $-36$ en lugar de $36$. Este cálculo permite distinguir los puntos utilizados para construir el rectángulo de los vértices de la curva.

::grafico{f="2*sqrt(1+x^2/9);-2*sqrt(1+x^2/9)" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="0,2,pieno,V₁;0,-2,pieno,V₂;3,2.8284271247,pieno,P;3,-2.8284271247,pieno,Q;3,0,vuoto" segmenti="3,-2.8284271247,3,2.8284271247" legenda="y=2\sqrt{1+\dfrac{x^2}{9}};y=-2\sqrt{1+\dfrac{x^2}{9}}" titolo="La vertical $x=3$ corta las dos ramas y la franja entre las ordenadas $-2$ y $2$ queda vacía."}

:::

## Focos y excentricidad

:::teorema{#fuochi titolo="Distancia focal y excentricidad"}
La distancia de cada foco al centro es $c=\sqrt{a^2+b^2}$. Si las ramas son horizontales, los focos son $(\pm c,0)$, y si son verticales, son $(0,\pm c)$. El cociente $e=\dfrac{c}{a}$ es la **excentricidad**. Como $b^2>0$, se tiene $c>a$ y, por tanto, $e>1$. Al multiplicar todas las longitudes por un mismo factor positivo, el cociente se mantiene y expresa la forma de la hipérbola independientemente de su escala.
:::

:::esempio{titolo="Hallar los semiejes a partir de los datos focales"}
Los focos son $(0,-5)$ y $(0,5)$ y el valor absoluto de la diferencia de las distancias es $8$. De la distancia entre los focos se deduce $2c=10$ y de la diferencia se deduce $2a=8$. Entonces
$$
\begin{aligned}
c&=5,\qquad a=4,\\
b^2&=c^2-a^2=25-16=9,\\
e&=\frac54,\qquad \frac{y^2}{16}-\frac{x^2}{9}=1.
\end{aligned}
$$
El término en $y$ es positivo porque los focos están en el eje vertical. El número $8$ es el doble del semieje transverso. La distancia entre los focos es $10$. Estos datos determinan tanto la posición de los vértices como la abertura de las ramas.
:::

:::osservazione
Como $c^2=a^2+b^2$, se cumple $e^2=1+\dfrac{b^2}{a^2}$. Si se mantiene fijo $a$, al aumentar $e$ aumenta $b$ y cambia la pendiente de las asíntotas. Por ejemplo, con $a=3$ y $e=\sqrt2$ se tiene $b^2=9$, mientras que con $a=3$ y $e=\dfrac53$ se tiene $b^2=16$. Por tanto, una misma distancia de los vértices al centro puede dar lugar a formas distintas.
:::

:::esempio{titolo="Cuerda que pasa por un foco"}
En la hipérbola horizontal, la vertical que pasa por el foco derecho tiene ecuación $x=c$. Al sustituir la relación $c^2=a^2+b^2$, se obtienen las ordenadas de los extremos de la cuerda que pasa por el foco.

$$
\begin{aligned}
\frac{y^2}{b^2}&=\frac{c^2}{a^2}-1
=\frac{b^2}{a^2}\\
y&=\pm\frac{b^2}{a}.
\end{aligned}
$$

La cuerda mide $\dfrac{2b^2}{a}$. Para $a=4$ y $b=3$, el foco es $F=(5,0)$ y las dos ordenadas son $\pm\dfrac94$. El foco es el punto medio de la cuerda, por lo que cada extremo dista $\dfrac94$ de $F$. El extremo superior dista $\sqrt{10^2+(\dfrac94)^2}=\dfrac{41}{4}$ del foco izquierdo. La diferencia de las dos distancias es $\dfrac{41}{4}-\dfrac94=8=2a$, lo que confirma también la definición focal. Por tanto, en este ejemplo la diferencia de las distancias a los focos es distinta de la longitud de la cuerda, que es $\dfrac92$.

::grafico{f="3*sqrt(x^2-16)/4;-3*sqrt(x^2-16)/4" xmin=-7 xmax=8 ymin=-5 ymax=5 uguale=1 punti="-4,0;4,0;5,0,pieno,F;5,2.25,pieno,A;5,-2.25,pieno,B" segmenti="5,-2.25,5,2.25" legenda="y=\dfrac34\sqrt{x^2-16};y=-\dfrac34\sqrt{x^2-16}" titolo="El foco $F$ es el punto medio de la cuerda vertical cuyos extremos tienen ordenadas $\pm\dfrac94$."}

:::

## Asíntotas y rectángulo de referencia

::::teorema{#asintoti titolo="Asíntotas de las hipérbolas con centro en el origen"}
Para la hipérbola con eje transverso horizontal, las rectas a las que se acercan los extremos de las ramas son $y=\pm\dfrac{b}{a}x$. Son las rectas que contienen las diagonales del rectángulo de vértices $(\pm a,\pm b)$. En la forma vertical, el rectángulo tiene una anchura $2b$ y una altura $2a$, por lo que las pendientes son $\pm\dfrac{a}{b}$. En ambos casos, el valor absoluto de la pendiente es la razón entre la mitad del lado vertical y la mitad del horizontal.

:::dimostrazione
Para $x\geq a$, la ordenada superior es $y=\dfrac{b}{a}\sqrt{x^2-a^2}$. La diferencia vertical entre la recta creciente y ese tramo de la curva es positiva. Al multiplicar y dividir por el conjugado se obtiene
$$
\begin{aligned}
\frac{b}{a}x-\frac{b}{a}\sqrt{x^2-a^2}
&=\frac{b}{a}\left(x-\sqrt{x^2-a^2}\right)\\
&=\frac{ab}{x+\sqrt{x^2-a^2}} .
\end{aligned}
$$
Cuando $x$ crece sin límite, el denominador también crece sin límite y la diferencia se aproxima a cero. Por simetría se obtienen los otros tres tramos, dos en total para cada recta. Al intercambiar las coordenadas, el caso horizontal se transforma en el vertical y las pendientes se convierten en sus inversas.
:::
::::

:::esempio{titolo="De las diagonales al esbozo de la gráfica"}
Para $\dfrac{x^2}{9}-\dfrac{y^2}{4}=1$, el rectángulo se extiende de $x=-3$ a $x=3$ y de $y=-2$ a $y=2$. La diagonal creciente pasa por el centro y por $(3,2)$, por lo que tiene pendiente $\dfrac{2}{3}$. Los vértices de la curva son $(\pm3,0)$ y, a partir de ellos, las ramas se acercan a las prolongaciones de las diagonales. Para $x=6$ el punto superior tiene ordenada $2\sqrt3$ y la recta creciente tiene ordenada $4$. La distancia vertical sigue siendo positiva, como se deduce de la expresión racionalizada.

::grafico{f="2*sqrt(x^2-9)/3;-2*sqrt(x^2-9)/3;2*x/3;-2*x/3" xmin=-8 xmax=8 ymin=-6 ymax=6 uguale=1 punti="-3,0,pieno,V₁;3,0,pieno,V₂" segmenti="-3,-2,3,-2;3,-2,3,2;3,2,-3,2;-3,2,-3,-2;6,3.464101615,6,4" legenda="y=\dfrac{2}{3}\sqrt{x^2-9};y=-\dfrac{2}{3}\sqrt{x^2-9};y=\dfrac23x;y=-\dfrac23x" titolo="El rectángulo determina las pendientes de las diagonales y los vértices de la hipérbola pertenecen a las ramas."}

:::

:::esempio{titolo="Las mismas asíntotas con abertura en ejes distintos"}
Consideremos $\dfrac{x^2}{9}-\dfrac{y^2}{4}=1$ y $\dfrac{y^2}{4}-\dfrac{x^2}{9}=1$. Los dos denominadores siguen asociados a las mismas coordenadas, por lo que el rectángulo de referencia es el mismo. En las dos ecuaciones, las rectas que contienen las diagonales son $y=\pm\dfrac23x$. En la primera, el término positivo es el de $x$ y los vértices están en el eje $x$ a una distancia $3$ del centro. En la segunda, el término positivo es el de $y$ y los vértices están en el eje $y$ a una distancia $2$.

Por tanto, el mismo par de rectas delimita dos pares de regiones distintas. Si solo se conocen las asíntotas, para determinar la hipérbola quedan por hallar la orientación y una medida. Por ejemplo, en el caso horizontal, la pendiente $\dfrac23$ fija el cociente $\dfrac ba$, pero tanto $a=3$, $b=2$ como $a=6$, $b=4$ dan las mismas rectas. Conocer un vértice o un punto de la curva permite fijar la escala.

::grafico{f="2*sqrt(x^2-9)/3;-2*sqrt(x^2-9)/3;2*sqrt(1+x^2/9);-2*sqrt(1+x^2/9)" xmin=-7 xmax=7 ymin=-6 ymax=6 uguale=1 punti="-3,0;3,0;0,2;0,-2" segmenti="-7,-4.666666667,7,4.666666667;-7,4.666666667,7,-4.666666667" legenda="y=\dfrac23\sqrt{x^2-9};y=-\dfrac23\sqrt{x^2-9};y=2\sqrt{1+\dfrac{x^2}{9}};y=-2\sqrt{1+\dfrac{x^2}{9}}" titolo="Las mismas diagonales delimitan las ramas horizontales y verticales."}

:::

## Puntos, rectas e intersecciones

:::teorema{#punti titolo="Secciones verticales y horizontales"}
Para determinar los puntos de abscisa $s$ de la hipérbola horizontal, se sustituye $x=s$ y se obtiene $y^2=b^2(\dfrac{s^2}{a^2}-1)$. El signo del segundo miembro determina el número de puntos.

- Si $|s|<a$, el segundo miembro es negativo y la intersección es vacía.
- Si $|s|=a$, la única ordenada es $0$ y el punto es un vértice.
- Si $|s|>a$, las dos ordenadas son opuestas y los puntos pertenecen a la misma rama.

En cambio, una recta horizontal $y=t$ da $x^2=a^2(1+\dfrac{t^2}{b^2})>0$. En este caso se obtiene un punto de cada rama a cualquier altura. Los dos puntos se pueden hallar a partir de la ecuación o leer en la gráfica como intersecciones de la recta con la curva.
:::

:::esempio{titolo="Longitud de una cuerda vertical"}
Para $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$ se considera la recta $x=5$. Como $5>3$, cabe esperar dos puntos en la rama derecha. Al sustituir la abscisa se obtiene
$$
\begin{aligned}
\frac{y^2}{16}&=\frac{25}{9}-1=\frac{16}{9}\\
y^2&=\frac{256}{9}\\
y&=\pm\frac{16}{3}.
\end{aligned}
$$
Los puntos tienen la misma abscisa, por lo que su distancia es la diferencia entre las ordenadas, $\dfrac{32}{3}$. El segmento que los une es una **cuerda** de la hipérbola cuyo punto medio es $(5,0)$.

::grafico{f="4*sqrt(x^2-9)/3;-4*sqrt(x^2-9)/3" xmin=-6 xmax=7 ymin=-7 ymax=7 uguale=1 punti="5,5.333333333,pieno,A;5,-5.333333333,pieno,B;-3,0;3,0" segmenti="5,-5.333333333,5,5.333333333" legenda="y=\dfrac43\sqrt{x^2-9};y=-\dfrac43\sqrt{x^2-9}" titolo="La cuerda $AB$ une dos puntos de la rama derecha y mide $\dfrac{32}{3}$."}

:::

:::attenzione
Para una recta oblicua se sustituye $y=mx+q$ y se comprueba el grado de la ecuación obtenida. Por ejemplo, con $x^2-y^2=1$ e $y=x+1$, los términos en $x^2$ se anulan y queda $-2x-1=1$. El único punto es $(-1,0)$. La recta es paralela a una asíntota y su única intersección se obtiene de una ecuación de primer grado. En cambio, la tangente en el vértice $(-1,0)$ es la vertical $x=-1$.
:::

::::teorema{titolo="Secantes que pasan por el centro"}
Una recta $y=mx$ que pasa por el centro de la hipérbola horizontal corta las ramas en dos puntos si $|m|<\dfrac ba$. Si $|m|\geq\dfrac ba$, no tiene puntos en común con la hipérbola. El criterio permite clasificar las rectas no verticales que pasan por el origen sin calcular previamente las coordenadas.

:::dimostrazione
Al sustituir la ordenada de la recta en la ecuación se obtiene
$$
x^2\left(\frac{1}{a^2}-\frac{m^2}{b^2}\right)=1.
$$
El coeficiente de $x^2$ debe ser positivo para que el producto de ese coeficiente por un cuadrado pueda ser igual a un número positivo. Esto equivale a $m^2<\dfrac{b^2}{a^2}$. Las dos raíces son opuestas y dan puntos de ramas distintas. En el caso de igualdad, el primer miembro es cero para todo $x$, de modo que las dos asíntotas no cortan a la curva. Para pendientes de mayor valor absoluto, el primer miembro siempre es no positivo.
:::
::::

:::esempio{titolo="Una secante y una recta exterior"}
Para $x^2-y^2=4$, la recta $y=\dfrac{x}{2}$ da $\dfrac34x^2=4$, por lo que $x=\pm\dfrac{4}{\sqrt3}$ e $y=\pm\dfrac{2}{\sqrt3}$, con el mismo signo en cada par. En cambio, la recta $y=2x$ da $-3x^2=4$, que no admite soluciones reales. Se llega al mismo resultado comparando las dos pendientes con las de las asíntotas, cuyo valor absoluto es $1$.

::grafico{f="sqrt(x^2-4);-sqrt(x^2-4);x/2;2*x" xmin=-5 xmax=5 ymin=-5 ymax=5 uguale=1 punti="-2,0;2,0;-2.309401077,-1.154700538,pieno,A;2.309401077,1.154700538,pieno,B" legenda="y=\sqrt{x^2-4};y=-\sqrt{x^2-4};y=\dfrac x2;y=2x" titolo="La recta menos inclinada corta ambas ramas."}
:::

## Hipérbola equilátera

:::definizione{#equilatera titolo="Asíntotas perpendiculares y producto constante"}
La hipérbola es **equilátera** si los dos semiejes tienen la misma longitud. En la forma canónica, las pendientes de sus asíntotas son entonces $\pm1$, así que las rectas son perpendiculares. Si se eligen las asíntotas como nuevos ejes, se obtiene la forma $uv=K$, con $K\ne0$. Por ejemplo, para $x^2-y^2=a^2$ se pueden elegir $u=\dfrac{x+y}{\sqrt2}$ y $v=\dfrac{x-y}{\sqrt2}$. Las coordenadas se miden en dos direcciones perpendiculares con la misma escala y su producto es
$$
uv=\frac{(x+y)(x-y)}{2}=\frac{a^2}{2}.
$$
En coordenadas $x,y$ referidas a las asíntotas, la forma $xy=K$ equivale a $y=\dfrac{K}{x}$ para $x\ne0$. Si $K>0$, las coordenadas tienen el mismo signo y las ramas ocupan el primer y el tercer cuadrante. Si $K<0$, los signos son opuestos y las ramas ocupan el segundo y el cuarto.
:::

:::esempio{titolo="Un punto determina el producto"}
En una hipérbola equilátera cuyas asíntotas son los ejes, el punto $P=(-2,3)$ determina $K=(-2)\cdot3=-6$. Por consiguiente, la curva es $xy=-6$. Las proyecciones de $P$ sobre los dos ejes determinan un rectángulo de lados $2$ y $3$. Para cualquier otro punto de la curva, los lados miden $|x|$ y $|y|$ y el área sigue siendo $|xy|=6$. Así, la ecuación se puede interpretar como una condición de área constante.
:::

:::osservazione
Para $xy=-6$, los puntos $(-2,3)$ y $(-3,2)$ tienen el mismo producto de coordenadas y están en la misma rama. Los rectángulos correspondientes, con lados paralelos a los ejes, tienen área $6$. En cambio, la distancia al origen varía. Por ejemplo, el punto $(-1,6)$ también cumple la ecuación, pero dista $\sqrt{1+36}=\sqrt{37}$ del origen, mientras que $(-2,3)$ dista $\sqrt{13}$. La condición de producto constante fija el área de los rectángulos sin determinar una única distancia al origen. La semirrecta de ecuación $y=-x$ situada en ese cuadrante corta la rama para $x=-\sqrt6$, donde ambos lados del rectángulo miden $\sqrt6$. En ese punto el rectángulo es un cuadrado.

::grafico{f="-6/x" xmin=-6 xmax=6 ymin=-5 ymax=6 uguale=1 punti="-2,3,pieno,P;-3,2,pieno,Q" segmenti="-2,0,-2,3;-2,3,0,3;-3,0,-3,2;-3,2,0,2" legenda="y=-\dfrac6x" titolo="Los rectángulos determinados por $P$ y $Q$ tienen los lados intercambiados y la misma área."}
:::

## Hipérbolas con centro trasladado

:::teorema{#traslata titolo="Traslación del centro, los vértices y las asíntotas"}
Para obtener una hipérbola de centro $C=(h,k)$ se miden las coordenadas a partir de $C$. Por tanto, en la ecuación con centro en el origen se escribe $x-h$ en lugar de $x$ e $y-k$ en lugar de $y$. En particular, para la forma horizontal se cumple
$$
\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,
\qquad
y-k=\pm\frac{b}{a}(x-h) .
$$
La segunda fórmula da las dos rectas que pasan por $C$ con las pendientes originales. Los vértices son $(h\pm a,k)$ y los focos $(h\pm c,k)$. Como una traslación conserva todas las distancias, también conserva $a$, $b$, $c$ y la excentricidad. Para la forma vertical se intercambian los papeles de las coordenadas relativas y se sitúan los vértices y los focos a lo largo de la recta $x=h$.
:::

:::esempio{titolo="Identificar el centro completando cuadrados"}
Consideremos $4x^2-9y^2-8x-36y-68=0$. En cada par de términos de la misma variable se extrae como factor común el coeficiente del término cuadrático, incluido el signo de $-9$. Después se completan los cuadrados.
$$
\begin{aligned}
4(x^2-2x)-9(y^2+4y)&=68\\
4\big((x-1)^2-1\big)-9\big((y+2)^2-4\big)&=68\\
4(x-1)^2-9(y+2)^2&=36\\
\frac{(x-1)^2}{9}-\frac{(y+2)^2}{4}&=1 .
\end{aligned}
$$
Se obtienen $C=(1,-2)$ y $a=3$. Los vértices son $(-2,-2)$ y $(4,-2)$. Las asíntotas son $y+2=\pm\dfrac23(x-1)$, de modo que al trasladar el centro cambian las ordenadas en el origen de las rectas y se conservan las pendientes.
:::

:::esempio{titolo="Hallar el centro a partir de la intersección de las asíntotas"}
Consideremos una hipérbola horizontal de asíntotas $y=2x+1$ e $y=-2x+9$. Las rectas se cortan donde $2x+1=-2x+9$. Se obtienen $x=2$ e $y=5$, de modo que el centro es $(2,5)$. El valor absoluto de la pendiente da $\dfrac ba=2$. Supongamos además que la hipérbola pasa por $P=(5,5)$. Como $P$ tiene la misma ordenada que el centro, el término negativo se anula y $P$ es un vértice. La diferencia de abscisas es $3$, por lo que $a=3$ y $b=6$.

$$
\frac{(x-2)^2}{9}-\frac{(y-5)^2}{36}=1 .
$$

La condición de que la curva pase por el punto fija la escala de las dos longitudes. Para comprobar ambas pendientes, se escribe $y-5=\pm2(x-2)$ y se desarrollan los dos casos. Se obtienen precisamente las rectas iniciales, que pasan por $(2,5)$.

::grafico{f="5+2*sqrt((x-2)^2-9);5-2*sqrt((x-2)^2-9);2*x+1;-2*x+9" xmin=-5 xmax=9 ymin=-7 ymax=16 uguale=1 punti="2,5,vuoto,C;-1,5;5,5,pieno,P" legenda="y=5+2\sqrt{(x-2)^2-9};y=5-2\sqrt{(x-2)^2-9};y=2x+1;y=-2x+9" titolo="El centro es el punto de corte de las rectas. La distancia horizontal de $C$ a $P$ determina la escala."}
:::

## Función homográfica

::::teorema{#omografica titolo="Forma trasladada de la función inversamente proporcional"}
Sean $a,b,c,d$ los coeficientes de la función $f(x)=\dfrac{ax+b}{cx+d}$, con $c\ne0$. El dominio se obtiene de la condición $cx+d\ne0$. Si $ad-bc\ne0$, la ecuación de la gráfica equivale a
$$
(x-h)(y-k)=K,\qquad
h=-\frac dc,\qquad k=\frac ac,\qquad K=\frac{bc-ad}{c^2}.
$$
Por tanto, la gráfica es una hipérbola equilátera de centro $(h,k)$ y asíntotas $x=h$ e $y=k$. El dominio excluye $h$ y el recorrido excluye $k$. El signo de $K$ determina en qué regiones delimitadas por las asíntotas se encuentran las dos ramas.

:::dimostrazione
Se separa la parte constante escribiendo el numerador como un múltiplo del denominador más una constante. Para $x\ne-\dfrac dc$ se obtiene
$$
\begin{aligned}
\frac{ax+b}{cx+d}
&=\frac{\frac ac(cx+d)+b-\frac{ad}{c}}{cx+d}\\[4pt]
&=\frac ac+\frac{bc-ad}{c^2}\,\frac{1}{x+\frac dc}.
\end{aligned}
$$
Al multiplicar $y-\dfrac ac$ por $x+\dfrac dc$ queda la constante $K$. Como $K\ne0$, el producto no se anula y las rectas $x=h$ e $y=k$ quedan excluidas de la gráfica. Recíprocamente, todo valor $y\ne k$ se obtiene para $x=h+\dfrac{K}{y-k}$.
:::
::::

:::esempio{titolo="Asíntotas y puntos de corte con los ejes"}
Para $f(x)=\dfrac{2x+3}{x-1}$, la relación $2x+3=2(x-1)+5$ da $f(x)=2+\dfrac{5}{x-1}$. Se identifican $h=1$, $k=2$ y $K=5$. Las diferencias $x-1$ e $y-2$ tienen el mismo signo, por lo que una rama está arriba y a la derecha del centro y la otra abajo y a la izquierda. Al hacer $y=0$ se obtiene $2x+3=0$, cuya solución $x=-\dfrac32$ pertenece al dominio. Al hacer $x=0$ se obtiene $y=-3$. Por tanto, los puntos de corte son $\left(-\dfrac32,0\right)$ y $(0,-3)$.

::grafico{f="2+5/(x-1)" xmin=-5 xmax=7 ymin=-5 ymax=9 uguale=1 asintoti="x=1;y=2" punti="1,2,vuoto,C;-1.5,0,pieno,A;0,-3,pieno,B" titolo="Las asíntotas dividen el plano en cuatro regiones. Las ramas ocupan aquellas en las que las coordenadas relativas al centro tienen el mismo signo."}

:::

:::attenzione
Si $ad-bc=0$, desaparece el término de proporcionalidad inversa. Por ejemplo, se cumple $\dfrac{6x-12}{3x-6}=2$ para $x\ne2$, porque el factor $x-2$ se simplifica en el dominio inicial. La gráfica es la recta horizontal $y=2$ sin el punto $(2,2)$. En este caso, la exclusión de un valor del dominio produce un hueco, mientras que para $K\ne0$ da lugar a una asíntota vertical.
:::

:::esempio{titolo="Interpretar el signo y las ordenadas de una función homográfica"}
La función $f(x)=3-\dfrac4{x+2}$ está definida para $x\ne-2$ y el valor $3$ queda excluido de su recorrido. Las diferencias $x+2$ y $f(x)-3$ tienen signos opuestos. Por tanto, para $x<-2$ la gráfica está por encima de $y=3$ y para $x>-2$ está por debajo. En cambio, la posición respecto del eje $x$ depende del signo de $f(x)$, que requiere un cálculo distinto.

$$
f(x)=\frac{3(x+2)-4}{x+2}=\frac{3x+2}{x+2}.
$$

El numerador y el denominador cambian de signo en $-\dfrac23$ y en $-2$, respectivamente. Entre estos valores el numerador es negativo y el denominador positivo, de modo que $f(x)<0$ exactamente para $-2<x<-\dfrac23$. Para averiguar dónde tiene la gráfica ordenada $1$ se resuelve $3-\dfrac4{x+2}=1$, de donde $x+2=2$ y $x=0$. El punto $(0,1)$ pertenece a la rama derecha, por debajo de la ordenada excluida $3$.

::grafico{f="3-4/(x+2)" xmin=-6 xmax=5 ymin=-5 ymax=9 uguale=1 asintoti="x=-2;y=3" punti="-2,3,vuoto,C;-0.666666667,0,pieno,Z;0,1,pieno,P" titolo="La rama derecha está siempre por debajo de $y=3$. Solo el tramo entre la asíntota vertical y $Z$ está por debajo del eje $x$."}
:::
