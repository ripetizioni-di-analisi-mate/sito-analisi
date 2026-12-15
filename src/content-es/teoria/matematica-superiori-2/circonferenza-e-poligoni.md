---
titolo: "Circunferencia, círculo y polígonos"
sommario: "Cuerdas, ángulos, tangentes, polígonos regulares, arcos y áreas con demostraciones y problemas inversos."
---

## Circunferencia y círculo

:::definizione{#definizione titolo="La importancia de la distancia al centro"}

Se fijan un punto $O$, el **centro**, y una longitud $r>0$, el **radio**. La **circunferencia** es la línea formada por todos los puntos $P$ cuya distancia al centro es exactamente $r$, es decir, para los que se cumple $OP=r$. El **círculo** es la parte del plano delimitada por la circunferencia, incluido el borde, de modo que está formado por los puntos para los que se cumple $OP\le r$.

Respecto de la circunferencia, un punto $P$ se encuentra en una de estas tres posiciones.

- Es **interior** si $OP<r$.
- Está **sobre la circunferencia** si $OP=r$.
- Es **exterior** si $OP>r$.

Por ejemplo, con $r=6$ cm, un punto situado a $5$ cm del centro es interior, uno a $6$ cm está sobre la circunferencia y uno a $7$ cm es exterior. El punto situado a $6$ cm pertenece tanto a la circunferencia como al círculo. En este capítulo se calculan la longitud de la circunferencia y el área del círculo.

También se llaman radios los segmentos que unen el centro con un punto de la circunferencia. Todos miden $r$. Una **cuerda** es un segmento que une dos puntos distintos de la circunferencia. Una cuerda que pasa por el centro es un **diámetro** y mide $2r$, porque el centro está entre sus dos extremos y cada mitad es un radio. Los extremos de una cuerda dividen la circunferencia en dos **arcos**, es decir, dos tramos de circunferencia. Si las dos partes son distintas, la más corta se llama arco menor y la más larga, arco mayor. Un diámetro divide la circunferencia en dos arcos iguales llamados **semicircunferencias**.

En la figura, $AB$ es un diámetro y $OP$ es un radio. El punto $Q$ es interior y el punto $S$ es exterior.

::grafico{assi=0 uguale=1 xmin=-4.1 xmax=4.5 ymin=-3.75 ymax=3.75 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 3,0;0,0 0,-3" punti="0,0;-3,0;3,0;0,-3;1,1.2;3.55,1.4" etichette="-0.28,0.36,O;-3.32,-0.25,A;3.34,-0.26,B;0,-3.43,P;1.25,1.5,Q;3.76,1.7,S" titolo="$P$ está sobre la circunferencia, $Q$ es interior y $S$ es exterior"}

:::

## Cuerdas y distancias

::::teorema{#corde titolo="La perpendicular desde el centro"}

Desde el centro $O$ se traza la perpendicular a la recta que contiene una cuerda $AB$, es decir, la recta que la corta formando un ángulo recto. El punto $H$ en el que la corta se llama **pie** de la perpendicular y la longitud $d=OH$ es la **distancia** de la cuerda al centro.

El pie $H$ es el **punto medio** de la cuerda, por lo que $AH=HB$. Si $0\le d<r$, la longitud de la cuerda es

$$
AB=2\sqrt{r^2-d^2}.
$$

En la figura, $r=5$, $d=3$ y la mitad de la cuerda, $AH$, mide $\sqrt{5^2-3^2}=\sqrt{16}=4$, por lo que $AB=8$.

:::dimostrazione

La demostración se basa en el **teorema de Pitágoras**. En un triángulo rectángulo, el lado opuesto al ángulo recto se llama hipotenusa y los otros dos lados se llaman catetos. El cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.

Si la cuerda pasa por $O$, el pie es $H=O$ y la cuerda es un diámetro, por lo que $AB=2r$. La fórmula da el mismo valor, porque con $d=0$ se obtiene $2\sqrt{r^2}=2r$.

En los demás casos, los triángulos $OHA$ y $OHB$ son rectángulos en $H$. Sus hipotenusas son los radios $OA$ y $OB$. Por el teorema de Pitágoras,

$$
\begin{aligned}
AH^2&=OA^2-OH^2=r^2-d^2,\\[6pt]
BH^2&=OB^2-OH^2=r^2-d^2.
\end{aligned}
$$

Los dos segundos miembros son iguales, por lo que $AH=BH=\sqrt{r^2-d^2}$. El punto $H$ está en la recta $AB$ y se encuentra a la misma distancia de $A$ y de $B$, de modo que es el punto medio de la cuerda. Por tanto, $AB=2AH=2\sqrt{r^2-d^2}$.

También se cumple el recíproco. Sea $H$ el punto medio de una cuerda que no pasa por $O$. En los triángulos $OHA$ y $OHB$ se cumple que $OA=OB$ (son radios) y $AH=HB$ ($H$ es el punto medio), y ambos tienen en común el lado $OH$. Dos triángulos cuyos tres lados son respectivamente congruentes, es decir, de igual longitud, son congruentes, es decir, se pueden superponer (tercer criterio de congruencia). Por tanto, los ángulos $\widehat{OHA}$ y $\widehat{OHB}$ son iguales. Estos dos ángulos forman juntos un ángulo llano, que mide $180^\circ$, por lo que cada uno mide $90^\circ$ y $OH$ es perpendicular a la cuerda.

:::

::grafico{assi=0 uguale=1 xmin=-5.7 xmax=5.7 ymin=-5.5 ymax=5.7 curve="5*cos(t),5*sin(t),0.000000000000,6.283185307180" linee="-4,3 4,3;0,0 0,3;0,0 4,3;0,2.7 0.3,2.7 0.3,3" punti="0,0;-4,3;4,3;0,3" etichette="-0.42,-0.32,O;-4.24,3.42,A;4.25,3.42,B;0,3.43,H;2.16,1.35,5;-0.38,1.44,3;2.05,3.4,4" titolo="El radio, la distancia $OH$ y la mitad de la cuerda forman un triángulo rectángulo"}

::::

:::esempio{titolo="Cómo utilizar la fórmula en sentido inverso"}

La fórmula relaciona tres longitudes, el radio, la distancia al centro y la longitud de la cuerda. Si se conocen dos de ellas, se puede hallar la tercera.

En una misma circunferencia, el radio $r$ es fijo. Por tanto, dos cuerdas de igual longitud están a la misma distancia del centro. Si la distancia $d$ aumenta, el número $r^2-d^2$ que hay bajo la raíz disminuye, por lo que la cuerda es más corta. La cuerda más larga es el diámetro, para el que $d=0$. Con $d=r$, la recta toca la circunferencia en un solo punto, por lo que los dos extremos de la cuerda coinciden y deja de existir la cuerda.

Una cuerda de $16$ cm de longitud pertenece a una circunferencia de radio $10$ cm. Se busca su distancia al centro. El triángulo rectángulo tiene como hipotenusa el radio y como cateto la mitad de la cuerda.

$$
\begin{aligned}
AH&=\frac{16}{2}=8\,\mathrm{cm},\\[6pt]
d&=\sqrt{10^2-8^2}=\sqrt{100-64}=\sqrt{36}=6\,\mathrm{cm}.
\end{aligned}
$$

:::

:::attenzione

El cateto del triángulo rectángulo es la mitad de la cuerda. Si se utilizara la cuerda completa de $16$ cm, se obtendría $10^2-16^2=100-256=-156$, un número negativo bajo la raíz que no da ninguna longitud.

:::

## Ángulos que abarcan un arco

::::teorema{#angoli titolo="Ángulo central y ángulo inscrito"}

Un **ángulo central** tiene el vértice en el centro $O$ y sus lados siguen las direcciones de dos radios. La parte del círculo comprendida entre los dos radios se llama **sector circular** y su borde curvo es un arco. La amplitud del arco es, por definición, la amplitud del ángulo central correspondiente. El arco también puede superar una semicircunferencia. En ese caso, el ángulo central supera los $180^\circ$ y se denomina **cóncavo**.

Un **ángulo inscrito** tiene el vértice $C$ en la circunferencia y sus dos lados vuelven a cortar la circunferencia en dos puntos distintos $A$ y $B$. Se dice que el ángulo **abarca** el arco entre $A$ y $B$ que no contiene a $C$ (o que intercepta ese arco).

El ángulo inscrito $\widehat{ACB}$ mide la mitad que el ángulo central que abarca el mismo arco.

$$
\widehat{ACB}=\frac{\widehat{AOB}}{2}.
$$

Por ejemplo, a un arco de $100^\circ$ le corresponde un ángulo inscrito de $\dfrac{100^\circ}{2}=50^\circ$. A la inversa, un ángulo inscrito de $20^\circ$ abarca un arco de $2\cdot20^\circ=40^\circ$. Los dos extremos de una cuerda que no sea un diámetro determinan dos arcos de distinta amplitud, por lo que una misma cuerda puede dar lugar a dos ángulos inscritos distintos.

:::dimostrazione

Se traza el diámetro que parte de $C$ y se llama $D$ a su otro extremo. Hay tres casos según la posición del diámetro $CD$ respecto del ángulo.

*En el primer caso, un lado del ángulo está sobre el diámetro* (primera figura). Se llama $A$ al extremo del otro lado. El triángulo $OCA$ es isósceles, es decir, tiene dos lados iguales, porque $OC$ y $OA$ son radios. En un triángulo isósceles, los ángulos de la base son iguales, por lo que $\widehat{CAO}=\widehat{OCA}=\widehat{ACD}$. El ángulo $\widehat{AOD}$ es un **ángulo exterior** del triángulo, es decir, el que forman un lado y la prolongación del lado contiguo. Un ángulo exterior de un triángulo es igual a la suma de los dos ángulos interiores no adyacentes a él, por lo que

$$
\widehat{AOD}=\widehat{OCA}+\widehat{CAO}=2\,\widehat{ACD}.
$$

Por tanto, el ángulo central es el doble del ángulo inscrito.

*En el segundo caso, el diámetro es interior al ángulo* (segunda figura). El diámetro $CD$ divide $\widehat{ACB}$ en los dos ángulos $\widehat{ACD}$ y $\widehat{DCB}$, y también divide el arco interceptado en dos arcos en el punto $D$. Por el primer caso, la amplitud de cada uno de los dos arcos es el doble de la del ángulo correspondiente. Al sumar se obtiene que la amplitud del arco completo es el doble de la de $\widehat{ACD}+\widehat{DCB}=\widehat{ACB}$.

*En el tercer caso, el diámetro es exterior al ángulo* (tercera figura). El ángulo $\widehat{ACB}$ es la diferencia entre $\widehat{ACD}$ y $\widehat{BCD}$, el mayor menos el menor. El arco interceptado es también la diferencia entre los dos arcos que no contienen a $C$, porque uno está contenido en el otro. Por el primer caso, cada arco mide el doble que su ángulo, de modo que la diferencia entre los arcos también es el doble de la diferencia entre los ángulos.

:::

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.6 ymax=3.65 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 3,0;-3,0 1.5,2.598076 0,0" punti="-3,0;0,0;3,0;1.5,2.598076" etichette="-3.35,-0.28,C;0,-0.39,O;3.32,-0.28,D;1.67,2.89,A" titolo="Cuando un lado está sobre el diámetro, se utiliza el ángulo exterior en $O$"}

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.8 ymax=3.6 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 1.5,2.598076; -3,0 0,-3;0,0 1.5,2.598076;0,0 0,-3" segmenti="-3,0,3,0" punti="-3,0;0,0;3,0;1.5,2.598076;0,-3" etichette="-3.36,-0.22,C;0.29,-0.28,O;3.35,-0.24,D;1.71,2.91,A;0,-3.39,B" titolo="El diámetro es interior al ángulo y divide en dos el arco interceptado"}

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.6 ymax=3.6 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 1.5,2.598076;-3,0 -1.5,2.598076;1.5,2.598076 0,0 -1.5,2.598076" segmenti="-3,0,3,0" punti="-3,0;0,0;3,0;1.5,2.598076;-1.5,2.598076" etichette="-3.34,-0.27,C;0,-0.4,O;3.3,-0.25,D;1.63,2.93,A;-1.65,2.93,B" titolo="El diámetro es exterior al ángulo y se restan dos amplitudes"}

::::

:::esempio{titolo="Una misma cuerda vista desde lados distintos"}

La cuerda $AB$ divide la circunferencia en un arco menor de $90^\circ$ y un arco mayor de $360^\circ-90^\circ=270^\circ$. En la figura, $C$ está en el arco mayor y $D$ en el menor. Cada ángulo abarca el arco que no contiene su vértice.

$$
\begin{aligned}
\widehat{ACB}&=\frac{90^\circ}{2}=45^\circ,\\[6pt]
\widehat{ADB}&=\frac{270^\circ}{2}=135^\circ.
\end{aligned}
$$

Las dos amplitudes suman $180^\circ$, porque los dos arcos juntos forman la circunferencia completa. Si el vértice se desplaza a lo largo del mismo arco, el arco interceptado sigue siendo el mismo y, por tanto, el ángulo inscrito conserva su medida.

::grafico{assi=0 uguale=1 xmin=-4.7 xmax=4.7 ymin=-4.45 ymax=4.82 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180" linee="4,0 0,4;-4,0 0,4;-4,0 4,0;4,0 2.828427,2.828427 0,4" punti="4,0;0,4;-4,0;2.828427,2.828427" etichette="4.31,-0.28,A;0,4.46,B;-4.32,-0.29,C;3.12,3.12,D" titolo="Desde $C$ y $D$ se abarcan los dos arcos distintos que determina la cuerda $AB$"}

:::

## Diámetros y cuadriláteros inscritos

:::teorema{#semicirconferenza titolo="El diámetro determina un ángulo recto"}

Si $AB$ es un diámetro y $C$ es otro punto de la circunferencia, el ángulo $\widehat{ACB}$ es **recto**. En efecto, el ángulo abarca una semicircunferencia, cuya amplitud es $180^\circ$, y por tanto mide $\dfrac{180^\circ}{2}=90^\circ$.

También se cumple el teorema recíproco. Sean $A$, $B$ y $C$ tres puntos de la circunferencia tales que $\widehat{ACB}=90^\circ$. El arco que no contiene a $C$ mide $2\cdot90^\circ=180^\circ$. Entonces los radios $OA$ y $OB$ están en la misma recta, a lados opuestos de $O$, por lo que $AB$ es un diámetro.

En ambos sentidos es necesario que los tres puntos estén en la circunferencia. Por ejemplo, la circunferencia que pasa por los tres vértices de un triángulo rectángulo tiene por diámetro la hipotenusa. Con catetos de $9$ cm y $12$ cm, la hipotenusa mide $\sqrt{9^2+12^2}=\sqrt{225}=15$ cm, por lo que el radio es de $\dfrac{15}{2}$ cm.

:::

::::teorema{#inscritti titolo="Los ángulos opuestos de un cuadrilátero inscrito"}

Un polígono está **inscrito** en una circunferencia si todos sus vértices están sobre ella. Un cuadrilátero es **convexo** si cada uno de sus ángulos interiores es menor que $180^\circ$. Dos ángulos son **suplementarios** si su suma es $180^\circ$.

Si un cuadrilátero convexo $ABCD$ está inscrito en una circunferencia, sus ángulos opuestos son suplementarios.

$$
\begin{aligned}
\widehat{A}+\widehat{C}&=180^\circ,\\[6pt]
\widehat{B}+\widehat{D}&=180^\circ.
\end{aligned}
$$

Por ejemplo, si un ángulo mide $110^\circ$, el ángulo opuesto mide $180^\circ-110^\circ=70^\circ$.

:::dimostrazione

Los ángulos $\widehat{ABC}$ y $\widehat{ADC}$ son ángulos inscritos que abarcan los dos arcos de extremos $A$ y $C$. El ángulo en $B$ abarca el arco que pasa por $D$ y el ángulo en $D$, el que pasa por $B$. Los dos arcos juntos forman la circunferencia, por lo que sus amplitudes suman $360^\circ$. Cada ángulo mide la mitad que su arco, de modo que la suma de los dos ángulos es $\dfrac{360^\circ}{2}=180^\circ$. Si se utiliza la cuerda $BD$ en lugar de $AC$, el mismo razonamiento se aplica a los ángulos en $A$ y en $C$.

:::

::grafico{assi=0 uguale=1 xmin=-4.65 xmax=4.65 ymin=-4.7 ymax=4.7 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180" linee="4.000000,0.000000 2.000000,3.464102 -3.064178,2.571150 -1.368081,-3.758770 4.000000,0.000000" segmenti="4.000000,0.000000,-3.064178,2.571150" punti="4.000000,0.000000;2.000000,3.464102;-3.064178,2.571150;-1.368081,-3.758770" etichette="4.29,-0.25,A;2.32,3.71,B;-3.37,2.81,C;-1.52,-4.13,D" titolo="Los ángulos en $B$ y $D$ abarcan los dos arcos de la cuerda $AC$"}

::::

:::esempio{titolo="Cómo comprobar si los datos pueden corresponder a un cuadrilátero inscrito"}

En un cuadrilátero se tiene $\widehat{ABC}=112^\circ$ y $\widehat{ADC}=71^\circ$. Los dos ángulos son opuestos y su suma es $112^\circ+71^\circ=183^\circ$, distinta de $180^\circ$. La propiedad de los ángulos opuestos se cumple en *todo* cuadrilátero inscrito, por lo que los cuatro vértices no pueden estar todos sobre la misma circunferencia.

En un rectángulo, los cuatro ángulos son rectos y los ángulos opuestos suman $90^\circ+90^\circ=180^\circ$. También se puede hallar el centro de la circunferencia que pasa por los cuatro vértices. Las dos diagonales de un rectángulo tienen la misma longitud y se cortan en su punto medio común $M$. Por tanto, la distancia de $M$ a cada vértice es la mitad de la diagonal y ese punto es el centro buscado.

:::

## Tangentes y punto de contacto

::::teorema{#tangenti titolo="Distancia de la recta y perpendicularidad"}

Una recta es **tangente** a la circunferencia si tiene con ella *exactamente un* punto en común, llamado punto de contacto o de tangencia. Se representa por $H$ el pie de la perpendicular trazada desde el centro a la recta. El número de puntos en común depende de la distancia $OH$ de la recta al centro.

- Si $OH<r$, la recta corta la circunferencia en dos puntos (recta **secante**).
- Si $OH=r$, la recta tiene un solo punto en común, $H$, y es tangente.
- Si $OH>r$, la recta no tiene puntos en común con la circunferencia (recta **exterior**).

En la recta tangente, el punto de contacto $T$ es el pie $H$, por lo que el radio $OT$ es **perpendicular** a la tangente.

Por ejemplo, con $r=4$ cm, las rectas cuyas distancias al centro son $2$ cm, $4$ cm y $6$ cm tienen, respectivamente, $2$, $1$ y $0$ puntos en común con la circunferencia.

:::dimostrazione

Sea $Q$ un punto de la recta. Cuando los tres puntos son distintos, el triángulo $OHQ$ es rectángulo en $H$. Por el teorema de Pitágoras, $OQ^2=OH^2+HQ^2$. Esta igualdad también se cumple si un cateto mide cero, pues entonces las otras dos longitudes coinciden. El punto $Q$ está en la circunferencia cuando $OQ=r$, es decir, cuando

$$
HQ^2=r^2-OH^2.
$$

- Si $OH<r$, el segundo miembro es positivo y hay dos puntos $Q$, uno a cada lado de $H$, a una distancia de $\sqrt{r^2-OH^2}$.
- Si $OH=r$, el segundo miembro es cero, por lo que $HQ=0$ y el único punto es $Q=H$.
- Si $OH>r$, el segundo miembro es negativo. Un cuadrado nunca es negativo, de modo que no hay ningún punto en común.

El razonamiento también es válido para una recta que pasa por el centro, para la que $OH=0$.

:::

::grafico{assi=0 uguale=1 xmin=-4.5 xmax=4.5 ymin=-3.6 ymax=5.03 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-4.1,1 4.1,1;-4.1,3 4.1,3;-4.1,4.22 4.1,4.22;0,2.76 0.24,2.76 0.24,3" segmenti="0,0,0,4.22" punti="0,0;-2.828427,1;2.828427,1;0,3" etichette="-0.34,-0.36,O;-3.88,1.32,s;-3.88,3.35,t;-3.88,4.55,e;0,3.37,T" titolo="$s$ tiene dos intersecciones, $t$ es tangente y $e$ es exterior"}

::::

:::esempio{titolo="Las dos tangentes desde un mismo punto"}

El número de tangentes que pasan por un punto $P$ depende de la posición de $P$.

- Por un punto exterior $P$ pasan dos tangentes.
- Por un punto de la circunferencia pasa una sola tangente, la perpendicular al radio en ese punto.
- Por un punto interior no pasa ninguna tangente.

Para un punto exterior $P$, los puntos de contacto $S$ y $T$ se obtienen como intersecciones de la circunferencia dada con la circunferencia de diámetro $OP$. En cada punto común, el ángulo que abarca el diámetro $OP$ es recto, por lo que el radio es perpendicular a la recta que une ese punto con $P$. Los dos puntos son simétricos respecto de la recta $OP$.

Los triángulos $OSP$ y $OTP$ son rectángulos en $S$ y en $T$. Tienen la misma hipotenusa $OP$ y los catetos $OS$ y $OT$ son iguales al radio. Por el teorema de Pitágoras, los dos **segmentos tangentes** son iguales.

$$
PS=PT=\sqrt{OP^2-r^2}.
$$

Con $OP=5$ y $r=3$, cada segmento tangente mide $\sqrt{25-9}=\sqrt{16}=4$. La distancia $OP$ va del centro al punto exterior y es la hipotenusa, porque está frente al ángulo recto.

A partir del segmento tangente también se puede hallar el radio. Si $PT=12$ cm y $OP=13$ cm, se tiene

$$
OT^2=OP^2-PT^2=13^2-12^2=169-144=25,
$$

por lo que $r=5$ cm. Las dos rectas perpendiculares son $OT$ y $PT$, que se cortan en el punto de contacto $T$. La recta $OP$ pasa por el centro y es distinta de ambas tangentes.

::grafico{assi=0 uguale=1 xmin=-3.6 xmax=5.8 ymin=-3.5 ymax=3.65 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="0,0 1.8,2.4 5,0 1.8,-2.4 0,0" segmenti="0,0,5,0" punti="0,0;5,0;1.8,2.4;1.8,-2.4" etichette="-0.34,-0.33,O;5.3,-0.32,P;1.96,2.73,T;1.93,-2.83,S" titolo="Los dos puntos de tangencia son simétricos respecto de la recta $OP$"}

:::

## Polígonos regulares y apotema

::::teorema{#poligoni titolo="Ángulos, radios y área de un polígono regular"}

Un polígono es **regular** si tiene *todos* los lados congruentes y *todos* los ángulos interiores congruentes. Deben cumplirse las dos condiciones a la vez. Un rombo con un ángulo de $75^\circ$ tiene los cuatro lados iguales, pero sus ángulos miden $75^\circ$ y $105^\circ$, por lo que no es regular. Aquí se consideran polígonos regulares convexos de $n\ge3$ lados.

Todo polígono regular tiene un centro $O$ con las siguientes propiedades.

- Los vértices están sobre una circunferencia de centro $O$, la **circunferencia circunscrita**. Su radio $R$ es el segmento que une el centro con un vértice.
- Los lados son tangentes a una circunferencia de centro $O$, la **circunferencia inscrita**.
- La **apotema** $a$ es el segmento perpendicular trazado desde el centro hasta un lado, es decir, la distancia del centro a un lado. Su longitud es igual a la del radio de la circunferencia inscrita.

Los ángulos y el área se calculan a partir del número de lados $n$, del **perímetro** $p$ (la suma de las longitudes de los lados) y de la apotema.

$$
\begin{aligned}
\text{ángulo central entre dos vértices consecutivos}&=\frac{360^\circ}{n},\\[6pt]
\text{ángulo interior}&=180^\circ-\frac{360^\circ}{n},\\[6pt]
\text{área}&=\frac{p\,a}{2}.
\end{aligned}
$$

El **ángulo exterior** en un vértice es el ángulo que, sumado al ángulo interior, da $180^\circ$. En un polígono regular mide $180^\circ$ menos el ángulo interior, es decir, $\dfrac{360^\circ}{n}$. Por tanto, los $n$ ángulos exteriores suman $n\cdot\dfrac{360^\circ}{n}=360^\circ$. En efecto, al recorrer el contorno, en cada vértice se gira el ángulo exterior y al final se ha dado una vuelta completa. Por ejemplo, si el ángulo interior mide $156^\circ$, el ángulo exterior mide $180^\circ-156^\circ=24^\circ$ y el número de lados es $\dfrac{360^\circ}{24^\circ}=15$.

La suma de los ángulos interiores de un polígono convexo de $n$ lados es $(n-2)\cdot180^\circ$, porque las diagonales que parten de un vértice lo dividen en $n-2$ triángulos. Para $n=9$ se obtiene $7\cdot180^\circ=1260^\circ$ y cada ángulo del polígono regular mide $\dfrac{1260^\circ}{9}=140^\circ$.

:::dimostrazione

Una **rotación** de centro $O$ es el movimiento que hace girar cada punto del plano alrededor de $O$ un mismo ángulo. Una rotación conserva las distancias.

Se considera el movimiento directo que lleva un lado del polígono al lado siguiente, manteniendo el sentido del recorrido. Todos los lados tienen la misma longitud y en cada vértice se gira el mismo ángulo. Por tanto, el mismo movimiento lleva cada lado al siguiente y el polígono sobre sí mismo. Este movimiento cambia la dirección de los lados, por lo que es una rotación con un centro al que se llama $O$.

El centro $O$ permanece fijo en la rotación, que lleva cada vértice al siguiente. Por tanto, $O$ está a la misma distancia de todos los vértices y a la misma distancia de todos los lados. Por eso los vértices están sobre una circunferencia de centro $O$ y los lados son tangentes a otra circunferencia de centro $O$.

Al unir $O$ con los vértices se obtienen $n$ triángulos isósceles iguales. Sus ángulos en $O$ dividen el ángulo completo, que mide $360^\circ$, en $n$ partes iguales, por lo que cada uno mide $\dfrac{360^\circ}{n}$. Cada triángulo tiene dos ángulos iguales en la base que suman $180^\circ-\dfrac{360^\circ}{n}$. En cada vértice del polígono se juntan dos ángulos de la base, uno de cada uno de los dos triángulos contiguos. Su suma es igual a la de los dos ángulos de la base de un solo triángulo, por lo que el ángulo interior mide $180^\circ-\dfrac{360^\circ}{n}$.

Cada triángulo tiene como base un lado $\ell$ y como altura la apotema $a$, por lo que su área es $\dfrac{\ell\,a}{2}$. Al sumar las $n$ áreas, las bases suman el perímetro, de modo que el área del polígono es $\dfrac{p\,a}{2}$.

:::

::grafico{assi=0 uguale=1 xmin=-4.6 xmax=4.65 ymin=-4.55 ymax=4.65 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180;3.464101615*cos(t),3.464101615*sin(t),0.000000000000,6.283185307180" linee="4.000000,0.000000 2.000000,3.464102 -2.000000,3.464102 -4.000000,0.000000 -2.000000,-3.464102 2.000000,-3.464102 4.000000,0.000000;0,0 4,0;0,0 2,3.464102;0,0 3,1.732051" punti="0,0;4,0;2,3.464102;3,1.732051" etichette="-0.27,-0.35,O;4.32,-0.24,A;2.17,3.79,B;3.22,1.98,H;1.76,-0.31,R;1.33,1.03,a" titolo="$OA$ es un radio de la circunferencia circunscrita y $OH$ es la apotema"}

::::

:::esempio{titolo="Hexágono y octógono"}

En un hexágono regular, el ángulo central mide $\dfrac{360^\circ}{6}=60^\circ$. Por tanto, los ángulos de la base de cada triángulo isósceles central suman $180^\circ-60^\circ=120^\circ$, es decir, miden $60^\circ$ cada uno. El triángulo tiene tres ángulos de $60^\circ$ y es equilátero, de modo que el lado del hexágono mide lo mismo que el radio de la circunferencia circunscrita.

Con un lado de $8$ cm, el perímetro es de $6\cdot8=48$ cm. La apotema es un cateto del triángulo rectángulo que tiene como hipotenusa el radio de $8$ cm y como otro cateto la mitad del lado, $4$ cm.

$$
a=\sqrt{8^2-4^2}=\sqrt{48}=4\sqrt3\,\mathrm{cm}.
$$

En un octógono regular, el ángulo central mide $\dfrac{360^\circ}{8}=45^\circ$ y el interior, $180^\circ-45^\circ=135^\circ$. El ángulo exterior mide $180^\circ-135^\circ=45^\circ$. El ángulo exterior y el central tienen la misma medida, pero son ángulos distintos, porque el ángulo central tiene el vértice en $O$ y el ángulo exterior lo tiene en un vértice del polígono.

:::

## Polígonos inscritos y circunscritos

:::osservazione{#circoscritti titolo="Vértices sobre la circunferencia y lados tangentes"}

Un polígono está **inscrito** en una circunferencia si todos sus vértices están sobre ella. Está **circunscrito** a una circunferencia si todos sus lados son tangentes a ella y el polígono contiene todo el círculo delimitado por esa circunferencia. En un polígono regular, la circunferencia circunscrita pasa por los vértices y la inscrita toca los lados, de modo que son dos circunferencias distintas con el mismo centro. También un cuadrilátero con lados de distintas longitudes puede estar circunscrito a una circunferencia.

En un cuadrilátero circunscrito $ABCD$, las sumas de las longitudes de los lados opuestos son iguales.

$$
AB+CD=BC+DA.
$$

La razón está en los segmentos tangentes. De cada vértice parten dos segmentos tangentes iguales que llegan hasta los puntos de contacto de los dos lados que parten de ese vértice. Se representan por $u$, $v$, $w$ y $z$ las longitudes de los segmentos que parten de $A$, $B$, $C$ y $D$, respectivamente. Cada lado está formado por un segmento de cada uno de sus dos extremos.

$$
\begin{aligned}
AB+CD&=(u+v)+(w+z)=u+v+w+z,\\[6pt]
BC+DA&=(v+w)+(z+u)=u+v+w+z.
\end{aligned}
$$

Por ejemplo, si $AB=8$, $BC=6$ y $CD=5$, entonces $DA=AB+CD-BC=8+5-6=7$.

::grafico{assi=0 uguale=1 xmin=-3.08 xmax=2.8 ymin=-2.66 ymax=3.72 curve="2*cos(t),2*sin(t),0.000000000000,6.283185307180" linee="2,-2 2,1.400415 -2.571150,3.064178 -1.678199,-2 2,-2" punti="2,-2;2,1.400415;-2.571150,3.064178;-1.678199,-2;2,0;0.684040,1.879385;-1.969616,-0.347296;0,-2" etichette="2.15,-2.36,A;2.31,1.58,B;-2.78,3.4,C;-1.8,-2.35,D" titolo="El punto de contacto divide cada lado en los segmentos que parten de los dos vértices"}

:::

## Longitudes de circunferencias y arcos

:::teorema{#lunghezze titolo="La fracción de vuelta"}

El número $\pi$ (se lee «pi») es la razón entre la longitud de una circunferencia y su diámetro, y vale aproximadamente $3{,}14$. Por tanto, la longitud de la circunferencia es

$$
C=2\pi r=\pi d,
$$

donde $d=2r$ es el diámetro. Por ejemplo, con $r=3$ cm se tiene $C=6\pi$ cm. En los resultados exactos se deja indicado $\pi$. Una rueda que gira sin deslizarse avanza en cada vuelta una distancia igual a la longitud de su circunferencia.

Un arco de ángulo central $\alpha$ representa la fracción $\dfrac{\alpha}{360^\circ}$ de la circunferencia completa. Para $0<\alpha<360^\circ$, su longitud es

$$
\ell=\dfrac{\alpha}{360^\circ}\,2\pi r.
$$

En una misma circunferencia, los arcos de igual amplitud tienen la misma longitud porque una rotación alrededor del centro lleva uno sobre el otro. Por tanto, a una determinada fracción de vuelta le corresponde la misma fracción de la longitud total. Con $\alpha=60^\circ$ y $r=6$ cm, el arco representa $\dfrac{60^\circ}{360^\circ}=\dfrac16$ de la circunferencia.

$$
\ell=\frac16\cdot2\pi\cdot6=2\pi\,\mathrm{cm}.
$$

Si se conoce el ángulo inscrito, primero se duplica su amplitud para hallar la del arco.

La relación también se utiliza para hallar el ángulo. Un arco de $5\pi$ cm pertenece a una circunferencia de radio $10$ cm cuya longitud es de $2\pi\cdot10=20\pi$ cm. La razón entre las dos longitudes, expresadas en la misma unidad, es

$$
\frac{5\pi}{20\pi}=\frac14,
$$

por lo que el ángulo central es $\dfrac14\cdot360^\circ=90^\circ$.

:::

## Áreas de círculos, sectores y coronas circulares

:::teorema{#aree titolo="Superficie y contorno del sector"}

El área del círculo de radio $r$ es $\pi r^2$. Por ejemplo, con $r=3$ cm, el área es de $9\pi$ cm$^2$. El área depende del cuadrado del radio, por lo que, si se duplica el radio, el área se multiplica por $2^2=4$, mientras que la longitud de la circunferencia se duplica.

Un sector circular de ángulo central $\alpha$ representa la fracción $\dfrac{\alpha}{360^\circ}$ del círculo. Su contorno está formado por el arco $\ell$ y los dos radios. Para $0<\alpha<360^\circ$, el área y el perímetro son

$$
\begin{aligned}
A_{\mathrm{s}}&=\dfrac{\alpha}{360^\circ}\,\pi r^2,\\[6pt]
P_{\mathrm{s}}&=\ell+2r .
\end{aligned}
$$

En la figura hay un cuarto de círculo con $r=4$ cm, es decir, con $\alpha=90^\circ$ y fracción $\dfrac14$. Se calculan la longitud del arco, el perímetro, que incluye el arco $AB$ y los dos radios, y el área.

$$
\begin{aligned}
\ell&=\frac14\cdot2\pi\cdot4=2\pi\,\mathrm{cm},\\[6pt]
P_{\mathrm{s}}&=(2\pi+8)\,\mathrm{cm},\\[6pt]
A_{\mathrm{s}}&=\frac14\cdot\pi\cdot4^2=4\pi\,\mathrm{cm^2}.
\end{aligned}
$$

Las fórmulas de la longitud del arco y del área contienen la misma fracción $\dfrac{\alpha}{360^\circ}$. De la fórmula del arco se deduce $\dfrac{\alpha}{360^\circ}=\dfrac{\ell}{2\pi r}$ y, al sustituir en la fórmula del área, se obtiene

$$
A_{\mathrm{s}}=\frac{\ell}{2\pi r}\cdot\pi r^2=\frac{r\ell}{2}.
$$

Con un arco de $9$ cm y un radio de $6$ cm, el área es de $\dfrac{6\cdot9}{2}=27$ cm$^2$, sin necesidad de calcular el ángulo.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=4.65 ymin=-0.74 ymax=4.65 curve="4*cos(t),4*sin(t),0.000000000000,1.570796326795" poligoni="0,0 4.000000,0.000000 3.984779,0.348623 3.939231,0.694593 3.863703,1.035276 3.758770,1.368081 3.625231,1.690473 3.464102,2.000000 3.276608,2.294306 3.064178,2.571150 2.828427,2.828427 2.571150,3.064178 2.294306,3.276608 2.000000,3.464102 1.690473,3.625231 1.368081,3.758770 1.035276,3.863703 0.694593,3.939231 0.348623,3.984779 0.000000,4.000000" linee="4,0 0,0 0,4" punti="0,0;4,0;0,4" etichette="-0.19,-0.37,O;4.16,-0.37,A;-0.18,4.32,B;2,-0.37,4;-0.3,2,4" titolo="El contorno del sector comprende los dos radios y el arco $AB$"}

:::

:::esempio{titolo="Una corona circular y una parte de ella"}

Dos circunferencias son **concéntricas** si tienen el mismo centro. La **corona circular** es la parte del plano comprendida entre dos circunferencias concéntricas de radios $R>r$. Su área es la diferencia entre las áreas de los dos círculos.

$$
\pi R^2-\pi r^2=\pi(R^2-r^2).
$$

El área de la parte de una corona circular comprendida entre dos radios se calcula aplicando la misma fracción de vuelta a los dos círculos. Con $R=8$ cm, $r=5$ cm y $\alpha=120^\circ$, la fracción es $\dfrac{120^\circ}{360^\circ}=\dfrac13$ y el área es

$$
\frac13\,\pi\,(64-25)=\frac13\cdot39\pi=13\pi\,\mathrm{cm^2}.
$$

El contorno de esta parte está formado por dos arcos, uno en cada circunferencia, y dos segmentos de longitud $R-r$ cada uno.

:::
