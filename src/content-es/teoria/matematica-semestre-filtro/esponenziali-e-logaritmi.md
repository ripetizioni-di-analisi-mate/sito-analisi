---
titolo: "Exponenciales, logaritmos y sus aplicaciones"
sommario: "Funciones y ecuaciones exponenciales y logarítmicas y sus aplicaciones al pH, la intensidad sonora y el período de semidesintegración."
---

## Crecimiento y decrecimiento exponenciales

:::definizione{#esponenziale titolo="Función exponencial"}
Sea el número $a$ un número real positivo distinto de uno. La **función exponencial** con base $a$ asigna el valor $a^x$ a cada exponente real $x$. La base permanece fija a medida que varía el exponente. Su dominio es $\mathbb R$ y su rango es $(0,+\infty)$. Dado que $a^0=1$, el gráfico pasa por $(0,1)$.

Aumentando $x$ por uno se multiplica el valor por $a$, dado que $a^{x+1}=a^x\cdot a$. Si es $a>1$, la función es estrictamente creciente. Si es $0<a<1$, está estrictamente disminuyendo. En ambos casos, el eje horizontal es una asíntota. La curva se aproxima a cero como $x\to-\infty$ en el primer caso y como $x\to+\infty$ en el segundo.
:::

:::esempio{titolo="Potencias de dos y de un medio"}
Para $x=-1,0,1,2$, la función $y=2^x$ toma los valores $\dfrac12,1,2,4$, respectivamente. Con los mismos exponentes, la función $y=\left(\dfrac12\right)^x$ toma los valores $2,1,\dfrac12,\dfrac14$. La segunda curva es la reflexión de la primera a través del eje vertical, dado que $\left(\dfrac12\right)^x=2^{-x}$. Un exponente negativo da, por tanto, el recíproco de la potencia correspondiente. Por ejemplo, el punto $(1,2)$ en la primera curva corresponde al punto $(-1,2)$ en la segunda.

::grafico{f="2^x;2^(-x)" xmin=-3 xmax=3 ymin=-1 ymax=6 punti="-1,2;0,1;1,2" legenda="y=2^x;y=\left(\dfrac12\right)^x" titolo="Las dos curvas son simétricas respecto al eje vertical."}

:::

:::definizione{#fattore titolo="Factor de cambio por intervalo"}
Una secuencia de mediciones positivas tiene un **factor constante** $q>0$ si la relación de cada medición a la anterior es siempre $q$ durante intervalos de igual duración. Si la medición inicial es $Q_0$, entonces después de $n$ intervalos se sigue que $Q_n=Q_0q^n$. El factor $q$ es adimensional porque es la relación de dos valores de la misma cantidad física. Un aumento de $12\%$ por intervalo corresponde a $q=1{,}12$. Una disminución de $12\%$ corresponde a $q=0{,}88$.
:::

:::esempio{titolo="Cambios porcentuales con diferentes valores iniciales"}
En un modelo de factor constante, un sensor pierde $20\%$ de su sensibilidad durante cada intervalo de funcionamiento. Después del primer intervalo, $80\%$ de su sensibilidad inicial permanece. La pérdida durante el segundo intervalo es $20\%$ de la sensibilidad ya reducida. La fracción que queda después de dos intervalos es
$$
\frac{Q_2}{Q_0}
=\left(\frac45\right)^2
=\frac{16}{25}
=0{,}64.
$$
La pérdida total es $36\%$. Para encontrar el factor en dos intervalos, multiplique los dos factores, dado que el segundo intervalo comienza en el valor alcanzado al final del primero.
:::

:::osservazione{titolo="Interpolación entre mediciones sucesivas"}
Un factor constante a lo largo de intervalos completos determina la secuencia de mediciones en sus puntos finales. Para usarlo en un tiempo intermedio, debemos asumir que el modelo exponencial también se aplica a números no enteros de intervalos. Sea $\Delta t>0$ la duración de un intervalo. En este caso, escribimos $Q(t)=Q_0q^{\frac{t}{\Delta t}}$. La relación $\dfrac{t}{\Delta t}$ cuenta cuántos intervalos han transcurrido por lo que es adimensional. Si $Q_0=50$ y la cantidad se cuadruplica cada dos horas, el factor más de una hora es $\sqrt4=2$. El modelo continuo predice $100$ después de una hora y $200$ después de dos horas. Sin una suposición sobre la relación entre las mediciones, los valores inicial y final solos también son consistentes con una tendencia lineal.
:::

## Logaritmos, dominio y función inversa

:::definizione{#logaritmo titolo="Logaritmo en base a"}
Para $a>0$, $a\ne1$ y $x>0$, el **logaritmo** $\log_a x$ es el exponente único $u$ de tal manera que $a^u=x$. La condición $x>0$ se deduce del intervalo de la función exponencial. La base $a$ especifica qué familia de potencias usar. El argumento $x$ da el número que se debe obtener. El resultado $u$ es el exponente.

Por ejemplo, $\log_{10}1000=3$ dado que $10^3=1000$, mientras que $\log_{10}(0{,}01)=-2$ dado que $10^{-2}=0{,}01$. La notación $\ln x$ indica el logaritmo a la base $e$, donde $e\approx2{,}718$. Ambas notaciones, con bases diez y $e$, se producen en aplicaciones. Base diez es conveniente para las escalas decimales. La base $e$ aparece cuando se escribe un modelo usando la función exponencial natural.
:::

:::esempio{titolo="Encontrar el exponente"}
Para calcular $\log_4\left(\dfrac18\right)$, ayuda a expresar la base y el argumento como potencias de dos. $u$ igual al resultado da
$$
\begin{aligned}
4^u &= \frac18,\\[6pt]
2^{2u} &= 2^{-3},\\[6pt]
u &= -\frac32.
\end{aligned}
$$
La base dos es mayor que uno, y, por tanto, la igualdad de las potencias requiere la igualdad de sus exponentes. Un resultado negativo es consistente con un argumento menor que uno y una base mayor que uno.
:::

:::osservazione{#inverse titolo="Gráficas de funciones inversas"}
Pasar de $y=a^x$ a $x=\log_a y$ intercambia la cantidad dada y la desconocida. Así, en el gráfico, un punto $(x,y)$ en la curva exponencial corresponde al punto $(y,x)$ en la curva logarítmica. Los dos gráficos son reflexiones mutuas a través de la recta $y=x$. El punto $(0,1)$ en la curva exponencial corresponde al punto $(1,0)$ en la curva logarítmica. La asíntota horizontal de la curva exponencial corresponde a la asíntota vertical $x=0$ de la curva logarítmica.

::grafico{f="2^x;log(x)/log(2);x" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 punti="0,1;1,0;1,2;2,1" legenda="y=2^x;y=\log_2 x;y=x" titolo="La simetría respecto de la bisectriz del primer cuadrante intercambia las coordenadas de cada punto."}

Para $a>1$, el logaritmo está aumentando. Es negativo para $0<x<1$, cero para $x=1$ y positivo para $x>1$. Para $0<a<1$, el logaritmo está disminuyendo, y, por tanto, es positivo para $0<x<1$ y negativo para $x>1$. Por ejemplo, $\log_{\frac12}4=-2$ dado que $\left(\dfrac12\right)^{-2}=4$. El signo debe ser determinado tanto por el argumento como por la base.
:::

:::attenzione{titolo="Argumentos nulos o negativos"}
Sobre los números reales, los logaritmos de cero y de números negativos son indefinidos. Por ejemplo, $\log_2(3-x)$ requiere $3-x>0$, y, por tanto, $x<3$. Para $x=4$, el argumento es $-1$. Ningún poder real de dos tiene este valor.
:::

:::esempio{titolo="Ordenar los argumentos cuando la base es menor que uno"}
La desigualdad $\log_{\frac12} x>2$. Primero se requiere $x>0$. Dado que $\left(\dfrac12\right)^2=\dfrac14$, el lado derecho es $\log_{\frac12}\left(\dfrac14\right)$. La función logarítmica con base de la mitad es estrictamente decreciente. Su valor es, por tanto, mayor que dos cuando su argumento es menor que un cuarto. Las dos condiciones que deben cumplirse simultáneamente son
$$
\begin{cases}
x>0,\\
x<\frac14.
\end{cases}
$$
El argumento $\dfrac18$ se encuentra en este intervalo y su logaritmo es tres. El valor $\dfrac12$ se encuentra fuera del intervalo y su logaritmo es uno. Si la base fuera mayor que uno, los argumentos se ordenarían en la misma dirección que sus logaritmos.
:::

## Propiedades de los logaritmos y cambio de base

::::teorema{#proprieta titolo="Logaritmos de productos, cocientes y potencias"}
Para $a>0$, $a\ne1$, $x>0$, $y>0$ y $r\in\mathbb R$, se mantienen las siguientes identidades:
$$
\begin{aligned}
\log_a(xy)&=\log_a x+\log_a y,\\[6pt]
\log_a\left(\frac{x}{y}\right)&=\log_a x-\log_a y,\\[6pt]
\log_a(x^r)&=r\log_a x.
\end{aligned}
$$
Las tres identidades convierten las operaciones en cantidades positivas en operaciones en exponentes. Por ejemplo, en notación científica nos permiten separar la contribución de un coeficiente de la de una potencia de diez.

:::dimostrazione
Expresar los dos argumentos como potencias de la misma base. $u=\log_a x$ y $v=\log_a y$. Por definición, $x=a^u$ y $y=a^v$. Las reglas de las potencias dan
$$
xy=a^{u+v},\qquad \frac{x}{y}=a^{u-v},\qquad x^r=a^{ur}.
$$
Para cada argumento positivo, el logaritmo a base $a$ da el exponente de $a$ en la ecuación correspondiente. Así, los resultados, en orden, son $u+v$, $u-v$ y $ur$.
:::
::::

:::esempio{titolo="Separar el coeficiente del orden de magnitud"}
Sea $w=2\cdot10^{-3}$. El coeficiente $2$ se encuentra entre $1$ y $10$. Dado que el logaritmo de base diez está aumentando, $\log_{10}2$ se encuentra entre $0$ y $1$. Se tiene $\log_{10}w$ se encuentra entre $-3$ y $-2$. Para un cálculo numérico, dado $\log_{10}2\approx0{,}301$, se obtiene
$$
\begin{aligned}
\log_{10}w
&=\log_{10}2+\log_{10}(10^{-3})\\[6pt]
&\approx 0{,}301-3=-2{,}699.
\end{aligned}
$$
La estimación se encuentra en el intervalo predicho. Esta estimación hace posible detectar un error de signo antes de usar el resultado en un cálculo posterior.
:::

:::osservazione{#cambio-base titolo="Cambio de base"}
Sea $a$ y $b$ dos bases positivas distintas de una, y sea $x>0$. El ajuste $u=\log_a x$ da $a^u=x$. Tomar el logaritmo a la base $b$ de ambos lados y usar la regla de potencia. Esto da
$$
u\log_b a=\log_b x,\qquad
\log_a x=\frac{\log_b x}{\log_b a}.
$$
Dado que $a\ne1$, el denominador es distinto de cero. Por ejemplo,
$\log_8 4=\dfrac{\ln 4}{\ln 8}=\dfrac{2\ln 2}{3\ln 2}=\dfrac23$. La fórmula de cambio de base también nos permite usar una base disponible en una calculadora, siempre que usemos la misma base en el numerador y el denominador.
:::

::::teorema{#scambio-base titolo="Intercambio de la base y el argumento"}
Sea $a$ y $b$ dos números positivos distintos de uno. Entonces
$$
\log_a b\cdot\log_b a=1,\qquad \log_a b=\frac{1}{\log_b a}.
$$
Esta relación es útil cuando se intercambian la base y el argumento de un logaritmo conocido. Por ejemplo, $\log_8 2=\dfrac{1}{\log_2 8}=\dfrac13$, dado que $\log_2 8=3$. De manera similar, dado $\log_2 3\approx1{,}585$, el resultado es $\log_3 2\approx0{,}631$.

:::dimostrazione
Aplicar la fórmula de cambio de base a $\log_a b$, eligiendo $b$ como la nueva base. Dado que $\log_b b=1$, se obtiene
$$
\log_a b=\frac{\log_b b}{\log_b a}=\frac{1}{\log_b a}.
$$
El denominador es distinto de cero porque $a\ne1$. Multiplicar ambos lados por $\log_b a$ da la primera igualdad.
:::
::::

:::attenzione{titolo="Sumas dentro de un logaritmo"}
La regla del producto no se aplica a una suma de argumentos. Por ejemplo, $\log_{10}(1+9)=1$, mientras que $\log_{10}1+\log_{10}9=\log_{10}9<1$. La primera expresión requiere el logaritmo de diez. El segundo es el logaritmo del producto de uno y nueve.
:::

:::esempio{titolo="Logaritmo de un cociente de medidas"}
Dos muestras tienen masas $m_1=12\,\mathrm g$ y $m_2=3\,\mathrm g$. Queremos el logaritmo base-dos de su proporción. Dado que las unidades son las mismas, la relación es el número cuatro y su logaritmo es dos. Para realizar el mismo cálculo con la segunda masa expresada en miligramos, primero reescriba la primera masa como $12000\,\mathrm{mg}$. El resultado sigue siendo dos. En general, para tomar el logaritmo de una cantidad medida, tomamos el logaritmo de su relación a un valor de referencia para la misma cantidad. Esto hace que el resultado sea independiente de la elección de la unidad, siempre que ambos valores se conviertan.
:::

## Ecuaciones exponenciales y logarítmicas

:::osservazione{#equazioni titolo="Despeje de la potencia"}
Para $a>0$, $a\ne1$ y $b>0$, la ecuación $a^x=b$ tiene la solución $x=\log_a b$. Si $b$ es una potencia reconocible de $a$, podemos igualar los exponentes. En otros casos, un logaritmo sigue dando una solución exacta. Antes de tomar el logaritmo, aísle la potencia, dado que el argumento debe ser la relación o cantidad positiva igual a esa potencia.
:::

:::esempio{titolo="Una incógnita en el exponente"}
Para resolver $3\cdot2^{x-1}=15$, divide por tres y toma el logaritmo de base dos. Se tiene
$$
\begin{aligned}
2^{x-1}&=5,\\[6pt]
x-1&=\log_2 5,\\[6pt]
x&=1+\log_2 5.
\end{aligned}
$$
Dado que $2^2<5<2^3$, el resultado es $3<x<4$. Este intervalo es consistente con el problema original porque el lado izquierdo es igual a doce para $x=3$ y veinticuatro para $x=4$.

::grafico{f="3*2^(x-1);15" xmin=0 xmax=5 ymin=0 ymax=26 punti="3.321928,15" segmenti="3.321928,0,3.321928,15" legenda="y=3\cdot2^{x-1};y=15" titolo="La coordenada horizontal de la intersección es la solución de la ecuación."}

:::

:::esempio{titolo="Condiciones simultáneas en los argumentos"}
Para resolver $\log_2(x-2)+\log_2(x-4)=3$, ambos argumentos deben ser positivos. Por tanto, $x>2$ y $x>4$ deben mantenerse simultáneamente, y, por tanto, el dominio es $(4,+\infty)$. En este dominio la suma de los logaritmos se puede escribir como el logaritmo del producto. Se tiene
$$
\begin{aligned}
\log_2((x-2)(x-4))&=3,\\[6pt]
(x-2)(x-4)&=8,\\[6pt]
x^2-6x&=0,\\[6pt]
x(x-6)&=0.
\end{aligned}
$$
Las raíces algebraicas son cero y seis. Solo seis pertenecen al dominio. De hecho, para $x=6$ los argumentos son cuatro y dos, y, por tanto, sus logaritmos son dos y uno, respectivamente. Para $x=0$ el producto es positivo, pero ambos factores son negativos. Esta es la razón por la que la condición en el producto por sí sola no describe el dominio de la ecuación original.
:::

:::esempio{titolo="Valor inicial y nivel de equilibrio"}
Para $t\ge0$, una cantidad medida en unidades arbitrarias sigue el modelo $Q(t)=10+32e^{-kt}$, con $k>0$. Si $Q(t)=18$, restando el nivel de equilibrio de diez y dividiendo por treinta y dos da $e^{-kt}=\dfrac14$. Por tanto, $t=\dfrac{\ln 4}{k}$. La parte que decae exponencialmente es el exceso por encima del nivel de equilibrio, es decir, $Q(t)-10$. Dado que el exponencial es positivo en cada tiempo finito, el modelo da valores mayores que diez. A medida que el tiempo aumenta, la cantidad se aproxima a un umbral de exactamente diez. Podemos establecer esto antes de intentar un cálculo con logaritmos.
:::

## pH y concentración

:::definizione{#ph titolo="pH y actividad de iones de hidrógeno"}
El **pH** es el negativo del logaritmo base diez de la actividad del ion hidrógeno. La actividad $a_{\mathrm{H^+}}>0$ es adimensional. En ejercicios que implican disoluciones acuosas suficientemente diluidas, aproximadamente ideales, se usa la relación de la concentración molar $c=[\mathrm{H_3O^+}]$ a la concentración de referencia $c^\circ=1\,\mathrm{mol/L}$. Se tiene
$$
\mathrm{pH}=-\log_{10}a_{\mathrm{H^+}}
\approx -\log_{10}\left(\frac{c}{c^\circ}\right).
$$
La concentración tiene unidades, mientras que la relación $\dfrac{c}{c^\circ}$ es un número puro. Por ejemplo, si $c=10^{-3}\,\mathrm{mol/L}$, la relación es $10^{-3}$ y el pH es aproximadamente tres. El signo menos convierte el exponente negativo de la potencia de diez en un valor positivo en la escala de pH.
:::

:::esempio{titolo="Estimación de la concentración a partir del pH"}
En una disolución ideal diluida con un pH de $5{,}30$, el logaritmo de base diez de $\dfrac{c}{c^\circ}$ es aproximadamente $-5{,}30$. Si se supone que $\log_{10}2\approx0{,}30$, se puede escribir
$$
\begin{aligned}
c &\approx 10^{-5{,}30}c^\circ\\[6pt]
&\approx \frac{10^{-5}}{2}c^\circ\\[6pt]
&=5\cdot10^{-6}\,\mathrm{mol/L}.
\end{aligned}
$$
La potencia de diez se divide en el producto de $10^{-5}$ y $10^{-0{,}30}$. El segundo factor es aproximadamente la mitad. La concentración resultante se encuentra por tanto entre $10^{-6}$ y $10^{-5}\,\mathrm{mol/L}$, como se espera para un pH entre cinco y seis.
:::

:::osservazione{#confronto-ph titolo="Variación del pH y cociente de actividades"}
Sean $a_1,a_2>0$ las actividades en dos disoluciones. Restar los dos valores de pH y usar el logaritmo de un cociente da
$$
\begin{aligned}
\mathrm{pH}_2-\mathrm{pH}_1
&=-\log_{10}\left(\frac{a_2}{a_1}\right),\\[6pt]
\frac{a_2}{a_1}
&=10^{-(\mathrm{pH}_2-\mathrm{pH}_1)}.
\end{aligned}
$$
Si el pH cambia de cuatro a seis, la actividad final es una centésima parte de la actividad inicial. En la aproximación de la disolución ideal diluida, aproximadamente la misma proporción se mantiene para las concentraciones de hidronio. En el gráfico, la coordenada horizontal es $z=\log_{10}\left(\dfrac{c}{c^\circ}\right)$. Por tanto, cada paso horizontal de una unidad corresponde a un factor de diez en concentración.

::grafico{f="-x" xmin=-8 xmax=0.8 ymin=0 ymax=8.7 nomi="z,pH" punti="-6,6;-4,4;-2,2" segmenti="-6,0,-6,6;-4,0,-4,4;-2,0,-2,2" legenda="\mathrm{pH}=-\log_{10}\left(\dfrac{c}{c^\circ}\right)" titolo="El eje horizontal muestra el logaritmo de la concentración relativa."}

:::

:::attenzione{titolo="Valores medios de pH"}
La media aritmética de los valores de pH difiere del pH de la media aritmética de las actividades. Por ejemplo, los valores de pH de tres y cinco corresponden a las actividades de $10^{-3}$ y $10^{-5}$. Su media aritmética es $5{,}05\cdot10^{-4}$, que difiere de la actividad $10^{-4}$ correspondiente a un pH de cuatro. El cálculo del pH de una mezcla también requiere información química que determina la concentración o actividad después de la mezcla.
:::

:::esempio{titolo="Dilución con una cantidad fija de soluto"}
En un ejercicio idealizado, una disolución diluida de un ácido monoprótico fuerte se diluye de $20$ a $200\,\mathrm{mL}$ mientras que la cantidad de soluto permanece constante. Suponer una disociación completa y una contribución insignificante del agua incluso después de la dilución. Dado que el volumen final es diez veces el volumen inicial, la concentración de hidronio cae a una décima parte de su valor inicial. Si el pH inicial es tres, se obtiene
$$
\mathrm{pH}_{\mathrm f}\approx 3-\log_{10}\left(\frac1{10}\right)=4.
$$
Aquí las suposiciones sobre disociación y agua nos permiten encontrar el factor por el cual la concentración de hidronio cambia directamente del factor de dilución. En otros ejercicios, el nuevo pH también depende de los equilibrios químicos, y, por tanto, el factor de volumen solo es insuficiente.
:::

## Intensidad sonora y decibelios

:::definizione{#decibel titolo="Nivel de intensidad sonora"}
Sea $I>0$ la intensidad del sonido y $I_0>0$ la intensidad de referencia, expresada en las mismas unidades. El **nivel de intensidad sonora** es
$$
L=10\log_{10}\left(\frac{I}{I_0}\right)\,\mathrm{dB}.
$$
Cuando $I$ se mide en $\mathrm{W/m^2}$, una referencia convencional es $I_0=10^{-12}\,\mathrm{W/m^2}$. La relación es adimensional. Si es $I=I_0$, la relación es uno y el nivel es cero decibelios. Si $I$ está por debajo de la referencia, el nivel es negativo aunque la intensidad sea positiva. Por ejemplo, $I=\dfrac{I_0}{10}$ corresponde a $-10\,\mathrm{dB}$.
:::

:::esempio{titolo="Niveles relativos a la misma referencia"}
Sea $I_1$ y $I_2$ dos intensidades y sean $L_1=40\,\mathrm{dB}$ y $L_2=70\,\mathrm{dB}$ los niveles medidos con relación a los mismos $I_0$. La referencia se cancela en la diferencia de los logaritmos. Esto da
$$
\begin{aligned}
L_2-L_1
&=10\log_{10}\left(\frac{I_2}{I_1}\right)\,\mathrm{dB},\\[6pt]
30\,\mathrm{dB}
&=10\log_{10}\left(\frac{I_2}{I_1}\right)\,\mathrm{dB},\\[6pt]
\frac{I_2}{I_1}&=10^3.
\end{aligned}
$$
Un aumento de treinta decibelios corresponde, por tanto, a un aumento de mil veces en la intensidad. Si los niveles se intercambiaran, la diferencia sería negativa y la relación entre la intensidad final y la inicial sería una milésima.
:::

:::osservazione{#scala-sonora titolo="Una escala para los cocientes de intensidades"}
El ajuste $z=\log_{10}\left(\dfrac{I}{I_0}\right)$ da un nivel en decibelios de $10z$. Así, dos intensidades que difieren en un factor dado producen la misma diferencia de nivel independientemente de los valores iniciales. De $I_0$ a $10I_0$, el nivel sube diez decibelios. El paso de $100I_0$ a $1000I_0$ también produce un aumento de diez decibelios.

::grafico{f="10*x" xmin=-0.6 xmax=4.8 ymin=0 ymax=49 nomi="z,L (dB)" punti="0,0;1,10;2,20;3,30;4,40" segmenti="1,0,1,10;2,0,2,20;3,0,3,30;4,0,4,40" legenda="L=10z\,\mathrm{dB}" titolo="Cada incremento de una unidad en z multiplica la intensidad por diez."}

:::

:::esempio{titolo="Suma de intensidades"}
Supongamos que dos fuentes incoherentes producen cada una un nivel de $60\,\mathrm{dB}$ en el punto de medición con respecto a la misma referencia. En este modelo las intensidades suman. Cada uno es $I_0\,10^6$, y, por tanto, la intensidad total es $2I_0\,10^6$. Dado que $\log_{10}2\approx0{,}301$, encontramos
$$
\begin{aligned}
L_{\mathrm{tot}}
&=10\log_{10}(2\cdot10^6)\,\mathrm{dB}\\[6pt]
&\approx 10(0{,}301+6)\,\mathrm{dB}\\[6pt]
&=63{,}01\,\mathrm{dB}.
\end{aligned}
$$
La contribución de la segunda fuente duplica la intensidad inicial y agrega aproximadamente tres decibelios. Las intensidades se suman bajo la suposición de incoherencia establecida en el problema.
:::

:::esempio{titolo="Distancia y nivel de intensidad sonora"}
En un modelo sin absorción o reflexión, una fuente puntual irradia uniformemente en todas las direcciones. La intensidad a la distancia $r>0$ es proporcional a $\dfrac{1}{r^2}$. Si el punto de medición se mueve de $r_1$ a $r_2=2r_1$, la relación de las intensidades es
$$
\begin{aligned}
\frac{I_2}{I_1}&=\left(\frac{r_1}{r_2}\right)^2=\frac14,\\[6pt]
\Delta L&=10\log_{10}\left(\frac14\right)\,\mathrm{dB}
=-20\log_{10}2\,\mathrm{dB}.
\end{aligned}
$$
Dado que $\log_{10}2\approx0{,}301$, la disminución es de aproximadamente $6{,}02\,\mathrm{dB}$. El coeficiente de veinte en esta expresión viene del cuadrado de la distancia. La fórmula original para la relación de intensidades conserva el coeficiente de diez.
:::

## Desintegración y período de semidesintegración

:::definizione{#dimezzamento titolo="Período de semidesintegración en el decrecimiento exponencial"}
Sea $N_0>0$ la cantidad inicial, $t\ge0$ el tiempo transcurrido, y $k>0$ la constante de decaimiento. El modelo es $N(t)=N_0e^{-kt}$. La constante $k$ tiene unidades de tiempo inversas, y, por tanto, el producto $kt$ es adimensional. La **semivida** $T_{\frac12}$ es el tiempo que tarda la cantidad en reducirse a la mitad. Tomando el logaritmo natural de la relación $\dfrac{N(T_{\frac12})}{N_0}$ da
$$
e^{-kT_{\frac12}}=\frac12,\qquad
T_{\frac12}=\frac{\ln 2}{k}.
$$
La relación $\dfrac{N(t+T_{\frac12})}{N(t)}=e^{-kT_{\frac12}}=\dfrac12$ se mantiene por cada $t\ge0$. La semivida es, por tanto, la misma incluso si comenzamos a cronometrar después del instante inicial.
:::

::::teorema{#frazione-residua titolo="Fracción restante después de un tiempo dado"}
En el modelo $N(t)=N_0e^{-kt}$, con $N_0>0$, $k>0$ y $T_{\frac12}$ de semivida, lo siguiente se mantiene por cada $t\ge0$
$$
\frac{N(t)}{N_0}=\left(\frac12\right)^{\frac{t}{T_{\frac12}}}.
$$
El exponente $\dfrac{t}{T_{\frac12}}$ cuenta las semividas pasadas, incluyendo las fraccionarias. Esta fórmula nos permite resolver un problema de decaimiento directamente desde $T_{\frac12}$, sin calcular $k$. Por ejemplo, con $T_{\frac12}=4\,\mathrm h$, la fracción de la cantidad inicial que queda después de $12\,\mathrm h$ es $\left(\dfrac12\right)^3=\dfrac18$, y después de $2\,\mathrm h$ es $\left(\dfrac12\right)^{\frac12}=\dfrac{1}{\sqrt2}\approx0{,}71$.

:::dimostrazione
Expresar $k$ en términos de la semivida y reescribir $e^{-kt}$ como una potencia de la mitad. La relación $T_{\frac12}=\dfrac{\ln 2}{k}$ da $k=\dfrac{\ln 2}{T_{\frac12}}$. Por tanto
$$
\begin{aligned}
\frac{N(t)}{N_0}=e^{-kt}&=e^{-\frac{t}{T_{\frac12}}\ln 2}\\[6pt]
&=\left(e^{\ln 2}\right)^{-\frac{t}{T_{\frac12}}}\\[6pt]
&=2^{-\frac{t}{T_{\frac12}}}\\[6pt]
&=\left(\frac12\right)^{\frac{t}{T_{\frac12}}}.
\end{aligned}
$$
El segundo paso utiliza la regla para una potencia elevado a una potencia. El tercero utiliza la igualdad $e^{\ln 2}=2$, que se deduce de la definición del logaritmo natural.
:::
::::

:::esempio{titolo="Cantidad después de intervalos de tiempo iguales"}
Con una cantidad inicial de $80\,\mathrm{mg}$ y una semivida de $3\,\mathrm{h}$, las cantidades en los tiempos $0$, $3$, $6$ y $9\,\mathrm{h}$ son $80$, $40$, $20$ y $10\,\mathrm{mg}$, respectivamente. La cantidad perdida durante cada intervalo es la mitad de la cantidad presente en su inicio. Por tanto, la pérdida absoluta es $40\,\mathrm{mg}$ en el primer intervalo, $20\,\mathrm{mg}$ en el segundo y $10\,\mathrm{mg}$ en el tercero. Los intervalos iguales dan relaciones iguales.

::grafico{curve="t,80*2^(-t/3),0,9.5" xmin=-0.4 xmax=9.5 ymin=0 ymax=94 nomi="t,N (mg)" punti="0,80;3,40;6,20;9,10" segmenti="3,0,3,40;6,0,6,20;9,0,9,10" legenda="N(t)=80\cdot2^{-\frac{t}{3\,\mathrm{h}}}\,\mathrm{mg}" titolo="El tiempo t se expresa en horas. Cada tres horas la cantidad restante se reduce a la mitad."}

:::

:::esempio{titolo="Tiempo necesario para alcanzar una fracción dada"}
Con $T_{\frac12}=6\,\mathrm{h}$, el tiempo requerido para que la cantidad disminuya a una quinta parte de su valor inicial se puede encontrar en
$$
\begin{aligned}
\left(\frac12\right)^{\frac{t}{6\,\mathrm{h}}}&=\frac15,\\[6pt]
-\frac{t}{6\,\mathrm{h}}\ln 2&=-\ln 5,\\[6pt]
t&=\frac{\ln 5}{\ln 2}\cdot6\,\mathrm{h}\approx13{,}93\,\mathrm{h}.
\end{aligned}
$$
Después de dos semividas, una cuarta parte de la cantidad inicial permanece. Después de tres, queda un octavo. Dado que una quinta parte se encuentra entre un octavo y un cuarto, el tiempo calculado debe estar entre doce y dieciocho horas.
:::

:::esempio{titolo="Cálculo de la constante de desintegración a partir de dos medidas"}
Deje $N(2\,\mathrm{h})=90\,\mathrm{mg}$ y $N(6\,\mathrm{h})=30\,\mathrm{mg}$, y asumir la decadencia exponencial. Dividir la segunda medición por la primera elimina lo desconocido $N_0$. El tiempo de uso en la relación es el intervalo entre las mediciones, que es de cuatro horas. Se tiene
$$
\begin{aligned}
e^{-k\cdot4\,\mathrm{h}}&=\frac{30}{90}=\frac13,\\[6pt]
k&=\frac{\ln 3}{4}\,\mathrm{h}^{-1},\\[6pt]
T_{\frac12}&=\frac{4\ln 2}{\ln 3}\,\mathrm{h}\approx2{,}52\,\mathrm{h}.
\end{aligned}
$$
La cantidad cae a un tercio de su valor en cuatro horas, y, por tanto, debe llegar a la mitad antes. Después de dos semividas, un cuarto se quedaría. Dado que un tercio es mayor que un cuarto, dos semividas juntas deben durar más de cuatro horas.
:::

## Identificar el modelo a partir de una tabla

:::osservazione{#linearizzazione titolo="Razones constantes y gráfica logarítmica"}
Si las medidas $Q(t)>0$ siguen $Q(t)=Q_0e^{\lambda t}$ con la constante $\lambda$, entonces
$$
\ln\left(\frac{Q(t)}{Q_0}\right)=\lambda t.
$$
En un gráfico con el tiempo en el eje horizontal y el logaritmo de la relación en el eje vertical, el modelo da una recta que pasa por el origen. Su pendiente $\lambda$ tiene unidades de tiempo inverso. Es positivo cuando la cantidad aumenta y negativo cuando disminuye. Las mediciones que se encuentran en una recta dentro de la incertidumbre experimental son consistentes con esta ley durante el intervalo observado.

El valor numérico de la pendiente depende de la unidad de tiempo. Por ejemplo, una pendiente de $-0{,}6\,\mathrm{h}^{-1}$ es equivalente a $-0{,}01\,\mathrm{min}^{-1}$, dado que una hora contiene sesenta minutos. Después de dos horas, el logaritmo de la relación es $-0{,}6\cdot2=-1{,}2$. El mismo valor se obtiene multiplicando $-0{,}01$ por ciento veinte minutos.
:::

:::esempio{titolo="Distinción entre diferencias y cocientes"}
En el modelo A los valores en los tiempos $0$, $1$ y $2$ son $81$, $54$ y $36$. Las diferencias sucesivas son $-27$ y $-18$, mientras que ambas relaciones son $\dfrac23$. Un modelo de factor constante consistente con estos tres puntos de datos predice $24$ en el tiempo $3$. En el modelo B los valores en los mismos tiempos son $81$, $66$ y $51$. Ambas diferencias son $-15$, mientras que las proporciones son diferentes. Un modelo de diferencia constante predice $36$ en el tiempo $3$.

::grafico{f="81*(2/3)^x;81-15*x" xmin=-0.4 xmax=3.6 ymin=0 ymax=95 punti="0,81;1,54;2,36;3,24;1,66;2,51;3,36" legenda="y=81\left(\dfrac23\right)^x;y=81-15x" titolo="Para mediciones equidistantes, la curva da relaciones constantes y la línea recta da diferencias constantes."}

Los dos modelos comienzan con el mismo valor, y ambos describen una disminución durante el intervalo considerado. El valor inicial y la dirección del cambio son, por tanto, insuficientes para distinguir las dos leyes. La comparación de las proporciones y las diferencias también tiene en cuenta qué tan separadas están las mediciones en el tiempo.
:::

:::esempio{titolo="Pendiente entre mediciones tomadas a intervalos desiguales"}
Tres mediciones positivas de una cantidad son $4$, $12$ y $108$ en momentos de cero, una hora y tres horas, respectivamente. Los intervalos de tiempo son de una hora y dos horas, y, por tanto, las relaciones consecutivas no necesitan estar de acuerdo. Para compararlos, calcule el cambio en el logaritmo por unidad de tiempo.
$$
\begin{aligned}
\lambda_1&=\frac{\ln\left(\frac{12}{4}\right)}{1\,\mathrm h}=\ln 3\,\mathrm h^{-1},\\[6pt]
\lambda_2&=\frac{\ln\left(\frac{108}{12}\right)}{2\,\mathrm h}=\frac{\ln 9}{2}\,\mathrm h^{-1}=\ln 3\,\mathrm h^{-1}.
\end{aligned}
$$
Las pendientes son iguales. Las mediciones son consistentes con un modelo en el que la cantidad se triplica cada hora. El segundo intervalo dura dos horas, y, por tanto, el factor es nueve. Comparando las relaciones directamente atribuiría incorrectamente el efecto de las diferentes longitudes de intervalo a un cambio en la tasa.
:::

:::osservazione{titolo="Comparación con una medición posterior"}
Una pendiente estimada a partir de dos puntos da un modelo que pasa por ambos. Una tercera medida nos permite comprobar la predicción. En el modelo del ejemplo, la medición prevista a las dos horas es $36$. Si la medida observada fuera $27$ con una incertidumbre de una unidad, la discrepancia sería demasiado grande para atribuirla a esa incertidumbre. La recta en el gráfico logarítmico proporciona por tanto una forma de comparar varias mediciones con una sola velocidad.
:::
