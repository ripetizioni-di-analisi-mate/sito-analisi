---
titolo: "Raisonnement numérique"
sommario: "Lire des tableaux et des graphiques, comparer des données, calculer des pourcentages, des indices et des moyennes et estimer des ordres de grandeur."
---

## Intitulés, unités et périmètre des données

:::definizione{#intestazioni-e-unita titolo="Lire une valeur"}
Une cellule de tableau associe un nombre à une quantité, une catégorie et une période. Le titre indique la quantité et son unité. Les étiquettes de ligne et de colonne identifient le groupe auquel le nombre se réfère. Les notes précisent quelles observations sont incluses dans le dénombrement.

Le même nombre peut donc décrire différentes quantités. Une valeur de $18$ dans une colonne mesurée en milliers d’euros équivaut à $18{,}000\,\mathrm{EUR}$. Un taux de $18\%$ signifie des unités de $18$ pour chaque unité de $100$ de la population de référence.
:::

:::esempio{titolo="Quantités différentes sur une même ligne"}
Le registre montre les activités d’avril dans deux salles civiques.

| Salle | Événements | Entrées (en centaines) | Jours d’ouverture |
| --- | ---: | ---: | ---: |
| Viola | 12 | 9 | 20 |
| Cedro | 16 | 8 | 25 |

Viola Hall a enregistré des entrées $9\cdot 100=900$. La division $900$ par $12$ donne des entrées $75$ par événement, à condition que toutes les entrées enregistrées soient liées aux événements. La division de $900$ par $20$ donne plutôt une moyenne de entrées de $45$ par jour ouvert. Le dénominateur découle de la question. Une entrée est une visite enregistrée, de sorte que la même personne peut être comptée plus d’une fois si elle assiste à plusieurs événements.
:::

:::osservazione
Les nombres exprimés sur différentes échelles sont convertis à la même unité avant comparaison. Un coût de $1.4$ mille euros équivaut à $1{,}400\,\mathrm{EUR}$. La différence par rapport à $950\,\mathrm{EUR}$ est donc de $450\,\mathrm{EUR}$. Si la question demande un rapport entre deux coûts à la fois en milliers d’euros, le facteur commun de $1{,}000$ s’annule.

La période fait également partie des données. Un décompte trimestriel et un décompte mensuel peuvent décrire le même phénomène. La comparaison des deux valeurs absolues répond à une question différente de la comparaison de leurs moyennes mensuelles respectives.
:::

:::attenzione
Une note dans la clé peut distinguer zéro des données manquantes. Si un tiret indique « non enregistré », un tableau avec les entrées $80$ lundi et un tiret le mardi enregistre les entrées $80$ pour lundi seul. Le total pour les deux jours nécessite également la valeur de mardi. Un zéro indiqué est inclus dans la somme en tant que valeur enregistrée.
:::

## Tableaux, filtres et totaux

:::definizione{#tabelle-e-totali titolo="Croiser des catégories"}
Une table bidirectionnelle classe les observations en utilisant deux critères. Une valeur de cellule intérieure appartient à la fois à sa catégorie de rangées et à sa catégorie de colonnes. Un **total marginal** combine toutes les valeurs d’une ligne ou d’une colonne lorsque les catégories ajoutées sont disjointes. Si le tableau indique déjà les totaux, chaque valeur intérieure est déjà incluse dans ses sommes correspondantes.
:::

:::esempio{titolo="Proportions calculées sur des groupes de référence différents"}
Un atelier enregistre les inscriptions $48$ selon deux modes de participation.

| Séance | En présentiel | À distance | Total |
| --- | ---: | ---: | ---: |
| Matin | 18 | 6 | 24 |
| Soir | 8 | 16 | 24 |
| Total | 26 | 22 | 48 |

Parmi les enregistrements **soir**, la proportion de personnes qui assistent à distance est $\dfrac{16}{24}=\dfrac{2}{3}$. Parmi les personnes qui fréquentent **à distance**, la proportion enregistrée pour la soirée est $\dfrac{16}{22}=\dfrac{8}{11}$. Le numérateur est le même parce que les deux calculs comptent les enregistrements du soir à distance $16$. Les dénominateurs diffèrent parce que chaque proportion utilise un groupe de référence différent.

Pour sélectionner tout le monde inscrit au **ou** du matin en personne, ajoutez les deux totaux marginaux et soustrayez le chevauchement, qui est inclus dans les deux. Cela donne $24+26-18=32$.
:::

:::osservazione
Une valeur manquante peut être récupérée à partir d’un total fixe. Si les colis $72$ se classent exactement dans trois classes de poids disjointes et que les deux premières contiennent $18$ et $24$, la troisième contient $72-18-24=30$. La partition complète justifie la soustraction. Si la troisième catégorie peut chevaucher les autres, le même calcul n’est plus justifié.
:::

:::attenzione
Lorsque les proportions sont arrondies séparément, leur somme affichée peut différer de $100\%$. Trois catégories avec des proportions exactes de $\dfrac{1}{3}$ montrent chacune $33\%$ lorsqu’on les arrondit au pourcentage entier le plus proche. Le $99\%$ combiné résulte de l’arrondi. Pour reconstituer les nombres exacts, utilisez les fréquences originales ou indiquez l’intervalle correspondant à la précision signalée.
:::

## Diagrammes en barres et séries chronologiques

:::definizione{#grafici-e-scale titolo="Échelle et comparaison visuelle"}
La clé correspond aux couleurs, symboles ou styles de droite de la série de données. Les axes spécifient les variables, les unités et les échelles. Dans un diagramme à barres avec un axe linéaire commençant à zéro, la longueur de la barre est proportionnelle à la valeur. Dans un graphique en droite, un point apparie un temps avec une valeur enregistrée. Un segment droit entre les points montre un changement linéaire entre les observations. Les valeurs à l’intérieur du segment sont des estimations, à moins que les données ne spécifient un taux constant sur cet intervalle.

Sur une échelle linéaire, les marques de tique également espacées représentent des incréments numériques égaux. Si l’axe vertical montre $40$, $50$ et $60$, un point situé à mi-chemin entre les deux premières marques a une coordonnée verticale de $45$.
:::

:::esempio{titolo="Variations sur des intervalles de durées différentes"}
Le volume d’eau dans une citerne est mesuré à intervalles irréguliers. La coordonnée horizontale $x$ donne le temps écoulé en heures. La coordonnée verticale $y$ donne du volume en litres.

::grafico{xmin=0 xmax=7 ymin=0 ymax=50 linee="0,12 2,24 6,36" punti="0,12,pieno;2,24,pieno;6,36,pieno" titolo="Volume en litres au bout de 0, 2 et 6 heures"}

Entre la première et la seconde observation, le volume augmente de $24-12=12\,\mathrm{L}$ en $2\,\mathrm{h}$. Le taux moyen est donc de $\dfrac{12}{2}=6\,\mathrm{L/h}$. Entre la deuxième et la troisième observations, le volume augmente de $12\,\mathrm{L}$ sur $4\,\mathrm{h}$, donc le taux moyen est $3\,\mathrm{L/h}$. Les augmentations absolues sont égales, tandis que les taux moyens diffèrent parce que les intervalles ont des longueurs différentes.
:::

:::esempio{titolo="Totaux cumulés et production journalière"}
Une archive a numérisé un total de documents $30$ d’ici la fin du lundi, $80$ d’ici la fin du mardi et $110$ d’ici la fin du mercredi. Pour trouver la sortie de mercredi seul, soustrayez les deux totaux cumulatifs consécutifs. Cela donne $110-80=30$. Le même calcul donne $80-30=50$ pour mardi, donc mardi a la plus grande augmentation des deux jours, même si mercredi a le total cumulatif le plus élevé.
:::

:::osservazione
Certains graphiques montrent deux échelles verticales. Lire chaque série en fonction de l’axe indiqué dans la clé. Si une tique représente $6\,\mathrm{km}$ sur l’échelle de distance et $12$ minutes sur l’échelle de durée, un point à la seconde tique signifie $12\,\mathrm{km}$ ou $24$ minutes, selon sa série. Pour comparer les hauteurs, convertissez-les d’abord en quantités mesurées.
:::

:::attenzione
Si la partie visible de l’axe commence à $90$, une barre atteignant $110$ apparaît deux fois plus longtemps qu’une barre atteignant $100$. Les quantités indiquées sont $110$ et $100$ et leur rapport est $\dfrac{110}{100}=1.1$. Pour déterminer la taille de la première, lisez l’échelle et calculez la différence ou le rapport entre les valeurs.
:::

## Données pertinentes et comparaisons cohérentes

:::definizione{#dati-pertinenti titolo="Grandeur recherchée et base de comparaison"}
La **base de comparaison** est le groupe ou l’unité par rapport auquel un résultat est exprimé. Pour comparer la productivité de deux équipes, les mesures pourraient être des éléments par employé, par machine ou par heure. Le sens de la question découle du fondement énoncé dans la question. Si le taux demandé est par employé par heure, la base est le nombre d’heures-personnes consacrées au travail.

La rédaction de l’unité prévue aide à identifier les colonnes qui comptent. Euros par kilomètre nécessite le coût en euros et la distance en kilomètres. Une colonne «compte passagers» entre dans le calcul si la question demande des euros par passager ou des euros par passager-kilomètre.
:::

:::esempio{titolo="Effectifs et taux"}
Deux centres d’appui utilisent la même définition d’une demande réglée lors du premier contact.

| Centre | Demandes | Demandes résolues dès le premier contact | Personnel |
| --- | ---: | ---: | ---: |
| Alfa | 300 | 210 | 12 |
| Beta | 180 | 144 | 9 |

Alfa a le plus grand nombre de demandes réglées lors du premier contact parce que $210>144$. La proportion d’Alfa est de $\dfrac{210}{300}=70\%$. Beta est $\dfrac{144}{180}=80\%$. La probabilité qu’une demande choisie au hasard *dans le centre* ait été résolue lors du premier contact est donc plus élevée pour Beta. Le nombre de fonctionnaires serait pertinent pour une question distincte de productivité.
:::

:::esempio{titolo="Identifier la population de référence"}
Un rapport enregistre les réponses $150$ recueillies en une semaine, y compris $60$ de nouveaux utilisateurs. La plateforme a enregistré $400$ nouveaux utilisateurs dans la même période. Le pourcentage de nouveaux utilisateurs *parmi les répondants* utilise $\dfrac{60}{150}=40\%$. Si chaque nouvel utilisateur ne peut répondre qu’une seule fois, le pourcentage de nouveaux utilisateurs *qui ont répondu* est $\dfrac{60}{400}=15\%$. Les deux formulations identifient différentes populations.
:::

:::osservazione
Lorsqu’un compte concerne un sous-ensemble, le numérateur et le dénominateur doivent se référer à la même fenêtre de temps et utiliser la même définition des unités à compter. Un taux de plaintes par ordonnance pour la première moitié du mois exige également le nombre d’ordonnances dans cette moitié du mois. Un tableau indiquant seulement le total mensuel des commandes donne un rapport différent. Un taux pour une période plus courte exige un décompte de son ordre ou suffisamment d’informations pour le déduire.
:::

## Pourcentages, écarts et points de pourcentage

:::definizione{#rapporti-e-percentuali titolo="Proportion, variation absolue et variation relative"}
Soit $V_0>0$ la valeur de départ et $V_1$ la valeur la plus tardive. La **variation absolue** est $V_1-V_0$ et conserve l’unité des données. La **variation relative** utilise la valeur de départ comme base et égale
$$
r=\frac{V_1-V_0}{V_0}.
$$
Le pourcentage correspondant est $100r$. Si $V_0$ et $V_1$ sont déjà exprimés en pourcentages, leur différence en **points de pourcentage** décrit la variation absolue entre les deux proportions.
:::

:::esempio{titolo="Écart entre deux taux"}
La part des commandes livrées en une journée passe de $32\%$ à $40\%$. La différence est de $40-32=8$ points de pourcentage. La différence de $8$-point par la part de départ de $32\%$ donne $\dfrac{8}{32}=\dfrac{1}{4}$. La part a donc augmenté de $25\%$ par rapport à sa valeur initiale. Pour trouver le changement dans le nombre de commandes livrées en une journée, le nombre total de commandes derrière chaque tarif est également nécessaire.
:::

:::esempio{titolo="Variations successives"}
Une ville réduit la consommation d’eau de $20\%$ par rapport aux unités $500$ de l’année précédente. Sa nouvelle consommation est $500\cdot 0.8=400$. Si la consommation augmente de $20\%$ l’année suivante, cette augmentation est basée sur $400$. Cela donne $400\cdot 1.2=480$. Par rapport aux unités initiales de $500$, la variation absolue est de $-20$ ou $-4\%$. Multiplier les facteurs donne $0.8\cdot 1.2=0.96$, qui donne la même comparaison sans connaître la consommation initiale.
:::

:::attenzione
Une part peut augmenter à mesure que le nombre correspondant diminue. Si les livraisons du même jour passent de $25\%$ de $1{,}200$ ordres à $30\%$ de $900$, les chiffres sont $300$ et $270$. La part augmente de $5$ points de pourcentage, tandis que le nombre de livraisons du même jour diminue de $30$. La comparaison pertinente dépend de la quantité que la question demande.
:::

## Indices et recherche de la valeur initiale après une variation en pourcentage<span id="indices-et-calcul-du-pourcentage-réciproque"></span>

:::definizione{#indici-e-valori-inversi titolo="Indice en base 100 et valeur de départ"}
Compte tenu de la valeur de référence $V_b>0$, la valeur **indice en base 100** d’une valeur $V_t$ est
$$
I_t = 100\frac{V_t}{V_b}.
$$
Un indice de $108$ correspond à une valeur de $108\%$ de la base, qui est $8\%$ supérieure à la valeur de base. Le rapport de deux valeurs dans la même série peut être obtenu en divisant leurs indices parce qu’ils ont le facteur commun $100$ et la même base $V_b$.

Un changement relatif $r$ transforme la valeur initiale $V_0$ en $V_1=(1+r)V_0$. Si $1+r$ n’est pas zéro, la valeur initiale peut être récupérée en divisant $V_1$ par ce facteur.
:::

:::esempio{titolo="Comparer deux périodes à l’aide d’une série d’indices"}
Le coût indexé d’un service est de $125$ en juin et de $115$ en septembre sur la même base. Le ratio septembre-juin est de $\dfrac{115}{125}=0.92$. Le coût a donc diminué de $8\%$ par rapport à juin. L’indice a diminué de $10$ points d’indice et la base de la variation en pourcentage était l’indice de juin de $125$.

Si le coût de la période de base est $240\,\mathrm{EUR}$, l’indice de $115$ correspond à $240\cdot 1.15=276\,\mathrm{EUR}$. La signification de l’index détermine lequel des deux problèmes est en voie de solution.
:::

:::esempio{titolo="Retrouver un total et remonter au prix avant réduction"}
Dans un sondage, $12\%$ des répondants, ou $42$ personnes, choisir un créneau horaire plus tôt. Le $N$ total satisfait $0.12N=42$, donc $N=\dfrac{42}{0.12}=350$. Le même principe s’applique à une réduction. Si un montant réduit de $30\%$ équivaut à $126\,\mathrm{EUR}$, alors $126\,\mathrm{EUR}$ est $70\%$ de la valeur originale. La division par $0.7$ donne $180\,\mathrm{EUR}$.
:::

:::osservazione
Si deux séries commencent par des valeurs réelles différentes, des indices égaux indiquent la même variation par rapport à leurs bases respectives. Pour comparer les valeurs réelles, multipliez chaque indice par sa propre base et divisez par $100$. Un indice de $110$ pour une ville avec une base de visites $2{,}000$ correspond à des visites $2{,}200$. Le même indice avec une base de $800$ correspond aux visites $880$.
:::

## Moyennes pondérées et rapports globaux

:::definizione{#medie-e-aggregati titolo="Pondérations et moyenne d’ensemble"}
Une **moyenne pondérée** combine des valeurs représentant différents nombres d’observations. Si $a_i$ représente le groupe $i$ et son poids est $w_i\ge 0$, avec une somme positive de poids, la moyenne est
$$
\overline{a}=\frac{\sum_i w_i a_i}{\sum_i w_i}.
$$
Pour les moyens provenant de groupes disjoints, les poids sont les comptes d’observations. Multiplier un groupe en moyenne par son nombre reconstitue le total du groupe. Si tous les comptes de groupe sont égaux, le facteur commun s’annule et la moyenne combinée est la moyenne arithmétique des moyennes du groupe.
:::

:::esempio{titolo="Reconstituer les totaux de chaque groupe"}
Une boîte contient des paquets $12$ d’un poids moyen de $90\,\mathrm{g}$ par paquet. Un autre contient des paquets $8$ avec une moyenne de $140\,\mathrm{g}$. Le poids total est
$$
12\cdot 90+8\cdot 140=1{,}080+1{,}120=2{,}200\,\mathrm{g}.
$$
Il y a des paquets $20$, donc le poids moyen est $\dfrac{2{,}200}{20}=110\,\mathrm{g}$. Il est plus proche de $90\,\mathrm{g}$ car le premier groupe a plus de paquets. La moyenne concerne le poids du colis, de sorte que chaque colis a le même poids statistique.
:::

:::esempio{titolo="Calculer un rapport pour les deux groupes réunis"}
La branche Nord gère les demandes $36$ de $40$ avant la date limite. La branche sud gère $96$ de $120$. Le taux global est fondé sur le nombre total de réussites et le nombre total de demandes. Il est égal à $\dfrac{36+96}{40+120}=\dfrac{132}{160}=82.5\%$. Le compte de demande donne plus de poids à la branche Sud, donc le taux global est plus proche de son propre taux de $80\%$.
:::

:::osservazione
Une moyenne pondérée avec des poids positifs se situe entre les valeurs les plus petites et les plus grandes utilisées. La récupération d’un groupe manquant signifie inverse le calcul. Si $20$ mesure la moyenne $14$ et la première $12$ moyenne $10$, le total total est $280$ et le total du groupe connu est $120$. Les autres mesures de $8$ ont donc une somme de $160$ et une moyenne de $20$.
:::

## Estimation, seuils et vérification des résultats

:::definizione{#stime-e-controlli titolo="Approximation et comparaison exacte"}
Un **estimation** remplace une ou plusieurs entrées par des valeurs voisines et donne un résultat approximatif. Ceci est utile pour vérifier l’ordre de grandeur ou pour comparer des plages bien séparées. Lorsqu’une question se pose sur la question de savoir si un taux atteint un seuil, une comparaison exacte peut être plus rapide que la détermination du pourcentage. Pour $b>0$, la condition $\dfrac{a}{b}\ge r$ est équivalente à $a\ge rb$, car le fait de multiplier par $b$ préserve la direction de l’inégalité.
:::

:::esempio{titolo="Seuil et arrondi"}
Une bibliothèque a pour but de traiter au moins $80\%$ des demandes $444$ en une journée. Le seuil numérique est $0.8\cdot 444=355.2$. Comme le nombre est entier, au moins les demandes $356$ doivent être traitées. Un résultat de $355$ peut être affiché sous la forme de $80\%$ après arrondi à un pourcentage entier, mais il reste en dessous du seuil exact.
:::

:::esempio{titolo="Quelle conclusion peut-on tirer des données ?"}
Il y a des visiteurs payants $196$ et chaque billet coûte entre $18\,\mathrm{EUR}$ et $22\,\mathrm{EUR}$. Les recettes se situent donc entre $196\cdot 18=3{,}528\,\mathrm{EUR}$ et $196\cdot 22=4{,}312\,\mathrm{EUR}$. Les données garantissent des revenus supérieurs à $3{,}500\,\mathrm{EUR}$, tout en permettant des revenus inférieurs ou supérieurs à $4{,}000\,\mathrm{EUR}$. Une estimation centrale d’environ $4{,}000\,\mathrm{EUR}$ provient de l’arrondi de $196$ à $200$ et de l’utilisation du prix médian de $20\,\mathrm{EUR}$. L’intervalle établit quelle proposition est certaine.
:::

:::osservazione
Pour vérifier si un résultat est cohérent, il faut considérer son unité, sa portée et son signe. La proportion d’un sous-ensemble se situe entre $0\%$ et $100\%$, alors qu’un indice de base-100 peut dépasser $100$. Si un coût diminue, son multiplicateur final est inférieur à $1$ et son changement relatif par rapport au coût de départ est négatif.

Dans une question à choix multiples, la forme demandé détermine également le dernier calcul. Si le résultat est demandé « par heure », une durée de $45$ minutes est exprimée en $\dfrac{3}{4}\,\mathrm{h}$. « Combien de plus » demande une différence. « Par quel pourcentage de plus » demande cette différence divisée par la valeur de référence.
:::
