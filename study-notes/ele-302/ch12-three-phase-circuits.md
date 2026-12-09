# ELE 302 Ch 12: Three-Phase Circuits — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/ele-302/ch12-three-phase-circuits.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

Format reminder: short chunks, numbered steps, tables and diagrams.

## Concept plan (follows the wiki page)

1. Balanced three-phase voltages and sequence (abc vs acb), why they sum to zero
2. Y and Δ connections: phase vs line quantities
3. Y line voltage: √3 bigger, 30° ahead
4. Δ line current: √3 bigger, 30° behind; Δ→Y conversion (Z_Y = Z_Δ/3)
5. Balanced Y-Y and the per-phase equivalent
6. Power in a balanced system (constant power, P = √3 V_L I_L cos θ, sign convention)
7. Y-Δ, Δ-Δ, Δ-Y (all via convert-to-Y)
8. Unbalanced systems (nodal analysis)

---

## Practice: Q5, complex power from each Δ source (Δ-Y with line impedance) — 🟡 in progress (2026-12-08)

### Rocky's question
"Find the complex power produced by each power source in the delta configuration." Δ source: V_ab = 23∠30°, V_bc = 23∠150°, V_ca = 23∠−90° (read from the + marks). Lines Z_T = 13 − j5 Ω, Y load Z_L = 8 + j21 Ω.

### Explanation given
- Polarities: a–b source + at a → V_ab = 23∠30°. b–c source + at b → V_bc = 23∠150°. c–a source + at c → V_ca = 23∠−90°. Spaced 120° apart and sum to zero, so balanced. bc leads ab by 120°, so it's **negative (acb) sequence**.
- Convert the Δ source to Y. Negative sequence: V_an = (V_ab/√3)∠+30° = 13.28∠60° (check: (V_ab − V_ca)/3 = 6.64 + j11.5 ✔).
- Per phase: Z = Z_T + Z_L = 21 + j16 = 26.40∠37.30°. I₁ = V_an/Z = 0.503∠22.70° A; I₂ = 0.503∠142.70°, I₃ = 0.503∠−97.30°.
- Current inside each Δ source = line current/√3 (KCL: I₁ = J_ab − J_ca = J_ab·√3∠30° for acb). J_ab = 0.2904∠−7.30° A, J_bc = 0.2904∠112.70°, J_ca = 0.2904∠−127.30°, each flowing out of its source's + terminal.
- Each source: S = V·J* = 23∠30° × 0.2904∠7.30° = 6.68∠37.30° = 5.31 + j4.05 VA. Same for all three (balanced).
- Check: total 3 × (5.313 + j4.048) = 15.94 + j12.14 VA = 3|I₁|²(21 + j16) = 3(0.253)(21 + j16) ✔. Angle 37.30° = angle of Z, as expected.
- Rocky: "I1 is Ip correct?" It depends which side you mean. I₁ is a line current (it flows in the line, between source and load). At the Y load, each Z_L sits in series with its line, so I_p = I_L = I₁ = 0.503 A. At the Δ source, the phase current is the current through each source, J = I₁/√3 = 0.290 A, because each line current is the difference of two Δ phase currents. For the source power you need the Δ phase current (0.290 A), not I₁. Using I₁ with the 23 V line voltage would make each source √3 too big (11.57 VA instead of 6.68 VA).
- Rocky: "Why does my solution sheet have 1/2 in the S formula?" Because the sheet treats 23 V as a **peak** (amplitude) phasor, not RMS. S = V_rms·I_rms*, and V_rms = V_m/√2, I_rms = I_m/√2, so with peak phasors S = ½·V_m·I_m*. My answer used S = VI* (treating 23 V as RMS), so it's 2× too big for this course's convention. Corrected per source: S = ½(23∠30°)(0.2904∠7.30°) = 3.34∠37.30° = 2.66 + j2.02 VA. Total 7.97 + j6.07 VA. How to tell: the problem doesn't say "rms", and the sheet uses ½. Same for the check: S_total = ½·3|I|²Z.
- Rocky: "Can you create an interactive diagram showing this?" (Alexander & Sadiku Table 12.1.) Built an explorer: Y-Y / Y-Δ / Δ-Δ / Δ-Y buttons; a schematic highlighting one phase element (purple) and one line (teal); a phasor diagram (voltages or currents) with sliders for V_p, |Z| and θ; and the table's formulas with live values. Takeaway: the √3 and ±30° appear only where a quantity is shared between two phases. A Y source gives V_L = √3V_p∠+30°; a Δ load gives I_L = √3I_p∠−30°. Δ-Y is the one case where both conversions happen in one formula: I_a = V_p∠−30°/(√3Z_Y). The table assumes positive (abc) sequence; for acb (like Q5) the ±30° signs flip.

---

## Concept 1 (first pass, 2026-11-25) — superseded by the restart below

### Explanation given
- Three-phase = three sinusoidal sources, same frequency. **Balanced** = same magnitude V_p and 120° apart.
- Positive (abc): V_an = V_p∠0°, V_bn = V_p∠−120°, V_cn = V_p∠+120°. Negative (acb): b and c swap.
- Sequence = the order the peaks arrive. Set by the spin direction; decides motor direction; swapping any two wires reverses it.
- Balanced set sums to zero: 1 + (−½ − j√3/2) + (−½ + j√3/2) = 0. Real parts: 1 − ½ − ½ = 0; imaginary parts cancel.

### Check question
V_an = 120∠30° V, positive sequence, balanced. Find V_bn and V_cn. Then: what is V_bn if the sequence is negative?
(Expected: abc → V_bn = 120∠−90°, V_cn = 120∠150°; acb → V_bn = 120∠150°.)

---

## Concept 3 (first pass, 2026-12-01) — superseded by the restart below

### Rocky's question
"Why is each line voltage root 3 times the phase voltage?" (He asked this after two quiz questions: |V_an| from V_ab = 300∠0° gave 173.21, and ∠V_an from V_ab = 100∠0° gave −30.00.)

### Explanation given
- A line voltage is the **difference** of two phase voltages: V_ab = V_an − V_bn. It isn't a sum.
- The two phasors are 120° apart, so subtracting them gives a result bigger than either one (but smaller than 2V_p).
- **Algebra:** V_p∠−120° = V_p(−½ − j√3/2), so subtracting it adds +½ + j√3/2. That makes V_an − V_bn = V_p(1 + ½ + j√3/2) = V_p(3/2 + j√3/2).
  Magnitude = V_p·√(9/4 + 3/4) = V_p·√3. Angle = atan((√3/2)/(3/2)) = atan(1/√3) = 30°.
