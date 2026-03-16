function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function mountNavbar(target, data) {
  if (!target) return;

  const nav = el(`
    <nav class="nav">
      <div class="container nav-inner">
        <a class="brand" href="#home" aria-label="Go to top">
          <span class="brand-mark neon-outline" aria-hidden="true"></span>
          <span>${data?.name ?? "Portfolio"}</span>
        </a>

        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">
          Menu
        </button>

        <div id="nav-links" class="nav-links glass neon-outline" role="navigation" aria-label="Primary">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>

        <div class="nav-cta">
          <a class="btn secondary" href="#contact">Hire Me</a>
          <a class="btn" href="#projects">Work</a>
        </div>
      </div>
    </nav>
  `);

  target.replaceChildren(nav);

  const toggle = nav.querySelector(".nav-toggle");
  const links = nav.querySelector("#nav-links");
  if (!toggle || !links) return;

  function setOpen(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!open);
  });

  links.addEventListener("click", (e) => {
    const a = e.target?.closest?.("a");
    if (!a) return;
    setOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setOpen(false);
  });
}

