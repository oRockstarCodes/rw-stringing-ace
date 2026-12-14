# COE 328: ROM, PROM, EPROM, EEPROM, flash

No wiki page covers memory yet. Related: ch03 (PLDs, PROM loading an FPGA), practice final Q3 and Q9.

## Roadmap

1. ROM structure
2. How a bit is stored (ROM, PROM, EPROM, EEPROM, flash; RAM vs ROM)
3. ROM as logic, and sizing
4. ROM-based FSM (practice final Q9)

## Concept 1: ROM structure — ✅ merged into wiki

**Question (2026-12-13):** "can you explain to me rom and erom and all of that for coe328"

**Explanation given:**

- A ROM (read-only memory) is a fixed table of bits: give it an address, it returns the bits stored in that row. It keeps them with the power off.
- Inside: address bits go into a decoder, built from NOT and AND gates. Exactly one word line goes to 1.
- Each data line is an OR of the word lines connected to it. A connection stores a 1, no connection stores a 0.
- So a ROM is a PLD with a fixed AND plane (every minterm) and a programmable OR plane. PLA: both programmable. PAL: AND programmable, OR fixed.
- n address lines give 2^n words; with m data lines the size is 2^n x m bits.
- Example used: 00 → 101, 01 → 011, 10 → 110, 11 → 010.

**Check question:** A ROM has 3 address lines and 4 data lines. How many word lines, how many total bits, and how many AND gates in its decoder?

**Rocky's answer (2026-12-13):** 8 word lines, 32 bits, 8 AND gates. Correct. Each AND gate has 3 inputs, one per address bit. Waiting for him to say he's ready for concept 2.

**Question:** "what is a word line"

**Explanation given:** a word is the group of bits stored at one address (one row). A word line is the wire that selects that row: the output of one decoder AND gate. Exactly one is 1 at a time. In the diagram these are y0 to y3; address 10 turns on y2, which reads out 110.

## Concept 2: how a bit is stored — ✅ merged into wiki

**Question (2026-12-13):** "Yes, concept 2"

**Explanation given:**

- Each dot in the array is a small switch at a word line / bit line crossing. Connected = dot, open = no dot.
- Mask ROM: the factory wires the dots in. PROM: every dot starts connected through a fuse; programming burns some fuses, permanently.
- EPROM, EEPROM, flash: the switch is a floating-gate transistor. With no trapped charge it turns on when selected (connected). Programming traps electrons on the floating gate, so it stays off when selected (open).
- Erase removes the electrons. EPROM: UV light through a window, whole chip. EEPROM: electrically, a byte at a time. Flash: electrically, a block at a time.
- All are nonvolatile. RAM is read/write but volatile.

**Check question (waiting):** You need to change one byte of stored settings while the chip stays on the circuit board. Which fits: PROM, EPROM or EEPROM? Why do the other two fail?

**Rocky's answer (2026-12-13):** "EEPROM, since EPROM needs UV and PROM can't be rewritten". Correct. Also: EPROM erases the whole chip, not one byte. Waiting for him to say he's ready for concept 3.

## Concept 3: ROM as logic, and sizing — ✅ merged into wiki

**Question (2026-12-13):** "Yes, concept 3"

**Explanation given:**

- A ROM stores a whole truth table, so it can implement any combinational function without minimizing (no K-maps).
- Function inputs go on the address lines, function outputs come from the data lines. Each truth table row is one word.
- Size = 2^(number of inputs) words x (number of outputs) bits.
- Example: full adder. Inputs a, b, cin; outputs cout, s. Size 8 x 2 = 16 bits.
- Cost: each extra input doubles the ROM.

**Check question (waiting):** A ROM multiplies two 2-bit numbers. How many address lines, data lines and total bits?

**Rocky's answer (2026-12-13):** "4 address lines, 4 data lines, 64 bits". Correct (largest product 9 = 1001 needs 4 bits). Waiting for him to say he's ready for concept 4.

## Concept 4: ROM-based FSM — ✅ merged into wiki

**Question (2026-12-14):** "Yes, concept 4"

**Explanation given:**

- An FSM is D flip-flops (hold the state) plus combinational logic (next state and output). A ROM replaces all of that logic.
- Address = current state bits + inputs. Data = next state bits + outputs.
- Size = 2^(state bits + inputs) words x (state bits + outputs) bits.
- The next-state data bits feed the D inputs; the clock edge loads them.
- Example: detect two 1s in a row (A=00, B=01, C=10, z=1 in C). Contents for addresses 000 to 111 (y1 y0 w), data Y1 Y0 z: 000, 010, 000, 100, 001, 101, 000, 000.

**Check question (waiting):** From state A, w = 1, 0, 1, 1 (one per clock). Give the state and z after each clock.

**Rocky's answer (2026-12-14):** "B z=0, A z=0, B z=0, C z=1". All correct.

All four concepts understood. Added to ch03 (2026-12-14): section Memory: ROM, PROM, EPROM, EEPROM and flash, with the four diagrams and Examples 3.13 to 3.15.

**Question:** "so the difference between ROM and EPROM is that EPROM can erase?"

**Answer:** mostly yes. A mask ROM is written at the factory and never changes; an EPROM is written by you, erased with UV and rewritten. "ROM" also names the whole family.

## Follow-up: ROM in terms of an FSM — ✅ merged into wiki

**Question (2026-12-14):** "can you explain ROM in terms of FSM"

**Explanation given:**

- A ROM alone is not an FSM: its output depends only on the address now. It has no state (its stored bits never change while it runs).
- An FSM has memory (flip-flops) and logic (next state and output). The ROM is the logic part; the flip-flops are still needed.
- The ROM is the state table stored as is: address = (current state, input), contents = (next state, output).
- Each clock: the ROM reads the row and shows z, then the edge loads the next-state bits into the flip-flops, which forms the next address.
- New behaviour = new ROM contents, same wiring (as long as the state bits, inputs and outputs still fit).
- Same "two 1s in a row" example as concept 4, shown as state table rows next to ROM rows.

**Check question:** To make the detector give z = 1 after any single w = 1, with the same wiring and state codes, which ROM rows must change and to what?

**Rocky:** "Show me the answer" (2026-12-14).

**Answer given:** rows 010 (000 → 001) and 011 (100 → 101). Both are state B, which is reached after one w = 1, so only its z bit changes. Next states stay the same.

**Rocky:** "Yes, got it" (2026-12-14). Added to ch03 ("A state machine in a ROM" and Example 3.16).
