function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function mountFooter(target, data) {
  if (!target) return;

  const year = new Date().getFullYear();
  const node = el(`
    <div class="footer">
      <div class="container footer-inner">
        <div class="small">© ${year} <strong>${data?.name ?? "Ankit Raj"}</strong>. All rights reserved.</div>
        <div class="small">${data?.footer?.note ?? ""}</div>
      </div>
    </div>
  `);

  target.replaceChildren(node);
}

