type ColorPaletteProps = { colors: string[] };

export default function ColorPalette({ colors }: ColorPaletteProps) {
  return (
    <section aria-labelledby="palette-heading">
      <h3 id="palette-heading">Color palette</h3>
      <ul className="palette">
        {colors.map((color) => (
          <li
            key={color}
            aria-label={color}
            title={color}
            style={{ backgroundColor: color }}
          />
        ))}
      </ul>
    </section>
  );
}
