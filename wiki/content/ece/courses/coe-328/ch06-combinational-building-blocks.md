---
title: "Ch 6: Combinational Circuit Building Blocks"
tags:
  - coe328
---
## Overview

> [!info] Readings Brown & Vranesic **§6.1–6.6** · week 6

Some combinational circuits show up so often that they're sold as ready-made chips (or used as blocks in CAD tools) so you don't have to build them from gates every time. This chapter covers **comparators**, **decoders** (including the BCD-to-7-segment decoder), **encoders**, **multiplexers**, **demultiplexers**, and **parity** generators/checkers.

## Notes

### Comparators

A comparator tells you how two binary numbers relate.

**Equality.** An **XNOR** gate is a 1-bit comparator, since its output is 1 when the two bits are equal. To compare two multi-bit numbers, XNOR each pair of matching bits and AND the results. The numbers are only equal if every bit pair matches.

![[coe-328-equality-comparator.svg]]
*Figure 6.1: A 2-bit equality comparator.*

**Magnitude (inequality).** A magnitude comparator also has $A > B$ and $A < B$ outputs. To decide, start at the **most significant bit**:

- $A_3 = 1$ and $B_3 = 0$ → $A > B$.
- $A_3 = 0$ and $B_3 = 1$ → $A < B$.
- $A_3 = B_3$ → no decision yet, so move to the next bit down and repeat.

The first bit position where the numbers differ decides the answer. If no position differs, $A = B$. Starting at the MSB works because a 1 in a higher position is worth more than all the lower bits combined (for example $1000 = 8 > 0111 = 7$), so nothing below the first difference can change the result. It's the same way you'd compare 4,821 and 4,793 by eye: scan from the left and stop at the first digit that differs.

**Try it:** flip the bits of $A$ and $B$. The scan runs from the MSB, and the first column where the bits differ is highlighted as the one that decides. It starts on $A = 1011$ and $B = 1001$ (Example 6.1b).

<div class="melon-logic" data-view="compare">Interactive magnitude comparator (open this page on the site to use it).</div>

#### Example 6.1: Comparing two numbers

(a) Is $A = 10$ equal to $B = 10$ using a 2-bit equality comparator? (b) Compare $A = 1011$ and $B = 1001$ with a magnitude comparator.

**(a)** Bit 1: $\overline{1 \oplus 1} = 1$. Bit 0: $\overline{0 \oplus 0} = 1$. AND: $1 \cdot 1 = 1$, so **$A = B$**.

**(b)** Start at the MSB:

