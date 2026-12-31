---
titolo: "Analytic geometry"
sommario: "Cartesian coordinates, distance and midpoints, and equations of lines, parabolas, circles, ellipses and hyperbolas."
---

## The Cartesian plane, distance and midpoints

:::definizione{#coordinate-cartesiane titolo="Cartesian coordinates"}
The **Cartesian plane** has two perpendicular, directed lines called the coordinate axes. The horizontal axis, denoted by $x$, measures the **abscissa** of each point. The vertical axis, denoted by $y$, measures its **ordinate**. The axes intersect at the **origin**, denoted by $O$.

Each point $P$ in the plane is identified by an ordered pair of real numbers, its coordinates, written $P(x; y)$. The abscissa $x$ indicates the horizontal displacement from the origin, to the right if positive and to the left if negative. The ordinate $y$ indicates the vertical displacement, upward if positive and downward if negative. To reach $A(3; 2)$ from the origin, move $3$ units to the right and $2$ units up.

The axes divide the plane into four **quadrants**, numbered counterclockwise from the upper right. The signs of the coordinates determine the quadrant. Point $B(-2; 3)$ has a negative abscissa and a positive ordinate, so it lies in the second quadrant. Points on the $x$-axis have ordinate $0$ and points on the $y$-axis have abscissa $0$.
:::

::grafico{uguale=1 xmin=-5 xmax=5 ymin=-5 ymax=5 punti="3,2,pieno,A;-2,3,pieno,B;-3,-2,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2" etichette="1.5,4.2,Quadrant I;-4.7,4.2,Quadrant II;-4.7,-4.4,Quadrant III;1.5,-4.4,Quadrant IV" titolo="Points $A(3; 2)$, $B(-2; 3)$, $C(-3; -2)$ and $D(2; -3)$ lie in the four quadrants. The dashed lines show the abscissa and ordinate of $A$"}

:::teorema{#distanza-tra-due-punti titolo="Distance between two points"}
To get from $A(1; 2)$ to $B(5; 5)$, move $5 - 1 = 4$ units horizontally and $5 - 2 = 3$ units vertically. These two displacements form the legs of a right triangle with hypotenuse $AB$. By the Pythagorean theorem, the square of the hypotenuse is the sum of the squares of the legs, so the length of $AB$ is
$$
\sqrt{4^2 + 3^2} = \sqrt{25} = 5.
$$
The same reasoning applies to any two points $A(x_1; y_1)$ and $B(x_2; y_2)$. The **distance** between them, denoted by $AB$, is
$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$
Both differences are squared, so the order of subtraction makes no difference. If the two points have the same vertical coordinate, the distance is $|x_2 - x_1|$. For example, the distance between $(-2; 4)$ and $(6; 4)$ is $8$.
:::

::grafico{uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=6 linee="1,2 5,5" segmenti="1,2,5,2;5,2,5,5" punti="1,2;5,5" etichette="0.45,2.1,A;5.2,5.15,B;2.9,1.5,4;5.2,3.4,3;2.5,3.9,5" titolo="Segment $AB$ is the hypotenuse of a right triangle with legs of lengths $4$ and $3$, so $AB = \sqrt{4^2 + 3^2} = 5$"}

:::teorema{#punto-medio titolo="Midpoint of a line segment"}
The **midpoint** of a segment is the point on the segment equidistant from both endpoints. Its coordinates are the averages of the corresponding coordinates of the endpoints $A(x_1; y_1)$ and $B(x_2; y_2)$.
$$
M\left(\frac{x_1 + x_2}{2};\ \frac{y_1 + y_2}{2}\right).
$$
For $A(1; 2)$ and $B(5; 5)$, the midpoint is $M\left(3; \dfrac{7}{2}\right)$ because $\dfrac{1 + 5}{2} = 3$ and $\dfrac{2 + 5}{2} = \dfrac{7}{2}$.

The same formula gives the coordinates of an endpoint when the other endpoint and the midpoint are known. If $A(2; -1)$ and the midpoint is $M(4; 3)$, the abscissa $x_2$ of $B$ satisfies $\dfrac{2 + x_2}{2} = 4$, so $x_2 = 6$. The ordinate $y_2$ satisfies $\dfrac{-1 + y_2}{2} = 3$, so $y_2 = 7$. The other endpoint is $B(6; 7)$.
:::

## Equation of a line

:::definizione{#equazione-esplicita titolo="Slope-intercept form of a line"}
A taxi charges a flat fee of $3$ euros plus $2$ euros per kilometer. If $x$ is the distance traveled in kilometers and $y$ the cost in euros, then $y = 2x + 3$. All points $(x; y)$ satisfying this equation, such as $(0; 3)$, $(1; 5)$ and $(2; 7)$, lie on a straight line.

Every nonvertical line has an equation of the form
$$
y = mx + q,
$$
called the **slope-intercept form**. The number $q$ is the **y-intercept**. The line intersects the $y$-axis at $(0; q)$. The number $m$ is the **slope** and gives the change in $y$ when $x$ increases by $1$. In the taxi example, $q = 3$ is the flat fee and $m = 2$ is the cost per kilometer.
:::

::grafico{f="2*x+3" xmin=-3 xmax=5 ymin=-2 ymax=12 punti="0,3;1,5;2,7" segmenti="1,5,2,5;2,5,2,7" etichette="1.4,4.1,1;2.15,5.8,2" titolo="The line $y = 2x + 3$ intersects the $y$-axis at $(0; 3)$. When the abscissa increases by $1$, the ordinate increases by $2$"}

:::teorema{#appartenenza titolo="Determining whether a point lies on a curve"}
A point lies on a curve if and only if its coordinates satisfy the equation of the curve. This test works for straight lines and for all the other curves studied here.

The point $(4; 11)$ lies on the line $y = 2x + 3$ because $2 \cdot 4 + 3 = 11$. The point $(5; 12)$ lies off the line because $2 \cdot 5 + 3 = 13$, and $13$ differs from $12$. We can also use this test to find an unknown coefficient. The line $y = kx - 1$ passes through $(2; 5)$ when $5 = 2k - 1$, so $k = 3$.
:::

:::teorema{#coefficiente-angolare titolo="Finding the slope from two points"}
The slope of the line through two points $A(x_1; y_1)$ and $B(x_2; y_2)$ with $x_1 \neq x_2$ is the ratio of the vertical change to the horizontal change.
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
For $A(2; 1)$ and $B(6; 3)$, the slope is $m = \dfrac{3 - 1}{6 - 2} = \dfrac{2}{4} = \dfrac{1}{2}$. Any two distinct points on this line give the same ratio.

The sign of $m$ tells us how the line runs from left to right.

- If $m > 0$, the line **rises**. As $x$ increases, $y$ increases.
- If $m < 0$, the line **falls**. As $x$ increases, $y$ decreases.
- If $m = 0$, the line is horizontal and its equation is $y = q$.

A **vertical** line has equation $x = h$, because all its points have the same abscissa $h$. For a vertical line the slope is not defined, since in the formula the denominator $x_2 - x_1$ is zero.
:::

:::definizione{#equazione-implicita titolo="Implicit equation of a line"}
Every line in the plane, including a vertical line, has an equation of the form
$$
ax + by + c = 0,
$$
where $a$ and $b$ cannot both be zero. This is the **implicit form** of the equation. If $b \neq 0$, solve for $y$ to obtain the slope-intercept form.
$$
y = -\frac{a}{b}\,x - \frac{c}{b}, \qquad m = -\frac{a}{b}, \qquad q = -\frac{c}{b}.
$$
For the line $2x + 5y - 10 = 0$, rearranging gives $5y = -2x + 10$, so $y = -\dfrac{2}{5}x + 2$. The slope is $-\dfrac{2}{5}$ and the y-intercept is $2$.

To find the intercepts, set each coordinate in turn to zero. Setting $y = 0$ gives $x = 5$, so the line meets the $x$-axis at $(5; 0)$. Setting $x = 0$ gives $y = 2$, so the line meets the $y$-axis at $(0; 2)$.
:::

:::teorema{#retta-per-due-punti titolo="Finding a line from a point and a slope or from two points"}
The line through $P(x_0; y_0)$ with slope $m$ has the point-slope equation
$$
y - y_0 = m\,(x - x_0).
$$
To derive this equation, take $P$ and any other point $(x; y)$ on the line. Their slope $\dfrac{y - y_0}{x - x_0}$ must equal $m$. For $P(2; 1)$ and $m = 3$, we obtain $y - 1 = 3(x - 2)$, or equivalently $y = 3x - 5$.

Given two points with different horizontal coordinates, first calculate $m$, then use either point in the point-slope equation. For $A(1; 4)$ and $B(3; -2)$, we get
$$
\begin{aligned}
m &= \frac{-2 - 4}{3 - 1} = -3\\[6pt]
y - 4 &= -3(x - 1)\\[6pt]
y &= -3x + 7
\end{aligned}
$$
The coordinates of $B$ satisfy this equation because $-3 \cdot 3 + 7 = -2$. If two distinct points have the same horizontal coordinate $h$, the line is vertical and its equation is $x = h$.
:::

## Parallel, perpendicular and intersecting lines

:::teorema{#rette-parallele-e-perpendicolari titolo="Parallel and perpendicular lines"}
Consider two distinct nonvertical lines with slopes $m$ and $m'$. The symbol $m'$ is read “m prime”.

- The two lines are **parallel** if and only if $m = m'$.
- If neither line is parallel to the axes, that is, if $m \neq 0$ and $m' \neq 0$, the two lines are **perpendicular** if and only if $m \cdot m' = -1$, i.e. $m' = -\dfrac{1}{m}$.

Parallel lines make the same angle with the $x$-axis and therefore have the same slope. For example, $y = 2x + 1$ and $y = 2x - 4$ are parallel. For a line with a nonzero slope, the slope of a perpendicular line is its negative reciprocal. Lines perpendicular to $y = 2x + 1$ have slope $-\dfrac{1}{2}$. One example is $y = -\dfrac{1}{2}x + 3$. A horizontal line and a vertical line are always perpendicular.

To derive the perpendicularity condition, apply the Pythagorean theorem to the triangle with vertices at the origin and at the points $(1; m)$ and $(1; m')$ on the lines $y = mx$ and $y = m'x$, respectively.
:::

:::teorema{#intersezione-di-due-rette titolo="Intersection of two lines"}
The coordinates of an intersection satisfy both equations. To find the intersection of the lines $y = x + 1$ and $y = -2x + 10$, solve the system
$$
\begin{cases} y = x + 1\\ y = -2x + 10 \end{cases}
$$
Equating the right-hand sides gives $x + 1 = -2x + 10$, so $3x = 9$ and $x = 3$. Substituting into the first equation gives $y = 4$. The lines intersect at $(3; 4)$.

For two nonvertical lines, the number of intersections depends on their slopes and y-intercepts.

- If $m \neq m'$, the lines **intersect** at exactly one point.
- If $m = m'$ and $q \neq q'$, the lines are distinct and parallel, so the system has no solution.
- If $m = m'$ and $q = q'$, both equations represent the same line.

For more on solving systems of equations, see the chapter on equations.
:::

:::teorema{#distanza-punto-retta titolo="Distance from a point to a line"}
The **distance** from a point $P$ to a line is the length of the perpendicular segment from $P$ to that line. For the point $P(x_0; y_0)$ and the line $ax + by + c = 0$, the distance is
$$
d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.
$$
To find the numerator, substitute the coordinates of $P$ into the left-hand side of the equation and take the absolute value. The denominator is the square root of the sum of the squares of the coefficients of $x$ and $y$. For the point $P(2; 3)$ and the line $3x + 4y - 8 = 0$, we get
$$
d = \frac{|3 \cdot 2 + 4 \cdot 3 - 8|}{\sqrt{3^2 + 4^2}} = \frac{10}{5} = 2.
$$
First write the equation in implicit form. For example, rewrite $y = 2x + 1$ as $2x - y + 1 = 0$. For a horizontal line $y = k$, the distance from $P$ is $|y_0 - k|$. For a vertical line $x = h$, it is $|x_0 - h|$.
:::

::grafico{f="2-0.75*x" legenda="3x + 4y - 8 = 0" uguale=1 xmin=-2 xmax=5 ymin=-1 ymax=5 punti="2,3;0.8,1.4" segmenti="2,3,0.8,1.4" etichette="2.15,3.15,P;0.35,1.15,H;1.65,2.0,d = 2" titolo="The distance from $P(2; 3)$ to the line $3x + 4y - 8 = 0$ is the length of segment $PH$, which is perpendicular to the line"}

:::teorema{#area-del-triangolo titolo="Area of a triangle given its vertices"}
The area of a triangle is half the product of a base and its corresponding height. In the Cartesian plane the base is the distance between two vertices and the height is the distance of the third vertex from the line passing through the first two.

If one side is parallel to an axis, read the base and height directly from the coordinates. In the triangle with vertices $A(0; 0)$, $B(4; 0)$ and $C(1; 3)$, the base $AB$ lies on the $x$-axis and has length $4$. The height is the vertical coordinate of $C$, namely $3$, so the area is $\dfrac{4 \cdot 3}{2} = 6$.

In the triangle with vertices $A(0; 1)$, $B(4; 4)$ and $C(3; -2)$, no side is parallel to either axis. The base has length $AB = \sqrt{4^2 + 3^2} = 5$. The line through $AB$ has slope $\dfrac{3}{4}$ and y-intercept $1$, so its equation is $y = \dfrac{3}{4}x + 1$, or equivalently $3x - 4y + 4 = 0$. The height $h$ is the distance from $C$ to this line.
$$
h = \frac{|3 \cdot 3 - 4 \cdot (-2) + 4|}{\sqrt{3^2 + 4^2}} = \frac{21}{5}, \qquad \text{area} = \frac{1}{2} \cdot 5 \cdot \frac{21}{5} = \frac{21}{2}.
$$
:::

## Parabolas

:::definizione{#parabola titolo="Parabola with a vertical axis"}
The points satisfying $y = x^2$, including $(-2; 4)$, $(-1; 1)$, $(0; 0)$, $(1; 1)$ and $(2; 4)$, form a **parabola**. Opposite horizontal coordinates give the same vertical coordinate, so this curve is symmetric about the $y$-axis.

In general, a parabola with a vertical axis has an equation of the form
$$
y = ax^2 + bx + c, \qquad a \neq 0.
$$
The curve is symmetric about a vertical line called the **axis** of the parabola. The point where the parabola meets its axis is the **vertex**. The sign of $a$ determines its **concavity**.

- If $a > 0$, the parabola opens upward and its vertex is the lowest point on the curve.
- If $a < 0$, the parabola opens downward and its vertex is the highest point on the curve.

The parabola $y = 3x^2 - x + 2$ opens upward, while $y = -x^2 + 5$ opens downward.
:::

:::teorema{#vertice-e-asse titolo="Vertex and axis of a parabola"}
The vertex $V$ of the parabola $y = ax^2 + bx + c$ has horizontal coordinate
$$
x_V = -\frac{b}{2a},
$$
and the axis is the vertical line $x = -\dfrac{b}{2a}$. To find the vertical coordinate $y_V$, substitute $x_V$ into the equation of the parabola. For $y = x^2 - 4x + 3$, we get $x_V = -\dfrac{-4}{2 \cdot 1} = 2$ and $y_V = 2^2 - 4 \cdot 2 + 3 = -1$, so the vertex is $V(2; -1)$ and the axis is $x = 2$.

This formula follows from symmetry. Points on the parabola with vertical coordinate $c$ satisfy $ax^2 + bx = 0$, or $x(ax + b) = 0$. Their horizontal coordinates are $0$ and $-\dfrac{b}{a}$. The axis lies halfway between them, at $-\dfrac{b}{2a}$. If these points coincide, the point is the vertex itself.

The vertical coordinate of the vertex is the minimum value of $y$ when $a > 0$ and the maximum when $a < 0$. Suppose a company’s revenue in euros is $R = -x^2 + 40x$, where $x$ is the selling price in euros. Revenue is greatest at a price of $x = -\dfrac{40}{2 \cdot (-1)} = 20$ euros, and the maximum revenue is $-20^2 + 40 \cdot 20 = 400$ euros.
:::

:::teorema{#intersezioni-con-gli-assi titolo="Intercepts of a parabola"}
The parabola $y = ax^2 + bx + c$ meets the $y$-axis at $(0; c)$, as we see by setting $x = 0$.

To find the intersections with the $x$-axis, set $y = 0$ and solve the quadratic equation $ax^2 + bx + c = 0$. The number of solutions depends on the **discriminant** $\Delta = b^2 - 4ac$, discussed in the chapter on equations. The letter $\Delta$ is read “delta”.

- If $\Delta > 0$, the parabola meets the $x$-axis at two points.
- If $\Delta = 0$, the parabola meets the $x$-axis only at its vertex.
- If $\Delta < 0$, the parabola never meets the $x$-axis.

For $y = x^2 - 4x + 3$, the intersection with the $y$-axis is $(0; 3)$. The equation $x^2 - 4x + 3 = 0$ has discriminant $16 - 12 = 4$ and solutions $x = 1$ and $x = 3$, so the intersections with the $x$-axis are $(1; 0)$ and $(3; 0)$.
:::

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=6 asintoti="x=2" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.5,V" titolo="The parabola $y = x^2 - 4x + 3$ has vertex $V(2; -1)$ and axis $x = 2$ (dashed). It intersects the coordinate axes at $(1; 0)$, $(3; 0)$ and $(0; 3)$"}

:::teorema{#parabola-e-retta titolo="Intersections of a parabola and a line"}
To find the intersections of the parabola $y = ax^2 + bx + c$ and the line $y = mx + q$, equate the right-hand sides of their equations. This gives a quadratic equation in $x$. Its discriminant $\Delta$ tells us how the line meets the parabola.

- If $\Delta > 0$, the line is a **secant** and crosses the parabola at two points.
- If $\Delta = 0$, the line is **tangent** to the parabola at a single point.
- If $\Delta < 0$, the line is **external** and never meets the parabola.

For the parabola $y = x^2$ and the line $y = x + 2$, we get $x^2 = x + 2$, or $x^2 - x - 2 = 0$. The discriminant is $1 + 8 = 9$ and the solutions are $x = -1$ and $x = 2$. Substituting these into the equation of the line gives the intersection points $(-1; 1)$ and $(2; 4)$.

For the same parabola and the line $y = 2x - 1$, we get $x^2 - 2x + 1 = 0$, or $(x - 1)^2 = 0$. The discriminant is zero and the only solution is $x = 1$, so the line is tangent to the parabola at $(1; 1)$.
:::

::grafico{f="x^2;x+2;2*x-1" xmin=-3 xmax=4 ymin=-2 ymax=8 punti="-1,1;2,4;1,1" titolo="The line $y = x + 2$ intersects the parabola $y = x^2$ at $(-1; 1)$ and $(2; 4)$. The line $y = 2x - 1$ is tangent to the parabola at $(1; 1)$"}

## Circles

:::definizione{#circonferenza titolo="Equation of a circle"}
The **circle** with center $C$ and radius $r$ is the set of all points in the plane at distance $r$ from $C$. Point $P(x; y)$ is at distance $3$ from $C(2; 1)$ when $\sqrt{(x - 2)^2 + (y - 1)^2} = 3$. Squaring both sides gives the equation of the circle with center $(2; 1)$ and radius $3$.
$$
(x - 2)^2 + (y - 1)^2 = 9.
$$
In general, a circle with center $C(x_C; y_C)$ and radius $r > 0$ has equation
$$
(x - x_C)^2 + (y - y_C)^2 = r^2.
$$
If the center is the origin, the equation becomes $x^2 + y^2 = r^2$.

The left-hand side is the squared distance from $(x; y)$ to the center. Comparing it with $r^2$ tells us where the point lies. In our example, $(5; 1)$ lies on the circle because $(5 - 2)^2 + (1 - 1)^2 = 9$. The point $(3; 2)$ lies inside because $1 + 1 = 2$ is less than $9$. The point $(6; 3)$ lies outside because $16 + 4 = 20$ is greater than $9$.
:::

:::teorema{#centro-e-raggio titolo="Finding the center and radius from the expanded equation"}
Expanding the squares and collecting all terms on the left gives
$$
x^2 + y^2 + ax + by + c = 0.
$$
The terms $x^2$ and $y^2$ have the same coefficient and there is no $xy$ term. The center and radius are
$$
C\left(-\frac{a}{2};\ -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}.
$$
For $x^2 + y^2 - 4x - 2y - 4 = 0$, we have $a = -4$, $b = -2$ and $c = -4$. The center is $C(2; 1)$ and the radius is $r = \sqrt{4 + 1 + 4} = 3$.

These formulas follow from **completing the square** twice. To the terms $x^2 - 4x$ add $4$ to obtain $(x - 2)^2$, and to the terms $y^2 - 2y$ add $1$ to obtain $(y - 1)^2$. Add the same quantities to the right-hand side.
$$
\begin{aligned}
x^2 - 4x + y^2 - 2y &= 4\\[6pt]
\left(x^2 - 4x + 4\right) + \left(y^2 - 2y + 1\right) &= 4 + 4 + 1\\[6pt]
(x - 2)^2 + (y - 1)^2 &= 9
\end{aligned}
$$
If $x^2$ and $y^2$ have a common nonzero coefficient other than $1$, first divide every term by that coefficient.
:::

:::attenzione
An equation of the form $x^2 + y^2 + ax + by + c = 0$ represents a circle only if $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. For $x^2 + y^2 + 2x + 5 = 0$ this quantity equals $1 + 0 - 5 = -4$. The equation is $(x + 1)^2 + y^2 = -4$ and no point satisfies it, because a sum of squares is not negative.
:::

:::teorema{#retta-e-circonferenza titolo="Relative positions of a line and a circle"}
To determine how a line meets a circle with center $C$ and radius $r$, compare $r$ with the distance $d$ from the center to the line.

- If $d < r$, the line is a **secant** and intersects the circle at two points.
- If $d = r$, the line is **tangent** to the circle at a single point.
- If $d > r$, the line is **external** and never meets the circle.

The circle $x^2 + y^2 = 4$ is centered at the origin and has radius $2$. The distance from the origin to the line $3x + 4y + c = 0$ is $\dfrac{|c|}{5}$. The line $3x + 4y - 5 = 0$ is a secant because $d = 1$. The line $3x + 4y - 10 = 0$ is tangent because $d = 2$. The line $3x + 4y - 15 = 0$ is external because $d = 3$.
:::

::grafico{f="(5-3*x)/4;(10-3*x)/4;(15-3*x)/4" curve="2*cos(t),2*sin(t),0,6.2832" legenda="3x + 4y - 5 = 0;3x + 4y - 10 = 0;3x + 4y - 15 = 0" uguale=1 xmin=-5 xmax=7 ymin=-5 ymax=6 punti="1.2,1.6" titolo="The circle $x^2 + y^2 = 4$ and the lines $3x + 4y - 5 = 0$ (secant), $3x + 4y - 10 = 0$ (tangent) and $3x + 4y - 15 = 0$ (external)"}

:::teorema{#tangente-in-un-punto titolo="Tangent line at a point on a circle"}
The tangent to a circle at $P$ is perpendicular to the radius joining the center to $P$. When both slopes are defined, one is the negative reciprocal of the other.

The circle $(x - 1)^2 + (y - 1)^2 = 5$ has center $C(1; 1)$ and passes through $P(3; 2)$ because $4 + 1 = 5$. The radius $CP$ has slope $\dfrac{2 - 1}{3 - 1} = \dfrac{1}{2}$, so the tangent has slope $-2$ and passes through $P$. Its equation is
$$
y - 2 = -2(x - 3), \qquad \text{that is} \qquad y = -2x + 8.
$$
:::

## Ellipses and hyperbolas

:::definizione{#ellisse titolo="Standard form of an ellipse"}
The standard equation of an **ellipse** centered at the origin with axes along the coordinate axes is
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
This closed curve is symmetric about both coordinate axes. Setting $y = 0$ gives $x^2 = a^2$, so the ellipse meets the $x$-axis at $(-a; 0)$ and $(a; 0)$. Setting $x = 0$ gives $y^2 = b^2$, so it meets the $y$-axis at $(0; -b)$ and $(0; b)$. These four points are the **vertices**. The lengths of the semiaxes are $a$ and $b$.

For the ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$, we have $a = 5$ and $b = 3$. The vertices are $(\pm 5; 0)$ and $(0; \pm 3)$, where $\pm$ is read “plus or minus”. The equation $9x^2 + 25y^2 = 225$ represents the same ellipse, as we can see by dividing both sides by $225$. If $a = b$, the standard equation reduces to $x^2 + y^2 = a^2$, the equation of a circle of radius $a$.
:::

::grafico{curve="5*cos(t),3*sin(t),0,6.2832" legenda=0 uguale=1 xmin=-8 xmax=8 ymin=-6 ymax=6 punti="5,0;-5,0;0,3;0,-3" titolo="The ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ has vertices at $(\pm 5; 0)$ and $(0; \pm 3)$. The semiaxis along the $x$-axis has length $5$ and the one along the $y$-axis has length $3$"}

:::definizione{#iperbole titolo="Standard form of a hyperbola"}
Changing the plus sign in the equation of the ellipse to a minus sign gives the standard equation of a hyperbola opening to the left and right.
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
The curve has two separate **branches**. Setting $y = 0$ gives $x^2 = a^2$, so its **vertices** are $(-a; 0)$ and $(a; 0)$. Setting $x = 0$ gives $-\dfrac{y^2}{b^2} = 1$, which has no real solution, so the hyperbola never meets the $y$-axis.

The two **asymptotes** of the hyperbola are
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x.
$$
An asymptote is a line that the curve approaches arbitrarily closely as it extends away from the origin. When the absolute value of $x$ is large, $1$ is negligible compared with either squared term. Dropping it gives $\dfrac{x^2}{a^2} = \dfrac{y^2}{b^2}$, or $y = \pm\dfrac{b}{a}x$, the equations of the asymptotes. For example, the hyperbola $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ has vertices $(\pm 5; 0)$ and asymptotes $y = \pm\dfrac{3}{5}x$.
:::

::grafico{curve="5/cos(t),3*tan(t),-1.04,4.18" legenda=0 uguale=1 xmin=-10 xmax=10 ymin=-6 ymax=6 segmenti="-10,-6,10,6;-10,6,10,-6" punti="5,0;-5,0" titolo="The hyperbola $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ with vertices $(\pm 5; 0)$ and asymptotes $y = \pm\dfrac{3}{5}x$ (dashed)"}

:::definizione{#iperbole-equilatera titolo="Rectangular hyperbola"}
The equation
$$
xy = k, \qquad k \neq 0,
$$
describes a **rectangular hyperbola** whose asymptotes are the coordinate axes. Solving for $y$ gives $y = \dfrac{k}{x}$ with $x \neq 0$. If $k > 0$, the coordinates have the same sign and the branches lie in the first and third quadrants. If $k < 0$, they lie in the second and fourth quadrants.

This curve represents two **inversely proportional** quantities, whose product is constant. With a fixed budget of $120$ euros, the unit price $x$ and quantity purchased $y$ satisfy $xy = 120$. At $4$ euros per unit you can buy $30$ units. At $8$ euros per unit you can buy $15$. Doubling the price halves the quantity.
:::

## Identifying a curve from its equation

:::definizione{#luogo-geometrico titolo="Locus"}
A **locus** is the set of all points in the plane satisfying a given property. A circle is the locus of points at distance $r$ from its center. In the Cartesian plane the property can be expressed as an equation in the unknowns $x$ and $y$.

To find the locus of points $P(x; y)$ equidistant from $A(0; 0)$ and $B(4; 0)$, equate the squares of the two distances.
$$
x^2 + y^2 = (x - 4)^2 + y^2.
$$
Expanding the square gives $0 = -8x + 16$, or $x = 2$. The locus is a vertical line called the **perpendicular bisector** of segment $AB$. It is perpendicular to the segment at its midpoint $(2; 0)$.
:::

:::teorema{#riconoscere-la-curva titolo="From the equation to the curve"}
The shape of the equation indicates the type of curve.

| Equation | Curve | Key features |
|---|---|---|
| $ax + by + c = 0$ | line | slope $-\dfrac{a}{b}$, if $b \neq 0$ |
| $y = ax^2 + bx + c$ | parabola with a vertical axis | opening direction, vertex |
| $x^2 + y^2 + ax + by + c = 0$ | circle, if the radius exists | center, radius |
| $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ | ellipse | semiaxes, vertices |
| $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ | hyperbola | vertices, asymptotes |
| $xy = k$ | rectangular hyperbola | asymptotes $x = 0$ and $y = 0$ |

A first-degree equation in $x$ and $y$ represents a line. If the highest power of the horizontal coordinate is $x^2$ and the equation expresses $y$ as a quadratic polynomial in that coordinate, the graph is a parabola with a vertical axis. To put an equation of the form $px^2 + qy^2 = s$ with $s > 0$ into standard form, divide both sides by $s$. The type of curve depends on $p$ and $q$.

- If $p$ and $q$ are positive and equal, the curve is a circle with center at the origin.
- If $p$ and $q$ are positive and different, the curve is an ellipse.
- If $p$ and $q$ have opposite signs, the curve is a hyperbola.
:::

:::esempio{titolo="Comparing four equations"}
- The equation $x^2 + y^2 = 9$ represents a circle with center at the origin and radius $3$.
- Dividing both sides of $4x^2 + y^2 = 16$ to obtain $\dfrac{x^2}{4} + \dfrac{y^2}{16} = 1$ requires a divisor of $16$. The curve is an ellipse with semiaxes of lengths $2$ along the $x$-axis and $4$ along the $y$-axis.
- The equation $x^2 - y^2 = 9$ becomes $\dfrac{x^2}{9} - \dfrac{y^2}{9} = 1$, so it represents a hyperbola with vertices $(\pm 3; 0)$ and asymptotes $y = \pm x$.
- The equation $x^2 - y - 9 = 0$ becomes $y = x^2 - 9$, so the curve is an upward-opening parabola with vertex $(0; -9)$.
:::

## Shortcuts for multiple-choice questions

:::esempio{titolo="Checking answers by substitution"}
If a question gives points and asks you to choose an equation, substitute the coordinates into each option. Exactly one line passes through the distinct points $(1; 3)$ and $(3; 7)$. The equation $y = 2x + 1$ works for both because $2 \cdot 1 + 1 = 3$ and $2 \cdot 3 + 1 = 7$.
:::

:::esempio{titolo="Using Pythagorean triples to find distances"}
The horizontal displacement, vertical displacement and distance between two points often form a Pythagorean triple. Common triples include $3, 4, 5$, $5, 12, 13$ and $8, 15, 17$ and their multiples, such as $6, 8, 10$. Between $A(2; -1)$ and $B(7; 11)$, the displacements are $5$ and $12$, so the distance is $13$.
:::

:::esempio{titolo="Finding the slope from the implicit equation"}
For a nonvertical line $ax + by + c = 0$, the slope is $-\dfrac{a}{b}$. For $4x - 6y + 1 = 0$ it is $\dfrac{4}{6} = \dfrac{2}{3}$. Parallel lines have proportional coefficients of $x$ and $y$, so $2x - 3y + 7 = 0$ is parallel to the previous line. To obtain a perpendicular line, swap the coefficients and reverse the sign of one. For example, $3x + 2y - 5 = 0$ has slope $-\dfrac{3}{2}$, and $\dfrac{2}{3} \cdot \left(-\dfrac{3}{2}\right) = -1$.
:::

:::esempio{titolo="Finding the vertex from the x-intercepts"}
When a parabola with a vertical axis crosses the $x$-axis twice, the horizontal coordinate of the vertex is the mean of the two intercepts. The parabola $y = (x - 1)(x - 7)$ meets the $x$-axis at $x = 1$ and $x = 7$, so $x_V = \dfrac{1 + 7}{2} = 4$ and $y_V = (4 - 1)(4 - 7) = -9$.
:::

:::esempio{titolo="Area of a triangle from its coordinates"}
The area of a triangle with vertices $(x_1; y_1)$, $(x_2; y_2)$ and $(x_3; y_3)$ is
$$
\frac{1}{2}\,\bigl|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\bigr|.
$$
This follows by expressing the base and height in terms of the coordinates and simplifying. For $A(0; 1)$, $B(4; 4)$ and $C(3; -2)$, we get $\dfrac{1}{2}\,|0 \cdot 6 + 4 \cdot (-3) + 3 \cdot (-3)| = \dfrac{21}{2}$.
:::
