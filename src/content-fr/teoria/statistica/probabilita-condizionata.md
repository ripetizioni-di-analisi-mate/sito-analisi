---
titolo: "Probabilités conditionnelles, indépendance et théorème de Bayes"
sommario: "Calculer des probabilités à partir d’une information nouvelle, reconnaître des événements indépendants et actualiser les probabilités à l’aide du théorème de Bayes."
---

Ce chapitre explique comment calculer des probabilités lorsqu’on dispose déjà de certaines informations. Prenons l’exemple du contrôle qualité dans un atelier où $2\%$ des articles sont défectueux. Un contrôle automatique signale $90\%$ des articles défectueux et, à tort, $5\%$ des articles non défectueux. Lorsqu’un article est signalé, la probabilité qu’il soit réellement défectueux est d’environ $0.27$. Un peu plus d’un article signalé sur quatre est donc défectueux. Le nombre $0.90$ répond à une autre question. Quelle proportion des articles défectueux le contrôle signale-t-il ? Ce chapitre montre comment distinguer les deux questions et passer de l’une à l’autre.

On dispose de cinq outils. Une probabilité conditionnelle est une probabilité calculée au sein d’un groupe, par exemple celui des seuls articles signalés. La règle du produit donne la probabilité d’une expérience en plusieurs étapes, comme deux tirages successifs dans une urne. La loi de la probabilité totale obtient le taux de rejet de la production entière à partir des taux de rejet des lignes individuelles. Le théorème de Bayes inverse la direction du conditionnement, c’est-à-dire qu’il va de la proportion d’objets défectueux qui sont marqués, $0.90$, à la proportion d’articles défectueux parmi les objets marqués, $0.27$. Deux événements sont indépendants quand le fait de savoir que l’un s’est produit laisse la probabilité de l’autre inchangé, comme avec les lancers d’une pièce.

Le chapitre utilise les événements, les probabilités et les partitions du chapitre 3 et il réinvente en termes de probabilités les fréquences conditionnelles des tableaux bidirectionnels du chapitre 1. Avec les chapitres 5 à 7, il complète la partie de probabilité du cours, qui est utilisé pour mesurer l’erreur faite en passant d’un échantillon à la population. L’indépendance revient au chapitre 5, où le nombre de réussites dans des essais indépendants donne la loi binomiale, au chapitre 7 pour les variables aléatoires indépendantes, et au chapitre 8, où un échantillon consiste en observations indépendantes ; l’inférence des chapitres 8 à 12 est basée sur cette hypothèse.

## Le groupe de référence

