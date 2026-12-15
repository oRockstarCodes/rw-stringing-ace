---
title: "Practice Final: Version A"
tags:
  - mth425
---

Solutions for the Version A practice final. Have the exam beside you: each question shows its answer, and **Show detailed solution** opens the steps.

[[mth-425-practice-final-a-solutions.pdf|Short solutions as a PDF]]

### Question 1: Initial-value problem with a piecewise forcing term

$$
y=2t-\tfrac12\sin 2t-\big(2(t-\pi)-\sin 2t\big)U(t-\pi)
$$

<span class="solution-starts"></span>

**Idea.** The forcing changes formula at $t=\pi$, so write it with a unit step, transform, solve for $Y$, then invert.

**Step 1. Write $g$ with a unit step.** Start with $8t$ and, from $t=\pi$ on, subtract $8t$ and add $8\pi$:

$$
g(t)=8t+(8\pi-8t)\,U(t-\pi)=8t-8(t-\pi)\,U(t-\pi)
$$

The bracket is already in the form $f(t-\pi)$, with $f(t)=8t$.

**Step 2. Transform the right side.** Use $\mathcal L\{f(t-a)U(t-a)\}=e^{-as}F(s)$ and $\mathcal L\{8t\}=\dfrac{8}{s^2}$:

$$
\mathcal L\{g\}=\frac{8}{s^2}-\frac{8e^{-\pi s}}{s^2}
$$

**Step 3. Transform the left side.** $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)=s^2Y-1$, so

$$
(s^2+4)Y-1=\frac{8}{s^2}-\frac{8e^{-\pi s}}{s^2}
$$

**Step 4. Solve for $Y$.** Add 1 to both sides and divide by $s^2+4$:

$$
Y=\frac{1}{s^2+4}+\frac{8}{s^2(s^2+4)}\left(1-e^{-\pi s}\right)
$$

**Step 5. Partial fractions.** Treat $u=s^2$ as the variable:

$$
\frac{8}{u(u+4)}=\frac{A}{u}+\frac{B}{u+4}
$$

Cover-up gives $A=\dfrac{8}{0+4}=2$ and $B=\dfrac{8}{-4}=-2$, so

$$
\frac{8}{s^2(s^2+4)}=\frac{2}{s^2}-\frac{2}{s^2+4}
$$

**Step 6. Invert each piece.**

| Transform | Inverse |
|---|---|
| $\dfrac{1}{s^2+4}=\dfrac12\cdot\dfrac{2}{s^2+4}$ | $\tfrac12\sin 2t$ |
| $\dfrac{2}{s^2}$ | $2t$ |
| $\dfrac{2}{s^2+4}$ | $\sin 2t$ |

So $h(t)=2t-\sin 2t$ goes with the partial fractions.

**Step 7. Apply the delay.** The $e^{-\pi s}$ term inverts to $h(t-\pi)U(t-\pi)$. Since $\sin 2(t-\pi)=\sin 2t$:

$$
h(t-\pi)=2(t-\pi)-\sin 2t
$$

**Step 8. Put it together:** $y=\tfrac12\sin 2t+h(t)-h(t-\pi)U(t-\pi)$, which is

$$
\boxed{y=2t-\tfrac12\sin 2t-\big(2(t-\pi)-\sin 2t\big)U(t-\pi)}
$$

So $y=2t-\tfrac12\sin 2t$ before $\pi$, and $y=2\pi+\tfrac12\sin 2t$ from $\pi$ on. Check: both give $2\pi$ at $t=\pi$.

### Question 2: System of equations, solve for x only

$x(t)=1+5e^t\sin t$

<span class="solution-starts"></span>

**Idea.** Transform both equations, then eliminate $Y$, since only $x$ is wanted.

**Step 1. Transform.** With $x(0)=1$, $y(0)=0$, and the constant $2$ becoming $2/s$:

$$
sX-1=3X-5Y+\frac2s,\qquad sY=X-Y
$$

**Step 2. Get $Y$ from the second equation.** $(s+1)Y=X$, so $Y=\dfrac{X}{s+1}$.

**Step 3. Substitute into the first** and collect $X$ on the left:

$$
(s-3)X+\frac{5X}{s+1}=1+\frac2s=\frac{s+2}{s}
$$

