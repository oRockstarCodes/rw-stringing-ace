# ELE 302 Ch 17: The Fourier Series — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/ele-302/ch17-fourier-series.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

Format reminder: intro block (about / goal / connects to) first, then a real rendered visual with a "what you're looking at" walkthrough, a variable table before any calculation, short numbered steps, one check question.

**Note (2026-12-06):** unlike Ch 15/16, the Ch 17 wiki page is already written (sections: trig series, symmetry, circuit response, power and rms; Examples 17.1–17.5). The concept plan follows that page. Ch 16 Concept 7 (state variables) is still paused, not merged.

## Concept plan (follows the wiki page)

1. The big idea: a periodic wave = DC + harmonics at n·ω₀; fundamental, harmonics, spectrum
2. Finding the coefficients: a₀ = average, a_n and b_n by integrals; why the integral "picks out" one harmonic (Example 17.1 sawtooth)
3. Amplitude-phase form: A_n, φ_n, the minus sign and the quadrant; the spectrum
4. Symmetry: even → cosines only, odd → sines only; subtract the DC first (Example 17.2)
5. Circuit response: one phasor problem per harmonic, Z changes with n, add in time (Examples 17.3, 17.4)
6. Average power and rms: harmonics never trade power (Example 17.5)

---

## Review question (2026-12-09): using v_s to get v_o — 🟡 in progress
Concept 5 territory (already merged). Asked after the chapter was complete.

### Rocky's question
"can you explain how to use Vs to get vo in fourier series"

### Explanation given
- Idea: v_s's series is a stack of sources in series (DC + one sinusoid per harmonic). Linear circuit → superposition: push each term through the circuit on its own, then add the outputs in time.
- Recipe: (1) read the DC term, ω₀ and the nth term off v_s. (2) find H(jnω₀) = V_o/V_s with n as a letter (Z_L = jnω₀L, Z_C = 1/(jnω₀C)). (3) DC: L short, C open (or H at n = 0). (4) harmonic n: source term → phasor (sin → ∠−90°), multiply by H (magnitudes multiply, angles add). (5) each output phasor → cos at its own nω₀, add with DC.
- Fresh worked example: v_s = 2 + Σ_odd (4/(nπ)) sin nt (ω₀ = 1), R = 1 Ω in series, L = 1 H, output across R. H = 1/(1 + jn) → 1/√(1 + n²) ∠ −tan⁻¹n. DC: L short → v_o = 2. n = 1: 1.273∠−90° × 0.7071∠−45° = 0.900∠−135°. n = 3: 0.4244∠−90° × 0.3162∠−71.57° = 0.1342∠−161.57°. General: V_o,n = 4/(nπ√(1 + n²)) ∠(−90° − tan⁻¹n). v_o = 2 + 0.900cos(t − 135°) + 0.134cos(3t − 161.57°) + …

### Check question
Same source, output across L instead of R. (a) DC output. (b) H(jn), magnitude and angle. (c) n = 1 output phasor. (d) First two terms of v_o.
**Rocky's answer (a):** 0 V, L is a short at DC. ✔
- Feedback: a short has no voltage across it, so all 2 V drops on R and none reaches the output. Same as plugging n = 0 into H = jn/(1 + jn) → 0. The output across L is a high-pass: it blocks the average. (b)–(d) pending.

**Rocky's answer (b):** H = jn/(1 + jn), |H| = n/√(1 + n²), ∠H = 90° − tan⁻¹n. ✔ All three.
- Working: divider Z_L/(R + Z_L) = jn/(1 + jn). Top jn = n∠90° (straight up); bottom √(1 + n²)∠tan⁻¹n. Divide magnitudes, subtract angles.
- Ends check: n = 0 → |H| = 0 (matches (a)); n → ∞ → |H| → 1, ∠H → 0° (high harmonics pass unchanged). (c), (d) pending.

**Rocky's answer (c):** 0.900∠−45°. ✔
- Working: n = 1 → |H| = 1/√2 = 0.7071, ∠H = 90° − 45° = 45°. 1.273 × 0.7071 = 0.900; −90° + 45° = −45°.
- Compared with the R-output example: same size (0.900) at n = 1, since |H_R| = |H_L| = 0.7071 there (the corner, R = ωL); the angles differ by 90° (−135° vs −45°) because V_L leads V_R by 90°. (d) pending.

**Rocky's question:** "what about power" (asked before (d))
- Same idea as the voltage: each harmonic delivers its own power, and different harmonics never trade power (Concept 6). So find the current at each harmonic, then add the powers.
- Current: I = V_s/(1 + jn), so |I_n| = |V_s,n|/√(1 + n²). DC: L short → I = 2/1 = 2 A.
- Power in R (peak amplitudes, so ½): DC 2²·1 = 4 W; n = 1: |I| = 1.273/√2 = 0.900 A → ½(0.900)²(1) = 0.405 W; n = 3: |I| = 0.4244/√10 = 0.1342 A → 0.0090 W; n = 5: |I| = 0.2546/√26 = 0.0499 A → 0.0012 W. Total ≈ 4.415 W.
- Power in L = 0 at every harmonic: V_L leads I by exactly 90°, cos 90° = 0 (and at DC V_L = 0). So the source delivers the same ≈ 4.415 W, all of it into R.
- Same fact as the voltage example: DC and the fundamental carry almost everything; harmonic n's share falls fast (input ∝ 1/n, and the RL cuts the current further).
- Rocky's (d) still pending.