- **Geometry:** V_an, −V_bn and V_ab form an isosceles triangle. The two equal sides are V_p, and the angle between V_an and −V_bn is 60°, so the apex angle opposite V_ab is 120°. Then the base angles are 30° each, and the base = 2·V_p·cos 30° = 2·V_p·(√3/2) = √3·V_p.
- The same triangle gives both facts: √3 comes from cos 30°, and the 30° lead is the base angle.
- Sanity check: 120 V household phase → √3 × 120 = 208 V between two hot wires.

### Check question
V_an = 200∠0° V, positive sequence. Find V_bc (magnitude and angle).
(Expected: V_bn = 200∠−120°, so V_bc = √3·200∠(−120° + 30°) = 346.4∠−90° V.)

### Session 2026-12-06 — resumed
- Rocky: "lets continue the ele learning with three phase circuits."
- Recapped Concept 3 with an animated phasor widget (V_an, V_bn, −V_bn, V_ab triangle rotating together; V_p slider). Showed that V_ab stays √3·V_p long and 30° ahead of V_an at every instant, because the whole triangle rotates as one rigid shape.
- Re-posed the V_bc check above (it also exercises Concept 1: finding V_bn from V_an).
- Rocky: "start from the beginning pleaes" → restarted at Concept 1 (V_bc check left unanswered; come back to it when we reach Concept 3 again).

---

## Concept 1 (restart 2026-12-06): Balanced voltages and sequence — ✅ merged into wiki (Rocky: "Got it, next")
Merged: "finding the other two phases from any V_an" rule + table, why-it's-minus (clockwise phasor arrives next; −120° in the time function), and the 100∠−50° example.

### Explanation given
- Intro: what three-phase is (three sources, same f, shifted 1/3 cycle), goal (write the three phasors for abc/acb, see why they sum to 0), connects to ELE 202 phasors.
- Variable table: v_a(t)/v_b(t)/v_c(t) instantaneous, V_an/V_bn/V_cn rms phasors, V_p rms magnitude, ω, n = neutral.
- Physical picture: generator with three coils 120° apart; magnet sweeps past a, then b, then c → three sine waves each 1/3 cycle (120°) later.
- Animated widget: three sine waves with a moving time cursor + rotating phasors + live sum readout (always 0); abc/acb toggle.
- Steps: (1) balanced = same V_p, 120° apart; (2) abc phasors; (3) acb swaps b and c; (4) sum = 0 by real/imag parts; (5) sequence = order the peaks pass, swapping two wires reverses it.

### Check question
V_an = 120∠30° V, balanced. (a) abc: find V_bn and V_cn. (b) acb: find V_bn.
(Expected: abc → V_bn = 120∠−90°, V_cn = 120∠150°; acb → V_bn = 120∠150°.)

### Rocky's answer
(a) V_bn = 120∠150°, V_cn = 120∠−90°. (b) V_bn = 120∠−90°.
→ Magnitudes right and the ±120° shift right, but the sequences are swapped: he added +120° for "next phase" in abc. Likely mental model: "next = counter-clockwise = add angle".

### Correction given
- "b comes after a" means b **lags** a → its angle is **smaller** → subtract 120°.
- Time picture: v_b(t) = √2·120·cos(ωt + 30° − 120°); the −120° delays the peak by a third of a cycle.
- Rotation picture: phasors spin CCW, so the arrow sitting 120° clockwise of V_an (at −90°) is the one that reaches V_an's current position next — it's trailing behind.
- Rule of thumb: abc → b = a − 120°, c = a + 120° (= a − 240°). acb → swap.

### Follow-up check
V_an = 100∠−50° V, abc. Find V_bn and V_cn.
(Expected: V_bn = 100∠−170°, V_cn = 100∠70°.)
Rocky: V_bn = 100∠−170°, V_cn = 100∠70° ✔ — correct, including keeping the angles in ±180°. Lag = subtract now applied correctly.

---

## Concept 2: Y and Δ connections, phase vs line quantities — ✅ merged into wiki (Rocky: "Got it, next")
Merged: "Which pair is equal, and why" callout (junction vs bridge, no neutral in Δ, lab-meter view of phase vs line).

### Explanation given
- Intro: two ways to join three elements (sources or loads); goal = tell phase vs line quantities apart in each and know which pair is equal; connects to Concept 1 voltages and to Concepts 3–4 (the √3 rules).
- Variable table: phase voltage (across one element: V_AN in Y, V_AB in Δ), line voltage (between two lines: V_ab), phase current (through one element: I_AN, I_AB), line current (in a wire: I_a), neutral n/N, Z_Y, Z_Δ.
- Interactive widget: Y load and Δ load side by side, four buttons highlighting phase V / line V / phase I / line I in both.
- Key table: Y → I_line = I_phase (wire runs straight into one arm), V_line ≠ V_phase (difference of two). Δ → V_line = V_phase (element sits between two lines), I_line ≠ I_phase (two side currents meet at a corner, KCL).
- Neutral exists only in Y (Δ has no common point) → 4-wire only possible with Y.

### Check question
(a) Δ load, a voltmeter across one load element reads 240 V. What does a voltmeter between lines a and b read?
(b) Y load, an ammeter on line a reads 10 A. What current flows through arm A of the load?
(c) Which one could have a 4th (neutral) wire, and why can't the other?
(Expected: (a) 240 V, the same two points; (b) 10 A, the wire feeds that arm only; (c) Y, it has a common point N; Δ is a ring with no common point.)

### Rocky's answer
(a) 240 V ✔ (b) 10 A ✔ (c) "Y as delta does not have a centre" ✔ — all correct first try.
Asked whether he fully understands Concept 2 before merging and moving to Concept 3.

---

## Concept 3 (restart 2026-12-06): Y line voltage, √3 bigger and 30° ahead — ✅ merged into wiki (Rocky: "Got it, next")
Merged: why-it's-a-minus (KVL a→n→b), why not V_bn tip-to-tail (gives −V_cn), tip-to-tip alternative, isosceles 30-120-30 triangle, first-letter rule, V_bc example.

### Explanation given
- Intro: in a Y, line ≠ phase voltage (from Concept 2); goal = find V_ab from V_an (size and angle) and get all three line voltages; matters because problems give one and ask for the other (208 V vs 120 V).
- Variable table: V_p, V_L, V_an/V_bn, V_ab/V_bc/V_ca.
- Step-through widget (4 steps): draw V_an and V_bn → flip V_bn to −V_bn → put −V_bn tip-to-tail on V_an, V_ab closes the triangle → angles 30°/120°/30° and sides V_p, V_p, √3V_p.
- Algebra check: V_p(1 + ½ + j√3/2) = V_p(3/2 + j√3/2) → √3·V_p ∠30°.
- General rule: each line voltage = √3 × (its first-letter phase voltage), +30°. V_ab from V_an, V_bc from V_bn, V_ca from V_cn.

