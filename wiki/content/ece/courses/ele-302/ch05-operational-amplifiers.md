---
title: "Ch 5: Operational Amplifiers"
tags:
  - ele302
---
## Overview

> [!info] Readings Alexander & Sadiku, **Ch 5**

An **operational amplifier (op amp)** takes the difference between the voltages on its two inputs, multiplies it by a really large gain, and puts that out. Add some resistors for **negative feedback** and you can build amplifiers, summers, buffers and a lot more out of it.

> [!note] Worked examples sit right after the concept they use. Problems marked **(T)** are tutorial problems, so try each one on paper before reading the solution.

## Components

|Terminal|Name|What it does|
|---|---|---|
|$V_-$|Inverting input|The signal here gets **subtracted**, so raising $V_-$ pushes $V_{out}$ down. This is usually where the feedback connects.|
|$V_+$|Non-inverting input|The signal here gets **added**, so raising $V_+$ pushes $V_{out}$ up.|
|$V_{CC+}$|Positive supply|Powers the op amp and sets the **upper limit** of $V_{out}$.|
|$V_{CC-}$|Negative supply|Powers the op amp and sets the **lower limit** of $V_{out}$.|
|$V_{out}$|Output|The amplified difference $A(V_+ - V_-)$, cut off at the supply rails.|

**Try it:** pick a terminal to see what it does, then move the sliders. Crank $A$ up to $10^5$ like a real op amp and watch the output slam into a rail unless the two inputs are almost equal.

<div class="melon-opamp" data-view="pins">Interactive op amp diagram (open this page on the site to use it).</div>

> [!note] Circuit diagrams usually leave the supply pins out, but they're still there, and they're the reason the output saturates.

### How it amplifies

> [!info] What you're learning
> - **About:** What's physically inside an op amp, and where the output's extra energy comes from.
> - **Goal:** Explain why only $v_+ - v_-$ matters, why the gain is so large, why the inputs draw no current, and why the output can't go past the supplies.
> - **Connects to:** The ideal rules later in this chapter, and [[mosfet|MOSFET]] amplifiers for the transistor-level detail.

The input signal doesn't get "made bigger". It **controls** how much of the supply reaches the output, and the extra energy comes from the supply pins. Think of a big water reservoir (the supply) with a valve whose handle takes almost no effort to turn (the inputs): a tiny twist swings a large flow.

Inside, three stages do the work:

1. **Differential pair:** two matched transistors share one fixed current. If $v_+ = v_-$ it splits 50/50, and if one input is higher it steers more current down that side. That's why only the *difference* $v_+ - v_-$ matters.
2. **Gain stage(s):** the current imbalance flows through a large load and becomes a big voltage. Stacked stages multiply, which reaches $A \approx 10^5$.
3. **Output stage:** buffers the result so it can drive a load (the small $R_o$). It can't pull past the supplies, which is saturation.

The input transistors are voltage-sensed, so they draw almost no current. That's the physical reason for the ideal rule $i_+ = i_- = 0$. For the transistor-level detail, with equations and a worked example, see [[mosfet#Using a MOSFET as an amplifier|MOSFET: using it as an amplifier]].

## Notes

### Open Loop

> [!info] What you're learning
> - **About:** An op amp on its own, with nothing fed back from the output to the inputs.
> - **Goal:** See why open loop slams the output into a supply rail almost immediately, and why its gain $A$ is too unreliable to amplify with. That makes it a comparator, not an amplifier.
> - **Connects to:** $v_o = A(v_+ - v_-)$ from the section above. It sets up why feedback is needed.

**Open loop** means the op amp is on its own, with nothing connecting the output back to either input (Figure 5.1). The output is simply:

$$
v_o = A\,(v_+ - v_-) \tag{5.1}
$$

![[ele-302-opamp-open-loop.svg]]
*Figure 5.1: An open-loop op amp (left) and its output vs. the input difference (right).*

That's not much use as an amplifier, for two reasons:

- **It saturates almost right away.** $A$ is huge (around $10^5$), so with $\pm 15\ \text{V}$ supplies the output hits a rail as soon as the inputs differ by more than $15 / 10^5 = 0.15\ \text{mV}$. Real signals are bigger than that, so the output just sits at $+15$ or $-15\ \text{V}$.
- **The gain isn't reliable.** $A$ changes from chip to chip, with temperature, and with frequency, so even a tiny signal wouldn't get a predictable gain.

> [!tip] Picture a seesaw with a hair trigger: if $v_+$ is even slightly above $v_-$ the output slams to the positive rail, and slightly below sends it to the negative rail. A quick sign check before you calculate: **bigger $v_-$ means a negative output, bigger $v_+$ means a positive output.** The usual slip is dropping the minus sign when $v_- > v_+$.

> [!note] Open loop is still good for a **comparator**. The output tells you which input is bigger (high rail if $v_+ > v_-$, low rail if $v_+ < v_-$).

#### Example 5.1: Comparator or amplifier?

An open-loop op amp has $A = 10^5$ and supplies of $\pm 15\ \text{V}$. Find $v_o$ for:

- (a) $v_+ = 1.0000\ \text{V}$, $v_- = 1.0001\ \text{V}$
- (b) $v_+ = 1.0000\ \text{V}$, $v_- = 1.0004\ \text{V}$
- (c) $v_+ = 3\ \text{V}$, $v_- = 2\ \text{V}$

Apply Eq. (5.1), then clip to the rails.

