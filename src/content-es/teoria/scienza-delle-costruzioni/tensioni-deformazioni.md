---
titolo: "Tensión, deformación y ley de Hooke"
sommario: "De la tracción sobre una superficie al tensor de tensiones, el círculo de Mohr y las deformaciones en un sólido elástico isótropo."
---

## Vector de tensión y tensor de tensiones de Cauchy

:::definizione{#vettore-tensione titolo="Tracción en una superficie interna"}
Una sección transversal de viga transmite una fuerza distribuida. Para describir lo que sucede en un solo punto, considere una pequeña parte de la superficie de corte que rodea ese punto. Orientar la superficie con la unidad normal $\mathbf n$ apuntando hacia fuera desde la parte aislada. Si $\Delta\mathbf F$ es la fuerza de contacto que la parte retirada ejerce sobre el área $\Delta A$, el **vector de tracción** es
$$
\mathbf t(\mathbf n)=\lim_{\Delta A\to0}\frac{\Delta\mathbf F}{\Delta A}.
$$
El límite se toma en un partícula regular. La proyección $\sigma_n=\mathbf n\cdot\mathbf t(\mathbf n)$ es la tensión normal. El componente restante $\mathbf t(\mathbf n)-\sigma_n\mathbf n$ se encuentra en la superficie y es la tracción de cortante. Un valor positivo de $\sigma_n$ indica tensión porque la normal apunta hacia afuera. Un valor negativo indica compresión.

::struttura{poligoni="0,0 2.4,0 0,1.8" frecce="1.2,0.9,1.74,1.62,n;1.2,0.9,0.48,1.44,t;1.2,0.9,2.05,1.42,tracción" titolo="Normal, tangente y tracción en un corte inclinado"}

Las proporciones de componentes normales y tangenciales de la misma fuerza dependen de la orientación de la cara. Por ejemplo, si una tracción superficial tiene componentes $30\,\mathrm{MPa}$ a lo largo de la normal y $40\,\mathrm{MPa}$ a lo largo de la tangente, su magnitud es $50\,\mathrm{MPa}$. Un megapascal equivale a un newton por milímetro cuadrado.
:::

::::teorema{#relazione-cauchy titolo="Fórmula de tracción de Cauchy"}
En un medio continuo clásico con tensiones de contacto, todo vector tensión en un punto regular se obtiene a partir de un único tensor $\boldsymbol{\sigma}$ mediante
$$
\mathbf t(\mathbf n)=\boldsymbol{\sigma}\mathbf n,\qquad
\boldsymbol{\sigma}=
\begin{pmatrix}
\sigma_x & \tau_{xy} & \tau_{xz}\\
\tau_{xy} & \sigma_y & \tau_{yz}\\
\tau_{xz} & \tau_{yz} & \sigma_z
\end{pmatrix}.
$$
Las tres columnas son las tracciones en caras cuyas normales hacia afuera apuntan a lo largo de los ejes de coordenadas positivos. El equilibrio de momentos angular hace que el tensor sea simétrico en ausencia de pares distribuidos. En particular, el componente $y$ de tracción en la cara con la normal $\mathbf e_x$ es igual al componente $x$ en la cara con la normal $\mathbf e_y$.

:::dimostrazione
Aislar un tetraedro con una cara inclinada de área $A$ y tres caras coordinadas. Cuando la dirección de los cosenos $n_i$ es positiva, las caras de coordenadas tienen áreas $An_i$ y normales $-\mathbf e_i$. La fuerza de la superficie escala con el cuadrado del tamaño del tetraedro, mientras que la fuerza del cuerpo escala con su cubo. Dividir la ecuación de equilibrio por $A$ y tomar el límite da $\mathbf t(\mathbf n)+\sum_i n_i\mathbf t(-\mathbf e_i)=0$. Dado que las tracciones en las caras opuestas apuntan en direcciones opuestas, $\mathbf t(\mathbf n)=\sum_i n_i\mathbf t(\mathbf e_i)$. El mismo argumento se aplica en los otros octantes con los signos normales correspondientes invertidos. El equilibrio de momentos de un elemento cúbico da la igualdad de los pares correspondientes de tensiones de cizallamiento.
:::

La fórmula da las tensiones en un plano con cualquier normal especificado de sus componentes cartesianos, incluso cuando el plano es oblicuo a los tres ejes.
::::

:::definizione{#tensione-piana titolo="Tensión plana"}
En un estado de **tensión plana** respecto a $xy$, $\sigma_z=\tau_{xz}=\tau_{yz}=0$. La tercera columna del tensor es cero, y, por tanto, no hay tracción en las caras perpendiculares a $z$. Este modelo describe una placa delgada cargada en su plano, con caras anchas sin tracción, en regiones alejadas de los puntos de aplicación de carga. Dos tensiones normales y una tensión tangencial permanecen en el plano.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.7,0,σ_x;-1,0,-1.7,0;0,1,0,1.7,σ_y;0,-1,0,-1.7;1.15,-0.6,1.15,0.6,τ_xy;-1.15,0.6,-1.15,-0.6;-0.6,1.15,0.6,1.15;0.6,-1.15,-0.6,-1.15" titolo="Caras de un elemento plano que muestra componentes de tensión positivos"}

En la cara con la normal $+\mathbf e_x$, un positivo $\tau_{xy}$ apunta hacia $+y$. En la cara con la normal $-\mathbf e_x$, el mismo componente se atrae hacia $-y$. En el problema de Saint-Venant, esta interpretación conecta las fuerzas internas de la viga y los momentos con las tracciones en su sección transversal.
:::

:::esempio{titolo="De la tensión uniforme a la resultante en la sección"}
Una barra prismática del área $A=300\,\mathrm{mm^2}$ lleva una fuerza de tracción axial. En una sección en la que la tensión normal es uniforme e igual a $\sigma_x=40\,\mathrm{MPa}$, la tracción en la cara con la normal $+\mathbf e_x$ tiene una magnitud $40\,\mathrm{MPa}$ a lo largo de $+x$. Su integral sobre esa cara se reduce al producto $N=\sigma_x A=12\,000\,\mathrm N$. El valor $40\,\mathrm{MPa}$ es una cantidad local con el mismo valor en cada punto de esa sección. El valor $12\,\mathrm{kN}$ se refiere a toda la sección. Si la tensión varía a través de la cara, integre la tracción local para obtener el resultado e incluya el brazo de palanca de cada contribución al calcular el momento resultante.
:::

:::esempio{titolo="Probetas de ensayo de tracción"}
La porción central de cada muestra tiene una sección transversal más pequeña que los extremos agarrados. En la longitud de referencia, lejos de los acuerdos de transición, un modelo uniaxial relaciona la fuerza, la tensión media y la deformación axial. La forma de la muestra muestra dónde se aplica este modelo.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/provini-trazione.webp" alt="Probetas metálicas alargadas para ensayos de tracción, con extremos más anchos y una zona de medida más estrecha" width="806" height="1024" loading="lazy" decoding="async"><figcaption>Probetas para ensayos de tracción. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Proba_rozciagania_probki_1.jpg">Andrzej Otrębski</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Equilibrio en un continuo

::::teorema{#equilibrio-locale titolo="Ecuaciones de equilibrio local"}
Consideremos el material en reposo con un tensor de tensión de Cauchy diferenciable y una fuerza corporal $\mathbf b$, expresada como una fuerza por unidad de volumen. El equilibrio de fuerzas es $\operatorname{div}\boldsymbol{\sigma}+\mathbf b=\mathbf0$. Para campos planos independientes de $z$, las dos ecuaciones son
$$
\begin{cases}
\frac{\partial\sigma_x}{\partial x}+\frac{\partial\tau_{xy}}{\partial y}+b_x=0,\\[4pt]
\frac{\partial\tau_{xy}}{\partial x}+\frac{\partial\sigma_y}{\partial y}+b_y=0.
\end{cases}
$$
En un límite con la tracción externa prescrita $\overline{\mathbf t}$, imponer $\boldsymbol{\sigma}\mathbf n=\overline{\mathbf t}$. Son dos controles separados. El equilibrio local se aplica en los puntos interiores, mientras que la condición límite especifica la fuerza por unidad de área en la superficie.

::struttura{poligoni="0,0 3,0 3,2 0,2" frecce="0,0,3.9,0,x;0,0,0,2.7,y;1.45,1,2.1,1.5,b;3,0.72,3.8,1.12,t(n)" punti="1.45,1,P,pieno" riferimento=0 titolo="Fuerza corporal en un punto y tracción en el límite"}

:::dimostrazione
Consideremos un elemento rectangular infinitesimal. A lo largo de $x$, las dos caras perpendiculares a $x$ contribuyen la diferencia entre sus valores de $\sigma_x$ veces el área de la cara. Las caras perpendiculares a $y$ contribuyen a través de la diferencia en $\tau_{xy}$. Sumar la fuerza corporal $x$, divide por el volumen y toma el límite. Dividir las diferencias por las longitudes correspondientes da las derivadas en la primera ecuación. La proyección a lo largo de $y$ da el segundo.
:::
::::

:::esempio{titolo="Variación de la tensión de un punto a otro"}
Vamos $\sigma_x=kx$ y $\tau_{xy}=0$, con $\sigma_y$ constantes. La primera ecuación da $b_x=-k$, y la segunda $b_y=0$. Si es $k=3\,\mathrm{MPa/m}$, la fuerza corporal a lo largo de $x$ es $-3\,\mathrm{MN/m^3}$. Su signo negativo equilibra la fuerza neta de las tracciones en las dos caras normales a $x$. Bajo las mismas suposiciones, un campo uniforme requiere cero fuerza corporal porque las tracciones opuestas tienen magnitudes iguales.
:::

:::osservazione{titolo="Contornos libres de tracciones y contornos cargados"}
En una porción libre del límite, el vector de tracción prescrito es cero. Si la normal es $+\mathbf e_x$, esto requiere $\sigma_x=\tau_{xy}=0$ allí. El valor $\sigma_y$ puede permanecer distinto de cero porque es un componente de tracción en una cara con una normal diferente. Por ejemplo, en el campo uniforme $\sigma_x=\tau_{xy}=0$, $\sigma_y=20\,\mathrm{MPa}$, el borde vertical está libre mientras se carga el borde horizontal. Este campo satisface las ecuaciones de equilibrio local en ausencia de fuerzas corporales. Las condiciones de contorno identifican qué caras pueden realizar físicamente este ejemplo.
:::

## Desplazamientos, deformaciones y compatibilidad

:::definizione{#deformazioni titolo="Tensor de deformaciones infinitesimales"}
Sea $\mathbf u$ el campo de desplazamiento. Su gradiente $\nabla\mathbf u$ describe cómo cambia el desplazamiento entre puntos vecinos. Su parte simétrica es el tensor de deformación infinitesimal $\boldsymbol{\varepsilon}=\dfrac12(\nabla\mathbf u+(\nabla\mathbf u)^{\mathsf T})$. Su parte asimétrica describe la rotación infinitesimal. En el avión, por ejemplo,
$$
\varepsilon_x=\frac{\partial u_x}{\partial x},\qquad
\varepsilon_y=\frac{\partial u_y}{\partial y},\qquad
\gamma_{xy}=\frac{\partial u_x}{\partial y}+\frac{\partial u_y}{\partial x}
=2\varepsilon_{xy}.
$$
La deformación normal $\varepsilon_x$ mide el cambio relativo en longitud de un segmento inicialmente paralelo a $x$. La deformación $\gamma_{xy}$ por cortante de ingeniería mide la disminución firmada en el ángulo inicialmente recto entre los segmentos dirigidos a lo largo de $+x$ y $+y$. Para gradientes de desplazamiento pequeños, los términos cuadráticos en los gradientes se descuidan. Para ordenar en primer lugar, el cambio de volumen relativo es la traza $\varepsilon_x+\varepsilon_y+\varepsilon_z$.

::struttura{poligoni="0,0 2,0 2,1.7 0,1.7" tratteggi="0,0 2.5,0 3.1,1.7 0.6,1.7 0,0" frecce="0,1.7,0.6,1.7,u_x;2,0,2.5,0" etichette="1.2,1.25,inicial;2.95,1.98,deformada" titolo="Extensión horizontal y distorsión por cizallamiento de un elemento"}

Si $u_x=ay$ y $u_y=-ax$, las dos derivadas cruzadas son iguales y opuestas. Esto da $\gamma_{xy}=0$, y todas las deformaciones normales se anulan. El campo representa una rotación infinitesimal de cuerpo rígido. Por tanto, cambia la orientación de los segmentos mientras conserva sus longitudes y el ángulo entre ellos.
:::

::::teorema{#compatibilita-piana titolo="Compatibilidad de las deformaciones planas"}
Si un campo de deformación suficientemente suave se deriva de desplazamientos en el plano de un solo valor, entonces
$$
\frac{\partial^2\varepsilon_x}{\partial y^2}
+\frac{\partial^2\varepsilon_y}{\partial x^2}
=\frac{\partial^2\gamma_{xy}}{\partial x\partial y}.
$$
En un dominio plano conectado simplemente con campos suficientemente suaves, esta identidad también es suficiente para que exista un campo de desplazamiento en el plano. El desplazamiento es único hasta un movimiento de cuerpo rígido plano. La ecuación comprueba si las deformaciones especificadas por separado a lo largo de $x$, a lo largo de $y$ y en cortante pueden describir una única configuración.

:::dimostrazione
Para probar la necesidad, sustitúyase la derivada de $u_x,u_y$ en la relación. El primer término a la izquierda es $\partial_x\partial_y^2u_x$ y el segundo es $\partial_y\partial_x^2u_y$. La diferenciación $\gamma_{xy}$ da los mismos términos porque los derivados mixtos conmutan. Para demostrar la suficiencia introduzca $\omega=\dfrac12(\partial_xu_y-\partial_yu_x)$. Las ecuaciones $\partial_x\omega=\dfrac12\partial_x\gamma_{xy}-\partial_y\varepsilon_x$ y $\partial_y\omega=\partial_x\varepsilon_y-\dfrac12\partial_y\gamma_{xy}$ definen un campo de gradiente precisamente cuando se mantiene la identidad. El dominio conectado simplemente admite $\omega$. Las relaciones $\partial_xu_x=\varepsilon_x$, $\partial_yu_x=\dfrac12\gamma_{xy}-\omega$, $\partial_xu_y=\dfrac12\gamma_{xy}+\omega$ y $\partial_yu_y=\varepsilon_y$ definen dos campos de gradiente más. La integración de ellos da $u_x,u_y$.
:::

Para $\varepsilon_x=ay^2$, $\varepsilon_y=bx^2$ y $\gamma_{xy}=cxy$, la condición se convierte en $2a+2b=c$. Si los coeficientes no satisfacen esta igualdad, las deformaciones prescritas son incompatibles.
::::

:::esempio{titolo="Deformación angular positiva a partir de un campo de desplazamientos"}
Vamos $u_x=ay$ con $a=3\cdot10^{-4}$, y vamos $u_y=0$. Un segmento inicialmente paralelo a $x$ permanece horizontal, mientras que uno paralelo a $y$ adquiere un componente hacia la derecha. El ángulo entre ellos disminuye. El cálculo da $\varepsilon_x=\varepsilon_y=0$ y $\gamma_{xy}=3\cdot10^{-4}$. Las dos diagonales de un elemento inicialmente cuadrado dan lecturas diferentes. Un segmento a lo largo de $(1,1)$ se alarga, mientras que uno a lo largo de $(-1,1)$ se acorta. Esta es una distorsión de cortante que conserva el volumen a primer orden. Una medición a lo largo de $x$ sola daría cero aunque el elemento haya cambiado de forma.
:::

## Tensiones sobre un plano inclinado

::::teorema{#trasformazione titolo="Transformación de tensiones en el plano"}
Sea $\theta$ el ángulo en sentido antihorario desde el eje $x$ hasta el $\mathbf n=(\cos\theta,\sin\theta)$ normal. Obtener la tangente positiva $\mathbf m=(-\sin\theta,\cos\theta)$ girando la normal en sentido antihorario a través de $90^\circ$. Los ajustes $p=\dfrac{\sigma_x+\sigma_y}{2}$ y $d=\dfrac{\sigma_x-\sigma_y}{2}$ proporcionan las siguientes proyecciones de tracción:
$$
\begin{aligned}
\sigma_n&=p+d\cos2\theta+\tau_{xy}\sin2\theta,\\[6pt]
\tau_{nt}&=-d\sin2\theta+\tau_{xy}\cos2\theta.
\end{aligned}
$$
El ángulo se mide a la normal de la cara. En particular, una cara horizontal tiene una normal vertical y corresponde a $\theta=90^\circ$ si se elige el lado orientado hacia arriba.

::struttura{poligoni="0,0 2.4,0 0,1.8" frecce="0,0,3,0,x;0,0,0,2.3,y;1.2,0.9,1.74,1.62,n;1.2,0.9,0.48,1.44,m" riferimento=0 titolo="Ejes globales y base orientada de la cara inclinada"}

:::dimostrazione
Por la fórmula de Cauchy, la tracción en el plano es el producto de la matriz de tensión plana y $(\cos\theta,\sin\theta)^{\mathsf T}$. El producto puntual con $\mathbf n$ da $\sigma_x\cos^2\theta+\sigma_y\sin^2\theta+2\tau_{xy}\sin\theta\cos\theta$. El producto puntual con $\mathbf m$ da $(\sigma_y-\sigma_x)\sin\theta\cos\theta+\tau_{xy}(\cos^2\theta-\sin^2\theta)$. Sustituyendo las identidades de doble ángulo se obtienen las dos fórmulas.
:::
::::

:::esempio{titolo="Una cara a cuarenta y cinco grados"}
En una prueba uniaxial con $\sigma_x=80\,\mathrm{MPa}$, $\sigma_y=0$ y $\tau_{xy}=0$, se deduce que $p=d=40\,\mathrm{MPa}$. Para $\theta=45^\circ$ el coseno del doble del ángulo es cero y el seno es uno, y, por tanto, $\sigma_n=40\,\mathrm{MPa}$ y $\tau_{nt}=-40\,\mathrm{MPa}$. El signo del segundo componente indica que los puntos de tracción de cortante son opuestos a la tangente $\mathbf m$. Por tanto, incluso la carga uniaxial produce cortante en caras inclinadas.
:::

## Círculo de Mohr y direcciones principales

::::teorema{#mohr titolo="El círculo de Mohr y las tensiones principales"}
En el plano $(\sigma_n,\tau_{nt})$, el punto que representa la cara traza un círculo del centro $(p,0)$ y el radio $R=\sqrt{d^2+\tau_{xy}^2}$. Sus intercepciones horizontales son las **tensiones principales en el plano**
$$
\sigma_1=p+R,\qquad \sigma_2=p-R.
$$
Si es $R>0$, la dirección normal asociada con $\sigma_1$ sigue desde $\cos 2\theta_1=\dfrac dR$ y $\sin 2\theta_1=\dfrac{\tau_{xy}}R$. Juntos, estos determinan el cuadrante del doble ángulo. La otra normal principal es perpendicular a la primera. Cuando $R=0$, cada normal en el plano es principal y la tracción de cortante se anula por cada $\theta$.

::grafico{curve="50+25*cos(t),25*sin(t),0,6.283185307" xmin=-10 xmax=90 ymin=-35 ymax=35 uguale=1 nomi="σ,τ" punti="50,0,pieno,C;65,20,pieno,X;35,-20,pieno,Y;75,0,pieno,σ₁;25,0,pieno,σ₂" segmenti="50,0,65,20;35,-20,50,0" legenda="(\sigma_n-50)^2+\tau_{nt}^2=25^2" titolo="Círculo de Mohr para 65 MPa, 35 MPa y 20 MPa"}

:::dimostrazione
Restar $p$ de la tensión normal. El par $(\sigma_n-p,\tau_{nt})$ se obtiene entonces girando $(d,\tau_{xy})$ a $-2\theta$, y, por tanto, su norma al cuadrado es $d^2+\tau_{xy}^2$. Para alcanzar la tensión principal mayor, establezca el par igual a $(R,0)$. La componente normal es $p+R$ y el componente de cizallamiento se anula. La tensión principal menor da de manera similar $(-R,0)$.
:::

Los normales principales son también vectores propios del tensor. De hecho, en el problema del plano $\tau_{nt}=0$ implica $\boldsymbol{\sigma}\mathbf n=\sigma_n\mathbf n$.
::::

:::osservazione{titolo="Tensiones tangenciales máximas en el plano y en el espacio"}
La magnitud máxima de tensión tangencial en el plano $xy$ es $R$, porque la ordenada absoluta más grande en el círculo es $R$. El máximo tridimensional utiliza el mayor y menor de los tres esfuerzos principales. Para la tensión del plano, incluya la tensión principal cero asociada con la normal fuera del plano.

::grafico{curve="50+25*cos(t),25*sin(t),0,6.283185307;37.5+37.5*cos(t),37.5*sin(t),0,6.283185307" xmin=-10 xmax=90 ymin=-50 ymax=50 uguale=1 nomi="σ,τ" punti="0,0,pieno;25,0,pieno;75,0,pieno" legenda="\text{planos entre los ejes }1,2;\text{planos entre los ejes }1,3" titolo="Para este estado de tensión plana, la tensión tangencial máxima tridimensional excede el máximo en el plano"}

Si las tensiones principales en el plano son $75\,\mathrm{MPa}$ y $25\,\mathrm{MPa}$, la tensión tangencial máxima en el plano es $25\,\mathrm{MPa}$. En tres dimensiones los extremos son $75\,\mathrm{MPa}$ y cero, y, por tanto, la tensión tangencial máxima es $37{,}5\,\mathrm{MPa}$. Actúa sobre caras cuyas normales bisecan el ángulo entre las direcciones principales correspondientes a esos extremos. Esta distinción importa cuando un criterio de fallo considera todas las direcciones.
:::

:::osservazione{titolo="Invariantes bajo rotación"}
La suma de las tensiones normales en dos caras perpendiculares es la traza de la matriz en el plano. En una base girada, las normales de las dos caras son $\mathbf n$ y $\mathbf m$. Insertar $\theta$ y $\theta+90^\circ$ en la fórmula de transformación cancela los términos seno y coseno, dejando $\sigma_x+\sigma_y=2p$. El determinante $\sigma_x\sigma_y-\tau_{xy}^2$ es también invariante e igual a $\sigma_1\sigma_2$. Por ejemplo, con $\sigma_x=65\,\mathrm{MPa}$, $\sigma_y=35\,\mathrm{MPa}$ y $\tau_{xy}=20\,\mathrm{MPa}$, la traza es $100\,\mathrm{MPa}$ y el determinante es $1\,875\,\mathrm{MPa^2}$. El par de tensiones principal $(75,25)\,\mathrm{MPa}$ satisface ambas comprobaciones.
:::

## Elasticidad lineal y tensión plana

:::definizione{#hooke-tridimensionale titolo="Ley de Hooke tridimensional"}
En un material homogéneo, isótropo y elástico lineal, el **módulo de Young** $E$ relaciona la tensión axial y la deformación unitaria en un ensayo uniaxial. La coeficiente de Poisson $\nu$ es la negativa de la relación de deformación transversal a longitudinal en el mismo ensayo. El módulo de elasticidad transversal es $G=\dfrac{E}{2(1+\nu)}$. Una respuesta elástica estable requiere $E>0$ y $-1<\nu<\dfrac12$. La superposición de las contribuciones normales y la ley de cortante dan, en la dirección $x$,
$$
\varepsilon_x=\frac{\sigma_x-\nu(\sigma_y+\sigma_z)}{E},
\qquad
\gamma_{xy}=\frac{\tau_{xy}}{G}.
$$
Las relaciones para $y,z$ siguen permutando los índices. En un ensayo de tracción uniaxial con $\nu>0$, la deformación transversal es negativa, por lo que la probeta se contrae lateralmente. La superposición se aplica siempre que la respuesta sea lineal y las deformaciones sean pequeñas.

::struttura{poligoni="-2,-0.8 2,-0.8 2,0.8 -2,0.8" tratteggi="-2.4,-0.5 2.4,-0.5 2.4,0.5 -2.4,0.5 -2.4,-0.5" frecce="2.45,0,3.1,0,σ_x;-2.45,0,-3.1,0;0,0.8,0,0.52;0,-0.8,0,-0.52" titolo="Elongación axial y contracción lateral de una muestra de tracción"}
:::

::::teorema{#hooke-tensione-piana titolo="Ley de Hooke para tensión plana"}
Si $\sigma_z=\tau_{xz}=\tau_{yz}=0$ y el material es isotrópico y linealmente elástico, entonces
$$
\begin{aligned}
\varepsilon_x&=\frac{\sigma_x-\nu\sigma_y}{E},\\[6pt]
\varepsilon_y&=\frac{\sigma_y-\nu\sigma_x}{E},\\[6pt]
\gamma_{xy}&=\frac{\tau_{xy}}{G},\\[6pt]
\varepsilon_z&=-\frac{\nu(\sigma_x+\sigma_y)}{E}.
\end{aligned}
$$
Las caras libres de tracción permiten que el grosor cambie. Las tensiones en el plano se obtienen a partir de las deformaciones en el plano resolviendo las dos ecuaciones acopladas de deformación normal.

:::dimostrazione
Para la relación directa, establezca $\sigma_z$ a cero en las tres ecuaciones de deformación normales de la ley de Hooke. Para invertir la relación, sume la segunda ecuación multiplicada por $\nu$ a la primera. El término que contiene $\sigma_y$ cancela, y, por tanto, $\sigma_x=\dfrac{E}{1-\nu^2}(\varepsilon_x+\nu\varepsilon_y)$. El intercambio $x$ y $y$ da $\sigma_y=\dfrac{E}{1-\nu^2}(\varepsilon_y+\nu\varepsilon_x)$.
:::
::::

:::esempio{titolo="Una lámina en tensión biaxial"}
Con $E=200\,000\,\mathrm{MPa}$, $\nu=0{,}25$, $\sigma_x=120\,\mathrm{MPa}$ y $\sigma_y=60\,\mathrm{MPa}$, la deformación a lo largo de $x$ es $\dfrac{120-0{,}25\cdot60}{200\,000}=525\cdot10^{-6}$. En el $y$ es $150\cdot10^{-6}$. Dado que los dos esfuerzos normales en el plano son de tracción, el espesor disminuye y $\varepsilon_z=-225\cdot10^{-6}$. El número $525$ se expresa en microcepa. Una microdeformación corresponde a una deformación adimensional de $10^{-6}$.
:::

:::osservazione{titolo="Deformación volumétrica y energía elástica"}
La adición de las tres ecuaciones de deformación normales de la ley de Hooke da $\operatorname{tr}\boldsymbol{\varepsilon}=\dfrac{1-2\nu}{E}\operatorname{tr}\boldsymbol{\sigma}$. Bajo una presión uniforme de magnitud $p_{\mathrm h}$, las tres tensiones normales son iguales a $-p_{\mathrm h}$. El cambio de volumen relativo es por tanto, $-\dfrac{p_{\mathrm h}}K$, donde $K=\dfrac{E}{3(1-2\nu)}$ es el módulo de volumen. Para una carga elástica lineal desde un estado inicialmente descargado, la densidad de energía almacenada es $w=\dfrac12\boldsymbol{\sigma}:\boldsymbol{\varepsilon}$. La doble contracción denota la suma de los productos de los componentes correspondientes. Para el par de componentes $xy$ de cortante, la contribución a la contracción es $2\tau_{xy}\varepsilon_{xy}=\tau_{xy}\gamma_{xy}$. La presión uniforme da $w=\dfrac{p_{\mathrm h}^2}{2K}$. El capítulo sobre métodos energéticos utiliza estas expresiones para integrar la densidad sobre el volumen de la estructura.
:::

## Deformación plana

::::teorema{#hooke-deformazione-piana titolo="Ley de Hooke para deformación plana"}
Si $\varepsilon_z=\gamma_{xz}=\gamma_{yz}=0$ y el material es isotrópico y linealmente elástico, entonces
$$
\sigma_z=\nu(\sigma_x+\sigma_y),\qquad
\varepsilon_x=\frac{(1-\nu^2)\sigma_x-\nu(1+\nu)\sigma_y}{E}.
$$
La relación a lo largo de $y$ sigue intercambiando los índices. Este modelo puede representar el interior de un cuerpo prismático largo con geometría y uniforme de carga a lo largo de $z$ y restricciones que evitan la deformación normal fuera del plano. La tensión $\sigma_z$ es la reacción local al alargamiento o acortamiento impedido.

::struttura{poligoni="0,0 2.8,0 2.8,1.8 0,1.8" linee="2.8,0 3.6,0.65 3.6,2.45 0.8,2.45 0,1.8;2.8,1.8 3.6,2.45" frecce="2.8,1.8,4.1,2.86,z" etichette="1.25,0.95,ε_z = 0" titolo="Elementos adyacentes de un sólido restringido contra la tensión a lo largo de z"}

:::dimostrazione
En la ley de Hooke para $\varepsilon_z$, el numerador contiene $\sigma_z-\nu(\sigma_x+\sigma_y)$. Dado que $\varepsilon_z=0$, ese numerador se anula. Sustituyendo el valor resultante de $\sigma_z$ en la ecuación para $\varepsilon_x$ da los dos coeficientes mostrados. Si las deformaciones son conocidas, la relación tridimensional inversa es $\boldsymbol{\sigma}=2G\boldsymbol{\varepsilon}+\lambda\operatorname{tr}(\boldsymbol{\varepsilon})\mathbf I$, donde $\mathbf I$ es el tensor de identidad y $\lambda=\dfrac{E\nu}{(1+\nu)(1-2\nu)}$. Para $\varepsilon_z=0$ el término volumétrico da $\sigma_z=\lambda(\varepsilon_x+\varepsilon_y)$.
:::
::::

:::attenzione{titolo="La condición fuera del plano cambia el resultado"}
Supongamos que $\sigma_x=100\,\mathrm{MPa}$, $\sigma_y=0$, $E=200\,000\,\mathrm{MPa}$ y $\nu=0{,}25$. Bajo tensión plana, $\varepsilon_x=500\cdot10^{-6}$ y el espesor se contrae. En deformación plana, $\sigma_z=25\,\mathrm{MPa}$ y $\varepsilon_x=468{,}75\cdot10^{-6}$. Las mismas tensiones en el plano dan lugar a deformaciones distintas porque la restricción en la dirección $z$ es diferente.
:::

## Deformaciones principales y roseta de galgas extensométricas

:::definizione{#deformazioni-principali titolo="Deformación normal en una dirección dada"}
Para un vector $\mathbf n=(\cos\theta,\sin\theta)$ unitario en el plano, la deformación normal es $\varepsilon_n=\mathbf n^{\mathsf T}\boldsymbol{\varepsilon}\mathbf n$. Expandir el producto da
$$
\varepsilon_n=
\frac{\varepsilon_x+\varepsilon_y}{2}
+\frac{\varepsilon_x-\varepsilon_y}{2}\cos2\theta
+\frac{\gamma_{xy}}{2}\sin2\theta.
$$
Las deformaciones principales en el plano pueden encontrarse por tanto usando el círculo de Mohr para el tensor de la deformación. Su coordenada de cortante es la mitad de la deformación de cortante de ingeniería. Las deformaciones principales son los valores extremos del cambio relativo en la longitud a medida que varía la dirección del segmento.
:::

::::teorema{#rosetta titolo="Roseta rectangular a 0°, 45° y 90°"}
Un galga extensométrica mide la deformación normal en la dirección de su rejilla. Sean lecturas $\varepsilon_0$, $\varepsilon_{45}$ y $\varepsilon_{90}$ de tres rejillas orientadas en $0^\circ$, $45^\circ$ y $90^\circ$ en sentido antihorario desde $x$, en el mismo punto en un campo de deformación localmente uniforme. Entonces
$$
\varepsilon_x=\varepsilon_0,\qquad
\varepsilon_y=\varepsilon_{90},\qquad
\gamma_{xy}=2\varepsilon_{45}-\varepsilon_0-\varepsilon_{90}.
$$

::struttura{poligoni="-0.2,-0.2 3.2,-0.2 3.2,2.8 -0.2,2.8" frecce="0,0,2.6,0,0°;0,0,1.75,1.75,45°;0,0,0,2.35,90°" titolo="Orientaciones de rejilla en una roseta rectangular de calibre de deformación"}

:::dimostrazione
La deformación medida en $0^\circ$ es $\varepsilon_x$, mientras que la deformación en $90^\circ$ es $\varepsilon_y$. En $45^\circ$ el coseno del doble del ángulo se anula y el seno es igual a uno, y, por tanto, $\varepsilon_{45}=\dfrac{\varepsilon_x+\varepsilon_y+\gamma_{xy}}2$. La solución para $\gamma_{xy}$ da la tercera relación.
:::
::::

:::esempio{titolo="De tres lecturas de galgas a la tensión tangencial"}
Para las lecturas $420\cdot10^{-6}$, $300\cdot10^{-6}$ y $-180\cdot10^{-6}$ tomadas en orden de ángulo creciente, el resultado es $\gamma_{xy}=(600-420+180)\cdot10^{-6}=360\cdot10^{-6}$. Si el material es isotrópico y linealmente elástico, con $G=80\,000\,\mathrm{MPa}$, la tensión tangencial es $G\gamma_{xy}=28{,}8\,\mathrm{MPa}$. Determinar las tensiones normales también requiere la condición fuera del plano. Un indicador de superficie única mide el cambio de longitud relativa a lo largo de su propia dirección y deja el campo completo indeterminado.
:::

:::attenzione{titolo="Orientación de la rejilla y signo de la deformación angular"}
Si la rejilla inclinada forma un ángulo de $-45^\circ$ en lugar de $+45^\circ$, el seno del doble de ese ángulo es $-1$. Su lectura es $\varepsilon_{-45}=\dfrac{\varepsilon_x+\varepsilon_y-\gamma_{xy}}2$. Para $\varepsilon_x=200\cdot10^{-6}$, $\varepsilon_y=0$ y $\gamma_{xy}=100\cdot10^{-6}$, las lecturas en $+45^\circ$ y $-45^\circ$ son $150\cdot10^{-6}$ y $50\cdot10^{-6}$, respectivamente. La orientación física de la cuadrícula determina qué relación se aplica. Si se utiliza una convención angular diferente para la medición, exprese los ángulos en el mismo pórtico que el tensor.
:::

## De las tensiones a un control de resistencia

:::richiamo{#von-mises titolo="Criterio de von Mises"}
Para un material dúctil que obedece al criterio de von Mises, el inicio de la deformación se evalúa comparando una tensión equivalente con el límite elástico de un ensayo de tracción uniaxial. En la tensión plana, la tensión equivalente es
$$
\sigma_{\mathrm{eq}}=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}.
$$
En el cortante puro con $|\tau_{xy}|=40\,\mathrm{MPa}$, esto da $\sigma_{\mathrm{eq}}=40\sqrt3\,\mathrm{MPa}$. El capítulo sobre [criterios de fracaso](/es/scienza-delle-costruzioni/criteri-ressistenza/teoria) desarrolla la fórmula tridimensional y la compara con el criterio de Tresca y los criterios para materiales frágiles.
:::

:::osservazione{titolo="Una lámina y tres preguntas distintas"}
Dadas las tracciones, usar las ecuaciones de equilibrio local y las condiciones límite para comprobar si un campo está en equilibrio. Para encontrar las tensiones en una cara inclinada, aplique el tensor a la cara normal y resuelva la tracción resultante. Partiendo de las mediciones de deformación, primero reconstruya el tensor de deformación y luego use la ley constitutiva con las condiciones apropiadas fuera del plano. Las tres operaciones se producen en el análisis de tensión estructural de la viga, donde la fuerza interna y el momento resultante, las tensiones de la sección transversal local y la respuesta elástica del material tienen roles distintos.
:::

:::esempio{titolo="Tracción en una sección transversal y en una soldadura"}
Consideremos una hoja con $\sigma_x=60\,\mathrm{MPa}$ y todos los demás componentes de tensión nula. Un corte perpendicular a $x$ tiene una tensión normal $60\,\mathrm{MPa}$ y una tensión tangencial cero. Una soldadura inclinada en $45^\circ$ a $x$ tiene una normal que forma un ángulo de $-45^\circ$ con el mismo eje. Con la tangente positiva definida en este capítulo, ambas proyecciones son iguales a $30\,\mathrm{MPa}$. El tensor de tensión del material es el mismo en ambos cálculos. Lo que cambia es la superficie sobre la que determina la tracción. Para comprobar la soldadura, utilice ambos salientes en la cara inclinada como la carga superficial. El capítulo sobre criterios de fallo evalúa el material utilizando los componentes tensores y las tensiones principales.
:::
