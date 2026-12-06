---
title: "Ch 16: Applications of the Laplace Transform"
tags:
  - ele302
---

## Overview

> [!info] Readings Alexander & Sadiku, **Ch 16**

Ch 15 ended by showing that transforming a circuit's KVL equation gives exactly KVL around the s-domain circuit. Ch 16 takes the shortcut: **skip the differential equation, draw the s-domain circuit, and analyse it like a resistor circuit.** Every element obeys $V = Z\,I$, stored energy shows up as sources, and the only calculus left is reading the answer back off a transform table.

> [!tip] Background pages
> - [[ch15-laplace-transform|Ch 15: Introduction to the Laplace Transform]]: the element models with initial-condition sources, partial fractions, and the initial and final value theorems
> - [[ch08-second-order-circuits|Ch 8: Second-Order Circuits]]: finding $v_C(0^-)$ and $i_L(0^-)$ from the DC circuit before the switch

## Notes

### The s-domain workflow

> [!info] What you're learning
> - **About:** solving a switched circuit straight from its s-domain drawing, with no differential equation written down.
> - **Goal:** get the initial conditions from the $t < 0$ circuit, draw the $t > 0$ s-circuit with the initial-condition sources, solve it with KCL/KVL, invert, and check both ends.
> - **Connects to:** DC steady state (C open, L short), the initial-condition sources and partial fractions from [[ch15-laplace-transform|Ch 15]].

**The recipe:**