### Check question (same as before)
V_an = 200∠0° V, abc. Find V_bc.
(Expected: V_bn = 200∠−120° → V_bc = 346.4∠−90° V.)

### Rocky's question
"why cant you put v_bn on the tip of v_an"

### Explanation given
- Tip-to-tail always means **add**. V_bn on the tip of V_an draws V_an + V_bn, which is a sum, not the line voltage. For a balanced set it equals −V_cn = V_p∠−60°: same length as a phase voltage, wrong angle.
- We need a **difference**, V_an − V_bn, and the only way to subtract with tip-to-tail is to add the negative: V_an + (−V_bn).
- Physical (KVL) reason: walk from line a to line b through the neutral. a→n rises/falls by V_an; n→b is the reverse of b→n, so it's −V_bn. So −V_bn shows up naturally, not V_bn.
- Alternative drawing with no flip: draw both from the origin; V_an − V_bn is the arrow from the tip of V_bn to the tip of V_an (same arrow as V_ab, just moved).
- Widget: three panels (V_bn on tip → V_p∠−60°; −V_bn on tip → √3V_p∠30°; tip-of-V_bn to tip-of-V_an → same √3V_p∠30°).
- Rocky: "Got it" (on the flip question). Re-posed the V_bc check.
- Rocky: V_bc = 346.4∠−90° ✔ correct. Asked if Concept 3 is fully understood before merging.

---

## Concept 4: Δ line current, √3 bigger and 30° behind; Δ→Y conversion — ✅ merged into wiki (Rocky: "Got it, next")
Merged (part 2): ohmmeter test, two-√3s derivation (3V_AN/Z_Δ), complex Z divides by 3 with angle unchanged, 30 Ω two-ways example.

### Explanation given
- Intro: in a Δ, line ≠ phase current (Concept 2); goal = find I_a from I_AB (size and angle); it's the mirror image of Concept 3. Δ→Y conversion (Z_Y = Z_Δ/3) saved for after this check.
- Variable table: I_p, I_L, I_AB/I_BC/I_CA (defined A→B, B→C, C→A), I_a/I_b/I_c (into the corners).
- KCL at corner A: I_a in = I_AB out (to B) + I_AC out (to C). I_AC = −I_CA (I_CA is defined C→A), so I_a = I_AB − I_CA. The minus comes from the definition direction, same as −V_bn in Concept 3.
- Widget: corner A close-up + 3-step phasor build. I_AB = I_p∠0°, I_CA = I_p∠+120° → −I_CA = I_p∠−60° → tip-to-tail → I_a = √3·I_p∠−30°.
- Why it lags instead of leads: in Y we subtract the *lagging* phase (V_bn at −120°, flipped to +60°, above); in Δ we subtract the *leading* phase (I_CA at +120°, flipped to −60°, below). The triangle is the same shape, mirrored.
- First-letter rule: I_a from I_AB, I_b from I_BC, I_c from I_CA; √3 bigger, −30°.

### Check question
Balanced Δ load, abc, I_AB = 10∠20° A. Find I_a, then I_b.
(Expected: I_a = 17.32∠−10° A; I_b = 17.32∠−130° A.)

### Rocky's answer
(a) I_a = 17.32∠−10° ✔ (b) I_b = 17.32∠−130° ✔ — both correct first try (found I_BC = 10∠−100° and applied −30°).
Next: Δ→Y conversion (Z_Y = Z_Δ/3) to finish Concept 4, once he confirms the line-current part.
- Rocky: "Got it, next" → line-current part merged into wiki (minus from ring definitions, mirror table Y-voltage vs Δ-current, first-letter rule, 10∠20° example).

### Part 2: Δ → Y conversion (started 2026-12-06)
- Intro: a balanced Δ load can be swapped for a Y that looks identical from its three terminals; goal = Z_Y = Z_Δ/3 and why; matters because the per-phase shortcut (Concept 5) only works on Y-Y.
- Intuition 1 (ohmmeter, interactive widget): meter between A and B with C floating. Δ: Z_Δ in parallel with 2Z_Δ → (2/3)Z_Δ. Y: Z_Y + Z_Y = 2Z_Y. Equal when Z_Y = Z_Δ/3. Sliders for Z_Δ and Z_Y + "set Z_Y = Z_Δ/3" button.
- Intuition 2 (the two √3s): each Δ element sees √3× the voltage (line voltage) and the line current is √3× the element current → 3× the current a same-size Y arm would draw → need Z_Y three times smaller.
- Proof: I_a = √3·I_AB∠−30° = √3·(√3·V_AN∠30°)/Z_Δ ∠−30° = 3V_AN/Z_Δ; Y gives V_AN/Z_Y → Z_Y = Z_Δ/3.
- Δ source → Y source: V_an = (V_ab/√3)∠−30° (undo Concept 3).

### Check question
(a) Z_Δ = 12 + j9 Ω → Z_Y? (b) Balanced, abc, V_an = 120∠0° V, Δ load Z_Δ = 30 Ω, no line impedance. Find I_a two ways: (i) Concept 3+4 route: V_AB → I_AB → I_a; (ii) I_a = V_an/Z_Y.
(Expected: (a) 4 + j3 Ω = 5∠36.87°; (b) V_AB = 207.8∠30°, I_AB = 6.93∠30°, I_a = 12∠0° A both ways.)

