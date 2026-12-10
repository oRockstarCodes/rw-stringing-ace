---
title: "9. MOSFET: Introduction & Operation"
tags:
  - pcs224
---
## Overview

> [!info] Readings Neamen **10.1.1, 10.3.1, 10.3.2** · weeks 9–10

The **MOSFET** (metal-oxide-semiconductor field-effect transistor) is the switch that every digital chip is made of, with billions of them on one die. It's a p-n junction device like the diode, but the current is controlled by a **voltage on an insulated gate**, so the gate draws almost no current.

The chapter comes down to five ideas:

1. A MOSFET is a **capacitor** (gate metal, oxide, semiconductor) sitting on top of **two back-to-back p-n junctions** (source and drain). With no gate voltage, one junction is always reverse-biased, so no current flows: the switch is **off**.
2. The gate voltage sets the **mode** of the surface under the oxide: **accumulation**, **depletion**, or **inversion**. In inversion, a thin layer of electrons (the **channel**) connects source and drain: the switch is **on**.
3. Band diagrams show the same thing: the gate voltage bends the bands near the oxide, and inversion is when the surface has bent so far that it looks n-type.
4. At small $V_{DS}$ the channel is a resistor whose conductance grows with $V_{GS} - V_T$.
5. At larger $V_{DS}$ the channel thins out at the drain end and **pinches off** at $V_{DS}(sat) = V_{GS} - V_T$. Beyond that the current **saturates** at $I_D = K_n(V_{GS} - V_T)^2$.

> [!note] This chapter uses the threshold voltage $V_T$ as a given number. Where it comes from (work functions, oxide charge, depletion charge) is [[ch10-cmos-work-function-flat-band|Chapter 10]] and [[ch11-threshold-voltage-and-mos-cv|Chapter 11]].

## Notes

### Introduction to the MOSFET

> [!info] What you're learning
> - **About:** What a MOSFET is made of and why it's off by default.
> - **Goal:** Name the parts of an n-channel and a p-channel MOSFET and explain how the gate turns the channel on.
> - **Connects to:** p-n junctions and reverse bias from Ch 7.

**Anatomy.** An n-channel MOSFET (**NMOS**) is built on a **p-type substrate** (also called the body):

- Two heavily doped **n⁺ regions**, the **source** (S) and the **drain** (D), sit in the substrate a distance $L$ apart. $L$ is the **channel length**, and the device's width (into the page) is $W$.
- Between them, the surface is covered by a thin insulating layer of **oxide** (SiO₂), typically $20$ to $200$ Å thick ($1\ \text{Å} = 10^{-10}$ m).
- On top of the oxide is the **gate** (G), a metal or heavily doped polysilicon electrode.

The name reads straight down through the gate: **M**etal, **O**xide, **S**emiconductor. "Field effect" means the gate controls the current through the *electric field* it creates in the substrate, not by injecting current. The oxide is an insulator, so essentially **no current flows into the gate**.

A MOSFET is used two ways: as a **voltage-controlled switch** (digital circuits, where its small size lets millions fit on a chip) and as a **voltage-controlled current source** (amplifiers, for voltage and power gain).

**Off by default: two back-to-back junctions.** Follow a path from source to drain: n⁺, then p (substrate), then n⁺. That's two p-n junctions pointing in opposite directions. Ground the source and substrate and apply $V_{DS} > 0$ to the drain:

