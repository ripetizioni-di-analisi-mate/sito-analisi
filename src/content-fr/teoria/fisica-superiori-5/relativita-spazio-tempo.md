---
titolo: "Espace et temps en relativité restreinte"
sommario: "Partir des postulats d’Einstein pour étudier la relativité de la simultanéité, la dilatation des durées et la contraction des longueurs. Appliquer les transformations de Lorentz et la loi de composition des vitesses. Interpréter l’intervalle invariant, les diagrammes de Minkowski et le paradoxe des jumeaux."
---

## Relativité galiléenne

:::definizione{#sistema-inerziale titolo="Événements et référentiels inertiels"}
Un **événement** est un phénomène qui se produit en un point de l’espace à un instant donné, par exemple l’explosion d’un pétard ou l’arrivée d’un rayon lumineux sur un miroir. Pour le décrire, il faut trois coordonnées spatiales $x$, $y$, $z$ et un instant $t$, mesurés par un observateur à l’aide de règles et d’horloges immobiles par rapport à lui. Cet ensemble de règles et d’horloges constitue un **référentiel**. Un référentiel est **inertiel** si le principe d’inertie y est vérifié. Un objet soumis à une résultante des forces nulle reste au repos ou se déplace en ligne droite à vitesse constante.

Tout référentiel en mouvement rectiligne uniforme par rapport à un référentiel inertiel est lui aussi inertiel. Par exemple, le quai d’une gare et un train roulant à vitesse constante sur une voie rectiligne constituent, en bonne approximation, deux référentiels inertiels. Un train qui freine ne constitue *pas* un référentiel inertiel. Un objet posé sur son plancher lisse glisse vers l’avant, même si aucune force ne le pousse dans ce sens.
:::

:::definizione{#trasformazioni-galileo titolo="Transformations de Galilée"}
Considérer deux référentiels inertiels $S$ et $S'$ avec axes parallèles. Le référentiel $S'$ se déplace par rapport au $S$ à vitesse constante $v$ dans la direction positive de l’axe $x$, et les origines $O$ et $O'$ coïncident avec $t = t' = 0$. Les deux référentiels ont cette orientation tout au long du chapitre. Si le temps passe au même rythme dans les deux référentiels, un événement dans $S$ avec les coordonnées $(x, y, z, t)$ a les coordonnées suivantes dans $S'$ :
$$
\begin{cases}
x' = x - v t \\
y' = y \\
z' = z \\
t' = t
\end{cases}
$$
Ces relations sont appelées le **Transformations de Galilée**. Le premier indique que par le temps $t$, l’origine $O'$ a passé par $vt$, donc le déplacement de l’événement de $O'$ est $x - vt$. La dernière formule l’hypothèse de **temps absolu**, selon laquelle tous les observateurs mesurent le même temps. Par exemple, si un train $S'$ se déplace à $v = 20\,\mathrm{m/s}$ et, au moment $t = 3.0\,\mathrm{s}$, un pétard explose au point $x = 100\,\mathrm{m}$ sur la plate-forme, l’explosion se produit à $x' = 100\,\mathrm{m} - 20 \cdot 3.0\,\mathrm{m} = 40\,\mathrm{m}$ dans le référentiel du train.

::grafico{assi=0 uguale=1 unicolore=1 vettori="0,0,8.6,0;0,0,0,3.4;3,0.35,8.6,0.35;3,0.35,3,3.4;4.2,3.0,5.6,3.0" punti="6.5,2.2,pieno,P" segmenti="6.5,2.2,6.5,0;0,-0.45,3,-0.45;3,-0.85,6.5,-0.85" etichette="8.7,-0.25,x;-0.35,3.4,y;8.7,0.55,x′;3.15,3.4,y′;-0.35,-0.3,O;2.55,0.65,O′;1.25,-0.75,vt;4.5,-1.15,x′;4.75,3.3,v" xmin=-0.8 xmax=9.3 ymin=-1.5 ymax=3.8 titolo="Le référentiel $S'$ se déplace par rapport au $S$ à la vitesse $v$ le long de l’axe $x$. Au temps $t$, l’origine $O'$ est une distance $vt$ de $O$, de sorte que la coordonnée horizontale de l’événement $P$ est $x' = x - vt$"}

:::

:::osservazione{#composizione-galileiana titolo="Composition galiléenne des vitesses"}
Un objet se déplace le long de l’axe $x$. Pendant un intervalle de temps $\Delta t$, son déplacement en $S$ est $\Delta x$. Les transformations galiléennes donnent $\Delta x' = \Delta x - v\,\Delta t$ et $\Delta t' = \Delta t$. La division des déplacements par les intervalles de temps correspondants fait référence à la vitesse $u = \dfrac{\Delta x}{\Delta t}$ en $S$ à la vitesse $u' = \dfrac{\Delta x'}{\Delta t'}$ en $S'$ :
$$
u = u' + v .
$$
Un passager qui marche à $u' = 1.5\,\mathrm{m/s}$ vers l’avant d’un train qui voyage à $v = 20\,\mathrm{m/s}$ a une vitesse $u = 21.5\,\mathrm{m/s}$ par rapport à la plate-forme. Appliquée à la lumière, la même loi prévoirait des vitesses de lumière différentes dans les deux référentiels : un rayon émis vers l’avant du train aurait une vitesse $c + v$ par rapport à la plate-forme.
:::

:::teorema{#principio-relativita-galileiana titolo="Principe galiléen de relativité"}
Les lois de la mécanique ont la même forme dans tous les référentiels de référence inertiels. Galileo a énoncé ce principe sur la base de l’expérience. Il s’ensuit qu’aucune expérience mécanique effectuée à l’intérieur d’un référentiel à inertie ne peut révéler si le référentiel est au repos ou se déplace en ligne droite à vitesse constante. Par exemple, une petite balle a chuté d’une hauteur de $1.0\,\mathrm{m}$ dans un train se déplaçant à vitesse constante frappe le sol après $\sqrt{\dfrac{2 \cdot 1.0}{9.8}}\,\mathrm{s} \approx 0.45\,\mathrm{s}$, directement sous le point de dégagement, comme elle le ferait dans un train stationnaire.
:::

## Vitesse de la lumière et postulats d’Einstein

:::osservazione{#michelson-morley titolo="Expérience de Michelson et Morley"}
Au XIXe siècle, on pensait que la lumière traversait un médium appelé l’éther, et que $c$ était sa vitesse par rapport à l’éther. La Terre se déplace autour du Soleil à environ $3 \cdot 10^{4}\,\mathrm{m/s}$, donc l’addition de vitesse galiléenne prédit que la lumière se déplacerait à différentes vitesses dans différentes directions par rapport à la Terre.

En 1887, Michelson et Morley ont utilisé un interféromètre pour comparer les temps que la lumière a pris pour parcourir deux bras perpendiculaires de longueur égale. Une différence de temps de déplacement déplacerait les franges d’interférence lorsque l’appareil était tourné. Aucun changement de ce genre n’a été observé dans la précision de l’instrument. Des expériences ultérieures de précision croissante ont confirmé le résultat. La conclusion est que la vitesse de la lumière est la même dans toutes les directions pour un observateur sur Terre, contrairement à la prédiction de la vitesse galiléenne ajoutée.
:::

:::teorema{#postulati-einstein titolo="Postulats d’Einstein"}
En 1905, Einstein a basé **relativité spéciale** sur deux postulats.

- **Principe de relativité** : toutes les lois de la physique, y compris les lois de la mécanique et de l’électromagnétisme, ont la même forme dans tous les référentiels de référence inertiels.
- **Invariance de la vitesse de la lumière** : la lumière traverse un vide à la même vitesse $c = 3.00 \cdot 10^{8}\,\mathrm{m/s}$ dans tous les référentiels d’inertie, quel que soit le mouvement de la source.

Ces postulats sont des hypothèses plutôt que des résultats obtenus par la preuve. Leurs conséquences ont été confirmées par chaque test expérimental. Le second postulat est incompatible avec la loi d’addition galiléenne $u = u' + v$, de sorte que les transformations galiléennes et l’hypothèse du temps absolu doivent être remplacées. Par exemple, la lumière émise par les phares d’un train qui voyage à $20\,\mathrm{m/s}$ a la vitesse $c$ par rapport au train et à la plate-forme, plutôt que $c + 20\,\mathrm{m/s}$.
:::

## Relativité de la simultanéité

:::definizione{#eventi-simultanei titolo="Événements simultanés et horloges synchronisées"}
Deux événements se produisant à différents points dans un référentiel inertiel sont **simultanée** dans ce référentiel si les horloges au repos aux deux points montrent la même fois. Les horloges doivent être **synchronisé**. La lumière est utilisée pour les synchroniser car, par la deuxième postulat, elle voyage à la vitesse $c$ dans toutes les directions. Une lampe à mi-chemin entre deux horloges émet un flash, et chaque horloge est démarrée lorsque le flash l’atteint. Le flash atteint les horloges au même instant parce qu’il voyage à des distances égales à la même vitesse. Par exemple, si les horloges sont séparées par $600\,\mathrm{m}$, chacune reçoit le flash $\dfrac{300}{3.00 \cdot 10^{8}}\,\mathrm{s} = 1.00\,\mu\mathrm{s}$ après avoir été émise au point médian.
:::

:::esempio{#treno-di-einstein titolo="L’expérience de pensée du train d’Einstein"}
Une voiture de train se déplace à vitesse $v = 0.60\,c$ par rapport à la plate-forme. Une lampe au centre de la voiture émet un flash vers les deux extrémités, l’arrière $A$ et l’avant $B$. Dans le référentiel de la voiture, $S'$, la lampe est également éloignée de $A$ et $B$, et la lumière a la vitesse $c$ dans les deux sens. Il atteint donc $A$ et $B$ au même instant : les arrivées sont **simultanée** dans $S'$.

Dans le référentiel de la plate-forme $S$, la lumière circule toujours à la vitesse $c$ dans les deux sens, mais l’arrière $A$ se déplace vers la lumière tandis que l’avant $B$ s’éloigne de lui. Si dans $S$, la voiture a une longueur $48\,\mathrm{m}$, chaque extrémité est initialement à une distance $24\,\mathrm{m}$ de la lampe. La séparation entre la lumière et l’arrière diminue à une vitesse $c + v$ mesurée en $S$, tandis que la séparation entre la lumière et l’avant diminue à une vitesse $c - v$. Ainsi, dans $S$,
$$
t_A = \frac{24\,\mathrm{m}}{c + v} = \frac{24}{1.60 \cdot 3.00 \cdot 10^{8}}\,\mathrm{s} = 5.0 \cdot 10^{-8}\,\mathrm{s} ,
\qquad
t_B = \frac{24\,\mathrm{m}}{c - v} = \frac{24}{0.40 \cdot 3.00 \cdot 10^{8}}\,\mathrm{s} = 2.0 \cdot 10^{-7}\,\mathrm{s} .
$$
Dans le référentiel de la plate-forme, le flash atteint l’arrière d’abord et l’avant $1.5 \cdot 10^{-7}\,\mathrm{s}$ plus tard. Les arrivées ne sont donc *pas* simultanées dans $S$.

::grafico{assi=0 uguale=1 poligoni="0,0 8,0 8,1.6 0,1.6" punti="4,0.8,pieno" vettori="3.6,0.8,0.4,0.8;4.4,0.8,7.6,0.8;5,2.3,7,2.3" linee="-1,-0.25 9.5,-0.25" etichette="-0.45,0.65,A;8.2,0.65,B;1.9,1.05,c;5.9,1.05,c;5.85,2.55,v" xmin=-1.2 xmax=9.7 ymin=-0.6 ymax=2.9 titolo="Le flash émis au centre de la voiture atteint en même temps la $A$ arrière et la $B$ avant dans le référentiel de la voiture. Dans le référentiel de la plate-forme, où la voiture a la vitesse $v$, la lumière atteint d’abord $A$, qui se déplace vers elle"}

:::

:::osservazione{#relativita-simultaneita titolo="Relativité de la simultanéité"}
Deux événements à différentes positions qui sont simultanées dans un référentiel d’inertie ne sont *pas* simultanés dans un autre référentiel d’inertie se déplaçant par rapport au premier le long de la droite joignant leurs positions. La simultanéité dépend donc du référentiel. La différence de temps peut être calculée à l’aide des transformations de Lorentz et devient appréciable seulement lorsque $v$ est proche de $c$. Par exemple, pour la voiture de train Einstein avec $v = 20\,\mathrm{m/s}$, les arrivées dans $S$ seraient séparées par environ $10^{-14}\,\mathrm{s}$.
:::

## Dilatation des durées

:::definizione{#fattore-di-lorentz titolo="Facteur de Lorentz"}
Pour un référentiel se déplaçant à la vitesse $v$ inférieure à $c$, définir
$$
\beta = \frac{v}{c} ,
\qquad
\gamma = \frac{1}{\sqrt{1 - \dfrac{v^2}{c^2}}} = \frac{1}{\sqrt{1 - \beta^2}} .
$$
Le numéro $\gamma$ s’appelle le **Facteur de Lorentz**. Il est sans dimension, égal $1$ pour $v = 0$, est toujours plus grand que $1$ pour $0 < v < c$, et augmente sans limite lorsque $v$ approche $c$. Certaines de ses valeurs sont
$$
\beta = 0.60 \;\Rightarrow\; \gamma = 1.25 ,
\qquad
\beta = 0.80 \;\Rightarrow\; \gamma \approx 1.67 ,
\qquad
\beta = 0.99 \;\Rightarrow\; \gamma \approx 7.09 .
$$
Par exemple, avec $\beta = 0.80$, nous avons $1 - \beta^2 = 1 - 0.64 = 0.36$, donc $\gamma = \dfrac{1}{\sqrt{0.36}} = \dfrac{1}{0.60} \approx 1.67$.

::grafico{f="1/sqrt(1-x^2)" punti="0.6,1.25,pieno;0.8,1.667,pieno" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=8 nomi="β,γ" legenda=0 titolo="Le facteur $\gamma = \dfrac{1}{\sqrt{1 - \beta^2}}$ de Lorentz en fonction de $\beta = \dfrac{v}{c}$. Il reste proche de $1$ jusqu’à $\beta \approx 0.3$ et approche $+\infty$ comme $\beta \to 1$"}

:::

:::definizione{#tempo-proprio titolo="Temps propre"}
Considérer deux événements qui se produisent *au même moment* dans un référentiel inertiel, par exemple, deux tiques d’une horloge au repos dans ce référentiel. L’intervalle de temps entre les événements mesurés dans cette image est appelé **temps propre**, indiqué par $\Delta t_0$. Le temps nécessaire est mesuré avec une seule horloge. Dans chaque autre référentiel d’inertie se déplaçant par rapport à lui, les événements se produisent à différents endroits et l’intervalle de temps est mesuré à l’aide de deux horloges synchronisées. Par exemple, une heure enregistrée par un astronaute à l’heure de repos à bord de l’engin spatial est un intervalle de temps propre pour l’engin spatial.
:::

::::teorema{#dilatazione-tempi titolo="Dilatation des durées"}
Supposons que deux événements aient lieu au même endroit dans un référentiel inertiel $S'$ et soient séparés par un intervalle de temps propre $\Delta t_0$. Dans un référentiel d’inertie $S$, par rapport auquel $S'$ se déplace à la vitesse $v$, l’intervalle de temps entre les événements est
$$
\Delta t = \gamma\, \Delta t_0 .
$$
Puisque $\gamma > 1$, la durée mesurée dans $S$ est supérieure à la durée propre. Ainsi, pour un observateur en $S$, l’horloge mobile tourne plus lentement. Par exemple, si un vaisseau spatial voyage à $v = 0.80\,c$ par rapport à la Terre, une heure enregistrée par l’horloge embarquée dure $\Delta t = 1.67 \cdot 60\,\mathrm{min} \approx 100\,\mathrm{min}$ pour les observateurs sur Terre.

::grafico{assi=0 uguale=1 linee="-0.6,0 0.6,0;-0.6,3 0.6,3;2.4,0 3.6,0;4.4,3 5.6,3;6.4,0 7.6,0" vettori="0,0.05,0,2.95;3,0.05,4.97,2.95;5.03,2.95,7,0.05;3.4,-0.75,6.6,-0.75" segmenti="5,0,5,3" etichette="0.2,1.4,d;5.15,1.4,d;3.4,1.75,ℓ;6.2,1.75,ℓ;4.75,-1.2,vΔt" xmin=-1 xmax=8 ymin=-1.5 ymax=3.5 legenda=0 titolo="Une horloge lumineuse au repos en $S'$ (à gauche) et la même horloge observée en $S$, par rapport à laquelle elle se déplace à la vitesse $v$ (à droite). Dans $S$, la lumière circule sur les deux côtés inclinés, chacun de la longueur $\ell = \dfrac{c\,\Delta t}{2}$"}

:::dimostrazione
Mesurer le même intervalle en utilisant un **horloge lumineuse** composé de deux miroirs parallèles à distance $d$, au repos en $S'$, la droite reliant les miroirs perpendiculairement à la vitesse $v$. Une impulsion légère se déplace d’un miroir à l’autre et vers l’arrière. Les deux événements sont le départ de l’impulsion du miroir inférieur et son retour à ce même miroir.

Dans $S'$, l’impulsion voyage à une distance $2d$ à la vitesse $c$, donc
$$
\Delta t_0 = \frac{2d}{c} .
$$
Dans $S$ l’horloge se déplace à la vitesse $v$. Alors que l’impulsion fait son aller-retour, le miroir inférieur avance de $v\,\Delta t$, de sorte que l’impulsion se déplace le long des deux côtés inclinés de la figure, chacun de la longueur $\ell$. Par la deuxième postulat, en lumière $S$ voyage aussi à la vitesse $c$, donc $2\ell = c\,\Delta t$ ou $\ell = \dfrac{c\,\Delta t}{2}$. La séparation $d$ entre les miroirs est perpendiculaire au mouvement et est la même dans les deux référentiels. Chaque côté incliné est l’hypoténuse d’un triangle droit avec les jambes $d$ et $\dfrac{v\,\Delta t}{2}$. Par le **Théorème pythagore**,
$$
\left( \frac{c\,\Delta t}{2} \right)^2 = d^2 + \left( \frac{v\,\Delta t}{2} \right)^2 .
$$
Multiplier les deux côtés par $4$ et remplacer $4d^2 = c^2 \Delta t_0^2$, qui découle de $2d = c\,\Delta t_0$, pour obtenir
$$
c^2 \Delta t^2 = c^2 \Delta t_0^2 + v^2 \Delta t^2 .
$$
Déplacer le terme contenant $\Delta t^2$ vers la gauche et diviser par $c^2$ pour obtenir
$$
\Delta t^2 \left( 1 - \frac{v^2}{c^2} \right) = \Delta t_0^2 .
$$
Diviser par $1 - \dfrac{v^2}{c^2}$, ce qui est positif parce que $v < c$, et prendre la racine carrée. Puisque $\Delta t$ et $\Delta t_0$ sont positifs,
$$
\Delta t = \frac{\Delta t_0}{\sqrt{1 - \dfrac{v^2}{c^2}}} = \gamma\, \Delta t_0 .
$$
Par le principe de la relativité, chaque horloge au repos en $S'$ doit ralentir de la même manière, quelle que soit sa façon de fonctionner. Sinon, comparer deux types d’horloges révèlerait le mouvement de $S'$.
:::
::::

:::attenzione
La dilatation du temps est réciproque. Une horloge au repos en $S$ fonctionne aussi plus lentement pour un observateur en $S'$, car dans ce référentiel d’observateur, c’est l’horloge en $S$ qui se déplace à vitesse $v$. Dans chaque cas, on mesure la durée propre dans le référentiel où les deux événements ont lieu au même endroit. Pour l’heure enregistrée par l’horloge de l’engin spatial, le temps propre est $60\,\mathrm{min}$, mesuré à bord, et $100\,\mathrm{min}$ est l’intervalle mesuré sur Terre.
:::

## Contraction des longueurs

:::definizione{#lunghezza-propria titolo="Longueur propre"}
La **longueur propre** $L_0$ d’un objet est sa longueur mesurée dans le référentiel inertiel dans lequel il est au repos. Dans un référentiel dans lequel l’objet se déplace, sa longueur est mesurée en enregistrant les positions de ses deux extrémités *au même instant* dans ce référentiel. En raison de la relativité de la simultanéité, cette mesure donne un résultat différent de $L_0$. Par exemple, un vaisseau spatial de longueur $L_0 = 100\,\mathrm{m}$ mesuré par son équipage n’est que de longueur $60\,\mathrm{m}$ pour les observateurs sur Terre s’il voyage par rapport à eux à $v = 0.80\,c$, comme l’indique le théorème de la longueur-contraction.
:::

::::teorema{#contrazione-lunghezze titolo="Contraction des longueurs"}
Un objet de longueur correcte $L_0$ se déplace à la vitesse $v$ par rapport à un référentiel inertiel $S$ dans la direction de sa longueur. Sa longueur mesurée en $S$ est
$$
L = \frac{L_0}{\gamma} = L_0 \sqrt{1 - \frac{v^2}{c^2}} .
$$
Puisque $\gamma > 1$, la longueur mesurée dans $S$ est inférieure à la longueur propre. Les dimensions perpendiculaires à la vitesse ne changent *pas*. Avec $L_0 = 100\,\mathrm{m}$ et $v = 0.80\,c$, nous avons $\sqrt{1 - 0.64} = 0.60$, donc $L = 60\,\mathrm{m}$.

:::dimostrazione
Mesurer, dans les deux référentiels, le temps que l’objet prend pour passer un point fixe $P$ dans $S$. Les événements sont l’avant de l’objet passant $P$ et l’arrière passant $P$.

Dans $S$, les deux événements ont lieu au même point $P$. La durée qui les sépare est donc une durée propre $\Delta t_0$. Pendant cet intervalle, l’objet, dont la longueur est $L$ en $S$, avance par sa propre longueur, donc
$$
L = v\, \Delta t_0 .
$$
Dans le référentiel $S'$ de l’objet, le point $P$ se déplace à la vitesse $v$ dans la direction opposée et couvre la longueur $L_0$ appropriée, de l’avant à l’arrière. Les deux événements se produisent à différents points de $S'$ et sont séparés par l’intervalle de temps $\Delta t$, de sorte que
$$
L_0 = v\, \Delta t .
$$
Par **dilatation du temps**, $\Delta t = \gamma\, \Delta t_0$. La division d’une équation par l’autre donne
$$
\frac{L}{L_0} = \frac{v\, \Delta t_0}{v\, \gamma\, \Delta t_0} = \frac{1}{\gamma} ,
$$
c’est-à-dire, $L = \dfrac{L_0}{\gamma}$.
:::
::::

:::esempio{#muoni titolo="Muons issus du rayonnement cosmique"}
Les **muons** sont des particules instables produites dans la haute atmosphère lorsque les rayons cosmiques entrent en collision avec des molécules d’air. Un muon au repos se désintègre avec une **durée de vie moyenne** $\tau = 2.2\,\mu\mathrm{s}$. La loi expérimentalement déterminée sur la décomposition indique que, d’un groupe initial de muons au repos, après un temps $t$, la fraction survivante est $e^{-\frac{t}{\tau}}$. Considérer les muons produits à une altitude de $h = 6.0\,\mathrm{km}$ et se déplaçant verticalement vers le bas à $v = 0.995\,c$, pour lesquels $\gamma \approx 10.0$.

- Dans la Terre, le voyage prend $\Delta t = \dfrac{h}{v} = \dfrac{6000}{0.995 \cdot 3.00 \cdot 10^{8}}\,\mathrm{s} \approx 20\,\mu\mathrm{s}$, environ $9$ durée de vie moyenne. Sans dilatation du temps, la fraction des muons atteignant le sol serait de $e^{-9.1} \approx 1 \cdot 10^{-4}$, environ un sur dix mille.
- Par **dilatation du temps** le temps propre que les muons vivent sur le voyage est $\Delta t_0 = \dfrac{\Delta t}{\gamma} \approx 2.0\,\mu\mathrm{s}$, moins d’une durée de vie moyenne, de sorte que la fraction qui atteint le sol est $e^{-\frac{2.0}{2.2}} \approx 0.40$.
- Dans le référentiel muon, la Terre approche à la vitesse $v$, et l’épaisseur de l’atmosphère à traverser est contractée à $\dfrac{h}{\gamma} \approx 600\,\mathrm{m}$. La surface de la Terre couvre cette distance en $\dfrac{600\,\mathrm{m}}{v} \approx 2.0\,\mu\mathrm{s}$. **Contraction des longueurs** donne donc le même résultat.

Le flux de muons mesuré au niveau de la mer est en effet beaucoup plus grand que ce qui serait prédit sans relativité. La comparaison des dénombrements à haute altitude avec ceux au niveau du sol fournit un test expérimental de dilatation du temps.
:::

## Transformations de Lorentz

:::teorema{#trasformazioni-lorentz titolo="Transformations de Lorentz"}
Avec les référentiels $S$ et $S'$ disposés comme pour les transformations galiliennes, un événement en $S$ avec les coordonnées $(x, y, z, t)$ a les coordonnées suivantes en $S'$ :
$$
\begin{cases}
x' = \gamma \left( x - v t \right) \\[4pt]
y' = y \\[4pt]
z' = z \\[4pt]
t' = \gamma \left( t - \dfrac{v\, x}{c^2} \right)
\end{cases}
$$
Ces relations sont appelées le **Transformations de Lorentz**. Ce sont les transformations linéaires uniques compatibles avec Einstein, deux postulats et peuvent être dérivés d’eux. La preuve est omise ici. Pour obtenir les transformations inverses, échangez les coordonnées apprêtées et non préprimées et changez le signe de $v$, car $S$ se déplace par rapport à $S'$ avec la vitesse $-v$. Par exemple, $x = \gamma \left( x' + v t' \right)$.

Les transformations convertissent les coordonnées de tout événement d’un référentiel à un autre. La dilatation du temps, la contraction de la longueur et la relativité de la simultanéité en découlent tous. Par exemple, avec $v = 0.60\,c$ et $\gamma = 1.25$, un événement avec $x = 3000\,\mathrm{m}$ et $t = 10\,\mu\mathrm{s}$ a les coordonnées suivantes dans $S'$ :
$$
x' = 1.25 \left( 3000 - 1.80 \cdot 10^{8} \cdot 1.0 \cdot 10^{-5} \right) \mathrm{m} = 1.25 \cdot 1200\,\mathrm{m} = 1500\,\mathrm{m} ,
$$
$$
t' = 1.25 \left( 1.0 \cdot 10^{-5} - \frac{0.60 \cdot 3000}{3.00 \cdot 10^{8}} \right) \mathrm{s} = 1.25 \cdot 4.0 \cdot 10^{-6}\,\mathrm{s} = 5.0\,\mu\mathrm{s} .
$$
:::

:::osservazione{#lorentz-intervalli titolo="Transformer les différences de coordonnées"}
Comme les transformations de Lorentz sont linéaires, elles s’appliquent également à la coordination des différences entre deux événements, donnant $\Delta x' = \gamma \left( \Delta x - v\, \Delta t \right)$ et $\Delta t' = \gamma \left( \Delta t - \dfrac{v\, \Delta x}{c^2} \right)$. Ces formules reproduisent la relativité de la simultanéité et de la dilatation temporelle.

- Si deux événements sont **simultanée** dans $S$, de sorte que $\Delta t = 0$ et sont une distance $\Delta x \neq 0$ à part, dans $S'$, ils sont séparés par un intervalle de temps $\Delta t' = -\gamma\, \dfrac{v\, \Delta x}{c^2} \neq 0$ et ne sont donc pas simultanés. Avec $v > 0$ et $\Delta x > 0$, nous obtenons $\Delta t' < 0$. Ainsi, dans $S'$, l’événement se produit le long de l’axe $x$.
- Par la transformation inverse $\Delta t = \gamma \left( \Delta t' + \dfrac{v\, \Delta x'}{c^2} \right)$, si deux événements dans $S'$ se produisent au même endroit, $\Delta x' = 0$, ils sont séparés en $S$ par l’intervalle de temps $\Delta t = \gamma\, \Delta t'$. C’est la dilatation du temps.

Dans l’exemple de la voiture-train Einstein, la longueur correcte est $L_0 = \gamma \cdot 48\,\mathrm{m} = 60\,\mathrm{m}$. Les deux arrivées du flash sont simultanées en $S'$ et séparées en $S$ par $\Delta t = \gamma\, \dfrac{v\, L_0}{c^2} = 1.25 \cdot \dfrac{0.60 \cdot 60}{3.00 \cdot 10^{8}}\,\mathrm{s} = 1.5 \cdot 10^{-7}\,\mathrm{s}$, le même intervalle que celui trouvé en utilisant les vitesses de fermeture.
:::

:::osservazione{#limite-classico titolo="Limite classique"}
Lorsque $v \ll c$, c’est-à-dire lorsque $v$ est beaucoup plus petit que $c$, le facteur $\gamma$ est presque égal à $1$ et le terme $\dfrac{v\, x}{c^2}$ est négligeable. Les transformations de Lorentz se réduisent ensuite aux transformations galiliennes $x' = x - vt$ et $t' = t$. La mécanique classique est donc un cas limite de relativité spéciale, valable pour les vitesses petites par rapport à la vitesse de la lumière. Pour un avion avec $v = 300\,\mathrm{m/s}$ nous avons $\gamma - 1 \approx 5 \cdot 10^{-13}$, et pour un événement à $x = 3000\,\mathrm{m}$, le terme $\dfrac{v\, x}{c^2}$ est égal à $\dfrac{300 \cdot 3000}{9.00 \cdot 10^{16}}\,\mathrm{s} = 1.0 \cdot 10^{-11}\,\mathrm{s}$. Aucun chronomètre ordinaire ne peut détecter de telles petites corrections.
:::

## Composition relativiste des vitesses

:::teorema{#composizione-velocita titolo="Composition relativiste des vitesses"}
Un objet se déplace le long de l’axe $x$ à la vitesse $u'$ par rapport au référentiel $S'$, qui se déplace lui-même à la vitesse $v$ par rapport à $S$. La vitesse de l’objet par rapport à $S$ est
$$
u = \frac{u' + v}{1 + \dfrac{u'\, v}{c^2}} .
$$
Pour dériver la formule des transformations inverses de Lorentz, divisez $\Delta x = \gamma \left( \Delta x' + v\, \Delta t' \right)$ par $\Delta t = \gamma \left( \Delta t' + \dfrac{v\, \Delta x'}{c^2} \right)$ puis divisez le numérateur et le dénominateur par $\Delta t'$. Les vitesses $u'$ et $v$ sont signées et sont positives dans la direction de l’axe $x$. Lorsque $u' \ll c$ ou $v \ll c$, le dénominateur est presque $1$, et la formule se réduit à la loi d’ajout galiléenne $u = u' + v$.

Par exemple, un vaisseau spatial qui s’éloigne de la Terre à $v = 0.60\,c$ lance une sonde en avant avec la vitesse $u' = 0.80\,c$ par rapport à l’engin spatial. Par rapport à la Terre, la vitesse de la sonde est
$$
u = \frac{0.60\,c + 0.80\,c}{1 + 0.60 \cdot 0.80} = \frac{1.40\,c}{1.48} \approx 0.95\,c ,
$$
alors que l’addition galiléenne donnerait à $1.40\,c$, une vitesse supérieure à celle de la lumière.

::grafico{f="(x+0.5)/(1+0.5*x);x+0.5" asintoti="y=1;y=-1" xmin=-1 xmax=1 ymin=-1 ymax=1.6 uguale=1 nomi="u′,u" legenda="u = \dfrac{u' + 0.5\,c}{1 + 0.5\,\frac{u'}{c}};u = u' + 0.5\,c" titolo="Vitesse $u$ par rapport à $S$ en fonction de la vitesse $u'$ par rapport à $S'$, toutes deux exprimées en unités de $c$, pour $v = 0.5\,c$. L’addition relationniste reste entre $-c$ et $c$, tandis que l’addition galiléenne dépasse $c$"}

:::

:::osservazione{#velocita-luce-composta titolo="Combiner la vitesse de la lumière avec une autre vitesse"}
Si un rayon lumineux circule en $S'$ avec $u' = c$, la formule d’addition de vitesse donne
$$
u = \frac{c + v}{1 + \dfrac{c\, v}{c^2}} = \frac{c + v}{1 + \dfrac{v}{c}} = \frac{c + v}{\dfrac{c + v}{c}} = c ,
$$
indépendamment de $v$. La loi d’addition est donc conforme au second postulat, selon lequel la lumière a la vitesse $c$ dans tous les référentiels d’inertie. De plus, si $u'$ et $v$ sont de plus petite norme que $c$, alors $u$ est aussi de plus petite norme que $c$. Ainsi, $c$ est la vitesse limite pour les objets matériels, comme discuté dans le chapitre sur la dynamique relativiste. Par exemple, combiner deux vitesses de $0.90\,c$ dans la même direction donne $\dfrac{1.80\,c}{1.81} \approx 0.994\,c$.
:::

## Intervalle invariant et diagrammes de Minkowski

:::teorema{#intervallo-invariante titolo="Intervalle invariant"}
Dans $S$, deux événements sont séparés par un intervalle de temps $\Delta t$ et une distance $\Delta x$ le long de l’axe $x$, avec $\Delta y = \Delta z = 0$. La quantité
$$
(\Delta s)^2 = (c\, \Delta t)^2 - (\Delta x)^2
$$
est appelé l’**intervalle** entre les événements et a la même valeur dans tous les référentiels inertiels, c’est-à-dire, $(c\, \Delta t')^2 - (\Delta x')^2 = (c\, \Delta t)^2 - (\Delta x)^2$. Cette égalité peut être vérifiée en remplaçant les transformations de Lorentz par les différences de coordonnées. Si le déplacement a aussi des composants le long de $y$ et $z$, soustrayez aussi $(\Delta y)^2$ et $(\Delta z)^2$.

L’intervalle permet de comparer les mesures effectuées par différents observateurs sans écrire les transformations. Par exemple, deux événements avec $\Delta x = 1200\,\mathrm{m}$ et $\Delta t = 5.0\,\mu\mathrm{s}$, de sorte que $c\, \Delta t = 1500\,\mathrm{m}$, ont $(\Delta s)^2 = \left( 1500^2 - 1200^2 \right) \mathrm{m^2} = 8.1 \cdot 10^{5}\,\mathrm{m^2}$. Dans un référentiel $S'$ avec $v = 0.60\,c$, les transformations donnent $\Delta x' = 375\,\mathrm{m}$ et $c\, \Delta t' = 975\,\mathrm{m}$, et en effet $975^2 - 375^2 = 8.1 \cdot 10^{5}$.
:::

:::definizione{#tipi-di-intervallo titolo="Intervalles de genre temps, espace et lumière"}
Le signe de l’intervalle distingue trois cas.

- **Comme dans le temps**, $(\Delta s)^2 > 0$. Un objet se déplaçant plus lentement que la lumière peut être présent aux deux événements. Il y a un référentiel dans lequel les deux événements se produisent au même moment, et leur séparation de temps dans ce référentiel est le temps propre $\Delta t_0 = \dfrac{\Delta s}{c}$.
- **Légère**, $(\Delta s)^2 = 0$. Un signal lumineux émis au premier événement arrive exactement à l’endroit et à l’heure du second.
- **Espace comme**, $(\Delta s)^2 < 0$. Même la lumière ne peut pas voyager d’un événement à l’autre. Il y a un référentiel dans lequel les événements sont simultanés, et dans ce référentiel leur séparation spatiale est $\sqrt{(\Delta x)^2 - (c\, \Delta t)^2}$.

Le type d’intervalle est le même dans tous les référentiels inertiels, car $(\Delta s)^2$ est invariant. Dans l’exemple avec $\Delta x = 1200\,\mathrm{m}$ et $c\, \Delta t = 1500\,\mathrm{m}$, l’intervalle est comme le temps, avec $\Delta s = 900\,\mathrm{m}$, il y a donc une image dans laquelle les deux événements se produisent au même moment un temps $\Delta t_0 = \dfrac{900}{3.00 \cdot 10^{8}}\,\mathrm{s} = 3.0\,\mu\mathrm{s}$ séparé.
:::

:::definizione{#diagramma-minkowski titolo="Diagrammes de Minkowski et lignes d’univers"}
Un **Diagramme de Minkowski** représente les événements dans un référentiel $S$ comme des points dans un plan, la coordonnée $x$ étant tracée horizontalement et la quantité $ct$ étant tracée verticalement, tous deux mesurés dans les mêmes unités. La séquence d’événements qui composent un objet history forme une droite appelée son **worldline**.

- La ligne d’univers d’un objet au repos dans $S$ est une droite verticale.
- Un objet à vitesse constante $v$ a une droite du monde satisfaisant $ct = \dfrac{c}{v}\, x + \text{constante}$. Son angle avec l’axe $ct$ est $\alpha$, où $\tan \alpha = \beta$.
- Un rayon lumineux a une droite inclinée à $45^\circ$, parce que $\beta = 1$.

Les axes du référentiel $S'$ peuvent également être tracés sur le diagramme. L’axe $ct'$ est la ligne d’univers de l’origine $O'$, c’est-à-dire la droite $ct = \dfrac{x}{\beta}$. L’axe $x'$ est constitué des événements pour lesquels $t' = 0$, c’est-à-dire $t = \dfrac{v\, x}{c^2}$, et est la droite $ct = \beta x$. Les deux axes sont symétriques sur la droite de rayons lumineux. Par exemple, à $\beta = 0.5$, l’angle entre l’axe $ct'$ et l’axe $ct$ est d’environ $27^\circ$ parce que $\tan \alpha = 0.5$. Les droites parallèles à l’axe $x'$ relient les événements simultanés dans $S'$ mais se produisent à différents moments dans $S$. Le diagramme illustre ainsi la relativité de la simultanéité.

::grafico{f="2*x;0.5*x" segmenti="0,0,4,4" punti="2,4,pieno,A" xmin=0 xmax=5 ymin=0 ymax=5 uguale=1 nomi="x,ct" etichette="2.15,4.8,ct′;4.3,1.8,x′;3.5,3.85,Lumière" legenda="ct = 2x;ct = 0.5\,x" titolo="Diagramme Minkowski dans le référentiel $S$ montrant les axes du référentiel $S'$ pour $\beta = 0.5$. La droite pointillée à $45^\circ$ est la droite mondiale d’un rayon lumineux, et l’événement $A$ se trouve sur l’axe $ct'$"}

:::

:::definizione{#cono-di-luce titolo="Cônes de lumière et causalité"}
Les deux droites $ct = x$ et $ct = -x$ à travers un événement $O$ sont les droites du monde des rayons lumineux passant par $O$. Ils divisent le diagramme en trois régions. Lorsque les directions $y$ et $z$ sont également prises en compte, ces droites génèrent une surface conique appelée **cône lumineux** de l’événement $O$.

- Les événements satisfaisant $ct > |x|$ forment le **futur** de $O$. Ils sont séparés de $O$ par un intervalle de temps et suivent $O$ dans chaque référentiel inertiel.
- Les événements satisfaisant $ct < -|x|$ forment le **passé** de $O$ et précèdent $O$ dans chaque référentiel inertiel.
- Les événements satisfaisant $|ct| < |x|$ forment la région **ailleurs**. Ils sont séparés de $O$ par un intervalle de temps comparable à celui de l’espace, et leur ordre de temps par rapport à $O$ dépend du référentiel.

Un événement ne peut en causer un autre que si le second se trouve dans l’avenir du premier ou sur son cône lumineux, car un signal ne peut pas voyager plus rapidement que la lumière. L’ordre de cause et d’effet est donc le même pour tous les observateurs. Par exemple, l’événement $B$ avec $x = 3\,\mathrm{m}$ et $ct = 1\,\mathrm{m}$ se trouve dans la région d’origine ailleurs parce que $1 < 3$. Aucun signal émis à l’origine ne peut l’atteindre.

::grafico{f="x;-x" area="4;abs(x);-4;4|-abs(x);-4;-4;4" punti="1,3,pieno,A;3,1,pieno,B;2,2,pieno,C" etichette="-1.1,3.5,futur;-1.1,-3.5,passé;-3.9,0.4,ailleurs;2.3,-0.6,ailleurs" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 nomi="x,ct" legenda="ct = x;ct = -x" titolo="Cône lumineux de l’origine. L’événement $A$ est dans le futur (intervalle temporel), l’événement $B$ est dans l’autre région (espace), et l’événement $C$ est sur le cône (légère)"}

:::

## Paradoxe des jumeaux

:::osservazione{#paradosso-gemelli titolo="Paradoxe des jumeaux"}
Deux jumeaux ont le même âge. Un reste sur Terre. L’autre emmène un vaisseau spatial à une étoile $4.0$ années-lumière, où un **année-lumière** est la distance de la lumière voyage en un an. Le voyageur se déplace à $v = 0.80\,c$ et, en atteignant l’étoile, revient immédiatement à la même vitesse. Le temps et la vitesse du voyage sont mesurés à partir de la Terre, qui est traitée comme un référentiel d’inertie.

- Pour le jumeau sur Terre, le voyage dure $\Delta t = \dfrac{2 \cdot 4.0\,\text{années-lumière}}{0.80\,c} = 10$ ans.
- Le jumeau voyageur est présent au départ, retournement et retour, de sorte que l’horloge du voyageur mesure le temps propre pour chaque jambe. Par dilatation du temps, le temps total pour le voyageur est de $\Delta t_0 = \dfrac{10\ \text{ans}}{\gamma} = 10 \cdot 0.60\ \text{ans} = 6.0$ ans.

À son retour, le jumeau voyageur est donc plus jeune de $4.0$ ans. Le **paradoxe** est issu de l’argument inverse : du point de vue des voyageurs, c’est la Terre qui bouge, de sorte que le jumeau sur Terre pourrait être attendu à vieillir moins.
:::

:::osservazione{#gemelli-spiegazione titolo="Explication par le changement de référentiel"}
Les situations des jumeaux sont asymétriques. Le jumeau sur Terre reste dans le même référentiel inertiel tout au long du voyage. Le jumeau roulant utilise deux référentiels d’inertie différents, l’un sur la jambe extérieure et l’autre sur la jambe de retour. Au virage, le voyageur change de référentiel et connaît une accélération détectable. La formule de dilatation des durées s’applique aux mesures effectuées dans un référentiel inertiel. Le calcul effectué dans le référentiel terrestre donne donc le résultat correct.

On peut représenter la situation par un diagramme de Minkowski dans le référentiel terrestre, avec $x$ et $ct$ en années-lumière. La valeur numérique de $ct$ en années-lumière est égale à celle de $t$ en années. Les droites en tirets relient le retournement aux événements sur Terre que le voyageur considère simultanément avec lui. Dans le référentiel sortant, la droite a la pente $\beta$ et se croise l’axe $ct$ à $ct = 5.0 - 0.80 \cdot 4.0 = 1.8$ années-lumière, correspondant à une période de Terre de $t = 1.8$ ans. Dans le référentiel de retour, il a la pente $-\beta$ et croise l’axe à $t = 5.0 + 3.2 = 8.2$ ans. Chaque jambe dure $3.0$ ans pour le voyageur. Pendant chaque étape, le voyageur considère que l’horloge terrestre fonctionne lentement et calcule qu’elle avance de $\dfrac{3.0\ \text{ans}}{\gamma} = 1.8$ ans. Cependant, lorsque le voyageur change d’images, le temps terrestre considéré simultanément avec les changements de retournement de $1.8$ à $8.2$ ans. En ajoutant ces contributions, $1.8 + 6.4 + 1.8 = 10$ ans, le voyageur obtient le même temps écoulé que celui mesuré sur Terre.

::grafico{linee="0,0 4,5 0,10" segmenti="4,5,0,1.8;4,5,0,8.2" punti="4,5,pieno,G;0,1.8,pieno;0,8.2,pieno;0,10,pieno" etichette="0.2,1.4,1.8;0.2,7.7,8.2;2.35,2.2,aller;2.35,7.9,retour" xmin=-1 xmax=5 ymin=0 ymax=11 nomi="x,ct" legenda=0 titolo="Voyage de la jumelle dans le référentiel terrestre, avec $x$ et $ct$ en années-lumière. Les deux axes utilisent des échelles différentes (une année-lumière sur l’axe $ct$ est tracée plus courte que sur l’axe $x$), de sorte que les droites de monde de la lumière n’apparaissent pas à $45^\circ$. La ligne d’univers de la Terre se confond avec l’axe $ct$. De la sortie de $G$, les droites pointillées atteignent les événements sur Terre simultanément avec $G$ dans les référentiels de retour et de sortie du voyageur."}

L’effet a été vérifié avec des horloges atomiques volant sur des avions et comparé après leur retour avec des horloges qui sont restées au sol, et avec des particules instables après des orbites fermées dans des accélérateurs.
:::
