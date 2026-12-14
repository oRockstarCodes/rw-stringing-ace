# COE 328: Practice Final

**Coverage:** Chapters 6, 7, 8 (with the K-maps and Boolean algebra they need)
**Time:** 3 hours  **Total:** 100 marks  **Aids:** none (closed book, no formula sheet)

Notation: A' means NOT A. Show all work.
Before you start, write your flip-flop excitation tables on your scrap page from memory.
The answers are in `practice-final-solutions.md`. Don't open it until you finish.

---

## Part A: Short answer (10 marks, 1 each)

1. Give the D, J K and T inputs needed for each transition Q to Q+: 0→0, 0→1, 1→0, 1→1.
2. An FSM has 11 states and uses binary state codes. How many flip-flops does it need, and how many codes are unused?
3. An FSM with 3 state variables, 2 inputs and 4 outputs is built from one ROM and D flip-flops. Give the ROM size as (words × bits per word).
4. How many 2-to-4 decoders with enable are needed to build a 4-to-16 decoder tree? A 6-to-64 tree?
5. In one sentence: how does a gated D latch differ from a positive-edge-triggered D flip-flop?
6. A circuit has one flip-flop with next state Y = w XOR y and output z = w AND y. Is it Moore or Mealy? Why?
7. A 4-bit universal shift register holds Q0 Q1 Q2 Q3 = 1011. Modes S1 S0: 00 hold, 01 shift toward Q3 (new bit enters at Q0), 10 shift toward Q0 (new bit enters at Q3), 11 parallel load. Apply, one clock each: 01 (serial bit 0), 01 (serial bit 0), 00, 10 (serial bit 1). Give the final contents.
8. List the full state sequence of a 3-bit Johnson counter starting at Q0 Q1 Q2 = 000.
9. A 4-to-2 priority encoder (w3 has highest priority) receives w3 w2 w1 w0 = 0110. Give y1 y0 and z.
10. In an S-R latch built from two NOR gates, which input combination should be avoided, and why?

---

## Part B: Long answer (90 marks)

### Q1. Comparator with LUTs (7 marks)
A = A1 A0 and B = B1 B0 are 2-bit unsigned numbers. You may use **2-input LUTs only**.

(a) (4) Design a circuit whose output G is 1 when A > B. Draw the LUT network and give the 4 stored bits of every LUT, in input order 00, 01, 10, 11.

(b) (3) Add a second output E that is 1 when A = B, reusing LUTs from (a) where you can.

### Q2. Decoders and LUTs (8 marks)
f(w1,w2,w3,w4) = Σm(2,3,6,7,8,9,12,13), with w1 the most significant bit.

(a) (2) Use a K-map to find the minimum expression.

(b) (3) Implement f with one 2-to-4 decoder (pins w1 = most significant select, w0 = least significant, En) and one gate. Label every pin.

(c) (1) Give the same function as a single 2-input LUT.

(d) (2) g(a,b,c) = Σm(1,2,4,7). Build g from two 2-to-4 decoders with enable, plus any basic gates you need.

### Q3. Multiplexer synthesis (7 marks)
f(w1,w2,w3) = Σm(1,2,5,6,7).

(a) (3) Implement f with one 4-to-1 multiplexer using w1 w2 as selects. Give each data input.

(b) (4) Using Shannon's expansion, first on w2, implement f with 2-to-1 multiplexers only.

### Q4. Memory expansion (6 marks)
You have 2² × 4 memory chips, each with an enable (chip select) input.

(a) (2) You need a 2⁴ × 4 memory. How many chips and how many address bits are needed, and what extra component?

(b) (2) Draw it. Show where each address bit a3..a0 goes and how the data lines are connected.

(c) (1) For address a3 a2 a1 a0 = 1101, which chip is enabled and which row inside it?

(d) (1) How would you instead build a 2² × 8 memory from these chips?

### Q5. Timing diagram (7 marks)
Qa is a gated D latch (transparent while Clock = 1), Qb is a positive-edge D flip-flop, and Qc is a negative-edge D flip-flop. All receive the same Clock and D, and all start at 0. Draw Qa, Qb and Qc.

![Q5 timing diagram](practice-final/q5-timing.svg)

### Q6. Analyze a counter (6 marks)
![Q6 circuit](practice-final/q6-counter.svg)

(a) (3) Starting at Q2 Q1 Q0 = 000, find the counting sequence.

(b) (2) Find the sequence if it starts at 010.

