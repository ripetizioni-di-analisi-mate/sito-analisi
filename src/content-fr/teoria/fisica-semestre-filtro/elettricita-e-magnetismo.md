---
titolo: "Électricité, circuits et magnétisme"
sommario: "Étudier le signe des charges et les bilans d’énergie, analyser les circuits et les condensateurs, puis appliquer les lois de la force magnétique et de l’induction."
---

## Charges, interactions et choix du système

:::osservazione
La **Charge électrique** est une propriété des particules qui constituent la matière. Il existe deux types de charges, positives et négatives. Dans l’atome, les protons du noyau portent une charge positive et les électrons qui entourent le noyau une charge négative. Un corps est **neutre** s’il porte autant de charges positives que de charges négatives. Lorsque l’on frotte deux matériaux l’un contre l’autre, certains électrons passent de l’un à l’autre. Celui qui les reçoit se charge négativement et celui qui les perd positivement. Les charges ainsi acquises sont égales en valeur absolue. La charge ne se crée ni ne se détruit. Dans un système isolé, la somme algébrique des charges reste constante. C’est le **principe de conservation de la charge**.
:::

:::definizione{#coulomb titolo="Charge électrique et loi de Coulomb"}
La charge se mesure en coulombs (C). La plus petite charge libre en valeur absolue est la **charge élémentaire**, $e\simeq1.602\cdot10^{-19}\,\mathrm C$. Le proton porte la charge $+e$ et l’électron la charge $-e$. La charge de tout corps est un multiple entier de $e$. Deux charges exercent une force l’une sur l’autre. La **loi de Coulomb** donne l’intensité de cette force pour deux charges ponctuelles $q_1$ et $q_2$ immobiles dans le vide, séparées par une distance $r$
$$
F=k_e\dfrac{|q_1q_2|}{r^2},\qquad k_e=\dfrac{1}{4\pi\varepsilon_0}\simeq8.99\cdot10^9\,\mathrm{N\,m^2/C^2}.
$$
La force est dirigée suivant la droite joignant les deux charges. Deux charges de même signe se repoussent et deux charges de signes opposés s’attirent.
:::

:::osservazione
L’intensité de la force est proportionnelle à la valeur absolue du produit des charges et inversement proportionnelle au carré de la distance. Si l’une des charges double, l’intensité de la force double. Si la distance double, l’intensité de la force est divisée par quatre. D’après le principe des actions réciproques, les deux charges subissent des forces de même intensité et de sens opposés, même si leurs charges sont différentes. Deux charges de $2.0\,\mu\mathrm C$ et $3.0\,\mu\mathrm C$ séparées par une distance de $0.30\,\mathrm m$ se repoussent avec une force $F=8.99\cdot10^9\cdot\dfrac{2.0\cdot10^{-6}\cdot3.0\cdot10^{-6}}{0.30^2}\simeq0.60\,\mathrm N$. Dans le calcul, exprimer les charges en coulombs et les distances en mètres. La formule donne l’intensité de la force. Le signe des charges détermine son sens.

![Deux charges opposées et des forces attrayantes égales ; comparaison de la force aux distances r et 2r.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/coulomb-fr.svg)

Si plusieurs charges agissent sur une charge, la force totale est la somme vectorielle des forces exercées par chacune. Chaque force est calculée avec la loi Coulomb, puis les composantes sont ajoutés. Avec des charges dans une droite un axe suffit, et chaque force a le signe de son sens.

La loi prévoit des redevances ponctuelles, c’est-à-dire des redevances faibles par rapport à la distance qui les sépare, et pour les sphères à charges uniformément répartis, en utilisant la distance entre les centres. Si deux petites sphères conductrices identiques avec des charges différentes sont mises en contact, la charge totale se divise également entre les deux.
:::

## Le champ électrique, une propriété de l’espace

:::osservazione
Une charge exerce des forces sur d’autres charges même à distance. Pour décrire cet effet, on dit que la charge crée autour d’elle-même un **champ électrique**, présent à chaque point d’espace, même si rien n’est à ce point. Pour mesurer une petite charge, appelée charge d’essai, est placé au point et la force qu’elle éprouve est mesurée.
:::

:::definizione{#campo-elettrico titolo="Champ, superposition et accélération"}
Le champ électrique en un point est la force agissant sur une charge placée à ce point, divisée par la charge elle-même, $\vec E=\dfrac{\vec F}{q}$. C’est un vecteur. Elle a le sens de la force sur une charge positive, et une charge négative éprouve une force dans le sens opposé. Connaissant le champ donne la force sur toute charge, $\vec F=q\vec E$. Pour une charge numérique $Q$ :
$$
\vec E=k_e\dfrac{Q}{r^2}\hat r,\qquad \vec E_{\mathrm{tot}}=\sum_i\vec E_i,\qquad \vec a=\dfrac{q\vec E}{m}.
$$
La première formule dit que le champ d’une charge ponctuelle diminue avec le carré de la distance. Il est dirigé le long de la droite à travers la charge, vers l’extérieur si $Q$ est positif et vers l’intérieur s’il est négatif. Le second est le **principe de superposition** : le champ de plusieurs charges est la somme vectorielle des champs de chacun. Le troisième donne l’accélération d’une particule de masse $m$ et charge $q$ dans le champ. Le champ est mesuré en $\mathrm{N/C}$, une unité équivalente à $\mathrm{V/m}$.
:::

:::osservazione
Le champ est représenté par **lignes de champ**, qui suit trois règles.

- À chaque point, la droite est tangente au champ.
- Les droites laissent des charges positives et entrent négatives.
- Là où les droites sont plus denses, le champ est plus fort.

Les lignes de champ indiquent la direction de la force et non la trajectoire d’une charge. La force détermine l’accélération, et le chemin dépend également de la vitesse initiale.

Un **champ uniforme** a la même valeur et la même direction à tous les points. On le trouve entre deux plaques plates parallèles avec charges opposées. Une particule de charge $q$ entre avec la vitesse $v_0$ dans la direction $x$ dans un champ uniforme dirigé le long de $y$. Le long de $x$, il n’y a pas de force et le mouvement est uniforme. Le long de $y$, la force $qE$ est constante et le mouvement est uniformément accéléré :
$$
x=v_0t,\qquad y=\dfrac{qE}{2m}t^2,\qquad y=\dfrac{qE}{2mv_0^2}x^2.
$$
La trajectoire est une parabole, comme celle d’un corps lancé horizontalement dans le champ gravitationnel, avec $\dfrac{qE}{m}$ à la place de $g$. Le temps que prend la particule pour traverser une zone de longueur $L$ dépend uniquement du mouvement le long de $x$ et est $\dfrac{L}{v_0}$.

![Champ uniforme vers le haut ; une charge positive entre à droite et suit une parabole, distincte des droites verticales.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/campo-moto-fr.svg)

Deux exemples montrent la somme des champs. Au milieu du segment joignant deux charges positives égales, les champs ont la même norme et des sens opposés. Le champ total est donc nul. Au milieu entre deux charges égales de signe opposé, les deux champs pointent vers la charge négative, donc le champ total est deux fois plus élevé que celui d’une seule charge.
:::

## Potentiel et énergie, rôle du signe

:::osservazione
Une charge dans un champ électrique a une énergie potentielle, comme une masse dans le champ gravitationnel. L’**énergie potentielle électrique** $U$ dépend de la charge et du point où il est. Le **potentiel électrique** $V$ en un point est l’énergie potentielle d’une charge placée à ce point, divisée par la charge, $V=\dfrac Uq$. Cela dépend uniquement des charges qui créent le champ. Elle est mesurée en volts, $1\,\mathrm V=1\,\mathrm{J/C}$. Seule la différence de potentiel entre deux points, également appelée **tension**, est importante, ce qui est ce qu’un voltmètre mesure. Le point à zéro potentiel est choisi librement.
:::

:::teorema{#potenziale titolo="Travail de la force électrostatique"}
Lorsqu’une charge $q$ se déplace entre deux points avec une différence de potentiel $\Delta V$, son énergie potentielle change de $\Delta U=q\,\Delta V$. Le travail de la force électrique pour un déplacement de A à B et la variation d’énergie cinétique s’écrivent
$$
W_e=q(V_A-V_B)=-\Delta U,\qquad \Delta K=-q\Delta V+W_{\mathrm{ext}}.
$$
Le terme $W_{\mathrm{ext}}$ est le travail de toute autre force. Si seule la force électrique agit, l’énergie cinétique que la charge gagne est égale à l’énergie potentielle qu’elle perd. Pour les charges ponctuelles, avec un potentiel zéro à distance infinie, le potentiel en un point P et l’énergie d’un système de charges sont :
$$
V(P)=k_e\sum_i\dfrac{Q_i}{r_i},\qquad U_{\mathrm{sys}}=k_e\sum_{i<j}\dfrac{q_iq_j}{r_{ij}}.
$$
Le potentiel est un scalaire, donc les contributions des charges ajoutent comme chiffres, chacun avec le signe de sa charge. Dans l’énergie du système chaque paire de charges n’apparaît qu’une seule fois.
:::

:::osservazione
Un électron accéléré par une différence de potentiel de $1\,\mathrm V$ gagne une énergie de $1.602\cdot10^{-19}\,\mathrm J$. Cette quantité est une unité d’énergie, le **électronvolt**, $1\,\mathrm{eV}\simeq1.602\cdot10^{-19}\,\mathrm J$, utilisée pour les atomes et le rayonnement. La volt mesure un potentiel et l’électronvolt une énergie.

Dans un champ uniforme, le potentiel diminue au sens du champ, et entre deux points une distance $d$ à l’écart le long du champ, la différence de potentiel est $Ed$. Entre deux plaques $2.0\,\mathrm{cm}$ à l’écart avec une tension de $100\,\mathrm V$, le champ est $\dfrac{100}{0.020}=5000\,\mathrm{V/m}$. En général, le champ est la pente du graphique du potentiel contre la position, avec le signe changé, $E_x=-\dfrac{dV}{dx}$. Le champ dépend donc de la rapidité avec laquelle le potentiel varie et non de sa valeur. Une **surface équipotentielle** se compose de points au même potentiel. Le champ est perpendiculaire à lui, et déplacer une charge le long de celui-ci ne nécessite aucun travail.

![Le potentiel décroissant linéaire et le champ positif constant ; modifier la référence ne change pas la pente.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/potenziale-fr.svg)

Une charge positive gratuite se déplace spontanément vers des points à potentiel inférieur. Une charge négative, comme un électron, se déplace vers des points à plus haut potentiel. Dans les deux cas, la charge perd de l’énergie potentielle et gagne de l’énergie cinétique. Un électron partant du repos et croisant une différence de potentiel de gains $100\,\mathrm V$ $100\,\mathrm{eV}=1.6\cdot10^{-17}\,\mathrm J$. De $K=\dfrac{mv^2}{2}$, avec $m=9.11\cdot10^{-31}\,\mathrm{kg}$, sa vitesse est de $v=\sqrt{\dfrac{2K}{m}}\simeq5.9\cdot10^6\,\mathrm{m/s}$. Cette formule pour l’énergie cinétique tient aussi longtemps que la vitesse est beaucoup plus faible que celle de la lumière.
:::

## Réponses des conducteurs et des diélectriques

:::osservazione
Les matériaux se répartissent en deux groupes selon le comportement de leurs charges. Dans **conducteurs**, comme les métaux, certains électrons sont libres de se déplacer dans tout le matériau. Dans **isolants**, également appelé **diélectriques**, comme le verre et le plastique, les électrons restent liés à leurs atomes. Si une tige chargée positivement est amenée près d’un conducteur neutre, les électrons libres sont attirés et se déplacent sur le côté près de la tige. Le côté proche devient négatif et le côté éloigné positif, tandis que la charge totale reste nulle. Ce phénomène s’appelle **influence électrostatique**. Le conducteur est attiré par la tige, car les charges négatives sont plus proches que les charges positives.
:::

:::definizione{#materiali titolo="Équilibre et polarisation"}
Dans un conducteur en **équilibre électrostatique**, c’est-à-dire avec des charges au repos, trois propriétés sont maintenues.

- Le champ électrique à l’intérieur du conducteur est zéro.
- Tous les points du conducteur sont au même potentiel.
- L’excès de charge se trouve à la surface.

Dans un chargement diélectrique, ne pas passer à travers le matériau. Dans un champ électrique, cependant, dans chaque molécule, les charges positives changent légèrement dans un sens et les charges négatives dans le sens opposé. Ce phénomène s’appelle **polarisation**.
:::

:::osservazione
La première propriété est expliquée comme suit. S’il y avait un champ à l’intérieur du conducteur, les électrons libres subiraient une force et se déplaceraient, et les charges ne seraient pas au repos. Les propriétés ne se maintiennent qu’à l’équilibre. Dans un fil transportant un courant, les charges se déplacent, et il y a un champ électrique dans le fil. Le champ zéro, en outre, ne signifie pas un potentiel zéro : le potentiel du conducteur est uniforme et a généralement une valeur non nulle.

![Conducteur neutre avec charges séparées et diélectrique avec dipôles orientés dans le champ externe.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/materiali-fr.svg)

La **mise à la terre** est la connexion d’un conducteur au sol, qui peut abandonner ou recevoir des électrons en quantités pratiquement illimitées. Ce phénomène permet de charger un conducteur par influence en trois étapes.

1. Une tige positive est apportée près du conducteur neutre.
2. Le conducteur est connecté à la terre. Les électrons sont tirés du sol, attirés par la tige.
3. La connexion terre est enlevée et la tige est enlevée. Le conducteur est laissé avec des électrons excédentaires, donc il est chargé négativement.

Un boîtier fermé protège son intérieur des champs électriques extérieurs. Cet effet est appelé **blindage** et l’enceinte est appelée une cage Faraday.

Dans un diélectrique polarisé, les charges décalées créent un champ opposé à celui externe, de sorte que le champ intérieur du matériau est plus petit. La réduction est mesurée par le **permittivité relative** $\varepsilon_r$, un nombre supérieur à 1 qui dépend du matériau. Il est d’environ 1 pour l’air et d’environ 80 pour l’eau. Dans les formules $\varepsilon=\varepsilon_r\varepsilon_0$ est utilisé au lieu de $\varepsilon_0$.
:::

## Courant et résistance, interprétation d’une mesure

:::osservazione
Le **courant électrique** est un mouvement ordonné de charges. Dans les électrons métalliques, ils se déplacent. Dans les solutions, comme les fluides du corps, les ions positifs et négatifs se déplacent. Par convention, la direction du courant est celle dans laquelle les charges positives se déplaceraient, de sorte que dans les métaux il est opposé à la direction dans laquelle les électrons se déplacent. Dans un courant de circuit n’est pas utilisé : le courant entrant dans un composant est égal au courant sortant. Ce que le composant absorbe est l’énergie.
:::

:::definizione{#ohm titolo="Courant et lois d’Ohm"}
L’**intensité** $I$ est la charge traversant une section du fil en une seconde, $I=\dfrac{\Delta q}{\Delta t}$. Il est mesuré en ampères, $1\,\mathrm A=1\,\mathrm{C/s}$. Pour faire un flux de courant dans un conducteur, il faut une différence de potentiel entre ses extrémités. Pour de nombreux conducteurs, **Première loi** tient : la différence de potentiel est proportionnelle au courant. La constante de proportionnalité est la **résistance** $R$, qui mesure la mesure dans laquelle le conducteur s’oppose au flux du courant. **Deuxième loi** donne la résistance d’un fil :
$$
\Delta V=RI,\qquad R=\rho_e\dfrac{L}{A}.
$$
La résistance est mesurée en ohms, $1\,\Omega=1\,\mathrm{V/A}$. Dans la deuxième loi $L$ est la longueur du fil, $A$ la surface de sa section et $\rho_e$ la **résistivité** du matériau, dans $\Omega\,\mathrm m$. Un fil plus long a plus de résistance et un fil plus épais a moins. Une résistance $100\,\Omega$ connectée à une batterie $9\,\mathrm V$ transporte un courant $I=\dfrac{9}{100}=0.09\,\mathrm A$.
:::

:::osservazione
La résistance est une propriété du matériau : elle est faible en métaux et extrêmement élevée en isolants. La résistance est une propriété de l’objet unique, car elle dépend également de sa forme. Si le rayon d’un fil double, l’aire de la section quadruple et la résistance devient un quart. La résistivité des métaux augmente avec la température.

![Graphique de courant de tension pour deux résistances ohmiques ; la pente de V tracée contre I est la résistance.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/ohm-fr.svg)

Un conducteur qui vérifie la première loi d’Ohm est dit **ohmique**. Son graphique de tension contre le courant est une droite à travers l’origine, et la pente de la droite est la résistance. Si les axes sont échangés, avec courant contre tension, la pente est $\dfrac1R$. Pour un composant non ohmique, comme une diode, le graphique est une courbe et la résistance change avec la tension.

Un circuit a besoin d’un **générateur**, comme une batterie, qui maintient une différence de potentiel entre ses deux terminaux. Un générateur idéal maintient toujours la même tension, et le courant dépend de ce qui est connecté à elle. Deux instruments sont utilisés pour les mesures.

- Le **ampèremètre** mesure les courants. Il est inséré en série avec le composant, de sorte que le courant passe à travers, et a une résistance presque zéro.
- Le **voltmètre** mesure la différence de potentiel. Il est relié en parallèle, à travers les deux extrémités du composant, et a une très grande résistance.
:::

## Résistances, nœuds et dissipation

:::osservazione
Les composants d’un circuit sont reliés de deux façons.

- Deux composants sont **en série** s’ils sont reliés l’un après l’autre sur le même fil, sans branchement entre eux. Le même courant les traverse.
- Deux composants sont **en parallèle** si leurs extrémités sont reliées aux mêmes deux points. Ils ont la même différence de potentiel.

Un point où trois fils ou plus se rencontrent est appelé un **nœud**. Le type de connexion est reconnu en suivant les fils, et non pas depuis la position des composants dans le dessin.
:::

:::teorema{#circuiti titolo="Réseaux de résistances et effet Joule"}
Au nœud, la somme des courants entrants est égale à la somme des départs, car les charges sont conservés. Plusieurs résistances connectées sont équivalentes à une résistance unique, dont **résistance équivalente** est $R_s$ pour les résistances en série et $R_p$ pour celles en parallèle :
$$
R_s=\sum_iR_i,\qquad \dfrac{1}{R_p}=\sum_i\dfrac{1}{R_i}.
$$
Une résistance transportant un courant se réchauffe. Ce phénomène s’appelle l’**Effet Joule**. L’énergie électrique qui devient chaleur en une seconde est la puissance :
$$
P=I\Delta V=RI^2=\dfrac{(\Delta V)^2}{R},\qquad E_{\mathrm{diss}}=Pt
$$
Les trois formes de la puissance sont équivalentes et l’une passe d’un à l’autre avec la loi d’Ohm. Dans un temps $t$ l’énergie dissipée est $Pt$. Un chauffage $230\,\mathrm V$, $1000\,\mathrm W$ transporte $I=\dfrac{P}{\Delta V}\simeq4.3\,\mathrm A$ et en une heure consomme $1000\cdot3600=3.6\cdot10^6\,\mathrm J$, soit un kilowatt-heure.
:::

:::osservazione
En série, la résistance équivalente est la somme des résistances, donc elle est plus grande que chacune. La tension du générateur se divise entre les résistances, en proportion des résistances. En parallèle, la résistance équivalente est plus petite que la plus petite, car le courant a plus de chemins. Le courant du générateur se divise entre les branches, et le courant plus grand passe par la branche avec moins de résistance. Pour étudier un circuit qui combine les deux types de branchement, remplacer successivement chaque groupe de résistances en série ou en parallèle par sa résistance équivalente, jusqu’à obtenir une seule résistance. Calculer le courant total, puis reprendre les étapes en sens inverse pour déterminer la tension et le courant de chaque résistance.

![Circuit 12 volts : une résistance de 2 ohms en série avec une paire parallèle de 6 et 3 ohms, montrant des nœuds et des courants.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/circuito-fr.svg)

Dans le circuit de la figure, une résistance $2\,\Omega$ est en série avec deux résistances de $6\,\Omega$ et $3\,\Omega$ en parallèle, et le générateur est $12\,\mathrm V$. Le calcul se fait en quatre étapes.

1. La paire parallèle donne $\dfrac{1}{R_p}=\dfrac16+\dfrac13=\dfrac12$, donc $R_p=2\,\Omega$.
2. La résistance totale est $2+2=4\,\Omega$ et le courant total est $\dfrac{12}{4}=3\,\mathrm A$.
3. Sur la résistance $2\,\Omega$, la tension est $2\cdot3=6\,\mathrm V$. Il reste la paire parallèle $12-6=6\,\mathrm V$.
4. Par la résistance $6\,\Omega$ $\dfrac66=1\,\mathrm A$ et par la $3\,\Omega$ $\dfrac63=2\,\mathrm A$. La somme est $3\,\mathrm A$, comme le courant total.

Les puissances dissipés sont $2\cdot3^2=18\,\mathrm W$, $6\cdot1^2=6\,\mathrm W$ et $3\cdot2^2=12\,\mathrm W$. La somme, $36\,\mathrm W$, égale la puissance fournie par le générateur, $12\cdot3=36\,\mathrm W$.

La résistance qui dissipe plus dépend de la connexion. En série, le courant est le même, et par $P=RI^2$ la plus grande résistance se dissipe davantage. En parallèle, la tension est la même, et par $P=\dfrac{(\Delta V)^2}{R}$ la plus petite résistance se dissipe davantage. Dans un circuit ouvert, c’est-à-dire un circuit cassé, le courant est nul et la tension du générateur entier apparaît à travers la rupture. Dans un **court-circuit**, les deux bornes du générateur sont reliées par un fil de résistance presque nulle. Le courant devient très grand, et seule la petite résistance interne du générateur la limite.
:::

## Géométrie, charge et énergie des condensateurs

:::osservazione
Un **condensateur** est un appareil qui stocke la charge et l’énergie. Il se compose de deux conducteurs voisins, appelés **armatures**, séparés par un isolant. Lorsqu’il est connecté à un générateur, une plaque acquiert une charge $+q$ et l’autre une charge $-q$. Un champ électrique se forme entre les plaques. La charge du condensateur signifie $q$, la valeur de la charge sur l’une des deux plaques.
:::

:::definizione{#condensatori titolo="Capacité et stockage d’énergie"}
La charge stockée est proportionnelle à la tension entre les plaques. La **capacité électrique** $C=\dfrac{q}{\Delta V}$ est la charge stockée par volt de tension. Il est mesuré en farads, $1\,\mathrm F=1\,\mathrm{C/V}$. Le farad est une unité très grande. En pratique, on utilise les microfarads et les picofarads. Pour un condensateur plan constitué de deux armatures parallèles d’aire $A$ distantes de $d$, la capacité et l’énergie emmagasinée valent
$$
C=\dfrac{\varepsilon A}{d},\qquad U_C=\dfrac12q\Delta V=\dfrac12C(\Delta V)^2=\dfrac{q^2}{2C}.
$$
La capacité dépend uniquement de la forme du condensateur et du matériau entre les plaques. Il est plus grand avec des plaques plus grandes et plus proches. Un condensateur $10\,\mu\mathrm F$ chargé sur $12\,\mathrm V$ stocke une charge $q=C\Delta V=120\,\mu\mathrm C$ et une énergie $\dfrac12\cdot10\cdot10^{-6}\cdot12^2=7.2\cdot10^{-4}\,\mathrm J$.
:::

:::osservazione
Le facteur $\dfrac12$ apparaît dans l’énergie car pendant la charge la tension n’est pas constante : il augmente de zéro à la valeur finale $\Delta V$. Les premières charges sont transférées presque sans travail et les dernières contre la pleine tension, donc en moyenne chaque charge est transférée à la tension $\dfrac{\Delta V}{2}$. L’énergie dépend du carré de la tension, donc avec le double de la tension, elle est quatre fois plus grande.

![Condensateur de plaque parallèle et comparaison de l’insertion diélectrique à charge constante et tension constante.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/condensatore-fr.svg)

Si l’espace entre les plaques est rempli d’un diélectrique de la capacité $\varepsilon_r$, la capacité devient $\varepsilon_r$ fois plus grande. L’effet sur les autres quantités dépend de la façon dont le condensateur est connecté.

- **Condensateur débranché du générateur.** La charge reste constante. La capacité augmente, de sorte que la tension $\Delta V=\dfrac qC$ et l’énergie $\dfrac{q^2}{2C}$ deviennent $\varepsilon_r$ fois plus petites.
- **Condensateur relié au générateur.** La tension reste constante. La capacité augmente, de sorte que la charge $q=C\Delta V$ et l’énergie $\dfrac12C(\Delta V)^2$ deviennent $\varepsilon_r$ fois plus grandes. La charge supplémentaire est fournie par le générateur.

Le **membrane cellulaire** se comporte comme un condensateur. La bicouche lipidique est un isolant mince, et les fluides de ses deux côtés sont des conducteurs. Les charges opposées s’accumulent sur les deux faces, produisant le potentiel membranaire, d’environ $70\,\mathrm{mV}$. La membrane est très mince, donc très peu de charges suffisent pour produire cette tension, et la composition des fluides des deux côtés reste pratiquement inchangée.
:::

## Réseaux de condensateurs et contraintes de connexion

:::osservazione
Les condensateurs sont également connectés en série et en parallèle, et sont remplacés par un condensateur équivalent. Les règles sont échangées par rapport à celles des résistances : les capacités s’additionnent en parallèle, et en série leurs réciproques s’additionnent.
:::

:::teorema{#reti-condensatori titolo="Connexions idéales"}
En parallèle, tous les condensateurs ont la même tension $\Delta V$, et la charge totale est la somme des charges de chacun :
$$
q_{\mathrm{tot}}=\sum_i C_i\Delta V,\qquad C_{\mathrm{eq}}=\sum_iC_i.
$$
En série, tous les condensateurs ont la même charge $q$, et la tension totale est la somme des tensions de chacun :
$$
\Delta V_{\mathrm{tot}}=\sum_i\dfrac{q}{C_i},\qquad \dfrac1{C_{\mathrm{eq}}}=\sum_i\dfrac1{C_i}.
$$
:::

:::osservazione
En série, la charge est la même pour la raison suivante. Les deux plaques reliées l’une à l’autre, l’une d’un condensateur et l’autre, forment un conducteur isolé, initialement neutre. Si la charge $-q$ apparaît sur l’un, $+q$ apparaît sur l’autre. Comme $\Delta V_i=\dfrac{q}{C_i}$, en série, le condensateur avec la plus petite capacité a la tension la plus grande.

![Condensateurs 3 et 6 microfarades : comparaison de séries avec une charge égale et parallèle avec une tension égale.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/reti-capacita-fr.svg)

Deux condensateurs de $3\,\mu\mathrm F$ et $6\,\mu\mathrm F$ sont connectés à un générateur $12\,\mathrm V$.

- **En série.** $\dfrac{1}{C_{\mathrm{eq}}}=\dfrac13+\dfrac16=\dfrac12$, donc $C_{\mathrm{eq}}=2\,\mu\mathrm F$. La charge est $q=2\cdot12=24\,\mu\mathrm C$ pour les deux. Les tensions sont $\dfrac{24}{3}=8\,\mathrm V$ et $\dfrac{24}{6}=4\,\mathrm V$, avec la somme $12\,\mathrm V$.
- **En parallèle.** $C_{\mathrm{eq}}=3+6=9\,\mu\mathrm F$. Les deux ont $12\,\mathrm V$. Les charges sont $3\cdot12=36\,\mu\mathrm C$ et $6\cdot12=72\,\mu\mathrm C$.

Dans un circuit avec une batterie, le courant ne circule dans les fils que lorsque le condensateur est en charge. Quand il est chargé, le courant tombe à zéro, car il y a un isolant entre les plaques. Dans le courant continu, un condensateur chargé est donc équivalent à une rupture du circuit.
:::

## Déviation d’une charge par un champ magnétique sans échange de travail

:::osservazione
Le **champ magnétique** est le champ créé par les aimants et par les courants électriques. Il est écrit $\vec B$. L’expérience Oersted, montre le lien entre l’électricité et le magnétisme : une aiguille boussole près d’un fil se déplace quand un courant s’écoule dans le fil. Autour d’un fil droit, les lignes de champ magnétique sont des cercles centrés sur le fil. Le sens se trouve avec la main droite. Le pouce pointe dans la direction du courant, et les autres doigts, enroulés, indiquent le sens des droites. Les lignes de champ magnétique sont toujours fermées, car il n’existe pas de charge magnétique isolée.
:::

:::definizione{#lorentz titolo="Force magnétique et mouvement"}
Le champ magnétique est mesuré dans teslas (T). Il exerce une force sur les charges de déplacement, appelé la **Force de Lorentz**. La force totale sur une charge en présence d’un champ électrique et magnétique est $\vec F=q(\vec E+\vec v\times\vec B)$. La partie magnétique est :
$$
\vec F_B=q\vec v\times\vec B,\qquad F_B=|q|vB\sin\theta.
$$
Dans la formule $\theta$ est l’angle entre la vitesse et le champ. La force est perpendiculaire à la vitesse et au champ. Il est plus grand lorsque la charge se déplace perpendiculairement au champ et zéro lorsqu’elle se déplace parallèlement au champ ou est au repos. Sur un fil droit de longueur $\ell$ portant un courant $I$, la force est $\vec F=I\vec\ell\times\vec B$, avec $\vec\ell$ dans la direction du courant.
:::

:::osservazione
Le sens de la force sur une charge positive se trouve avec la main droite. Le pouce pointe le long de la vitesse et les autres doigts le long du champ. La force sort de la paume. Pour une charge négative, le sens est opposé. Dans les dessins, un vecteur perpendiculaire à la page est affiché comme $\odot$ s’il sort de la page vers le spectateur et comme $\otimes$ s’il entre dans la page.

![Charge positive se déplaçant vers le haut dans un champ intérieur : force vers le haut et trajectoire circulaire.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/lorentz-fr.svg)

La force magnétique est toujours perpendiculaire à la vitesse. Son travail est donc nul. Il change la direction de la vitesse et non sa norme, et l’énergie cinétique de la particule reste constante. Une particule entrant dans un champ uniforme avec une vitesse perpendiculaire au champ se déplace donc autour d’un cercle à vitesse constante. La force magnétique est la force centripète :
$$
|q|vB=\dfrac{mv^2}{r},\qquad r=\dfrac{mv}{|q|B},\qquad T=\dfrac{2\pi m}{|q|B}.
$$
Le rayon $r$ est plus grand pour les particules plus lourdes et plus rapides, et plus petit dans un champ plus fort. La période $T$ ne dépend pas de la vitesse. Un proton ($m=1.67\cdot10^{-27}\,\mathrm{kg}$) avec la vitesse $1.0\cdot10^6\,\mathrm{m/s}$ dans un champ de $0.50\,\mathrm T$ tourne autour d’un cercle de rayon $r=\dfrac{1.67\cdot10^{-27}\cdot1.0\cdot10^6}{1.602\cdot10^{-19}\cdot0.50}\simeq0.021\,\mathrm m$. Si la vitesse a aussi un composant parallèle au champ, ce composant ne change pas et la trajectoire est une hélice.
:::

## Induction et opposition à la variation du flux

:::osservazione
Un champ magnétique qui change au fil du temps produit un courant dans un circuit, même sans batterie. Ce phénomène s’appelle **induction électromagnétique**. Si un aimant est amené près d’une bobine reliée à un ammètre, l’instrument affiche un courant pendant que l’aimant se déplace. Lorsque l’aimant est au repos, le courant est zéro, même si l’aimant est proche. Le courant apparaît donc lorsque le champ à travers la bobine change.
:::

:::teorema{#induzione titolo="Loi de Faraday-Neumann-Lenz"}
La quantité qui compte est le **flux magnétique** $\Phi_B$ à travers le circuit, qui mesure la quantité de champ qui traverse sa surface. Pour une boucle plate de l’aire $A$ dans un champ uniforme, elle est égale à $\Phi_B=BA\cos\theta$, où $\theta$ est l’angle entre le champ et la perpendiculaire à la boucle. Il est mesuré dans les webers, $1\,\mathrm{Wb}=1\,\mathrm{T\,m^2}$. Le flux change si le champ change, si l’aire change ou si la boucle tourne. La **Loi de Faraday-Neumann-Lenz** indique que le changement de flux produit dans le circuit une **force électromotrice** $\mathcal E$, c’est-à-dire une tension, égale à la vitesse à laquelle le flux change. Pour une bobine de tours $N$ :
$$
\mathcal E=-N\dfrac{d\Phi_B}{dt},\qquad \mathcal E_{\mathrm m}=-N\dfrac{\Delta\Phi_B}{\Delta t}.
$$
La première formule donne la valeur à un instant et la seconde la valeur moyenne sur un intervalle $\Delta t$. Une bobine de 100 tours, dans laquelle le flux par tour augmente de $2.0\cdot10^{-3}\,\mathrm{Wb}$ dans $0.10\,\mathrm s$, a une force électromotrice moyenne de norme $100\cdot\dfrac{2.0\cdot10^{-3}}{0.10}=2.0\,\mathrm V$. La force électromotrice, malgré son nom, est une tension et est mesurée en volts.
:::

:::osservazione
Le signe moins dans la formule est **Loi de Lenz**, qui donne la direction du courant induit : le courant induit crée un champ magnétique qui s’oppose au changement de flux qui l’a produit. Il s’oppose au changement, pas au champ. Les deux cas sont les suivants.

- Si le flux augmente, le champ du courant induit est opposé au champ externe.
- Si le flux diminue, le champ du courant induit a le même sens que le champ externe.

Une boucle, par exemple, se trouve dans un champ qui va dans la page qui augmente. Le courant induit crée un champ sortant de la page, et par la règle de droite il circule dans le sens antihoraire. Si le même champ diminue, le courant induit crée un champ entrant dans la page et circulant dans le sens horaire.

![Spire dans un champ entrant croissant, courant dans le sens antihoraire et champ induit sortant. La courbe du flux distingue la pente de la valeur.](/figure/fisica-semestre-filtro/elettricita-e-magnetismo/induzione-fr.svg)

Si le circuit est fermé et a une résistance $R$, le courant induit est $I=\dfrac{|\mathcal E|}{R}$. Si le circuit est ouvert, la force électromotrice est toujours là et aucun courant ne coule.

La loi de Lenz est une conséquence de la conservation de l’énergie. Lorsqu’un aimant est amené près d’une boucle, le courant induit repousse l’aimant. Il faut donc travailler pour le rapprocher, et ce travail devient l’énergie électrique du courant, qui se dissipe comme de la chaleur dans la boucle.

Dans un graphique du flux en fonction du temps, la force électromotrice est la pente, le signe étant changé. Un grand flux constant donne une force électromotrice nulle. Un flux en évolution rapide donne une grande force électromotrice, même au moment où le flux est nul.
:::