- $A_3 = B_3 = 1$: no decision
- $A_2 = B_2 = 0$: no decision
- $A_1 = 1$, $B_1 = 0$: **$A > B$** (bit 0 doesn't matter)

Check: $11 > 9$ ✓

### Decoders

A **decoder** detects a specific bit combination (code) on its inputs and signals it with an output level. In general it has $n$ inputs and up to $2^n$ outputs.

**Decoding one code.** Think of it as a combination lock that only opens for one pattern. An AND gate is the basic decoding element because it's 1 only when every input is 1. You invert the inputs that should be 0, so that a 0 in the right place turns into a 1 at the gate. For example, to detect $1001$:

$$X = A_3\,\overline{A_2}\,\overline{A_1}\,A_0$$

For an **active-LOW** output, use a NAND gate instead.

#### Example 6.2: Decoding one code

Write the decoding expression for the code $1011$ ($A_3$ is the MSB), with an active-HIGH output and with an active-LOW output.

1. **Invert the inputs that should be 0** (only $A_2$ here):
   $$
   X = A_3\,\overline{A_2}\,A_1\,A_0 \quad (\text{AND gate, active-HIGH})
   $$
2. **Active-LOW:** use a NAND gate instead:
   $$
   \overline{X} = \overline{A_3\,\overline{A_2}\,A_1\,A_0}
   $$

The output is 1 (or 0 for active-LOW) only for $1011$.

<span class="answer-ends"></span>

> [!tip] Labeling: an $n$-bit code uses bits $A_{n-1}$ down to $A_0$ (a 4-bit code has no $A_4$), and a decoder's outputs are named $Y_0$ to $Y_{2^n-1}$. So input $110 = 6$ activates $Y_6$, which is the 7th output if you count from 1.

**Decoding every code.** A decoder with one output per input combination is called an **$n$-line-to-$2^n$-line** decoder, or a **1-of-$2^n$** decoder since exactly one output is active at a time.

- **4-line-to-16-line (1-of-16):** 4 inputs, 16 outputs, and one AND (or NAND) gate per output.
- **BCD-to-decimal (4-line-to-10-line, 1-of-10):** only the 10 valid BCD codes get an output.
- **2-line-to-4-line:** with inputs $S_1 S_0$, the outputs are $Y_0 = \overline{S_1}\,\overline{S_0}$, $Y_1 = \overline{S_1}S_0$, $Y_2 = S_1\overline{S_0}$, $Y_3 = S_1 S_0$. Each output is one **minterm**.

**Try it:** change the three inputs and see which single output goes HIGH. Turn $E$ off to disable the decoder. It starts on $101$, so $Y_5$ fires (Example 6.3).

<div class="melon-logic" data-view="decoder" data-mode="decoder">Interactive 3-to-8 decoder (open this page on the site to use it).</div>

#### Example 6.3: Which output of a 3-to-8 decoder fires?

A 3-line-to-8-line decoder has inputs $A_2A_1A_0 = 101$. Which output is active, and what gate produces it?

The input $101$ is the binary number $5$, so output $Y_5$ is the active one and the other seven are inactive. Output $Y_5$ is the minterm

$$
Y_5 = A_2\,\overline{A_1}\,A_0
$$

which is a 3-input AND with $A_1$ inverted. The whole decoder needs 8 such ANDs (one per minterm), sharing three inverters. Exactly one output is active for every input combination.

<span class="answer-ends"></span>

**BCD-to-7-segment decoder.** This takes a BCD digit and lights the right segments (a–g) of a 7-segment display to show it. Each segment is its own output function of the 4 BCD inputs, simplified with a K-map using the six invalid codes as **don't cares** ([[ch04-optimization-of-combinational-logic|Ch 4]]). For segment $a$, which is lit for digits 0, 2, 3, 5, 6, 7, 8, 9:

$$a = A + C + BD + \overline{B}\,\overline{D}$$

**Try it:** set a BCD code and see which segments light up. Each segment's expression is listed underneath.

<div class="melon-logic" data-view="sevenseg">Interactive BCD-to-7-segment decoder (open this page on the site to use it).</div>

#### Example 6.4: A 7-segment segment equation

Check that $a = A + C + BD + \overline{B}\,\overline{D}$ lights segment $a$ for digit 5 but not for digit 4.

1. **Digit 5** $= 0101$: $A = 0$, $C = 0$, $BD = 1 \cdot 1 = 1$ → $a = 1$, lit ✓
2. **Digit 4** $= 0100$: $A = 0$, $C = 0$, $BD = 1 \cdot 0 = 0$, $\overline{B}\,\overline{D} = 0 \cdot 1 = 0$ → $a = 0$, off ✓ (a "4" has no top bar)

<span class="answer-ends"></span>

<div class="melon-logic melon-deck" data-deck="segment-a">An interactive diagram (open this page on the site to use it).</div>

### Encoders

An **encoder** is the reverse of a decoder. It takes an active level on **one** of its inputs (a digit or symbol) and outputs the matching code.

**Decimal-to-BCD encoder** (10-line-to-4-line): ten inputs, one per decimal digit, and four BCD outputs. Each output bit is the OR of the digits whose BCD code has a 1 in that position:

|Output bit|Weight|1 for digits…|Expression|
|---|---|---|---|
|$A_3$|8|8, 9|$A_3 = 8 + 9$|
|$A_2$|4|4, 5, 6, 7|$A_2 = 4 + 5 + 6 + 7$|
|$A_1$|2|2, 3, 6, 7|$A_1 = 2 + 3 + 6 + 7$|
|$A_0$|1|1, 3, 5, 7, 9|$A_0 = 1 + 3 + 5 + 7 + 9$|

(Here "8 + 9" means the OR of input lines 8 and 9.) Input 0 doesn't need a gate, since all the outputs are 0 when nothing else is active.

**Reading the table by columns.** If you forget the expressions, rebuild them. Write each digit 0–9 next to its BCD code. Each output bit is one **column** of that table, and its OR gate collects every digit that has a 1 in that column. For example, the 1s in the weight-1 column are at 1, 3, 5, 7, 9, giving $A_0 = 1 + 3 + 5 + 7 + 9$. That's also why $A_0$ has five terms and $A_3$ only two: among digits 0–9, every odd digit has a 1 in the last place, but only 8 and 9 have one in the weight-8 place.

Only **one** input line is HIGH at a time, and the four outputs together form **one** 4-bit code naming that line (10 lines compressed into 4 bits, since $2^4 = 16 \ge 10$).

**Try it:** the table is the BCD code of each digit, and each output column is the OR of the highlighted rows. Line 6 is on to start (Example 6.5). Turn on a second line to see what goes wrong when two inputs are HIGH.

<div class="melon-logic" data-view="encoder">Interactive decimal-to-BCD encoder (open this page on the site to use it).</div>

#### Example 6.5: Decimal-to-BCD encoder

Input line 6 of a decimal-to-BCD encoder is HIGH (all others LOW). What are the outputs?

1. **Check which output expressions include input 6.** $A_2 = 4 + 5 + 6 + 7$ and $A_1 = 2 + 3 + 6 + 7$ do, and $A_3$ and $A_0$ don't.
2. **Outputs:** $A_3A_2A_1A_0 = 0110$, which is 6 in BCD ✓

<span class="answer-ends"></span>

**Priority encoders.** The plain encoder above assumes the inputs are **one-hot** (exactly one line HIGH), and the interactive diagram shows what goes wrong when two are. A **priority encoder** fixes that by giving each input a rank. If several inputs are HIGH at once, it encodes only the **highest-priority** one. A common chip is the 74LS148, an 8-to-3 priority encoder. One use is a compass: eight reed switches (N, NE, E, SE, S, SW, W, NW) feed the eight inputs, and the 3-bit output tells a computer which direction the needle is closest to. The same idea turns a rotary or angular position in a robot arm or a ship's navigation into a digital code.

**A 4-to-2 priority encoder** with $w_3$ ranked highest (X means either value):

|$w_3$|$w_2$|$w_1$|$w_0$|$y_1 y_0$|$z$|
|---|---|---|---|---|---|
|0|0|0|0|dd|0|
|0|0|0|1|00|1|
|0|0|1|X|01|1|
|0|1|X|X|10|1|
|1|X|X|X|11|1|

$$y_1 = w_3 + w_2 \qquad y_0 = w_3 + \overline{w_2}\,w_1 \qquad z = w_3 + w_2 + w_1 + w_0$$

The $\overline{w_2}\,w_1$ term is where the priority comes from: $w_1$ only counts when $w_2$ is off. The extra output $z$ separates "only $w_0$ is on" from "nothing is on", since both can read 00.

<div class="melon-logic melon-deck" data-deck="priority-encoder">An interactive diagram (open this page on the site to use it).</div>

### Multiplexers (data selectors)

A **multiplexer (MUX)** routes one of several data inputs onto a single output line, and the **data-select** inputs choose which one. With $n$ select lines it can choose among $2^n$ data inputs.

Think of it as a selector switch: read the select bits as a binary number, and that number is the index of the data input that reaches the output. The data inputs can be fixed 0s and 1s or changing signals.

**4-to-1 MUX:** data inputs $D_0$–$D_3$, select inputs $S_1 S_0$:

|$S_1$|$S_0$|$Y$|
|---|---|---|
|0|0|$D_0$|
|0|1|$D_1$|
|1|0|$D_2$|
|1|1|$D_3$|

$$Y = D_0\,\overline{S_1}\,\overline{S_0} + D_1\,\overline{S_1}\,S_0 + D_2\,S_1\overline{S_0} + D_3\,S_1 S_0$$

That's four 3-input ANDs, a 4-input OR, and two inverters for $\overline{S_1}$ and $\overline{S_0}$. Each AND gate is enabled by exactly one select combination (it's a decoder built into the MUX). The 2-to-1 MUX from [[ch02-intro-to-logic-circuits|Ch 2]], $f = \overline{s}\,x_1 + s\,x_2$, is the smallest case.