**Rocky's question:** "so when is it 1/2, 3/2 and 1 coefficient for power"
- Rule: coefficient = (how many sinusoids are adding power) × (½ if amplitudes are peak, 1 if rms). DC always 1.
- Where ½ comes from: a sinusoid squared averages to half its peak squared (cos² averages to ½); same reason V_rms = V_m/√2, so V_rms·I_rms = ½V_m·I_m.
- Table: DC → 1·VI. One sinusoid: peak → ½V_mI_m cos θ; rms → 1·V I cos θ. Balanced three-phase (Ch 12): 3 phases × ½ → (3/2)V_mI_m cos θ with per-phase peaks; 3V_pI_p cos θ with per-phase rms (the wiki's form); √3V_LI_L cos θ with line rms. Fourier: DC term 1, each harmonic ½ (peak, as the series gives them); harmonics are different frequencies, so they don't combine into 3/2: each gets its own ½.
- Quick check: if a formula has the ½ (or 3/2), the amplitudes must be peak.
- Rocky: "Yes, makes sense." → ✅ Merged into the wiki: a "1, ½ or 3/2 in front of the power?" tip after the "Peak or rms?" warning in Average Power and RMS (rule, where ½ comes from, the DC / one sinusoid / three-phase / Fourier table, why Fourier never gives 3/2). The v_s → v_o question stays 🟡 until (d) is done.

(Answer key: (a) 0 V (L short). (b) jn/(1 + jn) → n/√(1 + n²) ∠(90° − tan⁻¹n). (c) 1.273∠−90° × 0.7071∠45° = 0.900∠−45°. (d) n = 3: |H| = 3/√10 = 0.9487, ∠H = 18.43° → 0.4244 × 0.9487 = 0.4026, −90° + 18.43° = −71.57°. v_o = 0.900cos(t − 45°) + 0.403cos(3t − 71.57°) + … V.)

---

## Concept 6: Average power and rms — ✅ merged into wiki
Merged into `ch17-fourier-series.md` Notes, "Average Power and RMS": one-line definition; bullets on one-sided harmonics delivering no power and the phase-difference order not mattering; a "What rms is" paragraph (equal-power DC value, square-mean-root, why square, sine = peak/√2, 170 V / 120 V outlet); a power-per-piece table for Example 17.5 (85% from DC + fundamental, 1/n² falloff); a "Practice: only matching harmonics deliver power" callout (the check question as a harmonic table, P = 28.49 W, V_rms = 11.83 V with n = 3 counting in rms only). Rocky said he understands (2026-12-06).

**Chapter complete (2026-12-06):** all six concepts merged.

### Rocky's question
"Yes, start it" (after Concept 5 was merged).

### Definition first
The average power of a periodic signal is the DC power plus each harmonic's own power, added up. The rms value comes from the same kind of sum.

### Intro given (About / Goal / Connects to)
- About: with many harmonics, v × i has cross terms between every pair (harmonic 1 of v × harmonic 3 of i, …). They all average to zero (Concept 2's sieve), so only matching pairs deliver power. Harmonics never trade power with each other.
- Goal: compute P = V_dc I_dc + Σ ½ V_n I_n cos(θ_n − φ_n) and V_rms = √(V_dc² + ½ Σ V_n²); know peak vs rms; handle harmonics present in only one of v, i.
- Connects to: AC power ½VI cos θ (single sinusoid), Concept 2 (different harmonics average to zero), Concept 3 (amplitudes A_n), Concept 5 (the currents come from the circuit response).

### Explanation given
- Variables: V_dc, I_dc; V_n, I_n (peak amplitudes of harmonic n); θ_n, φ_n (phases of v and i at harmonic n); P (W); V_rms (V).
- Formulas: P = V_dc I_dc + ½ Σ V_n I_n cos(θ_n − φ_n). V_rms = √(V_dc² + ½ Σ V_n²) = √(a₀² + ½ Σ (a_n² + b_n²)).
- Peak vs rms: the ½ assumes peak amplitudes. With rms values, drop the ½.
- A harmonic present in v but not in i (or vice versa) contributes nothing.
- Worked: Example 17.5: +3/−1 V square wave (T = 1) across 10 Ω. v = 1 + Σ_odd (8/(nπ)) sin 2πnt. Power per piece: DC 1²/10 = 0.1 W; n = 1: ½(8/π)²/10 = 0.324 W; n = 3: 0.036 W; n = 5: 0.013 W. Sum to n = 5: 0.473 W vs exact 0.5 W (V_rms = √5 from the time domain). Truncation always comes out low.
- Visual: power-per-harmonic bars and a running total approaching the exact 0.5 W line, with a slider for how many harmonics.

### Check question
v(t) = 10 + 8cos(t + 30°) + 4cos(3t − 20°) V and i(t) = 2 + 3cos(t − 15°) + 1cos(2t + 40°) A (same element).
(a) Which harmonics deliver power? (b) Power from each. (c) Total P. (d) V_rms.
**Rocky's answer (a):** DC and n = 1 only. ✔
- Feedback: n = 3 is only in v and n = 2 is only in i, so each pairs with a zero and delivers nothing. They still matter for the rms of whichever signal they're in (n = 3 counts in V_rms). (b)–(d) pending.

**Rocky's answer (b):** DC 20 W, n = 1 8.49 W. ✔
- Working: DC 10 × 2 = 20 W. n = 1: ½ · 8 · 3 · cos(30° − (−15°)) = 12 cos 45° = 8.49 W. The angle is the difference between v's and i's phases (45°); the cosine is even so the order doesn't matter. (c), (d) pending.

**Rocky's answer (c):** P = 28.49 W. ✔ 20 + 8.49 + 0 (n = 2) + 0 (n = 3). (d) pending.

**Rocky's answer (d):** V_rms = 11.83 V. ✔
- Working: √(10² + ½(8² + 4²)) = √(100 + 40) = √140 = 11.83 V. The n = 3 term (4 V) counts here even though it delivered no power: rms only looks at v itself, not at i.
- Full check question done. Asked if he understands Concept 6.

**Rocky's question:** "what is rms"
- Definition: rms = the DC voltage that would deliver the same average power to a resistor. "A 120 V rms outlet heats a heater the same as 120 V DC."
- Name, read backwards: Square the signal, take the Mean over one period, take the Root. V_rms = √((1/T)∫v² dt).
- Why square: power in a resistor is v²/R, so averaging v² averages the power. Squaring also makes negative parts count (a plain average of a sine is 0, but it clearly delivers power).
- Sine: V_rms = V_peak/√2 (v² = V²sin² averages to V²/2). That's where the ½ in the Fourier formula comes from: each harmonic contributes V_n²/2; cross terms average to 0; DC contributes V_dc².
- The +3/−1 square wave: v² = 9 then 1 → mean 5 → √5 = 2.236 V, while its plain average is 1 V.
- Visual: wave selector (sine, ±1 square, +3/−1 square, check-question v); v(t), v²(t), mean of v² (dashed), √mean as an equivalent DC line; readouts of plain average vs rms.
- Rocky: "i dont need a visual for everything, just tell me what rms is" → gave a short plain-text answer (equal-power DC value; square, mean, root; sine = peak/√2). Saved to memory: plain "what is X" questions get a short text answer, no widget.

(Answer key: (a) DC and n = 1 only (n = 2 is only in i, n = 3 only in v). (b) DC 10·2 = 20 W; n = 1: ½·8·3·cos(30° − (−15°)) = 12cos45° = 8.49 W. (c) 28.49 W. (d) √(100 + ½(64 + 16)) = √140 = 11.83 V.)

---

## Concept 5: Circuit response to a periodic source — ✅ merged into wiki
Merged into `ch17-fourier-series.md` Notes, "Circuit Response to a Periodic Source": one-line definition; step 1 now says how to read ω₀ (the number multiplying t in the n = 1 term, or 2π/T); a "harmonic step with numbers (n = 1)" callout after Example 17.3 (input phasor from the series, Z_L = j6.283, H top/bottom polar table → 0.782∠38.51°, multiply → 0.498∠−51.49°, the cancellations in the general result, shrink-and-rotate picture); a "Practice: RC low-pass with a square wave" callout after Example 17.4 (the check question: predict, DC, H, n = 1/3 table, v_o, how hard each harmonic is cut, charging/discharging picture). Rocky said he understands (2026-12-06).

### Rocky's question
"how many concepts are there" (6; 4 done) → "yes" (start Concept 5).

### Definition first
To find a circuit's response to a periodic (non-sinusoidal) source: treat each term of the source's Fourier series as its own source, solve each one with phasors, convert each answer back to time, and add.

### Intro given (About / Goal / Connects to)
- About: phasors only handle one frequency at a time. The Fourier series turns the source into DC + one sinusoid per harmonic; superposition (linear circuit) lets you solve each alone and add. The catch: Z_L and Z_C change from harmonic to harmonic.
- Goal: find H(jnω₀) once with n as a letter, get the DC response, push each harmonic's phasor through H, convert back, add.
- Connects to: Ch 14 H(jω) and "sine in, sine out"; Concept 3 (each harmonic as a phasor, sin → ∠−90°); Ch 16 superposition; DC steady state (L short, C open).

### Explanation given
- Variables: n, ω_n = nω₀, Z_L = jnω₀L, Z_C = 1/(jnω₀C), H(jnω₀) = output/input phasor at harmonic n, V_s,n (input phasor of harmonic n), V_o,n = H·V_s,n.
- Steps: (1) source series, note ω₀. (2) H with n as a letter. (3) predict with DC and n → ∞ (shorts/opens). (4) DC term: L short, C open. (5) each harmonic: phasor × H. (6) back to cos(nω₀t + angle) and add in time.
- Never add phasors from different harmonics: each only means something with its own frequency attached.
- Worked: Example 17.3 RL, R = 5, L = 2, output across L, v_s = 1/2 + (2/π)Σ_odd (1/n) sin nπt. H = j2nπ/(5 + j2nπ) (high-pass). DC → 0. Harmonic n: V_o = 4/√(25 + 4n²π²) ∠ −tan⁻¹(2nπ/5). v_o = 0.498cos(πt − 51.49°) + 0.205cos(3πt − 75.14°) + 0.126cos(5πt − 80.96°) + …
- Visual: circuit sketch; input square wave vs output; per-harmonic table of |H|, ∠H, in/out amplitude; input vs output spectrum; sliders for L and number of harmonics.

### Check question
RC low-pass: R = 1 Ω in series, C = 1 F to ground, output across C. Source = the 0–4 V square wave from Concept 2: v_s = 2 + (8/π)Σ_odd (1/n) sin nπt (ω₀ = π).
(a) Predict: what happens at DC and at high n? Low- or high-pass? (b) DC output. (c) H(jnπ): magnitude and angle. (d) Output terms for n = 1 and n = 3, numerically. (e) v_o(t), first three terms.
**Rocky's question:** "can you explain in more detail how you did step 5"
- 5a: source term → phasor: (2/(nπ)) sin nπt = (2/(nπ)) cos(nπt − 90°) → (2/(nπ))∠−90°.
- 5b: H to polar. Top j2nπ = 2nπ∠90° (purely imaginary, points straight up). Bottom 5 + j2nπ = √(25 + 4n²π²) ∠ tan⁻¹(2nπ/5). Divide: magnitudes divide, angles subtract → |H| = 2nπ/√(25 + 4n²π²), ∠H = 90° − tan⁻¹(2nπ/5).
- 5c: multiply phasors: magnitudes multiply (2nπ · 2/(nπ) = 4, nπ cancels → 4/√(25 + 4n²π²)), angles add (90° − tan⁻¹(…) − 90° = −tan⁻¹(2nπ/5)).
- 5d: numbers. n = 1: √(25 + 39.48) = 8.03 → 0.498; tan⁻¹(1.257) = 51.49° → 0.498∠−51.49°. n = 3: √(25 + 355.3) = 19.50 → 0.205; tan⁻¹(3.770) = 75.14° → 0.205∠−75.14°.
- Picture: H scales the input phasor by |H| and rotates it by ∠H.
- Visual: phasor diagram with n slider: input phasor (down), H (scaled, first quadrant), output = input rotated by ∠H and shrunk by |H|.

**Rocky's follow-up:** "how did you get you input phasor and H values though"
- Redid both with numbers for n = 1 instead of symbols.
- Input: read off the given source series. The nth term's coefficient is (2/π)·(1/n) = 2/(nπ) (it's the 0–1 V square wave's b_n from Concepts 1–2). n = 1: 0.637 sin πt → sin = cos(− 90°) → 0.637∠−90°.
- H: (1) harmonic's frequency ω = nω₀ = π rad/s. (2) Z_L = jωL = j·π·2 = j6.283 Ω, Z_R = 5 Ω. (3) Output across L → voltage divider H = Z_L/(R + Z_L) = j6.283/(5 + j6.283). (4) Polar: top 6.283∠90°; bottom √(25 + 39.48) = 8.03 ∠ tan⁻¹(6.283/5) = 51.49°. H = 0.782∠38.51°.
- Then output = 0.637 × 0.782 = 0.498, angle −90° + 38.51° = −51.49°.
- Visual: the phasor-domain circuit at n = 1 (5 Ω, j6.283 Ω, source 0.637∠−90°) with the divider marked.
- Rocky: "Yes, makes sense." Check question not started yet.

**Rocky (formatting):** screenshot of raw LaTeX (`\sum_{n\ \text{odd}}` inline) + "can you make sure you write your equations properly, theres been multiple times i see this" → saved memory feedback-chat-math-rendering: display math for sums/fractions, no `\ ` in chat math. Re-posted the check question.

**Rocky's answer (a):** low-pass, C open at DC so v_o = v_s. ✔ (DC half.)
- Filled in the high-n half he didn't state: Z_C = 1/(jnπC) → 0 as n grows, C acts as a short across the output → v_o → 0. Passes DC, blocks high harmonics → low-pass ✔. Consequence: output keeps the 2 V average, loses the sharp edges (rounded, smoothed wave). (b)–(e) pending.

**Rocky's answer (b):** DC output = 2 V. ✔ C open → no current → no drop across R → v_o = DC input = 2 V. (Equivalently H(0) = 1.) (c)–(e) pending.

**Rocky's question:** "how do you get w0 in this scenerio"
- Two ways, same answer π rad/s. (1) From the series: the general term is sin(nω₀t); here it's sin(nπt), so match → ω₀ = π (the n = 1 term is sin πt; the number multiplying t in the fundamental). (2) From the wave: the 0–4 V square wave repeats every T = 2 s (4 V for 0–1 s, 0 V for 1–2 s) → ω₀ = 2π/T = π.
- Then each harmonic's frequency for the impedances: ω = nω₀ = nπ → n = 1: π, n = 3: 3π, and Z_C = 1/(jnπ) with C = 1.
- Rocky: "Yes, makes sense." (c)–(e) still open.

**Rocky's answer (c):** H = 1/(1 + jnπ). ✔ (rectangular form)
- Working: (1/(jnπ))/(1 + 1/(jnπ)), × jnπ top and bottom → 1/(jnπ + 1).
- Filled in the polar form he didn't give: top 1∠0°, bottom √(1 + n²π²) ∠ tan⁻¹(nπ) → |H| = 1/√(1 + n²π²), ∠H = −tan⁻¹(nπ). Ends check: n = 0 → 1∠0° (DC passes); large n → |H| → 0, ∠H → −90°. (d), (e) pending.

**Rocky's answer (d):** n = 1: 0.772∠−162.34°, n = 3: 0.0896∠−173.94°. ✔ Both.
- Working: n = 1: |H| = 1/√(1 + π²) = 1/3.297 = 0.3033, ∠H = −tan⁻¹(π) = −72.34°; input (8/π)∠−90° = 2.546∠−90° → 0.772∠−162.34°. n = 3: |H| = 1/√(1 + 9π²) = 1/9.478 = 0.1055, ∠H = −tan⁻¹(3π) = −83.94°; input (8/(3π))∠−90° = 0.849∠−90° → 0.0896∠−173.94°.
- Low-pass at work: input ratio n=3/n=1 is 1/3, output ratio is 0.0896/0.772 ≈ 0.116; the 3rd harmonic got cut about 3× more than the fundamental. (e) pending.

**Rocky's answer (e):** v_o = 2 + 0.772cos(πt − 162.34°) + 0.0896cos(3πt − 173.94°). ✔ (+ … V)
- Each phasor converted to its own frequency's cosine, DC added: phasors from different harmonics never added together ✔.
- Visual: input square wave vs output (DC + n = 1 + n = 3, and with many harmonics) → a smoothed, nearly triangular wave around 2 V: the RC charging and discharging.
- Full check question done. Asked if he understands Concept 5.

(Answer key: (a) C open at DC → v_o = v_s; C short at high n → v_o → 0; low-pass. (b) 2 V. (c) H = 1/(1 + jnπ) → 1/√(1 + n²π²) ∠ −tan⁻¹(nπ). (d) n = 1: |H| = 0.3033, ∠ −72.34°; input 2.546∠−90° → 0.772∠−162.34°. n = 3: |H| = 0.1055, ∠ −83.94°; input 0.849∠−90° → 0.0896∠−173.94°. (e) v_o ≈ 2 + 0.772cos(πt − 162.34°) + 0.0896cos(3πt − 173.94°) + … V.)

---

## Concept 4: Symmetry — ✅ merged into wiki
Merged into `ch17-fourier-series.md` Notes, "Symmetry": the even/odd × cos/sin product table with the left-cancels-right and 4/T explanation, a warning "Symmetry depends on where you put t = 0" (shifting changes φ_n, never A_n; the 0–4 V square wave odd vs even after a 1 s shift), and a "Practice: even pulse wave" callout after Example 17.2 (the check question, the sin(nπ/2) quarter-cycle pattern, a_n table, the series, the link to the shifted 0–1 V square wave). The definition, picture tests and "subtract the DC first" tip were already there. Rocky said he understands (2026-12-06).

### Rocky's question
"Yes, start it" (after Concept 3 was merged).

### Definition first
A wave is even if it's a mirror image across the vertical axis, f(−t) = f(t). It's odd if spinning it 180° about the origin lands it on itself, f(−t) = −f(t). Spotting either tells you which coefficients are zero before you integrate.

### Intro given (About / Goal / Connects to)
- About: cos is even, sin is odd. An even wave can't contain any sine; an odd wave can't contain any cosine (or DC). Halves the work.
- Goal: test a wave for even/odd (after removing the DC), say which coefficients vanish, and use the half-period formulas 4/T ∫₀^{T/2}.
- Connects to: Concept 2 (the integrals), the 0–4 V square wave (minus DC was odd → a_n = 0), Concept 3 (all-sine → φ = ±90°, all-cosine → φ = 0° or 180°).

### Explanation given
- Tests: even = fold along the vertical axis, halves match. Odd = rotate 180° about the origin, lands on itself (or: reflect across the vertical axis, then flip upside down).
- Why: even × odd = odd, and an odd function integrates to 0 over −T/2…T/2 (left area cancels right). Even wave × sin = odd → b_n = 0. Odd wave × cos = odd → a_n = 0, and an odd wave's average is 0 → a₀ = 0. The surviving integral (even × even or odd × odd = even) is twice the half-range one: (2/T)·2∫₀^{T/2} = (4/T)∫₀^{T/2}.
- Subtract the DC first: DC is even, so a wave with an offset can't be odd. Remove a₀, then test.
- Where t = 0 sits matters: shifting the wave in time can turn even into odd or neither (the same square wave can be either). Symmetry depends on the choice of origin.
- Worked: Example 17.2 odd pulse wave (T = 4, +1 on 0–1, −1 on −1–0): odd → a₀ = a_n = 0; b_n = (4/4)∫₀¹ sin(nπt/2) dt = (2/(nπ))(1 − cos(nπ/2)); b₁ = b₂ = 0.637, b₃ = 0.212, b₄ = 0.
- Visual: wave selector + time-shift slider + "remove DC" toggle; overlays the mirror image f(−t) and the rotated −f(−t) on the wave; verdict even/odd/neither and which coefficients vanish.

### Check question
Even pulse wave, T = 4 s: f = 1 for −1 < t < 1, f = 0 for 1 < |t| < 2.
(a) Even, odd or neither? Which coefficients are zero? (b) a₀. (c) a_n with the half-period formula. (d) a₁ to a₄.
**Rocky's answer (a):** even, so b_n = 0. ✔
- Feedback: the pulse is centred on t = 0, so folding along the vertical axis matches (f(−t) = f(t)). Even → no sines. a₀ and a_n are both still possible (DC is even, cosines are even). Not odd: its average is 1/2, not 0, and even with the DC removed (+1/2 / −1/2) it stays even. (b)–(d) pending.

**Rocky's answer (b):** a₀ = 1/2. ✔
- Feedback: area over one period = 1 × (width 2, from −1 to 1) = 2; ÷ T = 4 → 1/2. On for half the period → average 1/2. (c), (d) pending.

**Rocky's answer (c):** a_n = (2/(nπ)) sin(nπ/2). ✔
- Working: ω₀ = 2π/4 = π/2. a_n = (4/4)∫₀¹ 1·cos(nπt/2) dt (the 1 < t < 2 piece is 0, dropped) = [sin(nπt/2)/(nπ/2)]₀¹ = (2/(nπ)) sin(nπ/2). Upper limit nπ/2 is a quarter-period angle, so neither sin nπ = 0 nor (−1)^n applies; sin(nπ/2) cycles 1, 0, −1, 0. (d) pending.

**Rocky's answer (d):** 2/π, 0, −2/(3π), 0. ✔
- Decimals 0.637, 0, −0.212, 0. Series: f = 1/2 + (2/π)[cos(πt/2) − (1/3)cos(3πt/2) + (1/5)cos(5πt/2) − …]: odd harmonics only, alternating signs. Negative a₃ → φ₃ = 180° (Concept 3: phasor −0.212 points left).
- Link: this is a 0–1 V, 50% square wave, just with t = 0 at the pulse's centre. Same amplitudes 2/(nπ) (odd n) as any 0–1 square wave; only the phases changed. Shifting a wave in time changes φ_n, never A_n, and can turn sines into cosines (here: odd-after-DC → even).
- Full check question done. Asked if he understands Concept 4.

(Answer key: even (mirror across vertical axis) → b_n = 0; a₀ = 2/4 = 1/2; ω₀ = π/2; a_n = (4/4)∫₀¹ cos(nπt/2) dt = (2/(nπ)) sin(nπ/2); a₁ = 2/π = 0.637, a₂ = 0, a₃ = −2/(3π) = −0.212, a₄ = 0.)

---

## Concept 3: Amplitude-phase form — ✅ merged into wiki
Merged into `ch17-fourier-series.md` Notes, "Amplitude-phase form": the one-line definition (one shifted cosine per harmonic), "Why the phasor is a_n − jb_n" (cos → 1, sin → −j; rectangular-to-polar), a six-step recipe ending with the expand check (a = A cos φ, b = −A sin φ), "Why the calculator gets it wrong" with the a > 0 / a < 0 / a = 0 table, and a "Converting" example callout (the check question's two cases plus the 0–4 V square wave, the 53.13° trap, the 3-4-5 expand check). Rocky said he understands (2026-12-06).

### Rocky's question
"Yes, start it" (after the "what is a Fourier series" detour was merged).

### Definition first
Amplitude-phase form is the same Fourier series written with one shifted cosine per harmonic, A_n cos(nω₀t + φ_n), instead of a cosine plus a sine.

### Intro given (About / Goal / Connects to)
- About: each harmonic has a cos part a_n and a sin part b_n. Together they're one sinusoid at nω₀ (the a/b slider from Concept 2). Amplitude-phase form says directly how big it is (A_n) and how far it's shifted (φ_n).
- Goal: convert (a_n, b_n) → (A_n, φ_n) with the right sign and quadrant; read the spectrum (A_n vs n).
- Connects to: Concept 2's a/b slider, phasors (rectangular → polar), Concept 5 (each harmonic becomes one phasor to push through the circuit).

### Explanation given
- Variables: a_n, b_n (from Concept 2), A_n (size of harmonic n, peak, V), φ_n (phase shift, degrees), the phasor a_n − jb_n.
- Formulas: A_n = √(a_n² + b_n²); φ_n = −tan⁻¹(b_n/a_n), placed in the right quadrant = the angle of a_n − jb_n.
- Why a_n − jb_n: cos x ↔ 1∠0° = 1, sin x = cos(x − 90°) ↔ 1∠−90° = −j. So a cos x + b sin x ↔ a − jb. Polar form of that phasor = A∠φ. The minus sign comes from sin being −j.
- Quadrant trap: calculator tan⁻¹ only gives −90° to 90°. Sketch the point (a, −b) and read the angle.
- Worked: sawtooth a_n = 0, b_n = −10/(nπ) → phasor 0 + j10/(nπ) → A_n = 10/(nπ), φ_n = +90° → v = 5 + Σ (10/(nπ)) cos(2πnt + 90°). Square wave 0–4 V: a_n = 0, b_n = 8/(nπ) → phasor −j8/(nπ) → φ = −90°.
- Spectrum: plot A_n vs n (amplitude spectrum), φ_n vs n (phase spectrum).
- Visual: sliders for a and b; phasor plane with the point a − jb and its angle; time plot of a cos + b sin overlaid with A cos(x + φ); readouts of A, correct φ, and the naive calculator answer with a mismatch warning.

### Check question
(a) a₁ = −3, b₁ = 4: find A₁ and φ₁ and write the term as A cos(ω₀t + φ). (b) a₂ = 2, b₂ = 2: same. (c) For (a), what does a calculator's −tan⁻¹(b/a) give, and why is it wrong?
**Rocky's answer (a):** A = 5, φ = −126.87°. ✔ Quadrant right.
- Filled in the term he didn't write: 5cos(ω₀t − 126.87°). Phasor −3 − j4 → third quadrant (left, down); reference angle tan⁻¹(4/3) = 53.13° → −180° + 53.13° = −126.87°. Check by expanding: 5[cos126.87° cos x + sin126.87° sin x] = 5[−0.6 cos x + 0.8 sin x] = −3cos x + 4 sin x ✔. (b), (c) pending.

**Rocky's question:** "how do you expland it"
- Purpose: expanding turns A cos(x + φ) back into a cos x + b sin x, so you can check you get the original a and b.
- Identity: cos(x − B) = cos x cos B + sin x sin B (angle-difference formula). Here B = 126.87°.
- cos 126.87° = −0.6, sin 126.87° = 0.8: the angle's point on the unit circle is (−0.6, 0.8), from the 3-4-5 triangle (−3/5, 4/5). Calculator works too.
- Substitute: cos x(−0.6) + sin x(0.8); ×5 → −3 cos x + 4 sin x = a₁ = −3, b₁ = 4 ✔.
- Shortcut: A cos φ = a and −A sin φ = b. 5cos(−126.87°) = −3 ✔, −5sin(−126.87°) = 4 ✔.
- Visual: unit circle with the 126.87° point and its coordinates (−0.6, 0.8) and the 3-4-5 triangle.
- Rocky: "Yes, makes sense." (b), (c) still open.

**Rocky's answer (b):** A = 2.83, φ = −45°. ✔
- Feedback: phasor 2 − j2 → fourth quadrant (right, down) → −45°. A = √8 = 2√2 = 2.83. Term (filled in): 2.83cos(2ω₀t − 45°) (n = 2, so 2ω₀t). Here the calculator's −tan⁻¹(2/2) = −45° is right, because a > 0. Expand check: 2.83[cos45° cos x + sin45° sin x] = 2cos x + 2 sin x ✔. (c) pending.

**Rocky's answer (c):** 53.13°, wrong quadrant since a is negative. ✔
- Feedback: −tan⁻¹(4/(−3)) = −(−53.13°) = +53.13°. That's the angle of 3 + j4 (first quadrant), exactly opposite the true phasor −3 − j4. The calculator only sees the ratio b/a; flipping both signs gives the same ratio, so it can't tell the two apart and always answers as if a > 0. Rule: a > 0 → calculator is right; a < 0 → add or subtract 180°; a = 0 → ±90° from the sign of −b.
- Full check question done. Asked if he understands Concept 3.

(Answer key: (a) phasor −3 − j4 → A = 5, φ = −126.87° (third quadrant) → 5cos(ω₀t − 126.87°). Check: 5[cos126.87° cos x + sin126.87° sin x] = −3cos x + 4 sin x ✔. (b) 2 − j2 → A = 2.83, φ = −45° → 2.83cos(2ω₀t − 45°). (c) −tan⁻¹(4/−3) = −(−53.13°) = +53.13°, which points to (3, 4)... i.e. the phasor 3 + j4 (first quadrant), 180° off: the calculator can't tell (−3, −4) from (3, 4).)

---

## Concept 2: Finding the coefficients — ✅ merged into wiki
Merged into `ch17-fourier-series.md` Notes, "Finding the coefficients": a "What the coefficients are" table (a₀, a_n, b_n) with bullets on the subscript = which harmonic, a_n as a formula that produces a list (sawtooth b₁, b₂, b₃), and why each harmonic needs both cos and sin (time shift); "a₀ needs no 2" added to "Why these formulas work"; a "sieve on a wave you already know" example callout (known mix, term-by-term averages, sum/difference frequency rule); a "Practice: a 0 to 4 V square wave" callout after Example 17.1 (the check question, odd-wave hint, scaling rule). Rocky said he understands (2026-12-06).

**Post-merge question (2026-12-06):** "how do you manually find the coefficient though" (asked after the merge, before Concept 3)
- Gave a full by-hand walkthrough on the 0–4 V square wave with every step written out: (1) T, ω₀ from the graph; (2) write f piece by piece, drop the zero pieces; (3) set up each integral with ω₀ = π substituted; (4) antiderivative (∫sin ax = −cos ax/a, ∫cos ax = sin ax/a, with a = nπ); (5) plug in limits; (6) simplify with cos 0 = 1, sin 0 = 0, sin nπ = 0, cos nπ = (−1)^n (table of n, cos nπ); (7) split odd/even; (8) write the series.
- Then a harder one by hand, the sawtooth (f = 10t needs integration by parts), b_n step by step.
- Visual: the square wave with the two pieces shaded, and the integrand f · sin nπt for a chosen n.
- Rocky: "Yes, do the sawtooth."
- Sawtooth by hand (v = 10t, 0 < t < 1, T = 1, ω₀ = 2π, a = 2πn): a₀ = ∫₀¹ 10t dt = 5. b_n = 2∫₀¹ 10t sin at dt; parts u = t, dv = sin at dt → ∫ t sin at dt = −t cos at/a + sin at/a². At t = 1: −cos 2πn/(2πn) + 0 = −1/(2πn); at t = 0: 0. → b_n = 20 · (−1/(2πn)) = −10/(nπ). a_n: ∫ t cos at dt = t sin at/a + cos at/a² → [0 + 1/a²] − [0 + 1/a²] = 0.
- Key difference from the square wave: the limit here is a full period of 2πn, so cos 2πn = 1 for every n (not (−1)^n), and no odd/even split: every harmonic is present.
- Sign of b_n: v − 5 starts at −5 and rises, below average in the first half → its first harmonic is −sin (dips first). Visual: v − 5 against b₁ sin 2πt = −3.18 sin 2πt, and the integrand 10t sin 2πnt area for a chosen n.
- Rocky: "Yes, makes sense." → Merged into the wiki: "Why b_n is negative" paragraph in Example 17.1, and a tip after the 0–4 V practice callout ("Where the limits land decides the simplification": half period → (−1)^n / odd-only, full period → cos 2πn = 1 / no split; drop zero pieces; ramp → parts with u = t). The square-wave steps were already in the practice callout.

### Rocky's question
"Yes, start it" (after Concept 1 was merged).

### Intro given (About / Goal / Connects to)
- About: Concept 1 read amplitudes off a series someone handed you. Usually you're handed the wave (a graph) and must find the series: a₀, a_n, b_n. Each is an average over one period.
- Goal: compute a₀ (average), a_n and b_n (integrals) for a piecewise wave, and understand why multiplying by cos nω₀t and averaging "picks out" one coefficient.
- Connects to: Concept 1 (what the coefficients mean), average value from DC/AC circuits, Calc integration (by parts, sin nπ = 0, cos nπ = (−1)^n).

### Explanation given
- Variables: f(t) (the wave), T, ω₀ = 2π/T, a₀ (average, V), a_n (cosine amount at nω₀, V), b_n (sine amount at nω₀, V), n.
- Formulas: a₀ = (1/T)∫f dt; a_n = (2/T)∫f cos nω₀t dt; b_n = (2/T)∫f sin nω₀t dt, over any full period.
- Why it works ("the sieve"): multiply f by the test wave cos kω₀t and average over one period. Every term at a different frequency (and every sine × cosine) averages to zero: the product's positive and negative areas cancel. Only the matching term survives: a_k cos²kω₀t, whose average is a_k/2. The 2 in 2/T undoes the ½.
- a₀ needs no 2: the DC term times 1 averages to a₀ itself.
- Worked: Example 17.1 sawtooth (10t on 0 < t < 1, T = 1, ω₀ = 2π): a₀ = 5, a_n = 0, b_n = −10/(nπ). Pointed to the wiki for the by-parts steps; focus on reading the result (a₀ = halfway value, b_n < 0, size ∝ 1/n).
- Visual: wave selector (known mix 1 + 2cos2πt + 1.5sin4πt + 0.8cos6πt, or the sawtooth), test-wave selector (cos/sin, k = 1–4), plots of f, the test wave, and the product with shaded +/− area; readout of the average × 2 = the coefficient.

### Check question
Square wave, T = 2 s: f(t) = 4 for 0 < t < 1, 0 for 1 < t < 2.
(a) ω₀. (b) a₀. (c) a_n. (d) b_n (simplify for odd and even n). (e) Compare with Concept 1's 0–1 V square wave: what's the relationship?
**Rocky's question:** "how are you getting the values of the known mix"
- Two parts. (1) The mix itself was made up on purpose (1 + 2cos2πt + 1.5sin4πt + 0.8cos6πt) so the right answers are known in advance and the method can be tested against them. (2) The widget computes each coefficient numerically: it samples the product f × test wave at 1000 points across one period, averages them (= (1/T)∫), then doubles it.
- By hand, cos k = 1: multiply each term of f by cos2πt and average term by term. 1·cos2πt → 0; 2cos²2πt = 1 + cos4πt → 1; 1.5sin4πt·cos2πt = 0.75(sin6πt + sin2πt) → 0; 0.8cos6πt·cos2πt = 0.4(cos8πt + cos4πt) → 0. Total average = 1 → ×2 → a₁ = 2 ✔.
- Product-to-sum is why: every mismatched product turns into pure sinusoids (average 0); only cos² leaves a constant ½.
- Visual: four mini-plots, one per term × cos2πt, with shaded areas and each term's average, adding to 1.

**Rocky's follow-up:** "how are you getting htese terms though" (the product-to-sum rewrites in the table)
- From the angle-addition formulas. cos(A ± B) = cosA cosB ∓ sinA sinB → add the two: cosA cosB = ½[cos(A − B) + cos(A + B)]. sin(A ± B) = sinA cosB ± cosA sinB → add: sinA cosB = ½[sin(A + B) + sin(A − B)].
- Applied row by row: cos²2πt (A = B) = ½[cos 0 + cos4πt] = ½ + ½cos4πt → ×2 = 1 + cos4πt. sin4πt cos2πt = ½[sin6πt + sin2πt] → ×1.5. cos6πt cos2πt = ½[cos4πt + cos8πt] → ×0.8.
- The pattern that matters: multiplying frequencies a and b gives a sum frequency (a + b) and a difference frequency (a − b). Both average to zero unless a − b = 0, i.e. the frequencies match, then cos 0 = 1 is a constant. That constant is the only thing that survives averaging → the sieve.
- Visual: pick harmonics m (from f) and k (test wave), cos/sin; shows the product = ½(difference wave) + ½(sum wave), with the difference wave flattening to a constant when m = k.

**Rocky:** "no but its ok, go back to the concept" → the product-to-sum explanation didn't land; he chose to move on. Open thread: if it comes up again, try a different angle (e.g. numerically: tabulate cos2πt · cos4πt at a few points and show they cancel, or just "different harmonics average to zero" as a fact to use). Not needed to compute coefficients: you integrate f directly.

**Rocky's answer (a)/(b):** ω₀ = π, a₀ = 2. ✔ Both.
- Feedback: ω₀ = 2π/2 = π rad/s. a₀ = area ÷ T = (4 × 1)/2 = 2: on at 4 V for half the time → average 2 V. (c)–(e) pending, at his pace.

**Rocky's answer (c):** a_n = 0. ✔
- Working: a_n = (2/2)∫₀¹ 4cos nπt dt = 4[sin nπt/(nπ)]₀¹ = 4 sin nπ/(nπ) = 0 (sin nπ = 0 for every whole n).
- Why it makes sense: subtract the DC (2) and the wave is +2 / −2, which is odd (flipped through the origin), and odd waves have no cosines. Preview of Concept 4 (symmetry), so a_n = 0 could be spotted without integrating. (d), (e) pending.

**Rocky's question:** "what is a and b"
- a_n = how much cos nω₀t is in the wave; b_n = how much sin nω₀t. a₀ = the DC level (no 2, no partner b₀ since sin 0 = 0).
- Why two per harmonic: a harmonic in a real wave can be shifted by any amount in time. A cosine alone always peaks at t = 0, a sine alone always starts at 0 going up. A mix a cos + b sin at the same frequency is one sinusoid at that frequency, shifted somewhere in between. a and b together set its size and its shift (preview of Concept 3: A = √(a² + b²)).
- Tie to the check question: a_n = 0 → every harmonic is a pure sine; the square wave jumps up at t = 0 and sits above its average for the first half, like a sine.
- Visual: sliders for a and b at one frequency; a cos (orange), b sin (blue), sum (grey) with its peak marked; readout of the sum's amplitude √(a² + b²).

**Rocky's follow-up:** "so a is a cos while b is a sin. what does a_n represent though"
- Yes ✔ (a goes with cos, b with sin). The subscript n says which harmonic: a_1 is the number in front of cos ω₀t, a_2 in front of cos 2ω₀t, a_3 in front of cos 3ω₀t, … So a_n isn't one number, it's a list, one per harmonic.
- When you integrate with n kept as a letter, you get a formula that produces the whole list at once: plug in n = 1, 2, 3, … Example: sawtooth b_n = −10/(nπ) → b_1 = −3.18, b_2 = −1.59, b_3 = −1.06, …, so the series is 5 − 3.18 sin2πt − 1.59 sin4πt − … Same idea for the known mix written as a table (a_1 = 2, b_2 = 1.5, a_3 = 0.8, everything else 0).
- That's why the answer to (c) is "a_n = 0": the formula gives 0 for every n, so the wave has no cosine terms at any harmonic.
- Rocky: "Yes, makes sense." (d), (e) still open.

**Rocky's answer (d):** b_n = 8/(nπ) odd, 0 even. ✔
- Working: b_n = (2/2)∫₀¹ 4 sin nπt dt = 4[−cos nπt/(nπ)]₀¹ = (4/(nπ))(1 − (−1)^n). Odd: 1 − (−1) = 2 → 8/(nπ). Even: 1 − 1 = 0.
- List: b_1 = 2.55, b_3 = 0.85, b_5 = 0.51. Full series: f = 2 + (8/π)Σ_odd (1/n) sin nπt. (e) pending.

**Rocky's answer (e):** 4× the 0–1 V square wave. ✔
- Feedback: a₀ 1/2 → 2, b_n 2/(nπ) → 8/(nπ). Each coefficient is an integral of f, so scaling f by 4 scales every integral by 4. Rule: scaling the wave scales every coefficient by the same factor. The shape (and T) decides which harmonics exist and their ratios; the height only sets the overall size. Shortcut: a known series can be rescaled instead of re-integrated (as the wiki's 17.1 notes-check does with the 1 V vs 10 V sawtooth).
- Full check question done. Asked if he understands Concept 2.

(Answer key: ω₀ = π; a₀ = 2; a_n = ∫₀¹ 4cos nπt dt = 4 sin nπ/(nπ) = 0; b_n = ∫₀¹ 4 sin nπt dt = 4(1 − (−1)^n)/(nπ) → 8/(nπ) odd, 0 even; it's 4× Concept 1's wave (1/2 → 2, 2/(nπ) → 8/(nπ)): scaling the wave scales every coefficient.)

---

## Concept 1: The big idea — DC + harmonics — ✅ merged into wiki
Merged into `ch17-fourier-series.md` Notes, "The Trigonometric Fourier Series": "Why only whole multiples of ω₀" (cycles line up at t = T, divide-by-ω₀ test), "More harmonics, sharper edges" (high harmonics make the jumps; odd-only is a property of the square wave, not a rule), a "Reading a series" example callout (the check question as a term / frequency / n / amplitude table), and two Common mistakes (reading n, minus sign or phase taken as amplitude). Rocky said he understands (2026-12-06).

**Post-merge question (2026-12-06, after Concept 2):** "what is a fourier series anyways, u havent even told me that"
- Fair: Concept 1 jumped into "DC + harmonics" and the widget without a plain one-line definition. Lesson: define the named thing in one sentence first, before its parts.
- Definition given: a Fourier series is a way of writing a repeating wave as a sum of a constant (DC) and sine/cosine waves at whole-number multiples of the wave's own frequency. It's the "recipe" for the wave: which sinusoids, how much of each.
- The formula with every part labelled: f(t) = a₀ + Σ (a_n cos nω₀t + b_n sin nω₀t): the wave = DC + (cos amount + sin amount) at each harmonic.
- Why we bother: circuits only know how to handle one sinusoid at a time (phasors). Fourier series lets you split any repeating source into sinusoids, solve each with phasors, and add the answers (superposition). That's the point of the chapter (Concept 5).
- Visual: "equation picture" square wave = DC + sine₁ + sine₃ + sine₅ + …, plus the split → solve each → add pipeline.
- Rocky: "Yes, makes sense." → Merged into the wiki Overview: the "recipe" framing and "finding the Fourier series = finding a₀, a_n, b_n" (the definition, the formula and the split/solve/add idea were already there).

### Rocky's question
"can we continue learning ele with the next chapter" (Ch 16 done except the paused Concept 7 → start Ch 17).

### Intro given (About / Goal / Connects to)
- About: every source so far was one pure sinusoid. Real periodic signals (square waves, sawtooths, rectifier output) aren't. The Fourier series says any periodic wave = a DC level + sinusoids at whole-number multiples of the wave's own frequency.
- Goal: given a periodic wave or its series, name T, ω₀, the DC term, the fundamental, which harmonics are present and how big each is.
- Connects to: Ch 14 "sine in, sine out" (a linear circuit never makes new frequencies, so it can handle each harmonic separately), phasors (each harmonic is one phasor problem), Ch 16 Concept 3 ("a step has all frequencies in it").

### Explanation given
- Variables: T (period, s), ω₀ = 2π/T (fundamental, rad/s), n (harmonic number, 1, 2, 3, …), a₀ (DC = average), nω₀ (nth harmonic's frequency), A_n (amplitude of harmonic n).
- Only multiples of ω₀ can appear: a sinusoid at nω₀ repeats every T/n, so it also repeats every T. Anything else (e.g. 1.5ω₀) wouldn't line up after one period, so the sum wouldn't be periodic with T.
- Worked: the 0–1 V square wave with T = 2 s (Example 17.3's source): v = 1/2 + (2/π)Σ_odd (1/n) sin nπt. ω₀ = π rad/s, DC = 1/2 (on half the time), only odd harmonics, amplitudes 2/(nπ) = 0.637, 0.212, 0.127, … shrinking like 1/n.
- More terms → sharper edges; the sharp jump needs the high harmonics. Overshoot ≈ 9% at the jump never goes away (Gibbs).
- Visual: slider for number of harmonics; faint individual harmonics, bold partial sum, dashed target square wave; amplitude spectrum bars.

### Check question
f(t) = 3 + 4 cos 10t + 2 sin 20t − cos(30t + 45°)
(a) ω₀ and T. (b) DC value. (c) Which harmonics are present (n = ?) and the amplitude of each. (d) Could a 15 rad/s term appear in this wave's series? Why or why not?
(Answer key: ω₀ = 10 rad/s, T = 2π/10 = 0.628 s; DC = 3; n = 1 amp 4, n = 2 amp 2, n = 3 amp 1; no: 15 isn't a whole multiple of 10, so it wouldn't repeat every T.)

**Rocky's answer:** ω₀ = 10, T = 0.628 s, DC = 3, n = 0, 1, 3, 5, no (15) "as it increases by w0 which is not a multiple of 15".
- (a) ✔, (b) ✔.
- (c) ✘: n = 1, 2, 3 (n = 0 is the DC term, fine to list but not a harmonic). Likely carried over the square wave's odd-only pattern. Each term's n = its frequency ÷ ω₀: 10/10 = 1, 20/10 = 2, 30/10 = 3. Which n are present depends on the wave; odd-only was a property of that square wave, not a rule. Amplitudes (not given): 4, 2, 1. sin vs cos, the minus sign and the 45° only change the phase, never the amplitude (amplitude = the size of the number in front, always positive).
- (d) right answer, reasoning reversed: it's that 15 isn't a whole-number multiple of ω₀ = 10 (15/10 = 1.5), not "ω₀ isn't a multiple of 15". Test: frequency ÷ ω₀ must be a whole number. At t = T a 15 rad/s sinusoid is 1.5 cycles in, so it doesn't line up.
