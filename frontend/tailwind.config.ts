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
        // Primary brand colors
        primary: {
          DEFAULT: "#0E947A",
          50: "#E6F5F2",
          100: "#CCEBe5",
          200: "#99D7CB",
          300: "#66C3B1",
          400: "#33AF97",
          500: "#0E947A",
          600: "#0B7662",
          700: "#085949",
          800: "#063B31",
          900: "#031E18",
        },
        // Navy blue for headings and dark backgrounds
        navy: {
          DEFAULT: "#0F2E54",
          50: "#E7EBF0",
          100: "#CFD7E1",
          200: "#9FAFC3",
          300: "#6F87A5",
          400: "#3F5F87",
          500: "#0F2E54",
          600: "#0C2543",
          700: "#091C32",
          800: "#061222",
          900: "#030911",
        },
        // Medium blue for secondary accents
        accent: {
          DEFAULT: "#3C91E6",
          50: "#EBF4FC",
          100: "#D7E9F9",
          200: "#AFD3F3",
          300: "#87BDED",
          400: "#5FA7E7",
          500: "#3C91E6",
          600: "#2074C9",
          700: "#185797",
          800: "#103A65",
          900: "#081D32",
        },
        // Dark green for footer
        "dark-green": {
          DEFAULT: "#0A4232",
          50: "#E6EDEB",
          100: "#CDDBD7",
          200: "#9BB7AF",
          300: "#699387",
          400: "#376F5F",
          500: "#0A4232",
          600: "#083528",
          700: "#06281E",
          800: "#041A14",
          900: "#020D0A",
        },
        // Utility grays
        gray: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-right": "slideInRight 0.5s ease-out",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
