---
titolo: "Raisonnement numérique, horloges, calendriers et classements"
sommario: "Calculer l’angle entre les aiguilles d’une horloge, lire l’heure sur une montre qui avance ou retarde, tenir compte des fuseaux horaires et déterminer le jour de la semaine après un nombre donné de jours. Résoudre des problèmes de rang, de comparaison d’âges et de liens de parenté. Utiliser le principe des tiroirs pour déterminer le nombre minimal de tirages garantissant un résultat."
---

## Horloges et angle entre les aiguilles

:::definizione{#quadrante-orologio titolo="Cadran d’une horloge"}
La face d’une horloge analogique est un cercle divisé en $12$ heures. Chaque heure est divisée en $5$ une minute, pour un total de $60$ points. Un tour complet mesure $360°$, donc chaque heure sur le cadran correspond à
$$
\frac{360°}{12} = 30°
$$
et chaque minute correspond à $\dfrac{360°}{60} = 6°$. La position d’une main est mesurée dans le sens horaire à partir de $12$.

- Le **aiguille des minutes** fait un tour complet en $60$ minutes, donc il déplace $6°$ par minute.
- Le **aiguille des heures** fait un tour complet en $12$ heures, donc il déplace $30°$ par heure. Depuis une heure dure $60$ minutes, il avance $\dfrac{30°}{60} = 0.5°$ par minute.

À 3h00, la main d’heure est à $90°$ et la main d’heure est à $0°$. Vingt minutes plus tard, la main de la minute est à $20 \cdot 6° = 120°$, tandis que la main de l’heure a progressé à $90° + 20 \cdot 0.5° = 100°$.
:::

::::teorema{#angolo-lancette titolo="Angle entre les aiguilles"}
À $h$ heures et $m$ minutes, avec $h$ compté de $0$ à $11$ sur le cadran, la main d’heure est à $30h + 0.5m$ degrés et la main d’heure est à $6m$ degrés. La séparation angulaire est donc
$$
\alpha = \left| \, 30h - 5.5\,m \, \right| .
$$
Si $\alpha$ dépasse $180°$, l’angle plus petit entre les mains est $360° - \alpha$. La formule répond à des questions telles que « Quel angle les mains se forment-elles à... ? » sans dessin. À 15h40, utilisez $h = 3$ car l’heure 15 correspond à $3$ sur le cadran. Cela donne $\alpha = |90 - 220| = 130°$.

::grafico{assi=0 uguale=1 curve="3*cos(t),3*sin(t),0,6.29" linee="0,2.75 0,3;1.375,2.382 1.5,2.598;2.382,1.375 2.598,1.5;2.75,0 3,0;2.382,-1.375 2.598,-1.5;1.375,-2.382 1.5,-2.598;0,-2.75 0,-3;-1.375,-2.382 -1.5,-2.598;-2.382,-1.375 -2.598,-1.5;-2.75,0 -3,0;-2.382,1.375 -2.598,1.5;-1.375,2.382 -1.5,2.598" vettori="0,0,1.597,-0.581;0,0,-2.252,-1.3" punti="0,0,pieno" etichette="-0.2,2.25,12;2.05,-0.1,3;-0.08,-2.45,6;-2.3,-0.1,9;-0.3,-1.15,130°;0.9,0.05,heures;-2.2,-0.6,minutes" xmin=-3.4 xmax=3.4 ymin=-3.4 ymax=3.4 legenda=0 titolo="A 15h40, la main d’heure est dans le sens horaire $90° + 40 \cdot 0.5° = 110°$ de $12$ et la main d’heure est à $40 \cdot 6° = 240°$, de sorte que l’angle entre eux est $130°$"}

:::dimostrazione
En $h$ heures et $m$ minutes, la main de l’heure déplace $30h$ degrés pour toutes les heures et $0.5m$ degrés pour les minutes, tandis que la main de la minute déplace $6m$ degrés. La différence entre leurs positions est $30h + 0.5m - 6m = 30h - 5.5m$. Sa valeur absolue donne leur séparation angulaire.
:::
::::

:::attenzione
Entre les heures exactes, la main de l’heure n’est *pas* sur le chiffre de l’heure. À 3:30, l’angle entre les mains est $|90 - 165| = 75°$ car la main d’heure est à mi-chemin entre $3$ et $4$. Le laisser à $3$ donne $90°$, l’angle à 3h00 et un disjoncteur commun.
:::

:::osservazione{#sovrapposizioni titolo="Quand les aiguilles se superposent-elles ?"}
La main de la minute déplace $6°$ par minute et la main de l’heure déplace $0.5°$ par minute, de sorte que la main de la minute gagne $5.5°$ par minute sur la main de l’heure. Après que les mains coïncident, elles coïncident ensuite quand la main minute a gagné un tour complet. Cela prend
$$
\frac{360}{5.5} = \frac{720}{11} = 65 + \frac{5}{11} \ \text{minutes}.
$$
Les mains coïncident donc avec $11$ fois en $12$ heures et $22$ fois en une journée. Après midi, ils coïncident d’abord juste après 13h05. Ils ne coïncident pas strictement entre 11h00 et 12h00.
:::

## Horloges qui avancent ou retardent

:::definizione{#orologio-avanti-indietro titolo="Une horloge qui avance ou retarde"}
Une horloge **avance** $a$ minutes par heure si ses mains avancent $60 + a$ minutes pendant une heure réelle. Il **retarde** $a$ minutes par heure s’ils avancent $60 - a$ minutes. Dans ces problèmes, l’horloge tourne à un rythme constant, de sorte que l’erreur accumulée est proportionnelle au temps écoulé. Une horloge correctement réglée à 8:00 qui gagne $3$ minutes par heure sera $6 \cdot 3 = 18$ minutes rapide à 14:00, donc il sera lu 14:18.
:::

:::esempio{titolo="Retrouver l’heure réelle"}
Une horloge réglée correctement à 9:00 gagne $4$ minutes par heure et lit maintenant 12:12. Chaque heure réelle correspond à $64$ minutes sur l’horloge. L’horloge a avancé $192$ minutes depuis 9:00, donc le nombre d’heures effectivement écoulées est
$$
\frac{192}{64} = 3 ,
$$
et le temps réel est 12:00. La soustraction de $4$ minutes par heure *indiquée* par l’horloge, ou $3.2 \cdot 4 = 12.8$ minutes en tout, donne un résultat proche mais inexact. Pour le calcul exact, diviser le temps écoulé par le nombre de minutes que l’horloge avance en une heure réelle.
:::

:::teorema{#ora-esatta-di-nuovo titolo="Quand une horloge indique-t-elle de nouveau l’heure exacte ?"}
Une horloge analogique qui gagne ou perd du temps à un rythme constant montre le bon moment lorsque l’erreur accumulée atteint $12$ heures, ou $720$ minutes, parce que les mains répètent leurs positions toutes les $12$ heures. Une horloge qui perd $2$ minutes par jour montre le bon moment après
$$
\frac{720}{2} = 360 \ \text{jours}.
$$
Pour une horloge numérique affichant les heures de 00:00 à 23:59, l’erreur doit atteindre $24$ heures, ou $1440$ minutes. Une horloge analogique arrêtée est un cas limitatif. Ses mains montrent toujours la même heure, ce qui est correct deux fois par jour.
:::

## Durée écoulée, passage à minuit et fuseaux horaires

:::definizione{#durate-mezzanotte titolo="Durée écoulée"}
La **durée écoulée** entre deux lectures d’horloge est le temps qui passe de la première à la seconde. Une heure contient $60$ minutes, donc quand on emprunte dans une soustraction, une heure vaut $60$ minutes plutôt que $100$. De 9 h 45 à 14 h 10, $4$ heures et $25$ minutes s’écoulent. Il y a $15$ minutes de 9:45 à 10:00, puis $4$ heures de 10:00 à 14:00, et enfin $10$ minutes. Lorsque l’intervalle passe à minuit, ajoutez l’heure avant 24h00 à l’heure après 00h00. Un quart de nuit de 22:45 à 6:20 dure
$$
1\ \text{h}\ 15\ \text{min} + 6\ \text{h}\ 20\ \text{min} = 7\ \text{h}\ 35\ \text{min}.
$$
:::

:::attenzione
Les temps d’horloge *ne peut pas* sont soustraits comme s’ils étaient décimales. L’écriture de $14.10 - 9.45 = 4.65$ donnerait « $4$ heures et $65$ minutes », soit l’équivalent de $5$ heures et $5$ minutes. La durée réelle est de $4$ heures et $25$ minutes. La même erreur conduit à écrire $1.5$ heures comme « $1$ heure et $50$ minutes », bien que $1.5$ heures est $1$ heure et $30$ minutes.
:::

:::definizione{#fusi-orari titolo="Fuseaux horaires"}
Deux endroits dans différents **fuseaux horaires** ont des horaires locaux différents au même instant. Chaque problème donne la différence en heures qui s’applique au voyage. Ajouter le temps de voyage à l’heure de départ dans le fuseau horaire de départ, puis ajouter ou soustraire la différence de temps pour obtenir l’heure d’arrivée locale. Supposons que New York ait $6$ heures de retard sur Rome. Un vol au départ de Rome à 10h30 et d’une durée de $9$ heures et $15$ minutes arrive à 19h45 heure de Rome, ou 13h45 heure de New York. Au retour, ajoutez la différence car la destination est dans un fuseau horaire où l’heure locale est plus tard.
:::

## Calendrier, mois et années bissextiles

:::definizione{#giorni-dei-mesi titolo="Nombre de jours dans un mois et dans une année"}
Dans le calendrier utilisé en Italie, les mois ont des longueurs différentes.

- Les mois de janvier, mars, mai, juillet, août, octobre et décembre ont chacun des jours $31$.
- Avril, juin, septembre et novembre ont chacun $30$ jours.
- Février a $28$ jours, ou $29$ dans une année bissextile.

Une année commune a $365$ jours et une année bissextile a $366$. Depuis $365 = 52 \cdot 7 + 1$, une année commune contient $52$ semaines complètes et un jour supplémentaire. Les mois de juillet et août sont des mois consécutifs qui ont tous deux des jours $31$, comme le font décembre et janvier.
:::

:::teorema{#anno-bisestile titolo="Règle des années bissextiles"}
Une année est une **année bissextile** si son numéro satisfait à l’une des conditions suivantes.

- Il est divisible par $4$ et non divisible par $100$, comme en 2028 et 2032.
- Il est divisible par $400$, comme en 2000.

Les années du siècle comme 1900 et 2100 sont divisibles par $4$ mais pas par $400$, donc ce sont des années communes. La raison de cette règle est qu’une année solaire dure environ $365.2422$ jours. Ajouter un jour tous les $4$ ans ajoute une moyenne de $0.25$ jour par an, légèrement trop. En omettant le jour bissextile en trois fois sur quatre siècles, il supprime $3$ jours tous les $400$ ans.
:::

:::osservazione{#stesso-giorno-anno-dopo titolo="Même date un an plus tard"}
Puisque $365$ jours font $52$ semaines et un jour supplémentaire, la même date tombe normalement un jour de semaine plus tard l’année suivante. Si le 29 février se situe dans l’intervalle, il y a $366$ jours et les avances de deux jours en semaine. Le 15 juin 2026 est un lundi, donc le 15 juin 2027 est un mardi. Le 15 juin 2028 est un jeudi parce que le 29 février 2028 tombe entre ces deux dates.
:::

## Jour de la semaine après n jours

::::teorema{#resto-per-sette titolo="Restes de la division par 7"}
Après $n$ jours, le jour de la semaine avance par $r$ places, où $r$ est le reste lorsque $n$ est divisé par $7$. Si aujourd’hui est mercredi, alors $100$ jours ce sera vendredi, depuis
$$
100 = 14 \cdot 7 + 2
$$
et l’avancement des places $2$ à partir de mercredi donne vendredi. De même, $100$ il y a des jours c’était lundi parce que le jour de la semaine revient des places $2$.

:::dimostrazione
Chaque bloc de $7$ jours nous ramène au même jour de semaine. Écrire $n = 7q + r$ avec $0 \le r \le 6$. Les semaines complètes de $q$ ne changent pas le jour de la semaine, laissant $r$ jours pour compter une à la fois.
:::
::::

:::esempio{#contare-giorni titolo="Nombre de jours entre deux dates"}
Le 10 mars 2027 est un mercredi. Pour trouver le jour de la semaine le 4 mai 2027, comptez les jours qui séparent les deux dates, un mois à la fois.
$$
(31 - 10) + 30 + 4 = 21 + 30 + 4 = 55 .
$$
Les $21$ jours sont ceux qui restent en mars après le 10, les $30$ jours sont tous d’avril, et les $4$ jours sont du 1er mai au 4 mai inclusivement. Depuis $55 = 7 \cdot 7 + 6$, la semaine avance par $6$, donc le 4 mai 2027 est un mardi. Faire avancer les lieux $6$ donne le même résultat que de revenir en arrière $1$.
:::

:::attenzione
Du 3 au 10 du mois, $10 - 3 = 7$ jours s’écoulent. Si les 3e et 10e sont comptés, la période comprend les dates $8$. Une classe qui se réunit tous les jours du 3e au 10e a donc des réunions $8$. Les choix de réponse, un jour à l’écart de la bonne réponse, reflètent souvent la confusion entre ces deux chefs d’accusation.
:::

:::definizione{#ricorrenze titolo="Événements périodiques"}
Un événement a une **période** de $a$ jours s’il se produit tous les $a$ jours. Deux événements avec des périodes $a$ et $b$ qui coïncident un jour particulier coïncident avec $\operatorname{PPCM}(a, b)$ jours plus tard. Ici $\operatorname{PPCM}$ indique le multiple le moins commun, comme discuté dans « Nombres, fractions et arithmétique » en mathématiques pour les examens publics. Une pharmacie est en service tous les $6$ jours, et un marché est tenu tous les $8$ jours. Si les deux se produisent un lundi, ils coïncident ensuite avec $24$ jours plus tard. Depuis $24 = 3 \cdot 7 + 3$, ce jour est un jeudi.
:::

:::esempio{titolo="Nombre d’occurrences d’un jour de la semaine dans une année"}
L’année 2027 est une année commune, et le 1er janvier 2027 est un vendredi. Les semaines complètes $52$ contiennent $52$ vendredis, et le jour supplémentaire est le 31 décembre, aussi un vendredi. Ainsi, 2027 a $53$ vendredis et $52$ occurrences de l’autre jour de semaine. Dans une année bissextile, deux jours de semaine se produisent $53$ fois chacun, le jour de semaine du 1er janvier et celui qui le suit immédiatement.
:::

## Classements et comparaisons

:::definizione{#confronti-transitivi titolo="Comparaisons et transitivité"}
Les relations « est plus grande que », « est plus vieille que » et « arrive avant » ont la **transitivité**. Si Anna est plus grande que Bruno et Bruno plus grande que Carlo, alors Anna est plus grande que Carlo. Pour commander plusieurs personnes, placez leurs noms sur une ligne du plus au moins, ajoutant une comparaison à la fois. « Elena est plus grande que Dario », « Dario est plus grande que Franco » et « Gina est plus grande que Elena » donnent l’ordre Gina, Elena, Dario, Franco. Gina est donc la plus haute.
:::

:::attenzione
Deux comparaisons avec un terme commun ne déterminent *pas* toujours l’ordre des trois personnes. « Anna est plus grande que Bruno » et « Carlo est plus grande que Bruno » n’établissent que Bruno est le plus court. Les deux « Anna est plus grande que Carlo » et « Carlo est plus grande qu’Anna » correspondent aux indices, de sorte que la réponse à « Qui est le plus grand ? » est « Il ne peut pas être déterminé ».
:::

:::teorema{#posizioni-in-fila titolo="Positions dans une file"}
Dans une ligne de personnes $n$, si une personne est en position $k$ à partir de la gauche et en position $h$ à partir de la droite, alors
$$
n = k + h - 1 .
$$
L’ajout de $k$ et de $h$ compte tous les membres de la ligne, la personne en question comptant deux fois. Quelqu’un qui est troisième à gauche et cinquième à droite est dans une ligne de $3 + 5 - 1 = 7$ personnes. Entre les personnes en position $p$ et $q$, où $p < q$, il y a $q - p - 1$ personnes.

::grafico{assi=0 uguale=1 punti="1,0,vuoto;2,0,vuoto;3,0,pieno;4,0,vuoto;5,0,vuoto;6,0,vuoto;7,0,vuoto" etichette="-1.6,0.4,à partir de la gauche;0.85,0.45,1er;1.85,0.45,2e;2.85,0.45,3e;2.85,-0.7,5e;3.85,-0.7,4e;4.85,-0.7,3e;5.85,-0.7,2e;6.85,-0.7,1er;7.4,-0.75,à partir de la droite" xmin=-1.8 xmax=9.2 ymin=-1.1 ymax=0.9 titolo="Le point solide est le troisième à gauche et le cinquième à droite, donc le nombre de personnes est $3 + 5 - 1 = 7$"}

:::

:::osservazione{#posizioni-classifica titolo="Classements et dépassements"}
Dans un classement sans liens, chaque place est tenue par une seule personne. Un coureur qui dépasse la personne en deuxième place prend la deuxième place, et l’autre coureur tombe en troisième place. Dans une course avec des concurrents $20$, si Luca est $8$ème de l’avant, alors les concurrents $20 - 8 = 12$ sont derrière lui. Compter à l’arrière, il est $13$ème, en accord avec $n = k + h - 1$.
:::

:::definizione{#eta-relative titolo="Comparaison d’âges"}
La différence d’âge entre deux personnes reste la même tout au long de leur vie parce que chacune a un an de plus chaque année. Le rapport de leur âge change. Marta a $30$ ans et sa fille est $6$, donc Marta a actuellement cinq fois plus d’âge que sa fille. Dans $x$ ans, la mère aura trois fois plus d’âge que sa fille si
$$
30 + x = 3\,(6 + x)
\iff
30 + x = 18 + 3x
\iff
x = 6 ,
$$
et en effet, dans $6$ ans ils auront $36$ et $12$ ans. La différence est encore de $24$ ans.
:::

## Principe des tiroirs et cas le plus défavorable

::::teorema{#principio-dei-cassetti titolo="Principe des tiroirs"}
Si les objets $n + 1$ sont placés dans des boîtes $n$, au moins une boîte contient au moins des objets $2$. Plus généralement, si les objets $k \cdot n + 1$ sont placés dans des boîtes $n$, au moins un contient au moins $k + 1$. Le principe garantit une coïncidence sans identifier où elle se produit. Dans un groupe de personnes de $13$ au moins deux sont nées le même mois parce qu’il y a $12$ mois. Dans un groupe de personnes $25$ au moins $3$ sont nés le même mois, puisque $25 = 2 \cdot 12 + 1$.

:::dimostrazione
Si chaque boîte est tenue à la plupart des objets $k$, il y aurait à la plupart des objets $k \cdot n$, en tout moins de $k \cdot n + 1$. Cela contredit le total donné, donc au moins une boîte contient au moins des objets $k + 1$.
:::
::::

:::definizione{#caso-peggiore titolo="Raisonnement à partir du cas le plus défavorable"}
Questions demandant « Combien d’éléments devez-vous dessiner sans chercher à être *certains* de... ? » appellent à l’ordre le moins favorable des tirages, le **cas le plus défavorable**. Le nombre de tirages requis doit satisfaire à la condition même dans ce cas. Supposons qu’un tiroir contient des chaussettes noires $10$ et des chaussettes bleues $10$.

- Pour garantir deux chaussettes de la même couleur, $3$ dessine assez. Dans le pire des cas, les deux premières chaussettes ont des couleurs différentes, et le troisième doit correspondre à l’une d’entre elles.
- Pour garantir deux chaussettes noires, les tirages $12$ sont nécessaires car toutes les chaussettes bleues $10$ peuvent sortir avant les chaussettes noires $2$.

En général, avec les couleurs $c$, les dessins $c + 1$ garantissent deux objets de la même couleur. C’est le principe du pigeonnier avec des couleurs qui remplacent les boîtes.
:::

:::attenzione
« Deux de la même couleur » et « deux d’une couleur spécifiée » donnent des réponses différentes. Avec des gants rouges $5$, des gants verts $4$ et des gants jaunes $3$, $4$ tire assez pour deux gants de même couleur, tandis que garantir deux gants jaunes prend $5 + 4 + 2 = 11$.
:::

## Liens de parenté

:::definizione{#parentele titolo="Vocabulaire de la parenté"}
Les problèmes de parenté décrivent une personne par une chaîne de relations familiales. Commencez par la personne que vous connaissez et travaillez à travers une relation à la fois, en esquissant un petit arbre familial avec des parents au-dessus de leurs enfants.

- Les **Frères et sœurs** ont des parents communs. Les **Cousins germains** sont les enfants de deux frères, de deux sœurs ou d’un frère et d’une sœur.
- Les **Oncles et tantes** sont les frères et sœurs de l’un des parents ou les conjoints de ceux-ci.
- Le mot italien **nipote** peut désigner un petit-fils, fils d’un fils ou d’une fille, ou un neveu, fils d’un frère ou d’une sœur.
- Le **beau-père** et la **belle-mère** sont les parents du conjoint ou de la conjointe. Le **beau-frère** peut être le frère de son conjoint ou le mari de sa sœur.

« Le fils du seul frère de mon père » décrit mon cousin, parce que le frère de mon père est mon oncle et que son fils est mon cousin.
:::

:::esempio{titolo="Suivre une chaîne de liens de parenté"}
Paolo pointe vers une photographie et dit : « Je n’ai ni frères ni sœurs, et le père de cet homme est le fils de mon père. » Paolo n’a pas de frères et sœurs, donc lui-même est le fils unique de son père. La déclaration dit donc que Paolo est le père de l’homme sur la photographie. L’homme sur la photo est le fils de Paolo. Répondre à « C’est Paolo » traite « le fils de mon père » comme une description de l’homme sur la photo plutôt que de son père.
:::

## Méthodes rapides pour les questions chronométrées

:::osservazione{#metodi-rapidi titolo="Vérifier rapidement les réponses proposées"}
Les vérifications qui ne prennent que quelques secondes peuvent éliminer de nombreuses options avant qu’un calcul ne soit terminé.

- **Angles entre les aiguilles d’horloge**. L’angle $|30h - 5.5m|$ a une partie fractionnelle $0.5$ lorsque la lecture de la minute est impair et est un nombre entier quand elle est égale. A 7h25, l’angle est $|210 - 137.5| = 72.5°$, donc les options de nombre entier peuvent être exclues immédiatement.
- **Reste sur division par 7**. Après $7$, $14$, $70$ ou $700$, le jour de la semaine est le même. Enlever un multiple voisin de $7$ du nombre de jours. Après $73$ jours, le jour de la semaine avance par $3$ places parce que $73 = 70 + 3$.
- **Calendriers**. Vérifier si le 29 février se situe dans l’intervalle et si ses paramètres comptent. Chaque erreur peut produire une réponse un jour loin de la bonne.
- **Dans le pire des cas**. Prendre le plus grand nombre d’objets qui peuvent être dessinés sans satisfaire à l’état et ajouter $1$. Le résultat ne dépend pas de la probabilité.
:::

:::osservazione{#schemi-a-margine titolo="Schémas à tracer dans la marge"}
Pour chaque type de question, un croquis rapide vous permet de lire la réponse.

- Pour les problèmes de commande, dessinez une ligne verticale avec les noms en ordre décroissant. Conserver des comparaisons incomplètes sur des branches distinctes.
- Pour les gens en ligne, dessinez une rangée de boîtes numérotées. Pour les classements, écrivez une colonne de positions.
- Pour les calendriers, écrivez les sept jours de semaine pour commencer par celui connu, avec les restes de $0$ à $6$ en dessous.
- Pour les relations familiales, dessinez un arbre généalogique avec des conjoints sur la même ligne et des enfants ci-dessous.

Un croquis vous permet également de vérifier un choix de réponse en le substituant dans l’information donnée et en testant toutes les conditions dans le problème.
:::
