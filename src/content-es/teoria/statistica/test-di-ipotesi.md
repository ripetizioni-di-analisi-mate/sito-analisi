---
titolo: "Contrastes de hipótesis, potencia y chi cuadrado"
sommario: "De las hipótesis a la decisión estadística, con el estudio de la potencia, los contrastes para medias, proporciones y varianzas y el análisis de recuentos."
---

Una empresa afirma que sus componentes duran de media al menos $100$ horas. En una prueba con $16$ componentes, la duración media resulta ser de $96$ horas, con una desviación típica muestral de $8$ horas. La diferencia de $4$ horas puede indicar que la afirmación es falsa, pero también podría deberse únicamente a los componentes que han entrado en la muestra, ya que otra muestra daría otra media. Un contraste de hipótesis es una regla que se fija antes de examinar los datos y permite decidir si estos contradicen la afirmación. La regla se construye de forma que la probabilidad de rechazar una afirmación verdadera sea pequeña, por ejemplo, $0{,}05$. Con estos datos se rechaza la afirmación, como se verá en los cálculos de la sección sobre el contraste para una media.

En este capítulo calcularemos el umbral de la regla, por ejemplo, «se rechaza la afirmación si la media muestral es como máximo de $96{,}49$ horas», las probabilidades de que la regla dé lugar a un error y el valor p, es decir, la probabilidad de observar un resultado al menos tan alejado de lo que se afirma cuando la afirmación es verdadera. Las reglas se aplican a una media, a una proporción, como la de piezas defectuosas, a la comparación de dos grupos, a una varianza y a las tablas de recuentos.

Este capítulo forma parte de la inferencia estadística (capítulos 8-12). Utiliza la distribución de la media muestral del capítulo 8, las distribuciones normal, chi cuadrado y t de Student del capítulo 6 y los estadísticos de los intervalos de confianza del capítulo 10. En la última sección se muestra que un intervalo de confianza es el conjunto de valores que un contraste no rechaza. En el capítulo 12 se utiliza el mismo procedimiento para decidir si la pendiente de una recta de regresión es distinta de cero.

## Hipótesis y regla de decisión