### Rocky's answer
(a) Z_Y = 4 + j3 Ω ✔ (b) I_a = 12∠0° A both ways ✔ — correct first try. Asked if Concept 4 is fully understood before merging.
- Rocky: "how did you get z_y = 10 ohms" → part (b) uses its own load, Z_Δ = 30 Ω (not part (a)'s 12 + j9), so Z_Y = 30/3 = 10 Ω, purely resistive.

---

## Concept 5: Balanced Y-Y and the per-phase equivalent — ✅ merged into wiki (Rocky: "got it")
Merged: "Load vs impedance" note (Z_L vs Z_ℓ vs Z_Y) and the Δ-load-with-line-impedance worked example (4.96∠−29.74° A), current lags by impedance angle.

### Explanation given
- Intro: why a balanced Y-Y system splits into three identical single-phase loops; goal = prove V_N = 0, then solve phase a only and shift ±120°; connects to the zero-sum (Concept 1) and Δ→Y (Concept 4).
- Variable table: n, N, V_N, Z_ℓ, Z_L, Z_Y = Z_ℓ + Z_L (per phase total), I_a/I_b/I_c, I_n.
- Interactive widget: Y-Y circuit (V_p = 120 V, Z_ℓ = 2 Ω, Z_L = 10 Ω), neutral wire on/off, slider scaling Z_C (unbalance), live V_N / I_n and line currents; phase-a loop highlight.
- Proof: KCL at N with no wire → (ΣV − 3V_N)/Z_Y = 0 → V_N = 0 because ΣV = 0. So the neutral wire carries nothing and can be added or removed; each phase is its own loop.
- Recipe: I_a = V_an / (Z_ℓ + Z_L); I_b = I_a∠−120°; I_c = I_a∠+120°.

### Check question
abc, V_an = 120∠0° V, line Z_ℓ = 1 + j2 Ω, Δ load Z_Δ = 60 + j30 Ω. Find I_a, I_b, I_c, and the current a neutral wire would carry.
(Expected: Z_Y = 20 + j10 → total 21 + j12 = 24.19∠29.74° → I_a = 4.961∠−29.74° A, I_b = 4.961∠−149.74° A, I_c = 4.961∠90.26° A, I_n = 0.)

### Rocky's question
"whats the difference between impedance and load"

### Explanation given
- **Load** = a *thing*: the device the system exists to power (motor, heater, lights). It's a role: where we want the power to go.
- **Impedance** = a *number* (complex, Ω): how much any component opposes AC current at that frequency, and the V–I phase shift it causes. Every piece has one: wires, loads, source coils.
- So "load impedance" Z_L = the impedance of the load device; "line impedance" Z_ℓ = the impedance of the wires (not a load — the power lost there is waste).
- Z_Y in the per-phase recipe = Z_ℓ + Z_L, the total impedance phase a's source sees. Not "the load".
- Real + imaginary parts: R = power-consuming part, X = energy stored and returned (inductor +j, capacitor −j). E.g. motor ≈ R + jX (inductive).
- Diagram: one phase as source → wire (Z_ℓ) → device (Z_L), with labels for which is "load".
- Rocky: "Got it" (impedance vs load). Re-posed the Concept 5 check.

### Rocky's answer
I_a = 4.96∠−29.74°, I_b = 4.96∠−149.74°, I_c = 4.96∠90.26°, I_n = 0 ✔ — all correct first try. Asked if Concept 5 is fully understood before merging.
- Rocky: "got it, how many concepts are there in this chapter" → 8 total; 1–5 done; 6 (power), 7 (Y-Δ, Δ-Δ, Δ-Y), 8 (unbalanced) left.

---

## Concept 6: Power in a balanced system — ✅ merged into wiki (Rocky: "Got it, next")
Merged: part 1 (see below) + part 2: where the minus comes from (passive sign convention, meaning of −P and −Q), how to get S_s honestly vs the circular shortcut, 100∠0° / 2 Ω / 8+j6 example with balance and 80% efficiency.

Split into part 1 (constant power + P/Q/S formulas) and part 2 (sign convention + power balance check).

### Part 1 explanation given
- Intro: how much power a balanced three-phase load takes, why the total doesn't pulse, two equivalent formulas (phase vs line quantities); connects to ELE 202 complex power S = VI* and Concept 5 per-phase.
- Variable table: p(t), P, Q, S, θ (load impedance angle = angle from phase V to phase I), V_p/I_p, V_L/I_L, pf = cos θ.
- Plotted widget: p_a(t), p_b(t), p_c(t) and the total over one cycle (V_p = 120 V, I_p = 10 A), θ slider. Each phase pulses at 2ω between V_pI_p(cosθ ± 1); the total is a flat line at 3V_pI_p cosθ.
- Why constant: each p_x = V_pI_p[cos θ + cos(2ωt − θ − shift)]; the three 2ω terms are 240° apart → balanced set → sum to 0 (Concept 1 again).
- Formulas: per phase P_p = V_pI_p cos θ, Q_p = V_pI_p sin θ, S_p = V_pI_p*; total ×3; line form √3·V_L·I_L·cos θ (since 3V_pI_p = √3V_LI_L in both Y and Δ).
- Trap: θ is the phase-V-to-phase-I angle (load impedance angle), never the angle between V_ab and I_a (off by 30°).

### Part 1 check question
Balanced Y load, abc. V_ab = 208∠30° V, I_a = 10∠−30° A. (a) θ? (b) P and Q total. (c) Why not use the 60° between V_ab and I_a?
(Expected: V_an = 120∠0° → θ = 30°; P = √3·208·10·cos30° = 3120 W, Q = 1801 VAR; 60° includes Y's +30° line-voltage shift, which isn't the load's angle.)

### Rocky's question
"how would i solve a" (finding θ from V_ab and I_a)

### Explanation given
- θ needs a phase voltage and its own phase current. In a Y, I_a is already a phase current (Concept 2), but V_ab is a line voltage → convert it.
- Undo Concept 3: V_an = (V_ab/√3)∠(∠V_ab − 30°) = 120∠0° V.
- θ = ∠V_an − ∠I_a = 0° − (−30°) = 30° (positive → current lags → inductive load). Equivalently Z_Y = V_an/I_a = 12∠30° Ω, and θ is its angle.
- Order: voltage angle minus current angle.
- Rocky: "Got it" (finding θ). Re-posed parts (b) and (c).
- Rocky (b): P = 3120 W, Q = 1801 VAR ✔ correct. (c) not answered yet.
- Rocky: "Explain it" (part c). Explanation: 60° = 30° (load angle θ) + 30° (Y line voltage leads V_an, Concept 3). The extra 30° comes from measuring between two wires, not from the load. Proof by counterexample: a pure resistor (θ = 0) still has V_ab 30° ahead of I_a; using that angle would give pf 0.866 for a resistor. Using 60° here gives P = 1801 W, wrong (true 3120 W). Also V_ab and I_a don't belong to the same element, so their product isn't any element's power.
- Rocky: "Got it" (part c). Asked whether part 1 is fully understood before merging and starting part 2 (sign convention + power balance).
- Rocky: "Got it, next" → part 1 merged into wiki (why both forms agree, why not the line angle + resistor counterexample, what p(t) curves look like incl. negative dips and θ = 90°, 208∠30°/10∠−30° example with the 60° trap).

### Part 2 explanation given (sign convention + power balance)
- Intro: bookkeeping for where power comes from and goes; goal = compute S for source, lines, load and check they sum to 0; connects to ELE 202 passive sign convention.
- Variable table: S_s, S_lines, S_L, "absorbed", passive sign convention.
- Rule: absorbed power = V·I* when current enters the + terminal. In the source the current leaves +, so S_s = −3V_pI_p*. Negative real part = delivering.
- Loads: S = 3|I_p|²Z (always uses the element's own Z: Z_ℓ for lines, Z_L for load).
- Tellegen/energy conservation: S_s + S_lines + S_L = 0. Catches the "×3 twice" and "line V × line I" mistakes.
- Interactive widget: Concept 5 system (V_an = 120∠0°, Z_ℓ = R_ℓ + j2, Z_L = 20 + j10) with R_ℓ slider; shows the three S values, sum = 0, and efficiency P_L/P_delivered.
- Worked (R_ℓ = 1): S_L = 1476.9 + j738.5, S_lines = 73.8 + j147.7, S_s = −1550.8 − j886.2 VA.

### Part 2 check question
abc, V_an = 100∠0° V, Z_ℓ = 2 Ω, Z_L = 8 + j6 Ω (Y). Find S_s, S_lines, S_L; show they sum to 0; efficiency P_L / P_delivered.
(Expected: Z_Y = 10 + j6, |I|² = 10000/136 = 73.53; S_L = 1764.7 + j1323.5; S_lines = 441.2 VA; S_s = −2205.9 − j1323.5; efficiency = 80%.)

### Rocky's question
"how do i find S_s"

### Explanation given
- Route 1 (direct): I_a = V_an/Z_Y with Z_Y = Z_ℓ + Z_L = 10 + j6 = 11.66∠30.96° → I_a = 8.575∠−30.96° A; conjugate flips the angle → I_a* = 8.575∠+30.96°; S_s = −3·V_an·I_a* = −3(100∠0°)(8.575∠30.96°), then convert to rectangular. Left the final arithmetic to Rocky.
- Why V_an and I_a: they're the source phase's own voltage and current (Y source, so line current = phase current).
- Route 2 (shortcut): the source delivers to the whole per-phase impedance, so S_s = −3|I_a|²Z_Y = −(S_lines + S_L). Good as a cross-check, but using it as the main method makes the balance check circular.
- Rocky: "Got it" (finding S_s). Re-posed the part 2 check.
- Rocky: S_s = −2205.99 − j1323.4 VA ✔ (exact −2205.9 − j1323.5; rounding). S_lines, S_L, balance, efficiency still to do.
- Revisit (2026-12-08). Rocky: "Can you explain power to me in terms of 3 phase?" Re-taught after Q5, using peak phasors (the course's ½ convention).
  - Big idea: three-phase power = three single-phase powers added up. Each phase's p(t) pulses at 2ω, but the three pulses are 120° apart in time and cancel, so the total is flat: p(t) = (3/2)V_mI_m cos θ. Widget: p_a, p_b, p_c and the flat total with Q5's numbers (V_m = 13.28 V, I_m = 0.503 A) and a θ slider.
  - Formula table: per phase S_p = ½V_pI_p*; total ×3; line form |S| = (√3/2)V_LI_L (because 3V_pI_p = √3V_LI_L in both Y and Δ). With RMS values, drop the ½.
  - θ = angle of the per-phase Z (phase V to phase I), never the V_ab-to-I_a angle.
  - Q5 power map (½ convention): source total 7.97 + j6.07 VA; lines ½·3|I|²Z_T = 4.93 − j1.90 VA (capacitive line, so it supplies VARs); load ½·3|I|²Z_L = 3.04 + j7.97 VA; sum checks ✔. Line form check: (√3/2)(23)(0.503) = 10.02 = |S| ✔.
  - Rocky: "What is I*?" The complex conjugate: same magnitude, opposite angle (rectangular: flip the sign of the imaginary part). Q5: J = 0.2904∠−7.30° = 0.288 − j0.0369 → J* = 0.2904∠+7.30° = 0.288 + j0.0369. Why it's in S: multiplying phasors adds angles, so V·I would give θ_v + θ_i, which depends on the arbitrary reference. V·I* gives θ_v − θ_i = θ (the Z angle, which is physical), so Re = ½V_mI_m cos θ = P and Im = Q. Q5: (23∠30°)(0.2904∠+7.30°) → angle 37.30° = ∠Z ✔; without the conjugate you'd get 22.7°, which is meaningless. Also |I|² = I·I*, which is why S = ½|I|²Z.
  - Rocky: "So no matter whether it's Y or delta the equation is the same?" Yes: S_total = 3·½V_pI_p* and P = (√3/2)V_LI_L cos θ hold for both. What changes is which numbers count as V_p and I_p: Y → V_p = V_L/√3, I_p = I_L; Δ → V_p = V_L, I_p = I_L/√3. In both cases 3V_pI_p = √3V_LI_L. Q5's Δ source: 3·½·23·0.2904 = 10.02 VA; as an equivalent Y: 3·½·13.28·0.503 = 10.02 VA ✔. Trap: mixing a line value with a phase value (23 × 0.503) is off by √3. θ is the Z angle in both.
  - Rocky: "Are there any shortcut formulas I should know?" Gave a cheat sheet (peak convention). Conversions: Y V_L = √3V_p∠+30°, Δ I_L = √3I_p∠−30° (abc; flip for acb), Z_Y = Z_Δ/3, Δ source → V_an = V_ab/√3∠−30° (abc). Per-phase: I_a = V_an/(Z_line + Z_Y). Power without angle work: S = (3/2)|I_p|²Z_p = (3/2)|V_p|²/Z_p*. Line form P = (√3/2)V_LI_L cos θ. Each balanced source/phase = S_total/3. Line loss (3/2)|I_L|²R_line; efficiency P_load/P_source. Balanced: I_n = 0, so the neutral wire doesn't matter. Two-wattmeter (if covered): P = W₁ + W₂, Q = √3(W₂ − W₁). Q5 one-liners: S = 1.5·0.253·(21 + j16) = 7.97 + j6.07 ✔; S = 1.5·176.3/(21 − j16) = 10.02∠37.3° ✔.
  - Check question: Q5 with Z_T = 0 (load only). Total P? (Answer: |I| = 13.28/22.47 = 0.591 A; P = ½·3·0.591²·8 = 4.19 W.)
- Rocky: S_lines = 441.2 VA ✔, S_L = 1764.7 + j1323.5 VA ✔, efficiency 80% ✔. Balance: real −2205.9 + 441.2 + 1764.7 = 0, imag −1323.5 + 0 + 1323.5 = 0 ✔. Asked if Concept 6 is fully understood before merging.

---

## Concept 7: Y-Δ, Δ-Δ, Δ-Y — ✅ merged into wiki (Rocky: "Got it, next")
Merged: new "All four combinations at a glance" subsection (three-tool table with undo logic, no-line-Z shortcut, power-pairing warning, 240 V Δ-Δ example both routes).

### Explanation given
- Intro: the other three wirings; goal = one method for all (convert to Y-Y, solve per phase, convert back if the question asks for Δ quantities); connects Concepts 3–6.
- Variable table: V_ab (Δ source phase = line), V_an (equivalent Y source), Z_Δ, Z_Y, I_a (line), I_AB (Δ phase).
- Interactive widget: pick a combination (Y-Y, Y-Δ, Δ-Δ, Δ-Y); shows source/load shapes, which side needs converting, and the recipe.
- Three conversion tools: Δ load → Z_Y = Z_Δ/3; Δ source → V_an = (V_ab/√3)∠−30°; back to Δ load → I_AB = (I_a/√3)∠+30°.
- Shortcut: no line impedance + Δ load → each side sits across a line voltage, I_AB = V_AB/Z_Δ directly.
- Power: use one element's own V and I (or 3|I_AB|²Z_Δ, or 3|I_a|²Z_Y — never line current with Z_Δ).

### Check question
Δ-Δ, abc, V_ab = 240∠0° V, Z_Δ = 24 + j18 Ω, no line impedance. Find I_AB, I_a, total P — directly, then confirm I_a by converting to Y-Y.
(Expected: I_AB = 8∠−36.87° A; I_a = 13.86∠−66.87° A; P = 3·64·24 = 4608 W. Y-Y check: V_an = 138.56∠−30°, Z_Y = 8 + j6 = 10∠36.87° → I_a = 13.86∠−66.87° ✓.)
- Rocky (a): I_AB = 8∠−36.87° ✔. (b)–(d) still to do.
- Rocky (b): I_a = 13.86∠−66.87° ✔. (c), (d) still to do.
- Rocky (c): P = 4608 W ✔. (d) still to do.
- Rocky (d): I_a = 13.86∠−66.87° via Y-Y ✔ — matches (b). All parts correct. Asked if Concept 7 is fully understood before merging.

---

## Concept 8: Unbalanced systems — ✅ merged into wiki (Rocky: "Got it")
Merged: one-line V_N formula + weighting intuition (N drifts from the weakest arm, over-voltage, broken neutral), V_N ↔ I_n link, 10/10/20 Ω example comparing no-wire vs wire, balanced-habit warning.

### Explanation given
- Intro: what changes when the three load arms differ; goal = find V_N with one nodal equation, then currents and power; connects to Concept 5's KCL at N (which no longer cancels).
- Variable table: Z_A/Z_B/Z_C, V_N, V_AN = V_an − V_N (actual arm voltage), I_a..., I_n.
- Interactive widget: phasor diagram of the source triangle with the floating N dot; arm types (R/L/C) and sizes per phase; draws arm voltages from N to each tip; neutral-wire toggle pins N to the centre.
- Steps: KCL at N → V_N = (V_an/Z_A + V_bn/Z_B + V_cn/Z_C)/(1/Z_A + 1/Z_B + 1/Z_C) (Millman form of 12.14); I_x = (V_xn − V_N)/Z_x; check ΣI = 0; power per arm |I_x|²Z_x, add (no ×3). With neutral wire: V_N = 0, I_x = V_xn/Z_x, I_n = ΣI ≠ 0.
- Consequence: an arm can get more than V_p (over-voltage) — why loads are kept balanced and neutral wires used in buildings.

### Check question
V_p = 120 V abc (V_an = 120∠0°), Z_A = 10 Ω, Z_B = 10 Ω, Z_C = 20 Ω, no neutral wire. (a) V_N (b) I_a, I_b, I_c (c) total P (d) with a neutral wire: I_a, I_b, I_c, I_n and P.
(Expected: (a) V_N = 12 − j20.78 = 24∠−60° V; (b) I_a = 11.0∠10.9°, I_b = 11.0∠−130.9°, I_c = 7.2∠120° A; (c) 1209.6 + 1209.6 + 1036.8 = 3456 W; (d) 12∠0°, 12∠−120°, 6∠120°, I_n = 6∠−60° A, P = 3600 W.)
- Rocky (a): V_N = 24∠−60° V ✔. (b)–(d) still to do.
- Rocky (b): I_a = 11∠10.89°, I_b = 11∠−130.89°, I_c = 7.2∠120° ✔. (c), (d) still to do.
- Rocky (c): P = 3456 W ✔. (d) still to do.

### Rocky's question
"how do i solve thsi" (part d, neutral wire added)

### Explanation given
- A zero-impedance neutral wire ties N to n, so V_N = 0 is forced — no nodal equation needed.
- Each phase becomes its own loop: I_x = V_xn / Z_x (worked I_a = 120∠0°/10 = 12∠0° A; left I_b, I_c to him).
- Currents no longer have to sum to zero; the leftover returns through the neutral: I_n = I_a + I_b + I_c (direction N → n).
- Power: each arm now gets exactly 120 V → P_x = V_p²/R_x, add the three.
- Rocky: "Got it" (part d method). Re-posed (d).
- Rocky (d): "12<120 and 12<-120" (I_b, I_c). ✘ Two slips: (1) angles swapped — I_b should take V_bn's −120°, I_c takes V_cn's +120° (resistive arms don't shift angle); (2) I_c magnitude: Z_C = 20 Ω → 120/20 = 6 A, not 12 (used 10 Ω for all three — the "everything balanced" habit). Correct: I_b = 12∠−120°, I_c = 6∠120°. Asked him to retry I_n and P.
- Rocky (d retry): I_n = 6∠−60° A ✔, P = 3600 W ✔.
- Explained: with the wire every arm gets 120 V → 1440 + 1440 + 720 = 3600 W. Without it A and B drop to 110 V and C rises to 144 V → 3456 W. Link: V_N(no wire) = I_n(with wire) / (1/Z_A + 1/Z_B + 1/Z_C) = 6∠−60° / 0.25 = 24∠−60° — same numerator, same angle. Asked if Concept 8 is fully understood (last concept).

---

## Chapter status (2026-12-06)
All 8 concepts ✅ merged into the wiki. Nothing committed or pushed.

## Big-picture question (2026-12-06, after finishing the chapter)
Rocky: "can you explain what a three phase ciruit is"
- Plain-language answer: three AC sources, same size and frequency, each a third of a cycle apart, sharing one set of wires to a load.
- Animated generator widget: rotating magnet, three coils 120° apart lighting up in turn, the three waveforms with a cursor.
- Whole-system picture: generator (Y or Δ coils) → 3 wires (+ optional neutral) → loads (Y or Δ); single-phase vs three-phase comparison table (smooth power, less copper, rotating field for motors).
- Tied back to the 8 concepts.
- Rocky: "Makes sense" → ✅ merged the one missing piece into the wiki Overview: "Motors that start themselves" bullet (rotating field, single-phase needs a start trick). The rest (generator coils, constant power, less copper, concept map) was already in the Overview.

## Question (2026-12-06): "what are P S and W"
- P = real (average) power, does actual work/heat, unit W. S = complex power P + jQ; its size |S| = apparent power, unit VA. W = watt, a unit (not a quantity). Also Q = reactive power, unit VAR.
- Power triangle widget: S hypotenuse, P adjacent, Q opposite, angle θ; slider for θ; pf = cos θ = P/|S|.
- Why separate units: all are V×A dimensionally, but the label tells you which kind.
- Tied to Ch 12: S = 3V_pI_p*, P = √3V_LI_L cos θ; source S_s negative.
- Rocky: "Makes sense" → ✅ merged into wiki Background tip: P/Q/S table with units, "W is a unit", power-triangle relations and power factor.

## Practice: Prob. 12.61 by hand (2026-12-08) — 🟡 in progress
Rocky: "Can you show me how you did 12.61" (Fig. 12.67: balanced Y source 240 V/phase, positive sequence, lines 4 + j3 Ω; load = Δ of −j36 Ω capacitors in parallel with a Y of 10 + j15 Ω; find I_aA and V_BN). The book says to use PSpice, but the circuit is balanced, so it's a per-phase hand calculation.
- Balanced → N and n are at the same potential, so solve phase a alone (per-phase equivalent).
- Δ → Y: Z_Y = Z_Δ/3 = −j12 Ω, which sits in parallel with 10 + j15 in each phase.
- Z_p = (10 + j15)(−j12)/(10 + j3) = (180 − j120)/(10 + j3) = 13.21 − j15.96 Ω (20.72∠−50.4°).
- Z_total = 4 + j3 + Z_p = 17.21 − j12.96 = 21.55∠−37.0° Ω.
- I_aA = 240∠0°/21.55∠−37.0° = 11.14∠37.0° A.
- V_AN = I_aA·Z_p = 230.8∠−13.4° V; V_BN = V_AN shifted −120° = 230.8∠−133.4° V.
- Matches the book's answer key (11.15∠37° A, 230.8∠−133.4° V; the book notes "assuming N is grounded").

## Practice: Prob. 12.9 visual (2026-12-08) — 🟡 in progress
Rocky: "Can you create a visual for what 12.9 looks like" (balanced Y-Y four-wire, V_an = 120∠0°, V_bn = 120∠−120°, V_cn = 120∠120°; load 19 + j13 Ω, line 1 + j2 Ω per phase; find the line currents and the neutral current). The problem has no figure, only words.
- Per phase: Z = (1 + j2) + (19 + j13) = 20 + j15 = 25∠36.87° Ω.
- I_a = 120/25∠−36.87° = 4.8∠−36.87° A; I_b = 4.8∠−156.87° A; I_c = 4.8∠83.13° A (each lags its voltage by 36.87°).
- I_n = I_a + I_b + I_c = 0: three equal phasors 120° apart close into a triangle tip-to-tail. Matches the book.
- Built a widget: circuit drawing, a rotating phasor diagram with an ωt slider, a tip-to-tail sum, and waveforms showing i_a + i_b + i_c = 0 at every instant.
- Rocky: "Does the neutral wire ever carry a current?" Yes, whenever the three currents don't cancel: (1) unbalanced loads (Concept 8): I_n = I_a + I_b + I_c ≠ 0, the common real case (a building's single-phase loads are spread unevenly over the phases); (2) unbalanced sources; (3) harmonics from nonlinear loads (computers, LED drivers, VFDs): 3rd-harmonic currents are 3 × 120° = 360° apart, i.e. in phase, so they add in the neutral instead of cancelling. The neutral can carry more than a phase wire even with balanced loads, which is why neutrals in office buildings are oversized. (4) Faults. Why have it then: with unbalanced loads it holds N at n, so each load keeps its proper 120 V. Without it (3-wire), the load neutral shifts and the phase voltages become unequal (some loads over-volted).
- Rocky: "Is line impedance just impedance caused by the wire itself?" Basically yes: the series impedance of the conductors between source and load. R = the wire's resistance (length, material, cross-section) → I²R loss as heat. jX = inductive reactance: current in the wire makes a magnetic field around it and the return conductors, which induces a voltage opposing changes in current. That's why line impedances are written R + jX with a positive j part. It can also lump in connections, switchgear and transformer leakage. Not included in this model: shunt capacitance between conductors/to ground (matters for long transmission lines, a later power-systems course). Effect: the load sees less voltage than the source (12.61: 230.8 V vs 240 V) and power is lost in the lines; it's a series impedance per phase, so it adds straight to the load impedance in the per-phase circuit.
- Rocky: "How come I get 5.82∠−14° for I_a?" (12.9). Worked backwards: 120/5.82 = 20.6 Ω at 14.04°, i.e. Z_tot = 20 + j5. That's exactly (1 + j2) + (19 + j3), so he probably read the load as 19 + j3 instead of 19 + j13. Correct: 20 + j15 = 25∠36.87°, giving 4.8∠−36.87°. Tip: back-solve Z = V/I from a wrong answer to find which impedance was used.

## Practice: Prob. 12.11, Y-Δ line current (2026-12-08) — 🟡 in progress
Rocky: "How did you get I_L for 12.11?" (Fig. 12.44: Y source V_an = 440∠0°, positive sequence, Δ load Z_p = 2 − j3 Ω, no line impedance.) Book: V_L = 762.1 V, I_L = 366.1 A.
- V_L = √3 × 440 = 762.1 V; V_AB = 762.1∠30°.
- Route 1 (stay in Δ): |Z_p| = √(4 + 9) = 3.606∠−56.31°. Phase current I_AB = 762.1∠30° / 3.606∠−56.31° = 211.4∠86.31° A. Line current = √3 × phase current, 30° behind: I_a = 366.1∠56.31° A.
- Route 2 (convert Δ → Y): Z_Y = Z_Δ/3 = 1.202∠−56.31°. I_a = 440∠0° / 1.202∠−56.31° = 366.1∠56.31° A. Same answer, one step.
- Common slip: dividing V_an (phase-to-neutral) by Z_Δ. The Δ impedance sits across line-to-line, so it gets V_L, not V_p.
- Rocky: "Why does multiplying by √3 get me V_L?" V_ab = V_an − V_bn; adding −V_bn (at +60°) tip-to-tail gives an isosceles triangle with a 120° apex; split it into two 30-60-90 halves, each 440cos30° = 440·√3/2, so the total is 440√3 at 30°. Algebra: 440[1 − (−0.5 − j0.866)] = 440(1.5 + j0.866) = 440√3∠30°. Drew the phasor triangle.
- Rocky: "Why do I divide Z_Δ by 3?" Two explanations: (1) Ohm's law per element: the Y element sees V_L/√3 (√3 less voltage) and carries √3·I_Δ (√3 more current), so Z_Y = (V_L/√3)/(√3·I_Δ) = Z_Δ/3. (2) Terminal check: between A and B, the Δ gives Z ∥ 2Z = 2Z/3 and the Y gives Z_Y + Z_Y, so Z_Y = Z/3. The general Δ→Y formula Z₁ = Z_bZ_c/(Z_a + Z_b + Z_c) with all equal gives Z²/3Z = Z/3. Only valid for a balanced load.

## Practice: Prob. 12.13, Y-Δ with line impedance (2026-12-08) — ✅ merged into wiki (Rocky: "Yes, add them")
Merged into `ch12-three-phase-circuits.md` power section: "Power from the resistance alone" (P = 3|I_p|²R_p, R/current pairing table), "With line impedance, the load means the load only" (leave out R_ℓ, use V_L at the load), a 12.13 worked example, two new Balanced-power steps and three common mistakes.
Rocky: "Can you show me how 12.13 is done" (Fig. 12.46: Y source 110 V rms per phase, positive sequence; line 2 Ω; Δ load 9 − j6 Ω; find I_L and the average power to the load). Book: 20.43 A, 3.744 kW.
- Δ → Y: Z_Y = (9 − j6)/3 = 3 − j2.
- Per phase: Z_tot = 2 + (3 − j2) = 5 − j2 = 5.385∠−21.80°. I_a = 110/5.385∠−21.80° = 20.43∠21.80° A → I_L = 20.43 A ✔.
- Power to the load only (not the line): P = 3·I_L²·R_Y = 3(20.43)²(3) = 3.755 kW (exact: 3·12100/29·3 = 3755 W). Book's 3.744 kW is a rounding difference (20.4²·9 = 3745).
- Same via √3V_LI_Lcosθ, but V_L must be at the load: V_AN = 20.43 × |3 − j2| = 73.66 V → V_L = 127.6 V; θ = ∠(3 − j2) = −33.69°; P = √3(127.6)(20.43)(0.832) = 3.756 kW. Using the source's 110√3 here would wrongly include the line drop.
- Check: line loss 3·20.43²·2 = 2.50 kW, so the source delivers 6.26 kW total.

## Practice: Prob. 12.14, Y-Δ line currents (2026-12-08) — 🟡 in progress
Rocky wanted the answer to compare with his (even-numbered, so no book answer). Fig. 12.47: Y source 100 V per phase (0°, −120°, 120°), line 1 + j2 Ω, Δ load Z_L = 12 + j12 Ω.
- Z_Y = (12 + j12)/3 = 4 + j4; Z_tot = (1 + j2) + (4 + j4) = 5 + j6 = 7.810∠50.19° Ω.
- I_a = 100/7.810∠−50.19° = 12.80∠−50.19° A; I_b = 12.80∠−170.19° A; I_c = 12.80∠69.81° A.
- (Δ phase currents, if needed: I_AB = I_a/√3 ∠+30° = 7.39∠−20.19° A.)
- Figure quirk: the b source is drawn with + toward n, which taken literally makes V_bn = 100∠60°, not a balanced set. The label 100∠−120° and the problem's intent (balanced) say to use V_bn = 100∠−120°.

## Practice: Prob. 12.15, two loads in parallel after the line (2026-12-08) — 🟡 in progress
Rocky: "How do you do 12.15" (Fig. 12.48: balanced source, V_L = 210 V; Z_ℓ = 1 + j1 Ω; Δ load 24 − j30 Ω and Y load 12 + j5 Ω both connected at the end of the line; find |I_L|). Book: 13.66 A ✔.
- Δ → Y: (24 − j30)/3 = 8 − j10.
- The two loads sit across the same three line ends, so per phase they're in parallel: (8 − j10) ∥ (12 + j5) = (146 − j80)/(20 − j5) = 7.812 − j2.047 Ω.
- Add the line in series: Z_tot = 8.812 − j1.047 = 8.874∠−6.78° Ω.
- V_p = 210/√3 = 121.2 V (the source is given as a line voltage).
- I_L = 121.2/8.874 = 13.66 A ✔.
- Traps: using 210 V directly (gives 23.7 A), forgetting Z_Δ/3, adding the loads in series instead of parallel.

## Practice: Prob. 12.29, complex power to a Δ load through a line (2026-12-08) — 🟡 in progress
Rocky: "How do you do 12.29" (balanced Y-Δ, V_an = 240∠0° V rms, Z_Δ = 51 + j45 Ω, line 0.4 + j1.2 Ω; find the total complex power delivered to the load). Book: 5.197 + j4.586 kVA ✔.
- Z_Y = (51 + j45)/3 = 17 + j15. Z_tot = (0.4 + j1.2) + (17 + j15) = 17.4 + j16.2, |Z_tot|² = 565.2.
- |I_L|² = 240²/565.2 = 101.9 (I_L = 10.10 A). Only |I|² is needed, so skip the angle.
- S_load = 3|I_L|²Z_Y = 3(101.9)(17 + j15) = 5197 + j4586 VA ✔. Use Z_Y (the load only), not Z_tot.
- Check via the Δ: I_Δ² = 101.9/3, so 3·I_Δ²·Z_Δ = 101.9(51 + j45) = same.
- Line: 3(101.9)(0.4 + j1.2) = 122 + j367 VA; the source supplies the sum.

## Practice: Prob. 12.31, Δ load from power data + pf correction (2026-12-08) — ✅ merged into wiki (Rocky: "add what isnt on the wiki to the wiki")
Merged into `ch12-three-phase-circuits.md`: new "Power factor and correction" subsection (pf = P/|S| = R/|Z|, three-phase pf, lagging/leading table, Q = P tan θ, Q_C and C = Q_C/(ωV²), Δ vs Y voltage for the capacitor), a 12.31 worked example with the book-key note, a Key formulas entry and a common mistake.
Rocky: "How do you do 12.31" (balanced Δ load, 60 Hz, V_L = 480 V, each phase draws 24 kW at 0.8 lagging; find (a) Z per phase, (b) the line current, (c) the C in parallel with each phase to minimize the source current). Book: (a) 6.144 + j4.608 Ω, (b) 36.08 A, (c) 207.2 µF.
- Δ, so each phase sees V_L = 480 V.
- Per phase: |S_p| = 24k/0.8 = 30 kVA, θ = cos⁻¹0.8 = 36.87°, Q_p = 30k·sin θ = 18 kVAR.
- (a) I_p = 30000/480 = 62.5 A; |Z| = 480/62.5 = 7.68 Ω; Z = 7.68∠36.87° = 6.144 + j4.608 Ω ✔ (or Z = V²/S*).
- (b) I_L = √3·62.5 = 108.3 A. The book's 36.08 A = 62.5/√3 looks like a key error (divided instead of multiplied). Check: P_total = √3(480)(108.3)(0.8) = 72 kW = 3 × 24 kW ✔, while 36.08 A would give only 24 kW in total.
- (c) Minimum current ⇔ pf = 1 ⇔ cancel all Q. Each C supplies 18 kVAR at 480 V: C = Q/(ωV²) = 18000/(377 × 480²) = 207.2 µF ✔. After correction, I_L = √3·(24000/480) = 86.6 A.
