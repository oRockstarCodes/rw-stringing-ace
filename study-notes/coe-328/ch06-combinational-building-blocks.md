# COE 328 Ch 6: Combinational Circuit Building Blocks — tutoring notes

Working notes from relearning sessions. Each concept records Rocky's questions, the explanations given, and a status.
When a concept is marked **understood**, its notes get compared against `wiki/content/ece/courses/coe-328/ch06-combinational-building-blocks.md` and anything missing gets added there.

Status key: 🟡 in progress · 🟢 understood (not yet merged into wiki) · ✅ merged into wiki

## Roadmap

1 Comparators (equality, magnitude) · 2 Decoders (incl. BCD to 7-segment) · 3 Encoders · 4 Multiplexers (4a basics, 4b MUX as function generator, 4c Shannon expansion) · 5 Demultiplexers · 6 Parity generators and checkers

---

## Concept 1: Comparators — ✅ merged into wiki

Merged: the "why MSB first" reasoning (a higher 1 outweighs all lower bits, 1000 > 0111) added to the Magnitude part of the Comparators section in `ch06-combinational-building-blocks.md`. The rest (XNOR + AND equality, MSB-first scan, compare-by-eye analogy) was already on the page. Rocky confirmed he understands this concept.

### Explanation given
- A **comparator** is a combinational circuit that tells you how two binary numbers relate: equal, greater, or less.
- **Start with 1 bit.** XNOR outputs 1 when its two inputs match (00 or 11), so an XNOR gate is a 1-bit equality comparator.
- **Equality for n bits:** XNOR each matching pair of bits, then AND all the results. One mismatched pair makes its XNOR 0, which makes the AND 0. So "equal" means *every* bit pair matches.
- **Magnitude (A > B, A < B):** scan from the **most significant bit** down. The first position where the bits differ decides it (A has the 1 → A > B; B has the 1 → A < B). If the bits are the same, move one bit down. If no position differs, A = B. Same as comparing 4821 and 4793 by eye.
- Why MSB first: a 1 in a higher position is worth more than every lower bit combined (e.g. 1000 = 8 > 0111 = 7).

### Rocky's questions
*(none yet)*

### Check question
(a) Using the equality method, are A = 1101 and B = 1100 equal? Show the XNOR of each bit pair. (b) Which is larger, A = 0110 or B = 0101, and at which bit does the comparator decide?

**Rocky's answer:** "A and B are not equal. A is bigger than B and is decided at the 3rd bit."
**Feedback:**
- (a) Not equal ✓. XNORs were not shown: bits 3..0 give 1, 1, 1, 0 (last pair 1 vs 0 differs), AND = 0.
- (b) A = 0110 > B = 0101 ✓. Bits 3 and 2 match (0,0 and 1,1); bit 1 is 1 vs 0, so A wins. "3rd bit" is correct counting from the left; in subscript notation (MSB = bit 3) that is **bit 1**, which is the convention the wiki uses ($A_1 = 1$, $B_1 = 0$).
**Status:** both correct; only the bit-numbering convention needed pointing out. Rocky confirmed "yes i feel comfortable" → understood, merged.

---

## Concept 2: Decoders (detecting one code) — ✅ merged into wiki

Merged: combination-lock picture and "a 0 turns into a 1 at the gate" reasoning in the "Decoding one code" paragraph, plus a labeling tip (bits $A_{n-1}$..$A_0$, outputs $Y_0$..$Y_{2^n-1}$) after Example 6.2, in `ch06-combinational-building-blocks.md`. The AND/NAND detection, 1-of-$2^n$ decoders and minterm outputs were already on the page. Rocky said "i understand" (he did not answer the 011 follow-up, so the labeling tip is the thing to watch in later questions).

### Explanation given
- A **decoder** watches n input bits and signals when it sees one specific code. Think of it as a combination lock that only "opens" for one pattern.
- **Detecting one code:** an AND gate is 1 only when *all* its inputs are 1. So feed the AND the bits that should be 1 directly, and **invert the bits that should be 0** (so a 0 becomes a 1 at the gate). Example, detect 1001: X = A3 · A2' · A1' · A0.
- **Active-LOW output:** use a NAND instead of an AND. The output goes to 0 when the code is seen and sits at 1 otherwise.
- **Full decoder (n-to-2^n):** one such gate per possible code, all sharing the same inputs. Exactly one output is active at a time (1-of-2^n). Each output is one **minterm**. Example 2-to-4: Y0 = S1'S0', Y1 = S1'S0, Y2 = S1S0', Y3 = S1S0.

