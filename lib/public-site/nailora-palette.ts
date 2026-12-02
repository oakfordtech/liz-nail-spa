import {
  meetsContrast,
  mixColors,
  normalizeHexColor,
  type BrandColors,
} from "./colors.ts";

const base = {
  background: "#FBF1EB",
  text: "#240115",
  primary: "#8C2155",
  primaryHover: "#72073B",
  support: "#F2E0DF",
  supportHover: "#EAD2D5",
} as const;

export const DEFAULT_NAILORA_PALETTE = Object.freeze({
  background: base.background,
  text: base.text,
  accent: base.primary,
  muted: base.primaryHover,
  support: base.support,
  "support-hover": base.supportHover,
  button: base.primary,
  "on-button": base.background,
  "button-hover": base.primaryHover,
  "on-button-hover": base.background,
  "button-border": "transparent",
  "button-hover-border": "transparent",
  focus: base.primary,
  border: `${base.primary}26`,
  "subtle-border": `${base.primary}1A`,
  "image-overlay": "#00000099",
  "on-image": "#FFFFFF",
  info: base.support,
  "on-info": base.primaryHover,
  footer: base.text,
  "on-footer": base.background,
  "muted-on-footer": base.supportHover,
  "footer-border": `${base.supportHover}33`,
  "on-footer-action": base.support,
  "footer-action-border": base.support,
});

export type NailoraPalette = {
  readonly [Key in keyof typeof DEFAULT_NAILORA_PALETTE]: string;
};
export type BrandAdjustmentRole =
  | "accent"
  | "buttonText"
  | "hoverText"
  | "focus"
  | "footerText"
  | "footerActionText"
  | "buttonBorder"
  | "hoverBorder";
export type BrandAdjustment = {
  role: BrandAdjustmentRole;
  proposedColor: string;
  appliedColor: string;
};
export type ResolvedNailoraBranding = {
  brand?: BrandColors;
  palette: NailoraPalette;
  adjustments: readonly BrandAdjustment[];
};

export function resolveNailoraBranding(
  input?: BrandColors,
): ResolvedNailoraBranding {
  if (input === undefined)
    return { palette: DEFAULT_NAILORA_PALETTE, adjustments: [] };

  const brand: BrandColors = { primary: normalizeHexColor(input.primary) };
  if (input.secondary !== undefined)
    brand.secondary = normalizeHexColor(input.secondary);
  const adjustments: BrandAdjustment[] = [];
  const pick = (
    role: BrandAdjustmentRole,
    proposed: string,
    backgrounds: readonly string[],
    minimum = 4.5,
    candidates: readonly string[] = [proposed, "#FFFFFF", "#000000"],
  ) => {
    const selected = candidates.find((color) =>
      backgrounds.every((background) =>
        meetsContrast(color, background, minimum),
      ),
    );
    if (!selected)
      throw new Error(`No accessible colour for Nailora role: ${role}`);
    if (selected !== proposed)
      adjustments.push({
        role,
        proposedColor: proposed,
        appliedColor: selected,
      });
    return selected;
  };

  const background = "#FFFFFF";
  const text = "#1A1A1A";
  const support = mixColors(brand.primary, background, 0.92);
  const supportHover = mixColors(support, "#000000", 0.04);
  const surfaces = [background, support, supportHover];
  const darkened = [0, 0.25, 0.5, 0.75, 1].map((weight) =>
    mixColors(brand.primary, "#000000", weight),
  );
  const accent = pick("accent", brand.primary, surfaces, 4.5, darkened);
  const focus = pick("focus", brand.primary, surfaces, 3, darkened);
  const hover = mixColors(brand.primary, "#000000", 0.12);
  const buttonText = pick("buttonText", background, [brand.primary]);
  const hoverText = pick("hoverText", buttonText, [hover]);
  const border = (role: "buttonBorder" | "hoverBorder", fill: string) => {
    if (meetsContrast(fill, background, 3)) return "transparent";
    const selected = pick(role, fill, [background, fill], 3, darkened);
    return selected;
  };
  const footerText = pick("footerText", background, [brand.primary]);
  const footerActionCandidate = brand.secondary ?? footerText;
  const footerActionText = pick(
    "footerActionText",
    footerActionCandidate,
    [brand.primary],
    4.5,
    [footerActionCandidate, footerText],
  );

  return {
    brand,
    palette: {
      ...DEFAULT_NAILORA_PALETTE,
      background,
      text,
      accent,
      muted: text,
      support,
      "support-hover": supportHover,
      button: brand.primary,
      "on-button": buttonText,
      "button-hover": hover,
      "on-button-hover": hoverText,
      "button-border": border("buttonBorder", brand.primary),
      "button-hover-border": border("hoverBorder", hover),
      focus,
      border: `${brand.primary}26`,
      "subtle-border": `${brand.primary}1A`,
      info: brand.primary,
      "on-info": footerText,
      footer: brand.primary,
      "on-footer": footerText,
      "muted-on-footer": footerText,
      "footer-border": `${footerText}33`,
      "on-footer-action": footerActionText,
      "footer-action-border": footerActionText,
    },
    adjustments,
  };
}
