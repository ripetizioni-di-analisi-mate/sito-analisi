---
titolo: "Probabilité"
sommario: "Calculer des probabilités à partir de lancers de dés ou de pièces et de tirages de cartes ou de boules dans une urne. Appliquer les règles d’addition et de multiplication, utiliser l’événement contraire et étudier les tirages avec ou sans remise. Relier probabilités conditionnelles, dénombrement, fréquences et pourcentages."
---

## Expériences aléatoires et événements

:::definizione{#esperimento-aleatorio titolo="Expériences aléatoires et univers des possibles"}
Une **expérience aléatoire** est une expérience dont on ne peut pas prévoir avec certitude le résultat, comme lancer un dé ou une pièce, ou tirer une boule dans une urne. L’ensemble des issues possibles s’appelle l’**univers des possibles** et se note $\Omega$. Lors du lancer d’un dé à six faces,
$$
\Omega = \{1, 2, 3, 4, 5, 6\},
$$
tandis que pour une pièce, $\Omega = \{T, C\}$, où $T$ désigne face et $C$ désigne pile. Les éléments de l’univers sont les issues possibles à partir desquelles on calcule les probabilités.
:::

:::definizione{#evento titolo="Événements"}
Un **événement** est une affirmation sur le résultat d’une expérience, vraie ou fausse une fois l’expérience réalisée. Il correspond à l’ensemble des issues qui rendent l’affirmation vraie, donc à un sous-ensemble de $\Omega$. Pour un lancer de dé, l’événement « obtenir un nombre pair » correspond à $\{2, 4, 6\}$. Une issue pour laquelle l’événement se réalise est dite **favorable** à cet événement.

- L’événement **certain** se réalise quelle que soit l’issue et correspond à $\Omega$. Par exemple, le résultat du dé est inférieur à $7$.
- L’événement **impossible** n’a aucune issue favorable et correspond à l’ensemble vide $\emptyset$. Obtenir $8$ avec ce dé en est un exemple.
:::

:::esempio{titolo="Lancer de deux dés"}
Lorsqu’on lance deux dés, une issue est un couple ordonné $(a, b)$, où $a$ est le résultat du premier dé et $b$ celui du second. Chaque dé a $6$ issues possibles. Le principe multiplicatif vu en dénombrement donne donc $6 \cdot 6 = 36$ couples. L’événement « la somme vaut $7$ » comporte $6$ issues favorables.
$$
(1, 6),\quad (2, 5),\quad (3, 4),\quad (4, 3),\quad (5, 2),\quad (6, 1) .
$$
Les couples $(1, 6)$ et $(6, 1)$ sont distincts car on peut distinguer les deux dés, même s’ils se ressemblent. Il suffit de les imaginer de couleurs différentes.

::grafico{punti="1,1,vuoto;1,2,vuoto;1,3,vuoto;1,4,vuoto;1,5,vuoto;1,6,pieno;2,1,vuoto;2,2,vuoto;2,3,vuoto;2,4,vuoto;2,5,pieno;2,6,vuoto;3,1,vuoto;3,2,vuoto;3,3,vuoto;3,4,pieno;3,5,vuoto;3,6,vuoto;4,1,vuoto;4,2,vuoto;4,3,pieno;4,4,vuoto;4,5,vuoto;4,6,vuoto;5,1,vuoto;5,2,pieno;5,3,vuoto;5,4,vuoto;5,5,vuoto;5,6,vuoto;6,1,pieno;6,2,vuoto;6,3,vuoto;6,4,vuoto;6,5,vuoto;6,6,vuoto" segmenti="1,6,6,1" xmin=0 xmax=6.8 ymin=0 ymax=6.8 uguale=1 nomi="a,b" titolo="Les $36$ issues du lancer de deux dés. Ici, $a$ désigne le résultat du premier dé et $b$ celui du second. Les points pleins représentent les $6$ issues de somme $7$."}

:::

## Définition classique de la probabilité

:::definizione{#probabilita-classica titolo="Probabilité en situation d’équiprobabilité"}
Considérer une expérience ayant un nombre fini d’issues **équiprobables**, c’est-à-dire de même probabilité. C’est le cas lorsqu’on lance un dé ou une pièce équilibrés, ou qu’on tire au hasard des boules identiques au toucher. La **probabilité** d’un événement $E$ est le rapport entre le nombre de cas favorables et le nombre de cas possibles.
$$
P(E) = \frac{\text{issues favorables}}{\text{issues possibles}} .
$$
Cette définition ramène le calcul à deux dénombrements. La probabilité d’obtenir un nombre pair en lançant un dé est $\dfrac{3}{6} = \dfrac{1}{2}$ car les issues favorables sont $2$, $4$ et $6$, sur $6$ issues possibles. Lorsqu’on lance deux dés, la probabilité d’obtenir une somme de $7$ vaut $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

:::teorema{#proprieta-della-probabilita titolo="Valeurs possibles d’une probabilité"}
Pour chaque événement $E$,
$$
0 \leq P(E) \leq 1 .
$$
En effet, le nombre de résultats favorables est au moins $0$ et au plus le nombre total de résultats possibles. L’événement impossible a probabilité $0$, et l’événement donné a probabilité $1$. Cette propriété fournit un premier chèque. Une valeur supérieure à $1$, telle que $\dfrac{7}{6}$, ou une valeur négative, indique une erreur de comptage.

::grafico{assi=0 uguale=1 linee="0,0 10,0;0,-0.2 0,0.2;2.5,-0.2 2.5,0.2;5,-0.2 5,0.2;7.5,-0.2 7.5,0.2;10,-0.2 10,0.2" punti="0,0,pieno;1.67,0,pieno;5,0,pieno;10,0,pieno" etichette="0,-0.8,0;1.67,0.8,obtenir un 6;5,0.8,face;10,-0.8,1;0,1.5,impossible;10,0.8,certain;5,-0.8,0.5;1.67,-0.8,0.17" xmin=-1.5 xmax=11.5 ymin=-1.6 ymax=1.6 titolo="L’échelle de probabilité s’étend de $0$ à $1$. La probabilité d’obtenir un $6$ en lançant un dé est de $\dfrac{1}{6} \approx 0.17$, et celle d’obtenir face avec une pièce est de $\dfrac{1}{2}$."}

:::

:::attenzione
La définition classique ne s’applique *que* si les issues sont équiprobables. Lorsqu’on lance deux dés, les sommes possibles sont les $11$ nombres de $2$ à $12$. Pourtant, la probabilité d’obtenir une somme de $7$ ne vaut *pas* $\dfrac{1}{11}$. La somme $2$ ne s’obtient qu’avec le couple $(1, 1)$, alors que six couples donnent une somme de $7$. Les sommes ne sont donc pas équiprobables. Ce sont les $36$ couples ordonnés qui le sont. Il faut donc dénombrer les cas favorables parmi ces couples.

::grafico{poligoni="1.6,0 2.4,0 2.4,1 1.6,1;2.6,0 3.4,0 3.4,2 2.6,2;3.6,0 4.4,0 4.4,3 3.6,3;4.6,0 5.4,0 5.4,4 4.6,4;5.6,0 6.4,0 6.4,5 5.6,5;6.6,0 7.4,0 7.4,6 6.6,6;7.6,0 8.4,0 8.4,5 7.6,5;8.6,0 9.4,0 9.4,4 8.6,4;9.6,0 10.4,0 10.4,3 9.6,3;10.6,0 11.4,0 11.4,2 10.6,2;11.6,0 12.4,0 12.4,1 11.6,1" xmin=0 xmax=13 ymin=0 ymax=7 nomi="s,cas" titolo="L’axe vertical indique combien de couples ordonnés, sur $36$, donnent chaque somme $s$ de $2$ à $12$ lors du lancer de deux dés. La somme $7$ correspond à $6$ couples, les sommes $2$ et $12$ à un seul chacune."}

:::

## Pièces, dés, cartes et urnes

:::osservazione{#lancio-di-monete-e-dadi titolo="Pièces de monnaie et dés"}
Avec une pièce équilibrée, pile et face ont chacun pour probabilité $\dfrac{1}{2}$. Avec un dé équilibré à six faces, chaque face a pour probabilité $\dfrac{1}{6}$. Lors de lancers répétés, une issue est la suite ordonnée des résultats. D’après le principe multiplicatif, $n$ lancers d’une pièce donnent $2^n$ issues possibles et $n$ lancers d’un dé en donnent $6^n$. Lancer deux pièces à la fois revient à en lancer une deux fois, car on peut distinguer les deux pièces.

Pour trois lancers d’une pièce, les $2^3 = 8$ issues sont
$$
TTT,\quad TTC,\quad TCT,\quad CTT,\quad TCC,\quad CTC,\quad CCT,\quad CCC .
$$
L’événement « obtenir exactement deux fois face » comporte $3$ issues favorables, $TTC$, $TCT$ et $CTT$. Sa probabilité vaut donc $\dfrac{3}{8}$.
:::

:::definizione{#mazzi-di-carte titolo="Jeux de cartes"}
Les questions utilisent deux types de ponts et précisent lequel est censé être.

- Un jeu de $40$ **cartes italiennes** comporte $4$ enseignes (coupes, deniers, bâtons et épées) de $10$ cartes chacune. Les valeurs sont l’as, le $2$, le $3$, le $4$, le $5$, le $6$, le $7$, le valet, le cavalier et le roi. Les **figures** sont le valet, le cavalier et le roi, soit $3$ par enseigne et $12$ en tout.
- Un jeu de $52$ **cartes à enseignes françaises** comporte $4$ couleurs. Les cœurs et les carreaux sont rouges, les trèfles et les piques sont noirs. Chaque couleur comporte $13$ cartes, à savoir l’as, les cartes numérotées de $2$ à $10$, le valet, la dame et le roi. Les figures sont le valet, la dame et le roi, soit $12$ figures. On compte $26$ cartes rouges.

On suppose toujours que le jeu est bien mélangé. Chaque carte a donc la même probabilité d’être tirée. La probabilité de tirer un roi vaut $\dfrac{4}{40} = \dfrac{1}{10}$ dans le jeu italien et $\dfrac{4}{52} = \dfrac{1}{13}$ dans le jeu français. La probabilité de tirer un cœur dans le jeu français vaut $\dfrac{13}{52} = \dfrac{1}{4}$.
:::

:::definizione{#urne titolo="Urnes et tirages aléatoires"}
Une **urne** contient des boules de même forme et de même poids qui ne diffèrent que par leur couleur ou leur numéro. Lors d’un tirage à l’aveugle, toutes les boules ont la même probabilité d’être tirées. Le nombre d’issues possibles est donc le nombre total de boules. Dans une urne contenant $3$ boules rouges, $5$ boules blanches et $2$ boules vertes, la probabilité de tirer une boule blanche vaut $\dfrac{5}{10} = \dfrac{1}{2}$ et celle de tirer une boule verte vaut $\dfrac{2}{10} = \dfrac{1}{5}$.

De nombreuses questions de concours portent sur le tirage au sort de personnes. Choisir au hasard un employé parmi les $40$ personnes d’un bureau revient à tirer une boule dans une urne contenant une boule par personne.
:::

## Événements contraires et événements incompatibles

:::teorema{#evento-contrario titolo="Probabilité de l’événement contraire"}
L’**événement contraire** de $E$, indiqué par $\overline{E}$, se produit lorsque $E$ ne se produit pas. Ses résultats favorables sont les résultats possibles qui ne sont pas favorables à $E$, donc
$$
P(\overline{E}) = 1 - P(E) .
$$
En effet, sur $n$ issues possibles, si le nombre d’issues favorables à $E$ est $f$, alors le nombre d’issues favorables à $\overline{E}$ est $n - f$, et $\dfrac{n - f}{n} = 1 - \dfrac{f}{n}$. Pour un seul lancer de dé, la probabilité de ne *pas* obtenir un $6$ vaut $1 - \dfrac{1}{6} = \dfrac{5}{6}$.

La règle est particulièrement utile pour les événements du type « au moins un ». Le contraire d’« obtenir au moins un $6$ en deux lancers d’un dé » est « n’obtenir aucun $6$ en deux lancers ». Cet événement comporte $5 \cdot 5 = 25$ cas favorables sur $36$. Par conséquent
$$
P(\text{au moins un } 6) = 1 - \frac{25}{36} = \frac{11}{36} .
$$
Un dénombrement direct exigerait de distinguer les cas comportant un seul $6$ de celui comportant deux $6$. Pour l’événement contraire, un seul produit suffit.

::grafico{punti="1,1,vuoto;1,2,vuoto;1,3,vuoto;1,4,vuoto;1,5,vuoto;1,6,pieno;2,1,vuoto;2,2,vuoto;2,3,vuoto;2,4,vuoto;2,5,vuoto;2,6,pieno;3,1,vuoto;3,2,vuoto;3,3,vuoto;3,4,vuoto;3,5,vuoto;3,6,pieno;4,1,vuoto;4,2,vuoto;4,3,vuoto;4,4,vuoto;4,5,vuoto;4,6,pieno;5,1,vuoto;5,2,vuoto;5,3,vuoto;5,4,vuoto;5,5,vuoto;5,6,pieno;6,1,pieno;6,2,pieno;6,3,pieno;6,4,pieno;6,5,pieno;6,6,pieno" segmenti="0.5,5.5,5.5,5.5;5.5,0.5,5.5,5.5" xmin=0 xmax=6.8 ymin=0 ymax=6.8 uguale=1 nomi="a,b" titolo="Les $36$ couples ordonnés pour deux dés. Les $11$ points pleins de la ligne et de la colonne correspondant à $6$ représentent les issues comportant au moins un $6$. Les $25$ points vides, dont les deux coordonnées vont de $1$ à $5$, représentent l’événement contraire."}
:::

:::definizione{#eventi-incompatibili titolo="Événements incompatibles"}
L’événement « $A$ ou $B$ », noté $A \cup B$, se réalise si au moins l’un des deux événements se réalise. L’événement « $A$ et $B$ », noté $A \cap B$, se réalise si les deux se réalisent. Deux événements $A$ et $B$ sont **incompatibles** s’ils ne peuvent pas se réaliser ensemble, autrement dit s’ils n’ont aucune issue favorable commune. Lors d’un même lancer de dé, « obtenir $1$ » et « obtenir un nombre pair » sont incompatibles. En revanche, « obtenir un nombre pair » et « obtenir un nombre supérieur à $3$ » peuvent se réaliser ensemble puisque $4$ et $6$ sont favorables aux deux.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" universo=1 ambiente="Ω" titolo="Deux événements incompatibles. Les ensembles de résultats favorables aux $A$ et $B$ n’ont pas d’éléments en commun."}

:::

:::teorema{#regola-della-somma titolo="Règle d’addition pour les événements incompatibles"}
Si $A$ et $B$ sont mutuellement exclusifs, alors
$$
P(A \cup B) = P(A) + P(B) .
$$
En effet, les cas favorables à $A \cup B$ sont les cas favorables à $A$ et ceux favorables à $B$, sans double comptage. Dans un jeu de $40$ cartes italiennes, la probabilité de tirer un as ou un roi est
$$
\frac{4}{40} + \frac{4}{40} = \frac{8}{40} = \frac{1}{5} .
$$
La règle s’applique également à plus de deux événements, à condition qu’ils soient mutuellement exclusifs.
:::

:::teorema{#somma-eventi-compatibili titolo="Formule générale d’addition des probabilités"}
Pour deux événements $A$ et $B$,
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
Si l’on additionne les cas favorables à $A$ et ceux favorables à $B$, on compte deux fois les cas favorables aux deux événements. Il faut donc les retrancher une fois. Dans un jeu de $52$ cartes françaises, la probabilité de tirer un roi ou un cœur est
$$
\frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \frac{4}{13},
$$
parce que le roi des cœurs est favorable aux deux événements. Si les événements s’excluent mutuellement, $P(A \cap B) = 0$ et la règle précédente suivent.

::venn{zone="a,ab,b" nomi="roi,♥" elementi="a:3;ab:1;b:12" titolo="Les rois et les cœurs du jeu français. On compte $3$ rois qui ne sont pas de cœur, le roi de cœur dans l’intersection et $12$ cœurs qui ne sont pas des rois, soit $16$ cartes favorables en tout."}

:::

## Événements indépendants

:::definizione{#eventi-indipendenti titolo="Événements indépendants"}
Deux événements sont **indépendants** si la réalisation de l’un ne modifie pas la probabilité de l’autre. C’est le cas des résultats de lancers successifs d’une pièce ou d’un dé, car les conditions de chaque lancer sont les mêmes quels que soient les résultats précédents. Des événements liés à des expériences distinctes peuvent aussi être indépendants, comme les résultats du lancer d’une pièce et de celui d’un dé, ou les retards de deux bus de lignes différentes lorsque l’énoncé précise qu’ils sont indépendants.
:::

:::teorema{#regola-del-prodotto titolo="Règle du produit pour des événements indépendants"}
Si $A$ et $B$ sont indépendants, alors
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Le lancer d’une pièce et d’un dé donne $2 \cdot 6 = 12$ couples possibles. L’événement « obtenir face et un $6$ » comporte $1 \cdot 1 = 1$ cas favorable. Le nombre de cas est un produit au numérateur comme au dénominateur, donc
$$
P(T \text{ et } 6) = \frac{1}{12} = \frac{1}{2} \cdot \frac{1}{6} .
$$
La règle se généralise à plus de deux événements indépendants. La probabilité d’obtenir trois fois face en trois lancers d’une pièce vaut $\left( \dfrac{1}{2} \right)^{3} = \dfrac{1}{8}$.

::grafico{assi=0 uguale=1 linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;0,1 6,1" poligoni="0,0 3,0 3,1 0,1" etichette="1.5,-0.7,T;4.5,-0.7,C;-1.6,0.5,obtenir un 6;-1.6,3.5,autres;1.5,0.5,T et 6" xmin=-3 xmax=7 ymin=-1.5 ymax=7 titolo="Le carré représente tous les résultats possibles. Sa largeur est divisée en $\dfrac{1}{2}$ et $\dfrac{1}{2}$ pour la pièce, et sa hauteur en $\dfrac{1}{6}$ et $\dfrac{5}{6}$ pour le dé. Le rectangle ombragé, d’aire $\dfrac{1}{2} \cdot \dfrac{1}{6} = \dfrac{1}{12}$, correspond à l’obtention de face et d’un $6$."}
:::

:::esempio{titolo="Aucun des deux, les deux, au moins un ou exactement un"}
Deux lampes échouent dans l’année avec des probabilités $0.1$ et $0.2$, indépendamment. Les probabilités qu’ils restent allumés sont $0.9$ et $0.8$.

- Les deux échouent avec la probabilité $0.1 \cdot 0.2 = 0.02$.
- Ni ne manque avec la probabilité $0.9 \cdot 0.8 = 0.72$.
- Au moins un échoue avec la probabilité $1 - 0.72 = 0.28$, par la règle de complément.
- Exactement on échoue avec la probabilité $0.1 \cdot 0.8 + 0.9 \cdot 0.2 = 0.08 + 0.18 = 0.26$ parce que « seul le premier échoue » et « seul le second échoue » sont mutuellement exclusifs, donc leurs probabilités ajoutent.

Pour vérifier, $0.02 + 0.26 + 0.72 = 1$ parce que les trois résultats « à la fois », « exactement un » et « ni l’un ni l’autre » sont mutuellement exclusifs et couvrent toutes les possibilités.
:::

:::attenzione
Deux événements incompatibles de probabilités strictement positives ne sont *pas* indépendants. Pour un même lancer de dé, « obtenir un $1$ » et « obtenir un $2$ » sont incompatibles. Si le résultat est $1$, il ne peut pas être $2$. La réalisation du premier événement fait donc passer la probabilité du second de $\dfrac{1}{6}$ à $0$. Pour « $A$ ou $B$ », additionner les probabilités si les événements sont incompatibles. Pour « $A$ et $B$ », multiplier les probabilités si les événements sont indépendants.
:::

## Tirages et probabilités conditionnelles

:::definizione{#estrazioni-con-reimmissione titolo="Tirages avec remise"}
Lors d’un tirage **avec remise**, on remet la boule dans l’urne avant le tirage suivant. La composition de l’urne reste inchangée, les tirages sont donc indépendants et la règle du produit s’applique. Dans une urne contenant $3$ boules rouges et $2$ boules blanches, la probabilité de tirer deux boules rouges avec remise vaut
$$
\frac{3}{5} \cdot \frac{3}{5} = \frac{9}{25} .
$$
:::

:::definizione{#estrazioni-senza-reimmissione titolo="Échantillonnage sans remise"}
Lors d’un tirage **sans remise**, la boule tirée reste hors de l’urne. La composition change après chaque tirage. La probabilité d’obtenir une couleur donnée au second tirage dépend donc du premier résultat. Dans la même urne contenant $3$ boules rouges et $2$ blanches, la première boule est rouge avec la probabilité $\dfrac{3}{5}$. Si elle est rouge, il reste $2$ boules rouges sur $4$, donc la probabilité que la seconde soit rouge vaut $\dfrac{2}{4}$. Par conséquent
$$
P(\text{deux rouges}) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} .
$$
Tirer plusieurs boules simultanément revient à les tirer l’une après l’autre sans remise, sans tenir compte de l’ordre. Un **arbre pondéré** représente les tirages. Chaque branche porte la probabilité de l’issue correspondante. La probabilité d’un chemin est le produit des probabilités de ses branches.

::grafico{assi=0 uguale=1 linee="0,0 2.7,1.4;0,0 2.7,-1.4;3.5,1.5 6,2.25;3.5,1.5 6,0.75;3.5,-1.5 6,-0.75;3.5,-1.5 6,-2.25" punti="0,0,pieno" etichette="2.85,1.35,R;2.85,-1.65,B;6.15,2.1,P(RR) = 0.3;6.15,0.6,P(RB) = 0.3;6.15,-0.9,P(BR) = 0.3;6.15,-2.4,P(BB) = 0.1;0.9,1.0,0.6;0.9,-1.35,0.4;4.3,2.25,0.5;4.3,0.55,0.5;4.3,-0.75,0.75;4.3,-2.4,0.25" xmin=-0.5 xmax=9 ymin=-2.9 ymax=2.9 titolo="Deux tirages sans remise dans une urne contenant $3$ boules rouges (R) et $2$ boules blanches (B). Les deux premières branches ont pour probabilités $\dfrac{3}{5} = 0.6$ et $\dfrac{2}{5} = 0.4$. Les branches suivantes indiquent les probabilités calculées sur les $4$ boules restantes, par exemple $\dfrac{2}{4} = 0.5$. Au bout de chaque chemin figure le produit des probabilités de ses branches."}

:::

:::definizione{#probabilita-condizionata titolo="Probabilité conditionnelle"}
La **probabilité conditionnelle** de $A$ donné $B$, indiqué par $P(A \mid B)$, est la probabilité de $A$ lorsque nous savons que $B$ est survenu. En situation d’équiprobabilité, on ne conserve que les issues favorables à $B$.
$$
P(A \mid B) = \frac{\text{issues favorables à } A \text{ et } B}{\text{issues favorables à } B} = \frac{P(A \cap B)}{P(B)},
\qquad P(B) > 0 .
$$
Lors d’un lancer de dé, sachant que le résultat est pair, la probabilité d’avoir obtenu $6$ est $\dfrac{1}{3}$ car il ne reste que trois issues possibles, $2$, $4$ et $6$. Dans l’arbre des tirages sans remise, les probabilités des branches du deuxième niveau sont des probabilités conditionnelles.

::venn{tipo="incluso" zone="ab" nomi="pair,6" universo=1 elementi="a:2,4;ab:6;u:1,3,5" titolo="Sachant que le résultat du dé est pair, les issues possibles sont $2$, $4$ et $6$. Une seule est un $6$, donc la probabilité conditionnelle est $\dfrac{1}{3}$."}
:::

:::teorema{#regola-del-prodotto-generale titolo="Formule générale du produit"}
Pour deux événements $A$ et $B$ avec $P(A) > 0$,
$$
P(A \cap B) = P(A) \cdot P(B \mid A) .
$$
Pour calculer la formule, échangez $A$ et $B$ dans la définition de probabilité conditionnelle, puis multipliez par $P(A)$. Si $A$ et $B$ sont indépendants, alors $P(B \mid A) = P(B)$ et la règle de multiplication pour les événements indépendants suivent. Deux personnes sont choisies au hasard pour un poste de $20$ dans un bureau, y compris des femmes $12$. La probabilité que les deux soient des femmes est
$$
\frac{12}{20} \cdot \frac{11}{19} = \frac{132}{380} = \frac{33}{95},
$$
parce qu’après la première femme est sélectionnée, les femmes $11$ restent parmi les personnes $19$.
:::

:::esempio{titolo="Déterminer des probabilités conditionnelles à partir d’un tableau"}
Un bureau compte des employés $50$, répartis comme indiqué dans le tableau.

| | Temps partiel | Temps plein | Total général |
| --- | --- | --- | --- |
| Hommes | $5$ | $15$ | $20$ |
| Femmes | $12$ | $18$ | $30$ |
| Total général | $17$ | $33$ | $50$ |

Un employé est choisi au hasard parmi les employés à temps partiel. Les résultats possibles sont les employés à temps partiel $17$, et les femmes $12$, donc
$$
P(\text{femme} \mid \text{à temps partiel}) = \frac{12}{17} .
$$
D’autres probabilités dans le tableau répondent à différentes questions. La probabilité qu’un employé choisi dans tout le bureau soit une femme qui travaille à temps partiel est $\dfrac{12}{50}$. La probabilité que quelqu’un choisi parmi les femmes travaille à temps partiel est $\dfrac{12}{30} = \dfrac{2}{5}$.
:::

## Probabilités et dénombrement

:::teorema{#probabilita-e-combinatoria titolo="Dénombrement des issues possibles et favorables"}
Quand il y a trop de résultats à énumérer, utilisez les formules de comptage du chapitre sur les combinatoires. Si les objets $k$ sont sélectionnés ensemble à partir de $n$, l’ordre n’a pas d’importance, donc le nombre de résultats possibles est le nombre de combinaisons
$$
C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
Dans une urne contenant $r$ boules rouges et $b$ blanches, on en tire $k$ simultanément. La probabilité qu’elles soient toutes rouges est
$$
P = \frac{C_{r,k}}{C_{r+b,k}} .
$$
Avec $4$ boules rouges et $6$ blanches, pour un tirage de deux boules, on obtient
$$
P(\text{deux rouges}) = \frac{C_{4,2}}{C_{10,2}} = \frac{6}{45} = \frac{2}{15} .
$$
La règle du produit donne le même résultat car $\dfrac{4}{10} \cdot \dfrac{3}{9} = \dfrac{12}{90} = \dfrac{2}{15}$. Le dénombrement par combinaisons est plus rapide lorsque le groupe choisi doit contenir des objets de différents types.
:::

:::esempio{titolo="Groupes de composition imposée"}
Parmi un groupe d’hommes $5$ et de femmes $4$, un comité d’$3$ est choisi au hasard. Il existe des comités $C_{9,3} = 84$. Pour une femme exactement, choisissez $2$ hommes de $5$ de façons $C_{5,2} = 10$ et $1$ femme de $4$ de façons $C_{4,1} = 4$. Par le principe de la multiplication, il y a $10 \cdot 4 = 40$ résultats favorables. Par conséquent
$$
P(\text{exactement une femme}) = \frac{40}{84} = \frac{10}{21} .
$$
:::

:::esempio{titolo="Ordres possibles"}
Lorsque l’ordre compte, compter les résultats en utilisant des permutations ou des sélections ordonnées. Considérer un anagramme choisi au hasard à partir des anagrammes du mot LIBRO. Ses lettres $5$ sont distinctes, il y a donc des résultats possibles $P_5 = 5! = 120$. Pour qu’un anagramme commence et se termine par une voyelle, sa première lettre doit être moi ou O, sa dernière lettre l’autre voyelle, et ses lettres médianes les consonnes $3$ dans tout ordre. Cela donne des anagrammes favorables à $2 \cdot 1 \cdot 3! = 12$, donc la probabilité est $\dfrac{12}{120} = \dfrac{1}{10}$.
:::

## Fréquence relative et probabilité en pourcentage

:::definizione{#frequenza-relativa titolo="Fréquence relative"}
Si une expérience est répétée $n$ fois dans les mêmes conditions et qu’un événement se produit $k$ fois, la **fréquence relative** de l’événement est
$$
f = \frac{k}{n} .
$$
Sur un grand nombre d’essais, la fréquence relative tend à se rapprocher de la probabilité. Cette observation s’appelle la **loi empirique du hasard**. Si l’on lance un dé $600$ fois, le nombre de fois où l’on obtient $6$ est généralement proche de $\dfrac{600}{6} = 100$.

La fréquence relative est aussi utile en sens inverse. Lorsque les issues ne sont pas équiprobables, comme pour le retard d’un train ou la présence d’une pièce défectueuse, on estime la probabilité à partir de la fréquence observée. Pour un train en retard $30$ fois en $200$ jours, la probabilité estimée d’un retard vaut $\dfrac{30}{200} = 0.15$.
:::

:::osservazione{#probabilita-in-percentuale titolo="Probabilité en pourcentage et effectif attendu"}
Une probabilité est un nombre entre $0$ et $1$, donc elle peut être écrite en fraction, en décimale ou en pourcentage :
$$
\frac{1}{4} = 0.25 = 25\%,
\qquad
\frac{3}{8} = 0.375 = 37.5\% .
$$
Pour exprimer une décimale en pourcentage, multipliez le nombre par $100$ et ajoutez un signe en pourcentage. Pour revenir à une décimale, divisez le nombre avant le signe en pourcentage par $100$. Le chapitre sur les ratios, les proportions et les pourcentages couvre les calculs en pourcentage.

Si la probabilité d’un événement vaut $p$ à chacune des $n$ épreuves, le nombre moyen de réalisations attendu est $n \cdot p$. Si chaque pièce a une probabilité $3\%$ d’être défectueuse, on s’attend, dans un lot de $2000$ pièces, à en trouver $2000 \cdot 0.03 = 60$ de défectueuses. Le nombre observé peut s’écarter de cette valeur.
:::

## Méthodes rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Vérifications et raccourcis"}
De nombreux choix erronés peuvent être identifiés avant de terminer le calcul.

- **Vérifier les limites**. Une probabilité se situe entre $0$ et $1$. La probabilité de « $A$ et $B$ » ne peut dépasser $P(A)$ ou $P(B)$, et la probabilité de « $A$ ou $B$ » ne peut être inférieure à l’une ou l’autre des probabilités individuelles.
- **Utiliser le complément**. Pour « au moins un », « pas tous » ou « aucun », calculez $1 - P(\overline{E})$, qui ne nécessite habituellement qu’un seul produit.
- **Utiliser la symétrie**. Sans remise, la probabilité que la *deuxième* boule soit rouge est égale à celle que la première soit rouge. En effet, chaque boule a autant de chances d’être tirée à chaque rang. Avec $3$ boules rouges et $2$ blanches, on a bien $\dfrac{3}{5} \cdot \dfrac{2}{4} + \dfrac{2}{5} \cdot \dfrac{3}{4} = \dfrac{12}{20} = \dfrac{3}{5}$.
- Les réponses incorrectes proviennent souvent d’**erreurs fréquentes**. On additionne des probabilités au lieu de les multiplier, on confond tirages avec et sans remise, on oublie l’ordre des dés ou on compte « les deux » au lieu de « au moins un ».

Les choix peuvent donner la même valeur sous différentes formes, comme $\dfrac{3}{20}$, $0.15$ et $15\%$. Convertissez-les en une même forme avant des comparer.
:::

:::esempio{titolo="Résoudre un QCM à l’aide de l’événement contraire"}
On lance une pièce $5$ fois. Les probabilités proposées pour l’événement « obtenir au moins une fois face » sont $\dfrac{5}{32}$, $\dfrac{1}{2}$, $\dfrac{31}{32}$, $\dfrac{1}{32}$ et $\dfrac{5}{2}$. La valeur $\dfrac{5}{2}$ dépasse $1$, on peut donc l’écarter. L’événement contraire, « ne jamais obtenir face », ne comporte qu’une issue favorable, $CCCCC$, sur $2^5 = 32$. La probabilité cherchée vaut donc $1 - \dfrac{1}{32} = \dfrac{31}{32}$.
:::
