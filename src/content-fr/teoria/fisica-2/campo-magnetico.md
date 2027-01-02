---
titolo: "Champ magnétique et force de Lorentz"
sommario: "Action du champ magnétique sur les charges en mouvement et les courants. La force de Lorentz explique les trajectoires circulaires et hélicoïdales, le sélecteur de vitesse, le spectromètre de masse et l’effet Hall. Étude de la force sur un fil et du couple exercé sur une spire."
---

## Champ magnétique et lignes de champ

Dans ce chapitre, le champ magnétique est donné et ne varie pas au cours du temps. On se place dans un référentiel galiléen et les vitesses des particules sont faibles devant celle de la lumière. Les courants qui créent le champ sont étudiés dans le chapitre sur les sources du champ magnétique.

:::definizione{#campo-magnetico titolo="Champ magnétique"}
Il existe un **champ magnétique** dans une région de l’espace si une charge en mouvement y subit, en plus de l’éventuelle force électrique, une force qui dépend de sa vitesse. L’expérience montre qu’en chaque point il existe une direction de déplacement pour laquelle la charge ne subit pas cette force. Lorsque la vitesse est perpendiculaire à cette direction, la force atteint sa norme maximale $F_{\max}$, proportionnelle à la valeur absolue de la charge $q$ et à la norme de la vitesse $v$. Le champ magnétique $\vec{B}$ est le vecteur ayant cette direction et pour norme
$$
B = \frac{F_{\max}}{|q|\,v} ,
$$
tandis que son sens est fixé par la loi de la force de Lorentz. Dans le Système international, le champ magnétique se mesure en **teslas**, avec $1\,\mathrm{T} = 1\,\mathrm{N \cdot s/(C \cdot m)} = 1\,\mathrm{N/(A \cdot m)}$. On utilise aussi le gauss, avec $1\,\mathrm{G} = 10^{-4}\,\mathrm{T}$. La norme du champ magnétique terrestre est de l’ordre de $5 \cdot 10^{-5}\,\mathrm{T}$. Près de ses pôles, un aimant de laboratoire produit des champs de l’ordre de $0{,}1\,\mathrm{T}$. Les aimants utilisés en imagerie par résonance magnétique atteignent quelques teslas.
:::

:::definizione{#linee-di-campo-magnetico titolo="Lignes de champ magnétique"}
Les **lignes de champ magnétique** sont des courbes orientées tangentes à chaque point de $\vec{B}$ et dans la même direction ; où les droites sont plus denses, le champ est plus fort. Une petite aiguille magnétique libre de tourner s’aligne le long de la ligne de champ, et son pôle nord indique la direction de la ligne. À l’extérieur d’un aimant, les lignes quittent le pôle nord et entrent dans le pôle sud, et à l’intérieur elles continuent du pôle sud au pôle nord ; les lignes de champ magnétique sont donc **fermé**.

Le champ électrostatique a des droites qui commencent sur des charges positives et finissent sur des charges négatives. Les droites fermées du champ magnétique correspondent plutôt à l’absence de charges magnétiques isolées ; en effet, la rupture d’un aimant donne deux aimants, chacun avec un pôle nord et un pôle sud. La forme quantitative de cette propriété, la loi de Gauss pour le champ magnétique, est traitée dans le sujet sur les sources du champ magnétique.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="-0.45,-1.3 0.45,-1.3 0.45,1.3 -0.45,1.3" linee="0.461,0.625 0.586,0.697 0.724,0.758 0.871,0.805 1.026,0.835 1.185,0.847 1.344,0.838 1.5,0.809 1.648,0.76 1.785,0.69 1.907,0.603 2.011,0.5 2.094,0.382 2.155,0.255 2.19,0.121 2.2,-0.017 2.184,-0.155 2.142,-0.288 2.076,-0.413 1.987,-0.527 1.878,-0.627 1.752,-0.71 1.612,-0.774 1.461,-0.818 1.304,-0.842 1.145,-0.846 0.987,-0.829 0.833,-0.795 0.688,-0.744 0.554,-0.68 0.461,-0.625;-0.461,0.625 -0.586,0.697 -0.724,0.758 -0.871,0.805 -1.026,0.835 -1.185,0.847 -1.344,0.838 -1.5,0.809 -1.648,0.76 -1.785,0.69 -1.907,0.603 -2.011,0.5 -2.094,0.382 -2.155,0.255 -2.19,0.121 -2.2,-0.017 -2.184,-0.155 -2.142,-0.288 -2.076,-0.413 -1.987,-0.527 -1.878,-0.627 -1.752,-0.71 -1.612,-0.774 -1.461,-0.818 -1.304,-0.842 -1.145,-0.846 -0.987,-0.829 -0.833,-0.795 -0.688,-0.744 -0.554,-0.68 -0.461,-0.625;0.467,0.775 0.625,0.904 0.807,1.023 1.01,1.127 1.231,1.211 1.465,1.271 1.708,1.304 1.954,1.306 2.198,1.277 2.434,1.216 2.655,1.124 2.856,1.003 3.031,0.855 3.177,0.684 3.288,0.494 3.362,0.291 3.397,0.08 3.392,-0.133 3.347,-0.343 3.263,-0.543 3.143,-0.729 2.99,-0.894 2.808,-1.036 2.601,-1.15 2.376,-1.234 2.138,-1.287 1.893,-1.308 1.647,-1.298 1.405,-1.259 1.174,-1.192 0.957,-1.103 0.759,-0.995 0.583,-0.873 0.467,-0.775;-0.467,0.775 -0.625,0.904 -0.807,1.023 -1.01,1.127 -1.231,1.211 -1.465,1.271 -1.708,1.304 -1.954,1.306 -2.198,1.277 -2.434,1.216 -2.655,1.124 -2.856,1.003 -3.031,0.855 -3.177,0.684 -3.288,0.494 -3.362,0.291 -3.397,0.08 -3.392,-0.133 -3.347,-0.343 -3.263,-0.543 -3.143,-0.729 -2.99,-0.894 -2.808,-1.036 -2.601,-1.15 -2.376,-1.234 -2.138,-1.287 -1.893,-1.308 -1.647,-1.298 -1.405,-1.259 -1.174,-1.192 -0.957,-1.103 -0.759,-0.995 -0.583,-0.873 -0.467,-0.775;0.468,0.918 0.66,1.115 0.888,1.307 1.151,1.484 1.446,1.64 1.768,1.768 2.11,1.86 2.467,1.913 2.829,1.923 3.189,1.886 3.537,1.802 3.865,1.673 4.165,1.499 4.428,1.286 4.647,1.039 4.818,0.763 4.934,0.466 4.993,0.157 4.993,-0.157 4.934,-0.466 4.818,-0.763 4.647,-1.039 4.428,-1.286 4.165,-1.499 3.865,-1.673 3.537,-1.802 3.189,-1.886 2.829,-1.923 2.467,-1.913 2.11,-1.86 1.768,-1.768 1.446,-1.64 1.151,-1.484 0.888,-1.307 0.66,-1.115 0.468,-0.918 0.468,-0.918;-0.468,0.918 -0.66,1.115 -0.888,1.307 -1.151,1.484 -1.446,1.64 -1.768,1.768 -2.11,1.86 -2.467,1.913 -2.829,1.923 -3.189,1.886 -3.537,1.802 -3.865,1.673 -4.165,1.499 -4.428,1.286 -4.647,1.039 -4.818,0.763 -4.934,0.466 -4.993,0.157 -4.993,-0.157 -4.934,-0.466 -4.818,-0.763 -4.647,-1.039 -4.428,-1.286 -4.165,-1.499 -3.865,-1.673 -3.537,-1.802 -3.189,-1.886 -2.829,-1.923 -2.467,-1.913 -2.11,-1.86 -1.768,-1.768 -1.446,-1.64 -1.151,-1.484 -0.888,-1.307 -0.66,-1.115 -0.468,-0.918 -0.468,-0.918;0,1.3 0,3;0,-3 0,-1.3" vettori="2.2,0.35,2.2,-0.35;-2.2,0.35,-2.2,-0.35;3.4,0.35,3.4,-0.35;-3.4,0.35,-3.4,-0.35;5,0.35,5,-0.35;-5,0.35,-5,-0.35;0,2.0,0,2.6;0,-2.6,0,-2.0" etichette="-0.17,0.55,N;-0.15,-0.85,S" xmin=-5.6 xmax=5.6 ymin=-3.1 ymax=3.1 titolo="Lignes magnétiques de champ d’un aimant à barres : elles quittent le pôle nord, entrent dans le pôle sud et se ferment à l’intérieur de l’aimant"}

:::

:::osservazione{#campo-perpendicolare-al-foglio titolo="Champ perpendiculaire à la page"}
Dans les plans, un vecteur perpendiculaire à la page est représenté par un symbole : $\otimes$ désigne un vecteur **dans** la page, comme la queue d’une flèche qui s’éloigne, et $\odot$ un vecteur **hors** la page, comme le bout d’une flèche qui s’approche. Un champ uniforme dans la page est donc dessiné comme une grille régulière de symboles $\otimes$. Avec la page dans le plan $xy$ et l’axe $z$ pointant vers le lecteur, un champ dans la page est $\vec{B} = -B\,\hat{k}$ et un champ hors de la page est $\vec{B} = B\,\hat{k}$.
:::

## Force de Lorentz

:::richiamo{titolo="Produit vectoriel"}
Pour deux vecteurs $\vec{a}$ et $\vec{b}$ formant l’angle $\varphi \in [0, \pi]$, le produit $\vec{a} \times \vec{b}$ croisé est perpendiculaire aux deux, a norme $a\,b\sin\varphi$ et direction donnée par la règle de droite : avec le pouce le long de $\vec{a}$ et l’index le long de $\vec{b}$, les points du doigt moyen le long de $\vec{a} \times \vec{b}$. Nous avons $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$ et $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$. Voir le sujet sur les quantités physiques et les vecteurs en physique 1 et le sujet sur les vecteurs en algèbre linéaire.
:::

:::teorema{#forza-di-lorentz titolo="Force de Lorentz"}
Une charge ponctuelle $q$ se déplaçant avec la vitesse $\vec{v}$ dans un champ magnétique $\vec{B}$ subit la force
$$
\vec{F} = q\,\vec{v} \times \vec{B} ,
\qquad
F = |q|\,v B \sin\varphi ,
$$
où $\varphi$ est l’angle entre $\vec{v}$ et $\vec{B}$. C’est une loi expérimentale qui complète la définition du champ magnétique en fixant la direction de $\vec{B}$. La force est perpendiculaire à la vitesse et au champ ; elle est nulle pour une charge au repos ou se déplaçant parallèlement à $\vec{B}$, et elle est maximale, $|q|\,vB$, pour une vitesse perpendiculaire au champ. La direction est trouvée avec la règle de droite appliquée à $\vec{v} \times \vec{B}$, et elle est inversée pour une charge négative.

Par exemple, un proton à vitesse $\vec{v} = 2{,}0 \cdot 10^6\,\hat{\imath}\,\mathrm{m/s}$ dans un champ $\vec{B} = 0{,}50\,\hat{\jmath}\,\mathrm{T}$ subit la force $\vec{F} = e v B\,(\hat{\imath} \times \hat{\jmath}) = 1{,}6 \cdot 10^{-13}\,\hat{k}\,\mathrm{N}$, tandis qu’un électron à vitesse identique subit la force opposée.

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 3.986,0.8 1.386,0.8" vettori="0,0,2.6,0,v;0,0,1.386,0.8,B;0,0,0,2.4,F" punti="0,0,pieno" etichette="0.6,0.13,φ;-0.5,0.12,+q" xmin=-0.8 xmax=4.4 ymin=-0.6 ymax=2.8 titolo="La force $\vec{F} = q\,\vec{v} \times \vec{B}$ sur une charge positive est perpendiculaire au plan de $\vec{v}$ et $\vec{B}$, avec la direction donnée par la règle de droite"}

:::

:::osservazione{#forza-elettrica-e-magnetica titolo="Action simultanée des forces électrique et magnétique"}
S’il y a un champ électrique $\vec{E}$ et un champ magnétique $\vec{B}$ dans la région, la force sur une charge ponctuelle est la somme de la force électrique et de la force magnétique,
$$
\vec{F} = q\,\left( \vec{E} + \vec{v} \times \vec{B} \right) ,
$$
et dans de nombreux textes c’est cette somme qui s’appelle la force de Lorentz. La partie électrique agit également sur une charge au repos, tandis que la partie magnétique agit uniquement sur des charges mobiles et dépend de la vitesse. La comparaison des deux termes permet de séparer les particules en fonction de leur vitesse, comme dans le *sélecteur de vitesse*.
:::

:::richiamo{titolo="Théorème de l’énergie cinétique"}
Pour une particule de masse $m$ se déplaçant de $A$ à $B$ dans un cadre inertiel, le travail total des forces agissant sur elle équivaut au changement de l’énergie cinétique $K = \dfrac{1}{2} m v^2$. Voir le sujet sur le travail et l’énergie en physique 1.
:::

::::teorema{#lavoro-forza-magnetica titolo="Travail de la force magnétique"}
La force magnétique $q\,\vec{v} \times \vec{B}$ sur une charge mobile ne fonctionne pas sur n’importe quelle trajectoire. Par conséquent, si seule la force magnétique agit sur la charge, l’énergie cinétique et la vitesse restent constantes, et seule la direction de la vitesse change. Pour changer l’énergie d’une particule chargée, un champ électrique est nécessaire, comme dans l’accélérateur qui précède un spectromètre de masse. Dans ce sujet, l’oeuvre est indiquée par $W$, car la lettre $L$ indique l’inductance.

:::dimostrazione
La puissance fournie par la force magnétique est
$$
P = \vec{F} \cdot \vec{v} = q\,(\vec{v} \times \vec{B}) \cdot \vec{v} = 0 ,
$$
parce que le produit $\vec{v} \times \vec{B}$ est perpendiculaire à $\vec{v}$. D’où le travail dans un intervalle de temps $[t_1, t_2]$ est $W = \displaystyle\int_{t_1}^{t_2} P\,dt = 0$. Si la force magnétique est la seule force, par le **théorème travail-énergie**, nous avons $K_2 - K_1 = W = 0$, donc $\dfrac{1}{2} m v^2$ est constant, et avec lui la vitesse $v$.
:::
::::

## Mouvement d’une charge dans un champ magnétique uniforme

:::richiamo{titolo="Mouvement circulaire uniforme"}
Une particule pointée se déplaçant le long d’un cercle de rayon $r$ à vitesse constante $v$ a une accélération dirigée vers le centre, de norme $\dfrac{v^2}{r}$, et la période $T = \dfrac{2\pi r}{v}$. Une particule de masse $m$ se déplaçant dans un plan, soumise à une force située dans le plan, de norme constante $F$ et toujours perpendiculaire à la vitesse, se déplace à vitesse constante le long d’un cercle de rayon $r = \dfrac{m v^2}{F}$. Voir le sujet en mouvement dans le plan en physique 1.
:::

::::teorema{#moto-circolare-campo-magnetico titolo="Mouvement circulaire dans un champ magnétique uniforme"}
Considérer une particule de masse $m$ et charger $q$ dans un champ magnétique uniforme $\vec{B}$, sous réserve de la force magnétique, avec une vitesse initiale $\vec{v}$ perpendiculaire à $\vec{B}$. Puis la particule se déplace à vitesse constante le long d’un cercle, dans un plan perpendiculaire à $\vec{B}$, avec rayon et période
$$
r = \frac{m v}{|q|\,B} ,
\qquad
T = \frac{2\pi m}{|q|\,B} .
$$
La pulsation $\omega = \dfrac{|q|\,B}{m}$ est appelée **pulsation du cyclotron**, et $f = \dfrac{1}{T}$ la fréquence cyclotron. Le rayon est proportionnel à la quantité de mouvement $mv$, alors que la période ne dépend *pas* de la vitesse ; particules identiques qui sont plus rapides décrivent les grands cercles en même temps. Dans un champ dans la page, une charge positive circule dans le sens antihoraire et une charge négative dans le sens horaire, comme on le vérifie en appliquant la règle de droite à un point de la trajectoire.

Pour un électron avec $v = 1{,}0 \cdot 10^7\,\mathrm{m/s}$ dans un champ de $1{,}0 \cdot 10^{-3}\,\mathrm{T}$, nous avons $r = \dfrac{9{,}11 \cdot 10^{-31} \cdot 1{,}0 \cdot 10^7}{1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 10^{-3}}\,\mathrm{m} \approx 5{,}7\,\mathrm{cm}$ et $T \approx 3{,}6 \cdot 10^{-8}\,\mathrm{s}$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="0,-2,1.6,-2,v;0,-2,0,-0.8,F;1.73,1,1.23,1.87" segmenti="0,0,-1.414,1.414" punti="0,-2,pieno;0,0,pieno,C" etichette="-0.6,-2.35,+q;-0.95,0.45,r;-3.17,-2.67,⊗;-3.17,-1.17,⊗;-3.17,0.33,⊗;-3.17,1.83,⊗;-1.67,-2.67,⊗;-1.67,-1.17,⊗;-1.67,0.33,⊗;-1.67,1.83,⊗;1.33,-2.67,⊗;1.33,-1.17,⊗;1.33,0.33,⊗;1.33,1.83,⊗;2.83,-2.67,⊗;2.83,-1.17,⊗;2.83,0.33,⊗;2.83,1.83,⊗;-0.17,2.43,⊗;-0.17,-3.27,⊗;-0.17,0.73,⊗" xmin=-3.6 xmax=3.6 ymin=-3.4 ymax=3 titolo="Une charge positive dans un champ uniforme dans la page se déplace dans le sens antihoraire le long d’un cercle de rayon $r = \dfrac{mv}{|q|\,B}$ ; la force est toujours dirigée vers le centre $C$"}

:::dimostrazione
Par le théorème sur le **travail effectué par la force magnétique**, la vitesse $v$ reste constante. La force $q\,\vec{v} \times \vec{B}$ est perpendiculaire à $\vec{B}$, de sorte que la composante de la vitesse parallèle au champ, initialement nulle, reste nulle ; par conséquent, le mouvement se produit dans le plan perpendiculaire à $\vec{B}$ qui contient la position initiale. Dans ce plan, $\vec{v}$ est perpendiculaire à $\vec{B}$, de sorte que la force a une norme constante $|q|\,vB$, se trouve dans le plan et est toujours perpendiculaire à la vitesse. Par mouvement circulaire uniforme, la trajectoire est un cercle, et en équivalant la force au produit de la masse et de l’accélération centripète que nous obtenons
$$
|q|\,v B = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
r = \frac{m v}{|q|\,B} .
$$
La période est le temps nécessaire pour voyager autour du cercle, $T = \dfrac{2\pi r}{v} = \dfrac{2\pi m}{|q|\,B}$.
:::
::::

:::osservazione{#raggio-ed-energia titolo="Rayon, quantité de mouvement et énergie"}
Comme $r = \dfrac{m v}{|q|\,B}$, la mesure du rayon de la trajectoire dans un champ connu donne la quantité de mouvement de la particule ; les détecteurs de particules utilisent ce principe. Si la particule a une énergie cinétique $K = \dfrac{1}{2} m v^2$, alors $m v = \sqrt{2 m K}$ et
$$
r = \frac{\sqrt{2 m K}}{|q|\,B} .
$$
Pour une particule accélérée du repos à travers la différence de potentiel $\Delta V$ nous avons $K = |q|\,\Delta V$ ; voir le sujet sur le potentiel électrique et l’énergie électrostatique. Les énergies des particules sont souvent exprimées en volts d’électrons, $1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{J}$.
:::

::::teorema{#moto-elicoidale titolo="Mouvement hélicoïdal"}
Considérer une particule de masse $m$ et charger $q$ sous réserve de la force magnétique dans un champ uniforme $\vec{B}$, avec une vitesse initiale $\vec{v}$ formant avec $\vec{B}$ un angle $\varphi$ différent de $0$ et de $\pi$, et laisser
$$
v_\parallel = v\cos\varphi ,
\qquad
v_\perp = v\sin\varphi
$$
être les composants de la vitesse parallèle et perpendiculaire au champ. Puis la particule trace un **hélice** avec son axe parallèle à $\vec{B}$, avec la période $T = \dfrac{2\pi m}{|q|\,B}$, le rayon et la hauteur
$$
r = \frac{m v_\perp}{|q|\,B} ,
\qquad
p = v_\parallel\,T = \frac{2\pi m\, v_\parallel}{|q|\,B} ,
$$
où l’**hauteur** $p$ est le déplacement le long de l’axe pendant un virage. Les particules chargées provenant de l’espace qui atteignent le champ magnétique de la Terre vent autour des lignes de champ de cette façon, et près des pôles ils produisent les aurore boréale. Un proton, de masse $m_p = 1{,}67 \cdot 10^{-27}\,\mathrm{kg}$, avec $v = 1{,}0 \cdot 10^6\,\mathrm{m/s}$ à $30^\circ$ à un champ de $0{,}20\,\mathrm{T}$ décrit une hélice avec $r \approx 2{,}6\,\mathrm{cm}$, $T \approx 3{,}3 \cdot 10^{-7}\,\mathrm{s}$ et $p \approx 28\,\mathrm{cm}$.

::grafico{assi=0 uguale=1 linee="0,1 0.126,0.986 0.249,0.944 0.369,0.876 0.482,0.784 0.588,0.669 0.684,0.536 0.77,0.388 0.843,0.228 0.905,0.063 0.954,-0.105 0.991,-0.269 1.015,-0.426 1.028,-0.571 1.031,-0.7 1.025,-0.809 1.011,-0.896 0.991,-0.957 0.968,-0.992 0.944,-0.999 0.92,-0.978 0.898,-0.93 0.882,-0.855 0.871,-0.757 0.869,-0.637 0.877,-0.5 0.896,-0.349 0.926,-0.187 0.969,-0.021 1.024,0.146 1.092,0.309 1.172,0.463 1.263,0.605 1.364,0.729 1.474,0.833 1.59,0.914 1.712,0.969 1.837,0.996 1.963,0.996 2.088,0.969 2.21,0.914 2.326,0.833 2.436,0.729 2.537,0.605 2.628,0.463 2.708,0.309 2.776,0.146 2.831,-0.021 2.874,-0.187 2.904,-0.349 2.923,-0.5 2.931,-0.637 2.929,-0.757 2.918,-0.855 2.902,-0.93 2.88,-0.978 2.856,-0.999 2.832,-0.992 2.809,-0.957 2.789,-0.896 2.775,-0.809 2.769,-0.7 2.772,-0.571 2.785,-0.426 2.809,-0.269 2.846,-0.105 2.895,0.063 2.957,0.228 3.03,0.388 3.116,0.536 3.212,0.669 3.318,0.784 3.431,0.876 3.551,0.944 3.674,0.986 3.8,1 3.926,0.986 4.049,0.944 4.169,0.876 4.282,0.784 4.388,0.669 4.484,0.536 4.57,0.388 4.643,0.228 4.705,0.063 4.754,-0.105 4.791,-0.269 4.815,-0.426 4.828,-0.571 4.831,-0.7 4.825,-0.809 4.811,-0.896 4.791,-0.957 4.768,-0.992 4.744,-0.999 4.72,-0.978 4.698,-0.93 4.682,-0.855 4.671,-0.757 4.669,-0.637 4.677,-0.5 4.696,-0.349 4.726,-0.187 4.769,-0.021 4.824,0.146 4.892,0.309 4.972,0.463 5.063,0.605 5.164,0.729 5.274,0.833 5.39,0.914 5.512,0.969 5.637,0.996 5.763,0.996 5.888,0.969 6.01,0.914 6.126,0.833 6.236,0.729 6.337,0.605 6.428,0.463 6.508,0.309 6.508,0.309" segmenti="-0.4,0,6.8,0;0,1.25,1.9,1.25;0.95,0,0.95,-1" vettori="4.4,2.3,6.4,2.3,B" etichette="0.8,1.45,p;1.07,-0.6,r" xmin=-0.8 xmax=7 ymin=-1.6 ymax=2.8 titolo="Avec une vitesse oblique à $\vec{B}$, la charge décrit une hélice de rayon $r = \dfrac{m v_\perp}{|q|\,B}$ et de hauteur $p = v_\parallel T$, avec son axe parallèle au champ"}

:::dimostrazione
Nous choisissons l’axe $z$ parallèle au champ, $\vec{B} = B\,\hat{k}$. La force $q\,\vec{v} \times \vec{B}$ est perpendiculaire à $\hat{k}$, de sorte que l’accélération le long de $z$ est nulle et $v_z = v_\parallel$ reste constante, d’où le mouvement le long de l’axe est un mouvement rectiligne uniforme. Dans le produit vectoriel, la composante $v_z\,\hat{k}$ donne une contribution nulle, parce que $\hat{k} \times \hat{k} = \vec{0}$ ; par conséquent, la force dépend uniquement de la composante de la vitesse dans le plan $xy$, qui a une norme constante $v_\perp$, puisque les deux $v$ et $v_z$ sont constants. Le mouvement projeté sur le plan $xy$ est donc celui d’une particule à vitesse $v_\perp$ perpendiculaire au champ, et par **mouvement circulaire dans un champ magnétique uniforme**, il s’agit d’un mouvement circulaire uniforme de rayon $\dfrac{m v_\perp}{|q|\,B}$ et de période $T$. La composition d’un mouvement circulaire uniforme dans le plan $xy$ et d’un mouvement rectiligne uniforme le long de $z$ est une hélice, et dans une période, la particule avance le long de l’axe par $v_\parallel\,T$.
:::
::::

## Sélecteur de vitesse et spectromètre de masse

::::teorema{#selettore-di-velocita titolo="Sélecteur de vitesse"}
Dans une région, il y a un champ électrique uniforme $\vec{E}$ et un champ magnétique uniforme $\vec{B}$ perpendiculairement. Une particule chargée entre dans cette zone avec une vitesse $\vec{v}$ perpendiculaire aux deux champs, dans la direction pour laquelle la force électrique et la force magnétique sont opposées, et le poids de la particule est négligeable. Puis la particule traverse la région en ligne droite si et seulement si
$$
v = \frac{E}{B} .
$$
Les particules plus rapides sont déviées dans la direction de la force magnétique, les particules plus lentes dans la direction de la force électrique, et une fente à la sortie ne permet de passer que les particules avec la vitesse $\dfrac{E}{B}$, quelle que soit leur masse et leur charge. Le champ électrique est généralement obtenu avec deux plaques planes parallèles à la distance $d$ avec la différence de potentiel $\Delta V$ entre elles, de sorte que $E = \dfrac{\Delta V}{d}$. Avec $E = 2{,}0 \cdot 10^4\,\mathrm{V/m}$ et $B = 0{,}10\,\mathrm{T}$, les particules avec $v = 2{,}0 \cdot 10^5\,\mathrm{m/s}$ passent.

::grafico{assi=0 uguale=1 linee="0,1.2 6,1.2;0,-1.2 6,-1.2" segmenti="-1.4,0,7.4,0" vettori="2.6,0,4.1,0,v;2.6,0,2.6,0.95,qvB;2.6,0,2.6,-0.95,qE" punti="2.6,0,pieno" etichette="0.6,1.45,+;1.8,1.45,+;3,1.45,+;4.2,1.45,+;5.4,1.45,+;0.6,-1.75,−;1.8,-1.75,−;3,-1.75,−;4.2,-1.75,−;5.4,-1.75,−;0.63,0.38,⊗;0.63,-0.77,⊗;3.43,0.38,⊗;3.43,-0.77,⊗;4.83,0.38,⊗;4.83,-0.77,⊗" xmin=-1.5 xmax=7.5 ymin=-2.1 ymax=1.9 titolo="Dans le sélecteur de vitesse, la force électrique $q\vec{E}$ et la force magnétique $q\vec{v} \times \vec{B}$ sont opposées : seule la particule avec $v = \dfrac{E}{B}$ continue en droite droite"}

:::dimostrazione
La force $\vec{F} = q\,(\vec{E} + \vec{v} \times \vec{B})$ agit sur la particule. Les vecteurs $\vec{v}$, $\vec{E}$ et $\vec{B}$ sont perpendiculaires par paires, de sorte que $\vec{v} \times \vec{B}$, perpendiculaire à $\vec{v}$ et à $\vec{B}$, est parallèle à $\vec{E}$, et la force magnétique a norme $|q|\,vB$ ; par le choix de la direction de $\vec{v}$, il est opposé à la force électrique, de norme $|q|\,E$. La particule continue en ligne droite à vitesse constante si et seulement si la force totale est nulle, c’est-à-dire
$$
|q|\,E = |q|\,v B
\quad\Longleftrightarrow\quad
v = \frac{E}{B} .
$$
Si $v > \dfrac{E}{B}$ la force magnétique prévaut, si $v < \dfrac{E}{B}$ la force électrique prévaut, et dans les deux cas la trajectoire fléchit.
:::
::::

::::teorema{#spettrometro-di-massa titolo="Spectromètre de masse"}
Les ions de charge $q$ et de masse $m$, commençant par une vitesse négligeable, sont accélérés par la différence de potentiel $\Delta V$ et entrent par une fente dans une région de champ magnétique uniforme $\vec{B}$ perpendiculaire à leur vitesse. Après un demi-tour, ils ont heurté une plaque de détecteur placée dans le plan de la fente, à la distance $2r$ de la fente, avec
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
\qquad
m = \frac{|q|\,B^2 r^2}{2\,\Delta V} .
$$
Pour une charge égale, les ions plus lourds décrivent les demi-cercles plus grands ; le spectromètre sépare ainsi le **isotopes** d’un élément, qui a la même charge et des masses différentes. Les masses atomiques sont exprimées en unités de masse atomique, $1\,\mathrm{u} = 1{,}66 \cdot 10^{-27}\,\mathrm{kg}$. Les ions $^{12}\mathrm{C}^+$ et $^{14}\mathrm{C}^+$ accélérés par $\Delta V = 2{,}0\,\mathrm{kV}$ dans un champ de $0{,}50\,\mathrm{T}$ décrivent les demi-cercles des rayons $4{,}46\,\mathrm{cm}$ et $4{,}82\,\mathrm{cm}$, et leurs points d’impact sont à peu près séparés de $7{,}2\,\mathrm{mm}$.

::grafico{assi=0 uguale=1 curve="-2.0+2.0*cos(t),2.0*sin(t),0,3.1416;-2.3+2.3*cos(t),2.3*sin(t),0,3.1416" linee="-5.6,0 -0.15,0;0.15,0 1.2,0" vettori="0,-1.6,0,-0.2,v" punti="-4.0,0,pieno,m₁;-4.6,0,pieno,m₂;0,0,vuoto,O" segmenti="-2.0,0,-2.0,2.0" etichette="-1.85,0.9,r₁;-5.57,0.53,⊗;-5.57,2.43,⊗;-3.57,0.53,⊗;-3.57,2.43,⊗;-1.37,0.53,⊗;-1.37,2.43,⊗;0.63,0.53,⊗;0.63,2.43,⊗;-2.47,0.93,⊗;0.3,-1.0,ions" xmin=-5.8 xmax=1.6 ymin=-1.8 ymax=3.0 titolo="Spectromètre de masse : les ions entrent par la fente à $O$ et, après un demi-tour, frappent la plaque à la distance $2r$ ; l’ion plus lourd, $m_2 > m_1$, décrit le demi-cercle plus grand"}

:::dimostrazione
Pendant l’accélération, le champ électrique effectue le travail $|q|\,\Delta V$ sur l’ion, donc par le **théorème travail-énergie**, avec une vitesse initiale nulle,
$$
|q|\,\Delta V = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
Dans le champ magnétique, la vitesse est perpendiculaire à $\vec{B}$, donc par **mouvement circulaire dans un champ magnétique uniforme** l’ion se déplace le long d’un cercle de rayon $r = \dfrac{m v}{|q|\,B}$. Substituer la vitesse que nous obtenons
$$
r = \frac{m}{|q|\,B}\sqrt{\frac{2\,|q|\,\Delta V}{m}} = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} .
$$
Après un demi-tour, l’ion retourne au plan de la fente au point diamétralement opposé, à la distance $2r$. Quartage et résolution pour $m$ nous obtenons la deuxième formule.
:::
::::

## Effet Hall

:::richiamo{titolo="Courant et vitesse de dérive"}
Dans un conducteur avec des porteurs de charge $n$ $q$ par unité de volume, se déplaçant avec une vitesse de dérive $\vec{v}_d$, la densité du courant est de $\vec{J} = n q\,\vec{v}_d$, et le courant traversant une section transversale de la zone $A$ perpendiculaire au mouvement est de $I = n\,|q|\,v_d A$. Voir le sujet sur le courant électrique et les circuits à courant continu.
:::

::::teorema{#effetto-hall titolo="Effet Hall"}
Considérer une bande de largeur $w$ et d’épaisseur $s$, avec des porteurs de charge $n$ $q$ par unité de volume, portant le courant $I$ sur sa longueur et placé dans un champ magnétique uniforme $\vec{B}$ perpendiculaire à ses larges faces. A l’état stable, il y a entre les deux bords de la bande la **Tension de la chambre**
$$
\Delta V_H = \frac{I B}{n\,|q|\,s} .
$$
La tension est plus grande que la densité du porteur, elle est donc petite dans les métaux et beaucoup plus grande dans les semi-conducteurs. L’effet est utilisé de deux façons : avec un matériau connu, la mesure $\Delta V_H$ donne le champ $B$, et c’est le principe de *Sondes à effet Hall* ; avec un champ connu, la mesure donne la densité et le signe des porteurs. Une bande de cuivre, avec $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$ et $s = 0{,}10\,\mathrm{mm}$, portant $5{,}0\,\mathrm{A}$ dans un champ de $1{,}0\,\mathrm{T}$, a $\Delta V_H \approx 3{,}7\,\mu\mathrm{V}$.

::grafico{assi=0 uguale=1 poligoni="0,-1.1 6.4,-1.1 6.4,1.1 0,1.1" linee="-1.4,0 0,0;6.4,0 7.6,0" vettori="-1.3,0.25,-0.2,0.25,I;3,0,4.2,0,v;3,0,3,-0.75,F;5,-0.55,5,0.4,E" punti="3,0,pieno" etichette="0.6,-0.95,+;1.6,-0.95,+;2.6,-0.95,+;3.6,-0.95,+;4.6,-0.95,+;5.6,-0.95,+;0.6,0.65,−;1.6,0.65,−;2.6,0.65,−;3.6,0.65,−;4.6,0.65,−;5.6,0.65,−;0.33,1.53,⊙;0.33,-1.87,⊙;1.83,1.53,⊙;1.83,-1.87,⊙;3.33,1.53,⊙;3.33,-1.87,⊙;4.83,1.53,⊙;4.83,-1.87,⊙;6.7,-1.0,w" xmin=-1.6 xmax=7.8 ymin=-2.1 ymax=2.1 titolo="Effet Hall avec des porteurs positifs dans un champ hors de la page : la force magnétique pousse les porteurs vers le bord inférieur et le champ Hall $\vec{E}_H$ formes"}

:::dimostrazione
Les porteurs se déplacent le long de la bande avec une vitesse de dérive $\vec{v}_d$ perpendiculaire à $\vec{B}$, de sorte qu’ils subissent la force magnétique $q\,\vec{v}_d \times \vec{B}$, de norme $|q|\,v_d B$ et qu’ils sont dirigés le long de la largeur de la bande. Les porteurs accumulent sur un bord et laissent sur le bord opposé une charge de signe opposé ; ces charges produisent un champ électrique $\vec{E}_H$ le long de la largeur, dont la force est opposée à la force magnétique. L’accumulation se poursuit jusqu’à l’équilibre des deux forces, donc à l’état stable
$$
|q|\,E_H = |q|\,v_d B
\quad\Longrightarrow\quad
E_H = v_d B .
$$
Prise du champ $E_H$ comme uniforme sur la largeur $w$, nous avons $\Delta V_H = E_H\, w = v_d B w$. La section transversale de la bande est $A = w s$, donc par la relation entre le courant et la vitesse de dérive $v_d = \dfrac{I}{n\,|q|\,w s}$, et par substitution
$$
\Delta V_H = \frac{I}{n\,|q|\,w s}\, B\, w = \frac{I B}{n\,|q|\,s} .
$$
:::
::::

:::osservazione{#segno-dei-portatori titolo="Signe des porteurs de charge"}
Pour un courant donné, les porteurs positifs se déplacent dans la direction des courants et des négatifs dans la direction opposée. Dans les deux cas, la force magnétique $q\,\vec{v}_d \times \vec{B}$ a la *même* direction, car les deux signes de changement $q$ et $\vec{v}_d$, de sorte que les porteurs s’accumulent sur le même bord. Le signe de la charge accumulée sur ce bord coïncide avec le signe des transporteurs, et il détermine quel bord est au potentiel supérieur. Dans la plupart des métaux, la mesure indique des porteurs négatifs, les électrons ; dans les semi-conducteurs de type $p$, elle indique des porteurs positifs, les trous.
:::

## Force magnétique sur un fil parcouru par un courant

::::teorema{#forza-su-un-filo titolo="Force exercée sur un fil rectiligne"}
Un fil droit de longueur $\ell$, portant le courant $I$ et placé dans un champ magnétique uniforme $\vec{B}$, subit la force
$$
\vec{F} = I\,\vec{\ell} \times \vec{B} ,
\qquad
F = I \ell B \sin\varphi ,
$$
où $\vec{\ell}$ est le vecteur de norme $\ell$ dirigé le long du fil dans la direction du courant et $\varphi$ est l’angle entre le fil et le champ. La force est perpendiculaire au fil et au champ, elle est nulle pour un fil parallèle à $\vec{B}$ et maximale, $I \ell B$, pour un fil perpendiculaire. Les moteurs électriques et les haut-parleurs sont basés sur cette force ; la force entre deux fils porteurs de courant, qui est utilisée pour définir l’ampère, est traitée dans le sujet sur les sources du champ magnétique. Un fil $0{,}50\,\mathrm{m}$ long, portant $3{,}0\,\mathrm{A}$ et perpendiculaire à un champ de $0{,}40\,\mathrm{T}$, éprouve la force $F = 3{,}0 \cdot 0{,}50 \cdot 0{,}40\,\mathrm{N} = 0{,}60\,\mathrm{N}$.

:::dimostrazione
Soit $A$ soit la section transversale du fil, $n$ la densité du porteur, $q$ leur charge et $\vec{v}_d$ la vitesse de dérive. Chaque porteur éprouve la force $q\,\vec{v}_d \times \vec{B}$, et il y a des porteurs $n A \ell$ dans le fil ; la force qu’ils reçoivent est transmise au réseau du conducteur, donc au fil. La force totale est donc de
$$
\vec{F} = n A \ell\; q\,\vec{v}_d \times \vec{B} .
$$
Le vecteur $q\,\vec{v}_d$ a la direction du courant, à la fois pour les porteurs positifs et pour les porteurs négatifs, et la norme $|q|\,v_d$, donc $n A \ell\, q\,\vec{v}_d = n\,|q|\,v_d A\;\vec{\ell} = I\,\vec{\ell}$, où la dernière égalité découle de la relation entre le courant et la vitesse de dérive. Nous obtenons $\vec{F} = I\,\vec{\ell} \times \vec{B}$ en remplacement.
:::
::::

:::richiamo{titolo="Intégrale curviligne d’un déplacement"}
Si une courbe régulière $\gamma$ est paramétrée par $\vec{r}(t)$, avec $t \in [t_1, t_2]$, l’intégrale des déplacements infinitésimaux $d\vec{\ell} = \vec{r}\,'(t)\,dt$ est calculée composante par composante, et par le théorème fondamental du calcul $\displaystyle\int_\gamma d\vec{\ell} = \vec{r}(t_2) - \vec{r}(t_1)$. Pour les intégrales de ligne, voir le sujet sur les courbes et les intégrales de ligne dans l’analyse mathématique 2.
:::

::::teorema{#forza-su-un-filo-curvo titolo="Force sur un fil de forme quelconque"}
Un fil transportant le courant $I$ dans un champ magnétique $\vec{B}$ expérimente, sur chacun de ses segments infinitésimaux $d\vec{\ell}$ orienté dans la direction du courant, la force $d\vec{F} = I\,d\vec{\ell} \times \vec{B}$ et la force totale est l’intégrale le long du fil $\gamma$,
$$
\vec{F} = I \int_\gamma d\vec{\ell} \times \vec{B} .
$$
Si le champ est **uniforme** et que le fil va du point $P$ au point $Q$, alors
$$
\vec{F} = I\,\overrightarrow{PQ} \times \vec{B} ,
$$
c’est-à-dire que la force coïncide avec la force sur un fil droit de $P$ à $Q$ portant le même courant. En particulier, une boucle fermée dans un champ uniforme connaît une force totale **nulle**, parce que $P = Q$. Un demi-cercle de rayon $R$, perpendiculaire au champ, reçoit la force de norme $2 I R B$, la même que le diamètre qui relie ses paramètres.

::grafico{assi=0 uguale=1 curve="4*t,-1.4*sin(pi*t)+0.4*sin(3*pi*t),0,1" segmenti="0,0,4,0" vettori="1.6,-1.8,2.4,-1.8,I;2,0.15,2,1.6,F" punti="0,0,pieno,P;4,0,pieno,Q" etichette="-0.97,-2.77,⊗;-0.97,-1.17,⊗;-0.97,0.73,⊗;-0.97,2.03,⊗;0.43,-2.77,⊗;0.43,-1.17,⊗;0.43,0.73,⊗;0.43,2.03,⊗;1.23,-2.77,⊗;1.23,-1.17,⊗;1.23,0.73,⊗;1.23,2.03,⊗;2.43,-2.77,⊗;2.43,-1.17,⊗;2.43,0.73,⊗;2.43,2.03,⊗;3.23,-2.77,⊗;3.23,-1.17,⊗;3.23,0.73,⊗;3.23,2.03,⊗;4.63,-2.77,⊗;4.63,-1.17,⊗;4.63,0.73,⊗;4.63,2.03,⊗" xmin=-1.2 xmax=5.2 ymin=-2.8 ymax=2.6 titolo="Dans un champ uniforme, le fil courbé de $P$ à $Q$ subit la même force $\vec{F} = I\,\overrightarrow{PQ} \times \vec{B}$ que le segment en tirets"}

:::dimostrazione
Le segment $d\vec{\ell}$ est approximativement droit, donc par la formule pour la force sur un fil droit il fait l’expérience $d\vec{F} = I\,d\vec{\ell} \times \vec{B}$, et la somme des contributions est l’intégrale. Si $\vec{B}$ est constant, il peut être retiré de l’intégrale par la linéarité du produit vectoriel :
$$
\vec{F} = I \left( \int_\gamma d\vec{\ell} \right) \times \vec{B} = I\,\overrightarrow{PQ} \times \vec{B} ,
$$
parce que l’intégrale des déplacements infinitésimaux le long d’une courbe de $P$ à $Q$ est le déplacement total $\overrightarrow{PQ}$. Pour une courbe fermée, le déplacement total est nul, de sorte que la force est nulle.
:::
::::

## Couple exercé sur une spire

::::teorema{#momento-su-una-spira titolo="Couple exercé sur une spire rectangulaire"}
Considérer une boucle rectangulaire rigide avec les côtés $a$ et $b$ et la surface $A = ab$, portant le courant $I$ et placée dans un champ magnétique uniforme $\vec{B}$ perpendiculairement aux côtés de la longueur $a$. Soit $\hat{n}$ soit le vecteur unitaire normal au plan de la boucle orienté par la règle de droite, c’est-à-dire que les doigts soient enroulés dans la direction du courant et du pouce le long de $\hat{n}$, et que $\theta$ soit l’angle entre $\hat{n}$ et $\vec{B}$. La force totale sur la boucle est alors nulle et le couple est
$$
\vec{\tau} = I A\,\hat{n} \times \vec{B} ,
\qquad
\tau = I A B \sin\theta .
$$
Le couple tend à tourner la boucle vers la position dans laquelle $\hat{n}$ est parallèle à $\vec{B}$ et pointe dans la même direction ; il est maximal lorsque le champ se trouve dans le plan de la boucle et zéro lorsque le champ est perpendiculaire à la boucle. Une boucle carrée de côté $10\,\mathrm{cm}$, transportant $2{,}0\,\mathrm{A}$ dans un champ de $0{,}50\,\mathrm{T}$ parallèle à son plan, subit le couple $\tau = 2{,}0 \cdot 0{,}010 \cdot 0{,}50\,\mathrm{N\cdot m} = 1{,}0 \cdot 10^{-2}\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 unicolore=1 linee="1.149,-0.964 -1.149,0.964;-3.2,-2.6 3.2,-2.6;-3.2,2.6 3.2,2.6" vettori="-1.149,0.964,-1.149,2.264,F;1.149,-0.964,1.149,-2.264,−F;0,0,0.9,1.072,n̂;1.4,-2.6,3.1,-2.6,B;1.4,2.6,3.1,2.6" segmenti="0,0,2,0" punti="0,0,pieno" etichette="-1.769,0.814,⊙;1.399,-1.114,⊗;0.55,0.18,θ;-0.6,-0.45,O" xmin=-3.4 xmax=3.4 ymin=-2.9 ymax=2.9 titolo="Boucle rectangulaire vue sur les côtés de la longueur $a$ : les forces $\vec{F}$ et $-\vec{F}$ forment un couple avec bras de levier $b\sin\theta$, qui tourne $\hat{n}$ vers $\vec{B}$"}

:::dimostrazione
Nous choisissons le cadre avec $\vec{B} = B\,\hat{\imath}$ et l’axe $z$ parallèle aux côtés de la longueur $a$, avec l’origine $O$ au centre de la boucle ; le vecteur $\hat{n}$ se trouve alors dans le plan $xy$ et forme l’angle $\theta$ avec l’axe $x$. Par la formule de la force sur un fil de forme arbitraire la force totale sur la boucle fermée est zéro, donc le couple ne dépend pas du point de référence, et nous calculons environ $O$.

- Les côtés de la longueur $b$ sont perpendiculaires à l’axe $z$ et portent des courants opposés. Les forces sur eux sont parallèles à l’axe $z$, opposé, et appliquées aux points médians des deux côtés, qui sont tous les deux situés sur l’axe $z$, d’où leur action sur la même droite et leur couple total est nul.
- Les côtés de la longueur $a$ sont parallèles à l’axe $z$ et portent des courants opposés, de sorte que par la formule de la force sur un fil droit ils subissent les forces $I a B\,\hat{\jmath}$ et $-I a B\,\hat{\jmath}$, qui forment un couple. Le bras du levier du couple est la distance entre les deux droites d’action, c’est-à-dire la projection sur l’axe $x$ du côté de la longueur $b$ ; ce côté est perpendiculaire à $\hat{n}$, donc la projection est égale à $b\sin\theta$.

Le couple a donc une norme $I a B \cdot b\sin\theta = I A B \sin\theta$ et est dirigé sur l’axe $z$. Appliquer la règle de droite au couple un vérifie qu’il tourne $\hat{n}$ vers $\vec{B}$, c’est-à-dire que $\vec{\tau}$ a la direction de $\hat{n} \times \vec{B}$.
:::
::::

## Moment magnétique et énergie d’une spire

:::definizione{#momento-magnetico titolo="Moment magnétique"}
Une spire plane d’aire $A$ parcourue par le courant $I$ possède **moment magnétique**
$$
\vec{\mu} = I A\,\hat{n} ,
$$
où $\hat{n}$ est le vecteur unitaire normal à la boucle orientée par la règle de droite en ce qui concerne la direction du courant ; une bobine de $N$ identique à des tours de plaie serrés a $\vec{\mu} = N I A\,\hat{n}$. Le moment magnétique est mesuré en $\mathrm{A \cdot m^2}$. Avec cette quantité, le couple dans un champ uniforme est écrit
$$
\vec{\tau} = \vec{\mu} \times \vec{B} ,
\qquad
\tau = \mu B \sin\theta ,
$$
et la formule tient pour les boucles planes de forme arbitraire, parce qu’une boucle peut être approximative par de nombreuses boucles rectangulaires minces placées côte à côte, dont les courants sur les côtés partagés annulent. Une bobine de $50$ spires d’aire $10\,\mathrm{cm} \times 5{,}0\,\mathrm{cm}$ parcourue par un courant de $2{,}0\,\mathrm{A}$ possède $\mu = 50 \cdot 2{,}0 \cdot 5{,}0 \cdot 10^{-3}\,\mathrm{A\cdot m^2} = 0{,}50\,\mathrm{A\cdot m^2}$. Dans un champ de $0{,}30\,\mathrm{T}$, elle subit un couple de moment maximal $0{,}15\,\mathrm{N\cdot m}$. Une aiguille magnétique a également un moment magnétique, dirigé du pôle sud au pôle nord, et dans un champ externe elle s’oriente avec $\vec{\mu}$ parallèle à $\vec{B}$ et pointe dans la même direction.
:::

::::teorema{#energia-momento-magnetico titolo="Énergie d’un moment magnétique dans un champ uniforme"}
Une boucle rigide avec un moment magnétique $\vec{\mu}$, libre de tourner dans un champ magnétique uniforme $\vec{B}$, a l’énergie potentielle
$$
U = -\vec{\mu} \cdot \vec{B} = -\mu B \cos\theta ,
$$
avec le zéro à la position $\theta = \dfrac{\pi}{2}$. L’énergie est minimale, $-\mu B$, pour $\theta = 0$, c’est-à-dire une position d’**équilibre stable**, et elle est maximale, $\mu B$, pour $\theta = \pi$, c’est-à-dire une position d’équilibre instable. Le travail qu’un agent externe fait pour faire tourner lentement la boucle de $\theta_1$ à $\theta_2$ est $W = U(\theta_2) - U(\theta_1)$. Pour retourner la bobine avec $\mu = 0{,}50\,\mathrm{A\cdot m^2}$ de $\theta = 0$ à $\theta = \pi$ dans un champ de $0{,}30\,\mathrm{T}$, il faut travailler $W = 2\mu B = 0{,}30\,\mathrm{J}$.

::grafico{f="-cos(x)" xmin=-0.4 xmax=6.8 ymin=-1.6 ymax=1.6 nomi="θ,U" legenda="U = -\mu B \cos\theta" punti="0,-1,pieno;3.1416,1,pieno;6.2832,-1,pieno" etichette="3.0,1.25,π;5.4,-1.4,stable;3.5,1.2,instable;6.1,-0.75,2π" titolo="Énergie $U = -\mu B\cos\theta$ de la boucle, en unités de $\mu B$ : minimum à $\theta = 0$ (équilibre stable), maximum à $\theta = \pi$ (équilibre instable)"}

:::dimostrazione
Le couple des forces magnétiques est perpendiculaire au plan de $\hat{n}$ et de $\vec{B}$, donc dirigé le long de l’axe de rotation, et son composant le long de l’axe, pris positif dans la direction dans laquelle $\theta$ augmente, est $\tau_\theta = -\mu B \sin\theta$, parce que le couple tourne $\hat{n}$ vers $\vec{B}$. Dans une rotation infinitésimale $d\theta$ le couple fait le travail $\tau_\theta\,d\theta$, comme montré dans le sujet sur la dynamique du corps rigide, donc de $\theta_1$ à $\theta_2$
$$
W_{\text{Mag}} = \int_{\theta_1}^{\theta_2} (-\mu B \sin\theta)\,d\theta = \mu B \cos\theta_2 - \mu B \cos\theta_1 .
$$
Le travail dépend uniquement des angles initial et final, donc une énergie potentielle $U$ avec $W_{\text{Mag}} = U(\theta_1) - U(\theta_2)$ est associée au moment magnétique ; la fonction $U(\theta) = -\mu B\cos\theta$ satisfait cette égalité et disparaît à $\theta = \dfrac{\pi}{2}$. Nous avons $U'(\theta) = \mu B \sin\theta$, zéro pour $\theta = 0$ et $\theta = \pi$, et $U''(\theta) = \mu B\cos\theta$, positif à $0$ et négatif à $\pi$ ; par le critère de stabilité de l’équilibre, vu dans le sujet sur le travail et l’énergie en physique 1, la première position est stable et la seconde instable. Enfin, dans une rotation lente, l’énergie cinétique ne change pas, de sorte que le travail de l’agent externe est le contraire du travail magnétique, $W = -W_{\text{Mag}} = U(\theta_2) - U(\theta_1)$.
:::
::::

:::esempio{titolo="Moment magnétique orbital de l’électron"}
Dans le modèle Bohr de l’atome d’hydrogène, l’électron se déplace le long d’un cercle de rayon $r = 5{,}29 \cdot 10^{-11}\,\mathrm{m}$ avec la vitesse $v = 2{,}19 \cdot 10^6\,\mathrm{m/s}$. Le mouvement est équivalent à une boucle portant le courant $I = \dfrac{e}{T} = \dfrac{e v}{2\pi r}$, car dans chaque période la charge $e$ passe une fois par chaque point de l’orbite. L’aire de la spire vaut $\pi r^2$, d’où
$$
\mu = I\,\pi r^2 = \frac{e v r}{2} = \frac{1{,}60 \cdot 10^{-19} \cdot 2{,}19 \cdot 10^6 \cdot 5{,}29 \cdot 10^{-11}}{2}\,\mathrm{A\cdot m^2} \approx 9{,}27 \cdot 10^{-24}\,\mathrm{A\cdot m^2} .
$$
Cette valeur est la **Magnéton de Bohr**, l’unité naturelle des moments magnétiques atomiques. Puisque la charge de l’électron est négative, le courant circule dans la direction opposée au mouvement, et le moment magnétique est opposé à le moment cinétique orbitale. Les moments magnétiques atomiques sont à l’origine des propriétés magnétiques des matériaux, pour lesquels voir le sujet sur les sources du champ magnétique.
:::

:::osservazione{#motore-e-galvanometro titolo="Moteur électrique et galvanomètre"}
Dans un moteur électrique à courant continu, une bobine tourne dans un champ magnétique sous l’action du couple $\vec{\mu} \times \vec{B}$. Avec le courant toujours dans la même direction, la bobine oscille autour de la position d’équilibre stable ; un commuteur inverse le courant tous les demi-tours, lorsque $\vec{\mu}$ traverse la direction de $\vec{B}$, et de cette façon le couple maintient la même direction de rotation.

Dans la bobine mobile **galvanomètre** le champ est radial, de sorte que le plan de la bobine contient toujours la direction du champ et le couple des forces magnétiques égale $N I A B$ dans chaque position. Un ressort en spirale exerce un couple de restauration $\kappa\,\phi$, proportionnel à l’angle de rotation $\phi$ ; à l’équilibre $N I A B = \kappa\,\phi$, l’angle $\phi = \dfrac{N A B}{\kappa}\, I$ est donc proportionnel au courant.
:::