**Step 4. Clear fractions.** Multiply by $s+1$. The left side becomes

$$
\big((s-3)(s+1)+5\big)X=(s^2-2s+2)X
$$

so

$$
X=\frac{(s+1)(s+2)}{s(s^2-2s+2)}
$$

**Step 5. Partial fractions.** $s^2-2s+2$ has no real roots, so set

$$
\frac{s^2+3s+2}{s(s^2-2s+2)}=\frac{A}{s}+\frac{Bs+C}{s^2-2s+2}
$$

$$
s^2+3s+2=A(s^2-2s+2)+(Bs+C)s
$$

| Choose | Equation | Result |
|---|---|---|
| $s=0$ | $2=2A$ | $A=1$ |
| $s^2$ terms | $1=A+B$ | $B=0$ |
| $s$ terms | $3=-2A+C$ | $C=5$ |

**Step 6. Complete the square:** $s^2-2s+2=(s-1)^2+1$, so

$$
X=\frac1s+\frac{5}{(s-1)^2+1}
$$

**Step 7. Invert.** $\dfrac1s\to1$, and $\dfrac{1}{(s-1)^2+1}\to e^{t}\sin t$ (a shift of $\dfrac{1}{s^2+1}$):

$$
\boxed{x(t)=1+5e^t\sin t}
$$

### Question 3: Directional derivative and tangent planes

**(a)** $D_{\mathbf u}f=\mp\dfrac{16}{\sqrt5}$

**(b)** $(-4,0,2)$ and $(4,0,-2)$

<span class="solution-starts"></span>

**(a) Idea.** A gradient is normal to a level curve, so a tangent vector is perpendicular to it.

**Step 1. Gradient of the curve.** With $h=x^2+4y^2$, $\nabla h=\langle 2x,8y\rangle$, which is $\langle4,8\rangle$ at $(2,1)$.

**Step 2. Tangent direction.** $\langle 2,-1\rangle\cdot\langle4,8\rangle=8-8=0$, so $\langle2,-1\rangle$ is tangent. Its length is $\sqrt5$. There are two directions along the tangent line:

$$
\mathbf u=\pm\frac{1}{\sqrt5}\langle2,-1\rangle
$$

**Step 3. Gradient of $f=x^2y+y^3$.**

$$
\nabla f=\langle2xy,\;x^2+3y^2\rangle
$$

At $(1,3)$: $\nabla f=\langle 2(1)(3),\;1+27\rangle=\langle6,28\rangle$.

**Step 4. Dot them.**

$$
D_{\mathbf u}f=\nabla f\cdot\mathbf u=\pm\frac{(6)(2)+(28)(-1)}{\sqrt5}=\pm\frac{12-28}{\sqrt5}
$$

$$
\boxed{D_{\mathbf u}f=\mp\frac{16}{\sqrt5}}
$$

Note that two different points are involved: the tangent comes from $(2,1)$, and the derivative is taken at $(1,3)$.

**(b) Idea.** A tangent plane parallel to the $xy$-plane has a normal parallel to $\mathbf k$.

**Step 1. Gradient.** With $F=x^2+y^2+5z^2+4xz$:

$$
\nabla F=\langle2x+4z,\;2y,\;10z+4x\rangle
$$

**Step 2. Make the first two components zero.** $2x+4z=0$ gives $x=-2z$, and $2y=0$ gives $y=0$.

**Step 3. The point must be on the surface.** Substitute into $F=4$:

$$
(-2z)^2+0+5z^2+4(-2z)(z)=4z^2+5z^2-8z^2=z^2=4
$$

So $z=\pm2$, and $x=-2z=\mp4$:

$$
\boxed{(-4,0,2)\ \text{and}\ (4,0,-2)}
$$

The third component is $10z+4x=10z-8z=2z$, which is not zero at these points, so a normal does exist.

### Question 4: Path independence and a potential function

**(a)** $\nabla\times\mathbf F=\mathbf0$, so the integral is independent of the path.

**(b)** $\phi=x^2y+xz^3+y^2z$, and the integral is $18$.

<span class="solution-starts"></span>

**(a) Idea.** On all of $\mathbb R^3$ (no holes), zero curl means the field is conservative.

