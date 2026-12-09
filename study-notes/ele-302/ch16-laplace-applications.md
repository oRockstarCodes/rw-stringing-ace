# ELE 302 Ch 16: Applications of the Laplace Transform — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/ele-302/ch16-laplace-applications.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

Format reminder: intro block (about / goal / connects to) first, then a real rendered visual with a "what you're looking at" walkthrough, a variable table before any calculation, short numbered steps, one check question.

**Note (2026-12-06):** the wiki page for Ch 16 is still an empty template, so the concept plan follows Alexander & Sadiku Ch 16. Ch 15 already covered the element models with initial-condition sources (Ch 15 Concept 3) and "the transformed KVL is KVL on the s-circuit" (Ch 15 Concept 8), so Ch 16 starts from the drawing.

## Concept plan (follows Alexander & Sadiku Ch 16)

1. The s-domain workflow: ICs from the t < 0 DC circuit → draw the s-circuit → nodal/mesh → partial fractions → check both ends
2. Every Ch 3–4 tool works in s: nodal, mesh, superposition, Thevenin/Norton with impedances in s
3. Transfer function H(s) = output/input with zero ICs: the four types, poles and zeros, link to Ch 14 (s = jω, Bode) and Ch 15 Concept 7 (H(s) = L{h(t)})
4. Zero-state + zero-input = complete response; which poles come from the circuit vs from the input
5. Stability: all poles in the left half-plane; passive RLC is always stable; op-amp/dependent-source circuits can go unstable (find the gain range)
6. Network synthesis (if covered): build an RLC/op-amp circuit that has a given H(s)
7. State variables (if covered): writing the circuit as ẋ = Ax + Bu

**Scope (2026-12-06):** Rocky: "let's skip them for now" → Concepts 6 and 7 skipped for now. Chapter = Concepts 1–5; revisit 6–7 only if he asks.
**Scope update (2026-12-06, later):** Rocky: "lets do network synthesis and state variables" → Concepts 6 and 7 back on.

---

## Practice: source-free RLC after a switch opens (screenshot problem) — 🟡 in progress (2026-12-08)

### Rocky's question
"Derive an equation for i(t) and explain how you got it" (screenshot: node V(t) with 2 Ω to ground, 2 Ω + 2 H series to ground carrying i(t), 1 F to ground, and an 8 V source connected through a switch that acts at t = 0).

### Explanation given
- Read the switch as **opening** at t = 0 (source connected before, removed after). If it closed instead, the ideal 8 V source would pin V = 8 and the capacitor would do nothing, leaving a plain RL answer i = 4(1 − e^(−t)).
- t < 0 (DC steady state, L short, C open): V = 8 V, so v_C(0) = 8 V and i(0) = 8/2 = 4 A.
- t > 0, s-domain: C → 1/s with a parallel source Cv(0) = 8 into the node; L → 2s with a series source Li(0) = 8.
- KCL at V (leaving): V/2 + I + sV − 8 = 0. Branch: V = (2 + 2s)I − 8.
- Substitute: I(2s² + 3s + 2) = 8s + 12 → I = (4s + 6)/(s² + 1.5s + 1). Same denominator as 16.30.
- Complete the square: (s + 0.75)² + 7/16, ω_d = √7/4 = 0.6614. Numerator 4(s + 0.75) + 3.
- i(t) = e^(−0.75t)[4cos(0.6614t) + 4.536 sin(0.6614t)] A, t ≥ 0 (4.536 = 12/√7). Underdamped.
- Checks: i(0⁺) = 4 ✔; di/dt(0⁺) = (v − 2i)/L = (8 − 8)/2 = 0, formula −3 + 3 = 0 ✔; i(∞) = 0 (no source left) ✔.

---

## Practice: Prob. 16.83, impulse and step response of series RL — 🟡 in progress (2026-12-08)

### Rocky's question
"How do I do 16.83" (Fig. 16.101: v_s → L → R to ground, v_o across R; find (a) the impulse response h(t), (b) the unit step response).

### Explanation given
- H(s) by voltage divider: R/(R + sL) = (R/L)/(s + R/L).
- (a) Impulse: input δ(t) → V_s = 1, so the output is H(s) itself. h(t) = (R/L)e^(−Rt/L)u(t).
- (b) Step: V_s = 1/s → H/s = (R/L)/[s(s + R/L)] = 1/s − 1/(s + R/L) (cover-up: both residues ±1). Step response = (1 − e^(−Rt/L))u(t).
- Matches the book. Link: step response = ∫ impulse response (dividing by s = integrating).
- Checks: step at 0⁺ = 0 (L blocks a sudden jump in current) ✔; at ∞ = 1 (L is a short at DC, so all of v_s lands on R) ✔; time constant L/R ✔ (Ch 7).

---

## Practice: Prob. 16.77, transfer function with a dependent source — 🟡 in progress (2026-12-08)

### Rocky's question
"How do I do 16.77" (Fig. 16.96: V_s → 0.5 F (current i) → node V_x; dependent source 2i pushing up into V_x; 1 H from V_x to V_o; 3 Ω from V_o to ground. Find H = V_o/V_s).

### Explanation given
- Transfer function → zero initial conditions, then find V_o/V_s.
- KCL at V_x: i in through the capacitor + 2i in from the source = 3i, which all leaves through the 1 H into the 3 Ω. So V_o = 3·(3i) = 9i.
- V_x = V_o + s·(3i) = 9i + 3si.
- Capacitor branch defines i: i = 0.5s(V_s − V_x) = 0.5s(V_s − 9i − 3si) → i(1.5s² + 4.5s + 1) = 0.5s·V_s → i = s·V_s/(3s² + 9s + 2).
- H(s) = V_o/V_s = 9s/(3s² + 9s + 2). Matches the book.
- Dependent-source method: treat 2i like a normal source in KCL, then add one extra equation that defines i in terms of node voltages. Never turn it off.
- Checks: H(0) = 0 (DC: the capacitor blocks, so i = 0, the source is off, and v_o = 0) ✔. H(∞) → 0 (the inductor blocks at high frequency) ✔. Band-pass shape.

---

## Practice: Prob. 16.66, inverting op amp with RC feedback — 🟡 in progress (2026-12-08)

### Rocky's question
"What's the answer for 16.66" (Fig. 16.89: v_s = 12e^(−5t)u(t) V → 20 kΩ → inverting input; feedback 10 kΩ ∥ 50 µF; + input grounded).

### Explanation given
- Inverting amp in the s-domain: V_o = −(Z_f/Z_in)·V_s. Z_f = R ∥ 1/(sC) = R/(1 + sRC), RC = 10k × 50µ = 0.5 s.
- Z_f/Z_in = (10k/20k)/(1 + 0.5s) = 1/(s + 2). So H(s) = −1/(s + 2).
- V_o = −12/[(s + 5)(s + 2)] = −4/(s + 2) + 4/(s + 5), so v_o(t) = 4(e^(−5t) − e^(−2t))u(t) V.
- Assumed the capacitor starts uncharged (not stated; standard for op amp problems).
- Rocky: "Can you do it via nodal analysis?" Ideal op-amp rules: V₋ = V₊ = 0 (virtual ground), and no current into the inputs. KCL at the − node only (currents leaving): (0 − V_s)/20k + (0 − V_o)/10k + (0 − V_o)·s(50µ) = 0 → V_o(10⁻⁴ + 5×10⁻⁵ s) = −V_s/20k → V_o = −V_s/(s + 2). Same as the formula. Don't write KCL at the output node: the op amp supplies whatever current is needed there (unknown). Tip: multiply through by 20k to clear the tiny numbers.
- Checks: v_o(0⁺) = 0 ✔ (the capacitor voltage is v_o). Slope: input current 12/20k = 0.6 mA goes into C at t = 0⁺, so dv_o/dt = −0.6m/50µ = −12 V/s; formula: −20 + 8 = −12 ✔. v_o(∞) = 0 ✔. Even-numbered, so no book answer.

---

## Practice: Prob. 16.65, series RLC with AC source + charged C — 🟡 in progress (2026-12-08)

### Rocky's question
"Can you explain 16.65" (Fig. 16.88: 100cos4t V source, switch closes at t = 0, series 6 Ω, 1 H, 1/9 F; v(0) = 100 V; find the complete response v(t)).

