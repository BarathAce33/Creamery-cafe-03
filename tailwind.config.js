/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        cream: {
          50: "#FBF8F2",
          100: "#F6F0E5",
          200: "#EDE3D1",
          300: "#E2D3B8",
        },
        espresso: {
          950: "#140D08",
          900: "#1E1410",
          800: "#2A1D16",
          700: "#3A2A20",
        },
        caramel: {
          300: "#D9B28C",
          400: "#C8935F",
          500: "#B07A44",
          600: "#96622F",
          700: "#7A4E26",
        },
        creamtext: {
          DEFAULT: "#6B5D50",
          light: "#8A7A6B",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.5rem",
        arch: "12rem 12rem 1.5rem 1.5rem",
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(35, 20, 8, 0.18)",
        lifted: "0 30px 70px -30px rgba(35, 20, 8, 0.28)",
        glow: "0 0 0 1px rgba(214, 178, 140, 0.25), 0 20px 60px -20px rgba(176, 122, 68, 0.35)",
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      animation: {
        "float-slow": "float 7s ease-in-out infinite",
        "spin-slow": "spin 22s linear infinite",
        marquee: "marquee 32s linear infinite",
        "pulse-soft": "pulseSoft 2.6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
