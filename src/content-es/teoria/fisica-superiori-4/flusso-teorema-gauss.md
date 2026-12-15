---
titolo: "Flujo eléctrico y teorema de Gauss"
sommario: "Cómo se orienta una superficie, cómo se suman los flujos y cuándo la simetría permite calcular el campo eléctrico."
---

## Superficie orientada y componente normal

:::definizione{#superficie-orientata titolo="Área orientada"}
Una superficie plana de área $A$ tiene dos posibles vectores unitarios normales, ambos perpendiculares al plano y de sentidos opuestos. Una vez elegido el vector unitario $\hat n$, el vector área es $\vec A=A\hat n$. Al cambiar la orientación se sustituye $\vec A$ por $-\vec A$.

Una superficie cerrada delimita un volumen, por lo que en cada punto se elige la normal dirigida **hacia el exterior**. En dos caras opuestas de un cubo, los vectores unitarios normales son opuestos. En una esfera centrada en el origen, el vector unitario normal en un punto coincide con el vector unitario radial $\hat r$ que va del centro al punto. En una superficie curva, la normal se refiere al plano tangente en el punto considerado.
:::

:::esempio{titolo="Componente normal en una cara"}
Un campo $\vec E$ forma un ángulo $\theta$ con $\hat n$. Su componente con signo a lo largo de la normal es $E_n=\vec E\cdot\hat n=E\cos\theta$, donde $E$ es el módulo. Si el campo atraviesa la cara hacia el exterior, $E_n>0$. Si la atraviesa en sentido opuesto a $\hat n$, $E_n<0$. Para un campo paralelo a la cara se cumple $E_n=0$.

::grafico{assi=0 uguale=1 linee="-2.1,0 2.6,0" vettori="0,0,0,2,n;0,0,2.08,1.2,E" etichette="0.47,0.79,60°;0.76,-0.35,plano" xmin=-2.7 xmax=3 ymin=-0.75 ymax=2.25 titolo="Sección de la superficie plana. El campo forma un ángulo de $60^\circ$ con la normal y de $30^\circ$ con el plano."}

:::

## Flujo eléctrico a través de una superficie

:::definizione{#flusso titolo="Flujo del campo eléctrico"}
Si $\vec E$ es uniforme en una superficie plana, el **flujo** es el producto de la componente normal por el área,
$$
\Phi_E=\vec E\cdot\vec A=EA\cos\theta.
$$
La unidad es $\mathrm{N\,m^2/C}$. Al invertir la normal, el ángulo pasa a ser $180^\circ-\theta$ y el coseno cambia de signo, por lo que el flujo pasa a ser $-\Phi_E$. El campo en el espacio sigue siendo el mismo.
:::

:::esempio{titolo="Ángulo dado con respecto al plano"}
Un campo de módulo $200\,\mathrm{N/C}$ forma un ángulo de $30^\circ$ con un plano de área $0{,}030\,\mathrm{m^2}$. Se elige la normal que apunta hacia el lado al que se dirige el campo. El ángulo con la normal es $60^\circ$. Como $\cos60^\circ=\dfrac12$, se tiene
$$
\Phi_E=200\cdot0{,}030\cdot\frac12\,\mathrm{N\,m^2/C}
=3\,\mathrm{N\,m^2/C}.
$$
Con la normal opuesta, el ángulo es $120^\circ$ y el flujo es $-3\,\mathrm{N\,m^2/C}$.
:::

:::osservazione
En una superficie curva o cuando el campo varía, se toman elementos de área lo bastante pequeños para poder considerar que el campo y la normal son constantes en cada uno. Un elemento orientado de área $\Delta A$ contribuye con $\vec E\cdot\hat n\,\Delta A$. Al sumar las contribuciones con su signo y pasar al límite, se obtiene $\Phi_E=\int_S\vec E\cdot\hat n\,\mathrm{d}A$.
:::

## Teorema de Gauss

:::teorema{#gauss titolo="Flujo total y carga encerrada"}
Para toda superficie cerrada orientada con las normales hacia fuera, el flujo eléctrico total es
$$
\Phi_{E,\mathrm{cerrada}}=\frac{Q_{\mathrm{int}}}{\varepsilon_0},
\qquad
\varepsilon_0=8{,}85\cdot10^{-12}\,\mathrm{C^2/(N\,m^2)}.
$$
$Q_{\mathrm{int}}$ es la **suma algebraica** de las cargas encerradas. Para evitar que haya cargas exactamente en la frontera se elige una superficie gaussiana ligeramente desplazada. Una carga externa modifica el campo local, mientras que su contribución al flujo neto es nula.
:::

:::esempio{titolo="Carga neta con signo"}
Una superficie cerrada encierra las cargas $+4\,\mathrm{nC}$ y $-6\,\mathrm{nC}$. Su suma es $-2\,\mathrm{nC}$. Como $1\,\mathrm{nC}=10^{-9}\,\mathrm{C}$, el flujo total vale
$$
\Phi_{E,\mathrm{cerrada}}=
\frac{-2\cdot10^{-9}}{8{,}85\cdot10^{-12}}\,\mathrm{N\,m^2/C}
\simeq -226\,\mathrm{N\,m^2/C}.
$$
El flujo negativo indica que las contribuciones entrantes predominan en la suma sobre toda la superficie. El campo puede salir por algunas zonas.
:::

:::attenzione
Un cubo en un campo uniforme puede tener **flujo neto nulo con campo no nulo**. Supongamos que el campo de módulo $E$ es paralelo a una arista. Sale por una cara de área $A$ y entra por la opuesta, con contribuciones $+EA$ y $-EA$. Es tangente a las cuatro caras restantes. La suma es cero, de acuerdo con la ausencia de carga neta en el interior.

::grafico{assi=0 uguale=1 linee="-1.6,-1.35 1.6,-1.35 1.6,1.35 -1.6,1.35 -1.6,-1.35" vettori="-2.65,0.57,2.65,0.57,E;-1.63,0,-2.45,0,n₁;1.63,0,2.45,0,n₂" etichette="-2.45,-0.85,−EA;1.88,-0.85,+EA" xmin=-3.2 xmax=3.2 ymin=-1.72 ymax=1.72 titolo="Sección del cubo. Las dos caras atravesadas por el campo tienen normales opuestas y flujos que se compensan."}

:::

:::richiamo{titolo="Campo de una carga puntual"}
Como **hipótesis** se toma una carga puntual $Q$ en reposo en el vacío, donde $r$ es la distancia al punto considerado.

La **tesis** es que el campo es radial y su componente radial con signo vale $E_r=\dfrac{Q}{4\pi\varepsilon_0r^2}$.
:::

::::teorema{#gauss-puntiforme titolo="Flujo de una carga puntual a través de una esfera"}
Una carga puntual $Q$ ocupa el centro de una esfera de radio $r$. El flujo del campo eléctrico a través de la esfera, con las normales dirigidas hacia fuera, vale
$$
\Phi_E=\frac{Q}{\varepsilon_0}
$$
para cualquier valor de $r$. Es el caso particular del teorema de Gauss que se deduce directamente de la ley de Coulomb. El flujo es independiente del radio porque el campo disminuye como $\dfrac{1}{r^2}$ mientras que el área de la esfera crece como $r^2$.

:::dimostrazione
En cada punto de la esfera, el campo es radial y la normal saliente es $\hat r$, por lo que $\vec E\cdot\hat n=E_r$. Según la ley de Coulomb, $E_r$ depende únicamente de $r$, por lo que tiene el mismo valor en todos los puntos de la esfera. El flujo es el producto de $E_r$ por el área $4\pi r^2$,
$$
\begin{aligned}
\Phi_E&=E_r\cdot4\pi r^2\\[6pt]
&=\frac{Q}{4\pi\varepsilon_0r^2}\cdot4\pi r^2\\[6pt]
&=\frac{Q}{\varepsilon_0}.
\end{aligned}
$$
El radio se simplifica, por lo que el resultado es válido para cualquier esfera centrada en la carga. Si $Q<0$, el campo es entrante, $E_r<0$, y el flujo es negativo.
:::
::::

:::esempio{titolo="El mismo flujo a través de esferas distintas"}
Una carga $Q=+2\,\mathrm{nC}$ está en el centro de dos esferas de radios $0{,}10\,\mathrm{m}$ y $0{,}50\,\mathrm{m}$. En la primera, el campo vale $1{,}80\cdot10^{3}\,\mathrm{N/C}$ y el área es $0{,}126\,\mathrm{m^2}$. En la segunda, el campo vale $71{,}9\,\mathrm{N/C}$ y el área es $3{,}14\,\mathrm{m^2}$. En ambos casos, el producto es $226\,\mathrm{N\,m^2/C}$, es decir, $\dfrac{Q}{\varepsilon_0}$.

::grafico{assi=0 uguale=1 unicolore=1 curve="1.6*cos(t),1.6*sin(t),0,6.28318530718" punti="0,0,pieno,Q" vettori="1.60,0.00,2.50,0.00;1.13,1.13,1.77,1.77;0.00,1.60,0.00,2.50;-1.13,1.13,-1.77,1.77;-1.60,0.00,-2.50,0.00;-1.13,-1.13,-1.77,-1.77;-0.00,-1.60,-0.00,-2.50;1.13,-1.13,1.77,-1.77" xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Carga $+Q$ en el centro de una esfera gaussiana. En cada punto de la superficie, el campo es paralelo a la normal saliente."}

:::

:::attenzione
El valor $\dfrac{Q}{\varepsilon_0}$ se refiere al flujo a través de una superficie *cerrada* y no se aplica a una superficie abierta. Si la carga $+2\,\mathrm{nC}$ está en el centro de una esfera, un casquete hemisférico ocupa la mitad del área. El campo tiene el mismo módulo y forma el mismo ángulo con la normal en todos los puntos, por lo que el casquete recibe la mitad del flujo, es decir, $113\,\mathrm{N\,m^2/C}$ y no $226\,\mathrm{N\,m^2/C}$.
:::

## Simetría esférica

::::teorema{#sfera titolo="Campo de una distribución con simetría esférica"}
Para una distribución de carga con simetría esférica, el campo es radial. La componente radial con signo $E_r=\vec E\cdot\hat r$ tiene el mismo valor en todos los puntos situados a la misma distancia $r>0$ del centro. Una superficie gaussiana esférica con ese centro da
$$
E_r=\frac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}.
$$
Fuera de la distribución se tiene $Q_{\mathrm{int}}(r)=Q$, la carga total. Por tanto, el campo exterior coincide con el de una carga puntual $Q$ situada en el centro. El campo es saliente para $E_r>0$ y entrante para $E_r<0$. El módulo vale $E=|E_r|$.

:::dimostrazione
La simetría de rotación alrededor de la dirección radial excluye las componentes tangenciales. Además, una rotación alrededor del centro puede llevar cualquier punto de la superficie a cualquier otro. Por tanto, la componente radial tiene el mismo valor en toda la esfera. Como la normal saliente es $\hat r$, el flujo total es $E_r$ por el área $4\pi r^2$. El teorema de Gauss da $4\pi r^2E_r=\dfrac{Q_{\mathrm{int}}(r)}{\varepsilon_0}$.
:::
::::

:::esempio{titolo="Campo exterior orientado hacia el centro"}
Una distribución esférica de carga total $-1\,\mathrm{nC}$ está contenida por completo dentro de un radio de $0{,}10\,\mathrm{m}$. A una distancia $r=0{,}20\,\mathrm{m}$ queda encerrada toda la carga. Se obtiene
$$
E_r=\frac{-10^{-9}}{4\pi\cdot8{,}85\cdot10^{-12}\cdot(0{,}20)^2}\,\mathrm{N/C}
\simeq-225\,\mathrm{N/C}.
$$
El signo indica que el campo apunta hacia el centro. Al duplicar la distancia, la esfera gaussiana sigue encerrando la misma carga. El área se cuadruplica, por lo que el módulo del campo se reduce a la cuarta parte y el flujo total permanece invariable.
:::

:::teorema{#sfera-uniforme titolo="Campo interior de una esfera aislante cargada"}
Sea $R$ el radio de una esfera aislante con carga total $Q$ distribuida con densidad volumétrica uniforme. La esfera interior de radio $r<R$ encierra una fracción de carga igual a la fracción de volumen,
$$
Q_{\mathrm{int}}(r)
=Q\frac{\frac43\pi r^3}{\frac43\pi R^3}
=Q\left(\frac{r}{R}\right)^3.
$$
Al introducirla en la fórmula de Gauss se obtiene $E_r=\dfrac{Qr}{4\pi\varepsilon_0R^3}$. En el centro, el campo es nulo por simetría y el módulo aumenta linealmente hasta $r=R$. El valor interior tiende al exterior para $r\to R$ porque en el modelo la densidad es volumétrica y no hay una carga superficial independiente en la superficie.

::grafico{f="x<=1?x:1/(x^2)" xmin=0 xmax=3 ymin=0 ymax=1.25 punti="1,1,pieno;0.5,0.5,pieno;2,0.25,pieno" nomi="r/R,E/Eₛ" legenda="\dfrac{E}{E_s}" titolo="Módulo normalizado para la esfera aislante, donde $E_s$ es el módulo en la superficie. En $r=\dfrac R2$ se tiene $E=\dfrac{E_s}2$ y en $r=2R$ se tiene $E=\dfrac{E_s}4$."}

:::

:::attenzione
Dentro de una esfera aislante cargada no se aplica la fórmula del campo exterior con la carga total. Para $R=0{,}10\,\mathrm{m}$ y $Q=1{,}5\,\mathrm{nC}$, a una distancia $r=0{,}040\,\mathrm{m}$, la fórmula $\dfrac{Q}{4\pi\varepsilon_0r^2}$ daría $8{,}43\cdot10^{3}\,\mathrm{N/C}$. La esfera gaussiana de ese radio solo encierra la fracción $\left(\dfrac{r}{R}\right)^3=0{,}064$ de la carga, por lo que el campo vale $540\,\mathrm{N/C}$, unas $16$ veces menos.
:::

:::richiamo{titolo="Campo de una distribución con simetría esférica"}
Se toma como **hipótesis** que la distribución de carga tiene simetría esférica y que $Q_{\mathrm{int}}(r)$ es la carga encerrada en la esfera de radio $r$.

La **tesis** es $E_r=\dfrac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}$.
:::

::::teorema{#guscio titolo="Campo de una corteza esférica"}
Una corteza esférica delgada de radio $R$ tiene una carga $Q$ con densidad superficial uniforme $\sigma_q=\dfrac{Q}{4\pi R^2}$. El campo es nulo en el interior y, en el exterior, coincide con el de una carga puntual $Q$ situada en el centro,
$$
E_r=
\begin{cases}
0 & \text{si } r<R,\\[6pt]
\dfrac{Q}{4\pi\varepsilon_0r^2} & \text{si } r>R.
\end{cases}
$$
Se aplica a los cuerpos huecos con carga en la superficie y a las esferas conductoras.

:::dimostrazione
La distribución tiene simetría esférica, por lo que se cumple $E_r=\dfrac{Q_{\mathrm{int}}(r)}{4\pi\varepsilon_0r^2}$. Toda la carga se encuentra en la corteza. Una esfera gaussiana con $r<R$ está dentro de la corteza y no encierra carga, por lo que $Q_{\mathrm{int}}=0$ y $E_r=0$. Una esfera gaussiana con $r>R$ contiene toda la corteza, por lo que $Q_{\mathrm{int}}=Q$ y se obtiene la fórmula del campo de una carga puntual.
:::
::::

:::esempio{titolo="Corteza cargada"}
Una corteza de radio $R=0{,}10\,\mathrm{m}$ tiene una carga $Q=+4\,\mathrm{nC}$. La densidad superficial es $\sigma_q=\dfrac{Q}{4\pi R^2}=3{,}18\cdot10^{-8}\,\mathrm{C/m^2}$. Dentro de la corteza, el campo es nulo. Justo fuera vale $3{,}60\cdot10^{3}\,\mathrm{N/C}$ y a $r=0{,}20\,\mathrm{m}$ vale $899\,\mathrm{N/C}$, la cuarta parte del valor anterior.

::grafico{f="x<1?0:1/(x^2)" xmin=0 xmax=3 ymin=0 ymax=1.25 punti="1,1,pieno;1,0,vuoto;2,0.25,pieno" nomi="r/R,E/Eₛ" legenda="\dfrac{E}{E_s}" titolo="Módulo normalizado del campo de una corteza, donde $E_s$ es el valor justo fuera de ella. Dentro de la corteza, $E=0$."}

:::

:::osservazione
En la corteza, el módulo del campo pasa de cero a $\dfrac{Q}{4\pi\varepsilon_0R^2}=\dfrac{\sigma_q}{\varepsilon_0}$, que en el ejemplo vale $3{,}60\cdot10^{3}\,\mathrm{N/C}$. El salto es igual al cociente entre la densidad superficial y $\varepsilon_0$, el mismo valor que el campo justo fuera de un conductor.
:::

## Simetría cilíndrica e hilo infinito

::::teorema{#filo titolo="Campo de un hilo rectilíneo infinito"}
Un hilo infinito con densidad lineal uniforme $\lambda_q$ tiene una carga $\lambda_q L$ en un tramo de longitud $L$. El campo a una distancia $r$ del eje es radial en el plano perpendicular al hilo y su componente saliente es
$$
E_r=\frac{\lambda_q}{2\pi\varepsilon_0r}.
$$
El campo apunta hacia el hilo si $\lambda_q<0$. El modelo describe el tramo central de un hilo finito cuando el punto de observación está mucho más cerca del eje que de los extremos del hilo.

:::dimostrazione
Las traslaciones a lo largo del hilo y las rotaciones alrededor del eje hacen que todos los puntos de la superficie lateral de un cilindro coaxial sean equivalentes. La reflexión en el plano perpendicular al hilo que pasa por el punto excluye la componente axial. La reflexión en el plano que contiene el hilo y el punto excluye la componente tangencial alrededor del eje. El campo resulta normal a la superficie lateral y tangente a las bases. Por tanto,
$$
\begin{aligned}
\Phi_{\mathrm{bases}} &=0,\\[6pt]
\Phi_{\mathrm{lateral}}&=E_r\,2\pi rL
=\frac{\lambda_qL}{\varepsilon_0}.
\end{aligned}
$$
El factor $L$ se simplifica. El campo depende de la distancia radial, mientras que la longitud del cilindro se elige para realizar el cálculo.
:::
::::

:::esempio{titolo="Contribuciones de la superficie lateral y las bases"}
Para un hilo con $\lambda_q=1\,\mathrm{nC/m}$ y $r=0{,}10\,\mathrm{m}$ se obtiene $E\simeq180\,\mathrm{N/C}$. Al duplicar $r$, para un mismo valor de $L$, la carga encerrada sigue siendo la misma y el área lateral se duplica. El campo se reduce a la mitad, hasta unos $90\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 linee="-2.4,-1.12 2.4,-1.12 2.4,1.12 -2.4,1.12 -2.4,-1.12" segmenti="-3.12,0,3.12,0;0,-1.12,0,0;-2.4,-1.46,2.4,-1.46" vettori="-1.5,1.13,-1.5,1.71,E;1.2,-1.13,1.2,-1.72,E;0.85,0.24,0.85,0.84,E" etichette="-0.32,-0.59,r;-0.04,-1.6,L;2.58,-0.13,hilo" xmin=-3.5 xmax=3.75 ymin=-1.95 ymax=1.95 titolo="Sección a lo largo del eje del cilindro gaussiano. El campo atraviesa la superficie lateral y permanece tangente a las bases de la izquierda y la derecha."}

:::

:::esempio{titolo="Flujo constante al variar el radio"}
Un hilo con $\lambda_q=2{,}0\,\mathrm{nC/m}$ atraviesa dos cilindros coaxiales de longitud $0{,}50\,\mathrm{m}$ y radios $0{,}20\,\mathrm{m}$ y $0{,}40\,\mathrm{m}$. Cada uno encierra $1{,}0\,\mathrm{nC}$, por lo que el flujo es el mismo,
$$
\Phi_E=\frac{10^{-9}}{8{,}85\cdot10^{-12}}\,\mathrm{N\,m^2/C}\simeq113\,\mathrm{N\,m^2/C}.
$$
Las áreas laterales son $0{,}628\,\mathrm{m^2}$ y $1{,}26\,\mathrm{m^2}$, por lo que el campo vale $180\,\mathrm{N/C}$ en el primero y $90\,\mathrm{N/C}$ en el segundo.
:::

:::osservazione
El campo del hilo decrece como $\dfrac{1}{r}$. El de una carga puntual o de una distribución esférica decrece como $\dfrac{1}{r^2}$. Si los dos módulos coinciden a $r=r_0$, a $r=2r_0$ el hilo da la mitad del valor inicial y la esfera, la cuarta parte.

::grafico{f="1/x;1/(x^2)" xmin=0.2 xmax=3 ymin=0 ymax=3 punti="1,1,pieno;2,0.5,pieno;2,0.25,pieno" nomi="r/r₀,E/E₀" legenda="\dfrac{1}{r};\dfrac{1}{r^2}" titolo="Módulos normalizados con respecto al valor $E_0$ que tienen a $r=r_0$. La curva que decrece más lentamente es la del hilo, $\dfrac{1}{r}$."}

:::

## Plano cargado y dos placas

::::teorema{#piano titolo="Campo de un plano infinito con carga uniforme"}
Para un plano infinito de densidad superficial uniforme $\sigma_q$, el campo es perpendicular al plano y tiene el mismo módulo a ambos lados. El módulo es
$$
E=\frac{|\sigma_q|}{2\varepsilon_0}.
$$
Con $\sigma_q>0$, los campos apuntan alejándose del plano. Con $\sigma_q<0$, apuntan hacia el plano. En este modelo, el módulo es independiente de la distancia al plano.

:::dimostrazione
Una superficie gaussiana en forma de cilindro corto atraviesa el plano. Las bases iguales tienen área $A$ y son paralelas al plano. El campo es tangente a la superficie lateral, por lo que el flujo a través de ella es nulo. Con carga positiva, los flujos a través de ambas bases son salientes y su suma es $2EA$. La carga encerrada es $\sigma_qA$, por lo que $2EA=\dfrac{\sigma_q A}{\varepsilon_0}$. Para una carga negativa, ambos flujos son entrantes y el cálculo del módulo usa $|\sigma_q|$.
:::
::::

:::esempio{titolo="Superficie en forma de cilindro corto"}
El plano tiene $\sigma_q=8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$. La fórmula da $E=500\,\mathrm{N/C}$ a cada lado. Con bases de área $0{,}10\,\mathrm{m^2}$, el flujo saliente por cada base es $50\,\mathrm{N\,m^2/C}$ y el flujo a través de la superficie cerrada es $100\,\mathrm{N\,m^2/C}$.

::grafico{assi=0 uguale=1 linee="-2.55,0 2.55,0;-1.15,-0.65 1.15,-0.65 1.15,0.65 -1.15,0.65 -1.15,-0.65" vettori="-0.42,0.68,-0.42,1.48,E;0.42,-0.68,0.42,-1.48,E" etichette="-1.99,0.18,+σ;0.34,0.78,A;-0.5,-0.82,A" xmin=-2.85 xmax=2.85 ymin=-1.65 ymax=1.65 titolo="El plano cargado corta el cilindro gaussiano. Ambas bases aportan la misma contribución saliente."}

:::

:::teorema{#due-piani titolo="Campo entre placas de cargas opuestas"}
Dos planos paralelos infinitos de densidades $+\sigma_q$ y $-\sigma_q$ con $\sigma_q>0$ producen por superposición un campo nulo en el exterior y un campo uniforme en el interior. En el espacio entre los planos, cada contribución apunta desde el plano positivo hacia el negativo y tiene módulo $\dfrac{\sigma_q}{2\varepsilon_0}$. Por tanto,
$$
E_{\mathrm{int}}=\frac{\sigma_q}{\varepsilon_0}.
$$
En las regiones exteriores, los dos módulos son iguales y los sentidos opuestos. Para placas finitas, el resultado es una buena aproximación en la región central cuando la distancia entre las placas es mucho menor que sus dimensiones transversales.
:::

:::esempio{titolo="Campo a lo largo de la perpendicular a las placas"}
Dos placas de densidades $+8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$ y $-8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$ distan $2\,\mathrm{cm}$ entre sí. Entre las placas, cada plano contribuye con $500\,\mathrm{N/C}$ en el mismo sentido, por lo que $E_{\mathrm{int}}=\dfrac{\sigma_q}{\varepsilon_0}=1000\,\mathrm{N/C}$. En el exterior, las dos contribuciones de $500\,\mathrm{N/C}$ tienen sentidos opuestos y el campo es nulo.

::grafico{f="abs(x)<=1?1000:0" xmin=-3 xmax=3 ymin=0 ymax=1500 punti="0,1000,pieno" segmenti="-1,0,-1,1400;1,0,1,1400" etichette="-1.0,1450,+σ;1.0,1450,−σ" nomi="x,E" legenda="E" titolo="Módulo del campo en $\mathrm{N/C}$ a lo largo del eje $x$ (en $\mathrm{cm}$) perpendicular a las placas, situadas en $x=-1\,\mathrm{cm}$ ($+\sigma_q$) y en $x=1\,\mathrm{cm}$ ($-\sigma_q$)."}

:::

:::attenzione
Si las dos placas tienen la misma densidad $+\sigma_q$, la superposición da el resultado opuesto. Entre los planos, los dos campos tienen sentidos opuestos y se anulan, mientras que fuera tienen el mismo sentido y se suman. Con $\sigma_q=8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$, el campo entre los planos es nulo y fuera vale $1000\,\mathrm{N/C}$ a ambos lados.
:::

## Conductores en equilibrio electrostático

:::teorema{#conduttore titolo="Campo en el metal y justo fuera de él"}
En el material de un conductor en equilibrio electrostático, el campo es nulo. Un campo interno ejercería una fuerza sobre las cargas libres y las pondría en movimiento. Por tanto, una superficie gaussiana situada por completo dentro del metal tiene flujo nulo. Si hay un exceso de carga, se encuentra en las superficies.

El campo justo fuera del metal es normal a la superficie. Una componente tangencial haría que la carga se desplazase a lo largo del metal. Para una pequeña superficie gaussiana cilíndrica que atraviesa la frontera, el flujo a través de la base interior es nulo. En el límite de un cilindro de altura muy pequeña, la superficie lateral aporta una contribución despreciable. Si $\sigma_q$ es la densidad superficial local y $A$ el área de la base exterior, se tiene
$$
E_{n,\mathrm{est}}A=\frac{\sigma_q A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_{n,\mathrm{est}}=\frac{\sigma_q}{\varepsilon_0}.
$$
Para una esfera conductora aislada y cargada, el módulo pasa de cero justo dentro al valor $\dfrac{|Q|}{4\pi\varepsilon_0R^2}$ justo fuera. Aquí la carga está en la superficie y los límites a ambos lados son distintos.
:::

:::esempio{titolo="Carga inducida en la pared de una cavidad"}
Una cavidad cerrada dentro de un conductor contiene una carga puntual $+3\,\mathrm{nC}$. Una superficie cerrada trazada en el metal alrededor de la cavidad tiene flujo cero, dado que está situada donde $\vec E=0$. Por tanto, la carga puntual y la carga inducida en la pared interior deben sumar cero. La pared interior tiene una carga total $-3\,\mathrm{nC}$. Si el conductor era neutro, su superficie exterior tiene una carga total $+3\,\mathrm{nC}$.

En ausencia de cargas en la cavidad, toda la pared interior está al mismo potencial. Para la solución electrostática con esta condición de contorno, el potencial también es constante en la cavidad, por lo que el campo es nulo en ella.
:::

:::esempio{titolo="Campo justo fuera de un conductor"}
En un punto de su superficie, un conductor tiene una densidad $\sigma_q=8{,}85\cdot10^{-9}\,\mathrm{C/m^2}$. Justo fuera, el campo es perpendicular a la superficie y vale $\dfrac{\sigma_q}{\varepsilon_0}=1000\,\mathrm{N/C}$. Un plano aislante infinito con la misma densidad produce $\dfrac{\sigma_q}{2\varepsilon_0}=500\,\mathrm{N/C}$ a cada lado.
:::

:::osservazione
El valor doble con respecto al plano aislante se explica por superposición. La carga próxima al punto produce $\dfrac{\sigma_q}{2\varepsilon_0}$ hacia el exterior fuera del metal y $\dfrac{\sigma_q}{2\varepsilon_0}$ hacia el interior dentro de él. Todas las demás cargas producen $\dfrac{\sigma_q}{2\varepsilon_0}$ hacia el exterior tanto dentro como fuera. Dentro, las dos contribuciones se compensan y fuera se suman.
:::

:::esempio{titolo="Corteza conductora con una carga en la cavidad"}
Una corteza conductora neutra, con radio interior $0{,}10\,\mathrm{m}$ y radio exterior $0{,}15\,\mathrm{m}$, tiene una carga $+3\,\mathrm{nC}$ en el centro de la cavidad. La pared interior tiene una carga $-3\,\mathrm{nC}$ y la superficie exterior, $+3\,\mathrm{nC}$. Fuera de la corteza, la distribución tiene simetría esférica y una esfera gaussiana de radio $0{,}30\,\mathrm{m}$ encierra la carga neta $(+3-3+3)\,\mathrm{nC}=+3\,\mathrm{nC}$. El campo vale
$$
E=\frac{3\cdot10^{-9}}{4\pi\cdot8{,}85\cdot10^{-12}\cdot(0{,}30)^2}\,\mathrm{N/C}\simeq300\,\mathrm{N/C}.
$$
En el metal, entre $0{,}10\,\mathrm{m}$ y $0{,}15\,\mathrm{m}$, el campo es nulo.
:::

## Cuándo permite el flujo calcular el campo

:::osservazione{#uso-simmetria titolo="Elección de la superficie gaussiana"}
El teorema de Gauss es válido para todas las superficies cerradas. Para despejar el campo en la ecuación, la simetría de la distribución debe permitir determinar la componente normal en distintas partes de la superficie. En una esfera concéntrica, $E_r$ es constante. En un cilindro alrededor del hilo es constante en la superficie lateral y nula en las bases. En el cilindro corto que atraviesa un plano resulta constante en las bases y nula en la superficie lateral.

Si se desplaza una carga puntual desde el centro de una esfera gaussiana hasta otro punto interior, la carga encerrada sigue siendo la misma. El campo cerca de la carga se hace más intenso y las direcciones no son todas radiales con respecto al centro de la esfera. Dividir el flujo total por el área da la media de la componente normal, mientras que para conocer los valores en cada punto se necesita el campo de Coulomb.
:::

:::esempio{titolo="Flujo nulo y campo no nulo"}
Dos cargas $+2\,\mathrm{nC}$ y $-2\,\mathrm{nC}$ distan $0{,}10\,\mathrm{m}$ entre sí y ambas están encerradas en una esfera. La carga neta es nula, por lo que el flujo total es nulo. En el punto medio entre las cargas, el campo no es nulo. Cada carga se encuentra a una distancia $0{,}050\,\mathrm{m}$ y las dos contribuciones tienen el mismo sentido, desde la carga positiva hacia la negativa, por lo que
$$
E=2\cdot\frac{2\cdot10^{-9}}{4\pi\cdot8{,}85\cdot10^{-12}\cdot(0{,}050)^2}\,\mathrm{N/C}\simeq1{,}4\cdot10^{4}\,\mathrm{N/C}.
$$
El teorema de Gauss no permite obtener este campo porque la distribución carece de una simetría que haga constante la componente normal en una superficie.
:::
