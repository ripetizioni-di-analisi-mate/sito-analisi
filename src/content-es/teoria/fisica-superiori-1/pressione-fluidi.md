---
titolo: "Presión en los fluidos en reposo"
sommario: "Presión, ley de Stevin, prensa hidráulica, vasos comunicantes y manómetros."
---

## Definición de presión

:::definizione{#pressione titolo="Fuerza normal por unidad de área"}
Una **fuerza** es un empuje o una tracción. Su **módulo** es el número que indica la intensidad de la fuerza y se mide en newtons, de símbolo $\mathrm N$. Una fuerza es **normal** a una superficie cuando es perpendicular a ella, es decir, cuando forma un ángulo recto con la superficie. El símbolo $F_\perp$ se lee «F perpendicular» e indica el módulo de una fuerza normal.

Si se presiona la arena con la palma de la mano y después con un solo dedo aplicando la misma fuerza, el dedo se hunde más, porque la misma fuerza actúa sobre un área menor. La **presión** es la magnitud que mide este efecto, es decir, la fuerza normal que actúa por unidad de área. Si una fuerza normal de módulo $F_\perp$ se distribuye uniformemente sobre una superficie de área $A$, es decir, si partes iguales de la superficie reciben partes iguales de la fuerza, la presión es

$$
p=\frac{F_\perp}{A}.
$$

El área se mide en metros cuadrados ($\mathrm m^2$), por lo que la presión se mide en newtons por metro cuadrado. Esta unidad se llama **pascal**, su símbolo es $\mathrm{Pa}$ y equivale a $1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$.

Una fuerza inclinada respecto a la superficie se descompone en dos partes, llamadas componentes, una perpendicular y otra paralela a la superficie. A la presión solo contribuye la componente perpendicular.

Al distribuir una misma fuerza sobre un área doble se obtiene la mitad de presión, porque el denominador de $\dfrac{F_\perp}{A}$ se duplica. La fuerza total que presiona una superficie se llama **carga**. Por tanto, conocer la carga y conocer la presión son dos datos distintos.

Un **fluido** es una sustancia que fluye y adopta la forma del recipiente, como un líquido o un gas. En un fluido en reposo la presión en un punto es una magnitud **escalar**, es decir, se describe mediante un único número con su unidad de medida, sin dirección ni sentido. En cambio, la fuerza que ejerce el fluido sobre una pequeña porción de pared es perpendicular a la pared. La dirección de esta fuerza depende, por tanto, de la orientación de la pared.

Para una pared plana en la que la presión es uniforme, es decir, tiene el mismo valor en todos los puntos, el módulo de la fuerza total es $pA$. Si la presión cambia de un punto a otro de la pared, $\dfrac{F_\perp}{A}$ es la **presión media**, es decir, la presión uniforme que produciría la misma fuerza total.
:::

:::esempio{titolo="La misma fuerza sobre dos superficies"}
Una fuerza de $60\,\mathrm N$ se distribuye sobre $0{,}02\,\mathrm m^2$. La presión es

$$
p_1=\frac{60\,\mathrm N}{0{,}02\,\mathrm m^2}=3000\,\mathrm{Pa}.
$$

La misma carga distribuida sobre $0{,}04\,\mathrm m^2$ produce

$$
p_2=\frac{60\,\mathrm N}{0{,}04\,\mathrm m^2}=1500\,\mathrm{Pa}.
$$

La fuerza sigue siendo de sesenta newtons. Para recuperarla a partir de cada presión se multiplica por el área correspondiente, por lo que $3000\cdot0{,}02=1500\cdot0{,}04=60$ en unidades del SI. La sigla SI significa Sistema Internacional de Unidades, que incluye el metro, el kilogramo ($\mathrm{kg}$), el newton y el pascal.
:::

:::esempio{#pressione-media titolo="Una superficie con dos presiones"}
El kilopascal, de símbolo $\mathrm{kPa}$, equivale a $1000\,\mathrm{Pa}$. En una placa hay dos zonas adyacentes, es decir, una junto a la otra. El área de la primera es $0{,}030\,\mathrm m^2$ y la presión es $2{,}0\,\mathrm{kPa}$. El área de la segunda es $0{,}020\,\mathrm m^2$ y la presión es $5{,}0\,\mathrm{kPa}$. Las fuerzas presionan en el mismo sentido.

En cada zona, la fuerza es la presión en pascales multiplicada por el área de la zona.

$$
\begin{aligned}
F_1&=2000\,\mathrm{Pa}\cdot0{,}030\,\mathrm m^2=60\,\mathrm N\\[6pt]
F_2&=5000\,\mathrm{Pa}\cdot0{,}020\,\mathrm m^2=100\,\mathrm N
\end{aligned}
$$

La fuerza total vale $60\,\mathrm N+100\,\mathrm N=160\,\mathrm N$ y el área total vale $0{,}030\,\mathrm m^2+0{,}020\,\mathrm m^2=0{,}050\,\mathrm m^2$. Sobre el área total, la presión media, que se indica con $\bar p$ y se lee «p media», es

$$
\bar p=\frac{160\,\mathrm N}{0{,}050\,\mathrm m^2}=3200\,\mathrm{Pa}=3{,}2\,\mathrm{kPa}.
$$

La media simple de las dos presiones es $\dfrac{2{,}0+5{,}0}{2}\,\mathrm{kPa}=3{,}5\,\mathrm{kPa}$. Multiplicada por el área total daría $3500\cdot0{,}050\,\mathrm N=175\,\mathrm N$, valor distinto de la fuerza real de $160\,\mathrm N$. Con zonas de distinta área, cada presión contribuye en proporción al área sobre la que actúa. La presión media da la misma fuerza total, mientras que las presiones de cada zona describen cómo se distribuye esa fuerza.

En la gráfica el eje horizontal representa el área en decímetros cuadrados. Un decímetro cuadrado ($\mathrm{dm^2}$) es un cuadrado de lado $10\,\mathrm{cm}$ y equivale a $0{,}01\,\mathrm m^2$, por lo que las dos zonas miden $3$ y $2\,\mathrm{dm^2}$.

::grafico{linee="0,2 3,2;3,5 5,5" asintoti="x=3;y=3.2" nomi="A (dm²),p (kPa)" xmin=0 xmax=5.5 ymin=0 ymax=6 titolo="La abscisa indica el área acumulada desde un borde, en decímetros cuadrados. El tramo más ancho tiene más peso en la media indicada por la línea discontinua."}
:::

## Unidades de presión

:::osservazione{#unita titolo="El pascal y las conversiones de áreas"}
El pascal es un newton por metro cuadrado. El prefijo «kilo» significa mil, por lo que $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$.

Muchas áreas se dan en centímetros cuadrados ($\mathrm{cm^2}$). Un centímetro es la centésima parte de un metro, es decir, $1\,\mathrm{cm}=0{,}01\,\mathrm m=10^{-2}\,\mathrm m$. Un centímetro cuadrado es un cuadrado de lado $1\,\mathrm{cm}$, por lo que su área es

$$
1\,\mathrm{cm^2}=0{,}01\,\mathrm m\cdot0{,}01\,\mathrm m=0{,}0001\,\mathrm m^2=10^{-4}\,\mathrm m^2.
$$

El exponente se duplica, de $-2$ a $-4$, porque el área contiene dos factores de longitud. De ahí se deduce

$$
1\,\mathrm{N/cm^2}=\frac{1\,\mathrm N}{10^{-4}\,\mathrm m^2}=10^4\,\mathrm{Pa}=10\,000\,\mathrm{Pa}.
$$

Ejemplo. Un **émbolo** es un disco que se desliza dentro de un cilindro sin dejar pasar el fluido. Una **depresión** es una presión inferior a la que se toma como referencia. En un émbolo de $25\,\mathrm{cm^2}$, una depresión de módulo $8\,\mathrm{kPa}$ respecto al otro lado corresponde a una fuerza neta, es decir, una diferencia entre las fuerzas sobre las dos caras, de $8000\cdot25\cdot10^{-4}\,\mathrm N=20\,\mathrm N$. En el cálculo se usan $8\,\mathrm{kPa}=8000\,\mathrm{Pa}$ y $25\,\mathrm{cm^2}=25\cdot10^{-4}\,\mathrm m^2$. El sentido va del lado de mayor presión al de menor presión.
:::

:::esempio{#taratura-pistone titolo="Calibrar un sensor con una fuerza conocida"}
Un sensor de presión es un instrumento que mide la presión y muestra su valor, llamado lectura. Calibrar un sensor significa comparar sus lecturas con presiones de valor conocido.

Un émbolo de área $20\,\mathrm{cm^2}$ está conectado a un sensor. La lectura se pone a cero antes de añadir una carga, es decir, el instrumento marca cero al principio, por lo que al añadir la carga la lectura es únicamente el aumento de presión, indicado mediante $\Delta p$. La letra griega $\Delta$ se lee «delta» e indica una variación o una diferencia.

Una carga de $8\,\mathrm N$ actúa sobre el área $20\,\mathrm{cm^2}=20\cdot10^{-4}\,\mathrm m^2=0{,}0020\,\mathrm m^2$, por lo que produce

$$
\Delta p=\frac{8\,\mathrm N}{0{,}0020\,\mathrm m^2}=4000\,\mathrm{Pa}.
$$

Si un segundo instrumento mide en $\mathrm{N/cm^2}$, indica $\dfrac{8}{20}=0{,}40$. Las dos lecturas describen la misma carga distribuida sobre la misma área.

Con el mismo émbolo, el aumento de presión es la carga dividida entre un área fija, por lo que la gráfica del aumento de presión en función de la carga añadida es una recta que pasa por el origen, es decir, por el punto de carga nula y aumento nulo. La **pendiente** de una recta es el cociente entre lo que sube la recta y lo que avanza en horizontal. En estas unidades la pendiente es

$$
\frac{4000\,\mathrm{Pa}}{8\,\mathrm N}=500\,\mathrm{Pa/N}.
$$

La **ordenada en el origen** es el valor que toma la recta con carga nula. En una calibración ideal, y en ausencia de una carga inicial sin contabilizar, la ordenada en el origen es cero. Una ordenada en el origen distinta de cero indica que el cero del instrumento está desplazado. En ese caso la pendiente se sigue obteniendo a partir de la diferencia entre dos lecturas dividida entre la diferencia entre las dos cargas, porque el desplazamiento del cero es el mismo en ambas lecturas y se elimina en la resta.

::grafico{f="0.5*x" punti="0,0,pieno;8,4,pieno" nomi="F (N),Δp (kPa)" xmin=0 xmax=10 ymin=0 ymax=6 titolo="A 8 N les corresponden 4 kPa. La pendiente leída en kPa/N equivale a 500 Pa/N."}
:::

## Ley de Stevin

::::teorema{#stevino titolo="Presión y profundidad"}
Quien se sumerge en una piscina nota que la presión sobre los oídos aumenta a medida que desciende. La ley de Stevin indica cuánto aumenta. En ella intervienen cuatro magnitudes.

- La **densidad** de un líquido es la masa contenida por unidad de volumen. Se indica con la letra griega $\rho$, que se lee «ro», y se mide en kilogramos por metro cúbico ($\mathrm{kg/m^3}$). Un metro cúbico de agua tiene una masa de $1000\,\mathrm{kg}$, por lo que la densidad del agua es $1000\,\mathrm{kg/m^3}$.
- El **campo gravitatorio** $g$ es el peso, en newtons, de cada kilogramo de masa. Cerca de la superficie de la Tierra vale aproximadamente $9{,}8\,\mathrm{N/kg}$ y en los ejemplos de este capítulo se redondea a $10\,\mathrm{N/kg}$.
- La **profundidad** $h$ es la distancia vertical entre el punto y la superficie del líquido situada sobre él.
- $p_0$, que se lee «p sub cero», es la presión que actúa sobre la superficie del líquido, por ejemplo, la del aire.

En un líquido en reposo, es decir, inmóvil, de densidad constante $\rho$, con un campo gravitatorio uniforme $g$, la presión a una profundidad vertical $h$ bajo una superficie sometida a una presión $p_0$ vale
$$
p=p_0+\rho gh.
$$
El término $\rho gh$ es el aumento de presión debido al líquido situado por encima del punto.

Para comparar dos puntos del mismo líquido a profundidades $h_1$ y $h_2$, se escribe la ley para cada uno y se resta. El término $p_0$ es el mismo en las dos expresiones y se elimina, por lo que se obtiene $p_2-p_1=\rho g(h_2-h_1)$.

:::dimostrazione
Se considera una columna vertical imaginaria de líquido que va desde la superficie hasta la profundidad $h$, con una base de área $A$ y una altura $h$. Sobre la columna actúan las siguientes fuerzas.

- En la base, el fluido situado debajo ejerce hacia arriba la fuerza $pA$, donde $p$ es la presión a la profundidad $h$.
- En la parte superior la presión exterior ejerce hacia abajo la fuerza $p_0A$.
- El peso de la columna actúa hacia abajo. El volumen de la columna es $Ah$, su masa es la densidad por el volumen, es decir, $\rho Ah$, y el peso es la masa por $g$, es decir, $\rho Ahg$.
- Las fuerzas laterales son horizontales porque son perpendiculares a las paredes verticales de la columna. Por tanto, carecen de componente vertical.

La columna está en reposo, por lo que la suma de las fuerzas verticales es nula. Tomando como positivas las fuerzas dirigidas hacia arriba se tiene $pA-p_0A-\rho Ahg=0$, es decir, $pA=p_0A+\rho Ahg$. Se dividen los dos miembros entre $A>0$, que se cancela, y se obtiene $p=p_0+\rho gh$.
:::
::::

:::esempio{titolo="Presiones a dos alturas"}
La **cota** de un punto es su altura medida en vertical. En agua con $\rho=1000\,\mathrm{kg/m^3}$ y $g=10\,\mathrm{N/kg}$, el producto $\rho g$ vale

$$
\rho g=1000\cdot10\,\mathrm{Pa/m}=10\,000\,\mathrm{Pa/m}=10\,\mathrm{kPa/m},
$$

por lo que la presión aumenta $10\,\mathrm{kPa}$ por cada metro de profundidad. Este aumento por metro, es decir, $\rho g$, se denomina **gradiente** en este capítulo.

Dos puntos a $2$ y $5\,\mathrm m$ de la misma superficie presentan un desnivel, es decir, una diferencia de cota, de $3\,\mathrm m$. Sus presiones difieren en $10\,\mathrm{kPa/m}\cdot3\,\mathrm m=30\,\mathrm{kPa}$. Una distancia horizontal entre ambos puntos no cambia la diferencia, porque en la ley solo aparece el desnivel vertical $h_2-h_1$.
:::

::grafico{f="10*x" nomi="h (m),Δp (kPa)" punti="2,20,pieno,A;5,50,pieno,B" xmin=0 xmax=6 ymin=0 ymax=65 titolo="En el agua la pendiente es de 10 kPa por metro. De A a B el desnivel es de 3 m y la presión crece 30 kPa"}

:::esempio{#densita-da-pressioni titolo="Deducir la densidad y la presión en la superficie"}
En un recipiente cerrado se desconocen la densidad del líquido y la presión en la superficie. Dos sensores absolutos, es decir, sensores que miden la presión a partir del cero del vacío, indican $104\,\mathrm{kPa}$ a $0{,}50\,\mathrm m$ de profundidad y $120\,\mathrm{kPa}$ a $2{,}50\,\mathrm m$. El líquido es uniforme, es decir, tiene la misma densidad en todos los puntos, y $g=10\,\mathrm{N/kg}$.

La ley de Stevin escrita para los dos puntos da $104\,\mathrm{kPa}=p_0+\rho g\cdot0{,}50\,\mathrm m$ y $120\,\mathrm{kPa}=p_0+\rho g\cdot2{,}50\,\mathrm m$. Al restar la primera igualdad de la segunda, se elimina la presión en la superficie $p_0$. Al dividir después entre el desnivel se obtiene el gradiente.

$$
\rho g=\frac{(120-104)\,\mathrm{kPa}}{(2{,}50-0{,}50)\,\mathrm m}
       =\frac{16\,\mathrm{kPa}}{2{,}00\,\mathrm m}
       =8{,}0\,\mathrm{kPa/m}.
$$

Al dividir el gradiente, $8000\,\mathrm{Pa/m}$, entre el campo gravitatorio se halla la densidad.

$$
\rho=\frac{8000\,\mathrm{Pa/m}}{10\,\mathrm{N/kg}}=800\,\mathrm{kg/m^3}.
$$

Se asciende entonces desde uno de los puntos hasta la superficie. El primer punto está a $0{,}50\,\mathrm m$ de profundidad, por lo que entre la superficie y ese punto la presión aumenta $8{,}0\cdot0{,}50=4{,}0\,\mathrm{kPa}$. Se resta este aumento de la lectura y se obtiene $p_0=104\,\mathrm{kPa}-4{,}0\,\mathrm{kPa}=100\,\mathrm{kPa}$. De la lectura del segundo punto se restan $8{,}0\cdot2{,}50=20\,\mathrm{kPa}$ y se recupera el mismo valor, $120\,\mathrm{kPa}-20\,\mathrm{kPa}=100\,\mathrm{kPa}$.

Con una sola medida existen varios pares de densidad y presión en la superficie que la satisfacen. La lectura aislada de $104\,\mathrm{kPa}$ a $0{,}50\,\mathrm m$ se obtiene con $\rho=800\,\mathrm{kg/m^3}$ y $p_0=100\,\mathrm{kPa}$, y también se obtiene con $\rho=1000\,\mathrm{kg/m^3}$ y $p_0=99\,\mathrm{kPa}$, porque $99+10\cdot0{,}50=104$. El par es único cuando se conoce una de las dos magnitudes o se añade una segunda presión a una profundidad distinta.

::grafico{f="100+8*x" punti="0,100,pieno;0.5,104,pieno,A;2.5,120,pieno,B" nomi="h (m),p (kPa)" xmin=0 xmax=3 ymin=94 ymax=127 titolo="La ordenada en el origen es la presión en la superficie. Entre A y B la presión aumenta 16 kPa en 2 m."}
:::

:::esempio{#spinta-su-parete titolo="Fuerza sobre una pared vertical"}
Una placa rectangular vertical, de anchura $0{,}30\,\mathrm m$, está sumergida en agua. Su borde superior está a $0{,}20\,\mathrm m$ por debajo de la superficie y el inferior a $0{,}80\,\mathrm m$. Sobre la otra cara de la placa actúa la misma atmósfera que presiona la superficie del agua. El aire ejerce, por tanto, la misma presión en ambas caras y en la placa solo cuenta la diferencia de presión $\Delta p=\rho gh$ debida al agua.

Con un gradiente de $10\,\mathrm{kPa/m}$, la diferencia de presión en el borde superior es $10\cdot0{,}20=2\,\mathrm{kPa}$ y en el inferior es $10\cdot0{,}80=8\,\mathrm{kPa}$.

La diferencia de presión crece linealmente, es decir, aumenta la misma cantidad por cada centímetro de profundidad. La placa es un rectángulo, por lo que todas las franjas horizontales de igual altura tienen la misma área. La línea media de la placa está a $0{,}50\,\mathrm m$ de profundidad, donde la diferencia de presión es $5\,\mathrm{kPa}$. Se emparejan las franjas simétricas respecto a esa línea media. Las franjas a $0{,}30$ y a $0{,}70\,\mathrm m$ tienen diferencias de presión de $3$ y $7\,\mathrm{kPa}$, y su media es $5\,\mathrm{kPa}$. Lo mismo ocurre con cada par, por lo que la media de toda la placa es

$$
\bar p=\frac{2\,\mathrm{kPa}+8\,\mathrm{kPa}}{2}=5\,\mathrm{kPa}.
$$

La altura de la placa es $0{,}80-0{,}20=0{,}60\,\mathrm m$ y su área es $0{,}30\cdot0{,}60\,\mathrm m^2=0{,}18\,\mathrm m^2$. La fuerza es la presión media por el área.

$$
F=5000\,\mathrm{Pa}\cdot0{,}30\cdot0{,}60\,\mathrm m^2=900\,\mathrm N.
$$

Este cálculo determina el módulo de la fuerza total. Una presión uniforme de $5\,\mathrm{kPa}$ sobre toda la placa produciría el mismo módulo, aunque las fuerzas sobre las distintas franjas serían diferentes.

::grafico{poligoni="0.2,0 0.8,0 0.8,8 0.2,2" linee="0.2,2 0.8,8" segmenti="0.2,5,0.8,5" punti="0.2,2,pieno;0.5,5,pieno;0.8,8,pieno" xmin=0 xmax=1 ymin=0 ymax=9 nomi="h (m),Δp (kPa)" titolo="Desde la parte superior hasta el borde inferior la presión crece de 2 a 8 kPa. La línea discontinua indica la media de 5 kPa."}
:::

## Presión absoluta y relativa

:::definizione{#assoluta titolo="Elegir la referencia"}
El **vacío** es un espacio sin materia en el que la presión es cero. La **presión absoluta** es la presión medida a partir del vacío y se indica con $p_{\mathrm{ass}}$. La **presión atmosférica** es la presión del aire que rodea la Tierra. Al nivel del mar vale aproximadamente $101\,\mathrm{kPa}$ absolutos y en los ejemplos se redondea a $100\,\mathrm{kPa}$.

Muchos instrumentos miden en cuánto supera una presión a otra, elegida como referencia e indicada mediante $p_{\mathrm{rif}}$. La presión **relativa** a esa referencia es la diferencia

$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{rif}}.
$$

En un recipiente abierto, la referencia más usada es la presión atmosférica, porque el aire presiona la superficie del líquido. En un recipiente cerrado, por encima del líquido hay un gas con una presión propia, que puede ser distinta de la atmosférica.

Con una presión atmosférica de $100\,\mathrm{kPa}$ y un gradiente de $10\,\mathrm{kPa/m}$, en el agua a una profundidad de $1{,}5\,\mathrm m$ el aumento debido al agua es $10\cdot1{,}5=15\,\mathrm{kPa}$. La presión absoluta es $100+15=115\,\mathrm{kPa}$ y la relativa a la atmósfera es $115-100=15\,\mathrm{kPa}$.

Una membrana es una lámina fina que separa dos medios. Si una membrana plana separa un gas a $90\,\mathrm{kPa}$ absolutos de la atmósfera, su presión relativa es $90-100=-10\,\mathrm{kPa}$. El signo menos indica una presión inferior a la de referencia. Las fuerzas en las dos caras de la membrana tienen sentidos opuestos, por lo que la fuerza neta es la diferencia entre ambas fuerzas y depende de la diferencia de presión.
:::

:::esempio{#tre-riferimenti titolo="Tres lecturas para el mismo punto"}
Un recipiente cerrado contiene agua. El gas sobre la superficie del líquido está a $103\,\mathrm{kPa}$ absolutos y el ambiente exterior está a $98\,\mathrm{kPa}$ absolutos. Con un gradiente de $10\,\mathrm{kPa/m}$, a $1{,}5\,\mathrm m$ por debajo de la superficie la presión absoluta es $103+10\cdot1{,}5=118\,\mathrm{kPa}$.

Un sensor calibrado respecto al exterior resta la presión exterior e indica, por tanto, $118-98=20\,\mathrm{kPa}$. Un sensor que toma como referencia el gas del recipiente resta la presión del gas e indica $118-103=15\,\mathrm{kPa}$.

| Posición | Absoluta | Relativa al exterior | Relativa al gas |
| --- | ---: | ---: | ---: |
| Ambiente exterior | 98 kPa | 0 kPa | −5 kPa |
| Superficie interior | 103 kPa | 5 kPa | 0 kPa |
| A 1,5 m de profundidad | 118 kPa | 20 kPa | 15 kPa |

La diferencia entre las presiones de dos posiciones es la misma en cada columna, porque los dos valores se refieren al mismo cero. Por ejemplo, entre la superficie interior y el sensor profundo el incremento es $118-103=15\,\mathrm{kPa}$ en términos absolutos y $20-5=15\,\mathrm{kPa}$ respecto al exterior.

La fuerza sobre una pared depende de la diferencia entre las presiones que actúan realmente en sus dos caras. Dos lecturas se comparan después de expresar ambas en la misma escala de referencia.

::grafico{f="5+10*x;10*x" legenda="\text{Referencia externa};\text{Respecto al gas}" punti="1.5,20,pieno;1.5,15,pieno" nomi="h (m),p_rel (kPa)" xmin=0 xmax=2 ymin=0 ymax=28 titolo="La recta más alta usa el exterior como referencia y la otra el gas interior. En ambos casos el gradiente es el mismo."}
:::

## Principio de Pascal

:::teorema{#pascal titolo="Transmitir una variación de presión"}
Un fluido es **incompresible** cuando su volumen no cambia aunque se ejerza presión sobre él. Los líquidos lo son con muy buena aproximación. Un fluido está confinado cuando se encuentra encerrado en un recipiente del que no sale.

En un fluido incompresible, en reposo y confinado, una variación de presión impuesta en un punto se transmite a todo el fluido. Si la forma del recipiente y las profundidades no cambian, la contribución $\rho gh$ de cada punto se mantiene igual y en cada punto se suma la misma variación impuesta en la superficie.

Una **prensa hidráulica** consta de dos cilindros de distinta área, llenos de líquido y conectados entre sí, cada uno cerrado por un émbolo. Es ideal cuando se desprecian el rozamiento y las pérdidas de líquido. Una fuerza adicional $F_1$ sobre el émbolo de área $A_1$ aumenta la presión en $\dfrac{F_1}{A_1}$. El mismo incremento llega bajo el émbolo de área $A_2$, donde produce la fuerza adicional $F_2$. Por tanto, en una prensa ideal con los émbolos a la misma altura y con la misma presión exterior sobre ambos, las fuerzas adicionales cumplen

$$
\frac{F_1}{A_1}=\frac{F_2}{A_2}.
$$

Con $A_1=5\,\mathrm{cm^2}$, $A_2=25\,\mathrm{cm^2}$ y $F_1=16\,\mathrm N$, el aumento de presión es $\dfrac{16\,\mathrm N}{5\,\mathrm{cm^2}}=3{,}2\,\mathrm{N/cm^2}$. El émbolo grande desarrolla $3{,}2\,\mathrm{N/cm^2}\cdot25\,\mathrm{cm^2}=80\,\mathrm N$.

Si el émbolo pequeño avanza $5\,\mathrm{cm}$ y el líquido es incompresible, el volumen desplazado es el área por el avance, es decir, $5\,\mathrm{cm^2}\cdot5\,\mathrm{cm}=25\,\mathrm{cm^3}$. El émbolo grande se desplaza hacia fuera para dejar espacio al mismo volumen, por lo que se desplaza $\dfrac{25\,\mathrm{cm^3}}{25\,\mathrm{cm^2}}=1\,\mathrm{cm}$. La relación de áreas aumenta la fuerza y reduce el desplazamiento.

Un émbolo circular de radio $r$ tiene un área $\pi r^2$, donde $\pi$ se lee «pi» y vale aproximadamente $3{,}14$. El cociente entre las áreas de dos émbolos circulares es, por tanto, el cuadrado del cociente entre sus radios. Con radios de $8$ y $16\,\mathrm{cm}$, el cociente entre los radios es $2$ y el cociente entre las áreas, y entre las fuerzas, es $2^2=4$.
:::

:::esempio{#corsa-e-lavoro titolo="La fuerza aumenta y la carrera se reduce"}
La **carrera** de un émbolo es la distancia que se desplaza. En una prensa ideal la carga adicional de $16\,\mathrm N$ actúa sobre un émbolo de $4\,\mathrm{cm^2}$. Un segundo émbolo tiene un área de $12\,\mathrm{cm^2}$. Las fuerzas consideradas aquí son las debidas exclusivamente a la variación de presión.

El aumento de presión es $\dfrac{16\,\mathrm N}{4\,\mathrm{cm^2}}=4\,\mathrm{N/cm^2}$. La fuerza adicional a la salida vale $4\,\mathrm{N/cm^2}\cdot12\,\mathrm{cm^2}=48\,\mathrm N$, el triple de la de entrada porque el área de salida es el triple.

En un pequeño movimiento durante el cual el aumento de presión permanece constante, el avance de $6\,\mathrm{cm}$ del primer émbolo desplaza $4\,\mathrm{cm^2}\cdot6\,\mathrm{cm}=24\,\mathrm{cm^3}$ de líquido. El segundo émbolo retrocede para dar cabida a ese volumen, por lo que se desplaza $\dfrac{24\,\mathrm{cm^3}}{12\,\mathrm{cm^2}}=2\,\mathrm{cm}$.

Para una fuerza constante que actúa en el sentido del desplazamiento, el **trabajo** es el producto del módulo de la fuerza por la distancia recorrida. Se mide en julios, de símbolo $\mathrm J$, y un julio es un newton por un metro. Las carreras en metros son $6\,\mathrm{cm}=0{,}06\,\mathrm m$ y $2\,\mathrm{cm}=0{,}02\,\mathrm m$. Los productos de la fuerza adicional por la carrera correspondiente, en valor absoluto, son

$$
\begin{aligned}
16\,\mathrm N\cdot0{,}06\,\mathrm m&=0{,}96\,\mathrm J\\[6pt]
48\,\mathrm N\cdot0{,}02\,\mathrm m&=0{,}96\,\mathrm J
\end{aligned}
$$

Los dos trabajos son iguales. Para cada émbolo la fuerza adicional es $\Delta p\cdot A$ y el volumen desplazado es $A$ por la carrera, por lo que el trabajo es $\Delta p$ por el volumen desplazado, que es el mismo para ambos émbolos.

La igualdad se refiere a las fuerzas adicionales en la prensa ideal. Si se miden las cargas totales o si los émbolos están a alturas distintas, en el cálculo intervienen también las presiones presentes antes de añadir la carga, es decir, la presión exterior y el término $\rho gh$.

::grafico{assi=0 uguale=1 linee="0,3 0,0 6,0 6,3;1,3 1,0.5 3,0.5 3,3;0,2.5 1,2.5;3,2.1 6,2.1" segmenti="0,1.3,1,1.3;3,1.7,6,1.7" vettori="0.5,2.35,0.5,1.4;4.5,1.76,4.5,2.06" etichette="0.1,2.9,4 cm²;3.8,2.6,12 cm²;-0.8,1.9,6 cm;4.9,1.95,2 cm" xmin=-1 xmax=6.4 ymin=-0.3 ymax=3.45 titolo="El émbolo más pequeño avanza 6 cm. El de área triple retrocede 2 cm."}
:::

## Vasos comunicantes

:::teorema{#vasi titolo="Igualdad de presiones al mismo nivel"}
Los **vasos comunicantes** son dos o más recipientes, llamados ramas, conectados por la parte inferior para que el líquido pase de uno a otro. Un líquido es homogéneo cuando tiene la misma densidad en todos sus puntos. La **superficie libre** es la superficie del líquido en contacto con el aire o con un gas.

Dos puntos a la misma altura en una masa de líquido en reposo, homogénea y continua tienen la misma presión. Si las presiones fueran distintas, el líquido se desplazaría desde el punto de mayor presión hacia el de menor presión y no estaría en reposo.

Si dos ramas abiertas a la misma atmósfera contienen el mismo líquido, las superficies libres están, por tanto, a la misma altura. En efecto, en dos puntos del fondo a la misma altura la presión es $p_{\mathrm{atm}}+\rho gh$, donde $p_{\mathrm{atm}}$ es la presión atmosférica y $h$ es la profundidad bajo la superficie libre de la rama correspondiente. Las dos presiones son iguales, por lo que ambas profundidades son iguales. El resultado se cumple incluso cuando una rama es más ancha que la otra. La rama más ancha contiene más volumen por cada centímetro de altura, y la presión solo depende de la profundidad.

Dos líquidos son inmiscibles cuando no se mezclan, como el aceite y el agua. La superficie que los separa se denomina **interfaz**. En el caso de líquidos inmiscibles se comparan las presiones a la misma altura en el líquido común, es decir, en el que ocupa el fondo y pasa de una rama a otra.

En una rama hay una columna de aceite de densidad $800\,\mathrm{kg/m^3}$ y altura $25\,\mathrm{cm}$ sobre la interfaz, y debajo hay agua de densidad $1000\,\mathrm{kg/m^3}$. En la otra rama solo hay agua, que asciende una altura $h$ por encima de la cota de la interfaz. A esa altura las presiones de ambas ramas son iguales.

$$
p_{\mathrm{atm}}+800\cdot g\cdot0{,}25=p_{\mathrm{atm}}+1000\cdot g\cdot h
$$

La presión del aire es común a ambos miembros y el factor $g$ se simplifica. Queda $800\cdot0{,}25=1000\cdot h$, por lo que el agua se eleva por encima de esa cota una altura de $h=\dfrac{200}{1000}\,\mathrm m=0{,}20\,\mathrm m=20\,\mathrm{cm}$.
:::

:::esempio{#vasi-con-gas titolo="Dos superficies a presiones diferentes"}
Dos ramas comunicantes, A y B, contienen la misma agua. Sobre el agua de cada rama cerrada hay un gas. En la superficie de A la presión es $106\,\mathrm{kPa}$ y en la superficie de B es $101\,\mathrm{kPa}$. El gradiente es $\rho g=10\,\mathrm{kPa/m}$.

Se elige la cota de la superficie de A como nivel de comparación en el líquido. En la rama A, la presión a esa altura es directamente $106\,\mathrm{kPa}$. En la rama B se llega a la misma cota descendiendo desde la superficie de B una profundidad $d$, y la presión allí vale $101\,\mathrm{kPa}+10\,\mathrm{kPa/m}\cdot d$. Las dos presiones corresponden a la misma altura en el mismo líquido, por lo que son iguales.

$$
101\,\mathrm{kPa}+10\,\mathrm{kPa/m}\cdot d=106\,\mathrm{kPa}
$$

Hace falta un incremento hidrostático, es decir, debido al peso del líquido, de $106-101=5\,\mathrm{kPa}$. Se obtiene $d=\dfrac{5\,\mathrm{kPa}}{10\,\mathrm{kPa/m}}=0{,}50\,\mathrm m$, por lo que la superficie de B está $0{,}50\,\mathrm m$ por encima de la de A.

Para hallar cuánto se ha desplazado cada superficie respecto a un nivel inicial común se necesita también el balance de volúmenes. La sección de una rama es el área de su corte horizontal. El volumen de agua que sale de la rama A es la sección de A por el descenso de A y es igual al volumen que entra en B, es decir, a la sección de B por el ascenso de B. Si la sección de A es el doble de la de B, entonces B sube el doble de lo que baja A.

La suma del ascenso y el descenso es igual al desnivel final. Si se llama $x$ al descenso de A, el ascenso de B es $2x$ y se cumple

$$
\begin{aligned}
x+2x&=0{,}50\,\mathrm m\\[6pt]
3x&=0{,}50\,\mathrm m\\[6pt]
x&=\frac{0{,}50}{3}\,\mathrm m\approx0{,}17\,\mathrm m
\end{aligned}
$$

El símbolo $\approx$ se lee «aproximadamente igual». Por tanto, A baja unos $0{,}17\,\mathrm m$ y B sube unos $0{,}33\,\mathrm m$.

::grafico{assi=0 uguale=1 poligoni="0,0.7 1.4,0.7 1.4,0.35 2.5,0.35 2.5,1.2 3.2,1.2 3.2,0 0,0" linee="0,1.8 0,0 3.2,0 3.2,1.8;1.4,1.8 1.4,0.35 2.5,0.35 2.5,1.8;0,0.7 1.4,0.7;2.5,1.2 3.2,1.2" segmenti="1.4,0.7,2.85,0.7;2.2,1.2,2.5,1.2;2.2,0.7,2.2,1.2" etichette="0.08,1.5,A 106 kPa;2.1,1.95,B 101 kPa;1.49,0.97,0.50 m" xmin=-0.35 xmax=3.8 ymin=-0.24 ymax=2.25 titolo="La presión mayor hace bajar la superficie A. En la rama B se comparan las presiones a 0,50 m por debajo de la superficie."}
:::

## Capas superpuestas

:::osservazione{#strati titolo="Suma de las contribuciones hidrostáticas"}
Cuando dos líquidos inmiscibles se encuentran en el mismo recipiente, el menos denso se sitúa arriba y forma una capa. Cada capa uniforme, de densidad $\rho_i$ y espesor $h_i$, contribuye a la presión con $\rho_i g h_i$. El subíndice $i$ es el número de la capa, $1$ para la primera desde arriba y $2$ para la segunda. Partiendo de la superficie y descendiendo, se suman los incrementos hasta el punto buscado.

En un recipiente hay $0{,}5\,\mathrm m$ de aceite de densidad $800\,\mathrm{kg/m^3}$ sobre $1\,\mathrm m$ de agua, con $g=10\,\mathrm{N/kg}$.

$$
\begin{aligned}
\text{aceite}\quad &800\cdot10\cdot0{,}5\,\mathrm{Pa}=4000\,\mathrm{Pa}=4\,\mathrm{kPa}\\[6pt]
\text{agua}\quad &1000\cdot10\cdot1\,\mathrm{Pa}=10\,000\,\mathrm{Pa}=10\,\mathrm{kPa}
\end{aligned}
$$

Por tanto, la presión en el fondo supera en $4+10=14\,\mathrm{kPa}$ a la presión de la superficie, tomada como referencia.

La tensión superficial es la resistencia que opone la superficie de un líquido a deformarse. En la interfaz plana entre dos líquidos en reposo, si se desprecia la tensión superficial, la presión es continua, es decir, tiene el mismo valor justo por encima y justo por debajo de la interfaz. En el ejemplo vale $4\,\mathrm{kPa}$ a ambos lados. En cambio, la pendiente de la gráfica de la presión en función de la profundidad cambia, porque en la capa más densa la presión crece más rápidamente, con $8\,\mathrm{kPa/m}$ en el aceite y $10\,\mathrm{kPa/m}$ en el agua. En la gráfica, el tramo de mayor pendiente corresponde al agua.
:::

::grafico{linee="0,0 0.5,4 1.5,14" punti="0.5,4,pieno,I;1.5,14,pieno,F" nomi="h (m),Δp (kPa)" xmin=0 xmax=1.65 ymin=0 ymax=16 titolo="El punto I es la interfaz entre el aceite y el agua. La presión sigue siendo continua y la pendiente aumenta en el agua"}

:::esempio{#spessori-da-pressione titolo="Hallar dos espesores a partir de una medida"}
Un recipiente contiene aceite y agua en capas superpuestas de un espesor total de $1{,}50\,\mathrm m$. En el fondo la presión supera a la de la superficie en $13{,}2\,\mathrm{kPa}$. El gradiente en el aceite vale $8\,\mathrm{kPa/m}$ y en el agua $10\,\mathrm{kPa/m}$.

Sea $x$ el espesor del aceite en metros. Los dos espesores suman $1{,}50\,\mathrm m$, por lo que el espesor del agua es $1{,}50-x$. La contribución del aceite es $8x$ y la del agua es $10(1{,}50-x)$, ambas en kilopascales. Su suma es el aumento medido.

$$
\begin{aligned}
8x+10(1{,}50-x)&=13{,}2\\
8x+15{,}0-10x&=13{,}2\\
15{,}0-2x&=13{,}2 \\
2x&=1{,}8\\
x&=0{,}90.
\end{aligned}
$$

El espesor del aceite es $0{,}90\,\mathrm m$ y el del agua $1{,}50-0{,}90=0{,}60\,\mathrm m$. Las dos contribuciones son $8\cdot0{,}90=7{,}2\,\mathrm{kPa}$ y $10\cdot0{,}60=6{,}0\,\mathrm{kPa}$.

Un recipiente lleno solo de aceite daría $8\cdot1{,}50=12{,}0\,\mathrm{kPa}$, mientras que uno lleno solo de agua daría $10\cdot1{,}50=15{,}0\,\mathrm{kPa}$. La lectura de $13{,}2\,\mathrm{kPa}$ está comprendida entre estos dos valores y esta comparación se hace antes de resolver la ecuación. Una lectura menor que $12{,}0$ o mayor que $15{,}0\,\mathrm{kPa}$ no se podría obtener con dos espesores positivos. Los dos valores extremos corresponden al caso en el que falta una de las dos capas.

En la gráfica los dos círculos huecos son los valores $12{,}0$ y $15{,}0\,\mathrm{kPa}$ de los líquidos puros.

::grafico{linee="0,0 0.9,7.2 1.5,13.2" f="8*x;10*x" legenda="\text{Solo aceite};\text{Solo agua}" xmin=0 xmax=1.6 ymin=0 ymax=16.5 nomi="h (m),Δp (kPa)" punti="0.9,7.2,pieno,I;1.5,12,vuoto;1.5,13.2,pieno;1.5,15,vuoto" titolo="La línea quebrada sigue primero la recta del aceite y cambia de dirección en I. En el fondo el resultado se sitúa entre los valores de los líquidos puros."}
:::

## Manómetros y barómetros

:::osservazione{#manometri titolo="Columnas que miden una presión"}
Un **manómetro** es un instrumento que mide una diferencia de presión. El manómetro de tubo en U es un tubo doblado en forma de U que contiene un líquido. Cada una de las dos ramas está en contacto con un gas. El desnivel entre las dos superficies del líquido se indica mediante $\Delta h$.

Si el líquido es uniforme y el gas tiene una densidad despreciable, es decir, tan pequeña que el peso del gas no influye, el desnivel entre las superficies da el módulo de la diferencia de presión, que vale $\rho g\Delta h$. El lado en el que la superficie está más baja tiene mayor presión. En efecto, a la altura de la superficie más baja, las presiones en ambas ramas son iguales. En una rama solo actúa la presión del primer gas y en la otra, la presión del segundo gas más la de la columna de líquido de altura $\Delta h$. La presión del primer gas es, por tanto, mayor en $\rho g\Delta h$.

Con agua, $g=10\,\mathrm{N/kg}$ y un desnivel de $12\,\mathrm{cm}=0{,}12\,\mathrm m$, el módulo es $1000\cdot10\cdot0{,}12\,\mathrm{Pa}=1200\,\mathrm{Pa}$.

Un **barómetro** es un instrumento que mide la presión atmosférica. Consiste en un tubo cerrado en la parte superior, lleno de líquido e invertido en una cubeta con el mismo líquido. El líquido desciende en el tubo hasta una altura $h$ sobre la superficie de la cubeta y por encima de la columna queda un espacio casi vacío. En un barómetro ideal la presión sobre la columna es despreciable frente a la atmosférica. Por la ley de Stevin con $p_0=0$, la altura $h$ cumple entonces

$$
p_{\mathrm{atm}}=\rho gh.
$$

A la misma presión, un líquido más denso requiere una columna más corta. Con $p_{\mathrm{atm}}=100\,\mathrm{kPa}$ y $g=10\,\mathrm{N/kg}$, el agua da una columna de $10\,\mathrm m$. El mercurio, un metal líquido de densidad $13\,600\,\mathrm{kg/m^3}$, da $h=\dfrac{100\,000}{13\,600\cdot10}\,\mathrm m\approx0{,}74\,\mathrm m$.

Un fluido menos denso aumenta el desnivel para la misma diferencia de presión. En el manómetro, la diferencia de $1200\,\mathrm{Pa}$ produce $12\,\mathrm{cm}$ con agua y $\dfrac{1200}{800\cdot10}\,\mathrm m=0{,}15\,\mathrm m=15\,\mathrm{cm}$ con un aceite de densidad $800\,\mathrm{kg/m^3}$. En consecuencia, cambia el intervalo de medida del instrumento, es decir, el intervalo de presiones que puede medir un tubo de longitud dada.
:::

:::esempio{#barometro-pressione-residua titolo="Una presión residual en el barómetro"}
Un barómetro contiene un líquido de densidad $12\,500\,\mathrm{kg/m^3}$ y se usa $g=10\,\mathrm{N/kg}$. En la parte superior de la columna ha quedado un gas, llamado residual, con una presión absoluta de $3\,\mathrm{kPa}$. La columna tiene una altura de $0{,}80\,\mathrm m$.

Se parte de la presión en la parte superior y se desciende hasta la superficie de la cubeta. El incremento hidrostático vale

$$
\rho gh=12\,500\cdot10\cdot0{,}80\,\mathrm{Pa}=100\,000\,\mathrm{Pa}=100\,\mathrm{kPa}.
$$

Por tanto, a la altura de la superficie de la cubeta, la presión en el tubo es $3+100=103\,\mathrm{kPa}$. A la misma altura, fuera del tubo, el líquido está en contacto con la atmósfera. Las dos presiones corresponden a la misma altura en el mismo líquido, por lo que son iguales y la presión atmosférica resulta ser $103\,\mathrm{kPa}$.

Un cálculo que supusiera el vacío en la parte superior usaría $p_{\mathrm{atm}}=\rho gh$ y atribuiría a la atmósfera únicamente los $100\,\mathrm{kPa}$ de la columna, un valor inferior al real en $3\,\mathrm{kPa}$. En efecto, para la misma presión atmosférica, el gas de la parte superior empuja la columna hacia abajo y reduce la altura de líquido que sostiene la atmósfera.

En la ecuación $h$ es la altura vertical de la columna, aunque el tubo esté inclinado. En medidas muy precisas, la presión de la parte superior se evalúa a la temperatura a la que se realiza la medición, ya que el vapor del líquido, es decir, la parte del líquido que ha pasado al estado gaseoso, también contribuye a esa presión.

::grafico{f="125*x;3+125*x" legenda="\text{Vacío en la parte superior};\text{Gas residual}" xmin=0 xmax=1 ymin=0 ymax=132 nomi="h (m),p (kPa)" punti="0.8,100,vuoto;0.8,103,pieno" segmenti="0.8,0,0.8,100;0.65,100,0.8,100;0.8,103,0.82,122" etichette="0.52,101,100 kPa;0.83,125,103 kPa" titolo="A 0,80 m la presión atmosférica vale 103 kPa con gas residual. La recta que parte del vacío daría 100 kPa."}
:::
