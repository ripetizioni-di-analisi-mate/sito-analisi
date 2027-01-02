---
titolo: "Équations de Maxwell et ondes électromagnétiques"
sommario: "Étudier les quatre équations de Maxwell, le lien entre les variations des champs électrique et magnétique et leur orientation dans une onde électromagnétique. Déterminer l’énergie et la quantité de mouvement transportées par l’onde, calculer son intensité et décrire sa polarisation et sa place dans le spectre électromagnétique."
---

## Champ électrique induit

:::richiamo{titolo="Flux et circulation"}
Diviser une surface en petits éléments d’aire $\Delta S$ et associer à chacun un vecteur $\Delta\vec{S}$ perpendiculaire à cet élément et de norme $\Delta S$. Le **flux** d’un champ $\vec{B}$ à travers la surface est la somme $\Phi(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{S}$. Diviser ensuite un contour fermé orienté en petits segments $\Delta\vec{\ell}$ dirigés dans le sens du parcours. La **circulation** de $\vec{B}$ le long de ce contour est la somme $\Gamma(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{\ell}$. Les mêmes définitions s’appliquent au champ électrique $\vec{E}$. Deux cas se produisent fréquemment.

- Si le champ est uniforme et perpendiculaire à une surface plane d’aire $S$, le flux vaut $B S$.
- Si le champ est tangent à un cercle de rayon $r$ et a la même norme à chaque point du cercle, la circulation est $2\pi r\,B$.
:::

:::richiamo{titolo="Loi de Faraday sur l’induction et loi de Lenz"}
Lorsque le flux magnétique lié à un circuit varie avec le temps, un f.é.m. $\mathcal{E} = -\dfrac{d\Phi(\vec{B})}{dt}$ induit se développe dans le circuit. Le courant induit coule dans la direction qui fait le champ magnétique qu’il produit s’opposer au changement de flux. Voir le chapitre sur l’induction électromagnétique.
:::

:::definizione{#campo-elettrico-indotto titolo="Champ électrique induit"}
Dans une boucle stationnaire placée dans un champ magnétique variable dans le temps, les électrons du fil commencent à se déplacer. La partie magnétique de la force de Lorentz, $q\,\vec{v} \times \vec{B}$, disparaît pour des charges initialement au repos, de sorte que la force qui les met en mouvement est électrique. Le champ électrique qui produit cette force est appelé un **champ électrique induit**. Il existe dans toute la région où le flux magnétique change, même s’il n’y a pas de conducteurs. La boucle ne fait que révéler sa présence par un courant.

Le travail que le champ induit effectue sur une charge unitaire en un seul voyage complet autour de la boucle est l’f.é.m. induit, donc $\mathcal{E} = \Gamma(\vec{E})$ le long du fil.
:::

:::teorema{#circuitazione-campo-elettrico titolo="Loi de Faraday sur le champ électrique"}
Pour tout chemin fermé orienté stationnaire $\gamma$,
$$
\Gamma(\vec{E}) = -\frac{d\Phi(\vec{B})}{dt} ,
$$
où $\Phi(\vec{B})$ est le flux magnétique à travers une surface délimitée par $\gamma$. La direction de $\Delta\vec{S}$ suit la règle de droite appliquée à la direction de la traversée de $\gamma$. C’est une loi expérimentale que Maxwell a étendue d’une boucle de conduite à un chemin arbitraire fermé.

La loi peut être utilisée pour calculer le champ électrique induit lorsqu’il y a une symétrie suffisante. Si un champ magnétique uniforme perpendiculaire à un disque de rayon $r = 10\,\mathrm{cm}$ augmente à une vitesse $0.20\,\mathrm{T/s}$, l’amplitude de la circulation du champ induit autour du cercle est
$$
|\Gamma(\vec{E})| = \pi r^2 \cdot 0.20\,\mathrm{T/s} = \pi \cdot (0.10\,\mathrm{m})^2 \cdot 0.20\,\mathrm{T/s} \approx 6.3 \cdot 10^{-3}\,\mathrm{V} .
$$
:::

:::attenzione{#campo-indotto-non-conservativo}
Le champ électrostatique produit par les charges fixes a une circulation nulle autour de chaque voie fermée. Il est donc conservateur et peut être décrit par un potentiel électrique. Le champ électrique induit, cependant, a une circulation *non* nulle. Il n’est pas conservateur, et aucun potentiel scalaire seul le décrit. Avec $r = 10\,\mathrm{cm}$ et $0.20\,\mathrm{T/s}$, le champ induit fonctionne $e\,|\Gamma(\vec{E})| = 1.60 \cdot 10^{-19}\,\mathrm{C} \cdot 6.3 \cdot 10^{-3}\,\mathrm{V} \approx 1.0 \cdot 10^{-21}\,\mathrm{J}$ sur un électron, car il se déplace une fois autour du cercle. Le champ effectue le même travail sur chaque voyage ultérieur, même si l’électron revient à son point de départ.
:::

:::esempio{#campo-indotto-solenoide titolo="Champ électrique induit par un solénoïde"}
Un très long solénoïde droit a un rayon $a$. À l’intérieur, le champ magnétique est uniforme, parallèle à l’axe, et change à une vitesse $\dfrac{dB}{dt}$. Dehors, le champ magnétique est zéro. Par la symétrie du solénoïde, les lignes de champ induites sont centrées sur son axe, et $\vec{E}$ est tangent à chaque cercle et a une norme constante le long de celui-ci. Appliquer la loi de Faraday à un cercle de rayon $r$.

- Si $r \leq a$, le flux est $\pi r^2 B$, donc $2\pi r\,E = \pi r^2 \left| \dfrac{dB}{dt} \right|$ et $E = \dfrac{r}{2} \left| \dfrac{dB}{dt} \right|$.
- Si $r \geq a$, le flux est $\pi a^2 B$ parce que $B = 0$ est à l’extérieur du solénoïde, donc $E = \dfrac{a^2}{2r} \left| \dfrac{dB}{dt} \right|$.

Avec $a = 3.0\,\mathrm{cm}$ et $\left| \dfrac{dB}{dt} \right| = 0.40\,\mathrm{T/s}$, le champ à une distance $r = 2.0\,\mathrm{cm}$ de l’axe est $E = 0.010\,\mathrm{m} \cdot 0.40\,\mathrm{T/s} = 4.0 \cdot 10^{-3}\,\mathrm{V/m}$, et à une distance $r = 6.0\,\mathrm{cm}$ il est $E = \dfrac{(0.030\,\mathrm{m})^2}{0.12\,\mathrm{m}} \cdot 0.40\,\mathrm{T/s} = 3.0 \cdot 10^{-3}\,\mathrm{V/m}$. Le champ induit est non nul même en dehors du solénoïde, où le champ magnétique disparaît. Si $\vec{B}$ pointe hors de la page et augmente, la loi de Lenz donne une direction dans le sens horaire pour les lignes de champ de $\vec{E}$.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="1.500,0.000 1.449,0.388 1.299,0.750 1.061,1.061 0.750,1.299 0.388,1.449 0.000,1.500 -0.388,1.449 -0.750,1.299 -1.061,1.061 -1.299,0.750 -1.449,0.388 -1.500,0.000 -1.449,-0.388 -1.299,-0.750 -1.061,-1.061 -0.750,-1.299 -0.388,-1.449 0.000,-1.500 0.388,-1.449 0.750,-1.299 1.061,-1.061 1.299,-0.750 1.449,-0.388" curve="cos(t),sin(t),0,6.29;2.5*cos(t),2.5*sin(t),0,6.29" vettori="-0.45,1,0.45,1,E;0.45,-1,-0.45,-1;-0.6,2.5,0.6,2.5,E;0.6,-2.5,-0.6,-2.5;2.5,0.6,2.5,-0.6;-2.5,-0.6,-2.5,0.6" segmenti="0,0,1.061,-1.061" etichette="-0.1,-0.05,⊙;-0.55,0.45,⊙;0.45,0.45,⊙;-0.55,-0.5,⊙;0.45,-0.5,⊙;0.75,-0.45,a" xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 legenda=0 titolo="Section transversale du solénoïde vue d’en haut. Le champ $\vec{B}$ indique une sortie de la page et augmente. Les lignes de champ électrique induites encerclent l’axe dans le sens horaire, à l’intérieur et à l’extérieur du solénoïde"}

:::

## Courant de déplacement

:::richiamo{titolo="Théorème d’Ampère"}
Pour les courants stables et tout chemin fermé orienté $\gamma$, nous avons $\Gamma(\vec{B}) = \mu_0\, i_{\text{enc}}$. Ici $i_{\text{enc}}$ est le courant fermé par $\gamma$, c’est-à-dire le courant passant par n’importe quelle surface délimitée par $\gamma$. Voir le chapitre sur les sources de champs magnétiques.
:::

:::osservazione{#problema-condensatore titolo="Théorème d’Ampère et condensateur en charge"}
Un condensateur de plaque parallèle charge par un fil transportant du courant $i$. Choisir un cercle $\gamma$ autour du fil et deux surfaces délimitées par $\gamma$. Le fil passe par la surface plane $S_1$, de sorte que le courant fermé est $i$. L’autre surface $S_2$ se gonfle dans l’espace entre les plaques, où il n’y a pas de charges mobiles, donc le courant passant par elle est zéro. La loi d’Ampère donnerait des valeurs différentes pour la même circulation $\Gamma(\vec{B})$ en utilisant les deux surfaces. Dans la forme qui vient d’être indiquée, elle ne s’applique donc pas aux courants changeants.

Entre les plaques, cependant, il y a un champ électrique qui se développe à mesure que le condensateur se charge, et son flux à travers $S_2$ augmente. Maxwell a complété la loi d’Ampère en ajoutant un terme impliquant le taux de changement de ce flux.

::grafico{assi=0 uguale=1 linee="0,0 5,0;6,0 10,0;5,-1.4 5,1.4;6,-1.4 6,1.4" curve="2.5+0.25*cos(t),sin(t),0,6.29" segmenti="2.5,1,3.2,1.7;3.2,1.7,4.2,1.95;4.2,1.95,5.5,1.95;5.5,1.95,5.5,-1.95;5.5,-1.95,4.2,-1.95;4.2,-1.95,3.2,-1.7;3.2,-1.7,2.5,-1" vettori="0.4,0,1.5,0,i;7.6,0,8.7,0,i" etichette="2.0,1.2,γ;1.8,-0.55,S₁;3.6,2.25,S₂;4.4,-1.15,+q;6.2,-1.15,−q" xmin=-0.3 xmax=10.3 ymin=-2.5 ymax=2.6 legenda=0 titolo="Charger le condensateur. La surface plane $S_1$ est traversée par le courant $i$, tandis que la surface $S_2$ a la même limite $\gamma$ mais s’étend entre les plaques, où il n’y a pas de charges mobiles"}

:::

:::definizione{#corrente-di-spostamento titolo="Courant de déplacement"}
Le **courant de déplacement** à travers une surface est
$$
i_s = \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} ,
$$
où $\Phi(\vec{E})$ est le flux électrique à travers la surface. Le courant de déplacement est mesuré en ampères parce que $\varepsilon_0 \Phi(\vec{E})$ est mesuré en $\mathrm{C^2/(N\cdot m^2)} \cdot \mathrm{N\cdot m^2/C} = \mathrm{C}$, de sorte que sa dérivée temporel est mesuré en $\mathrm{C/s} = \mathrm{A}$. Contrairement au courant de conduction, le courant de déplacement ne correspond *pas* à la charge mobile. Elle provient uniquement du champ électrique en évolution. Si le champ uniforme entre deux plaques de la zone $S = 0.025\,\mathrm{m^2}$ augmente à une vitesse $\dfrac{dE}{dt} = 2.0 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$, le flux est $E S$ et le courant de déplacement est
$$
i_s = \varepsilon_0 S \frac{dE}{dt} = 8.85 \cdot 10^{-12} \cdot 0.025 \cdot 2.0 \cdot 10^{12}\,\mathrm{A} \approx 0.44\,\mathrm{A} .
$$
:::

:::esempio{#corrente-spostamento-condensatore titolo="Courant de déplacement dans un condensateur plan"}
Un condensateur de plaque parallèle dans un vide a des plaques de la zone $S$ et des charges à un courant $i = \dfrac{dq}{dt}$, où $q$ est la charge sur la plaque positive. Effets de bord de négligation, le champ entre les plaques est uniforme et égale $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{q}{\varepsilon_0 S}$. Le flux à travers une surface entre les plaques et parallèle aux plaques est donc
$$
\Phi(\vec{E}) = E S = \frac{q}{\varepsilon_0} ,
\qquad \text{par conséquent} \qquad
i_s = \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} = \frac{dq}{dt} = i .
$$
Le courant de déplacement entre les plaques est égal au courant dans les fils et continue le courant où la conduction s’arrête. Avec $i = 0.50\,\mathrm{A}$ et $S = 0.010\,\mathrm{m^2}$, le champ entre les plaques augmente à une vitesse $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 S} = \dfrac{0.50}{8.85 \cdot 10^{-12} \cdot 0.010}\,\mathrm{V/(m\cdot s)} \approx 5.6 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$.
:::

:::teorema{#legge-ampere-maxwell titolo="Théorème d’Ampère-Maxwell"}
Pour chaque chemin fermé orienté $\gamma$ et chaque surface délimitée par $\gamma$ et orientée selon la règle de droite,
$$
\Gamma(\vec{B}) = \mu_0 \left( i_{\text{enc}} + i_s \right) = \mu_0\, i_{\text{enc}} + \mu_0 \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} ,
$$
où $i_{\text{enc}}$ est le courant de conduction à travers la surface et $\Phi(\vec{E})$ le flux électrique à travers la même surface. Cette loi est l’une des postulats de Maxwell et a été confirmée par la découverte expérimentale d’ondes électromagnétiques.

La loi stipule que les courants et les champs électriques variables dans le temps génèrent un champ magnétique. Pour les courants stables, le flux $\Phi(\vec{E})$ ne change pas, et la loi d’Ampère est récupérée. Pour un condensateur qui charge à un courant $i = 0.50\,\mathrm{A}$, la circulation autour de $\gamma$ équivaut à $\mu_0 i = 4\pi \cdot 10^{-7} \cdot 0.50\,\mathrm{T\cdot m} \approx 6.3 \cdot 10^{-7}\,\mathrm{T\cdot m}$ que nous utilisions la surface $S_1$, par laquelle passe le courant de conduction, ou la surface $S_2$, par laquelle passe le courant de déplacement.
:::

:::esempio{#campo-magnetico-condensatore titolo="Champ magnétique entre les armatures d’un condensateur"}
Condensateur en plaques parallèles avec plaques circulaires de charge de rayon $R$ à un courant $i$. Entre les plaques, le champ électrique est uniforme. Son taux d’augmentation suit comme dans l’exemple du condensateur de plaque parallèle sur courant de déplacement, en utilisant $S = \pi R^2$, qui donne $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 \pi R^2}$. Par symétrie, les lignes de champ de $\vec{B}$ sont centrées sur l’axe des plaques. Appliquer la loi Ampère-Maxwell sur un cercle de rayon $r$ entre les plaques et parallèle aux plaques. Aucun courant de conduction ne passe par le disque qu’il limite.

- Si $r \leq R$, le flux est $\Phi(\vec{E}) = E\,\pi r^2$, donc $2\pi r\,B = \mu_0 \varepsilon_0\,\pi r^2 \dfrac{i}{\varepsilon_0 \pi R^2}$ et $B = \dfrac{\mu_0\, i\, r}{2\pi R^2}$.
- Si $r \geq R$, le champ électrique à l’extérieur des plaques est zéro, donc $\Phi(\vec{E}) = E\,\pi R^2$ et $B = \dfrac{\mu_0\, i}{2\pi r}$, comme pour un fil droit.

Avec $R = 4.0\,\mathrm{cm}$ et $i = 1.0\,\mathrm{A}$, le champ situé au bord des plaques est $B = \dfrac{4\pi \cdot 10^{-7} \cdot 1.0}{2\pi \cdot 0.040}\,\mathrm{T} = 5.0 \cdot 10^{-6}\,\mathrm{T}$.

::grafico{f="min(1.25*x,20/x)" punti="4,5,pieno" segmenti="4,0,4,5" xmin=0 xmax=12 ymin=0 ymax=6 nomi="r,B" legenda=0 titolo="Champ magnétique en $\mu\mathrm{T}$ en fonction de la distance $r$ de l’axe en $\mathrm{cm}$, pour $R = 4.0\,\mathrm{cm}$ et $i = 1.0\,\mathrm{A}$. Il augmente linéairement jusqu’au bord des plaques, puis diminue comme $\dfrac{1}{r}$"}

:::

## Équations de Maxwell

:::teorema{#equazioni-di-maxwell titolo="Équations de Maxwell"}
Dans un vide, pour chaque surface fermée et chaque chemin fermé orienté, les champs électriques et magnétiques satisfont aux quatre équations
$$
\begin{cases}
\Phi(\vec{E}) = \dfrac{Q}{\varepsilon_0} & \text{(surface fermée)} \\[10pt]
\Phi(\vec{B}) = 0 & \text{(surface fermée)} \\[10pt]
\Gamma(\vec{E}) = -\dfrac{d\Phi(\vec{B})}{dt} & \text{(chemin fermé)} \\[10pt]
\Gamma(\vec{B}) = \mu_0 \left( i_{\text{enc}} + \varepsilon_0 \dfrac{d\Phi(\vec{E})}{dt} \right) & \text{(chemin fermé)}
\end{cases}
$$
où $Q$ est la charge fermée par la surface fermée. Dans les deux dernières équations, les flux sont évalués à travers une surface délimitée par le chemin. Ces équations sont des postulats qui rassemblent la loi de Gauss sur l’électricité, la loi de Gauss sur le magnétisme, la loi de Faraday et la loi Ampère-Maxwell.

Avec la force de Lorentz $\vec{F} = q\vec{E} + q\,\vec{v} \times \vec{B}$, qui décrit comment les champs agissent sur les charges, les équations de Maxwell décrivent tous les phénomènes électriques et magnétiques de la physique classique. Par exemple, selon la première équation, une charge de $2.0\,\mathrm{nC}$ enfermée par une surface fermée produit un flux $\Phi(\vec{E}) = \dfrac{2.0 \cdot 10^{-9}}{8.85 \cdot 10^{-12}}\,\mathrm{V\cdot m} \approx 2.3 \cdot 10^{2}\,\mathrm{V\cdot m}$ à travers elle, quelle que soit la forme de la surface.
:::

:::osservazione{#significato-equazioni-maxwell titolo="Signification des quatre équations"}
- La loi de Gauss sur l’électricité stipule que les charges électriques sont les sources du champ électrique. D’où les lignes de champ de $\vec{E}$ commencent sur les charges positives et se terminent sur les charges négatives.
- La loi de Gauss sur le magnétisme stipule que le flux de $\vec{B}$ à travers une surface fermée est toujours nul. Il n’y a donc pas de pôles magnétiques isolés, et les lignes de champ de boucles fermées de forme $\vec{B}$.
- La loi de Faraday stipule qu’un champ magnétique changeant génère un champ électrique avec des lignes de champ fermées et une circulation non nulle.
- La loi Ampère-Maxwell stipule que les courants et les champs électriques changeants génèrent un champ magnétique.

Lorsque les champs ne varient pas avec le temps, les dérivées du flux disparaissent et les équations pour $\vec{E}$ se séparent de celles pour $\vec{B}$. Cela donne les lois de l’électrostatique et de la magnétostatique.
:::

:::osservazione{#campi-che-si-generano titolo="Comment les champs électriques et magnétiques changent-ils les uns les autres"}
Dans une région sans charges ni courants, $Q = 0$ et $i_{\text{enc}} = 0$, et les deux dernières équations deviennent
$$
\Gamma(\vec{E}) = -\frac{d\Phi(\vec{B})}{dt} ,
\qquad
\Gamma(\vec{B}) = \mu_0 \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} .
$$
Un champ magnétique changeant génère un champ électrique changeant, qui génère à son tour un champ magnétique changeant. Les deux champs peuvent ainsi se soutenir, même loin des charges qui les ont produits et peuvent se propager dans l’espace. De cette propriété Maxwell a déduit l’existence de **ondes électromagnétiques**.
:::

## Ondes électromagnétiques

:::osservazione{#produzione-onde titolo="Production des ondes électromagnétiques"}
Une charge stationnaire ne produit qu’un champ électrostatique, et une charge se déplaçant à vitesse constante en ligne droite produit également un champ magnétique qui voyage avec elle. Une charge **accélération** émet une onde électromagnétique qui se déplace loin de la charge. Dans une antenne, les électrons oscillent le long d’un conducteur à la fréquence $f$ du courant alternatif produit par un circuit oscillant. L’antenne émet une onde de la même fréquence. Pour le circuit $LC$, voir le chapitre sur les courants alternés et les transformateurs.

Hertz produit et détecte les ondes prédites par Maxwell entre 1886 et 1888. Une décharge oscillante entre deux conducteurs a émis l’onde. A plusieurs mètres, une étincelle saute l’écart dans un anneau métallique qui sert de récepteur. Hertz mesura la longueur d’onde et la fréquence des ondes qu’il produisit et les employa pour obtenir une vitesse de propagation proche de la vitesse de la lumière.
:::

:::definizione{#onda-elettromagnetica titolo="Onde électromagnétique"}
Une **onde électromagnétique** est une perturbation qui se propage dans l’espace comme des champs électriques et magnétiques variables liés par les équations de Maxwell. Loin de la source, l’onde possède les propriétés suivantes.

- À chaque point, $\vec{E}$ et $\vec{B}$ sont perpendiculaires les uns aux autres et à la direction de propagation, de sorte que l’onde est **transversale**.
- Le produit $\vec{E} \times \vec{B}$ se situe en travers dans la direction de propagation.
- Les deux champs oscillent en phase : ils atteignent zéro et leurs valeurs maximales aux mêmes moments.
- L’onde peut se propager dans un vide, sans milieu matériel.

La lumière de la Lune, à peu près $3.84 \cdot 10^{8}\,\mathrm{m}$ de la Terre, traverse le vide de l’espace et arrive après $\dfrac{3.84 \cdot 10^{8}}{3.00 \cdot 10^{8}}\,\mathrm{s} = 1.28\,\mathrm{s}$.

::grafico{assi=0 uguale=1 linee="0,0 10.2,0;0,0 0,2.2;0,0 -1.1,-1.1" curve="t,1.5*sin(t),0,9.42;t-0.6*sin(t),-0.6*sin(t),0,9.42" vettori="1.571,0,1.571,1.5,E;1.571,0,0.971,-0.6,B;8.6,-1.5,10.1,-1.5,c" etichette="10.4,-0.05,x;0.15,2.35,y;-1.4,-1.3,z" xmin=-1.7 xmax=10.8 ymin=-2 ymax=2.6 legenda=0 titolo="Onde électromagnétique se propageant le long de l’axe $x$. Le champ électrique oscille le long de $y$ et le champ magnétique le long de $z$, en phase. Le vecteur $\vec{E} \times \vec{B}$ pointe dans la direction de propagation"}

:::

:::teorema{#velocita-della-luce titolo="Vitesse des ondes électromagnétiques"}
Il découle des équations de Maxwell que les ondes électromagnétiques voyagent dans un vide à la vitesse
$$
c = \frac{1}{\sqrt{\varepsilon_0 \mu_0}} .
$$
La dérivation nécessite des mathématiques au-delà du niveau secondaire, donc seul le résultat est donné ici. Le produit des deux constantes est
$$
\varepsilon_0 \mu_0 = 8.85 \cdot 10^{-12} \cdot 4\pi \cdot 10^{-7}\,\mathrm{s^2/m^2} \approx 1.112 \cdot 10^{-17}\,\mathrm{s^2/m^2} ,
$$
donc
$$
c = \frac{1}{\sqrt{1.112 \cdot 10^{-17}}}\,\mathrm{m/s} = \frac{1}{3.335 \cdot 10^{-9}}\,\mathrm{m/s} \approx 3.00 \cdot 10^{8}\,\mathrm{m/s} .
$$
Cette valeur est en accord avec la vitesse mesurée de la lumière, et de cet accord Maxwell a conclu que la lumière est une onde électromagnétique. La vitesse $c$ est indépendante de la fréquence et de l’amplitude de l’onde.
:::

:::teorema{#relazione-e-cb titolo="Relation entre les champs dans une onde"}
Dans une onde électromagnétique se propageant dans un vide, les normes des deux champs à tout moment et en tout point satisfont
$$
E = c B .
$$
Cette relation découle également des équations de Maxwell. Il donne le champ magnétique de l’onde quand le champ électrique est connu. Un champ électrique de $600\,\mathrm{V/m}$ correspond à un champ magnétique de $B = \dfrac{600}{3.00 \cdot 10^{8}}\,\mathrm{T} = 2.0 \cdot 10^{-6}\,\mathrm{T}$. Par conséquent, sur une charge se déplaçant à la vitesse $v \ll c$, la force magnétique de l’onde, dont la norme est au plus $q v B = q E \dfrac{v}{c}$, est beaucoup plus faible que la force électrique $q E$.
:::

## Ondes planes sinusoïdales

:::definizione{#onda-piana-sinusoidale titolo="Onde plane sinusoïdale"}
Une onde est appelée **plan** si, à un instant donné, les champs sont les mêmes à tous les points de chaque plan perpendiculairement à la direction de propagation. Loin d’une petite source, la onde est approximativement plane. Une onde plane qui voyage le long de l’axe positif $x$ est **sinusoïdal** si ses champs sont
$$
E(x,t) = E_0 \sin(kx - \omega t) ,
\qquad
B(x,t) = B_0 \sin(kx - \omega t) ,
$$
avec $B_0 = \dfrac{E_0}{c}$. Les constantes positives dans les formules ont les noms suivants.

- $E_0$ et $B_0$ sont les **amplitudes** des deux champs.
- $k = \dfrac{2\pi}{\lambda}$ est le **numéro de la onde**, où la **longueur d’onde** $\lambda$ est la distance entre les crêtes consécutives à un instant donné.
- $\omega = \dfrac{2\pi}{T} = 2\pi f$ est la **pulsation**, où la **période** $T$ est le temps d’une oscillation complète à un point fixe et $f = \dfrac{1}{T}$ est la **fréquence**.

Le nombre d’ondes est mesuré en $\mathrm{rad/m}$ et la pulsation en $\mathrm{rad/s}$. Au temps $t = 0$, le champ électrique est $E_0 \sin(kx)$, ce qui se répète chaque fois que $x$ augmente de $\lambda$ parce que $k\lambda = 2\pi$.

::grafico{f="2*sin(pi*x/4)" segmenti="2,2.5,10,2.5;2,0,2,2;10,0,10,2" punti="2,2,pieno;10,2,pieno" etichette="5.7,2.75,λ;2.3,1.0,E₀" xmin=0 xmax=18 ymin=-3 ymax=3 nomi="x,E" titolo="Champ électrique d’une onde sinusoïdale à l’époque $t = 0$. Les crêtes consécutives sont séparées par une longueur d’onde $\lambda$, et la hauteur d’une crête est l’amplitude $E_0$"}

:::

::::teorema{#relazione-lambda-f titolo="Relation entre longueur d’onde et fréquence"}
Pour une onde électromagnétique sinusoïdale dans un vide,
$$
c = \lambda f = \frac{\omega}{k} .
$$
L’onde voyage donc d’une longueur d’onde en une période. Si la fréquence ou la longueur d’onde est connue, la relation donne l’autre. Les ondes Wi-Fi avec $f = 2.4\,\mathrm{GHz}$ ont une longueur d’onde $\lambda = \dfrac{c}{f} = \dfrac{3.00 \cdot 10^{8}}{2.4 \cdot 10^{9}}\,\mathrm{m} = 0.125\,\mathrm{m}$.

:::dimostrazione
L’idée est d’identifier un profil de déplacement dans l’équation de onde. La factorisation $k$ hors de l’argument de la sinus donne
$$
E(x,t) = E_0 \sin\left( k \left( x - \frac{\omega}{k}\, t \right) \right) .
$$
Au moment $t$, le champ au point $x$ est égal au champ présent au moment $0$ au point $x - \dfrac{\omega}{k}\, t$. Le profil du champ se propage donc sans se déformer. Dans le temps $t$, il voyage une distance $\dfrac{\omega}{k}\, t$, donc sa vitesse est $\dfrac{\omega}{k}$. C’est la vitesse d’onde $c$, donc $c = \dfrac{\omega}{k}$. La substitution de $\omega = \dfrac{2\pi}{T}$ et $k = \dfrac{2\pi}{\lambda}$ donne
$$
c = \frac{2\pi}{T} \cdot \frac{\lambda}{2\pi} = \frac{\lambda}{T} = \lambda f .
$$
:::
::::

:::esempio{titolo="Lecture d’une équation d’onde"}
Le champ électrique d’une onde est $E(x,t) = 80 \sin\left( 1.0 \cdot 10^{7}\,x - 3.0 \cdot 10^{15}\,t \right)$, avec $E$ en $\mathrm{V/m}$, $x$ en mètres et $t$ en secondes. La comparaison avec l’expression d’une onde sinusoïdale donne $E_0 = 80\,\mathrm{V/m}$, $k = 1.0 \cdot 10^{7}\,\mathrm{rad/m}$ et $\omega = 3.0 \cdot 10^{15}\,\mathrm{rad/s}$. Par conséquent,
$$
\lambda = \frac{2\pi}{k} \approx 6.3 \cdot 10^{-7}\,\mathrm{m} ,
\qquad
f = \frac{\omega}{2\pi} \approx 4.8 \cdot 10^{14}\,\mathrm{Hz} ,
\qquad
B_0 = \frac{E_0}{c} \approx 2.7 \cdot 10^{-7}\,\mathrm{T} .
$$
Le rapport $\dfrac{\omega}{k} = 3.0 \cdot 10^{8}\,\mathrm{m/s}$ est égal à $c$, comme requis pour une onde dans un vide. La longueur d’onde d’environ $630\,\mathrm{nm}$ est dans la plage visible.
:::

## Énergie et intensité

:::richiamo{titolo="Densités énergétiques des champs"}
Dans un vide, le champ électrique a une densité d’énergie $u_E = \dfrac{1}{2} \varepsilon_0 E^2$, comme pour un condensateur de plaque parallèle. Le champ magnétique a une densité d’énergie $u_B = \dfrac{B^2}{2\mu_0}$, comme le montre un solénoïde dans le chapitre sur l’auto-induction, les circuits RL et l’énergie magnétique.
:::

::::teorema{#densita-energia-onda titolo="Densité d’énergie d’une onde"}
Dans une onde électromagnétique dans un vide, les densités d’énergie électrique et magnétique sont égales à chaque instant et à chaque point, et la densité d’énergie totale est
$$
u = u_E + u_B = \varepsilon_0 E^2 .
$$
Ainsi, la moitié de l’énergie de l’onde est associée au champ magnétique. Dans une onde sinusoïdale, $E^2$ oscille et la moyenne de $\sin^2$ sur une période est de $\dfrac{1}{2}$, comme pour les courants alternés. La densité énergétique moyenne est donc de
$$
\bar{u} = \frac{1}{2} \varepsilon_0 E_0^2 = \varepsilon_0 E_{\text{rms}}^2 ,
\qquad \text{avec} \qquad
E_{\text{rms}} = \frac{E_0}{\sqrt{2}} ,
$$
où $E_{\text{rms}}$ est la **valeur moyenne-carré de la racine** du champ électrique. Avec $E_{\text{rms}} = 50\,\mathrm{V/m}$, nous avons $\bar{u} = 8.85 \cdot 10^{-12} \cdot 50^2\,\mathrm{J/m^3} \approx 2.2 \cdot 10^{-8}\,\mathrm{J/m^3}$.

:::dimostrazione
La relation entre les champs d’une onde donne $B = \dfrac{E}{c}$, et l’expression de la vitesse des ondes électromagnétiques donne $c^2 = \dfrac{1}{\varepsilon_0 \mu_0}$. La substitution à la densité d’énergie magnétique donne
$$
u_B = \frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0 c^2} = \frac{\varepsilon_0 \mu_0 E^2}{2\mu_0} = \frac{1}{2} \varepsilon_0 E^2 = u_E .
$$
La densité totale est donc $u = 2 u_E = \varepsilon_0 E^2$.
:::
::::

:::definizione{#intensita-onda titolo="Intensité de l’onde"}
L’**intensité** $I$ d’une onde est l’énergie moyenne qui traverse une surface de la zone $1\,\mathrm{m^2}$ perpendiculairement à la direction de propagation en une seconde. Si la puissance moyenne de l’onde $P$ est répartie uniformément sur une surface perpendiculaire de la zone $S$, l’intensité est
$$
I = \frac{P}{S} ,
$$
et est mesurée en $\mathrm{W/m^2}$. Comme $I$ indique l’intensité, la lettre $i$ en minuscules indique le courant tout au long du présent chapitre. Un pointeur laser émettant $1.0\,\mathrm{mW}$ sur une section transversale de $1.0\,\mathrm{mm^2}$ produit une intensité $I = \dfrac{1.0 \cdot 10^{-3}\,\mathrm{W}}{1.0 \cdot 10^{-6}\,\mathrm{m^2}} = 1.0 \cdot 10^{3}\,\mathrm{W/m^2}$.
:::

::::teorema{#intensita-campo-efficace titolo="Intensité et champ électrique"}
L’intensité d’une onde électromagnétique sinusoïdale dans un vide est
$$
I = c\,\bar{u} = c\,\varepsilon_0 E_{\text{rms}}^2 = \frac{1}{2}\, c\,\varepsilon_0 E_0^2 .
$$
L’intensité est proportionnelle au carré du champ, donc doubler l’amplitude quadruple l’intensité. Le champ rms peut être trouvé à partir de l’intensité en utilisant $E_{\text{rms}} = \sqrt{\dfrac{I}{c\,\varepsilon_0}}$. Pour le pointeur laser d’intensité $1.0 \cdot 10^{3}\,\mathrm{W/m^2}$,
$$
E_{\text{rms}} = \sqrt{\frac{1.0 \cdot 10^{3}}{3.00 \cdot 10^{8} \cdot 8.85 \cdot 10^{-12}}}\,\mathrm{V/m} \approx 6.1 \cdot 10^{2}\,\mathrm{V/m} .
$$

::grafico{assi=0 uguale=1 linee="1,0 5,0;1,2 5,2" curve="5+0.35*cos(t),1+sin(t),0,6.29;1+0.35*cos(t),1+sin(t),-1.571,1.571" segmenti="1,-0.4,5,-0.4" vettori="5.5,1,7.3,1,c" etichette="2.7,-0.8,c Δt;5.45,2.2,S" xmin=0.2 xmax=7.8 ymin=-1.2 ymax=2.6 legenda=0 titolo="Dans le temps $\Delta t$, la surface de croisement d’énergie $S$ est l’énergie contenue dans le cylindre de la zone de base $S$ et de la hauteur $c\,\Delta t$, à savoir $\bar{u}\,S\,c\,\Delta t$"}

:::dimostrazione
La onde voyage une distance $c\,\Delta t$ dans le temps $\Delta t$. Ainsi, la surface de croisement d’énergie $S$ est en ce temps toute l’énergie dans un cylindre de la zone de base $S$ et de la hauteur $c\,\Delta t$ immédiatement devant elle. Le volume du cylindre est de $S\,c\,\Delta t$, donc la moyenne de l’énergie traversant $S$ est de $\bar{u}\,S\,c\,\Delta t$. La division par le temps $\Delta t$ et la surface $S$ donne l’intensité
$$
I = \frac{\bar{u}\,S\,c\,\Delta t}{S\,\Delta t} = c\,\bar{u} .
$$
Substituer $\bar{u} = \varepsilon_0 E_{\text{rms}}^2 = \dfrac{1}{2} \varepsilon_0 E_0^2$ donne les deux autres expressions.
:::
::::

:::teorema{#sorgente-puntiforme titolo="Intensité d’une source ponctuelle"}
Une source ponctuelle émettant la puissance moyenne $P$ uniformément dans toutes les directions dans un milieu qui n’absorbe pas l’énergie produit une intensité à la distance $r$ donnée par
$$
I = \frac{P}{4\pi r^2} .
$$
La formule découle de la conservation de l’énergie. La puissance $P$ traverse chaque sphère centrée sur la source et est répartie uniformément sur sa surface de la zone $4\pi r^2$. L’intensité diminue donc comme $\dfrac{1}{r^2}$, et le champ rms, proportionnel à $\sqrt{I}$, diminue comme $\dfrac{1}{r}$. Une lampe émettant $60\,\mathrm{W}$ de rayonnement électromagnétique produit, à $r = 3.0\,\mathrm{m}$, une intensité $I = \dfrac{60}{4\pi \cdot 3.0^2}\,\mathrm{W/m^2} \approx 0.53\,\mathrm{W/m^2}$.
:::

## Quantité de mouvement et pression de radiation

:::teorema{#quantita-di-moto-onda titolo="Quantité de mouvement du rayonnement"}
Dans le vide, une onde électromagnétique qui transporte une énergie $U$ transporte aussi une quantité de mouvement de norme
$$
p = \frac{U}{c} ,
$$
direction de propagation. Le résultat est obtenu à partir des équations de Maxwell et est confirmé par des mesures de la force qu’un faisceau de lumière exerce sur un miroir suspendu à une fibre mince. Le facteur $\dfrac{1}{c}$ est très petit, donc même pour les grandes énergies, la quantité de mouvement de la lumière est petit. Une impulsion laser d’énergie $2.0\,\mathrm{J}$ porte la quantité de mouvement $p = \dfrac{2.0}{3.00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 6.7 \cdot 10^{-9}\,\mathrm{kg\cdot m/s}$.
:::

:::richiamo{titolo="Théorème de la quantité de mouvement"}
Si, pendant un intervalle de temps $\Delta t$, la quantité de mouvement d’un objet change de $\Delta p$, la force moyenne agissant sur lui a une norme $F = \dfrac{\Delta p}{\Delta t}$.
:::

::::teorema{#pressione-di-radiazione titolo="Pression de radiation"}
Une onde d’intensité $I$ frappe une surface plane à une incidence normale. Il exerce une force perpendiculaire à la surface. Le rapport de l’intensité de la force à la zone, appelée **pression de rayonnement**, est

- $p_{\text{rad}} = \dfrac{I}{c}$ si la surface absorbe tous les rayonnements.
- $p_{\text{rad}} = \dfrac{2I}{c}$ si la surface reflète tous les rayonnements.

Près de la Terre, en dehors de l’atmosphère, le rayonnement solaire a une intensité d’environ $1360\,\mathrm{W/m^2}$. Sur une surface absorbante, elle produit une pression $p_{\text{rad}} = \dfrac{1360}{3.00 \cdot 10^{8}}\,\mathrm{Pa} \approx 4.5 \cdot 10^{-6}\,\mathrm{Pa}$, environ $4 \cdot 10^{-11}$ fois la pression atmosphérique. Cette pression n’a d’effet visible que sur des objets très légers ayant une grande surface, comme les voiles solaires, et sur la poussière de comète, qui forme une queue qui se dirige vers le Soleil.

:::dimostrazione
Soit $S$ soit la surface de la surface. Dans le temps, $\Delta t$, l’énergie $U = I\,S\,\Delta t$ atteint la surface. Par la relation pour la quantité de mouvement du rayonnement, cette énergie porte la quantité de mouvement $\dfrac{U}{c} = \dfrac{I\,S\,\Delta t}{c}$ perpendiculairement à la surface. Si la surface absorbe le rayonnement, elle reçoit la totalité de cette quantité de mouvement. Si elle reflète le rayonnement, l’onde se déplace en arrière avec un élan opposé, de sorte que la quantité de mouvement du rayonnement change de $\dfrac{2U}{c}$ et que la surface reçoit $\dfrac{2U}{c}$. D’après le **théorème de l’impulsion**, la force moyenne est égale à la quantité de mouvement reçue divisée par $\Delta t$.
$$
F = \frac{I\,S}{c} \quad \text{(absorption)} ,
\qquad
F = \frac{2 I\,S}{c} \quad \text{(reflets)} .
$$
La division par $S$ donne les deux pressions.
:::
::::

## Polarisation

:::definizione{#polarizzazione titolo="Polarisation"}
Une onde électromagnétique est **linéairement polarisé** si son champ électrique oscille toujours dans la même direction, appelée direction de polarisation. L’onde émise par une antenne droite est polarisée le long de l’antenne parce que les charges oscillent dans cette direction. La lumière du Soleil ou d’une lampe à incandescence est **non polarisée** car c’est la somme des ondes émises par de nombreux atomes indépendants, avec des directions de champ électrique distribuées au hasard et changeant très rapidement.
:::

:::definizione{#filtro-polarizzatore titolo="Filtre polarisant"}
Un **filtre polarisant** est une feuille dont la direction préférée est l’axe de transmission. Le filtre transmet la composante du champ électrique parallèle à l’axe et absorbe la composante perpendiculaire. La lumière émergente est polarisée le long de l’axe du filtre. Si la lumière non polarisée de l’intensité $I_0$ est incidente sur le filtre, l’intensité transmise est
$$
I = \frac{I_0}{2} ,
$$
parce que la moyenne de $\cos^2\theta$ sur toutes les directions de champ est de $\dfrac{1}{2}$. Un faisceau d’intensité $800\,\mathrm{W/m^2}$ non polarisé émerge d’un polariseur avec intensité $400\,\mathrm{W/m^2}$ quelle que soit l’orientation du filtre.
:::

::::teorema{#legge-di-malus titolo="Loi de Malus"}
Une onde d’intensité linéairement polarisée $I_0$ frappe un filtre polarisant dont l’axe de transmission fait un angle $\theta$ avec la direction de la polarisation. L’intensité transmise est alors
$$
I = I_0 \cos^2\theta .
$$
La loi montre comment ajuster l’intensité lumineuse en tournant le filtre. A $\theta = 0^\circ$, toute la lumière passe. À $\theta = 90^\circ$, il est complètement bloqué. Lumière d’intensité $400\,\mathrm{W/m^2}$ émergeant d’un premier filtre passe par un second filtre tourné par $30^\circ$ avec intensité transmise $I = 400 \cdot \cos^2 30^\circ\,\mathrm{W/m^2} = 400 \cdot \dfrac{3}{4}\,\mathrm{W/m^2} = 300\,\mathrm{W/m^2}$.

::grafico{curve="t,cos(t*pi/180)^2,0,180" punti="0,1,pieno;90,0,pieno;180,1,pieno" xmin=0 xmax=200 ymin=0 ymax=1.2 nomi="θ,I" legenda=0 titolo="Intensité transmise par un polariseur, en unités de $I_0$, en fonction de l’angle $\theta$ en degrés. Il est le plus grand à $\theta = 0^\circ$ et $\theta = 180^\circ$ et zéro à $\theta = 90^\circ$"}

:::dimostrazione
Soit $E_0$ soit l’amplitude du champ électrique de l’onde incidente. Le filtre ne transmet que la composante de champ parallèle à son axe, dont l’amplitude est $E_0 \cos\theta$. La formule relative à l’intensité du champ électrique montre que l’intensité est proportionnelle au carré de l’amplitude, donc
$$
\frac{I}{I_0} = \frac{\left( E_0 \cos\theta \right)^2}{E_0^2} = \cos^2\theta .
$$
:::
::::

## Spectre électromagnétique

:::definizione{#spettro-elettromagnetico titolo="Spectre électromagnétique"}
Toutes les ondes électromagnétiques ont la même nature physique et la même vitesse $c$ dans un vide. Ils diffèrent en fréquence ou, de façon équivalente, en longueur d’onde $\lambda = \dfrac{c}{f}$. La gamme complète de fréquences est appelée **spectre électromagnétique**. Il est divisé en bandes nommées selon la façon dont les ondes sont produites et détectées. Les limites sont approximatives.

- Les ondes radio, dont le $\lambda$ est supérieur à environ $1\,\mathrm{m}$, sont utilisées pour la radiodiffusion et la télévision.
- Les micro-ondes, avec $\lambda$ entre environ $1\,\mathrm{mm}$ et $1\,\mathrm{m}$, sont utilisées dans les appareils radar, les téléphones cellulaires, le Wi-Fi et les fours à micro-ondes.
- L’infrarouge, avec $\lambda$ entre environ $750\,\mathrm{nm}$ et $1\,\mathrm{mm}$, est émis par des objets chauds et est utilisé dans les télécommandes et les caméras d’imagerie thermique.
- La lumière visible a $\lambda$ entre environ $380\,\mathrm{nm}$ (violet) et $750\,\mathrm{nm}$ (rouge).
- L’ultraviolet, avec $\lambda$ entre environ $10\,\mathrm{nm}$ et $380\,\mathrm{nm}$, bronche la peau et est utilisé pour la stérilisation.
- Les rayons X, avec $\lambda$ entre environ $0.01\,\mathrm{nm}$ et $10\,\mathrm{nm}$, sont utilisés pour produire des radiographies.
- Les rayons gamma, dont le $\lambda$ est inférieur à environ $0.01\,\mathrm{nm}$, sont émis pendant la désintégration nucléaire et sont utilisés en radiothérapie.

Les bords de la plage visible correspondent aux fréquences $\dfrac{3.00 \cdot 10^{8}}{750 \cdot 10^{-9}}\,\mathrm{Hz} = 4.0 \cdot 10^{14}\,\mathrm{Hz}$ et $\dfrac{3.00 \cdot 10^{8}}{380 \cdot 10^{-9}}\,\mathrm{Hz} \approx 7.9 \cdot 10^{14}\,\mathrm{Hz}$. Un four micro-ondes fonctionne à la fréquence $f = 2.45\,\mathrm{GHz}$, donc $\lambda = \dfrac{3.00 \cdot 10^{8}}{2.45 \cdot 10^{9}}\,\mathrm{m} \approx 12\,\mathrm{cm}$.

::grafico{assi=0 uguale=1 poligoni="-14,0 3,0 3,0.8 -14,0.8;-6.42,0 -6.12,0 -6.12,0.8 -6.42,0.8" segmenti="-11,0,-11,0.8;-8,0,-8,0.8;-3,0,-3,0.8;0,0,0,0.8" linee="-12,0 -12,-0.2;-9,0 -9,-0.2;-6,0 -6,-0.2;-3,0 -3,-0.2;0,0 0,-0.2;3,0 3,-0.2" vettori="-6.27,2.0,-6.27,0.95" etichette="-12.8,0.3,γ;-9.8,0.3,X;-7.5,0.3,UV;-4.8,0.3,IR;-2.6,0.3,Micro-ondes;1.1,0.3,radio;-7.1,2.25,visible;-12.6,-0.6,1 pm;-9.6,-0.6,1 nm;-6.6,-0.6,1 μm;-3.7,-0.6,1 mm;-0.4,-0.6,1 m;2.4,-0.6,1 km" xmin=-14.5 xmax=3.5 ymin=-1.1 ymax=2.7 legenda=0 titolo="Spectre électromagnétique avec longueur d’onde à l’échelle logarithmique. Vers la gauche, $\lambda$ diminue et la fréquence $f = \dfrac{c}{\lambda}$ augmente. La lumière visible occupe la bande étroite entre $380\,\mathrm{nm}$ et $750\,\mathrm{nm}$"}

:::
