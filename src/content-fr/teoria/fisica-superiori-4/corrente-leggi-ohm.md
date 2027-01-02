---
titolo: "Courant électrique, lois d’Ohm et effet Joule"
sommario: "Déterminer l’intensité et le sens du courant, étudier l’effet de la température sur la résistance et mesurer la puissance ainsi que l’énergie consommée."
---

## Intensité et sens du courant

:::definizione{#corrente titolo="Charge traversant une section du conducteur"}
Considérons une section transversale du fil et choisissons un sens positif le long du conducteur. Notons $\Delta q$ la charge algébrique nette qui traverse cette section pendant la durée $\Delta t$. Une charge positive qui se déplace dans le sens choisi apporte une contribution positive. Une charge négative qui se déplace dans le même sens apporte une contribution négative. Le **courant moyen** est

$$
I_{\mathrm{moy}}=\frac{\Delta q}{\Delta t},\qquad 1\,\mathrm{A}=1\,\mathrm{C/s}.
$$

Un ampère mesure les coulombs par seconde. Si le courant est constant, $\Delta q=I\Delta t$. Par exemple, $0.50\,\mathrm{A}$ pendant une minute correspond à $30\,\mathrm{C}$. L’intensité du courant caractérise le passage des charges à travers la section pendant la mesure. La charge présente dans le métal à un instant donné est une quantité différente.

Les points **Courant conventionnel** dans la direction des charges positives seraient déplacés. Dans un fil métallique, les électrons sont chargés négativement. Leur mouvement moyen de dérive est donc de sens opposé. La direction de référence inverse le signe de $I$ assigné alors que le débit physique à travers la section reste le même.
:::

:::esempio{titolo="Courant qui change pendant la mesure"}
Un courant est $1.2\,\mathrm{A}$ pour $5\,\mathrm{s}$ et $0.30\,\mathrm{A}$ pour le $15\,\mathrm{s}$ suivant, toujours dans la même direction. Déterminer la charge totale en ajoutant la charge qui passe dans chaque intervalle.

$$
\Delta q=(1.2\cdot 5+0.30\cdot 15)\,\mathrm{C}=10.5\,\mathrm{C},\qquad I_{\mathrm{moy}}=\frac{10.5}{20}\,\mathrm{A}=0.525\,\mathrm{A}.
$$

Le deuxième intervalle dure trois fois plus longtemps que le premier, donc il porte plus de poids dans la moyenne. Si le courant dans le deuxième intervalle tourne dans la direction opposée, le terme $4.5\,\mathrm{C}$ obtient un signe négatif et la charge nette est $1.5\,\mathrm{C}$. La norme totale de la charge transportée dans les deux sens est toujours de $10.5\,\mathrm{C}$.

::grafico{f="0" area="1.2;0;0;5|0.3;0;5;20" xmin=0 xmax=20 ymin=0 ymax=1.5 nomi="t,I" punti="5,1.2,pieno;20,0.3,pieno" titolo="Temps en secondes et courant en ampères. La zone sous le graphique est la charge : $6.0\,\mathrm{C}$ dans le premier intervalle et $4.5\,\mathrm{C}$ dans le second."}
:::

:::attenzione
Le signe de $I$ dépend de la direction positive choisie et de la charge nette, et non du signe des transporteurs. Si les électrons $3.0\cdot10^{18}$ traversent la section de droite à gauche, la charge négative à gauche équivaut à la charge positive à droite. Avec la direction positive de gauche à droite,

$$
I=\frac{3.0\cdot10^{18}\cdot1.60\cdot10^{-19}\,\mathrm{C}}{1\,\mathrm{s}}=+0.48\,\mathrm{A}.
$$

Avec la direction positive opposée, le même flux physique donnerait $-0.48\,\mathrm{A}$.
:::

:::esempio{titolo="Combien d’électrons passent par seconde ?"}
Chaque électron porte une charge de norme $e=1.60\cdot10^{-19}\,\mathrm{C}$, de sorte que le nombre d’électrons traversant la section dans le temps $\Delta t$ est $N=\dfrac{|I|\Delta t}{e}$. Pour $I=1.0\,\mathrm{A}$ et $\Delta t=1\,\mathrm{s}$

$$
N=\frac{1.0\cdot1}{1.60\cdot10^{-19}}=6.25\cdot10^{18}.
$$

Un ampère correspond donc au passage d’environ $6.25$ milliards de milliards d’électrons par seconde. Comme les transporteurs disponibles sont extrêmement nombreux, la dérive de chacun peut être très lente.
:::

## Porteurs de charge et vitesse de dérive

:::teorema{#deriva titolo="Courant transporté par un type de charge"}
Dans une section uniforme avec un type de transporteur, que $n$ soit le nombre de transporteurs par unité de volume, $q$ la charge de chaque transporteur, $A$ la surface de section transversale et $v_d$ la vitesse de dérive. Dans le temps, $\Delta t$, la dérive fait passer à travers la section les transporteurs contenus en moyenne dans un volume $Av_d\Delta t$. Le multipliage par $n|q|$ donne la norme de la charge transférée. Diviser les rendements par temps

$$
|I|=n|q|Av_d.
$$

La densité numérique $n$ est mesurée en $\mathrm{m^{-3}}$ et en surface en $\mathrm{m^2}$. La multiplication par $v_d$ indique le nombre de transporteurs passant par seconde. Le mouvement électronique aléatoire contribue dans les deux sens. La dérive entraînée par le champ électrique détermine le résultat net.
:::

:::esempio{titolo="Ordre de grandeur de la dérive"}
Considérer $n=8.0\cdot10^{28}\,\mathrm{m^{-3}}$, $|q|=1.60\cdot10^{-19}\,\mathrm{C}$, $A=1.0\,\mathrm{mm^2}=1.0\cdot10^{-6}\,\mathrm{m^2}$ et $I=1.0\,\mathrm{A}$. La vitesse de la dérive suit en résolvant pour $v_d$.

$$
v_d=\frac{I}{n|q|A}=\frac{1.0}{8.0\cdot10^{28}\cdot1.60\cdot10^{-19}\cdot10^{-6}}\,\mathrm{m/s}\simeq7.81\cdot10^{-5}\,\mathrm{m/s}.
$$

Dans une seconde, la distance moyenne de dérive est donc d’environ $0.078\,\mathrm{mm}$. La réponse rapide du circuit lorsqu’un interrupteur se ferme est due à la propagation d’un changement de champ électromagnétique dans le circuit. Les électrons déjà près de l’appareil participent à la dérive.
:::

:::esempio{titolo="Temps de déplacement d’un mètre"}
Avec la vitesse de dérive $7.81\cdot10^{-5}\,\mathrm{m/s}$ du fil $1.0\,\mathrm{mm^2}$ transportant $1.0\,\mathrm{A}$, un électron avance à vitesse constante voyage $1.0\,\mathrm{m}$ en

$$
t=\frac{1.0\,\mathrm{m}}{7.81\cdot10^{-5}\,\mathrm{m/s}}\simeq1.28\cdot10^{4}\,\mathrm{s},
$$

c’est-à-dire, à peu près $3.6\,\mathrm{h}$. Si le courant du même fil double, $v_d$ double, car il est proportionnel à $I$ lorsque $n$ et $A$ sont fixés, et le temps est réduit de moitié.
:::

:::attenzione
La vitesse de dérive est beaucoup plus faible que la vitesse d’agitation thermique. Dans le modèle classique d’un gaz d’électron libre à $300\,\mathrm K$, la vitesse moyenne de la racine est de

$$
v=\sqrt{\frac{3k_BT}{m_e}}=\sqrt{\frac{3\cdot1.38\cdot10^{-23}\cdot300}{9.11\cdot10^{-31}}}\,\mathrm{m/s}\simeq1.2\cdot10^{5}\,\mathrm{m/s}.
$$

La dérive de $7.8\cdot10^{-5}\,\mathrm{m/s}$ est environ $10^{-9}$ fois cette valeur. Le mouvement thermique a des directions aléatoires et une charge nette nulle dans la section, donc seule la dérive contribue à $I$.
:::

## Résistance et caractéristiques courant-tension

:::teorema{#ohm titolo="Un conducteur ohmique dans des conditions fixes"}
Un composant est **Ohmique** sur une plage de mesure si la tension à travers elle est proportionnelle au courant alors que ses conditions, en particulier la température, restent fixes. Nous écrivons $V$ pour la chute de tension dans la direction du courant conventionnel à travers une résistance.

$$
V=RI,\qquad 1\,\Omega=1\,\mathrm{V/A}.
$$

Si l’axe horizontal est $I$ et l’axe vertical est $V$, la droite a une pente $R$. Pour deux points, diviser la modification verticale par la modification horizontale. Le déplacement des axes donne $I$ en fonction de $V$ avec la pente $\dfrac{1}{R}$ dans $\mathrm{A/V}$. Les unités indiquent le rapport que le graphique donne.
:::

:::esempio{titolo="Deux représentations graphiques des mêmes résistances"}
Pour la résistance $2\,\Omega$, à $I=1\,\mathrm{A}$, nous avons $V=2\,\mathrm{V}$, alors qu’à $I=2\,\mathrm{A}$, nous avons $V=4\,\mathrm{V}$. Sur le graphique de $V$ versus $I$, la pente est $\dfrac{4-2}{2-1}\,\mathrm{V/A}=2\,\Omega$. Pour $R=4\,\Omega$, la pente est deux fois plus grande. Avec les axes échangés, à $V=4\,\mathrm{V}$, la première résistance tire $2\,\mathrm{A}$ et la seconde $1\,\mathrm{A}$. La droite plus raide représente maintenant la plus petite résistance.

::grafico{f="2*x;4*x" xmin=0 xmax=3 ymin=0 ymax=13 nomi="I,V" legenda="R=2\,\Omega; R=4\,\Omega" punti="1,2,pieno;2,4,pieno" titolo="Tension en volts et courant en ampères. La pente donne une résistance."}

::grafico{f="x/2;x/4" xmin=0 xmax=8 ymin=0 ymax=5 nomi="V,I" legenda="R=2\,\Omega; R=4\,\Omega" punti="4,2,pieno;4,1,pieno" titolo="Courant dans les ampères et tension dans les volts. La pente est la réciproque de la résistance."}
:::

:::attenzione
Le rapport $\dfrac{V}{I}$ peut être mesuré en un seul point sur toute caractéristique où $I\neq0$. Tester la loi d’Ohm exige de vérifier qu’elle reste constante sur toute la plage. Un composant qui tire $0.10\,\mathrm{A}$ à $2\,\mathrm{V}$ et $0.15\,\mathrm{A}$ à $4\,\mathrm{V}$ donne des rapports de $20\,\Omega$ et d’environ $26.7\,\Omega$. Si les conditions de mesure sont les mêmes, une résistance constante unique ne peut décrire les deux points. Un filament qui se réchauffe peut produire précisément ce genre de changement de pente.
:::

:::osservazione
Un composant est ohmique si la caractéristique avec $I$ sur l’axe vertical et $V$ sur l’axe horizontal est une droite à travers l’origine. La caractéristique de la composante dans l’avertissement précédent est une courbe dont la pente diminue à mesure que $V$ grandit. La droite passant par l’origine et le premier point donnerait $0.20\,\mathrm{A}$ à $4\,\mathrm{V}$, contre le $0.15\,\mathrm{A}$ mesuré.

::grafico{f="100*(x/2)^0.585;50*x" xmin=0 xmax=6 ymin=0 ymax=400 nomi="V,I (mA)" legenda="\mathrm{composant\ non\ ohmique};R=20\,\Omega" punti="2,100,pieno;4,150,pieno" titolo="Tension en volts et courant en milliampères. La courbe s’écarte de la droite d’une résistance $20\,\Omega$ à partir du point commun."}
:::

## Résistivité, longueur et aire de la section

:::teorema{#resistivita titolo="Deuxième loi d’Ohm"}
A température fixe, pour un fil homogène uniforme de longueur $L$ et de surface transversale $A$,

$$
R=\rho\frac{L}{A}.
$$

**Résistivité** $\rho$ décrit le matériau et est mesuré en $\Omega\,\mathrm{m}$. Doubler la longueur sur le même matériau et la section transversale double la résistance. Doubler le diamètre d’un fil circulaire quadruple au lieu de $A=\dfrac{\pi d^2}{4}$ et réduit la résistance à un quart.

Si le fil s’étire à volume constant $\mathcal V=LA$ et que sa résistivité reste la même, la section transversale diminue. Substituer $A=\dfrac{\mathcal V}{L}$ donne $R=\rho\dfrac{L^2}{\mathcal V}$. Selon ces hypothèses, doubler la longueur quadruple la résistance parce que le numérateur et le dénominateur dans la loi originale changent.
:::

::::teorema{#filo-tratti titolo="Résistance et dimensions d’un fil"}
Considérer un fil homogène de longueur $L=NL_1$ et de section $A=MA_1$, avec des entiers $N$ et $M$, à température fixe. Chaque fil de longueur $L_1$ et section transversale $A_1$ du même matériau a la même résistance $R_1$ et obéit à la loi d’Ohm. Alors la résistance du grand fil est

$$
R=\frac{N}{M}R_1=\rho\frac{L}{A},\qquad \rho=\frac{R_1A_1}{L_1}.
$$

La constante $\rho$ est la même pour tous les fils du matériau, car $R_1$, $A_1$ et $L_1$ se rapportent à n’importe quel fil de ce matériau. Cette relation prédit la résistance d’un fil dont les dimensions diffèrent de celles mesurées. Des morceaux de $10\,\mathrm{m}$ et $1.0\,\mathrm{mm^2}$ avec $R_1=0.17\,\Omega$ donnent, pour $L=30\,\mathrm{m}$ et $A=2.0\,\mathrm{mm^2}$, $N=3$, $M=2$ et $R=\dfrac{3}{2}\cdot0.17\,\Omega=0.255\,\Omega$. Pour les rapports $\dfrac{L}{L_1}$ et $\dfrac{A}{A_1}$ non entiers, la formule est confirmée par des mesures.

:::dimostrazione
Construire le gros fil à partir de fils identiques à celui de référence, d’abord l’un après l’autre pour la longueur, puis côte à côte pour la section transversale.

Pour la longueur, placez les pièces $N$ dans une rangée. La charge ne s’accumule pas aux points de contact, de sorte que le même courant $I$ passe à travers chaque pièce. La tension sur le fil est la somme des tensions des pièces individuelles, car la différence de potentiel entre les extrémités est la somme des différences de potentiel entre les points consécutifs. Chaque pièce a une tension $R_1I$, donc $V=NR_1I$ et la résistance de la ligne est $\dfrac{V}{I}=NR_1$.

Pour la section transversale, placer les lignes identiques de $M$ côte à côte, chacune de la résistance $NR_1$, avec leurs extrémités reliées ensemble. Les lignes $M$ ont les mêmes extrémités, donc elles ont la même tension $V$ et dans chacune d’elles le courant est $\dfrac{V}{NR_1}$. Aux points de connexion la charge est conservée, donc le courant total est la somme

$$
I=M\frac{V}{NR_1},\qquad R=\frac{V}{I}=\frac{N}{M}R_1.
$$

Suppléant $N=\dfrac{L}{L_1}$ et $M=\dfrac{A}{A_1}$ nous obtenons

$$
R=\frac{R_1A_1}{L_1}\cdot\frac{L}{A}=\rho\frac{L}{A}.
$$
:::
::::

:::esempio{titolo="Du diamètre à la résistance"}
Un fil de cuivre avec $\rho=1.7\cdot10^{-8}\,\Omega\,\mathrm{m}$ est long $5.0\,\mathrm{m}$ et a un diamètre $1.0\,\mathrm{mm}$. La section circulaire est $A=\dfrac{\pi d^2}{4}=\pi\,(0.50\cdot10^{-3}\,\mathrm{m})^2=7.85\cdot10^{-7}\,\mathrm{m^2}$, donc

$$
R=\rho\frac{L}{A}=\frac{1.7\cdot10^{-8}\cdot5.0}{7.85\cdot10^{-7}}\,\Omega=0.108\,\Omega.
$$

Avec le diamètre $2.0\,\mathrm{mm}$, la surface devient quatre fois plus grande et $R=0.027\,\Omega$. Un fil en aluminium avec $\rho=2.8\cdot10^{-8}\,\Omega\,\mathrm{m}$, $10\,\mathrm{m}$ long et avec section transversale $1.0\,\mathrm{mm^2}=1.0\cdot10^{-6}\,\mathrm{m^2}$, a $R=0.28\,\Omega$, contre $0.17\,\Omega$ pour le cuivre avec les mêmes dimensions.

::grafico{f="21.65*x;5.411*x" xmin=0 xmax=10 ymin=0 ymax=250 nomi="L,R (mΩ)" legenda="d=1.0\,\mathrm{mm};d=2.0\,\mathrm{mm}" punti="5,108.2,pieno;5,27.1,pieno" titolo="Longueur en mètres et résistance en milliohms pour deux fils de cuivre. À longueur égale, la résistance est inversement proportionnelle au carré du diamètre."}
:::

:::osservazione
Les résistances à $20\,{}^\circ\mathrm{C}$ de certains conducteurs sont :

- cuivre $1.7\cdot10^{-8}\,\Omega\,\mathrm{m}$ ;
- en aluminium $2.8\cdot10^{-8}\,\Omega\,\mathrm{m}$ ;
- tungstène $5.6\cdot10^{-8}\,\Omega\,\mathrm{m}$ ;
- nickel-chromium (alliage) $1.1\cdot10^{-6}\,\Omega\,\mathrm{m}$.

Un fil nickel-chromium a une résistance environ $65$ fois celle d’un fil de cuivre de même dimension, parce que $\dfrac{1.1\cdot10^{-6}}{1.7\cdot10^{-8}}\simeq65$. C’est pourquoi des alliages de ce type sont utilisés dans les éléments chauffants. Pour obtenir $30\,\Omega$ avec la section $0.50\,\mathrm{mm^2}$, environ $14\,\mathrm{m}$ de nickel-chromium est suffisant, alors qu’environ $880\,\mathrm{m}$ de cuivre serait nécessaire.
:::

:::attenzione
La résistance et la résistivité sont différentes quantités, avec des unités différentes. La résistance est une propriété du matériau à une température donnée, tandis que la résistance dépend également de la forme. Deux fils de cuivre de longueur $1.0\,\mathrm{mm^2}$, $1.0\,\mathrm{m}$ et $10\,\mathrm{m}$, ont le même $\rho=1.7\cdot10^{-8}\,\Omega\,\mathrm{m}$ et les mêmes résistances $0.017\,\Omega$ et $0.17\,\Omega$.
:::

:::esempio{titolo="Conversion de l’aire de la section d’un fil"}
Un fil de résistivité $1.7\cdot10^{-8}\,\Omega\,\mathrm{m}$ est long $10\,\mathrm{m}$ et a une surface transversale $1.0\,\mathrm{mm^2}$. Comme $1\,\mathrm{mm}=10^{-3}\,\mathrm{m}$, carré le facteur de conversion pour obtenir $1\,\mathrm{mm^2}=10^{-6}\,\mathrm{m^2}$.

$$
R=\frac{1.7\cdot10^{-8}\cdot10}{1.0\cdot10^{-6}}\,\Omega=0.17\,\Omega.
$$

Pour concevoir un fil de la même section avec $R=0.34\,\Omega$, isoler $L$ et obtenir $20\,\mathrm{m}$. Ce contrôle est en accord avec le doublement de la résistance sur le matériau fixe et la section transversale.
:::

## Résistance et température

:::teorema{#temperatura-resistenza titolo="Un modèle linéaire proche d’une température de référence"}
Pour de nombreux métaux, sur un intervalle limité autour d’une température de référence $T_0$, la résistance peut être approximative par

$$
R(T)=R_0[1+\alpha(T-T_0)].
$$

$R_0$ est la résistance mesurée à $T_0$, et $\alpha$ est le coefficient de température indiqué à cette valeur. Le produit $\alpha(T-T_0)$ est le changement relatif de résistance et est sans dimension. Une différence de $50\,{}^\circ\mathrm{C}$ est également de $50\,\mathrm{K}$. Le décalage $273.15$ entre les échelles absolue et Celsius s’annule lors de la soustraction des températures.

Pour $R_0=10\,\Omega$ à $20\,{}^\circ\mathrm{C}$, $\alpha=4.0\cdot10^{-3}\,\mathrm{K^{-1}}$ et une température finale de $70\,{}^\circ\mathrm{C}$, le facteur est $1+0.004\cdot50=1.20$ et $R=12\,\Omega$. À tension fixe, le courant tombe à $\dfrac{10}{12}$ de sa valeur d’origine. Le courant diminue d’environ $17\%$ alors que la résistance augmente de $20\%$, car le courant est inversement proportionnel à la résistance.

::grafico{f="10*(1+0.004*(x-20))" xmin=0 xmax=100 ymin=0 ymax=14 nomi="T,R (Ω)" punti="20,10,pieno;70,12,pieno" titolo="Température en degrés Celsius. La droite décrit la plage dans laquelle le modèle s’applique."}
:::

:::attenzione
Le modèle linéaire s’applique lorsque $\alpha$ reste approximativement constant. Avec $R_0=10\,\Omega$ à $20\,{}^\circ\mathrm{C}$ et $\alpha=4.0\cdot10^{-3}\,\mathrm{K^{-1}}$, la loi donnerait $R=0$ à $T=20-\dfrac{1}{4.0\cdot10^{-3}}=-230\,{}^\circ\mathrm{C}$ et des valeurs négatives en dessous de cela. Une résistance négative n’a pas de sens pour un fil passif, donc à ces températures le modèle n’est pas applicable. Certains matériaux, comme les semi-conducteurs, ont aussi une résistance qui diminue à mesure que la température augmente.
:::

:::esempio{titolo="Thermomètre à résistance"}
Un thermomètre à résistance au platine a $R_0=100\,\Omega$ à $T_0=0\,{}^\circ\mathrm{C}$ et $\alpha=3.85\cdot10^{-3}\,\mathrm{K^{-1}}$ mentionné à $T_0$. À $100\,{}^\circ\mathrm{C}$, la résistance est $R=100\,(1+3.85\cdot10^{-3}\cdot100)\,\Omega=138.5\,\Omega$. Si la mesure donne $R=118\,\Omega$, résoudre la loi linéaire pour la température :

$$
T=T_0+\frac{1}{\alpha}\left(\frac{R}{R_0}-1\right)=\frac{1}{3.85\cdot10^{-3}}\cdot0.18\,{}^\circ\mathrm{C}\simeq46.8\,{}^\circ\mathrm{C}.
$$

:::

## Puissance électrique et effet Joule

:::teorema{#joule titolo="Puissance absorbée par une résistance"}
Dans la direction du courant à travers la résistance, chaque coulomb traverse une chute potentielle de $V$ et transfère $V$ joules par coulomb. Dans un temps $\Delta t$, chargez $\Delta q$ passe. Puisque l’énergie transférée est $V\Delta q$, la puissance est

$$
P=\frac{V\Delta q}{\Delta t}=VI.
$$

Pour une résistance ohmique, nous pouvons remplacer $V=RI$ ou $I=\dfrac{V}{R}$, donnant

$$
P=RI^2=\frac{V^2}{R}.
$$

La puissance est l’énergie transférée par unité de temps, en watts. Dans la résistance, l’énergie électrique devient l’énergie interne et est ensuite partiellement ou complètement libérée sous forme de chaleur, selon les conditions.
:::

:::esempio{titolo="Un remplacement dans deux conditions différentes"}
Une résistance $12\,\Omega$ à $6\,\mathrm{V}$ tire $0.50\,\mathrm{A}$ et dissipe $3\,\mathrm{W}$. Augmenter la résistance à $24\,\Omega$. Si une source idéale maintient $6\,\mathrm{V}$, le courant tombe à $0.25\,\mathrm{A}$ et la puissance devient $1.5\,\mathrm{W}$. Si au contraire une source maintient $0.50\,\mathrm{A}$, la chute de tension augmente à $12\,\mathrm{V}$ et la puissance devient $6\,\mathrm{W}$. La comparaison dépend donc de la quantité maintenue constante.

::grafico{f="36/x;0.25*x" xmin=0 xmax=30 ymin=0 ymax=9 nomi="R,P (W)" legenda="V=6\,\mathrm{V};I=0.50\,\mathrm{A}" punti="12,3,pieno;24,1.5,pieno;24,6,pieno" titolo="Résistance aux ohms. À $R=12\,\Omega$ les courbes se rencontrent. À $R=24\,\Omega$, ils donnent des puissances différents."}
:::

:::esempio{titolo="Résistance d’une ampoule allumée"}
Une ampoule est marquée $60\,\mathrm{W}$ et $230\,\mathrm{V}$. Dans des conditions cotées, les relations $P=VI$ et $P=\dfrac{V^2}{R}$ donnent

$$
I=\frac{P}{V}=\frac{60}{230}\,\mathrm{A}=0.261\,\mathrm{A},\qquad R=\frac{V^2}{P}=\frac{230^2}{60}\,\Omega\simeq882\,\Omega.
$$

C’est la résistance du filament allumé. Quand le filament est froid, il a une résistance beaucoup plus faible, car la résistance d’un métal augmente avec la température.
:::

:::esempio{titolo="Chaleur dissipée dans les câbles"}
Un fil de cuivre $10\,\mathrm{m}$ long avec section transversale $1.0\,\mathrm{mm^2}$ a $R=0.17\,\Omega$. Porter $10\,\mathrm{A}$ il dissipe

$$
P=RI^2=0.17\cdot10^2\,\mathrm{W}=17\,\mathrm{W}.
$$

Avec la section transversale $2.5\,\mathrm{mm^2}$, la résistance est $R=\dfrac{1.7\cdot10^{-8}\cdot10}{2.5\cdot10^{-6}}\,\Omega=0.068\,\Omega$ et la puissance dissipée tombe à $6.8\,\mathrm{W}$. À courant égal, la puissance est proportionnelle à $R$. Les câbles destinés aux courants plus grands ont donc une section transversale plus grande.

::grafico{f="0.17*x^2;0.068*x^2" xmin=0 xmax=16 ymin=0 ymax=45 nomi="I,P (W)" legenda="A=1.0\,\mathrm{mm^2};A=2.5\,\mathrm{mm^2}" punti="10,17,pieno;10,6.8,pieno" titolo="Courant dans les ampères. La puissance dissipée augmente avec le carré du courant."}
:::

## Énergie, kilowattheures et rendement

:::definizione{#energia-consumo titolo="Énergie transférée sur un intervalle"}
À puissance constante, l’énergie transférée pendant $\Delta t$ est $E=P\Delta t$. Pour un appareil qui change de puissance pendant l’utilisation, ajoutez les énergies pour les intervalles individuels ou multipliez la puissance moyenne par le temps total.

$$
1\,\mathrm{kWh}=1000\,\mathrm{W}\cdot3600\,\mathrm{s}=3.6\cdot10^6\,\mathrm{J}.
$$

Un appareil $1.5\,\mathrm{kW}$ fonctionnant pour $2\,\mathrm{h}$ prend $3\,\mathrm{kWh}$, égal à $1.08\cdot10^7\,\mathrm{J}$. Un kilowatt indique la vitesse du transfert d’énergie, tandis qu’un kilowatt-heure indique la quantité transférée. Pour un coût unitaire en euros par kilowatt-heure, multipliez le coût unitaire par l’énergie en $\mathrm{kWh}$.
:::

:::esempio{titolo="Chaleur utile pendant le chauffage"}
Un chauffage $1000\,\mathrm{W}$ transfère une fraction $\eta=0.80$ de l’énergie électrique qu’il puise à l’eau. Nous devons chauffer $1.0\,\mathrm{kg}$ d’eau par $20\,\mathrm{K}$ avec la chaleur spécifique $4180\,\mathrm{J/(kg\,K)}$. La puissance utile est $\eta P=800\,\mathrm{W}$, donc divisez la chaleur requise par $800\,\mathrm{J/s}$.

$$
\Delta t=\frac{mc\Delta T}{\eta P}=\frac{1.0\cdot4180\cdot20}{0.80\cdot1000}\,\mathrm{s}\simeq105\,\mathrm{s}.
$$

L’utilisation de $1000\,\mathrm{J/s}$ dans le dénominateur donnerait environ $84\,\mathrm{s}$ et supposerait que toute l’énergie électrique atteint l’eau. Pour le même objectif de chauffage, les pertes augmentent le temps nécessaire.
:::

:::esempio{titolo="Coût énergétique d’un four"}
Avec un coût supposé de $0.25\,€/\mathrm{kWh}$, un four $2.0\,\mathrm{kW}$ fonctionnant pour $90\,\mathrm{min}$, c’est-à-dire $1.5\,\mathrm{h}$, prend en charge

$$
E=2.0\cdot1.5\,\mathrm{kWh}=3.0\,\mathrm{kWh},
$$

et le coût est $3.0\cdot0.25\,€=0.75\,€$.
:::

:::attenzione
Un appareil de $2\,\mathrm{kW}$ fonctionnant pour $30\,\mathrm{min}$ et un de $1\,\mathrm{kW}$ fonctionnant pour $1\,\mathrm{h}$ prennent la même énergie, $1\,\mathrm{kWh}$, même si leurs puissances diffèrent.
:::

## Sources et instruments de mesure

:::definizione{#misure titolo="Ammètre, voltmètre et source idéale"}
Une source de tension idéale maintient la différence de potentiel spécifiée à ses terminaux dans le modèle. Le courant dépend de la charge. Une résistance $12\,\Omega$ connectée à une source $6\,\mathrm{V}$ tire $0.50\,\mathrm{A}$, tandis qu’une résistance $24\,\Omega$ tire $0.25\,\mathrm{A}$. La source transfère l’énergie au circuit. En état d’équilibre, la même charge entre et quitte la résistance pendant l’intervalle considéré.

Un **ampèremètre** est inséré en série en ouvrant le chemin de branche, de sorte que la charge qui circule dans la branche se déverse également dans le compteur. Un ammètre idéal a une résistance zéro et donc une chute de tension zéro à travers lui. Un **voltmètre** se connecte aux deux nœuds qui définissent la tension, donc il est en parallèle avec le composant. Sa résistance idéale est infinie, donc il n’y a pas de courant à travers la branche de mesure.

Un voltmètre réel avec une résistance comparable à la charge ajoute une branche transportant un courant appréciable. Une résistance à l’entrée beaucoup plus grande réduit la perturbation. Les combinaisons de circuits et les lois de Kirchhoff permettent un traitement quantitatif de ces situations dans le chapitre sur les circuits.
:::

:::esempio{titolo="Ampèremètre avec résistance interne"}
Une source idéale de $6.0\,\mathrm{V}$ fournit une résistance $12\,\Omega$. Sans instruments, le courant est $\dfrac{6.0}{12}\,\mathrm{A}=0.50\,\mathrm{A}$. Un véritable ammètre avec résistance interne $r_A=0.50\,\Omega$, inséré en série, ajoute sa résistance à celle de la résistance, comme pour les morceaux de fil en série :

$$
I=\frac{6.0}{12+0.50}\,\mathrm{A}=0.48\,\mathrm{A}.
$$

L’instrument lit $0.48\,\mathrm{A}$ au lieu de $0.50\,\mathrm{A}$, avec une erreur relative $\dfrac{0.50-0.48}{0.50}=4\%$. Le voltmètre en parallèle avec la résistance lit $V=0.48\cdot12\,\mathrm{V}=5.76\,\mathrm{V}$. Si sa résistance interne est $1.0\,\mathrm{M\Omega}$, un courant de $\dfrac{5.76}{1.0\cdot10^{6}}\,\mathrm{A}=5.8\,\mu\mathrm{A}$ passe dans sa branche, négligeable par rapport à $0.48\,\mathrm{A}$.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.6,3 7,3 7,2.12;7,0.88 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.64 2.6,2.64 2.6,3.36 1.4,3.36 1.4,2.64;6.73,0.88 7.27,0.88 7.27,2.12 6.73,2.12 6.73,0.88;4.5,3 4.5,2.12;4.5,0.88 4.5,0;3.9,0.88 5.1,0.88 5.1,2.12 3.9,2.12 3.9,0.88" punti="4.5,3,,pieno;4.5,0,,pieno" etichette="0.9,1.32,6 V;2,3,A;4.5,1.5,V;7.9,1.5,12 Ω" titolo="L’ammètre est en série avec la résistance, le voltmètre est connecté aux mêmes nœuds"}
:::

## Densité de courant et forme locale de la loi d’Ohm

:::definizione{#densita-corrente titolo="Densité de courant"}
Dans un fil de section transversale $A$ portant un courant uniforme $I$ perpendiculaire à la section, la **densité de courant** est

$$
J=\frac{I}{A},\qquad [J]=\mathrm{A/m^2}.
$$

Il mesure le nombre de passages de courant par unité de surface. À égalité $I$ il est plus petit dans le fil avec la section transversale plus grande. Dans un fil $1.0\,\mathrm{mm^2}$ avec $1.0\,\mathrm{A}$, c’est $J=\dfrac{1.0}{1.0\cdot10^{-6}}\,\mathrm{A/m^2}=1.0\cdot10^{6}\,\mathrm{A/m^2}$. De la relation $|I|=n|q|Av_d$ nous obtenons $J=n|q|v_d$.
:::

:::richiamo{titolo="Différence de potentiel dans un champ uniforme"}
Hypothèse : le champ électrique est uniforme, de norme $E$, et deux points se trouvent à la distance $L$ le long de la direction du champ. Thèse : la tension entre les deux points est $V=EL$.
:::

::::teorema{#ohm-locale titolo="Forme locale de la loi d’Ohm"}
Dans une section droite de fil homogène, avec section transversale constante et résistivité $\rho$, à température constante et transportant un courant constant, le champ électrique est uniforme et a une norme

$$
E=\rho J,\qquad v_d=\frac{E}{\rho\, n|q|}.
$$

Le champ est la quantité agissant sur chaque transporteur, tandis que $V=RI$ concerne l’ensemble du fil. Dans le fil de cuivre $1.0\,\mathrm{mm^2}$ avec $1.0\,\mathrm{A}$, nous avons $J=1.0\cdot10^{6}\,\mathrm{A/m^2}$ et $E=1.7\cdot10^{-8}\cdot1.0\cdot10^{6}\,\mathrm{V/m}=1.7\cdot10^{-2}\,\mathrm{V/m}$. Sur $10\,\mathrm{m}$, la tension est $EL=0.17\,\mathrm{V}$, égale à $RI=0.17\,\Omega\cdot1.0\,\mathrm{A}$. Avec $n=8.0\cdot10^{28}\,\mathrm{m^{-3}}$ la formule pour $v_d$ donne $7.8\cdot10^{-5}\,\mathrm{m/s}$, la valeur de l’exemple sur la dérive.

:::dimostrazione
Écrire la tension sur le fil de deux façons et les assimilez. Le fil a la longueur $L$ et la section transversale $A$.

Par le résultat rappelé, la tension est $V=EL$. Par la loi d’Ohm et la seconde loi d’Ohm, c’est aussi

$$
V=RI=\rho\frac{L}{A}I.
$$

L’équation des deux expressions donne $EL=\rho\dfrac{L}{A}I$. Diviser par $L\neq0$ et utiliser $\dfrac{I}{A}=J$ :

$$
E=\rho\frac{I}{A}=\rho J.
$$

Comme $J=n|q|v_d$, nous avons $E=\rho\, n|q|v_d$ et, résolvant pour $v_d$, nous trouvons $v_d=\dfrac{E}{\rho\, n|q|}$.
:::
::::

:::richiamo{titolo="Puissance absorbée par une résistance"}
Hypothèse : une résistance ohmique de résistance $R$ porte le courant $I$. Thèse : la puissance absorbée est $P=RI^2$.
:::

::::teorema{#joule-locale titolo="Puissance dissipée par unité de volume"}
Dans un fil homogène de résistivité $\rho$, avec une densité de courant uniforme $J$, la puissance dissipée par unité de volume est

$$
p=\rho J^2=EJ.
$$

La formule permet de comparer le chauffage des fils de différentes dimensions à travers la densité du courant seule. Pour le fil de cuivre avec $I=10\,\mathrm{A}$ et $A=1.0\,\mathrm{mm^2}$, $J=1.0\cdot10^{7}\,\mathrm{A/m^2}$ et $p=1.7\cdot10^{-8}\cdot(1.0\cdot10^{7})^2\,\mathrm{W/m^3}=1.7\cdot10^{6}\,\mathrm{W/m^3}$. Le volume de $10\,\mathrm{m}$ du fil est $1.0\cdot10^{-5}\,\mathrm{m^3}$, donc la puissance totale est $17\,\mathrm{W}$, comme dans le calcul avec $RI^2$.

:::dimostrazione
Le fil a la longueur $L$ et la section transversale $A$, donc volume $\mathcal V=AL$. Par le résultat rappelé et la deuxième loi d’Ohm la puissance total est

$$
P=RI^2=\rho\frac{L}{A}I^2.
$$

Substitut $I=JA$ :

$$
P=\rho\frac{L}{A}J^2A^2=\rho J^2\,AL=\rho J^2\,\mathcal V.
$$

La division par le volume donne $p=\dfrac{P}{\mathcal V}=\rho J^2$. Selon la loi sous forme locale, $\rho J=E$, il s’ensuit également que $p=EJ$.
:::
::::

:::esempio{titolo="Densité du courant dans les câbles"}
Dans le câble $1.0\,\mathrm{mm^2}$ avec $10\,\mathrm{A}$, nous avons $J=1.0\cdot10^{7}\,\mathrm{A/m^2}$. Dans le câble $2.5\,\mathrm{mm^2}$ avec les mêmes courants $J=\dfrac{10}{2.5\cdot10^{-6}}\,\mathrm{A/m^2}=4.0\cdot10^{6}\,\mathrm{A/m^2}$ et $p=1.7\cdot10^{-8}\cdot(4.0\cdot10^{6})^2\,\mathrm{W/m^3}=2.7\cdot10^{5}\,\mathrm{W/m^3}$. La puissance par unité de volume tombe à moins d’un sixième, car elle dépend du carré de $J$.
:::
