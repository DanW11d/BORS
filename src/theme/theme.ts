export type Theme = "light" | "dark";

export const DEFAULT_THEME: Theme = "light";
export const STORAGE_THEME_KEY = "bors.theme";

export function isTheme(value: string): value is Theme {
  return value === "light" || value === "dark";
}

export const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("${STORAGE_THEME_KEY}");
    var theme = stored === "dark" || stored === "light" ? stored : "${DEFAULT_THEME}";
    var root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.setAttribute("data-theme", theme);
  } catch (error) {
    // No-op: keep default light theme when localStorage is unavailable.
  }
})();
`;
