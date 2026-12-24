// Reveal content when it enters the screen
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Animated typing words
const words = ["Java", "Python", "SQL", "JavaScript", "Machine Learning"];
const typedText = document.getElementById("typedText");
let word = 0, letter = 0, deleting = false;
function typeEffect() {
  const current = words[word];
  typedText.textContent = current.slice(0, letter);
  if (!deleting && letter < current.length) {
    letter++; setTimeout(typeEffect, 105);
  } else if (!deleting) {
    deleting = true; setTimeout(typeEffect, 1000);
  } else if (letter > 0) {
    letter--; setTimeout(typeEffect, 45);
  } else {
    deleting = false; word = (word + 1) % words.length; setTimeout(typeEffect, 250);
  }
}
typeEffect();

// Mobile menu
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
menuButton.addEventListener("click", () => navigation.classList.toggle("open"));
document.querySelectorAll("#navigation a").forEach(link =>
  link.addEventListener("click", () => navigation.classList.remove("open"))
);

// Scroll progress and active navigation link
const progress = document.getElementById("scrollProgress");
const pageSections = [...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll", () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (maxScroll > 0 ? window.scrollY / maxScroll * 100 : 0) + "%";
  let active = "home";
  pageSections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) active = section.id;
  });
  document.querySelectorAll("#navigation a").forEach(link =>
    link.classList.toggle("active", link.getAttribute("href") === "#" + active)
  );
});

// Animated background particles
const canvas = document.getElementById("particles");
const context = canvas.getContext("2d");
let particles = [];
function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  particles = Array.from({ length: Math.min(65, Math.floor(innerWidth / 18)) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    radius: Math.random() * 1.7 + .4,
    speed: Math.random() * .35 + .08,
    alpha: Math.random() * .55 + .2
  }));
}
function animateParticles() {
  context.clearRect(0, 0, innerWidth, innerHeight);
  particles.forEach(p => {
    p.y -= p.speed;
    if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    context.beginPath();
    context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(55, 190, 255, ${p.alpha})`;
    context.fill();
  });
  requestAnimationFrame(animateParticles);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateParticles();

document.getElementById("year").textContent = new Date().getFullYear();

// Show the site header only after the first screen; sun button switches theme
const headerCheck = () => document.body.classList.toggle("past-hero", scrollY > innerHeight * 0.6);
addEventListener("scroll", headerCheck); headerCheck();
document.getElementById("themeButton").addEventListener("click", () => document.body.classList.toggle("light"));
