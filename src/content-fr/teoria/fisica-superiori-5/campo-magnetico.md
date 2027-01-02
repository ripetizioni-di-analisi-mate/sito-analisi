---
titolo: "Champ magnétique et force de Lorentz"
sommario: "Caractériser les aimants et mesurer le champ magnétique grâce à la force exercée sur un fil parcouru par un courant. En déduire la force de Lorentz sur une charge en mouvement et expliquer pourquoi sa composante magnétique ne travaille pas. Relier le couple exercé sur une spire au fonctionnement du moteur électrique et de l’ampèremètre à cadre mobile."
---

## Aimants et lignes de champ

:::definizione{#magneti-e-poli titolo="Aimants et pôles magnétiques"}
Un **aimant** est un objet qui attire le fer, le nickel et le cobalt. Un aimant droit suspendu par son centre et libre de tourner dans un plan horizontal s’aligne suivant la direction nord-sud géographique. L’extrémité qui pointe vers le nord géographique est le **pôle nord** de l’aimant. L’autre extrémité est son **pôle sud**. En rapprochant deux aimants, on constate que les pôles de même nom se repoussent et que les pôles de noms opposés s’attirent.

Les pôles d’un aimant ne peuvent pas être séparés. Si l’on casse un aimant en deux, chaque moitié possède un pôle nord et un pôle sud. Il en va de même si l’on casse de nouveau les morceaux. À cet égard, les pôles magnétiques diffèrent des charges électriques, car une charge positive et une charge négative peuvent être séparées.
:::

:::definizione{#linee-di-campo titolo="Champ magnétique et lignes de champ"}
Un **champ magnétique** existe dans la région autour d’un aimant où un autre aimant éprouve une force. À tout moment, le champ magnétique est un vecteur $\vec{B}$. Sa direction est la direction dans laquelle une petite aiguille magnétique s’aligne, du pôle sud de l’aiguille à son pôle nord. La norme de $\vec{B}$ est définie en utilisant la force sur un fil porteur de courant, comme décrit dans la définition opérationnelle du champ magnétique.

Les **lignes de champ** sont des courbes orientées tangentes en tout point au vecteur $\vec{B}$. La limaille de fer permet de visualiser ces lignes, car chaque grain s’aligne sur le champ comme une minuscule aiguille aimantée. Plus les lignes sont rapprochées, plus le champ est intense. À l’extérieur d’un aimant, elles vont du pôle nord au pôle sud. À l’intérieur, elles reviennent du pôle sud au pôle nord. Les lignes du champ magnétique forment ainsi des **boucles fermées**, ce qui traduit le fait qu’on ne peut pas isoler un pôle magnétique.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="-1,-0.25 1,-0.25 1,0.25 -1,0.25" linee="1.01,0.04 1.28,0.1 1.55,0.17 1.82,0.24 2.09,0.31 2.36,0.39 2.63,0.47 2.9,0.55 3.16,0.64 3.39,0.71;-3.39,0.71 -3.13,0.62 -2.86,0.54 -2.59,0.45 -2.32,0.37 -2.05,0.3 -1.78,0.23 -1.51,0.16 -1.24,0.1 -1.01,0.04;1.01,-0.04 1.28,-0.1 1.55,-0.17 1.82,-0.24 2.09,-0.31 2.36,-0.39 2.63,-0.47 2.9,-0.55 3.16,-0.64 3.39,-0.71;-3.39,-0.71 -3.13,-0.62 -2.86,-0.54 -2.59,-0.45 -2.32,-0.37 -2.05,-0.3 -1.78,-0.23 -1.51,-0.16 -1.24,-0.1 -1.01,-0.04;1.01,0.12 1.25,0.27 1.48,0.42 1.71,0.58 1.93,0.76 2.14,0.94 2.35,1.13 2.55,1.32 2.74,1.53 2.92,1.74 3.09,1.96 3.27,2.19;-3.27,2.19 -3.1,1.97 -2.93,1.75 -2.74,1.54 -2.55,1.33 -2.36,1.13 -2.15,0.94 -1.94,0.76 -1.72,0.59 -1.49,0.43 -1.25,0.27 -1.01,0.12;1.01,-0.12 1.25,-0.27 1.48,-0.42 1.71,-0.58 1.93,-0.76 2.14,-0.94 2.35,-1.13 2.55,-1.32 2.74,-1.53 2.92,-1.74 3.09,-1.96 3.27,-2.19;-3.27,-2.19 -3.1,-1.97 -2.93,-1.75 -2.74,-1.54 -2.55,-1.33 -2.36,-1.13 -2.15,-0.94 -1.94,-0.76 -1.72,-0.59 -1.49,-0.43 -1.25,-0.27 -1.01,-0.12;0.97,0.26 1.12,0.49 1.25,0.74 1.35,1 1.43,1.27 1.48,1.55 1.51,1.83 1.49,2.2;-1.49,2.2 -1.51,1.92 -1.49,1.64 -1.45,1.36 -1.38,1.09 -1.28,0.83 -1.16,0.57 -0.97,0.26;0.97,-0.26 1.12,-0.49 1.25,-0.74 1.35,-1 1.43,-1.27 1.48,-1.55 1.51,-1.83 1.49,-2.2;-1.49,-2.2 -1.51,-1.92 -1.49,-1.64 -1.45,-1.36 -1.38,-1.09 -1.28,-0.83 -1.16,-0.57 -0.97,-0.26;0.82,0.26 0.82,0.54 0.78,0.82 0.69,1.08 0.54,1.32 0.33,1.49 0.06,1.57 -0.22,1.54 -0.46,1.41 -0.64,1.2 -0.76,0.94 -0.82,0.67 -0.83,0.39 -0.82,0.26;0.82,-0.26 0.82,-0.54 0.78,-0.82 0.69,-1.08 0.54,-1.32 0.33,-1.49 0.06,-1.57 -0.22,-1.54 -0.46,-1.41 -0.64,-1.2 -0.76,-0.94 -0.82,-0.67 -0.83,-0.39 -0.82,-0.26;0.65,0.26 0.48,0.48 0.26,0.65 -0.01,0.71 -0.28,0.64 -0.5,0.46 -0.65,0.26;0.65,-0.26 0.48,-0.48 0.26,-0.65 -0.01,-0.71 -0.28,-0.64 -0.5,-0.46 -0.65,-0.26" vettori="2.09,0.31,2.43,0.41;-2.32,0.37,-1.98,0.28;2.25,1.03,2.5,1.27;-2.25,1.04,-1.99,0.81;1.4,1.14,1.48,1.48;-1.42,1.22,-1.32,0.89;0.06,1.57,-0.29,1.53;0.12,0.7,-0.23,0.69;2.09,-0.31,2.43,-0.41;-2.32,-0.37,-1.98,-0.28;2.25,-1.03,2.5,-1.27;-2.25,-1.04,-1.99,-0.81;1.4,-1.14,1.48,-1.48;-1.42,-1.22,-1.32,-0.89;0.06,-1.57,-0.29,-1.53;0.12,-0.7,-0.23,-0.69" etichette="0.6,-0.08,N;-0.8,-0.08,S" xmin=-3.4 xmax=3.4 ymin=-2.2 ymax=2.2 titolo="Lignes de champ d’un aimant de barre. En dehors de l’aimant, ils courent du pôle nord $N$ au pôle sud $S$ et sont plus proches les uns des autres près des pôles, où le champ est plus fort"}

:::

:::osservazione{#campo-magnetico-terrestre titolo="Champ magnétique de la Terre"}
La Terre produit un champ magnétique semblable à celui d’un aimant à grande barre à l’intérieur. Le pôle nord d’une aiguille boussole est attiré par un pôle magnétique sud, ce qui explique pourquoi l’aiguille pointe vers le nord géographique. Le **pôle magnétique sud** de la Terre se trouve donc près de son pôle Nord géographique. L’axe magnétique est incliné par environ $10^\circ$ par rapport à l’axe de rotation, de sorte qu’une boussole ne pointe que vers le nord géographiquement.

À la surface de la Terre, la norme du champ varie d’environ $2.5 \cdot 10^{-5}\,\mathrm{T}$ à $6.5 \cdot 10^{-5}\,\mathrm{T}$, où $\mathrm{T}$ est le symbole de la tesla, l’unité du champ magnétique. En Italie, le champ est d’environ $4.5 \cdot 10^{-5}\,\mathrm{T}$ et n’est pas horizontal. Il pointe vers le nord et vers le bas, faisant un angle d’environ $55^\circ$ avec le plan horizontal. Cet angle est appelé le **inclinaison magnétique**. Une boussole s’aligne avec la composante horizontale du champ, car son aiguille tourne uniquement dans un plan horizontal.

::grafico{assi=0 uguale=1 unicolore=1 curve="cos(t),sin(t),0,6.29" segmenti="0,-1.7,0,1.7" linee="0.78,0.64 0.99,0.65 1.19,0.62 1.37,0.54 1.52,0.42 1.63,0.27 1.69,0.1 1.7,-0.07 1.64,-0.25 1.54,-0.4 1.4,-0.52 1.22,-0.61 1.02,-0.65 0.78,-0.64;-0.78,0.64 -0.99,0.65 -1.19,0.62 -1.37,0.54 -1.52,0.42 -1.63,0.27 -1.69,0.1 -1.7,-0.07 -1.64,-0.25 -1.54,-0.4 -1.4,-0.52 -1.22,-0.61 -1.02,-0.65 -0.78,-0.64;0.63,0.79 0.9,0.91 1.19,0.98 1.51,1 1.81,0.94 2.09,0.82 2.33,0.65 2.49,0.42 2.59,0.16 2.59,-0.11 2.52,-0.38 2.36,-0.61 2.14,-0.8 1.86,-0.93 1.56,-0.99 1.25,-0.99 0.94,-0.93 0.63,-0.79;-0.63,0.79 -0.9,0.91 -1.19,0.98 -1.51,1 -1.81,0.94 -2.09,0.82 -2.33,0.65 -2.49,0.42 -2.59,0.16 -2.59,-0.11 -2.52,-0.38 -2.36,-0.61 -2.14,-0.8 -1.86,-0.93 -1.56,-0.99 -1.25,-0.99 -0.94,-0.93 -0.63,-0.79;0.52,0.86 0.83,1.1 1.21,1.29 1.63,1.42 2.09,1.46 2.54,1.41 2.96,1.26 3.32,1.02 3.59,0.7 3.76,0.33 3.8,-0.07 3.72,-0.46 3.52,-0.81 3.21,-1.11 2.83,-1.32 2.39,-1.44 1.94,-1.46 1.49,-1.39 1.07,-1.23 0.72,-1.02 0.52,-0.86;-0.52,0.86 -0.83,1.1 -1.21,1.29 -1.63,1.42 -2.09,1.46 -2.54,1.41 -2.96,1.26 -3.32,1.02 -3.59,0.7 -3.76,0.33 -3.8,-0.07 -3.72,-0.46 -3.52,-0.81 -3.21,-1.11 -2.83,-1.32 -2.39,-1.44 -1.94,-1.46 -1.49,-1.39 -1.07,-1.23 -0.72,-1.02 -0.52,-0.86" vettori="1.7,-0.3,1.7,0.3;-1.7,-0.3,-1.7,0.3;2.6,-0.3,2.6,0.3;-2.6,-0.3,-2.6,0.3;3.8,-0.3,3.8,0.3;-3.8,-0.3,-3.8,0.3" etichette="0.12,1.55,Nord géographique;0.12,-1.75,Sud géographique" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="Les lignes de champ magnétique de la Terre, avec l’axe magnétique tracé le long de l’axe de rotation. En dehors de la Terre, le champ s’étend de l’hémisphère sud vers l’hémisphère nord, où se trouve le pôle magnétique sud."}

:::

:::osservazione{#versi-perpendicolari-al-foglio titolo="Vecteurs perpendiculaires à la page"}
Dans un diagramme bidimensionnel, un symbole représente un vecteur perpendiculaire à la page. Le symbole $\otimes$ indique un vecteur pointant **dans** la page et représente la queue d’une flèche qui se déplace loin du spectateur. Le symbole $\odot$ indique un vecteur pointant **hors** la page et représente l’extrémité d’une flèche approchante. Les mêmes symboles indiquent un courant entrant dans la page ou sortant de celle-ci. Un champ magnétique uniforme dirigé vers la page est donc dessiné comme une grille régulière de symboles $\otimes$ identiques, puisque le champ a la même norme et les mêmes points dans la même direction à chaque point.
:::

## Expériences d’Ørsted, de Faraday et d’Ampère

:::osservazione{#esperienza-oersted titolo="Expérience d’Ørsted"}
En 1820, Oersted a placé un fil droit au-dessus et parallèlement à une aiguille magnétique. Lorsque le courant circule dans le fil, l’aiguille tourne et tend à s’aligner perpendiculairement au fil. La réversation du courant fait tourner l’aiguille dans la direction opposée. Lorsque le courant s’arrête, l’aiguille retourne dans la direction nord-sud. L’expérience montre que **un courant électrique produit un champ magnétique**. Le champ produit par les courants est discuté dans le chapitre sur les sources des champs magnétiques.
:::

:::osservazione{#esperienza-faraday titolo="L’expérience de Faraday"}
En 1821, Faraday observa l’effet inverse. Un fil porteur de courant libre de se déplacer près d’un aimant éprouve une force. Dans son appareil, le fil tournait en continu autour d’un pôle d’un aimant. Un fil tendu entre les pôles d’un aimant en fer à cheval est poussé vers l’extérieur ou vers l’intérieur, selon la direction du courant. L’expérience montre que **un champ magnétique exerce une force sur un fil porteur de courant**. La définition opérationnelle du champ magnétique et la fonctionnement d’un moteur électrique dépendent de cette force.
:::

:::osservazione{#esperienza-ampere titolo="L’expérience d’Ampère"}
En 1820 également, Ampère étudie deux fils de courant droits, parallèles, placés à proximité. Les fils attirent lorsque les courants s’écoulent dans la même direction et repoussent lorsque les courants se écoulent dans des directions opposées. Si l’un ou l’autre fil ne transporte pas de courant, il n’y a pas de force. Cette expérience montre que deux courants interagissent même en l’absence d’aimants car chacun produit un champ magnétique qui agit sur l’autre.

Ces trois expériences montrent que les phénomènes magnétiques sont associés à des charges électriques mobiles. Ampère a proposé que le champ d’un aimant soit également produit par des courants circulant dans la matière à une échelle microscopique. La force entre deux fils parallèles est calculée dans le chapitre sur les sources de champs magnétiques, où elle est utilisée pour expliquer la définition historique de l’ampère.
:::

## Définition opérationnelle du champ magnétique

:::definizione{#campo-magnetico titolo="Définition opérationnelle du champ magnétique"}
Placer un segment droit de fils de longueur $\ell$ portant un courant $I$ en un point dans un champ magnétique. Mesurer la force sur le fil lorsque son orientation change. Les mesures donnent les résultats suivants.

- Il y a une direction dans laquelle la force est nulle. C’est la direction indiquée par une aiguille magnétique.
- Lorsque le fil est perpendiculaire à cette direction, l’intensité de la force atteint son maximum $F_{\max}$, et $F_{\max}$ est directement proportionnelle à la fois à $I$ et $\ell$.

Le rapport $\dfrac{F_{\max}}{I \ell}$ est donc indépendant du fil et mesure la résistance du champ à ce point. Le champ magnétique $\vec{B}$ est le vecteur qui pointe le long de l’aiguille magnétique dans la direction qu’il indique et qui a une norme
$$
B = \frac{F_{\max}}{I \ell} .
$$
Dans le Système international d’unités, le champ magnétique est mesuré en **teslas**, $1\,\mathrm{T} = 1\,\mathrm{N/(A\cdot m)}$. Un champ de $1\,\mathrm{T}$ exerce une force de $1\,\mathrm{N}$ sur un fil de longueur $1\,\mathrm{m}$ lorsque le fil porte un courant de $1\,\mathrm{A}$ et est perpendiculaire au champ. Par exemple, un fil de longueur $20\,\mathrm{cm}$ portant un courant de $3.0\,\mathrm{A}$ perpendiculaire au champ subit une force $0.36\,\mathrm{N}$. Par conséquent,
$$
B = \frac{0.36\,\mathrm{N}}{3.0\,\mathrm{A} \cdot 0.20\,\mathrm{m}} = 0.60\,\mathrm{T} .
$$
:::

:::esempio{titolo="Ordres de grandeur du champ magnétique"}
La Tesla est une grande unité. Le champ terrestre est d’environ $5 \cdot 10^{-5}\,\mathrm{T}$, un aimant de laboratoire produit des champs de l’ordre de $0.1\,\mathrm{T}$ près de ses pôles, et les aimants dans les scanners d’imagerie par résonance magnétique atteignent plusieurs teslas. Un fil de longueur $1.0\,\mathrm{m}$ transportant un courant de $10\,\mathrm{A}$ perpendiculaire au champ terrestre subit donc une force
$$
F = B I \ell = 5 \cdot 10^{-5} \cdot 10 \cdot 1.0\,\mathrm{N} = 5 \cdot 10^{-4}\,\mathrm{N} ,
$$
égal au poids d’un objet d’une masse d’environ $0.05\,\mathrm{g}$. Pour cette raison, les expériences en laboratoire utilisent des aimants ou des bobines qui produisent des champs des milliers de fois plus forts.
:::

## Force exercée sur un fil parcouru par un courant

:::richiamo{titolo="Produit vectoriel"}
Soient $\vec{a}$ et $\vec{b}$ soient deux vecteurs qui font un angle $\alpha$, avec $0 \leq \alpha \leq 180^\circ$. Le produit $\vec{a} \times \vec{b}$ est le vecteur perpendiculaire à $\vec{a}$ et $\vec{b}$, avec une norme $a\,b \sin\alpha$ et une direction données par la règle de droite. De plus, $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$ et le produit vectoriel sont nuls si les deux vecteurs sont parallèles.
:::

:::teorema{#forza-su-un-filo titolo="Force exercée sur un fil rectiligne"}
Un fil droit de longueur $\ell$ portant un courant $I$ dans un champ magnétique uniforme $\vec{B}$ subit une force
$$
\vec{F} = I\,\vec{\ell} \times \vec{B} ,
\qquad
F = I \ell B \sin\alpha ,
$$
où $\vec{\ell}$ est le vecteur de norme $\ell$ pointant le long du fil dans la direction du courant, et $\alpha$ est l’angle entre le fil et le champ. Cette loi expérimentale étend la définition opérationnelle du champ magnétique à un fil dans toute orientation. La force est perpendiculaire au fil et au champ. Il est zéro lorsque le fil est parallèle à $\vec{B}$ parce que $\sin 0^\circ = 0$, et il atteint son maximum, $I \ell B$, lorsque le fil est perpendiculaire à $\vec{B}$.

Cette loi donne la force sur chaque segment droit d’un circuit dans un champ uniforme. Par exemple, un fil de longueur $0.50\,\mathrm{m}$ transportant un courant de $2.0\,\mathrm{A}$ à un angle de $30^\circ$ à un champ de $0.20\,\mathrm{T}$ subit une force
$$
F = 2.0 \cdot 0.50 \cdot 0.20 \cdot \sin 30^\circ\,\mathrm{N} = 0.10\,\mathrm{N} .
$$

::grafico{assi=0 uguale=1 linee="-3,0 3,0" vettori="-1.6,0.3,-0.2,0.3,I;0.6,0,0.6,1.6,F" etichette="-2.7,-1.9,⊗;-2.7,-0.9,⊗;-2.7,1.1,⊗;-2.7,2.1,⊗;-1.7,-1.9,⊗;-1.7,-0.9,⊗;-1.7,1.1,⊗;-1.7,2.1,⊗;-0.6,-1.9,⊗;-0.6,-0.9,⊗;-0.6,1.1,⊗;-0.6,2.1,⊗;0.4,-1.9,⊗;0.4,-0.9,⊗;1.4,-1.9,⊗;1.4,-0.9,⊗;1.4,1.1,⊗;1.4,2.1,⊗;2.4,-1.9,⊗;2.4,-0.9,⊗;2.4,1.1,⊗;2.4,2.1,⊗" xmin=-3.2 xmax=3.2 ymin=-2.2 ymax=2.4 titolo="Fil portant $I$ courant à droite dans un champ uniforme dirigé vers la page ($\otimes$). La force $\vec{F} = I\,\vec{\ell} \times \vec{B}$ est perpendiculaire au fil et pointe vers le haut"}

:::

:::osservazione{#regola-mano-destra titolo="Règle de la main droite"}
Pour déterminer la direction de $\vec{\ell} \times \vec{B}$, ouvrez votre main droite. Pointez votre pouce dans la direction du courant et vos doigts dans la direction du champ. La force se dirige vers l’extérieur, perpendiculaire à votre paume. Dans le diagramme du fil, le courant s’écoule vers la droite et le champ pointe dans la page. Avec votre pouce pointant à droite et vos doigts pointant dans la page, votre paume se dresse, donc la force pointe vers le haut. Le renversement du courant ou du champ inverse la force. Le renversement des deux laisse la force inchangée.
:::

:::attenzione
La force magnétique sur un fil est perpendiculaire au champ. Cela la distingue de la force électrique sur une charge positive, qui pointe le long du champ électrique. Par exemple, un fil horizontal transportant un courant vers l’est dans un champ nord connaît une force verticale ascendante et *aucune* force dans la direction nord-sud.
:::

## Force de Lorentz

:::richiamo{titolo="Courant électrique"}
Si une charge $\Delta q$ traverse une section transversale d’un conducteur dans un intervalle de temps $\Delta t$, le courant est $I = \dfrac{\Delta q}{\Delta t}$. La direction du courant est la direction dans laquelle les charges positives se déplacent, en face du mouvement des électrons.
:::

::::teorema{#forza-di-lorentz titolo="Force de Lorentz"}
Une charge ponctuelle $q$ se déplaçant avec la vitesse $\vec{v}$ dans un champ magnétique $\vec{B}$ subit une force
$$
\vec{F} = q\,\vec{v} \times \vec{B} ,
\qquad
F = |q|\,v B \sin\alpha ,
$$
où $\alpha$ est l’angle entre $\vec{v}$ et $\vec{B}$. Cette force s’appelle la **Force de Lorentz**. Elle est perpendiculaire à la vitesse et au champ. Il est zéro pour une charge au repos ou se déplaçant parallèlement à $\vec{B}$. Il atteint sa norme maximale, $|q|\,vB$, lorsque la vitesse est perpendiculaire au champ. Pour une charge positive, la règle de droite donne la direction, le pouce pointant le long de $\vec{v}$. Pour une charge négative, la force pointe dans la direction opposée.

La force de Lorentz décrit le mouvement des particules chargées dans les champs magnétiques, comme il est question dans le chapitre sur le mouvement des charges dans les champs électriques et magnétiques. Par exemple, un proton qui voyage à $3.0 \cdot 10^5\,\mathrm{m/s}$ perpendiculairement à un champ de $0.40\,\mathrm{T}$ éprouve une force
$$
F = e v B = 1.60 \cdot 10^{-19} \cdot 3.0 \cdot 10^5 \cdot 0.40\,\mathrm{N} = 1.9 \cdot 10^{-14}\,\mathrm{N} ,
$$
avec $e = 1.60 \cdot 10^{-19}\,\mathrm{C}$.

:::dimostrazione
L’idée est d’exprimer la force sur le fil comme la somme des forces sur les charges qui passent par lui. Considérer un segment de fil de longueur $\ell$ perpendiculaire au champ. Il contient des porteurs de charge $N$ $q > 0$, tous se déplaçant le long du fil avec la vitesse $v$.

Un transporteur prend un temps $\Delta t = \dfrac{\ell}{v}$ pour parcourir la longueur du segment. Pendant ce temps, tous les transporteurs $N$ du segment traversent la section transversale à son extrémité, de sorte qu’une charge $\Delta q = N q$ passe. La définition du courant donne donc
$$
I = \frac{\Delta q}{\Delta t} = \frac{N q}{\dfrac{\ell}{v}} = \frac{N q v}{\ell} ,
\qquad
\text{c’est-à-dire}
\qquad
I \ell = N q v .
$$
Par la loi pour la **force sur un fil droit**, le segment subit une force $F = I \ell B = N q v B$. C’est la somme des forces sur les porteurs $N$. Comme ces forces sont égales, chaque porteur éprouve une force
$$
\frac{F}{N} = q v B .
$$
Si le fil fait un angle $\alpha$ avec le champ, le même calcul avec $F = I \ell B \sin\alpha$ donne $q v B \sin\alpha$. Les directions sont également d’accord car la vitesse des porteurs positifs pointe dans la direction du courant. Par conséquent, $I\,\vec{\ell} = N q\,\vec{v}$, et la force exercée sur un seul transporteur est $\dfrac{1}{N}\,I\,\vec{\ell} \times \vec{B} = q\,\vec{v} \times \vec{B}$.

Les porteurs négatifs, comme les électrons dans les métaux, se déplacent en face du courant. Le produit $q\,\vec{v}$ pointe ensuite à nouveau dans la direction du courant, de sorte que la formule $\vec{F} = q\,\vec{v} \times \vec{B}$ s’applique également à eux.
:::
::::

:::esempio{titolo="Direction de la force sur un proton et sur un électron"}
Un proton se déplace à droite dans le plan de la page avec la vitesse $v = 2.0 \cdot 10^6\,\mathrm{m/s}$ dans un champ uniforme de $5.0\,\mathrm{mT}$ dirigé vers la page. Le pouce pointant à droite et les doigts pointant vers la page, la paume droite se dresse. La force sur le proton se pointe donc vers le haut et a une norme
$$
F = e v B = 1.60 \cdot 10^{-19} \cdot 2.0 \cdot 10^6 \cdot 5.0 \cdot 10^{-3}\,\mathrm{N} = 1.6 \cdot 10^{-15}\,\mathrm{N} .
$$
Un électron ayant la même vitesse a une charge $-e$, donc il subit une force de la même norme dirigée vers le bas. La masse de l’électron est $m_e = 9.11 \cdot 10^{-31}\,\mathrm{kg}$, donc son accélération est $a = \dfrac{F}{m_e} \approx 1.8 \cdot 10^{15}\,\mathrm{m/s^2}$. Son poids, environ $9 \cdot 10^{-30}\,\mathrm{N}$, est négligeable par rapport à la force magnétique.

::grafico{assi=0 uguale=1 vettori="0,0,1.8,0,v;0,0,0,1.5,F" punti="0,0,pieno" etichette="-0.5,-0.4,+e;-2.4,-1.6,⊗;-2.4,-0.5,⊗;-2.4,0.9,⊗;-2.4,2,⊗;-1.3,-1.6,⊗;-1.3,-0.5,⊗;-1.3,0.9,⊗;-1.3,2,⊗;1,-1.6,⊗;1,0.9,⊗;1,2,⊗;2.3,-1.6,⊗;2.3,-0.5,⊗;2.3,0.9,⊗;2.3,2,⊗" xmin=-2.8 xmax=2.8 ymin=-2 ymax=2.4 titolo="Proton avec vitesse $\vec{v}$ dirigé vers la droite dans un champ pointant vers la page ($\otimes$). La force de Lorentz $\vec{F} = e\,\vec{v} \times \vec{B}$ est perpendiculaire à $\vec{v}$ et pointe vers le haut"}

:::

:::attenzione
Un champ magnétique n’exerce aucune force sur une charge stationnaire. Par exemple, une perle chargée suspendue à un fil isolant entre les pôles d’un aimant reste à l’équilibre parce que $v = 0$ et donc $q\,\vec{v} \times \vec{B} = \vec{0}$. Un champ électrique, cependant, exerce une force $q\vec{E}$ sur une charge stationnaire.
:::

## Travail de la force de Lorentz

:::richiamo{titolo="Travail et théorème de l’énergie cinétique"}
Une force constante $\vec{F}$ agissant sur un objet pendant un déplacement $\Delta\vec{s}$ fonctionne $W = F\,\Delta s \cos\theta$, où $\theta$ est l’angle entre la force et le déplacement. Le travail total effectué par les forces sur un objet de masse $m$ équivaut au changement de son énergie cinétique $K = \dfrac{1}{2} m v^2$. Ainsi, $W = \Delta K$.
:::

::::teorema{#lavoro-forza-lorentz titolo="La composante magnétique de la force de Lorentz ne travaille pas"}
La force de Lorentz sur une charge se déplaçant dans un champ magnétique ne fonctionne pas sur n’importe quel chemin. Par conséquent, si la force de Lorentz est la seule force agissant sur la charge, son énergie cinétique et sa vitesse demeurent constantes. Seule la direction de sa vitesse change. Dans ce chapitre, le travail est indiqué par $W$ car ce cours utilise $L$ pour l’inductance.

Ce théorème explique comment un champ magnétique peut courber le chemin d’une particule chargée sans l’accélérer ni le ralentir. Par exemple, un électron à vitesse $1.0 \cdot 10^7\,\mathrm{m/s}$ a une énergie cinétique
$$
K = \frac{1}{2} m_e v^2 = \frac{1}{2} \cdot 9.11 \cdot 10^{-31} \cdot \left( 1.0 \cdot 10^7 \right)^2\,\mathrm{J} \approx 4.6 \cdot 10^{-17}\,\mathrm{J} ,
$$
ou à peu près $285\,\mathrm{eV}$, avec $1\,\mathrm{eV} = 1.60 \cdot 10^{-19}\,\mathrm{J}$. Après avoir traversé un champ magnétique, l’électron a la même énergie cinétique et la même vitesse, mais une direction différente du mouvement. Un champ électrique est nécessaire pour changer l’énergie de la particule.

:::dimostrazione
Diviser le chemin en segments traversés pendant des intervalles de temps très courts $\Delta t$. Sur chaque intervalle, la vitesse est presque constante, donc le déplacement est $\Delta\vec{s} = \vec{v}\,\Delta t$ et les points dans la direction de la vitesse.

Par la définition du produit vectoriel, la force de Lorentz $q\,\vec{v} \times \vec{B}$ est perpendiculaire à $\vec{v}$, de sorte qu’elle est perpendiculaire à $\Delta\vec{s}$. L’angle entre la force et le déplacement est donc $\theta = 90^\circ$, et le travail effectué le long du segment est
$$
W = F\,\Delta s \cos 90^\circ = 0 .
$$
Le travail effectué sur l’ensemble du chemin est la somme du travail effectué sur les segments individuels, donc il est zéro. Si la force de Lorentz est la seule force, le **théorème travail-énergie** donne $\Delta K = W = 0$. $\dfrac{1}{2} m v^2$ reste donc constant, tout comme la vitesse $v$.
:::
::::

## Moment des forces exercées sur une spire parcourue par un courant

:::richiamo{titolo="Moment d’un couple"}
Deux forces de norme égale $F$ agissant dans des directions opposées le long de droites d’action parallèles séparées par une distance $d$ forment un **couple**. La force nette du couple est nulle, et son couple a une norme $M = F d$, où $d$ est appelé le bras moment du couple.
:::

::::teorema{#momento-su-una-spira titolo="Moment des forces exercées sur une spire rectangulaire parcourue par un courant"}
Une boucle rectangulaire rigide avec les côtés $a$ et $b$ et la surface $S = ab$ porte un courant $I$. Il peut tourner autour d’un axe à travers son centre parallèle aux côtés de la longueur $a$. La boucle est dans un champ magnétique uniforme $\vec{B}$ perpendiculaire à l’axe. Soit $\hat{n}$ soit le vecteur d’unité perpendiculaire au plan de la boucle, orienté par la règle de droite. Avec vos doigts enroulés dans la direction du courant, votre pouce pointe le long de $\hat{n}$. Soit $\theta$ soit l’angle entre $\hat{n}$ et $\vec{B}$. La force totale sur la boucle est alors nulle, et le couple $\vec{M}$ a une norme
$$
M = I S B \sin\theta .
$$
Le couple tourne la boucle vers la position dans laquelle $\hat{n}$ pointe dans la même direction que $\vec{B}$. Sa norme est la plus grande, $I S B$, lorsque le champ est parallèle au plan de la boucle ($\theta = 90^\circ$), et il est zéro lorsque le champ est perpendiculaire à la boucle ($\theta = 0^\circ$ ou $\theta = 180^\circ$). Le couple est indiqué par $\vec{M}$ car ce cours utilise $\tau$ pour la constante de temps. Ce couple permet d’expliquer le fonctionnement du moteur électrique comme celui de l’ampèremètre à cadre mobile. Par exemple, une boucle de la zone $10\,\mathrm{cm} \times 5.0\,\mathrm{cm}$ transportant un courant de $2.0\,\mathrm{A}$ dans un champ de $0.40\,\mathrm{T}$ parallèle à son plan subit un couple
$$
M = 2.0 \cdot 0.10 \cdot 0.050 \cdot 0.40\,\mathrm{N\cdot m} = 4.0 \cdot 10^{-3}\,\mathrm{N\cdot m} .
$$

::grafico{assi=0 uguale=1 linee="-0.75,1.3 0.75,-1.3" vettori="-0.75,1.3,-0.75,2.3,F;0.75,-1.3,0.75,-2.3,−F;0,0,1.21,0.7,n̂;-2.6,-2.3,-1.2,-2.3,B" segmenti="0,0,1.6,0;-0.75,1.3,-0.75,-0.4;0.75,-1.3,0.75,0.4" punti="0,0,pieno" etichette="-1.25,1.2,⊙;0.95,-1.45,⊗;0.62,0.06,θ" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 titolo="Boucle vue le long de son axe de rotation. Le courant sort de la page ($\odot$) d’un côté et dans la page ($\otimes$) de l’autre. Les forces $\vec{F}$ et $-\vec{F}$ forment un couple avec le bras moment $b \sin\theta$ qui tourne $\hat{n}$ vers $\vec{B}$"}

:::dimostrazione
L’idée est de calculer la force sur chacun des quatre côtés en utilisant la loi pour la **force sur un fil droit**, puis ajouter leurs effets.

Les deux côtés de la longueur $b$ portent des courants dans des directions opposées et subissent donc des forces opposées. Chaque force est perpendiculaire au côté et au champ, elle est donc parallèle à l’axe de rotation. Les deux forces agissent au milieu des côtés, qui sont tous les deux sur l’axe, et ont donc la même ligne d’action. Par conséquent, leur somme vectorielle et leur couple net sont nuls.

Les deux côtés de la longueur $a$ sont parallèles à l’axe et donc perpendiculaires au champ. Chaque expérience d’une force d’intensité
$$
F = I a B ,
$$
perpendiculaire au champ. Les courants des deux côtés s’écoulent dans des directions opposées, de sorte que les forces pointent dans des directions opposées et forment un couple, comme le montre le diagramme. La force nette sur la boucle est donc nulle.

Le bras moment du couple est la distance entre les droites d’action des deux forces, c’est-à-dire la projection du côté de la longueur $b$ sur la direction de $\vec{B}$. Le côté $b$ est perpendiculaire à $\hat{n}$, et $\hat{n}$ fait un angle $\theta$ avec $\vec{B}$. Par conséquent, $b$ fait un angle $90^\circ - \theta$ avec $\vec{B}$, et sa projection est $b \cos(90^\circ - \theta) = b \sin\theta$. L’expression du couple d’un couple donne donc
$$
M = F \cdot b \sin\theta = I a B \cdot b \sin\theta = I S B \sin\theta .
$$
:::
::::

:::definizione{#momento-magnetico titolo="Moment magnétique"}
Le **moment magnétique** d’une boucle plane de la zone $S$ transportant un courant $I$ est le vecteur
$$
\vec{\mu} = I S\,\hat{n} ,
$$
où $\hat{n}$ est le vecteur unitaire normal de la boucle, orienté par la règle de droite. Une bobine de virages identiques $N$ a un moment magnétique $\vec{\mu} = N I S\,\hat{n}$ car les moments des virages individuels s’ajoutent. Le moment magnétique est mesuré en $\mathrm{A\cdot m^2}$. En termes de moment magnétique, le couple sur une boucle dans un champ uniforme est
$$
\vec{M} = \vec{\mu} \times \vec{B} ,
\qquad
M = \mu B \sin\theta ,
$$
et cette formule s’applique aux boucles planes de toute forme, y compris les boucles circulaires. Le moment magnétique combine en un seul vecteur les propriétés de la boucle qui déterminent son comportement dans le champ : courant, zone, nombre de tours et orientation. Par exemple, une bobine de tours circulaires $50$ de rayon $2.0\,\mathrm{cm}$ transportant un courant de $0.50\,\mathrm{A}$ a
$$
\mu = N I \pi r^2 = 50 \cdot 0.50 \cdot \pi \cdot \left( 0.020 \right)^2\,\mathrm{A\cdot m^2} \approx 3.1 \cdot 10^{-2}\,\mathrm{A\cdot m^2} ,
$$
et, dans un champ de $0.20\,\mathrm{T}$, elle subit un couple de moment maximal $\mu B \approx 6.3 \cdot 10^{-3}\,\mathrm{N\cdot m}$.
:::

:::osservazione{#equilibrio-spira titolo="Positions d’équilibre et aiguille aimantée"}
Le couple disparaît à $\theta = 0^\circ$ et à $\theta = 180^\circ$, de sorte que la boucle est en équilibre dans les deux positions. À $\theta = 0^\circ$, le moment magnétique pointe dans la direction du champ. Si la boucle est légèrement tournée, le couple la ramène car elle tourne toujours $\vec{\mu}$ vers $\vec{B}$. L’équilibre est donc **stable**. À $\theta = 180^\circ$, le moment magnétique pointe en face du champ. Une petite rotation prend la boucle plus loin de cette position, donc l’équilibre est **instable**. Par exemple, la bobine avec $\mu = 3.1 \cdot 10^{-2}\,\mathrm{A\cdot m^2}$, tournée à travers $10^\circ$ depuis sa position stable dans un champ de $0.20\,\mathrm{T}$, subit un couple de restauration $\mu B \sin 10^\circ \approx 1.1 \cdot 10^{-3}\,\mathrm{N\cdot m}$.

Une aiguille magnétique a aussi un moment magnétique, dirigé depuis son pôle sud jusqu’à son pôle nord. Dans un champ externe, l’aiguille tourne vers la position d’équilibre stable, avec $\vec{\mu}$ pointant dans la direction de $\vec{B}$. C’est pourquoi une aiguille de boussole indique la direction dans laquelle le champ magnétique pointe.
:::

## Moteur électrique et ampèremètre à cadre mobile

:::osservazione{#motore-elettrico titolo="Moteur électrique à courant continu"}
Un **moteur électrique à courant continu** convertit l’énergie électrique en énergie mécanique. Il se compose d’une bobine de tours $N$ qui peut tourner dans un champ magnétique produit par un aimant fixe, et d’un **un commutateur**. Le commutateur est un anneau divisé en deux moitiés, chacune soudée à une extrémité de la bobine. Deux contacts fixes reliés à l’alimentation s’affrontent contre l’anneau.

Si le courant se déversait toujours dans la même direction, la bobine tournait à sa position d’équilibre stable et oscillait autour de lui, car le couple inverse la direction au-delà de cette position. Le commutateur inverse le courant dans la bobine tous les demi-tours, tout comme $\vec{\mu}$ passe dans la direction de $\vec{B}$. Ainsi $\vec{\mu}$ inverse aussi la direction, le couple continue d’agir dans la même direction de rotation, et sa norme est $N I S B\,|\sin\theta|$.

Par exemple, une bobine de tours $100$, chacune de la zone $20\,\mathrm{cm^2}$, transportant un courant de $3.0\,\mathrm{A}$ dans un champ de $0.50\,\mathrm{T}$, subit un couple maximal
$$
M_{\max} = N I S B = 100 \cdot 3.0 \cdot 20 \cdot 10^{-4} \cdot 0.50\,\mathrm{N\cdot m} = 0.30\,\mathrm{N\cdot m} .
$$
Les moteurs réels ont plusieurs bobines montées les unes à l’autre de façon à ce que le couple total reste presque constant au moment où le moteur tourne.

::grafico{f="sin(x);abs(sin(x))" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 nomi="θ,M" legenda="M = \mu B \sin\theta;M = \mu B\,|\sin\theta|" etichette="3,-0.3,π;6.15,-0.3,2π" titolo="Torque sur la bobine en fonction de l’angle, en unités de $\mu B$. Sans un commutateur, le couple change de signe à chaque demi-tour. Avec un commuteur, il agit toujours dans la même direction"}

:::

:::osservazione{#amperometro-bobina-mobile titolo="Ampèremètre à cadre mobile"}
Dans un **ampèremètre à cadre mobile**, une bobine de tours $N$, chacune de la zone $S$, tourne autour d’un axe entre les pôles d’un aimant. Les faces des pôles sont des surfaces cylindriques concaves. Un cylindre fixe en fer est installé à l’intérieur de la bobine. En raison de cette géométrie, le champ dans l’espace par lequel les côtés de la bobine se déplacent est **radial** : il pointe le long des rayons du cylindre et a la même norme $B$ à chaque position de la bobine.

Le champ radial est toujours parallèle au plan de la bobine, donc $\theta = 90^\circ$ et le couple ont sa valeur maximale $N I S B$ à chaque angle de rotation. Un pointeur et un ressort en spirale sont fixés à la bobine. Le ressort exerce un couple de restauration proportionnel à l’angle de rotation $\varphi$, avec une norme $k \varphi$, où $\varphi$ est en radians. La constante $k$ est appelée constante de torsion du ressort et est mesurée en $\mathrm{N\cdot m/rad}$. Le pointeur se repose lorsque les deux couples sont égaux, c’est-à-dire lorsque
$$
N I S B = k \varphi
\qquad
\Longrightarrow
\qquad
\varphi = \frac{N S B}{k}\,I .
$$
L’angle de rotation est donc directement proportionnel au courant, et les marques d’échelle sur l’instrument sont également espacées. Par exemple, avec $N = 100$, $S = 1.0\,\mathrm{cm^2}$, $B = 0.20\,\mathrm{T}$ et $k = 1.0 \cdot 10^{-6}\,\mathrm{N\cdot m/rad}$, un courant de $0.20\,\mathrm{mA}$ dévie le pointeur par un angle de
$$
\varphi = \frac{100 \cdot 1.0 \cdot 10^{-4} \cdot 0.20}{1.0 \cdot 10^{-6}} \cdot 2.0 \cdot 10^{-4}\,\mathrm{rad} = 0.40\,\mathrm{rad} \approx 23^\circ .
$$

::grafico{assi=0 uguale=1 unicolore=1 poligoni="0.85,0 0.83,0.19 0.77,0.37 0.66,0.53 0.53,0.66 0.37,0.77 0.19,0.83 0,0.85 -0.19,0.83 -0.37,0.77 -0.53,0.66 -0.66,0.53 -0.77,0.37 -0.83,0.19 -0.85,0 -0.83,-0.19 -0.77,-0.37 -0.66,-0.53 -0.53,-0.66 -0.37,-0.77 -0.19,-0.83 0,-0.85 0.19,-0.83 0.37,-0.77 0.53,-0.66 0.66,-0.53 0.77,-0.37 0.83,-0.19;-1,1.43 -1.24,1.24 -1.43,1 -1.59,0.74 -1.69,0.45 -1.74,0.15 -1.74,-0.15 -1.69,-0.45 -1.59,-0.74 -1.43,-1 -1.24,-1.24 -1,-1.43 -3,-1.45 -3,1.45;1,-1.43 1.24,-1.24 1.43,-1 1.59,-0.74 1.69,-0.45 1.74,-0.15 1.74,0.15 1.69,0.45 1.59,0.74 1.43,1 1.24,1.24 1,1.43 3,1.45 3,-1.45" vettori="-1.68,0.61,-0.92,0.34;-1.68,-0.61,-0.92,-0.34;0.92,-0.34,1.68,-0.61;0.92,0.34,1.68,0.61;-1.22,0.44,-1.02,1,F;1.22,-0.44,1.02,-1,F" segmenti="-1.22,0.44,1.22,-0.44" etichette="-2.5,-0.1,N;2.3,-0.1,S;-1.6,0.55,⊙;1.3,-0.3,⊗" xmin=-3 xmax=3 ymin=-1.8 ymax=1.8 titolo="Vue de dessus d’un ampèremètre à cadre mobile. Entre les pôles $N$ et $S$ et le cylindre en fer, le champ est radial et donc toujours parallèle au plan de la bobine (en pointillése). Le couple est $N I S B$ à chaque position"}

:::
