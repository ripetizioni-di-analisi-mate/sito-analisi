---
titolo: "Oscillations et ondes mécaniques"
sommario: "Étudier le mouvement harmonique simple des oscillateurs à ressort et des pendules. Décrire la propagation et la superposition des ondes ainsi que les modes stationnaires d’une corde."
---

## Période, fréquence et phase

:::definizione{#periodo-frequenza titolo="Grandeurs décrivant une oscillation"}
Un mouvement est **périodique** s’il se répète à intervalles réguliers. La **période** $T$ est le plus petit intervalle de temps au bout duquel le cycle recommence. Un corps qui se déplace le long d’une droite peut passer deux fois par la même position en un cycle. Un cycle est terminé lorsque le corps retrouve sa position et sa vitesse initiales. Lorsqu’un corps passe par sa position d’équilibre en se déplaçant vers la droite puis y repasse en se déplaçant vers la gauche, il a effectué un demi-cycle.

Si l’on compte $N$ oscillations complètes pendant une durée $\Delta t$, la **fréquence** $f$ vaut
$$
f=\frac{N}{\Delta t}=\frac{1}{T},
\qquad
\omega=2\pi f=\frac{2\pi}{T}.
$$
La fréquence est mesurée en hertz, avec $1\,\mathrm{Hz}=1\,\mathrm{s^{-1}}$. La pulsation $\omega$ se mesure en radians par seconde, car la **phase** augmente de $2\pi$ radians à chaque cycle.
:::

:::esempio{titolo="Compter les cycles et les intervalles"}
Si un chronomètre enregistre $20\,\mathrm{s}$ pour des oscillations complètes de $40$, alors $f=2.0\,\mathrm{Hz}$ et chaque oscillation prend $T=0.50\,\mathrm{s}$. Un capteur peut enregistrer le premier maximum à $t=0$ et le cinquième à $t=2\,\mathrm{s}$. Cinq maxima contiennent quatre intervalles complets, donc cette mesure donne aussi $T=\dfrac{2}{4}\,\mathrm{s}=0.50\,\mathrm{s}$.

Pour comparer deux oscillations de la même fréquence, nous pouvons comparer les temps de leur maxima. Un retard de $\dfrac{T}{4}$ donne une différence de phase de norme $\dfrac{\pi}{2}$. Une demi-période plus tard, un sinusoïde prend la valeur opposée. Une différence de phase de $\pi$ radians est donc appelée **opposition de phase**.
:::

:::attenzione
La pulsation et la fréquence décrivent la même oscillation avec différents nombres. Un oscillateur avec $\omega=20\,\mathrm{rad/s}$ a $f=\dfrac{20}{2\pi}\,\mathrm{Hz}\simeq3.18\,\mathrm{Hz}$ et chaque cycle dure $T=\dfrac{2\pi}{20}\,\mathrm{s}\simeq0.314\,\mathrm{s}$. Si $20$ était lu comme une fréquence, nous trouverions $T=\dfrac{1}{20}\,\mathrm{s}=0.050\,\mathrm{s}$, une période $2\pi$ fois plus courte que la vraie.
:::

## Mouvement harmonique simple

:::definizione{#moto-armonico titolo="Élongation dans un mouvement harmonique simple"}
Soit $x=0$ soit la position d’équilibre. Dans un simple mouvement harmonique, le déplacement est
$$
x(t)=A\cos(\omega t+\varphi),
\qquad A>0.
$$
L’amplitude $A$ est la valeur maximale de $|x|$. La phase initiale $\varphi$ détermine l’état au moment $t=0$. Pour $\varphi=0$, le corps commence à $x=A$. Pour $\varphi=\dfrac{\pi}{2}$, il commence à $x=0$ et se déplace dans $x<0$ à de petites périodes positives.

La projection d’un mouvement circulaire uniforme avec rayon $A$ et pulsation $\omega$ donne la même loi de déplacement. La projection de la vitesse tangentielle et de l’accélération centripète sur le même axe donne
$$
v(t)=-\omega A\sin(\omega t+\varphi),
\qquad
a(t)=-\omega^2x(t).
$$
À chaque position éloignée de l’équilibre, $a$ a le signe opposé à $x$. A l’équilibre, $|v|=\omega A$ et $a=0$. Aux points de retournement, $v=0$ et $|a|=\omega^2 A$, donc le corps inverse la direction.
:::

:::osservazione{titolo="Projection d’un mouvement circulaire uniforme"}
Le point $P$ tourne autour du cercle de rayon $A$ avec une vitesse angulaire $\omega$, et son rayon fait l’angle $\omega t+\varphi$ avec l’axe $x$. La projection $Q$ de $P$ sur l’axe a la coordination $A\cos(\omega t+\varphi)$, qui est la loi du déplacement harmonique. Une révolution complète de $P$ correspond à une oscillation complète de $Q$, donc le temps d’une révolution est la période $T$ et l’angle balayé en une seconde est la pulsation $\omega$. L’amplitude est le rayon du cercle et la phase initiale est l’angle de $P$ à $t=0$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="-2.6,0,2.9,0;0,0,1.414,1.414,A" segmenti="1.414,1.414,1.414,0" punti="1.414,1.414,pieno,P;1.414,0,pieno,Q" etichette="2.95,0.3,x" xmin=-3 xmax=3.2 ymin=-2.5 ymax=2.5 titolo="Le point $Q$ projette $P$ sur l’axe $x$ et se déplace en simple mouvement harmonique avec l’amplitude $A$"}

:::

:::esempio{titolo="Position, vitesse et direction du mouvement"}
Avec $A=0.050\,\mathrm{m}$, $T=0.50\,\mathrm{s}$ et $\varphi=0$, nous avons $\omega=4\pi\,\mathrm{rad/s}$. À $t=\dfrac{T}{4}=0.125\,\mathrm{s}$, la phase est $\dfrac{\pi}{2}$, donc $x=0$ et $v=-4\pi\cdot 0.050\,\mathrm{m/s}\simeq -0.628\,\mathrm{m/s}$. À $t=\dfrac{3T}{4}$, la position est à nouveau $x=0$, mais le sinus est $-1$ et la vitesse est positive. Le même point du chemin correspond donc à deux états différents.

::grafico{f="cos(pi*x/250);-sin(pi*x/250)" xmin=0 xmax=500 ymin=-1.3 ymax=1.3 nomi="t,rapport" legenda="\dfrac{x}{A};\dfrac{v}{\omega A}" punti="125,0,pieno;125,-1,pieno;375,0,pieno;375,1,pieno" titolo="Dans une période de 0,50 s, le corps passe par l’équilibre d’abord avec une vitesse négative, puis avec une vitesse positive. Temps en millisecondes."}

:::

:::esempio{titolo="Phase initiale à partir des conditions initiales"}
Un oscillateur avec $A=0.050\,\mathrm{m}$ et $\omega=4\pi\,\mathrm{rad/s}$ est à $x=0.025\,\mathrm{m}$ à $t=0$ et se dirige vers l’équilibre. De $x(0)=A\cos\varphi$ nous obtenons $\cos\varphi=\dfrac{1}{2}$, donc $\varphi=\dfrac{\pi}{3}$ ou $\varphi=-\dfrac{\pi}{3}$. La vitesse initiale $v(0)=-\omega A\sin\varphi$ doit être négative, car $x$ est décroissante, donc $\sin\varphi>0$ et la phase est $\varphi=\dfrac{\pi}{3}$. Puis $v(0)=-4\pi\cdot0.050\cdot\dfrac{\sqrt{3}}{2}\,\mathrm{m/s}\simeq-0.544\,\mathrm{m/s}$. La position initiale laisse à elle seule deux phases possibles, qui diffèrent dans la direction du mouvement.
:::

::::teorema{#velocita-posizione titolo="Vitesse en fonction de la position"}
En simple mouvement harmonique avec amplitude $A$ et pulsation $\omega$, l’amplitude de la vitesse à une position $x$ est
$$
|v|=\omega\sqrt{A^2-x^2}.
$$
La relation donne la norme de la vitesse à partir d’une seule mesure de position, sans connaître le temps. Avec $A=0.040\,\mathrm{m}$, $T=0.50\,\mathrm{s}$ et $x=0.024\,\mathrm{m}$, nous avons $\omega=4\pi\,\mathrm{rad/s}$ et $|v|=4\pi\sqrt{0.040^2-0.024^2}\,\mathrm{m/s}=4\pi\cdot0.032\,\mathrm{m/s}\simeq0.402\,\mathrm{m/s}$, plus petits que le $\omega A\simeq0.503\,\mathrm{m/s}$ maximum.

:::dimostrazione
De la loi sur le déplacement, $x=A\cos(\omega t+\varphi)$ et $v=-\omega A\sin(\omega t+\varphi)$. Le quating donne $x^2=A^2\cos^2(\omega t+\varphi)$ et $v^2=\omega^2A^2\sin^2(\omega t+\varphi)$. Comme $\sin^2\alpha=1-\cos^2\alpha$, nous avons $v^2=\omega^2A^2\left(1-\cos^2(\omega t+\varphi)\right)=\omega^2\left(A^2-x^2\right)$. Prendre la racine carrée des deux côtés donne la norme $|v|$.
:::
::::

## Masse, ressort et énergie

::::teorema{#massa-molla titolo="Période d’un oscillateur à ressort"}
Une masse $m$ se déplaçant le long de l’axe du ressort sous la force de restauration d’un ressort idéal avec oscillations constantes du ressort $k$ avec fréquence et période angulaires
$$
\omega=\sqrt{\frac{k}{m}},
\qquad
T=2\pi\sqrt{\frac{m}{k}}.
$$
Une masse plus grande a une accélération plus faible au même déplacement, de sorte que sa période est plus longue. Pour $m=0.50\,\mathrm{kg}$ et $k=200\,\mathrm{N/m}$, nous obtenons $\omega=20\,\mathrm{rad/s}$ et $T=\dfrac{\pi}{10}\,\mathrm{s}$. Si la masse quadruple à $k$ fixe, la période double.

:::dimostrazione
Mesurer $x$ à partir de l’équilibre. La loi de Hooke donne $F=-kx$. Comme $ma=F$, il s’ensuit que $a=-\dfrac{k}{m}x$. L’accélération est proportionnelle au déplacement avec le signe opposé, de sorte que le mouvement est harmonique et $\omega^2=\dfrac{k}{m}$. La période est la suivante : $T=\dfrac{2\pi}{\omega}$. Le même raisonnement s’applique à un ressort vertical si nous mesurons $x$ à partir de la position d’équilibre statique, où la force du ressort équilibre le poids.
:::
::::

:::esempio{titolo="Ressort vertical et allongement statique"}
Une masse $m=0.20\,\mathrm{kg}$ suspendue à un ressort vertical l’étend par $\Delta\ell=9.81\,\mathrm{cm}$ à l’équilibre. Dans cette position, la force du ressort équilibre le poids, $k\Delta\ell=mg$, donc $k=\dfrac{mg}{\Delta\ell}=\dfrac{0.20\cdot9.81}{0.0981}\,\mathrm{N/m}=20\,\mathrm{N/m}$. La période est $T=2\pi\sqrt{\dfrac{m}{k}}=2\pi\sqrt{\dfrac{0.20}{20}}\,\mathrm{s}\simeq0.628\,\mathrm{s}$. Comme $\dfrac{m}{k}=\dfrac{\Delta\ell}{g}$, nous pouvons également écrire $T=2\pi\sqrt{\dfrac{\Delta\ell}{g}}$, qui donne la même valeur à partir de l’extension statique seule.
:::

:::attenzione
La période d’un oscillateur harmonique ne dépend pas de l’amplitude. Avec $m=0.50\,\mathrm{kg}$ et $k=200\,\mathrm{N/m}$, nous avons $T=\dfrac{\pi}{10}\,\mathrm{s}\simeq0.314\,\mathrm{s}$ pour $A=0.050\,\mathrm{m}$ et $A=0.100\,\mathrm{m}$. Le doublement de l’amplitude quadruple l’énergie $\dfrac{1}{2}kA^2$, de $0.25\,\mathrm{J}$ à $1.00\,\mathrm{J}$, et double la vitesse maximale $\omega A$, de $1.0\,\mathrm{m/s}$ à $2.0\,\mathrm{m/s}$.
:::

::::teorema{#molle-parallelo-serie titolo="Ressorts en parallèle et en série"}
Deux ressorts idéaux avec constantes $k_1$ et $k_2$, attachés à la même masse de sorte qu’ils subissent la même extension (parallèle), sont équivalents à un ressort unique avec constante
$$
k=k_1+k_2.
$$
Deux ressorts reliés l’un après l’autre, qui transmettent la même force (série), sont équivalents à un ressort unique avec constante
$$
\frac{1}{k}=\frac{1}{k_1}+\frac{1}{k_2}.
$$
La constante équivalente nous permet d’utiliser $T=2\pi\sqrt{\dfrac{m}{k}}$ pour l’ensemble du système. Avec $k_1=100\,\mathrm{N/m}$, $k_2=300\,\mathrm{N/m}$ et $m=0.30\,\mathrm{kg}$, la disposition parallèle est $k=400\,\mathrm{N/m}$ et $T=2\pi\sqrt{\dfrac{0.30}{400}}\,\mathrm{s}\simeq0.172\,\mathrm{s}$. L’arrangement de série a $\dfrac{1}{k}=\dfrac{1}{100}+\dfrac{1}{300}=\dfrac{4}{300}$, c’est-à-dire $k=75\,\mathrm{N/m}$ et $T=2\pi\sqrt{\dfrac{0.30}{75}}\,\mathrm{s}\simeq0.397\,\mathrm{s}$.

:::dimostrazione
Dans la disposition parallèle, pour une extension $x$, les deux ressorts exercent des forces $k_1x$ et $k_2x$ dans la même direction. La force totale a norme $(k_1+k_2)x$, qui est la force d’un ressort avec la constante $k_1+k_2$.

Dans la configuration de la série, le point de jonction a une masse négligeable, de sorte que les deux ressorts transmettent la même force $F$. Les extensions sont $\dfrac{F}{k_1}$ et $\dfrac{F}{k_2}$ et l’extension totale est $x=F\left(\dfrac{1}{k_1}+\dfrac{1}{k_2}\right)$. Un ressort équivalent avec $k$ constant a, sous la même force, l’extension $x=\dfrac{F}{k}$. La comparaison des deux extensions donne la formule.
:::
::::

:::richiamo{titolo="Équation horaire de l’élongation d’un oscillateur à ressort"}
Une masse $m$ fixée à un ressort idéal avec $k$ se déplace avec $x(t)=A\cos(\omega t+\varphi)$ et $v(t)=-\omega A\sin(\omega t+\varphi)$, où $\omega=\sqrt{\dfrac{k}{m}}$, donc $m\omega^2=k$.
:::

::::teorema{#energia-armonica titolo="Énergie d’un oscillateur à ressort"}
Pour un oscillateur de ressort idéal sans dissipation, la mise en place d’énergie potentielle à zéro à l’équilibre donne l’énergie mécanique
$$
E=\frac{1}{2}mv^2+\frac{1}{2}kx^2
=\frac{1}{2}kA^2.
$$
La dernière égalité vient de l’évaluation de l’énergie à chaque tournant. Là, $|x|=A$ et la vitesse est nulle. A mi-chemin du point de tournant, $x=\dfrac{A}{2}$, la partie élastique est $\dfrac{E}{4}$, donc la partie cinétique est $\dfrac{3E}{4}$. La conservation de l’énergie donne
$$
|v|=\sqrt{\frac{k}{m}(A^2-x^2)}.
$$
Cette relation donne la norme de la vitesse à une position connue. Son signe dépend de la direction du mouvement à cet instant.

:::dimostrazione
L’énergie cinétique en fonction du temps est $\dfrac{1}{2}mv^2=\dfrac{1}{2}m\omega^2A^2\sin^2(\omega t+\varphi)$. Comme $m\omega^2=k$, il devient $\dfrac{1}{2}kA^2\sin^2(\omega t+\varphi)$. L’énergie élastique est $\dfrac{1}{2}kx^2=\dfrac{1}{2}kA^2\cos^2(\omega t+\varphi)$. La somme contient $\sin^2(\omega t+\varphi)+\cos^2(\omega t+\varphi)=1$, donc $E=\dfrac{1}{2}kA^2$ à chaque instant. Le résultat ne dépend pas du temps, donc l’énergie mécanique est conservée. De $\dfrac{1}{2}mv^2=E-\dfrac{1}{2}kx^2=\dfrac{1}{2}k\left(A^2-x^2\right)$ nous obtenons alors $v^2=\dfrac{k}{m}\left(A^2-x^2\right)$.
:::
::::

:::esempio{titolo="Bilan énergétique en position intermédiaire"}
Avec $k=200\,\mathrm{N/m}$, $m=0.50\,\mathrm{kg}$ et $A=0.050\,\mathrm{m}$, nous obtenons $E=0.25\,\mathrm{J}$. À $x=0.030\,\mathrm{m}$, l’énergie potentielle est $0.090\,\mathrm{J}$, donc $K=0.160\,\mathrm{J}$. À partir de $K=\dfrac{1}{2}mv^2$, il s’ensuit que $|v|=0.80\,\mathrm{m/s}$. La vitesse est négative si le corps se déplace vers $x=0$ à cet instant, parce que le corps est à droite de l’équilibre.

::grafico{f="10*x^2;250-10*x^2" xmin=-5 xmax=5 ymin=0 ymax=300 nomi="x,E (mJ)" legenda="\text{énergie élastique};\text{énergie cinétique}" punti="3,90,pieno;3,160,pieno" titolo="Énergies en tant que fonctions de $x$, avec $x$ en centimètres et énergies en millijoules. A $x=3\,\mathrm{cm}$, l’énergie élastique est $90\,\mathrm{mJ}$ et l’énergie cinétique est $160\,\mathrm{mJ}$, pour un total de $250\,\mathrm{mJ}$"}

:::

## Pendule simple et résonance

::::teorema{#pendolo titolo="Petites oscillations d’un pendule"}
Un simple pendule consiste en une masse de points suspendue à une corde inextensible de longueur $\ell$, avec une masse négligeable. Avec un frottement négligeable et de petits angles autour de la verticale, la période est
$$
T=2\pi\sqrt{\frac{\ell}{g}}.
$$
Pour $\ell=1.0\,\mathrm{m}$ et $g=9.81\,\mathrm{m/s^2}$, la période est d’environ $2.01\,\mathrm{s}$. La masse s’annule quand on calcule l’accélération. Un pendule un quart de long a la moitié de la période au même $g$.

:::dimostrazione
Mesurer l’angle $\theta$ de la verticale vers le bas et utiliser le déplacement d’arc signé $s=\ell\theta$. La tension dans la corde est radiale, donc la force tangentielle vient de la composante du poids, $-mg\sin\theta$. La division par $m$ donne $a_{\mathrm{tan}}=-g\sin\theta$. Pour les petits $\theta$ dans les radians, $\sin\theta\simeq\theta$. Il s’ensuit que $a_{\mathrm{tan}}\simeq-\dfrac{g}{\ell}s$, donc le mouvement le long de l’arc est approximativement harmonique avec $\omega=\sqrt{\dfrac{g}{\ell}}$, et la période est celle indiquée.
:::
::::

:::osservazione{titolo="Forces sur la masse du pendule"}
Le poids $m\vec{g}$ et la tension dans la corde agissent sur la masse. Le poids se résout en un composant $mg\cos\theta$ le long de la corde, qui, avec la tension, détermine l’accélération centripète et ne produit aucune accélération le long de l’arc, et un composant $mg\sin\theta$ tangent à l’arc, dirigé vers la position d’équilibre. Seule cette dernière accélère la masse le long de son chemin.

::grafico{assi=0 uguale=1 linee="-1.2,4 1.2,4;0,4 2.571,0.936" segmenti="0,4,0,-0.4;2.571,0.936,1.832,0.316;2.571,0.936,3.31,0.056" curve="4*sin(t),4-4*cos(t),-0.8,0.8" vettori="2.571,0.936,2.571,-0.564,mg;2.571,0.936,1.832,0.316,;2.571,0.936,3.31,0.056," punti="0,4,pieno,O;2.571,0.936,pieno" etichette="1.3,2.9,ℓ;0.18,3.1,θ;1.6,0.05,mg sinθ;3.45,-0.1,mg cosθ" xmin=-1.5 xmax=4.5 ymin=-1 ymax=4.6 titolo="Le poids se résout en un composant le long de la corde et un composant tangent à l’arc, dirigé vers la position d’équilibre"}

:::

:::esempio{titolo="Longueur du pendule pour une période donnée"}
Un pendule a la période $T=2.00\,\mathrm{s}$, c’est-à-dire qu’il complète une demi-oscillation dans $1.00\,\mathrm{s}$. De $T=2\pi\sqrt{\dfrac{\ell}{g}}$ nous obtenons $\ell=\dfrac{gT^2}{4\pi^2}=\dfrac{9.81\cdot4.00}{4\pi^2}\,\mathrm{m}\simeq0.994\,\mathrm{m}$. Pendant une période de trois fois plus longue, la longueur doit être neuf fois plus grande, soit environ $8.95\,\mathrm{m}$.
:::

:::attenzione
La formule pour la période s’appuie sur l’approximation $\sin\theta\simeq\theta$. Pour une amplitude de $60^\circ$, nous avons $\theta=\dfrac{\pi}{3}\,\mathrm{rad}$ et $\sin\theta=\dfrac{\sqrt{3}}{2}$, environ $17\%$ de moins que $\theta$. À grands angles, la force de restauration s’écarte d’une loi linéaire et la période dépend également de l’amplitude.
:::

:::osservazione{titolo="Période exacte et amplitude"}
Un calcul numérique de la période sans l’approximation $\sin\theta\simeq\theta$ donne, par rapport à la valeur $2\pi\sqrt{\dfrac{\ell}{g}}$, une augmentation d’environ $0.2\%$ pour une amplitude de $10^\circ$, d’environ $1.7\%$ pour $30^\circ$, et d’environ $7.3\%$ pour $60^\circ$. Pour $10^\circ$ et une période de $2.0\,\mathrm{s}$, la différence est donc d’environ $4\,\mathrm{ms}$.
:::

:::osservazione
La friction enlève l’énergie d’un oscillateur et réduit son amplitude au fil du temps. Une force extérieure périodique peut compenser la dissipation. Avec un faible amortissement, l’amplitude en état d’équilibre atteint un maximum lorsque la fréquence de la force est proche de la fréquence naturelle du système. Ce phénomène s’appelle **résonance**. Par exemple, pousser une balance une fois par cycle dans la direction où le siège se déplace ajoute de l’énergie à chaque poussée. La dissipation limite l’amplitude atteinte.
:::

:::esempio{titolo="Fréquence propre et courbe de résonance"}
Un pendule de longueur $\ell=2.50\,\mathrm{m}$ a la période $T=2\pi\sqrt{\dfrac{2.50}{9.81}}\,\mathrm{s}\simeq3.17\,\mathrm{s}$, donc sa fréquence naturelle est $f_0=\dfrac{1}{T}\simeq0.315\,\mathrm{Hz}$. Une poussée répétée à cette fréquence transfère de l’énergie dans chaque cycle. Si la poussée a la fréquence $\dfrac{f_0}{2}$ ou $2f_0$, l’amplitude atteinte est beaucoup plus faible, comme le montre la courbe.

::grafico{f="1/sqrt((1-x^2)^2+0.04*x^2)" xmin=0 xmax=2 ymin=0 ymax=6 nomi="f/f₀,A" titolo="Comportement qualitatif de l’amplitude en état d’équilibre, en unités arbitraires, en fonction de $\dfrac{f}{f_0}$ pour un faible amortissement"}

:::

## Propagation et lecture de graphiques

:::definizione{#onda titolo="Ondes mécaniques et célérité"}
Une **onde mécanique** est une perturbation qui se propage à travers un milieu. Sur une corde, laissez l’axe $x$ tourner le long de la corde au repos. La valeur $y(x,t)$ est le déplacement transversal du point sur la corde dont la coordonnée d’équilibre est $x$. Au fil de la onde, le point se déplace dans la direction transversale. Une crête avance le long de la corde parce que les points successifs atteignent leur maximum à des moments successifs. La crête et un point sur la corde ont donc des vitesses différentes. Dans une onde longitudinale, comme le son dans un fluide, les déplacements locaux sont parallèles à la direction de propagation.

La **longueur d’onde** $\lambda$ est la distance entre deux crêtes successives observées à un instant. La **période** $T$ est le temps entre le passage de deux crêtes successives à travers le même point. Comme une crête voyage $\lambda$ dans le temps $T$, l’amplitude de la vitesse de l’onde est
$$
u=\frac{\lambda}{T}=\lambda f.
$$
:::

:::osservazione{titolo="Fronts d’ondes"}
Sur une surface d’eau, une source ponctuelle produit des crêtes circulaires qui s’éloignent de la source. Un **front d’onde** est l’ensemble de points atteint par la perturbation avec la même phase, et deux fronts d’onde successifs de la même phase sont séparés par $\lambda$. La direction de propagation est perpendiculaire aux fronts d’onde. Avec $f=4.0\,\mathrm{Hz}$ et $\lambda=0.050\,\mathrm{m}$, nous avons $u=\lambda f=0.20\,\mathrm{m/s}$. $5.0\,\mathrm{s}$ après l’activation de la source, le premier front d’onde a un rayon $r=ut=1.0\,\mathrm{m}$, et entre la source et le front d’onde il y a des longueurs d’onde $\dfrac{1.0}{0.050}=20$.

::grafico{assi=0 uguale=1 curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29;4*cos(t),4*sin(t),0,6.29" vettori="0,0,2.12,2.12," segmenti="1,0,2,0" punti="0,0,pieno,S" etichette="1.5,0.3,λ" xmin=-4.6 xmax=4.6 ymin=-4.4 ymax=4.4 titolo="Fronts circulaires d’une source ponctuelle $S$, espacés de $\lambda$. La flèche montre la direction de propagation"}

:::

:::esempio{titolo="Représentation spatiale et enregistrement temporel d’une même onde"}
Dans le premier graphique, $t=0$ est fixé et l’axe horizontal représente la position $x$. Les ciseaux sont séparés par $2\,\mathrm{m}$, donc $\lambda=2\,\mathrm{m}$. Le deuxième graphique suit le seul point $x=0$. L’axe horizontal représente le temps $t$ et les maxima sont séparés par $0.20\,\mathrm{s}$, donc $T=0.20\,\mathrm{s}$. La onde voyage à $u=\dfrac{2}{0.20}\,\mathrm{m/s}=10\,\mathrm{m/s}$.

::grafico{f="3*cos(pi*x)" xmin=0 xmax=4.2 ymin=-4 ymax=4 nomi="x,y (cm)" punti="0,3,pieno;2,3,pieno;4,3,pieno" titolo="Profilé à t = 0, avec crêtes à x = 0 m, 2 m et 4 m. Coordonnées horizontales en mètres."}

::grafico{f="3*cos(pi*x/100)" xmin=0 xmax=400 ymin=-4 ymax=4 nomi="t,y (cm)" punti="0,3,pieno;200,3,pieno;400,3,pieno" titolo="Déplacement à x = 0, avec maxima à t = 0 ms, 200 ms et 400 ms. Temps en millisecondes."}

Une crête et l’abreuvoir adjacent sont séparés par $\dfrac{\lambda}{2}=1\,\mathrm{m}$. La différence verticale entre les mêmes points est de $6\,\mathrm{cm}$, deux fois l’amplitude, car les coordonnées verticales sont $+3\,\mathrm{cm}$ et $-3\,\mathrm{cm}$. La longueur d’onde est lue sur l’axe $x$, l’amplitude sur l’axe $y$.
:::

:::attenzione
La vitesse des ondes $u$ et la vitesse d’un point sur la corde sont différentes quantités. Pour une onde avec $A=3.0\,\mathrm{cm}$ et $T=0.20\,\mathrm{s}$ voyageant à $u=10\,\mathrm{m/s}$, un point sur la corde a une vitesse transversale maximale $\omega A=\dfrac{2\pi}{0.20}\cdot0.030\,\mathrm{m/s}\simeq0.94\,\mathrm{m/s}$, environ onze fois plus petite que $u$. Le point se déplace dans la direction transversale, tandis que la perturbation avance le long de la corde.
:::

## Équation d’une onde harmonique

:::definizione{#equazione-onda titolo="Nombre d’onde et sens de propagation"}
Pour une onde harmonique qui voyage dans le sens de l’augmentation de $x$, nous écrivons
$$
y(x,t)=A\cos(kx-\omega t+\varphi),
\qquad
k=\frac{2\pi}{\lambda},
\qquad
u=\frac{\omega}{k}.
$$
Le nombre d’onde $k$ est la variation de la phase par unité de longueur et est mesuré en $\mathrm{rad/m}$. Dans cette section, le symbole $k$ indique le nombre d’onde parce qu’il multiplie une longueur. Pour trouver la direction de propagation, suivez une crête qui reste à la même phase. Entre deux fois nous avons $k\Delta x-\omega\Delta t=0$, donc $\Delta x=\dfrac{\omega}{k}\Delta t>0$ pour $\Delta t>0$. Si la phase est $kx+\omega t+\varphi$, la même condition donne $\Delta x=-\dfrac{\omega}{k}\Delta t<0$.

À un moment fixe, la différence de phase entre deux positions est de $k\Delta x$. Les points séparés par $\dfrac{\lambda}{2}$ ont donc des déplacements opposés au même instant. A une position fixe, dans la onde allant vers l’augmentation de $x$, la phase change de $-\omega\Delta t$. Une longueur d’onde complète dans l’espace ou une période complète dans le temps ramène le cosinus à la même valeur.
:::

:::esempio{titolo="La crête avance alors que le point à la crête est au repos"}
Pour $y(x,t)=0.03\cos(2\pi x-8\pi t)$, avec des distances en mètres et des temps en secondes, nous trouvons $\lambda=1\,\mathrm{m}$ et $u=4\,\mathrm{m/s}$. La crête qui traverse l’origine à $t=0$ satisfait $2\pi x-8\pi t=0$, donc à $t=0.10\,\mathrm{s}$ elle est à $x=0.40\,\mathrm{m}$. A cet instant, le point matériel est au maximum de son oscillation, de sorte que sa vitesse transversale instantanée est nulle. Sa vitesse maximale, atteinte en passant par l’équilibre, est de $\omega A=0.24\pi\,\mathrm{m/s}$.
:::

:::esempio{titolo="Onde se propageant dans le sens des x décroissants"}
Pour $y(x,t)=0.040\cos(\pi x+6\pi t)$, avec des distances en mètres et des temps en secondes, la phase contient $+\omega t$, donc la propagation est vers la diminution $x$. La comparaison avec la forme générale donne $k=\pi\,\mathrm{rad/m}$ et $\omega=6\pi\,\mathrm{rad/s}$. Il s’ensuit que $\lambda=\dfrac{2\pi}{k}=2\,\mathrm{m}$, $f=\dfrac{\omega}{2\pi}=3\,\mathrm{Hz}$ et $u=\dfrac{\omega}{k}=6\,\mathrm{m/s}$, qui coïncident avec $\lambda f$.
:::

:::esempio{titolo="Différence de phase entre deux points"}
Dans une onde avec $\lambda=1.0\,\mathrm{m}$, deux points à $x_1=0.10\,\mathrm{m}$ et $x_2=0.35\,\mathrm{m}$ ont, au même instant, une différence de phase $k\Delta x=\dfrac{2\pi}{1.0}\cdot0.25=\dfrac{\pi}{2}$. Pour $\Delta x=0.50\,\mathrm{m}$, la différence est $\pi$ et les points sont en opposition de phase, pour $\Delta x=1.0\,\mathrm{m}$, c’est $2\pi$ et les points sont en phase.
:::

:::teorema{#velocita-su-corda titolo="Célérité d’une onde sur une corde tendue"}
Pour les petites perturbations transversales sur un cordon uniforme idéal avec la tension $F_T$ et la masse par unité de longueur $\mu$, nous avons
$$
u=\sqrt{\frac{F_T}{\mu}}.
$$
En appliquant quatre fois la tension à la même corde, la vitesse double. Si une longueur de corde $2.0\,\mathrm{m}$ a une masse $20\,\mathrm{g}$, alors $\mu=0.010\,\mathrm{kg/m}$. Avec $F_T=100\,\mathrm{N}$, nous obtenons $u=100\,\mathrm{m/s}$. La source définit la fréquence. À une jonction avec une corde qui a une vitesse d’onde différente, les deux segments doivent osciller à la même fréquence à la jonction, donc $\lambda=\dfrac{u}{f}$ change.
:::

:::osservazione{titolo="Influence de la tension et de la masse linéique"}
Le rapport $\dfrac{F_T}{\mu}$ a des unités $\dfrac{\mathrm{kg\cdot m/s^2}}{\mathrm{kg/m}}=\mathrm{m^2/s^2}$, donc sa racine carrée est une vitesse. Une corde sous une tension plus grande transmet la perturbation plus rapidement, car la force qui retourne un segment vers l’équilibre est plus grande. Une corde de plus de masse par unité de longueur répond plus lentement, car chaque segment a plus de masse à accélérer. À la même tension, une densité $\mu$ quatre fois plus grande réduit de moitié la vitesse.
:::

## Superposition et réflexion

:::teorema{#sovrapposizione titolo="Ajouter des perturbations"}
Dans le régime linéaire, le déplacement résultant est la somme algébrique des déplacements que les ondes produiraient séparément. Pour deux ondes identiques en phase, la somme a une amplitude $2A$. Pour deux ondes identiques dans l’opposition de phase, le déplacement résultant est nul. Si les ondes sont en opposition de phase mais ont des amplitudes $5\,\mathrm{cm}$ et $2\,\mathrm{cm}$, l’amplitude résultante au point de chevauchement est $3\,\mathrm{cm}$. Lorsque la première perturbation est à $+5\,\mathrm{cm}$, la seconde est à $-2\,\mathrm{cm}$ et le déplacement total est $+3\,\mathrm{cm}$.

La somme s’applique à **déplacement**. Les quantités d’énergie dépendent du carré de l’amplitude dans des conditions autrement égales, de sorte que la distribution de l’énergie dépend aussi de la phase relative.
:::

:::esempio{titolo="Réflexion d’une impulsion à une extrémité fixe ou libre"}
Supposons qu’un pouls avec déplacement positif arrive. À une fin fixe, le déplacement total doit être nul en tout temps. L’impulsion réfléchie doit donc fournir un déplacement en face de l’impulsion incidente à la limite et retourne inversée. Une extrémité libre idéale peut se déplacer. Son état de limite est la pente zéro, et l’incident et les impulsions réfléchies ont le même signe. Dans les deux cas, l’impulsion réfléchie se déplace dans la direction opposée à l’incident.
:::

:::osservazione{titolo="Temps de trajet aller-retour"}
Sur une corde de longueur $L=12\,\mathrm{m}$ avec $u=40\,\mathrm{m/s}$, une impulsion réfléchie à l’extrémité lointaine revient à son point de départ après $\Delta t=\dfrac{2L}{u}=\dfrac{24}{40}\,\mathrm{s}=0.60\,\mathrm{s}$, quel que soit le type de fin, car seul le signe de l’impulsion change. Cette période est la période du fondamental d’une corde fixée aux deux extrémités, parce que $\dfrac{2L}{u}=\dfrac{1}{f_1}$.
:::

:::attenzione
Deux ondes qui se chevauchent ne s’annulent pas de façon permanente. Deux impulsions avec des déplacements $+5\,\mathrm{cm}$ et $-5\,\mathrm{cm}$ qui se rencontrent sur une corde donnent, à l’instant où elles coïncident, un déplacement zéro à chaque point. Les impulsions restent alors inchangées, chacune dans sa propre direction, car la superposition est une somme de déplacements. Au moment de la coïncidence, la corde est droite, mais ses points ont une vitesse transversale non nulle et l’énergie est entièrement cinétique.
:::

:::richiamo{titolo="Formule de somme à produit pour le cosinus"}
Pour chaque paire d’angles $\alpha$ et $\beta$ nous avons $\cos\alpha+\cos\beta=2\cos\!\left(\dfrac{\alpha+\beta}{2}\right)\cos\!\left(\dfrac{\alpha-\beta}{2}\right)$.
:::

::::teorema{#interferenza-armonica titolo="Somme de deux ondes harmoniques avec une différence de phase"}
Deux ondes avec la même fréquence et la même amplitude $A$, voyageant dans la même direction avec la différence de phase $\delta$, ont comme somme
$$
A\cos(kx-\omega t)+A\cos(kx-\omega t+\delta)=2A\cos\!\left(\dfrac{\delta}{2}\right)\cos\!\left(kx-\omega t+\dfrac{\delta}{2}\right).
$$
L’amplitude résultante est $2A\left|\cos\dfrac{\delta}{2}\right|$. Il est égal à $2A$ pour $\delta=2m\pi$ et disparaît pour $\delta=(2m+1)\pi$, avec $m$ un entier. Si les deux ondes commencent en phase à partir de différentes sources et arrivent à un point après des chemins qui diffèrent par $\Delta r$, alors $\delta=k\,\Delta r=\dfrac{2\pi\,\Delta r}{\lambda}$. Les ondes se renforcent pour $\Delta r=m\lambda$ et annulent pour $\Delta r=\left(m+\dfrac{1}{2}\right)\lambda$.

Avec $\lambda=0.50\,\mathrm{m}$, à un point $2.00\,\mathrm{m}$ d’une source et $2.75\,\mathrm{m}$ de l’autre, nous avons $\Delta r=0.75\,\mathrm{m}=\dfrac{3}{2}\lambda$, donc $\delta=3\pi$ et l’amplitude est zéro. À un moment avec $\Delta r=1.00\,\mathrm{m}=2\lambda$ nous avons $\delta=4\pi$ et l’amplitude est $2A$. Pour $\delta=\dfrac{\pi}{2}$, l’amplitude résultante est $2A\cos\dfrac{\pi}{4}=\sqrt{2}A\simeq1.41\,A$, comme le montre le graphique.

::grafico{f="cos(pi*x);cos(pi*x+pi/2);sqrt(2)*cos(pi*x+pi/4)" xmin=0 xmax=4 ymin=-2 ymax=2 nomi="x,y/A" legenda="\text{onde 1};\text{onde 2};\text{somme}" titolo="Profils à $t=0$ de deux ondes avec une différence de phase de $\dfrac{\pi}{2}$ et de leur somme, avec amplitude $\sqrt{2}A$. Coordonnées horizontales en mètres, avec $\lambda=2\,\mathrm{m}$"}

:::dimostrazione
Définit les valeurs $\alpha=kx-\omega t$ et $\beta=kx-\omega t+\delta$. La moitié est $\dfrac{\alpha+\beta}{2}=kx-\omega t+\dfrac{\delta}{2}$ et la moitié est $\dfrac{\alpha-\beta}{2}=-\dfrac{\delta}{2}$. Le cosinus est même, donc $\cos\!\left(-\dfrac{\delta}{2}\right)=\cos\dfrac{\delta}{2}$ et la formule de somme à produit donne l’égalité déclarée. Le facteur $2A\cos\dfrac{\delta}{2}$ ne dépend pas de $x$ et $t$, alors que le second oscille entre $-1$ et $1$, de sorte que l’amplitude est $2A\left|\cos\dfrac{\delta}{2}\right|$. Le cosinus de $\dfrac{\delta}{2}$ est égale à $\pm1$ si $\dfrac{\delta}{2}=m\pi$, c’est-à-dire $\delta=2m\pi$, et à $0$ si $\dfrac{\delta}{2}=\dfrac{\pi}{2}+m\pi$, c’est-à-dire $\delta=(2m+1)\pi$. Enfin, une différence de trajet $\Delta r$ est équivalente à une différence de phase $k\,\Delta r$, car la phase change de $k$ pour chaque mètre.
:::
::::

## Onde stationnaire sur une corde

::::teorema{#onde-stazionarie titolo="Nœuds, ventres et harmoniques"}
Sur une corde idéale de longueur $L$ fixée aux deux extrémités, un seul mode debout a longueur d’onde et fréquence
$$
\lambda_n=\frac{2L}{n},
\qquad
f_n=\frac{nu}{2L},
\qquad n=1,2,3,\ldots
$$
Les **nœuds** sont des points où le déplacement reste nul en tout temps. Entre deux nœuds successifs, il y a un **ventre**, un point où l’amplitude d’oscillation est maximale. Les nœuds successifs sont séparés de $\dfrac{\lambda_n}{2}$ et la distance entre un noeud et l’antidode adjacent est de $\dfrac{\lambda_n}{4}$. Le mode $n=1$ est le fondamental.

:::dimostrazione
Deux ondes sinusoïdales identiques qui se déplacent dans des directions opposées peuvent être représentées par $A\sin(kx-\omega t)$ et $A\sin(kx+\omega t)$. La formule d’addition sinusale donne leur somme
$$
y(x,t)=2A\sin(kx)\cos(\omega t).
$$
L’amplitude locale est $2A|\sin(kx)|$, donc ses zéros restent fixés dans l’espace. Pour un nœud à $x=L$ en plus de celui à $x=0$, nous avons besoin de $kL=n\pi$. L’utilisation de $k=\dfrac{2\pi}{\lambda_n}$ donne $L=n\dfrac{\lambda_n}{2}$, et $u=\lambda_n f_n$ donne alors la fréquence autorisée.
:::
::::

:::esempio{titolo="Troisième harmonique d’une corde"}
Pour une corde $3\,\mathrm{m}$ avec $u=60\,\mathrm{m/s}$, la fréquence fondamentale est $f_1=10\,\mathrm{Hz}$. La troisième harmonique a la fréquence $f_3=30\,\mathrm{Hz}$ et la longueur d’onde $\lambda_3=2\,\mathrm{m}$, car trois intervalles d’un mètre s’étendent sur la corde. Les nœuds internes sont donc à $x=1\,\mathrm{m}$ et $x=2\,\mathrm{m}$. Les trois ventres se trouvent à mi-chemin entre les nœuds. À certains moments, toute la corde se trouve sur la droite d’équilibre, mais les ventres la traversent à une vitesse maximale. Seuls les nœuds restent immobiles.

::grafico{f="sin(pi*x/3);sin(pi*x)" xmin=0 xmax=3 ymin=-1.3 ymax=1.3 nomi="x,profil" legenda="\text{fondamentale};\text{troisième harmonique}" punti="0,0,pieno;1,0,pieno;2,0,pieno;3,0,pieno" titolo="Profils de l’harmonique fondamental et troisième. Les points marqués sont des nœuds du troisième harmonique. Coordonnées horizontales en mètres."}

:::

:::attenzione
Les nœuds d’un mode ne sont pas des nœuds des autres modes. Sur une corde de longueur $L=1.0\,\mathrm{m}$ fixée aux deux extrémités, le point médian $x=0.50\,\mathrm{m}$ est un ventre du fondamental, parce que $\sin\dfrac{\pi\cdot0.50}{1.0}=1$ et un noeud du second harmonique, parce que $\sin\dfrac{2\pi\cdot0.50}{1.0}=\sin\pi=0$.
:::

:::esempio{titolo="Corde de guitare"}
Une corde avec $L=0.65\,\mathrm{m}$, $\mu=4.0\cdot10^{-3}\,\mathrm{kg/m}$ et la tension $F_T=80\,\mathrm{N}$ a la vitesse $u=\sqrt{\dfrac{80}{4.0\cdot10^{-3}}}\,\mathrm{m/s}=\sqrt{20000}\,\mathrm{m/s}\simeq141\,\mathrm{m/s}$ et fondamentale $f_1=\dfrac{u}{2L}\simeq109\,\mathrm{Hz}$. En appuyant sur la corde au point médian de sa longueur, la partie vibrante $L'=0.325\,\mathrm{m}$ et la fréquence doublent, pour atteindre environ $218\,\mathrm{Hz}$, car $f_1$ est inversement proportionnel à $L$.
:::
