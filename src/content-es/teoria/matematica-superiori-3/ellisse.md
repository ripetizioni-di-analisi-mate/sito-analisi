---
titolo: "Elipse"
sommario: "De la suma de las distancias a los focos a la ecuación de la elipse, con ejemplos sobre excentricidad, traslaciones, intersecciones y tangentes."
---

## Suma de las distancias a los focos

:::definizione{#definizione titolo="El lugar geométrico"}
Dados dos puntos $F_1$ y $F_2$, llamados **focos**, sea $2c$ la distancia entre ellos. La elipse es el lugar geométrico de los puntos $P$ que cumplen
$$
PF_1+PF_2=2a,\qquad a>c\geq0 .
$$
Se exige que la constante $2a$ sea mayor que $2c$. Por la desigualdad triangular, la suma de las distancias es como mínimo $F_1F_2$. En el caso $a=c>0$ solo se obtiene el segmento que une los focos. Si $c=0$ y $a>0$, los dos focos coinciden y la igualdad se convierte en $2PF_1=2a$. Se obtiene así una circunferencia de radio $a$.
:::

:::esempio{titolo="Puntos distintos con la misma suma"}
Sean $F_1(-4,0)$, $F_2(4,0)$ y $2a=10$. Para $P(0,3)$ las dos distancias valen $\sqrt{4^2+3^2}=5$. Para $Q(5,0)$ las distancias son $9$ y $1$. Por tanto, los dos puntos pertenecen a la misma elipse, aunque solo $P$ equidista de los focos. Al recorrer la curva, cada una de las distancias puede variar mientras que su suma sigue siendo $10$.

::grafico{curve="5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="-4,0,pieno,F₁;4,0,pieno,F₂;0,3,pieno,P;5,0,pieno,Q" segmenti="0,3,-4,0;0,3,4,0" legenda="\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="Para $P$ se tiene $PF_1+PF_2=5+5$, mientras que para $Q$ se tiene $QF_1+QF_2=9+1$."}

:::

:::teorema{#distanze-focali titolo="¿Cuánto puede variar la distancia a un foco?"}
Sean $d_1$ y $d_2$ las distancias de un punto de la elipse a los focos. Al aplicar la desigualdad triangular en ambos sentidos se obtiene $|d_1-d_2|\leq 2c$. También se conoce la suma $d_1+d_2=2a$. Al sumar las dos relaciones para hallar $2d_1$ se obtiene
$$
-2c\leq d_1-d_2\leq 2c
\quad\Longrightarrow\quad a-c\leq d_1\leq a+c .
$$
El mismo intervalo vale para $d_2$. Si los focos son distintos, para un foco dado el valor mínimo se alcanza en el vértice que se encuentra al mismo lado del centro que el foco. El valor máximo se alcanza en el vértice opuesto, donde el centro queda entre el foco y el vértice.
:::

:::esempio{titolo="Una suma correcta puede corresponder a distancias imposibles"}
Para $a=6$ y $c=4$, las distancias $11$ y $1$ suman $12$, tal como se pide. Sin embargo, cada distancia debe estar entre $a-c=2$ y $a+c=10$. En efecto, si un punto distara $1$ de un foco, su distancia al otro no podría superar $1+8=9$. En cambio, las distancias $9$ y $3$ tienen suma $12$ y diferencia $6<8$. Se puede construir un triángulo de lados $3$, $8$ y $9$ tomando como lado de longitud $8$ el segmento que une los focos. Así se obtiene un punto de la elipse.
:::

:::esempio{titolo="Tres valores de la suma para los mismos focos"}
Fijemos los focos $F_1(-3,0)$ y $F_2(3,0)$. La distancia en línea recta entre ellos es $6$. Si la suma exigida es $5$, toda línea poligonal que vaya de $F_1$ a $F_2$ pasando por $P$ tiene longitud mayor que $5$ y el lugar geométrico es el conjunto vacío. Si la suma es $6$, el recorrido de longitud mínima se obtiene al tomar los puntos $P$ del segmento que une los focos. Para una suma de $10$, se tiene $a=5$ y $c=3$. El punto $(0,4)$ pertenece al lugar geométrico porque dista $\sqrt{3^2+4^2}=5$ de cada foco. Por tanto, la suma $10$ también admite puntos fuera del eje focal.

::grafico{curve="5*cos(t),4*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="-3,0,pieno,F₁;3,0,pieno,F₂;0,4,pieno,P" linee="-3,0 3,0" segmenti="-3,0,0,4;3,0,0,4" legenda="\dfrac{x^2}{25}+\dfrac{y^2}{16}=1" titolo="El segmento $F_1F_2$ corresponde a la suma $6$, mientras que la elipse que pasa por $P$ corresponde a la suma $10$."}

:::

## Ecuación canónica y ejes

::::teorema{#assi titolo="De los focos a los semiejes"}
Sean $F_1(-c,0)$ y $F_2(c,0)$ los focos, con $a>c>0$. Si tomamos $b=\sqrt{a^2-c^2}$, la condición $PF_1+PF_2=2a$ equivale a
$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1 .
$$
El centro es el origen. Las intersecciones con el eje $x$ son $(\pm a,0)$ y las intersecciones con el eje $y$ son $(0,\pm b)$. Como $a>b$, el segmento que une los dos extremos horizontales es el **eje mayor** y el que une los dos extremos verticales es el **eje menor**. Sus longitudes son $2a$ y $2b$, respectivamente.

:::dimostrazione
Denotemos por $d_1$ y $d_2$ las distancias de $P(x,y)$ a $F_1$ y a $F_2$, respectivamente. Al restar los cuadrados de las distancias se elimina $y^2$.
$$
\begin{aligned}
d_1^2-d_2^2&=(x+c)^2-(x-c)^2=4cx,\\
(d_1-d_2)(d_1+d_2)&=4cx.
\end{aligned}
$$
Si $d_1+d_2=2a$, entonces $d_1-d_2=\dfrac{2cx}{a}$, por lo que $d_1=a+\dfrac{cx}{a}$. Al igualar las expresiones del cuadrado de esta distancia se obtiene
$$
\begin{aligned}
(x+c)^2+y^2&=\left(a+\frac{cx}{a}\right)^2,\\[4pt]
\left(1-\frac{c^2}{a^2}\right)x^2+y^2&=a^2-c^2,\\[4pt]
\frac{x^2}{a^2}+\frac{y^2}{a^2-c^2}&=1.
\end{aligned}
$$
Recíprocamente, de la última ecuación se deduce $|x|\leq a$. Al despejar el cuadrado de la ordenada en esa ecuación y sustituirlo en las fórmulas de $d_1^2$ y $d_2^2$ se obtienen $(a+\dfrac{cx}{a})^2$ y $(a-\dfrac{cx}{a})^2$. Ambas bases son positivas, ya que $\left|\dfrac{cx}{a}\right|\leq c<a$. Por tanto, las distancias son $a+\dfrac{cx}{a}$ y $a-\dfrac{cx}{a}$, y suman $2a$. La comprobación de los signos garantiza la equivalencia con la condición inicial.
:::
::::

:::esempio{titolo="Intersecciones, longitud de los ejes y simetrías"}
En $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$, si hacemos $y=0$ se tiene $x^2=25$, de donde $x=\pm5$. Si hacemos $x=0$ se obtiene $y=\pm3$. El eje mayor mide $10$ y el menor, $6$. Como las coordenadas aparecen elevadas al cuadrado, la ecuación se mantiene al cambiar el signo de una sola coordenada. Por tanto, la curva es simétrica respecto de ambos ejes y, al cambiar los dos signos, también respecto del centro.
:::

::::teorema{#riscalamento titolo="De la circunferencia unidad a la elipse"}
Dadas dos longitudes positivas $p$ y $q$, la transformación $(u,v)\mapsto(pu,qv)$ convierte la circunferencia unidad en la elipse de semieje horizontal $p$ y semieje vertical $q$. Además, transforma el disco unidad abierto en el conjunto de puntos que cumplen $\dfrac{x^2}{p^2}+\dfrac{y^2}{q^2}<1$. De este modo, la misma transformación describe tanto la curva como la región interior.

:::dimostrazione
Las nuevas coordenadas son $x=pu$ y $y=qv$. Como $p$ y $q$ son positivos, se pueden recuperar de forma unívoca $u=\dfrac{x}{p}$ y $v=\dfrac{y}{q}$. Al sustituir en $u^2+v^2=1$ se obtiene
$$
\frac{x^2}{p^2}+\frac{y^2}{q^2}=1 .
$$
Al aplicar el mismo procedimiento a $u^2+v^2<1$ se obtiene la condición para los puntos interiores. Los valores extremos $\pm1$ de $u$ y $v$ se convierten en $\pm p$ y $\pm q$, respectivamente. Esta correspondencia determina el significado geométrico de los dos denominadores.
:::
::::

:::esempio{titolo="Coordenadas relativas y coordenadas reales"}
Consideremos $u=\dfrac35$ y $v=\dfrac45$. El punto $U$ está en la circunferencia unidad, ya que $\dfrac9{25}+\dfrac{16}{25}=1$. Al aplicar un factor de escala de $5$ en horizontal y de $3$ en vertical, el punto se transforma en $P\left(3,\dfrac{12}{5}\right)$. Su abscisa equivale a tres quintos de la semianchura y su ordenada, a cuatro quintos de la semialtura. Este cambio de escala conserva ambas proporciones, mientras que las distancias euclídeas cambian.

::grafico{curve="cos(t),sin(t),0,6.283185307;5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="0.6,0.8,pieno,U;3,2.4,pieno,P" segmenti="0.6,0.8,0.6,0;3,2.4,3,0" legenda="u^2+v^2=1;\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="El punto $U$ de la circunferencia se transforma en $P$ al multiplicar las dos coordenadas por factores distintos."}

:::

## Orientación y posición de los focos

:::teorema{#fuochi titolo="El denominador mayor indica en qué eje están los focos"}
En la ecuación canónica de una elipse con denominadores positivos y distintos, el semieje mayor $a$ es la raíz cuadrada del denominador mayor. El semieje menor $b$ es la raíz cuadrada del otro denominador. Los focos se encuentran en el eje mayor a una distancia $c=\sqrt{a^2-b^2}$ del centro. Si el denominador mayor está debajo de $x^2$, los focos son $(\pm c,0)$. Si está debajo de $y^2$, al intercambiar las coordenadas se obtienen los focos $(0,\pm c)$. En ambos casos la suma de las distancias a los focos es $2a$.
:::

:::esempio{titolo="Eje mayor vertical"}
En la elipse $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$ el eje mayor es vertical, ya que $25>9$ y $25$ está debajo de $y^2$. Por tanto, se tiene $a=5$, $b=3$ y $c=\sqrt{25-9}=4$. Los vértices principales son $(0,\pm5)$ y los focos, $(0,\pm4)$. En el vértice $(0,5)$ las distancias a los focos son $1$ y $9$, por lo que su suma es $10$.
:::

:::attenzione
La letra $a$ designa aquí el **semieje mayor**. En la ecuación $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$ el semieje horizontal mide $3$, mientras que $a=5$. Para saber en qué eje están los focos, se comparan los dos denominadores y se observa debajo de qué cuadrado aparece el mayor.
:::

:::esempio{titolo="Focos y extremos del eje vertical"}
En $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$ el punto lateral $P(3,0)$ está alineado horizontalmente con el centro. El triángulo que forman $P$, el centro y $F_2(0,4)$ tiene catetos de longitudes $3$ y $4$. Por tanto, la hipotenusa mide $5$. También $PF_1$ vale $5$, porque $F_1(0,-4)$ es el simétrico de $F_2$ respecto del eje $x$. Al pasar de $P$ al vértice superior, las dos distancias pasan de $5$ y $5$ a $9$ y $1$, mientras que la suma sigue siendo $10$.

::grafico{curve="3*cos(t),5*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-6 ymax=6 uguale=1 punti="0,4,pieno,F₂;0,-4,pieno,F₁;0,5,pieno,V;3,0,pieno,P" segmenti="0,4,3,0;0,-4,3,0" legenda="\dfrac{x^2}{9}+\dfrac{y^2}{25}=1" titolo="Las distancias de $P$ a los focos son iguales. En el vértice $V$ valen $9$ y $1$."}

:::

## Excentricidad y forma

:::definizione{#eccentricita titolo="Excentricidad"}
La **excentricidad** es el cociente $e=\dfrac{c}{a}$. Se cumple $0\leq e<1$ porque $0\leq c<a$. Como $c=ae$ y $b^2=a^2-c^2$, se deduce
$$
b=a\sqrt{1-e^2}.
$$
Si se mantiene fijo el semieje mayor, al aumentar $e$ disminuye $b$ y la curva adquiere una forma más alargada sin que cambie la longitud del eje mayor. En el caso $e=0$ se obtiene $b=a$ y los dos focos coinciden.
:::

:::esempio{titolo="Dos elipses de la misma anchura"}
Dos elipses horizontales con $a=5$ tienen excentricidades $\dfrac35$ y $\dfrac45$, respectivamente. En el primer caso $c=3$, por lo que $b=\sqrt{25-9}=4$. En el segundo $c=4$, por lo que $b=\sqrt{25-16}=3$. Ambas tienen anchura $10$, pero sus alturas son $8$ y $6$, respectivamente. La elipse de mayor excentricidad tiene los focos más alejados del centro y menor altura.

::grafico{curve="5*cos(t),4*sin(t),0,6.283185307;5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="-5,0;5,0;0,4;0,3" legenda="e=\dfrac{3}{5};e=\dfrac{4}{5}" titolo="Para una anchura fija, la mayor excentricidad corresponde al menor semieje vertical."}

:::

:::esempio{titolo="Misma excentricidad y distintas escalas"}
Una elipse horizontal tiene $a=5$ y $b=3$. Otra, con el mismo centro, tiene semiejes $a=\dfrac52$ y $b=\dfrac32$. En la primera, la distancia de cada foco al centro es $c=\sqrt{25-9}=4$. En la segunda, esta distancia es $2$, ya que los cuadrados de los semiejes son la cuarta parte de los anteriores. De ahí que ambas tengan el mismo cociente entre la distancia de un foco al centro y el semieje mayor.
$$
e_1=\frac45,\qquad e_2=\frac{2}{\frac52}=\frac45 .
$$
La curva más pequeña se obtiene a partir de la mayor dividiendo por dos ambas coordenadas medidas desde el centro común. La razón entre la altura y la anchura sigue siendo $\dfrac35$, mientras que ambas medidas se reducen a la mitad.

::grafico{curve="5*cos(t),3*sin(t),0,6.283185307;2.5*cos(t),1.5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="5,0;2.5,0;0,3;0,1.5" legenda="a=5,\ b=3;a=\dfrac52,\ b=\dfrac32" titolo="Un cambio uniforme de escala modifica los semiejes y conserva la excentricidad."}

:::

## Pertenencia, coordenadas e intersecciones

:::teorema{#punti titolo="Cómo hallar una coordenada"}
En la elipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ con $a>b>0$, si fijamos la abscisa $x=t$, las ordenadas cumplen
$$
y=\pm b\sqrt{1-\frac{t^2}{a^2}},\qquad |t|\leq a .
$$
Si $|t|<a$, se obtienen un punto por encima y otro por debajo del eje $x$. En los extremos $t=\pm a$ la ordenada es $0$ y hay un único punto para cada abscisa. Fuera del intervalo $[-a,a]$ el radicando es negativo. Por tanto, en la elipse completa hay muchas abscisas a las que corresponden dos ordenadas distintas. La mitad superior y la inferior son, por separado, las gráficas de dos funciones.
:::

:::esempio{titolo="Dos ordenadas y pertenencia"}
Para $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ y $x=3$ se obtiene
$$
\begin{aligned}
\frac{y^2}{9}&=1-\frac{9}{25}=\frac{16}{25},\\[4pt]
y&=\pm\frac{12}{5}.
\end{aligned}
$$
Por tanto, la recta $x=3$ es secante. En la misma vertical, $(3,0)$ está en el interior de la región delimitada por la elipse porque la suma de los dos cocientes es $\dfrac{9}{25}<1$. Para $(3,3)$ la suma es $\dfrac9{25}+1>1$, por lo que el punto es exterior. La comparación con $1$ es válida porque la transformación que divide las coordenadas por $a$ y $b$ convierte la elipse en la circunferencia unidad.
:::

:::esempio{titolo="Del perfil de un arco a la altura útil"}
Un arco de $8\,\mathrm m$ de luz y $3\,\mathrm m$ de altura máxima tiene el perfil de la mitad superior de una elipse. Situamos el origen en el centro de la base y medimos las coordenadas en metros. La luz es la distancia entre los extremos de la base, por lo que el semieje horizontal mide $4\,\mathrm m$. El semieje vertical mide $3\,\mathrm m$. Para hallar la anchura disponible a la altura $2\,\mathrm m$, se busca la intersección de la curva con $y=2$.
$$
\begin{aligned}
\frac{x^2}{16}+\frac{4}{9}&=1,\\[4pt]
x^2&=\frac{80}{9},\\[4pt]
x&=\pm\frac{4\sqrt5}{3}.
\end{aligned}
$$
Las intersecciones están a la misma distancia horizontal del centro y tienen abscisas opuestas. Por tanto, la anchura a la altura indicada es la diferencia entre las abscisas, $\dfrac{8\sqrt5}{3}\,\mathrm m$. Esta medida es menor que la luz en la base, ya que el corte se hace a una altura positiva.
:::

:::osservazione{titolo="Intervalo de alturas útiles en una sección"}
En el ejemplo del arco, la fórmula de la altura es $y=3\sqrt{1-\dfrac{x^2}{16}}$. El radicando es no negativo para $|x|\leq4$. La anchura de la sección a la altura $t$ es
$$
L(t)=8\sqrt{1-\frac{t^2}{9}}, \qquad 0\leq t\leq3 .
$$
En la base se tiene $L(0)=8$ y en el punto más alto, $L(3)=0$. Entre esos valores, al aumentar $t$ disminuye el radicando. Si un objeto tiene una anchura de $6$ y se coloca en el centro de la base, sus extremos horizontales se encuentran en $\pm3$. Para esas abscisas, el arco tiene una altura de $3\sqrt{1-\dfrac9{16}}=\dfrac{3\sqrt7}{4}$, que es la altura máxima de un rectángulo de esa anchura.

::grafico{f="3*sqrt(1-x^2/16);2" xmin=-5 xmax=5 ymin=-1 ymax=4 uguale=1 punti="-4,0;4,0;0,3;-2.981423970,2,pieno,A;2.981423970,2,pieno,B" segmenti="-2.981423970,0,-2.981423970,2;2.981423970,0,2.981423970,2" legenda="y=3\sqrt{1-\dfrac{x^2}{16}};y=2" titolo="La sección $AB$ es más corta que la base porque se encuentra a una altura de $2$."}

:::

## Elipses trasladadas

:::teorema{#traslata titolo="Coordenadas medidas desde el centro"}
Si el centro es $C(h,k)$ y los semiejes son paralelos a los ejes cartesianos, se miden las diferencias $X=x-h$ y $Y=y-k$. Si el eje mayor es horizontal, la ecuación canónica en $X,Y$ se convierte en
$$
\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1,\qquad a>b>0 .
$$
Se obtienen los vértices principales $(h\pm a,k)$ y los focos $(h\pm c,k)$. Si el eje mayor es vertical, $a^2$ aparece debajo de $(y-k)^2$, los vértices principales son $(h,k\pm a)$ y los focos, $(h,k\pm c)$. La traslación modifica las coordenadas y conserva las longitudes y la orientación de los ejes.
:::

:::esempio{titolo="De las coordenadas relativas a las del plano"}
En $\dfrac{(x-2)^2}{25}+\dfrac{(y+1)^2}{9}=1$ el centro es $(2,-1)$. El eje mayor es horizontal y $c=\sqrt{25-9}=4$. Por tanto, los focos son $(-2,-1)$ y $(6,-1)$, mientras que los extremos del eje mayor son $(-3,-1)$ y $(7,-1)$. El foco de la derecha tiene abscisa $6$, menor que $7$, porque $c<a$. Los extremos del eje menor se obtienen manteniendo $x=2$ y tomando $y=-1\pm3$.

::grafico{curve="2+5*cos(t),-1+3*sin(t),0,6.283185307" xmin=-4 xmax=8 ymin=-5 ymax=3 uguale=1 punti="2,-1,pieno,C;-2,-1,pieno,F₁;6,-1,pieno,F₂;-3,-1;7,-1;2,2;2,-4" segmenti="-3,-1,7,-1;2,-4,2,2" legenda="\dfrac{(x-2)^2}{25}+\dfrac{(y+1)^2}{9}=1" titolo="Tanto los focos como los vértices principales tienen la misma ordenada que el centro $C$."}

:::

:::esempio{titolo="Cómo completar cuadrados cuando los coeficientes son distintos"}
La ecuación $9x^2+4y^2+18x-16y-11=0$ tiene coeficientes cuadráticos distintos. Por eso se saca como factor común el coeficiente de cada término cuadrático antes de completar los cuadrados.
$$
\begin{aligned}
9(x^2+2x)+4(y^2-4y)&=11,\\
9(x^2+2x+1)+4(y^2-4y+4)&=11+9+16,\\
9(x+1)^2+4(y-2)^2&=36 .
\end{aligned}
$$
Hay que sumar $9$ y $16$ al segundo miembro porque los términos $1$ y $4$ se añaden dentro de expresiones multiplicadas por $9$ y $4$, respectivamente. Al dividir por $36$ se obtiene $\dfrac{(x+1)^2}{4}+\dfrac{(y-2)^2}{9}=1$. El centro es $(-1,2)$ y el eje mayor es vertical, con vértices $(-1,-1)$ y $(-1,5)$. Si después de completar los cuadrados el segundo miembro hubiera sido cero, solo habría quedado el centro. Si el segundo miembro hubiera sido negativo, no habría habido ningún punto real, ya que los dos términos del primer miembro son no negativos.

::grafico{curve="-1+2*cos(t),2+3*sin(t),0,6.283185307" xmin=-5 xmax=4 ymin=-2 ymax=6 uguale=1 punti="-1,2,pieno,C;-1,-1,pieno,V₁;-1,5,pieno,V₂;-3,2;1,2" segmenti="-1,-1,-1,5;-3,2,1,2" legenda="\dfrac{(x+1)^2}{4}+\dfrac{(y-2)^2}{9}=1" titolo="La ecuación en forma centrada permite obtener el centro $C$ y los dos extremos verticales del eje mayor."}

:::

## Datos geométricos y ecuaciones

:::esempio{#ricostruzione titolo="Centro, vértice y foco"}
Una elipse con centro en el origen tiene un vértice principal en $(5,0)$ y un foco en $(3,0)$. El primer dato da $a=5$ y el segundo, $c=3$. Como $0<c<a$, se puede obtener un semieje menor positivo. Se deduce $b^2=25-9=16$ y la ecuación es
$$
\frac{x^2}{25}+\frac{y^2}{16}=1 .
$$
En el vértice $(5,0)$ las distancias a $(3,0)$ y a $(-3,0)$ son $2$ y $8$, y suman $10$, tal como exige la definición.
:::

:::esempio{titolo="Focos en una recta vertical y suma conocida"}
Sean $(1,-1)$ y $(1,5)$ los focos y $10$ la suma de las distancias a ellos. El punto medio del segmento que une los focos es el centro $(1,2)$. La semidistancia focal es $3$ y el semieje mayor es $5$, por lo que $b^2=25-9=16$. Como la recta que une los focos es vertical, se obtiene
$$
\frac{(x-1)^2}{16}+\frac{(y-2)^2}{25}=1 .
$$
Para reconstruir la elipse se utilizan dos mitades distintas. El valor $3$ es la mitad de la distancia entre los focos, mientras que $5$ es la mitad de la suma de las distancias de un punto de la curva a los dos focos.
:::

:::osservazione
Para reconocer una elipse a partir de una ecuación como $4x^2+9y^2=36$, se reduce el segundo miembro a $1$ dividiendo por $36$. Se obtiene $\dfrac{x^2}{9}+\dfrac{y^2}{4}=1$. El coeficiente $4$ de $x^2$ era el menor, mientras que el denominador $9$ que aparece debajo de $x^2$ es el mayor. Por eso, si no se normaliza la ecuación, se corre el riesgo de confundir el eje mayor con el menor.
:::

:::esempio{titolo="Dos puntos fuera de los ejes"}
Una elipse con centro en el origen y ejes paralelos a los cartesianos pasa por $P(4,3)$ y $Q(2,4)$. Las incógnitas son los denominadores $A$ y $B$ de los términos en $x^2$ y en $y^2$. Para obtener un sistema lineal se toma $u=\dfrac1A$ y $v=\dfrac1B$. Las dos condiciones de pertenencia son
$$
\begin{cases}
16u+9v=1,\\
4u+16v=1 .
\end{cases}
$$
Al restar la segunda ecuación de la primera se obtiene $12u=7v$. Al sustituir $u=\dfrac7{12}v$ en la segunda se obtiene
$$
\begin{aligned}
\left(\frac73+16\right)v&=1,\\[4pt]
v&=\frac3{55},\qquad u=\frac7{220}.
\end{aligned}
$$
Ambos valores son positivos, por lo que las longitudes de los dos semiejes son reales y positivas. La ecuación es $\dfrac{7x^2}{220}+\dfrac{3y^2}{55}=1$. Como $u<v$, el denominador $A=\dfrac1u$ es mayor que $B=\dfrac1v$ y el eje mayor es horizontal. Si el sistema hubiera dado un valor negativo para una de las dos incógnitas, los dos puntos no habrían determinado una elipse de este tipo.
:::

## Tangentes y rectas secantes

::::teorema{#tangenti titolo="La tangente en un punto de la elipse"}
Sean $a,b>0$ y sea $P_0(x_0,y_0)$ un punto de $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$. La tangente en $P_0$ es
$$
\frac{xx_0}{a^2}+\frac{yy_0}{b^2}=1 .
$$
Para $P_0=(a,0)$ se obtiene $x=a$, mientras que para $P_0=(0,b)$ se obtiene $y=b$. Por tanto, la misma fórmula sirve también para las tangentes verticales.

:::dimostrazione
Tomemos $u=\dfrac xa$ y $v=\dfrac yb$. La transformación es invertible porque ambos semiejes son positivos y convierte la elipse en la circunferencia $u^2+v^2=1$. El punto $P_0$ se transforma en $\left(\dfrac{x_0}{a},\dfrac{y_0}{b}\right)$. La tangente a la circunferencia en ese punto tiene ecuación $\dfrac{x_0}{a}u+\dfrac{y_0}{b}v=1$. Al volver a sustituir $u$ y $v$ se obtiene la ecuación buscada. La transformación convierte rectas en rectas y conserva el número de puntos en común. Por tanto, la recta obtenida solo corta a la elipse en el punto dado.
:::
::::

:::esempio{titolo="Tangente en un punto fuera de los ejes"}
Para $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ y $P_0\left(3,\dfrac{12}{5}\right)$ se comprueba la pertenencia mediante la igualdad $\dfrac9{25}+\dfrac{16}{25}=1$. Al aplicar la ecuación de la tangente se obtiene
$$
\begin{aligned}
\frac{3x}{25}+\frac{4y}{15}&=1,\\
9x+20y&=75.
\end{aligned}
$$
A diferencia de lo que ocurre en la circunferencia, en este caso la tangente no es perpendicular al segmento que une el centro con $P_0$. En efecto, los coeficientes de la recta son proporcionales a las componentes de $\left(\dfrac{x_0}{a^2},\dfrac{y_0}{b^2}\right)$, cuya dirección en general es distinta de la de $(x_0,y_0)$.

::grafico{f="(75-9*x)/20" curve="5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-4 ymax=6 uguale=1 punti="3,2.4,pieno,P" legenda="9x+20y=75;\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="La recta de ecuación $9x+20y=75$ es tangente en $P$."}

:::

:::osservazione
Si se da una recta $y=mx+q$ y se quiere averiguar su posición respecto de la elipse, se sustituye la expresión completa $mx+q$ en lugar de $y$. El coeficiente de $x^2$ es $\dfrac1{a^2}+\dfrac{m^2}{b^2}>0$. Por tanto, el discriminante permite distinguir entre los casos de dos puntos, un punto o ningún punto en común. Para una recta vertical $x=t$, basta con comparar $|t|$ con el semieje horizontal. La igualdad corresponde a la tangencia.
:::

::::teorema{#tangenti-parallele titolo="Dos tangentes de pendiente dada"}
Para la elipse centrada $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ con $a,b>0$, las dos rectas de pendiente $m$ tangentes a la curva tienen las siguientes ordenadas en el origen
$$
q=\pm\sqrt{a^2m^2+b^2}.
$$
Si $|q|$ es menor que este umbral, la recta es secante y, si $|q|$ es mayor, es exterior. El umbral depende de ambos semiejes cuando $m\ne0$. Para $m=0$ se vuelve a obtener $y=\pm b$.

:::dimostrazione
El cambio de variables $x=au$ y $y=bv$ transforma la elipse en la circunferencia unidad y la recta $y=mx+q$ en $-ma u+bv-q=0$. En el plano de coordenadas $u,v$, la distancia de la recta al origen es
$$
d=\frac{|q|}{\sqrt{a^2m^2+b^2}} .
$$
En este caso el radio es $1$. Si $d<1$, la recta corta a la circunferencia en dos puntos. Si $d=1$, la toca en un punto. Si $d>1$, queda fuera de ella. La transformación es invertible y conserva el número de intersecciones, por lo que los tres casos también se aplican a la curva inicial.
:::
::::

:::esempio{titolo="Cómo hallar los dos puntos de tangencia a partir de la pendiente"}
Para $\dfrac{x^2}{9}+\dfrac{y^2}{16}=1$ y $m=1$ se obtiene $q=\pm\sqrt{9+16}=\pm5$. Los puntos de tangencia se pueden hallar sin resolver dos sistemas distintos. Al sustituir $y=x+5$ en la primera ecuación se obtiene
$$
\begin{aligned}
16x^2+9(x+5)^2 &=144,\\
25x^2+90x+81&=0,\\
(5x+9)^2&=0.
\end{aligned}
$$
Por tanto, el punto de tangencia con $y=x+5$ es $\left(-\dfrac95,\dfrac{16}{5}\right)$. Por simetría respecto del origen, el punto de tangencia con $y=x-5$ es $\left(\dfrac95,-\dfrac{16}{5}\right)$. Las dos rectas son paralelas y la simetría central transforma cada punto de tangencia en el otro.

::grafico{f="x+5;x-5" curve="3*cos(t),4*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="-1.8,3.2,pieno,P;1.8,-3.2,pieno,Q;0,0,pieno,C" segmenti="-1.8,3.2,1.8,-3.2" legenda="y=x+5;y=x-5;\dfrac{x^2}{9}+\dfrac{y^2}{16}=1" titolo="Los puntos de tangencia $P$ y $Q$ son simétricos respecto del centro."}

:::
