---
titolo: "Pression dans les fluides au repos"
sommario: "Appliquer la loi fondamentale de l’hydrostatique pour étudier la pression dans les liquides, le fonctionnement des presses hydrauliques, les vases communicants et les manomètres."
---

## Définition de la pression

:::definizione{#pressione titolo="Force normale par unité de surface"}
Une **force** est une poussée ou une traction. Sa **norme** mesure son intensité et s’exprime en newtons, de symbole $\mathrm N$. Une force est **normale** à une surface lorsqu’elle lui est perpendiculaire, c’est-à-dire lorsqu’elle forme un angle droit avec cette surface. Le symbole $F_\perp$ se lit « F perpendiculaire » et désigne la norme d’une force normale.

Lorsqu’on appuie sur du sable avec la paume de la main puis avec un seul doigt en exerçant la même force, le doigt s’enfonce davantage, car la force s’exerce sur une surface plus petite. La **Pression** mesure cet effet. Elle correspond à la force normale exercée par unité de surface. Si une force normale de norme $F_\perp$ se répartit uniformément sur une surface d’aire $A$, des portions de même aire subissent des forces égales. La pression vaut alors

$$
p=\frac{F_\perp}{A}.
$$

La surface est mesurée en mètres carrés ($\mathrm m^2$), de sorte que la pression est mesurée en newtons par mètre carré. Cette unité est appelée **pascal**, symbole $\mathrm{Pa}$, et $1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$.

Une force inclinée par rapport à la surface est divisée en deux parties, appelées composantes, une perpendiculaire et une parallèle à la surface. Seul la composante perpendiculaire contribue à la pression.

La même force sur deux fois la surface donne la moitié de la pression, car le dénominateur de $\dfrac{F_\perp}{A}$ double. La force totale qui presse sur une surface est appelée **charge**. Connaître la charge et connaître la pression sont donc deux éléments d’information différents.

Un **fluide** est une matière qui coule et prend la forme de son contenant, comme un liquide ou un gaz. Dans un fluide au repos, la pression en un point est une quantité **scalaire**, c’est-à-dire qu’elle est décrite par un seul numéro avec son unité, sans direction. La force que le fluide exerce sur un petit morceau de paroi, par contre, est perpendiculaire à la paroi. La direction de cette force dépend donc de la façon dont le mur est orienté.

Pour une paroi plate à pression uniforme, c’est-à-dire avec la même valeur à chaque point, l’intensité de la force totale est $pA$. Si la pression change d’un point de la paroi à un autre, $\dfrac{F_\perp}{A}$ est la **pression moyenne**, c’est-à-dire la pression uniforme qui donnerait la même force totale.
:::

:::esempio{titolo="Une force, deux surfaces"}
Une force de $60\,\mathrm N$ est répartie sur $0.02\,\mathrm m^2$. La pression est

$$
p_1=\frac{60\,\mathrm N}{0.02\,\mathrm m^2}=3000\,\mathrm{Pa}.
$$

La même charge répartie sur $0.04\,\mathrm m^2$ donne

$$
p_2=\frac{60\,\mathrm N}{0.04\,\mathrm m^2}=1500\,\mathrm{Pa}.
$$

La force reste à 60 newtons. Il est récupéré de l’une ou l’autre pression en multipliant par la zone correspondante, donc $3000\cdot0.02=1500\cdot0.04=60$ en unités SI. L’abréviation SI désigne le Système international d’unités, qui comprend le mètre, le kilogramme ($\mathrm{kg}$), le newton et le pascal.
:::

:::esempio{#pressione-media titolo="Une surface sous deux pressions"}
Le kilopascal, symbole $\mathrm{kPa}$, est égal à $1000\,\mathrm{Pa}$. Une plaque a deux régions adjacentes, c’est-à-dire l’une à côté de l’autre. La première a la zone $0.030\,\mathrm m^2$ et la pression $2.0\,\mathrm{kPa}$. La deuxième a la zone $0.020\,\mathrm m^2$ et la pression $5.0\,\mathrm{kPa}$. Les forces agissent du même côté.

Sur chaque région, la force est la pression, en pascals, fois la zone de la région.

$$
\begin{aligned}
F_1&=2000\,\mathrm{Pa}\cdot0.030\,\mathrm m^2=60\,\mathrm N\\[6pt]
F_2&=5000\,\mathrm{Pa}\cdot0.020\,\mathrm m^2=100\,\mathrm N
\end{aligned}
$$

La force totale est de $60\,\mathrm N+100\,\mathrm N=160\,\mathrm N$ et la surface totale est de $0.030\,\mathrm m^2+0.020\,\mathrm m^2=0.050\,\mathrm m^2$. Sur toute la zone la pression moyenne, écrite $\bar p$ et lire « p bar », est

$$
\bar p=\frac{160\,\mathrm N}{0.050\,\mathrm m^2}=3200\,\mathrm{Pa}=3.2\,\mathrm{kPa}.
$$

La moyenne simple des deux pressions est $\dfrac{2.0+5.0}{2}\,\mathrm{kPa}=3.5\,\mathrm{kPa}$. Multipliée par la surface totale, elle donnerait $3500\cdot0.050\,\mathrm N=175\,\mathrm N$, qui diffère de la force réelle de $160\,\mathrm N$. Avec des régions de superficie inégale, chaque pression compte en proportion de la zone sur laquelle elle agit. La pression moyenne donne la même force totale, tandis que les pressions des régions uniques décrivent la répartition de cette force.

Dans le graphique, l’axe horizontal indique la superficie en décimètres carrés. Un décimètre carré ($\mathrm{dm^2}$) est un carré de côté $10\,\mathrm{cm}$ et équivaut à $0.01\,\mathrm m^2$, de sorte que les deux régions mesurent $3$ et $2\,\mathrm{dm^2}$.

::grafico{linee="0,2 3,2;3,5 5,5" asintoti="x=3;y=3.2" nomi="A (dm²),p (kPa)" xmin=0 xmax=5.5 ymin=0 ymax=6 titolo="L’axe horizontal montre la surface accumulée d’un bord, en décimètres carrés. La région plus large a plus de poids dans la moyenne en flèche."}
:::

## Unités de pression

:::osservazione{#unita titolo="Pascals et conversions d’unités d’aire"}
Un pascal est un newton par mètre carré. Le préfixe « kilo » signifie mille, donc $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$.

De nombreuses superficies sont données en centimètres carrés ($\mathrm{cm^2}$). Un centimètre est un centième de mètre, soit $1\,\mathrm{cm}=0.01\,\mathrm m=10^{-2}\,\mathrm m$. Un centimètre carré est un carré de côté $1\,\mathrm{cm}$, de sorte que sa superficie est

$$
1\,\mathrm{cm^2}=0.01\,\mathrm m\cdot0.01\,\mathrm m=0.0001\,\mathrm m^2=10^{-4}\,\mathrm m^2.
$$

L’exposant double, de $-2$ à $-4$, car la surface contient deux facteurs de longueur. Il s’ensuit que

$$
1\,\mathrm{N/cm^2}=\frac{1\,\mathrm N}{10^{-4}\,\mathrm m^2}=10^4\,\mathrm{Pa}=10\,000\,\mathrm{Pa}.
$$

Exemple. Un **piston** est un disque qui glisse à l’intérieur d’un cylindre sans laisser passer le fluide. Un **sous-pression** est une pression inférieure à celle prise pour comparaison. Sur un piston de $25\,\mathrm{cm^2}$, une sous-pression de norme $8\,\mathrm{kPa}$ par rapport à l’autre côté correspond à une force nette, c’est-à-dire une différence entre les forces sur les deux faces, de $8000\cdot25\cdot10^{-4}\,\mathrm N=20\,\mathrm N$. Dans ce calcul, $8\,\mathrm{kPa}=8000\,\mathrm{Pa}$ et $25\,\mathrm{cm^2}=25\cdot10^{-4}\,\mathrm m^2$. Sa direction est du côté haute pression vers le côté basse pression.
:::

:::esempio{#taratura-pistone titolo="Étalonnage d’un capteur avec une force connue"}
Un capteur de pression est un instrument qui mesure la pression et affiche sa valeur, appelée lecture. Étaler un capteur signifie comparer ses lectures avec des pressions de valeur connue.

Un piston de la zone $20\,\mathrm{cm^2}$ est connecté à un capteur. La lecture est mise à zéro avant qu’une charge soit ajoutée, c’est-à-dire que l’instrument affiche zéro au début, de sorte qu’après que la charge soit ajoutée, la lecture est seulement l’augmentation de pression, écrite $\Delta p$. La lettre grecque $\Delta$ est lue « delta » et représente un changement ou une différence.

Une charge de $8\,\mathrm N$ agit sur la zone $20\,\mathrm{cm^2}=20\cdot10^{-4}\,\mathrm m^2=0.0020\,\mathrm m^2$, donc il produit

$$
\Delta p=\frac{8\,\mathrm N}{0.0020\,\mathrm m^2}=4000\,\mathrm{Pa}.
$$

Si un second instrument lit dans $\mathrm{N/cm^2}$, il affiche $\dfrac{8}{20}=0.40$. Les deux lectures décrivent la même charge répartie sur la même zone.

Le piston étant inchangé, l’augmentation de pression est la charge divisée par une surface fixe, de sorte que le graphique de l’augmentation de pression par rapport à la charge ajoutée est une droite à travers l’origine, c’est-à-dire à travers le point avec la charge zéro et l’augmentation zéro. La **pente** d’une droite est le rapport entre la hauteur de la droite et la distance qu’elle déplace horizontalement. Dans ces unités, la pente est

$$
\frac{4000\,\mathrm{Pa}}{8\,\mathrm N}=500\,\mathrm{Pa/N}.
$$

La **Intercepter** est la valeur que prend la droite à charge nulle. Dans un calibrage idéal, et sans charge initiale non comptée, l’ordonnée à l’origine est nulle. Une ordonnée à l’origine non nulle indique que le zéro de l’instrument est compensé. Dans ce cas, la pente est encore trouvée à partir de la différence entre deux lectures, divisée par la différence entre les deux charges, parce que le décalage du zéro est le même dans les deux lectures et annule dans la soustraction.

::grafico{f="0.5*x" punti="0,0,pieno;8,4,pieno" nomi="F (N),Δp (kPa)" xmin=0 xmax=10 ymin=0 ymax=6 titolo="Une charge de 8 N correspond à 4 kPa. La pente en kPa/N est équivalente à 500 Pa/N."}
:::

## Loi fondamentale de l’hydrostatique

::::teorema{#stevino titolo="Pression et profondeur"}
Un nageur qui plonge dans une piscine sent la pression sur les oreilles grandir en descendant. La loi sur la pression hydrostatique, appelée aussi loi de Stevin, dit par combien. Quatre quantités y apparaissent.

- La **masse volumique** d’un liquide est la masse contenue dans chaque unité de volume. Il est écrit avec la lettre grecque $\rho$, lire « rho », et est mesuré en kilogrammes par mètre cube ($\mathrm{kg/m^3}$). Un mètre cube d’eau a une masse de $1000\,\mathrm{kg}$, donc la masse volumique de l’eau est de $1000\,\mathrm{kg/m^3}$.
- Le **champ gravitationnel** $g$ est le poids, en newtons, de chaque kilogramme de masse. Près de la surface de la Terre, il est d’environ $9.8\,\mathrm{N/kg}$, et dans les exemples de ce chapitre il est arrondi à $10\,\mathrm{N/kg}$.
- La **profondeur** $h$ est la distance, mesurée verticalement, entre le point et la surface du liquide au-dessus.
- $p_0$, lire « p zéro », est la pression agissant sur la surface du liquide, par exemple la pression de l’air.

Dans un liquide à un repos de masse volumique constante $\rho$, avec un champ gravitationnel uniforme $g$, la pression à la profondeur verticale $h$ sous une surface à la pression $p_0$ est
$$
p=p_0+\rho gh.
$$
Le terme $\rho gh$ est l’augmentation de pression due au liquide au-dessus du point.

Pour comparer deux points dans le même liquide à des profondeurs $h_1$ et $h_2$, la loi est écrite pour chacun d’eux et les deux sont soustraits. Le terme $p_0$ est le même dans les deux cas et annule, donc le résultat est $p_2-p_1=\rho g(h_2-h_1)$.

:::dimostrazione
Considérer une colonne verticale imaginaire de liquide qui va de la surface vers la profondeur $h$, avec la surface de base $A$ et la hauteur $h$. Ces forces agissent sur la colonne.

- Au fond, le fluide sous-jacent exerce la force vers le haut $pA$, où $p$ est la pression à la profondeur $h$.
- En haut, la pression extérieure exerce la force vers le bas $p_0A$.
- Le poids de la colonne agit vers le bas. Le volume de la colonne est $Ah$, sa masse est la masse volumique multipliée par le volume, c’est-à-dire $\rho Ah$, et son poids est la masse multipliée par $g$, c’est-à-dire $\rho Ahg$.
- Les forces latérales sont horizontales, car elles sont perpendiculaires aux côtés verticaux de la colonne. Ils n’ont donc pas de composante verticale.

La colonne est au repos, donc la somme des forces verticales est zéro. Compter les forces vers le haut comme positif donne $pA-p_0A-\rho Ahg=0$, c’est-à-dire $pA=p_0A+\rho Ahg$. Les deux membres sont divisés par $A>0$, qui annule, et le résultat est $p=p_0+\rho gh$.
:::
::::

:::esempio{titolo="Pressions à deux altitudes différentes"}
Le **élévation** d’un point est sa hauteur mesurée verticalement. Dans l’eau avec $\rho=1000\,\mathrm{kg/m^3}$ et $g=10\,\mathrm{N/kg}$, le produit $\rho g$ est

$$
\rho g=1000\cdot10\,\mathrm{Pa/m}=10\,000\,\mathrm{Pa/m}=10\,\mathrm{kPa/m},
$$

la pression augmente de $10\,\mathrm{kPa}$ pour chaque mètre de profondeur. Cette augmentation par mètre, soit $\rho g$, est appelée **gradient** dans ce chapitre.

Deux points $2$ et $5\,\mathrm m$ sous la même surface ont une différence d’élévation de $3\,\mathrm m$. Leurs pressions diffèrent par $10\,\mathrm{kPa/m}\cdot3\,\mathrm m=30\,\mathrm{kPa}$. Une séparation horizontale entre les deux points ne change pas cette différence, car seule la différence de profondeur verticale $h_2-h_1$ apparaît dans la loi.
:::

::grafico{f="10*x" nomi="h (m),Δp (kPa)" punti="2,20,pieno,A;5,50,pieno,B" xmin=0 xmax=6 ymin=0 ymax=65 titolo="Dans l’eau, la pente est de 10 kPa par mètre. De A à B, la différence de profondeur est de 3 m et la pression augmente de 30 kPa."}

:::esempio{#densita-da-pressioni titolo="Déduire la masse volumique et la pression en surface"}
Dans un récipient scellé, on ignore la masse volumique du liquide et la pression de surface. Deux capteurs absolus, c’est-à-dire des capteurs qui mesurent la pression à partir du zéro d’un vide, lisent $104\,\mathrm{kPa}$ à une profondeur de $0.50\,\mathrm m$ et $120\,\mathrm{kPa}$ à $2.50\,\mathrm m$. Le liquide est uniforme, c’est-à-dire qu’il a la même masse volumique à chaque point, et $g=10\,\mathrm{N/kg}$.

La loi hydrostatique écrite pour les deux points donne $104\,\mathrm{kPa}=p_0+\rho g\cdot0.50\,\mathrm m$ et $120\,\mathrm{kPa}=p_0+\rho g\cdot2.50\,\mathrm m$. La soustraction de la première égalité de la seconde élimine la pression de surface $p_0$. La division par la différence de profondeur donne alors le gradient.

$$
\rho g=\frac{(120-104)\,\mathrm{kPa}}{(2.50-0.50)\,\mathrm m}
       =\frac{16\,\mathrm{kPa}}{2.00\,\mathrm m}
       =8.0\,\mathrm{kPa/m}.
$$

La division du gradient, $8000\,\mathrm{Pa/m}$, par le champ gravitationnel donne la masse volumique.

$$
\rho=\frac{8000\,\mathrm{Pa/m}}{10\,\mathrm{N/kg}}=800\,\mathrm{kg/m^3}.
$$

Puis on remonte de l’un ou l’autre point à la surface. Le premier point est à une profondeur de $0.50\,\mathrm m$, de sorte qu’entre la surface et ce point la pression augmente de $8.0\cdot0.50=4.0\,\mathrm{kPa}$. Soustraire cette augmentation de la lecture donne $p_0=104\,\mathrm{kPa}-4.0\,\mathrm{kPa}=100\,\mathrm{kPa}$. Du deuxième point, $8.0\cdot2.50=20\,\mathrm{kPa}$ est soustrait et la même valeur est trouvée, $120\,\mathrm{kPa}-20\,\mathrm{kPa}=100\,\mathrm{kPa}$.

Avec une seule mesure, plus d’une paire de masse volumique et de pression de surface s’adapte à elle. La lecture unique de $104\,\mathrm{kPa}$ à $0.50\,\mathrm m$ est obtenue avec $\rho=800\,\mathrm{kg/m^3}$ et $p_0=100\,\mathrm{kPa}$, et elle est également obtenue avec $\rho=1000\,\mathrm{kg/m^3}$ et $p_0=99\,\mathrm{kPa}$, parce que $99+10\cdot0.50=104$. La paire est unique lorsque l’une des deux quantités est connue ou qu’une seconde pression est mesurée à une autre profondeur.

::grafico{f="100+8*x" punti="0,100,pieno;0.5,104,pieno,A;2.5,120,pieno,B" nomi="h (m),p (kPa)" xmin=0 xmax=3 ymin=94 ymax=127 titolo="L’interception est la pression de surface. Entre A et B, la pression augmente de 16 kPa sur 2 m."}
:::

:::esempio{#spinta-su-parete titolo="Force exercée sur une paroi verticale"}
Une plaque rectangulaire verticale, de largeur $0.30\,\mathrm m$, est immergée dans l’eau. Son bord supérieur est $0.20\,\mathrm m$ sous la surface et son bord inférieur est $0.80\,\mathrm m$. L’autre face de la plaque est exposée à la même atmosphère que celle qui presse sur la surface de l’eau. L’air presse donc sur les deux faces avec la même pression, et seulement la différence de pression $\Delta p=\rho gh$ due à l’eau compte sur la plaque.

Avec le gradient $10\,\mathrm{kPa/m}$, la différence de pression au bord supérieur est $10\cdot0.20=2\,\mathrm{kPa}$ et au bord inférieur, $10\cdot0.80=8\,\mathrm{kPa}$.

La différence de pression varie linéairement, c’est-à-dire qu’elle augmente de la même quantité pour chaque centimètre de profondeur. La plaque est un rectangle, de sorte que toutes les bandes horizontales de hauteur égale ont la même surface. La hauteur médiane de la plaque est à une profondeur de $0.50\,\mathrm m$, où la différence de pression est de $5\,\mathrm{kPa}$. Les bandes sont également éloignées de la hauteur moyenne. Les bandes de $0.30$ et $0.70\,\mathrm m$ ont $3$ et $7\,\mathrm{kPa}$, et leur moyenne est $5\,\mathrm{kPa}$. La même chose pour chaque paire, donc le moyen sur toute la plaque est

$$
\bar p=\frac{2\,\mathrm{kPa}+8\,\mathrm{kPa}}{2}=5\,\mathrm{kPa}.
$$

La hauteur de la plaque est $0.80-0.20=0.60\,\mathrm m$ et sa surface est $0.30\cdot0.60\,\mathrm m^2=0.18\,\mathrm m^2$. La force est la pression moyenne par rapport à la zone.

$$
F=5000\,\mathrm{Pa}\cdot0.30\cdot0.60\,\mathrm m^2=900\,\mathrm N.
$$

Ce calcul donne l’intensité de la force totale. Une pression uniforme de $5\,\mathrm{kPa}$ sur toute la plaque donnerait la même norme, tandis que les forces sur les bandes simples seraient différentes.

::grafico{poligoni="0.2,0 0.8,0 0.8,8 0.2,2" linee="0.2,2 0.8,8" segmenti="0.2,5,0.8,5" punti="0.2,2,pieno;0.5,5,pieno;0.8,8,pieno" xmin=0 xmax=1 ymin=0 ymax=9 nomi="h (m),Δp (kPa)" titolo="De la partie supérieure à la partie inférieure, la pression passe de 2 à 8 kPa. La droite en tirets indique la moyenne de 5 kPa."}
:::

## Pression absolue et manométrique

:::definizione{#assoluta titolo="Choix de la référence"}
Un **vide** est un espace sans matière, dans lequel la pression est nulle. **Pression absolue** est la pression mesurée à partir d’un vide et est écrite $p_{\mathrm{ass}}$. **Pression atmosphérique** est la pression de l’air qui entoure la Terre. Au niveau de la mer, il est d’environ $101\,\mathrm{kPa}$ absolu, et dans les exemples il est arrondi à $100\,\mathrm{kPa}$.

De nombreux instruments mesurent en fonction de la pression supérieure à une autre pression, choisie comme référence et écrite $p_{\mathrm{rif}}$. La pression **pression manométrique** ou la pression par rapport à cette référence est la différence

$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{rif}}.
$$

Pour un récipient ouvert, la référence la plus courante est la pression atmosphérique, car l’air presse sur la surface du liquide. Dans un récipient scellé, au-dessus du liquide, il y a un gaz ayant une pression propre, qui n’a pas besoin d’une pression atmosphérique égale.

Avec une pression atmosphérique de $100\,\mathrm{kPa}$ et un gradient de $10\,\mathrm{kPa/m}$, dans l’eau à une profondeur de $1.5\,\mathrm m$, l’augmentation due à l’eau est de $10\cdot1.5=15\,\mathrm{kPa}$. La pression absolue est $100+15=115\,\mathrm{kPa}$ et la pression manométrique par rapport à l’atmosphère est $115-100=15\,\mathrm{kPa}$.

Une membrane est une mince feuille qui sépare deux espaces. Si une membrane plane sépare l’atmosphère d’un gaz à l’absolu $90\,\mathrm{kPa}$, la pression manométrique du gaz est $90-100=-10\,\mathrm{kPa}$. Le signe moins indique que la pression est inférieure à la référence. Les forces sur les deux faces de la membrane ont des directions opposées, donc la force nette est la différence entre les deux forces et dépend de la différence de pression.
:::

:::esempio{#tre-riferimenti titolo="Trois lectures pour le même point"}
Un récipient scellé contient de l’eau. Le gaz au-dessus du liquide est à une pression absolue de $103\,\mathrm{kPa}$ et le milieu est à une pression absolue de $98\,\mathrm{kPa}$. Avec le gradient $10\,\mathrm{kPa/m}$, la pression absolue $1.5\,\mathrm m$ sous la surface est $103+10\cdot1.5=118\,\mathrm{kPa}$.

Un capteur référencé à l’environnement soustrait la pression extérieure et lit donc $118-98=20\,\mathrm{kPa}$. Un capteur référencé au gaz à l’intérieur du récipient soustrait la pression de gaz et lit $118-103=15\,\mathrm{kPa}$.

| Position | En chiffres absolus | Par rapport à l’extérieur | Par rapport au gaz |
| --- | ---: | ---: | ---: |
| Air extérieur | 98 kPa | 0 kPa | −5 kPa |
| Surface intérieure | 103 kPa | 5 kPa | 0 kPa |
| À 1,5 m de profondeur | 118 kPa | 20 kPa | 15 kPa |

La différence entre les pressions à deux positions est la même dans chaque colonne, car les deux valeurs partagent le même zéro de référence. Par exemple, l’augmentation entre la surface intérieure et le capteur submergé est de $118-103=15\,\mathrm{kPa}$ en valeurs absolues et de $20-5=15\,\mathrm{kPa}$ par rapport à l’environnement.

La force exercée sur un mur dépend de la différence entre les pressions qui agissent réellement sur ses deux faces. Deux lectures sont comparées après avoir été exprimées dans la même échelle de référence.

::grafico{f="5+10*x;10*x" legenda="\text{Référence extérieure};\text{Référence du gaz}" punti="1.5,20,pieno;1.5,15,pieno" nomi="h (m),p_rel (kPa)" xmin=0 xmax=2 ymin=0 ymax=28 titolo="La droite supérieure est référencée à l’air extérieur, et l’autre à l’intérieur du gaz. Les deux ont le même gradient."}
:::

## Principe de Pascal

:::teorema{#pascal titolo="Transmission d’un changement de pression"}
Un fluide est **incompressible** lorsque son volume ne change pas même lorsqu’il est pressé. Les liquides sont incompressibles à une très bonne approximation. Un fluide est confiné lorsqu’il est enfermé dans un contenant dont il ne s’échappe pas.

Dans un fluide confiné, reposant et incompressible, un changement de pression imposé à un point est transmis dans tout le fluide. Si la forme du contenant et les profondeurs ne changent pas, le terme $\rho gh$ de chaque point reste le même, et le même changement imposé à la surface est ajouté à chaque point.

Un **presse hydraulique** est composé de deux cylindres de surface différente, remplis de liquide et reliés l’un à l’autre, fermés l’un à l’autre par un piston. Il est idéal lorsque le frottement et les pertes liquides sont négligés. Une force supplémentaire $F_1$ sur le piston de la zone $A_1$ augmente la pression de $\dfrac{F_1}{A_1}$. La même augmentation atteint le piston de la zone $A_2$, où elle produit la force supplémentaire $F_2$. Dans une presse idéale avec pistons à la même élévation et la même pression extérieure sur les deux pistons, les forces ajoutées satisfont donc

$$
\frac{F_1}{A_1}=\frac{F_2}{A_2}.
$$

Avec $A_1=5\,\mathrm{cm^2}$, $A_2=25\,\mathrm{cm^2}$ et $F_1=16\,\mathrm N$, l’augmentation de pression est de $\dfrac{16\,\mathrm N}{5\,\mathrm{cm^2}}=3.2\,\mathrm{N/cm^2}$. Le gros piston développe $3.2\,\mathrm{N/cm^2}\cdot25\,\mathrm{cm^2}=80\,\mathrm N$.

Si le petit piston avance par $5\,\mathrm{cm}$ et que le liquide est incompressible, le volume déplacé est la zone multipliée par l’avance, c’est-à-dire $5\,\mathrm{cm^2}\cdot5\,\mathrm{cm}=25\,\mathrm{cm^3}$. Le grand piston se déplace pour faire de la place pour le même volume, donc il se déplace par $\dfrac{25\,\mathrm{cm^3}}{25\,\mathrm{cm^2}}=1\,\mathrm{cm}$. Le rapport de surface augmente la force et réduit le déplacement.

Un piston circulaire du rayon $r$ a une surface $\pi r^2$, où $\pi$ est lu «pi» et est d’environ $3.14$. Le rapport des surfaces de deux pistons circulaires est donc le carré du rapport de leurs rayons. Avec les rayons $8$ et $16\,\mathrm{cm}$, le rapport des rayons est $2$, et le rapport des zones, et des forces, est $2^2=4$.
:::

:::esempio{#corsa-e-lavoro titolo="Une force plus grande sur une distance plus courte"}
Le **Voyages** d’un piston est la distance qu’il déplace. Dans une pression idéale, une charge supplémentaire de $16\,\mathrm N$ agit sur un piston de $4\,\mathrm{cm^2}$. Un deuxième piston a la zone $12\,\mathrm{cm^2}$. Les forces considérées ici sont celles qui sont dues au changement de pression seul.

L’augmentation de pression est de $\dfrac{16\,\mathrm N}{4\,\mathrm{cm^2}}=4\,\mathrm{N/cm^2}$. La force de sortie ajoutée est de $4\,\mathrm{N/cm^2}\cdot12\,\mathrm{cm^2}=48\,\mathrm N$, trois fois la force d’entrée car la zone de sortie est trois fois plus grande.

Dans un petit mouvement pendant lequel l’augmentation de pression reste constante, le premier piston se déplace par $6\,\mathrm{cm}$ et déplace $4\,\mathrm{cm^2}\cdot6\,\mathrm{cm}=24\,\mathrm{cm^3}$ de liquide. Le deuxième piston se déplace pour accommoder ce volume, donc il se déplace par $\dfrac{24\,\mathrm{cm^3}}{12\,\mathrm{cm^2}}=2\,\mathrm{cm}$.

Pour une force constante agissant dans le sens du mouvement, le **travail** est la force norme multipliée par la distance parcourue. Il est mesuré en joules, symbole $\mathrm J$, et une joule est un nouveauton fois un mètre. Les déplacements en mètres sont $6\,\mathrm{cm}=0.06\,\mathrm m$ et $2\,\mathrm{cm}=0.02\,\mathrm m$. Les produits de force ajoutée et de déplacement correspondant, comme normes, sont

$$
\begin{aligned}
16\,\mathrm N\cdot0.06\,\mathrm m&=0.96\,\mathrm J\\[6pt]
48\,\mathrm N\cdot0.02\,\mathrm m&=0.96\,\mathrm J
\end{aligned}
$$

Les deux montants de travail sont égaux. Pour chaque piston, la force ajoutée est $\Delta p\cdot A$ et le volume déplacé est $A$ fois le voyage, de sorte que le travail est $\Delta p$ fois le volume déplacé, ce qui est le même pour les deux pistons.

L’égalité concerne les forces ajoutées dans la presse idéale. Si les charges totales sont mesurées ou si les pistons sont à différentes élévations, les pressions présentes avant que la charge soit ajoutée entrent également dans le calcul, c’est-à-dire la pression extérieure et le terme $\rho gh$.

::grafico{assi=0 uguale=1 linee="0,3 0,0 6,0 6,3;1,3 1,0.5 3,0.5 3,3;0,2.5 1,2.5;3,2.1 6,2.1" segmenti="0,1.3,1,1.3;3,1.7,6,1.7" vettori="0.5,2.35,0.5,1.4;4.5,1.76,4.5,2.06" etichette="0.1,2.9,4 cm²;3.8,2.6,12 cm²;-0.8,1.9,6 cm;4.9,1.95,2 cm" xmin=-1 xmax=6.4 ymin=-0.3 ymax=3.45 titolo="Le piston plus petit se déplace de 6 cm. Le piston avec trois fois la zone se déplace de 2 cm."}
:::

## Vases communicants

:::teorema{#vasi titolo="Pression égale à la même hauteur"}
Les **vases communicants** sont deux ou plusieurs conteneurs, appelés bras ou branches, reliés au fond de sorte que le liquide passe de l’un à l’autre. Un liquide est uniforme lorsqu’il a la même masse volumique à chaque point. La **surface libre** est la surface du liquide en contact avec l’air ou avec un gaz.

Deux points à la même altitude dans un liquide au repos uniforme et relié sont à pression égale. Si les pressions étaient différentes, le liquide se déplacerait du point à une pression plus élevée vers le point à une pression plus faible et ne serait pas au repos.

Si les deux bras sont ouverts à la même atmosphère et contiennent le même liquide, leurs surfaces libres sont donc à la même altitude. En effet, à deux points du fond à la même altitude, la pression est de $p_{\mathrm{atm}}+\rho gh$, où $p_{\mathrm{atm}}$ est la pression atmosphérique et $h$ est la profondeur sous la surface libre de ce bras. Les deux pressions sont égales, de sorte que les deux profondeurs sont égales. Le résultat se maintient également lorsqu’un bras est plus large que l’autre. Le bras plus large contient plus de volume pour chaque centimètre de hauteur, et la pression dépend uniquement de la profondeur.

Deux liquides sont immiscibles lorsqu’ils ne se mélangent pas, comme l’huile et l’eau. La surface qui les sépare est appelée **interface**. Pour les liquides immiscibles, les pressions sont comparées à la même élévation dans le liquide commun, c’est-à-dire celui qui remplit le fond et passe d’un bras à l’autre.

Un bras contient une colonne d’huile de masse volumique $800\,\mathrm{kg/m^3}$, $25\,\mathrm{cm}$ haut au-dessus de l’interface, avec de l’eau de masse volumique $1000\,\mathrm{kg/m^3}$ au-dessous. Le bras opposé ne contient que de l’eau, qui monte à une hauteur $h$ au-dessus du niveau de l’interface. À ce niveau, les pressions dans les deux bras sont égales.

$$
p_{\mathrm{atm}}+800\cdot g\cdot0.25=p_{\mathrm{atm}}+1000\cdot g\cdot h
$$

La pression d’air est commune aux deux côtés et le facteur $g$ s’annule. Cela laisse $800\cdot0.25=1000\cdot h$, donc l’eau s’élève au-dessus de ce niveau par $h=\dfrac{200}{1000}\,\mathrm m=0.20\,\mathrm m=20\,\mathrm{cm}$.
:::

:::esempio{#vasi-con-gas titolo="Deux surfaces à différentes pressions"}
Deux branches communicantes, A et B, contiennent la même eau. Chaque branche est fermée par un gaz. La pression à la surface A est de $106\,\mathrm{kPa}$ et à la surface B, de $101\,\mathrm{kPa}$. Le gradient est $\rho g=10\,\mathrm{kPa/m}$.

La hauteur de la surface A est choisie comme niveau de comparaison dans le liquide. Dans la branche A, la pression à ce niveau est directement $106\,\mathrm{kPa}$. Dans la branche B, le même niveau est atteint en descendant de la surface B par une profondeur $d$, et la pression y est $101\,\mathrm{kPa}+10\,\mathrm{kPa/m}\cdot d$. Les deux pressions sont à la même élévation dans le même liquide, donc elles sont égales.

$$
101\,\mathrm{kPa}+10\,\mathrm{kPa/m}\cdot d=106\,\mathrm{kPa}
$$

Une augmentation hydrostatique, c’est-à-dire une augmentation due au poids du liquide, de $106-101=5\,\mathrm{kPa}$ est nécessaire. Cela donne $d=\dfrac{5\,\mathrm{kPa}}{10\,\mathrm{kPa/m}}=0.50\,\mathrm m$, donc la surface B est $0.50\,\mathrm m$ plus élevée que la surface A.

Pour déterminer la distance entre chaque surface déplacée d’un niveau initial commun, il faut aussi un équilibre de volume. La section transversale d’une branche est la zone de sa coupe horizontale. Le volume d’eau qui laisse la branche A est la section transversale de A fois la chute de A, et il est égal au volume qui entre dans B, c’est-à-dire la section transversale de B fois la montée de B. Si la section transversale de A est deux fois plus grande que celle de B, B augmente donc deux fois plus loin que la chute de A.

La hausse et la baisse s’ajoutent à la différence de niveau finale. Si $x$ est la chute de A, la hausse de B est $2x$ et

$$
\begin{aligned}
x+2x&=0.50\,\mathrm m\\[6pt]
3x&=0.50\,\mathrm m\\[6pt]
x&=\frac{0.50}{3}\,\mathrm m\approx0.17\,\mathrm m
\end{aligned}
$$

Le symbole $\approx$ est «environ égal à». A tombe donc d’environ $0.17\,\mathrm m$ et B augmente d’environ $0.33\,\mathrm m$.

::grafico{assi=0 uguale=1 poligoni="0,0.7 1.4,0.7 1.4,0.35 2.5,0.35 2.5,1.2 3.2,1.2 3.2,0 0,0" linee="0,1.8 0,0 3.2,0 3.2,1.8;1.4,1.8 1.4,0.35 2.5,0.35 2.5,1.8;0,0.7 1.4,0.7;2.5,1.2 3.2,1.2" segmenti="1.4,0.7,2.85,0.7;2.2,1.2,2.5,1.2;2.2,0.7,2.2,1.2" etichette="0.08,1.5,A 106 kPa;2.1,1.95,B 101 kPa;1.49,0.97,0.50 m" xmin=-0.35 xmax=3.8 ymin=-0.24 ymax=2.25 titolo="La pression plus élevée diminue la surface A. Dans la branche B, les pressions sont comparées à 0,50 m sous sa surface."}
:::

## Couches superposées

:::osservazione{#strati titolo="Additionner les contributions hydrostatiques"}
Lorsque deux liquides immiscibles sont dans le même récipient, le moins dense reste sur le dessus et forme une couche. Chaque couche uniforme, de masse volumique $\rho_i$ et d’épaisseur $h_i$, contribue à la pression $\rho_i g h_i$. L’index $i$ est le numéro du calque, $1$ pour le premier depuis le haut, $2$ pour le second. À partir de la surface et en descendant, les augmentations sont additionnées au point requis.

Un récipient contient $0.5\,\mathrm m$ d’huile de masse volumique $800\,\mathrm{kg/m^3}$ au-dessus de $1\,\mathrm m$ d’eau, avec $g=10\,\mathrm{N/kg}$.

$$
\begin{aligned}
\text{huile}\quad &800\cdot10\cdot0.5\,\mathrm{Pa}=4000\,\mathrm{Pa}=4\,\mathrm{kPa}\\[6pt]
\text{eau}\quad &1000\cdot10\cdot1\,\mathrm{Pa}=10\,000\,\mathrm{Pa}=10\,\mathrm{kPa}
\end{aligned}
$$

Le fond est donc $4+10=14\,\mathrm{kPa}$ au-dessus de la pression de surface, pris comme référence.

La tension de surface est la résistance que la surface d’un liquide offre à être déformée. À l’interface plate entre deux liquides au repos, négligeant la tension de surface, la pression est continue, c’est-à-dire qu’elle a la même valeur juste au-dessus et juste au-dessous de l’interface. Dans l’exemple, il s’agit de $4\,\mathrm{kPa}$ des deux côtés. La pente du graphique de pression contre profondeur change, car la pression augmente plus rapidement dans la couche plus dense, avec $8\,\mathrm{kPa/m}$ dans l’huile et $10\,\mathrm{kPa/m}$ dans l’eau. La partie la plus raide de la figure représente l’eau.
:::

::grafico{linee="0,0 0.5,4 1.5,14" punti="0.5,4,pieno,I;1.5,14,pieno,B" nomi="h (m),Δp (kPa)" xmin=0 xmax=1.65 ymin=0 ymax=16 titolo="I représente l’interface entre l’huile et l’eau. La pression est continue et sa pente augmente dans l’eau"}

:::esempio{#spessori-da-pressione titolo="Déterminer les épaisseurs de deux couches à partir d’une seule mesure"}
Un récipient contient des couches d’huile et d’eau d’une épaisseur totale de $1.50\,\mathrm m$. La pression au fond dépasse la pression de surface de $13.2\,\mathrm{kPa}$. Le gradient dans l’huile est $8\,\mathrm{kPa/m}$ et celui dans l’eau est $10\,\mathrm{kPa/m}$.

Soit $x$ soit l’épaisseur de l’huile en mètres. Les deux épaisseurs s’additionnent à $1.50\,\mathrm m$, de sorte que l’épaisseur de l’eau est $1.50-x$. La contribution de l’huile est $8x$ et celle de l’eau est $10(1.50-x)$, tous deux en kilopascals. Leur somme est l’augmentation mesurée.

$$
\begin{aligned}
8x+10(1.50-x)&=13.2\\
8x+15.0-10x&=13.2\\
15.0-2x&=13.2 \\
2x&=1.8\\
x&=0.90.
\end{aligned}
$$

La couche d’huile est épaisse $0.90\,\mathrm m$ et la couche d’eau est épaisse $1.50-0.90=0.60\,\mathrm m$. Leurs contributions sont $8\cdot0.90=7.2\,\mathrm{kPa}$ et $10\cdot0.60=6.0\,\mathrm{kPa}$.

Un récipient contenant seulement de l’huile donnerait $8\cdot1.50=12.0\,\mathrm{kPa}$, alors qu’un contenant seulement de l’eau donnerait $10\cdot1.50=15.0\,\mathrm{kPa}$. La lecture de $13.2\,\mathrm{kPa}$ se situe entre ces deux valeurs, et cette comparaison est faite avant de résoudre l’équation. Une lecture au-dessous de $12.0$ ou au-dessus de $15.0\,\mathrm{kPa}$ ne serait pas obtenue avec deux épaisseurs positives. Les deux valeurs de fin de série correspondent au cas où l’une des deux couches est absente.

Dans le graphique, les deux cercles ouverts sont les valeurs $12.0$ et $15.0\,\mathrm{kPa}$ des liquides uniques.

::grafico{linee="0,0 0.9,7.2 1.5,13.2" f="8*x;10*x" legenda="\text{Huile seulement};\text{Eau seulement}" xmin=0 xmax=1.6 ymin=0 ymax=16.5 nomi="h (m),Δp (kPa)" punti="0.9,7.2,pieno,I;1.5,12,vuoto;1.5,13.2,pieno;1.5,15,vuoto" titolo="La droite à la pièce suit d’abord la droite d’huile et se plie à I. Au bas, le résultat se situe entre les deux valeurs monoliquides."}
:::

## Manomètres et baromètres

:::osservazione{#manometri titolo="Colonnes mesurant la pression"}
Un **manomètre** est un instrument qui mesure une différence de pression. Le manomètre U-tube est un tube courbé en forme de U qui contient un liquide. Chacun des deux bras est en contact avec un gaz. La différence de niveau entre les deux surfaces liquides est écrite $\Delta h$.

Si le liquide est uniforme et que le gaz a une masse volumique négligeable, c’est-à-dire si petite que le poids du gaz ne compte pas, la différence de niveau entre les surfaces donne la norme de la différence de pression, qui est $\rho g\Delta h$. Le côté avec la surface inférieure a la pression plus élevée. Au niveau de la surface inférieure, en effet, les pressions dans les deux bras sont égales. Dans un bras, il n’y a que la pression du premier gaz, dans l’autre la pression du second gaz plus celle de la colonne liquide de hauteur $\Delta h$. Le premier gaz a donc une pression plus élevée de $\rho g\Delta h$.

Avec l’eau, $g=10\,\mathrm{N/kg}$, et une différence de niveau de $12\,\mathrm{cm}=0.12\,\mathrm m$, la norme est $1000\cdot10\cdot0.12\,\mathrm{Pa}=1200\,\mathrm{Pa}$.

Un **baromètre** est un instrument qui mesure la pression atmosphérique. C’est un tube fermé au sommet, rempli de liquide et retourné vers le bas dans un réservoir du même liquide. Le liquide tombe dans le tube à une hauteur $h$ au-dessus de la surface du réservoir, et un espace presque vide reste au-dessus de la colonne. Dans un baromètre idéal, la pression au-dessus de la colonne est négligeable par rapport à la pression atmosphérique. Par la loi hydrostatique avec $p_0=0$, la hauteur $h$ satisfait

$$
p_{\mathrm{atm}}=\rho gh.
$$

À pression égale, un liquide plus dense nécessite une colonne plus courte. Avec $p_{\mathrm{atm}}=100\,\mathrm{kPa}$ et $g=10\,\mathrm{N/kg}$, l’eau donne une colonne de $10\,\mathrm m$. Le mercure, un métal liquide de masse volumique $13\,600\,\mathrm{kg/m^3}$, donne $h=\dfrac{100\,000}{13\,600\cdot10}\,\mathrm m\approx0.74\,\mathrm m$.

Un fluide moins dense donne une différence de niveau plus grande pour la même différence de pression. Dans le manomètre, la différence de $1200\,\mathrm{Pa}$ produit $12\,\mathrm{cm}$ avec de l’eau et $\dfrac{1200}{800\cdot10}\,\mathrm m=0.15\,\mathrm m=15\,\mathrm{cm}$ avec une huile de masse volumique $800\,\mathrm{kg/m^3}$. La plage de mesure de l’instrument change en conséquence, c’est-à-dire l’intervalle de pression qu’un tube de longueur donnée est capable de mesurer.
:::

:::esempio{#barometro-pressione-residua titolo="Pression résiduelle dans un baromètre"}
Un baromètre contient un liquide de masse volumique $12\,500\,\mathrm{kg/m^3}$, et $g=10\,\mathrm{N/kg}$ est utilisé. Certains gaz, appelés gaz résiduels, sont laissés en haut de la colonne, avec une pression absolue de $3\,\mathrm{kPa}$. La colonne est haute de $0.80\,\mathrm m$.

Le calcul commence par la pression en haut et se dirige vers la surface du réservoir. L’augmentation hydrostatique est de

$$
\rho gh=12\,500\cdot10\cdot0.80\,\mathrm{Pa}=100\,000\,\mathrm{Pa}=100\,\mathrm{kPa}.
$$

Au niveau de la surface du réservoir, la pression dans le tube est donc $3+100=103\,\mathrm{kPa}$. Au même niveau, à l’extérieur du tube, le liquide est en contact avec l’atmosphère. Les deux pressions sont à la même altitude dans le même liquide, donc elles sont égales, et la pression atmosphérique est $103\,\mathrm{kPa}$.

Un calcul qui supposait un vide en haut utiliserait $p_{\mathrm{atm}}=\rho gh$ et attribuerait à l’atmosphère seulement la $100\,\mathrm{kPa}$ de la colonne, une valeur inférieure à la vraie par $3\,\mathrm{kPa}$. À la même pression atmosphérique, en effet, le gaz en haut pousse la colonne vers le bas et réduit la hauteur du liquide que l’atmosphère supporte.

Dans l’équation $h$, la hauteur verticale de la colonne est égale à celle du tube incliné. Dans des mesures très précises, la pression en haut est évaluée à la température à laquelle la mesure est effectuée, puisque la vapeur du liquide, c’est-à-dire la partie du liquide devenue un gaz, contribue également à cette pression.

::grafico{f="125*x;3+125*x" legenda="\text{Vide au sommet};\text{Gaz résiduel}" xmin=0 xmax=1 ymin=0 ymax=132 nomi="h (m),p (kPa)" punti="0.8,100,vuoto;0.8,103,pieno" segmenti="0.8,0,0.8,100;0.65,100,0.8,100;0.8,103,0.82,122" etichette="0.52,101,100 kPa;0.83,125,103 kPa" titolo="À 0,80 m, l’atmosphère est à 103 kPa avec des gaz résiduels. La droite commençant par le vide donnerait 100 kPa."}
:::
