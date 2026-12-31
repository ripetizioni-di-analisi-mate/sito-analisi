---
titolo: "Equations, inequalities and systems"
sommario: "Linear and quadratic equations, equations reducible to these forms, linear systems, inequalities, and equations and inequalities involving fractions, radicals or absolute values."
---

## Linear equations

:::definizione{#equazione-e-soluzione titolo="Equations and solutions"}
An **equation** is an equality between two expressions involving a letter, called the **unknown** and usually denoted by $x$. We seek the values that make the equality true. The expression to the left of $=$ is the **left-hand side**, and the expression to its right is the **right-hand side**. A **solution** is a number that makes both sides equal when substituted for the unknown.

The number $4$ is the solution of equation $3x - 5 = 7$, because $3 \cdot 4 - 5 = 7$. The number $2$ is not a solution, because $3 \cdot 2 - 5 = 1$, which is different from $7$. Solving an equation means finding all of its solutions.
:::

:::teorema{#principi-di-equivalenza titolo="Equivalence principles"}
Two equations are **equivalent** if they have the same solutions. To solve an equation, use two rules to transform it into successively simpler equivalent equations.

- **First rule.** Adding or subtracting the same number or expression on both sides gives an equivalent equation.
- **Second rule.** Multiplying or dividing both sides by the same nonzero number gives an equivalent equation.

Both rules work because applying the same operation preserves equality, and the inverse operation recovers the original equation. The first rule explains why a term changes sign when moved to the other side.
$$
\begin{aligned}
5x - 3 &= 2x + 9\\[6pt]
5x - 2x &= 9 + 3\\[6pt]
3x &= 12\\[6pt]
x &= 4
\end{aligned}
$$
In the second step we moved $2x$ to the left as $-2x$ and $-3$ to the right as $+3$. In the last step we divided both sides by $3$.
:::

:::definizione{#equazioni-di-primo-grado titolo="Linear equation"}
A **linear equation**, or first-degree equation, can be reduced to the form $ax = b$, where $a$ and $b$ are numbers. There are three cases.

- If $a \neq 0$ (the symbol $\neq$ means “not equal to”), the equation has the unique solution $x = \dfrac{b}{a}$.
- If $a = 0$ and $b \neq 0$, the equation has **no solution** because $0 \cdot x$ equals $0$ for every $x$.
- If $a = 0$ and $b = 0$, the equation is an **identity**, satisfied by every real number.

The equation $2(x + 1) = 2x + 5$ reduces to $2x + 2 = 2x + 5$, or $0 \cdot x = 3$, so it has no solution. The equation $3(x - 2) = 3x - 6$ reduces to $0 \cdot x = 0$, so every real number is a solution.
:::

:::esempio{titolo="Equation with fractional coefficients"}
To clear numerical denominators, multiply both sides by their least common multiple. In the equation $\dfrac{x - 1}{2} - \dfrac{x + 2}{3} = 1$, the least common multiple of the denominators is $6$.
$$
\begin{aligned}
3(x - 1) - 2(x + 2) &= 6\\[6pt]
3x - 3 - 2x - 4 &= 6\\[6pt]
x &= 13
\end{aligned}
$$
The minus sign before the second fraction applies to the entire numerator $x + 2$, so the product $-2(x + 2)$ equals $-2x - 4$. Substituting back confirms the result because $\dfrac{12}{2} - \dfrac{15}{3} = 6 - 5 = 1$.
:::

## Quadratic equations

:::definizione{#equazioni-di-secondo-grado titolo="Quadratic equation"}
A **quadratic equation** can be written in the form
$$
ax^2 + bx + c = 0, \qquad a \neq 0.
$$
The numbers $a$, $b$ and $c$ are the **coefficients**, and $c$ is also called the **constant term**. For the equation $3x^2 = 5x + 2$ we have $3x^2 - 5x - 2 = 0$, with $a = 3$, $b = -5$ and $c = -2$. A quadratic equation has at most two real solutions.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Quadratics without a linear term or a constant term"}
If one of the terms is missing, we can solve the equation without the quadratic formula.

- If $b = 0$, the equation has no linear term and takes the form $ax^2 + c = 0$. Isolate $x^2$. If the resulting number is positive, the two solutions are opposites. If it is negative, there are no real solutions because a square cannot be negative.
- If $c = 0$, the equation has no constant term and takes the form $ax^2 + bx = 0$. Factoring out $x$ gives $x(ax + b) = 0$. A product can be zero only if at least one factor is zero, so the solutions are $x = 0$ and $x = -\dfrac{b}{a}$.

The equation $2x^2 - 50 = 0$ simplifies to $x^2 = 25$, so $x = \pm 5$. We read $x = \pm 5$ as “$x$ equals plus or minus $5$”, giving the two solutions $x = 5$ and $x = -5$. The equation $x^2 + 9 = 0$ has no real solutions because it requires $x^2 = -9$. For the equation $4x^2 + 6x = 0$ with no constant term, write
$$
\begin{aligned}
4x^2 + 6x &= 0\\[6pt]
2x(2x + 3) &= 0\\[6pt]
x = 0 \;\vee\; x &= -\frac{3}{2}
\end{aligned}
$$
The symbol $\vee$ means “or”.
:::

:::attenzione
Dividing both sides by $x$ loses the solution $x = 0$. The equation $x^2 = 5x$ has solutions $x = 0$ and $x = 5$, but dividing by $x$ gives only $x = 5$. The second rule of equivalence requires a nonzero divisor, and the unknown may be zero.
:::

:::teorema{#formula-risolutiva titolo="Discriminant and quadratic formula"}
The **discriminant** of the equation $ax^2 + bx + c = 0$ is the number
$$
\Delta = b^2 - 4ac,
$$
where $\Delta$ is the Greek capital letter delta. The sign of the discriminant determines the number of real solutions.

- If $\Delta > 0$, the quadratic formula $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ gives two distinct real solutions.
- If $\Delta = 0$, the two solutions coincide at $x = -\dfrac{b}{2a}$.
- If $\Delta < 0$, there are no real solutions.

Multiplying the equation by $4a$ and completing the square gives $(2ax + b)^2 = \Delta$. A square is nonnegative, so if $\Delta < 0$, no real number satisfies the equality. If $\Delta \geq 0$, we get $2ax + b = \pm\sqrt{\Delta}$, which yields the formula.

For $3x^2 - 5x - 2 = 0$ we calculate
$$
\begin{aligned}
\Delta &= (-5)^2 - 4 \cdot 3 \cdot (-2)\\[6pt]
&= 25 + 24 = 49\\[6pt]
x &= \frac{5 \pm 7}{6}
\end{aligned}
$$
The solutions are $x = \dfrac{12}{6} = 2$ and $x = \dfrac{-2}{6} = -\dfrac{1}{3}$. The equation $4x^2 - 4x + 1 = 0$ has $\Delta = 16 - 16 = 0$ and just one solution, $x = \dfrac{4}{8} = \dfrac{1}{2}$. The equation $x^2 + 2x + 5 = 0$ has $\Delta = 4 - 20 = -16$, so it has no real solutions.
:::

:::teorema{#somma-e-prodotto titolo="Sum and product of roots"}
If $\Delta \geq 0$, the solutions $x_1$ and $x_2$ of the equation $ax^2 + bx + c = 0$ satisfy the identities
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}.
$$
When we add the two expressions given by the quadratic formula, the terms containing $\sqrt{\Delta}$ have opposite signs and cancel, leaving $\dfrac{-2b}{2a} = -\dfrac{b}{a}$.

If $a = 1$, the equation takes the form $x^2 - sx + p = 0$, where $s$ is the sum and $p$ the product of the solutions. For $x^2 - 7x + 10 = 0$ we need two numbers with sum $7$ and product $10$. These are $2$ and $5$, which are therefore the solutions.

The solutions also give the factorization of the trinomial, $ax^2 + bx + c = a(x - x_1)(x - x_2)$, used in the chapter on polynomials. For example, $3x^2 - 5x - 2 = 3(x - 2)\left(x + \dfrac{1}{3}\right) = (x - 2)(3x + 1)$.
:::

## Equations reducible to linear or quadratic equations

:::teorema{#annullamento-del-prodotto titolo="Zero product property"}
A product is zero if and only if at least one of its factors is zero. For two expressions $A(x)$ and $B(x)$, this means
$$
\begin{aligned}
&A(x) \cdot B(x) = 0\\[6pt]
&\Leftrightarrow\quad A(x) = 0 \;\vee\; B(x) = 0
\end{aligned}
$$
where the double arrow $\Leftrightarrow$ means “if and only if”. For the equation $(x + 4)(2x - 3) = 0$, set each factor equal to zero in turn.
$$
\begin{aligned}
&(x + 4)(2x - 3) = 0\\[6pt]
&\Rightarrow\quad x = -4 \;\vee\; x = \frac{3}{2}
\end{aligned}
$$
The single arrow $\Rightarrow$ means “implies”. The statement on the right follows from the one on the left.

This rule helps solve polynomial equations of degree greater than two. Move all terms to the left, factor the polynomial using the methods from the chapter on polynomials, then set each factor equal to zero.
$$
\begin{aligned}
x^3 - 4x &= 0\\[6pt]
x(x - 2)(x + 2) &= 0\\[6pt]
x = 0 \;\vee\; x &= \pm 2
\end{aligned}
$$
In the equation $x^3 - 3x^2 - x + 3 = 0$ we factor the polynomial by grouping.
$$
\begin{aligned}
x^2(x - 3) - (x - 3) &= 0\\[6pt]
(x - 3)\left(x^2 - 1\right) &= 0\\[6pt]
x = 3 \;\vee\; x &= \pm 1
\end{aligned}
$$
:::

:::attenzione
The rule applies only to products equal to zero. The equation $x(x - 2) = 8$ does not imply $x = 8$ because for $x = 8$ the product equals $8 \cdot 6 = 48$. Rewrite the equation as $x^2 - 2x - 8 = 0$ to obtain the solutions $x = 4$ and $x = -2$.
:::

:::definizione{#equazioni-biquadratiche titolo="Biquadratic equation"}
A **biquadratic equation** takes the form $ax^4 + bx^2 + c = 0$, with $a \neq 0$, and contains only the powers $x^4$ and $x^2$ and the constant term. Since $x^4 = \left(x^2\right)^2$, setting $t = x^2$ gives the quadratic equation $at^2 + bt + c = 0$ in the variable $t$. For each solution $t$, solve $x^2 = t$, which has real solutions only if $t \geq 0$.

For $x^4 - 5x^2 + 4 = 0$ we get $t^2 - 5t + 4 = 0$ with solutions $t = 1$ and $t = 4$. From $x^2 = 1$ we get $x = \pm 1$, and from $x^2 = 4$ we get $x = \pm 2$, giving four solutions in total. For $x^4 - 3x^2 - 4 = 0$ we obtain $t = 4$ and $t = -1$. Discard $t = -1$ because $x^2 = -1$ has no real solutions. The remaining solutions are $x = \pm 2$.
:::

## Linear systems and word problems

:::definizione{#sistema-lineare titolo="Linear system of two equations"}
A **system of equations** is a collection of equations that the same values of the variables must satisfy simultaneously. Write the equations one below the other and group them with a brace. The system is **linear** if each equation has degree one. A **solution** of a system in $x$ and $y$ is an ordered pair, written $(x; y)$, that satisfies every equation.
$$
\begin{cases} x + y = 7\\ x - y = 3 \end{cases}
$$
The pair $(5; 2)$ is a solution because $5 + 2 = 7$ and $5 - 2 = 3$.
:::

:::teorema{#sostituzione-e-riduzione titolo="Substitution and elimination methods"}
In the **substitution method**, solve one equation for one variable and substitute the resulting expression into the other equation. This leaves an equation in a single variable.
$$
\begin{cases} y = 2x - 1\\ 3x + 2y = 12 \end{cases}
$$
Substituting $y = 2x - 1$ into the second equation gives $3x + 2(2x - 1) = 12$, so $7x = 14$ and $x = 2$. The first equation then gives $y = 2 \cdot 2 - 1 = 3$, so the solution is $(2; 3)$.

In the **elimination method**, first multiply each equation by a suitable number, then add or subtract the equations side by side to eliminate one variable. Adding equal quantities to equal quantities preserves equality.
$$
\begin{cases} 2x + 3y = 12\\ 4x - 3y = 6 \end{cases}
$$
Adding the corresponding sides cancels $3y$ and $-3y$, leaving $6x = 18$, or $x = 3$. Substituting $x = 3$ into the first equation gives $6 + 3y = 12$, so $y = 2$ and the solution is $(3; 2)$.
:::

::grafico{f="4-2*x/3;(4*x-6)/3" xmin=-1.5 xmax=7 ymin=-3 ymax=6 legenda=0 punti="3,2,pieno" segmenti="3,0,3,2;0,2,3,2" etichette="4.6,1.5,2x + 3y = 12;2.2,5.3,4x − 3y = 6;2.85,2.5,P" titolo="The lines $2x + 3y = 12$ and $4x - 3y = 6$ intersect at $P = (3; 2)$. The coordinates of $P$ solve the system"}

:::teorema{#numero-di-soluzioni-di-un-sistema titolo="Systems with one solution, infinitely many solutions or no solution"}
A linear system of two equations in two variables has either **one solution**, **no solution** or **infinitely many solutions**. Consider the system
$$
\begin{cases} ax + by = c\\ a'x + b'y = c' \end{cases}
$$
where $a'$, $b'$ and $c'$ are nonzero. We can distinguish the three cases by comparing ratios of coefficients.

| Ratio of coefficients | System |
|---|---|
| ${\dfrac{a}{a'} \neq \dfrac{b}{b'}}$ | one solution |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}}$ | no solution |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}}$ | infinitely many solutions |

The system consisting of $x + y = 7$ and $x - y = 3$ has a unique solution because the ratios $\dfrac{1}{1}$ and $\dfrac{1}{-1}$ differ. The system consisting of $x + 2y = 3$ and $2x + 4y = 10$ has no solution. Multiplying the first equation by $2$ yields $2x + 4y = 6$, which contradicts $2x + 4y = 10$. The system consisting of $x + 2y = 3$ and $2x + 4y = 6$ has infinitely many solutions. The second equation is twice the first, so they have exactly the same solutions, all pairs satisfying $x = 3 - 2y$, such as $(3; 0)$ and $(1; 1)$.

In the Cartesian plane, each linear equation in $x$ and $y$ represents a straight line, as explained in the chapter on analytic geometry. The three cases correspond to lines intersecting at a single point, distinct parallel lines and coincident lines.
:::

:::esempio{titolo="Modeling a word problem with a system of equations"}
A cinema sells full-price tickets for $8$ euros and reduced-price tickets for $5$ euros. One evening it sells $120$ tickets for a total of $810$ euros. Let $x$ and $y$ be the numbers of full-price and reduced-price tickets respectively. Each piece of information gives an equation.
$$
\begin{cases} x + y = 120\\ 8x + 5y = 810 \end{cases}
$$
The first equation gives $y = 120 - x$. Substitution into the second gives $8x + 5(120 - x) = 810$, or $3x = 210$, so $x = 70$ and $y = 50$. Checking the revenue gives $8 \cdot 70 + 5 \cdot 50 = 560 + 250 = 810$ euros. A solution to a word problem must make sense in context. Here both numbers are positive integers.
:::

## Linear and quadratic inequalities

:::definizione{#disequazioni-e-intervalli titolo="Inequalities and intervals"}
An **inequality** compares two expressions involving an unknown. The symbols are $<$ (less than), $>$ (greater than), $\leq$ (less than or equal to) and $\geq$ (greater than or equal to). Usually there are infinitely many solutions forming one or more **intervals** on the real line.

| Condition | Interval | Numbers it contains |
|---|---|---|
| $2 < x \leq 5$ | $(2, 5]$ | Numbers $2$ to $5$, with $2$ excluded and $5$ included |
| $x \geq 0$ | $[0, +\infty)$ | the numbers greater than or equal to $0$ |
| $x < 1 \;\vee\; x > 3$ | $(-\infty, 1) \cup (3, +\infty)$ | numbers less than $1$ and numbers greater than $3$ |

A square bracket includes an endpoint, while a round bracket excludes it. The symbols $+\infty$ and $-\infty$ mean “positive infinity” and “negative infinity”. They show that the interval extends indefinitely. Since they are not real numbers, they always take round brackets. The symbol $\cup$ means “union” and combines the numbers belonging to either interval.
:::

:::teorema{#disequazioni-di-primo-grado titolo="Linear inequalities"}
The equivalence rules for inequalities resemble those for equations, but we must keep track of the direction of the inequality.

- Adding or subtracting the same number on both sides preserves the direction.
- Multiplying or dividing both sides by a *positive* number preserves the direction.
- Multiplying or dividing both sides by a *negative* number **reverses the direction**.

We can check the third rule with numbers. We have $2 < 5$, and multiplying both sides by $-1$ gives $-2 > -5$.
$$
\begin{aligned}
3 - 2x &\geq 7\\[6pt]
-2x &\geq 4\\[6pt]
x &\leq -2
\end{aligned}
$$
In the last step we divided both sides by $-2$, so we reversed the inequality. The solution set is the interval $(-\infty, -2]$.
:::

:::teorema{#segno-del-trinomio titolo="Quadratic inequalities and the sign of a trinomial"}
Write a quadratic inequality in the form $ax^2 + bx + c > 0$ or the equivalent form with another inequality sign. The graph of $y = ax^2 + bx + c$ is a **parabola**, as discussed in the chapter on analytic geometry, and it opens upward when $a > 0$. The solutions of the associated equation $ax^2 + bx + c = 0$ are the coordinates where the parabola crosses or touches the $x$-axis. The trinomial is positive where the parabola lies above the $x$-axis and negative where it lies below. For $a > 0$ there are three cases.

- If $\Delta > 0$ and the roots are $x_1 < x_2$, the trinomial is positive for $x < x_1 \;\vee\; x > x_2$ and negative for $x_1 < x < x_2$.
- If $\Delta = 0$ and the only root is $x_1$, the trinomial is positive for every $x \neq x_1$ and negative for no value of $x$.
- If $\Delta < 0$, the trinomial is positive for every real $x$.

When $\Delta > 0$, the trinomial is positive **outside** the interval between the roots and negative **inside** it. For $\geq$ and $\leq$ we also include the values at which the trinomial vanishes. If $a < 0$, multiply both sides by $-1$ and reverse the inequality.

The trinomial $x^2 - x - 6$ vanishes at $x = -2$ and $x = 3$. The inequality $x^2 - x - 6 > 0$ has solutions $x < -2 \;\vee\; x > 3$, while $x^2 - x - 6 \leq 0$ has solutions $-2 \leq x \leq 3$.
:::

::grafico{f="x^2-x-6" xmin=-4.5 xmax=5.5 ymin=-7.5 ymax=7.5 punti="-2,0,pieno;3,0,pieno" etichette="-4.2,2.6,y > 0;3.9,2.6,y > 0;0.7,-3.6,y < 0" titolo="The parabola $y = x^2 - x - 6$ meets the $x$-axis at $-2$ and $3$. It lies above the axis for $x < -2$ and $x > 3$ and below it for $-2 < x < 3$"}

:::esempio{titolo="Zero or negative discriminant and negative leading coefficient"}
- The trinomial $x^2 - 4x + 4$ is the square $(x - 2)^2$, which vanishes at $x = 2$ and is positive for every other $x$. The inequality $x^2 - 4x + 4 > 0$ holds for every $x \neq 2$, while $x^2 - 4x + 4 \leq 0$ holds only for $x = 2$.
- The trinomial $x^2 + x + 1$ has $\Delta = 1 - 4 = -3$ and $a > 0$, so it is positive for every $x$. The inequality $x^2 + x + 1 < 0$ has no solutions.
- The inequality $-x^2 + 4x - 3 > 0$ is equivalent to $x^2 - 4x + 3 < 0$. The trinomial $x^2 - 4x + 3$ vanishes at $x = 1$ and $x = 3$, so the solutions are $1 < x < 3$.
:::

:::attenzione
The inequality $x^2 > 9$ is not equivalent to $x > 3$. The number $-4$ is a solution because $(-4)^2 = 16 > 9$. Writing $x^2 - 9 > 0$ and taking the values outside the interval between the roots $-3$ and $3$ gives $x < -3 \;\vee\; x > 3$.
:::

:::definizione{#sistemi-di-disequazioni titolo="System of inequalities"}
The solutions of a **system of inequalities** are the numbers that satisfy every inequality in the system. Solve each inequality separately, then take the common part of the solution sets, called their **intersection**.
$$
\begin{cases} 2x - 1 > 3\\ x + 4 \geq 3x - 6 \end{cases}
$$
The first inequality gives $2x > 4$, or $x > 2$. The second gives $-2x \geq -10$, or $x \leq 5$. The numbers satisfying both conditions form the interval $(2, 5]$.
:::

::grafico{assi=0 uguale=1 poligoni="2,-0.07 5,-0.07 5,0.07 2,0.07" linee="-0.8,0 7.8,0;7.55,0.15 7.8,0 7.55,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;2,1.5 7.6,1.5;-0.6,0.8 5,0.8" punti="2,1.5,vuoto;5,0.8,pieno;2,0,vuoto;5,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;-2.2,1.4,x > 2;-2.2,0.7,x ≤ 5" xmin=-2.5 xmax=8.2 ymin=-0.9 ymax=2 titolo="Solutions of $x > 2$ and $x \leq 5$ on the real line. Their intersection is the interval $(2, 5]$"}

## Rational equations and inequalities

:::definizione{#equazioni-fratte titolo="Rational equations and domain restrictions"}
A **rational equation** has the unknown in at least one denominator. Division by zero is undefined, so we must exclude every value of $x$ that makes any denominator zero. The conditions that exclude these values are called **domain restrictions**.

After recording the restrictions, multiply both sides by the common denominator, which is nonzero for every admissible value. Solve the resulting equation and discard any solutions that violate the restrictions.
For $\dfrac{x + 4}{x - 2} = 3$ the domain restriction is $x \neq 2$.
$$
\begin{aligned}
x + 4 &= 3(x - 2)\\[6pt]
x + 4 &= 3x - 6\\[6pt]
x &= 5
\end{aligned}
$$
The value $x = 5$ satisfies the restriction and is therefore the solution. For $\dfrac{x^2}{x - 3} = \dfrac{9}{x - 3}$ the restriction is $x \neq 3$. Multiplying by $x - 3$ gives $x^2 = 9$, or $x = \pm 3$. Discard $x = 3$, leaving just the solution $x = -3$.
:::

:::teorema{#disequazioni-fratte titolo="Rational inequalities and sign analysis"}
To write a rational inequality in the form $\dfrac{N(x)}{D(x)} > 0$ or a similar form with another inequality sign, move all terms to the left and combine them into a single fraction. A fraction is positive when the numerator and denominator have the same sign and negative when their signs differ. **Sign analysis** takes three steps.

1. Find the values of $x$ that make the numerator positive.
2. Find the values of $x$ that make the denominator positive.
3. Record the signs in a chart and determine the sign of the fraction on each interval.

For $\dfrac{x - 1}{x + 2} \geq 0$ the numerator is positive when $x > 1$ and the denominator is positive when $x > -2$.

::grafico{assi=0 uguale=1 linee="-4,4 3.7,4;3.5,4.12 3.7,4 3.5,3.88;-2,3.92 -2,4.08;1,3.92 1,4.08;-5.7,1.6 3.7,1.6" segmenti="-2,4,-2,0.4;1,4,1,0.4" punti="1,3.1,pieno;-2,2.2,pieno;1,0.9,pieno;-2,0.9,vuoto" etichette="-2.2,4.3,−2;0.93,4.3,1;-5.6,3,x − 1;-5.6,2.1,x + 2;-5.6,0.8,fraction;-3.2,3,−;-0.6,3,−;2.3,3,+;-3.2,2.1,−;-0.6,2.1,+;2.3,2.1,+;-3.2,0.8,+;-0.6,0.8,−;2.3,0.8,+" xmin=-5.8 xmax=4 ymin=0.2 ymax=4.8 titolo="Sign chart for $\dfrac{x - 1}{x + 2}$. The first two rows show the signs of the numerator and denominator. The third gives the sign of the fraction, which is zero at $x = 1$ and undefined at $x = -2$"}

The chart shows that the fraction is positive for $x < -2$ and $x > 1$. The fraction is zero at $x = 1$, so this value is also a solution. Exclude $x = -2$ because it makes the denominator zero. The solutions are $x < -2 \;\vee\; x \geq 1$.

The same chart gives the sign of a product of factors, so we can also use it for higher-degree inequalities in factored form.
:::

:::attenzione
In a rational inequality we cannot simply multiply both sides by the denominator. Its sign depends on $x$ and determines whether the inequality reverses. Multiplying $\dfrac{1}{x} < 1$ by $x$ would give $x > 1$, yet $x = -1$ is also a solution because $\dfrac{1}{-1} = -1 < 1$. Moving all terms to the left gives $\dfrac{1 - x}{x} < 0$, and sign analysis yields the solutions $x < 0 \;\vee\; x > 1$.
:::

## Radical equations and inequalities

:::definizione{#equazioni-irrazionali titolo="Radical equation"}
A **radical equation** has the unknown under a radical sign. In an equation of the form $\sqrt{A(x)} = B(x)$, square both sides to remove the square root. The resulting equation $A(x) = B(x)^2$ may have extra solutions because opposite numbers have the same square. A square root is nonnegative, so only solutions satisfying $B(x) \geq 0$ are acceptable.
$$
\sqrt{A(x)} = B(x) \;\Leftrightarrow\; \begin{cases} B(x) \geq 0\\ A(x) = B(x)^2 \end{cases}
$$
The condition $A(x) \geq 0$ then holds automatically because $A(x)$ equals a square. Instead of solving the system, we can check each candidate by substituting it into the original equation.

For $\sqrt{2x + 5} = x + 1$ we get $2x + 5 = x^2 + 2x + 1$, giving $x^2 = 4$ and $x = \pm 2$. For $x = 2$ the two sides equal $\sqrt{9} = 3$ and $2 + 1 = 3$, so $x = 2$ is a solution. For $x = -2$ the left side equals $\sqrt{1} = 1$ and the right side equals $-1$, so we discard $x = -2$. An equation such as $\sqrt{x + 4} = -3$ has no solutions because the right side is negative.
:::

:::teorema{#disequazioni-irrazionali titolo="Radical inequalities"}
Squaring preserves the order of nonnegative numbers. In other words, $0 \leq a < b$ implies $a^2 < b^2$. For negative numbers the order reverses, as shown by $-3 < -2$ and $9 > 4$. Therefore, before squaring both sides of a radical inequality, determine their signs.
$$
\sqrt{A(x)} < B(x) \;\Leftrightarrow\; \begin{cases} A(x) \geq 0\\ B(x) > 0\\ A(x) < B(x)^2 \end{cases}
$$
$$
\begin{aligned}
\sqrt{A(x)} > B(x) \;\Leftrightarrow\;\; &\begin{cases} B(x) < 0\\ A(x) \geq 0 \end{cases}\\[6pt]
\vee\;\; &\begin{cases} B(x) \geq 0\\ A(x) > B(x)^2 \end{cases}
\end{aligned}
$$
In the first equivalence the square root exists for $A(x) \geq 0$ and can be less than $B(x)$ only if $B(x)$ is positive. In the second, when $B(x)$ is negative, the inequality holds everywhere the root exists, because the square root is nonnegative.

For $\sqrt{x + 3} < 3$ the conditions are $x + 3 \geq 0$ and $x + 3 < 9$, so the solutions are $-3 \leq x < 6$. For $\sqrt{x + 2} > x$ the first system gives $-2 \leq x < 0$. The second system requires $x \geq 0$ and $x + 2 > x^2$, or $x^2 - x - 2 < 0$, which holds for $-1 < x < 2$ and gives $0 \leq x < 2$. Taking the union of the two sets yields $-2 \leq x < 2$.
:::

## Equations and inequalities involving an absolute value

:::teorema{#equazioni-con-valore-assoluto titolo="Absolute value equations"}
The absolute value $|a|$, defined in the chapter on numbers, is the distance from $a$ to zero on the real line. It equals $a$ if $a \geq 0$ and $-a$ if $a < 0$. Two numbers have absolute value $k > 0$, namely $k$ and $-k$. For an expression $A(x)$ and a number $k$ there are therefore three cases.

- If $k > 0$, the equation $|A(x)| = k$ is equivalent to $A(x) = k \;\vee\; A(x) = -k$.
- If $k = 0$, the equation is equivalent to $A(x) = 0$.
- If $k < 0$, the equation has no solutions because an absolute value cannot be negative.

For $|2x - 1| = 5$ solve $2x - 1 = 5$, which gives $x = 3$, and $2x - 1 = -5$, which gives $x = -2$.

When the right side also contains the unknown, consider the two cases in the definition and accept a solution only if it satisfies the condition for its case. For $|x - 2| = 2x - 1$ we write
$$
\begin{cases} x \geq 2\\ x - 2 = 2x - 1 \end{cases} \,\vee\, \begin{cases} x < 2\\ 2 - x = 2x - 1 \end{cases}
$$
In the first system the equation gives $x = -1$, which violates $x \geq 2$, so we discard it. In the second system the equation gives $3x = 3$, or $x = 1$, which satisfies $x < 2$. The only solution is $x = 1$.
:::

:::teorema{#disequazioni-con-valore-assoluto titolo="Absolute value inequalities"}
Let $A$ denote an expression containing the unknown. For a number $k > 0$ we have the equivalences
$$
\begin{aligned}
|A| < k \;&\Leftrightarrow\; -k < A < k\\[6pt]
|A| > k \;&\Leftrightarrow\; A < -k \;\vee\; A > k
\end{aligned}
$$
Indeed, $|A|$ is the distance from $A$ to zero. This distance is less than $k$ for numbers between $-k$ and $k$, and greater than $k$ for numbers outside that interval.

The inequality $|x - 1| < 3$ is equivalent to $-3 < x - 1 < 3$. Adding $1$ to all three parts gives $-2 < x < 4$. The solutions are the points on the line that lie less than $3$ units from the point $1$. The inequality $|x - 1| \geq 3$ has solutions $x \leq -2 \;\vee\; x \geq 4$.

If $k$ is negative, the answer follows from the fact that absolute values are nonnegative. The inequality $|x + 4| > -1$ holds for all $x$ and the inequality $|x + 4| < -1$ has no solutions.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.07 4,-0.07 4,0.07 -2,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-2,0,vuoto;4,0,vuoto;1,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;-1.4,0.45,distance 3;1.7,0.45,distance 3" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="The solutions of $|x - 1| < 3$ lie less than $3$ units from $1$ and form the open interval $(-2, 4)$"}

## Quick methods for multiple-choice questions

:::esempio{titolo="Checking answers by substitution"}
For numerical options, substitute each number into the equation. For $\sqrt{x + 12} = x$ with options $x = -3$ and $x = 4$, setting $x = 4$ gives $\sqrt{16} = 4$ and $4$ on the two sides, so $4$ is a solution. With $x = -3$ the left side equals $\sqrt{9} = 3$ and the right side equals $-3$, so $-3$ is not a solution. In rational and radical equations, substitution checks both the equation and its domain restrictions.
:::

:::esempio{titolo="Testing a value in an inequality"}
To distinguish two different solution sets, choose a number belonging to only one of them. For $\dfrac{x - 5}{x + 1} < 0$ we can distinguish $-1 < x < 5$ from $x < -1 \;\vee\; x > 5$ using $x = 0$. At $x = 0$ the fraction equals $\dfrac{-5}{1} = -5$, which is negative, so $x = 0$ is a solution and the correct option is $-1 < x < 5$.
:::

:::esempio{titolo="Included and excluded endpoints"}
If two options differ only at an endpoint, substitute that endpoint. In $\dfrac{x - 5}{x + 1} \leq 0$ the value $x = 5$ makes the numerator zero and is therefore a solution. The value $x = -1$ makes the denominator zero and must be excluded. The solution set is $(-1, 5]$.
:::

:::esempio{titolo="Using the sum and product of the roots"}
When the coefficient of $x^2$ is $1$, two numbers solve the equation if their sum is $-b$ and their product is $c$. For $x^2 + 3x - 28 = 0$ the numbers $4$ and $-7$ have sum $-3$ and product $-28$, so they are the solutions. The pair $-4$ and $7$ has the same product but a sum of $3$, so it fails the test.
:::