**Try it:** set the data inputs and the select lines, and the selected path lights up through the MUX.

<div class="melon-logic" data-view="mux">Interactive 4-to-1 multiplexer (open this page on the site to use it).</div>

#### Example 6.6: Multiplexer output waveform

A 4-to-1 MUX has $D_0 = 1$, $D_1 = 0$, $D_2 = 1$, $D_3 = 0$ held constant. The select lines step through $S_1S_0 = 00, 01, 10, 11, 10, 00$. What is $Y$ in each interval?

|$S_1S_0$|00|01|10|11|10|00|
|---|---|---|---|---|---|---|
|Selected|$D_0$|$D_1$|$D_2$|$D_3$|$D_2$|$D_0$|
|$Y$|1|0|1|0|1|1|

<span class="answer-ends"></span>

**A MUX as a logic function generator.** A $2^n$-to-1 MUX can implement **any** function of $n$ variables. Connect the variables to the select lines, and tie each data input to the function's output for that row (HIGH for 1, LOW for 0). The MUX then just looks up the truth table, like an FPGA LUT ([[ch03-implementation-technology|Ch 3]]). This usually replaces several gate chips with one MUX chip.

There's also a smaller trick, where a $2^{n-1}$-to-1 MUX can do an $n$-variable function. Put $n - 1$ variables on the select lines and feed each data input with $0$, $1$, the last variable, or its complement (see Example 6.7).

