package coe318.lab7;

/**
 * A resistor. Resistors are not polarized, so the order of the two nodes
 * does not matter.
 *
 * @author rocky
 */
public class Resistor extends Component {

    /**
     * Creates a resistor connected between two nodes.
     *
     * @param node1 one node
     * @param node2 the other node
     * @param resistance the resistance in Ohms (must be greater than 0)
     * @throws IllegalArgumentException if the resistance is not greater than
     * 0, or the nodes are invalid
     */
    public Resistor(int node1, int node2, double resistance) {
        super(node1, node2, resistance);
        if (!(resistance > 0)) {
            throw new IllegalArgumentException("Resistance must be greater than 0");
        }
    }

    /**
     * Returns the resistance.
     *
     * @return the resistance in Ohms
     */
    public double getResistance() {
        return getValue();
    }

    /**
     * Returns "R", the SPICE letter for a resistor.
     *
     * @return "R"
     */
    @Override
    public String getSpicePrefix() {
        return "R";
    }
}
