# ELE 302 Ch 15: Introduction to the Laplace Transform — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/ele-302/ch15-laplace-transform.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

Format reminder: short chunks, numbered steps, tables and diagrams.

**Note (2026-11-30):** the wiki page for Ch 15 is still an empty template, so the concept plan follows Alexander & Sadiku Ch 15. Rocky already covered the math side in MTH 425 Ch 4 (definition, table, derivative rule, step functions), so this builds on that with the circuits view.

## Concept plan (follows Alexander & Sadiku Ch 15)

(Revised 2026-11-30 to lead with circuit meaning.)

1. Definition: what the transform does, one-sided from 0⁻, convergence
2. Singularity functions as circuit events: u(t) = switch, δ(t) = instant charge, r(t) = ramp
3. Properties in circuit terms: differentiation → where initial conditions enter; time shift → delayed switch
4. Poles of F(s) ↔ the natural response (links to Ch 8 over/under/critical damping)
5. Inverse by partial fractions = splitting the response into its modes
6. Initial and final value theorems = checking v(0⁺) and v(∞) against DC analysis
7. Convolution and the impulse response: H(s) = L{h(t)}
8. Solving integrodifferential circuit equations (bridge into Ch 16)

---

**Teaching focus (Rocky, 2026-11-30):** "I know how to do laplace transforms from calculus 3 but not the implications of it in circuits." Lead every concept with what it means in a circuit; skip the integral mechanics unless asked.

**Chapter status (2026-11-30):** all concepts 1–8 ✅. Wiki page also got an Overview, background links, full Key formulas, an Examples index and a Common mistakes list drawn from this log. Next: Ch 16 (wiki page also empty).

## Practice: Prob. 15.19, infinite impulse train — 🟡 in progress (2026-12-07)

### Rocky's question
"How do you do 15.19" (Fig. 15.31: unit impulses at t = 0, 2, 4, 6, 8, …, period T = 2; the figure includes the impulse at t = 0).

### Explanation given
- Write it as a sum: f(t) = δ(t) + δ(t−2) + δ(t−4) + … = Σ δ(t−2n), n = 0 to ∞.
- Each impulse transforms to e^(−2ns) (shift rule with L{δ} = 1), so F(s) = 1 + e^(−2s) + e^(−4s) + …
- That's a geometric series with ratio r = e^(−2s), and |r| < 1 for σ > 0, so F(s) = 1/(1 − e^(−2s)).
- Same answer from the periodic formula: one period holds just δ(t), so F₁ = 1, and F = F₁/(1 − e^(−Ts)) with T = 2.
- This shows where the 1/(1 − e^(−Ts)) factor in Prob. 15.15 comes from: it's this geometric series.
- The impulse at t = 0 counts because the transform integrates from 0⁻ (Concept 1).

---

## Practice: Prob. 15.15, periodic sawtooth pulses — 🟡 in progress (2026-12-07)

### Rocky's question
"Can you explain to me how to solve problem 15.15" (textbook p. 708, Fig. 15.27).

### The problem
Find the Laplace transform of Fig. 15.27: a ramp from 0 to 5 over 0 < t < 1, then zero until t = 3. The same pulse repeats at 3–4 and 6–7, so it's periodic with T = 3 s. The figure shows no "…", but the problems around it (15.19, 15.20) are about periodic signals, so the periodic reading is the intended one.

### Explanation given
1. **Spot the period:** T = 3 s. The time-periodicity property says F(s) = F₁(s) / (1 − e^(−Ts)), where F₁ is the transform of one period only.
2. **Write one period with steps:** f₁(t) = 5t[u(t) − u(t−1)].
3. **Rewrite it so every t matches its shift:** 5t·u(t−1) = 5(t−1)u(t−1) + 5u(t−1). So f₁ = 5t·u(t) − 5(t−1)u(t−1) − 5u(t−1). In words: start a ramp, start an opposite ramp at t = 1 to flatten it, then step down by 5 at t = 1 to drop to zero.
4. **Transform term by term:** F₁(s) = 5/s² − 5e^(−s)/s² − 5e^(−s)/s = (5/s²)(1 − e^(−s) − s·e^(−s)).
5. **Divide by (1 − e^(−3s)):** F(s) = 5(1 − e^(−s) − s·e^(−s)) / [s²(1 − e^(−3s))].

### Checks
- Direct integral ∫₀¹ 5t·e^(−st) dt (by parts) gives the same F₁(s).
- Small-s check: F(s) → (average value)/s. Average = area/T = 2.5/3 = 5/6. Expanding: numerator ≈ 5(s²/2), denominator ≈ s²·3s, so F ≈ 5/(6s). ✔
- If the figure meant only three pulses, the answer would be F₁(s)(1 + e^(−3s) + e^(−6s)) instead.

### Rocky's question
"Can you explain step 2" (rewriting the 5t·u(t−1) term).

