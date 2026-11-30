package coe318.lab7;
/**
 *
 * @author rocky
 */
public abstract class Component {

    private final int node1;
    private final int node2;
    private final double value;

    /**
     * Creates a component connected between two nodes.
     *
     * @param node1 the first node 
     * @param node2 the second node
     * @param value the component's value
     * @throws IllegalArgumentException if a node is negative, both nodes are
     * the same, or the value is not a finite number
     */
    protected Component(int node1, int node2, double value) {
        if (node1 < 0 || node2 < 0) {
            throw new IllegalArgumentException("Node numbers must be 0 or greater");
        }
        if (node1 == node2) {
            throw new IllegalArgumentException("A component must connect two different nodes");
        }
        if (Double.isNaN(value) || Double.isInfinite(value)) {
            throw new IllegalArgumentException("The value must be a finite number");
        }
        this.node1 = node1;
        this.node2 = node2;
        this.value = value;
    }

    /**
     * Returns the first node this component is connected to. 
     * @return the first node
     */
    public int getNode1() {
        return node1;
    }

    /**
     * Returns the second node this component is connected to. 
     * @return the second node
     */
    public int getNode2() {
        return node2;
    }

    /**
     * Returns the value of this component.
     * @return the value (Ohms for a resistor, Volts for a voltage source)
     */
    public double getValue() {
        return value;
    }

    /**
     * Returns the uppercase letter SPICE uses for this component, (ex. "R" for a resistor.)
     * @return the SPICE prefix letter
     */
    public abstract String getSpicePrefix();

    /**
     * Returns how the value is written in a SPICE line.
     * @return the value part of the SPICE line
     */
    protected String spiceValue() {
        return String.valueOf(value);
    }

    /**
     * Returns the SPICE description of this component, (ex. @code R2 2 3 0.5}.
     * @param number the component's number among components of the same kind (1, 2, 3, etc.)
     * @return one line of SPICE (without a line terminator)
     */
    public String toSpice(int number) {
        return getSpicePrefix() + number + " " + node1 + " " + node2 + " " + spiceValue();
    }
}
