function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function mountHero(target, data) {
  if (!target) return;

  const hero = el(`
    <div class="container hero">
      <div class="hero-inner">
        <div class="hero-card glass neon-outline" data-aos="fade-up">
          <div class="pill">${data?.hero?.badge ?? "Cyberpunk Portfolio"}</div>
          <h1 class="hero-title">
            Hi, I’m <span class="grad">${data?.name ?? "Ankit Raj"}</span><br />
            <span class="muted">${data?.title ?? ""}</span>
          </h1>
          <p class="hero-typing">
            <span class="mono muted">I build </span>
            <span class="mono" data-typed="${(data?.hero?.typing ?? []).join(" | ")}"></span>
          </p>
          <p class="sub">${data?.summary ?? ""}</p>
          <div class="hero-actions">
            <a class="btn" href="${data?.hero?.ctaPrimary?.href ?? "#projects"}">
              ${data?.hero?.ctaPrimary?.label ?? "View Projects"}
            </a>
            <a class="btn secondary" href="${data?.hero?.ctaSecondary?.href ?? "#contact"}">
              ${data?.hero?.ctaSecondary?.label ?? "Contact"}
            </a>
          </div>
        </div>

        <aside class="hero-meta glass neon-outline" data-aos="fade-left" data-aos-delay="150">
          <div class="stat">
            <div class="label">Status</div>
            <div class="value">Building & learning</div>
          </div>
          <div class="stat">
            <div class="label">Stack</div>
            <div class="value">HTML • CSS • JS</div>
          </div>
        </aside>
      </div>
    </div>
  `);

  target.replaceChildren(hero);
}

