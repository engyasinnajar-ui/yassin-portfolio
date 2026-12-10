import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { navy: "#0a1628", navy2: "#0f2038", electric: "#2f8bff", gold: "#d9b25f" } } },
  plugins: [],
};
export default config;