- (a) $v_d = -0.1\ \text{mV}$, so $A v_d = -10\ \text{V}$. That is inside $\pm 15\ \text{V}$, so $v_o = -10\ \text{V}$.
- (b) $v_d = -0.4\ \text{mV}$, so $A v_d = -40\ \text{V}$. That is past the rail, so $v_o = -15\ \text{V}$.
- (c) $v_d = 1\ \text{V}$, so $A v_d = 10^5\ \text{V}$. The output saturates at $v_o = +15\ \text{V}$.

Only inputs within about $0.15\ \text{mV}$ of each other give an output between the rails. Anything bigger just says which input is larger, which is what a comparator does.

### Negative Feedback

> [!info] What you're learning
> - **About:** Feeding the output back to the inverting input so the op amp corrects itself.
> - **Goal:** Explain the self-correcting loop, use the virtual short to analyse amplifiers, and see why the gain is set by the resistors instead of by $A$.
> - **Connects to:** It fixes both open-loop problems, and it's the only case where the ideal op amp's virtual short applies.

**Negative feedback** fixes the open-loop problem by connecting the output back to the **inverting input** ($v_-$), through a resistor or just a wire, like the buffer in Figure 5.2.

![[ele-302-opamp-feedback-loop.svg]]
*Figure 5.2: A buffer, the simplest negative feedback circuit. The output is wired straight back to $v_-$.*

**Why it works: the op amp corrects itself**

1. Say $v_o$ is a bit too high, which happens when $v_+ - v_-$ is too large.
2. Some of $v_o$ gets fed back to $v_-$, so $v_-$ goes up too.
3. That shrinks $v_+ - v_-$, so $A(v_+ - v_-)$ pulls $v_o$ back down.
4. If $v_o$ is too low, the same thing happens in reverse.

The output settles at whatever voltage makes $v_-$ almost exactly equal to $v_+$. That's where the **virtual short** ($v_+ = v_-$) comes from.

> [!note] Why it's safe to say $v_+ = v_-$: the leftover gap is tiny compared to the signal. In the buffer example below the gap is about $20\ \mu\text{V}$ on a $2\ \text{V}$ signal, roughly a hundred-thousandth of it. It isn't exactly zero, but it's small enough to ignore.

> [!example] Buffer with $A = 10^5$ and $v_i = 2\ \text{V}$
> The output is wired straight to $v_-$, so $v_- = v_o$:
> $$v_o = A(v_i - v_o) \quad\Rightarrow\quad v_o = \frac{A}{1 + A}\,v_i = \frac{10^5}{100\,001}(2) \approx 1.99998\ \text{V}$$
> The inputs only differ by $2 - 1.99998 = 20\ \mu\text{V}$, so in practice $v_+ = v_-$.

**The resistors set the gain, not $A$**

If a fraction $\beta$ of the output gets fed back to $v_-$, the gain of the whole circuit is:

$$
A_{CL} = \frac{A}{1 + A\beta} \approx \frac{1}{\beta} \quad (\text{when } A\beta \gg 1) \tag{5.2}
$$

- $A_{CL}$: closed-loop gain, $v_o / v_i$ for the whole circuit with feedback connected
- $A$: open-loop gain of the op amp itself
- $\beta$: feedback factor, the fraction of $v_o$ that reaches $v_-$. For a non-inverting amp, $\beta = \frac{R_1}{R_1 + R_f}$

For the non-inverting amp, $\frac{1}{\beta} = \frac{R_1 + R_f}{R_1} = 1 + \frac{R_f}{R_1}$, which is exactly its gain formula, Eq. (5.5). $A$ drops out, and that's the whole point. $A$ varies a lot between chips and with temperature, but resistor values are precise and stable.

Two different gains show up from here on, so keep them straight:

|Gain|Symbol|What it is|Typical value|
|---|---|---|---|
|Open-loop|$A$|The bare op amp with no feedback, $v_o = A(v_+ - v_-)$|$10^5$, huge but unreliable|
|Closed-loop|$A_{CL}$|The finished circuit with feedback connected, $v_o / v_i$|Small (like 20), set by the resistors|

Feedback trades a huge, sloppy gain for a smaller, precise one.

#### Example 5.2: How much does the gain depend on $A$?

A non-inverting amp has $R_1 = 10\ \text{k}\Omega$ and $R_f = 90\ \text{k}\Omega$. Find $A_{CL}$ when $A = 10^5$, and again when a poorer chip has $A = 10^4$.

The feedback factor is $\beta = \frac{R_1}{R_1 + R_f} = \frac{10}{100} = 0.1$, so the ideal gain is $1/\beta = 10$. From Eq. (5.2):

$$
A = 10^5:\quad A_{CL} = \frac{10^5}{1 + (10^5)(0.1)} = \frac{10^5}{10\,001} = 9.999
$$

$$
A = 10^4:\quad A_{CL} = \frac{10^4}{1 + (10^4)(0.1)} = \frac{10^4}{1001} = 9.990
$$

$A$ dropped by a factor of 10, yet the closed-loop gain moved by only about $0.1\%$. The gain is set by the resistors.

### Positive Feedback

> [!info] What you're learning
> - **About:** Feeding the output back to the non-inverting input, so the op amp runs away to a rail.
> - **Goal:** Explain why the output is always $\pm V_{sat}$, why the virtual short fails, and analyse a Schmitt trigger.
> - **Connects to:** The opposite of negative feedback. The same runaway is what oscillators and latches use.

**Positive feedback** connects the output back to the **non-inverting input** ($v_+$) instead. Now the feedback pushes the output in the direction it's already going, so the op amp runs away instead of correcting itself:

