package coe318.lab7;

import org.junit.Test;
import static org.junit.Assert.*;

/**
 * JUnit tests for the Resistor class.
 *
 * @author rocky
 */
public class ResistorTest {

    /**
     * Creates the test class.
     */
    public ResistorTest() {
    }

    @Test
    public void testGetters() {
        Resistor r = new Resistor(2, 3, 5.2);
        assertEquals(2, r.getNode1());
        assertEquals(3, r.getNode2());
        assertEquals(5.2, r.getResistance(), 1e-12);
        assertEquals(5.2, r.getValue(), 1e-12);
    }

    @Test
    public void testToSpice() {
        Resistor r = new Resistor(2, 3, 5.2);
        assertEquals("R4 2 3 5.2", r.toSpice(4));
        assertEquals("R", r.getSpicePrefix());
    }

    @Test(expected = IllegalArgumentException.class)
    public void testZeroResistance() {
        new Resistor(1, 2, 0);
    }

    @Test(expected = IllegalArgumentException.class)
    public void testNegativeResistance() {
        new Resistor(1, 2, -1.0);
    }

    @Test(expected = IllegalArgumentException.class)
    public void testNegativeNode() {
        new Resistor(-1, 2, 1.0);
    }

    @Test(expected = IllegalArgumentException.class)
    public void testSameNode() {
        new Resistor(2, 2, 1.0);
    }
}
