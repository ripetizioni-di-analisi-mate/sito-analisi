---
titolo: "Pertes de charge linéaires et singulières"
sommario: "Relier le frottement à la paroi d’une conduite en charge à la pente de la ligne d’énergie. Appliquer la formule de Darcy-Weisbach, la loi de Hagen-Poiseuille en régime laminaire, l’équation de Colebrook-White, le diagramme de Moody et les lois de puissance. Calculer les pertes singulières, dont celle de Borda-Carnot."
---

## Perte de charge dans les conduites en charge

Un fluide réel qui s’écoule dans une conduite subit une perte de charge totale. La viscosité et le contact avec la paroi engendrent en effet des contraintes de cisaillement qui dissipent de l’énergie mécanique. Cette section définit les grandeurs qui permettent de mesurer cette perte.

:::richiamo{#bernoulli-fluido-reale titolo="Équation de Bernoulli pour l’écoulement d’un fluide réel"}
Soient $1$ et $2$ deux sections d’un écoulement permanent unidimensionnel de fluide incompressible, la section $2$ se trouvant en aval de la section $1$. En prenant $\alpha = 1$, les charges totales aux deux sections valent
$$
H_1 = z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} ,
\qquad
H_2 = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} ,
$$
et $H_1 = H_2 + \Delta H$, où $\Delta H \geq 0$ est la perte de charge entre les sections. Voir le chapitre sur l’équation de Bernoulli et la charge totale.
:::

