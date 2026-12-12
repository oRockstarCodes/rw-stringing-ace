# COE 328 Ch 8: Synchronous Sequential Circuits — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/coe-328/ch08-synchronous-sequential-circuits.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

## Concept 1: State diagrams (the sequence detector) — ✅ merged into wiki

Merged: the "1 moves forward, 0 resets" pattern. The rest was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A state machine is a sequential circuit described by a finite set of states. State = what it remembers. Detector: z = 1 after two or more consecutive 1s. A (nothing), B (one 1), C (two or more, z = 1). Moore: output depends only on the state. Shown with an interactive state diagram.

### Check question
Start in A. w at six edges = 1 0 1 1 1 0. Give the state and z after each edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** B 0, A 0, B 0, C 1, C 1, A 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 2: State table and state assignment — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- State table: one row per present state, columns for next state at w = 0 and w = 1, and z. State assignment: binary codes A = 00, B = 01, C = 10; 11 unused and marked don't care. y = present state, Y = next state. Shown with step-by-step slides.

### Check question
(a) How many flip-flops for a 6-state machine, and how many codes go unused? (b) With y2y1 = 01 and w = 1, what is Y2Y1 and which state is that?

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) 3, 2 unused b) 10, state C
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 3: Deriving the logic — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- With D flip-flops D = next state. K-map each of Y1, Y2, z from the assigned table, using 11 as don't care: Y1 = w y1' y2', Y2 = w y1 + w y2, z = y2. Shown with step-by-step slides ending in the circuit.

### Check question
Using those equations, start at y2y1 = 00 with w = 1, 1, 0. Give y2y1 and z after each edge.

**Rocky's answer:** *(pending)*

**Rocky's answer:** 01 0, 10 1, 00 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 4: Mealy vs Moore — ✅ merged into wiki

Merged: past versus present, and why Moore needs to store both 1s. Rocky confirmed with "Yes, move on"; the check question has not been answered.

### Explanation given
- Moore: z depends on state only (drawn in the circle). Mealy: z depends on state and input (on the arrow, input/output), reacts in the same cycle, often fewer states. Mealy detector: A, B; z = w y. Shown side by side with an interactive widget.

### Check question
Both reset to A. w during cycles 1 to 5 = 1 1 0 1 1. Give Mealy z and Moore z in each cycle.

**Rocky's answer:** *(pending)*

### Rocky's question: "what does it mean by moore 3 states while mealy 2"
**Answer given:** it is the number of circles each diagram needs for the same job. Moore's z lives in the state, so it needs a separate C state for "z = 1". Mealy computes z from state plus input, so B with w = 1 already gives z = 1 and C is not needed. 3 states need 2 flip-flops, 2 states need 1.

### Rocky's question: "so moore z depends on what state its in while mealy z depends on what state its in plus what w got it into that state?"
**Answer given:** Moore part right. Mealy uses the w present right now (the one that will pick the next arrow), not the w that got it there; the earlier w is already summed up by the state.

### Rocky's question: "why does it need last 2 ws for moore instead of just the last w"
**Answer given:** the two comes from the detector's job (two 1s in a row), not from Moore itself. Both need two values: Moore takes both from stored history; Mealy takes one from history and one live from the input. Checking only the last w would fire after a single 1.

### Rocky's question: "can you create a slide for this"
**Answer given:** step-by-step slides with w = 0, 1, 1, 0 showing Moore storing both 1s before z rises, and Mealy using the stored first 1 plus the live second 1.

### Rocky's question: "so mealy sees whats going to happen while moore can only see what happened?"
**Answer given:** almost: Mealy sees what is happening now (plus what happened), not the future; Moore sees only what has already been clocked in.

## Concept 5: Serial adder — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- One full adder plus a flip-flop adds two numbers one bit per cycle, LSB first. State = carry (G = 0, H = 1). Mealy because s = a xor b xor y uses the current inputs. Y = ab + ay + by. Shown with step-by-step slides for 7 + 5.

### Check question
A = 0011, B = 0110. For each of 4 cycles give s and the carry stored, then the final sum.

**Rocky's answer:** *(pending)*

**Rocky's answer:** s: 1 0 0 1, c: 0 1 1 0
**Feedback:** all correct; sum read MSB first is 1001 = 9. Waiting for Rocky to confirm before marking understood.

## Concept 6a: Counter design with D flip-flops — ✅ merged into wiki

Merged: the XOR form of D0, D1, D2. Rocky confirmed with "Yes, move on".

### Explanation given
- 3-bit counter with enable w as a Moore machine: 8 states, code = count, so no output logic. D = next state. K-map results are the same as hold/toggle: D0 = y0 xor w, D1 = y1 xor w y0, D2 = y2 xor w y0 y1. Shown with an interactive table. J-K version comes next (6b).

### Check question
(a) State 101, w = 1: give D2 D1 D0. (b) State 111, w = 0: next state? (c) State 111, w = 1: next state?

**Rocky's answer:** *(pending)*

**Rocky's answer:** 110, 111, 000
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

## Concept 6b: Counter design with J-K flip-flops — ✅ merged into wiki

Merged: the "read the J-K table backwards" framing. The rest was already on the page. Rocky confirmed "Yes, that's clear".

### Explanation given
- Excitation table: 0 to 0: J=0 K=d; 0 to 1: J=1 K=d; 1 to 0: J=d K=1; 1 to 1: J=d K=0. K-maps give J0=K0=w, J1=K1=w y0, J2=K2=w y0 y1, so each acts as a T flip-flop. Shown with step-by-step slides.

### Check question
(a) J and K needed for 0 to 1, and for 1 to 1? (b) State 011 with w = 1: J2, J1, J0 and next state?

**Rocky's answer:** *(pending)*

**Rocky's answer:** (a) J=1 K=d, J=d K=0 (b) 1 1 1, 100
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

### Practice question revisited
Re-asked: both reset to A, w = 1 1 0 1 1, give Mealy z and Moore z per cycle.

**Rocky's answer:** mealy 0 1 0 0 1, moore 0 0 1 0 0
**Feedback:** all correct.
