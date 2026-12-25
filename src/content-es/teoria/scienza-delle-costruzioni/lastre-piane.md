---
titolo: "Placas planas y flexión de placas"
sommario: "El plano medio de la placa sirve de referencia para distinguir el comportamiento de membrana de la flexión y para calcular desplazamientos, momentos y esfuerzos cortantes mediante el modelo de Kirchhoff–Love."
---

## Plano medio y comportamiento de membrana

:::definizione{#piano-medio titolo="Plano medio y espesor"}
Una placa plana tiene dos dimensiones en el plano, indicadas por $a$ y $b$, y un espesor $h$. Las coordenadas $x$ y $y$ localizan puntos en el plano medio, y $z$ se mide desde ese plano. Para una placa horizontal, tome $z$ como positivo hacia abajo. Las dos caras están por tanto en $-\dfrac h2$ y $\dfrac h2$. El plano medio proporciona una superficie de referencia común para las fuerzas internas transmitidas por todas las fibras de una sección transversal.

::struttura{poligoni="0,0 6,0 6,3.6 0,3.6" frecce="0,0,2.1,0,x;0,0,0,1.8,y" quote="0 0,6 0,a;6 3.6,6 0,b" riferimento=0 titolo="Vista en planta del plano medio con dimensiones a y b"}

::struttura{poligoni="0,-0.55 6,-0.55 6,0.55 0,0.55" tratteggi="0,0 6,0" quote="6 -0.55,6 0.55,h" frecce="0,0,2.4,0,x;0,0,0,-1.25,z" riferimento=0 titolo="Sección junto a x con el plano medio punteado y z positivo hacia abajo"}
:::

:::definizione{#risultanti-membranali titolo="Fuerza de membrana resultante"}
Cuando las cargas actúan en el plano medio, la descripción bidimensional puede basarse en las **resultantes de los esfuerzos de membrana**. Sean $N_x$ y $N_y$ los resultados normales y $N_{xy}$ el resultado de cortante por unidad de longitud de corte. Por ejemplo, $\sigma_x$ es la tensión normal en la dirección $x$, y $\tau_{xy}$ es la tensión tangencial en las caras normales a $x$ y $y$. Los resultantes se obtienen integrando a través del espesor.
$$
N_x=\int_{-\frac{h}{2}}^{\frac{h}{2}}\sigma_x\,\mathrm dz,
\qquad
N_{xy}=\int_{-\frac{h}{2}}^{\frac{h}{2}}\tau_{xy}\,\mathrm dz.
$$
La integral correspondiente de $\sigma_y$ da $N_y$. Las unidades son fuerza por unidad de longitud. Una tensión constante de $25\,\mathrm{MPa}$ en una placa de espesor $8\,\mathrm{mm}$ da $N_x=200\,\mathrm{N/mm}$ u $200\,\mathrm{kN/m}$. Un corte de medio metro de largo transmite una fuerza normal total de $100\,\mathrm{kN}$ si la tensión permanece constante a lo largo del corte.

::struttura{poligoni="0,0 6,0 6,3.4 0,3.4" frecce="0,0,2,0,x;0,0,0,1.7,y;0,1.7,-1.1,1.7,N_x;6,1.7,7.1,1.7,N_x" riferimento=0 titolo="Tensión en el plano con una fuerza normal resultante por unidad de longitud"}
:::

:::osservazione{titolo="Fuerzas de membrana y momentos flectores"}
Una tensión normal uniforme a través del espesor produce una fuerza de membrana. Su momento sobre el plano medio se anula porque el integrand $z\sigma_x$ es extraño en $z$. Una distribución de esfuerzos proporcional a $z$ tiene cero como resultado porque $\sigma_x$ es impar. Sin embargo, produce un momento porque $z\sigma_x$ es proporcional a $z^2$. Para un material homogéneo, linealmente elástico con espesor simétrico alrededor del plano medio, las dos distribuciones pueden superponerse. La primera representa la respuesta en el plano y la segunda la respuesta de flexión.
:::

:::osservazione{titolo="Equilibrio en el plano de una placa"}
En una placa sometida solamente a carga en el plano, un elemento rectangular transmite fuerzas tanto normales como tangenciales a lo largo de sus bordes. Las letras $f_x$ y $f_y$ indican las fuerzas aplicadas en las direcciones $x$ y $y$ por unidad de área del plano medio. El equilibrio de fuerzas en cada dirección da
$$
\begin{aligned}
\partial_xN_x+\partial_yN_{xy}+f_x&=0,\\[6pt]
\partial_xN_{xy}+\partial_yN_y+f_y&=0.
\end{aligned}
$$
La primera ecuación incluye la variación de $N_{xy}$ en la dirección $y$ porque una sección normal a $y$ puede transmitir una fuerza a lo largo de $x$. Si el panel está a tracción uniforme, $N_x$ es constante y los otros resultados pueden ser cero. Sin fuerzas distribuidas, los derivados se anulan, satisfaciendo el equilibrio local. Las fuerzas prescritas deben ser impuestas a lo largo de los bordes cargados. En los bordes paralelos a $x$, el $N_x$ resultante que actúa solo no produce tracción normal. Este campo de tensión puede representar por tanto un panel con bordes longitudinales libres. El equilibrio del plano medio por sí solo no determina la deformación. Las deformaciones se deducen de la ley constitutiva elástica y de las restricciones al desplazamiento en el plano.
:::

:::esempio{titolo="Cara inferior del tablero de un puente de hormigón"}
La vista inferior muestra una superficie que se extiende en dos direcciones en el plano. Si ambas direcciones toman parte en la flexión, el modelo de placa utiliza un desplazamiento transversal que depende de dos coordenadas. La disposición de apoyo determina las condiciones límite.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/sottoponte-tolosa.webp" alt="Vista inferior del puente Saint-Pierre de Toulouse en la que se aprecia la cara inferior del tablero" width="1280" height="988" loading="lazy" decoding="async"><figcaption>Cara inferior del tablero de un puente de hormigón. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Pont-Saint-Pierre_-_Toulouse_-Sous-face_du_tablier_en_b%C3%A9ton.jpg">Archaeodontosaurus</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption></figure>
:::

## Hipótesis de Kirchhoff–Love

:::definizione{#kirchhoff-love titolo="Cinemática de placas delgadas"}
La teoría de **Kirchhoff–Love** describe la flexión de una placa delgada con pendientes pequeñas. Las líneas inicialmente normales al plano medio permanecen rectas y normales a la superficie media deformada. El desplazamiento transversal $w(x,y)$ es positivo hacia abajo y se supone constante a lo largo de cada una de estas líneas. Permítanse $u_0(x,y)$ y $v_0(x,y)$ denoten los desplazamientos del plano medio en las direcciones $x$ y $y$. El modelo linealizado proporciona
$$
u(x,y,z)=u_0(x,y)-z\,w_{,x}(x,y),
\qquad
v(x,y,z)=v_0(x,y)-z\,w_{,y}(x,y).
$$
La notación $w_{,x}$ indica diferenciación con respecto a $x$. A una distancia $z$ del plano medio, la rotación de la normal produce por tanto un desplazamiento en el plano proporcional a esa distancia. Una porción de placa con pendiente constante gira sin desarrollar deformación por flexión. Donde la pendiente varía de un punto a otro, algunas fibras se alargan y otras se acortan.

::struttura{tratteggi="1.5,-0.4 1.5,0.4;4.5,-0.4 4.5,0.4" frecce="0,0,2,0,x;0,0,0,-1.2,z" linee="0,0 6,0;0,-0.7 1,-0.76 2,-0.93 3,-1.05 4,-0.93 5,-0.76 6,-0.7;1.42,-1.29 1.58,-0.39;4.58,-1.29 4.42,-0.39" etichette="3,0.15,plano medio;3,-1.45,superficie deformada" riferimento=0 titolo="Normales a la superficie media antes y después de la rotación en una sección"}
:::

:::osservazione{titolo="Deformación proporcional a la distancia al plano medio"}
Considerar doblarse solo, con $u_0=v_0=0$. La deformación normal en la dirección $x$ es $\varepsilon_x=\partial_x u=-z\,w_{,xx}$. Del mismo modo, $\varepsilon_y=-z\,w_{,yy}$. La deformación por cizallamiento en el plano de ingeniería es la suma de dos derivados y, por tanto, es igual a $\gamma_{xy}=\partial_y u+\partial_x v=-2z\,w_{,xy}$. La derivada mixta mide el cambio en la pendiente a lo largo de $x$ a medida que el punto de observación se mueve en la dirección $y$. Por tanto, aparece dos veces en la deformación por cortante de ingeniería, una vez desde cada dirección.

La suposición sobre las normales implica una deformación de cortante transversal cero en la cinemática adoptada. Los resultantes $Q_x$ y $Q_y$ del cortante transversal pueden encontrarse sin embargo a partir del equilibrio de momento. El modelo descuida su contribución a la flecha. Una placa relativamente gruesa, o una región muy cercana a una carga concentrada, puede requerir un modelo que incluya deformación por cizallamiento transversal.
:::

## Rigidez de la placa y momentos resultantes

::::teorema{#rigidezza-flessionale titolo="Rigidez de flexión de una placa isotrópica"}
Consideremos una placa homogénea, isotrópica y linealmente elástica de espesor constante. Sea $E$ el módulo de Young y $\nu$ la proporción de Poisson. Bajo la ley constitutiva de tensión plana, la **rigidez a la flexión** es
$$
D=\frac{Eh^3}{12(1-\nu^2)}.
$$
Dado que $E$ se mide en pascales y $h^3$ en metros cúbicos, $D$ se mide en newton-metros. Para el mismo material, doblar $h$ multiplica $D$ por ocho. Por tanto, se calcula un error de conversión en el espesor.

:::dimostrazione
Bajo tensión de avión, $\sigma_x=\dfrac{E}{1-\nu^2}(\varepsilon_x+\nu\varepsilon_y)$. Al sustituir las deformaciones de flexión pura se obtiene una tensión que varía linealmente con $z$. Para obtener el momento de la tensión sobre el plano medio, multiplique por $z$ e integre.
$$
\begin{aligned}
\int_{-\frac{h}{2}}^{\frac{h}{2}} z\sigma_x\,\mathrm dz
&=-\frac{E}{1-\nu^2}
   \bigl(w_{,xx}+\nu w_{,yy}\bigr)
   \int_{-\frac{h}{2}}^{\frac{h}{2}}z^2\,\mathrm dz\\[6pt]
&=-\frac{Eh^3}{12(1-\nu^2)}
   \bigl(w_{,xx}+\nu w_{,yy}\bigr).
\end{aligned}
$$
El factor común que multiplica las curvaturas es $D$. El término en $\nu w_{,yy}$ se mantiene porque la deformación normal en la dirección $y$ también contribuye a la tensión en la dirección $x$.
:::
::::

:::definizione{#momenti-piastra titolo="Momentos por unidad de longitud"}
Los números $M_x$ y $M_y$ indican los momentos obtenidos integrando $z\sigma_x$ y $z\sigma_y$ a través del espesor. Se indica con $M_{xy}$ el momento obtenido integrando $z\tau_{xy}$. Con $z$ positivo hacia abajo, la ley de la curvatura del momento es
$$
\begin{aligned}
M_x&=-D(w_{,xx}+\nu w_{,yy}),\\[6pt]
M_y&=-D(w_{,yy}+\nu w_{,xx}),\\[6pt]
M_{xy}&=-D(1-\nu)w_{,xy}.
\end{aligned}
$$
La tercera relación usa módulo de elasticidad transversal $G=\dfrac{E}{2(1+\nu)}$ y deformación tangencial de ingeniería $-2z\,w_{,xy}$. La multiplicación por $G$ absorbe el factor de dos. Las resultantes del momento de la placa se miden en newtons, o newton-metros por metro de borde. Si un corte de longitud $2\,\mathrm{m}$ lleva un uniforme $M_x=6\,\mathrm{kN}$, el momento total transmitido a través de él es $12\,\mathrm{kN\,m}$.

::struttura{poligoni="0,0 6,0 6,3.4 0,3.4" tratteggi="3,0 3,3.4" frecce="0,0,1.8,0,x;0,0,0,1.6,y;3,1.7,4.2,1.7,n" etichette="3,3.75,corte normal a x" riferimento=0 titolo="Corte por el plano medio normal a x, sobre el que se definen M_x y M_xy"}
:::

:::esempio{titolo="Momento flector en una dirección de curvatura nula"}
Una placa limitada a doblarse cilíndricamente satisface $w_{,yy}=w_{,xy}=0$. Si $w_{,xx}=-0{,}003\,\mathrm{m^{-1}}$, $D=5\,\mathrm{MN\,m}$ y $\nu=0{,}2$ en el punto considerado, entonces $M_x=15\,\mathrm{kN}$. Además, $M_y=\nu M_x=3\,\mathrm{kN}$. El segundo momento es la respuesta constitutiva necesaria para mantener la curvatura cero a lo largo de $y$. Si el borde longitudinal estuviera libre, este campo de flexión cilíndrico podría ser incompatible con el momento cero requerido en ese borde.
:::

:::esempio{titolo="Flexión con curvatura transversal de signo opuesto"}
Suponer que la placa está libre para curvarse a lo largo de $y$ y el momento $M_y$ se anula sobre una región. Si el momento flector en la dirección $x$ produce una curvatura $w_{,xx}=-0{,}004\,\mathrm{m^{-1}}$ y $\nu=\dfrac14$, entonces la condición $M_y=0$ implica $w_{,yy}=-\nu w_{,xx}=0{,}001\,\mathrm{m^{-1}}$. Las dos curvaturas tienen signos opuestos. Para $D=6\,\mathrm{MN\,m}$, esto da $M_x=22{,}5\,\mathrm{kN}$. Si la curvatura transversal se restringiera en el mismo punto, el resultado sería $M_x=24\,\mathrm{kN}$ y se desarrollaría un momento $M_y=6\,\mathrm{kN}$. Los dos valores corresponden a diferentes condiciones cinemáticas. La flexión cilíndrica es, por tanto, una suposición de modelado que debe ser consistente con las restricciones.
:::

:::osservazione{titolo="Cálculo de la tensión en las fibras exteriores"}
En la flexión pura, si la tensión normal varía linealmente a través del espesor, escriba $\sigma_x(z)=k_x z$. La definición del momento da $k_x=\dfrac{12M_x}{h^3}$. En la cara con coordenadas positivas de espesor, la tensión es por tanto, $\sigma_x(\dfrac h2)=\dfrac{6M_x}{h^2}$. En la cara opuesta tiene el signo opuesto. Para $h=0{,}12\,\mathrm m$ y $M_x=12\,\mathrm{kN}$, la cara inferior está a tracción con la tensión $\sigma_x=5\,\mathrm{MPa}$. Si una membrana uniforme resultante también está presente a lo largo de ese corte, añade $\dfrac{N_x}{h}$ a la tensión en cada cara. Un esfuerzo de tracción medio puede reducir entonces la compresión en la cara superior o lugar que se enfrenta a tracción. Esto distingue la contribución del esfuerzo medio del gradiente de esfuerzo a través del espesor.
:::

## Equilibrio transversal y esfuerzos cortantes

::::teorema{#tagli-equilibrio titolo="Equilibrio de momentos y fuerzas"}
Sea $q(x,y)$ la carga transversal por unidad de área, positiva hacia abajo. Sean $Q_x$ y $Q_y$ las resultantes de cortante por unidad de longitud en secciones normales a $x$ y $y$, respectivamente. En una región con campos diferenciables y sin pares distribuidas,
$$
\begin{aligned}
Q_x&=\partial_x M_x+\partial_y M_{xy},\\[6pt]
Q_y&=\partial_x M_{xy}+\partial_y M_y,\\[6pt]
\partial_x Q_x+\partial_y Q_y+q&=0.
\end{aligned}
$$
El cortante en la dirección $x$ depende por tanto tanto tanto de cómo varía $M_x$ en la dirección $x$ como de cómo varía el momento torsor $M_{xy}$ en la dirección $y$. En general, la pendiente de cualquier diagrama de un momento representa solo parte de la condición de equilibrio.

:::dimostrazione
Aislar un rectángulo infinitesimal con los lados $\mathrm dx$ y $\mathrm dy$. La diferencia entre los momentos transmitidos en las caras normales a $x$, divididos por el área, tiende a $\partial_x M_x$. La variación de los momentos de torsión en las caras normales a $y$ da la segunda contribución. El equilibrio de momentos da la primera expresión de cizallamiento, y tomar momentos en la dirección ortogonal da la segunda. El equilibrio de fuerza transversal añade las diferencias de cortante en los dos pares de caras a la fuerza $q\,\mathrm dx\,\mathrm dy$. Dividir por el área y tomar el límite da la última ecuación.
:::
::::

:::teorema{#equazione-piastra titolo="Ecuación biarmónica de la placa"}
Sea $D$ constante y $w$ cuatro veces diferenciable sobre la región considerada. Sustituyendo las relaciones momento-curvatura en la ecuación de equilibrio da
$$
D\bigl(w_{,xxxx}+2w_{,xxyy}+w_{,yyyy}\bigr)=q.
$$
Los dos términos mixtos surgen cuando las contribuciones de $M_{xy}$ se agregan a las derivadas de los otros momentos. Si $\Delta w=w_{,xx}+w_{,yy}$ denota el Laplaciano, la ecuación se convierte en $D\Delta^2 w=q$. Esta forma muestra que la flexión en las dos direcciones se acopla incluso cuando el material tiene propiedades idénticas en todas las direcciones.

::struttura{poligoni="0,0 5,0 5,3.5 0,3.5" frecce="0,0,1.6,0,x;0,0,0,1.4,y;0,1.75,-0.95,1.75,n;5,1.75,5.95,1.75,n;2.5,0,2.5,-0.95,n;2.5,3.5,2.5,4.45,n" etichette="2.5,1.75,q" riferimento=0 titolo="Elemento de plano medio con normales hacia afuera en las cuatro caras y carga transversal q"}
:::

## Flexión cilíndrica

:::definizione{#flessione-cilindrica titolo="Reducción a una tira de placa"}
Si la geometría, las cargas y las restricciones permiten un campo de flecha independiente de $y$, el modelo se reduce a una flexión cilíndrica y $w=w(x)$. Luego $M_x=-D w''$, $M_y=-D\nu w''$ y $M_{xy}=0$. El equilibrio se reduce a $D w''''=q(x)$. Esto tiene la misma forma que la ecuación de viga, con las acciones internas expresadas por unidad de ancho de la placa. Esta reducción se aplica cuando la respuesta puede ser independiente de $y$, por ejemplo en una tira muy larga en esa dirección, lejos de sus extremos transversales.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.65,0.65,q" riferimento=0 frecce="-0.45,-0.85,0.05,-0.85,x;-0.45,-0.85,-0.45,-1.25,z" quote="A,B,L" titolo="Sección transversal de una tira cargada uniformemente, simplemente apoyada"}
:::

:::esempio{titolo="Una tira simplemente apoyada bajo una carga uniforme"}
Sea $L$ la distancia entre dos líneas de apoyo y $q$ una carga uniforme. El equilibrio por unidad de anchura da una reacción $\dfrac{qL}{2}$ a lo largo de cada línea. En un corte en la posición $x$, la carga entre cero y $x$ tiene como resultado $qx$ con el brazo de palanca $\dfrac x2$. Se tiene
$$
M_x(x)=\frac{qLx}{2}-\frac{qx^2}{2}.
$$
Dado que $M_x=-Dw''$, integrar dos veces e imponer $w(0)=w(L)=0$. La solución toma la forma
$$
w(x)=\frac{q}{24D}\bigl(L^3x-2Lx^3+x^4\bigr).
$$
Por simetría, la pendiente es cero en el intervalo medio. En esta sección, el momento es $\dfrac{qL^2}{8}$ y la flecha es $\dfrac{5qL^4}{384D}$. Para la misma intensidad de carga, rigidez y apoyos, el momento aumenta con el cuadrado del tramo y la flecha con su cuarta potencia.
:::

## Condiciones en bordes y esquinas

:::definizione{#condizioni-bordo titolo="Bordes empotrados, simplemente apoyados y libres"}
A lo largo de un borde recto, $n$ es la dirección normal hacia fuera y $t$ la dirección tangente. Se indica con $M_{nn}$ el momento flector normal al borde, $M_{nt}$ el momento torsor del borde, y $Q_n$ el cortante transversal a través del borde. Las condiciones de frontera homogéneas Kirchhoff-Amor toman diferentes formas.

- En un borde empotrado, la flecha $w$ y la derivada normal $\partial_n w$ se anulan.
- En un borde soportado simplemente, $w$ y $M_{nn}$ se anulan.
- En un borde libre sin cargas aplicadas y lejos de las esquinas, se anulan tanto $M_{nn}$ como el **cortante efectivo** $V_n=Q_n+\partial_t M_{nt}$.

El momento torsor está asociado con la variación de $w$ a lo largo del borde. Integrando su trabajo a lo largo del borde se transfiere una derivada tangencial desde el campo de desplazamiento al campo de momento. De aquí procede el término $\partial_t M_{nt}$ del esfuerzo cortante efectivo. Una contribución concentrada también aparece al final del borde. Por tanto, en una esquina libre, las acciones de esquina deben evaluarse con las orientaciones de ambos bordes adyacentes. Una reacción en esquina puede desarrollarse si se proporciona un apoyo en ese vértice.

::struttura{poligoni="0,0 5,0 5,3.4 0,3.4" tratteggi="5,0 5,3.4" frecce="0,0,1.7,0,x;0,0,0,1.6,y;5,1.3,6,1.3,n;5,1.3,5,2.7,t" riferimento=0 titolo="Externamente normal y tangente a lo largo de un borde recto"}
:::

:::esempio{titolo="Cortante efectivo en el borde x = a"}
En el borde derecho de una placa rectangular, tome $\boldsymbol n$ a lo largo de $+x$ y $\boldsymbol t$ a lo largo de $+y$. $Q_n=Q_x$ y $M_{nt}=M_{xy}$. Si es $Q_x=-5\,\mathrm{kN/m}$ y $\partial_y M_{xy}=2\,\mathrm{kN/m}$, el cortante efectivo es $-3\,\mathrm{kN/m}$. Este valor puede representar una carga prescrita, mientras que un borde libre de carga requiere que la suma desaparezca. Comprobación de solo $Q_x$ omitiría la contribución de torsión-momento.
:::

:::esempio{titolo="Comprobación de las condiciones de borde a partir de la deformada"}
Consideremos el campo de flecha $w(x,y)=A x^2$ cerca de $x=0$, con $A$ constante y distinto de cero. En el borde, $w=0$ y $\partial_n w=0$ porque $\partial_x w=2Ax$ y la normal hacia fuera en los puntos izquierdos a lo largo de $-x$. Por tanto, el campo satisface las condiciones cinemáticas para un borde empotrado en este segmento. El momento flector normal, sin embargo, es $M_{nn}=-2DA$. Para un borde simplemente apoyado sin par aplicada, este mismo campo de momento dejaría un residuo distinto de cero. Comprobación de solo la flecha no distinguiría los dos apoyos.
:::

## Placas rectangulares y solución de Navier

::::teorema{#navier titolo="Respuesta a una carga sinusoidal"}
Consideremos una placa rectangular con lados $a$ y $b$, idealmente simplemente apoyada a lo largo de los cuatro bordes. Sea $m$ y $n$ números enteros positivos, con $\alpha_m=\dfrac{m\pi}{a}$ y $\beta_n=\dfrac{n\pi}{b}$. Para una carga
$$
q(x,y)=q_{mn}\sin(\alpha_m x)\sin(\beta_n y)
$$
su respuesta elástica lineal tiene la misma forma y amplitud
$$
W_{mn}=\frac{q_{mn}}{D(\alpha_m^2+\beta_n^2)^2}.
$$

::struttura{poligoni="0,0 5,0 5,3.4 0,3.4" tratteggi="-0.2,0 -0.2,3.4;5.2,0 5.2,3.4;0,-0.2 5,-0.2;0,3.6 5,3.6" quote="0 0,5 0,a;5 0,5 3.4,b" frecce="0,0,1.7,0,x;0,0,0,1.6,y" punti="2.5,1.7,C" riferimento=0 titolo="Rectángulo simplemente apoyado a lo largo de todos los bordes, con centro C"}

:::dimostrazione
El producto de los senos se anula a lo largo de los cuatro bordes. En un borde normal a $x$, ambos $w_{,xx}$ y $w_{,yy}$ son múltiplos del mismo producto, y, por tanto, $M_x$ también se anula. De igual modo, $M_y$ se anula a lo largo de los bordes normales a $y$. Por tanto, se cumplen las condiciones de apoyo simples. La aplicación del laplaciano introduce el factor $-(\alpha_m^2+\beta_n^2)$. Aplicarlo de nuevo da el cuadrado de este factor, con un signo positivo. La ecuación de equilibrio da entonces $W_{mn}$.
:::
::::

:::esempio{titolo="Forma del primer modo y flecha central"}
Una placa cuadrada del lado $2\,\mathrm m$ tiene $D=4\,\mathrm{MN\,m}$. Para el primer modo, $\alpha_1=\beta_1=\dfrac{\pi}{2}\,\mathrm{m^{-1}}$. Si $q_{11}=\pi^4\,\mathrm{kN/m^2}$, ambos términos sinusoidales son uno en el centro, y $w_C=W_{11}=1\,\mathrm{mm}$. Para $\nu=\dfrac14$, las curvaturas en el centro son iguales a $-\alpha_1^2 W_{11}$. Se tiene $M_x=M_y=1{,}25\pi^2\,\mathrm{kN}$. En el centro $M_{xy}=0$ porque la derivada mixta contiene dos factores de coseno, ambos cero allí.

::grafico{f="sin(pi*x/2)" xmin=0 xmax=2 ymin=-0.1 ymax=1.2 titolo="Forma normalizada a lo largo de la línea central, con ordenadas $\dfrac{w}{W_{11}}$"}
:::

:::teorema{#coefficienti-navier titolo="Coeficientes de la serie doble de senos de Fourier"}
Para una carga representada por una serie de seno de Fourier doble, ortogonalidad en cada dirección da
$$
q_{mn}=\frac{4}{ab}\int_0^a\int_0^b
q(x,y)\sin(\alpha_m x)\sin(\beta_n y)\,\mathrm dy\,\mathrm dx.
$$
Para una carga constante $q$, cada integral seno unidimensional se anula si su índice es par. Si tanto $m$ como $n$ son impares, en cambio da $q_{mn}=\dfrac{16q}{mn\pi^2}$. El coeficiente $q_{11}$ difiere de la intensidad de carga uniforme porque mide el componente a lo largo de una función de forma que varía a través de la placa. El campo de flecha se reconstruye sumando las respuestas de los modos individuales. La dependencia de cuarto orden en la frecuencia en el denominador suprime los modos superiores. Diferenciar la serie para momentos o fuerzas de cortante debilita esa supresión, y, por tanto, pueden ser necesarios más términos para esas cantidades que para la flecha.
:::

:::esempio{titolo="Contribución del tercer modo bajo carga uniforme"}
Para una placa cuadrada bajo una carga uniforme, los coeficientes $q_{31}$ y $q_{11}$ están en la relación $\dfrac13$. La relación de las sumas de frecuencias al cuadrado es $\dfrac{3^2+1^2}{1^2+1^2}=5$. El denominador de la respuesta modal contiene el cuadrado de esa suma. La amplitud $W_{31}$ es por tanto, $\dfrac{1}{75}$ de la amplitud $W_{11}$. Su contribución a la flecha central tiene el signo opuesto porque el seno del tercer índice es igual a $-1$ en el centro. Para la curvatura en la dirección $x$, la diferenciación multiplica cada amplitud por $\alpha_m^2$. La magnitud de la contribución del tercer modo a esta curvatura es, por tanto, $\dfrac{9}{75}$ de la contribución del primer modo. Un término que apenas afecta a la flecha puede tener un efecto mayor en una cantidad obtenida por diferenciación. El número de términos necesarios depende, por consiguiente, de la cantidad que se esté calculando.
:::

:::attenzione{titolo="Comprobación de los supuestos para el análisis modal"}
La base seno satisface las cuatro condiciones de apoyo simples, pero la pendiente normal en un borde es generalmente distinta de cero. En particular, en $x=0$ la expresión para $\partial_x w$ contiene $\alpha_m\sin(\beta_n y)$ en cada modo individual. La solución monomodo no puede representar por tanto un borde empotrado en $x=0$. Las suposiciones deben ser revisadas si el material o el grosor cambian. Si $D$ varía, moverlo fuera de las derivadas en la ecuación de equilibrio cambia la ecuación en sí.
:::


## Elegir un modelo y comprobar los resultados

:::osservazione{titolo="Relación entre espesor y luz"}
Las suposiciones de la placa delgada deben evaluarse en la escala de longitud que gobierna el problema. Una placa que es muy larga en una dirección puede tener una dimensión transversal mucho más pequeña que su longitud total. Para la flexión transversal, la relación relevante es el espesor a la dimensión transversal, dado que la pendiente cambia en esa distancia. El radio de una región cargada también puede ser una escala de longitud más pequeña que la luz. El modelo de Kirchhoff–Love puede predecir de forma fiable la flecha global, mientras que las tensiones próximas a una carga muy localizada requieren un modelo más detallado. La elección depende por tanto de la geometría, la distribución de la carga y la cantidad buscada.
:::

:::osservazione{titolo="Comparación de la flexión lineal y la respuesta de membrana"}
La teoría lineal de la flexión supone giros pequeños y desprecia los términos cuadráticos de las pendientes al calcular las deformaciones del plano medio. Por ejemplo, cuando una banda de longitud inicial $\mathrm dx$ adopta una pendiente $\partial_x w$, su alargamiento geométrico es del orden $(\partial_x w)^2\mathrm dx$. Si los bordes restringen el movimiento en el plano y la flecha se vuelve comparable al grosor, este efecto puede generar tensión de membrana que altera la respuesta de flexión. La superposición lineal de las soluciones de membrana y flexión supone que este acoplamiento es insignificante. Por tanto, las suposiciones deben comprobarse de nuevo si el espesor se reduce mientras la carga permanece fija.
:::

:::osservazione{titolo="Comprobaciones de unidades y simetría"}
Para comprobar un resultado, distinga cada cantidad por unidad de longitud de borde del total correspondiente. Un momento de placa resultante tiene unidades de fuerza, mientras que el momento total a través de un corte de anchura especificada tiene unidades de fuerza por longitud. La resultante $Q_x$ de cizallamiento tiene unidades de fuerza por longitud porque es una derivada espacial de un resultado de momento. La carga transversal $q$ se especifica por unidad de área, y, por tanto, tiene las mismas unidades que una derivada espacial de $Q_x$. En una placa rectangular con cargas y apoyos simétricos sobre ambas líneas centrales, la forma desviada tiene ambas simetrías. La pendiente normal a cada línea central se anula a lo largo de esa línea. Si la pendiente central calculada es distinta de cero bajo estas suposiciones, verifique los datos, la ubicación del origen y los modos retenidos en la serie.
:::
