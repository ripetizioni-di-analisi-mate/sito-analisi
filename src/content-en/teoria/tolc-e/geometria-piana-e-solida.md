---
titolo: "Plane and solid geometry"
sommario: "Angles, triangles, the Pythagorean theorem, similarity, polygons, circles and disks, perimeters and areas, surface areas and volumes of solids."
---

## Line segments and angles

:::definizione{#segmenti-e-angoli titolo="Measuring line segments and angles"}
A **line segment** is the part of a line between two points called endpoints. We write $A$ and $B$ for the endpoints and $AB$ for both the segment and its length. The **midpoint** divides the segment into two equal parts.

An **angle** is the region of the plane between two rays with a common endpoint, the **vertex**. The angle with vertex $O$ whose sides pass through $A$ and $B$ is denoted by $A\widehat{O}B$. Angles are measured in **degrees**, denoted by $^\circ$. A full turn around the vertex measures $360^\circ$.

| Angle | Measure |
|---|---|
| full | $360^\circ$ |
| straight | $180^\circ$ |
| right | $90^\circ$ |
| acute | less than $90^\circ$ |
| obtuse | between $90^\circ$ and $180^\circ$ |

Two lines meeting at a right angle are **perpendicular**. Two angles are **complementary** if their measures add up to $90^\circ$ and **supplementary** if they add up to $180^\circ$. An angle of $28^\circ$ has a complement of $90^\circ - 28^\circ = 62^\circ$ and a supplement of $180^\circ - 28^\circ = 152^\circ$.

In a pie chart, a full turn represents the total, so a category accounting for $25\%$ of the total occupies an angle of $0{,}25 \cdot 360^\circ = 90^\circ$.
:::

:::teorema{#angoli-tra-rette titolo="Vertical angles and parallel lines"}
Two intersecting lines form four angles. Two angles that lie opposite each other are called **vertical angles**. They have equal measure because they are supplementary to the same angle.

Two distinct lines in the same plane are **parallel** if they never intersect. A line crossing both is called a **transversal**. It forms eight angles with the parallel lines.

- **Corresponding angles** occupy the same position relative to the parallel lines and are equal.
- **Alternate interior angles** lie between the parallel lines on opposite sides of the transversal and are equal.
- **Same-side interior angles** lie between the parallel lines on the same side of the transversal and are supplementary.

If one of the eight angles measures $58^\circ$, the four acute angles measure $58^\circ$ and the four obtuse angles measure $180^\circ - 58^\circ = 122^\circ$.
:::

::grafico{assi=0 uguale=1 linee="-3,0 4.4,0;-3,2 4.4,2;-0.79,-1.27 2.07,3.31;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.43 0.37,0.47 0.32,0.51;1.85,2 1.85,2.07 1.83,2.13 1.82,2.2 1.79,2.26 1.76,2.32 1.72,2.37 1.67,2.43 1.62,2.47 1.57,2.51;0.65,2 0.65,1.93 0.66,1.87 0.68,1.8 0.71,1.74 0.74,1.68 0.78,1.63 0.83,1.57 0.88,1.53 0.93,1.49;1.01,1.62 1.05,1.6 1.1,1.58 1.14,1.56 1.19,1.55 1.24,1.55 1.29,1.55 1.33,1.56 1.38,1.57 1.42,1.59 1.47,1.61 1.51,1.63 1.55,1.66 1.58,1.69 1.61,1.73 1.64,1.77 1.66,1.81 1.68,1.86 1.69,1.9 1.7,1.95 1.7,2" etichette="0.72,0.22,58°;1.97,2.22,58°;-0.2,1.55,58°;1.7,1.35,122°;4.55,-0.1,r;4.55,1.9,s;2.22,3.31,t" xmin=-3.4 xmax=5.2 ymin=-1.6 ymax=3.7 legenda=0 titolo="Parallel lines $r$ and $s$ are cut by a transversal $t$. The four acute angles measure $58^\circ$ and the four obtuse angles measure $122^\circ$"}

## Triangles

:::definizione{#classificazione-triangoli titolo="Classifying triangles"}
A **triangle** has three noncollinear points called **vertices**. The segments joining each pair of vertices are its **sides**. We can classify triangles by their side lengths.

- An **equilateral** triangle has three equal sides.
- An **isosceles** triangle has two equal sides. The third side is called the **base**. The two angles adjacent to the base, called base angles, are equal.
- A **scalene** triangle has three sides of different lengths.

By its angles, a triangle is **acute** if it has three acute angles, **right** if it has a right angle and **obtuse** if it has an obtuse angle.

An **altitude** is a perpendicular segment from a vertex to the opposite side or its extension. Its length is the **height** relative to that side. In an isosceles triangle, the altitude to the base passes through its midpoint and divides the triangle into two congruent right triangles.

In every triangle, the length of each side is less than the sum of the other two lengths. Segments of lengths $3$, $4$ and $9$ cannot form a triangle because $9 > 3 + 4$.
:::

:::teorema{#somma-angoli-triangolo titolo="Sum of the interior angles of a triangle"}
The interior angles of any triangle add up to $180^\circ$. Denoting their measures by $\alpha$, $\beta$ and $\gamma$ (alpha, beta and gamma), we write
$$
\alpha + \beta + \gamma = 180^\circ.
$$
To see why, draw a line through one vertex parallel to the opposite side. Three adjacent angles at that vertex form a straight angle. One is the interior angle at the vertex. The other two equal the remaining interior angles by the alternate interior angles rule.

If two angles are known, find the third by subtraction. For example, if $\alpha = 52^\circ$ and $\beta = 71^\circ$, then $\gamma = 180^\circ - 52^\circ - 71^\circ = 57^\circ$. Three useful facts follow from the angle sum.

- In an equilateral triangle the three angles are equal, so each measures $60^\circ$.
- In a right triangle the two acute angles are complementary.
- An **exterior angle** is formed by one side and the extension of an adjacent side. It is supplementary to the interior angle at that vertex, so it equals the sum of the two remaining interior angles. In our example the exterior angle adjacent to $\gamma$ measures $180^\circ - 57^\circ = 123^\circ$, which equals $52^\circ + 71^\circ$.
:::

:::teorema{#criteri-di-congruenza titolo="Tests for triangle congruence"}
Two triangles are **congruent** if one can be placed exactly on top of the other. All corresponding sides and angles are then equal. Any one of the following sets of equal measurements is enough to prove congruence.

- **Side-angle-side (SAS)** requires two corresponding sides and the included angle.
- **Angle-side-angle (ASA)** requires two corresponding angles and the side between them.
- **Side-side-side (SSS)** requires all three corresponding sides.

A diagonal of a rectangle joins two opposite vertices. It divides the rectangle into two triangles that share the diagonal and have equal corresponding sides because opposite sides of the rectangle are equal. By SSS the triangles are congruent, so each has half the area of the rectangle.
:::

:::teorema{#teorema-di-pitagora titolo="Pythagorean theorem"}
In a right triangle, the two sides forming the right angle are the **legs** and the side opposite the right angle is the **hypotenuse**. The hypotenuse is the longest side. If $a$ and $b$ are the lengths of the legs and $c$ is the length of the hypotenuse, then
$$
a^2 + b^2 = c^2.
$$
This relation allows one side to be calculated when the other two are known.

- With legs of lengths $6$ and $8$, we get $c^2 = 36 + 64 = 100$, so $c = \sqrt{100} = 10$.
- With a hypotenuse of length $26$ and one leg of length $10$, we get $b^2 = 26^2 - 10^2 = 676 - 100 = 576$, so $b = 24$.

The converse also holds. If the side lengths of a triangle satisfy $a^2 + b^2 = c^2$, it is a right triangle with its right angle opposite the side of length $c$. For example, a triangle with sides $20$, $21$ and $29$ is a right triangle because $400 + 441 = 841 = 29^2$.

Three positive integers satisfying this relation form a Pythagorean triple. Common triples include $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ and $(7, 24, 25)$. Multiplying all three numbers by the same positive integer gives another triple. For example, $(3, 4, 5)$ yields $(6, 8, 10)$ and $(9, 12, 15)$.
:::

:::teorema{#triangoli-notevoli titolo="Special right triangles"}
A diagonal divides a square of side length $l$ into two isosceles right triangles. Each acute angle measures $45^\circ$. By the Pythagorean theorem, the diagonal $d$ satisfies $d^2 = l^2 + l^2 = 2l^2$, so
$$
d = l\sqrt{2}.
$$
An altitude divides an equilateral triangle of side length $l$ into two right triangles with acute angles of $30^\circ$ and $60^\circ$. In each triangle the hypotenuse has length $l$ and the leg opposite the $30^\circ$ angle has length $\dfrac{l}{2}$. The height $h$ therefore satisfies $h^2 = l^2 - \left(\dfrac{l}{2}\right)^2 = \dfrac{3}{4}\,l^2$, so
$$
h = \frac{l\sqrt{3}}{2}.
$$
In a right triangle with angles of $30^\circ$ and $60^\circ$, the shorter leg is half as long as the hypotenuse. The longer leg is the shorter leg multiplied by $\sqrt{3}$. If the hypotenuse has length $10$, the legs have lengths $5$ and $5\sqrt{3}$. A square with side length $7$ has diagonal length $7\sqrt{2}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 2.6,2.6;5,0 7,0 7,3.46" linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;0,0 2.6,2.6;5,0 9,0 7,3.46 5,0;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.42;5.6,0 5.6,0.06 5.59,0.12 5.57,0.19 5.55,0.24 5.52,0.3 5.49,0.35 5.45,0.4 5.4,0.45 5.35,0.49 5.3,0.52;6.62,2.81 6.68,2.78 6.74,2.76 6.81,2.74 6.87,2.73 6.93,2.72 7,2.71;2.35,0 2.35,0.25 2.6,0.25;6.75,0 6.75,0.25 7,0.25" segmenti="7,0,7,3.46" etichette="1.2,-0.45,1;2.75,1.2,1;0.55,1.4,√2;0.75,0.16,45°;5.9,-0.45,1;5.45,1.83,2;7.15,1.53,√3;5.72,0.2,60°;6.38,2.26,30°" xmin=-0.7 xmax=9.8 ymin=-0.8 ymax=4.1 legenda=0 titolo="On the left, a square with side length $1$ has a diagonal of length $\sqrt{2}$. On the right, the altitude of an equilateral triangle with side length $2$ divides it into two right triangles with legs of lengths $1$ and $\sqrt{3}$"}

## Similarity and the intercept theorem

:::definizione{#triangoli-simili titolo="Similar triangles"}
Two triangles are **similar** if their corresponding angles are equal. The sides opposite equal angles are corresponding sides. In similar triangles, the ratio of corresponding side lengths is the same for all three pairs. This **scale factor** is denoted by $k$.

Conversely, two triangles with proportional side lengths are similar. The triangle with sides $2$, $3$ and $4$ is similar to the triangle with sides $5$, $7{,}5$ and $10$ because the three ratios are equal.
$$
\frac{5}{2} = \frac{7{,}5}{3} = \frac{10}{4} = 2{,}5.
$$
The angles of a triangle add up to $180^\circ$, so two pairs of equal corresponding angles guarantee that the third pair is equal too. We can use this similarity test to find lengths that are difficult to measure. On level ground, a vertical pole and a building form similar right triangles with their shadows because sunlight strikes both at the same angle. Suppose a pole of height $3\,\mathrm{m}$ casts a shadow of length $2\,\mathrm{m}$ and the building casts a shadow of length $14\,\mathrm{m}$ at the same time. The building’s height $x$ satisfies $x : 14 = 3 : 2$, so $x = \dfrac{3 \cdot 14}{2} = 21\,\mathrm{m}$.
:::

:::teorema{#teorema-di-talete titolo="Intercept theorem"}
Three or more parallel lines cut off proportional segments on two transversals. The ratio of two segments on one transversal equals the ratio of the corresponding segments on the other. If the parallels meet the first transversal at $A$, $B$, $C$ and the second at $A'$, $B'$, $C'$, then
$$
\frac{AB}{BC} = \frac{A'B'}{B'C'}.
$$
If $AB = 2$, $BC = 3$ and $A'B' = 4$, then $\dfrac{2}{3} = \dfrac{4}{B'C'}$, giving $B'C' = 6$.

In triangle $ABC$, a line parallel to $BC$ meets $AB$ at $D$ and $AC$ at $E$. Triangles $ADE$ and $ABC$ share an angle and have equal corresponding angles at $D$ and $B$. They are therefore similar, so
$$
\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}.
$$
For $AD = 2$, $AB = 8$ and $BC = 12$, we get $DE = \dfrac{2}{8} \cdot 12 = 3$.
:::

::grafico{assi=0 uguale=1 linee="-1.2,0 13,0;-1.2,2.94 13,2.94;-1.2,4.9 13,4.9;-0.13,-0.64 1.11,5.54;12.73,-0.34 2.79,5.24" punti="0.98,4.9,pieno;0.59,2.94,pieno;0,0,pieno;3.4,4.9,pieno;6.89,2.94,pieno;12.12,0,pieno" etichette="0.43,5.15,A;-0.01,3.19,B;-0.6,0.25,C;3.7,5.15,A′;7.19,3.19,B′;12.42,0.25,C′;0.98,3.82,2;0.49,1.37,3;5.39,3.97,4;9.75,1.52,6" xmin=-1.6 xmax=13.6 ymin=-1 ymax=5.9 legenda=0 titolo="Three parallel lines intersect two transversals. Segments $AB = 2$ and $BC = 3$ are proportional to the corresponding segments $A'B' = 4$ and $B'C' = 6$"}

:::attenzione
When comparing the similar triangles $ADE$ and $ABC$, match $AD$ with the entire side $AB$. For $AD = 2$ and $DB = 6$, the ratio of corresponding sides is $\dfrac{DE}{BC} = \dfrac{2}{8}$. The ratio $\dfrac{2}{6}$ instead equals $\dfrac{AE}{EC}$ by the intercept theorem.
:::

## Quadrilaterals and regular polygons

:::definizione{#quadrilateri titolo="Quadrilaterals"}
A **polygon** is a plane figure bounded by a closed chain of line segments, its sides. A **diagonal** joins two nonadjacent vertices. A **quadrilateral** is a polygon with four sides.

| Quadrilateral | Definition | Properties |
|---|---|---|
| Trapezoid | Two parallel sides called bases | The height is the distance between the bases |
| Parallelogram | Opposite sides are parallel | Opposite sides are equal, opposite angles are equal and the diagonals bisect each other |
| Rectangle | Four right angles | The diagonals have equal lengths |
| Rhombus | Four equal sides | The diagonals are perpendicular |
| Square | Four right angles and four equal sides | The diagonals are perpendicular and have equal lengths |

Rectangles, rhombuses and squares are all parallelograms and share their properties. In a parallelogram, adjacent angles are supplementary because they are same-side interior angles between parallel lines. If one angle measures $70^\circ$, the remaining angles measure $110^\circ$, $70^\circ$ and $110^\circ$.

The diagonals of a rhombus divide it into four congruent right triangles. The legs are half the diagonals and the hypotenuse is a side of the rhombus. If the diagonals have lengths $6$ and $8$, the side length is $\sqrt{3^2 + 4^2} = 5$.
:::

:::teorema{#somma-angoli-poligono titolo="Sum of the interior angles of a polygon"}
A polygon is **convex** if all its interior angles are less than $180^\circ$. The sum of the interior angles of a convex polygon with $n$ sides is
$$
(n - 2) \cdot 180^\circ.
$$
Drawing all the diagonals from one vertex divides the polygon into $n - 2$ triangles. The angles of each triangle add up to $180^\circ$, giving a total of $2 \cdot 180^\circ = 360^\circ$ for a quadrilateral and $4 \cdot 180^\circ = 720^\circ$ for a hexagon.

A **regular polygon** has equal sides and equal angles. To find each interior angle, divide the sum by $n$. For a regular hexagon each angle measures $\dfrac{720^\circ}{6} = 120^\circ$.

The exterior angles of any convex polygon, one at each vertex, add up to $360^\circ$. In a regular polygon each exterior angle therefore measures $\dfrac{360^\circ}{n}$. We can use this relation to find the number of sides. A regular polygon with exterior angles of $40^\circ$ has $\dfrac{360}{40} = 9$ sides.
:::

::grafico{assi=0 uguale=1 poligoni="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2" linee="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2 0,2.4" segmenti="0,2.4,-2.08,-1.2;0,2.4,0,-2.4;0,2.4,2.08,-1.2" etichette="-1.6,0.75,1;-0.75,-0.55,2;0.55,-0.55,3;1.4,0.75,4" xmin=-4.4 xmax=4.4 ymin=-2.8 ymax=2.9 legenda=0 titolo="The diagonals from one vertex divide the hexagon into $6 - 2 = 4$ triangles, so the interior angles add up to $4 \cdot 180^\circ = 720^\circ$"}

## Perimeters and areas

:::teorema{#aree-poligoni titolo="Perimeters and areas of polygons"}
The **perimeter** of a polygon is the sum of its side lengths. Its **area** measures how much of the plane it covers. A square with side length $1\,\mathrm{cm}$ has area $1\,\mathrm{cm}^2$, read “one square centimeter”.

| Figure | Area | Example |
|---|---|---|
| Rectangle with base $b$ and height $h$ | $b \cdot h$ | $7 \cdot 4 = 28$ |
| Square with side length $l$ | $l^2$ | $5^2 = 25$ |
| Parallelogram with base $b$ and height $h$ | $b \cdot h$ | $8 \cdot 5 = 40$ |
| Triangle with base $b$ and height $h$ | $\dfrac{b \cdot h}{2}$ | $\dfrac{10 \cdot 6}{2} = 30$ |
| Rhombus with diagonals $d_1$ and $d_2$ | $\dfrac{d_1 \cdot d_2}{2}$ | $\dfrac{8 \cdot 6}{2} = 24$ |
| Trapezoid with bases $B$ and $b$ and height $h$ | $\dfrac{(B + b) \cdot h}{2}$ | $\dfrac{(9 + 5) \cdot 4}{2} = 28$ |

In each formula the height is perpendicular to the base. Cutting a triangular piece from one end of a parallelogram and moving it to the other end gives a rectangle with the same base, height and area. A diagonal divides a parallelogram into two congruent triangles, so the area of a triangle is half the product of its base and height. In a right triangle, one leg serves as the base and the other as the height.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.2,2.5 1.2,2.5;7,0 12.2,0 10.6,2.5 8,2.5" linee="0,0 4,0 5.2,2.5 1.2,2.5 0,0;7,0 12.2,0 10.6,2.5 8,2.5 7,0;1.2,0.25 1.45,0.25 1.45,0;8,0.25 8.25,0.25 8.25,0" segmenti="1.2,2.5,1.2,0;8,2.5,8,0" etichette="2.4,-0.5,b;1.35,1.15,h;9.5,-0.5,B;9.2,2.7,b;8.15,1.15,h" xmin=-0.6 xmax=12.8 ymin=-0.9 ymax=3.3 legenda=0 titolo="On the left, a parallelogram with base $b$, height $h$ and area $b \cdot h$. On the right, a trapezoid with bases $B$ and $b$, height $h$ and area $\dfrac{(B + b) \cdot h}{2}$"}

:::esempio{titolo="Areas of equilateral triangles and regular hexagons"}
An equilateral triangle of side $l$ has height $\dfrac{l\sqrt{3}}{2}$, so its area is
$$
\frac{1}{2} \cdot l \cdot \frac{l\sqrt{3}}{2} = \frac{l^2\sqrt{3}}{4}.
$$
For $l = 4$, the area is $4\sqrt{3}$. Joining the center of a regular hexagon to its vertices gives six equilateral triangles with the same side length as the hexagon. A regular hexagon with side length $4$ therefore has area $6 \cdot 4\sqrt{3} = 24\sqrt{3}$.
:::

## Circles and disks

:::definizione{#circonferenza-e-cerchio titolo="Circles and disks"}
The **circle** with center $O$ and radius $r$ is the set of points in the plane at distance $r$ from $O$. The **disk** is the region bounded by the circle. A **chord** is a segment with both endpoints on the circle. A chord passing through the center is a **diameter** and has length $2r$. An **arc** is a portion of the circle between two of its points.

The ratio of a circle’s circumference to its diameter is the same for every circle. This irrational number is denoted by the Greek letter $\pi$ (pi), with $\pi = 3{,}14159\dots$. In calculations we often use $\pi \approx 3{,}14$, where $\approx$ means “is approximately equal to”. The circumference $C$ of the circle and the area $A$ of the disk are
$$
C = 2\pi r, \qquad A = \pi r^2.
$$
For $r = 4\,\mathrm{cm}$ you get $C = 8\pi \approx 25{,}12\,\mathrm{cm}$ and $A = 16\pi \approx 50{,}24\,\mathrm{cm}^2$.

The region between two concentric circles with radii $R > r$ is called an **annulus**. Subtract the area of the smaller disk from that of the larger one. For $R = 5$ and $r = 3$ the area is $25\pi - 9\pi = 16\pi$.
:::

:::teorema{#arco-e-settore titolo="Arc length and sector area"}
A **central angle** has its vertex at the center of the circle. A **circular sector** is the region of the disk between the two radii that form the angle. Arc length and sector area are directly proportional to the measure $\alpha$ of the central angle. A full turn corresponds to the entire circumference and the whole disk. Thus
$$
\text{arc} = \frac{\alpha}{360^\circ} \cdot 2\pi r, \qquad \text{sector} = \frac{\alpha}{360^\circ} \cdot \pi r^2.
$$
With $r = 6$ and $\alpha = 60^\circ$, the fraction is $\dfrac{60}{360} = \dfrac{1}{6}$. The arc length is $\dfrac{1}{6} \cdot 12\pi = 2\pi$ and the sector area is $\dfrac{1}{6} \cdot 36\pi = 6\pi$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 5.98,0.52 5.91,1.04 5.8,1.55 5.64,2.05 5.44,2.54 5.2,3 4.91,3.44 4.6,3.86 4.24,4.24 3.86,4.6 3.44,4.91 3,5.2" linee="6,0 5.99,0.42 5.94,0.84 5.87,1.25 5.77,1.65 5.64,2.05 5.48,2.44 5.3,2.82 5.09,3.18 4.85,3.53 4.6,3.86 4.32,4.17 4.01,4.46 3.69,4.73 3.36,4.97 3,5.2 2.63,5.39 2.25,5.56 1.85,5.71 1.45,5.82 1.04,5.91 0.63,5.97 0.21,6 -0.21,6 -0.63,5.97 -1.04,5.91 -1.45,5.82 -1.85,5.71 -2.25,5.56 -2.63,5.39 -3,5.2 -3.36,4.97 -3.69,4.73 -4.01,4.46 -4.32,4.17 -4.6,3.86 -4.85,3.53 -5.09,3.18 -5.3,2.82 -5.48,2.44 -5.64,2.05 -5.77,1.65 -5.87,1.25 -5.94,0.84 -5.99,0.42 -6,0 -5.99,-0.42 -5.94,-0.84 -5.87,-1.25 -5.77,-1.65 -5.64,-2.05 -5.48,-2.44 -5.3,-2.82 -5.09,-3.18 -4.85,-3.53 -4.6,-3.86 -4.32,-4.17 -4.01,-4.46 -3.69,-4.73 -3.36,-4.97 -3,-5.2 -2.63,-5.39 -2.25,-5.56 -1.85,-5.71 -1.45,-5.82 -1.04,-5.91 -0.63,-5.97 -0.21,-6 0.21,-6 0.63,-5.97 1.04,-5.91 1.45,-5.82 1.85,-5.71 2.25,-5.56 2.63,-5.39 3,-5.2 3.36,-4.97 3.69,-4.73 4.01,-4.46 4.32,-4.17 4.6,-3.86 4.85,-3.53 5.09,-3.18 5.3,-2.82 5.48,-2.44 5.64,-2.05 5.77,-1.65 5.87,-1.25 5.94,-0.84 5.99,-0.42 6,0;0,0 6,0;0,0 3,5.2;1.3,0 1.29,0.14 1.27,0.27 1.24,0.4 1.19,0.53 1.13,0.65 1.05,0.76 0.97,0.87 0.87,0.97 0.76,1.05 0.65,1.13" punti="0,0,pieno" etichette="-0.75,-0.75,O;2.8,-0.75,6;1.6,0.55,60°;5.6,3.4,arc" xmin=-10.5 xmax=10.5 ymin=-6.9 ymax=6.9 legenda=0 titolo="With radius $6$ and central angle $60^\circ$, the shaded sector covers $\dfrac{1}{6}$ of the disk and its arc spans $\dfrac{1}{6}$ of the circle"}

:::teorema{#angoli-al-centro-e-alla-circonferenza titolo="Central and inscribed angles"}
An **inscribed angle** has its vertex on a circle and its sides meet the circle at two other points. The arc between these points is the arc the angle *subtends*. An inscribed angle is half the central angle subtending the same arc. If the central angle measures $100^\circ$, the inscribed angle measures $50^\circ$.

- Inscribed angles subtending the same arc are equal because each measures half the same central angle.
- An inscribed angle subtending a semicircle is a right angle because the corresponding central angle is straight. A triangle with a diameter as one side and its third vertex on the circle is therefore a right triangle with the diameter as its hypotenuse.
:::

::grafico{assi=0 uguale=1 linee="3,0 2.99,0.21 2.97,0.42 2.93,0.62 2.88,0.83 2.82,1.03 2.74,1.22 2.65,1.41 2.54,1.59 2.43,1.76 2.3,1.93 2.16,2.08 2.01,2.23 1.85,2.36 1.68,2.49 1.5,2.6 1.32,2.7 1.12,2.78 0.93,2.85 0.73,2.91 0.52,2.95 0.31,2.98 0.1,3 -0.1,3 -0.31,2.98 -0.52,2.95 -0.73,2.91 -0.93,2.85 -1.12,2.78 -1.32,2.7 -1.5,2.6 -1.68,2.49 -1.85,2.36 -2.01,2.23 -2.16,2.08 -2.3,1.93 -2.43,1.76 -2.54,1.59 -2.65,1.41 -2.74,1.22 -2.82,1.03 -2.88,0.83 -2.93,0.62 -2.97,0.42 -2.99,0.21 -3,0 -2.99,-0.21 -2.97,-0.42 -2.93,-0.62 -2.88,-0.83 -2.82,-1.03 -2.74,-1.22 -2.65,-1.41 -2.54,-1.59 -2.43,-1.76 -2.3,-1.93 -2.16,-2.08 -2.01,-2.23 -1.85,-2.36 -1.68,-2.49 -1.5,-2.6 -1.32,-2.7 -1.12,-2.78 -0.93,-2.85 -0.73,-2.91 -0.52,-2.95 -0.31,-2.98 -0.1,-3 0.1,-3 0.31,-2.98 0.52,-2.95 0.73,-2.91 0.93,-2.85 1.12,-2.78 1.32,-2.7 1.5,-2.6 1.68,-2.49 1.85,-2.36 2.01,-2.23 2.16,-2.08 2.3,-1.93 2.43,-1.76 2.54,-1.59 2.65,-1.41 2.74,-1.22 2.82,-1.03 2.88,-0.83 2.93,-0.62 2.97,-0.42 2.99,-0.21 3,0;2.6,-1.5 0,0 1.03,2.82;2.6,-1.5 -2.82,-1.03 1.03,2.82;0.48,-0.27 0.5,-0.22 0.52,-0.17 0.54,-0.11 0.55,-0.05 0.55,0.01 0.55,0.07 0.53,0.13 0.52,0.19 0.49,0.24 0.46,0.3 0.43,0.34 0.39,0.39 0.34,0.43 0.3,0.46 0.24,0.49 0.19,0.52;-1.92,-1.1 -1.92,-1.01 -1.93,-0.91 -1.94,-0.81 -1.97,-0.72 -2.01,-0.63 -2.06,-0.54 -2.12,-0.46 -2.18,-0.39" punti="0,0,pieno;2.6,-1.5,pieno;1.03,2.82,pieno;-2.82,-1.03,pieno" etichette="-0.45,-0.55,O;2.8,-1.85,A;1.13,3.07,B;-3.37,-1.23,C;0.7,0.25,100°;-1.72,-0.73,50°" xmin=-5 xmax=5.2 ymin=-3.6 ymax=3.6 legenda=0 titolo="The central angle $A\widehat{O}B$ measures $100^\circ$. The inscribed angle $A\widehat{C}B$ subtends the same arc $AB$ and measures $50^\circ$"}

## Solids

:::definizione{#prismi titolo="Right prisms, rectangular prisms and cubes"}
A **right prism** is bounded by two congruent parallel polygons, its **bases**, and as many rectangles, its **lateral faces**, as the base has sides. The distance between the bases is its **height**. The sides of the faces are called **edges**. A **rectangular prism** is a right prism with a rectangular base. It has six rectangular faces and three dimensions $a$, $b$ and $c$. A **cube** is a rectangular prism with three equal dimensions and six square faces.

**Volume** measures the space occupied by a solid. A cube with edge length $1\,\mathrm{cm}$ has volume $1\,\mathrm{cm}^3$, read “one cubic centimeter”. The **lateral surface area** $S_l$ is the sum of the areas of the lateral faces. The total surface area $S_t$ also includes both bases. For a right prism with base area $A_b$, base perimeter $p$ and height $h$, we have
$$
V = A_b \cdot h, \qquad S_l = p \cdot h, \qquad S_t = S_l + 2A_b.
$$
Think of the prism as a stack of layers. Each layer one unit thick has a volume in cubic units equal to the base area in square units. The whole prism therefore has volume $A_b \cdot h$. Unfolding the lateral faces gives a rectangle with base $p$ and height $h$.

- A rectangular prism with dimensions $2$, $3$ and $6$ has volume $2 \cdot 3 \cdot 6 = 36$ and total surface area $2 \cdot (2 \cdot 3 + 2 \cdot 6 + 3 \cdot 6) = 72$.
- A cube with edge length $l$ has volume $l^3$ and total surface area $6l^2$. For $l = 3$, these are $27$ and $54$, respectively.
- A prism of height $10$ has a right triangle as its base. If the legs have lengths $3$ and $4$, the base area is $6$ and the volume is $6 \cdot 10 = 60$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Diagonals of rectangular prisms and cubes"}
A **space diagonal** of a rectangular prism joins two vertices that do not lie on the same face. For a prism with dimensions $a$, $b$ and $c$, its length is
$$
d = \sqrt{a^2 + b^2 + c^2}.
$$
Apply the Pythagorean theorem twice. The base diagonal $e$ satisfies $e^2 = a^2 + b^2$. This diagonal and the vertical edge $c$ form the legs of a right triangle with hypotenuse $d$, so $d^2 = e^2 + c^2$. For dimensions $6$, $3$ and $2$, the diagonal has length $d = \sqrt{36 + 9 + 4} = \sqrt{49} = 7$. In a cube of edge length $l$, the diagonal has length $\sqrt{3l^2} = l\sqrt{3}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 7.7,1.2 7.7,3.2" linee="0,0 6,0 6,2 0,2 0,0;0,2 1.7,3.2 7.7,3.2 6,2;6,0 7.7,1.2 7.7,3.2;0,0 7.7,3.2" segmenti="0,0,1.7,1.2;1.7,1.2,7.7,1.2;1.7,1.2,1.7,3.2;0,0,7.7,1.2" etichette="2.9,-0.5,6;7.05,0.25,3;7.85,2.05,2;3.3,1.65,d;4.6,0.35,e" xmin=-0.7 xmax=8.6 ymin=-0.8 ymax=3.8 legenda=0 titolo="A rectangular prism with dimensions $6$, $3$ and $2$. The base diagonal $e$ and a vertical edge are the legs of a right triangle whose hypotenuse is the space diagonal $d$"}

:::definizione{#cilindro titolo="Cylinder"}
Rotating a rectangle about one of its sides produces a **cylinder**. The bases are congruent disks of radius $r$. The distance between them is the height $h$. As with a prism, the volume is the base area multiplied by the height.
$$
V = \pi r^2 h, \qquad S_l = 2\pi r h, \qquad S_t = 2\pi r h + 2\pi r^2.
$$
Cut the lateral surface along a vertical segment and unroll it to obtain a rectangle. Its width is the circumference $2\pi r$ of the base and its height is $h$. A cylinder with $r = 3$ and $h = 5$ has volume $9\pi \cdot 5 = 45\pi$, lateral surface area $6\pi \cdot 5 = 30\pi$ and total surface area $30\pi + 18\pi = 48\pi$.
:::

:::definizione{#piramide-e-cono titolo="Pyramid and cone"}
A **pyramid** has a polygonal base and triangular lateral faces meeting at a common vertex, its apex. Its height is the distance from the apex to the plane of the base. In a **regular pyramid** the base is a regular polygon and the lateral faces are congruent isosceles triangles. The altitude of each lateral face is the slant height. A **cone** is formed by rotating a right triangle around one of its legs. Its base is a disk of radius $r$ and the **slant height** of the cone is the hypotenuse of the triangle.

The volume of a pyramid or cone is one third of the product of its base area and height.
$$
V = \frac{1}{3}\,A_b \cdot h, \qquad V_{\text{cone}} = \frac{1}{3}\,\pi r^2 h.
$$
For example, a cube of edge length $l$ can be divided into three congruent pyramids. They share one vertex of the cube as their apex. The three faces opposite that vertex are their bases, and their heights equal the edge length. Each pyramid has volume $\dfrac{1}{3}\,l^3$.

With $a$ denoting the slant height and $p$ the base perimeter, the lateral surface areas are
$$
S_l = \frac{p \cdot a}{2} \ \text{ for the regular pyramid}, \qquad S_l = \pi r a \ \text{ for the cone}.
$$
The slant height is the hypotenuse of a right triangle. For a cone, the legs are the height and the radius. For a regular square pyramid, they are the height and half the side length of the base.

- A cone with $r = 3$ and $h = 4$ has slant height $\sqrt{9 + 16} = 5$, volume $\dfrac{1}{3} \cdot 9\pi \cdot 4 = 12\pi$ and lateral surface area $\pi \cdot 3 \cdot 5 = 15\pi$.
- A regular square pyramid with base side length $10$ and height $12$ has slant height $\sqrt{12^2 + 5^2} = 13$, volume $\dfrac{1}{3} \cdot 100 \cdot 12 = 400$ and lateral surface area $\dfrac{40 \cdot 13}{2} = 260$.
:::

::grafico{assi=0 uguale=1 poligoni="6.2,0 8,0 6.2,2.4" linee="-1.8,0 -1.78,-0.07 -1.74,-0.13 -1.66,-0.19 -1.56,-0.25 -1.43,-0.3 -1.27,-0.35 -1.1,-0.4 -0.9,-0.43 -0.69,-0.46 -0.47,-0.48 -0.23,-0.5 0,-0.5 0.23,-0.5 0.47,-0.48 0.69,-0.46 0.9,-0.43 1.1,-0.4 1.27,-0.35 1.43,-0.3 1.56,-0.25 1.66,-0.19 1.74,-0.13 1.78,-0.07 1.8,0;1.8,3 1.78,3.07 1.74,3.13 1.66,3.19 1.56,3.25 1.43,3.3 1.27,3.35 1.1,3.4 0.9,3.43 0.69,3.46 0.47,3.48 0.23,3.5 0,3.5 -0.23,3.5 -0.47,3.48 -0.69,3.46 -0.9,3.43 -1.1,3.4 -1.27,3.35 -1.43,3.3 -1.56,3.25 -1.66,3.19 -1.74,3.13 -1.78,3.07 -1.8,3 -1.78,2.93 -1.74,2.87 -1.66,2.81 -1.56,2.75 -1.43,2.7 -1.27,2.65 -1.1,2.6 -0.9,2.57 -0.69,2.54 -0.47,2.52 -0.23,2.5 0,2.5 0.23,2.5 0.47,2.52 0.69,2.54 0.9,2.57 1.1,2.6 1.27,2.65 1.43,2.7 1.56,2.75 1.66,2.81 1.74,2.87 1.78,2.93 1.8,3;-1.8,0 -1.8,3;1.8,0 1.8,3;4.4,0 4.42,-0.07 4.46,-0.13 4.54,-0.19 4.64,-0.25 4.77,-0.3 4.93,-0.35 5.1,-0.4 5.3,-0.43 5.51,-0.46 5.73,-0.48 5.97,-0.5 6.2,-0.5 6.43,-0.5 6.67,-0.48 6.89,-0.46 7.1,-0.43 7.3,-0.4 7.47,-0.35 7.63,-0.3 7.76,-0.25 7.86,-0.19 7.94,-0.13 7.98,-0.07 8,0;4.4,0 6.2,2.4 8,0" segmenti="1.8,0,1.74,0.13;1.74,0.13,1.56,0.25;1.56,0.25,1.27,0.35;1.27,0.35,0.9,0.43;0.9,0.43,0.47,0.48;0.47,0.48,0,0.5;0,0.5,-0.47,0.48;-0.47,0.48,-0.9,0.43;-0.9,0.43,-1.27,0.35;-1.27,0.35,-1.56,0.25;-1.56,0.25,-1.74,0.13;-1.74,0.13,-1.8,0;8,0,7.94,0.13;7.94,0.13,7.76,0.25;7.76,0.25,7.47,0.35;7.47,0.35,7.1,0.43;7.1,0.43,6.67,0.48;6.67,0.48,6.2,0.5;6.2,0.5,5.73,0.48;5.73,0.48,5.3,0.43;5.3,0.43,4.93,0.35;4.93,0.35,4.64,0.25;4.64,0.25,4.46,0.13;4.46,0.13,4.4,0;0,0,0,3;0,0,1.8,0;6.2,0,6.2,2.4;6.2,0,8,0" etichette="0.7,0.08,r;-0.4,1.5,h;6.9,0.08,r;5.8,1,h;7.3,1.35,a" xmin=-2.5 xmax=8.7 ymin=-0.9 ymax=3.8 legenda=0 titolo="A cylinder and a cone with base radius $r$ and height $h$. The slant height $a$ of the cone is the hypotenuse of the right triangle with legs $r$ and $h$"}

:::definizione{#sfera titolo="Sphere"}
A **solid sphere** with center $O$ and radius $r$ consists of all points in space whose distance from $O$ is at most $r$. Its surface area and volume are
$$
S = 4\pi r^2, \qquad V = \frac{4}{3}\,\pi r^3.
$$
The surface area is four times the area of a disk of radius $r$. A sphere of radius $6$ has surface area $4\pi \cdot 36 = 144\pi$ and volume $\dfrac{4}{3}\,\pi \cdot 216 = 288\pi$.
:::

:::definizione{#unita-di-misura titolo="Units of area and volume"}
To convert units, square the length conversion factor for areas and cube it for volumes. Since $1\,\mathrm{m} = 100\,\mathrm{cm}$,
$$
1\,\mathrm{m}^2 = 100^2\,\mathrm{cm}^2 = 10\,000\,\mathrm{cm}^2, \qquad 1\,\mathrm{m}^3 = 100^3\,\mathrm{cm}^3 = 1\,000\,000\,\mathrm{cm}^3.
$$
A square of side length $1\,\mathrm{m}$ contains $100$ rows of $100$ squares of side length $1\,\mathrm{cm}$. An area of $4500\,\mathrm{cm}^2$ is therefore equal to $\dfrac{4500}{10\,000} = 0{,}45\,\mathrm{m}^2$.

A **liter** is the volume of a cube with edge length one decimeter, or $10\,\mathrm{cm}$. One meter contains $10$ decimeters, so one cubic meter contains $10^3 = 1000$ liters.
:::

## Areas and volumes of similar figures

:::teorema{#rapporto-aree-volumi titolo="Ratios of areas and volumes of similar figures"}
Two plane figures or solids are **similar** if one is a scaled copy of the other. Multiply every length in the first by the same positive number $k$, called the scale factor, to obtain the corresponding length in the second.

- Side lengths, heights, radii and perimeters are multiplied by $k$.
- Areas are multiplied by $k^2$.
- Volumes are multiplied by $k^3$.

Area scales with the product of two lengths and volume with the product of three. Each length is multiplied by $k$. For two cubes with edge lengths $2$ and $6$, the scale factor is $k = 3$. Their surface areas are $24$ and $216 = 24 \cdot 9$, and their volumes are $8$ and $216 = 8 \cdot 27$.

On a map with a scale of $1 : 1000$, actual distances are $1000$ times the corresponding map distances. A length of $1\,\mathrm{cm}$ on the map represents $1000\,\mathrm{cm} = 10\,\mathrm{m}$, and an area of $1\,\mathrm{cm}^2$ represents $1000^2\,\mathrm{cm}^2 = 1\,000\,000\,\mathrm{cm}^2$, or $100\,\mathrm{m}^2$.
:::

## Shortcuts for multiple-choice questions

:::esempio{titolo="Pythagorean triples and their multiples"}
If two sides of a right triangle match two numbers in a Pythagorean triple multiplied by a common factor, multiply the third number by that factor too. For example, legs of lengths $21$ and $28$ correspond to $7 \cdot 3$ and $7 \cdot 4$, so the hypotenuse has length $7 \cdot 5 = 35$.
:::

:::esempio{titolo="Estimating with an approximate value of pi"}
Using $\pi \approx 3$ slightly underestimates a circle’s area. When the choices are far apart, this may be enough to identify the answer. A circle of radius $10$ has an area close to $3 \cdot 100 = 300$. Of the choices $31{,}4$, $62{,}8$, $314$ and $628$, only $314$ is near the estimate.
:::

:::esempio{titolo="Checking the unit of measurement"}
Check whether the answer should be a length, area or volume. For a circle of radius $5\,\mathrm{cm}$, the circumference is $10\pi\,\mathrm{cm}$ and the area is $25\pi\,\mathrm{cm}^2$. Convert all lengths to the same unit before calculating. A rectangle measuring $50\,\mathrm{cm}$ by $2\,\mathrm{m}$ has area $0{,}5 \cdot 2 = 1\,\mathrm{m}^2$.
:::

:::esempio{titolo="Doubling the dimensions"}
Doubling all lengths multiplies areas by $2^2 = 4$ and volumes by $2^3 = 8$. For example, doubling the radius quadruples the area of a disk and multiplies the volume of a sphere by $8$.
:::
