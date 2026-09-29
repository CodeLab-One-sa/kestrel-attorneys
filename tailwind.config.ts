import type { Config } from "tailwindcss";

// Every colour is sampled from the approved Kestrel logo.
// Contrast (WCAG): gold on ink 6.4:1, gold-deep on cream 5.3:1, paper on ink 15.8:1.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17120C",          // logo reversed background
        "ink-2": "#211A12",      // raised surface on dark
        "ink-3": "#2C2418",      // borders and dividers on dark
        gold: "#B59257",         // logo symbol
        "gold-light": "#C9A870", // hover on dark
        "gold-deep": "#7A5C2A",  // gold text on cream (AA)
        cream: "#F2ECE2",        // logo light background
        "cream-2": "#E8DFD1",    // raised surface on cream
        paper: "#F5EBDB",        // logo wordmark on dark
        "muted-d": "#A8A091",    // secondary text on dark (7.2:1)
        "muted-l": "#5E564A",    // secondary text on cream (6.2:1)
        error: "#9A2A1A",        // form errors on cream
      },
      fontFamily: {
        // Castoro: closest Google Fonts match to the KESTREL wordmark
        serif: ["var(--font-castoro)"],
        // Red Hat Display: closest match to ATTORNEYS INC.
        sans: ["var(--font-redhat)"],
      },
      letterSpacing: { label: "0.28em", wordmark: "0.18em" },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
};
export default config;
