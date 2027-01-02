---
titolo: "Équations de Maxwell et ondes électromagnétiques"
sommario: "Le courant de déplacement complète le théorème d’Ampère. Les quatre équations de Maxwell permettent de décrire les ondes qui se propagent à la vitesse de la lumière et de calculer l’énergie et la quantité de mouvement qu’elles transportent."
---

## Courant de déplacement

Sauf indication contraire, les champs étudiés dans ce chapitre sont dans le vide. On note les courants par la lettre minuscule $i$, car la lettre $I$ désigne l’intensité d’une onde.

:::richiamo{titolo="Théorème d’Ampère"}
En régime stationnaire, pour toute courbe fermée orientée $\gamma$, on a $\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{de}}$, où $i_{\text{de}}$ est le courant enlacé par $\gamma$. C’est le courant qui traverse une surface quelconque de bord $\gamma$, le sens positif étant fixé par la règle de la main droite. Voir le chapitre sur les sources du champ magnétique.
:::

:::osservazione{#incoerenza-legge-ampere titolo="Théorème d’Ampère et condensateur en charge"}
Considérons un condensateur plan que l’on charge à l’aide d’un fil parcouru par le courant $i$, ainsi qu’une courbe fermée $\gamma$ entourant le fil. Le fil traverse la surface plane $S_1$. Le courant qui la traverse est donc $i$. La surface $S_2$, qui possède le même bord, passe entre les armatures, où aucune charge ne se déplace. Le courant de conduction qui la traverse est donc nul. Le théorème d’Ampère donnerait donc deux valeurs différentes pour une même circulation $\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l}$. Sous cette forme, il n’est valable que pour les courants stationnaires.

Il existe cependant entre les armatures un champ électrique qui augmente pendant la charge du condensateur. Son flux à travers $S_2$ varie au cours du temps. Maxwell a ajouté au théorème d’Ampère un terme proportionnel au taux de variation de ce flux.

::grafico{assi=0 uguale=1 unicolore=1 linee="0,0 4,0;5,0 9,0;4,-1.6 4,1.6;5,-1.6 5,1.6" curve="2.5+0.25*cos(t),1.0*sin(t),0,6.29" segmenti="2.5,1,2.9,1.6;2.9,1.6,3.5,2.05;3.5,2.05,4.1,2.1;4.1,2.1,4.5,1.85;4.5,1.85,4.5,-1.85;4.5,-1.85,4.1,-2.1;4.1,-2.1,3.5,-2.05;3.5,-2.05,2.9,-1.6;2.9,-1.6,2.5,-1" vettori="0.6,0,1.6,0,i;6.8,0,7.8,0,i" etichette="2.0,1.2,γ;1.85,-0.65,S₁;3.3,2.35,S₂;3.35,-1.25,+q;5.15,-1.25,−q" xmin=-0.2 xmax=9.2 ymin=-2.6 ymax=2.7 titolo="Condensateur de charge : la surface plane $S_1$ est traversée par le courant $i$, tandis que la surface $S_2$ avec la même limite $\gamma$ passe entre les plaques, où seul le courant de déplacement coule"}

:::

