---
title: "Practice Final: Version D"
tags:
  - mth425
---

Solutions for the Version D practice final. Have the exam beside you: each question shows its answer, and **Show detailed solution** opens the steps.

[[mth-425-practice-final-d-solutions.pdf|Short solutions as a PDF]]

### Question 1: Inverse transforms and a cosine forcing term

**(a)** $f=\tfrac12e^t+2te^t-\tfrac12e^{-t}$

**(b)**

$$
f=e^{-2(t-2)}\big(\cos(t-2)+\sin(t-2)\big)U(t-2)
$$

**(c)** $y=\cos t+2\sin t-e^{-t}(\cos t+3\sin t)$

<span class="solution-starts"></span>

**(a) Step 1. Form.** A repeated factor needs both powers:

$$
\frac{3s+1}{(s-1)^2(s+1)}=\frac{A}{s-1}+\frac{B}{(s-1)^2}+\frac{C}{s+1}
$$

**Step 2. Clear the denominator.**

$$
3s+1=A(s-1)(s+1)+B(s+1)+C(s-1)^2
$$

| Choose | Equation | Result |
|---|---|---|
| $s=1$ | $4=2B$ | $B=2$ |
| $s=-1$ | $-2=4C$ | $C=-\tfrac12$ |
| $s^2$ terms | $0=A+C$ | $A=\tfrac12$ |

**Step 3. Invert** using $\dfrac{1}{s-a}\to e^{at}$ and $\dfrac{1}{(s-a)^2}\to te^{at}$:

$$
\boxed{f=\tfrac12e^t+2te^t-\tfrac12e^{-t}}
$$

**(b) Step 1. Ignore $e^{-2s}$ for now and complete the square:** $s^2+4s+5=(s+2)^2+1$, so

$$
\frac{s+3}{s^2+4s+5}=\frac{s+2}{(s+2)^2+1}+\frac{1}{(s+2)^2+1}
$$

**Step 2. Invert that part.** These are cosine and sine, shifted by $e^{-2t}$:

$$
g(t)=e^{-2t}(\cos t+\sin t)
$$

**Step 3. Apply the delay.** $e^{-2s}G(s)$ inverts to $g(t-2)U(t-2)$, so replace $t$ by $t-2$ everywhere:

$$
\boxed{f=e^{-2(t-2)}\big(\cos(t-2)+\sin(t-2)\big)U(t-2)}
$$

**(c) Step 1. Transform.** With $y(0)=y'(0)=0$:

$$
(s^2+2s+2)Y=\frac{5s}{s^2+1}
$$

**Step 2. Partial fractions** with two irreducible quadratics:

$$
\frac{5s}{(s^2+1)(s^2+2s+2)}=\frac{as+b}{s^2+1}+\frac{cs+d}{s^2+2s+2}
$$

$$
5s=(as+b)(s^2+2s+2)+(cs+d)(s^2+1)
$$

**Step 3. Match each power of $s$.**

| Power | Equation |
|---|---|
| $s^3$ | $a+c=0$ |
| $s^2$ | $2a+b+d=0$ |
| $s$ | $2a+2b+c=5$ |
| constant | $2b+d=0$ |

The last gives $d=-2b$. The $s^2$ equation then gives $b=2a$. With $c=-a$, the $s$ equation becomes $5a=5$:

$$
a=1,\quad b=2,\quad c=-1,\quad d=-4
$$

$$
Y=\frac{s+2}{s^2+1}-\frac{s+4}{s^2+2s+2}
$$

**Step 4. Complete the square** in the second fraction:

$$
\frac{s+4}{(s+1)^2+1}=\frac{(s+1)+3}{(s+1)^2+1}
$$

**Step 5. Invert.** The first fraction gives $\cos t+2\sin t$, and the second gives $e^{-t}(\cos t+3\sin t)$:

$$
\boxed{y=\cos t+2\sin t-e^{-t}(\cos t+3\sin t)}
$$

### Question 2: A system with complex roots

$x=e^t\cos2t,\qquad y=e^t\sin2t$

<span class="solution-starts"></span>

**Step 1. Transform.** With $x(0)=1$, $y(0)=0$:

$$
sX-1=X-2Y,\qquad sY=2X+Y
$$

**Step 2. Get $Y$ from the second.** $(s-1)Y=2X$, so $Y=\dfrac{2X}{s-1}$.

**Step 3. Substitute into the first.**

