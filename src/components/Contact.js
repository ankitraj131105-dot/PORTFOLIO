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

export function mountContact(target, data) {
  if (!target) return;

  const email = data?.contact?.email ?? "";
  const phone = data?.contact?.phone ?? "";
  const github = data?.contact?.github ?? "#";
  const linkedin = data?.contact?.linkedin ?? "#";
  const portfolio = data?.contact?.portfolio ?? "#";

  const node = el(`
    <div class="container">
      <div class="section-header" data-aos="fade-up">
        <div>
          <div class="kicker">Contact</div>
          <h2 class="h2">Let’s Build Something Neon</h2>
          <p class="sub">Reach out via email or connect on social platforms.</p>
        </div>
      </div>

      <div class="contact-grid">
        <div class="card neon-outline" data-aos="fade-right">
          <div class="kicker">Quick message</div>
          <h3 class="project-title" style="margin-top:10px;">Send an email</h3>
          <p class="project-desc">This opens your mail client with a ready subject line.</p>
          <div style="margin-top:12px;">
            <label class="kicker" for="subject">Subject</label>
            <input id="subject" class="input" placeholder="Internship / Project / Collaboration" />
          </div>
          <div style="margin-top:12px;">
            <label class="kicker" for="body">Message</label>
            <textarea id="body" class="input" rows="5" placeholder="Write a quick message..."></textarea>
          </div>
          <div class="contact-actions">
            <button class="btn" type="button" data-send>Email Me</button>
            <a class="btn secondary" href="#projects">See Projects</a>
          </div>
          <div class="small" style="margin-top:12px;">
            Email: <span class="mono">${escapeHtml(email)}</span>
          </div>
          ${
            phone
              ? `<div class="small" style="margin-top:8px;">Phone: <span class="mono">${escapeHtml(phone)}</span></div>`
              : ""
          }
        </div>

        <div class="card neon-outline" data-aos="fade-left" data-aos-delay="80">
          <div class="kicker">Links</div>
          <h3 class="project-title" style="margin-top:10px;">Find me online</h3>
          <p class="project-desc">GitHub, LinkedIn, portfolio, and direct email.</p>
          <div class="grid" style="margin-top:14px;">
            <a class="link" href="${github}" target="${github !== "#" ? "_blank" : "_self"}" rel="noreferrer">GitHub</a>
            <a class="link" href="${linkedin}" target="${linkedin !== "#" ? "_blank" : "_self"}" rel="noreferrer">LinkedIn</a>
            <a class="link" href="${portfolio}" target="${portfolio !== "#" ? "_blank" : "_self"}" rel="noreferrer">Portfolio</a>
            <a class="link" href="${email ? `mailto:${encodeURIComponent(email)}` : "#"}">Email</a>
          </div>
          <div style="margin-top:16px;" class="pill">Tip: Update links in <span class="mono">src/data/portfolioData.js</span></div>
        </div>
      </div>
    </div>
  `);

  target.replaceChildren(node);

  const btn = target.querySelector("[data-send]");
  btn?.addEventListener("click", () => {
    const subject = target.querySelector("#subject")?.value?.trim() || "Portfolio Inquiry";
    const body = target.querySelector("#body")?.value?.trim() || "";
    const to = email || "";
    const href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  });
}