### Explanation given
- ICs: v(0) = 100 V, i(0) = 0 (switch open before t = 0, so no current).
- s-domain (series models, since it's one loop): source 100s/(s² + 16); 6; s; 9/s in series with a 100/s source (+ at the top).
- KVL: I(6 + s + 9/s) = 100s/(s² + 16) − 100/s, so I = −1600/[(s² + 16)(s + 3)²]. The (s + 3)² means critically damped.
- V = 100/s + (9/s)·I = 100/s − 14400/[s(s² + 16)(s + 3)²]. The 1/s terms cancel (residue 100 at s = 0).
- Partial fractions: V = 110.08/(s + 3) + 192/(s + 3)² − (10.08s − 138.24)/(s² + 16). Residue at j4 is computed with complex numbers: (3 + j4)² = −7 + j24.
- v(t) = [110.1e^(−3t) + 192te^(−3t) − 10.08cos4t + 34.56 sin4t]u(t) V. Matches the book.
- Rocky: "Can't I do V = IZ once I got the current?" Yes, but for a charged capacitor V = I·(9/s) + 100/s. The capacitor's terminal voltage includes its IC source; I·Z_C alone is only the voltage across the impedance part. Missing the 100/s would give v(0) = 0 instead of 100. Alternative without the IC source: KVL the other way round the loop, V = V_s − I(6 + s) (the L has no IC source, since i(0) = 0). Same V(s).
- Rocky: "How did you do the partial fractions for s = j4?" Complex cover-up for a quadratic factor: multiply W by (s² + 16), then set s = j4 so that s² + 16 = 0 and every other term dies. That gives D(j4) + E = 14400/[j4(3 + j4)²]. Arithmetic: (3 + j4)² = −7 + j24; j4(−7 + j24) = −96 − j28; multiply by the conjugate over 96² + 28² = 10000 → −138.24 + j40.32. D and E are real, so match real parts (E = −138.24) and imaginary parts (4D = 40.32, D = 10.08): one complex equation gives two real unknowns. Inverting: s/(s² + 16) → cos4t, 4/(s² + 16) → sin4t, so 138.24/(s² + 16) = 34.56·4/(s² + 16). The minus sign comes from V = 100/s − W.
- Rocky: "How did you do the s + 3 term?" Repeated pole. C (over (s + 3)²): cover-up, multiply by (s + 3)² and set s = −3 → 14400/[(−3)(25)] = −192. B (over (s + 3)): plain cover-up fails (s = −3 still blows up). Two ways: (1) large-s trick: multiply W by s and let s → ∞; the left side → 0 (W ~ 1/s⁵), the right side → A + B + D, so B = −100 − 10.08 = −110.08; (2) derivative rule: B = d/ds[14400/(s³ + 16s)] at s = −3 = −14400(3s² + 16)/(s³ + 16s)² = −14400·43/5625 = −110.08 ✔ both agree. V = 100/s − W flips the signs: +110.08/(s + 3) → 110.08e^(−3t), +192/(s + 3)² → 192te^(−3t).
- Complete response = transient (e^(−3t), te^(−3t)) + steady state (4 rad/s sinusoid).
- Checks: v(0) = 110.08 − 10.08 = 100 ✔. v′(0) = i(0)/C = 0: −330.24 + 192 + 138.24 = 0 ✔. Steady state by phasors: Z = 6 + j1.75, V_C = 100·(−j2.25)/(6 + j1.75) = 36∠−106.26° → −10.08cos4t + 34.56 sin4t ✔.

---

## Practice: Prob. 16.64, charged C dumped into an L (initial-condition source) — 🟡 in progress (2026-12-08)

### Rocky's question
"What about 16.64" (Fig. 16.87: switch at position 1 connects the 15 V source across the 10 mF capacitor; at t = 0 it moves to position 2, connecting the capacitor across the 0.25 H inductor instead).

### Explanation given
- t < 0: the capacitor charges to v(0⁻) = 15 V. The inductor isn't connected, so i_L(0⁻) = 0.
- t > 0: the source is gone, and the circuit is just C ∥ L with no resistor. The only "input" is the capacitor's stored charge.
- s-domain: capacitor = 1/(sC) = 100/s in parallel with a current source C·v(0) = 0.15 A (pointing into the + node). Inductor = sL = 0.25s, with no IC source because i_L(0) = 0.
- Nodal: V(0.01s + 4/s) = 0.15, so V = 15s/(s² + 400).
- v(t) = 15cos(20t)u(t) V, with ω₀ = 1/√(LC) = 1/√(0.25 × 0.01) = 20 rad/s.
- Checks: v(0⁺) = 15 ✔ (capacitor voltage can't jump); v′(0⁺) = 0 ✔ (i_C = −i_L = 0); no R, so it's undamped and oscillates forever (poles on the jω axis, ±j20). Even-numbered, so no book answer.
- Rocky: "Can you explain how you converted it to the s-domain?" Derived the capacitor model from i = C dv/dt → I = sCV − Cv(0⁻). Read as KCL, that's a parallel current source Cv(0⁻) = 0.15 A pushing into the + node. Solved for V: V = I/(sC) + v(0⁻)/s, which is the series 15/s source. Inductor: V = sLI − Li(0⁻), and the source term vanishes because i(0⁻) = 0. Recipe: (1) find v_C(0⁻), i_L(0⁻) from the t < 0 circuit, (2) redraw the t > 0 circuit, (3) R → R, L → sL (+ IC source), C → 1/(sC) (+ IC source), sources → transforms, (4) analyze as a DC-style circuit. Drew the s-domain circuit.
- Rocky: "What about a charged inductor?" An inductor "charged" = carrying an initial current i(0⁻), with energy ½Li² stored in its magnetic field. v = L di/dt → V = sLI − Li(0⁻). Series model: sL in series with a voltage source Li(0⁻) (polarity chosen so it keeps i flowing the same way). Parallel model (solve for I): I = V/(sL) + i(0⁻)/s, i.e. sL in parallel with a current source i(0⁻)/s pointing in the direction i was flowing. Units differ from the capacitor's: the capacitor gives a constant Cv(0) (an impulse of charge), while the inductor gives i(0)/s (a step of current that just continues). Physical reason (no flywheel): the field can't change instantly; if the circuit tries to stop the current, the collapsing field induces a voltage that keeps it going. Example: same LC as 16.64 but v_C(0) = 0 and i_L(0) = 2 A downward → V(0.01s + 4/s) = −2/s → V = −200/(s² + 400) → v = −10 sin 20t; check v′(0⁺) = i_C/C = −2/0.01 = −200 ✔.
- Rocky: "So both can use voltage source in series or current source in parallel?" Yes. The two forms are a source transformation (Thevenin ↔ Norton): I_source = V_source/Z. Capacitor: (v(0)/s)/(1/(sC)) = Cv(0). Inductor: Li(0)/(sL) = i(0)/s. Pick series for mesh, parallel for nodal. Don't use both forms at once.
- Rocky: "For v(0⁻)/s, is the s seconds?" No. s is the complex frequency σ + jω, measured in 1/second (like rad/s); it's not the unit "s". The /s comes from L{constant·u(t)} = constant/s: the source is a constant 15 V step for t > 0. Units of V(s) are V·s (volt-seconds), because the transform integrates over time (∫v·e^(−st)dt). The units come back to plain volts when you invert. Notation clash to watch: "s" the variable vs "s" the unit, e.g. 15/s (variable) vs 15 V·s (unit).
- Rocky: "How do you get the current from a voltage source?" (In the source transformation.) Short the terminals of the series V_s + Z: the current that flows is V_s/Z, and that's the Norton current source. Both versions must behave identically at the terminals (same open-circuit voltage V_s, same short-circuit current V_s/Z), and Z stays the same. Direction: the arrow points toward the end where the + terminal was. Worked through the capacitor: (15/s) ÷ (100/s) = 0.15 A. Also noted the other meaning: the current through an ideal voltage source isn't set by the source; you get it from KCL with the rest of the circuit.
- Rocky: "Can I add 2 voltage sources in series in the s-domain?" Yes, by KVL, just like DC: add the transforms, and subtract if the polarities oppose. They only need to be in the same series string (same current). Order in a series string doesn't matter, so you can slide them next to each other past impedances. Works for different waveforms too, e.g. 10/(s + 2) + 15/s. Typical use: the capacitor IC source v(0)/s in series with a real source in the same loop. Duals: current sources in parallel add; voltage sources in parallel and current sources in series aren't allowed (unless equal).
- Rocky: "What if the voltage sources were in parallel or current sources in series?" Ideal ones contradict each other. Parallel V₁ ≠ V₂: KVL around the two-source loop gives V₁ − V₂ = 0, which is impossible (in reality, a huge current until something gives). If V₁ = V₂, they're redundant: replace them with one, and how the current splits between them is undefined. Series I₁ ≠ I₂: KCL at the node between them is impossible. If equal, the voltage across each is undefined. Fix with real sources: each has a series R (V source) or parallel R (I source), so source-transform and then combine (e.g. two Thevenins in parallel → two Nortons → add the currents). Related shortcuts: anything in parallel with an ideal V source doesn't affect the rest of the circuit, and anything in series with an ideal I source doesn't either (the 1 Ω in 16.61). s-domain trap: a charged C put directly across an ideal V source with a different voltage gives an impulse current (a spark).
- Same answer with the series model: 15/s source in series with 100/s and 0.25s; I = 15/s ÷ (100/s + 0.25s), and V = 0.25s·I.

---

## Practice: Prob. 16.61, 3-node ladder (book answer doesn't match the figure) — 🟡 in progress (2026-12-08)

### Rocky's question
"Can you show me how you did 16.61" (first asked as 12.61 by mistake; that one was logged in the Ch 12 notes). Fig. 16.84: 3.5u(t) A source with 1 Ω in series → node V₁ (0.5 F to ground) → 1 H → node V_o (2 Ω and 1 F to ground).

### Explanation given
- The 1 Ω in series with an ideal current source does nothing: the source fixes the current anyway.
- Node V_o: (V_o − V₁)/s + V_o/2 + s·V_o = 0, so V₁ = V_o(s² + 0.5s + 1).
- Node V₁: 0.5s·V₁ + (V₁ − V_o)/s = 3.5/s. Multiply by s, substitute, collect V_o (the 16.30 lesson): V_o = 7/[s(s³ + 0.5s² + 3s + 1)].
- Cubic roots: s = −0.3395 and s = −0.0803 ± j1.7144, i.e. s³ + … = (s + 0.3395)(s² + 0.1605s + 2.9455).
- Partial fractions: 7/s − 6.8585/(s + 0.3395) + (−0.1415s − 2.3512)/(s² + 0.1605s + 2.9455).
- v_o(t) = [7 − 6.859e^(−0.3395t) − e^(−0.0803t)(0.1415cos 1.7144t + 1.3648 sin 1.7144t)]u(t) V = [7 − 6.859e^(−0.3395t) + 1.372e^(−0.0803t)cos(1.7144t + 95.9°)]u(t) V.
- Checks: v_o(0) = 0 ✔; v_o′(0) = 0 ✔ (i_L(0⁺) = 0, so i_C = 0); v_o(∞) = 7 V ✔ (DC: capacitors open, so all 3.5 A goes through 2 Ω). A Runge–Kutta simulation of the circuit ODEs agrees to 4 decimal places from t = 2 to 20 s.
- The book's answer key (2.333 − 2.38e^(−1.2306t) + 2.033e^(−0.6347t)cos(1.4265t + 88.68°)) settles to 7/3 V, which this figure can't produce: at DC the only path for the 3.5 A is the 2 Ω. Its poles come from s³ + 2.5s² + 4s + 3, so it was probably solved for a different version of the circuit. The simulation agrees with my answer, not the book's.

---

## Practice: Prob. 16.46, current divider where (2s + 1) really cancels — 🟡 in progress (2026-12-08)

### Rocky's question
"Can you give me the answer for 16.46" (Fig. 16.69: 5e^(−2t)u(t) A source into a middle node. Left branch: 1 F in series with 2 Ω. Right branch: 2 H in series with 1 Ω, where i_o flows.)

### Explanation given
- Two branches in parallel across the source, so use a current divider: Z_left = 2 + 1/s = (2s + 1)/s, Z_right = 2s + 1.
- I_o = I_s·Z_left/(Z_left + Z_right) = I_s·(2s + 1)/(2s² + 3s + 1) = I_s·(2s + 1)/[(2s + 1)(s + 1)] = I_s/(s + 1).
- Here (2s + 1) does cancel legitimately: it's a factor of the whole numerator and the whole denominator. This contrasts with 16.30.
- I_o = 5/[(s + 1)(s + 2)] = 5/(s + 1) − 5/(s + 2), so i_o(t) = 5(e^(−t) − e^(−2t))u(t) A.
- Checks: i_o(0⁺) = 0 (inductor current starts at 0). i_o(∞) = 0 (source dies out). Initial slope 5 A/s = v_L/L, with v_L = 10 V because at t = 0⁺ the L is open and the C is a short, so all 5 A goes through 2 Ω. Even-numbered, so no book answer.

---

## Practice: Prob. 16.30, two sources (nodal, no superposition needed) — 🟡 in progress (2026-12-07)

### Rocky's question
"Do I need to do superposition for 16.30?" (Fig. 16.53: 7u(t) V → 1 Ω → node V₁ (1 H to ground) → 1 Ω → node V_o (0.5 F to ground, 3.5u(t) A source into it).)

### Explanation given
- No. Superposition is allowed but optional. Nodal analysis takes both sources in one pass: a voltage source enters through its branch current, and a current source is a known term on the right-hand side.
- Both sources are u(t), so everything is zero for t < 0: i_L(0⁻) = 0 and v_C(0⁻) = 0, which means no initial-condition sources.
- Node V₁: (V₁ − 7/s) + V₁/s + (V₁ − V_o) = 0
- Node V_o: (V_o − V₁) + 0.5s·V_o = 3.5/s
- Solving gives V_o = (14s + 3.5)/[s(s² + 1.5s + 1)].
- Partial fractions: 3.5/s + (−3.5s + 8.75)/(s² + 1.5s + 1), with (s + 0.75)² + 0.4375 and ω = 0.6614.
- v_o(t) = [3.5 − 3.5e^(−0.75t)cos(0.6614t) + 17.2e^(−0.75t)sin(0.6614t)]u(t) V
- Checks: v_o(0⁺) = 0 (uncharged C). Initial slope 14 V/s = i_C/C, with i_C = 3.5 A (7 V across 2 Ω, since L is open and C is a short) + 3.5 A from the source = 7 A. Final value 3.5 V (L shorts V₁ to ground, so 3.5 A flows through 1 Ω). Even-numbered problem, so there's no book answer to compare against.

### Rocky's attempt (2026-12-08)
"How did I get 3.5 + 4.9e^(−2t) + 5.6e^(0.5t) u(t)?"
- Real poles at −2 and −0.5 mean his denominator was (s + 2)(s + 0.5) = s² + 2.5s + 1. The correct one is s² + 1.5s + 1 (complex poles, so it oscillates).
- s² + 2.5s + 1 is exactly (2s + 1)(1 + 0.5s), the product of the two node "self" terms before subtracting the coupling. The −s comes from the shared 1 Ω between V₁ and V_o: substituting V₁ = (7 + s·V_o)/(2s + 1) brings in −s·V_o. Likely slip: treating V₁ as not depending on V_o, or dropping that cross term.
- The residues are off too: v_o(0) = 3.5 + 4.9 + 5.6 = 14 ≠ 0, which fails the uncharged-capacitor check. e^(+0.5t) would grow forever, which is impossible in a passive RLC (probably a sign typo for e^(−0.5t)).
- Asked for his node equations to find the exact line.

### Rocky's node equations
V₁ = V_o(1 − s/2) − 3.5/s  and  V_o = V₁(2 + 1/s) − 7/s
- The second (node V₁) is correct.
- The first has a sign error on the capacitor term: it should be V₁ = V_o(1 + s/2) − 3.5/s. From KCL at V_o (currents leaving = currents entering): (V_o − V₁)/1 + 0.5s·V_o = 3.5/s. The capacitor current 0.5s·V_o leaves the node, just like the resistor current, so it has the same sign as V_o.
- Solving his equations exactly gives a denominator of s² − 0.5s − 1, with poles at +1.28 and −0.78. The positive pole grows forever, which matches the e^(+…) in his answer. His final numbers (poles −2, −0.5) don't follow from his own equations either, so there's a second slip later in the algebra. The sign error is the main one.
- Rocky's second attempt: 3.5 + 2.1e^(−2t) + (71/6)e^(−0.5t). Still poles −2 and −0.5, so the denominator is still s² + 2.5s + 1. Cause: when substituting, V_o appears on both sides, V_o = V_o(s + 2.5 + 1/s) − …, and the V_o on the left has to be subtracted over: (s + 2.5 + 1/s − 1) = s + 1.5 + 1/s. Dropping that "−1" gives exactly s² + 2.5s + 1. Also v_o(0) = 17.43 ≠ 0. Even with his denominator the residues should be 3.5, −49/6 and 14/3, so the partial fractions slipped as well.
- Rocky had cancelled (2s + 1). Explained that neither the final numerator 3.5(4s + 1) nor the denominator s² + 1.5s + 1 has that factor. It only exists inside (1 + s/2)(2 + 1/s) = (s + 2)(2s + 1)/(2s) before subtracting the V_o term. Only cancel once each side is a single product.
- Rocky's line: s·V_o = [V_o(1 + s/2) − 3.5/s](2s + 1) − 7. ✔ Correct (the node equation multiplied by s). Next steps: expand to s·V_o = V_o(s² + 2.5s + 1) − 3.5(2s + 1)/s − 7, then move s·V_o right, giving V_o(s² + 1.5s + 1) = (14s + 3.5)/s. The s·V_o on the left is the "−s". The (2s + 1) sits only in the 3.5 term, so it can't cancel.
- Found the root slip: Rocky divided both sides by s(1 + s/2)(2s + 1) while s·V_o was still on the left, i.e. he treated the left side as if it were 0. That's where the (2s + 1) cancellation and the (s + 2)(2s + 1) poles came from. Rule: collect every V_o term on one side first, factor out V_o, then divide by the whole bracket (s² + 2.5s + 1 − s). Also flagged a typo (1 + 2/s instead of 1 + s/2) and the sign (moving terms across flips them to +).
- Tip: write each node as "sum of currents leaving = 0" with every term as (V_node − V_other)/Z. Then every self term is positive, and a sign error shows up immediately.

### Rocky's follow-up
"When would I need superposition then in these types of questions?"

### Explanation given
- In the s-domain it's almost never required. Its "must use" case from Ch 10 (sources at different frequencies, so no single phasor ω works) goes away, because Laplace handles any mix of waveforms (DC, e^(−at), sin, delayed steps) in one s-domain circuit.
- Use it when: (1) the question asks for it; (2) it's genuinely easier, because killing one source collapses the circuit to a plain divider or series/parallel combination; (3) you want a separate contribution from each source, e.g. "how much of v_o comes from the current source"; (4) zero-input + zero-state (Concept 4) is superposition, with the initial-condition sources as one group and the real sources as the other.
- Rules when you do use it: dependent sources stay on; killed voltage source → short, current source → open; it adds voltages and currents, never powers.
- Rule of thumb: count the nodal or mesh equations. If it's 1–2, just do nodal. Superposition doubles the solving work.

---

## Practice: Prob. 16.17, current divider with L ∥ R ∥ C — 🟡 in progress (2026-12-07)

### Rocky's question
"How come for 16.17 I get 7.5e^(−2t)u(t)?" (Fig. 16.40: i_s = 7.5e^(−2t)u(t) A feeding 1 H ∥ 2 Ω ∥ 0.5 F; find the capacitor current i_o.)

### Explanation given
- Current divider with admittances: Y_L = 1/s, Y_R = 1/2, Y_C = s/2, so Y_total = (s² + s + 2)/(2s).
- I_o = I_s·Y_C/Y_total = I_s·s²/(s² + s + 2), with I_s = 7.5/(s + 2).
- Partial fractions: 7.5s²/[(s+2)(s²+s+2)] = A/(s+2) + (Bs + C)/(s²+s+2). Cover-up gives A = 7.5·4/4 = 7.5. Matching coefficients gives B = 0 and C = −7.5.
- Rocky's 7.5e^(−2t) is the A term. The likely slip is stopping after the cover-up, or reading B = 0 as "the whole quadratic term is 0". C = −7.5 isn't zero.
- Second term: s² + s + 2 = (s + ½)² + 7/4, ω_d = √7/2, giving −(15/√7)e^(−t/2)sin(√7 t/2) ≈ −5.67e^(−0.5t)sin(1.323t).
- Answer: i_o = 7.5[e^(−2t) − (2/√7)e^(−0.5t)sin(√7 t/2)]u(t) A, which matches the book's answer (p. 948 in the answer key).
- Physical check: 7.5e^(−2t) alone would mean i_o = i_s forever, so L and R would never carry current. That's impossible: once the capacitor charges, the resistor sees a voltage. Both answers agree at t = 0⁺ (7.5 A, with C acting as a short), so an i(0⁺) check alone won't catch the slip.

### Rocky's follow-up
"I tried doing mesh analysis."

### Explanation given
- Three meshes, left to right: I₁ (source + L), I₂ (L + R), I₃ (R + C). i_o = I₃. Z_L = s, Z_R = 2, Z_C = 1/(0.5s) = 2/s.
- The current source sits alone on mesh 1's outer edge, so I₁ = I_s. No KVL equation for mesh 1.
- Mesh 3: 2(I₃ − I₂) + (2/s)I₃ = 0, so I₂ = I₃(s + 1)/s.
- Mesh 2: s(I₂ − I₁) + 2(I₂ − I₃) = 0. Substituting gives I₃(s² + s + 2)/s = s·I₁, so I₃ = I_s·s²/(s² + s + 2). Same as the current divider.
- Getting exactly 7.5e^(−2t) means the transfer came out as 1 (I₃ = I₁). Likely slips: writing a KVL equation for mesh 1 (a current source has no fixed voltage), sharing the wrong branch between meshes, or Z_C = 0.5/s instead of 2/s. Asked Rocky for his equations.

---

## Concept 7: State variables — 🟡 in progress (paused)

**Paused (2026-12-06):** Rocky: "ok lets bank this concept for now and come back to it later." Taught through the worked example, the i_C/v_L rules, and how to stack into A, B, C, D. Check question (R = 2, L = 1, C = 1/5) not attempted yet. Not merged into the wiki. Resume here: recap stacking briefly, then the check question.

### Rocky's question
"Start Concept 7." (He asked for state variables earlier, together with network synthesis.)

### Intro given (About / Goal / Connects to)
- About: instead of one big nth-order equation (or one H), describe the circuit by its energy-storing quantities, the state variables: every capacitor voltage v_C and every inductor current i_L. Each gets its own first-order equation; stacked, they're ẋ = Ax + Bu, with output y = Cx + Du.
- Goal: pick the states, write ẋ = Ax + Bu and y = Cx + Du for an RLC circuit, then use Laplace to get H(s) = C(sI − A)⁻¹B + D and the poles from det(sI − A) = 0.
- Connects to: Concept 1 (the states are exactly the ICs v_C(0⁻), i_L(0⁻)), Concept 3 (H and its poles), Concept 5 (stability: eigenvalues of A = poles), Calc 3 / linear algebra (matrices, determinants, eigenvalues).

### Explanation given
- Why v_C and i_L: they hold the energy (½Cv², ½Li²), can't jump, and knowing them at one instant plus the input from then on fixes everything after. That's what "state" means.
- Each element gives one first-order equation: C dv_C/dt = i_C (capacitor current), L di_L/dt = v_L (inductor voltage). Express i_C and v_L using KCL/KVL in terms of states and inputs only.
- Worked: series RLC, v_s → R → L → C, output v_C. R = 3 Ω, L = 1 H, C = ½ F. States x₁ = i (inductor current), x₂ = v_C.
  - KVL: L di/dt = v_s − Ri − v_C → di/dt = −3i − v_C + v_s.
  - Capacitor: C dv_C/dt = i → dv_C/dt = 2i.
  - A = [[−3, −1], [2, 0]], B = [1, 0]ᵀ, C = [0 1], D = 0.
  - Laplace: sX − x(0) = AX + BU → X = (sI − A)⁻¹[x(0) + BU]. (Zero ICs → H = C(sI − A)⁻¹B + D.)
  - det(sI − A) = det[[s+3, 1], [−2, s]] = s² + 3s + 2 → poles −1, −2 (eigenvalues of A).
  - (sI − A)⁻¹ = (1/Δ)[[s, −1], [2, s+3]]; ×B → [s, 2]ᵀ/Δ; C picks row 2 → H = 2/(s² + 3s + 2).
  - Check by divider: (2/s)/(3 + s + 2/s) = 2/(s² + 3s + 2) ✔.
- Visual: sliders for R, L, C; live A matrix, det(sI − A), eigenvalues; state-plane trajectory (i vs v_C) from v_C(0) = 1 V, and the two states vs time.

### Check question
Series RLC: v_s → R → L → C, output v_C. R = 2 Ω, L = 1 H, C = 1/5 F. States x₁ = i, x₂ = v_C.
(a) A and B. (b) det(sI − A) and the poles. (c) H(s) = V_C/V_s.
(Answer key: A = [[−2, −1], [5, 0]], B = [1, 0]ᵀ; s² + 2s + 5 → −1 ± j2; H = 5/(s² + 2s + 5).)

**Rocky's question:** "isnt the rule v_C = C di/dt"
- No, that mixes the two. Capacitor: i_C = C dv_C/dt. Inductor: v_L = L di_L/dt. Each element's derivative is on its own state, the thing that can't jump (v for C, i for L).
- Where they come from: C stores charge q = Cv, and current is the rate charge arrives, i = dq/dt = C dv/dt. L stores flux λ = Li, and the voltage is the rate flux changes (Faraday), v = dλ/dt = L di/dt.
- Units check: C di/dt is F·A/s = (C/V)(A/s), not volts, so v_C = C di/dt can't be right.
- Same thing he already knows from s: Z_C = 1/(sC) → I = sC·V ↔ i = C dv/dt; Z_L = sL → V = sL·I ↔ v = L di/dt (s ↔ d/dt).
- Why it matters here: because each rule has the state differentiated, every element hands you exactly one "d(state)/dt = ..." line. That's why the state equations come out first-order.

**Rocky's question:** "how did you do step 3" (stacking the two equations into ẋ = Ax + Bu)
- Rewrite each equation so every state and the input appears in the same order, writing in the zero and one coefficients: di/dt = (−3)i + (−1)v_C + (1)v_s; dv_C/dt = (2)i + (0)v_C + (0)v_s.
- Read the coefficients off as a grid: the coefficients on the states go into A (row = which equation, column = which state); the coefficients on the input go into B.
- Check by multiplying back: row 1 of A · [i, v_C]ᵀ = −3i − v_C, plus B's 1·v_s → the original equation.
- Output the same way: y = v_C = (0)i + (1)v_C + (0)v_s → C = [0 1], D = 0.
- Also covered the other "step 3" (in the Laplace part): (sI − A)⁻¹B = [s, 2]ᵀ/Δ is [I/V_s, V_C/V_s]ᵀ; C = [0 1] keeps only the second entry → H = 2/Δ.

---

## Concept 6: Network synthesis — ✅ merged into wiki
Merged into `ch16-laplace-applications.md` Notes: "Network synthesis" (intro callout, analysis vs synthesis table + "same equation read in opposite directions", layout-from-numerator table, symbolic H for series L / shunt C ∥ R, the five-step recipe with the free choice of R and the H(0) = 1 check, new diagram `ele-302-laplace-app-synthesis.svg`, tip on passive limits (LHP poles, gain ≤ 1, otherwise op-amp active filters) and scaled textbook values), both examples (2/(s² + 2s + 2) with R = 1; 6/(s² + 3s + 6) with R = 2), Key formulas, Common mistakes. Rocky said he understands (2026-12-06).

### Rocky's question
"lets do network synthesis and state variables" (sent while Concept 5 was being merged).

### Intro given (About / Goal / Connects to)
- About: analysis is circuit → H(s). Synthesis is the reverse: given a target H(s) (say, a filter spec), find a circuit and component values that produce it.
- Goal: write H for a standard topology with symbols, match its coefficients to the target, choose one free value, solve for the rest, then check.
- Connects to: Concept 3 (H from a divider), Concept 5 (the target's poles must be in the LHP, or no passive circuit can make it), Ch 14 filters.

### Explanation given
- Topology: series L from input, then shunt C ∥ load R to ground; output across R. H = Z_p/(sL + Z_p), Z_p = R ∥ 1/(sC) = R/(sRC + 1) → H = 1/(LC s² + (L/R)s + 1) = (1/LC)/(s² + s/(RC) + 1/(LC)).
- Recipe: (1) pick a topology whose H has the target's form. (2) Write H with symbols, leading s² coefficient 1. (3) Match coefficients term by term. (4) More unknowns than equations → choose one (usually the load R). (5) Solve, then check by plugging back / DC gain.
- Worked: target H = 2/(s² + 2s + 2) (poles −1 ± j1, Butterworth-shaped low-pass). Match: 1/(RC) = 2, 1/(LC) = 2. Choose R = 1 Ω → C = 1/2 F → L = 1 H. Check: H(0) = 1 (L short, C open at DC → v_o = v_i) ✔; numerator 1/LC = 2 matches ✔.
- Visual: sliders for L and C (R = 1) trying to land the poles on the target poles; |H(jω)| overlay.

### Check question
Realize H(s) = 6/(s² + 3s + 6) with the same topology (series L, shunt C ∥ load R, output across R), using a load R = 2 Ω.
(a) Which coefficient equations do you get? (b) C = ? (c) L = ? (d) Check: poles in the LHP? H(0)?
(Answer key: 1/(RC) = 3, 1/(LC) = 6; C = 1/(3·2) = 1/6 F; L = 1/(6C) = 1 H; poles −1.5 ± j1.94 (LHP); H(0) = 1.)

**Rocky's question:** "so this concept is just finding L and C using H(s)?"
- Mostly yes: at this course's level, synthesis = pick a layout, write its H with symbols, match coefficients, solve for the component values.
- Two pieces beyond "solve for L and C": (1) choosing the layout. The target's numerator tells you: constant on top → low-pass (series L, shunt C); s² on top → high-pass (swap: series C, shunt L); s on top → band-pass. (2) One free choice (more unknowns than equations), usually the load R.
- Analysis and synthesis are the same equation read in opposite directions.
- Rocky: "Yes, makes sense."

**Rocky's answer:** C = 1/6, L = 1. ✔ (Units: F, H.)
- Filled in (a) and (d), which he didn't write out: 1/(RC) = 3 → C = 1/(3·2) = 1/6 F; 1/(LC) = 6 → L = 1/(6·1/6) = 1 H. Poles: s² + 3s + 6 → −1.5 ± j1.94 (b = 3 > 0, LHP ✔). H(0) = 6/6 = 1 (L short, C open at DC, v_o = v_i).
- Full check question done. Asked if he understands Concept 6.

---

## Concept 5: Stability — ✅ merged into wiki
Merged into `ch16-laplace-applications.md` Notes: "Stability" (intro callout, rules table, zeros-don't-matter, passive vs dependent-source energy argument, quadratic b > 0 test, new diagram `ele-302-laplace-app-stability.svg` (pole path vs k), "what's oscillating at the edge" note with phases + energy trade + oscillators + saturation), both examples (R = 4 gain range, R = 2 check question table), Key formulas, Common mistakes. Rocky said he understands (2026-12-06).

### Rocky's question
"Start Concept 5."

### Intro given (About / Goal / Connects to)
- About: a circuit is stable if every bounded input gives a bounded output (BIBO). In s that's one rule: every pole of H(s) in the left half-plane. Passive RLC (with R) always is; dependent sources (op-amp/transistor models) can push poles right.
- Goal: test stability from H's poles, and find the gain range k that keeps a circuit with a dependent source stable.
- Connects to: σ (Concept 3: σ < 0 decays, > 0 grows), Ch 15 pole-location table (RHP = grows), Ch 8 damping α = R/2L.

### Explanation given
- Rule: all poles of H strictly in LHP → stable. Simple poles on the jω axis → marginally stable (rings forever; a source at that ω makes it grow like t·sin). Any RHP pole or repeated jω pole → unstable.
- Zeros don't matter for stability.
- Why passive RLC is stable: R only removes energy → α = R/2L > 0 → poles in LHP.
- Worked example: series loop, V_s, R = 4 Ω, L = 1 H, C = 1/4 F, plus a CCVS k·I that aids the current (acts like a negative resistance −k). KVL: V_s + kI = (4 + s + 4/s)I → H = I/V_s = s/[s² + (4 − k)s + 4].
  - Effective damping: α = (4 − k)/2. Stable iff 4 − k > 0 → k < 4.
  - k = 0: double pole −2 (critically damped). 0 < k < 4: complex pair in LHP, decaying ring. k = 4: ±j2 → oscillates forever at 2 rad/s (oscillator). k > 4: RHP → grows.
  - The dependent source pumps energy in; when it out-pumps R, the circuit goes unstable. That's how op-amp oscillators are designed (put poles exactly on jω).
- Visual: slider for k; poles move on the s-plane; natural (impulse) response plot decays / rings / grows.

### Check question
Series loop: V_s, R = 2 Ω, L = 1 H, C = 1 F, CCVS k·I aiding the current.
(a) H(s) = I/V_s. (b) Range of k for stability. (c) k at the edge, and the oscillation frequency there. (d) Pole locations and response shape at k = 3.
(Answer key: H = s/[s² + (2 − k)s + 1]; stable k < 2; k = 2 → poles ±j1, rings at 1 rad/s; k = 3 → s² − s + 1 → poles 0.5 ± j0.866 → oscillation at 0.866 rad/s with a growing e^(0.5t) envelope: unstable.)

**Rocky's answer (a)/(b):** H(s) = s/(s² + (2 − k)s + 1), stable for k < 2. ✔ Both.
- Feedback: KVL V_s + kI = (2 + s + 1/s)I, ×s. Middle coefficient 2 − k = 2α must be > 0. For a quadratic s² + bs + c with c > 0, both roots are in the LHP exactly when b > 0 (sum of roots = −b, product = c). (c), (d) pending.

**Rocky's answer (c):** k = 2, oscillates at 1 rad/s. ✔
- Feedback: s² + 1 = 0 → s = ±j1. ω = 1/√(LC) = ω₀: with net resistance zero, it's a lossless LC ringing at its natural frequency. The dependent source exactly replaces what R removes each cycle. (d) pending.

**Rocky's answer (d):** poles at 0.5 ± j0.866, grows while oscillating. ✔
- Feedback: s² − s + 1 → s = [1 ± √(1 − 4)]/2 = 0.5 ± j0.866. σ = +0.5 → envelope e^(0.5t) (doubles about every 1.4 s), ω = 0.866 rad/s ringing. Unstable. In a real circuit the growth stops when the op amp/transistor saturates (hits its supply rails), so the "infinite" growth becomes clipping.
- Full check question done. Asked if he understands Concept 5.

**Rocky's side question:** "what's oscillating? the voltage?"
- Everything in the loop. H = I/V_s, so the poles describe the loop current i(t) directly; every voltage is built from i (v_R = Ri, v_L = L di/dt, v_C = (1/C)∫i, dependent source = k·i), so they all oscillate at the same frequency. Same denominator = same poles for every quantity (Concept 3).
- They differ in phase: v_L leads i by 90°, v_C lags i by 90°, v_R and k·i are in phase with i.
- Physically: energy moving back and forth between C's electric field (½Cv_C²) and L's magnetic field (½Li²). At k = 2: total stays constant because the dependent source puts back exactly what R burns. Links to the LC oscillation concept page.
- Visual: animated k = 2 loop: traces of i, v_C, v_L with a moving cursor, and energy bars for C and L trading off.
- Rocky: "Yes, makes sense."

---

## Concept 4: Complete response = zero-input + zero-state — ✅ merged into wiki
Merged into `ch16-laplace-applications.md` Notes: "Complete response = zero-input + zero-state" (intro callout, Y = HX + IC term, new diagram `ele-302-laplace-app-zi-zs.svg`, pieces table, cause-vs-pole split table + "zero-state has natural terms too", tip "zero-input is not H·v(0⁻)/s" with Rocky's flipped-polarity insight, "battery is bookkeeping" note), both examples (charged RC 5 V / 2 V, faster RC check question), Key formulas, Common mistakes. Rocky said he understands (2026-12-06).

### Rocky's question
"Start Concept 4."

### Intro given (About / Goal / Connects to)
- About: H(s) needs zero ICs, but real circuits often start charged. The complete response splits into two independent parts by superposition: zero-input (ICs only, sources off) + zero-state (sources only, ICs zero → H·X). This is a different slicing from Ch 15's forced + natural (sorted by pole origin); both add to the same total.
- Goal: write Y(s) = H(s)X(s) + (IC term), get each piece, and say which pieces are forced vs natural.
- Connects to: Ch 15 "forced vs natural, sorted by where each pole came from" (already covered, so not re-taught), Concept 1 IC sources, Concept 3 H(s), Ch 15 Concept 8 check question (same RC circuit).

### Explanation given
- Why it works: an IC is just a source in the s-circuit (Concept 1). Superposition: turn one set of sources on at a time.
- Worked example (Ch 15 Concept 8's circuit, output v_C now): series RC, R = 1 Ω, C = 1 F, v_C(0⁻) = 2 V, 5u(t) source.
  - Zero-input (source → short, battery 2/s left): V_ZI = 2/(s + 1) → 2e^(−t). The charge draining out.
  - Zero-state (2/s battery off, H = 1/(s + 1)): V_ZS = H·X = 5/[s(s + 1)] = 5/s − 5/(s + 1) → 5 − 5e^(−t).
  - Total: v_C = 5 − 3e^(−t). Check: 2 V at 0⁺ ✔, 5 V at ∞ ✔.
  - Forced/natural slicing of the same total: forced = 5 (source's pole at 0), natural = −3e^(−t) (circuit's pole at −1) = −5e^(−t) (from ZS) + 2e^(−t) (from ZI).
  - Key point: the zero-state part contains a natural term too. Every piece shares the circuit's pole (−1), so e^(−t) shows up in both.
- Visual: sliders for v_C(0⁻) and the source voltage; toggle the split (ZI + ZS vs natural + forced); total stays the same.

### Check question
Series RC: R = 1 Ω, C = 1/2 F, v_C(0⁻) = 2 V, source 6u(t). Output v_C.
(a) H(s) = V_C/V_s. (b) Zero-state v_ZS(t). (c) Zero-input v_ZI(t). (d) Total, then split it into forced + natural. (e) Check both ends.
**Rocky's question (a):** "how do you compute a"
- Steps: (1) ICs → 0 (H never includes the battery). (2) s-circuit: R and Z_C = 1/(sC) in series across V_s. (3) Output across C → voltage divider H = Z_C/(R + Z_C). (4) Clear the fraction-in-a-fraction by multiplying top and bottom by s.
- Shown on the worked example (C = 1 F): Z_C = 1/s → H = (1/s)/(1 + 1/s) = 1/(s + 1). Left the C = 1/2 F version (Z_C = 2/s) to Rocky.
- Shortcut seen: RC low-pass H = 1/(sRC + 1), pole at −1/RC.

**Rocky's answer (a):** H(s) = 2/(s + 2). ✔ Z_C = 2/s; (2/s)/(1 + 2/s) → ×s → 2/(s + 2). Pole −2 = −1/RC, τ = 0.5 s; H(0) = 1 (DC passes), H(∞) = 0 → low-pass. (b)–(e) pending.

**Rocky's answer (b)/(c):** v_ZS = 6 − 6e^(−2t), v_ZI = 2e^(−2t). ✔ Both.
- Feedback: ZS = 12/[s(s + 2)] = 6/s − 6/(s + 2) (cover-up: s = 0 → 12/2 = 6; s = −2 → 12/(−2) = −6). Ends: starts at 0 (empty C), ends at 6 = H(0)·6. ZI: V_ZI = 2/(s + 2), starts at the stored 2 V, drains to 0. Both share e^(−2t), the circuit's pole. (d), (e) pending.

**Rocky's question:** "when calculating zero input, its the same as zero state just with the charge voltage?"
- Half right. Same: same circuit, same impedances, same denominator → same poles (e^(−2t) in both). Different: where the "source" sits. ZS: V_s at the input, no battery. ZI: V_s shorted, the 2/s battery sits inside the capacitor branch.
- So you can't just do H·(2/s): that gives 4/[s(s + 2)] = 2 − 2e^(−2t), which charges up to 2 V instead of draining from it. Wrong.
- Actual ZI: battery drives the loop R + Z_C. I = (2/s)/(R + Z_C); V_C = battery − I·Z_C = (2/s)·R/(R + Z_C) = (2/s)·s/(s + 2) = 2/(s + 2). Its "gain" is R/(R + Z_C) = 1 − H, not H: the source position changes the numerator, not the poles.
- First-order shortcut: v_ZI = v_C(0⁻)·e^(−t/τ), drains from the stored value to 0.
- Visual: side-by-side s-circuits for ZS and ZI.

**Rocky's follow-up:** "from what i can tell isnt it just the same with the polarities swapped"
- Yes for the **current**: one series loop, so where the source sits doesn't matter to I. The battery pushes the loop the opposite way to the input source → I_ZI = −(current a 2 V step at the input would drive). Discharging vs charging.
- For the **voltage across C**, one extra piece: the terminal voltage includes the battery itself. So v_ZI = 2 − (zero-state response to a 2 V step) = 2 − (2 − 2e^(−2t)) = 2e^(−2t). In s: V_ZI = 2/s − H·(2/s) = (2/s)(1 − H). ✔ Matches.
- Rocky's observation turned into a usable trick: zero-input voltage = stored value minus the "flipped" charging curve. Visual: plot of the constant 2, the flipped charging curve, and their sum 2e^(−2t).

**Rocky (pacing feedback):** "again, stop pushing me to do the check questions before i fully understand everything." → Answer clarifying questions fully and stop; no redirecting to (d)/(e) until he's ready.

**Rocky's question:** "so the difference is that the battery supplies constant dc voltage while the V_C doesnt"
- Yes ✔. The capacitor model = constant battery v_C(0⁻)/s (2 V for all t ≥ 0) + an "empty" capacitor whose voltage changes as current flows. The battery never changes; the real terminal v_C = battery + empty-cap voltage does.
- During discharge the empty part charges with the **opposite** sign: 0 → −2 V. That's exactly the orange "flipped charging curve" in the last plot. Terminal v_C = 2 + (−2 + 2e^(−2t)) = 2e^(−2t).
- The battery isn't a physical battery: it's bookkeeping for "the charge that was already there at t = 0". It's how the transform carries the IC.
- Rocky: "Yes, makes sense." (d), (e) still open, at his pace.

**Rocky's answer (d):** total = 6 − 4e^(−2t), forced 6, natural −4e^(−2t). ✔
- Feedback: natural −4e^(−2t) = −6e^(−2t) (from zero-state) + 2e^(−2t) (from zero-input), same bookkeeping as the worked example. Forced 6 = H(0)·6, the source's pole at 0. (e) pending.

**Rocky's answer (e):** v_C(0⁺) = 2 V, v_C(∞) = 6 V. ✔
- Formula: 6 − 4 = 2; 6 − 0 = 6. Circuit: C's voltage can't jump, so it holds 2 V; at DC C is open, no current, no drop on R, so C sits at the full 6 V.
- Full check question done. Asked if he understands Concept 4.

(Answer key: H = 2/(s + 2); ZS = 12/[s(s + 2)] = 6/s − 6/(s + 2) → 6 − 6e^(−2t); ZI = 2/(s + 2) → 2e^(−2t); total 6 − 4e^(−2t); forced 6, natural −4e^(−2t); v(0⁺) = 2 ✔, v(∞) = 6 ✔.)

---

## Concept 3: Transfer function H(s) — ✅ merged into wiki
Merged into `ch16-laplace-applications.md` Notes: "The transfer function H(s)" (intro callout, definition + why zero ICs, four types, poles = circuit / zeros = output tap, new diagram `ele-302-laplace-app-pole-zero.svg`, three-uses table, "starts at H(∞), ends at H(0)" tip, phasor vs s vs time domain callout, what σ means, "inverting doesn't pick a frequency" callout with forced vs natural sources of frequency), both examples (one RLC three outputs table, RL high-pass check question), Key formulas, Common mistakes. Rocky said he understands (2026-12-06).

### Rocky's question
"Start Concept 3."

### Intro given (About / Goal / Connects to)
- About: H(s) = output/input with all ICs zero. One function that holds everything the circuit does to any input: Bode plot (s = jω), impulse response (inverse transform), any response (Y = H·X).
- Goal: find H(s) for a chosen output, read its poles and zeros, and use it three ways.
- Connects to: Ch 14 H(jω) and Bode (same function at s = jω), Ch 15 Concept 7 (h(t) = L⁻¹{H}), Ch 15 Concept 4 (poles = natural response).

### Explanation given
- Definition: H(s) = Y(s)/X(s), zero ICs (ICs would add terms not proportional to the input, so the ratio wouldn't be a property of the circuit alone). Four types by units: V/V gain, I/I gain, V/I transfer impedance, I/V transfer admittance.
- Worked example: series RLC from Ch 15 (R = 3 Ω, L = 1 H, C = 1/2 F), input v_i. Divider for each output:
  - across C: H_C = 2/(s² + 3s + 2), no finite zeros → low-pass
  - across R: H_R = 3s/(s² + 3s + 2), zero at 0 → band-pass
  - across L: H_L = s²/(s² + 3s + 2), double zero at 0 → high-pass
  - Same denominator (s + 1)(s + 2) every time: **poles belong to the circuit, zeros depend on where you take the output.**
- Uses: (1) s = jω → frequency response (Ch 14). (2) h(t) = L⁻¹{H}. (3) Y = H·X: step response = L⁻¹{H/s}. Step responses: v_C = 1 − 2e^(−t) + e^(−2t); v_R = 3e^(−t) − 3e^(−2t); v_L = −e^(−t) + 2e^(−2t). They add to 1 (KVL ✔).
- End checks from H: H(0) = DC gain (s → 0), H(∞) = gain at the instant/high frequency.
- Visual: output selector (R/L/C) with pole-zero map, |H(jω)| plot, step response.

### Check question
Series RL: v_i → R = 4 Ω → L = 2 H to ground; output v_o across L.
(a) H(s). (b) Poles and zeros. (c) H(0) and H(∞): low- or high-pass? Check against the circuit. (d) Step response v_o(t) for v_i = u(t).
(Answer key: H = 2s/(2s + 4) = s/(s + 2); zero at 0, pole at −2; H(0) = 0 (L short at DC), H(∞) = 1 (L open) → high-pass; V_o = H/s = 1/(s + 2) → v_o = e^(−2t)u(t): jumps to 1 V, decays with τ = 0.5 s.)

**Rocky's side question:** "when we say ZL = jwC and ZC = 1/jwL is that in the s or t domain"
- First, a swap: Z_L = jωL and Z_C = 1/(jωC) (L goes with L, C with C). L's impedance grows with ω (blocks high freq), C's shrinks.
- Neither t nor general s: it's the **phasor (frequency) domain** from Ch 14 / ELE 202, which is the s-domain restricted to s = jω (the vertical axis of the s-plane).
- Time domain has no impedance at all: v = L di/dt, i = C dv/dt (calculus, not a ratio).
- s-domain: Z_L = sL, Z_C = 1/(sC); s = σ + jω covers growing/decaying signals too, so it handles switching transients.
- When to use which: phasors for a sine that's been running forever (sinusoidal steady state, one frequency); s for switching, transients, steps, any input. H(jω) (Bode) = H(s) at s = jω.
- Visual: s-plane with the jω axis highlighted as "phasor land" and the three domains side by side.

**Rocky's question:** "what is sigma"
- σ = the real part of s (s = σ + jω). Unit: 1/s (nepers per second).
- Meaning: e^(st) = e^(σt) · e^(jωt). e^(jωt) only spins (oscillation, size always 1); e^(σt) is the **envelope**: σ < 0 decays, σ = 0 constant size (pure sine), σ > 0 grows. So σ = how fast the signal grows/dies, ω = how fast it wiggles.
- τ = 1/|σ|. Examples: pole at s = −2 → σ = −2 → e^(−2t), τ = 0.5 s (this concept's check question). Ch 8 underdamped poles −α ± jω_d → σ = −α (the damping coefficient), ω = ω_d (the ringing).
- Visual: sliders for σ and ω, the point on the s-plane, and the waveform e^(σt)cos(ωt) with its envelope.

**Rocky's answer (a):** H(s) = s/(s + 2). ✔ Divider 2s/(4 + 2s), divide top and bottom by 2. (b)–(d) pending.

**Rocky's answer (b)/(c):** zero at 0, pole at −2, both left half; high-pass. Mostly ✔.
- Correction: the zero at s = 0 is **on** the jω axis (σ = 0, the boundary), not in the left half. The pole at −2 is in the left half (σ = −2 → decays, τ = 0.5 s) ✔.
- Why it matters later (Concept 5): stability only cares about poles. Zeros can sit anywhere, so a zero on the axis is fine.
- The zero at 0 is what makes it high-pass: H(0) = 0/2 = 0, so DC is blocked. Circuit: L is a short at DC, so 0 V across it. H(∞) → s/s = 1, so everything passes at high frequency. Circuit: L is open, so all of v_i lands across it. High-pass ✔ (he gave the label; I filled in the end values and the circuit check).
- (d) pending.

**Rocky's answer (d):** V_o = 1/(s + 2), so v_o(t) = e^(−2t). ✔ (Strictly ·u(t).)
- Feedback: H·(1/s) = s/[(s + 2)s], and the zero at 0 cancels the step's pole at 0 → no DC piece, so the output dies.
- End check (he skipped step 3; filled in): v_o(0⁺) = 1 V = H(∞) (L open, all of the 1 V across it); v_o(∞) = 0 = H(0) (L short). General rule for a unit step: **starts at H(∞), ends at H(0)**, the IVT/FVT applied to H/s.
- Full check question done. Asked Rocky if he understands Concept 3.

**Rocky's question:** "so when i convert it from the s to t domain, what frequency is it"
- No single frequency is chosen. s is a variable, not a number you plug in; V_o(s) describes the signal across all s at once, and the inverse transform assembles them into one time signal. (Unlike phasors, where you pick ω = the source's frequency.)
- A step has all frequencies in it (the sudden jump), so you need the whole s, not one ω.
- The frequency that *shows up* in the time answer is read from the pole: s = σ + jω → e^(σt)·(oscillation at ω). Pole at −2 = −2 + j0 → σ = −2, ω = 0 → e^(−2t), pure decay, no oscillation.
- Contrast: poles at −2 ± j3 → e^(−2t)cos(3t + φ): rings at 3 rad/s while decaying (Ch 8 underdamped, ω_d).
- So: the pole's imaginary part = the ringing frequency; the real part = the decay rate. Ties to the σ/ω explorer.

**Rocky's follow-up:** "so when i calculate that Vo is e^-2t, its the answer for when frequency is 0?"
- No (misconception: "ω = 0" of the pole read as "evaluated at frequency 0"). e^(−2t) is the complete time answer, valid at every t, built from all frequencies. "ω = 0" only describes its shape (no wiggle).
- Two different questions: (1) frequency response: "what does the circuit do to a steady sine of frequency ω?" → plug s = jω into H. At ω = 0: H(0) = 0 (DC blocked); that's a gain, not a waveform. (2) time response: "what does v_o do after the step?" → invert H·X, no ω chosen → e^(−2t).
- How they connect: the step contains all frequencies. The high-pass passes the high ones (the sudden jump → v_o jumps to 1) and blocks the low ones (the steady DC part → v_o decays to 0). The time answer is the sum.
- Visual: two panels, |H(jω)| vs ω (point at ω = 0 is 0) next to v_o(t) = e^(−2t), with arrows: high ω ↔ the jump at t = 0⁺, ω = 0 ↔ the t → ∞ value.

**Rocky:** "ohhh so because the source was dc with a step function the frequency is 0"
- Half right. ✔ The source's *steady part* after the switch is DC (ω = 0): that's its pole at s = 0 (the 1/s), and H(0) = 0 sets where the output ends up.
- But the step isn't only ω = 0: the sudden jump at t = 0 carries high frequencies, which is why v_o jumps to 1.
- And the no-wiggle shape of e^(−2t) comes from the **circuit's** pole (−2, on the real axis), not from the source. Even with a DC source, an RLC with complex poles would ring.
- Two places frequencies come from: input poles (source: DC → s = 0; a 3 rad/s sine → ±j3) give the forced response; circuit poles (H's denominator) give the natural response. Here the source's pole at 0 got cancelled by H's zero, so only the natural e^(−2t) is left. Preview of Concept 4.

---

## Concept 2: Every Ch 3–4 tool works in s — ✅ merged into wiki
Merged into `ch16-laplace-applications.md` Notes: "Every circuit tool works in s" (intro callout, time-law vs s-law table, fine print, Thevenin source/load table, redraw-after-killing tip, "s big, t small" callout, short-in-parallel note), both examples (capacitor Thevenin with new diagram `ele-302-laplace-app-thevenin-ex.svg`, inductor Thevenin check question), Key formulas (parallel, divider, Thevenin load current, s/t limits), Common mistakes. Rocky said he understands (2026-12-06). He didn't say how he got 2.5 A for i(0⁺); the "forgetting R1 at 0⁺" mistake was added as the likely cause.

### Rocky's question
"Yes, start it" (after Concept 1 was merged).

### Intro given (About / Goal / Connects to)
- About: once every element is an impedance Z(s) and every source a transform, the s-circuit is a "resistor circuit" whose resistances happen to depend on s. So nodal, mesh, voltage/current division, superposition, source transformation and Thevenin/Norton all work unchanged.
- Goal: find a Thevenin equivalent in s (V_th(s), Z_th(s)) and use it to get a load current; cross-check with nodal.
- Connects to: Thevenin from first-year circuits, phasor Thevenin in Ch 14 (that was s = jω), Concept 1's workflow.

### Explanation given
- Rule: anything you proved for resistors using only linearity + KVL/KCL carries over. Z(s) just replaces R.
- Worked example (all ICs zero): v_s = 2u(t) V → 2/s; R1 = 1 Ω from source to node a; C = 1 F from a to ground (1/s); load R2 = 1 Ω from a to ground. Find i in R2.
  - V_th = voltage divider = (2/s)·(1/s)/(1 + 1/s) = 2/[s(s + 1)].
  - Z_th = R1 ∥ 1/(sC) = (1/s)/(1 + 1/s) = 1/(s + 1). Z_th depends on s: → 1 Ω at s = 0 (DC, C open), → 0 as s → ∞ (C short at the instant of switching).
  - I = V_th/(Z_th + R2) = [2/(s(s+1))]·[(s+1)/(s+2)] = 2/[s(s + 2)] = 1/s − 1/(s + 2) → i = (1 − e^(−2t))u(t) A.
  - Cross-check with nodal at a: (V_a − 2/s)/1 + sV_a + V_a/1 = 0 → V_a = 2/[s(s + 2)], I = V_a/1. Same.
  - Checks: i(0⁺) = 0 (C uncharged shorts node a); i(∞) = 2/(1 + 1) = 1 A (C open).
- Visual: stepper (original → kill source for Z_th → open load for V_th → reduced circuit) + i(t) plot.

### Check question
v_s = 6u(t) V, R1 = 2 Ω from source to node a, L = 2 H from a to ground, load R2 = 2 Ω from a to ground, i_L(0⁻) = 0.
(a) V_th(s) seen by R2. (b) Z_th(s). (c) I(s) and i(t) in R2. (d) Check i(0⁺) and i(∞) with the circuit.
(Answer key: V_th = (6/s)·2s/(2 + 2s) = 6/(s + 1); Z_th = 2∥2s = 2s/(s + 1); I = 6/(4s + 2) = 1.5/(s + 0.5) → i = 1.5e^(−t/2); i(0⁺) = 6/4 = 1.5 (L open), i(∞) = 0 (L shorts R2).)

**Rocky's question:** "Zth is just R1 and C right?"
- Yes for the example, with one key detail: they're in **parallel**, not series. Killing the source turns it into a wire, which ties R1's far end to ground. Then R1 and C both run from node a to ground → parallel. Z_th = R1 ∥ 1/(sC) = (1·1/s)/(1 + 1/s) = 1/(s + 1). (Series would give 1 + 1/s, wrong.)
- The load is excluded (it's what we're finding the equivalent for).
- For the check question there's no C: the element from a to ground is L, so Z_th = R1 ∥ sL. Left Rocky to compute it.
- Visual: before/after killing the source, showing both elements hanging between a and ground.

**Rocky's question:** "how was Vth calculated"
- V_th = voltage at a with the load removed (open circuit), source left ON.
- With the load gone, there's one loop: source → R1 → C → back. Same current I through R1 and C → series → voltage divider.
- Derived the divider rather than quoting it: I = V_s/(R1 + Z_C) = (2/s)/(1 + 1/s); V_th = I·Z_C (voltage across C = voltage at a) → V_th = V_s · Z_C/(R1 + Z_C).
- Algebra: (1/s)/(1 + 1/s), × s/s → 1/(s + 1). So V_th = (2/s)·1/(s + 1) = 2/[s(s + 1)].
- Sanity check: FVT s·V_th → 2 V: long after, C is open, no current, no drop across R1, so a sits at the full 2 V. In time: v_th = 2(1 − e^(−t)), the C charging through R1 with τ = 1 s.
- Contrast with Z_th: for Z_th R1 and C were parallel (source killed); for V_th they're series (source on, load off). Same two elements, different connection because the source is different.

**Rocky's question:** "so when in the s domain, Zs can be treated like resistor values in the way that you can use v=ir?"
- Yes: V(s) = Z(s)·I(s) for every element, so series adds, parallel is product/sum, dividers, nodal, mesh, Thevenin all work.
- Why: in time, L and C laws have d/dt or ∫ (v = L di/dt). The transform turns d/dt into ×s, so v = L di/dt → V = sL·I: a plain multiplication, same shape as V = RI.
- Two fine-print rules: (1) it holds for the transforms V(s), I(s), not the time signals: v(t) ≠ sL·i(t). Solve in s, then invert. (2) It assumes the element starts empty; with stored energy, keep the IC source next to it (V = sL·I − L·i(0⁻)), which is still "resistor + source", so the tools still work.
- Units: Z(s) is in ohms (sL: 1/s × H = Ω).

**Rocky's answer (a)/(b):** V_th = 6/(s + 1), Z_th = 2s/(s + 1). ✔ Both correct.
- Feedback: the s cancels in V_th (6/s · 2s/(2s + 2) → 12/(2(s + 1))). Read both at the two ends: Z_th → 0 as s → 0 (L shorts at DC), → 2 as s → ∞ (L open at the switch). v_th = 6e^(−t): 6 V at 0⁺ (L open, no current, a at full 6 V), 0 later (L shorts a). The mirror image of the capacitor example. (c), (d) pending.

**Rocky's question:** "shouldn't right after switch be s → 0 and vice versa?"
- No: large s ↔ early time (just after the switch), s → 0 ↔ late time (DC). Inverse relationship, like frequency vs period.
- Reason 1, the weight e^(−st): F(s) = ∫ f(t)e^(−st) dt. For big s, e^(−st) dies almost immediately, so F(s) only "sees" f near t = 0. For tiny s the weight stays ≈ 1 for a long time, so F mostly sees the long-run value. Visual: slider for s showing the weight window shrinking toward t = 0 as s grows.
- Reason 2, the theorems already say so: IVT f(0⁺) = lim s→∞ sF(s); FVT f(∞) = lim s→0 sF(s).
- Reason 3, frequency view (Ch 14): s = 0 is DC (steady state, long after). A switch is a sudden jump = very fast change = high frequency = large s. At high frequency sL → ∞ (inductor open) and 1/(sC) → 0 (capacitor short), the same "at the instant of switching" rules as Ch 7/8.
- Memory hook: "s big, t small."

**Rocky's answer (c):** I = 3/(2s + 1), so i(t) = 1.5e^(−t/2). ✔
- Feedback: Z_th + 2 = (2s + 2s + 2)/(s + 1) = (4s + 2)/(s + 1); (s + 1) cancels → I = 6/(4s + 2) = 3/(2s + 1). Key step he did right: factor the 2 out of the denominator before using the table, 3/(2s + 1) = 1.5/(s + 0.5), since 1/(s + a) needs the s alone. Pole at −0.5 → τ = 2 s. Only one pole: the step's 1/s cancelled against the inductor's s (no forced/DC part, consistent with i(∞) = 0). (d) pending.

**Rocky's answer (d):** 1. i(0⁺) = 2.5 A ✘. 2. L shorts so I = 0 ✔.
- (1) Correct value is 1.5 A: at 0⁺ the inductor (empty, i_L(0⁻) = 0) acts open → its branch carries nothing → R1 and R2 are in series across 6 V → 6/(2 + 2) = 1.5 A. Matches the formula 1.5e^0 = 1.5. Likely slip: not putting R1 in series (6/2 = 3) or mixing numbers; asked Rocky how he got 2.5.
- Also via V_th/Z_th at s → ∞: v_th(0⁺) = 6 V, Z_th → 2 Ω, so 6/(2 + 2) = 1.5 A.
- (2) ✔: L short in parallel with R2 → all current bypasses R2. FVT: s·I = 3s/(2s + 1) → 0.
- Visual: two-panel circuit, 0⁺ (L open, series path) vs ∞ (L short, R2 bypassed).

**Rocky's question:** "so if current is split to 2 branches where one is a short while the other has load, it'll only go to the short?"
- Yes (ideal short). Best reason is voltage, not "current is lazy": parallel branches share the same voltage. A short has 0 V across it (V = I·0), so R2 also has 0 V → i_R2 = 0/R2 = 0.
- Current divider agrees: i_R2 = i_total · R_other/(R_other + R2) → 0 as R_other → 0.
- It's a limit, not a switch: the smaller the other branch, the less R2 gets. Visual: slider for the other branch's resistance, showing the split go to 100/0 as it → 0.
- In the check circuit this happens gradually: the inductor goes from open (0⁺) to short (∞), which is the e^(−t/2) decay of i_R2. Real wires have tiny R, so R2 gets a tiny but nonzero current.

---

## Concept 1: The s-domain workflow — ✅ merged into wiki
Merged into `ch16-laplace-applications.md` Notes: "The s-domain workflow" (intro callout, 5-step recipe, KVL as rises = drops, "opposing" inductor-source tip, why the answer carries u(t) + all-time version), both examples (parallel LC with new diagram `ele-302-laplace-app-workflow-ex.svg`, series RL check question), Key formulas, Common mistakes. Rocky said he understands (2026-12-06).

### Rocky's question
"Can we continue learning the next chapter of ELE?" (Ch 15 is done, starting Ch 16.)

### Intro given (About / Goal / Connects to)
- About: Ch 15 showed that transforming the KVL equation is the same as doing KVL on the s-domain circuit. Ch 16 drops the equation entirely: draw the s-circuit, then use ordinary circuit analysis on it.
- Goal: take a switched circuit, get the initial conditions from the t < 0 DC circuit, draw the t > 0 s-circuit with the IC sources, solve with nodal analysis, invert, and check both ends.
- Connects to: DC steady state (Ch 7/8: C = open, L = short), IC sources (Ch 15 Concept 3), partial fractions (Ch 15 Concept 5), IVT/FVT checks (Ch 15 Concept 6).

### Explanation given
- Five-step recipe: (1) t < 0 DC circuit → v_C(0⁻), i_L(0⁻). (2) Redraw for t > 0 in s: R → R, L → sL (+ IC source), C → 1/(sC) (+ IC source), sources → transforms. (3) Nodal/mesh in s. (4) Partial fractions → time. (5) Check t = 0⁺ and t = ∞ against the circuit.
- Worked example: 12 V source in series with R = 1 Ω feeds a node with C = 1/3 F and L = 3/2 H to ground in parallel. Source on for a long time, then replaced by a short at t = 0.
  - t < 0: C open, L short → v_C(0⁻) = 0, i_L(0⁻) = 12 A (down through L).
  - s-circuit for t > 0: R = 1, C → 3/s (no source, empty), L → 3s/2 in parallel with a 12/s current source pointing down (same direction as i_L).
  - KCL leaving node V: V/1 + sV/3 + 2V/(3s) + 12/s = 0 → ×3s: V(s² + 3s + 2) = −36 → V = −36/[(s + 1)(s + 2)] = −36/(s + 1) + 36/(s + 2).
  - v(t) = −36e^(−t) + 36e^(−2t) V. Checks: v(0⁺) = 0 ✔ (cap can't jump), v(∞) = 0 ✔ (no source left). Minimum −9 V at t = ln 2.
  - The 12/s current source is the only thing driving the circuit: all the response comes from energy stored in L.
- Visuals: three-panel circuit (t < 0 DC / t > 0 time / t > 0 s-domain) with a v(t) plot of both pieces + total and a time slider.

### Check question
Series RL, inductor already carrying current. Given: v_s = 6u(t) V, R = 2 Ω, L = 1 H, i(0⁻) = 1 A (same direction as the source pushes).
(a) Draw the s-circuit with the series-form IC source (value and polarity). (b) KVL → I(s). (c) i(t). (d) Check i(0⁺) and i(∞).
(Answer key: 6/s = 2I + sI − 1 → I = (s + 6)/[s(s + 2)] = 3/s − 2/(s + 2) → i = 3 − 2e^(−2t); i(0) = 1, i(∞) = 3.)

**Rocky's answer (a):** source is L·i(0⁻) = 1, opposing. ✔
- Feedback: "opposing" means opposite to the sL·I drop, not opposite to the current. Walking around the loop in the direction of i, you go up 1 at the IC source, so it pushes current the same way i(0⁻) already flows. That's why it shows up as −1 next to sI in KVL (or as +1 on the source side).
- Units: 1 is 1 V·s, not 1 V. There's no /s, so it's an impulse 1·δ(t), a kick that loads the starting 1 A into the inductor at t = 0.
- (b)–(d) pending.

**Rocky's question (b):** "how do i solve it" (from 6/s + 1 = 2I + sI)
- Walked through: (1) factor I on the right: I(s + 2). (2) Combine the left over one denominator: 6/s + 1 = (6 + s)/s. (3) Divide: I = (s + 6)/[s(s + 2)]. Same algebra as Ch 8 coefficient matching, but no derivatives anywhere.
- Partial fractions by cover-up: I = A/s + B/(s + 2). A: cover s, plug s = 0 → 6/2 = 3. B: cover (s + 2), plug s = −2 → 4/(−2) = −2. Left the final step (B, and reading off i(t)) to Rocky.

**Rocky's question:** "how did you get the equation" (where 6/s + 1 = 2I + sI comes from)
- KVL on the s-circuit = the same KVL as a resistor circuit: walk once around the loop in the direction of I; sum of rises (sources) = sum of drops (impedance × I).
- Element by element (stepper visual): 6/s source − to + = rise of 6/s; resistor = drop 2·I (Ohm's law with Z = R); inductor = drop sL·I = s·I (Ohm's law with Z = sL); IC source − to + = rise of 1.
- Rises on the left, drops on the right → 6/s + 1 = 2I + sI. Key point: in s, every element obeys V = Z·I, so it's Ohm's law + KVL, nothing new.

**Rocky's answer (b)/(c):** B = −2, so i(t) = 3 − 2e^(−2t). ✔
- Feedback: B = (−2 + 6)/(−2) = −2. 3/s → 3 (the forced/DC part, from the source's pole at s = 0); −2/(s + 2) → −2e^(−2t) (the natural part, from the circuit's pole at s = −2, τ = L/R = 0.5 s). Strictly i(t) = (3 − 2e^(−2t))u(t). (d) pending.

**Rocky's question:** "why do we times it by u(t)"
- The transform is one-sided (∫ from 0⁻): it only ever looked at t ≥ 0, so the inverse only tells you about t > 0. The u(t) is a label meaning "this formula is valid from t = 0 on".
- Without it the formula claims values before the switch: at t = −1 s, 3 − 2e² ≈ −11.8 A, which never happened (the inductor sat at 1 A).
- Subtlety: u(t) makes the expression 0 for t < 0, which isn't the real past either (it was 1 A). It doesn't describe the past at all; the past is summarised by the IC (i(0⁻) = 1 A), which entered as the source. A&S often write "t > 0" instead of u(t); same meaning.
- Visual: plot of the formula extended into t < 0 vs the actual 1 A before the switch.

**Rocky's question:** "don't we need a part for when t < 0 to be equal to 1? or is that a later step"
- Only if you want one formula for all time. It's not a step of the Laplace method: the method never produces the t < 0 part, because ∫ from 0⁻ to ∞ can't see it (L{1·u(−t)} = 0). The past is an input (the IC), not an output.
- All-time version, if asked: i(t) = 1 A for t < 0, 3 − 2e^(−2t) A for t > 0. In one line: i(t) = u(−t) + (3 − 2e^(−2t))u(t), where u(−t) is 1 before 0 and 0 after.
- The two pieces meet at 1 A at t = 0: no jump, as an inductor current requires. That's exactly the i(0⁺) check in (d).
- Convention: "find i(t)" in A&S / exams means for t > 0, so the answer with u(t) (or "t > 0") is complete.

**Rocky's answer (d):** i(∞) = 3 A; inductor is a short, so 6/2 = 3. ✔ (i(0⁺) = 3 − 2 = 1 A matched i(0⁻) in the previous exchange.)
- Feedback: the formula and the DC circuit agree at both ends. FVT agrees too: s·I(s) = (s + 6)/(s + 2) → 6/2 = 3 as s → 0. The 3 is the forced piece (pole at 0 from the step); the e^(−2t) piece is the one that dies.
- Full check question done. Rocky: "Yes, merge it."
