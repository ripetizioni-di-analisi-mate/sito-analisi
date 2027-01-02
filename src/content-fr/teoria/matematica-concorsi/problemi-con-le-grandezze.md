---
titolo: "Unités de mesure, vitesse, travail et mélanges"
sommario: "Convertir des unités métriques, des durées et des devises. Résoudre des problèmes de mouvement, de travail en commun et de débit. Calculer le prix, la concentration ou la masse volumique d’un mélange."
---

## Système métrique décimal

:::definizione{#sistema-metrico titolo="Système métrique décimal"}
Dans le **système métrique décimal**, chaque quantité a une unité de référence. D’autres unités sont obtenues en multipliant ou en divisant par $10$, $100$ ou $1000$. L’unité de référence pour la longueur est le compteur (m), pour la masse le gramme (g) et pour la capacité le litre (l). Dans le Système international d’unités, l’unité de masse est le kilogramme, mais des préfixes sont appliqués au gramme. Les noms des multiples et des sous-multiples utilisent des préfixes qui ont la même signification pour chaque quantité.

- kilo (k) représente $1000$, hecto (h) représente $100$, et déca (da) représente $10$.
- d) représente $\dfrac{1}{10}$, centi (c) représente $\dfrac{1}{100}$, et milli (m) représente $\dfrac{1}{1000}$.

Ainsi, $1$ km $= 1000$ m, $1$ hg $= 100$ g et $1$ ml est un millième de litre. Les autres unités de masse comprennent la tonne métrique, $1\ \text{t} = 1000\ \text{kg}$, et le quintal métrique, $1\ \text{q} = 100\ \text{kg}$. Connaître les préfixes donne la valeur même d’une unité inconnue. Par exemple, un décagramme est $10$ g.
:::