1. Say $v_o$ goes up a little.
2. Some of $v_o$ gets fed back to $v_+$, so $v_+$ goes up too.
3. That makes $v_+ - v_-$ **bigger**, so $A(v_+ - v_-)$ pushes $v_o$ up even more.
4. This keeps going until $v_o$ hits the supply rail, and then it **stays there**.

So the output is never in between. It's always at $+V_{sat}$ or $-V_{sat}$, and the virtual short ($v_+ = v_-$) **doesn't apply**. That makes positive feedback no good for amplifying, but handy for **switching** circuits.

**Where it's used: the Schmitt trigger**

A Schmitt trigger is a comparator with positive feedback added. The input goes to $v_-$, and $R_1$ and $R_2$ feed part of the output back to $v_+$ (Figure 5.3):

![[ele-302-opamp-schmitt-trigger.svg]]
*Figure 5.3: An inverting Schmitt trigger (left) and its hysteresis loop (right).*

No current flows into $v_+$, so $R_1$ and $R_2$ act as a voltage divider off the output:

$$
v_+ = \beta\,v_o, \qquad \beta = \frac{R_1}{R_1 + R_2} \tag{5.3}
$$

- $v_+$: voltage at the non-inverting input, which acts as the switching threshold
- $v_o$: output voltage, either $+V_{sat}$ or $-V_{sat}$
- $\beta$: fraction of the output fed back to $v_+$
- $R_1$: resistor from $v_+$ to ground
- $R_2$: feedback resistor, from the output to $v_+$

$v_o$ can only be $\pm V_{sat}$, so there are two thresholds, $+\beta V_{sat}$ and $-\beta V_{sat}$. With $R_1 = 10\ \text{k}\Omega$, $R_2 = 40\ \text{k}\Omega$ and $\pm 12\ \text{V}$ supplies, $\beta = \frac{10}{50} = 0.2$, so the thresholds are $\pm 2.4\ \text{V}$:

- While $v_o = +12\ \text{V}$, $v_+ = +2.4\ \text{V}$. The output doesn't flip to $-12\ \text{V}$ until $v_i$ goes **above $+2.4\ \text{V}$**.
- While $v_o = -12\ \text{V}$, $v_+ = -2.4\ \text{V}$. The output doesn't flip back until $v_i$ drops **below $-2.4\ \text{V}$**.

The gap between the two thresholds is called **hysteresis** (the loop in Figure 5.3), and it's the reason you'd use one of these. A noisy signal wobbling around a single threshold would make a plain comparator flip back and forth like crazy, but a Schmitt trigger ignores any wobble smaller than the gap.

**Only one threshold is active at a time,** and which one depends on the current output:

|Current $v_o$|Active threshold ($v_+$)|Output flips when...|Flips to|
|---|---|---|---|
|$+V_{sat}$|$+\beta V_{sat}$|$v_i$ rises **above** it|$-V_{sat}$|
|$-V_{sat}$|$-\beta V_{sat}$|$v_i$ falls **below** it|$+V_{sat}$|

Each flip moves the active threshold to the other side, and that's the circuit's memory. The same $v_i$ can give either output depending on which way it got there, and the hysteresis is $2\beta V_{sat}$ wide ($4.8\ \text{V}$ in the example above).

> [!warning] Don't assume the upper threshold sends the output to the upper rail. That's true for a **non-inverting** Schmitt trigger, but here $v_i$ is on the inverting pin, so crossing the upper threshold sends the output **down**, and crossing the lower threshold sends it **up**. The thresholds are named by the *input* level.

> [!tip] To trace a Schmitt trigger: (1) find the current output, (2) read off the active threshold, (3) ask which way $v_i$ has to move to cross it. If $v_i$ moves the other way, nothing happens.

#### Example 5.3: Designing and tracing a Schmitt trigger

An inverting Schmitt trigger (Figure 5.3) runs from $\pm 12\ \text{V}$ and must switch at $\pm 1.5\ \text{V}$. (a) Choose $R_1$ and $R_2$. (b) The output starts at $+12\ \text{V}$ and $v_i$ goes $0 \to 2 \to 1 \to -2\ \text{V}$. What does $v_o$ do?

**(a)** The thresholds are $\pm\beta V_{sat}$, so $\beta = \frac{1.5}{12} = 0.125 = \frac{R_1}{R_1 + R_2}$. That gives $R_2 = 7R_1$. Choose $R_1 = 10\ \text{k}\Omega$ and $R_2 = 70\ \text{k}\Omega$.

**(b)** Track the threshold, which depends on the current output:

- $v_o = +12\ \text{V}$, so $v_+ = +1.5\ \text{V}$. While $v_i$ rises from $0$ to $1\ \text{V}$, it stays below $1.5\ \text{V}$ and $v_o$ stays at $+12\ \text{V}$.
- $v_i$ reaches $2\ \text{V}$, which is above $1.5\ \text{V}$, so $v_o$ flips to $-12\ \text{V}$. Now $v_+ = -1.5\ \text{V}$.
- $v_i$ falls back to $1\ \text{V}$. That is still above $-1.5\ \text{V}$, so $v_o$ **stays** at $-12\ \text{V}$. The old threshold of $+1.5\ \text{V}$ no longer applies.
- $v_i$ reaches $-2\ \text{V}$, below $-1.5\ \text{V}$, so $v_o$ flips back to $+12\ \text{V}$.

The hysteresis is $1.5 - (-1.5) = 3\ \text{V}$ wide, so a wobble of less than that around $0\ \text{V}$ can't toggle the output.

### Spotting the Feedback Type

