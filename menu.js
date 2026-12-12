(() => {
  if (!document.querySelector(".ambient-glow")) {
    const ambient = document.createElement("div");
    ambient.className = "ambient-glow";
    ambient.setAttribute("aria-hidden", "true");
    ambient.innerHTML =
      '<span class="glow glow-one"></span><span class="glow glow-two"></span><span class="glow glow-three"></span>';
    document.body.prepend(ambient);
  }

  const header = document.querySelector(".header");

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "menu-trigger";
  trigger.setAttribute("aria-label", "Open navigation");
  trigger.setAttribute("aria-expanded", "false");
  trigger.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>';

  const brand = document.createElement("a");
  brand.className = "header-brand";
  brand.href = "index.html";
  brand.setAttribute("aria-label", "Ritika Guleria home");
  brand.innerHTML =
    '<img class="brand-logo" src="assets/ritika-guleria-logo.png" alt="Ritika Guleria" />';

  if (header) {
    header.append(brand, trigger);
  }

  const innerFooter = document.querySelector("footer.footer");
  if (innerFooter) {
    innerFooter.innerHTML =
      '<div class="footer-brand"><img src="assets/ritika-guleria-logo.png" alt="Ritika Guleria" /><span>Graphic &amp; Web Designer</span></div>' +
      '<p>© 2026 Ritika Guleria. All Rights Reserved.</p>';
  }

  const backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";

  const panel = document.createElement("aside");
  panel.className = "side-menu";
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <button class="menu-close" type="button" aria-label="Close navigation">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
    </button>
    <nav class="side-nav" aria-label="Main navigation">
      <a href="index.html#home"><span class="side-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v9h-6v-6H9v6H3Z" /></svg>
      </span><span>Home</span></a>
      <a href="work.html"><span class="side-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
      </span><span>Projects</span><svg class="side-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 6 6-6 6" /></svg></a>
      <a href="index.html#skills"><span class="side-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V19.6h-2v-.08A1.7 1.7 0 0 0 12.38 18a1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.42 15a1.7 1.7 0 0 0-1.56-1.03H7.78v-2h.08A1.7 1.7 0 0 0 9.42 10a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.42-1.42.06.06A1.7 1.7 0 0 0 12.38 7a1.7 1.7 0 0 0 1.03-1.56V5.36h2v.08A1.7 1.7 0 0 0 16.44 7a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.56 1.03h.08v2h-.08A1.7 1.7 0 0 0 19.4 15Z" /></svg>
      </span><span>Skills</span></a>
      <a href="services.html"><span class="side-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="1"/><path d="M8 7V5h8v2M3 12h18M10 12v2h4v-2" /></svg>
      </span><span>Services</span></a>
      <a href="about.html"><span class="side-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.01" /></svg>
      </span><span>About</span></a>
      <details class="side-more">
        <summary><span>More</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5.5 7.5 4.5 4.5 4.5-4.5" /></svg></summary>
        <div>
          <a href="index.html#contact">Contact</a>
          <a href="work.html">All Projects</a>
        </div>
      </details>
    </nav>
  `;

  document.body.append(backdrop, panel);

  const setMenu = (open) => {
    trigger.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  };

  trigger.addEventListener("click", () => setMenu(true));
  panel.querySelector(".menu-close").addEventListener("click", () => setMenu(false));
  backdrop.addEventListener("click", () => setMenu(false));
  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
})();