:::definizione{#condizionata titolo="Probabilité conditionnelle"}
Lancer un dé équilibré. La face $6$ apparaît avec la probabilité $\dfrac16$. Si l’on sait que le résultat est pair, seules les issues $2$, $4$ et $6$ restent possibles. Elles sont équiprobables et $6$ est l’une d’elles. Sachant que le résultat est pair, la probabilité de $6$ devient donc $\dfrac13$. L’information a réduit l’ensemble des issues possibles et l’on calcule la nouvelle probabilité dans cet ensemble plus restreint.

Dans les symboles, $\Omega$ (lire « omega ») est l’espace échantillonné du chapitre 3, c’est-à-dire l’ensemble de tous les résultats possibles, et un événement est un sous-ensemble de $\Omega$. Soient $A$ et $B$ des événements avec $P(B)>0$. Une fois que $B$ est connu pour avoir eu lieu, les résultats encore possibles sont ceux de $B$. Parmi ces résultats, les résultats pour lesquels $A$ se produit forment également l’intersection $A\cap B$. La **probabilité conditionnelle de $A$ donnée $B$** est indiquée par $P(A\mid B)$, lire « la probabilité de $A$ donnée $B$ » et est

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

Pour le dé, $A=\{6\}$ et $B=\{2,4,6\}$, donc $A\cap B=\{6\}$ et $P(A\mid B)=\dfrac{\frac16}{\frac12}=\dfrac13$, comme par dénombrement.

En divisant par $P(B)$, on ramène à un la probabilité totale des issues de $B$. Pour le dé, chacune des faces $2$, $4$ et $6$ a pour probabilité conditionnelle $\dfrac13$ et la somme vaut $1$. Comme $A\cap B\subseteq B$, la monotonie de la probabilité (chapitre 3) donne $P(A\cap B)\le P(B)$, donc le rapport est compris entre zéro et un.

La probabilité conditionnelle répond aux questions qui contiennent « vu cela » ou « parmi les... ». Dans l’inspection de l’introduction, la probabilité qu’un élément signalé soit défectueux est la probabilité conditionnelle de «défectuosité» donnée «défectueusement». C’est la même idée que la fréquence conditionnelle du chapitre 1, avec probabilités en lieu et place des fréquences.
:::

:::esempio{titolo="Deux questions sur le même tableau"}
Des étudiants de $200$, $50$ se déplacent de l’extérieur de la région. Parmi ces navetteurs, $20$ voyage en train. Parmi les étudiants de $150$ qui vivent localement, $10$ voyagent en train. Soit $B$ l’événement qu’un étudiant est un navetteur et $A$ l’événement qu’un étudiant voyage en train. Un étudiant est choisi au hasard, de sorte que chaque étudiant a la probabilité $\dfrac1{200}$ et la probabilité d’un événement est le nombre d’étudiants correspondants divisé par $200$.

| Groupe | En train | Autres transports | Total général |
| --- | ---: | ---: | ---: |
| Commutateurs | 20 | 30 | 50 |
| Résidents locaux | 10 | 140 | 150 |
| Total général | 30 | 170 | 200 |

La probabilité de voyager en train étant donné qu’un étudiant est un navetteur est calculée parmi les navetteurs $50$, donc diviser par le total de la première rangée. La probabilité d’être un navetteur étant donné qu’un étudiant voyage en train est calculée parmi les étudiants $30$ qui voyagent en train, donc diviser par le total de la première colonne. Le numérateur est le même dans les deux calculs, car il compte les mêmes étudiants $20$, les navetteurs qui voyagent en train.

$$
P(A\mid B)=\frac{20}{50}=\frac{2}{5},
\qquad
P(B\mid A)=\frac{20}{30}=\frac{2}{3}.
$$

::venn{nomi="A,B" ambiente="Ω" zone="ab" elementi="a:10;ab:20;b:30;u:140" titolo="A désigne les étudiants qui voyagent en train, et B désigne les navetteurs. Le groupe B comprend 20 étudiants à l’intersection et 30 à l’extérieur de A."}
:::

:::osservazione
Si $\Omega$ a fini par avoir de nombreux résultats tout aussi probables, la définition réduit au rapport de deux nombres, $\dfrac{|A\cap B|}{|B|}$. Le symbole $|\cdot|$ indique le nombre d’éléments dans l’ensemble. En effet $P(A\cap B)=\dfrac{|A\cap B|}{|\Omega|}$ et $P(B)=\dfrac{|B|}{|\Omega|}$, donc le facteur commun $\dfrac{1}{|\Omega|}$ annule dans le rapport.

Si les issues ont des poids différents, on additionne leurs poids au lieu de les compter. Par exemple, un dé truqué attribue la probabilité $\dfrac{1}{4}$ à la face $6$ et la probabilité $\dfrac{3}{20}$ à chacune des cinq autres faces. Si l’on sait que le résultat est pair, les faces possibles sont $2$, $4$ et $6$, de poids total $\dfrac3{20}+\dfrac3{20}+\dfrac14=\dfrac{11}{20}$. La probabilité conditionnelle d’obtenir la face $6$ est donc $\dfrac{\frac14}{\frac{11}{20}}=\dfrac{5}{11}$.
:::

:::attenzione
La définition exige $P(B)>0$. Si l’on lance un dé ordinaire et que $B$ est l’événement « obtenir $7$ », alors $P(B)=0$ et $P(A\cap B)=0$ pour tout $A$. Le rapport devient $\dfrac00$, qui n’est pas défini. La probabilité conditionnelle sachant $B$ ne l’est donc pas non plus. La même difficulté se présente dans un tableau d’effectifs lorsque le groupe sur lequel on souhaite conditionner est vide, c’est-à-dire lorsque le total de sa ligne ou de sa colonne est nul.
:::

## Événements contraires et bornes sur les probabilités<span id="événements-contraires-et-bornes-de-probabilités"></span>

:::teorema{#complementi titolo="Événement contraire sous une même condition"}
Parmi les étudiants dans une séance de soirée, $70\%$ passe un test. Ensuite, $30\%$ des étudiants *à cette même session* ne passent pas, parce que chaque étudiant de la session passe le test ou ne le fait pas. La même règle s’applique aux probabilités conditionnelles.

Soient $A$ et $B$ soient des événements avec $P(B)>0$, et que $A^c$ soit le complément de $A$, c’est-à-dire que l’événement « $A$ ne se produit pas » (chapitre 3). Alors

$$
P(A^c\mid B)=1-P(A\mid B).
$$

En effet, les événements $A\cap B$ et $A^c\cap B$ sont disjoints, ce qui signifie qu’ils n’ont pas de résultats en commun, et leur union est $B$. Par additivité de probabilité (chapitre 3), $P(A\cap B)+P(A^c\cap B)=P(B)$. La division par $P(B)$ donne $P(A\mid B)+P(A^c\mid B)=1$.
:::

:::esempio{titolo="Modification du groupe de référence"}
Des reçus $100$, $40$ sont pour les commandes en ligne. Des corrections ont été apportées aux reçus de commande en ligne $12$ et $6$ pour d’autres commandes. Soit $A$ l’événement où un reçu a été corrigé et $B$ l’événement où la commande a été passée en ligne, donc $B^c$ est l’événement où la commande n’a pas été passée en ligne. Changer la condition de $B$ à $B^c$ change le dénominateur de $40$ à $100-40=60$. Ainsi

$$
P(A\mid B)=\frac{12}{40}=\frac{3}{10},
\qquad
P(A\mid B^c)=\frac{6}{60}=\frac{1}{10}.
$$

Le complément de la première probabilité est $P(A^c\mid B)=1-\dfrac3{10}=\dfrac{7}{10}$, et il fait toujours référence aux reçus en ligne. En effet, parmi les reçus en ligne $40$, $40-12=28$ n’a pas été corrigé et $\dfrac{28}{40}=\dfrac7{10}$. La probabilité $P(A\mid B^c)=\dfrac{1}{10}$ concerne plutôt les reçus pour les autres commandes, donc il ne peut pas être obtenu de $P(A\mid B)$ et diffère de $1-P(A\mid B)=\dfrac{7}{10}$.
:::

:::osservazione
Soit $P(A)=0.7$ et $P(B)=0.6$. La probabilité de l’intersection ne peut pas dépasser $0.6$, car $A\cap B$ est contenu dans $B$. Elle ne peut pas non plus tomber sous $0.3$. Si $P(A\cap B)$ était $0.2$, la formule inclusion–exclusion du chapitre 3 donnerait la probabilité de réunion $0.7+0.6-0.2=1.1$, alors qu’aucune probabilité n’en dépasse une. $P(A\cap B)$ ne peut donc être qu’un nombre entre $0.3$ et $0.6$.

Pour deux événements, $A$ et $B$ divisent $\Omega$ en quatre régions : $A\cap B$, la partie de $A$ à l’extérieur de $B$, la partie de $B$ à l’extérieur de $A$, et la partie à l’extérieur des deux. La détermination de $x=P(A\cap B)$, les quatre régions ont des probabilités

$$
x,\qquad P(A)-x,\qquad P(B)-x,\qquad 1-P(A)-P(B)+x.
$$

La dernière valeur est obtenue en soustrayant les trois autres probabilités d’une seule. Chaque probabilité est non négative. La première et la dernière donnent $x\ge0$ et $x\ge P(A)+P(B)-1$ ; la deuxième et la troisième donnent $x\le P(A)$ et $x\le P(B)$. Par conséquent

$$
\max\{0,P(A)+P(B)-1\}\le x\le\min\{P(A),P(B)\}.
$$

Ces limites déterminent si une valeur attribuée à $P(A\cap B)$ est possible.
:::

:::esempio{titolo="Reconstruire un tableau à partir de trois probabilités"}
Soit $A$ l’événement qu’une demande est urgente et $B$ l’événement qu’il est soumis en ligne. Chaque demande non soumise en ligne est soumise en personne, donc « en personne » est l’événement $B^c$. Supposons que $P(A)=0.4$, $P(B)=0.6$ et $P(A\cap B)=0.3$.

Les demandes urgentes sont prises en compte pour $0.4$ et les demandes urgentes en ligne pour $0.3$, de sorte que les demandes urgentes sont présentées en compte personnel pour $0.4-0.3=0.1$. Cette valeur est une proportion de toutes les demandes. De la même façon, les demandes en ligne qui ne sont pas des comptes urgents pour $0.6-0.3=0.3$. Cela laisse $1-0.3-0.1-0.3=0.3$ pour les demandes non urgentes soumises en personne. Le tableau complet est donc

| Chaîne | Urgent | Non urgent | Total général |
| --- | ---: | ---: | ---: |
| En ligne | $0.3$ | $0.3$ | $0.6$ |
| En personne | $0.1$ | $0.3$ | $0.4$ |
| Total général | $0.4$ | $0.6$ | $1$ |

Chaque cellule du tableau contient la probabilité que deux événements se produisent ensemble, calculés sur toutes les demandes. Une probabilité de ce genre est appelée une probabilité conjointe, comme la fréquence conjointe du chapitre 1. Les probabilités conditionnelles sont obtenues en divisant une cellule par le total de sa ligne ou de sa colonne. Étant donné qu’une demande a été présentée en personne, la probabilité qu’elle soit urgente est $\dfrac{0.1}{0.4}=\dfrac14$, ce qui diffère de la probabilité conjointe $0.1$. Étant donné qu’une demande a été soumise en ligne, la probabilité qu’elle soit urgente est $\dfrac{0.3}{0.6}=\dfrac12$.

::grafico{assi=0 xmin=-0.6 xmax=10.6 ymin=-1.4 ymax=10.6 poligoni="0,0 6,0 6,5 0,5;6,0 10,0 10,2.5 6,2.5" linee="0,0 10,0 10,10 0,10 0,0;6,0 6,10;0,5 6,5;6,2.5 10,2.5" etichette="1.3,2.3,urgents 0,3;1,7.3,non urgents 0,3;6.6,1,urgents 0,1;6.4,6,non urgents 0,3;2.2,-0.9,En ligne;7,-0.9,Guichet" titolo="Les largeurs des deux colonnes sont $P(B)=0.6$ et $P(B^c)=0.4$. Les parties ombragées ont des hauteurs $P(A\mid B)=\dfrac{1}{2}$ et $P(A\mid B^c)=\dfrac{1}{4}$, de sorte que la surface de chaque rectangle égale la probabilité conjointe indiquée à l’intérieur."}
:::

## Règle de multiplication et arbres de probabilités

::::teorema{#prodotto titolo="Règle de multiplication"}
Dans le tableau des demandes, $60\%$ est soumis en ligne et, parmi les demandes en ligne, la moitié est urgente. Les demandes urgentes en ligne sont donc la moitié de $60\%$, c’est-à-dire $0.6\cdot\dfrac12=0.3$, la valeur dans le tableau.

Si $P(A)>0$, la probabilité que $A$ et $B$ se produisent est

$$
P(A\cap B)=P(A)P(B\mid A).
$$

Pour trois événements, si $P(A)>0$ et $P(A\cap B)>0$, alors

$$
P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B).
$$

Chaque facteur après le premier est conditionné par tous les événements précédents. Le troisième facteur a donc pour condition $A\cap B$. Par exemple, on tire trois boules sans remise dans une urne contenant trois boules rouges et deux boules bleues. La première est rouge avec la probabilité $\dfrac35$. Après une rouge, il reste deux rouges sur quatre et après deux rouges, une rouge sur trois. La probabilité que les trois boules soient rouges est $\dfrac35\cdot\dfrac24\cdot\dfrac13=\dfrac1{10}$.

La règle est utilisée pour les expériences en plusieurs étapes, telles que les tirages successifs ou les inspections en séquence, dans lesquelles chaque étape dépend des étapes précédentes.

:::dimostrazione
Pour deux événements, la définition de probabilité conditionnelle donne $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$. Comme $P(A)>0$, multiplier les deux côtés par $P(A)$ donne la formule.

Pour trois événements, appliquer la formule qui vient d’être obtenue avec $A\cap B$ au lieu de $A$ et $C$ au lieu de $B$. Comme $P(A\cap B)>0$, cela donne $P(A\cap B\cap C)=P(A\cap B)P(C\mid A\cap B)$. Enfin, remplacer $P(A\cap B)$ par $P(A)P(B\mid A)$.
:::
::::

:::esempio{titolo="Arbre de probabilités pour deux tirages"}
Une urne contient trois boules rouges et deux boules bleues. On effectue deux tirages sans remise, c’est-à-dire sans remettre la première boule dans l’urne. Soient $R_i$ et $B_i$ les événements « rouge au tirage $i$ » et « bleue au tirage $i$ ».

On représente une expérience en plusieurs étapes par un arbre. De chaque point, appelé nœud, part une branche pour chaque issue possible de l’étape suivante. Chaque branche porte la probabilité de cette issue compte tenu du chemin déjà parcouru. Le nœud où se termine un chemin complet s’appelle une feuille. Chaque feuille correspond à un unique chemin depuis le nœud initial. Au premier niveau, les branches ont pour probabilités $\dfrac{3}{5}$ et $\dfrac{2}{5}$. Au deuxième niveau, la composition de l’urne dépend de la branche empruntée. Après une rouge, il reste deux rouges et deux bleues. Chacune des deux branches a donc pour probabilité $\dfrac24=\dfrac12$. Après une bleue, il reste trois rouges et une bleue. La branche menant à une rouge a pour probabilité $\dfrac34$ et celle menant à une bleue, $\dfrac14$.

::grafico{assi=0 xmin=-0.8 xmax=12 ymin=-0.6 ymax=6.5 linee="0,3 4,4.7;0,3 4,1.3;4,4.7 8,5.9;4,4.7 8,3.8;4,1.3 8,2.1;4,1.3 8,0.1" punti="0,3,pieno;4,4.7,pieno;4,1.3,pieno;8,5.9,pieno;8,3.8,pieno;8,2.1,pieno;8,0.1,pieno" etichette="1.45,4.08,⅗;1.45,1.62,⅖;5.55,5.68,½;5.55,3.65,½;5.55,2.33,¾;5.55,0.05,¼;8.2,5.9,rouge rouge;8.2,3.8,rouge bleue;8.2,2.1,bleue rouge;8.2,0.1,bleue bleue" titolo="Probabilités de branche pour deux tirages sans remise. Les quatre feuilles identifient les séquences de couleurs ordonnées possibles."}

La probabilité de chaque feuille est obtenue par la règle de multiplication, en multipliant les probabilités des branches le long du chemin. Les feuilles « rouge, bleu » et « bleu, rouge » sont disjointes, de sorte que la probabilité de dessiner deux couleurs différentes est la somme des deux chemins.

$$
\begin{aligned}
P(R_1\cap B_2)&=\frac{3}{5}\cdot\frac{2}{4}=\frac{3}{10},\\[6pt]
P(B_1\cap R_2)&=\frac{2}{5}\cdot\frac{3}{4}=\frac{3}{10},\\[6pt]
P(\text{deux couleurs différentes})&=\frac{3}{10}+\frac{3}{10}=\frac{3}{5}.
\end{aligned}
$$
:::

:::osservazione
Les branches « deuxième boule rouge » et « deuxième boule bleue » partent du nœud « première boule rouge » avec les probabilités $\dfrac12$ et $\dfrac12$, dont la somme vaut un. En effet, après une première boule rouge, la seconde est soit rouge, soit bleue. Il en va de même pour chaque nœud atteint avec une probabilité strictement positive, car les branches qui en partent correspondent à des issues incompatibles couvrant tous les cas encore possibles. Elles forment donc une partition au sens du chapitre 3.

Si un événement concerne une étape intermédiaire, on additionne les probabilités de tous les chemins complets passant par cette étape. Par exemple, la probabilité de tirer d’abord une boule bleue est la somme des probabilités des deux chemins commençant par une boule bleue.

$$
\frac{2}{5}\cdot\frac{3}{4}+\frac{2}{5}\cdot\frac{1}{4}=\frac{3}{10}+\frac{1}{10}=\frac{2}{5}.
$$

On retrouve la probabilité de la branche « première boule bleue » car la somme des probabilités des deux branches qui lui succèdent vaut un.
:::

:::esempio{titolo="Probabilité marginale au deuxième tirage"}
Reprenons l’urne contenant trois boules rouges et deux boules bleues. On cherche la probabilité que la deuxième boule soit rouge sans connaître la couleur de la première. Cette probabilité non conditionnelle s’appelle la probabilité marginale de $R_2$, par analogie avec les fréquences marginales du chapitre 1. Deux chemins conduisent à une deuxième boule rouge, « rouge, rouge » et « bleue, rouge ». Ils sont incompatibles. On additionne donc leurs probabilités.

$$
P(R_2)=\frac35\cdot\frac24+\frac25\cdot\frac34=\frac3{10}+\frac3{10}=\frac35.
$$

Le résultat est égal à la proportion initiale de boules rouges. En effet, une boule donnée est tirée en deuxième position avec la probabilité $\dfrac45\cdot\dfrac14=\dfrac15$. Elle ne doit pas être tirée en premier, ce qui se produit avec la probabilité $\dfrac45$, puis elle doit être choisie parmi les quatre restantes. Ce calcul vaut pour chaque boule et il y a trois boules rouges, donc $P(R_2)=3\cdot\dfrac15=\dfrac35$.

Cependant, étant donné la première couleur, la probabilité d’un second tirage rouge est $\dfrac24$ après un rouge et $\dfrac34$ après un bleu. Il y a donc deux questions distinctes au sujet du deuxième tirage. Si le premier résultat est inconnu, ajoutez les probabilités des deux chemins. Si on le sait, lisez la probabilité que la branche quitte ce nœud.
:::

## Indépendance de deux événements

:::definizione{#indipendenza titolo="Événements indépendants"}
Dans le tableau des navetteurs, la probabilité de voyager en train est $\dfrac{30}{200}=0.15$ parmi tous les étudiants et $\dfrac{20}{50}=0.4$ parmi les navetteurs. Sachant qu’un étudiant est un voyageur change donc la probabilité de voyager en train. Lorsque l’information $B$ laisse la probabilité de $A$ inchangé, c’est-à-dire $P(A\mid B)=P(A)$, les événements sont appelés indépendants. Multiplier par $P(B)$ et utiliser la règle de multiplication, la condition devient $P(A\cap B)=P(A)P(B)$.

Les événements $A$ et $B$ sont **indépendant** si

$$
P(A\cap B)=P(A)P(B).
$$

Deux événements qui ne sont pas indépendants sont appelés dépendants. Dans le tableau des navetteurs, $P(A\cap B)=\dfrac{20}{200}=0.1$, tandis que $P(A)P(B)=0.15\cdot0.25=0.0375$, donc « train » et « navetteur » sont dépendants.

Par rapport à $P(A\mid B)=P(A)$, la forme du produit a deux avantages. Il est symétrique, donc il indique aussi que $P(B\mid A)=P(B)$ quand $P(A)>0$. Il s’applique également lorsque l’une des probabilités est zéro. Si $P(B)=0$, alors $P(A\cap B)=0$ parce que $A\cap B\subseteq B$, et le produit $P(A)P(B)$ est également zéro, donc un événement de probabilité zéro est indépendant de chaque événement.

Lorsque deux événements sont indépendants, la probabilité qu’ils se réalisent tous les deux est le produit de leurs probabilités. C’est le cas d’épreuves répétées, comme les lancers d’une pièce, à partir desquelles on établira la loi binomiale au chapitre 5.
:::

:::esempio{titolo="Vérifier l’indépendance dans un lancer de dé"}
Lancer un dé équilibré. Soit $A=\{2,4,6\}$ l’événement « obtenir un nombre pair » et $B=\{3,6\}$ l’événement « obtenir un multiple de trois ». La seule face commune aux deux événements est $6$, donc

$$
P(A\cap B)=\frac{1}{6}
=\frac{1}{2}\cdot\frac{1}{3}
=P(A)P(B).
$$

Ces événements sont indépendants bien qu’ils concernent le même lancer. Si l’on sait qu’on a obtenu un multiple de trois, il reste deux possibilités équiprobables, $3$ et $6$, l’une impaire et l’autre paire. Par conséquent, $P(A\mid B)=\dfrac12$, ce qui est égal à $P(A)$.
:::

::::teorema{#indipendenza-complementari titolo="Indépendance et événements contraires"}
Dans l’exemple du dé, $A^c=\{1,3,5\}$ est l’événement « obtenir un nombre impair » et $A^c\cap B=\{3\}$ a pour probabilité $\dfrac16$. Le produit vaut également $P(A^c)P(B)=\dfrac12\cdot\dfrac13=\dfrac16$, donc $A^c$ et $B$ sont aussi indépendants.

Si $A$ et $B$ sont indépendants, les paires $(A^c,B)$, $(A,B^c)$ et $(A^c,B^c)$ sont également indépendantes.

Le théorème est utilisé lorsque l’indépendance est connue pour les événements opérationnels et la question concerne les échecs. Par exemple, si deux appareils fonctionnent indépendamment avec les probabilités $0.9$ et $0.8$, le premier fonctionne et le second échoue avec la probabilité $0.9\cdot0.2=0.18$, et les deux échouent avec la probabilité $0.1\cdot0.2=0.02$.

::grafico{assi=0 xmin=-1.4 xmax=6.4 ymin=-1 ymax=6.4 poligoni="0,0 3,0 3,2 0,2" linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;0,2 6,2" etichette="0.6,0.9,A∩B  ⅙;3.5,0.9,Aᶜ∩B  ⅙;0.6,3.9,A∩Bᶜ  ⅓;3.5,3.9,Aᶜ∩Bᶜ  ⅓;1.3,-0.6,A  ½;4.3,-0.6,Aᶜ  ½;-1.2,0.9,B  ⅓;-1.2,3.9,Bᶜ  ⅔" titolo="Rectangle d’aire $1$ pour un lancer de dé, avec $A=\{2,4,6\}$ et $B=\{3,6\}$. Les largeurs sont $P(A)$ et $P(A^c)$, les hauteurs $P(B)$ et $P(B^c)$. Puisque $A$ et $B$ sont indépendants, le produit de la largeur par la hauteur de chaque rectangle donne la probabilité conjointe des événements correspondants."}

:::dimostrazione
Les événements $A\cap B$ et $A^c\cap B$ sont disjoints et leur union est $B$, donc $P(A^c\cap B)=P(B)-P(A\cap B)$. $A$ et $B$ étant indépendants, $P(A\cap B)=P(A)P(B)$, et donc

$$
\begin{aligned}
P(A^c\cap B)&=P(B)-P(A)P(B)\\[6pt]
&=P(B)\bigl(1-P(A)\bigr)=P(B)P(A^c).
\end{aligned}
$$

Le même calcul avec les rôles de $A$ et $B$ échangés montre que $A$ et $B^c$ sont indépendants. L’application du premier calcul à la paire indépendante $(A,B^c)$, avec $B^c$ à la place de $B$, montre que $A^c$ et $B^c$ sont indépendants.
:::
::::

:::attenzione
Deux événements disjoints de probabilités strictement positives sont dépendants, car savoir que l’un s’est réalisé rend l’autre impossible. Lors d’un même lancer de dé, les événements « obtenir $1$ » et « obtenir $2$ » ont une intersection vide, donc de probabilité nulle. Le produit de leurs probabilités vaut pourtant $\dfrac16\cdot\dfrac16=\dfrac{1}{36}$.
:::

## Partitions et formule des probabilités totales<span id="partitions-et-probabilités-totales"></span>

::::teorema{#totale titolo="Formule des probabilités totales"}
Pour l’urne avec trois boules rouges et deux boules bleues, la probabilité d’un second tirage rouge a été obtenue en ajoutant deux chemins :

$$
P(R_2)=P(R_2\mid R_1)P(R_1)+P(R_2\mid B_1)P(B_1)=\frac24\cdot\frac35+\frac34\cdot\frac25=\frac35.
$$

Les deux conditions $R_1$ et $B_1$ s’excluent mutuellement et couvrent tous les cas. La formule suivante étend ce calcul à n’importe quel nombre de groupes.

Comme au chapitre 3, une **partition** de l’espace échantillon est une famille d’événements disjoints, c’est-à-dire des événements incompatibles, dont l’union est $\Omega$. Soit $B_1,\ldots,B_r$ les événements d’une partition, avec $P(B_i)>0$ pour chaque index $i$. Pour chaque événement $A$,

$$
P(A)=\sum_{i=1}^{r} P(A\mid B_i)P(B_i).
$$

Le nombre $P(B_i)$ est la part du groupe $B_i$, et le nombre $P(A\mid B_i)$ est la probabilité de $A$ dans ce groupe. La formule est donc une moyenne pondérée des probabilités conditionnelles, avec des poids égaux aux parts des groupes. C’est la même règle qui donne la fréquence relative des groupes combinés au chapitre 1.

:::dimostrazione
Chaque résultat de $A$ appartient exactement à un groupe $B_i$. Ainsi, les événements $A\cap B_i$ sont disjoints et leur union est $A$. Par additivité, $P(A)$ est la somme des probabilités $P(A\cap B_i)$. Puisque tous les $P(B_i)$ sont positifs, la règle de multiplication donne $P(A\cap B_i)=P(B_i)P(A\mid B_i)$ pour chaque $i$, et par substitution donne la formule.
:::
::::

:::esempio{titolo="Trois lignes avec des volumes de production différents"}
Lignes de production $B_1$, $B_2$ et $B_3$ fournissent respectivement $50\%$, $30\%$ et $20\%$ des articles. Leurs taux de rejet sont respectivement de $2\%$, $5\%$ et $10\%$, par exemple, $2\%$ des articles de la première ligne sont rejetés. Sélectionnez un élément au hasard, et soit $S$ indiquer l’événement qu’il est rejeté, donc $P(S\mid B_1)=0.02$, $P(S\mid B_2)=0.05$ et $P(S\mid B_3)=0.10$. Chaque élément provient d’une ligne exactement, donc les trois lignes forment une partition et la probabilité totale est

$$
\begin{aligned}
P(S)&=0.50\cdot0.02+0.30\cdot0.05+0.20\cdot0.10\\[6pt]
&=0.010+0.015+0.020=0.045.
\end{aligned}
$$

La figure montre le même calcul pour les éléments $1000$. La première ligne produit des éléments $500$ et les rejette $2\%$, c’est-à-dire $10$ ; de la même manière, $300\cdot0.05=15$ et $200\cdot0.10=20$. Ces nombres sont appelés rejets attendus, parce qu’ils sont les nombres qui correspondent exactement aux probabilités ; parmi les éléments réels de $1000$, chaque ligne peut rejeter quelques-uns de plus ou quelques-uns de moins. Le chapitre 5 donne à ces chiffres le nom général de l’espérance.

::grafico{xmin=-0.28 xmax=3.7 ymin=0 ymax=24 nomi="i,n" poligoni="0.72,0 1.28,0 1.28,10 0.72,10;1.72,0 2.28,0 2.28,15 1.72,15;2.72,0 3.28,0 3.28,20 2.72,20" etichette="0.94,11,10;1.94,16,15;2.94,21,20" titolo="Nombre prévu d’articles rejetés pour 1 000 produits. L’axe i identifie la ligne, et n est le nombre rejeté. La hauteur de la barre est de 45."}

La première ligne produit plus d’articles que la troisième, de sorte que son taux de rejet porte plus de poids dans le total. La valeur $0.045$ se situe entre le taux le plus bas, $0.02$, et le plus élevé, $0.10$, car une moyenne pondérée avec des poids positifs se situe toujours entre la plus petite et la plus grande valeur.
:::

:::osservazione
Une partition peut contenir un groupe de probabilité zéro, par exemple une quatrième ligne fermée pour maintenance. Pour ce groupe, la probabilité conditionnelle n’est pas définie, mais son intersection avec $A$ a la probabilité zéro, car elle est contenue dans un cas de probabilité zéro. Sa contribution à la probabilité totale est donc nulle. Il suffit donc d’appliquer la formule aux catégories ayant un poids positif seulement.
:::

:::osservazione
Avec deux groupes $B$ et $B^c$, la formule donne également une probabilité conditionnelle manquante. Pour les trois lignes, laissez $B=B_1$ être la première ligne. Nous connaissons $P(S)=0.045$, $P(B)=0.5$ et $P(S\mid B)=0.02$, et nous voulons le taux de rejet des éléments des deux autres lignes, soit $P(S\mid B^c)$. La formule avec deux groupes donne $0.045=0.02\cdot0.5+P(S\mid B^c)\cdot0.5$, donc $P(S\mid B^c)=\dfrac{0.045-0.010}{0.5}=0.07$.

Pour tout événement $B$, si $0<P(B)<1$ et $P(A)$, $P(B)$ et $P(A\mid B)$ sont connus, la formule $P(A)=P(A\mid B)P(B)+P(A\mid B^c)\bigl(1-P(B)\bigr)$ est résolue pour $P(A\mid B^c)$ :

$$
P(A\mid B^c)=\frac{P(A)-P(A\mid B)P(B)}{1-P(B)}.
$$

Le numérateur est la probabilité de $A\cap B^c$, une proportion de la population entière (pour les lignes, $0.015+0.020=0.035$). La division par $P(B^c)=1-P(B)$ exprime cette proportion par rapport au groupe hors $B$.
:::

## Inverser le sens du conditionnement

::::teorema{#bayes titolo="Théorème de Bayes"}
Pour les trois lignes, la loi de la probabilité totale commence par les taux de rejet $P(S\mid B_i)$ et donne $P(S)=0.045$. La question opposée commence par un élément rejeté et demande de quelle ligne il provient, c’est-à-dire, il demande $P(B_i\mid S)$. Pour la troisième ligne, la réponse est le rapport de sa contribution aux rejets, $0.020$, à la probabilité de rejet totale, $0.045$, c’est-à-dire $\dfrac49$. Le théorème de Bayes écrit ce rapport en général.

Soit $B_1,\ldots,B_r$ les événements d’une partition avec des probabilités positives, et que $A$ soit un événement avec $P(A)>0$. Après avoir observé $A$, la probabilité de groupe $B_j$ est

$$
P(B_j\mid A)
=\frac{P(A\mid B_j)P(B_j)}
       {\displaystyle\sum_{i=1}^{r}P(A\mid B_i)P(B_i)}.
$$

La quantité $P(B_j)$ est la probabilité **antérieure** du groupe, c’est-à-dire sa probabilité avant l’observation. La quantité $P(B_j\mid A)$ est sa probabilité **postérieure**, calculée après avoir appris que $A$ est arrivé. Le théorème donne la probabilité d’une cause (la ligne d’un objet, un défaut) après avoir observé l’un de ses effets (un rejet, un drapeau d’une inspection).

:::dimostrazione
Selon la définition de la probabilité conditionnelle, $P(B_j\mid A)=\dfrac{P(B_j\cap A)}{P(A)}$. Par la règle de multiplication appliquée au groupe $B_j$, le numérateur est $P(B_j\cap A)=P(B_j)P(A\mid B_j)$. Selon la loi de la probabilité totale, le dénominateur est $P(A)=\sum_{i=1}^{r}P(A\mid B_i)P(B_i)$.
:::
::::

:::esempio{titolo="Provenance d’une pièce rejetée"}
Pour les trois lignes, la contribution du troisième aux rejets est de $P(S\cap B_3)=0.20\cdot0.10=0.020$, de sorte que parmi les éléments rejetés, la proportion de la troisième ligne est de

$$
P(B_3\mid S)=\frac{0.020}{0.045}=\frac{4}{9}.
$$

De la même façon, $P(B_1\mid S)=\dfrac{0.010}{0.045}=\dfrac29$ et $P(B_2\mid S)=\dfrac{0.015}{0.045}=\dfrac13$. La troisième ligne fournit $20\%$ de production, mais son taux de rejet, $0.10$, dépasse le taux global $0.045$. Sa part parmi les articles rejetés, $\dfrac{4}{9}\approx0.44$, dépasse donc sa part de production.

::grafico{xmin=-0.2 xmax=3.8 ymin=0 ymax=50 nomi="i,%" poligoni="0.6,0 0.95,0 0.95,50 0.6,50;1.6,0 1.95,0 1.95,30 1.6,30;2.6,0 2.95,0 2.95,20 2.6,20" linee="1.05,0 1.05,22.22 1.4,22.22 1.4,0;2.05,0 2.05,33.33 2.4,33.33 2.4,0;3.05,0 3.05,44.44 3.4,44.44 3.4,0" etichette="0.6,46,50;1.06,24,22;1.6,32,30;2.06,35,33;2.6,22,20;3.06,46,44" titolo="Pour chaque ligne $i$, la barre ombrée est sa part de production $P(B_i)$ et la barre non remplie sa part des éléments rejetés $P(B_i\mid S)$, tous deux exprimés en pourcentages. Les actions postérieures sont $\dfrac{2}{9}$, $\dfrac{1}{3}$ et $\dfrac{4}{9}$."}
:::

:::osservazione
Deux lignes ont des parts de production $0.9$ et $0.1$ et des taux de rejet $0.02$ et $0.10$. Les produits $P(S\mid B_i)P(B_i)$ sont $0.02\cdot0.9=0.018$ et $0.10\cdot0.1=0.010$. Un élément rejeté est donc plus susceptible d’être tiré de la première ligne, même si la deuxième ligne a le taux de rejet le plus élevé.

Pour classer les probabilités postérieures de plusieurs groupes en fonction du même événement $A$, il suffit de comparer les produits $P(A\mid B_i)P(B_i)$. En effet, toutes les probabilités postérieures ont le même dénominateur positif $P(A)$.
:::

:::esempio{titolo="Actualiser les probabilités après deux observations"}
On choisit au hasard une des deux urnes, chacune ayant la même probabilité d’être choisie. La première contient trois boules rouges et une bleue, la seconde une rouge et trois bleues. Ici, $B_1$ et $B_2$ désignent le choix de la première et de la seconde urne, $R_1$ et $R_2$ les événements « rouge au premier tirage » et « rouge au second tirage ». On tire deux boules avec remise dans l’urne choisie, c’est-à-dire qu’on y remet la première boule avant le second tirage.

Une fois l’urne choisie, la remise rétablit sa composition initiale. La probabilité de tirer une rouge au second tirage est donc la même quelle que soit la couleur de la première boule. Par conséquent

$$
P(R_1\cap R_2\mid B_1)=\frac34\cdot\frac34=\frac9{16},
\qquad
P(R_1\cap R_2\mid B_2)=\frac14\cdot\frac14=\frac1{16}.
$$

Le théorème de Bayes donne

$$
P(B_1\mid R_1\cap R_2)
=\frac{\tfrac12\cdot\tfrac9{16}}
       {\tfrac12\cdot\tfrac9{16}+\tfrac12\cdot\tfrac1{16}}
=\frac9{10}.
$$

Après une boule rouge, les produits $P(R_1\mid B_i)P(B_i)$ valent $\dfrac12\cdot\dfrac34=\dfrac38$ pour la première urne et $\dfrac12\cdot\dfrac14=\dfrac18$ pour la seconde. Leur rapport est donc de $3$ à $1$ et la probabilité a posteriori de la première urne vaut $\dfrac{\frac38}{\frac38+\frac18}=\dfrac34$. Une deuxième boule rouge porte ce rapport à $9$ contre $1$ et la probabilité de la première urne passe à $\dfrac9{10}$.

Si l’on ignore quelle urne a été choisie, les deux tirages sont toutefois dépendants. D’après la formule des probabilités totales, $P(R_2)=\dfrac12\cdot\dfrac34+\dfrac12\cdot\dfrac14=\dfrac12$ et $P(R_1\cap R_2)=\dfrac12\cdot\dfrac9{16}+\dfrac12\cdot\dfrac1{16}=\dfrac5{16}$. Par conséquent, $P(R_2\mid R_1)=\dfrac{\frac5{16}}{\frac12}=\dfrac58$, ce qui diffère de $P(R_2)=\dfrac12$. Un premier tirage rouge rend plus probable le choix de l’urne qui contient le plus de boules rouges, et donc aussi le tirage d’une deuxième boule rouge.

Après $n$ tirages rouges consécutifs, le rapport des produits pour les deux urnes est de $\left(\dfrac34\right)^n$ à $\left(\dfrac14\right)^n$, soit de $3^n$ à $1$. La probabilité a posteriori de la première urne est donc $\dfrac{3^n}{3^n+1}$.

::grafico{xmin=-0.3 xmax=4.6 ymin=0 ymax=100 nomi="n,%" punti="0,50;1,75;2,90;3,96.43;4,98.78" segmenti="1,0,1,75;2,0,2,90;3,0,3,96.43;4,0,4,98.78" etichette="0.15,45,50%;1.15,70,75%;2.15,85,90%" titolo="Probabilité a posteriori de la première urne, en pourcentage, après $n$ tirages rouges consécutifs. Les valeurs sont données par $\dfrac{3^n}{3^n+1}$ pour $n=0,1,2,3,4$."}
:::

## Classificateurs et probabilités de base<span id="méthodes-de-classification-et-fréquences-de-base"></span>

:::definizione{#classificatori titolo="Sensibilité, spécificité et valeurs prédictives"}
Une inspection automatique examine chaque élément et l’indique comme défectueux ou non. Sur les éléments défectueux de $100$ il affiche $90$ et laisse passer $10$ ; sur les éléments non défectueux de $100$, il affiche $5$ par erreur et laisse passer $95$. Une procédure qui assigne chaque unité à l’une des deux classes, ici « flagged » et « unflagged », est appelée classificateur. La probabilité qu’un article soit défectueux avant l’inspection est appelée taux de base, ou prévalence.

Soit $D$ l’événement où un élément est défectueux et $T$ l’événement que l’inspection le signale. Lorsque les groupes de référence ont des probabilités positives, les quantités suivantes sont définies.

- Le **sensibilité** est $P(T\mid D)$, la probabilité d’être signalé parmi les articles défectueux. Dans l’exemple, c’est $\dfrac{90}{100}=0.90$.
- Le **spécificité** est $P(T^c\mid D^c)$, la probabilité de ne pas être signalé parmi les éléments non défectueux. Dans l’exemple, c’est $\dfrac{95}{100}=0.95$.
- Il y a deux **valeurs prédictives**. La valeur prédictive positive est $P(D\mid T)$, la probabilité qu’un élément signalé soit défectueux. La valeur prédictive négative est $P(D^c\mid T^c)$, la probabilité qu’un élément non affecté soit non défective.

La sensibilité et la spécificité ont l’état réel de l’élément, défectueux ou non, comme groupe de référence. Les valeurs prédictives ont le résultat de l’inspection, signalé ou non, comme groupe de référence, et elles dépendent également de la prévalence.

Un élément défectueux signalé est un vrai positif et un élément non défectueux signalé est un faux positif ; un élément défectueux non signalé est un faux négatif. La probabilité faussement positive est $P(T\mid D^c)=1-P(T^c\mid D^c)$, dans l’exemple $1-0.95=0.05$. La probabilité fausse-négative est $P(T^c\mid D)=1-P(T\mid D)$, dans l’exemple $1-0.90=0.10$. Les deux sont obtenus avec le complément sous une condition fixe.
:::

:::esempio{titolo="Un défaut rare et de nombreuses fausses alertes"}
Supposons que la prévalence soit $P(D)=0.02$ et que l’inspection ait une sensibilité $0.90$ et une spécificité $0.95$. Appliquer ces probabilités aux éléments $10\,000$. Il y a des articles défectueux $10\,000\cdot0.02=200$ et les drapeaux d’inspection $0.90\cdot200=180$. Il y a des objets non défectueux $9800$ et les drapeaux d’inspection $0.05\cdot9800=490$. Comme pour les rejets des trois lignes, on s’attend à ce que ces chiffres soient comptés.

| État | Flaggué | Sans emploi | Total général |
| --- | ---: | ---: | ---: |
| Défaut | 180 | 20 | 200 |
| Non-défaut | 490 | 9310 | 9800 |
| Total général | 670 | 9330 | 10000 |

Parmi les éléments marqués, la proportion qui est défectueuse, c’est-à-dire la valeur prédictive positive, est $\dfrac{180}{670}=\dfrac{18}{67}\approx0.269$. Parmi les éléments non flattés, la proportion qui n’est pas défective, c’est-à-dire la valeur prédictive négative, est $\dfrac{9310}{9330}=\dfrac{931}{933}\approx0.998$. Parmi les éléments marqués $670$, $490$ sont faux positifs et $180$ sont vrais positifs. Les faux positifs sont plus nombreux parce que les articles non défectueux sont $49$ fois plus nombreux que ceux défectueux, et $5\%$ des articles $9800$ dépasse $90\%$ des articles $200$.
:::

:::osservazione
Soit $p=P(D)$ la prévalence, $s=P(T\mid D)$ la sensibilité et $f=P(T\mid D^c)$ la probabilité faussement positive. Par la règle de multiplication, les vrais positifs ont la probabilité $P(D\cap T)=sp$ et faux positifs $P(D^c\cap T)=f(1-p)$ ; leur somme est $P(T)$. Pour $0<p<1$ et $P(T)>0$, le théorème de Bayes donne alors la valeur prédictive positive, indiquée par le PPV dans la figure :

$$
P(D\mid T)=\frac{sp}{sp+f(1-p)}.
$$

Avec $s=0.9$ et $f=0.05$, à une prévalence de $2\%$, le numérateur est $0.018$ et le dénominateur $0.018+0.049=0.067$, de sorte que la valeur prédictive positive est d’environ $0.27$, comme dans l’exemple. Si la prévalence atteint $10\%$, le numérateur atteint $0.09$ et le dénominateur est $0.09+0.045=0.135$, de sorte que la valeur prédictive positive atteint $\dfrac{2}{3}$. La même inspection a donc des valeurs prédictives différentes dans les cycles de production avec une prévalence différente.

::grafico{f="0.9*x/(0.05+0.0085*x)" xmin=0 xmax=20 ymin=0 ymax=90 nomi="p,VPP" legenda=0 punti="2,26.865672;10,66.666667" segmenti="2,0,2,26.865672;10,0,10,66.666667" etichette="2.7,25,27%;10.8,63,67%" titolo="Valeur prédictive positive (PPV) en fonction de la proportion de défauts p, les deux montrés en pourcentages. Le taux de faux positifs est de 5 % et la sensibilité de 90 %."}

:::

:::esempio{titolo="Prévalence du défaut nécessaire pour que la moitié des drapeaux soient corrects"}
Drapeaux d’inspection $\dfrac45$ d’articles défectueux et $\dfrac15$ d’articles non défectueux. Déterminer la prévalence $p$ pour laquelle exactement la moitié des objets marqués sont défectueux. Cela se produit lorsque les vrais positifs et faux positifs ont la même probabilité. Par la règle de multiplication, les vrais positifs ont la probabilité $\dfrac45p$ et faux positifs $\dfrac15(1-p)$, donc la condition est

$$
\frac45p=\frac15(1-p).
$$

Multiplier par $5$ donne $4p=1-p$, donc $5p=1$ et $p=\dfrac15$.

Pour vérifier le résultat, parmi les éléments $100$ il y a $20$ défectueux et $80$ non défectueux. Les drapeaux d’inspection $\dfrac45\cdot20=16$ et les articles non défectueux $\dfrac15\cdot80=16$, de sorte que la moitié des articles marqués sont défectueux. Si la prévalence est inférieure à $\dfrac15$, les vrais positifs diminuent et les faux positifs augmentent, de sorte que la valeur prédictive positive tombe sous $\dfrac12$.
:::

## Indépendance mutuelle de plusieurs événements<span id="plusieurs-événements-et-indépendance-mutuelle"></span>

:::definizione{#mutua titolo="Indépendance mutuelle"}
Lancer trois fois une pièce équilibrée. Chacune des $8$ suites de résultats « pile » et « face » a pour probabilité $\dfrac18$. La probabilité d’obtenir trois fois face est donc $\dfrac18=\dfrac12\cdot\dfrac12\cdot\dfrac12$. Pour chaque paire de lancers, la probabilité d’obtenir deux fois face vaut aussi $\dfrac14=\dfrac12\cdot\dfrac12$. L’indépendance de plus de deux événements exige que la règle du produit soit vérifiée pour chaque groupe d’événements, comme ici pour les trois lancers.

Les événements $A_1,\ldots,A_n$ sont **mutuellement indépendants** si, pour chaque sous-ensemble $I$ d’au moins deux indices, la probabilité d’intersection des événements sélectionnés est égale au produit de leurs probabilités :

$$
P\left(\bigcap_{i\in I} A_i\right)=\prod_{i\in I}P(A_i).
$$

Le symbole $\bigcap_{i\in I}A_i$ indique l’intersection des événements $A_i$ avec l’index dans $I$, et le symbole $\prod$ (lire « produit ») indique le produit des facteurs, tout comme $\sum$ indique la somme. Pour trois événements $A$, $B$ et $C$, quatre identités doivent donc être conservées, une pour chaque paire et une pour le triple :

- $P(A\cap B)=P(A)P(B)$;
- $P(A\cap C)=P(A)P(C)$;
- $P(B\cap C)=P(B)P(C)$;
- $P(A\cap B\cap C)=P(A)P(B)P(C)$.

Quant à deux événements, si $A_1,\ldots,A_n$ est mutuellement indépendant, les événements obtenus sont aussi en remplaçant certains d’entre eux par leurs compléments. Cela est prouvé en répétant le calcul du théorème **Indépendance et événements contraires** un événement à la fois.

Avec des essais indépendants, la probabilité que tous réussissent est le résultat des probabilités de succès des essais individuels. Le même calcul donne la probabilité que tous les composants d’un système fonctionnent.
:::

:::attenzione{titolo="Événements indépendants deux à deux sans être mutuellement indépendants"}
Lancer deux pièces équilibrées indépendamment. Soit $A$ l’événement « obtenir face avec la première pièce », $B$ l’événement « obtenir face avec la deuxième pièce » et $C$ l’événement « obtenir deux résultats identiques ». Chaque événement a pour probabilité $\dfrac{1}{2}$. Chaque intersection de deux événements contient seulement l’issue « face, face » et a donc pour probabilité $\dfrac{1}{4}$, le produit des probabilités correspondantes.

L’intersection des trois événements contient elle aussi uniquement l’issue « face, face » et a donc pour probabilité $\dfrac{1}{4}$, alors que le produit des trois probabilités vaut $\dfrac{1}{8}$. Les événements sont indépendants deux à deux, mais ne sont pas mutuellement indépendants. En effet, si l’on sait que les deux pièces ont donné face, les résultats sont forcément identiques, donc $P(C\mid A\cap B)=1$, alors que $P(C)=\dfrac12$.
:::

:::esempio{titolo="Composants en série et en parallèle"}
Le **fiabilité** d’un système est la probabilité que le système fonctionne. Trois composants fonctionnent de façon indépendante avec les probabilités $p_1$, $p_2$ et $p_3$ ; le composant $i$ échoue avec la probabilité $1-p_i$.

- En série, le système ne fonctionne que lorsque les trois composants fonctionnent. Par indépendance mutuelle, sa fiabilité est $p_1p_2p_3$.
- En parallèle, un seul composant de travail suffit, de sorte que le système échoue seulement lorsque les trois composants échouent. Les trois échecs sont mutuellement indépendants, car ils sont le complément d’événements mutuellement indépendants. Par conséquent, la probabilité que les trois échouent est le produit $(1-p_1)(1-p_2)(1-p_3)$, et par la règle de complément la fiabilité est $1-(1-p_1)(1-p_2)(1-p_3)$.

Avec $p_1=0.9$, $p_2=0.8$ et $p_3=0.7$, la configuration de la série est fiable $0.9\cdot0.8\cdot0.7=0.504$. Dans la configuration parallèle, la probabilité de défaillance complète est $0.1\cdot0.2\cdot0.3=0.006$, donc la fiabilité est $1-0.006=0.994$.

::grafico{assi=0 xmin=-0.4 xmax=9 ymin=-0.3 ymax=6.6 poligoni="1.4,5.2 3,5.2 3,6 1.4,6;3.8,5.2 5.4,5.2 5.4,6 3.8,6;6.2,5.2 7.8,5.2 7.8,6 6.2,6;3.4,0 5,0 5,0.8 3.4,0.8;3.4,1.4 5,1.4 5,2.2 3.4,2.2;3.4,2.8 5,2.8 5,3.6 3.4,3.6" linee="0.6,5.6 1.4,5.6;3,5.6 3.8,5.6;5.4,5.6 6.2,5.6;7.8,5.6 8.6,5.6;0.6,1.8 2.2,1.8;2.2,0.4 2.2,3.2;2.2,0.4 3.4,0.4;2.2,1.8 3.4,1.8;2.2,3.2 3.4,3.2;5,0.4 6.2,0.4;5,1.8 6.2,1.8;5,3.2 6.2,3.2;6.2,0.4 6.2,3.2;6.2,1.8 7.8,1.8" etichette="1.65,5.5,C₁ · 0.9;4.05,5.5,C₂ · 0.8;6.45,5.5,C₃ · 0.7;3.65,3.1,C₁ · 0.9;3.65,1.7,C₂ · 0.8;3.65,0.3,C₃ · 0.7;0.6,6.25,en série;0.6,4.1,en parallèle" titolo="Les mêmes trois composants connectés en série (top) et en parallèle (bottom). La probabilité de fonctionnement de chaque composant apparaît à côté de son nom. Les passifs sont $0.504$ et $0.994$."}
:::

:::esempio{titolo="Exactement deux composants en état de marche"}
Trois composants fonctionnent de façon indépendante avec les probabilités $\dfrac12$, $\dfrac23$ et $\dfrac34$. Soit $F_i$ l’événement qui fonctionne avec le composant $i$, donc $F_i^c$ est l’événement qui échoue avec le composant $i$. Exactement deux composants fonctionnent lorsque le premier, le second, ou le troisième échoue et les deux autres travaux. Chaque configuration a un seul défaut, dans une position différente, de sorte que les trois cas sont disjoints. Puisque les événements et les défaillances d’exploitation sont mutuellement indépendants, la probabilité de chaque configuration est le produit des probabilités pour les composants individuels :

$$
\begin{aligned}
P(F_1^c\cap F_2\cap F_3)&=\frac12\cdot\frac23\cdot\frac34=\frac14,\\[6pt]
P(F_1\cap F_2^c\cap F_3)&=\frac12\cdot\frac13\cdot\frac34=\frac18,\\[6pt]
P(F_1\cap F_2\cap F_3^c)&=\frac12\cdot\frac23\cdot\frac14=\frac1{12}.
\end{aligned}
$$

La somme est $\dfrac14+\dfrac18+\dfrac1{12}=\dfrac{11}{24}$. Si le système nécessite deux composants de travail *au moins*, ajoutez la configuration dans laquelle les trois fonctionnent. Sa probabilité est de $\dfrac12\cdot\dfrac23\cdot\dfrac34=\dfrac14$, donc la fiabilité du système est de $\dfrac{11}{24}+\dfrac{6}{24}=\dfrac{17}{24}$. Changer « exactement » en « au moins » change l’événement d’intérêt, tandis que la probabilité de chaque configuration reste la même.
:::
