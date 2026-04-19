import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#1B2A4A",
        teal: "#2E8B8B",
        "light-bg": "#F0F5F5",
      },
    },
  },
  plugins: [],
};
export default config;
