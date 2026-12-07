/* ===== EDIT ME ===== */
const ANNOUNCEMENT = { enabled: true, text: "Lego City County Metropolitan Transportation Authority is now City Metro Transit.", linkText: "Read about the change", linkHref: "/company/renaming" };
const ANNOUNCEMENT_URL = "https://api.alerts.citymetro.xyz/api/announcement";
const NAV = [
  { label: "Home", href: "/company/home" },
  { label: "Our Company", href: "/company/our-company" },
  { label: "Our Work", href: "/company/our-work" },
  { label: "Careers", href: "/company/careers" },
  { label: "Investors", href: "/company/investors" },
  { label: "Contact", href: "/company/contact" }
];

// Noupe assistant: paste the embed code Noupe gives you between the backticks.
// (Leave empty to hide the assistant.)
const NOUPE_SNIPPET = `<script src='https://www.noupe.com/embed/01a0f9a8fe0870008c410c945c6507b28d60.js'></script>`;
// Footer social links. Add or remove lines as needed.
const SOCIAL = [
  { label: "X", href: "https://x.com/CityMetroAlert",
    icon: '<path d="M4 4l16 16M20 4L4 20" stroke-width="2.4"/>' },
  { label: "YouTube", href: "https://youtube.com/@CityMetroTransit",
    icon: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none"/>' },
  { label: "Pixelfed", href: "https://pixelfed.social/citymetro",
    icon: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>' },
  { label: "Mastodon", href: "https://mastodon.social/@citymetro",
    icon: '<path d="M5 4h14a2 2 0 0 1 2 2v7a5 5 0 0 1-5 5h-3l-5 3v-3a5 5 0 0 1-3-4.6V6a2 2 0 0 1 2-2z"/><path d="M8 14V9.5a1.5 1.5 0 0 1 3 0V14M11 11a1.5 1.5 0 0 1 3 0V14"/>', rel: " me" }
];
/* ==================== */

const path = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
const li = (i) => `<li><a href="${i.href}">${i.label}</a></li>`;

function renderHeader() {
  const items = NAV.map(n => n.items && n.href
    ? `<li class="has-dd split"><a class="nav-link ${path === n.href ? "active" : ""}" href="${n.href}">${n.label}</a><button class="dd-toggle" aria-label="${n.label} menu" aria-expanded="false"></button><ul class="dd-menu">${n.items.map(li).join("")}</ul></li>`
    : n.items
    ? `<li class="has-dd"><button class="dd-toggle" aria-expanded="false">${n.label}</button><ul class="dd-menu">${n.items.map(li).join("")}</ul></li>`
    : `<li><a class="nav-link ${path === n.href ? "active" : ""}" href="${n.href}">${n.label}</a></li>`).join("");
  const bar = `<div id="announce-slot"></div>`;
  document.getElementById("site-header").innerHTML = `${bar}
  <header class="site-header"><div class="container header-inner">
    <a class="logo" href="/company/home" aria-label="City Metro home"><img src="/logo.png" alt="City Metro"></a>
    <button class="menu-btn" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="nav" aria-label="Main"><ul class="nav-list">${items}</ul><div class="nav-cta-wrap"><a class="btn nav-cta" href="/contact">Contact Us</a></div></nav>
  </div></header>`;

  const logoImg = document.querySelector(".logo img"); // CSP blocks inline onerror, so attach it here
  if (logoImg) logoImg.addEventListener("error", () => logoImg.replaceWith("m"), { once: true });
  const btn = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  // The menu panel starts right under the header, however tall the announcement bar above it is.
  const headerEl = document.querySelector(".site-header");
  const placeNav = () => { nav.style.top = Math.round(headerEl.getBoundingClientRect().bottom) + "px"; };
  btn.onclick = () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); document.documentElement.style.overflow = o ? "hidden" : ""; if (o) placeNav(); };
  window.addEventListener("resize", () => {
    if (!nav.classList.contains("open")) return;
    if (window.innerWidth > 900) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; return; } // don't leave the page scroll-locked after rotating/resizing
    placeNav();
  });
  document.addEventListener("keydown", (e) => { // Escape closes the menu and any open dropdown
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-dd.open").forEach(x => { x.classList.remove("open"); x.querySelector(".dd-toggle").setAttribute("aria-expanded", "false"); });
    if (nav.classList.contains("open")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; btn.focus(); }
  });
  document.querySelectorAll(".dd-toggle").forEach(t => t.onclick = (e) => {
    e.stopPropagation();
    const p = t.parentElement, wasOpen = p.classList.contains("open");
    document.querySelectorAll(".has-dd").forEach(x => { x.classList.remove("open"); x.querySelector(".dd-toggle").setAttribute("aria-expanded", "false"); });
    if (!wasOpen) { p.classList.add("open"); t.setAttribute("aria-expanded", "true"); }
  });
  document.addEventListener("click", () => document.querySelectorAll(".has-dd").forEach(x => x.classList.remove("open")));
  loadAnnouncement();
}

