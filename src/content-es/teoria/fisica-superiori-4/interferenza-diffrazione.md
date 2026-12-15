---
titolo: "Interferencia y difracción de la luz"
sommario: "Las diferencias de fase determinan las franjas de Young, los mínimos de difracción y los órdenes de una red de difracción."
---

## La luz como onda

:::definizione{#luce-onda titolo="Frecuencia y longitud de onda"}
La **longitud de onda** es la distancia entre dos puntos consecutivos de igual fase en la dirección de propagación. La frecuencia $f$ es el número de oscilaciones por segundo. En un medio en el que la luz tiene una velocidad de fase $u$, se cumple $u=f\lambda$. En el vacío, $u=c$ y la longitud de onda se representa por $\lambda_0$.
$$
c=f\lambda_0,\qquad c=3{,}00\cdot10^8\,\mathrm{m/s}.
$$
Una radiación con $\lambda_0=600\,\mathrm{nm}=6{,}00\cdot10^{-7}\,\mathrm m$ tiene $f=5{,}00\cdot10^{14}\,\mathrm{Hz}$. En una superficie de separación en reposo, la frecuencia se conserva. En un medio de índice $n$ se cumple $u=\dfrac cn$, por lo que $\lambda=\dfrac{\lambda_0}{n}$. Para $n=1{,}50$, la radiación del ejemplo tiene $\lambda=400\,\mathrm{nm}$.
:::

:::esempio{titolo="Frecuencias del espectro visible"}
En el vacío, el espectro visible va de unos $380\,\mathrm{nm}$ (violeta) a unos $750\,\mathrm{nm}$ (rojo). Para $\lambda_0=750\,\mathrm{nm}$ se tiene $f=\dfrac{3{,}00\cdot10^8}{7{,}50\cdot10^{-7}}\,\mathrm{Hz}=4{,}00\cdot10^{14}\,\mathrm{Hz}$ y para $\lambda_0=380\,\mathrm{nm}$ se tiene $f=7{,}89\cdot10^{14}\,\mathrm{Hz}$. Por tanto, la frecuencia del violeta es casi el doble que la del rojo.
:::

:::attenzione
El color de una luz está asociado a la frecuencia, que no cambia en la superficie de separación. Una radiación roja con $\lambda_0=700\,\mathrm{nm}$ que entra en un vidrio con $n=1{,}50$ tiene $\lambda=\dfrac{700}{1{,}50}\,\mathrm{nm}=467\,\mathrm{nm}$, un valor que en el vacío corresponde al azul. La luz en el vidrio sigue siendo roja porque su frecuencia $f=4{,}29\cdot10^{14}\,\mathrm{Hz}$ es la misma.
:::

:::osservazione
En el modelo geométrico, una abertura produce una región iluminada determinada por el recorrido de los rayos. La luz también puede llegar fuera de esta región. La anchura de la abertura respecto a $\lambda$ determina hasta qué punto se observa este ensanchamiento. Para calcular la distribución de intensidad hay que tener en cuenta la superposición de las ondas y su fase.
:::

## Superposición y coherencia

:::definizione{#coerenza titolo="Fuentes coherentes"}
Dos ondas son **coherentes** si mantienen una diferencia de fase estable durante el tiempo de observación. Dos lámparas independientes con el mismo color nominal suelen tener fases que varían de forma independiente. En el experimento de Young, la misma fuente ilumina las dos rendijas, por lo que se puede obtener una relación de fase estable.

En el régimen lineal se suman los campos eléctricos. Para ondas de la misma frecuencia y polarización, la intensidad media es proporcional al cuadrado de la amplitud del campo resultante. Si se representan por $I_1$ y $I_2$ las intensidades individuales y por $\Delta\varphi$ la diferencia de fase, se obtiene
$$
I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\varphi.
$$
El producto cruzado procede del cuadrado de la suma de los campos. Si la fase varía rápidamente de manera aleatoria, la media del coseno es nula y queda $I_1+I_2$.
:::

::::teorema{#intensita-sovrapposizione titolo="Intensidad de la superposición de dos ondas"}
A un punto llegan dos ondas de la misma frecuencia angular $\omega$ y la misma polarización, con campos $E_1=E_{01}\cos\omega t$ y $E_2=E_{02}\cos(\omega t+\Delta\varphi)$. La intensidad media es proporcional a la media temporal de $(E_1+E_2)^2$. Si se representan por $I_1=k\dfrac{E_{01}^2}{2}$ y $I_2=k\dfrac{E_{02}^2}{2}$ las intensidades individuales, con $k$ como constante de proporcionalidad, se obtiene
$$
I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\varphi.
$$
Con $I_1=I_2$, la intensidad varía entre $0$ y $4I_1$ porque, en fase, la amplitud se duplica y la intensidad, proporcional a su cuadrado, se cuadruplica.

:::dimostrazione
Se desarrolla el cuadrado de la suma:
$$
(E_1+E_2)^2=E_{01}^2\cos^2\omega t+E_{02}^2\cos^2(\omega t+\Delta\varphi)+2E_{01}E_{02}\cos\omega t\cos(\omega t+\Delta\varphi).
$$
A lo largo de un periodo, la media de cada $\cos^2$ vale $\dfrac12$. Para el tercer término se usa $\cos\alpha\cos\beta=\dfrac12\left[\cos(\alpha-\beta)+\cos(\alpha+\beta)\right]$, por lo que
$$
\cos\omega t\cos(\omega t+\Delta\varphi)=\frac12\left[\cos\Delta\varphi+\cos(2\omega t+\Delta\varphi)\right].
$$
El término $\cos(2\omega t+\Delta\varphi)$ tiene media nula en un periodo, por lo que la media del producto es $\dfrac12\cos\Delta\varphi$. La media del cuadrado es
$$
\left\langle(E_1+E_2)^2\right\rangle=\frac{E_{01}^2}{2}+\frac{E_{02}^2}{2}+E_{01}E_{02}\cos\Delta\varphi.
$$
Al multiplicar por $k$, los dos primeros sumandos se convierten en $I_1$ y $I_2$. De las definiciones de $I_1$ y $I_2$ se obtiene $E_{01}E_{02}=\dfrac{2}{k}\sqrt{I_1I_2}$, por lo que el tercer sumando multiplicado por $k$ vale $2\sqrt{I_1I_2}\cos\Delta\varphi$.
:::
::::

:::esempio{titolo="Franjas oscuras con fuentes de distinta intensidad"}
Con $I_1=I_2=I_s$, las contribuciones en fase dan una amplitud doble y una intensidad $4I_s$. En oposición de fase, los campos se anulan. En cambio, con $I_1=9\,\mathrm{W/m^2}$ y $I_2=4\,\mathrm{W/m^2}$ las amplitudes son distintas. El máximo vale $(3+2)^2\,\mathrm{W/m^2}=25\,\mathrm{W/m^2}$ y el mínimo $(3-2)^2\,\mathrm{W/m^2}=1\,\mathrm{W/m^2}$. El mínimo sigue siendo una zona menos luminosa, pero tiene intensidad positiva. La interferencia redistribuye la intensidad entre zonas claras y oscuras.
:::

:::osservazione
Con $I_1=I_2=I_s$ se cumple $I=2I_s(1+\cos\Delta\varphi)=4I_s\cos^2\dfrac{\Delta\varphi}{2}$. En un intervalo de $\Delta\varphi$ de amplitud $2\pi$, la media de $\cos\Delta\varphi$ es nula, por lo que la intensidad media es $2I_s$, es decir, $I_1+I_2$. Los máximos valen el doble de la intensidad media y los mínimos cero, por lo que la energía se redistribuye entre zonas claras y oscuras y el total se conserva.
:::

## Diferencia de caminos y fase

:::teorema{#cammino-fase titolo="Condiciones de interferencia"}
Si las fuentes están en fase y las ondas atraviesan el mismo medio, un camino más largo en $\lambda$ añade un ciclo completo. Por tanto, una diferencia de caminos $\delta$ corresponde a
$$
\Delta\varphi=\frac{2\pi\delta}{\lambda}.
$$
El máximo se obtiene cuando $\delta=m\lambda$, con $m$ entero. El mínimo se obtiene cuando $\delta=\left(m+\dfrac12\right)\lambda$. Para que el mínimo tenga intensidad nula, también deben coincidir las amplitudes de los campos. Con $\lambda=600\,\mathrm{nm}$ y $\delta=1{,}20\,\mathrm{\mu m}=1200\,\mathrm{nm}$, el desfase es $4\pi$ y las ondas están en fase. Para $\delta=300\,\mathrm{nm}$ se obtiene $\Delta\varphi=\pi$ y las ondas están en oposición de fase.

::grafico{f="cos(x);cos(x+pi)" xmin=0 xmax=7 ymin=-1.5 ymax=1.5 nomi="φ,E" legenda="E=\cos\varphi;E=\cos(\varphi+\pi)" titolo="En oposición de fase, a cada valor de una de las dos ondas le corresponde el valor opuesto de la otra."}
:::

:::esempio{titolo="Orden de un punto de la pantalla"}
Dos ondas coherentes en fase con $\lambda=500\,\mathrm{nm}$ llegan a un punto tras recorrer caminos que difieren en $\delta=1{,}50\,\mathrm{\mu m}$. Como $\dfrac{\delta}{\lambda}=\dfrac{1500}{500}=3$, el punto es un máximo de orden $m=3$. Con $\lambda=600\,\mathrm{nm}$ se tiene $\dfrac{\delta}{\lambda}=2{,}5$, por lo que el mismo punto es un mínimo. El tipo de punto depende del cociente $\dfrac{\delta}{\lambda}$ y, por tanto, del color de la luz.
:::

:::osservazione{#cammino-ottico titolo="Camino óptico"}
En tramos de longitud $\ell_j$ e índice $n_j$, el número total de ciclos es la suma de $\dfrac{n_j\ell_j}{\lambda_0}$. El **camino óptico** es la suma de los productos $n_j\ell_j$. Por tanto, se comparan los dos caminos ópticos y se convierte su diferencia en una diferencia de fase usando la longitud de onda en el vacío $\lambda_0$. Si ya hay un desfase inicial, se suma al debido a la propagación.

Una lámina de índice $1{,}50$ y espesor $600\,\mathrm{nm}$, atravesada perpendicularmente por la luz, sustituye al mismo espesor de aire. El aumento del camino óptico es $(1{,}50-1)\cdot600\,\mathrm{nm}=300\,\mathrm{nm}$. Para luz con $\lambda_0=600\,\mathrm{nm}$, esto corresponde a un desfase de $\pi$.
:::

:::esempio{titolo="Lámina delante de una rendija"}
En el dispositivo de Young con $\lambda=500\,\mathrm{nm}$, $L=2{,}0\,\mathrm m$ y $d=0{,}25\,\mathrm{mm}$, una rendija está cubierta por una lámina de índice $1{,}50$ y espesor $2{,}0\,\mathrm{\mu m}$. El camino óptico de esa rama aumenta en $(1{,}50-1)\cdot2{,}0\,\mathrm{\mu m}=1{,}0\,\mathrm{\mu m}$, es decir, en $\dfrac{1{,}0\,\mathrm{\mu m}}{0{,}50\,\mathrm{\mu m}}=2$ longitudes de onda. El máximo central se encuentra ahora donde la diferencia de caminos geométricos compensa este aumento, es decir, donde $d\dfrac{y}{L}=1{,}0\,\mathrm{\mu m}$. Se obtiene
$$
y=\frac{1{,}0\cdot10^{-6}\cdot2{,}0}{0{,}25\cdot10^{-3}}\,\mathrm m=8{,}0\,\mathrm{mm},
$$
hacia el lado de la rendija cubierta. La interfranja es $\dfrac{\lambda L}{d}=4{,}0\,\mathrm{mm}$, por lo que el patrón se ha desplazado dos franjas.
:::

## Doble rendija de Young

::::teorema{#young titolo="Posición de los máximos e interfranja"}
Dos rendijas estrechas están separadas por una distancia $d$ y se iluminan en fase. En el campo lejano, los máximos de interferencia satisfacen $d\sin\theta_m=m\lambda$. El ángulo $\theta_m$ se mide desde la normal al plano de las rendijas. La pantalla, paralela al plano de las rendijas, está a una distancia $L$ y la coordenada $y$ se mide desde el punto al que llega la normal que pasa por el centro. La geometría de la pantalla da $y=L\tan\theta$. Para $\theta$ pequeño, $\tan\theta\simeq\sin\theta$. De ahí se deducen la posición del máximo de orden $m$ y la **interfranja** $\Delta y$ entre máximos consecutivos.
$$
y_m\simeq\frac{m\lambda L}{d},\qquad
\Delta y\simeq\frac{\lambda L}{d}.
$$
Los mínimos de dos rendijas de igual amplitud satisfacen $d\sin\theta=\left(m+\dfrac{1}{2}\right)\lambda$. Por tanto, en el modelo de ángulos pequeños, el primer mínimo positivo está a medio camino entre el centro y el primer máximo lateral.

:::dimostrazione
Sean $r_-$ y $r_+$ las distancias desde el punto de la pantalla hasta las rendijas de coordenadas verticales $-\dfrac d2$ y $+\dfrac d2$. Por el teorema de Pitágoras, $r_-^2=L^2+\left(y+\dfrac d2\right)^2$ y $r_+^2=L^2+\left(y-\dfrac d2\right)^2$. Al restar los cuadrados se obtiene
$$
r_- - r_+=\frac{r_-^2-r_+^2}{r_-+r_+}=\frac{2dy}{r_-+r_+}.
$$
En el campo lejano, ambas distancias son próximas a $\sqrt{L^2+y^2}$. Se deduce $r_--r_+\simeq\dfrac{dy}{\sqrt{L^2+y^2}}=d\sin\theta$. Se impone $r_--r_+=m\lambda$. Para ángulos pequeños se obtiene $y_m\simeq\dfrac{m\lambda L}{d}$ y de la diferencia entre dos órdenes consecutivos se deduce $\Delta y$.
:::
::::

:::esempio{titolo="Franjas en la pantalla"}
::grafico{assi=0 linee="0,-2.7 0,-1.45;0,-1.2 0,1.2;0,1.45 0,2.7;6,-2.7 6,3.25" segmenti="-0.6,0,6.2,0;0,0,6,2.25" vettori="0,1.325,6,2.25;0,-1.325,6,2.25" punti="6,0,pieno,O;6,2.25,pieno,P" etichette="-0.9,1.47,S₊;-0.9,-1.18,S₋;2.85,-0.48,L;6.2,0.9,y;4.45,2.95,pantalla" xmin=-1.15 xmax=7.35 ymin=-3 ymax=3.5 titolo="Los caminos desde las dos rendijas hasta P tienen longitudes distintas. El dibujo exagera la separación entre las rendijas."}

Con $\lambda=600\,\mathrm{nm}$, $L=2{,}0\,\mathrm m$ y $d=0{,}30\,\mathrm{mm}$ se obtiene $\Delta y=4{,}0\,\mathrm{mm}$. Los primeros máximos laterales están en $y=\pm4{,}0\,\mathrm{mm}$ y los primeros mínimos en $y\simeq\pm2{,}0\,\mathrm{mm}$. El valor $\dfrac{|y|}{L}$ es del orden de $10^{-3}$, por lo que la aproximación de ángulos pequeños concuerda con el resultado.

::grafico{f="cos(pi*x)^2" xmin=-3 xmax=3 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="I/I_{\max}=\cos^2\left(\pi\dfrac{y}{\Delta y}\right)" punti="-1.5,0;-0.5,0;0.5,0;1.5,0" titolo="$u=\dfrac{y}{\Delta y}$ es la coordenada en la pantalla en unidades de interfranja. En el modelo de dos rendijas estrechas, los máximos están separados por una interfranja. Los primeros puntos oscuros están a medio camino entre los máximos."}
:::

:::esempio{titolo="Luz blanca"}
Con $d=0{,}30\,\mathrm{mm}$ y $L=2{,}0\,\mathrm m$, el primer máximo lateral se encuentra en $y=\dfrac{\lambda L}{d}$. Para el violeta ($400\,\mathrm{nm}$) se tiene $y=2{,}7\,\mathrm{mm}$ y para el rojo ($700\,\mathrm{nm}$), $y=4{,}7\,\mathrm{mm}$. El máximo central tiene $\delta=0$ para todos los colores, por lo que en el centro la luz es blanca, mientras que a los lados los máximos de los distintos colores ocupan posiciones diferentes.

::grafico{f="cos(pi*x/2.667)^2;cos(pi*x/4.667)^2" xmin=-6 xmax=6 ymin=0 ymax=1.25 nomi="y,I/Imax" legenda="\lambda_0=400\,\mathrm{nm};\lambda_0=700\,\mathrm{nm}" titolo="La coordenada $y$ está en milímetros. Las dos curvas tienen un máximo común en el origen y periodos $\dfrac{\lambda L}{d}$ distintos."}
:::

:::attenzione
La relación $y_m\simeq\dfrac{m\lambda L}{d}$ es válida para $\theta$ pequeño. Con $d=2{,}0\,\mathrm{\mu m}$ y $\lambda=500\,\mathrm{nm}$, el tercer orden tiene $\sin\theta_3=0{,}75$, por lo que $\theta_3=48{,}6^\circ$ y $y_3=L\tan\theta_3=1{,}13\,L$, mientras que la fórmula daría $y_3=0{,}75\,L$.
:::

:::esempio{titolo="Medida de una longitud de onda"}
Con $d=0{,}30\,\mathrm{mm}$ y $L=1{,}50\,\mathrm m$, diez interfranjas consecutivas ocupan $24\,\mathrm{mm}$ en la pantalla. Por tanto, $\Delta y=2{,}4\,\mathrm{mm}$ y de $\Delta y=\dfrac{\lambda L}{d}$ se obtiene
$$
\lambda=\frac{\Delta y\,d}{L}=\frac{2{,}4\cdot10^{-3}\cdot0{,}30\cdot10^{-3}}{1{,}50}\,\mathrm m=4{,}8\cdot10^{-7}\,\mathrm m=480\,\mathrm{nm}.
$$
Un error de lectura de $1\,\mathrm{mm}$ en la longitud medida representa aproximadamente el $4\%$ del tramo de diez interfranjas y aproximadamente el $42\%$ de una sola interfranja.
:::

## Difracción por una sola rendija

:::teorema{#diffrazione titolo="Posición de los mínimos"}
Una rendija de anchura $a$ se ilumina uniformemente con incidencia normal. En el campo lejano, los mínimos de difracción satisfacen
$$
a\sin\theta_m=m\lambda,\qquad m=\pm1,\pm2,\ldots
$$
En el centro, todas las contribuciones llegan en fase y se observa el máximo principal. Para entender el primer mínimo, se dividen los puntos de la rendija en dos mitades. Cada punto de la primera mitad se empareja con un punto de la segunda situado a una distancia $\dfrac a2$. En la dirección $\theta_1$, las dos ondas tienen una diferencia de caminos $\dfrac a2\sin\theta_1=\dfrac{\lambda}{2}$ y se anulan. Para un orden positivo $m$ se pueden emparejar intervalos adyacentes entre los $2m$ intervalos iguales de la rendija. La separación es entonces $\dfrac{a}{2m}$, lo que vuelve a dar una diferencia de caminos $\dfrac{\lambda}{2}$.

::grafico{assi=0 uguale=1 linee="0,-3 0,-2;0,2 0,3" segmenti="0,-2,0,2;0,1,0.8,-0.6;-0.82,-2,-0.82,2" vettori="0,-1,4.6,1.3;0,1,4.6,3.3" punti="0,-1,pieno,A;0,1,pieno,B;0.8,-0.6,pieno,H" etichette="-1.18,0,a;1.2,-0.65,Δs;2.35,3.45,primer mínimo" xmin=-1.55 xmax=5.35 ymin=-3.15 ymax=3.8 titolo="Las ondas emitidas por A y B, separados por una distancia $\dfrac a2$, viajan casi paralelas. La proyección AH representa la diferencia de caminos $\Delta s=\dfrac a2\sin\theta_1$."}
:::

:::esempio{titolo="Mínimo de segundo orden"}
Una rendija de anchura $a=0{,}10\,\mathrm{mm}$ se ilumina con $\lambda=500\,\mathrm{nm}$. Para $m=2$ se tiene
$$
\sin\theta_2=\frac{2\lambda}{a}=\frac{2\cdot5{,}0\cdot10^{-7}}{1{,}0\cdot10^{-4}}=0{,}010.
$$
El ángulo es pequeño, por lo que en una pantalla situada a $L=2{,}0\,\mathrm m$ el mínimo está a $y_2\simeq L\sin\theta_2=20\,\mathrm{mm}$ del centro, el doble de $y_1=10\,\mathrm{mm}$.
:::

:::teorema{#massimo-centrale titolo="Anchura del máximo central"}
Para una geometría de campo lejano y ángulos pequeños, el primer mínimo positivo está en $y_1\simeq\dfrac{\lambda L}{a}$. El máximo central ocupa el intervalo entre $-y_1$ y $+y_1$. Por tanto, su anchura es
$$
w\simeq\frac{2\lambda L}{a}.
$$
Con $a=0{,}20\,\mathrm{mm}$, $\lambda=600\,\mathrm{nm}$ y $L=2{,}0\,\mathrm m$ se obtiene $y_1=6{,}0\,\mathrm{mm}$ y $w=12\,\mathrm{mm}$. A igualdad de distancia y longitud de onda, reducir la abertura a la mitad duplica la anchura del patrón central. Para ángulos grandes, pero con un primer mínimo a distancia finita, se utiliza $y_1=L\tan\left(\arcsin\left(\dfrac{\lambda}{a}\right)\right)$. Si $\dfrac{\lambda}{a}\geq1$, el primer mínimo es rasante o no existe, por lo que la pantalla plana situada delante de la rendija no lo muestra.

::grafico{f="(sin(pi*x)/(pi*x))^2" punti="-1,0,pieno;0,1,pieno;1,0,pieno" xmin=-3 xmax=3 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="I/I_{\max}" titolo="$u=\dfrac{y}{y_1}$ es la coordenada en unidades de la distancia al primer mínimo. El máximo central se extiende entre el primer mínimo negativo y el primer mínimo positivo. El valor en $y=0$ es el límite de la fórmula."}
:::

:::osservazione
Entre dos mínimos consecutivos hay un máximo lateral de anchura $\dfrac{\lambda L}{a}$, es decir, la mitad de la anchura del máximo central. La intensidad de los máximos laterales es mucho menor. La del primero es aproximadamente el $4{,}7\%$ de la del máximo central y la del segundo alrededor del $1{,}6\%$. Cerca del $90\%$ de la luz que atraviesa la rendija llega al máximo central.
:::

:::attenzione
El valor $y_1=\dfrac{\lambda L}{a}$ es la distancia de un mínimo al centro. Para $a=0{,}20\,\mathrm{mm}$, $\lambda=600\,\mathrm{nm}$ y $L=2{,}0\,\mathrm m$ se tiene $y_1=6{,}0\,\mathrm{mm}$, mientras que la anchura del máximo central es $w=12\,\mathrm{mm}$. Si se introduce la anchura $w$ medida en la pantalla en lugar de $y_1$, la anchura $a$ calculada resulta ser la mitad de la correcta.
:::

:::esempio{titolo="Primer mínimo a un ángulo grande"}
Con $a=1{,}0\,\mathrm{\mu m}$ y $\lambda=500\,\mathrm{nm}$ se tiene $\sin\theta_1=\dfrac{\lambda}{a}=0{,}50$, por lo que $\theta_1=30^\circ$. En una pantalla situada a $L=2{,}0\,\mathrm m$, el primer mínimo está a $y_1=L\tan30^\circ=1{,}15\,\mathrm m$, mientras que la fórmula de ángulos pequeños daría $\dfrac{\lambda L}{a}=1{,}00\,\mathrm m$. El segundo mínimo requeriría $\sin\theta_2=1$, por lo que no aparece en una pantalla plana.
:::

## Red de difracción

:::teorema{#reticolo titolo="Máximos de una red de difracción"}
Una red de difracción tiene muchas rendijas paralelas de paso $d$. El paso es la distancia entre rendijas adyacentes. Con luz de incidencia normal, se obtiene un máximo principal cuando las ondas procedentes de rendijas adyacentes llegan separadas por un número entero de ciclos. Por tanto,
$$
d\sin\theta_m=m\lambda.
$$

::grafico{assi=0 uguale=1 segmenti="0,0,4,0;0,1,0.433,0.25" vettori="0,0,3.6,2.078;0,1,3.6,3.078;0,2,3.6,4.078" punti="0,0,pieno,F₁;0,1,pieno,F₂;0,2,pieno,F₃;0.433,0.25,pieno,H" etichette="-0.45,0.5,d;1.7,0.15,θ;0.75,0.75,Δs" xmin=-1 xmax=4.2 ymin=-0.5 ymax=4.5 titolo="Las ondas que salen de dos rendijas adyacentes en la dirección $\theta$ tienen una diferencia de caminos $\Delta s=d\sin\theta$, igual a la longitud de $F_1H$."}

Al aumentar el número de rendijas iluminadas sin cambiar el paso, se suman en fase más contribuciones en el máximo. En cuanto nos apartamos de la dirección del máximo, el desfase acumulado entre rendijas alejadas reduce la suma. Los máximos principales resultan más estrechos que en el caso de dos rendijas.

Una red de $500$ líneas por milímetro tiene $d=\dfrac{1}{500}\,\mathrm{mm}=2{,}0\,\mathrm{\mu m}$. Con $\lambda=500\,\mathrm{nm}=0{,}50\,\mathrm{\mu m}$ se tiene $\sin\theta_1=0{,}25$, por lo que $\theta_1\simeq14{,}5^\circ$. El orden $m=4$ es rasante, puesto que $4\lambda=d$. A la pantalla plana situada delante de la red solo llegan $m=0,\pm1,\pm2,\pm3$. Para $|m|\lambda>d$, el seno necesario sería mayor que uno en valor absoluto.

::grafico{f="cos(pi*x)^2;pow(sin(6*pi*(x+0.0000001))/(6*sin(pi*(x+0.0000001))),2)" xmin=-2 xmax=2 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="N=2;N=6" titolo="$u=\dfrac{d\sin\theta}{\lambda}$. Los máximos principales se encuentran en los enteros para todo $N$. Con $N=6$ son más estrechos y entre dos máximos consecutivos aparecen cinco mínimos."}
:::

:::attenzione
Los ángulos de los máximos principales dependen de $d$ y de $\lambda$ y permanecen iguales si se iluminan más líneas. Con $d=2{,}0\,\mathrm{\mu m}$ y $\lambda=500\,\mathrm{nm}$, el primer máximo está a $14{,}5^\circ$ tanto con $N=100$ como con $N=10\,000$ líneas iluminadas. Al aumentar $N$, los máximos se hacen más estrechos.
:::

:::esempio{titolo="Coincidencia de dos órdenes"}
En la misma red, dos colores pueden dar un máximo con la misma inclinación si coinciden los productos $m\lambda$. El tercer orden de $\lambda=400\,\mathrm{nm}$ y el segundo orden de $\lambda=600\,\mathrm{nm}$ tienen ambos $m\lambda=1200\,\mathrm{nm}$. Con $d=2{,}0\,\mathrm{\mu m}$ dan $\sin\theta=0{,}60$ y ocupan los mismos puntos del plano de observación.
:::

:::esempio{titolo="Luz blanca sobre una red de difracción"}
Con $d=2{,}0\,\mathrm{\mu m}$ y luz de $400\,\mathrm{nm}$ a $700\,\mathrm{nm}$, en el primer orden $\sin\theta$ va de $0{,}20$ a $0{,}35$, es decir, de $11{,}5^\circ$ a $20{,}5^\circ$. En el segundo orden va de $0{,}40$ a $0{,}70$, es decir, de $23{,}6^\circ$ a $44{,}4^\circ$. El primer orden y el segundo no se solapan porque $20{,}5^\circ<23{,}6^\circ$. El tercer orden comienza en $\sin\theta=0{,}60$, es decir, en $36{,}9^\circ$, donde también incide la luz de $600\,\mathrm{nm}$ del segundo orden, puesto que $3\cdot400\,\mathrm{nm}=2\cdot600\,\mathrm{nm}$.
:::

::::teorema{#larghezza-massimi-reticolo titolo="Anchura de los máximos de una red de difracción"}
Una red de $N$ líneas iguales, con $N$ par y paso $d$, se ilumina perpendicularmente con $\lambda$. Cerca del máximo de orden $m$, en la dirección $\theta_m$ con $\cos\theta_m\neq0$, el primer mínimo se encuentra a una distancia angular
$$
\Delta\theta\simeq\frac{\lambda}{Nd\cos\theta_m}.
$$
Con $d=2{,}0\,\mathrm{\mu m}$ y $N=10\,000$ líneas iluminadas, es decir, $2{,}0\,\mathrm{cm}$ de red, en el primer orden para $\lambda=500\,\mathrm{nm}$ se tiene $\theta_1=14{,}5^\circ$ y $\Delta\theta=\dfrac{5{,}0\cdot10^{-7}}{10^4\cdot2{,}0\cdot10^{-6}\cdot0{,}968}\,\mathrm{rad}=2{,}6\cdot10^{-5}\,\mathrm{rad}$.

:::dimostrazione
Las amplitudes de las ondas son iguales. En una dirección $\theta$ próxima a $\theta_m$, el desfase entre dos líneas adyacentes es
$$
\frac{2\pi d\sin\theta}{\lambda}=2\pi m+\varepsilon,
$$
con $\varepsilon$ pequeño. El término $2\pi m$ no cambia la fase, por lo que solo cuenta $\varepsilon$. Se divide la red en dos mitades de $\dfrac{N}{2}$ líneas. La línea $j$ de la primera mitad y la línea $j+\dfrac{N}{2}$ de la segunda tienen un desfase $\dfrac{N}{2}\varepsilon$. Si $\dfrac{N}{2}\varepsilon=\pi$, las ondas de cada par están en oposición de fase y la suma es nula. Para un valor menor de $\varepsilon$, los pares aún no están en oposición, por lo que el primer mínimo se obtiene para $\varepsilon=\dfrac{2\pi}{N}$. De la definición de $\varepsilon$ se deduce
$$
\frac{2\pi d}{\lambda}\left(\sin\theta-\sin\theta_m\right)=\frac{2\pi}{N},
\qquad
\sin\theta-\sin\theta_m=\frac{\lambda}{Nd}.
$$
Para $\Delta\theta=\theta-\theta_m$ pequeño se tiene $\sin\theta-\sin\theta_m\simeq\Delta\theta\cos\theta_m$. Por tanto, $\Delta\theta\simeq\dfrac{\lambda}{Nd\cos\theta_m}$.
:::
::::

:::richiamo{titolo="Anchura de los máximos de una red de difracción"}
En una red de $N$ líneas con paso $d$, iluminada perpendicularmente con luz de longitud de onda $\lambda$, el primer mínimo en torno al máximo de orden $m$ se encuentra a una distancia angular $\Delta\theta\simeq\dfrac{\lambda}{Nd\cos\theta_m}$.
:::

::::teorema{#potere-risolutivo titolo="Poder de resolución de una red de difracción"}
Dos líneas espectrales de longitudes de onda $\lambda$ y $\lambda+\Delta\lambda$ se distinguen en el orden $m$ de una red de $N$ líneas iluminadas, según el criterio de Rayleigh, si
$$
mN\ge\frac{\lambda}{\Delta\lambda}.
$$
El doblete del sodio ($589{,}0\,\mathrm{nm}$ y $589{,}6\,\mathrm{nm}$) tiene $\dfrac{\lambda}{\Delta\lambda}=\dfrac{589{,}0}{0{,}6}\simeq982$. En el primer orden se necesitan al menos $982$ líneas iluminadas y en el segundo bastan $491$.

:::dimostrazione
Los máximos de orden $m$ de las dos longitudes de onda vienen dados por $d\sin\theta_m=m\lambda$ y $d\sin\theta_m'=m(\lambda+\Delta\lambda)$. Al restar se obtiene $d\left(\sin\theta_m'-\sin\theta_m\right)=m\Delta\lambda$. Con la misma aproximación de la demostración anterior, la distancia angular $\delta\theta=\theta_m'-\theta_m$ satisface $\sin\theta_m'-\sin\theta_m\simeq\delta\theta\cos\theta_m$, por lo que $\delta\theta=\dfrac{m\Delta\lambda}{d\cos\theta_m}$. Según el criterio de Rayleigh, los dos máximos se distinguen cuando el máximo de una línea cae como mínimo en el primer mínimo de la otra, es decir, si $\delta\theta\ge\Delta\theta$, con $\Delta\theta$ dado por la relación recordada anteriormente. Entonces
$$
\frac{m\Delta\lambda}{d\cos\theta_m}\ge\frac{\lambda}{Nd\cos\theta_m},
$$
de donde se obtiene $mN\Delta\lambda\ge\lambda$ y, por tanto, $mN\ge\dfrac{\lambda}{\Delta\lambda}$.
:::
::::

## Comparación de patrones y resolución

:::osservazione{titolo="Distancia entre rendijas y anchura de una rendija"}
El paso $d$ de la doble rendija determina la distancia entre las franjas de interferencia. La anchura $a$ de cada rendija determina la envolvente de difracción. Si solo se aumenta $d$, las franjas se acercan y la envolvente permanece igual. Si solo se aumenta $a$, la envolvente se estrecha y la fórmula de la interfranja sigue siendo la misma.

Para $d=3a$, el máximo de interferencia previsto para $m=3$ coincide con el primer mínimo de difracción, puesto que $\dfrac{3\lambda}{d}=\dfrac{\lambda}{a}$. Se obtiene así un orden ausente. En la gráfica, la curva discontinua muestra la intensidad máxima permitida por la envolvente.

::grafico{f="(sin(pi*x/3)/(pi*x/3))^2*cos(pi*x)^2;(sin(pi*x/3)/(pi*x/3))^2" punti="-3,0;0,1;3,0" xmin=-4 xmax=4 ymin=0 ymax=1.15 nomi="u,I/Imax" legenda="I/I_{\max};\text{envolvente}" titolo="$u=\dfrac{y}{\Delta y}$ es la coordenada en la pantalla en unidades de interfranja. Con $d=3a$, el máximo previsto en el orden $m=\pm3$ desaparece en el primer mínimo de la envolvente."}
:::

:::osservazione{#risoluzione titolo="Criterio de Rayleigh"}
Una abertura circular de diámetro $D$ forma una imagen de difracción incluso para una fuente puntual. Para dos fuentes incoherentes con imágenes comparables, el criterio de Rayleigh identifica una separación límite cuando el máximo de un patrón cae en el primer mínimo del otro. Para una abertura circular ideal, en radianes, se utiliza
$$
\theta_{\min}\simeq1{,}22\frac{\lambda}{D}.
$$
Con $\lambda=500\,\mathrm{nm}$ y $D=50\,\mathrm{mm}$, el valor es de unos $1{,}22\cdot10^{-5}\,\mathrm{rad}$. Duplicar el diámetro reduce a la mitad la separación límite prevista si la difracción es el efecto dominante. La fórmula utiliza el diámetro de la abertura circular y el coeficiente $1{,}22$. En cambio, la condición $a\sin\theta=\lambda$ se refiere al primer mínimo de una rendija rectilínea.
:::

:::esempio{titolo="Separación mínima a simple vista"}
Con $D=4{,}0\,\mathrm{mm}$ y $\lambda=550\,\mathrm{nm}$ se tiene
$$
\theta_{\min}=1{,}22\,\frac{550\cdot10^{-9}}{4{,}0\cdot10^{-3}}\,\mathrm{rad}=1{,}7\cdot10^{-4}\,\mathrm{rad}.
$$
Si la difracción es el único límite, dos puntos luminosos situados a $10\,\mathrm m$ se distinguen cuando están separados por una distancia de al menos $10\,\mathrm m\cdot1{,}7\cdot10^{-4}=1{,}7\,\mathrm{mm}$.

::grafico{f="pow(sin(pi*(x+0.0000001))/(pi*(x+0.0000001)),2);pow(sin(pi*(x-1+0.0000001))/(pi*(x-1+0.0000001)),2)" xmin=-3 xmax=4 ymin=0 ymax=1.25 nomi="u,I/Imax" legenda="\text{fuente 1};\text{fuente 2}" titolo="Dos patrones de difracción iguales con el máximo del segundo sobre el primer mínimo del primero, como en el criterio de Rayleigh. Se utiliza como ilustración el perfil de la rendija rectilínea."}
:::
