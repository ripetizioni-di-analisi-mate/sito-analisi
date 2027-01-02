---
titolo: "Mouvement de particules chargées dans des champs électriques et magnétiques"
sommario: "Étudier le mouvement d’une particule chargée dans un champ électrique ou magnétique uniforme, de la déviation parabolique aux trajectoires circulaires et hélicoïdales. Appliquer ces résultats au sélecteur de vitesse, à l’expérience de Thomson, au spectromètre de masse, au cyclotron et à l’effet Hall."
---

## Mouvement dans un champ électrique uniforme

:::richiamo{titolo="Champ électrique entre deux plaques"}
Entre deux plaques planes parallèles distantes de $d$ et soumises à une différence de potentiel $\Delta V$, le champ électrique est uniforme et perpendiculaire aux plaques. Il est dirigé de la plaque positive vers la plaque négative et sa norme vaut $E = \dfrac{\Delta V}{d}$. Une charge $q$ placée dans ce champ subit une force $\vec{F} = q\,\vec{E}$. Lorsque la charge passe d’une plaque à l’autre, le champ exerce sur elle un travail $W = q\,\Delta V$. Le travail est noté $W$.
:::

:::richiamo{titolo="Théorème de l’énergie cinétique"}
Le travail total effectué par les forces agissant sur un objet de masse $m$ équivaut au changement de son énergie cinétique $K = \dfrac{1}{2} m v^2$.
:::

