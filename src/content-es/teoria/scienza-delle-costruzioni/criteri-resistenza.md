---
titolo: "Criterios de fallo para estados de tensión multiaxial"
sommario: "Comparación de los criterios de Tresca, von Mises, Rankine y Coulomb–Mohr y determinación del coeficiente de seguridad en trayectorias de carga proporcionales."
---

## Del tensor de tensiones a las tensiones principales

:::definizione{#tensioni-principali titolo="Tensiones principales y convenio de signos"}
El tensor simétrico $\boldsymbol{\sigma}$ describe el estado de tensión en un punto. Sus valores propios reales son las **tensiones principales**, ordenadas como $\sigma_1\geq\sigma_2\geq\sigma_3$. La tensión es positiva y la compresión negativa. El orden usa valores algebraicos, y, por tanto, cuando las tres tensiones son negativas la más compresiva es $\sigma_3$.

En una cara normal a una dirección principal, el vector de tracción es paralelo a la normal. El componente de cortante es por tanto cero en esa cara. Las direcciones principales describen el mismo estado de tensión con tres valores independientes de los ejes originales. Los criterios isotrópicos examinados aquí usan estos valores porque se supone que la respuesta limitante del material es la misma en todas las direcciones.

En la tensión plana, los únicos componentes que pueden ser distintos de cero son $\sigma_x$, $\sigma_y$ y $\tau_{xy}$. La dirección $z$ ya es principal, con tensión principal cero. El centro $m$ y el radio $R$ del círculo de Mohr en el plano dan las otras dos tensiones principales.
$$
m=\frac{\sigma_x+\sigma_y}{2},\qquad
R=\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}.
$$
Sus valores son $m+R$ y $m-R$. Para aplicar un criterio tridimensional, ordene estos dos valores junto con cero. Si ambos valores en el plano son positivos, cero es el más pequeño. Si ambos son negativos, cero es el más grande. Si tienen signos opuestos, no hay nada entre ellos.
:::

:::esempio{titolo="Un estado de tensión plana con tres tensiones principales distintas"}
Sean $\sigma_x=60\,\mathrm{MPa}$, $\sigma_y=20\,\mathrm{MPa}$ y $\tau_{xy}=15\,\mathrm{MPa}$. El centro es $40\,\mathrm{MPa}$ y el radio es $25\,\mathrm{MPa}$, porque $\sqrt{20^2+15^2}=25$. Las tensiones principales en el plano son $65\,\mathrm{MPa}$ y $15\,\mathrm{MPa}$. El triple ordenado es, por tanto, $(65,15,0)\,\mathrm{MPa}$. La diferencia de tensión principal más grande es $65\,\mathrm{MPa}$ e implica la dirección fuera del plano.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.85,0,σ_x;-1,0,-1.85,0,;0,1,0,1.6,σ_y;0,-1,0,-1.6,;1.16,-0.55,1.16,0.55,τ_xy;-1.16,0.55,-1.16,-0.55,;-0.55,1.16,0.55,1.16,;0.55,-1.16,-0.55,-1.16," titolo="Componentes normales y cortantes en tensión plana"}
:::

:::osservazione{titolo="Orientaciones de los planos principales"}
En el plano, la normal a una cara forma un ángulo $\theta$ con el eje $x$. Proyectar el vector de tracción sobre esa normal da
$$
\sigma_n=\sigma_x\cos^2\theta+2\tau_{xy}\sin\theta\cos\theta+\sigma_y\sin^2\theta.
$$
Usando las identidades de doble ángulo, el término variable se convierte en $\dfrac{\sigma_x-\sigma_y}{2}\cos(2\theta)+\tau_{xy}\sin(2\theta)$. Su máximo es la magnitud del vector con los componentes $\dfrac{\sigma_x-\sigma_y}{2}$ y $\tau_{xy}$. Esto da otra interpretación del radio $R$. En el ejemplo, la cara en la que $\sigma_n=65\,\mathrm{MPa}$ satisface $\cos(2\theta)=\dfrac{4}{5}$ y $\sin(2\theta)=\dfrac{3}{5}$. Su normal forma un ángulo de aproximadamente $18{,}4^\circ$ con el eje $x$. La segunda dirección principal en el plano es perpendicular a la primera, y, por tanto, la rotación a través de $90^\circ$ intercambia los dos valores principales.
:::

