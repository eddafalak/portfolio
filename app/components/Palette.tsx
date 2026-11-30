/** Pick dark or light text for a background colour (WCAG relative luminance). */
function inkFor(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.4 ? "#000D29" : "#FAF9F7";
}

/**
 * Brand palette: stacked colour bands, each labelled top-left with its name and hex.
 * Text and padding scale with the palette's own width (container units), so a small palette on a phone
 * looks like a scaled-down copy of the desktop one.
 */
export function Palette({
  colors,
  className,
}: {
  colors: { name: string; hex: string; weight?: number }[];
  className: string;
}) {
  return (
    <div
      className={`reveal @container flex flex-col overflow-hidden rounded-[5px] ${className}`}
      role="img"
      aria-label={`Colour palette: ${colors.map((c) => `${c.name} ${c.hex}`).join(", ")}`}
    >
      {colors.map((c) => (
        <div
          key={c.hex}
          className="flex min-h-0 items-start justify-between gap-[3cqw] p-[4cqw] text-[clamp(8px,3.9cqw,15.4px)] leading-none"
          style={{
            backgroundColor: c.hex,
            color: inkFor(c.hex),
            flexGrow: c.weight ?? 1,
            flexBasis: 0,
          }}
        >
          <span>{c.name}</span>
          <span className="tabular-nums opacity-70">{c.hex}</span>
        </div>
      ))}
    </div>
  );
}
