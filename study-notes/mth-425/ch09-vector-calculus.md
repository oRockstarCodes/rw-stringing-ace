# MTH 425, Chapter 9: Vector calculus

## Line integrals and path dependence 🟡

**Question:** How do I do Version B, Question 4?

**Explanation given (part a):**

1. Write F = P i + Q j. Here P = y² and Q = xy.
2. Conservative test: compare P_y with Q_x. P_y = 2y and Q_x = y, so F is not conservative.
3. The integral is ∫ P dx + Q dy. On a path y = g(x), replace y with g(x) and dy with g'(x) dx, then integrate in x.
4. Along y = x: ∫₀¹ 2x² dx = 2/3.
5. Along y = x²: ∫₀¹ 3x⁴ dx = 3/5.
6. Same endpoints, different values, which fits F not being conservative.

**Check question:** What is the integral from (0,0) to (1,1) along y = x³? (Answer: 4/7.)

**Still to cover:** part (b), potential functions.

**Question:** Is i and j equivalent to dx and dy in this case?

**Explanation given:** No, they pair up. i and j are directions (unit vectors); dx and dy are small changes (numbers). The step is dr = dx i + dy j, and F · dr = (P i + Q j) · (dx i + dy j) = P dx + Q dy, because i·i = j·j = 1 and i·j = 0. So the i component gets dx and the j component gets dy.
