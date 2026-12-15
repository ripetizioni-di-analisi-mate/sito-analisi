---
titolo: "Circunferencia, rectas y tangentes"
sommario: "Del centro y el radio a la ecuación, con métodos para hallar intersecciones, tangentes, cuerdas y puntos comunes a dos circunferencias."
---

## Centro, radio y ecuación

:::definizione{#centro titolo="Lugar geométrico de los puntos situados a una distancia fija"}
La **circunferencia** de centro $C(h,k)$ y radio $r>0$ es el conjunto de puntos $P(x,y)$ que cumplen $CP=r$. Las letras $h$ y $k$ representan las coordenadas fijas del centro, mientras que $x$ e $y$ varían al cambiar $P$. La distancia $CP$ es la hipotenusa del triángulo rectángulo cuyos catetos son las proyecciones horizontal y vertical, de longitudes $|x-h|$ y $|y-k|$. Por el teorema de Pitágoras,
$$
CP^2=(x-h)^2+(y-k)^2.
$$
Como $CP$ y $r$ son no negativos, la igualdad de las distancias equivale a la igualdad de sus cuadrados. Así se obtiene la ecuación
$$
(x-h)^2+(y-k)^2=r^2 .
$$
Esta forma de la ecuación permite describir el lugar geométrico si se conocen el centro y una sola distancia.
:::

:::esempio{titolo="Del centro y el radio a la ecuación"}
Para $C(1,-2)$ y $r=3$, la diferencia de ordenadas es $y-(-2)=y+2$. Por tanto, la ecuación es $(x-1)^2+(y+2)^2=9$. En la recta horizontal $y=-2$, el segundo cuadrado es cero, por lo que las abscisas de los extremos del diámetro horizontal son $1-3=-2$ y $1+3=4$. Análogamente, en $x=1$ se obtienen las ordenadas $-5$ y $1$. Estos cuatro puntos permiten dibujar la curva con la misma escala en ambos ejes.

::grafico{curve="1+3*cos(t),-2+3*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-6 ymax=3 uguale=1 punti="1,-2,pieno,C;-2,-2;4,-2;1,-5;1,1" segmenti="-2,-2,4,-2;1,-5,1,1" legenda="(x-1)^2+(y+2)^2=9" titolo="Los diámetros horizontal y vertical se obtienen fijando una de las coordenadas del centro."}

:::

:::attenzione
En la ecuación $(x-1)^2+(y+2)^2=9$, la ordenada del centro es $-2$. En efecto, $y=-2$ anula $y+2$. El número $9$ es el cuadrado del radio, por lo que el radio es $3$.
:::

:::osservazione{titolo="Cómo interpretar la traslación y la simetría a partir del centro"}
Al trasladar la curva según el vector $(u,v)$, el centro pasa a ser $(h+u,k+v)$. En efecto, las diferencias entre las coordenadas de un punto y las del centro se mantienen porque ambos experimentan el mismo desplazamiento. La reflexión respecto a un eje cartesiano también conserva la distancia al centro. Si se toma como referencia el eje $y$, solo cambia el signo de la abscisa. Por tanto, en la circunferencia $(x-2)^2+(y-1)^2=4$, el centro $(2,1)$ se transforma en $(-2,1)$ y la ecuación de la circunferencia reflejada es $(x+2)^2+(y-1)^2=4$. El punto $(2,3)$ se refleja en $(-2,3)$, que sigue estando dos unidades por encima del nuevo centro.

::grafico{curve="2+2*cos(t),1+2*sin(t),0,6.283185307;-2+2*cos(t),1+2*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-3 ymax=5 uguale=1 punti="2,1,pieno,C;-2,1,pieno,C';2,3,pieno,P;-2,3,pieno,P'" segmenti="-2,3,2,3;-2,1,2,1" legenda="(x-2)^2+(y-1)^2=4;(x+2)^2+(y-1)^2=4" titolo="En la reflexión respecto al eje $y$ se mantienen las ordenadas y se conserva el radio."}

:::

## Forma general y casos degenerados

::::teorema{#generale titolo="Completar cuadrados"}
Sean $D,E,F$ números reales en la ecuación $x^2+y^2+Dx+Ey+F=0$. Definimos
$$
q=\frac{D^2+E^2}{4}-F .
$$
Si $q>0$, la ecuación representa la circunferencia de centro $C\left(-\dfrac D2,-\dfrac E2\right)$ y radio $r=\sqrt q$. Si $q=0$, el lugar geométrico se reduce al punto $C$, también llamado circunferencia degenerada. Si $q<0$, el lugar geométrico real es vacío. Por tanto, el signo de $q$ permite determinar si existe una circunferencia de radio positivo.

:::dimostrazione
Para obtener un cuadrado con término lineal $Dx$, se eleva al cuadrado el binomio $x+\dfrac D2$. En el desarrollo aparece el término constante $\dfrac{D^2}{4}$, que también hay que restar para conservar el polinomio inicial. El mismo cálculo sirve para $y^2+Ey$. Al pasar las constantes a la derecha se obtiene
$$
\begin{aligned}
x^2+Dx+y^2+Ey&=-F,\\[4pt]
\left(x+\frac D2\right)^2+\left(y+\frac E2\right)^2
&=\frac{D^2}{4}+\frac{E^2}{4}-F.
\end{aligned}
$$
El primer miembro es la suma de dos cuadrados. Puede ser positivo o nulo. En el segundo caso, ambos cuadrados deben anularse, por lo que el único punto es $C$. Si el segundo miembro es positivo, se aplica la definición de circunferencia.
:::
::::

:::esempio{titolo="Hallar el centro y el radio a la vez completando cuadrados"}
Para $x^2+y^2-2x+4y-4=0$ se agrupan por separado los términos en $x$ y en $y$. Se suma $1$ para completar el cuadrado en $x$ y $4$ para completar el cuadrado en $y$.
$$
\begin{aligned}
x^2-2x+y^2+4y&=4,\\
(x^2-2x+1)+(y^2+4y+4)&=4+1+4,\\
(x-1)^2+(y+2)^2&=9 .
\end{aligned}
$$
El centro es $C(1,-2)$ y el radio es $3$. En la familia $x^2+y^2-2x+4y+m=0$, el centro es el mismo y se cumple $q=5-m$. Para $m<5$ hay una circunferencia, para $m=5$ solo queda el centro y para $m>5$ el lugar geométrico es vacío.
:::

:::osservazione
Para reconocer la forma general, los coeficientes de $x^2$ y de $y^2$ deben ser iguales y distintos de cero, y el coeficiente de $xy$ debe ser cero. Por ejemplo, en $2x^2+2y^2-8x+6=0$ se divide todo entre $2$ antes de identificar $D=-4$ y $F=3$. En este caso, $q=1$ y el centro es $(2,0)$. Incluso después de dividir, sigue siendo necesario comprobar el signo de $q$.
:::

:::esempio{titolo="El término constante en una familia de circunferencias"}
Consideremos $x^2+y^2-4x-2y+F=0$. Al completar los dos cuadrados se suman $4$ y $1$, de modo que se obtiene
$$
(x-2)^2+(y-1)^2=5-F .
$$
El centro $(2,1)$ permanece fijo. Para $F=-4$, el radio es $3$ y para $F=4$, el radio es $1$. Cuando $F$ aumenta de $-4$ a $5$, el cuadrado del radio disminuye de $9$ a $0$. La circunferencia mayor encierra en su interior a la menor porque todos los puntos de la segunda están a una distancia $1<3$ del centro común. Para el valor $F=5$, ambos cuadrados deben valer cero y solo queda el punto $C$.

::grafico{curve="2+3*cos(t),1+3*sin(t),0,6.283185307;2+cos(t),1+sin(t),0,6.283185307" xmin=-3 xmax=7 ymin=-3 ymax=5 uguale=1 punti="2,1,pieno,C;3,1;5,1" segmenti="2,1,5,1" legenda="F=-4;F=4" titolo="Las curvas son concéntricas. Para $F=5$ solo queda el centro $C$."}

:::

## Puntos de la circunferencia, interiores y exteriores

:::teorema{#punti titolo="Comparación de los cuadrados de las distancias"}
Dada una circunferencia de radio $r>0$ y centro $C$, un punto $P$ está en la circunferencia si $CP^2=r^2$, es interior si $CP^2<r^2$ y es exterior si $CP^2>r^2$. Se comparan los cuadrados para evitar calcular una raíz. El **disco cerrado** comprende los puntos que cumplen $CP^2\leq r^2$.
:::

:::esempio{titolo="Tres posiciones respecto a un mismo centro"}
Para la circunferencia $x^2+y^2=25$, comparamos $25$ con los cuadrados de las distancias al origen de $P(3,4)$, $Q(1,1)$ y $R(5,3)$.
$$
\begin{aligned}
CP^2 &= 3^2+4^2=25,\\
CQ^2 &= 1^2+1^2=2,\\
CR^2 &= 5^2+3^2=34 .
\end{aligned}
$$
$P$ está en la circunferencia, $Q$ está en el interior y $R$ en el exterior. El punto $R$ tiene la misma abscisa que el punto $(5,0)$ de la circunferencia. Su ordenada distinta de cero aumenta la distancia al centro, por lo que queda fuera del círculo.

::grafico{curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;3,4,pieno,P;1,1,pieno,Q;5,3,pieno,R" segmenti="0,0,3,4" legenda="x^2+y^2=25" titolo="$P$ está en la circunferencia, $Q$ es interior y $R$ es exterior."}

:::

:::teorema{#distanza-curva titolo="Distancia de un punto a la circunferencia"}
Para un punto $P$ del plano, la distancia a la circunferencia de centro $C$ y radio $r$ es el mínimo de las distancias $PQ$ al variar $Q$ sobre la curva. Denotamos por $\rho=CP$ la distancia al centro. Al aplicar la desigualdad triangular en ambos sentidos se obtiene
$$
PQ\geq CP-CQ=\rho-r,\qquad
PQ\geq CQ-CP=r-\rho .
$$
Por tanto, $PQ\geq |\rho-r|$. Si $P\neq C$, en la semirrecta que parte de $C$ y pasa por $P$ hay un punto de la circunferencia a una distancia $|\rho-r|$ de $P$. Así se alcanza el mínimo
$$
d(P,\text{circunferencia})=|\rho-r| .
$$
Cuando $P=C$, todos los puntos de la curva están a una distancia $r$ y la fórmula da el mismo resultado. El valor mínimo es cero exactamente en los puntos de la circunferencia.
:::

:::esempio{titolo="Un punto cercano al borde de una pista"}
El borde de una pista se representa mediante $x^2+y^2=100$, con las coordenadas expresadas en metros. Para $P(3,4)$, la distancia al centro es $5$. El punto más cercano del borde se halla prolongando el radio que pasa por $P$ hasta una distancia $10$ del centro. Las coordenadas se duplican y dan $Q(6,8)$. La distancia de $P$ a $Q$ es $\sqrt{3^2+4^2}=5$, es decir, $10-5$. Como $P$ es interior, su distancia al círculo entendido como región es, en cambio, cero.
:::

## Cómo determinar la circunferencia

:::teorema{#diametro titolo="Extremos del diámetro"}
Si $A$ y $B$ son los extremos distintos de un diámetro, el centro $C$ es su punto medio y el radio es $r=\dfrac{AB}{2}$. Todo diámetro pasa por el centro, que está a la misma distancia de ambos extremos. Por tanto, conocer un diámetro determina una única circunferencia.
:::

:::esempio{titolo="Un diámetro oblicuo"}
Para $A(-1,2)$ y $B(5,6)$, el punto medio y el cuadrado del radio son
$$
\begin{aligned}
C&=\left(\frac{-1+5}{2},\frac{2+6}{2}\right)=(2,4),\\[5pt]
r^2&=\frac{(5-(-1))^2+(6-2)^2}{4}=\frac{36+16}{4}=13.
\end{aligned}
$$
Dividir el cuadrado de la longitud entre $4$ equivale a tomar la mitad de la longitud $AB$ antes de elevarla al cuadrado. La ecuación es $(x-2)^2+(y-4)^2=13$. Para comprobar si $A$ pertenece a la circunferencia, se sustituyen sus coordenadas y se obtiene $(-3)^2+(-2)^2=13$.
:::

:::teorema{#tre-punti titolo="Circunferencia que pasa por tres puntos"}
Tres puntos no alineados determinan una única circunferencia. El centro equidista de los dos puntos $A,B$, por lo que pertenece a la mediatriz del segmento $AB$. Lo mismo ocurre con el segmento $AC$. Como $AB$ y $AC$ tienen direcciones distintas, las dos mediatrices se cortan en un punto. Este punto está a la misma distancia de los tres puntos, por lo que es el centro buscado. Otra posibilidad es sustituir los tres pares de coordenadas en la forma general y obtener $D,E,F$ resolviendo un sistema lineal.
:::

:::esempio{titolo="Tres puntos dados con una cuerda horizontal"}
Para $A(0,0)$ y $B(4,0)$, la mediatriz de $AB$ es $x=2$. Por tanto, dado el tercer punto $Q(2,4)$, el centro tiene la forma $C(2,k)$ y debe cumplir $CA^2=CQ^2$.
$$
\begin{aligned}
2^2+k^2&=(k-4)^2,\\
4+k^2&=k^2-8k+16,\\
k&=\frac{3}{2}.
\end{aligned}
$$
Como $r=CQ=4-\dfrac32=\dfrac52$, la ecuación es $(x-2)^2+\left(y-\dfrac32\right)^2=\dfrac{25}{4}$. El punto medio de $AB$ tiene ordenada $0$, mientras que el centro tiene ordenada $\dfrac32$. La cuerda $AB$ no es un diámetro.
:::

:::esempio{titolo="El centro como intersección de dos mediatrices"}
Sean $A(0,0)$, $B(4,0)$ y $Q(0,2)$. Para que se cumpla $CA=CB$, la abscisa del centro debe valer $2$. Para que se cumpla $CA=CQ$, la ordenada debe valer $1$. Se obtiene $C(2,1)$ y $r^2=2^2+1^2=5$. Los cuadrados de las otras dos distancias son
$$
\begin{aligned}
CB^2&=(4-2)^2+(0-1)^2=5,\\
CQ^2&=(0-2)^2+(2-1)^2=5 .
\end{aligned}
$$
La ecuación es, por tanto, $(x-2)^2+(y-1)^2=5$. En este caso, el triángulo $ABQ$ tiene un ángulo recto en $A$. El centro está en el segmento $BQ$ y $BQ$ es un diámetro. Además de obtener la ecuación, conocer tres puntos permite determinar qué pares de puntos son diametralmente opuestos.

::grafico{curve="2+sqrt(5)*cos(t),1+sqrt(5)*sin(t),0,6.283185307" xmin=-1 xmax=5 ymin=-2 ymax=4 uguale=1 punti="0,0,pieno,A;4,0,pieno,B;0,2,pieno,Q;2,1,pieno,C" segmenti="2,-1,2,3;-0.5,1,4.5,1" linee="0,0 4,0 0,2 0,0" legenda="(x-2)^2+(y-1)^2=5" titolo="La mediatriz de $AB$ determina la abscisa del centro y la de $AQ$, su ordenada."}

:::

## Intersecciones con una recta

:::teorema{#intersezioni titolo="Sustitución y discriminante"}
Sea una circunferencia de radio positivo. Para hallar los puntos comunes con una recta $y=mx+q$, se sustituye $y$ por $mx+q$ en la ecuación de la circunferencia. El coeficiente de $x^2$ es $1+m^2>0$, por lo que la ecuación resultante es de segundo grado. Si el discriminante es positivo, hay dos soluciones reales y la recta es **secante**. Si el discriminante es cero, hay un único punto y la recta es **tangente**. Si el discriminante es negativo, la recta es **exterior**. En el caso de una recta vertical $x=t$, se sustituye $x$ por el valor dado y se resuelve una ecuación en $y$.
:::

:::esempio{titolo="De las raíces a las coordenadas"}
Hallemos la intersección de $x^2+y^2=25$ con $y=x+1$. Al sustituir y simplificar se obtiene
$$
\begin{aligned}
x^2+(x+1)^2&=25,\\
x^2+x-12&=0,\\
(x+4)(x-3)&=0.
\end{aligned}
$$
Las abscisas son $-4$ y $3$. Para hallar las ordenadas se usa la ecuación de la recta, que asigna un único valor a cada abscisa. Así se obtienen $A(-4,-3)$ y $B(3,4)$. Como comprobación, para $B$ se tiene $3^2+4^2=25$ y $4=3+1$.

::grafico{f="x+1" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=7 uguale=1 punti="-4,-3,pieno,A;3,4,pieno,B" legenda="y=x+1;x^2+y^2=25" titolo="Las raíces de la ecuación en $x$ dan las abscisas de $A$ y $B$."}

:::

:::esempio{titolo="Comparación de tres rectas verticales"}
Para $(x-1)^2+(y+2)^2=9$ y $x=t$ se obtiene $(y+2)^2=9-(t-1)^2$. Con $t=1$, el segundo miembro vale $9$, por lo que $y=-5$ o $y=1$. Con $t=4$ vale $0$, así que la única ordenada es $-2$. Con $t=5$ vale $-7$, por lo que ningún punto real pertenece a ambas curvas.
:::

::::teorema{#distanza-retta titolo="Proyección sobre la normal a la recta"}
Para una recta $\ell\colon ax+by+c=0$ con $(a,b)\ne(0,0)$, un vector normal es $(a,b)$. La distancia de $C(h,k)$ a la recta es
$$
d(C,\ell)=\frac{|ah+bk+c|}{\sqrt{a^2+b^2}} .
$$
El numerador se calcula sustituyendo las coordenadas del centro. El denominador corrige la escala de los coeficientes. Por eso, al multiplicar la ecuación de la misma recta por un número distinto de cero se obtiene la misma distancia.

:::dimostrazione
El pie de la perpendicular está en la recta que pasa por $C$ y tiene dirección $(a,b)$. Por tanto, se puede escribir como $H=(h+ta,k+tb)$ para cierto $t\in\mathbb R$. Al exigir que $H$ pertenezca a $\ell$ se obtiene
$$
a(h+ta)+b(k+tb)+c=0
\quad\Longrightarrow\quad
t=-\frac{ah+bk+c}{a^2+b^2}.
$$
El vector de $C$ a $H$ es $t(a,b)$, de longitud $|t|\sqrt{a^2+b^2}$. Al sustituir $t$ se obtiene la fórmula.
:::
::::

:::esempio{titolo="Tres paralelas con distinto número de intersecciones"}
Para la circunferencia $x^2+y^2=16$, la distancia del centro a la recta $y=q$ es $|q|$. Al sustituir en la ecuación de la curva se obtiene $x^2=16-q^2$. Con $q=2$, el cuadrado vale $12$, por lo que la recta corta a la circunferencia en dos puntos. Con $q=4$ solo queda $(0,4)$. Con $q=5$ se tiene $x^2=-9$ y la recta es exterior. El criterio geométrico distingue los mismos tres casos al comparar $|q|$ con el radio $4$.

::grafico{f="2;4;5" curve="4*cos(t),4*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-5 ymax=6 uguale=1 punti="-3.464101615,2,pieno,A;3.464101615,2,pieno,B;0,4,pieno,T" legenda="y=2;y=4;y=5;x^2+y^2=16" titolo="La secante pasa por $A$ y $B$, la tangente pasa por $T$ y la última recta es exterior."}

:::

## Tangentes en un punto y tangentes de dirección dada

::::teorema{#tangenti titolo="Distancia del centro y dirección del radio"}
Sean $C(h,k)$ el centro y $r>0$ el radio. La recta $\ell\colon ax+by+c=0$, con $(a,b)\neq(0,0)$, es tangente si y solo si la distancia $d(C,\ell)$ es igual a $r$. Si el punto de tangencia es $P_0(x_0,y_0)$, el vector $\overrightarrow{CP_0}$ es perpendicular a la recta, por lo que la ecuación de la tangente es
$$
(x_0-h)(x-h)+(y_0-k)(y-k)=r^2 .
$$

:::dimostrazione
Sea $H$ el pie de la perpendicular trazada desde $C$ a $\ell$. Para todo punto $P$ de la recta se cumple $CP^2=CH^2+HP^2$. Si $CH=r$, la única forma de obtener $CP=r$ es exigir que $HP=0$, de modo que el punto común es $H$. Si $CH<r$, los dos puntos de la recta situados a una distancia $\sqrt{r^2-CH^2}$ de $H$ pertenecen a la circunferencia. Si $CH>r$, ningún punto satisface la igualdad. En el caso de la tangente, $P_0=H$, por lo que la ecuación se obtiene exigiendo que el producto escalar de $\overrightarrow{CP_0}$ y $\overrightarrow{P_0P}$ sea cero. Al trasladar los términos constantes se usa $(x_0-h)^2+(y_0-k)^2=r^2$.
:::
::::

:::esempio{titolo="Tangente en un punto dado"}
En la circunferencia $x^2+y^2=25$, el punto $P_0(3,4)$ pertenece a la curva porque $3^2+4^2=25$. El radio tiene componentes $(3,4)$, por lo que la tangente que pasa por $P_0$ satisface
$$
3(x-3)+4(y-4)=0 \quad\Longleftrightarrow\quad 3x+4y=25 .
$$
La distancia del centro a la recta es $\dfrac{25}{\sqrt{3^2+4^2}}=5$, tal como se pedía. El método también incluye la tangente vertical en $(5,0)$, ya que en ese caso la ecuación se reduce a $5(x-5)=0$.

::grafico{f="(25-3*x)/4" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-6 ymax=7 uguale=1 punti="0,0,pieno,C;3,4,pieno,P" segmenti="0,0,3,4" legenda="3x+4y=25;x^2+y^2=25" titolo="El radio $CP$ es perpendicular a la tangente en el punto $P$."}

:::

:::esempio{titolo="Dos tangentes paralelas"}
Para hallar las tangentes a $(x-1)^2+(y+2)^2=9$ paralelas a $4x+3y=0$, se busca el valor de $q$ en $4x+3y=q$. El numerador de la distancia desde $C(1,-2)$ es $|4-6-q|=|q+2|$ y el denominador es $5$. Como el radio es $3$, se deduce que
$$
\frac{|q+2|}{5}=3 \quad\Longleftrightarrow\quad q=-2\pm15 .
$$
Por tanto, las dos tangentes son $4x+3y=13$ y $4x+3y=-17$. El valor medio de las dos constantes es $-2$, es decir, la constante de la paralela que pasa por el centro.
:::

:::esempio{titolo="Tangentes que pasan por un punto exterior"}
Sean la circunferencia $x^2+y^2=9$ y el punto exterior $T(5,0)$. Si $P_0(x_0,y_0)$ es un punto de contacto, la tangente en $P_0$ se escribe $x_0x+y_0y=9$. Se exige que pase por $T$, de donde se obtiene $5x_0=9$. La condición de que $P_0$ pertenezca a la circunferencia permite hallar las dos ordenadas.
$$
\begin{aligned}
x_0&=\frac95,\\
y_0^2&=9-\left(\frac95\right)^2=\frac{144}{25},\\[4pt]
y_0&=\pm\frac{12}{5}.
\end{aligned}
$$
De las coordenadas de los puntos de contacto se deducen las dos tangentes $9x+12y=45$ y $9x-12y=45$. Son simétricas respecto al eje $x$. En cada uno de los dos triángulos rectángulos $CTP_0$, la hipotenusa $CT$ mide $5$ y el radio $CP_0$ mide $3$. Por tanto, la longitud del segmento que va de $T$ a cada punto de tangencia es $\sqrt{5^2-3^2}=4$.
:::

:::osservazione{titolo="Número de tangentes trazadas desde un punto"}
Si $T$ es el punto por el que deben pasar las tangentes, en el sistema de referencia con origen en $C$, los puntos de contacto $P_0$ cumplen a la vez $CP_0=r$ y $\overrightarrow{CP_0}\cdot\overrightarrow{CT}=r^2$. Al alinear el eje horizontal con $CT$ y tomar $d=CT>0$, la segunda ecuación se reduce a $dx_0=r^2$. La vertical $x_0=\dfrac{r^2}{d}$ corta a la circunferencia en dos puntos si $d>r$, en uno si $d=r$ y en ninguno si $0<d<r$. Por $C$ no pasa ninguna tangente porque toda recta que pasa por el centro determina un diámetro.

::grafico{f="(45-9*x)/12;(9*x-45)/12" curve="3*cos(t),3*sin(t),0,6.283185307" xmin=-4 xmax=6 ymin=-5 ymax=5 uguale=1 punti="0,0,pieno,C;5,0,pieno,T;1.8,2.4,pieno,P;1.8,-2.4,pieno,Q" segmenti="0,0,1.8,2.4;0,0,1.8,-2.4;1.8,-2.4,1.8,2.4" legenda="9x+12y=45;9x-12y=45;x^2+y^2=9" titolo="Los puntos de contacto $P$ y $Q$ tienen la misma abscisa $\dfrac95$ y son simétricos respecto a la recta $CT$."}

:::

## Cuerdas y distancias al centro

:::teorema{#corde titolo="Del triángulo rectángulo a la longitud"}
Sea $AB$ una cuerda, es decir, un segmento que une dos puntos distintos de una misma circunferencia. La perpendicular a la recta $AB$ trazada desde el centro corta a la cuerda en su punto medio $H$. En efecto, si la cuerda no es un diámetro, los triángulos rectángulos $CHA$ y $CHB$ tienen hipotenusas de la misma longitud $r$ y el cateto $CH$ en común, por lo que $HA=HB$. Si es un diámetro, el centro es su punto medio. Tomando $d=CH<r$, por el teorema de Pitágoras se obtiene
$$
AB=2\,HA=2\sqrt{r^2-d^2} .
$$
Si se conoce la longitud $L$ de la cuerda, de la misma relación se deduce $d=\sqrt{r^2-\left(\dfrac L2\right)^2}$. El caso $d=0$ da el diámetro, la cuerda de mayor longitud.
:::

:::esempio{titolo="De la cuerda a la ordenada de una recta"}
Una recta horizontal corta a una circunferencia de centro $(0,0)$ y radio $5$ y determina una cuerda de longitud $8$. La mitad de la cuerda mide $4$, por lo que $d^2=25-16=9$. La distancia del origen a la recta $y=q$ es $|q|$, de donde se obtiene $q=3$ o $q=-3$. Se obtienen dos cuerdas congruentes, simétricas respecto al eje $x$.

::grafico{f="3;-3" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;0,3,pieno,H;4,3,pieno,B;-4,3,pieno,A;-4,-3;4,-3" segmenti="0,0,0,3;0,0,4,3" legenda="y=3;y=-3;x^2+y^2=25" titolo="El triángulo $CHB$ tiene hipotenusa $5$ y catetos $3$ y $4$."}

:::

::::teorema{#corde-e-distanza titolo="Comparar dos cuerdas sin calcular su longitud"}
Sean $L_1,L_2$ las longitudes de dos cuerdas de una misma circunferencia y $d_1,d_2$ las respectivas distancias de las rectas al centro. Si $d_1<d_2$, entonces $L_1>L_2$. Si $d_1=d_2$, las cuerdas son congruentes. El criterio se aplica a cuerdas de cualquier dirección.

:::dimostrazione
Para cada cuerda, el cuadrado de la semicuerda más el cuadrado de la distancia es $r^2$. Si $d_1<d_2$, entonces $d_1^2<d_2^2$ porque las distancias son no negativas. Al restar de $r^2$ se obtiene
$$
\left(\frac{L_1}{2}\right)^2=r^2-d_1^2
>
r^2-d_2^2=\left(\frac{L_2}{2}\right)^2 .
$$
Las semicuerdas tienen longitud positiva, por lo que el orden de sus cuadrados coincide con el de sus longitudes. Para $d_1=d_2$, en cambio, el cálculo da una igualdad.
:::
::::

:::esempio{titolo="Comparar una cuerda oblicua y otra horizontal"}
En la circunferencia $x^2+y^2=25$, consideremos $y=3$ y $3x+4y=20$. Las dos distancias al origen son $3$ y $\dfrac{20}{5}=4$. Por tanto, la primera cuerda es más larga. En efecto, los catetos situados sobre las dos rectas miden $\sqrt{25-9}=4$ y $\sqrt{25-16}=3$, por lo que las cuerdas miden $8$ y $6$.

::grafico{f="3;(20-3*x)/4" curve="5*cos(t),5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="0,0,pieno,C;0,3,pieno,H₁;2.4,3.2,pieno,H₂" segmenti="0,0,0,3;0,0,2.4,3.2" legenda="y=3;3x+4y=20;x^2+y^2=25" titolo="La recta más cercana a $C$ determina la cuerda más larga, aunque las direcciones sean distintas."}

:::

## Posiciones relativas y eje radical

:::teorema{#asse-radicale titolo="Resta de las ecuaciones"}
Sean dos circunferencias con centros distintos, dadas en forma general. Al restar las ecuaciones miembro a miembro, se eliminan los términos $x^2$ e $y^2$. Queda la ecuación de una recta llamada **eje radical**. Todos los puntos comunes pertenecen a esta recta. Recíprocamente, todo punto que pertenece al eje radical y a una de las dos circunferencias pertenece también a la otra porque en ese punto los dos polinomios tienen el mismo valor. Por tanto, para calcular los puntos comunes basta con hallar la intersección de una de las circunferencias con la recta.
:::

:::esempio{titolo="Dos intersecciones en la misma vertical"}
Para $x^2+y^2=25$ y $(x-6)^2+y^2=25$, la resta de las ecuaciones generales da $-12x+36=0$, por lo que $x=3$. En la primera ecuación se tiene $y^2=25-3^2=16$, de donde se obtienen los puntos comunes $(3,-4)$ y $(3,4)$. El eje está a medio camino entre los centros porque los radios son iguales. Si los radios fuesen distintos, al restar aparecería también la diferencia de sus cuadrados.
:::

:::osservazione{titolo="Dirección del eje radical"}
Escribimos las ecuaciones de las circunferencias con los cuadrados centrados en $C_1(h_1,k_1)$ y $C_2(h_2,k_2)$. Al restar, los coeficientes de los términos en $x$ e $y$ pasan a ser $2(h_2-h_1)$ y $2(k_2-k_1)$, salvo un posible cambio de signo común. Estos coeficientes forman un vector paralelo a la dirección que va de $C_1$ a $C_2$. Por tanto, el eje radical es perpendicular a la recta de los centros. Si se mantienen fijos los centros y cambia un solo radio, cambia el término constante y el eje se desplaza sin girar. Si los radios son iguales, el eje también es la mediatriz del segmento que une los centros, ya que la igualdad de los dos polinomios equivale a $PC_1^2=PC_2^2$.
:::

:::osservazione{titolo="Clasificación a partir de los radios"}
Si los centros son distintos, sea $d>0$ la distancia entre ellos y sean $r_1,r_2>0$ los radios. Cuando existe un punto común, los tres segmentos de longitudes $d,r_1,r_2$ forman un triángulo cuyos vértices pueden estar alineados.

- Si $|r_1-r_2|<d<r_1+r_2$, el triángulo no es degenerado y el tercer vértice puede estar a uno u otro lado de la recta de los centros. Por tanto, hay dos puntos comunes.
- Si $d=r_1+r_2$, el punto de tangencia está entre los centros. Si $d=|r_1-r_2|$, una circunferencia está dentro de la otra y la tangencia es interior.
- Si $d>r_1+r_2$ o $d<|r_1-r_2|$, el triángulo no puede cerrarse y las curvas son disjuntas.

Si los centros coinciden, los radios iguales dan dos curvas coincidentes y los radios distintos dan dos curvas disjuntas. En estos casos, al restar las ecuaciones se obtiene una constante, por lo que no se determina ninguna recta.
:::

:::esempio{titolo="Del radio de una circunferencia al número de puntos comunes"}
Fijamos $x^2+y^2=16$ y el centro $D(6,0)$ de la segunda circunferencia. Para un radio $s>0$, la diferencia de las ecuaciones da
$$
-12x+36=s^2-16
\quad\Longrightarrow\quad
x=\frac{52-s^2}{12}.
$$
Para $s=2$, el eje radical es $x=4$ y pasa por un único punto $(4,0)$ de la primera circunferencia. La distancia entre los centros es igual a la suma de los radios y la tangencia es exterior. Para $s=4$, el eje pasa a ser $x=3$. Se obtienen las dos ordenadas $\pm\sqrt{16-9}=\pm\sqrt7$. Para $s=10$, el eje pasa a ser $x=-4$ y la segunda circunferencia encierra a la primera y la toca en $(-4,0)$. Por tanto, en los dos casos de tangencia los puntos de contacto están a lados opuestos del primer centro.

::grafico{curve="4*cos(t),4*sin(t),0,6.283185307;6+2*cos(t),2*sin(t),0,6.283185307;6+4*cos(t),4*sin(t),0,6.283185307" xmin=-5 xmax=11 ymin=-5 ymax=5 uguale=1 punti="0,0,pieno,C;6,0,pieno,D;4,0,pieno,T;3,2.645751311,pieno,A;3,-2.645751311,pieno,B" legenda="x^2+y^2=16;(x-6)^2+y^2=4;(x-6)^2+y^2=16" titolo="Con $s=2$ hay un único punto de contacto en $T$. Con $s=4$, las intersecciones son $A$ y $B$."}

:::
