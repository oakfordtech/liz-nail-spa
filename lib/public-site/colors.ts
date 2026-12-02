export type BrandColors = { primary: string; secondary?: string };

export function normalizeHexColor(value: string): string {
  if (typeof value !== "string" || !/^#[\da-f]{6}$/i.test(value)) {
    throw new Error("Expected a solid #RRGGBB colour");
  }
  return value.toUpperCase();
}

function channels(hex: string): number[] {
  const value = normalizeHexColor(hex);
  return [1, 3, 5].map((offset) =>
    parseInt(value.slice(offset, offset + 2), 16),
  );
}

export function relativeLuminance(hex: string): number {
  const [red, green, blue] = channels(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

export function contrastRatio(first: string, second: string): number {
  const a = relativeLuminance(first);
  const b = relativeLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function meetsContrast(
  first: string,
  second: string,
  minimum: number,
): boolean {
  return contrastRatio(first, second) >= minimum;
}

// Opaque sRGB mixture: the same resolved colour is measured and sent to CSS.
export function mixColors(
  first: string,
  second: string,
  secondWeight: number,
): string {
  if (!Number.isFinite(secondWeight) || secondWeight < 0 || secondWeight > 1) {
    throw new Error("Colour mixture weight must be between 0 and 1");
  }
  const a = channels(first);
  const b = channels(second);
  return (
    "#" +
    a
      .map((value, i) =>
        Math.round(value * (1 - secondWeight) + b[i] * secondWeight)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
      .toUpperCase()
  );
}
