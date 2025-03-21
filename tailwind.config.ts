import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      
        fontFamily: {
          montserrat: ["Montserrat", "sans-serif"], 
        },
        
      
      
      animation: {
        "bg-scroll": "bgScroll 10s linear infinite",
      },
      keyframes: {
        bgScroll: {
          "0%": { backgroundPosition: "100%" },
          "100%": { backgroundPosition: "0%" },
        },
      },
    },
    screens: {
      xs: "480px", // Custom breakpoint for extra small screens
      sm: "640px", // Default small breakpoint
      md: "768px", // Default medium breakpoint
      lg: "1155px", // Default large breakpoint
      xl: "1280px", // Default extra large breakpoint
      pcwidth: "1190px",
      "2xl": "1536px", // Default 2xl breakpoint
      "3xl": "1620px",
      "max-md": { max: "767px" }, // Custom max-width for medium screens
    },
  },
  plugins: [],
} satisfies Config;
