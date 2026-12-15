---
titolo: "Análisis complejo. Funciones holomorfas y logaritmo"
sommario: "Derivada compleja, ecuaciones de Cauchy-Riemann, funciones armónicas, exponencial, logaritmo y aplicaciones conformes."
---

## Funciones y límites en el plano complejo

:::definizione{#dominio-complesso titolo="Función de variable compleja"}
Una función $f:\Omega\subseteq\mathbb C\to\mathbb C$ se escribe en la forma $f(z)=u(x,y)+iv(x,y)$, con $z=x+iy$. Las funciones $u,v$ son las componentes real e imaginaria. Sea $z_0$ un punto de acumulación de $\Omega$. La función tiene límite $L$ en $z_0$ si para todo $\varepsilon>0$ existe $\delta>0$ tal que $|f(z)-L|<\varepsilon$ para todos los puntos $z$ del dominio que satisfacen $0<|z-z_0|<\delta$. El módulo expresa la distancia en el plano, por lo que un mismo entorno debe servir para cualquier dirección de aproximación. Como $|a+ib|^2=a^2+b^2$, esta condición equivale a la convergencia de las dos componentes reales.

Para $f(z)=z^2$ se tiene $u=x^2-y^2$, $v=2xy$. El dominio es $\mathbb C$ y la función es continua porque sus componentes son polinomios.
:::

:::esempio{titolo="Un límite que depende del camino"}
Consideremos $f(z)=\dfrac{\overline z}{z}$ para $z\ne0$. Si $z=re^{i\theta}$, se obtiene $f(z)=e^{-2i\theta}$. En el semieje real positivo, el cociente vale $1$. En el semieje imaginario positivo, el argumento de $z$ vale $\dfrac{\pi}{2}$, por lo que el cociente vale $-1$. Ambos caminos llegan al origen y dan valores distintos, de modo que el límite no existe. A lo largo de cada semirrecta que parte del origen existe el límite y el módulo de $f$ vale siempre uno. Para decidir si existe el límite en el plano también hay que comparar los argumentos, que indican la posición del valor en la circunferencia unidad.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.5 xmax=3 ymin=-1.4 ymax=3 vettori="2.4,0,0.5,0;0,2.4,0,0.5" punti="0,0,vuoto" etichette="1.6,-0.45,f = 1;0.65,1.8,f = −1" titolo="Dos direcciones de aproximación al origen en las que el cociente entre el conjugado de un número complejo y el propio número toma valores distintos"}
:::

:::osservazione
Para demostrar que un límite existe es insuficiente comparar un número finito de caminos. Se puede acotar superiormente el módulo de la diferencia por una cantidad que tienda a cero y dependa solo de la distancia. Por ejemplo, si $g(z)=\dfrac{x^2y}{x^2+y^2}$ para $z\ne0$, entonces $|g(z)|\le |y|\le |z|$, porque el cociente entre $x^2$ y $x^2+y^2$ es a lo sumo uno. La estimación es válida para cualquier forma de aproximación y el límite es cero.
:::

:::esempio{titolo="Extensión continua de un cociente"}
Consideremos $f(z)=\dfrac{z^3-1}{z-1}$ para $z\ne1$. La factorización del numerador da $f(z)=z^2+z+1$ en el dominio, por lo que el límite en $1$ es $3$. También se puede obtener directamente una cota. En efecto, $f(z)-3=(z-1)(z+2)$ y en el disco de centro $1$ y radio uno se tiene $|z+2|\le |z-1|+3<4$. Por tanto, $|f(z)-3|<4|z-1|$ y se puede tomar $\delta=\min\left(1,\dfrac{\varepsilon}{4}\right)$. El valor $f(1)=3$ es el único que hace continua la función, pues la continuidad exige que el valor en el punto coincida con el límite.
:::

:::attenzione
Incluso después de comprobar el límite a lo largo de *todas* las rectas puede quedar abierta la cuestión de su existencia. Sea $F(x+iy)=\dfrac{x^2y}{x^4+y^2}$ fuera del origen. En la recta vertical la función vale cero. A lo largo de $y=mx$, con $m\ne0$, se obtiene $\dfrac{mx}{x^2+m^2}$, que tiende a cero. Para $m=0$, el numerador es nulo. En cambio, a lo largo de la parábola $y=x^2$, el cociente vale $\dfrac12$ para todo $x\ne0$. Al elegir esta parábola, los dos términos del denominador tienen la misma magnitud porque $y^2=x^4$. Por tanto, el límite en el plano no existe.
:::