function showAnnouncement(a) {
  const slot = document.getElementById("announce-slot");
  if (!slot || !a || !a.text) return;
  if (sessionStorage.getItem("announceClosed") === a.text) return; // a new message shows again
  const bar = document.createElement("div");
  bar.className = "announce " + (["warning", "critical"].includes(a.type) ? a.type : "info");
  bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Announcement");
  bar.append(a.text + " ");
  if (a.link) {
    const l = document.createElement("a");
    l.href = a.link; l.textContent = a.linkText || "Learn more";
    if (/^https?:/i.test(a.link) && !a.link.startsWith(location.origin)) l.rel = "noopener";
    bar.append(l);
  }
  const x = document.createElement("button");
  x.setAttribute("aria-label", "Dismiss"); x.innerHTML = "&times;";
  x.onclick = () => { sessionStorage.setItem("announceClosed", a.text); bar.remove(); window.dispatchEvent(new Event("resize")); };
  bar.append(x);
  slot.replaceChildren(bar);
  window.dispatchEvent(new Event("resize")); // re-places the mobile menu if it is open
}

function loadAnnouncement() { showAnnouncement({ text: ANNOUNCEMENT.text, link: ANNOUNCEMENT.linkHref, linkText: ANNOUNCEMENT.linkText }); }

function renderFooter() {
  const n = document.body.dataset.footerNote;
  const note = n ? `<p class="footer-note">${n}</p>` : "";
  const social = SOCIAL.map(s => `<a href="${s.href}" target="_blank" rel="noopener noreferrer${s.rel || ""}" aria-label="${s.label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.icon}</svg>${s.label}</a>`).join("");
  const cols = `<div><h4>City Metro Transit</h4><p>City Metro Transit Building<br>2500 Transportation Way<br>Lego City, Republic States 10001</p><p>213-CM-HELP<br>hello@citymetro.xyz</p></div><div><h4>Company</h4><ul>${NAV.slice(1,5).map(li).join("")}</ul></div><div><h4>Brands & Services</h4><ul><li><a href="https://citymetro.xyz">City Metro</a></li><li><a href="https://trip-planner.citymetro.xyz">Trip Planner</a></li><li><a href="https://alerts.citymetro.xyz">Service Alerts</a></li><li><a href="https://mybrickpass.citymetro.xyz">MyBrickPass</a></li></ul></div>`;
  document.getElementById("site-footer").innerHTML = `<footer class="site-footer"><div class="container">
    <div class="footer-cols">${cols}</div>
    <div class="social" aria-label="Social media">${social}</div>
    <div class="legal"><span>© 2026 City Metro Transit. City Metro™ is an unregistered trademark of City Metro Transit.</span><span><a href="/terms">Terms of Service</a> &nbsp;·&nbsp; <a href="/privacy">Privacy Policy</a></span></div><p class="footer-note"><strong>City Metro Transit is not a real government organization.</strong> It is a fictional, Lego City-themed project.</p>${note}
  </div></footer>`;
}
renderHeader(); renderFooter();

function loadNoupe() {
  if (!NOUPE_SNIPPET.trim()) return;
  const t = document.createElement("template");
  t.innerHTML = NOUPE_SNIPPET;
  t.content.childNodes.forEach(node => {
    if (node.nodeName === "SCRIPT") { // re-create so the browser runs it
      const s = document.createElement("script");
      [...node.attributes].forEach(a => s.setAttribute(a.name, a.value));
      s.textContent = node.textContent;
      document.body.appendChild(s);
    } else document.body.appendChild(node.cloneNode(true));
  });
}
loadNoupe();