::::teorema{#accelerazione-tra-armature titolo="Particules accélérées entre deux plaques"}
Une particule de masse $m$ et charge $q$ commence à partir du repos près d’une plaque et se déplace à travers une différence de potentiel $\Delta V$ dans la direction dans laquelle la force électrique l’accélère. Si la force électrique est la seule force, la particule se déplace en ligne droite avec une accélération constante. Son accélération et sa vitesse finale sont
$$
a = \frac{|q|\,E}{m} = \frac{|q|\,\Delta V}{m\,d} ,
\qquad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
Les plaques à petit trou sont utilisées pour produire des faisceaux de particules à une vitesse connue, comme dans un tube cathodique. Un électron accéléré du repos jusqu’à $\Delta V = 100\,\mathrm{V}$ atteint une vitesse de
$$
v = \sqrt{\frac{2 \cdot 1.60 \cdot 10^{-19} \cdot 100}{9.11 \cdot 10^{-31}}}\,\mathrm{m/s} \approx 5.9 \cdot 10^6\,\mathrm{m/s} ,
$$
qui est à peu près $2\,\%$ de la vitesse de la lumière.

::grafico{assi=0 uguale=1 linee="0,-1.5 0,1.5;3,-1.5 3,-0.15;3,0.15 3,1.5" vettori="0.6,1.0,2.4,1.0,E;0.6,-1.0,2.4,-1.0,E;0.3,0,1.3,0,F;3.2,0,4.4,0,v" punti="0.3,0,pieno" etichette="-0.45,1.1,+;-0.45,0.1,+;-0.45,-0.9,+;3.2,1.1,−;3.2,-0.9,−;0.15,-0.45,+q" xmin=-0.8 xmax=4.8 ymin=-1.8 ymax=1.8 titolo="Une charge positive libérée du repos près de la plaque positive subit une force $q\vec{E}$, accélère vers la plaque négative, et sort par le trou à la vitesse $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$"}

:::dimostrazione
La force électrique $q\,\vec{E}$ est constante car le champ est uniforme. Par la deuxième loi de Newton, l’accélération est donc constante et a une norme $a = \dfrac{|q|\,E}{m}$. La particule commence par le repos, et la force agit le long de la ligne de champ, de sorte que la particule se déplace en ligne droite avec une accélération constante. La substitution de $E = \dfrac{\Delta V}{d}$ donne la première formule.

Pour trouver la vitesse finale, utilisez le théorème travail-énergie. Le champ fonctionne $W = |q|\,\Delta V$, et l’énergie cinétique initiale est zéro, donc
$$
|q|\,\Delta V = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v^2 = \frac{2\,|q|\,\Delta V}{m}
\quad\Longrightarrow\quad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
:::
::::

:::definizione{#elettronvolt titolo="Électronvolt"}
Un **électronique** est l’énergie acquise par une particule avec charge $e$ lorsqu’elle passe par une différence de potentiel de $1\,\mathrm{V}$ :
$$
1\,\mathrm{eV} = 1.60 \cdot 10^{-19}\,\mathrm{C} \cdot 1\,\mathrm{V} = 1.60 \cdot 10^{-19}\,\mathrm{J} .
$$
Les multiples $1\,\mathrm{keV} = 10^3\,\mathrm{eV}$ et $1\,\mathrm{MeV} = 10^6\,\mathrm{eV}$ sont également utilisés. Les énergies de particules sont de très petits nombres dans les joules, mais prennent des valeurs numériques plus pratiques dans les volts d’électrons. De plus, une particule avec charge $e$ accélérée du repos à travers les volts $\Delta V$ a une énergie cinétique de volts d’électrons $\Delta V$. Par exemple, un proton accéléré par $5.0\,\mathrm{kV}$ a $K = 5.0\,\mathrm{keV} = 5.0 \cdot 10^3 \cdot 1.60 \cdot 10^{-19}\,\mathrm{J} = 8.0 \cdot 10^{-16}\,\mathrm{J}$, alors qu’une particule alpha avec charge $2e$ accélérée par la même différence de potentiel a $K = 10\,\mathrm{keV}$.
:::

:::osservazione{#peso-trascurabile titolo="Poids et vitesses négligeables"}
Le poids des particules est négligé tout au long de ce chapitre. Pour un électron dans un champ de $6.0 \cdot 10^3\,\mathrm{V/m}$, la force électrique a norme $e E = 1.60 \cdot 10^{-19} \cdot 6.0 \cdot 10^3\,\mathrm{N} = 9.6 \cdot 10^{-16}\,\mathrm{N}$, tandis que le poids de l’électron est $m_e\,g = 9.11 \cdot 10^{-31} \cdot 9.8\,\mathrm{N} \approx 8.9 \cdot 10^{-30}\,\mathrm{N}$, plus petit par un facteur d’environ $10^{14}$. Nous supposons également que les vitesses sont faibles par rapport à $c = 3.00 \cdot 10^8\,\mathrm{m/s}$, de sorte que les lois de la mécanique classique s’appliquent. Lorsque $v$ dépasse quelques dixièmes de $c$, les formules de relativité sont nécessaires. Voir le chapitre sur la dynamique et l’énergie dans la relativité spéciale.
:::

## Déviation dans un champ électrique

::::teorema{#deflessione-campo-elettrico titolo="Déviation dans un champ électrique uniforme"}
Une particule de masse $m$ et charge $q$ se déplace à la vitesse $v_0$ dans l’espace entre deux plaques de longueur $L$. Sa vitesse est parallèle aux plaques et donc perpendiculaire au champ uniforme $\vec{E}$. Choisir l’axe $x$ dans la direction de $\vec{v}_0$ et l’axe $y$ dans la direction de la force électrique. La particule suit alors un arc de **Parabole** avec équation
$$
y = \frac{|q|\,E}{2 m v_0^2}\, x^2 ,
$$
A la fin des plaques, où $x = L$, son déplacement est $y_L$, et sa vitesse fait un angle $\theta$ avec sa direction initiale, où
$$
y_L = \frac{|q|\,E\,L^2}{2 m v_0^2} ,
\qquad
\tan\theta = \frac{|q|\,E\,L}{m v_0^2} .
$$
C’est le même mouvement que celui d’un projectile lancé horizontalement, avec la force électrique prenant la place de la gravité. Un électron entre à $v_0 = 2.0 \cdot 10^7\,\mathrm{m/s}$ entre des plaques de longueur $5.0\,\mathrm{cm}$, séparées par $1.5\,\mathrm{cm}$, avec $\Delta V = 90\,\mathrm{V}$. Le champ a norme $E = \dfrac{90}{0.015}\,\mathrm{V/m} = 6.0 \cdot 10^3\,\mathrm{V/m}$, donc
$$
y_L = \frac{1.60 \cdot 10^{-19} \cdot 6.0 \cdot 10^3 \cdot (0.050)^2}{2 \cdot 9.11 \cdot 10^{-31} \cdot (2.0 \cdot 10^7)^2}\,\mathrm{m} \approx 3.3 \cdot 10^{-3}\,\mathrm{m} ,
\qquad
\tan\theta \approx 0.13 ,
$$
c’est-à-dire, $\theta \approx 7.5^\circ$. Le déplacement de $3.3\,\mathrm{mm}$ est inférieur à la moitié de la distance entre les plaques, de sorte que l’électron, qui est entré à mi-chemin entre elles, laisse sans frapper l’une ou l’autre.

::grafico{assi=0 uguale=1 linee="0,1 4,1;0,-1 4,-1;-1.4,0 0,0;7,-1.4 7,2.2" curve="t,0.0375*t^2,0,4;4+t,0.6+0.3*t,0,3" legenda=0 vettori="0,0,1,0,v₀;1.5,-0.25,1.5,-0.85,E;3,-0.25,3,-0.85;2.2,0.18,2.2,0.85,F" segmenti="0,0,7,0;4,0,4,0.6" punti="0,0,pieno" etichette="0.5,1.15,+;1.5,1.15,+;2.5,1.15,+;3.5,1.15,+;0.5,-1.4,−;1.5,-1.4,−;2.5,-1.4,−;3.5,-1.4,−;4.15,0.25,yₗ;1.9,-1.75,L;7.2,1.6,écran;-0.6,0.3,e⁻" xmin=-1.6 xmax=8.2 ymin=-2 ymax=2.4 titolo="Un électron entre les plaques avec une vitesse $\vec{v}_0$ perpendiculaire à $\vec{E}$. La force pointe en face du champ, le chemin est un arc parabolique, et au-delà des plaques, l’électron continue en droite droite vers l’écran"}

:::dimostrazione
La force électrique a une norme constante $|q|\,E$ et pointe le long de l’axe $y$. Aucune force n’agit le long de l’axe $x$, de sorte que le mouvement dans la direction $x$ est à vitesse constante :
$$
x = v_0\, t .
$$
Le long de l’axe $y$, l’accélération est constante, $a = \dfrac{|q|\,E}{m}$, et la vitesse initiale est nulle. Le mouvement dans la direction $y$ a donc une accélération constante :
$$
y = \frac{1}{2}\, a\, t^2 = \frac{|q|\,E}{2m}\, t^2 ,
\qquad
v_y = a\, t = \frac{|q|\,E}{m}\, t .
$$
La première équation donne $t = \dfrac{x}{v_0}$. Substituer cela à la seconde équation donne $y = \dfrac{|q|\,E}{2 m v_0^2}\, x^2$, l’équation d’une parabole avec son sommet au point d’entrée.

La particule quitte les plaques au temps $t_L = \dfrac{L}{v_0}$. Substituer $x = L$ à l’équation de la parabole donne $y_L$. A cet instant, le composant de vitesse le long de $y$ est $v_y = \dfrac{|q|\,E\,L}{m v_0}$, alors que le composant le long de $x$ est toujours $v_0$, donc
$$
\tan\theta = \frac{v_y}{v_0} = \frac{|q|\,E\,L}{m v_0^2} .
$$
:::
::::

:::osservazione{#moto-dopo-le-armature titolo="Mouvement au-delà des plaques et déplacement sur l’écran"}
Au-delà des plaques, le champ est nul, de sorte que la particule continue à vitesse constante dans une droite dans la direction où elle se déplaçait en quittant les plaques. Sur un écran à une distance $D$ de l’extrémité des plaques, le déplacement total est donc
$$
Y = y_L + D \tan\theta .
$$
Dans l’exemple électronique, avec $D = 20\,\mathrm{cm}$, nous obtenons $Y \approx 3.3 \cdot 10^{-3}\,\mathrm{m} + 0.20 \cdot 0.132\,\mathrm{m} \approx 3.0 \cdot 10^{-2}\,\mathrm{m}$. Le déplacement sur l’écran est proportionnel à $E$ et donc à la tension à travers les plaques. Les oscilloscopes à rayons cathodiques fonctionnaient selon ce principe : la position de la tache lumineuse sur l’écran a suivi la tension mesurée.
:::

## Mouvement dans un champ magnétique uniforme

:::richiamo{titolo="Force de Lorentz"}
Une charge $q$ se déplaçant avec la vitesse $\vec{v}$ dans un champ magnétique $\vec{B}$ subit une force $\vec{F} = q\,\vec{v} \times \vec{B}$ de norme $F = |q|\,v B \sin\varphi$, où $\varphi$ est l’angle entre $\vec{v}$ et $\vec{B}$. La force est perpendiculaire à $\vec{v}$ et $\vec{B}$. Pour une charge positive, sa direction est donnée par la règle de droite, et pour une charge négative, elle pointe dans la direction opposée. Il ne fonctionne pas, donc si la force de Lorentz agit seule, la vitesse reste constante. Voir le chapitre sur le champ magnétique et la force de Lorentz.
:::

:::osservazione{#velocita-parallela titolo="Vitesse parallèle au champ"}
Si la vitesse est parallèle ou antiparallèle à $\vec{B}$, l’angle $\varphi$ est $0$ ou $180^\circ$, et $\sin\varphi = 0$. La force de Lorentz est donc nulle, et la particule continue en ligne droite à vitesse constante comme s’il n’y avait pas de champ. Un proton se déplaçant le long des lignes de champ d’un champ $0.50\,\mathrm{T}$ uniforme avec $v = 1.0 \cdot 10^6\,\mathrm{m/s}$ maintient la même vitesse et la même direction.
:::

:::richiamo{titolo="Mouvement circulaire uniforme"}
Un objet de masse $m$ se déplaçant le long d’un cercle de rayon $r$ à vitesse constante $v$ a une accélération centripète de norme $\dfrac{v^2}{r}$ dirigée vers le centre, et sa période est $T = \dfrac{2\pi r}{v}$. Si un objet subit une force d’intensité constante qui se trouve toujours dans un seul plan et est perpendiculaire à sa vitesse, l’objet subit un mouvement circulaire uniforme dans ce plan.
:::

::::teorema{#moto-circolare-campo-magnetico titolo="Mouvement circulaire dans un champ magnétique uniforme"}
Une particule de masse $m$ et charge $q$ se déplace avec la vitesse $\vec{v}$ dans un champ magnétique uniforme $\vec{B}$, avec $\vec{v}$ perpendiculairement à $\vec{B}$. La seule force qui agit sur elle est la force de Lorentz. La particule se déplace alors à vitesse constante dans un plan perpendiculaire à $\vec{B}$, le long d’un cercle de rayon
$$
r = \frac{m v}{|q|\,B} .
$$
Le rayon est proportionnel à la vitesse et à la masse et inversement proportionnel à la norme de la charge et à la force du champ magnétique. Pour un électron avec $v = 1.0 \cdot 10^7\,\mathrm{m/s}$ dans un champ de $2.0 \cdot 10^{-3}\,\mathrm{T}$, nous avons
$$
r = \frac{9.11 \cdot 10^{-31} \cdot 1.0 \cdot 10^7}{1.60 \cdot 10^{-19} \cdot 2.0 \cdot 10^{-3}}\,\mathrm{m} \approx 2.8 \cdot 10^{-2}\,\mathrm{m} .
$$

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" legenda=0 vettori="0,-2,-1.4,-2,v;0,-2,0,-0.9,F;-1.73,1,-1.48,1.43" segmenti="0,0,1.414,1.414" punti="0,-2,pieno;0,0,pieno,C" etichette="0.3,-2.45,+q;0.85,0.5,r;-3.17,-3.17,⊙;-3.17,-1.67,⊙;-3.17,-0.17,⊙;-3.17,1.33,⊙;-3.17,2.53,⊙;-1.67,-0.17,⊙;-1.67,2.53,⊙;-0.17,-3.17,⊙;-0.17,1.33,⊙;-0.17,2.53,⊙;1.33,-3.17,⊙;1.33,-0.17,⊙;1.33,2.53,⊙;2.83,-3.17,⊙;2.83,-1.67,⊙;2.83,-0.17,⊙;2.83,1.33,⊙;2.83,2.53,⊙" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3 titolo="Dans un champ uniforme dirigé hors de la page ($\odot$), une charge positive circule dans le sens horaire autour d’un cercle de rayon $r = \dfrac{mv}{|q|\,B}$. La force de Lorentz pointe toujours vers le centre $C$"}

:::dimostrazione
La force de Lorentz est perpendiculaire à $\vec{B}$ et n’a donc aucune composante le long du champ. La vitesse initiale n’a aucun composant le long de $\vec{B}$, donc ce composant reste zéro et la particule se déplace dans le plan perpendiculairement à $\vec{B}$.

La force de Lorentz ne fonctionne pas, donc la vitesse $v$ reste constante. À chaque instant $\vec{v}$ est perpendiculaire à $\vec{B}$, donc $\sin\varphi = 1$ et la force a une norme constante $|q|\,vB$. La force est aussi toujours perpendiculaire à la vitesse. Par le résultat pour un mouvement circulaire uniforme rappelé ci-dessus, la particule suit donc un cercle, et la force de Lorentz est la force centripète. Par la deuxième loi de Newton,
$$
|q|\,v B = m\,\frac{v^2}{r} .
$$
Diviser les deux côtés par $v$ et isoler $r$ donne
$$
|q|\,B = \frac{m v}{r}
\quad\Longrightarrow\quad
r = \frac{m v}{|q|\,B} .
$$
:::
::::

::::teorema{#periodo-frequenza-ciclotrone titolo="Période et fréquence du mouvement circulaire"}
Dans les conditions de mouvement circulaire dans un champ magnétique uniforme, la période et la fréquence sont
$$
T = \frac{2\pi m}{|q|\,B} ,
\qquad
f = \frac{1}{T} = \frac{|q|\,B}{2\pi m} .
$$
La fréquence $f$ est appelée **fréquence cyclotronique**. La période et la fréquence dépendent uniquement de la particule et du champ. Ils ne dépendent *pas* de la vitesse. Une particule plus rapide suit un cercle plus grand mais prend le même temps pour accomplir une révolution. Le cyclotron s’appuie sur cette propriété. Pour l’électron dans l’exemple précédent,
$$
T = \frac{2\pi \cdot 9.11 \cdot 10^{-31}}{1.60 \cdot 10^{-19} \cdot 2.0 \cdot 10^{-3}}\,\mathrm{s} \approx 1.8 \cdot 10^{-8}\,\mathrm{s} ,
\qquad
f \approx 5.6 \cdot 10^7\,\mathrm{Hz} .
$$

:::dimostrazione
Le mouvement est uniforme et circulaire, donc la période est le temps nécessaire pour voyager autour de la circonférence, $T = \dfrac{2\pi r}{v}$. Substituer le rayon $r = \dfrac{m v}{|q|\,B}$ donne
$$
T = \frac{2\pi}{v} \cdot \frac{m v}{|q|\,B} = \frac{2\pi m}{|q|\,B} .
$$
La vitesse $v$ apparaît à la fois dans le numérateur et le dénominateur et s’annule. La fréquence est la réciproque de la période.
:::
::::

:::osservazione{#verso-di-rotazione titolo="Sens de rotation"}
Pour trouver la direction de rotation, appliquez la règle de droite en un point sur le chemin, en exigeant que la force pointe vers le centre. Comme le montre la page, les directions suivantes se traduisent par :

- dans un champ **dans la page** ($\otimes$), une charge positive tourne dans le sens antihoraire et une charge négative dans le sens horaire ;
- dans un champ **hors de la page** ($\odot$), une charge positive tourne dans le sens horaire et une charge négative dans le sens antihoraire.

Dans le diagramme de mouvement circulaire, la charge positive se déplace vers la gauche au point le plus bas. Avec le pouce droit le long de $\vec{v}$ et les doigts pointant vers le lecteur le long de $\vec{B}$, la paume fait face au centre, de sorte que la charge tourne dans le sens horaire. Un électron à la même position avec la même vitesse aurait une force vers le bas et tournerait dans le sens antihoraire.
:::

:::esempio{#raggio-ed-energia titolo="Rayon orbital d’une particule accélérée"}
Une particule pénètre souvent dans le champ magnétique après avoir été accélérée du repos par une différence de potentiel $\Delta V$. Sa vitesse est alors $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$. La substitution dans la formule du rayon donne
$$
r = \frac{m}{|q|\,B}\sqrt{\frac{2\,|q|\,\Delta V}{m}} = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
$$
où, dans la dernière étape, $m$ et $|q|$ ont été prises sous la racine carrée sous les noms $m^2$ et $q^2$. Un électron accéléré par $100\,\mathrm{V}$ dans un champ de $1.0 \cdot 10^{-3}\,\mathrm{T}$ suit un cercle de rayon
$$
r = \frac{1}{1.0 \cdot 10^{-3}}\sqrt{\frac{2 \cdot 9.11 \cdot 10^{-31} \cdot 100}{1.60 \cdot 10^{-19}}}\,\mathrm{m} \approx 3.4 \cdot 10^{-2}\,\mathrm{m} .
$$
:::

## Mouvement hélicoïdal

::::teorema{#moto-elicoidale titolo="Mouvement hélicoïdal"}
Une particule de masse $m$ et charge $q$ entre dans un champ magnétique uniforme $\vec{B}$ avec la vitesse $\vec{v}$. L’angle entre sa vitesse et $\vec{B}$ est $\varphi$, différent de $0$ et $180^\circ$. La force de Lorentz est la seule force qui agit dessus. Résoudre la vitesse en composants parallèles et perpendiculaires au champ :
$$
v_\parallel = v \cos\varphi ,
\qquad
v_\perp = v \sin\varphi .
$$
La particule suit ensuite un **hélice** avec son axe parallèle à $\vec{B}$. Son rayon $r$, période $T$ et hauteur $p$ sont donnés par
$$
r = \frac{m v_\perp}{|q|\,B} ,
\qquad
T = \frac{2\pi m}{|q|\,B} ,
\qquad
p = v_\parallel\, T = \frac{2\pi m\, v_\parallel}{|q|\,B} .
$$
L’**hauteur** d’une hélice est la distance parcourue le long de son axe en une seule révolution. Pour un proton avec $v = 2.0 \cdot 10^6\,\mathrm{m/s}$ sous un angle de $60^\circ$ à un champ de $0.20\,\mathrm{T}$, nous avons $v_\perp = 1.73 \cdot 10^6\,\mathrm{m/s}$ et $v_\parallel = 1.0 \cdot 10^6\,\mathrm{m/s}$, donc
$$
r = \frac{1.67 \cdot 10^{-27} \cdot 1.73 \cdot 10^6}{1.60 \cdot 10^{-19} \cdot 0.20}\,\mathrm{m} \approx 9.0\,\mathrm{cm} ,
\qquad
T \approx 3.3 \cdot 10^{-7}\,\mathrm{s} ,
\qquad
p \approx 33\,\mathrm{cm} .
$$

::grafico{assi=0 uguale=1 linee="0.000,1.000 0.129,0.991 0.256,0.966 0.380,0.924 0.500,0.866 0.614,0.793 0.720,0.707 0.818,0.609 0.906,0.500 0.984,0.383 1.051,0.259 1.107,0.131 1.150,0.000 1.182,-0.131 1.201,-0.259 1.209,-0.383 1.206,-0.500 1.193,-0.609 1.170,-0.707 1.139,-0.793 1.100,-0.866 1.055,-0.924 1.006,-0.966 0.954,-0.991 0.900,-1.000 0.846,-0.991 0.794,-0.966 0.745,-0.924 0.700,-0.866 0.661,-0.793 0.630,-0.707 0.607,-0.609 0.594,-0.500 0.591,-0.383 0.599,-0.259 0.618,-0.131 0.650,-0.000 0.693,0.131 0.749,0.259 0.816,0.383 0.894,0.500 0.982,0.609 1.080,0.707 1.186,0.793 1.300,0.866 1.420,0.924 1.544,0.966 1.671,0.991 1.800,1.000 1.929,0.991 2.056,0.966 2.180,0.924 2.300,0.866 2.414,0.793 2.520,0.707 2.618,0.609 2.706,0.500 2.784,0.383 2.851,0.259 2.907,0.131 2.950,0.000 2.982,-0.131 3.001,-0.259 3.009,-0.383 3.006,-0.500 2.993,-0.609 2.970,-0.707 2.939,-0.793 2.900,-0.866 2.855,-0.924 2.806,-0.966 2.754,-0.991 2.700,-1.000 2.646,-0.991 2.594,-0.966 2.545,-0.924 2.500,-0.866 2.461,-0.793 2.430,-0.707 2.407,-0.609 2.394,-0.500 2.391,-0.383 2.399,-0.259 2.418,-0.131 2.450,-0.000 2.493,0.131 2.549,0.259 2.616,0.383 2.694,0.500 2.782,0.609 2.880,0.707 2.986,0.793 3.100,0.866 3.220,0.924 3.344,0.966 3.471,0.991 3.600,1.000 3.729,0.991 3.856,0.966 3.980,0.924 4.100,0.866 4.214,0.793 4.320,0.707 4.418,0.609 4.506,0.500 4.584,0.383 4.651,0.259 4.707,0.131 4.750,0.000 4.782,-0.131 4.801,-0.259 4.809,-0.383 4.806,-0.500 4.793,-0.609 4.770,-0.707 4.739,-0.793 4.700,-0.866 4.655,-0.924 4.606,-0.966 4.554,-0.991 4.500,-1.000 4.446,-0.991 4.394,-0.966 4.345,-0.924 4.300,-0.866 4.261,-0.793 4.230,-0.707 4.207,-0.609 4.194,-0.500 4.191,-0.383 4.199,-0.259 4.218,-0.131 4.250,0.000 4.293,0.131 4.349,0.259 4.416,0.383 4.494,0.500 4.582,0.609 4.680,0.707 4.786,0.793 4.900,0.866 5.020,0.924 5.144,0.966 5.271,0.991 5.400,1.000" segmenti="-0.6,0,6.4,0;0,1.3,1.8,1.3;0.9,0,0.9,-1" vettori="3.4,1.9,5.4,1.9,B" etichette="0.75,1.45,p;1.05,-0.55,r" xmin=-1 xmax=6.6 ymin=-1.6 ymax=2.4 titolo="Lorsque la vitesse est à un angle oblique de $\vec{B}$, la particule suit une hélice avec son axe parallèle au champ, rayon $r = \dfrac{m v_\perp}{|q|\,B}$, et hauteur $p = v_\parallel\, T$"}

:::dimostrazione
Considérer le mouvement le long du champ séparément du mouvement dans le plan perpendiculaire à lui. La vitesse est la somme $\vec{v} = \vec{v}_\parallel + \vec{v}_\perp$, donc la force de Lorentz est
$$
\vec{F} = q\,\vec{v}_\parallel \times \vec{B} + q\,\vec{v}_\perp \times \vec{B} = q\,\vec{v}_\perp \times \vec{B} ,
$$
parce que $\vec{v}_\parallel$ est parallèle à $\vec{B}$ et que son produit vectoriel avec $\vec{B}$ est nul.

- La force est perpendiculaire à $\vec{B}$, il n’y a donc pas d’accélération le long du champ. Par conséquent, $v_\parallel$ reste constant et le mouvement le long de l’axe est à vitesse constante.
- La vitesse $v$ reste constante car la force de Lorentz ne fonctionne pas, et $v_\parallel$ est également constante. Comme $v_\perp^2 = v^2 - v_\parallel^2$, $v_\perp$ est aussi constant. Dans le plan perpendiculaire au champ, le mouvement est donc celui d’une particule dont la vitesse $v_\perp$ est perpendiculaire à $\vec{B}$ : mouvement circulaire uniforme du rayon $\dfrac{m v_\perp}{|q|\,B}$ et de la période $\dfrac{2\pi m}{|q|\,B}$.

La combinaison d’un mouvement circulaire uniforme dans le plan perpendiculaire à $\vec{B}$ avec un mouvement à vitesse constante le long de $\vec{B}$ produit une hélice. Dans une période $T$, la particule avance le long de l’axe par $v_\parallel\,T$, le pas de l’hélice.
:::
::::

:::osservazione{#fasce-van-allen-aurore titolo="Ceintures de Van Allen et aurores polaires"}
Les particules chargées arrivant du Soleil, principalement les électrons et les protons, entrent dans le champ magnétique de la Terre avec des vitesses à angle oblique par rapport aux lignes de champ, donc elles s’enroulent autour de ces lignes. Pour un électron d’énergie $1.0\,\mathrm{keV}$, avec $v \approx 1.9 \cdot 10^7\,\mathrm{m/s}$, dans un champ de $5.0 \cdot 10^{-5}\,\mathrm{T}$, le rayon est au maximum
$$
r = \frac{m_e v}{e B} = \frac{9.11 \cdot 10^{-31} \cdot 1.87 \cdot 10^7}{1.60 \cdot 10^{-19} \cdot 5.0 \cdot 10^{-5}}\,\mathrm{m} \approx 2.1\,\mathrm{m} ,
$$
très petite par rapport à la taille de la Terre, l’électron suit donc de près la ligne de champ. Certaines particules sont piégées dans les régions **Ceintures Van Allen**, deux régions en forme de beignet entourant la Terre. Là, ils s’enroulent entre les régions près des pôles, où le champ est plus fort. D’autres particules suivent les lignes de champ vers les régions polaires, atteignent la haute atmosphère et entrent en collision avec des atomes d’oxygène et d’azote, les excitant. Les atomes émettent de la lumière, produisant le **Aurore boréale polaires**.
:::

## Sélecteur de vitesse

::::teorema{#selettore-di-velocita titolo="Sélecteur de vitesse"}
Une région contient un champ électrique uniforme $\vec{E}$ et un champ magnétique uniforme $\vec{B}$ perpendiculairement l’un à l’autre (**champs croisés**). Une particule chargée entre dans la région avec une vitesse $\vec{v}$ perpendiculaire aux deux champs, se déplaçant dans la direction pour laquelle les forces électriques et magnétiques s’opposent. La particule traverse alors la région en ligne droite sans déflexion si et seulement si
$$
v = \frac{E}{B} .
$$
Une fente à la sortie n’admet que les particules voyageant à la vitesse $\dfrac{E}{B}$, quelle que soit leur masse ou leur charge. Pour les plaques séparées par $1.5\,\mathrm{cm}$ avec $\Delta V = 300\,\mathrm{V}$, le champ électrique est $E = \dfrac{300}{0.015}\,\mathrm{V/m} = 2.0 \cdot 10^4\,\mathrm{V/m}$. Avec $B = 0.050\,\mathrm{T}$, les particules qui passent par
$$
v = \frac{2.0 \cdot 10^4}{0.050}\,\mathrm{m/s} = 4.0 \cdot 10^5\,\mathrm{m/s} .
$$

::grafico{assi=0 uguale=1 linee="0,1.2 6,1.2;0,-1.2 6,-1.2;7,-1.5 7,-0.15;7,0.15 7,1.5" curve="t,0.03*t^2,0,6;t,-0.03*t^2,0,6" legenda=0 segmenti="-1.4,0,8,0" vettori="-1.2,0,0,0,v;3,0,3,0.9,qvB;3,0,3,-0.9,qE" punti="3,0,pieno" etichette="0.6,1.4,+;1.8,1.4,+;3,1.4,+;4.2,1.4,+;5.4,1.4,+;0.6,-1.7,−;1.8,-1.7,−;3,-1.7,−;4.2,-1.7,−;5.4,-1.7,−;0.63,0.48,⊗;0.63,-0.82,⊗;1.73,0.48,⊗;1.73,-0.82,⊗;5.23,0.18,⊗;5.23,-0.52,⊗;7.2,1.2,fente" xmin=-1.6 xmax=8.4 ymin=-2.1 ymax=1.9 titolo="Dans le sélecteur de vitesse, la force électrique $q\vec{E}$ et la force magnétique Lorentz $q\vec{v} \times \vec{B}$ point dans des directions opposées. Seule une particule avec $v = \dfrac{E}{B}$ traverse directement la fente. Courbe des particules plus rapide vers le haut et courbe des particules plus lente vers le bas"}

:::dimostrazione
Les vecteurs $\vec{v}$, $\vec{E}$ et $\vec{B}$ sont perpendiculaires entre eux. La force magnétique Lorentz, perpendiculaire aux $\vec{v}$ et $\vec{B}$, agit donc le long de la même droite que $\vec{E}$ et a une norme $|q|\,vB$, alors que la force électrique a une norme $|q|\,E$. En raison de la direction choisie de $\vec{v}$, les deux forces pointent dans des directions opposées. La particule continue en ligne droite à vitesse constante si et seulement si la force nette est nulle, c’est-à-dire,
$$
|q|\,E = |q|\,v B
\quad\Longleftrightarrow\quad
v = \frac{E}{B} .
$$
La charge $|q|$ s’annule, et la masse n’apparaît pas, donc la condition est la même pour toutes les particules. Si $v > \dfrac{E}{B}$, la force magnétique est supérieure à la force électrique, et les courbes de particules dans la direction de la force magnétique. Si $v < \dfrac{E}{B}$, le contraire se produit.
:::
::::

:::osservazione{#selettore-segno-carica titolo="Le sélecteur et le signe de la charge"}
Dans le diagramme du sélecteur, pour un proton se déplaçant à droite dans un champ magnétique dirigé vers la page, la règle de droite donne une force magnétique vers le haut. Le champ électrique se dirige vers le bas de la plaque positive vers la plaque négative, de sorte que la force électrique se dirige vers le bas. Pour un électron à la même vitesse, les deux forces se retournent et s’opposent encore, de sorte que l’électron se déplace aussi directement dans le sélecteur si $v = \dfrac{E}{B}$.
:::

## Expérience de Thomson et rapport charge sur masse

:::osservazione{#esperimento-thomson titolo="Expérience de Thomson"}
En 1897, J. J. Thomson a étudié **rayons de cathode**, les poutres qui émergent de la cathode d’un tube de verre évacué lorsqu’une différence de potentiel élevée est appliquée entre la cathode et l’anode. Le faisceau, accéléré vers l’anode, passait entre deux plaques et traversait une région où le champ magnétique était perpendiculaire au champ électrique, et frappa un écran fluorescent.

Avec cet appareil, Thomson a mesuré le rapport charge-masse des particules du faisceau. Il a trouvé la même valeur avec des cathodes faits de différents métaux et avec différents gaz dans le tube. Le rapport était plus que mille fois celui de l’ion hydrogène. Il a conclu que les rayons de cathode sont constitués de particules chargées négativement beaucoup plus légères que les atomes et présentes dans tous les atomes. Ces particules sont **électrons**.
:::

::::teorema{#misura-e-su-m titolo="Mesure du rapport charge/masse des électrons"}
Un faisceau d’électrons traverse une région de longueur $L$ avec des champs croisés $\vec{E}$ et $\vec{B}$. Les champs sont réglés de sorte que le faisceau est non déjoué. Le champ magnétique est alors éteint, et le déplacement $y$ du faisceau à la sortie est mesuré. Alors
$$
\frac{e}{m_e} = \frac{2\, y\, E}{B^2 L^2} .
$$
Avec $E = 1.0 \cdot 10^4\,\mathrm{V/m}$, $B = 5.0 \cdot 10^{-4}\,\mathrm{T}$, $L = 5.0\,\mathrm{cm}$ et $y = 5.5\,\mathrm{mm}$, nous obtenons
$$
\frac{e}{m_e} = \frac{2 \cdot 5.5 \cdot 10^{-3} \cdot 1.0 \cdot 10^4}{(5.0 \cdot 10^{-4})^2 \cdot (0.050)^2}\,\mathrm{C/kg} \approx 1.76 \cdot 10^{11}\,\mathrm{C/kg} ,
$$
en accord avec la valeur $\dfrac{1.60 \cdot 10^{-19}}{9.11 \cdot 10^{-31}}\,\mathrm{C/kg} \approx 1.76 \cdot 10^{11}\,\mathrm{C/kg}$ obtenue à partir des constantes physiques actuelles.

:::dimostrazione
Lorsque le faisceau n’est pas déjoué, les champs croisés agissent comme un sélecteur de vitesse, de sorte que la vitesse des électrons est $v = \dfrac{E}{B}$.

Avec le champ électrique seul, les électrons entrent perpendiculairement au champ. De l’expression de la déflexion dans un champ électrique uniforme, leur déplacement à la sortie est
$$
y = \frac{e\,E\,L^2}{2 m_e v^2} .
$$
Substituer $v^2 = \dfrac{E^2}{B^2}$ donne
$$
y = \frac{e\,E\,L^2}{2 m_e} \cdot \frac{B^2}{E^2} = \frac{e}{m_e} \cdot \frac{B^2 L^2}{2E} .
$$
Multiplier les deux côtés par $\dfrac{2E}{B^2 L^2}$ donne la formule pour $\dfrac{e}{m_e}$.
:::
::::

:::esempio{#e-su-m-con-il-raggio titolo="Rapport charge/masse à partir du rayon orbital"}
Le champ électrique peut aussi être éteint, ne laissant que le champ magnétique allumé. Les électrons, qui voyagent à la vitesse $v = \dfrac{E}{B}$, suivent ensuite un cercle de rayon $r = \dfrac{m_e v}{e B}$. Substituer la vitesse donne
$$
r = \frac{m_e E}{e B^2}
\quad\Longrightarrow\quad
\frac{e}{m_e} = \frac{E}{B^2 r} .
$$
Avec les champs de l’exemple précédent, la mesure donne $r \approx 22.8\,\mathrm{cm}$, donnant $\dfrac{e}{m_e} = \dfrac{1.0 \cdot 10^4}{(5.0 \cdot 10^{-4})^2 \cdot 0.228}\,\mathrm{C/kg} \approx 1.75 \cdot 10^{11}\,\mathrm{C/kg}$. Pour un proton, le rapport est $\dfrac{e}{m_p} \approx 9.58 \cdot 10^{7}\,\mathrm{C/kg}$, plus petit par un facteur d’environ $1800$ parce que $\dfrac{m_p}{m_e} \approx 1833$. La mesure ultérieure de la charge $e$ par Millikan a permis de déterminer la masse des électrons à partir de ce rapport.
:::

## Spectromètre de masse et isotopes

::::teorema{#spettrometro-di-massa titolo="Spectromètre de masse"}
Les ions de masse $m$ et de charge $q$, se déplaçant initialement à une vitesse négligeable, sont accélérés par une différence de potentiel $\Delta V$. Ils passent par une fente dans un champ magnétique uniforme $\vec{B}$ perpendiculaire à leur vitesse. Après une demi-révolution, les ions frappent une plaque dans le même plan que la fente à une distance de $D = 2r$, où
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
\qquad
m = \frac{|q|\,B^2 D^2}{8\,\Delta V} .
$$
Un **spectromètre de masse** détermine ainsi la masse d’un ion d’où il frappe la plaque. Pour une charge donnée, les ions plus lourds suivent des demi-cercles plus grands, de sorte que les ions de différentes masses frappent la plaque à différents points.

::grafico{assi=0 uguale=1 curve="1.8-1.8*cos(t),1.8*sin(t),0,3.1416;2.2-2.2*cos(t),2.2*sin(t),0,3.1416" legenda=0 linee="-1.2,0 -0.15,0;0.15,0 5.2,0;-0.8,-1.8 0.8,-1.8;-0.8,-0.9 -0.15,-0.9;0.15,-0.9 0.8,-0.9" vettori="0,-0.75,0,-0.1,v" punti="3.6,0,pieno,m₁;4.4,0,pieno,m₂;0,0,vuoto,O" segmenti="1.8,0,1.8,1.8" etichette="1.9,0.9,r₁;1,-1.45,ΔV;-0.97,0.33,⊙;-0.97,1.63,⊙;0.83,0.43,⊙;2.83,0.43,⊙;1.83,2.53,⊙;4.63,0.43,⊙;4.63,1.63,⊙;3.53,2.53,⊙;4.6,-0.5,Plaque" xmin=-1.4 xmax=5.4 ymin=-2.1 ymax=3 titolo="Spectromètre de masse avec le champ dirigé hors de la page ($\odot$). Les ions positifs se sont accélérés par l’entrée de $\Delta V$ à $O$ et frappent la plaque après une demi-révolution à une distance de $2r$ de la fente. L’ion plus lourd, $m_2 > m_1$, suit le semi-cercle plus grand"}

:::dimostrazione
D’après le résultat pour une particule accélérée entre deux plaques, l’ion pénètre dans le champ magnétique avec la vitesse $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$. Sa vitesse est perpendiculaire à $\vec{B}$, de sorte que le résultat pour le mouvement circulaire dans un champ magnétique uniforme donne un cercle de rayon $r = \dfrac{m v}{|q|\,B}$. Substituer la vitesse, comme dans l’exemple sur le rayon orbital d’une particule accélérée, donne
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} .
$$
Après une demi-révolution, l’ion est au point diamétralement opposé à la fente, à une distance $D = 2r$. Pour trouver la masse, carré $r = \dfrac{D}{2}$ :
$$
\frac{D^2}{4} = \frac{2 m\,\Delta V}{|q|\,B^2}
\quad\Longrightarrow\quad
m = \frac{|q|\,B^2 D^2}{8\,\Delta V} .
$$
:::
::::

:::definizione{#isotopi titolo="Isotopes"}
**Isotopes** d’un élément sont des atomes avec le même nombre de protons dans le noyau, mais différents nombres de neutrons. Ils ont les mêmes propriétés chimiques parce qu’ils ont le même nombre d’électrons, mais leurs masses diffèrent. Le nombre total de protons et de neutrons est appelé le nombre de masse $A$, et la masse d’un atome est environ $A$ fois l’**unité de masse atomique**, $1\,\mathrm{u} = 1.66 \cdot 10^{-27}\,\mathrm{kg}$. Par exemple, le néon naturel est constitué principalement de néon-20 et de néon-22, avec des masses d’environ $20\,\mathrm{u}$ et $22\,\mathrm{u}$. Un spectromètre de masse sépare les isotopes parce que le rayon du chemin dépend de la masse.
:::

:::esempio{#separazione-isotopi titolo="Séparer les isotopes du néon"}
Les ions $^{20}\mathrm{Ne}^+$ et $^{22}\mathrm{Ne}^+$, chacun avec charge $e$, sont accélérés par $\Delta V = 1.0\,\mathrm{kV}$ et entrent dans un champ de $0.20\,\mathrm{T}$. Pour le néon-20, avec $m = 20 \cdot 1.66 \cdot 10^{-27}\,\mathrm{kg} = 3.32 \cdot 10^{-26}\,\mathrm{kg}$,
$$
r_{20} = \frac{1}{0.20}\sqrt{\frac{2 \cdot 3.32 \cdot 10^{-26} \cdot 1.0 \cdot 10^3}{1.60 \cdot 10^{-19}}}\,\mathrm{m} \approx 10.19\,\mathrm{cm} ,
$$
et de la même façon $r_{22} \approx 10.68\,\mathrm{cm}$. Les points d’impact sont séparés par $2\,(r_{22} - r_{20}) \approx 9.9\,\mathrm{mm}$. Le rayon est proportionnel à $\sqrt{m}$, de sorte que le rapport des rayons est $\sqrt{\dfrac{22}{20}} \approx 1.05$.
:::

:::osservazione{#spettrometro-con-selettore titolo="Spectromètre de masse avec sélecteur de vitesse"}
Si les ions passent d’abord par un sélecteur de vitesse, ils ont tous $v = \dfrac{E}{B}$ car ils entrent dans le deuxième champ magnétique $B'$. Le rayon $r = \dfrac{m v}{|q|\,B'}$ est alors *directement* proportionnel à la masse. Avec $v = 2.0 \cdot 10^5\,\mathrm{m/s}$ et $B' = 0.40\,\mathrm{T}$, les ions $^{16}\mathrm{O}^+$ et $^{18}\mathrm{O}^+$ ont des rayons $8.30\,\mathrm{cm}$ et $9.34\,\mathrm{cm}$, et les points d’impact sont séparés par $2.1\,\mathrm{cm}$.
:::

## Cyclotron

:::definizione{#ciclotrone titolo="Cyclotron"}
Un **cyclotron** est un accélérateur de particules composé de deux électrodes creuses en forme de D, appelées *dees*, qui se font face l’une l’autre à travers un étroit espace le long de leur diamètre commun. Ils sont placés dans un champ magnétique uniforme $\vec{B}$ perpendiculairement à leur plan. Une différence de potentiel alternée $\Delta V$ est appliquée entre les électrodes. Les ions commencent à une source près du centre.

- A l’intérieur de chaque électrode, le champ électrique est nul, de sorte que l’ion suit un demi-cercle dans le seul champ magnétique.
- Chaque fois qu’il traverse l’écart, l’ion est accéléré par le champ électrique et gagne de l’énergie $|q|\,\Delta V$, de sorte que le demi-cercle suivant a un rayon plus grand.

À partir de la période et de la fréquence du mouvement circulaire, le temps d’une demi-révolution est le même à chaque rayon. Si la tension alternée oscille à la fréquence de cyclotron $f = \dfrac{|q|\,B}{2\pi m}$, le champ dans l’écart pointe donc dans la direction qui accélère l’ion à chaque croisement. Le sentier est une spirale constituée de demi-cercles de rayon croissant. Pour les protons dans un champ de $1.0\,\mathrm{T}$, la tension doit osciller à $f = \dfrac{1.60 \cdot 10^{-19} \cdot 1.0}{2\pi \cdot 1.67 \cdot 10^{-27}}\,\mathrm{Hz} \approx 1.5 \cdot 10^{7}\,\mathrm{Hz}$, une fréquence radio.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="0.150,2.100 0.315,2.094 0.479,2.074 0.640,2.042 0.799,1.997 0.954,1.940 1.103,1.871 1.247,1.791 1.384,1.699 1.514,1.597 1.635,1.485 1.747,1.364 1.849,1.234 1.941,1.097 2.021,0.953 2.090,0.804 2.147,0.649 2.192,0.490 2.224,0.329 2.244,0.165 2.250,0.000 2.244,-0.165 2.224,-0.329 2.192,-0.490 2.147,-0.649 2.090,-0.804 2.021,-0.953 1.941,-1.097 1.849,-1.234 1.747,-1.364 1.635,-1.485 1.514,-1.597 1.384,-1.699 1.247,-1.791 1.103,-1.871 0.954,-1.940 0.799,-1.997 0.640,-2.042 0.479,-2.074 0.315,-2.094 0.150,-2.100;-0.150,2.100 -0.315,2.094 -0.479,2.074 -0.640,2.042 -0.799,1.997 -0.954,1.940 -1.103,1.871 -1.247,1.791 -1.384,1.699 -1.514,1.597 -1.635,1.485 -1.747,1.364 -1.849,1.234 -1.941,1.097 -2.021,0.953 -2.090,0.804 -2.147,0.649 -2.192,0.490 -2.224,0.329 -2.244,0.165 -2.250,0.000 -2.244,-0.165 -2.224,-0.329 -2.192,-0.490 -2.147,-0.649 -2.090,-0.804 -2.021,-0.953 -1.941,-1.097 -1.849,-1.234 -1.747,-1.364 -1.635,-1.485 -1.514,-1.597 -1.384,-1.699 -1.247,-1.791 -1.103,-1.871 -0.954,-1.940 -0.799,-1.997 -0.640,-2.042 -0.479,-2.074 -0.315,-2.094 -0.150,-2.100" linee="0.150,0.620 0.231,0.615 0.310,0.599 0.387,0.573 0.460,0.537 0.527,0.492 0.588,0.438 0.642,0.377 0.687,0.310 0.723,0.237 0.749,0.160 0.765,0.081 0.770,0.000 0.765,-0.081 0.749,-0.160 0.723,-0.237 0.687,-0.310 0.642,-0.377 0.588,-0.438 0.527,-0.492 0.460,-0.537 0.387,-0.573 0.310,-0.599 0.231,-0.615 0.150,-0.620 -0.150,-0.620 -0.264,-0.612 -0.377,-0.590 -0.486,-0.553 -0.588,-0.503 -0.684,-0.439 -0.770,-0.363 -0.846,-0.277 -0.909,-0.182 -0.960,-0.079 -0.997,0.030 -1.019,0.142 -1.027,0.257 -1.019,0.371 -0.997,0.484 -0.960,0.592 -0.909,0.695 -0.846,0.791 -0.770,0.877 -0.684,0.952 -0.588,1.016 -0.486,1.067 -0.377,1.104 -0.264,1.126 -0.150,1.134 0.150,1.134 0.290,1.124 0.428,1.097 0.561,1.052 0.687,0.990 0.804,0.912 0.909,0.819 1.002,0.713 1.080,0.597 1.142,0.471 1.187,0.338 1.215,0.200 1.224,0.060 1.215,-0.080 1.187,-0.218 1.142,-0.351 1.080,-0.477 1.002,-0.594 0.909,-0.700 0.804,-0.792 0.687,-0.870 0.561,-0.932 0.428,-0.978 0.290,-1.005 0.150,-1.014 -0.150,-1.014 -0.312,-1.004 -0.471,-0.972 -0.625,-0.920 -0.770,-0.848 -0.905,-0.758 -1.027,-0.651 -1.134,-0.529 -1.224,-0.394 -1.296,-0.249 -1.348,-0.095 -1.379,0.064 -1.390,0.226 -1.379,0.388 -1.348,0.547 -1.296,0.700 -1.224,0.846 -1.134,0.981 -1.027,1.103 -0.905,1.210 -0.770,1.300 -0.625,1.371 -0.471,1.424 -0.312,1.455 -0.150,1.466 0.150,1.466 0.331,1.454 0.509,1.419 0.681,1.360 0.843,1.280 0.994,1.179 1.130,1.060 1.250,0.923 1.351,0.773 1.431,0.610 1.489,0.438 1.525,0.260 1.536,0.080 1.525,-0.101 1.489,-0.279 1.431,-0.451 1.351,-0.614 1.250,-0.764 1.130,-0.901 0.994,-1.020 0.843,-1.121 0.681,-1.201 0.509,-1.260 0.331,-1.295 0.150,-1.307 -0.150,-1.307 -0.348,-1.294 -0.543,-1.255 -0.731,-1.191 -0.909,-1.103 -1.075,-0.993 -1.224,-0.862 -1.355,-0.713 -1.465,-0.548 -1.553,-0.369 -1.617,-0.181 -1.656,0.014 -1.669,0.212 -1.656,0.410 -1.617,0.605 -1.553,0.793 -1.465,0.971 -1.355,1.136 -1.224,1.286 -1.075,1.417 -0.909,1.527 -0.731,1.615 -0.543,1.679 -0.348,1.718 -0.150,1.731 0.150,1.731 0.364,1.716 0.575,1.675 0.778,1.606 0.970,1.511 1.149,1.392 1.310,1.250 1.451,1.089 1.571,0.910 1.666,0.718 1.734,0.515 1.776,0.304 1.790,0.090 1.776,-0.124 1.734,-0.334 1.666,-0.538 1.571,-0.730 1.451,-0.908 1.310,-1.070 1.149,-1.211 0.970,-1.330 0.778,-1.425 0.575,-1.494 0.364,-1.536 0.150,-1.550 -0.150,-1.550" vettori="-0.150,-1.550,-1.3,-1.550,v" punti="0,0.62,pieno,S" etichette="1.6,1.8,D₁;-2.0,1.8,D₂;-0.35,2.35,ΔV" xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.6 titolo="Vue en haut d’un cyclotron, avec $\vec{B}$ perpendiculaire à la page. L’ion commence à $S$, accélère chaque fois qu’il traverse l’écart entre les électrodes, et suit des demi-cercles de rayon croissant, chacun en même temps $\dfrac{T}{2}$"}

:::

::::teorema{#energia-massima-ciclotrone titolo="Énergie maximale dans un cyclotron"}
Dans un cyclotron de rayon $R$ avec un champ magnétique $B$, un ion de masse $m$ et chargez les sorties $q$ avec vitesse et énergie cinétique
$$
v_{\max} = \frac{|q|\,B R}{m} ,
\qquad
K_{\max} = \frac{q^2 B^2 R^2}{2m} ,
$$
qui sont indépendants de la tension $\Delta V$. Dans une révolution l’ion gagne $2\,|q|\,\Delta V$, donc le nombre de révolutions nécessaires pour atteindre $K_{\max}$ est $\dfrac{K_{\max}}{2\,|q|\,\Delta V}$. Pour les protons avec $B = 1.0\,\mathrm{T}$ et $R = 0.30\,\mathrm{m}$, ceci donne
$$
v_{\max} = \frac{1.60 \cdot 10^{-19} \cdot 1.0 \cdot 0.30}{1.67 \cdot 10^{-27}}\,\mathrm{m/s} \approx 2.9 \cdot 10^7\,\mathrm{m/s} ,
\qquad
K_{\max} \approx 6.9 \cdot 10^{-13}\,\mathrm{J} \approx 4.3\,\mathrm{MeV} .
$$
Avec $\Delta V = 20\,\mathrm{kV}$, chaque révolution fournit $40\,\mathrm{keV}$, donc environ $108$ révolutions sont nécessaires.

:::dimostrazione
Le demi-cercle final avant les sorties d’ions a le rayon de cyclotron $R$. Pour un mouvement circulaire dans un champ magnétique uniforme, $R = \dfrac{m v_{\max}}{|q|\,B}$, donc $v_{\max} = \dfrac{|q|\,B R}{m}$. L’énergie cinétique correspondante est
$$
K_{\max} = \frac{1}{2}\, m\, v_{\max}^2 = \frac{1}{2}\, m \cdot \frac{q^2 B^2 R^2}{m^2} = \frac{q^2 B^2 R^2}{2m} .
$$
L’ion traverse l’écart deux fois par révolution. D’après le résultat pour une particule accélérée entre deux plaques, chaque croisement fournit de l’énergie $|q|\,\Delta V$, donc une révolution complète fournit $2\,|q|\,\Delta V$.
:::
::::

:::osservazione{#limite-ciclotrone titolo="Limite relativiste du cyclotron"}
Dans l’exemple, le proton sort avec $v \approx 0.096\,c$, donc la mécanique classique s’applique. À des énergies plus élevées, la période orbitale augmente avec l’énergie, comme prédit par la relativité, et l’ion arrive à l’écart hors de phase avec la tension. Cela limite un cyclotron aux énergies de protons de quelques dizaines de mégaélectrons au maximum. Les cyclotrons sont utilisés dans les hôpitaux pour produire des isotopes radioactifs et pour la thérapie contre le cancer par faisceau de protons.
:::

## Effet Hall

:::richiamo{titolo="Courant et vitesse de dérive"}
Dans un conducteur contenant des porteurs de charge $n$ par volume unitaire, chacun avec une charge de norme $e$ et se déplaçant à la vitesse de dérive $v_d$, le courant traversant une section transversale de la zone $A$ est $I = n\, e\, v_d\, A$.
:::

::::teorema{#tensione-di-hall titolo="Effet Hall"}
Une bande de largeur $w$ et d’épaisseur $s$ transporte des charges $n$ par unité de volume, chacune avec une charge de norme $e$. Un courant $I$ circule le long de la bande, et un champ magnétique uniforme $\vec{B}$ est appliqué perpendiculairement à sa surface. Une différence de potentiel appelée **Tension de la chambre** se développe alors entre les deux bords de la bande :
$$
\Delta V_H = \frac{I B}{n\, e\, s} .
$$
Ce phénomène s’appelle l’**Effet Hall**. La tension est faible dans les métaux, où $n$ est très grande, et beaucoup plus grande dans les semi-conducteurs. Pour une bande de cuivre avec $n = 8.5 \cdot 10^{28}\,\mathrm{m^{-3}}$ et $s = 0.20\,\mathrm{mm}$ portant un courant $10\,\mathrm{A}$ dans un champ de $0.80\,\mathrm{T}$, la tension Hall est
$$
\Delta V_H = \frac{10 \cdot 0.80}{8.5 \cdot 10^{28} \cdot 1.60 \cdot 10^{-19} \cdot 2.0 \cdot 10^{-4}}\,\mathrm{V} \approx 2.9 \cdot 10^{-6}\,\mathrm{V} .
$$
Pour un matériau connu, la mesure de $\Delta V_H$ donne la valeur de $B$. **Sondes à effet Hall** utilise ce principe pour mesurer les champs magnétiques.

::grafico{assi=0 uguale=1 poligoni="0,-1.1 6.4,-1.1 6.4,1.1 0,1.1" linee="-1.4,0 0,0;6.4,0 7.6,0" vettori="-1.3,0.25,-0.2,0.25,I;3,0,4.2,0,v;3,0,3,0.8,F;5,0.6,5,-0.4,Eₕ" punti="3,0,pieno" etichette="0.6,0.75,+;1.6,0.75,+;2.6,0.75,+;3.6,0.75,+;4.6,0.75,+;5.6,0.75,+;0.6,-0.95,−;1.6,-0.95,−;2.6,-0.95,−;3.6,-0.95,−;4.6,-0.95,−;5.6,-0.95,−;0.33,1.43,⊗;0.33,-1.77,⊗;1.83,1.43,⊗;1.83,-1.77,⊗;3.33,1.43,⊗;3.33,-1.77,⊗;4.83,1.43,⊗;4.83,-1.77,⊗;6.6,-0.6,w" xmin=-1.6 xmax=7.8 ymin=-2.1 ymax=2.1 titolo="Effet Hall avec des porteurs positifs dans un champ dirigé vers la page ($\otimes$). La force de Lorentz conduit les porteurs vers le bord supérieur, qui devient positivement chargé, et un champ Hall vers le bas $\vec{E}_H$ se développe"}

:::dimostrazione
Les porteurs se déplacent le long de la bande à la vitesse de dérive $v_d$, perpendiculairement à $\vec{B}$, de sorte qu’ils subissent une force magnétique de Lorentz de norme $e\, v_d B$ dirigée sur la largeur de la bande. Les transporteurs s’accumulent donc le long d’un bord, laissant une charge du signe opposé le long de l’autre bord. Ces charges produisent un champ électrique $\vec{E}_H$ entre les bords, le **Champ de la salle**, qui exerce une force sur les porteurs opposés à la force magnétique. La charge continue à s’accumuler jusqu’à ce que les deux forces soient égales en grandeur, donc à l’équilibre
$$
e\, E_H = e\, v_d B
\quad\Longrightarrow\quad
E_H = v_d B .
$$
Le champ Hall est uniforme sur la largeur $w$, de sorte que la tension entre les bords est $\Delta V_H = E_H\, w = v_d B w$. La section transversale de la bande est $A = w s$, donc la relation pour la vitesse de dérive donne $v_d = \dfrac{I}{n\, e\, w s}$. Rendements de substitution
$$
\Delta V_H = \frac{I}{n\, e\, w s} \cdot B w = \frac{I B}{n\, e\, s} .
$$
:::
::::

:::osservazione{#segno-dei-portatori titolo="Signe des porteurs de charge"}
Pour le *même* courant, les transporteurs positifs se déplacent dans la direction des transporteurs actuels et négatifs se déplacent dans la direction opposée. Dans la force de Lorentz $q\,\vec{v}_d \times \vec{B}$, les deux signes de changement $q$ et $\vec{v}_d$, de sorte que les points de force dans la même direction dans les deux cas, et les porteurs s’accumulent sur le même bord. Le signe de la charge sur ce bord est le signe des transporteurs. Dans le diagramme à effet Hall, si les porteurs sont positifs, le bord supérieur est positif et à plus haut potentiel. Si les transporteurs sont négatifs, le bord supérieur est négatif et à potentiel inférieur. Le signe de la tension de la Salle révèle donc le signe des porteurs. Dans les métaux comme le cuivre, les mesures indiquent des porteurs négatifs, les électrons. Dans les semi-conducteurs de type $p$, ils indiquent des porteurs positifs appelés *trous*.
:::