> [!info] What you're learning
> - **About:** Telling at a glance whether a circuit is open loop, negative feedback or positive feedback.
> - **Goal:** Trace the feedback path and decide which rules apply (virtual short or saturation) before doing any math.
> - **Connects to:** The three sections above.

![[ele-302-opamp-feedback-types.svg]]
*Figure 5.4: The three possibilities. The feedback path, if there is one, is highlighted.*

|Output connects back to...|Feedback|What happens|Can you use $v_+ = v_-$?|
|---|---|---|---|
|$v_-$ (inverting input)|Negative|Output settles at a stable value|Yes|
|$v_+$ (non-inverting input)|Positive|Output runs away to a supply rail|No|
|Nothing (open loop)|None|Output saturates (comparator)|No|

> [!note] The feedback type depends on where the **output** connects, not on where the input signal enters. The inverting amplifier has $v_i$ coming in at $v_-$ (through $R_1$) and still uses negative feedback, because $R_f$ connects the output back to $v_-$.

> [!warning] Every amplifier circuit in this chapter uses negative feedback. If you can't find a path from the output back to $v_-$, don't assume the virtual short.

### Ideal Op Amp Model

> [!info] What you're learning
> - **About:** The simplified op amp ($A \to \infty$, $R_i \to \infty$, $R_o \to 0$) used for almost all circuit analysis.
> - **Goal:** Solve op amp circuits with two rules, no current into the inputs and $v_+ = v_-$, plus KCL at the inverting node.
> - **Connects to:** Negative feedback, since the virtual short only holds there.

An ideal op amp is a lot easier to work with. You assume $A \to \infty$, $R_i \to \infty$, $R_o \to 0$, which gives two rules:

1. **No current into the inputs:** $i_+ = i_- = 0$
2. **The inputs are at the same voltage** (virtual short): $v_+ = v_-$ (only valid with negative feedback)

> [!tip] My solving method: use the two ideal rules, then do **KCL at the inverting node**. Don't write KCL at the output node, since the op amp supplies some unknown current there.

> [!tip] Getting the signs right in KCL at $v_-$: write every current as (higher-voltage end − lower-voltage end) / R, in the direction it actually flows. The source current comes in through $R_1$ and has to leave through $R_f$ toward $v_o$, so the $R_f$ current is $(v_- - v_o)/R_f$ for an inverting amp (and $(v_o - v_-)/R_f$ for a non-inverting amp, where $v_o$ sits above $v_-$). Then check the sign of the answer against the circuit: signal into $v_+$ gives the same sign out, signal into $v_-$ through $R_1$ gives the opposite sign. Compare the **sign** as well as the size when you check against a gain formula.

> [!note] Rule 1 only covers the **inputs**. The output current $i_o$ is *not* zero: the output stage supplies whatever the load and feedback path need, drawn from the supply pins (like the $0.62\ \text{mA}$ in Example 5.11). A real op amp has a maximum output current, often a few tens of mA, and past that the output sags even though the voltage is inside the rails.

#### Example 5.4: Sources connected directly to the inputs

Determine $v_o$ in the op amp circuit of Figure 5.5.

![[ele-302-opamp-ex04-sources-on-inputs.svg]]
*Figure 5.5: Circuit for Example 5.4.*

1. **$v_+$ is fixed by the voltage source:** $v_+ = 3\ \text{V}$, so $v_- = 3\ \text{V}$ too.
2. **No current goes into the op amp,** so all 2 mA from the current source has to leave the $v_-$ node through the 5 kΩ resistor:
   $$\frac{v_- - v_o}{5\text{k}} = 2\text{m} \quad\Rightarrow\quad 3 - v_o = 10 \quad\Rightarrow\quad v_o = -7\ \text{V}$$


### Real Op Amp Model

> [!info] What you're learning
> - **About:** The equivalent circuit with finite input resistance, output resistance and gain.
> - **Goal:** Analyse a circuit with the full model, and see the ideal rules appear as the limits of large $A$ and $R_i$ and small $R_o$.
> - **Connects to:** The ideal model, as a check on when it's accurate.

- It's modeled as an input resistance $R_i$ between the inputs, plus a dependent source $A v_d$ in series with an output resistance $R_o$.
- Typical values: $A \approx 10^5$–$10^8$, $R_i \approx 10^6$–$10^{13}\ \Omega$, $R_o \approx 10$–$100\ \Omega$.
- **Saturation:** the output can't go past the supplies, so $V_{CC-} \le v_o \le V_{CC+}$.

> [!note] Three voltages to keep apart: $v_d = v_+ - v_-$ is the **input** difference (the voltage across $R_i$, tiny, often microvolts). $A v_d$ is the voltage of the dependent source **inside** the model. $v_o$ is the voltage at the output pin. The path is $v_d \to \times A \to A v_d \to$ lose some across $R_o \to v_o$.
>
> A load $R_L$ is **outside** the op amp (it connects from $v_o$ to ground), and $R_o$ and $R_L$ form a divider: $v_o = A v_d \cdot \dfrac{R_L}{R_L + R_o}$. For example, $A v_d = 5\ \text{V}$, $R_o = 100\ \Omega$ and $R_L = 900\ \Omega$ gives $v_o = 4.5\ \text{V}$. Keep $R_L \gg R_o$ if you want $v_o \approx A v_d$. Also, $v_d = 50\ \mu\text{V}$ across $R_i = 1\ \text{M}\Omega$ draws only $50\ \text{pA}$, which is why $i_+ = i_- = 0$ is a safe assumption.

**Try it:** pick each part of the model, then switch to the ideal op amp to see where the two ideal rules come from.