:::attenzione{titolo="Tensión plana y deformación plana"}
Bajo tensión de plano la tensión principal fuera del plano es cero. Si se restringe el desplazamiento a lo largo de $z$, puede aplicarse en su lugar un modelo de deformación plana. Para un material isotrópico linealmente elástico sin deformaciones impuestas, $\varepsilon_z=0$ implica $\sigma_z=\nu(\sigma_x+\sigma_y)$, donde $\nu$ es la coeficiente de Poisson. Si $\sigma_x=90\,\mathrm{MPa}$, $\sigma_y=30\,\mathrm{MPa}$ y $\nu=0{,}25$, entonces $\sigma_z=30\,\mathrm{MPa}$. En ausencia de cortante, el triple es por tanto, $(90,30,30)\,\mathrm{MPa}$. La tensión equivalente de von Mises es $60\,\mathrm{MPa}$. Sustituir cero arbitrariamente por la tercera tensión daría $30\sqrt7\,\mathrm{MPa}$. Antes de aplicar el criterio, identifique la cantidad que se anula en el modelo.
:::

:::esempio{titolo="Probeta de acero tras un ensayo de tracción"}
La reducción localizada en el diámetro en el sitio de la fractura se llama estrechamiento. Un ensayo de tracción distingue el inicio de la deformación plástica de la fractura final. Los criterios de Tresca y de von Mises toman el límite elástico como umbral. Se obtiene de la prueba antes de que comience la formación de cuello.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/strizione-provino.webp" alt="Probeta cilíndrica de acero con estricción localizada en la zona de rotura" width="1280" height="1004" loading="lazy" decoding="async"><figcaption>Probeta de acero tras un ensayo de tracción. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Proba_rozciagania_stal_probka_2.jpg">Andrzej Otrębski</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Los tres círculos de Mohr

