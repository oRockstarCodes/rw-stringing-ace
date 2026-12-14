# COE 328: Practice Final, Solutions

## Part A

1. 0→0: D=0, JK=0d, T=0. 0→1: D=1, JK=1d, T=1. 1→0: D=0, JK=d1, T=1. 1→1: D=1, JK=d0, T=0.
2. **4 flip-flops** (2^4 = 16 codes), **5 unused**.
3. Address = 3 + 2 = 5 bits, data = 3 next-state + 4 output bits. **32 × 7** (224 bits).
4. 4-to-16: **5** (1 + 4). 6-to-64: **21** (1 + 4 + 16).
5. The latch follows D the whole time the clock is 1; the flip-flop copies D only at the rising edge.
6. **Mealy**: z depends on the input w, not only on the state y.
7. 1011 → 0101 → 0010 → 0010 → **0101**.
8. 000, 100, 110, 111, 011, 001, then back to 000.
9. w2 is the highest active input: **y1 y0 = 10, z = 1**.
10. **S = R = 1**. Both outputs are forced to 0 (no longer complements), and if both inputs then drop together the final state is unpredictable.

## Q1. Comparator with LUTs

A > B when A1 beats B1, or the top bits are equal and A0 beats B0:
G = A1·B1' + (A1 XNOR B1)·A0·B0'

| LUT | Inputs | Stored bits (00,01,10,11) | Function |
| --- | --- | --- | --- |
| L1 | A1, B1 | 0 0 1 0 | A1·B1' |
| L2 | A1, B1 | 1 0 0 1 | XNOR |
| L3 | A0, B0 | 0 0 1 0 | A0·B0' |
| L4 | L2, L3 | 0 0 0 1 | AND |
| L5 | L1, L4 | 0 1 1 1 | OR, output **G** |
| L6 | A0, B0 | 1 0 0 1 | XNOR (part b) |
| L7 | L2, L6 | 0 0 0 1 | AND, output **E** |

```
(A1,B1) -> L1 ----------.
                         >-- L5 --> G
(A1,B1) -> L2 --.       /
(A0,B0) -> L3 ---> L4 -'

L2 --------------.
(A0,B0) -> L6 -----> L7 --> E
```

## Q2. Decoders and LUTs

(a)

| w1w2 \ w3w4 | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| 00 | 0 | 0 | 1 | 1 |
| 01 | 0 | 0 | 1 | 1 |
| 11 | 1 | 1 | 0 | 0 |
| 10 | 1 | 1 | 0 | 0 |

Two groups of four: f = w1'·w3 + w1·w3' = **w1 XOR w3**. w2 and w4 don't matter.

(b) Decoder pin w1 ← function variable w1. Decoder pin w0 ← function variable w3. En = 1. f = y1 OR y2.

(c) 2-input LUT on (w1, w3): **0, 1, 1, 0**.

(d) b → pin w1 and c → pin w0 on **both** decoders. En of the first = a', En of the second = a. The first gives y0..y3, the second y4..y7.
**g = y1 + y2 + y4 + y7** (one 4-input OR, one NOT).

## Q3. Multiplexer synthesis

(a) Group the truth table by w1 w2 and compare f with w3:

| w1 w2 | f at w3=0, 1 | Data input |
| --- | --- | --- |
| 00 | 0, 1 | **w3** |
| 01 | 1, 0 | **w3'** |
| 10 | 0, 1 | **w3** |
| 11 | 1, 1 | **1** |

(b) f(w2=0) = w3. f(w2=1) = w1 + w3'.
Expand w1 + w3' on w3: at w3=0 it is 1, at w3=1 it is w1.

| MUX | Select | Input 0 | Input 1 | Output |
| --- | --- | --- | --- | --- |
| M1 | w3 | 1 | w1 | m |
| M2 | w2 | w3 | m | f |

## Q4. Memory expansion

(a) 16 rows ÷ 4 rows per chip = **4 chips**, **4 address bits**, one **2-to-4 decoder**.

(b) a1 a0 go to the address pins of all four chips. a3 a2 drive the decoder; decoder output yk goes to the enable of chip k (chips 0 to 3). The four chips' d3..d0 are wired in parallel onto one 4-bit data bus (only the enabled chip drives it).