## Derivada compleja y holomorfía

:::definizione{#derivata-complessa titolo="Derivada y función holomorfa"}
Si $\Omega$ es un abierto y $z_0\in\Omega$, la **derivada compleja** es
$$
f'(z_0)=\lim_{h\to0,\ h\in\mathbb C}\frac{f(z_0+h)-f(z_0)}h.
$$
El cociente debe tener el mismo límite para incrementos reales, imaginarios y de cualquier otra dirección. La función es **holomorfa** en $\Omega$ si es derivable en todos sus puntos. Es entera si es holomorfa en $\mathbb C$. Para $z^2$, el cociente es $2z_0+h$, por lo que $f'(z_0)=2z_0$. La suma y el producto se derivan con las reglas habituales en los puntos en que ambas funciones son derivables. Para el cociente se requiere además que el denominador sea distinto de cero. Para la composición se exige que la función interior sea derivable en el punto y la exterior lo sea en el punto imagen.
:::

:::attenzione
Para $f(z)=\overline z$, el cociente es $\dfrac{\overline h}h$. Vale $1$ para los incrementos reales y $-1$ para los imaginarios puros. Por tanto, la conjugación, aunque continua, no es derivable en ningún punto.
:::

:::osservazione
Cuando existe la derivada, para todo incremento pequeño se puede escribir $f(z_0+h)-f(z_0)=f'(z_0)h+o(|h|)$. La parte lineal consiste, por tanto, en multiplicar por un mismo número complejo, cualquiera que sea la dirección de $h$. Para $f(z)=z^2$ en el punto $z_0=1+i$, el factor es $2+2i$. Un incremento real positivo produce, en la aproximación de primer orden, un vector dirigido hacia el noreste. Un incremento imaginario positivo produce un vector dirigido hacia el noroeste. El segundo vector se obtiene girando el primero un ángulo recto, igual que ocurre con los incrementos de partida.

::grafico{uguale=1 nomi="Re,Im" xmin=-3.5 xmax=3.5 ymin=-1.2 ymax=3.5 vettori="0,0,2,2;0,0,-2,2" etichette="2.4,2.25,Df(1);-2.4,2.5,Df(i)" titolo="La diferencial de $z^2$ en $1+i$ transforma las dos direcciones de los ejes coordenados en dos vectores ortogonales de la misma longitud"}
:::

:::osservazione
Una diferencial real es una aplicación lineal sobre los vectores del plano. Si la denotamos por $T$, entonces $T(1)$ y $T(i)$ son las imágenes de los dos vectores de la base. Cualquier incremento $h=x+iy$ se puede expresar en términos de $h$ y su conjugado, pues $x=\dfrac{h+\overline h}{2}$ y $y=\dfrac{h-\overline h}{2i}$. Se deduce que
$$
T(h)=Ah+B\overline h,\qquad
A=\frac{T(1)-iT(i)}2,\qquad
B=\frac{T(1)+iT(i)}2.
$$
El cociente entre la parte lineal del incremento y $h$ contiene el término $B\dfrac{\overline h}{h}$. En el eje real, este término vale $B$ y en el eje imaginario vale $-B$. Por tanto, cuando existe la diferencial real, la derivada compleja existe si y solo si $B=0$, en cuyo caso vale $A$. Esta caracterización permite distinguir la linealidad sobre los números reales de la multiplicación por un número complejo.
:::

:::esempio{titolo="Dilataciones distintas en los ejes"}
Para $f(x+iy)=x+2iy$, la diferencial real es la propia función. Se obtienen $T(1)=1$ y $T(i)=2i$, por lo que $A=\dfrac32$ y $B=-\dfrac12$. El cociente incremental vale $1$ en la dirección real y $2$ en la imaginaria. Por tanto, la función es diferenciable como aplicación real en todos los puntos, mientras que la derivada compleja no existe en ninguno.
:::

## Ecuaciones de Cauchy-Riemann

::::teorema{#cauchy-riemann titolo="Ecuaciones de Cauchy-Riemann"}
Si $f=u+iv$ es derivable en $z_0$, las derivadas parciales satisfacen
$$
u_x=v_y,\qquad u_y=-v_x.
$$
Recíprocamente, si $u,v$ son diferenciables como funciones reales en $z_0$ y satisfacen estas ecuaciones, $f$ es derivable y $f'(z_0)=u_x(z_0)+iv_x(z_0)$. En particular, dos componentes de clase $C^1$ que satisfacen las ecuaciones en un abierto definen una función holomorfa.

:::dimostrazione
Con incrementos reales, el cociente tiende a $u_x+iv_x$. Con incrementos imaginarios, tiende a $v_y-iu_y$. La igualdad de los dos límites da las ecuaciones. Recíprocamente, de la diferenciabilidad real y las ecuaciones se obtiene
$$
f(z_0+h)-f(z_0)=(u_x+iv_x)h+o(|h|).
$$
Al dividir por $h$, el resto tiende a cero.
:::
::::

:::esempio{titolo="Derivabilidad solo en el origen"}
Para $f(z)=|z|^2$ se tiene $u=x^2+y^2$, $v=0$. Las ecuaciones exigen que $x=y=0$. En el origen se cumple $\dfrac{|h|^2}h=\overline h\to0$. Por tanto, $f'(0)=0$, aunque $f$ no es holomorfa en ningún abierto no vacío.
:::

:::esempio{titolo="Comprobación para un cociente complejo"}
Para $f(z)=\dfrac1z$ con $z\ne0$, se toma $r^2=x^2+y^2$. Entonces $u=\dfrac{x}{r^2}$ y $v=-\dfrac{y}{r^2}$. Las componentes son de clase $C^1$ en el abierto en el que el denominador es positivo. La regla del cociente da
$$
\begin{aligned}
u_x&=\frac{y^2-x^2}{r^4}=v_y,\\
u_y&=-\frac{2xy}{r^4}=-v_x .
\end{aligned}
$$
La comprobación es válida en todo el plano salvo en el origen. Para calcular la derivada se puede usar la regla del cociente, con lo que se obtiene $f'(z)=-\dfrac1{z^2}$. En efecto, el numerador de $u_x+iv_x$ es $y^2-x^2+2ixy$, es decir, $-\overline z^2$. La misma simplificación se obtiene al reescribir $-\dfrac1{z^2}$ mediante el conjugado.
:::

:::attenzione
Si existen las derivadas parciales y se cumplen las dos igualdades en un punto, queda por comprobar la diferenciabilidad real. Definamos $f(0)=0$ y, fuera del origen, $f(z)=\dfrac{x^2y}{x^2+y^2}$. La función es nula en ambos ejes, de modo que todas las derivadas parciales de las dos componentes se anulan en cero. En cambio, para $z=t(1+i)$ con $t\ne0$ se tiene $f(z)=\dfrac t2$ y el cociente incremental es $\dfrac1{2(1+i)}$. Los cocientes a lo largo de los ejes valen cero, por lo que la derivada compleja en cero no existe. La cota $|f(z)|\le |z|$ muestra que, aun así, la función es continua en ese punto.
:::

:::esempio{titolo="Una derivada que existe en un solo punto"}
Sea $f(z)=z+\overline z^2$. Como las componentes son polinomios reales, hay diferenciabilidad real en todo el plano. En el punto $z_0$ se resta el valor de la función y se desarrolla el cuadrado del conjugado. Se obtiene
$$
\frac{f(z_0+h)-f(z_0)}h
=1+2\overline{z_0}\frac{\overline h}{h}
+\frac{\overline h^2}{h}.
$$
El último término tiene módulo $|h|$ y tiende a cero. El término intermedio da límites opuestos a lo largo de los ejes, a menos que $z_0=0$. Por tanto, la derivada existe solo en el origen y vale $1$. En ese punto, la parte lineal del incremento es precisamente $h$ porque el término que contiene el conjugado es de segundo orden. Así pues, el valor de la derivada en un único punto, aunque sea distinto de cero, no basta para concluir que la función sea holomorfa en un entorno de ese punto.
:::

## Exponencial y funciones trigonométricas

:::definizione{#esponenziale-complesso titolo="Exponencial compleja"}
La serie $e^z=\sum_{n=0}^{\infty}\dfrac{z^n}{n!}$ converge en todo $\mathbb C$ y se puede derivar término a término. Se cumple
$$
e^{x+iy}=e^x(\cos y+i\sin y),\qquad (e^z)'=e^z.
$$
Por tanto, la exponencial es una función entera, nunca se anula y tiene período $2\pi i$. Las definiciones
$$
\sin z=\frac{e^{iz}-e^{-iz}}{2i},\qquad
\cos z=\frac{e^{iz}+e^{-iz}}2
$$
dan funciones enteras con las fórmulas de derivación habituales. Para $w\ne0$, todas las soluciones de $e^z=w$ son $\log|w|+i(\theta+2k\pi)$, donde $\theta$ es un argumento de $w$ y $k\in\mathbb Z$.
:::

:::osservazione
En la recta $x=c$, el módulo de $e^{c+iy}$ se mantiene igual a $e^c$ y el ángulo central aumenta al mismo ritmo que $y$. La imagen es, por tanto, una circunferencia que se recorre en sentido antihorario, con una vuelta por cada intervalo de longitud $2\pi$. En la recta $y=c$, en cambio, el argumento permanece fijo. Al aumentar $x$, el punto imagen se aleja del origen a lo largo de la semirrecta de ángulo $c$. Estas dos imágenes explican por qué el módulo de la exponencial determina la parte real del exponente, mientras que el argumento determina la parte imaginaria salvo un múltiplo entero de una vuelta completa.

::grafico{uguale=1 nomi="Re,Im" xmin=-3 xmax=3.5 ymin=-3 ymax=3.5 curve="2*cos(t),2*sin(t),0,6.283185307179586" vettori="0,0,2.45,2.45" punti="2,0,pieno,2;0,2,pieno,2i" titolo="La imagen de la recta $\operatorname{Re}z=\log 2$ es la circunferencia de radio $2$, mientras que la imagen de la recta $\operatorname{Im}z=\dfrac{\pi}{4}$ es una semirrecta"}
:::

:::esempio{titolo="Ceros del seno complejo"}
La ecuación $\sin z=0$ equivale a $e^{iz}=e^{-iz}$ y, por tanto, a $e^{2iz}=1$. Al escribir $z=x+iy$ se tiene $|e^{2iz}|=e^{-2y}$. El módulo es uno solo si $y=0$. Queda así la ecuación real $2x=2k\pi$, de la que se obtiene $z=k\pi$ con $k\in\mathbb Z$. Se sigue el mismo procedimiento para $e^{2iz}=w$, con $w\ne0$ y $|w|\ne1$. En ese caso se determina primero $y$ a partir del módulo y después $x$ a partir del argumento.
:::

:::esempio{titolo="Un valor del coseno fuera de su recorrido real"}
Resolvamos $\cos z=2$. Al tomar $w=e^{iz}$ se tiene $w\ne0$ y la ecuación se convierte en $w+w^{-1}=4$. Al multiplicar por $w$ se obtiene $w^2-4w+1=0$. Las raíces son $2+\sqrt3$ y $2-\sqrt3$, ambas positivas y de producto igual a uno. Para $z=x+iy$, el número $e^{iz}=e^{-y}e^{ix}$ es real positivo solo si $x=2k\pi$, con $k$ entero. Del módulo se obtiene $e^{-y}=2+\sqrt3$ o bien $e^{-y}=2-\sqrt3$. Como los dos valores son recíprocos, los valores correspondientes de $y$ son opuestos. Se obtiene
$$
z=2k\pi\pm i\log(2+\sqrt3),\qquad k\in\mathbb Z.
$$
La parte imaginaria permite que el coseno tome el valor pedido. En efecto, si $a=\log(2+\sqrt3)$, la fórmula exponencial da $\cos(ia)=\dfrac{e^a+e^{-a}}2=2$.
:::

## Logaritmo y potencias complejas

:::definizione{#logaritmo titolo="Rama del logaritmo"}
Una rama holomorfa del logaritmo en un abierto $\Omega$ que no contiene el cero es una función $L$ holomorfa que satisface $e^{L(z)}=z$. La determinación principal es
$$
\operatorname{Log}z=\log|z|+i\operatorname{Arg}z,\qquad -\pi<\operatorname{Arg}z<\pi,
$$
en el dominio $\mathbb C\setminus(-\infty,0]$ y tiene derivada $\dfrac1z$. En un dominio simplemente conexo que no contenga el cero existe una rama. En cambio, en todo $\mathbb C\setminus\{0\}$ no existe una rama holomorfa global. Una vez fijada $L$, se define $z^\alpha=e^{\alpha L(z)}$, cuya derivada es $\alpha e^{(\alpha-1)L(z)}$.

La raíz cuadrada principal de $i$ es $e^{\frac{i\pi}{4}}$. Las dos soluciones de $w^2=i$ son $e^{\frac{i\pi}{4}}$ y $-e^{\frac{i\pi}{4}}$.
:::

:::attenzione
Para $z=w=e^{\frac{3\pi i}{4}}$, la suma de los logaritmos principales es $\dfrac{3\pi i}2$, mientras que el logaritmo principal del producto es $-\dfrac{\pi i}2$. La fórmula del logaritmo de un producto exige que los argumentos sean compatibles.
:::

:::osservazione
A ambos lados del corte del logaritmo principal, el argumento tiene límites distintos al acercarse a un mismo punto del semieje real negativo. Por ejemplo, cuando $z\to-2$ desde el semiplano superior, el argumento tiende a $\pi$. Desde el semiplano inferior tiende a $-\pi$. La parte real tiende en ambos casos a $\log 2$, de modo que el salto entre los dos valores límite del logaritmo es $2\pi i$. Un corte distinto da lugar a otra rama. Para la determinación con $0<\arg z<2\pi$ se excluye el semieje real no negativo.

::grafico{uguale=1 nomi="Re,Im" xmin=-4 xmax=2.5 ymin=-2.2 ymax=2.2 linee="-4,0 0,0" punti="0,0,vuoto;-2,0,vuoto" vettori="-2,1.7,-2,0.32;-2,-1.7,-2,-0.32" etichette="-1.35,1.4,Arg → π;-1.3,-1.4,Arg → −π" titolo="Las dos formas de aproximarse a $-2$ dan distintos valores límite del argumento a ambos lados del corte principal"}
:::

:::esempio{titolo="Rama principal de la raíz cuadrada"}
Para $z=re^{i\theta}$ con $-\pi<\theta<\pi$, la raíz cuadrada principal es $\sqrt r e^{\frac{i\theta}{2}}$. El argumento de la raíz está comprendido estrictamente entre $-\dfrac{\pi}{2}$ y $\dfrac{\pi}{2}$. Por tanto, su parte real es positiva. Si $w$ pertenece al semiplano derecho, entonces $w^2$ pertenece al dominio de la rama principal y la raíz cuadrada principal divide por dos el argumento de $w^2$, con lo que se recupera el de $w$. Así pues, la función cuadrado restringida al semiplano derecho y la raíz cuadrada principal son inversas entre sí.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 curve="2*cos(t),2*sin(t),-1.5707963267948966,1.5707963267948966" punti="0,2,vuoto;0,-2,vuoto;2,0,pieno" titolo="Las raíces cuadradas principales de los puntos de módulo $4$ recorren la semicircunferencia derecha de radio $2$, sin incluir sus dos extremos"}
:::

:::osservazione
Al recorrer la circunferencia unidad se entiende por qué no puede existir un logaritmo global. Si $L$ fuera una rama en todo el plano salvo el origen, entonces $\operatorname{Im}L(e^{it})-t$ sería un múltiplo entero de $2\pi$. Dependería de forma continua de $t$, por lo que sería constante en $[0,2\pi]$. Sin embargo, el punto $e^{it}$ es el mismo en los dos extremos y los valores de $\operatorname{Im}L(e^{it})$ deberían coincidir. La constancia de la diferencia exige, en cambio, que dichos valores difieran en $2\pi$.
:::

:::esempio{titolo="Una rama local en un entorno de un punto del corte"}
En el disco $|z+2|<1$ se puede construir un logaritmo incluso alrededor del punto $-2$, que queda fuera del dominio de la rama principal. En efecto, $\dfrac z{-2}$ pertenece al disco de centro $1$ y radio $\dfrac12$, contenido en el semiplano derecho. Por tanto, se define
$$
L(z)=\log 2+i\pi+\operatorname{Log}\left(\frac z{-2}\right).
$$
Como $e^{\log 2+i\pi}=-2$ y $e^{\operatorname{Log}(\dfrac z{-2})}=\dfrac z{-2}$, el producto vale $z$. Por tanto, la función $L$ es una rama holomorfa en el disco. En el punto $-2$ vale $\log 2+i\pi$. Para compararla con la rama principal se pueden elegir los puntos $-2+\dfrac i2$ y $-2-\dfrac i2$. En el primero, el argumento de $\dfrac z{-2}$ vale $-\arctan\left(\dfrac14\right)$ y el ángulo resultante ya es el principal. En el segundo vale $\arctan\left(\dfrac14\right)$, de modo que el ángulo resultante supera $\pi$. Para obtener el valor principal del logaritmo en ese punto se resta $2\pi i$. Esta comparación explica por qué la rama local puede atravesar el corte de la determinación principal.
:::

:::osservazione
Para cualquier rama holomorfa $L$ se puede derivar la identidad $e^{L(z)}=z$. Se obtiene $e^{L(z)}L'(z)=1$, de modo que $L'(z)=\dfrac1z$. En un abierto conexo, dos ramas $L_1$ y $L_2$ difieren en una constante porque la derivada de su diferencia es cero. La exponencial de esa constante vale uno, por lo que la diferencia es un múltiplo entero de $2\pi i$. Así pues, el valor de la rama en un punto determina la elección en todo el dominio conexo.

La elección de la rama tiene distintos efectos sobre las potencias. Si a la rama se le suma $2\pi i$, la potencia de exponente $\alpha$ se multiplica por $e^{2\pi i\alpha}$. Para un exponente entero, el factor es uno. Para $\alpha=\dfrac13$, las ramas $L$, $L+2\pi i$ y $L+4\pi i$ dan las tres raíces cúbicas distintas.
:::

## Funciones armónicas y sus conjugadas

::::teorema{#armoniche titolo="Conjugadas armónicas"}
Las componentes real e imaginaria de una función holomorfa son armónicas. Si $u\in C^2(\Omega)$ es armónica y $\Omega$ es un abierto simplemente conexo, existe una conjugada $v$, única salvo una constante real, tal que $u+iv$ es holomorfa.

:::dimostrazione
Si $f=u+iv$ es holomorfa, el desarrollo local en serie de Taylor garantiza que las componentes tienen derivadas segundas continuas. Al derivar las ecuaciones de Cauchy-Riemann se obtiene
$$
\begin{aligned}
u_{xx}+u_{yy}&=v_{yx}-v_{xy}=0,\\
v_{xx}+v_{yy}&=-u_{yx}+u_{xy}=0.
\end{aligned}
$$
Las derivadas mixtas coinciden por la continuidad de las derivadas segundas, de modo que ambas componentes son armónicas.

Recíprocamente, si $u$ es armónica, la forma diferencial real $\omega=-u_y\,dx+u_x\,dy$ es cerrada porque $\partial_y(-u_y)=-u_{yy}=u_{xx}=\partial_xu_x$. Sus coeficientes son de clase $C^1$ y el dominio es simplemente conexo, de modo que el teorema sobre las formas cerradas garantiza que $\omega$ tiene una primitiva $v$. Las igualdades $v_x=-u_y$ y $v_y=u_x$ satisfacen las ecuaciones de Cauchy-Riemann. Como $u$ y $v$ tienen derivadas parciales continuas, $u+iv$ es holomorfa. Dos primitivas difieren en una constante en el dominio conexo, lo que demuestra la unicidad salvo una constante.
:::
::::

:::esempio{titolo="Conjugada de la parte real de la función cuadrado"}
Para $u=x^2-y^2$, la ecuación $v_y=u_x=2x$ determina $v=2xy+C(x)$. La otra ecuación da $v_x=-u_y=2y$, por lo que $C'=0$ y $v=2xy+C$. La condición $v(0,0)=0$ fija $C=0$ y así se recupera la parte imaginaria de $z^2$.
:::

:::osservazione
La conexión simple garantiza que la integral de $-u_y\,dx+u_x\,dy$ entre dos puntos solo dependa de los extremos. Para $u(z)=\log|z|$ en el plano sin el origen se puede calcular una conjugada en cualquier disco que no contenga el cero. La existencia de una conjugada global exigiría que la integral de la forma a lo largo de una vuelta alrededor del origen fuera nula. Sin embargo, al recorrer la circunferencia unidad en sentido antihorario, la integral vale $2\pi$.
:::

:::esempio{titolo="De la componente real a un polinomio complejo"}
Sea $u(x,y)=x^3-3xy^2+2y$ en el plano. Se tiene $u_{xx}=6x$ y $u_{yy}=-6x$, de modo que $u$ es armónica. Al integrar la condición $v_y=u_x=3x^2-3y^2$ respecto de $y$ se obtiene
$$
v(x,y)=3x^2y-y^3+C(x).
$$
El término $C(x)$ puede depender de $x$ porque al integrar se mantiene fija la variable $x$. La segunda ecuación exige que $v_x=-u_y=6xy-2$. Como $v_x=6xy+C'(x)$, se deduce que $C'(x)=-2$. Con la normalización $v(0,0)=0$ se obtiene $C(x)=-2x$.

Las dos componentes así obtenidas coinciden con las de $z^3-2iz$. En efecto, el cubo aporta la parte real $x^3-3xy^2$ y la parte imaginaria $3x^2y-y^3$, mientras que $-2iz$ añade $2y$ a la primera y $-2x$ a la segunda. Por tanto, se puede calcular la derivada compleja directamente a partir de la expresión polinómica. En este caso vale $3z^2-2i$.
:::

:::esempio{titolo="Curvas de nivel de las dos componentes"}
Para $z^2=u+iv$, las curvas $u=0$ son las diagonales de ecuaciones $y=x$ y $y=-x$. Las curvas $v=0$ son los dos ejes. Las dos familias de curvas de nivel cero se cortan en el origen, donde los gradientes de ambas componentes son nulos y también se anula la derivada compleja. En cambio, en los puntos en que $f'\ne0$, de las ecuaciones de Cauchy-Riemann se deduce que los dos gradientes son perpendiculares. En esos puntos también son perpendiculares las tangentes a las curvas de nivel. Por ejemplo, en $(1,1)$, la curva $u=0$ tiene tangente de pendiente $1$ y la curva $v=2$ tiene tangente de pendiente $-1$.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=3.1 ymin=-2.7 ymax=3.1 f="x;-x" curve="t,1/t,0.35,2.9" punti="1,1,pieno,P" titolo="Las diagonales corresponden al nivel $u=0$ de la parte real de $z^2$, mientras que el arco del primer cuadrante es una rama de la curva de nivel $v=2$. En $P=(1,1)$ las dos curvas son ortogonales"}
:::

## Aplicaciones conformes

::::teorema{#conformi titolo="Conformidad local y transformaciones de Möbius"}
Si $f$ es holomorfa y $f'(z_0)\ne0$, la diferencial es la composición de una rotación de ángulo $\arg f'(z_0)$ y una dilatación de factor $|f'(z_0)|$. La función conserva localmente los ángulos orientados y es localmente invertible. Una transformación de Möbius $f(z)=\dfrac{az+b}{cz+d}$ con $ad-bc\ne0$ es conforme en todo punto en el que $cz+d\ne0$.

:::dimostrazione
La diferencial de $f$ en $z_0$ actúa por multiplicación por $\lambda=f'(z_0)$. Como $\lambda\ne0$, la forma polar $\lambda=|\lambda|e^{i\theta}$ da la dilatación y la rotación indicadas. Si dos curvas diferenciables pasan por $z_0$ con velocidades no nulas $v_1,v_2$, el ángulo orientado entre las tangentes es el argumento de $\dfrac{v_2}{v_1}$ módulo $2\pi$. Las velocidades de las curvas imagen son $\lambda v_1$ y $\lambda v_2$, de modo que el cociente que determina el ángulo es el mismo. La diferencial es invertible, por lo que el teorema de la función inversa garantiza la invertibilidad local.

En el caso de una transformación de Möbius, la regla del cociente se aplica donde el denominador es distinto de cero y da
$$
\begin{aligned}
f'(z)&=\frac{a(cz+d)-c(az+b)}{(cz+d)^2}\\
&=\frac{ad-bc}{(cz+d)^2}.
\end{aligned}
$$
Por tanto, la hipótesis $ad-bc\ne0$ garantiza que la derivada sea distinta de cero en todo el dominio.
:::
::::

:::esempio{titolo="Del semiplano superior al disco unidad"}
La aplicación $w=\dfrac{z-i}{z+i}$ lleva $i$ al origen y el punto $-i$ está excluido del dominio. El eje real es el conjunto de puntos equidistantes de $i$ y $-i$. Por eso, las imágenes de sus puntos pertenecen a la circunferencia unidad. Por encima del eje, la distancia a $i$ es menor que la distancia a $-i$, de modo que el módulo de la imagen es menor que uno. Para comprobar que se obtiene todo el disco se despeja $z$ y se encuentra $z=i\dfrac{1+w}{1-w}$. Para $|w|<1$, la parte imaginaria de esta expresión es $\dfrac{1-|w|^2}{|1-w|^2}>0$, por lo que el punto de partida pertenece al semiplano indicado.

::grafico{uguale=1 nomi="Re,Im" xmin=-2.7 xmax=3.4 ymin=-2.6 ymax=3.2 punti="0,1,pieno,i;0,-1,vuoto,−i;2,0,pieno,A;1,1.7,pieno,B" segmenti="0,1,2,0;0,-1,2,0;0,1,1,1.7;0,-1,1,1.7" titolo="El punto real $A$ equidista de $i$ y $-i$. El punto $B$ del semiplano superior está más cerca de $i$"}
:::

:::attenzione
La condición $f'(z_0)\ne0$ es necesaria para aplicar el criterio de conformidad local. En cero, $z^2$ transforma una semirrecta de ángulo $\theta$ en una semirrecta de ángulo $2\theta$. Por ejemplo, el ángulo entre el semieje real positivo y la semirrecta de argumento $\dfrac{\pi}{4}$ pasa de $\dfrac{\pi}{4}$ a $\dfrac{\pi}{2}$. Además, $z$ y $-z$ tienen la misma imagen, de modo que la función cuadrado no es inyectiva en ningún disco centrado en el origen.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.1 xmax=3.1 ymin=-1.1 ymax=3.1 vettori="0,0,2.5,0;0,0,1.75,1.75;0,0,0,2.5" etichette="1.7,2.2,π/4;0.55,2.5,π/2" titolo="En el origen, la función cuadrado deja invariante el semieje real positivo y transforma la dirección de ángulo $\dfrac{\pi}{4}$ en la dirección vertical"}
:::

::::teorema{#jacobiano-complesso titolo="Jacobiano y factor de escala local de las áreas"}
Si $f$ es holomorfa y $f'(z_0)=a+ib$, el determinante de la matriz jacobiana real de $f$ en $z_0$ es $a^2+b^2=|f'(z_0)|^2$. Si es positivo, la inversa local es holomorfa y su derivada en el punto imagen es $\dfrac{1}{f'(z_0)}$.

:::dimostrazione
Por las ecuaciones de Cauchy-Riemann, las dos columnas de la matriz de la diferencial son $(a,b)$ y $(-b,a)$. Por tanto, el determinante es $a^2+b^2$. Cuando este número es positivo, el teorema de la función inversa en el caso real garantiza la existencia de una inversa diferenciable entre dos entornos. La diferencial de la inversa es la inversa de la multiplicación por $a+ib$, por lo que consiste en multiplicar por el número complejo recíproco. La misma propiedad se cumple en un entorno más pequeño porque $f'$ es continua y se mantiene distinta de cero. Por tanto, la inversa es holomorfa en ese entorno.
:::
::::

:::esempio{titolo="Área de un cuadrado tras una rotación y una dilatación"}
Para $f(z)=iz+z$, la diferencial es la propia función. El cuadrado de vértices $0,1,1+i,i$ tiene área uno. Las imágenes de los vértices son $0,1+i,2i,-1+i$. Las diagonales del cuadrado imagen tienen longitud dos, de modo que su área es dos. Este número coincide con $|1+i|^2$. Para una función no lineal, el mismo cálculo con la diferencial describe el término principal de la variación del área cerca de un punto en el que la derivada es distinta de cero.

::grafico{uguale=1 nomi="Re,Im" xmin=-1.65 xmax=1.65 ymin=-0.65 ymax=2.45 poligoni="0,0 1,1 0,2 -1,1" linee="0,0 1,0 1,1 0,1 0,0" punti="0,0,pieno;1,1,pieno;0,2,pieno;-1,1,pieno" titolo="El cuadrado de lado uno, del que solo se dibuja el contorno, se transforma en el cuadrado coloreado de área dos"}
:::

:::esempio{titolo="La inversión transforma una recta en una circunferencia"}
Consideremos $w=\dfrac1z$ y escribamos $w=p+iq$, con $p,q$ reales. La inversa es $z=\dfrac1w$. Como la parte real de $\dfrac1w$ es $\dfrac{p}{p^2+q^2}$, la imagen de la recta $\operatorname{Re}z=2$ es el conjunto de puntos $w\ne0$ que satisfacen $p=2(p^2+q^2)$. Al completar el cuadrado se obtiene
$$
\left(p-\frac14\right)^2+q^2=\frac1{16}.
$$
La figura es una circunferencia de centro $\dfrac14$ en el eje real y radio $\dfrac14$, de la que se excluye el origen. En efecto, $w=0$ satisface la ecuación obtenida después de multiplicar por $p^2+q^2$, pero la inversa solo está definida para $w\ne0$. El punto $z=2$ pertenece a la recta y su imagen es $w=\dfrac12$, el extremo derecho de la circunferencia.

El mismo cálculo determina la imagen del semiplano $\operatorname{Re}z>2$. La desigualdad se convierte en $p>2(p^2+q^2)$, de modo que el primer miembro de la ecuación de la circunferencia es menor que $\dfrac1{16}$. El disco abierto así obtenido ya excluye el origen, que está en la frontera. Por tanto, cada punto de este disco tiene una preimagen en el semiplano indicado.
:::
