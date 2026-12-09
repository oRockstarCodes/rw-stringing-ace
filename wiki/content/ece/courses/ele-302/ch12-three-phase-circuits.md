---
title: "Ch 12: Three-Phase Circuits"
tags:
  - ele302
---
## Overview

> [!info] Readings Alexander & Sadiku, **Ch 12** · Lecture notes: *Notes 6, Three Phase Circuits*

Almost all electric power is generated and delivered as **three-phase** AC: three sinusoidal voltages of the same size and frequency, each shifted by $120^\circ$ from the next. A generator makes them with three coils spaced $120^\circ$ apart around the stator, so the spinning magnet sweeps past each coil in turn.

Why three instead of one?

- **The total power is constant.** One phase delivers power in pulses at twice the line frequency. Three phases add up to a steady flow, so motors run smoothly without vibrating.
- **Less copper.** In a balanced system the three return currents add to zero, so the neutral wire carries little or nothing. Three wires deliver three times the power of a single-phase pair.
- **Motors that start themselves.** Three coils driven a third of a cycle apart make a magnetic field that rotates on its own, so a three-phase motor turns smoothly and self-starts. A single-phase motor needs an extra trick (a start winding or capacitor) to get going.

The analysis is phasor circuit analysis (ELE 202) with one shortcut: **in a balanced system you solve one phase and get the other two by shifting $\pm 120^\circ$.** The chapter is about when that shortcut works, how the Y and Δ connections change the voltages and currents, and what to do when the system isn't balanced.

