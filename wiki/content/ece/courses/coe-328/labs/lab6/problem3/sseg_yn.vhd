-- Problem 3: 7-segment decoder that draws 'y' or 'n'.
-- Active-low like sseg.vhd: '0' = segment ON. Bit order is a b c d e f g.
--
--      a           'y' = b c d f g ON        'n' = c e g ON
--    f   b          |   |
--      g             ---                      ---
--    e   c              |                    |   |
--      d             ---
LIBRARY ieee;
USE ieee.std_logic_1164.all;

ENTITY sseg_yn IS
  PORT ( yn   : IN  STD_LOGIC;                    -- '1' -> y, '0' -> n
         leds : OUT STD_LOGIC_VECTOR(1 TO 7) );
END sseg_yn;

ARCHITECTURE Behavior OF sseg_yn IS
BEGIN
  --                          abcdefg
  leds <= "1000100" WHEN yn = '1' ELSE   -- y
          "1101010";                     -- n
END Behavior;
