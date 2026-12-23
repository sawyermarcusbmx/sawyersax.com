/** Color schemes. Add one here and it appears in the selector. */
export const themes = {
  brass: {
    label: "Black and brass",
    page: "#0b0b0b", band: "#0f211c", card: "#171716", line: "#3a3935",
    heading: "#f5f1e8", body: "#b5b1a7", accent: "#e0ab4f", "accent-hover": "#f2c774",
  },
  copper: {
    label: "Charcoal and copper",
    page: "#171513", band: "#1b2a2b", card: "#24201c", line: "#4a4139",
    heading: "#f6efe6", body: "#bfb3a5", accent: "#e08a55", "accent-hover": "#f0a777",
  },
  midnight: {
    label: "Midnight and brass",
    page: "#0a1220", band: "#12264a", card: "#132034", line: "#2f4058",
    heading: "#f1f3f5", body: "#a9b5c4", accent: "#e6b45c", "accent-hover": "#f5cc84",
  },
} as const;

export type ThemeId = keyof typeof themes;
export const themeIds = Object.keys(themes) as ThemeId[];
export const THEME_KEY = "sawyersax-theme";

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && Object.hasOwn(themes, value);
}

/** The --t-* variables behind the Tailwind colors in globals.css. */
export const themeCss = themeIds
  .map((id) => {
    const vars = Object.entries(themes[id])
      .filter(([key]) => key !== "label")
      .map(([key, value]) => `--t-${key}:${value}`);
    return `[data-theme="${id}"]{${vars.join(";")}}`;
  })
  .join("");

/** Applies a saved choice before the first paint, so colors never flash. */
export const themeScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(${JSON.stringify(themeIds)}.includes(t))document.documentElement.dataset.theme=t}catch{}`;
