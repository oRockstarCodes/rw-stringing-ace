// One line of display lettering, stretched to exactly the width of its box.
const WideLine = ({ text, width }: { text: string; width: number }) => (
  <svg viewBox={`0 0 ${width} 150`} aria-hidden="true" className="block w-full fill-foreground">
    <text
      x="0"
      y="132"
      textLength={width}
      lengthAdjust="spacingAndGlyphs"
      style={{ fontFamily: "-apple-system, BlinkMacSystemFont, Inter, sans-serif", fontWeight: 700, fontSize: 176 }}
    >
      {text}
    </text>
  </svg>
);

export default WideLine;