$$
(s-1)X+\frac{4X}{s-1}=1
$$

**Step 4. Solve.** Multiply by $s-1$ to get $\big[(s-1)^2+4\big]X=s-1$:

$$
X=\frac{s-1}{(s-1)^2+4},\qquad Y=\frac{2}{(s-1)^2+4}
$$

**Step 5. Invert.** These are $\cos2t$ and $\sin2t$ shifted by $e^t$:

$$
\boxed{x=e^t\cos2t,\qquad y=e^t\sin2t}
$$

### Question 3: Vector functions and a tangent plane

**(a)** $\mathbf r(1)=\langle-\pi,\;2,\;1\rangle$

**(b)** $\mathbf r(t)=\langle t^2+1,\;\sin t,\;3-e^{-t}\rangle$

**(c)** $\dfrac{d}{dt}\left[\mathbf u\times\mathbf v\right]=\langle4t^3-1,\;-3t^2,\;0\rangle$

**(d)** $z=2x-2$

<span class="solution-starts"></span>

**(a)** Continuity needs $\mathbf r(1)=\lim_{t\to1}\mathbf r(t)$, component by component. Each one is $0/0$ at $t=1$.

| Component | Method | Limit |
|---|---|---|
| $\dfrac{\sin\pi t}{t-1}$ | L'Hôpital: $\dfrac{\pi\cos\pi t}{1}$ | $-\pi$ |
| $\dfrac{t^2-1}{t-1}$ | factor: $t+1$ | $2$ |
| $\dfrac{\ln t}{t-1}$ | L'Hôpital: $\dfrac{1/t}{1}$ | $1$ |

$$
\boxed{\mathbf r(1)=\langle-\pi,\;2,\;1\rangle}
$$

**(b) Step 1. Integrate each component,** each with its own constant:

$$
\mathbf r=\langle t^2+c_1,\;\sin t+c_2,\;-e^{-t}+c_3\rangle
$$

**Step 2. Use $\mathbf r(0)=\langle1,0,2\rangle$:** $c_1=1$, $c_2=0$, and $-1+c_3=2$ so $c_3=3$:

$$
\boxed{\mathbf r(t)=\langle t^2+1,\;\sin t,\;3-e^{-t}\rangle}
$$

**(c) Step 1. Cross first,** with $\mathbf u=\langle t,t^2,1\rangle$ and $\mathbf v=\langle1,t,t^2\rangle$:

| Component | Work | Result |
|---|---|---|
| $\mathbf i$ | $(t^2)(t^2)-(1)(t)$ | $t^4-t$ |
| $\mathbf j$ | $(1)(1)-(t)(t^2)$ | $1-t^3$ |
| $\mathbf k$ | $(t)(t)-(t^2)(1)$ | $0$ |

**Step 2. Differentiate each component:**

$$
\boxed{\frac{d}{dt}\left[\mathbf u\times\mathbf v\right]=\langle4t^3-1,\;-3t^2,\;0\rangle}
$$

**(d) Step 1. Formula.** For $z=f(x,y)$ the tangent plane is

$$
z=f(a,b)+f_x\,(x-a)+f_y\,(y-b)
$$

**Step 2. Evaluate at $(1,0)$.** $f=\ln1=0$, $f_x=\dfrac{2x}{x^2+y^2}=2$ and $f_y=\dfrac{2y}{x^2+y^2}=0$.

**Step 3. Substitute:**

$$
\boxed{z=2x-2}
$$

### Question 4: A field on a domain with a hole

**(a)** Both partial derivatives equal $\dfrac{y^2-x^2}{(x^2+y^2)^2}$.

**(b)** $2\pi$. The integral is **not** independent of the path, because the domain has a hole at the origin.

**(c)** $0$

<span class="solution-starts"></span>

**(a) Step 1. $P_y$,** with $P=\dfrac{-y}{x^2+y^2}$, by the quotient rule:

$$
\frac{\partial P}{\partial y}=\frac{(-1)(x^2+y^2)-(-y)(2y)}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}
$$

**Step 2. $Q_x$,** with $Q=\dfrac{x}{x^2+y^2}$:

$$
\frac{\partial Q}{\partial x}=\frac{(1)(x^2+y^2)-(x)(2x)}{(x^2+y^2)^2}=\frac{y^2-x^2}{(x^2+y^2)^2}
$$

They are equal.