The last variable (say $C$) has no select line of its own, so it has to enter through the data inputs. The select variables pick one data input, and the two truth-table rows with that select value differ only in $C$. Compare the two outputs with $C$:

|$Y$ when $C = 0$|$Y$ when $C = 1$|Connect to the data input|
|---|---|---|
|0|0|$0$|
|0|1|$C$|
|1|0|$\overline{C}$|
|1|1|$1$|

#### Example 6.7: A MUX as a function generator

Implement $Y = \sum m(0, 3, 5, 6)$ (variables $A$, $B$, $C$; $A$ is the MSB) using (a) an 8-to-1 MUX and (b) a 4-to-1 MUX.

**(a)** Connect $A$, $B$, $C$ to the three select lines. Tie $D_0$, $D_3$, $D_5$, $D_6$ **HIGH** and $D_1$, $D_2$, $D_4$, $D_7$ **LOW**.

**(b)** Connect $A$, $B$ to $S_1$, $S_0$. For each pair of rows with the same $AB$, see how $Y$ depends on $C$:

|$AB$|$Y$ when $C = 0$|$Y$ when $C = 1$|Data input|
|---|---|---|---|
|00|1|0|$D_0 = \overline{C}$|
|01|0|1|$D_1 = C$|
|10|0|1|$D_2 = C$|
|11|1|0|$D_3 = \overline{C}$|

That's one 4-to-1 MUX and one inverter. (This function is $\overline{A \oplus B \oplus C}$, which would otherwise need two XOR-type gates.)

<span class="answer-ends"></span>

<div class="melon-logic melon-deck" data-deck="mux-function">Step-by-step slides (open this page on the site to use it).</div>

### Synthesizing functions with Shannon's expansion

> [!info] What you're learning
> - **About:** A systematic way to build any function out of small multiplexers.
> - **Goal:** Split a function around one variable and feed the two halves to a 2-to-1 MUX.
> - **Connects to:** The MUX as a function generator above, and the lookup tables in Ch 3.

Example 6.7 tied each data input to a constant or a single literal. When the data inputs would need to be bigger expressions, use **Shannon's expansion theorem**. Any function can be split around any one of its variables, say $A$:

$$
f(A, B, C) = \overline{A}\,f(0, B, C) + A\,f(1, B, C)
$$

