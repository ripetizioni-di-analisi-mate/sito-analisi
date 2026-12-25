---
titolo: "Resolución de ecuaciones y despeje de fórmulas"
sommario: "Resolución de ecuaciones y sistemas de ecuaciones, despeje de magnitudes en fórmulas físicas y comprobación de que los resultados satisfacen las condiciones del problema."
---

## Igualdades y operaciones que preservan la equivalencia

:::definizione{#equivalenza titolo="Ecuación y conjunto de soluciones"}
Una **ecuación** establece que dos expresiones, llamadas sus *lados*, son iguales. Las expresiones dependen de una cantidad a determinar. La letra $x$ denota lo **desconocido**. Una solución es un valor admisible de $x$ que hace que los dos lados sean iguales cuando se sustituyen en ellos. Dos ecuaciones son equivalentes en un dominio dado si tienen la misma solución establecida en ese dominio. La equivalencia nos permite reemplazar una ecuación con una que es más fácil de trabajar.
:::

::::teorema{#trasformazioni-equivalenti titolo="Operaciones reversibles en ambos miembros"}
En un dominio donde todas las expresiones están definidas, agregar la misma expresión a ambos miembros o restarla de ambos miembros produce una ecuación equivalente. Lo mismo ocurre si ambos lados se multiplican o dividen por una expresión que no sea cero en todo el dominio. La primera propiedad nos permite recopilar los términos que contienen lo desconocido en un lado. El segundo nos permite aislar los denominadores desconocidos o claros.

:::dimostrazione
Para establecer la equivalencia, aplique la operación inversa. Si $L$ y $R$ indican los dos lados y $u$ se define en el dominio, entonces $L=R$ implica $L+u=R+u$. Al restar $u$ de la segunda igualdad se recupera la primera. Si $k\ne0$ en todo el dominio, entonces $L=R$ implica $kL=kR$. Dividir por $k$ recupera la igualdad original. Para la resta y la división, el mismo razonamiento se aplica con las operaciones en orden inverso.
:::
::::

:::esempio{titolo="Dos expresiones con el mismo valor"}
Para resolver $4x+2=2x+8$, primero resta $2x$ de ambos lados. El término que contiene lo desconocido permanece a la izquierda. Luego resta $2$ de ambos lados y divide por el coeficiente restante.
$$
\begin{aligned}
4x+2&=2x+8 \\[6pt]
2x+2&=8 \\[6pt]
2x&=6 \\[6pt]
x&=3 .
\end{aligned}
$$
En $x=3$, ambos lados son iguales a $14$. En el plano cartesiano, las gráficas de los dos miembros son rectas. Su intersección tiene coordenadas horizontales $3$ y coordenadas verticales $14$, y, por tanto, la coordenada horizontal de la intersección es la solución de la ecuación.

::grafico{f="4*x+2;2*x+8" xmin=-1 xmax=4 ymin=-2 ymax=18 punti="3,14,pieno" segmenti="3,0,3,14;0,14,3,14" titolo="Ambos miembros son iguales a $14$ cuando $x=3$"}

:::

:::attenzione{titolo="Multiplicar por un factor que puede ser cero"}
$x=2$ implica $x(x-1)=2(x-1)$. La segunda ecuación también se satisface cuando $x=1$, porque ambos miembros se vuelven cero. Por tanto, la multiplicación por $x-1$ conserva la equivalencia solo en el dominio $x\ne1$.
:::

:::osservazione{titolo="Diferencia entre los dos miembros"}
Para comprobar una posible solución, calcula el **residuo** $L-R$, la diferencia entre el primer miembro y el segundo. Para la ecuación $4x+2=2x+8$, el residuo es $2x-6$. En $x=2$, es $-2$, y, por tanto, el lado izquierdo es menor que el derecho. En $x=4$, es $2$, y, por tanto, el lado izquierdo es mayor. En $x=3$, el residuo es cero. Escribir una ecuación en la forma $L-R=0$ nos permite encontrar los ceros de una sola expresión. En aplicaciones, ambos lados y su diferencia se expresan en las mismas unidades.
:::

## Ecuaciones lineales

:::definizione{#equazioni-lineari titolo="Coeficiente de la incógnita y término independiente"}
Después de expandir productos y recoger términos similares, una ecuación lineal en $x$ puede escribirse como $ax=b$. El número $a$ es el coeficiente de $x$, y $b$ es el término constante. Cuando $a\ne0$, la ecuación tiene un grado uno. El valor de $a$ determina si podemos dividir por el coeficiente.

- Si es $a\ne0$, dividir por $a$ para obtener la solución única $x=\dfrac{b}{a}$.
- Si $a=0$ y $b=0$, la igualdad se mantiene por cada $x$ en el dominio. Es una identidad en ese dominio.
- Si es $a=0$ y $b\ne0$, la igualdad es falsa para cada $x$. El conjunto de soluciones está vacío.

Estos tres casos también se aplican cuando los coeficientes dependen de un parámetro, una cantidad cuyo valor varía de un problema a otro.
:::

:::esempio{titolo="La incógnita en ambos miembros"}
Para resolver $3(2x-1)=4x+9$, expanda el producto a la izquierda. El factor $3$ multiplica tanto $2x$ como $-1$. Luego resta $4x$ de ambos lados y suma $3$ a ambos lados.
$$
\begin{aligned}
6x-3&=4x+9 \\[6pt]
2x-3&=9 \\[6pt]
2x&=12 \\[6pt]
x&=6 .
\end{aligned}
$$
El coeficiente restante es $2$, y, por tanto, la división da solo un valor. En $x=6$, el lado izquierdo es igual a $3\cdot11=33$ y el lado derecho es igual a $24+9=33$.
:::

:::esempio{titolo="Una ecuación con un parámetro"}
Consideremos $k(x+1)=3x+k$, donde $k$ es un número real fijo. Desarrollar el producto y resta $k$ de ambos lados. Luego, recoja los términos en $x$.
$$
\begin{aligned}
kx+k&=3x+k \\[6pt]
(k-3)x&=0 .
\end{aligned}
$$
Cuando $k\ne3$, el coeficiente es distinto de cero, y, por tanto, la única solución es $x=0$. Cuando $k=3$, ambos miembros de la segunda ecuación son iguales a cero para cada $x$. La fórmula $x=\dfrac{0}{k-3}$ se aplica solo en el primer caso.
:::

:::esempio{titolo="Deformación de un resorte bajo una carga inicial"}
En un modelo lineal, la fuerza medida es $F=F_0+kx$. El valor dado $F_0=5\,\mathrm{N}$ es la fuerza a deformación cero, y $k=40\,\mathrm{N/m}$ es la constante elástica. Para una fuerza medida de $25\,\mathrm{N}$, encontrar la deformación $x$. Restar la fuerza inicial primero da la parte proporcional a $x$.
$$
\begin{aligned}
kx&=F-F_0=20\,\mathrm{N} \\[6pt]
x&=\frac{20\,\mathrm{N}}{40\,\mathrm{N/m}}
  =0{,}5\,\mathrm{m}.
\end{aligned}
$$
El término $F_0$ se expresa en newtons, y, por tanto, puede ser restado de $F$. Sustituyendo $x$ en la fórmula da $5+40\cdot0{,}5=25$ newtons, según se mide.
:::

## Despeje de fórmulas y uso de unidades

:::definizione{#inverse titolo="Expresar una magnitud en función de las demás"}
Una **fórmula despejada** expresa una de las magnitudes de una relación en función de las demás. La cantidad que queremos es la desconocida, y las otras se dan. Por ejemplo, $\rho=\dfrac{m}{V}$ define la densidad $\rho$ de una muestra con masa $m$ y volumen $V>0$. Multiplicar por $V$ da la masa, $m=\rho V$. Si $\rho>0$, dividir esta última igualdad por $\rho$ da $V=\dfrac{m}{\rho}$. Así, la misma relación nos permite calcular cualquiera de las tres cantidades, dependiendo de cuáles dos son conocidas.
:::

:::esempio{titolo="Volumen de una muestra"}
Una muestra tiene masa $20\,\mathrm{g}$ y densidad $4\,\mathrm{g/cm^3}$. Hallar su volumen. Dado que la densidad es positiva, podemos usar la fórmula despejada para $V$.
$$
\begin{aligned}
V&=\frac{m}{\rho} \\[6pt]
&=\frac{20\,\mathrm{g}}{4\,\mathrm{g/cm^3}} \\[6pt]
&=5\,\mathrm{cm^3}.
\end{aligned}
$$
En el cociente, las unidades de masa se cancelan, dejando la unidad de volumen. Para comprobar el resultado, recalcular la masa usando $m=\rho V$. Esto da el valor original, $20\,\mathrm{g}$.

::grafico{f="4*x;20" xmin=0 xmax=8 ymin=0 ymax=31 nomi="V,m" legenda="m=4V;m=20" punti="5,20,pieno" segmenti="5,0,5,20" titolo="Con $V$ en $\mathrm{cm^3}$ y $m$ en $\mathrm{g}$, el nivel $20\,\mathrm{g}$ corresponde al volumen $5\,\mathrm{cm^3}$."}

:::

:::esempio{titolo="Presión y fuerza sobre una superficie"}
Una superficie plana experimenta una presión uniforme $p=8\,\mathrm{kPa}$ a partir de una fuerza normal de magnitud $F$. La superficie tiene un área de $A=250\,\mathrm{cm^2}$. Dado que $p=\dfrac{F}{A}$ y $A>0$, multiplicando por el área da $F=pA$. Para expresar el resultado en newtons, convertir la presión a pascales y el área a metros cuadrados.
$$
\begin{aligned}
p&=8\,000\,\mathrm{Pa} \\[6pt]
A&=250\cdot10^{-4}\,\mathrm{m^2}
   =0{,}025\,\mathrm{m^2} \\[6pt]
F&=8\,000\,\mathrm{Pa}\cdot0{,}025\,\mathrm{m^2}
   =200\,\mathrm{N}.
\end{aligned}
$$
Para pasar de centímetros cuadrados a metros cuadrados se utiliza $10^{-4}$, ya que hay que elevar al cuadrado el factor de conversión de centímetros a metros. Pascales veces metros cuadrados da newtons, como se espera para una fuerza.
:::

:::osservazione{titolo="Comprobación dimensional de una fórmula tras despejar una magnitud"}
Las expresiones $V=\dfrac{m}{\rho}$ y $V=m\rho$ dan unidades diferentes. Si $m$ es en gramos y $\rho$ es en gramos por centímetro cúbico, el producto tiene unidades de $\mathrm{g^2/cm^3}$, que son incompatibles con el volumen. El cociente tiene unidades de $\mathrm{cm^3}$. Por tanto, las dimensiones de comprobación revelan cuándo se han intercambiado un producto y un cociente. Sustituyendo los valores en la relación original también se comprueban los factores numéricos, que pueden cambiar sin afectar a las unidades.
:::

:::esempio{titolo="Cantidad de sustancia a partir de la ley de los gases"}
Para un gas ideal, $pV=nRT$ relaciona la presión $p$, el volumen $V$, la cantidad de sustancia $n$ y la temperatura absoluta $T$. Usamos el valor aproximado $R=8{,}31\,\mathrm{J/(mol\,K)}$ para la constante de gas. Para encontrar $n$ cuando $T>0$, podemos dividir por el producto $RT$ porque es positivo. Con $p=83{,}1\,\mathrm{kPa}$, $V=0{,}030\,\mathrm{m^3}$ y $T=300\,\mathrm{K}$, se obtiene
$$
\begin{aligned}
n&=\frac{pV}{RT} \\[6pt]
&=\frac{83\,100\cdot0{,}030\,\mathrm{J}}
        {8{,}31\cdot300\,\mathrm{J/mol}} \\[6pt]
&=1{,}0\,\mathrm{mol}.
\end{aligned}
$$
El producto $pV$ tiene unidades de energía porque un pascal multiplicado por un metro cúbico es igual a un julio. El producto $RT$ se mide en julios por mol. Su relación tiene la unidad requerida.
:::

## Productos y denominadores

:::osservazione{#parentesi titolo="Propiedad distributiva y denominadores comunes"}
Para expandir un producto, aplique la propiedad distributiva a cada término en la suma. Por ejemplo, $-3(x-2)=-3x+6$, porque $-3$ también multiplica $-2$. En una ecuación con fracciones, primero determine el dominio, luego multiplique ambos miembros por un denominador común. El factor elegido multiplica también cualquier término escrito sin una fracción. Si los denominadores dependen de $x$, los valores excluidos del dominio permanecen excluidos después de la simplificación.
:::

:::esempio{titolo="Fracciones con denominadores numéricos"}
En la ecuación $\dfrac{x-2}{4}+\dfrac{x+1}{6}=3$, el número $12$ es un múltiplo común de $4$ y $6$. Multiplicar ambos miembros por $12$ da una ecuación sin denominadores.
$$
\begin{aligned}
3(x-2)+2(x+1)&=36 \\[6pt]
3x-6+2x+2&=36 \\[6pt]
5x-4&=36 \\[6pt]
x&=8 .
\end{aligned}
$$
En $x=8$, ambos términos son iguales a $\dfrac{3}{2}$, y, por tanto, su suma es $3$. El denominador común es un número distinto de cero, y la ecuación se define para cada $x$ real.
:::

:::esempio{titolo="Un factor común y un valor excluido"}
En la ecuación $\dfrac{x^2-1}{x+1}=x-1$, el lado izquierdo se define para $x\ne-1$. Para estos valores, factorice el numerador y cancele el factor $x+1$.
$$
\frac{(x-1)(x+1)}{x+1}=x-1 .
$$
La ecuación se mantiene para todos los números reales excepto $-1$. En $x=-1$, el lado derecho es igual a $-2$, mientras que el lado izquierdo no está definido. El círculo abierto distingue el gráfico del cociente de la recta que representa su expresión simplificada.

::grafico{f="(x^2-1)/(x+1)" xmin=-4 xmax=4 ymin=-6 ymax=5 punti="-1,-2,vuoto" titolo="El cociente es igual a $x-1$ dondequiera que se defina. Se excluye el punto $(-1,-2)$"}

:::

:::attenzione{titolo="La ecuación simplificada y el dominio original"}
Para resolver $\dfrac{x+2}{x-1}=\dfrac{3}{x-1}$, se requiere $x\ne1$ y se multiplica por $x-1$. La nueva ecuación da $x+2=3$, y, por tanto, el único candidato es $x=1$. Dado que el denominador original es cero en ese punto, la ecuación **no tiene soluciones**. El cálculo después de la multiplicación debe interpretarse en el dominio original.
:::

:::esempio{titolo="Dos factores en el denominador común"}
En la ecuación
$$
\frac{2}{x-1}+\frac{3}{x+1}=\frac{x+4}{x^2-1}
$$
el dominio excluye $x=1$ y $x=-1$. Dado que $x^2-1=(x-1)(x+1)$, podemos usar $x^2-1$ como un denominador común para los tres términos.
$$
\begin{aligned}
2(x+1)+3(x-1)&=x+4 \\[6pt]
5x-1&=x+4 \\[6pt]
4x&=5 .
\end{aligned}
$$
La solución es $x=\dfrac54$, que pertenece al dominio. El factor que queda en el primer término es $x+1$, dado que el denominador de ese término ya contenía $x-1$. En el segundo término, el factor restante es $x-1$. El término de la derecha ya tenía el denominador común completo, y, por tanto, solo queda su numerador.
:::

## Fórmulas con diferencias y signos

:::definizione{#variazioni titolo="Valor inicial, valor final y cambio"}
El cambio en una cantidad es su valor final menos su valor inicial. En la ecuación de calorimetría $Q=mc(T_f-T_i)$, $T_f$ y $T_i$ son las temperaturas finales e iniciales, $m$ es la masa, $c$ es la capacidad calorífica específica, y $Q$ es el calor intercambiado por la muestra. Suponemos que $m>0$ y tomamos $c>0$ para ser constante durante el intervalo, sin cambios de fase. En este modelo, $Q$ es positivo cuando la muestra absorbe calor y negativo cuando libera calor. Dado que $mc>0$, $Q$ tiene el mismo signo que el cambio de temperatura.
:::

:::esempio{titolo="Temperatura final después del enfriamiento"}
Una muestra en $22\,^\circ\mathrm{C}$ libera $360\,\mathrm{J}$ y tiene capacidad de calor $mc=120\,\mathrm{J/K}$. Primero divida por $mc$ para encontrar el cambio de temperatura. Luego, agregue la temperatura inicial.
$$
\begin{aligned}
T_f-T_i&=\frac{Q}{mc} \\[6pt]
&=\frac{-360\,\mathrm{J}}{120\,\mathrm{J/K}}
=-3\,\mathrm{K}.
\end{aligned}
$$
Un cambio de $-3\,\mathrm{K}$ corresponde a un cambio de $-3\,^\circ\mathrm{C}$. La temperatura final es, por tanto, $19\,^\circ\mathrm{C}$. En el gráfico, $d$ indica el valor numérico de la diferencia $T_f-T_i$ en kelvin. Para $d<0$, el calor intercambiado $Q$ también es negativo.

::grafico{f="120*x" xmin=-4 xmax=4 ymin=-450 ymax=450 nomi="d,Q" legenda="Q=120d" punti="-3,-360,pieno" titolo="Un cambio de $d=-3$ en $\mathrm{K}$ corresponde a $Q=-360\,\mathrm{J}$"}

:::

:::esempio{titolo="Hallar la temperatura inicial a partir de la temperatura final"}
Una muestra con capacidad de calor $mc=120\,\mathrm{J/K}$ alcanza una temperatura final de $27\,^\circ\mathrm{C}$ después de absorber $600\,\mathrm{J}$. Resolver la relación $T_f-T_i=\dfrac{Q}{mc}$ para $T_i$ da
$$
T_i=T_f-\frac{Q}{mc}.
$$
El cociente es $5\,\mathrm{K}$, y, por tanto, la temperatura inicial es $22\,^\circ\mathrm{C}$. Si $Q$ es positivo, la temperatura final excede la temperatura inicial. Esta comparación comprueba el signo menos en la fórmula despejada.
:::

:::osservazione{titolo="Condiciones para encontrar la masa"}
Si la masa $m$ es desconocida en la ecuación de calorimetría, podemos dividir por $c(T_f-T_i)$ solo cuando este producto no es cero. Por ejemplo, una muestra libera $900\,\mathrm{J}$ y su temperatura cae en $5\,\mathrm{K}$. Si la masa es $c=600\,\mathrm{J/(kg\,K)}$,
$$
m=\frac{-900\,\mathrm{J}}{600\,\mathrm{J/(kg\,K)}\cdot(-5\,\mathrm{K})}
 =0{,}3\,\mathrm{kg}.
$$
La relación es positiva porque el calor y el cambio de temperatura tienen el mismo signo. Si el cambio de temperatura es cero, la fórmula da $Q=0$ para cada masa positiva. En ese caso, cada masa admisible satisface la igualdad cuando $Q=0$. Si el valor medido es $Q\ne0$, ninguna masa satisface el modelo con esos datos.
:::

## Ecuaciones de segundo grado y raíces

::::teorema{#quadratiche titolo="El discriminante y la fórmula general de la ecuación de segundo grado"}
Sea $a$, $b$ y $c$ números reales con $a\ne0$. Para la ecuación $ax^2+bx+c=0$, define el discriminante $\Delta=b^2-4ac$. Si $\Delta$ no es negativo, las soluciones reales se dan por
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}.
$$
Para $\Delta>0$, hay dos raíces distintas. Para $\Delta=0$, las dos expresiones coinciden y dan una única solución, llamada raíz doble. Para $\Delta<0$, el conjunto de soluciones real está vacío. El discriminante nos dice cuántas soluciones hay antes de calcularlas.

:::dimostrazione
Reescribe la ecuación para que su lado izquierdo sea un cuadrado. Multiplicar por $4a$ y reorganizar los términos da
$$
4a^2x^2+4abx=-4ac.
$$
Sumar $b^2$ a ambos lados da $(2ax+b)^2=b^2-4ac=\Delta$. El cuadrado de un número real no es negativo. Para $\Delta\ge0$, se sigue que $2ax+b=\pm\sqrt{\Delta}$, y podemos dividir por $2a$ porque $a\ne0$.
:::
::::

::::teorema{#annullamento-prodotto titolo="Propiedad del producto nulo"}
Sea el número $A$ y el $B$ números reales. El producto $AB$ es igual a cero si y solo si al menos un factor es igual a cero. Si el lado izquierdo de una ecuación se escribe como un producto de factores lineales y el lado derecho es cero, la ecuación por tanto, se reduce a una ecuación lineal para cada factor. Por ejemplo, $(x+5)(x-4)=0$ es equivalente a $x+5=0$ o $x-4=0$, y, por tanto, las soluciones son $-5$ y $4$.

:::dimostrazione
Si es $A=0$ o $B=0$, el producto $AB$ es cero porque cualquier número multiplicado por cero da cero. Por el contrario, supongamos que $AB=0$ y $A\ne0$. Dado que $A\ne0$, el recíproco $\dfrac{1}{A}$ existe, y podemos multiplicar ambos lados de $AB=0$ por él. Esto da $B=\dfrac{1}{A}\cdot0=0$, y, por tanto, si el primer factor es distinto de cero, el segundo debe ser cero.
:::
::::

:::attenzione{titolo="Un producto igual a un número distinto de cero"}
La propiedad se aplica solo a productos iguales a cero. En la ecuación $(x-1)(x-3)=3$, establecer un factor cada vez igual a $3$ daría $x=4$ y $x=6$. En $x=6$, el lado izquierdo es igual a $5\cdot3=15$, y, por tanto, $6$ no es una solución. En su lugar, expanda el producto y mueva $3$ hacia el lado izquierdo.
$$
\begin{aligned}
x^2-4x+3-3&=0 \\[6pt]
x(x-4)&=0 .
\end{aligned}
$$
Las soluciones son $0$ y $4$. Para ambos, el lado izquierdo original es igual a $3$.
:::

:::esempio{titolo="Dos raíces en la misma parábola"}
En el caso de $x^2-5x+6=0$, se deduce que $\Delta=(-5)^2-4\cdot1\cdot6=1$. La fórmula da
$$
x_1=\frac{5-1}{2}=2,\qquad x_2=\frac{5+1}{2}=3 .
$$
Dado que $(x-2)(x-3)=x^2-5x+6$, los mismos valores pueden obtenerse estableciendo cada factor igual a cero. En el gráfico, las dos raíces son las coordenadas horizontales de los puntos donde la parábola se encuentra con el eje $x$.

::grafico{f="x^2-5*x+6" xmin=0 xmax=5 ymin=-1 ymax=5 punti="2,0,pieno;3,0,pieno" titolo="La parábola tiene dos ceros, en $x=2$ y $x=3$."}

:::

:::attenzione{titolo="Raíces cuadradas y despeje de una magnitud elevada al cuadrado"}
El símbolo $\sqrt{9}$ indica $3$. La ecuación $u^2=9$ tiene las dos soluciones $u=3$ y $u=-3$, porque el cuadrado de cada una es $9$. En la fórmula $E_c=\dfrac12mv^2$, si $m>0$, $E_c\ge0$ y $v$ denotan la *magnitud* de la velocidad, usamos $v=\sqrt{\dfrac{2E_c}{m}}$. Con $m=2\,\mathrm{kg}$ y $E_c=16\,\mathrm{J}$, la velocidad es $4\,\mathrm{m/s}$. La misma energía resultaría de una componente de velocidad de $-4\,\mathrm{m/s}$ para el movimiento en recta a lo largo de un eje con una dirección positiva especificada.
:::

:::esempio{titolo="Una raíz doble y la ausencia de ceros reales"}
El trinomio $x^2-4x+4$ es el cuadrado $(x-2)^2$. Es cero solo en $x=2$, y su discriminante es de hecho $16-16=0$. Sumar $1$ al término constante da la ecuación
$$
(x-2)^2+1=0 .
$$
Para cada real $x$, el lado izquierdo es al menos $1$, y, por tanto, el conjunto de soluciones está vacío. El discriminante del trinomio $x^2-4x+5$ es $16-20=-4$, de acuerdo con este resultado. En ambos ejemplos, el mínimo se produce en el mismo valor $x=2$. Su coordenada vertical cambia de cero a uno.
:::

## Sistemas de dos ecuaciones

:::definizione{#sistemi titolo="Condiciones que deben cumplirse simultáneamente"}
Una solución de un **sistema** de dos ecuaciones en $x$ y $y$ es un par ordenado $(x,y)$ que satisface ambas. En el método de sustitución, resuelve una ecuación para cualquiera de los dos desconocidos en términos del otro, luego usa esa expresión en la segunda ecuación. En el método de eliminación, combine las ecuaciones para hacer el coeficiente de un cero desconocido. Mantener la primera ecuación y reemplazar la segunda por la segunda menos un múltiplo de la primera es una operación reversible. Sumar el mismo múltiplo recupera la ecuación original.
:::

:::esempio{titolo="Método de reducción e intersección de dos rectas"}
Resolver el sistema
$$
\begin{cases}
x+y=7,\\
2x+y=10.
\end{cases}
$$
Conserva la primera ecuación y resta su lado izquierdo del lado izquierdo del segundo. Restar también los lados correspondientes. Esto da $x=10-7=3$, y, por tanto, $y=7-3=4$. El par satisface las igualdades $3+4=7$ y $2\cdot3+4=10$. En la figura, cada recta consiste en los pares que satisfacen su ecuación. El punto $(3,4)$ se encuentra en ambas rectas.

::grafico{f="7-x;10-2*x" xmin=-1 xmax=7 ymin=-2 ymax=12 punti="3,4,pieno" segmenti="3,0,3,4;0,4,3,4" titolo="La intersección de las rectas da el par $(3,4)$"}

:::

:::esempio{titolo="Balances de volumen y de soluto"}
Se mezclan dos disoluciones que contienen el mismo soluto a concentraciones de $3\,\mathrm{g/L}$ y $9\,\mathrm{g/L}$. Suponer que los volúmenes son aditivos y que no se pierde soluto. El volumen final es $0{,}8\,\mathrm{L}$ y la concentración final es $6\,\mathrm{g/L}$, y, por tanto, la masa final de soluto es $4{,}8\,\mathrm{g}$. Sea $x$ y $y$ los valores numéricos de los dos volúmenes en litros. Los dos equilibrios son
$$
\begin{cases}
x+y=0{,}8,\\
3x+9y=4{,}8.
\end{cases}
$$
Restar tres veces la primera ecuación de la segunda da $6y=4{,}8-2{,}4=2{,}4$. $y=0{,}4$ y $x=0{,}8-0{,}4=0{,}4$. Ambos volúmenes son positivos, y la masa del soluto es $3\cdot0{,}4+9\cdot0{,}4=4{,}8$ gramos.
:::

:::osservazione{titolo="Datos compatibles y rectas paralelas"}
Si dos ecuaciones representan rectas que se cruzan, su intersección da un solo par ordenado. Las rectas coincidentes dan todos los pares en la misma recta. Las rectas paralelas distintas dan un conjunto de solución vacío. Por ejemplo, $x+y=5$ y $2x+2y=10$ expresan la misma restricción, porque el segundo es dos veces el primero. Si el lado derecho de la segunda ecuación es $12$, dividiendo por $2$ da $x+y=6$. Ningún par puede tener tanto la suma $5$ como la suma $6$.
:::

:::osservazione{titolo="Posibles concentraciones en una mezcla"}
Sea $C_1<C_2$ la concentración de las dos disoluciones iniciales, $V_1$ y $V_2$ sus volúmenes no negativos, y $V=V_1+V_2>0$ el volumen final. Si el soluto se conserva, la concentración final $C$ satisface $C_1V_1+C_2V_2=CV$. Sustituyendo $V_1=V-V_2$ da
$$
V_2=\frac{C-C_1}{C_2-C_1}\,V .
$$
Dado que $V_2$ está entre cero y $V$, la relación que multiplica la diferencia de concentración está entre cero y uno. Por tanto, $C$ debe estar entre $C_1$ y $C_2$. Si ambos volúmenes son positivos, la concentración final se encuentra estrictamente entre las concentraciones iniciales. Si las concentraciones iniciales son iguales, el balance de soluto es el balance de volumen multiplicado por su concentración común. En ese caso, los dos equilibrios determinan el total pero dejan los volúmenes individuales indeterminados, siempre que la concentración final tenga el mismo valor.
:::

:::esempio{titolo="Calibración a partir de dos lecturas"}
La tensión $U$ medida por un sensor en un cierto intervalo de temperatura sigue el modelo $U=aT+b$. Aquí $T$ y $U$ indican los valores numéricos en grados Celsius y voltios, respectivamente. En $20\,^\circ\mathrm{C}$, la lectura es $0{,}7\,\mathrm{V}$, y en $30\,^\circ\mathrm{C}$, es $0{,}9\,\mathrm{V}$. Estas dos mediciones requieren que
$$
\begin{cases}
20a+b=0{,}7,\\
30a+b=0{,}9 .
\end{cases}
$$
Restar la primera ecuación de la segunda da $10a=0{,}2$, y, por tanto, $a=0{,}02$. La primera ecuación da entonces $b=0{,}3$. Dentro del rango de calibración, en $T=23$ el modelo da $U=0{,}02\cdot23+0{,}3=0{,}76$, o $0{,}76\,\mathrm{V}$. La segunda medición nos permite distinguir el coeficiente $a$ del término constante $b$.
:::

## El dominio y las soluciones físicamente admisibles

:::attenzione{#condizioni titolo="Condiciones matemáticas y restricciones del modelo"}
El dominio matemático consiste en los valores para los cuales se definen las expresiones. Un denominador debe ser distinto de cero, y el radicando de una raíz cuadrada real debe ser no negativo. El modelo puede imponer condiciones adicionales. Por ejemplo, un volumen de líquido puede estar limitado por la capacidad del recipiente, y el tiempo transcurrido es mayor o igual a cero. Resolver la ecuación e imponer estas restricciones son dos pasos distintos.

Una operación que no es reversible puede introducir candidatos adicionales. Por ejemplo, al elevar al cuadrado ambos lados de $\sqrt{x+5}=x-1$ se obtiene $x^2-3x-4=0$, y, por tanto, $x=4$ u $x=-1$. En $x=-1$, el lado izquierdo es igual a $2$ y el lado derecho es igual a $-2$, y, por tanto, ese valor se excluye. En $x=4$, ambos lados son iguales a $3$. En este caso, la condición $x-1\ge0$ habría descartado $-1$ antes del cálculo.
:::

:::richiamo{titolo="Propiedad del producto nulo"}
Si $A$ y $B$ son números reales, entonces $AB=0$ si y solo si $A=0$ o $B=0$.
:::

::::teorema{#quadrato-membri titolo="Elevar al cuadrado dos miembros no negativos"}
Sea $L$ y $R$ dos números reales no negativos. $L=R$ si y solo si $L^2=R^2$. Por tanto, en una ecuación que involucra una raíz cuadrada, como $\sqrt{x+5}=x-1$, requieren que ambos miembros sean no negativos. Para los valores que cumplen esta condición, elevar al cuadrado da una ecuación equivalente y no introduce soluciones adicionales.

:::dimostrazione
Si $L=R$, los cuadrados de los dos números están de acuerdo, y, por tanto, $L^2=R^2$. Por el contrario, $L^2=R^2$ implica $L^2-R^2=0$, o equivalentemente $(L-R)(L+R)=0$. Por la propiedad de producto cero, $L-R=0$ o $L+R=0$. En el segundo caso, la suma de dos números no negativos es cero, y, por tanto, $L=R=0$. En ambos casos, $L=R$ por tanto, se mantiene.
:::
::::

:::esempio{titolo="Una condición en el segundo miembro"}
En la ecuación $\sqrt{x+5}=x-1$, el lado izquierdo no es negativo dondequiera que se defina. La condición $x-1\ge0$ también hace que el lado derecho no sea negativo e implica $x+5\ge6>0$, y, por tanto, trabajamos con $x\ge1$. En esta región, la ecuación es equivalente a $x+5=(x-1)^2$, o $x^2-3x-4=0$. De las dos raíces $4$ y $-1$, solo $4$ satisfacen $x\ge1$. Sin la condición, el valor $-1$ satisface $L^2=R^2$ con $L=2$ y $R=-2$, y el teorema no se aplica porque $R<0$.

::grafico{f="sqrt(x+5);x-1" xmin=-6 xmax=7 ymin=-4 ymax=6 punti="4,3,pieno;-1,2,vuoto;-1,-2,vuoto" segmenti="-1,-2,-1,2" titolo="Las curvas $y=\sqrt{x+5}$ y $y=x-1$ se encuentran solamente en $(4,3)$. En $x=-1$, los dos miembros son iguales a $2$ y $-2$."}

:::

:::esempio{titolo="Tiempo para llegar al suelo"}
En un modelo de movimiento vertical, el valor numérico de la altura en metros es $h(t)=8+6t-2t^2$, donde $t$ es el valor numérico del tiempo transcurrido en segundos. El modelo describe el movimiento desde el lanzamiento hasta el primer contacto con el suelo, y, por tanto, buscamos un valor $t\ge0$ con $h(t)=0$. Dividiendo la ecuación por $-2$ y factorizando el polinomio da
$$
\begin{aligned}
t^2-3t-4&=0 \\[6pt]
(t-4)(t+1)&=0.
\end{aligned}
$$
Las raíces algebraicas son $4$ y $-1$. Solo $4$ satisface la condición en el tiempo transcurrido. Por tanto, el objeto golpea el suelo $4\,\mathrm{s}$ después del lanzamiento. La otra intersección pertenece a una extensión algebraica del gráfico.

::grafico{f="8+6*x-2*x^2" xmin=-2 xmax=5 ymin=-6 ymax=14 nomi="t,h" legenda="h=8+6t-2t^2" punti="-1,0,vuoto;4,0,pieno" titolo="Con $t$ en $\mathrm{s}$ y $h$ en $\mathrm{m}$, el cero admisible es $t=4$"}

:::

:::osservazione{titolo="Verificar la respuesta en el problema original"}
Una vez que se ha encontrado un resultado, puede ser sustituido en la fórmula original. En el modelo de altura, $h(4)=8+24-32=0$, y, por tanto, el tiempo encontrado satisface la condición para alcanzar el suelo. En la fórmula de densidad, la sustitución también comprueba la consistencia de las unidades. En un sistema de ecuaciones de equilibrio, la comprobación requiere recuperar tanto el volumen total como la masa de soluto. Por tanto, la comprobación tiene la misma estructura que el problema original y aborda todas las condiciones que definen una solución.
:::

:::esempio{titolo="Volumen calculado y capacidad del recipiente"}
Para disolver $0{,}04\,\mathrm{mol}$ de soluto y obtener una concentración de $0{,}08\,\mathrm{mol/L}$, la relación $c=\dfrac{n}{V}$ requiere un volumen final de
$$
V=\frac{0{,}04\,\mathrm{mol}}{0{,}08\,\mathrm{mol/L}}
 =0{,}50\,\mathrm{L}.
$$
El volumen es positivo y satisface la relación matemática. Sin embargo, un recipiente con capacidad $0{,}35\,\mathrm{L}$ impone la condición $V\le0{,}35\,\mathrm{L}$. Dado que el volumen calculado excede este límite, el recipiente es demasiado pequeño para preparar la solución con las cantidades dadas. La sustitución en la fórmula verifica la concentración, mientras que la comparación con la capacidad determina si el resultado se puede lograr realmente en el problema.
:::
