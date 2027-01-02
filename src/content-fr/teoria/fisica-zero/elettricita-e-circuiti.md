---
titolo: "Charge électrique et circuits"
sommario: "Définir la charge électrique, l’intensité du courant et la tension. Appliquer la loi d’Ohm aux montages en série et en parallèle et calculer la puissance et l’énergie électriques."
---

## Charge électrique

:::definizione{#carica-elettrica titolo="Charge électrique"}
La **Charge électrique** est une propriété des particules qui constituent la matière. On la note $q$ et on la mesure en coulombs, de symbole $\mathrm{C}$. La charge peut être positive ou négative. Dans les conditions électrostatiques considérées ici, deux corps avec des charges du même signe se repoussent, et deux corps avec des charges de signes opposés s’attirent.

Les électrons ont une charge négative, et les protons ont une charge positive. Un corps est **neutre électriquement** si la somme de ses charges est nulle. Il peut donc contenir de nombreuses particules chargées tout en ayant une charge totale nulle. Par exemple, la somme d’une charge positive de $3\,\mathrm{\mu C}$ et d’une charge négative de $-3\,\mathrm{\mu C}$ est nulle. Le préfixe micro signifie un millionième, donc $1\,\mathrm{\mu C}=10^{-6}\,\mathrm{C}$.

Un corps initialement neutre qui gagne des électrons acquiert une charge négative nette. Un corps initialement neutre qui perd des électrons acquiert une charge positive nette. Le signe indique le type de charge, tandis que la valeur absolue donne son ampleur.
:::

:::teorema{#conservazione-carica titolo="Conservation de la charge"}
La charge électrique totale d’un système qui ne peut pas échanger la charge avec son environnement reste constante. Cette loi est basée sur des expériences. La charge peut se déplacer d’un corps à l’autre alors que la somme des charges dans le système reste la même.

Deux corps initialement neutres ont une charge totale nulle. Si le premier organisme a chargé $+2\,\mathrm{\mu C}$ après un transfert et que le second est le seul autre organisme en cause, le second doit avoir chargé $-2\,\mathrm{\mu C}$, car
$$
+2\,\mathrm{\mu C}-2\,\mathrm{\mu C}=0.
$$
La loi nous permet de calculer une charge finale même sans connaître les détails du transfert.
:::

## Conducteurs et circuits

:::definizione{#circuito-elettrico titolo="Circuit électrique"}
Un **conducteur** contient des charges qui peuvent se déplacer dans le matériel. Dans les métaux, ces charges sont des électrons. Un **isolant** entrave ce mouvement sur de longues distances. Le cuivre est un conducteur, tandis que le revêtement en plastique d’un fil agit comme un isolant.

Un **circuit électrique** est un ensemble de composantes connectés par des conducteurs. Une source telle qu’une batterie peut transférer de l’énergie aux charges. Une charge telle qu’une résistance reçoit de l’énergie électrique. Une **Résistance** est un composant conçu pour présenter une résistance électrique donnée, grandeur définie lors de l’étude de la loi d’Ohm.

Dans un simple circuit à courant continu, le chemin conducteur doit être fermé pour un courant constant à écoulement. Un interrupteur ouvert casse le chemin, et un interrupteur fermé le complète. Par exemple, dans le modèle avec une batterie et une résistance, ouvrir le seul interrupteur fait le zéro de courant constant tout au long du circuit.

Dans les exercices, les fils et les interrupteurs fermés ont une résistance négligeable, et la source est idéale et maintient la tension indiquée à ses bornes. Avec ces hypothèses, seules les résistances indiquées doivent être incluses dans les calculs.

::grafico{assi=0 uguale=1 linee="0,0 0,1.3;0,1.7 0,3 2,3;3,3 5,3 5,0 0,0;-0.4,1.7 0.4,1.7;-0.2,1.3 0.2,1.3;2,2.7 3,2.7 3,3.3 2,3.3 2,2.7" vettori="3.5,3.65,4.5,3.65" etichette="-0.8,1.7,+;-0.8,1.2,−;0.35,1.45,V;2.3,3.8,R;4,4.05,I" xmin=-1.3 xmax=5.8 ymin=-0.6 ymax=4.5 titolo="Une source idéale et une résistance forment un chemin fermé. La flèche montre la direction du courant conventionnel dans le circuit externe"}
:::

:::osservazione{titolo="Régime permanent"}
Un circuit est dans un **stabilité** lorsque les courants et les tensions considérés restent constants au fil du temps. Le modèle exclut les brèves modifications qui surviennent juste après la fermeture d’un interrupteur. Par exemple, dans un circuit à tension constante idéale et à résistance constante, le modèle décrit l’état qui est établi après la fermeture de l’interrupteur. Cette hypothèse permet de comparer les courants et les tensions en utilisant une valeur unique pour chaque grandeur.
:::

## Courant dans un circuit

:::definizione{#corrente-elettrica titolo="Courant électrique"}
**Courant électrique** décrit un flux de charge dirigé. Pour le mesurer, il faut considérer une section transversale du conducteur et déterminer la quantité de charge qui passe par lui pendant un intervalle de temps.

Si une charge nette $\Delta q$ traverse la section transversale dans la direction choisie pendant l’intervalle $\Delta t>0$, le courant moyen est
$$
I=\frac{\Delta q}{\Delta t}.
$$
Le courant est mesuré en ampères, avec les symboles $\mathrm{A}$ et $1\,\mathrm{A}=1\,\mathrm{C/s}$. Dans les exercices, nous allons considérer les courants constants et utiliser $q$ pour la quantité positive de charge qui passe dans la direction conventionnelle. Dans ce cas, $q=I\Delta t$.

La **direction classique** du courant est la direction dans laquelle les charges positives se déplacent. Dans les fils métalliques, les électrons se déplacent dans la direction opposée. Dans le circuit extérieur d’une pile qui alimente une résistance, le courant conventionnel circule de la borne positive à la borne négative.
:::

:::esempio{titolo="Charge traversant la section d’un fil"}
Dans $4\,\mathrm{s}$, une charge de $12\,\mathrm{C}$ passe par une section transversale d’un fil. Le courant moyen est de
$$
I=\frac{12\,\mathrm{C}}{4\,\mathrm{s}}=3\,\mathrm{A}.
$$
Si le courant est constant, $3\,\mathrm{C}$ traverse la section transversale toutes les secondes. La courbe représentant la charge transférée en fonction du temps est alors une droite passant par l’origine.

::grafico{f="3*x" xmin=0 xmax=6 ymin=0 ymax=20 nomi="t,q" legenda=0 punti="4,12,pieno" titolo="À un courant constant de $3\,\mathrm{A}$, la charge $q$, mesurée en coulombs, augmente de $3\,\mathrm{C}$ chaque seconde"}
:::

:::osservazione{titolo="Charge et énergie dans un circuit"}
À l’état stable, la charge entrant dans une charge pendant un intervalle de temps équivaut à la quantité la laissant pendant le même intervalle. La charge totale de la charge reste donc constante. L’énergie électrique transférée peut se transformer en d’autres formes, comme l’énergie interne d’une résistance. Dans une section sans branches, le courant a donc la même valeur de chaque côté de la composante, même si la composante a reçu de l’énergie.
:::

## Tension entre deux points

:::definizione{#tensione-elettrica titolo="Différence de potentiel"}
L’**tension**, ou différence de potentiel, entre deux points donne l’énergie qui peut être transférée par charge unitaire au fur et à mesure que la charge se déplace entre ces points. Dans ce chapitre, $V$ indique la chute de tension positive sur une charge dans la direction du courant qui traverse celle-ci.

Si le champ électrique transfère l’énergie $W$ à la charge comme charge positive $q$ passe à travers, alors
$$
V=\frac{W}{q},
\qquad
W=qV.
$$
L’unité est la volt, avec les symboles $\mathrm{V}$ et $1\,\mathrm{V}=1\,\mathrm{J/C}$. Par exemple, une tension de $6\,\mathrm{V}$ correspond à $6\,\mathrm{J}$ par coulomb. Une charge de $2\,\mathrm{C}$ passant par la charge transfère donc $12\,\mathrm{J}$.

La tension est mesurée entre *deux points*. Une batterie idéale peut maintenir une tension à ses bornes même lorsque le circuit est ouvert. Dans ce cas, il n’y a pas de chemin fermé, et le courant stable est zéro. La tension et le courant mesurent donc deux aspects distincts d’un circuit.
:::

## Résistance et loi d’Ohm

:::definizione{#resistenza titolo="Résistance électrique"}
La **résistance électrique** $R$ d’un composant, dans les conditions considérées et pour un courant non nul, est le rapport de la tension à travers lui au courant à travers lui :
$$
R=\frac{V}{I}.
$$
La résistance est mesurée en ohms, avec les symboles $\Omega$ et $1\,\Omega=1\,\mathrm{V/A}$. Un composant avec une tension mesurée de $6\,\mathrm{V}$ à travers lui et un courant de $2\,\mathrm{A}$ à travers il a une résistance de $3\,\Omega$ dans ces conditions.
:::

:::teorema{#legge-ohm titolo="Première loi d’Ohm"}
Pour un **Conducteur ohmique** maintenu à température constante sur la plage de fonctionnement considérée, la tension et le courant sont directement proportionnels :
$$
V=RI.
$$
La résistance $R$ reste constante à mesure que la tension change. La loi est basée sur des expériences et donne le courant comme $I=\dfrac{V}{R}$ lorsque $R>0$.

Pour une résistance de $4\,\Omega$, une tension de $4\,\mathrm{V}$ produit un courant de $1\,\mathrm{A}$, et une tension de $8\,\mathrm{V}$ produit un courant de $2\,\mathrm{A}$. Doubler la tension double donc le courant. Le graphique de $V$ en fonction de $I$ est une droite à travers l’origine.

::grafico{f="4*x" xmin=0 xmax=3 ymin=0 ymax=12 nomi="I,V" legenda=0 punti="1,4,pieno;2,8,pieno" titolo="Pour une résistance ohmique de $4\,\Omega$, la tension $V$ en volts est proportionnelle au courant $I$ en ampères"}
:::

:::attenzione
Cette proportionnalité ne s’applique qu’à certaines composantes. Par exemple, si une composante tire $1\,\mathrm{A}$ à $2\,\mathrm{V}$ et $1.5\,\mathrm{A}$ à $4\,\mathrm{V}$, les rapports sont $2\,\Omega$ et environ $2.67\,\Omega$. Comme elles diffèrent, les données ne décrivent pas une résistance constante.
:::

:::osservazione{titolo="Lecture d’un graphique de la loi d’Ohm"}
Sur un graphique avec courant sur l’axe horizontal et tension sur l’axe vertical, chaque point représente une paire de mesures sur le composant. Pour un courant non nul, la division de la coordonnée verticale par la coordonnée horizontale donne la résistance. Au même courant, une résistance plus grande nécessite une tension plus élevée, de sorte que sa droite est plus raide par rapport à l’axe horizontal. Cette comparaison suppose les mêmes axes et échelles.
:::

## Résistances en série

::::teorema{#resistori-serie titolo="Montage en série"}
Deux résistances sont montées **en série** si elles sont traversées par le même courant et si le circuit ne comporte aucune dérivation entre elles. La tension totale est la somme des tensions aux bornes des deux résistances. La **résistance équivalente** est la valeur de la résistance unique qui, branchée entre les mêmes bornes, serait traversée par le même courant total.

Pour deux résistances en série,
$$
R_{\mathrm{eq}}=R_1+R_2.
$$
La relation s’étend à plus de résistances en ajoutant toutes leurs résistances. Par exemple, $2\,\Omega$ et $4\,\Omega$ en série sont équivalents à $6\,\Omega$. Avec une source idéale $12\,\mathrm{V}$, le courant est $2\,\mathrm{A}$. Les tensions sont $4\,\mathrm{V}$ et $8\,\mathrm{V}$, et leur somme est $12\,\mathrm{V}$.

:::dimostrazione
L’intensité $I$ du courant est la même dans les deux résistances. Appliquer la loi d’Ohm à chacun et ajouter les tensions donne
$$
V=R_1I+R_2I=(R_1+R_2)I.
$$
La comparaison de cette relation avec $V=R_{\mathrm{eq}}I$ donne la somme des résistances.
:::
::::

:::esempio{titolo="Schéma de deux résistances en série"}
Dans le diagramme, le chemin entre les bornes $A$ et $B$ contient deux résistances et n’a pas de branches. À l’état stable, la même quantité de charge passe par chaque résistance dans un intervalle d’une seconde donné, de sorte que les courants sont égaux.

::grafico{assi=0 uguale=1 linee="0,0 1,0;2,0 3,0;4,0 5,0;1,-0.3 2,-0.3 2,0.3 1,0.3 1,-0.3;3,-0.3 4,-0.3 4,0.3 3,0.3 3,-0.3" punti="0,0,pieno,A;5,0,pieno,B" vettori="0.3,0.8,1.1,0.8;3.8,0.8,4.6,0.8" etichette="1.3,-0.9,R₁;3.3,-0.9,R₂;0.6,1.15,I;4.1,1.15,I" xmin=-0.6 xmax=5.6 ymin=-1.4 ymax=1.6 titolo="Deux résistances montées en série entre les bornes $A$ et $B$ sont traversées par le même courant"}
:::

## Résistances en parallèle

::::teorema{#resistori-parallelo titolo="Montage en parallèle"}
Deux résistances sont **en parallèle** lorsque leurs extrémités se connectent à la même paire de points. Ils ont donc la même tension à travers eux. Le courant total se divise entre les branches selon $I=I_1+I_2$ car, à l’état stable, la charge ne s’accumule pas à la jonction, appelée nœud.

Pour les résistances positives,
$$
\frac{1}{R_{\mathrm{eq}}}=\frac{1}{R_1}+\frac{1}{R_2},
\qquad
R_{\mathrm{eq}}=\frac{R_1R_2}{R_1+R_2}.
$$
La dernière formule s’applique à deux résistances. Par exemple, $6\,\Omega$ et $3\,\Omega$ en parallèle sont équivalents à $2\,\Omega$. Avec $6\,\mathrm{V}$ dans la combinaison, les courants de branche sont $1\,\mathrm{A}$ et $2\,\mathrm{A}$, et le courant total est $3\,\mathrm{A}$.

:::dimostrazione
Appliquer la loi d’Ohm à chaque branche, puis ajouter les courants :
$$
I=\frac{V}{R_1}+\frac{V}{R_2}
=V\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Puisque la résistance équivalente satisfait $I=\dfrac{V}{R_{\mathrm{eq}}}$, nous obtenons la relation entre les réciproques. La mise des fractions sur un dénominateur commun donne la deuxième expression.
:::
::::

:::osservazione
La résistance équivalente de la combinaison parallèle est inférieure à celle de chaque résistance individuelle. C’est parce qu’ajouter une branche donne au courant un autre chemin, donc le courant total augmente à la même tension. Cette conclusion s’applique à la source idéale et aux résistances constantes utilisées dans le modèle.

::grafico{assi=0 uguale=1 linee="0,0 1,0 1,1.5 2,1.5;3,1.5 4,1.5 4,0 5,0;1,0 1,-1.5 2,-1.5;3,-1.5 4,-1.5 4,0;2,1.2 3,1.2 3,1.8 2,1.8 2,1.2;2,-1.8 3,-1.8 3,-1.2 2,-1.2 2,-1.8" punti="0,0,pieno,A;5,0,pieno,B;1,0,pieno;4,0,pieno" vettori="1.4,2.2,2.2,2.2;1.4,-2.2,2.2,-2.2" etichette="2.25,0.75,R₁;2.25,-0.85,R₂;1.5,2.65,I₁;1.5,-2.7,I₂" xmin=-0.5 xmax=5.5 ymin=-3.1 ymax=3.1 titolo="Deux résistances en parallèle. Les deux branches sont reliées aux mêmes bornes $A$ et $B$. La tension est donc la même à leurs bornes"}
:::

:::osservazione{titolo="Reconnaître le type de montage"}
Le type de connexion dépend des points auxquels les composantes sont connectés. La taille et la forme du dessin peuvent changer pendant que le circuit reste le même. La tension entre deux points sur le même tronçon de fil idéal est zéro, donc ces points ont le même potentiel. Par exemple, les deux branches de la combinaison parallèle montrée ont leurs extrémités connectées à $A$ et $B$. Chaque branche a la tension entre $A$ et $B$ à travers elle, quelle que soit la longueur des fils idéaux dans le diagramme.
:::

## Puissance et énergie électriques

::::teorema{#potenza-elettrica titolo="Puissance absorbée"}
**Puissance électrique** $P_e$ est l’énergie reçue par unité de temps. Pour la tension constante et le courant, en utilisant la convention de signalisation déjà introduite pour la charge,
$$
P_e=VI.
$$
La puissance est mesurée en watts, avec le symbole $\mathrm{W}$. Pour une résistance ohmique, nous pouvons aussi écrire $P_e=RI^2$ ou $P_e=\dfrac{V^2}{R}$. Dans la résistance, l’énergie électrique est convertie en énergie interne. Ce processus s’appelle **Chauffage à la joule**.

Une charge fournie avec $12\,\mathrm{V}$ et transportant $0.50\,\mathrm{A}$ absorbe $6\,\mathrm{W}$. Il reçoit donc $6\,\mathrm{J}$ toutes les secondes.

:::dimostrazione
Pendant un intervalle de temps $\Delta t$, une charge $q=I\Delta t$ passe par la charge. L’énergie transférée est $W=qV=VI\Delta t$. La division par $\Delta t$ donne $P_e=VI$.
:::
::::

:::definizione{#energia-elettrica titolo="Énergie et kilowatt-heure"}
A puissance constante, l’énergie reçue pendant un intervalle de temps est
$$
E=P_e\Delta t.
$$
Si la puissance est en watts et le temps en secondes, l’énergie est en joules. Pour la charge $6\,\mathrm{W}$, en $10\,\mathrm{s}$, nous avons $E=60\,\mathrm{J}$.

Le **kilowatt-heure**, avec le symbole $\mathrm{kWh}$, est l’énergie correspondant à une puissance d’un kilowatt maintenue pendant une heure. Comme $1\,\mathrm{kW}=1000\,\mathrm{W}$ et $1\,\mathrm{h}=3600\,\mathrm{s}$,
$$
1\,\mathrm{kWh}=3\,600\,000\,\mathrm{J}.
$$
Par exemple, un appareil $24\,\mathrm{W}$ qui fonctionne pour $2\,\mathrm{h}$ absorbe $48\,\mathrm{Wh}=0.048\,\mathrm{kWh}$. Le watt mesure la puissance. La puissance de l’heure et le kilowatt-heure mesurent l’énergie parce qu’ils représentent également le temps d’exploitation.
:::
