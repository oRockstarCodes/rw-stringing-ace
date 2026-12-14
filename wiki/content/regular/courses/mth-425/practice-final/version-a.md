---
title: "Practice Final: Version A"
tags:
  - mth425
---

Worked solutions for the Version A practice final, one question at a time. Have the exam beside you and open **Show answer** for the question you want to check.

[[mth-425-practice-final-a-solutions.pdf|Short solutions as a PDF]]

### Question 1: Initial-value problem with a piecewise forcing term

<span class="answer-starts"></span>

**Idea.** The forcing changes formula at $t=\pi$, so write it with a unit step, transform, solve for $Y$, then invert.

**Step 1. Write $g$ with a unit step.** Start with $8t$ and, from $t=\pi$ on, subtract $8t$ and add $8\pi$:

$$
g(t)=8t-8(t-\pi)\,U(t-\pi)
$$

The bracket is already in the form $f(t-\pi)$, with $f(t)=8t$.

**Step 2. Transform both sides.** Use $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)=s^2Y-1$:

$$
(s^2+4)Y-1=\frac{8}{s^2}-\frac{8e^{-\pi s}}{s^2}
$$

**Step 3. Solve for $Y$.**

$$
Y=\frac{1}{s^2+4}+\frac{8}{s^2(s^2+4)}\left(1-e^{-\pi s}\right)
$$

**Step 4. Partial fractions.** Treat $s^2$ as the variable:

$$
\frac{8}{s^2(s^2+4)}=\frac{2}{s^2}-\frac{2}{s^2+4}
\quad\longrightarrow\quad 2t-\sin 2t
$$

**Step 5. Invert.** The first term gives $\tfrac12\sin 2t$. The $e^{-\pi s}$ term is the same function delayed by $\pi$, and $\sin 2(t-\pi)=\sin 2t$:

$$
\boxed{y=2t-\tfrac12\sin 2t-\big(2(t-\pi)-\sin 2t\big)U(t-\pi)}
$$

So $y=2t-\tfrac12\sin 2t$ before $\pi$, and $y=2\pi+\tfrac12\sin 2t$ from $\pi$ on. Check: both give $2\pi$ at $t=\pi$.

### Question 2: System of equations, solve for x only

<span class="answer-starts"></span>

**Idea.** Transform both equations, then eliminate $Y$, since only $x$ is wanted.

**Step 1. Transform.** The constant $2$ becomes $2/s$:

$$
sX-1=3X-5Y+\frac2s,\qquad sY=X-Y
$$

**Step 2. Eliminate $Y$.** The second equation gives $Y=\dfrac{X}{s+1}$. Substitute into the first:

$$
(s-3)X+\frac{5X}{s+1}=1+\frac2s
$$

**Step 3. Clear fractions.** Multiply by $s+1$. The left side is $\big((s-3)(s+1)+5\big)X=(s^2-2s+2)X$, so

$$
X=\frac{(s+1)(s+2)}{s(s^2-2s+2)}
$$

**Step 4. Partial fractions.** Set $X=\dfrac{A}{s}+\dfrac{Bs+C}{s^2-2s+2}$, so

$$
s^2+3s+2=A(s^2-2s+2)+(Bs+C)s
$$

At $s=0$: $2=2A$, so $A=1$. Matching $s^2$: $1=A+B$, so $B=0$. Matching $s$: $3=-2A+C$, so $C=5$.

**Step 5. Complete the square and invert.** $s^2-2s+2=(s-1)^2+1$:

$$
X=\frac1s+\frac{5}{(s-1)^2+1}
$$

$$
\boxed{x(t)=1+5e^t\sin t}
$$

### Question 3: Directional derivative and tangent planes

<span class="answer-starts"></span>

**(a) Idea.** A gradient is normal to a level curve, so a tangent vector is perpendicular to it.

1. The curve is $h=x^2+4y^2=8$, and $\nabla h=\langle 2x,8y\rangle$, which is $\langle4,8\rangle$ at $(2,1)$.
2. A vector perpendicular to $\langle4,8\rangle$ is $\langle2,-1\rangle$. There are two directions along the tangent line:

$$
\mathbf u=\pm\frac{1}{\sqrt5}\langle2,-1\rangle
$$

3. $\nabla f=\langle2xy,\;x^2+3y^2\rangle$, so $\nabla f(1,3)=\langle6,28\rangle$.
4. Dot them:

$$
D_{\mathbf u}f=\nabla f\cdot\mathbf u=\pm\frac{12-28}{\sqrt5}
$$

$$
\boxed{D_{\mathbf u}f=\mp\frac{16}{\sqrt5}}
$$

