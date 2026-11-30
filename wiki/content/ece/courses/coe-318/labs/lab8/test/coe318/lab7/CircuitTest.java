package coe318.lab7;

import org.junit.Test;
import static org.junit.Assert.*;

/**
 * JUnit tests for the Circuit class.
 *
 * @author rocky
 */
public class CircuitTest {

    /**
     * Creates the test class.
     */
    public CircuitTest() {
    }

    /**
     * A new circuit has no components and an empty SPICE listing.
     */
    @Test
    public void testEmptyCircuit() {
        Circuit c = new Circuit();
        assertEquals(0, c.size());
        assertEquals("", c.toSpice());
    }

    @Test
    public void testAddAndSize() {
        Circuit c = new Circuit();
        Resistor r = new Resistor(1, 2, 0.25);
        VoltageSource v = new VoltageSource(1, 0, 2.0);
        c.add(v);
        c.add(r);
        assertEquals(2, c.size());
        assertSame(v, c.getComponents().get(0));
        assertSame(r, c.getComponents().get(1));
    }

    @Test(expected = IllegalArgumentException.class)
    public void testAddNull() {
        new Circuit().add(null);
    }

    @Test
    public void testToSpiceHandoutExample() {
        Circuit c = new Circuit();
        c.add(new VoltageSource(1, 0, 2.0));
        c.add(new Resistor(1, 2, 0.25));
        c.add(new VoltageSource(2, 0, 3));
        c.add(new Resistor(2, 3, 0.5));
        c.add(new Resistor(3, 0, 1.0));
        String expected = "V1 1 0 DC 2.0\n"
                + "R1 1 2 0.25\n"
                + "V2 2 0 DC 3.0\n"
                + "R2 2 3 0.5\n"
                + "R3 3 0 1.0";
        assertEquals(expected, c.toSpice());
        // Calling it again gives the same numbering.
        assertEquals(expected, c.toSpice());
    }

    @Test
    public void testToSpiceKeepsPolarity() {
        Circuit c = new Circuit();
        c.add(new VoltageSource(0, 1, -2.0));
        assertEquals("V1 0 1 DC -2.0", c.toSpice());
    }

    @Test(expected = UnsupportedOperationException.class)
    public void testGetComponentsIsReadOnly() {
        Circuit c = new Circuit();
        c.getComponents().add(new Resistor(1, 0, 1.0));
    }
}