### Rocky's questions
*(none yet)*

### Check question
(a) Write the AND-gate expression that detects the code A3A2A1A0 = 0110 (active-HIGH). (b) A 3-to-8 decoder gets A2A1A0 = 110. Which output is active, and what is its expression?

**Rocky's answer:** (a) "A1'A2A3A4'" (b) "6th output is active"
**Feedback:**
- (a) Logic is right, naming is shifted. Rocky numbered the bits A1..A4 with A1 = LSB, so A1' A2 A3 A4' reads MSB-to-LSB as 0110 ✓. But the question labels the bits A3A2A1A0, so the answer in those labels is **A3' A2 A1 A0'**. Reminder: n bits are numbered 0 to n-1, so there is no A4 in a 4-bit code.
- (b) Y6 is the right output (110 = 6). Saying "6th" is ambiguous because outputs start at Y0: counting from 1, Y6 is the 7th output. Better to say "Y6". Still missing: its expression, **Y6 = A2 A1 A0'**.
**Status:** concept understood; only the labeling (bits numbered from 0, outputs named Y0..Y7) and the expression for (b) were off. One short follow-up before marking 🟢.

---

## Concept 3: Encoders — ✅ merged into wiki

Merged: "Reading the table by columns" paragraph (each output bit = one column of the digit-to-BCD table; why A0 has five terms and A3 two) and the note that exactly one input is HIGH while the four outputs form one 4-bit code, added after the encoder table in `ch06-combinational-building-blocks.md`. The OR expressions and Example 6.5 were already there. Rocky said the first explanation didn't click, the column/table view did, and confirmed "yes im clear".

### Explanation given
- An **encoder** is a decoder run backwards. A decoder turns a code into "one line active"; an encoder turns "one line active" into a code. Think of a keypad: press key 6 (one line goes HIGH) and the encoder outputs the binary code for 6.
- **Decimal-to-BCD (10 lines in, 4 bits out):** exactly one input line is HIGH at a time. Each output bit is the **OR of every digit whose BCD code has a 1 in that bit's position**:
  - A3 (weight 8) = 8 + 9
  - A2 (weight 4) = 4 + 5 + 6 + 7
  - A1 (weight 2) = 2 + 3 + 6 + 7
  - A0 (weight 1) = 1 + 3 + 5 + 7 + 9
- Here "+" means OR of the input lines. Why OR: if *any* of those digits is pressed, that bit must be 1.
- Input 0 needs no gate: with nothing else active, all four outputs are already 0000.
- Example: line 6 HIGH → it appears in the A2 and A1 ORs only → A3A2A1A0 = 0110 ✓.

### Rocky's questions
*(none yet)*

### Check question
(a) Line 9 of a decimal-to-BCD encoder is HIGH (all others LOW). Which output expressions include line 9, and what is A3A2A1A0? (b) Why does the A0 expression have five terms but A3 only two?

**Rocky's answer:** (a) "1001" (b) "as more numbers uses that bit"
**Feedback:**
- (a) 1001 ✓ (9 in BCD). Not stated: which expressions contain line 9 → **A3 = 8 + 9** and **A0 = 1 + 3 + 5 + 7 + 9**; A2 and A1 don't. That is why the output is 1 0 0 1.
- (b) ✓ Correct idea. Sharpened: among digits 0–9 the weight-1 bit is 1 for every odd digit (1, 3, 5, 7, 9 = five), while the weight-8 bit is 1 only for 8 and 9 (two), because BCD stops at 9.
**Status:** both correct. Waiting for Rocky to confirm he's comfortable before marking 🟢.

### Rocky's question: "im not quite a fan of how you explained it, can you try explaining it differently"
**Second explanation given (table-column view):** write each digit 0–9 next to its 4-bit BCD code. Each output bit is one *column* of that table. The wire for that bit must go HIGH whenever the pressed digit has a 1 in its column, so you OR together the digits that have a 1 there. A keypad picture: each key is a switch, and each output bit has a wire that every "1-in-this-column" key touches.

### Rocky's follow-up: "so an encoder takes the 9 inputs and output them into 4 outputs"
**Answer given:** Yes, with two fixes: it's **10** input lines (keys 0–9; key 0 just needs no gate because 0000 is what you get when nothing else is pressed), and only **one** input is HIGH at a time. The 4 outputs are not a copy of the inputs but a single 4-bit *code* naming which input is active (10 lines compressed into 4 bits, since 2^4 = 16 ≥ 10).