:::definizione{#corrente-di-spostamento titolo="Courant de déplacement"}
Soit $S$ une surface orientée et soit $\Phi_E = \displaystyle\iint_S \vec{E} \cdot \hat{n}\, dA$ le flux du champ électrique à travers elle. Le **courant de déplacement** à travers $S$ est
$$
i_s = \varepsilon_0 \frac{d\Phi_E}{dt} .
$$
Il est mesuré en ampères, comme un courant de conduction, parce que le produit $\varepsilon_0 \Phi_E$ est mesuré en $\mathrm{C^2/(N\cdot m^2)} \cdot \mathrm{N\cdot m^2/C} = \mathrm{C}$. Le courant de déplacement ne correspond *pas* à un mouvement d’une charge. Par exemple, si le champ uniforme entre les plaques d’un condensateur de la zone $A = 0{,}010\,\mathrm{m^2}$ croît à la vitesse $\dfrac{dE}{dt} = 1{,}0 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$, le courant de déplacement est $i_s = \varepsilon_0 A \dfrac{dE}{dt} = 8{,}85 \cdot 10^{-12} \cdot 0{,}010 \cdot 1{,}0 \cdot 10^{12}\,\mathrm{A} \approx 0{,}089\,\mathrm{A}$.
:::

::::teorema{#corrente-spostamento-condensatore titolo="Courant de déplacement dans un condensateur plan"}
Considérer un condensateur de plaque parallèle sous vide, avec des plaques de la zone $A$, reliées à un circuit transportant le courant $i = \dfrac{dq}{dt}$, où $q$ est la charge sur la plaque positive, et négligez les effets de bord. Puis le courant de déplacement à travers une surface qui passe entre les plaques, parallèlement à elles, est égal au courant de conduction dans les fils :
$$
i_s = i .
$$
Le courant de déplacement continue donc le courant de conduction, qui s’arrête aux plaques, à travers l’espace entre elles. D’où les surfaces $S_1$ et $S_2$, qui ont la même limite $\gamma$, donnent le même courant fermé. Un condensateur chargé de $i = 2{,}0\,\mathrm{A}$ est traversé par un courant de déplacement de $2{,}0\,\mathrm{A}$, quelle que soit la zone des plaques et leur séparation.

:::dimostrazione
Effets de bords de négation, le champ entre les plaques est uniforme, perpendiculaire aux plaques, avec norme $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{q}{\varepsilon_0 A}$, tandis qu’à l’extérieur il est zéro. Le flux à travers la surface, orienté de la plaque positive vers la plaque négative, est donc
$$
\Phi_E = E A = \frac{q}{\varepsilon_0} .
$$
La différenciation du temps donne $i_s = \varepsilon_0 \dfrac{d\Phi_E}{dt} = \dfrac{dq}{dt} = i$.
:::
::::

## Théorème d’Ampère-Maxwell

:::teorema{#legge-ampere-maxwell titolo="Théorème d’Ampère-Maxwell"}
Pour chaque courbe fermée orientée $\gamma$ et chaque surface $S$ délimitée par $\gamma$, orientée par la règle de droite,
$$
\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{de}} + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt} = \mu_0 \left( i_{\text{de}} + i_s \right) ,
$$
où $i_{\text{de}}$ est le courant de conduction par $S$ et $\Phi_E$ est le flux du champ électrique par $S$. C’est un postulat, introduit par Maxwell pour rendre la loi d’Ampère compatible avec la conservation de la charge et confirmée par la découverte expérimentale des ondes électromagnétiques.

La loi stipule que le champ magnétique est généré à la fois par les courants et par les champs électriques qui varient dans le temps. A l’état stable, le flux $\Phi_E$ est constant et la loi d’Ampère est récupérée. Par exemple, si un condensateur est chargé de $i = 2{,}0\,\mathrm{A}$, la circulation de $\vec{B}$ le long d’une courbe qui entoure le fil est de $\mu_0 i \approx 2{,}5 \cdot 10^{-6}\,\mathrm{T\cdot m}$ même avec une surface qui passe entre les plaques.
:::

::::teorema{#campo-magnetico-nel-condensatore titolo="Champ magnétique entre les armatures d’un condensateur"}
Considérer un condensateur en plaque parallèle sous vide avec des plaques circulaires de rayon $R$, chargé de courant $i$, et des effets de bord de négligence. Dans la région entre les plans des plaques, les lignes de champ magnétique sont des cercles coaxiaux avec les plaques, et à la distance $r$ de l’axe, la norme du champ est

- $B = \dfrac{\mu_0\, i\, r}{2\pi R^2}$ pour $0 \le r \le R$ ;
- $B = \dfrac{\mu_0\, i}{2\pi r}$ pour $r \ge R$.

Le champ se développe linéairement avec $r$ jusqu’au bord des plaques, où il atteint la valeur maximale $\dfrac{\mu_0 i}{2\pi R}$, et à l’extérieur il coïncide avec le champ d’un fil droit portant le courant $i$. Avec $R = 5{,}0\,\mathrm{cm}$ et $i = 2{,}0\,\mathrm{A}$, le champ maximum est $\dfrac{4\pi \cdot 10^{-7} \cdot 2{,}0}{2\pi \cdot 0{,}050}\,\mathrm{T} = 8{,}0\,\mu\mathrm{T}$.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="2,0 1.879,0.684 1.532,1.286 1,1.732 0.347,1.970 -0.347,1.970 -1,1.732 -1.532,1.286 -1.879,0.684 -2,0 -1.879,-0.684 -1.532,-1.286 -1,-1.732 -0.347,-1.970 0.347,-1.970 1,-1.732 1.532,-1.286 1.879,-0.684" curve="cos(t),sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" vettori="0.45,1.0,-0.45,1.0,B;0.7,3.0,-0.7,3.0,B" segmenti="0,0,1.414,-1.414" etichette="0.75,-0.55,R;-0.12,-0.12,⊙;-1.45,0.15,⊙;1.25,0.15,⊙;-0.12,-1.45,⊙;-0.95,-1.0,⊙" xmin=-3.6 xmax=3.6 ymin=-3.4 ymax=3.6 legenda=0 titolo="Vue du haut : entre les plaques le champ $\vec{E}$ pointe hors de la page et grandit ; les lignes de champ magnétique sont des cercles coaxiaux traversés dans le sens antihoraire, à l’intérieur et à l’extérieur du bord des plaques"}

::grafico{f="min(x,1/x)+0*sqrt(x)" punti="1,1,pieno" segmenti="1,0,1,1" xmin=-0.3 xmax=4.2 ymin=-0.15 ymax=1.3 nomi="r,B" titolo="Norme du champ magnétique en fonction de la distance à l’axe, avec $r$ en unités de $R$ et $B$ en unités de $\dfrac{\mu_0 i}{2\pi R}$. La courbe est une droite jusqu’au bord des armatures, puis suit une loi en $\dfrac{1}{r}$"}

:::dimostrazione
Le champ électrique entre les plaques est uniforme et égal à $E = \dfrac{q}{\varepsilon_0 \pi R^2}$, donc $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 \pi R^2}$. Par la symétrie rotationnelle autour de l’axe, le champ magnétique est tangent aux cercles coaxiaux et a une norme constante sur chacun d’eux. Appliquer la loi Ampère-Maxwell au cercle $\gamma$ du rayon $r$, dans un plan parallèle aux plaques et couché entre elles, la surface étant égale au disque délimité par $\gamma$. Le disque n’est pas traversé par des courants de conduction, donc
$$
2\pi r\, B = \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt} .
$$
Si $r \le R$, le flux est $\Phi_E = E\,\pi r^2$, donc $2\pi r\, B = \mu_0 \varepsilon_0\, \pi r^2\, \dfrac{i}{\varepsilon_0 \pi R^2} = \mu_0\, i\, \dfrac{r^2}{R^2}$, ce qui donne la première formule. Si $r \ge R$, le champ électrique est zéro à l’extérieur des plaques, donc $\Phi_E = E\,\pi R^2 = \dfrac{q}{\varepsilon_0}$ et $2\pi r\, B = \mu_0\, i$, ce qui donne la seconde.
:::
::::

## Équations de Maxwell

:::richiamo{titolo="Flux et circulation"}
Le flux d’un champ vecteur $\vec{F}$ à travers une surface orientée $S$ avec $\hat{n}$ normal unitaire est la surface intégrale $\displaystyle\iint_S \vec{F} \cdot \hat{n}\, dA$ ; pour une surface fermée on écrit $\displaystyle\oint_S \vec{F} \cdot \hat{n}\, dA$, avec $\hat{n}$ pointant vers l’extérieur. La circulation de $\vec{F}$ le long d’une courbe fermée orientée $\gamma$ est la ligne intégrale $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l}$. Voir l’analyse mathématique 2 sujets sur les courbes et les intégrales de ligne et sur les surfaces, flux et théorèmes de Gauss et Stokes.
:::

:::teorema{#equazioni-di-maxwell titolo="Équations de Maxwell sous forme intégrale"}
En vide, en présence de charges et de courants, le champ électrique et le champ magnétique satisfont, pour chaque surface fermée $S$ et chaque courbe fermée orientée $\gamma$ qui est la limite d’une surface fixe $\Sigma$, orientée par la règle de droite, les quatre équations
$$
\begin{cases}
\displaystyle\oint_S \vec{E} \cdot \hat{n}\, dA = \frac{Q_{\text{int}}}{\varepsilon_0} \\[14pt]
\displaystyle\oint_S \vec{B} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_\gamma \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt} \\[14pt]
\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, i_{\text{de}} + \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}
\end{cases}
$$
où $Q_{\text{int}}$ est la charge contenue dans $S$, $\Phi_B$ et $\Phi_E$ sont les flux des deux champs par $\Sigma$, et $i_{\text{de}}$ est le courant de conduction par $\Sigma$. Ce sont des postulats qui rassemblent la loi de Gauss, la loi de Gauss sur le magnétisme, la loi de Faraday-Neumann-Lenz et la loi Ampère-Maxwell ; leurs conséquences sont confirmées par l’expérience tant que les effets quantiques sont négligeables.

