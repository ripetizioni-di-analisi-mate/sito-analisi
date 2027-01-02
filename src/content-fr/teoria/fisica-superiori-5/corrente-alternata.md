---
titolo: "Courant alternatif et transformateurs"
sommario: "Comprendre comment un alternateur produit une force électromotrice sinusoïdale et interpréter les valeurs efficaces. Étudier les résistances, les bobines et les condensateurs en régime alternatif, puis l’impédance, le déphasage, la résonance et la puissance moyenne d’un circuit RLC série. Expliquer le fonctionnement d’un transformateur et les oscillations de charge dans un circuit LC."
---

## Alternateurs et force électromotrice sinusoïdale

:::richiamo{titolo="Flux magnétique à travers une spire"}
Soient $\vec{B}$ un champ magnétique uniforme et $S$ l’aire d’une spire plane dont le vecteur unitaire normal $\hat{n}$ forme un angle $\theta$ avec $\vec{B}$. Le flux de $\vec{B}$ à travers la spire vaut alors $\Phi_B = B S \cos\theta$.
:::

:::richiamo{titolo="Dérivée d’une fonction composée"}
Si $g$ est différentiable à $t$ et $f$ est différentiable à $g(t)$, alors $f\big( g(t) \big)$ est différentiable à $t$ et sa dérivée est $f'\big( g(t) \big) \cdot g'(t)$.
:::

:::richiamo{titolo="Loi de Faraday sur l’induction"}
Si le flux magnétique lié à un circuit est une fonction différente $\Phi_B(t)$, l’f.é.m. induit dans le circuit est $\mathcal{E}(t) = -\dfrac{d\Phi_B}{dt}$.
:::

::::teorema{#alternatore titolo="Force électromotrice d’un alternateur"}
Une bobine de tours planaires $N$, chacune de la zone $S$, tourne à une vitesse angulaire constante $\omega$ dans un champ magnétique uniforme $\vec{B}$. L’axe de rotation est perpendiculaire à $\vec{B}$, et à l’époque $t = 0$ la normale $\hat{n}$ aux points de rotation dans la même direction que $\vec{B}$. La f.é.m. induite dans la bobine est alors
$$
\mathcal{E}(t) = N B S \omega \sin(\omega t) .
$$
Un appareil de ce type est appelé un **alternateur**. Le f.é.m. change de signe deux fois par révolution et a une valeur de pointe de $\mathcal{E}_0 = N B S \omega$. Sa fréquence est égale à la fréquence de rotation de la bobine. Par exemple, une bobine avec des tours $50$, chacun de la zone $0.040\,\mathrm{m^2}$, qui fait des tours $50$ par seconde dans un champ de $0.25\,\mathrm{T}$ a $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$, donc
$$
\mathcal{E}_0 = 50 \cdot 0.25 \cdot 0.040 \cdot 314\,\mathrm{V} \approx 157\,\mathrm{V} .
$$

::grafico{assi=0 uguale=1 vettori="-3,1.7,3,1.7,B;-3,-1.7,3,-1.7;0,0,1.149,0.964,n̂" unicolore=1 linee="0.836,-0.996 -0.836,0.996" segmenti="0,0,1.7,0" curve="0.6*cos(t),0.6*sin(t),0,0.698" punti="0,0,pieno" etichette="0.72,0.22,θ;-0.6,-0.35,⊙" legenda=0 xmin=-3.2 xmax=3.4 ymin=-2.2 ymax=2.3 titolo="La bobine vue le long de son axe de rotation, perpendiculaire à la page ($\odot$). Le segment de ligne représente un virage vu en bordure, et son $\hat{n}$ normal fait un angle $\theta = \omega t$ avec $\vec{B}$"}

:::dimostrazione
La bobine subit un mouvement circulaire uniforme, de sorte qu’au moment $t$ son $\hat{n}$ normal a tourné à travers un angle $\theta = \omega t$ de la direction de $\vec{B}$.

Le champ est uniforme et chaque tour est plané, donc le flux à travers un tour est $B S \cos(\omega t)$. Le même flux passe par chacun des tours $N$, de sorte que le flux total de la bobine est
$$
\Phi_B(t) = N B S \cos(\omega t) .
$$
Par la règle de la chaîne, la dérivée de $\cos(\omega t)$ est $-\omega \sin(\omega t)$. L’application de **Loi de Faraday sur l’induction** donne donc
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} = -N B S \cdot \big( -\omega \sin(\omega t) \big) = N B S \omega \sin(\omega t) .
$$
:::
::::

