---
titolo: "Funciones, geometría y trigonometría"
sommario: "Funciones y gráficas, exponenciales y logaritmos, geometría plana y analítica, y trigonometría."
---

## Dominio, valores y gráfica

:::definizione{#dominio-e-grafico titolo="Función y dominio"}
Una **función** asigna exactamente un valor $f(x)$ a cada valor admisible de la variable $x$. El conjunto de entradas admisibles es el **dominio**, denotado por $D_f$. El conjunto de valores que toma $f$ es su rango. Si $f(x)=x^2+1$ en todo $\mathbb{R}$, el dominio es $\mathbb{R}$ y el intervalo es $[1,+\infty)$ porque $x^2\geq 0$ y cada valor $y\geq 1$ se obtiene tomando $x=\sqrt{y-1}$.
:::

:::osservazione
Cuando una fórmula es la única información dada, el dominio natural consiste en los números reales para los cuales se define cada operación. Una división requiere un denominador distinto de cero. Una raíz de índice par exige un radicando no negativo. Un logaritmo requiere un argumento estrictamente positivo. Todas estas condiciones deben mantenerse de una vez. Un problema aplicado puede imponer otras limitaciones. Por ejemplo, el área $A(s)=s^2$ de un cuadrado con longitud de lado $s$ describe un cuadrado con una longitud de lado positiva, aunque el polinomio también tiene sentido para $s\leq 0$.
:::

:::esempio{titolo="Dos restricciones sobre una variable"}
Para $f(x)=\dfrac{\sqrt{3-x}}{x+2}$, tanto $3-x\geq 0$ como $x+2\neq 0$ deben mantenerse. La primera condición es equivalente a $x\leq 3$. El segundo excluye $x=-2$. Por tanto, el dominio es $(-\infty,-2)\cup(-2,3]$. La entrada $x=3$ es admisible y da $f(3)=0$, porque el denominador es igual a $5$.
:::

:::definizione{titolo="Lectura de una gráfica"}
El **gráfico** de $f$ consiste en los puntos con coordenadas $(x,f(x))$ para $x\in D_f$. Una recta vertical se encuentra con el gráfico en un punto como máximo, porque una sola coordenada $x$ tiene como máximo una coordenada $y$ correspondiente. Los ceros son las $x$ coordenadas de los puntos en el eje horizontal, dado que estos puntos tienen $y$ coordenadas $0$. Cuando $0\in D_f$, el gráfico se encuentra con el eje vertical en $(0,f(0))$.
:::

:::esempio{titolo="Ceros, signo y recorrido"}
Para $f(x)=x^2-4$, la ecuación $f(x)=0$ se reduce a $x^2=4$, por lo que los ceros son $-2$ y $2$. Entre los ceros, el gráfico se encuentra por debajo del eje horizontal porque $x^2<4$ cuando $|x|<2$. El mínimo es $-4$ en $x=0$, por lo que el rango es $[-4,+\infty)$.

::grafico{f="x^2-4" xmin=-3 xmax=3 ymin=-5 ymax=5 punti="-2,0,pieno;0,-4,pieno;2,0,pieno" titolo="La gráfica corta el eje horizontal en $x=-2$ y $x=2$ y tiene un mínimo en $(0,-4)$."}

:::

## Composición de funciones y funciones inversas

:::definizione{#composizione-e-inversa titolo="Composición de dos funciones"}
La **composición** $f\circ g$ aplica primero $g$ y luego $f$ al resultado. Está escrito en $(f\circ g)(x)=f(g(x))$. La entrada $x$ debe ser admisible para $g$, y la salida $g(x)$ debe ser admisible para $f$. El dominio de la composición es
$$
D_{f\circ g}=\{x\in D_g : g(x)\in D_f\}.
$$
El orden de las operaciones es importante, porque el intercambio $f$ y $g$ cambia la fórmula y, en general, el dominio.
:::

:::esempio{titolo="Inversión del orden"}
Con $f(t)=\sqrt t$ y $g(x)=x-4$, se deduce que $(f\circ g)(x)=\sqrt{x-4}$, se define para $x\geq 4$. En el otro orden, el resultado es $(g\circ f)(x)=\sqrt{x}-4$, definido para $x\geq 0$. Incluso cuando ambos están definidos, los valores pueden diferir. Por ejemplo, en $x=4$ los dos resultados son $0$ y $-2$, respectivamente.
:::

:::definizione{titolo="Inversa de una función inyectiva"}
Una función es **uno a uno** cuando diferentes entradas producen diferentes salidas. Para una función que es uno a uno en $D_f$, la **inversa** $f^{-1}$ mapea la salida $y$ a la entrada única $x$ para la cual $f(x)=y$. El dominio de $f^{-1}$ es el rango de $f$. En el gráfico, el punto $(x,y)$ se convierte en $(y,x)$ bajo reflexión en la recta $y=x$.
:::

:::esempio{titolo="Inversa de una función en una semirrecta"}
$f(x)=(x-2)^2$ por $x\geq 2$. La resolución $y=(x-2)^2$ para $x$ da $x=2+\sqrt y$, dado que $x-2\geq 0$ en el dominio. La inversa es $f^{-1}(y)=2+\sqrt y$ para $y\geq 0$. Si la misma fórmula para $f$ se definiera en todos los $\mathbb R$, entonces $x=1$ y $x=3$ tendrían la misma imagen. Restringir el dominio a $[2,+\infty)$ hace que la elección de la raíz cuadrada sea única.

::grafico{f="(x-2)^2+0*sqrt(x-2);2+sqrt(x);x" xmin=-0.5 xmax=6 ymin=-0.5 ymax=6 uguale=1 punti="3,1,pieno;1,3,pieno" legenda="y=(x-2)^2,\ x\ge2;y=2+\sqrt{x};y=x" titolo="Los puntos $(3,1)$ y $(1,3)$ son simétricos respecto a la recta $y=x$."}

:::

:::attenzione
La notación $f^{-1}$ denota la inversa. Para $f(x)=2x$ en toda la recta real, $f^{-1}(x)=\dfrac{x}{2}$, mientras que el recíproco de la función es $\dfrac{1}{f(x)}=\dfrac{1}{2x}$ para $x\neq 0$. Las dos expresiones describen diferentes operaciones.
:::

## Potencias, valor absoluto y transformaciones

:::definizione{#potenze-e-valore-assoluto titolo="Gráficas de funciones potencia"}
Para un número entero positivo $n$, $x^n$ se define en $\mathbb{R}$. Si $n$ es par, $(-x)^n=x^n$, por lo que el gráfico es simétrico alrededor del eje vertical. Si $n$ es impar, $(-x)^n=-x^n$, por lo que el gráfico es simétrico sobre el origen. Con un exponente entero negativo, $x^{-n}=\dfrac{1}{x^n}$, por lo que $x=0$ se excluye. Una raíz cuadrada $x^{\frac12}=\sqrt{x}$ en su lugar requiere $x\geq 0$.
:::

:::osservazione
::grafico{f="x^2;x^3" xmin=-2 xmax=2 ymin=-4.2 ymax=4.4 punti="-1,1,pieno;-1,-1,pieno;0,0,pieno;1,1,pieno" titolo="Para $x^2$, cambiar el signo de $x$ no altera el valor de la función. Para $x^3$, cambia también el signo del resultado."}
:::

:::definizione{titolo="Valor absoluto y distancia"}
El valor absoluto $|x|$ es la distancia de $x$ a $0$. Para $x\geq 0$, $|x|=x$, mientras que para $x<0$, $|x|=-x$. Se deduce que $|x-a|$ es la distancia de $x$ a $a$. La inecuación $|x-a|\leq r$, con $r\geq 0$, es por tanto equivalente a $x\in[a-r,a+r]$.
:::

:::esempio{titolo="Traslaciones y simetrías"}
El gráfico de $f(x-h)+k$ se obtiene desplazando el gráfico de $f$ por $h$ unidades horizontalmente y $k$ unidades verticalmente. El punto $(u,f(u))$ se mueve a $(u+h,f(u)+k)$. Un signo menos delante de $f$ en cambio invierte el signo de la coordenada $y$. El gráfico de $y=1-|x-2|$ tiene el vértice $(2,1)$, porque el valor absoluto es el más pequeño en $x=2$. Los ceros siguen de $|x-2|=1$, por lo que son $x=1$ y $x=3$.

::grafico{f="abs(x);1-abs(x-2)" xmin=-3 xmax=5 ymin=-3 ymax=5 punti="2,1,pieno;1,0,pieno;3,0,pieno" titolo="La recta vertical $x=2$ es el eje de simetría de $y=1-|x-2|$."}

:::

:::osservazione
El escalado vertical $y=cf(x)$ multiplica cada $y$ coordenadas por $c$. Por ejemplo, $y=3x^2$ pasa a través de $(1,3)$ y $(2,12)$, mientras que $y=x^2$ pasa a través de $(1,1)$ y $(2,4)$. La transformación $y=f(cx)$ cambia la escala horizontal. Para $c>0$, un punto con $x$ coordenadas $u$ en el gráfico original tiene $x$ coordenadas $\dfrac{u}{c}$ en el gráfico transformado, dado que $cx=u$.
:::

## Exponenciales y logaritmos

:::definizione{#esponenziali-e-logaritmi titolo="Funciones exponenciales y logarítmicas"}
Para una base $a>0$ con $a\neq 1$, el exponencial $a^x$ se define para cada $x\in\mathbb{R}$, toma solamente valores positivos y pasa a través de $(0,1)$. Aumenta en $a>1$ y disminuye en $0<a<1$. Su inverso es el **logaritmo** a la base $a$. Para $b>0$, la relación tiene dos formas equivalentes.
$$
\log_a b=c \quad\Longleftrightarrow\quad a^c=b.
$$
El gráfico de $\log_a x$ pasa a través de $(1,0)$, se define para $x>0$, y tiene la asíntota vertical $x=0$. El exponencial y el logaritmo con la misma base están aumentando o disminuyendo.
:::

:::esempio{titolo="Comparación gráfica con base fraccionaria"}
Para resolver $\left(\dfrac12\right)^x\geq \dfrac14$, escriba $\dfrac14=\left(\dfrac12\right)^2$. Como la función $(\dfrac12)^x$ está disminuyendo, su coordenada $y$ es al menos $\dfrac14$ para $x\leq 2$. La recta horizontal $y=\dfrac14$ identifica el nivel para la comparación.

::grafico{f="(1/2)^x;1/4" xmin=-1.5 xmax=4 ymin=-0.15 ymax=2.5 punti="2,0.25,pieno" titolo="La parte de la curva situada en el nivel $y=\dfrac14$ o por encima de él corresponde a $x\leq 2$."}

:::

:::osservazione
En los capítulos $u,v>0$ y $r\in\mathbb R$, las leyes
$$
\begin{aligned}
\log_a(uv)&=\log_a u+\log_a v,\\
\log_a\left(\frac{u}{v}\right)&=\log_a u-\log_a v,\\
\log_a(u^r)&=r\log_a u.
\end{aligned}
$$
La primera identidad se deriva de las leyes de exponentes. Si $u=a^p$ y $v=a^q$, su producto es $a^{p+q}$, por lo que su logaritmo es $p+q$. El cociente y la potencia siguen el mismo principio. Para cambiar a una nueva base $b>0$, $b\neq 1$, utilice $a^{\log_a u}=u$ para obtener $(\log_a u)\log_b a=\log_b u$, por lo que $\log_a u=\dfrac{\log_b u}{\log_b a}$.
:::

:::esempio{titolo="Una ecuación con dos argumentos"}
En la ecuación $\log_2(x-1)+\log_2(x+1)=3$, ambos argumentos son positivos cuando $x>1$. En este conjunto la ecuación es equivalente a $\log_2(x^2-1)=3$. Reescribiendo en forma exponencial se obtiene $x^2-1=8$, por lo que $x^2=9$. La solución admisible es $x=3$, dado que $x=-3$ está fuera del dominio.
:::

:::esempio{titolo="Inecuación logarítmica con base menor que uno"}
Para $\log_{\frac13}(x-2)<-1$ el dominio es $x>2$. El nivel $-1$ es el logaritmo de $3$ a $\dfrac13$. Como la función está disminuyendo, $\log_{\frac13}(x-2)<\log_{\frac13}3$ es equivalente a $x-2>3$. Teniendo en cuenta el dominio se obtiene $x>5$.
:::

:::esempio{titolo="Cero de una función logarítmica trasladada"}
El gráfico de $y=\log_3(x+2)$ se obtiene desplazando el gráfico de $y=\log_3 x$ dos unidades hacia la izquierda. La asíntota vertical es $x=-2$ y el gráfico cruza el eje horizontal en $-1$, porque $\log_3 1=0$. A la derecha de $-1$, el gráfico se encuentra por encima del eje horizontal, por lo que la inecuación $\log_3(x+2)>0$ tiene la solución $x>-1$.

::grafico{f="log(x+2)/log(3);0" xmin=-3 xmax=6 ymin=-2.5 ymax=2.3 asintoti="x=-2" punti="-1,0,pieno;1,1,pieno" legenda="y=\log_3(x+2);y=0" titolo="Para $x>-1$, la gráfica es creciente y se sitúa por encima del eje horizontal."}

:::

## Geometría plana

:::definizione{#geometria-piana titolo="Perímetro, área y altura"}
El **perímetro** mide la longitud del límite. El **área** mide el tamaño de la región dentro de ella. Un triángulo con base $b$ y altura $h$ tiene área $\dfrac{bh}{2}$. La altura es la distancia perpendicular desde el vértice opuesto a la recta que contiene la base. Dos copias del triángulo colocadas juntas forman un paralelogramo con la base $b$ y la altura $h$, por lo que cada copia tiene la mitad del área $bh$.
:::

:::osservazione
Un rectángulo con longitudes laterales $a,b$ tiene un perímetro $2(a+b)$ y un área $ab$. Un cuadrado con la longitud del lado $s$ tiene el perímetro $4s$, el área $s^2$ y la diagonal $s\sqrt 2$ por el teorema de Pitágoras. Un trapecio con lados paralelos de longitudes $B,b$ y altura $h$ tiene área $\dfrac{(B+b)h}{2}$. Dos copias congruentes con las bases dispuestas en orden inverso forman un paralelogramo con la base $B+b$ y la altura $h$.
:::

:::esempio{titolo="Cálculo de la altura de un trapecio isósceles"}
Un trapecio isósceles tiene bases de longitudes $14$ y $8$ y lados oblicuos de longitud $5$. La diferencia entre las longitudes de la base es $6$. Cada desplazamiento horizontal a lo largo de la base más larga es $3$ porque los triángulos en los lados son congruentes. Por el teorema de Pitágoras, su altura es $\sqrt{5^2-3^2}=4$. El área es, por tanto, de $\dfrac{(14+8)\cdot 4}{2}=44$ unidades cuadradas.

::grafico{linee="0,0 14,0 11,4 3,4 0,0" segmenti="3,0,3,4;11,0,11,4" punti="0,0,pieno;3,4,pieno;11,4,pieno;14,0,pieno" xmin=-1 xmax=15 ymin=-1 ymax=5.5 uguale=1 assi=0 etichette="7,-0.55,14;7,4.5,8;1,2.55,5;3.9,1.9,4" titolo="Las alturas separan el rectángulo central de dos triángulos rectángulos, cada uno con un cateto horizontal de longitud $3$."}

:::

:::definizione{titolo="Circunferencia, arco y sector circular"}
Un círculo de radio $r$ tiene área $\pi r^2$ y circunferencia $2\pi r$. Un sector con el ángulo central $\alpha$ en grados ocupa la fracción $\dfrac{\alpha}{360^\circ}$ del círculo. Multiplicando la circunferencia por la misma fracción da la longitud del arco. Para $r=6$ y $\alpha=120^\circ$, el sector tiene un área $\dfrac13\cdot 36\pi=12\pi$ y la longitud del arco es $\dfrac13\cdot 12\pi=4\pi$.
:::

:::osservazione
Para figuras similares, una relación $k>0$ entre longitudes correspondientes da una relación $k^2$ entre áreas, porque tanto la base como la altura se multiplican por $k$. Si los lados correspondientes de dos figuras están en la relación $\dfrac32$, sus áreas están en la relación $\dfrac94$. Los perímetros están todavía en la relación $\dfrac32$.
:::

:::esempio{titolo="Segmento que une dos puntos medios"}
En un triángulo $ABC$, sean $M$ y $N$ los puntos medios de $AB$ y $AC$. Los triángulos $AMN$ y $ABC$ comparten el ángulo en $A$, y $AM=\dfrac12 AB$ y $AN=\dfrac12 AC$. Los triángulos son por tanto similares por el criterio de lado-ángulo-lado. Se deduce que $MN$ es paralelo a $BC$ y la mitad de largo. El área de $AMN$ es una cuarta parte del área de $ABC$.
:::

## Coordenadas, distancias y rectas

:::definizione{#rette-e-distanze titolo="Distancia entre dos puntos"}
Para $A=(x_A,y_A)$ y $B=(x_B,y_B)$, las diferencias en las coordenadas dan los componentes del desplazamiento de $A$ a $B$. La distancia $d(A,B)$ es la hipotenusa del triángulo rectángulo cuyos catetos miden $|x_B-x_A|$ y $|y_B-y_A|$. Por tanto
$$
d(A,B)=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}.
$$
Las coordenadas de punto medio son los promedios de las coordenadas $x$ y $y$ respectivas, porque cada coordenada cambia a la mitad del desplazamiento correspondiente.
:::

:::osservazione
La misma idea que para un punto medio se aplica a cualquier fracción del segmento. Para $0\leq t\leq 1$, el punto que es $t$ veces la longitud de $AB$ lejos de $A$ en la dirección de $B$ tiene coordenadas
$$
P=\bigl(x_A+t(x_B-x_A),\, y_A+t(y_B-y_A)\bigr).
$$
Por ejemplo, entre $A=(1,1)$ y $B=(9,5)$, tomar $t=\dfrac14$ da $P=(3,2)$. La distancia desde $A$ es un cuarto de $AB$ y la distancia desde $B$ es tres cuartos, por lo que la relación de las dos distancias es $\dfrac13$.
:::

:::definizione{titolo="Pendiente y ecuación de una recta"}
Si $x_A\neq x_B$, la **pendiente** de la recta a través de $A$ y $B$ es
$$
m=\frac{y_B-y_A}{x_B-x_A}.
$$
La coordenada $y$ cambia en $m$ por cada aumento de unidad en la coordenada $x$. La recta con pendiente $m$ a $A$ está dada por $y-y_A=m(x-x_A)$. Si las coordenadas $x$ coinciden y los puntos son distintos, la recta es vertical y tiene la ecuación $x=x_A$. Una recta escrita como $y=mx+q$ se encuentra con el eje vertical en $(0,q)$.
:::

:::esempio{titolo="Uso de la pendiente y de un punto conocido"}
La recta a través de $A=(-1,4)$ y $B=(3,2)$ tiene pendiente
$$
m=\frac{2-4}{3-(-1)}=-\frac12.
$$
De $y-4=-\dfrac12(x+1)$ el resultado es $y=-\dfrac12x+\dfrac72$. Para encontrar el punto con $x$ coordenadas $5$, sustitúyalo por $x=5$ en la fórmula. Esto da $y=1$, por lo que el punto es $(5,1)$.
:::

:::osservazione
Dos rectas distintas con pendientes iguales son paralelas. Dos rectas no verticales son perpendiculares si y solo si el producto de sus pendientes es $-1$. Sus vectores de dirección $(1,m_1)$ y $(1,m_2)$ tienen el producto $1+m_1m_2$ de puntos, y la perpendicularidad es equivalente a que el producto sea cero. Una recta vertical es perpendicular a una recta horizontal. Por ejemplo, una recta perpendicular a $y=-\dfrac12x+\dfrac72$ tiene una pendiente $2$.
:::

:::esempio{titolo="Cálculo de una intersección"}
Para encontrar el punto compartido por $y=2x+1$ y $y=-x+7$, igualar sus $y$ coordenadas en la misma $x$ coordenadas. La ecuación $2x+1=-x+7$ da $x=2$. La sustitución en cualquiera de las rectas da $y=5$. El punto $(2,5)$ se encuentra en ambas rectas porque satisface ambas ecuaciones.

::grafico{f="2*x+1;7-x" xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=8 punti="2,5,pieno,P" titolo="El punto $P=(2,5)$ es la única intersección porque las pendientes son distintas."}

:::

## Parábolas y circunferencias

:::definizione{#parabole-e-circonferenze titolo="Parábola de eje vertical"}
Vamos $a\neq 0$. En la forma $y=a(x-h)^2+k$, la parábola tiene un vértice $(h,k)$ y un eje de simetría $x=h$. El vértice es el punto mínimo si $a>0$ y el punto máximo si $a<0$, porque $(x-h)^2\geq 0$. Para poner $y=ax^2+bx+c$ en esta forma, complete el cuadrado. La coordenada $x$ del vértice es $h=-\dfrac{b}{2a}$ y su coordenada $y$ es $k=ah^2+bh+c$.
:::

:::esempio{titolo="Intersecciones y tangencia"}
La intersección de $y=x^2-2x+3$ con $y=2x-1$ requiere $x^2-2x+3=2x-1$. Mover todos los términos a la izquierda da $(x-2)^2=0$. La única raíz es una doble raíz, por lo que la recta no vertical es tangente a $(2,3)$. En general, para una recta no vertical, el número de intersecciones se determina por el discriminante de la ecuación cuadrática resultante. Una recta vertical $x=c$ se encuentra con la parábola en un punto para cualquier $c$. Este recuento por sí solo no implica tangencia.

::grafico{f="x^2-2*x+3;2*x-1" xmin=-0.5 xmax=4.5 ymin=-1 ymax=8 punti="2,3,pieno" titolo="La diferencia entre las dos coordenadas $y$ es $(x-2)^2$. La recta corta la parábola en un solo punto y es tangente a ella en $(2,3)$."}

:::

:::definizione{titolo="Circunferencia de centro y radio conocidos"}
Los puntos situados a distancia $r>0$ de $C=(h,k)$ forman la circunferencia de ecuación
$$
(x-h)^2+(y-k)^2=r^2.
$$
Si la ecuación se expande, el centro y el radio pueden recuperarse completando el cuadrado en $x$ y $y$. Por ejemplo, $x^2+y^2-4x+2y-4=0$ da $(x-2)^2+(y+1)^2=9$, por lo que el centro es $(2,-1)$ y el radio es $3$.
:::

:::osservazione
Una recta a distancia $d$ del centro de una circunferencia es secante si $d<r$, tangente si $d=r$ y exterior si $d>r$. Sea $H$ el pie de la perpendicular desde el centro a la recta. Por cada punto $P$ en la recta, $CP^2=d^2+HP^2$ por el teorema de Pitágoras. Al tomar $CP=r$ se obtiene $HP^2=r^2-d^2$, de donde se deducen los tres casos. Para la circunferencia $(x-2)^2+(y+1)^2=9$, la recta $x=5$ está a $3$ unidades del centro y es tangente en $(5,-1)$.
:::

## Trigonometría y triángulos rectángulos

:::definizione{#trigonometria titolo="Ángulos y circunferencia unidad"}
Un ángulo de un radián abarca un arco de longitud $1$ en la circunferencia unidad. Una revolución completa mide $2\pi$ radianes, por lo que $180^\circ$ corresponde a $\pi$ radianes. Las coordenadas del punto de la circunferencia unidad asociado al ángulo $\theta$ son $(\cos\theta,\sin\theta)$. Esto da $\sin^2\theta+\cos^2\theta=1$. Cuando $\cos\theta\neq 0$, la tangente se define como $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$.
:::

:::osservazione
El seno y el coseno tienen un intervalo $[-1,1]$ y un periodo $2\pi$. El seno es impar y el coseno es par. Por ejemplo, $\cos(-\theta)=\cos\theta$ porque la reflexión a través del eje horizontal deja la coordenada $x$ sin cambios. El tangente tiene un período $\pi$ y no está definido en $\theta=\dfrac{\pi}{2}+k\pi$ para $k\in\mathbb Z$, dado que el coseno es cero allí. Hay asíntotas verticales en estas entradas excluidas.

::grafico{f="sin(x);cos(x)" xmin=-3.4 xmax=6.6 ymin=-1.3 ymax=1.3 punti="0,0,pieno;0,1,pieno;1.5708,1,pieno;3.1416,-1,pieno" titolo="En $0$, el seno vale $0$ y el coseno vale $1$. El seno alcanza $1$ en $\dfrac{\pi}{2}$ y el coseno vale $-1$ en $\pi$."}

::grafico{f="tan(x)" xmin=-3.4 xmax=3.4 ymin=-3.2 ymax=3.2 asintoti="x=-1.5708;x=1.5708" punti="0,0,pieno" titolo="En la ventana representada, la tangente tiene asíntotas verticales en $\pm\dfrac{\pi}{2}$."}

:::

:::definizione{titolo="Funciones trigonométricas inversas"}
Para invertir seno, coseno y tangente, elija un intervalo en el que cada función sea uno a uno. El dominio de $\arcsin$ es $[-1,1]$, y su salida es un ángulo en $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$. El dominio de $\arccos$ es el mismo, y su salida es un ángulo en $[0,\pi]$. El dominio de $\arctan$ es $\mathbb R$, y su salida es un ángulo en $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$. Por ejemplo, $\arcsin\left(\dfrac12\right)=\dfrac{\pi}{6}$ porque este es el único ángulo en ese intervalo donde el seno es igual a $\dfrac12$.
:::

:::osservazione
::grafico{f="asin(x);acos(x);atan(x)" xmin=-2.8 xmax=2.8 ymin=-1.9 ymax=3.4 punti="-1,-1.5708,pieno;-1,3.1416,pieno;0,0,pieno;0,1.5708,pieno;1,0,pieno;1,1.5708,pieno" titolo="El arcoseno y el arcocoseno están definidos para $-1\leq x\leq 1$. La arcotangente está definida en toda la recta real."}
:::

:::osservazione
En un triángulo rectángulo isósceles, los catetos son iguales y la hipotenusa es $\sqrt2$ veces más larga que cualquiera de los catetos. Esto da seno y coseno en $45^\circ$. Al dividir un triángulo equilátero de lado $2$ por su altura se obtiene un triángulo rectángulo de catetos $1$ y $\sqrt3$ e hipotenusa $2$. Las relaciones laterales dan los valores para $30^\circ$ y $60^\circ$.

| $\theta$ | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
| --- | --- | --- | --- |
| $30^\circ=\dfrac{\pi}{6}$ | $\dfrac12$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt3}{3}$ |
| $45^\circ=\dfrac{\pi}{4}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt2}{2}$ | $1$ |
| $60^\circ=\dfrac{\pi}{3}$ | $\dfrac{\sqrt3}{2}$ | $\dfrac12$ | $\sqrt3$ |
:::

:::esempio{titolo="Cálculo de longitudes a partir de un ángulo agudo"}
En un triángulo rectángulo, una escalera $10\,\mathrm{m}$ larga forma un ángulo de $60^\circ$ con el suelo horizontal. La altura alcanzada es el lado opuesto al ángulo. Como el seno es la relación del lado opuesto a la hipotenusa, la altura es $10\sin60^\circ=5\sqrt3\,\mathrm{m}$. La distancia horizontal a la pared es el lado adyacente e igual a $10\cos60^\circ=5\,\mathrm{m}$. La relación $5^2+(5\sqrt3)^2=10^2$ comprueba estos valores usando el teorema de Pitágoras.
:::

:::osservazione
Para un ángulo agudo en un triángulo rectángulo, la tangente es la relación del lado opuesto al lado adyacente. Si una rampa se eleva $3\,\mathrm{m}$ sobre una distancia horizontal de $4\,\mathrm{m}$, su ángulo de inclinación es $\arctan\left(\dfrac34\right)$. Si se conoce el coseno de un ángulo agudo, la identidad pitagórica da el seno tomando la raíz cuadrada positiva. Por ejemplo, con $\cos\theta=\dfrac45$ y $0<\theta<\dfrac{\pi}{2}$, el resultado es $\sin\theta=\sqrt{1-\dfrac{16}{25}}=\dfrac35$ y, por tanto, $\tan\theta=\dfrac34$.
:::

:::osservazione
De las fórmulas de adición $\sin(u+v)=\sin u\cos v+\cos u\sin v$ y $\cos(u+v)=\cos u\cos v-\sin u\sin v$ se obtienen las fórmulas del ángulo doble haciendo $u=v=\theta$. Para el coseno, la identidad pitagórica da formas equivalentes, por lo que
$$
\begin{aligned}
\sin(2\theta)&=2\sin\theta\cos\theta,\\
\cos(2\theta)&=\cos^2\theta-\sin^2\theta\\
&=1-2\sin^2\theta=2\cos^2\theta-1.
\end{aligned}
$$
Por ejemplo, si $\cos\theta=\dfrac13$, entonces $\cos(2\theta)=2\cdot\dfrac19-1=-\dfrac79$. La forma que contiene solo el coseno es suficiente cuando se da $\cos\theta$.
:::

:::osservazione
Para $A\neq 0$ y $b\neq 0$, la función $y=A\cos(bx)+c$ tiene el periodo positivo más pequeño $\dfrac{2\pi}{|b|}$, porque durante ese intervalo el argumento cambia en una vuelta completa en cualquier dirección. La misma regla se aplica al seno. El coeficiente $A$ controla la amplitud, y $c$ desplaza el gráfico verticalmente. Por ejemplo, la función $y=2\sin(4x)+1$ se repite cada $\dfrac{\pi}{2}$.
:::