Avec la **Force de Lorentz** $\vec{F} = q \left( \vec{E} + \vec{v} \times \vec{B} \right)$, qui décrit l’action des champs sur les charges, les équations de Maxwell contiennent tout l’électromagnétisme classique.
:::

:::osservazione{#significato-equazioni-maxwell titolo="Signification des quatre équations"}
- La loi de Gauss stipule que les charges sont les sources du champ électrique ; voir le sujet sur le flux du champ électrique et la loi de Gauss.
- La loi de Gauss sur le magnétisme stipule que le flux du champ magnétique à travers chaque surface fermée est nul, il n’y a donc pas de charges magnétiques isolées et les lignes de champ magnétique n’ont ni début ni fin.
- La loi Faraday-Neumann-Lenz stipule qu’un champ magnétique variable génère un champ électrique avec une circulation *non* nulle, donc pas conservateur ; voir le sujet sur l’induction électromagnétique.
- La loi Ampère-Maxwell stipule que le champ magnétique est généré par les courants et par des champs électriques variés.

Dans les statiques, les dérivées temporels sont zéro et les équations pour $\vec{E}$ et pour $\vec{B}$ découplent ; lorsque les champs varient, la troisième et la quatrième équations les relient entre elles.
:::

:::osservazione{#maxwell-nel-vuoto titolo="Équations de Maxwell en l’absence de charges et de courants"}
Dans une région sans charges ni courants, nous avons $Q_{\text{int}} = 0$ et $i_{\text{de}} = 0$, et les équations deviennent
$$
\begin{cases}
\displaystyle\oint_S \vec{E} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_S \vec{B} \cdot \hat{n}\, dA = 0 \\[14pt]
\displaystyle\oint_\gamma \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt} \\[14pt]
\displaystyle\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}
\end{cases}
$$
Un champ magnétique variable génère un champ électrique, et un champ électrique variable génère un champ magnétique. Les deux champs peuvent donc se soutenir, même loin des charges qui les ont produits, et se propager dans l’espace comme **ondes électromagnétiques**.
:::

## Forme locale des équations de Maxwell

:::richiamo{titolo="Théorème de la divergence et théorème de Stokes"}
Soit $\vec{F}$ un champ vectoriel de classe $C^1$. Pour une région $V$ délimitée par une surface fermée $S$ avec normale vers l’extérieur, nous avons $\displaystyle\oint_S \vec{F} \cdot \hat{n}\, dA = \iiint_V \nabla \cdot \vec{F}\, dV$, et pour une surface orientée $\Sigma$ avec limite $\gamma$ orientée par la règle de droite, nous avons $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l} = \iint_\Sigma \left( \nabla \times \vec{F} \right) \cdot \hat{n}\, dA$. Voir le sujet Analyse mathématique 2 sur les surfaces, les flux et les théorèmes de Gauss et Stokes.
:::

::::teorema{#forma-locale-maxwell titolo="Équations de Maxwell sous forme locale"}
Supposons que les champs soient de classe $C^1$ et que les charges et courants soient décrits par une densité de charge de volume continue $\rho$ et une densité de courant continue $\vec{J}$. Les équations de Maxwell sous forme intégrale sont alors équivalentes aux équations
$$
\begin{cases}
\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0} \\[10pt]
\nabla \cdot \vec{B} = 0 \\[10pt]
\nabla \times \vec{E} = -\dfrac{\partial \vec{B}}{\partial t} \\[10pt]
\nabla \times \vec{B} = \mu_0 \vec{J} + \mu_0 \varepsilon_0 \dfrac{\partial \vec{E}}{\partial t}
\end{cases}
$$
à chaque moment et à chaque moment. Le terme $\varepsilon_0 \dfrac{\partial \vec{E}}{\partial t}$ est la **densité du courant de déplacement**, qui, intégré sur une surface fixe, donne le courant de déplacement.

:::dimostrazione
Nous prouvons que la loi de Gauss implique la première équation. Soit $V$ soit n’importe quelle région avec la limite $S$. La charge est $Q_{\text{int}} = \displaystyle\iiint_V \rho\, dV$, et par la loi de Gauss de divergence théorème devient
$$
\iiint_V \left( \nabla \cdot \vec{E} - \frac{\rho}{\varepsilon_0} \right) dV = 0 .
$$
L’intégrande est continu ; s’il n’était pas zéro à un moment donné, par la propriété de la préservation des signes, l’intégrale sur une petite sphère autour de ce point serait non nul. Comme l’intégrale disparaît sur *chaque* région, nous avons $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$ partout. La deuxième équation suit de la même manière.

Pour le troisième, appliquer le théorème de Stokes à la loi Faraday-Neumann-Lenz sur une surface fixe $\Sigma$ ; puisque $\Sigma$ ne dépend pas du temps, la dérivée du flux est le flux de la dérivée, et
$$
\iint_\Sigma \left( \nabla \times \vec{E} + \frac{\partial \vec{B}}{\partial t} \right) \cdot \hat{n}\, dA = 0
$$
pour chaque $\Sigma$ ; en choisissant de petits disques perpendiculaires au vecteur intégrande, on conclut que l’intégrande est zéro. La quatrième est obtenue de la même manière, avec $i_{\text{de}} = \displaystyle\iint_\Sigma \vec{J} \cdot \hat{n}\, dA$. Les implications réciproques sont obtenues par intégration.
:::
::::

