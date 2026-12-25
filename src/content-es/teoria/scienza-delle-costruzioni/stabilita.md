---
titolo: "Estabilidad elástica y cargas críticas"
sommario: "La carga crítica de Euler se deduce del equilibrio de una barra deformada y permite comparar la influencia de las condiciones de apoyo en los extremos, los planos de flexión y las imperfecciones."
---

## De la compresión axial al equilibrio en la configuración deformada

:::definizione{#instabilita titolo="Pandeo bajo compresión axial"}
Consideremos una barra inicialmente recta con el eje $x$ que lleva una fuerza de compresión concéntrica de magnitud $P$. Tomar el desplazamiento transversal $v(x)$ como positivo hacia abajo. La rigidez a la flexión $EI$ es el producto del módulo elástico $E$ y el segundo momento del área $I$ alrededor del eje de flexión. En el modelo de Euler-Bernoulli, las secciones planas permanecen planas y normales al eje desviado. El análisis asume pequeños desplazamientos, un material linealmente elástico y una carga cuya dirección permanece fija.

Cuando la barra es recta, la línea de acción de la carga coincide con su eje. Si una perturbación desplaza una sección lateralmente, la fuerza adquiere un brazo de palanca alrededor del centro de esa sección. Esto produce un momento de segundo orden porque su expresión depende de la deformación misma. El momento flector elástica resiste la curvatura. La **carga crítica** es el menor positivo $P$ para el cual el equilibrio linealizado admite un desplazamiento transversal distinto de cero sin carga transversal prescrita.
:::

:::esempio{titolo="Brazo de palanca en la configuración deformada"}
Para una barra simplemente apoyada, ambos extremos permanecen en el eje original. Si el centro se desvía $v(\dfrac L2)$ veces, la distancia entre su centro de sección y la línea de carga es la magnitud de ese desplazamiento. Para el mismo desplazamiento, el momento aumenta a medida que aumenta $P$. Por tanto, un esfuerzo axil puede hacer que la configuración recta sea inestable mientras las tensiones todavía están en el intervalo elástico.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="B,-1.25,0,P" tratteggi="0,0 1,-0.4 2,-0.68 3,-0.79 4,-0.68 5,-0.4 6,0" frecce="3,0,3,-0.79,v" quote="A,B,L,1.22" titolo="La línea de carga permanece en el eje original mientras la sección transversal media se mueve hacia los lados"}
:::

:::osservazione{titolo="Equilibrio y estabilidad"}
En un modelo conservador, el equilibrio es localmente estable en el sentido de la energía si la configuración es un mínimo local estricto de la energía potencial total. Una pequeña perturbación requiere energía. A medida que aumenta $P$, la contribución de la carga axial reduce el aumento de energía asociado con la flexión. En el primer valor crítico, la segunda variación se anula para una forma de pandeo. Encontrar esa forma identifica el inicio de la inestabilidad. El análisis lineal localiza el punto de bifurcación pero deja la amplitud de modo indeterminada.
:::

:::esempio{titolo="Flecha lateral de una barra comprimida"}
Las barras de compresión delgadas mostradas tienen diferentes restricciones finales. Sus formas curvas dependen de las traslaciones y rotaciones permitidas en los extremos. El modelo de Euler predice la carga de bifurcación de una barra ideal. Encontrar esa carga requiere sus condiciones finales, longitud sin apoyo y rigidez a la flexión.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/instabilita-provino.webp" alt="Modelo didáctico con barras esbeltas comprimidas y distintas condiciones de apoyo en los extremos" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Flecha lateral de una barra comprimida. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Buckledmodel.JPG">Grahams Child</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Columnas biarticuladas y fórmula de Euler

