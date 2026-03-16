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

export function mountAchievements(target, data) {
  if (!target) return;

  const items = data?.achievements?.items ?? [];
  const node = el(`
    <div class="container">
      <div class="section-header" data-aos="fade-up">
        <div>
          <div class="kicker">Achievements</div>
          <h2 class="h2">Signals & Milestones</h2>
          <p class="sub">Certifications, wins, and growth markers.</p>
        </div>
      </div>

      <div class="grid three">
        ${items
          .map(
            (it, i) => `
              <div class="card neon-outline" data-aos="zoom-in" data-aos-delay="${i * 70}">
                <div class="kicker">${escapeHtml(it.year ?? "")}</div>
                <div style="margin-top:10px;font-weight:800;font-size:18px;">${escapeHtml(it.title ?? "")}</div>
                <p class="project-desc" style="margin-top:10px;">${escapeHtml(it.detail ?? "")}</p>
              </div>
            `,
          )
          .join("")}
      </div>
    </div>
  `);

  target.replaceChildren(node);
}