$f(0,B,C)$ is the **cofactor** of $f$ with respect to $\overline{A}$: the function with $A$ forced to 0. $f(1,B,C)$ is the cofactor with $A$ forced to 1. To get a cofactor by hand, type the value in wherever $A$ appears: any term that becomes 0 drops out, and a factor that becomes 1 disappears from its term. Then simplify what is left (absorption, $X + XY = X$, is often enough). The data inputs are only the two cofactors; the $\overline{A}$ and $A$ in front of them are handled by the select line. This is exactly what a 2-to-1 MUX does, with $A$ on the select line, $D_0 = f(0,B,C)$ and $D_1 = f(1,B,C)$. The cofactors are simpler functions of fewer variables, so you can split them again around another variable, until every data input is a constant or a single literal. The result depends on which variable you pick first, and some choices are much smaller than others. The theorem can also be used on two variables at once, which gives four cofactors for a 4-to-1 MUX.

#### Example 6.7b: Majority function from 2-to-1 MUXes

Implement $f = AB + AC + BC$ using only 2-to-1 MUXes.

1. **Split around $A$.** With $A = 0$: $f(0,B,C) = BC$. With $A = 1$: $f(1,B,C) = B + C$. So $f = \overline{A}\,(BC) + A\,(B + C)$, and a MUX with select $A$ has $D_0 = BC$ and $D_1 = B + C$.
2. **Split $D_0 = BC$ around $B$.** With $B = 0$ it is 0, and with $B = 1$ it is $C$. So $D_0$ is a MUX with select $B$, $D_0' = 0$ and $D_1' = C$.
3. **Split $D_1 = B + C$ around $B$.** With $B = 0$ it is $C$, and with $B = 1$ it is 1. So $D_1$ is a MUX with select $B$, $D_0'' = C$ and $D_1'' = 1$.
4. **Result.** Three 2-to-1 MUXes: the output MUX is selected by $A$, and the two MUXes feeding it are both selected by $B$ and fed from $C$, 0 and 1.

(Check $A=0$, $B=1$, $C=1$: the output MUX picks $D_0$, whose MUX has $B = 1$, so it passes $C = 1$. And $f = 0 + 0 + 1 = 1$ ✓.)

<span class="answer-ends"></span>

<div class="melon-logic melon-deck" data-deck="shannon">Step-by-step slides (open this page on the site to use it).</div>

### Demultiplexers

A **demultiplexer (DEMUX)** is the reverse of a MUX. It takes data from **one** line and sends it to **one of several** output lines, chosen by the select inputs. It's also called a **data distributor**.

**1-to-4 DEMUX:** the data input goes to all four AND gates, and the select lines enable only one of them:

$$D_0 = \text{Data}\cdot\overline{S_1}\,\overline{S_0}, \quad D_1 = \text{Data}\cdot\overline{S_1}S_0, \quad D_2 = \text{Data}\cdot S_1\overline{S_0}, \quad D_3 = \text{Data}\cdot S_1S_0$$

The unselected outputs stay at 0. Watch the names: here $D_0$–$D_3$ are **outputs**, while on a MUX the same names are data **inputs**.

#### Example 6.8: Demultiplexer

Serial data $1, 0, 1, 1$ arrives on the data input of a 1-to-4 DEMUX, one bit per interval, while the select lines go $S_1S_0 = 00, 01, 10, 11$. Where does each bit end up?

|Interval|1|2|3|4|
|---|---|---|---|---|
|$S_1S_0$|00|01|10|11|
|Data in|1|0|1|1|
|$D_0$|**1**|0|0|0|
|$D_1$|0|**0**|0|0|
|$D_2$|0|0|**1**|0|
|$D_3$|0|0|0|**1**|

Each bit only shows up on the selected output during its interval, and the other outputs stay 0.

<span class="answer-ends"></span>

**Try it:** this is the same 3-to-8 circuit as in the decoder section. The select lines pick an output, and the output copies the data line (the old enable input). Set Data to 0 and the selected output goes to 0 too.

<div class="melon-logic" data-view="decoder" data-mode="demux">Interactive demultiplexer (open this page on the site to use it).</div>

**A decoder is a DEMUX.** A decoder with an enable input already has this structure. Use the decoder inputs as the **select** lines and the **enable** as the data input. For example, a 4-line-to-16-line decoder with two active-LOW chip-select inputs works as a 1-to-16 DEMUX, where one chip select carries the data and the other is held LOW to enable the chip.

