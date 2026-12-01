-- Problem 2, version (a): modified ALU core.
-- Same entity name and ports as Problem 1, so it drops into a copy of the
-- Problem 1 project with no rewiring. Only the 9 operations changed.
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity ALU is
  port ( Clock      : in  std_logic;
         A, B       : in  unsigned(7 downto 0);
         student_id : in  unsigned(3 downto 0);
         OP         : in  unsigned(15 downto 0);
         Neg        : out std_logic;
         R1         : out unsigned(3 downto 0);   -- lower 4 bits of Result
         R2         : out unsigned(3 downto 0));  -- upper 4 bits of Result
end ALU;

architecture calculation of ALU is
  signal Reg1, Reg2, Result : unsigned(7 downto 0) := (others => '0');
begin
  Reg1 <= A;
  Reg2 <= B;
  Neg  <= '0';                                    -- no operation here is negative

  process (Clock)
  begin
    if rising_edge(Clock) then
      case OP is
        when "0000000000000001" =>                -- 1: increment A by 2
          Result <= Reg1 + 2;
        when "0000000000000010" =>                -- 2: shift B right 2, fill with 0
          Result <= "00" & Reg2(7 downto 2);
        when "0000000000000100" =>                -- 3: shift A right 4, fill with 1
          Result <= "1111" & Reg1(7 downto 4);
        when "0000000000001000" =>                -- 4: Min(A, B)
          if Reg1 < Reg2 then
            Result <= Reg1;
          else
            Result <= Reg2;
          end if;
        when "0000000000010000" =>                -- 5: rotate A right 2
          Result <= Reg1(1 downto 0) & Reg1(7 downto 2);
        when "0000000000100000" =>                -- 6: reverse bit order of B
          for i in 0 to 7 loop                    -- bit 0 <-> bit 7, bit 1 <-> bit 6, ...
            Result(i) <= Reg2(7 - i);
          end loop;
        when "0000000001000000" =>                -- 7: A XOR B
          Result <= Reg1 xor Reg2;
        when "0000000010000000" =>                -- 8: (A + B) - 4
          Result <= Reg1 + Reg2 - 4;
        when "0000000100000000" =>                -- 9: all bits high
          Result <= "11111111";
        when others =>
          null;
      end case;
    end if;
  end process;

  R1 <= Result(3 downto 0);
  R2 <= Result(7 downto 4);
end calculation;
