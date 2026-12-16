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

## Centre of mass as a double integral 🟡

**Question:** How is the centre of mass equation made in terms of the double integral?

**Explanation given:**

1. The centre of mass is the point where a flat plate balances.
2. Chop the plate into small tiles. A tile at (x, y) has mass Δm = ρ(x, y) ΔA.
3. Balancing about the line x = x̄ means the turning effects cancel: Σ (x − x̄) Δm = 0.
4. Solve: x̄ = Σ x Δm / Σ Δm.
5. Shrink the tiles, so sums become double integrals: m = ∬ρ dA, M_y = ∬xρ dA, M_x = ∬yρ dA, x̄ = M_y/m, ȳ = M_x/m.

**Check question:** On a square plate with density ρ = y, is the balance point above, below or at the middle of the square? Why? (Answer: above, since the upper tiles are heavier.)

## Divergence theorem 🟡

**Question:** Can you explain the divergence theorem?

**Explanation given:**

1. The theorem says the total flux out through a closed surface S equals the triple integral of the divergence over the solid D inside: ∯_S F·n dS = ∭_D ∇·F dV.
2. Flux is how much of F passes through a surface. Divergence, P_x + Q_y + R_z, is the net outflow per unit volume at a point.
3. Why it works: chop D into tiny boxes. Each box's outflow is about ∇·F ΔV. A shared wall counts +k for one box and −k for its neighbour, so inside walls cancel and only the outer surface is left.

**Check question:** Box A has net outflow +5, box B has −2, and 3 units flow from A to B through the shared wall. What is the flux out of the glued pair, and what happens to the 3? (Answer: 3; the 3 cancels as +3 and −3.)

**Still to cover:** computing div F, using the theorem on a solid, open surfaces (add a lid, then subtract its flux).

## When to parametrize and when to use polar coordinates 🟡

**Question:** When should I parametrize and when should I use polar coordinates?

**Explanation given:** Parametrizing describes a curve (1D) with one parameter t, used for line integrals. Polar, cylindrical and spherical coordinates describe a region (2D or 3D), used for double and triple integrals. They often combine: a surface integral is a graph z = g(x,y) plus polar on its circular shadow, and Stokes turns a surface into a boundary circle that you parametrize.

**Check question:** For the work along the unit circle, and for the area inside it, which tool does each need? (Answer: parametrize the circle for the work, polar for the area.)

## The big theorems in terms of curves, areas, surfaces and solids 🟡

**Question:** Explain the different theorems in terms of the curves, areas, etc.

**Explanation given:** All four are one idea: an integral of a derivative over a region equals an integral of the function over that region's boundary. Fundamental theorem for line integrals: curve to its two endpoints. Green: flat region to its boundary curve. Stokes: surface to its boundary curve. Divergence: solid to its boundary surface.

**Check question:** Which theorem would you use for the flux through a closed surface, and which for the work around a closed curve in space? (Answer: divergence theorem, and Stokes' theorem.)