### Parity generators and checkers

Bits can flip in transit or in storage, and the receiver cannot tell by looking, since any bit pattern is valid data. **Parity** is a simple way to detect a single-bit error. An extra **parity bit** is sent along with the data so the total number of 1s is:

- **Even parity:** even
- **Odd parity:** odd

The parity bit is not a flag saying "the count is even". It is a filler bit that **makes** the total even (or odd). With even parity, $P = 1$ when the data has an odd number of 1s: $1001$ gets $P = 0$ and $1000$ gets $P = 1$.

The key fact is that the XOR (sum without carries) of an **even** number of 1s is **0**, and of an **odd** number of 1s it's **1**. So XORing all the bits together counts the 1s mod 2:

$$X = b_{n-1} \oplus \cdots \oplus b_1 \oplus b_0$$

- **Generator:** XOR the data bits. For **even** parity the parity bit is $X$; for **odd** parity it's $\overline{X}$.
- **Checker:** XOR all the received bits **including the parity bit**. For even parity, $X = 0$ means OK and $X = 1$ means an error (for odd parity it's the other way around).

A single flipped bit always changes the count of 1s by one, so it always gets caught. Two flipped bits cancel out and don't.

**Try it:** the data starts at $1011001$ with even parity (Example 6.9a). Flip one received bit and the checker catches it. Flip a second one and the error is missed.

<div class="melon-logic" data-view="parity">Interactive parity generator and checker (open this page on the site to use it).</div>

#### Example 6.9: Parity

(a) Find the even and odd parity bits for the data $1011001$. (b) The byte $1101\,0110$ (7 data bits + even parity bit) is received. Is there an error?

**(a)** The data has four 1s (even), so $X = 1 \oplus 0 \oplus 1 \oplus 1 \oplus 0 \oplus 0 \oplus 1 = 0$.

- Even parity bit: **0** (the total stays at four 1s)
- Odd parity bit: **1** (makes five 1s)

**(b)** The received byte has five 1s, so the checker outputs $X = 1$. With even parity that means **there's an error** (at least one bit flipped).

## Key formulas

**2-bit equality comparator**

$$
(A = B) = \overline{A_1 \oplus B_1}\;\cdot\;\overline{A_0 \oplus B_0} \tag{6.1}
$$

- $A_1 A_0$, $B_1 B_0$: the two 2-bit numbers being compared

**Decoder outputs**

$$
\text{outputs} \le 2^n \tag{6.2}
$$

- $n$: number of input lines. Each output is one minterm of the inputs.

**4-to-1 multiplexer**

$$
Y = D_0\,\overline{S_1}\,\overline{S_0} + D_1\,\overline{S_1}\,S_0 + D_2\,S_1\overline{S_0} + D_3\,S_1 S_0 \tag{6.3}
$$

- $D_0$–$D_3$: data inputs
- $S_1 S_0$: select inputs; the binary number $S_1S_0$ is the index of the data input passed to $Y$

**1-to-4 demultiplexer**

$$
D_i = \text{Data} \cdot m_i(S_1, S_0) \tag{6.4}
$$

- $m_i$: the minterm of the select lines for output $i$ (e.g. $m_2 = S_1\overline{S_0}$)

**Parity**

$$
X = b_{n-1} \oplus \cdots \oplus b_1 \oplus b_0 \tag{6.5}
$$

- $X = 1$ when the bits contain an odd number of 1s

## Common mistakes

- Comparing magnitudes from the **LSB**. Always start at the MSB, because the first difference decides.
- Mixing up decoders and encoders. A **decoder** turns a code into one active line and an **encoder** turns one active line into a code.
- Reading the select lines in the wrong order. $S_1$ is the MSB, so $S_1S_0 = 10$ selects $D_2$, not $D_1$.
- Thinking unselected DEMUX outputs "hold" their old value. They're 0.
- Tying data inputs to the wrong rows for a MUX function generator (check that the select variables are wired MSB-first, same as the truth table).
- Thinking parity can **correct** errors or catch two-bit errors. It only detects an odd number of flipped bits.