**(b) Step 1. Parametrize** $x=\cos t$, $y=\sin t$, $0\le t\le2\pi$. Then $x^2+y^2=1$, so $P=-\sin t$ and $Q=\cos t$.

**Step 2. Substitute.**

$$
P\,dx+Q\,dy=(-\sin t)(-\sin t)\,dt+(\cos t)(\cos t)\,dt=dt
$$

**Step 3. Integrate** $dt$ over $0$ to $2\pi$:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=2\pi}
$$

A path-independent integral is zero around every closed curve, so this one is **not** path independent. $P_y=Q_x$ only guarantees that on a simply connected domain, and this domain has a hole at the origin.

**(c)** The circle $(x-3)^2+y^2=1$ does not go around the origin. $\mathbf F$ is smooth everywhere inside it, so Green's theorem applies with $Q_x-P_y=0$:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=0}
$$

### Question 5: Area by a line integral, and a flux computed directly

**(a)** $6\pi$

**(b)** $24\pi$

<span class="solution-starts"></span>

**(a) Step 1. Formula.** Green's theorem gives $A=\tfrac12\oint_Cx\,dy-y\,dx$.

**Step 2. Parametrize** $x=3\cos t$, $y=2\sin t$, so $dx=-3\sin t\,dt$ and $dy=2\cos t\,dt$.

**Step 3. Substitute.**

$$
x\,dy-y\,dx=(6\cos^2t+6\sin^2t)\,dt=6\,dt
$$

**Step 4. Integrate.**

$$
A=\tfrac12\int_0^{2\pi}6\,dt=\boxed{6\pi}
$$

**(b) Step 1. Normal.** For $z=4-x^2-y^2$ oriented upward:

$$
\mathbf n\,dS=\langle-z_x,-z_y,1\rangle\,dA=\langle2x,2y,1\rangle\,dA
$$

**Step 2. Dot** with $\mathbf F=\langle x,y,z\rangle$:

$$
\mathbf F\cdot\mathbf n\,dS=(2x^2+2y^2+z)\,dA
$$

**Step 3. Put in the surface.** $z=4-r^2$ and $2x^2+2y^2=2r^2$, giving $(r^2+4)\,dA$.

**Step 4. Integrate** over the disk of radius 2:

$$
\int_0^{2\pi}\!\!\int_0^2(r^2+4)\,r\,dr\,d\theta=2\pi\Big[\tfrac14r^4+2r^2\Big]_0^2=2\pi(4+8)=\boxed{24\pi}
$$

### Question 6: Changing the order, and an annulus

**(a)**

![[mth-425-pf-d-q6.svg]]

$$
\int_1^5\!\!\int_{(y-1)/2}^2f(x,y)\,dx\,dy
$$

**(b)** $20\pi$

**(c)**

$$
\int_0^1\!\!\int_0^{1-y}\!\!\int_0^{1-y-z}f\,dx\,dz\,dy
$$

<span class="solution-starts"></span>

**(a) Step 1. Sketch.** $0\le x\le2$ and $1\le y\le2x+1$, a triangle with corners $(0,1)$, $(2,1)$, $(2,5)$.

**Step 2. Solve the slanted side for $x$.** $y=2x+1$ gives $x=\tfrac{y-1}{2}$.

**Step 3. Horizontal strips** run from that line to $x=2$, for $1\le y\le5$:

$$
\boxed{\int_1^5\!\!\int_{(y-1)/2}^2f(x,y)\,dx\,dy}
$$

**(b) Step 1. Split the integrand.** The $y$ term integrates to zero, since the annulus is symmetric about the $x$-axis and $y$ is odd.

**Step 2. Polar form.** $x^2=r^2\cos^2\theta$ and $dA=r\,dr\,d\theta$:

$$
\int_0^{2\pi}\cos^2\theta\,d\theta\int_1^3r^3\,dr
$$

**Step 3. Evaluate each.** The angle integral is $\pi$, and $\Big[\tfrac14r^4\Big]_1^3=\dfrac{81-1}{4}=20$:

$$
\pi\cdot\frac{81-1}{4}=\boxed{20\pi}
$$

**(c) Step 1. Identify the solid.** It is the tetrahedron $x,y,z\ge0$, $x+y+z\le1$.

**Step 2. Project onto the $yz$-plane,** since $x$ is now the inner variable: $0\le y\le1$, $0\le z\le1-y$.

