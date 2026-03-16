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

export function mountProjects(target, data) {
  if (!target) return;

  const projects = data?.projects ?? [];
  const node = el(`
    <div class="container">
      <div class="section-header" data-aos="fade-up">
        <div>
          <div class="kicker">Projects</div>
          <h2 class="h2">Projects</h2>
          <p class="sub">A few things I’ve built recently.</p>
        </div>
      </div>

      <div class="grid three">
        ${projects
          .map((p, i) => {
            const floatClass = i % 3 === 0 ? "float" : i % 3 === 1 ? "float slow" : "float fast";
            return `
              <article class="card neon-outline ${floatClass}" data-antigravity data-aos="fade-up" data-aos-delay="${i * 80}">
                <h3 class="project-title">${escapeHtml(p.title)}</h3>
                <p class="project-desc">${escapeHtml(p.description)}</p>
                <div class="tag-row">
                  ${(p.tech ?? []).map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    </div>
  `);

  target.replaceChildren(node);
}

