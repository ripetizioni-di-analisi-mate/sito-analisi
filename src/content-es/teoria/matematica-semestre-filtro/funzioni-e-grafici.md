---
titolo: "Funciones, proporcionalidad y gráficas"
sommario: "Lectura de ejes y escalas, identificación de relaciones de proporcionalidad y cálculo de pendientes y áreas en gráficas del movimiento."
---

## Variables, dominios y valores de funciones

:::definizione{#grafico titolo="Representación de una función"}
Una **función** asigna a cada valor permitido de la variable independiente $x$ un único valor de la variable dependiente $y$. La notación $y=f(x)$ significa que el resultado es el valor de $y$ tomando $x$ como entrada a la regla $f$. El **dominio** es el conjunto de valores permitidos de $x$. El gráfico es el conjunto de pares ordenados $(x,f(x))$ trazados en el plano cartesiano. Una recta vertical en cualquier valor del dominio se encuentra con el gráfico en exactamente un punto porque esa entrada tiene una salida única.

El dominio depende tanto de la regla para calcular la salida como de la situación que se describe. Puede definirse una fórmula para cada número real, pero describir un experimento solo para concentraciones dentro del intervalo de calibración. En ese caso, el dominio del modelo es el rango de calibración.
:::

:::esempio{titolo="Una calibración con un rango especificado"}
Un instrumento tiene una respuesta adimensional $A$ que depende de la concentración $c$ de una disolución. Su calibración da $A(c)=(3\,\mathrm{L/mol})c+0{,}08$ para $0\le c\le 0{,}20\,\mathrm{mol/L}$. En el $c=0{,}10\,\mathrm{mol/L}$ la respuesta es

$$
A(0{,}10\,\mathrm{mol/L})
=(3\,\mathrm{L/mol})(0{,}10\,\mathrm{mol/L})+0{,}08
=0{,}38.
$$

El producto de $\mathrm{L/mol}$ y $\mathrm{mol/L}$ es adimensional, y, por tanto, puede añadirse a la respuesta de referencia $0{,}08$. En el extremo superior del intervalo el resultado es $A(0{,}20\,\mathrm{mol/L})=0{,}68$. Dado que la respuesta aumenta a medida que aumenta $c$, el modelo da respuestas entre $0{,}08$ y $0{,}68$. Las concentraciones permitidas y las posibles respuestas se encuentran en dos intervalos diferentes.
:::

:::osservazione{titolo="Valores de entrada y salida"}
Leer un gráfico desde la entrada hasta la salida significa comenzar con una coordenada horizontal y encontrar la coordenada vertical correspondiente. Leerlo en sentido inverso significa comenzar con una coordenada vertical y encontrar las coordenadas horizontales que lo producen. El primer procedimiento da exactamente un valor por la definición de una función. El segundo puede dar varios. Por ejemplo, en el dominio de todos los números reales, $f(x)=x^2$ toma el valor $4$ tanto en $x=-2$ como en $x=2$. Si el dominio está restringido a $x\ge 0$, la misma ecuación tiene solo una solución admisible. En aplicaciones, la elección del dominio también determina el número de respuestas físicamente posibles.
:::

## Tablas, puntos y escalas de los ejes

:::definizione{#scala-assi titolo="Escala y unidades de un eje"}
La **escala** indica cuánto cambia la cantidad entre dos posiciones en un eje. En una escala lineal, distancias iguales en el gráfico representan cambios numéricos iguales. Los dos ejes pueden utilizar diferentes escalas. En un gráfico de concentración frente al tiempo, un intervalo en el eje horizontal podría representar un minuto, mientras que un intervalo de la misma longitud en el eje vertical podría representar $0{,}5\,\mathrm{mmol/L}$. Para calcular la pendiente a partir de los datos, utilice los cambios numéricos con sus respectivas unidades.
:::

:::esempio{titolo="Tres mediciones de concentración"}
La concentración $c$ se mide en tres momentos diferentes. Cada fila de la tabla da un punto en el gráfico.

| $t$ in minutes | $c$ in $\mathrm{mmol/L}$ |
|---:|---:|
| 0 | 4 |
| 2 | 3 |
| 5 | 1 |

El punto medio tiene una coordenada horizontal $2$ y una coordenada vertical $3$. Para leer su concentración, suba de $t=2\,\mathrm{min}$ al punto, luego horizontalmente a $c=3\,\mathrm{mmol/L}$. Entre la primera y la segunda medición, la concentración disminuye en $1\,\mathrm{mmol/L}$ en $2\,\mathrm{min}$. Entre el segundo y el tercero, disminuye en $2\,\mathrm{mmol/L}$ en $3\,\mathrm{min}$. Dado que las disminuciones ocurren en diferentes intervalos de tiempo, comparar los cambios por minuto requiere dos divisiones.

::grafico{xmin=-0.5 xmax=6 ymin=-0.5 ymax=5 nomi="t,c" punti="0,4;2,3;5,1" segmenti="2,0,2,3;0,3,2,3" titolo="Concentración c en mmol/l en el tiempo t en minutos. El punto medio tiene coordenadas $(2,3)$."}
:::

:::attenzione{titolo="Puntos medidos y la curva del modelo"}
Una tabla de mediciones establece el valor de la cantidad en los tiempos enumerados. La estimación de un valor intermedio requiere una suposición adicional. Si suponemos una tasa constante de cambio entre $2$ y $5\,\mathrm{min}$, estimamos que la concentración en $3\,\mathrm{min}$ es $3-\dfrac{2}{3}=\dfrac{7}{3}\,\mathrm{mmol/L}$. Un cambio más rápido cerca del final podría dar un valor diferente al mismo tiempo mientras que todavía coincide con ambas mediciones. El segmento de recta representa por tanto, la interpolación lineal. Esta distinción importa cuando un problema pide una lectura de un gráfico experimental o una estimación obtenida de un modelo.
:::

## Rectas, pendientes y puntos de corte con los ejes

:::definizione{#retta titolo="Pendiente y ordenada en el origen de una recta"}
En una relación afín $y=mx+q$, la **pendiente** $m$ es el cambio en $y$ por unidad de aumento en $x$. La **ordenada en el origen** $q$ es el valor que da la fórmula para $x=0$. Sus unidades son las mismas que las de $y$. Dados dos puntos distintos $P_1=(x_1,y_1)$ y $P_2=(x_2,y_2)$ con $x_1\ne x_2$, se tiene

$$
m=\frac{y_2-y_1}{x_2-x_1},
\qquad q=y_1-mx_1.
$$

Restar las dos ecuaciones $y_2=mx_2+q$ y $y_1=mx_1+q$ elimina el término $q$, dejando $y_2-y_1=m(x_2-x_1)$. Dividir por el cambio en la coordenada horizontal da $m$. Si intercambiamos los puntos, tanto el numerador como el denominador cambian de signo, y, por tanto, la relación se mantiene igual.
:::

:::esempio{titolo="Posición inicial y velocidad constante"}
Un objeto está en la posición $1\,\mathrm{m}$ en el tiempo cero y en $7\,\mathrm{m}$ después de $3\,\mathrm{s}$. Suponer que su gráfico de posición-tiempo es una recta entre las mediciones. Su desplazamiento en este intervalo es $7\,\mathrm{m}-1\,\mathrm{m}=6\,\mathrm{m}$. El tiempo transcurrido es $3\,\mathrm{s}$, y, por tanto, la pendiente es $2\,\mathrm{m/s}$. Dado que el primer punto tiene coordenada horizontal cero, ya conocemos la ordenada en el origen, y la fórmula es

$$
s(t)=1\,\mathrm{m}+(2\,\mathrm{m/s})t.
$$

En $t=2\,\mathrm{s}$, el objeto es $5\,\mathrm{m}$ desde el origen en la dirección positiva. Su posición ha cambiado en $4\,\mathrm{m}$ desde su valor inicial. Las dos cantidades tienen las mismas unidades, pero la primera da una posición relativa al origen y la segunda da el cambio entre dos veces.

::grafico{curve="t,2*t+1,0,4" legenda="s=2t+1" xmin=-0.5 xmax=4.5 ymin=-0.8 ymax=10 nomi="t,s" punti="0,1;3,7" segmenti="0,1,3,1;3,1,3,7" titolo="Posición s en metros y tiempo t en segundos. A un avance horizontal de 3 segundos le corresponde un aumento vertical de 6 metros."}
:::

:::osservazione{titolo="El signo de la pendiente y la elección del origen"}
Una pendiente positiva significa que la coordenada vertical aumenta a medida que aumenta la coordenada horizontal. Si la pendiente es negativa, la coordenada vertical disminuye. Cuando $m=0$ el gráfico es horizontal y la función es constante. La elección del origen afecta a la ordenada en el origen. Por ejemplo, moviendo el origen en el ejemplo por $4\,\mathrm{m}$ en la dirección positiva resta $4\,\mathrm{m}$ de cada posición. La nueva ordenada en el origen es $-3\,\mathrm{m}$. Este desplazamiento común se cancela cuando tomamos la diferencia entre dos posiciones, y, por tanto, la pendiente sigue siendo $2\,\mathrm{m/s}$.
:::

## Proporcionalidad directa y valor inicial

:::definizione{#diretta titolo="Una razón constante"}
Dos magnitudes son **directamente proporcionales** si su relación es $y=kx$ para una constante $k$. Para cada valor permitido $x\ne 0$, la relación $\dfrac{y}{x}$ es igual a $k$. Si la entrada se multiplica por un factor $\lambda$ y la nueva entrada está en el dominio, entonces la salida se multiplica por el mismo factor. El gráfico es una recta que pasa por el origen si el dominio incluye cero.

Para un líquido homogéneo de densidad constante $\rho$, la relación de su masa $m$ a su volumen $V$ es $\dfrac{m}{V}=\rho$ para $V>0$. Una vez que se conoce la densidad, la relación $m=\rho V$ nos permite encontrar masa a partir de volumen o volumen a partir de masa.
:::

:::esempio{titolo="Masa del líquido y lectura de la báscula"}
Un recipiente vacío tiene masa $12\,\mathrm{g}$. Con $20\,\mathrm{mL}$ de líquido en el recipiente, la escala lee $36\,\mathrm{g}$. La masa del líquido es $36\,\mathrm{g}-12\,\mathrm{g}=24\,\mathrm{g}$. Dividir por el volumen da $\rho=1{,}2\,\mathrm{g/mL}$. Para el mismo líquido, un volumen $V=40\,\mathrm{mL}$ corresponde a una masa líquida de $48\,\mathrm{g}$. La escala, por tanto, dice $12\,\mathrm{g}+48\,\mathrm{g}=60\,\mathrm{g}$.

Denotando la masa total por $M$, se obtiene

$$
M(V)=12\,\mathrm{g}+(1{,}2\,\mathrm{g/mL})V.
$$

El gráfico de $M$ tiene la misma pendiente que el gráfico de $m$ porque un cambio en el volumen produce el mismo cambio en la masa en ambos gráficos. Las ordenadas en el origen difieren. A volumen cero, el líquido tiene masa cero, mientras que la escala lee la masa del recipiente.

::grafico{f="1.2*x;1.2*x+12" xmin=0 xmax=43 ymin=0 ymax=60 nomi="V,m" legenda="m=1{,}2V;M=1{,}2V+12" punti="20,24;20,36;40,48;40,60" segmenti="20,24,20,36;40,48,40,60" titolo="Masa en gramos y volumen en mililitros. La separación vertical constante de 12 gramos es la masa del recipiente."}
:::

:::attenzione{titolo="Una recta con ordenada en el origen distinta de cero"}
Para los dos volúmenes en el ejemplo, las proporciones de masa total a volumen son $\dfrac{36}{20}=1{,}8$ y $\dfrac{60}{40}=1{,}5$, ambos en $\mathrm{g/mL}$. Estas proporciones difieren, y, por tanto, la masa y el volumen totales no son directamente proporcionales. Para encontrar la densidad del líquido, resta la masa del recipiente antes de tomar la proporción, o divide el cambio en la masa total por el cambio en el volumen. Esta última relación es $\dfrac{60-36}{40-20}=1{,}2$ en $\mathrm{g/mL}$.
:::

## Relaciones inversas y cuadráticas

:::definizione{#inversa-quadratica titolo="Un producto constante y una entrada al cuadrado"}
En una **proporción inversa**, $y=\dfrac{k}{x}$, con $x\ne 0$ y constante $k\ne 0$. El producto $xy$ permanece igual a $k$. Para valores positivos de $x$ y $k$, el aumento de $x$ disminuye $y$. Si la entrada se multiplica por un factor positivo $\lambda$, la salida se divide por $\lambda$.

En una **relación cuadrática** de la forma $y=kx^2$, con $k\ne 0$, la relación $\dfrac{y}{x^2}$ es constante para $x\ne 0$. Multiplicar la entrada por un factor $\lambda$ multiplica la salida por $\lambda^2$. Podemos distinguir las dos relaciones comparando productos o proporciones de valores, o observando cómo cambian las coordenadas verticales cuando se reescalan las coordenadas horizontales.
:::

:::esempio{titolo="Presión de gas a temperatura constante"}
Una cantidad fija de un gas ideal ocupa $3\,\mathrm{L}$ a una presión de $120\,\mathrm{kPa}$. A temperatura constante, el producto de presión y volumen es $360\,\mathrm{kPa}\,\mathrm{L}$. Si el volumen cambia a $6\,\mathrm{L}$, la presión es

$$
p=\frac{360\,\mathrm{kPa}\,\mathrm{L}}{6\,\mathrm{L}}
=60\,\mathrm{kPa}.
$$

Un volumen de $2\,\mathrm{L}$ corresponde a una presión de $180\,\mathrm{kPa}$. Aumentando el volumen de $2$ a $3\,\mathrm{L}$ se reduce la presión en $60\,\mathrm{kPa}$. Aumentando de $3$ a $4\,\mathrm{L}$ se reduce la presión en $30\,\mathrm{kPa}$. Los aumentos de volumen son iguales, pero las disminuciones de presión difieren. La pendiente a lo largo de esta rama del gráfico varía, y el modelo se aplica solo a volúmenes positivos.

::grafico{f="360/x" xmin=0 xmax=8 ymin=0 ymax=200 nomi="V,p" legenda="p=\dfrac{360}{V}" punti="2,180;3,120;6,60" segmenti="3,0,3,120;0,120,3,120;6,0,6,60;0,60,6,60" titolo="Presión p en kilopascales y volumen V en litros. Duplicar el volumen de 3 a 6 litros reduce a la mitad la presión."}
:::

:::esempio{titolo="Energía cinética y cuadrado de la rapidez"}
Un objeto de masa $4\,\mathrm{kg}$ se mueve a la velocidad $v=3\,\mathrm{m/s}$. Su energía cinética es $E_c=\dfrac{1}{2}mv^2=18\,\mathrm{J}$. Si la velocidad es $6\,\mathrm{m/s}$, entonces

$$
\frac{E_{c,2}}{E_{c,1}}
=\frac{(6\,\mathrm{m/s})^2}{(3\,\mathrm{m/s})^2}
=4.
$$

La energía final es $72\,\mathrm{J}$. La masa es la misma en ambos estados, y, por tanto, el factor común $\dfrac{1}{2}m$ se cancela en la relación. Trabajando hacia atrás, para cuadruplicar la energía a masa fija debemos duplicar la velocidad. Tomamos la raíz cuadrada positiva porque $v$ denota la magnitud de la velocidad.
:::

## Identificar un modelo a partir de los datos

:::osservazione{#confronto-modelli titolo="Cuatro pruebas para datos tabulados"}
Para probar una relación, calcule las cantidades que el modelo predice que serán constantes. Para una relación afín, las pendientes entre pares sucesivos de puntos deben ser iguales. Para una proporción directa, la relación de la coordenada vertical a la coordenada horizontal también debe ser constante. Para una proporción inversa, verifique los productos $xy$. Para una relación cuadrática de la forma $y=kx^2$, compare las proporciones de las coordenadas verticales con los cuadrados de las coordenadas horizontales. Usar unidades consistentes en todas las mediciones para que los resultados sean comparables.
:::

::::teorema{#allineamento titolo="Cuando tres puntos son colineales"}
Sea $P_1=(x_1,y_1)$, $P_2=(x_2,y_2)$ y $P_3=(x_3,y_3)$ tres puntos con $x_1<x_2<x_3$. Los tres puntos se encuentran en la misma recta si y solo si
$$
\frac{y_2-y_1}{x_2-x_1}=\frac{y_3-y_2}{x_3-x_2}.
$$
Esta condición justifica probar las pendientes en una tabla de mediciones. Por ejemplo, las pendientes entre pares sucesivos de puntos $(0,1)$, $(2,5)$ y $(5,11)$ son $\dfrac{4}{2}=2$ y $\dfrac{6}{3}=2$, y, por tanto, los puntos se encuentran en la recta $y=2x+1$.

:::dimostrazione
La idea es construir la recta que pasa por los dos primeros puntos y comprobar que contiene el tercero.

Si los tres puntos se encuentran en la recta $y=mx+q$, la aplicación de la fórmula de pendiente a los pares $P_1,P_2$ y $P_2,P_3$ da $m$ en ambos casos, y, por tanto, las dos relaciones son iguales.

Por el contrario, deje $m$ ser el valor común de las dos relaciones y deje $q=y_1-mx_1$. La primera relación da $y_2=y_1+m(x_2-x_1)=mx_2+q$, y, por tanto, $P_2$ se encuentra en la recta $y=mx+q$. La segunda relación da $y_3=y_2+m(x_3-x_2)=mx_2+q+mx_3-mx_2=mx_3+q$, y, por tanto, $P_3$ también se encuentra en esta recta.
:::
::::

:::esempio{titolo="Un aumento en la entrada, tres salidas diferentes"}
Considerar tres modelos adimensionales. Los tres dan $4$ a $x=2$. Cuando la entrada aumenta a $x=4$, la proporción directa $y=2x$ da $8$. La proporción inversa $y=\dfrac{8}{x}$ da $2$. El modelo cuadrático $y=x^2$ da $16$. Con un solo punto de datos, cada modelo puede ajustar los datos porque su coeficiente se puede determinar a partir de ese punto. Una segunda medida distingue estos tres modelos candidatos porque sus predicciones difieren.

::grafico{f="2*x;8/x;x^2" xmin=0 xmax=5 ymin=0 ymax=20 nomi="x,y" punti="2,4;4,8;4,2;4,16" segmenti="2,0,2,4;4,0,4,16" titolo="Los tres modelos coinciden en x = 2. Sus tres valores distintos en x = 4 permiten distinguir las relaciones directa, inversa y cuadrática."}
:::

:::esempio{titolo="Cálculo de una relación afín a partir de medidas tomadas a intervalos de tiempo desiguales"}
El nivel de líquido en un recipiente se mide en $t=1$, $3$ y $6\,\mathrm{s}$. Los niveles respectivos son $7$, $11$ y $17\,\mathrm{cm}$. El nivel aumenta en $4\,\mathrm{cm}$ en el primer intervalo y en $6\,\mathrm{cm}$ en el segundo. Dado que los intervalos duran $2$ y $3\,\mathrm{s}$, ambas relaciones son iguales a $2\,\mathrm{cm/s}$. Los puntos de datos se encuentran en una recta. La ordenada en el origen es $7\,\mathrm{cm}-(2\,\mathrm{cm/s})(1\,\mathrm{s})=5\,\mathrm{cm}$. Sin embargo, las relaciones de nivel a tiempo varían. Un modelo afín con nivel inicial $5\,\mathrm{cm}$ se ajusta a los datos.
:::

:::osservazione{titolo="Concordancia con un modelo y precisión de las medidas"}
Para los datos experimentales, las proporciones pueden diferir debido a la incertidumbre de la medición. Una comparación debe tener en cuenta la precisión de las mediciones. Por ejemplo, dos estimaciones de pendiente de $1{,}98$ y $2{,}02\,\mathrm{cm/s}$ son consistentes con una pendiente común si cada una tiene una incertidumbre de $0{,}03\,\mathrm{cm/s}$. Los intervalos $[1{,}95,2{,}01]$ y $[1{,}99,2{,}05]$ se solapan. Este acuerdo se refiere a los intervalos medidos y al modelo elegido. Una predicción fuera del rango observado requiere la suposición de que la relación también se mantiene allí.
:::

## Intersecciones y valores umbral

:::definizione{#incroci titolo="Intersección de dos gráficas"}
Un par ordenado $(x,y)$ se encuentra en los gráficos de $f$ y $g$ cuando $y=f(x)$ y $y=g(x)$. Por tanto, encontramos la coordenada horizontal de una intersección resolviendo $f(x)=g(x)$ en el dominio común. Sustituyendo el valor resultante en cualquiera de las fórmulas da la coordenada vertical. Si una de las funciones es constante, la intersección nos dice cuando la otra cantidad alcanza ese valor.

Para dos rectas $f(x)=m_1x+q_1$ y $g(x)=m_2x+q_2$ con diferentes pendientes, la ecuación es equivalente a $(m_1-m_2)x=q_2-q_1$. Hay una solución algebraica. El punto se encuentra en ambos gráficos de modelo si su coordenada horizontal pertenece a ambos dominios.
:::

:::esempio{titolo="Cuando dos niveles son iguales"}
Los niveles de líquido en dos recipientes se miden desde la misma altura de referencia. En el primer contenedor el nivel sube según $h_A(t)=2\,\mathrm{cm}+(2\,\mathrm{cm/min})t$. En el segundo caso, se corresponde con el $h_B(t)=11\,\mathrm{cm}-(1\,\mathrm{cm/min})t$. Ambas fórmulas se aplican para $0\le t\le5\,\mathrm{min}$. Para saber cuándo los niveles son iguales, escriba

$$
\begin{aligned}
2\,\mathrm{cm}+(2\,\mathrm{cm/min})t
  &=11\,\mathrm{cm}-(1\,\mathrm{cm/min})t,\\[6pt]
(3\,\mathrm{cm/min})t &=9\,\mathrm{cm},\\[6pt]
t&=3\,\mathrm{min}.
\end{aligned}
$$

Esta vez se encuentra en el intervalo permitido. Sustituirlo en ambas fórmulas da $8\,\mathrm{cm}$. Antes de este tiempo el segundo nivel es más alto. De hecho, la diferencia $h_B(t)-h_A(t)=9\,\mathrm{cm}-(3\,\mathrm{cm/min})t$ es positiva para $t<3\,\mathrm{min}$ y negativa para $t>3\,\mathrm{min}$. La intersección marca el momento en que el primer nivel supera al segundo.

::grafico{f="2+2*x;11-x" xmin=0 xmax=5 ymin=0 ymax=14 nomi="t,h" legenda="h_A=2+2t;h_B=11-t" punti="0,2;0,11,pieno,11;3,8" segmenti="3,0,3,8;0,8,3,8" titolo="Niveles h en centímetros y tiempo t en minutos. Las rectas se cruzan después de tres minutos a una altura de ocho centímetros."}
:::

:::osservazione{titolo="Rectas paralelas y medidas en intervalos distintos"}
Si dos rectas tienen la misma pendiente, la diferencia entre sus coordenadas verticales es constante. Si sus ordenadas en el origen difieren, esta diferencia es distinta de cero, y, por tanto, las rectas nunca se encuentran. Si sus ordenadas en el origen son iguales, las rectas coinciden. Las dos cantidades son entonces iguales en cada entrada en su dominio común. Si los modelos se aplican a intervalos disjuntos, igualar sus fórmulas puede dar una solución algebraica aunque no haya un momento en el que ambas cantidades puedan medirse.
:::

## Pendientes en gráficas del movimiento

:::definizione{#moto titolo="Velocidad media y aceleración media"}
En el movimiento en recta, la posición $s(t)$ es una coordenada con signo medida con respecto a un origen y una elección de dirección positiva. Entre dos veces $t_1<t_2$, la **velocidad media** es el desplazamiento dividido por el tiempo transcurrido. En una gráfica de la posición en función del tiempo, es la pendiente de la recta secante que pasa por los dos puntos. Si se conoce la velocidad $v(t)$, la **aceleración media** es el cambio de velocidad dividido por el mismo tiempo transcurrido.

$$
v_m=\frac{s(t_2)-s(t_1)}{t_2-t_1},
\qquad
a_m=\frac{v(t_2)-v(t_1)}{t_2-t_1}.
$$

Con la posición en metros y el tiempo en segundos, la velocidad media se mide en $\mathrm{m/s}$. Con la velocidad en $\mathrm{m/s}$ y el tiempo en segundos, la aceleración promedio se mide en $\mathrm{m/s^2}$. La cantidad en el eje vertical determina lo que representa la pendiente.
:::

:::esempio{titolo="Dos pendientes para la misma función de posición"}
La posición de un objeto está dada por $s(t)=(1\,\mathrm{m/s^2})t^2$ entre $0$ y $4\,\mathrm{s}$. En los tiempos $0$, $2$ y $4\,\mathrm{s}$, sus posiciones son $0$, $4$ y $16\,\mathrm{m}$, respectivamente. Durante los primeros dos segundos su velocidad media es de $\dfrac{4-0}{2-0}\,\mathrm{m/s}=2\,\mathrm{m/s}$. En los siguientes dos segundos es $\dfrac{16-4}{4-2}\,\mathrm{m/s}=6\,\mathrm{m/s}$. Los tiempos transcurridos son iguales y los desplazamientos difieren, y, por tanto, el gráfico tiene diferentes pendientes medias en los dos intervalos. Durante todo el intervalo, el desplazamiento es $16\,\mathrm{m}$ y el tiempo transcurrido es $4\,\mathrm{s}$. La velocidad media es $4\,\mathrm{m/s}$.

::grafico{curve="t,t^2,0,4" legenda="s=t^2" xmin=0 xmax=4.8 ymin=0 ymax=20 nomi="t,s" punti="0,0;2,4;4,16" segmenti="0,0,2,4;2,4,4,16" titolo="Posición s en metros y tiempo t en segundos. Las rectas secantes para los dos intervalos tienen pendientes de 2 y 6 metros por segundo."}
:::

:::osservazione{titolo="Velocidad y aceleración con signo"}
Una velocidad negativa indica movimiento opuesto a la dirección positiva elegida. Una aceleración promedio positiva significa que el valor de la velocidad aumenta durante el intervalo. Si la velocidad cambia de $-5$ a $-1\,\mathrm{m/s}$ en $2\,\mathrm{s}$, el cambio es $+4\,\mathrm{m/s}$ y la aceleración promedio es $2\,\mathrm{m/s^2}$. Dado que ambos valores de velocidad son negativos, la velocidad disminuye de $5$ a $1\,\mathrm{m/s}$. El signo de la velocidad y el signo de su cambio describen diferentes cosas, y, por tanto, pueden ser opuestas.
:::

## Áreas en una gráfica de velocidad en función del tiempo

:::definizione{#area titolo="Desplazamiento y distancia recorrida"}
En un gráfico de velocidad-tiempo, el **desplazamiento** entre dos veces es el área con signo entre el gráfico y el eje del tiempo. Una región por encima del eje contribuye positivamente y una región por debajo del eje contribuye negativamente. La **distancia recorrida** es la suma de los valores absolutos de estas áreas. La base de cada región tiene unidades de tiempo y su altura tiene unidades de velocidad, y, por tanto, su producto tiene unidades de longitud.

Para velocidad constante, la región es un rectángulo. Si la velocidad varía linealmente y sus valores inicial y final tienen el mismo signo, el desplazamiento es el tiempo transcurrido multiplicado por la media aritmética de las dos velocidades. Esto se deduce de la fórmula para el área de un trapezoide. Si el gráfico cruza el eje, dividir la región en el momento en que $v=0$ también nos permite encontrar la distancia recorrida.
:::

::::teorema{#spostamento-lineare titolo="Desplazamiento cuando la velocidad varía linealmente"}
Si, entre dos veces $t_1<t_2$, la velocidad varía linealmente de $v_1$ a $v_2$, el desplazamiento es
$$
\Delta s=\frac{v_1+v_2}{2}\,(t_2-t_1).
$$
La fórmula es válida para cualquier combinación de signos de las dos velocidades. Cuando $v_1$ y $v_2$ tienen el mismo signo, el objeto no invierte la dirección, y la distancia recorrida es $|\Delta s|$. Por ejemplo, una velocidad que disminuye de $5$ a $1\,\mathrm{m/s}$ en $3\,\mathrm{s}$ da un desplazamiento de $\dfrac{5+1}{2}\cdot 3\,\mathrm{m}=9\,\mathrm{m}$.

:::dimostrazione
La idea es calcular el área con signo entre el segmento de recta y el eje del tiempo. Sea $\Delta t=t_2-t_1$.

Si $v_1$ y $v_2$ no son negativos, comienza con el rectángulo de altura $v_1$. Sumar un triángulo si es $v_2>v_1$, o resta si es $v_2<v_1$. El triángulo tiene una altura $|v_2-v_1|$, y ambas formas tienen una base $\Delta t$. En cualquier caso, la zona es
$$
v_1\Delta t+\frac{(v_2-v_1)\Delta t}{2}=\frac{v_1+v_2}{2}\,\Delta t.
$$
Si ambas velocidades no son positivas, la región es la reflexión a través del eje del tiempo de la región para las velocidades $-v_1$ y $-v_2$. Por tanto, solo cambia el signo del área con signo, y la fórmula aún se mantiene.

Si es $v_1>0>v_2$, la velocidad es cero en el instante $t_0$ para el cual $t_0-t_1=\dfrac{v_1}{v_1-v_2}\Delta t$, y por consiguiente $t_2-t_0=\dfrac{-v_2}{v_1-v_2}\Delta t$. Los dos triángulos tienen las áreas $\dfrac{v_1(t_0-t_1)}{2}$ y $\dfrac{v_2(t_2-t_0)}{2}$ con signo, así que
$$
\Delta s=\frac{\Delta t}{2}\cdot\frac{v_1^2-v_2^2}{v_1-v_2}=\frac{v_1+v_2}{2}\,\Delta t,
$$
Porque $v_1^2-v_2^2=(v_1-v_2)(v_1+v_2)$. El caso $v_1<0<v_2$ sigue de la misma manera.
:::
::::

:::esempio{titolo="Dos regiones separadas por un cambio de sentido"}
La velocidad disminuye linealmente de $4\,\mathrm{m/s}$ a $-2\,\mathrm{m/s}$ entre $0$ y $6\,\mathrm{s}$. La pendiente es $-1\,\mathrm{m/s^2}$, y, por tanto, $v(t)=4\,\mathrm{m/s}-(1\,\mathrm{m/s^2})t$. La velocidad es cero en $t=4\,\mathrm{s}$. Antes de ese tiempo, la región es un triángulo de base $4\,\mathrm{s}$ y altura $4\,\mathrm{m/s}$. Después del cruce por cero, es un triángulo de base $2\,\mathrm{s}$ y altura geométrica $2\,\mathrm{m/s}$. Denotando las áreas sin signo por encima y por debajo del eje por $S_+$ y $S_-$, respectivamente, se obtiene

$$
\begin{aligned}
S_+ &= \frac{(4\,\mathrm{s})(4\,\mathrm{m/s})}{2}=8\,\mathrm{m},\\[6pt]
S_- &= \frac{(2\,\mathrm{s})(2\,\mathrm{m/s})}{2}=2\,\mathrm{m},\\[6pt]
\Delta s &= S_+-S_-=6\,\mathrm{m},\\[6pt]
d &= S_++S_-=10\,\mathrm{m}.
\end{aligned}
$$

Si la posición inicial es $3\,\mathrm{m}$, la posición final es $3\,\mathrm{m}+6\,\mathrm{m}=9\,\mathrm{m}$. La distancia de $10\,\mathrm{m}$ incluye el viaje en ambas direcciones.

::grafico{curve="t,4-t,0,6" legenda="v=4-t" xmin=-0.5 xmax=7 ymin=-3 ymax=5 nomi="t,v" punti="0,4;4,0;6,-2" area="4-x;0;0;4|0;4-x;4;6" segmenti="6,0,6,-2" titolo="La velocidad v en metros por segundo y el tiempo t en segundos. El triángulo debajo del eje hace una contribución negativa al desplazamiento."}
:::

:::osservazione{titolo="Cálculo de la velocidad media a partir del área"}
Una vez conocido el desplazamiento, dividiendo por el tiempo transcurrido da la velocidad media. En el ejemplo, es $\dfrac{6\,\mathrm{m}}{6\,\mathrm{s}}=1\,\mathrm{m/s}$. Cuando la velocidad varía linealmente durante un único intervalo, la velocidad media es igual a la media aritmética de las velocidades en los puntos finales. Para un gráfico con varios segmentos, agregue las contribuciones de cada segmento y luego divida por el tiempo total. Si un objeto mantiene una velocidad de $2\,\mathrm{m/s}$ para $1\,\mathrm{s}$ y luego de $6\,\mathrm{m/s}$ para $3\,\mathrm{s}$, los desplazamientos respectivos son $2$ y $18\,\mathrm{m}$. La velocidad media es, por tanto, $\dfrac{20\,\mathrm{m}}{4\,\mathrm{s}}=5\,\mathrm{m/s}$ porque el objeto pasa más tiempo a la velocidad más alta.
:::


:::esempio{titolo="Un segmento inclinado seguido de una parada"}
Un objeto tiene velocidad $6\,\mathrm{m/s}$ en el tiempo cero. Su velocidad disminuye linealmente, alcanzando cero en el tiempo $4\,\mathrm{s}$. Entre $4$ y $7\,\mathrm{s}$ el objeto permanece en reposo. Mientras que se ralentiza, el desplazamiento es el área del triángulo con la base $4\,\mathrm{s}$ y la altura $6\,\mathrm{m/s}$. Mientras está en reposo, el gráfico coincide con el eje y el área es cero. El desplazamiento es

$$
\Delta s=\frac{(4\,\mathrm{s})(6\,\mathrm{m/s})}{2}=12\,\mathrm{m}.
$$

La velocidad media durante los primeros cuatro segundos es $3\,\mathrm{m/s}$. En el intervalo completo es $\dfrac{12}{7}\,\mathrm{m/s}$. Los valores difieren porque el objeto alcanza su posición final después de cuatro segundos, pero el segundo promedio también incluye el tiempo pasado en reposo. En una gráfica de la posición en función del tiempo, la parada corresponde a un segmento horizontal a la altura de la posición en la que se detuvo el objeto, que puede ser distinta de cero.
:::

:::osservazione{titolo="Distancia, desplazamiento y dos tipos de promedio"}
La distancia recorrida dividida por el tiempo transcurrido da la velocidad media. El desplazamiento dividido por el tiempo transcurrido da la velocidad media con signo. Un objeto que viaja $5\,\mathrm{m}$ en una dirección y vuelve a su punto de partida a lo largo de la misma recta viaja una distancia total de $10\,\mathrm{m}$. Si el viaje tarda $4\,\mathrm{s}$, su velocidad media es $2{,}5\,\mathrm{m/s}$ y su velocidad media es cero. La velocidad media es igual al valor absoluto de la velocidad media cuando el objeto viaja en la misma dirección cada vez que se mueve.
:::


:::attenzione{titolo="Uso de unidades para interpretar un área"}
En un gráfico de posición-tiempo, el área bajo una curva tiene unidades de longitud por tiempo. Por ejemplo, una posición constante de $3\,\mathrm{m}$ por $2\,\mathrm{s}$ da un rectángulo de área $6\,\mathrm{m}\,\mathrm{s}$. El objeto permanece en la misma posición, y, por tanto, su desplazamiento es cero. En un gráfico de velocidad-tiempo, un rectángulo con altura $3\,\mathrm{m/s}$ y base $2\,\mathrm{s}$ tiene área $6\,\mathrm{m}$ y representa un desplazamiento. Por tanto, incluso antes de hacer el cálculo, podemos usar la cantidad en el eje vertical para determinar qué representa el área.
:::

:::osservazione{titolo="Comprobación de un área mediante la velocidad media"}
Si la velocidad permanece entre $2$ y $5\,\mathrm{m/s}$ para $4\,\mathrm{s}$, el desplazamiento se encuentra entre $8$ y $20\,\mathrm{m}$. Esto es debido a que la región bajo el gráfico contiene el rectángulo de altura $2\,\mathrm{m/s}$ y está contenida en el rectángulo de altura $5\,\mathrm{m/s}$. Esta comprobación da límites incluso cuando el gráfico está curvado y la forma exacta de la región es desconocida.
:::