:::teorema{#conversioni-lunghezze titolo="Conversion des longueurs, masses et capacités"}
Les unités de longueur, de masse ou de capacité, disposées entre les plus grandes et les plus petites, forment une échelle dans laquelle chaque unité est $10$ fois la suivante. Pour convertir en une unité plus petite, multipliez par $10$ par étape. Pour convertir en une unité plus grande, diviser par $10$ par étape. Multiplier par $10$ déplace le point décimal à un endroit à droite, donc une conversion déplace le point décimal autant de lieux qu’il y a des étapes.

- Il y a trois marches de km à m, donc $3.7\ \text{km} = 3700\ \text{m}$.
- Il y a deux marches de cm à m, donc $450\ \text{cm} = 4.5\ \text{m}$.
- Il y a trois étapes de kg à g, donc $0.25\ \text{kg} = 250\ \text{g}$.

::grafico{linee="0,7 1,7 1,6 2,6 2,5 3,5 3,4 4,4 4,3 5,3 5,2 6,2 6,1 7,1" etichette="0.1,7.25,km;1.1,6.25,hm;2.0,5.25,dam;3.2,4.25,m;4.15,3.25,dm;5.15,2.25,cm;6.1,1.25,mm" assi=0 uguale=1 xmin=-0.5 xmax=7.5 ymin=0.5 ymax=7.8 titolo="Échelle des unités de longueur. Multiplier par $10$ pour chaque pas vers le bas et diviser par $10$ pour chaque pas vers le haut."}

:::

## Aire, volume et capacité

:::teorema{#conversioni-superfici titolo="Conversion des unités d’aire"}
Un mètre carré ($\text{m}^2$) est la surface d’un carré avec des côtés $1$ m de long. Comme $1\ \text{m} = 10\ \text{dm}$, ce carré contient des carrés $10 \cdot 10 = 100$ avec des côtés $1$ dm de long, donc $1\ \text{m}^2 = 100\ \text{dm}^2$. Chaque étape de l’échelle des unités de surface représente donc un facteur de $100$, et la décimale déplace *deux* places par étape. Par exemple,
$$
2.5\ \text{m}^2 = 250\ \text{dm}^2 = 25\,000\ \text{cm}^2 .
$$
La aire est souvent mesurée en **hectares** (ha). Un hectare est l’aire d’un carré de côtés $100$ m de long, ou $1\ \text{h} = 1\ \text{hm}^2 = 10\,000\ \text{m}^2$. Un champ de $2.5$ hectares a donc une aire de $25\,000\ \text{m}^2$.

::grafico{linee="0,0 10,0 10,10 0,10 0,0;1,0 1,10;2,0 2,10;3,0 3,10;4,0 4,10;5,0 5,10;6,0 6,10;7,0 7,10;8,0 8,10;9,0 9,10;0,1 10,1;0,2 10,2;0,3 10,3;0,4 10,4;0,5 10,5;0,6 10,6;0,7 10,7;0,8 10,8;0,9 10,9" poligoni="0,0 1,0 1,1 0,1" etichette="3.2,10.7,1 m = 10 dm;0.2,-0.9,1 dm" assi=0 uguale=1 xmin=-1 xmax=11 ymin=-1.8 ymax=11.8 titolo="Un carré avec des côtés $1$ m de long est divisé en carrés $10 \cdot 10 = 100$ avec des côtés $1$ dm de long, donc $1\ \text{m}^2 = 100\ \text{dm}^2$."}

:::

:::teorema{#conversioni-volumi titolo="Conversion des unités de volume"}
Un mètre cube ($\text{m}^3$) est le volume d’un cube aux bords de $1$ m de long. Il contient des cubes $10 \cdot 10 \cdot 10 = 1000$ plus petits avec des bords $1$ dm de long. Ainsi, $1\ \text{m}^3 = 1000\ \text{dm}^3$. Chaque étape de l’échelle des unités de volume représente un facteur de $1000$, de sorte que la décimale déplace *trois* places par étape. Par exemple, $0.75\ \text{m}^3 = 750\ \text{dm}^3$ et $4500\ \text{cm}^3 = 4.5\ \text{dm}^3$.
:::

::::teorema{#litri-e-decimetri-cubi titolo="Litres et décimètres cubes"}
Le volume d’un conteneur et sa capacité sont liés par les équations
$$
1\ \text{l} = 1\ \text{dm}^3,
\qquad
1\ \text{ml} = 1\ \text{cm}^3,
\qquad
1\ \text{m}^3 = 1000\ \text{l} .
$$
Ces équations donnent le nombre de litres qu’un conteneur tient lorsque ses dimensions sont connues. Un réservoir rectangulaire avec des bords de $2$ m, $1.5$ m et $0.8$ m a un volume de $2 \cdot 1.5 \cdot 0.8 = 2.4\ \text{m}^3$, donc il tient $2400$ litres. L’expression des dimensions en décimètres dès le début simplifie le calcul car la valeur numérique du volume en $\text{dm}^3$ est aussi la capacité en litres.

::grafico{linee="0,0 10,0 10,4 0,4 0,0;0,4 4,7 14,7 10,4;14,7 14,3 10,0" segmenti="0,0,4,3;4,3,14,3;4,3,4,7" etichette="3.5,-1,20 dm;14.3,1.2,15 dm;-3.6,1.8,8 dm;5,2,V = 2400 dm³" assi=0 uguale=1 xmin=-4.5 xmax=15.5 ymin=-2 ymax=8 titolo="Un réservoir avec des bords de $20$ dm, $15$ dm et $8$ dm a un volume de $20 \cdot 15 \cdot 8 = 2400\ \text{dm}^3 = 2400$ litres."}

:::dimostrazione
Un litre est défini comme la capacité d’un cube avec des bords $1$ dm de long, donc $1\ \text{l} = 1\ \text{dm}^3$. Un millilitre est un millième de litre, et un centimètre cube est un millième de décimètre cube, donc $1\ \text{ml} = 1\ \text{cm}^3$. Enfin, $1\ \text{m}^3 = 1000\ \text{dm}^3 = 1000\ \text{l}$.
:::
::::

:::attenzione
Pour la surface et le volume, la décimale ne bouge *pas* seulement un endroit par étape. Un tapis avec une aire de $3\ \text{m}^2$ mesure $30\,000\ \text{cm}^2$ plutôt que $300\ \text{cm}^2$, car il y a deux marches de mètres carrés à centimètres carrés et chacun représente un facteur de $100$. De même, $1\ \text{m}^3 = 1\,000\,000\ \text{cm}^3$, parce qu’il y a deux étapes de mètres cubes à centimètres cubes, représentant chacun un facteur de $1000$. Dans les quiz, les options incorrectes sont souvent désactivées par un facteur de $10$ ou $100$ en raison de cette erreur.
:::

## Unités de temps

:::definizione{#misure-di-tempo titolo="Unités de temps"}
Les unités de temps ne suivent pas le système décimal. Une heure contient $60$ minutes, et une minute contient $60$ secondes, donc
$$
1\ \text{h} = 60\ \text{min} = 3600\ \text{s} .
$$
Pour exprimer une durée en décimales d’heures, divisez le nombre de minutes par $60$. Pour convertir la partie fractionnelle d’une heure en minutes, multipliez-la par $60$. Par exemple, $45$ minutes est $\dfrac{45}{60} = 0.75$ h, et $2.4$ h est $2$ heures et $0.4 \cdot 60 = 24$ minutes. Les heures décimales sont utiles dans les formules de vitesse, où le temps est exprimé en un seul nombre.
:::

:::esempio{#operazioni-ore-minuti titolo="Addition et soustraction de durées"}
Pour ajouter des durées, ajoutez les heures et les minutes séparément, puis convertissez chaque groupe de $60$ minutes en une heure.
$$
3\ \text{h}\ 45\ \text{min} + 2\ \text{h}\ 30\ \text{min} = 5\ \text{h}\ 75\ \text{min} = 6\ \text{h}\ 15\ \text{min} .
$$
Lorsque vous soustrayez, s’il y a plus de minutes à soustraire que celles disponibles, regroupez une heure comme $60$ minutes. Un train part à $8{:}35$ et arrive à $14{:}10$. Puisque $10$ minutes est inférieure à $35$, écrivez $14\ \text{h}\ 10\ \text{min} = 13\ \text{h}\ 70\ \text{min}$. Le voyage dure donc
$$
13\ \text{h}\ 70\ \text{min} - 8\ \text{h}\ 35\ \text{min} = 5\ \text{h}\ 35\ \text{min} .
$$

::grafico{linee="8.583,0 14.167,0" punti="8.583,0,pieno;14,0,pieno;14.167,0,pieno" segmenti="8.583,0.6,14,0.6;14,0.6,14.167,0.6;8.583,0.3,8.583,0.9;14,0.3,14,0.9;14.167,0.3,14.167,0.9" etichette="8.3,-0.8,8:35;13.6,-0.8,14:00;14.1,-1.5,14:10;10.5,1.2,5 h 25 min;14.2,1.2,10 min" assi=0 xmin=7.8 xmax=14.8 ymin=-2 ymax=2 titolo="Le trajet de $8{:}35$ à $14{:}10$ se compose de $5\ \text{h}\ 25\ \text{min}$ jusqu’à $14{:}00$, suivi d’une autre $10$ minutes, pour un total de $5\ \text{h}\ 35\ \text{min}$."}

:::

:::attenzione{#ore-decimali}
Un nombre décimal d’heures ne doit *pas* être lu comme heures et minutes. Une durée de $2.30$ h est de $2$ heures et $0.30 \cdot 60 = 18$ minutes, tandis que $2$ heures et $30$ minutes est de $2.5$ h. La lecture de $2.30$ h en $2$ heures et $30$ minutes introduit une erreur de $12$ minutes. Les quiz incluent souvent le résultat de cette mauvaise lecture parmi les options.
:::

## Vitesse moyenne

:::definizione{#velocita-media titolo="Vitesse moyenne"}
La **vitesse moyenne** d’un objet qui voyage une distance $s$ dans un temps $t$ est le rapport
$$
v = \frac{s}{t} .
$$
La même formule donne la distance, $s = v \cdot t$, et le temps, $t = \dfrac{s}{v}$. Une voiture qui voyage $210$ km en $2$ heures et $30$ minutes, ou $2.5$ h, a une vitesse moyenne de $\dfrac{210}{2.5} = 84$ km/h. Si un objet se déplace à vitesse constante, la distance parcourue est directement proportionnelle au temps. Les quantités proportionnelles sont traitées dans le sujet en pourcentages et en proportions.
:::

:::teorema{#conversione-km-h-m-s titolo="Conversion entre km/h et m/s"}
Pour convertir de km/h en m/s, diviser par $3.6$. Pour convertir de m/s en km/h, multipliez par $3.6$. En effet, $1$ km/h correspond à $1000$ mètres en $3600$ secondes, ou
$$
\frac{1000}{3600}\ \text{m/s} = \frac{1}{3.6}\ \text{m/s} .
$$
Ainsi, $72$ km/h est $\dfrac{72}{3.6} = 20$ m/s, et $15$ m/s est $15 \cdot 3.6 = 54$ km/h. La valeur numérique d’une vitesse positive en m/s est toujours inférieure à sa valeur en km/h. Cela donne une façon de vérifier la direction de la conversion.
:::

::::teorema{#velocita-media-andata-ritorno titolo="Vitesse moyenne sur un aller-retour"}
Si le voyage aller est effectué à une vitesse moyenne de $v_1$ et le voyage aller retour à une vitesse moyenne de $v_2$, la vitesse moyenne pour l’ensemble du voyage est de
$$
v = \frac{2\, v_1\, v_2}{v_1 + v_2} .
$$
Une voiture qui voyage d’une ville à l’autre à $60$ km/h et revient à $40$ km/h a une vitesse moyenne de $\dfrac{2 \cdot 60 \cdot 40}{100} = 48$ km/h plutôt que $50$ km/h. Le résultat est inférieur à la moyenne arithmétique des deux vitesses parce que la voiture passe plus de temps à voyager à la vitesse plus lente sur le voyage de retour.

:::dimostrazione
Soit $d$ la distance à sens unique. La distance totale est $2d$ et le temps total est $\dfrac{d}{v_1} + \dfrac{d}{v_2} = \dfrac{d\,(v_1 + v_2)}{v_1\, v_2}$. La distance par le temps donne la formule, dans laquelle $d$ annule.
:::
::::

## Problèmes de rencontre et de rattrapage

:::teorema{#incontro titolo="Rencontre de deux mobiles se déplaçant en sens opposés"}
Deux objets commencent en même temps à partir de points séparés par une distance $d$ et se déplacent l’un vers l’autre à des vitesses constantes $v_1$ et $v_2$. Chaque heure la distance entre eux diminue de $v_1 + v_2$, donc ils se rencontrent après un temps
$$
t = \frac{d}{v_1 + v_2} .
$$
Deux trains partent à $9{:}00$ des stations $300$ km à distance, l’un à $70$ km/h et l’autre à $80$ km/h. La distance entre eux diminue de $150$ km chaque heure, donc ils se rencontrent après $2$ heures, à $11{:}00$. Le premier train a parcouru $70 \cdot 2 = 140$ km et le second $160$ km. La somme des deux distances est de $300$ km, ce qui confirme le résultat.

::grafico{f="70*x+0*sqrt(x)+0*sqrt(4.28-x);300-80*x+0*sqrt(x)+0*sqrt(3.75-x)" punti="2,140,pieno" segmenti="2,0,2,140" xmin=-0.5 xmax=4.5 ymin=-40 ymax=360 nomi="t,s" legenda="s = 70\,t;s = 300 - 80\,t" titolo="Distance $s$ en km de la première station en fonction du temps $t$ en heures. Les lignes se croisent à $t = 2$, à une distance de $140$ km de la première station."}

:::

:::teorema{#inseguimento titolo="Rattrapage"}
Lorsqu’un second objet commence à bouger, un premier objet est déjà à $d$ kilomètres d’avance sur la même route, en voyageant dans la même direction. Si leur vitesse constante est $v_1$ pour le premier objet et $v_2 > v_1$ pour le second, l’écart diminue de $v_2 - v_1$ chaque heure. Le deuxième objet rattrape donc après un temps
$$
t = \frac{d}{v_2 - v_1} .
$$
Un camion part à $8{:}00$ en voyageant à $60$ km/h. À $9{:}00$ une voiture part du même point à $80$ km/h. Par $9{:}00$ le camion a parcouru $60$ km, qui est son départ en avant. La voiture gagne $20$ km par heure, donc elle prend le camion après $\dfrac{60}{20} = 3$ heures, à $12{:}00$, à une distance de $240$ km du point de départ.

::grafico{f="60*x+0*sqrt(x);80*(x-1)+0*sqrt(x-1)" punti="4,240,pieno" segmenti="4,0,4,240" xmin=-0.5 xmax=5.5 ymin=-40 ymax=360 nomi="t,s" legenda="s = 60\,t;s = 80\,(t - 1)" titolo="Distance $s$ en km en fonction des heures $t$ écoulées puisque $8{:}00$. La voiture part une heure plus tard et attrape le camion à $t = 4$, c’est-à-dire à $12{:}00$."}

:::

:::osservazione{#tempo-da-un-istante titolo="Heures de départ et d’arrivée et durées de trajet"}
Les formules de rencontre et de rattrapage donnent une durée mesurée à partir du moment où les *deux* objets se déplacent. Pour trouver l’heure de l’horloge, ajoutez cette durée à l’heure de départ ultérieure. Dans l’exemple de camion, la durée est de $3$ heures à partir de $9{:}00$, donc le temps de réunion est de $12{:}00$. Ajouter $3$ heures à $8{:}00$ donnerait le mauvais temps.
:::

## Cadences de travail et remplissage de réservoirs

:::definizione{#rendimento titolo="Travail réalisé en une heure"}
Si une personne ou une machine travaillant à un taux constant termine un travail en $T$ heures, la fraction complétée en une heure est $\dfrac{1}{T}$. Cette fraction est le **travail réalisé en une heure**. Un travailleur qui peint une pièce en $4$ heures peint $\dfrac{1}{4}$ de la pièce chaque heure. Un robinet qui remplit un réservoir en $12$ heures remplit $\dfrac{1}{12}$ du réservoir chaque heure. Les taux sont utiles parce que les taux de travail ensemble peuvent être ajoutés, alors que leur temps ne peut pas.
:::

:::teorema{#lavori-insieme titolo="Durée nécessaire pour réaliser un travail à plusieurs"}
Si deux personnes ou machines peuvent chacune accomplir le même travail en $T_1$ et $T_2$ heures, respectivement, alors travailler ensemble à leurs propres taux constants, ils le terminent dans le temps $T$ satisfaisant
$$
\frac{1}{T} = \frac{1}{T_1} + \frac{1}{T_2},
\qquad\text{c’est-à-dire}\qquad
T = \frac{T_1\, T_2}{T_1 + T_2} .
$$
En une heure, ils complètent la somme des fractions chacune serait complète seule. Deux robinets peuvent remplir un réservoir de $600$-litre en $4$ heures et $12$ heures, respectivement. Ensemble, ils remplissent $\dfrac{1}{4} + \dfrac{1}{12} = \dfrac{1}{3}$ de lui par heure, donc ils le remplissent en $3$ heures. Le temps nécessaire lorsque les deux travaillent ensemble est toujours plus court que le temps nécessaire pour le plus rapide seul, ce qui exclut de nombreux choix de réponse.

::grafico{f="150*x+0*sqrt(x)+0*sqrt(4-x);200*x+0*sqrt(x)+0*sqrt(3-x)" punti="3,600,pieno;4,600,pieno" segmenti="0,600,4,600;3,0,3,600;4,0,4,600" xmin=-0.5 xmax=4.8 ymin=-75 ymax=675 nomi="t,V" legenda="V = 150\,t;V = 200\,t" titolo="Volume $V$ en litres dans le réservoir en fonction du temps $t$ en heures. Le premier robinet seul délivre $150$ litres par heure et remplit le réservoir en $4$ heures. Avec le deuxième robinet qui livre des $50$ litres par heure, le réservoir se remplit de $3$ heures."}

:::

:::teorema{#rubinetto-e-scarico titolo="Ouverture simultanée d’un robinet et d’une vidange"}
Si un robinet remplit un réservoir en $T_1$ heures et qu’un égout le vide en $T_2$ heures, chacun à un rythme constant, avec $T_2 > T_1$, les ouvre ensemble remplit le réservoir vide dans le temps $T$ satisfaisant
$$
\frac{1}{T} = \frac{1}{T_1} - \frac{1}{T_2} .
$$
Soustraire le débit de drains parce qu’il enlève une fraction $\dfrac{1}{T_2}$ de la capacité du réservoir toutes les heures. Avec $T_1 = 4$ heures et $T_2 = 12$ heures, la fraction du réservoir rempli chaque heure est $\dfrac{1}{4} - \dfrac{1}{12} = \dfrac{1}{6}$, donc le réservoir est plein après $6$ heures.

::grafico{f="150*x+0*sqrt(x)+0*sqrt(4-x);100*x+0*sqrt(x)+0*sqrt(6-x)" punti="4,600,pieno;6,600,pieno" segmenti="0,600,6,600;4,0,4,600;6,0,6,600" xmin=-0.5 xmax=6.8 ymin=-75 ymax=675 nomi="t,V" legenda="V = 150\,t;V = 100\,t" titolo="Volume $V$ en litres dans le réservoir en fonction du temps $t$ en heures. Le robinet seul délivre $150$ litres par heure et remplit le réservoir en $4$ heures. Avec le drain enlevant $50$ litres par heure, l’entrée nette est $100$ litres par heure et le réservoir prend $6$ heures pour remplir."}

:::

:::attenzione
Les temps nécessaires pour effectuer un travail ne doivent *pas* être ajoutés et ne doivent *pas* être moyens. Pour deux robinets qui remplissent un réservoir en $4$ et $12$ heures, la somme des heures $16$ et la moyenne des heures $8$ dépassent le temps pour le robinet plus rapide seul. Toutefois, ouvrir un second robinet remplit le réservoir plus tôt. Le temps correct, $3$ heures, est obtenu en ajoutant les taux.
:::

## Mélanges et concentrations

:::teorema{#prezzo-miscela titolo="Prix d’un mélange"}
Si vous mélangez $q_1$ kg d’un produit avec le prix unitaire $p_1$ avec $q_2$ kg d’un produit avec le prix unitaire $p_2$, le prix par kilogramme du mélange est la **moyenne pondérée** des prix, avec les quantités en poids.
$$
p = \frac{p_1\, q_1 + p_2\, q_2}{q_1 + q_2} .
$$
Le numérateur est le coût total et le dénominateur est la quantité totale. Mélanger $6$ kg de café à prix de $10$ euros par kilogramme avec $4$ kg à prix de $15$ euros par kilogramme coûte $60 + 60 = 120$ euros pour $10$ kg, donc le mélange coûte $12$ euros par kilogramme. Le prix du mélange se situe entre les deux prix et est plus proche du prix de l’ingrédient présent dans la plus grande quantité.
:::

:::osservazione{#regola-della-miscela titolo="Quantités à mélanger pour obtenir un prix donné"}
Compte tenu des prix $p_1 < p_2$ et $p$ du mélange, les quantités à mélanger sont inversement proportionnelles à la distance entre les prix de $p$.
$$
q_1 : q_2 = (p_2 - p) : (p - p_1) .
$$
Pour obtenir cette relation, multipliez la formule de prix du mélange par $q_1 + q_2$ et collectez les termes. Pour faire $20$ kg d’un mélange prix à $4$ euros par kilogramme à partir de deux grades prix à $3$ et $7$ euros par kilogramme, les différences de prix sont $7 - 4 = 3$ et $4 - 3 = 1$. Le rapport entre la note la moins chère et la note la plus chère est donc $3 : 1$. La division de $20$ kg en parties de $4$ de $5$ kg donne $15$ kg à $3$ euros par kilogramme et $5$ kg à $7$ euros par kilogramme. En effet, $\dfrac{45 + 35}{20} = 4$.

::grafico{linee="2,0 8,0" punti="3,0,pieno;4,0,pieno;7,0,pieno" segmenti="3,0.9,4,0.9;4,0.9,7,0.9;3,0.6,3,1.2;4,0.6,4,1.2;7,0.6,7,1.2" etichette="2.6,-0.8,3 €;3.6,-0.8,4 €;6.6,-0.8,7 €;3.35,1.3,1;5.35,1.3,3;2.3,-1.6,15 kg;6.3,-1.6,5 kg" assi=0 uguale=1 xmin=1.5 xmax=8.5 ymin=-2.2 ymax=1.8 titolo="Prix des deux grades et de leur mélange. Les différences de $1$ et $3$ par rapport au prix du mélange se situent dans le rapport inverse des quantités, $15$ kg et $5$ kg."}

:::

:::definizione{#concentrazione titolo="Concentration en pourcentage"}
Dans une solution, comme le sel dans l’eau ou l’alcool dans l’eau, la **concentration** est le rapport entre la quantité de substance dissoute et la quantité totale de solution, habituellement exprimée en pourcentage.
$$
c = \frac{\text{quantité de soluté}}{\text{quantité de solution}} \cdot 100 .
$$
Une solution de $600$ g contenant $30$ g de sel a une concentration de $\dfrac{30}{600} \cdot 100\% = 5\%$. Lorsque deux solutions sont mélangées, la concentration du mélange est la moyenne pondérée de leurs concentrations, tout comme pour les prix. Pour les pourcentages en masse, utiliser les masses des solutions comme poids. Pour les pourcentages par volume, utilisez leurs volumes, en supposant que les volumes de la solution s’additionnent.
:::

:::teorema{#diluizione titolo="Dilution"}
Lorsque l’eau est ajoutée à une solution, la quantité de substance dissoute reste la même, tandis que la quantité de solution augmente et que la concentration diminue. Ainsi, si $V_1$ et $c_1$ sont les valeurs avant dilution et $V_2$ et $c_2$ les valeurs après elle,
$$
c_1 \cdot V_1 = c_2 \cdot V_2 .
$$
Cinq litres d’une solution $12\%$ contiennent $0.12 \cdot 5 = 0.6$ litres de soluté. Pour amener la concentration à $8\%$, la solution doit avoir un volume de $\dfrac{0.6}{0.08} = 7.5$ litres, de sorte que $2.5$ litres d’eau doit être ajouté. La concentration et le volume sont inversement proportionnels, et l’eau *ajouté* est la différence entre les deux volumes.

::grafico{f="60/x" punti="5,12,pieno,avant;7.5,8,pieno,après" segmenti="5,0,5,12;7.5,0,7.5,8;0,12,5,12;0,8,7.5,8" xmin=0 xmax=10 ymin=0 ymax=20 nomi="V,c" legenda="c \cdot V = 60" titolo="Concentration $c$ en pourcentage, exprimée en $V$ en volume, dans les litres. Avant et après dilution, le produit reste à $c \cdot V = 60$, ce qui correspond à $0.6$ litres de soluté."}

:::

## Masse volumique et conversion de devises<span id="masse-volumique-et-change"></span>

:::definizione{#densita titolo="Masse volumique"}
La **masse volumique** d’un matériau est le rapport de la masse $m$ d’un objet fabriqué à partir de lui au volume $V$ de l’objet.
$$
d = \frac{m}{V} .
$$
La densité est mesurée en $\text{g/cm}^3$, $\text{kg/dm}^3$ ou $\text{kg/m}^3$. Les deux premiers donnent la même valeur numérique parce que $1\ \text{kg} = 1000\ \text{g}$ et $1\ \text{dm}^3 = 1000\ \text{cm}^3$. L’eau a une densité de $1\ \text{kg/dm}^3$, donc un litre d’eau a une masse de $1$ kg. La même formule donne la masse, $m = d \cdot V$, et le volume, $V = \dfrac{m}{d}$. Un bloc d’aluminium avec un volume de $100\ \text{cm}^3$ et une masse de $270$ g a une densité de $2.7\ \text{g/cm}^3$. Un litre d’huile d’une densité de $0.92\ \text{kg/dm}^3$ a une masse de $0.92$ kg.
:::

:::definizione{#cambio-valuta titolo="Conversion de devises"}
Un **taux de change** indique le nombre d’unités d’une monnaie correspondant à une unité d’une autre. Par exemple, $1$ euro $= 1.08$ dollars. Les montants dans les deux monnaies sont directement proportionnels, donc

- Pour convertir des euros en dollars, multipliez par $1.08$, donc $250$ euros est équivalent à $250 \cdot 1.08 = 270$ dollars.
- Pour convertir des dollars en euros, diviser par $1.08$, donc $54$ dollars est équivalent à $\dfrac{54}{1.08} = 50$ euros.

Un pourcentage de frais est déduit du montant échangé de la même manière qu’un rabais. Les pourcentages sont abordés dans le sujet sur les proportions et les pourcentages.
:::

:::osservazione{#costo-per-unita titolo="Enchaînement de rapports"}
De nombreuses questions relient plusieurs quantités à travers des ratios connus, comme la consommation de carburant en litres par km $100$ et le prix en euros par litre. Convertir d’une quantité à l’autre, en vérifiant les unités. Pour une voiture qui utilise $5$ litres par km $100$, un voyage de $300$ km nécessite $\dfrac{300}{100} \cdot 5 = 15$ litres. Au prix du carburant de $1.80$ euros par litre, le coût est de $15 \cdot 1.80 = 27$ euros.
:::

## Stratégies rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Vérification des unités et des ordres de grandeur"}
En question sur les quantités et les unités, les options incorrectes proviennent presque toujours de quelques erreurs récurrentes. Plusieurs vérifications aident aux identifier.

- **Comptez les étapes** dans une conversion, en se rappelant que chaque étape représente un facteur de $100$ pour la surface et de $1000$ pour le volume. Un facteur de $10$ entre deux choix peut indiquer une erreur en une seule étape dans une conversion de la longueur, de la masse ou de la capacité.
- **Vérifier la direction**. Pour une quantité positive, une unité plus petite donne une valeur numérique plus grande. Une vitesse positive a une valeur numérique en m/s plus faible qu’en km/h. Un travail accompli par deux personnes ensemble prend moins de temps que la personne plus rapide seule.
- **Écrire des minutes en fractions d’une heure**. Par exemple, $15$ min $= \dfrac{1}{4}$ h, $20$ min $= \dfrac{1}{3}$ h, $40$ min $= \dfrac{2}{3}$ h et $45$ min $= \dfrac{3}{4}$ h.
- **Estimation de la moyenne**. Le prix ou la concentration d’un mélange se situe entre les deux valeurs originales et est plus proche de la valeur de la plus grande quantité. Pour un voyage aller-retour sur des distances égales, la vitesse moyenne est inférieure à la moyenne arithmétique lorsque les deux vitesses diffèrent et l’égale lorsqu’elles sont identiques.

Ces vérifications ne laissent souvent qu’une ou deux réponses possibles. Le calcul exact sert alors seulement à choisir entre eux.
:::
