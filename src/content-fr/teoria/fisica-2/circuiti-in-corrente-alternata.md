---
titolo: "Oscillations électriques et circuits en courant alternatif"
sommario: "Oscillations libres dans un circuit LC et amortissement dans un circuit RLC. Réponse des résistances, condensateurs et bobines en régime sinusoïdal. Calcul du courant et du déphasage à l’aide des phaseurs et de l’impédance, résonance, facteur de puissance et rôle du transformateur."
---

## Circuits LC et oscillations électriques

On suppose les circuits en régime quasi stationnaire. À chaque instant, l’intensité du courant est la même en tout point d’une branche. Cette hypothèse est valable lorsque le temps de propagation d’un signal électromagnétique dans le circuit est négligeable devant la période des grandeurs variables. On néglige la résistance des fils, sauf là où une résistance est explicitement indiquée.

:::richiamo{titolo="Condensateur et bobine"}
Un condensateur de capacité $C$ dont l’armature positive porte la charge $q$ présente à ses bornes la tension $\dfrac{q}{C}$ et emmagasine l’énergie $\dfrac{q^2}{2C}$. Dans une bobine d’inductance $L$ parcourue par le courant $i(t)$, la force électromotrice d’auto-induction vaut $-L\,\dfrac{di}{dt}$. La chute de potentiel dans le sens du courant vaut donc $L\,\dfrac{di}{dt}$. L’énergie emmagasinée est $\dfrac{1}{2} L i^2$. Voir les chapitres sur les conducteurs, les condensateurs et les diélectriques, ainsi que sur l’induction électromagnétique.
:::

:::richiamo{titolo="Équation du mouvement harmonique"}
L’équation différentielle linéaire du second ordre $\ddot{x} + \omega^2 x = 0$, avec $\omega > 0$, a pour solution générale $x(t) = A\cos(\omega t + \varphi)$, où $A$ et $\varphi$ sont des constantes déterminées par les conditions initiales. Voir le chapitre sur les équations différentielles en Analyse I et celui sur les oscillations et le mouvement harmonique en Physique I.
:::