<div class="melon-opamp" data-view="model">Interactive op amp model (open this page on the site to use it).</div>

#### Example 5.5: Op amp equivalent model

The equivalent model of an op amp is shown in Figure 5.6. Determine (a) the input resistance, (b) the output resistance, and (c) the voltage gain in dB.

![[ele-302-opamp-ex01-model.svg]]
*Figure 5.6: Equivalent model for Example 5.5.*

Everything can be read right off the diagram:

- (a) The resistance between the input terminals is $R_i = 2\ \text{M}\Omega$
- (b) The resistance in series with the output is $R_o = 50\ \Omega$
- (c) The open-loop gain is the number in front of $v_d$, so $A = 2 \times 10^5$. In decibels:
  $$A_{dB} = 20\log_{10}A = 20\log_{10}(2 \times 10^5) = 106.02\ \text{dB}$$

#### Example 5.6: Non-ideal voltage follower

The op amp in Figure 5.7 has an open-loop gain of 50,000, an input resistance of 20 kΩ, and an output resistance of 50 Ω. Find the voltage gain $v_o/v_i$ using the non-ideal model.

![[ele-302-opamp-ex02-buffer.svg]]
*Figure 5.7: Voltage follower for Example 5.6.*

1. **Swap the op amp for its model.** $R_i$ sits between $v_+ = v_i$ and $v_- = v_o$, and the output is $A v_d$ in series with $R_o$, where
   $$v_d = v_+ - v_- = v_i - v_o$$
2. **KCL at the output node.** The current through $R_i$ (from $v_i$ to $v_o$) plus the current through $R_o$ (from the source to $v_o$) has to add up to zero, since nothing else is connected:
   $$\frac{v_i - v_o}{R_i} + \frac{A(v_i - v_o) - v_o}{R_o} = 0$$
3. **Multiply through by $R_i R_o$ and solve:**
   $$\frac{v_o}{v_i} = \frac{R_o + A R_i}{R_o + (A + 1)R_i} = \frac{50 + (5 \times 10^4)(20\text{k})}{50 + (50\,001)(20\text{k})} = 0.99998$$

> [!note] The ideal answer is exactly 1. The non-ideal model is only worth the algebra when the question asks for it, like this one does.


## Key formulas

**General**

$$
v_o = A\,v_d = A\,(v_+ - v_-) \tag{5.1}
$$

