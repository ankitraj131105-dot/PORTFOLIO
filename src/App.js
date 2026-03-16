import { portfolioData } from "./data/portfolioData.js";
import { initParticles } from "./animations/particles.js";
import { initAntiGravity } from "./animations/antigravity.js";
import { mountNavbar } from "./components/Navbar.js";
import { mountHero } from "./components/Hero.js";
import { mountAbout } from "./components/About.js";
import { mountSkills } from "./components/Skills.js";
import { mountProjects } from "./components/Projects.js";
import { mountAchievements } from "./components/Achievements.js";
import { mountContact } from "./components/Contact.js";
import { mountFooter } from "./components/Footer.js";

function mountApp() {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    <div class="app-shell">
      <header id="site-header"></header>
      <main>
        <section id="home"></section>
        <section id="about" class="section"></section>
        <section id="skills" class="section"></section>
        <section id="projects" class="section"></section>
        <section id="achievements" class="section"></section>
        <section id="contact" class="section"></section>
      </main>
      <footer id="site-footer"></footer>
    </div>
  `;

  mountNavbar(document.getElementById("site-header"), portfolioData);
  mountHero(document.getElementById("home"), portfolioData);
  mountAbout(document.getElementById("about"), portfolioData);
  mountSkills(document.getElementById("skills"), portfolioData);
  mountProjects(document.getElementById("projects"), portfolioData);
  mountAchievements(document.getElementById("achievements"), portfolioData);
  mountContact(document.getElementById("contact"), portfolioData);
  mountFooter(document.getElementById("site-footer"), portfolioData);
}

function initLibs() {
  if (window.AOS) {
    window.AOS.init({
      duration: 750,
      easing: "ease-out-quart",
      offset: 90,
      once: true,
      mirror: false,
    });
  }

  const typedTarget = document.querySelector("[data-typed]");
  if (typedTarget && window.Typed) {
    const strings = (typedTarget.getAttribute("data-typed") || "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    if (strings.length) {
      // eslint-disable-next-line no-new
      new window.Typed(typedTarget, {
        strings,
        typeSpeed: 42,
        backSpeed: 22,
        backDelay: 1100,
        loop: true,
        smartBackspace: true,
        showCursor: true,
        cursorChar: "▍",
      });
    }
  }
}

function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const a = e.target?.closest?.("a[href^='#']");
    if (!a) return;
    const id = a.getAttribute("href");
    if (!id || id === "#") return;

    const el = document.querySelector(id);
    if (!el) return;

    e.preventDefault();
    const header = document.getElementById("site-header");
    const headerH = header?.offsetHeight || 0;
    const top = el.getBoundingClientRect().top + window.scrollY - headerH - 12;
    window.scrollTo({ top, behavior: "smooth" });
  });
}

mountApp();
initLibs();
initSmoothScroll();
initParticles();
initAntiGravity();
