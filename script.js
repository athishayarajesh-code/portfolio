// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the menu after choosing a section (useful on mobile)
document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});



// Shooting stars
setInterval(() => {
  const star = document.createElement("span");
  star.className = "shoot";
  star.style.left = Math.random() * 70 + "vw";
  star.style.top = Math.random() * 70 + "vh";
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 1200);
}, 900);

// Remove the opening screen after it finishes
setTimeout(() => document.querySelector(".boot")?.remove(), 2300);

// Shooting stars
setInterval(() => {
  const star = document.createElement("span");
  star.className = "shoot";
  star.style.left = Math.random() * 70 + "vw";
  star.style.top = Math.random() * 70 + "vh";
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 1200);
}, 900);

// Remove the opening screen after it finishes
setTimeout(() => document.querySelector(".boot")?.remove(), 2300);

// Background music
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
music.onplay = () => musicBtn.textContent = "❚❚ Pause music";
music.onpause = () => musicBtn.textContent = "♪ Play music";
musicBtn.onclick = () => music.paused ? music.play() : music.pause();
// Browsers often block autoplay, so try now and again on the first tap or key press
const start = (e) => { if (e?.target !== musicBtn) music.play().catch(() => {}); };
start();
addEventListener("click", start, { once: true });
addEventListener("keydown", start, { once: true });
