import type { Config } from "tailwindcss";

const config: Config = {
  // Slaytlardaki "Temiz DOM" ve "Performans" için sadece gerekli dosyaları tara [cite: 114, 118]
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Slaytlardaki --main-color değişken mantığını buraya aktarıyoruz [cite: 32, 35, 39]
      colors: {
        teknik: {
          dark: "#0f172a", // Ana arka plan
          blue: "#1e40af", // Kurumsal renk
          accent: "#f59e0b", // Vurgu/Uyarı rengi
        },
      },
      // Slayttaki calc() ve dinamik layout ihtiyacı için [cite: 43, 44]
      spacing: {
        'sidebar': '260px',
      },
      // Opacity ve şeffaflık ayarları için [cite: 23, 25]
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
};

export default config;