- the source-substrate junction has zero bias;
- the drain-substrate junction has the n side (drain) positive, which is **reverse bias** ([[ch07-pn-junction#Applying a voltage: forward and reverse bias|Chapter 7]]).

So with $V_{GS} = 0$ the drain junction blocks the current. Only that junction's tiny reverse saturation current flows. This is the **off** state.

#### Example 9.1: The off state

An NMOS has $V_{GS} = 0$, source and substrate grounded, and a large positive $V_{DS}$.

**(a) Which junction is reverse-biased?** The **drain**-substrate junction, because the drain (n side) is held positive relative to the p substrate.

**(b) What is $I_D$?** Not exactly zero. It's the **reverse saturation current of the drain junction**, the small minority-carrier current from Chapter 7, which hardly changes with $V_{DS}$.

**Turning it on.** Now make the gate positive. The gate and the substrate form a capacitor, so a positive charge on the gate pulls an equal negative charge into the substrate just under the oxide:

1. First, holes (the substrate's majority carriers) are **pushed away** from the surface. That uncovers fixed, negative acceptor ions, a **depletion region** of depth $x_d$. It's the same kind of depletion region as in a p-n junction, but induced by the gate.
2. Electrons are **attracted** toward the surface at the same time.
3. Once $V_{GS}$ passes the **threshold voltage** $V_T$, there are more electrons than holes at the surface. That thin layer is effectively **n-type**, so it's called the **inversion layer**, or the **channel**. It joins the n⁺ source to the n⁺ drain, and current can flow. This is the **on** state.

**The PMOS is the mirror image.** A p-channel MOSFET (**PMOS**) has an **n-type** substrate with **p⁺** source and drain. A **negative** gate voltage attracts holes to the surface and forms a channel of **holes**. Everything flips sign: the gate goes negative, the drain goes negative (relative to the source), and holes carry the current.

| | NMOS | PMOS |
| --- | --- | --- |
| Substrate | p-type | n-type |
| Source, drain | n⁺ | p⁺ |
| Channel carriers | electrons | holes |
| Gate voltage to turn on | positive, $V_{GS} > V_{TN}$ | negative, $V_{GS} < V_{TP}$ |
| Drain voltage (source as reference) | positive | negative |

#### Example 9.2: PMOS checks

**(a) Which describes a PMOS?** It has a **p-type drain and source**. It's not an n-channel device, its substrate under the gate is n-type, and its current is carried by holes.

**(b) How is it biased?** With the source as reference, a **negative** voltage on the gate and a **negative** voltage on the drain.

**(c) What makes up the net induced charge under the oxide when it's on?** Count the contributions:

- holes attracted to the surface ✓ (positive)
- electrons pushed away from the surface ✓ (this is what exposes the donors)
- exposed donor ions ✓ (positive, fixed)
- acceptor atoms ✗ (an n-type substrate has none)
- electrons attracted to the surface ✗ (the gate is negative, so it repels them)

So **three** of the five contribute, and together they give positive charge, balancing the negative gate.

### Modes of operation

> [!info] What you're learning
> - **About:** The three states of the surface under the gate.
> - **Goal:** Identify accumulation, depletion and inversion from $V_{GS}$, and say what charge is under the oxide in each.
> - **Connects to:** The MOS capacitor above.

The gate voltage puts the surface of an NMOS in one of three modes:

| Mode | Gate voltage (first version) | What happens under the oxide | Surface looks | Transistor |
| --- | --- | --- | --- | --- |
| **Accumulation** | $V_{GS} < 0$ | Holes are **attracted** and pile up at the oxide | more p-type | off |
| **Depletion** | $0 < V_{GS} < V_{TN}$ | Holes are **repelled**, exposing fixed − acceptor ions. A few electrons arrive, but not many | less p-type | off |
| **Threshold** | $V_{GS} = V_{TN}$ | Electrons at the surface now equal the substrate's hole concentration; the depletion region reaches its **maximum** width | as n-type as the bulk is p-type | turning on |
| **Inversion** | $V_{GS} > V_{TN}$ | Electrons are strongly attracted and form the channel. The depletion region **stops growing** | n-type | **on** |

> [!warning] The boundary between accumulation and depletion is really the **flat-band voltage** $V_{FB}$, not $0$. The table above is the simple version the course starts with, which assumes the gate and substrate have the same work function and the oxide holds no charge. [[ch10-cmos-work-function-flat-band#Flat-band voltage|Chapter 10]] corrects it to: accumulation for $V_{GS} < V_{FB}$, depletion for $V_{FB} < V_{GS} < V_{TN}$.

**Why the depletion region stops growing in inversion.** Below threshold, the only way the substrate can supply more negative charge is to push holes further away, which widens the depletion region. Above threshold, it's much cheaper to just **add electrons** to the inversion layer. The electron concentration there rises *exponentially* with the surface potential, so a tiny extra bend in the bands brings a flood of electrons. Those electrons sit right at the surface and **shield** the rest of the substrate from any further gate field. So in inversion, extra gate charge is matched by extra channel electrons, and the depletion width stays at its maximum $x_{dT}$ ([[ch11-threshold-voltage-and-mos-cv#Depletion layer thickness|Chapter 11]] computes it).

**PMOS modes** are the same with every sign reversed:

| Mode | Gate voltage (first version) | What happens under the oxide |
| --- | --- | --- |
| Accumulation | $V_{GS} > 0$ | Electrons attracted; surface more n-type |
| Depletion | $V_{TP} < V_{GS} < 0$ | Electrons repelled, exposing + donor ions |
| Inversion | $V_{GS} < V_{TP}$ | Holes attracted, forming a p-type channel; depletion width stops at its maximum |

#### Example 9.3: Why does the current increase?

**(a)** Raising the gate voltage of an NMOS that's on increases $I_D$. Why? <span class="answer-starts"></span>Because **the conductivity of the channel increases**: a higher $V_{GS}$ puts more electrons in the inversion layer, and $\sigma = en\mu_n$ ([[ch03-intro-to-semiconductors#Drift current and mobility|Chapter 3]]). It's not that "higher voltage always means more current", and the electrons don't drift faster because of the gate (its field points into the substrate, not along the channel).

**(b)** Raising the drain voltage (at small $V_{DS}$) also increases $I_D$. Why? <span class="answer-starts"></span>Because the **electrons drift faster**: $V_{DS}$ sets the field *along* the channel, and the drift speed is $v_d = \mu_nE$. It doesn't add electrons to the channel (it actually removes a few at the drain end, see below).

### Charge and energy diagrams

> [!info] What you're learning
> - **About:** Drawing the band diagram and charge diagram of a MOS capacitor.
> - **Goal:** Sketch the bands and the charges in each mode, and define the surface potential.
> - **Connects to:** Band bending in the p-n junction from Ch 7.

**The rule that sets the Fermi levels.** Exactly as for the diode ([[ch07-pn-junction#Applying a voltage: forward and reverse bias|Eq. 7.9b]]), an applied voltage separates the Fermi levels on the two sides by the applied energy. With the substrate as reference:

$$
E_{Fm} - E_{Fp} = (-e)V_{GS} \tag{9.1}
$$

where $E_{Fm}$ is the Fermi level in the gate metal and $E_{Fp}$ the Fermi level in the p-type substrate. A **positive** gate voltage puts the metal's Fermi level **below** the substrate's (electron energies are $-e$ times potentials). In each material, $E_F$ is a flat line, since no current flows through the oxide.

**Three-step recipe** for a band diagram:

1. Draw $E_{Fm}$ in the metal and $E_{Fp}$ in the substrate, separated by Eq. (9.1).
2. Far from the oxide (the **bulk**), draw the substrate's bands as for any p-type material: $E_F$ below $E_i$ ([[ch06-carrier-concentrations#Where is the Fermi level?|Chapter 6]]).
3. Near the oxide, **bend** the bands according to the electric potential energy. A positive gate lowers electron energy near the surface, so the bands bend **down**; a negative gate bends them **up**.

![[pcs-224-mos-modes.svg]]
*Figure 9.1: Band diagrams of an ideal NMOS capacitor (gate on the left, oxide, then the p substrate) in its three modes. $E_F$ in the substrate is flat; the gate's Fermi level $E_{Fm}$ moves by $-eV_{GS}$. Accumulation: bands bend up, $E_v$ approaches $E_F$, and holes pile up at the surface. Depletion: bands bend down, holes leave, and negative acceptor ions are exposed. Inversion: the bands bend so far that $E_i$ drops below $E_F$ at the surface, which is the n-type condition, so an electron layer forms; the depletion width has reached its maximum. Not to scale, and the work-function difference is ignored (Chapter 10 adds it).*

**Reading the diagram.** At the surface, the gap between $E_F$ and the band edges tells you the carrier type, just as in [[ch06-carrier-concentrations#Where is the Fermi level?|Chapter 6]]:

- $E_F$ close to $E_v$ (accumulation): lots of holes, more p-type than the bulk.
- $E_F$ near $E_i$ (depletion): few carriers of either kind.
- $E_F$ above $E_i$ (inversion): electrons outnumber holes, so the surface is n-type, even though it's in a p-type substrate.

**Charge diagrams.** Draw the charge per unit area (written with a prime, $Q'$, in C/cm²) on each side of the oxide. The area is the gate area $A = LW$.

| Mode | Gate charge $Q'_m$ | Substrate charge |
| --- | --- | --- |
| Accumulation | negative: extra **electrons** in the metal | $Q'_{acc}$: a positive layer of accumulated **holes** right at the surface |
| Depletion | positive: electrons removed, leaving positive **metal ions** | $Q'_{SD} = -eN_ax_d$: the exposed **acceptor ions**, a wide block of depth $x_d$ |
| Inversion | positive, larger | $Q'_{SD}(\max) = -eN_ax_{dT}$ (block stops growing) **plus** $Q'_n$, a thin sheet of channel **electrons** at the surface |

The whole structure is neutral, so the gate charge always balances the substrate charge. The metal's charge is a thin sheet, like a capacitor plate, and so is the inversion layer. The depletion charge is spread out, just like one side of a p-n junction. In fact the MOS capacitor is a **one-sided junction** ([[ch08-junction-capacitance-and-optoelectronics#Junction capacitance|Chapter 8]]): the metal side is effectively infinitely doped, so all the depletion is in the semiconductor.

**Surface potential.** The total band bending, measured as a potential, is the **surface potential**:

$$
\phi_s = \phi(\text{surface}) - \phi(\text{bulk}) \tag{9.2}
$$

It's the "height of the hill" across the depletion region. $\phi_s < 0$ in accumulation, $\phi_s > 0$ in depletion and inversion. The **threshold** of inversion is when the surface has bent so far that $E_i$ at the surface sits as far **below** $E_F$ as it sits **above** $E_F$ in the bulk. Then the surface is exactly as n-type as the bulk is p-type, and

$$
\phi_{sT} = 2|\phi_{Fp}| \tag{9.3}
$$

where $e|\phi_{Fp}| = E_{Fi} - E_F$ in the bulk. [[ch11-threshold-voltage-and-mos-cv#Depletion layer thickness|Chapter 11]] turns this into numbers.

#### Example 9.4: Reading the bands with a positive gate

An NMOS has a positive gate voltage, putting it in depletion.

**(a) Field direction in the depletion region?** The gate is positive and the exposed acceptor ions are negative, so the field points **from the gate into the substrate** (away from the oxide).

**(b) Electric potential?** Potential decreases along the field, so it's **highest at the oxide** and falls going into the substrate: uphill toward the gate.

**(c) Electron energy?** Electron energy is $-e\phi$, so it's the opposite: **lowest at the oxide** and uphill going into the substrate. That's why the bands bend **down** at the surface in Figure 9.1.

**(d) What is $Q'_m$ made of?** The gate is positive, so electrons have been pulled off it. $Q'_m$ is the uncovered positive charge of the **metal ions**, not "holes in the metal".

### I–V behaviour and saturation

> [!info] What you're learning
> - **About:** How $V_{GS}$ and $V_{DS}$ together set the drain current.
> - **Goal:** Use the linear, non-saturation and saturation equations, decide which region a MOSFET is in, and do the same for a PMOS.
> - **Connects to:** Drift current from Ch 3 and the inversion charge above.

**Notation.** $V_{DS} = V_D - V_S$ (drain minus source), $V_{SD} = V_S - V_D = -V_{DS}$, and the same pattern for $V_{GS}$, $V_{GD}$ and so on. $I_D$ is the current flowing **into the drain terminal** (for an NMOS: in at the drain, along the channel, out at the source). The oxide blocks any gate current, so $I_S = I_D$. The electrons themselves move source to drain, opposite to the conventional current.

**Small $V_{DS}$: the channel is a resistor.** For a small drain voltage the channel is just a thin slab of n-type material, so it obeys Ohm's law ([[ch03-intro-to-semiconductors#Drift current and mobility|Chapter 3]]):

$$
I_D = \frac{V_{DS}}{R}, \qquad R = \frac{L}{\sigma A_L}, \qquad \sigma = en_s\mu_n, \qquad A_L = Wt_c
$$

Here $n_s$ is the electron concentration in the channel, $\mu_n$ the electron mobility, and $A_L$ the cross-section the current flows through: the width $W$ times the channel thickness $t_c$. Put it together, and notice that $en_st_c$ is just the channel's charge per unit gate area:

$$
I_D = V_{DS}\,\frac{W}{L}\,\mu_n|Q'_n|, \qquad |Q'_n| = en_st_c \tag{9.4}
$$

**The channel charge comes from the gate voltage.** The gate and the channel are two plates of a capacitor with the oxide between them, so every extra volt above threshold adds charge $C'_{ox}$ per unit area:

$$
|Q'_n| = C'_{ox}(V_{GS} - V_T), \qquad C'_{ox} = \frac{\varepsilon_{ox}}{t_{ox}}, \qquad \varepsilon_{ox} = 3.9\,\varepsilon_0 \tag{9.5}
$$

$C'_{ox}$ is the oxide capacitance per unit area and $t_{ox}$ the oxide thickness. (Why exactly $V_{GS} - V_T$: above threshold the depletion charge and $\phi_s$ stop changing, so all the *extra* gate voltage drops across the oxide and goes into channel charge. [[ch11-threshold-voltage-and-mos-cv#Threshold voltage|Chapter 11]] does this carefully.)

So at small $V_{DS}$:

$$
I_D = g_dV_{DS}, \qquad g_d = \frac{W}{L}\,\mu_nC'_{ox}(V_{GS} - V_T) \tag{9.6}
$$

where $g_d$ is the channel conductance. Below threshold $g_d = 0$. Above it, $I_D$ against $V_{DS}$ is a straight line whose slope grows with $V_{GS}$. A wider channel ($W$), a shorter one ($L$), higher mobility or a thinner oxide (bigger $C'_{ox}$) all give more current.

#### Example 9.5: More current

An enhancement-mode silicon MOSFET carries a current at some $V_{DS}$. Which change, with everything else equal, gives more current?

From Eq. (9.6), $I_D \propto \dfrac{W}{L}\mu C'_{ox}(V_{GS} - V_T)$:

- a **lower** gate voltage: less channel charge, **less** current;
- a PMOS instead: holes have lower mobility than electrons, **less** current;
- a **longer** channel $L$: **less** current;
- a **wider** channel $W$: **more** current. ✓

And if an NMOS already in inversion has its $V_{GS}$ raised further at small $V_{DS}$, $I_D$ **increases**, because the inversion charge and the channel conductance both grow.

<span class="answer-ends"></span>

**Larger $V_{DS}$: the channel tapers.** Eq. (9.5) assumed the channel sits at $0$ V everywhere. That's only true at the source. Once current flows, the channel's potential rises from $0$ at the source to $V_{DS}$ at the drain. At a point $x$ along the channel where the potential is $V(x)$, the voltage across the oxide is $V_{GS} - V(x)$, so:

- near the **source**, the oxide sees the full $V_{GS}$, and there's lots of channel charge;
- near the **drain**, the oxide sees only $V_{GS} - V_{DS} = V_{GD}$, so there's **less** channel charge.

The channel is thick at the source and thin at the drain: it **tapers**. A thinner channel conducts less, so as $V_{DS}$ grows, $dI_D/dV_{DS}$ gets smaller and the $I_D$ curve bends over.

**Pinch-off.** The channel charge at the drain end reaches zero when the oxide voltage there drops to the threshold voltage:

$$
V_{GS} - V_{DS}(sat) = V_T \quad\Rightarrow\quad V_{DS}(sat) = V_{GS} - V_T \tag{9.7}
$$

Equivalently, pinch-off happens when $V_{GD} = V_T$. For example, with $V_{GS} = 3$ V and $V_T = 0.5$ V, the channel pinches off at $V_{DS} = 2.5$ V.

**Saturation.** Push $V_{DS}$ past $V_{DS}(sat)$ and the pinch-off point moves slightly back toward the source. Electrons still flow along the channel to the pinch-off point. There they're injected into the depletion region around the drain, where the strong field sweeps them to the drain far too quickly to recombine. The channel between source and pinch-off point still has $V_{DS}(sat)$ across it, so the current stays (almost) fixed. The extra drain voltage just drops across the short depleted gap. This flat part of the curve is the **saturation region**.

> [!tip] Pinch-off doesn't stop the current. It's like a waterfall: once the water reaches the edge it falls, and making the drop higher doesn't change how much water arrives at the edge.

**Who controls what.** The drain current is roughly (**how many** electrons are in the channel) × (**how fast** they move). The gate voltage sets the first: $|Q'_n| = C'_{ox}(V_{GS} - V_T)$ across the oxide. The drain voltage sets the second: it makes the field *along* the channel, and $v_d = \mu_nE$. The source isn't what's controlled, since the n⁺ source holds plenty of electrons and just supplies the channel. That's also why current saturates: past pinch-off the extra $V_{DS}$ no longer speeds up the electrons in the channel (it drops across the gap), so only $V_{GS}$, which changes how many there are, can change $I_D$.

**What "saturation" means.** It's a statement about the $I_D$ curve, not about the device being full: in saturation $I_D$ has levelled off against $V_{DS}$ and depends only on $V_{GS}$ (Eq. 9.9), even though electrons are still flowing at full rate. That is why a MOSFET in saturation works as a voltage-controlled current source (amplifiers), while in the non-saturation region it behaves like a gate-controlled resistor (a closed switch).

**The equations.** Doing Eq. (9.4) properly with a varying $V(x)$ (Neamen 10.3.3) gives the **non-saturation** current:

$$
I_D = K_n\left[2(V_{GS} - V_T)V_{DS} - V_{DS}^2\right], \qquad K_n = \frac{W\mu_nC'_{ox}}{2L}, \qquad V_{DS} < V_{DS}(sat) \tag{9.8}
$$

$K_n$ is the **conduction parameter** (A/V²). For tiny $V_{DS}$ the $V_{DS}^2$ term is negligible and Eq. (9.8) becomes Eq. (9.6), so Eq. (9.8) is the one to use for any $V_{DS}$ below saturation. Substituting $V_{DS} = V_{DS}(sat) = V_{GS} - V_T$ gives the **saturation** current:

$$
I_D = K_n(V_{GS} - V_T)^2, \qquad V_{DS} \ge V_{DS}(sat) \tag{9.9}
$$

![[pcs-224-mosfet-id-vds.svg]]
*Figure 9.2: $I_D$ against $V_{DS}$ for an NMOS with $V_T = 1$ V at three gate voltages. Each curve rises like a parabola (non-saturation, Eq. 9.8) until it meets the dashed curve $I_D = K_nV_{DS}^2$, which is where $V_{DS} = V_{GS} - V_T$. After that it's flat (saturation, Eq. 9.9). The saturation current grows as $(V_{GS} - V_T)^2$: $1$, $4$ and $9$ units.*

<div class="melon-semi" data-view="mosfet">Interactive MOSFET channel and I–V diagram (open this page on the site to use it).</div>

*Figure 9.3: An NMOS with Example 9.8's numbers ($K_n = 0.52$ mA/V², $V_T = 0.6$ V). Left, the cross-section: the gate pulls up a channel of electrons between the n⁺ source and drain, over a depletion region (shaded). Raise $V_{DS}$ and the channel thins toward the drain, then pinches off at $V_{DS} = V_{GS} - V_T$; past that, electrons cross a short depleted gap into the drain. Right, the operating point on $I_D$ against $V_{DS}$, with other gate voltages faint and the dashed edge of saturation. The channel and depletion shapes are schematic, not to scale.*

**NMOS summary:**

1. $V_{GS} < V_{TN}$: **off**, $I_D = 0$.
2. $V_{GS} > V_{TN}$ and $V_{DS} < V_{DS}(sat)$: **non-saturation**, Eq. (9.8).
3. $V_{GS} > V_{TN}$ and $V_{DS} > V_{DS}(sat)$: **saturation**, Eq. (9.9).

#### Example 9.6: Pinch-off concept checks

**(a) Where is the channel charge smallest** (on, before pinch-off)? <span class="answer-starts"></span>**Near the drain**, where the oxide voltage is only $V_{GS} - V_{DS}$.

**(b) Why does the slope $dI_D/dV_{DS}$ shrink** even before saturation? <span class="answer-starts"></span>Because raising $V_{DS}$ reduces the inversion charge near the drain, so the channel **tapers**. (The mobility doesn't drop to zero, and the oxide doesn't change thickness.)

**(c) When does pinch-off begin** if $V_{TN} = 0.8$ V and $V_{GS} = 2.8$ V? <span class="answer-starts"></span>At $V_{DS}(sat) = 2.8 - 0.8 = 2.0$ V.

**(d) Why isn't the current zero at pinch-off?** Electrons reach the pinch-off point and are **swept through the depletion region** to the drain by its strong field.

#### Example 9.7: Which region, and how much current?

An NMOS has $V_{TN} = 1$ V, $V_{GS} = 2$ V and $V_{DS} = 0.5$ V.

**Region.** $V_{GS} > V_{TN}$, so it's on. $V_{DS}(sat) = 2 - 1 = 1$ V, and $V_{DS} = 0.5 < 1$, so it's in **non-saturation**.

**Current**, Eq. (9.8):

$$
I_D = K_n\left[2(1)(0.5) - (0.5)^2\right] = K_n(1 - 0.25) = 0.75\,K_n
$$

#### Example 9.8: A real set of numbers

An NMOS has $W/L = 10$, $\mu_n = 600$ cm²/V·s, a $20$ nm oxide and $V_T = 0.6$ V. Find $K_n$, then $I_D$ at $V_{GS} = 2$ V for $V_{DS} = 0.1$ V and in saturation.

**Oxide capacitance:**

$$
C'_{ox} = \frac{3.9\times8.85\times10^{-14}}{20\times10^{-7}} = 1.73\times10^{-7}\ \text{F/cm}^2
$$

**Conduction parameter:**

$$
K_n = \frac{W\mu_nC'_{ox}}{2L} = \frac{(10)(600)(1.73\times10^{-7})}{2} = 5.2\times10^{-4}\ \text{A/V}^2 = 0.52\ \text{mA/V}^2
$$

(Units: (cm²/V·s)(F/cm²) = F/(V·s) = A/V².)

**At $V_{DS} = 0.1$ V:** $V_{DS}(sat) = 2 - 0.6 = 1.4$ V, so this is non-saturation:

$$
I_D = (0.52\ \text{mA/V}^2)\left[2(1.4)(0.1) - 0.01\right] = 0.14\ \text{mA}
$$

**In saturation** ($V_{DS} \ge 1.4$ V):

$$
I_D = (0.52)(1.4)^2 = 1.0\ \text{mA}
$$

Raising $V_{GS}$ to $3$ V gives $(0.52)(2.4)^2 = 3.0$ mA: $1.7\times$ the overdrive, $3\times$ the current.

<span class="answer-ends"></span>

**Using $V_{GD}$ to find the region.** Eq. (9.7) says saturation starts when $V_{GD}$ falls to $V_T$. So for an NMOS that's on:

- $V_{GD} > V_T$: the channel still reaches the drain, **non-saturation**;
- $V_{GD} \le V_T$: pinched off, **saturation**.

That's often quicker than computing $V_{DS}(sat)$, especially when a circuit fixes $V_{GD}$.

#### Example 9.9: A circuit that fixes $V_{GD}$

An n-channel enhancement MOSFET ($V_T > 0$) has its source grounded, $V_{DS} > 0$ on the drain, and a battery holding the gate at a fixed $V_{GD}$ relative to the drain, so $V_{GS} = V_{GD} + V_{DS}$. Consider $V_{GD} = 0$, $V_T/2$ and $2V_T$. (This is Neamen problem 10.40.)

**(a) Which makes it non-saturated (linear)?** Only $V_{GD} = 2V_T$, since it's the only one above $V_T$. (And it's always on: $V_{GS} = 2V_T + V_{DS} > V_T$.)

**(b) With $V_{DS} = 2V_T/3$, which is in saturation?**

- $V_{GD} = 0$: $V_{GS} = 2V_T/3 < V_T$, so it's **off**.
- $V_{GD} = V_T/2$: $V_{GS} = V_T/2 + 2V_T/3 = 7V_T/6 > V_T$, so it's on, and $V_{GD} < V_T$, so **saturation**. ✓
- $V_{GD} = 2V_T$: on, but non-saturated.

**(c) Sketch $I_D$ against $V_{DS}$.** Substitute $V_{GS} = V_{GD} + V_{DS}$:

| $V_{GD}$ | Turns on when | Region | $I_D$ |
| --- | --- | --- | --- |
| $0$ | $V_{DS} > V_T$ | saturation | $K_n(V_{DS} - V_T)^2$ |
| $V_T/2$ | $V_{DS} > V_T/2$ | saturation | $K_n(V_{DS} - V_T/2)^2$ |
| $2V_T$ | always | non-saturation | $K_n(V_{DS}^2 + 2V_TV_{DS})$ |

The first two are parabolas starting at $V_{DS} = V_T$ and $V_T/2$. The third starts at the origin with slope $2K_nV_T$ and curves upward. (For the third: $V_{GS} - V_T = V_{DS} + V_T$, so $2(V_{DS} + V_T)V_{DS} - V_{DS}^2 = V_{DS}^2 + 2V_TV_{DS}$.)

**PMOS: the hard way.** For a PMOS every voltage and the current are reversed. Written with $V_{GS}$ and $V_{DS}$ (both negative when it's on), it's off for $V_{GS} > V_{TP}$, and when on:

$$
I_D = K_p\left[2(V_{GS} - V_{TP})V_{DS} - V_{DS}^2\right], \qquad I_D = K_p(V_{GS} - V_{TP})^2, \qquad K_p = \frac{W\mu_pC'_{ox}}{2L}
$$

with all the inequalities flipped, which is easy to get wrong.

**PMOS: the easy way.** Swap the subscripts so all the voltages are positive and reuse the NMOS thinking:

1. Use $V_{SG}$ and $V_{SD}$ instead of $V_{GS}$ and $V_{DS}$ ($V_{SD} = -V_{DS}$).
2. Replace $V_{TN}$ with $-V_{TP}$ (which is positive for an enhancement PMOS).
3. Replace $K_n$ with $K_p$.

| | NMOS | PMOS (easy way) |
| --- | --- | --- |
| On when | $V_{GS} > V_{TN}$ | $V_{SG} > -V_{TP}$ |
| Pinch-off | $V_{DS}(sat) = V_{GS} - V_{TN}$ | $V_{SD}(sat) = V_{SG} + V_{TP}$ |
| Non-saturation | $K_n[2(V_{GS} - V_{TN})V_{DS} - V_{DS}^2]$ | $K_p[2(V_{SG} + V_{TP})V_{SD} - V_{SD}^2]$ |
| Saturation | $K_n(V_{GS} - V_{TN})^2$ | $K_p(V_{SG} + V_{TP})^2$ |

The PMOS current flows from source to drain.

#### Example 9.10: PMOS regions

**(a)** $V_{TP} = -1$ V, $V_{SD} = 1.5$ V, $V_{SG} = 2$ V. <span class="answer-starts"></span>On, since $V_{SG} = 2 > 1$. $V_{SD}(sat) = 2 + (-1) = 1$ V, and $V_{SD} = 1.5 > 1$, so it's in **saturation**. $I_D = K_p(1)^2 = K_p$.

**(b)** $V_{TP} = -1$ V, $V_{DS} = -0.5$ V, $V_{GS} = -2$ V. <span class="answer-starts"></span>Convert: $V_{SD} = 0.5$ V, $V_{SG} = 2$ V. On, and $V_{SD}(sat) = 1$ V $> 0.5$ V, so **non-saturation**:

$$
I_D = K_p\left[2(2 - 1)(0.5) - (0.5)^2\right] = 0.75\,K_p
$$

The same numbers as Example 9.7, which is the point of the easy way.

### What Lab 5 looked like

> [!info] What you're learning
> - **About:** Lab 5's measured curves for a real n-channel MOSFET.
> - **Goal:** Read $V_T$, the saturation points and the transconductance from data, and see where the square law falls short.
> - **Connects to:** Eqs. (9.7)–(9.9) above.

Lab 5 measured an n-channel enhancement MOSFET (a 2N7000 or ZVN2106) with an Arduino-driven curve tracer. Two sweeps:

1. $I_D$ against $V_{DS}$ at fixed $V_{GS} = 1, 2, 3, 4, 5$ V (Figure 9.2's family, for real).
2. $I_D$ against $V_{GS}$ at fixed $V_{DS} = 5$ V.

**Below threshold.** At $V_{GS} = 1$ V and $2$ V the current stayed at about $0$ mA for the whole sweep, so $V_T > 2$ V. In the second sweep the current first rose above zero at about $V_{GS} = 2.3$ V. That's the **threshold voltage**, inside the datasheet ranges ($0.8$–$3.0$ V for the 2N7000, $0.8$–$2.4$ V for the ZVN2106).

**Pinch-off where Eq. (9.7) puts it.** With $V_T = 2.3$ V, $V_{DS}(sat) = V_{GS} - V_T$ predicts:

| $V_{GS}$ | Predicted $V_{DS}(sat)$ | What the curve did | Saturation current |
| --- | --- | --- | --- |
| 3 V | 0.7 V | levelled off at about $0.8$–$1.0$ V | $\approx 130$ mA |
| 4 V | 1.7 V | bent over gradually, flat by about $2.5$ V | $\approx 490$ mA |
| 5 V | 2.7 V | never flattened (the sweep ended near $2.9$ V) | reached $\approx 750$ mA |

**The square law overshoots.** Eq. (9.9) says $I_D \propto (V_{GS} - V_T)^2$, so going from $3$ V to $4$ V should multiply the saturation current by

$$
\left(\frac{1.7}{0.7}\right)^2 = 5.9
$$

The measured ratio was $490/130 = 3.8$. Likewise $I_D$ against $V_{GS}$ rose almost as a **straight line** above threshold instead of a parabola. Three effects all grow with the current and all flatten the curve:

- **Mobility degradation.** A larger $V_{GS}$ pulls the channel electrons harder against the oxide surface, where they scatter more, so $\mu_n$ (and $K_n$) drops.
- **Source resistance.** The source region and leads drop $I_DR_S$, so the channel only sees $V_{GS} - I_DR_S$.
- **Heating.** Hundreds of milliamps heats the device, and the extra lattice vibration lowers the mobility (as in [[ch04-hall-effect-bohr-model-doping#What Lab 2 looked like|Lab 2]]).

**Transconductance.** How strongly the gate controls the current is the **forward transconductance**, the slope of $I_D$ against $V_{GS}$ at fixed $V_{DS}$. From Eq. (9.9):

$$
g_m = \frac{\partial I_D}{\partial V_{GS}}\bigg|_{V_{DS}} = 2K_n(V_{GS} - V_T) \tag{9.10}
$$

It isn't a constant: it grows the further above threshold you go. The straight-line part of the second sweep had a slope of $340$ mA/V $= 340$ mS (siemens, A/V). The datasheets give $320$ mS (2N7000) and $300$ mS (ZVN2106), measured at different operating points, so a $6$–$13\%$ difference is expected rather than an error. Extrapolating that fitted line down to zero current gave $V_T \approx 2.53$ V, a bit above the $2.3$ V onset, because a straight-line fit ignores the gradual curve just above threshold.

**Saturation is where the heat is.** In saturation, $I_D$ and $V_{DS}$ are both large, so the power $P = I_DV_{DS}$ is large: around $0.8$ A at $2.9$ V is about $2.3$ W, against the 2N7000's $400$ mW rating. The lab pulsed the transistor for milliseconds with long rests to keep the average power down. This is also why a MOSFET used as a **switch** is driven well above threshold: then it sits in **non-saturation** with a small $V_{DS}$, and wastes little power.

## Key formulas

**Fermi levels under gate bias**

$$
E_{Fm} - E_{Fp} = (-e)V_{GS} \tag{9.1}
$$

**Surface potential and threshold condition**

$$
\phi_s = \phi(\text{surface}) - \phi(\text{bulk}), \qquad \phi_{sT} = 2|\phi_{Fp}| \tag{9.2, 9.3}
$$

**Channel charge and oxide capacitance**

$$
|Q'_n| = C'_{ox}(V_{GS} - V_T), \qquad C'_{ox} = \frac{\varepsilon_{ox}}{t_{ox}}, \qquad \varepsilon_{ox} = 3.9\varepsilon_0 \tag{9.5}
$$

- Primes mean per unit gate area; $\varepsilon_0 = 8.85\times10^{-14}$ F/cm $= 5.52\times10^{5}$ $e$/(V·cm)

**NMOS current**

$$
I_D = \frac{W}{L}\mu_nC'_{ox}(V_{GS} - V_T)V_{DS} \quad (\text{small } V_{DS}) \tag{9.6}
$$

$$
V_{DS}(sat) = V_{GS} - V_T \quad (\Leftrightarrow V_{GD} = V_T) \tag{9.7}
$$

$$
I_D = K_n\left[2(V_{GS} - V_T)V_{DS} - V_{DS}^2\right] \ (V_{DS} < V_{DS}(sat)), \qquad I_D = K_n(V_{GS} - V_T)^2 \ (V_{DS} \ge V_{DS}(sat)) \tag{9.8, 9.9}
$$

$$
K_n = \frac{W\mu_nC'_{ox}}{2L}, \qquad g_m = 2K_n(V_{GS} - V_T) \tag{9.10}
$$

**PMOS (easy way):** replace $V_{GS} \to V_{SG}$, $V_{DS} \to V_{SD}$, $V_{TN} \to -V_{TP}$, $K_n \to K_p$; on when $V_{SG} > -V_{TP}$, $V_{SD}(sat) = V_{SG} + V_{TP}$

## Common mistakes

- Saying $I_D$ is exactly zero when the MOSFET is off. It's the drain junction's tiny reverse saturation current
- Mixing up the substrate types: an **NMOS** has a **p** substrate and n⁺ source/drain; a PMOS is the opposite
- Thinking the gate voltage makes electrons drift faster. The gate sets **how many** carriers are in the channel; $V_{DS}$ sets how fast they drift
- Using $0$ V as the accumulation/depletion boundary once work functions and oxide charge are in play. It's $V_{FB}$ (Chapter 10)
- Expecting the depletion region to keep widening above threshold. It stops at $x_{dT}$, and extra gate charge goes into the channel
- Bending the bands the wrong way. A positive gate lowers electron energy at the surface, so the bands bend **down**
- Using the saturation formula when $V_{DS} < V_{DS}(sat)$, or the non-saturation formula past pinch-off. Always compute $V_{DS}(sat) = V_{GS} - V_T$ first
- Thinking pinch-off stops the current. The current saturates; it doesn't drop
- Forgetting the $2$ in $K_n = W\mu_nC'_{ox}/2L$, or dropping the factor of $2$ in $2(V_{GS} - V_T)V_{DS}$ in Eq. (9.8)
- Plugging a PMOS's negative voltages into the NMOS formulas without converting. Switch to $V_{SG}$, $V_{SD}$ and $-V_{TP}$
- Writing $V_{SD}(sat) = V_{SG} - V_{TP}$ for a PMOS. It's $V_{SG} + V_{TP}$, since $V_{TP}$ is negative
- Expecting a real power MOSFET to follow the square law at high current. Lab 5's saturation currents grew only $3.8\times$ where the square law said $5.9\times$
