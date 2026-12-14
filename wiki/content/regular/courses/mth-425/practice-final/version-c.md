---
title: "Practice Final: Version C"
tags:
  - mth425
---

Worked solutions for the Version C practice final, one question at a time. Have the exam beside you and open **Show answer** for the question you want to check.

[[mth-425-practice-final-c-solutions.pdf|Short solutions as a PDF]]

### Question 1: A pulse that switches on and off

<span class="answer-starts"></span>

**(a)** $g$ turns on to 4 at $t=1$ and off again at $t=3$:

$$
g(t)=4U(t-1)-4U(t-3)
$$

$$
\boxed{\mathcal L\{g\}=\frac{4\left(e^{-s}-e^{-3s}\right)}{s}}
$$

**(b) Step 1. Transform.** $sY-1+2Y=\mathcal L\{g\}$.

**Step 2. Solve.**

$$
Y=\frac{1}{s+2}+\left(e^{-s}-e^{-3s}\right)\frac{4}{s(s+2)}
$$

**Step 3. Partial fractions.**

$$
\frac{4}{s(s+2)}=\frac2s-\frac{2}{s+2}\quad\longrightarrow\quad f(t)=2\left(1-e^{-2t}\right)
$$

**Step 4. Invert.** Each exponential in $s$ delays $f$:

$$
\boxed{y=e^{-2t}+2\left(1-e^{-2(t-1)}\right)U(t-1)-2\left(1-e^{-2(t-3)}\right)U(t-3)}
$$

### Question 2: A second-order system

<span class="answer-starts"></span>

**Step 1. Transform.** With $x(0)=2$ and the other initial values zero:

$$
s^2X-2s=Y,\qquad s^2Y=X
$$

**Step 2. Substitute** $Y=X/s^2$:

$$
X\left(s^2-\frac{1}{s^2}\right)=2s\quad\Rightarrow\quad X=\frac{2s^3}{s^4-1},\qquad Y=\frac{2s}{s^4-1}
$$

**Step 3. Partial fractions.** $s^4-1=(s^2-1)(s^2+1)$:

$$
X=\frac{s}{s^2-1}+\frac{s}{s^2+1},\qquad Y=\frac{s}{s^2-1}-\frac{s}{s^2+1}
$$

**Step 4.** The printed table has no $\cosh$, so split once more:

$$
\frac{s}{s^2-1}=\frac12\left(\frac{1}{s-1}+\frac{1}{s+1}\right)
$$

$$
\boxed{x=\tfrac12\left(e^t+e^{-t}\right)+\cos t,\qquad y=\tfrac12\left(e^t+e^{-t}\right)-\cos t}
$$

### Question 3: Gradient, tangent plane, and derivatives of vector functions

<span class="answer-starts"></span>

**(a) Step 1.** $\nabla T=\langle-2x,-6y\rangle=\langle-4,-6\rangle$ at $(2,1)$.

**Step 2.** The most rapid **decrease** is opposite the gradient, at rate $-\lVert\nabla T\rVert$:

$$
\boxed{\mathbf u=\frac{1}{\sqrt{13}}\langle2,3\rangle,\qquad\text{rate }-2\sqrt{13}}
$$

**Step 3.** At $\theta=\pi/3$, $\mathbf u=\langle\cos\theta,\sin\theta\rangle$:

$$
\boxed{D_\theta T=-4\cdot\tfrac12-6\cdot\tfrac{\sqrt3}{2}=-2-3\sqrt3}
$$

**(b)** Take $F=z^2-x^2-y^2$. Then $\nabla F=\langle-2x,-2y,2z\rangle=\langle-2,-4,6\rangle$, which is parallel to $\mathbf n=\langle1,2,-3\rangle$.

Tangent plane: $(x-1)+2(y-2)-3(z-3)=0$.

$$
\boxed{x+2y-3z=-4}
$$

Normal line, through the point in direction $\mathbf n$:

$$
\boxed{x-1=\frac{y-2}{2}=\frac{z-3}{-3}}
$$

**(c) Chain rule.** $\dfrac{d\mathbf r}{dt}=\mathbf r'(s)\,\dfrac{ds}{dt}$ with $\dfrac{ds}{dt}=2t$ and $\mathbf r'(s)=\langle-2\sin2s,\;2\cos2s,\;-3e^{-3s}\rangle$:

$$
\boxed{\frac{d\mathbf r}{dt}=\langle-4t\sin2t^2,\;4t\cos2t^2,\;-6te^{-3t^2}\rangle}
$$

**Dot product.** The quickest way is to dot first: $\mathbf u\cdot\mathbf v=t^3-t^2+t^4$, so

$$
\boxed{\frac{d}{dt}\left[\mathbf u\cdot\mathbf v\right]=4t^3+3t^2-2t}
$$

The product rule $\mathbf u'\cdot\mathbf v+\mathbf u\cdot\mathbf v'$ gives the same.

### Question 4: Curl, divergence, a potential function and a field sketch

<span class="answer-starts"></span>

**(a)** With $P=2xyz+1$, $Q=x^2z$, $R=x^2y+2z$:

$$
\operatorname{curl}\mathbf F=\langle x^2-x^2,\;2xy-2xy,\;2xz-2xz\rangle=\mathbf0
$$

$$
\boxed{\operatorname{curl}\mathbf F=\mathbf0\ \text{(irrotational)},\qquad\operatorname{div}\mathbf F=2yz+2}
$$

**(b) Step 1.** $\phi_x=2xyz+1$ gives $\phi=x^2yz+x+g(y,z)$.

**Step 2.** $\phi_y=x^2z+g_y=x^2z$, so $g=h(z)$.

**Step 3.** $\phi_z=x^2y+h'(z)=x^2y+2z$, so $h=z^2$ and $\phi=x^2yz+x+z^2$.

