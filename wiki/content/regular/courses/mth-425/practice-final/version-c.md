---
title: "Practice Final: Version C"
tags:
  - mth425
---

Solutions for the Version C practice final. Have the exam beside you: each question shows its answer, and **Show detailed solution** opens the steps.

[[mth-425-practice-final-c-solutions.pdf|Short solutions as a PDF]]

### Question 1: A pulse that switches on and off

**(a)** $g(t)=4U(t-1)-4U(t-3)$ and $\mathcal L\{g\}=\dfrac{4\left(e^{-s}-e^{-3s}\right)}{s}$

**(b)**

$$
y=e^{-2t}+2\left(1-e^{-2(t-1)}\right)U(t-1)-2\left(1-e^{-2(t-3)}\right)U(t-3)
$$

<span class="solution-starts"></span>

**(a) Step 1. Write $g$ with unit steps.** $g$ turns on to 4 at $t=1$ and off again at $t=3$:

$$
g(t)=4U(t-1)-4U(t-3)
$$

**Step 2. Transform** using $\mathcal L\{U(t-a)\}=\dfrac{e^{-as}}{s}$:

$$
\boxed{\mathcal L\{g\}=\frac{4\left(e^{-s}-e^{-3s}\right)}{s}}
$$

**(b) Step 1. Transform the equation.** $\mathcal L\{y'\}=sY-y(0)=sY-1$, so

$$
sY-1+2Y=\mathcal L\{g\}
$$

**Step 2. Solve for $Y$.** $(s+2)Y=1+\mathcal L\{g\}$, so

$$
Y=\frac{1}{s+2}+\left(e^{-s}-e^{-3s}\right)\frac{4}{s(s+2)}
$$

**Step 3. Partial fractions.**

$$
\frac{4}{s(s+2)}=\frac{A}{s}+\frac{B}{s+2}
$$

Cover-up gives $A=\dfrac{4}{0+2}=2$ and $B=\dfrac{4}{-2}=-2$:

$$
\frac{4}{s(s+2)}=\frac2s-\frac{2}{s+2}\quad\longrightarrow\quad f(t)=2\left(1-e^{-2t}\right)
$$

**Step 4. Invert.** $\dfrac{1}{s+2}\to e^{-2t}$. Each exponential in $s$ delays $f$:

| Transform | Inverse |
|---|---|
| $e^{-s}F(s)$ | $f(t-1)\,U(t-1)$ |
| $e^{-3s}F(s)$ | $f(t-3)\,U(t-3)$ |

$$
\boxed{y=e^{-2t}+2\left(1-e^{-2(t-1)}\right)U(t-1)-2\left(1-e^{-2(t-3)}\right)U(t-3)}
$$

### Question 2: A second-order system

$$
x=\tfrac12\left(e^t+e^{-t}\right)+\cos t,\qquad y=\tfrac12\left(e^t+e^{-t}\right)-\cos t
$$

<span class="solution-starts"></span>

**Step 1. Transform** using $\mathcal L\{x''\}=s^2X-sx(0)-x'(0)$. With $x(0)=2$ and the other initial values zero:

$$
s^2X-2s=Y,\qquad s^2Y=X
$$

**Step 2. Substitute** $Y=X/s^2$ into the first:

$$
s^2X-\frac{X}{s^2}=2s
$$

**Step 3. Solve.** Multiply by $s^2$ to get $(s^4-1)X=2s^3$:

$$
X=\frac{2s^3}{s^4-1},\qquad Y=\frac{X}{s^2}=\frac{2s}{s^4-1}
$$

**Step 4. Partial fractions.** $s^4-1=(s^2-1)(s^2+1)$, so try

$$
\frac{as}{s^2-1}+\frac{bs}{s^2+1}
$$

Its numerator is $as(s^2+1)+bs(s^2-1)=(a+b)s^3+(a-b)s$.

| Unknown | Match | Result |
|---|---|---|
| $X$: numerator $2s^3$ | $a+b=2$, $a-b=0$ | $a=1$, $b=1$ |
| $Y$: numerator $2s$ | $a+b=0$, $a-b=2$ | $a=1$, $b=-1$ |

$$
X=\frac{s}{s^2-1}+\frac{s}{s^2+1},\qquad Y=\frac{s}{s^2-1}-\frac{s}{s^2+1}
$$

**Step 5. Split once more,** since the printed table has no $\cosh$:

$$
\frac{s}{s^2-1}=\frac12\left(\frac{1}{s-1}+\frac{1}{s+1}\right)
$$

**Step 6. Invert.** This piece gives $\tfrac12(e^t+e^{-t})$, and $\dfrac{s}{s^2+1}$ gives $\cos t$:

$$
\boxed{x=\tfrac12\left(e^t+e^{-t}\right)+\cos t,\qquad y=\tfrac12\left(e^t+e^{-t}\right)-\cos t}
$$

Check: $x(0)=1+1=2$ and $y(0)=1-1=0$.

### Question 3: Gradient, tangent plane, and derivatives of vector functions

**(a)** Fastest decrease along $\mathbf u=\dfrac{1}{\sqrt{13}}\langle2,3\rangle$, at rate $-2\sqrt{13}$. At $\theta=\pi/3$, $D_\theta T=-2-3\sqrt3$.

**(b)** Tangent plane $x+2y-3z=-4$. Normal line:

$$
x-1=\frac{y-2}{2}=\frac{z-3}{-3}
$$

**(c)**

$$
\frac{d\mathbf r}{dt}=\langle-4t\sin2t^2,\;4t\cos2t^2,\;-6te^{-3t^2}\rangle
$$

$$
\frac{d}{dt}\left[\mathbf u\cdot\mathbf v\right]=4t^3+3t^2-2t
$$

<span class="solution-starts"></span>

**(a) Step 1. Gradient.** $T=30-x^2-3y^2$, so

$$
\nabla T=\langle-2x,-6y\rangle=\langle-4,-6\rangle\text{ at }(2,1)
$$

**Step 2. Fastest decrease.** It is opposite the gradient, at rate $-\lVert\nabla T\rVert$. Here $\lVert\nabla T\rVert=\sqrt{16+36}=\sqrt{52}=2\sqrt{13}$, and $-\nabla T=\langle4,6\rangle$:

$$
\boxed{\mathbf u=\frac{1}{\sqrt{13}}\langle2,3\rangle,\qquad\text{rate }-2\sqrt{13}}
$$

**Step 3. Direction $\theta=\pi/3$.** The unit vector is $\mathbf u=\langle\cos\theta,\sin\theta\rangle=\left\langle\tfrac12,\tfrac{\sqrt3}{2}\right\rangle$, and $D_\theta T=\nabla T\cdot\mathbf u$:

$$
\boxed{D_\theta T=-4\cdot\tfrac12-6\cdot\tfrac{\sqrt3}{2}=-2-3\sqrt3}
$$

**(b) Step 1. Level surface.** Take $F=z^2-x^2-y^2$, so the surface is $F=4$.

**Step 2. Normal vector.** $\nabla F=\langle-2x,-2y,2z\rangle=\langle-2,-4,6\rangle$ at $(1,2,3)$. This is parallel to $\mathbf n=\langle1,2,-3\rangle$.

**Step 3. Tangent plane,** $\mathbf n\cdot(\mathbf r-\mathbf r_0)=0$:

$$
(x-1)+2(y-2)-3(z-3)=0
$$

Expanding, the constants are $-1-4+9=4$:

$$
\boxed{x+2y-3z=-4}
$$

**Step 4. Normal line,** through the point in direction $\mathbf n$:

$$
\boxed{x-1=\frac{y-2}{2}=\frac{z-3}{-3}}
$$

**(c) Chain rule, step 1.** $\dfrac{d\mathbf r}{dt}=\mathbf r'(s)\,\dfrac{ds}{dt}$, with

$$
\mathbf r'(s)=\langle-2\sin2s,\;2\cos2s,\;-3e^{-3s}\rangle,\qquad\frac{ds}{dt}=2t
$$

**Step 2.** Multiply by $2t$ and set $s=t^2$:

$$
\boxed{\frac{d\mathbf r}{dt}=\langle-4t\sin2t^2,\;4t\cos2t^2,\;-6te^{-3t^2}\rangle}
$$

**Dot product, step 1.** The quickest way is to dot first:

$$
\mathbf u\cdot\mathbf v=(t)(t^2)+(t^2)(-1)+(t^3)(t)=t^3-t^2+t^4
$$

**Step 2. Differentiate:**

$$
\boxed{\frac{d}{dt}\left[\mathbf u\cdot\mathbf v\right]=4t^3+3t^2-2t}
$$

The product rule $\mathbf u'\cdot\mathbf v+\mathbf u\cdot\mathbf v'$ gives $(3t^3+t^2-2t)+(t^3+2t^2)$, the same result.

### Question 4: Curl, divergence, a potential function and a field sketch

**(a)** $\operatorname{curl}\mathbf F=\mathbf0$ (irrotational) and $\operatorname{div}\mathbf F=2yz+2$

**(b)** $\phi=x^2yz+x+z^2$, and the integral is $20$.

**(c)** Arrows drawn at half length:

![[mth-425-pf-c-q4.svg]]

<span class="solution-starts"></span>

**(a) Step 1. Name the parts:** $P=2xyz+1$, $Q=x^2z$, $R=x^2y+2z$.

**Step 2. Curl,** $\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle$:

$$
\operatorname{curl}\mathbf F=\langle x^2-x^2,\;2xy-2xy,\;2xz-2xz\rangle=\mathbf0
$$

**Step 3. Divergence,** $P_x+Q_y+R_z=2yz+0+2$:

$$
\boxed{\operatorname{curl}\mathbf F=\mathbf0\ \text{(irrotational)},\qquad\operatorname{div}\mathbf F=2yz+2}
$$

**(b) Step 1.** Integrate $\phi_x=2xyz+1$ in $x$:

$$
\phi=x^2yz+x+g(y,z)
$$

**Step 2. Match $\phi_y$.** $x^2z+g_y=x^2z$, so $g_y=0$ and $g=h(z)$.

**Step 3. Match $\phi_z$.** $x^2y+h'(z)=x^2y+2z$, so $h'=2z$ and $h=z^2$:

$$
\phi=x^2yz+x+z^2
$$

**Step 4. Endpoints.** At $t=0$ the point is $(1,0,1)$, and at $t=1$ it is $(2,2,2)$.

**Step 5. Evaluate.**

$$
\phi(2,2,2)=16+2+4=22,\qquad\phi(1,0,1)=0+1+1=2
$$

$$
\int_C\mathbf F\cdot d\mathbf r=\phi(2,2,2)-\phi(1,0,1)=22-2=\boxed{20}
$$

**(c) Sketch.** Evaluate $\mathbf G=\langle x,-y\rangle$ at each of the nine points:

| | $x=-1$ | $x=0$ | $x=1$ |
|---|---|---|---|
| $y=1$ | $\langle-1,-1\rangle$ | $\langle0,-1\rangle$ | $\langle1,-1\rangle$ |
| $y=0$ | $\langle-1,0\rangle$ | $\langle0,0\rangle$ | $\langle1,0\rangle$ |
| $y=-1$ | $\langle-1,1\rangle$ | $\langle0,1\rangle$ | $\langle1,1\rangle$ |

On the $x$-axis the vectors point away from the origin, on the $y$-axis toward it, and at the corners they follow both (arrows drawn at half length).

### Question 5: Work by Green's theorem, and a surface integral on a cylinder

**(a)** $W=\dfrac{3}{10}$

**(b)** $36$

<span class="solution-starts"></span>

**(a) Step 1. Green's theorem.** Work is $W=\oint\mathbf F\cdot d\mathbf r$, counterclockwise. With $P=-y^2$ and $Q=x^2$:

$$
Q_x-P_y=2x+2y
$$

**Step 2. Region.** $x^2=x$ at $x=0$ and $x=1$. Between them, $y=x^2$ is below and $y=x$ is above:

$$
W=\int_0^1\!\!\int_{x^2}^x(2x+2y)\,dy\,dx
$$

**Step 3. Inner integral.**

$$
\Big[2xy+y^2\Big]_{x^2}^x=(2x^2+x^2)-(2x^3+x^4)=3x^2-2x^3-x^4
$$

**Step 4. Outer integral.**

$$
\Big[x^3-\tfrac12x^4-\tfrac15x^5\Big]_0^1=1-\frac12-\frac15
$$

$$
\boxed{W=\frac{3}{10}}
$$

**(b) Step 1. Surface element.** On the cylinder $z=\sqrt{9-y^2}$, $z_x=0$ and $z_y=-y/z$, so

$$
dS=\sqrt{1+\frac{y^2}{z^2}}\,dA=\sqrt{\frac{z^2+y^2}{z^2}}\,dA=\frac{3}{z}\,dA
$$

**Step 2. Simplify the integrand.** $z\,dS=z\cdot\dfrac3z\,dA=3\,dA$.

**Step 3. Shadow.** $0\le x\le4$ and $0\le y\le3$, a rectangle of area 12.

**Step 4. Integrate.**

$$
\iint_Sz\,dS=3\cdot(4\cdot3)=\boxed{36}
$$

### Question 6: Volume under a plane, and a center of mass

**(a)** $\dfrac{16}{3}$

**(b)** $(\bar x,\bar y)=\left(0,\;\tfrac{16}{7}\right)$

<span class="solution-starts"></span>

**(a) Step 1. Set up.** The height is $z=4-2x-y$, over the triangle $x,y\ge0$, $2x+y\le4$:

$$
V=\int_0^2\!\!\int_0^{4-2x}(4-2x-y)\,dy\,dx
$$

**Step 2. Inner integral.**

$$
\Big[(4-2x)y-\tfrac12y^2\Big]_0^{4-2x}=\frac{(4-2x)^2}{2}
$$

**Step 3. Outer integral.**

$$
V=\int_0^2\frac{(4-2x)^2}{2}\,dx=\Big[-\tfrac{1}{12}(4-2x)^3\Big]_0^2=\frac{64}{12}=\boxed{\frac{16}{3}}
$$

**(b) Step 1. Symmetry.** Region and density are unchanged by $x\to-x$, so $\bar x=0$.

**Step 2. Mass,** $m=\iint\rho\,dA$. The inner integral is $\int_0^{4-x^2}y\,dy=\tfrac12(4-x^2)^2$:

$$
m=\int_{-2}^2\frac{(4-x^2)^2}{2}\,dx=\int_0^2\left(16-8x^2+x^4\right)dx
$$

$$
=32-\frac{64}{3}+\frac{32}{5}=\frac{256}{15}
$$

**Step 3. Moment about the $x$-axis,** $M_x=\iint y\rho\,dA$. The inner integral is $\int_0^{4-x^2}y^2\,dy=\tfrac13(4-x^2)^3$:

$$
M_x=\int_{-2}^2\frac{(4-x^2)^3}{3}\,dx=\frac23\int_0^2\left(64-48x^2+12x^4-x^6\right)dx
$$

$$
=\frac23\left(128-128+\frac{384}{5}-\frac{128}{7}\right)=\frac{4096}{105}
$$

**Step 4. Divide.** $\bar y=\dfrac{M_x}{m}=\dfrac{4096}{105}\cdot\dfrac{15}{256}=\dfrac{16}{7}$:

$$
\boxed{(\bar x,\bar y)=\left(0,\;\tfrac{16}{7}\right)}
$$

### Question 7: Stokes' theorem on a cone

$\displaystyle\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS=-16\pi$

<span class="solution-starts"></span>

**Idea.** The flux of a curl equals the line integral around the boundary, which is much easier here:

$$
\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS=\oint_C\mathbf F\cdot d\mathbf r
$$

**Step 1. Boundary.** The cone stops at $z=2$, so $C$ is the circle $x^2+y^2=4$ in that plane.

**Step 2. Orientation.** A **downward** normal means $C$ runs clockwise seen from above. Compute counterclockwise and change the sign.

**Step 3. Parametrize** counterclockwise:

$$
x=2\cos t,\quad y=2\sin t,\quad z=2
$$

So $dx=-2\sin t\,dt$, $dy=2\cos t\,dt$, $dz=0$.

**Step 4. Substitute.** The $dz$ term drops out:

$$
\oint_{\text{ccw}}-2y\,dx+2x\,dy=\int_0^{2\pi}\left(8\sin^2t+8\cos^2t\right)dt=\int_0^{2\pi}8\,dt=16\pi
$$

**Step 5. Change the sign:**

$$
\boxed{\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS=-16\pi}
$$

### Question 8: Divergence theorem on a cylinder cut by a slanted plane

Flux $=24\pi$

<span class="solution-starts"></span>

**Step 1. Divergence.** $\operatorname{div}\mathbf F=2x+1+1=2x+2$.

**Step 2. Apply the divergence theorem.** The flux becomes a triple integral over the solid $D$:

$$
\iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_D(2x+2)\,dV=\iint_{x^2+y^2\le4}\int_0^{4-x}(2x+2)\,dz\,dA
$$

Over the disk $x^2+y^2\le4$, $z$ runs from $0$ to $4-x$.

**Step 3. Integrate in $z$:**

$$
\iint_{x^2+y^2\le4}(2x+2)(4-x)\,dA=\iint\left(8+6x-2x^2\right)dA
$$

**Step 4. Take the three terms one at a time.**

| Term | Reason | Value |
|---|---|---|
| $\iint8\,dA$ | $8\times$ area $4\pi$ | $32\pi$ |
| $\iint6x\,dA$ | odd in $x$ on a symmetric disk | $0$ |
| $\iint2x^2\,dA$ | polar, below | $8\pi$ |

For the last one:

$$
\iint x^2\,dA=\int_0^{2\pi}\cos^2\theta\,d\theta\int_0^2r^3\,dr=\pi\cdot4=4\pi
$$

**Step 5. Add:**

$$
\boxed{\text{Flux}=32\pi-8\pi=24\pi}
$$

### Question 9: Work along a helix, and a ball cut by a cylinder

**(a)** $W=2\pi+2\pi^2$

**(b)** $V=\dfrac{16\pi}{3}-\dfrac{64}{9}$

<span class="solution-starts"></span>

**(a) Step 1. Differentiate the path.** $\mathbf r'=\langle-\sin t,\cos t,1\rangle$.

**Step 2. Put the path into the field.** $\mathbf F=\langle-y,x,z\rangle$ becomes $\mathbf F(\mathbf r(t))=\langle-\sin t,\cos t,t\rangle$.

**Step 3. Dot.** $\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t+t=1+t$.

**Step 4. Integrate.**

$$
W=\int_0^{2\pi}(1+t)\,dt=\Big[t+\tfrac12t^2\Big]_0^{2\pi}=\boxed{2\pi+2\pi^2}
$$

**(b) Step 1. Base.** $r=2\cos\theta$ is the circle of radius 1 centred at $(1,0)$, traced for $-\tfrac\pi2\le\theta\le\tfrac\pi2$.

**Step 2. Height.** The ball is $r^2+z^2\le4$, so $z$ runs from $-\sqrt{4-r^2}$ to $\sqrt{4-r^2}$:

$$
V=2\int_{-\pi/2}^{\pi/2}\!\int_0^{2\cos\theta}\sqrt{4-r^2}\,r\,dr\,d\theta
$$

**Step 3. Inner integral.**

$$
\Big[-\tfrac13(4-r^2)^{3/2}\Big]_0^{2\cos\theta}=\tfrac13\left(8-(4-4\cos^2\theta)^{3/2}\right)=\tfrac83\left(1-\lvert\sin\theta\rvert^3\right)
$$

Keep the absolute value: $(\sin^2\theta)^{3/2}$ is never negative.

**Step 4. The sine integral.** By symmetry it is twice the part from $0$ to $\pi/2$, where

$$
\int_0^{\pi/2}\sin^3\theta\,d\theta=\int_0^{\pi/2}(1-\cos^2\theta)\sin\theta\,d\theta=1-\frac13=\frac23
$$

So $\int_{-\pi/2}^{\pi/2}\lvert\sin\theta\rvert^3\,d\theta=\tfrac43$.

**Step 5. Assemble.**

$$
\boxed{V=\frac{16}{3}\left(\pi-\frac43\right)=\frac{16\pi}{3}-\frac{64}{9}}
$$
