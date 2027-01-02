---
titolo: "Rayonnements, radioactivité et optique"
sommario: "Relier champs, photons, spectre et atténuation. Étudier la probabilité de désintégration, l’activité, l’ionisation et les doses de rayonnement. Appliquer les lois de la réfraction et construire les images produites par des lentilles minces."
---

## Champs qui transportent de l’énergie

:::osservazione{titolo="Champs et propagation"}
La lumière, les ondes radio et les rayons X sont des **ondes électromagnétiques**. Ces ondes n’ont besoin d’aucun milieu matériel et peuvent se propager dans le vide, comme la lumière du Soleil qui atteint la Terre. Un champ électrique et un champ magnétique oscillent. Une onde électromagnétique transporte de l’énergie et la cède à la matière qu’elle rencontre. Elle est décrite de deux manières, toutes deux nécessaires : comme une onde, pour étudier sa propagation, et comme un ensemble de paquets d’énergie appelés photons, pour étudier les échanges d’énergie avec les atomes.
:::

:::definizione{#onde-em titolo="Onde électromagnétique plane"}
Dans une onde électromagnétique, le champ électrique $\mathbf E$ et le champ magnétique $\mathbf B$ oscillent perpendiculairement les uns aux autres, et les deux sont perpendiculaires à la direction dans laquelle l’onde avance. L’onde est donc transversale. Les deux champs oscillent ensemble : ils sont plus grands aux mêmes instants et zéro aux mêmes instants. Dans un vide, toutes les ondes électromagnétiques voyagent à la même vitesse, la **vitesse de la lumière** $c$. Comme pour chaque onde, la vitesse est le produit de la longueur d’onde et de la fréquence :
$$
c=\lambda_0\nu,\qquad T=\dfrac1\nu,\qquad c\simeq3.00\cdot10^8\,\mathrm{m/s}.
$$
Dans ce chapitre, la fréquence est écrite avec la lettre grecque $\nu$ (nu), car la lettre $f$ indique plus tard la longueur focale des lentilles. Le symbole $\lambda_0$ est la longueur d’onde dans un vide. La fréquence et la longueur d’onde sont inversement proportionnelles. Un feu vert avec $\lambda_0=500\,\mathrm{nm}=5.00\cdot10^{-7}\,\mathrm m$ a la fréquence $\nu=\dfrac{c}{\lambda_0}=\dfrac{3.00\cdot10^8}{5.00\cdot10^{-7}}=6.0\cdot10^{14}\,\mathrm{Hz}$.
:::

:::osservazione{titolo="Intensité et interprétation des champs"}
L’**intensité** $I$ d’une onde est la puissance traversant une surface perpendiculaire à la direction de propagation, divisée par la surface de la surface, $I=\dfrac PS$. Il est mesuré en $\mathrm{W/m^2}$. Elle est liée à l’amplitude $E_0$ du champ électrique, c’est-à-dire à sa valeur maximale, en volts par mètre :
$$
I=\dfrac12\varepsilon_0cE_0^2,\qquad
\varepsilon_0\simeq8.85\cdot10^{-12}\,\mathrm{F/m}.
$$
L’intensité est proportionnelle au carré de l’amplitude, donc avec le double de l’amplitude elle est quatre fois plus grande. Un laser de puissance $1.0\,\mathrm{mW}$ avec un faisceau de l’aire $1.0\,\mathrm{mm^2}=1.0\cdot10^{-6}\,\mathrm{m^2}$ a une intensité $\dfrac{1.0\cdot10^{-3}}{1.0\cdot10^{-6}}=1000\,\mathrm{W/m^2}$. Si la même puissance est répartie sur deux fois la surface, l’intensité diminue de moitié.

![Composants électriques et magnétiques en phase le long de la direction de propagation.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/em-wave-fr.svg)

Dans un matériau transparent, comme l’eau ou le verre, la lumière est plus lente que dans un vide. Le rapport des deux vitesses est l’**indice de réfraction** $n$ du matériau, donc la vitesse dans le matériau est $v=\dfrac cn$. L’indice est 1 dans un vide, presque 1 dans l’air, $1.33$ dans l’eau et environ $1.5$ dans le verre. Elle dépend légèrement de la couleur de la lumière.
:::

## Lecture du spectre électromagnétique

:::osservazione{titolo="Classement des rayonnements"}
Les ondes électromagnétiques diffèrent les unes des autres en fréquence. L’ensemble de toutes les fréquences possibles est appelé le **spectre électromagnétique**. Passer des ondes radio aux rayons gamma trois quantités changent ensemble : la fréquence augmente, la longueur d’onde diminue et l’énergie de chaque photon augmente.
:::

:::osservazione{#spettro titolo="Domaines du spectre et échelles"}
Le spectre est divisé en sept régions. Par ordre croissant de fréquence, il s’agit d’ondes radio, de micro-ondes, d’infrarouges, de lumières visibles, d’ultraviolets, de rayons X et de rayons gamma. Le tableau donne une longueur d’onde typique pour chaque région. Les frontières entre les régions ne sont pas très étroites.

| Région | Exemple de longueur d’onde dans le vide | Connexion physique |
| --- | --- | --- |
| Radio | $3\,\mathrm m$ | un signal $100\,\mathrm{MHz}$ |
| Micro-ondes | $3\,\mathrm{cm}$ | interactions diélectriques |
| Infrarouge | $10\,\mathrm{\mu m}$ | émissions thermiques et vibrations moléculaires |
| Visibilité | $600\,\mathrm{nm}$ | détection par les instruments oculaires et optiques |
| Ultraviolet | $100\,\mathrm{nm}$ | excitation électronique et ionisation éventuelle |
| X rayons | $0.1\,\mathrm{nm}$ | différentes atténuations dans différents matériaux |
| Rayons gamma | $0.001\,\mathrm{nm}$ | émission nucléaire possible |
:::

:::osservazione{titolo="Limites des domaines spectraux et mécanismes d’interaction"}
**Lumière visible** occupe une très petite partie du spectre, entre environ $400\,\mathrm{nm}$ (violet) et $700\,\mathrm{nm}$ (rouge). La violette a donc une fréquence plus élevée que le rouge.

Les rayons X et les rayons gamma se distinguent par leur origine. **Rayons X** sont produits par des électrons, par exemple lorsque les électrons rapides sont ralentis par un métal. **Rayons gamma** sont émis par les noyaux des atomes. En général, les rayons gamma ont une fréquence plus élevée, mais les gammes de fréquences des deux types se chevauchent partiellement.

Chaque région interagit avec la matière différemment, et la médecine utilise différentes régions à des fins différentes. Les ondes radio sont utilisées dans l’imagerie par résonance magnétique, l’infrarouge mesure la température de la peau, la lumière visible est utilisée dans l’endoscopie et les rayons X dans la radiographie, parce qu’elles traversent les tissus mous et sont stoppées à une plus grande échelle par l’os.
:::

## Énergie d’un photon et bilan énergétique du faisceau

:::osservazione{titolo="Des quanta à la puissance"}
Une onde électromagnétique échange de l’énergie avec de la matière en quantités déterminées, appelée **photons**. Un faisceau lumineux d’une seule couleur est constitué de photons ayant tous la même énergie. L’énergie d’un photon dépend uniquement de la fréquence. La puissance du faisceau dépend également du nombre de photons qui arrivent chaque seconde.
:::

:::definizione{#fotoni titolo="Énergie et nombre de photons"}
$$
E_\gamma=h\nu=\dfrac{hc}{\lambda_0},\qquad
h\simeq6.626\cdot10^{-34}\,\mathrm{J\,s}.
$$
Cette formule donne l’énergie $E_\gamma$ d’un photon. L’énergie est proportionnelle à la fréquence, et la constante $h$ est la **Constante planque**. Les énergies photoniques sont minuscules et sont exprimées en volts d’électrons, avec $1\,\mathrm{eV}\simeq1.602\cdot10^{-19}\,\mathrm J$. Avec l’énergie dans les volts d’électrons et la longueur d’onde dans les nanomètres, la formule devient plus pratique. La division de la puissance $P$ du faisceau par l’énergie d’un photon donne le nombre de photons émis chaque seconde, $\dot N_\gamma$, et le nombre de photons multiplié par le temps donne le nombre total $N_\gamma$ :
$$
E_\gamma\,(\mathrm{eV})\simeq\dfrac{1240}{\lambda_0\,(\mathrm{nm})},\qquad
\dot N_\gamma=\dfrac P{E_\gamma},\qquad
N_\gamma=\dfrac{P\Delta t}{E_\gamma}
$$
Les deux dernières formules tiennent si la puissance reste constante pendant le temps $\Delta t$.
:::

:::osservazione{titolo="Comparaison des énergies et des flux de photons"}
Un photon de lumière verte, avec $\lambda_0=500\,\mathrm{nm}$, a de l’énergie $\dfrac{1240}{500}=2.48\,\mathrm{eV}$, c’est-à-dire $2.48\cdot1.602\cdot10^{-19}\simeq3.97\cdot10^{-19}\,\mathrm J$. Un laser vert $1.0\,\mathrm{mW}$ émet donc des photons $\dfrac{1.0\cdot10^{-3}}{3.97\cdot10^{-19}}\simeq2.5\cdot10^{15}$ par seconde. Deux règles découlent des formules.

- Si la puissance double et la couleur reste la même, le nombre de photons par seconde double. L’énergie de chaque photon ne change pas.
- Si la longueur d’onde se réduit et que la puissance reste la même, l’énergie de chaque photon double et le nombre de photons par seconde se réduit.

![Énergie photonique contre longueur d’onde sous vide, avec un seuil à trois électrons.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/photon-energy-fr.svg)

Lorsque la lumière passe de l’air dans un matériau transparent, la fréquence reste la même. L’énergie des photons, $h\nu$, reste donc la même. La vitesse et la longueur d’onde changent, et la longueur d’onde dans le matériau devient $\dfrac{\lambda_0}{n}$. Dans la formule $E_\gamma=\dfrac{hc}{\lambda_0}$, la longueur d’onde dans un vide est toujours utilisée.

La lumière faite de plusieurs couleurs, comme la lumière blanche, contient des photons de différentes énergies. Le nombre de photons est effectué séparément pour chaque couleur.
:::

## Atténuation, fractions, exponentielles et absorbance

:::osservazione{titolo="Interprétation de la fraction perdue"}
Un faisceau de rayonnement passant par un matériau s’affaiblit, car une partie des photons est absorbée ou déviée. Ce phénomène s’appelle **atténuation**. Chaque couche de matériau de même épaisseur enlève du faisceau la même fraction de l’intensité qui l’atteint, et non la même quantité. Si le premier centimètre laisse passer la moitié du faisceau, le second laisse passer la moitié de cette moitié, c’est-à-dire un quart du total. Une quantité qui diminue de cette façon suit une loi exponentielle.
:::

:::teorema{#attenuazione titolo="Atténuation et loi de Beer-Lambert"}
Pour un faisceau d’une seule couleur passant par une épaisseur $x$ d’un matériau homogène, l’intensité diminue selon la loi suivante, dans laquelle $I_0$ est l’intensité initiale :
$$
\dfrac{dI}{dx}=-\mu I,\qquad I(x)=I_0e^{-\mu x},\qquad
\mathcal T=\dfrac I{I_0},\qquad x_{1/2}=\dfrac{\ln2}{\mu}.
$$
La constante $\mu$ est le **coefficient d’atténuation** du matériau. Il est mesuré en $\mathrm{m^{-1}}$ ou $\mathrm{cm^{-1}}$ et est plus grand dans les matériaux qui arrêtent davantage les rayonnements. Le **transmittance** $\mathcal T$ est la fraction de l’intensité passant par le matériau. Le **couche de demi-atténuation** $x_{1/2}$ est l’épaisseur qui réduit de moitié l’intensité. Pour les rayons X, le plomb a une épaisseur de moitié plus petite que l’eau, et c’est pourquoi il est utilisé pour le blindage.
:::

:::osservazione{titolo="Déterminer la concentration à partir de la transmission"}
Chaque demi-valeur d’épaisseur réduit de moitié l’intensité. Après deux épaisseurs de demi-valeur $\dfrac12\cdot\dfrac12=\dfrac14$ de l’intensité reste, et après trois $\dfrac18$ reste. Un matériau avec $\mu=0.20\,\mathrm{cm^{-1}}$ a une épaisseur de moitié de $\dfrac{\ln2}{0.20}\simeq3.5\,\mathrm{cm}$. Une couche $10\,\mathrm{cm}$ permet de passer par la fraction $e^{-0.20\cdot10}=e^{-2}\simeq0.14$, soit 14%. Le coefficient est obtenu à partir d’une mesure d’intensité avec $\mu=\dfrac{\ln\!\left(\dfrac{I_0}{I}\right)}{x}$, où le logarithme est le naturel.

![Transmission expanentielle et sa représentation logarithmique naturelle.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/attenuation-fr.svg)

La même loi est utilisée en laboratoire pour mesurer la concentration d’une substance dissoute, avec un instrument appelé spectrophotomètre. Un faisceau lumineux passe par la solution et la quantité qui émerge est mesurée. La quantité utilisée est la **absorption** $\mathcal A$, définie avec le logarithme de base-10. Le **Droit de la bière-Lambert** indique que l’absorbance est proportionnelle à la concentration :
$$
\mathcal A=\log_{10}\dfrac{I_0}{I}=-\log_{10}\mathcal T
=\varepsilon c_s\ell.
$$
Dans la formule $c_s$ est la concentration de la substance, dans $\mathrm{mol/L}$, $\ell$ est la longueur de la trajectoire lumineuse dans la solution, en centimètres, et $\varepsilon$ est le coefficient d’absorption molaire, qui dépend de la substance et de la couleur de la lumière. L’absorption est un nombre pur. Une absorption de 1 signifie que $\dfrac{1}{10}$ de la lumière passe, c’est-à-dire 10%. Une absorption de 2 signifie que $\dfrac{1}{100}$ passe, c’est-à-dire 1%.

Comme l’absorption et la concentration sont proportionnelles, une solution avec double absorption a doublé la concentration. En pratique, l’absorption du solvant seul dans son contenant, appelé blanc, est mesurée en premier et soustraite. Si la lumière passe par deux filtres l’un après l’autre, les transmissions se multiplient et les absorptions s’additionnent. Deux filtres laissant chacun 10 % passer 1 % ensemble. La loi s’applique à la lumière d’une seule couleur et aux solutions qui ne sont pas trop concentrées.
:::

## Que modifie une désintégration nucléaire ?

:::osservazione{titolo="Dénombrement des protons et des nucléons"}
Le noyau d’un atome est constitué de protons et de neutrons, appelés ensemble **nucléons**. Certains noyaux sont instables : ils se transforment spontanément en un autre noyau et émettent des radiations. Ce phénomène est appelé **radioactivité**, ou désintégration radioactive. Contrairement à une réaction chimique, qui concerne les électrons, une désintégration change le noyau et peut transformer un élément en un autre.
:::

:::definizione{#decadimenti titolo="Nucléides, isotopes et transformations"}
Un noyau est écrit ${}^{A}_{Z}X$, où $X$ est le symbole de l’élément. Le **numéro atomique** $Z$ est le nombre de protons et détermine quel élément il est. Le **nombre de masse** $A$ est le nombre total de nucléons, de sorte que le nombre de neutrons $A-Z$. Deux **isotopes** sont des noyaux du même élément, c’est-à-dire avec le même $Z$, avec un nombre différent de neutrons, c’est-à-dire avec $A$. Le carbone-12 et le carbone-14 sont des isotopes : le premier est stable et le second est radioactif. Il y a quatre types de décomposition.

| Émissions | Changement du noyau de la fille | Bilan essentiel |
| --- | --- | --- |
| Alpha | $A-4$, $Z-2$ | un noyau ${}^{4}_{2}\mathrm{He}$ est émis |
| Bêta moins | inchangé $A$, $Z+1$ | $n\to p+e^-+\bar\nu_e$ |
| Bêta plus | inchangé $A$, $Z-1$ | $p\to n+e^++\nu_e$ dans le noyau |
| Gamma | $A$ et $Z$ inchangés | le noyau atteint un état d’énergie inférieure |
:::

:::osservazione{titolo="Bilans nucléaires et masse au repos"}
Le tableau est libellé comme suit.

- Dans la désintégration **alpha**, le noyau émet une particule alpha, c’est-à-dire un noyau d’hélium composé de deux protons et de deux neutrons. Il perd donc 4 nucléons, dont 2 protons.
- Dans la désintégration **bêta moins**, un neutron du noyau se transforme en proton, et un électron et un antineutrino sont émis. Le nombre de nucléons reste le même et les protons augmentent d’un seul. L’électron émis est créé dans le noyau au moment de la transformation et n’est pas un des électrons entourant le noyau.
- Dans la désintégration de **bêta plus**, un proton du noyau se transforme en neutron, et un positron, c’est-à-dire un électron à charge positive, et un neutrino sont émis. Les protons diminuent d’un seul.
- Dans la désintégration de **gamma**, le noyau passe d’un état avec plus d’énergie à un état avec moins d’énergie et émet un photon gamma. Le nombre de protons et de neutrons ne change pas.

Dans chaque désintégration, le nombre total de nucléons et la charge totale sont conservés. Avec ces deux règles, le noyau produit est trouvé.

![Le nombre de masse et le nombre atomique sont équilibrés dans une chaîne alpha et bêta-minus, avec une transition gamma séparée.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/nuclear-decays-fr.svg)

L’uranium-238, ${}^{238}_{92}\mathrm U$, par exemple, émet une particule alpha. Le noyau produit a $A=238-4=234$ et $Z=92-2=90$. L’élément avec $Z=90$ est le thorium, donc le produit est ${}^{234}_{90}\mathrm{Th}$. Le thorium-234 subit ensuite une dégradation moins bêta : $A$ reste 234 et $Z$ devient 91. Une seconde bêta moins la désintégration amène $Z$ à 92, qui est de nouveau l’uranium, avec $A=234$. Le résultat est donc l’uranium-234, un isotope de l’uranium de départ.

Les particules alpha et bêta ont une masse. Le rayonnement gamma est une onde électromagnétique, c’est-à-dire qu’il est fait de photons. Le noyau produit par une décomposition est souvent radioactif aussi, et les décompositions se poursuivent dans une série, appelée chaîne de décomposition, jusqu’à un noyau stable.
:::

## Demi-vie, probabilité et loi exponentielle

:::osservazione{titolo="Prévisions statistiques des désintégrations"}
La désintégration d’un noyau unique est un événement aléatoire : il n’est pas possible de prédire quand cela se produira. Chaque noyau d’un type donné a la même probabilité de se décomposer dans la seconde suivante, quel que soit le temps qui s’est écoulé. Un noyau ne vieillit pas. Cependant, sur un grand nombre de noyaux, la fraction se dégradant dans un temps donné est prédite avec précision. Le temps où la moitié des noyaux se décompose est appelé **demi-vie** et est écrit $T_{1/2}$. L’iode-131, utilisée en médecine, a une demi-vie de 8 jours. Le carbone-14 a une demi-vie de 5730 ans.
:::

:::teorema{#decadimento-esponenziale titolo="Probabilité de survie d’un radionucléide isolé"}
S’il y a des noyaux $N_0$ à l’instant initial, après un temps $t$ en moyenne, il reste :
$$
N(t)=N_0e^{-\lambda_d t}=N_0\,2^{-\dfrac{t}{T_{1/2}}},\qquad
T_{1/2}=\dfrac{\ln2}{\lambda_d}.
$$
La **constante de désintégration** $\lambda_d$ est la probabilité qu’un noyau se désintègre dans une unité de temps. Il est mesuré en $\mathrm{s^{-1}}$ et ne doit pas être confondu avec la longueur d’onde, qui a un symbole similaire. Elle est liée à la demi-vie par la deuxième formule : un noyau avec une demi-vie courte a une grande constante de décomposition. Les deux formes de la loi sont équivalentes, et celle avec la puissance de 2 est plus pratique lorsque le temps est un multiple de la demi-vie. Pour un noyau unique, les mêmes expressions donnent les probabilités :
$$
P(\text{survivre jusqu’à }t)=e^{-\lambda_d t},\qquad
P(\text{se désintégrer avant }t)=1-e^{-\lambda_d t}.
$$
:::

:::osservazione{titolo="Moyennes, fluctuations et limites du modèle"}
À chaque demi-vie, le nombre de noyaux encore présents à ce moment-là se réduit de moitié. Après une demi-vie $\dfrac12$ des noyaux initiaux reste, après deux $\dfrac14$ et après trois $\dfrac18$, tandis que $\dfrac78$ ont pourri. Un échantillon d’iode-131 après 24 jours, c’est-à-dire trois demi-vies, contient un huitième des noyaux initiaux. Si le temps n’est pas un multiple de la demi-vie, la formule est utilisée. Après une demi-vie, la fraction $2^{-1.5}\simeq0.35$ reste.

![Population moyenne survivante et deux réalisations distinctes possibles pour un petit échantillon.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/decay-statistics-fr.svg)

La loi donne la valeur moyenne. Dans la figure, la courbe lisse est la moyenne, et les droites de marche sont deux comportements réels possibles d’un petit échantillon. A partir de 100 noyaux, après une demi-vie, il reste en moyenne 50 noyaux et dans une seule expérience, par exemple 47 ou 54 sont restés. Avec un nombre énorme de noyaux, comme dans un échantillon réel, ces différences sont négligeables. Un noyau qui a déjà survécu à trois demi-vies a encore la probabilité $\dfrac12$ de survivre à une autre demi-vie.

Pour trouver le temps nécessaire pour qu’une fraction $r$ des noyaux reste, la loi est inversée, $t=-\dfrac{\ln r}{\lambda_d}$. Dans un organisme, une substance radioactive diminue également parce qu’elle est éliminée, par exemple dans l’urine. La quantité présente dans le corps diminue alors plus rapidement que la décomposition seule ne le prévoit.
:::

## Activité et comptage des événements par un détecteur

:::osservazione{titolo="Comparaison d’échantillons radioactifs"}
Pour décrire la radioactivité d’un échantillon, le nombre de noyaux n’est pas suffisant. Ce qui compte, c’est le nombre de désintégrations qui se produisent chaque seconde, appelé **activité**. Deux échantillons ayant le même nombre de noyaux ont des activités différentes si les demi-vies sont différentes : celui avec la demi-vie plus courte se décompose plus rapidement et a une activité plus élevée.
:::

:::definizione{#attivita titolo="Nombre moyen de désintégrations par seconde"}
$$
\mathscr A(t)=-\dfrac{dN}{dt}=\lambda_dN(t)
=\mathscr A_0e^{-\lambda_d t},\qquad 1\,\mathrm{Bq}=1\,\mathrm{s^{-1}}.
$$
L’activité $\mathscr A$ est le produit de la constante de désintégration et du nombre de noyaux présents. Il est mesuré en **becquerels**, et $1\,\mathrm{Bq}$ est une désintégration par seconde. Comme elle est proportionnelle au nombre de noyaux, l’activité diminue avec le temps avec la même loi exponentielle et diminue de moitié à chaque demi-vie. Un échantillon d’iode-131 ayant une activité de $400\,\mathrm{MBq}$ a après 16 jours, c’est-à-dire deux demi-vies, une activité de $100\,\mathrm{MBq}$.
:::

:::osservazione{titolo="Populations, détecteurs et énergie émise"}
De la définition, on obtient, en remplaçant $\lambda_d=\dfrac{\ln2}{T_{1/2}}$, le nombre de noyaux correspondant à une activité donnée, $N=\dfrac{\mathscr A\,T_{1/2}}{\ln2}$. Deux comparaisons suivent. Pour une activité égale, l’échantillon avec la demi-vie plus longue contient plus de noyaux. Pour un nombre égal de noyaux, l’échantillon ayant une demi-vie plus longue a une activité plus faible.

![Droites d’activité-versus-population pour deux demi-vies, montrant une activité égale à des populations différentes.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/activity-fr.svg)

L’activité est mesurée avec un **détecteur**, qui compte le rayonnement qui l’atteint. Le détecteur ne compte pas toutes les désintégrations, pour trois raisons. Seule une fraction $b$ des désintégrations émet le rayonnement détecté par l’instrument. Seule une fraction $\eta$ de ce rayonnement, appelée **rendement**, atteint l’instrument et est enregistrée. En outre, l’instrument enregistre certains comptages même sans échantillon, en raison de la radioactivité naturelle de l’environnement, appelée **bruit de fond** $R_f$. Les nombres par seconde mesurés sont donc :
$$
R_{\mathrm{mis}}=\eta b\mathscr A+R_f.
$$
Pour obtenir l’activité de la mesure, on soustrait d’abord l’arrière-plan et le résultat est divisé par $\eta b$. Un détecteur, par exemple, enregistre 1300 comptes en une minute, avec un fond de 100 comptes par minute, efficacité $\eta=0.10$ et $b=1$. Les comptes dus à l’échantillon sont de $1300-100=1200$ par minute, c’est-à-dire de $\dfrac{1200}{60}=20$ par seconde. L’activité est $\dfrac{20}{0.10}=200\,\mathrm{Bq}$.

Le nombre de désintégrations survenant dans un temps $t$ est $N_0-N(t)$. Si $t$ est beaucoup plus courte que la demi-vie, l’activité reste presque constante, et le nombre de désintégrations est à une bonne approximation $\mathscr A_0t$. L’activité indique combien de désintégrations se produisent et non combien d’énergie est émise. Deux échantillons ayant la même activité émettent des énergies différentes si leurs radiations ont des énergies différentes.
:::

## Ionisation, énergie déposée et dose

:::osservazione{titolo="Comparaison des énergies des photons et des seuils des cibles"}
L’**ionisation** est l’enlèvement d’un électron d’un atome ou d’une molécule. Pour chaque atome, une énergie minimale est nécessaire, appelée énergie d’ionisation, de quelques électrovolts. Un photon ionise un atome seulement si son énergie $h\nu$ est au moins égale à cette énergie minimale. Un photon moins énergétique ne se présente pas par ionisation, et un plus grand nombre de photons du même type ne change pas le résultat, car l’énergie de chaque photon reste la même.
:::

:::definizione{#ionizzazione titolo="Énergie individuelle et dose absorbée"}
C’est pourquoi les rayonnements se répartissent en deux groupes.

- **Rayonnements non ionisants** a des photons avec trop peu d’énergie pour ioniser. Il comprend des ondes radio, des micro-ondes, de la lumière infrarouge et visible.
- **Rayonnements ionisants** a assez d’énergie. Il comprend des rayons X, des rayons gamma et des ultraviolets de haute fréquence, ainsi que des particules alpha et bêta.

Les rayonnements ionisants brisent les liaisons chimiques et endommagent les molécules des cellules, y compris l’ADN. La quantité de rayonnement reçue par un matériau est mesurée par le **dose absorbée** $D$, c’est-à-dire l’énergie que le rayonnement donne au matériau divisé par la masse du matériau :
$$
D=\dfrac{E_{\mathrm{ass}}}{m},\qquad 1\,\mathrm{Gy}=1\,\mathrm{J/kg}.
$$
La dose est mesurée en **grays** (Gy). Seule l’énergie absorbée par le matériau compte, et non l’énergie passant par sans être absorbée. Un tissu de masse $0.50\,\mathrm{kg}$ absorbant $1.0\,\mathrm J$ reçoit une dose de $\dfrac{1.0}{0.50}=2.0\,\mathrm{Gy}$.
:::

:::osservazione{titolo="Des seuils au dépôt d’énergie"}
Un atome, par exemple, a une énergie d’ionisation de $10\,\mathrm{eV}$. Un photon a cette énergie si sa longueur d’onde est $\lambda_0=\dfrac{1240}{10}=124\,\mathrm{nm}$. Un photon avec une longueur d’onde plus courte a plus d’énergie. Un photon $100\,\mathrm{nm}$, avec énergie $12.4\,\mathrm{eV}$, ionise donc l’atome. Un photon $200\,\mathrm{nm}$, avec énergie $6.2\,\mathrm{eV}$, ne l’ionise pas.

Les particules alpha et bêta ioniquent les atomes qu’elles rencontrent le long de leur trajectoire. Les particules alpha abandonnent toute leur énergie sur une très courte distance et sont arrêtées par une feuille de papier. Les particules bêta sont stoppées par quelques millimètres d’aluminium. Les rayons gamma sont beaucoup plus pénétrants. Les rayonnements non ionisants ont encore des effets : micro-ondes et tissus thermiques infrarouges.

Les trois quantités de cette partie du chapitre répondent à trois questions différentes. **Activité**, dans les becquerels, indique combien de pourritures se produisent chaque seconde dans la source. **Énergie photonique**, dans les électrovolts, dit si le rayonnement est ionisant. La grandeur **Dose**, exprimée en grays, indique l’énergie absorbée par kilogramme de tissu. Les dommages biologiques dépendent également du type de rayonnement et du tissu touché.
:::

## Réflexion, réfraction et réflexion totale interne

:::osservazione{titolo="La normale comme référence"}
**optique géométrique** décrit la lumière avec **rayons**, c’est-à-dire des droites droites indiquant la direction dans laquelle la lumière avance. Lorsqu’un rayon atteint la surface séparant deux matériaux transparents, par exemple l’air et l’eau, une partie de la lumière retourne (**réflexion**) et entre dans la deuxième direction de changement de matériau (**réfraction**). Tous les angles sont mesurés par rapport à la **normale**, c’est-à-dire la droite perpendiculaire à la surface au point d’arrivée du rayon, et non par rapport à la surface.
:::

:::teorema{#snell titolo="Lois aux interfaces"}
Le rayon d’arrivée (incident), le rayon réfléchi et le rayon réfracté se trouvent dans le même plan, avec la normale. Si $\theta_i$ est l’angle d’incidence, $\theta_r$ l’angle de réflexion et $\theta_t$ l’angle de réfraction, les **loi de la réflexion** et **Loi de Snell-Descartes** pour la retenue de réfraction :
$$
\theta_r=\theta_i,\qquad n_1\sin\theta_i=n_2\sin\theta_t,
\qquad v_i=\dfrac c{n_i}.
$$
La première loi dit que l’angle de réflexion est égal à l’angle d’incidence. Dans le second, $n_1$ et $n_2$ sont les indices réfractaires des deux matériaux. La règle suivante en résulte.

- Si la lumière passe dans un matériau à indice supérieur, par exemple de l’air au verre, le rayon se penche vers la normale.
- Si elle passe dans un matériau à indice inférieur, par exemple du verre à l’air, le rayon se replie loin de la normale.

Un rayon arrivant le long de la normale continue tout droit. Dans le passage, la fréquence de la lumière reste la même, et la vitesse et la longueur d’onde changent.
:::

:::osservazione{titolo="Angles, interfaces et guidage de la lumière"}
![Incident, rayons réfléchis et réfractés avec des angles mesurés à partir de la normale.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/snell-fr.svg)

Un rayon passe de l’air ($n_1=1$) à la vitre ($n_2=1.5$) avec un angle d’incidence $\theta_i=30^\circ$. D’après la loi de Snell, $1\cdot\sin30^\circ=1.5\cdot\sin\theta_t$, donc $\sin\theta_t=\dfrac{0.5}{1.5}=\dfrac13$ et $\theta_t\simeq19.5^\circ$. L’angle est plus petit que l’angle d’incidence, car le rayon entre dans un matériau avec un indice plus élevé.

Dans le passage opposé, d’un matériau avec un indice plus élevé à un autre avec un indice plus bas, l’angle de réfraction est plus grand que l’angle d’incidence. À mesure que l’angle d’incidence augmente, l’angle de réfraction atteint $90^\circ$ et le rayon réfracté court le long de la surface. L’angle d’incidence auquel cela se produit est l’**angle limite** $\theta_c$. La définition de $\theta_t=90^\circ$ dans la loi de Snell donne :
$$
\theta_c=\arcsin\dfrac{n_2}{n_1}.
$$
Pour les angles d’incidence supérieurs à l’angle critique, le rayon réfractaire n’existe pas et toute la lumière est réfléchie. Ce phénomène s’appelle **réflexion totale interne**. Il n’est produit que lorsque la lumière provient d’un matériau avec un indice plus élevé vers un autre avec un indice plus bas. De verre ($n_1=1.5$) à air, l’angle critique est $\arcsin\dfrac{1}{1.5}\simeq41.8^\circ$.

![Trois incidences du verre à l’air : transmission, angle critique et réflexion interne totale.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/total-reflection-fr.svg)

Les **Fibres optiques** fonctionnent par réflexion totale interne. Une fibre est un fil de verre très fin constitué d’un cœur entouré d’une gaine d’indice de réfraction plus faible. La lumière qui pénètre dans le cœur atteint la paroi sous un angle supérieur à l’angle critique. Elle subit une réflexion totale et poursuit sa trajectoire en zigzag le long de la fibre, même si celle-ci est courbée. L’**endoscope** utilise des faisceaux de fibres optiques pour conduire la lumière à l’intérieur du corps et en ramener une image.
:::

## Lentilles minces, position, orientation et taille de l’image<span id="lentilles-minces-position-sens-et-taille-de-limage"></span>

:::osservazione{titolo="Hypothèses du modèle optique"}
Une **lentille** est un objet transparent à surfaces courbes qui dévie les rayons lumineux par réfraction. Une lentille **convergente**, plus épaisse au centre que sur les bords, concentre en un point les rayons qui arrivent parallèlement à son axe. Ce point est le **foyer**. Sa distance à la lentille est la **distance focale** $f$. Une lentille **divergente**, plus mince au centre, écarte les rayons les uns des autres. Les formules suivantes s’appliquent aux lentilles minces, dont l’épaisseur est faible devant les distances considérées, et aux rayons proches de l’axe.
:::

:::teorema{#lenti titolo="Convention de signe et points conjugués"}
Un objet est situé à une distance $p$ de la lentille. La lentille en forme une image à une distance $q$. La **relation de conjugaison des lentilles minces** relie les trois distances et le **grandissement** $M$ est le rapport de la hauteur $h_i$ de l’image à la hauteur $h_o$ de l’objet
$$
\dfrac1f=\dfrac1p+\dfrac1q,\qquad
q=\dfrac{fp}{p-f},\qquad M=\dfrac{h_i}{h_o}=-\dfrac qp.
$$
Les signes ont une signification précise.

- $f$ est positif pour une lentille convergente et négatif pour une lentille divergente.
- $q$ est positif si l’image se forme sur le côté opposé à l’objet. L’image est **réelle**. Les rayons la traversent effectivement et l’on peut la recueillir sur un écran.
- $q$ est négatif si l’image se forme du même côté que l’objet. L’image est **virtuelle**. On la voit en regardant à travers la lentille mais on ne peut pas la recueillir sur un écran.
- $M$ est négatif si l’image est renversée et positif si elle est droite. L’image est agrandie si $|M|>1$ et réduite si $|M|<1$.

La **puissance** d’une lentille est $\mathcal D=\dfrac1f$, avec $f$ en mètres. Il est mesuré en **dioptries**. Une lentille telle que $f=0.50\,\mathrm m$ a une vergence de 2 dioptries. C’est la grandeur indiquée sur les ordonnances de lunettes.
:::

:::osservazione{titolo="Construction d’images réelles et virtuelles"}
| Position de l’objet | Position et nature de l’image |
| --- | --- |
| $p>2f$ | $f<q<2f$, réel, inversé, diminué |
| $p=2f$ | $q=2f$, réelle, renversée et de même taille |
| $f<p<2f$ | $q>2f$, réel, inversé, agrandi |
| $p=f$ | rayons émergents parallèles, aucune image à distance finie |
| $0<p<f$ | $q<0$, virtuel, droit, agrandi |

![Trois rayons principaux forment une image inversée réelle pour un objet au-delà du double de la longueur focale.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/lens-real-fr.svg)

L’image est construite sur le dessin avec trois rayons à partir de la pointe de l’objet.

1. Le rayon parallèle à l’axe, après la lentille, passe par le foyer de l’autre côté.
2. Le rayon passant par le centre de la lentille continue tout droit.
3. Le rayon passant par le foyer sur le côté objet, après la lentille, émerge parallèlement à l’axe.

Les trois rayons se rencontrent à l’extrémité de l’image. Avec $f=10\,\mathrm{cm}$ et $p=30\,\mathrm{cm}$, l’équation donne $\dfrac1q=\dfrac1{10}-\dfrac1{30}=\dfrac{2}{30}$, donc $q=15\,\mathrm{cm}$. Le grossissement est $M=-\dfrac{15}{30}=-\dfrac12$. L’image est réelle, inversée et la moitié aussi grande que l’objet. C’est le cas de l’œil et de la caméra.

![Les rayons divergents et les extensions arrière localisent une image virtuelle verticale.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/lens-virtual-fr.svg)

Avec la même lentille, si l’objet se trouve entre le foyer et la lentille, $p=6\,\mathrm{cm}$, l’équation donne $\dfrac1q=\dfrac1{10}-\dfrac16=-\dfrac{4}{60}$, donc $q=-15\,\mathrm{cm}$. Le grossissement est $M=-\dfrac{-15}{6}=2.5$. Le signe moins de $q$ indique que l’image est virtuelle et se trouve du même côté que l’objet. Après la lentille, les rayons se sont écartés, et seules leurs extensions arrière se rencontrent. L’image est dressée et agrandie deux fois et demie. C’est le cas de la loupe. Lorsque l’objet est très proche du foyer, $p-f$ est petit et un petit changement dans $p$ change grandement $q$.
:::
