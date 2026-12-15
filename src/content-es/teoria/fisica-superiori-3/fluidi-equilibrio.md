---
titolo: "Fluidos en equilibrio"
sommario: "Presión hidrostática, manómetros, prensa hidráulica y flotación."
---

## Presión y densidad

:::definizione{#pressione titolo="Fuerza distribuida sobre una superficie"}
Un **fluido** es un líquido o un gas, es decir, una sustancia que fluye y adopta la forma del recipiente. Un fluido en reposo empuja las superficies que toca con fuerzas perpendiculares a ellas. La **presión** sobre una pequeña cara es la fuerza perpendicular que actúa sobre cada metro cuadrado de esa cara. Si la presión es uniforme, es decir, igual en todos los puntos de una superficie plana, se cumple
$$
p=\frac{F_\perp}{A},
$$
donde $A$ es el área y $F_\perp$ (se lee «efe perpendicular») es la componente de la fuerza perpendicular a la superficie. Si la fuerza $F$ forma un ángulo $\theta$ con la perpendicular, se cumple $F_\perp=F\cos\theta$. La unidad de medida es el **pascal**, $1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$. Además, $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$.

Si la presión varía de un punto a otro, la razón $\dfrac{F_\perp}{A}$ es la **presión media**, es decir, la presión uniforme que produciría la misma fuerza total. En ese caso, la fuerza total se calcula dividiendo la superficie en pequeñas porciones, multiplicando el área de cada una por la presión local y sumando los resultados. Un líquido es **homogéneo** si cada metro cúbico del líquido tiene la misma masa, es decir, si la densidad es la misma en todos los puntos. En una superficie plana vertical sumergida en un líquido homogéneo, la presión varía linealmente con la altura, es decir, aumenta en la misma cantidad por cada centímetro que se desciende. La presión media es entonces la presión a la altura del centroide del área, es decir, del centro geométrico de la figura. El punto de aplicación de la resultante, es decir, de la fuerza total, puede encontrarse más abajo (ejemplo de la compuerta).

La presión es un **escalar**, es decir, una magnitud descrita por un número con su unidad, sin dirección ni sentido. En un punto del fluido en reposo tiene el mismo valor sea cual sea la orientación de la pequeña cara con la que se mide, mientras que la fuerza sobre esa cara es perpendicular a ella. La **densidad** es la masa contenida en cada metro cúbico:
$$
\rho=\frac{m}{V},
$$
donde $\rho$ es la letra griega *ro*. La densidad se mide en $\mathrm{kg/m^3}$. El agua tiene una densidad aproximada de $1000\,\mathrm{kg/m^3}$. Un litro equivale a $1\,\mathrm L=10^{-3}\,\mathrm{m^3}$. El **gradiente hidrostático** es el aumento de presión por cada metro que se desciende. La ley de Stevin muestra que vale $\rho g$. Dos fluidos con la misma presión en un punto pueden tener densidades distintas y, por tanto, gradientes hidrostáticos diferentes.
:::

:::esempio{titolo="Conversión de unidades de superficie"}
Una fuerza de $120\,\mathrm N$ actúa de manera perpendicular y uniforme sobre $30\,\mathrm{cm^2}$. Como $1\,\mathrm{cm}=10^{-2}\,\mathrm m$, un centímetro cuadrado equivale a $10^{-2}\cdot10^{-2}\,\mathrm{m^2}=10^{-4}\,\mathrm{m^2}$. Por tanto, el área es $30\cdot10^{-4}\,\mathrm{m^2}=0{,}003\,\mathrm{m^2}$ y la presión es
$$
p=\frac{120}{0{,}003}\,\mathrm{Pa}=4\cdot10^4\,\mathrm{Pa}.
$$
Con la misma fuerza, la mitad de esta área da el doble de presión. En la conversión de áreas, el factor de conversión de centímetros a metros debe elevarse al cuadrado.
:::

:::esempio{#risultante-parete titolo="Resultante y momento sobre una compuerta"}
Una **compuerta** es una pared plana, a menudo móvil, que cierra un depósito o un canal. Una compuerta rectangular vertical de $b$ de anchura se extiende desde la superficie libre, es decir, la superficie del agua en contacto con el aire, hasta una profundidad $H$. Al otro lado hay aire a la misma presión atmosférica que actúa sobre la superficie del agua. La presión atmosférica actúa, por tanto, en ambos lados y las dos fuerzas se anulan. Queda la diferencia de presión debida al agua, que según la ley de Stevin (sección siguiente) vale $\rho gh$ a una profundidad $h$. Esta diferencia vale $0$ en el borde superior y $\rho gH$ en el inferior y aumenta linealmente, por lo que su gráfica a lo largo de la compuerta es un triángulo. Por eso la media es la semisuma de los dos extremos:
$$
\overline{\Delta p}=\frac{0+\rho gH}{2}=\frac{\rho gH}{2}.
$$
La resultante se obtiene multiplicando la presión media por el área $bH$:
$$
F=\frac{\rho gH}{2}\cdot bH=\frac{\rho gbH^2}{2}.
$$

El **momento** de una fuerza respecto a un punto es el producto de la fuerza por el brazo, es decir, la distancia entre el punto y la recta a lo largo de la cual actúa la fuerza. Para calcular el momento respecto al borde superior también hace falta la profundidad del punto de aplicación de la resultante. Las franjas horizontales más bajas reciben fuerzas mayores, de modo que este punto está por debajo de la mitad de la compuerta. El punto de aplicación está a la altura del centroide del triángulo de presiones, que se encuentra a $\dfrac{2H}{3}$ del borde superior. El momento respecto al borde superior vale, por tanto,
$$
M=F\cdot\frac{2H}{3}=\frac{\rho gbH^3}{3}.
$$
Los dos resultados tienen usos distintos. $\dfrac{H}{2}$ es la profundidad a la que la presión es igual a la media, mientras que $\dfrac{2H}{3}$ es el brazo de la resultante respecto al borde superior.

::grafico{assi=0 linee="0,0 0,-3;0,0 1.8,0" poligoni="0,0 1.8,-3 0,-3" vettori=".36,-.6,0,-.6;.72,-1.2,0,-1.2;1.08,-1.8,0,-1.8;1.44,-2.4,0,-2.4" segmenti="-.57,-1.5,.9,-1.5;-.57,-2,1.2,-2" punti="0,-2,pieno" etichette="-1.05,-1.38,H/2;-1.05,-1.94,2H/3;.54,-3.22,ρgH" xmin=-1.65 xmax=2.1 ymin=-3.55 ymax=.45 titolo="La distribución triangular de las presiones crece con la profundidad. El punto indica la altura de aplicación de la resultante."}
:::

## La ley de Stevin

:::teorema{#stevino titolo="Presión y profundidad"}
Un líquido en reposo tiene densidad constante $\rho$ y se encuentra en un **campo gravitatorio uniforme**, es decir, con la misma aceleración de la gravedad $g$ en todos los puntos. La **cota** $z$ es la altura de un punto medida hacia arriba a partir de un nivel elegido. Se considera una columna de líquido, es decir, un cilindro vertical imaginario de bases horizontales de área $A$, entre las cotas $z_1$ y $z_2>z_1$. Sobre la columna actúan tres fuerzas verticales:
- la fuerza de presión en la base, $p_1A$, dirigida hacia arriba,
- la fuerza de presión en la parte superior, $p_2A$, dirigida hacia abajo,
- el peso del líquido, dirigido hacia abajo, que vale $mg=\rho Vg=\rho A(z_2-z_1)g$.

La columna está en reposo, por lo que la fuerza hacia arriba es igual a la suma de las dos fuerzas hacia abajo:
$$
p_1A=p_2A+\rho A(z_2-z_1)g.
$$
Al restar $p_2A$ y dividir después por $A$ se obtiene
$$
(p_1-p_2)A=\rho A(z_2-z_1)g,
\qquad p_1-p_2=\rho g(z_2-z_1).
$$
Se representa con $p_0$ la presión en la superficie del líquido y con $h$ la **profundidad**, es decir, la distancia de un punto por debajo de la superficie, positiva hacia abajo. Se cumple entonces la **ley de Stevin**
$$
p=p_0+\rho gh.
$$
La **sobrepresión** $\Delta p=p-p_0=\rho gh$ es el exceso de presión respecto a la superficie (la letra griega $\Delta$, *delta*, indica una diferencia). El aumento por cada metro que se desciende es $\rho g$, con unidades de $\mathrm{Pa/m}$. Para el agua con $g=10\,\mathrm{m/s^2}$ vale $1000\cdot10\,\mathrm{Pa/m}=10000\,\mathrm{Pa/m}$. Un líquido es **conexo** si se puede pasar de un punto a otro sin salir del líquido. Dos puntos a la misma cota en un mismo líquido en reposo y conexo tienen la misma presión. La forma del recipiente cambia la cantidad de líquido, mientras que, según el balance de la columna, la diferencia de presión entre dos cotas solo depende de $\rho$, $g$ y el desnivel. Por tanto, dos recipientes de distinta forma, llenos del mismo líquido hasta la misma altura y abiertos al mismo aire, tienen la misma presión en el fondo.

Dos líquidos son **inmiscibles** si no se mezclan, como el aceite y el agua, y forman capas superpuestas en un recipiente. Se numeran las capas con un índice $j$ y se desciende en vertical. Por cada capa que se atraviesa hacia abajo se suma $\rho_j g h_j$, donde $\rho_j$ y $h_j$ son la densidad y el espesor de la capa $j$. En la **interfaz**, es decir, en la superficie de separación entre dos líquidos en reposo, la presión es la misma a ambos lados. Esto se cumple si se desprecia la **tensión superficial**, el efecto que hace que la superficie de un líquido se parezca a una película tensa. La gráfica de la presión en función de la profundidad está formada entonces por tramos rectilíneos. La **pendiente** de cada tramo, es decir, el aumento de presión por metro, vale $\rho_j g$ y es distinta de una capa a otra.
:::

:::esempio{titolo="Sobrepresión en dos capas"}
Una capa de aceite de espesor $0{,}50\,\mathrm m$ y densidad $800\,\mathrm{kg/m^3}$ está sobre una capa de agua de espesor $1\,\mathrm m$ y densidad $1000\,\mathrm{kg/m^3}$. Se usa $g=10\,\mathrm{m/s^2}$. En el fondo de la capa de aceite, la sobrepresión vale
$$
800\cdot10\cdot0{,}50\,\mathrm{Pa}=4000\,\mathrm{Pa}.
$$
El agua añade $1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}$, así que en el fondo se llega a $4000\,\mathrm{Pa}+10000\,\mathrm{Pa}=14000\,\mathrm{Pa}$. El agua produce un aumento mayor por cada metro de profundidad porque tiene mayor densidad.

::grafico{linee="0,0 .5,4 1.5,14" punti="0,0,pieno;.5,4,pieno;1.5,14,pieno" xmin=0 xmax=1.8 ymin=0 ymax=16 nomi="h (m),Δp (kPa)" titolo="La pendiente aumenta al pasar del aceite al agua"}
:::

:::osservazione{#quota-colonna titolo="Lectura de la presión a lo largo de un recorrido"}
Para comparar las presiones de dos puntos se sigue un recorrido que los une dentro de los líquidos, con $h$ creciente hacia abajo. A lo largo del recorrido:
- en un tramo de descenso de $\Delta h$ se suma $\rho g\Delta h$,
- en un tramo de ascenso de $\Delta h$ se resta $\rho g\Delta h$,
- un tramo horizontal dentro del mismo líquido aporta cero.

En la figura, la rama izquierda contiene agua y la derecha contiene aceite sobre agua. Las dos ramas están comunicadas por abajo. El recorrido entre los puntos A y B, ambos en el agua, desciende un cierto tramo, pasa por el tubo horizontal y vuelve a subir la misma altura. Las contribuciones del descenso y del ascenso son iguales y opuestas, por lo que se cancelan y A y B tienen la misma presión. Los puntos C y D, en cambio, están a la misma altura pero en líquidos distintos, C en el aceite y D en el agua. Para compararlos se parte de la interfaz agua-aceite de la rama derecha. A su misma cota, el agua de la rama izquierda tiene la misma presión porque el agua de ambas ramas está comunicada. Desde esa cota se asciende la misma distancia en el agua, hasta D, y en el aceite, hasta C. La caída de presión es mayor en el agua porque esta es más densa, por lo que la presión en C, en el aceite, es mayor que en D, en el agua.

::grafico{assi=0 linee="0,2.8 0,0 3.8,0 3.8,2.8;1.3,2.8 1.3,.6 2.5,.6 2.5,2.8;0,2.4 1.3,2.4;2.5,2.67 3.8,2.67;2.5,1.32 3.8,1.32" segmenti=".62,1.06,.62,.32;.62,.32,3.12,.32;3.12,.32,3.12,1.06" punti=".62,1.06,pieno,A;3.12,1.06,pieno,B;.62,1.69,pieno,D;3.12,1.69,pieno,C" etichette=".3,2.09,agua;2.78,1.91,aceite" xmin=-.3 xmax=4.09 ymin=-.13 ymax=2.92 titolo="A y B están a la misma cota en el agua. Para comparar C con D hay que atravesar la interfaz agua-aceite."}
:::

## Presión absoluta y manómetros

:::osservazione{#manometri titolo="Comparación de presiones"}
La **presión absoluta** $p_{\mathrm{ass}}$ se mide a partir del vacío, donde la presión es cero, por lo que siempre es positiva. La **presión relativa**, también llamada **manométrica**, es la diferencia entre la presión absoluta y la presión atmosférica local $p_{\mathrm{atm}}$:
$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{atm}}.
$$
Una lectura relativa nula significa que dentro y fuera hay la misma presión. Una lectura negativa significa que la presión interna es menor que la atmosférica. Una pared con fluido a ambos lados recibe dos fuerzas opuestas, cada una perpendicular a la pared. La fuerza resultante se calcula multiplicando el área por la diferencia entre las dos presiones.

Un **manómetro en U** es un tubo doblado en forma de U que contiene un líquido y cuyas ramas están conectadas cada una a un gas. Si el líquido es homogéneo, dos puntos a la misma cota dentro del mismo líquido conexo tienen la misma presión. Se desprecia el peso del gas sobre las dos superficies. Al descender $\Delta h$ desde la superficie más alta hasta la cota de la superficie más baja, la presión aumenta en $\rho g\Delta h$. A esa cota, el líquido de las dos ramas tiene la misma presión, que en la rama de nivel más bajo es la presión del gas que actúa sobre su superficie. Por tanto, la presión sobre la superficie más baja supera en $\rho g\Delta h$ a la de la superficie más alta. La rama de nivel más bajo está, pues, conectada a la presión mayor. Con la misma presión en las dos ramas, las superficies están a la misma cota.
:::

:::esempio{titolo="Un manómetro de agua"}
En el manómetro de la figura, los subíndices $L$ y $R$ indican la rama izquierda y la derecha (por las iniciales en inglés de *left* y *right*). El nivel de la rama derecha está $0{,}20\,\mathrm m$ más alto que el de la izquierda. El manómetro contiene agua de densidad $1000\,\mathrm{kg/m^3}$ y se usa $g=10\,\mathrm{m/s^2}$. La diferencia de presión es
$$
p_L-p_R=\rho g\Delta h=1000\cdot10\cdot0{,}20\,\mathrm{Pa}=2000\,\mathrm{Pa},
$$
por lo que la presión del gas de la izquierda supera en $2000\,\mathrm{Pa}$ a la de la derecha. Si la rama derecha está abierta a la atmósfera, la presión relativa a la izquierda es $+2\,\mathrm{kPa}$.

::grafico{assi=0 linee="0,.7 0,0 1,0 1,.7;.2,.7 .2,.2 .8,.2 .8,.7;0,.3 .2,.3;.8,.5 1,.5" segmenti=".2,.3,.8,.3" vettori=".1,.65,.1,.34,p_L;.9,.65,.9,.52,p_R" xmin=-.3 xmax=1.4 ymin=-.1 ymax=.85 titolo="El nivel más bajo es el de la rama izquierda"}
:::

:::esempio{#riferimento-pressione titolo="Cambio de referencia y cálculo de la fuerza"}
La presión atmosférica es de $100\,\mathrm{kPa}$. Al sumar $100\,\mathrm{kPa}$ a cada lectura relativa se obtiene la presión absoluta correspondiente.

| Medio | Relativa (kPa) | Absoluta (kPa) |
| --- | ---: | ---: |
| Atmósfera | $0$ | $100$ |
| Cámara presurizada | $+12$ | $112$ |
| Cámara en depresión | $-18$ | $82$ |

Una cámara está **en depresión** cuando su presión es menor que la atmosférica. Sobre la tapa de esta cámara actúan el aire exterior a $100\,\mathrm{kPa}$ y el gas interior a $82\,\mathrm{kPa}$. Se toma como positivo el sentido del interior al exterior. La diferencia entre la presión interna y la externa es
$$
p_{\mathrm{int}}-p_{\mathrm{est}}=(82-100)\,\mathrm{kPa}=-18\,\mathrm{kPa},
$$
es decir, la lectura relativa. Sobre una tapa de $0{,}20\,\mathrm{m^2}$, la resultante vale $-18000\cdot0{,}20\,\mathrm N=-3600\,\mathrm N$. El signo menos indica que la fuerza de $3600\,\mathrm N$ se dirige hacia el interior. Ambas presiones absolutas son positivas. El signo negativo procede de su diferencia.

::grafico{assi=0 linee="-.55,-1.2 0,-1.2 0,1.2 -.55,1.2" poligoni="0,-1.2 .21,-1.2 .21,1.2 0,1.2" vettori="-1.21,.38,0,.38;1.68561,.38,.21,.38" etichette="-1.19,.7,82 kPa;.78,.7,100 kPa;-1.15,-.86,interior;.71,-.86,exterior" xmin=-1.71 xmax=2.08 ymin=-1.49 ymax=1.42 titolo="La presión externa ejerce la fuerza mayor. La resultante de las dos presiones se dirige hacia el interior."}
:::

:::esempio{#manometro-due-liquidi titolo="Un manómetro con dos líquidos"}
En la rama izquierda de un tubo en U, una columna de aceite de altura $0{,}30\,\mathrm m$ y densidad $800\,\mathrm{kg/m^3}$ está sobre el agua. La rama derecha contiene solo agua. Las dos superficies libres están expuestas a la atmósfera y se usa $g=10\,\mathrm{m/s^2}$. Se parte de la superficie del aceite y se desciende hasta la interfaz I entre el aceite y el agua. La presión aumenta en
$$
800\cdot10\cdot0{,}30\,\mathrm{Pa}=2400\,\mathrm{Pa}=2{,}4\,\mathrm{kPa}.
$$
A la cota de I, el agua de la rama derecha tiene la misma presión que en I porque el agua de ambas ramas está comunicada. Por tanto, sobre ese punto debe haber una columna de agua que produzca los mismos $2400\,\mathrm{Pa}$, es decir, de altura
$$
\frac{2400}{1000\cdot10}\,\mathrm m=0{,}24\,\mathrm m.
$$
La superficie D del agua está, por tanto, $0{,}24\,\mathrm m$ por encima de I, es decir, $0{,}30\,\mathrm m-0{,}24\,\mathrm m=0{,}06\,\mathrm m$ por debajo de la superficie libre del aceite. Las dos superficies libres tienen la misma presión y distintas cotas porque los dos líquidos tienen densidades diferentes.

::grafico{assi=0 linee="0,.76 0,0 1,0 1,.76;.22,.76 .22,.23 .78,.23 .78,.76;0,.40 .22,.40;0,.70 .22,.70;.78,.64 1,.64" segmenti=".11,.40,.89,.40;.89,.4,.89,.64" punti=".11,.40,pieno,I;.89,.64,pieno,D" etichette=".03,.58,aceite;.49,.29,agua" xmin=-.26 xmax=1.25 ymin=-.045 ymax=.87 titolo="La línea discontinua parte de la interfaz I y se mantiene a la misma cota. Las dos superficies libres están expuestas a la atmósfera."}
:::

## Principio de Pascal

:::teorema{#pascal titolo="Transmisión de una variación de presión"}
Un líquido está **confinado** si se encuentra encerrado en un recipiente. El **principio de Pascal** afirma que una variación de presión aplicada en el límite de un líquido confinado y en reposo se transmite por igual a todos los puntos del líquido si la densidad y las cotas no cambian. Aun así, la presión absoluta puede ser distinta en los diferentes puntos por el efecto de la profundidad descrito por la ley de Stevin.

Una **prensa hidráulica** está formada por dos cilindros de distinta sección, comunicados y llenos de líquido, cerrados por dos **pistones**, es decir, discos que se deslizan en los cilindros con un cierre hermético. La prensa es ideal si se cumplen tres condiciones:
- los pistones están a la misma cota,
- las masas de los pistones y los rozamientos son despreciables,
- el aire exterior ejerce la misma presión sobre los dos pistones.

En estas condiciones, la presión adicional respecto al aire exterior, llamada **exceso de presión**, es la misma debajo de los dos pistones:
$$
\frac{F_1}{A_1}=\frac{F_2}{A_2}.
$$
Aquí $F_j$, con $j=1$ o $2$, es la fuerza externa efectiva que equilibra el empuje del líquido sobre el pistón $j$ y $A_j$ es el área de ese pistón. Se deduce que $F_2=F_1\dfrac{A_2}{A_1}$, por lo que la razón $\dfrac{F_2}{F_1}$, llamada **ganancia de fuerza**, es igual a la razón entre las áreas. Para pistones circulares, el área es $\pi r^2$, así que, si se triplica el radio, el área y la fuerza se multiplican por $3^2=9$.

El aumento de fuerza en el pistón de mayor sección va acompañado de una **carrera**, es decir, un desplazamiento del pistón, más corta. Un líquido es **incompresible** si su volumen no cambia al comprimirlo. Para pequeños desplazamientos $s_1$ y $s_2$, el volumen que sale de un cilindro entra en el otro, por lo que $A_1s_1=A_2s_2$. Los pistones se mueven en sentidos opuestos. El **trabajo** de una fuerza paralela al desplazamiento es el producto de la fuerza por el desplazamiento. Si se representa con $p$ el exceso de presión común, se cumple
$$
F_1s_1=pA_1s_1=pA_2s_2=F_2s_2.
$$
Por tanto, los trabajos de entrada y de salida tienen el mismo módulo si se desprecian las pérdidas (por ejemplo, el rozamiento de los pistones) y las variaciones de cota. Con rozamiento, el trabajo de salida es menor que el de entrada.

Si las cotas de los pistones son distintas, a la relación entre las presiones del líquido se añade el término $\rho g\Delta z$ de la ley de Stevin, donde $\Delta z$ es el desnivel entre los pistones. Si las presiones externas son distintas, para cada pistón se calcula la diferencia entre la presión interna $p_{\mathrm{int},j}$ (en el líquido, debajo del pistón) y la presión externa $p_{\mathrm{ext},j}$ (encima del pistón). Al multiplicar por el área se obtiene la carga efectiva
$$
F_j=A_j(p_{\mathrm{int},j}-p_{\mathrm{ext},j}),
$$
con signo positivo cuando la fuerza se dirige hacia el líquido. La razón entre las áreas multiplica la fuerza, pero no la energía.

:::

:::esempio{titolo="Fuerza disponible y desplazamiento"}
El área grande es cinco veces el área pequeña. Un empuje de $80\,\mathrm N$ en el pistón pequeño equilibra $80\cdot5\,\mathrm N=400\,\mathrm N$ en el grande. Una carrera de $10\,\mathrm{cm}$ en el pequeño produce $\dfrac{10}{5}\,\mathrm{cm}=2\,\mathrm{cm}$ en el grande. Al convertir las carreras a metros, los dos productos de fuerza por carrera valen
$$
80\cdot0{,}10\,\mathrm J=8\,\mathrm J,
\qquad 400\cdot0{,}020\,\mathrm J=8\,\mathrm J.
$$
:::

:::esempio{#pistoni-quote-diverse titolo="Aplicar presión y sostener una carga a distintas cotas"}
En el líquido de una prensa, el pistón grande está $\Delta z$ más alto. Según la ley de Stevin, la presión interna bajo el pistón superior es inferior en una cantidad $\rho g\Delta z$ a la que hay bajo el pistón inferior. Por ejemplo, con aceite de densidad $800\,\mathrm{kg/m^3}$, $g=10\,\mathrm{m/s^2}$ y $\Delta z=1{,}0\,\mathrm m$, se cumple
$$
\rho g\Delta z=800\cdot10\cdot1{,}0\,\mathrm{Pa}=8000\,\mathrm{Pa}=8\,\mathrm{kPa}.
$$
Así pues, una presión relativa de $26\,\mathrm{kPa}$ bajo el pistón inferior pasa a ser de $26\,\mathrm{kPa}-8\,\mathrm{kPa}=18\,\mathrm{kPa}$ bajo el superior. Sobre los dos pistones hay aire a la misma presión, por lo que la carga sobre el pistón superior, de área $0{,}030\,\mathrm{m^2}$, vale
$$
F_2=18000\cdot0{,}030\,\mathrm N=540\,\mathrm N.
$$
El líquido que pasa de una rama a otra cambia de altura y, por tanto, de energía potencial. Por eso la comparación entre los trabajos de los dos pistones incluye también esta variación.

::grafico{assi=0 linee="0,1.1 0,-.65 4,-.65 4,2.05;.7,1.1 .7,-.18 2.12,-.18 2.12,2.05;0,.58 .7,.58;2.12,1.58 4,1.58" segmenti=".7,.58,2.12,.58;1.73,.58,1.73,1.58;1.73,1.58,2.12,1.58" vettori=".35,1.27,.35,.66,F₁;3.06,2.42,3.06,1.66,F₂" etichette="1.22,1.16,Δz;.03,.1,A₁;2.26,.96,A₂" xmin=-.35 xmax=4.3 ymin=-.78 ymax=2.62 titolo="La cota del pistón superior produce una disminución hidrostática de la presión entre A₁ y A₂."}
:::

## Principio de Arquímedes

:::teorema{#archimede titolo="Empuje del fluido"}
El **principio de Arquímedes** afirma que un cuerpo sumergido en un fluido en reposo recibe una fuerza hacia arriba, llamada **empuje hidrostático** o empuje de Arquímedes, igual al peso del fluido desplazado. El fluido desplazado es el que ocuparía el espacio de la parte sumergida del cuerpo. Si la densidad del fluido es constante,
$$
F_A=\rho_f gV_{\mathrm{imm}},
$$
donde $\rho_f$ es la densidad del fluido y $V_{\mathrm{imm}}$ el volumen sumergido del cuerpo.

Se sustituye por un momento el cuerpo por el fluido que ocuparía el mismo espacio. Este volumen de fluido permanece en reposo, por lo que las presiones del fluido que lo rodea equilibran su peso. Al volver a colocar el cuerpo en su sitio, las presiones que lo rodean siguen siendo las mismas, por lo que ejercen sobre el cuerpo la misma fuerza resultante, igual al peso del fluido desplazado y dirigida hacia arriba.

Se obtiene el mismo resultado con un prisma sumergido de dos caras horizontales de área $A$ y altura $h$. Las presiones sobre las caras laterales producen fuerzas horizontales que se anulan por pares. Según la ley de Stevin, la presión en la cara inferior supera a la de la cara superior en $\rho_f gh$. Por tanto, la fuerza hacia arriba sobre la cara inferior supera a la fuerza hacia abajo sobre la cara superior en $\rho_f gh\cdot A=\rho_f gAh$. Como $Ah$ es el volumen del prisma, $\rho_f gAh$ es el peso del líquido desplazado.

Un **dinamómetro** es un instrumento de muelle que mide una fuerza. Si el cuerpo cuelga de un hilo tenso sujeto por arriba, está en reposo y sobre él solo actúan el peso, el empuje y la tensión $T$ del hilo, el equilibrio vertical da $T+F_A-mg=0$, es decir,
$$
T=mg-F_A.
$$
La tensión que indica el dinamómetro se llama **peso aparente**. Un hilo solo puede tirar, por lo que una tensión negativa indica que un hilo suspendido desde arriba no puede mantener el cuerpo en la posición supuesta. Cuando el empuje supera al peso, para mantener el cuerpo totalmente sumergido se necesita una fuerza hacia abajo, por ejemplo, la de un hilo fijado por debajo. Si el cuerpo acelera, según la segunda ley de Newton, la suma de las fuerzas verticales, cada una con su signo, es igual a $ma$.
:::

:::esempio{titolo="Peso aparente de un bloque"}
Un bloque de $4\,\mathrm{kg}$ y volumen $10^{-3}\,\mathrm{m^3}$ está totalmente sumergido en agua y cuelga en reposo de un dinamómetro. Con $g=10\,\mathrm{m/s^2}$, su peso vale $4\cdot10\,\mathrm N=40\,\mathrm N$ y el empuje $1000\cdot10\cdot10^{-3}\,\mathrm N=10\,\mathrm N$. La tensión que indica el dinamómetro es $40\,\mathrm N-10\,\mathrm N=30\,\mathrm N$. El volumen y el peso del bloque son iguales antes y después de la inmersión.

::grafico{assi=0 poligoni="-.75,-.6 .75,-.6 .75,.6 -.75,.6" linee="-2,1 2,1;0,.6 0,2.6" vettori="-.35,0,-.35,.5,F_A;0,0,0,-2,P;.37,0,.37,1.5,T" xmin=-2 xmax=2 ymin=-2.5 ymax=2.8 titolo="El empuje y la tensión hacia arriba equilibran el peso hacia abajo"}
:::

:::osservazione{#spinta-stratificata titolo="Qué fluido se desplaza"}
Un cuerpo situado a ambos lados de la interfaz entre dos líquidos desplaza un volumen de cada uno. Se representa con $V_o$ el volumen sumergido en el aceite y con $V_a$ el sumergido en el agua. El empuje es la suma de los pesos de los dos líquidos desplazados:
$$
F_A=g(\rho_oV_o+\rho_aV_a).
$$
La **densidad efectiva** del fluido desplazado es la densidad media de los dos líquidos, en la que cada uno contribuye en proporción al volumen desplazado:
$$
\rho_{\mathrm{eff}}=\frac{\rho_oV_o+\rho_aV_a}{V_o+V_a}.
$$
Este cálculo es válido si el líquido ejerce presión sobre todas las caras sumergidas del cuerpo. Un cuerpo **forma un cierre hermético** con el fondo cuando se adhiere a él sin dejar pasar el líquido. En ese caso, el líquido no llega por debajo de la cara de apoyo, por lo que falta la fuerza hacia arriba sobre esa cara.

::grafico{assi=0 poligoni="-.63,-1.2 .63,-1.2 .63,.82 -.63,.82" linee="-2,1.25 2,1.25;-2,0 -.63,0;.63,0 2,0" segmenti="-.63,0,.63,0" etichette="-1.65,.69,aceite;-1.65,-.67,agua;-.14,.43,Vₒ;-.14,-.62,Vₐ" xmin=-2.22 xmax=2.22 ymin=-1.46 ymax=1.62 titolo="El cuerpo desplaza aceite por encima de la interfaz y agua por debajo. El empuje es el peso de los dos volúmenes desplazados."}
:::

:::osservazione{#recipiente-sulla-bilancia titolo="Qué mide la báscula situada bajo el depósito"}
Un depósito de agua está apoyado en una báscula y se sumerge en el agua un cuerpo que cuelga de un dinamómetro sujeto a un soporte externo. El líquido empuja el cuerpo hacia arriba con una fuerza $F_A$. Por la tercera ley de la dinámica (a toda acción le corresponde una reacción igual y opuesta), el cuerpo presiona el líquido hacia abajo con la misma fuerza. Si no se derrama agua y el cuerpo no toca el depósito, la lectura de la báscula aumenta, por tanto, en $F_A$. En cambio, el dinamómetro situado sobre el cuerpo marca $F_A$ menos que en el aire si se desprecia el empuje del aire.

::grafico{assi=0 linee="-1.7,1.32 -1.7,-1.06 1.7,-1.06 1.7,1.32;-1.7,.83 1.7,.83;0,.38 0,1.72;-.79,1.72 .79,1.72" poligoni="-.43,-.46 .43,-.46 .43,.38 -.43,.38;-1.32,-1.4 1.32,-1.4 1.32,-1.06 -1.32,-1.06" vettori="-.25,-.27,-.25,.46,F_A;.83,-.2,.83,-.93,F_A" etichette="-1.13,-1.23,balanza" xmin=-1.9 xmax=1.93 ymin=-1.62 ymax=1.89 titolo="El hilo tiene un soporte independiente. La flecha hacia abajo representa la fuerza ejercida por el cuerpo sobre el agua."}
:::

## Flotación

:::teorema{#galleggiamento titolo="Fracción sumergida"}
Un cuerpo libre flota en equilibrio y sobre él solo actúan el peso y el empuje. Las dos fuerzas tienen igual módulo:
$$
\rho_f gV_{\mathrm{imm}}=mg.
$$
La **densidad media** del cuerpo es $\rho_c=\dfrac{m}{V_{\mathrm{tot}}}$, donde $V_{\mathrm{tot}}$ es el volumen exterior del cuerpo, por lo que $m=\rho_cV_{\mathrm{tot}}$. Al sustituir se obtiene $\rho_f gV_{\mathrm{imm}}=\rho_cV_{\mathrm{tot}}g$ y, al dividir por $\rho_f gV_{\mathrm{tot}}$,
$$
\frac{V_{\mathrm{imm}}}{V_{\mathrm{tot}}}=\frac{\rho_c}{\rho_f}.
$$
En un líquido más denso, el mismo cuerpo tiene una fracción sumergida menor. El valor de la razón permite distinguir tres casos:
- si es menor que uno, una parte del cuerpo queda fuera del líquido,
- si es igual a uno, en el modelo ideal el cuerpo está en equilibrio totalmente sumergido,
- si es mayor que uno, incluso al sumergir todo el cuerpo, el líquido desplazado no basta para sostenerlo y el cuerpo se hunde.

Para un cuerpo hueco, como una caja o un barco, se usan la masa total (paredes, aire y contenido) y el volumen exterior que mantiene fuera el líquido. Si se añade una carga, aumenta el volumen sumergido necesario para flotar. El balance de las fuerzas verticales da la profundidad de inmersión en el equilibrio. Para saber si el cuerpo vuelve a enderezarse tras una pequeña inclinación, se estudia cómo cambian el punto de aplicación del empuje y los momentos de las fuerzas (observación siguiente).
:::

:::esempio{titolo="Inmersión adicional bajo carga"}
Una plataforma flota en agua y su sección horizontal tiene un área constante de $0{,}50\,\mathrm{m^2}$. Se añade una carga de $25\,\mathrm{kg}$. Para sostenerla hay que desplazar $25\,\mathrm{kg}$ más de agua, es decir, un volumen de $\dfrac{25}{1000}\,\mathrm{m^3}=0{,}025\,\mathrm{m^3}$. Al dividir por el área se obtiene un descenso de
$$
\frac{0{,}025}{0{,}50}\,\mathrm m=0{,}050\,\mathrm m.
$$
El cálculo es válido si el borde superior de la plataforma permanece por encima del nivel del agua. Si el área de la sección cambia con la profundidad, el volumen adicional se calcula capa por capa, sumando los productos del área por el espesor de cada capa.
:::

:::osservazione{#momento-raddrizzante titolo="Empuje y peso tras una pequeña inclinación"}
El peso actúa a lo largo de la vertical que pasa por el centro de masas G de la embarcación. En un líquido homogéneo, el empuje actúa a lo largo de la vertical que pasa por el centro geométrico B del volumen sumergido, llamado **centro de empuje**. Cuando la embarcación se inclina, la parte sumergida cambia de forma y B se desplaza. El peso y el empuje tienen el mismo módulo y sentidos opuestos, pero actúan sobre rectas distintas. Forman, por tanto, un **par de fuerzas** que hace girar el cuerpo. En el dibujo, la embarcación está inclinada en sentido horario y el empuje actúa a la derecha de G. Por tanto, el par hace girar la embarcación en sentido antihorario, es decir, en sentido opuesto a la inclinación, y la endereza. Hay dos casos:
- si el par se opone a la inclinación, el equilibrio es estable,
- si una modificación de la carga desplaza G de modo que el par aumenta la inclinación, el equilibrio es inestable.

::grafico{assi=0 uguale=1 poligoni="-1.4,.60 1.36,.03 1.09,-.62 -.54,-.29" linee="-2.03,-.14 -.684944,-.14;1.289385,-.14 1.98,-.14" vettori=".05,.19,.05,-.88,P;.46,-.308593,.46,.761407,F_A" punti=".05,.19,pieno,G;.46,-.308593,pieno,B" xmin=-2.08 xmax=2.13 ymin=-1.02 ymax=1.03 titolo="El peso y el empuje, de igual módulo, actúan sobre verticales distintas. Sus posiciones determinan el sentido del par."}
:::