**Step 4.** The path runs from $(1,0,1)$ to $(2,2,2)$:

$$
\int_C\mathbf F\cdot d\mathbf r=\phi(2,2,2)-\phi(1,0,1)=22-2=\boxed{20}
$$

**(c) Sketch.** Evaluate $\mathbf G=\langle x,-y\rangle$ at each point. On the $x$-axis the vectors point away from the origin, on the $y$-axis toward it, and at the corners they follow both (arrows drawn at half length):

![[mth-425-pf-c-q4.svg]]

### Question 5: Work by Green's theorem, and a surface integral on a cylinder

<span class="answer-starts"></span>

**(a) Step 1.** $W=\oint\mathbf F\cdot d\mathbf r$ counterclockwise, with $Q_x-P_y=2x+2y$.

**Step 2. Region.** Between $y=x^2$ (lower) and $y=x$ (upper), for $0\le x\le1$.

**Step 3. Integrate.**

$$
W=\int_0^1\!\!\int_{x^2}^x(2x+2y)\,dy\,dx=\int_0^1\left(3x^2-2x^3-x^4\right)dx=1-\frac12-\frac15
$$

$$
\boxed{W=\frac{3}{10}}
$$

**(b) Step 1.** On the cylinder $z=\sqrt{9-y^2}$, $z_y=-y/z$, so

$$
dS=\sqrt{1+\frac{y^2}{z^2}}\,dA=\frac{3}{z}\,dA
$$

**Step 2.** Then $z\,dS=3\,dA$, with shadow $0\le x\le4$, $0\le y\le3$:

$$
\iint_Sz\,dS=3\cdot(4\cdot3)=\boxed{36}
$$

### Question 6: Volume under a plane, and a center of mass

<span class="answer-starts"></span>

**(a) Step 1.** The height is $z=4-2x-y$, over the triangle $x,y\ge0$, $2x+y\le4$.

**Step 2.**

$$
V=\int_0^2\!\!\int_0^{4-2x}(4-2x-y)\,dy\,dx=\int_0^2\frac{(4-2x)^2}{2}\,dx=\boxed{\frac{16}{3}}
$$

**(b) Step 1. Symmetry.** Region and density are unchanged by $x\to-x$, so $\bar x=0$.

**Step 2. Mass.**

$$
m=\int_{-2}^2\!\!\int_0^{4-x^2}y\,dy\,dx=\int_{-2}^2\frac{(4-x^2)^2}{2}\,dx=\frac{256}{15}
$$

**Step 3. Moment about the $x$-axis.**

$$
M_x=\int_{-2}^2\!\!\int_0^{4-x^2}y\cdot y\,dy\,dx=\int_{-2}^2\frac{(4-x^2)^3}{3}\,dx=\frac{4096}{105}
$$

**Step 4.** $\bar y=M_x/m=\tfrac{16}{7}$:

$$
\boxed{(\bar x,\bar y)=\left(0,\;\tfrac{16}{7}\right)}
$$

### Question 7: Stokes' theorem on a cone

<span class="answer-starts"></span>

**Idea.** The flux of a curl equals the line integral around the boundary, which is much easier here.

**Step 1. Boundary.** The circle $x^2+y^2=4$ in the plane $z=2$.

**Step 2. Orientation.** A **downward** normal means $C$ runs clockwise seen from above. Compute counterclockwise and change the sign.

**Step 3.** With $x=2\cos t$, $y=2\sin t$, $z=2$ (so $dz=0$):

$$
\oint_{\text{ccw}}-2y\,dx+2x\,dy=\int_0^{2\pi}\left(8\sin^2t+8\cos^2t\right)dt=16\pi
$$

**Step 4.**

$$
\boxed{\iint_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS=-16\pi}
$$

### Question 8: Divergence theorem on a cylinder cut by a slanted plane

<span class="answer-starts"></span>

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

**Step 4.** $\iint8\,dA=32\pi$. The $6x$ term is zero by symmetry, and $\iint x^2\,dA=\tfrac{\pi R^4}{4}=4\pi$:

$$
\boxed{\text{Flux}=32\pi-8\pi=24\pi}
$$

### Question 9: Work along a helix, and a ball cut by a cylinder

<span class="answer-starts"></span>

**(a) Step 1.** $\mathbf r'=\langle-\sin t,\cos t,1\rangle$ and $\mathbf F(\mathbf r(t))=\langle-\sin t,\cos t,t\rangle$.

**Step 2.** $\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t+t=1+t$.

$$
W=\int_0^{2\pi}(1+t)\,dt=\boxed{2\pi+2\pi^2}
$$

**(b) Step 1. Base.** $r=2\cos\theta$ is the circle of radius 1 centred at $(1,0)$, traced for $-\tfrac\pi2\le\theta\le\tfrac\pi2$.

**Step 2. Height.** From $-\sqrt{4-r^2}$ to $\sqrt{4-r^2}$:

$$
V=2\int_{-\pi/2}^{\pi/2}\!\int_0^{2\cos\theta}\sqrt{4-r^2}\,r\,dr\,d\theta
$$

**Step 3. Inner integral.** It equals $\tfrac13\left(8-(4-4\cos^2\theta)^{3/2}\right)=\tfrac83\left(1-\lvert\sin\theta\rvert^3\right)$. Keep the absolute value: $(\sin^2\theta)^{3/2}$ is never negative.

**Step 4.** $\int_{-\pi/2}^{\pi/2}\lvert\sin\theta\rvert^3\,d\theta=2\cdot\tfrac23=\tfrac43$:

$$
\boxed{V=\frac{16}{3}\left(\pi-\frac43\right)=\frac{16\pi}{3}-\frac{64}{9}}
$$
