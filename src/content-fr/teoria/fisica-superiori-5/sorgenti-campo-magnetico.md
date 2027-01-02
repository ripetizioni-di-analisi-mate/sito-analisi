---
titolo: "Sources du champ magnétique et théorème d’Ampère"
sommario: "Déterminer le champ magnétique créé par un fil rectiligne, une spire circulaire ou un solénoïde. Étudier la force entre deux fils parallèles, la définition de l’ampère, le flux et la circulation du champ magnétique, la loi de Gauss pour le magnétisme, le théorème d’Ampère et ses applications, ainsi que les propriétés magnétiques des matériaux."
---

## Champ magnétique d’un fil rectiligne

:::osservazione{#esperienza-biot-savart titolo="Mesures de Biot et Savart"}
L’expérience d’Œrsted montre qu’un fil parcouru par un courant fait pivoter une aiguille aimantée placée à proximité. Le fil crée donc un champ magnétique. En 1820, Biot et Savart ont mesuré ce champ autour d’un long fil rectiligne en comptant les oscillations d’une aiguille aimantée à différentes distances du fil et pour différentes intensités du courant. Ils ont conclu que le champ est perpendiculaire à la fois au fil et à la droite radiale issue du fil. Sa norme est *directement* proportionnelle à l’intensité du courant et *inversement* proportionnelle à la distance.
:::

:::teorema{#legge-biot-savart titolo="Loi de Biot et Savart"}
Considérer un très long fil droit, modelé comme un **Fils infiniment longs**, courant porteur $I$. À un point de distance $r$ du fil, la norme du champ magnétique est
$$
B = \frac{\mu_0 I}{2\pi r} ,
$$
où $\mu_0 = 4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ est la **perméabilité de l’espace libre**. C’est une loi expérimentale qui résume les mesures de Biot et de Savart.

Les lignes de champ sont des cercles centrés sur le fil dans des plans perpendiculaires à lui. Leur direction est donnée par la **règle de droite**. Pointez votre pouce dans la direction du courant. Vos doigts enroulés indiquent la direction dans laquelle les lignes de champ entourent le fil. La loi donne le champ près des câbles. Par exemple, un fil portant $5.0\,\mathrm{A}$ produit le champ suivant à une distance de $2.0\,\mathrm{cm}$ :
$$
B = \frac{4\pi \cdot 10^{-7} \cdot 5.0}{2\pi \cdot 0.020}\,\mathrm{T} = 5.0 \cdot 10^{-5}\,\mathrm{T} ,
$$
qui est du même ordre de grandeur que le champ magnétique de la Terre.

::grafico{assi=0 uguale=1 unicolore=1 punti="0,0,pieno" linee="0.160,0.000 0.148,0.061 0.113,0.113 0.061,0.148 0.000,0.160 -0.061,0.148 -0.113,0.113 -0.148,0.061 -0.160,0.000 -0.148,-0.061 -0.113,-0.113 -0.061,-0.148 -0.000,-0.160 0.061,-0.148 0.113,-0.113 0.148,-0.061 0.160,-0.000;1.000,0.000 0.991,0.131 0.966,0.259 0.924,0.383 0.866,0.500 0.793,0.609 0.707,0.707 0.609,0.793 0.500,0.866 0.383,0.924 0.259,0.966 0.131,0.991 0.000,1.000 -0.131,0.991 -0.259,0.966 -0.383,0.924 -0.500,0.866 -0.609,0.793 -0.707,0.707 -0.793,0.609 -0.866,0.500 -0.924,0.383 -0.966,0.259 -0.991,0.131 -1.000,0.000 -0.991,-0.131 -0.966,-0.259 -0.924,-0.383 -0.866,-0.500 -0.793,-0.609 -0.707,-0.707 -0.609,-0.793 -0.500,-0.866 -0.383,-0.924 -0.259,-0.966 -0.131,-0.991 -0.000,-1.000 0.131,-0.991 0.259,-0.966 0.383,-0.924 0.500,-0.866 0.609,-0.793 0.707,-0.707 0.793,-0.609 0.866,-0.500 0.924,-0.383 0.966,-0.259 0.991,-0.131 1.000,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000;3.000,0.000 2.974,0.392 2.898,0.776 2.772,1.148 2.598,1.500 2.380,1.826 2.121,2.121 1.826,2.380 1.500,2.598 1.148,2.772 0.776,2.898 0.392,2.974 0.000,3.000 -0.392,2.974 -0.776,2.898 -1.148,2.772 -1.500,2.598 -1.826,2.380 -2.121,2.121 -2.380,1.826 -2.598,1.500 -2.772,1.148 -2.898,0.776 -2.974,0.392 -3.000,0.000 -2.974,-0.392 -2.898,-0.776 -2.772,-1.148 -2.598,-1.500 -2.380,-1.826 -2.121,-2.121 -1.826,-2.380 -1.500,-2.598 -1.148,-2.772 -0.776,-2.898 -0.392,-2.974 -0.000,-3.000 0.392,-2.974 0.776,-2.898 1.148,-2.772 1.500,-2.598 1.826,-2.380 2.121,-2.121 2.380,-1.826 2.598,-1.500 2.772,-1.148 2.898,-0.776 2.974,-0.392 3.000,-0.000" vettori="1,0,1,0.8,B;0,2,-0.9,2;-3,0,-3,-0.9;0,-3,0.9,-3" segmenti="0,0,-1.414,1.414" etichette="0.25,0.3,I;-0.95,0.55,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Lignes de champ autour d’un fil droit transportant le courant $I$ hors de la page ($\odot$). Les droites sont des cercles dans le sens antihoraire centrés sur le fil, et la norme du champ est $B = \dfrac{\mu_0 I}{2\pi r}$"}

:::

:::osservazione{#simboli-entrante-uscente titolo="Vecteurs perpendiculaires à la page"}
Dans les figures, $\odot$ représente un vecteur ou un courant dirigé hors de la page vers le lecteur, et $\otimes$ représente un vecteur ou un courant dirigé vers la page. Le premier symbole représente l’extrémité d’une flèche, le second sa queue. Si le courant sort de la page, la règle de droite donne des lignes de champ dans le sens antihoraire. Si le courant se déverse dans la page, les lignes de champ s’exécutent dans le sens horaire.
:::

:::esempio{#sovrapposizione-fili titolo="Champ de deux fils parallèles"}
Lorsque plusieurs courants produisent des champs magnétiques au même point, le champ total est la somme vectorielle des champs dus aux courants individuels. Cette propriété s’appelle le **principe de superposition**.

Deux fils parallèles sont séparés par $10\,\mathrm{cm}$ et transportent les courants $I_1 = 4.0\,\mathrm{A}$ et $I_2 = 6.0\,\mathrm{A}$ dans la même direction. Le point médian $M$ est une distance $r = 5.0\,\mathrm{cm}$ de chaque fil, donc
$$
B_1 = \frac{\mu_0 I_1}{2\pi r} = \frac{2 \cdot 10^{-7} \cdot 4.0}{0.050}\,\mathrm{T} = 1.6 \cdot 10^{-5}\,\mathrm{T} ,
\qquad
B_2 = \frac{2 \cdot 10^{-7} \cdot 6.0}{0.050}\,\mathrm{T} = 2.4 \cdot 10^{-5}\,\mathrm{T} .
$$
Les courants s’écoulent dans la même direction et $M$ se trouve entre les fils. La règle de droite donne donc des directions opposées pour les deux champs à $M$. Le champ total a donc norme $B_2 - B_1 = 8.0 \cdot 10^{-6}\,\mathrm{T}$ et des points dans la direction du champ produit par fil $2$.
:::

## Champ d’une spire circulaire et d’un solénoïde

:::teorema{#campo-spira titolo="Champ au centre d’une spire circulaire"}
Une boucle circulaire de rayon $R$ transportant le courant $I$ produit un champ au centre perpendiculaire au plan de la boucle, avec norme
$$
B = \frac{\mu_0 I}{2R} .
$$
La direction suit la règle de droite. Courbez les doigts de votre main droite dans la direction du courant autour de la boucle. Votre pouce pointe dans la direction du champ au centre. Un **Bobine plate** de tours superposés $N$ produit un champ plus grand par un facteur de $N$, à savoir $B = \dfrac{\mu_0 N I}{2R}$. L’ajout des contributions de toutes les parties de la boucle donne cette formule. Le calcul est étudié au niveau universitaire, donc nous utilisons la formule ici sans preuve.

Pour une boucle de rayon $5.0\,\mathrm{cm}$ portant $4.0\,\mathrm{A}$, le champ au centre est
$$
B = \frac{4\pi \cdot 10^{-7} \cdot 4.0}{2 \cdot 0.050}\,\mathrm{T} \approx 5.0 \cdot 10^{-5}\,\mathrm{T} ,
$$
et une bobine avec des tours $50$ de même dimension produit $2.5 \cdot 10^{-3}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 punti="0,1.2,pieno;0,0,pieno,O" curve="0.45*cos(t),1.2*sin(t),0,6.29" legenda=0 linee="0.160,1.200 0.148,1.261 0.113,1.313 0.061,1.348 0.000,1.360 -0.061,1.348 -0.113,1.313 -0.148,1.261 -0.160,1.200 -0.148,1.139 -0.113,1.087 -0.061,1.052 -0.000,1.040 0.061,1.052 0.113,1.087 0.148,1.139 0.160,1.200;0.160,-1.200 0.148,-1.139 0.113,-1.087 0.061,-1.052 0.000,-1.040 -0.061,-1.052 -0.113,-1.087 -0.148,-1.139 -0.160,-1.200 -0.148,-1.261 -0.113,-1.313 -0.061,-1.348 -0.000,-1.360 0.061,-1.348 0.113,-1.313 0.148,-1.261 0.160,-1.200;-0.113,-1.313 0.113,-1.087;-0.113,-1.087 0.113,-1.313" segmenti="-2.2,0,2.6,0" vettori="0,0,1.6,0,B" etichette="0.3,1.55,I;0.3,-1.6,I;2.4,-0.3,axe" xmin=-2.4 xmax=3 ymin=-1.8 ymax=1.8 titolo="Loop a vu le bord. Le courant sort de la page en haut ($\odot$) et se dirige vers la page en bas ($\otimes$). Au centre $O$, le champ est perpendiculaire au plan de la boucle et a une norme $B = \dfrac{\mu_0 I}{2R}$"}

:::

:::osservazione{#spira-come-magnete titolo="Une spire parcourue par un courant se comporte comme un petit aimant"}
Les lignes de champ d’une boucle courante entrent dans une face et quittent l’autre, comme elles le font pour un aimant en forme de disque. La face où les droites émergent agit comme un pôle nord, et l’autre agit comme un pôle sud. Deux boucles coaxiales transportant des courants dans la même direction attirent donc, tout comme deux aimants sur le même axe attirent lorsque le pôle nord d’un fait face au pôle sud de l’autre. Le moment magnétique de la boucle, $\vec{\mu} = I S\,\hat{n}$, introduit dans le chapitre sur les champs magnétiques et la force de Lorentz, pointe dans la même direction que le champ au centre.
:::

:::definizione{#solenoide titolo="Solénoïde"}
Un **solénoïde** est constitué d’un fil en hélium autour d’un cylindre, avec des virages étroitement espacés côte à côte. Si la longueur $\ell$ du solénoïde est beaucoup plus grande que le rayon de ses tours, le champ intérieur est **uniforme** et parallèle à l’axe, tandis que le champ extérieur est négligeable. Pour les tours $N$ transportant le courant $I$, le champ intérieur est
$$
B = \mu_0\,\frac{N}{\ell}\,I = \mu_0\, n I ,
$$
où $n = \dfrac{N}{\ell}$ est le nombre de tours par unité de longueur. Cette formule découle de la loi Ampère. La direction du champ interne suit la même règle que pour la boucle. Comme un aimant à barres, le solénoïde a un pôle nord à une extrémité et un pôle sud à l’autre.

Un solénoïde peut produire un champ magnétique uniforme de norme connue en laboratoire. Par exemple, $400$ tourne la plaie sur une longueur de $20\,\mathrm{cm}$ donne $n = 2.0 \cdot 10^{3}$ tours par mètre. Avec $I = 2.5\,\mathrm{A}$, le champ à l’intérieur est $B = 4\pi \cdot 10^{-7} \cdot 2.0 \cdot 10^{3} \cdot 2.5\,\mathrm{T} \approx 6.3 \cdot 10^{-3}\,\mathrm{T}$.
:::

## Force entre deux fils parallèles et définition de l’ampère<span id="force-entre-deux-fils-parallèles-et-la-définition-de-lampère"></span>

:::richiamo{titolo="Force magnétique exercée sur un fil rectiligne"}
Un fil droit de longueur $\ell$ transportant le courant $I$ dans un champ magnétique uniforme $\vec{B}$ subit la force $\vec{F} = I\,\vec{\ell} \times \vec{B}$, où $\vec{\ell}$ a une norme $\ell$ et pointe dans la direction du courant. Si le fil est perpendiculaire au champ, la force a une norme $F = I \ell B$.
:::

::::teorema{#forza-tra-fili titolo="Force entre deux fils parallèles"}
Deux fils parallèles, infiniment longs, droits, à distance $d$ séparés dans un vide transportent des courants $I_1$ et $I_2$. Une section de longueur $\ell$ de chaque fil subit une force perpendiculaire aux fils, de norme
$$
F = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
La force est de **attractive** si les courants s’écoulent dans la même direction et de **répulsif** s’ils se écoulent dans des directions opposées. Les forces sur les deux fils ont des grandeurs égales et des directions opposées, comme l’exige la troisième loi de Newton.

Par exemple, deux fils $5.0\,\mathrm{cm}$ séparés transportent des courants $10\,\mathrm{A}$ et $20\,\mathrm{A}$. La force exercée par chaque fil sur un segment de longueur $2.0\,\mathrm{m}$ de l’autre est
$$
F = \frac{4\pi \cdot 10^{-7} \cdot 10 \cdot 20 \cdot 2.0}{2\pi \cdot 0.050}\,\mathrm{N} = 1.6 \cdot 10^{-3}\,\mathrm{N} .
$$

::grafico{assi=0 uguale=1 linee="3.680,3.000 3.670,3.050 3.642,3.092 3.600,3.120 3.550,3.130 3.500,3.120 3.458,3.092 3.430,3.050 3.420,3.000 3.430,2.950 3.458,2.908 3.500,2.880 3.550,2.870 3.600,2.880 3.642,2.908 3.670,2.950 3.680,3.000;3.458,2.908 3.642,3.092;3.458,3.092 3.642,2.908;0,0 0,4;3,0 3,4" vettori="0,0.4,0,1.4,I₁;3,0.4,3,1.4,I₂;0,2.2,0.9,2.2,F;3,2.2,2.1,2.2,F" segmenti="0,3.7,3,3.7" punti="0,2.2,pieno;3,2.2,pieno" etichette="1.42,3.85,d;3.8,3.25,B₁" xmin=-1 xmax=4.4 ymin=-0.3 ymax=4.2 titolo="Deux fils parallèles transportant du courant dans la même direction. Au deuxième fil, le champ $\vec{B}_1$ des premiers points de fil dans la page ($\otimes$), et les deux forces sont attrayants"}

:::dimostrazione
Calculer d’abord le champ du premier fil à la position du second fil. Ensuite, appliquez la formule pour la force sur un fil droit sur le second fil.

Selon la loi Biot–Savart, à chaque point du fil $2$, le champ produit par le fil $1$ a une norme
$$
B_1 = \frac{\mu_0 I_1}{2\pi d} .
$$
Chaque point du fil $2$ est la même distance $d$ du fil $1$, de sorte que la norme de $B_1$ est constante le long du fil $2$. Les lignes de champ de fil $1$ sont des cercles centrés sur le fil $1$. $\vec{B}_1$ est donc perpendiculaire au fil $2$ et pointe dans la même direction à chaque point le long de celui-ci. Le fil $2$ est donc dans un champ uniforme perpendiculaire à lui, et la force sur une section de longueur $\ell$ a une norme
$$
F = I_2\,\ell\,B_1 = I_2\,\ell\,\frac{\mu_0 I_1}{2\pi d} = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
Pour trouver la direction, considérez la figure, les deux courants coulant vers le haut. Par la règle de droite, le champ de fil $1$ au fil $2$ pointe dans la page. Le produit $\vec{\ell} \times \vec{B}_1$, avec $\vec{\ell}$ vers le haut et $\vec{B}_1$ dans la page, pointe à gauche, vers le fil $1$, donc la force est attrayante. Si $I_2$ se déplace dans la direction opposée, le vecteur $\vec{\ell}$ s’inverse, et la force, qui devient répulsive.
:::
::::

:::definizione{#definizione-ampere titolo="Définition de l’ampère"}
Jusqu’en 2019, le **Ampère** était défini en termes de force entre deux fils parallèles. Selon cette définition, un ampère est le courant constant qui, s’il est maintenu en deux fils parallèles infiniment longs, droits et de section transversale négligeable, placés séparément $1\,\mathrm{m}$ dans un vide, produit une force de $2 \cdot 10^{-7}\,\mathrm{N}$ entre les fils pour chaque mètre de longueur. La valeur peut être vérifiée en utilisant la formule de la force entre les fils :
$$
\frac{F}{\ell} = \frac{4\pi \cdot 10^{-7} \cdot 1 \cdot 1}{2\pi \cdot 1}\,\mathrm{N/m} = 2 \cdot 10^{-7}\,\mathrm{N/m} .
$$
Cette définition a associé l’unité de mesure du courant à des mesures mécaniques de force et de longueur, et le coulomb a donc été défini comme $1\,\mathrm{A\cdot s}$. Comme 2019, le Système international d’unités a attribué une valeur exacte à la charge élémentaire $e$, et un ampère correspond au passage d’environ $6.24 \cdot 10^{18}$ charges élémentaires par seconde. La valeur de $\mu_0$ reste de $4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ à moins d’une partie par milliard.
:::

## Flux magnétique et théorème de Gauss

:::definizione{#flusso-campo-magnetico titolo="Flux magnétique"}
Considérer une surface $S$ et choisir l’une des deux directions normales. Diviser la surface en morceaux si petits que chacun peut être traité comme plat et le champ sur lui comme constant. Pour chaque pièce de la zone $\Delta S$, définissez le vecteur $\Delta\vec{S} = \Delta S\,\hat{n}$, où $\hat{n}$ est le vecteur unitaire perpendiculaire à la pièce et pointant dans la direction choisie. Le **flux magnétique** à $S$ est la somme des produits scalaires
$$
\Phi(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{S} = \sum B\,\Delta S \cos\theta ,
$$
où $\theta$ est l’angle entre $\vec{B}$ et $\hat{n}$ sur chaque pièce. L’unité est le **weber**, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$.

Si la surface est plate, avec la surface $S$, et le champ est uniforme, tous les termes de la somme ont le même $\theta$, donc
$$
\Phi(\vec{B}) = B S \cos\theta .
$$
Le flux est le plus grand lorsque le champ est perpendiculaire à la surface ($\theta = 0^\circ$), zéro lorsque le champ est parallèle à la surface ($\theta = 90^\circ$), et négatif lorsque le champ traverse la surface dans la direction opposée à la normale. Pour un carré de côté $10\,\mathrm{cm}$ dans un champ uniforme de $0.20\,\mathrm{T}$, avec $\theta = 60^\circ$, le flux est $\Phi(\vec{B}) = 0.20 \cdot 0.010 \cdot \cos 60^\circ\,\mathrm{Wb} = 1.0 \cdot 10^{-3}\,\mathrm{Wb}$. Les changements de flux donnent lieu à des courants induits, qui sont étudiés dans le chapitre sur l’induction électromagnétique.

::grafico{assi=0 uguale=1 unicolore=1 linee="2.5,0.6 3.7,3.4" vettori="-0.5,0.6,1.3,0.6;-0.5,1.6,1.3,1.6,B;-0.5,2.6,1.3,2.6;-0.5,3.6,1.3,3.6;3.100,2.000,4.295,1.488,n̂" segmenti="3.100,2.000,4.7,2.000" punti="3.100,2.000,pieno" etichette="4.25,1.82,θ;2.2,3.2,S" xmin=-0.8 xmax=5 ymin=0.2 ymax=4 titolo="Surface plane $S$ vue bord-on dans un champ uniforme $\vec{B}$. Le flux est $\Phi(\vec{B}) = B S \cos\theta$, où $\theta$ est l’angle entre $\vec{B}$ et l’unité normale $\hat{n}$"}

:::

:::attenzione
Flux et champ sont des quantités différentes. Le champ est un vecteur défini à chaque point et mesuré dans teslas. Flux est un nombre associé à une surface et mesuré dans les webers. Deux boucles dans le même champ uniforme de $0.20\,\mathrm{T}$, perpendiculaires au champ et avec les zones $0.010\,\mathrm{m^2}$ et $0.040\,\mathrm{m^2}$, ont des flux différents, $2.0 \cdot 10^{-3}\,\mathrm{Wb}$ et $8.0 \cdot 10^{-3}\,\mathrm{Wb}$. Une boucle parallèle au même champ a un flux zéro même si le champ à ses points a une norme $0.20\,\mathrm{T}$.
:::

:::teorema{#teorema-gauss-magnetismo titolo="Théorème de Gauss pour le champ magnétique"}
Pour une surface fermée, la normale est choisie pour pointer vers l’extérieur. Le flux du champ magnétique à travers la surface fermée *n’importe lequel* est nul :
$$
\Phi_{S}(\vec{B}) = 0 .
$$
C’est une loi expérimentale et l’un des principes de l’électromagnétisme. Pour le champ électrique, la loi Gauss’donne $\Phi(\vec{E}) = \dfrac{Q}{\varepsilon_0}$, où $Q$ est la charge fermée par la surface. La loi du champ magnétique a la même forme avec $0$ sur la droite. Il indique donc qu’aucune surface fermée ne renferme de sources de champ magnétique analogues à des charges électriques.

La loi aide à déterminer quels champs magnétiques sont possibles. Par exemple, un cube de côté $5.0\,\mathrm{cm}$ est placé dans un champ uniforme de $0.30\,\mathrm{T}$ perpendiculaire à deux de ses faces. Le flux à travers la face où le champ entre est $-0.30 \cdot 0.050^2\,\mathrm{Wb} = -7.5 \cdot 10^{-4}\,\mathrm{Wb}$, et le flux à travers la face opposée est $+7.5 \cdot 10^{-4}\,\mathrm{Wb}$. Les quatre autres faces sont parallèles au champ, donc le flux à travers elles est zéro. La somme est donc zéro, comme la loi le prévoit.
:::

:::osservazione{#assenza-monopoli titolo="Absence de monopoles magnétiques"}
Les lignes électriques de champ commencent sur des charges positives et se terminent sur des charges négatives. Une charge magnétique isolée, un pôle nord ou sud, serait appelée **monopole magnétique**. Le flux à travers une surface fermée qui le renferme serait non nul. La loi Gauss pour le magnétisme exprime le fait expérimental que les monopoles magnétiques n’ont jamais été observés. Par conséquent, les lignes de champ magnétique forment **boucles fermées**. Chaque droite qui laisse une surface fermée la rentre à un autre point. La rupture d’un aimant à barres en deux produit deux aimants, chacun avec ses propres pôles nord et sud.
:::

## Circulation du champ magnétique et théorème d’Ampère

:::definizione{#circuitazione-campo-magnetico titolo="Circulation du champ magnétique"}
Considérer un chemin fermé $\gamma$ et choisir une direction autour. Diviser le chemin en segments si petits que chacun peut être traité comme droit et le champ le long de lui comme constant. Associer avec chaque segment un vecteur de déplacement $\Delta\vec{\ell}$ tangent au chemin et pointant dans la direction choisie. La **circulation** du champ magnétique autour de $\gamma$ est la somme des produits scalaires
$$
\Gamma_\gamma(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{\ell} = \sum B\,\Delta\ell \cos\alpha ,
$$
où $\alpha$ est l’angle entre $\vec{B}$ et $\Delta\vec{\ell}$ sur chaque segment. L’unité est $\mathrm{T\cdot m}$.

Deux cas simples permettent un calcul direct. Sur les segments où $\vec{B}$ est perpendiculaire au chemin, la contribution est nulle parce que $\cos 90^\circ = 0$. Sur les segments où $\vec{B}$ est tangent au sentier, pointe dans la direction de la traversée, et a une ampleur constante, la contribution est $B$ fois la longueur du segment. Par exemple, dans un champ uniforme de $0.050\,\mathrm{T}$, considérez un carré de côté $20\,\mathrm{cm}$ avec deux côtés parallèles au champ. Le côté traversé dans la direction du champ contribue $0.050 \cdot 0.20\,\mathrm{T\cdot m} = 1.0 \cdot 10^{-2}\,\mathrm{T\cdot m}$, le côté opposé contribue $-1.0 \cdot 10^{-2}\,\mathrm{T\cdot m}$, et les deux autres contribuent zéro. La circulation est donc nulle.
:::

:::definizione{#correnti-concatenate titolo="Courants enlacés"}
Un courant est **jointe** par un chemin fermé $\gamma$ s’il traverse une surface délimitée par $\gamma$. Les courants qui passent en dehors du chemin ne sont pas fermés. Les signes des courants fermés découlent de la règle de droite. Avec vos doigts enroulés dans la direction de la traversée de $\gamma$, vos points du pouce dans la direction des courants sont considérés comme positifs. Pour un chemin dans le plan de la page traversé dans le sens antihoraire, les courants sortant de la page sont positifs et les courants entrant dans la page sont négatifs.

Dans la figure, $I_1 = 3.0\,\mathrm{A}$ sort de la page, $I_2 = 5.0\,\mathrm{A}$ se jette dans la page, et $I_3$ se trouve en dehors du chemin. La somme des courants clos est donc $I_1 - I_2 = -2.0\,\mathrm{A}$.

::grafico{assi=0 uguale=1 punti="-1.2,0.4,pieno;4.4,1.5,pieno" curve="3*cos(t)+0.3*cos(2*t),2*sin(t)+0.2*sin(3*t),0,6.29" legenda=0 linee="-1.050,0.400 -1.061,0.457 -1.094,0.506 -1.143,0.539 -1.200,0.550 -1.257,0.539 -1.306,0.506 -1.339,0.457 -1.350,0.400 -1.339,0.343 -1.306,0.294 -1.257,0.261 -1.200,0.250 -1.143,0.261 -1.094,0.294 -1.061,0.343 -1.050,0.400;1.150,-0.500 1.139,-0.443 1.106,-0.394 1.057,-0.361 1.000,-0.350 0.943,-0.361 0.894,-0.394 0.861,-0.443 0.850,-0.500 0.861,-0.557 0.894,-0.606 0.943,-0.639 1.000,-0.650 1.057,-0.639 1.106,-0.606 1.139,-0.557 1.150,-0.500;0.894,-0.606 1.106,-0.394;0.894,-0.394 1.106,-0.606;4.550,1.500 4.539,1.557 4.506,1.606 4.457,1.639 4.400,1.650 4.343,1.639 4.294,1.606 4.261,1.557 4.250,1.500 4.261,1.443 4.294,1.394 4.343,1.361 4.400,1.350 4.457,1.361 4.506,1.394 4.539,1.443 4.550,1.500" vettori="0.4,1.82,-0.5,1.82" etichette="-0.95,0.62,I₁;1.25,-0.3,I₂;4.65,1.7,I₃;2.55,2.0,γ" xmin=-3.6 xmax=5.4 ymin=-2.5 ymax=2.5 titolo="Le chemin $\gamma$ est traversé dans le sens antihoraire, de sorte que les courants sortant de la page ($\odot$) sont positifs. Les courants clos s’additionnent à $I_1 - I_2$, alors que $I_3$ est en dehors du chemin"}

:::

:::teorema{#teorema-di-ampere titolo="Théorème d’Ampère"}
Pour les courants qui sont constants dans le temps, la circulation du champ magnétique autour de n’importe quel chemin fermé $\gamma$ équivaut à $\mu_0$ fois la somme des courants enfermés par $\gamma$ :
$$
\Gamma_\gamma(\vec{B}) = \mu_0 \sum I_{\text{enc}} .
$$
Une dérivation générale de la loi Biot–Savart utilise des outils étudiés au niveau universitaire. Pour un fil droit, la loi peut être vérifiée par un calcul direct.

La loi donne la circulation sans exiger le champ à chaque point. Pour un chemin qui contient les courants $I_1 = 3.0\,\mathrm{A}$ de la page et $I_2 = 5.0\,\mathrm{A}$ dans la page, le résultat est
$$
\Gamma_\gamma(\vec{B}) = 4\pi \cdot 10^{-7} \cdot (3.0 - 5.0)\,\mathrm{T\cdot m} \approx -2.5 \cdot 10^{-6}\,\mathrm{T\cdot m} ,
$$
et le courant $I_3$ n’intervient pas, bien que son champ soit non nul en certains points de $\gamma$. Lorsqu’il y a suffisamment de symétrie, la loi donne aussi le champ lui-même, comme dans un solénoïde, un fil épais, ou un toroïde.
:::

::::teorema{#verifica-ampere-filo titolo="Circulation autour d’un fil rectiligne"}
Soit $\gamma$ soit un cercle de rayon $r$ centré sur un fil droit infiniment long portant le courant $I$. Le plan du cercle est perpendiculaire au fil. Traverser le cercle dans la direction donnée par la règle de droite. Alors
$$
\Gamma_\gamma(\vec{B}) = \mu_0 I ,
$$
pour tout rayon $r$. C’est le résultat prévu par le théorème d’Ampère, car seul le courant $I$, compté positivement, traverse le disque délimité par le cercle. Avec $I = 10\,\mathrm{A}$, la circulation est de $4\pi \cdot 10^{-7} \cdot 10\,\mathrm{T\cdot m} \approx 1.3 \cdot 10^{-5}\,\mathrm{T\cdot m}$ pour un cercle de rayon $1\,\mathrm{cm}$ et un de rayon $1\,\mathrm{m}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno" linee="0.150,0.000 0.139,0.057 0.106,0.106 0.057,0.139 0.000,0.150 -0.057,0.139 -0.106,0.106 -0.139,0.057 -0.150,0.000 -0.139,-0.057 -0.106,-0.106 -0.057,-0.139 -0.000,-0.150 0.057,-0.139 0.106,-0.106 0.139,-0.057 0.150,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000" segmenti="0,0,1.414,1.414" vettori="0,2,-1.1,2,B;-1.414,-1.414,-0.85,-1.98,Δℓ" etichette="0.25,-0.35,I;0.55,0.95,r" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 titolo="Cercle de rayon $r$ centré sur le fil et parcouru dans le sens antihoraire. À chaque point, $\vec{B}$ est tangent au cercle et pointe dans la même direction que $\Delta\vec{\ell}$, donc $\Gamma(\vec{B}) = B \cdot 2\pi r$"}

:::dimostrazione
Le champ est tangent au cercle partout et a la même norme tout au long. La somme définissant la circulation se réduit donc à un produit.

Par la loi Biot–Savart, les lignes de champ sont centrées sur le fil. Ainsi, à chaque point de $\gamma$, le champ est tangent à $\gamma$. Le cercle est traversé dans la direction des lignes de champ, de sorte que chaque $\Delta\vec{\ell}$ pointe dans la même direction que $\vec{B}$ et $\cos\alpha = 1$. Chaque point de $\gamma$ est une distance $r$ du fil, de sorte que la norme $B = \dfrac{\mu_0 I}{2\pi r}$ du champ est la même partout sur le cercle et peut être calculée hors de la somme :
$$
\Gamma_\gamma(\vec{B}) = \sum B\,\Delta\ell = B \sum \Delta\ell = B \cdot 2\pi r .
$$
Les longueurs des segments s’additionnent à la circonférence, $2\pi r$. Substituer la valeur de $B$ donne
$$
\Gamma_\gamma(\vec{B}) = \frac{\mu_0 I}{2\pi r} \cdot 2\pi r = \mu_0 I .
$$
Le rayon $r$ s’annule, de sorte que la circulation est indépendante de laquelle le cercle est choisi.
:::
::::

:::osservazione{#campo-non-conservativo titolo="Le champ magnétique est non conservateur"}
Le champ électrostatique a une circulation nulle autour de chaque chemin fermé. Il est donc conservateur et possède un potentiel. Le champ magnétique a une circulation non nulle autour des chemins qui enferment un courant net, comme le calcul du fil droit le montre. Ainsi, le champ magnétique **est non-conservateur** et aucune énergie potentielle ne peut être définie pour lui de la manière qu’il peut pour le champ électrostatique.
:::

## Application du théorème d’Ampère

::::teorema{#campo-solenoide titolo="Champ à l’intérieur d’un solénoïde"}
Considérer un très long solénoïde avec $n$ tours par unité de longueur de courant de transport $I$. Comme le montrent les mesures, loin des extrémités, le champ intérieur peut être pris comme uniforme et parallèle à l’axe, et le champ extérieur comme négligeable. La norme du champ interne est alors
$$
B = \mu_0\, n I .
$$
Le champ est indépendant du rayon du solénoïde et de la position à l’intérieur.

::grafico{assi=0 uguale=1 punti="0.250,1.000,pieno;0.750,1.000,pieno;1.250,1.000,pieno;1.750,1.000,pieno;2.250,1.000,pieno;2.750,1.000,pieno;3.250,1.000,pieno;3.750,1.000,pieno" linee="0.380,1.000 0.370,1.050 0.342,1.092 0.300,1.120 0.250,1.130 0.200,1.120 0.158,1.092 0.130,1.050 0.120,1.000 0.130,0.950 0.158,0.908 0.200,0.880 0.250,0.870 0.300,0.880 0.342,0.908 0.370,0.950 0.380,1.000;0.380,-1.000 0.370,-0.950 0.342,-0.908 0.300,-0.880 0.250,-0.870 0.200,-0.880 0.158,-0.908 0.130,-0.950 0.120,-1.000 0.130,-1.050 0.158,-1.092 0.200,-1.120 0.250,-1.130 0.300,-1.120 0.342,-1.092 0.370,-1.050 0.380,-1.000;0.158,-1.092 0.342,-0.908;0.158,-0.908 0.342,-1.092;0.880,1.000 0.870,1.050 0.842,1.092 0.800,1.120 0.750,1.130 0.700,1.120 0.658,1.092 0.630,1.050 0.620,1.000 0.630,0.950 0.658,0.908 0.700,0.880 0.750,0.870 0.800,0.880 0.842,0.908 0.870,0.950 0.880,1.000;0.880,-1.000 0.870,-0.950 0.842,-0.908 0.800,-0.880 0.750,-0.870 0.700,-0.880 0.658,-0.908 0.630,-0.950 0.620,-1.000 0.630,-1.050 0.658,-1.092 0.700,-1.120 0.750,-1.130 0.800,-1.120 0.842,-1.092 0.870,-1.050 0.880,-1.000;0.658,-1.092 0.842,-0.908;0.658,-0.908 0.842,-1.092;1.380,1.000 1.370,1.050 1.342,1.092 1.300,1.120 1.250,1.130 1.200,1.120 1.158,1.092 1.130,1.050 1.120,1.000 1.130,0.950 1.158,0.908 1.200,0.880 1.250,0.870 1.300,0.880 1.342,0.908 1.370,0.950 1.380,1.000;1.380,-1.000 1.370,-0.950 1.342,-0.908 1.300,-0.880 1.250,-0.870 1.200,-0.880 1.158,-0.908 1.130,-0.950 1.120,-1.000 1.130,-1.050 1.158,-1.092 1.200,-1.120 1.250,-1.130 1.300,-1.120 1.342,-1.092 1.370,-1.050 1.380,-1.000;1.158,-1.092 1.342,-0.908;1.158,-0.908 1.342,-1.092;1.880,1.000 1.870,1.050 1.842,1.092 1.800,1.120 1.750,1.130 1.700,1.120 1.658,1.092 1.630,1.050 1.620,1.000 1.630,0.950 1.658,0.908 1.700,0.880 1.750,0.870 1.800,0.880 1.842,0.908 1.870,0.950 1.880,1.000;1.880,-1.000 1.870,-0.950 1.842,-0.908 1.800,-0.880 1.750,-0.870 1.700,-0.880 1.658,-0.908 1.630,-0.950 1.620,-1.000 1.630,-1.050 1.658,-1.092 1.700,-1.120 1.750,-1.130 1.800,-1.120 1.842,-1.092 1.870,-1.050 1.880,-1.000;1.658,-1.092 1.842,-0.908;1.658,-0.908 1.842,-1.092;2.380,1.000 2.370,1.050 2.342,1.092 2.300,1.120 2.250,1.130 2.200,1.120 2.158,1.092 2.130,1.050 2.120,1.000 2.130,0.950 2.158,0.908 2.200,0.880 2.250,0.870 2.300,0.880 2.342,0.908 2.370,0.950 2.380,1.000;2.380,-1.000 2.370,-0.950 2.342,-0.908 2.300,-0.880 2.250,-0.870 2.200,-0.880 2.158,-0.908 2.130,-0.950 2.120,-1.000 2.130,-1.050 2.158,-1.092 2.200,-1.120 2.250,-1.130 2.300,-1.120 2.342,-1.092 2.370,-1.050 2.380,-1.000;2.158,-1.092 2.342,-0.908;2.158,-0.908 2.342,-1.092;2.880,1.000 2.870,1.050 2.842,1.092 2.800,1.120 2.750,1.130 2.700,1.120 2.658,1.092 2.630,1.050 2.620,1.000 2.630,0.950 2.658,0.908 2.700,0.880 2.750,0.870 2.800,0.880 2.842,0.908 2.870,0.950 2.880,1.000;2.880,-1.000 2.870,-0.950 2.842,-0.908 2.800,-0.880 2.750,-0.870 2.700,-0.880 2.658,-0.908 2.630,-0.950 2.620,-1.000 2.630,-1.050 2.658,-1.092 2.700,-1.120 2.750,-1.130 2.800,-1.120 2.842,-1.092 2.870,-1.050 2.880,-1.000;2.658,-1.092 2.842,-0.908;2.658,-0.908 2.842,-1.092;3.380,1.000 3.370,1.050 3.342,1.092 3.300,1.120 3.250,1.130 3.200,1.120 3.158,1.092 3.130,1.050 3.120,1.000 3.130,0.950 3.158,0.908 3.200,0.880 3.250,0.870 3.300,0.880 3.342,0.908 3.370,0.950 3.380,1.000;3.380,-1.000 3.370,-0.950 3.342,-0.908 3.300,-0.880 3.250,-0.870 3.200,-0.880 3.158,-0.908 3.130,-0.950 3.120,-1.000 3.130,-1.050 3.158,-1.092 3.200,-1.120 3.250,-1.130 3.300,-1.120 3.342,-1.092 3.370,-1.050 3.380,-1.000;3.158,-1.092 3.342,-0.908;3.158,-0.908 3.342,-1.092;3.880,1.000 3.870,1.050 3.842,1.092 3.800,1.120 3.750,1.130 3.700,1.120 3.658,1.092 3.630,1.050 3.620,1.000 3.630,0.950 3.658,0.908 3.700,0.880 3.750,0.870 3.800,0.880 3.842,0.908 3.870,0.950 3.880,1.000;3.880,-1.000 3.870,-0.950 3.842,-0.908 3.800,-0.880 3.750,-0.870 3.700,-0.880 3.658,-0.908 3.630,-0.950 3.620,-1.000 3.630,-1.050 3.658,-1.092 3.700,-1.120 3.750,-1.130 3.800,-1.120 3.842,-1.092 3.870,-1.050 3.880,-1.000;3.658,-1.092 3.842,-0.908;3.658,-0.908 3.842,-1.092" segmenti="1,0.35,3,0.35;3,0.35,3,1.9;3,1.9,1,1.9;1,1.9,1,0.35" vettori="0.4,-0.45,3.6,-0.45,B" etichette="0.85,0.15,a;3.15,0.15,b;3.15,2.1,c;0.85,2.1,d;2.0,0.55,h" xmin=-0.3 xmax=4.3 ymin=-1.5 ymax=2.4 titolo="Une section transversale d’un solénoïde. Le courant dans les tours sort de la page en haut ($\odot$) et dans la page en bas ($\otimes$). Autour du rectangle $abcd$, seul le côté $ab$ à l’intérieur du solénoïde contribue à la circulation"}

:::dimostrazione
Appliquer la loi Ampère à un rectangle choisi de façon à ce qu’un seul côté contribue à la circulation.

Considérer le rectangle $abcd$ représenté dans la figure. Le côté $ab$, de la longueur $h$, est à l’intérieur du solénoïde et parallèle à l’axe. Le côté $cd$ est à l’extérieur, et les côtés $bc$ et $da$ sont perpendiculaires à l’axe. Traverser le rectangle dans la direction $a \to b \to c \to d$, qui suit le champ le long du côté $ab$. Nous calculons les quatre cotisations.

- Sur le côté $ab$, le champ est uniforme et pointe dans la même direction que $\Delta\vec{\ell}$, donc la contribution est $B h$.
- Sur les côtés $bc$ et $da$, le champ est perpendiculaire à $\Delta\vec{\ell}$ le long des portions à l’intérieur du solénoïde et zéro le long des portions à l’extérieur, de sorte que la contribution est zéro.
- Sur le côté $cd$, le champ est zéro, donc la contribution est zéro.

La circulation est donc $B h$. Les virages dans une longueur $h$ passent par le rectangle. Il y a des tours de ce genre $n h$, chacun portant $I$ courant hors de la page. Un courant hors de la page est positif pour la direction choisie de traversal, de sorte que la somme des courants joints est $n h I$. Par la loi Ampère,
$$
B h = \mu_0\, n h I ,
$$
et diviser par $h$ donne $B = \mu_0\, n I$.
:::
::::

::::teorema{#campo-filo-spesso titolo="Champ à l’intérieur et à l’extérieur d’un fil de section non négligeable"}
Un fil droit infiniment long avec une section circulaire de rayon $R$ porte un courant $I$ uniformément réparti sur la section transversale. A une distance $r$ de l’axe, le champ est tangent aux cercles centrés sur l’axe et a une norme
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi R^2} & 0 \leq r \leq R \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & r \geq R
\end{cases}
$$
En dehors du fil, le champ est le même que celui d’un fil mince le long de l’axe. À l’intérieur du fil, le champ est proportionnel à la distance de l’axe. Il est donc zéro sur l’axe et le plus grand à la surface. Pour un fil de rayon $2.0\,\mathrm{mm}$ portant $10\,\mathrm{A}$, le champ à la surface est $\dfrac{2 \cdot 10^{-7} \cdot 10}{2.0 \cdot 10^{-3}}\,\mathrm{T} = 1.0 \cdot 10^{-3}\,\mathrm{T}$. Aux distances $1.0\,\mathrm{mm}$ et $4.0\,\mathrm{mm}$ par rapport à l’axe, la norme est la même, $5.0 \cdot 10^{-4}\,\mathrm{T}$.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" punti="1,1,pieno" legenda="B(r)" nomi="r,B" xmin=0 xmax=4 ymin=0 ymax=1.3 titolo="Champ d’un fil épais en fonction de la distance par rapport à son axe, avec $r$ en unités de $R$ et $B$ en unités de $\dfrac{\mu_0 I}{2\pi R}$. Le champ augmente linéairement à l’intérieur du fil et diminue comme $\dfrac{1}{r}$ à l’extérieur"}

:::dimostrazione
Par symétrie, le champ du fil est tangent aux cercles centrés sur l’axe et a la même norme à tous les points sur un seul cercle. Appliquer la loi Ampère au cercle de rayon $r$, traversé dans la direction des lignes de champ. Comme dans le calcul du fil droit, la circulation est $B \cdot 2\pi r$.

Si $r \geq R$, le cercle contient la totalité du courant $I$, donc $B \cdot 2\pi r = \mu_0 I$ et $B = \dfrac{\mu_0 I}{2\pi r}$.

Si $r < R$, le cercle ne contient que le courant passant par le disque du rayon $r$. Le courant est réparti uniformément, de sorte que le rapport du courant fermé au courant total est égal au rapport de la surface $\pi r^2$ à la surface $\pi R^2$ :
$$
I_{\text{enc}} = I\,\frac{\pi r^2}{\pi R^2} = I\,\frac{r^2}{R^2} .
$$
Ampère, la loi donne alors
$$
B \cdot 2\pi r = \mu_0 I\,\frac{r^2}{R^2} ,
$$
et diviser par $2\pi r$ donne $B = \dfrac{\mu_0 I\, r}{2\pi R^2}$. Pour $r = R$, les deux expressions donnent la même valeur, $\dfrac{\mu_0 I}{2\pi R}$.
:::
::::

::::teorema{#campo-toroide titolo="Champ d’un tore"}
Un **toroïde** est un solénoïde plié dans un anneau, avec $N$ tourne la plaie autour du anneau portant le courant $I$. À l’intérieur de l’anneau, les lignes de champ sont centrées sur l’axe du toroïde. À une distance de $r$ de l’axe, le champ a une norme
$$
B = \frac{\mu_0 N I}{2\pi r} ;
$$
à l’extérieur de l’anneau, le champ est zéro. Le champ interne est non uniforme car il diminue du bord intérieur au bord extérieur. Pour un toroïde avec des tours $500$ portant $3.0\,\mathrm{A}$, le champ est $3.0 \cdot 10^{-3}\,\mathrm{T}$ à une distance $10\,\mathrm{cm}$ de l’axe et $2.5 \cdot 10^{-3}\,\mathrm{T}$ à une distance $12\,\mathrm{cm}$. Un toroïde limite le champ à une région fermée, sans pôles et sans champ à l’extérieur.

::grafico{assi=0 uguale=1 punti="1.848,0.765,pieno;0.765,1.848,pieno;-0.765,1.848,pieno;-1.848,0.765,pieno;-1.848,-0.765,pieno;-0.765,-1.848,pieno;0.765,-1.848,pieno;1.848,-0.765,pieno" linee="1.750,0.000 1.742,0.172 1.716,0.341 1.675,0.508 1.617,0.670 1.543,0.825 1.455,0.972 1.353,1.110 1.237,1.237 1.110,1.353 0.972,1.455 0.825,1.543 0.670,1.617 0.508,1.675 0.341,1.716 0.172,1.742 0.000,1.750 -0.172,1.742 -0.341,1.716 -0.508,1.675 -0.670,1.617 -0.825,1.543 -0.972,1.455 -1.110,1.353 -1.237,1.237 -1.353,1.110 -1.455,0.972 -1.543,0.825 -1.617,0.670 -1.675,0.508 -1.716,0.341 -1.742,0.172 -1.750,0.000 -1.742,-0.172 -1.716,-0.341 -1.675,-0.508 -1.617,-0.670 -1.543,-0.825 -1.455,-0.972 -1.353,-1.110 -1.237,-1.237 -1.110,-1.353 -0.972,-1.455 -0.825,-1.543 -0.670,-1.617 -0.508,-1.675 -0.341,-1.716 -0.172,-1.742 -0.000,-1.750 0.172,-1.742 0.341,-1.716 0.508,-1.675 0.670,-1.617 0.825,-1.543 0.972,-1.455 1.110,-1.353 1.237,-1.237 1.353,-1.110 1.455,-0.972 1.543,-0.825 1.617,-0.670 1.675,-0.508 1.716,-0.341 1.742,-0.172 1.750,-0.000;3.250,0.000 3.234,0.319 3.188,0.634 3.110,0.943 3.003,1.244 2.866,1.532 2.702,1.806 2.512,2.062 2.298,2.298 2.062,2.512 1.806,2.702 1.532,2.866 1.244,3.003 0.943,3.110 0.634,3.188 0.319,3.234 0.000,3.250 -0.319,3.234 -0.634,3.188 -0.943,3.110 -1.244,3.003 -1.532,2.866 -1.806,2.702 -2.062,2.512 -2.298,2.298 -2.512,2.062 -2.702,1.806 -2.866,1.532 -3.003,1.244 -3.110,0.943 -3.188,0.634 -3.234,0.319 -3.250,0.000 -3.234,-0.319 -3.188,-0.634 -3.110,-0.943 -3.003,-1.244 -2.866,-1.532 -2.702,-1.806 -2.512,-2.062 -2.298,-2.298 -2.062,-2.512 -1.806,-2.702 -1.532,-2.866 -1.244,-3.003 -0.943,-3.110 -0.634,-3.188 -0.319,-3.234 -0.000,-3.250 0.319,-3.234 0.634,-3.188 0.943,-3.110 1.244,-3.003 1.532,-2.866 1.806,-2.702 2.062,-2.512 2.298,-2.298 2.512,-2.062 2.702,-1.806 2.866,-1.532 3.003,-1.244 3.110,-0.943 3.188,-0.634 3.234,-0.319 3.250,-0.000;1.968,0.765 1.959,0.811 1.933,0.850 1.894,0.876 1.848,0.885 1.802,0.876 1.763,0.850 1.737,0.811 1.728,0.765 1.737,0.719 1.763,0.681 1.802,0.655 1.848,0.645 1.894,0.655 1.933,0.681 1.959,0.719 1.968,0.765;2.892,1.148 2.883,1.194 2.856,1.233 2.818,1.259 2.772,1.268 2.726,1.259 2.687,1.233 2.661,1.194 2.652,1.148 2.661,1.102 2.687,1.063 2.726,1.037 2.772,1.028 2.818,1.037 2.856,1.063 2.883,1.102 2.892,1.148;2.687,1.063 2.856,1.233;2.687,1.233 2.856,1.063;0.885,1.848 0.876,1.894 0.850,1.933 0.811,1.959 0.765,1.968 0.719,1.959 0.681,1.933 0.655,1.894 0.645,1.848 0.655,1.802 0.681,1.763 0.719,1.737 0.765,1.728 0.811,1.737 0.850,1.763 0.876,1.802 0.885,1.848;1.268,2.772 1.259,2.818 1.233,2.856 1.194,2.883 1.148,2.892 1.102,2.883 1.063,2.856 1.037,2.818 1.028,2.772 1.037,2.726 1.063,2.687 1.102,2.661 1.148,2.652 1.194,2.661 1.233,2.687 1.259,2.726 1.268,2.772;1.063,2.687 1.233,2.856;1.063,2.856 1.233,2.687;-0.645,1.848 -0.655,1.894 -0.681,1.933 -0.719,1.959 -0.765,1.968 -0.811,1.959 -0.850,1.933 -0.876,1.894 -0.885,1.848 -0.876,1.802 -0.850,1.763 -0.811,1.737 -0.765,1.728 -0.719,1.737 -0.681,1.763 -0.655,1.802 -0.645,1.848;-1.028,2.772 -1.037,2.818 -1.063,2.856 -1.102,2.883 -1.148,2.892 -1.194,2.883 -1.233,2.856 -1.259,2.818 -1.268,2.772 -1.259,2.726 -1.233,2.687 -1.194,2.661 -1.148,2.652 -1.102,2.661 -1.063,2.687 -1.037,2.726 -1.028,2.772;-1.233,2.687 -1.063,2.856;-1.233,2.856 -1.063,2.687;-1.728,0.765 -1.737,0.811 -1.763,0.850 -1.802,0.876 -1.848,0.885 -1.894,0.876 -1.933,0.850 -1.959,0.811 -1.968,0.765 -1.959,0.719 -1.933,0.681 -1.894,0.655 -1.848,0.645 -1.802,0.655 -1.763,0.681 -1.737,0.719 -1.728,0.765;-2.652,1.148 -2.661,1.194 -2.687,1.233 -2.726,1.259 -2.772,1.268 -2.818,1.259 -2.856,1.233 -2.883,1.194 -2.892,1.148 -2.883,1.102 -2.856,1.063 -2.818,1.037 -2.772,1.028 -2.726,1.037 -2.687,1.063 -2.661,1.102 -2.652,1.148;-2.856,1.063 -2.687,1.233;-2.856,1.233 -2.687,1.063;-1.728,-0.765 -1.737,-0.719 -1.763,-0.681 -1.802,-0.655 -1.848,-0.645 -1.894,-0.655 -1.933,-0.681 -1.959,-0.719 -1.968,-0.765 -1.959,-0.811 -1.933,-0.850 -1.894,-0.876 -1.848,-0.885 -1.802,-0.876 -1.763,-0.850 -1.737,-0.811 -1.728,-0.765;-2.652,-1.148 -2.661,-1.102 -2.687,-1.063 -2.726,-1.037 -2.772,-1.028 -2.818,-1.037 -2.856,-1.063 -2.883,-1.102 -2.892,-1.148 -2.883,-1.194 -2.856,-1.233 -2.818,-1.259 -2.772,-1.268 -2.726,-1.259 -2.687,-1.233 -2.661,-1.194 -2.652,-1.148;-2.856,-1.233 -2.687,-1.063;-2.856,-1.063 -2.687,-1.233;-0.645,-1.848 -0.655,-1.802 -0.681,-1.763 -0.719,-1.737 -0.765,-1.728 -0.811,-1.737 -0.850,-1.763 -0.876,-1.802 -0.885,-1.848 -0.876,-1.894 -0.850,-1.933 -0.811,-1.959 -0.765,-1.968 -0.719,-1.959 -0.681,-1.933 -0.655,-1.894 -0.645,-1.848;-1.028,-2.772 -1.037,-2.726 -1.063,-2.687 -1.102,-2.661 -1.148,-2.652 -1.194,-2.661 -1.233,-2.687 -1.259,-2.726 -1.268,-2.772 -1.259,-2.818 -1.233,-2.856 -1.194,-2.883 -1.148,-2.892 -1.102,-2.883 -1.063,-2.856 -1.037,-2.818 -1.028,-2.772;-1.233,-2.856 -1.063,-2.687;-1.233,-2.687 -1.063,-2.856;0.885,-1.848 0.876,-1.802 0.850,-1.763 0.811,-1.737 0.765,-1.728 0.719,-1.737 0.681,-1.763 0.655,-1.802 0.645,-1.848 0.655,-1.894 0.681,-1.933 0.719,-1.959 0.765,-1.968 0.811,-1.959 0.850,-1.933 0.876,-1.894 0.885,-1.848;1.268,-2.772 1.259,-2.726 1.233,-2.687 1.194,-2.661 1.148,-2.652 1.102,-2.661 1.063,-2.687 1.037,-2.726 1.028,-2.772 1.037,-2.818 1.063,-2.856 1.102,-2.883 1.148,-2.892 1.194,-2.883 1.233,-2.856 1.259,-2.818 1.268,-2.772;1.063,-2.856 1.233,-2.687;1.063,-2.687 1.233,-2.856;1.968,-0.765 1.959,-0.719 1.933,-0.681 1.894,-0.655 1.848,-0.645 1.802,-0.655 1.763,-0.681 1.737,-0.719 1.728,-0.765 1.737,-0.811 1.763,-0.850 1.802,-0.876 1.848,-0.885 1.894,-0.876 1.933,-0.850 1.959,-0.811 1.968,-0.765;2.892,-1.148 2.883,-1.102 2.856,-1.063 2.818,-1.037 2.772,-1.028 2.726,-1.037 2.687,-1.063 2.661,-1.102 2.652,-1.148 2.661,-1.194 2.687,-1.233 2.726,-1.259 2.772,-1.268 2.818,-1.259 2.856,-1.233 2.883,-1.194 2.892,-1.148;2.687,-1.233 2.856,-1.063;2.687,-1.063 2.856,-1.233" curve="2.5*cos(t),2.5*sin(t),0,6.29" legenda=0 vettori="-2.5,0,-2.5,-1.1,B" segmenti="0,0,1.768,1.768" etichette="0.7,1.15,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Toroïde vu d’en haut. Le courant dans les tours sort de la page au bord intérieur ($\odot$) et dans la page au bord extérieur ($\otimes$). Chaque tour passe une fois à travers la zone délimitée par le cercle coloré du rayon $r$"}

:::dimostrazione
Par la symétrie du toroïde, le champ a la même norme à chaque point sur un cercle centré sur son axe. Appliquer la loi Ampère au cercle de rayon $r$, traversé dans la direction des lignes de champ. La circulation est $B \cdot 2\pi r$.

- Si le cercle se trouve à l’intérieur de l’anneau, chaque tour passe une fois à travers le disque qu’il se lie, au bord intérieur, toujours dans la même direction. Le courant fermé est $N I$, donc $B \cdot 2\pi r = \mu_0 N I$ et $B = \dfrac{\mu_0 N I}{2\pi r}$.
- Si le cercle se trouve dans le trou central, aucun tour ne passe à travers le disque qu’il se limite, de sorte que le courant fermé et le champ sont tous deux zéro.
- Si le cercle se trouve à l’extérieur de l’anneau, chaque tour passe deux fois par le disque dans des directions opposées, une fois au bord intérieur et une fois au bord extérieur. Le courant fermé est $N I - N I = 0$ et le champ est zéro.
:::
::::

## Propriétés magnétiques des matériaux

:::osservazione{#correnti-microscopiche titolo="Hypothèse d’Ampère sur les courants microscopiques"}
Ampère a proposé que le magnétisme des matériaux soit dû à de minuscules courants circulaires dans la matière. Aujourd’hui, ces courants sont associés au mouvement des électrons dans les atomes, ce qui fait de chaque atome un petit dipôle magnétique comme une boucle de courant. Si les dipôles sont orientés au hasard, leurs champs s’annulent et le matériel ne produit aucun champ. Si un champ externe les aligne, leurs champs s’ajoutent et le matériel est dit **magnétisé**.
:::

:::definizione{#permeabilita-relativa titolo="Perméabilité magnétique relative"}
Remplissez un solénoïde d’un matériau. Soit $B_0$ soit le champ que ses tours produisent dans un vide, et que $B$ soit le champ mesuré avec le matériau à l’intérieur. Le **perméabilité magnétique relative** du matériau est le rapport
$$
\mu_r = \frac{B}{B_0} .
$$
Il est sans dimension et égal $1$ dans un vide. Le produit $\mu = \mu_r \mu_0$ est appelé la perméabilité magnétique absolue du matériau, et le champ dans le solénoïde rempli peut être écrit comme $B = \mu_r \mu_0\, n I$.

La perméabilité relative donne le facteur par lequel un matériau augmente ou diminue le champ produit par les courants. Par exemple, un solénoïde avec $1000$ tours par mètre transportant $0.40\,\mathrm{A}$ produit $B_0 = 4\pi \cdot 10^{-7} \cdot 1000 \cdot 0.40\,\mathrm{T} \approx 5.0 \cdot 10^{-4}\,\mathrm{T}$ dans un vide. Pour un noyau de fer dans ces conditions, $\mu_r = 1000$. Le champ augmente ensuite à environ $0.50\,\mathrm{T}$. Les électroaimants fonctionnent selon ce principe.
:::

:::definizione{#classi-materiali titolo="Matériaux diamagnétiques, paramagnétiques et ferromagnétiques"}
Les matériaux se répartissent en trois classes selon la valeur de $\mu_r$.

- Pour les matériaux **diamagnétiques**, $\mu_r$ est légèrement inférieur à $1$. Le champ intérieur est légèrement plus faible que $B_0$, et un aimant voisin repousse faiblement le matériau. Les matériaux diamagnétiques comprennent le cuivre, avec $\mu_r \approx 0.99999$, ainsi que l’eau et le bismuth.
- Pour les matériaux **paramagnétique**, $\mu_r$ est légèrement supérieur à $1$. Les dipôles atomiques s’alignent en partie sur le champ, bien que le mouvement thermique s’oppose à cet alignement. Un aimant voisin attire faiblement le matériau. L’aluminium, avec $\mu_r \approx 1.00002$, et l’oxygène sont paramagnétiques.
- Pour les matériaux **ferromagnétique**, $\mu_r$ est beaucoup plus grand que $1$, allant de quelques centaines à plusieurs dizaines de milliers. Un aimant les attire fortement. Le fer, le nickel, le cobalt et beaucoup de leurs alliages sont ferromagnétiques.

Dans les matériaux diamagnétiques et paramagnétiques, $\mu_r$ est si proche de $1$ que les calculs utilisent $\mu_0$, comme dans un vide. Par exemple, dans un solénoïde avec $B_0 = 5.0 \cdot 10^{-4}\,\mathrm{T}$, un noyau d’aluminium change le champ en $5.0001 \cdot 10^{-4}\,\mathrm{T}$, une différence qui ne peut être distinguée à deux chiffres significatifs.
:::

:::osservazione{#domini-temperatura-curie titolo="Domaines magnétiques et température de Curie"}
Dans un matériau ferromagnétique, les dipôles atomiques s’alignent spontanément dans de petites régions appelées **domaines magnétiques**. Sans champ externe, les domaines sont orientés au hasard et le matériau n’a pas d’aimant net. Un champ appliqué provoque la croissance des domaines alignés avec lui, de sorte que le matériau devient beaucoup plus fortement magnétisé qu’un matériau paramagnétique.

Au-dessus d’une température caractéristique, le mouvement thermique **Température de la curie** détruit l’alignement spontané des dipôles dans les domaines et le matériau devient paramagnétique. La température de Curie est d’environ $770\,^\circ\mathrm{C}$ pour le fer et d’environ $360\,^\circ\mathrm{C}$ pour le nickel. Un aimant en fer chauffé au-dessus de $770\,^\circ\mathrm{C}$ perd donc son magnétisation.
:::

:::osservazione{#ciclo-isteresi titolo="Cycle d’hystérésis"}
Dans les matériaux ferromagnétiques, $\mu_r$ n’est pas constant car le champ $B$ dans le matériau dépend à la fois de $B_0$ et de l’historique du matériau. Si $B_0$ est augmenté puis ramené à zéro, le champ à l’intérieur du matériau ne revient pas à zéro. Il reste un **champ rémanent** $B_r$. Un champ externe dans la direction opposée est nécessaire pour le ramener à zéro. Comme $B_0$ est varié aller et retour, le graphique de $B$ versus $B_0$ trace une courbe fermée appelée boucle d’hystérésis.

Les matériaux à large boucle et à grand champ rémanent, comme l’acier, sont utilisés pour les aimants permanents. Les matériaux à boucle étroite, comme le fer doux, sont facilement magnétisés et démagnétisés. Ils sont utilisés pour les noyaux d’électroaimants et de transformateurs, qui sont étudiés dans le chapitre sur le courant alternatif.

::grafico{f="tanh(1.4*(x-1));tanh(1.4*(x+1))" punti="0,0.885,pieno,Bᵣ;-1,0,pieno" nomi="B₀,B" legenda="B_0 \text{ croissante};B_0 \text{ décroissante}" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="Cycle d’hystérésis d’un matériau ferromagnétique, en unités arbitraires. Lorsque $B_0$ retourne à zéro, un champ rémanent $B_r$ reste. Seul un champ externe dans la direction opposée peut l’amener à zéro"}

:::
