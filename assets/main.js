/* =========================================================
   main.js — Theme toggle, post rendering, search & filters.
   Vanilla JS, no dependencies. Loaded by every page.
   ========================================================= */

/* ---------- Theme (light / dark) ---------- */
function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  updateToggleIcon(theme);
}

function toggleTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateToggleIcon(next);
}

/* Inline SVG icons (stroke uses currentColor so they inherit the theme). */
const ICON_MOON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const ICON_CANDLE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1.8 2 2.6 3.4 2.6 4.7A2.6 2.6 0 0 1 12 9.3a2.6 2.6 0 0 1-2.6-2.6C9.4 5.4 10.2 4 12 2z"/><rect x="9" y="11" width="6" height="10" rx="1"/><path d="M12 9.3v1.7"/></svg>';

function updateToggleIcon(theme) {
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    // Dark mode shows a candle flame (go to the light); light shows the moon.
    btn.innerHTML = theme === "dark" ? ICON_CANDLE : ICON_MOON;
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

/* ---------- Inject site name / footer ---------- */
function applySiteInfo() {
  if (typeof SITE === "undefined") return;
  document.querySelectorAll("[data-site-title]").forEach((el) => {
    el.textContent = SITE.title;
  });
  document.querySelectorAll("[data-site-tagline]").forEach((el) => {
    el.textContent = SITE.tagline;
  });
  document.querySelectorAll("[data-site-year]").forEach((el) => {
    el.textContent = SITE.year;
  });
  document.querySelectorAll("[data-site-author]").forEach((el) => {
    el.textContent = SITE.author;
  });
}

/* ---------- Home page: render cards + search + filter ---------- */
let activeTag = "All";
let searchTerm = "";

function buildCard(post) {
  return `
    <article class="card reveal" data-tag="${post.tag}" data-title="${post.title.toLowerCase()}">
      <span class="tag">${post.tag}</span>
      <h2><a href="${post.file}">${post.title}</a></h2>
      <p>${post.excerpt}</p>
      <div class="card-meta">
        <span>${post.date}</span>
        <span class="dot">•</span>
        <span>${post.readingTime}</span>
        <span class="dot">•</span>
        <a class="read-more" href="${post.file}">Read more →</a>
      </div>
    </article>`;
}

function renderPosts() {
  const grid = document.getElementById("posts-grid");
  if (!grid || typeof POSTS === "undefined") return;

  const filtered = POSTS.filter((p) => {
    const matchesTag = activeTag === "All" || p.tag === activeTag;
    const haystack = (p.title + " " + p.excerpt + " " + p.tag).toLowerCase();
    const matchesSearch = haystack.includes(searchTerm.toLowerCase());
    return matchesTag && matchesSearch;
  });

  grid.innerHTML = filtered.length
    ? filtered.map(buildCard).join("")
    : `<p class="no-results">No posts match your search. Try another keyword.</p>`;
}

function buildFilters() {
  const container = document.getElementById("filters");
  if (!container || typeof POSTS === "undefined") return;

  const tags = ["All", ...new Set(POSTS.map((p) => p.tag))];
  container.innerHTML = tags
    .map(
      (t) =>
        `<button class="filter-btn${t === "All" ? " active" : ""}" data-filter="${t}">${t}</button>`
    )
    .join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeTag = btn.dataset.filter;
    container
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    renderPosts();
  });
}

function initSearch() {
  const input = document.getElementById("search");
  if (!input) return;
  input.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim();
    renderPosts();
  });
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  applySiteInfo();
  buildFilters();
  renderPosts();
  initSearch();
  initScrollReveal();

  const toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.addEventListener("click", toggleTheme);
});
