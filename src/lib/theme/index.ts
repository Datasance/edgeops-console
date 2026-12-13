/**
 * Colour theme (dds tokens). Dark is the console default; light uses the same
 * dds tokens. The choice is kept per browser in localStorage.
 */
export type ColorTheme = "dark" | "light";

export const THEME_STORAGE_KEY = "edgeops-console.theme";
export const DEFAULT_THEME: ColorTheme = "dark";

function isColorTheme(value: unknown): value is ColorTheme {
  return value === "dark" || value === "light";
}

export function getStoredTheme(storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage): ColorTheme {
  try {
    const value = storage?.getItem(THEME_STORAGE_KEY);
    return isColorTheme(value) ? value : DEFAULT_THEME;
  } catch {
    // localStorage unavailable (private mode, blocked storage)
    return DEFAULT_THEME;
  }
}

export function applyTheme(theme: ColorTheme, root: HTMLElement = document.documentElement): void {
  root.dataset.theme = theme;
}

export function setTheme(
  theme: ColorTheme,
  storage: Pick<Storage, "setItem"> | undefined = globalThis.localStorage,
): void {
  applyTheme(theme);
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // keep the theme for this page only
  }
}

/** Sets <html data-theme> before the first render, so there is no flash. */
export function initTheme(): ColorTheme {
  const theme = getStoredTheme();
  applyTheme(theme);
  return theme;
}