### Explanation given (6-slide Back/Next widget with a building graph)
- The shift rule L{g(t−a)u(t−a)} = e^(−as)G(s) needs the front to use the same (t−1) as the step. In 5t·u(t−1) the step says (t−1) but the front says t, so the rule can't be used yet.
- Fix: t = (t−1) + 1, so 5t = 5(t−1) + 5. That gives 5t·u(t−1) = 5(t−1)u(t−1) + 5u(t−1), and both pieces now match.
- Built the pulse graphically: ramp 5t·u(t) → add −5(t−1)u(t−1), so the slopes cancel and it holds at 5 → add −5u(t−1), which drops it to 0.
- Common mistake: transforming 5t·u(t−1) as 5e^(−s)/s².

### Rocky's question
"How did the last part go from +5u(t−1) to −5u(t−1)?"

### Explanation given
- The + belongs to the expansion of 5t·u(t−1) on its own. In f₁, that whole term is subtracted: f₁ = 5t·u(t) − 5t·u(t−1).
- Substituting in brackets: f₁ = 5t·u(t) − [5(t−1)u(t−1) + 5u(t−1)]. The minus distributes over both pieces, so both become negative.
- Graph check: at t = 1 the pulse drops from 5 to 0, which is a step of −5, so a negative step makes sense. That's the transform of 5(t−1)u(t−1) and misses the 5u(t−1) step.

### Wiki gap
The wiki Ch 15 page doesn't cover the periodic-function property yet. Merge it once Rocky understands this.

---

## Concept 8: Solving integrodifferential circuit equations — ✅ merged into wiki
Merged into `ch15-laplace-transform.md`: "Solving integrodifferential circuit equations" (intro callout, series RLC KVL, term → transform → model table, "the transformed equation is KVL around the s-domain circuit"), both examples (RLC with i(0) = 1 A, charged RC meets a 5 V step). Rocky said he understands.

### Intro given (About / Goal / Connects to)
- About: KVL in the time domain gives an equation with a derivative (inductor) and an integral (capacitor), an "integrodifferential equation". Laplace turns it into algebra, initial conditions included.
- Goal: transform such an equation term by term, solve for I(s), invert; and see that each transformed term is exactly an element's s-domain model, so Ch 16 can skip writing the equation.
- Connects to: the derivative/integral rules and the initial-condition sources (Concept 3), partial fractions (Concept 5), the initial value check (Concept 6).

### Explanation given
- Series RLC: L di/dt + Ri + (1/C)∫₀ᵗ i dτ + v_C(0) = v_s.
- Term map: L di/dt → sL·I − L·i(0) (impedance sL + opposing source); Ri → R·I; (1/C)∫i → I/(sC); v_C(0) → v_C(0)/s (the battery). The transformed KVL = KVL around the s-domain circuit from Concept 3.
- Worked: R = 3 Ω, L = 1 H, C = 1/2 F, 4 V step, i(0) = 1 A, v_C(0) = 0 → sI − 1 + 3I + 2I/s = 4/s → I = (s + 4)/[(s + 1)(s + 2)] = 3/(s + 1) − 2/(s + 2) → i = 3e^(−t) − 2e^(−2t). Checks: i(0) = 1 ✔; i(∞) = 0 ✔ (C blocks DC).
- Visuals: mapping diagram (time term → s term → circuit model), graph of i(t) pieces.

### Check question
Series RC: R = 1 Ω, C = 1 F, capacitor pre-charged to 2 V, 5 V step at t = 0.
(a) Write KVL as an integral equation. (b) Transform → I(s). (c) i(t). (d) Check i(0⁺) with the circuit, and say which term is the capacitor's "battery".

**Rocky's answer (a):** i + ∫i dτ + 2 = 5. ✔ (R = 1 and 1/C = 1 make the coefficients 1; integral from 0 to t; strictly 5u(t) on the right.) (b)–(d) pending.

**Rocky's answer (b):** I = 3/(s + 1). ✔ Working: I + I/s + 2/s = 5/s → ×s: I(s + 1) = 3. The "3" is 5 − 2: only the 3 V difference between source and capacitor drives current. (c), (d) pending.

**Rocky's answer (c):** i = 3e^(−t)u(t). ✔ τ = RC = 1 s. Current jumps to 3 A (allowed: a current through a capacitor can jump; only its voltage can't) and decays to 0 as C charges from 2 V to 5 V. (d) pending.

**Rocky's answer (d):** 3 V across R so i = 3 A; battery is 2/s. ✔ At 0⁺, C still holds 2 V (can't jump) → R sees 5 − 2 = 3 V → 3 A, matching i(0) = 3. The "+2" in the time equation → 2/s in s = the v(0⁻)/s series battery from Concept 3. IVT agrees: s·3/(s + 1) → 3. Full check question done.

---

## Concept 7: Impulse response and convolution — ✅ merged into wiki
Merged into `ch15-laplace-transform.md`: "Impulse response and convolution" (intro callout, h ↔ H, echoes → convolution ↔ Y = HX, memory profile, new figure `attachments/ele-302-laplace-convolution-echoes.svg`), "Step response" (definition, impulse vs step, step = ∫h as area), tip on why h jumps and the step response doesn't (tall-thin pulse, charge 1/R, IVT check), RC example. Rocky said he understands.

