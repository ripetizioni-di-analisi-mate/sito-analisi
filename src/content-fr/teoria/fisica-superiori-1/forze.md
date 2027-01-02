---
titolo: "Forces, poids, élasticité et frottement"
sommario: "Distinguer le poids de la masse et appliquer la loi de Hooke. Étudier les réactions de contact ainsi que les frottements statique et cinétique."
---

## Interactions et leur représentation

:::definizione{#forza titolo="La force, une grandeur vectorielle"}
Une **force** est une poussée ou une traction qu’un corps exerce sur un autre. Une main poussant une porte exerce une force sur la porte. La Terre attire vers le bas une pierre que l’on lâche. Elle exerce donc une force sur la pierre. Toute force résulte d’une **interaction**, c’est-à-dire d’une action réciproque entre deux corps.

- La force qu’exerce la main sur la porte est une **force de contact**, car elle n’existe que lorsque la main touche la porte.
- La force exercée par la Terre sur la pierre est une **force à distance**, car la Terre attire la pierre sans la toucher. Cette force s’exerce même dans le vide, en l’absence d’air. De même, un aimant attire un trombone sans le toucher.

Une force est une **grandeur vectorielle**, c’est-à-dire une grandeur caractérisée par trois éléments. On la représente donc par une flèche.

- La **norme** est la valeur de la force, exprimée par un nombre suivi de son unité. Sur un dessin à l’échelle, elle correspond à la longueur de la flèche. Si $1\,\mathrm{cm}$ sur le dessin représente $4\,\mathrm N$, on représente une force de $12\,\mathrm N$ par une flèche de longueur $3\,\mathrm{cm}$.
- La **direction** est celle de la droite qui porte la flèche. Elle peut, par exemple, être horizontale ou verticale. Cette ligne s’appelle la ligne d’action.
- Le **sens** est représenté par la pointe de flèche. Sur une droite horizontale, il y a deux sens, à droite et à gauche.

Pour chaque force, le corps qui la reçoit est également indiqué. Un dessin d’un seul corps avec les flèches des forces qu’il reçoit est appelé un **diagramme de force**. La force de la main sur la porte appartient au diagramme de la porte. La force de la porte sur la main appartient au diagramme de la main. Dans le chapitre sur l’équilibre du corps rigide, on utilisera la position de la ligne d’action par rapport au pivot. Le pivot est le point sur lequel le corps tourne, comme la charnière d’une porte.

Le **newton**, avec le symbole $\mathrm N$, est l’unité de force dans le Système international (SI), l’ensemble d’unités utilisées dans les sciences, à laquelle appartiennent également le mètre et le kilogramme.

Le **dynamomètre** est l’instrument qui mesure les forces. Il contient un ressort, et chaque extension du ressort correspond à une valeur en newtons marquée sur l’échelle. La correspondance se situe dans la plage de mesure de l’instrument, c’est-à-dire entre zéro et la dernière valeur de l’échelle.

Quand toutes les forces sont sur la même droite, un sens positif est choisi sur cette droite. La droite avec le sens choisi est appelée axe et est indiquée par une lettre, par exemple $x$. La **composante** d’une force le long de l’axe est sa norme avec le signe $+$ si la force pointe dans le sens positif, et avec le signe $-$ si elle pointe dans le sens opposé. La **résultante** est la force unique équivalente à toutes les forces agissant sur le corps. Sa composante est la somme des composantes des forces individuelles et est écrite $R_x$.
:::

:::esempio{titolo="Deux tractions sur un même anneau"}
Deux cordons horizontaux tirent une bague. La première tire à droite avec $8\,\mathrm N$ et la seconde à gauche avec $5\,\mathrm N$. Prendre $x$ positif à droite. La première force pointe dans le sens positif et a la composante $+8\,\mathrm N$. Le deuxième point au sens opposé et a la composante $-5\,\mathrm N$. La composante du résultat est leur somme.
$$
R_x=8\,\mathrm N-5\,\mathrm N=3\,\mathrm N.
$$
Le signe positif montre que le résultat indique à droite. La somme des grandeurs, $8\,\mathrm N+5\,\mathrm N=13\,\mathrm N$, est le résultat de deux tractions dans le même sens. Dans un dessin à l’échelle, la flèche droite a une longueur $8$ et la flèche gauche a une longueur $5$ dans les mêmes unités de dessin.
:::

::grafico{assi=0 uguale=1 vettori="0,0,8,0,8 N;0,0,-5,0,5 N" punti="0,0,pieno,O" xmin=-7 xmax=10 ymin=-1.5 ymax=1.5 titolo="Tirs opposés appliqués au cycle O, avec des longueurs proportionnelles à leur norme"}

:::esempio{titolo="Deux forces perpendiculaires"}
Un luge reçoit une force horizontale avec la composante $F_x=6\,\mathrm N$ et une force verticale avec la composante $F_y=-8\,\mathrm N$. Les deux flèches sont perpendiculaires, c’est-à-dire qu’elles forment un angle droit. Ce sont les deux côtés plus courts d’un triangle à angle droit et le résultat est son hypoténuse. Par le théorème de Pythagore, la norme du résultat est
$$
R=\sqrt{(6\,\mathrm N)^2+(-8\,\mathrm N)^2}=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
:::

:::esempio{titolo="Deux chariots et la limite du système"}
Deux chariots $A$ et $B$ sont connectés par une corde de caractères. La corde a une masse négligeable, c’est-à-dire une masse si petite que son poids n’est pas compté. Une force de remorquage de $14\,\mathrm N$ tire $A$ à droite. Le plancher exerce des forces de résistance de $2\,\mathrm N$ sur $A$ et $3\,\mathrm N$ sur $B$, à gauche. La corde tire $A$ à gauche et $B$ à droite avec une force de la même norme $T$, qui est appelée la tension. Le sens du remorquage est considéré comme positif. Le chariot $A$ reçoit $+14\,\mathrm N$ de la remorque, $-2\,\mathrm N$ du plancher et $-T$ de la corde, tandis que le chariot $B$ reçoit $+T$ de la corde et $-3\,\mathrm N$ du plancher. Les diagrammes de force des deux chariots donnent donc

$$
R_{A,x}=(14-2)\,\mathrm N-T,\qquad
R_{B,x}=T-3\,\mathrm N.
$$

Le **système** est l’ensemble des organismes choisis pour l’étude. Si le système comprend les deux chariots, les forces de la corde sont **forces internes**, car elles sont échangées entre les parties du système. La remorque et les forces résistives du plancher sont **forces extérieures**, parce qu’elles proviennent de corps qui ne font pas partie du système. Lorsque les deux résultats sont ajoutés, les termes $-T$ et $+T$ s’annulent et le résultat des forces externes reste, $(14-2-3)\,\mathrm N=9\,\mathrm N$ à droite. Le résultat sur une seule voiturette nécessite la valeur de la tension. Si un capteur lit $T=6\,\mathrm N$, les résultats sont $R_{A,x}=12\,\mathrm N-6\,\mathrm N=6\,\mathrm N$ et $R_{B,x}=6\,\mathrm N-3\,\mathrm N=3\,\mathrm N$. Les deux flèches de tension agissent sur des corps différents, de sorte qu’elles ne sont résumées que lorsque la limite du système contient les deux corps.
:::

## Poids et masse

:::definizione{#peso titolo="Le champ gravitationnel local"}
La **masse** $m$ est la quantité de matière dans un corps. Il est mesuré en kilogrammes, avec le symbole $\mathrm{kg}$, et reste le même à n’importe quel endroit. Le **poids** est la force gravitationnelle avec laquelle la planète tire le corps à l’endroit où il est. Le poids est mesuré en newtons. Sa direction est verticale et son sens est vers le bas.

Le **champ gravitationnel** $g$ d’un emplacement est le poids d’un kilogramme à cet emplacement. Il est mesuré en $\mathrm{N/kg}$, lire « newtons par kilogramme ». Près de la surface de la Terre, il est d’environ $9.81\,\mathrm{N/kg}$. La valeur est *locaux*, c’est-à-dire qu’elle se réfère à un emplacement. Dans une région petite par rapport à la planète, $g$ est environ *uniforme*, c’est-à-dire qu’elle a la même valeur à chaque point.

Si un kilogramme pèse $g$ newtons, $m$ kilogrammes pèsent $m$ fois plus. La norme du poids est donc le produit de la masse et du champ.
$$
P=mg.
$$
Pour un corps de masse $2\,\mathrm{kg}$, utilisant $g=10\,\mathrm{N/kg}$, le résultat est $P=2\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=20\,\mathrm N$. Comme $\mathrm{kg}\cdot\mathrm{N/kg}=\mathrm N$, le produit est une force. La même formule donne la masse, $m=\dfrac{P}{g}$, et le champ, $g=\dfrac{P}{m}$. Un corps qui pèse $60\,\mathrm N$ où $g=10\,\mathrm{N/kg}$ a une masse $\dfrac{60\,\mathrm N}{10\,\mathrm{N/kg}}=6\,\mathrm{kg}$.

La valeur $10\,\mathrm{N/kg}$ est une approximation de $9.81\,\mathrm{N/kg}$ utilisée dans de nombreux exercices. Les calculs utilisent la valeur indiquée dans le texte ou mesurée.
:::

:::esempio{titolo="La même masse à deux endroits"}
Un échantillon, c’est-à-dire un objet utilisé pour une mesure, a une masse de $3\,\mathrm{kg}$. Sur Terre, avec $g=10\,\mathrm{N/kg}$, il pèse $3\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=30\,\mathrm N$. Où $g=4\,\mathrm{N/kg}$ il pèse $3\,\mathrm{kg}\cdot4\,\mathrm{N/kg}=12\,\mathrm N$. La masse est la même aux deux endroits, de sorte que le rapport des poids est égal au rapport des valeurs de champ.
$$
\frac{12\,\mathrm N}{30\,\mathrm N}=\frac{2}{5},\qquad
\frac{4\,\mathrm{N/kg}}{10\,\mathrm{N/kg}}=\frac{2}{5}.
$$
Un bilan à deux pans compare les poids de deux corps au même endroit. Dans le rapport des deux poids, le champ $g$ apparaît à la fois dans le numérateur et le dénominateur et annule, de sorte que l’équilibre compare les masses et donne le même résultat à chaque emplacement. Un dynamomètre gradué en newtons indique la force qui étire son ressort.
:::

::grafico{f="10*x;4*x" nomi="m (kg),P (N)" punti="3,30,pieno,A;3,12,pieno,B" xmin=0 xmax=5 ymin=0 ymax=55 titolo="Poids par rapport à la masse à deux endroits. À 3 kg, les valeurs sont de 30 N à A et de 12 N à B."}

:::esempio{titolo="Estimer le champ de pesanteur en présence d’une erreur de zéro"}
Dans cet exemple, le dynamomètre à vide indique une valeur $b$ différente de zéro. Ce décalage du zéro s’ajoute à chaque mesure. La valeur $P_\mathrm{lett}$ est donc la somme du poids $gm$ et du décalage.
$$
P_\mathrm{lett}=gm+b.
$$
Lorsque des masses de $0.50\,\mathrm{kg}$ et de $1.50\,\mathrm{kg}$ sont suspendues une à la fois, les valeurs sont respectivement $7\,\mathrm N$ et $17\,\mathrm N$. Le décalage est le même dans les deux essais, de sorte que l’augmentation de la lecture est le poids de la masse ajoutée seule. Le champ est obtenu en divisant le changement de lecture par la masse ajoutée.

$$
g=\frac{17-7}{1.50-0.50}\,\mathrm{N/kg}=\frac{10}{1.00}\,\mathrm{N/kg}=10\,\mathrm{N/kg}.
$$

Dans la première épreuve, le poids est $0.50\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=5\,\mathrm N$. Le décalage est la différence entre la lecture et le poids, donc $b=7\,\mathrm N-5\,\mathrm N=2\,\mathrm N$.

Dans le graphique, la lecture est une droite. La **pente** d’une droite est l’augmentation de la quantité sur l’axe vertical pour chaque unité supplémentaire sur l’axe horizontal. Ici, la pente est $10\,\mathrm{N/kg}$ et mesure le champ. La valeur **Intercepter** est la valeur lue à $m=0$. Ici, il est $2\,\mathrm N$ et mesure l’instrument offset. La première lecture seule par la masse donne $\dfrac{7\,\mathrm N}{0.50\,\mathrm{kg}}=14\,\mathrm{N/kg}$, une valeur qui contient à la fois le champ et le décalage.

::grafico{f="10*x+2;10*x" nomi="m (kg),P (N)" punti="0,2,pieno;0.5,7,pieno,A;1.5,17,pieno,B" legenda="\text{lecture};\text{poids}" xmin=0 xmax=2 ymin=0 ymax=24 titolo="Le décalage de 2 N déplace la droite vers le haut et laisse sa pente inchangée."}
:::

## Ressorts et loi de Hooke

::::teorema{#hooke titolo="Force proportionnelle à la déformation"}
**Loi de Hooke** donne la force qu’un ressort tiré ou comprimé exerce sur tout ce qui le déforme. Trois quantités sont nécessaires.

- La **longueur déchargée** $L_0$ est la longueur du ressort lorsqu’aucune force ne le tire ou ne le compresse. Il est aussi appelé la longueur naturelle ou la longueur au repos.
- $L$ est la longueur du ressort sous charge, c’est-à-dire pendant qu’une force le déforme.
- Le **déformation** est la différence $x=L-L_0$. Il est positif si le ressort est prolongé et négatif s’il est comprimé.

Le ressort considéré n’a pas de précharge, c’est-à-dire qu’il n’exerce aucune force à sa longueur déchargée.

Une extrémité du ressort est fixée et l’autre est libre de se déplacer. L’axe est orienté dans le sens où l’extrémité mobile se déplace lorsque le ressort s’étend. Le **plage élastique linéaire** est l’intervalle de déformations dans lequel la force est directement proportionnelle à la déformation, c’est-à-dire qu’elle double lorsque la déformation double. Dans cette gamme, la force élastique sur l’extrémité mobile a la composante $F_{e,x}$ et la norme $F_e$ donnés par
$$
F_{e,x}=-kx,\qquad F_e=k\lvert x\rvert,
$$
avec $k>0$ dans $\mathrm{N/m}$. L’inscription $e$ représente l’élasticité. Le symbole $\lvert x\rvert$ est la valeur absolue de $x$, c’est-à-dire le nombre $x$ sans son signe. La constante $k$ est appelée **constante du ressort** ou **raideur** et donne le nombre de newtons nécessaires pour déformer le ressort d’un mètre.

Le signe moins montre que la force a le sens opposé à la déformation. Lorsque $x>0$, le ressort tire vers sa longueur naturelle. Quand $x<0$, il pousse vers sa longueur naturelle. C’est pourquoi la force élastique est aussi appelée force de restauration.

La norme donne la déformation, $\lvert x\rvert=\dfrac{F_e}{k}$, et la constante, $k=\dfrac{F_e}{\lvert x\rvert}$. Un ressort avec $k=200\,\mathrm{N/m}$ tiré avec $10\,\mathrm N$ s’étend de $\dfrac{10\,\mathrm N}{200\,\mathrm{N/m}}=0.05\,\mathrm m$.

La relation est un modèle empirique, c’est-à-dire une loi obtenue à partir de mesures. Sa portée de validité est établie pour le ressort à l’étude. Au-delà de la **limite élastique**, le ressort, une fois libéré, reste plus longtemps qu’avant et la loi ne le décrit plus. Un ressort idéal est un ressort de masse négligeable qui suit exactement la loi.

:::dimostrazione
Les mesures effectuées dans la plage linéaire montrent que l’intensité de la force est directement proportionnelle à la norme de la déformation. Le rapport des deux normes est donc une constante positive $k$ et $F_e=k\lvert x\rvert$.

Le résultat positif $x$ a été choisi pour l’extension. Si $x>0$, le ressort tire l’extrémité vers l’arrière, de sorte que les points de force dans le sens négatif et son composant est $-k\lvert x\rvert=-kx$. Si $x<0$, le ressort pousse l’extrémité vers l’avant, de sorte que les points de force dans le sens positif et son composant est $+k\lvert x\rvert$. Comme $\lvert x\rvert=-x$ quand $x<0$, la composante est $-kx$ dans ce cas aussi.
:::
::::

:::esempio{titolo="Allongement, compression et échelle"}
Considérer un ressort avec $L_0=12\,\mathrm{cm}$ et $k=100\,\mathrm{N/m}$. La constante est donnée en newtons par mètre, de sorte que la déformation est exprimée en mètres avant de se multiplier par $k$, sachant que $1\,\mathrm{cm}=0.01\,\mathrm m$.

À $15\,\mathrm{cm}$, le ressort est étendu et il a une déformation $x=15\,\mathrm{cm}-12\,\mathrm{cm}=3\,\mathrm{cm}=0.03\,\mathrm m$. La composante de la force est
$$
F_{e,x}=-100\,\mathrm{N/m}\cdot0.03\,\mathrm m=-3\,\mathrm N.
$$
Le ressort tire dans le sens négatif.

À $10\,\mathrm{cm}$, il est comprimé et sa déformation est $x=10\,\mathrm{cm}-12\,\mathrm{cm}=-2\,\mathrm{cm}=-0.02\,\mathrm m$. La composante de la force est
$$
F_{e,x}=-100\,\mathrm{N/m}\cdot(-0.02\,\mathrm m)=+2\,\mathrm N.
$$
Le ressort pousse dans le sens positif.

Dans le graphique, la déformation est en centimètres. Une constante de $100\,\mathrm{N/m}$ est équivalente à $1\,\mathrm N$ pour chaque centimètre, car un mètre contient $100$ centimètres.
:::

::grafico{f="-x" nomi="x (cm),Fₑ (N)" punti="-2,2,pieno,C;3,-3,pieno,A" xmin=-4 xmax=5 ymin=-5 ymax=5 titolo="Composant de force élastique pour k égal à 100 N/m. C montre la compression et A montre l’extension"}

:::osservazione{titolo="Deux ressorts tendus sur les côtés opposés d’un anneau"}
Un anneau est tiré à gauche par un ressort de rigidité $k_\mathrm s$ et à droite par un ressort de rigidité $k_\mathrm d$. Les sous-titres $\mathrm s$ et $\mathrm d$ sont pour gauche et pour droite (*séristra* et *destra* en italien). Les deux ressorts sont étendus. À la position d’équilibre, l’anneau est au repos et les deux tensions ont la même norme $T_0$.

L’anneau est déplacé par $u$ à droite. Le ressort gauche s’étend d’un $u$ supplémentaire, de sorte que sa tension augmente de $k_\mathrm s u$. Le ressort droit raccourcit par $u$, donc sa tension diminue par $k_\mathrm d u$.

Pour $T_0=6\,\mathrm N$, $k_\mathrm s=100\,\mathrm{N/m}$, $k_\mathrm d=300\,\mathrm{N/m}$ et $u=0.01\,\mathrm m$, les grandeurs des deux tensions sont
$$
T_\mathrm s=6\,\mathrm N+100\,\mathrm{N/m}\cdot0.01\,\mathrm m=7\,\mathrm N,\qquad
T_\mathrm d=6\,\mathrm N-300\,\mathrm{N/m}\cdot0.01\,\mathrm m=3\,\mathrm N.
$$
Avec le sens positif à droite, la composante de la force totale est $3\,\mathrm N-7\,\mathrm N=-4\,\mathrm N$. Le résultat $4\,\mathrm N$ pointe à gauche, c’est-à-dire vers la position de départ.

En lettres, si les deux ressorts restent tendus et dans leurs plages linéaires, le même calcul donne

$$
F_x=(T_0-k_\mathrm d u)-(T_0+k_\mathrm s u)
=-(k_\mathrm s+k_\mathrm d)u.
$$

Les deux rigidités ajoutent, comme pour deux ressorts côte à côte entre les mêmes supports (syndromes en parallèle), qui s’étendent de la même quantité $x$ et tirent dans le même sens.

::grafico{curve="t,6+t,0,2;t,6-3*t,0,2" nomi="u (cm),T (N)" punti="0,6,pieno;1,7,pieno,A;1,3,pieno,B" legenda="T_\mathrm s;T_\mathrm d" xmin=0 xmax=2.35 ymin=0 ymax=9 titolo="Le déplacement de l’anneau augmente la traction vers la gauche et diminue la traction vers la droite. A et B donnent les normes après 1 cm."}
:::

## Comparaison et étalonnage de ressorts

:::osservazione{#taratura titolo="Pente de la courbe de la force en fonction de l’allongement"}
**Étalonnage** un ressort signifie obtenir sa constante $k$ à partir de mesures, et sa longueur déchargée aussi au besoin. Des paires de valeurs, d’extension et de force sont mesurées et tracées sur un graphique avec l’extension $x$ sur l’axe horizontal et la norme $F$ de la force sur l’axe vertical.

Pour $x\geq 0$ et dans la plage linéaire, le graphique est une ligne droite à travers l’origine, parce que $F=kx$ et la force est zéro à $x=0$. Le rapport $\dfrac{F}{x}$ des coordonnées verticales et horizontales a la même valeur $k$ à chaque point avec $x\ne0$.

Deux points donnent **la pente** de la droite,
$$
k=\frac{\Delta F}{\Delta x}.
$$
La lettre grecque $\Delta$, «delta», indique une différence entre deux valeurs de la même quantité. Par exemple, une force qui va de $4\,\mathrm N$ à $10\,\mathrm N$ a $\Delta F=10\,\mathrm N-4\,\mathrm N=6\,\mathrm N$.

Le **Résolution** d’un instrument est la plus petite différence qu’il distingue. Une petite erreur de lecture a moins d’effet sur la pente si les deux points sont bien séparés, c’est-à-dire si les différences mesurées sont importantes par rapport à la résolution.

Si l’axe horizontal indique la longueur $L$ au lieu de l’extension, la loi lit $F=k(L-L_0)$ pour $L\geq L_0$. La pente est toujours $k$. La droite répond à l’axe horizontal au point $L=L_0$, car la force est nulle à la longueur déchargée.

La constante $k$ mesure la rigidité. Sous la même force, le ressort plus rigide se déforme moins.

Si l’extension du graphique est en centimètres, la pente est en $\mathrm{N/cm}$. Comme $1\,\mathrm{cm}=0.01\,\mathrm m$, une pente de $2\,\mathrm{N/cm}$ égale $\dfrac{2\,\mathrm N}{0.01\,\mathrm m}=200\,\mathrm{N/m}$.
:::

:::esempio{titolo="Étalonnage sans mesurer directement la longueur naturelle"}
Un ressort est long $14\,\mathrm{cm}$ sous une tension de $4\,\mathrm N$ et long $17\,\mathrm{cm}$ sous $10\,\mathrm N$. Les deux lectures sont dans la plage linéaire.

La force augmente de $10\,\mathrm N-4\,\mathrm N=6\,\mathrm N$ tandis que la longueur augmente de $17\,\mathrm{cm}-14\,\mathrm{cm}=3\,\mathrm{cm}=0.03\,\mathrm m$. La constante est la pente.
$$
k=\frac{6\,\mathrm N}{0.03\,\mathrm m}=200\,\mathrm{N/m}.
$$
Sous $4\,\mathrm N$, la déformation est
$$
x=\frac{4\,\mathrm N}{200\,\mathrm{N/m}}=0.02\,\mathrm m=2\,\mathrm{cm}.
$$
La longueur naturelle est donc $14\,\mathrm{cm}-2\,\mathrm{cm}=12\,\mathrm{cm}$.

La deuxième lecture vérifie la valeur. À $17\,\mathrm{cm}$, la déformation est $17\,\mathrm{cm}-12\,\mathrm{cm}=5\,\mathrm{cm}=0.05\,\mathrm m$, donc $0.05\,\mathrm m\cdot200\,\mathrm{N/m}=10\,\mathrm N$, qui est la tension mesurée.
:::

::grafico{f="2*(x-12)" nomi="L (cm),F (N)" punti="12,0,pieno,O;14,4,pieno,A;17,10,pieno,B" xmin=12 xmax=18 ymin=0 ymax=13 titolo="Étalonnage à partir des mesures A et B. La longueur naturelle est lue à l’interception horizontale O"}

:::attenzione
La constante trouvée à partir de deux points est la pente du scant, c’est-à-dire de la droite à travers ces deux points. Pour étendre le modèle à d’autres charges, d’autres mesures sont vérifiées sur la même droite dans la résolution de l’instrument.

Aux extensions de $2\,\mathrm{cm}$ et $4\,\mathrm{cm}$, les tensions mesurées sont respectivement de $6\,\mathrm N$ et $12\,\mathrm N$. La pente est $\dfrac{12\,\mathrm N-6\,\mathrm N}{4\,\mathrm{cm}-2\,\mathrm{cm}}=3\,\mathrm{N/cm}$. Ce modèle prédit une tension de $3\,\mathrm{N/cm}\cdot6\,\mathrm{cm}=18\,\mathrm N$ à $6\,\mathrm{cm}$. L’instrument, qui a une résolution de $0.1\,\mathrm N$, lit $15\,\mathrm N$ à la place. Une lecture est compatible avec une prédiction lorsque leur différence ne dépasse pas l’erreur de l’instrument. Ici, la différence est de $3\,\mathrm N$, trente fois la résolution, donc la lecture est incompatible avec la prédiction. À $6\,\mathrm{cm}$, le ressort est en dehors de la plage linéaire.

Si le ressort récupère sa longueur naturelle à la fin de l’essai, la déformation mesurée est réversible. La récupération de la longueur naturelle ne permet pas à elle seule d’établir la proportionnalité.

::grafico{f="3*x" nomi="x (cm),F (N)" punti="2,6,pieno;4,12,pieno;6,15,pieno,M;6,18,vuoto,R" legenda="\text{modèle linéaire}" xmin=0 xmax=7 ymin=0 ymax=23 titolo="M est la lecture à 6 cm. R est la prédiction obtenue en étendant la droite à travers les deux premières lectures."}
:::

## Réaction normale et tension

:::definizione{#contatto titolo="Forces de liaison"}
Une **contrainte** est un objet qui empêche certains mouvements d’un corps. Une table empêche le livre de se reposer sur elle de se déplacer. Un cordon tendu empêche le corps qui lui est attaché de s’éloigner.

La **réaction normale** est l’élément de la force de contact perpendiculaire à la surface. Normal signifie perpendiculaire. Sur une table horizontale, elle est verticale et dirigée vers le haut. Sur un plan incliné, il est perpendiculaire au plan incliné.

Dans un contact non adhésif, c’est-à-dire sans colle ni aimant, la surface pousse le corps vers l’extérieur et ne le retient pas. La réaction normale a donc une norme $N\geq0$, où le symbole $\geq$ est lu « plus grand que ou plus grand que ».

La lettre italique $N$ indique la norme de la réaction normale. La lettre droite $\mathrm N$, écrite après un nombre, est le symbole du newton. Les deux apparaissent dans l’expression $N=35\,\mathrm N$.

Un **cordon idéal** a une masse négligeable et ne s’étire pas. Lorsqu’il est tendu, il exerce une force de traction le long du cordon, du corps au point où le cordon est fixé. La norme de cette force est appelée **tension** et indique $T$. Un cordon lâche, c’est-à-dire qui n’est pas tendu, a une tension nulle.

Un corps qui reste au repos est en **équilibre**, et le résultat des forces qu’il reçoit est zéro. Pour les forces verticales, le sens ascendant est considéré comme positif et la somme des composantes est fixée à zéro. Il y a trois cas, calculés pour un objet de poids $P=50\,\mathrm N$ au repos sur une table horizontale.

- L’objet ne reçoit que son poids et la réaction normale. L’équilibre donne $N-P=0$, donc $N=P=50\,\mathrm N$.
- Un cordon le tire vers le haut avec la tension $T=20\,\mathrm N$. L’équilibre donne $N+T-P=0$, donc la réaction normale diminue à $N=P-T=30\,\mathrm N$. La formule est maintenue tant que cette valeur est positive.
- Une poussée verticale vers le bas de norme $S=10\,\mathrm N$ est ajoutée au poids. L’équilibre donne $N-P-S=0$, donc $N=P+S=60\,\mathrm N$.

Les équations utilisent les composantes de *toutes* les forces verticales sur le corps sélectionné.
:::

:::esempio{titolo="Quand le fil supporte une partie de la charge"}
Une caisse fixe pèse $60\,\mathrm N$. Un cordon vertical tire dessus vers le haut avec la tension $25\,\mathrm N$. La caisse est au repos, donc, avec vers le haut comme positif, la somme des composantes est zéro.
$$
N+25\,\mathrm N-60\,\mathrm N=0,
$$
donc $N=60\,\mathrm N-25\,\mathrm N=35\,\mathrm N$. Le tableau porte $35\,\mathrm N$ de la charge et le cordon porte $25\,\mathrm N$.

À une tension de $60\,\mathrm N$, la réaction normale atteint zéro, parce que $60\,\mathrm N-60\,\mathrm N=0$. Avec une tension plus grande, par exemple $70\,\mathrm N$, la même équation donnerait $N=-10\,\mathrm N$. Une table non adhésive n’exerce pas de réaction normale négative, de sorte que au-delà du seuil de $60\,\mathrm N$, la caisse ne reste pas au repos sur la table et s’enlève.
:::

::grafico{linee="0,60 60,0" nomi="T (N),N (N)" punti="0,60,pieno;25,35,pieno,A;60,0,pieno,B" xmin=0 xmax=70 ymin=0 ymax=65 titolo="Réaction normale pour une caisse fixe pesant 60 N. Chez B, le cordon supporte le poids total et la branche pour l’équilibre avec les extrémités de support."}

:::esempio{titolo="Indication de la balance placée sous deux caisses"}
Une boîte de poids $40\,\mathrm N$ repose sur une plate-forme horizontale. La plate-forme est une échelle qui montre la force normale qu’elle exerce, $N_\mathrm{base}$. Une seconde boîte, pesant $18\,\mathrm N$, est empilée sur la première et une corde la tire verticalement vers le haut avec $6\,\mathrm N$. La force normale entre les deux cases est indiquée par $N_\mathrm{tra}$ (*Tra* signifie entre en italien). Le sens positif est vers le haut.

L’équilibre de la boîte supérieure donne $N_\mathrm{tra}+6\,\mathrm N-18\,\mathrm N=0$, donc
$$
N_\mathrm{tra}=18\,\mathrm N-6\,\mathrm N=12\,\mathrm N.
$$
Pour le système des deux cases, la force de contact entre elles est interne. Les forces extérieures sont la force normale de la plate-forme, la tension et les deux poids. L’équilibre donne $N_\mathrm{base}+6\,\mathrm N-40\,\mathrm N-18\,\mathrm N=0$. La soustraction de la tension de la somme des poids donne la charge sur la plate-forme.

$$
N_\mathrm{base}=(40+18-6)\,\mathrm N=52\,\mathrm N.
$$

Le résultat est coché sur la seule boîte inférieure, qui reçoit son propre poids de $40\,\mathrm N$ et la $12\,\mathrm N$ avec laquelle la boîte supérieure presse dessus. La somme $40\,\mathrm N+12\,\mathrm N=52\,\mathrm N$ est la lecture de la plateforme.

Avec toute tension $T$ les mêmes calculs donnent $N_\mathrm{tra}=18\,\mathrm N-T$ et $N_\mathrm{base}=58\,\mathrm N-T$, qui sont les deux droites du graphique. Si la tension est augmentée à $18\,\mathrm N$, la force entre les boîtes tombe à zéro. À cet instant, la plate-forme prend en charge seulement la boîte inférieure et lit $40\,\mathrm N$. Les droites s’appliquent jusqu’à ce seuil, au-delà duquel la boîte supérieure s’enlève.

::grafico{f="58-x;18-x" nomi="T (N),N (N)" punti="6,52,pieno,A;6,12,pieno,B;18,40,pieno;18,0,pieno" legenda="N_\mathrm{base};N_\mathrm{tra}" xmin=0 xmax=18 ymin=0 ymax=63 titolo="Les forces normales diminuent à mesure que la tension ascendante augmente. Leur différence est le poids de 40 N de la boîte inférieure."}
:::

## Frottement de glissement

:::definizione{#attrito titolo="Le frottement statique réel et sa limite"}
Le **frottement de glissement** est la composante de la force de contact parallèle à la surface. Coulisser ici signifie frotter le long de la surface. Une surface avec friction est appelée rugueuse et une surface sans frottement est appelée lisse.

La force de contact a donc deux éléments mutuellement perpendiculaires, la réaction normale et le frottement. Sa norme est obtenue avec le théorème de Pythagore. Avec une réaction normale de $12\,\mathrm N$ et une friction de $5\,\mathrm N$, la norme est de $\sqrt{12^2+5^2}\,\mathrm N=\sqrt{169}\,\mathrm N=13\,\mathrm N$.

Le **frottement statique** est la friction qui agit lorsque les surfaces ne glissent pas l’une sur l’autre. Le sens de la frottement statique est opposé à la tendance à glisser, c’est-à-dire au sens dans lequel le corps glisserait si la friction était absente.

Dans le **Modèle de friction de la coulomb**, une description simplifiée du frottement, la norme $f_s$ du frottement statique satisfait
$$
0\leq f_s\leq\mu_s N.
$$
Ici $N$ est la norme de la réaction normale et $\mu_s$ est le **coefficient de frottement statique**. La lettre grecque $\mu$ est lue « mu » et le sous-titre $s$ est statique. Le coefficient est un nombre qui dépend des matériaux des deux surfaces. Il n’a pas d’unités, car c’est un ratio de deux forces. Le modèle ne fixe pas de limite supérieure au coefficient, qui est supérieur à $1$ pour certaines paires de matériaux.

Le produit $\mu_sN$ est la **limite statique**, c’est-à-dire le frottement statique maximal. La division de la limite par la réaction normale donne à nouveau le coefficient.

La valeur réelle du frottement statique est obtenue à partir de l’équilibre des composantes tangentiels, c’est-à-dire ceux parallèles à la surface. Le corps est au repos, donc leur somme est nulle. La valeur réelle est égale à la limite $\mu_sN$ seulement au **seuil de glissement**, qui est la situation dans laquelle la caisse est sur le point de commencer à glisser. Si l’équilibre exige une friction au-dessus de la limite, le corps ne peut pas rester au repos et il glisse.

Lorsque les surfaces glissent les unes par rapport aux autres, **frottement cinétique** agit. Le modèle donne son ampleur,
$$
f_d=\mu_d N,
$$
où $\mu_d$ est le coefficient de frottement cinétique, qui n’a pas non plus d’unités. Pour les paires de matériaux les plus courantes, $\mu_d$ est plus petit que $\mu_s$. La réaction normale $N$ est obtenue à partir de l’équilibre des forces verticales. Une caisse de poids $100\,\mathrm N$ tiré vers le haut par une corde verticale avec $20\,\mathrm N$ a $N=80\,\mathrm N$. Avec $\mu_d=0.5$, la frottement cinétique est $0.5\cdot80\,\mathrm N=40\,\mathrm N$.

Dans le modèle Coulomb, la limite statique et la frottement cinétique dépendent uniquement du coefficient et de la réaction normale, de sorte qu’elles restent identiques si la surface de la face de support change. La frottement cinétique reste également la même si la vitesse de glissement change.

Le sens de frottement cinétique est opposé à la vitesse relative de glissement, c’est-à-dire la vitesse du corps mesurée par rapport à la surface sur laquelle il glisse. Un convoyeur se déplace à droite à $3$ mètres par seconde et un colis juste placé sur lui se déplace, comme on le voit du sol, à droite à $1$ mètres par seconde. Par rapport à la ceinture, le colis glisse à gauche, de sorte que le frottement de la ceinture sur le colis pointe à droite, au même sens que le mouvement de la ceinture par rapport au sol. Ce qui compte, c’est le mouvement du corps *relative à la ceinture*.
:::

:::esempio{titolo="Mesurer les frottements statique et cinétique"}
Un bloc a $N=40\,\mathrm N$, $\mu_s=0.4$ et $\mu_d=0.25$. La limite statique est
$$
\mu_sN=0.4\cdot40\,\mathrm N=16\,\mathrm N.
$$
Pour l’équilibre, une traction horizontale de $6\,\mathrm N$ nécessite $6\,\mathrm N$ de frottement statique dans le sens opposé. Cette valeur est inférieure à la limite, donc le bloc reste au repos et le frottement réel est $6\,\mathrm N$.

La traction est augmentée de façon quasi statique, c’est-à-dire si lentement que le bloc est en équilibre à chaque instant. La friction a toujours la même norme que la traction, jusqu’à $16\,\mathrm N$ (point $B$ dans le graphique).

Lorsque le bloc glisse par rapport à la surface, le modèle donne une frottement cinétique de
$$
\mu_dN=0.25\cdot40\,\mathrm N=10\,\mathrm N.
$$
La valeur de $10\,\mathrm N$ est mesurée pendant que le bloc glisse. La valeur de $16\,\mathrm N$ est mesurée juste avant le début du glissement.
:::

::grafico{f="x" nomi="F (N),fₛ (N)" punti="6,6,pieno,A;16,16,pieno,B" xmin=0 xmax=16 ymin=0 ymax=18 titolo="frottement statique pour un bloc avec une réaction normale de 40 N. B marque la limite de 16 N"}

:::esempio{titolo="Un intervalle de forces admissible"}
Un ressort tire un bloc stationnaire à gauche avec $10\,\mathrm N$. Une corde horizontale tire à droite avec une force réglable $F$. La limite de frottement statique au contact est $4\,\mathrm N$. Les valeurs de $F$ pour lesquelles le bloc reste au repos sont requises.

La droite est considérée comme positive et $f_x$ indique la composante de la friction. La somme des composantes horizontales est zéro, c’est-à-dire $F-10\,\mathrm N+f_x=0$. Le composant de frottement requis pour le repos est donc $f_x=10\,\mathrm N-F$.

La norme de la friction ne dépasse pas la limite, donc $\lvert f_x\rvert\leq4\,\mathrm N$, c’est-à-dire $f_x$ se situe entre $-4\,\mathrm N$ et $+4\,\mathrm N$. Les deux conditions se maintiennent ensemble.

$$
\begin{cases}
10\,\mathrm N-F\leq4\,\mathrm N\\
10\,\mathrm N-F\geq-4\,\mathrm N
\end{cases}
$$

La première condition donne $F\geq6\,\mathrm N$ et la seconde $F\leq14\,\mathrm N$. Le bloc reste au repos pour

$$
6\,\mathrm N\leq F\leq14\,\mathrm N.
$$

Au $F=10\,\mathrm N$ le ressort et la corde sont déjà équilibrés, donc le frottement est nul. À la limite inférieure, $F=6\,\mathrm N$, la composante est $f_x=+4\,\mathrm N$ et le frottement pointe à droite, car le ressort prévaut et le bloc tend à glisser à gauche. À la limite supérieure, $F=14\,\mathrm N$, la composante est $f_x=-4\,\mathrm N$ et le frottement est à gauche, car la corde prévaut et le bloc tend à glisser à droite. La friction s’inverse parce qu’elle s’oppose à la tendance à glisser.

::grafico{f="10-x" nomi="F (N),fₓ (N)" segmenti="6,-5,6,4;14,-4,14,5" punti="6,4,pieno,A;10,0,pieno;14,-4,pieno,B" xmin=4 xmax=16 ymin=-6 ymax=6 titolo="Friction nécessaire pour le repos. Seul le segment entre A et B est admissible."}
:::

## Appliquer correctement un modèle

:::osservazione{#modelli titolo="Hypothèses et contrôles physiques"}
Un **modèle** est une description simplifiée d’un phénomène, valide dans certaines conditions appelées hypothèses. Pour choisir la loi, l’interaction derrière la force est identifiée en premier.

- Pour le poids, $P=mg$ est utilisé avec le champ $g$ de l’emplacement.
- Pour un ressort, $F_e=k\lvert x\rvert$ est utilisé avec une déformation dans la plage linéaire.
- Pour un contact, la réaction normale est obtenue à partir de l’équilibre et son sens admissible est vérifié, c’est-à-dire que le résultat est $N\geq0$.
- Pour le frottement, il est décidé si les surfaces restent stationnaires l’une par rapport à l’autre ou si elles glissent.

Le même objet a son poids, sa réaction normale et sa friction dans un même diagramme, car il reçoit des forces de différents corps.

La vérification des unités permet de repérer un modèle ou une conversion incorrect. Dans $F=kx$, le résultat doit être en newtons, de sorte que $k$ et $x$ doivent être exprimés avec la même unité de longueur. Avec $k$ en $\mathrm{N/m}$ et $x$ en mètres, les unités donnent $\mathrm{N/m}\cdot\mathrm m=\mathrm N$.

La vérification du signe est une opération séparée. Un élément négatif d’une force élastique est physiquement correct, comme la composante de $-3\,\mathrm N$ du ressort étendu. Une réaction normale négative pour un support simple, comme $N=-10\,\mathrm N$, montre plutôt que l’équilibre de contact proposé est inadmissible.
:::

:::attenzione
La frottement statique maximale et réelle ne coïncide qu’au seuil de glissement. Par exemple, avec $\mu_s N=16\,\mathrm N$ et une traction horizontale de $6\,\mathrm N$, la friction de $16\,\mathrm N$ laisserait une force nette de $16\,\mathrm N-6\,\mathrm N=10\,\mathrm N$ en face de la traction, et le bloc stationnaire commencerait à reculer. L’équilibre nécessite plutôt $6\,\mathrm N$ de frottement.
:::