**Step 3. Inner limits.** $x$ runs from 0 to $1-y-z$:

$$
\boxed{\int_0^1\!\!\int_0^{1-y}\!\!\int_0^{1-y-z}f\,dx\,dz\,dy}
$$

### Question 7: Stokes' theorem

$\displaystyle\oint_C\mathbf F\cdot d\mathbf r=\dfrac{3\pi}{2}$

<span class="solution-starts"></span>

**Idea.** Use the flux of the curl through the flat surface that $C$ bounds.

**Step 1. Curl.** For $\mathbf F=\langle-y^3,x^3,z^3\rangle$:

$$
\nabla\times\mathbf F=\langle R_y-Q_z,\;P_z-R_x,\;Q_x-P_y\rangle=\langle0,\;0,\;3x^2+3y^2\rangle
$$

**Step 2. Surface.** Take the part of $z=3-2x-2y$ inside the cylinder. Counterclockwise from above means an upward normal:

$$
\mathbf n\,dS=\langle-z_x,-z_y,1\rangle\,dA=\langle2,2,1\rangle\,dA
$$

**Step 3. Dot.** Only the $\mathbf k$ component survives: $(\nabla\times\mathbf F)\cdot\mathbf n\,dS=3r^2\,dA$.

**Step 4. Integrate** over the unit disk:

$$
\int_0^{2\pi}\!\!\int_0^13r^2\cdot r\,dr\,d\theta=2\pi\Big[\tfrac34r^4\Big]_0^1=2\pi\cdot\frac34=\boxed{\frac{3\pi}{2}}
$$

### Question 8: Verifying the divergence theorem

The triple integral and the total flux both equal $4\pi$.

<span class="solution-starts"></span>

**Triple integral, step 1.** $\operatorname{div}\mathbf F=1-1+2z=2z$.

**Step 2.** The cross-section is the unit disk, of area $\pi$, at every height:

$$
\iiint_D2z\,dV=\pi\int_0^22z\,dz=\pi\Big[z^2\Big]_0^2=4\pi
$$

**Flux, face by face,** with $\mathbf F=\langle x,-y,z^2\rangle$.

| Face | $\mathbf n$ | $\mathbf F\cdot\mathbf n$ | Flux |
|---|---|---|---|
| Top, $z=2$ | $\mathbf k$ | $z^2=4$ | $4\cdot\pi=4\pi$ |
| Bottom, $z=0$ | $-\mathbf k$ | $-z^2=0$ | $0$ |
| Side, $r=1$ | $\langle x,y,0\rangle$ | $x^2-y^2=\cos2\theta$ | $0$ |

For the side, $dS=d\theta\,dz$ and

$$
\int_0^2\!\int_0^{2\pi}\cos2\theta\,d\theta\,dz=0
$$

The total flux is $4\pi+0+0=4\pi$:

$$
\boxed{\text{Both sides equal }4\pi}
$$

### Question 9: Mass of a wire, and a triple integral

**(a)** $\dfrac73$

**(b)** $72\pi$

<span class="solution-starts"></span>

**(a) Step 1. Arc length element.** With $x=\tfrac12y^2$, $\dfrac{dx}{dy}=y$:

$$
ds=\sqrt{1+\left(\tfrac{dx}{dy}\right)^2}\,dy=\sqrt{1+y^2}\,dy
$$

**Step 2. Mass** is $\int_C\rho\,ds$:

$$
m=\int_0^{\sqrt3}y\sqrt{1+y^2}\,dy
$$

**Step 3. Substitute** $u=1+y^2$, $du=2y\,dy$, with $u$ from 1 to 4:

$$
\frac12\int_1^4u^{1/2}\,du=\frac13\Big[u^{3/2}\Big]_1^4=\frac{8-1}{3}=\boxed{\frac73}
$$

**(b) Step 1. Cylindrical coordinates.** $\sqrt{x^2+y^2}=r$ and $dV=r\,dz\,dr\,d\theta$, so the integrand becomes $z\,r^2$.

**Step 2. Limits.** $0\le\theta\le2\pi$, $0\le r\le3$, $1\le z\le3$. All are constants, so the integral separates:

$$
\int_0^{2\pi}d\theta\int_0^3r^2\,dr\int_1^3z\,dz
$$

**Step 3. Evaluate:** the three values are $2\pi$, $9$ and $4$:

$$
2\pi\cdot9\cdot4=\boxed{72\pi}
$$