**Step 1. Name the parts.** $P=2xy+z^3$, $Q=x^2+2yz$, $R=y^2+3xz^2$.

**Step 2. Compute each curl component.**

$$
\nabla\times\mathbf F=\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle
$$

| Component | Work | Result |
|---|---|---|
| $R_y-Q_z$ | $2y-2y$ | $0$ |
| $P_z-R_x$ | $3z^2-3z^2$ | $0$ |
| $Q_x-P_y$ | $2x-2x$ | $0$ |

So $\nabla\times\mathbf F=\mathbf0$, $\mathbf F$ is conservative, and $\int_C\mathbf F\cdot d\mathbf r$ is independent of the path.

**(b) Step 1. Integrate $\phi_x=P$ in $x$.** The "constant" may depend on $y$ and $z$:

$$
\phi=\int(2xy+z^3)\,dx=x^2y+xz^3+g(y,z)
$$

**Step 2. Match $\phi_y=Q$.** $x^2+g_y=x^2+2yz$, so $g_y=2yz$ and $g=y^2z+h(z)$.

**Step 3. Match $\phi_z=R$.** Now $\phi=x^2y+xz^3+y^2z+h(z)$, so

$$
3xz^2+y^2+h'(z)=y^2+3xz^2
$$

Then $h'=0$:

$$
\boxed{\phi=x^2y+xz^3+y^2z}
$$

**Step 4. Find the endpoints** of $x=t^3$, $y=2t$, $z=t^2+1$. At $t=0$ the point is $(0,0,1)$, and at $t=1$ it is $(1,2,2)$.

**Step 5. Evaluate.**

$$
\phi(1,2,2)=(1)^2(2)+(1)(2)^3+(2)^2(2)=2+8+8,\qquad\phi(0,0,1)=0
$$

$$
\int_C\mathbf F\cdot d\mathbf r=\phi(1,2,2)-\phi(0,0,1)=\boxed{18}
$$

### Question 5: Green's theorem and a surface integral

**(a)** $\pi$

**(b)** $4$

<span class="solution-starts"></span>

**(a) Step 1. Orientation.** Along the $x$-axis, then up the arc, then back: this is counterclockwise, so Green's theorem applies with a plus sign:

$$
\oint_CP\,dx+Q\,dy=\iint_R(Q_x-P_y)\,dA
$$

**Step 2. Integrand.** $P=e^{x^2}-x^2y$ and $Q=xy^2+\ln(1+y^4)$. So $Q_x=y^2$ and $P_y=-x^2$:

$$
Q_x-P_y=y^2-(-x^2)=x^2+y^2
$$

**Step 3. Region.** A sector of radius 2 with $0\le\theta\le\pi/4$. In polar form, $x^2+y^2=r^2$ and $dA=r\,dr\,d\theta$:

$$
\int_0^{\pi/4}\!\!\int_0^2 r^3\,dr\,d\theta
$$

**Step 4. Integrate.** The inner integral is $\Big[\tfrac14r^4\Big]_0^2=4$. The angle contributes $\pi/4$:

$$
\frac\pi4\cdot4=\boxed{\pi}
$$

**(b) Step 1. Surface element.** Solve the plane for $z=4-2x-2y$, so $z_x=-2$ and $z_y=-2$:

$$
dS=\sqrt{1+z_x^2+z_y^2}\,dA=\sqrt{1+4+4}\,dA=3\,dA
$$

**Step 2. Shadow.** Setting $z=0$ gives the triangle $x,y\ge0$, $x+y\le2$.

**Step 3. Substitute $z$** into $xz$:

$$
3\int_0^2\!\!\int_0^{2-x}x(4-2x-2y)\,dy\,dx
$$

**Step 4. Inner integral.**

$$
x\Big[(4-2x)y-y^2\Big]_0^{2-x}=x\big[2(2-x)^2-(2-x)^2\big]=x(2-x)^2
$$

**Step 5. Outer integral.** Expand $x(2-x)^2=4x-4x^2+x^3$:

$$
\int_0^2\left(4x-4x^2+x^3\right)dx=\Big[2x^2-\tfrac43x^3+\tfrac14x^4\Big]_0^2=8-\frac{32}{3}+4=\frac43
$$

