/** sessionStorage key: set once the intro preloader has played. */
export const INTRO_KEY = "ss-intro-seen";

/** localStorage key for the colour theme the visitor picked ("light" or "dark"). */
export const THEME_KEY = "ss-theme";

/** Browser bar colour for each theme (matches --color-ink). */
export const THEME_COLORS = { dark: "#0a0a0a", light: "#f6f4f1" } as const;
