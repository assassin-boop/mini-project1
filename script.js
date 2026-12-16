const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("show");
  menuToggle.textContent = nav.classList.contains("show") ? "✕" : "☰";
});

// Close mobile navigation after selecting a section
document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("show");
    menuToggle.textContent = "☰";
  });
});

// Automatically update copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Console greeting
console.log("%c ASIN.EXE ", "background: #55c8ff; color: #080b18; font-size: 20px; font-weight: bold;");
console.log("Welcome to my little corner of the internet ✦");
