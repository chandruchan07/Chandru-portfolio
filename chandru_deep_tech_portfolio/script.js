// Typing animation in the hero section
const typingElement = document.getElementById("typing-text");
const phrases = ["AI & Data Science Student", "Python Learner", "Technology Enthusiast"];
let phraseIndex = 0, letterIndex = 0, deleting = false;
function typeLoop() {
  const phrase = phrases[phraseIndex];
  typingElement.textContent = phrase.slice(0, letterIndex);
  if (!deleting && letterIndex < phrase.length) {
    letterIndex++;
    setTimeout(typeLoop, 85);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeLoop, 38);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeLoop, deleting ? 1200 : 350);
  }
}
typeLoop();

// Reveal sections when they enter the screen
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();