---

## Concept 4: Multiplexers (the data selector) — ✅ merged into wiki

Merged: selector-switch picture, "select bits as a number = input index", and "data inputs can be constants or changing signals". The table, equation and gate structure were already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A **multiplexer (MUX)** is a **selector switch** for data. Several data inputs come in, and the **select inputs** pick exactly one of them to appear on the single output Y. Picture a TV remote: many channels in, you choose one, and only that one reaches the screen.
- With n select lines you can pick among 2^n data inputs (2 selects → 4 inputs, 3 selects → 8).
- **4-to-1 MUX** (data D0–D3, selects S1 S0): the select bits are just the *number* of the input you want.
  - S1S0 = 00 → Y = D0
  - S1S0 = 01 → Y = D1
  - S1S0 = 10 → Y = D2
  - S1S0 = 11 → Y = D3
- Inside: a decoder on the select lines turns on exactly one AND gate, that AND lets its data input through, and an OR gathers the four ANDs into Y. So Y = D0·S1'S0' + D1·S1'S0 + D2·S1S0' + D3·S1S0.
- The data inputs themselves can be anything (0, 1, or changing signals); the select lines decide which one you see.

### Rocky's questions
*(none yet)*

### Check question
A 4-to-1 MUX has D0 = 0, D1 = 1, D2 = 1, D3 = 0 held constant. Find Y for S1S0 = 00, 01, 10, 11, 01.

**Rocky's answer:** *(pending)*

### Session 2026-12-12
Rocky: "I want to learn all of coe328 chapter 6 and beyond". Resumed at the MUX with a refresher (definition, goal, interactive 4-to-1 MUX diagram, equation). The same check question as above is re-asked.

**Rocky's answer (2026-12-12):** 0 1 1 0 1
**Feedback:** all five correct.
**Status:** correct; waiting for Rocky to confirm he is comfortable before marking understood.

---

## Concept 4b: MUX as a function generator — ✅ merged into wiki