::::teorema{#eulero titolo="La fórmula de Euler"}
Para una barra de longitud $L$ y rigidez constante $EI$, empotrada en ambos extremos bajo una fuerza de compresión concéntrica de dirección fija, la primera carga crítica es
$$
P_{\mathrm{cr}}=\frac{\pi^2 EI}{L^2}.
$$
La forma correspondiente es $v(x)=C\sin\!\left(\dfrac{\pi x}{L}\right)$, donde $C$ es su coeficiente de amplitud. El modo tiene nodos en ambos extremos y su mayor flecha se produce en el centro del tramo. Para la misma rigidez, doblar la longitud reduce la carga crítica a un cuarto de su valor original.

:::dimostrazione
Aísle la porción a la izquierda de la sección en la posición $x$. La reacción longitudinal en $A$ tiene magnitud $P$, y su brazo de palanca firmado alrededor de la sección desplazada es $v(x)$. Tomando el momento como positivo cuando las fibras inferiores están a tracción, el equilibrio da $M=Pv$. Con $v$ positivo hacia abajo, la relación momento-curvatura es $EI v''=-M$. Se tiene
$$
EI v''+Pv=0.
$$
El ajuste $k=\sqrt{\dfrac{P}{EI}}$ da soluciones de la forma $v(x)=C_1\cos(kx)+C_2\sin(kx)$. La condición $v(0)=0$ implica $C_1=0$. La condición $v(L)=0$ implica $C_2\sin(kL)=0$. Una flecha distinta de cero requiere $\sin(kL)=0$, y, por tanto, $kL=n\pi$ para un entero positivo $n$. El valor más pequeño corresponde a $n=1$. La fórmula sigue de $P=EI k^2$.
:::
::::

:::osservazione{#modi-superiori titolo="Modos superiores y nodos"}
La carga asociada con el modo $n$ es $P_n=n^2P_{\mathrm{cr}}$. Tiene $n$ medias ondas y $n-1$ ceros interiores en $\dfrac{jL}{n}$ para $j=1,\ldots,n-1$. Por tanto, el segundo modo tiene un nodo en el intervalo medio y requiere cuatro veces la carga del primer modo. Cuando la estructura es libre de tomar cualquier forma admisible, el pandeo comienza en el primer modo. Un apoyo ideal para el medio tramo que solo restringe el desplazamiento transversal excluye el primer modo. Para una barra uniforme con dos tramos iguales, el segundo modo de la barra sin arriostrar satisface la restricción añadida.

::grafico{f="sin(pi*x);sin(2*pi*x)" legenda="\mathrm{modo}\ 1;\mathrm{modo}\ 2" xmin=0 xmax=1 ymin=-1.2 ymax=1.2 titolo="Primer y segundo modos normalizados representados contra la posición relativa"}
:::

## Condiciones en los extremos y longitud efectiva de pandeo

:::teorema{#lunghezza-efficace titolo="Longitud efectiva con condiciones ideales en los extremos"}
Para las disposiciones de apoyo estándar de una barra uniforme, la primera carga crítica puede escribirse en términos de la **longitud efectiva** $L_{\mathrm{ef}}=KL$. El número $K$ es el factor de longitud efectiva para el plano de flexión que se está considerando. La relación es
$$
P_{\mathrm{cr}}=\frac{\pi^2 EI}{L_{\mathrm{ef}}^2}.
$$

- Articulado en ambos extremos, $K=1$.
- Empotrado y libre, $K=2$.
- Empotrado y articulado, $K\simeq0{,}699$.
- Empotrado a flexión en ambos extremos, $K=\dfrac12$.

Para la flexión, un apoyo articulado impone cero desplazamiento transversal y permite la rotación libre. Un extremo empotrado restringe ambos. En el modelo de compresión, el extremo cargado puede deslizarse a lo largo del eje original sin cambiar su condición final de flexión. Una guía que restringe tanto el desplazamiento transversal como la rotación es, por tanto, equivalente a un extremo empotrado para el análisis de pandeo.
:::

:::esempio{titolo="Una columna en voladizo y su longitud efectiva"}
Para un voladizo, impone $v(0)=v'(0)=0$. El momento flector se anula en la punta. La condición de cizallamiento efectiva en el extremo libre es $EI v'''(L)+Pv'(L)=0$. Para un esfuerzo axil conservadora, estas condiciones admiten una forma proporcional a $1-\cos(kx)$, con $k=\sqrt{\dfrac{P}{EI}}$. La ecuación diferencial general es $EI v^{(4)}+Pv''=0$. La condición de cizallamiento elimina el término lineal de la solución general, y las dos condiciones en el origen determinan la forma restante. La condición $v''(L)=0$ da $\cos(kL)=0$. El primer valor es $kL=\dfrac{\pi}{2}$, y, por tanto, $P_{\mathrm{cr}}=\dfrac{\pi^2 EI}{4L^2}$ y $L_{\mathrm{ef}}=2L$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,-1.05,0,P" quote="A,B,L,1.15" tratteggi="0,0 1,-0.04 2,-0.18 3,-0.38 4,-0.62 5,-0.9" titolo="Columna en voladizo comprimida con pendiente cero en su base y desplazamiento lateral libre en el extremo libre"}
:::

:::esempio{titolo="Giro impedido en ambos extremos"}
Uso $v(0)=v'(0)=v(L)=v'(L)=0$. La solución general tiene términos constantes, lineales, seno y coseno. La sustitución de las cuatro condiciones límite da, para $u=kL>0$,
$$
2(1-\cos u)-u\sin u=0.
$$
El primer valor positivo es $u=2\pi$. La ecuación se divide en dos términos proporcionales a $\sin(\dfrac{u}{2})$ y $2\sin(\dfrac{u}{2})-u\cos(\dfrac{u}{2})$, respectivamente. El primero se anula a los $2\pi$. Cuando el coseno es distinto de cero, el segundo requiere $\tan(\dfrac{u}{2})=\dfrac{u}{2}$. La primera raíz positiva de esta última relación tiene $\dfrac{u}{2}>\pi$. El resultado es por tanto, $P_{\mathrm{cr}}=\dfrac{4\pi^2EI}{L^2}$ con forma de modo $1-\cos\!\left(\dfrac{2\pi x}{L}\right)$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,doppio-pendolo,270" forze="B,-1.25,0,P" quote="A,B,L,1.2" tratteggi="0,0 1,-0.15 2,-0.45 3,-0.6 4,-0.45 5,-0.15 6,0" titolo="La guía en B restringe el desplazamiento transversal y la rotación mientras permite el movimiento axial"}
:::

:::osservazione{titolo="Un extremo empotrado y otro articulado"}
Para condiciones de extremo mixto, imponer $v(0)=v'(0)=v(L)=v''(L)=0$. En $L$, se requiere cero momento además de cero desplazamiento. La aplicación de las condiciones a la solución general da $\sin(kL)-kL\cos(kL)=0$. La primera raíz positiva es $kL\simeq4{,}4934$, y, por tanto, $K=\dfrac{\pi}{4{,}4934}\simeq0{,}699$. Este resultado supone un apoyo articulado ideal y un extremo empotrado ideal. Si un apoyo tiene una rigidez rotacional finita o una sección final puede trasladarse, las condiciones cinemáticas cambian y el factor depende de la estructura completa.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" forze="B,-1.25,0,P" quote="A,B,L" titolo="Barra empotrada en A y con apoyo articulado que impide el desplazamiento transversal en B"}
:::

## Ecuación general y fuerzas en los extremos

:::osservazione{titolo="Ecuación de equilibrio diferencial"}
Para una barra con rigidez de flexión variable, deje $w$ ser un pequeño desplazamiento virtual. Sus variaciones en los apoyos satisfacen las mismas condiciones cinemáticas homogéneas que el desplazamiento real. La forma de energía del equilibrio da
$$
\int_0^L EI(x)v''w''\,dx-P\int_0^L v'w'\,dx=0.
$$
Integra el primer término por partes dos veces y el segundo término una vez. El coeficiente de $w$ en el integrando es $(EI v'')''+Pv''$. Los términos finales son
$$
\left[EI v'' w'-\big((EI v'')'+Pv'\big)w\right]_0^L.
$$
La integral debe se anular por cada variación $w$ que es cero cerca de los extremos. La ecuación general es $(EI v'')''+Pv''=0$. Los términos finales distinguen los desplazamientos prescritos de las condiciones de fuerza natural. Donde la rotación virtual es libre, el coeficiente de $w'$ debe se anular, dando cero momento. Cuando el desplazamiento transversal virtual es libre, el coeficiente de $w$ debe se anular también. Este coeficiente contiene la contribución de la compresión.
:::

:::esempio{titolo="Aplicación de las condiciones de contorno de flexión"}
En un apoyo articulado, el desplazamiento virtual es cero y la rotación virtual es libre. Por tanto, impone $v=0$ y $EI v''=0$. En un extremo fijado a la flexión, $w$ y $w'$ se anulan, y, por tanto, el término límite es cero sin prescribir el momento o cortante efectiva. Las condiciones impuestas allí son $v=0$ y $v'=0$. En un extremo libre, tanto $w$ como $w'$ son libres, dando dos condiciones en las fuerzas finales. Para el voladizo comprimido, la imposición $v'''(L)=0$ en lugar de la condición de cizallamiento efectiva omitiría el componente de fuerza asociado con la pendiente. Ese componente es del mismo orden que las otras fuerzas incrementales.
:::

:::osservazione{titolo="Enlace de tramos de distinta rigidez"}
Con un cambio brusco de rigidez sin rótula o carga concentrada, el desplazamiento y la rotación son continuos. Cuando la integral de equilibrio se divide en dos segmentos, sus términos de límite deben cancelarse en la interfaz. Las variaciones $w,w'$ son comunes a ambos segmentos y arbitrarias allí, y, por tanto, los valores de $EI v''$ y $(EI v'')'+Pv'$ deben coincidir en ambos lados. La curvatura, sin embargo, puede saltar. Por ejemplo, si el segundo segmento tiene el doble de rigidez, el mismo momento flector requiere la mitad de la curvatura en el lado más rígido de la interfaz. Una forma de prueba sinusoidal con curvatura continua es cinemáticamente admisible para el cociente de Rayleigh, aunque generalmente no satisface las condiciones de fuerza exactas en la interfaz.
:::


:::osservazione{titolo="El papel de la dirección de carga"}
La contribución de la carga a la energía se deriva del trabajo realizado por una fuerza cuya dirección permanece fija. En un voladizo, por ejemplo, la punta puede girar y moverse lateralmente mientras la fuerza permanece paralela a su dirección inicial. La rotación de la sección final no cambia la dirección de la carga aplicada. Un dispositivo que mantiene la tangente de empuje a la punta desviada define un problema diferente. Su dirección de fuerza depende de la forma desviada, y, por tanto, las condiciones finales para una carga conservativa en voladizo ya no se aplican directamente. La distinción entre los dos modelos requiere examinar la aplicación de carga, así como el símbolo de empotramiento. El factor $K=2$ se aplica a un voladizo ideal bajo una carga concéntrica de dirección fija.
:::

## Dos planos de pandeo

:::osservazione{#asse-debole titolo="Comparación de los planos principales"}
Sea $x$ el eje longitudinal y $y,z$ los ejes principales de la sección transversal. El desplazamiento a lo largo de $y$ produce una flexión respecto a $z$. La rigidez a la flexión relevante en este plano es $EI_z$. A la inversa, el desplazamiento a lo largo de $z$ produce una flexión alrededor de $y$ e implica $EI_y$. Si las condiciones de apoyo permiten un análisis separado de los dos planos, compare
$$
P_{\mathrm{cr},y}=\frac{\pi^2 E I_y}{(K_yL)^2},
\qquad
P_{\mathrm{cr},z}=\frac{\pi^2 E I_z}{(K_zL)^2}.
$$
Los subíndices identifican el eje alrededor del cual se dobla la sección. El valor más bajo es la primera carga crítica de los dos planos. Para las restricciones finales idénticas, el segundo momento más pequeño de área gobierna. Para diferentes restricciones, las cantidades a comparar son $\dfrac{I_y}{K_y^2}$ y $\dfrac{I_z}{K_z^2}$. Por tanto, una diagonal puede cambiar el avión de pandeo gobernante.
:::

:::esempio{titolo="Sección rectangular y vínculo más rígido en el extremo"}
Para una sección transversal rectangular de profundidad $h$ a lo largo de $y$ y anchura $b$ a lo largo de $z$, los segundos momentos son $I_y=\dfrac{hb^3}{12}$ y $I_z=\dfrac{bh^3}{12}$. Si es $h=2b$, entonces $I_z=4I_y$. Para los extremos fijados en ambos planos, doblar alrededor de $y$ gobierna. Con $K_y=\dfrac12$ y $K_z=1$ en su lugar, las dos cargas críticas coinciden. Si $I_z$ es incluso ligeramente menor que $4I_y$, la flexión respecto a $z$ se vuelve crítica.

::struttura{poligoni="0,0 2,0 2,4 0,4" punti="1,2,G,baricentro" frecce="1,2,1,4.9,y;1,2,3.2,2,z" quote="0 0,2 0,b;0 0,0 4,h,-0.7" riferimento=0 titolo="Ejes principales de un rectángulo dos veces más alto que ancho"}
:::

## Esbeltez y régimen elástico

:::definizione{#snellezza titolo="Relación de esbeltez geométrica"}
Sea $A$ el área de la sección transversal. El **radio de giro** alrededor del eje bajo consideración es $i=\sqrt{\dfrac{I}{A}}$. La relación $\lambda=\dfrac{L_{\mathrm{ef}}}{i}$ se denomina relación de **esbeltez**. Dado que tanto el numerador como el denominador son longitudes, $\lambda$ es adimensional. Dividir la carga crítica por el área da el esfuerzo de compresión promedio correspondiente. Sustituyendo $I=Ai^2$ da
$$
\sigma_{\mathrm{cr}}=\frac{P_{\mathrm{cr}}}{A}
=\frac{\pi^2 E}{\lambda^2}.
$$
Para el mismo material, una mayor proporción de esbeltez proporciona una tensión crítica elástica más baja. Para un área dada, la distribución de más material lejos del eje aumenta $I$, aumenta el radio de giro y reduce la relación de esbeltez.
:::

:::esempio{titolo="Comprobar el rango de validez"}
Para $E=200\,000\,\mathrm{MPa}$ y $\lambda=100$, la tensión de Euler es $20\pi^2\,\mathrm{MPa}$, aproximadamente $197\,\mathrm{MPa}$. Con $\lambda=50$ en cambio, el cálculo da $80\pi^2\,\mathrm{MPa}$, aproximadamente $790\,\mathrm{MPa}$. Si el límite elástico especificado es $250\,\mathrm{MPa}$, el primer valor se encuentra dentro del rango elástico supuesto. El segundo lo supera. En el segundo caso, el modelo elástico deja de aplicarse antes de que se alcance su carga crítica prevista. La intersección con un umbral de tensión sigue mediante el ajuste $\sigma_{\mathrm{cr}}=\sigma_{\mathrm e}$ y la resolución para $\lambda$.

::grafico{f="200000*pi^2/x^2;250" legenda="\sigma_{\mathrm{cr}};\sigma_{\mathrm e}=250\,\mathrm{MPa}" xmin=45 xmax=180 ymin=0 ymax=1050 titolo="Esfuerzo de Euler en MPa y límite elástico de 250 MPa"}
:::

## Interpretar un análisis de estabilidad

:::esempio{titolo="Rigidez requerida en el modelo"}
Consideremos una columna con extremos de espiga de longitud $5\,\mathrm m$. Hallar la rigidez a la flexión que daría una carga crítica de $60\pi^2\,\mathrm{kN}$ en este modelo. Resolver la fórmula de Euler para $EI$. La carga multiplicada por el cuadrado de la longitud es $1500\pi^2\,\mathrm{kN\,m^2}$. Dividir por $\pi^2$ da $EI=1500\,\mathrm{kN\,m^2}$. Las unidades son aquellas de rigidez a la flexión porque una fuerza se multiplica por una longitud al cuadrado. Para diferentes restricciones de extremo, repita el cálculo con la nueva longitud efectiva.
:::

:::osservazione{titolo="Sensibilidad a los vínculos extremos y a las dimensiones"}
La longitud efectiva al cuadrado tiene un efecto directo sobre la sensibilidad de la carga. Si $K$ aumenta en un diez por ciento mientras $L$ y $EI$ permanecen fijos, la relación de la carga crítica nueva a la original es $\dfrac{1}{(1{,}1)^2}$, aproximadamente $0{,}826$. La carga cae así en aproximadamente un diecisiete por ciento. El cambio fraccional difiere del de $K$ porque el coeficiente es cuadrado en el denominador. Si solo $E$ aumenta en un diez por ciento, la carga aumenta en el mismo porcentaje.

Para una sección rectangular, el segundo momento de área aumenta con el cubo de la dimensión perpendicular al eje de flexión. Con la otra dimensión fija, doblar la dimensión perpendicular aumenta la rigidez a la flexión en ese plano en un factor de ocho. El área también se duplica. La carga crítica aumenta por tanto en un factor de ocho, mientras que la tensión media correspondiente aumenta en un factor de cuatro. Distinguir la carga de la tensión evita aplicar el mismo factor de escala a ambos.
:::

:::attenzione{titolo="Primera carga crítica y comprobación de la sección"}
La carga de Euler se aplica a toda la barra y al modo de pandeo especificado. Una pared delgada puede tener su propio modo de pandeo local en el que la deformación se concentra en esa parte de la sección transversal. También se requiere un modelo diferente si la sección no puede permanecer elástica a la tensión calculada. Por ejemplo, si el límite elástico es $250\,\mathrm{MPa}$ y el cálculo da $790\,\mathrm{MPa}$, la configuración recta excede el rango de material supuesto antes de alcanzar esa tensión. El resultado de Euler todavía resuelve el problema elástico ideal; las otras comprobaciones abordan diferentes suposiciones.
:::

## Energía y estimación de Rayleigh

::::teorema{#rayleigh titolo="El cociente de Rayleigh"}
Para una constante de fuerza de compresión conservativa a lo largo de la barra, se debe utilizar $\varphi$ como función de prueba que satisfaga las condiciones de límite cinemático homogéneas. Suponer que $\varphi'$ no es idénticamente cero y que la rigidez satisface $EI(x)>0$. El cociente
$$
P_{\mathrm R}=
\frac{\displaystyle\int_0^L EI(x)[\varphi''(x)]^2\,dx}
{\displaystyle\int_0^L [\varphi'(x)]^2\,dx}
$$
es un límite superior en la primera carga crítica. La igualdad se mantiene si $\varphi$ es la primera forma de modo de pandeo. La función de prueba debe satisfacer las restricciones de desplazamiento y rotación; las condiciones naturales de fuerza final se derivan del equilibrio.

:::dimostrazione
Para una forma desviada $v=\alpha\varphi$ de amplitud $\alpha$, la energía de deformación por flexión es $\dfrac{\alpha^2}{2}\int_0^L EI(x)(\varphi'')^2\,dx$. La contribución de la fuerza aplicada es $-\dfrac{\alpha^2 P}{2}\int_0^L(\varphi')^2\,dx$ porque, en segundo orden, la pérdida de longitud proyectada es $\dfrac12\int_0^L(v')^2\,dx$. Para amplitud distinta de cero, la suma se anula cuando $P$ es igual al cociente. Minimizar esta relación sobre todas las formas admisibles da la primera carga crítica. Por tanto, la evaluación de una forma de prueba da un valor mayor o igual al mínimo.
:::
::::

:::esempio{titolo="Rigideces distintas en las dos mitades"}
Para una columna con extremo de apoyo articulado con rigidez $EI_1$ en la primera mitad y $EI_2$ en la segunda, la forma de prueba $\varphi=\sin\!\left(\dfrac{\pi x}{L}\right)$ satisface las restricciones de extremo. Su segunda derivada es proporcional al seno, cuyo cuadrado tiene integrales iguales sobre las dos mitades. La primera derivada es proporcional al coseno, cuyo cuadrado tiene la integral $\dfrac L2$ sobre toda la barra. Se tiene
$$
P_{\mathrm R}=\frac{\pi^2}{L^2}\frac{EI_1+EI_2}{2}.
$$
La media aritmética se sigue de la forma elegida. Con la discontinuidad de rigidez alejada del entrehierro, las dos integrales numeradoras reciben generalmente pesos diferentes.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-C;C-B" vincoli="A,cerniera;B,carrello" forze="B,-1.2,0,P" etichette="1.4,0.35,EI_1;4.5,0.35,EI_2" quote="A,C,mitad de la longitud L;C,B,mitad de la longitud L" titolo="Miembro con rigidez a la flexión constante en cada mitad"}
:::

## Imperfecciones y amplificación de la flecha

:::teorema{#amplificazione-imperfezioni titolo="Imperfección inicial en el primer modo"}
Para una columna con extremos de espiga de rigidez constante, supongamos que la forma inicial libre de tensiones es $v_0(x)=e_0\sin\!\left(\dfrac{\pi x}{L}\right)$. El coeficiente $e_0$ es la amplitud de la imperfección geométrica. Para una carga concéntrica $P<P_{\mathrm{cr}}$, la flecha total con respecto a la línea que une los apoyos articulados tiene amplitud
$$
v_{\max}=\frac{e_0}{1-\dfrac{P}{P_{\mathrm{cr}}}}.
$$
La flecha adicional con respecto a la forma inicial es $v_{\max}-e_0$. El momento elástico depende del cambio de curvatura desde $v_0$, mientras que el brazo de palanca depende del desplazamiento total $v$. La ecuación es $EI(v-v_0)''+Pv=0$. Sustituyendo la forma sinusoidal se obtiene $(P_{\mathrm{cr}}-P)v_{\max}=P_{\mathrm{cr}}e_0$, que da la fórmula.
:::

:::esempio{titolo="Flecha total y flecha adicional"}
Si es $e_0=2\,\mathrm{mm}$ y $P=\dfrac34P_{\mathrm{cr}}$, el denominador es $\dfrac14$. La flecha total es $8\,\mathrm{mm}$ y el aumento por encima de su valor inicial es $6\,\mathrm{mm}$. La amplificación aumenta rápidamente a medida que se eleva $P$. Cerca de la carga crítica, el modelo lineal puede predecir desplazamientos fuera de su rango de desplazamiento pequeño. Tanto las imperfecciones iniciales como las cargas excéntricas pueden producir un brazo de palanca tan pronto como comienza la carga, pero su valor y distribución dependen de las condiciones especificadas.

::grafico{f="1/(1-x)" xmin=0 xmax=0.9 ymin=0 ymax=11 titolo="Relación entre la desviación total y la inicial en función de $\dfrac{P}{P_{\mathrm{cr}}}$"}
:::

:::osservazione{titolo="Excentricidad constante de la línea de carga"}
En un ejemplo distinto, comience con una barra recta y aplique una fuerza de compresión cuya línea de acción tenga una excentricidad $e$ constante con respecto a la línea que une los centroides extremos. Suponer que ambos apoyos evitan el desplazamiento transversal y que los pares de extremos inducidos por excentricidad se transmiten a la barra. Tomando el signo de $e$ por lo que se suma a $v$ da el momento $P(e+v)$. La ecuación se convierte en $EI v''+Pv=-Pe$. Usando la simetría e imponiendo $v(0)=v(L)=0$ da
$$
v(x)=e\left[\frac{\cos(k(x-\dfrac L2))}{\cos(\dfrac{kL}{2})}-1\right],
\qquad k=\sqrt{\frac{P}{EI}}.
$$
La flecha del intervalo medio es $e\left[\dfrac{1}{\cos(\dfrac{kL}{2})}-1\right]$. La primera carga de Euler reaparece como el valor al que el denominador tiende a cero. Aquí $e$ es el desplazamiento entre la fuerza y el eje al comienzo de la carga. Para una barra inicialmente imperfecta, $e_0$ es en cambio la amplitud de la forma descargada. Estas dos condiciones dan diferentes leyes de amplificación.
:::

:::esempio{titolo="Dos componentes de la imperfección inicial"}
Con dos extremos fijados y rigidez constante, la forma inicial puede contener tanto el primer como el segundo modo. Considérese una forma descargada con coeficientes $e_1=2\,\mathrm{mm}$ y $e_2=1\,\mathrm{mm}$. Dado que la ecuación de la curva elástica es lineal, las dos contribuciones se pueden superponer. Para el primer término sinusoidal, la segunda derivada reproduce la función multiplicada por $-\dfrac{\pi^2}{L^2}$. Para el segundo el factor es $-\dfrac{4\pi^2}{L^2}$. Cada componente tiene su propia amplificación:
$$
a_1=\frac{e_1}{1-\dfrac{P}{P_1}},\qquad
a_2=\frac{e_2}{1-\dfrac{P}{P_2}},\qquad P_2=4P_1.
$$
Con $P=\dfrac12P_1$, las amplitudes son $a_1=4\,\mathrm{mm}$ y $a_2=\dfrac87\,\mathrm{mm}$. En el medio del intervalo, el segundo modo se anula, dando un desplazamiento $4\,\mathrm{mm}$. En el punto de cuarto de intervalo, el segundo modo es igual a uno y el primero es igual a $\dfrac{\sqrt2}{2}$. El desplazamiento total es de $\left(2\sqrt2+\dfrac87\right)\,\mathrm{mm}$. Por tanto, una medición del centro del vano da directamente la primera amplitud en este caso, mientras que la identificación de la segunda requiere observar la forma lejos del centro también.
:::

:::osservazione{titolo="Contribución del primer modo"}
Para una carga positiva por debajo de $P_1$, la amplificación es mayor en el primer modo porque su denominador es más pequeño. Por tanto, un pequeño componente inicial del modo más bajo puede llegar a ser dominante a medida que aumenta la carga. En el caso ideal $e_1=0$, la ecuación lineal forzada solo en el segundo modo da $a_1=0$ tan larga como $P<P_1$. Sin embargo, la estabilidad bajo perturbaciones arbitrarias todavía está gobernada por la primera carga crítica. El modo presente en la geometría descargada y el modo que gobierna el inicio del pandeo describen diferentes aspectos del problema.
:::