### Explanation given
- h(t) = the circuit's output when the input is δ(t). Since L{δ} = 1, L{h} = H(s), the Ch 14 transfer function. One function describes both: H(jω) is the frequency response, h(t) the kick response.
- Any input = a row of thin slices, each a little impulse of size x(τ)Δτ. Each slice makes its own scaled, delayed copy of h ("echo"). Output = the sum of all echoes → y(t) = ∫ x(τ)h(t − τ)dτ = x * h (convolution). Works because circuits are linear + time-invariant.
- h is the circuit's memory profile: h(t − τ) = how much an input from τ seconds ago still matters now. RC: h = (1/RC)e^(−t/RC), so recent input counts most.
- In s: Y(s) = H(s)X(s). Convolution in time = multiplication in s, so in circuits you never do the integral; you multiply.
- Visual: interactive slider; a 1 V, 2 s pulse into an RC (τ = 1 s), split into N slices, each with its echo, with the sum approaching the exact output as N grows.

### Rocky's feedback
"can you add an introduction to each concept to explain what the concept is about/what im trying to learn insteadd of just giving me an image and going straight into it" → From now on each concept opens with: what it's about, the goal, why it matters. Gave Concept 7's intro after the fact: the problem (a circuit's output for any input shape), the idea (describe the circuit once by its kick response, build any output from kicks), the goal (know what h(t) is, see why output = sum of echoes, use Y = HX instead of the integral), the link (ties Concept 2's L{δ} = 1 to Ch 14's H(s)).

Rocky also said yes to adding intros to the wiki: each of the six Ch 15 sections now opens with a `> [!info] What you're learning` callout (About / Goal / Connects to). Future concept merges should include one.

### Check question
RC low-pass with H(s) = 1/(s + 1).
(a) Impulse response h(t)? (b) Step input: Y(s) and y(t) by multiplying. (c) In words: why is the step response the integral of the impulse response? (Hint: Concept 2.)

**Rocky's answer (a):** e^(−t). ✔ (Strictly e^(−t)u(t): nothing before the kick.) Meaning: kick an RC with τ = 1 s, the output jumps to 1 and fades. (b), (c) pending.

**Rocky's answer (b):** Y = 1/[s(s + 1)], y = 1 − e^(−t). ✔ Same curve as the slider's first 2 s (exact 1 − e^(−t)). Pole at 0 from the step = forced 1; pole at −1 from the RC = natural −e^(−t). (c) pending.

**(c):** Rocky: "im not quite sure". Explained:
- Concept 2 chain: u(t) = ∫δ. In s: step = 1/s = impulse (1) ÷ s.
- So Y_step = H·(1/s) = (H·1)/s = (impulse response's transform) ÷ s. ÷ s = integrate → y_step = ∫₀ᵗ h dτ.
- Intuition: a step is a never-ending stream of kicks; each adds its echo; the output at time t = total area under h from 0 to t.
- Check: ∫₀ᵗ e^(−τ)dτ = 1 − e^(−t) ✔.
- Visual: slider; top plot h = e^(−t) with the area from 0 to t shaded, bottom plot step response with a dot whose height = that area.

Rocky: "what is step response anyways" → the output when the input is a unit step (flip on a 1 V or 1 A source at t = 0 and leave it on), starting with nothing stored. Same thing as the "step response of RC/RLC" from Ch 7/8. Impulse response = the reaction to a kick (theory's favourite: its transform is H(s)); step response = the reaction to flipping a switch (the lab's favourite: easy to produce and measure). Both fully describe the circuit, and step = ∫ impulse. A V₀ step → just scale by V₀ (linearity). Diagram: two rows, input → circuit → output, for the impulse and the step.

Rocky: "shouldnt there be a jump at the beginning for the second one as there is one for the first one" → No. The output is a capacitor voltage, and v_C can only jump if an infinite current dumps charge instantly (i = C dv/dt). Impulse input = exactly that (infinite for zero time → charge CV dumped → v_C jumps to 1). Step input = finite 1 V → finite current 1/R → v_C climbs at a finite rate (initial slope 1/RC = 1 V/s), starting from 0. The *input* jumps; the capacitor voltage can't. Also: integrating (step = ∫h) smooths jumps; area starts at 0. IVT check: impulse s·1/(s+1) → 1; step s·1/[s(s+1)] → 0. Graph: step input jumping vs v_C starting at 0 with a tangent of slope 1.

Rocky: "how is there a jump for impulse then" → Treat δ as a very tall, thin pulse: height 1/ε volts, width ε, area 1. During the pulse the current through R is huge (1/(εR)), so charge pours in fast: Q = ∫i dt ≈ (1/εR)·ε = 1/R → v_C = Q/C = 1/RC = 1 V here. Then the source drops to 0 (acts as a wire) and C discharges through R → e^(−t). As ε → 0 the rise gets steeper until it's vertical: the jump. Jump height = 1/RC (that's why h = (1/RC)e^(−t/RC) in general). Interactive: ε slider showing the tall-thin pulse and the output's rise squeezing into a jump. Contrast: a 1 V step has height 1, not 1/ε, so it never pours charge in fast enough to jump.

---

## Concept 6: Initial and final value theorems — ✅ merged into wiki
Merged into `ch15-laplace-transform.md`: "Initial and final value theorems" (circuit-meaning table, why × s table on the overdamped example, why bother + 3 uses, warning callout with the lossless LC and positive-feedback failures, the RLC check as an example table). Rocky said he understands.

### Explanation given
- f(0⁺) = lim s→∞ of sF(s); f(∞) = lim s→0 of sF(s).
- Circuit meaning: s → ∞ = very high frequency → Z_C = 1/sC → 0 (C short), Z_L = sL → ∞ (L open). That's the circuit at the instant after the switch (with zero stored energy). s → 0 = DC → C open, L short. That's the circuit at t = ∞. Same "t = 0⁺ circuit" and "t = ∞ circuit" as Ch 7/8, just done in s.
- Use: check answers in seconds without inverting.
- Final value trap: only valid if the response actually settles, i.e. all poles of sF(s) in the left half. Sine source (poles on jω) or unstable (RHP) → the theorem gives a number that's wrong.
- Visual: the step-response curve with t = 0⁺ ↔ s → ∞ and t → ∞ ↔ s → 0 marked, with the two equivalent circuits.

### Check question
Same series RLC (R = 4 Ω, L = 1 H, C = 1/13 F, 10 V step, all energy zero at start). I(s) = 10/(s² + 4s + 13), V_L(s) = 10s/(s² + 4s + 13).
(a) Predict i(0⁺), i(∞), v_L(0⁺), v_L(∞) from the circuit (shorts/opens).
(b) Confirm each with the theorems.
(c) Why can't you use the final value theorem on V(s) = 10/(s² + 25)?

**Rocky's answer (a):** i(0⁺) = 0, i(∞) = 0, v_L(0⁺) = 10, v_L(∞) = 0. ✔ All correct. Reasoning given back: 0⁺, L open → i = 0 → no drop on R, C is a short → the whole 10 V sits across the open L. ∞: C open → i = 0; L short → v_L = 0. (b), (c) pending.

**Rocky's answer (b, c):** 0, 0, 10, 0; poles on jω axis, never settles. ✔ All correct.
- Working: s·I = 10s/(s² + 4s + 13) → 0 at both ends; s·V_L = 10s²/(s² + 4s + 13) → 10 (s → ∞), 0 (s → 0). Highest powers decide s → ∞; constant terms decide s → 0.
- (c): poles ±j5, v = 2 sin 5t. Blind FVT gives lim 10s/(s² + 25) = 0, a wrong "answer", since it swings ±2 V forever.

### Rocky's question
"why do we do this" (why bother with IVT/FVT)

### Explanation given
- 1) Cheap checkpoint: after building V(s) and before the expensive inverse, two limits catch setup errors (wrong impedance, missing source). On exams, a wrong V(s) makes every later step wrong.
- 2) Sometimes you only need the endpoint: "what does it settle to?", "does it jump at the switch?". Then there's no need for partial fractions at all, especially for 3rd order and higher, where inverting is painful.
- 3) The circuit picture can fail where the formula doesn't: dependent sources, op amps, coupled coils make shorts/opens hard to see; the limit works on any V(s).
- Visual: workflow flowchart with the IVT/FVT checkpoint between "find V(s)" and "partial fractions".