- $v_o$: output voltage
- $A$: open-loop gain (the op amp's own gain, with no feedback)
- $v_d$: differential input voltage, $v_+ - v_-$
- $v_+$: voltage at the non-inverting input
- $v_-$: voltage at the inverting input

**Inverting amplifier**

$$
v_o = -\frac{R_f}{R_1}\,v_i \tag{5.4}
$$

- $v_o$: output voltage
- $v_i$: input voltage, fed through $R_1$ into the inverting input
- $R_1$: input resistor, from $v_i$ to the inverting input
- $R_f$: feedback resistor, from the output back to the inverting input

**Why $R_1$ is needed:** negative feedback works by adjusting $v_-$, so $v_-$ can't be held rigidly by something else. If an ideal voltage source were wired straight to $v_-$, it would force $v_- = v_i$, the loop couldn't pull $v_-$ toward $v_+ = 0$, the virtual short would break, and the output would saturate. $R_1$ isolates the source so $v_-$ is free to move, and it turns $v_i$ into a current $v_i / R_1$ that flows on through $R_f$. (A *current* source on $v_-$ is fine, as in Example 5.4, because it doesn't fix the node's voltage.)

**Input resistance:** the inverting amp's source sees just $R_1$ (since $v_-$ is a virtual ground). The non-inverting amp's source sees only an op amp input, which draws almost no current, so its input resistance is very large.

#### Example 5.7: Inverting gain and saturation

An inverting amp has $R_1 = 20\ \text{k}\Omega$, $R_f = 100\ \text{k}\Omega$ and $\pm 12\ \text{V}$ supplies. Find $v_o$ for $v_i = 0.5\ \text{V}$ and for $v_i = 3\ \text{V}$.

The gain from Eq. (5.4) is $-\frac{R_f}{R_1} = -\frac{100}{20} = -5$.

- $v_i = 0.5\ \text{V}$: $v_o = (-5)(0.5) = -2.5\ \text{V}$, inside the rails.
- $v_i = 3\ \text{V}$: the formula says $-15\ \text{V}$, but the output can't go below $-12\ \text{V}$. So $v_o = -12\ \text{V}$ (saturated).

Equation (5.4) only holds while the output stays between the rails.

#### Example 5.8: Find $i_o$ with a resistor network on the input

Determine $i_o$ in the circuit of Figure 5.8.

![[ele-302-opamp-ex07-input-network.svg]]
*Figure 5.8: Circuit for Example 5.8.*

1. **Replace everything left of the 2 kΩ with its Thévenin equivalent** (1.5 V source, 3 kΩ, 6 kΩ):
   $$V_{th} = 1.5 \cdot \frac{6}{3 + 6} = 1\ \text{V}, \qquad R_{th} = 3\text{k} \parallel 6\text{k} = 2\ \text{k}\Omega$$
2. **Now it's just an inverting amp** with an input resistance of $R_{th} + 2\text{k} = 4\ \text{k}\Omega$. By Eq. (5.4):
   $$v_o = -\frac{8}{4}(1) = -2\ \text{V}$$
3. **$i_o$ flows down through the 4 kΩ load:**
   $$i_o = \frac{v_o}{4\text{k}} = \frac{-2}{4\text{k}} = -0.5\ \text{mA}$$

So 0.5 mA actually flows *up* through the load, into the op amp's output.

> [!tip] Thévenin works here because the 2 kΩ connects to the virtual ground, so the circuit on its left always sees the same load. You could skip Thévenin and do KCL at the 6 kΩ node instead, and you'd get the same answer.

#### Example 5.9: T-network in the feedback (T)

(a) Determine the ratio $v_o/i_s$ for the circuit in Figure 5.9. (b) Evaluate it for $R_1 = 10\ \text{k}\Omega$, $R_2 = 5\ \text{k}\Omega$, $R_3 = 20\ \text{k}\Omega$.

![[ele-302-opamp-ex06-t-network.svg]]
*Figure 5.9: Circuit for Example 5.9. Call the middle node of the T $v_m$.*

**(a)**

1. **$v_- = v_+ = 0$.** All of $i_s$ flows from the $v_-$ node through $R_1$ to $v_m$:
   $$\frac{0 - v_m}{R_1} = i_s \quad\Rightarrow\quad v_m = -i_s R_1$$
2. **KCL at $v_m$** (in through $R_1$ = out through $R_2$ + out through $R_3$):
   $$i_s = \frac{v_m}{R_2} + \frac{v_m - v_o}{R_3}$$
3. **Solve for $v_o$ and substitute $v_m$:**
   $$v_o = v_m\left(1 + \frac{R_3}{R_2}\right) - R_3\,i_s \quad\Rightarrow\quad \frac{v_o}{i_s} = -\left(R_1 + R_3 + \frac{R_1 R_3}{R_2}\right)$$

**(b)**
$$\frac{v_o}{i_s} = -\left(10\text{k} + 20\text{k} + \frac{(10\text{k})(20\text{k})}{5\text{k}}\right) = -70\ \text{k}\Omega$$

> [!note] The ratio is in ohms because it's volts out per amp in. The T-network gets a large gain (70 kΩ) without needing one big resistor.

#### Example 5.10: Non-ideal inverting amplifier (T)

The op amp in Figure 5.10 has $R_i = 200\ \text{k}\Omega$, $R_o = 50\ \Omega$, and $A = 200{,}000$. Find the differential voltage $v_d$ and the output voltage $v_o$.

![[ele-302-opamp-ex03-nonideal-inverting.svg]]
*Figure 5.10: Inverting amplifier for Example 5.10.*

Call the inverting-input node $v_1$. Since $v_+ = 0$, $v_d = v_+ - v_- = -v_1$, and the op amp's output source is $A v_d = -A v_1$.

1. **KCL at $v_1$** (in through 20 kΩ = out through $R_i$ to ground + out through 100 kΩ):
   $$\frac{2\text{m} - v_1}{20\text{k}} = \frac{v_1}{200\text{k}} + \frac{v_1 - v_o}{100\text{k}}$$
   Multiplying by 200k: $\quad 20\text{m} = 13\,v_1 - 2\,v_o$
2. **KCL at $v_o$** (in through 100 kΩ = out through $R_o$ into the source):
   $$\frac{v_1 - v_o}{100\text{k}} = \frac{v_o - (-A v_1)}{50}$$
   Multiplying by 100k: $\quad v_1 - v_o = 2000\,v_o + (4 \times 10^8)\,v_1 \quad\Rightarrow\quad v_1 \approx -5.0025 \times 10^{-6}\,v_o$
3. **Substitute into step 1:**
   $$20\text{m} = 13(-5.0025 \times 10^{-6})\,v_o - 2\,v_o \quad\Rightarrow\quad v_o \approx -9.9997\ \text{mV}$$
4. **Then** $v_1 = (-5.0025 \times 10^{-6})(-9.9997\text{m}) \approx 50.02\ \text{nV}$, so
   $$v_d = -v_1 \approx -50.02\ \text{nV}$$

> [!tip] Quick check: the ideal answer is $-\frac{100}{20}(2\ \text{mV}) = -10\ \text{mV}$, and $v_d$ is tiny, so the virtual short works really well here.

**Non-inverting amplifier**

$$
v_o = \left(1 + \frac{R_f}{R_1}\right) v_i \tag{5.5}
$$

- $v_o$: output voltage
- $v_i$: input voltage, applied directly to the non-inverting input
- $R_1$: resistor from the inverting input to ground
- $R_f$: feedback resistor, from the output back to the inverting input

#### Example 5.11: Find $v_o$ and $i_o$

Find $v_o$ and $i_o$ in the circuit of Figure 5.11.

![[ele-302-opamp-ex05-divider-io.svg]]
*Figure 5.11: Circuit for Example 5.11.*

1. **$v_+$ from the divider** (no current into $v_+$, so the divider is unloaded):
   $$v_+ = 2 \cdot \frac{30}{20 + 30} = 1.2\ \text{V}$$
2. **Non-inverting gain,** Eq. (5.5):
   $$v_o = \left(1 + \frac{40}{10}\right)(1.2) = 6\ \text{V}$$
3. **$i_o$ is the op amp's output current.** It splits between the 12 kΩ load and the feedback path (40 kΩ, then 10 kΩ to ground):
   $$i_o = \frac{6}{12\text{k}} + \frac{6}{40\text{k} + 10\text{k}} = 0.5\ \text{mA} + 0.12\ \text{mA} = 0.62\ \text{mA}$$

> [!tip] The feedback path counts as a load too. Forgetting that is the most common mistake on $i_o$ questions.

#### Example 5.12: Current source on the input, and power

Refer to the op amp circuit in Figure 5.12. Calculate $i_x$ and the power absorbed by the 6 kΩ load.

![[ele-302-opamp-ex08-current-source.svg]]
*Figure 5.12: Circuit for Example 5.12.*

1. **$v_+$:** no current goes into the op amp, so all 1.5 mA flows through the 6 kΩ and 3 kΩ in parallel:
   $$v_+ = (1.5\text{m})(6\text{k} \parallel 3\text{k}) = (1.5\text{m})(2\text{k}) = 3\ \text{V}$$
2. **Non-inverting gain,** Eq. (5.5):
   $$v_o = \left(1 + \frac{4}{2}\right)(3) = 9\ \text{V}$$
3. **Current and power in the load:**
   $$i_x = \frac{9}{6\text{k}} = 1.5\ \text{mA}, \qquad P = v_o\,i_x = (9)(1.5\text{m}) = 13.5\ \text{mW}$$

**Voltage follower (buffer)**

$$
v_o = v_i \tag{5.6}
$$

- $v_o$: output voltage (the output is wired straight to the inverting input)
- $v_i$: input voltage, applied to the non-inverting input

#### Example 5.13: Why use a buffer?

A $6\ \text{V}$ source has a $100\ \text{k}\Omega$ series resistance and drives a $10\ \text{k}\Omega$ load. Find the load voltage (a) connected directly, and (b) through a voltage follower.

**(a) Directly:** the source resistance and the load form a divider:

$$
v_L = 6 \cdot \frac{10}{100 + 10} = 0.545\ \text{V}
$$

**(b) With the buffer:** no current flows into $v_+$, so there is no drop across the $100\ \text{k}\Omega$ and $v_+ = 6\ \text{V}$. By Eq. (5.6), $v_o = v_L = 6\ \text{V}$. The op amp's output supplies the $0.6\ \text{mA}$ the load needs, so the source never has to.

The buffer has gain 1, but it stops the load from loading down the source.

**Summing amplifier** (inverting)

$$
v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right) \tag{5.7}
$$