> [!example] The whole chapter in plain words
> - **Balanced:** three equal voltages, $120^\circ$ apart. They add to zero at every instant.
> - **Sequence:** the order the peaks arrive in. abc is positive, acb is negative.
> - **Y vs Δ:** two ways to join three sources or three loads. Y has a common point (the neutral); Δ is a ring.
> - **Line vs phase:** a *phase* quantity belongs to one source or load element; a *line* quantity is on the wires between them. Y multiplies voltage by $\sqrt{3}$ between phase and line; Δ does the same to current.
> - **Per-phase equivalent:** convert everything to Y, solve phase a alone, and shift the answer by $\pm 120^\circ$ for b and c.
> - **Power:** constant in time, $P = \sqrt{3}V_LI_L\cos\theta$.
> - **Unbalanced:** the shortcut is gone. Solve all three phases with nodal analysis.
>
> [[#Solving the problems]] turns each of these into a recipe.

> [!tip] Background
> This chapter leans on ELE 202's phasor tools: impedance, complex power $S = VI^* = P + jQ$, and rms values. Every voltage and current in this chapter is an **rms phasor** unless it says otherwise.
>
> | Symbol | Name | Meaning | Unit |
> |---|---|---|---|
> | $P$ | Real (average) power | Used up as heat or work | W |
> | $Q$ | Reactive power | Sloshes between source and L/C, none used on average | VAR |
> | $S = P + jQ$ | Complex power | Both together; $\lvert S\rvert$ is the apparent power | VA |
>
> W is a *unit*, not a quantity. All three units are volts × amps; the name tells you which kind of power the number is. They form the **power triangle**: $P = |S|\cos\theta$, $Q = |S|\sin\theta$, $|S|^2 = P^2 + Q^2$, and the power factor is $\cos\theta = P/|S|$.

> [!note] Worked examples sit right after the concept they use. Try each one on paper before opening the answer. Every three-phase example ends with a **power balance**: the power absorbed by the source, the lines and the load must add to zero. It takes one line and catches most mistakes.

## Notes

### Balanced Three-Phase Voltages

> [!info] What you're learning
> - **About:** What makes a set of three-phase voltages balanced, and the two phase sequences.
> - **Goal:** Write the three phase voltages for the abc and acb sequences, and see why they add up to zero.
> - **Connects to:** Phasors from AC circuit analysis.

A three-phase source is three sinusoidal sources with a common frequency. It's **balanced** when:

1. all three have the **same magnitude** $V_p$, and
2. they're **$120^\circ$ apart** in phase.

For the **positive (abc) sequence**:

$$
V_{an} = V_p\angle 0^\circ, \qquad V_{bn} = V_p\angle -120^\circ, \qquad V_{cn} = V_p\angle -240^\circ = V_p\angle 120^\circ \tag{12.1}
$$

For the **negative (acb) sequence**, b and c swap places: $V_{cn} = V_p\angle -120^\circ$ and $V_{bn} = V_p\angle 120^\circ$.

![[ele-302-3ph-sequences.svg]]
*Figure 12.1: Phasor diagrams. The phasors rotate counter-clockwise at $\omega$, so in the positive sequence they pass a fixed point in the order a, b, c.*

**The sequence is just the order the peaks arrive in.** In the positive sequence $v_b$ peaks a third of a cycle after $v_a$, and $v_c$ a third of a cycle after that. It's set by which way the generator spins, and it decides which way a three-phase motor turns. Swapping any two wires reverses it.

**Finding the other two phases from any $V_{an}$.** "Comes after" means *lags*, and lagging means a *smaller* angle. In the positive sequence b comes after a, so subtract $120^\circ$:

| Sequence | $V_{bn}$ | $V_{cn}$ |
|---|---|---|
| abc (positive) | $\angle V_{an} - 120^\circ$ | $\angle V_{an} + 120^\circ$ |
| acb (negative) | $\angle V_{an} + 120^\circ$ | $\angle V_{an} - 120^\circ$ |

It's tempting to *add* $120^\circ$ for the "next" phase because the phasors rotate counter-clockwise. That's backwards. The phasor sitting $120^\circ$ *clockwise* of $V_{an}$ is the one that reaches $V_{an}$'s position next, so it's the one trailing behind. In the time domain, $v_b(t) = \sqrt{2}V_p\cos(\omega t + \theta_a - 120^\circ)$: the $-120^\circ$ delays the peak by a third of a cycle.

> [!example] $V_{an} = 100\angle -50^\circ$ V, positive sequence: $V_{bn} = 100\angle -170^\circ$ V and $V_{cn} = 100\angle 70^\circ$ V. ($-50^\circ + 120^\circ = 70^\circ$ is the same angle as $-50^\circ - 240^\circ$, written within $\pm 180^\circ$.)

**Balanced voltages add to zero:**

$$
V_{an} + V_{bn} + V_{cn} = V_p\left[1 + \left(-\tfrac{1}{2} - j\tfrac{\sqrt{3}}{2}\right) + \left(-\tfrac{1}{2} + j\tfrac{\sqrt{3}}{2}\right)\right] = 0 \tag{12.2}
$$

On the phasor diagram, three equal arrows $120^\circ$ apart close into a triangle. This one fact is behind every shortcut in the chapter.

### Y and Δ Connections

> [!info] What you're learning
> - **About:** The two ways to connect three sources or three loads.
> - **Goal:** Relate line and phase quantities in each connection (the $\sqrt{3}$ and the $30^\circ$), and convert a load between Δ and Y.
> - **Connects to:** The balanced voltages above.

Three sources (or three loads) can be joined in two ways:

| | **Y (wye, star)** | **Δ (delta)** |
|---|---|---|
| How it's joined | One end of each element goes to a common point, the **neutral** $n$ | The elements form a ring, end to end |
| Phase voltage | $V_{an}$: from a line to the neutral | $V_{ab}$: across one element, between two lines |
| Line voltage | $V_{ab} = V_{an} - V_{bn}$: between two lines | the same as the phase voltage |
| Line current | the same as the phase current | $I_a = I_{AB} - I_{CA}$: two phase currents meet at each corner |
| Neutral wire? | possible (4-wire system) | none (3-wire only) |

A **balanced load** has three equal impedances: $Z_Y$ in each arm of a Y, or $Z_\Delta$ in each side of a Δ.

> [!tip] Which pair is equal, and why
> - **Y is a junction.** Line a runs into arm A and nowhere else, so the current in the wire *is* the current in the arm: $I_L = I_p$. A line voltage spans two arms (A → N → B), so it differs from the phase voltage.
> - **Δ is a bridge.** Each side is connected straight across two lines, so a voltmeter across one element and a voltmeter across the two wires read the same: $V_L = V_p$. A line current splits into two sides at a corner, so it differs from the phase current.
> - **No neutral in a Δ.** A neutral wire needs a common point to connect to, and a ring has none.
>
> In the lab: a *phase* reading puts the meter on one element (across it for voltage, in series for current); a *line* reading puts it on the wires (between two wires for voltage, a clamp on one wire for current).

#### Line voltage in a Y: $\sqrt{3}$ bigger, $30^\circ$ ahead

The line voltage is the difference of two phase voltages. For the positive sequence:

$$
V_{ab} = V_{an} - V_{bn} = V_p\angle 0^\circ - V_p\angle -120^\circ = V_p\left(1 + \tfrac{1}{2} + j\tfrac{\sqrt{3}}{2}\right) = \sqrt{3}\,V_p\angle 30^\circ \tag{12.3}
$$

The same happens for $V_{bc}$ and $V_{ca}$, each $120^\circ$ further on. So in a Y:

$$
V_L = \sqrt{3}\,V_p, \qquad \text{line voltage leads its phase voltage by } 30^\circ
$$

That's why a 120 V household phase gives $\sqrt{3} \times 120 = 208$ V between two phases.

**Why it's a minus.** Walk from line a to line b through the neutral (KVL). The a → n leg is $V_{an}$. The n → b leg crosses phase b backwards from how $V_{bn}$ is defined, so it's $-V_{bn}$. Adding the legs gives $V_{ab} = V_{an} - V_{bn}$.

**Drawing it.** Tip-to-tail always *adds*. Putting $V_{bn}$ itself on the tip of $V_{an}$ draws $V_{an} + V_{bn}$, which for a balanced set is $-V_{cn} = V_p\angle -60^\circ$: the wrong length and the wrong angle. To subtract, put $-V_{bn}$ on the tip instead (it points at $-120^\circ + 180^\circ = 60^\circ$). Or draw both from the origin, and $V_{an} - V_{bn}$ is the arrow from the tip of $V_{bn}$ to the tip of $V_{an}$.

**The triangle.** $V_{an}$, $-V_{bn}$ and $V_{ab}$ form an isosceles triangle. The two equal sides are $V_p$, and the corner between them is $120^\circ$, so the other two corners are $30^\circ$ each. That gives both results at once: the base is $2V_p\cos 30^\circ = \sqrt{3}V_p$, and it sits $30^\circ$ above $V_{an}$.

**All three line voltages.** Each line voltage is built from the phase voltage of its *first* letter: $V_{ab}$ from $V_{an}$, $V_{bc}$ from $V_{bn}$, $V_{ca}$ from $V_{cn}$. Multiply by $\sqrt{3}$ and add $30^\circ$ (positive sequence).

> [!example] $V_{an} = 200\angle 0^\circ$ V, positive sequence. Then $V_{bn} = 200\angle -120^\circ$ V, so $V_{bc} = \sqrt{3}(200)\angle(-120^\circ + 30^\circ) = 346.4\angle -90^\circ$ V.

#### Line current in a Δ: $\sqrt{3}$ bigger, $30^\circ$ behind

At corner A of a Δ load, the line current splits into the two phase currents. KCL gives

$$
I_a = I_{AB} - I_{CA} = I_{AB}\angle 0^\circ - I_{AB}\angle 120^\circ = I_{AB}\left(\tfrac{3}{2} - j\tfrac{\sqrt{3}}{2}\right) = \sqrt{3}\,I_{AB}\angle -30^\circ \tag{12.4}
$$

It's the mirror image of (12.3). So in a Δ:

$$
I_L = \sqrt{3}\,I_p, \qquad \text{line current lags its phase current by } 30^\circ
$$

**Where the minus comes from.** The phase currents are defined around the ring: A → B, B → C, C → A. At corner A, current leaves towards B ($I_{AB}$) and towards C. The current towards C runs against $I_{CA}$'s defined direction, so it's $-I_{CA}$. KCL gives $I_a = I_{AB} - I_{CA}$, just as KVL gave $V_{ab} = V_{an} - V_{bn}$.

**Why it lags instead of leads.** It's the same 30–120–30 triangle, flipped:

| | Y voltage | Δ current |
|---|---|---|
| Formula | $V_{an} - V_{bn}$ | $I_{AB} - I_{CA}$ |
| The one subtracted | $V_{bn}$, the phase that **lags** ($-120^\circ$) | $I_{CA}$, the phase that **leads** ($+120^\circ$) |
| After flipping | $+60^\circ$, points up | $-60^\circ$, points down |
| Result | $\sqrt{3}$ bigger, $+30^\circ$ | $\sqrt{3}$ bigger, $-30^\circ$ |

**All three line currents.** Each line current is built from the phase current that *starts* at its corner: $I_a$ from $I_{AB}$, $I_b$ from $I_{BC}$, $I_c$ from $I_{CA}$. Multiply by $\sqrt{3}$ and subtract $30^\circ$ (positive sequence).

> [!example] Balanced Δ, positive sequence, $I_{AB} = 10\angle 20^\circ$ A. Then $I_a = 17.32\angle -10^\circ$ A. With $I_{BC} = 10\angle -100^\circ$ A, $I_b = 17.32\angle -130^\circ$ A, which is $120^\circ$ behind $I_a$ as it should be.

> [!important] The two $\sqrt{3}$ rules in one table
> | Connection | Voltage | Current |
> |---|---|---|
> | **Y** | $V_L = \sqrt{3}V_p\angle +30^\circ$ | $I_L = I_p$ |
> | **Δ** | $V_L = V_p$ | $I_L = \sqrt{3}I_p\angle -30^\circ$ |
>
> The angles are for the positive sequence. For the negative sequence, flip the sign of the $30^\circ$.

#### Converting a balanced Δ to a Y

Three equal impedances in a Δ behave, from the outside, exactly like three impedances of a third the size in a Y:

$$
Z_Y = \frac{Z_\Delta}{3} \tag{12.5}
$$

**Why a third: the ohmmeter test.** "Equivalent" means no meter on the three terminals can tell the two apart. Put an ohmmeter between A and B and leave C open. In the Δ, current has two routes: the side AB directly ($Z_\Delta$) and the two sides through C ($2Z_\Delta$), in parallel, so the meter reads $Z_\Delta \parallel 2Z_\Delta = \frac{2}{3}Z_\Delta$. In the Y there's one route, arm A then arm B, so it reads $2Z_Y$. Setting $\frac{2}{3}Z_\Delta = 2Z_Y$ gives (12.5).

**Why a third: the two $\sqrt{3}$s.** Each Δ element sits across a *line* voltage ($\sqrt{3}$ times the Y arm's phase voltage), and the line current is $\sqrt{3}$ times the element current. Together:

$$
I_a = \sqrt{3}\,I_{AB}\angle -30^\circ = \sqrt{3}\cdot\frac{\sqrt{3}\,V_{AN}\angle 30^\circ}{Z_\Delta}\angle -30^\circ = \frac{3V_{AN}}{Z_\Delta}
$$

A Y arm draws $I_a = V_{AN}/Z_Y$, so the two match when $Z_Y = Z_\Delta/3$. For a complex $Z_\Delta$, divide the whole number by 3: the angle is unchanged (e.g. $12 + j9 \to 4 + j3\ \Omega$).

> [!example] Positive sequence, $V_{an} = 120\angle 0^\circ$ V, Δ load $Z_\Delta = 30\ \Omega$, no line impedance.
> - **Long way:** $V_{AB} = 207.8\angle 30^\circ$ V, $I_{AB} = 207.8\angle 30^\circ / 30 = 6.93\angle 30^\circ$ A, $I_a = \sqrt{3}(6.93)\angle(30^\circ - 30^\circ) = 12\angle 0^\circ$ A.
> - **Convert first:** $Z_Y = 30/3 = 10\ \Omega$, so $I_a = 120\angle 0^\circ / 10 = 12\angle 0^\circ$ A. One division instead of three steps.

A balanced Δ **source** can also be replaced by a Y source with $V_{an} = \frac{V_{ab}}{\sqrt{3}}\angle -30^\circ$ (undoing (12.3)). Together these let you turn any balanced circuit into Y-Y.

### Balanced Y-Y: The Per-Phase Equivalent

> [!info] What you're learning
> - **About:** Why a balanced Y-Y system splits into three identical single-phase circuits.
> - **Goal:** Show that the two neutrals sit at the same voltage, then solve the whole system from one phase.
> - **Connects to:** The zero sum of balanced voltages. The Y-Δ and Δ-Y cases below reuse this method.

![[ele-302-3ph-yy.svg]]
*Figure 12.2: Balanced Y-Y system with line impedances $Z_\ell$. Each phase sees $Z_Y = Z_\ell + Z_L$ in total (plus any source impedance).*

**Why the neutrals sit at the same voltage.** Leave the neutral wire out and write KCL at the load's neutral $N$, with $n$ as the reference ($V_n = 0$):

$$
\frac{V_{an} - V_N}{Z_Y} + \frac{V_{bn} - V_N}{Z_Y} + \frac{V_{cn} - V_N}{Z_Y} = 0 \ \Rightarrow\ \frac{(V_{an} + V_{bn} + V_{cn}) - 3V_N}{Z_Y} = 0
$$

The three voltages add to zero (12.2), so $V_N = 0$. **The load's neutral is at the same voltage as the source's**, whether or not a wire joins them. So:

- A neutral wire would carry $I_a + I_b + I_c = 0$. It changes nothing, so you can add it or remove it freely.
- With $n$ and $N$ joined, each phase is a separate loop: $V_{an}$ pushing $I_a$ through $Z_Y$.

That gives the **per-phase (single-phase) equivalent**:

![[ele-302-3ph-single-phase.svg]]
*Figure 12.3: Single-phase equivalent of phase a.*

$$
I_a = \frac{V_{an}}{Z_Y}, \qquad I_b = I_a\angle -120^\circ, \qquad I_c = I_a\angle 120^\circ \tag{12.6}
$$

> [!note] Load vs impedance
> A **load** is a device the system exists to power (a motor, a heater). **Impedance** is a number every component has, loads and wires alike. $Z_L$ is the load's impedance, where the power does useful work. $Z_\ell$ is the wires' impedance, where power is lost as heat. $Z_Y = Z_\ell + Z_L$ is neither one alone: it's the total that phase a's source pushes current through.

> [!example] Positive sequence, $V_{an} = 120\angle 0^\circ$ V, lines $Z_\ell = 1 + j2\ \Omega$, Δ load $Z_\Delta = 60 + j30\ \Omega$.
> 1. Convert the load: $Z_L = (60 + j30)/3 = 20 + j10\ \Omega$.
> 2. Add the line: $Z_Y = 21 + j12 = 24.19\angle 29.74^\circ\ \Omega$.
> 3. Divide: $I_a = 120\angle 0^\circ / 24.19\angle 29.74^\circ = 4.96\angle -29.74^\circ$ A.
> 4. Shift: $I_b = 4.96\angle -149.74^\circ$ A, $I_c = 4.96\angle 90.26^\circ$ A. A neutral wire would carry $I_a + I_b + I_c = 0$.
>
> The current lags $V_{an}$ by the impedance angle because the total impedance is inductive.

> [!important] The per-phase equivalent only works when the system is **balanced**. If the loads differ, $V_N \ne 0$ and each phase affects the others (see [[#Unbalanced Systems]]).

### Power in a Balanced System

> [!info] What you're learning
> - **About:** Power in a balanced three-phase system.
> - **Goal:** See why the total instantaneous power is constant, and compute $P$, $Q$ and $S$ from phase or line quantities.
> - **Connects to:** Complex power from AC power analysis, and the per-phase equivalent.

#### Instantaneous power is constant

Take a balanced Y load with $Z_Y = Z\angle\theta$. With rms $V_p$ and $I_p$, the phase voltages and currents are

$$
v_{AN} = \sqrt{2}V_p\cos\omega t, \qquad i_a = \sqrt{2}I_p\cos(\omega t - \theta), \qquad \text{and the same shifted by } \mp 120^\circ \text{ for b and c}
$$

(the $\sqrt{2}$ turns rms into peak). The total instantaneous power is

$$
p = v_{AN}i_a + v_{BN}i_b + v_{CN}i_c
$$

Each product splits with $\cos A\cos B = \frac{1}{2}[\cos(A - B) + \cos(A + B)]$ into a constant part, $V_pI_p\cos\theta$, and a part at twice the frequency. The three double-frequency parts are $\cos(2\omega t - \theta)$, $\cos(2\omega t - \theta - 240^\circ)$ and $\cos(2\omega t - \theta + 240^\circ)$: three equal sinusoids $120^\circ$ apart, which **add to zero** by (12.2). What's left is

$$
p = 3V_pI_p\cos\theta \tag{12.7}
$$

**The total power doesn't change with time**, even though each phase's power pulses. This holds for Y and Δ loads alike, and it's why three-phase motors run smoothly.

#### Per phase and total

Per phase ($V_p$, $I_p$ rms; $\theta$ = angle of the phase impedance, the angle by which $I_p$ lags $V_p$):

$$
P_p = V_pI_p\cos\theta, \qquad Q_p = V_pI_p\sin\theta, \qquad S_p = V_pI_p^* = P_p + jQ_p \tag{12.8}
$$

The total is three times one phase. Written with line quantities, it's the same for Y and Δ, because in both cases $3V_pI_p = \sqrt{3}V_LI_L$:

$$
P = 3V_pI_p\cos\theta = \sqrt{3}V_LI_L\cos\theta, \qquad Q = \sqrt{3}V_LI_L\sin\theta \tag{12.9}
$$

$$
S = 3S_p = 3V_pI_p^* = 3|I_p|^2Z_p = \frac{3|V_p|^2}{Z_p^*} \tag{12.10}
$$

> [!warning] $\theta$ is the angle between a **phase** voltage and its **phase** current (the load impedance angle), even in the $\sqrt{3}V_LI_L$ form. It is **not** the angle between $V_L$ and $I_L$, which are $30^\circ$ further apart.

**Why both forms agree.** In a Y, $V_p = V_L/\sqrt{3}$ and $I_p = I_L$, so $3V_pI_p = 3\frac{V_L}{\sqrt{3}}I_L = \sqrt{3}V_LI_L$. In a Δ, $V_p = V_L$ and $I_p = I_L/\sqrt{3}$, which gives the same product. The $\sqrt{3}$ already handles the switch to line quantities, so the angle must stay the phase angle $\theta$.

**Why not the line angle.** In a Y, the gap between $V_{ab}$ and $I_a$ is $\theta + 30^\circ$. The extra $30^\circ$ comes from measuring between two wires (line voltage leads phase voltage), not from the load. A pure resistor shows the problem: $\theta = 0$, yet $V_{ab}$ is still $30^\circ$ ahead of $I_a$, which would wrongly give it a power factor of $0.866$. $V_{ab}$ and $I_a$ also don't belong to the same element, so their product isn't any element's power.

**What the curves look like.** Each phase's power is $p_a = V_pI_p\cos\theta + V_pI_p\cos(2\omega t - \theta)$: an average plus a pulse at twice the line frequency. When $\theta > 0$ the pulse dips below zero for part of each cycle, meaning that phase's load briefly pushes energy back to the source. At $\theta = 90^\circ$ (pure L or C) the average is zero: all the energy sloshes back and forth and none is used. The three pulses always cancel, so the total is flat.

**Power from the resistance alone.** The real part of (12.10) is

$$
P = 3|I_p|^2R_p
$$

Only the resistance uses power. The reactance stores energy and hands it back every cycle, so it's $I^2R$, never $I^2|Z|$. Pair each resistance with the current that actually flows through it:

| Form | Resistance | Current | Total |
|---|---|---|---|
| Y equivalent | $R_Y = \operatorname{Re}(Z_\Delta)/3$ | $I_L$ | $3I_L^2R_Y$ |
| Real Δ | $R_\Delta$ | $I_\Delta = I_L/\sqrt{3}$ | $3I_\Delta^2R_\Delta$ |

Both rows give the same number. Mixing them ($R_\Delta$ with $I_L$) comes out 3 times too big.

**With line impedance, "the load" means the load only.** Two things change:

- Leave the line's $R_\ell$ out of $3I^2R$. $3I_L^2R_\ell$ is the **line loss**, a separate number.
- In $\sqrt{3}V_LI_L\cos\theta$, $V_L$ is the line voltage **at the load**, not at the source. Part of the source voltage drops across the lines, so using the source's $V_L$ overstates the load power. Get the load voltage from $V_{AN} = I_aZ_Y$ first.

> [!example] Prob. 12.13: Y source $110$ V rms per phase, line $Z_\ell = 2\ \Omega$, Δ load $9 - j6\ \Omega$.
> 1. **Δ → Y.** $Z_Y = (9 - j6)/3 = 3 - j2\ \Omega$.
> 2. **Line current.** $Z_\ell + Z_Y = 5 - j2 = 5.385\angle{-21.8^\circ}$, so $I_a = 110/5.385\angle{-21.8^\circ} = 20.43\angle 21.8^\circ$ A.
> 3. **Load power.** $P = 3(20.43)^2(3) = 3.76$ kW. The Δ form agrees: $I_\Delta = 20.43/\sqrt{3} = 11.80$ A and $3(11.80)^2(9) = 3.76$ kW.
> 4. **Same with $\sqrt{3}V_LI_L\cos\theta$.** At the load, $V_{AN} = 20.43 \times |3 - j2| = 73.7$ V, so $V_L = 127.6$ V. With $\theta = \angle(3 - j2) = -33.7^\circ$: $P = \sqrt{3}(127.6)(20.43)\cos 33.7^\circ = 3.76$ kW. The source's $110\sqrt{3} = 190.5$ V would give 5.6 kW, which is wrong.
> 5. **Where the rest goes.** Line loss $= 3(20.43)^2(2) = 2.50$ kW, so the source delivers 6.26 kW in total.

> [!example] Balanced Y load, positive sequence, $V_{ab} = 208\angle 30^\circ$ V, $I_a = 10\angle -30^\circ$ A.
> 1. **Find $\theta$.** $I_a$ is already a phase current (Y), but $V_{ab}$ is a line voltage. Undo (12.3): $V_{an} = \frac{208}{\sqrt{3}}\angle(30^\circ - 30^\circ) = 120\angle 0^\circ$ V. Then $\theta = \angle V_{an} - \angle I_a = 0^\circ - (-30^\circ) = 30^\circ$ (inductive). Check: $Z_Y = V_{an}/I_a = 12\angle 30^\circ\ \Omega$.
> 2. **Power.** $P = \sqrt{3}(208)(10)\cos 30^\circ = 3120$ W and $Q = \sqrt{3}(208)(10)\sin 30^\circ = 1801$ VAR. The phase form $3(120)(10)\cos 30^\circ$ gives the same.
> 3. **The trap.** Using the $60^\circ$ gap between $V_{ab}$ and $I_a$ would give $P = 1801$ W, which is 40% too low.

#### Power factor and correction

The power factor is the share of the apparent power that does real work:

$$
\text{pf} = \cos\theta = \frac{P}{|S|} = \frac{R}{|Z|}, \qquad \text{pf} = \frac{P}{\sqrt{3}V_LI_L} \ \text{(three-phase total)}
$$

$\theta = \theta_v - \theta_i = \angle Z_p$, the same load angle as above. Its sign only says which way the current is shifted, because $\cos(-\theta) = \cos\theta$:

| $\theta$ | Load | pf | Current |
|---|---|---|---|
| $> 0$ | Inductive ($+j$) | Lagging | Lags the voltage |
| $< 0$ | Capacitive ($-j$) | Leading | Leads the voltage |
| $0$ | Resistive | 1 | In phase |

With $P$ and the pf known, the rest of the power triangle follows: $|S| = P/\text{pf}$ and $Q = P\tan\theta$.

**Correcting the power factor.** A capacitor across each load phase supplies reactive power, which lowers $Q$ while $P$ stays the same. Less $Q$ means less $|S|$, so less line current for the same work. To go from $\theta_\text{old}$ to $\theta_\text{new}$, each phase's capacitor must supply

$$
Q_C = P_p\left(\tan\theta_\text{old} - \tan\theta_\text{new}\right), \qquad C = \frac{Q_C}{\omega V^2}
$$

- "Minimize the source current" means pf $= 1$: $\theta_\text{new} = 0$, so $Q_C = Q_p$ (cancel all of it).
- $V$ is the voltage across the capacitor: $V_L$ for capacitors in Δ, $V_p$ for capacitors in Y.

> [!example] Prob. 12.31: balanced Δ load, 60 Hz, $V_L = 480$ V, each phase draws 24 kW at 0.8 lagging.
> 1. **Power triangle per phase.** $\theta = \cos^{-1}0.8 = 36.87^\circ$, $|S_p| = 24/0.8 = 30$ kVA, $Q_p = 30 \times 0.6 = 18$ kVAR.
> 2. **Impedance.** In a Δ each phase sees $V_L$: $I_p = 30000/480 = 62.5$ A, $|Z| = 480/62.5 = 7.68\ \Omega$, so $Z = 7.68\angle 36.87^\circ = 6.144 + j4.608\ \Omega$.
> 3. **Line current.** $I_L = \sqrt{3}(62.5) = 108.3$ A. Check: $\sqrt{3}(480)(108.3)(0.8) = 72$ kW $= 3 \times 24$ kW. (The book's key lists 36.08 A, which is $62.5/\sqrt{3}$: divided instead of multiplied.)
> 4. **Capacitor for minimum current.** Cancel all 18 kVAR per phase, with each capacitor across 480 V: $C = \frac{18000}{(2\pi \cdot 60)(480)^2} = 207.2\ \mu$F.
> 5. **After correction** only $P$ flows: $I_L = \sqrt{3}(24000/480) = 86.6$ A, down from 108.3 A.

#### The sign convention in these notes

The notes find two powers for every example:

- **Absorbed by the load**, $S_L = 3|I_p|^2Z_L$. Positive real part: the load uses power.
- **Absorbed by the source**, $S_s = -3V_pI_p^*$. The minus sign is there because the current **leaves** the source's $+$ terminal. The real part comes out negative, meaning the source **delivers** that much.

Conservation of energy then says everything absorbed adds to zero:

$$
S_s + S_{\text{lines}} + S_L = 0 \tag{12.11}
$$

That's the check used in every example below.

**Where the minus comes from.** This is the passive sign convention from ELE 202. Absorbed power is $VI^*$ when the current *enters* the $+$ terminal, which is the case for every line and load element ($S = |I|^2Z$). In the source the current *leaves* $+$, so its absorbed power is $-VI^*$. A negative real part means the source delivers real power. A negative imaginary part means it supplies reactive power, which is what an inductive load needs.

**How to get $S_s$ honestly.** Use the source phase's own voltage and current: find $I_a = V_{an}/Z_Y$, conjugate it (same size, angle sign flipped), and multiply: $S_s = -3V_{an}I_a^*$. The shortcut $S_s = -3|I_a|^2Z_Y = -(S_{\text{lines}} + S_L)$ gives the same number, but if you only use it, the balance check is true by construction and can't catch anything. Use it to confirm, not to compute.

> [!example] Positive sequence, $V_{an} = 100\angle 0^\circ$ V, lines $Z_\ell = 2\ \Omega$, Y load $Z_L = 8 + j6\ \Omega$.
> - $Z_Y = 10 + j6 = 11.66\angle 30.96^\circ\ \Omega$, so $I_a = 8.575\angle -30.96^\circ$ A and $|I_a|^2 = 73.53$.
> - Source: $S_s = -3(100\angle 0^\circ)(8.575\angle 30.96^\circ) = -2205.9 - j1323.5$ VA
> - Lines: $S_{\text{lines}} = 3(73.53)(2) = 441.2$ VA (pure resistance, so no reactive power)
> - Load: $S_L = 3(73.53)(8 + j6) = 1764.7 + j1323.5$ VA
> - Check: $-2205.9 + 441.2 + 1764.7 = 0$ and $-1323.5 + 0 + 1323.5 = 0$ ✓
> - Efficiency: $P_L / P_{\text{delivered}} = 1764.7 / 2205.9 = 80\%$. A fifth of the power heats the wires.

#### Example 12.1: Balanced Y-Y with line impedance

In Figure 12.2, $V_{an} = 110\angle 0^\circ$ V rms (positive sequence), each line has $Z_\ell = 5 - j2\ \Omega$, and each load arm is $Z_L = 10 + j8\ \Omega$. Find the line currents, the line voltage, and the complex power absorbed by the source, the lines and the load.

**Total impedance per phase.** $Z_Y = Z_\ell + Z_L = 15 + j6 = 16.16\angle 21.8^\circ\ \Omega$.

**Currents.** From the single-phase equivalent:

$$
I_a = \frac{110\angle 0^\circ}{16.16\angle 21.8^\circ} = 6.81\angle -21.8^\circ\ \text{A}, \quad I_b = 6.81\angle -141.8^\circ\ \text{A}, \quad I_c = 6.81\angle 98.2^\circ\ \text{A}
$$

**Line voltage at the source.** $V_{ab} = \sqrt{3}(110)\angle 30^\circ = 190.5\angle 30^\circ$ V.

**Powers.** $|I_a|^2 = 46.36$.

| Absorbed by | Per phase | Total ($\times 3$) |
|---|---|---|
| Source, $-V_{an}I_a^*$ | $-(695.4 + j278.2)$ | $-2086 - j834.5$ VA |
| Lines, $\lvert I_a\rvert^2Z_\ell$ | $231.8 - j92.7$ | $695.4 - j278.2$ VA |
| Load, $\lvert I_a\rvert^2Z_L$ | $463.6 + j370.9$ | $1391 + j1113$ VA |

**Check (12.11):** $(-2086 + 695 + 1391) + j(-834.5 - 278.2 + 1113) \approx 0$ ✓. The source delivers 2086 W; the lines waste 695 W of it and the load gets 1391 W.

> [!warning] Notes check
> The notes write $S_s = -3(2087 + j834.6)$ and $S_L = 3(1392 + j1113)$ VA. The numbers in the brackets are already the **three-phase totals**, so the extra factor of 3 makes both answers three times too big. Both are off by the same factor, so the power balance can't catch this one. An independent check does: $P = 3|I_a|^2\,\text{Re}(Z_Y) = 3(46.36)(15) = 2086$ W, or $P = \sqrt{3}V_LI_L\cos\theta = \sqrt{3}(190.5)(6.81)\cos 21.8^\circ = 2086$ W, not 6261 W. Per phase, the brackets should be $695.4 + j278.2$ and $463.6 + j370.9$.

### Balanced Y-Δ

> [!info] What you're learning
> - **About:** A Y source feeding a Δ load.
> - **Goal:** Solve it directly with the line voltages, or convert the load to Y ($Z_\Delta/3$) and use the per-phase equivalent.
> - **Connects to:** The Y and Δ relations, and the per-phase Y-Y method.

![[ele-302-3ph-y-delta.svg]]
*Figure 12.4: Balanced Y source feeding a balanced Δ load.*

The load elements sit **between lines**, so each one gets a line voltage:

$$
V_{AB} = \sqrt{3}V_p\angle 30^\circ, \quad V_{BC} = \sqrt{3}V_p\angle -90^\circ, \quad V_{CA} = \sqrt{3}V_p\angle 150^\circ
$$

**Two ways to solve it:**

1. **Directly.** Phase currents $I_{AB} = \frac{V_{AB}}{Z_\Delta}$ (and so on), then line currents from (12.4): $I_a = \sqrt{3}I_{AB}\angle -30^\circ$.
2. **Convert to Y-Y.** Replace the Δ with $Z_Y = \frac{Z_\Delta}{3}$ and use the single-phase equivalent: $I_a = \frac{V_{an}}{Z_\Delta/3}$. This is the only option when the lines have impedance.

#### Example 12.2: Balanced Y-Δ

In Figure 12.4, $V_{an} = 100\angle 10^\circ$ V rms (positive sequence) and $Z_\Delta = 8 + j4\ \Omega$. Find the line currents, the phase currents in the load, and the complex power absorbed by the source and by the load.

**Line currents** (convert to Y):

$$
I_a = \frac{V_{an}}{Z_\Delta/3} = \frac{100\angle 10^\circ}{2.98\angle 26.57^\circ} = 33.54\angle -16.57^\circ\ \text{A}, \quad I_b = 33.54\angle -136.57^\circ\ \text{A}, \quad I_c = 33.54\angle 103.43^\circ\ \text{A}
$$

**Phase currents** (undo (12.4)):

$$
I_{AB} = \frac{I_a}{\sqrt{3}\angle -30^\circ} = 19.36\angle 13.43^\circ\ \text{A}
$$

Check it directly: $V_{AB} = \sqrt{3}(100)\angle 40^\circ = 173.2\angle 40^\circ$, and $\frac{173.2\angle 40^\circ}{8.94\angle 26.57^\circ} = 19.36\angle 13.43^\circ$ ✓.

**Powers.**

$$
S_s = -3V_{an}I_a^* = -3(100\angle 10^\circ)(33.54\angle 16.57^\circ) = -3(3000 + j1500) = -9000 - j4500\ \text{VA}
$$

$$
S_L = 3|I_{AB}|^2Z_\Delta = 3(19.36)^2(8 + j4) = 9000 + j4500\ \text{VA}
$$

**Check:** no line impedance, so $S_s + S_L = 0$ ✓.

> [!warning] Notes check
> The notes write $S_L = 3|I_p|^2Z_L = 3(33.541)^2(8 + j4) = 3(9000 + j4500)$. That uses the **line** current $33.54$ A with the **Δ** impedance. In a Δ the current through $Z_\Delta$ is the phase current $I_{AB} = 19.36$ A. (Or use the line current with $Z_Y = Z_\Delta/3$.) Either way the total is $9000 + j4500$ VA, a third of the notes' value, and it now balances the source.

### Balanced Δ-Δ

> [!info] What you're learning
> - **About:** A Δ source feeding a Δ load.
> - **Goal:** Use the fact that each load element sits directly across one source to find the phase currents, line currents and power.
> - **Connects to:** The Δ load from the Y-Δ case.

![[ele-302-3ph-delta-delta.svg]]
*Figure 12.5: Balanced Δ source feeding a balanced Δ load.*

Both source and load are rings, so with no line impedance **each load element sits directly across one source**:

$$
V_{AB} = V_{ab}, \qquad I_{AB} = \frac{V_{ab}}{Z_\Delta}, \qquad I_a = \sqrt{3}\,I_{AB}\angle -30^\circ \tag{12.12}
$$

The phase voltages *are* the line voltages, and only the currents need the $\sqrt{3}$.

#### Example 12.3: Balanced Δ-Δ

In Figure 12.5, $V_{ab} = 330\angle 0^\circ$ V rms (positive sequence) and $Z_\Delta = 20 - j15 = 25\angle -36.87^\circ\ \Omega$. Find the phase and line currents and the complex power absorbed by the source and by the load.

**Phase current.**

$$
I_{AB} = \frac{330\angle 0^\circ}{25\angle -36.87^\circ} = 13.2\angle 36.87^\circ\ \text{A}
$$

**Line currents.**

$$
I_a = \sqrt{3}(13.2)\angle(36.87^\circ - 30^\circ) = 22.86\angle 6.87^\circ\ \text{A}, \quad I_b = 22.86\angle -113.13^\circ\ \text{A}, \quad I_c = 22.86\angle 126.87^\circ\ \text{A}
$$

**Powers.** Use phase quantities: each source phase is $V_{ab}$ and carries $I_{AB}$.

$$
S_L = 3|I_{AB}|^2Z_\Delta = 3(174.24)(20 - j15) = 10\,454 - j7841\ \text{VA}
$$

$$
S_s = -3V_{ab}I_{AB}^* = -3(330)(13.2\angle -36.87^\circ) = -10\,454 + j7841\ \text{VA}
$$

**Check:** $S_s + S_L = 0$ ✓. The load is capacitive ($Q < 0$), so it supplies reactive power, and the source absorbs it.

> [!warning] Notes check
> - $S_s$: the notes multiply the **line** voltage $330\angle 0^\circ$ by the **line** current $22.86\angle 6.87^\circ$. In a Δ these don't belong to the same element, and the result, $3(-7491 + j900.9)$, doesn't balance the load. Use the phase pair $V_{ab}$ and $I_{AB}$ (or the Y-equivalent pair $V_{an}$ and $I_a$).
> - $S_L$: the notes' bracket $10\,454.85 - j7841$ is already the total (it's $|I_a|^2Z_\Delta$, and $|I_a|^2 = 3|I_{AB}|^2$), so the extra factor of 3 makes it three times too big.
> - The notes write $I_a = \frac{V_{an}}{Z_\Delta/3}$ as the formula but then (correctly) use $I_{AB} = \frac{V_{ab}}{Z_\Delta}$. There's no $V_{an}$ in a Δ source unless you first convert it to a Y.

### Balanced Δ-Y

> [!info] What you're learning
> - **About:** A Δ source feeding a Y load.
> - **Goal:** Convert the source to its Y equivalent and reuse the per-phase method.
> - **Connects to:** The Y–Δ voltage relations and the per-phase Y-Y method.

![[ele-302-3ph-delta-y.svg]]
*Figure 12.6: Balanced Δ source feeding a balanced Y load.*

Convert the source to Y: $V_{an} = \frac{V_{ab}}{\sqrt{3}}\angle -30^\circ$. Then the single-phase equivalent gives

$$
I_a = \frac{V_{an}}{Z_Y} = \frac{V_{ab}\angle -30^\circ}{\sqrt{3}\,Z_Y} \tag{12.13}
$$

The notes reach the same result with KVL around the loop through two load arms: $Z_Y(I_a - I_b) = V_{ab}$, and $I_a - I_b = I_a(1 - 1\angle -120^\circ) = \sqrt{3}I_a\angle 30^\circ$.

#### Example 12.4: Balanced Δ-Y

In Figure 12.6, $V_{ab} = 210\angle 0^\circ$ V rms (positive sequence) and $Z_Y = 40 + j25 = 47.17\angle 32.01^\circ\ \Omega$. Find the line currents and the complex power absorbed by the source and by the load.

**Line currents.**

$$
I_a = \frac{210\angle -30^\circ}{\sqrt{3}(47.17\angle 32.01^\circ)} = 2.57\angle -62.01^\circ\ \text{A}, \quad I_b = 2.57\angle 177.99^\circ\ \text{A}, \quad I_c = 2.57\angle 57.99^\circ\ \text{A}
$$

**Powers.** The Y-equivalent source phase is $V_{an} = \frac{210}{\sqrt{3}}\angle -30^\circ = 121.2\angle -30^\circ$ V.

$$
S_L = 3|I_a|^2Z_Y = 3(6.606)(40 + j25) = 3(264.2 + j165.2) = 792.8 + j495.5\ \text{VA}
$$

$$
S_s = -3V_{an}I_a^* = -3(121.2\angle -30^\circ)(2.57\angle 62.01^\circ) = -792.8 - j495.5\ \text{VA}
$$

**Check:** $S_s + S_L = 0$ ✓.

> [!warning] Notes check
> - The notes' formula reads $I_a = \frac{V_{ab}}{Z_Y/\sqrt{3}}\angle -30^\circ$, but their number, $2.57$ A, comes from $\frac{V_{ab}}{\sqrt{3}Z_Y}$. Dividing by $Z_Y/\sqrt{3}$ would give 7.71 A.
> - $I_b = I_a\angle -120^\circ$ is at $-182^\circ$, which is $+178^\circ$, not $-178^\circ$.
> - The notes' $S_s = 3(-254.1 - j476.7)$ doesn't balance the load. With the Y-equivalent phase voltage it's $-3(264.2 + j165.2)$. The load power, $3(264.68 + j165.42)$, is right.

### All four combinations at a glance

Every balanced combination is solved the same way: convert each Δ to its Y equivalent, solve phase a with the per-phase circuit, then convert back if the question asks for Δ quantities.

| Tool | Formula | Comes from |
|---|---|---|
| Δ load → Y | $Z_Y = Z_\Delta/3$ | (12.5) |
| Δ source → Y | $V_{an} = \frac{V_{ab}}{\sqrt{3}}\angle -30^\circ$ | Undoing (12.3): the line voltage leads by $30^\circ$, so step back $30^\circ$ |
| Back to Δ load currents | $I_{AB} = \frac{I_a}{\sqrt{3}}\angle +30^\circ$ | Undoing (12.4): the line current lags by $30^\circ$, so step forward $30^\circ$ |

With **no line impedance** a Δ load needs no conversion at all: each side sits across a line voltage, so $I_{AB} = V_{AB}/Z_\Delta$ (in Δ-Δ, $V_{AB}$ is just the source's $V_{ab}$).

> [!warning] Pair each current with its own impedance: $3|I_{AB}|^2Z_\Delta$ or $3|I_a|^2Z_Y$. Never $3|I_a|^2Z_\Delta$ (a line current through a Δ side), and never a line voltage times a line current.

> [!example] Δ-Δ, positive sequence, $V_{ab} = 240\angle 0^\circ$ V, $Z_\Delta = 24 + j18 = 30\angle 36.87^\circ\ \Omega$, no line impedance.
> - **Shortcut:** $I_{AB} = 240\angle 0^\circ / 30\angle 36.87^\circ = 8\angle -36.87^\circ$ A, then $I_a = \sqrt{3}(8)\angle(-36.87^\circ - 30^\circ) = 13.86\angle -66.87^\circ$ A.
> - **Power:** $P = 3|I_{AB}|^2R = 3(64)(24) = 4608$ W. Cross-check: $\sqrt{3}(240)(13.86)\cos 36.87^\circ = 4608$ W, with $V_L = V_{ab}$ because it's a Δ.
> - **Y-Y route:** $V_{an} = 138.56\angle -30^\circ$ V and $Z_Y = 8 + j6 = 10\angle 36.87^\circ\ \Omega$, so $I_a = 13.86\angle -66.87^\circ$ A. Both routes agree.

### Unbalanced Systems

> [!info] What you're learning
> - **About:** What happens when the three load impedances aren't equal.
> - **Goal:** Find the floating neutral voltage with one nodal equation, then each line current and the power.
> - **Connects to:** The neutral KCL from the Y-Y section, which no longer cancels.

A system is **unbalanced** when the source voltages differ, or (more often) when the three load impedances aren't equal. Then the sum in the neutral KCL no longer cancels:

$$
\frac{V_{an} - V_N}{Z_A} + \frac{V_{bn} - V_N}{Z_B} + \frac{V_{cn} - V_N}{Z_C} = 0 \tag{12.14}
$$

and $V_N \ne 0$. The load's neutral **floats** away from the source's, the phases interact, and the per-phase shortcut is gone. Solve (12.14) for $V_N$ (it's one nodal equation), then each line current is $I_a = \frac{V_{an} - V_N}{Z_A}$, and so on.

![[ele-302-3ph-unbalanced.svg]]
*Figure 12.7: Unbalanced Y load with no neutral wire. Without a wire to pin it, $V_N$ settles wherever KCL puts it.*

> [!note] With a neutral wire (and no impedance in it), $V_N = 0$ is forced, each phase is its own loop again ($I_a = V_{an}/Z_A$), and the neutral carries $I_a + I_b + I_c \ne 0$. The examples below have no neutral wire, which is the harder case.

**Solving (12.14) in one line.** Collect the $V_N$ terms:

$$
V_N = \frac{\dfrac{V_{an}}{Z_A} + \dfrac{V_{bn}}{Z_B} + \dfrac{V_{cn}}{Z_C}}{\dfrac{1}{Z_A} + \dfrac{1}{Z_B} + \dfrac{1}{Z_C}}
$$

Each source voltage is weighted by how easily its arm conducts ($1/Z$). So $N$ drifts *towards* the tips of the arms that conduct best and *away from* the weakest one. The arm voltages are $V_{AN} = V_{an} - V_N$ and so on, so the weakly loaded arm ends up with **more** than $V_p$. That's why a broken neutral in a building can burn out the devices on the lightly loaded phase.

**Link to the neutral current.** The numerator is exactly the current a neutral wire would carry ($I_n = \sum V_{xn}/Z_x$ when $V_N = 0$). So $V_N$ without the wire $= I_n$ with the wire $\div \sum 1/Z_x$. They always have the same angle.

> [!example] $V_{an} = 120\angle 0^\circ$ V (positive sequence), $Z_A = Z_B = 10\ \Omega$, $Z_C = 20\ \Omega$.
>
> | | No neutral wire | With neutral wire |
> |---|---|---|
> | $V_N$ | $\frac{12 + 12\angle -120^\circ + 6\angle 120^\circ}{0.25} = 24\angle -60^\circ$ V | $0$ |
> | Currents | $I_a = 11.0\angle 10.9^\circ$, $I_b = 11.0\angle -130.9^\circ$, $I_c = 7.2\angle 120^\circ$ A (sum to 0 ✓) | $I_a = 12\angle 0^\circ$, $I_b = 12\angle -120^\circ$, $I_c = 6\angle 120^\circ$ A |
> | Arm voltages | 110 V, 110 V, **144 V** | 120 V each |
> | Neutral | — | $I_n = 6\angle -60^\circ$ A |
> | Total $P$ | $1209.6 + 1209.6 + 1036.8 = 3456$ W | $1440 + 1440 + 720 = 3600$ W |
>
> With the wire, each phase is its own loop and each current takes its own voltage's angle (the arms are resistive). Watch for the balanced-system habit here: $I_c = 120/20 = 6$ A, not 12 A.

#### Example 12.5: Unbalanced load, three wires

In Figure 12.7, $V_{an} = 100\angle 0^\circ$, $V_{bn} = 100\angle -120^\circ$, $V_{cn} = 100\angle 120^\circ$ V rms, and the load is $Z_A = 8\ \Omega$, $Z_B = j6\ \Omega$, $Z_C = -j6\ \Omega$. Find $V_N$, the line currents, and the power absorbed by the load.

**Neutral voltage.** Solve (12.14):

$$
\frac{100 - V_N}{8} + \frac{100\angle -120^\circ - V_N}{j6} + \frac{100\angle 120^\circ - V_N}{-j6} = 0 \ \Rightarrow\ V_N = -130.9\ \text{V}
$$

(The $\frac{V_N}{j6}$ and $\frac{V_N}{-j6}$ terms cancel, so $V_N$ is real here.)

**Line currents.**

$$
I_a = \frac{100 + 130.9}{8} = 28.87\angle 0^\circ\ \text{A}, \quad I_b = \frac{100\angle -120^\circ + 130.9}{j6} = 19.76\angle -136.9^\circ\ \text{A}, \quad I_c = 19.76\angle 136.9^\circ\ \text{A}
$$

Check KCL: $28.87 + 2(19.76\cos 136.9^\circ) = 28.87 - 28.87 = 0$ ✓.

**Load power.** Only $Z_A$ absorbs real power: $P = 28.87^2 \times 8 = 6667$ W. The inductor and capacitor carry equal currents, so their reactive powers ($+j2343$ and $-j2343$) cancel: $S_L = 6667$ VA.

> [!note] The notes stop at $V_N = -130.94$ V. The currents and power above finish the problem.

#### Example 12.6: Unbalanced load with source and load power

Same circuit, now with $V_{an} = 120\angle 0^\circ$, $V_{bn} = 120\angle -120^\circ$, $V_{cn} = 120\angle 120^\circ$ V rms, and $Z_A = j5\ \Omega$, $Z_B = 10\ \Omega$, $Z_C = -j10\ \Omega$. Find $V_N$, the line currents, and the complex power absorbed by each source phase and each load arm.

**Neutral voltage** from (12.14): $V_N = 120 - j283.9 = 308.2\angle -67.1^\circ$ V.

**Line currents.**

$$
I_a = \frac{V_{an} - V_N}{j5} = 56.78\ \text{A}, \quad I_b = \frac{V_{bn} - V_N}{10} = -18 + j18\ \text{A}, \quad I_c = \frac{V_{cn} - V_N}{-j10} = -38.78 - j18\ \text{A}
$$

**Powers.**

| Phase | Absorbed by the source, $-V_{xn}I_x^*$ | Absorbed by the load, $\lvert I_x\rvert^2Z_x$ |
|---|---|---|
| a | $-6814$ VA | $j16\,122$ VA |
| b | $791 - j2951$ VA | $6480$ VA |
| c | $-456 + j5111$ VA | $-j18\,282$ VA |
| **Total** | $-6480 + j2160$ VA | $6480 - j2160$ VA |

**Check:** the two totals add to zero ✓. Notice phase b's source absorbs real power (+791 W) while phases a and c deliver. In an unbalanced system the individual phases can do very different things.

> [!note] The notes' $-j18\,276$ and $\pm j2156$ differ from these in the last digits because of rounding. Their last line says "absorbed by the three-phase source" above the **load** total.

## Key formulas

**Balanced voltages (positive sequence, rms)**

$$
V_{an} = V_p\angle 0^\circ, \quad V_{bn} = V_p\angle -120^\circ, \quad V_{cn} = V_p\angle 120^\circ, \qquad V_{an} + V_{bn} + V_{cn} = 0 \tag{12.1–12.2}
$$

**Line vs phase**

| | Voltage | Current |
|---|---|---|
| Y | $V_L = \sqrt{3}V_p\angle +30^\circ$ | $I_L = I_p$ |
| Δ | $V_L = V_p$ | $I_L = \sqrt{3}I_p\angle -30^\circ$ |

**Conversions**

$$
Z_Y = \frac{Z_\Delta}{3}, \qquad V_{an} = \frac{V_{ab}}{\sqrt{3}}\angle -30^\circ \tag{12.5}
$$

**Per-phase equivalent (balanced only)**

$$
I_a = \frac{V_{an}}{Z_Y}, \qquad I_b = I_a\angle -120^\circ, \qquad I_c = I_a\angle 120^\circ \tag{12.6}
$$

**Power (balanced)**

$$
P = 3V_pI_p\cos\theta = \sqrt{3}V_LI_L\cos\theta, \qquad Q = \sqrt{3}V_LI_L\sin\theta, \qquad S = 3V_pI_p^* = 3|I_p|^2Z_p \tag{12.9–12.10}
$$

- $\theta$ = load impedance angle (phase voltage to phase current)
- All values rms

**Power factor and correction**

$$
\text{pf} = \cos\theta = \frac{P}{|S|} = \frac{R}{|Z|}, \qquad Q_C = P_p(\tan\theta_\text{old} - \tan\theta_\text{new}), \qquad C = \frac{Q_C}{\omega V^2}
$$

- Lagging = inductive ($\theta > 0$), leading = capacitive ($\theta < 0$)
- $V$ = voltage across the capacitor ($V_L$ in Δ, $V_p$ in Y)

**Power check**

$$
S_{\text{source}} + S_{\text{lines}} + S_{\text{load}} = 0, \qquad S_{\text{source}} = -3V_pI_p^* \tag{12.11}
$$

**Unbalanced Y load, no neutral wire**

$$
\frac{V_{an} - V_N}{Z_A} + \frac{V_{bn} - V_N}{Z_B} + \frac{V_{cn} - V_N}{Z_C} = 0, \qquad I_a = \frac{V_{an} - V_N}{Z_A} \tag{12.14}
$$

## Solving the problems

| The question asks you to… | Type | Worked in |
|---|---|---|
| find line or phase currents in a balanced system | Balanced system | Examples 12.1–12.4 |
| find total, per-phase or line power | Balanced power | Examples 12.1–12.4 |
| solve a system with unequal loads | Unbalanced | Examples 12.5, 12.6 |

### Balanced system

1. **Identify the connections**: Y or Δ source, Y or Δ load. Note whether you're given phase or line voltages.
2. **Convert to Y-Y.** Δ load: $Z_Y = Z_\Delta/3$. Δ source: $V_{an} = \frac{V_{ab}}{\sqrt{3}}\angle -30^\circ$.
3. **Single-phase equivalent:** $I_a = \frac{V_{an}}{Z_Y + Z_\ell}$.
4. **Shift** for b and c: $-120^\circ$ and $+120^\circ$ (positive sequence).
5. **Go back to the real load** if it's a Δ: $I_{AB} = \frac{I_a}{\sqrt{3}}\angle 30^\circ$, and $V_{AB} = \sqrt{3}V_{AN}\angle 30^\circ$.
6. If there's no line impedance and the load is a Δ, you can skip the conversion: $I_{AB} = V_{AB}/Z_\Delta$ directly.

### Balanced power

1. Pick **one element** and use its own voltage and current: $S_p = V_pI_p^* = |I_p|^2Z_p$.
2. Multiply by 3 **once**. If a number is already a total, don't multiply it again.
3. Or use $P = \sqrt{3}V_LI_L\cos\theta$, with $\theta$ the load impedance angle and $V_L$ measured **at the load**.
4. Or use $P = 3I_L^2R_Y$, with only the load's resistance (not the line's).
5. **Balance check:** source $+$ lines $+$ load $= 0$.

### Unbalanced

1. Write (12.14), the one nodal equation at the load neutral (with a neutral wire, $V_N = 0$ and you can skip this step).
2. Solve for $V_N$. A calculator with complex mode saves a lot of time.
3. $I_x = \frac{V_{xn} - V_N}{Z_x}$ for each phase. Check that they add to zero.
4. Power per arm: $|I_x|^2Z_x$. Add the three; there's no $\times 3$ shortcut.

## Common mistakes

- Multiplying by 3 a number that's already a three-phase total
- Using the **line** current through a **Δ** impedance. Inside a Δ the current is $I_p = I_L/\sqrt{3}$
- Multiplying a line voltage by a line current in $S = VI^*$. Each product needs one element's own voltage and current
- Mixing up which connection gets the $\sqrt{3}$ on voltage (Y) and which on current (Δ)
- Getting the $30^\circ$ backwards: Y line voltage **leads**, Δ line current **lags** (positive sequence)
- Using $Z_\Delta$ instead of $Z_\Delta/3$ in the per-phase equivalent
- Taking $\theta$ in $\sqrt{3}V_LI_L\cos\theta$ as the angle between line voltage and line current
- Using the **source's** line voltage in $\sqrt{3}V_LI_L\cos\theta$ when there's line impedance. Use the voltage at the load
- Including the line resistance in "power delivered to the load", or using $I^2|Z|$ instead of $I^2R$
- Pairing $R_\Delta$ with the line current. Use $R_Y$ with $I_L$, or $R_\Delta$ with $I_\Delta$
- In $C = Q_C/(\omega V^2)$, using $V_p$ for capacitors connected in Δ (they see $V_L$), or the total $Q$ instead of the per-phase $Q$
- Using the per-phase shortcut on an **unbalanced** load. Solve for $V_N$ first
- Mixing rms and peak. Everything in this chapter is rms unless it's written as $\sqrt{2}V_p\cos\omega t$
- Rounding an angle like $-182^\circ$ to $-178^\circ$. Add or subtract $360^\circ$ to tidy an angle ($-182^\circ = 178^\circ$)