**Step 6. Multiply by 3:**

$$
3\cdot\frac43=\boxed{4}
$$

### Question 6: Reversing the order, and spherical coordinates

**(a)** $\dfrac{e^8-1}{3}$

![[mth-425-pf-a-q6.svg]]

**(b)** $\dfrac{32\pi(2-\sqrt2)}{5}$

<span class="solution-starts"></span>

**(a) Idea.** $e^{y^3}$ has no elementary antiderivative in $y$, so integrate in $x$ first.

**Step 1. Sketch.** $0\le x\le4$ and $\sqrt x\le y\le2$.

**Step 2. Reverse.** $y=\sqrt x$ is the same curve as $x=y^2$. Horizontal strips run from $x=0$ to $x=y^2$, for $0\le y\le2$:

$$
\int_0^2\!\!\int_0^{y^2}e^{y^3}\,dx\,dy
$$

**Step 3. Inner integral.** $e^{y^3}$ is a constant in $x$, so it is multiplied by the width $y^2$:

$$
\int_0^2y^2e^{y^3}\,dy
$$

**Step 4. Substitute** $u=y^3$, $du=3y^2\,dy$, with $u$ from 0 to 8:

$$
\frac13\int_0^8e^u\,du=\frac13\Big[e^u\Big]_0^8
$$

$$
\boxed{\frac{e^8-1}{3}}
$$

**(b) Step 1. Identify the solid.** The outer two integrals cover the disk $x^2+y^2\le2$. Above it, $z$ runs from the cone $z=\sqrt{x^2+y^2}$ to the sphere $x^2+y^2+z^2=4$.

**Step 2. Spherical limits.** The sphere is $\rho=2$. The cone $z=r$ is $\phi=\pi/4$. So

$$
0\le\rho\le2,\quad0\le\phi\le\frac\pi4,\quad0\le\theta\le2\pi
$$

**Step 3. Convert.** The integrand is $\rho^2$ and $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$:

$$
\int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2\rho^4\sin\phi\,d\rho\,d\phi\,d\theta
$$

**Step 4. Separate the three integrals.**

| Integral | Work | Value |
|---|---|---|
| $\int_0^{2\pi}d\theta$ | full turn | $2\pi$ |
| $\int_0^{\pi/4}\sin\phi\,d\phi$ | $\big[-\cos\phi\big]_0^{\pi/4}$ | $1-\tfrac{\sqrt2}{2}$ |
| $\int_0^2\rho^4\,d\rho$ | $\big[\tfrac15\rho^5\big]_0^2$ | $\tfrac{32}{5}$ |

**Step 5. Multiply:**

$$
2\pi\left(1-\frac{\sqrt2}{2}\right)\frac{32}{5}
$$

$$
\boxed{\frac{32\pi(2-\sqrt2)}{5}}
$$

### Question 7: Stokes' theorem

$\displaystyle\oint_C\mathbf F\cdot d\mathbf r=36\pi$

<span class="solution-starts"></span>

**Idea.** Replace the line integral around $C$ with the flux of $\nabla\times\mathbf F$ through the flat surface $C$ bounds:

$$
\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS
$$

**Step 1. Curl.** For $\mathbf F=\langle z^2,3x,-y^2\rangle$:

$$
\nabla\times\mathbf F=\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle=\langle-2y,\;2z,\;3\rangle
$$

**Step 2. Surface.** Take $S$ as the part of $z=3-x-y$ inside the cylinder. Counterclockwise from above means the normal points up:

$$
\mathbf n\,dS=\langle-z_x,-z_y,1\rangle\,dA=\langle1,1,1\rangle\,dA
$$

**Step 3. Dot product.**

$$
(\nabla\times\mathbf F)\cdot\langle1,1,1\rangle=-2y+2z+3
$$

**Step 4. Put in the surface,** $z=3-x-y$:

$$
-2y+2(3-x-y)+3=9-2x-4y
$$

**Step 5. Integrate over the disk** $x^2+y^2\le4$:

$$
\iint(9-2x-4y)\,dA
$$

The $x$ and $y$ terms integrate to zero, because the disk is symmetric and they are odd. That leaves $9$ times the area $4\pi$:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=36\pi}
$$

### Question 8: Divergence theorem on an open surface

