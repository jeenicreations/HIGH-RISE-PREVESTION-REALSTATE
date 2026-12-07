import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#0D0D0C",
          900: "#161614",
          800: "#23221F",
          700: "#36342F",
        },
        travertine: {
          50: "#FCFBF8",
          100: "#F6F3EC",
          200: "#EAE3D5",
          300: "#D7CEBC",
        },
        bronze: {
          300: "#E2C6A0",
          400: "#C69F6E",
          500: "#A8804E",
          600: "#876338",
        },
        forest: {
          950: "#111A15",
          900: "#19261F",
          800: "#24362D",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
