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

## Concept 1: Balanced voltages and sequence — 🟡 in progress (paused 2026-11-25: Rocky switched to Ch 14 before answering the check)

### Explanation given
- Three-phase = three sinusoidal sources, same frequency. **Balanced** = same magnitude V_p and 120° apart.
- Positive (abc): V_an = V_p∠0°, V_bn = V_p∠−120°, V_cn = V_p∠+120°. Negative (acb): b and c swap.
- Sequence = the order the peaks arrive. Set by the spin direction; decides motor direction; swapping any two wires reverses it.
- Balanced set sums to zero: 1 + (−½ − j√3/2) + (−½ + j√3/2) = 0. Real parts: 1 − ½ − ½ = 0; imaginary parts cancel.

### Check question
V_an = 120∠30° V, positive sequence, balanced. Find V_bn and V_cn. Then: what is V_bn if the sequence is negative?
(Expected: abc → V_bn = 120∠−90°, V_cn = 120∠150°; acb → V_bn = 120∠150°.)

---

## Concept 3: Y line voltage, √3 bigger and 30° ahead — 🟡 in progress (started 2026-12-01)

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
