---
title: "Practice Final: Version E"
tags:
  - mth425
---

Worked solutions for the Version E practice final, one question at a time. Have the exam beside you and open **Show answer** for the question you want to check.

[[mth-425-practice-final-e-solutions.pdf|Short solutions as a PDF]]

### Question 1: Direct transforms, and a repeated root

<span class="answer-starts"></span>

**(a) Step 1. Rewrite** what the table cannot take directly:

$$
\cos^23t=\tfrac12+\tfrac12\cos6t,\qquad\sinh2t=\tfrac12\left(e^{2t}-e^{-2t}\right)
$$

**Step 2. Transform term by term.** $t^2e^{-2t}$ is $t^2$ with $s$ shifted to $s+2$:

$$
\boxed{\frac{1}{2s}+\frac{s}{2(s^2+36)}+\frac{2}{(s+2)^3}+\frac{2}{s^2-4}}
$$

**Step 3.** For $t^2U(t-1)$ use $e^{-as}\mathcal L\{g(t+a)\}$ with $g(t+1)=(t+1)^2=t^2+2t+1$:

$$
\boxed{\mathcal L\{t^2U(t-1)\}=e^{-s}\left(\frac{2}{s^3}+\frac{2}{s^2}+\frac1s\right)}
$$

**(b) Step 1. Transform.** $\mathcal L\{y''\}=s^2Y-s-1$ and $\mathcal L\{2y'\}=2sY-2$, so

$$
(s+1)^2Y-s-3=\frac{6}{(s+1)^2}
$$

**Step 2. Solve**, writing $s+3=(s+1)+2$:

$$
Y=\frac{1}{s+1}+\frac{2}{(s+1)^2}+\frac{6}{(s+1)^4}
$$

**Step 3. Invert.** $\dfrac{6}{(s+1)^4}$ is $t^3$ shifted:

$$
\boxed{y=e^{-t}\left(1+2t+t^3\right)}
$$

### Question 2: A system with a repeated root

<span class="answer-starts"></span>

**Step 1. Transform.**

$$
sX-1=3X-Y,\qquad sY=X+Y
$$

**Step 2.** $Y=\dfrac{X}{s-1}$, so $(s-3)X+\dfrac{X}{s-1}=1$.

**Step 3.** Multiplying by $s-1$ gives $(s^2-4s+4)X=s-1$:

$$
X=\frac{s-1}{(s-2)^2}=\frac{1}{s-2}+\frac{1}{(s-2)^2},\qquad Y=\frac{1}{(s-2)^2}
$$

$$
\boxed{x=(1+t)e^{2t},\qquad y=te^{2t}}
$$

### Question 3: Directional derivative, level curve and normal line

<span class="answer-starts"></span>

**(a) Step 1. Gradient.**

$$
\nabla f=\langle2xy\sin z,\;x^2\sin z+2y\cos z,\;x^2y\cos z-y^2\sin z\rangle=\left\langle2,\;\tfrac12+2\sqrt3,\;\sqrt3-2\right\rangle
$$

**Step 2. Unit direction:** $\mathbf u=\tfrac13\langle1,-2,2\rangle$.

**Step 3. Dot.**

$$
\boxed{D_{\mathbf u}f=\frac{2-(1+4\sqrt3)+(2\sqrt3-4)}{3}=-\frac{3+2\sqrt3}{3}}
$$

**(b) Step 1.** $f(2,5)=1$, so the level curve is $y-x^2=1$, the parabola $y=x^2+1$.

**Step 2.** $\nabla f=\langle-2x,1\rangle=\langle-4,1\rangle$, perpendicular to the curve.

**Step 3.** Tangent line: $-4(x-2)+(y-5)=0$.

$$
\boxed{y=4x-3}
$$

![[mth-425-pf-e-q3.svg]]

**(c)** With $F=xyz$, $\nabla F=\langle yz,xz,xy\rangle=\langle6,3,2\rangle$:

$$
\boxed{\frac{x-1}{6}=\frac{y-2}{3}=\frac{z-3}{2}}
$$

### Question 4: Curl, divergence and a piecewise path

<span class="answer-starts"></span>

**(a)** For $P=x^2y$, $Q=yz^2$, $R=zx^2$:

$$
\boxed{\operatorname{curl}\mathbf F=\langle-2yz,\;-2xz,\;-x^2\rangle}
$$

It is not zero, so $\mathbf F$ is **not** conservative. Its divergence is $\dfrac{\partial}{\partial x}(-2yz)+\dfrac{\partial}{\partial y}(-2xz)+\dfrac{\partial}{\partial z}(-x^2)=0+0+0=0$, as it must be.

**(b)** $\operatorname{div}\mathbf F=2xy+z^2+x^2$. At $(1,-2,1)$:

$$
\boxed{\operatorname{div}\mathbf F=-4+1+1=-2}
$$

Negative divergence means net flow inward, so the point is a **sink**.

**(c)** Split the path.

1. From $(0,0)$ to $(2,0)$: $y=0$ and $dy=0$, so this piece is zero.
2. From $(2,0)$ to $(2,3)$: $x=2$ and $dx=0$, so the integrand is $4\,dy$.

$$
\int_0^34\,dy=\boxed{12}
$$

### Question 5: Green's theorem on a half annulus, and a parabolic cylinder

<span class="answer-starts"></span>

**(a) Step 1.** $Q_x-P_y=x^2-(-y^2)=x^2+y^2$. The $\tan^{-1}x$ and $\ln(1+y^2)$ terms drop out.

**Step 2.** The region is $1\le r\le2$, $0\le\theta\le\pi$:

$$
\int_0^\pi\!\!\int_1^2r^2\cdot r\,dr\,d\theta=\pi\cdot\frac{16-1}{4}=\boxed{\frac{15\pi}{4}}
$$

**(b) Step 1.** The surface is a graph over the $xz$-plane, $y=x^2$, so $dS=\sqrt{1+4x^2}\,dx\,dz$.

**Step 2.**

$$
\int_0^3\!\!\int_0^{\sqrt2}x\sqrt{1+4x^2}\,dx\,dz=3\Big[\tfrac1{12}(1+4x^2)^{3/2}\Big]_0^{\sqrt2}=3\cdot\frac{27-1}{12}=\boxed{\frac{13}{2}}
$$

### Question 6: Choosing the order, and a wedge

<span class="answer-starts"></span>

**(a) Idea.** $e^{-y^2}$ cannot be integrated in $y$ first, so integrate in $x$ first.

The region is $0\le x\le y$, $0\le y\le2$:

$$
\int_0^2\!\!\int_0^ye^{-y^2}\,dx\,dy=\int_0^2ye^{-y^2}\,dy=\boxed{\frac{1-e^{-4}}{2}}
$$

**(b) Step 1. Shadow.** In the first octant, between the planes $x=0$ and $y=x$: that is $\tfrac\pi4\le\theta\le\tfrac\pi2$, with $0\le r\le3$.

**Step 2. Height:** $\sqrt{9-r^2}$.

**Step 3.**

$$
V=\int_{\pi/4}^{\pi/2}\!\int_0^3\sqrt{9-r^2}\,r\,dr\,d\theta=\frac\pi4\Big[-\tfrac13(9-r^2)^{3/2}\Big]_0^3=\frac\pi4\cdot9
$$

$$
\boxed{V=\frac{9\pi}{4}}
$$

### Question 7: Stokes' theorem on a triangle

<span class="answer-starts"></span>

**Step 1. Curl.** For $\mathbf F=\langle2y,3z,x\rangle$: $\nabla\times\mathbf F=\langle-3,-1,-2\rangle$.

**Step 2. Surface.** $z=2-2x-y$ with upward normal $\mathbf n\,dS=\langle2,1,1\rangle\,dA$.

**Step 3.** $(\nabla\times\mathbf F)\cdot\mathbf n\,dS=(-6-1-2)\,dA=-9\,dA$.

**Step 4.** The shadow is the triangle $x,y\ge0$, $2x+y\le2$, with area $\tfrac12\cdot1\cdot2=1$:

$$
\boxed{\oint_C\mathbf F\cdot d\mathbf r=-9}
$$

### Question 8: The divergence theorem, twice

<span class="answer-starts"></span>

**(a) Step 1.** $\operatorname{div}\mathbf F=3x^2+3y^2+3z^2=3\rho^2$.

**Step 2. Apply the divergence theorem** to get a triple integral over the ball $D$, in spherical coordinates:

$$
\iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_D3\rho^2\,dV=\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^33\rho^4\sin\phi\,d\rho\,d\phi\,d\theta
$$

The two angle integrals give $4\pi$:

$$
=4\pi\int_0^33\rho^4\,d\rho=12\pi\cdot\frac{3^5}{5}=\boxed{\frac{2916\pi}{5}}
$$

**(b) Step 1.** $\operatorname{div}\mathbf F=z+2y+1$.

**Step 2. Apply the divergence theorem,** with $0\le x\le3$, $-2\le y\le2$, $0\le z\le4-y^2$:

$$
\iiint_D(z+2y+1)\,dV=\int_0^3\!\!\int_{-2}^2\!\int_0^{4-y^2}(z+2y+1)\,dz\,dy\,dx
$$

**Step 3. Integrate in $z$, then use $\int_0^3dx=3$:**

$$
3\int_{-2}^2\left(\frac{(4-y^2)^2}{2}+(2y+1)(4-y^2)\right)dy
$$

**Step 4.** The odd term $2y(4-y^2)$ is zero. The rest is $\tfrac{256}{15}+\tfrac{32}{3}=\tfrac{416}{15}$:

$$
\boxed{\text{Flux}=3\cdot\frac{416}{15}=\frac{416}{5}}
$$

### Question 9: A reversed path, and a volume in two coordinate systems

<span class="answer-starts"></span>

**(a) Step 1.** Compute from $(0,0)$ to $(2,4)$ with $y=x^2$, $dy=2x\,dx$:

$$
\int_0^2\left(x\cdot x^2+x^2\cdot2x\right)dx=\int_0^23x^3\,dx=12
$$

**Step 2.** The curve $C$ runs the other way, so change the sign:

$$
\boxed{\int_Cxy\,dx+x^2\,dy=-12}
$$

**(b) Cylindrical.** Under the cone means $0\le z\le r$, inside the cylinder means $r\le3$:

$$
V=\int_0^{2\pi}\!\!\int_0^3\!\!\int_0^rr\,dz\,dr\,d\theta
$$

**Spherical.** Under the cone and above $z=0$ means $\tfrac\pi4\le\phi\le\tfrac\pi2$. The wall $r=3$ is $\rho\sin\phi=3$:

$$
V=\int_0^{2\pi}\!\!\int_{\pi/4}^{\pi/2}\!\!\int_0^{3\csc\phi}\rho^2\sin\phi\,d\rho\,d\phi\,d\theta
$$

**Evaluate** the cylindrical one:

$$
\boxed{V=2\pi\int_0^3r^2\,dr=18\pi}
$$
