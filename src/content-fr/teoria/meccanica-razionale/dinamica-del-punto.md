---
titolo: "Dynamique du point matériel libre ou soumis à des liaisons"
sommario: "Écrire et intégrer l’équation du mouvement d’un point matériel. Appliquer le théorème de l’énergie cinétique et la conservation de l’énergie mécanique aux mouvements à une dimension, au mouvement sur une courbe sans frottement, aux mouvements à force centrale et aux mouvements dans un référentiel non galiléen."
---

## Principe fondamental de la dynamique et problème du mouvement

:::definizione{#punto-materiale titolo="Point matériel, masse et force"}
Un **point matériel** est un corps dont les dimensions sont négligeables devant les distances parcourues. Sa configuration est donc entièrement déterminée par sa position $P$. On lui associe un nombre strictement positif $m$, la **masse**, qui mesure son inertie. On appelle **force** le vecteur $\vec{F}$ décrivant l’action de son environnement sur ce point.

Dans tout ce chapitre, le référentiel $(O; x, y, z)$, muni des vecteurs unitaires $\hat{\imath}$, $\hat{\jmath}$ et $\hat{k}$, est **galiléen**. Cela signifie qu’un point matériel soumis à une résultante des forces nulle y a un mouvement rectiligne uniforme ou reste au repos. Dans les problèmes plans, le mouvement a lieu dans le plan $Oxy$. L’axe des $x$ est horizontal et orienté vers la droite, celui des $y$ vertical et orienté vers le haut. Le poids vaut donc $-mg\,\hat{\jmath}$, avec $g = 9.81\,\mathrm{m/s^2}$.
:::

:::definizione{#equazione-fondamentale titolo="Équation fondamentale de la dynamique"}
Dans un référentiel d’inertie, le mouvement d’une particule de masse $m$ soumise à la force $\vec{F}$ satisfait
$$
m\,\vec{a}_P = \vec{F} .
$$
La force est attribuée en fonction de la position, de la vitesse et du temps, $\vec{F} = \vec{F}(P, \vec{v}_P, t)$ : le poids est constant, la force élastique dépend de la position, la résistance d’un fluide dépend de la vitesse, la poussée d’un moteur peut dépendre du temps. Si la particule est contrainte, à la force attribuée $\vec{F}$ on ajoute la **réaction de liaison** $\vec{\Phi}$, qui est inconnue, et l’équation devient
$$
m\,\vec{a}_P = \vec{F} + \vec{\Phi} .
$$
La réaction de liaison est déterminée avec le mouvement, en ajoutant à l’équation les propriétés de la liaison, traitées dans le sujet sur les liaisons et les coordonnées de Lagrange.
:::

:::richiamo{titolo="Existence et unicité pour un système d’équations différentielles"}
Soit $\vec{g}(\vec{z}, t)$ une fonction continue dans un voisinage de $(\vec{z}_0, t_0)$ et ont des dérivées partiels continus par rapport à $\vec{z}$. Alors le problème de Cauchy
$$
\begin{cases}
\dot{\vec{z}} = \vec{g}(\vec{z}, t) \\[4pt]
\vec{z}(t_0) = \vec{z}_0
\end{cases}
$$
admet une seule et même solution, définie dans un voisinage de $t_0$. Voir le sujet sur les équations différentielles dans l’analyse mathématique 1 et l’analyse mathématique 2.
:::

:::osservazione{#problema-del-moto titolo="Problème du mouvement"}
Dans les composants, l’équation fondamentale est un système de trois équations différentielles de second ordre dans les inconnues $x(t)$, $y(t)$, $z(t)$. Poser $\vec{z} = (P - O, \vec{v}_P)$ le système est réécrit dans le premier ordre
$$
\begin{cases}
\dot{\vec{z}}_1 = \vec{z}_2 \\[4pt]
\dot{\vec{z}}_2 = \dfrac{1}{m}\,\vec{F}(\vec{z}_1, \vec{z}_2, t)
\end{cases}
$$
donc, si $\vec{F}$ est régulier, l’existence et le théorème unique s’appliquent. Il s’ensuit que la position et la vitesse à un instant $t_0$ déterminent le mouvement. Les six nombres $P(t_0)$ et $\vec{v}_P(t_0)$ sont les **données initiales**.

Deux problèmes de nature opposée se posent. Dans le problème direct la force est assignée et le mouvement est recherché, donc l’équation est intégrée ; dans le problème inverse le mouvement est assigné et la force est recherchée, donc la loi du mouvement est différenciée deux fois et multipliée par $m$.
:::

## Forces en fonction du temps et de la vitesse

Les premiers cas intégrables par quadrature sont ceux dans lesquels la force a un seul composant non nul et dépend du temps ou de la vitesse.

::::teorema{#forza-costante titolo="Mouvement sous l’action d’une force constante"}
Soit $\vec{F}$ constant et soit $P_0$ et $\vec{v}_0$ être les données initiales à $t = 0$. Alors
$$
\vec{v}_P(t) = \vec{v}_0 + \frac{\vec{F}}{m}\,t ,
\qquad
P(t) - O = (P_0 - O) + \vec{v}_0\,t + \frac{\vec{F}}{2m}\,t^2 .
$$
La trajectoire est une droite si $\vec{v}_0$ est parallèle à $\vec{F}$ ou est nulle, et dans tous les autres cas c’est une parabole avec axe parallèle à $\vec{F}$. Le cas le plus fréquent est celui du mouvement d’un corps sous gravité, avec $\vec{F} = -mg\,\hat{\jmath}$ : la hauteur est $y(t) = y_0 + v_{0y}t - \dfrac{1}{2}g t^2$ et la coordonnée horizontale grandit uniformément, $x(t) = x_0 + v_{0x}t$.

:::dimostrazione
L’équation fondamentale donne $\vec{a}_P = \dfrac{\vec{F}}{m}$, qui est un vecteur constant. L’intégration entre $0$ et $t$ permet d’obtenir $\vec{v}_P(t) - \vec{v}_0 = \dfrac{\vec{F}}{m}\,t$, et l’intégration à nouveau, la deuxième formule. Pour trouver la trajectoire on choisit les axes avec $\hat{\jmath}$ parallèles à $\vec{F}$ et $\vec{v}_0$ dans le plan $Oxy$ ; puis $x = v_{0x}t$ et $y = v_{0y}t + \dfrac{F}{2m}t^2$, et si $v_{0x} \neq 0$ on élimine $t = \dfrac{x}{v_{0x}}$ entre les deux relations, obtenant l’équation d’une parabole. Si $v_{0x} = 0$ le mouvement a lieu sur la droite $x = 0$.
:::
::::

::::teorema{#resistenza-viscosa titolo="Mouvement avec résistance visqueuse"}
Une particule soumise à la résistance visqueuse $-h\,\vec{v}_P$ seule, avec $h > 0$, et lancée avec la vitesse $\vec{v}_0$ se déplace avec le mouvement rectiligne avec
$$
\vec{v}_P(t) = \vec{v}_0\,e^{-\frac{h}{m}t} ,
\qquad
P(t) - O = (P_0 - O) + \frac{m\,\vec{v}_0}{h}\Big( 1 - e^{-\frac{h}{m}t} \Big) ,
$$
donc la vitesse tend vers zéro sans disparaître à n’importe quel instant fini et la particule voyage la distance finie $\dfrac{m\,v_0}{h}$. Si, en plus de la résistance, une force constante $\vec{F}$ agit, la vitesse tend à la **vitesse terminale** $\vec{v}_\ell = \dfrac{\vec{F}}{h}$, selon
$$
\vec{v}_P(t) = \vec{v}_\ell + (\vec{v}_0 - \vec{v}_\ell)\,e^{-\frac{h}{m}t} .
$$
Pour un corps tombant verticalement sous la gravité, la vitesse terminale est $v_\ell = \dfrac{mg}{h}$ et le temps $\dfrac{m}{h}$ mesure la vitesse d’atteinte.

::grafico{f="1-exp(-x)" xmin=0 xmax=5 ymin=-0.1 ymax=1.3 asintoti="y=1" nomi="t,v" titolo="Vitesse d’un corps sous gravité avec résistance visqueuse, en unités de $v_\ell = \dfrac{mg}{h}$ et de $\dfrac{m}{h}$ : la vitesse terminale est une asymptote horizontale"}

:::dimostrazione
Avec la seule résistance, l’équation fondamentale est $m\,\dot{\vec{v}}_P = -h\,\vec{v}_P$. Chaque composant satisfait à la même équation linéaire $\dot{v} = -\dfrac{h}{m}v$, dont la solution avec le datum initial $v_0$ est $v_0\,e^{-\frac{h}{m}t}$ ; $\vec{v}_P$ reste donc parallèle à $\vec{v}_0$ et le mouvement est rectiligne. L’intégration de la vitesse entre $0$ et $t$ permet d’obtenir le déplacement, et de passer à la limite, comme $t \to +\infty$ permet d’obtenir la distance parcourue $\dfrac{m\,v_0}{h}$.

Avec la force constante, l’équation est $m\,\dot{\vec{v}}_P = \vec{F} - h\,\vec{v}_P$. On définit $\vec{w} = \vec{v}_P - \dfrac{\vec{F}}{h}$, de sorte que $\dot{\vec{w}} = \dot{\vec{v}}_P$ et l’équation deviennent $m\,\dot{\vec{w}} = -h\,\vec{w}$, déjà résolus. Ainsi, $\vec{w}(t) = \vec{w}(0)\,e^{-\frac{h}{m}t}$, qui est la formule de l’énoncé.
:::
::::

## L’oscillateur harmonique

:::richiamo{titolo="équations linéaires du second ordre avec coefficients constants"}
L’équation $\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = 0$ a pour solution générale une combinaison linéaire de $e^{\lambda_1 t}$ et $e^{\lambda_2 t}$, où $\lambda_1$ et $\lambda_2$ sont les racines de $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$. Si les racines sont confondues, les deux solutions de base sont $e^{\lambda t}$ et $t\,e^{\lambda t}$. Si elles sont complexes conjuguées, $-\gamma \pm i\,\mu$, les solutions réelles de base sont $e^{-\gamma t}\cos\mu t$ et $e^{-\gamma t}\sin\mu t$. Voir le sujet sur les équations différentielles linéaires dans l’analyse mathématique 2.
:::

::::teorema{#oscillatore-armonico titolo="Oscillateur harmonique"}
Laisser une particule de masse $m$ être limitée à l’axe $x$ et soumise à la force élastique $-k\,x\,\hat{\imath}$, avec $k > 0$. Réglage
$$
\omega_0 = \sqrt{\frac{k}{m}} ,
$$
le mouvement est $x(t) = A\cos(\omega_0 t + \varphi)$, avec l’amplitude $A$ et la phase $\varphi$ déterminées par les données initiales :
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega_0^2}} ,
\qquad
\tan\varphi = -\frac{v_0}{\omega_0\,x_0} .
$$
Le mouvement est donc **périodique** avec la période $T = \dfrac{2\pi}{\omega_0} = 2\pi\sqrt{\dfrac{m}{k}}$, et la période ne dépend pas des données initiales. L’oscillateur harmonique est le modèle de chaque système qui oscille légèrement autour d’une configuration d’équilibre stable, comme on le voit dans le sujet sur l’équilibre, la stabilité et les petites oscillations. Une masse de $0.50\,\mathrm{kg}$ fixée à un ressort de $k = 200\,\mathrm{N/m}$ constant a $\omega_0 = 20\,\mathrm{rad/s}$ et $T = 0.31\,\mathrm{s}$.

:::dimostrazione
L’équation fondamentale le long de $x$ est $m\,\ddot{x} = -k\,x$, c’est-à-dire $\ddot{x} + \omega_0^2\,x = 0$. L’équation caractéristique $\lambda^2 + \omega_0^2 = 0$ a des racines $\pm i\,\omega_0$, donc l’intégrale générale est $x(t) = c_1\cos\omega_0 t + c_2\sin\omega_0 t$. L’impression $x(0) = x_0$ et $\dot{x}(0) = v_0$ obtient $c_1 = x_0$ et $c_2 = \dfrac{v_0}{\omega_0}$. On définit ensuite $A = \sqrt{c_1^2 + c_2^2}$ et choisit $\cos\varphi = \dfrac{c_1}{A}$ et $\sin\varphi = -\dfrac{c_2}{A}$ ;
$$
A\cos(\omega_0 t + \varphi) = A\cos\varphi\,\cos\omega_0 t - A\sin\varphi\,\sin\omega_0 t = c_1\cos\omega_0 t + c_2\sin\omega_0 t ,
$$
qui est la forme de la proposition. Enfin $x(t + T) = x(t)$ pour chaque $t$ si et seulement si $\omega_0 T$ est un multiple de $2\pi$, et la plus petite valeur positive est $T = \dfrac{2\pi}{\omega_0}$.
:::
::::

::::teorema{#oscillatore-smorzato titolo="Oscillateur harmonique amorti"}
Laisser une particule de masse $m$ sur l’axe $x$ être soumise à la force élastique $-k\,x$ et à la résistance visqueuse $-h\,\dot{x}$, avec $h > 0$. Poser $\omega_0 = \sqrt{\dfrac{k}{m}}$ et $\gamma = \dfrac{h}{2m}$, l’équation du mouvement est
$$
\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = 0 ,
$$
et le mouvement dépend de la comparaison entre $\gamma$ et $\omega_0$.

- Si $\gamma < \omega_0$ (**sous-amortissement**), $x(t) = A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$ avec $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$ : la particule oscille avec la pseudo-période $\dfrac{2\pi}{\omega_s}$ et l’amplitude qui diminue sous la forme de $e^{-\gamma t}$.
- Si $\gamma = \omega_0$ (**amortissement critique**), $x(t) = (c_1 + c_2\,t)\,e^{-\gamma t}$.
- Si $\gamma > \omega_0$ (**suramortissement**), $x(t) = c_1\,e^{\lambda_1 t} + c_2\,e^{\lambda_2 t}$ avec $\lambda_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$, les deux négatifs.

Dans les trois cas, $x(t) \to 0$ comme $t \to +\infty$, car les exponentiels ont un exposant avec une partie réelle négative. Dans les deux derniers cas, la particule passe à travers l’origine au plus une fois, donc le mouvement n’est pas oscillatoire. La valeur $h = 2\sqrt{mk}$ sépare les deux comportements et est celle recherchée dans les amortisseurs, car elle ramène la particule à l’origine dans le plus court laps de temps sans oscillations.

::grafico{f="exp(-0.3*x)*(cos(0.9539*x)+0.3145*sin(0.9539*x));(1+x)*exp(-x);1.0774*exp(-0.2679*x)-0.0774*exp(-3.732*x)" xmin=0 xmax=20 ymin=-0.5 ymax=1.15 nomi="t,x" titolo="Mouvement amorti pour $x(0) = 1$ et $\dot{x}(0) = 0$, en unités de $\dfrac{1}{\omega_0}$. Le cas sous-amorti $\gamma = 0.3\,\omega_0$ est en trait plein, le cas critique $\gamma = \omega_0$ en pointillés et le cas suramorti $\gamma = 2\,\omega_0$ en rouge."}

:::dimostrazione
L’équation fondamentale le long de $x$ est $m\,\ddot{x} = -k\,x - h\,\dot{x}$, et la division par $m$ permet d’obtenir la forme de l’énoncé. L’équation caractéristique est $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$, avec un discriminant $4(\gamma^2 - \omega_0^2)$. Si $\gamma < \omega_0$ les racines sont $-\gamma \pm i\,\omega_s$, donc l’intégrale générale est $e^{-\gamma t}(c_1\cos\omega_s t + c_2\sin\omega_s t)$, qui est réécrite sous la forme avec l’amplitude et la phase comme pour l’oscillateur harmonique. Si $\gamma = \omega_0$ la racine $-\gamma$ est double et les solutions sont $e^{-\gamma t}$ et $t\,e^{-\gamma t}$. Si $\gamma > \omega_0$ les racines sont réelles et distinctes ; leur produit est $\omega_0^2 > 0$ et leur somme est $-2\gamma < 0$, donc elles sont toutes deux négatives.

Dans les deux derniers cas, $x(t) = 0$ impose $c_1 + c_2 t = 0$ dans le régime critique, soit une seule valeur de $t$, et $c_1\,e^{(\lambda_1 - \lambda_2)t} = -c_2$ dans le régime suramorti, soit encore une seule valeur de $t$, car $\lambda_1 \neq \lambda_2$ et l’exponentielle est injective.
:::
::::

::::teorema{#oscillatore-forzato titolo="Oscillateur forcé et résonance"}
Soumettons également l’oscillateur sous-amorti à la force $F_0\cos\Omega t$. Alors
$$
\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = \frac{F_0}{m}\cos\Omega t ,
$$
et comme $t \to +\infty$ chaque solution tend au **mouvement en régime permanent**
$$
x_r(t) = A(\Omega)\cos(\Omega t - \delta) ,
\qquad
A(\Omega) = \frac{\dfrac{F_0}{m}}{\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}} ,
\qquad
\tan\delta = \frac{2\gamma\Omega}{\omega_0^2 - \Omega^2} .
$$
Si $\gamma < \dfrac{\omega_0}{\sqrt{2}}$ l’amplitude $A(\Omega)$ a un maximum à la **pulsation de résonance**
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2} ,
\qquad
A(\Omega_r) = \frac{F_0}{2m\,\gamma\sqrt{\omega_0^2 - \gamma^2}} ,
$$
et le maximum augmente au-delà de chaque limite comme $\gamma \to 0$. La résonance est la raison pour laquelle un forçage de petite intensité produit de larges oscillations, à condition que sa pulsation soit proche de celle naturelle du système.

::grafico{f="1/sqrt((1-x^2)^2+0.04*x^2);1/sqrt((1-x^2)^2+0.25*x^2);1/sqrt((1-x^2)^2+x^2)" xmin=0 xmax=2.5 ymin=0 ymax=5.5 nomi="Ω,A" titolo="amplitude de l’état d’équilibre en fonction de $\Omega$, en unités de $\omega_0$ et de $\dfrac{F_0}{m\,\omega_0^2}$, pour $\gamma = 0.1\,\omega_0$ (couleur solide), $\gamma = 0.25\,\omega_0$ (en pointillés) et $\gamma = 0.5\,\omega_0$ (rouge)"}

:::dimostrazione
L’intégrale générale est la somme de l’intégrale générale de l’équation homogène et d’une solution particulière. La première tend vers zéro comme $t \to +\infty$, parce que l’oscillateur amorti a $x(t) \to 0$ ; donc chaque solution tend à la solution particulière, qui est recherchée dans la forme $x_r = A\cos(\Omega t - \delta)$. Suppression et collecte d’un produit obtenu
$$
A\big[ (\omega_0^2 - \Omega^2)\cos(\Omega t - \delta) - 2\gamma\Omega\sin(\Omega t - \delta) \big] = \frac{F_0}{m}\cos\Omega t .
$$
On écrit $\cos\Omega t = \cos\big( (\Omega t - \delta) + \delta \big)$ et se développe ; on obtient les coefficients de $\cos(\Omega t - \delta)$ et de $\sin(\Omega t - \delta)$
$$
\begin{cases}
A\,(\omega_0^2 - \Omega^2) = \dfrac{F_0}{m}\cos\delta \\[6pt]
2\gamma\Omega\,A = \dfrac{F_0}{m}\sin\delta
\end{cases}
$$
Le quotient des deux équations donne $\tan\delta$, et la somme de leurs carrés donne $A^2\big[ (\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2 \big] = \dfrac{F_0^2}{m^2}$, d’où l’expression de $A(\Omega)$.

Le maximum de $A$ est obtenu au point minimum de la fonction $\Omega \mapsto (\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2$. Sa dérivée est $4\Omega\,(\Omega^2 - \omega_0^2 + 2\gamma^2)$, qui pour $\Omega > 0$ disparaît seulement à $\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2}$, à condition que le radican soit positif, c’est-à-dire $\gamma < \dfrac{\omega_0}{\sqrt{2}}$. La dérivée est négatif avant $\Omega_r$ et positif après, donc $\Omega_r$ est un point minimum. Substituer $\Omega_r$ on obtient $(\omega_0^2 - \Omega_r^2)^2 + 4\gamma^2\Omega_r^2 = 4\gamma^4 + 4\gamma^2(\omega_0^2 - 2\gamma^2) = 4\gamma^2(\omega_0^2 - \gamma^2)$, d’où la valeur de $A(\Omega_r)$.
:::
::::

## Travail, énergie cinétique et potentiel

::::teorema{#teorema-energia-cinetica titolo="Théorème de l’énergie cinétique"}
Soit $T = \dfrac{1}{2}\,m\,v_P^2$ soit l’**énergie cinétique** de la particule et que $\Pi = \vec{F} \cdot \vec{v}_P$ soit la **puissance** de la force. Puis à chaque instant
$$
\frac{dT}{dt} = \Pi ,
$$
et intégration entre deux instants $t_1$ et $t_2$
$$
T(t_2) - T(t_1) = L ,
\qquad
L = \int_{t_1}^{t_2} \vec{F} \cdot \vec{v}_P\,dt = \int_{\gamma} \vec{F} \cdot d\vec{r} ,
$$
où $L$ est le **travail** effectué par la force le long de l’arc de la trajectoire $\gamma$ parcourue entre les deux instants. Le théorème relie le changement de vitesse au travail, donc il donne la vitesse sans intégrer l’équation du mouvement, chaque fois que le travail peut être calculé au préalable. Si une réaction de liaison agit également sur la particule, son travail doit également être inclus.

:::dimostrazione
On distingue $T = \dfrac{1}{2}\,m\,\vec{v}_P \cdot \vec{v}_P$ par rapport au temps :
$$
\frac{dT}{dt} = m\,\vec{v}_P \cdot \dot{\vec{v}}_P = \vec{v}_P \cdot m\,\vec{a}_P .
$$
Par l’équation fondamentale $m\,\vec{a}_P = \vec{F}$, donc $\dfrac{dT}{dt} = \vec{F} \cdot \vec{v}_P = \Pi$. En intégrant entre $t_1$ et $t_2$, on obtient $T(t_2) - T(t_1) = \displaystyle\int_{t_1}^{t_2}\Pi\,dt$. Comme $\vec{v}_P\,dt = d\vec{r}$ est le déplacement élémentaire le long de la trajectoire, l’intégrale s’écrit comme une intégrale curviligne de $\vec{F}$ le long de $\gamma$.
:::
::::

:::definizione{#forze-conservative titolo="Forces conservatives, potentiel et énergie potentielle"}
Une force de position $\vec{F} = \vec{F}(P)$ est dite **conservative** s’il existe une fonction scalaire $U(P)$, appelée **potentiel**, telle que
$$
\vec{F} = \operatorname{grad} U .
$$
L’**énergie potentielle** vaut $V = -U$. Dans tout le cours de mécanique rationnelle, on adopte la convention suivante. Le potentiel est $U$ et l’énergie potentielle est son opposé. Les deux cas qui apparaissent dans presque tous les problèmes sont le poids et le ressort :
$$
U_{\text{poids}} = -m g\,y_P ,
\qquad
U_{\text{ressort}} = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 ,
$$
où $y_P$ est la hauteur de la particule, $\ell$ est la longueur du ressort et $\ell_0$ sa longueur de repos. Le travail d’une force conservative le long d’un arc allant de $P_1$ à $P_2$ vaut $L = U(P_2) - U(P_1)$. Il ne dépend donc que des extrémités et se calcule en évaluant le potentiel en ces deux points, sans calculer d’intégrale curviligne. Pour un ressort de longueur de repos constante $k = 100\,\mathrm{N/m}$ et zéro, étiré de $0$ à $0.20\,\mathrm{m}$, le travail est $-\dfrac{1}{2} \cdot 100 \cdot 0.04 = -2\,\mathrm{J}$.
:::

::::teorema{#conservazione-energia titolo="Conservation de l’énergie mécanique"}
Soit la particule être soumise à des forces conservatives de potentiel $U$ et, si elle est liaison, à une réaction de liaison de puissance zéro. Alors l’**énergie mécanique**
$$
E = T + V = \frac{1}{2}\,m\,v_P^2 - U(P)
$$
reste constante au cours du mouvement. L’égalité $T + V = E$ est une **intégrale première** : il relie la vitesse à la position, donc il donne la vitesse à chaque point atteint par le mouvement une fois que $E$ est connu à partir des données initiales.

:::dimostrazione
Par le théorème de l’énergie cinétique $\dfrac{dT}{dt} = \vec{F} \cdot \vec{v}_P + \vec{\Phi} \cdot \vec{v}_P$ et par l’hypothèse $\vec{\Phi} \cdot \vec{v}_P = 0$. La force est conservatrice, donc $\vec{F} = \operatorname{grad} U$ et, par la règle de la chaîne,
$$
\vec{F} \cdot \vec{v}_P = \operatorname{grad} U \cdot \vec{v}_P = \frac{d}{dt}\,U\big( P(t) \big) .
$$
Par conséquent, $\dfrac{d}{dt}(T - U) = 0$, c’est-à-dire $T - U = T + V$ est constant.
:::
::::

:::osservazione{#reazioni-lisce titolo="Quand la puissance de la réaction de liaison est-elle nulle ?"}
Si la liaison est **lisse et fixe**, la réaction $\vec{\Phi}$ est orthogonale à la courbe ou à la surface de liaison, alors que la vitesse est tangente à elle ; donc $\vec{\Phi} \cdot \vec{v}_P = 0$ et l’hypothèse du théorème de conservation est satisfaite. Il en va de même pour une corde de caractères tat-extensible fixée à une extrémité, car la tension est dirigée le long de la corde et la vitesse de la particule est orthogonale à elle. Avec une liaison mobile, ou avec friction, la puissance de la réaction n’est généralement pas nulle.
:::

## Mouvements conservatifs à une dimension

Lorsque la particule se déplace sur une droite ou sur une courbe assignée et que les forces sont conservatrices, la conservation de l’énergie suffit pour décrire le mouvement sans intégrer l’équation différentielle.

::::teorema{#moto-unidimensionale titolo="Étude d’un mouvement conservatif à une dimension"}
Laisser une particule de masse $m$ être limitée à l’axe $x$ par une liaison sans frottement, fixe et bilatérale, sous réserve de la force $F(x)\,\hat{\imath}$ avec l’énergie potentielle $V(x)$, soit $F = -V'(x)$. À partir des données initiales $x_0$ et $v_0$ on calcule $E = \dfrac{1}{2}\,m\,v_0^2 + V(x_0)$ et il tient que
$$
\frac{1}{2}\,m\,\dot{x}^2 = E - V(x) .
$$
Puis les faits suivants sont valables.

- Le mouvement se déroule dans le jeu $\{ x : V(x) \leq E \}$, et la particule reste dans le composant connecté qui contient $x_0$.
- Les configurations **équilibre** sont les solutions de $V'(x) = 0$ : si $x_0$ est l’une d’entre elles et $v_0 = 0$, le mouvement est reposé.
- Un point $\bar{x}$ avec $V(\bar{x}) = E$ et $V'(\bar{x}) \neq 0$ est un **point de rebroussement** : la particule arrive là avec une vitesse zéro et retourne en arrière.
- Si $x_0$ se situe entre deux points de virage $x_1 < x_2$ et $V(x) < E$ pour $x_1 < x < x_2$, le mouvement est périodique entre $x_1$ et $x_2$.

::grafico{f="x^4/4-x^2/2;-0.1;0.4" punti="-1.332,-0.1;-0.4748,-0.1;0.4748,-0.1;1.332,-0.1;-1.6163,0.4;1.6163,0.4" xmin=-2 xmax=2 ymin=-0.55 ymax=0.85 nomi="x,V" titolo="Énergie potentielle avec deux puits : au niveau $E = -0.1$ le mouvement est périodique dans l’un des deux puits, au niveau $E = 0.4$ il traverse l’origine et oscille entre les deux points de retournement extrêmes"}

:::dimostrazione
La force est conservatrice avec le potentiel $U = -V$, et la réaction de la liaison sans frottement et fixe a une puissance nulle ; par conséquent, par la conservation de l’énergie mécanique, $\dfrac{1}{2}\,m\,\dot{x}^2 + V(x) = E$, qui est la relation de la proposition.

Le côté gauche est non négatif, donc $V(x) \leq E$ à chaque position atteinte par le mouvement, donc le mouvement a lieu dans le jeu indiqué. La fonction $t \mapsto x(t)$ est continue, donc son image est un intervalle, et un tel intervalle contient $x_0$ : la particule reste dans la composante connectée de $x_0$.

Si $V'(x_0) = 0$ et $v_0 = 0$, la fonction constante $x(t) = x_0$ satisfait l’équation $m\,\ddot{x} = -V'(x)$ et les données initiales ; par l’unicité de la solution, c’est le mouvement recherché.

Soit $\bar{x}$ soit tel que $V(\bar{x}) = E$ et $V'(\bar{x}) \neq 0$, et que $\bar{t}$ soit un instant auquel $x(\bar{t}) = \bar{x}$. De la relation énergétique, il s’ensuit que $\dot{x}(\bar{t}) = 0$ et de l’équation de mouvement que $m\,\ddot{x}(\bar{t}) = -V'(\bar{x}) \neq 0$. $\bar{t}$ est donc un point de strict maximum ou minimum pour $x(t)$, donc la particule inverse la direction du mouvement.

Dans le dernier cas, tant que $x$ se trouve entre $x_1$ et $x_2$, on a $\dot{x} \neq 0$ et la direction du mouvement ne change pas ; d’où la particule atteint l’un des deux paramètres dans un temps fini, parce que la vitesse a un module minimum positif sur chaque intervalle fermé contenu dans $(x_1, x_2)$, il inverse le mouvement et par unicité il retrace symétriquement le chemin. Le mouvement est donc périodique.
:::
::::

:::teorema{#periodo-unidimensionale titolo="Période d’un mouvement à une dimension"}
Selon les hypothèses du point précédent, avec des points de retournement consécutifs $x_1$ et $x_2$, la période est égale à
$$
T = \sqrt{2m}\,\int_{x_1}^{x_2} \frac{dx}{\sqrt{E - V(x)}} .
$$
La formule suit la relation énergétique : on obtient $\dot{x} = \sqrt{\dfrac{2}{m}\big( E - V(x) \big)}$ sur l’étirement dans lequel la particule va de $x_1$ à $x_2$, on sépare les variables et on intègre ; le temps de retour est égal à celui du trajet vers l’extérieur, donc la période est le double de l’intégrale entre $x_1$ et $x_2$ de la réciproque de la vitesse. Pour $V = \dfrac{1}{2}\,k\,x^2$ et $E = \dfrac{1}{2}\,k\,A^2$, l’intégrale est calculée avec la substitution $x = A\sin\vartheta$ et rend $T = 2\pi\sqrt{\dfrac{m}{k}}$, c’est-à-dire la période de l’oscillateur harmonique.
:::

:::attenzione
Un point tournant où $V'$ disparaît aussi bien n’est pas atteint dans un temps fini. Par exemple $V(x) = -\dfrac{1}{2}\,k\,x^2$ et $E = 0$, avec les données initiales $x_0 < 0$ et $v_0 = \sqrt{\dfrac{k}{m}}\,|x_0|$ vers l’origine. L’équation énergétique donne $\dot{x} = \sqrt{\dfrac{k}{m}}\,|x|$, dont la solution est $x(t) = x_0\,e^{-\sqrt{k/m}\,t}$, qui tend vers zéro sans disparaître à un instant fini. Le maximum de l’énergie potentielle n’est donc atteint que de façon asymptotique, et le mouvement n’est pas périodique.
:::

## Point matériel astreint à se déplacer sur une courbe ou une surface sans frottement

:::richiamo{titolo="Référentiel intrinsèque et composants de l’accélération"}
Soit $s$ soit la longueur de l’arc sur une courbe régulière et que $\hat{t}$ soit le vecteur de l’unité tangente, $\hat{n}$ le vecteur principal de l’unité normale et $\varrho$ le rayon de courbure. Alors
$$
\vec{v}_P = \dot{s}\,\hat{t} ,
\qquad
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\varrho}\,\hat{n} ,
$$
et le vecteur binormal est $\hat{b} = \hat{t} \wedge \hat{n}$. Voir le sujet sur la cinématique d’une particule et les mouvements relatifs.

::grafico{f="0.18*x^2" legenda=0 uguale=1 vettori="2,0.72,3.22,1.59;2,0.72,1.125,1.936,n" etichette="2.98,1.0,t" punti="2,0.72,pieno,P" xmin=-3.2 xmax=4.0 ymin=-0.6 ymax=2.4 titolo="Vécteur d’unité Tangent $\hat{t}$ et principal vecteur unitaire normale $\hat{n}$ au point $P$ d’une courbe plane"}
:::

::::teorema{#equazioni-intrinseche titolo="Équations du mouvement en coordonnées intrinsèques"}
Laisser une particule de masse $m$ être limitée à une courbe lisse et fixe, sous réserve de la force attribuée $\vec{F}$ et de la réaction $\vec{\Phi}$. Comme la liaison est lisse, $\vec{\Phi}$ est orthogonale à la courbe, donc $\vec{\Phi} \cdot \hat{t} = 0$, et projetant l’équation fondamentale sur le référentiel intrinsèque on obtient
$$
\begin{cases}
m\,\ddot{s} = \vec{F} \cdot \hat{t} \\[4pt]
m\,\dfrac{\dot{s}^2}{\varrho} = \vec{F} \cdot \hat{n} + \vec{\Phi} \cdot \hat{n} \\[4pt]
0 = \vec{F} \cdot \hat{b} + \vec{\Phi} \cdot \hat{b}
\end{cases}
$$
La première équation contient le seul inconnu $s(t)$, donc elle détermine le mouvement ; les deux autres donnent alors la réaction de liaison, une fois que la loi du mouvement est connue. La première équation est donc l’**équation du mouvement sans les réactions de liaison** et les deux autres sont les **équations des réactions de liaison**.

::grafico{f="0.18*x^2" legenda=0 uguale=1 vettori="2,0.72,2,-0.38,mg;2,0.72,1.125,1.936,Φ" punti="2,0.72,pieno,P" xmin=-3.2 xmax=4.0 ymin=-0.9 ymax=2.4 titolo="Particules limitées à un guide lisse : le poids $m g$ et la réaction $\vec{\Phi}$, orthogonale au guide"}

:::dimostrazione
L’équation fondamentale pour la particule contrainte est $m\,\vec{a}_P = \vec{F} + \vec{\Phi}$. On remplace l’expression intrinsèque de l’accélération et multiplie scalairement par les trois vecteurs unitaires du référentiel, qui sont orthonormaux. La composante tangentielle de l’accélération est $\ddot{s}$, la composante normale est $\dfrac{\dot{s}^2}{\varrho}$ et la composante binormale est zéro ; la composante tangentielle de $\vec{\Phi}$ est zéro par l’hypothèse d’une liaison sans frottement. On obtient ainsi les trois équations de l’énoncé.
:::
::::

:::osservazione{#distacco titolo="Liaison unilatérale et perte de contact"}
Une liaison **unilatéral**, telle qu’un appui ou un guide qui pousse d’un seul côté, exerce une réaction avec un composant normal du signe assigné : si la surface ne peut pousser que la particule, le composant de $\vec{\Phi}$ le long de la normale extérieure est non négatif. On procède ensuite en deux étapes : on résout le problème comme si la liaison était bilatérale, puis on impose la condition de signe à la réaction trouvée. L’instant où la réaction disparaît est l’instant de **Détachement**, et après celui-ci le mouvement continue en mouvement libre, avec les données initiales données par la position et la vitesse à l’instant du détachement.
:::

## Le pendule simple et le plan incliné

::::teorema{#pendolo-semplice titolo="Pendule simple"}
Une particule de masse $m$ s’accroche à une corde de longueur $\ell$ inextensible, fixée à $O$, et se déplace dans le plan vertical $Oxy$. Soit $\vartheta$ soit l’angle que la corde fait avec la verticale vers le bas. Après élimination de la réaction de liaison, l’équation du mouvement s’écrit
$$
\ddot{\vartheta} + \frac{g}{\ell}\sin\vartheta = 0 ,
$$
l’énergie mécanique $E = \dfrac{1}{2}\,m\,\ell^2\,\dot{\vartheta}^2 - m g \ell\cos\vartheta$ est constante et la tension de la corde égale
$$
\Phi = m g\cos\vartheta + m\,\ell\,\dot{\vartheta}^2 .
$$
Si la particule commence à se reposer à l’angle $\vartheta_0 < \pi$, alors $\ell^2\dot{\vartheta}^2 = 2 g \ell\,(\cos\vartheta - \cos\vartheta_0)$ et la tension est égale à $\Phi = m g\,(3\cos\vartheta - 2\cos\vartheta_0)$ ; au point le plus bas $\Phi = m g\,(3 - 2\cos\vartheta_0)$, qui pour $\vartheta_0 = \dfrac{\pi}{2}$ est égale à $3 m g$.

::struttura{nodi="O,0,3;P,1.491,0.869" catene="O-P" vincoli="O,cerniera,90" tratteggi="0,3 0,0.3" forze="P,0,-1,mg" reazioni="P,-0.52,0.74,Φ" etichette="0.33,2.35,ϑ" quote="O,P,ℓ,-0.5" punti="1.491,0.869" titolo="Pendule simple : la tension $\vec{\Phi}$ est dirigée le long de la corde vers $O$ et le poids a un composant tangentiel $-m g\sin\vartheta$"}

:::dimostrazione
La corde est tendue et inextensible, d’où les mouvements de la particule sur le cercle du centre $O$ et rayon $\ell$, avec la longueur d’arc $s = \ell\,\vartheta$ et rayon de courbure $\varrho = \ell$. Le vecteur unitaire tangente, orienté vers l’augmentation de $\vartheta$, a la composante $-\sin\vartheta$ le long de la verticale vers le bas, donc $\vec{F} \cdot \hat{t} = -m g\sin\vartheta$ ; le principal vecteur unitaire normale est dirigé de $P$ vers $O$, et la composante du poids le long de celui-ci est $-m g\cos\vartheta$, tandis que la tension est $\Phi$, positive parce que la corde tire vers $O$.

La première équation intrinsèque donne $m\,\ell\,\ddot{\vartheta} = -m g\sin\vartheta$, c’est-à-dire l’équation de l’énoncé. La seconde donne
$$
m\,\frac{\ell^2\dot{\vartheta}^2}{\ell} = \Phi - m g\cos\vartheta ,
$$
d’où l’expression de la tension. Le poids est conservatif avec le potentiel $U = -m g\,y_P = m g \ell\cos\vartheta$ et la tension a une puissance nulle, d’où la conservation de l’énergie mécanique. Imposer $\dot{\vartheta} = 0$ à $\vartheta_0$ on obtient $E = -m g \ell\cos\vartheta_0$ et en remplaçant dans la intégrale première trouve $\ell^2\dot{\vartheta}^2 = 2 g \ell\,(\cos\vartheta - \cos\vartheta_0)$. Substituer cette expression à la tension que l’on obtient $\Phi = m g\cos\vartheta + 2 m g\,(\cos\vartheta - \cos\vartheta_0) = m g\,(3\cos\vartheta - 2\cos\vartheta_0)$.
:::
::::

:::osservazione{#piccole-oscillazioni-pendolo titolo="Petites oscillations du pendule"}
Pour $|\vartheta|$ petit, on remplace $\sin\vartheta$ par $\vartheta$, parce que l’expansion Taylor donne $\sin\vartheta = \vartheta + o(\vartheta^2)$, et l’équation du pendule devient celle de l’oscillateur harmonique
$$
\ddot{\vartheta} + \frac{g}{\ell}\,\vartheta = 0 ,
\qquad
T = 2\pi\sqrt{\frac{\ell}{g}} .
$$
La période des petites oscillations ne dépend ni de l’amplitude ni de la masse. Un pendule de longueur $1.00\,\mathrm{m}$ a $T = 2.01\,\mathrm{s}$. Pour les amplitudes qui ne sont pas petites, la période croît avec l’amplitude et est calculée avec la formule pour la période d’un mouvement unidimensionnel, ce qui conduit dans ce cas à une intégrale elliptique.
:::

:::esempio{#piano-inclinato titolo="Point matériel sur un plan incliné sans frottement"}
Une particule de masse $m$ glisse sur un plan incliné lisse et fixe, ce qui rend l’angle $\alpha$ avec l’horizontale. On prend l’abscisse $\sigma$ le long de la droite de pente la plus raide, augmentant vers le bas. Le poids a un composant tangentiel $m g\sin\alpha$ et un composant normal $-m g\cos\alpha$, d’où les équations intrinsèques donnent
$$
m\,\ddot{\sigma} = m g\sin\alpha ,
\qquad
\Phi = m g\cos\alpha ,
$$
parce que la trajectoire est rectiligne et que le terme centripète est zéro. Le mouvement est donc uniformément accéléré avec l’accélération $g\sin\alpha$, et à partir du repos la particule voyage l’étirement $d$ dans un temps $\sqrt{\dfrac{2 d}{g\sin\alpha}}$ atteignant la vitesse $\sqrt{2 d g\sin\alpha}$. Avec $d\sin\alpha = h$, c’est-à-dire avec une différence de hauteur $h$, la vitesse est $\sqrt{2 g h}$, la même valeur obtenue par la conservation de l’énergie mécanique et qui ne dépend pas de l’inclinaison.

::struttura{linee="0,0 4,3 4,0 0,0" punti="2,1.5,P" forze="2 1.5,0,-1,mg" reazioni="2 1.5,-0.6,0.8,Φ" etichette="0.95,0.26,α" quote="0 0,4 3,d,-0.75" riferimento=0 titolo="Particule sur un plan incliné lisse : le poids $m g$ et la réaction $\vec{\Phi}$, normale au plan"}

:::

## Mouvements à force centrale

:::definizione{#moto-centrale titolo="Mouvement à force centrale"}
Le mouvement d’un point matériel $P$ est dit **central** de centre $O$ si la force est à chaque instant parallèle à $P - O$, c’est-à-dire
$$
\vec{F} = f(P)\,\hat{u}_r ,
\qquad
\hat{u}_r = \frac{P - O}{|P - O|} ,
$$
avec $f < 0$ si la force est attractive et $f > 0$ si elle est répulsive. Parmi les forces centrales figurent la force gravitationnelle $f = -\dfrac{G M m}{r^2}$, la force de Coulomb et la force élastique $f = -k\,r$ d’un ressort de longueur à vide nulle dont une extrémité est fixée en $O$. Le mouvement central est le modèle des mouvements planétaires et, plus généralement, du mouvement de deux corps qui s’attirent mutuellement.
:::

::::teorema{#velocita-areolare titolo="Moment cinétique et vitesse aréolaire dans un mouvement central"}
Dans un mouvement central avec le centre $O$, le moment cinétique $\vec{K}_O = (P - O) \wedge m\,\vec{v}_P$ est constante. Par conséquent, les faits suivants sont valables.

- Si $\vec{K}_O \neq \vec{0}$, le mouvement est plan et se déroule dans le plan par $O$ orthogonal à $\vec{K}_O$.
- Dans les coordonnées polaires $(r, \vartheta)$ de ce plan, la quantité $c = r^2\,\dot{\vartheta}$ est constante et $|\vec{K}_O| = m\,|c|$.
- La **vitesse aréolaire**, c’est-à-dire la dérivée par rapport au temps de l’aire balayée par le vecteur de position, est égal à $\dfrac{c}{2}$ et est constant : c’est la deuxième loi de Kepler.

:::dimostrazione
On distingue le moment cinétique par rapport au temps :
$$
\frac{d\vec{K}_O}{dt} = \vec{v}_P \wedge m\,\vec{v}_P + (P - O) \wedge m\,\vec{a}_P = (P - O) \wedge \vec{F} .
$$
Le premier terme de la somme est zéro car il est le produit vectoriel de deux vecteurs parallèles. La seconde est zéro parce que la force est parallèle à $P - O$, le mouvement étant central. Par conséquent, $\vec{K}_O$ est constant.

Soit $\vec{K}_O \neq \vec{0}$. De la définition il s’ensuit que $(P - O) \cdot \vec{K}_O = 0$ à chaque instant, donc $P$ appartient toujours au plan par l’orthogonale $O$ au vecteur constant $\vec{K}_O$. Dans les coordonnées polaires de ce plan $\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta$, donc
$$
\vec{K}_O = r\,\hat{u}_r \wedge m\,( \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ) = m\,r^2\,\dot{\vartheta}\,\hat{k} ,
$$
et la constance de $\vec{K}_O$ est équivalente à celle de $c = r^2\dot{\vartheta}$. Enfin, l’aire balayée entre les instants $t$ et $t + dt$ est celle du secteur du rayon $r$ et de l’angle $d\vartheta$, c’est-à-dire $dA = \dfrac{1}{2}\,r^2\,d\vartheta$ jusqu’à infinitésimaux de l’ordre supérieur ; diviser par $dt$ on obtient $\dot{A} = \dfrac{1}{2}\,r^2\,\dot{\vartheta} = \dfrac{c}{2}$.
:::
::::

::::teorema{#formula-di-binet titolo="Formule de Binet"}
Laisser un mouvement central plan avec $c = r^2\dot{\vartheta} \neq 0$ et le jeu $u = \dfrac{1}{r}$, considéré comme une fonction de $\vartheta$. Puis la composante radiale de la force est égale
$$
f = -m\,c^2\,u^2\left( \frac{d^2 u}{d\vartheta^2} + u \right) .
$$
La formule est utilisée dans le problème inverse : étant donné l’orbite $r = r(\vartheta)$, elle donne la force qui la produit, sans passer par la loi du mouvement. Pour une orbite circulaire de rayon $r_0$ on a la constante $u = \dfrac{1}{r_0}$, donc $f = -\dfrac{m\,c^2}{r_0^3}$, qui avec $c = r_0\,v$ réduit à $f = -\dfrac{m\,v^2}{r_0}$, la force centripète bien connue.

:::dimostrazione
L’accélération radiale en coordonnées polaires est $a_r = \ddot{r} - r\,\dot{\vartheta}^2$ et la force est radiale, donc $f = m\,(\ddot{r} - r\,\dot{\vartheta}^2)$. À partir de $c = r^2\dot{\vartheta}$, il s’ensuit que $\dot{\vartheta} = c\,u^2$. On distingue $r = \dfrac{1}{u}$ par rapport au temps d’utilisation de $\dfrac{d}{dt} = \dot{\vartheta}\,\dfrac{d}{d\vartheta}$ :
$$
\dot{r} = -\frac{1}{u^2}\,\frac{du}{d\vartheta}\,\dot{\vartheta} = -c\,\frac{du}{d\vartheta} ,
$$
$$
\ddot{r} = -c\,\frac{d^2u}{d\vartheta^2}\,\dot{\vartheta} = -c^2\,u^2\,\frac{d^2u}{d\vartheta^2} .
$$
En outre, $r\,\dot{\vartheta}^2 = \dfrac{1}{u}\,c^2u^4 = c^2u^3$. Substituer à l’expression de $f$ on obtient
$$
f = m\left( -c^2u^2\,\frac{d^2u}{d\vartheta^2} - c^2u^3 \right) = -m\,c^2\,u^2\left( \frac{d^2u}{d\vartheta^2} + u \right) .
$$
:::
::::

:::osservazione{#orbite-kepleriane titolo="Orbites képlériennes"}
Pour la force Newtonienne $f = -\dfrac{\mu\,m}{r^2}$ la formule de Binet donne $\dfrac{d^2u}{d\vartheta^2} + u = \dfrac{\mu}{c^2}$, qui est l’équation de l’oscillateur harmonique avec un terme de forçage constant. Son intégrale générale est
$$
u = \frac{\mu}{c^2} + C\cos(\vartheta - \vartheta_0) ,
\qquad\text{c’est-à-dire}\qquad
r = \frac{p}{1 + e\cos(\vartheta - \vartheta_0)} ,
\qquad
p = \frac{c^2}{\mu} ,
\qquad
e = \frac{C\,c^2}{\mu} .
$$
L’orbite est donc un conique avec un focus au centre de la force, et c’est une ellipse pour $e < 1$, une parabole pour $e = 1$ et une hyperbole pour $e > 1$ : c’est la première loi de Kepler. Pour l’orbite circulaire du rayon $r_0$, la vitesse est $\sqrt{\dfrac{\mu}{r_0}}$ et la période est $2\pi\sqrt{\dfrac{r_0^3}{\mu}}$, donc $\dfrac{T^2}{r_0^3}$ a la même valeur pour toutes les orbites circulaires autour du même centre : c’est la troisième loi de Kepler.

::grafico{curve="cos(t)/(1+0.5*cos(t)),sin(t)/(1+0.5*cos(t)),0,6.283" uguale=1 vettori="0,0,-0.667,1.1547,r" punti="0,0,pieno,O;-0.667,1.1547,pieno,P" xmin=-2.3 xmax=1.3 ymin=-1.5 ymax=1.5 titolo="Orbite elliptique $r = \dfrac{p}{1 + e\cos\vartheta}$ avec $e = \dfrac{1}{2}$ et focalisation au centre de la force $O$"}

:::

## Dynamique relative et forces apparentes

:::richiamo{#teorema-di-coriolis titolo="Théorème de composition des accélérations"}
Soit $(O; x, y, z)$ soit un référentiel fixe et $(\Omega; \xi, \eta, \zeta)$ un référentiel mobile avec une vitesse angulaire $\vec{\omega}$. Ensuite, l’accélération absolue d’un point $P$ se décompose comme suit :
$$
\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c ,
\qquad
\vec{a}_\tau = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) ,
\qquad
\vec{a}_c = 2\,\vec{\omega} \wedge \vec{v}_r ,
$$
où $\vec{a}_\tau$ est l’accélération du transport, $\vec{a}_r$ la relative et $\vec{a}_c$ la Coriolis la. Voir le sujet sur la cinématique d’une particule et les mouvements relatifs.
:::

::::teorema{#forze-apparenti titolo="Équation du mouvement dans un référentiel non galiléen"}
Soit $(\Omega; \xi, \eta, \zeta)$ soit un référentiel en mouvement par rapport à un référentiel inertiel, avec une vitesse angulaire $\vec{\omega}$. Puis le mouvement relatif d’une particule de masse $m$ soumise à la force $\vec{F}$ satisfait
$$
m\,\vec{a}_r = \vec{F} + \vec{F}_\tau + \vec{F}_c ,
\qquad
\vec{F}_\tau = -m\,\vec{a}_\tau ,
\qquad
\vec{F}_c = -m\,\vec{a}_c = -2m\,\vec{\omega} \wedge \vec{v}_r .
$$
Les deux vecteurs ajoutés sont les **force d’inertie d’entraînement** et les **Force de Coriolis**, appelés forces apparentes, parce qu’ils ne décrivent pas les actions d’autres corps et ne apparaissent que dans un référentiel non inertiel. Dans le référentiel mobile, l’équation fondamentale se tient donc dans la même forme, à condition que les forces apparentes soient ajoutées aux vraies.

Si $\Omega$ est fixe, $\vec{\omega}$ est constant et parallèle à un axe fixe, la force d’inertie d’entraînement se réduit à **force centrifuge** $m\,\omega^2\,\vec{d}$, où $\vec{d}$ est le vecteur passant de l’axe de rotation à $P$, orthogonale à l’axe. Une telle force est conservative avec le potentiel $U_c = \dfrac{1}{2}\,m\,\omega^2 d^2$, donc dans les problèmes sur les guides tournant à vitesse angulaire constante l’énergie mécanique relative, calculée avec le potentiel total $U + U_c$, est conservée. La force de Coriolis a une puissance nulle dans le mouvement relatif, car elle est orthogonale à $\vec{v}_r$.

:::dimostrazione
Dans le référentiel inertiel $m\,\vec{a}_a = \vec{F}$ tient. Par le théorème sur la composition des accélérations $\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c$, donc
$$
m\,\vec{a}_r = \vec{F} - m\,\vec{a}_\tau - m\,\vec{a}_c ,
$$
C’est la proposition. Si $\Omega$ est sur l’axe de rotation et $\vec{\omega}$ est constant, alors $\vec{a}_\Omega = \vec{0}$ et $\dot{\vec{\omega}} = \vec{0}$, donc $\vec{a}_\tau = \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big)$. On décompose $P - \Omega = \vec{d} + \vec{z}$ avec $\vec{z}$ parallèle à $\vec{\omega}$ et $\vec{d}$ orthogonale ; le produit double croix donne $\vec{\omega} \wedge (\vec{\omega} \wedge \vec{d}) = -\omega^2\,\vec{d}$, parce que $\vec{\omega} \wedge \vec{z} = \vec{0}$. Donc $-m\,\vec{a}_\tau = m\,\omega^2\,\vec{d}$.

Cette force a la direction de $\vec{d}$ et du module $m\,\omega^2 d$, et le gradient de $\dfrac{1}{2}\,m\,\omega^2 d^2$ par rapport à la position est de $m\,\omega^2\,\vec{d}$ ; par conséquent, la force centrifuge est conservative avec ce potentiel. Enfin $\vec{F}_c \cdot \vec{v}_r = -2m\,(\vec{\omega} \wedge \vec{v}_r) \cdot \vec{v}_r = 0$, parce que le produit vectoriel est orthogonal à $\vec{v}_r$.
:::
::::

:::osservazione{#deviazione-verso-oriente titolo="Déviation vers l’est"}
Le référentiel terrestre tourne avec la vitesse angulaire $\omega_T = 7.29 \cdot 10^{-5}\,\mathrm{rad/s}$, donc il n’est pas inertiel. La force centrifuge ajoute à l’attraction gravitationnelle et donne le poids effectif, avec la valeur de $g$ mesurée à l’endroit. La force de Coriolis produit des effets qui dépendent de la vitesse : une particule qui tombe d’une hauteur $h_0$ à l’équateur touche le sol déplacé vers l’est par
$$
d = \frac{\omega_T\,g\,t_c^3}{3} = \frac{2\sqrt{2}}{3}\,\omega_T\,\sqrt{\frac{h_0^3}{g}} ,
\qquad
t_c = \sqrt{\frac{2 h_0}{g}} ,
$$
qui pour $h_0 = 100\,\mathrm{m}$ est $2.2\,\mathrm{cm}$. Le même terme explique la rotation lente du plan d’oscillation du pendule de Foucault.
:::
