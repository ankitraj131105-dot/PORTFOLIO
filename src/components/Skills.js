function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function mountSkills(target, data) {
  if (!target) return;

  const groups = data?.skills?.groups ?? [];
  const chips = data?.skills?.chips ?? [];

  const skills = el(`
    <div class="container">
      <div class="section-header" data-aos="fade-up">
        <div>
          <div class="kicker">Skills</div>
          <h2 class="h2">Tech Arsenal</h2>
          <p class="sub">Animated progress bars with neon gradients.</p>
        </div>
      </div>

      <div class="grid three">
        ${groups
          .map(
            (g, gi) => `
              <div class="card neon-outline" data-aos="fade-up" data-aos-delay="${gi * 80}">
                <h3 class="skill-group-title">${escapeHtml(g.title)}</h3>
                <div class="grid" style="gap:10px;">
                  ${(g.items ?? [])
                    .map(
                      (it) => `
                        <div class="skill">
                          <div class="skill-top">
                            <span>${escapeHtml(it.name)}</span>
                            <span class="mono muted">${Math.max(0, Math.min(100, Number(it.level) || 0))}%</span>
                          </div>
                          <div class="bar" aria-hidden="true">
                            <span data-skill-bar style="width:0%" data-level="${Math.max(
                              0,
                              Math.min(100, Number(it.level) || 0),
                            )}"></span>
                          </div>
                        </div>
                      `,
                    )
                    .join("")}
                </div>
              </div>
            `,
          )
          .join("")}
      </div>

      <div class="chips" data-aos="fade-up" data-aos-delay="140">
        ${chips.map((c) => `<span class="pill">${escapeHtml(c)}</span>`).join("")}
      </div>
    </div>
  `);

  target.replaceChildren(skills);

  // Animate bars when section enters viewport
  const bars = Array.from(target.querySelectorAll("[data-skill-bar]"));
  if (!bars.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const ent of entries) {
        if (!ent.isIntersecting) continue;
        for (const b of bars) {
          const v = Math.max(0, Math.min(100, Number(b.getAttribute("data-level")) || 0));
          b.style.width = `${v}%`;
        }
        io.disconnect();
      }
    },
    { threshold: 0.35 },
  );

  io.observe(target);
}