Note that two different points are involved: the tangent comes from $(2,1)$, and the derivative is taken at $(1,3)$.

**(b) Idea.** A tangent plane parallel to the $xy$-plane has a normal parallel to $\mathbf k$.

1. With $F=x^2+y^2+5z^2+4xz$, $\nabla F=\langle2x+4z,\;2y,\;10z+4x\rangle$.
2. Set the first two components to zero: $x=-2z$ and $y=0$.
3. The point must be on the surface: $4z^2+5z^2-8z^2=z^2=4$, so $z=\pm2$.

$$
\boxed{(-4,0,2)\ \text{and}\ (4,0,-2)}
$$

The third component $10z+4x=2z$ is not zero at these points, so a normal does exist.

### Question 4: Path independence and a potential function

<span class="answer-starts"></span>

**(a) Idea.** On all of $\mathbb R^3$ (no holes), zero curl means the field is conservative.

With $P=2xy+z^3$, $Q=x^2+2yz$, $R=y^2+3xz^2$:

$$
\nabla\times\mathbf F=\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle=\langle2y-2y,\;3z^2-3z^2,\;2x-2x\rangle=\mathbf0
$$

So $\mathbf F$ is conservative and $\int_C\mathbf F\cdot d\mathbf r$ is independent of the path.

**(b) Step 1.** Integrate $\phi_x=P$ in $x$. The "constant" may depend on $y$ and $z$:

$$
\phi=x^2y+xz^3+g(y,z)
$$

**Step 2.** Match $\phi_y=Q$: $x^2+g_y=x^2+2yz$, so $g=y^2z+h(z)$.

**Step 3.** Match $\phi_z=R$: $3xz^2+y^2+h'(z)=y^2+3xz^2$, so $h'=0$.

$$
\boxed{\phi=x^2y+xz^3+y^2z}
$$

**Step 4.** The path starts at $t=0$, point $(0,0,1)$, and ends at $t=1$, point $(1,2,2)$:

$$
\int_C\mathbf F\cdot d\mathbf r=\phi(1,2,2)-\phi(0,0,1)=(2+8+8)-0=\boxed{18}
$$

### Question 5: Green's theorem and a surface integral

<span class="answer-starts"></span>

**(a) Step 1. Orientation.** Along the $x$-axis, then up the arc, then back: this is counterclockwise, so Green's theorem applies with a plus sign.

**Step 2. Integrand.** $Q=xy^2+\ln(1+y^4)$ and $P=e^{x^2}-x^2y$. The awkward terms disappear:

$$
Q_x-P_y=y^2-(-x^2)=x^2+y^2
$$

**Step 3. Region.** A sector of radius 2 with $0\le\theta\le\pi/4$:

$$
\int_0^{\pi/4}\!\!\int_0^2 r^2\cdot r\,dr\,d\theta=\frac\pi4\cdot4=\boxed{\pi}
$$

**(b) Step 1.** Solve the plane for $z=4-2x-2y$, so

$$
dS=\sqrt{1+z_x^2+z_y^2}\,dA=\sqrt{1+4+4}\,dA=3\,dA
$$

**Step 2.** The shadow in the $xy$-plane is the triangle $x,y\ge0$, $x+y\le2$.

**Step 3.** Substitute $z$:

$$
3\int_0^2\!\!\int_0^{2-x}x(4-2x-2y)\,dy\,dx
$$

The inner integral is $x\big[(4-2x)y-y^2\big]_0^{2-x}=x(2-x)^2$. Then

$$
3\int_0^2\left(4x-4x^2+x^3\right)dx=3\cdot\frac43=\boxed{4}
$$

### Question 6: Reversing the order, and spherical coordinates

<span class="answer-starts"></span>

**(a) Idea.** $e^{y^3}$ has no elementary antiderivative in $y$, so integrate in $x$ first.

**Step 1. Sketch.** $0\le x\le4$ and $\sqrt x\le y\le2$:

![[mth-425-pf-a-q6.svg]]

**Step 2. Reverse.** Horizontal strips run from $x=0$ to $x=y^2$, for $0\le y\le2$.

**Step 3. Integrate.**

$$
\int_0^2\!\!\int_0^{y^2}e^{y^3}\,dx\,dy=\int_0^2y^2e^{y^3}\,dy=\Big[\tfrac13e^{y^3}\Big]_0^2
$$

$$
\boxed{\frac{e^8-1}{3}}
$$

**(b) Step 1. Identify the solid.** The shadow is the disk of radius $\sqrt2$. Above it, $z$ runs from the cone $z=\sqrt{x^2+y^2}$ to the sphere of radius 2.