- $v_o$: output voltage
- $v_1, v_2, v_3$: input voltages being summed
- $R_1, R_2, R_3$: input resistors, one per input, each going to the inverting input
- $R_f$: feedback resistor, from the output back to the inverting input

> [!note] Why the inputs don't interfere: $v_-$ is a virtual ground (0 V), so each input sees only its own resistor to 0 V and pushes in a current $v_n / R_n$ that depends on that input alone. The currents add at the $v_-$ node and, since nothing enters the op amp, all leave through $R_f$. KCL: $\frac{v_1}{R_1} + \frac{v_2}{R_2} + \frac{v_3}{R_3} = -\frac{v_o}{R_f}$, which rearranges to Eq. (5.7).

> [!tip] Any current direction is fine in KCL as long as the equation matches it. If an arrow points **out** of the node, put it on the "out" side ($\text{in} = \text{out}$). If it points **in**, it goes on the "in" side ($\text{in} + \text{in} = 0$). Writing an in-current equal to another in-current flips the sign of the answer.

#### Example 5.14: Summing amplifier, find an unknown input

For the circuit in Figure 5.13, determine the value of $v_2$ that makes $v_o = -9\ \text{V}$.

![[ele-302-opamp-ex09-summing.svg]]
*Figure 5.13: Summing amplifier for Example 5.14.*

1. **Write Eq. (5.7)** with $R_f = 60\ \text{k}\Omega$:
   $$v_o = -\left(\frac{60}{20}(2) + \frac{60}{30}\,v_2 + \frac{60}{40}(-4)\right) = -(6 + 2v_2 - 6) = -2\,v_2$$
2. **Set it equal to the target:**
   $$-2\,v_2 = -9 \quad\Rightarrow\quad v_2 = 4.5\ \text{V}$$

**Difference amplifier** (general)

$$
v_o = -\frac{R_2}{R_1}\,v_1 + \frac{R_4}{R_3 + R_4}\left(1 + \frac{R_2}{R_1}\right) v_2 \tag{5.8}
$$

**Difference amplifier** (when $R_1/R_2 = R_3/R_4$)

$$
v_o = \frac{R_2}{R_1}\,(v_2 - v_1) \tag{5.9}
$$

- $v_o$: output voltage
- $v_1$: input voltage on the inverting side
- $v_2$: input voltage on the non-inverting side
- $R_1$: input resistor, from $v_1$ to the inverting input
- $R_2$: feedback resistor, from the output back to the inverting input
- $R_3$: input resistor, from $v_2$ to the non-inverting input
- $R_4$: resistor from the non-inverting input to ground

Eq. (5.8) is just superposition. The $v_1$ term is an inverting amp, and the $v_2$ term is a voltage divider ($R_3$, $R_4$) followed by a non-inverting amp. Eq. (5.9) is what you get when the ratios match.

> [!tip] Solving order for a difference amp: $v_2, R_3, R_4 \to v_+ \to v_- = v_+ \to$ KCL at $v_- \to v_o$. No current enters $v_+$, so $R_3$ and $R_4$ are an unloaded divider and nothing on the $v_-$ side can change $v_+$. But $v_+$ sets $v_-$, so $v_2$, $R_3$ and $R_4$ all change $v_o$ (making $R_4$ smaller in Example 5.15 would drop $v_o$).

> [!warning] Don't divide $R_1$ and $R_2$ to find $v_-$ as if $R_2$ went to ground. Its far end is at $v_o$, which isn't known yet. If you want a divider there, it runs between the two end voltages: $v_- = v_1 + (v_o - v_1)\dfrac{R_1}{R_1 + R_2}$. That works while nothing else connects to $v_-$. Otherwise use KCL.