Merged: why the leftover variable enters through the data inputs, and the four-case table (0, C, C', 1) in the MUX function generator part. Rocky confirmed "Yes, I get it"; the check question has not been answered.

### Explanation given
- A 2^n-to-1 MUX makes any n-variable function: variables on the selects, each data input tied to that row's output.
- Smaller trick with a 2^(n-1)-to-1 MUX: n-1 variables on the selects, pair up the truth-table rows, and each pair's output is 0, 1, C or C'.
- Worked with Y = Σm(0,3,5,6) as a step-by-step slide widget: D0 = C', D1 = C, D2 = C, D3 = C'.

### Check question
Implement F = Σm(1,2,6,7) (A is the MSB) on a 4-to-1 MUX with A, B on S1, S0. What goes on D0, D1, D2, D3?

**Rocky's answer:** *(pending)*

### Rocky's question: "i dont fully get it. so D is the data input, whats Y and C"
**Answer given:** A, B, C are the three inputs of the function being built; Y is its output (the answer column of the truth table, also the MUX output). C is the variable left over after A and B take the two select lines, so it has to enter through the data inputs. D0-D3 are the MUX's data pins, and what we decide is what to plug into each: 0, 1, C or C'. Walked through AB = 00 (C=0 gives Y=1, C=1 gives Y=0, so D0 = C') and AB = 01 (Y copies C, so D1 = C). F in the check question plays the same role as Y.

### Rocky's question: "how did you get the table from the equation"
**Answer given:** Σm(1,2,6,7) means "F is the OR of minterms 1, 2, 6, 7", i.e. F = 1 on those row numbers and 0 elsewhere. Rows are A B C counting in binary (row number = 4A + 2B + C). Example: row 6 = 110.

**Rocky's check answer for F = sum m(1,2,6,7):** D0 = C, D1 = C', D2 = 0, D3 = 1
**Feedback:** all four correct.

Rocky confirmed ("Yes, move on").

---

## Concept 4c: Shannon's expansion — ✅ merged into wiki

Merged: how to find a cofactor by substitution, absorption to simplify, and that A' and A are not part of D0 and D1. Rocky confirmed with "Yes, move on".

### Explanation given
- Shannon's expansion splits a function around one variable: f = A'·f(A=0) + A·f(A=1). This is a 2-to-1 MUX with A on the select, D0 = f with A set to 0, D1 = f with A set to 1.
- Worked with f = AB + AC + BC as a step-by-step slide widget: D0 = BC, D1 = B + C.

### Check question
f = AB + A'C + BC. Split around A: what are D0 and D1?

**Rocky's answer:** *(pending)*

**Rocky's answer:** D0 = A'(C+BC) + A(B+BC)
**Feedback:** split is correct, but that whole expression is f. D0 is the part multiplying A' and D1 the part multiplying A. Asked to separate and simplify (hint: X + XY = X).

**Rocky's follow-up answer:** D0 = C, D1 = B
**Feedback:** correct. Waiting for Rocky to confirm before marking understood.

---

## Concept 5: Demultiplexers — ✅ merged into wiki

Merged: the note that D0-D3 are outputs on a DEMUX but inputs on a MUX. Everything else was already on the page. Rocky confirmed with "Yes, move on".

### Explanation given
- A DEMUX is a MUX backwards: one data input, sent to the one output chosen by the select lines. Unselected outputs are 0.
- 1-to-4: each output is Data AND one select minterm. Shown with an interactive diagram.
- A decoder with an enable is a DEMUX (enable = data, decoder inputs = selects).

### Check question
1-to-4 DEMUX. (a) Data = 1, S1S0 = 10: give D0..D3. (b) Data = 0, S1S0 = 11: give D0..D3. (c) Which output gets the data when S1S0 = 01, and what is its expression?

**Rocky's answer:** *(pending)*

**Rocky's answer:** (a) 0 0 1 0 (b) 0 0 0 0 (c) D1 = Data*S1'S0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

---

## Concept 6: Parity generators and checkers — ✅ merged into wiki

Merged: why parity is needed, and that P is a filler bit and not an "it is even" flag. The even-number-of-flips limit was already on the page. Rocky confirmed "Yes, that's clear"; the check question has not been answered.

### Explanation given
- A parity bit is an extra bit added so the total number of 1s is even (even parity) or odd (odd parity).
- XOR of all bits is 1 when there is an odd number of 1s. Generator: XOR the data (invert for odd parity). Checker: XOR data plus parity bit.
- Catches one flipped bit, misses two. Shown with an interactive flip-the-bits diagram.

### Check question
(a) Data 1101: even parity bit? (b) Received 10110 (4 data + even parity bit): error or not? (c) Why would two flipped bits go unnoticed?

**Rocky's answer:** *(pending)*

### Rocky's question: "so parity checks the number of 1s in the sender and is 1 when the number is even?"
**Answer given:** Other way around (even parity): P = 1 when the data has an ODD number of 1s, because one more 1 is needed to make the total even. P = XOR of the data. The receiver recounts all bits including P: X = 0 (even total) is OK, X = 1 is an error. Examples: 1001 gives P = 0, 1000 gives P = 1. Odd parity is the reverse.

### Rocky's question: "whats the point of this"
**Answer given:** Bits can flip in transit or in storage (noise). The receiver has no way to tell by looking, since any pattern is valid data. Parity costs one extra bit and a few XOR gates and lets it spot a single flip, then ask for a resend or raise an error. Limits: cannot correct, misses two flips. Used in serial links (UART) and memory.

### Rocky's question: "so if theres an even number of flipped bits, it register it as its fine?"
**Answer given:** Yes. Each flip changes the count of 1s by +1 or -1, so an even number of flips keeps the total even and the checker accepts wrong data. Example: sent 11011 (data 1101, P=1), received 10001, two 1s, X=0. This is the known limit of single-bit parity.

**Rocky's check answer:** (a) 1 (b) no (c) because there will still be an even number of 1s
**Feedback:** (a) and (c) correct. (b) wrong: 10110 has three 1s (odd), so X = 1, an error. Watch: the receiver counts all bits including P. Follow-up: received 11010 and 01111, error or not?

**Rocky's follow-up answer:** 1 (only 11010 has an error)
**Feedback:** correct.

---

## Concept 7: BCD-to-7-segment decoder — ✅ merged into wiki

Nothing new to add; the wiki already covers it. Rocky confirmed with "Yes, move on".

### Explanation given
- Takes a BCD digit ABCD (A worth 8) and drives seven segments a-g; each segment is its own function, simplified with codes 10-15 as don't cares. Segment a = A + C + BD + B'D'. Shown with an interactive display and the gate circuit for segment a.

### Check question
(a) Which segments light for digit 4? (b) Evaluate a for ABCD = 0000 and 0001.

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) b c f g b) 1, 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

---

## Concept 8: Priority encoders — ✅ merged into wiki

Merged: the 4-to-2 truth table, equations, and what z is for. Rocky confirmed "Yes, that's clear".