::::teorema{#circuito-lc titolo="Oscillations dans un circuit LC"}
Considérer un condensateur de capacité $C$ avec charge initiale $Q_0$, connecté au temps $t = 0$ à un inducteur idéal d’inductance $L$, dans un circuit de résistance négligeable. Soit $q(t)$ soit la charge de la plaque initialement positive et que $i = \dfrac{dq}{dt}$ soit le courant, la direction positive étant celle qui porte la charge sur cette plaque. Alors
$$
q(t) = Q_0 \cos(\omega_0 t) , \qquad i(t) = -\omega_0 Q_0 \sin(\omega_0 t) , \qquad \omega_0 = \frac{1}{\sqrt{LC}} .
$$
La charge oscille en mouvement harmonique avec **pulsation naturelle** $\omega_0$, période $T = 2\pi\sqrt{LC}$ et fréquence $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$, et le courant a une amplitude $I_0 = \omega_0 Q_0$. Le circuit $LC$ est l’oscillateur électrique le plus simple et est utilisé pour générer des signaux de fréquence fixe. Avec $L = 10\,\mathrm{mH}$ et $C = 1{,}0\,\mu\mathrm{F}$, nous avons $\omega_0 = \dfrac{1}{\sqrt{10^{-2} \cdot 10^{-6}}}\,\mathrm{rad/s} = 1{,}0 \cdot 10^4\,\mathrm{rad/s}$ et $f_0 \approx 1{,}6\,\mathrm{kHz}$.

::grafico{assi=0 uguale=1 linee="-0.42,1.63 0.42,1.63;-0.42,1.37 0.42,1.37;0,1.63 0,3 4,3 4,2.1;4,0.9 4.05,0.91 4.09,0.93 4.12,0.96 4.14,1 4.15,1.05 4.14,1.1 4.12,1.14 4.09,1.17 4.05,1.19 4,1.2 4,1.2 4.05,1.21 4.09,1.23 4.12,1.26 4.14,1.3 4.15,1.35 4.14,1.4 4.12,1.44 4.09,1.47 4.05,1.49 4,1.5 4,1.5 4.05,1.51 4.09,1.53 4.12,1.56 4.14,1.6 4.15,1.65 4.14,1.7 4.12,1.74 4.09,1.77 4.05,1.79 4,1.8 4,1.8 4.05,1.81 4.09,1.83 4.12,1.86 4.14,1.9 4.15,1.95 4.14,2 4.12,2.04 4.09,2.07 4.05,2.09 4,2.1;4,0.9 4,0 0,0 0,1.37" vettori="2.4,3,1.6,3,i" etichette="-0.95,1.38,C;0.6,1.75,+q;0.6,1.0,−q;4.6,1.38,L" xmin=-1.4 xmax=5.4 ymin=-0.5 ymax=3.6 titolo="Circuit $LC$ : la direction positive de $i$ est celle dans laquelle le courant porte la charge sur la plaque avec la charge $q$, donc $i = \dfrac{dq}{dt}$"}

:::dimostrazione
Nous traversons la boucle dans la direction positive du courant. La chute potentielle à travers l’inducteur est $L\,\dfrac{di}{dt}$, et à travers le condensateur, de la plaque avec charge $q$ à l’autre, c’est $\dfrac{q}{C}$. Il n’y a pas de sources dans la boucle, donc par la **loi des mailles** la somme des deux gouttes est zéro ; avec $i = \dfrac{dq}{dt}$ nous obtenons
$$
L\,\frac{d^2 q}{dt^2} + \frac{q}{C} = 0
\quad\Longrightarrow\quad
\frac{d^2 q}{dt^2} + \omega_0^2\, q = 0 , \qquad \omega_0^2 = \frac{1}{LC} .
$$
C’est l’équation du mouvement harmonique, donc $q(t) = A\cos(\omega_0 t + \varphi)$. Au moment initial, la charge est $Q_0$ et le courant est zéro, car avant que le circuit ne soit fermé, aucun courant ne circule à travers l’inducteur et le courant dans un inducteur varie continuellement. Les conditions initiales forment le système
$$
\begin{cases}
A\cos\varphi = Q_0 \\[4pt]
-\omega_0 A \sin\varphi = 0
\end{cases}
$$
qui avec $A > 0$ donne $\varphi = 0$ et $A = Q_0$. La différenciation $q(t)$ nous obtient $i(t)$.
:::
::::

::::teorema{#energia-circuito-lc titolo="Conservation de l’énergie dans le circuit LC"}
Dans le circuit $LC$, la somme de l’énergie électrique du condensateur et de l’énergie magnétique de l’inducteur est constante :
$$
U = \frac{q^2}{2C} + \frac{1}{2} L i^2 = \frac{Q_0^2}{2C} .
$$
L’énergie passe du champ électrique du condensateur au champ magnétique de l’inducteur et du dos, deux fois par période. Lorsque le condensateur est déchargé, toute l’énergie est dans l’inducteur, et le courant est de norme maximale ; en équivalant aux deux expressions de l’énergie que nous obtenons $\dfrac{Q_0^2}{2C} = \dfrac{1}{2} L I_0^2$, c’est-à-dire $I_0 = \dfrac{Q_0}{\sqrt{LC}} = \omega_0 Q_0$. Dans le circuit avec $L = 10\,\mathrm{mH}$ et $C = 1{,}0\,\mu\mathrm{F}$, si le condensateur est chargé sur $10\,\mathrm{V}$, nous avons $Q_0 = 10\,\mu\mathrm{C}$, $U = 50\,\mu\mathrm{J}$ et $I_0 = 0{,}10\,\mathrm{A}$.

::grafico{f="cos(x);-sin(x)" xmin=-0.5 xmax=13 ymin=-1.5 ymax=1.6 nomi="t," legenda="q(t);i(t)" titolo="Charge $q(t) = Q_0 \cos(\omega_0 t)$ et courant $i(t) = -\omega_0 Q_0 \sin(\omega_0 t)$, mesurée en unités de $Q_0$ et de $\omega_0 Q_0$, avec le temps en unités de $\dfrac{1}{\omega_0}$ : le courant est de norme maximale lorsque le condensateur est déchargé"}

:::dimostrazione
La différenciation de $U$ par rapport au temps et l’utilisation de $i = \dfrac{dq}{dt}$ nous obtenons
$$
\frac{dU}{dt} = \frac{q}{C}\,\frac{dq}{dt} + L\,i\,\frac{di}{dt} = i \left( \frac{q}{C} + L\,\frac{di}{dt} \right) = 0 ,
$$
parce que l’expression $\dfrac{q}{C} + L\,\dfrac{di}{dt}$ est zéro par la règle de boucle. $U$ est donc constant et égal à la valeur initiale $\dfrac{Q_0^2}{2C}$, calculée lorsque le courant est nul.
:::
::::

:::osservazione{#analogia-meccanica titolo="Analogie avec l’oscillateur masse-ressort"}
L’équation $L\ddot{q} + \dfrac{q}{C} = 0$ a la même forme que l’équation $m\ddot{x} + kx = 0$ de l’oscillateur à ressort de masse, de sorte que chaque résultat sur l’un se translaté dans l’autre avec la correspondance suivante.

| Oscillateur à ressorts de masse | Circuit $LC$ |
|---|---|
| position $x$ | Chargez $q$ |
| vitesse $v = \dot{x}$ | courant $i = \dot{q}$ |
| masse $m$ | Inductance $L$ |
| constante de ressort $k$ | inverse de la capacité $\dfrac{1}{C}$ |
| énergie cinétique $\dfrac{1}{2} m v^2$ | énergie magnétique $\dfrac{1}{2} L i^2$ |
| énergie potentielle $\dfrac{1}{2} k x^2$ | énergie électrique $\dfrac{q^2}{2C}$ |
| coefficient d’amortissement $b$ | résistance $R$ |

Par exemple, la pulsation $\sqrt{\dfrac{k}{m}}$ de l’oscillateur devient $\sqrt{\dfrac{1}{LC}}$. L’inductance joue le rôle de l’inertie, car elle s’oppose aux changements du courant, car la masse s’oppose aux changements de vitesse. Voir le sujet Physique 1 sur les oscillations et le mouvement harmonique.
:::

## Circuit RLC série et oscillations amorties

:::richiamo{titolo="Équations linéaires du second ordre à coefficients constants"}
L’équation $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$, avec $\gamma > 0$ et $\omega_0 > 0$, a l’équation caractéristique $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$, avec les racines $\lambda = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$. Si $\gamma < \omega_0$ les racines sont des conjugués complexes, avec la partie réelle $-\gamma$ et la partie imaginaire $\pm\omega_s$, où $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$, et la solution générale est $A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$ ; si $\gamma > \omega_0$, c’est une combinaison de deux exponentiels réels ; si $\gamma = \omega_0$, c’est $(c_1 + c_2 t)\,e^{-\gamma t}$. Voir le sujet de l’analyse mathématique 1 sur les équations différentielles.
:::

::::teorema{#circuito-rlc-libero titolo="Oscillations amorties dans un circuit RLC"}
Considérer un condensateur de capacité $C$ avec charge initiale $Q_0$ qui se décharge par un inducteur d’inductance $L$ et une résistance de résistance $R$, connecté en série. La charge satisfait à l’équation
$$
L\,\frac{d^2 q}{dt^2} + R\,\frac{dq}{dt} + \frac{q}{C} = 0 ,
\qquad\text{c’est-à-dire}\qquad
\ddot{q} + 2\gamma\,\dot{q} + \omega_0^2\, q = 0 ,
\qquad
\gamma = \frac{R}{2L} , \quad \omega_0 = \frac{1}{\sqrt{LC}} .
$$
Le comportement dépend de la comparaison entre $R$ et **résistance critique** $R_c = 2\sqrt{\dfrac{L}{C}}$, qui correspond à $\gamma = \omega_0$.

- Si $R < R_c$ (en panne), la charge oscille avec une amplitude décroissante, $q(t) = A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$, avec une pulsation $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$ inférieure à $\omega_0$.
- Si $R = R_c$ (amortissement critique), la charge tend vers zéro sans oscillation ; parmi les régimes sans oscillations, c’est celle dans laquelle la charge disparaît le plus rapidement.
- Si $R > R_c$ (surdégradation), la charge tend vers zéro sans oscillation, plus lentement que dans le cas critique.

La résistance joue dans le circuit le rôle de friction visqueuse dans l’oscillateur mécanique. Avec $L = 10\,\mathrm{mH}$, $C = 1{,}0\,\mu\mathrm{F}$ et $R = 2{,}0\,\Omega$, nous avons $R_c = 200\,\Omega$, donc le circuit est sous-déteint, avec $\gamma = 100\,\mathrm{s^{-1}}$ et $\omega_s \approx \omega_0 = 1{,}0 \cdot 10^4\,\mathrm{rad/s}$.

::grafico{f="exp(-0.12*x)*cos(2*x)" curve="t-21*floor(t/21),(1-2*floor(t/21))*exp(-0.12*(t-21*floor(t/21))),0,41.9" xmin=-0.5 xmax=20 ymin=-1.3 ymax=1.4 nomi="t,q" legenda="q(t);\pm Q_0 e^{-\gamma t}" titolo="Décharge d’un circuit $RLC$ sous-dégradé : la charge oscille avec la pulsation $\omega_s$ et son amplitude diminue sous la forme de $Q_0 e^{-\gamma t}$, avec $\gamma = \dfrac{R}{2L}$"}

:::dimostrazione
Nous traversons la boucle dans la direction positive du courant, avec $i = \dfrac{dq}{dt}$. La chute potentielle à travers la résistance est $Ri$ selon la loi d’Ohm, et les gouttes à travers le condensateur et l’inducteur sont celles du circuit $LC$. Par la règle de boucle, la somme des trois gouttes est zéro, donc $L\ddot{q} + R\dot{q} + \dfrac{q}{C} = 0$ et en divisant par $L$ nous obtenons la deuxième forme. L’équation caractéristique $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$ est discriminante $4\left( \gamma^2 - \omega_0^2 \right)$. Si $\gamma < \omega_0$ les racines sont des conjugués complexes avec la partie réelle $-\gamma$, la charge est donc une oscillation de la pulsation $\omega_s$ multipliée par $e^{-\gamma t}$. Si $\gamma \geq \omega_0$ les racines sont réelles et négatives, puisque $\sqrt{\gamma^2 - \omega_0^2} < \gamma$, les solutions sont donc des combinaisons d’exponentielles décroissantes, éventuellement multipliées par $t$, qui ne oscillent pas. Enfin, $\gamma < \omega_0$ est l’équivalent de $\dfrac{R}{2L} < \dfrac{1}{\sqrt{LC}}$, c’est-à-dire de $R < 2\sqrt{\dfrac{L}{C}}$.
:::
::::

:::osservazione{#energia-rlc titolo="Énergie dissipée dans la résistance"}
La différenciation de l’énergie $U = \dfrac{q^2}{2C} + \dfrac{1}{2} L i^2$ et l’utilisation de l’équation du circuit que nous obtenons
$$
\frac{dU}{dt} = i \left( \frac{q}{C} + L\,\frac{di}{dt} \right) = -R\,i^2 ,
$$
Ainsi l’énergie diminue à la vitesse $R i^2$, qui est la puissance dissipée par **Chauffage à la joule** dans la résistance. Dans le régime sous-dégradé et $\gamma$ beaucoup plus petit que $\omega_0$, l’énergie est celle d’un circuit $LC$ avec une charge maximale $Q_0 e^{-\gamma t}$, c’est-à-dire,
$$
U(t) \approx \frac{Q_0^2}{2C}\,e^{-2\gamma t} = U_0\, e^{-\frac{R}{L} t} .
$$
L’énergie se réduit de moitié après le temps $\dfrac{L \ln 2}{R}$ ; dans le circuit avec $R = 2{,}0\,\Omega$ et $L = 10\,\mathrm{mH}$ cette fois est d’environ $3{,}5\,\mathrm{ms}$, égale à environ cinq périodes et demie.
:::

## Tensions et courants alternatifs

:::definizione{#grandezza-alternata titolo="Tension et courant alternatifs"}
Une tension est appelée **alternant sinusoïdalement** si elle a la forme
$$
v(t) = V_0 \sin(\omega t + \alpha) ,
$$
où $V_0 > 0$ est l’amplitude, ou la valeur de pointe, $\omega$ est la pulsation, en $\mathrm{rad/s}$, et $\alpha$ est la phase initiale. La fréquence est $f = \dfrac{\omega}{2\pi}$, dans l’hertz, et la période est $T = \dfrac{1}{f}$. De même, un courant alternatif a la forme $i(t) = I_0 \sin(\omega t + \beta)$. Une tension alternée est obtenue à partir d’un alternateur, dans lequel une bobine tourne à vitesse angulaire constante dans un champ magnétique uniforme ; voir le sujet sur l’induction électromagnétique. La grille européenne des ménages a la fréquence $f = 50\,\mathrm{Hz}$, donc la pulsation $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$.
:::

:::definizione{#valore-efficace titolo="Valeur efficace"}
La **valeur efficace** (carré moyen de la racine) d’un courant périodique $i(t)$ de la période $T$ est la racine carrée de la valeur moyenne de $i^2$ sur une période :
$$
I_{\text{eff}} = \sqrt{\frac{1}{T}\int_0^T i^2(t)\,dt} .
$$
La valeur de rms $V_{\text{eff}}$ d’une tension est définie de la même manière. La signification physique découle de l’effet Joule. Une résistance $R$ transportant le courant $i(t)$ dissipe la puissance instantanée $R\,i^2$, donc la puissance moyenne sur une période est $R\,I_{\text{eff}}^2$ ; la valeur rms est donc la norme du courant continu qui se dissipe dans une résistance la même puissance moyenne que le courant alternatif.
:::

::::teorema{#efficace-sinusoidale titolo="Valeur efficace d’une grandeur sinusoïdale"}
Pour un courant sinusoïdal $i(t) = I_0 \sin(\omega t + \beta)$ et pour une tension sinusoïdale $v(t) = V_0 \sin(\omega t + \alpha)$ nous avons
$$
I_{\text{eff}} = \frac{I_0}{\sqrt{2}} , \qquad V_{\text{eff}} = \frac{V_0}{\sqrt{2}} .
$$
Les valeurs de tension et de courant alternés indiquées pour le réseau et pour les appareils sont des valeurs de rms, et les voltmètres et ammètres à courant alterné sont étalonnés sur eux. La tension de la grille de $230\,\mathrm{V}$ a donc une amplitude $V_0 = 230\sqrt{2}\,\mathrm{V} \approx 325\,\mathrm{V}$.

:::dimostrazione
La formule de l’angle double donne $\sin^2\theta = \dfrac{1 - \cos(2\theta)}{2}$, d’où
$$
\frac{1}{T}\int_0^T I_0^2 \sin^2(\omega t + \beta)\,dt = \frac{I_0^2}{2} - \frac{I_0^2}{2T}\int_0^T \cos(2\omega t + 2\beta)\,dt = \frac{I_0^2}{2} ,
$$
parce que le cosinus complète deux périodes complètes dans l’intervalle $[0, T]$ et son intégrale est zéro. Prendre la racine carrée nous obtenons la revendication ; pour la tension, le calcul est identique.
:::
::::

## Résistance, condensateur et bobine en courant alternatif

Dans cette section, une source impose la tension $v(t) = V_0 \sin(\omega t)$ sur un seul composant, et le courant à l’état d’équilibre est déterminé.

:::teorema{#resistore-in-alternata titolo="Résistance en courant alternatif"}
Si la tension sur une résistance de résistance $R$ est $v(t) = V_0 \sin(\omega t)$, le courant est
$$
i(t) = \frac{V_0}{R}\,\sin(\omega t) ,
$$
Il a donc une amplitude $I_0 = \dfrac{V_0}{R}$ et est **en phase** avec la tension. Le résultat est issu de la loi d’Ohm, qui tient instantanément, et le rapport des valeurs rms est également $\dfrac{V_{\text{eff}}}{I_{\text{eff}}} = R$. Par la définition de la valeur rms, la puissance moyenne dissipée est $R\,I_{\text{eff}}^2 = \dfrac{V_{\text{eff}}^2}{R}$ ; une lampe à incandescence $60\,\mathrm{W}$ fournie à $230\,\mathrm{V}$ a donc $R = \dfrac{230^2}{60}\,\Omega \approx 8{,}8 \cdot 10^2\,\Omega$ et transporte le courant rms $\dfrac{60}{230}\,\mathrm{A} \approx 0{,}26\,\mathrm{A}$.
:::

::::teorema{#condensatore-in-alternata titolo="Condensateur en courant alternatif"}
Si la tension sur un condensateur de capacité $C$ est $v(t) = V_0 \sin(\omega t)$, le courant est
$$
i(t) = \omega C V_0 \cos(\omega t) = \frac{V_0}{X_C}\,\sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_C = \frac{1}{\omega C} .
$$
Le courant **mène** la tension par $\dfrac{\pi}{2}$, c’est-à-dire qu’il atteint son maximum un quart de période plus tôt, et les amplitudes sont liées par $V_0 = X_C I_0$. La quantité $X_C$ est appelée **réactance capacitive** et est mesurée en ohms ; dans le rapport des amplitudes, elle joue le rôle de résistance, mais le condensateur ne dissipe pas l’énergie. Un condensateur $10\,\mu\mathrm{F}$ à la fréquence de $50\,\mathrm{Hz}$ a $X_C = \dfrac{1}{314 \cdot 10^{-5}}\,\Omega \approx 318\,\Omega$, et sous la tension de la grille il porte le courant rms $\dfrac{230}{318}\,\mathrm{A} \approx 0{,}72\,\mathrm{A}$.

::grafico{f="1.5*sin(x);cos(x)" segmenti="6.283,0,6.283,1;7.854,0,7.854,1.5" xmin=-0.5 xmax=13 ymin=-1.9 ymax=2.1 nomi="t," legenda="v(t);i(t)" titolo="Tension à travers et courant à travers un condensateur : le courant atteint son maximum d’un quart de période avant la tension, c’est-à-dire qu’il mène par $\dfrac{\pi}{2}$"}

:::dimostrazione
A chaque instant, la charge du condensateur est $q = Cv = CV_0\sin(\omega t)$, donc
$$
i = \frac{dq}{dt} = \omega C V_0 \cos(\omega t) .
$$
Comme $\cos(\omega t) = \sin\left( \omega t + \dfrac{\pi}{2} \right)$, le courant a une amplitude $\omega C V_0 = \dfrac{V_0}{X_C}$ et une phase $\dfrac{\pi}{2}$.
:::
::::

::::teorema{#induttore-in-alternata titolo="Bobine en courant alternatif"}
Si la tension sur un inducteur idéal d’inductance $L$ est $v(t) = V_0 \sin(\omega t)$, le courant à l’état d’équilibre est
$$
i(t) = -\frac{V_0}{\omega L}\cos(\omega t) = \frac{V_0}{X_L}\,\sin\left( \omega t - \frac{\pi}{2} \right) ,
\qquad
X_L = \omega L .
$$
Le courant **décalages** la tension par $\dfrac{\pi}{2}$, et les amplitudes sont liées par $V_0 = X_L I_0$. La quantité $X_L$ est appelée **réactance inductive** et est mesurée en ohms, puisque $1\,\mathrm{H} \cdot 1\,\mathrm{s^{-1}} = 1\,\Omega$. Un inducteur $0{,}50\,\mathrm{H}$ à la fréquence de $50\,\mathrm{Hz}$ a $X_L = 314 \cdot 0{,}50\,\Omega \approx 157\,\Omega$.

:::dimostrazione
La chute potentielle de l’inducteur est $L\,\dfrac{di}{dt}$, donc $\dfrac{di}{dt} = \dfrac{V_0}{L}\sin(\omega t)$ et, intégrant,
$$
i(t) = -\frac{V_0}{\omega L}\cos(\omega t) + c .
$$
La constante $c$ est un courant continu superposé à celui qui alterne ; en raison de la résistance, même petite, d’un inducteur réel, ce composant disparaît après un transitoire, donc en état d’équilibre $c = 0$. Comme $-\cos(\omega t) = \sin\left( \omega t - \dfrac{\pi}{2} \right)$, le courant a une amplitude $\dfrac{V_0}{\omega L}$ et une phase $-\dfrac{\pi}{2}$.
:::
::::

:::osservazione{#reattanze-e-frequenza titolo="Réactance et fréquence"}
La réaction inductive $X_L = \omega L$ croît avec la pulsation, tandis que la réaction capacitive $X_C = \dfrac{1}{\omega C}$ diminue. À basse fréquence, la réaction capacitive est grande et la réaction inductive est petite, donc le condensateur laisse passer peu de courant et l’inducteur a une petite tension à travers elle ; à haute fréquence, l’inverse se produit. Dans la limite $\omega \to 0$, c’est-à-dire en courant continu en état d’équilibre, le condensateur interrompt le circuit et l’inducteur idéal a une tension nulle à travers lui. Les filtres, qui séparent les composants d’un signal à différentes fréquences, sont basés sur cette dépendance.
:::

## Phaseurs

:::definizione{#fasore titolo="Phaseur"}
À une quantité sinusoïdale $a(t) = A_0 \sin(\omega t + \alpha)$ nous associons son **phaseur**, le vecteur dans le plan de la longueur $A_0$ qui fait l’angle $\omega t + \alpha$ avec l’axe horizontal et tourne donc dans le sens antihoraire avec la vitesse angulaire $\omega$. La composante verticale du phaseur est, à chaque instant, $a(t)$.

Le phaseur effectue des opérations sur des quantités sinusoïdales avec la même pulsation géométrique. Leurs phaseurs tournent ensemble, de sorte que le décalage de phase entre deux quantités est l’angle fixe entre les phaseurs. De plus, la composante verticale d’une somme de vecteurs est la somme des composantes, donc le phaseur de $a(t) + b(t)$ est la somme vectorielle des phaseurs. Par exemple, $3\sin(\omega t) + 4\sin\left( \omega t + \dfrac{\pi}{2} \right)$ a comme son phaseur la somme de deux vecteurs perpendiculaires de longueur $3$ et $4$, donc il est un sinusoïde d’amplitude $5$ et de phase $\arctan\dfrac{4}{3} \approx 0{,}93\,\mathrm{rad}$. Dans les diagrammes, les phaseurs sont dessinés au temps $t = 0$ ; les longueurs sont souvent les valeurs rms au lieu des amplitudes, puisque les premières diffèrent de celles du facteur commun $\sqrt{2}$ et les angles restent les mêmes.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" uguale=1 vettori="0,0,1.286,1.532,A₀" segmenti="1.286,1.532,0,1.532" punti="0,1.532,pieno" etichette="0.5,0.22,ωt + α;-0.45,1.68,a(t)" xmin=-2.7 xmax=2.9 ymin=-2.5 ymax=2.8 legenda=0 titolo="Le phaseur de $a(t) = A_0 \sin(\omega t + \alpha)$ est un vecteur de longueur $A_0$ qui tourne dans le sens antihoraire avec la vitesse angulaire $\omega$ : sa projection sur l’axe vertical est $a(t)$"}

:::

:::richiamo{titolo="Forme exponentielle des nombres complexes"}
Pour chaque véritable formule $\theta$ Euler, $e^{j\theta} = \cos\theta + j\sin\theta$ est valable, et chaque nombre complexe non nul peut être écrit comme $z = |z|\,e^{j\theta}$. Le produit de deux nombres complexes a comme module le produit du moduli et comme argument la somme des arguments ; en particulier, le multiplicateur par $j = e^{j\frac{\pi}{2}}$ tourne un nombre par $\dfrac{\pi}{2}$ dans le sens antihoraire dans le plan complexe. En génie électrique, l’unité imaginaire est indiquée par $j$, car la lettre $i$ indique le courant. Voir le sujet Analyse mathématique 1 sur les nombres complexes.
:::

:::definizione{#impedenza-complessa titolo="Impédance complexe"}
Identification du plan des phaseurs avec le plan complexe, le phaseur de $a(t) = A_0 \sin(\omega t + \alpha)$ au temps $t = 0$ est le nombre complexe $\tilde{A} = A_0\, e^{j\alpha}$, et $a(t)$ est la partie imaginaire de $\tilde{A}\,e^{j\omega t}$. L’**impédance complexe** d’un composant est le rapport $Z = \dfrac{\tilde{V}}{\tilde{I}}$ du palmarès de la tension à travers lui à la palmarès du courant à travers lui. De la théorie sur la résistance, le condensateur et l’inducteur en AC il s’ensuit que
$$
Z_R = R , \qquad Z_L = j\omega L , \qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C} .
$$
Le module de l’impédance est le rapport des amplitudes, et l’argument est le plomb de la tension sur le courant ; pour l’inducteur $|Z_L| = X_L$ et les fils de tension par $\dfrac{\pi}{2}$, pour le condensateur $|Z_C| = X_C$ et les décalages de tension par $\dfrac{\pi}{2}$.

Les lois de Kirchhoff tiennent instantanément et le phaseur d’une somme est la somme des phaseurs, donc les lois de Kirchhoff tiennent aussi pour les phaseurs. Il s’ensuit que les composants en série ont une impédance $Z = Z_1 + Z_2 + \dots$ et les composants en parallèle ont $\dfrac{1}{Z} = \dfrac{1}{Z_1} + \dfrac{1}{Z_2} + \dots$, avec les mêmes règles que les résistances en courant continu. Par exemple, une résistance $30\,\Omega$ en série avec un inducteur de réaction $40\,\Omega$ a impédance $Z = (30 + 40j)\,\Omega$, du module $50\,\Omega$.
:::

## Circuit RLC série en régime sinusoïdal permanent

::::teorema{#impedenza-rlc titolo="Impédance du circuit RLC série"}
Une source de tension alternative $v(t) = V_0 \sin(\omega t)$ fournit une résistance $R$, un inducteur $L$ et un condensateur $C$ connectés en série. En régime permanent, le courant vaut
$$
i(t) = I_0 \sin(\omega t - \varphi) ,
\qquad
I_0 = \frac{V_0}{Z} ,
$$
où les **impédance** $Z$ et les **changement de phase** $\varphi$ sont
$$
Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{R^2 + \left( \omega L - \frac{1}{\omega C} \right)^2} ,
\qquad
\tan\varphi = \frac{X_L - X_C}{R} , \quad -\frac{\pi}{2} < \varphi < \frac{\pi}{2} .
$$
La même relation existe entre les valeurs rms, $I_{\text{eff}} = \dfrac{V_{\text{eff}}}{Z}$. Le théorème s’applique également aux circuits à deux composants seulement, avec un en posant $X_L = 0$ pour un circuit $RC$ et $X_C = 0$ pour un circuit $RL$. L’état d’équilibre est atteint après un transitoire, qui est une solution du circuit libre $RLC$ et se désintègre sous $e^{-\gamma t}$.

::grafico{assi=0 uguale=1 linee="0.42,1.5 0.41,1.57 0.4,1.63 0.37,1.69 0.34,1.75 0.3,1.8 0.25,1.84 0.19,1.87 0.13,1.9 0.07,1.91 0,1.92 -0.07,1.91 -0.13,1.9 -0.19,1.87 -0.25,1.84 -0.3,1.8 -0.34,1.75 -0.37,1.69 -0.4,1.63 -0.41,1.57 -0.42,1.5 -0.41,1.43 -0.4,1.37 -0.37,1.31 -0.34,1.25 -0.3,1.2 -0.25,1.16 -0.19,1.13 -0.13,1.1 -0.07,1.09 0,1.08 0.07,1.09 0.13,1.1 0.19,1.13 0.25,1.16 0.3,1.2 0.34,1.25 0.37,1.31 0.4,1.37 0.41,1.43 0.42,1.5;-0.25,1.5 -0.23,1.54 -0.2,1.57 -0.18,1.6 -0.15,1.62 -0.13,1.63 -0.1,1.62 -0.08,1.6 -0.05,1.57 -0.03,1.54 0,1.5 0.03,1.46 0.05,1.43 0.08,1.4 0.1,1.38 0.13,1.37 0.15,1.38 0.18,1.4 0.2,1.43 0.23,1.46 0.25,1.5;0,1.92 0,3 1,3;1,3 1.06,3.18 1.18,2.82 1.29,3.18 1.41,2.82 1.52,3.18 1.64,2.82 1.76,3.18 1.88,2.82 1.99,3.18 2.11,2.82 2.22,3.18 2.34,2.82 2.4,3;2.4,3 3.4,3;3.4,3 3.41,3.05 3.43,3.1 3.47,3.14 3.52,3.17 3.57,3.17 3.63,3.17 3.68,3.14 3.72,3.1 3.74,3.05 3.75,3 3.75,3 3.76,3.05 3.78,3.1 3.82,3.14 3.87,3.17 3.92,3.17 3.98,3.17 4.03,3.14 4.07,3.1 4.09,3.05 4.1,3 4.1,3 4.11,3.05 4.13,3.1 4.17,3.14 4.22,3.17 4.28,3.17 4.33,3.17 4.38,3.14 4.42,3.1 4.44,3.05 4.45,3 4.45,3 4.46,3.05 4.48,3.1 4.52,3.14 4.57,3.17 4.62,3.17 4.68,3.17 4.73,3.14 4.77,3.1 4.79,3.05 4.8,3;4.8,3 6,3 6,1.63;5.58,1.63 6.42,1.63;5.58,1.37 6.42,1.37;6,1.37 6,0 0,0 0,1.08" vettori="3.4,0,2.6,0,i" etichette="1.55,3.5,R;3.95,3.65,L;6.6,1.38,C;-1.5,1.38,v(t)" xmin=-1.7 xmax=7.2 ymin=-0.6 ymax=4.0 titolo="Circuit de la série $RLC$ fourni par la source de tension alternative $v(t) = V_0 \sin(\omega t)$"}

:::dimostrazione
Le même courant passe par les trois composants de la série, et son phaseur est $\tilde{I} = I_0\,e^{-j\varphi}$. Par définition de l’impédance complexe, les phaseur des tensions à travers les composants sont $R\,\tilde{I}$, $jX_L\,\tilde{I}$ et $-jX_C\,\tilde{I}$, et par la règle de boucle leur somme est le phaseur $\tilde{V} = V_0$ de la tension de source :
$$
V_0 = \left( R + j(X_L - X_C) \right) I_0\, e^{-j\varphi} .
$$
Le nombre complexe $R + j(X_L - X_C)$ a module $Z$ et argument $\varphi$, avec $\tan\varphi = \dfrac{X_L - X_C}{R}$ et $\varphi \in \left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ parce que la partie réelle $R$ est positive. Donc $V_0 = Z\,e^{j\varphi} \cdot I_0\,e^{-j\varphi} = Z I_0$, c’est-à-dire $I_0 = \dfrac{V_0}{Z}$. En termes géométriques, le palmarès de la tension à travers la résistance a la direction du courant, les palmarès des tensions à travers l’inducteur et le condensateur sont perpendiculaires à lui et opposés les uns aux autres, et la tension source est l’hypoténuse du triangle droit avec les jambes $R I_0$ et $(X_L - X_C)\, I_0$.
:::
::::

:::osservazione{#carattere-induttivo-capacitivo titolo="Circuit inductif et circuit capacitif"}
Le signe du changement de phase dépend de la réaction qui prévaut.

- Si $X_L > X_C$, alors $\varphi > 0$ et le courant retardent la tension ; le circuit est appelé **inductif**.
- Si $X_L < X_C$, alors $\varphi < 0$ et le courant mènent la tension ; le circuit est appelé **capacitif**.
- Si $X_L = X_C$, alors $\varphi = 0$ et $Z = R$, le courant et la tension sont en phase comme dans une résistance ; c’est la condition de résonance.
:::

:::esempio{titolo="Circuit RLC alimenté par le secteur"}
Une résistance $40\,\Omega$, un inducteur $0{,}20\,\mathrm{H}$ et un condensateur $100\,\mu\mathrm{F}$ en série sont fournis par le réseau, avec $V_{\text{eff}} = 230\,\mathrm{V}$ et $f = 50\,\mathrm{Hz}$. Les réactions sont $X_L = 314 \cdot 0{,}20\,\Omega \approx 62{,}8\,\Omega$ et $X_C = \dfrac{1}{314 \cdot 10^{-4}}\,\Omega \approx 31{,}8\,\Omega$, donc
$$
Z = \sqrt{40^2 + 31{,}0^2}\,\Omega \approx 50{,}6\,\Omega ,
\qquad
I_{\text{eff}} = \frac{230}{50{,}6}\,\mathrm{A} \approx 4{,}5\,\mathrm{A} ,
\qquad
\varphi = \arctan\frac{31{,}0}{40} \approx 38^\circ .
$$
Le circuit est inductif et le courant retarde la tension par environ $38^\circ$. Les tensions de rms sur les composants sont $V_R = R I_{\text{eff}} \approx 182\,\mathrm{V}$, $V_L = X_L I_{\text{eff}} \approx 286\,\mathrm{V}$ et $V_C = X_C I_{\text{eff}} \approx 145\,\mathrm{V}$.

::grafico{assi=0 uguale=1 vettori="0,0,3.03,2.35,V;0,0,0,4.76,VL;0,0,0,-2.41,VC;0,0,3.03,0" segmenti="3.03,0,3.03,2.35;0,2.35,3.03,2.35" etichette="0.42,0.12,φ;1.31,-0.45,VR" xmin=-4 xmax=7.4 ymin=-2.9 ymax=5.4 titolo="Les phaseurs des tensions rms dans l’exemple : $V_R$ a la direction du courant, $V_L$ conduit par $\dfrac{\pi}{2}$, $V_C$ lags par $\dfrac{\pi}{2}$, et la somme $V$ fait l’angle $\varphi$ avec le courant"}

:::

:::attenzione{#tensioni-sfasate}
Les tensions rms sur les composants de la série ne sont *pas* additionnées en nombres, car elles sont hors phase. Dans le circuit $RLC$ fourni par le réseau, nous avons $V_R + V_L + V_C \approx 612\,\mathrm{V}$, alors que la source fournit $230\,\mathrm{V}$ ; la bonne relation est celle entre les phaseurs, $V_{\text{eff}} = \sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{182^2 + 141^2}\,\mathrm{V} \approx 230\,\mathrm{V}$. En particulier, la tension à travers l’inducteur, $286\,\mathrm{V}$, dépasse celle de la source.
:::

## Résonance

::::teorema{#risonanza-rlc titolo="Résonance du circuit RLC série"}
Dans le circuit série $RLC$ fourni avec une tension d’amplitude fixe $V_0$ et une pulsation variable $\omega$, l’amplitude du courant
$$
I_0(\omega) = \frac{V_0}{\sqrt{R^2 + \left( \omega L - \frac{1}{\omega C} \right)^2}}
$$
est maximum pour $\omega = \omega_0 = \dfrac{1}{\sqrt{LC}}$, la pulsation naturelle du circuit $LC$. En **résonance**, nous avons $X_L = X_C$, $Z = R$, $\varphi = 0$ et $I_0 = \dfrac{V_0}{R}$. La résonance permet de sélectionner une fréquence ; par exemple, un récepteur radio sélectionne une station en ajustant la capacité d’un circuit oscillant jusqu’à ce que $f_0$ coïncide avec la fréquence de la station. Avec $L = 0{,}25\,\mathrm{mH}$, une station à $1{,}0\,\mathrm{MHz}$ nécessite $C = \dfrac{1}{(2\pi f_0)^2 L} \approx 1{,}0 \cdot 10^{-10}\,\mathrm{F} = 100\,\mathrm{pF}$.

::grafico{f="500/sqrt(50^2+(20*x-2000/x)^2)+0*sqrt(x);500/sqrt(100^2+(20*x-2000/x)^2)+0*sqrt(x)" asintoti="x=10" xmin=-0.4 xmax=19.5 ymin=-0.5 ymax=12 nomi="ω,I" legenda="R = 50\,\Omega;R = 100\,\Omega" titolo="Courant Rms en fonction de la pulsation ($\omega$ en $10^3\,\mathrm{rad/s}$, $I_{\text{eff}}$ en $\mathrm{mA}$) pour $L = 20\,\mathrm{mH}$, $C = 0{,}50\,\mu\mathrm{F}$ et $V_{\text{eff}} = 0{,}50\,\mathrm{V}$ : le maximum est à $\omega_0 = 10^4\,\mathrm{rad/s}$, et avec la plus petite résistance, le pic est plus élevé et plus étroit"}

:::dimostrazione
Le numérateur $V_0$ ne dépend pas de $\omega$, donc $I_0$ est maximum lorsque le dénominateur est minimal. Le radican est la somme de la constante $R^2$ et du carré $\left( \omega L - \dfrac{1}{\omega C} \right)^2 \geq 0$, qui disparaît si et seulement si $\omega L = \dfrac{1}{\omega C}$, c’est-à-dire pour $\omega^2 = \dfrac{1}{LC}$. À ce moment, le dénominateur prend sa valeur minimale $R$ et $\tan\varphi = 0$.
:::
::::

:::definizione{#fattore-di-qualita titolo="Facteur de qualité et bande passante"}
Le **facteur qualité** du circuit série $RLC$ est le nombre sans dimension
$$
Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} .
$$
La **bande passante** est l’intervalle des fréquences angulaires dans lequel $I_0 \geq \dfrac{I_{0,\max}}{\sqrt{2}}$, c’est-à-dire dans lequel la puissance dissipée dans la résistance est au moins la moitié de celle à la résonance. Aux paramètres, nous avons $Z = \sqrt{2}\,R$, c’est-à-dire $\omega L - \dfrac{1}{\omega C} = \pm R$ ; les solutions positives de ces deux équations du second degré dans $\omega$ sont $\omega_\pm = \sqrt{\omega_0^2 + \dfrac{R^2}{4L^2}} \pm \dfrac{R}{2L}$, donc la largeur de la bande est
$$
\Delta\omega = \omega_+ - \omega_- = \frac{R}{L} = \frac{\omega_0}{Q} .
$$
Un facteur de grande qualité correspond à une résonance étroite, c’est-à-dire à un circuit hautement sélectif. Le circuit récepteur radio avec $L = 0{,}25\,\mathrm{mH}$ et $f_0 = 1{,}0\,\mathrm{MHz}$, s’il a $R = 10\,\Omega$, a $Q = \dfrac{2\pi \cdot 10^6 \cdot 2{,}5 \cdot 10^{-4}}{10} \approx 157$ et $\Delta\omega = 4{,}0 \cdot 10^4\,\mathrm{rad/s}$, c’est-à-dire une bande d’environ $6{,}4\,\mathrm{kHz}$ de large en fréquence.
:::

:::osservazione{#tensioni-alla-risonanza titolo="Tensions aux bornes de la bobine et du condensateur à la résonance"}
À la résonance, les tensions à travers l’inducteur et le condensateur ont la même amplitude $X_L I_0 = \omega_0 L\,\dfrac{V_0}{R} = Q\,V_0$ et sont en phase opposée, de sorte que leur somme est nulle à chaque instant et la tension de la source égale la tension à travers la résistance. Si $Q$ est grand, chacune des deux tensions est beaucoup plus grande que celle de la source ; par exemple, avec $V_{\text{eff}} = 5{,}0\,\mathrm{V}$ et $Q = 20$, le condensateur est soumis à une tension de rms de $100\,\mathrm{V}$, et cela est pris en compte lors du choix des composants.
:::

## Puissance en courant alternatif

::::teorema{#potenza-media titolo="Puissance moyenne"}
Un circuit alimenté par la tension $v(t) = V_0 \sin(\omega t)$ et transportant le courant $i(t) = I_0 \sin(\omega t - \varphi)$ absorbe la puissance instantanée $p(t) = v(t)\,i(t)$, dont la valeur moyenne sur une période est
$$
P = \frac{1}{2} V_0 I_0 \cos\varphi = V_{\text{eff}}\, I_{\text{eff}} \cos\varphi .
$$
La puissance moyenne dépend donc du décalage de phase, ainsi que des valeurs de rms. Pour une résistance $\varphi = 0$ et $P = V_{\text{eff}} I_{\text{eff}}$. Pour un inducteur ou condensateur idéal $\varphi = \pm\dfrac{\pi}{2}$ et $P = 0$, car l’énergie stockée pendant un quart de période est retournée à la source au cours du trimestre suivant.

::grafico{f="3*sin(x)*sin(x-pi/3);0.75" xmin=-0.5 xmax=13 ymin=-1 ymax=2.6 nomi="t,p" legenda="p(t);P" titolo="Puissance instantanée $p(t) = v(t)\,i(t)$ avec décalage de phase $\varphi = \dfrac{\pi}{3}$ : elle oscille à deux fois la fréquence autour de la valeur moyenne $P = \dfrac{1}{2} V_0 I_0 \cos\varphi$ et est négative dans les intervalles dans lesquels le circuit retourne l’énergie à la source"}

:::dimostrazione
Par la formule produit-somme de Werner $\sin a \sin b = \dfrac{1}{2}\left( \cos(a - b) - \cos(a + b) \right)$ nous avons
$$
p(t) = V_0 I_0 \sin(\omega t)\sin(\omega t - \varphi) = \frac{1}{2} V_0 I_0 \cos\varphi - \frac{1}{2} V_0 I_0 \cos(2\omega t - \varphi) .
$$
Le premier terme est constant ; le second oscille avec la pulsation $2\omega$, termine deux périodes complètes en une période $T$ et a donc une moyenne nulle. Ainsi, $P = \dfrac{1}{2} V_0 I_0 \cos\varphi$, et par la valeur rms d’une quantité sinusoïdale $\dfrac{1}{2} V_0 I_0 = \dfrac{V_0}{\sqrt{2}} \cdot \dfrac{I_0}{\sqrt{2}} = V_{\text{eff}} I_{\text{eff}}$.
:::
::::

:::definizione{#fattore-di-potenza titolo="Facteur de puissance"}
Le **facteur de puissance** d’un circuit est $\cos\varphi$, où $\varphi$ est le décalage de phase entre la tension et le courant ; pour un circuit passif il se situe entre $0$ et $1$. Dans le circuit de la série $RLC$, le triangle de phaseur donne $\cos\varphi = \dfrac{R}{Z}$, et depuis $V_{\text{eff}} = Z I_{\text{eff}}$, nous obtenons
$$
P = V_{\text{eff}}\, I_{\text{eff}}\,\frac{R}{Z} = R\, I_{\text{eff}}^2 .
$$
Toute la puissance moyenne est dissipée dans la résistance, tandis que l’inducteur et le condensateur échangent l’énergie avec la source sans en absorber en moyenne aucune. Dans le circuit $RLC$ fourni par le réseau, nous avons $\cos\varphi = \dfrac{40}{50{,}6} \approx 0{,}79$ et $P = 40 \cdot 4{,}54^2\,\mathrm{W} \approx 8{,}3 \cdot 10^2\,\mathrm{W}$.
:::

:::osservazione{#rifasamento titolo="Correction du facteur de puissance"}
Une charge qui absorbe la puissance moyenne $P$ à la tension $V_{\text{eff}}$ tire de la droite le courant $I_{\text{eff}} = \dfrac{P}{V_{\text{eff}} \cos\varphi}$, qui est plus grand plus le facteur de puissance est faible. Un moteur $2{,}0\,\mathrm{kW}$ fourni à $230\,\mathrm{V}$ dessine environ $12\,\mathrm{A}$ avec $\cos\varphi = 0{,}70$ et environ $9{,}2\,\mathrm{A}$ avec $\cos\varphi = 0{,}95$. La puissance dissipée dans les fils de la droite est proportionnelle à $I_{\text{eff}}^2$, donc les pertes sont plus faibles lorsque le facteur de puissance est proche de $1$. Les moteurs sont des charges inductives, et leur facteur de puissance est augmenté en connectant un condensateur en parallèle, dont le courant de tête compense la composante en retard du courant moteur ; cette opération est appelée **correction du facteur de puissance**.
:::

## Transformateur

:::richiamo{titolo="Loi de Faraday-Neumann-Lenz"}
Dans une bobine de tours $N$, chacune liée par le flux magnétique $\Phi_B(t)$, l’f.é.m. $\mathcal{E} = -N\,\dfrac{d\Phi_B}{dt}$ est induite. Voir le sujet sur l’induction électromagnétique.
:::

::::teorema{#trasformatore titolo="Transformateur idéal"}
Un transformateur se compose de deux enroulements, le **primaire** avec des tours $N_1$ et le **secondaire** avec des tours $N_2$, enroulé sur le même noyau de fer. Supposons que tout le flux magnétique traverse les deux enroulements, que leurs résistances sont négligeables et qu’il n’y a pas de pertes d’énergie dans le noyau. Si une tension alternée est appliquée au primaire, une tension alternée de la même fréquence apparaît au secondaire, et les valeurs rms satisfont
$$
\frac{V_{2,\text{eff}}}{V_{1,\text{eff}}} = \frac{N_2}{N_1} ,
\qquad
\frac{I_{2,\text{eff}}}{I_{1,\text{eff}}} = \frac{N_1}{N_2} ,
$$
lorsque la deuxième relation concerne le cas où une charge est reliée au secondaire. Avec $N_2 > N_1$ le transformateur augmente la tension et réduit le courant, avec $N_2 < N_1$ il diminue la tension et augmente le courant, et le produit $V_{\text{eff}} I_{\text{eff}}$ est le même dans les deux enroulements. Un transformateur d’alimentation qui abaisse la tension du secteur de $230\,\mathrm{V}$ à $6{,}0\,\mathrm{V}$ et dont le primaire comporte $N_1 = 920$ spires possède $N_2 = 920 \cdot \dfrac{6{,}0}{230} = 24$ spires au secondaire. Le transformateur a besoin d’une tension variable, car une tension en courant continu à la primaire produit en état d’équilibre un flux constant, ce qui n’induit pas d’f.é.m. dans le secondaire.

::grafico{assi=0 uguale=1 poligoni="1,0 2,0 2,4 1,4;4,0 5,0 5,4 4,4;2,3 4,3 4,4 2,4;2,0 4,0 4,1 2,1" linee="-0.5,0.8 0.8,0.8 2.2,1 0.8,1.2 2.2,1.4 0.8,1.6 2.2,1.8 0.8,2 2.2,2.2 0.8,2.4 2.2,2.6 0.8,2.8 2.2,3 0.8,3.2 -0.5,3.2;6.5,1.3 5.2,1.3 3.8,1.53 5.2,1.77 3.8,2 5.2,2.23 3.8,2.47 5.2,2.7 6.5,2.7" punti="-0.5,0.8,vuoto;-0.5,3.2,vuoto;6.5,1.3,vuoto;6.5,2.7,vuoto" etichette="-1.25,1.9,V₁;6.75,1.9,V₂;1.15,4.35,N₁;4.15,4.35,N₂" xmin=-1.5 xmax=7.5 ymin=-0.4 ymax=4.8 titolo="Transformateur : le primaire avec des tours $N_1$ et le secondaire avec des tours $N_2$ sont enroulés sur le même noyau de fer, qui canalise le flux magnétique de l’un à l’autre"}

:::dimostrazione
Soit $\Phi_B(t)$ soit le flux du champ magnétique à travers un tour, égal par hypothèse dans tous les tours des deux enroulements. Par la **Loi de Faraday-Neumann-Lenz** l’f.é.m. induit dans le primaire est $-N_1\,\dfrac{d\Phi_B}{dt}$ et celui induit dans le secondaire est $-N_2\,\dfrac{d\Phi_B}{dt}$. La résistance de la primaire est négligeable, de sorte que par la règle de boucle la tension appliquée $v_1$ est égale en valeur absolue à l’f.é.m. induit dans la primaire ; la seconde a également une résistance négligeable, de sorte que la tension $v_2$ à travers elle est égale en valeur absolue à l’f.é.m. induit dans elle. Donc à chaque instant
$$
v_2(t) = \pm \frac{N_2}{N_1}\, v_1(t) ,
$$
le signe fixé par la direction de remontage, et le même rapport se maintient entre les valeurs rms. Dans le transformateur idéal, il n’y a pas de pertes et les deux courants ont le même décalage de phase par rapport à leurs tensions respectives, de sorte que la puissance moyenne absorbée par le primaire équivaut à la puissance fournie à la charge, $V_{1,\text{eff}} I_{1,\text{eff}} = V_{2,\text{eff}} I_{2,\text{eff}}$. Il s’ensuit que $\dfrac{I_{2,\text{eff}}}{I_{1,\text{eff}}} = \dfrac{V_{1,\text{eff}}}{V_{2,\text{eff}}} = \dfrac{N_1}{N_2}$.
:::
::::

:::osservazione{#trasporto-energia titolo="Transport de l’énergie électrique à haute tension"}
Une centrale qui envoie la puissance $P$ le long d’une droite de résistance $R_\ell$, avec la tension de rms $V$ et le facteur de puissance $1$, conduit le courant de rms $I = \dfrac{P}{V}$ à travers la droite et perd en elle la puissance
$$
P_{\text{perte}} = R_\ell\, I^2 = \frac{R_\ell\, P^2}{V^2} .
$$
Pour la même puissance transmise, les pertes sont inversement proportionnelles au carré de la tension. Pour $P = 1{,}0\,\mathrm{MW}$ et $R_\ell = 5{,}0\,\Omega$, $50\,\mathrm{kW}$ est perdu à $10\,\mathrm{kV}$ et seulement $500\,\mathrm{W}$ à $100\,\mathrm{kV}$. C’est pourquoi on transporte l’énergie électrique à haute tension. Des transformateurs élèvent la tension à la sortie de la centrale et l’abaissent à proximité des usagers. Cette possibilité explique en partie pourquoi le réseau de distribution fonctionne en courant alternatif.
:::