(c) (1) Is this a modulo-8 counter? Justify.

### Q7. Design a sequence detector (15 marks)
An FSM has input w and output z. z = 1 when the last three values of w were 1, 0, 1. Overlapping sequences count (10101 is detected twice).

(a) (3) Draw a **Moore** state diagram.

(b) (2) Name the states A, B, C, D in the order they are reached along 1, 0, 1. Using A = 00, B = 01, C = 10, D = 11 (y2 y1), write the state-assigned table.

(c) (3) Implement it with D flip-flops: find D2, D1 and z, and draw the circuit.

(d) (4) Implement it with J-K flip-flops: find J2, K2, J1, K1.

(e) (2) Give the state table of an equivalent **Mealy** machine. How many flip-flops does it save?

(f) (1) Implement the Moore machine with T flip-flops instead: find T2 and T1.

### Q8. Analyze a circuit (9 marks)
![Q8 circuit](practice-final/q8-circuit.svg)

FF1 (top, output y1) is a D flip-flop and FF2 (bottom, output y2) is a J-K flip-flop. Both start at 0. A dot marks a connection; wires that cross without a dot are not connected.

(a) (1) Moore or Mealy? Justify.

(b) (4) Derive the state-assigned table.

(c) (2) Draw the state diagram, using A = 00, B = 01, C = 10, D = 11 (y2 y1).

(d) (2) For w = 1 1 1 1 0 1 (one value per clock cycle), give the state and z in each cycle.

### Q9. FSM in a ROM (8 marks)
A ROM and two D flip-flops form an FSM. The ROM address is y1 y0 w (y1 most significant). The ROM data is D1 D0 z. Reset gives y1 y0 = 00.

| Address (y1 y0 w) | Data (D1 D0 z) |
| --- | --- |
| 000 | 001 |
| 001 | 011 |
| 010 | 100 |
| 011 | 000 |
| 100 | 010 |
| 101 | 100 |
| 110 | 000 |
| 111 | 000 |

(a) (1) What is the ROM size in words × bits, and in total bits?

(b) (2) Write the state table for the states reachable from reset, and draw the state diagram.

(c) (1) Moore or Mealy? How can you tell from the ROM contents?

(d) (2) For w = 1 1 0 1 1, give the state after each clock and the value of z in that state.

(e) (1) The bits of w form a binary number, most significant bit first. What property of that number does z report?

(f) (1) What happens if the circuit powers up in y1 y0 = 11?

### Q10. VHDL analysis (7 marks)
```vhdl
library ieee;
use ieee.std_logic_1164.all;

entity mystery is
  port ( clk, resetn, en, w : in  std_logic;
         z                  : out std_logic );
end entity;

architecture behavior of mystery is
  type state_type is (s0, s1, s2);
  signal y : state_type;
begin
  process (clk, resetn)
  begin
    if resetn = '0' then
      y <= s0;
    elsif (clk'event and clk = '1') then
      if en = '1' then
        case y is
          when s0 => if w = '1' then y <= s1; else y <= s0; end if;
          when s1 => if w = '1' then y <= s2; else y <= s0; end if;
          when s2 => if w = '1' then y <= s2; else y <= s0; end if;
        end case;
      end if;
    end if;
  end process;

  z <= '1' when (y = s2 and w = '0') else '0';
end architecture;
```
(a) (1) Is the reset synchronous or asynchronous, and active high or low?

(b) (1) Moore or Mealy? Which line tells you?

(c) (2) Draw the state diagram.

(d) (2) After reset, apply the values below, one column per clock cycle. Give the state and z in each cycle, before the clock edge.

| Cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w | 1 | 1 | 1 | 0 | 1 | 1 | 0 | 0 |
| en | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 |

(e) (1) What sequence does this circuit detect (with en = 1)?

### Q11. A two-input FSM (10 marks)
A circuit has inputs a and b, output d, and one D flip-flop (state y, reset to 0):

- d = a XOR b XOR y
- D = Y = a'b + a'y + by

(a) (1) Moore or Mealy? Justify.

(b) (4) Write the state-assigned table with all 8 rows: y, ab, Y, d.

(c) (2) Draw the state diagram, labelling each arrow ab/d.

(d) (2) Feed in A = 0101 and B = 0110, **least significant bit first**. Give y, d and Y in each of the four cycles. What arithmetic operation does this circuit perform, and what does y hold?

(e) (1) How many states would a Moore version need?
