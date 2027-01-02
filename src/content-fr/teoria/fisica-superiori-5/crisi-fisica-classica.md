---
titolo: "Rayonnement du corps noir, effet photoélectrique et effet Compton"
sommario: "Étudier le rayonnement des corps chauds et l’hypothèse des quanta d’énergie de Planck. Expliquer l’effet photoélectrique à l’aide du modèle des photons d’Einstein et montrer comment l’effet Compton met en évidence la quantité de mouvement des photons."
---

## Rayonnement thermique et corps noirs

:::definizione{#radiazione-termica titolo="Rayonnement thermique"}
Tout objet dont la température est supérieure au zéro absolu émet des ondes électromagnétiques produites par l’agitation thermique des charges qui le constituent. Cette émission s’appelle **rayonnement thermique**. Ce rayonnement contient toutes les longueurs d’onde, avec des intensités différentes. La puissance émise augmente avec la température. À température ambiante, un objet émet presque exclusivement dans l’infrarouge, invisible à l’œil humain. Un fil de fer chauffé au-delà de $800\,^\circ\mathrm{C}$ devient incandescent et rouge. À mesure que sa température augmente, il devient jaune puis blanc, car une fraction croissante du rayonnement se situe dans le domaine visible. Pour les ondes électromagnétiques, voir le chapitre sur les équations de Maxwell et les ondes électromagnétiques.
:::

:::definizione{#corpo-nero titolo="Corps noir"}
Un objet qui absorbe *tout* incident de rayonnement sur lui, à chaque longueur d’onde, est appelé un **corps noir**. Une cavité aux parois opaques et un petit trou fournit un bon modèle. Le rayonnement entrant dans le trou reflète plusieurs fois les parois, qui en absorbent une partie à chaque réflexion. La probabilité qu’il s’échappe à nouveau à travers le trou est donc négligeable. Le trou agit ainsi comme une surface parfaitement absorbante.

Lorsque les parois sont à la température $T$, le rayonnement thermique de la cavité émerge par le trou. Les expériences montrent *que* la distribution de ce rayonnement sur la longueur d’onde dépend uniquement de la température, indépendamment du matériau ou de la forme de la cavité. Cela fait d’un corps noir le cas le plus simple à étudier. Le Soleil, d’autres étoiles et un filament d’ampoule émettent des radiations qui se rapprochent du rayonnement du corps noir.

::grafico{assi=0 uguale=1 linee="0,1.3 0,0 4,0 4,3 0,3 0,1.7;0,1.5 2.2,0 4,1.9 1.4,3 0.4,2.2" vettori="-1.6,1.5,-0.1,1.5,Lumière" etichette="-0.45,1.05,trou" xmin=-2 xmax=4.6 ymin=-0.5 ymax=3.5 titolo="Modèle de corps noir. Le rayonnement entrant dans le trou est réfléchi et partiellement absorbé chaque fois qu’il frappe un mur. La probabilité qu’il s’échappe à nouveau dans le trou est négligeable"}

:::

:::definizione{#intensita-spettrale titolo="Intensité spectrale"}
La puissance émise par un corps noir est répartie sur une gamme de longueurs d’onde. L’**intensité spectrale** $I(\lambda)$ est la puissance émise par unité de surface par unité d’intervalle de longueur d’onde près de $\lambda$. Son graphique en fonction de $\lambda$ est appelé la courbe du corps noir. La surface sous la courbe est la puissance totale émise par unité de surface.

Les courbes mesurées ont toutes la même forme générale. L’intensité est presque nulle à de très courtes longueurs d’onde, augmente jusqu’à un maximum, puis diminue lentement. À mesure que la température augmente, la courbe augmente à chaque point et son pic se déplace vers des longueurs d’onde plus courtes. Par exemple, à $5000\,\mathrm{K}$, le pic se situe à $580\,\mathrm{nm}$, dans le spectre visible. À $4000\,\mathrm{K}$, il se trouve à $725\,\mathrm{nm}$, au bord de l’infrarouge, et la zone sous la courbe est plus petite par un facteur d’environ $2.4$.

::grafico{f="100/(x^5*(exp(2.88/x)-1));100/(x^5*(exp(3.6/x)-1))" punti="0.58,10.7,pieno;0.725,3.51,pieno" segmenti="0.58,0,0.58,10.7;0.725,0,0.725,3.51" xmin=-0.2 xmax=3.2 ymin=-0.5 ymax=12 nomi="λ,I" legenda="T = 5000\,\mathrm{K};T = 4000\,\mathrm{K}" titolo="Blackbody tourne à deux températures, avec $\lambda$ en micromètres et $I$ en unités arbitraires. A la température la courbe est plus élevée et atteint des sommets à une longueur d’onde plus courte"}

:::

## Lois de Stefan-Boltzmann et de Wien

:::teorema{#legge-stefan-boltzmann titolo="Loi de Stefan-Boltzmann"}
Un corps noir de surface $A$ à température absolue $T$ émet de la puissance
$$
P = \sigma A T^4 ,
\qquad
\sigma = 5.67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)} ,
$$
où $\sigma$ est la **constante Stefan–Boltzmann**. C’est une loi empirique. La puissance est proportionnelle à la quatrième puissance de température, donc doubler la température augmente la puissance émise par un facteur de $2^4 = 16$. La loi nous permet de calculer une puissance de sortie de stars à partir de sa température de surface.

Le Soleil a un rayon $R = 6.96 \cdot 10^{8}\,\mathrm{m}$ et une température de surface $T = 5800\,\mathrm{K}$. Sa surface est $4\pi R^2$, donc sa puissance émise est
$$
P = 5.67 \cdot 10^{-8} \cdot 4\pi \cdot \left( 6.96 \cdot 10^{8} \right)^2 \cdot 5800^4\,\mathrm{W} \approx 3.9 \cdot 10^{26}\,\mathrm{W} .
$$
:::

:::esempio{#potenza-corpo-umano titolo="Rayonnement émis par le corps humain"}
Dans l’infrarouge, le corps humain émet presque comme un corps noir. Pour une surface de $1.8\,\mathrm{m^2}$ et une température de $310\,\mathrm{K}$, la puissance émise est
$$
P = 5.67 \cdot 10^{-8} \cdot 1.8 \cdot 310^4\,\mathrm{W} \approx 9.4 \cdot 10^{2}\,\mathrm{W} .
$$
Le corps absorbe également les radiations des murs de la pièce. Si les parois sont à $293\,\mathrm{K}$, la puissance absorbée est $5.67 \cdot 10^{-8} \cdot 1.8 \cdot 293^4\,\mathrm{W} \approx 7.5 \cdot 10^{2}\,\mathrm{W}$. La puissance nette perdue par les rayonnements est donc la différence, environ $1.9 \cdot 10^{2}\,\mathrm{W}$.
:::

:::teorema{#legge-di-wien titolo="Loi de déplacement de Wien"}
La longueur d’onde $\lambda_{\max}$ à laquelle la courbe du corps noir atteint des pics est inversement proportionnelle à la température absolue :
$$
\lambda_{\max}\, T = 2.90 \cdot 10^{-3}\,\mathrm{m\cdot K} .
$$
C’est une loi empirique. Il explique pourquoi un objet change de couleur du rouge au blanc en se réchauffe, et il nous permet de mesurer la température d’un objet éloigné de la couleur de sa lumière. Le corps humain, à $310\,\mathrm{K}$, a son pic d’émission à
$$
\lambda_{\max} = \frac{2.90 \cdot 10^{-3}}{310}\,\mathrm{m} \approx 9.4 \cdot 10^{-6}\,\mathrm{m} = 9.4\,\mu\mathrm{m} ,
$$
dans l’infrarouge. Les caméras thermiques fonctionnent dans cette gamme de longueurs d’onde.
:::

:::esempio{#temperatura-del-sole titolo="Température de surface du Soleil"}
Le spectre de la lumière du soleil atteint des sommets près de $\lambda_{\max} = 500\,\mathrm{nm}$. Le soleil est traité comme un corps noir, **Droit Wien-S** donne
$$
T = \frac{2.90 \cdot 10^{-3}\,\mathrm{m\cdot K}}{5.00 \cdot 10^{-7}\,\mathrm{m}} = 5.80 \cdot 10^{3}\,\mathrm{K} .
$$
C’est la température utilisée pour calculer la puissance de sortie de Suns avec la loi Stefan-Boltzmann. Une étoile rouge avec un pic à $725\,\mathrm{nm}$ a la température $4.0 \cdot 10^{3}\,\mathrm{K}$, et une étoile bleue avec un pic à $290\,\mathrm{nm}$ a la température $1.0 \cdot 10^{4}\,\mathrm{K}$.
:::

## Hypothèse de Planck

:::osservazione{#problema-corpo-nero titolo="La courbe du corps noir et la physique classique"}
À la fin du XIXe siècle, les physiciens ont essayé de déterminer la forme de la courbe du corps noir en utilisant l’électromagnétisme et la thermodynamique Maxwell. Le calcul classique (la loi Rayleigh-Jeans) attribue la même énergie moyenne, proportionnelle à $T$, à chaque mode d’oscillation des ondes dans la cavité. Le nombre de modes augmente sans liaison à mesure que la longueur d’onde diminue, de sorte que la courbe classique augmente comme $\dfrac{1}{\lambda^4}$ pour $\lambda \to 0$. La théorie classique décrit bien les longueurs d’onde longues, mais prédit une intensité infinie dans la limite ultraviolette et la puissance totale infinie, tandis que la courbe mesurée approche de zéro. Cette différence est devenue connue sous le nom de *catastrophe ultraviolette*.

::grafico{f="100/(x^5*(exp(2.88/x)-1));100/(2.88*x^4)" xmin=-0.2 xmax=3.2 ymin=-0.5 ymax=12 nomi="λ,I" legenda="\text{courbe expérimentale};\text{prédiction classique}" titolo="Corps noir à $5000\,\mathrm{K}$, avec $\lambda$ en micromètres. La prédiction classique est en accord avec la courbe expérimentale à grande $\lambda$ et croît sans liaison à petite $\lambda$"}

:::

:::teorema{#ipotesi-di-planck titolo="Hypothèse de Planck"}
En 1900, Planck a proposé que les charges dans les parois de la cavité oscillant à la fréquence $f$ peuvent avoir seulement les énergies
$$
E = n h f ,
\qquad
n = 0, 1, 2, 3, \dots
$$
où $h$ est une nouvelle constante, maintenant appelée **Constante de Planck** :
$$
h = 6.63 \cdot 10^{-34}\,\mathrm{J\cdot s} .
$$
C’est un postulat. Un oscillateur d’énergie change donc en étapes, et la plus petite quantité $hf$ qu’il peut émettre ou absorber est appelée un **quantique d’énergie**. Avec cette hypothèse Planck a dérivé une formule qui est en accord avec les courbes expérimentales à chaque température. Pour un oscillateur de fréquence $f = 5.00 \cdot 10^{14}\,\mathrm{Hz}$, correspondant à la lumière visible, un quantique est
$$
hf = 6.63 \cdot 10^{-34} \cdot 5.00 \cdot 10^{14}\,\mathrm{J} \approx 3.3 \cdot 10^{-19}\,\mathrm{J} .
$$

::grafico{assi=0 uguale=1 linee="0,0 3,0;0,1 3,1;0,2 3,2;0,3 3,3;0,4 3,4" vettori="1.5,1,1.5,2;2.3,3,2.3,2" etichette="3.2,0,E = 0;3.2,1,E = hf;3.2,2,E = 2hf;3.2,3,E = 3hf;3.2,4,E = 4hf;0.55,1.5,absorbe;1.45,2.5,émet" xmin=-0.5 xmax=5 ymin=-0.5 ymax=4.5 titolo="Énergies permises pour un oscillateur de fréquence $f$ selon le modèle de Planck. L’énergie ne change que par étapes, et l’écart entre les niveaux adjacents est d’un quantique $hf$"}

:::

:::osservazione{#perche-planck-funziona titolo="Comment les quanta expliquent la forme de la courbe"}
Les longueurs d’onde courtes correspondent à des fréquences élevées et donc à une grande quanta $hf$. Lorsqu’un quantum est beaucoup plus grand que l’énergie typique du mouvement thermique, presque tous les oscillateurs de cette fréquence restent dans l’état $n = 0$ et n’émettent presque aucun rayonnement. Ceci explique pourquoi la courbe approche de zéro pour $\lambda \to 0$. À de longues longueurs d’onde, le quantum est petit, les étapes énergétiques sont imperceptibles, et la prédiction classique est récupérée.

La formule de Planck donnant l’intensité spectrale s’écrit
$$
I(\lambda) = \frac{2\pi h c^2}{\lambda^5} \cdot \frac{1}{e^{\frac{hc}{\lambda k T}} - 1} ,
$$
où $k = 1.38 \cdot 10^{-23}\,\mathrm{J/K}$ est la constante de Boltzmann. Trouver le maximum et évaluer une loi intégrale Wien, et la loi Stefan-Boltzmann, respectivement, avec les valeurs expérimentales observées des constantes.
:::

:::esempio{#quanti-oggetti-macroscopici titolo="Quanta dans les objets de tous les jours"}
Un pendule oscillant à la fréquence $f = 1.0\,\mathrm{Hz}$ avec de l’énergie $E = 0.050\,\mathrm{J}$ ne peut changer son énergie que par étapes de $hf = 6.63 \cdot 10^{-34}\,\mathrm{J}$. Le nombre quantique de son état est
$$
n = \frac{E}{hf} = \frac{0.050}{6.63 \cdot 10^{-34}} \approx 7.5 \cdot 10^{31} .
$$
Un changement d’un quantum modifie l’énergie d’environ une partie de $10^{32}$, trop petite pour être détectée dans n’importe quelle mesure. L’énergie apparaît donc en continu dans les objets macroscopiques. Parmi les oscillateurs considérés ici, seuls les atomiques présentent des degrés d’énergie perceptibles, à des fréquences de $10^{14}$ ou $10^{15}\,\mathrm{Hz}$.
:::

## Caractéristiques expérimentales de l’effet photoélectrique

:::definizione{#effetto-fotoelettrico titolo="Effet photoélectrique"}
L’**effet photoélectrique** est l’émission d’électrons provenant d’un métal exposé au rayonnement électromagnétique. Les électrons émis sont appelés photoélectrons. Par exemple, une plaque de zinc chargée négativement, reliée à un électroscope, décharge sous éclairage ultraviolet parce qu’elle perd des électrons. Sous la lumière visible, même à haute intensité, il reste chargé.
:::

:::definizione{#fotocella titolo="Photocellules et potentiel d’arrêt"}
L’effet peut être étudié avec un **photocellule**, un tube de verre évacué contenant deux électrodes métalliques. La lumière frappe la cathode, qui émet des électrons, et l’anode les recueille. Une alimentation réglable maintient une tension $V$ entre l’anode et la cathode, et un ammètre mesure le courant $I$ en raison des électrons atteignant l’anode.

Si l’anode est à un potentiel plus élevé que la cathode ($V > 0$), le champ électrique accélère les électrons vers l’anode. Une fois que $V$ est assez grand, l’anode les recueille tous. Le courant atteint alors son maximum, appelé le **courant de saturation**. La réversibilité de la polarité ($V < 0$) fait ralentir le champ des électrons, et seuls ceux qui ont assez d’énergie cinétique atteignent l’anode. Le **potentiel d’arrêt** $V_0$ est l’amplitude de la tension de ralentissement qui réduit le courant à zéro.

::grafico{assi=0 uguale=1 curve="2.5+2.4*cos(t),1+1.3*sin(t),0,6.29;3.4+0.25*cos(t),-1.2+0.25*sin(t),0,6.29" linee="1,0.2 1,1.8;4,0.2 4,1.8;1,0.2 1,-1.2 2.4,-1.2;2.6,-1.2 3.15,-1.2;3.65,-1.2 4,-1.2 4,0.2;2.4,-0.9 2.4,-1.5;2.6,-1.05 2.6,-1.35" vettori="-0.6,2.8,0.9,1.5,Lumière;1.2,1,3.8,1,e⁻" etichette="-0.45,1.0,Cathode;5.45,1.0,Anode;2.5,-1.75,V;3.4,-1.65,A" xmin=-1.2 xmax=6.2 ymin=-2.1 ymax=3.1 legenda=0 titolo="Une cellule photo. La lumière frappe la cathode et les électrons émis se déplacent vers l’anode. L’alimentation détermine la tension $V$ entre l’anode et la cathode, et l’ampmètre mesure le courant"}

Un électron qui quitte la cathode avec de l’énergie cinétique $K$ et traverse une tension de retard $|V|$ perd de l’énergie $e|V|$, donc il atteint l’anode si $K \ge e|V|$. Le courant tombe à zéro lorsque la tension s’arrête même les électrons les plus rapides. Le potentiel d’arrêt mesure donc l’énergie cinétique maximale des photoélectrons :
$$
e V_0 = K_{\max} .
$$
Par exemple, si $V_0 = 0.80\,\mathrm{V}$, les électrons les plus rapides ont une énergie cinétique $K_{\max} = 0.80\,\mathrm{eV} = 1.28 \cdot 10^{-19}\,\mathrm{J}$.
:::

:::osservazione{#osservazioni-fotoelettrico titolo="Observations expérimentales"}
Les expériences avec des photocellules, répétées avec différents métaux et avec la lumière de différentes fréquences et intensités, donnent les résultats suivants.

- Chaque métal a une **fréquence seuil** $f_0$. La lumière au-dessous de $f_0$ ne provoque aucune émission d’électrons, quelle que soit son intensité. Au-dessus de $f_0$, l’émission se produit même avec une lumière très faible.
- L’énergie cinétique maximale des photoélectrons, mesurée à l’aide du potentiel d’arrêt, augmente linéairement avec la fréquence et ne dépend *pas* de l’intensité lumineuse.
- L’intensité lumineuse ne change que le nombre d’électrons émis par seconde, et le courant de saturation est proportionnel à l’intensité.
- Les émissions sont immédiates. Les électrons laissent le métal dans $10^{-9}\,\mathrm{s}$ de l’arrivée de la lumière, même lorsque la lumière est très faible.

::grafico{f="max(0,4*(1-exp(-(x+1.2)/0.5)));max(0,2*(1-exp(-(x+1.2)/0.5)))" punti="-1.2,0,pieno,−V₀" xmin=-2 xmax=4 ymin=-0.5 ymax=5 nomi="V,I" legenda="\text{intensité lumineuse plus élevée};\text{intensité lumineuse inférieure}" titolo="Courant $I$ versus tension $V$ entre l’anode et la cathode, pour la lumière de la même fréquence à deux intensités. Le courant de saturation est proportionnel à l’intensité, mais le potentiel d’arrêt $V_0$ est le même"}

:::

:::osservazione{#contrasto-teoria-ondulatoria titolo="Désaccord avec la théorie ondulatoire classique"}
Selon la théorie de Maxwell, la lumière est une onde qui transporte l’énergie en continu, et son intensité est proportionnelle au carré de l’amplitude du champ électrique. Une onde plus intense exerce de plus grandes forces sur les électrons et devrait donc produire des électrons plus rapides. Une onde de n’importe quelle fréquence devrait également éjecter des électrons si son intensité est suffisamment élevée. Les observations contredisent les deux prédictions.

Le temps d’émission est également en désaccord avec la théorie classique des ondes. Considérer la lumière d’intensité $1.0 \cdot 10^{-2}\,\mathrm{W/m^2}$ frappant un métal qui nécessite $2.3\,\mathrm{eV} = 3.7 \cdot 10^{-19}\,\mathrm{J}$ pour libérer un électron. Si un électron recueille l’incident énergétique sur une zone comparable à celle d’un atome, $\pi \left( 1.0 \cdot 10^{-10}\,\mathrm{m} \right)^2 \approx 3.1 \cdot 10^{-20}\,\mathrm{m^2}$, il reçoit la puissance $3.1 \cdot 10^{-22}\,\mathrm{W}$ et accumule l’énergie requise dans
$$
\Delta t = \frac{3.7 \cdot 10^{-19}\,\mathrm{J}}{3.1 \cdot 10^{-22}\,\mathrm{W}} \approx 1.2 \cdot 10^{3}\,\mathrm{s} ,
$$
ou environ 20 minutes. Les émissions observées sont immédiates.
:::

## Photons et équation d’Einstein

:::teorema{#fotone titolo="Hypothèse photonique d’Einstein"}
En 1905, Einstein propose que la lumière de la fréquence $f$ soit constituée de paquets d’énergie, plus tard appelée **photons**, chacun avec de l’énergie
$$
E = h f = \frac{h c}{\lambda} .
$$
Ce postulat étend l’hypothèse de Planck au rayonnement lui-même. Même au fur et à mesure que le rayonnement se déplace, son énergie est quantifiée, et un photon est absorbé ou émis dans son ensemble. Dans un faisceau lumineux, l’intensité est proportionnelle au nombre de photons passant par une zone unitaire en une seconde. Un photon vert avec $\lambda = 500\,\mathrm{nm}$ a de l’énergie
$$
E = \frac{6.63 \cdot 10^{-34} \cdot 3.00 \cdot 10^{8}}{5.00 \cdot 10^{-7}}\,\mathrm{J} \approx 3.98 \cdot 10^{-19}\,\mathrm{J} \approx 2.49\,\mathrm{eV} ,
$$
et une puissance d’émission laser $1.0\,\mathrm{mW}$ à $650\,\mathrm{nm}$ émet des photons $\dfrac{1.0 \cdot 10^{-3}}{3.06 \cdot 10^{-19}} \approx 3.3 \cdot 10^{15}$ par seconde.
:::

:::osservazione{#energia-fotone-ev titolo="Énergie d’un photon en électronvolts"}
Les calculs impliquant des photons utilisent souvent le produit $hc = 6.63 \cdot 10^{-34} \cdot 3.00 \cdot 10^{8}\,\mathrm{J\cdot m} = 1.99 \cdot 10^{-25}\,\mathrm{J\cdot m}$. Diviser par $1.60 \cdot 10^{-19}\,\mathrm{J/eV}$ et convertir en nanomètres donne $hc \approx 1.24 \cdot 10^{3}\,\mathrm{eV\cdot nm}$, donc
$$
E\,(\text{dans eV}) \approx \frac{1240}{\lambda\,(\text{en nm})} .
$$
Les photons de lumière visibles, avec des longueurs d’onde entre $380\,\mathrm{nm}$ et $750\,\mathrm{nm}$, ont donc des énergies entre environ $3.3\,\mathrm{eV}$ et $1.7\,\mathrm{eV}$.
:::

:::definizione{#lavoro-di-estrazione titolo="Travail d’extraction"}
Les électrons de conduction sont libres de se déplacer dans un métal, mais sont retenus en arrière à sa surface. Le **travail d’extraction** $W_0$ est l’énergie minimale qui doit être fournie à un électron pour l’enlever du métal. Sa valeur dépend du métal et est habituellement donnée en volts d’électrons. Les valeurs typiques sont $2.1\,\mathrm{eV}$ pour le césium, $2.3\,\mathrm{eV}$ pour le sodium, $2.9\,\mathrm{eV}$ pour le calcium, $4.3\,\mathrm{eV}$ pour le zinc et $4.7\,\mathrm{eV}$ pour le cuivre. Les électrons les moins étroitement liés nécessitent exactement $W_0$. Les autres ont besoin de plus d’énergie.
:::

:::teorema{#equazione-di-einstein titolo="Équation d’Einstein pour l’effet photoélectrique"}
Lorsqu’un photon de fréquence $f$ est absorbé par un électron dans un métal du travail d’extraction $W_0$, l’énergie cinétique maximale de l’électron émis est
$$
K_{\max} = h f - W_0 .
$$
L’équation découle de l’hypothèse du photon et de la conservation de l’énergie. L’électron reçoit toute l’énergie $hf$ du photon et utilise au moins $W_0$ pour échapper au métal, laissant au plus l’énergie cinétique $hf - W_0$. Les électrons les moins étroitement liés atteignent cette valeur. Si une plaque de sodium ($W_0 = 2.30\,\mathrm{eV}$) est éclairée par la lumière de la longueur d’onde $400\,\mathrm{nm}$, les photons ont de l’énergie $\dfrac{hc}{\lambda} \approx 3.11\,\mathrm{eV}$, donc $K_{\max} \approx 3.11\,\mathrm{eV} - 2.30\,\mathrm{eV} = 0.81\,\mathrm{eV}$ et le potentiel d’arrêt est $V_0 \approx 0.81\,\mathrm{V}$.
:::

:::definizione{#frequenza-di-soglia titolo="Fréquence seuil et longueur d’onde limite"}
Un électron n’est émis que si $K_{\max} \ge 0$, ou équivalent si $hf \ge W_0$. Un métal **fréquence seuil** est donc
$$
f_0 = \frac{W_0}{h} ,
$$
et sa **longueur d’onde seuil** correspondant est $\lambda_0 = \dfrac{c}{f_0} = \dfrac{hc}{W_0}$. L’effet photoélectrique se produit pour $f \ge f_0$, soit l’équivalent pour $\lambda \le \lambda_0$. Pour le sodium,
$$
f_0 = \frac{2.30 \cdot 1.60 \cdot 10^{-19}}{6.63 \cdot 10^{-34}}\,\mathrm{Hz} \approx 5.55 \cdot 10^{14}\,\mathrm{Hz} ,
\qquad
\lambda_0 = \frac{3.00 \cdot 10^{8}}{5.55 \cdot 10^{14}}\,\mathrm{m} \approx 540\,\mathrm{nm} ,
$$
Ainsi, les électrons de lumière bleu et violet éjectent du sodium, alors que les lumières jaune et rouge ne le font pas. Pour le zinc, avec $W_0 = 4.3\,\mathrm{eV}$, le seuil est $\lambda_0 \approx 290\,\mathrm{nm}$, dans l’ultraviolet, comme dans l’expérience de l’électroscope.
:::

:::osservazione{#spiegazione-osservazioni titolo="Comment l’hypothèse photonique explique les observations"}
- Chaque électron absorbe un seul photon. Si $hf < W_0$, aucun photon n’a assez d’énergie. L’intensité croissante augmente le nombre de photons sans changer l’énergie de chacun, donc il n’y a pas d’émission en dessous de la fréquence seuil.
- L’énergie cinétique maximale $hf - W_0$ dépend de la fréquence et non du nombre de photons, donc elle est indépendante de l’intensité.
- Le nombre d’électrons émis par seconde est proportionnel au nombre de photons arrivant par seconde, de sorte que le courant de saturation est proportionnel à l’intensité.
- Un photon transfère son énergie à un électron en un seul événement, de sorte que l’émission commence dès que le premier photon arrive.
:::

:::attenzione{#intensita-ed-energia}
L’intensité lumineuse et l’énergie photonique sont différentes quantités. Le doublement de l’intensité ne double pas l’énergie cinétique des photoélectrons. Par exemple, la lumière de l’incident de longueur d’onde $400\,\mathrm{nm}$ sur le sodium donne $K_{\max} \approx 0.81\,\mathrm{eV}$ à n’importe quelle intensité. Le doublement de l’intensité ne fait que doubler le courant de saturation. Pour augmenter $K_{\max}$, la fréquence doit augmenter.
:::

## Potentiel d’arrêt et mesure de la constante de Planck

::::teorema{#potenziale-arresto-frequenza titolo="Potentiel d’arrêt en fonction de la fréquence"}
Pour un métal de travail $W_0$ allumé par la lumière de la fréquence $f \ge f_0$, le potentiel d’arrêt est
$$
V_0 = \frac{h}{e}\, f - \frac{W_0}{e} .
$$
Le graphique de $V_0$ contre $f$ est donc une droite avec la pente $\dfrac{h}{e}$, traversant l’axe de fréquence à la fréquence seuil $f_0$. La pente est la même pour tous les métaux et égale $\dfrac{6.63 \cdot 10^{-34}}{1.60 \cdot 10^{-19}}\,\mathrm{V\cdot s} \approx 4.14 \cdot 10^{-15}\,\mathrm{V\cdot s}$. Seule la fréquence seuil change. Le graphique fournit donc une façon de mesurer $h$.

::grafico{f="(x>=5.55?0.4144*x-2.30:NaN);(x>=10.38?0.4144*x-4.30:NaN)" segmenti="0,-2.3,5.55,0;0,-4.3,10.38,0" punti="5.55,0,pieno;10.38,0,pieno" etichette="5.2,0.45,f₀;10.1,0.45,f₀" xmin=-0.5 xmax=16.5 ymin=-5 ymax=5 nomi="f,V₀" legenda="\text{sodium};\text{zinc}" titolo="Potentiel d’arrêt $V_0$ dans les volts par rapport à la fréquence $f$ dans les unités de $10^{14}\,\mathrm{Hz}$ pour le sodium et le zinc. Les droites ont la même pente $\dfrac{h}{e}$ et traversent l’axe de fréquence aux fréquences de seuil respectives. L’extension en tirets traverse l’axe $V_0$ à $-\dfrac{W_0}{e}$"}

:::dimostrazione
Le potentiel d’arrêt et l’énergie cinétique maximale sont liés par $e V_0 = K_{\max}$. Par **équation d’Einstein**, $K_{\max} = hf - W_0$, donc
$$
e V_0 = h f - W_0 .
$$
La division des deux côtés par $e$ donne $V_0 = \dfrac{h}{e}\, f - \dfrac{W_0}{e}$. Poser $V_0 = 0$ donne $f = \dfrac{W_0}{h} = f_0$, de sorte que la droite traverse l’axe de fréquence à la fréquence seuil.
:::
::::

:::esempio{#misura-di-h titolo="Mesurer h à partir de deux points de la droite"}
Entre 1914 et 1916, Millikan a mesuré le potentiel d’arrêt de plusieurs métaux à différentes fréquences. Ses données se trouvaient sur des droites droites parallèles, dont la pente donnait une valeur de $h$ en accord avec Plancks, confirmant l’équation d’Einstein. Supposons que les mesures sur un métal donnent $V_1 = 0.60\,\mathrm{V}$ à $f_1 = 7.0 \cdot 10^{14}\,\mathrm{Hz}$ et $V_2 = 1.84\,\mathrm{V}$ à $f_2 = 1.00 \cdot 10^{15}\,\mathrm{Hz}$. La pente de la droite est $\dfrac{h}{e}$, donc
$$
h = e\, \frac{V_2 - V_1}{f_2 - f_1} = 1.60 \cdot 10^{-19} \cdot \frac{1.84 - 0.60}{3.0 \cdot 10^{14}}\,\mathrm{J\cdot s} \approx 6.6 \cdot 10^{-34}\,\mathrm{J\cdot s} .
$$
Un seul point de la droite suffit pour déterminer le travail d’extraction. On a $\dfrac{W_0}{e} = \dfrac{h}{e}\, f_1 - V_1 \approx 2.89\,\mathrm{V} - 0.60\,\mathrm{V} \approx 2.3\,\mathrm{V}$, d’où $W_0 \approx 2.3\,\mathrm{eV}$, la valeur obtenue pour le sodium.
:::

## Quantité de mouvement d’un photon

:::richiamo{titolo="Énergie et quantité de mouvement en relativité"}
Une particule de masse $m$, d’énergie totale $E$ et de quantité de mouvement $p$ vérifie $E^2 = p^2 c^2 + m^2 c^4$. Pour une particule de masse zéro, cette relation devient $E = pc$. Voir le chapitre sur la dynamique et l’énergie dans la relativité spéciale.
:::

::::teorema{#quantita-di-moto-fotone titolo="Quantité de mouvement d’un photon"}
La quantité de mouvement d’un photon de longueur d’onde $\lambda$ a pour norme
$$
p = \frac{h}{\lambda} = \frac{h f}{c} ,
$$
pointant dans la direction dans laquelle la lumière se déplace. Le photon voyage à la vitesse $c$, qu’une particule de masse non nulle ne peut atteindre. Le photon a donc une masse nulle. Les photons de la lumière visible ont de très faibles quantités de mouvement. Par exemple, à $500\,\mathrm{nm}$,
$$
p = \frac{6.63 \cdot 10^{-34}}{5.00 \cdot 10^{-7}}\,\mathrm{kg\cdot m/s} \approx 1.33 \cdot 10^{-27}\,\mathrm{kg\cdot m/s} .
$$
Cette quantité de mouvement est à l’origine de la pression de radiation, étudiée dans le chapitre sur les équations de Maxwell et les ondes électromagnétiques. Une surface qui absorbe les photons $N$ par seconde subit une force moyenne $N p$.

:::dimostrazione
La masse d’un photon est nulle. La relation entre l’énergie et la quantité de mouvement donne donc $E = pc$. L’énergie du photon est donc $E = hf$,
$$
p = \frac{E}{c} = \frac{h f}{c} .
$$
Comme $c = \lambda f$, nous avons $\dfrac{f}{c} = \dfrac{1}{\lambda}$ et donc $p = \dfrac{h}{\lambda}$.
:::
::::

## L’effet Compton

:::osservazione{#esperimento-compton titolo="Expérience de Compton"}
En 1923, Compton dirigea un faisceau de rayons X de longueur d’onde connue $\lambda$ sur un bloc de graphite et mesura la longueur d’onde du rayonnement dispersé à divers angles $\theta$ au faisceau. En plus du rayonnement de la longueur d’onde originale $\lambda$, il a trouvé le rayonnement de la longueur d’onde $\lambda' > \lambda$. La différence $\lambda' - \lambda$ augmente avec l’angle de diffusion et est indépendante du matériau cible. En théorie classique des ondes, les électrons de la cible oscillent à la fréquence de l’onde incidente et émettent des radiations à cette même fréquence, laissant le déplacement de la longueur d’onde inexpliqué. Compton l’a expliqué comme une collision entre un photon et un électron libre, en utilisant la conservation de l’énergie et de la quantité de mouvement.
:::

:::richiamo{titolo="Conservation de l’énergie et de la quantité de mouvement en relativité"}
Dans un système isolé, l’énergie totale et le vecteur de la quantité de mouvement sont conservés. Un électron de masse $m_e$ au repos a de l’énergie $m_e c^2$. Après le choc, si sa quantité de mouvement a pour norme $p_e$, son énergie $E_e$ vérifie $E_e^2 = p_e^2 c^2 + m_e^2 c^4$. Voir le chapitre sur la dynamique et l’énergie dans la relativité spéciale.
:::

::::teorema{#formula-compton titolo="Formule de la diffusion Compton"}
Un photon de longueur d’onde $\lambda$ se heurte à un électron libre initialement au repos et est dispersé à un angle $\theta$ dans sa direction d’origine. La longueur d’onde $\lambda'$ du photon dispersé satisfait
$$
\Delta\lambda = \lambda' - \lambda = \frac{h}{m_e c}\,(1 - \cos\theta) .
$$
Le déplacement de la longueur d’onde dépend uniquement de l’angle de diffusion. Il est zéro pour $\theta = 0^\circ$, égal $\dfrac{h}{m_e c}$ pour $\theta = 90^\circ$, et atteint sa valeur maximale $\dfrac{2h}{m_e c}$ pour $\theta = 180^\circ$, lorsque le photon est éparpillé tout droit. Le photon dispersé a une longueur d’onde plus longue et donc moins d’énergie. L’énergie perdue par le photon devient l’énergie cinétique de l’électron.

::grafico{assi=0 uguale=1 vettori="-3,0,-0.12,0,λ;0,0,1.92,1.61,λ′;0,0,1.64,-1.15,e⁻" segmenti="0,0,2.8,0" curve="0.8*cos(t),0.8*sin(t),0,0.698;0.6*cos(t),0.6*sin(t),-0.611,0" punti="0,0,pieno" etichette="1.0,0.35,θ;0.85,-0.25,φ" xmin=-3.3 xmax=3 ymin=-1.6 ymax=2 legenda=0 titolo="Effet Compton. Le photon de la longueur d’onde $\lambda$ frappe l’électron stationnaire. Le photon se disperse à l’angle $\theta$ avec la longueur d’onde $\lambda'$, et l’électron recule à l’angle $\varphi$ de l’autre côté de la direction initiale"}

:::dimostrazione
Nous écrivons les deux lois de conservation et éliminons les quantités d’électrons, qui ne sont pas mesurées. Soient $p = \dfrac{h}{\lambda}$ et $p' = \dfrac{h}{\lambda'}$ soient les grandeurs de la quantité de mouvement photon=s avant et après la collision. Ses énergies initiales et finales sont $pc$ et $p'c$.

**Conservation de l’énergie** donne $pc + m_e c^2 = p'c + E_e$, donc l’énergie électron, après la collision est
$$
E_e = c\,(p - p') + m_e c^2 .
$$
Prendre l’axe $x$ le long de la direction de photon’s incident et l’axe $y$ dans le plan de la collision, positif sur le côté de photon’s dispersé. **Conservation de la quantité de mouvement** donne $\vec{p} = \vec{p}\,' + \vec{p}_e$, ou $\vec{p}_e = \vec{p} - \vec{p}\,'$. Dans les composants,
$$
p_{e,x} = p - p' \cos\theta ,
\qquad
p_{e,y} = -p' \sin\theta ,
$$
et la norme carrée est
$$
\begin{aligned}
p_e^2 &= (p - p' \cos\theta)^2 + (p' \sin\theta)^2 \\[6pt]
&= p^2 - 2 p p' \cos\theta + p'^2 \cos^2\theta + p'^2 \sin^2\theta \\[6pt]
&= p^2 + p'^2 - 2 p p' \cos\theta ,
\end{aligned}
$$
parce que $\cos^2\theta + \sin^2\theta = 1$. Maintenant, remplacez $E_e$ et $p_e^2$ dans la relation $E_e^2 = p_e^2 c^2 + m_e^2 c^4$ :
$$
\left[ c\,(p - p') + m_e c^2 \right]^2 = c^2 \left( p^2 + p'^2 - 2 p p' \cos\theta \right) + m_e^2 c^4 .
$$
L’élargissement du carré sur la gauche donne
$$
c^2 \left( p^2 - 2 p p' + p'^2 \right) + 2 m_e c^3 (p - p') + m_e^2 c^4 = c^2 \left( p^2 + p'^2 - 2 p p' \cos\theta \right) + m_e^2 c^4 .
$$
Les termes $c^2 p^2$, $c^2 p'^2$ et $m_e^2 c^4$ apparaissent des deux côtés et s’annulent, laissant
$$
-2 c^2 p p' + 2 m_e c^3 (p - p') = -2 c^2 p p' \cos\theta .
$$
Le déplacement de $-2c^2 pp'$ à droite et la division par $2c^2$ donne
$$
m_e c\,(p - p') = p p' (1 - \cos\theta) .
$$
Diviser les deux côtés par $m_e c\, p p'$. Comme $\dfrac{p - p'}{p p'} = \dfrac{1}{p'} - \dfrac{1}{p}$, cela donne
$$
\frac{1}{p'} - \frac{1}{p} = \frac{1 - \cos\theta}{m_e c} .
$$
Enfin, $\dfrac{1}{p} = \dfrac{\lambda}{h}$ et $\dfrac{1}{p'} = \dfrac{\lambda'}{h}$, donc $\dfrac{\lambda' - \lambda}{h} = \dfrac{1 - \cos\theta}{m_e c}$. Le multipliage par $h$ donne la formule de diffusion Compton.
:::
::::

:::definizione{#lunghezza-onda-compton titolo="Longueur d’onde de Compton"}
La constante dans la formule de diffusion Compton est appelée l’électron, **Longueur d’onde de Compton** :
$$
\lambda_C = \frac{h}{m_e c} = \frac{6.63 \cdot 10^{-34}}{9.11 \cdot 10^{-31} \cdot 3.00 \cdot 10^{8}}\,\mathrm{m} \approx 2.43 \cdot 10^{-12}\,\mathrm{m} = 2.43\,\mathrm{pm} .
$$
C’est le déplacement de longueur d’onde d’un photon dispersé à $90^\circ$, et la formule peut être écrite comme $\Delta\lambda = \lambda_C (1 - \cos\theta)$. Pour les rayons X avec $\lambda = 50.0\,\mathrm{pm}$ dispersé à $90^\circ$, nous avons $\lambda' = 52.4\,\mathrm{pm}$. L’énergie photon=s change de $\dfrac{hc}{\lambda} \approx 24.9\,\mathrm{keV}$ à $\dfrac{hc}{\lambda'} \approx 23.7\,\mathrm{keV}$, et l’électron gagne en énergie cinétique $hc \left( \dfrac{1}{\lambda} - \dfrac{1}{\lambda'} \right) \approx 1.15\,\mathrm{keV}$.
:::

:::osservazione{#compton-e-luce-visibile titolo="Pourquoi l’expérience utilise des rayons X"}
Le poste $\Delta\lambda$ est indépendant de $\lambda$ et est au plus $2\lambda_C \approx 4.85\,\mathrm{pm}$. Pour la lumière visible avec $\lambda = 500\,\mathrm{nm}$, le décalage relatif est au plus $\dfrac{4.85 \cdot 10^{-12}}{5.00 \cdot 10^{-7}} \approx 9.7 \cdot 10^{-6}$, trop petit pour être mesuré avec les spectromètres disponibles à l’époque. Pour les rayons X avec des longueurs d’onde de quelques dizaines de picomètres, le déplacement relatif est de plusieurs pour cent et peut être facilement mesuré. Les énergies photoniques des rayons X de dizaines de keV dépassent également largement les énergies de liaison des électrons extérieurs dans les atomes de graphite, de sorte que ces électrons peuvent être traités comme libres et initialement au repos.

Les radiations dispersées à la longueur d’onde originale $\lambda$ proviennent d’électrons plus étroitement liés. Le photon frappe efficacement l’atome entier. La masse atomique, environ $2 \cdot 10^{4}$ fois plus grande, prend la place de $m_e$, ce qui rend $\Delta\lambda$ négligeable.
:::

## Dualité onde-corpuscule

:::osservazione{#dualismo-onda-corpuscolo titolo="Dualité onde-corpuscule de la lumière"}
L’interférence et la diffraction de la lumière sont expliquées par des ondes électromagnétiques et ne peuvent pas être expliquées par un modèle de particule classique. Les effets photoélectriques et Compton, à leur tour, s’expliquent par des photons qui transportent de l’énergie $hf$ et de la quantité de mouvement $\dfrac{h}{\lambda}$ et échangent ces quantités avec des électrons comme des particules dans une collision. La lumière présente donc un comportement à la fois comme onde et comme particule. Le comportement observé dépend de l’expérience. Ceci s’appelle **dualité des ondes et des particules**.

Les relations $E = hf$ et $p = \dfrac{h}{\lambda}$ relient les deux descriptions. Les quantités à gauche décrivent une particule, tandis que celles à droite décrivent une onde. La constante de Planck fixe l’échelle à laquelle le comportement corpusculaire devient perceptible. Par exemple, un faisceau lumineux de $1.0\,\mathrm{mW}$ transporte environ $10^{15}$ photons par seconde, c’est pourquoi la lumière semble être une onde continue dans la vie quotidienne.
:::

:::esempio{#interferenza-fotoni titolo="Interférence avec très peu de photons"}
Dans une expérience à double fente, l’intensité lumineuse est réduite jusqu’à ce qu’en moyenne un seul photon arrive à la fois. Un détecteur qui enregistre les arrivées individuelles remplace l’écran. Chaque photon est détecté en un seul point, comme une particule. Après des milliers d’arrivées, cependant, les points forment les franges d’interférence prédites par la théorie des ondes. L’onde détermine donc la probabilité qu’un photon arrive à chaque point. La même dualité s’applique aux électrons et autres particules, comme on l’a vu dans le chapitre sur l’atome de Bohr, les ondes de matière et le principe d’incertitude.
:::
