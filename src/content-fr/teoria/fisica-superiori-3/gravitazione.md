---
titolo: "Gravitation et orbites"
sommario: "Calculer le champ gravitationnel, les énergies, les vitesses et les périodes orbitales. Appliquer les lois de Kepler et déterminer la vitesse de libération."
---

## Loi de la gravitation universelle

:::teorema{#legge-gravitazione titolo="Attraction entre masses"}
On parle de **masse ponctuelle** lorsque les dimensions du corps sont négligeables devant les distances qui le séparent des autres corps. Deux masses ponctuelles $m_1$ et $m_2$ séparées par une distance $r$ s’attirent en exerçant l’une sur l’autre deux forces de même **norme**, c’est-à-dire de même intensité.
$$
F=G\frac{m_1m_2}{r^2},\qquad G=6.67\cdot10^{-11}\,\mathrm{N\cdot m^2/kg^2}.
$$
$G$ est la **constante universelle de gravitation**. Elle a la même valeur pour tous les couples de corps. Son unité, le newton mètre carré par kilogramme carré, permet d’exprimer la force $F$ en newtons ($\mathrm N$). Par exemple, deux masses de $1000\,\mathrm{kg}$ distantes de $1\,\mathrm m$ s’attirent avec une force $F=6.67\cdot10^{-11}\cdot10^6\,\mathrm N=6.67\cdot10^{-5}\,\mathrm N$.

Chaque force pointe vers l’autre masse. Les deux forces forment une paire action-réaction (troisième loi de Newton) et agissent sur différents corps.

Un corps a une **distribution de masse sphérique symétrique** quand sa masse est disposée de la même manière dans toutes les directions autour du centre, comme une sphère faite de couches concentriques. En dehors d’un corps de ce type, son champ (la force exercée sur chaque kilogramme de masse attirée, définie dans la section « Champ et poids ») est égal au champ d’un point de même masse au centre. En particulier, pour deux corps sphériques de ce type qui sont disjoints (c’est-à-dire qu’ils ne se chevauchent pas), la distance dans la formule est la distance entre les centres. Dans une sphère solide seulement la masse enfermée à l’intérieur de la distance du point par rapport au compte central ; pour une sphère uniforme, le champ est zéro au centre et grandit jusqu’à la surface.

Au-dessus de la surface d’une planète de rayon $R$, l’altitude $h$ donne la distance $r=R+h$ du centre. Pour la gravité *au niveau du sol*, $r=R$. Si l’altitude zéro était mise dans le dénominateur au lieu de $R$, le dénominateur serait zéro et la formule ne donnerait aucune valeur.

La force est directement proportionnelle au produit $m_1m_2$. Le doublement d’une masse à une séparation fixe double donc la force sur les deux corps. Leurs accélérations dépendent cependant aussi de leurs masses respectives, car par la deuxième loi de Newton $a=\dfrac Fm$. À des masses fixes, tripler la séparation multiplie $r^2$ par $9$ et réduit la norme à un neuvième. Lorsque plusieurs quantités changent, on calcule le rapport de la nouvelle force à la force initiale, dans laquelle $G$ annule.
:::

:::esempio{titolo="Direction et sens des deux forces gravitationnelles"}
Pour deux masses sur une droite, $m_1$ se trouve à gauche et $m_2$ à droite. La force sur $m_1$ pointe à droite et la force sur $m_2$ pointe à gauche, avec la même norme $F$. Si $m_2=3m_1$, les accélérations sont $a_1=\dfrac F{m_1}$ et $a_2=\dfrac F{3m_1}$, de sorte que la deuxième caisse a un tiers de l’amplitude d’accélération de la première caisse. **Quantité de mouvement** est le produit $mv$ de masse et de vitesse, et sur un intervalle $\Delta t$ (la lettre grecque delta, $\Delta$, indique un changement) il change par $F\Delta t$. Les deux forces sont de même norme et de sens opposés. Les deux variations de quantité de mouvement ont donc elles aussi la même norme et des sens opposés.

::grafico{assi=0 vettori="0,0,1,0,F_1;4,0,3,0,F_2" punti="0,0,pieno,m_1;4,0,pieno,m_2" xmin=-1 xmax=5 ymin=-1 ymax=1 titolo="Les deux forces agissent sur des corps différents"}
:::

:::esempio{titolo="Vérification du modèle avec des mesures relatives"}
Un appareil mesure la force entre deux masses qui sont petites par rapport à la séparation de leurs centres, en trois positions. Aux distances $r_1$, $2r_1$ et $3r_1$, la loi prédit $F_1$, $\dfrac{F_1}{4}$ et $\dfrac{F_1}{9}$. Le produit $Fr^2$ est donc toujours $F_1r_1^2$ :
$$
F_1r_1^2,\qquad \frac{F_1}{4}\,(2r_1)^2=F_1r_1^2,\qquad \frac{F_1}{9}\,(3r_1)^2=F_1r_1^2.
$$
Pour cette raison, la comparaison des trois produits teste la loi même si le capteur n’est pas calibré avec précision en newtons, à condition que l’étalonnage soit le même pour les trois lectures. Dans une mesure réelle, les différences entre les produits sont comparées à l’incertitude, c’est-à-dire à l’erreur possible, en distance et en force. Dans le produit, la distance apparaît au carré, donc une erreur relative de $1\%$ dans $r$ donne environ $2\%$ dans $r^2$, parce que $1.01^2\simeq1.02$.

::grafico{f="100/x^2" punti="1,100,pieno;2,25,pieno;3,11.111111,pieno" xmin=.9 xmax=3.45 ymin=0 ymax=115 nomi="r/r_1,100 F/F_1" titolo="Doubler et tripler la distance réduit la force à 25 % et environ 11 % de sa valeur initiale"}
:::

## Champ et poids

:::definizione{#campo-gravitazionale titolo="Force par unité de masse d’épreuve"}
Une **masse d’essai** est une petite masse placée en un point pour mesurer l’attraction des autres masses (le **sources**) sans les déplacer. La valeur **champ gravitationnel** en un point est la force sur la masse d’essai divisée par la masse d’essai, c’est-à-dire la force par kilogramme. En dehors d’un corps sphérique symétrique de masse $M$, diviser $F=G\dfrac{Mm}{r^2}$ par $m$ donne la norme
$$
g(r)=\frac{GM}{r^2},
$$
et le vecteur pointe vers le centre. L’unité $\mathrm{N/kg}$ est équivalente à $\mathrm{m/s^2}$, car $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$. Un corps de masse $m$ a un **poids** de norme $mg(r)$. Le champ dépend de la source et du point et ne dépend pas de la masse du corps qui le mesure, alors que le poids est proportionnel à cette masse.

À la distance $2R$ du centre, $r^2$ est quatre fois $R^2$, donc le champ est un quart de sa valeur de surface. À *altitude* $2R$ au-dessus de la surface, la distance du centre est de $R+2R=3R$, donc le champ tombe à un neuvième. Lorsque plusieurs sources agissent à un moment donné, leurs champs ajoutent comme vecteurs :
- si deux champs ont la même direction et le même sens, la norme totale est la somme des grandeurs ;
- s’ils pointent dans des directions opposées, la grandeur totale est la différence de norme ;
- s’ils sont perpendiculaires, les deux champs sont les jambes d’un triangle droit et la norme totale suit du théorème de Pythagore : avec les normes $3$ et $4\,\mathrm{m/s^2}$ on obtient $\sqrt{3^2+4^2}=5\,\mathrm{m/s^2}$.

Le long d’un axe entre deux masses, les composantes des deux champs pointent dans des directions opposées et peuvent annuler même si ni l’un ni l’autre n’est zéro. En dehors du segment joignant les masses, les deux composants pointent de la même manière.
:::

:::esempio{titolo="Champ à une altitude égale au rayon de l’astre"}
Pour une planète avec le champ de surface $g_0=12\,\mathrm{m/s^2}$, à l’altitude $R$, la distance du centre est $2R$ et le champ est
$$
g=\frac{g_0}{4}=3\,\mathrm{m/s^2}.
$$
Un objet $2\,\mathrm{kg}$ pèse $2\cdot12=24\,\mathrm N$ à la surface et $2\cdot3=6\,\mathrm N$ à cette altitude. Sa masse reste la même, donc le rapport de poids est égal au rapport de champs.

::grafico{f="12/x^2" punti="1,12,pieno,A;2,3,pieno,B" xmin=1 xmax=4 ymin=0 ymax=16 nomi="r/R,g (m/s²)" titolo="A est la surface et B est deux fois plus loin du centre"}
:::

:::esempio{titolo="Lorsque les champs de deux sources se compensent"}
Deux sources ponctuelles de masses $4M$ et $M$ sont séparées par $6\,\mathrm{km}$. Sur la droite qui les relie, $x$ indique la distance en kilomètres de la plus grande source ; la distance de la plus petite est alors $6-x$. Entre les sources, les deux champs pointent dans des directions opposées, de sorte que le champ total est zéro où les normes sont égales. On écrit l’égalité des grandeurs, on annule $GM$ et on prend la racine carrée des deux côtés :
$$
\frac{4}{x^2}=\frac{1}{(6-x)^2},
\qquad
\frac{2}{x}=\frac{1}{6-x}.
$$
Comme les deux distances sont positives, la racine positive a été prise. Le multipliage croisé donne $2(6-x)=x$, c’est-à-dire $12=3x$, et le résultat est $x=4\,\mathrm{km}$. Le point est plus proche de la plus petite masse, car la plus petite distance compense la plus petite masse. Une masse d’essai placée là-bas connaît un champ total zéro à cet instant, même si chacune des deux sources exerce une force sur elle.

::grafico{assi=0 linee="0,0 6,0" punti="0,0,pieno,A;6,0,pieno,B;4,0,pieno,P" vettori="4,.52,2.5,.52,g_A;4,.52,5.5,.52,g_B" etichette="-.09,-.33,4M;5.88,-.33,M" xmin=-.65 xmax=6.65 ymin=-.72 ymax=1.15 titolo="À P, à 4 km de A et 2 km de B, les deux champs ont une norme égale"}
:::

## Énergie potentielle gravitationnelle

:::teorema{#energia-gravitazionale titolo="Choisir l’infini comme origine des énergies potentielles"}
Pour l’énergie potentielle de gravitation, le zéro est choisi comme la situation dans laquelle les deux corps sont *infiniment éloignés*, c’est-à-dire si lointains que l’attraction est négligeable. Pour une masse $m$ à l’extérieur d’une source sphérique de masse $M$, à la distance $r$ du centre, l’énergie potentielle est
$$
U(r)=-\frac{GMm}{r}.
$$
La valeur est négative, car lorsque le corps est rapproché de la gravité de l’infini, il fonctionne de façon positive et l’énergie potentielle tombe sous zéro. Le rapprochement du corps rend donc $U$ plus négatif ; le déplacer soulève $U$ vers zéro.

Si le corps se déplace de la distance $r_i$ (initiale) à la distance $r_f$ (finale), le changement est $\Delta U=U(r_f)-U(r_i)$ et la gravité fonctionne
$$
W_g=-\Delta U=GMm\left(\frac1{r_f}-\frac1{r_i}\right).
$$
Si la distance augmente, $\dfrac1{r_f}$ est plus petit que $\dfrac1{r_i}$ et le travail est négatif. Le travail dépend uniquement des distances initiales et finales, et non du chemin ; sur un chemin fermé, qui revient au point de départ, le travail de gravité est donc nul. Si plusieurs sources agissent sur le même corps, les énergies potentielles, qui sont des nombres et non des vecteurs, ajoutent avec leurs signes : deux contributions de $-18\,\mathrm{MJ}$ et $-7\,\mathrm{MJ}$ donnent $-25\,\mathrm{MJ}$ (un mégajoule, $\mathrm{MJ}$, égale $10^6\,\mathrm J$).

Pour décider si le corps peut s’éloigner sans limite, l’énergie cinétique $K=\dfrac12mv^2$ est ajoutée à l’énergie potentielle. La vitesse doit être mesurée par rapport à la **Source dominante**, c’est-à-dire la masse beaucoup plus grande que les autres. Ce référentiel est approximativement **inertiel** (un référentiel dans lequel la première loi de Newton détient) lorsque la masse du corps est négligeable par rapport à la source. Une vitesse mesurée par rapport à un véhicule en mouvement donnerait une énergie cinétique différente et un mauvais équilibre.

L’énergie potentielle $U$ est exprimée en joules et dépend également de la masse $m$. Le **potentiel gravitationnel** est plutôt $\Phi=\dfrac Um$ (la lettre grecque phi), exprimée en joules par kilogramme. À la source et à la position fixes, le doublement de la masse d’essai double $U$ et laisse $\Phi$ inchangé.

Pour une montée de la hauteur $h$ à partir de la surface, du rayon $R$, la différence exacte est :
$$
\begin{aligned}
U(R+h)-U(R)&=GMm\left(\frac1R-\frac1{R+h}\right)\\[6pt]
&=GMm\,\frac{(R+h)-R}{R(R+h)}=\frac{GMmh}{R(R+h)}.
\end{aligned}
$$
Si $h\ll R$ (lire « $h$ beaucoup moins que $R$ »), le dénominateur est presque $R\cdot R=R^2$. Puisque $g_0=\dfrac{GM}{R^2}$ est le champ à la surface, la différence est d’environ $m g_0 h$, la formule pour l’énergie potentielle avec une gravité constante. Le rapport entre l’estimation et la valeur exacte est
$$
\frac{mg_0h}{\dfrac{GMmh}{R(R+h)}}=\frac{GMmh}{R^2}\cdot\frac{R(R+h)}{GMmh}=\frac{R+h}{R}=1+\frac hR.
$$
Pour les basses altitudes, l’erreur relative $\dfrac hR$ est donc faible ; si $h$ est comparable à $R$, l’estimation dépasse largement la différence exacte. La formule $mg_0h$ est habituellement utilisée avec le zéro au niveau du sol ; ce choix ne change pas la comparaison, qui ne concerne que les différences d’énergie.
:::

:::esempio{titolo="Un transfert entre deux rayons"}
Lorsque $r$ passe de $R$ à $2R$, l’énergie potentielle passe de $-\dfrac{GMm}{R}$ à $-\dfrac{GMm}{2R}$. Le changement est
$$
\Delta U=-\frac{GMm}{2R}-\left(-\frac{GMm}{R}\right)=\frac{GMm}{2R},
$$
qui est positif, donc l’énergie doit être fournie pour déplacer le corps. L’estimation de la gravité constante avec $h=R$ est de $mg_0R=m\dfrac{GM}{R^2}R=\dfrac{GMm}{R}$, soit deux fois la différence exacte.

::grafico{f="-1/x" punti="1,-1,pieno,A;2,-.5,pieno,B" xmin=1 xmax=4 ymin=-1.5 ymax=.25 nomi="r/R,U/(GMm/R)" titolo="L’énergie potentielle augmente vers zéro avec l’augmentation de r"}
:::

:::esempio{titolo="Choix d’une hauteur pour l’approximation"}
L’augmentation de l’énergie potentielle doit être estimée avec le champ de surface, avec une erreur relative de $5\%$ au maximum par rapport à la valeur exacte. L’estimation dépasse la valeur exacte de la fraction $\dfrac hR$ de cette valeur, donc on exige $\dfrac hR\le0.05$. La hauteur peut donc être au maximum $0.05R$. Avec $R=6400\,\mathrm{km}$ la limite est $0.05\cdot6400=320\,\mathrm{km}$. Le champ à cette hauteur est $\dfrac{g_0}{1.05^2}\simeq0.91\,g_0$, environ $91\%$ du champ de surface. Les deux pourcentages mesurent des quantités différentes, car l’énergie dépend du travail sur l’ensemble de l’intervalle, le champ variant entre sa valeur à la surface et sa valeur à la hauteur finale.

::grafico{f="100*x/(1+x);100*x" punti="1,50,pieno;1,100,pieno" xmin=0 xmax=1.15 ymin=0 ymax=120 nomi="h/R,100 ΔU/(mg₀R)" legenda="100\,\dfrac{x}{1+x};100x" titolo="La courbe donne le changement exact. La droite correspond au modèle de champ constant g₀."}
:::

## Orbites circulaires

:::teorema{#orbite titolo="La gravitation fournit l’accélération centripète"}
Un **satellite** est un corps qui tourne autour d’une source de masse $M$ beaucoup plus grande que le sien. Le produit $\mu=GM$ (la lettre grecque mu) est appelé **paramètre gravitationnel** de la source et est mesuré en $\mathrm{m^3/s^2}$. Un corps qui circule autour d’un cercle de rayon $r$ à vitesse constante $v$ a une **accélération centripète**, dirigé vers le centre, de norme $\dfrac{v^2}{r}$. Dans une orbite circulaire, cette accélération est produite par la gravité seule, de sorte que le champ $\dfrac{\mu}{r^2}$ est égal à $\dfrac{v^2}{r}$. Multiplier par $r$ donne $v^2=\dfrac\mu r$. La **période** $T$ est le temps d’une révolution, c’est-à-dire la circonférence $2\pi r$ divisée par la vitesse ; par substitution, $v$ donne
$$
v=\sqrt{\frac\mu r},\qquad
T=\frac{2\pi r}{v}=2\pi r\sqrt{\frac r\mu}=2\pi\sqrt{\frac{r^3}{\mu}}.
$$
La **vitesse angulaire** $\omega=\dfrac{2\pi}{T}$ (la lettre grecque oméga) est l’angle en radians recouverts chaque seconde, et $v=\omega r$.

La force tombe comme le carré inverse du rayon, tandis que la vitesse circulaire tombe seulement comme la racine carrée inverse du rayon : à quatre fois le rayon le champ est un seizième et la vitesse est une moitié. La période, au contraire, se développe avec le rayon, parce qu’une circonférence plus longue est parcourue à une vitesse plus faible.

Le calcul suppose que la gravité est la seule force significative et que la vitesse est tangente au cercle, c’est-à-dire perpendiculaire au rayon. Dans la même position, une vitesse de norme différente, ou avec un composant le long du rayon, conduit à une trajectoire autre que le cercle. Le long d’une orbite circulaire, qui est radiale, la gravité est toujours perpendiculaire à la vitesse, donc elle ne fonctionne pas. Un astronaute dans un véhicule en orbite ne ressent pas son propre poids parce que le véhicule et l’astronaute tombent ensemble, avec des accélérations gravitationnelles presque identiques ; le plancher n’exerce donc aucune force de soutien sur l’astronaute, même si le champ n’est pas nul.
:::

:::esempio{titolo="Estimation d’une masse centrale à partir d’une orbite"}
Un satellite complète un cercle de rayon $8.0\cdot10^6\,\mathrm m$ en $7200\,\mathrm s$. La longueur d’une révolution par la période donne
$$
v=\frac{2\pi\cdot8.0\cdot10^6\,\mathrm m}{7200\,\mathrm s}\simeq6.98\cdot10^3\,\mathrm{m/s}.
$$
L’attraction fournit l’accélération centripète qui change la direction de cette vitesse, donc $v^2=\dfrac\mu r$ et
$$
\mu=v^2r\simeq(6.98\cdot10^3)^2\cdot8.0\cdot10^6\,\mathrm{m^3/s^2}\simeq3.90\cdot10^{14}\,\mathrm{m^3/s^2}.
$$
La division par $G$ estime la masse centrale, $M=\dfrac\mu G\simeq5.8\cdot10^{24}\,\mathrm{kg}$. La répétition du calcul d’une autre orbite autour de la même planète doit donner le même paramètre, dans l’incertitude des mesures. Le produit $v^2r$ utilise le rayon mesuré à partir du centre et la vitesse dans le référentiel dans lequel la source est approximativement au repos.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.283185" linee="0,0 2,0" punti="0,0,pieno,O;2,0,pieno,S" vettori="2,0,2,1.33,v;2,0,.9,0,g" xmin=-2.35 xmax=2.9 ymin=-2.35 ymax=2.35 titolo="A S, la vitesse est tangente à l’orbite et le champ pointe vers le centre O"}
:::

:::esempio{titolo="Rayon orbital croissant"}
Deux orbites circulaires autour de la même planète ont des rayons $r$ et $4r$. Puisque $v$ est proportionnel à $\dfrac1{\sqrt r}$, l’orbite plus large a la vitesse $\dfrac{v}{\sqrt4}=\dfrac v2$, la moitié de l’autre. Son chemin est quatre fois plus long. Le temps par révolution devient donc $4\cdot2=8$ fois plus grand. La masse des satellites n’apparaît pas dans $v$ et $T$, donc elle ne joue aucun rôle dans la comparaison.
:::

:::osservazione{titolo="Utilisation de la période pour mesurer le rayon"}
Pour la même source, la formule pour $T$ donne $\dfrac{T_2}{T_1}=\left(\dfrac{r_2}{r_1}\right)^{\frac32}$, et donc $\dfrac{r_2}{r_1}=\left(\dfrac{T_2}{T_1}\right)^{\frac23}$ : le rapport des périodes donne le rapport des rayons. Une période deux fois plus longue correspond à un rayon multiplié par $2^{\frac23}\simeq1.59$. Le rayon augmente donc moins que la période. Pour une orbite elliptique, le même calcul donne le **demi-grand axe**, c’est-à-dire la moitié de l’axe le plus long de l’ellipse. Pour trouver les distances minimales et maximales par rapport à la source, il faut aussi connaître la forme de l’orbite.

::grafico{f="x^(3/2)" punti="1,1,pieno;1.587401,2,pieno;4,8,pieno" segmenti="0,2,1.587401,2;1.587401,0,1.587401,2" xmin=0 xmax=4.35 ymin=0 ymax=10 nomi="r/r_1,T/T_1" titolo="Deux fois la période correspond à environ 1,59 fois le rayon de référence"}
:::

## Lois de Kepler

:::teorema{#keplero titolo="Forme de l’orbite, aires et périodes"}
Une **ellipse** est la courbe fermée formée par les points pour lesquels la somme des distances de deux points fixes, la **les domaines**, est toujours la même. Une orbite est **liés** lorsque le corps reste à une distance limitée de la source. Le **moment cinétique** d’un corps tournant autour d’un point est $L=mrv_\perp$, où $v_\perp$ est la composante de la vitesse perpendiculaire au rayon. Le modèle considéré est le modèle à deux corps, dans lequel une source dominante attire un corps beaucoup plus léger. Les trois lois de Kepler sont les suivantes.
- **Première loi.** Les orbites liées de moment cinétique non nul sont des ellipses dont un foyer est occupé par l’astre attracteur. Le cercle est le cas où les deux foyers coïncident avec le centre.
- **Deuxième loi.** Le segment de la source vers le corps, appelé le **vecteur rayon**, balaye des zones égales en temps égal.
- **Troisième loi.** Le rapport du carré de la période au cube de l’demi-grand axe $a$ est le même pour toutes les orbites autour de la même source.

La deuxième loi découle de la conservation du moment cinétique. Le moment d’une force autour d’un point est le produit de la force et du **bras de levier**, la distance entre le point et la droite sur laquelle la force agit. La droite d’action de la force gravitationnelle passe par le foyer. Le bras de levier et le moment de la force par rapport au foyer sont donc nuls, et le moment cinétique se conserve. **Périapsis** est le point de l’orbite le plus proche de la source et **apoapsis** est le plus éloigné. Près de la périapse, la distance est plus petite, de sorte que pour balayer la même zone, le vecteur de rayon doit tourner à travers un angle plus grand. Aux deux points extrêmes, la vitesse est perpendiculaire au rayon, donc $v_\perp=v$ et le produit $rv$ a la même valeur : $r_pv_p=r_av_a$.

Par la troisième loi,
$$
\frac{T^2}{a^3}=\frac{4\pi^2}{GM}.
$$
Pour une ellipse, $a$ est la moitié de la somme des distances les moins et les plus grandes par rapport au foyer. Pour deux orbites autour de la même source, $\dfrac{T_2}{T_1}=\left(\dfrac{a_2}{a_1}\right)^{\frac32}$. Autour de différentes sources, les variations constantes, car elles dépendent de $GM=\mu$ ; la comparaison doit alors inclure les deux paramètres gravitationnels :
$$
\frac{T_2}{T_1}=\left(\frac{a_2}{a_1}\right)^{\frac32}\sqrt{\frac{\mu_1}{\mu_2}}.
$$
Par exemple, avec le même demi-grand axe et $\mu_2=9\mu_1$ la deuxième période est $\sqrt{\dfrac19}=\dfrac13$ de la première.
:::

:::osservazione{titolo="Excentricité et aire balayée"}
Soit $c$ la distance du centre de l’ellipse à un foyer. Le **excentricité** est $e=\dfrac ca$. C’est $0$ pour un cercle et approche $1$ pour une ellipse très allongée. Le long de l’axe principal périapsis est $a$ du centre et le foyer est $c$ du centre, donc $r_p=a-c=a(1-e)$ ; de la même manière $r_a=a+c=a(1+e)$. Le périapsis et l’apoapsis sont les points où la composante de la vitesse le long du rayon est nulle, car là la distance s’arrête en diminuant ou en augmentant.

Sur un intervalle court $\Delta t$, la zone balayée est approximativement celle d’un triangle avec la base $r$ et la hauteur $v_\perp\Delta t$, c’est-à-dire $\dfrac12 rv_\perp\Delta t$. Le produit $mrv_\perp$ représente le moment cinétique et reste constant. L’aire $\dfrac12rv_\perp$ balayée en une seconde est donc la même tout au long de l’orbite.
:::

:::esempio{titolo="Rayons extrêmes et demi-grand axe"}
Un satellite va de la distance minimale $2R$ à la distance maximale $6R$. Son demi-grand axe est $\dfrac{2R+6R}{2}=4R$. Sa période est la même que celle d’un satellite dans une orbite circulaire de rayon $4R$ autour de la même source. Les vitesses instantanées diffèrent cependant. De $r_pv_p=r_av_a$ on obtient $v_p=\dfrac{6R}{2R}v_a=3v_a$, donc la vitesse de périapsis est trois fois la vitesse d’apoapsis.

::grafico{uguale=1 assi=0 curve="4*cos(t),3.464102*sin(t),0,6.283185" punti="2,0,pieno,F;4,0,pieno,P;-4,0,pieno,A" linee="-4,0 4,0" xmin=-5 xmax=5 ymin=-4 ymax=4 titolo="Les apsides P et A sont respectivement 2R et 6R du foyer F"}
:::

:::esempio{titolo="Vitesse sur une orbite elliptique"}
Soit $r_p,r_a$ soit la périapse et l’apoapsis et $v_p,v_a$ les grandeurs des vitesses. La conservation du moment cinétique donne $v_a=\dfrac{r_p}{r_a}v_p$. L’énergie mécanique est également conservée, et par unité de masse elle est égale à $\dfrac12v^2-\dfrac\mu r$ à chaque point. On compare les valeurs aux deux extrémités, remplace $v_a$ et recueille les termes :
$$
\begin{aligned}
\frac12v_p^2-\frac{\mu}{r_p}&=\frac12\,\frac{r_p^2}{r_a^2}\,v_p^2-\frac{\mu}{r_a}\\[6pt]
v_p^2\,\frac{(r_a-r_p)(r_a+r_p)}{r_a^2}&=2\mu\,\frac{r_a-r_p}{r_pr_a}\\[6pt]
v_p^2&=\frac{2\mu r_a}{r_p(r_p+r_a)}.
\end{aligned}
$$
La deuxième étape utilise $1-\dfrac{r_p^2}{r_a^2}=\dfrac{r_a^2-r_p^2}{r_a^2}$ et $\dfrac1{r_p}-\dfrac1{r_a}=\dfrac{r_a-r_p}{r_pr_a}$ ; la troisième divise par $r_a-r_p$. Substituer $v_p^2$ à l’énergie au périapsis donne
$$
\frac Em=\frac{\mu r_a}{r_p(r_p+r_a)}-\frac{\mu}{r_p}=-\frac{\mu}{r_p+r_a}=-\frac{\mu}{2a}.
$$
Le terme $\dfrac Em$ est l’énergie mécanique par unité de masse. Comme il reste constant, à chaque distance $\dfrac12v^2-\dfrac\mu r=-\dfrac\mu{2a}$, c’est-à-dire $v^2=\mu\left(\dfrac2r-\dfrac1a\right)$. Dans l’ellipse avec $a=4R$, la vitesse varie entre les deux paramètres indiqués dans le graphique. Le champ, dirigé vers la source, augmente la vitesse tandis que le satellite s’approche et la diminue pendant qu’il s’éloigne, car dans les deux jambes, la composante de la vitesse le long du rayon a des directions opposées.

::grafico{curve="t,sqrt(24/t-3),2,6" punti="2,3,pieno,P;6,1,pieno,A" xmin=1.85 xmax=6.45 ymin=0 ymax=4 nomi="r/R,v/v_A" titolo="Dans l’ellipse avec demi-grand axe 4R, v/v_A diminue de trois à un entre les points les plus proches et les plus éloignés"}
:::

## Énergie orbitale et vitesse de libération<span id="énergie-orbitale-et-libération"></span>

:::teorema{#fuga titolo="Systèmes liés et vitesse de libération"}
Dans une orbite circulaire $v^2=\dfrac{GM}{r}$, l’énergie cinétique est donc $K=\dfrac12mv^2=\dfrac{GMm}{2r}$, alors que l’énergie potentielle est $U=-\dfrac{GMm}{r}$. L’énergie cinétique est donc la moitié de l’énergie potentielle, et l’énergie mécanique totale est
$$
E=K+U=\frac{GMm}{2r}-\frac{GMm}{r}=-\frac{GMm}{2r},
$$
négatif par rapport à zéro à l’infini. Le système est appelé **liés**.

La **vitesse minimale d’échappement** est la vitesse minimale avec laquelle un corps dirigé vers l’extérieur peut atteindre une distance infinie, où sa vitesse tend vers zéro. L’atmosphère, les obstacles et les autres poussées sont négligés. À l’infini $U=0$ et $K=0$, on définit donc $E=0$, c’est-à-dire $\dfrac12mv^2=\dfrac{GMm}{r}$, qui donne
$$
v_{\mathrm{libération}}=\sqrt{\frac{2GM}{r}}.
$$
À un rayon donné, la vitesse d’échappement est $\sqrt2$ fois la vitesse circulaire, car elle nécessite deux fois l’énergie cinétique du mouvement circulaire. Avec une énergie initiale positive, une énergie cinétique égale à $E$ reste à l’infini et la vitesse tend à une valeur non nulle $v_\infty$ ; à partir de $\dfrac12mv^2-\dfrac{GMm}{r}=\dfrac12mv_\infty^2$, on obtient $v^2=v_{\mathrm{libération}}^2+v_\infty^2$. Par exemple, avec $v_{\mathrm{libération}}=8\,\mathrm{km/s}$ et $v_\infty=6\,\mathrm{km/s}$, la vitesse requise est $v=\sqrt{64+36}\,\mathrm{km/s}=10\,\mathrm{km/s}$. Avec une énergie négative, le corps ne peut atteindre une distance infinie.

Une orbite **géostationnaire** est une orbite qui maintient le satellite toujours au-dessus du même point de la surface de la Terre. Pour cette raison, l’orbite est :
- circulaire ;
- équatoriale, c’est-à-dire dans le plan de l’équateur ;
- voyageant dans la même direction que la rotation de la Terre ;
- avec une période égale à un **jour sidéral**, le temps d’une rotation de la Terre par rapport aux étoiles (environ $23\,\mathrm h\;56\,\mathrm{min}$).

Une orbite inclinée vers l’équateur, avec la même période, transporte le satellite alternativement au nord et au sud de l’équateur, de sorte que vu du sol sa latitude change et que le satellite ne reste pas au-dessus du même point.
:::

:::esempio{titolo="Énergie à ajouter à un satellite"}
Un satellite en orbite circulaire a $K=4\,\mathrm{MJ}$ et $U=-8\,\mathrm{MJ}$. Son total est $4-8=-4\,\mathrm{MJ}$. Une poussée idéale du moteur, livrée à la même distance, doit ajouter au moins $4\,\mathrm{MJ}$ d’énergie mécanique pour atteindre le seuil $E=0$. L’énergie potentielle ne change pas, car la distance est la même, donc l’énergie cinétique va de $4$ à $8\,\mathrm{MJ}$. L’énergie cinétique double et la vitesse augmente d’un facteur de $\sqrt2$.
:::

:::osservazione{titolo="Le seuil et la vitesse résiduelle"}
L’énergie par unité de masse est $\varepsilon=\dfrac12v^2-\dfrac{\mu}{r}$ (l’epsilon grec). Le tableau décrit le modèle à deux corps lorsque le moment cinétique est non nul. Il suppose que le corps peut continuer sans frapper la surface de la source ou d’autres obstacles. Parabole et hyperbole sont des courbes ouvertes, qui ne se rapprochent pas.

| $\varepsilon$ | Trajectoire idéale | Comportement |
| --- | --- | --- |
| Négatif | Ellipse ou cercle | Distance de charge |
| Zéro | Parabole | Échapper avec $v_\infty=0$ |
| Positif | Hyperbole | Échapper avec $v_\infty>0$ |

À une position de départ donnée, la condition $\varepsilon=0$ fixe la vitesse d’échappement minimale. A chaque distance finie, cette vitesse est toujours positive. À mesure que le corps s’élève, l’énergie potentielle tend vers zéro et l’énergie cinétique diminue sans sauter. Pour $\varepsilon>0$, l’énergie cinétique $m\varepsilon$ reste à l’infini. Si un autre zéro est choisi pour l’énergie potentielle, le seuil d’échappement est la valeur attribuée à $U(\infty)$, car la comparaison physique utilise la différence entre l’énergie initiale et l’énergie à l’infini.

::grafico{f="sqrt(2/x);sqrt(2+2/x)" punti="1,1.414214,pieno;1,2,pieno" asintoti="y=1.414214" xmin=1 xmax=10 ymin=0 ymax=2.35 nomi="r/R,v/v_c(R)" legenda="\sqrt{2/x};\sqrt{2+2/x}" titolo="Au seuil d’échappement, la vitesse tend vers zéro. Avec une énergie initiale positive, la vitesse tend à une limite non nulle."}
:::
