---
titolo: "Oscillations et mouvement harmonique"
sommario: "Le mouvement harmonique simple se reconnaît à l’équation $\\ddot{x} = -\\omega^2 x$. Calcul de la période et de l’énergie d’un oscillateur à ressort et de différents pendules. Effets de l’amortissement et d’une excitation extérieure sur la résonance."
---

## Mouvement périodique et mouvement harmonique simple

:::definizione{#moto-periodico titolo="Mouvement périodique, période et fréquence"}
Un mouvement est dit **périodique** s’il existe une durée $T > 0$ telle que, pour tout instant $t$, la position et la vitesse à l’instant $t + T$ coïncident avec celles à l’instant $t$. La plus petite durée $T$ vérifiant cette propriété est la **période**. Le nombre de cycles complets par unité de temps est la **fréquence**
$$
f = \frac{1}{T} ,
$$
qui s’exprime en hertz ($1\,\mathrm{Hz} = 1\,\mathrm{s^{-1}}$). On détermine la période et la fréquence en comptant les oscillations. Par exemple, si un pendule effectue $30$ oscillations complètes en $45\,\mathrm{s}$, alors $T = 1{,}5\,\mathrm{s}$ et $f = 0{,}67\,\mathrm{Hz}$.
:::

:::definizione{#moto-armonico-semplice titolo="Mouvement harmonique simple"}
Une particule se déplaçant le long de l’axe $x$ effectue un **mouvement harmonique simple** si sa position en fonction du temps s’écrit
$$
x(t) = A\cos(\omega t + \varphi) ,
$$
avec les constantes $A > 0$, $\omega > 0$ et $\varphi \in \mathbb{R}$. Le nombre $A$ est l’**amplitude**, c’est-à-dire la distance maximale entre la particule et sa position d’équilibre $x = 0$. On note $\omega$ la **pulsation**, exprimée en $\mathrm{rad/s}$. L’argument $\omega t + \varphi$ est la phase et $\varphi$ la phase initiale. Comme le cosinus a la période $2\pi$, le mouvement est périodique avec
$$
T = \frac{2\pi}{\omega}, \qquad f = \frac{\omega}{2\pi} .
$$
La particule oscille entre $x = -A$ et $x = A$. Une expression écrite en termes de sinus décrit le même mouvement avec une phase initiale différente, parce que $\sin\alpha = \cos\left(\alpha - \dfrac{\pi}{2}\right)$. Pour $x(t) = 0{,}20\cos(5t)\,\mathrm{m}$, nous lisons $A = 0{,}20\,\mathrm{m}$ et $\omega = 5\,\mathrm{rad/s}$, donc $T = \dfrac{2\pi}{5}\,\mathrm{s} = 1{,}26\,\mathrm{s}$.

::grafico{f="2*cos(pi*x/2)" asintoti="y=2;y=-2" punti="0,2,pieno;4,2,pieno;8,2,pieno" segmenti="0,2.5,4,2.5;8.4,0,8.4,2" etichette="1.8,2.75,T;8.5,0.9,A" xmin=-0.6 xmax=9 ymin=-2.8 ymax=3.2 nomi="t,x" titolo="Position en fonction du temps $x(t) = A\cos(\omega t)$ avec $A = 2$ et $T = 4$ : le graphique se situe entre $-A$ et $A$ et se répète de façon identique après chaque période"}

:::

:::teorema{#velocita-e-accelerazione titolo="Vitesse et accélération en mouvement harmonique"}
Dans le mouvement harmonique $x(t) = A\cos(\omega t + \varphi)$, la vitesse et l’accélération sont
$$
v(t) = \frac{dx}{dt} = -A\omega\sin(\omega t + \varphi),
\qquad
a(t) = \frac{dv}{dt} = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x(t) .
$$
Les formules suivent en différenciant la fonction de position deux fois avec la règle de chaîne. Les valeurs maximales des normes sont $v_{\max} = A\omega$, atteintes lors du passage à l’équilibre, et $a_{\max} = A\omega^2$, atteintes aux extrêmes $x = \pm A$, où la vitesse est nulle. La relation $a = -\omega^2 x$ indique que l’accélération est proportionnelle au déplacement et opposée dans la direction, donc elle pointe toujours vers la position d’équilibre. Pour $x(t) = 0{,}20\cos(5t)\,\mathrm{m}$, nous avons $v_{\max} = 1{,}0\,\mathrm{m/s}$ et $a_{\max} = 5{,}0\,\mathrm{m/s^2}$.

::grafico{f="cos(pi*x/2);-(pi/2)*sin(pi*x/2);-(pi/2)^2*cos(pi*x/2)" xmin=-0.4 xmax=8.6 ymin=-2.8 ymax=2.8 nomi="t,x  v  a" titolo="Avec $A = 1$ et $T = 4$ : position $x(t)$ (couleur), vitesse $v(t)$ (en pointillés) et accélération $a(t)$ (rouge) ; la vitesse disparaît là où $|x|$ est maximum et l’accélération a toujours le signe opposé à $x$"}

:::

:::osservazione{#velocita-e-posizione titolo="Vitesse en fonction de la position"}
Le temps est éliminé des expressions pour $x$ et $v$. En posant $\alpha = \omega t + \varphi$, nous avons $\cos\alpha = \dfrac{x}{A}$ et $\sin\alpha = -\dfrac{v}{A\omega}$ ; depuis $\cos^2\alpha + \sin^2\alpha = 1$, il s’ensuit que
$$
\frac{x^2}{A^2} + \frac{v^2}{A^2\omega^2} = 1,
\qquad\text{donc}\qquad
|v| = \omega\sqrt{A^2 - x^2} .
$$
La formule donne la norme de la vitesse à chaque position sans connaître l’instant ; la direction dépend de la partie de l’oscillation que la particule voyage. Pour $A = 0{,}10\,\mathrm{m}$ et $\omega = 4\,\mathrm{rad/s}$, à la position $x = 0{,}06\,\mathrm{m}$, nous avons $|v| = 4 \cdot 0{,}08\,\mathrm{m/s} = 0{,}32\,\mathrm{m/s}$.
:::

:::osservazione{#moto-circolare-e-armonico titolo="Mouvement harmonique et mouvement circulaire uniforme"}
Soit $P$ soit un point se déplaçant en mouvement circulaire uniforme, avec une vitesse angulaire $\omega$, le long du cercle avec le centre $O$ et le rayon $A$, et que $\omega t + \varphi$ soit l’angle que $\overrightarrow{OP}$ forme avec l’axe $x$ à l’instant $t$. La projection $Q$ de $P$ sur l’axe $x$ a $A\cos(\omega t + \varphi)$ coordonnées par x, donc elle se déplace dans un simple mouvement harmonique. La pulsation du mouvement harmonique est la vitesse angulaire du mouvement circulaire, et la phase est l’angle qui situe $P$ sur le cercle. L’accélération est également récupérée, puisque l’accélération centripète de $P$ a une norme $\omega^2 A$ et se dirige vers $O$, et donc son composant le long de $x$ est $-\omega^2 A\cos(\omega t + \varphi) = -\omega^2 x$. Pour un mouvement circulaire uniforme, voir le sujet en mouvement dans le plan.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="0,0,1.414,1.414,A" segmenti="1.414,1.414,1.414,0" punti="1.414,1.414,pieno,P;1.414,0,pieno,Q" etichette="0.45,0.18,ωt + φ" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="Le point $P$ tourne autour du cercle de rayon $A$ avec une vitesse angulaire $\omega$ ; sa projection $Q$ sur l’axe $x$ a une coordination $A\cos(\omega t + \varphi)$"}

:::

## Équation du mouvement harmonique

:::richiamo{titolo="Équations linéaires du second ordre à coefficients constants"}
L’équation $y'' + a\,y' + b\,y = 0$, avec $a, b \in \mathbb{R}$, a l’équation caractéristique $r^2 + ar + b = 0$, et la solution générale dépend des racines :

- racines réelles distinctes $r_1, r_2$ : $y = C_1 e^{r_1 t} + C_2 e^{r_2 t}$ ;
- double racine réelle $r$ : $y = (C_1 + C_2 t)\,e^{r t}$ ;
- racines complexes $\lambda \pm i\mu$ : $y = e^{\lambda t}\bigl(C_1\cos(\mu t) + C_2\sin(\mu t)\bigr)$.

Vu $y(t_0)$ et $y'(t_0)$, le problème de valeur initiale a une seule et même solution. Voir le sujet sur les équations différentielles dans l’analyse mathématique 1.
:::

::::teorema{#equazione-del-moto-armonico titolo="Équation du mouvement harmonique"}
Soit $\omega > 0$ et indiquer par $\dot{x} = \dfrac{dx}{dt}$ et $\ddot{x} = \dfrac{d^2 x}{dt^2}$ les premier et deuxième dérivées par rapport au temps. Les solutions de l’équation différentielle
$$
\ddot{x} = -\omega^2 x
$$
sont *exactement* les fonctions $x(t) = A\cos(\omega t + \varphi)$ avec $A \geq 0$ et $\varphi \in \mathbb{R}$. Le théorème est utilisé comme suit. Si la seconde loi de Newton, appliquée à un système, conduit à une équation de la forme $\ddot{x} = -\omega^2 x$, alors le système effectue **mouvement harmonique** avec une pulsation égale à la racine carrée du coefficient de $x$ et de la période $T = \dfrac{2\pi}{\omega}$. Par exemple, $\ddot{x} = -25\,x$ décrit un mouvement harmonique avec $\omega = 5\,\mathrm{rad/s}$ et $T = 1{,}26\,\mathrm{s}$. La même conclusion vaut pour toute quantité, telle qu’un angle, qui satisfait à une équation de cette forme.

:::dimostrazione
L’équation peut être écrite $\ddot{x} + \omega^2 x = 0$ et est une équation linéaire de second ordre avec des coefficients constants. L’équation caractéristique $r^2 + \omega^2 = 0$ a les racines conjuguées complexes $\pm i\omega$, de sorte que la solution générale est $x(t) = C_1\cos(\omega t) + C_2\sin(\omega t)$ avec $C_1, C_2 \in \mathbb{R}$. Définit $A = \sqrt{C_1^2 + C_2^2}$. Si $A > 0$, le point $\left(\dfrac{C_1}{A}, -\dfrac{C_2}{A}\right)$ se trouve sur le cercle de rayon $1$, il existe donc $\varphi$ tel que $\cos\varphi = \dfrac{C_1}{A}$ et $\sin\varphi = -\dfrac{C_2}{A}$. Par la formule d’ajout de cosinus
$$
\begin{aligned}
A\cos(\omega t + \varphi) &= A\cos\varphi\cos(\omega t) - A\sin\varphi\sin(\omega t) \\[6pt]
&= C_1\cos(\omega t) + C_2\sin(\omega t) ,
\end{aligned}
$$
Ainsi, chaque solution a la forme dans la proposition ; si $A = 0$ la solution est la solution zéro. Inversement, par le théorème sur **vitesse et accélération en mouvement harmonique**, chaque fonction $A\cos(\omega t + \varphi)$ a un seconde dérivée $-\omega^2 A\cos(\omega t + \varphi)$, et donc il satisfait l’équation.
:::
::::

:::teorema{#condizioni-iniziali titolo="Amplitude et phase à partir des conditions initiales"}
Si à l’instant $t = 0$ la particule est à $x_0$ avec la vitesse $v_0$, l’amplitude et la phase initiale du mouvement harmonique avec la pulsation $\omega$ sont déterminées par
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}},
\qquad
\begin{cases}
\cos\varphi = \dfrac{x_0}{A} \\[10pt]
\sin\varphi = -\dfrac{v_0}{A\omega}
\end{cases}
$$
Les formules suivent en imposant $x(0) = A\cos\varphi = x_0$ et $v(0) = -A\omega\sin\varphi = v_0$, et en ajoutant les carrés des deux égalités. Les deux conditions sur $\varphi$ doivent être remplies *ensemble* ; en effet, la tangente seule, $\tan\varphi = -\dfrac{v_0}{\omega x_0}$, ne détermine $\varphi$ que jusqu’à $\pi$, et le signe de $\cos\varphi$ sélectionne la valeur correcte. Un corps libéré du repos à la position $x_0 > 0$ a $A = x_0$ et $\varphi = 0$ ; un corps lancé de la position d’équilibre avec la vitesse $v_0 > 0$ a $A = \dfrac{v_0}{\omega}$ et $\varphi = -\dfrac{\pi}{2}$.
:::

## Oscillateur masse-ressort

::::teorema{#massa-molla titolo="Oscillateur masse-ressort"}
Un corps de masse $m$, fixé à un ressort idéal (de masse négligeable) avec la raideur du ressort $k$, se déplace sur un plan horizontal lisse ; l’axe $x$ est dirigé le long du ressort, avec son origine à la position où le ressort a sa longueur de repos. Puis le corps effectue un simple mouvement harmonique avec
$$
\omega = \sqrt{\frac{k}{m}},
\qquad
T = 2\pi\sqrt{\frac{m}{k}} .
$$
La période dépend uniquement de la masse et de la raideur du ressort et ne dépend *pas* de l’amplitude, si grandes oscillations et petites oscillations durent la même fois (**isochronisme**). L’amplitude et la phase dépendent plutôt des conditions initiales. Un corps de $0{,}25\,\mathrm{kg}$ attaché à un ressort avec des oscillations $k = 100\,\mathrm{N/m}$ avec $\omega = 20\,\mathrm{rad/s}$ et $T = 0{,}314\,\mathrm{s}$, qu’il soit déplacé par $1\,\mathrm{cm}$ ou par $5\,\mathrm{cm}$.

:::dimostrazione
Les forces agissant sur le corps sont le poids, la force normale du plan et la force élastique. Le plan est lisse, donc il n’y a pas de frottement ; le mouvement est horizontal, donc le poids et la force normale de balance. Le long de $x$ il ne reste que la force élastique, qui par la loi de Hooke est $F_x = -kx$ (voir le sujet sur les lois de Newton). La deuxième loi de Newton le long de $x$ donne
$$
m\ddot{x} = -kx,
\qquad\text{c’est-à-dire}\qquad
\ddot{x} = -\frac{k}{m}\,x .
$$
L’équation a la forme $\ddot{x} = -\omega^2 x$ avec $\omega^2 = \dfrac{k}{m}$, donc par l’**équation du mouvement harmonique** le mouvement est harmonique avec $\omega = \sqrt{\dfrac{k}{m}}$ et période $T = \dfrac{2\pi}{\omega} = 2\pi\sqrt{\dfrac{m}{k}}$.
:::
::::

::::teorema{#molla-verticale titolo="Ressort vertical"}
Un corps de masse $m$ s’accroche à un ressort vertical idéal avec la raideur du ressort $k$. A la position d’équilibre, le ressort est étiré par
$$
\Delta\ell = \frac{mg}{k} ,
$$
et à ce sujet, le corps effectue un mouvement harmonique avec la même pulsation $\omega = \sqrt{\dfrac{k}{m}}$ que le ressort horizontal. Le poids déplace le centre de l’oscillation et laisse la période inchangée. Comme $\dfrac{k}{m} = \dfrac{g}{\Delta\ell}$, la période peut également être obtenue à partir de l’extension statique seule, $T = 2\pi\sqrt{\dfrac{\Delta\ell}{g}}$ ; un ressort qui s’étire par $10\,\mathrm{cm}$ sous le poids du corps donne $T = 0{,}634\,\mathrm{s}$.

:::dimostrazione
Orienter l’axe $x$ verticalement vers le bas, avec l’origine à la position de l’extrémité libre du ressort au repos. Les forces agissant sur le corps sont le poids $mg$, pointant vers le bas, et la force élastique $-kx$, donc la seconde loi de Newton donne $m\ddot{x} = mg - kx$. À l’équilibre, l’accélération est nulle, donc $k\,\Delta\ell = mg$. Avec la variable $s = x - \Delta\ell$, qui mesure le déplacement de la position d’équilibre, nous avons $\ddot{s} = \ddot{x}$ et
$$
m\ddot{s} = mg - k\,(s + \Delta\ell) = -ks ,
$$
parce que $mg - k\,\Delta\ell = 0$. L’équation pour $s$ coïncide avec celle du ressort horizontal, de sorte que $s$ varie en mouvement harmonique avec $\omega = \sqrt{\dfrac{k}{m}}$.
:::
::::

:::teorema{#molle-in-serie-e-in-parallelo titolo="Ressorts en parallèle et en série"}
Deux ressorts idéaux avec constantes $k_1$ et $k_2$ sont équivalents à un ressort unique avec constante

- $k_p = k_1 + k_2$ s’ils sont en parallèle, c’est-à-dire qu’ils ont la même extension ;
- $k_s = \dfrac{k_1 k_2}{k_1 + k_2}$, c’est-à-dire $\dfrac{1}{k_s} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$, s’ils sont en série, c’est-à-dire connectés l’un après l’autre.

En parallèle, pour la même extension $x$, les forces des deux ressorts s’additionnent, donc $F = k_1 x + k_2 x$. En série, la force $F$ est la même dans les deux ressorts et c’est les extensions qui s’additionnent, donc $x = \dfrac{F}{k_1} + \dfrac{F}{k_2}$. La période de l’oscillateur est alors calculée avec la constante équivalente. Deux ressorts identiques avec $k$ constant donnent $2k$ en parallèle et $\dfrac{k}{2}$ en série, et avec le même corps les deux périodes sont dans le rapport $1 : 2$.
:::

## Énergie du mouvement harmonique

::::teorema{#energia-oscillatore titolo="Énergie de l’oscillateur harmonique"}
Dans l’oscillateur à ressorts de masse, avec $x(t) = A\cos(\omega t + \varphi)$ et $\omega^2 = \dfrac{k}{m}$, l’énergie cinétique $K = \dfrac{1}{2}mv^2$ et l’énergie potentielle élastique $U = \dfrac{1}{2}kx^2$ sont
$$
K = \frac{1}{2}kA^2\sin^2(\omega t + \varphi),
\qquad
U = \frac{1}{2}kA^2\cos^2(\omega t + \varphi),
$$
et leur somme est constante :
$$
E = K + U = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 .
$$
L’**énergie mécanique** est proportionnel au carré de l’amplitude. Pendant le mouvement, l’énergie passe de la forme potentielle, qui est toute l’énergie aux extrêmes $x = \pm A$, à la forme cinétique, qui est toute l’énergie lors du passage à l’équilibre, où $\dfrac{1}{2}mv_{\max}^2 = \dfrac{1}{2}kA^2$. Avec $k = 200\,\mathrm{N/m}$ et $A = 0{,}050\,\mathrm{m}$, l’énergie est $0{,}25\,\mathrm{J}$.

::grafico{f="x^2;4" punti="-2,4,pieno,−A;2,4,pieno,A;1,1,pieno" segmenti="1,0,1,1" vettori="1,1,1,4" etichette="1.15,2.4,K;1.15,0.35,U;-2.9,4.35,E" xmin=-3 xmax=3 ymin=-0.6 ymax=5.6 nomi="x,E" titolo="L’énergie potentielle $U = \dfrac{1}{2}kx^2$ est une parabole ; la droite $E = \dfrac{1}{2}kA^2$ la rencontre à $x = \pm A$, et à chaque position l’énergie cinétique est la distance $K = E - U$ entre la droite et la parabole"}

Au fil du temps, $K$ et $U$ oscillent avec la période $\dfrac{T}{2}$, la moitié de la période du mouvement, et sur une période, ils ont la même valeur moyenne $\dfrac{E}{2}$, comme le montre le graphique.

::grafico{f="4*cos(pi*x/2)^2;4*sin(pi*x/2)^2;4" xmin=-0.4 xmax=8.6 ymin=-0.6 ymax=5 nomi="t,E" titolo="Avec $T = 4$ : énergie potentielle $U(t)$ (colorée), énergie cinétique $K(t)$ (en pointillés) et leur somme constante $E$ (rouge)"}

:::dimostrazione
Par le théorème sur la vitesse et l’accélération en mouvement harmonique $v = -A\omega\sin(\omega t + \varphi)$, donc
$$
K = \frac{1}{2}mA^2\omega^2\sin^2(\omega t + \varphi) = \frac{1}{2}kA^2\sin^2(\omega t + \varphi) ,
$$
où nous avons utilisé $m\omega^2 = k$. Substituer $x(t)$ en $U = \dfrac{1}{2}kx^2$ donne la deuxième formule, et ajouter, puisque $\sin^2\alpha + \cos^2\alpha = 1$, nous obtenons $E = \dfrac{1}{2}kA^2$. Le résultat est un cas de **conservation de l’énergie mécanique**, puisque la seule force qui fonctionne est la force élastique, qui est conservatrice, tandis que le poids et la force normale sont perpendiculaires au déplacement ; voir le sujet sur le travail et l’énergie.
:::
::::

::::teorema{#piccole-oscillazioni titolo="Petites oscillations autour d’un minimum d’énergie potentielle"}
Une particule ponctuelle de masse $m$ se déplace le long de l’axe $x$ sous réserve d’une force conservatrice avec une énergie potentielle à deux fois variable en continu $U(x)$. Si $x_e$ est un point minimum de $U$ avec $U''(x_e) > 0$, pour les petits déplacements de $x_e$, le mouvement est approximativement harmonique avec
$$
\omega = \sqrt{\frac{U''(x_e)}{m}} .
$$
Le théorème étend l’oscillateur à ressort de masse à chaque position d’équilibre stable, et le nombre $U''(x_e)$ joue le rôle de la raideur du ressort. Pour une masse de $2{,}0\,\mathrm{kg}$ avec énergie potentielle $U(x) = x^4 - 2x^2$ ($x$ en mètres, $U$ en joules), les minima sont à $x_e = \pm 1\,\mathrm{m}$, où $U''(x_e) = 12 - 4 = 8\,\mathrm{N/m}$, donc $\omega = 2{,}0\,\mathrm{rad/s}$.

:::dimostrazione
Puisque $x_e$ est un point minimum intérieur, $U'(x_e) = 0$ ; la force $F(x) = -U'(x)$ est donc nulle à $x_e$, ce qui est une position d’équilibre. La formule Taylor de premier ordre pour la fonction $U'$ autour de $x_e$ (voir le sujet sur les dérivées dans l’analyse mathématique 1) donne
$$
\begin{aligned}
F(x) &= -U'(x_e) - U''(x_e)\,(x - x_e) + o(x - x_e) \\[6pt]
&= -U''(x_e)\,(x - x_e) + o(x - x_e) .
\end{aligned}
$$
Pour les petits déplacements, le reste est négligé. Avec la deuxième loi de la variable $s = x - x_e$ Newton, elle devient $m\ddot{s} = -U''(x_e)\,s$, qui est l’**équation du mouvement harmonique** avec $\omega^2 = \dfrac{U''(x_e)}{m}$. Pour les courbes énergétiques potentielles, voir le sujet sur le travail et l’énergie.
:::
::::

## Pendule simple

:::definizione{#pendolo-semplice titolo="Pendule simple"}
Le **Pendule simple** est une particule ponctuelle de masse $m$ suspendue à une corde inextensible, de masse et de longueur négligeables $\ell$, dont l’autre extrémité est fixée à un point $O$ ; la particule se déplace dans un plan vertical et la résistance de l’air est négligeable. La position est décrite par l’angle $\theta$ que la corde forme avec la verticale à travers $O$, positive dans une direction fixe. La particule circule le long d’un arc d’un cercle de rayon $\ell$, et sa coordonnée de longueur d’arc, mesurée à partir du point le plus bas, est $s = \ell\theta$ avec $\theta$ dans les radians. Le modèle décrit un petit corps lourd suspendu à une corde légère, comme une sphère métallique suspendue à un fil mince. Pour le pendule, la période est indiquée par $T_0$, car la lettre $T$ indique la norme de la tension dans la corde.
:::

::::teorema{#periodo-del-pendolo titolo="Période du pendule pour de petites oscillations"}
Pour un simple pendule de longueur $\ell$, l’angle satisfait à l’équation
$$
\ddot{\theta} = -\frac{g}{\ell}\sin\theta .
$$
Pour les petites oscillations, c’est-à-dire pour les amplitudes angulaires telles que $\sin\theta \approx \theta$, le mouvement est harmonique avec
$$
\omega = \sqrt{\frac{g}{\ell}},
\qquad
T_0 = 2\pi\sqrt{\frac{\ell}{g}} .
$$
La période ne dépend *pas* de la masse et, dans la limite des petites oscillations, pas de l’amplitude non plus. La formule sert à la fois à calculer la période et, en mesurant $T_0$ et $\ell$, à obtenir l’accélération gravitationnelle $g = \dfrac{4\pi^2 \ell}{T_0^2}$. Un pendule $1{,}00\,\mathrm{m}$ long a $T_0 = 2{,}01\,\mathrm{s}$.

::grafico{assi=0 curve="3.5*sin(t),-3.5*cos(t),-0.6,0.6" linee="-1,0 1.2,0;0,0 1.75,-3.031" segmenti="0,0,0,-3.9" vettori="1.75,-3.031,0.75,-1.299,T;1.75,-3.031,1.75,-5.431,mg;1.75,-3.031,0.711,-3.631;1.75,-3.031,2.789,-4.831,mg cosθ" punti="0,0,pieno,O;1.75,-3.031,pieno" etichette="0.12,-1.5,θ;-0.15,-3.95,mg sinθ" xmin=-1.6 xmax=4 ymin=-5.9 ymax=0.6 uguale=1 titolo="Force sur le pendule : la tension $\vec{T}$ le long de la corde et le poids $m\vec{g}$, qui se résolvent en $mg\cos\theta$ le long de la corde et $mg\sin\theta$ le long de la tangente jusqu’au chemin, vers la position d’équilibre"}

:::dimostrazione
Les forces agissant sur la particule sont le poids $m\vec{g}$ et la tension de la corde $\vec{T}$. La tension est dirigée le long de la corde, donc elle est perpendiculaire au chemin et n’a pas de composant tangentiel. La composante du poids le long de la tangente, dans la direction dans laquelle $\theta$ augmente, est $-mg\sin\theta$. L’accélération tangentielle d’un mouvement le long d’un cercle de rayon $\ell$ est $\ddot{s} = \ell\ddot{\theta}$, donc la deuxième loi de Newton le long de la tangente donne
$$
m\ell\ddot{\theta} = -mg\sin\theta,
\qquad\text{c’est-à-dire}\qquad
\ddot{\theta} = -\frac{g}{\ell}\sin\theta .
$$
La masse s’annule parce qu’elle apparaît à la fois dans le poids et dans le produit de masse et d’accélération. Pour les petits angles $\sin\theta$ est remplacé par $\theta$, puisque $\sin\theta = \theta + o(\theta)$ est $\theta \to 0$, et nous obtenons $\ddot{\theta} = -\dfrac{g}{\ell}\,\theta$. Par l’**équation du mouvement harmonique**, l’angle oscille avec $\omega = \sqrt{\dfrac{g}{\ell}}$, donc $T_0 = 2\pi\sqrt{\dfrac{\ell}{g}}$.
:::
::::

:::osservazione{#approssimazione-piccoli-angoli titolo="Domaine de validité de l’approximation"}
L’approximation $\sin\theta \approx \theta$ nécessite l’angle dans les radians. À $10^\circ$, c’est-à-dire $0{,}1745\,\mathrm{rad}$, nous avons $\sin\theta = 0{,}1736$, avec une différence relative de $0{,}5\%$ ; la formule de période est donc précise pour des amplitudes allant jusqu’à une dizaine de degrés. Pour les amplitudes plus grandes, le mouvement reste périodique mais n’est plus harmonique, et la période augmente avec l’amplitude $\theta_0$ ; le premier terme de correction donne
$$
T_0 \approx 2\pi\sqrt{\frac{\ell}{g}}\left(1 + \frac{\theta_0^2}{16}\right) .
$$
:::

:::osservazione{#tensione-del-filo titolo="Tension du fil"}
Le long de la corde, la composante du poids est $mg\cos\theta$, pointant vers l’extérieur, et l’accélération est l’accélération centripète $\dfrac{v^2}{\ell}$, pointant vers $O$. La deuxième loi de Newton le long de la corde donne
$$
T - mg\cos\theta = m\,\frac{v^2}{\ell},
\qquad\text{donc}\qquad
T = mg\cos\theta + m\,\frac{v^2}{\ell} .
$$
La tension est plus élevée au point le plus bas, où $\cos\theta = 1$ et la vitesse sont plus grandes, et plus faible aux extrêmes, où $v = 0$. Pour un pendule qui commence à partir du repos à l’angle $\theta_0$, la conservation de l’énergie mécanique donne la vitesse au point le plus bas, $v^2 = 2g\ell\,(1 - \cos\theta_0)$. Pour la force centripète, voir le sujet des lois de Newton.
:::

:::osservazione{#pendolo-in-un-sistema-accelerato titolo="Pendule dans un référentiel accéléré"}
Dans un ascenseur qui monte avec une accélération constante $a$, dans le référentiel de l’ascenseur, la particule est également actionnée par la force fictive $-m\vec{a}$, pointant vers le bas, qui ajoute au poids. Le pendule se comporte donc comme dans un champ gravitationnel de force $g + a$, et la période pour les petites oscillations devient
$$
T_0 = 2\pi\sqrt{\frac{\ell}{g + a}} ,
$$
plus court qu’avec l’ascenseur au repos. Si l’ascenseur a une accélération $a < g$ dirigée vers le bas, $g + a$ est remplacé par $g - a$. Pour les forces fictives, voir le sujet des lois de Newton.
:::

## Pendule pesant et pendule de torsion

:::richiamo{titolo="Théorème du moment cinétique et théorème de Huygens-Steiner"}
Pour un corps rigide tournant autour d’un axe fixe, nous avons $I\ddot{\theta} = M$, où $I$ est le moment d’inertie autour de l’axe et $M$ est le couple des forces extérieures autour de l’axe. Le moment d’inertie autour d’un axe à la distance $d$ du centre de masse est $I = I_{\mathrm{cm}} + md^2$, où $I_{\mathrm{cm}}$ est celui autour de l’axe parallèle à travers le centre de masse. Voir le sujet sur la dynamique du corps rigide.
:::

::::teorema{#pendolo-fisico titolo="Pendule pesant"}
Un **pendule physique** est un corps rigide de masse $m$ libre de tourner sans frottement autour d’un axe horizontal fixe qui ne traverse pas son centre de masse $G$. Soit $I$ soit le moment d’inertie autour de l’axe et $d$ la distance de $G$ par rapport à l’axe. Pour les petites oscillations, le mouvement est harmonique avec
$$
\omega = \sqrt{\frac{mgd}{I}},
\qquad
T = 2\pi\sqrt{\frac{I}{mgd}} .
$$
Le pendule physique oscille avec la même période qu’un pendule simple de longueur $\ell_r = \dfrac{I}{md}$, appelé la **longueur équivalente**. Pour un simple pendule de longueur $\ell$ nous avons $I = m\ell^2$ et $d = \ell$, et la formule rend la période $2\pi\sqrt{\dfrac{\ell}{g}}$ du pendule simple. Pour une tige uniforme de longueur $L$ suspendue d’une extrémité, nous avons $I = \dfrac{1}{3}mL^2$ et $d = \dfrac{L}{2}$, donc $T = 2\pi\sqrt{\dfrac{2L}{3g}}$ ; avec $L = 1{,}00\,\mathrm{m}$, nous obtenons $T = 1{,}64\,\mathrm{s}$, par rapport au $2{,}01\,\mathrm{s}$ du pendule simple de la même longueur.

:::dimostrazione
Soit $\theta$ soit l’angle entre la verticale à travers l’axe et le segment reliant l’axe à $G$. Les forces extérieures sont le poids, appliqué à $G$, et la force de contrainte exercée par l’axe, qui a un couple zéro parce qu’il est appliqué sur l’axe. Le poids a bras de levier $d\sin\theta$ et tend à ramener le corps à la position $\theta = 0$, donc son couple est $M = -mgd\sin\theta$. Le **bilan du moment cinétique** donne
$$
I\ddot{\theta} = -mgd\sin\theta .
$$
Pour les petites oscillations $\sin\theta \approx \theta$, donc $\ddot{\theta} = -\dfrac{mgd}{I}\,\theta$, qui est l’équation du mouvement harmonique avec $\omega^2 = \dfrac{mgd}{I}$.
:::
::::

:::osservazione{#pendolo-di-torsione titolo="Pendule de torsion"}
Un corps rigide suspendu à un fil vertical et libre de tourner autour de l’axe du fil est soumis à un couple de restauration proportionnel à l’angle de torsion, $M = -\kappa\theta$, où $\kappa$ est la constante de torsion du fil, en $\mathrm{N\cdot m/rad}$. Le théorème du moment cinétique donne $I\ddot{\theta} = -\kappa\,\theta$. Le mouvement est donc harmonique avec
$$
T = 2\pi\sqrt{\frac{I}{\kappa}} .
$$
Ici, l’approximation $\sin\theta \approx \theta$ n’est pas nécessaire, et la formule tient aussi longtemps que le couple reste proportionnel à l’angle. La mesure de la période avec un corps de moment d’inertie connu donne $\kappa$ ; avec le même fil des moments d’inertie inconnus sont ensuite mesurés.
:::

## Oscillations amorties

:::definizione{#oscillatore-smorzato titolo="Oscillateur amorti"}
Un oscillateur à ressort de masse se déplaçant à basse vitesse dans un fluide est également soumis à une force visqueuse $\vec{F}_v = -b\,\vec{v}$, opposée à la vitesse, avec $b > 0$ le coefficient d’amortissement en $\mathrm{kg/s}$. La deuxième loi de Newton le long de $x$ donne l’équation de **oscillateur humide**
$$
m\ddot{x} + b\dot{x} + kx = 0,
\qquad\text{c’est-à-dire}\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0,
$$
où $\omega_0 = \sqrt{\dfrac{k}{m}}$ est la **pulsation propre**, celui que le système aurait sans amortissement, et $\gamma = \dfrac{b}{2m}$ est la constante d’amortissement, dans $\mathrm{s^{-1}}$. Le facteur $2$ devant $\gamma$ simplifie les racines de l’équation caractéristique. Pour $m = 0{,}50\,\mathrm{kg}$, $k = 50\,\mathrm{N/m}$ et $b = 1{,}0\,\mathrm{kg/s}$, nous avons $\omega_0 = 10\,\mathrm{rad/s}$ et $\gamma = 1{,}0\,\mathrm{s^{-1}}$.
:::

::::teorema{#regimi-di-smorzamento titolo="Régimes de l’oscillateur amorti"}
Les solutions de $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$ dépendent de la comparaison entre $\gamma$ et $\omega_0$ :

- sous-dégradation, $\gamma < \omega_0$ : $x(t) = A_0\,e^{-\gamma t}\cos(\omega_s t + \varphi)$, avec $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$ ;
- amortissement critique, $\gamma = \omega_0$ : $x(t) = (C_1 + C_2 t)\,e^{-\gamma t}$ ;
- $\gamma > \omega_0$ : $x(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}$, avec $r_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$ les deux négatifs.

Dans le premier cas, le corps oscille avec la pulsation $\omega_s$, inférieure à $\omega_0$, et avec l’amplitude $A_0 e^{-\gamma t}$ décroissant de façon exponentielle ; dans chaque intervalle de durée $\dfrac{1}{\gamma}$, l’amplitude est réduite par un facteur $e$. Dans les deux autres cas, le corps retourne à l’équilibre **sans oscillation**, et parmi ces mouvements, le retour le plus rapide est celui avec amortissement critique.

::grafico{f="exp(-0.25*x)*cos(2*x);exp(-0.25*x);-exp(-0.25*x)" xmin=-0.4 xmax=14 ymin=-1.2 ymax=1.2 nomi="t,x" titolo="Sous-détachement : $x(t) = e^{-\gamma t}\cos(\omega_s t)$ oscille entre les courbes $\pm e^{-\gamma t}$ (dassé et rouge), avec une amplitude réduite d’un facteur $e$ tous les $\dfrac{1}{\gamma}$"}

::grafico{f="exp(-0.5*x)*(cos(1.9365*x)+0.2582*sin(1.9365*x));(1+2*x)*exp(-2*x);1.0774*exp(-0.5359*x)-0.0774*exp(-7.4641*x)" xmin=-0.3 xmax=8 ymin=-0.8 ymax=1.3 nomi="t,x" titolo="Avec $\omega_0 = 2$, en partant du repos à $x = 1$ : sous-dégradation avec $\gamma = \dfrac{1}{2}$ (couleur), amortissement critique avec $\gamma = 2$ (dégraissé), surdégradation avec $\gamma = 4$ (rouge)"}

:::dimostrazione
L’équation caractéristique $r^2 + 2\gamma r + \omega_0^2 = 0$ a les racines $r = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$. Si $\gamma > \omega_0$ les racines sont réelles et distinctes et, puisque $\sqrt{\gamma^2 - \omega_0^2} < \gamma$, elles sont toutes deux négatives. Si $\gamma = \omega_0$ il y a la double racine $-\gamma$. Si $\gamma < \omega_0$ les racines sont $-\gamma \pm i\omega_s$, la solution générale est $e^{-\gamma t}\bigl(C_1\cos(\omega_s t) + C_2\sin(\omega_s t)\bigr)$, qui peut être écrite $A_0 e^{-\gamma t}\cos(\omega_s t + \varphi)$ avec la même étape que dans la preuve de l’**équation du mouvement harmonique**.
:::
::::

:::osservazione{#energia-oscillatore-smorzato titolo="Énergie dissipée et facteur de qualité"}
La différenciation de $E = \dfrac{1}{2}mv^2 + \dfrac{1}{2}kx^2$ et l’utilisation de l’équation de mouvement nous permettent d’obtenir $\dfrac{dE}{dt} = v\,(m\ddot{x} + kx) = -b\,v^2 \leq 0$, de sorte que l’énergie mécanique diminue à cause du travail de la force visqueuse. Avec un sous-détruit et $\gamma$ beaucoup plus petit que $\omega_0$, l’énergie est celle d’un oscillateur harmonique avec une amplitude $A_0 e^{-\gamma t}$, c’est-à-dire,
$$
E(t) \approx \frac{1}{2}kA_0^2\,e^{-2\gamma t} ,
$$
et il diminue avec la constante $2\gamma$, deux fois plus que l’amplitude. Le **facteur qualité** $Q = \dfrac{\omega_0}{2\gamma}$ mesure la faiblesse de l’amortissement ; c’est le nombre de radians par lequel la phase avance alors que l’énergie est réduite par un facteur $e$. Si l’amplitude va de $A_1$ à $A_2$ dans un intervalle de $\Delta t$, alors
$$
\gamma = \frac{1}{\Delta t}\ln\frac{A_1}{A_2} ,
$$
et de cette façon, $\gamma$ est mesuré à partir d’oscillations enregistrées.
:::

## Oscillations forcées et résonance

:::definizione{#oscillatore-forzato titolo="Oscillateur forcé"}
Un oscillateur amorti également soumis à une force externe sinusoïdale $F(t) = F_0\cos(\Omega t)$ est un **oscillateur entraîné** ; la pulsation $\Omega$ de la force motrice est en général différente de la pulsation naturelle $\omega_0$. L’équation du mouvement est
$$
m\ddot{x} + b\dot{x} + kx = F_0\cos(\Omega t),
\qquad\text{c’est-à-dire}\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos(\Omega t) .
$$
C’est une équation linéaire non homogène, donc sa solution générale est la somme de la solution générale de l’équation homogène associée, qui décrit le mouvement amorti, et d’une solution particulière.
:::

:::teorema{#regime-stazionario titolo="Régime permanent"}
Pour $\gamma > 0$ chaque solution de l’équation de l’oscillateur entraîné, après un transitoire, coïncide avec le mouvement
$$
x(t) = A(\Omega)\cos(\Omega t - \delta),
\qquad
A(\Omega) = \frac{F_0}{m\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}},
$$
lorsque le décalage de phase $\delta \in (0, \pi)$ satisfait $\tan\delta = \dfrac{2\gamma\Omega}{\omega_0^2 - \Omega^2}$. Le corps oscille à la pulsation de la force motrice, avec une amplitude qui dépend de $\Omega$ et qui est en retard par rapport à la force. Le transitoire est la solution de l’équation homogène, qui tend vers zéro exponentiellement (comme $e^{-\gamma t}$ en cas de sous-dégradation) ; pour cette raison, le **stabilité** ne dépend pas des conditions initiales. La solution particulière est trouvée avec la méthode des coefficients indéterminés, sous la forme $a\cos(\Omega t) + c\sin(\Omega t)$ (voir le sujet sur les équations différentielles dans l’analyse mathématique 1). Comme $\Omega \to 0$ l’amplitude tend vers $\dfrac{F_0}{m\omega_0^2} = \dfrac{F_0}{k}$, l’extension statique produite par la force $F_0$, et comme $\Omega \to +\infty$ elle tend vers $0$. Si l’amortissement est négligeable, nous définissons $\gamma = 0$ et pour $\Omega \neq \omega_0$, la solution particulière a une amplitude $\dfrac{F_0}{m\,|\omega_0^2 - \Omega^2|}$.
:::

::::teorema{#risonanza titolo="Résonance"}
Si $\gamma < \dfrac{\omega_0}{\sqrt{2}}$, l’amplitude de l’état d’équilibre est maximale pour
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2},
\qquad
A_{\max} = \frac{F_0}{2m\gamma\sqrt{\omega_0^2 - \gamma^2}} .
$$
Le phénomène est appelé **résonance**. Avec un petit amortissement $\Omega_r$ est très proche de $\omega_0$ et $A_{\max} \approx \dfrac{F_0}{2m\gamma\omega_0} = Q\,\dfrac{F_0}{k}$, donc à la résonance la force motrice produit une amplitude environ $Q$ fois plus grande que le déplacement statique. Avec $\gamma$ diminue le pic devient plus élevé et plus étroit. Si $\gamma \geq \dfrac{\omega_0}{\sqrt{2}}$ l’amplitude diminue à mesure que $\Omega$ augmente et qu’il n’y a pas de pic.

::grafico{f="16/sqrt((16-x^2)^2+0.64*x^2);16/sqrt((16-x^2)^2+4*x^2);16/sqrt((16-x^2)^2+16*x^2)" asintoti="x=4" xmin=-0.3 xmax=8 ymin=-0.4 ymax=5.8 nomi="Ω,A" titolo="Amplitude $A(\Omega)$ pour $\omega_0 = 4$ et $\dfrac{F_0}{k} = 1$, avec $\gamma = 0{,}4$ (coloré), $\gamma = 1$ (en pointillés), $\gamma = 2$ (rouge) : le pic augmente et se rapproche de $\omega_0$ lorsque $\gamma$ diminue"}

:::dimostrazione
L’amplitude est maximale lorsque le radicande dans le dénominateur est minimal. En posant $u = \Omega^2 \geq 0$, nous étudions $h(u) = (\omega_0^2 - u)^2 + 4\gamma^2 u$, dont la dérivée est $h'(u) = 2u - 2\omega_0^2 + 4\gamma^2$. La dérivée augmente et disparaît à $u = \omega_0^2 - 2\gamma^2$, ce qui est donc le point minimum de $h$ ; le point est admissible, c’est-à-dire positif, si et seulement si $\gamma^2 < \dfrac{\omega_0^2}{2}$. Suppléant
$$
h(\omega_0^2 - 2\gamma^2) = 4\gamma^4 + 4\gamma^2(\omega_0^2 - 2\gamma^2) = 4\gamma^2(\omega_0^2 - \gamma^2) ,
$$
qui donne la formule pour $A_{\max}$. Si au lieu de $\gamma^2 \geq \dfrac{\omega_0^2}{2}$, nous avons $h'(u) > 0$ pour chaque $u > 0$, donc $h$ augmente et l’amplitude diminue.
:::
::::

:::osservazione{#risonanza-senza-smorzamento titolo="Résonance sans amortissement"}
Si $\gamma = 0$ et la force motrice ont exactement la pulsation naturelle, $\Omega = \omega_0$, l’équation $\ddot{x} + \omega_0^2 x = \dfrac{F_0}{m}\cos(\omega_0 t)$ a la solution particulière
$$
x_p(t) = \frac{F_0}{2m\omega_0}\,t\sin(\omega_0 t) ,
$$
qui est obtenu avec la règle de résonance de la méthode des coefficients indéterminés. L’amplitude augmente *linéairement* dans le temps, car la force motrice transfère de l’énergie au système dans chaque cycle et aucune force ne la dissipe. Dans les systèmes réels, un petit amortissement limite la croissance à la valeur $A_{\max}$ du théorème sur résonance.
:::
