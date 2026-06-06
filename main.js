//  =============================================
// JAVASCRIPT
// Faqat Header uchun: burger menu toggle
// 📌 DARS: Tailwind'ning hidden/block classlari
// JS orqali toggle qilinadi
// ============================================== 

const burgerBtn  = document.getElementById("burger-btn");
const mobileMenu = document.getElementById("mobile-menu");
const iconOpen   = document.getElementById("icon-open");
const iconClose  = document.getElementById("icon-close");

burgerBtn.addEventListener("click", () => {
  const isOpen = !mobileMenu.classList.contains("hidden");
  
  // Menyuni ochish / yopish
  mobileMenu.classList.toggle("hidden");
  
  // Ikonkani almashtirish
  iconOpen.classList.toggle("hidden", !isOpen);
  iconClose.classList.toggle("hidden", isOpen);
  
  // Accessibility atributi
  burgerBtn.setAttribute("aria-expanded", String(!isOpen));
});


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      keyframes: {
        animateBlink: {
          '0%': { background: '#0ef' },
          '25%': { background: '#2c4766' },
        },
        fullRotate: {
          '100%': { transform: 'rotate(360deg)' }
        }
      },
      animation: {
        blink: 'animateBlink 3s linear infinite',
        'slow-spin': 'fullRotate 10s linear infinite', // Butun blok aylanishi uchun
      }
    },
  },
  plugins: [],
}