### Explanation given
- When several inputs are 1, encode only the highest ranked one. 4-to-2 with w3 highest: y1 = w3 + w2, y0 = w3 + w2' w1, z = w3 + w2 + w1 + w0 (says whether any input is on). Shown with an interactive gate circuit.

### Check question
w3w2w1w0 = (a) 0101, (b) 0011, (c) 0000: give y1 y0 and z.

**Rocky's answer:** *(pending)*

**Rocky's answer:** a) 10 1 b) 01 1 c) 00 0
**Feedback:** all correct. Waiting for Rocky to confirm before marking understood.

**Question (2026-12-13):** "What is z in priority encoders?"

**Answer:** z is the valid flag: z = w3 + w2 + w1 + w0. z = 1 means at least one input is on, so y1 y0 is meaningful; z = 0 means none are, so ignore y1 y0. It separates 0000 from 0001, which can both read y1 y0 = 00.

## Practice question 3: minterms to a 2-to-4 decoder and a 2-input LUT — 🟡 in progress

**Question (2026-12-13):** "Can you explain to me how to do 3" — f(w1,w2,w3,w4) = Σm(0,2,5,7,8,10,13,15).

**Explanation given:**

- Write the minterms as 4 bits. In every 1-row w2 = w4, and all 8 such rows are listed, so w1 and w3 don't matter.
- f = XNOR(w2, w4).
- Decoder circuit: w2 → w1 pin, w4 → w0 pin, En = 1, f = y0 + y3.
- 2-input LUT: stored bits 1, 0, 0, 1 for w2w4 = 00, 01, 10, 11.

**Follow-up (2026-12-13):** "I tried making a K-map and got stuck."

- Rows w1w2 and columns w3w4 go 00, 01, 11, 10.
- The four corners (0, 2, 8, 10) are one group because opposite edges wrap: w2'w4'.
- The centre square (5, 7, 13, 15) is the other group: w2w4.
- f = w2w4 + w2'w4' = XNOR(w2, w4).

**Follow-up (2026-12-13):** "How do I know what works with En as 1 and what works with En as 0?"

- Check the part's symbol or truth table. Plain `En` with no bubble or bar is active-high: it works at En = 1. A bubble on the pin, or a bar over the name, means active-low: it works at En = 0.
- Textbook decoders and muxes are usually active-high; many real chips are active-low.
- Disabled means the outputs sit at their inactive value, whatever the data inputs are.

## Practice final Q3b: Shannon expansion with 2-to-1 MUXes — 🟡 in progress

**Questions (2026-12-13):** "In Q3 part b, what is w3 supposed to be?" then "I don't get it."

**Explanation given:**

- f(w1,w2,w3) = Σm(1,2,5,6,7). w3 is the third input variable (LSB of the minterm number). It has no fixed job: it can be a data input or a select.
- A 2-to-1 MUX passes input 0 when s = 0 and input 1 when s = 1.
- Expand on w2: w2 is the select of the output MUX. The w2 = 0 rows (minterms 0,1,4,5) give f = 0,1,0,1, which equals w3, so input 0 = w3.
- Shown as Back/Next slides.
- Check question (waiting): from the w2 = 1 rows (2,3,6,7), what goes into input 1?
- **Answered correctly:** in the w2 = 1 rows, f = 0 only for w1 = 0, w3 = 1. So input 1 of the output MUX is w1 + w3'.
- Next check (waiting): with w1 as the select of a second MUX, what goes into its inputs 0 and 1?
- **Question:** "Isn't the question asking for one 4-to-1 MUX with w1 and w2 as selects?" Answer: that is part (a). Part (b) asks for Shannon expansion on w2 first, using 2-to-1 MUXes only.
- **Question:** "I don't get part a." Explained with slides: a 4-to-1 MUX with selects w1 w2 passes one of four inputs. Each pair of truth-table rows with the same w1 w2 gives one input. Pair 00: f = 0,1 as w3 = 0,1, so input 00 = w3.
- Check question (waiting): what goes into input 01?
- **Answered correctly:** input 01 = w3' (f = 1, 0 as w3 = 0, 1).
- Check question (waiting): what goes into inputs 10 and 11?
- **Question:** "How do I implement part (b) with MUXes?" Answer: M2 (select w2): input 0 = w3, input 1 = m. M1 (select w3): input 0 = 1, input 1 = w1, output m = w1 + w3'. Selecting M1 with w3 (not w1 as first suggested) avoids a third MUX to make w3'.
- Still waiting from part (a): inputs 10 and 11.
