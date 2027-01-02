---
titolo: "Circuits électriques et lois de Kirchhoff"
sommario: "Lire un schéma électrique, choisir les sens de référence des courants et des tensions et étudier le comportement d’un circuit RC après la commutation d’un interrupteur."
---

## Nœuds, branches et composants idéaux

:::definizione{#nodi-rami titolo="Lire un schéma électrique"}
Un **nœud** est un ensemble de points reliés par des fils idéaux sans composant intermédiaire. La chute de tension le long d’un fil idéal étant nulle, tous les points d’un même nœud sont au même potentiel. Une **branche** relie deux nœuds et peut comporter plusieurs composants. Une **maille** est un chemin fermé qui emprunte les branches du circuit.

Pour repérer deux résistances en parallèle, suivre les fils reliés à leurs deux extrémités. Si chaque borne de la première résistance est reliée au même nœud que la borne correspondante de la seconde, la tension est la même aux bornes des deux résistances. Pour repérer les résistances en série, examiner la connexion qui les relie. Si seules ces deux résistances se rejoignent en ce point, tout le courant qui sort de la première entre dans la seconde.
:::

:::osservazione
Une source idéale maintient une différence de potentiel $\mathcal E$ sur ses terminaux, appelée sa **force électromotrice**. Il est mesuré en volts et représente l’énergie fournie par unité de charge. La plaque plus longue du symbole de la batterie marque son terminal positif. Lorsque la batterie alimente un circuit résistif, le courant conventionnel circule de son terminal positif à son terminal négatif à travers le circuit externe.

Pour une branche où la direction est incertaine, choisissez une flèche de référence avant d’écrire les équations. Une valeur telle que $I=-0.40\,\mathrm A$ représente un courant de norme $0.40\,\mathrm A$ qui se trouve en face de cette flèche.
:::

:::attenzione
Deux résistances avec un point commun ne sont pas en série lorsqu’une troisième branche est connectée à ce point. Si $3\,\mathrm A$ coule dans la première résistance et que $2\,\mathrm A$ quitte la troisième branche, la seconde porte $3\,\mathrm A-2\,\mathrm A=1\,\mathrm A$. Les deux courants sont différents, de sorte que la règle de série ne s’applique pas.
:::

## Résistances en série

:::richiamo{titolo="Loi d’Ohm"}
Si une résistance de valeur $R$ est parcourue par un courant d’intensité $I$, la tension à ses bornes vaut $\Delta V=IR$. Voir le chapitre sur le courant électrique et les lois d’Ohm.
:::

::::teorema{#serie titolo="Le courant est commun et les tensions s’ajoutent"}
Les résistances en série portent le même courant car aucun courant ne laisse les connexions intermédiaires à travers d’autres branches. La **résistance équivalente** est la résistance d’une résistance unique qui tirerait le même courant que la combinaison de la série entière à la même tension.
$$
R_{\mathrm{eq}}=R_1+R_2+\cdots.
$$

:::dimostrazione
Pour deux résistances, la tension à travers la combinaison de série est la somme des deux gouttes. Puisque le courant est commun, la loi d’Ohm donne
$$
\begin{aligned}
\Delta V &= \Delta V_1+\Delta V_2 \\[6pt]
&= IR_1+IR_2 \\[6pt]
&= I(R_1+R_2).
\end{aligned}
$$
Pour une seule résistance, la même relation est $\Delta V=IR_{\mathrm{eq}}$. Le coefficient de $I$ est donc $R_1+R_2$.
:::
::::

:::esempio{titolo="Chutes de tension dans un montage en série"}
Dans le diagramme, la batterie maintient $12\,\mathrm V$ dans la combinaison de série. Comme $R_{\mathrm{eq}}=4\,\Omega+8\,\Omega=12\,\Omega$, les deux résistances portent
$$
I=\frac{12\,\mathrm V}{12\,\Omega}=1\,\mathrm A.
$$
La chute de la première résistance est $1\,\mathrm A\cdot4\,\Omega=4\,\mathrm V$. Au-delà de la seconde, c’est $1\,\mathrm A\cdot8\,\Omega=8\,\mathrm V$. À partir du terminal négatif à $0\,\mathrm V$, le potentiel augmente à $12\,\mathrm V$ à travers la batterie, tombe à $8\,\mathrm V$ entre les résistances, et retourne à $0\,\mathrm V$.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.8,3 4.2,3;5.6,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.72 2.8,2.72 2.8,3.28 1.4,3.28 1.4,2.72;4.2,2.72 5.6,2.72 5.6,3.28 4.2,3.28 4.2,2.72" frecce="0.8,3.85,2.2,3.85,I" etichette="0.9,1.32,12 V;2.1,2.25,4 Ω;4.9,2.25,8 Ω" titolo="Dans la boucle, le courant passe par les deux résistances"}
:::

:::esempio{titolo="Puissance absorbée par chaque résistance"}
Dans la combinaison des séries $4\,\Omega$ et $8\,\Omega$ portant $1\,\mathrm A$, la puissance dissipée par une résistance est $P=I^2R$. Le premier absorbe $(1\,\mathrm A)^2\cdot4\,\Omega=4\,\mathrm W$ et le second $(1\,\mathrm A)^2\cdot8\,\Omega=8\,\mathrm W$. Comme le courant est le même, la puissance est proportionnelle à la résistance. La somme $12\,\mathrm W$ correspond à la puissance fournie par la batterie, $12\,\mathrm V\cdot1\,\mathrm A$.
:::

:::teorema{#partitore titolo="Diviseur de tension"}
Deux résistances de série connectées à travers une tension $\Delta V_{\mathrm{tot}}$ portent $I=\dfrac{\Delta V_{\mathrm{tot}}}{R_1+R_2}$. Substituer en $\Delta V_1=IR_1$ donne
$$
\Delta V_1=\Delta V_{\mathrm{tot}}\frac{R_1}{R_1+R_2}.
$$
La fraction de tension sur $R_1$ est égale à sa fraction de la résistance totale. Pour $R_1=2\,\mathrm{k\Omega}$, $R_2=3\,\mathrm{k\Omega}$ et $\Delta V_{\mathrm{tot}}=10\,\mathrm V$, le résultat est $\Delta V_1=10\,\mathrm V\cdot\dfrac{2}{5}=4\,\mathrm V$.
:::

:::attenzione
Une charge connectée à travers $R_1$ change le diviseur. Si la charge est également $2\,\mathrm{k\Omega}$, la combinaison parallèle a une résistance $1\,\mathrm{k\Omega}$ et la tension sur ce groupe tombe à $10\,\mathrm V\cdot\dfrac{1}{1+3}=2.5\,\mathrm V$. La tension à travers la charge est donc obtenue en utilisant la résistance équivalente de la combinaison parallèle.
:::

## Résistances en parallèle

::::teorema{#parallelo titolo="La tension est la même dans les branches et les intensités s’additionnent"}
Chaque branche d’une combinaison parallèle commence au même noeud et se termine au même noeud. Comme chaque noeud a un seul potentiel, les résistances ont la même tension $\Delta V$ à travers eux. Au nœud où les scissions actuelles, le courant total est la somme des courants de branche.
$$
\frac{1}{R_{\mathrm{eq}}}=\frac{1}{R_1}+\frac{1}{R_2}+\cdots.
$$

:::dimostrazione
Pour deux branches, la loi d’Ohm donne
$$
I_{\mathrm{tot}}=\frac{\Delta V}{R_1}+\frac{\Delta V}{R_2}
=\Delta V\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
La résistance équivalente unique porte le même courant pour un $\Delta V$ donné. Le coefficient de $\Delta V$ est donc $\dfrac{1}{R_{\mathrm{eq}}}$. Pour deux résistances, cela peut aussi être écrit sous la forme de $R_{\mathrm{eq}}=\dfrac{R_1R_2}{R_1+R_2}$.
:::
::::

:::esempio{titolo="Comment le courant se répartit-il ?"}
Dans la combinaison parallèle de $R_1=6\,\Omega$ et $R_2=3\,\Omega$, la batterie maintient $V_A-V_B=12\,\mathrm V$ dans les deux branches. La branche $6\,\Omega$ porte $2\,\mathrm A$, de sorte que la branche avec la moitié de la résistance porte deux fois le courant, $4\,\mathrm A$. La batterie fournit $6\,\mathrm A$ au total, ce qui donne $R_{\mathrm{eq}}=\dfrac{12\,\mathrm V}{6\,\mathrm A}=2\,\Omega$.

::schema{riferimento=0 linee="0,1.48 0,3 6,3 6,2.12;6,0.88 6,0 0,0 0,1.16;3,3 3,2.12;3,0.88 3,0;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.73,0.88 3.27,0.88 3.27,2.12 2.73,2.12 2.73,0.88;5.73,0.88 6.27,0.88 6.27,2.12 5.73,2.12 5.73,0.88" punti="3,3,A,pieno;3,0,B,pieno" frecce="3.92,2.16,3.92,0.83,I_1;6.95,2.16,6.95,0.83,I_2" etichette="0.9,1.32,12 V;2.13,1.51,6 Ω;5.06,1.51,3 Ω" titolo="Les deux résistances se connectent aux mêmes nœuds A et B"}
:::

:::osservazione
La résistance équivalente d’une combinaison parallèle de résistances positives est plus faible que la plus petite résistance de la branche. L’ajout d’une branche augmente le courant total à une tension fixe. Dans un circuit parallèle en série, une résistance équivalente peut être utilisée pour trouver le courant fourni, puis le diagramme original est utilisé à nouveau. Par exemple, si la combinaison parallèle $2\,\Omega$ est en série avec une résistance $4\,\Omega$ sur $18\,\mathrm V$, le courant de la série est $3\,\mathrm A$. La tension sur la combinaison parallèle est de $3\,\mathrm A\cdot2\,\Omega=6\,\mathrm V$, de sorte que les branches $6\,\Omega$ et $3\,\Omega$ transportent respectivement $1\,\mathrm A$ et $2\,\mathrm A$.
:::

::::teorema{#partitore-corrente titolo="Diviseur de courant"}
Deux résistances $R_1$ et $R_2$ en parallèle, transportant au total le courant $I_{\mathrm{tot}}$, transportent les courants
$$
I_1=I_{\mathrm{tot}}\frac{R_2}{R_1+R_2},
\qquad
I_2=I_{\mathrm{tot}}\frac{R_1}{R_1+R_2}.
$$
La branche avec la plus petite résistance porte le courant plus grand. Les formules divisent un courant connu sans calculer d’abord la tension de la combinaison parallèle.

:::dimostrazione
Les deux branches ont la même tension $\Delta V$ et $\Delta V=I_{\mathrm{tot}}R_{\mathrm{eq}}$ avec $R_{\mathrm{eq}}=\dfrac{R_1R_2}{R_1+R_2}$. La loi d’Ohm appliquée à la première branche donne
$$
\begin{aligned}
I_1 &= \frac{\Delta V}{R_1} \\[6pt]
&= \frac{I_{\mathrm{tot}}}{R_1}\cdot\frac{R_1R_2}{R_1+R_2} \\[6pt]
&= I_{\mathrm{tot}}\frac{R_2}{R_1+R_2}.
\end{aligned}
$$
En échangeant $R_1$ et $R_2$, on obtient le courant $I_2$.
:::
::::

:::esempio{titolo="Un courant divisé entre deux branches"}
Un courant de $6\,\mathrm A$ arrive à un nœud et divise entre $R_1=6\,\Omega$ et $R_2=3\,\Omega$. Nous avons $I_1=6\,\mathrm A\cdot\dfrac{3}{9}=2\,\mathrm A$ et $I_2=6\,\mathrm A\cdot\dfrac{6}{9}=4\,\mathrm A$. La tension sur la combinaison parallèle est $6\,\mathrm A\cdot2\,\Omega=12\,\mathrm V$, et $\dfrac{12\,\mathrm V}{6\,\Omega}=2\,\mathrm A$ confirme le premier courant.
:::

:::attenzione
Après le cumul de $\dfrac{1}{R_1}+\dfrac{1}{R_2}$, le résultat doit être inversé pour obtenir la résistance équivalente. Pour $6\,\Omega$ et $3\,\Omega$, nous avons $\dfrac{1}{6}+\dfrac{1}{3}=\dfrac{1}{2}\,\Omega^{-1}$, donc $R_{\mathrm{eq}}=2\,\Omega$. La valeur $0.5$ obtenue sans inversion serait une conductance dans les siemens et non une résistance.
:::

## Lois de Kirchhoff

:::teorema{#kirchhoff titolo="Conservation de la charge et de l’énergie"}
**Loi des nœuds de Kirchhoff** exprime la conservation de la charge. Dans un nœud du modèle de circuit, où la charge ne s’accumule pas, la somme des courants entrants est égale à la somme des courants sortants. Si $2\,\mathrm A$ et $3\,\mathrm A$ entrent et qu’une branche conduit $1\,\mathrm A$, l’autre branche mène $2\,\mathrm A+3\,\mathrm A-1\,\mathrm A=4\,\mathrm A$.

La **loi des mailles de Kirchhoff** indique que la somme algébrique des tensions le long d’une maille est nulle dans un circuit à constantes localisées, en l’absence de variation du flux magnétique à travers cette maille. Quand on parcourt une résistance dans le sens de référence du courant $I$, on compte $-RI$. Dans le sens opposé, on compte $+RI$. Pour une source idéale, on compte $+\mathcal E$ de la borne négative à la borne positive et $-\mathcal E$ dans le sens inverse.
:::

:::esempio{titolo="Deux sources opposées"}
Prendre le passage du négatif au terminal positif de la source $4\,\mathrm V$ comme positif. Pour les sources opposées de $4\,\mathrm V$ et $12\,\mathrm V$ avec une résistance totale de $4\,\Omega$, l’équation de boucle est
$$
4\,\mathrm V-12\,\mathrm V-(4\,\Omega)I=0
\quad\Longrightarrow\quad
I=-2\,\mathrm A.
$$
Le signe indique que le courant circule dans la direction conduite par la source $12\,\mathrm V$. Après le courant réel autour de la boucle, la source plus grande fournit $12\,\mathrm J$ par coulomb. La source plus petite absorbe $4\,\mathrm J$, et la résistance dissipe le $8\,\mathrm J$ restant.
:::

:::esempio{titolo="Trois branches avec deux sources"}
Trois branches relient les nœuds $A$ et $B$. La première contient une batterie idéale $12\,\mathrm V$ en série avec $R_1=6\,\Omega$. La seconde contient une batterie $6\,\mathrm V$ avec $R_2=3\,\Omega$. La troisième contient seulement $R_3=6\,\Omega$. Les deux batteries ont leurs bornes positives du côté $A$.

Soit $V$ la différence $V_A-V_B$ et prenez tous les courants de référence de $A$ à $B$. Appliquer la loi d’Ohm à chaque branche donne
$$
\begin{aligned}
I_1 &= \frac{V-12\,\mathrm V}{6\,\Omega}, \qquad
I_2 = \frac{V-6\,\mathrm V}{3\,\Omega},\\[6pt]
I_3 &= \frac{V}{6\,\Omega}.
\end{aligned}
$$
Parce que toutes les flèches se situent à l’écart de $A$, le solde est de $I_1+I_2+I_3=0$. Multiplier l’équation par $6\,\Omega$ donne $4V-24\,\mathrm V=0$, donc $V=6\,\mathrm V$. La première branche transporte $1\,\mathrm A$ de $B$ à $A$. La seconde a $I_2=0$ car $V$ est égale à la tension de sa batterie. La troisième porte $1\,\mathrm A$ de $A$ à $B$.

::schema{riferimento=0 linee="0,2.63 0,3.1;0,4.15 0,4.7 7,4.7 7,2.9;7,1.8 7,0 0,0 0,2.34;-0.4,2.63 0.4,2.63;-0.24,2.34 0.24,2.34;-0.26,3.1 0.26,3.1 0.26,4.15 -0.26,4.15 -0.26,3.1;3.5,4.7 3.5,4.15;3.5,3.1 3.5,2.63;3.5,2.34 3.5,0;3.1,2.63 3.9,2.63;3.26,2.34 3.74,2.34;3.24,3.1 3.76,3.1 3.76,4.15 3.24,4.15 3.24,3.1;6.74,1.8 7.26,1.8 7.26,2.9 6.74,2.9 6.74,1.8" punti="3.5,4.7,A,pieno;3.5,0,B,pieno" frecce="0.95,1.73,0.95,0.53,I_1;4.45,1.73,4.45,0.53,I_2;7.95,1.73,7.95,0.53,I_3" etichette="0.89,2.47,12 V;0.9,3.63,6 Ω;4.35,2.47,6 V;4.39,3.63,3 Ω;7.88,2.43,6 Ω" titolo="Toutes les flèches de référence vont du nœud A au nœud B"}
:::

:::osservazione
Dans le circuit avec trois branches il y a deux nœuds, $A$ et $B$. La loi des nœuds écrite en $A$ et celle écrite en $B$ fournissent la même information, car tout courant qui sort de $A$ entre en $B$. Dans un circuit avec des nœuds $n$, les équations de nœuds $n-1$ sont donc indépendantes. Les inconnues sont les trois courants de branche, donc une équation de noeud et deux équations de boucle sont nécessaires. Présentant la loi de la tension $V=V_A-V_B$, Ohm écrite pour chaque branche exprime le courant en fonction de $V$, et seule l’équation du noeud à $A$ reste à écrire.
:::

## Une source avec résistance interne

:::teorema{#generatore-reale titolo="Résistance interne et tension aux bornes"}
Une source réelle peut être modélisée comme une force électromotrice idéale $\mathcal E$ en série avec une résistance interne $r$. Quand il alimente une résistance externe $R$, le même courant passe par $R$ et $r$. Il s’ensuit que
$$
I=\frac{\mathcal E}{R+r},
\qquad V_{\mathrm{term}}=\mathcal E-rI=IR.
$$
Avec le circuit ouvert, un voltmètre idéal lit $\mathcal E$ parce que le courant est zéro. Lorsqu’une charge ferme le circuit, la chute interne $rI$ réduit la tension disponible à l’extérieur. Dans ce modèle, un court-circuit externe aurait $R=0$ et courant $\dfrac{\mathcal E}{r}$, donc toute la puissance serait dissipée dans la résistance interne.
:::

:::esempio{titolo="Pile de résistance interne non nulle alimentant une charge"}
Une batterie avec $\mathcal E=12\,\mathrm V$ et $r=1\,\Omega$ est équipée d’une résistance $R=5\,\Omega$. Le courant est $I=\dfrac{12\,\mathrm V}{6\,\Omega}=2\,\mathrm A$. La tension du terminal est $V_{\mathrm{term}}=12\,\mathrm V-(1\,\Omega)(2\,\mathrm A)=10\,\mathrm V$, ce qui équivaut à $IR=(2\,\mathrm A)(5\,\Omega)$. Dans un court-circuit externe, le courant serait $\dfrac{12\,\mathrm V}{1\,\Omega}=12\,\mathrm A$, six fois plus grand.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.8,3 4.2,3;5.6,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.72 2.8,2.72 2.8,3.28 1.4,3.28 1.4,2.72;4.2,2.72 5.6,2.72 5.6,3.28 4.2,3.28 4.2,2.72" frecce="0.8,3.85,2.2,3.85,I" etichette="0.9,1.32,12 V;1.55,2.25,r = 1 Ω;4.35,2.25,R = 5 Ω" titolo="La résistance interne $r$ est en série avec la force électromotrice et avec la charge $R$"}
:::

:::esempio{titolo="Trouver les paramètres à partir de deux mesures"}
La tension du terminal est $11\,\mathrm V$ lorsque la source fournit $1\,\mathrm A$ et $9\,\mathrm V$ lorsqu’elle fournit $3\,\mathrm A$. La tension tombe de $2\,\mathrm V$ pour une augmentation de $2\,\mathrm A$, donc
$$
r=\frac{11\,\mathrm V-9\,\mathrm V}{3\,\mathrm A-1\,\mathrm A}=1\,\Omega.
$$
À $1\,\mathrm A$ la chute interne est de $1\,\mathrm V$, donc la force électromotrice est de $11\,\mathrm V+1\,\mathrm V=12\,\mathrm V$. Sur le graphique, c’est l’intersection de l’axe de tension.

::grafico{f="12-x" xmin=0 xmax=5 ymin=0 ymax=14 nomi="I,V" punti="0,12,pieno;1,11,pieno;3,9,pieno" titolo="Tension terminale en volts et courant en ampères. Les mesures déterminent la tension en circuit ouvert et la résistance interne."}
:::

## Bilan de puissance

:::teorema{#potenze titolo="Puissance fournie et dissipée"}
Pour une source réelle qui alimente une charge résistive, l’équation de boucle est $\mathcal E=I(R+r)$. Le multipliage par $I$ transforme un équilibre d’énergies par charge unitaire en un équilibre d’énergies par unité de temps.
$$
\mathcal E I=I^2R+I^2r.
$$
Si une batterie $12\,\mathrm V$ avec $r=1\,\Omega$ est équipée d’une charge $R=5\,\Omega$, le courant est $2\,\mathrm A$. La batterie fournit $24\,\mathrm W$. De ce fait, $20\,\mathrm W$ est livré à la charge et $4\,\mathrm W$ est dissipé en interne. La fraction utile est $\dfrac{20}{24}\simeq83.3\%$.
:::

::::teorema{#massima-potenza titolo="Puissance maximale fournie à la charge"}
Une source avec force électromotrice $\mathcal E$ et résistance interne $r$ alimente une charge $R>0$. La puissance dissipée dans la charge est
$$
P=\frac{\mathcal E^2R}{(R+r)^2}
$$
et atteint le $P_{\max}=\dfrac{\mathcal E^2}{4r}$ maximum pour $R=r$. Dans ce cas, la puissance fournie est répartie également entre la charge et la résistance interne.

:::dimostrazione
L’intensité $I=\dfrac{\mathcal E}{R+r}$ permet d’en déduire $P=I^2R=\dfrac{\mathcal E^2R}{(R+r)^2}$. L’identité $(R+r)^2-4Rr=(R-r)^2$ est maintenue, et le côté droit est non négatif. Donc $(R+r)^2\ge4Rr$, et depuis $R>0$, nous avons
$$
P=\frac{\mathcal E^2R}{(R+r)^2}\le\frac{\mathcal E^2R}{4Rr}=\frac{\mathcal E^2}{4r}.
$$
L’égalité est valable uniquement si $(R-r)^2=0$, c’est-à-dire pour $R=r$. Dans ce cas, les puissances $I^2R$ et $I^2r$ sont égaux.
:::
::::

:::esempio{titolo="Puissance reçue par la charge lorsque R varie"}
Pour $\mathcal E=12\,\mathrm V$ et $r=1\,\Omega$, la puissance de la charge est $P=\dfrac{144\,R}{(R+1)^2}$ en watts, avec $R$ en ohms. Pour $R=1\,\Omega$, nous obtenons $\dfrac{144}{4}\,\mathrm W=36\,\mathrm W$, c’est-à-dire le $\dfrac{\mathcal E^2}{4r}$ maximum. Pour $R=5\,\Omega$, nous obtenons $\dfrac{720}{36}\,\mathrm W=20\,\mathrm W$, comme dans l’exemple de la batterie $12\,\mathrm V$. Au maximum, l’efficacité $\dfrac{R}{R+r}$ est $50\%$, de sorte que la moitié de la $72\,\mathrm W$ fournie est dissipée en interne.

::grafico{f="144*x/(1+x)^2" xmin=0 xmax=10 ymin=0 ymax=40 nomi="R,P" punti="1,36,pieno;5,20,pieno" titolo="Puissance dans la charge en watts en fonction de $R$ en ohms, avec $\mathcal E=12\,\mathrm V$ et $r=1\,\Omega$"}
:::

:::osservazione
Lorsqu’on recharge une batterie, le courant entre par sa borne positive. Si l’on prend $I$ comme la norme de ce courant, la tension terminale est $\mathcal E+rI$. Dans le bilan de puissance, la partie idéale de la batterie absorbe $\mathcal E I$. La résistance interne dissipe encore $I^2r$, ce qui est positif dans les deux sens.
:::

## Charge d’un condensateur à travers une résistance<span id="charger-un-condensateur-par-une-résistance"></span>

:::richiamo{titolo="Dérivée d’une fonction exponentielle"}
Pour un $a$ constant, la fonction $e^{-at}$ a une dérivée $-a\,e^{-at}$ par rapport à $t$. L’intensité du courant est la dérivée de la charge par rapport au temps, $I=\dfrac{dq}{dt}$.
:::

::::teorema{#carica-rc titolo="Régime transitoire de charge d’un circuit RC"}
Un condensateur de capacité $C$ initialement non chargé est connecté en série avec une résistance $R$ et une source idéale $\mathcal E$. La tension $V_C$ sur ses plaques est égale à $\dfrac{q}{C}$, où $q$ est la charge sur la plaque reliée au côté positif du circuit. L’équation de boucle est $\mathcal E=RI+V_C$. Juste après la fermeture du circuit, $V_C=0$ et la tension de la source complète sont sur la résistance. Avec l’augmentation de $q$, $V_C$ augmente et la tension disponible sur la résistance tombe.

Dans le modèle idéal, avec $t$ mesuré à partir de l’instant où le circuit se ferme,
$$
\begin{aligned}
\tau &= RC,\\[6pt]
V_C(t) &= \mathcal E(1-e^{-\frac{t}{\tau}}),\\[6pt]
q(t) &= CV_C(t),\\[6pt]
I(t) &= \frac{\mathcal E}{R}e^{-\frac{t}{\tau}}.
\end{aligned}
$$
La **constante du temps** $\tau$ est mesuré en secondes parce que $\Omega\cdot\mathrm F=\mathrm s$. Le rapport $\dfrac{t}{\tau}$ est sans dimension.

:::dimostrazione
Nous vérifions par substitution que la fonction donnée satisfait à l’équation de boucle et à la condition initiale. Comme $q=CV_C$, le courant est $I=\dfrac{dq}{dt}=C\dfrac{dV_C}{dt}$, donc l’équation $\mathcal E=RI+V_C$ devient
$$
\mathcal E=RC\frac{dV_C}{dt}+V_C=\tau\frac{dV_C}{dt}+V_C.
$$
Pour $V_C(t)=\mathcal E(1-e^{-\frac{t}{\tau}})$, la dérivée est $\dfrac{dV_C}{dt}=\dfrac{\mathcal E}{\tau}e^{-\frac{t}{\tau}}$, et nous obtenons
$$
\begin{aligned}
\tau\frac{dV_C}{dt}+V_C &= \mathcal E e^{-\frac{t}{\tau}}+\mathcal E-\mathcal E e^{-\frac{t}{\tau}} \\[6pt]
&= \mathcal E.
\end{aligned}
$$
L’équation de boucle est donc satisfaite à chaque instant. Pour $t=0$, nous avons $V_C(0)=\mathcal E(1-1)=0$, comme l’exige le condensateur non chargé. Le courant est le suivant de $I=C\dfrac{dV_C}{dt}=\dfrac{C\mathcal E}{\tau}e^{-\frac{t}{\tau}}=\dfrac{\mathcal E}{R}e^{-\frac{t}{\tau}}$.
:::
::::

:::esempio{titolo="Tension de charge et courant après une constante de temps"}
Avec $R=10\,\mathrm{k\Omega}$, $C=100\,\mathrm{\mu F}$ et $\mathcal E=12\,\mathrm V$, le produit en unités SI donne $\tau=(10^4\,\Omega)(10^{-4}\,\mathrm F)=1\,\mathrm s$. À $t=\tau$, la tension du condensateur est $12\,\mathrm V(1-e^{-1})\simeq7.59\,\mathrm V$. Cela laisse $12\,\mathrm V-7.59\,\mathrm V=4.41\,\mathrm V$ à travers la résistance, donc $I\simeq0.441\,\mathrm{mA}$. Le condensateur a atteint environ $63.2\%$ de sa tension finale, et le courant est tombé à $36.8\%$ de sa valeur initiale.

::schema{riferimento=0 linee="0,1.48 0,3 2.2,3;4.2,3 7,3 7,1.64;7,1.34 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.2,2.72 4.2,2.72 4.2,3.28 2.2,3.28 2.2,2.72;6.55,1.64 7.45,1.64;6.55,1.34 7.45,1.34" frecce="3.8,3.9,5.6,3.9,I" etichette="1.0,1.32,12 V;2.9,2.2,10 kΩ;5.65,1.48,100 µF" titolo="Le condensateur est en série avec la résistance et la batterie"}

::grafico{f="1-exp(-x);exp(-x)" xmin=0 xmax=5 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{\mathcal E};\dfrac{I}{I_0}" punti="1,0.63212,pieno;1,0.36788,pieno" titolo="La tension du condensateur normalisé augmente alors que le courant normalisé tombe"}
:::

:::osservazione
À $t=0$, le courant est $\dfrac{\mathcal E}{R}$ et la tension du condensateur augmente à la vitesse $\dfrac{dV_C}{dt}=\dfrac{I}{C}=\dfrac{\mathcal E}{RC}=\dfrac{\mathcal E}{\tau}$. Si la croissance se poursuivait à cette vitesse, la tension atteindrait $\mathcal E$ après le temps $\tau$. Pour cette raison, $\tau$ est l’instant où la tangente à l’origine rencontre la valeur finale. À $t=\tau$ la tension a atteint $63.2\%$ de $\mathcal E$, et à $t=5\tau$ elle a atteint $99.3\%$, puisque $1-e^{-5}\simeq0.993$.

::grafico{f="1-exp(-x);x" xmin=0 xmax=4 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{\mathcal E};\text{tangente}" punti="1,1,vuoto" titolo="La tangente à l’origine atteint $\mathcal E$ à $t=\tau$"}
:::

## Décharge et continuité de la tension

:::teorema{#scarica-rc titolo="Régime transitoire de décharge d’un circuit RC"}
Un condensateur à une tension initiale $V_0>0$ est déconnecté de sa batterie et connecté à travers une résistance $R$. Le courant passant par la résistance s’écoule de la plaque initialement positive à la plaque négative. Comme la source a été retirée, la tension de la résistance est de norme $V_C$.
$$
V_C(t)=V_0e^{-\frac{t}{\tau}},
\qquad q(t)=CV_C(t),
\qquad I_{\mathrm{mod}}(t)=\frac{V_C(t)}{R}.
$$
Après $\tau$, $36.8\%$ de la tension initiale reste. Pour trouver la demi-vie, définissez $e^{-\frac{t}{\tau}}=\dfrac{1}{2}$. Prendre le logarithme donne $t=\tau\ln 2$.
:::

:::esempio{titolo="Tension et énergie résiduelle"}
L’énergie stockée est $U(t)=\dfrac{1}{2}CV_C(t)^2$. La loi de décharge prévoit
$$
\frac{U(t)}{U(0)}=e^{-\frac{2t}{\tau}}.
$$
Au moment où la tension a diminué de moitié, un quart de l’énergie reste. Les trois autres quarts ont été dissipés par la résistance dans le modèle idéal.

::grafico{f="exp(-x);exp(-2*x)" xmin=0 xmax=3 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{V_0};\dfrac{U}{U_0}" punti="0.693147,0.5,pieno;0.693147,0.25,pieno" titolo="Pendant la décharge, l’énergie restante tombe plus rapidement que la tension"}
:::

:::esempio{titolo="Durée nécessaire pour ramener la tension à 1 % de sa valeur initiale"}
Avec $R=10\,\mathrm{k\Omega}$ et $C=100\,\mathrm{\mu F}$, nous avons $\tau=1\,\mathrm s$. La tension tombe à $1\%$ de sa valeur initiale lorsque $e^{-\frac{t}{\tau}}=\dfrac{1}{100}$, c’est-à-dire pour $t=\tau\ln100\simeq4.61\,\mathrm s$. Pour $t=5\tau$, la tension est $e^{-5}\simeq0.67\%$ de $V_0$, donc un condensateur $12\,\mathrm V$ a toujours environ $0.08\,\mathrm V$.
:::

:::attenzione
Après une constante de temps, le condensateur n’est pas déchargé. Avec $V_0=12\,\mathrm V$ et $\tau=1\,\mathrm s$, à $t=\tau$, la tension est $12\,\mathrm V\cdot e^{-1}\simeq4.41\,\mathrm V$. L’exponentiel disparaît seulement pour $t\to\infty$, donc en tout temps fini il reste toujours une charge.
:::

:::osservazione
Lorsqu’un commutateur change de position, le point de départ est la tension du condensateur juste avant le changement. Un changement instantané de $V_C$ nécessiterait un changement instantané de la charge $q=CV_C$, ce qui est impossible avec un courant fini. Le courant peut changer immédiatement parce qu’il est déterminé par la connexion de résistance après commutation.
:::
