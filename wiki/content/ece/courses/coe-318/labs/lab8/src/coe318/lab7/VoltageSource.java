package coe318.lab7;

/**
 * A DC voltage source.
 * @author rocky
 */
public class VoltageSource extends Component {

    /**
     * Creates a DC voltage source.
     *
     * @param positiveNode the node connected to the positive side
     * @param negativeNode the node connected to the negative side
     * @param voltage the voltage in Volts (may be zero or negative)
     * @throws IllegalArgumentException if the nodes are invalid
     */
    public VoltageSource(int positiveNode, int negativeNode, double voltage) {
        super(positiveNode, negativeNode, voltage);
    }

    /**
     * Returns the voltage.
     * @return the voltage in Volts
     */
    public double getVoltage() {
        return getValue();
    }

    /**
     * Returns "V", the SPICE letter for a voltage source.
     * @return "V"
     */
    @Override
    public String getSpicePrefix() {
        return "V";
    }

    /**
     * Returns the value with the DC keyword in front, as SPICE expects.
     * @return for example "DC 2.0"
     */
    @Override
    protected String spiceValue() {
        return "DC " + super.spiceValue();
    }
}