$36\pi$

<span class="solution-starts"></span>

**Idea.** The divergence theorem needs a closed surface. Add the bottom disk, then subtract its flux.

**Step 1. Close it.** Let $S_1$ be the disk $z=0$, $x^2+y^2\le4$, with outward normal $-\mathbf k$.

**Step 2. Divergence.** Differentiate each component by its own variable. $ye^z$ has no $x$ and $\sin(xz)$ has no $y$:

$$
\nabla\cdot\mathbf F=1+1+1=3
$$

**Step 3. Apply the divergence theorem.** The flux through the closed surface becomes a triple integral over the solid $D$ inside it:

$$
\iint_{S+S_1}\mathbf F\cdot\mathbf n\,dS=\iiint_D\nabla\cdot\mathbf F\,dV=\iiint_D3\,dV
$$

In cylindrical coordinates, $z$ runs from the disk $z=0$ up to the paraboloid $z=4-r^2$, and $dV=r\,dz\,dr\,d\theta$:

$$
=\int_0^{2\pi}\!\!\int_0^2\!\!\int_0^{4-r^2}3r\,dz\,dr\,d\theta
$$

**Step 4. Integrate in $z$:**

$$
=\int_0^{2\pi}\!\!\int_0^2\left(12r-3r^3\right)dr\,d\theta
$$

**Step 5. Integrate in $r$, then $\theta$:**

$$
\Big[6r^2-\tfrac34r^4\Big]_0^2=24-12=12,\qquad12\cdot2\pi=24\pi
$$

**Step 6. Flux through the disk.** On $z=0$, $\mathbf F\cdot(-\mathbf k)=-(z+3)=-3$. Times the area $4\pi$, the flux is $-12\pi$.

**Step 7. Subtract.**

$$
\iint_S\mathbf F\cdot\mathbf n\,dS=24\pi-(-12\pi)=\boxed{36\pi}
$$

### Question 9: Line integral and a volume in cylindrical coordinates

**(a)** $\dfrac{33}{2}$

**(b)** $V=\dfrac{40\pi}{3}$

<span class="solution-starts"></span>

**(a) Idea.** The field is not conservative ($P_y=z$ but $Q_x=2x$), so parametrize the segment.

**Step 1. Parametrize** from $(1,0,1)$ to $(2,3,3)$ for $0\le t\le1$:

$$
x=1+t,\qquad y=3t,\qquad z=1+2t
$$

So $dx=dt$, $dy=3\,dt$, $dz=2\,dt$.

**Step 2. Substitute term by term.**

| Term | Substituted | Expanded |
|---|---|---|
| $yz\,dx$ | $3t(1+2t)$ | $3t+6t^2$ |
| $x^2\,dy$ | $3(1+t)^2$ | $3+6t+3t^2$ |
| $(x+y)\,dz$ | $2(1+4t)$ | $2+8t$ |

**Step 3. Add and integrate.**

$$
\int_0^1(9t^2+17t+5)\,dt=\Big[3t^3+\tfrac{17}{2}t^2+5t\Big]_0^1=3+\frac{17}{2}+5
$$

$$
\boxed{\frac{33}{2}}
$$

**(b) Step 1. Where the surfaces meet.** In cylindrical coordinates the cone is $z=2r$ and the paraboloid is $z=8-r^2$. Setting $2r=8-r^2$ gives $(r+4)(r-2)=0$, so $r=2$.

**Step 2. Limits.** $2r\le z\le8-r^2$, $0\le r\le2$, $0\le\theta\le2\pi$, and $dV=r\,dz\,dr\,d\theta$:

$$
V=\int_0^{2\pi}\!\!\int_0^2\!\!\int_{2r}^{8-r^2}r\,dz\,dr\,d\theta
$$

**Step 3. Integrate in $z$:**

$$
r\left(8-r^2-2r\right)=8r-r^3-2r^2
$$

**Step 4. Integrate in $r$:**

$$
\Big[4r^2-\tfrac14r^4-\tfrac23r^3\Big]_0^2=16-4-\frac{16}{3}=\frac{20}{3}
$$

**Step 5. Multiply by $2\pi$:**

$$
\boxed{V=\frac{40\pi}{3}}
$$