1. **$t < 0$, DC circuit:** C is open, L is a short. Read off $v_C(0^-)$ and $i_L(0^-)$.
2. **$t > 0$, redraw in $s$:** $R \to R$, $L \to sL$, $C \to \dfrac{1}{sC}$. Each element that starts with stored energy gets its initial-condition source (series or parallel form, see [[ch15-laplace-transform|Ch 15]]). Sources become their transforms.
3. **Solve with ordinary circuit analysis:** KVL, KCL, nodal, mesh. Every element is Ohm's law, $V = Z\,I$, including $sL$ and $\frac{1}{sC}$.
4. **Invert** with partial fractions.
5. **Check both ends against the circuit:** $t = 0^+$ (what can't jump) and $t = \infty$ (the DC circuit again).

**Writing KVL in $s$** is the same walk around the loop as for resistors. Go once around in the direction of $I$, put **rises** (entering a source at $-$, leaving at $+$) on one side and **drops** ($Z \times I$ for each element) on the other.

> [!tip] What "opposing" means for the inductor's series source
> The source $L\,i(0^-)$ is drawn opposite to the $sL\,I$ drop, **not** opposite to the current. Walking around the loop in the direction of $I$, you climb through it from $-$ to $+$, so it pushes current the same way $i(0^-)$ already flows. The inductor is trying to keep its current going. In KVL it shows up as $sI - L\,i(0^-)$ on the drop side, or as $+L\,i(0^-)$ on the rise side.
>
> It has no $/s$, so its units are V·s, not V: it's an impulse $L\,i(0^-)\,\delta(t)$ that loads the starting current into the empty inductor at $t = 0$.

> [!note] Why the answer carries $u(t)$
> The transform integrates from $0^-$ to $\infty$, so it never sees $t < 0$, and the inverse is only valid for $t > 0$. The $u(t)$ is a label saying "this formula applies from the switch onward". Without it, the formula makes claims about the past: $3 - 2e^{-2t}$ at $t = -1$ s gives about $-11.8$ A, which never happened.
>
> $u(t)$ makes the expression 0 before the switch. That isn't the real past either. The past isn't an output of the method at all: it's an **input**, used once as $i(0^-)$ in the initial-condition source. If a question asks for all time, attach it yourself:
>
> $$i(t) = \begin{cases} 1\text{ A} & t < 0 \\ 3 - 2e^{-2t}\text{ A} & t > 0 \end{cases} \qquad\text{or}\qquad i(t) = u(-t) + \left(3 - 2e^{-2t}\right)u(t)$$
>
> where $u(-t)$ is 1 before $t = 0$ and 0 after. The two pieces meet at 1 A, as an inductor current must. "Find $i(t)$" normally means for $t > 0$, so the $u(t)$ answer (or "for $t > 0$") is complete.

#### Example: parallel LC driven only by stored energy

A 12 V source in series with $R = 1\ \Omega$ feeds node $V$, which has $C = \frac{1}{3}$ F and $L = \frac{3}{2}$ H to ground in parallel. The source has been on for a long time, and at $t = 0$ it is replaced by a short. Find $v(t)$.

![[ele-302-laplace-app-workflow-ex.svg]]

1. **$t < 0$:** C open, L short, so $v_C(0^-) = 0$ and $i_L(0^-) = 12/1 = 12$ A, flowing down through L.
2. **s-circuit:** $R = 1$; C becomes $\frac{3}{s}$ with no source (it starts empty); L becomes $\frac{3s}{2}$ in parallel with a $\frac{12}{s}$ current source pointing down, the same way as $i_L$.
3. **KCL** (currents leaving $V$):
$$\frac{V}{1} + \frac{sV}{3} + \frac{2V}{3s} + \frac{12}{s} = 0 \;\xrightarrow{\times 3s}\; V(s^2 + 3s + 2) = -36$$
4. **Invert:** $V = \dfrac{-36}{(s+1)(s+2)} = \dfrac{-36}{s+1} + \dfrac{36}{s+2}$, so $v(t) = \left(-36e^{-t} + 36e^{-2t}\right)u(t)$ V.
5. **Checks:** $v(0^+) = 0$ ✔ (the capacitor's voltage can't jump), and $v(\infty) = 0$ ✔ (no source is left). The dip bottoms out at $-9$ V at $t = \ln 2$.

The $\frac{12}{s}$ source is the only thing driving the circuit: the whole response is the inductor's stored energy draining out.

#### Example: series RL with a starting current

$v_s = 6u(t)$ V, $R = 2\ \Omega$, $L = 1$ H, $i(0^-) = 1$ A in the direction the source pushes.

1. **s-circuit:** $\frac{6}{s}$ source, $R = 2$, $sL = s$, and the series source $L\,i(0^-) = 1$ in the opposing position (it pushes current the same way as the source).
2. **KVL** (rises = drops): $\dfrac{6}{s} + 1 = 2I + sI$
3. **Solve:** factor $I$, write $1 = \frac{s}{s}$, and divide: $I = \dfrac{s + 6}{s(s+2)}$
4. **Partial fractions** by cover-up: cover $s$ and set $s = 0$ for $A = \frac{6}{2} = 3$; cover $(s+2)$ and set $s = -2$ for $B = \frac{4}{-2} = -2$. So $I = \dfrac{3}{s} - \dfrac{2}{s+2}$.
5. **Invert:** $i(t) = \left(3 - 2e^{-2t}\right)u(t)$ A. The 3 is the forced part (the step's pole at 0), and $-2e^{-2t}$ is the natural part (the circuit's pole at $-R/L = -2$, $\tau = 0.5$ s).
6. **Checks:** $i(0^+) = 1$ A ✔ (an inductor's current can't jump), and $i(\infty) = 6/2 = 3$ A ✔ (L is a short at DC). The final value theorem agrees: $sI = \frac{s+6}{s+2} \to 3$.

### Every circuit tool works in s

> [!info] What you're learning
> - **About:** once every element is an impedance and every source a transform, the s-circuit is a resistor circuit whose "resistances" depend on $s$. Nodal, mesh, voltage and current division, superposition, source transformation and Thevenin/Norton all work unchanged.
> - **Goal:** find a Thevenin equivalent in $s$, use it to get a load current, and check it with nodal analysis.
> - **Connects to:** Thevenin from first-year circuits, and phasor Thevenin in [[ch14-frequency-response|Ch 14]], which was the special case $s = j\omega$.

**Why it works.** In time, L and C need a derivative, so they don't act like resistors. The transform turns "take the derivative" into "multiply by $s$", so every element's law becomes a plain multiplication, $V(s) = Z(s)\,I(s)$, the same shape as $V = IR$:

| Element | Law in time | Law in $s$ (starting empty) | $Z(s)$ |
| --- | --- | --- | --- |
| Resistor | $v = Ri$ | $V = R\,I$ | $R$ |
| Inductor | $v = L\,\dfrac{di}{dt}$ | $V = sL\,I$ | $sL$ |
| Capacitor | $i = C\,\dfrac{dv}{dt}$ | $V = \dfrac{I}{sC}$ | $\dfrac{1}{sC}$ |

$Z(s)$ is still in ohms ($s$ is in 1/s, so $sL$ is $\text{s}^{-1}\cdot\text{H} = \Omega$). Two pieces of fine print:

1. **It holds for the transforms, not the time signals.** $V(s) = sL\,I(s)$ is true; $v(t) = sL\,i(t)$ means nothing. Do the algebra in $s$, then invert.
2. **It assumes the element starts empty.** With stored energy, keep the initial-condition source next to it. That's still impedance + source, which the tools handle.

**Thevenin in $s$, same steps as for resistors:**

| Finding | Source | Load | What to do |
| --- | --- | --- | --- |
| $Z_{th}$ | killed (V source → short, I source → open) | removed | combine impedances looking into the terminals |
| $V_{th}$ | on | removed | open-circuit voltage at the terminals |

The same two elements can be in parallel for one and in series for the other. **Redraw after killing the source** and check which nodes each element touches: the dead source's wire can tie an element's far end to ground.

**$Z_{th}$ depends on $s$**, so one function holds both ends of the response. Read it at the limits:

> [!tip] "s big, t small"
> **Large $s$ ↔ just after the switch; $s \to 0$ ↔ long after (DC).** Three ways to see it:
> - **The weight $e^{-st}$:** for big $s$ it dies almost at once, so $F(s)$ only "sees" $f(t)$ near $t = 0$. For tiny $s$ it lasts a long time, so $F(s)$ mostly sees the long-run value.
> - **The theorems already say so:** $f(0^+) = \lim_{s\to\infty} sF(s)$ and $f(\infty) = \lim_{s\to 0} sF(s)$.
> - **Frequency (Ch 14):** $s = 0$ is DC. A switch is a sudden jump, which is fast change, which is large $s$. At large $s$, $sL \to \infty$ (L open) and $\frac{1}{sC} \to 0$ (C short): the same "at the instant of switching" rules as Ch 7 and Ch 8.

> [!note] A short in parallel takes all the current
> Parallel branches share one voltage. A short has $V = I \cdot 0 = 0$ across it, so the load beside it also has 0 V and carries $0/R = 0$. The current divider says the same: $i_{R} = i \cdot \dfrac{R_x}{R_x + R} \to 0$ as $R_x \to 0$. It's a limit, not a switch: the smaller the other branch, the less the load gets. An inductor that goes from open (at $0^+$) to short (at $\infty$) fades the load's current out gradually.

#### Example: Thevenin with a capacitor

$v_s = 2u(t)$ V, $R_1 = 1\ \Omega$ from the source to node $a$, $C = 1$ F from $a$ to ground, load $R_2 = 1\ \Omega$ from $a$ to ground. No initial energy. Find the load current.

![[ele-302-laplace-app-thevenin-ex.svg]]

1. **$Z_{th}$:** kill the source (a short). $R_1$ and C now both run from $a$ to ground, so they're in parallel: $Z_{th} = 1 \parallel \frac{1}{s} = \dfrac{1}{s+1}$
2. **$V_{th}$:** with the load off, the source, $R_1$ and C form one loop (series), so it's a voltage divider: $V_{th} = \dfrac{2}{s}\cdot\dfrac{1/s}{1 + 1/s} = \dfrac{2}{s(s+1)}$
3. **Load current:** $I = \dfrac{V_{th}}{Z_{th} + 1} = \dfrac{2}{s(s+1)}\cdot\dfrac{s+1}{s+2} = \dfrac{2}{s(s+2)} = \dfrac{1}{s} - \dfrac{1}{s+2}$, so $i(t) = \left(1 - e^{-2t}\right)u(t)$ A.
4. **Cross-check with nodal at $a$:** $(V_a - \frac{2}{s}) + sV_a + V_a = 0 \Rightarrow V_a = \dfrac{2}{s(s+2)}$, and $I = V_a/1$. Same answer.
5. **Ends:** $Z_{th} \to 0$ as $s \to \infty$ (the empty C shorts $a$), so $i(0^+) = 0$ ✔. $Z_{th} \to 1$ as $s \to 0$ (C open), so $i(\infty) = \frac{2}{1+1} = 1$ A ✔. Also $s\,V_{th} \to 2$: long after, no current flows, R1 drops nothing, and $a$ sits at the full 2 V.

#### Example: Thevenin with an inductor

$v_s = 6u(t)$ V, $R_1 = 2\ \Omega$ from the source to $a$, $L = 2$ H from $a$ to ground, load $R_2 = 2\ \Omega$ from $a$ to ground, $i_L(0^-) = 0$.

1. **$V_{th}$:** divider between $R_1$ and $sL$: $\dfrac{6}{s}\cdot\dfrac{2s}{2 + 2s} = \dfrac{6}{s+1}$. The inductor's $s$ cancels the step's $1/s$.
2. **$Z_{th}$:** $2 \parallel 2s = \dfrac{2s}{s+1}$
3. **Load current:** $Z_{th} + 2 = \dfrac{4s + 2}{s+1}$, so $I = \dfrac{6}{4s+2} = \dfrac{3}{2s+1}$. **Factor the 2 out before using the table:** $\dfrac{3}{2s+1} = \dfrac{1.5}{s + 0.5}$, so $i(t) = 1.5e^{-t/2}\,u(t)$ A ($\tau = 2$ s).
4. **Ends:**
   - $t = 0^+$: the empty L is open, so $R_1$ and $R_2$ are in series: $i = \frac{6}{2+2} = 1.5$ A ✔. (Thevenin view: $v_{th}(0^+) = 6$ V, $Z_{th} \to 2\ \Omega$.)
   - $t \to \infty$: L is a short across $R_2$, so $i_{R_2} = 0$ ✔.

The mirror image of the capacitor example: here $Z_{th}$ goes from $2\ \Omega$ (L open) to 0 (L short), and $v_{th} = 6e^{-t}$ starts at 6 V and dies. There's no pole at 0, so no DC part, which matches $i(\infty) = 0$.

### The transfer function H(s)

> [!info] What you're learning
> - **About:** $H(s)$ = output ÷ input with no stored energy. One function holds everything the circuit does to **any** input.
> - **Goal:** find $H(s)$ for a chosen output, read its poles and zeros, and use it three ways: frequency response, impulse response, and the response to any input.
> - **Connects to:** $H(j\omega)$ and Bode plots in [[ch14-frequency-response|Ch 14]] (the same function at $s = j\omega$), and $h(t) = \mathcal{L}^{-1}\{H\}$ and poles = natural response in [[ch15-laplace-transform|Ch 15]].

$$
H(s) = \frac{Y(s)}{X(s)} \quad \text{with all initial conditions zero}
$$

**Why zero initial conditions:** stored energy adds terms that aren't proportional to the input, so the ratio would no longer be a property of the circuit alone.

| Output / input | Name |
| --- | --- |
| $V_o / V_i$ | voltage gain |
| $I_o / I_i$ | current gain |
| $V_o / I_i$ | transfer impedance |
| $I_o / V_i$ | transfer admittance |

**Poles belong to the circuit; zeros depend on where you take the output.** Every output of one circuit shares the same denominator, so the same natural modes ($e^{-t}$, $e^{-2t}$, ...) show up in all of them. The zeros decide how much of each mode appears, and the filter shape.

![[ele-302-laplace-app-pole-zero.svg]]

**Three uses of one $H(s)$:**

| Use | How | What it answers |
| --- | --- | --- |
| Frequency response (Ch 14) | put $s = j\omega$ | How a steady sine at **one** chosen $\omega$ comes out: a gain, not a waveform |
| Impulse response (Ch 15) | $h(t) = \mathcal{L}^{-1}\{H(s)\}$ | The output after an instant kick |
| Any input | $Y(s) = H(s)\,X(s)$, then invert | The full waveform; no $\omega$ is chosen |

> [!tip] Step response: starts at $H(\infty)$, ends at $H(0)$
> For a 1 V step, $Y = H/s$. The initial and final value theorems give $y(0^+) = H(\infty)$ and $y(\infty) = H(0)$. So the two ends of any step response can be read straight off $H$, and they match the circuit: large $s$ is the switching instant (L open, C short), $s = 0$ is DC (L short, C open).

> [!note] Which "domain" is $Z_L = j\omega L$ in?
> Neither time nor general $s$: it's the **phasor** domain, which is the $s$-domain restricted to $s = j\omega$, the vertical axis of the s-plane.
>
> | Domain | Where on the s-plane | Inductor | Capacitor | Use it for |
> | --- | --- | --- | --- | --- |
> | Time | not on the plane | $v = L\,\frac{di}{dt}$ | $i = C\,\frac{dv}{dt}$ | the real waveforms; no impedance, only calculus |
> | Phasor (Ch 14) | the $j\omega$ axis only | $j\omega L$ | $\frac{1}{j\omega C}$ | a sine that's been running forever |
> | $s$ (Ch 15–16) | the whole plane | $sL$ | $\frac{1}{sC}$ | switching, transients, any input |
>
> Set $s = j\omega$ in any s-domain result and you get the phasor version. Phasors can't handle switching: anything that starts, decays or grows needs $\sigma \neq 0$.

**What $\sigma$ means.** $s = \sigma + j\omega$, and every s-domain signal is $e^{st} = e^{\sigma t}\,e^{j\omega t}$:

- $e^{j\omega t}$ only spins (its size is always 1). It's the **oscillation**, set by $\omega$.
- $e^{\sigma t}$ is the **envelope**, set by $\sigma$ (unit 1/s): it decays for $\sigma < 0$, stays the same size for $\sigma = 0$ (a pure sine), and grows for $\sigma > 0$. The time constant is $\tau = 1/|\sigma|$.

A pole's real part is its decay rate and its imaginary part is its ringing frequency. Ch 8's underdamped poles $-\alpha \pm j\omega_d$ are $\sigma = -\alpha$ and $\omega = \omega_d$.

> [!note] Inverting doesn't pick a frequency
> $s$ is a variable, not a number to plug in. $Y(s)$ describes the signal over all $s$ at once, and the inverse transform assembles one time waveform from all of them. That's why a step needs the $s$-domain: its sudden jump carries high frequencies and its steady level is $\omega = 0$.
>
> For the RL high-pass below, $v_o = e^{-2t}$ is **not** "the answer at $\omega = 0$" (that's $H(0) = 0$, a gain). It's the whole waveform. The pole $-2 = -2 + j0$ only says its **shape** has no wiggle. The high frequencies in the jump pass, so $v_o$ jumps to 1 V; the DC level is blocked, so $v_o$ ends at 0.
>
> Frequencies in an answer come from two places: the **source's** poles (a DC step gives $s = 0$, a 3 rad/s sine gives $\pm j3$) produce the forced response, and the **circuit's** poles (the denominator of $H$) produce the natural response.

#### Example: one RLC, three outputs

Series RLC from Ch 15, $R = 3\ \Omega$, $L = 1$ H, $C = \frac{1}{2}$ F, input $v_i$. Each $H$ is a voltage divider over $3 + s + \frac{2}{s}$:

| Output | $H(s)$ | Zeros | $H(0)$, $H(\infty)$ | Shape | Step response |
| --- | --- | --- | --- | --- | --- |
| across C | $\dfrac{2}{(s+1)(s+2)}$ | none | 1, 0 | low-pass | $1 - 2e^{-t} + e^{-2t}$ |
| across R | $\dfrac{3s}{(s+1)(s+2)}$ | $s = 0$ | 0, 0 | band-pass (peak 1 at $\omega_0 = \sqrt{2}$) | $3e^{-t} - 3e^{-2t}$ |
| across L | $\dfrac{s^2}{(s+1)(s+2)}$ | double at $s = 0$ | 0, 1 | high-pass | $-e^{-t} + 2e^{-2t}$ |

The poles are $-1$ and $-2$ every time. The three step responses add to exactly 1: that's KVL, $v_R + v_L + v_C = v_i$. The impulse response across C is $h = \mathcal{L}^{-1}\{H\} = 2e^{-t} - 2e^{-2t}$.

#### Example: RL high-pass

$v_i$ drives $R = 4\ \Omega$ in series with $L = 2$ H; the output $v_o$ is across L.

1. **$H(s)$:** divider, $\dfrac{2s}{4 + 2s} = \dfrac{s}{s+2}$
2. **Poles and zeros:** pole at $-2$ (left half, $\tau = 0.5$ s); zero at $0$, which is **on** the $j\omega$ axis, not in the left half. Only poles have to be in the left half for stability, so a zero on the axis is fine.
3. **Shape:** $H(0) = 0$ (L shorts at DC) and $H(\infty) = 1$ (L open, all of $v_i$ across it), so it's high-pass. A zero at $s = 0$ always forces $H(0) = 0$.
4. **Step response:** $V_o = \dfrac{s}{s+2}\cdot\dfrac{1}{s} = \dfrac{1}{s+2}$, so $v_o = e^{-2t}u(t)$ V. The zero at 0 cancels the step's pole at 0, so there's no DC piece.
5. **Ends:** $v_o(0^+) = 1 = H(\infty)$ ✔ and $v_o(\infty) = 0 = H(0)$ ✔.

### Complete response = zero-input + zero-state

> [!info] What you're learning
> - **About:** $H(s)$ needs zero initial conditions, but real circuits often start charged. Split the response by **cause**: the stored energy draining out (zero-input) plus the source acting on an empty circuit (zero-state, which is $H \cdot X$).
> - **Goal:** write $Y = H\,X + (\text{IC term})$, find each piece, and relate this split to Ch 15's forced + natural split.
> - **Connects to:** the initial-condition sources above, $H(s)$ above, and "forced vs natural, sorted by where each pole came from" in [[ch15-laplace-transform|Ch 15]].

**Why it works:** in the s-circuit an initial condition is just another source (a $v(0^-)/s$ battery or $L\,i(0^-)$ kick). So superposition applies: turn on one set of sources at a time and add.

$$
Y(s) = \underbrace{H(s)\,X(s)}_{\text{zero-state}} + \underbrace{(\text{IC term})}_{\text{zero-input}}
$$

![[ele-302-laplace-app-zi-zs.svg]]

| Piece | Sources on | Starts | What it is |
| --- | --- | --- | --- |
| Zero-state | input only (ICs zeroed) | empty | $H \cdot X$: the source's effect |
| Zero-input | ICs only (input killed) | charged | the stored energy draining out |

**Two ways to cut the same total:**

| Split | By | Pieces |
| --- | --- | --- |
| Zero-input + zero-state (this chapter) | **cause**: stored energy vs source | the one that uses $H(s)$; reuse one $H$ for any starting charge |
| Natural + forced (Ch 15) | **pole**: circuit's vs source's | forced = what's left long-term, natural = what dies out |

The catch: **the zero-state piece contains a natural term too.** The circuit's own poles show up whenever it responds to anything, so the natural response collects the circuit-pole terms from both pieces.

> [!tip] Zero-input is not $H \cdot \frac{v(0^-)}{s}$
> Same circuit and same poles, but the driving source sits in a different place: the battery is inside the capacitor branch, not at the input. So the numerator changes. For the series RC with the output across C:
>
> - **Current:** one series loop, so where the source sits doesn't matter. The battery pushes the loop the opposite way to the input source: the same current, flipped. It discharges instead of charging.
> - **Voltage across C:** add the battery itself back in. $v_{ZI}$ = battery − the charging curve a $v(0^-)$ step would give. In $s$: $V_{ZI} = \dfrac{v(0^-)}{s}\,(1 - H)$, so with $H = \frac{1}{s+1}$ and $v(0^-) = 2$ it's $\dfrac{2}{s+1}$, not $H\cdot\frac{2}{s} = \frac{2}{s(s+1)}$ (which would charge **up** to 2 V).
>
> Shortcut for first-order circuits: $v_{ZI} = v(0^-)\,e^{-t/\tau}$, from the stored value down to 0.

> [!note] The battery is bookkeeping
> A charged capacitor in $s$ = a constant battery $v(0^-)/s$ + an "empty" capacitor. The battery never changes; it only records "the charge already there at $t = 0$". During discharge the empty part charges with the **opposite** sign ($0 \to -v(0^-)$) and cancels the battery more and more, so the terminal voltage, battery + empty part, decays to 0.

#### Example: charged RC meets a step

Series RC, $R = 1\ \Omega$, $C = 1$ F ($\tau = 1$ s), $v_C(0^-) = 2$ V, source $5u(t)$, output $v_C$. (The same circuit as Ch 15's charged-capacitor example, with the output now across C.)

1. **$H$:** divider, $\dfrac{1/s}{1 + 1/s} = \dfrac{1}{s+1}$
2. **Zero-state:** $V_{ZS} = \dfrac{1}{s+1}\cdot\dfrac{5}{s} = \dfrac{5}{s} - \dfrac{5}{s+1}$, so $v_{ZS} = 5 - 5e^{-t}$
3. **Zero-input:** $V_{ZI} = \dfrac{2}{s+1}$, so $v_{ZI} = 2e^{-t}$
4. **Total:** $v_C = 5 - 3e^{-t}$ V. Checks: 2 V at $0^+$ ✔ (C's voltage can't jump), 5 V at $\infty$ ✔ (C open at DC).
5. **Re-split by pole:** forced $= 5$ (source's pole at 0); natural $= -3e^{-t} = -5e^{-t}\ (\text{from ZS}) + 2e^{-t}\ (\text{from ZI})$.

If $v_C(0^-)$ equals the source voltage, the natural part vanishes: the capacitor is already where it's heading.

#### Example: same idea, faster RC

$R = 1\ \Omega$, $C = \frac{1}{2}$ F, $v_C(0^-) = 2$ V, source $6u(t)$.

| Step | Result |
| --- | --- |
| $H$ | $\dfrac{2/s}{1 + 2/s} = \dfrac{2}{s+2}$ (pole $-1/RC = -2$, $\tau = 0.5$ s, low-pass) |
| Zero-state | $\dfrac{12}{s(s+2)} = \dfrac{6}{s} - \dfrac{6}{s+2} \to 6 - 6e^{-2t}$ |
| Zero-input | $\dfrac{2}{s+2} \to 2e^{-2t}$ |
| Total | $6 - 4e^{-2t}$ |
| Forced / natural | $6$ (= $H(0)\cdot 6$) / $-4e^{-2t}$ (= $-6e^{-2t} + 2e^{-2t}$) |
| Ends | $v_C(0^+) = 2$ V ✔, $v_C(\infty) = 6$ V ✔ |

### Stability

> [!info] What you're learning
> - **About:** a circuit is stable if every bounded input gives a bounded output (BIBO). In $s$ that's one rule about the poles of $H(s)$. Passive RLC always passes; dependent sources (how op amps and transistors are modelled) can push poles right.
> - **Goal:** test stability from the poles, and find the gain range that keeps a circuit with a dependent source stable.
> - **Connects to:** $\sigma$ (above: $\sigma < 0$ decays, $\sigma > 0$ grows), the pole-location table in [[ch15-laplace-transform|Ch 15]], and Ch 8's damping $\alpha = R/2L$.

| Poles of $H(s)$ | Status | Why |
| --- | --- | --- |
| All in the left half ($\sigma < 0$) | **Stable** | Every natural term dies out |
| Simple poles on the $j\omega$ axis | **Marginally stable** | Rings forever; a source at that exact frequency grows like $t\sin\omega t$ (resonance) |
| Any pole in the right half, or a repeated $j\omega$ pole | **Unstable** | Something grows without limit |

- **Zeros don't matter.** Only poles decide stability.
- **Passive RLC is always stable:** resistors only remove energy, so $\alpha = R/2L > 0$.
- **Dependent sources can break it:** they pump energy in. A source $k\,i$ that aids the current acts like a **negative resistance** $-k$. When it out-pumps R, the poles cross into the right half.
- **Quick test for a quadratic** $s^2 + bs + c$ with $c > 0$: both poles are in the left half exactly when $b > 0$ (the roots add to $-b$ and multiply to $c$). Read stability off the middle coefficient without solving.

![[ele-302-laplace-app-stability.svg]]

> [!note] What's oscillating at the edge?
> Everything in the loop. $H = I/V_s$ describes the loop current, and every voltage is built from it ($v_R = Ri$, $v_L = L\frac{di}{dt}$, $v_C = \frac{1}{C}\int i\,dt$, the dependent source $k\,i$), so they share the same poles and ring at the same frequency. They differ only in phase: $v_L$ leads $i$ by $90^\circ$, $v_C$ lags by $90^\circ$.
>
> Physically, energy moves back and forth between C's electric field ($\frac{1}{2}Cv_C^2$) and L's magnetic field ($\frac{1}{2}Li^2$), as in [[lc-oscillation]]. Normally R burns a little each cycle and the ringing dies. At the edge the dependent source puts back exactly what R removes, so the total stays constant. Engineers use this on purpose: an op-amp oscillator (such as a Wien bridge) is designed with its poles exactly on the $j\omega$ axis. Past the edge, a real circuit's growth stops when the op amp or transistor saturates at its supply rails, so the "unbounded" output shows up as clipping.

#### Example: gain range for a series RLC with a dependent source

Series loop: $V_s$, $R = 4\ \Omega$, $L = 1$ H, $C = \frac{1}{4}$ F, and a dependent source $k\,I$ aiding the current.

1. **KVL** (the dependent source is a rise): $V_s + kI = \left(4 + s + \frac{4}{s}\right)I$
2. **$H$:** $\dfrac{I}{V_s} = \dfrac{s}{s^2 + (4 - k)s + 4}$
3. **Damping:** $2\alpha = 4 - k$, so the effective resistance is $R - k$.
4. **Stable for $k < 4$.** At $k = 0$ the poles are a double $-2$ (critically damped); for $0 < k < 4$ a complex pair in the left half (a decaying ring); at $k = 4$, $\pm j2$ (rings forever at 2 rad/s); above 4, the right half (a growing ring).

#### Example: the edge and past it

Same loop with $R = 2\ \Omega$, $L = 1$ H, $C = 1$ F.

| Part | Result |
| --- | --- |
| $H(s)$ | $\dfrac{s}{s^2 + (2 - k)s + 1}$ |
| Stable range | $k < 2$ |
| Edge, $k = 2$ | $s^2 + 1$: poles $\pm j1$. Net resistance 0, so it's a lossless LC ringing at $\omega_0 = 1/\sqrt{LC} = 1$ rad/s |
| $k = 3$ | $s^2 - s + 1$: poles $0.5 \pm j0.866$. Rings at 0.866 rad/s inside a growing $e^{0.5t}$ envelope (doubles about every 1.4 s): unstable |

### Network synthesis

> [!info] What you're learning
> - **About:** analysis goes circuit → $H(s)$. Synthesis goes the other way: you're given a target $H(s)$ (say, a filter spec) and you find a circuit and component values that produce it.
> - **Goal:** pick a layout, write its $H$ with symbols, match coefficients to the target, choose one free value, solve for the rest, then check.
> - **Connects to:** the transfer function (above: $H$ from a divider), stability (the target's poles must be in the left half, or no passive circuit can make it), and the filters in [[ch14-frequency-response|Ch 14]].

| | Analysis | Synthesis |
| --- | --- | --- |
| Given | The circuit and its values | A target $H(s)$ |
| Find | $H(s)$ | A layout and the L, C, R values |
| How | Divider / KVL in $s$ | The same $H$ with symbols, matched term by term |

It's the same equation read in opposite directions. At this course's level synthesis is mostly "find L and C from $H(s)$", plus two decisions: which layout, and which value you choose freely.

**1. Choose the layout from the numerator.**

| Target's numerator | Filter | Layout (input → output across the load) |
| --- | --- | --- |
| Constant | Low-pass | Series L, shunt C ∥ load R |
| $s^2$ | High-pass | Swap them: series C, shunt L ∥ load R |
| $s$ | Band-pass | A series element and a shunt element of different kinds, giving one $s$ on top (e.g. series R, shunt L ∥ C) |

**2. Write $H$ with symbols** (low-pass layout). The shunt part is $Z_p = R \parallel \frac{1}{sC} = \frac{R}{sRC + 1}$, and the output is a divider:

$$
H = \frac{Z_p}{sL + Z_p} = \frac{1}{LC\,s^2 + \frac{L}{R}s + 1} = \frac{1/LC}{s^2 + \frac{1}{RC}s + \frac{1}{LC}}
$$

Scale so the $s^2$ coefficient is 1 before matching, same as the target.

**3. Match coefficients term by term.** The $s$ term gives $\frac{1}{RC}$; the constant gives $\frac{1}{LC}$.

**4. Choose one value freely.** Three unknowns (R, L, C), two equations, so one value is yours to pick. Usually it's the load R, since the load is often given.

**5. Solve, then check.** Plug back in, and check $H(0)$: at DC, L is a short and C is open, so $v_o = v_i$ and $H(0) = 1$.

![[ele-302-laplace-app-synthesis.svg]]

> [!tip] Two limits on what you can build
> - **Poles must be in the left half.** Passive RLC can only remove energy, so it can't make an unstable $H$. A target with a right-half pole needs an active circuit, and so does any gain above 1. Those are built with op amps (active filters).
> - **Textbook values are scaled.** Values like 1 H and ½ F keep the algebra clean but aren't practical parts. Real designs rescale the impedance and frequency afterwards to get ohms-to-kilohms, mH and µF.

#### Example: a low-pass from 2/(s² + 2s + 2)

| Step | Work |
| --- | --- |
| Layout | Constant on top → low-pass: series L, shunt C ∥ R |
| Match | $\frac{1}{RC} = 2$, $\frac{1}{LC} = 2$ |
| Choose | $R = 1\ \Omega$ |
| Solve | $C = \frac{1}{2 \cdot 1} = \frac{1}{2}$ F, then $L = \frac{1}{2C} = 1$ H |
| Check | Numerator $\frac{1}{LC} = 2$ ✔. Poles $-1 \pm j1$ (left half) ✔. $H(0) = 2/2 = 1$ ✔ |

#### Example: a low-pass from 6/(s² + 3s + 6)

Same layout, with the load given as $R = 2\ \Omega$.

| Step | Work |
| --- | --- |
| Match | $\frac{1}{RC} = 3$, $\frac{1}{LC} = 6$ |
| Solve | $C = \frac{1}{3 \cdot 2} = \frac{1}{6}$ F, then $L = \frac{1}{6 \cdot \frac{1}{6}} = 1$ H |
| Check | Poles $-1.5 \pm j1.94$ ($b = 3 > 0$, left half) ✔. $H(0) = 6/6 = 1$ ✔ |

## Key formulas

$$
Z_R = R \qquad Z_L = sL \qquad Z_C = \frac{1}{sC} \qquad V = Z\,I
$$

$$
V_L = sL\,I - L\,i_L(0^-) \qquad V_C = \frac{1}{sC}I + \frac{v_C(0^-)}{s}
$$

$$
\text{KVL in } s:\ \sum \text{rises (sources)} = \sum Z\,I \text{ (drops)}
$$

$$
Z_1 \parallel Z_2 = \frac{Z_1 Z_2}{Z_1 + Z_2} \qquad V_{out} = V_s\,\frac{Z_2}{Z_1 + Z_2} \qquad I_{load} = \frac{V_{th}}{Z_{th} + Z_{load}}
$$

$$
s \to \infty \;\leftrightarrow\; t = 0^+ \ (L \text{ open},\ C \text{ short}) \qquad s \to 0 \;\leftrightarrow\; t \to \infty \ (L \text{ short},\ C \text{ open})
$$

$$
H(s) = \frac{Y(s)}{X(s)}\Big|_{\text{ICs}=0} \qquad Y = H\,X \qquad h(t) = \mathcal{L}^{-1}\{H(s)\} \qquad H(j\omega) = H(s)\big|_{s=j\omega}
$$

$$
\text{unit step: } y(0^+) = H(\infty) \qquad y(\infty) = H(0) \qquad e^{st} = e^{\sigma t}e^{j\omega t} \qquad \tau = \frac{1}{|\sigma|}
$$

$$
Y = \underbrace{H\,X}_{\text{zero-state}} + \underbrace{(\text{IC term})}_{\text{zero-input}} \qquad \text{RC: } H = \frac{1}{sRC + 1} \qquad \text{1st order: } v_{ZI} = v(0^-)\,e^{-t/\tau}
$$

$$
\text{stable} \iff \text{all poles of } H \text{ have } \sigma < 0 \qquad s^2 + bs + c\ (c > 0):\ \text{stable} \iff b > 0
$$

$$
\text{series } L,\ \text{shunt } C \parallel R:\quad H = \frac{1/LC}{s^2 + \frac{1}{RC}s + \frac{1}{LC}} \qquad \text{match } \tfrac{1}{RC},\ \tfrac{1}{LC};\ \text{choose } R
$$

## Examples

Worked examples sit right after the concept they use: the parallel LC driven only by the inductor's stored current and the series RL with a starting current (the s-domain workflow), Thevenin with a capacitor and with an inductor (every circuit tool works in s), one RLC with three outputs and the RL high-pass (the transfer function), the two charged-RC step examples (complete response), the two dependent-source gain ranges (stability), and the two low-pass designs (network synthesis).

## Common mistakes

- Reading "opposing" on the inductor's series source as "opposing the current". It's opposite to the $sL\,I$ drop, so it pushes current the same way $i(0^-)$ flows.
- Giving the inductor's series source units of volts. $L\,i(0^-)$ has no $/s$, so it's an impulse (V·s), not a battery.
- Forgetting the initial-condition sources when redrawing in $s$. Find $v_C(0^-)$ and $i_L(0^-)$ from the $t < 0$ DC circuit first.
- Expecting the method to give the $t < 0$ part of the answer. It only gives $t > 0$. The past went in as the initial conditions; add it back by hand only if the question asks for all time.
- Swapping the limits: right after the switch is $s \to \infty$, not $s \to 0$. "s big, t small."
- Adding $R_1$ and C in series for $Z_{th}$. Kill the source first and redraw: its wire often puts them in parallel.
- Reading $\frac{3}{2s+1}$ straight off the table as $3e^{-t}$. Factor the coefficient of $s$ out first: $\frac{1.5}{s+0.5} \to 1.5e^{-t/2}$.
- Forgetting $R_1$ in the $t = 0^+$ check. An empty inductor is open at $0^+$, so its branch carries nothing and the source sees $R_1$ and the load in series.
- Writing $v(t) = sL\,i(t)$. Impedances only multiply transforms, never time signals.
- Swapping the phasor impedances. It's $Z_L = j\omega L$ and $Z_C = \frac{1}{j\omega C}$: L's grows with frequency, C's shrinks.
- Finding $H(s)$ with initial conditions left in. $H$ is defined with all ICs zero.
- Thinking the poles change with the output. They're the circuit's; only the zeros move.
- Calling a zero at $s = 0$ "in the left half". It's on the $j\omega$ axis ($\sigma = 0$).
- Reading a time answer like $e^{-2t}$ as "the response at $\omega = 0$". The answer at one frequency is a gain, $H(j\omega)$. Inverting picks no frequency; a pole on the real axis only means the shape doesn't oscillate.
- Computing the zero-input response as $H \cdot \frac{v(0^-)}{s}$. The IC source isn't at the input, so it reaches the output by a different path; that version charges up instead of draining.
- Treating "zero-state" as "forced". The zero-state piece contains natural (circuit-pole) terms too.
- Checking zeros for stability. Only poles count; a zero anywhere (even in the right half) doesn't make a circuit unstable.
- Calling $j\omega$-axis poles "stable". They're marginal: the circuit rings forever, and a source at that frequency makes it grow.
- Leaving a dependent source out of KVL, or giving it the wrong sign. A source $k\,i$ aiding the current is a rise and acts like a resistance of $-k$.
- Matching coefficients before scaling the $s^2$ term to 1. Divide through first, in both $H$ and the target.
- Picking the layout without reading the numerator. A constant on top is low-pass (series L, shunt C); $s^2$ on top is high-pass (series C, shunt L).
- Trying to solve for R, L and C all at once. There are only two equations, so choose one value (usually the load R) first.
- Trying to build a right-half-plane pole, or a gain above 1, from passive parts. Those need an active (op-amp) circuit.
