-- Problem 3, version (a): show 'y' if the FSM's student_id digit is odd, 'n' otherwise.
-- The ALU still runs the Problem 1 operations (the manual says to keep the
-- Problem 1 microcode). New output: yn = '1' means 'y', '0' means 'n'.
--
-- How "odd" is tested: a binary number is odd exactly when its last bit is 1,
-- so yn is just student_id(0).
--
-- yn is NOT clocked, so it changes together with the student_id display.
-- (Result is clocked, so it shows up one clock later, like in Problem 1.)
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity ALU is
  port ( Clock      : in  std_logic;
         A, B       : in  unsigned(7 downto 0);
         student_id : in  unsigned(3 downto 0);   -- digit from the FSM
         OP         : in  unsigned(15 downto 0);
         Neg        : out std_logic;
         R1         : out unsigned(3 downto 0);
         R2         : out unsigned(3 downto 0);
         yn         : out std_logic);             -- NEW: '1' = odd -> 'y'
end ALU;

architecture calculation of ALU is
  signal Reg1, Reg2, Result : unsigned(7 downto 0) := (others => '0');
begin
  Reg1 <= A;
  Reg2 <= B;

  yn <= student_id(0);                            -- odd test

  process (Clock)
  begin
    if rising_edge(Clock) then
      Neg <= '0';
      case OP is
        when "0000000000000001" => Result <= Reg1 + Reg2;          -- sum
        when "0000000000000010" =>                                  -- diff
          if Reg1 < Reg2 then
            Result <= Reg2 - Reg1;
            Neg    <= '1';
          else
            Result <= Reg1 - Reg2;
          end if;
        when "0000000000000100" => Result <= not Reg1;              -- NOT A
        when "0000000000001000" => Result <= Reg1 nand Reg2;        -- NAND
        when "0000000000010000" => Result <= Reg1 nor Reg2;         -- NOR
        when "0000000000100000" => Result <= Reg1 and Reg2;         -- AND
        when "0000000001000000" => Result <= Reg1 xor Reg2;         -- XOR
        when "0000000010000000" => Result <= Reg1 or Reg2;          -- OR
        when "0000000100000000" => Result <= Reg1 xnor Reg2;        -- XNOR
        when others => null;
      end case;
    end if;
  end process;

  R1 <= Result(3 downto 0);
  R2 <= Result(7 downto 4);
end calculation;