:::definizione{#perdita-di-carico titolo="Perte de charge linéaire et pente de la ligne d’énergie"}
**Perte de charge de friction** (ou perte de charge répartie) est la perte de charge totale le long d’un tuyau droit de section transversale constante en raison de la contrainte de cisaillement agissant sur l’ensemble de la paroi. Pour une longueur de tuyau $L$, écrire
$$
\Delta H = J\,L ,
$$
où $J$ est la **pente de la ligne d’énergie**, la perte de charge par unité de longueur du tuyau. Le gradient est sans dimension car il est un rapport de deux longueurs.

Dans un tuyau de section transversale constante, la vitesse moyenne est la même à chaque section. La charge cinétique $\dfrac{v^2}{2g}$ est donc constante, et la ligne d’énergie et hydraulique sont parallèles. Le gradient d’énergie donne la pente des deux droites. Pour un tuyau de longueur $800\,\mathrm{m}$ avec $J = 0.022$, la perte de charge est $\Delta H = 17.6\,\mathrm{m}$.

::schema{nodi="A,0,2;B,14,2" condotte="A-B,0.6" piezometrica="0,4.6 14,3.2" energia="0,5.1 14,3.7" tratteggi="0,4.6 14,4.6" linee="0,-0.6 14,-0.6" etichette="2.6,5.4,ligne d’énergie;8.0,2.95,ligne piézométrique;6.8,1.3,D;5.4,-0.3,plan de référence" quote="14 3.2,14 4.6,ΔH,0.9;A,B,L,1.3" riferimento=0 titolo="Tube à surface constante montrant la perte de charge $\Delta H$ entre les deux sections et le gradient d’énergie $J = \dfrac{\Delta H}{L}$"}
:::

:::osservazione{#perdite-continue-e-localizzate titolo="Pertes de charge linéaires et singulières"}
La perte de charge dans un système de canalisation se produit de deux façons.

- Dans le tuyau droit de section transversale constante, le débit est uniforme et la perte augmente proportionnellement à la distance parcourue. C’est la perte de friction $\Delta H = J L$.
- À l’entrée, un changement de section, de courbure ou de vanne de commande, le débit change de forme, se sépare de la paroi et génère des tourbillons qui dissipent l’énergie sur une courte distance. Ce **perte de charge singulière** est assigné à une seule section.

La perte totale entre deux sections est la somme des pertes de frottement dans les longueurs de tuyaux et des pertes singulières dans les raccords entre eux.
:::

## Contrainte de cisaillement à la paroi

Le gradient d’énergie mesure l’énergie dissipée par unité de poids et de longueur. La contrainte de cisaillement mesure la force tangentielle que la paroi exerce par unité de surface de fluide en contact avec elle. L’équation intégrale de la quantité de mouvement relie les deux quantités.

:::richiamo{#equazione-globale-richiamo titolo="Bilan intégral de quantité de mouvement en régime permanent"}
Considérer un volume de contrôle avec une entrée et une sortie portant un débit constant $Q$. Alors
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} ,
$$
où $\vec{\Pi}_i = p_i A_i \hat{n}_i$ est la force de pression sur les deux sections transversales, dirigée dans le volume de commande, $\vec{G}$ est le poids du fluide à l’intérieur, et $\vec{R}$ est la force que les parois exercent sur le fluide. Voir le chapitre sur l’équation intégrale de la quantité de mouvement.
:::

::::teorema{#sforzo-alla-parete titolo="Cisaillement à la paroi et pente de la ligne d’énergie"}
Considérer un écoulement uniforme dans un conduit avec une surface transversale $A$, un périmètre humide $C$ et un rayon hydraulique $R = \dfrac{A}{C}$. Soit $\tau_0$ indique la contrainte de cisaillement exercée par la paroi sur le fluide, supposée constante autour du périmètre. Alors
$$
\tau_0 = \gamma\,R\,J .
$$
Pour un tube circulaire de diamètre $D$, nous avons $R = \dfrac{D}{4}$, donc $\tau_0 = \dfrac{\gamma D J}{4}$.

Cette relation relie le gradient, qui peut être mesuré à partir de la ligne piézométrique, à la force exercée par le débit sur le tuyau. Pour un tuyau avec $D = 0.25\,\mathrm{m}$ et $J = 0.0088$, il donne $\tau_0 = 9810 \cdot 0.0625 \cdot 0.0088 = 5.40\,\mathrm{Pa}$.

::schema{nodi="A,0,1;B,8,3" condotte="A-B,1.2" pressioni="-0.146 1.582,0.146 0.418,0.7,0.7,p_1;7.854 3.582,8.146 2.418,0.7,0.7,p_2,-1" frecce="2.654,2.282,1.684,2.040,τ_0;2.946,1.118,1.976,0.875,;5.854,3.082,4.884,2.840,;6.146,1.918,5.176,1.675,;2.4,1.6,3.6,1.9,v" forze="5 2.25,0,-1.7,G" etichette="0.25,2.3,1;7.3,1.45,2" linee="-1,-0.7 9.4,-0.7" quote="0.146 0.418,0.146 -0.7,z_1,0.9;8.146 2.418,8.146 -0.7,z_2,-0.9" titolo="Fluide entre les sections $1$ et $2$, montrant les pressions sur les deux sections, le poids $G$ et la contrainte de cisaillement de paroi $\tau_0$"}

:::dimostrazione
En régime uniforme, les flux de quantité de mouvement entrant et sortant sont égaux. La force résultante sur le fluide entre les sections doit donc être nulle.

Prendre comme volume de commande le fluide entre deux sections une distance $\Delta s$ séparée le long de l’axe du tuyau, qui est incliné à l’angle $\theta$ par rapport à l’horizontale. Projecter l’équation intégrale de la quantité de mouvement sur l’axe, en prenant la direction du flux comme positive. Les deux sections ont la même aire $A$ et la même vitesse moyenne $v$, donc $\vec{v}_2 - \vec{v}_1 = \vec{0}$ et le côté gauche disparaît.

Les forces de pression intérieure sur les sections ont des composantes axiaux $p_1 A$ et $-p_2 A$. Le poids $G = \gamma A \Delta s$ agit verticalement, de sorte que son composant axial est $-\gamma A \Delta s \sin\theta$, négatif parce que le flux se déplace vers le haut. La paroi exerce une contrainte de cisaillement $\tau_0$ sur l’aire $C \Delta s$ dans la direction opposée au débit, ce qui donne une contribution de force $-\tau_0 C \Delta s$. L’équation de la quantité de mouvement axiale devient
$$
0 = p_1 A - p_2 A - \gamma A \Delta s \sin\theta - \tau_0\,C\,\Delta s .
$$

Comme $\Delta s \sin\theta = z_2 - z_1$, l’affacturage $\gamma A$ des trois premiers termes donne
$$
\gamma A \left[ \left( z_1 + \frac{p_1}{\gamma} \right) - \left( z_2 + \frac{p_2}{\gamma} \right) \right] = \tau_0\,C\,\Delta s .
$$

Les deux charges de vitesse sont égales. La différence de charge piézométrique correspond donc à la différence de charge totale, à savoir la perte $\Delta H = J \Delta s$. La substitution donne $\gamma A J \Delta s = \tau_0 C \Delta s$, et la division par $C \Delta s$ donne $\tau_0 = \gamma \dfrac{A}{C} J = \gamma R J$.
:::
::::

:::osservazione{#distribuzione-dello-sforzo titolo="Répartition de la contrainte de cisaillement dans une section"}
Appliquer la même balance de force au fluide à l’intérieur d’un cylindre coaxial de rayon $r$ pour trouver la contrainte de cisaillement sur sa surface latérale. Le cylindre a une surface transversale $\pi r^2$ et un périmètre $2\pi r$, d’où un rayon hydraulique $\dfrac{r}{2}$. Ainsi
$$
\tau(r) = \gamma\,\frac{r}{2}\,J = \tau_0\,\frac{2r}{D} .
$$
La contrainte augmente linéairement de zéro à l’axe de la paroi à $\tau_0$. Cette distribution se maintient pour l’écoulement laminaire et turbulent parce que la dérivation n’a pas fait d’hypothèse sur la relation entre la contrainte et la vitesse.
:::

## Équation de Darcy-Weisbach

La relation $\tau_0 = \gamma R J$ seule ne détermine pas le gradient d’énergie, car $\tau_0$ est inconnu. Les mesures de laboratoire montrent que la contrainte de cisaillement de la paroi dans un tuyau est proportionnelle à l’énergie cinétique par unité de volume. Cette observation conduit à l’équation couramment utilisée dans la pratique.

:::definizione{#indice-di-resistenza titolo="Coefficient de frottement de Darcy"}
Le **Coefficient de frottement de Darcy** $\lambda$ est le coefficient sans dimension défini par
$$
\tau_0 = \frac{\lambda}{8}\,\rho\,v^2 ,
$$
où $v$ est la vitesse moyenne à travers la section. Le facteur $\dfrac{1}{8}$ est une convention choisie de sorte que l’équation de Darcy-Weisbach n’a pas de préfacteur numérique. Les mesures montrent que $\lambda$ dépend du nombre de Reynolds et de la rugosité relative de la paroi.
:::

:::richiamo{#numero-di-reynolds titolo="Nombre de Reynolds"}
Pour l’écoulement dans un tuyau circulaire de diamètre $D$ avec vitesse moyenne $v$ et viscosité cinématique liquide $\nu$,
$$
Re = \frac{v\,D}{\nu} .
$$
Le débit est laminaire pour $Re < 2000$ et turbulent pour $Re > 4000$. La plage de transition se situe entre ces valeurs. Voir le chapitre sur la cinématique des fluides et l’équation de continuité.
:::

::::teorema{#darcy-weisbach titolo="Équation de Darcy-Weisbach"}
Considérer un écoulement uniforme dans un tuyau circulaire complet de diamètre $D$ avec une vitesse moyenne $v$ et un facteur de frottement Darcy $\lambda$. Le gradient d’énergie est
$$
J = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} ,
$$
et la perte de charge de friction sur une longueur $L$ est
$$
\Delta H = \lambda\,\frac{L}{D}\,\frac{v^2}{2g} .
$$

Trois facteurs déterminent la perte : la longueur relative $\dfrac{L}{D}$, la charge cinétique $\dfrac{v^2}{2g}$ et le facteur de frottement $\lambda$, qui explique le régime de débit et les propriétés de la paroi. Avec $D = 0.20\,\mathrm{m}$, $L = 800\,\mathrm{m}$, $v = 1.91\,\mathrm{m/s}$ et $\lambda = 0.0239$, le résultat est $\Delta H = 0.0239 \cdot 4000 \cdot 0.186 = 17.8\,\mathrm{m}$.

:::dimostrazione
Equipe les deux expressions pour la contrainte de cisaillement de mur. La relation de cisaillement de mur donne $\tau_0 = \gamma R J$. Pour un tube circulaire $R = \dfrac{D}{4}$, donc $\tau_0 = \gamma \dfrac{D}{4} J$. La définition du facteur de frottement donne $\tau_0 = \dfrac{\lambda}{8}\rho v^2$. L’équation de ces expressions donne
$$
\gamma\,\frac{D}{4}\,J = \frac{\lambda}{8}\,\rho\,v^2 .
$$
Diviser par $\gamma \dfrac{D}{4}$ et utiliser $\gamma = \rho g$ pour obtenir
$$
J = \frac{\lambda\,\rho\,v^2}{8}\cdot\frac{4}{\rho g D} = \lambda\,\frac{1}{D}\,\frac{v^2}{2g} .
$$
Multiplier par $L$ donne la perte de charge sur une longueur $L$ parce que $\Delta H = J L$.
:::
::::

:::osservazione{#dipendenza-di-lambda titolo="De quoi dépend le coefficient de frottement ?"}
Nikuradese a testé systématiquement les tuyaux qui avaient été artificiellement rugissés en collant des grains de sable à leurs parois intérieures. Ses résultats montrent que $\lambda$ dépend de deux groupes sans dimension,
$$
\lambda = \lambda\!\left( Re,\ \frac{\varepsilon}{D} \right) ,
$$
où $\varepsilon$ est la hauteur moyenne des éléments de rugosité de la paroi. Dans l’écoulement laminaire $\lambda$ dépend uniquement du nombre de Reynolds. Dans l’écoulement turbulent, il dépend des deux groupes, mais à des nombres suffisamment élevés de Reynolds, il dépend seulement de la rugosité relative.
:::

## Régime laminaire

Dans l’écoulement laminaire, la loi Newton’s rapporte le stress à la vitesse. La distribution de la vitesse et le facteur de frottement peuvent donc être calculés théoriquement sans coefficients empiriques.

:::richiamo{#legge-di-newton titolo="Loi de Newton pour la viscosité"}
Pour l’écoulement laminaire d’un fluide newtonien, la contrainte de cisaillement entre les couches adjacentes est proportionnelle au gradient de vitesse normal au débit,
$$
\tau = \mu\,\left|\frac{dv}{dr}\right| ,
$$
où $\mu = \rho\,\nu$ est la viscosité dynamique. Voir le chapitre sur les propriétés des fluides et la statique des fluides.
:::

::::teorema{#hagen-poiseuille titolo="Distribution des vitesses et loi de Hagen-Poiseuille"}
Considérer un écoulement laminaire uniforme et stable dans un tuyau circulaire complet de rayon $r_0 = \dfrac{D}{2}$ avec gradient d’énergie $J$ et viscosité dynamique du fluide $\mu$. À la distance $r$ de l’axe, la vitesse est
$$
v(r) = \frac{\gamma\,J}{4\mu}\left( r_0^2 - r^2 \right) ,
$$
Le profil est donc parabolique, avec une vitesse maximale sur l’axe et une vitesse zéro sur la paroi. Le débit et la vitesse moyenne sont
$$
Q = \frac{\pi\,\gamma\,J\,D^4}{128\,\mu} ,
\qquad
v = \frac{\gamma\,J\,D^2}{32\,\mu} = \frac{v_{\max}}{2} .
$$

Le **Droit hagen–pousseille** indique que dans l’écoulement laminaire le débit est proportionnelle au gradient d’énergie et à la quatrième puissance du diamètre. Dans l’écoulement turbulent, le débit augmente approximativement à mesure que la racine carrée du gradient. Le fait de résoudre le gradient donne $J = \dfrac{32\,\nu\,v}{g\,D^2}$, qui peut être utilisé pour trouver la perte de charge pour l’huile qui traverse un tuyau.

::grafico{curve="2*(1-t^2),t,-1,1" linee="0,1 3.2,1;0,-1 3.2,-1" vettori="0,0,2,0,v max;0,0.5,1.5,0.5;0,-0.5,1.5,-0.5;0,0.85,0.555,0.85;0,-0.85,0.555,-0.85" unicolore=1 assi=0 uguale=1 xmin=-0.9 xmax=3.4 ymin=-1.5 ymax=1.5 etichette="2.4,1.15,paroi;-0.85,0.95,r = r₀;-0.85,0,r = 0;-0.85,-1.05,r = r₀" titolo="Écoulement laminaire avec un profil de vitesse parabolique, $v_{\max}$ à l’axe et vitesse zéro à la paroi"}

:::dimostrazione
Écrire la contrainte de cisaillement de deux façons, en utilisant d’abord la distribution dérivée de l’équilibre de force et ensuite la loi de la viscosité de Newton. Intégrer l’équation différentielle résultante.

De la distribution de la contrainte transversale, la contrainte de cisaillement sur un cylindre coaxial de rayon $r$ est de $\tau(r) = \dfrac{\gamma J r}{2}$. La vitesse diminue avec l’augmentation de $r$, de sorte que la loi $\dfrac{dv}{dr} \leq 0$ et Newton, devient $\tau = -\mu\dfrac{dv}{dr}$. L’équation des deux expressions donne
$$
-\mu\,\frac{dv}{dr} = \frac{\gamma\,J\,r}{2}
\qquad\Longrightarrow\qquad
\frac{dv}{dr} = -\frac{\gamma\,J}{2\mu}\,r .
$$

Les variables se séparent, donc l’intégration directe donne
$$
v(r) = -\frac{\gamma\,J}{4\mu}\,r^2 + c .
$$
L’état sans glissement au mur donne $v(r_0) = 0$, donc $c = \dfrac{\gamma J r_0^2}{4\mu}$. La substitution donne le profil parabolique requis, avec son sommet sur la droite centrale et $v_{\max} = \dfrac{\gamma J r_0^2}{4\mu}$.

Intégrer la vitesse sur la section transversale pour obtenir le débit. Un anneau circulaire de rayon $r$ et d’épaisseur $dr$ a une surface $2\pi r\,dr$, donc
$$
Q = \int_0^{r_0} \frac{\gamma J}{4\mu}\left( r_0^2 - r^2 \right) 2\pi r\,dr
= \frac{\pi\gamma J}{2\mu}\left[ \frac{r_0^2 r^2}{2} - \frac{r^4}{4} \right]_0^{r_0}
= \frac{\pi\,\gamma\,J\,r_0^4}{8\mu} .
$$
Comme $r_0 = \dfrac{D}{2}$, nous avons $r_0^4 = \dfrac{D^4}{16}$ et donc $Q = \dfrac{\pi \gamma J D^4}{128\mu}$. La division par l’aire $\dfrac{\pi D^2}{4}$ donne $v = \dfrac{\gamma J D^2}{32\mu}$, la moitié de $v_{\max}$.
:::
::::

::::teorema{#lambda-laminare titolo="Coefficient de frottement en régime laminaire"}
Considérer un écoulement laminaire uniforme dans un tuyau circulaire complet. Alors
$$
\lambda = \frac{64}{Re} .
$$
Dans l’écoulement laminaire, le facteur de frottement dépend uniquement du nombre de Reynolds. Les éléments de rugosité restent immergés dans un fluide immédiatement adjacent à la paroi, de sorte que la rugosité de la paroi n’a aucun effet. Pour $Re = 1061$, le facteur de frottement est $\lambda = 0.0603$, bien plus grand que les valeurs typiques d’écoulement turbulent.

:::dimostrazione
Comparer les deux expressions pour le gradient d’énergie. Écrire la loi Hagen–Poiseille en termes de $J$ et utiliser $\mu = \rho\nu$ et $\gamma = \rho g$ pour obtenir
$$
J = \frac{32\,\nu\,v}{g\,D^2} .
$$
L’équation Darcy-Weisbach donne $J = \lambda\dfrac{1}{D}\dfrac{v^2}{2g}$. Equiter les deux expressions et isoler les rendements $\lambda$
$$
\lambda = \frac{2\,g\,D\,J}{v^2} = \frac{2\,g\,D}{v^2}\cdot\frac{32\,\nu\,v}{g\,D^2} = \frac{64\,\nu}{v\,D} = \frac{64}{Re} .
$$
:::
::::

## Régime turbulent, rugosité, équation de Colebrook-White et diagramme de Moody

Dans un écoulement turbulent, mélanger transporte la quantité de mouvement. La loi de la viscosité de Newton ne peut donc pas déterminer $\lambda$ à elle seule et des corrélations basées sur des mesures sont utilisées.

:::definizione{#scabrezza titolo="Rugosités absolue et relative"}
Le **rugosité absolue** $\varepsilon$ est la hauteur moyenne des éléments de rugosité sur la paroi intérieure, mesurée en millimètres. Le **rugosité relative** est le rapport sans dimension $\dfrac{\varepsilon}{D}$. Les valeurs typiques mesurées dans les tuyaux en service sont $0.002$–$0.02\,\mathrm{mm}$ pour le verre et les plastiques, $0.05$–$0.10\,\mathrm{mm}$ pour l’acier neuf, $0.25$–$0.50\,\mathrm{mm}$ pour la fonte neuve, $1$–$3\,\mathrm{mm}$ pour la fonte fortement incrustée et $0.3$–$3\,\mathrm{mm}$ pour le béton. Un tuyau en fonte avec $\varepsilon = 0.4\,\mathrm{mm}$ et $D = 200\,\mathrm{mm}$ a une rugosité relative $0.002$.
:::

:::osservazione{#colebrook-white titolo="Équation de Colebrook-White"}
Mesures sur tubes commerciaux avec l’équation
$$
\frac{1}{\sqrt{\lambda}} = -2\,\log_{10}\!\left( \frac{2.51}{Re\,\sqrt{\lambda}} + \frac{\varepsilon}{3.71\,D} \right) ,
$$
qui s’applique dans toute la gamme de turbulences, c’est-à-dire pour $Re > 4000$. Il s’agit d’une relation empirique dérivée des mesures. Il les reproduit à quelques pour cent.

Le $\lambda$ inconnu apparaît aux deux membres de l’équation, donc il est trouvé par itération. Choisir une valeur de départ telle que $\lambda = 0.025$, évaluer le côté droit, isoler la nouvelle valeur et répétez jusqu’à ce que les valeurs successives diffèrent de moins que la tolérance spécifiée. Trois ou quatre itérations suffisent.
:::

:::osservazione{#tubi-lisci titolo="Conduites hydrauliquement lisses"}
Lorsque les éléments de rugosité sont petits par rapport à l’épaisseur de la couche de fluide adjacente à la paroi, la rugosité n’affecte pas la résistance et le tuyau est **hydrauliquement lisse**. Dans cette plage, le deuxième terme de l’équation Colebrook–White est négligeable par rapport au premier, ce qui donne la relation Prandtl-Smooth-conduite,
$$
\frac{1}{\sqrt{\lambda}} = 2\,\log_{10}\!\left( Re\,\sqrt{\lambda} \right) - 0.8 ,
$$
dans laquelle $\lambda$ dépend uniquement du numéro Reynolds. Comparer les deux termes en utilisant les données réelles de débit. Si $\dfrac{\varepsilon}{3.71 D}$ est inférieur à un dixième de $\dfrac{2.51}{Re\sqrt{\lambda}}$, le tuyau se comporte comme hydrauliquement lisse.
:::

:::osservazione{#assolutamente-turbolento titolo="Régime turbulent pleinement rugueux"}
Avec l’augmentation du nombre de Reynolds, le terme $\dfrac{2.51}{Re\sqrt{\lambda}}$ devient négligeable par rapport à $\dfrac{\varepsilon}{3.71 D}$ et l’équation Colebrook–White se réduit à la loi Prandtl–Nikuradse,
$$
\frac{1}{\sqrt{\lambda}} = 2\,\log_{10}\!\left( \frac{3.71\,D}{\varepsilon} \right) ,
$$
dans laquelle $\lambda$ ne dépend que de la rugosité relative. Dans ce **régime turbulent pleinement rugueux**, le gradient d’énergie est proportionnel au carré de vitesse. Le groupe $\dfrac{u_*\varepsilon}{\nu}$, avec $u_* = \sqrt{\dfrac{\tau_0}{\rho}} = v\sqrt{\dfrac{\lambda}{8}}$, identifie le régime. Le débit est complètement rugueux pour $\dfrac{u_*\varepsilon}{\nu} > 70$, ou environ $Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D} > 200$. Les conduites d’eau en fonte et en béton fonctionnent presque toujours dans ce régime à leurs vitesses normales, ce qui justifie l’utilisation de formules de lois de puissance.
:::

:::osservazione{#abaco-di-moody titolo="Lecture du diagramme de Moody"}
Le **Diagramme de Moody** trace $\lambda$ contre $Re$ sur les axes logarithmiques, avec une rugosité relative $\dfrac{\varepsilon}{D}$ comme paramètre. Trois régions peuvent être distinguées. La droite pour l’écoulement laminaire suit $\lambda = \dfrac{64}{Re}$ jusqu’à $Re = 2000$. La famille de courbes pour un écoulement turbulent transitoirement brut commence à la courbe de la tige lisse et se sépare de lui à mesure que $Re$ augmente. Dans le régime complètement rugueux, les droites sont horizontales, une pour chaque rugosité relative.

Calculer $Re$ et $\dfrac{\varepsilon}{D}$. Commencez à $Re$ sur l’axe horizontal, montez à la courbe pour la rugosité relative donnée, et lire $\lambda$ de l’axe vertical. La valeur est en accord avec une solution itérative de l’équation Colebrook–White parce que le diagramme trace cette équation.

::grafico{f="1/(1.8*log(6.9/10^x)/log(10))^2;1/(1.8*log(6.9/10^x+0.00023573)/log(10))^2;1/(1.8*log(6.9/10^x+0.000018290)/log(10))^2" xmin=3 xmax=8 ymin=0 ymax=0.07 nomi=",λ" etichette="6.2,0.0265,ε/D = 0.002;6.2,0.0158,ε/D = 0.0002;6.2,0.0075,conduite lisse;6.9,0.0035,log₁₀ Re" titolo="Variation qualitative du facteur de frottement turbulent $\lambda$ avec $Re$ et rugosité relative $\dfrac{\varepsilon}{D}$"}
:::

:::attenzione
La relation turbulente complètement brute ne s’applique que lorsque $Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D} > 200$ est maintenu.

Pour un tuyau en plastique avec $D = 250\,\mathrm{mm}$, $\varepsilon = 0.02\,\mathrm{mm}$ et $Q = 90\,\mathrm{L/s}$, nous obtenons $v = 1.83\,\mathrm{m/s}$, $Re = 4.58 \cdot 10^5$ et $\dfrac{\varepsilon}{D} = 8 \cdot 10^{-5}$. L’équation Colebrook–White donne $\lambda = 0.0144$, alors que la loi Prandtl–Nikuradse donnerait $\lambda = 0.0115$, une erreur de $20\,\%$ dans la perte de charge. L’indicateur de régime est $4.4$, bien en dessous de $200$, de sorte que le tuyau fonctionne dans la gamme de transitions approximatives.
:::

## Lois de puissance pour les calculs d’ingénierie

Dans le régime complètement rugueux, $\lambda$ ne dépend plus du nombre de Reynolds. Le gradient d’énergie peut donc être représenté par des lois de puissance à un seul terme qui simplifient les calculs de conception.

:::definizione{#chezy titolo="Formule de Chézy"}
La **Formule de Chézy** donne la vitesse moyenne d’écoulement uniforme comme suit :
$$
v = \chi\,\sqrt{R\,J} ,
$$
où $R$ est le rayon hydraulique et $\chi$ est le coefficient Chezy, qui a des dimensions de $\mathrm{m^{1/2}/s}$ et augmente à mesure que la paroi devient plus lisse. Comme l’équation utilise le rayon hydraulique plutôt que le diamètre, elle s’applique à la fois aux tuyaux sous pression et aux canaux ouverts.
:::

:::definizione{#gauckler-strickler titolo="Formule de Gauckler-Strickler"}
La **Formule de Gauckler-Strickler** indique comment le coefficient Chezy dépend du rayon hydraulique,
$$
v = k_s\,R^{\frac{2}{3}}\,J^{\frac{1}{2}} ,
$$
où $k_s$, mesuré en $\mathrm{m^{1/3}/s}$, est le coefficient de rugosité. Sa valeur augmente à mesure que le mur devient plus lisse. Les valeurs mesurées typiques pour les tuyaux et les canaux en service sont $120$ pour les plastiques, $100$–$110$ pour l’acier, $90$–$100$ pour la fonte neuve, $70$–$80$ pour la fonte après des années de service, $75$–$85$ pour le béton fini et $60$–$70$ pour le béton brut. Le coefficient de Manning, $n$, couramment utilisé dans les références de langue anglaise, est la réciproque de $k_s$.

La solution du gradient d’énergie donne la forme habituelle
$$
J = \frac{v^2}{k_s^2\,R^{\frac{4}{3}}} ,
$$
qui donne la perte directement sans itération. Pour un tuyau en béton avec $D = 0.40\,\mathrm{m}$, $k_s = 80\,\mathrm{m^{1/3}/s}$ et $Q = 120\,\mathrm{L/s}$, les résultats sont $v = 0.955\,\mathrm{m/s}$, $R = 0.10\,\mathrm{m}$ et $J = 0.00307$.
:::

:::osservazione{#legame-monomie-lambda titolo="Lien avec le coefficient de frottement de Darcy"}
La loi de puissance et l’équation de Darcy–Weisbach décrivent la même pente de la ligne d’énergie. Leurs coefficients sont donc liés. L’équation $v = \chi\sqrt{RJ}$ et $J = \lambda\dfrac{1}{4R}\dfrac{v^2}{2g}$, avec celle exprimée par $D = 4R$, donne
$$
\chi = \sqrt{\frac{8g}{\lambda}} ,
\qquad
\chi = k_s\,R^{\frac{1}{6}} .
$$
Cette comparaison établit l’endroit où les lois sur la puissance s’appliquent. Le coefficient $\chi$ dépend uniquement de la rugosité, de sorte que les formules s’appliquent lorsque $\lambda$ est indépendant du nombre de Reynolds, à savoir dans un écoulement turbulent complètement rugueux. Dans l’exemple précédent, $\lambda = 0.0264$ donne $\chi = 54.5\,\mathrm{m^{1/2}/s}$, et $k_s R^{\frac{1}{6}} = 80 \cdot 0.681 = 54.5\,\mathrm{m^{1/2}/s}$.
:::

## Pertes de charge singulières

Lorsque le débit change de direction ou de section transversale, la séparation de la paroi génère des tourbillons qui dissipent l’énergie sur une courte distance. La perte de charge résultante est exprimée en fraction de la charge cinétique.

:::definizione{#perdita-localizzata titolo="Coefficient de perte de charge singulière"}
Le **perte de charge singulière** en raison d’un raccord est écrit
$$
\Delta H_{\mathrm{loc}} = \xi\,\frac{v^2}{2g} ,
$$
où $\xi$ est un coefficient sans dimension déterminé par la géométrie du raccord et $v$ est la vitesse à une section spécifiée, généralement en aval du raccord. La valeur de $v$ à laquelle $\xi$ se réfère doit être indiquée car le produit $\xi\dfrac{v^2}{2g}$ change si la section de référence change.
:::

::::teorema{#borda titolo="Perte de Borda-Carnot dans un élargissement brusque"}
Considérer un tuyau horizontal qui s’étend brusquement de l’aire $A_1$ à l’aire $A_2 > A_1$ et transporte le débit $Q$ avec les vitesses moyennes $v_1 = \dfrac{Q}{A_1}$ et $v_2 = \dfrac{Q}{A_2}$. Supposons une distribution de pression hydrostatique à l’entrée de la section agrandie, la valeur $p_1$ agissant sur l’aire $A_2$. La perte de charge est alors
$$
\Delta H = \frac{(v_1 - v_2)^2}{2g} .
$$

En termes de vitesse en amont, le **Borda–Perte de pas de carbone** a le coefficient $\xi = \left( 1 - \dfrac{A_1}{A_2} \right)^2$. Pour $A_2 \to \infty$, correspondant à un tuyau qui se déverse dans un réservoir, $\xi = 1$. La charge cinétique entière est perdue.

::schema{nodi="A,0,2,-;B,4,2,-;C,10,2,-" condotte="A-B,1;B-C,2" tratteggi="4.2,0.9 4.2,3.1;8.6,0.9 8.6,3.1" pressioni="4.2 1,4.2 3,0.8,0.8,p_1;8.6 3,8.6 1,0.8,0.8,p_2" frecce="1.0,2,2.2,2,v_1;6.0,2,7.2,2,v_2" etichette="4.2,3.45,1;8.6,3.45,2;5.9,2.72,la recirculation" riferimento=0 titolo="Extension soudaine avec un volume de commande s’étendant de la section $1$, immédiatement en aval de l’étape, à la section $2$, où le débit est réattaché à la paroi"}

:::dimostrazione
Utiliser l’équation intégrale de la quantité de mouvement pour obtenir la différence de pression, que l’équation Bernoulli, seule, ne peut déterminer en présence de friction. Ensuite, remplacez cette différence de pression dans le bilan de la charge.

Prendre le tuyau entre la section $1$, immédiatement en aval de l’étape, et la section $2$, où le débit a été réattaché, comme volume de commande. Projecter l’équation de la quantité de mouvement sur l’axe dans la direction du flux. Le poids agit verticalement et n’a pas de composant axial. Le mur est parallèle à l’axe et la portée est courte, donc le cisaillement du mur est négligé. Les forces de pression sur les sections sont de $p_1 A_2$ et $-p_2 A_2$ parce que la pression supposée $p_1$ agit sur l’aire $A_2$. Cela donne
$$
\rho\,Q\,(v_2 - v_1) = p_1 A_2 - p_2 A_2 .
$$

Substituer $Q = A_2 v_2$ et diviser par $A_2$ pour obtenir
$$
\rho\,v_2\,(v_2 - v_1) = p_1 - p_2
\qquad\Longrightarrow\qquad
\frac{p_1 - p_2}{\gamma} = \frac{v_2\,(v_2 - v_1)}{g} .
$$

L’application de l’équation de Bernoulli, pour l’écoulement réel entre les mêmes deux sections du tuyau horizontal donne
$$
\Delta H = \frac{p_1 - p_2}{\gamma} + \frac{v_1^2 - v_2^2}{2g} .
$$

Remplacer la différence de pression qui vient de se trouver et mettre les termes sur un dénominateur commun :
$$
\Delta H = \frac{2\,v_2^2 - 2\,v_1 v_2 + v_1^2 - v_2^2}{2g} = \frac{v_1^2 - 2\,v_1 v_2 + v_2^2}{2g} = \frac{(v_1 - v_2)^2}{2g} .
$$

Le résultat est positif pour $v_1 \neq v_2$, comme l’exige la deuxième loi de la thermodynamique.
:::
::::

:::osservazione{#restringimento titolo="Rétrécissement brusque et section contractée"}
Lorsqu’un tuyau se contracte, le débit ne remplit pas immédiatement le tuyau le plus petit en aval. Elle se sépare au bord et se contracte à la section $c$, de l’aire $A_c = C_c A_2$, où $C_c \approx 0.6$–$0.65$ est le coefficient de contraction. Le flux s’accélère en amont de la section contractuelle et y dissipe peu d’énergie. La perte survient lors de l’expansion subséquente de la section $A_c$ à la section $A_2$. Appliquer la perte Borda–Carnot entre les sections avec $v_c = \dfrac{v_2}{C_c}$ donne
$$
\Delta H = \frac{(v_c - v_2)^2}{2g} = \left( \frac{1}{C_c} - 1 \right)^2 \frac{v_2^2}{2g} ,
$$
ou $\xi \approx 0.3$–$0.45$ en fonction de la vitesse en aval.

::schema{nodi="A,0,2,-;B,5,2,-;C,11,2,-" condotte="A-B,2;B-C,1" tratteggi="5,2.5 5.9,2.39 7.0,2.39 8.3,2.5;5,1.5 5.9,1.61 7.0,1.61 8.3,1.5" frecce="1.6,2,2.8,2,v_1;9.2,2,10.4,2,v_2" etichette="6.5,3.25,section contractée;6.45,1.15,c" riferimento=0 titolo="rétrécissement brusque : le débit se contracte à la section $c$ puis s’étend, perdant la charge pendant l’expansion"}
:::

:::osservazione{#imbocco-e-sbocco titolo="Entrées et sorties de conduites"}
L’entrée d’un tuyau d’un réservoir est un rétrécissement brusque de l’aire du réservoir vers l’aire du tuyau. Les mesures donnent $\xi = 0.5$ pour un bord tranchant et $\xi \approx 0.05$ pour une entrée arrondie, où le débit reste attaché. Une sortie dans un réservoir est un élargissement brusque avec $A_2 \to \infty$, donc $\xi = 1$ en fonction de la vitesse du tuyau. Pour deux réservoirs aux altitudes $z_m$ et $z_v$, l’équation de Bernoulli, entre les surfaces libres donne
$$
z_m - z_v = \left( \lambda\,\frac{L}{D} + \sum_i \xi_i \right)\frac{v^2}{2g} ,
$$
parce que la vitesse dans chaque réservoir est nulle et que les deux surfaces libres ont une pression de manomètre nulle.

::schema{nodi="A,1,5.2,-;B,1,1,-;C,10,1,-;D,10,3.2,-" condotte="A-B-C-D,0.4" acqua="-1.6,4.6 1.6,4.6 1.6,6.8 -1.6,6.8;8.6,2.8 11.8,2.8 11.8,4.4 8.6,4.4" pelo="-1.6,1.6,6.8,;8.6,11.8,4.4," solidi="-2.4,0.0 12.6,0.0 12.6,0.4 -2.4,0.4" linee="-1.6,7.2 -1.6,4.6 1.6,4.6 1.6,7.2;8.6,4.8 8.6,2.8 11.8,2.8 11.8,4.8" etichette="3.0,4.9,entrée;2.1,1.5,coude;8.1,1.5,coude;5.2,1.5,vanne à opercule;7.2,3.3,sortie" riferimento=0 titolo="Conduite entre deux réservoirs avec pertes linéaires dans les tronçons rectilignes et pertes singulières à l’entrée, dans les deux coudes, à la vanne et à la sortie"}
:::

:::osservazione{#coefficienti-xi titolo="Valeurs usuelles des coefficients de perte de charge singulière"}
Les coefficients de perte d’ajustement sont mesurés en laboratoire et dépendent de la géométrie et de la fabrication de chaque raccord. Les catalogues des fabricants donnent des valeurs pour les accessoires commerciaux. Les valeurs typiques basées sur la vitesse du tuyau sont :

- entrée $0.5$, entrée arrondie $0.05$, entrée en réentrant $1.0$ ;
- sortie dans un réservoir $1.0$ ;
- à long rayon $90^\circ$ virage $0.15$–$0.25$, à court rayon $90^\circ$ virage $0.30$–$0.40$, coude aigu $1.1$ ;
- vanne à portail entièrement ouverte $0.1$–$0.2$, vanne à portail semi-ouverte $5$–$6$ ;
- Vanne papillon entièrement ouverte $0.3$, soupape de contrôle $2$–$3$ ;
- tee, écoulez à travers la branche latérale $1.0$.

La vanne de vanne illustre la régulation du débit. La fermeture augmente $\xi$ et donc la perte de charge, de sorte que le débit diminue pour la même charge disponible.
:::

## Longueur équivalente et part relative des pertes de charge

Pour comparer les frottements et les pertes singulières, les exprimer dans les mêmes unités.

:::definizione{#lunghezza-equivalente titolo="Longueur équivalente"}
La **longueur équivalente** d’un raccord est la longueur du tuyau droit du même diamètre qui produit la même perte de charge. Le paramètre $\xi\dfrac{v^2}{2g} = \lambda\dfrac{L_{\mathrm{eq}}}{D}\dfrac{v^2}{2g}$ donne
$$
L_{\mathrm{eq}} = \xi\,\frac{D}{\lambda} .
$$
L’ajout des longueurs équivalentes de tous les raccords à la longueur physique du tuyau donne un tuyau droit avec la même perte de charge que le système réel. L’équation Darcy-Weisbach suffit alors pour le calcul. Pour $D = 0.20\,\mathrm{m}$, $\lambda = 0.022$, et une vanne de vanne avec $\xi = 0.2$, la longueur équivalente est $L_{\mathrm{eq}} = 1.82\,\mathrm{m}$, environ $9$ diamètres de tuyaux.
:::

:::osservazione{#peso-delle-perdite titolo="Part respective des pertes linéaires et singulières"}
L’expression $\left( \lambda\dfrac{L}{D} + \sum_i \xi_i \right)\dfrac{v^2}{2g}$ donne le rapport entre les deux types de perte. La contribution de friction avec $\lambda\dfrac{L}{D}$ et la contribution de perte singulière avec $\sum_i \xi_i$, de sorte que leur importance relative dépend seulement de $\dfrac{L}{D}$.

Pour un tuyau avec $D = 0.15\,\mathrm{m}$, $\lambda = 0.024$ et $\sum \xi_i = 2.2$, le rapport est $\lambda\dfrac{L}{D} = 3.2$ pour $L = 20\,\mathrm{m}$, et les pertes mineures représentent $41\,\%$ du total. Pour le ratio $\lambda\dfrac{L}{D} = 80$ à $L = 500\,\mathrm{m}$, leur part tombe à $2.7\,\%$. Dans le secteur de transmission, des milliers de diamètres de longueur, des pertes mineures sont négligées et les tuyaux sont traités comme *conduites longues*. Dans les canalisations, les stations de pompage et les centrales électriques, les deux types de pertes sont de taille comparable et les deux doivent être calculés. Voir le chapitre sur les longs tuyaux et les systèmes de pompage pour le modèle à long tuyau.

::schema{nodi="A,0,1,-;B,13,1,-" condotte="A-B,0.5" energia="0,5.4 2,5.06 2,4.46 7,3.61 7,3.26 13,2.24" piezometrica="0,4.9 2,4.56 2,3.96 7,3.11 7,2.76 13,1.74" tratteggi="2,1.3 2,3.9;7,1.3 7,2.7" etichette="3.4,5.55,ligne d’énergie;10.4,1.55,ligne piézométrique;2.0,0.35,coude;7.0,0.35,vanne à opercule" riferimento=0 titolo="Lignes de charge d’une conduite de diamètre constant. Les pertes linéaires se traduisent par des pentes et les pertes singulières par des chutes verticales"}
:::

:::esempio{titolo="Comparaison des deux types de pertes dans une conduite courte"}
Un tuyau en fonte avec $D = 150\,\mathrm{mm}$ et longueur $60\,\mathrm{m}$ porte $Q = 30\,\mathrm{L/s}$. Il a une entrée à tranchant tranchant, deux virages $90^\circ$ avec $\xi = 0.25$, une vanne à portail ouvert avec $\xi = 0.15$, et une sortie dans un réservoir. La vitesse est de $v = \dfrac{0.030}{0.01767} = 1.70\,\mathrm{m/s}$ et la charge cinétique est de $\dfrac{v^2}{2g} = 0.147\,\mathrm{m}$.

Les coefficients de perte sont de $\sum \xi_i = 0.5 + 0.25 + 0.25 + 0.15 + 1 = 2.15$, donc $\Delta H_{\mathrm{loc}} = 2.15 \cdot 0.147 = 0.316\,\mathrm{m}$. Avec $\varepsilon = 0.1\,\mathrm{mm}$, nous obtenons $Re = 2.55 \cdot 10^5$ et $\lambda = 0.0193$, donc $\Delta H_{\mathrm{cont}} = 0.0193 \cdot 400 \cdot 0.147 = 1.13\,\mathrm{m}$. La perte totale de la charge est de $1.45\,\mathrm{m}$, dont les pertes mineures représentent $22\,\%$. Dans une conduite de quatre cents diamètres, les négliger changerait le résultat de plus d’un cinquième.
:::
