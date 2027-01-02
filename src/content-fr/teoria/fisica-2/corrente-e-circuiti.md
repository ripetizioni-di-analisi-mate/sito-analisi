---
titolo: "Courant électrique et circuits en courant continu"
sommario: "Intensité et densité de courant, loi d’Ohm, résistivité et puissance dissipée par effet Joule. Application des lois de Kirchhoff aux circuits avec générateurs réels et résistances en série ou en parallèle. Charge et décharge d’un condensateur dans un circuit RC."
---

## Courant électrique et densité de courant

Dans ce chapitre, les conducteurs sont métalliques et homogènes. On néglige la résistance des fils de connexion. Les courants sont stationnaires, sauf dans le circuit RC, où ils varient assez lentement pour que les lois du régime stationnaire s’appliquent à chaque instant.

:::definizione{#corrente-elettrica titolo="Courant électrique"}
Un déplacement ordonné de charges constitue un **courant électrique**. Si la charge $\Delta q$ traverse une section d’un conducteur pendant la durée $\Delta t$, l’intensité moyenne du courant vaut $\dfrac{\Delta q}{\Delta t}$. L’intensité instantanée de l’**intensité** est
$$
i(t) = \frac{dq}{dt} ,
$$
et on la note $I$ lorsqu’elle ne varie pas au cours du temps. Dans le Système international, elle se mesure en ampères, avec $1\,\mathrm{A} = 1\,\mathrm{C/s}$. Le sens conventionnel du courant est celui du déplacement des charges positives. Dans les métaux, les porteurs de charge sont des électrons qui se déplacent dans le sens opposé.

Par définition, la charge qui traverse la section entre les instants $t_1$ et $t_2$ vaut $q = \displaystyle\int_{t_1}^{t_2} i(t)\,dt$, c’est-à-dire l’aire algébrique sous la courbe de $i(t)$. Un courant constant de $3{,}0\,\mathrm{A}$ transporte en une minute une charge $3{,}0 \cdot 60\,\mathrm{C} = 180\,\mathrm{C}$, égale en valeur absolue à celle de $\dfrac{180}{1{,}60 \cdot 10^{-19}} \approx 1{,}1 \cdot 10^{21}$ électrons.
:::

:::richiamo{titolo="Flux d’un champ de vecteurs"}
Le flux d’un champ vecteur $\vec{J}$ à travers une surface $S$ orientée par la normale $\hat{n}$ est la surface intégrale $\displaystyle\iint_S \vec{J} \cdot \hat{n}\,dA$. Voir le sujet sur les surfaces, les flux et les théorèmes de Gauss et Stokes dans l’analyse mathématique 2.
:::

:::definizione{#densita-di-corrente titolo="Densité de courant"}
La **densité de courant** $\vec{J}$ est le vecteur qui, à chaque point du conducteur, a la direction du mouvement des charges positives et, par norme, le courant par unité de surface à travers une petite surface perpendiculaire à cette direction. Le courant à travers une section transversale $S$ est le flux de $\vec{J}$ :
$$
I = \iint_S \vec{J} \cdot \hat{n}\,dA .
$$
Si $\vec{J}$ est uniforme et perpendiculaire à la section transversale de la zone $A$, le flux se réduit à $I = J A$. L’unité est $\mathrm{A/m^2}$. Le courant décrit le conducteur dans son ensemble, la densité du courant décrit le mouvement des charges point par point ; par exemple, un courant de $2{,}0\,\mathrm{A}$ dans un fil de section transversale $1{,}0\,\mathrm{mm^2}$ a une densité $J = \dfrac{2{,}0}{1{,}0 \cdot 10^{-6}}\,\mathrm{A/m^2} = 2{,}0 \cdot 10^{6}\,\mathrm{A/m^2}$.
:::

::::teorema{#velocita-di-deriva titolo="Densité de courant et vitesse de dérive"}
Considérer un conducteur avec des porteurs de charge $n$ par volume unitaire, chacun avec une charge $q$, se déplaçant avec une vitesse moyenne $\vec{v}_d$, appelé la **vitesse de dérive**. Alors
$$
\vec{J} = n q\, \vec{v}_d .
$$
Dans les métaux $q = -e$, donc $\vec{J}$ et $\vec{v}_d$ ont des directions opposées, et dans un fil de section transversale $A$, nous avons $v_d = \dfrac{I}{n e A}$. La vitesse de dérive est très faible : dans un fil de cuivre, avec $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$, section transversale $1{,}0\,\mathrm{mm^2}$ et courant $2{,}0\,\mathrm{A}$, il est
$$
v_d = \frac{2{,}0}{8{,}5 \cdot 10^{28} \cdot 1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 10^{-6}}\,\mathrm{m/s} \approx 1{,}5 \cdot 10^{-4}\,\mathrm{m/s} .
$$
Une lampe s’allume quand même dès que l’interrupteur est fermé, car le champ électrique est établi le long de tout le fil en très peu de temps et met en mouvement presque simultanément les électrons de chaque tronçon du circuit.

::grafico{assi=0 uguale=1 poligoni="3,-1 4.6,-1 4.6,1 3,1" linee="0,1 7,1;0,-1 7,-1;0.35,0 0.343,0.195 0.323,0.383 0.291,0.556 0.247,0.707 0.194,0.831 0.134,0.924 0.068,0.981 0,1 -0.068,0.981 -0.134,0.924 -0.194,0.831 -0.247,0.707 -0.291,0.556 -0.323,0.383 -0.343,0.195 -0.35,0 -0.343,-0.195 -0.323,-0.383 -0.291,-0.556 -0.247,-0.707 -0.194,-0.831 -0.134,-0.924 -0.068,-0.981 0,-1 0.068,-0.981 0.134,-0.924 0.194,-0.831 0.247,-0.707 0.291,-0.556 0.323,-0.383 0.343,-0.195 0.35,0;3.35,0 3.343,0.195 3.323,0.383 3.291,0.556 3.247,0.707 3.194,0.831 3.134,0.924 3.068,0.981 3,1 2.932,0.981 2.866,0.924 2.806,0.831 2.753,0.707 2.709,0.556 2.677,0.383 2.657,0.195 2.65,0 2.657,-0.195 2.677,-0.383 2.709,-0.556 2.753,-0.707 2.806,-0.831 2.866,-0.924 2.932,-0.981 3,-1 3.068,-0.981 3.134,-0.924 3.194,-0.831 3.247,-0.707 3.291,-0.556 3.323,-0.383 3.343,-0.195 3.35,0;4.95,0 4.943,0.195 4.923,0.383 4.891,0.556 4.847,0.707 4.794,0.831 4.734,0.924 4.668,0.981 4.6,1 4.532,0.981 4.466,0.924 4.406,0.831 4.353,0.707 4.309,0.556 4.277,0.383 4.257,0.195 4.25,0 4.257,-0.195 4.277,-0.383 4.309,-0.556 4.353,-0.707 4.406,-0.831 4.466,-0.924 4.532,-0.981 4.6,-1 4.668,-0.981 4.734,-0.924 4.794,-0.831 4.847,-0.707 4.891,-0.556 4.923,-0.383 4.943,-0.195 4.95,0" punti="0.9,0.5,pieno;1.6,-0.4,pieno;2.3,0.3,pieno;3.5,-0.5,pieno;3.8,0.45,pieno;4.2,-0.1,pieno;5.3,0.55,pieno;5.9,-0.45,pieno;6.5,0.2,pieno;1.2,-0.7,pieno;2.6,-0.6,pieno" vettori="5.2,-1.6,6.8,-1.6" segmenti="3,-1.25,3,-1.75;4.6,-1.25,4.6,-1.75;3,-1.5,4.6,-1.5" etichette="2.6,1.35,dA" xmin=-0.6 xmax=7.6 ymin=-2.4 ymax=1.8 titolo="Dans le temps $dt$ les porteurs qui traversent la section $dA$ sont ceux contenus dans le cylindre coloré, de la longueur $v_d\,dt$ ; la flèche montre la direction de la vitesse de dérive $\vec{v}_d$"}

:::dimostrazione
Considérer un élément de surface $dA$ perpendiculaire à $\vec{v}_d$. Dans le temps $dt$ chaque transporteur avance par $v_d\,dt$, de sorte que les transporteurs traversant $dA$ sont ceux dans le cylindre avec la base $dA$ et la hauteur $v_d\,dt$. Le cylindre a un volume $v_d\,dt\,dA$ et contient des porteurs $n\,v_d\,dt\,dA$, de sorte que la charge traversant $dA$ est $dq = n q\, v_d\,dt\,dA$. La division par $dt$ et par $dA$ donne la norme $|\vec{J}| = n\,|q|\,v_d$. Si $q > 0$ le courant est dans la direction de $\vec{v}_d$, et si $q < 0$ il est dans la direction opposée. Dans les deux cas, $\vec{J} = n q\, \vec{v}_d$.
:::
::::

:::osservazione{#corrente-stazionaria titolo="Courant permanent et conservation de la charge"}
À l’état stable, la distribution de la charge ne change pas dans le temps, donc autant de charge entre dans chaque région du conducteur que la laisse. Par **conservation de la charge**, le flux de $\vec{J}$ à travers chaque surface fermée est zéro :
$$
\oiint \vec{J} \cdot \hat{n}\,dA = 0 .
$$
Il s’ensuit que dans un fil sans branches, le courant est le même dans chaque section transversale, même si la section transversale change ; où le fil se rétrécit, la densité du courant et la vitesse de dérive augmentent. Par le théorème de divergence, la relation est équivalente à la forme locale $\nabla \cdot \vec{J} = 0$.
:::

## Loi d’Ohm et résistance

:::definizione{#resistenza titolo="Résistance électrique"}
Considérer un conducteur avec deux extrémités $A$ et $B$, portant le courant $I$ qui entre à $A$ et part à $B$, et soit $\Delta V = V_A - V_B$. La **résistance** du conducteur est
$$
R = \frac{\Delta V}{I} ,
$$
et il est mesuré en ohms, $1\,\Omega = 1\,\mathrm{V/A}$. Dans les conducteurs, le courant va du point à potentiel plus élevé au point à potentiel plus faible, donc $R > 0$. Un composant conçu pour avoir une résistance connue est appelé une **Résistance**.
:::

:::teorema{#legge-di-ohm titolo="Loi d’Ohm"}
C’est une loi expérimentale : pour un conducteur métallique à température constante, le courant est proportionnel à la différence de potentiel appliquée,
$$
\Delta V = R\, I ,
$$
avec $R$ indépendamment de $\Delta V$ et de $I$. Les conducteurs qui satisfont à la loi sont appelés **Ohmique**, et leur courbe caractéristique, le graphique de $I$ en fonction de $\Delta V$, est une droite à travers l’origine avec la pente $\dfrac{1}{R}$. La loi permet d’obtenir l’une des trois quantités lorsque les deux autres sont connues : une résistance $20\,\Omega$ connectée à $12\,\mathrm{V}$ porte $I = \dfrac{12}{20}\,\mathrm{A} = 0{,}60\,\mathrm{A}$.

::grafico{f="x/2;x/4" xmin=-0.6 xmax=10.6 ymin=-0.6 ymax=5.8 nomi="ΔV,I" legenda="R_1 = 2\,\Omega;R_2 = 4\,\Omega" titolo="Courbes caractéristiques de deux résistances ohmiques, avec $\Delta V$ en volts et $I$ en ampères : elles sont des droites droites à l’origine avec la pente $\dfrac{1}{R}$, et pour la même tension la résistance avec la plus petite résistance porte un courant plus grand"}

:::

:::attenzione{#componenti-non-ohmici}
Le rapport $\dfrac{\Delta V}{I}$ peut être calculé pour n’importe quel composant, mais la loi d’Ohm ne tient que si le rapport est constant. Une diode semi-conducteur est un composant *non*-ohmique : avec la tension appliquée dans une direction, elle porte un courant négligeable, dans la direction opposée, le courant croît très rapidement avec la tension, et sa courbe caractéristique n’est pas une droite.
:::

:::teorema{#legge-di-ohm-locale titolo="Forme locale de la loi d’Ohm"}
C’est une loi expérimentale : dans un matériau homogène ohmique, la densité du courant est proportionnelle au champ électrique,
$$
\vec{E} = \rho\, \vec{J} ,
$$
où $\rho$ est le **Résistivité** du matériau ; dans ce sujet $\rho$ indique toujours la résistivité, parce que la densité de charge de volume n’apparaît *pas*. La résistance est mesurée en $\Omega \cdot \mathrm{m}$ et son $\sigma = \dfrac{1}{\rho}$ réciproque est appelé conductivité. La résistance est une propriété de l’objet individuel, la résistivité une propriété du matériau. La loi donne le champ électrique à l’intérieur d’un courant de transport de fil : en cuivre, avec $\rho = 1{,}7 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ et $J = 2{,}0 \cdot 10^{6}\,\mathrm{A/m^2}$, nous avons $E = 0{,}034\,\mathrm{V/m}$. Le champ est non nul parce que le conducteur n’est pas en équilibre électrostatique ; pour les conducteurs en équilibre, voir le sujet sur les conducteurs, condensateurs et diélectriques.
:::

::::teorema{#resistenza-di-un-filo titolo="Résistance d’un fil"}
Considérer un conducteur cylindrique homogène de longueur $\ell$, de la surface de section transversale $A$ et de la résistivité $\rho$, qui porte un courant constant avec une densité uniforme parallèle à l’axe. Alors
$$
R = \rho\, \frac{\ell}{A} .
$$
La résistance est proportionnelle à la longueur et inversement proportionnelle à la surface de la section transversale. Un fil de cuivre $10\,\mathrm{m}$ long avec une section transversale de $1{,}0\,\mathrm{mm^2}$ a $R = 1{,}7 \cdot 10^{-8} \cdot \dfrac{10}{1{,}0 \cdot 10^{-6}}\,\Omega = 0{,}17\,\Omega$, une résistance négligeable par rapport à celle de presque tous les appareils qu’il fournit.

:::dimostrazione
La densité du courant est uniforme et perpendiculaire à la section transversale, donc $J = \dfrac{I}{A}$. Par **Forme locale de la loi d’Ohm**, le champ électrique est uniforme, parallèle à l’axe et de norme $E = \rho J = \dfrac{\rho I}{A}$. La différence de potentiel entre les extrémités est la ligne intégrale du champ le long de l’axe, et pour un champ uniforme parallèle au chemin, il est
$$
\Delta V = \int_0^{\ell} E\,dx = E\,\ell = \frac{\rho\,\ell}{A}\, I .
$$
Donc $R = \dfrac{\Delta V}{I} = \rho\,\dfrac{\ell}{A}$.
:::
::::

## Résistivité et température

:::osservazione{#valori-resistivita titolo="Conducteurs et isolants"}
La résistance distingue les matériaux par leur capacité à conduire. En $20\,^\circ\mathrm{C}$ les métaux ont de petites résistances : environ $1{,}7 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ pour le cuivre, $2{,}8 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ pour l’aluminium, $5{,}6 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ pour le tungstène. Les alliages tels que le nichrome atteignent environ $1{,}1 \cdot 10^{-6}\,\Omega \cdot \mathrm{m}$, et pour cette raison ils sont utilisés dans les éléments chauffants des fours et des chauffages. Les isolants, comme le verre, ont des résistances de l’ordre de $10^{10}$–$10^{14}\,\Omega \cdot \mathrm{m}$, tandis que les semi-conducteurs ont des valeurs intermédiaires, qui dépendent fortement de la température et des impuretés.
:::

:::teorema{#resistivita-e-temperatura titolo="Variation de la résistivité avec la température"}
C’est une loi empirique : dans une plage limitée de températures autour de $T_0$, la résistivité d’un métal croît linéairement avec la température,
$$
\rho(T) = \rho_0 \left[ 1 + \alpha\,(T - T_0) \right] ,
$$
où $\rho_0$ est la résistivité à $T_0$ et $\alpha$ est le **coefficient de température**, qui est mesuré en $\mathrm{K^{-1}}$ et pour les métaux purs est quelques millièmes. Neglecting dilatation thermique, qui change $\ell$ et $A$ dans une mesure beaucoup plus petite, la résistance d’un fil suit la même loi, $R(T) = R_0 \left[ 1 + \alpha\,(T - T_0) \right]$. Les thermomètres de résistance sont basés sur cette propriété. Un enroulement en cuivre, avec $\alpha = 3{,}9 \cdot 10^{-3}\,\mathrm{K^{-1}}$, qui à $20\,^\circ\mathrm{C}$ a $R_0 = 10{,}0\,\Omega$, à $80\,^\circ\mathrm{C}$ a $R = 10{,}0 \cdot (1 + 3{,}9 \cdot 10^{-3} \cdot 60)\,\Omega \approx 12{,}3\,\Omega$. Le carbone et les semi-conducteurs ont $\alpha < 0$, c’est-à-dire que leur résistivité diminue lorsque la température augmente.
:::

:::osservazione{#modello-microscopico titolo="Modèle microscopique de conduction"}
Dans le modèle Drude, les électrons de conduction sont accélérés par le champ, avec une accélération de norme $\dfrac{eE}{m_e}$, et à chaque collision avec le réseau ils perdent la vitesse acquise. Si $t_c$ est le temps moyen entre deux collisions, la vitesse de dérive est $v_d = \dfrac{eE}{m_e}\,t_c$, et par rapport entre la densité du courant et la vitesse de dérive
$$
J = n e\, v_d = \frac{n e^2 t_c}{m_e}\, E
\quad\Longrightarrow\quad
\rho = \frac{m_e}{n e^2 t_c} .
$$
Le modèle explique la loi d’Ohm, puisque $J$ s’avère proportionnelle à $E$, et explique l’augmentation de la résistivité avec la température : les vibrations de treillis deviennent plus grandes, les collisions plus fréquentes et $t_c$ diminue.
:::

## Puissance et effet Joule

::::teorema{#potenza-elettrica titolo="Puissance absorbée par un composant"}
Considérer un composant à deux extrémités $A$ et $B$, qui porte le courant constant $I$ qui entre à $A$ et qui part à $B$, et soit $\Delta V = V_A - V_B$. La puissance que le composant reçoit du champ électrique est
$$
P = \Delta V\, I .
$$
Dans ce sujet, l’oeuvre est indiquée par $W$, car la lettre $L$ est réservée à l’intronisation. Si $P > 0$ le composant absorbe l’énergie, comme une résistance ou une batterie étant chargée ; si $P < 0$ il fournit de l’énergie, comme une source fournissant un circuit. Un moteur connecté à $12\,\mathrm{V}$ et transportant $2{,}0\,\mathrm{A}$ absorbe $24\,\mathrm{W}$.

:::dimostrazione
Dans le temps $dt$ à $A$, la charge $dq = I\,dt$ entre et une charge égale part de $B$, car le courant est stable. Le résultat net est le transport de la charge $dq$ du potentiel $V_A$ vers le potentiel $V_B$, pendant lequel le champ électrique fonctionne égal à la diminution de l’énergie potentielle,
$$
dW = dq\,(V_A - V_B) = \Delta V\, I\, dt .
$$
La division par $dt$ donne la puissance $P = \dfrac{dW}{dt} = \Delta V\, I$.
:::
::::

:::teorema{#effetto-joule titolo="Effet Joule"}
Dans une résistance de résistance $R$ transportant le courant $I$, l’énergie reçue du champ électrique est convertie en énergie interne du conducteur, qui se réchauffe, et la puissance dissipée est
$$
P = R I^2 = \frac{\Delta V^2}{R} .
$$
Les deux expressions découlent de la puissance absorbée $P = \Delta V\, I$ en remplaçant $\Delta V = RI$ ou $I = \dfrac{\Delta V}{R}$. À courant fixe, la puissance augmente avec $R$, à tension fixe, elle diminue avec $R$. Une bouilloire $2{,}0\,\mathrm{kW}$ fournie à $230\,\mathrm{V}$ transporte $I = \dfrac{2000}{230}\,\mathrm{A} \approx 8{,}7\,\mathrm{A}$ et possède une résistance $R = \dfrac{230^2}{2000}\,\Omega \approx 26\,\Omega$ ; en trois minutes, elle consomme $2{,}0\,\mathrm{kW} \cdot 0{,}050\,\mathrm{h} = 0{,}10\,\mathrm{kWh}$, c’est-à-dire $3{,}6 \cdot 10^5\,\mathrm{J}$.
:::

## Générateurs et force électromotrice

:::richiamo{titolo="Circulation du champ électrostatique"}
Le champ électrostatique est prudent : le long de chaque courbe fermée $\gamma$ nous avons $\displaystyle\oint_\gamma \vec{E} \cdot d\vec{\ell} = 0$, et la différence de potentiel entre deux points ne dépend pas du chemin. Voir le sujet sur le potentiel électrique et l’énergie électrostatique, et pour la ligne intègre le sujet sur les courbes et les intégrales de ligne dans l’analyse mathématique 2.
:::

:::definizione{#forza-elettromotrice titolo="Force électromotrice"}
Par le résultat rappelé sur la circulation, le champ électrostatique fait zéro travail sur une charge qui tourne autour d’un circuit fermé, tandis que les résistances dissipent l’énergie. Pour maintenir un courant, il faut donc une **Source**, un dispositif dans lequel des forces de nature non électrostatique (chimique dans une batterie, magnétique dans une dynamo) poussent les charges positives du terminal négatif au terminal positif, contre le champ électrostatique. Si ces forces font le travail $W$ sur une charge $q$ traversant la source, la **force électromotrice** est
$$
\mathcal{E} = \frac{W}{q} ,
$$
et il est mesuré en volts. Malgré son nom, $\mathcal{E}$ est un travail par charge unitaire ; une batterie $1{,}5\,\mathrm{V}$ fournit $1{,}5\,\mathrm{J}$ à chaque coulomb qui la traverse. Une source est appelée **idéal** si la différence de potentiel entre ses terminaux est égale à $\mathcal{E}$ quel que soit le courant livré.
:::

::::teorema{#generatore-reale titolo="Générateur réel et résistance interne"}
Une source réelle est décrite comme une source idéale de force électromotrice $\mathcal{E}$ en série avec une **résistance interne** $r$. Si elle fournit une résistance externe de résistance $R$, le courant et la tension du terminal sont
$$
I = \frac{\mathcal{E}}{R + r} ,
\qquad
\Delta V = \mathcal{E} - r I = \frac{R}{R + r}\,\mathcal{E} .
$$
La tension du terminal est inférieure à $\mathcal{E}$ lorsque la source émet du courant, et coïncide avec $\mathcal{E}$ en circuit ouvert, lorsque $I = 0$ ; avec les terminaux connectés par un fil de résistance négligeable, le courant est le courant court-circuit, $\dfrac{\mathcal{E}}{r}$. Une batterie avec $\mathcal{E} = 9{,}0\,\mathrm{V}$ et $r = 0{,}50\,\Omega$ connectée à $R = 4{,}0\,\Omega$ fournit $I = 2{,}0\,\mathrm{A}$ avec $\Delta V = 8{,}0\,\mathrm{V}$ aux terminaux.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 0.5,3;0.5,3 1,3 1.083,3.17 1.25,2.83 1.417,3.17 1.583,2.83 1.75,3.17 1.917,2.83 2,3 2.5,3;2.5,3 5.5,3;5.5,3 5.5,2 5.67,1.917 5.33,1.75 5.67,1.583 5.33,1.417 5.67,1.25 5.33,1.083 5.5,1 5.5,0;5.5,0 0,0" vettori="4,3.35,5,3.35" punti="3.4,3,pieno,A;3.4,0,pieno,B" segmenti="-1.2,-0.45,2.9,-0.45;2.9,-0.45,2.9,3.8;2.9,3.8,-1.2,3.8;-1.2,3.8,-1.2,-0.45" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;1.28,3.38,r;5.8,1.43,R;4.38,3.57,I;3.55,1.4,ΔV" xmin=-1.6 xmax=6.6 ymin=-0.8 ymax=4.2 titolo="Source réelle (dans la boîte en tirets) : force électromotrice $\mathcal{E}$ en série avec la résistance interne $r$ ; entre les bornes $A$ et $B$, la tension est $\Delta V = \mathcal{E} - rI$"}

:::dimostrazione
A l’état stable, le courant est le même dans tout le circuit, qui n’a pas de branches. Dans le temps $dt$ la source idéale agit sur la charge $I\,dt$ et fait le travail $\mathcal{E} I\,dt$, tandis que par l’**Effet Joule** les deux résistances dissipent l’énergie $(R + r)\, I^2\,dt$. Le champ électrostatique ne fonctionne pas le long du circuit fermé, et l’énergie du système ne change pas, par conséquent
$$
\mathcal{E} I = R I^2 + r I^2
\quad\Longrightarrow\quad
I = \frac{\mathcal{E}}{R + r} .
$$
La tension du terminal est la tension sur $R$, c’est-à-dire $\Delta V = R I = \mathcal{E} - r I$.
:::
::::

::::teorema{#massimo-trasferimento-di-potenza titolo="Transfert maximal de puissance"}
Considérer une source réelle avec $\mathcal{E}$ et $r$ fixes, connectée à une résistance de résistance variable $R$. La puissance s’est dissipée en $R$,
$$
P(R) = \frac{\mathcal{E}^2 R}{(R + r)^2} ,
$$
est maximum pour $R = r$ et égale $P_{\max} = \dfrac{\mathcal{E}^2}{4 r}$. Dans cette condition, le rapport de la puissance en $R$ à la puissance $\mathcal{E} I$ fournie par la source est $\dfrac{R}{R + r} = \dfrac{1}{2}$. La condition $R = r$ est recherchée lorsque la puissance sur la charge est importante, comme entre un amplificateur et un haut-parleur ; dans la distribution de l’énergie, l’efficacité est importante, et on travaille avec $R$ beaucoup plus grand que $r$. Avec $\mathcal{E} = 12\,\mathrm{V}$ et $r = 2{,}0\,\Omega$, la puissance maximale est $\dfrac{144}{8{,}0}\,\mathrm{W} = 18\,\mathrm{W}$.

::grafico{f="(x>=0?1:NaN)*144*x/(x+2)^2" punti="2,18,pieno" segmenti="2,0,2,18" xmin=-0.9 xmax=20.5 ymin=-0.9 ymax=21 nomi="R,P" titolo="Puissance sur la charge en fonction de $R$ (en ohms) pour $\mathcal{E} = 12\,\mathrm{V}$ et $r = 2{,}0\,\Omega$ : le maximum, $18\,\mathrm{W}$, se produit pour $R = r$"}

:::dimostrazione
Pour la source réelle $I = \dfrac{\mathcal{E}}{R + r}$, donc par l’effet Joule $P = R I^2 = \dfrac{\mathcal{E}^2 R}{(R + r)^2}$. La dérivée par rapport à $R$ est
$$
P'(R) = \mathcal{E}^2\, \frac{(R + r)^2 - 2R\,(R + r)}{(R + r)^4} = \mathcal{E}^2\, \frac{r - R}{(R + r)^3} ,
$$
positif pour $0 \leq R < r$ et négatif pour $R > r$. $P$ augmente donc sur $[0, r]$ et diminue sur $[r, +\infty)$, et $R = r$ est le point maximal absolu, avec $P(r) = \dfrac{\mathcal{E}^2 r}{4 r^2} = \dfrac{\mathcal{E}^2}{4 r}$.
:::
::::

## Résistances en série et en parallèle

::::teorema{#resistori-in-serie titolo="Résistances en série"}
Plusieurs résistances sont dites **en série** si elles sont reliées l’une après l’autre sans branches, de sorte qu’elles portent le même courant. Les résistances $R_1, \dots, R_n$ en série sont équivalentes à une résistance unique de résistance
$$
R_{\text{eq}} = R_1 + R_2 + \dots + R_n .
$$
La résistance équivalente est plus grande que chacune des résistances. Trois résistances de $10\,\Omega$, $20\,\Omega$ et $30\,\Omega$ en série, connectées à $12\,\mathrm{V}$, sont équivalentes à $60\,\Omega$ et transportent $0{,}20\,\mathrm{A}$ ; les tensions les traversant sont $2{,}0\,\mathrm{V}$, $4{,}0\,\mathrm{V}$ et $6{,}0\,\mathrm{V}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.21;0,1.39 0,2.6;-0.36,1.39 0.36,1.39;-0.19,1.21 0.19,1.21;0,2.6 0.7,2.6 0.783,2.77 0.95,2.43 1.117,2.77 1.283,2.43 1.45,2.77 1.617,2.43 1.7,2.6 2.4,2.6;2.4,2.6 3.1,2.6 3.183,2.77 3.35,2.43 3.517,2.77 3.683,2.43 3.85,2.77 4.017,2.43 4.1,2.6 4.8,2.6;4.8,2.6 5.5,2.6 5.583,2.77 5.75,2.43 5.917,2.77 6.083,2.43 6.25,2.77 6.417,2.43 6.5,2.6 7.2,2.6;7.2,2.6 7.2,0 0,0" vettori="7.55,1.8,7.55,0.8" etichette="0.45,1.49,+;0.45,0.89,−;-0.65,1.23,ℰ;0.98,2.98,R₁;3.38,2.98,R₂;5.78,2.98,R₃;7.69,1.23,I" xmin=-1.4 xmax=8.4 ymin=-0.6 ymax=3.4 titolo="Résisteurs en série : ils transportent le même courant $I$, et les tensions à travers eux ajouter"}

:::dimostrazione
Par conservation de la charge en régime stationnaire, le courant $I$ est le même dans chaque résistance. En dénotant par $A$ et $B$ les extrémités de la série et par $\Delta V_k$ la tension sur la résistance $k$-th, la différence de potentiel $V_A - V_B$ est la somme des différences de potentiel entre les points de connexion consécutifs, et par **Loi d’Ohm** $\Delta V_k = R_k I$. Par conséquent
$$
V_A - V_B = \Delta V_1 + \dots + \Delta V_n = (R_1 + \dots + R_n)\, I ,
$$
c’est-à-dire que la série se comporte comme une résistance de résistance $R_1 + \dots + R_n$.
:::
::::

::::teorema{#resistori-in-parallelo titolo="Résistances en parallèle"}
Plusieurs résistances sont dites **en parallèle** si elles sont reliées entre les mêmes deux nœuds, de sorte qu’elles ont la même différence de potentiel entre elles. Les résistances $R_1, \dots, R_n$ en parallèle sont équivalentes à une résistance unique de résistance $R_{\text{eq}}$ de telle sorte que
$$
\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n} .
$$
La résistance équivalente est plus petite que la plus petite des résistances ; pour deux résistances $R_{\text{eq}} = \dfrac{R_1 R_2}{R_1 + R_2}$. Deux résistances de $6{,}0\,\Omega$ et $3{,}0\,\Omega$ en parallèle sont équivalentes à $\dfrac{18}{9{,}0}\,\Omega = 2{,}0\,\Omega$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 6.5,3;0,0 6.5,0;2.5,3 2.5,2 2.67,1.917 2.33,1.75 2.67,1.583 2.33,1.417 2.67,1.25 2.33,1.083 2.5,1 2.5,0;4.5,3 4.5,2 4.67,1.917 4.33,1.75 4.67,1.583 4.33,1.417 4.67,1.25 4.33,1.083 4.5,1 4.5,0;6.5,3 6.5,2 6.67,1.917 6.33,1.75 6.67,1.583 6.33,1.417 6.67,1.25 6.33,1.083 6.5,1 6.5,0" vettori="2.1,2.7,2.1,2;4.1,2.7,4.1,2;6.1,2.7,6.1,2;0.7,3.35,1.7,3.35" punti="2.5,3,pieno;4.5,3,pieno;2.5,0,pieno;4.5,0,pieno" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;2.8,1.43,R₁;2.24,2.28,I₁;4.8,1.43,R₂;4.24,2.28,I₂;6.8,1.43,R₃;6.24,2.28,I₃;1.08,3.57,I" xmin=-1.4 xmax=7.6 ymin=-0.6 ymax=3.9 titolo="Résisteurs en parallèle : ils ont la même tension à travers eux, et le courant $I$ divise entre les branches, $I = I_1 + I_2 + I_3$"}

:::dimostrazione
Les résistances ont la même tension $\Delta V$ à travers elles, donc par **Loi d’Ohm** la résistance $k$-th porte $I_k = \dfrac{\Delta V}{R_k}$. Le $I$ actuel arrivant au nœud divise entre les branches et, par conservation de la charge, est la somme des courants de la branche :
$$
I = I_1 + \dots + I_n = \left( \frac{1}{R_1} + \dots + \frac{1}{R_n} \right) \Delta V .
$$
La combinaison parallèle se comporte donc comme une résistance avec $\dfrac{1}{R_{\text{eq}}} = \dfrac{1}{R_1} + \dots + \dfrac{1}{R_n}$.
:::
::::

:::osservazione{#partitori titolo="Diviseur de tension et diviseur de courant"}
Dans une combinaison de séries sur laquelle la tension $\Delta V$ est appliquée, la tension est partagée en proportion des résistances, $\Delta V_k = \dfrac{R_k}{R_{\text{eq}}}\,\Delta V$ (**diviseur de tension**). Dans une combinaison parallèle de deux résistances portant le courant total $I$, le courant est partagé en proportion inverse des résistances, $I_1 = \dfrac{R_2}{R_1 + R_2}\, I$ et $I_2 = \dfrac{R_1}{R_1 + R_2}\, I$ (**diviseur de courant**). Les deux formules suivent les épreuves sur la série et parallèle, et permettent de trouver des tensions et des courants sans réécrire la loi d’Ohm à chaque fois.
:::

:::esempio{titolo="Réduction d’un réseau"}
Une source idéale avec $\mathcal{E} = 16\,\mathrm{V}$ fournit une résistance $R_1 = 4{,}0\,\Omega$ en série avec la combinaison parallèle de $R_2 = 6{,}0\,\Omega$ et $R_3 = 12\,\Omega$. La combinaison parallèle est équivalente à $\dfrac{6{,}0 \cdot 12}{18}\,\Omega = 4{,}0\,\Omega$, donc le réseau est équivalent à $8{,}0\,\Omega$ et le courant livré est $I = 2{,}0\,\mathrm{A}$. La tension est $4{,}0 \cdot 2{,}0\,\mathrm{V} = 8{,}0\,\mathrm{V}$ dans la combinaison parallèle et le diviseur de courant donne
$$
I_2 = \frac{12}{18} \cdot 2{,}0\,\mathrm{A} \approx 1{,}33\,\mathrm{A} ,
\qquad
I_3 = \frac{6{,}0}{18} \cdot 2{,}0\,\mathrm{A} \approx 0{,}67\,\mathrm{A} .
$$
:::

## Lois de Kirchhoff

:::definizione{#nodi-rami-maglie titolo="Nœuds, branches et mailles"}
Dans un circuit, un **nœud** est un point où au moins trois conducteurs se rencontrent, un **branche** est un tronçon de circuit entre deux nœuds consécutifs, un **maille** est un chemin fermé formé par des branches. Le long d’une branche, le courant est le même à chaque point, car il n’y a pas de jonctions. Un circuit avec des sources sur différentes branches en général ne peut pas être réduit à des combinaisons de séries et parallèles, et il est résolu avec les lois de Kirchhoff, qui tiennent pour tout réseau.
:::

::::teorema{#leggi-di-kirchhoff titolo="Lois de Kirchhoff"}
Considérer un circuit à l’état stable fait de sources et de résistances, avec les résistances internes des sources traitées comme résistances.

- **Règle de jonction** : à chaque nœud, la somme des courants entrants est égale à la somme des courants sortants.
- **Loi des mailles** : en tournant une boucle dans une direction choisie, $\sum_k \pm\,\mathcal{E}_k = \sum_k \pm\,R_k I_k$, où $\mathcal{E}_k$ a le signal $+$ si la source est passée du terminal négatif au terminal positif, et $R_k I_k$ a le signal $+$ si le courant de branche a la direction de la traversée.

Les deux lois donnent un système d’équations linéaires dans les courants de branche, qui est résolu avec les méthodes de l’algèbre linéaire.

:::dimostrazione
Considérer une surface fermée qui renferme un noeud. Par conservation de la charge à l’état stable, le flux de $\vec{J}$ à travers la surface est nul, et le flux est la somme des courants sortants moins la somme des courants entrants ; la **Règle de jonction** suit.

Pour la boucle, faites le tour du chemin fermé en ajoutant les changements de potentiel. Le champ électrostatique a une circulation nulle, donc la somme des changements le long du chemin fermé est zéro. Traverser une résistance dans la direction du courant le potentiel diminue de $R I$, parce que le courant passe du potentiel supérieur au potentiel inférieur ; le traverser dans la direction opposée augmente de $R I$. En traversant une source idéale du terminal négatif au terminal positif, le potentiel augmente de $\mathcal{E}$, dans la direction opposée, il diminue de $\mathcal{E}$. La valeur de la somme égale à zéro donne $\sum_k \pm\,\mathcal{E}_k - \sum_k \pm\,R_k I_k = 0$, c’est-à-dire la **loi des mailles**.
:::
::::

:::osservazione{#metodo-kirchhoff titolo="Résolution d’un circuit à plusieurs mailles"}
Pour un circuit avec des nœuds $n$ et des branches $b$, un courant inconnu avec une direction arbitraire est assigné à chaque branche. La règle de jonction donne des équations indépendantes de $n - 1$, car l’équation du dernier noeud est la somme des autres ; les règles de boucle donnent des équations indépendantes de $b - n + 1$, choisissant des boucles qui contiennent chacune au moins une branche non utilisée dans les précédentes. Cela donne des équations $b$ dans les inconnues de $b$. Un courant avec une valeur négative se déplace dans la direction opposée à celle choisie. Le résultat est vérifié avec le bilan de puissance : la puissance fournie par les sources est égale à la somme des puissances dissipées dans les résistances et absorbées par les sources chargées.
:::

:::esempio{titolo="Circuit à deux générateurs"}
Deux sources idéales avec $\mathcal{E}_1 = 12\,\mathrm{V}$ et $\mathcal{E}_2 = 6{,}0\,\mathrm{V}$, en série avec $R_1 = 2{,}0\,\Omega$ et $R_2 = 3{,}0\,\Omega$ respectivement, sont connectées entre les nœuds $A$ et $B$ avec les terminaux positifs vers $A$ ; $R_3 = 6{,}0\,\Omega$ est connecté entre les mêmes nœuds. Les courants $I_1$ et $I_2$ sont choisis orientés vers $A$ dans les branches des sources et $I_3$ dirigés de $A$ à $B$ dans $R_3$. La règle de jonction au nœud $A$ et les règles de boucle pour les deux boucles contenant $R_3$ donnent
$$
\begin{cases}
I_1 + I_2 = I_3 \\[4pt]
\mathcal{E}_1 = R_1 I_1 + R_3 I_3 \\[4pt]
\mathcal{E}_2 = R_2 I_2 + R_3 I_3
\end{cases}
\quad\Longrightarrow\quad
I_1 = 2{,}0\,\mathrm{A} , \quad
I_2 \approx -0{,}67\,\mathrm{A} , \quad
I_3 \approx 1{,}33\,\mathrm{A} .
$$
Le courant $I_2$ est négatif, donc dans la branche de $\mathcal{E}_2$ le courant circule de $A$ à $B$ et entre dans la source au terminal positif : source 2 **absorbe** la puissance $\mathcal{E}_2\,|I_2| = 4{,}0\,\mathrm{W}$, comme une batterie étant chargée. Source 1 fournit $\mathcal{E}_1 I_1 = 24\,\mathrm{W}$, et les résistances dissipent $8{,}0\,\mathrm{W} + 1{,}3\,\mathrm{W} + 10{,}7\,\mathrm{W} = 20\,\mathrm{W}$, en accord avec le bilan de puissance.

::grafico{assi=0 uguale=1 linee="0,0 0,0.91;0,1.09 0,2;-0.36,1.09 0.36,1.09;-0.19,0.91 0.19,0.91;0,2 0,2.5 0.17,2.583 -0.17,2.75 0.17,2.917 -0.17,3.083 0.17,3.25 -0.17,3.417 0,3.5 0,4;3.5,0 3.5,1.5 3.67,1.583 3.33,1.75 3.67,1.917 3.33,2.083 3.67,2.25 3.33,2.417 3.5,2.5 3.5,4;7,0 7,0.91;7,1.09 7,2;6.64,1.09 7.36,1.09;6.81,0.91 7.19,0.91;7,2 7,2.5 7.17,2.583 6.83,2.75 7.17,2.917 6.83,3.083 7.17,3.25 6.83,3.417 7,3.5 7,4;0,4 7,4;0,0 7,0" vettori="0.8,4.35,1.9,4.35;6.2,4.35,5.1,4.35;3.05,3.6,3.05,2.8" punti="3.5,4,pieno,A;3.5,0,pieno,B" etichette="0.45,1.19,+;0.45,0.59,−;-0.8,0.93,ℰ₁;0.3,2.93,R₁;3.8,1.93,R₃;6.38,1.19,+;6.4,0.59,−;7.5,0.93,ℰ₂;6.44,2.93,R₂;1.23,4.57,I₁;5.53,4.57,I₂;3.19,3.13,I₃" xmin=-1.5 xmax=8.6 ymin=-0.6 ymax=5.0 titolo="Circuit avec deux sources : les courants $I_1$ et $I_2$ sont choisis vers le nœud $A$, le courant $I_3$ de $A$ à $B$ ; le calcul donne $I_2 < 0$"}

:::

:::osservazione{#amperometro-voltmetro titolo="Ampèremètre et voltmètre"}
Le **ampèremètre** mesure le courant dans une branche et est inséré en série ; pour sa présence de ne pas changer le courant, sa résistance doit être faible par rapport à celle de la branche, et l’idéal a une résistance zéro. La **voltmètre** mesure la tension entre deux points et est reliée en parallèle ; sa résistance doit être grande par rapport à celle de l’étirement sur lequel la mesure est effectuée, et l’idéal a une résistance infinie. Un voltmètre $10\,\mathrm{M\Omega}$ connecté à travers une résistance $10\,\mathrm{k\Omega}$ forme une combinaison parallèle $9{,}99\,\mathrm{k\Omega}$, et la mesure modifie la résistance du stretch d’environ une partie en mille.
:::

## Charge et décharge du condensateur dans un circuit RC

Quand il y a un condensateur dans le circuit, le courant varie dans le temps ; l’état quasi stable est supposé, dans lequel à chaque instant le courant est le même dans une branche et les lois de Kirchhoff tiennent.

:::richiamo{titolo="Capacité et énergie d’un condensateur"}
Un condensateur de capacité $C$ avec charge $q$ sur les plaques a la tension $\Delta V = \dfrac{q}{C}$ entre les plaques et stocke l’énergie $U = \dfrac{q^2}{2C} = \dfrac{1}{2} C\, \Delta V^2$. Voir le sujet sur les conducteurs, condensateurs et diélectriques.
:::

:::richiamo{titolo="Équations différentielles linéaires du premier ordre"}
L’équation $y'(t) + a\,y(t) = b$, avec les constantes $a \neq 0$ et $b$, a la solution générale $y(t) = \dfrac{b}{a} + K e^{-a t}$, avec $K \in \mathbb{R}$ fixé par la condition initiale. Voir le sujet sur les équations différentielles dans l’analyse mathématique 1.
:::

::::teorema{#carica-condensatore titolo="Charge d’un condensateur"}
Considérer un circuit fait d’une source idéale de force électromotrice $\mathcal{E}$, une résistance $R$ et un condensateur $C$ en série, avec le condensateur non chargé, et soit $t = 0$ être l’instant où l’interrupteur est fermé. Puis pour $t \geq 0$
$$
q(t) = C\mathcal{E} \left( 1 - e^{-\frac{t}{\tau}} \right) ,
\qquad
i(t) = \frac{\mathcal{E}}{R}\, e^{-\frac{t}{\tau}} ,
\qquad
\tau = R C .
$$
Au moment initial, le courant est $\dfrac{\mathcal{E}}{R}$, comme si le condensateur était un fil ; comme le temps passe, le courant tend vers zéro et la tension à travers le condensateur tend vers $\mathcal{E}$. Avec $R = 10\,\mathrm{k\Omega}$, $C = 100\,\mu\mathrm{F}$ et $\mathcal{E} = 12\,\mathrm{V}$, nous avons $\tau = 1{,}0\,\mathrm{s}$, courant initial $1{,}2\,\mathrm{mA}$ et charge finale $1{,}2\,\mathrm{mC}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 0.8,3 1.32,3.32;1.4,3 2.2,3;2.2,3 3.3,3 3.383,3.17 3.55,2.83 3.717,3.17 3.883,2.83 4.05,3.17 4.217,2.83 4.3,3 5.4,3;5.4,3 5.6,3;5.6,3 5.6,1.6;5.6,1.4 5.6,0;5.28,1.4 5.92,1.4;5.28,1.6 5.92,1.6;5.6,0 0,0" vettori="5.95,2.7,5.95,2" punti="0.8,3,vuoto;1.4,3,vuoto" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;1,3.55,T;3.58,3.38,R;5,1.43,C;6.05,1.62,+q;6.05,1.12,−q;6.09,2.28,i" xmin=-1.4 xmax=7.0 ymin=-0.6 ymax=3.8 titolo="Circuit RC : lorsque l’interrupteur $T$ est fermé, la source charge le condensateur par la résistance"}

::grafico{f="(x>=0?1:NaN)*12*(1-exp(-x));(x>=0?1:NaN)*12*exp(-x)" asintoti="y=12" punti="1,7.585,pieno" segmenti="1,0,1,7.585" xmin=-0.4 xmax=5.6 ymin=-0.8 ymax=13.4 nomi="t,V" legenda="\Delta V_C = \mathcal{E}\,\big( 1 - e^{-\frac{t}{\tau}} \big);\Delta V_R = \mathcal{E}\, e^{-\frac{t}{\tau}}" titolo="Charger avec $\mathcal{E} = 12\,\mathrm{V}$ et $\tau = 1{,}0\,\mathrm{s}$, temps en secondes et tensions en volts : la tension à travers le condensateur monte vers $\mathcal{E}$, celle à travers la résistance, proportionnelle au courant, tombe à zéro ; à $t = \tau$, le condensateur est à $63\,\%$"}

:::dimostrazione
À l’instant $t$, le condensateur a chargé $q$ sur la plaque reliée à la résistance, et le courant circulant dans le circuit porte la charge sur cette plaque, donc $i = \dfrac{dq}{dt}$. En parcourant la maille, la **loi des mailles** donne
$$
\mathcal{E} = R\, i + \frac{q}{C}
\quad\Longrightarrow\quad
\frac{dq}{dt} + \frac{1}{RC}\, q = \frac{\mathcal{E}}{R} .
$$
C’est une équation linéaire de premier ordre avec $a = \dfrac{1}{RC}$ et $b = \dfrac{\mathcal{E}}{R}$, donc $q(t) = C\mathcal{E} + K e^{-\frac{t}{RC}}$. Le condensateur est déchargé à $t = 0$, donc $K = -C\mathcal{E}$ et $q(t)$ sont obtenus. Différentiant, $i(t) = \dfrac{dq}{dt} = \dfrac{C\mathcal{E}}{RC}\, e^{-\frac{t}{\tau}} = \dfrac{\mathcal{E}}{R}\, e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#costante-di-tempo titolo="Constante de temps"}
La **constante de temps** $\tau = RC$ a les dimensions d’un temps, puisque $\Omega \cdot \mathrm{F} = \dfrac{\mathrm{V}}{\mathrm{A}} \cdot \dfrac{\mathrm{C}}{\mathrm{V}} = \dfrac{\mathrm{C}}{\mathrm{A}} = \mathrm{s}$. Après un temps $\tau$ la charge a atteint la fraction $1 - e^{-1} \approx 0{,}63$ de la valeur finale, et après $5\tau$, elle diffère de la valeur finale de moins de $1\,\%$, puisque $e^{-5} \approx 0{,}0067$. Le temps nécessaire pour atteindre la fraction $f$ de la charge finale est obtenu à partir de $1 - e^{-\frac{t}{\tau}} = f$, et c’est $t = -\tau \ln(1 - f)$. L’augmentation de $R$ ou $C$ rend le processus plus lent.
:::

::::teorema{#scarica-condensatore titolo="Décharge d’un condensateur"}
Considérer un condensateur de capacité $C$ avec charge initiale $Q_0$, c’est-à-dire avec tension initiale $\Delta V_0 = \dfrac{Q_0}{C}$, qui à l’instant $t = 0$ est connecté à travers une résistance $R$. Puis pour $t \geq 0$
$$
q(t) = Q_0\, e^{-\frac{t}{\tau}} ,
\qquad
i(t) = \frac{\Delta V_0}{R}\, e^{-\frac{t}{\tau}} ,
\qquad
\tau = R C ,
$$
où $i$ est le courant qui quitte la plaque positive. La charge et le courant de moitié chaque $\tau \ln 2 \approx 0{,}69\,\tau$ ; un condensateur avec $\tau = 2{,}0\,\mathrm{s}$ à partir de $12\,\mathrm{V}$ est à $6{,}0\,\mathrm{V}$ après environ $1{,}4\,\mathrm{s}$ et à $3{,}0\,\mathrm{V}$ après environ $2{,}8\,\mathrm{s}$.

::grafico{f="(x>=0?1:NaN)*12*exp(-x/2)" punti="1.386,6,pieno;2.773,3,pieno" segmenti="1.386,0,1.386,6;2.773,0,2.773,3" xmin=-0.5 xmax=10.5 ymin=-0.8 ymax=13.4 nomi="t,V" legenda="\Delta V_C = \Delta V_0\, e^{-\frac{t}{\tau}}" titolo="Décharge avec $\Delta V_0 = 12\,\mathrm{V}$ et $\tau = 2{,}0\,\mathrm{s}$ : la tension diminue de moitié chaque $\tau \ln 2 \approx 1{,}4\,\mathrm{s}$"}

:::dimostrazione
Le courant laissant la plaque positive diminue sa charge, donc $i = -\dfrac{dq}{dt}$. La boucle ne contient que le condensateur et la résistance, d’où la **loi des mailles** donne
$$
\frac{q}{C} = R\, i = -R\, \frac{dq}{dt}
\quad\Longrightarrow\quad
\frac{dq}{dt} + \frac{1}{RC}\, q = 0 .
$$
Par le résultat rappelé sur les équations linéaires de premier ordre, avec $b = 0$, nous avons $q(t) = K e^{-\frac{t}{RC}}$, et la condition $q(0) = Q_0$ donne $K = Q_0$. Différentiant, $i(t) = -\dfrac{dq}{dt} = \dfrac{Q_0}{RC}\, e^{-\frac{t}{\tau}} = \dfrac{\Delta V_0}{R}\, e^{-\frac{t}{\tau}}$.
:::
::::

::::teorema{#bilancio-energetico-rc titolo="Bilan énergétique de la charge"}
Dans la charge complète d’un condensateur à travers une résistance, sous les hypothèses du théorème sur charge, la source délivre l’énergie $C\mathcal{E}^2$ ; la moitié est stockée dans le condensateur, $\dfrac{1}{2} C\mathcal{E}^2$, et l’autre moitié est dissipée dans la résistance par l’effet Joule, quelle que soit la valeur de $R$. Avec $C = 100\,\mu\mathrm{F}$ et $\mathcal{E} = 12\,\mathrm{V}$, la source livre $14{,}4\,\mathrm{mJ}$, et le condensateur en stocke $7{,}2\,\mathrm{mJ}$.

:::dimostrazione
La source déplace la charge $dq = i\,dt$ sur la force électromotrice $\mathcal{E}$, et dans la charge complète la charge totale est $C\mathcal{E}$ ; par conséquent, l’énergie fournie est
$$
W_{\text{gen}} = \int_0^{+\infty} \mathcal{E}\, i(t)\,dt = \mathcal{E} \cdot C\mathcal{E} = C\mathcal{E}^2 .
$$
L’énergie dissipée dans la résistance est l’intégrale de la puissance $R i^2$ :
$$
\int_0^{+\infty} R\, \frac{\mathcal{E}^2}{R^2}\, e^{-\frac{2t}{\tau}}\,dt = \frac{\mathcal{E}^2}{R} \cdot \frac{\tau}{2} = \frac{1}{2} C\mathcal{E}^2 .
$$
Par le résultat rappelé sur l’énergie du condensateur, la charge finale $C\mathcal{E}$ correspond à l’énergie stockée $\dfrac{1}{2} C\mathcal{E}^2$, et la somme des deux parties est égale à $W_{\text{gen}}$.
:::
::::

:::osservazione{#condensatore-a-regime titolo="Condensateur dans un circuit en régime permanent"}
Lorsque de nombreuses constantes de temps se sont écoulées, la charge du condensateur ne change plus et le courant dans sa branche est nul : à l’état stable, le condensateur se comporte comme un circuit ouvert, et sa tension se trouve en résolvant le reste du circuit. Au moment où l’interrupteur est fermé, un condensateur non chargé a une tension zéro et se comporte comme un fil. Par exemple, une source avec $\mathcal{E} = 12\,\mathrm{V}$ fournit $R_1 = 2{,}0\,\mathrm{k\Omega}$ en série avec $R_2 = 6{,}0\,\mathrm{k\Omega}$, et un condensateur $50\,\mu\mathrm{F}$ est connecté en parallèle avec $R_2$. A l’état stable, le courant ne circule que par les deux résistances, $I = \dfrac{12}{8{,}0 \cdot 10^3}\,\mathrm{A} = 1{,}5\,\mathrm{mA}$, donc le condensateur a la tension $R_2 I = 9{,}0\,\mathrm{V}$ et la charge $450\,\mu\mathrm{C}$.
:::