(c) a3 a2 = 11: **chip 3**. a1 a0 = 01: **row 1** (that chip's decoder output y1).

(d) Two chips with the same a1 a0 and the same enable. One supplies data bits d3..d0, the other d7..d4.

## Q5. Timing diagram

![Q5 answer](practice-final/q5-answer.svg)

Qa copies D while Clock is high. Qb changes only at rising edges, Qc only at falling edges.

| Edge | rise 1 | fall 1 | rise 2 | fall 2 | rise 3 | fall 3 | rise 4 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D at that edge | 1 | 0 | 1 | 1 | 0 | 1 | 0 |

## Q6. Counter

(a) From the circuit: T0 = 1, T1 = Q0', T2 = Q1'. At each edge a bit toggles when its T is 1.

| Present Q2Q1Q0 | T2 T1 T0 | Next |
| --- | --- | --- |
| 000 | 1 1 1 | 111 |
| 111 | 0 0 1 | 110 |
| 110 | 0 1 1 | 101 |
| 101 | 1 0 1 | 000 |

Sequence: **000, 111, 110, 101**, repeat.

(b) **010, 001, 100, 011**, repeat.

(c) **No.** From any starting value it visits only 4 of the 8 states, so it is modulo 4.

## Q7. 101 detector

(a) A = nothing useful, B = saw 1, C = saw 10, D = saw 101 (z = 1).

| State | w=0 | w=1 | z |
| --- | --- | --- | --- |
| A | A | B | 0 |
| B | C | B | 0 |
| C | A | D | 0 |
| D | C | B | 1 |

(b)

| y2y1 | w=0: Y2Y1 | w=1: Y2Y1 | z |
| --- | --- | --- | --- |
| 00 | 00 | 01 | 0 |
| 01 | 10 | 01 | 0 |
| 10 | 00 | 11 | 0 |
| 11 | 10 | 01 | 1 |

(c) **D1 = w**. **D2 = w'·y1 + w·y2·y1'**. **z = y2·y1**.

(d) Apply the excitation table to each flip-flop:
**J1 = w, K1 = w'**. **J2 = w'·y1, K2 = w'·y1' + w·y1 = w XNOR y1**. z = y2·y1.

(e)

| State | w=0: next, z | w=1: next, z |
| --- | --- | --- |
| A | A, 0 | B, 0 |
| B | C, 0 | B, 0 |
| C | A, 0 | B, 1 |

3 states still need 2 flip-flops, so it saves **no flip-flops**, only one state.

**(f)** **T1 = w XOR y1**. **T2 = w'·(y1 XOR y2) + w·y1·y2**.

## Q8. Circuit analysis

From the circuit: D1 = w XOR y2, J2 = y1, K2 = w', z = w·y1·y2'.

(a) **Mealy**: z = w·y1·y2' contains the input w.

(b)

| y2y1 | w=0: Y2Y1 | w=1: Y2Y1 | z (w=0) | z (w=1) |
| --- | --- | --- | --- | --- |
| 00 (A) | 00 (A) | 01 (B) | 0 | 0 |
| 01 (B) | 10 (C) | 11 (D) | 0 | 1 |
| 10 (C) | 01 (B) | 10 (C) | 0 | 0 |
| 11 (D) | 01 (B) | 10 (C) | 0 | 0 |

(c) Draw one arrow per table cell, labelled w/z, from the present state to the next state.

(d)

| Cycle | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| w | 1 | 1 | 1 | 1 | 0 | 1 |
| state | A | B | D | C | C | B |
| z | 0 | 1 | 0 | 0 | 0 | 1 |

State after the last edge: D.

## Q9. ROM FSM

(a) **8 words × 3 bits = 24 bits**.

(b)

| State (y1y0) | w=0 | w=1 | z |
| --- | --- | --- | --- |
| 00 | 00 | 01 | 1 |
| 01 | 10 | 00 | 0 |
| 10 | 01 | 10 | 0 |

(c) **Moore**: in every pair of addresses that differ only in w, the z bit is the same.

(d)

| Clock | reset | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| w | - | 1 | 1 | 0 | 1 | 1 |
| state | 00 | 01 | 00 | 00 | 01 | 00 |
| z | 1 | 0 | 1 | 1 | 0 | 1 |

(e) z = 1 when the number entered so far is **divisible by 3**. The state is the remainder.

(f) Addresses 110 and 111 hold 000, so z = 0 and the next state is 00. It recovers after one clock.

## Q10. VHDL

(a) **Asynchronous** (resetn is in the sensitivity list and tested before the clock edge), **active low**.

(b) **Mealy**: `z <= '1' when (y = s2 and w = '0')` uses the input w.

(c)

| State | w=0: next, z | w=1: next, z |
| --- | --- | --- |
| s0 | s0, 0 | s1, 0 |
| s1 | s0, 0 | s2, 0 |
| s2 | s0, 1 | s2, 0 |

With en = 0 the state holds.

(d)

| Cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| state | s0 | s1 | s2 | s2 | s0 | s1 | s1 | s0 |
| z | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

Cycle 6 has en = 0, so the state does not change at that edge.

(e) **110**.

## Q11. A two-input FSM

(a) **Mealy**: d depends on the inputs a and b as well as y.

(b)

| y | ab | Y | d |
| --- | --- | --- | --- |
| 0 | 00 | 0 | 0 |
| 0 | 01 | 1 | 1 |
| 0 | 10 | 0 | 1 |
| 0 | 11 | 0 | 0 |
| 1 | 00 | 1 | 1 |
| 1 | 01 | 1 | 0 |
| 1 | 10 | 0 | 0 |
| 1 | 11 | 1 | 1 |

(c) State 0: stays on 00/0, 10/1, 11/0; goes to 1 on 01/1. State 1: stays on 00/1, 01/0, 11/1; goes to 0 on 10/0.

(d)

| Cycle | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| a | 1 | 0 | 1 | 0 |
| b | 0 | 1 | 1 | 0 |
| y | 0 | 0 | 1 | 1 |
| d | 1 | 1 | 1 | 1 |
| Y | 0 | 1 | 1 | 1 |

It is a **serial subtractor**, A - B. y is the **borrow**. Read most significant bit first the result is 1111, with a final borrow of 1: 5 - 6 = -1 in 4-bit two's complement.

(e) **4** (each borrow value paired with each output value).

---

## Where to review

| Question | Topic | Review |
| --- | --- | --- |
| Part A | Mixed recall | The professor's "Tables" handout |
| Q1 to Q3 | LUTs, decoders, multiplexers | Ch 6 |
| Q4 | Memory expansion | Ch 6, decoders with enable |
| Q5, Q6 | Latches, flip-flops, counters | Ch 7 |
| Q7 to Q9 | FSM design and analysis | Ch 8 |
| Q10 | Reading VHDL | Labs 5 and 6 |
| Q11 | Two-input FSM, serial arithmetic | Ch 8, serial adder |
