package coe318.lab7;

import java.io.PrintStream;
import java.util.Scanner;

/**
 * Reads a circuit description from standard input, one command per line, and
 * interprets it.
 * @author rocky
 */
public class UserMain {

    private final Circuit circuit;
    private final PrintStream out;

    /**
     * Creates an interpreter that builds a new, empty circuit.
     * @param out where output (SPICE listings, messages) is printed
     */
    public UserMain(PrintStream out) {
        this.circuit = new Circuit();
        this.out = out;
    }

    /**
     * Returns the circuit built so far.
     * @return the circuit
     */
    public Circuit getCircuit() {
        return circuit;
    }

    /**
     * Interprets one line of input.
     * @param line one line of input
     * @return false if the line was the end command (stop reading), true
     * otherwise
     */
    public boolean processLine(String line) {
        String trimmed = line.trim();
        if (trimmed.isEmpty()) {
            return true;
        }
        String[] tokens = trimmed.split("\\s+");
        String command = tokens[0].toLowerCase();

        switch (command) {
            case "end":
                out.println("All Done");
                return false;
            case "spice":
                String spice = circuit.toSpice();
                if (!spice.isEmpty()) {
                    out.println(spice);
                }
                return true;
            case "r":
            case "v":
                addComponent(command, tokens, trimmed);
                return true;
            default:
                out.println("Error: unknown command: " + trimmed);
                return true;
        }
    }

    /**
     * Parses an "r" or "v" line and adds the component to the circuit.
     * @param command "r" or "v"
     * @param tokens the line split into words
     * @param line the whole line, used in error messages
     */
    private void addComponent(String command, String[] tokens, String line) {
        if (tokens.length != 4) {
            out.println("Error: expected \"" + command + " node1 node2 value\": " + line);
            return;
        }
        try {
            int node1 = Integer.parseInt(tokens[1]);
            int node2 = Integer.parseInt(tokens[2]);
            double value = Double.parseDouble(tokens[3]);
            if (command.equals("r")) {
                circuit.add(new Resistor(node1, node2, value));
            } else {
                circuit.add(new VoltageSource(node1, node2, value));
            }
        } catch (NumberFormatException e) {
            out.println("Error: nodes must be whole numbers and the value a number: " + line);
        } catch (IllegalArgumentException e) {
            out.println("Error: " + e.getMessage() + ": " + line);
        }
    }

    /**
     * Reads lines from the scanner until the end command or the end of input.
     *
     * @param in the source of input lines
     */
    public void run(Scanner in) {
        while (in.hasNextLine()) {
            if (!processLine(in.nextLine())) {
                return;
            }
        }
    }

    /**
     * Reads and interprets commands from stdin.
     * @param args not used
     */
    public static void main(String[] args) {
        new UserMain(System.out).run(new Scanner(System.in));
    }
}
