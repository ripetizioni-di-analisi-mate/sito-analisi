---
titolo: "Deuxième principe, moteurs thermiques et entropie"
sommario: "Prévoir le sens d’une évolution spontanée, calculer le rendement d’un moteur thermique, étudier le cycle de Carnot et dresser des bilans d’entropie."
---

## Transformations réversibles et irréversibles

:::definizione{#reversibilita titolo="Réversibilité"}
Une transformation est **réversible** si l’on peut l’inverser de façon à ramener le système et le milieu extérieur à leurs états initiaux. Les échanges doivent pouvoir s’inverser sous l’effet de variations infinitésimales des conditions extérieures, sans frottement ni autre forme de dissipation.

Un gaz enfermé sous un piston sans frottement en fournit un exemple. Lorsque la pression extérieure dépasse très légèrement celle du gaz, le piston comprime lentement le gaz. Une diminution infinitésimale de la pression extérieure permet une détente lente. Dans le modèle réversible, le gaz repasse par les mêmes états intermédiaires dans l’ordre inverse. De même, le contact thermique réversible nécessite une différence de température infinitésimale.
:::

:::osservazione
Un processus lent maintient le système près de l’équilibre et est donc quasi statique. Si le piston se frotte contre le cylindre, l’énergie est dissipée dans les deux sens de mouvement. Après un aller-retour, le gaz peut être dans son état initial alors que les environs ont reçu de l’énergie qui était auparavant sous une autre forme. Le processus est donc **irréversible** même quand il est lent.

Un autre processus irréversible est le transfert spontané de chaleur entre deux corps à des températures différentes. Si le corps le plus chaud abandonne $100\,\mathrm{J}$, le corps le plus froid reçoit $100\,\mathrm{J}$. Un échange dans la direction opposée permettrait également de conserver l’énergie. La première loi détermine la quantité d’énergie transférée, tandis que la seconde loi détermine la direction spontanée du transfert.
:::

:::esempio{titolo="Énergie dissipée par friction lors d’un aller-retour"}
Un piston fait une course de compression de $0.20\,\mathrm{m}$ et une course d’expansion de $0.20\,\mathrm{m}$, avec une force de frottement constante de $15\,\mathrm{N}$. Le déplacement total est de $0.40\,\mathrm{m}$, donc le frottement dissipe $15\,\mathrm{N}\cdot0.40\,\mathrm{m}=6.0\,\mathrm{J}$. Cette énergie passe aux murs et aux environs sous forme de chaleur et n’est pas retournée par le mouvement inverse. Le gaz revient à son état initial, tandis que les environs ont gagné $6.0\,\mathrm{J}$ d’énergie thermique, donc le processus est irréversible.
:::

## Énoncés du deuxième principe

:::teorema{#secondo-principio titolo="Énoncés de Clausius et de Kelvin-Planck"}
L’énoncé **Clausius** exclut un processus dont le seul résultat est le transfert de chaleur d’un corps plus froid à un corps plus chaud. Un réfrigérateur transfère la chaleur dans cette direction et son compresseur reçoit également des travaux de la part des environs.

L’énoncé **Kelvin–Planck** exclut un dispositif cyclique dont le seul résultat est d’extraire la chaleur d’un seul réservoir et de la convertir entièrement en fonctionnement. Un moteur échangeant de la chaleur avec seulement deux réservoirs doit donc rejeter une partie de la chaleur qu’il absorbe du réservoir chaud au réservoir froid.
:::

::::teorema{#equivalenza-enunciati titolo="Équivalence des deux énoncés"}
Une violation de la proposition de Clausius permettrait une violation de la proposition Kelvin–Planck, et vice versa.

:::dimostrazione
Un moteur ordinaire absorbe $Q_h$ du réservoir à chaud et rejette $Q_c$ dans le réservoir froid. Supposons qu’un appareil puisse retourner exactement $Q_c$ du réservoir froid à celui chaud sans recevoir de travail. Le réservoir froid retrouverait son énergie initiale. Le système combiné extraireait $Q_h-Q_c$ du réservoir à chaud seul et effectuerait un travail égal. Cela contredit Kelvin–Planck.

Supposons qu’un appareil puisse produire $W$ en convertissant une quantité de chaleur $W$ extraite du réservoir chaud en un travail complet. Ce travail conduit un réfrigérateur qui enlève $Q_c$ du réservoir froid et livre $Q_c+W$ à celui chaud. Les travaux sont produits et consommés dans le système combiné. Le réservoir chaud reçoit une quantité nette de $Q_c$, donc le seul résultat est le transfert de chaleur du réservoir froid vers le réservoir chaud. Cela contredit Clausius.
:::
::::

:::attenzione
Dans une seule expansion isotherme réversible d’un gaz parfait, l’énergie interne reste constante. La chaleur absorbée équivaut donc au travail accompli. Le gaz se termine à un volume plus important, de sorte que l’expansion seule ne constitue pas un cycle. D’autres processus sont nécessaires pour rétablir l’état initial.
:::

:::esempio{titolo="Un moteur en contact avec une seule source thermique"}
Un moteur cyclique est revendiqué qui absorbe $500\,\mathrm{J}$ par cycle à partir de l’eau d’un lac à $290\,\mathrm{K}$ et produit $500\,\mathrm{J}$ de travail, sans rejeter la chaleur dans aucun autre réservoir. La première loi est satisfaite, parce que $Q_h-W=(500-500)\,\mathrm{J}=0=\Delta U$. L’efficacité revendiquée est $\eta=\dfrac{500\,\mathrm{J}}{500\,\mathrm{J}}=1$, avec $Q_c=0$. Le seul résultat du cycle serait la conversion complète de la chaleur en travail avec un seul réservoir, de sorte que le moteur viole la déclaration Kelvin–Planck et ne peut pas exister.
:::

## Moteurs thermiques et rendement

:::definizione{#rendimento titolo="Bilan énergétique pour un moteur thermique"}
Un moteur à chaleur cyclique absorbe une quantité de chaleur $Q_h>0$ du réservoir à chaud, rejette une quantité $Q_c>0$ dans le réservoir à froid et effectue le travail net $W>0$. Les sous-titres $h$ et $c$ indiquent respectivement les réservoirs à chaud et à froid. Les deux $Q_h$ et $Q_c$ sont des grandeurs. Avec le signe de chaleur défini par rapport au fluide de travail, la chaleur nette qu’il absorbe est $Q_h-Q_c$.

Comme le fluide de travail revient à son état initial, $\Delta U=0$. Appliquer la première loi à l’ensemble du cycle donne
$$
0=Q_h-Q_c-W,\qquad W=Q_h-Q_c.
$$
L’**efficacité** est la fraction de la chaleur absorbée que le moteur fournit comme travail utile,
$$
\eta=\frac{W}{Q_h}=1-\frac{Q_c}{Q_h}.
$$
Le rapport n’a pas d’unités parce que son numérateur et son dénominateur sont des énergies. La chaleur nette est égale à $W$, donc le dénominateur est la chaleur absorbée $Q_h$.
:::

:::esempio{titolo="Énergie par cycle et puissance"}
Un moteur absorbe $2000\,\mathrm{J}$ par cycle et rejette $1400\,\mathrm{J}$. Le solde donne
$$
\begin{aligned}
W &= (2000-1400)\,\mathrm{J}=600\,\mathrm{J},\\[6pt]
\eta &= \frac{600\,\mathrm{J}}{2000\,\mathrm{J}}=0.30.
\end{aligned}
$$
Son efficacité est donc de $30\%$. À une fréquence de $5\,\mathrm{Hz}$, le moteur répète le cycle cinq fois par seconde. Sa puissance de sortie moyenne est $P=fW=(5\cdot600)\,\mathrm{W}=3000\,\mathrm{W}$. La chaleur est rejetée dans le réservoir froid à $7000\,\mathrm{W}$, de sorte que les deux puissances de sortie s’additionnent à l’entrée $10000\,\mathrm{W}$.

::grafico{assi=0 uguale=1 linee="-2,2 2,2 2,3 -2,3 -2,2;-1,-0.65 1,-0.65 1,0.65 -1,0.65 -1,-0.65;-2,-3 2,-3 2,-2 -2,-2 -2,-3" vettori="0,1.95,0,0.7,Q_h;0,-0.7,0,-1.95,Q_c;1.05,0,2.85,0,W" etichette="-1.37,2.5,Source chaude;-0.61,0.03,Moteur;-1.38,-2.5,Source froide" xmin=-3 xmax=4 ymin=-3.6 ymax=3.6 titolo="Solde par cycle. Le moteur reçoit $Q_h=2000\,\mathrm{J}$ et délivre $Q_c=1400\,\mathrm{J}$ et $W=600\,\mathrm{J}$."}

:::

## Cycle et théorème de Carnot

:::definizione{#ciclo-carnot titolo="Les quatre étapes du cycle"}
Le cycle Carnot fonctionne entre deux réservoirs à températures absolues $T_h>T_c>0$. Lorsque le dispositif fonctionne comme un moteur, le fluide de travail se développe en contact avec le réservoir chaud et absorbe la chaleur à la température $T_h$. Il subit ensuite une expansion adiabatique réversible à $T_c$. À la température $T_c$, le liquide est comprimé et rejette la chaleur dans le réservoir froid. Une compression adiabatique réversible la ramène ensuite à la température initiale et à l’état initial.

Sur un diagramme température-entropie, la température est constante le long des isothermes. Le long des voies adiabatiques réversibles, $\Delta S=0$, l’entropie est donc constante. Si $\Delta S_*>0$ est l’augmentation de l’entropie le long de l’isotherme plus chaud, alors $Q_h=T_h\Delta S_*$. Comme la fermeture du cycle, la diminution de l’entropie le long de l’isotherme froid a la même norme $\Delta S_*$ et $Q_c=T_c\Delta S_*$.

::grafico{linee="2,600 4,600 4,300 2,300 2,600" punti="2,600,pieno;4,600,pieno;4,300,pieno;2,300,pieno" vettori="2.55,600,3.45,600;4,515,4,385;3.45,300,2.55,300;2,385,2,515" etichette="1.78,644,A;4.05,644,B;4.05,262,C;1.78,262,D" xmin=0 xmax=5 ymin=0 ymax=750 nomi="S,T (K)" titolo="Cycle réversible sur un diagramme $T$–$S$. La chaleur absorbée le long de $AB$ est $600\cdot2\,\mathrm{J}$, et la chaleur rejetée le long de $CD$ est $300\cdot2\,\mathrm{J}$. Sur les segments verticaux $S$ est constant."}

:::

:::osservazione
Sur le diagramme $T$–$S$, le cycle est un rectangle avec base $\Delta S_*$ et hauteur $T_h-T_c$. Sa zone $(T_h-T_c)\,\Delta S_*$ est égale à $Q_h-Q_c$, c’est-à-dire le travail $W$ du cycle. Avec les valeurs dans la figure, la zone est $(600-300)\,\mathrm{K}\cdot2\,\mathrm{J/K}=600\,\mathrm{J}$. L’efficacité est $\eta=\dfrac{(T_h-T_c)\,\Delta S_*}{T_h\,\Delta S_*}=1-\dfrac{T_c}{T_h}=0.50$.
:::

:::esempio{titolo="Cycle de Carnot dans le diagramme pression-volume"}
Une mole de gaz parfait monatomique, avec $\gamma=\dfrac{5}{3}$, traverse le cycle entre $T_h=600\,\mathrm{K}$ et $T_c=300\,\mathrm{K}$. Il commence à partir de l’état $A$ avec $V_A=10\,\mathrm{L}$ et s’étend de façon isotherme à $V_B=20\,\mathrm{L}$. Dans les processus adiabatiques réversibles $TV^{\gamma-1}=\mathrm{constante}$, donc
$$
\begin{aligned}
V_C&=V_B\left(\frac{T_h}{T_c}\right)^{\frac{3}{2}}=20\,\mathrm{L}\cdot2^{\frac{3}{2}}\simeq56.6\,\mathrm{L},\\[6pt]
V_D&=V_A\left(\frac{T_h}{T_c}\right)^{\frac{3}{2}}=10\,\mathrm{L}\cdot2^{\frac{3}{2}}\simeq28.3\,\mathrm{L}.
\end{aligned}
$$
La chaleur absorbée est $Q_h=nRT_h\ln2\simeq3456\,\mathrm{J}$ et la chaleur rejetée est $Q_c=nRT_c\ln2\simeq1728\,\mathrm{J}$. Le travail net est $W=Q_h-Q_c=1728\,\mathrm{J}$ et l’efficacité est $\eta=\dfrac{1728}{3456}=0.50$.

::grafico{curve="t,4986/t,10,20;t,249.3*(20/t)^(5/3),20,56.57;t,2493/t,28.28,56.57;t,88.14*(28.28/t)^(5/3),10,28.28" punti="10,498.6,pieno,A;20,249.3,pieno,B;56.57,44.07,pieno,C;28.28,88.14,pieno,D" etichette="14,420,600 K;48,95,300 K" legenda=0 xmin=0 xmax=65 ymin=0 ymax=560 nomi="V,p (kPa)" titolo="Cycle de carnot d’une mole de gaz parfait monatomique, avec $V$ en litres. $AB$ et $CD$ sont des isothermes à $600\,\mathrm{K}$ et $300\,\mathrm{K}$, $BC$ et $DA$ sont des processus adiabatiques réversibles."}

:::

::::teorema{#carnot titolo="Rendement maximal entre deux sources thermiques"}
Tout moteur cyclique échangeant de la chaleur avec seulement deux réservoirs à des températures $T_h>T_c>0$ a un rendement
$$
\eta\leq\eta_C=1-\frac{T_c}{T_h}.
$$
L’égalité est garantie pour les opérations réversibles. Lorsque des irréversibilités sont présentes, l’efficacité est moindre.

:::dimostrazione
Le changement entropy du fluide de travail sur un cycle est nul. Les changements d’entropie des deux réservoirs sont $-\dfrac{Q_h}{T_h}$ et $\dfrac{Q_c}{T_c}$. Le changement total de l’entropie doit être non négatif, donc
$$
\frac{Q_c}{T_c}-\frac{Q_h}{T_h}\geq0
\quad\Longrightarrow\quad
\frac{Q_c}{Q_h}\geq\frac{T_c}{T_h}.
$$
La substitution en $\eta=1-\dfrac{Q_c}{Q_h}$ donne la limite. Si le processus est réversible, le changement total d’entropie est nul et la limite est atteinte.
:::
::::

:::esempio{titolo="Rendement mesuré et limite théorique"}
Entre $600\,\mathrm{K}$ et $300\,\mathrm{K}$ la limite est $\eta_C=1-\dfrac{300}{600}=0.50$. Pour le même $Q_h=1000\,\mathrm{J}$, un moteur réversible donnerait $500\,\mathrm{J}$ de travail et rejetterait $500\,\mathrm{J}$ de chaleur.

Un moteur qui délivre $400\,\mathrm{J}$ de travail par cycle rejette $600\,\mathrm{J}$ et a une efficacité de $0.40$. Les données satisfont au bilan énergétique et à la deuxième loi. Une sortie de travail de $600\,\mathrm{J}$ rapportée satisfait à la seule balance énergétique, mais elle correspond à $\eta=0.60$ et viole la limite de Carnot.

::grafico{f="100*(1-300/x)" xmin=300 xmax=900 ymin=0 ymax=80 punti="600,50,pieno" nomi="Tₕ,η_C (%)" titolo="La limite de carnot est la suivante : $T_h$ varie avec $T_c=300\,\mathrm{K}$, en pourcentage. Le point marqué représente la limite à $T_h=600\,\mathrm{K}$, c’est-à-dire $50\%$."}

:::

:::esempio{titolo="Comparer le rendement d’un moteur réel au rendement maximal"}
Une centrala fonctionne entre $T_h=800\,\mathrm{K}$ et $T_c=300\,\mathrm{K}$ avec un rendement réel $\eta=0.35$. La limite est $\eta_C=1-\dfrac{300}{800}=0.625$. Pour $Q_h=1000\,\mathrm{J}$ absorbé, l’usine produit $350\,\mathrm{J}$ et rejette $650\,\mathrm{J}$, alors qu’un moteur réversible produirait $625\,\mathrm{J}$ et rejetterait $375\,\mathrm{J}$. Les réservoirs augmentent leur entropie par
$$
\Delta S_{\mathrm{tot}}=\left(\frac{650}{300}-\frac{1000}{800}\right)\mathrm{J/K}\simeq0.917\,\mathrm{J/K}.
$$
Le produit $T_c\,\Delta S_{\mathrm{tot}}=275\,\mathrm{J}$ est égal à $625\,\mathrm{J}-350\,\mathrm{J}$, c’est-à-dire que le travail que produit l’usine ne se compare pas au cas réversible.
:::

:::osservazione
La limite $\eta_C=1-\dfrac{T_c}{T_h}$ est égale à un seul si $T_c=0$ ou si $T_h$ est infini. Avec $T_c=300\,\mathrm{K}$, obtenir $\eta_C=0.90$ nécessite $T_h=\dfrac{T_c}{1-\eta_C}=\dfrac{300\,\mathrm{K}}{0.10}=3000\,\mathrm{K}$. La limite augmente plus lentement avec l’augmentation de $T_h$ : de $400$ à $500\,\mathrm{K}$ elle va de $0.25$ à $0.40$, alors que de $800$ à $900\,\mathrm{K}$ elle va de $0.625$ à $0.667$.
:::

:::attenzione
Le rapport de Carnot utilise des températures absolues. Pour les réservoirs à $27\,{}^\circ\mathrm{C}$ et $327\,{}^\circ\mathrm{C}$, les températures sont d’environ $300$ et $600\,\mathrm{K}$, donc $\eta_C\simeq0.50$. En prenant le rapport des valeurs de Celsius, on donnerait une autre limite parce que zéro sur l’échelle de Celsius est déplacé de zéro absolu.
:::

## Réfrigérateurs et pompes à chaleur

:::definizione{#frigorifero titolo="Coefficients de performance"}
Un réfrigérateur extrait $Q_c>0$ du réservoir froid et reçoit le travail $W_{\mathrm{in}}>0$. En vertu de la convention de signature de la première loi, le travail effectué par le fluide est $-W_{\mathrm{in}}$. Puisque son énergie interne revient à sa valeur initiale,
$$
Q_h=Q_c+W_{\mathrm{in}}.
$$

Pour un réfrigérateur, l’effet désiré est d’enlever $Q_c$, donc $\mathrm{COP}_f=\dfrac{Q_c}{W_{\mathrm{in}}}$. Pour une pompe à chaleur, l’effet souhaité est de fournir $Q_h$, donc $\mathrm{COP}_p=\dfrac{Q_h}{W_{\mathrm{in}}}=\mathrm{COP}_f+1$. Les coefficients peuvent dépasser un, car le travail permet de transférer l’énergie du réservoir à froid. Si $Q_c=600\,\mathrm{J}$ et $W_{\mathrm{in}}=200\,\mathrm{J}$, alors $Q_h=800\,\mathrm{J}$ et les deux coefficients sont $3$ et $4$.
:::

:::teorema{#cop-carnot titolo="Performances réversibles"}
Si le cycle est réversible, les changements d’entropie des deux réservoirs ont une norme égale, donc $\dfrac{Q_h}{T_h}=\dfrac{Q_c}{T_c}$. Substituer $Q_h=Q_c\dfrac{T_h}{T_c}$ en $W_{\mathrm{in}}=Q_h-Q_c$ donne
$$
W_{\mathrm{in}}=Q_c\frac{T_h-T_c}{T_c}.
$$
Les coefficients maximaux entre deux réservoirs à température constante sont alors :
$$
\mathrm{COP}_{f,C}=\frac{T_c}{T_h-T_c},\qquad
\mathrm{COP}_{p,C}=\frac{T_h}{T_h-T_c}.
$$
Entre $270$ et $300\,\mathrm{K}$, le réfrigérateur réversible est $\mathrm{COP}_{f,C}=9$. Le retrait de $360\,\mathrm{J}$ du compartiment réfrigéré prend donc au moins $40\,\mathrm{J}$ de travail. Pour la même chaleur enlevée, un cycle irréversible nécessite plus de travail.

::grafico{assi=0 uguale=1 linee="-2,2 2,2 2,3 -2,3 -2,2;-1.45,-0.65 1.45,-0.65 1.45,0.65 -1.45,0.65 -1.45,-0.65;-2,-3 2,-3 2,-2 -2,-2 -2,-3" vettori="0,0.7,0,1.95,Q_h;0,-1.95,0,-0.7,Q_c;3.15,0,1.5,0,W_in" etichette="-1.37,2.5,Source chaude;-1.06,0.03,Réfrigérateur;-1.38,-2.5,Source froide" xmin=-3 xmax=4 ymin=-3.6 ymax=3.6 titolo="Flux d’énergie en marche arrière. Le compartiment donne $Q_c$ au réfrigérateur, qui reçoit également les travaux et rejette $Q_h$ dans les environs."}

:::

:::esempio{titolo="Pompe à chaleur pour une maison"}
L’air extérieur est à $273\,\mathrm{K}$ et la maison à $293\,\mathrm{K}$. Le coefficient maximal est $\mathrm{COP}_{p,C}=\dfrac{293}{293-273}=14.65$. Pour livrer $Q_h=3.6\,\mathrm{MJ}$ à la maison, égale à $1\,\mathrm{kWh}$, le travail minimum est
$$
W_{\mathrm{in}}=\frac{Q_h}{\mathrm{COP}_{p,C}}=\frac{3.6\,\mathrm{MJ}}{14.65}\simeq0.246\,\mathrm{MJ},
$$
c’est-à-dire, à peu près $0.068\,\mathrm{kWh}$. Le reste, $3.35\,\mathrm{MJ}$, est extrait de l’air extérieur.
:::

:::attenzione
Les températures absolues sont également utilisées dans les coefficients de performance. Pour un compartiment à $0\,{}^\circ\mathrm{C}$ dans les environs à $27\,{}^\circ\mathrm{C}$, $T_c=273\,\mathrm{K}$ et $T_h=300\,\mathrm{K}$, donc $\mathrm{COP}_{f,C}=\dfrac{273}{27}\simeq10.1$. Avec les valeurs de Celsius on obtiendrait $\dfrac{0}{27}=0$, un réfrigérateur incapable d’enlever la chaleur.
:::

## Entropie du système

:::definizione{#entropia titolo="Variation d’entropie"}
**Entropie** $S$ est une fonction d’état. La différence entre l’entropie finale et initiale peut donc être calculée sur n’importe quel chemin réversible reliant les mêmes états, même lorsque le processus réel est irréversible.

Pour un transfert réversible de chaleur à température constante $T$, avec chaleur $Q_{\mathrm{rev}}$ positive lorsqu’elle est absorbée, le changement d’entropie est
$$
\Delta S=\frac{Q_{\mathrm{rev}}}{T}.
$$
L’unité est la joule par kelvin, $\mathrm{J/K}$. Un réservoir idéal à $400\,\mathrm{K}$ reste à température constante quand il abandonne $800\,\mathrm{J}$. La chaleur est négative pour le réservoir, et son changement d’entropie est $-\dfrac{800\,\mathrm{J}}{400\,\mathrm{K}}=-2\,\mathrm{J/K}$.

Lorsque la température varie, les rapports des petits transferts réversibles de chaleur à leurs températures correspondantes sont additionnés. En notation intégrale, $\Delta S=\int_i^f\dfrac{\delta Q_{\mathrm{rev}}}{T}$. La chaleur résultant d’un processus irréversible et d’une température arbitraire unique ne donne pas cette somme.
:::

:::teorema{#formule-entropia titolo="Chauffage, changements d’état et gaz parfaits"}
Pour un corps à capacité thermique constante $C$ et sans changement de phase, la chaleur nécessaire pour une petite augmentation de température est $C\,\mathrm{d}T$. Ajout des contributions $\dfrac{C\,\mathrm{d}T}{T}$ donne
$$
\Delta S=C\ln\frac{T_f}{T_i}.
$$
Avec $C=100\,\mathrm{J/K}$ et les températures de $300$ à $600\,\mathrm{K}$, le résultat est $\Delta S=100\ln 2\,\mathrm{J/K}\simeq69.3\,\mathrm{J/K}$. La révision des états rend le rapport $\dfrac12$ et diminue l’entropie de la même quantité.

Dans la fusion réversible à la température d’équilibre $T_{\mathrm{fus}}$, la température est constante et la chaleur absorbée est $m\ell_f$. Ainsi, $\Delta S=\dfrac{m\ell_f}{T_{\mathrm{fus}}}$. A la même température et pour la même masse, le gel donne le changement opposé.

Pour un gaz parfait avec une quantité $n$ et une capacité molaire constante $C_V$, un chemin réversible avec deux étapes peut être utilisé. La première étape change la température à volume fixe et contribue à $nC_V\ln\dfrac{T_f}{T_i}$. La deuxième étape change le volume à température constante $T_f$. Au cours de cette étape $\delta Q_{\mathrm{rev}}=p\,\mathrm{d}V$ et $p=\dfrac{nRT_f}{V}$, la contribution est donc $nR\ln\dfrac{V_f}{V_i}$. La somme est
$$
\Delta S=nC_V\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}.
$$

::grafico{f="100*log(x/300)" punti="300,0,pieno;600,69.3,pieno" xmin=200 xmax=700 ymin=-30 ymax=90 nomi="T,ΔS (J/K)" titolo="Changement entropieux d’un corps avec $C=100\,\mathrm{J/K}$ par rapport à l’état à $300\,\mathrm{K}$, avec $T$ dans kelvin. Le point à $600\,\mathrm{K}$ correspond à $100\ln2\,\mathrm{J/K}$."}

:::

:::esempio{titolo="Fusion de la glace"}
La chaleur latente de la fusion de la glace est $\ell_f=3.34\cdot10^{5}\,\mathrm{J/kg}$. La fusion de $0.50\,\mathrm{kg}$ de glace à $273\,\mathrm{K}$ nécessite $Q=m\ell_f=1.67\cdot10^{5}\,\mathrm{J}$. La température reste constante pendant la fusion, donc
$$
\Delta S=\frac{1.67\cdot10^{5}\,\mathrm{J}}{273\,\mathrm{K}}\simeq612\,\mathrm{J/K}.
$$
:::

:::esempio{titolo="Détente libre et chemin réversible"}
Une mole de gaz parfait se développe dans un vide dans un contenant isolé. Le gaz n’échange pas de chaleur et ne travaille pas sur les environs, donc $\Delta U=0$. L’énergie interne d’un gaz parfait dépend uniquement de la température, et $T_f=T_i$. Si le volume double, la formule pour le changement entre les deux états donne
$$
\Delta S=R\ln2\simeq5.76\,\mathrm{J/K}.
$$
Le transfert de chaleur réel est nul alors que l’entropie augmente. La chaleur dans la définition de $\Delta S$ est la chaleur échangée le long de l’isotherme réversible hypothétique entre les mêmes états.

::grafico{f="2493/x" punti="10,249.3,pieno,A;20,124.65,pieno,B" xmin=0 xmax=30 ymin=0 ymax=320 nomi="V,p (kPa)" titolo="État initial $A$ et état final $B$ (volume en litres) d’une mole à $300\,\mathrm{K}$ avec volume de $10\,\mathrm{L}$ à $20\,\mathrm{L}$. Ils sont couchés sur la même isotherme. Pendant l’expansion libre, le gaz ne passe pas par les états d’équilibre, et la courbe ne représente pas le processus réel."}

:::

:::richiamo{titolo="Zone sous le graphique de la réciproque"}
Pour $0<a<b$, la zone entre le graphique de $y=\dfrac{1}{x}$, l’axe $x$, et les droites $x=a$ et $x=b$ est égale à $\ln\dfrac{b}{a}$. Le résultat est obtenu avec des intégrales et est couvert dans le sujet correspondant de 5ème année de mathématiques.
:::

::::teorema{#lavoro-isoterma titolo="Travail, chaleur et entropie dans une expansion isotherme"}
Une quantité $n$ de gaz parfait se développe de façon réversible à température constante $T$, du volume $V_i$ au volume $V_f>V_i$. Les travaux effectués par le gaz et la chaleur absorbée sont
$$
W=Q=nRT\ln\frac{V_f}{V_i},
$$
et l’entropie des changements de gaz par $\Delta S=nR\ln\dfrac{V_f}{V_i}$.

:::dimostrazione
Le travail effectué par le gaz dans un processus réversible est la zone sous le graphique de $p$ en fonction de $V$. Par l’équation de l’état, à température constante, $p=\dfrac{nRT}{V}$. Le graphique est donc celui de $\dfrac{1}{V}$ multiplié par la constante $nRT$, et un facteur constant multiplie la zone. Par le résultat rappelé, $W=nRT\ln\dfrac{V_f}{V_i}$.

L’énergie interne d’un gaz parfait dépend uniquement de la température, donc $\Delta U=0$. La première loi $\Delta U=Q-W$ donne alors $Q=W$. L’isotherme est un chemin réversible à température constante, donc $\Delta S=\dfrac{Q}{T}=nR\ln\dfrac{V_f}{V_i}$.
:::
::::

:::esempio{titolo="Doubler le volume à 300 K"}
Deux moles de gaz parfait à $300\,\mathrm{K}$ doublent leur volume de $10\,\mathrm{L}$ à $20\,\mathrm{L}$. Avec $R=8.31\,\mathrm{J/(mol\cdot K)}$,
$$
\begin{aligned}
W=Q&=2\cdot8.31\cdot300\cdot\ln2\,\mathrm{J}\simeq3456\,\mathrm{J},\\[6pt]
\Delta S&=\frac{3456\,\mathrm{J}}{300\,\mathrm{K}}\simeq11.5\,\mathrm{J/K}.
\end{aligned}
$$
Le travail est la zone sous l’isotherme dans la figure. De la même formule, $\Delta S=2R\ln2\simeq11.5\,\mathrm{J/K}$.

::grafico{f="4986/x" area="4986/x;0;10;20" punti="10,498.6,pieno,A;20,249.3,pieno,B" xmin=5 xmax=25 ymin=0 ymax=600 nomi="V,p (kPa)" titolo="Isotherme de deux taupes à $300\,\mathrm{K}$, avec $V$ en litres. La zone ombragée entre $10\,\mathrm{L}$ et $20\,\mathrm{L}$ est $3456\,\mathrm{J}$."}

:::

## Entropie totale et processus spontanés

:::teorema{#entropia-totale titolo="Bilan d’entropie d’un ensemble isolé"}
Pour un ensemble isolé qui comprend le système et tout environnement interagissant avec lui, la deuxième loi prend la forme
$$
\Delta S_{\mathrm{tot}}=\Delta S_{\mathrm{syst}}+\Delta S_{\mathrm{amb}}\geq0.
$$
Un processus réversible donne l’égalité, et un processus irréversible donne un changement positif. L’entropie d’une partie peut diminuer si la somme des changements satisfait le solde.
:::

:::esempio{titolo="Transfert entre deux sources thermiques isolées de l’extérieur"}
Deux réservoirs à $600$ et $300\,\mathrm{K}$ échangent $600\,\mathrm{J}$. Pour évaluer le transfert du réservoir chaud vers le réservoir froid, attribuer un signe négatif à la chaleur échangée par le premier et un signe positif à la chaleur échangée par le second. Puisque les températures restent constantes,
$$
\begin{aligned}
\Delta S_h &= -\frac{600}{600}\,\mathrm{J/K}=-1\,\mathrm{J/K},\\[6pt]
\Delta S_c &= \frac{600}{300}\,\mathrm{J/K}=2\,\mathrm{J/K},\\[6pt]
\Delta S_{\mathrm{tot}} &= 1\,\mathrm{J/K}.
\end{aligned}
$$
Le réservoir froid reçoit la même énergie que celle que la chaleur perd. Son accroissement entropieux a une plus grande norme parce que la température dans le dénominateur est plus faible. Le renversement du flux donnerait $\Delta S_{\mathrm{tot}}=-1\,\mathrm{J/K}$, ce qui est incompatible avec le transfert direct isolément.

::grafico{assi=0 uguale=1 linee="-3,-0.65 -1,-0.65 -1,0.65 -3,0.65 -3,-0.65;1,-0.65 3,-0.65 3,0.65 1,0.65 1,-0.65" vettori="-0.95,0,0.95,0,600 J" etichette="-2.73,0,600 K;1.3,0,300 K" xmin=-3.5 xmax=3.5 ymin=-1.35 ymax=1.45 titolo="Transfert direct de $600\,\mathrm{J}$. L’entropie du réservoir chaud change par $-1\,\mathrm{J/K}$ et celle du réservoir froid par $+2\,\mathrm{J/K}$."}

:::

::::teorema{#passaggio-diretto titolo="Signe de la variation d’entropie lors d’un transfert thermique direct"}
Un réservoir à température $T_h$ laisse directement la chaleur $Q>0$ à un réservoir à température $T_c<T_h$ (en kelvin). Le changement total de l’entropie est
$$
\Delta S_{\mathrm{tot}}=Q\,\frac{T_h-T_c}{T_hT_c}>0.
$$
Pour $T_h=600\,\mathrm{K}$, $T_c=300\,\mathrm{K}$ et $Q=600\,\mathrm{J}$, on obtient $600\cdot\dfrac{300}{180000}\,\mathrm{J/K}=1\,\mathrm{J/K}$.

:::dimostrazione
Le réservoir chaud perd la chaleur $Q$ à température constante, donc $\Delta S_h=-\dfrac{Q}{T_h}$. Le réservoir froid le reçoit à température constante, donc $\Delta S_c=\dfrac{Q}{T_c}$. La somme est $\Delta S_{\mathrm{tot}}=Q\left(\dfrac{1}{T_c}-\dfrac{1}{T_h}\right)=Q\,\dfrac{T_h-T_c}{T_hT_c}$. Comme $Q>0$, $T_h>T_c>0$, et donc $T_h-T_c>0$, la valeur est positive. Le transfert dans la direction opposée change le signe de $Q$ et donnerait $\Delta S_{\mathrm{tot}}<0$, de sorte qu’il ne peut pas se produire comme seul effet.
:::
::::

:::attenzione
Un processus adiabatique a $Q=0$ mais pas toujours $\Delta S=0$. L’entropie d’un système dans un processus adiabatique reste constante seulement si le processus est réversible. Dans l’expansion libre d’une mole qui double son volume, $Q=0$ et $\Delta S=R\ln2\simeq5.76\,\mathrm{J/K}>0$.
:::

:::richiamo{titolo="Entropie avec une capacité thermique constante"}
Un corps avec une capacité thermique constante $C$, allant de la température $T_i$ à la température $T_f$ sans changement de phase, a $\Delta S=C\ln\dfrac{T_f}{T_i}$.
:::

::::teorema{#miscelazione titolo="Mélange de deux masses égales"}
Deux corps ayant la même masse $m$ et la même capacité thermique spécifique $c$, à des températures $T_1\neq T_2$ (en kelvin), sont mis en contact dans un contenant isolé et atteignent l’équilibre sans changement de phase. La température finale est $T_f=\dfrac{T_1+T_2}{2}$ et le changement total d’entropie est
$$
\Delta S_{\mathrm{tot}}=mc\ln\frac{(T_1+T_2)^2}{4T_1T_2}>0.
$$

:::dimostrazione
Le réservoir est isolé, de sorte que la somme des chaleurs échangées est zéro : $mc(T_f-T_1)+mc(T_f-T_2)=0$. Il s’ensuit que $T_f=\dfrac{T_1+T_2}{2}$. Selon le résultat rappelé, les changements d’entropie des deux corps sont $mc\ln\dfrac{T_f}{T_1}$ et $mc\ln\dfrac{T_f}{T_2}$, et leur somme est $mc\ln\dfrac{T_f^2}{T_1T_2}$. Substituer $T_f$ donne $T_f^2=\dfrac{(T_1+T_2)^2}{4}$.

Maintenant $(T_1+T_2)^2-4T_1T_2=(T_1-T_2)^2>0$ parce que $T_1\neq T_2$. Ainsi, $T_f^2>T_1T_2$ et l’argument du logarithme est plus grand qu’un. Le logarithme est donc positif et $\Delta S_{\mathrm{tot}}>0$.
:::
::::

:::esempio{titolo="Eau chaude et eau froide"}
$1.0\,\mathrm{kg}$ d’eau à $300\,\mathrm{K}$ et $1.0\,\mathrm{kg}$ d’eau à $360\,\mathrm{K}$ sont mélangés, avec $c=4.19\cdot10^{3}\,\mathrm{J/(kg\cdot K)}$. La température finale est $T_f=330\,\mathrm{K}$. Les changements entropiques sont
$$
\begin{aligned}
\Delta S_1&=4190\ln\frac{330}{300}\,\mathrm{J/K}\simeq399.3\,\mathrm{J/K},\\[6pt]
\Delta S_2&=4190\ln\frac{330}{360}\,\mathrm{J/K}\simeq-364.6\,\mathrm{J/K},\\[6pt]
\Delta S_{\mathrm{tot}}&\simeq34.8\,\mathrm{J/K}.
\end{aligned}
$$
L’eau froide gagne plus d’entropie que l’eau chaude perd, parce que la chaleur échangée, $4190\cdot30\,\mathrm{J}\simeq1.26\cdot10^{5}\,\mathrm{J}$, est divisée par des températures qui sont plus faibles en moyenne.
:::

:::osservazione
Dans un cycle moteur, le fluide de travail revient à son état initial, de sorte que son changement d’entropie est nul. Pour le moteur réel qui livre $400\,\mathrm{J}$, avec $Q_h=1000\,\mathrm{J}$ à $600\,\mathrm{K}$ et $Q_c=600\,\mathrm{J}$ à $300\,\mathrm{K}$, l’augmentation de l’entropie des réservoirs est
$$
\Delta S_{\mathrm{tot}}=\left(-\frac{1000}{600}+\frac{600}{300}\right)\,\mathrm{J/K}
=\frac13\,\mathrm{J/K}.
$$
L’équilibre montre que le cycle est irréversible. Le même calcul pour le moteur réversible, qui rejette $500\,\mathrm{J}$ dans le réservoir à froid, donne zéro.
:::

## Interprétation microscopique

:::osservazione{#interpretazione titolo="Macroétats et microétats"}
Un **macro-état** décrit le système avec des quantités en vrac telles que la pression, le volume et la température. Un **micro-état** spécifie une configuration microscopique compatible avec le macroétat. Si les micro-états compatibles sont également probables, la formule de Boltzmann est $S=k_B\ln\Omega$, où $\Omega$ est leur nombre et $k_B$ est la constante Boltzmann.

Pour un gaz parfait occupant deux fois le volume à la même température, le volume disponible à la position de chaque particule double. Pour les particules $N$, le nombre de configurations de position augmente d’un facteur de $2^N$. La modification statistique est alors $k_B\ln(2^N)=Nk_B\ln2=nR\ln2$, ce qui est en accord avec le calcul de la voie réversible.

Après l’expansion, la probabilité de trouver chaque particule dans la moitié originale est $2^{-N}$ dans le modèle indépendant de particules. Pour un échantillon macroscopique, cette valeur est négligeable. Le calcul quantifie les raisons pour lesquelles l’expansion spontanée peut être observée, alors qu’un retour spontané à la configuration originale est extrêmement improbable.
:::

:::esempio{titolo="Probabilité de la configuration initiale"}
Avec les particules indépendantes de $N=10$, la probabilité des trouver toutes dans la moitié originale du contenant est de $2^{-10}=\dfrac{1}{1024}\simeq9.8\cdot10^{-4}$. Avec $N=100$, il devient $2^{-100}\simeq7.9\cdot10^{-31}$. Chaque particule supplémentaire réduit de moitié la probabilité, donc pour une mole, avec $N\simeq6.02\cdot10^{23}$, l’exposant de $2$ est $-6.02\cdot10^{23}$.
:::