:::osservazione{#flusso-e-fem titolo="Flux maximal et force électromotrice nulle"}
Le flux est plus grand lorsque le plan des tours est perpendiculaire à $\vec{B}$, c’est-à-dire à $\omega t = 0$. A ce moment, l’f.é.m. est zéro. L’amplitude de l’f.é.m. est plus grande lorsque le plan des tours est parallèle à $\vec{B}$, c’est-à-dire lorsque le flux est nul et change le plus rapidement.

::grafico{f="cos(0.314*x);sin(0.314*x)" xmin=0 xmax=42 ymin=-1.5 ymax=1.6 nomi="t," legenda="\dfrac{\Phi_B}{NBS};\dfrac{\mathcal{E}}{\mathcal{E}_0}" titolo="Lier le flux et le empf d’un alternateur $50\,\mathrm{Hz}$, chacun divisé par sa valeur maximale, avec $t$ en millisecondes. La période est $20\,\mathrm{ms}$, et la valeur de l’f.é.m. est zéro lorsque l’amplitude du flux est la plus élevée"}

Dans une centrale, une turbine conduit la bobine. Lorsque la bobine est connectée à un circuit, elle transporte du courant. Par la loi de Lenz, les forces magnétiques sur la bobine s’opposent à sa rotation. La turbine fonctionne donc à partir de l’énergie électrique.
:::

:::definizione{#grandezze-alternate titolo="Tension et courant alternatifs"}
Une tension alternative est **sinusoïdal** si elle a la forme
$$
v(t) = V_0 \sin(\omega t + \alpha) ,
$$
où $V_0 > 0$ est la valeur **amplitude**, ou la valeur maximale, $\omega$ est la **pulsation**, mesurée en $\mathrm{rad/s}$, et $\alpha$ est la phase initiale. La fréquence est $f = \dfrac{\omega}{2\pi}$ et la période est $T = \dfrac{1}{f}$. De même, un courant sinusoïdal alternatif a la forme $i(t) = I_0 \sin(\omega t + \beta)$. Le réseau électrique italien fonctionne à une fréquence de $f = 50\,\mathrm{Hz}$, donc sa période est $T = \dfrac{1}{50}\,\mathrm{s} = 20\,\mathrm{ms}$ et sa pulsation est $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$.
:::

## Valeurs efficaces

:::definizione{#valore-efficace titolo="Valeur efficace"}
La **Valeur racine-moyenne-carré (rms)** $I_{\text{eff}}$ d’un courant alternatif est la norme du courant continu qui dissipe la même puissance moyenne dans la même résistance.

Une résistance de résistance $R$ transportant un courant $i(t)$ dissipe une puissance instantanée $R\,i^2$ par le chauffage Joule. $R\,I_{\text{eff}}^2$ est donc la moyenne de $R\,i^2$ sur une période, et $I_{\text{eff}}$ est la racine carrée de la moyenne de $i^2$. La valeur rms $V_{\text{eff}}$ d’une tension alternée est définie de la même manière. En utilisant des valeurs de rms, nous pouvons calculer la puissance moyenne avec la même formule que pour le courant continu, $P = R\,I_{\text{eff}}^2$.
:::

:::richiamo{titolo="Valeur moyenne d’une fonction"}
Soit $f$ une fonction continue sur l’intervalle $[a, b]$. La valeur moyenne de $f$ sur $[a, b]$ est le nombre $\dfrac{1}{b - a} \displaystyle\int_a^b f(x)\,dx$.
:::

::::teorema{#efficace-sinusoidale titolo="Valeur efficace d’une grandeur sinusoïdale"}
Pour un courant $i(t) = I_0 \sin(\omega t)$ et une tension $v(t) = V_0 \sin(\omega t)$, les relations suivantes sont maintenues :
$$
I_{\text{eff}} = \frac{I_0}{\sqrt{2}} ,
\qquad
V_{\text{eff}} = \frac{V_0}{\sqrt{2}} .
$$
Les valeurs citées pour le réseau électrique et les appareils ménagers sont des valeurs rms, et les compteurs CA mesurent des valeurs rms. Une tension d’alimentation de $230\,\mathrm{V}$ a donc une amplitude de $V_0 = 230\sqrt{2}\,\mathrm{V} \approx 325\,\mathrm{V}$.

::grafico{f="2*sin(0.314*x);4*sin(0.314*x)^2" asintoti="y=2" xmin=0 xmax=42 ymin=-3 ymax=4.6 nomi="t," legenda="i(t);i^2(t)" titolo="Un courant avec amplitude $I_0 = 2\,\mathrm{A}$ et fréquence $50\,\mathrm{Hz}$, avec $t$ en millisecondes, et son carré. La moyenne de $i^2$ est de $2\,\mathrm{A^2}$, la moitié du maximum de $4\,\mathrm{A^2}$, donc $I_{\text{eff}} = \sqrt{2}\,\mathrm{A}$"}

:::dimostrazione
Nous calculons la moyenne de $\sin^2(\omega t)$ sur une période $T$, avec $\omega T = 2\pi$. L’identité double-angle $\cos(2x) = 1 - 2\sin^2 x$ donne $\sin^2(\omega t) = \dfrac{1 - \cos(2\omega t)}{2}$, donc
$$
\begin{aligned}
\frac{1}{T} \int_0^T \sin^2(\omega t)\,dt
&= \frac{1}{T} \int_0^T \frac{1}{2}\,dt - \frac{1}{2T} \int_0^T \cos(2\omega t)\,dt \\[6pt]
&= \frac{1}{2} - \frac{1}{2T} \left[ \frac{\sin(2\omega t)}{2\omega} \right]_0^T \\[6pt]
&= \frac{1}{2} - \frac{1}{2T} \cdot \frac{\sin(4\pi) - \sin 0}{2\omega} = \frac{1}{2} .
\end{aligned}
$$
La puissance instantanée dissipée dans une résistance $R$ est de $R\,i^2 = R\,I_0^2 \sin^2(\omega t)$, donc sa moyenne sur une période est de $\dfrac{1}{2} R\,I_0^2$. Par la définition de la valeur rms, cette moyenne est égale à $R\,I_{\text{eff}}^2$, donc $I_{\text{eff}}^2 = \dfrac{I_0^2}{2}$ et $I_{\text{eff}} = \dfrac{I_0}{\sqrt{2}}$. Le calcul de la tension est le même, avec $V_0$ en lieu et place de $I_0$.
:::
::::

:::esempio{titolo="Une bouilloire connectée au réseau électrique"}
Une bouilloire $2000\,\mathrm{W}$ fonctionne à une tension de rms de $230\,\mathrm{V}$. La puissance moyenne est de $P = V_{\text{eff}}\,I_{\text{eff}}$, comme avec le courant continu, donc
$$
I_{\text{eff}} = \frac{P}{V_{\text{eff}}} = \frac{2000}{230}\,\mathrm{A} \approx 8.70\,\mathrm{A} ,
\qquad
R = \frac{V_{\text{eff}}^2}{P} = \frac{230^2}{2000}\,\Omega \approx 26.5\,\Omega .
$$
L’amplitude du courant est $I_0 = \sqrt{2}\,I_{\text{eff}} \approx 12.3\,\mathrm{A}$, ce qui signifie que le courant oscille entre $-12.3\,\mathrm{A}$ et $12.3\,\mathrm{A}$.
:::

## Circuits purement résistifs, inductifs et capacitifs

:::teorema{#circuito-resistivo titolo="Circuit purement résistif"}
Si la tension sur une résistance de résistance $R$ est $v(t) = V_0 \sin(\omega t)$, le courant est
$$
i(t) = \frac{V_0}{R} \sin(\omega t) .
$$
Le courant a une amplitude $I_0 = \dfrac{V_0}{R}$ et est **en phase** avec la tension : les deux quantités passent par zéro et atteignent leurs pics à la même heure. Ce résultat découle de la loi d’Ohm, qui tient à chaque instant. La division des amplitudes par $\sqrt{2}$ donne $V_{\text{eff}} = R\,I_{\text{eff}}$. Par exemple, une résistance $46\,\Omega$ connectée au réseau électrique transporte un courant rms de $I_{\text{eff}} = \dfrac{230}{46}\,\mathrm{A} = 5.0\,\mathrm{A}$ et dissipe une puissance moyenne de $P = 230 \cdot 5.0\,\mathrm{W} = 1.15\,\mathrm{kW}$.
:::

:::richiamo{titolo="Force électromotrice d’auto-induction"}
L’f.é.m. induit dans un inducteur d’inductance $L$ portant un courant $i(t)$ est $\mathcal{E} = -L\,\dfrac{di}{dt}$.
:::

:::teorema{#circuito-induttivo titolo="Circuit purement inductif"}
Une source de tension AC est connectée à un inducteur idéal avec inductance $L$ et une résistance négligeable. Si le courant est $i(t) = I_0 \sin(\omega t)$, la tension sur l’inducteur est
$$
v(t) = \omega L I_0 \cos(\omega t) = X_L I_0 \sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_L = \omega L .
$$
La tension **mène** le courant par $\dfrac{\pi}{2}$, ce qui signifie qu’il atteint son sommet un quart de période plus tôt. De même, le courant retarde la tension par $\dfrac{\pi}{2}$. La quantité $X_L$ est appelée **réaction inductive** et est mesurée en ohms parce que $1\,\mathrm{H} = 1\,\mathrm{V \cdot s/A}$. Les valeurs d’amplitudes et de rms sont reliées par $V_0 = X_L I_0$ et $V_{\text{eff}} = X_L I_{\text{eff}}$, comme dans la loi Ohm.

Le résultat est tiré de la règle de boucle Kirchhoff. La résistance au circuit est nulle, de sorte que la tension de la source et l’f.é.m. auto-induite ajoutent à zéro, donnant $v = L\,\dfrac{di}{dt}$. La différenciation de $i(t)$ donne la formule. Par exemple, un inducteur $0.30\,\mathrm{H}$ connecté au réseau électrique a $X_L = 314 \cdot 0.30\,\Omega \approx 94.2\,\Omega$ et transporte un courant rms de $I_{\text{eff}} = \dfrac{230}{94.2}\,\mathrm{A} \approx 2.44\,\mathrm{A}$.

::grafico{f="1.5*cos(x);sin(x)" segmenti="6.283,0,6.283,1.5;7.854,0,7.854,1" xmin=0 xmax=13 ymin=-2 ymax=2.2 nomi="ωt," legenda="v(t);i(t)" titolo="Circuit purement inductif. La tension atteint des pics à $\omega t = 2\pi$ et le courant un quart de période plus tard, à $\omega t = \dfrac{5\pi}{2}$. Le courant retarde la tension par $\dfrac{\pi}{2}$"}

:::

:::teorema{#circuito-capacitivo titolo="Circuit purement capacitif"}
Si la tension sur un condensateur de capacité $C$ est $v(t) = V_0 \sin(\omega t)$, le courant dans le circuit est
$$
i(t) = \omega C V_0 \cos(\omega t) = \frac{V_0}{X_C} \sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_C = \frac{1}{\omega C} .
$$
Le courant **mène** la tension par $\dfrac{\pi}{2}$. La quantité $X_C$ est appelée **réaction capacitive** et est mesurée en ohms. La relation résultante est $V_{\text{eff}} = X_C I_{\text{eff}}$.

Ce résultat découle de la relation entre la charge et la tension d’un condensateur. A chaque instant, la charge sur ses plaques est $q = C v = C V_0 \sin(\omega t)$, et le courant dans les fils est sa dérivée, $i = \dfrac{dq}{dt}$. Les charges ne traversent pas le diélectrique. Les courants sont présents dans les fils parce que les plaques chargent et déchargent deux fois par période. Par exemple, un condensateur $20\,\mu\mathrm{F}$ connecté au réseau électrique a $X_C = \dfrac{1}{314 \cdot 20 \cdot 10^{-6}}\,\Omega \approx 159\,\Omega$, et le courant rms est $I_{\text{eff}} = \dfrac{230}{159}\,\mathrm{A} \approx 1.45\,\mathrm{A}$.

::grafico{f="1.5*sin(x);cos(x)" segmenti="7.854,0,7.854,1.5;6.283,0,6.283,1" xmin=0 xmax=13 ymin=-2 ymax=2.2 nomi="ωt," legenda="v(t);i(t)" titolo="Circuit purement capacitif. Le courant atteint des pics à $\omega t = 2\pi$ et la tension un quart de période plus tard. Le courant mène la tension par $\dfrac{\pi}{2}$"}

:::

:::osservazione{#reattanze-frequenza titolo="Réactance et fréquence"}
La réaction inductive $X_L = 2\pi f L$ est proportionnelle à la fréquence, tandis que la réaction capacitive $X_C = \dfrac{1}{2\pi f C}$ est inversement proportionnelle à la fréquence. À $5\,\mathrm{kHz}$, cent fois la fréquence de la grille, l’inducteur $0.30\,\mathrm{H}$ a $X_L \approx 9.42\,\mathrm{k\Omega}$ et le condensateur $20\,\mu\mathrm{F}$ a $X_C \approx 1.59\,\Omega$. Dans la limite du courant continu, alors que $f$ approche $0$, la réactivité capacitive approche l’infini et le condensateur agit comme un circuit ouvert, tandis que la réactivité inductive approche $0$ et l’inducteur idéal se comporte comme un fil.
:::

## Phaseurs

:::definizione{#fasori titolo="Phaseur"}
Une quantité sinusoïdale $a(t) = A_0 \sin(\omega t + \alpha)$ peut être représentée par un vecteur appelé **phasor**, de longueur $A_0$, faisant un angle $\omega t + \alpha$ avec l’axe $x$. Le phasor tourne dans le sens antihoraire à la vitesse angulaire $\omega$, et son composant le long de l’axe $y$ est $A_0 \sin(\omega t + \alpha) = a(t)$, la valeur instantanée de la quantité.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" uguale=1 vettori="0,0,1.638,1.147,A₀" segmenti="1.638,1.147,0,1.147;0,0,1.9,0" punti="0,1.147,pieno" etichette="0.55,0.12,ωt + α;-0.75,1.25,a(t)" legenda=0 xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="Le phasor représentant $a(t) = A_0 \sin(\omega t + \alpha)$ tourne dans le sens antihoraire. Son composant le long de l’axe $y$ donne la valeur instantanée $a(t)$"}

On peut utiliser des phasors pour comparer et ajouter des quantités sinusoïdales de la même pulsation. Deux phaseurs avec le même $\omega$ tournent ensemble, de sorte que l’angle entre eux reste constant et égale la **différence de phase** entre les quantités. De plus, la composante $y$ d’une somme vectorielle équivaut à la somme des composantes, de sorte que le phasor représentant la somme de deux quantités est la somme vectorielle de leurs phasors. Par exemple, le phasor pour $5 \sin(\omega t) + 12 \sin\left( \omega t + \dfrac{\pi}{2} \right)$ est la somme de deux vecteurs perpendiculaires de longueurs $5$ et $12$, de sorte que le résultat est un sinusoïde d’amplitude $\sqrt{5^2 + 12^2} = 13$ et de phase initiale $\arctan \dfrac{12}{5} \approx 67^\circ$.
:::

:::osservazione{#fasori-componenti titolo="Tension et courants dans les trois circuits"}
Les phaseurs sont tirés au temps $t = 0$. Leurs longueurs représentent souvent des valeurs rms au lieu d’amplitudes parce que les deux échelles diffèrent par un facteur de $\sqrt{2}$ et que les angles restent les mêmes. Les résultats pour les circuits monocomposants donnent la position du palpeur de tension par rapport au palpeur de courant.

- Dans une résistance, les deux phaseurs pointent dans la même direction.
- Dans un inducteur, le phasor de tension est tourné dans le sens antihoraire par $90^\circ$ par rapport au phasor de courant.
- Dans un condensateur, le phasor de tension est tourné dans le sens horaire par $90^\circ$ par rapport au phasor de courant.
:::

## Circuit RLC série

:::teorema{#impedenza-rlc titolo="Impédance d’un circuit RLC série"}
Une source de tension AC fournit une résistance $R$, un inducteur $L$ et un condensateur $C$ connectés en série. En état d’équilibre, le courant est $i(t) = I_0 \sin(\omega t)$ et la tension de la source est $v(t) = V_0 \sin(\omega t + \varphi)$, où
$$
V_0 = Z\,I_0 ,
\qquad
Z = \sqrt{R^2 + (X_L - X_C)^2} ,
\qquad
\tan\varphi = \frac{X_L - X_C}{R} ,
$$
où $X_L = \omega L$, $X_C = \dfrac{1}{\omega C}$ et $\varphi$ se situent entre $-\dfrac{\pi}{2}$ et $\dfrac{\pi}{2}$. La quantité $Z$ est appelée **impédance** du circuit et est mesurée en ohms. Le même rapport est valable pour les valeurs rms, $V_{\text{eff}} = Z\,I_{\text{eff}}$. L’angle $\varphi$ est la **différence de phase** entre la tension et le courant. Le résultat est également valable pour un circuit $RL$ avec $X_C = 0$ et pour un circuit $RC$ avec $X_L = 0$.

Ce résultat peut être obtenu à l’aide de phasors. Les trois composants sont en série et portent donc le même courant. Tracer le vecteur de Fresnel du courant suivant l’axe $x$. Le phaseur de tension de résistance, de longueur $R\,I_0$, pointe dans la même direction. Les palpeurs de tension de l’inducteur et du condensateur, de longueurs $X_L I_0$ et $X_C I_0$, sont perpendiculaires au palpeur courant et pointent dans des directions opposées. La tension de source est la somme des trois tensions, de sorte que son phasor est l’hypoténuse d’un triangle droit avec les jambes $R\,I_0$ et $(X_L - X_C)\,I_0$. Par le théorème Pythagore, $V_0^2 = R^2 I_0^2 + (X_L - X_C)^2 I_0^2 = Z^2 I_0^2$, et la tangente de l’angle entre l’hypoténuse et l’axe $x$ est $\dfrac{X_L - X_C}{R}$.
:::

:::esempio{titolo="Un circuit RLC connecté au réseau électrique"}
Une résistance $60\,\Omega$, un inducteur $0.40\,\mathrm{H}$ et un condensateur $50\,\mu\mathrm{F}$ en série sont connectés au réseau électrique, avec $V_{\text{eff}} = 230\,\mathrm{V}$ et $f = 50\,\mathrm{Hz}$. Les réactions sont
$$
X_L = 314 \cdot 0.40\,\Omega \approx 126\,\Omega ,
\qquad
X_C = \frac{1}{314 \cdot 50 \cdot 10^{-6}}\,\Omega \approx 63.7\,\Omega ,
$$
donc $X_L - X_C \approx 62.0\,\Omega$ et
$$
Z = \sqrt{60^2 + 62.0^2}\,\Omega \approx 86.3\,\Omega ,
\qquad
I_{\text{eff}} = \frac{230}{86.3}\,\mathrm{A} \approx 2.67\,\mathrm{A} ,
\qquad
\varphi = \arctan \frac{62.0}{60} \approx 46^\circ .
$$
Les tensions de rms sur les composants sont $V_R = R\,I_{\text{eff}} \approx 160\,\mathrm{V}$, $V_L = X_L I_{\text{eff}} \approx 335\,\mathrm{V}$ et $V_C = X_C I_{\text{eff}} \approx 170\,\mathrm{V}$.

::grafico{assi=0 uguale=1 vettori="0,0,1.6,0,VR;0,0,0,3.35,VL;0,0,0,-1.7,VC;0,0,1.6,1.65,V" segmenti="1.6,0,1.6,1.65;0,1.65,1.6,1.65" etichette="0.42,0.18,φ" xmin=-1.6 xmax=3.6 ymin=-2.2 ymax=3.8 titolo="Les voltages Rms sont des centaines de volts. $V_R$ pointe dans la direction du courant, tandis que $V_L$ et $V_C$ sont perpendiculaires à lui et pointent dans des directions opposées. Le résultat $V$ fait un angle $\varphi \approx 46^\circ$ avec le courant"}

:::

:::attenzione{#tensioni-sfasate}
Les tensions rms entre les composants de la série ne s’ajoutent pas arithmétiquement parce qu’ils sont hors de phase. Dans l’exemple $V_R + V_L + V_C \approx 665\,\mathrm{V}$ précédent, alors que la source fournit $230\,\mathrm{V}$. La bonne relation est celle entre les phasors, $V_{\text{eff}} = \sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{160^2 + 165^2}\,\mathrm{V} \approx 230\,\mathrm{V}$. La tension sur l’inducteur, $335\,\mathrm{V}$, dépasse la tension de la source.
:::

:::osservazione{#carattere-circuito titolo="Circuits inductifs et capacitifs"}
Le signe de la différence de phase dépend de la réaction la plus importante.

- Si $X_L > X_C$, alors $\varphi > 0$ et le courant retardent la tension. Le circuit est **inductif**.
- Si $X_L < X_C$, alors $\varphi < 0$ et le courant mènent la tension. Le circuit est **Capacité**.
- Si $X_L = X_C$, alors $\varphi = 0$ et $Z = R$, le courant et la tension sont en phase, comme dans une résistance.

Le circuit de l’exemple, avec $X_L \approx 126\,\Omega$ et $X_C \approx 63.7\,\Omega$, est inductif.
:::

## Résonance

:::teorema{#risonanza titolo="Résonance dans un circuit RLC série"}
Dans un circuit de série $RLC$ alimenté à une tension et à une fréquence variables de rms fixes, le courant de rms est le plus grand lorsque $X_L = X_C$, c’est-à-dire à la fréquence et à la fréquence angulaires données par
$$
\omega_0 = \frac{1}{\sqrt{LC}} ,
\qquad
f_0 = \frac{1}{2\pi\sqrt{LC}} .
$$
Cette condition s’appelle **résonance**. À la résonance, $Z = R$, $\varphi = 0$ et $I_{\text{eff}} = \dfrac{V_{\text{eff}}}{R}$. Cela découle de la formule d’impédance. Le terme $R^2$ est indépendant de la fréquence et le terme $(X_L - X_C)^2$ est non négatif, donc $Z$ est le plus petit et le courant est le plus grand lorsque $X_L - X_C = 0$. L’égalité $\omega L = \dfrac{1}{\omega C}$ est équivalente à $\omega^2 = \dfrac{1}{LC}$.

La résonance peut être utilisée pour sélectionner une fréquence. Un récepteur radio sélectionne une station en variant la capacité d’un circuit jusqu’à ce que $f_0$ égale la fréquence de la station. Avec $L = 0.20\,\mathrm{mH}$, le réglage à une station à $900\,\mathrm{kHz}$ nécessite
$$
C = \frac{1}{4\pi^2 f_0^2 L} = \frac{1}{4\pi^2 \cdot \left( 9.0 \cdot 10^5 \right)^2 \cdot 2.0 \cdot 10^{-4}}\,\mathrm{F} \approx 1.6 \cdot 10^{-10}\,\mathrm{F} .
$$
:::

:::esempio{titolo="Courbe de résonance"}
Un circuit avec $L = 0.050\,\mathrm{H}$ et $C = 20\,\mu\mathrm{F}$ est fourni à $V_{\text{eff}} = 20\,\mathrm{V}$. La pulsation résonante est
$$
\omega_0 = \frac{1}{\sqrt{0.050 \cdot 20 \cdot 10^{-6}}}\,\mathrm{rad/s} = \frac{1}{\sqrt{1.0 \cdot 10^{-6}}}\,\mathrm{rad/s} = 1.0 \cdot 10^3\,\mathrm{rad/s} ,
$$
c’est-à-dire, $f_0 \approx 159\,\mathrm{Hz}$. Avec $R = 10\,\Omega$, le courant rms à la résonance est $\dfrac{20}{10}\,\mathrm{A} = 2.0\,\mathrm{A}$, et avec $R = 20\,\Omega$, il est $1.0\,\mathrm{A}$. Loin de la résonance, la réaction $|X_L - X_C|$ est beaucoup plus grande que $R$, de sorte que les deux courants sont presque égaux.

::grafico{f="20/sqrt(100+(50*x-50/x)^2)+0*sqrt(x);20/sqrt(400+(50*x-50/x)^2)+0*sqrt(x)" asintoti="x=1" xmin=0 xmax=3.2 ymin=-0.5 ymax=2.6 nomi="ω,I" legenda="R = 10\,\Omega;R = 20\,\Omega" titolo="Rms courant dans ampères en fonction de la pulsation, avec $\omega$ dans $10^3\,\mathrm{rad/s}$, pour $L = 0.050\,\mathrm{H}$, $C = 20\,\mu\mathrm{F}$ et $V_{\text{eff}} = 20\,\mathrm{V}$. Le courant est maximal pour $\omega_0 = 1.0 \cdot 10^3\,\mathrm{rad/s}$. Une résistance plus faible donne un pic plus haut et plus étroit"}

:::

:::osservazione{#tensioni-risonanza titolo="Tensions à travers l’inducteur et le condensateur à résonance"}
À la résonance, les tensions à travers l’inducteur et le condensateur ont la même valeur de rms $X_L I_{\text{eff}} = X_C I_{\text{eff}}$ et sont en phase opposée. Ils annulent donc à chaque instant, et toute la tension de la source apparaît sur la résistance. Les deux tensions peuvent être beaucoup plus grandes que la tension de la source. Dans le circuit utilisé pour la courbe de résonance, avec $R = 10\,\Omega$, nous avons $X_L = 1.0 \cdot 10^3 \cdot 0.050\,\Omega = 50\,\Omega$ et donc $V_L = V_C = 50 \cdot 2.0\,\mathrm{V} = 100\,\mathrm{V}$, cinq fois la tension de la source.
:::

## Puissance moyenne et facteur de puissance

:::teorema{#potenza-media titolo="Puissance moyenne dans un circuit alternatif"}
Un circuit avec tension rms $V_{\text{eff}}$, courant rms $I_{\text{eff}}$ et différence de phase $\varphi$ entre tension et courant absorbe une puissance moyenne de
$$
P = V_{\text{eff}}\, I_{\text{eff}} \cos\varphi .
$$
La formule suit en moyenne la puissance instantanée $v(t)\,i(t)$ sur une période, en utilisant la même procédure que pour la moyenne de $\sin^2(\omega t)$. Pour une résistance, $\varphi = 0$ et $P = V_{\text{eff}} I_{\text{eff}}$. Pour un inducteur ou condensateur idéal, $\varphi = \pm\dfrac{\pi}{2}$, donc $\cos\varphi = 0$ et $P = 0$, car l’énergie stockée pendant un quart de période revient à la source au cours du trimestre suivant. Par exemple, un moteur fonctionnant à $230\,\mathrm{V}$ avec courant rms $4.0\,\mathrm{A}$ et différence de phase $\varphi = 30^\circ$ dessine $P = 230 \cdot 4.0 \cdot \cos 30^\circ\,\mathrm{W} \approx 797\,\mathrm{W}$.
:::

:::definizione{#fattore-di-potenza titolo="Facteur de puissance"}
Le numéro $\cos\varphi$ est appelé le **facteur de puissance** du circuit et se situe entre $0$ et $1$. Dans un circuit de série $RLC$, le triangle de phasor donne $\cos\varphi = \dfrac{R}{Z}$, et depuis $V_{\text{eff}} = Z\,I_{\text{eff}}$, il suit que
$$
P = Z\,I_{\text{eff}} \cdot I_{\text{eff}} \cdot \frac{R}{Z} = R\,I_{\text{eff}}^2 .
$$
Ainsi, toute la puissance moyenne est dissipée dans la résistance. Pour le circuit $RLC$ connecté au réseau électrique, $\cos\varphi = \dfrac{60}{86.3} \approx 0.70$ et $P = 60 \cdot 2.67^2\,\mathrm{W} \approx 4.3 \cdot 10^2\,\mathrm{W}$.

Le facteur de puissance est également important pour les services publics d’électricité. Un dispositif qui tire la puissance $P$ à la tension $V_{\text{eff}}$ nécessite un courant $I_{\text{eff}} = \dfrac{P}{V_{\text{eff}} \cos\varphi}$, qui augmente à mesure que $\cos\varphi$ diminue. Un courant plus élevé dissipe plus d’énergie dans les droites de transmission, de sorte que les services publics demandent aux clients industriels de maintenir un facteur de puissance proche de $1$.
:::

## Transformateurs

:::teorema{#trasformatore titolo="Transformateur idéal"}
Un **transformateur** est constitué de deux bobines enroulées autour du même noyau de fer. Le **primaire**, avec les tours $N_1$, est connecté à la source, et le **secondaire**, avec les tours $N_2$, est connecté à la charge. Un transformateur est idéal si tout le flux magnétique traverse les deux bobines, la résistance de chaque bobine est négligeable, et aucune énergie n’est perdue dans le noyau. Dans un transformateur idéal, les tensions et courants rms satisfont
$$
\frac{V_2}{V_1} = \frac{N_2}{N_1} ,
\qquad
\frac{I_2}{I_1} = \frac{N_1}{N_2} .
$$
La première relation découle de la loi d’induction de Faraday. Le même flux $\Phi_B(t)$ passe par chaque tour des deux enroulements, de sorte que les empf induits sont $-N_1 \dfrac{d\Phi_B}{dt}$ et $-N_2 \dfrac{d\Phi_B}{dt}$, et leur rapport est $\dfrac{N_2}{N_1}$. La seconde relation découle de la conservation de l’énergie : la puissance $V_1 I_1$ fournie à la primaire équivaut à la puissance $V_2 I_2$ fournie à la charge.

::grafico{assi=0 uguale=1 poligoni="0,0 0.8,0 0.8,4 0,4;5.2,0 6,0 6,4 5.2,4;0.8,3.2 5.2,3.2 5.2,4 0.8,4;0.8,0 5.2,0 5.2,0.8 0.8,0.8" linee="-1.2,1 -0.3,1 1.1,1.33 -0.3,1.67 1.1,2 -0.3,2.33 1.1,2.67 -0.3,3 -1.2,3;7.2,1.4 6.3,1.4 4.9,1.7 6.3,2 4.9,2.3 6.3,2.6 7.2,2.6" punti="-1.2,1,vuoto;-1.2,3,vuoto;7.2,1.4,vuoto;7.2,2.6,vuoto" vettori="2.5,3.6,3.5,3.6,Φ" etichette="-1.9,1.9,V₁;7.4,1.9,V₂;0.1,4.4,N₁;5.3,4.4,N₂" legenda=0 xmin=-2.2 xmax=8 ymin=-0.4 ymax=4.9 titolo="Transformateur. La primaire avec les tours $N_1$ et la secondaire avec les tours $N_2$ sont enroulées autour du même noyau de fer, qui transporte le flux magnétique $\Phi_B$ d’une bobine à l’autre"}

Un transformateur avec $N_2 > N_1$ augmente la tension et réduit le courant. Avec $N_2 < N_1$, il descend la tension et augmente le courant. Par exemple, une alimentation qui convertit $230\,\mathrm{V}$ en $12\,\mathrm{V}$, avec $N_1 = 1150$, a $N_2 = 1150 \cdot \dfrac{12}{230} = 60$ tourne sur le secondaire. Si la charge tire $2.0\,\mathrm{A}$, le courant dans la primaire est $I_1 = 2.0 \cdot \dfrac{60}{1150}\,\mathrm{A} \approx 0.10\,\mathrm{A}$.
:::

:::attenzione
Un transformateur alimenté par une tension continue continue ne produit pas de tension secondaire en état d’équilibre. Le courant primaire est alors constant, de sorte que le flux dans le noyau est constant et n’induit aucune f.é.m. dans le secondaire. Une batterie $9\,\mathrm{V}$ connectée à la primaire d’un transformateur avec $N_2 = 10\,N_1$ donne une tension secondaire de zéro plutôt que $90\,\mathrm{V}$.
:::

:::osservazione{#trasporto-energia titolo="Transmission de puissance électrique à haute tension"}
Une centrale transmet la puissance $P$ le long d’une droite de résistance $R_\ell$ à la tension rms $V$ et au facteur de puissance $1$. La droite porte un courant $I = \dfrac{P}{V}$, et la puissance dissipée comme la chaleur dans les fils est
$$
P_{\text{perte}} = R_\ell\, I^2 = \frac{R_\ell\, P^2}{V^2} .
$$
Pour une puissance transmise donnée, la perte de puissance est inversement proportionnelle au carré de la tension. Avec $P = 2.0\,\mathrm{MW}$ et $R_\ell = 4.0\,\Omega$, l’émission à $20\,\mathrm{kV}$ donne un courant de $100\,\mathrm{A}$ et une perte de $40\,\mathrm{kW}$. À $200\,\mathrm{kV}$ le courant est $10\,\mathrm{A}$ et la perte est $400\,\mathrm{W}$. C’est pourquoi l’énergie électrique est transmise à haute tension. Les transformateurs augmentent la tension à la centrale et la baissent près des consommateurs. La capacité de faire cela est une des raisons pour lesquelles le réseau électrique utilise le courant alternatif.
:::

## Circuits LC et oscillations électriques

:::richiamo{titolo="Existence et théorème unique pour les équations de second ordre"}
Soit $a$, $b$ et $c$ soient des nombres réels avec $a \neq 0$, et que $y_0$ et $y_1$ soient des nombres réels. L’équation $a\,y'' + b\,y' + c\,y = 0$ a alors exactement une solution satisfaisant les conditions $y(0) = y_0$ et $y'(0) = y_1$.
:::

::::teorema{#circuito-lc titolo="Oscillations dans un circuit LC"}
À l’époque $t = 0$, un condensateur de capacité $C$ et de charge initiale $Q_0$ est connecté à un inducteur idéal d’inductance $L$ dans un circuit de résistance négligeable. Soit $q(t)$ la charge sur la plaque initialement positive et $i = \dfrac{dq}{dt}$ le courant. Alors
$$
q(t) = Q_0 \cos(\omega_0 t) ,
\qquad
i(t) = -\omega_0 Q_0 \sin(\omega_0 t) ,
\qquad
\omega_0 = \frac{1}{\sqrt{LC}} .
$$
La charge et le courant oscillent à la **pulsation naturelle** $\omega_0$, égale à la pulsation résonnante du circuit $RLC$, avec la période $T = 2\pi\sqrt{LC}$ et la fréquence $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. Le courant a une amplitude $I_0 = \omega_0 Q_0$ et diffère en phase de la charge d’un quart de période. Par exemple, avec $L = 0.25\,\mathrm{H}$ et $C = 4.0\,\mu\mathrm{F}$, nous avons $\omega_0 = \dfrac{1}{\sqrt{1.0 \cdot 10^{-6}}}\,\mathrm{rad/s} = 1.0 \cdot 10^3\,\mathrm{rad/s}$, $f_0 \approx 159\,\mathrm{Hz}$ et $T \approx 6.28\,\mathrm{ms}$. Si le condensateur a été chargé à $5.0\,\mathrm{V}$, alors $Q_0 = C V_0 = 20\,\mu\mathrm{C}$ et $I_0 = 1.0 \cdot 10^3 \cdot 20 \cdot 10^{-6}\,\mathrm{A} = 20\,\mathrm{mA}$.

::grafico{f="20*cos(x);-20*sin(x)" xmin=0 xmax=13 ymin=-24 ymax=30 nomi="t," legenda="q(t);i(t)" titolo="Chargez en $\mu\mathrm{C}$ et en courant en $\mathrm{mA}$ dans un circuit LC avec $\omega_0 = 1.0 \cdot 10^3\,\mathrm{rad/s}$ et $Q_0 = 20\,\mu\mathrm{C}$, avec $t$ en millisecondes. La norme du courant est plus grande lorsque le condensateur est déchargé"}

:::dimostrazione
Le circuit ne contient aucune source ou résistance, donc par Kirchhoff, la boucle règle la tension $\dfrac{q}{C}$ sur le condensateur et la tension $L\,\dfrac{di}{dt}$ sur l’inducteur ajoute à zéro. Comme $i = \dfrac{dq}{dt}$, nous avons $\dfrac{di}{dt} = q''(t)$, et la charge satisfait à l’équation différentielle
$$
L\,q''(t) + \frac{q(t)}{C} = 0 .
$$
La substitution montre que $q(t) = Q_0 \cos(\omega_0 t)$ est une solution. Ses dérivées sont $q'(t) = -\omega_0 Q_0 \sin(\omega_0 t)$ et $q''(t) = -\omega_0^2 Q_0 \cos(\omega_0 t)$, donc
$$
L\,q'' + \frac{q}{C} = \left( -L\,\omega_0^2 + \frac{1}{C} \right) Q_0 \cos(\omega_0 t) = \left( -\frac{L}{LC} + \frac{1}{C} \right) Q_0 \cos(\omega_0 t) = 0 .
$$
Au départ, le condensateur a charge $Q_0$ et le courant est nul, de sorte que les conditions initiales sont $q(0) = Q_0$ et $q'(0) = 0$. La fonction que nous avons trouvée satisfait les deux. Par l’existence et le théorème unique du chapitre sur les équations différentielles dans les mathématiques de cinquième année du secondaire, c’est la seule solution. Le courant est la dérivée $q'(t)$.
:::
::::

:::osservazione{#energia-lc titolo="Énergie dans un circuit LC"}
Dans un circuit LC, l’énergie se déplace en allers et retours entre le champ électrique du condensateur et le champ magnétique de l’inducteur, tandis que l’énergie totale reste constante. En effet, en utilisant les expressions dans le théorème et $L\,\omega_0^2 = \dfrac{1}{C}$,
$$
\frac{q^2}{2C} + \frac{1}{2} L i^2 = \frac{Q_0^2}{2C} \cos^2(\omega_0 t) + \frac{1}{2} L\,\omega_0^2 Q_0^2 \sin^2(\omega_0 t) = \frac{Q_0^2}{2C} \left( \cos^2(\omega_0 t) + \sin^2(\omega_0 t) \right) = \frac{Q_0^2}{2C} .
$$
Lorsque le condensateur est déchargé, toute l’énergie est dans l’inducteur, donc $\dfrac{1}{2} L I_0^2 = \dfrac{Q_0^2}{2C}$. Dans le circuit avec $L = 0.25\,\mathrm{H}$ et $C = 4.0\,\mu\mathrm{F}$, chargé à $5.0\,\mathrm{V}$, l’énergie est $\dfrac{1}{2} C V_0^2 = 50\,\mu\mathrm{J}$, et en effet $\dfrac{1}{2} \cdot 0.25 \cdot \left( 0.020 \right)^2\,\mathrm{J} = 50\,\mu\mathrm{J}$. Dans un véritable circuit, la résistance dans les fils dissipe l’énergie par le chauffage Joule, abaissant les oscillations.
:::

:::osservazione{#analogia-massa-molla titolo="Analogie avec une masse attachée à un ressort"}
L’équation $L\,q'' + \dfrac{q}{C} = 0$ a la même forme que l’équation $m\,x'' + k\,x = 0$ pour une masse $m$ fixée à un ressort de la raideur du ressort $k$, de sorte que les deux systèmes correspondent terme par terme.

| Masse sur un ressort | Circuit LC |
| --- | --- |
| position $x$ | Chargez $q$ |
| vitesse $v = x'$ | courant $i = q'$ |
| masse $m$ | Inductance $L$ |
| constante de ressort $k$ | réciproque de la capacité $\dfrac{1}{C}$ |
| énergie cinétique $\dfrac{1}{2} m v^2$ | énergie magnétique $\dfrac{1}{2} L i^2$ |
| énergie potentielle élastique $\dfrac{1}{2} k x^2$ | énergie électrique potentielle $\dfrac{q^2}{2C}$ |

Par exemple, la pulsation $\sqrt{\dfrac{k}{m}}$ du ressort correspond à $\sqrt{\dfrac{1}{LC}}$. L’inductance joue le rôle de masse parce qu’elle s’oppose aux changements de courant tout comme la masse s’oppose aux changements de vitesse.
:::