:::definizione{#cerchi-mohr-tridimensionali titolo="Círculos asociados a pares de tensiones principales"}
En el plano de Mohr, representa la tensión normal $\sigma_n$ en el eje horizontal y la tensión tangencial $\tau$ en el eje vertical. Cada par de tensiones principales $\sigma_i,\sigma_j$ define un círculo del centro $c_{ij}=\dfrac{\sigma_i+\sigma_j}{2}$ y el radio $r_{ij}=\dfrac{|\sigma_i-\sigma_j|}{2}$. Sus intercepciones horizontales son los dos valores principales. Para un triple ordenado, el círculo para el par $(1,3)$ tiene el diámetro más grande porque $\sigma_1-\sigma_3$ incluye los otros dos intervalos.

El círculo para el par $(1,3)$ describe tensiones en caras cuyas normales se encuentran en el plano de las direcciones principales $1$ y $3$. En otros planos, el par $(\sigma_n,|\tau|)$ también puede ocupar puntos dentro de la región limitada por los tres círculos. El máximo tensión tangencial tridimensional es siempre el radio del círculo exterior. Se produce en una cara cuyo normal biseca el ángulo entre las dos direcciones principales extremas.
:::

:::esempio{titolo="Círculo exterior y tensión tangencial máxima"}
Para el triple $(90,30,-30)\,\mathrm{MPa}$, los tres diámetros son $60\,\mathrm{MPa}$, $60\,\mathrm{MPa}$ y $120\,\mathrm{MPa}$. El centro del círculo exterior está en $30\,\mathrm{MPa}$. Su punto más alto da $\sigma_n=30\,\mathrm{MPa}$ y $\tau=60\,\mathrm{MPa}$. Las dos tensiones actúan sobre la misma cara, cuya normal se encuentra $45^\circ$ entre las dos direcciones principales extremas.

::grafico{curve="30+60*cos(t),60*sin(t),0,6.2831853;60+30*cos(t),30*sin(t),0,6.2831853;30*cos(t),30*sin(t),0,6.2831853" xmin=-48 xmax=112 ymin=-72 ymax=72 uguale=1 nomi="σ,τ" legenda="(1,3);(1,2);(2,3)" punti="30,60,pieno,P" titolo="Tres círculos de Mohr para tensiones principales de 90, 30 y −30 MPa"}
:::

:::attenzione{titolo="Tensiones tangenciales máximas en el plano y en el espacio"}
La tensión tangencial máxima en caras con normales en el plano $xy$ puede diferir de la máxima en todas las caras. Para el triple $(65,15,0)\,\mathrm{MPa}$, los valores en el plano son $65\,\mathrm{MPa}$ y $15\,\mathrm{MPa}$. El círculo para este par en el plano tiene un radio $25\,\mathrm{MPa}$. El círculo exterior tiene intercepciones $65\,\mathrm{MPa}$ y $0$ y, por tanto, radio $32{,}5\,\mathrm{MPa}$. El segundo valor se alcanza con una normal en el plano de la primera dirección principal y la dirección $z$. Encontrar la tensión tangencial máxima tridimensional requiere por tanto incluir el esfuerzo principal fuera del plano.
:::

## El criterio de Tresca

::::teorema{#criterio-tresca titolo="Plastificación según Tresca"}
El **criterio de Tresca** supone que un material dúctil isotrópico comienza a ceder cuando la tensión tangencial máxima alcanza su valor en el límite de tensión uniaxial. Si $f_y$ es el límite elástico en ese ensayo, el límite de tensión tangencial es $\dfrac{f_y}{2}$. Definir la tensión equivalente como
$$
\sigma_{\mathrm{eq,T}}=2\tau_{\max}=\sigma_1-\sigma_3.
$$
El umbral del criterio es $\sigma_{\mathrm{eq,T}}=f_y$. La tasa de utilización es $\eta_T=\dfrac{\sigma_{\mathrm{eq,T}}}{f_y}$.

:::dimostrazione
En la base principal, la unidad normal a una cara tiene componentes $n_i$. El ajuste $w_i=n_i^2$ da $\sum_iw_i=1$. La tensión normal es $m_n=\sum_iw_i\sigma_i$ y la tracción de cortante al cuadrado es $\sum_iw_i\sigma_i^2-m_n^2$. Para cada $\sigma_i$ en el intervalo $[\sigma_3,\sigma_1]$, se sigue que $(\sigma_1-\sigma_i)(\sigma_i-\sigma_3)\geq0$. Multiplicar por $w_i$ y sumar da
$$
\sum_iw_i\sigma_i^2\leq(\sigma_1+\sigma_3)m_n-\sigma_1\sigma_3.
$$
Se tiene $\tau^2\leq(\sigma_1-m_n)(m_n-\sigma_3)$. El producto tiene un máximo de $\dfrac{(\sigma_1-\sigma_3)^2}{4}$ cuando $m_n=\dfrac{\sigma_1+\sigma_3}{2}$. La elección de $w_1=w_3=\dfrac{1}{2}$ y $w_2=0$ alcanza la igualdad. En el límite de tensión uniaxial el triple es $(f_y,0,0)$, y, por tanto, la tensión tangencial máxima es igual a $\dfrac{f_y}{2}$.
:::
::::

:::esempio{titolo="Cortante puro según Tresca"}
En el cortante pura de magnitud $t$, las tensiones principales son $t$, $0$ y $-t$. El círculo exterior está centrado en el origen y tiene un radio $t$. En consecuencia, $\sigma_{\mathrm{eq,T}}=2t$. Si es $f_y=240\,\mathrm{MPa}$, el umbral se alcanza en $t=120\,\mathrm{MPa}$. El cortante puro muestra por qué no se puede comparar directamente una tensión tangencial con el límite elástico de tracción uniaxial.

::grafico{curve="120*cos(t),120*sin(t),0,6.2831853" xmin=-140 xmax=140 ymin=-136 ymax=136 uguale=1 nomi="σ,τ" legenda="\tau_{\max}=120" punti="0,120,pieno,P" titolo="Círculo exterior en el umbral de rendimiento de Tresca en cizalladura pura"}
:::

:::esempio{titolo="Tres tensiones principales de compresión"}
Un triple ordenado puede consistir enteramente en valores negativos. Para $(-30,-50,-110)\,\mathrm{MPa}$, el valor más grande es $-30\,\mathrm{MPa}$ y el más pequeño es $-110\,\mathrm{MPa}$. Su diferencia es $80\,\mathrm{MPa}$, y, por tanto, la tensión equivalente de Tresca es $80\,\mathrm{MPa}$. Para un límite de $f_y=200\,\mathrm{MPa}$, la relación de utilización es $\dfrac{2}{5}$. Aunque la tensión media es compresiva, la diferencia entre los extremos produce cortante en planos inclinados. Ordenar los extremos por magnitud perderíal vínculo entre el diámetro del círculo y la diferencia de tensión algebraica.
:::

## El criterio de von Mises

::::teorema{#criterio-von-mises titolo="Plastificación según von Mises"}
El **criterio de von Mises** supone que la plastificación depende del tensor desviador de tensiones, que se obtiene al restar la tensión media de cada tensión principal. La tensión equivalente de von Mises es
$$
\sigma_{\mathrm{eq,V}}=
\sqrt{\frac{
(\sigma_1-\sigma_2)^2+
(\sigma_2-\sigma_3)^2+
(\sigma_3-\sigma_1)^2}{2}}.
$$
El umbral es $\sigma_{\mathrm{eq,V}}=f_y$. La tasa de utilización es $\eta_V=\dfrac{\sigma_{\mathrm{eq,V}}}{f_y}$.

:::dimostrazione
El $\bar\sigma=\dfrac{\sigma_1+\sigma_2+\sigma_3}{3}$ denota la tensión media. El desviador es $\boldsymbol{s}=\boldsymbol{\sigma}-\bar\sigma\boldsymbol I$, donde $\boldsymbol I$ es el tensor de identidad. El segundo invariante desviativo se define como $J_2=\dfrac{\operatorname{tr}(\boldsymbol{s}^2)}{2}$. En las coordenadas principales, la traza del desviador al cuadrado es la suma de los cuadrados de $\sigma_i-\bar\sigma$. En la tensión uniaxial de magnitud $f_y$, estas diferencias son $\dfrac{2f_y}{3}$, $-\dfrac{f_y}{3}$ y $-\dfrac{f_y}{3}$, y, por tanto, $J_2=\dfrac{f_y^2}{3}$. Así, $\sqrt{3J_2}$ es la tensión equivalente normalizada al ensayo uniaxial. Expandir las diferencias al cuadrado de la media da la fórmula en términos de diferencias de tensión principales.
:::
::::

:::esempio{titolo="Tracción y cortante en un mismo punto"}
Bajo tensión plana la fórmula puede escribirse directamente en los componentes de tensión originales.
$$
\sigma_{\mathrm{eq,V}}
=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau_{xy}^2}.
$$
Para obtener esta fórmula, sustituir la traza del tensor $\sigma_x+\sigma_y$ y la traza de su cuadrado $\sigma_x^2+\sigma_y^2+2\tau_{xy}^2$ en la forma invariante. Con $\sigma_x=80\,\mathrm{MPa}$, $\sigma_y=0$ y $\tau_{xy}=40\,\mathrm{MPa}$, la tensión equivalente es $\sigma_{\mathrm{eq,V}}=\sqrt{80^2+3\cdot40^2}\,\mathrm{MPa}=40\sqrt7\,\mathrm{MPa}$. El cortante contribuye incluso cuando la tensión normal a lo largo de $y$ es cero.

::struttura{poligoni="-1,-1 1,-1 1,1 -1,1" frecce="1,0,1.8,0,σ_x;-1,0,-1.8,0,;1.16,-0.55,1.16,0.55,τ_xy;-1.16,0.55,-1.16,-0.55,;-0.55,1.16,0.55,1.16,;0.55,-1.16,-0.55,-1.16," titolo="Tensión a lo largo de x combinada con cizallamiento positivo"}
:::

:::osservazione{titolo="Energía de distorsión elástica"}
Para un material isotrópico linealmente elástico, la deformación desviatoria es $\boldsymbol e=\dfrac{\boldsymbol s}{2G}$, donde $G$ es el módulo de elasticidad transversal. La energía de distorsión elástica por unidad de volumen es $\dfrac12\boldsymbol{s}:\boldsymbol e$. El símbolo $:$ indica la suma de los productos de los componentes correspondientes de los dos tensores. Dado que $\boldsymbol s$ es simétrico, $\boldsymbol s:\boldsymbol s=\operatorname{tr}(\boldsymbol s^2)$. La energía de distorsión es, por tanto, $\dfrac{J_2}{2G}$. Después de la calibración para la prueba uniaxial, el umbral de von Mises es equivalente a prescribir una energía de distorsión limitante. Un cambio en la tensión hidrostática cambia la contribución volumétrica pero deja la energía de distorsión sin cambios.
:::

## Tensión hidrostática y comparación de criterios de plastificación de materiales dúctiles

:::definizione{#parte-deviatorica titolo="Componentes hidrostática y desviadora"}
Una tensión que es igual en las tres direcciones principales es **hidrostático**. Agregar el mismo valor $h$ a cada tensión principal deja cada diferencia $\sigma_i-\sigma_j$ sin cambios. Por tanto, los radios del círculo de Mohr y las tensiones equivalentes de Tresca y von Mises no cambian. La tensión media y la tensión normal en los planos individuales cambian.

Por ejemplo, cambiar de $(90,30,-30)\,\mathrm{MPa}$ a $(120,60,0)\,\mathrm{MPa}$ suma $30\,\mathrm{MPa}$ en todas las direcciones. El centro del círculo exterior se mueve de $30\,\mathrm{MPa}$ a $60\,\mathrm{MPa}$, mientras que el radio permanece $60\,\mathrm{MPa}$. El diagrama muestra este desplazamiento horizontal. Ambos círculos alcanzan la misma altura máxima.

::grafico{curve="30+60*cos(t),60*sin(t),0,6.2831853;60+60*cos(t),60*sin(t),0,6.2831853" xmin=-42 xmax=130 ymin=-70 ymax=70 uguale=1 nomi="σ,τ" legenda="\mathrm{estado\ inicial};\mathrm{incremento\ hidrostático}" titolo="Ambos círculos cambian 30 MPa sin cambiar el radio"}
:::

::::teorema{#confronto-criteri titolo="Límites relativos a las tensiones equivalentes de Tresca y von Mises"}
Para cada triple ordenada de tensiones principales,
$$
\frac{\sqrt3}{2}\sigma_{\mathrm{eq,T}}
\leq\sigma_{\mathrm{eq,V}}
\leq\sigma_{\mathrm{eq,T}}.
$$
Para el mismo límite elástico uniaxial, por tanto, Tresca alcanza su umbral con un multiplicador de carga menor o igual que el de von Mises.

:::dimostrazione
Set $a=\sigma_1-\sigma_2$ y $b=\sigma_2-\sigma_3$. Ambos son no negativos. La sustitución da $\sigma_{\mathrm{eq,T}}=a+b$ y $\sigma_{\mathrm{eq,V}}^2=a^2+ab+b^2=(a+b)^2-ab$. Dado que $ab\geq0$, el límite superior sigue. $4ab\leq(a+b)^2$ porque $(a-b)^2\geq0$. Sustituyendo esta unión en el producto se obtiene la unión inferior. El límite superior se alcanza cuando coinciden dos tensiones principales. El límite inferior se alcanza cuando la tensión intermedia es el promedio de los otros dos.
:::
::::

:::osservazione{titolo="Envolventes de plastificación en tensión plana"}
Para las tensiones principales en el plano $\sigma_A$ y $\sigma_B$, se usan coordenadas adimensionales $x=\dfrac{\sigma_A}{f_y}$ y $y=\dfrac{\sigma_B}{f_y}$. El tercer tensión principal es cero. Tresca requiere $|x|\leq1$, $|y|\leq1$ y $|x-y|\leq1$ simultáneamente, y, por tanto, su dominio es hexagonal. El límite de von Mises es la elipse $x^2-xy+y^2=1$. En cortante pura $y=-x$. El umbral de Tresca es, por tanto, $|x|=\dfrac{1}{2}$, mientras que el umbral de von Mises es $|x|=\dfrac{1}{\sqrt3}$.

::grafico{curve="cos(t)+sin(t)/sqrt(3),cos(t)-sin(t)/sqrt(3),0,6.2831853" linee="-1,-1 0,-1 1,0 1,1 0,1 -1,0 -1,-1" xmin=-1.4 xmax=1.4 ymin=-1.4 ymax=1.4 uguale=1 legenda="\mathrm{von\ Mises}" titolo="Ejes normalizados, elipse de von Mises y hexágono de Tresca"}
:::

:::esempio{titolo="Comparación en cizallamiento puro"}
Consideremos un estado de cizallamiento puro con $t=130\,\mathrm{MPa}$ y $f_y=240\,\mathrm{MPa}$. Tresca da $2t=260\,\mathrm{MPa}$, y, por tanto, su relación de utilización excede uno. Von Mises da $\sqrt3\,t\simeq225{,}17\,\mathrm{MPa}$, con una proporción inferior a uno. La diferencia es consistente con la inecuación entre las tensiones equivalentes. Ambos criterios coinciden en la prueba uniaxial utilizada para calibrar $f_y$. En el cortante puro, la tensión principal intermedia es igual a la media de los extremos, y, por tanto, la relación $\dfrac{\sigma_{\mathrm{eq,V}}}{\sigma_{\mathrm{eq,T}}}$ alcanza su límite inferior $\dfrac{\sqrt3}{2}$. Por tanto, la elección del modelo puede afectar la evaluación de los estados intermedios cerca del rendimiento.
:::

## El criterio de Rankine

:::definizione{#criterio-rankine titolo="Criterio de la tensión normal máxima de Rankine"}
El **criterio Rankine** compara la tensión principal positiva más grande y la magnitud de la tensión principal más compresiva con dos resistencias uniaxiales distintas. Sea $f_t>0$ la resistencia a la tracción y $f_c>0$ la magnitud de la resistencia a la compresión. El esfuerzo de fallo por compresión firmado es, por tanto, $-f_c$. El ratio de utilización es
$$
\eta_R=\max\left(\frac{\sigma_1}{f_t},-\frac{\sigma_3}{f_c},0\right).
$$
El umbral es $\eta_R=1$. Si la relación está por debajo de uno, el estado se encuentra dentro del dominio del criterio. Esta comparación utiliza los valores principales. En presencia de cizallamiento, puede desarrollarse una tensión principal de tracción incluso si todos los componentes normales originales son compresivos.

Bajo tensión en plano el dominio requiere que ambas tensiones principales en el plano se encuentren en el intervalo $[-f_c,f_t]$. Por tanto, es un cuadrado en el plano de tensión principal, desplazado si los límites de tracción y compresión tienen magnitudes diferentes. El borde derecho representa la tensión del eje horizontal que alcanza su límite de tracción. El borde inferior representa la tensión del eje vertical que alcanza su límite de compresión.

::grafico{linee="-120,-120 40,-120 40,40 -120,40 -120,-120" punti="24,-48,pieno,E;-15,-72,pieno,F" xmin=-140 xmax=60 ymin=-140 ymax=60 uguale=1 nomi="a,b" titolo="Dominio de Rankine con a = σ_A y b = σ_B en MPa"}
:::

:::esempio{titolo="¿Qué extremo es determinante?"}
Para el triple $(24,0,-48)\,\mathrm{MPa}$ y los límites $f_t=40\,\mathrm{MPa}$ y $f_c=120\,\mathrm{MPa}$, la relación de tracción es $\dfrac{3}{5}$ y la relación de compresión es $\dfrac{2}{5}$. El primero es mayor, y, por tanto, la relación de utilización es $\dfrac{3}{5}$. La tensión de compresión es mayor en magnitud que la tensión de tracción, pero su límite de resistencia es tres veces mayor. Por tanto, el criterio compara las relaciones con el límite apropiado para cada signo.
:::

:::esempio{titolo="Tensiones normales de compresión y una tensión principal de tracción"}
$\sigma_x=\sigma_y=-10\,\mathrm{MPa}$ y $\tau_{xy}=35\,\mathrm{MPa}$. El centro del círculo de Mohr es $-10\,\mathrm{MPa}$ y su radio es $35\,\mathrm{MPa}$. El triple ordenado es, por tanto, $(25,0,-45)\,\mathrm{MPa}$. Con $f_t=30\,\mathrm{MPa}$ y $f_c=150\,\mathrm{MPa}$, la relación de tracción es $\dfrac{5}{6}$ y la relación de compresión es $\dfrac{3}{10}$. La relación de utilización de Rankine es $\dfrac{5}{6}$. La tensión principal de tracción producida por el cortante gobierna, aunque las dos tensiones normales en los ejes originales eran compresivas. Por tanto, una comprobación Rankine requiere diagonalizar el tensor o encontrar ambas intercepciones horizontales del círculo.
:::

## El criterio de Coulomb-Mohr

::::teorema{#criterio-coulomb-mohr titolo="Envolvente de Coulomb–Mohr para materiales frágiles"}
En la forma utilizada aquí, el **criterio de Coulomb–Mohr** combina las dos resistencias uniaxiales $f_t$ y $f_c$. Para un estado totalmente tensivo, la relación de utilización es $\dfrac{\sigma_1}{f_t}$. Para un estado totalmente compresivo es $-\dfrac{\sigma_3}{f_c}$. Para un estado mixto con $\sigma_1>0>\sigma_3$, es
$$
\eta_{CM}=\frac{\sigma_1}{f_t}-\frac{\sigma_3}{f_c}.
$$
El umbral es $\eta_{CM}=1$. Las fórmulas coinciden en que cualquiera de los dos extremos tensión principal es cero. En el régimen mixto, la relación es la suma de dos contribuciones positivas y, por tanto, es mayor o igual a la contribución mayor utilizada por Rankine.

:::dimostrazione
En el plano de Mohr, considere los círculos limitantes de las pruebas uniaxiales. Para la tensión, el centro y el radio son $\dfrac{f_t}{2}$. Para la compresión, el centro es $-\dfrac{f_c}{2}$ y el radio es $\dfrac{f_c}{2}$. Escribir la tangente común superior como $\tau=m\sigma+b$, con $b>0$, y establece $d=\sqrt{1+m^2}$. La distancia desde cada centro a la tangente es igual al radio de ese círculo. Así pues
$$
b+m\frac{f_t}{2}=d\frac{f_t}{2},\qquad
b-m\frac{f_c}{2}=d\frac{f_c}{2}.
$$
Estas condiciones dan $\dfrac{m}{d}=\dfrac{f_t-f_c}{f_t+f_c}$ y $\dfrac{b}{d}=\dfrac{f_tf_c}{f_t+f_c}$. Para un estado de tensión mixta, el círculo exterior tiene el centro $\dfrac{\sigma_1+\sigma_3}{2}$ y el radio $\dfrac{\sigma_1-\sigma_3}{2}$. Igualar el radio a la distancia de la tangente común y sustituir $\dfrac{m}{d}$ y $\dfrac{b}{d}$ da $\sigma_1 f_c-\sigma_3 f_t=f_tf_c$. La división por $f_tf_c$ da la relación limitante.
:::
::::

:::esempio{titolo="Tangente común y rama de tensiones mixtas"}
Con $f_t=40\,\mathrm{MPa}$ y $f_c=120\,\mathrm{MPa}$ la tangente superior es $\tau=\dfrac{60-\sigma_n}{\sqrt3}$ cuando ambas coordenadas se expresan en megapascales. El círculo de compresión está centrado en $-60\,\mathrm{MPa}$ y el círculo de tensión en $20\,\mathrm{MPa}$. La tangente los toca a distancias de sus centros iguales a sus respectivos radios, $60\,\mathrm{MPa}$ y $20\,\mathrm{MPa}$.

::grafico{f="(60-x)/sqrt(3)" curve="-60+60*cos(t),60*sin(t),0,6.2831853;20+20*cos(t),20*sin(t),0,6.2831853" xmin=-132 xmax=54 ymin=-66 ymax=88 uguale=1 nomi="σ,τ" legenda="\mathrm{tangente};\mathrm{compresión};\mathrm{tracción}" titolo="Círculos de tensión uniaxiales y su tangente común superior"}

Con $(24,0,-48)\,\mathrm{MPa}$, la relación de utilización es $\dfrac{3}{5}+\dfrac{2}{5}=1$. Rankine da $\dfrac{3}{5}$ para el mismo estado. La rama mixta de Coulomb-Mohr combina los dos extremos, mientras que la proporción más grande gobierna en Rankine. En el plano de tensión principal, el límite mixto es el segmento de $(0,-120)$ a $(40,0)$, o su reflejo sobre la bisectriz de ángulo si se intercambian las direcciones en el plano.

::grafico{linee="-120,-120 0,-120 40,0 40,40 0,40 -120,0 -120,-120" punti="24,-48,pieno,E" xmin=-140 xmax=60 ymin=-140 ymax=60 uguale=1 nomi="a,b" titolo="Dominio de Coulomb–Mohr con a = σ_A y b = σ_B en MPa"}
:::

:::osservazione{titolo="Cizalladura pura con límites de tracción y compresión desiguales"}
Las tensiones principales en el cortante puro son $(t,0,-t)$ con $t\geq0$. Coulomb-Mohr da $\eta_{CM}=t\left(\dfrac{1}{f_t}+\dfrac{1}{f_c}\right)$. Por tanto, la tensión tangencial limitante es $\dfrac{f_tf_c}{f_t+f_c}$. Con $f_t=40\,\mathrm{MPa}$ y $f_c=120\,\mathrm{MPa}$ es $30\,\mathrm{MPa}$. Rankine da $\min(f_t,f_c)=40\,\mathrm{MPa}$ porque compara los dos extremos por separado. Cuando está disponible, una prueba de cizallamiento proporciona una comprobación distinta de las pruebas uniaxiales. La rama mixta de Coulomb-Mohr es una idealización construida a partir de esos dos límites originales.
:::

## Factor de seguridad y limitaciones de la comparación

::::teorema{#fattore-sicurezza titolo="Multiplicador límite de carga en carga proporcional"}
Una trayectoria de carga es **proporcional** si todo el tensor $\boldsymbol{\sigma}_0$ de tensión actual se multiplica por un número $\lambda$ positivo. Sus direcciones principales permanecen iguales y las tensiones principales se convierten en $\lambda\sigma_i$. Si el criterio da la relación de utilización $\eta_0>0$ en el estado inicial, el multiplicador de carga en el límite es
$$
n=\frac{1}{\eta_0}.
$$
Un valor $n>1$ significa que alcanzar el límite requiere aumentar la carga. Un valor $n=1$ significa que el estado inicial está en el límite. Un valor $n<1$ significa que el umbral se alcanza reduciendo el multiplicador desde el estado dado.

:::dimostrazione
Para $\lambda>0$, las tensiones principales conservan su orden. Cada tensión también mantiene su signo, y, por tanto, la misma rama se aplica a lo largo de todo el camino. Las tensiones equivalentes de Tresca y von Mises y las relaciones de utilización de Rankine y Coulomb-Mohr son homogéneas de grado uno para multiplicadores positivos. $\eta(\lambda\boldsymbol{\sigma}_0)=\lambda\eta_0$. En el umbral la relación es uno, y, por tanto, $\lambda=\dfrac{1}{\eta_0}$.
:::
::::

:::esempio{titolo="Intersección de un rayo de carga con el límite"}
Para las tensiones principales en el plano de Tresca y normalizadas de $0{,}6$ y $-0{,}2$, la relación de utilización es $0{,}8$ porque los extremos positivo y negativo están separados $0{,}8$. El factor de seguridad es $1{,}25$. Al escalar las dos coordenadas se obtiene $(0{,}75,-0{,}25)$. Su diferencia es una, y, por tanto, el punto se encuentra en el límite.

::grafico{linee="-1,-1 0,-1 1,0 1,1 0,1 -1,0 -1,-1;0,0 1.1,-0.3666667" punti="0.6,-0.2,pieno,P;0.75,-0.25,pieno,L" xmin=-1.25 xmax=1.25 ymin=-1.25 ymax=1.25 uguale=1 titolo="P es el estado de tensión inicial y L es el estado limitante a lo largo de la trayectoria de carga"}
:::

:::attenzione{titolo="Cargas independientes y condiciones de aplicabilidad"}
Si parte de la carga permanece fija, el tensor sigue una trayectoria del molde $\boldsymbol{\sigma}_{\mathrm{fijo}}+\lambda\boldsymbol{\sigma}_{\mathrm{variable}}$. Las tensiones principales pueden cambiar de orden y sus direcciones pueden girar. En general, el recíproco de la relación de utilización inicial no da entonces el multiplicador limitante. Por ejemplo, bajo tensión uniaxial con una tensión fija de $60\,\mathrm{MPa}$ y una tensión variable de $40\,\mathrm{MPa}$, se alcanza un límite de $200\,\mathrm{MPa}$ en $60+40\lambda=200$, dando $\lambda=3{,}5$. Escalar ambas contribuciones de tensión daría $n=2$.

Tresca y von Mises describen el rendimiento inicial en materiales dúctiles bajo los supuestos de los modelos. Los criterios de Rankine y de Coulomb–Mohr describen límites idealizados para materiales frágiles. Estas fórmulas utilizan el estado tensional local y las fortalezas suministradas por el problema. La fatiga, la propagación de grietas, la inestabilidad de barras y las verificaciones de diseño requieren sus propios datos y modelos. Para cargas puramente hidrostáticas, en estos modelos, Tresca y von Mises dan una utilización cero y no un umbral finito a lo largo del rayo de carga.
:::

:::osservazione{titolo="Comparación de dos puntos en la misma sección transversal"}
Aplicar cada criterio punto por punto. En una sección bajo flexión y cizallamiento, una fibra extrema puede tener una alta tensión normal y cero cizallamiento, mientras que un punto interior puede tener una tensión normal más baja y un cizallamiento sustancial. Por ejemplo, una tensión normal de $80\,\mathrm{MPa}$ con cortante cero da una tensión equivalente de von Mises de $80\,\mathrm{MPa}$. La tensión normal cero y una tensión tangencial de $50\,\mathrm{MPa}$ dan $50\sqrt3\,\mathrm{MPa}$, aproximadamente $86{,}6\,\mathrm{MPa}$. Para el mismo material, el segundo estado está por tanto más cerca de ceder por el criterio de von Mises. Esta comparación mantiene unidos los componentes que actúan en cada punto.
:::
