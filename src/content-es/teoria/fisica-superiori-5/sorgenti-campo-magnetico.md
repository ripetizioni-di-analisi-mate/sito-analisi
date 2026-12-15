---
titolo: "Fuentes del campo magnético y teorema de Ampère"
sommario: "Cómo producen el campo magnético las corrientes en un hilo rectilíneo, una espira y un solenoide, la fuerza entre dos hilos paralelos y la definición del amperio, el flujo del campo magnético y el teorema de Gauss para el magnetismo, la circulación y el teorema de Ampère con sus aplicaciones, y las propiedades magnéticas de los materiales."
---

## Campo magnético de un hilo rectilíneo

:::osservazione{#esperienza-biot-savart titolo="Las mediciones de Biot y Savart"}
El experimento de Oersted muestra que un hilo por el que circula una corriente orienta una aguja magnética situada cerca del hilo y, por tanto, produce un campo magnético. En 1820 Biot y Savart midieron este campo alrededor de un hilo rectilíneo largo contando las oscilaciones de una aguja magnética a distintas distancias del hilo y con distintas intensidades de corriente. De las mediciones concluyeron que el campo es perpendicular al hilo y al segmento que mide la distancia al hilo, que su módulo es *directamente* proporcional a la corriente e *inversamente* proporcional a la distancia.
:::

:::teorema{#legge-biot-savart titolo="Ley de Biot-Savart"}
Consideremos un hilo rectilíneo muy largo, que se representa como un **hilo infinito**, por el que circula la corriente $I$. En un punto a una distancia $r$ del hilo, el campo magnético tiene módulo
$$
B = \frac{\mu_0 I}{2\pi r} ,
$$
donde $\mu_0 = 4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ es la **permeabilidad magnética del vacío**. Es una ley experimental que resume las mediciones de Biot y Savart.

Las líneas de campo son circunferencias centradas en el hilo, en planos perpendiculares a este. El sentido se halla con la **regla de la mano derecha**. Si el pulgar apunta en el sentido de la corriente, los dedos curvados indican el sentido en el que las líneas giran alrededor del hilo. La ley sirve para calcular el campo cerca de hilos y cables. Por ejemplo, un hilo por el que circulan $5{,}0\,\mathrm{A}$ produce a $2{,}0\,\mathrm{cm}$ el campo
$$
B = \frac{4\pi \cdot 10^{-7} \cdot 5{,}0}{2\pi \cdot 0{,}020}\,\mathrm{T} = 5{,}0 \cdot 10^{-5}\,\mathrm{T} ,
$$
que es del mismo orden de magnitud que el campo magnético terrestre.

::grafico{assi=0 uguale=1 unicolore=1 punti="0,0,pieno" linee="0.160,0.000 0.148,0.061 0.113,0.113 0.061,0.148 0.000,0.160 -0.061,0.148 -0.113,0.113 -0.148,0.061 -0.160,0.000 -0.148,-0.061 -0.113,-0.113 -0.061,-0.148 -0.000,-0.160 0.061,-0.148 0.113,-0.113 0.148,-0.061 0.160,-0.000;1.000,0.000 0.991,0.131 0.966,0.259 0.924,0.383 0.866,0.500 0.793,0.609 0.707,0.707 0.609,0.793 0.500,0.866 0.383,0.924 0.259,0.966 0.131,0.991 0.000,1.000 -0.131,0.991 -0.259,0.966 -0.383,0.924 -0.500,0.866 -0.609,0.793 -0.707,0.707 -0.793,0.609 -0.866,0.500 -0.924,0.383 -0.966,0.259 -0.991,0.131 -1.000,0.000 -0.991,-0.131 -0.966,-0.259 -0.924,-0.383 -0.866,-0.500 -0.793,-0.609 -0.707,-0.707 -0.609,-0.793 -0.500,-0.866 -0.383,-0.924 -0.259,-0.966 -0.131,-0.991 -0.000,-1.000 0.131,-0.991 0.259,-0.966 0.383,-0.924 0.500,-0.866 0.609,-0.793 0.707,-0.707 0.793,-0.609 0.866,-0.500 0.924,-0.383 0.966,-0.259 0.991,-0.131 1.000,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000;3.000,0.000 2.974,0.392 2.898,0.776 2.772,1.148 2.598,1.500 2.380,1.826 2.121,2.121 1.826,2.380 1.500,2.598 1.148,2.772 0.776,2.898 0.392,2.974 0.000,3.000 -0.392,2.974 -0.776,2.898 -1.148,2.772 -1.500,2.598 -1.826,2.380 -2.121,2.121 -2.380,1.826 -2.598,1.500 -2.772,1.148 -2.898,0.776 -2.974,0.392 -3.000,0.000 -2.974,-0.392 -2.898,-0.776 -2.772,-1.148 -2.598,-1.500 -2.380,-1.826 -2.121,-2.121 -1.826,-2.380 -1.500,-2.598 -1.148,-2.772 -0.776,-2.898 -0.392,-2.974 -0.000,-3.000 0.392,-2.974 0.776,-2.898 1.148,-2.772 1.500,-2.598 1.826,-2.380 2.121,-2.121 2.380,-1.826 2.598,-1.500 2.772,-1.148 2.898,-0.776 2.974,-0.392 3.000,-0.000" vettori="1,0,1,0.8,B;0,2,-0.9,2;-3,0,-3,-0.9;0,-3,0.9,-3" segmenti="0,0,-1.414,1.414" etichette="0.25,0.3,I;-0.95,0.55,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Las líneas de campo de un hilo rectilíneo con la corriente $I$ saliendo del papel ($\odot$) son circunferencias centradas en el hilo que se recorren en sentido antihorario. El campo vale $B = \dfrac{\mu_0 I}{2\pi r}$"}

:::

:::osservazione{#simboli-entrante-uscente titolo="Vectores perpendiculares al papel"}
En las figuras, el símbolo $\odot$ indica un vector o una corriente que sale del papel hacia el observador y el símbolo $\otimes$, un vector o una corriente que entra en el papel. El primer símbolo representa la punta de una flecha y el segundo, su cola. Si la corriente sale del papel, la regla de la mano derecha da líneas de campo que se recorren en sentido antihorario. Si la corriente entra en el papel, las líneas se recorren en sentido horario.
:::

:::esempio{#sovrapposizione-fili titolo="Campo de dos hilos paralelos"}
Cuando varias corrientes producen un campo en el mismo punto, el campo total es la suma vectorial de los campos de cada corriente. Esta propiedad se llama **principio de superposición**.

Dos hilos paralelos están separados por $10\,\mathrm{cm}$ y por ellos circulan en el mismo sentido las corrientes $I_1 = 4{,}0\,\mathrm{A}$ y $I_2 = 6{,}0\,\mathrm{A}$. En el punto medio $M$ la distancia a cada hilo es $r = 5{,}0\,\mathrm{cm}$, por lo que
$$
B_1 = \frac{\mu_0 I_1}{2\pi r} = \frac{2 \cdot 10^{-7} \cdot 4{,}0}{0{,}050}\,\mathrm{T} = 1{,}6 \cdot 10^{-5}\,\mathrm{T} ,
\qquad
B_2 = \frac{2 \cdot 10^{-7} \cdot 6{,}0}{0{,}050}\,\mathrm{T} = 2{,}4 \cdot 10^{-5}\,\mathrm{T} .
$$
Las corrientes tienen el mismo sentido y $M$ está entre los dos hilos, por lo que, según la regla de la mano derecha, los dos campos en $M$ tienen sentidos opuestos. Por tanto, el campo total tiene módulo $B_2 - B_1 = 8{,}0 \cdot 10^{-6}\,\mathrm{T}$ y el sentido del campo del hilo $2$.
:::

## Campo de una espira y de un solenoide

:::teorema{#campo-spira titolo="Campo en el centro de una espira circular"}
Una espira circular de radio $R$ por la que circula la corriente $I$ produce en su centro un campo perpendicular al plano de la espira, de módulo
$$
B = \frac{\mu_0 I}{2R} .
$$
El sentido se halla con la regla de la mano derecha. Si los dedos se curvan en el sentido de la corriente en la espira, el pulgar indica el sentido del campo en el centro. Una **bobina plana** de $N$ espiras superpuestas produce un campo $N$ veces mayor, $B = \dfrac{\mu_0 N I}{2R}$. La fórmula se obtiene sumando las contribuciones de los tramos de la espira mediante un cálculo que se estudia en la universidad. Aquí se utiliza sin demostración.

Para una espira de radio $5{,}0\,\mathrm{cm}$ por la que circulan $4{,}0\,\mathrm{A}$, el campo en el centro es
$$
B = \frac{4\pi \cdot 10^{-7} \cdot 4{,}0}{2 \cdot 0{,}050}\,\mathrm{T} \approx 5{,}0 \cdot 10^{-5}\,\mathrm{T} ,
$$
y una bobina de $50$ espiras de las mismas dimensiones produce $2{,}5 \cdot 10^{-3}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 punti="0,1.2,pieno;0,0,pieno,O" curve="0.45*cos(t),1.2*sin(t),0,6.29" legenda=0 linee="0.160,1.200 0.148,1.261 0.113,1.313 0.061,1.348 0.000,1.360 -0.061,1.348 -0.113,1.313 -0.148,1.261 -0.160,1.200 -0.148,1.139 -0.113,1.087 -0.061,1.052 -0.000,1.040 0.061,1.052 0.113,1.087 0.148,1.139 0.160,1.200;0.160,-1.200 0.148,-1.139 0.113,-1.087 0.061,-1.052 0.000,-1.040 -0.061,-1.052 -0.113,-1.087 -0.148,-1.139 -0.160,-1.200 -0.148,-1.261 -0.113,-1.313 -0.061,-1.348 -0.000,-1.360 0.061,-1.348 0.113,-1.313 0.148,-1.261 0.160,-1.200;-0.113,-1.313 0.113,-1.087;-0.113,-1.087 0.113,-1.313" segmenti="-2.2,0,2.6,0" vettori="0,0,1.6,0,B" etichette="0.3,1.55,I;0.3,-1.6,I;2.4,-0.3,eje" xmin=-2.4 xmax=3 ymin=-1.8 ymax=1.8 titolo="En la espira vista de canto, la corriente sale del papel por arriba ($\odot$) y entra por abajo ($\otimes$). En el centro $O$, el campo es perpendicular al plano de la espira y vale $B = \dfrac{\mu_0 I}{2R}$"}

:::

:::osservazione{#spira-come-magnete titolo="La espira se comporta como un pequeño imán"}
Las líneas de campo de una espira entran por una cara y salen por la otra, como las de un imán en forma de disco. La cara de la que salen las líneas se comporta como un polo norte y la otra como un polo sur. Por tanto, dos espiras coaxiales por las que circulan corrientes en el mismo sentido se atraen, como dos imanes alineados sobre el mismo eje con el polo norte de uno frente al polo sur del otro. El momento magnético de la espira, $\vec{\mu} = I S\,\hat{n}$, introducido en el tema sobre el campo magnético y la fuerza de Lorentz, tiene el sentido del campo en el centro.
:::

:::definizione{#solenoide titolo="Solenoide"}
Un **solenoide** es un hilo enrollado en hélice sobre un cilindro, con espiras muy juntas y contiguas. Si la longitud $\ell$ del solenoide es mucho mayor que el radio de las espiras, en el interior el campo es **uniforme** y paralelo al eje, mientras que en el exterior es despreciable. Con $N$ espiras por las que circula la corriente $I$, el campo interior vale
$$
B = \mu_0\,\frac{N}{\ell}\,I = \mu_0\, n I ,
$$
donde $n = \dfrac{N}{\ell}$ es el número de espiras por unidad de longitud. La fórmula se obtiene con el teorema de Ampère. El sentido del campo interior se halla como en la espira y el solenoide tiene un polo norte y un polo sur en sus dos extremos, como un imán de barra.

El solenoide sirve para producir en el laboratorio un campo magnético uniforme de valor conocido. Por ejemplo, $400$ espiras enrolladas a lo largo de $20\,\mathrm{cm}$ dan $n = 2{,}0 \cdot 10^{3}$ espiras por metro. Con $I = 2{,}5\,\mathrm{A}$ el campo interior es $B = 4\pi \cdot 10^{-7} \cdot 2{,}0 \cdot 10^{3} \cdot 2{,}5\,\mathrm{T} \approx 6{,}3 \cdot 10^{-3}\,\mathrm{T}$.
:::

## Fuerza entre dos hilos paralelos y definición del amperio

:::richiamo{titolo="Fuerza magnética sobre un hilo rectilíneo"}
Un hilo rectilíneo de longitud $\ell$, por el que circula la corriente $I$ y que está inmerso en un campo magnético uniforme $\vec{B}$, experimenta la fuerza $\vec{F} = I\,\vec{\ell} \times \vec{B}$, donde $\vec{\ell}$ tiene módulo $\ell$ y el sentido de la corriente. Si el hilo es perpendicular al campo, el módulo de la fuerza es $F = I \ell B$.
:::

::::teorema{#forza-tra-fili titolo="Fuerza entre dos hilos paralelos"}
Por dos hilos rectilíneos infinitos y paralelos, separados por una distancia $d$ en el vacío, circulan las corrientes $I_1$ y $I_2$. Sobre un tramo de longitud $\ell$ de cada hilo actúa una fuerza perpendicular a los hilos, de módulo
$$
F = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
La fuerza es **atractiva** si las corrientes tienen el mismo sentido y **repulsiva** si tienen sentidos opuestos. Las fuerzas sobre los dos hilos tienen el mismo módulo y sentidos opuestos, como predice la tercera ley de Newton.

Por ejemplo, dos hilos separados por $5{,}0\,\mathrm{cm}$, por los que circulan $10\,\mathrm{A}$ y $20\,\mathrm{A}$, ejercen entre sí sobre un tramo de $2{,}0\,\mathrm{m}$ la fuerza
$$
F = \frac{4\pi \cdot 10^{-7} \cdot 10 \cdot 20 \cdot 2{,}0}{2\pi \cdot 0{,}050}\,\mathrm{N} = 1{,}6 \cdot 10^{-3}\,\mathrm{N} .
$$

::grafico{assi=0 uguale=1 linee="3.680,3.000 3.670,3.050 3.642,3.092 3.600,3.120 3.550,3.130 3.500,3.120 3.458,3.092 3.430,3.050 3.420,3.000 3.430,2.950 3.458,2.908 3.500,2.880 3.550,2.870 3.600,2.880 3.642,2.908 3.670,2.950 3.680,3.000;3.458,2.908 3.642,3.092;3.458,3.092 3.642,2.908;0,0 0,4;3,0 3,4" vettori="0,0.4,0,1.4,I₁;3,0.4,3,1.4,I₂;0,2.2,0.9,2.2,F;3,2.2,2.1,2.2,F" segmenti="0,3.7,3,3.7" punti="0,2.2,pieno;3,2.2,pieno" etichette="1.42,3.85,d;3.8,3.25,B₁" xmin=-1 xmax=4.4 ymin=-0.3 ymax=4.2 titolo="En dos hilos paralelos con corrientes del mismo sentido, el campo $\vec{B}_1$ del primero entra en el papel ($\otimes$) en los puntos del segundo hilo y las dos fuerzas son atractivas"}

:::dimostrazione
La idea es calcular el campo del primer hilo en la posición del segundo y después aplicar al segundo hilo la fórmula de la fuerza sobre un hilo rectilíneo.

Por la ley de Biot-Savart, en cada punto del hilo $2$ el campo producido por el hilo $1$ tiene módulo
$$
B_1 = \frac{\mu_0 I_1}{2\pi d} .
$$
Todos los puntos del hilo $2$ están a la misma distancia $d$ del hilo $1$, por lo que el campo $B_1$ tiene el mismo módulo a lo largo de todo el hilo $2$. Las líneas de campo del hilo $1$ son circunferencias centradas en el hilo $1$, de modo que $\vec{B}_1$ es perpendicular al hilo $2$ y tiene la misma dirección en todos sus puntos. Por tanto, el hilo $2$ está en un campo uniforme perpendicular a él y la fuerza sobre un tramo suyo de longitud $\ell$ tiene módulo
$$
F = I_2\,\ell\,B_1 = I_2\,\ell\,\frac{\mu_0 I_1}{2\pi d} = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
Para determinar el sentido se considera la figura, con las corrientes hacia arriba. Por la regla de la mano derecha el campo del hilo $1$ en los puntos del hilo $2$ entra en el papel. El producto vectorial $\vec{\ell} \times \vec{B}_1$, con $\vec{\ell}$ hacia arriba y $\vec{B}_1$ entrante, se dirige hacia la izquierda, es decir, hacia el hilo $1$, por lo que la fuerza es atractiva. Si $I_2$ tiene sentido opuesto, el vector $\vec{\ell}$ cambia de sentido y con él la fuerza, que se vuelve repulsiva.
:::
::::

:::definizione{#definizione-ampere titolo="Definición del amperio"}
Hasta 2019, el **amperio** se definía mediante la fuerza entre dos hilos paralelos. Un amperio es la intensidad de la corriente constante que, mantenida en dos hilos rectilíneos paralelos, infinitos y de sección despreciable, situados a $1\,\mathrm{m}$ de distancia en el vacío, produce entre los hilos una fuerza de $2 \cdot 10^{-7}\,\mathrm{N}$ por cada metro de longitud. El valor se comprueba con la fórmula de la fuerza entre hilos.
$$
\frac{F}{\ell} = \frac{4\pi \cdot 10^{-7} \cdot 1 \cdot 1}{2\pi \cdot 1}\,\mathrm{N/m} = 2 \cdot 10^{-7}\,\mathrm{N/m} .
$$
Esta definición relacionaba la unidad de corriente con medidas mecánicas de fuerza y longitud y, en consecuencia, el culombio se definía como $1\,\mathrm{A\cdot s}$. Desde 2019 el Sistema Internacional fija el valor exacto de la carga elemental $e$ y el amperio corresponde al paso de unas $6{,}24 \cdot 10^{18}$ cargas elementales por segundo. El valor de $\mu_0$ sigue siendo $4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ con un error inferior a una parte por cada mil millones.
:::

## Flujo del campo magnético y teorema de Gauss

:::definizione{#flusso-campo-magnetico titolo="Flujo del campo magnético"}
Se considera una superficie $S$ y se elige en ella un sentido, llamado sentido de la normal. La superficie se divide en partes tan pequeñas que cada una se puede considerar plana y el campo sobre ella se puede considerar constante. A cada parte, de área $\Delta S$, se le asocia el vector $\Delta\vec{S} = \Delta S\,\hat{n}$, donde $\hat{n}$ es el vector unitario perpendicular a la parte y orientado en el sentido elegido. El **flujo del campo magnético** a través de $S$ es la suma de los productos escalares
$$
\Phi(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{S} = \sum B\,\Delta S \cos\theta ,
$$
donde $\theta$ es el ángulo entre $\vec{B}$ y $\hat{n}$ en cada parte. La unidad de medida es el **weber**, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$.

Si la superficie es plana, de área $S$, y el campo es uniforme, todos los términos de la suma tienen el mismo $\theta$, por lo que
$$
\Phi(\vec{B}) = B S \cos\theta .
$$
El flujo es máximo cuando el campo es perpendicular a la superficie ($\theta = 0^\circ$), nulo cuando es paralelo a la superficie ($\theta = 90^\circ$) y negativo cuando la atraviesa en sentido opuesto a la normal. Para un cuadrado de lado $10\,\mathrm{cm}$ en un campo uniforme de $0{,}20\,\mathrm{T}$, con $\theta = 60^\circ$, se tiene $\Phi(\vec{B}) = 0{,}20 \cdot 0{,}010 \cdot \cos 60^\circ\,\mathrm{Wb} = 1{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. Las variaciones del flujo producen las corrientes inducidas que se estudian en el tema de la inducción electromagnética.

::grafico{assi=0 uguale=1 unicolore=1 linee="2.5,0.6 3.7,3.4" vettori="-0.5,0.6,1.3,0.6;-0.5,1.6,1.3,1.6,B;-0.5,2.6,1.3,2.6;-0.5,3.6,1.3,3.6;3.100,2.000,4.295,1.488,n̂" segmenti="3.100,2.000,4.7,2.000" punti="3.100,2.000,pieno" etichette="4.25,1.82,θ;2.2,3.2,S" xmin=-0.8 xmax=5 ymin=0.2 ymax=4 titolo="En una superficie plana $S$ vista de canto en un campo uniforme $\vec{B}$, el flujo es $\Phi(\vec{B}) = B S \cos\theta$, donde $\theta$ es el ángulo entre $\vec{B}$ y el vector unitario normal $\hat{n}$"}

:::

:::attenzione
El flujo y el campo son magnitudes distintas. El campo es un vector definido en cada punto y se mide en teslas. El flujo es un número asociado a una superficie y se mide en webers. Dos espiras en el mismo campo uniforme de $0{,}20\,\mathrm{T}$, perpendiculares al campo y con áreas $0{,}010\,\mathrm{m^2}$ y $0{,}040\,\mathrm{m^2}$, están atravesadas por flujos distintos, $2{,}0 \cdot 10^{-3}\,\mathrm{Wb}$ y $8{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. Una espira paralela al mismo campo está atravesada por un flujo nulo aunque el campo en sus puntos valga $0{,}20\,\mathrm{T}$.
:::

:::teorema{#teorema-gauss-magnetismo titolo="Teorema de Gauss para el campo magnético"}
Para una superficie cerrada se elige como sentido de la normal el que apunta hacia el exterior. El flujo del campo magnético a través de *cualquier* superficie cerrada es nulo.
$$
\Phi_{S}(\vec{B}) = 0 .
$$
Es una ley experimental, uno de los principios del electromagnetismo. Para el campo eléctrico, en cambio, el teorema de Gauss da $\Phi(\vec{E}) = \dfrac{Q}{\varepsilon_0}$, donde $Q$ es la carga encerrada por la superficie. La ley para el campo magnético tiene la misma forma con $0$ en el segundo miembro, por lo que afirma que ninguna superficie cerrada encierra fuentes del campo magnético análogas a las cargas eléctricas.

El teorema sirve para determinar qué campos magnéticos son posibles. Por ejemplo, un cubo de lado $5{,}0\,\mathrm{cm}$ está inmerso en un campo uniforme de $0{,}30\,\mathrm{T}$ perpendicular a dos caras. A través de la cara por la que entra el campo, el flujo es $-0{,}30 \cdot 0{,}050^2\,\mathrm{Wb} = -7{,}5 \cdot 10^{-4}\,\mathrm{Wb}$, a través de la cara opuesta es $+7{,}5 \cdot 10^{-4}\,\mathrm{Wb}$ y a través de las otras cuatro caras, paralelas al campo, es nulo. Por tanto, la suma es cero, como predice el teorema.
:::

:::osservazione{#assenza-monopoli titolo="Ausencia de monopolos magnéticos"}
Las líneas del campo eléctrico parten de las cargas positivas y terminan en las negativas. Una carga magnética aislada, es decir, un polo norte o un polo sur por sí solo, se llamaría **monopolo magnético** y una superficie cerrada que lo encerrara estaría atravesada por un flujo distinto de cero. El teorema de Gauss para el magnetismo expresa el hecho experimental de que nunca se han observado monopolos magnéticos. En consecuencia, las líneas del campo magnético son **líneas cerradas**. Cada línea que sale de una superficie cerrada vuelve a entrar en ella por otro punto. Al partir un imán de barra en dos se obtienen dos imanes, cada uno con su polo norte y su polo sur.
:::

## Circulación del campo magnético y teorema de Ampère

:::definizione{#circuitazione-campo-magnetico titolo="Circulación del campo magnético"}
Se considera una línea cerrada $\gamma$ y se elige un sentido de recorrido. La línea se divide en tramos tan pequeños que cada uno se puede considerar rectilíneo y el campo en él se puede considerar constante. A cada tramo se le asocia el vector desplazamiento $\Delta\vec{\ell}$, tangente a la línea y orientado en el sentido del recorrido. La **circulación** del campo magnético a lo largo de $\gamma$ es la suma de los productos escalares
$$
\Gamma_\gamma(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{\ell} = \sum B\,\Delta\ell \cos\alpha ,
$$
donde $\alpha$ es el ángulo entre $\vec{B}$ y $\Delta\vec{\ell}$ en cada tramo. La unidad de medida es $\mathrm{T\cdot m}$.

Dos casos sencillos permiten calcularla. En los tramos en los que $\vec{B}$ es perpendicular a la línea, la contribución es nula porque $\cos 90^\circ = 0$. En los tramos en los que $\vec{B}$ es tangente a la línea, tiene el sentido del recorrido y su módulo es constante, la contribución es $B$ multiplicado por la longitud del tramo. Por ejemplo, en un campo uniforme de $0{,}050\,\mathrm{T}$ se considera un cuadrado de lado $20\,\mathrm{cm}$ con dos lados paralelos al campo. El lado recorrido en el sentido del campo da $0{,}050 \cdot 0{,}20\,\mathrm{T\cdot m} = 1{,}0 \cdot 10^{-2}\,\mathrm{T\cdot m}$, el lado opuesto da $-1{,}0 \cdot 10^{-2}\,\mathrm{T\cdot m}$ y los otros dos lados dan cero, por lo que la circulación es nula.
:::

:::definizione{#correnti-concatenate titolo="Corrientes encerradas"}
Se dice que una corriente está **encerrada** por la línea cerrada $\gamma$ si atraviesa una superficie cuyo borde es $\gamma$. Las corrientes que pasan por fuera de la línea no están encerradas. El signo de las corrientes encerradas se determina con la regla de la mano derecha. Si los dedos se curvan en el sentido de recorrido de $\gamma$, el pulgar indica el sentido de las corrientes que se cuentan como positivas. Para una línea en el plano del papel recorrida en sentido antihorario, las corrientes que salen del papel son positivas y las que entran son negativas.

En la figura, con $I_1 = 3{,}0\,\mathrm{A}$ saliente, $I_2 = 5{,}0\,\mathrm{A}$ entrante y $I_3$ exterior a la línea, la suma de las corrientes encerradas es $I_1 - I_2 = -2{,}0\,\mathrm{A}$.

::grafico{assi=0 uguale=1 punti="-1.2,0.4,pieno;4.4,1.5,pieno" curve="3*cos(t)+0.3*cos(2*t),2*sin(t)+0.2*sin(3*t),0,6.29" legenda=0 linee="-1.050,0.400 -1.061,0.457 -1.094,0.506 -1.143,0.539 -1.200,0.550 -1.257,0.539 -1.306,0.506 -1.339,0.457 -1.350,0.400 -1.339,0.343 -1.306,0.294 -1.257,0.261 -1.200,0.250 -1.143,0.261 -1.094,0.294 -1.061,0.343 -1.050,0.400;1.150,-0.500 1.139,-0.443 1.106,-0.394 1.057,-0.361 1.000,-0.350 0.943,-0.361 0.894,-0.394 0.861,-0.443 0.850,-0.500 0.861,-0.557 0.894,-0.606 0.943,-0.639 1.000,-0.650 1.057,-0.639 1.106,-0.606 1.139,-0.557 1.150,-0.500;0.894,-0.606 1.106,-0.394;0.894,-0.394 1.106,-0.606;4.550,1.500 4.539,1.557 4.506,1.606 4.457,1.639 4.400,1.650 4.343,1.639 4.294,1.606 4.261,1.557 4.250,1.500 4.261,1.443 4.294,1.394 4.343,1.361 4.400,1.350 4.457,1.361 4.506,1.394 4.539,1.443 4.550,1.500" vettori="0.4,1.82,-0.5,1.82" etichette="-0.95,0.62,I₁;1.25,-0.3,I₂;4.65,1.7,I₃;2.55,2.0,γ" xmin=-3.6 xmax=5.4 ymin=-2.5 ymax=2.5 titolo="La línea $\gamma$ se recorre en sentido antihorario, por lo que las corrientes salientes ($\odot$) son positivas. Las corrientes encerradas dan $I_1 - I_2$, mientras que $I_3$ no está encerrada"}

:::

:::teorema{#teorema-di-ampere titolo="Teorema de Ampère"}
En presencia de corrientes constantes en el tiempo, la circulación del campo magnético a lo largo de cualquier línea cerrada $\gamma$ es igual a $\mu_0$ multiplicado por la suma de las corrientes encerradas por $\gamma$.
$$
\Gamma_\gamma(\vec{B}) = \mu_0 \sum I_{\text{conc}} .
$$
En general, el teorema se deduce de la ley de Biot-Savart con herramientas que se estudian en la universidad. En el caso de un hilo rectilíneo, la comprobación es un cálculo directo.

El teorema permite calcular la circulación sin conocer el campo punto por punto. Para una línea que encierra las corrientes $I_1 = 3{,}0\,\mathrm{A}$ saliente y $I_2 = 5{,}0\,\mathrm{A}$ entrante se obtiene
$$
\Gamma_\gamma(\vec{B}) = 4\pi \cdot 10^{-7} \cdot (3{,}0 - 5{,}0)\,\mathrm{T\cdot m} \approx -2{,}5 \cdot 10^{-6}\,\mathrm{T\cdot m} ,
$$
y la corriente $I_3$ no aparece, aunque su campo en los puntos de $\gamma$ sea distinto de cero. En situaciones con mucha simetría el teorema también permite calcular el campo, como en el solenoide, en el hilo grueso y en el toroide.
:::

::::teorema{#verifica-ampere-filo titolo="Circulación alrededor de un hilo rectilíneo"}
Sea $\gamma$ una circunferencia de radio $r$ situada en un plano perpendicular a un hilo rectilíneo infinito por el que circula la corriente $I$, con el centro en el hilo y recorrida en el sentido que da la regla de la mano derecha. Entonces
$$
\Gamma_\gamma(\vec{B}) = \mu_0 I ,
$$
sea cual sea el radio $r$. El resultado es el previsto por el teorema de Ampère porque la circunferencia solo encierra la corriente $I$, con signo positivo. Con $I = 10\,\mathrm{A}$ la circulación vale $4\pi \cdot 10^{-7} \cdot 10\,\mathrm{T\cdot m} \approx 1{,}3 \cdot 10^{-5}\,\mathrm{T\cdot m}$, tanto para una circunferencia de $1\,\mathrm{cm}$ como para una de $1\,\mathrm{m}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno" linee="0.150,0.000 0.139,0.057 0.106,0.106 0.057,0.139 0.000,0.150 -0.057,0.139 -0.106,0.106 -0.139,0.057 -0.150,0.000 -0.139,-0.057 -0.106,-0.106 -0.057,-0.139 -0.000,-0.150 0.057,-0.139 0.106,-0.106 0.139,-0.057 0.150,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000" segmenti="0,0,1.414,1.414" vettori="0,2,-1.1,2,B;-1.414,-1.414,-0.85,-1.98,Δℓ" etichette="0.25,-0.35,I;0.55,0.95,r" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 titolo="En una circunferencia de radio $r$ centrada en el hilo y recorrida en sentido antihorario, en cada punto $\vec{B}$ es tangente y tiene el sentido de $\Delta\vec{\ell}$, por lo que $\Gamma(\vec{B}) = B \cdot 2\pi r$"}

:::dimostrazione
La idea es que a lo largo de la circunferencia el campo es siempre tangente y tiene siempre el mismo módulo, por lo que la suma que define la circulación se reduce a un producto.

Por la ley de Biot-Savart, las líneas de campo del hilo son circunferencias centradas en él, de modo que en cada punto de $\gamma$ el campo es tangente a $\gamma$. La circunferencia se recorre en el sentido de las líneas de campo, por lo que cada $\Delta\vec{\ell}$ tiene el sentido de $\vec{B}$ y $\cos\alpha = 1$. Todos los puntos de $\gamma$ distan $r$ del hilo, por lo que el campo tiene en todos ellos el mismo módulo $B = \dfrac{\mu_0 I}{2\pi r}$, que se puede sacar como factor común en la suma.
$$
\Gamma_\gamma(\vec{B}) = \sum B\,\Delta\ell = B \sum \Delta\ell = B \cdot 2\pi r .
$$
La suma de las longitudes de los tramos es la longitud de la circunferencia, $2\pi r$. Al sustituir el valor de $B$ se obtiene
$$
\Gamma_\gamma(\vec{B}) = \frac{\mu_0 I}{2\pi r} \cdot 2\pi r = \mu_0 I .
$$
El radio $r$ se simplifica, por lo que la circulación no depende de la circunferencia elegida.
:::
::::

:::osservazione{#campo-non-conservativo titolo="El campo magnético no es conservativo"}
El campo electrostático tiene circulación nula a lo largo de toda línea cerrada y por eso es conservativo y admite un potencial. En cambio, el campo magnético tiene circulación distinta de cero a lo largo de las líneas que encierran una corriente, como muestra la comprobación para el hilo rectilíneo. Por tanto, el campo magnético **no es conservativo** y para él no se define una energía potencial como para el campo electrostático.
:::

## Aplicaciones del teorema de Ampère

::::teorema{#campo-solenoide titolo="Campo en el interior de un solenoide"}
Consideremos un solenoide muy largo con $n$ espiras por unidad de longitud por las que circula la corriente $I$. Se admite, como muestran las mediciones, que lejos de los extremos el campo interior es uniforme y paralelo al eje y que el campo exterior es despreciable. Entonces el campo interior tiene módulo
$$
B = \mu_0\, n I .
$$
El campo no depende del radio del solenoide ni de la posición en el interior.

::grafico{assi=0 uguale=1 punti="0.250,1.000,pieno;0.750,1.000,pieno;1.250,1.000,pieno;1.750,1.000,pieno;2.250,1.000,pieno;2.750,1.000,pieno;3.250,1.000,pieno;3.750,1.000,pieno" linee="0.380,1.000 0.370,1.050 0.342,1.092 0.300,1.120 0.250,1.130 0.200,1.120 0.158,1.092 0.130,1.050 0.120,1.000 0.130,0.950 0.158,0.908 0.200,0.880 0.250,0.870 0.300,0.880 0.342,0.908 0.370,0.950 0.380,1.000;0.380,-1.000 0.370,-0.950 0.342,-0.908 0.300,-0.880 0.250,-0.870 0.200,-0.880 0.158,-0.908 0.130,-0.950 0.120,-1.000 0.130,-1.050 0.158,-1.092 0.200,-1.120 0.250,-1.130 0.300,-1.120 0.342,-1.092 0.370,-1.050 0.380,-1.000;0.158,-1.092 0.342,-0.908;0.158,-0.908 0.342,-1.092;0.880,1.000 0.870,1.050 0.842,1.092 0.800,1.120 0.750,1.130 0.700,1.120 0.658,1.092 0.630,1.050 0.620,1.000 0.630,0.950 0.658,0.908 0.700,0.880 0.750,0.870 0.800,0.880 0.842,0.908 0.870,0.950 0.880,1.000;0.880,-1.000 0.870,-0.950 0.842,-0.908 0.800,-0.880 0.750,-0.870 0.700,-0.880 0.658,-0.908 0.630,-0.950 0.620,-1.000 0.630,-1.050 0.658,-1.092 0.700,-1.120 0.750,-1.130 0.800,-1.120 0.842,-1.092 0.870,-1.050 0.880,-1.000;0.658,-1.092 0.842,-0.908;0.658,-0.908 0.842,-1.092;1.380,1.000 1.370,1.050 1.342,1.092 1.300,1.120 1.250,1.130 1.200,1.120 1.158,1.092 1.130,1.050 1.120,1.000 1.130,0.950 1.158,0.908 1.200,0.880 1.250,0.870 1.300,0.880 1.342,0.908 1.370,0.950 1.380,1.000;1.380,-1.000 1.370,-0.950 1.342,-0.908 1.300,-0.880 1.250,-0.870 1.200,-0.880 1.158,-0.908 1.130,-0.950 1.120,-1.000 1.130,-1.050 1.158,-1.092 1.200,-1.120 1.250,-1.130 1.300,-1.120 1.342,-1.092 1.370,-1.050 1.380,-1.000;1.158,-1.092 1.342,-0.908;1.158,-0.908 1.342,-1.092;1.880,1.000 1.870,1.050 1.842,1.092 1.800,1.120 1.750,1.130 1.700,1.120 1.658,1.092 1.630,1.050 1.620,1.000 1.630,0.950 1.658,0.908 1.700,0.880 1.750,0.870 1.800,0.880 1.842,0.908 1.870,0.950 1.880,1.000;1.880,-1.000 1.870,-0.950 1.842,-0.908 1.800,-0.880 1.750,-0.870 1.700,-0.880 1.658,-0.908 1.630,-0.950 1.620,-1.000 1.630,-1.050 1.658,-1.092 1.700,-1.120 1.750,-1.130 1.800,-1.120 1.842,-1.092 1.870,-1.050 1.880,-1.000;1.658,-1.092 1.842,-0.908;1.658,-0.908 1.842,-1.092;2.380,1.000 2.370,1.050 2.342,1.092 2.300,1.120 2.250,1.130 2.200,1.120 2.158,1.092 2.130,1.050 2.120,1.000 2.130,0.950 2.158,0.908 2.200,0.880 2.250,0.870 2.300,0.880 2.342,0.908 2.370,0.950 2.380,1.000;2.380,-1.000 2.370,-0.950 2.342,-0.908 2.300,-0.880 2.250,-0.870 2.200,-0.880 2.158,-0.908 2.130,-0.950 2.120,-1.000 2.130,-1.050 2.158,-1.092 2.200,-1.120 2.250,-1.130 2.300,-1.120 2.342,-1.092 2.370,-1.050 2.380,-1.000;2.158,-1.092 2.342,-0.908;2.158,-0.908 2.342,-1.092;2.880,1.000 2.870,1.050 2.842,1.092 2.800,1.120 2.750,1.130 2.700,1.120 2.658,1.092 2.630,1.050 2.620,1.000 2.630,0.950 2.658,0.908 2.700,0.880 2.750,0.870 2.800,0.880 2.842,0.908 2.870,0.950 2.880,1.000;2.880,-1.000 2.870,-0.950 2.842,-0.908 2.800,-0.880 2.750,-0.870 2.700,-0.880 2.658,-0.908 2.630,-0.950 2.620,-1.000 2.630,-1.050 2.658,-1.092 2.700,-1.120 2.750,-1.130 2.800,-1.120 2.842,-1.092 2.870,-1.050 2.880,-1.000;2.658,-1.092 2.842,-0.908;2.658,-0.908 2.842,-1.092;3.380,1.000 3.370,1.050 3.342,1.092 3.300,1.120 3.250,1.130 3.200,1.120 3.158,1.092 3.130,1.050 3.120,1.000 3.130,0.950 3.158,0.908 3.200,0.880 3.250,0.870 3.300,0.880 3.342,0.908 3.370,0.950 3.380,1.000;3.380,-1.000 3.370,-0.950 3.342,-0.908 3.300,-0.880 3.250,-0.870 3.200,-0.880 3.158,-0.908 3.130,-0.950 3.120,-1.000 3.130,-1.050 3.158,-1.092 3.200,-1.120 3.250,-1.130 3.300,-1.120 3.342,-1.092 3.370,-1.050 3.380,-1.000;3.158,-1.092 3.342,-0.908;3.158,-0.908 3.342,-1.092;3.880,1.000 3.870,1.050 3.842,1.092 3.800,1.120 3.750,1.130 3.700,1.120 3.658,1.092 3.630,1.050 3.620,1.000 3.630,0.950 3.658,0.908 3.700,0.880 3.750,0.870 3.800,0.880 3.842,0.908 3.870,0.950 3.880,1.000;3.880,-1.000 3.870,-0.950 3.842,-0.908 3.800,-0.880 3.750,-0.870 3.700,-0.880 3.658,-0.908 3.630,-0.950 3.620,-1.000 3.630,-1.050 3.658,-1.092 3.700,-1.120 3.750,-1.130 3.800,-1.120 3.842,-1.092 3.870,-1.050 3.880,-1.000;3.658,-1.092 3.842,-0.908;3.658,-0.908 3.842,-1.092" segmenti="1,0.35,3,0.35;3,0.35,3,1.9;3,1.9,1,1.9;1,1.9,1,0.35" vettori="0.4,-0.45,3.6,-0.45,B" etichette="0.85,0.15,a;3.15,0.15,b;3.15,2.1,c;0.85,2.1,d;2.0,0.55,h" xmin=-0.3 xmax=4.3 ymin=-1.5 ymax=2.4 titolo="En la sección de un solenoide, las espiras salen del papel por arriba ($\odot$) y entran por abajo ($\otimes$). A lo largo del rectángulo $abcd$ solo contribuye a la circulación el lado interior $ab$"}

:::dimostrazione
La idea es aplicar el teorema de Ampère a un rectángulo elegido de modo que solo un lado contribuya a la circulación.

Se considera el rectángulo $abcd$ de la figura, con el lado $ab$ de longitud $h$ en el interior del solenoide y paralelo al eje, el lado $cd$ en el exterior y los lados $bc$ y $da$ perpendiculares al eje. El rectángulo se recorre en el sentido $a \to b \to c \to d$, que coincide con el del campo en el lado $ab$. Se calculan las cuatro contribuciones.

- En el lado $ab$ el campo es uniforme y tiene el mismo sentido que $\Delta\vec{\ell}$, por lo que la contribución es $B h$.
- En los lados $bc$ y $da$ el campo es perpendicular a $\Delta\vec{\ell}$ en el tramo interior y nulo en el tramo exterior, por lo que la contribución es cero.
- En el lado $cd$ el campo es nulo, por lo que la contribución es cero.

Por tanto, la circulación vale $B h$. El rectángulo está atravesado por las espiras situadas en el tramo de longitud $h$, es decir, por $n h$ espiras, cada una recorrida por la corriente $I$ que sale del papel. La corriente saliente es positiva para el sentido de recorrido elegido, por lo que la suma de las corrientes encerradas es $n h I$. Por el teorema de Ampère
$$
B h = \mu_0\, n h I ,
$$
y al dividir por $h$ se obtiene $B = \mu_0\, n I$.
:::
::::

::::teorema{#campo-filo-spesso titolo="Campo dentro y fuera de un hilo grueso"}
Por un hilo rectilíneo infinito de sección circular de radio $R$ circula una corriente $I$ distribuida uniformemente en la sección. A una distancia $r$ del eje, el campo es tangente a las circunferencias centradas en el eje y tiene módulo
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi R^2} & 0 \leq r \leq R \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & r \geq R
\end{cases}
$$
Fuera del hilo el campo es igual al de un hilo delgado situado a lo largo del eje. Dentro del hilo el campo es proporcional a la distancia al eje, por lo que es nulo en el eje y máximo en la superficie. Para un hilo de radio $2{,}0\,\mathrm{mm}$ por el que circulan $10\,\mathrm{A}$, el campo en la superficie es $\dfrac{2 \cdot 10^{-7} \cdot 10}{2{,}0 \cdot 10^{-3}}\,\mathrm{T} = 1{,}0 \cdot 10^{-3}\,\mathrm{T}$, mientras que a $1{,}0\,\mathrm{mm}$ y a $4{,}0\,\mathrm{mm}$ del eje el campo vale en ambos casos $5{,}0 \cdot 10^{-4}\,\mathrm{T}$.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" punti="1,1,pieno" legenda="B(r)" nomi="r,B" xmin=0 xmax=4 ymin=0 ymax=1.3 titolo="El campo de un hilo grueso en función de la distancia al eje, con $r$ en unidades de $R$ y $B$ en unidades de $\dfrac{\mu_0 I}{2\pi R}$, crece linealmente dentro del hilo y disminuye como $\dfrac{1}{r}$ fuera de él"}

:::dimostrazione
Por la simetría del hilo, el campo es tangente a las circunferencias centradas en el eje y tiene el mismo módulo en todos los puntos de una de estas circunferencias. Se aplica el teorema de Ampère a la circunferencia de radio $r$ recorrida en el sentido de las líneas de campo. Como en la comprobación para el hilo rectilíneo, la circulación vale $B \cdot 2\pi r$.

Si $r \geq R$, la circunferencia encierra toda la corriente $I$, por lo que $B \cdot 2\pi r = \mu_0 I$ y $B = \dfrac{\mu_0 I}{2\pi r}$.

Si $r < R$, la circunferencia solo encierra la corriente que atraviesa el círculo de radio $r$. La corriente está distribuida de manera uniforme, por lo que la corriente encerrada es a la corriente total lo que el área $\pi r^2$ es al área $\pi R^2$.
$$
I_{\text{conc}} = I\,\frac{\pi r^2}{\pi R^2} = I\,\frac{r^2}{R^2} .
$$
Por el teorema de Ampère se tiene entonces
$$
B \cdot 2\pi r = \mu_0 I\,\frac{r^2}{R^2} ,
$$
y al dividir por $2\pi r$ se obtiene $B = \dfrac{\mu_0 I\, r}{2\pi R^2}$. Para $r = R$ las dos expresiones dan el mismo valor $\dfrac{\mu_0 I}{2\pi R}$.
:::
::::

::::teorema{#campo-toroide titolo="Campo de un toroide"}
Un **toroide** es un solenoide cerrado en forma de anillo. Consta de $N$ espiras por las que circula la corriente $I$, enrolladas sobre un anillo. Dentro del anillo las líneas de campo son circunferencias con el centro en el eje del toroide y a una distancia $r$ del eje el campo tiene módulo
$$
B = \frac{\mu_0 N I}{2\pi r} ;
$$
Fuera del anillo el campo es nulo. El campo interior no es uniforme porque disminuye desde el borde interior hasta el exterior. Para un toroide de $500$ espiras por las que circulan $3{,}0\,\mathrm{A}$, el campo vale $3{,}0 \cdot 10^{-3}\,\mathrm{T}$ a $10\,\mathrm{cm}$ del eje y $2{,}5 \cdot 10^{-3}\,\mathrm{T}$ a $12\,\mathrm{cm}$. El toroide sirve para confinar el campo en una región cerrada, sin polos y sin campo en el exterior.

::grafico{assi=0 uguale=1 punti="1.848,0.765,pieno;0.765,1.848,pieno;-0.765,1.848,pieno;-1.848,0.765,pieno;-1.848,-0.765,pieno;-0.765,-1.848,pieno;0.765,-1.848,pieno;1.848,-0.765,pieno" linee="1.750,0.000 1.742,0.172 1.716,0.341 1.675,0.508 1.617,0.670 1.543,0.825 1.455,0.972 1.353,1.110 1.237,1.237 1.110,1.353 0.972,1.455 0.825,1.543 0.670,1.617 0.508,1.675 0.341,1.716 0.172,1.742 0.000,1.750 -0.172,1.742 -0.341,1.716 -0.508,1.675 -0.670,1.617 -0.825,1.543 -0.972,1.455 -1.110,1.353 -1.237,1.237 -1.353,1.110 -1.455,0.972 -1.543,0.825 -1.617,0.670 -1.675,0.508 -1.716,0.341 -1.742,0.172 -1.750,0.000 -1.742,-0.172 -1.716,-0.341 -1.675,-0.508 -1.617,-0.670 -1.543,-0.825 -1.455,-0.972 -1.353,-1.110 -1.237,-1.237 -1.110,-1.353 -0.972,-1.455 -0.825,-1.543 -0.670,-1.617 -0.508,-1.675 -0.341,-1.716 -0.172,-1.742 -0.000,-1.750 0.172,-1.742 0.341,-1.716 0.508,-1.675 0.670,-1.617 0.825,-1.543 0.972,-1.455 1.110,-1.353 1.237,-1.237 1.353,-1.110 1.455,-0.972 1.543,-0.825 1.617,-0.670 1.675,-0.508 1.716,-0.341 1.742,-0.172 1.750,-0.000;3.250,0.000 3.234,0.319 3.188,0.634 3.110,0.943 3.003,1.244 2.866,1.532 2.702,1.806 2.512,2.062 2.298,2.298 2.062,2.512 1.806,2.702 1.532,2.866 1.244,3.003 0.943,3.110 0.634,3.188 0.319,3.234 0.000,3.250 -0.319,3.234 -0.634,3.188 -0.943,3.110 -1.244,3.003 -1.532,2.866 -1.806,2.702 -2.062,2.512 -2.298,2.298 -2.512,2.062 -2.702,1.806 -2.866,1.532 -3.003,1.244 -3.110,0.943 -3.188,0.634 -3.234,0.319 -3.250,0.000 -3.234,-0.319 -3.188,-0.634 -3.110,-0.943 -3.003,-1.244 -2.866,-1.532 -2.702,-1.806 -2.512,-2.062 -2.298,-2.298 -2.062,-2.512 -1.806,-2.702 -1.532,-2.866 -1.244,-3.003 -0.943,-3.110 -0.634,-3.188 -0.319,-3.234 -0.000,-3.250 0.319,-3.234 0.634,-3.188 0.943,-3.110 1.244,-3.003 1.532,-2.866 1.806,-2.702 2.062,-2.512 2.298,-2.298 2.512,-2.062 2.702,-1.806 2.866,-1.532 3.003,-1.244 3.110,-0.943 3.188,-0.634 3.234,-0.319 3.250,-0.000;1.968,0.765 1.959,0.811 1.933,0.850 1.894,0.876 1.848,0.885 1.802,0.876 1.763,0.850 1.737,0.811 1.728,0.765 1.737,0.719 1.763,0.681 1.802,0.655 1.848,0.645 1.894,0.655 1.933,0.681 1.959,0.719 1.968,0.765;2.892,1.148 2.883,1.194 2.856,1.233 2.818,1.259 2.772,1.268 2.726,1.259 2.687,1.233 2.661,1.194 2.652,1.148 2.661,1.102 2.687,1.063 2.726,1.037 2.772,1.028 2.818,1.037 2.856,1.063 2.883,1.102 2.892,1.148;2.687,1.063 2.856,1.233;2.687,1.233 2.856,1.063;0.885,1.848 0.876,1.894 0.850,1.933 0.811,1.959 0.765,1.968 0.719,1.959 0.681,1.933 0.655,1.894 0.645,1.848 0.655,1.802 0.681,1.763 0.719,1.737 0.765,1.728 0.811,1.737 0.850,1.763 0.876,1.802 0.885,1.848;1.268,2.772 1.259,2.818 1.233,2.856 1.194,2.883 1.148,2.892 1.102,2.883 1.063,2.856 1.037,2.818 1.028,2.772 1.037,2.726 1.063,2.687 1.102,2.661 1.148,2.652 1.194,2.661 1.233,2.687 1.259,2.726 1.268,2.772;1.063,2.687 1.233,2.856;1.063,2.856 1.233,2.687;-0.645,1.848 -0.655,1.894 -0.681,1.933 -0.719,1.959 -0.765,1.968 -0.811,1.959 -0.850,1.933 -0.876,1.894 -0.885,1.848 -0.876,1.802 -0.850,1.763 -0.811,1.737 -0.765,1.728 -0.719,1.737 -0.681,1.763 -0.655,1.802 -0.645,1.848;-1.028,2.772 -1.037,2.818 -1.063,2.856 -1.102,2.883 -1.148,2.892 -1.194,2.883 -1.233,2.856 -1.259,2.818 -1.268,2.772 -1.259,2.726 -1.233,2.687 -1.194,2.661 -1.148,2.652 -1.102,2.661 -1.063,2.687 -1.037,2.726 -1.028,2.772;-1.233,2.687 -1.063,2.856;-1.233,2.856 -1.063,2.687;-1.728,0.765 -1.737,0.811 -1.763,0.850 -1.802,0.876 -1.848,0.885 -1.894,0.876 -1.933,0.850 -1.959,0.811 -1.968,0.765 -1.959,0.719 -1.933,0.681 -1.894,0.655 -1.848,0.645 -1.802,0.655 -1.763,0.681 -1.737,0.719 -1.728,0.765;-2.652,1.148 -2.661,1.194 -2.687,1.233 -2.726,1.259 -2.772,1.268 -2.818,1.259 -2.856,1.233 -2.883,1.194 -2.892,1.148 -2.883,1.102 -2.856,1.063 -2.818,1.037 -2.772,1.028 -2.726,1.037 -2.687,1.063 -2.661,1.102 -2.652,1.148;-2.856,1.063 -2.687,1.233;-2.856,1.233 -2.687,1.063;-1.728,-0.765 -1.737,-0.719 -1.763,-0.681 -1.802,-0.655 -1.848,-0.645 -1.894,-0.655 -1.933,-0.681 -1.959,-0.719 -1.968,-0.765 -1.959,-0.811 -1.933,-0.850 -1.894,-0.876 -1.848,-0.885 -1.802,-0.876 -1.763,-0.850 -1.737,-0.811 -1.728,-0.765;-2.652,-1.148 -2.661,-1.102 -2.687,-1.063 -2.726,-1.037 -2.772,-1.028 -2.818,-1.037 -2.856,-1.063 -2.883,-1.102 -2.892,-1.148 -2.883,-1.194 -2.856,-1.233 -2.818,-1.259 -2.772,-1.268 -2.726,-1.259 -2.687,-1.233 -2.661,-1.194 -2.652,-1.148;-2.856,-1.233 -2.687,-1.063;-2.856,-1.063 -2.687,-1.233;-0.645,-1.848 -0.655,-1.802 -0.681,-1.763 -0.719,-1.737 -0.765,-1.728 -0.811,-1.737 -0.850,-1.763 -0.876,-1.802 -0.885,-1.848 -0.876,-1.894 -0.850,-1.933 -0.811,-1.959 -0.765,-1.968 -0.719,-1.959 -0.681,-1.933 -0.655,-1.894 -0.645,-1.848;-1.028,-2.772 -1.037,-2.726 -1.063,-2.687 -1.102,-2.661 -1.148,-2.652 -1.194,-2.661 -1.233,-2.687 -1.259,-2.726 -1.268,-2.772 -1.259,-2.818 -1.233,-2.856 -1.194,-2.883 -1.148,-2.892 -1.102,-2.883 -1.063,-2.856 -1.037,-2.818 -1.028,-2.772;-1.233,-2.856 -1.063,-2.687;-1.233,-2.687 -1.063,-2.856;0.885,-1.848 0.876,-1.802 0.850,-1.763 0.811,-1.737 0.765,-1.728 0.719,-1.737 0.681,-1.763 0.655,-1.802 0.645,-1.848 0.655,-1.894 0.681,-1.933 0.719,-1.959 0.765,-1.968 0.811,-1.959 0.850,-1.933 0.876,-1.894 0.885,-1.848;1.268,-2.772 1.259,-2.726 1.233,-2.687 1.194,-2.661 1.148,-2.652 1.102,-2.661 1.063,-2.687 1.037,-2.726 1.028,-2.772 1.037,-2.818 1.063,-2.856 1.102,-2.883 1.148,-2.892 1.194,-2.883 1.233,-2.856 1.259,-2.818 1.268,-2.772;1.063,-2.856 1.233,-2.687;1.063,-2.687 1.233,-2.856;1.968,-0.765 1.959,-0.719 1.933,-0.681 1.894,-0.655 1.848,-0.645 1.802,-0.655 1.763,-0.681 1.737,-0.719 1.728,-0.765 1.737,-0.811 1.763,-0.850 1.802,-0.876 1.848,-0.885 1.894,-0.876 1.933,-0.850 1.959,-0.811 1.968,-0.765;2.892,-1.148 2.883,-1.102 2.856,-1.063 2.818,-1.037 2.772,-1.028 2.726,-1.037 2.687,-1.063 2.661,-1.102 2.652,-1.148 2.661,-1.194 2.687,-1.233 2.726,-1.259 2.772,-1.268 2.818,-1.259 2.856,-1.233 2.883,-1.194 2.892,-1.148;2.687,-1.233 2.856,-1.063;2.687,-1.063 2.856,-1.233" curve="2.5*cos(t),2.5*sin(t),0,6.29" legenda=0 vettori="-2.5,0,-2.5,-1.1,B" segmenti="0,0,1.768,1.768" etichette="0.7,1.15,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="En el toroide visto desde arriba, las espiras salen del papel por el borde interior ($\odot$) y entran por el borde exterior ($\otimes$). Cada espira atraviesa una vez la superficie delimitada por la circunferencia coloreada de radio $r$"}

:::dimostrazione
Por la simetría del toroide, el campo tiene el mismo módulo en todos los puntos de una circunferencia con el centro en el eje. Se aplica el teorema de Ampère a la circunferencia de radio $r$ recorrida en el sentido de las líneas de campo y la circulación vale $B \cdot 2\pi r$.

- Si la circunferencia está dentro del anillo, cada espira atraviesa una vez la superficie que delimita, por el borde interior y siempre en el mismo sentido. La corriente encerrada es $N I$, por lo que $B \cdot 2\pi r = \mu_0 N I$ y $B = \dfrac{\mu_0 N I}{2\pi r}$.
- Si la circunferencia está en el hueco del anillo, ninguna espira atraviesa la superficie que delimita, por lo que la corriente encerrada es nula y el campo es nulo.
- Si la circunferencia está fuera del anillo, cada espira atraviesa el círculo dos veces en sentidos opuestos, por el borde interior y por el exterior. La corriente encerrada es $N I - N I = 0$ y el campo es nulo.
:::
::::

## Propiedades magnéticas de los materiales

:::osservazione{#correnti-microscopiche titolo="Hipótesis de Ampère sobre las corrientes microscópicas"}
Ampère propuso que el magnetismo de los materiales se debía a diminutas corrientes circulares en el interior de la materia. Hoy se identifican estas corrientes con el movimiento de los electrones en los átomos, que convierte cada átomo en un pequeño dipolo magnético, como una espira. Si los dipolos están orientados al azar, sus campos se compensan y el material no produce campo. Si un campo externo los orienta, sus campos se suman y se dice que el material está **magnetizado**.
:::

:::definizione{#permeabilita-relativa titolo="Permeabilidad magnética relativa"}
Se llena un solenoide con un material. Sea $B_0$ el campo que producen las espiras en el vacío y sea $B$ el campo medido con el material en el interior. La **permeabilidad magnética relativa** del material es el cociente
$$
\mu_r = \frac{B}{B_0} .
$$
Es un número puro, igual a $1$ para el vacío. El producto $\mu = \mu_r \mu_0$ se llama permeabilidad magnética absoluta del material y el campo en el solenoide lleno se escribe $B = \mu_r \mu_0\, n I$.

La permeabilidad relativa sirve para calcular cuánto aumenta o reduce un material el campo de las corrientes. Por ejemplo, un solenoide con $1000$ espiras por metro por las que circulan $0{,}40\,\mathrm{A}$ produce en el vacío $B_0 = 4\pi \cdot 10^{-7} \cdot 1000 \cdot 0{,}40\,\mathrm{T} \approx 5{,}0 \cdot 10^{-4}\,\mathrm{T}$. Con un núcleo de hierro que en estas condiciones tiene $\mu_r = 1000$, el campo pasa a ser de unos $0{,}50\,\mathrm{T}$. En este principio se basa el funcionamiento de los electroimanes.
:::

:::definizione{#classi-materiali titolo="Sustancias diamagnéticas, paramagnéticas y ferromagnéticas"}
Los materiales se dividen en tres clases según el valor de $\mu_r$.

- Las sustancias **diamagnéticas** tienen un valor de $\mu_r$ ligeramente menor que $1$. El campo en su interior es ligeramente menor que $B_0$ y, cerca de un imán, experimentan una débil repulsión. Son diamagnéticos el cobre, con $\mu_r \approx 0{,}99999$, el agua y el bismuto.
- Las sustancias **paramagnéticas** tienen un valor de $\mu_r$ ligeramente mayor que $1$. Sus dipolos atómicos se orientan en parte en el sentido del campo, con la oposición de la agitación térmica, y cerca de un imán experimentan una débil atracción. Son paramagnéticos el aluminio, con $\mu_r \approx 1{,}00002$, y el oxígeno.
- Las sustancias **ferromagnéticas** tienen un valor de $\mu_r$ mucho mayor que $1$, con valores que van de unos cientos a varias decenas de miles, y son atraídas con fuerza por un imán. Son ferromagnéticos el hierro, el níquel, el cobalto y muchas de sus aleaciones.

En las sustancias diamagnéticas y paramagnéticas, $\mu_r$ está tan cerca de $1$ que en los cálculos se utiliza $\mu_0$ como en el vacío. Por ejemplo, en un solenoide con $B_0 = 5{,}0 \cdot 10^{-4}\,\mathrm{T}$, un núcleo de aluminio lleva el campo a $5{,}0001 \cdot 10^{-4}\,\mathrm{T}$, una diferencia que no se aprecia con dos cifras significativas.
:::

:::osservazione{#domini-temperatura-curie titolo="Dominios magnéticos y temperatura de Curie"}
En un material ferromagnético los dipolos atómicos se alinean espontáneamente en pequeñas regiones llamadas **dominios magnéticos**. Sin campo externo, los dominios están orientados al azar y el material no está magnetizado. Un campo externo hace crecer los dominios orientados en el sentido del campo y el material se magnetiza mucho más que una sustancia paramagnética.

Por encima de una temperatura característica, la **temperatura de Curie**, la agitación térmica destruye la alineación espontánea de los dipolos en los dominios y el material se vuelve paramagnético. Para el hierro la temperatura de Curie es de unos $770\,^\circ\mathrm{C}$ y para el níquel de unos $360\,^\circ\mathrm{C}$. Por tanto, un imán de hierro calentado por encima de $770\,^\circ\mathrm{C}$ pierde su magnetización.
:::

:::osservazione{#ciclo-isteresi titolo="Ciclo de histéresis"}
En los materiales ferromagnéticos $\mu_r$ no es constante porque el campo $B$ en el material depende de $B_0$ y también de la historia del material. Si se aumenta $B_0$ y después se vuelve a llevar a cero, el campo en el material no vuelve a cero y queda un **campo remanente** $B_r$. Para anularlo hace falta un campo externo de sentido contrario. Al hacer variar $B_0$ en uno y otro sentido, la gráfica de $B$ en función de $B_0$ describe una curva cerrada, el ciclo de histéresis.

Los materiales con un ciclo ancho y un campo remanente grande, como el acero, se utilizan para los imanes permanentes. Los materiales con un ciclo estrecho, como el hierro dulce, se magnetizan y desmagnetizan fácilmente y se utilizan para los núcleos de los electroimanes y de los transformadores, que se estudian en el tema de la corriente alterna.

::grafico{f="tanh(1.4*(x-1));tanh(1.4*(x+1))" punti="0,0.885,pieno,Bᵣ;-1,0,pieno" nomi="B₀,B" legenda="B_0 \text{ creciente};B_0 \text{ decreciente}" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="En el ciclo de histéresis de un material ferromagnético, expresado en unidades arbitrarias, cuando $B_0$ vuelve a cero queda el campo remanente $B_r$, que solo se anula con un campo externo opuesto"}

:::
