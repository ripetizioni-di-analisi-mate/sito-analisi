---
titolo: "Introduction aux probabilités"
sommario: "Décrire les événements dans une situation d’équiprobabilité et dénombrer les issues à l’aide de tableaux et d’arbres. Étudier les probabilités conditionnelles et les fréquences observées."
---

## Expériences aléatoires, issues et événements

:::definizione{#eventi titolo="Univers des possibles et choix des observations"}
Une **expérience aléatoire** est une expérience dont on ne connaît pas le résultat à l’avance, comme le lancer d’un dé ou le tirage d’une boule dans un sac. Chaque résultat possible est une **issue**.

L’**univers** est l’ensemble de toutes les issues possibles. On le note $\Omega$, la lettre grecque oméga majuscule. Pour un dé, $\Omega=\{1,2,3,4,5,6\}$.

Un **événement** est un sous-ensemble de $\Omega$, c’est-à-dire un ensemble d’issues. On écrit $E\subseteq\Omega$ (le symbole $\subseteq$ se lit « est inclus dans »). L’événement $E$ se réalise si l’issue obtenue appartient à $E$. Pour un dé, « obtenir un nombre pair » est l’événement $E=\{2,4,6\}$, qui se réalise par exemple si l’on obtient $4$.

Deux événements sont spéciaux.

- Le ensemble vide $\varnothing$, qui ne contient aucun résultat, est l’**événement impossible**.
- L’ensemble de $\Omega$ est le **certains événements**, car chaque résultat lui appartient.

Les issues dépendent de ce que l’on choisit de relever. Lorsqu’on lance deux fois une pièce, on peut conserver l’ordre des lancers. En notant $H$ pour face et $T$ pour pile, l’univers est $\{HH,HT,TH,TT\}$, où $HT$ signifie face au premier lancer et pile au second. L’événement « obtenir exactement une fois face » comporte deux issues, $HT$ et $TH$. Si l’on ne relève que le nombre de faces obtenues, il y a trois valeurs possibles, $0$, $1$ et $2$. La valeur $1$ regroupe les deux issues $HT$ et $TH$ du modèle précédent.
:::

:::esempio{titolo="Des issues qui donnent le même nombre"}
Dans la grille, chaque couple ordonné occupe une case. Le premier lancer détermine la ligne et le second la colonne. L’événement « obtenir exactement une fois face » correspond aux deux cases situées hors de la diagonale principale, $HT$ et $TH$.

Pour une pièce **équilibrée**, pile et face sont équiprobables. Si les lancers sont indépendants, les quatre cases ont la même probabilité $\dfrac14$. En regroupant les issues selon le nombre de faces obtenues, on obtient des probabilités différentes.

- $0$ fois face, uniquement $TT$, de probabilité $\dfrac14$.
- $1$ fois face, $HT$ et $TH$, de probabilité totale $\dfrac24=\dfrac12$.
- $2$ fois face, uniquement $HH$, de probabilité $\dfrac14$.

::grafico{assi=0 xmin=-0.75 xmax=3.2 ymin=-0.7 ymax=3.2 linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;1.3,0 1.3,2.6;0,1.3 2.6,1.3" etichette="0.65,1.95,HH;1.95,1.95,HT;0.65,0.65,TH;1.95,0.65,TT;0.65,2.92,H;1.95,2.92,T;-0.32,1.95,H;-0.32,0.65,T" titolo="Le premier lancer détermine la ligne et le second détermine la colonne"}
:::

## Probabilité classique et poids des catégories

::::teorema{#classica titolo="Compter les résultats tout aussi probables"}
Les issues sont **équiprobables** lorsqu’elles ont toutes la même probabilité. On choisit un objet **uniformément** (ou « au hasard ») lorsque chaque objet a la même probabilité d’être choisi, comme lors d’un tirage à l’aveugle dans un sac de boules identiques au toucher.

Si $\Omega$ contient des résultats $N>0$ tout aussi probables et que l’événement $E$ en contient $n$, la probabilité de $E$ est
$$
P(E)=\frac{n}{N}=\frac{\text{nombre de résultats favorables}}{\text{Nombre de résultats possibles}}.
$$
Par exemple, avec un dé **équilibré**, dont les six faces sont équiprobables, l’événement « obtenir un nombre pair » comporte $3$ issues sur $6$, donc $P(\text{pair})=\dfrac36=\dfrac12$. Le nombre d’éléments d’un événement se note aussi $|E|$ ou $\#E$, d’où $P(E)=\dfrac{|E|}{|\Omega|}$.

Comme $0\le n\le N$, ce rapport est compris entre $0$ et $1$. Il est égal à $0$ pour l’événement impossible, qui a $n=0$, et $1$ pour l’événement, qui a $n=N$.

La même idée s’applique à un spinner qui s’arrête à un point uniformément choisi. Un secteur avec un angle de $\alpha$ degrés ($\alpha$ est la lettre alpha grecque) a probabilité $\dfrac{\alpha}{360}$. Un secteur de $90^\circ$ a donc la probabilité $\dfrac{90}{360}=\dfrac14$.

:::dimostrazione
Les résultats $N$ sont de type **mutuellement exclusifs**, c’est-à-dire que deux résultats différents ne peuvent pas se produire ensemble. Ils couvrent également toutes les possibilités. Par conséquent, leurs probabilités s’ajoutent à $1$. Si tous ont la même valeur $p$, la somme est $Np=1$, donc $p=\dfrac1N$. L’événement $E$ se compose de résultats $n$ mutuellement exclusifs, chacun avec la probabilité $\dfrac1N$, donc
$$
P(E)=n\cdot\frac1N=\frac nN.
$$
:::
::::

:::esempio{titolo="Différentes couleurs, également probablement des tuiles individuelles"}
Un sac contient quatre tuiles orange et deux tuiles violettes, identiques au toucher. Les résultats tout aussi probables sont les tuiles individuelles. La numérotation des tuiles de $1$ à $6$ montre les six résultats élémentaires. Quatre sont oranges et deux sont violets, donc
$$
P(\text{orange})=\frac46=\frac23,\qquad P(\text{pourpre})=\frac26=\frac13.
$$
Il n’y a que deux noms de couleur. Si les deux couleurs étaient considérées comme les résultats possibles, chacune aurait la probabilité $\dfrac12$, c’est-à-dire le même poids pour les catégories contenant différents nombres de carreaux.

::grafico{assi=0 xmin=-0.1 xmax=3.55 ymin=-0.8 ymax=4.8 poligoni="0.48,0 1.34,0 1.34,4 0.48,4;2,0 2.86,0 2.86,2 2,2" linee="0.15,0 3.21,0" etichette="0.4,-0.42,Orange;2.05,-0.42,Violet;0.83,4.37,4;2.35,2.37,2" titolo="Les hauteurs de barre comptent les résultats élémentaires de chaque couleur"}
:::

:::esempio{titolo="Un même dé, deux modèles de probabilité"}
Avec un dé **truqué**, la face $6$ a un poids double de celui de chacune des autres faces, toutes de même poids. Le **poids** d’une face est sa probabilité. Si chacune des faces de $1$ à $5$ a un poids $p$, la face $6$ a un poids $2p$. La somme des poids des six faces vaut $1$, donc
$$
5p+2p=1,\qquad 7p=1,\qquad p=\frac17.
$$
L’événement « pair score » se compose de $2$, $4$ et $6$. Dans ce modèle, sa probabilité est
$$
\frac17+\frac17+\frac27=\frac47.
$$

Avec un dé équilibré, ces trois mêmes faces ont une probabilité totale de $\dfrac36=\dfrac12$. Les deux modèles ont le même univers, mais des poids différents. Si les issues ne sont pas équiprobables, le rapport $\dfrac nN$ ne s’applique pas. On calcule alors la probabilité d’un événement en additionnant les poids de ses issues.
:::

## Événement contraire et questions du type « au moins un »<span id="compléments-et-événements-au-moins-un"></span>

::::teorema{#complementare titolo="Soustraire la probabilité d’un événement de celle de l’événement certain"}
Le **complémentaire** de $E$ est l’événement formé des issues de $\Omega$ qui n’appartiennent pas à $E$. Il se note $E^c=\Omega\setminus E$ (lire « oméga moins $E$ ») ou $\overline E$ et s’appelle aussi **événement contraire**. Il se réalise exactement lorsque $E$ ne se réalise pas. On a
$$
P(E^c)=1-P(E).
$$
Avec un dé équilibré, le contraire d’« obtenir un $6$ » est « obtenir un nombre de $1$ à $5$ », de probabilité $1-\dfrac16=\dfrac56$.

:::dimostrazione
Chaque résultat appartient exactement à $E$ et $E^c$, et ensemble, les deux événements composent tous les $\Omega$. Par conséquent, $P(E)+P(E^c)=P(\Omega)=1$. La soustraction de $P(E)$ des deux côtés donne $P(E^c)=1-P(E)$.
:::
::::

:::esempio{titolo="Au moins un six en deux lancers"}
On lance deux fois un dé équilibré. Les issues sont les $6\cdot6=36$ couples ordonnés $(\text{premier},\text{deuxième})$, tous équiprobables. L’événement « obtenir au moins un six » se réalise si l’on obtient six au premier lancer, au second ou aux deux. En additionnant les cas « six au premier lancer » et « six au second », on compterait deux fois le couple $(6,6)$.

L’événement contraire est plus simple à dénombrer. Pour n’obtenir aucun six, chaque lancer doit donner l’une des cinq valeurs de $1$ à $5$. Cet événement comporte donc $5\cdot5=25$ couples sur $36$ et
$$
P(\text{au moins un six})=1-\frac{25}{36}=\frac{36-25}{36}=\frac{11}{36}.
$$
La grille met en évidence la ligne et la colonne qui contiennent un six. Le point $(6,6)$ est partagé par les deux droites et est une seule paire, il y a donc des points $6+6-1=11$.

::grafico{xmin=0 xmax=7 ymin=0 ymax=7 linee="1,6 6,6 6,1" punti="1,6;2,6;3,6;4,6;5,6;6,6;6,1;6,2;6,3;6,4;6,5" nomi="Premier,Deuxième" titolo="Onze paires ordonnées ont au moins une coordonnée égale à 6"}
:::

## Réunions, intersections et événements incompatibles

::::teorema{#unione titolo="Ajout de probabilités avec chevauchement"}
Compte tenu de deux événements $A$ et $B$, nous utilisons trois opérations déjà rencontrées avec des ensembles.

- L’**Union européenne** $A\cup B$ (« $A$ ou $B$ ») contient les résultats qui se trouvent dans au moins un des deux événements.
- L’**intersection** $A\cap B$ (« $A$ et $B$ ») contient les résultats qui sont dans les deux.
- La **différence** $A\setminus B$ (« $A$ mais pas $B$ ») contient les résultats de $A$ qui ne sont pas dans $B$.

On a
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$
Par exemple, avec un dé équilibré, soit $A$ l’événement « obtenir un nombre pair » et $B$ l’événement « obtenir un nombre supérieur à $3$ ». Alors $A\cap B=\{4,6\}$ et $P(A\cup B)=\dfrac36+\dfrac36-\dfrac26=\dfrac46$. En effet, $A\cup B=\{2,4,5,6\}$.

:::dimostrazione
La réunion se divise en trois régions sans résultats communs, $A\setminus B$, $A\cap B$ et $B\setminus A$. Par conséquent, $P(A\cup B)$ est la somme des probabilités des trois régions. Dans la somme $P(A)+P(B)$ la région $A\setminus B$ apparaît une fois, à l’intérieur de $P(A)$, et la région $B\setminus A$ apparaît une fois, à l’intérieur de $P(B)$. La région du milieu $A\cap B$ apparaît deux fois, car elle se trouve à la fois dans $A$ et $B$. Soustraire $P(A\cap B)$ une fois laisse chaque région comptée exactement une fois, et cela donne $P(A\cup B)$.
:::
::::

:::esempio{titolo="Trouver le chevauchement de trois totaux"}
Sur cent participants, $56$ a choisi l’activité $A$, $38$ a choisi l’activité $B$, et $74$ a choisi au moins une activité. Une personne est sélectionnée uniformément, de sorte que chaque probabilité est le nombre divisé par cent. La formule syndicale est également valable pour les comptes, de sorte que le nombre de personnes qui ont choisi les deux activités est de
$$
56+38-74=20.
$$
Les autres régions du diagramme suivent de cela.

- $A$ seulement : $56-20=36$.
- $B$ seulement : $38-20=18$.
- Ni l’un ni l’autre : $100-74=26$.

Les quatre régions ajoutent à $36+20+18+26=100$.

::venn{zone="ab" elementi="a:36;ab:20;b:18;u:26" nomi="A,B" universo=1 titolo="Le chevauchement compte les participants qui ont choisi les deux activités"}

Deux événements sont **mutuellement exclusifs** lorsqu’ils ne peuvent pas se produire ensemble, c’est-à-dire lorsque $A\cap B=\varnothing$. Dans ce cas, $P(A\cap B)=0$ et la formule deviennent $P(A\cup B)=P(A)+P(B)$, car chaque résultat est compté au plus une fois. Dans l’exemple, le chevauchement contient vingt personnes, de sorte que la somme directe $56+38=94$ dépasse par $20$ le nombre $74$ de personnes dans la réunion.
:::

:::esempio{titolo="Vérifier si deux probabilités peuvent correspondre au même modèle"}
Soit $P(A)=\dfrac34$ et $P(B)=\dfrac23$. Leur somme est $\dfrac34+\dfrac23=\dfrac{17}{12}$, plus grande qu’un. Comme $P(A\cup B)\le1$, la formule syndicale donne
$$
P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge\frac34+\frac23-1=\frac{9+8-12}{12}=\frac5{12}.
$$
La valeur la plus faible, $\dfrac5{12}$, est atteinte lorsque l’union est l’espace d’échantillonnage entier, c’est-à-dire lorsque aucun résultat n’est en dehors des deux événements. Un modèle qui atteint douze résultats tout aussi probables, répartis comme suit.

- Cinq dans le chevauchement $A\cap B$.
- Quatre en $A$ seulement, donc $|A|=4+5=9$ et $P(A)=\dfrac9{12}=\dfrac34$.
- Trois en $B$ seulement, donc $|B|=3+5=8$ et $P(B)=\dfrac8{12}=\dfrac23$.

Les trois régions ajoutent à $5+4+3=12$.

Une intersection proposée de $\dfrac13=\dfrac4{12}$ donnerait plutôt $P(A\cup B)=\dfrac{9+8-4}{12}=\dfrac{13}{12}$, plus d’un. Il est donc incompatible avec le **probabilités marginales**, c’est-à-dire avec les probabilités $P(A)$ et $P(B)$ des événements uniques. Le comptage des régions exclut la proposition et montre que la borne inférieure $\dfrac5{12}$ peut être atteinte.
:::

## Expériences composées et arbres de probabilités<span id="expériences-et-diagrammes-darbres-composés"></span>

:::definizione{#composti titolo="Chemins et couples ordonnés"}
Une expérience peut comporter plusieurs épreuves successives, comme deux lancers d’un dé. Une issue complète précise le résultat de chaque épreuve dans l’ordre où elles ont lieu. Pour deux épreuves, l’issue est un **couple ordonné**. L’ordre compte, car $(1,6)$ et $(6,1)$ sont des issues distinctes.

Un **diagramme de l’arbre** représente ces essais.

- Chaque **nœud** (point de l’arbre) décrit la situation atteinte jusqu’à présent.
- Chaque **branche** (ou bord) mène du noeud au résultat du prochain essai et porte la probabilité de ce résultat dans la situation du noeud.
- Un **chemin** va du début à la fin de l’arbre et correspond à un résultat complet.

La probabilité d’un chemin est le produit des probabilités de ses branches. Si un événement correspond à plusieurs chemins, on additionne leurs probabilités car les issues complètes sont incompatibles deux à deux. Par exemple, lorsqu’on lance deux fois une pièce équilibrée, le chemin « face puis pile » a pour probabilité $\dfrac12\cdot\dfrac12=\dfrac14$. L’événement « une fois face et une fois pile » regroupe les chemins $HT$ et $TH$ et a donc pour probabilité $\dfrac14+\dfrac14=\dfrac12$.
:::

:::esempio{titolo="Deux sommes de probabilités différentes lors de deux lancers d’un dé"}
On lance deux fois un dé équilibré. Les lancers sont indépendants, c’est-à-dire qu’ils ne s’influencent pas. Les $36$ couples ordonnés sont équiprobables.

- Le total $7$ vient des six paires $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$, donc il a la probabilité $\dfrac6{36}=\dfrac16$.
- Le $8$ total vient des cinq paires $(2,6),(3,5),(4,4),(5,3),(6,2)$, donc il a la probabilité $\dfrac5{36}$.

D’une paire à l’autre, le premier nombre monte d’une et la seconde descend d’une, donc le total reste le même et les points sont sur une diagonale. Dans le total $8$, la paire $(4,4)$ a des coordonnées égales et les échanger donne la même paire, donc elle est comptée une seule fois.

::grafico{xmin=0 xmax=7 ymin=0 ymax=7 linee="1,6 6,1;2,6 6,2" punti="1,6;2,5;3,4;4,3;5,2;6,1;2,6;3,5;4,4;5,3;6,2" nomi="Premier,Deuxième" titolo="Le total de 7 a six points sur sa diagonale. Le total de 8 a cinq."}
:::

## Indépendance

:::definizione{#indipendenza titolo="Vérification de l’indépendance à travers l’intersection"}
Deux événements $A$ et $B$ sont **indépendant** si
$$
P(A\cap B)=P(A)P(B).
$$
En termes, la probabilité que les deux se produisent est le produit des deux probabilités. Pour vérifier l’indépendance, les deux membres sont calculés et comparés. Si elles sont différentes, les événements sont appelés **à charge**.

Un exemple typique est le tirage **avec remise**, où l’on remet la boule tirée dans le sac avant le tirage suivant. Le sac retrouve sa composition initiale, si bien que le premier résultat ne change pas les probabilités du second tirage. Si le sac contient deux boules rouges sur cinq, la probabilité de tirer deux boules rouges avec remise vaut
$$
\frac25\cdot\frac25=\frac4{25}.
$$
:::

:::esempio{titolo="Deux questions sur le même nombre"}
Un entier est choisi uniformément de $1$ à $8$. Soit $A$ l’événement « le nombre est pair » et $B$ l’événement « le nombre est supérieur à $4$ ». Chacun contient quatre des huit résultats, donc $P(A)=P(B)=\dfrac12$. Les numéros communs sont $6$ et $8$, donc
$$
\begin{aligned}
P(A\cap B)&=\frac28=\frac14,\\[6pt]
P(A)P(B)&=\frac12\cdot\frac12=\frac14.
\end{aligned}
$$
Les deux valeurs sont égales, donc $A$ et $B$ sont indépendantes. La proportion de nombres pairs est en effet la même de part et d’autre de $4$. Parmi $1,2,3,4$, deux nombres sur quatre sont pairs, et parmi $5,6,7,8$, deux nombres sur quatre sont également pairs. L’indépendance peut donc se produire entre deux événements de la même expérience.

::venn{zone="ab" elementi="a:2,4;ab:6,8;b:5,7;u:1,3" nomi="A,B" universo=1 titolo="Le chevauchement comporte deux des huit résultats suivants :"}

Deux événements incompatibles de probabilités strictement positives ne sont pas indépendants. En effet, le produit $P(A)P(B)$ est strictement positif, tandis que $P(A\cap B)=0$ car l’intersection est vide. Pour un lancer de dé, les événements « obtenir un $1$ » et « obtenir un $2$ » ont un produit de probabilités égal à $\dfrac16\cdot\dfrac16=\dfrac1{36}$ et une intersection de probabilité $0$.
:::

:::osservazione{titolo="Indépendance et événement contraire"}
Soient $A$ et $B$ indépendants. Les résultats de $A$ se divisent en ceux qui sont également dans $B$ et ceux qui sont dans $B^c$, donc $P(A)=P(A\cap B)+P(A\cap B^c)$. La soustraction $P(A\cap B)$ donne
$$
\begin{aligned}
P(A\cap B^c)&=P(A)-P(A\cap B)\\[6pt]
&=P(A)-P(A)P(B)\\[6pt]
&=P(A)(1-P(B))=P(A)P(B^c).
\end{aligned}
$$
La deuxième étape utilise l’indépendance ; la troisième facteur est $P(A)$ et $1-P(B)=P(B^c)$. $A$ et $B^c$ sont donc également indépendants.

Par exemple, deux essais indépendants réussissent avec les probabilités $\dfrac23$ et $\dfrac14$. « Succèder seulement sur le premier » signifie réussir sur le premier et échouer sur le second. La défaillance de la seconde a la probabilité $1-\dfrac14=\dfrac34$, donc
$$
P(\text{seulement la première})=\frac23\cdot\frac34=\frac12.
$$
:::

## Tirages sans remise<span id="dessin-sans-remplacement"></span>

:::esempio{#dipendenza titolo="Mise à jour du sac après le premier tirage"}
Lors d’un tirage **sans remise**, la boule tirée reste hors du sac. Après chaque tirage, le nombre total de boules et le nombre de boules de la couleur tirée changent.

Un sac contient trois boules rouges $R$ et deux boules bleues $B$. On effectue deux tirages uniformes sans remise.

- Si la première boule est rouge, il reste deux rouges et deux bleues, soit quatre boules.
- Si le premier est bleu, il reste trois rouges et un bleu.

Les probabilités des branches du second tirage dépendent donc du premier résultat. Dans l’arbre, le nœud intermédiaire du haut correspond au sac contenant deux boules rouges et deux bleues, celui du bas au sac contenant trois rouges et une bleue.

::grafico{assi=0 xmin=-0.7 xmax=7.6 ymin=-4 ymax=4 linee="0,0 3,2 6,3;3,2 6,1;0,0 3,-2 6,-1;3,-2 6,-3" etichette="1.5,1.85,3/5;1.5,-1.85,2/5;4.5,3.1,2/4;4.5,0.9,2/4;4.5,-0.9,3/4;4.5,-3.1,1/4;6.6,3,RR;6.6,1,RB;6.6,-1,BR;6.6,-3,BB" titolo="Les deux nœuds intermédiaires représentent des compositions différentes du sac"}

La probabilité de chaque chemin est le produit de ses deux branches.

| Voie | Première étape | Deuxième étape | Probabilité de la trajectoire |
|---|---|---|---|
| $RR$ | $\dfrac35$ | $\dfrac24$ | $\dfrac3{10}$ |
| $RB$ | $\dfrac35$ | $\dfrac24$ | $\dfrac3{10}$ |
| $BR$ | $\dfrac25$ | $\dfrac34$ | $\dfrac3{10}$ |
| $BB$ | $\dfrac25$ | $\dfrac14$ | $\dfrac1{10}$ |

L’événement « deux couleurs différentes » se compose des chemins $RB$ et $BR$, donc il a la probabilité $\dfrac3{10}+\dfrac3{10}=\dfrac35$.

On retrouve la même valeur par dénombrement direct. En numérotant les cinq boules, on a $5$ choix au premier tirage et $4$ au second, soit $5\cdot4=20$ couples ordonnés. Parmi les couples de couleurs différentes, $3\cdot2=6$ commencent par une rouge et $2\cdot3=6$ par une bleue, soit $12$ couples en tout, et $\dfrac{12}{20}=\dfrac35$. La somme des quatre probabilités du tableau vaut $1$ car les chemins couvrent toutes les possibilités.
:::

:::esempio{titolo="La deuxième couleur quand la première est encore inconnue"}
Un sac contient $r$ boules rouges et $b$ boules bleues, avec au moins une boule de chaque couleur et $n=r+b$ boules au total. On effectue deux tirages sans remise et sans regarder la première boule. Deux chemins permettent d’obtenir une boule rouge au second tirage.

- Rouge puis rouge. Après le premier tirage, il reste $r-1$ boules rouges sur $n-1$ boules.
- Bleue puis rouge. Après le premier tirage, il reste encore $r$ boules rouges sur $n-1$ boules.

Ajouter les deux chemins et faire entrer $r$ dans le numérateur,
$$
\frac rn\cdot\frac{r-1}{n-1}
+\frac bn\cdot\frac r{n-1}
=\frac{r(r-1)+br}{n(n-1)}
=\frac{r(r+b-1)}{n(n-1)}=\frac rn,
$$
où l’on a utilisé $r+b-1=n-1$ à la dernière étape. La probabilité que la deuxième boule soit rouge, considérée isolément, est donc la même que celle que la première soit rouge.

En revanche, si l’on sait que la première boule était rouge, il ne reste qu’une branche de probabilité $\dfrac{r-1}{n-1}$. Avec cinq rouges et trois bleues, les probabilités sont $\dfrac58$ sans information et $\dfrac47$ sachant que la première boule était rouge. Connaître le premier résultat change donc le calcul.
:::

## Probabilité conditionnelle

::::teorema{#condizionata titolo="Limiter l’ensemble des résultats possibles"}
La **probabilité conditionnelle** de $A$ $B$ est la probabilité de $A$ lorsqu’il est connu que $B$ est survenu. Il est écrit $P(A\mid B)$ et lu « probabilité de $A$ donnée $B$ ». Si $P(B)>0$, il est calculé avec
$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$
Sachant que $B$ s’est réalisé, on limite les issues possibles à celles de $B$. Par exemple, lorsqu’on lance un dé équilibré, sachant que le résultat est pair, la probabilité d’avoir obtenu un $6$ est
$$
P(\{6\}\mid\text{pair})=\frac{\frac16}{\frac36}=\frac13.
$$

:::dimostrazione
Considérer un modèle fini avec des résultats tout aussi probables. Soit $N$ le nombre total de résultats, $n_B$ le nombre de résultats dans $B$, et $n_{AB}$ le nombre de résultats dans $A\cap B$. Sachant que $B$ est arrivé, les résultats possibles sont les résultats $n_B$ de $B$ et les résultats favorables sont les résultats $n_{AB}$ qui sont également dans $A$, donc $P(A\mid B)=\dfrac{n_{AB}}{n_B}$. Le numérateur et le dénominateur de division par $N$ donnent
$$
\frac{n_{AB}}{n_B}=\frac{\frac{n_{AB}}{N}}{\frac{n_B}{N}}=\frac{P(A\cap B)}{P(B)}.
$$
Lorsque les probabilités de résultats diffèrent, la même règle s’applique aux sommes de poids au lieu des comptes.
:::
::::

:::esempio{titolo="La condition détermine le total à utiliser"}
Sur les étudiants de $80$, $50$ a passé un test d’entraînement (événement $B$) et $40$ a réussi l’examen (événement $A$). Les deux énoncés sont vrais pour $30$ d’entre eux. Les comptes se trouvent dans une **Table à deux sens**, dans lequel chaque cellule compte les étudiants qui ont la propriété de sa rangée et celle de sa colonne. Les autres cellules suivent par soustraction ; par exemple, les étudiants de $50-30=20$ ont passé l’examen de pratique sans passer l’examen.

| | A réussi l’examen | Ne pas avoir réussi | Total général |
|---|---:|---:|---:|
| A pris le test de pratique | 30 | 20 | 50 |
| N’a pas fait l’examen de pratique | 10 | 20 | 30 |
| Total général | 40 | 40 | 80 |

- Parmi les étudiants qui ont passé le test de pratique, la part qui a réussi est $P(A\mid B)=\dfrac{30}{50}=\dfrac35$. Cela se lit comme suit : « J’ai fait le test de pratique ».
- Parmi ceux qui ont réussi, la part qui a passé le test de pratique est $P(B\mid A)=\dfrac{30}{40}=\dfrac34$. Ceci se lit dans la colonne « A passé l’examen ».

Le numérateur est le même, $30$, tandis que le dénominateur est le total du groupe donné par la condition.

::venn{zone="ab" elementi="a:10;ab:30;b:20;u:20" nomi="A,B" universo=1 titolo="Les deux probabilités conditionnelles utilisent le chevauchement et ont des régions de référence différentes"}

Multiplier les deux côtés de la définition par $P(B)$ donne
$$
P(A\cap B)=P(B)P(A\mid B).
$$
C’est le produit utilisé le long d’un chemin de l’arbre lorsque la seconde probabilité dépend du premier résultat. Si $A$ et $B$ sont indépendants et $P(B)>0$, en remplaçant $P(A\cap B)=P(A)P(B)$ dans la définition, on obtient $P(A\mid B)=\dfrac{P(A)P(B)}{P(B)}=P(A)$. Autrement dit, savoir que $B$ s’est réalisé ne change pas la probabilité de $A$.
:::

## Comparaison des fréquences relatives au modèle<span id="fréquences-relatives-et-modèle"></span>

:::definizione{#frequenza titolo="Probabilité théorique et observations"}
Une expérience est répétée $N>0$ fois et nous comptons combien de fois l’événement $E$ se produit. Si $E$ se produit $n_E$ fois, la **fréquence relative** de $E$ est
$$
f_E=\frac{n_E}{N}.
$$
En pourcentage, elle vaut $100f_E\%$. Par exemple, si l’on obtient $13$ fois face en $20$ lancers, on trouve $f=\dfrac{13}{20}=0.65$, soit $65\%$.

La probabilité et la fréquence relative sont deux notions distinctes. Dans le modèle d’une pièce équilibrée, la probabilité d’obtenir face est $\dfrac12$, fixée par le modèle. Le nombre de faces obtenues se mesure par observation et varie d’une série de lancers à l’autre.
:::

:::esempio{titolo="Fréquence cumulée après chaque série de vingt lancers"}
Lors d’une série de lancers d’une pièce, on obtient $13$ fois face après $20$ lancers et $51$ fois après $100$ lancers. La **fréquence cumulée** à un instant donné est le nombre de faces obtenues depuis le début divisé par le nombre de lancers effectués. Le tableau et le graphique la représentent à la fin de chacune des cinq séries de vingt lancers.

| Nombre total de lancers | Nombre total de faces obtenues | Fréquence cumulée |
|---:|---:|---:|
| 20 | 13 | $0.650$ |
| 40 | 23 | $0.575$ |
| 60 | 32 | $\dfrac8{15}$ |
| 80 | 42 | $0.525$ |
| 100 | 51 | $0.510$ |

::grafico{assi=0 xmin=-12 xmax=117 ymin=0.427 ymax=0.725 linee="12,0.69 12,0.46 105,0.46;20,0.46 20,0.454;40,0.46 40,0.454;60,0.46 60,0.454;80,0.46 80,0.454;100,0.46 100,0.454" segmenti="12,0.5,105,0.5" punti="20,0.65;40,0.575;60,0.533333333;80,0.525;100,0.51" etichette="17,0.440,20;37,0.440,40;57,0.440,60;77,0.440,80;96,0.440,100;-1,0.497,0.50;-1,0.547,0.55;-1,0.597,0.60;-1,0.647,0.65;12,0.711,Fréquence;104,0.473,Lancers" titolo="Les observations sont des points. La droite horizontale marque la probabilité théorique de 0,5."}

Dans cette série, les fréquences cumulées se rapprochent de la probabilité théorique $\dfrac12$. Après soixante lancers, la fréquence vaut $\dfrac8{15}\approx0.533$.

L’effectif après $40$ lancers inclut déjà les vingt premiers. Pour connaître le nombre de faces obtenues au cours de la deuxième série uniquement, on soustrait les effectifs cumulés, soit $23-13=10$. La fréquence relative de cette seule série vaut donc $\dfrac{10}{40-20}=\dfrac{10}{20}=\dfrac12$.
:::

:::esempio{titolo="Combiner des groupes de différentes tailles"}
Deux classes lancent la même pièce. La première obtient $8$ fois face en $10$ lancers, soit une fréquence de $0.8$, et la seconde $18$ fois face en $30$ lancers, soit une fréquence de $0.6$. Pour calculer la fréquence globale, on additionne les nombres de faces obtenues et les nombres de lancers.
$$
\frac{8+18}{10+30}=\frac{26}{40}=0.65.
$$
La moyenne simple des deux fréquences serait $\dfrac{0.8+0.6}{2}=0.70$, une valeur différente. Pour la fréquence globale, chaque lancer a le même poids. Le groupe de trente lancers pèse donc trois fois plus que celui de dix. C’est pourquoi $0.65$ est plus proche de $0.6$, la fréquence du groupe le plus grand.
:::
