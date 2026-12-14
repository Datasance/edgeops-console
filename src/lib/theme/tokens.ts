/**
 * Read dds tokens at runtime for libraries that need colour values rather
 * than CSS classes (charts, terminal). Falls back to the dds dark values.
 */
export function readToken(
  name: string,
  fallback: string,
  root: HTMLElement | undefined = globalThis.document?.documentElement,
): string {
  if (!root || typeof getComputedStyle !== "function") return fallback;
  const value = getComputedStyle(root).getPropertyValue(name).trim();
  return value || fallback;
}

export function currentThemeMode(
  root: HTMLElement | undefined = globalThis.document?.documentElement,
): "dark" | "light" {
  return root?.dataset.theme === "light" ? "light" : "dark";
}

/** dds chart series order (tokens.json "chart"); group the rest as Other. */
export function chartSeriesColors(): string[] {
  return [
    readToken("--ds-navy-700", "#1E5E8D"),
    readToken("--ds-teal-500", "#0E9F9A"),
    readToken("--ds-violet-500", "#7E6FFF"),
    readToken("--ds-navy-300", "#9CC8EE"),
    readToken("--ds-teal-300", "#88D2CE"),
    readToken("--ds-neutral-400", "#A0A5AC"),
  ];
}

/** xterm theme: dds code surface, teal cursor; ANSI colours stay readable. */
export function terminalTheme() {
  const background = readToken("--ds-code-bg", "#0A1A2A");
  return {
    background,
    foreground: readToken("--ds-code-text", "#E8EAED"),
    cursor: readToken("--ds-accent", "#48B9B3"),
    cursorAccent: background,
    selectionBackground: readToken("--ds-navy-700", "#1E5E8D"),
    black: "#484f58",
    red: "#ff7b72",
    green: "#7ee787",
    yellow: "#f2cc60",
    blue: "#79c0ff",
    magenta: "#bc8cff",
    cyan: "#56d4dd",
    white: "#f0f6fc",
    brightBlack: "#6e7681",
    brightRed: "#ffa198",
    brightGreen: "#56d364",
    brightYellow: "#e3b341",
    brightBlue: "#58a6ff",
    brightMagenta: "#bc8cff",
    brightCyan: "#39c5cf",
    brightWhite: "#b1bac4",
  };
}

/** Surface and text colours for chart labels and HTML tooltips, read from dds tokens. */
export function chartUiColors() {
  return {
    text: readToken("--ds-text", "#F4F6F8"),
    muted: readToken("--ds-text-muted", "#C3C7CC"),
    border: readToken("--ds-border", "#22344A"),
    surface: readToken("--ds-surface", "#0B1F33"),
    raised: readToken("--ds-surface-raised", "#12293F"),
  };
}