:::osservazione{#conservazione-carica-maxwell titolo="Conservation de la charge"}
Pour les champs de la classe $C^2$, la divergence d’une boucle est nulle, donc prendre la divergence des deux côtés de la quatrième équation sous forme locale donne $0 = \mu_0 \nabla \cdot \vec{J} + \mu_0 \varepsilon_0 \dfrac{\partial}{\partial t} \left( \nabla \cdot \vec{E} \right)$. Substituant $\nabla \cdot \vec{E} = \dfrac{\rho}{\varepsilon_0}$ à partir de la première équation,
$$
\nabla \cdot \vec{J} + \frac{\partial \rho}{\partial t} = 0 ,
$$
qui est l’**équation de continuité** : intégré sur une région fixe, il dit que la charge qui quitte la région par unité de temps est égale à la diminution de la charge contenue dans elle. Sans le terme de Maxwell, le même calcul donnerait $\nabla \cdot \vec{J} = 0$, une relation fausse où la charge s’accumule, comme sur les plaques d’un condensateur de charge. Le courant de déplacement rend donc les équations de Maxwell compatibles avec la conservation de la charge.
:::

## Équation d’onde et vitesse de la lumière

:::definizione{#onda-piana titolo="Onde plane"}
Une onde électromagnétique est appelée **plan** si, à chaque instant, les champs sont les mêmes à tous les points de chaque plan perpendiculaire à une direction fixe, appelée direction de propagation. Avec l’axe $x$ orienté le long de la direction de propagation nous considérons le cas
$$
\vec{E} = E(x,t)\,\hat{\jmath} , \qquad \vec{B} = B(x,t)\,\hat{k} ,
$$
dans lequel le champ électrique pointe le long de $y$ et le champ magnétique le long de $z$. À partir des équations de Maxwell dans le vide, il s’ensuit que les composants des champs le long de la direction de propagation sont constants, et dans une onde ils peuvent être réglés à zéro ; pour cette raison, les ondes électromagnétiques sont appelées **transversale**. L’onde émise par une petite source a des fronts d’onde sphériques, qui sont loin de la source sont planes à une bonne approximation.
:::

:::richiamo{titolo="Théorème de Schwarz"}
Si une fonction $f(x,t)$ a des dérivées partiels mixtes continus, alors $\dfrac{\partial^2 f}{\partial x\, \partial t} = \dfrac{\partial^2 f}{\partial t\, \partial x}$. Voir le sujet de l’analyse mathématique 2 sur le calcul différentiel dans plusieurs variables.
:::

::::teorema{#equazione-delle-onde titolo="Équation d’onde"}
Considérer une onde plane sous vide, dans une région sans charges et sans courants, avec $\vec{E} = E(x,t)\,\hat{\jmath}$ et $\vec{B} = B(x,t)\,\hat{k}$ de classe $C^2$. Alors
$$
\frac{\partial E}{\partial x} = -\frac{\partial B}{\partial t} , \qquad \frac{\partial B}{\partial x} = -\mu_0 \varepsilon_0 \frac{\partial E}{\partial t} ,
$$
et chacun des deux champs satisfait l’**équation d’onde**
$$
\frac{\partial^2 E}{\partial x^2} = \mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} , \qquad \frac{\partial^2 B}{\partial x^2} = \mu_0 \varepsilon_0 \frac{\partial^2 B}{\partial t^2} .
$$
Les deux premières relations relient la variation de l’espace de chaque champ à la variation du temps de l’autre, et sont utilisées pour trouver $B$ lorsque $E$ est connu. La constante $\mu_0 \varepsilon_0$ est mesurée en $\mathrm{s^2/m^2}$, c’est donc la réciproque du carré d’une vitesse.

::grafico{assi=0 uguale=1 unicolore=1 linee="2,0 4.4,0 4.4,3 2,3 2,0" vettori="2,0.7,2,2.1,E(x);4.4,0.5,4.4,2.7,E(x+dx);3.6,3.35,3.0,3.35" etichette="3.0,1.4,⊙ B;3.0,-0.45,dx;1.15,1.4,h" riferimento="-0.6,-0.4,0,1.1,x,y" xmin=-1 xmax=6.6 ymin=-1 ymax=3.9 titolo="Rectangle avec côtés $dx$ et $h$ dans le plan $xy$, traversé dans le sens antihoraire : la circulation de $\vec{E}$ est $\left[ E(x+dx) - E(x) \right] h$, et le champ $\vec{B}$, perpendiculaire à la page, traverse sa surface"}

:::dimostrazione
Appliquer la loi Faraday-Neumann-Lenz au rectangle dans le plan $xy$ avec des côtés parallèles aux axes, de longueurs $dx$ et $h$, avec son côté gauche à l’abscisse $x$, traversé dans le sens antihoraire, comme vu du côté positif de l’axe $z$, de sorte que la normale soit $\hat{k}$. Sur les côtés parallèles à l’axe $x$, le champ électrique, dirigé le long de $y$, est perpendiculaire au chemin et ne contribue pas à la circulation. Sur le côté à abscisse $x + dx$, traversé vers le haut, la contribution est $E(x+dx,t)\,h$ ; sur le côté à abscisse $x$, traversé vers le bas, il est $-E(x,t)\,h$. Au premier ordre de $dx$, $E(x+dx,t) - E(x,t) = \dfrac{\partial E}{\partial x}\, dx$, et le flux du champ magnétique à travers le rectangle est $B\, h\, dx$ ;
$$
\frac{\partial E}{\partial x}\, h\, dx = -\frac{\partial B}{\partial t}\, h\, dx
\quad\Longrightarrow\quad
\frac{\partial E}{\partial x} = -\frac{\partial B}{\partial t} .
$$
Ensuite, appliquez la loi Ampère-Maxwell, sans courant de conduction, au rectangle dans le plan $xz$ avec les côtés $dx$ et $h$, orienté avec la normale $\hat{\jmath}$. Avec cette orientation, le côté à abscisse $x$ est traversé dans la direction positive de l’axe $z$ et le côté à abscisse $x + dx$ dans la direction négative, de sorte que la circulation de $\vec{B}$ est $\left[ B(x,t) - B(x+dx,t) \right] h = -\dfrac{\partial B}{\partial x}\, h\, dx$, tandis que le flux du champ électrique est $E\, h\, dx$. Donc
$$
-\frac{\partial B}{\partial x}\, h\, dx = \mu_0 \varepsilon_0 \frac{\partial E}{\partial t}\, h\, dx
\quad\Longrightarrow\quad
\frac{\partial B}{\partial x} = -\mu_0 \varepsilon_0 \frac{\partial E}{\partial t} .
$$
La différenciation de la première relation par rapport à $x$ et la seconde par rapport à $t$, et l’échange de l’ordre de dérivation par **Théorème de Schwarz**, nous obtenons
$$
\begin{aligned}
\frac{\partial^2 E}{\partial x^2} &= -\frac{\partial^2 B}{\partial x\, \partial t} \\[6pt]
&= -\frac{\partial}{\partial t} \left( \frac{\partial B}{\partial x} \right) \\[6pt]
&= \mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} .
\end{aligned}
$$
L’équation pour $B$ est obtenue de la même manière, en différenciant la première relation par rapport à $t$ et la seconde par rapport à $x$.
:::
::::

::::teorema{#soluzioni-equazione-onde titolo="Ondes progressives"}
Soient $v = \dfrac{1}{\sqrt{\mu_0 \varepsilon_0}}$ et $f$ une fonction d’une variable de classe $C^2$. Alors
$$
E(x,t) = f(x - vt)
$$
est une solution de l’équation d’onde, et la même chose pour $E(x,t) = g(x + vt)$ avec $g$ de la classe $C^2$. A l’instant $t$ le graphique de $f(x - vt)$ est le graphique de $f$ translaté par $vt$ dans la direction positive de l’axe $x$, de sorte que le profil du champ se déplace sans changer de forme avec la vitesse $v$ ; la fonction $g(x + vt)$ décrit un profil qui se déplace dans la direction négative. On prouve également que chaque solution de l’équation d’onde est la somme $f(x - vt) + g(x + vt)$ d’une onde qui se déplace vers l’augmentation de $x$ et une vers la diminution de $x$ (formule de d’Alembert).

::grafico{f="exp(-(x-2)^2);exp(-(x-6.5)^2)" vettori="2,1.18,6.5,1.18,v t₁" xmin=-0.5 xmax=9.5 ymin=-0.3 ymax=1.5 nomi="x,E" legenda="t = 0;t = t_1" titolo="Une impulsion $E(x,t) = f(x - vt)$ aux instants $0$ et $t_1$ : le profil est le même, translaté par la distance $v t_1$ dans la direction de propagation"}

:::dimostrazione
En posant $s = x - vt$, par la chaîne de règles $\dfrac{\partial E}{\partial x} = f'(s)$ et $\dfrac{\partial E}{\partial t} = -v\, f'(s)$ ; la différenciation donne à nouveau $\dfrac{\partial^2 E}{\partial x^2} = f''(s)$ et $\dfrac{\partial^2 E}{\partial t^2} = v^2 f''(s)$. Comme $\mu_0 \varepsilon_0 v^2 = 1$,
$$
\mu_0 \varepsilon_0 \frac{\partial^2 E}{\partial t^2} = \mu_0 \varepsilon_0\, v^2 f''(s) = f''(s) = \frac{\partial^2 E}{\partial x^2} .
$$
Pour $g(x + vt)$, le calcul est le même, avec $v$ à la place de $-v$ dans la dérivée temporel.
:::
::::

:::teorema{#velocita-della-luce titolo="Vitesse des ondes électromagnétiques"}
Les ondes électromagnétiques se propagent sous vide avec vitesse
$$
c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = \frac{1}{\sqrt{4\pi \cdot 10^{-7} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{m/s} \approx 3{,}00 \cdot 10^{8}\,\mathrm{m/s} .
$$
Le résultat est le fruit du théorème sur les ondes mobiles, et la valeur coïncide avec la vitesse mesurée de la lumière ; de cette coïncidence Maxwell a conclu que la lumière est une onde électromagnétique. La vitesse ne dépend ni de la fréquence ni de l’amplitude de l’onde. La lumière du Soleil, qui est $1{,}50 \cdot 10^{11}\,\mathrm{m}$ de la Terre, arrive après $\dfrac{1{,}50 \cdot 10^{11}}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 500\,\mathrm{s}$, c’est-à-dire environ $8{,}3$ minutes.
:::

:::osservazione{#sorgenti-onde titolo="Production des ondes électromagnétiques"}
Les ondes électromagnétiques sont produites par des charges **accéléré**. Dans une antenne, les charges oscillent le long d’un conducteur avec la fréquence $f$ du courant alternatif qui s’y déverse, et l’antenne émet une onde de la même fréquence. Le courant de l’antenne est produit par un circuit oscillant, pour lequel on voit le sujet des oscillations électriques et des circuits à courant alternatif.
:::

## Ondes planes harmoniques

:::definizione{#onda-armonica titolo="Onde harmonique"}
Une onde plane se déplaçant dans la direction positive de l’axe $x$ est appelée **harmonique** si le champ électrique a la forme
$$
E(x,t) = E_0 \sin(kx - \omega t) ,
$$
où $E_0 > 0$ est l’amplitude, $k > 0$ le nombre d’ondes et $\omega > 0$ la pulsation. À un point fixe, le champ oscille avec la période $T = \dfrac{2\pi}{\omega}$ et la fréquence $f = \dfrac{1}{T}$ ; à un instant fixe, le champ est périodique dans l’espace avec la période $\lambda = \dfrac{2\pi}{k}$, appelée la **longueur d’onde**. Comme $E_0 \sin(kx - \omega t) = E_0 \sin\left( k \left( x - \dfrac{\omega}{k}\, t \right) \right)$, l’onde est une onde de voyage avec la vitesse $\dfrac{\omega}{k}$, qui dans le vide est égale à $c$ ; donc
$$
c = \frac{\omega}{k} = \lambda f ,
$$
c’est-à-dire, en une période, une crête de l’onde avance par une longueur d’onde. Le champ $E_0 \sin(kx + \omega t)$ décrit une onde harmonique qui circule dans la direction négative de l’axe $x$. Par exemple, une onde radio de fréquence $f = 100\,\mathrm{MHz}$ a $\lambda = \dfrac{3{,}00 \cdot 10^{8}}{1{,}00 \cdot 10^{8}}\,\mathrm{m} = 3{,}00\,\mathrm{m}$, $\omega = 2\pi f \approx 6{,}28 \cdot 10^{8}\,\mathrm{rad/s}$ et $k = \dfrac{2\pi}{\lambda} \approx 2{,}09\,\mathrm{rad/m}$.

::grafico{f="sin(pi*x/2)" segmenti="1,1.25,5,1.25;1,0,1,1;5,0,5,1" punti="1,1,pieno;5,1,pieno" etichette="2.85,1.38,λ;6.3,-1.25,E₀ sin(kx)" xmin=-0.5 xmax=9.2 ymin=-1.5 ymax=1.6 nomi="x,E" titolo="Champ électrique d’une onde harmonique à l’instant $t = 0$, en unités de $E_0$ : deux crêtes consécutives sont à une longueur d’onde $\lambda$ à l’écart"}

:::

::::teorema{#relazione-e-cb titolo="Relation entre le champ électrique et le champ magnétique"}
Dans une onde plane progressive qui se propage dans le vide dans le sens positif de l’axe $x$ et dont le champ électrique vaut $\vec{E} = E(x,t)\,\hat{\jmath}$, le champ magnétique est $\vec{B} = B(x,t)\,\hat{k}$ avec
$$
B(x,t) = \frac{E(x,t)}{c} .
$$
A chaque point et chaque instant, les normes satisfont donc $E = cB$. Les deux champs oscillent en phase, sont perpendiculaires les uns aux autres et à la direction de propagation, et le produit vectoriel $\vec{E} \times \vec{B}$ pointe dans la direction de propagation de l’onde. Pour une onde qui voyage dans la direction négative de l’axe $x$, au lieu de $B = -\dfrac{E}{c}$, et $\vec{E} \times \vec{B}$ le long de $-\hat{\imath}$. La relation donne le champ magnétique d’une onde lorsque le champ électrique est connu ; par exemple, $E_0 = 300\,\mathrm{V/m}$ correspond à $B_0 = \dfrac{300}{3{,}00 \cdot 10^{8}}\,\mathrm{T} = 1{,}00\,\mu\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="0,0 10.2,0;0,0 0,2.3;0,0 -1.2,-1.2" curve="t,1.6*sin(t),0,9.42;t-0.75*sin(t),-0.75*sin(t),0,9.42" vettori="7.854,0,7.854,1.6,E;8.9,-1.4,10.3,-1.4,c;7.854,0,7.104,-0.75,B" etichette="10.35,-0.1,x;0.12,2.4,y;-1.55,-1.45,z" xmin=-1.8 xmax=10.8 ymin=-2 ymax=2.6 legenda=0 titolo="Onde plan harmonique circulant le long de l’axe $x$ : le champ électrique oscille le long de $y$, le champ magnétique le long de $z$, en phase, et les points $\vec{E} \times \vec{B}$ dans la direction de la propagation"}

:::dimostrazione
Soit $E(x,t) = f(x - ct)$ et recherchez le champ magnétique dans la forme $B(x,t) = g(x - ct)$ d’une onde qui voyage dans la même direction. La première relation de l’équation d’onde, $\dfrac{\partial E}{\partial x} = -\dfrac{\partial B}{\partial t}$, devient
$$
f'(x - ct) = c\, g'(x - ct) ,
$$
$g = \dfrac{f}{c}$ jusqu’à une constante additive. La constante représente un champ magnétique statique uniforme superposé sur l’onde, qui ne fait pas partie de l’onde et est réglé à zéro ; donc $B = \dfrac{E}{c}$. Enfin $\vec{E} \times \vec{B} = E B \left( \hat{\jmath} \times \hat{k} \right) = \dfrac{E^2}{c}\,\hat{\imath}$, qui pointe le long de $\hat{\imath}$ à chaque point où $E \neq 0$. Pour la onde qui voyage dans la direction négative, avec $E = f(x + ct)$ et $B = g(x + ct)$, la même relation donne $f' = -c\, g'$, c’est-à-dire $B = -\dfrac{E}{c}$.
:::
::::

:::osservazione{#sovrapposizione-onde titolo="Superposition des ondes"}
L’équation d’onde est linéaire, donc la somme de deux solutions est une solution. Deux ondes qui se rencontrent sont superposées, et le champ résultant est la somme vectorielle des champs. L’interférence et la diffraction sont basées sur la superposition ; pour celles-ci, voir le sujet sur l’optique géométrique et l’optique des ondes. Par exemple, la somme de deux ondes harmoniques avec la même amplitude voyageant dans des directions opposées est
$$
E_0 \sin(kx - \omega t) + E_0 \sin(kx + \omega t) = 2 E_0 \sin(kx) \cos(\omega t) ,
$$
une **onde stationnaire**, dans lequel le champ électrique est nul à chaque instant aux points avec $\sin(kx) = 0$, qui sont séparés par $\dfrac{\lambda}{2}$.
:::

## Énergie et vecteur de Poynting

:::richiamo{titolo="Densité d’énergie des champs électrique et magnétique"}
Dans le vide, le champ électrique a une densité d’énergie $u_E = \dfrac{1}{2} \varepsilon_0 E^2$ et le champ magnétique a une densité d’énergie $u_B = \dfrac{B^2}{2\mu_0}$. Voir les sujets sur les conducteurs, condensateurs et diélectriques et sur l’induction électromagnétique.
:::

::::teorema{#densita-energia-onda titolo="Densité d’énergie d’une onde"}
Dans une onde plane progressive dans le vide, les densités d’énergie électrique et magnétique sont égales en tout point et à tout instant. La densité d’énergie totale vaut donc
$$
u = u_E + u_B = \varepsilon_0 E^2 = \frac{B^2}{\mu_0} .
$$
Pour une onde harmonique, la densité $u = \varepsilon_0 E_0^2 \sin^2(kx - \omega t)$ oscille entre $0$ et $\varepsilon_0 E_0^2$, et sa moyenne temporelle est de $\langle u \rangle = \dfrac{1}{2} \varepsilon_0 E_0^2$, car la valeur moyenne de $\sin^2$ sur une période est de $\dfrac{1}{2}$. Avec $E_0 = 100\,\mathrm{V/m}$, nous avons $\langle u \rangle = \dfrac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot 100^2\,\mathrm{J/m^3} \approx 4{,}4 \cdot 10^{-8}\,\mathrm{J/m^3}$.

:::dimostrazione
La relation entre les champs donne $B = \dfrac{E}{c}$, et la vitesse des ondes électromagnétiques donne $c^2 = \dfrac{1}{\mu_0 \varepsilon_0}$, donc
$$
u_B = \frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0 c^2} = \frac{\mu_0 \varepsilon_0 E^2}{2\mu_0} = \frac{1}{2} \varepsilon_0 E^2 = u_E .
$$
Ajout donne $u = \varepsilon_0 E^2$, et remplacement de $E = cB$ donne $u = \varepsilon_0 c^2 B^2 = \dfrac{B^2}{\mu_0}$.
:::
::::

:::definizione{#vettore-di-poynting titolo="Vecteur de Poynting"}
Le **Vecteur de Poynting** est
$$
\vec{S} = \frac{1}{\mu_0}\, \vec{E} \times \vec{B} ,
$$
et il est mesuré en $\mathrm{W/m^2}$, parce que $\dfrac{\mathrm{V/m} \cdot \mathrm{T}}{\mathrm{T \cdot m/A}} = \mathrm{V \cdot A/m^2}$. Dans une onde plane progressive, $\vec{S}$ pointe dans le sens de propagation. Comme $\vec{E}$ et $\vec{B}$ sont perpendiculaires et que $B = \dfrac{E}{c}$, sa norme vaut
$$
S = \frac{EB}{\mu_0} = \frac{E^2}{\mu_0 c} .
$$
La norme de $\vec{S}$ est la puissance par une surface de l’unité perpendiculaire à la direction de propagation, comme l’indique le théorème sur le flux d’énergie d’une onde plane. À un moment où $E = 300\,\mathrm{V/m}$ et $B = 1{,}00\,\mu\mathrm{T}$ nous avons $S = \dfrac{300 \cdot 1{,}00 \cdot 10^{-6}}{4\pi \cdot 10^{-7}}\,\mathrm{W/m^2} \approx 239\,\mathrm{W/m^2}$.
:::

::::teorema{#poynting-e-densita titolo="Flux d’énergie d’une onde plane"}
Pour une onde plane progressive dans le vide, l’énergie qui traverse en un temps $dt$ une surface d’aire $A$ perpendiculaire à la direction de propagation est $dU = S A\, dt$, avec
$$
S = u\, c .
$$
L’énergie du champ se déplace donc avec l’onde à la vitesse $c$, et la norme du vecteur Poynting est la puissance par unité de surface portée par l’onde.

::grafico{assi=0 uguale=1 linee="2,0 5,0;2,2 5,2" curve="5+0.35*cos(t),1+sin(t),0,6.29;2+0.35*cos(t),1+sin(t),0,6.29" vettori="5.4,1,7.2,1,S" segmenti="2,-0.45,5,-0.45" etichette="3.15,-0.85,c dt;4.95,0.85,A" xmin=0.8 xmax=7.8 ymin=-1.2 ymax=2.6 legenda=0 titolo="Dans le temps $dt$ la surface $A$ est traversée par l’énergie contenue dans le cylindre avec la base $A$ et la hauteur $c\,dt$, c’est-à-dire $u A c\,dt$"}

:::dimostrazione
L’onde avance par la distance $c\, dt$ dans le temps $dt$, de sorte que l’énergie qui traverse la surface est l’énergie contenue dans le cylindre avec la base $A$ et la hauteur $c\, dt$ qui la précède. Si $dt$ est suffisamment petit pour que la densité d’énergie dans le cylindre puisse être considérée comme constante, $dU = u A c\, dt$. La densité énergétique d’une onde donne $u c = \varepsilon_0 c E^2$, et depuis $\varepsilon_0 c = \dfrac{\varepsilon_0 \mu_0 c^2}{\mu_0 c} = \dfrac{1}{\mu_0 c}$ nous obtenons
$$
u\, c = \frac{E^2}{\mu_0 c} = \frac{E B}{\mu_0} = S .
$$
:::
::::

:::definizione{#intensita titolo="Intensité d’une onde"}
L’**intensité** $I$ d’une onde est la moyenne temporelle de l’amplitude du vecteur Poynting, c’est-à-dire la puissance moyenne par unité de surface portée par l’onde, et il est mesuré en $\mathrm{W/m^2}$. Pour une onde harmonique d’amplitude $E_0$, puisque la valeur moyenne de $\sin^2$ sur une période est $\dfrac{1}{2}$,
$$
I = \langle S \rangle = \frac{E_0^2}{2\mu_0 c} = \frac{1}{2}\, c\, \varepsilon_0 E_0^2 = \frac{E_0 B_0}{2\mu_0} = c \langle u \rangle .
$$
L’intensité est proportionnelle au carré de l’amplitude, donc doubler l’amplitude du champ électrique quadruple l’intensité. Lorsque l’intensité est connue, $E_0 = \sqrt{\dfrac{2I}{c\, \varepsilon_0}}$. Le rayonnement solaire, en dehors de l’atmosphère terrestre, a une intensité $I \approx 1{,}36\,\mathrm{kW/m^2}$ ; une onde harmonique de même intensité a $E_0 = \sqrt{\dfrac{2 \cdot 1360}{3{,}00 \cdot 10^{8} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{V/m} \approx 1{,}0 \cdot 10^{3}\,\mathrm{V/m}$ et $B_0 = \dfrac{E_0}{c} \approx 3{,}4\,\mu\mathrm{T}$.
:::

:::teorema{#sorgente-isotropa titolo="Intensité d’une source isotrope"}
Une source ponctuelle qui émet la puissance moyenne $P$ uniformément dans toutes les directions, appelée source **isotrope**, dans un milieu qui n’absorbe pas l’énergie produit à distance $r$ l’intensité
$$
I(r) = \frac{P}{4\pi r^2} .
$$
La formule découle de la conservation de l’énergie. La puissance moyenne $P$ traverse chaque sphère centrée à la source et est répartie uniformément sur la zone $4\pi r^2$. L’intensité diminue comme le carré inverse de la distance et l’amplitude du champ, proportionnelle à $\sqrt{I}$, comme l’inverse de la distance. Une lampe qui émet la puissance lumineuse $P = 10\,\mathrm{W}$ produit à $r = 2{,}0\,\mathrm{m}$ l’intensité $I = \dfrac{10}{4\pi \cdot 2{,}0^2}\,\mathrm{W/m^2} \approx 0{,}20\,\mathrm{W/m^2}$.
:::

## Quantité de mouvement et pression de radiation

:::teorema{#quantita-di-moto-radiazione titolo="Quantité de mouvement d’une onde électromagnétique"}
Une onde électromagnétique qui transporte l’énergie $U$ dans le vide transporte également une quantité de mouvement de norme
$$
p = \frac{U}{c} ,
$$
direction de propagation. Ceci fait suite aux équations de Maxwell et à la force de Lorentz, ici sans preuve, et est confirmé par des mesures de la force exercée par la lumière. Le facteur $\dfrac{1}{c}$ est très petit ; par exemple, une impulsion laser de $1{,}0\,\mathrm{J}$ porte $p = \dfrac{1{,}0}{3{,}00 \cdot 10^{8}}\,\mathrm{kg \cdot m/s} \approx 3{,}3 \cdot 10^{-9}\,\mathrm{kg \cdot m/s}$.
:::

:::richiamo{titolo="Théorème de l’impulsion"}
Si dans l’intervalle de temps $\Delta t$ la quantité de mouvement d’un corps change de $\Delta\vec{p}$, la force moyenne agissant sur le corps est $\vec{F}_m = \dfrac{\Delta \vec{p}}{\Delta t}$. Voir le sujet sur les systèmes de particules, la quantité de mouvement et les collisions.
:::

::::teorema{#pressione-di-radiazione titolo="Pression de radiation"}
Considérer une onde plane d’intensité $I$ incident perpendiculairement sur une surface plane de la zone $A$. La force moyenne exercée par l’onde sur la surface est perpendiculaire à la surface et les points dans la direction de propagation de l’onde, et la **pression de rayonnement** $p_{\text{rad}} = \dfrac{F}{A}$ est

- $p_{\text{rad}} = \dfrac{I}{c}$ si la surface absorbe tous les rayonnements ;
- $p_{\text{rad}} = \dfrac{2I}{c}$ si la surface reflète tous les rayonnements.

Avec $I = 1{,}36\,\mathrm{kW/m^2}$ et une surface absorbante, nous avons $p_{\text{rad}} = \dfrac{1360}{3{,}00 \cdot 10^{8}}\,\mathrm{Pa} \approx 4{,}5 \cdot 10^{-6}\,\mathrm{Pa}$, de l’ordre de $10^{-11}$ fois la pression atmosphérique. La pression de rayonnement ne concerne donc que les corps très légers à grande surface, comme les voiles solaires, et les très petites poussières.

:::dimostrazione
Dans le temps que $\Delta t$ l’énergie $U = I A\, \Delta t$ atteint la surface, et par le théorème sur la quantité de mouvement d’une onde électromagnétique, il porte la quantité de mouvement $\dfrac{U}{c} = \dfrac{I A\, \Delta t}{c}$, perpendiculaire à la surface. Si la surface absorbe le rayonnement, cette quantité de mouvement lui est transférée. Si elle le reflète, la onde réfléchie a un élan opposé à celui de l’onde incidente ; ainsi, la quantité de mouvement du rayonnement change de $\dfrac{2U}{c}$ en valeur absolue, et la surface reçoit un élan égal et opposé. D’après le **théorème de l’impulsion**, la force moyenne est égale à la quantité de mouvement reçue divisée par $\Delta t$, d’où
$$
F = \frac{I A}{c} \quad \text{(absorption)} , \qquad F = \frac{2 I A}{c} \quad \text{(reflets)} ,
$$
et la division par $A$ donne les deux pressions.
:::
::::

## Spectre électromagnétique

:::definizione{#spettro-elettromagnetico titolo="Spectre électromagnétique"}
Les ondes électromagnétiques ont toutes la même nature et dans le vide la même vitesse $c$, et elles se distinguent par leur fréquence ou, de façon équivalente, par leur longueur d’onde $\lambda = \dfrac{c}{f}$. L’ensemble de toutes les fréquences possibles est appelé le **spectre électromagnétique**, et il est divisé en bandes qui prennent différents noms selon la façon dont les ondes sont produites et détectées. Les limites entre les bandes sont conventionnelles et approximatives :

- les ondes radio, dont le $\lambda$ est supérieur à environ $1\,\mathrm{m}$, utilisées pour la radiodiffusion et la télévision ;
- les micro-ondes, avec $\lambda$ d’environ $1\,\mathrm{mm}$ à $1\,\mathrm{m}$, utilisés dans les appareils de radar, de téléphonie mobile et de fours à micro-ondes ;
- infrarouge, avec $\lambda$ d’environ $700\,\mathrm{nm}$ à $1\,\mathrm{mm}$, émis abondamment par les corps chauds ;
- lumière visible, avec $\lambda$ d’environ $400\,\mathrm{nm}$ (violet) à $700\,\mathrm{nm}$ (rouge) ;
- ultraviolet, avec $\lambda$ d’environ $10\,\mathrm{nm}$ à $400\,\mathrm{nm}$ ;
- les rayons X, avec $\lambda$ d’environ $0{,}01\,\mathrm{nm}$ à $10\,\mathrm{nm}$ ;
- rayons gamma, avec $\lambda$ inférieur à environ $0{,}01\,\mathrm{nm}$, émis dans les processus nucléaires.

La lumière jaune avec $\lambda = 580\,\mathrm{nm}$ a la fréquence $f = \dfrac{3{,}00 \cdot 10^{8}}{5{,}80 \cdot 10^{-7}}\,\mathrm{Hz} \approx 5{,}17 \cdot 10^{14}\,\mathrm{Hz}$.

::grafico{assi=0 poligoni="-13,0 3,0 3,0.8 -13,0.8;-6.4,0 -6.15,0 -6.15,0.8 -6.4,0.8" segmenti="-11,0,-11,0.8;-8,0,-8,0.8;-6.4,0,-6.4,0.8;-6.15,0,-6.15,0.8;-3,0,-3,0.8;0,0,0,0.8" linee="-12,0 -12,-0.18;-9,0 -9,-0.18;-6,0 -6,-0.18;-3,0 -3,-0.18;0,0 0,-0.18;3,0 3,-0.18" vettori="-6.27,2.0,-6.27,0.95" etichette="-12.3,0.3,γ;-9.75,0.3,X;-7.55,0.3,UV;-4.9,0.3,IR;-2.85,0.3,Micro-ondes;0.9,0.3,radio;-7.0,2.25,visible;-12.6,-0.6,1 pm;-9.6,-0.6,1 nm;-6.6,-0.6,1 μm;-3.7,-0.6,1 mm;-0.45,-0.6,1 m;2.4,-0.6,1 km" xmin=-13.5 xmax=3.5 ymin=-1.1 ymax=2.7 uguale=1 titolo="Spectre électromagnétique sur une échelle logarithmique de la longueur d’onde $\lambda$, qui diminue à gauche alors que la fréquence $f = \dfrac{c}{\lambda}$ augmente ; la lumière visible occupe la bande étroite entre $400\,\mathrm{nm}$ et $700\,\mathrm{nm}$"}

:::

:::osservazione{#onde-nei-mezzi titolo="Ondes électromagnétiques dans les milieux matériels"}
Dans un milieu isolant homogène avec la permittivité relative $\varepsilon_r$ et la perméabilité magnétique relative $\mu_r$, loin des charges libres, les équations de Maxwell ont la même forme avec $\varepsilon_0 \varepsilon_r$ et $\mu_0 \mu_r$ à la place de $\varepsilon_0$ et $\mu_0$, et l’onde se propage avec vitesse
$$
v = \frac{1}{\sqrt{\mu_0 \mu_r\, \varepsilon_0 \varepsilon_r}} = \frac{c}{\sqrt{\mu_r\, \varepsilon_r}} .
$$
Le rapport $n = \dfrac{c}{v}$ est l’**indice de réfraction** du médium, pour lequel voir le sujet sur les optiques géométriques et ondulatoires. Dans les médias transparents $\mu_r \approx 1$, et $\varepsilon_r$ dépend de la fréquence de l’onde.
:::