:::definizione{#ipotesi titolo="Hipótesis nula e hipótesis alternativa"}

Una empresa afirma que la duración media de sus componentes es de $500$ horas. La duración media de todos los componentes fabricados es un parámetro que se denota por $\mu$ (se lee «mu»), y la empresa afirma que $\mu=500$. Antes de recoger los datos se formulan dos afirmaciones sobre el parámetro que se excluyen mutuamente. La **hipótesis nula** $H_0$ es la afirmación que se somete a prueba, en este caso $H_0:\mu=500$. La **hipótesis alternativa** $H_1$ reúne los valores que interesan para la pregunta de investigación, en este caso $H_1:\mu\ne500$. El contraste utiliza la muestra para decidir si se rechaza $H_0$ a favor de $H_1$.

En términos generales, sea $\theta$ (se lee «theta») el parámetro de un modelo probabilístico. La hipótesis nula afirma que $\theta$ pertenece a un conjunto $\Theta_0$ (theta mayúscula con subíndice cero) y la alternativa, que pertenece a un conjunto $\Theta_1$. Los dos conjuntos son disjuntos. En el ejemplo, $\Theta_0=\{500\}$.

La hipótesis nula se llama simple cuando determina una única distribución de la muestra y compuesta cuando admite más de una. Si las duraciones siguen una distribución normal con desviación típica conocida $\sigma=40$, la hipótesis $H_0:\mu=500$ fija una única distribución $N(500,40^2)$ y es simple. Si $\sigma$ es desconocida, la misma $H_0$ admite la distribución $N(500,\sigma^2)$ para cada $\sigma>0$ y es compuesta. También $H_0:\mu\le500$ es compuesta.

Dado un valor de referencia $\mu_0$, hay tres pares de hipótesis para una media.

- Para detectar una desviación en cualquiera de los dos sentidos, $H_0:\mu=\mu_0$ y $H_1:\mu\ne\mu_0$.
- Para detectar un aumento, $H_0:\mu\le\mu_0$ y $H_1:\mu>\mu_0$.
- Para detectar una disminución, $H_0:\mu\ge\mu_0$ y $H_1:\mu<\mu_0$.

La primera alternativa contiene valores a ambos lados de $\mu_0$ y se llama **bilateral**. Las otras dos se llaman unilaterales. El contraste correspondiente se denomina bilateral en el primer caso, unilateral superior si $H_1:\mu>\mu_0$ y unilateral inferior si $H_1:\mu<\mu_0$. El par elegido determina de qué lado quedan los resultados que llevan al rechazo.

Cuando $H_0$ incluye varios valores, como en $H_0:\mu\le\mu_0$, hay que calcular para cada uno la probabilidad de rechazar por error. El valor de la hipótesis nula más próximo a la alternativa, $\mu=\mu_0$, se llama frontera de la hipótesis nula. En el apartado sobre el nivel de significación veremos que en los contrastes unilaterales para una media basta con hacer el cálculo en la frontera.

:::

:::definizione{#regione-critica titolo="Estadístico de contraste y región crítica"}

Para contrastar $H_0:\mu\le50$ frente a $H_1:\mu>50$ con $25$ observaciones, una posible regla consiste en calcular la media muestral $\bar X$ y rechazar $H_0$ si $\bar X\ge53{,}29$. El número $53{,}29$ se deduce en la sección siguiente. Aquí $\bar X$ es el estadístico de contraste y los valores mayores o iguales que $53{,}29$ forman la región crítica.

Un **estadístico de contraste** $T$ es una función de la muestra. El valor $t_{\mathrm{obs}}$ (el subíndice indica «observado») se obtiene al introducir en la función los datos recogidos. La **región crítica**, o región de rechazo, es el conjunto $C$ de los valores de $T$ para los que la regla rechaza $H_0$. Se construye a partir de la distribución de $T$ bajo $H_0$, es decir, cuando $H_0$ es verdadera, incluyendo en $C$ los valores que se vuelven más probables cuando es verdadera $H_1$.

- Si los valores grandes de $T$ apuntan a $H_1$, como ocurre con $\bar X$ para un aumento de la media, se elige un umbral $c$ y se rechaza la hipótesis nula si $T\ge c$.
- Si los valores pequeños de $T$ apuntan a $H_1$, como ocurre con $\bar X$ para una disminución de la media, se rechaza la hipótesis nula si $T\le c$.
- Si $T$ tiene bajo $H_0$ una distribución simétrica respecto de cero y la alternativa es bilateral, se rechaza la hipótesis nula si $|T|\ge c$, es decir, si $T\le-c$ o $T\ge c$.

En los dos primeros casos, la región crítica es una cola de la distribución. En el tercero está formada por dos colas. Una vez calculado $t_{\mathrm{obs}}$, para tomar la decisión se comprueba si pertenece a $C$.

:::

:::esempio{titolo="La pregunta determina la dirección del contraste"}

Una duración media de al menos $500$ horas cumple el requisito de diseño. Si el estudio busca indicios de que se incumple el requisito, las hipótesis son $H_0:\mu\ge500$ y $H_1:\mu<500$ y se rechaza la hipótesis nula cuando la media muestral es pequeña. Una media muestral de $510$ horas queda del lado opuesto al que llevaría al rechazo, por lo que la regla no rechaza $H_0$.

La elección de la alternativa se deriva del requisito y se fija antes del muestreo. Si cada cola tiene probabilidad $0{,}05$ cuando $H_0$ es verdadera, quien elige la cola después de observar el signo del resultado rechaza la hipótesis siempre que el resultado cae en una de las dos colas. Por tanto, rechaza una hipótesis verdadera con probabilidad $0{,}05+0{,}05=0{,}10$, el doble de la declarada.

:::

## Errores y potencia

:::definizione{#errori titolo="Nivel de significación, error de tipo II y potencia"}

La regla del apartado anterior rechaza $H_0:\mu\le50$ si $\bar X\ge53{,}29$. Como la decisión se basa en una muestra, se pueden cometer dos tipos de errores.

- Si $\mu=50$, es decir, si $H_0$ es verdadera, una muestra puede dar $\bar X\ge53{,}29$ y la regla lleva al rechazo. Rechazar una hipótesis nula verdadera es un **error de tipo I**.
- Si $\mu=54$, es decir, si $H_1$ es verdadera, una muestra puede dar $\bar X<53{,}29$ y la regla no lleva al rechazo. No rechazar una hipótesis nula falsa es un error de tipo II.

Para cada valor $\theta$, la **función de potencia** $\pi(\theta)=P_\theta(T\in C)$ (se lee «pi de theta») es la probabilidad de que la regla rechace $H_0$ cuando el parámetro vale $\theta$. El subíndice de $P_\theta$ indica la distribución con la que se calcula la probabilidad. Para $\theta\in\Theta_0$, $\pi(\theta)$ es la probabilidad de cometer un error de tipo I. Para $\theta\in\Theta_1$, el rechazo es la decisión correcta y el error de tipo II tiene probabilidad $\beta(\theta)=1-\pi(\theta)$ (beta de theta). Con $\sigma=10$, el teorema siguiente da $\pi(50)=0{,}05$, $\pi(54)\approx0{,}639$ y, por tanto, $\beta(54)\approx0{,}361$.

Un contraste tiene **nivel de significación** $\alpha$ (se lee «alfa») si la probabilidad de error de tipo I no supera $\alpha$ para ningún valor de $H_0$.
$$
\sup_{\theta\in\Theta_0}\pi(\theta)\le\alpha.
$$
El símbolo $\sup$, llamado supremo, representa el menor número que es mayor o igual que todos los valores $\pi(\theta)$ con $\theta\in\Theta_0$. Cuando existe un máximo, el supremo coincide con él. El nivel, también llamado nivel de significación, se fija antes de recoger los datos. En los ejercicios suelen utilizarse $0{,}05$ y $0{,}01$. Si la probabilidad máxima de error de tipo I es estrictamente menor que $\alpha$, el contraste se llama conservador. Un ejemplo es el contraste para un recuento al final de esta sección, que para el nivel $0{,}05$ tiene una probabilidad máxima de $0{,}03125$.

Si $H_0:\mu\le50$ contiene varios valores, hay que comprobar el nivel para todos ellos. En el contraste para la media, la probabilidad de rechazo crece con $\mu$, como demuestra el siguiente teorema. Para $\mu=48$, por ejemplo, vale aproximadamente $0{,}004$, menos que $\pi(50)=0{,}05$. Por tanto, el máximo sobre $H_0$ se alcanza en la frontera $\mu=50$ y basta calcular allí la probabilidad de rechazo.

La probabilidad $\beta(\theta)$ depende del valor $\theta$ de la alternativa. Se tiene $\pi(52)\approx0{,}259$, por lo que, para una media verdadera de $52$, próxima a la frontera, la regla no lleva al rechazo en unas $74$ muestras de cada $100$. Para una media verdadera de $58$ se tiene $\pi(58)\approx0{,}991$. Del mismo modo, si para cierto valor de la alternativa un procedimiento lleva al rechazo en $84$ muestras de cada $100$ a largo plazo, su potencia en ese valor es $0{,}84$ y $\beta$ vale $0{,}16$. La potencia en un valor de la alternativa es, por tanto, la probabilidad de rechazar $H_0$ cuando la media verdadera es ese valor. En la observación sobre el tamaño muestral se elige $n$ de forma que la potencia alcance un valor prefijado.

:::

::::teorema{#potenza-z titolo="Potencia del contraste z unilateral superior"}

Sea $\bar X$ la media de $n$ observaciones independientes con distribución normal de media $\mu$ y desviación típica conocida $\sigma>0$. Sea $z_p$ el cuantil de orden $p$ de la normal estándar, es decir, el número que deja a su izquierda una probabilidad $p$ (capítulo 6), y sea $\Phi$ (fi mayúscula) la función de distribución de la normal estándar. Para contrastar $H_0:\mu\le\mu_0$ frente a $H_1:\mu>\mu_0$ al nivel $\alpha$, se rechaza $H_0$ si $\bar X\ge c$, donde se elige $c$ de modo que $P_{\mu_0}(\bar X\ge c)=\alpha$. La regla equivale a rechazar si $Z=\dfrac{(\bar X-\mu_0)\sqrt n}{\sigma}\ge z_{1-\alpha}$ y el contraste que utiliza este estadístico se llama **contraste z**. El umbral para la media y la potencia vienen dados por
$$
\begin{aligned}
c&=\mu_0+z_{1-\alpha}\frac{\sigma}{\sqrt n},\\[6pt]
\pi(\mu)&=1-\Phi\!\left(z_{1-\alpha}-
          \frac{(\mu-\mu_0)\sqrt n}{\sigma}\right).
\end{aligned}
$$

:::dimostrazione

Si $\mu=\mu_0$, la media $\bar X$ sigue una distribución normal de media $\mu_0$ y varianza $\dfrac{\sigma^2}{n}$ (capítulo 8), por lo que al tipificar se obtiene $P_{\mu_0}(\bar X\ge c)=1-\Phi\!\left(\dfrac{(c-\mu_0)\sqrt n}{\sigma}\right)$. Esta probabilidad vale $\alpha$ cuando $\dfrac{(c-\mu_0)\sqrt n}{\sigma}=z_{1-\alpha}$ y al despejar $c$ se obtiene el umbral. Al restar $\mu_0$ en $\bar X\ge c$ y multiplicar por el número positivo $\dfrac{\sqrt n}{\sigma}$, la desigualdad se convierte en $Z\ge z_{1-\alpha}$.

Para calcular la potencia se mantiene el umbral $c$ y se utiliza la distribución de $\bar X$ cuando la media es $\mu$. Como $\dfrac{(\bar X-\mu)\sqrt n}{\sigma}$ sigue una distribución normal estándar,
$$
P_\mu(\bar X\ge c)=1-\Phi\!\left(\frac{(c-\mu)\sqrt n}{\sigma}\right).
$$
Al sustituir $c$ se obtiene $\dfrac{(c-\mu)\sqrt n}{\sigma}=z_{1-\alpha}-\dfrac{(\mu-\mu_0)\sqrt n}{\sigma}$, que es la fórmula buscada. Al aumentar $\mu$, el argumento de $\Phi$ disminuye y $\Phi$ es creciente, por lo que la potencia crece con $\mu$. El máximo de $\pi(\mu)$ para $\mu\le\mu_0$ es, por tanto, $\pi(\mu_0)=\alpha$.

:::

El teorema da el umbral a partir del nivel elegido y la probabilidad de rechazo para cada valor de la media. En los dos apartados siguientes calcularemos esta probabilidad con datos numéricos.

::::

:::esempio{titolo="Un umbral, dos distribuciones muestrales"}

Con $\mu_0=50$, $\sigma=10$, $n=25$ y $\alpha=0{,}05$ se tiene $\dfrac{\sigma}{\sqrt n}=2$. Como $z_{0{,}95}\approx1{,}645$, el umbral para la media es $c\approx50+1{,}645\cdot2=53{,}29$. Si $\mu=54$, el umbral tipificado respecto de $54$ es $\dfrac{53{,}29-54}{2}\approx-0{,}355$. La probabilidad de rechazo es, por tanto, $1-\Phi(-0{,}355)\approx0{,}639$.

::grafico{f="exp(-x^2/2)/sqrt(2*PI);exp(-(x-2)^2/2)/sqrt(2*PI)" area="exp(-(x-2)^2/2)/sqrt(2*PI);0;1.645;5.5" segmenti="1.645,0,1.645,0.375" etichette="1.645,-0.072,c" xmin=-4 xmax=5.5 ymin=-0.095 ymax=0.48 nomi="z,y" legenda="\mu=50;\mu=54" titolo="Umbral en la escala de Z y área de rechazo bajo la hipótesis alternativa."}

En la escala de $Z$, los centros de las dos distribuciones son $0$ y $\dfrac{54-50}{2}=2$ y el umbral es el mismo en ambos casos. Al reducir $\alpha$ a $0{,}01$ con $n=25$, el umbral pasa a ser $50+2{,}326\cdot2\approx54{,}65$ y la potencia en $\mu=54$ baja a aproximadamente $0{,}372$. Para un mismo nivel, aumentar $n$ reduce el error estándar $\dfrac{\sigma}{\sqrt n}$, es decir, la desviación típica de la media muestral, y las dos distribuciones se solapan menos.

:::

:::osservazione{titolo="Tamaño muestral para una potencia dada"}

Se desea que el contraste z unilateral superior detecte un aumento $\delta=\mu-\mu_0>0$ (se lee «delta») con una potencia de al menos $1-\beta_\star$. Según el teorema, esto ocurre si $1-\Phi\!\left(z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\right)\ge1-\beta_\star$, es decir, si $\Phi\!\left(z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\right)\le\beta_\star$. Como $\Phi$ es creciente, la condición equivale a $z_{1-\alpha}-\dfrac{\delta\sqrt n}{\sigma}\le z_{\beta_\star}$. Por la simetría de la normal, $z_{\beta_\star}=-z_{1-\beta_\star}$, de modo que
$$
\frac{\delta\sqrt n}{\sigma}\ge z_{1-\alpha}+z_{1-\beta_\star}.
$$
Se despeja $\sqrt n$. Si $\alpha$ y $\beta_\star$ son menores que $0{,}5$, los dos cuantiles son positivos, por lo que se elevan al cuadrado ambos miembros y se redondea al entero superior.

Por ejemplo, con $\delta=4$, $\sigma=10$, $\alpha=0{,}05$ y una potencia mínima de $0{,}80$, se tiene $z_{0{,}95}\approx1{,}645$ y $z_{0{,}80}\approx0{,}842$, cuya suma es $2{,}487$. Por tanto, $\sqrt n\ge2{,}487\cdot\dfrac{10}{4}$ y $n\ge(2{,}487\cdot 2{,}5)^2\approx38{,}66$, por lo que se necesitan al menos $39$ observaciones. El umbral para $n$ es proporcional a $\dfrac{1}{\delta^2}$. Así, si la diferencia que se quiere detectar se reduce a la mitad y los demás datos permanecen fijos, el umbral teórico para $n$ se cuadruplica.

Con $n=39$, la potencia en $\mu=54$ es $1-\Phi\!\left(1{,}645-\dfrac{4\sqrt{39}}{10}\right)=1-\Phi(-0{,}853)\approx0{,}803$, mientras que con $n=25$ es aproximadamente $0{,}639$. Las dos funciones de potencia valen $0{,}05$ en $\mu=50$ porque el nivel fija el umbral.

::grafico{f="1/(1+exp(1.5976*(1.6449-(x-50)/2)*(1+0.04417*(1.6449-(x-50)/2)^2)));1/(1+exp(1.5976*(1.6449-(x-50)*0.6245)*(1+0.04417*(1.6449-(x-50)*0.6245)^2)))" punti="50,0.05,pieno;54,0.639,pieno;54,0.803,pieno" segmenti="54,0,54,0.803;44,0.8,54,0.8" etichette="54.5,0.58,0,639;51.7,0.87,0,803" xmin=43.3 xmax=62 ymin=-0.1 ymax=1.12 nomi="μ,π" legenda="n=25;n=39" titolo="Funciones de potencia del contraste con $\mu_0=50$, $\sigma=10$ y $\alpha=0{,}05$. En $\mu=54$, la potencia pasa de $0{,}639$ con $n=25$ a $0{,}803$ con $n=39$."}

:::

:::esempio{titolo="Nivel efectivo con un recuento discreto"}

Sea $X$ el número de éxitos en cinco ensayos independientes. Para $H_0:p=\dfrac12$ frente a $H_1:p>\dfrac12$, el contraste unilateral superior lleva al rechazo si $X=5$. Bajo $H_0$, la probabilidad de rechazo es $\left(\dfrac12\right)^5=\dfrac1{32}$, es decir, $0{,}03125$. Si se ampliara la región de rechazo para incluir cuatro éxitos, se añadirían las cinco secuencias con un solo fracaso, cada una de probabilidad $\dfrac1{32}$, y la probabilidad aumentaría a $\dfrac6{32}=0{,}1875$. De las dos regiones consideradas, solo la primera tiene un nivel de significación que no supera $0{,}05$.

La probabilidad de rechazo bajo $H_0$ de la regla elegida, $0{,}03125$, se llama nivel efectivo. Con un recuento, la región crítica se amplía incorporando un valor cada vez, por lo que el nivel efectivo cambia a saltos y en este caso no vale exactamente $0{,}05$. El contraste es conservador. Bajo la alternativa $p=\dfrac34$, la misma región tiene potencia $\left(\dfrac34\right)^5\approx0{,}2373$. En ambos cálculos se suman las probabilidades de la misma región crítica utilizando la distribución binomial (capítulo 5) para el valor de $p$ indicado.

::grafico{xmin=-0.7 xmax=5.8 ymin=-0.045 ymax=0.45 nomi="x,P" poligoni="4.62,0 4.62,0.03125 4.98,0.03125 4.98,0;5.02,0 5.02,0.2373 5.38,0.2373 5.38,0" linee="-0.38,0 -0.38,0.03125 -0.02,0.03125 -0.02,0;0.62,0 0.62,0.15625 0.98,0.15625 0.98,0;1.62,0 1.62,0.3125 1.98,0.3125 1.98,0;2.62,0 2.62,0.3125 2.98,0.3125 2.98,0;3.62,0 3.62,0.15625 3.98,0.15625 3.98,0;4.62,0 4.62,0.03125 4.98,0.03125 4.98,0;0.02,0 0.02,0.00098 0.38,0.00098 0.38,0;1.02,0 1.02,0.01465 1.38,0.01465 1.38,0;2.02,0 2.02,0.08789 2.38,0.08789 2.38,0;3.02,0 3.02,0.26367 3.38,0.26367 3.38,0;4.02,0 4.02,0.39551 4.38,0.39551 4.38,0;5.02,0 5.02,0.2373 5.38,0.2373 5.38,0" etichette="4.5,0.065,0,031;4.95,0.27,0,237" titolo="Para cada valor de $X$, a la izquierda se representa la probabilidad con $p=\dfrac{1}{2}$ y a la derecha, la probabilidad con $p=\dfrac{3}{4}$. Las barras de color forman la región crítica $X=5$, con probabilidad $0{,}031$ bajo $H_0$ y $0{,}237$ bajo la alternativa."}

:::

## Valor p y significación estadística

:::definizione{#p-value titolo="Valor p y ordenación de los resultados"}

En el contraste de $H_0:\mu\le50$ con error estándar $2$ se observa $\bar x=54{,}5$, por lo que $z_{\mathrm{obs}}=\dfrac{54{,}5-50}{2}=2{,}25$. Si se cumpliera $\mu=50$, la probabilidad de obtener un valor de $Z$ mayor o igual que $2{,}25$ sería $1-\Phi(2{,}25)\approx0{,}012$, es decir, aproximadamente $1$ muestra de cada $100$.

El **valor p** es la probabilidad, calculada suponiendo verdadera la hipótesis nula, de obtener un resultado al menos tan desfavorable para $H_0$ como el observado $t_{\mathrm{obs}}$. Qué resultados se consideran al menos tan desfavorables depende de la alternativa, es decir, de la ordenación de los resultados elegida para el contraste. Para la alternativa superior se toman los valores $T\ge t_{\mathrm{obs}}$, para la inferior, los valores $T\le t_{\mathrm{obs}}$ y para la bilateral con $T$ de distribución simétrica, los valores $|T|\ge|t_{\mathrm{obs}}|$. Si la hipótesis nula admite varias distribuciones, se toma el máximo, o el supremo, de esta probabilidad sobre los valores del parámetro incluidos en la hipótesis nula. En los contrastes unilaterales para una media, el máximo se alcanza en la frontera, como ocurre con el nivel de significación.

Para un estadístico con distribución normal estándar bajo $H_0$ y un valor observado $z_{\mathrm{obs}}$, se aplican las siguientes fórmulas.
- $p=1-\Phi(z_{\mathrm{obs}})$ para la alternativa superior.
- $p=\Phi(z_{\mathrm{obs}})$ para la alternativa inferior.
- $p=2[1-\Phi(|z_{\mathrm{obs}}|)]$ para el contraste bilateral simétrico.

Se rechaza $H_0$ si $p\le\alpha$ y, en este caso, se dice que el resultado es **significativo** al nivel $\alpha$. En el ejemplo, $p\approx0{,}012$, por lo que el resultado es significativo al nivel $0{,}05$ y no lo es al nivel $0{,}01$. En los contrastes continuos que se estudian aquí, el valor p es el menor nivel para el que el resultado observado lleva al rechazo. Por tanto, a partir del valor p se deduce la decisión para cualquier nivel.

Si solo se conocen algunos cuantiles, la comparación permite situar el valor p entre dos niveles. Por ejemplo, $z_{\mathrm{obs}}=2{,}2$ supera $z_{0{,}975}\approx1{,}96$ y es menor que $z_{0{,}995}\approx2{,}576$, de modo que el contraste bilateral lleva al rechazo al nivel $0{,}05$, pero no al nivel $0{,}01$. El valor p bilateral está, por tanto, entre $0{,}01$ y $0{,}05$. El cálculo da aproximadamente $0{,}028$.

:::

:::esempio{titolo="Una cola y dos colas para la misma observación"}

Se observa $z_{\mathrm{obs}}=-2$. Como $\Phi(-2)\approx0{,}02275$, el valor p es aproximadamente $0{,}02275$ para la alternativa inferior, $0{,}97725$ para la superior y $0{,}04550$ para la bilateral. En el caso bilateral, los resultados al menos igual de extremos son los que quedan a la izquierda de $-2$ y a la derecha de $2$. Como la normal estándar es simétrica, las dos áreas son iguales y el valor p es el doble de una de ellas. En la figura, $\varphi(z)$ (se lee «fi») es la densidad de la normal estándar.

::grafico{f="exp(-x^2/2)/sqrt(2*PI)" area="exp(-x^2/2)/sqrt(2*PI);0;-4.5;-2|exp(-x^2/2)/sqrt(2*PI);0;2;4.5" segmenti="-2,0,-2,0.054;2,0,2,0.054" xmin=-4.5 xmax=4.5 ymin=-0.06 ymax=0.46 nomi="z,y" legenda="\varphi(z)" titolo="Las dos colas coloreadas contribuyen al valor p bilateral para un valor observado de z igual a −2."}

:::

:::attenzione{titolo="El valor p depende del modelo bajo la hipótesis nula"}

Un valor p igual a $0{,}04$ no asigna a la hipótesis nula una probabilidad del $4\%$. El cálculo supone que la distribución bajo la hipótesis nula es la verdadera y proporciona la probabilidad de un conjunto de resultados muestrales.

Además, un valor p pequeño no indica por sí solo que la diferencia sea grande. Una diferencia observada de $1$ gramo con error estándar $1$ da $z_{\mathrm{obs}}=1$ y un valor p bilateral de aproximadamente $0{,}317$. Con un error estándar de $0{,}25$, es decir, con una muestra $16$ veces mayor, da $z_{\mathrm{obs}}=4$ y un valor p de aproximadamente $0{,}00006$. Para evaluar la importancia práctica de $1$ gramo se tienen en cuenta la estimación, su incertidumbre y la unidad de medida.

Si el contraste da $p=0{,}18$ al nivel $0{,}05$, el hecho de no rechazar la hipótesis nula no demuestra que $H_0$ sea verdadera. Con una muestra pequeña, la potencia para detectar diferencias pequeñas es baja y en muchas muestras la regla no lleva al rechazo aunque la diferencia exista.

:::

## Contraste para una media

::::teorema{#media titolo="Distribuciones de los contrastes z y t para una media bajo la hipótesis nula"}

Sean $X_1,\ldots,X_n$ observaciones independientes con distribución $N(\mu,\sigma^2)$, $\sigma>0$. Bajo $H_0:\mu=\mu_0$, si $\sigma$ es conocida, el estadístico
$$
Z=\frac{(\bar X-\mu_0)\sqrt n}{\sigma}
$$
sigue una distribución normal estándar. Si $\sigma$ es desconocida y $n\ge2$, se utiliza la desviación típica muestral corregida $S$, es decir, la raíz cuadrada de la varianza muestral con divisor $n-1$. Entonces
$$
T=\frac{(\bar X-\mu_0)\sqrt n}{S}\sim t_{n-1},
$$
donde $t_{n-1}$ es la distribución t de Student con $n-1$ grados de libertad (capítulo 6). El contraste que utiliza $T$ se llama contraste t. Así, el teorema proporciona la distribución de referencia para una media, que es la normal cuando $\sigma$ es conocida y la t cuando $\sigma$ se estima a partir de los datos.

:::dimostrazione

Bajo $H_0$, la media muestral sigue una distribución normal de media $\mu_0$ y varianza $\dfrac{\sigma^2}{n}$ y al tipificar se obtiene la distribución de $Z$. Además, para una muestra normal, $\bar X$ es independiente de $S^2$ y $U=\dfrac{(n-1)S^2}{\sigma^2}$ sigue una distribución chi cuadrado con $n-1$ grados de libertad (capítulo 8). Al dividir el numerador y el denominador de $T$ entre $\sigma$ se obtiene $T=\dfrac{Z}{\sqrt{\dfrac{U}{n-1}}}$. Por definición, el cociente entre una normal estándar y la raíz cuadrada del cociente entre una chi cuadrado independiente y su número de grados de libertad sigue una distribución t de Student con esos mismos grados de libertad.

:::

::::

:::osservazione

Se denota por $t_{\nu,p}$ el cuantil de orden $p$ de la t de Student con $\nu$ (se lee «nu») grados de libertad. En el contraste bilateral se rechaza la hipótesis nula si $|t_{\mathrm{obs}}|\ge t_{\nu,1-\frac{\alpha}{2}}$, para la alternativa superior si $t_{\mathrm{obs}}\ge t_{\nu,1-\alpha}$ y para la inferior si $t_{\mathrm{obs}}\le t_{\nu,\alpha}$. Las mismas reglas se aplican con los cuantiles $z_p$ en el contraste z. Los umbrales de la t son mayores porque tienen en cuenta la variabilidad adicional que introduce la estimación de $\sigma$. Por ejemplo, con $15$ grados de libertad se tiene $t_{15,0{,}975}\approx2{,}131$ frente a $z_{0{,}975}\approx1{,}96$.

Si las observaciones no son normales, pero son independientes e idénticamente distribuidas, con varianza positiva y finita, para $n$ grande el estadístico $T$ tiene bajo $H_0$ una distribución aproximadamente normal estándar. Lo garantizan el teorema central del límite (capítulo 8) y la consistencia de $S$, es decir, el hecho de que $S$ se aproxima a $\sigma$ a medida que crece $n$ (capítulo 9). El tamaño que debe alcanzar $n$ depende de la forma de la distribución. Una distribución muy asimétrica requiere más observaciones que una casi simétrica.

:::

:::esempio{titolo="Una media observada por debajo del valor de referencia"}

Con $16$ observaciones normales se obtiene $\bar x=96$, $s=8$ y se contrasta $H_0:\mu\ge100$ frente a $H_1:\mu<100$. El error estándar estimado vale $\dfrac{8}{\sqrt{16}}=2$, por lo que $t_{\mathrm{obs}}=\dfrac{96-100}{2}=-2$. Al nivel $0{,}05$, el umbral inferior es $t_{15,0{,}05}\approx-1{,}753$. Como $-2<-1{,}753$, se rechaza $H_0$. Con una alternativa bilateral al mismo nivel, se compararían $|t_{\mathrm{obs}}|=2$ y $t_{15,0{,}975}\approx2{,}131$ y no se rechazaría la hipótesis nula.

::grafico{f="0.39235316*(1+x^2/15)^(-8)" area="0.39235316*(1+x^2/15)^(-8);0;-4.4;-1.753" segmenti="-1.753,0,-1.753,0.08834" punti="-2,0,pieno" xmin=-4.4 xmax=4.4 ymin=-0.06 ymax=0.45 nomi="t,f" legenda="t_{15}" titolo="El valor observado es −2. Está a la izquierda del umbral −1,753, en la región de rechazo del contraste unilateral."}

:::

## Proporciones y comparación de muestras

:::definizione{#proporzioni titolo="Contraste de puntuación para una o dos proporciones"}

Al lanzar una moneda $100$ veces se obtienen $60$ caras. Si la moneda está equilibrada, la proporción de caras $\widehat p$ tiene media $0{,}5$ y desviación típica $\sqrt{\dfrac{0{,}5\cdot0{,}5}{100}}=0{,}05$, por lo que la desviación $0{,}10$ equivale a $2$ desviaciones típicas y el valor p bilateral es $2[1-\Phi(2)]\approx0{,}046$.

En $n$ ensayos de Bernoulli independientes con probabilidad de éxito $p$, sea $X$ el número de éxitos y sea $\widehat p=\dfrac{X}{n}$. Bajo $H_0:p=p_0$, con $0<p_0<1$, la varianza de $\widehat p$ es $\dfrac{p_0(1-p_0)}{n}$. El **contraste de puntuación** tipifica la desviación utilizando esta varianza, calculada con el valor $p_0$ de la hipótesis nula.
$$
Z=\frac{\widehat p-p_0}{\sqrt{\dfrac{p_0(1-p_0)}{n}}}.
$$
Por el teorema central del límite, la distribución de $Z$ bajo la hipótesis nula se aproxima mediante la normal estándar si los recuentos esperados $np_0$ y $n(1-p_0)$ son suficientemente grandes. En los ejercicios se exige que ambos sean al menos $5$. Con $p_0=0{,}04$, por ejemplo, se necesitan al menos $125$ ensayos porque $0{,}04\cdot125=5$.

Cuando no se cumple alguna de las dos condiciones, el valor p se calcula de forma exacta con la distribución $X\sim\operatorname{Bin}(n,p_0)$ (capítulo 5). En el contraste binomial bilateral, dos criterios habituales dan en algunos casos valores p distintos. Con $n=10$, $p_0=0{,}3$ y $X=0$ se tiene $P(X=0)=0{,}7^{10}\approx0{,}0282$.

- Al duplicar la probabilidad de la cola más pequeña se obtiene $p\approx0{,}0565$.
- Al sumar las probabilidades de los resultados cuya probabilidad no supera la del resultado observado, es decir, $X=0$ y $X\ge7$, se obtiene $p\approx0{,}0282+0{,}0106=0{,}0388$.

Al nivel $0{,}05$, el primer criterio no lleva al rechazo y el segundo sí, por lo que se debe especificar el criterio.

Con dos muestras de Bernoulli independientes, de tamaños $n_1,n_2$ y con recuentos $x_1,x_2$, la hipótesis $H_0:p_1=p_2$ afirma que las proporciones son iguales sin especificar cuánto valen. Si $H_0$ es verdadera, los $n_1+n_2$ ensayos tienen la misma probabilidad de éxito, por lo que se estima mediante la proporción combinada $\widehat p_{\mathrm c}=\dfrac{x_1+x_2}{n_1+n_2}$, en la que cada observación tiene el mismo peso. Si $\widehat p_{\mathrm c}$ pertenece a $(0,1)$ y los recuentos esperados son adecuados, se utiliza
$$
Z=\frac{\widehat p_1-\widehat p_2}
{\sqrt{\widehat p_{\mathrm c}(1-\widehat p_{\mathrm c})
       \left(\frac1{n_1}+\frac1{n_2}\right)}}.
$$
Por ejemplo, con $60$ éxitos en $100$ ensayos y $20$ en $50$, la estimación común es $\dfrac{80}{150}\approx0{,}533$. El denominador vale $\sqrt{0{,}533\cdot0{,}467\cdot\left(\dfrac1{100}+\dfrac1{50}\right)}\approx0{,}0864$, por lo que $Z\approx\dfrac{0{,}60-0{,}40}{0{,}0864}\approx2{,}31$.

:::

:::definizione{#confronto-medie titolo="Contraste de Welch y contraste t para muestras apareadas"}

Se comparan las medias $\mu_1,\mu_2$ de dos poblaciones con varianzas desconocidas, por ejemplo, las puntuaciones de dos clases. Se utilizan dos muestras independientes con $n_1,n_2\ge2$ observaciones, medias muestrales $\bar X_1,\bar X_2$ y varianzas muestrales corregidas $S_1^2,S_2^2$. La hipótesis nula es $H_0:\mu_1-\mu_2=\Delta_0$ (delta cero), por lo general con $\Delta_0=0$. La cantidad $V_i=\dfrac{S_i^2}{n_i}$, para $i=1,2$, es la varianza estimada de la media del grupo $i$ y, por la independencia de los grupos, la varianza estimada de la diferencia de las medias es $V_1+V_2$. El **estadístico de Welch** y sus grados de libertad aproximados son
$$
T_W=\frac{\bar X_1-\bar X_2-\Delta_0}{\sqrt{V_1+V_2}},
\qquad
\nu=\frac{(V_1+V_2)^2}{\frac{V_1^2}{n_1-1}+\frac{V_2^2}{n_2-1}}.
$$
El contraste utiliza como referencia la distribución t de Student con el valor observado de $\nu$, que no tiene por qué ser entero. Para muestras normales, esta aproximación es precisa incluso con varianzas distintas. Con datos no normales se utiliza para muestras grandes, en virtud del teorema central del límite.

Si las dos mediciones corresponden a la misma unidad, los dos grupos no son independientes. Por ejemplo, una pieza de mayor grosor que las demás antes de un tratamiento sigue siendo más gruesa que las demás después. Se calculan entonces las diferencias $D_i=X_{1i}-X_{2i}$, eligiendo el signo según la pregunta. Se denota por $\mu_D$ (mu con subíndice D) la media de las diferencias en la población, por $\bar D$ su media muestral y por $S_D$ su desviación típica muestral corregida. Para $H_0:\mu_D=\Delta_0$, el **contraste t para muestras apareadas** utiliza
$$
T=\frac{(\bar D-\Delta_0)\sqrt n}{S_D},
$$
donde $n$ es el número de pares. Si las diferencias son independientes entre pares y siguen una distribución normal con varianza positiva, $T$ tiene bajo $H_0$ una distribución t con $n-1$ grados de libertad de forma exacta. La varianza utilizada es la de las diferencias, que se calcula a partir de las propias diferencias y, por tanto, ya tiene en cuenta la relación entre las dos mediciones de una misma unidad.

:::

:::esempio{titolo="Dos mediciones sobre una misma unidad"}

Se mide el grosor de nueve piezas antes y después de un tratamiento. Al definir $D$ como el grosor posterior menos el grosor anterior, se obtienen $\bar d=0{,}6$ y $s_D=0{,}9$ en la misma unidad de medida. Se contrasta $H_0:\mu_D\le0$ frente a $H_1:\mu_D>0$. El error estándar estimado de las diferencias es $\dfrac{0{,}9}{\sqrt9}=0{,}3$ y el estadístico observado vale $\dfrac{0{,}6}{0{,}3}=2$. Si las diferencias son normales y los pares son independientes, la distribución de referencia es $t_8$. El cuantil $t_{8,0{,}95}\approx1{,}860$ es menor que $2$, por lo que el contraste lleva al rechazo al nivel $0{,}05$. La unidad de muestreo es la pieza y el tamaño muestral es nueve, aunque haya dieciocho mediciones.

:::

:::esempio{titolo="Grados de libertad en el contraste de Welch"}

Dos grupos independientes de nueve observaciones normales dan medias muestrales $31$ y $26$ y desviaciones típicas corregidas $6$ y $3$. Se contrasta la igualdad de las medias frente a una alternativa bilateral. Las varianzas estimadas de las medias son $\dfrac{36}{9}=4$ y $\dfrac{9}{9}=1$, por lo que $t_W=\dfrac{5}{\sqrt5}\approx2{,}236$. La fórmula de $\nu$ da
$$
\nu=\frac{(4+1)^2}{\frac{4^2}{8}+\frac{1^2}{8}}
=\frac{200}{17}\approx11{,}765.
$$
El cuantil de orden $0{,}975$ de la distribución t de referencia es aproximadamente $2{,}184$. Como $2{,}236\ge2{,}184$, el valor observado lleva al rechazo al nivel $0{,}05$. Los grados de libertad son inferiores a $9+9-2=16$, los grados de libertad del contraste con varianza combinada (capítulo 10), porque la mayor incertidumbre de la primera media influye en el cálculo de $\nu$.

::grafico{f="0.3905641*(1+x^2/11.7647)^(-6.382353)" area="0.3905641*(1+x^2/11.7647)^(-6.382353);0;-4.5;-2.184|0.3905641*(1+x^2/11.7647)^(-6.382353);0;2.184;4.5" segmenti="-2.184,0,-2.184,0.0445;2.184,0,2.184,0.0445" punti="2.236,0,pieno" etichette="2.5,0.09,2,236" xmin=-4.5 xmax=4.5 ymin=-0.06 ymax=0.45 nomi="t,f" legenda="t_{11{,}765}" titolo="Densidad t con $\nu\approx11{,}765$ grados de libertad. Las colas más allá de $-2{,}184$ y $2{,}184$ tienen un área de $0{,}025$ cada una y el valor observado $2{,}236$ se encuentra en la cola derecha."}

:::

## Bondad de ajuste e independencia

:::definizione{#chi-quadrato titolo="Estadístico de Pearson y frecuencias esperadas"}

En $90$ ensayos independientes, cada resultado pertenece a una de tres categorías, a las que la hipótesis nula asigna probabilidades $\dfrac12$, $\dfrac13$ y $\dfrac16$. Bajo $H_0$ se esperan, por tanto, $45$, $30$ y $15$ resultados, mientras que se observan $50$, $25$ y $15$. Las desviaciones $5$, $-5$ y $0$ se resumen en un solo número.

Se denotan por $O_j$ las frecuencias observadas y por $E_j>0$ las frecuencias esperadas bajo la hipótesis nula. El **estadístico chi cuadrado de Pearson** es
$$
Q=\sum_j\frac{(O_j-E_j)^2}{E_j}.
$$
Cada sumando es el cuadrado de la diferencia entre un recuento y su valor esperado, dividido entre el valor esperado. En el ejemplo, $Q=\dfrac{25}{45}+\dfrac{25}{30}+0\approx1{,}39$. La suma aumenta cuando crece la magnitud de las desviaciones, sea cual sea su signo, por lo que el contraste utiliza la cola derecha.

En el **contraste de bondad de ajuste** se compara la distribución de las observaciones en $k$ categorías con las probabilidades teóricas $p_1,\ldots,p_k$. Para $n$ unidades independientes y categorías mutuamente excluyentes y exhaustivas, es decir, tales que cada unidad pertenece a una y solo una categoría, se toma $E_j=np_j$. Con probabilidades fijas y positivas, para $n$ grande la distribución de $Q$ bajo $H_0$ es aproximadamente chi cuadrado con $k-1$ grados de libertad (capítulo 6). La restricción $\sum_jO_j=n$ resta un grado de libertad porque, conocidos $k-1$ recuentos, el último se deduce por diferencia, como en $90-50-25=15$. Si las $p_j$ dependen de $d$ parámetros estimados a partir de los mismos recuentos por máxima verosimilitud (capítulo 9), cada estimación resta otro grado de libertad y se utilizan $k-1-d$. Por ejemplo, para contrastar una distribución de Poisson con media estimada a partir de los datos de $5$ categorías se utilizan $5-1-1=3$ grados de libertad.

En el ejemplo hay $3-1=2$ grados de libertad. Si se denota por $\chi^2_{\nu,p}$ el cuantil de orden $p$ de la chi cuadrado con $\nu$ grados de libertad, se tiene $\chi^2_{2,0{,}95}\approx5{,}991$. Como $1{,}39<5{,}991$, al nivel $0{,}05$ no se rechaza $H_0$.

:::

:::definizione{#indipendenza titolo="Contraste de independencia en una tabla"}

Dos grupos de $40$ unidades presentan $30$ y $10$ éxitos, respectivamente, y se desea saber si la proporción de éxitos depende del grupo. Los datos forman una tabla de doble entrada (capítulo 1) y el cálculo se presenta en el ejemplo siguiente. En una tabla con $r$ filas y $c$ columnas se denota por $n_{i\cdot}$ el total de la fila $i$, por $n_{\cdot j}$ el total de la columna $j$ y por $n$ el tamaño muestral total. Bajo la hipótesis de independencia, la probabilidad de una celda es el producto de las probabilidades de su fila y de su columna (capítulo 4). Al estimar estas probabilidades mediante las proporciones marginales $\dfrac{n_{i\cdot}}{n}$ y $\dfrac{n_{\cdot j}}{n}$ y multiplicar por $n$ se obtiene
$$
E_{ij}=n\frac{n_{i\cdot}}n\frac{n_{\cdot j}}n
=\frac{n_{i\cdot}n_{\cdot j}}n.
$$
El estadístico de Pearson se obtiene sumando las contribuciones de todas las celdas. Se requiere que las unidades sean independientes, los totales de filas y columnas sean positivos, las frecuencias esperadas sean adecuadas y no haya ceros estructurales. Esto último significa que no haya celdas necesariamente vacías por su propia definición, como la que combina «está matriculado en el primer curso» y «se ha presentado a un examen del tercer curso». En estas condiciones, la distribución de referencia es aproximadamente chi cuadrado con $(r-1)(c-1)$ grados de libertad. Hay $(r-1)(c-1)$ grados de libertad porque, una vez fijados los totales, bastan las celdas de las primeras $r-1$ filas y las primeras $c-1$ columnas para reconstruir la tabla. Las demás se deducen por diferencia.

:::

:::esempio{titolo="Independencia en una tabla de dos por dos"}

En dos grupos de $40$ unidades se observan $30$ y $10$ éxitos, respectivamente. El total de la columna de éxitos es $40$ de $80$, por lo que el número esperado de éxitos en cada fila es $\dfrac{40\cdot40}{80}=20$. El número esperado de fracasos también vale $20$ en cada fila. Las cuatro desviaciones en valor absoluto son iguales a $10$, de modo que $Q=4\cdot\dfrac{100}{20}=20$. Hay $(2-1)(2-1)=1$ grados de libertad. Como $\chi^2_{1,0{,}95}\approx3{,}841$ y $20>3{,}841$, se rechaza la hipótesis de independencia al nivel $0{,}05$.

::grafico{f="exp(-x/2)/sqrt(2*PI*x)" area="exp(-x/2)/sqrt(2*PI*x);0;3.841;22" segmenti="3.841,0,3.841,0.0298" punti="20,0,pieno" etichette="3.2,0.1,3,841;19.2,0.06,Q = 20" xmin=-0.6 xmax=22 ymin=-0.06 ymax=0.62 nomi="q,f" legenda="\chi^2_{1}" titolo="Densidad chi cuadrado con un grado de libertad. La región de rechazo empieza en $3{,}841$ y tiene un área de $0{,}05$. El valor observado $Q=20$ queda muy por encima del umbral."}

:::

:::attenzione{titolo="Frecuencias pequeñas y observaciones repetidas sobre las mismas unidades"}

En los ejercicios, una condición práctica para utilizar la aproximación de Pearson es que la frecuencia esperada de cada celda sea al menos cinco. Se comprueban las frecuencias esperadas y no las observadas, porque una frecuencia esperada pequeña depende de los totales marginales o de las probabilidades bajo la hipótesis nula. Si dos categorías tienen frecuencias esperadas pequeñas, se agrupan en una categoría que tenga sentido para el problema, sumando tanto las frecuencias observadas como las esperadas.

En una tabla $2\times2$ con pocos datos se utiliza el contraste exacto de Fisher. Este considera las tablas con los mismos totales de filas y columnas que la observada, es decir, condiciona a los totales marginales, y calcula sus probabilidades exactas mediante la distribución hipergeométrica (capítulo 5).

Si $50$ personas responden sí o no antes y después de un curso, la tabla contiene $100$ respuestas, pero solo $50$ personas. Las dos respuestas de una misma persona no son independientes, por lo que tratarlas como unidades independientes altera la distribución bajo la hipótesis nula. Se utiliza un procedimiento para datos apareados que compara a las personas que pasaron del no al sí con las que pasaron del sí al no.

:::

:::osservazione{titolo="Desviaciones globales y contribución de cada celda"}

Un rechazo en el contraste de bondad de ajuste significa que las desviaciones, en conjunto, son grandes respecto del modelo de la hipótesis nula. Para identificar qué categorías contribuyen más se calculan por separado los cocientes $\dfrac{O_j-E_j}{\sqrt{E_j}}$. El cuadrado de cada cociente es su contribución al estadístico, mientras que el signo permite distinguir un exceso de observaciones de un déficit. Por ejemplo, con dos celdas de frecuencias esperadas $10$ y $40$, respectivamente, una desviación de $4$ aporta $\dfrac{16}{10}=1{,}6$ en la primera y $\dfrac{16}{40}=0{,}4$ en la segunda. Así pues, la misma desviación absoluta tiene más peso donde la frecuencia esperada es pequeña. El contraste global indica si las frecuencias, en conjunto, se apartan del modelo. Un contraste separado sobre una celda indica si se aparta esa categoría en particular, lo que responde a una pregunta distinta.

:::

## Varianza, comparaciones múltiples e intervalos

:::teorema{#varianza-test titolo="Contraste chi cuadrado para la varianza"}

Un fabricante afirma que el volumen que dispensa una máquina tiene varianza $4\,\mathrm{ml}^2$ y en $10$ botellas la varianza muestral corregida es $8\,\mathrm{ml}^2$. El teorema da la distribución de referencia para decidir si el cociente entre las dos varianzas se explica únicamente por la variabilidad muestral.

Sea $S^2$ la varianza muestral corregida de $n\ge2$ observaciones independientes de una población normal. Bajo $H_0:\sigma^2=\sigma_0^2$, con $\sigma_0^2>0$, el estadístico $Q_\sigma=\dfrac{(n-1)S^2}{\sigma_0^2}$ sigue una distribución $\chi^2_{n-1}$ porque es la cantidad $\dfrac{(n-1)S^2}{\sigma^2}$ del capítulo 8 calculada con el valor de la hipótesis nula. Se denota por $\chi^2_{\nu,p}$ el cuantil de orden $p$ para $\nu$ grados de libertad. En el contraste bilateral con colas de igual probabilidad se rechaza la hipótesis nula si $Q_\sigma\ge\chi^2_{n-1,1-\frac{\alpha}{2}}$ o si $Q_\sigma\le\chi^2_{n-1,\frac{\alpha}{2}}$. Para la alternativa superior se utiliza solo la cola derecha, con umbral $\chi^2_{n-1,1-\alpha}$, y para la inferior solo la cola izquierda, con umbral $\chi^2_{n-1,\alpha}$.

Como la distribución chi cuadrado es asimétrica, los extremos de dos colas de igual probabilidad se encuentran a distancias distintas del centro. Por ejemplo, con $\nu=9$ y $\alpha=0{,}05$, los extremos del intervalo central son aproximadamente $2{,}700$ y $19{,}023$, mientras que la media de la distribución es $9$. En el ejemplo de las botellas, $Q_\sigma=\dfrac{9\cdot8}{4}=18$, que se encuentra entre los dos umbrales, por lo que el contraste bilateral al nivel $0{,}05$ no rechaza $H_0$.

::grafico{f="0.00379945*max(0,x)^3.5*exp(-x/2)" area="0.00379945*max(0,x)^3.5*exp(-x/2);0;0;2.7|0.00379945*max(0,x)^3.5*exp(-x/2);0;19.023;31.6" segmenti="2.7,0,2.7,0.03186;19.023,0,19.023,0.00844" xmin=-0.4 xmax=31.6 ymin=-0.013 ymax=0.128 nomi="q,f" legenda="\chi^2_{9}" titolo="En la distribución chi cuadrado con nueve grados de libertad, cada zona coloreada tiene probabilidad 0,025. Los umbrales son 2,700 y 19,023."}

El valor p del contraste bilateral con colas de igual probabilidad es el doble de la menor de las dos probabilidades a la izquierda y a la derecha del valor observado. Para $Q_\sigma=18$ con $9$ grados de libertad, la probabilidad a la derecha es aproximadamente $0{,}035$ y a la izquierda, aproximadamente $0{,}965$, por lo que el valor p es aproximadamente $2\cdot0{,}035=0{,}070$, mayor que $0{,}05$.

:::

::::teorema{#multipli titolo="Control de la tasa de error familiar mediante el método de Bonferroni"}

Con $5$ contrastes independientes, cada uno con nivel efectivo $0{,}05$ y con todas las hipótesis nulas verdaderas, la probabilidad de que ningún contraste lleve al rechazo es $0{,}95^5$. La probabilidad de al menos un rechazo erróneo es, por tanto, $1-0{,}95^5\approx0{,}226$. Esta probabilidad, referida a todas las decisiones en conjunto, se llama **riesgo familiar** o tasa de error familiar.

Supongamos que se realizan $m\ge1$ contrastes y se desea que el riesgo familiar sea como máximo $\alpha$. Si cada contraste se realiza al nivel $\dfrac{\alpha}{m}$, el riesgo familiar es como máximo $\alpha$, incluso cuando hay dependencia entre los estadísticos de contraste.

:::dimostrazione

Para cada hipótesis nula verdadera, sea $A_j$ el suceso de rechazarla. El suceso de cometer al menos un error es la unión de los $A_j$. Para dos sucesos, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ (capítulo 3), y como $P(A\cap B)\ge0$, se tiene $P(A\cup B)\le P(A)+P(B)$. Al añadir los sucesos de uno en uno se deduce que la probabilidad de la unión de varios sucesos es como máximo la suma de sus probabilidades, incluso si son dependientes. Como cada sumando vale a lo sumo $\dfrac{\alpha}{m}$ y hay a lo sumo $m$ sumandos, la suma no supera $\alpha$.

:::

Por ejemplo, con cinco contrastes y un riesgo familiar de $0{,}05$, cada decisión se toma al nivel $0{,}01$. Si los contrastes son independientes, todas las hipótesis nulas son verdaderas y cada contraste alcanza exactamente ese nivel, el riesgo familiar pasa a ser $1-0{,}99^5\approx0{,}049$. Se obtiene la misma comparación multiplicando cada valor p por cinco, sustituyendo por $1$ los resultados mayores que $1$ y comparando con $0{,}05$.

::::

:::osservazione{#dualita titolo="Inversión de un contraste bilateral"}

Con $\bar x=96$, $s=8$ y $n=16$, el error estándar estimado es $2$ y el contraste t bilateral al nivel $0{,}05$ compara $|t_{\mathrm{obs}}|$ con $t_{15,0{,}975}\approx2{,}131$. Para $\mu_0=100$ se tiene $|t_{\mathrm{obs}}|=2$ y no se rechaza la hipótesis nula. Para $\mu_0=101$ se tiene $|t_{\mathrm{obs}}|=2{,}5$ y se rechaza. Los valores $\mu_0$ que no se rechazan forman un intervalo.

Consideremos una familia de contrastes de nivel $\alpha$, uno por cada valor $\theta_0$ del parámetro. El conjunto de valores $\theta_0$ que el contraste no rechaza es un conjunto de confianza de nivel al menos $1-\alpha$, es decir, contiene el verdadero valor del parámetro con probabilidad al menos $1-\alpha$ (capítulo 10). En efecto, si el parámetro vale $\theta$, la probabilidad de que $\theta$ pertenezca al conjunto coincide con la probabilidad de no rechazar la hipótesis verdadera $\theta_0=\theta$, que es al menos $1-\alpha$.

En el caso de la media de una población normal con varianza desconocida, la condición $|t_{\mathrm{obs}}|<t_{n-1,1-\frac{\alpha}{2}}$ equivale a exigir que $\mu_0$ se encuentre entre los dos extremos $\bar x\pm t_{n-1,1-\frac{\alpha}{2}}\dfrac{s}{\sqrt n}$, es decir, en el intervalo t del capítulo 10. En los extremos, $|t_{\mathrm{obs}}|$ es igual al umbral y la regla lleva al rechazo. Sin embargo, un valor aislado tiene probabilidad nula en un modelo continuo, por lo que incluir o excluir los extremos no cambia el nivel y se escribe el intervalo cerrado como en el capítulo 10. La correspondencia es válida para un intervalo y un contraste construidos con el mismo modelo y el mismo estadístico.

En el ejemplo, el intervalo de confianza del $95\%$ es $96\pm2{,}131\cdot2=96\pm4{,}262$, es decir, $[91{,}738;\ 100{,}262]$. El valor $\mu_0=100$ está en el interior del intervalo, por lo que el contraste bilateral al nivel $0{,}05$ no rechaza $H_0:\mu=100$.

::grafico{f="abs(96-x)/2;2.131" segmenti="91.738,0,91.738,2.131;100.262,0,100.262,2.131" linee="91.738,0 100.262,0" punti="91.738,0,pieno;100.262,0,pieno;100,2,pieno" etichette="100.4,1.6,μ₀ = 100" xmin=86.3 xmax=105 ymin=-0.5 ymax=4.6 nomi="μ₀,|t|" legenda="|t_{\mathrm{obs}}(\mu_0)|;t_{15,0{,}975}" titolo="Valor absoluto del estadístico t en función del valor $\mu_0$ de la hipótesis nula, con $\bar x=96$, $s=8$ y $n=16$. Los valores de $\mu_0$ que no se rechazan forman el intervalo $[91{,}738;\ 100{,}262]$."}

Para la alternativa inferior, el contraste lleva al rechazo si $\dfrac{(\bar x-\mu_0)\sqrt n}{s}\le-t_{n-1,1-\alpha}$, es decir, si $\mu_0\ge\bar x+t_{n-1,1-\alpha}\dfrac{s}{\sqrt n}$. Al invertir el contraste se obtiene, por tanto, un conjunto no acotado inferiormente, con extremo superior $\bar x+t_{n-1,1-\alpha}\dfrac{s}{\sqrt n}$. Se rechaza un valor de la hipótesis nula situado por encima de ese extremo porque la media observada es mucho menor que dicho valor. Se utiliza el cuantil de orden $1-\alpha$ porque toda la probabilidad de rechazo en la frontera de la hipótesis nula se concentra en una sola cola. En el ejemplo, el extremo es $96+1{,}753\cdot2\approx99{,}51$, por lo que el contraste unilateral inferior rechaza $H_0:\mu\ge100$, como en el ejemplo del contraste t.

:::