**Step 2. Spherical limits.** $0\le\rho\le2$, $0\le\phi\le\pi/4$, $0\le\theta\le2\pi$, the integrand is $\rho^2$, and $dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

**Step 3. Integrate.** The three variables separate:

$$
\int_0^{2\pi}d\theta\int_0^{\pi/4}\sin\phi\,d\phi\int_0^2\rho^4\,d\rho=2\pi\left(1-\frac{\sqrt2}{2}\right)\frac{32}{5}
$$

$$
\boxed{\frac{32\pi(2-\sqrt2)}{5}}
$$

### Question 7: Stokes' theorem

<span class="answer-starts"></span>

**Idea.** Replace the line integral around $C$ with the flux of $\nabla\times\mathbf F$ through the flat surface $C$ bounds.

**Step 1. Curl.** For $\mathbf F=\langle z^2,3x,-y^2\rangle$:

$$
\nabla\times\mathbf F=\langle-2y,\;2z,\;3\rangle
$$

**Step 2. Surface.** Take $S$ as the part of $z=3-x-y$ inside the cylinder. Counterclockwise from above means the normal points up:

$$
\mathbf n\,dS=\langle-z_x,-z_y,1\rangle\,dA=\langle1,1,1\rangle\,dA
$$

**Step 3. Dot product on the surface.**

$$
(\nabla\times\mathbf F)\cdot\langle1,1,1\rangle=-2y+2(3-x-y)+3=9-2x-4y
$$

**Step 4. Integrate over the disk** $x^2+y^2\le4$. The $x$ and $y$ terms cancel by symmetry, leaving $9$ times the area $4\pi$:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=36\pi}
$$

### Question 8: Divergence theorem on an open surface

<span class="answer-starts"></span>

**Idea.** The divergence theorem needs a closed surface. Add the bottom disk, then subtract its flux.

**Step 1. Close it.** Let $S_1$ be the disk $z=0$, $x^2+y^2\le4$, with outward normal $-\mathbf k$.

**Step 2. Divergence.** The terms $ye^z$ and $\sin(xz)$ contribute nothing:

$$
\nabla\cdot\mathbf F=1+1+1=3
$$

**Step 3. Apply the divergence theorem.** The flux through the closed surface becomes a triple integral over the solid $D$ inside it:

$$
\iint_{S+S_1}\mathbf F\cdot\mathbf n\,dS=\iiint_D\nabla\cdot\mathbf F\,dV=\iiint_D3\,dV
$$

In cylindrical coordinates, $z$ runs from the disk $z=0$ up to the paraboloid $z=4-r^2$:

$$
=\int_0^{2\pi}\!\!\int_0^2\!\!\int_0^{4-r^2}3r\,dz\,dr\,d\theta
$$

$$
=\int_0^{2\pi}\!\!\int_0^23(4-r^2)\,r\,dr\,d\theta=24\pi
$$

**Step 4. Flux through the disk.** On $z=0$, $\mathbf F\cdot(-\mathbf k)=-(z+3)=-3$, so the flux is $-3\cdot4\pi=-12\pi$.

**Step 5. Subtract.**

$$
\iint_S\mathbf F\cdot\mathbf n\,dS=24\pi-(-12\pi)=\boxed{36\pi}
$$

### Question 9: Line integral and a volume in cylindrical coordinates

<span class="answer-starts"></span>

**(a) Idea.** The field is not conservative ($P_y=z$ but $Q_x=2x$), so parametrize the segment.

**Step 1.** From $(1,0,1)$ to $(2,3,3)$: $x=1+t$, $y=3t$, $z=1+2t$ for $0\le t\le1$, so $dx=dt$, $dy=3\,dt$, $dz=2\,dt$.

**Step 2.** Substitute:

$$
\int_0^1\Big[3t(1+2t)+3(1+t)^2+2(1+4t)\Big]dt=\int_0^1(9t^2+17t+5)\,dt
$$

**Step 3.** Integrate term by term, $3+\tfrac{17}{2}+5$:

$$
\boxed{\frac{33}{2}}
$$

**(b) Step 1. Where the surfaces meet.** In cylindrical coordinates, $2r=8-r^2$, so $(r+4)(r-2)=0$ and $r=2$.

**Step 2. Limits.** $2r\le z\le8-r^2$, $0\le r\le2$, $0\le\theta\le2\pi$, and $dV=r\,dz\,dr\,d\theta$.

**Step 3. Integrate.**

$$
V=2\pi\int_0^2\left(8r-r^3-2r^2\right)dr=2\pi\left(16-4-\frac{16}{3}\right)
$$

$$
\boxed{V=\frac{40\pi}{3}}
$$
