---
titolo: "Plaques planes et flexion des plaques"
sommario: "S’appuyer sur le plan moyen de la plaque pour distinguer les efforts de membrane des effets de flexion. Calculer les déplacements, les moments et les efforts tranchants à l’aide du modèle de Kirchhoff-Love."
---

## Plan moyen et comportement en membrane

:::definizione{#piano-medio titolo="Plan moyen et épaisseur"}
Une plaque plane a deux dimensions dans son plan, notées $a$ et $b$, et une épaisseur $h$. Les coordonnées $x$ et $y$ repèrent les points du plan moyen, à partir duquel on mesure la coordonnée $z$. Pour une plaque horizontale, orienter l’axe des $z$ vers le bas. Les deux faces se trouvent donc en $-\dfrac h2$ et $\dfrac h2$. Le plan moyen fournit une surface de référence commune pour les forces internes transmises par toutes les fibres d’une section transversale.

::struttura{poligoni="0,0 6,0 6,3.6 0,3.6" frecce="0,0,2.1,0,x;0,0,0,1.8,y" quote="0 0,6 0,a;6 3.6,6 0,b" riferimento=0 titolo="Vue en plan de la surface moyenne de dimensions a et b"}

::struttura{poligoni="0,-0.55 6,-0.55 6,0.55 0,0.55" tratteggi="0,0 6,0" quote="6 -0.55,6 0.55,h" frecce="0,0,2.4,0,x;0,0,0,-1.25,z" riferimento=0 titolo="Section avec x avec le plan moyen en pointillé et z positif vers le bas"}
:::

:::definizione{#risultanti-membranali titolo="Résultantes des efforts de membrane"}
Lorsque les charges agissent dans le plan moyen, une description bidimensionnelle peut être basée sur la **force membranaire résultant**. Soient $N_x$ et $N_y$ indiquer les résultats normaux et $N_{xy}$ le résultat de cisaillement par unité de longueur de coupe. Par exemple, $\sigma_x$ est la contrainte normale dans la direction $x$, et $\tau_{xy}$ est la contrainte de cisaillement sur les faces normales à $x$ et $y$. Les résultats sont obtenus en intégrant à travers l’épaisseur.
$$
N_x=\int_{-\frac{h}{2}}^{\frac{h}{2}}\sigma_x\,\mathrm dz,
\qquad
N_{xy}=\int_{-\frac{h}{2}}^{\frac{h}{2}}\tau_{xy}\,\mathrm dz.
$$
L’intégrale correspondante de $\sigma_y$ donne $N_y$. Les unités sont de force par unité de longueur. Une contrainte constante de $25\,\mathrm{MPa}$ dans une plaque d’épaisseur $8\,\mathrm{mm}$ donne $N_x=200\,\mathrm{N/mm}$, ou $200\,\mathrm{kN/m}$. Une coupe d’un demi-mètre de long transmet donc une force normale totale de $100\,\mathrm{kN}$ si la contrainte reste constante le long de la coupe.

::struttura{poligoni="0,0 6,0 6,3.4 0,3.4" frecce="0,0,2,0,x;0,0,0,1.7,y;0,1.7,-1.1,1.7,N_x;6,1.7,7.1,1.7,N_x" riferimento=0 titolo="Traction dans le plan avec une force normale résultant par unité de longueur"}
:::

:::osservazione{titolo="Efforts de membrane et moments fléchissants"}
Un uniforme de contrainte normale à travers l’épaisseur produit une force membranaire. Son moment par rapport au plan moyen est nul car l’intégrande $z\sigma_x$ est impair en $z$. Une distribution de contrainte proportionnelle à $z$ n’a aucun résultat car $\sigma_x$ est impair. Il produit cependant un moment parce que $z\sigma_x$ est proportionnel à $z^2$. Pour un matériau homogène, linéairement élastique avec épaisseur symétrique autour du plan moyen, les deux distributions peuvent être superposées. La première représente la réponse dans le plan et la seconde la réponse en flexion.
:::

:::osservazione{titolo="Équilibre d’une plaque dans son plan"}
Dans une plaque soumise uniquement à une charge dans le plan, un élément rectangulaire transmet des forces normales et tangentielles le long de ses bords. Laisser les forces $f_x$ et $f_y$ indiquer les forces appliquées dans les directions $x$ et $y$ par unité de surface du plan moyen. L’équilibre de la force dans chaque direction donne
$$
\begin{aligned}
\partial_xN_x+\partial_yN_{xy}+f_x&=0,\\[6pt]
\partial_xN_{xy}+\partial_yN_y+f_y&=0.
\end{aligned}
$$
La première équation inclut la variation de $N_{xy}$ dans la direction $y$ car une section normale à $y$ peut transmettre une force le long de $x$. Si le panneau est en traction uniforme, $N_x$ est constant et les autres résultats peuvent être nuls. Sans forces distribuées, les dérivées disparaissent, satisfaisant l’équilibre local. Les forces prescrites doivent encore être imposées le long des bords chargés. Sur les bords parallèles à $x$, le $N_x$ résultant seul ne produit aucune traction normale. Ce champ de contrainte peut donc représenter un panneau avec des bords longitudinaux libres. L’équilibre du plan moyen ne détermine pas à lui seul la déformation. On déduit les déformations de la loi de comportement élastique et des conditions imposées aux déplacements dans le plan.
:::

:::esempio{titolo="Face inférieure d’un tablier de pont en béton"}
La vue de dessous montre une surface s’étendant dans deux directions dans le plan. Si les deux directions participent à la flexion, le modèle de plaque utilise un déplacement transversal qui dépend de deux coordonnées. L’arrangement d’appui détermine les conditions de la frontière.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/sottoponte-tolosa.webp" alt="En dessous du Pont Saint-Pierre à Toulouse, montrant la surface inférieure du pont" width="1280" height="988" loading="lazy" decoding="async"><figcaption>Sous-face du tablier d’un pont en béton. Photographie redimensionnée de <a href="https://commons.wikimedia.org/wiki/File:Pont-Saint-Pierre_-_Toulouse_-Sous-face_du_tablier_en_b%C3%A9ton.jpg">Archaeodontosaurus</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption></figure>
:::

## Hypothèses de Kirchhoff-Love

:::definizione{#kirchhoff-love titolo="Cinématique des plaques minces"}
La théorie **Kirchhoff–Amour** décrit la flexion d’une mince plaque à petites pentes. Les droites initialement normales au milieu du plan demeurent droites et normales au milieu déformé. Le déplacement transversal $w(x,y)$ est positif vers le bas et est supposé constant sur chacune de ces droites. Soient $u_0(x,y)$ et $v_0(x,y)$ indiquent les déplacements du plan moyen dans les directions $x$ et $y$. Le modèle linéarisé donne
$$
u(x,y,z)=u_0(x,y)-z\,w_{,x}(x,y),
\qquad
v(x,y,z)=v_0(x,y)-z\,w_{,y}(x,y).
$$
La notation $w_{,x}$ indique une différenciation par rapport à $x$. À une distance $z$ du plan moyen, la rotation de la normale produit donc un déplacement dans le plan proportionnel à cette distance. Une partie de la plaque avec pente constante tourne sans développer de déformation de flexion. Lorsque la pente varie de point en point, certaines fibres s’allongent et d’autres s’écourtent.

::struttura{tratteggi="1.5,-0.4 1.5,0.4;4.5,-0.4 4.5,0.4" frecce="0,0,2,0,x;0,0,0,-1.2,z" linee="0,0 6,0;0,-0.7 1,-0.76 2,-0.93 3,-1.05 4,-0.93 5,-0.76 6,-0.7;1.42,-1.29 1.58,-0.39;4.58,-1.29 4.42,-0.39" etichette="3,0.15,Plan moyen;3,-1.45,surface déformée" riferimento=0 titolo="Normales jusqu’au milieu de la surface avant et après la rotation en une section"}
:::

:::osservazione{titolo="Déformation proportionnelle à la distance au plan moyen"}
Considérer la flexion seule, avec $u_0=v_0=0$. La déformation normale dans la direction $x$ est $\varepsilon_x=\partial_x u=-z\,w_{,xx}$. De même, $\varepsilon_y=-z\,w_{,yy}$. La déformation de cisaillement dans le plan est la somme de deux dérivées et donc égale $\gamma_{xy}=\partial_y u+\partial_x v=-2z\,w_{,xy}$. La dérivée mixte mesure le changement de pente le long de $x$ lorsque le point d’observation se déplace dans la direction $y$. Il apparaît donc deux fois dans la déformation de cisaillement technique, une fois dans chaque direction.

L’hypothèse des normales implique une déformation de cisaillement transversale nulle dans la cinématique adoptée. Les résultats de cisaillement transversal $Q_x$ et $Q_y$ peuvent néanmoins être trouvés à partir de l’équilibre moment. Le modèle néglige leur contribution à la flèche. Une plaque relativement épaisse, ou une région très proche d’une charge ponctuelle, peut nécessiter un modèle qui comprend une déformation transversale du cisaillement.
:::

## Rigidité de la plaque et moments résultants

::::teorema{#rigidezza-flessionale titolo="Rigidité en flexion d’une plaque isotrope"}
Considérer une plaque homogène, isotrope, linéairement élastique d’épaisseur constante. Soit $E$ Young, le module et le coefficient de Poisson, $\nu$. En vertu de la loi constitutive de la contrainte plane, le **rigidité flexurale** est
$$
D=\frac{Eh^3}{12(1-\nu^2)}.
$$
Puisque $E$ est mesuré en pascals et $h^3$ en mètres cubes, $D$ est mesuré en newton-mètres. Pour le même matériau, le doublement $h$ multiplie $D$ par huit. Une erreur de conversion dans l’épaisseur est donc cubique dans le calcul.

:::dimostrazione
Sous la contrainte plane, $\sigma_x=\dfrac{E}{1-\nu^2}(\varepsilon_x+\nu\varepsilon_y)$. La substitution des déformations de flexion pure donne une contrainte qui varie linéairement avec $z$. Pour obtenir le moment de la contrainte autour du plan moyen, multipliez par $z$ et intégrez.
$$
\begin{aligned}
\int_{-\frac{h}{2}}^{\frac{h}{2}} z\sigma_x\,\mathrm dz
&=-\frac{E}{1-\nu^2}
   \bigl(w_{,xx}+\nu w_{,yy}\bigr)
   \int_{-\frac{h}{2}}^{\frac{h}{2}}z^2\,\mathrm dz\\[6pt]
&=-\frac{Eh^3}{12(1-\nu^2)}
   \bigl(w_{,xx}+\nu w_{,yy}\bigr).
\end{aligned}
$$
Le facteur commun qui multiplie les courbures est $D$. Le terme en $\nu w_{,yy}$ subsiste car la déformation normale suivant $y$ contribue aussi à la contrainte suivant $x$.
:::
::::

:::definizione{#momenti-piastra titolo="Moments par unité de longueur"}
Soient $M_x$ et $M_y$ indiquent les moments obtenus en intégrant $z\sigma_x$ et $z\sigma_y$ à travers l’épaisseur. Soit $M_{xy}$ indique le moment obtenu en intégrant $z\tau_{xy}$. Avec $z$ positif vers le bas, la loi du moment-courvature est
$$
\begin{aligned}
M_x&=-D(w_{,xx}+\nu w_{,yy}),\\[6pt]
M_y&=-D(w_{,yy}+\nu w_{,xx}),\\[6pt]
M_{xy}&=-D(1-\nu)w_{,xy}.
\end{aligned}
$$
La troisième relation utilise le module de cisaillement $G=\dfrac{E}{2(1+\nu)}$ et la déformation de cisaillement $-2z\,w_{,xy}$ de génie. La multiplication par $G$ absorbe le facteur de deux. Les résultats du moment de la plaque sont mesurés en newtons ou newton-mètres par mètre de bord. Si une coupe de longueur $2\,\mathrm{m}$ porte un $M_x=6\,\mathrm{kN}$ uniforme, le moment total transmis à travers elle est $12\,\mathrm{kN\,m}$.

::struttura{poligoni="0,0 6,0 6,3.4 0,3.4" tratteggi="3,0 3,3.4" frecce="0,0,1.8,0,x;0,0,0,1.6,y;3,1.7,4.2,1.7,n" etichette="3,3.75,coupe normale à x" riferimento=0 titolo="Couper à travers le plan moyen normal à x, sur lequel M_x et M_xy sont définis"}
:::

:::esempio{titolo="Moment fléchissant dans une direction de courbure nulle"}
Une plaque contrainte à plier cylindriquement satisfait $w_{,yy}=w_{,xy}=0$. Si $w_{,xx}=-0.003\,\mathrm{m^{-1}}$, $D=5\,\mathrm{MN\,m}$ et $\nu=0.2$ au moment considéré, alors $M_x=15\,\mathrm{kN}$. En outre, $M_y=\nu M_x=3\,\mathrm{kN}$. Le moment quadratique est la réponse constitutive nécessaire pour maintenir la courbure zéro le long de $y$. Si le bord longitudinal était libre, ce champ de flexion cylindrique pourrait être incompatible avec le moment zéro requis à ce bord.
:::

:::esempio{titolo="Flexion avec courbure transversale de signe opposé"}
Supposons que la plaque soit libre de courber le long de $y$ et que le moment où $M_y$ disparaît sur une région. Si le moment fléchissant dans la direction $x$ produit une courbure $w_{,xx}=-0.004\,\mathrm{m^{-1}}$ et $\nu=\dfrac14$, alors l’état $M_y=0$ implique $w_{,yy}=-\nu w_{,xx}=0.001\,\mathrm{m^{-1}}$. Les deux courbures ont des signes opposés. Pour $D=6\,\mathrm{MN\,m}$, cela donne $M_x=22.5\,\mathrm{kN}$. Si la courbure transversale était empêchée au même point, on obtiendrait $M_x=24\,\mathrm{kN}$ et un moment $M_y=6\,\mathrm{kN}$ apparaîtrait. Les deux valeurs correspondent à des conditions cinématiques différentes. La flexion cylindrique est donc une hypothèse de modélisation qui doit être compatible avec les liaisons.
:::

:::osservazione{titolo="Calcul des contraintes aux fibres extrêmes"}
En flexion pure, si la contrainte normale varie linéairement à travers l’épaisseur, écrivez $\sigma_x(z)=k_x z$. La définition du moment donne $k_x=\dfrac{12M_x}{h^3}$. À la face avec une coordination positive de l’épaisseur, la contrainte est donc $\sigma_x(\dfrac h2)=\dfrac{6M_x}{h^2}$. Sur le face opposée, il a le signe opposé. Pour $h=0.12\,\mathrm m$ et $M_x=12\,\mathrm{kN}$, la face inférieure est en traction avec la contrainte $\sigma_x=5\,\mathrm{MPa}$. Si un résultat membranaire uniforme est également présent le long de cette coupe, il ajoute $\dfrac{N_x}{h}$ à la contrainte à chaque face. Une contrainte de traction moyenne peut alors réduire la compression au niveau du dessus ou du lieu où la face est en traction. Cela distingue la contribution de la contrainte moyenne de celle du gradient de contrainte à travers l’épaisseur.
:::

## Équilibre transversal et efforts tranchants

::::teorema{#tagli-equilibrio titolo="Équilibre des moments et des forces"}
Soit $q(x,y)$ la charge transversale par unité de surface, positive vers le bas. Laisser les résultats de cisaillement $Q_x$ et $Q_y$ par unité de longueur sur les sections normales à $x$ et $y$, respectivement. Dans une région aux champs différents et sans couples répartis,
$$
\begin{aligned}
Q_x&=\partial_x M_x+\partial_y M_{xy},\\[6pt]
Q_y&=\partial_x M_{xy}+\partial_y M_y,\\[6pt]
\partial_x Q_x+\partial_y Q_y+q&=0.
\end{aligned}
$$
Le cisaillement dans la direction $x$ dépend donc à la fois de la façon dont $M_x$ varie dans la direction $x$ et de la façon dont le moment de torsion $M_{xy}$ varie dans la direction $y$. En général, la pente d’un diagramme à un moment ne représente qu’une partie de l’état d’équilibre.

:::dimostrazione
Isoler un rectangle infinitésimal avec les côtés $\mathrm dx$ et $\mathrm dy$. La différence entre les moments transmis sur les faces normales à $x$, divisé par l’aire, tend vers $\partial_x M_x$. La variation des moments de torsion sur les faces normaux à $y$ donne la deuxième contribution. L’équilibre des moments donne la première expression de cisaillement, et prendre des moments dans la direction orthogonale donne la seconde. L’équilibre de force inverse ajoute les différences de cisaillement sur les deux paires de faces à la force $q\,\mathrm dx\,\mathrm dy$. La division par l’aire et la prise de la limite donne la dernière équation.
:::
::::

:::teorema{#equazione-piastra titolo="Équation biharmonique des plaques"}
Soit $D$ constant et $w$ quatre fois différentiable sur la région considérée. Substituer les relations moment-courbure dans l’équation d’équilibre donne
$$
D\bigl(w_{,xxxx}+2w_{,xxyy}+w_{,yyyy}\bigr)=q.
$$
Les deux termes dérivées mixtes apparaissent lorsque les contributions de $M_{xy}$ sont ajoutées aux dérivées des autres moments. Si $\Delta w=w_{,xx}+w_{,yy}$ indique la laplacienne, l’équation devient $D\Delta^2 w=q$. Cette forme montre que la flexion dans les deux directions est couplée même lorsque le matériau a des propriétés identiques dans toutes les directions.

::struttura{poligoni="0,0 5,0 5,3.5 0,3.5" frecce="0,0,1.6,0,x;0,0,0,1.4,y;0,1.75,-0.95,1.75,n;5,1.75,5.95,1.75,n;2.5,0,2.5,-0.95,n;2.5,3.5,2.5,4.45,n" etichette="2.5,1.75,q" riferimento=0 titolo="Élément de plan moyen avec des normales vers l’extérieur sur les quatre faces et charge transversale q"}
:::

## Flexion cylindrique

:::definizione{#flessione-cilindrica titolo="Réduction à une bande de plaque"}
Si la géométrie, les charges et les contraintes permettent un champ de flèche indépendant de $y$, le modèle réduit à la flexion cylindrique et $w=w(x)$. Puis $M_x=-D w''$, $M_y=-D\nu w''$ et $M_{xy}=0$. L’équilibre réduit à $D w''''=q(x)$. Cette forme est la même que celle de l’équation de la poutre, les actions internes étant exprimées par unité de largeur de la plaque. Cette réduction s’applique lorsque la réponse peut être indépendante de $y$, par exemple dans une bande très longue dans cette direction, loin de ses extrémités transversales.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.65,0.65,q" riferimento=0 frecce="-0.45,-0.85,0.05,-0.85,x;-0.45,-0.85,-0.45,-1.25,z" quote="A,B,L" titolo="Section transversale d’une bande uniformément chargée, simplement supportée"}
:::

:::esempio{titolo="Bande sur deux appuis sous charge uniforme"}
Soit $L$ soit la distance entre deux droites d’appui et $q$ une charge uniforme. L’équilibre par unité de largeur donne une réaction $\dfrac{qL}{2}$ le long de chaque droite. À une coupe en position $x$, la charge entre zéro et $x$ a le résultat $qx$ avec le bras moment $\dfrac x2$. Il s’ensuit que
$$
M_x(x)=\frac{qLx}{2}-\frac{qx^2}{2}.
$$
Comme $M_x=-Dw''$, intégrer deux fois et imposer $w(0)=w(L)=0$. La solution prend la forme
$$
w(x)=\frac{q}{24D}\bigl(L^3x-2Lx^3+x^4\bigr).
$$
Par symétrie, la pente est nulle à l’échelle moyenne. Dans cette section, le moment est $\dfrac{qL^2}{8}$ et la flèche est $\dfrac{5qL^4}{384D}$. Pour la même intensité de charge, rigidité et appuis, le moment augmente avec le carré de la portée et la flèche avec sa quatrième puissance.
:::

## Conditions aux bords et aux coins

:::definizione{#condizioni-bordo titolo="Bords encastrés, simplement appuyés ou libres"}
Le long d’un bord droit, $n$ est la direction normale vers l’extérieur et $t$ la direction tangente. Soit $M_{nn}$ indiquer le moment fléchissant normal au bord, $M_{nt}$ le moment de torsion du bord et $Q_n$ le cisaillement transversal au-dessus du bord. Les conditions de frontière homogènes Kirchhoff–Love prennent différentes formes.

- Sur un bord encastré, la flèche $w$ et sa dérivée normale $\partial_n w$ sont toutes deux nulles.
- Sur un bord simplement pris en charge, $w$ et $M_{nn}$ disparaissent tous les deux.
- Le long d’un bord libre sans chargement appliqué, $M_{nn}$ et le **cisaillement efficace** $V_n=Q_n+\partial_t M_{nt}$ disparaissent tous les deux des coins.

Le moment de torsion est associé à la variation de $w$ le long du bord. L’intégration de son travail le long du bord transfère une dérivée tangentiel du champ de déplacement au champ de moment. Cela produit le terme $\partial_t M_{nt}$ dans l’effort tranchant efficace. Une contribution concentrée apparaît également à la fin du bord. Dans un coin libre, les actions de coin doivent donc être évaluées avec l’orientation des deux bords adjacents. Une réaction de coin peut se développer si un appui est fourni à ce sommet.

::struttura{poligoni="0,0 5,0 5,3.4 0,3.4" tratteggi="5,0 5,3.4" frecce="0,0,1.7,0,x;0,0,0,1.6,y;5,1.3,6,1.3,n;5,1.3,5,2.7,t" riferimento=0 titolo="Normale extérieure et tangente à un bord rectiligne"}
:::

:::esempio{titolo="Effort tranchant effectif le long du bord x = a"}
Sur le bord droit d’une plaque rectangulaire, prendre $\boldsymbol n$ le long de $+x$ et $\boldsymbol t$ le long de $+y$. Puis $Q_n=Q_x$ et $M_{nt}=M_{xy}$. Si $Q_x=-5\,\mathrm{kN/m}$ et $\partial_y M_{xy}=2\,\mathrm{kN/m}$, le cisaillement effectif est $-3\,\mathrm{kN/m}$. Cette valeur peut représenter une charge prescrite, alors qu’un bord sans charge exige la somme pour disparaître. Vérifier que seul $Q_x$ omettrait la contribution de twist-moment.
:::

:::esempio{titolo="Vérification des conditions aux bords à partir de la déformée"}
Considérer le champ de flèche $w(x,y)=A x^2$ près de $x=0$, avec la constante $A$ et non nul. Au bord, $w=0$ et $\partial_n w=0$ parce que $\partial_x w=2Ax$ et la normale extérieure sur les points gauches le long de $-x$. Le champ satisfait donc les conditions cinématiques d’un bord encastré sur ce segment. Le moment normal de flexion, cependant, est $M_{nn}=-2DA$. Pour un bord simplement supporté sans couple appliqué, ce même champ de moment laisserait un résiduel non nul. Seul le contrôle de la flèche ne permet pas de distinguer les deux appuis.
:::

## Plaques rectangulaires et solution de Navier

::::teorema{#navier titolo="Réponse à une charge sinusoïdale"}
Considérer une plaque rectangulaire avec les côtés $a$ et $b$, idéalement simplement supportée sur les quatre bords. Soient $m$ et $n$ soient des entiers positifs, avec $\alpha_m=\dfrac{m\pi}{a}$ et $\beta_n=\dfrac{n\pi}{b}$. Pour une charge
$$
q(x,y)=q_{mn}\sin(\alpha_m x)\sin(\beta_n y)
$$
sa réponse élastique linéaire a la même forme et la même amplitude
$$
W_{mn}=\frac{q_{mn}}{D(\alpha_m^2+\beta_n^2)^2}.
$$

::struttura{poligoni="0,0 5,0 5,3.4 0,3.4" tratteggi="-0.2,0 -0.2,3.4;5.2,0 5.2,3.4;0,-0.2 5,-0.2;0,3.6 5,3.6" quote="0 0,5 0,a;5 0,5 3.4,b" frecce="0,0,1.7,0,x;0,0,0,1.6,y" punti="2.5,1.7,C" riferimento=0 titolo="Rectangle simplement supporté le long de toutes les bordures, avec centre C"}

:::dimostrazione
Le produit des sinus disparaît le long des quatre bords. Sur un bord normal à $x$, les deux $w_{,xx}$ et $w_{,yy}$ sont multiples du même produit, donc $M_x$ disparaît aussi. De même, $M_y$ disparaît le long des bords normaux à $y$. Les conditions d’appui simples sont donc remplies. Appliquer le Laplacien une fois introduit le facteur $-(\alpha_m^2+\beta_n^2)$. L’appliquer à nouveau donne le carré de ce facteur, avec un signe positif. L’équation d’équilibre donne alors $W_{mn}$.
:::
::::

:::esempio{titolo="Premier mode et flèche au centre"}
Une plaque carrée de côté $2\,\mathrm m$ a $D=4\,\mathrm{MN\,m}$. Pour le premier mode, $\alpha_1=\beta_1=\dfrac{\pi}{2}\,\mathrm{m^{-1}}$. Si $q_{11}=\pi^4\,\mathrm{kN/m^2}$, les deux termes sinus sont un au centre, et $w_C=W_{11}=1\,\mathrm{mm}$. Pour $\nu=\dfrac14$, les courbures au centre sont égales à $-\alpha_1^2 W_{11}$. Il s’ensuit que $M_x=M_y=1.25\pi^2\,\mathrm{kN}$. Au centre $M_{xy}=0$ parce que la dérivée mixte contient deux facteurs de cosinus, les deux zéros là.

::grafico{f="sin(pi*x/2)" xmin=0 xmax=2 ymin=-0.1 ymax=1.2 titolo="Forme normalisée le long de l’axe, avec coordonnées $\dfrac{w}{W_{11}}$"}
:::

:::teorema{#coefficienti-navier titolo="Coefficients de la série double de Fourier en sinus"}
Pour une charge représentée par une double série de sinus Fourier, l’orthogonalité dans chaque direction donne
$$
q_{mn}=\frac{4}{ab}\int_0^a\int_0^b
q(x,y)\sin(\alpha_m x)\sin(\beta_n y)\,\mathrm dy\,\mathrm dx.
$$
Pour une charge constante $q$, chaque intégrale simple du sinus s’annule lorsque son indice est pair. En revanche, si $m$ et $n$ sont tous deux impairs, on obtient $q_{mn}=\dfrac{16q}{mn\pi^2}$. Le coefficient $q_{11}$ diffère de l’intensité de charge uniforme car il mesure le composant selon une fonction de forme qui varie à travers la plaque. Le champ de flèche est reconstruit en ajoutant les réponses des différents modes. La dépendance de quatrième ordre à la fréquence dans le dénominateur supprime les modes plus élevés. La différenciation de la série pour des moments ou des efforts tranchants affaiblit cette suppression, de sorte que plus de termes peuvent être nécessaires pour ces quantités que pour la flèche.
:::

:::esempio{titolo="Contribution du troisième mode sous charge uniforme"}
Pour une plaque carrée sous une charge uniforme, les coefficients $q_{31}$ et $q_{11}$ sont dans le rapport $\dfrac13$. Le rapport des sommes des fréquences carrées est $\dfrac{3^2+1^2}{1^2+1^2}=5$. Le dénominateur de la réponse modale contient le carré de cette somme. L’amplitude $W_{31}$ est donc $\dfrac{1}{75}$ de l’amplitude $W_{11}$. Sa contribution à la flèche centrale a le signe opposé car la sinus du troisième indice est égale à $-1$ au centre. Pour la courbure dans la direction $x$, la différenciation multiplie chaque amplitude par $\alpha_m^2$. La norme de la contribution du troisième mode à cette courbure est donc $\dfrac{9}{75}$ de la contribution du premier mode. Un terme qui affecte à peine la flèche peut avoir un effet plus important sur une quantité obtenue par différenciation. Le nombre de termes requis dépend donc de la quantité à calculer.
:::

:::attenzione{titolo="Vérification des hypothèses de l’analyse modale"}
La base sinusoïdale satisfait aux quatre conditions d’appui simples, mais la pente normale à un bord est généralement non nulle. En particulier, à $x=0$, l’expression pour $\partial_x w$ contient $\alpha_m\sin(\beta_n y)$ dans chaque mode individuel. La solution à un seul mode ne peut donc représenter un bord encastré à $x=0$. Les hypothèses doivent être revérifiées si le matériau ou l’épaisseur changent. Si $D$ varie, le déplacer en dehors des dérivées dans l’équation d’équilibre change l’équation elle-même.
:::


## Choix du modèle et contrôle des résultats

:::osservazione{titolo="Rapports de l’épaisseur à la portée"}
Les hypothèses de la plaque mince doivent être évaluées sur l’échelle de longueur qui régit le problème. Une plaque très longue dans une direction peut avoir une dimension transversale beaucoup plus petite que sa longueur totale. Pour la flexion transversale, le rapport pertinent est l’épaisseur par rapport à la dimension transversale, puisque la pente change sur cette distance. Le rayon d’une région chargée peut aussi être plus petit que l’échelle de la portée. Un modèle Kirchhoff–Love peut prédire la flèche globale de façon fiable, tandis que les contraintes proches d’une charge fortement localisée nécessitent un modèle plus détaillé. Le choix dépend donc de la géométrie, de la répartition des charges et de la quantité recherchée.
:::

:::osservazione{titolo="Comparaison de la flexion linéaire et du comportement en membrane"}
La théorie de la flexion linéaire suppose de petites rotations et néglige les termes quadratiques dans les pentes lors de l’évaluation des déformations planes moyen. Par exemple, lorsqu’une bande de longueur initiale $\mathrm dx$ prend une pente $\partial_x w$, son allongement géométrique est de l’ordre de $(\partial_x w)^2\mathrm dx$. Si les bords freinent le mouvement et la flèche dans le plan devenant comparables à l’épaisseur, cet effet peut générer une traction membranaire qui modifie la réponse de flexion. La superposition linéaire des solutions membrane et flexion suppose que ce couplage est négligeable. Il faut donc vérifier à nouveau les hypothèses si l’épaisseur est réduite pendant que la charge reste fixe.
:::

:::osservazione{titolo="Vérification des unités et de la symétrie"}
Pour vérifier un résultat, distinguer chaque quantité par unité de longueur de bord du total correspondant. Un moment de plaque résultant a des unités de force, tandis que le moment total sur une coupe de largeur spécifiée a des unités de force durées de longueur. Le cisaillement résultant $Q_x$ a des unités de force par longueur car il est une dérivée spatial d’un moment résultant. La charge transversale $q$ est spécifiée par unité de surface, donc elle a les mêmes unités qu’une dérivée spatial de $Q_x$. Dans une plaque rectangulaire avec des charges et des appuis symétriques sur les deux droites centrales, la déformée a les deux symétries. La pente normale de chaque axe s’éteint le long de cette droite. Si la pente centrale calculée est non nulle dans ces hypothèses, vérifiez les données, l’emplacement de l’origine et les modes retenus dans la série.
:::
