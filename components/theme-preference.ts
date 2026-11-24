export const themeStorageKey = "portfolio-theme";

export const loadThemePreference = `
try {
  if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {}
`;