#### Example 5.15: Difference amplifier with mismatched resistors

The circuit in Figure 5.14 is a difference amplifier. Find $v_o$ given $v_1 = 2\ \text{V}$ and $v_2 = 3\ \text{V}$.

![[ele-302-opamp-ex11-difference.svg]]
*Figure 5.14: Difference amplifier for Example 5.15.*

1. **Check the ratios first.** $R_1/R_2 = 5/20 = 0.25$ but $R_3/R_4 = 10/30 = 0.33$. They don't match, so the shortcut Eq. (5.9) **doesn't apply**.
2. **$v_+$ from the divider:**
   $$v_+ = 3 \cdot \frac{30}{10 + 30} = 2.25\ \text{V} = v_-$$
3. **KCL at $v_-$:**
   $$\frac{2 - 2.25}{5\text{k}} = \frac{2.25 - v_o}{20\text{k}} \quad\Rightarrow\quad 2.25 - v_o = -1 \quad\Rightarrow\quad v_o = 3.25\ \text{V}$$
4. **Check with Eq. (5.8):** $-\frac{20}{5}(2) + \frac{30}{40}\left(1 + \frac{20}{5}\right)(3) = -8 + 11.25 = 3.25\ \text{V}$ ✓

> [!warning] The shortcut would give $\frac{20}{5}(3 - 2) = 4\ \text{V}$ here, which is wrong. Always check the ratios first.

#### Example 5.16: Design problem

Design an op amp circuit to perform $v_o = 2v_1 - 3v_2$. All resistances must be ≤ 100 kΩ.

1. **Pick the circuit.** One input is subtracted and one is added, so a difference amplifier is the one to use. The subtracted input ($v_2$) goes on the inverting side and $v_1$ on the non-inverting side, so $v_1$ and $v_2$ are swapped compared with Eq. (5.8).
2. **Match the inverting term** using Eq. (5.8). We need $\frac{R_2}{R_1} = 3$, so choose $R_1 = 20\ \text{k}\Omega$ and $R_2 = 60\ \text{k}\Omega$.
3. **Match the non-inverting term.** The non-inverting gain is $1 + \frac{R_2}{R_1} = 4$, but we only want 2, so the divider has to cut $v_1$ in half first:
   $$\frac{R_4}{R_3 + R_4} \cdot 4 = 2 \quad\Rightarrow\quad \frac{R_4}{R_3 + R_4} = \frac{1}{2} \quad\Rightarrow\quad R_3 = R_4$$
   Choose $R_3 = R_4 = 50\ \text{k}\Omega$.
4. **Check:** $v_o = -\frac{60}{20}v_2 + \frac{50}{100}(4)\,v_1 = 2v_1 - 3v_2$ ✓, and every resistor is ≤ 100 kΩ ✓.

![[ele-302-opamp-ex10-design.svg]]
*Figure 5.15: One possible design for Example 5.16. Lots of other resistor values work too.*

> [!tip] Design questions have many right answers. Pick one resistor to be whatever you want (here $R_1$), then solve for the rest from the gains.

**Cascaded stages**

$$
A_{total} = A_1 \cdot A_2 \cdot A_3 \cdots \tag{5.10}
$$

- $A_{total}$: overall gain of the chain (final output ÷ first input)
- $A_1, A_2, A_3, \ldots$: closed-loop gain of each individual stage

#### Example 5.17: Cascaded stages (T)

In the circuit of Figure 5.16, determine the voltage gain $v_o/v_s$. Take $R = 10\ \text{k}\Omega$.

![[ele-302-opamp-ex12-cascaded.svg]]
*Figure 5.16: Two cascaded stages for Example 5.17.*

1. **Stage 1 is non-inverting** ($v_s$ on $v_+$, $R$ to ground, $3R$ feedback). By Eq. (5.5):
   $$A_1 = \frac{v_1}{v_s} = 1 + \frac{3R}{R} = 4$$
2. **Stage 2 is inverting** ($R$ in, $2R$ feedback). By Eq. (5.4):
   $$A_2 = \frac{v_o}{v_1} = -\frac{2R}{R} = -2$$
3. **Multiply,** Eq. (5.10):
   $$\frac{v_o}{v_s} = A_1 A_2 = (4)(-2) = -8$$

> [!note] $R$ cancels out of every ratio, so its value ($10\ \text{k}\Omega$) doesn't change the answer. Stage 1 can feed stage 2 directly because an op amp output acts like an ideal voltage source.

> [!warning] The product $A_{total} = A_1 A_2 \cdots$ only holds while **every** stage stays inside its rails. Check each stage's output in order. For example, with stage gains of $4$ and $-5$, $\pm 12\ \text{V}$ rails and $v_s = 2.5\ \text{V}$: $v_1 = 10\ \text{V}$ is fine, but stage 2 would want $-50\ \text{V}$, so $v_o = -12\ \text{V}$, not $-20 \times 2.5 = -50\ \text{V}$. A saturated stage's virtual short no longer holds.

## Common mistakes

- Writing KCL at the **output** node instead of the inverting input
- Assuming $v_+ = v_-$ when there's **no negative feedback** (comparators, for example)
- Forgetting the **minus sign** on inverting and summing amps
- Forgetting about **saturation**. A "gain of 100" on 1 V with ±15 V rails gives 15 V, not 100 V
- Mixing up $R_1$ and $R_f$ in the non-inverting gain ($1 + R_f/R_1$, not $R_1/R_f$)