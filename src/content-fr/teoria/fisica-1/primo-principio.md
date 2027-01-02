---
titolo: "Température, chaleur et premier principe de la thermodynamique"
sommario: "Mesure de la température, transferts de chaleur, changements d’état et modèle du gaz parfait. Le premier principe relie chaleur, travail et énergie interne au cours des transformations et des cycles."
---

## Température et équilibre thermique

:::definizione{#sistema-termodinamico titolo="Système thermodynamique et variables d’état"}
Un **système thermodynamique** est une portion de matière séparée du reste, appelé milieu extérieur, par une surface réelle ou fictive. Un gaz enfermé dans un cylindre muni d’un piston en est l’exemple classique. Le système est *fermé* s’il n’échange pas de matière avec le milieu extérieur et *isolé* s’il n’échange ni matière ni énergie. Quelques grandeurs macroscopiques, les **variables d’état**, décrivent l’état d’équilibre du système. Pour un gaz, ce sont la pression $p$, le volume $V$, la température $T$ et la quantité de matière $n$. Une grandeur qui ne dépend que de l’état du système et non du chemin suivi pour y parvenir est une **fonction d’état**. L’énergie interne en sera le principal exemple.
:::

:::definizione{#equilibrio-termico titolo="Équilibre thermique"}
Deux systèmes mis en contact par une paroi permettant les échanges thermiques, dite paroi **diatherme**, évoluent jusqu’à ce que leurs variables d’état cessent de varier. Ils sont alors en **équilibre thermique**. Une paroi qui empêche ces échanges est dite **adiabatique**. Une bouteille isotherme se rapproche d’un récipient à parois adiabatiques. Toute mesure de température repose sur l’équilibre thermique. Le thermomètre indique en effet sa propre température une fois l’équilibre atteint avec le corps étudié.
:::

:::teorema{#principio-zero titolo="Principe zéro de la thermodynamique"}
Si deux systèmes $A$ et $B$ sont chacun en équilibre thermique avec un troisième système $C$, alors $A$ et $B$ sont en équilibre thermique entre eux.

Il s’agit d’une loi expérimentale, c’est-à-dire d’un énoncé établi par l’expérience et qui ne se démontre pas à partir d’autres lois. Elle permet de définir la **température** comme la grandeur qui prend la même valeur pour tous les systèmes en équilibre thermique entre eux. Elle justifie ainsi l’usage du thermomètre. Le thermomètre joue le rôle du système $C$. S’il indique la même température au contact de $A$ et de $B$, ces deux corps sont en équilibre thermique même s’ils n’ont jamais été en contact.
:::

:::definizione{#scale-termometriche titolo="Échelles de température"}
Une **échelle de température** attribue un nombre à la température au moyen d’une quantité qui varie avec elle, comme la longueur d’une colonne de mercure ou la pression d’un gaz à volume constant, et de deux points fixes reproductibles. Trois échelles sont utilisées.

- Échelle Celsius : $0\,^\circ\mathrm{C}$ est le point de fusion de la glace et $100\,^\circ\mathrm{C}$ le point d’ébullition de l’eau à une pression de $1\,\mathrm{atm}$.
- Kelvin, ou échelle absolue, qui est celle utilisée dans le Système international d’unités : il a les mêmes intervalles que l’échelle Celsius et son zéro à **zéro absolu**, la température minimale, qui ne peut être atteinte ; $T = t_C + 273{,}15$ tient, avec $T$ en kelvins et $t_C$ en degrés Celsius.
- Échelle Fahrenheit : la glace fond à $32\,^\circ\mathrm{F}$ et l’eau bouillie à $212\,^\circ\mathrm{F}$, donc cent degrés Celsius correspondent à cent quatre-vingt degrés Fahrenheit et $t_F = \dfrac{9}{5}\,t_C + 32$.

Puisque le kelvin et le degré Celsius ont la même taille, une température *différence* a la même valeur sur les deux échelles : $\Delta T = 20\,\mathrm{K}$ est équivalent à $\Delta t_C = 20\,^\circ\mathrm{C}$. Dans les formules contenant $T$ et non $\Delta T$, comme l’équation de l’état des gaz, on utilise plutôt la température dans les kelvins. Par exemple, $37\,^\circ\mathrm{C}$ correspond à $310{,}15\,\mathrm{K}$ et $\dfrac{9}{5} \cdot 37 + 32 = 98{,}6\,^\circ\mathrm{F}$.
:::

## Dilatation thermique

:::definizione{#dilatazione-lineare titolo="Dilatation linéaire"}
Lorsque la température d’un solide augmente, ses dimensions augmentent généralement. Pour une tige de longueur $L_0$ à la température $T_0$, sur un intervalle de température qui n’est pas trop large, l’allongement est proportionnel à la longueur initiale et au changement de température :
$$
\Delta L = \alpha\, L_0\, \Delta T, \qquad L = L_0\,(1 + \alpha\,\Delta T) .
$$
La constante $\alpha$ est le **coefficient d’expansion linéaire** ; elle est mesurée en $\mathrm{K^{-1}}$ et dépend du matériau ; elle est d’environ $1{,}2 \cdot 10^{-5}\,\mathrm{K^{-1}}$ pour l’acier et $2{,}3 \cdot 10^{-5}\,\mathrm{K^{-1}}$ pour l’aluminium. La loi est expérimentale et sert à dimensionner les joints d’expansion des ponts et des voies ferrées. Un rail en acier $10\,\mathrm{m}$ long qui se réchauffe par $30\,\mathrm{K}$ s’allonge par $1{,}2 \cdot 10^{-5} \cdot 10 \cdot 30\,\mathrm{m} = 3{,}6\,\mathrm{mm}$.
:::

:::teorema{#dilatazione-volumica titolo="Dilatation superficielle et volumique"}
Laisser un solide homogène et isotrope avoir un coefficient d’expansion linéaire $\alpha$. Pour les petites variations de température, une zone $S_0$ et un volume $V_0$ de la variation solide par
$$
\Delta S = 2\alpha\, S_0\, \Delta T, \qquad \Delta V = \beta\, V_0\, \Delta T \quad \text{avec } \beta = 3\alpha .
$$
En effet, pour un cube de bord $\ell_0$ on a $V = \ell_0^3\,(1 + \alpha\,\Delta T)^3 = V_0\,(1 + 3\alpha\,\Delta T + 3\alpha^2 \Delta T^2 + \alpha^3 \Delta T^3)$, et puisque $\alpha\,\Delta T$ est de l’ordre de $10^{-3}$, les termes avec $\alpha^2$ et $\alpha^3$ sont négligeables ; pour la zone, le raisonnement est le même avec le carré. Un trou dans une plaque s’étend comme s’il était rempli du même matériau, et l’installation de anneaux métalliques chauffés sur un arbre est basée sur ce fait. Pour les liquides, on considère uniquement l’expansion du volume, avec un coefficient $\beta$ mesuré directement et généralement plus grand que celui des solides. Lorsqu’un liquide remplit un réservoir à la bride et que les deux sont chauffés ensemble, le volume qui déborde est $(\beta_{\ell} - 3\alpha_r)\,V_0\,\Delta T$, où $\beta_{\ell}$ est le coefficient du liquide et $\alpha_r$ celui du réservoir.
:::

:::osservazione{#acqua-anomala titolo="Comportement de l’eau"}
Entre $0\,^\circ\mathrm{C}$ et $4\,^\circ\mathrm{C}$ se contracte quand il est chauffé, sa densité est donc maximale à environ $4\,^\circ\mathrm{C}$. C’est pourquoi, dans un lac qui gèle en hiver, l’eau au fond reste à environ $4\,^\circ\mathrm{C}$, tandis que la glace, moins dense que l’eau liquide, se forme à la surface.
:::

## Chaleur et calorimétrie

:::definizione{#calore titolo="Chaleur"}
**Chaleur** $Q$ est l’énergie qui passe d’un système à un autre en raison d’une différence de température. La chaleur est l’énergie en transit ; une énergie interne du corps *possède* et une chaleur *échanges* avec d’autres corps. Il est mesuré en joules. L’ancien appareil, le **calories**, est la chaleur qui élève de $14{,}5\,^\circ\mathrm{C}$ à $15{,}5\,^\circ\mathrm{C}$ la température de $1\,\mathrm{g}$ de l’eau, et $1\,\mathrm{cal} = 4{,}186\,\mathrm{J}$. L’équivalence a été établie par Joule, qui a chauffé une masse d’eau avec une roue à palettes entraînée par des poids en chute et a constaté qu’une quantité donnée de travail mécanique correspond toujours à la même hausse de température. Dans la convention adoptée, $Q > 0$ lorsque le système absorbe la chaleur et $Q < 0$ lorsqu’il libère la chaleur.
:::

:::definizione{#capacita-termica titolo="Capacité thermique et capacité thermique massique"}
Si un corps absorbe la chaleur $Q$ et que sa température passe de $T_i$ à $T_f$ sans changement de phase, sa **capacité thermique** est
$$
C = \frac{Q}{\Delta T}, \qquad \Delta T = T_f - T_i ,
$$
et s’exprime en $\mathrm{J/K}$. Pour un corps homogène de masse $m$, la capacité thermique est proportionnelle à la masse $C = m\,c$, et la constante $c$ est la **capacité thermique massique** du matériau, en $\mathrm{J/(kg\cdot K)}$. La loi de calorimétrie est la suivante :
$$
Q = m\,c\,\Delta T .
$$
L’eau a $c_a = 4186\,\mathrm{J/(kg\cdot K)}$, une valeur élevée par rapport aux métaux : environ $900\,\mathrm{J/(kg\cdot K)}$ pour l’aluminium, $450$ pour le fer, $385$ pour le cuivre. Par conséquent, pour une masse égale et une chaleur égale absorbée, la hausse de température de l’eau est environ un onzième de celle du cuivre. Le chauffage $2{,}0\,\mathrm{kg}$ de l’eau de $20\,^\circ\mathrm{C}$ à $70\,^\circ\mathrm{C}$ nécessite $2{,}0 \cdot 4186 \cdot 50\,\mathrm{J} \approx 4{,}2 \cdot 10^5\,\mathrm{J}$.
:::

:::osservazione{#calore-specifico-variabile titolo="Capacité thermique massique variable"}
La capacité thermique spécifique dépend faiblement de la température, et dans les exercices elle est considérée comme constante. Lorsque la dépendance n’est pas négligeable, la loi tient pour un intervalle infinisimal, $\delta Q = m\,c(T)\,dT$, et la chaleur échangée est une intégrale :
$$
Q = m \int_{T_i}^{T_f} c(T)\, dT .
$$
Le symbole $\delta Q$ rappelle que la chaleur n’est pas la différence d’une fonction d’état, car la chaleur échangée entre deux états dépend du processus suivi, comme le montre la première loi.
:::

::::teorema{#temperatura-di-equilibrio titolo="Température d’équilibre"}
Deux corps avec des masses $m_1$, $m_2$, des capacités de chaleur spécifiques $c_1$, $c_2$ et des températures initiales $T_1$, $T_2$ sont placés en contact dans un récipient avec des parois adiabatiques et une capacité de chaleur négligeable, appelé un **calorimètre** idéal. Si aucun changement de phase n’est survenu, les deux corps atteignent la température d’équilibre
$$
T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2} .
$$
$T_e$ est la moyenne des températures initiales pondérées par les capacités thermiques, donc elle se situe entre $T_1$ et $T_2$ et est plus proche de la température du corps avec la capacité thermique plus grande. La formule s’étend à plusieurs corps en ajoutant un terme pour chacun, et elle se maintient avec des températures en degrés Celsius ainsi qu’en kelvins, parce que le déplacement du zéro annule entre numérateur et dénominateur. Le mélange de $1{,}0\,\mathrm{kg}$ d’eau à $80\,^\circ\mathrm{C}$ avec $2{,}0\,\mathrm{kg}$ d’eau à $20\,^\circ\mathrm{C}$ donne $T_e = \dfrac{80 + 2 \cdot 20}{3}\,^\circ\mathrm{C} = 40\,^\circ\mathrm{C}$.

::grafico{f="40+40*exp(-x);40-20*exp(-x)" asintoti="y=40" xmin=0 xmax=5 ymin=0 ymax=100 nomi="t,T" etichette="0.25,88,corps 1;0.25,12,corps 2;3.4,46,Tₑ = 40 °C" titolo="Les températures de $1{,}0\,\mathrm{kg}$ de l’eau à $80\,^\circ\mathrm{C}$ et de $2{,}0\,\mathrm{kg}$ de l’eau à $20\,^\circ\mathrm{C}$ tendent vers $T_e = 40\,^\circ\mathrm{C}$ ; la température du corps avec deux fois la capacité thermique change de moitié autant"}

:::dimostrazione
Les parois sont adiabatiques et le récipient n’absorbe pas de chaleur, la chaleur libérée par un corps est donc entièrement absorbée par l’autre et la somme des quantités de chaleur échangées est zéro :
$$
Q_1 + Q_2 = m_1 c_1 (T_e - T_1) + m_2 c_2 (T_e - T_2) = 0 .
$$
La factorisation de $T_e$ donne $(m_1 c_1 + m_2 c_2)\,T_e = m_1 c_1 T_1 + m_2 c_2 T_2$, et puisque $m_1 c_1 + m_2 c_2 > 0$ on peut diviser, ce qui donne la revendication.
:::
::::

:::osservazione{#equivalente-in-acqua titolo="Calorimètre réel et valeur en eau"}
Un vrai calorimètre absorbe une partie de la chaleur. Ceci est pris en compte avec le **équivalent eau** $m_e$, la masse d’eau qui a la même capacité thermique que le récipient, le thermomètre et l’agitateur ; dans le bilan thermique, le calorimètre apparaît donc comme une masse $m_e$ d’eau à la température initiale du liquide qu’il contient. L’équivalent en eau est obtenu d’une première expérience avec des masses d’eau seulement, et il permet ensuite de mesurer la capacité thermique spécifique d’un matériau inconnu.
:::

## Changements d’état et transferts thermiques

:::definizione{#calore-latente titolo="Chaleur latente"}
Pendant un **changement de phase** à pression constante (fondage, solidification, vaporisation, condensation), la température reste constante, et la chaleur absorbée modifie la structure de la substance. La chaleur nécessaire pour changer la phase d’une masse $m$ est
$$
Q = m\,\lambda ,
$$
où $\lambda$ est la **chaleur latente** de la transition, dans $\mathrm{J/kg}$. Pour l’eau à $1\,\mathrm{atm}$, la chaleur latente de fusion est $\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg}$ à $0\,^\circ\mathrm{C}$ et la chaleur latente de vaporisation est $\lambda_v = 2{,}26 \cdot 10^6\,\mathrm{J/kg}$ à $100\,^\circ\mathrm{C}$. Dans la transition inverse (solidification, condensation), la substance libère la même chaleur, donc $Q = -m\,\lambda$. La fonte de la glace $1\,\mathrm{kg}$ nécessite autant de chaleur que le réchauffement de l’eau $1\,\mathrm{kg}$ par environ $80\,\mathrm{K}$.

::grafico{f="min(0,-20+20*x/0.418)+max(0,min(100,100*(x-3.748)/4.186))+max(0,20*(x-30.534)/0.402)+0*sqrt(30.936-x)" xmin=0 xmax=31 ymin=-40 ymax=160 nomi="Q,T" etichette="0.6,12,fusion;13,112,vaporisation" titolo="Température de $0{,}10\,\mathrm{kg}$ de l’eau en fonction de la chaleur absorbée, de la glace à $-20\,^\circ\mathrm{C}$ à la vapeur à $120\,^\circ\mathrm{C}$, avec $Q$ à $10^4\,\mathrm{J}$ ; les segments horizontaux correspondent aux changements de phase"}

:::

:::osservazione{#bilancio-con-cambiamenti-di-stato titolo="Bilans thermiques avec changements d’état"}
Lorsque la glace et l’eau sont mélangées dans un calorimètre, l’état final n’est pas connu à l’avance. On compare ensuite deux quantités, en prenant $0\,^\circ\mathrm{C}$ comme température de référence : la chaleur $Q_{\text{d’une}}$ que l’eau libère en se refroidissant à $0\,^\circ\mathrm{C}$ et la chaleur $Q_{\text{Fus}}$ nécessaire pour amener la glace à $0\,^\circ\mathrm{C}$ et la faire fondre.

- Si $Q_{\text{d’une}} > Q_{\text{Fus}}$, la glace fond complètement et la température finale, au-dessus de $0\,^\circ\mathrm{C}$, est obtenue à partir du solde $\sum Q = 0$ avec le terme $m\,\lambda_f$.
- Si $Q_{\text{d’une}} < Q_{\text{Fus}}$, la glace ne fond que partiellement, la température finale est $0\,^\circ\mathrm{C}$ et la masse fondue est obtenue à partir de la chaleur qui reste disponible après que la glace ait été réchauffée à $0\,^\circ\mathrm{C}$.
- Si $Q_{\text{d’une}}$ est plus petit que la chaleur nécessaire pour amener la glace à $0\,^\circ\mathrm{C}$, une partie de l’eau se solidifie, et le raisonnement est répété avec les rôles échangés.
:::

:::teorema{#legge-di-fourier titolo="Loi de Fourier pour la conduction thermique"}
Une paroi plane d’épaisseur $d$ et de surface $A$, avec ses faces maintenues à des températures $T_1 > T_2$, conduit la chaleur $Q$ dans le temps $\Delta t$ avec puissance
$$
P = \frac{Q}{\Delta t} = k\,A\,\frac{T_1 - T_2}{d} .
$$
C’est une loi expérimentale. La constante $k$ est la **conductivité thermique** du matériau, en $\mathrm{W/(m\cdot K)}$, haute en métaux (environ $400$ pour le cuivre) et faible en isolants (environ $0{,}04$ pour la laine de verre). À l’état stable, la température à l’intérieur de la paroi diminue linéairement d’une face à l’autre. La loi est utilisée pour estimer les pertes de chaleur d’un bâtiment : un mur de $10\,\mathrm{m^2}$, $30\,\mathrm{cm}$ épais, avec $k = 0{,}60\,\mathrm{W/(m\cdot K)}$ et des faces à $18\,^\circ\mathrm{C}$ et $4\,^\circ\mathrm{C}$, perd $P = 0{,}60 \cdot 10 \cdot \dfrac{14}{0{,}30}\,\mathrm{W} = 280\,\mathrm{W}$.

::grafico{f="18-14*x/30+0*sqrt(x*(30-x))" area="20;0;0;30" xmin=-10 xmax=40 ymin=0 ymax=20 nomi="x,T" punti="0,18,pieno;30,4,pieno" etichette="1.5,19,T₁ = 18 °C;31,6,T₂ = 4 °C" titolo="Profil de température dans la paroi, avec $x$ en centimètres : à l’état stationnaire $T$ diminue linéairement de $T_1$ à $T_2$"}

:::

:::osservazione{#convezione-e-irraggiamento titolo="Convection et rayonnement"}
La conduction transfère l’énergie sans déplacement de matière. Dans les fluides, la chaleur est également transférée par **convection**, ce qui implique un transport de matière ; le fluide chauffé se développe, devient moins dense et s’élève, et sa place est prise par un fluide plus froid. **Rayonnement** est l’émission d’ondes électromagnétiques et se produit même dans le vide. Un corps de surface $A$ et de température absolue $T$ émet la puissance $P = e\,\sigma\,A\,T^4$ (**Droit Stefan-Boltzmann**), avec $\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)}$ et l’émissivité $0 \le e \le 1$.
:::

## Gaz parfait et équation d’état

:::definizione{#gas-perfetto titolo="Gaz parfait"}
Un **gaz parfait** est un modèle de gaz dans lequel les molécules ont un volume négligeable de leur propre et interagissent uniquement par collisions élastiques, sans forces à distance. Les gaz réels rares, à des pressions pas trop élevées et à des températures loin de la température de liquéfaction, suivent bien leur comportement ; l’air à la pression atmosphérique et la température ambiante en est un exemple. La quantité de gaz est mesurée en **les taupes**. Une mole contient des particules $N_A = 6{,}022 \cdot 10^{23}$ (**Numéro d’Avogadro**), et $n = \dfrac{m}{M}$, où $M$ est la masse molaire : $32{,}0\,\mathrm{g/mol}$ pour l’oxygène $\mathrm{O_2}$, $28{,}0\,\mathrm{g/mol}$ pour l’azote $\mathrm{N_2}$, environ $29\,\mathrm{g/mol}$ pour l’air.
:::

:::teorema{#leggi-dei-gas titolo="Lois de Boyle-Mariotte, de Charles et de Gay-Lussac"}
Pour une quantité fixe de gaz parfait, les lois expérimentales suivantes sont maintenues.

- **La loi de Boyle**, à température constante : $pV = \text{constante}$.
- **La loi de Charles**, à pression constante : $V = V_0\,(1 + \alpha_0\, t_C)$, c’est-à-dire $\dfrac{V}{T} = \text{constante}$.
- **Loi de Gay-Lussac**, à volume constant : $p = p_0\,(1 + \alpha_0\, t_C)$, c’est-à-dire $\dfrac{p}{T} = \text{constante}$.

Ici, $V_0$ et $p_0$ sont les valeurs de $0\,^\circ\mathrm{C}$, et $\alpha_0 = \dfrac{1}{273{,}15}\,\mathrm{K^{-1}}$ est la même pour tous les gaz. Extrapolée, les lois de Charles et Gay-Lussac donnent zéro volume et zéro pression à $t_C = -273{,}15\,^\circ\mathrm{C}$ ; c’est l’origine de l’échelle Kelvin, sur laquelle les lois deviennent des proportionnalités directes. Un gaz enfermé dans un réservoir rigide à $27\,^\circ\mathrm{C}$ et amené à $327\,^\circ\mathrm{C}$ double sa pression, car la température absolue passe de $300\,\mathrm{K}$ à $600\,\mathrm{K}$.
:::

:::teorema{#equazione-di-stato titolo="Équation d’état du gaz parfait"}
Les états d’équilibre des moles $n$ de gaz parfait satisfont
$$
pV = nRT ,
$$
avec $p$ en pascals, $V$ en mètres cubes, $T$ en kelvins et $R = 8{,}314\,\mathrm{J/(mol\cdot K)}$ (**constante de gaz**). L’équation résume en une seule relation les lois de Boyle, Charles et Gay-Lussac et Avogadro, selon lesquelles des volumes égaux de gaz différents, à la même pression et température, contiennent le même nombre de moles. Ecrit avec le nombre de molécules $N = n N_A$ il devient $pV = N k_B T$, avec $k_B = \dfrac{R}{N_A} = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}$ (**constante de Boltzmann**). Deux des trois variables $p$, $V$, $T$ déterminent la troisième, par conséquent l’état d’équilibre d’une quantité fixe de gaz est un point de **diagramme pression-volume** $(V, p)$. Une mole aux $0\,^\circ\mathrm{C}$ et $1{,}013 \cdot 10^5\,\mathrm{Pa}$ occupe $V = \dfrac{8{,}314 \cdot 273{,}15}{1{,}013 \cdot 10^5}\,\mathrm{m^3} = 22{,}4 \cdot 10^{-3}\,\mathrm{m^3}$, c’est-à-dire $22{,}4\,\mathrm{L}$.

::grafico{f="2/x;4/x;6/x" xmin=0 xmax=6 ymin=0 ymax=5 nomi="V,p" etichette="3.05,2.15,T₃;3.05,1.48,T₂;3.05,0.82,T₁" titolo="Isothermes du gaz parfait dans le plan $(V, p)$, en unités arbitraires : ce sont des branches d’hyperboles $pV = nRT$, plus loin des axes pour des températures plus élevées, avec $T_1 < T_2 < T_3$"}

:::

## Travail en thermodynamique

:::definizione{#trasformazione-quasistatica titolo="Transformation quasi statique"}
Un **processus** est le passage d’un système d’un état d’équilibre à un autre. C’est **quasi-statique** s’il se produit si lentement que le système passe par une succession d’états d’équilibre ; dans ce cas, $p$, $V$, $T$ sont définis à chaque instant, et le processus est représenté par une courbe dans le plan $(V, p)$. Un processus quasi statique sans frottement est **réversible** : en inversant légèrement les conditions extérieures, le système retrace les mêmes états dans la direction opposée. Une expansion rapide, comme celle d’un gaz qui s’échappe d’une bouteille perforée, est irréversible, et dans le plan $(V, p)$ seuls ses états initiaux et finaux sont représentés.
:::

:::definizione{#lavoro-termodinamico titolo="Travail en thermodynamique"}
Un gaz à la pression $p$ est enfermé dans une bouteille par un piston de la zone $A$. Si le piston se déplace vers l’extérieur par $dx$, le gaz exerce la force $pA$ le long du déplacement et effectue le travail $\delta L = pA\,dx = p\,dV$. Dans un processus quasi statique du volume $V_i$ au volume $V_f$, le **travail fourni par le système** est
$$
L = \int_{V_i}^{V_f} p\, dV .
$$
Le travail est positif dans une expansion, où $dV > 0$, négatif dans une compression et zéro si le volume ne change pas. À pression constante, l’intégrale est égale à $L = p\,(V_f - V_i)$ ; un gaz à $2{,}0 \cdot 10^5\,\mathrm{Pa}$ qui se développe de $1{,}0\,\mathrm{L}$ à $3{,}0\,\mathrm{L}$ fait $L = 2{,}0 \cdot 10^5 \cdot 2{,}0 \cdot 10^{-3}\,\mathrm{J} = 400\,\mathrm{J}$. Dans les formules, les volumes sont exprimés en mètres cubes, avec $1\,\mathrm{L} = 10^{-3}\,\mathrm{m^3}$.
:::

:::richiamo{titolo="Intégrale définie"}
Si $f$ est continu sur $[a, b]$ et $F$ est une primitive de celui-ci, alors $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$, et pour $f \geq 0$, l’intégrale est la zone sous le graphique. En particulier, pour $a, b > 0$, $\displaystyle\int_a^b \frac{dx}{x} = \ln\frac{b}{a}$. Voir le sujet sur les intégrales dans l’analyse mathématique 1.
:::

:::osservazione{#lavoro-come-area titolo="Travail et aire dans le diagramme (V, p)"}
Puisque $L$ est l’intégrale de $p$ par rapport à $V$, le travail d’une expansion quasi-statique est l’**aire** sous la courbe du processus dans le plan $(V, p)$, entre $V_i$ et $V_f$ ; dans une compression, la zone est la même et le travail a un signe négatif. Deux processus avec les mêmes états initiaux et finaux peuvent avoir des zones différentes sous la courbe, donc travailler *dépend du processus* et n’est pas une fonction d’état.

::grafico{f="6/x" area="6/x;0;1.5;4" punti="1.5,4,pieno,A;4,1.5,pieno,B" segmenti="1.5,0,1.5,4;4,0,4,1.5" xmin=0 xmax=6 ymin=0 ymax=5 nomi="V,p" titolo="Le travail de l’expansion de $A$ à $B$ est la zone sous la courbe, $L = \displaystyle\int_{V_A}^{V_B} p\,dV$ ; $V$ et $p$ en unités arbitraires"}

::grafico{vettori="1,1,1,3;1,3,4,3;1,1,4,1;4,1,4,3" area="3;0;1;4" punti="1,1,pieno,A;4,3,pieno,B;1,3,pieno,C;4,1,pieno,D" xmin=0 xmax=5 ymin=0 ymax=4 nomi="V,p" titolo="De $A$ à $B$ le long de $ACB$, le travail est la zone ombragée, $3 \cdot 3 = 9$ avec $V$ et $p$ en unités arbitraires ; le long de $ADB$, c’est la zone sous le segment $AD$, $3 \cdot 1 = 3$"}

:::

## Premier principe de la thermodynamique

:::definizione{#energia-interna titolo="Énergie interne"}
L’**énergie interne** $U$ d’un système est la somme des énergies cinétiques de ses particules, mesurées dans le référentiel du centre de masse, et des énergies potentielles de leurs interactions. C’est une fonction d’état, donc elle ne dépend que de l’état du système et non de son histoire. Dans un processus ce qui compte, c’est le changement $\Delta U = U_f - U_i$, qui est le même pour tous les processus entre les mêmes deux états.
:::

:::teorema{#primo-principio titolo="Premier principe de la thermodynamique"}
Dans chaque processus d’un système fermé entre deux états d’équilibre
$$
\Delta U = Q - L ,
$$
où $Q$ est la chaleur absorbée par le système et $L$ le travail effectué par le système. Sous forme infinitésimale $dU = \delta Q - \delta L$.

C’est une loi dérivée de l’expérience. Les expériences de Joule montrent que, entre deux états donnés, $Q$ et $L$ dépendent du processus, alors que la différence $Q - L$ est toujours la même. La première loi étend la conservation de l’énergie aux phénomènes thermiques, puisqu’elle stipule que la chaleur absorbée est divisée entre une augmentation de l’énergie interne et le travail livré à l’extérieur. Si un gaz absorbe $500\,\mathrm{J}$ de chaleur et fait $200\,\mathrm{J}$ de travail en se développant, son énergie interne augmente de $300\,\mathrm{J}$.
:::

:::osservazione{#casi-del-primo-principio titolo="Cas particuliers du premier principe"}
- Système isolé : $Q = 0$ et $L = 0$, donc $\Delta U = 0$ et l’énergie interne sont conservés.
- Procédé adiabatique : $Q = 0$, donc $\Delta U = -L$ ; un gaz qui se développe sans échange de chaleur fonctionne au détriment de sa propre énergie interne.
- Processus en volume constant : $L = 0$, donc $\Delta U = Q$.
- Processus cyclique : l’état final coïncide avec l’état initial, donc $\Delta U = 0$ et $Q = L$.

La première loi prévoit également des changements en phase. Lorsque l’eau se bouillit à la pression atmosphérique, une partie de la chaleur latente devient un travail d’expansion de la vapeur et le reste augmente l’énergie interne.
:::

## Énergie interne et capacités thermiques molaires du gaz parfait

:::teorema{#energia-interna-gas-perfetto titolo="Énergie interne du gaz parfait"}
L’énergie interne d’une quantité fixe de gaz parfait dépend uniquement de la température : $U = U(T)$.

C’est un résultat expérimental, obtenu par Joule avec **expansion libre**. Un gaz rare, enfermé dans un contenant à parois rigides et adiabatiques, se développe dans un second contenant sous vide. Le gaz n’échange pas de chaleur et ne fonctionne pas, parce que rien ne s’oppose à l’expansion, donc par la première loi $\Delta U = 0$. Dans le volume d’expansion et la variation de pression, alors que la température mesurée reste la même ; donc $U$ dépend uniquement de $T$. Dans le modèle de gaz parfait, le résultat est attendu, puisque les molécules n’interagissent pas à distance et que l’énergie interne n’est que l’énergie cinétique.
:::

:::definizione{#calori-molari titolo="Capacités thermiques molaires"}
La **Capacité thermique molaire** d’un gaz est la chaleur nécessaire pour augmenter la température d’une mole par $1\,\mathrm{K}$. Sa valeur dépend du processus et deux sont utilisés :
$$
c_V = \frac{1}{n}\,\frac{\delta Q}{dT}\ \text{ en volume constant}, \qquad c_p = \frac{1}{n}\,\frac{\delta Q}{dT}\ \text{ à pression constante},
$$
mesurée en $\mathrm{J/(mol\cdot K)}$. Pour un gaz parfait, les capacités molaires de chaleur sont constantes, avec des valeurs qui dépendent de la structure des molécules :

- gaz **Monatomique** (hélium, argon) : $c_V = \dfrac{3}{2}R$ et $c_p = \dfrac{5}{2}R$ ;
- **diatomique** gaz à température ambiante (azote, oxygène, air) : $c_V = \dfrac{5}{2}R$ et $c_p = \dfrac{7}{2}R$.

Le rapport $\gamma = \dfrac{c_p}{c_V}$ est donc $\dfrac{5}{3}$ pour les gaz monatomiques et $\dfrac{7}{5} = 1{,}40$ pour les gaz diatomiques, et il apparaît dans les processus adiabatiques. Dans un processus à volume constant, les moles $n$ absorbent $Q = n\,c_V\,\Delta T$, dans un procédé à pression constante $Q = n\,c_p\,\Delta T$.
:::

::::teorema{#variazione-energia-interna titolo="Variation d’énergie interne du gaz parfait"}
Dans *chaque* processus de $n$ moles de gaz parfait de la température $T_i$ à la température $T_f$
$$
\Delta U = n\,c_V\,(T_f - T_i) ,
$$
même lorsque le volume n’est pas constant. La formule donne $\Delta U$ dans tous les processus du gaz parfait ; par exemple $2{,}0\,\mathrm{mol}$ de gaz monatomique allant de $300\,\mathrm{K}$ à $400\,\mathrm{K}$ ont $\Delta U = 2{,}0 \cdot \dfrac{3}{2} \cdot 8{,}314 \cdot 100\,\mathrm{J} \approx 2{,}5\,\mathrm{kJ}$, quel que soit le processus.

:::dimostrazione
Soient $A$ et $B$ soient les états initiaux et finaux, avec les températures $T_i$ et $T_f$, et que $C$ soit l’état avec le même volume que $A$ et la température $T_f$. Le long du processus isochorique $AC$ le travail est zéro, donc par la première loi $\Delta U_{AC} = Q_{AC} = n\,c_V\,(T_f - T_i)$. Les états $C$ et $B$ ont la même température et l’énergie interne du gaz parfait dépend uniquement de $T$, donc $\Delta U_{CB} = 0$. Puisque $U$ est une fonction d’état, $\Delta U_{AB} = \Delta U_{AC} + \Delta U_{CB} = n\,c_V\,(T_f - T_i)$, quel que soit le processus de $A$ à $B$.
:::
::::

::::teorema{#relazione-di-mayer titolo="Relation de Mayer"}
Pour un gaz parfait
$$
c_p - c_V = R .
$$
À pression constante, le gaz, en plus d’augmenter son énergie interne, fonctionne en se développant, donc pour le même changement de température il absorbe plus de chaleur qu’au volume constant. La relation permet d’obtenir une capacité thermique molaire de l’autre et donne $\gamma = 1 + \dfrac{R}{c_V}$.

:::dimostrazione
Le gaz est chauffé à pression constante par $dT$. La chaleur absorbée est $\delta Q = n\,c_p\,dT$, et par la formule pour le changement de l’énergie interne du gaz parfait $dU = n\,c_V\,dT$. La différenciation de l’équation d’état à la constante $p$ donne $p\,dV = nR\,dT$, donc le travail est $\delta L = p\,dV = nR\,dT$. Substituer à la première loi $dU = \delta Q - \delta L$ donne
$$
n\,c_V\,dT = n\,c_p\,dT - nR\,dT ,
$$
et diviser par $n\,dT$ donne $c_V = c_p - R$, c’est-à-dire la revendication.
:::
::::

## Transformations du gaz parfait

:::teorema{#trasformazione-isocora titolo="Transformation isochore"}
Dans un processus en volume constant de Moles $n$ de gaz parfait
$$
\frac{p}{T} = \text{constante}, \qquad L = 0, \qquad Q = \Delta U = n\,c_V\,\Delta T .
$$
Le travail est nul parce que $dV = 0$, et la première loi donne $Q = \Delta U$. Dans le plan $(V, p)$, le processus isochorique est un segment vertical, et toute la chaleur absorbée augmente l’énergie interne. Un réservoir rigide avec $1{,}0\,\mathrm{mol}$ d’air chauffé par $10\,\mathrm{K}$ absorbe $Q = \dfrac{5}{2} \cdot 8{,}314 \cdot 10\,\mathrm{J} \approx 208\,\mathrm{J}$.
:::

:::teorema{#trasformazione-isobara titolo="Transformation isobare"}
Dans un processus à pression constante de moles $n$ de gaz parfait
$$
\frac{V}{T} = \text{constante}, \qquad L = p\,\Delta V = nR\,\Delta T, \qquad \Delta U = n\,c_V\,\Delta T, \qquad Q = n\,c_p\,\Delta T .
$$
Le travail est l’intégrale d’une constante, et $p\,\Delta V = nR\,\Delta T$ par l’équation de l’état. Dans le plan $(V, p)$, le processus isobarique est un segment horizontal. Pour un gaz diatomique, les trois termes sont dans le rapport $L : \Delta U : Q = 2 : 5 : 7$, donc $\dfrac{2}{7}$ de la chaleur absorbée devient travail.
:::

::::teorema{#trasformazione-isoterma titolo="Transformation isotherme"}
Dans un processus quasi statique à température constante $T$ de moles de gaz parfait $n$, du volume $V_i$ au volume $V_f$,
$$
pV = \text{constante}, \qquad \Delta U = 0, \qquad Q = L = nRT \ln\frac{V_f}{V_i} .
$$
Dans une expansion isotherme, le gaz absorbe la chaleur et la retourne tout comme le travail ; dans une compression, il libère dans l’environnement, comme la chaleur, le travail qu’il reçoit. Comme $p_i V_i = p_f V_f$, le rapport des volumes peut être remplacé par $\dfrac{p_i}{p_f}$. Pour $1{,}0\,\mathrm{mol}$ à $300\,\mathrm{K}$ qui double son volume, $L = 8{,}314 \cdot 300 \cdot \ln 2\,\mathrm{J} \approx 1{,}73\,\mathrm{kJ}$.

:::dimostrazione
La température ne change pas et l’énergie interne du gaz parfait dépend uniquement de $T$, donc $\Delta U = 0$ et par la première loi $Q = L$. Le long du processus $p = \dfrac{nRT}{V}$ avec la constante $T$, donc
$$
L = \int_{V_i}^{V_f} \frac{nRT}{V}\, dV = nRT \int_{V_i}^{V_f} \frac{dV}{V} = nRT \ln\frac{V_f}{V_i} .
$$
:::
::::

::::teorema{#trasformazione-adiabatica titolo="Transformation adiabatique"}
Dans un processus quasi statique adiabatique de moles $n$ de gaz parfait
$$
pV^{\gamma} = \text{constante}, \qquad TV^{\gamma - 1} = \text{constante}, \qquad Q = 0 ,
$$
et le travail effectué par le gaz de l’état $(p_i, V_i, T_i)$ à l’état $(p_f, V_f, T_f)$ est
$$
L = -\Delta U = n\,c_V\,(T_i - T_f) = \frac{p_i V_i - p_f V_f}{\gamma - 1} .
$$
Comme $\gamma > 1$, dans le plan $(V, p)$, l’adiabatique à travers un point est plus raide que l’isotherme à travers le même point. Dans une expansion adiabatique, le gaz fonctionne et se refroidit ; dans une compression il chauffe, comme l’air dans une pompe à vélo. Un gaz diatomique comprimé adiabatiquement à la moitié de son volume va de $300\,\mathrm{K}$ à $300 \cdot 2^{0{,}40}\,\mathrm{K} \approx 396\,\mathrm{K}$.

::grafico{f="4/x;2*(2/x)^1.4" punti="2,2,pieno,A" xmin=0 xmax=6 ymin=0 ymax=6 nomi="V,p" etichette="4.8,1.05,isotherme;4.4,0.3,adiabatique" titolo="Isotherm $pV = \text{constante}$ et adiabatique $pV^{\gamma} = \text{constante}$ avec $\gamma = 1{,}4$ dans le même état $A$, en unités arbitraires ; l’adiabatique est plus raide"}

:::dimostrazione
La chaleur échangée est zéro, donc par la première loi $dU = -p\,dV$ ; de plus, par la formule pour le changement de l’énergie interne du gaz parfait, $dU = n\,c_V\,dT$. Substituer $p = \dfrac{nRT}{V}$ donne
$$
n\,c_V\,dT = -\frac{nRT}{V}\,dV
\quad\Longrightarrow\quad
\frac{dT}{T} = -\frac{R}{c_V}\,\frac{dV}{V} = -(\gamma - 1)\,\frac{dV}{V} ,
$$
où par la relation de Mayer $\dfrac{R}{c_V} = \dfrac{c_p - c_V}{c_V} = \gamma - 1$. L’intégration entre l’état initial et un état générique du processus donne
$$
\ln\frac{T}{T_i} = -(\gamma - 1) \ln\frac{V}{V_i}
\quad\Longrightarrow\quad
T V^{\gamma - 1} = T_i V_i^{\gamma - 1} ,
$$
et le remplacement de $T = \dfrac{pV}{nR}$ donne $pV^{\gamma} = p_i V_i^{\gamma}$. Enfin $L = -\Delta U = n\,c_V\,(T_i - T_f)$ ; depuis $nT = \dfrac{pV}{R}$ et $\dfrac{c_V}{R} = \dfrac{1}{\gamma - 1}$, l’œuvre est $\dfrac{p_i V_i - p_f V_f}{\gamma - 1}$.
:::
::::

:::osservazione{#confronto-trasformazioni titolo="Tableau récapitulatif des transformations"}
Pour les moles de gaz parfait $n$ les quantités des quatre procédés sont toujours obtenues à partir de $\Delta U = n\,c_V\,\Delta T$ et de la première loi $Q = \Delta U + L$.

- Isochoric : $L = 0$ et $Q = n\,c_V\,\Delta T$.
- Isobarique : $L = p\,\Delta V$ et $Q = n\,c_p\,\Delta T$.
- Isotherme : $\Delta U = 0$ et $Q = L = nRT\ln\dfrac{V_f}{V_i}$.
- Adiabatique : $Q = 0$ et $L = -n\,c_V\,\Delta T$.

Dans les exercices, les variables manquantes de chaque état sont obtenues à partir de l’équation de l’état, $\Delta U$ et $L$ sont calculées et $Q$ est obtenu par différence ; le signe de chaque quantité doit être comparé à la signification physique du processus.
:::

## Cycles thermodynamiques

:::definizione{#ciclo-termodinamico titolo="Cycle thermodynamique"}
Un **cycle** est une succession de processus à la fin de laquelle le système retourne à son état initial. Puisque $U$ est une fonction d’état, dans un cycle $\Delta U = 0$, et par la première loi
$$
Q_{\text{tot}} = L_{\text{tot}} ,
$$
où $Q_{\text{tot}}$ est la somme algébrique des quantités de chaleur échangées dans les différents procédés et $L_{\text{tot}}$ la somme des quantités de travail. La chaleur *absorbé* $Q_{\text{cul}}$ est la somme des termes positifs, la chaleur *libéré* $Q_{\text{ced}}$ est la valeur absolue de la somme des termes négatifs, donc $L_{\text{tot}} = Q_{\text{cul}} - Q_{\text{ced}}$. Un cycle qui effectue un travail positif convertit une partie de la chaleur absorbée en travail et est le modèle d’un moteur thermique ; pour l’efficacité et les limites de cette conversion, voir le sujet sur la deuxième loi de la thermodynamique.
:::

::::teorema{#lavoro-di-un-ciclo titolo="Travail au cours d’un cycle"}
Le travail total d’un cycle quasi statique est, en valeur absolue, la surface fermée par la courbe du cycle dans le plan $(V, p)$ ; il est positif si le cycle est traversé dans le sens horaire et négatif s’il est traversé dans le sens antihoraire.

Le résultat permet de calculer le travail d’un cycle sans ajouter les contributions individuelles. Le cycle rectangulaire de la figure, formé par deux processus isobariques et deux processus isochoriques et traversés dans le sens horaire, fait le travail $L = (p_2 - p_1)(V_2 - V_1)$.

::grafico{vettori="1,1,1,3;1,3,4,3;4,3,4,1;4,1,1,1" area="3;1;1;4" punti="1,1,pieno,A;1,3,pieno,B;4,3,pieno,C;4,1,pieno,D" segmenti="0,1,1,1;0,3,1,3;1,0,1,1;4,0,4,1" etichette="0.25,3.15,p₂;0.25,1.15,p₁;1.1,0.3,V₁;4.1,0.3,V₂" xmin=0 xmax=5 ymin=0 ymax=4 nomi="V,p" titolo="Cycle $ABCDA$ traversé dans le sens horaire, en unités arbitraires : le travail total est positif et égal à la surface du rectangle, $(p_2 - p_1)(V_2 - V_1)$"}

:::dimostrazione
Considérer un cycle traversé dans le sens horaire et diviser-le en partie supérieure, traversé de gauche à droite avec $dV > 0$, et la partie inférieure, traversé de droite à gauche avec $dV < 0$. Le travail de la partie supérieure est la zone sous elle, avec un signe positif ; le travail de la partie inférieure est la zone sous elle, avec un signe négatif. La somme correspond à la différence entre les deux zones, c’est-à-dire la zone fermée par le cycle. Dans le sens antihoraire, les rôles des deux parties sont échangés, donc le signe de changement de travail.
:::
::::
