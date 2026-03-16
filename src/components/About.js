function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function mountAbout(target, data) {
  if (!target) return;

  const about = el(`
    <div class="container">
      <div class="section-header" data-aos="fade-up">
        <div>
          <div class="kicker">About</div>
          <h2 class="h2">${data?.about?.heading ?? "About"}</h2>
          <p class="sub">${data?.about?.body?.join(" ") ?? ""}</p>
        </div>
      </div>

      <div class="grid three">
        ${(data?.about?.highlights ?? [])
          .map(
            (h, i) => `
              <div class="card neon-outline" data-aos="zoom-in" data-aos-delay="${i * 60}">
                <div class="kicker">${h.label}</div>
                <div style="margin-top:10px;font-weight:800;font-size:18px;">${h.value}</div>
              </div>
            `,
          )
          .join("")}
      </div>
    </div>
  `);

  target.replaceChildren(about);
}