### Rocky's clarification
"i meant why do we multiply it by s"

### Explanation given
- A final value A sits in F(s) as A/s (a step). Multiplying by s cancels that 1/s so A comes out on its own.
- Every decaying piece K/(s − p) becomes K·s/(s − p). At s → 0 that's K·0/(−p) = 0, so all transients vanish and only A survives → final value.
- At s → ∞, K·s/(s − p) → K, so every piece contributes its residue, and the sum of residues = sum of all pieces at t = 0 → initial value. (Same as Concept 5's "t = 0 check".)
- Walked through 6/s − 9/(s+1) + 3/(s+3) in a table: ×s, then s → 0 gives 6 + 0 + 0 = 6; s → ∞ gives 6 − 9 + 3 = 0.
- Without the s: F(s) itself at s → 0 blows up (6/s → ∞), and at s → ∞ goes to 0. Useless.
- One-line proof via the derivative rule: L{f′} = sF − f(0⁻), and at s → 0 the left side → ∫f′ dt = f(∞) − f(0), so sF → f(∞).

### Rocky's question
"what would be an example where its not on the left half"

### Explanation given (interactive graph with 3 cases, FVT claim vs real curve)
- Settles (for contrast): the R = 4 RLC, sV = 130/(s² + 4s + 13), poles −2 ± j3 → FVT 10 V ✔.
- On the jω axis: same circuit with R = 0, L = 1 H, C = 1/4 F (lossless LC). V_C = 40/[s(s² + 4)], sV_C = 40/(s² + 4), poles ±j2. FVT says 10 V, but v_C = 10 − 10cos 2t swings 0 ↔ 20 V forever (no resistor to burn the energy). The FVT just reports the average, which is misleading.
- Right half: op amp with positive feedback (an oscillator or latch circuit), V(s) = 2/(s − 0.5). Pole at +0.5. FVT says lim 2s/(s − 0.5) = 0 V, but v = 2e^(0.5t) blows up (in reality it rails at the supply).
- Moral: check the poles first; the theorem always spits out a number, even when the answer is "no final value".

### Rocky's question
"why cant i just plug f(infinity) to find the final answer"

### Explanation given
- You can, if you already have f(t). That's always valid, and it even exposes the traps on its own (cos 2t has no value at ∞; e^(0.5t) → ∞).
- The point of the FVT: in circuits you get F(s) first (from the s-domain circuit). Getting f(t) means partial fractions + inverse, the slow step. The FVT jumps from F(s) straight to f(∞) and skips the inversion.
- Two-route diagram: F(s) → partial fractions → f(t) → t = ∞ (long) vs F(s) → ×s, s = 0 (short); same answer when it settles.
- Side note: plugging s = ∞ or s = 0 into F(s) itself (no × s) doesn't work: F(∞) = 0 and F(0) blows up for a step.

### Rocky asked for a recap of the FVT
Gave a 4-line summary card: formula f(∞) = lim s→0 sF(s); meaning = where it settles = DC circuit (C open, L short); why × s (cancels the step's 1/s, kills transients); only when it settles (all poles of sF(s) in the left half, none on jω/RHP). Plus a 3-step use recipe and the 10 V RLC example (130/[s(s²+4s+13)] → 130/13 = 10).

---

## Concept 5: Partial fractions = splitting the response into pieces — ✅ merged into wiki
Merged into `ch15-laplace-transform.md`: "Partial fractions split the response into pieces" (pole = shape, residue = how much, cover-up, complex-pair handling, two-checks tip), both RLC examples, and a new figure `attachments/ele-302-laplace-dominant-pole.svg` (each piece + total) with the dominant-pole explanation. Rocky said he understands after the graph.

### Explanation given
- Each partial-fraction term K/(s − p) is one piece of the response. The **pole** (from Concept 4) sets the piece's shape; the **residue K** sets how much of it gets excited, which depends on the source and the initial conditions.
- Fast residue for a simple pole: K = (s − p)F(s) evaluated at s = p (cover-up).
- The term at s = 0 (step source) is the final value; the rest is the transient.
- Complex pair: don't split into complex fractions. Write it as (As + B)/[(s + α)² + ω_d²], then split into (s + α) and ω_d pieces → e^(−αt)cos and e^(−αt)sin.
- Built-in checks: all terms at t = 0 must add up to the initial value; the constant must match DC analysis.
- Finished the Concept 4 example: 130/[s(s² + 4s + 13)] = 10/s − (10s + 40)/[(s + 2)² + 9] → v_C = 10 − 10e^(−2t)cos 3t − (20/3)e^(−2t)sin 3t. t = 0: 10 − 10 = 0 ✔.

### Check question
Series RLC, R = 4 Ω, L = 1 H, C = 1/3 F, 6 V step, output across C: V_C(s) = 18/[s(s + 1)(s + 3)].
(a) Before any algebra: damping case, which term is forced, final value.
(b) The three residues. (c) v_C(t). (d) Check t = 0, and say which natural piece dies first.

**Rocky's answer:** overdamped, s = 0 forced, final 6 V; 6/s − 9/(s+1) + 3/(s+3); v_C = 6 − 9e^(−t) + 3e^(−3t); v_C(0) = 0. ✔ All correct. Skipped "which dies first".
- Filled in: e^(−3t) dies first (pole further left, τ = 1/3 s). e^(−t) lingers (τ = 1 s) → the **dominant pole** is the one closest to the jω axis; it sets the settling time (~5 s here, not ~1.7 s).
- Extra check: dv_C/dt at 0⁺ = 9 − 9 = 0 ✔, matching i_L(0) = 0 → i_C = C dv/dt = 0.

### Rocky's feedback
"i dont quite get what yu just explained. in the future lease make better visuals" (the table-based dominant-pole explanation + slope check didn't land).

### Re-explained with a graph
- Interactive plot of the three pieces (6, −9e^(−t), 3e^(−3t)) and their sum, with a time slider and live readouts.
- Story: at t = 0 the pieces cancel (6 − 9 + 3 = 0). The fast piece (pole −3) is basically gone by ~1.5 s. After that, the only thing still holding v_C below 6 V is the slow piece (pole −1), which takes ~4.6 s to fall under 1%. So the circuit is "done" only when the **slowest** piece is done → the pole nearest the jω axis (the dominant pole) sets the settling time.
- Dropped the slope check as a side detail.

---

## Concept 4: Poles = the natural response — ✅ merged into wiki
Merged into `ch15-laplace-transform.md`: "Poles tell you the response's shape" (location table, α = −Re, ω_d = Im), "This is Ch 8 again" (damping cases as pole positions, ω_d formula = imaginary part), "Forced vs natural" (source poles mirror the input; when a circuit pole sits at 0), note that a pole at 0 isn't automatic, the RLC check question as an example. Rocky said he understands.

### Explanation given
- Each pole p of F(s) contributes a term K·e^(pt) to f(t). Pole location = shape of that term.
- Map: negative real → decaying exponential; complex pair −α ± jω_d → e^(−αt)cos(ω_d t + φ), a decaying ring; on the jω axis → steady oscillation (lossless LC); at origin → constant (the DC/final level); right half-plane → grows (unstable; impossible for passive RLC, possible with op amps); repeated pole → extra t factor, (A + Bt)e^(−αt).
- Distance left of the jω axis (α) = how fast it dies. Height (ω_d) = how fast it rings.
- Link to Ch 8: series RLC denominator s² + (R/L)s + 1/LC is the Ch 8 characteristic equation. Poles = −α ± √(α² − ω₀²). Overdamped = two separate real poles, critically damped = double real pole, underdamped = complex pair. Ch 8's three cases are just three places the poles can sit.
- Forced vs natural (Ch 7/8): poles that come from the **source** (1/s for a step → pole at 0) give the forced response; poles from the **circuit** give the natural response.

### Check question
Series RLC, R = 4 Ω, L = 1 H, C = 1/13 F, 10 V step, output across C: V_C(s) = 130/[s(s² + 4s + 13)].
(a) Poles. (b) Which come from the source, which from the circuit. (c) Without inverting: final value, decay rate, ringing frequency, damping case.

**Rocky's answer (part a):** 0, −2 ± 3i. ✔ Correct (write j in circuits, since i is current). Parts (b) and (c) still to answer.

**Rocky's answer (b, c):** 0 from source, −2 ± j3 from circuit; 10 V, α = 2, ω_d = 3, underdamped. ✔ All correct.
- Cross-checks given: α = R/2L = 4/2 = 2 ✔; ω₀ = 1/√LC = √13 ≈ 3.61 > α → underdamped ✔; ω_d = √(ω₀² − α²) = √(13 − 4) = 3 ✔. Final value two ways: circuit (C open at DC, no current, no drop across R or L → v_C = 10 V) and the pole at 0 (130/13 = 10).
- Rocky: "is w_d also not just the imaginary part of the roots" → Yes. ω_d = Im(pole), α = −Re(pole). √(ω₀² − α²) is just the quadratic formula's imaginary part written in Ch 8 symbols: roots of s² + 2αs + ω₀² are −α ± √(α² − ω₀²) = −α ± j√(ω₀² − α²). Reading the poles directly is faster; the Ch 8 formula is for when you only have R, L, C. Overdamped: the √ is real → imaginary part 0 → no ringing.
- Rocky: "will there always be a pole at 0" → No. A pole at 0 means "something constant (DC) is left forever". It came from the step source's 1/s. The source's poles mirror the source's shape: no source (just initial energy) → none (RC discharge 4/(s+1) settles at 0); impulse → none (X = 1); step → 0; ramp → double pole at 0; sine at ω → ±jω, so the forced response is a steady sine (that's AC steady state/phasors); e^(−at) → −a. That's why the forced response "looks like the input".
- Circuits can put a pole at 0 too, but only with nowhere for charge to drain: op-amp integrator H = −1/(sRC), or a current source into a bare C (Concept 2's I/(Cs²)). Passive RLC with resistance in the path won't.
- Full shape without inverting: starts at 0, overshoots and rings around 10 V at 3 rad/s (period ≈ 2.1 s) inside an e^(−2t) envelope; τ = 1/α = 0.5 s, so it's settled after ~2.5 s (5τ).

---

## Concept 3: Properties in circuit terms — ✅ merged into wiki
Merged into `ch15-laplace-transform.md`: "Properties, through circuit eyes" (table), "Initial conditions become sources" (C and L derivations, new figure `attachments/ele-302-laplace-ic-models.svg` with all four models, series/parallel table), tip callout on /s vs no /s (impulse kick meaning, units, slips, why the battery picture still discharges), RC discharge example. Rocky said he understands.

### Explanation given
- Main one: differentiation. L{df/dt} = sF(s) − f(0⁻). The "− f(0⁻)" is where the circuit's memory (stored energy) enters.
- Capacitor: i = C dv/dt → I = sCV − Cv(0⁻) → V = I/(sC) + v(0⁻)/s. s-domain model = impedance 1/sC **in series with** a voltage source v(0⁻)/s (a step of the initial voltage).
- Inductor: v = L di/dt → V = sLI − L·i(0⁻). Model = impedance sL in series with a voltage source L·i(0⁻), polarity opposing the current direction.
- Meaning: initial conditions become extra sources. A charged capacitor = an uncharged capacitor + a battery that was always there.
- Frequency shift: e^(−at)f(t) ↔ F(s + a). Damping shifts the poles left by a. A decaying ring (Ch 8 underdamped) = a sine whose poles moved from ±jω to −a ± jω.
- Others: linearity = superposition, integration = ÷ s, time shift = e^(−as) (Concept 2).

### Rocky's question
"so let me get this straight. a charged capacitor is equivilent to an empty capacitor in series with a battery with a voltage equivilent to the voltage of the charged capcitor divided by second? and a charged inductor is equivienlent to an empty inductor in series with a battery with a voltage equivilent to the charge of the inductor times its L"

### Explanation given
- Capacitor: right idea. Fixes: "÷ s" is the Laplace variable, not seconds. In time domain it's literally a DC battery of v(0⁻) volts in series with an empty C. v(0⁻)/s is how that constant battery (a step v(0⁻)u(t)) looks in s.
- Inductor: two fixes. (1) It's the initial **current** i(0⁻), not charge. (2) L·i(0⁻) has no 1/s, so it is **not** a battery: in time it's L·i(0⁻)·δ(t), an instant kick. It only exists as a neat series source in the s-domain.
- The "battery-like" time-domain picture for an inductor is a **DC current source i(0⁻) in parallel** with an empty L (current is what an inductor stores; voltage is what a capacitor stores).
- Duality table: C stores voltage → series voltage source v(0⁻)/s; L stores current → parallel current source i(0⁻)/s. Each also has the other form via source transformation (C: parallel current source C·v(0⁻); L: series voltage source L·i(0⁻)).

### Rocky's question
"what ios L.i(s) then, a current source?"

### Explanation given
- Notation: it's L·i(0⁻) (a number, the starting current), not L·I(s) (the whole current's transform).
- It's a **voltage** source, not a current source. It sits in series and has units H·A = V·s, which is exactly the units of a voltage transform V(s) (volts integrated over time).
- In time domain it's the voltage impulse L·i(0⁻)·δ(t). Meaning: hit an empty inductor with that kick and i = (1/L)∫v dt = (1/L)·L·i(0⁻) = i(0⁻). The impulse instantly "charges" the empty inductor up to its starting current at t = 0. That's why empty L + this kick ≡ charged L.
- Same trick for C's parallel form: current source C·v(0⁻) ↔ C·v(0⁻)·δ(t) = a charge Q = C·v(0⁻) dumped in instantly → charges the empty C to v(0⁻). Ties back to Concept 2 (δ = instant charge).
- Rule to tell them apart: a "/s" source is a steady DC source; a source with no /s is an impulse (instant kick).

### Rocky's question
"so it is only an equivilent voltage source at that time? is the capacitor version also the same thing"

### Explanation given
- Yes for the inductor's series form: L·i(0⁻)·δ(t) is zero for every t > 0. It acts only at the instant t = 0, loads the energy, then vanishes.
- Capacitor: depends on which form. Its series form v(0⁻)/s is a DC battery that stays for all t ≥ 0 (not just at t = 0). Its parallel form C·v(0⁻) is an impulse, so it acts only at t = 0.
- It's the form, not the element, that decides: "/s" = there the whole time; "no /s" = instant kick at t = 0 only.
- 2×2 table: C series v0/s (always), C parallel C·v0 (instant); L series L·i0 (instant), L parallel i0/s (always).
- How the "always-on battery" picture works for the capacitor: terminal voltage = battery v0 + voltage on the empty C. As current flows out, the empty C charges up with the opposite sign, so the total decays even though the battery never changes.

### Check question
0.5 F capacitor charged to 4 V, connected across a 2 Ω resistor at t = 0.
(a) Draw its s-domain model (impedance + source values).
(b) Find V_C(s) and v_C(t). Check against τ = RC.

**Rocky's answer:** model 2/s and 4/s; V_C = 4/(s + 1); v_C = 4e^(−t)u(t). ✔ All correct.
- Working shown back: I = (4/s)/(2/s + 2) = 2/(s + 1); V_C = I·R = 4/(s + 1). Pole at s = −1 = −1/RC → τ = 1 s ✔ (RC = 2 × 0.5).
- Pointed out: the pole location alone gave the decay rate, before inverting. Preview of Concept 4.

---

## Concept 2: Singularity functions as circuit events — ✅ merged into wiki
Merged into `ch15-laplace-transform.md`: "Singularity functions are circuit events" (events table, delay = e^(−as), L{δ} = 1 ⇒ H(s) is the transform of the impulse response, δ→u→r chain), tip callout on constant current vs the RC exponential (series vs parallel R, which quantity the source fixes, the pole view), the check question as an example, extra key formulas. Rocky said he understands.

### Explanation given
- u(t) = a switch closing at t = 0. A V₀ DC source switched in is V₀u(t) → V₀/s. u(t − a) = the switch closes at t = a → e^(−as)/s (delay = multiply by e^(−as)).
- Pulse = switch on then off: V₀[u(t) − u(t − a)].
- δ(t) = derivative of u(t). Circuit meaning: step a capacitor's voltage instantly and i = C dv/dt = C·V₀·δ(t), i.e. a finite charge CV₀ delivered in zero time. L{δ} = 1.
- Why "= 1" matters: δ hits the circuit with every frequency equally. Output = H(s)·1 = H(s), so the transfer function from Ch 14 *is* the transform of the impulse response h(t). (Full payoff in Concept 7, convolution.)
- r(t) = t·u(t) = ramp. Circuit: constant current I into a capacitor gives v = (I/C)·t·u(t). L{r} = 1/s².
- Chain: δ → u → r, each the integral of the one before. In s: 1 → 1/s → 1/s² (integrate = divide by s).

### Rocky's question
"isnt a charging capacitors voltage not linear though"

### Explanation given
- The exponential curve is from charging through a **resistor from a voltage source** (RC step response). There the current is i = (V_s − v_C)/R, which shrinks as v_C rises, so dv/dt = i/C shrinks → curve flattens → exponential.
- With a **current source**, i is forced to stay I no matter what v_C is, so dv/dt = I/C is constant → straight line. (Real current sources run out of voltage headroom eventually, but in the ideal model it ramps forever.)
- s-domain view (preview of Concept 4): RC + voltage source → V_C(s) = V₀/[s(1 + sRC)] = V₀/s − V₀/(s + 1/RC). The pole at s = −1/RC *is* the exponential e^(−t/RC). Current source → V_C(s) = I/(Cs²): only poles at s = 0, so no exponential, only a ramp.
- Rule of thumb: an exponential in time ⇔ a pole off the origin in s.

### Rocky's question
"so basically theres no resistor"

### Explanation given
- Close, but the real condition is "the capacitor's current doesn't depend on its own voltage", not "no resistor".
- A resistor **in series** with a current source changes nothing: the source still forces I through everything in the loop → still a ramp.
- (see follow-up below)
- A resistor **in parallel** with C does matter: some of I leaks through R, and the leak grows with v_C (v_C/R) → the capacitor's share shrinks → exponential, settling at v_C = IR. In s: V_C = I/[s·C(s + 1/RC)], which has a pole at −1/RC.

### Rocky's question
"as the voltage drops from the resistor in series, doesnt the current also then decrease and therefore should change in the capacitor?"

### Explanation given
- Root of the confusion: the habit from voltage-source circuits, where voltage is fixed and current is the result. A current source flips that: **current is fixed, voltage is the result.**
- Ohm's law V_R = IR then runs "I → V_R": with I locked, V_R is locked at IR. The resistor's drop can't push back on the current.
- What absorbs the change is the **source's own terminal voltage**: by KVL, v_source(t) = IR + v_C(t), which climbs as v_C climbs. An ideal current source will produce whatever voltage it takes.
- Numbers (I = 3 mA, R = 1 kΩ, C = 1 mF): v_C = 3t, V_R = 3 V always, v_source = 3 + 3t. At t = 0, 1, 2 s: v_source = 3, 6, 9 V.
- Contrast: a voltage source is stuck at V_s, so as v_C rises the leftover V_s − v_C across R shrinks → i shrinks. That's the exponential case.
- Real current sources have a maximum output voltage (compliance); once reached, it stops being a current source and the ramp ends.

### Check question
(a) 12 V source switched in at t = 0 and back out at t = 5 s: write v(t) with steps, then V(s).
(b) A constant 3 mA flows into an uncharged 1 mF capacitor from t = 0: write v_C(t) and V_C(s).

**Rocky's answer:** (a) v = 12[u(t) − u(t−5)], V = (12/s)(1 − e^(−5s)). (b) v_C = 3t·u(t), V_C = 3/s². ✔ Both correct.
- Feedback: in (a) the e^(−5s) reads as "the switch-off happens 5 s late". In (b) I/C = 3 mA / 1 mF = 3 V/s; V_C = (1/C)·(I/s)·(1/s) is the capacitor impedance 1/(sC) times a step current I/s, which is a preview of Ch 16.

---

## Concept 1: Definition — ✅ merged into wiki
Merged into `ch15-laplace-transform.md` Notes: "What the transform is (and why circuits use it)": table of 0⁻/one-sided/e^(−st) reasons, convergence via the spinning e^(−jωt), "why bother", the 4e^(−3t) example, key formulas. Rocky said he understands.

### Rocky's question
"Let's continue the ELE learning with Laplace transforms." (Starting Ch 15 fresh.)

### Explanation given
- Ch 14 already used s = σ + jω for impedance. Laplace is where s comes from: it rewrites a time signal f(t) as a function of s.
- Definition (one-sided): F(s) = ∫ from 0⁻ to ∞ of f(t) e^(−st) dt.
- Why one-sided: circuits are "switched on" at t = 0. Everything before is summarised by initial conditions (v_C(0⁻), i_L(0⁻)), so we only integrate t ≥ 0.
- Why 0⁻ (not 0): so an impulse sitting exactly at t = 0 is counted, and so the initial conditions are the values just before the switch, which is what we actually know.
- Convergence: e^(−st) must kill f(t) as t → ∞. That only works for Re(s) = σ big enough. Example: e^(−at) needs σ > −a.
- Worked from the definition:
  - L{u(t)} = ∫ e^(−st) dt from 0 to ∞ = 1/s (σ > 0)
  - L{e^(−at)u(t)} = ∫ e^(−(s+a)t) dt = 1/(s + a) (σ > −a)
- Big picture: derivative → multiply by s, integral → divide by s. Differential equations become algebra.

### Check question
From the definition, find L{4e^(−3t)u(t)} and say which σ it converges for.

**Rocky's answer:** 4/(s+3), converges for σ > −3. ✔ Correct.
- Feedback given: the 4 pulls straight out of the integral (linearity, which is Concept 3). σ > −3 is because the integrand is 4e^(−(σ+3)t)·e^(−jωt); the magnitude decays only if σ + 3 > 0. The jω part just spins and never affects convergence.
