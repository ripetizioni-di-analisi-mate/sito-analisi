---
titolo: "Mouvement rectiligne uniforme et représentations graphiques"
sommario: "Calculer des positions et des vitesses sur une droite, déterminer l’instant où deux mobiles se rencontrent et interpréter les graphiques du mouvement."
---

## Position et déplacement

:::definizione{#posizione titolo="Décrire la position d’un objet"}
Pour décrire un mouvement le long d’une route rectiligne, il faut faire trois choix.
- une **origine**, c’est-à-dire un point de la route à partir duquel on mesure les distances,
- un **sens positif**, c’est-à-dire l’un des deux sens de déplacement, indiqué par une flèche,
- une unité de longueur, généralement le mètre ($\mathrm m$).

La route ainsi munie d’une origine, d’un sens et d’une unité forme un **axe**. Ces trois choix définissent le **référentiel**. La **position** $x$ d’un objet est sa **coordonnée** sur cet axe. Ce nombre algébrique indique à quelle distance en mètres l’objet se trouve de l’origine et de quel côté. Par exemple, $x=5\,\mathrm m$ est un point $5$ mètres de l’origine dans la direction positive. Une coordonnée négative, telle que $x=-3\,\mathrm m$, place l’objet sur le côté de l’origine en face de la direction positive.

La **loi horaire** associe une position à chaque valeur du **temps** $t$, c’est-à-dire à chaque indication de l’horloge, exprimée en secondes ($\mathrm s$). La position en un seul temps ne indique pas dans quelle direction l’objet se déplace. La direction du mouvement est trouvée en comparant les positions à deux ou plusieurs reprises, ou à partir de la vitesse, si elle est connue. Un objet à $-4\,\mathrm m$, par exemple, peut se déplacer vers $-1\,\mathrm m$ ou vers $-7\,\mathrm m$.
:::

:::definizione{#distanza titolo="Déplacement et distance parcourue"}
Sur un intervalle de temps, le **déplacement** est
$$
\Delta x=x_f-x_i,
$$
où $x_i$ est la position initiale et $x_f$ la position finale (les sous-titres $i$ et $f$ sont « initial » et « final »). Le symbole $\Delta$ est le delta grec de la lettre capitale ; placé avant une quantité, il indique la différence entre la valeur finale et la valeur initiale. Le déplacement est positif lorsque la coordonnée finale est supérieure à la coordonnée initiale et négative lorsqu’elle est plus petite.

Le déplacement dépend du référentiel de deux façons.
- Si l’origine est déplacée le long de l’axe, les deux coordonnées changent de la même quantité, de sorte que leur différence est inchangée.
- Si la direction de l’axe est inversée, chaque coordonnée change de signe, de sorte que le déplacement change de signe aussi.

La **distance parcourue** est la longueur du chemin, c’est-à-dire combien de mètres l’objet a effectivement couvert ; il est toujours positif ou zéro. Si l’objet se déplace dans la même direction, la distance est $|\Delta x|$. Les barres verticales indiquent la **valeur absolue** (ou **norme**), c’est-à-dire le nombre pris sans son signe : $|-12|=12$. Lorsque l’objet se retourne, le chemin est divisé en jambes parcourues dans une seule direction, et la distance est la somme des longueurs des jambes. Dans le déplacement, par contre, les jambes dans des directions opposées comptent avec des signes opposés.
:::

:::esempio{titolo="Une livraison avec un retour en arrière"}
Un messager commence à $x_i=-2\,\mathrm{m}$, atteint $x=6\,\mathrm{m}$ et retourne à $x_f=1\,\mathrm{m}$. La première jambe couvre $6-(-2)=8\,\mathrm{m}$ et la seconde $6-1=5\,\mathrm{m}$. Le déplacement total est
$$
\Delta x=x_f-x_i=1-(-2)=3\,\mathrm{m},
$$
alors que la distance parcourue est $8+5=13\,\mathrm{m}$. Le déplacement est également obtenu en ajoutant les contributions des deux jambes avec leurs signes : la jambe extérieure compte $+8\,\mathrm m$, la jambe de retour $1-6=-5\,\mathrm{m}$ et $8+(-5)=3\,\mathrm m$. En passant de $-2\,\mathrm{m}$ à $1\,\mathrm{m}$, le messager traverse également l’origine. La position finale est d’un mètre de l’origine, tandis que la distance parcourue dépend de la séquence complète des jambes.

Le graphique a du temps sur l’axe horizontal et de la position sur l’axe vertical, avec deux secondes pour chaque jambe : la droite monte de P à Q et tombe de Q à R.

::grafico{f="(-2+4*x)*(x<=2)+(11-2.5*x)*(x>2)" xmin=0 xmax=4 ymin=-3 ymax=7 punti="0,-2,pieno;2,6,pieno,Q;4,1,pieno,R" etichette="0.15,-2.25,P" nomi="t (s),x (m)" titolo="La position passe de −2 m à 6 m sur la première jambe et tombe à 1 m sur la seconde."}
:::

:::esempio{titolo="Positions négatives mesurées à partir de la même origine"}
Sur une piste, un chariot voyage de $-18\,\mathrm m$ à $-6\,\mathrm m$ sans inverser la direction. Le déplacement est la différence entre la lecture finale et la lecture initiale :
$$
\Delta x=-6-(-18)=-6+18=12\,\mathrm m.
$$
Le déplacement est positif, donc le chariot se déplace dans la direction positive, même s’il reste du côté négatif de l’origine.

Maintenant l’origine est déplacée $4\,\mathrm m$ dans la direction positive, sans changer la direction de l’axe. Chaque point est $4\,\mathrm m$ plus loin en ce qui concerne la nouvelle origine, donc $4\,\mathrm m$ est soustrait de chaque lecture : les deux lectures deviennent $-18-4=-22\,\mathrm m$ et $-6-4=-10\,\mathrm m$. Leur différence est de $-10-(-22)=12\,\mathrm m$, car la même correction a été soustraite des deux. Le déplacement dépend donc du mouvement du chariot et non de l’endroit où l’origine est placée.
:::

## Vitesse moyenne et unités

:::definizione{#velocita titolo="Changement de position par unité de temps"}
La **vitesse moyenne** est le déplacement divisé par le temps nécessaire. Entre deux fois $t_i<t_f$ c’est
$$
v_m=\frac{x_f-x_i}{t_f-t_i}=\frac{\Delta x}{\Delta t},
$$
où $\Delta t=t_f-t_i$ est la durée de l’intervalle et le sous-script $m$ représente la « moyenne ». Si un objet passe de $20\,\mathrm m$ à $8\,\mathrm m$ dans $4\,\mathrm s$, alors
$$
v_m=\frac{8-20}{4}\,\mathrm{m/s}=\frac{-12}{4}\,\mathrm{m/s}=-3\,\mathrm{m/s}.
$$
La durée est positive, donc $v_m$ a le même signe que le déplacement. Par conséquent, une vitesse moyenne négative signifie que la position finale est plus petite que la position initiale. La vitesse moyenne concerne l’intervalle entier et ne dit pas comment l’objet s’est déplacé à l’intérieur.

La **vitesse scalaire** est la norme du vecteur vitesse. Elle indique la distance parcourue par seconde, quel que soit le sens du mouvement. La **vitesse scalaire moyenne** est la distance totale parcourue divisée par la durée du trajet. La distance parcourue vaut au moins $|\Delta x|$. La vitesse scalaire moyenne est donc supérieure ou égale à $|v_m|$. Lors d’un aller-retour, le déplacement est nul, donc le vecteur vitesse moyenne est nul. La vitesse scalaire moyenne reste positive dès que la distance parcourue est non nulle.
:::

:::esempio{titolo="Rapports calculés pour une même durée"}
Une personne s’éloigne de $60\,\mathrm{m}$ en $20\,\mathrm{s}$, s’arrête pour $10\,\mathrm{s}$ et retourne en $30\,\mathrm{s}$. La durée totale est de $20+10+30=60\,\mathrm{s}$. La personne retourne au point de départ, donc le déplacement total est zéro et $v_m=0$. La distance parcourue est $60+60=120\,\mathrm{m}$ et la vitesse moyenne est
$$
\frac{120\,\mathrm m}{60\,\mathrm s}=2\,\mathrm{m/s}.
$$
L’arrêt fait partie de l’intervalle demandé, donc son nombre de $10\,\mathrm s$ vers la durée. À l’exclusion de cette dernière, il y aurait une autre question sur les seules périodes de mouvement.

Dans le graphique, la position monte à A, reste à $60\,\mathrm m$ entre A et B pendant le stop et retourne à zéro à C.

::grafico{linee="0,0 20,60 30,60 60,0" xmin=0 xmax=64 ymin=-7 ymax=67 punti="0,0,pieno;20,60,pieno,A;30,60,pieno,B;60,0,pieno" etichette="59,7,C" nomi="t (s),x (m)" titolo="Le déplacement total est nul. L’arrêt est le segment horizontal de A à B."}
:::

:::osservazione{#conversione titolo="Conversion mètres par seconde et kilomètres par heure"}
Le **Système international** des unités (abrévié **SI**) est l’ensemble des unités utilisées en physique : le mètre pour les longueurs et le second pour les temps. L’unité de vitesse SI est donc le mètre par seconde ($\mathrm{m/s}$). Sur les routes, le kilomètre par heure ($\mathrm{km/h}$) est utilisé, c’est-à-dire les kilomètres couverts en une heure. Pour convertir, la longueur du numérateur et le temps du dénominateur sont modifiés :
$$
54\,\frac{\mathrm{km}}{\mathrm{h}}
=\frac{54\cdot1000\,\mathrm{m}}{3600\,\mathrm{s}}
=15\,\mathrm{m/s}.
$$
Un kilomètre est $1000\,\mathrm{m}$ et une heure est $3600\,\mathrm{s}$, donc la conversion de kilomètres par heure en mètres par seconde est la même que le multiplicateur par $\dfrac{1000}{3600}$, c’est-à-dire la division de la valeur numérique par $\dfrac{3600}{1000}=3.6$. La conversion inverse, de mètres par seconde à kilomètres par heure, se fait en multipliant par $3.6$ : par exemple $12\,\mathrm{m/s}=12\cdot3.6\,\mathrm{km/h}=43.2\,\mathrm{km/h}$. Le nombre de kilomètres par heure est toujours plus grand, car le kilomètre par heure est une unité plus petite : $1\,\mathrm{km/h}$ correspond à $\dfrac{1}{3.6}\,\mathrm{m/s}$.

Les deux valeurs décrivent la même vitesse. Ceci est vérifié en calculant la distance couverte en même temps. À $54\,\mathrm{km/h}$, en une minute, qui est $\dfrac{1}{60}$ d’une heure, la distance parcourue est $\dfrac{54}{60}\,\mathrm{km}=0.9\,\mathrm{km}$. À $15\,\mathrm{m/s}$, dans $60\,\mathrm{s}$, la distance parcourue est $15\cdot60=900\,\mathrm{m}$, soit la même distance.
:::

:::osservazione{titolo="Mesures compatibles avec une gamme de vitesses"}
Un **photogate** est un capteur qui enregistre lorsqu’un objet passe un point. Deux photogates donnent des positions de $8\,\mathrm m$ et $18\,\mathrm m$ séparées par $2\,\mathrm s$. Chaque position peut différer de sa valeur réelle au maximum de $1\,\mathrm m$, alors que la durée est considérée comme exacte. La première position véritable est donc entre $7$ et $9\,\mathrm m$, et la seconde entre $17$ et $19\,\mathrm m$.
- Le plus petit déplacement est obtenu avec la deuxième position aussi petite que possible et la première aussi grande que possible : $17-9=8\,\mathrm m$.
- Le déplacement le plus important est obtenu de l’autre côté : $19-7=12\,\mathrm m$.

En divisant par la même durée de $2\,\mathrm s$, on obtient une vitesse moyenne comprise entre $\dfrac{8}{2}=4\,\mathrm{m/s}$ et $\dfrac{12}{2}=6\,\mathrm{m/s}$. La valeur centrale $\dfrac{18-8}{2}=5\,\mathrm{m/s}$, en soi, ne montre pas à quel point la vitesse peut varier.

Ce calcul tient parce que les deux lectures sont indépendantes, de sorte qu’elles peuvent se trouver aux paramètres indiqués en même temps. Si au contraire les deux étaient erronés par la même erreur fixe, par exemple parce que la bande de mesure était posée avec son zéro décalé (une erreur zéro), cette erreur annulerait dans la différence. Pour établir l’intervalle de vitesse, l’incertitude de chaque lecture est donc distinguée d’une erreur partagée par les deux mesures.

Dans le graphique, les deux barres verticales sont les intervalles $[7,9]$ et $[17,19]$ ; les trois droites à travers eux ont des pentes $4$, $5$ et $6\,\mathrm{m/s}$.

::grafico{f="4*x+9;5*x+8;6*x+7" xmin=0 xmax=2.4 ymin=4 ymax=22 linee="0,7 0,9;2,17 2,19" punti="0,8,pieno;2,18,pieno" etichette="0.12,11,[7, 9];1.75,21,[17, 19]" nomi="t (s),x (m)" titolo="Les deux intervalles de mesure permettent des pentes moyennes de 4 à 6 m/s."}
:::

## Équation horaire du mouvement uniforme

::::teorema{#uniforme titolo="Position à vitesse constante"}
Le **mouvement rectiligne uniforme** est le mouvement le long d’une droite à vitesse constante. La vitesse $v$ est prise avec son signal, c’est-à-dire comme la **composante** le long de l’axe : elle est positive si l’objet se déplace dans la direction positive et négative dans la direction opposée. Si l’objet est à la position $x_0$ au moment initial $t_0$ (l’inscription $0$ marque les valeurs initiales), alors tout au long de l’intervalle dans lequel la vitesse reste constante
$$
x(t)=x_0+v(t-t_0).
$$
Dans cette équation :
- $t-t_0$ est le temps écoulé depuis l’heure initiale ;
- $v(t-t_0)$ est le déplacement effectué à cette époque ;
- l’ajout du déplacement à $x_0$ donne la coordonnée au temps $t$.

Par exemple, un chariot qui commence à $3\,\mathrm m$ se déplaçant à $3\,\mathrm{m/s}$ est à $3+3\cdot2=9\,\mathrm m$ après $2\,\mathrm s$. L’objet fait des déplacements égaux en intervalles de durée égale ; si au contraire des déplacements différents sont mesurés en deux intervalles de durée égale, le mouvement n’est pas uniforme. Si $t_0=0$, l’équation devient $x(t)=x_0+vt$.

La même équation donne la durée d’un voyage. Le déplacement est $\Delta x=v\,\Delta t$ ; la division des deux côtés de l’égalité par $v$ donne $\Delta t=\dfrac{\Delta x}{v}$ ; pour un voyage de longueur $d$ parcouru à la vitesse $u$, la durée est $\dfrac{d}{u}$. Un cycliste qui couvre $180\,\mathrm m$ à $6\,\mathrm{m/s}$ prend $\dfrac{180}{6}\,\mathrm s=30\,\mathrm s$.

:::dimostrazione
Sur l’intervalle de $t_0$ à $t$, la vitesse est constante, donc elle est égale à la vitesse moyenne sur cet intervalle. Pour $t>t_0$, la définition de la vitesse moyenne donne
$$
v=\frac{x(t)-x_0}{t-t_0}.
$$
Les deux côtés, c’est-à-dire les deux expressions à gauche et à droite du signe égal, sont multipliés par $t-t_0$, donnant $v(t-t_0)=x(t)-x_0$. Ensuite, $x_0$ est ajouté aux deux côtés, donnant $x(t)=x_0+v(t-t_0)$. À $t=t_0$, l’équation donne $x(t_0)=x_0+v\cdot0=x_0$, comme l’exige la condition initiale.
:::
::::

:::esempio{titolo="Un objet traversant l’origine"}
Un chariot commence à $x_0=6\,\mathrm{m}$ avec $v=-2\,\mathrm{m/s}$ à $t_0=0$. Sa position en mètres, avec $t$ en secondes, est
$$
x(t)=6-2t.
$$
Le chariot traverse l’origine lorsque sa position est zéro. Le paramètre $6-2t=0$ donne $2t=6$, donc $t=3\,\mathrm{s}$. Au bout de $5\,\mathrm{s}$, le chariot se trouve en $6-2\cdot5=-4\,\mathrm{m}$. Le point de passage zéro concerne la position, alors que la vitesse est toujours $-2\,\mathrm{m/s}$ à cet instant.

Dans le graphique, la droite commence à A, atteint la position zéro à Z et se termine à B.

::grafico{f="6-2*x" xmin=0 xmax=6 ymin=-8 ymax=8 punti="0,6,pieno,A;3,0,pieno,Z;5,-4,pieno,B" nomi="t (s),x (m)" titolo="La droite franchit la position zéro à Z et continue avec la même pente."}
:::

:::esempio{titolo="Un chronomètre qui indique déjà cinq secondes"}
Une barrière lumineuse détecte l’objet à $x_0=4\,\mathrm{m}$ lorsque l’horloge lit $t_0=5\,\mathrm{s}$. La vitesse est $3\,\mathrm{m/s}$. À $t=9\,\mathrm{s}$, $9-5=4$ secondes se sont écoulées depuis la détection, donc
$$
x(9)=4+3\cdot(9-5)=4+3\cdot4=16,
$$
en mètres. La somme $4+3\cdot9=31$ compterait également la $5\,\mathrm s$ avant $t_0$, alors que $4\,\mathrm{m}$ est exactement la position enregistrée à $5\,\mathrm{s}$. Un contrôle rapide consiste à remplacer $t=t_0$ dans l’équation : le résultat doit être $x_0$.
:::

## Graphique de la position en fonction du temps

:::osservazione{#grafico-posizione titolo="La pente représente la vitesse"}
Le **graphique position-temps** a du temps sur l’axe horizontal (l’axe temporel) et se positionne sur l’axe vertical. Chaque point du graphique a comme coordonnée horizontale un temps et comme coordonnée verticale la position à ce moment. Le mouvement uniforme est représenté par une droite au cours de la période étudiée, car la position change de la même quantité en des temps égaux.

La **pente** de la droite est le changement vertical divisé par le changement horizontal entre deux points distincts sur lui, chacun avec son unité. Entre $(t_1,x_1)$ et $(t_2,x_2)$ il est
$$
\frac{x_2-x_1}{t_2-t_1},
$$
c’est-à-dire un déplacement divisé par une durée, mesurée en mètres par seconde ; par conséquent, la pente est la vitesse.
- Une droite ascendante indique une vitesse positive.
- Une droite de chute indique une vitesse négative.
- Une droite horizontale indique le repos, c’est-à-dire que l’objet est stationnaire.

La hauteur d’un point sur le graphique indique la position, mesurée en mètres ; la pente donne la vitesse, mesurée en mètres par seconde. Le **Intercepter** est la coordonnée verticale du point où la droite rencontre l’axe vertical, c’est-à-dire la position au temps $t=0$.

L’angle auquel la droite apparaît sur l’écran ne suffit pas à lire la vitesse, car changer l’échelle de chaque axe change l’angle apparent. La droite passant par $(0\,\mathrm s,0\,\mathrm m)$ et $(1\,\mathrm s,2\,\mathrm m)$ a une pente de $2\,\mathrm{m/s}$, qu’un mètre prenne un carré ou deux quadrillages ; dans le second dessin, la droite semble plus raide. De plus, une droite en pente indique un mouvement uniforme seulement si la position est sur l’axe vertical : sur un graphique vitesse-temps, la même droite indique une vitesse changeante.
:::

:::esempio{titolo="Lecture de la pente entre deux mesures"}
Deux points sur le graphique sont $A=(2\,\mathrm{s},7\,\mathrm{m})$ et $B=(6\,\mathrm{s},15\,\mathrm{m})$. Entre les deux lectures, le déplacement est $15-7=8\,\mathrm{m}$ et la durée est $6-2=4\,\mathrm{s}$, donc
$$
v=\frac{8\,\mathrm m}{4\,\mathrm s}=2\,\mathrm{m/s}.
$$
Si l’équation de la vitesse uniforme est déjà maintenue à $t=0$, la position à $t=0$ est trouvée en revenant à $2\,\mathrm s$ de A : $x(0)=7-2\cdot2=3$, en mètres. Cette valeur est l’ordonnée à l’origine de la droite. Si l’observation commence à $t=2\,\mathrm{s}$, la valeur obtenue pour $t=0$ est un **extrapolation**, c’est-à-dire une estimation en dehors de l’intervalle observé, et elle exige l’hypothèse que le mouvement était uniforme avant aussi.

::grafico{f="2*x+3" xmin=0 xmax=7 ymin=0 ymax=19 punti="2,7,pieno,A;6,15,pieno,B" nomi="t (s),x (m)" titolo="De A à B, le rapport entre 8 m et 4 s est de 2 m/s."}
:::

:::attenzione
Un graphique position-temps ne montre pas la forme de la route. Une droite de chute peut décrire un véhicule sur une route en palier qui se dirige vers des coordonnées décroissantes. De même, deux droites parallèles de temps-position à différentes hauteurs décrivent deux objets se déplaçant le long de la route avec la même vitesse à des positions différentes.
:::

:::esempio{titolo="Contrôle de la vitesse à l’aide de trois mesures"}
Un capteur enregistre $x=1\,\mathrm m$ à $t=1\,\mathrm s$, $x=7\,\mathrm m$ à $t=3\,\mathrm s$ et $x=10\,\mathrm m$ à $t=5\,\mathrm s$. Les vitesses moyennes dans les deux intervalles sont de
$$
\frac{7-1}{3-1}\,\mathrm{m/s}=3\,\mathrm{m/s},\qquad
\frac{10-7}{5-3}\,\mathrm{m/s}=1.5\,\mathrm{m/s}.
$$
Dans le graphique, les trois points sont A, B et C. Les pentes des segments AB et BC diffèrent, de sorte qu’une seule droite ne peut pas passer par les trois points et le mouvement n’est pas uniforme. Le segment qui rejoint les premier et dernier points est appelé le **accord** AC ; sa pente est
$$
\frac{10-1}{5-1}\,\mathrm{m/s}=\frac{9}{4}\,\mathrm{m/s}=2.25\,\mathrm{m/s},
$$
c’est-à-dire la vitesse moyenne sur toute l’observation. La pente d’un accord donne la vitesse moyenne entre deux mesures même lorsque la **vitesse instantanée**, c’est-à-dire la vitesse à chaque instant, est inconnu entre ces points.

::grafico{linee="1,1 3,7 5,10" segmenti="1,1,5,10" punti="1,1,pieno;3,7,pieno,B;5,10,pieno,C" etichette="0.8,1.75,A" xmin=0 xmax=6 ymin=0 ymax=12 nomi="t (s),x (m)" titolo="B se trouve au-dessus de l’accord AC. Les segments AB et BC ont des pentes différentes."}
:::

## Rencontre et rattrapage

:::teorema{#incontri titolo="Une même position au même instant"}
Deux objets se rencontrent s’ils occupent la même position en même temps. Par conséquent, les deux équations de position doivent être écrites avec le même référentiel et la même horloge. Si les deux s’appliquent à partir de $t=0$, avec les positions initiales $x_{A0}$, $x_{B0}$ et vitesses $v_A$, $v_B$, le temps de rencontre résout l’équation
$$
x_{A0}+v_A t=x_{B0}+v_B t.
$$
Les termes avec $t$ sont déplacés à gauche et les autres à droite, $(v_A-v_B)\,t=x_{B0}-x_{A0}$. Pour $v_A\ne v_B$, diviser par $v_A-v_B$ donne
$$
t=\frac{x_{B0}-x_{A0}}{v_A-v_B}.
$$
Le numérateur est l’**écart** initial, c’est-à-dire la différence entre les deux positions ; le dénominateur $v_A-v_B$ est la **vitesse relative**, c’est-à-dire le montant par lequel l’écart diminue chaque seconde. Pour deux objets se déplaçant l’un vers l’autre, les vitesses sont ajoutées ; pour deux objets se déplaçant dans la même direction, ils sont soustraits. Deux objets $140\,\mathrm m$ se rapprochent les uns des autres à $4$ et $3\,\mathrm{m/s}$ se rencontrent après $\dfrac{140}{4+3}\,\mathrm s=20\,\mathrm s$.

Si un objet quitte la position $x_{B0}$ au temps $t_B$, son équation est $x_B=x_{B0}+v_B(t-t_B)$ pour $t\geq t_B$. À $t=t_B$, cela donne $x_B=x_{B0}$, donc $x_{B0}$ est la coordonnée de B quand elle commence ; si B est au repos avant le début, c’est aussi sa position jusqu’à $t_B$.

Chaque équation de position ne s’applique qu’à un intervalle de temps, son **ensemble de définition**. Le résultat de l’équation doit être dans la période où les deux équations s’appliquent. Une valeur négative ne décrit une réunion avant $t=0$ que si le mouvement peut être prolongée jusqu’à cette période. Deux objets ayant la même vitesse gardent la même distance, de sorte qu’ils ne se rencontrent pas s’ils commencent à partir de points différents. S’ils commencent à la même position avec la même vitesse, leurs équations sont d’accord tout au long du mouvement et les objets restent ensemble.
:::

:::esempio{titolo="Deux objets s’approchent"}
$A$ commence à partir de $1\,\mathrm{m}$ avec la vitesse $2\,\mathrm{m/s}$ ; $B$ commence à partir de $7\,\mathrm{m}$ avec la vitesse $-1\,\mathrm{m/s}$. Au début, l’écart est de $7-1=6\,\mathrm{m}$ et il diminue de $2+1=3\,\mathrm{m}$ chaque seconde. La détermination des deux équations est égale :
$$
1+2t=7-t,\qquad 2t+t=7-1,\qquad 3t=6,\qquad t=2\,\mathrm{s}.
$$
Le point de rencontre, à partir de l’équation pour $A$, est $x=1+2\cdot2=5\,\mathrm{m}$. L’équation pour $B$ donne $7-2=5\,\mathrm m$, la même valeur.

::grafico{f="2*x+1;-x+7" xmin=0 xmax=4 ymin=0 ymax=10 punti="2,5,pieno,I" nomi="t (s),x (m)" legenda="A;B" titolo="Les droites se rencontrent à moi. Les deux objets occupent la même position à 2 s."}
:::

:::esempio{titolo="Rattrapage après un départ différé"}
$A$ laisse $x=0$ à $3\,\mathrm{m/s}$ à $t=0$. $B$ laisse le même point à $5\,\mathrm{m/s}$ à $t=4\,\mathrm{s}$. Lorsque $B$ démarre, $A$ a déjà couvert $3\cdot4=12\,\mathrm{m}$, qui est son leader. Le plomb diminue ensuite de $5-3=2\,\mathrm{m}$ chaque seconde, donc il atteint zéro $\dfrac{12}{2}=6\,\mathrm{s}$ après le démarrage de $B$. Sur l’horloge partagée, la réunion est à $t=4+6=10\,\mathrm{s}$. Les équations de position donnent $x_A=3\cdot10=30\,\mathrm{m}$ et $x_B=5\cdot(10-4)=30\,\mathrm{m}$.

::grafico{f="3*x;5*max(0,x-4)" xmin=0 xmax=12 ymin=0 ymax=41 punti="4,0,pieno,B;10,30,pieno,I" nomi="t (s),x (m)" legenda="A;B" titolo="B reste à l’origine jusqu’à 4 s. Je marque la réunion après le départ de B."}
:::

:::esempio{titolo="Deux corps à la même position à des moments différents"}
À $t=0$, deux chariots commencent aux coordonnées $0$ et $10\,\mathrm m$, avec les vitesses respectives $2$ et $3\,\mathrm{m/s}$ dans la direction positive. La première passe $x=20\,\mathrm m$ après $\dfrac{20}{2}=10\,\mathrm s$, la seconde après $\dfrac{20-10}{3}=\dfrac{10}{3}\,\mathrm s$. Tous deux passent par ce point, mais à des moments différents, de sorte qu’ils ne se rencontrent pas là. L’équation de position donne $2t=10+3t$, donc $t=-10\,\mathrm s$. Cette fois vient avant le départ, donc il appartient seulement aux extensions des droites et non à une vraie réunion. Après le début, la séparation en mètres est de $(10+3t)-2t=10+t$, donc elle pousse tout au long de l’intervalle observé.
:::

:::esempio{titolo="L’intervalle applicable dans une poursuite"}
Sur une voie, le chariot $A$ passe à l’origine à $t=0$ et maintient $3\,\mathrm{m/s}$. Le chariot $B$ attend au repos à l’origine, part à $t=2\,\mathrm{s}$ à $5\,\mathrm{m/s}$ et s’arrête sur une plateforme à $t=4\,\mathrm{s}$. Les deux équations $x_A=3t$ et $x_B=5(t-2)$, avec des positions en mètres, donnent $3t=5t-10$, donc $t=5\,\mathrm{s}$. Cette valeur utilise l’équation pour $B$ au-delà du moment où $B$ s’arrête, de sorte qu’elle ne décrit pas une réunion. En effet, $t=4\,\mathrm{s}$, $B$ est $5\cdot(4-2)=10\,\mathrm{m}$ et $A$ est déjà $3\cdot4=12\,\mathrm{m}$.

Les intervalles sont ensuite vérifiés un par un.
- De $2$ à $4\,\mathrm{s}$ l’écart $x_A-x_B$ va de $6-0=6\,\mathrm m$ à $12-10=2\,\mathrm{m}$ et diminue toujours de la même quantité chaque seconde, donc il reste positif tout au long de cet intervalle.
- Après $4\,\mathrm{s}$, $x_A$ est comparé avec la coordonnée fixe $10\,\mathrm{m}$ de $B$. L’équation $3t=10$ donne $t=\dfrac{10}{3}\,\mathrm{s}$, qui vient avant le début de l’arrêt, de sorte qu’il n’appartient pas à cet intervalle.

Les deux chariots partagent l’origine au moment initial et ne se rencontrent pas après les feuilles $B$. La vérification du domaine est répétée pour chaque intervalle, car d’un intervalle à l’autre, la pente et les équations applicables changent.

::grafico{f="3*x;5*min(max(0,x-2),2)" xmin=0 xmax=6 ymin=0 ymax=20 punti="2,0,pieno;4,10,pieno;4,12,pieno" segmenti="4,10,4,12" legenda="A;B" nomi="t (s),x (m)" titolo="Lorsque B s’arrête à 4 s, A est déjà à 2 m d’avance. Les équations appliquées après les démarrages B n’ont pas d’intersection."}
:::

## Mouvement en plusieurs étapes

:::osservazione{#tratti titolo="Un intervalle pour chaque vitesse"}
Un mouvement est **par étapes** lorsque la vitesse reste constante pendant un certain temps, puis change et reste constant pendant un autre intervalle. À chaque étape, le déplacement est la vitesse multipliée par la durée du stage ; le déplacement total est la somme des déplacements avec leurs signes. La position à la fin d’une étape est la position initiale de la prochaine étape, de sorte que sur le graphique position-temps les segments droites se rejoignent sans sauts et forment une **droite cassée**.

Sur un temps **graphique vitesse-temps**, l’axe horizontal et la vitesse sur l’axe vertical sont les suivants : chaque étape à vitesse constante est un segment horizontal. Le déplacement pour une étape correspond à la **zone signée** du rectangle entre le segment et l’axe temporel. Sa base mesure le temps et sa hauteur mesure la vitesse, donc le produit a l’unité $\mathrm{m/s}\cdot\mathrm s=\mathrm m$, c’est-à-dire une longueur. Un rectangle en dessous de l’axe temporel correspond à une vitesse négative et donne un déplacement négatif. Pour trouver la distance parcourue, les zones sont plutôt ajoutées sans leurs signes, c’est-à-dire leur norme.
:::

:::esempio{titolo="Deux rectangles au-dessus et au-dessous de l’axe"}
Un véhicule maintient $v_1=4\,\mathrm{m/s}$ pour $3\,\mathrm{s}$ puis $v_2=-2\,\mathrm{m/s}$ pour $4\,\mathrm{s}$. Les deux contributions sont :
$$
\Delta x_1=4\cdot3=12\,\mathrm{m},\qquad \Delta x_2=(-2)\cdot4=-8\,\mathrm{m},
$$
donc le déplacement total est $\Delta x=12+(-8)=4\,\mathrm{m}$. La distance parcourue est $12+8=20\,\mathrm{m}$. La durée totale est de $3+4=7\,\mathrm{s}$, donc la vitesse moyenne est de $\dfrac{4}{7}\,\mathrm{m/s}$ et la vitesse moyenne est de $\dfrac{20}{7}\,\mathrm{m/s}$. La vitesse moyenne est positive, comme le déplacement total.

::grafico{linee="0,4 3,4;3,-2 7,-2" segmenti="3,0,3,4;3,0,3,-2;7,0,7,-2" etichette="1,2.15,+12 m;4.6,-1.23,−8 m" xmin=0 xmax=7 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="Le premier rectangle a une superficie de +12 m. La seconde contribue à −8 m."}
:::

:::osservazione{#media-tratti titolo="Moyenne sur des distances égales ou des temps égaux"}
Pour le mouvement en deux étapes, la moyenne est toujours le déplacement total (ou la distance) divisé par la durée totale. Deux cas particuliers ont leur propre formule.

**Étapes de durée égale.** Que $\tau$ (la lettre grecque tau) soit la durée commune et $v_1$, $v_2$ les vitesses signées. Le déplacement total est de $v_1\tau+v_2\tau$ et la durée totale est de $2\tau$, donc
$$
v_m=\frac{v_1\tau+v_2\tau}{2\tau}=\frac{(v_1+v_2)\,\tau}{2\tau}=\frac{v_1+v_2}{2}.
$$
Dans ce cas, la vitesse moyenne est la moyenne arithmétique des deux vitesses : pour $6\,\mathrm{m/s}$ et $-2\,\mathrm{m/s}$, elle est $\dfrac{6+(-2)}{2}=2\,\mathrm{m/s}$.

**Étapes de longueur égale.** Laisser $d$ être la longueur commune et $u_1$, $u_2$ les vitesses, les deux positifs. Puisque la durée est égale à la distance divisée par la vitesse, les durées des étapes sont $\dfrac{d}{u_1}$ et $\dfrac{d}{u_2}$. La vitesse moyenne est la distance totale $2d$ divisée par la somme des durées :
$$
\frac{2d}{\frac{d}{u_1}+\frac{d}{u_2}}
=\frac{2u_1u_2}{u_1+u_2}.
$$
La deuxième étape est obtenue en écrivant le dénominateur comme $\dfrac{d\,u_2+d\,u_1}{u_1u_2}$ et en annulant $d$. Pour deux étapes $100\,\mathrm{m}$ parcourues à $2$ et $4\,\mathrm{m/s}$, la première prend $\dfrac{100}{2}=50\,\mathrm{s}$ et la seconde $\dfrac{100}{4}=25\,\mathrm{s}$. La vitesse moyenne est de
$$
\frac{200\,\mathrm m}{75\,\mathrm s}=\frac{8}{3}\,\mathrm{m/s}\approx2.67\,\mathrm{m/s},
$$
et la formule donne la même valeur, $\dfrac{2\cdot2\cdot4}{2+4}=\dfrac{16}{6}=\dfrac{8}{3}$. Le résultat est plus proche de $2\,\mathrm{m/s}$ que de $4\,\mathrm{m/s}$, car $50$ des $75$ secondes, c’est-à-dire les deux tiers du temps, sont passés à $2\,\mathrm{m/s}$. Sur des distances égales, la vitesse moyenne est donc inférieure à la moyenne arithmétique $\dfrac{2+4}{2}=3\,\mathrm{m/s}$.

Lorsque la vitesse moyenne $u_m$ et l’une des deux vitesses sont connues, l’autre se trouve à partir de la **réciproques** (la réciproque d’un nombre $a$ est $\dfrac{1}{a}$). L’égalité entre les durées, $\dfrac{2d}{u_m}=\dfrac{d}{u_1}+\dfrac{d}{u_2}$, est divisée par $d$, donnant $\dfrac{2}{u_m}=\dfrac{1}{u_1}+\dfrac{1}{u_2}$. La soustraction de $\dfrac{1}{u_1}$ des deux côtés donne
$$
\frac{1}{u_2}=\frac{2}{u_m}-\frac{1}{u_1}.
$$
Avec $u_1=8\,\mathrm{m/s}$ et $u_m=6\,\mathrm{m/s}$, cela donne $\dfrac{1}{u_2}=\dfrac{2}{6}-\dfrac{1}{8}=\dfrac{8}{24}-\dfrac{3}{24}=\dfrac{5}{24}\,\mathrm{s/m}$, donc $u_2=\dfrac{24}{5}\,\mathrm{m/s}=4.8\,\mathrm{m/s}$.
:::

:::esempio{titolo="Inclure un arrêt à un feu de circulation dans la vitesse moyenne"}
Un cycliste voyage pour $40\,\mathrm s$ à $5\,\mathrm{m/s}$, s’arrête pour $10\,\mathrm s$, puis continue dans la même direction pour $20\,\mathrm s$ à $2\,\mathrm{m/s}$. Les déplacements des trois étapes sont $5\cdot40=200\,\mathrm m$, $0\,\mathrm m$ et $2\cdot20=40\,\mathrm m$, de sorte que le déplacement total est $200+0+40=240\,\mathrm m$. La durée de l’observation est $40+10+20=70\,\mathrm s$ et la vitesse moyenne est de
$$
v_m=\frac{240}{70}\,\mathrm{m/s}=\frac{24}{7}\,\mathrm{m/s}.
$$
L’arrêt compte vers la durée car il tombe dans l’intervalle demandé. La division par le $60\,\mathrm s$ du temps de déplacement seul donnerait $\dfrac{240}{60}=4\,\mathrm{m/s}$, qui est la moyenne sur le temps de déplacement et répond à une autre question.

La table indique la position à chaque fois que le mouvement change. De $40$ à $50\,\mathrm s$ deux lignes consécutives ont la même position, $200\,\mathrm m$ : pendant l’arrêt, la durée augmente de dix secondes alors que le changement de coordonnées est nul. Sur le graphique, le point d’arrêt est le segment horizontal entre deux sections montantes, et la position finale $240\,\mathrm m$ résulte de l’ajout des deux sections montantes.

| Heure(s) | Position (m) |
| ---: | ---: |
| 0 | 0 |
| 40 | 200 |
| 50 | 200 |
| 70 | 240 |

::grafico{linee="0,0 40,200 50,200 70,240" xmin=0 xmax=74 ymin=0 ymax=260 punti="0,0,pieno;40,200,pieno;50,200,pieno;70,240,pieno" etichette="41,206,200 m" nomi="t (s),x (m)" titolo="La position est constante de 40 à 50 s. La dernière section a une pente de 2 m/s."}
:::
