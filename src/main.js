import { marked } from "marked";
import { flat, pages, slugFromHref } from "./nav.js";
import "./styles.css";

const files = import.meta.glob("../content/*.md", {
  query: "?raw",
  import: "default",
});

marked.setOptions({ gfm: true, breaks: false });

const app = document.querySelector("#app");
let markdownSource = "";

function slugFromHash() {
  const raw = location.hash.replace(/^#\/?/, "").split("#")[0].replace(/\/$/, "");
  return flat.some((page) => page.slug === raw) ? raw : "getting-started";
}

function stripFrontMatter(markdown) {
  return markdown.replace(/^---\n[\s\S]*?\n---\n/, "");
}

function headingId(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function icon(name) {
  const paths = {
    twitter:
      '<path d="M4 4l6.2 8.1L4.4 20H6.6l4.5-5.9L15.2 20H20l-6.5-8.5L19.4 4h-2.2l-4.1 5.4L9 4H4z"/>',
    discord:
      '<path d="M7 8.5c2.2-1 4-1 6.2 0M8.2 15.2l-.8 1.5c-1.8-.5-2.6-1.6-2.6-1.6 1.6 2.4 4.2 2.6 4.2 2.6l.6-1.1m5.2-1.4.8 1.5s1.6.2 2.6-1.6c0 0-.8 1.1-2.6 1.6l-.8-1.5M8.5 12.2a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8zm5 0a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8z"/><path d="M17.8 6.2A12 12 0 0 0 14.6 5l-.4.8a10 10 0 0 0-4.4 0L9.4 5a12 12 0 0 0-3.2 1.2C4 8.8 3.4 11.3 3.6 13.8c1.3 1 2.6 1.6 3.8 2l.8-1.3a7 7 0 0 1-1.2-.6l.3-.2c2.4 1.1 5 1.1 7.4 0l.3.2c-.4.2-.8.4-1.2.6l.8 1.3c1.2-.4 2.5-1 3.8-2 .3-2.9-.5-5.4-2.6-7.6z"/>',
    github:
      '<path d="M12 3a9 9 0 0 0-2.8 17.6c.4.1.6-.2.6-.4v-1.5c-2.5.5-3-1.1-3-1.1-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.2.1-2.4 0 0 .8-.3 2.5.9a8.7 8.7 0 0 1 4.6 0c1.7-1.2 2.5-.9 2.5-.9.5 1.2.2 2.2.1 2.4.6.6.9 1.4.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A9 9 0 0 0 12 3z"/>',
    web: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2 2.2 3 5 3 8s-1 5.8-3 8c-2-2.2-3-5-3-8s1-5.8 3-8z"/>',
    explorer:
      '<circle cx="11" cy="11" r="6"/><path d="m20 20-3.5-3.5"/>',
    lab: '<path d="M9 3h6M10 3v6L5.5 18A3 3 0 0 0 8 22h8a3 3 0 0 0 2.5-4L14 9V3"/>',
    book: '<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5z"/><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-3.2-3.2"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    out: '<path d="M7 17 17 7M9 7h8v8"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || ""}</svg>`;
}

function itemIcon(item) {
  if (item.iconClass) return `<i class="${item.iconClass}" aria-hidden="true"></i>`;
  if (item.icon) return `<span class="emoji">${item.icon}</span>`;
  return `<span class="emoji"></span>`;
}

function renderShell(active) {
  const page = flat.find((item) => item.slug === active);
  const nav = pages
    .map((group) => {
      const links = group.items
        .map((item) => {
          if (item.external) {
            return `<a class="side-link external" href="${item.href}" target="_blank" rel="noreferrer">${itemIcon(item)}<span>${item.title}</span>${icon("out")}</a>`;
          }
          const kids = item.children || [];
          const open = kids.some(([slug]) => slug === active) || item.slug === active;
          const childHtml = kids.length
            ? `<div class="side-children ${open ? "open" : ""}">${kids
                .map(
                  ([slug, title]) =>
                    `<a class="${slug === active ? "active" : ""}" href="#/${slug}"><span class="atom">⚛️</span><span>${title}</span></a>`,
                )
                .join("")}</div>`
            : "";
          return `<div class="side-item">
            <a class="side-link ${item.slug === active ? "active" : ""}" href="#/${item.slug}">${itemIcon(item)}<span>${item.title}</span></a>
            ${kids.length ? `<button class="chevron ${open ? "open" : ""}" type="button" aria-label="Toggle ${item.title}">›</button>` : ""}
            ${childHtml}
          </div>`;
        })
        .join("");
      return `<section class="nav-group"><h2>${group.section}</h2>${links}</section>`;
    })
    .join("");

  app.innerHTML = `<div class="shell">
    <header class="top">
      <div class="band top-band">
        <a class="brand" href="#/getting-started" aria-label="bb84 docs"><img src="/bb84-logo-96.png" alt="" /></a>
        <a class="guides" href="#/getting-started">${icon("book")}<span>Guides</span></a>
        <div class="top-actions">
          <button class="search-btn" type="button">${icon("search")}<span>Search</span><kbd>CTRL-K</kbd></button>
          <a class="login" href="https://docs.bb84.live/login?redirect_uri=/docs/getting-started">Log In</a>
        </div>
      </div>
    </header>
    <div class="band body">
      <aside class="side">${nav}</aside>
      <div class="stage">
        <main class="center">
          <article id="doc" class="doc">
            <header class="page-head">
              <p class="eyebrow">${page?.section || ""}</p>
              <h1>${page?.title || ""}</h1>
            </header>
            <div class="markdown"><p class="muted">Loading…</p></div>
          </article>
        </main>
        <aside class="rail">
          <button class="copy" type="button">${icon("copy")}<span>Copy Page</span><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>
          <nav class="toc" aria-label="On this page"></nav>
        </aside>
      </div>
    </div>
    <div class="search-modal" hidden>
      <div class="search-panel">
        <input class="search-input" type="search" placeholder="Search docs" />
        <div class="search-results"></div>
      </div>
    </div>
  </div>`;

  document.querySelectorAll(".chevron").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("open");
      button.parentElement.querySelector(".side-children")?.classList.toggle("open");
    });
  });
  document.querySelector(".copy").addEventListener("click", async () => {
    await navigator.clipboard.writeText(markdownSource);
    const label = document.querySelector(".copy span");
    label.textContent = "Copied";
    setTimeout(() => {
      label.textContent = "Copy Page";
    }, 1200);
  });
  const modal = document.querySelector(".search-modal");
  const input = document.querySelector(".search-input");
  const results = document.querySelector(".search-results");
  const openSearch = () => {
    modal.hidden = false;
    input.value = "";
    renderResults("");
    input.focus();
  };
  const closeSearch = () => {
    modal.hidden = true;
  };
  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    const matches = flat.filter((item) => !q || item.title.toLowerCase().includes(q)).slice(0, 12);
    results.innerHTML = matches
      .map(
        (item) =>
          `<a href="#/${item.slug}"><strong>${item.title}</strong><span>${item.section}</span></a>`,
      )
      .join("");
  };
  document.querySelector(".search-btn").addEventListener("click", openSearch);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeSearch();
  });
  input.addEventListener("input", () => renderResults(input.value));
  results.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeSearch();
  });
  document.querySelector(".side a.active")?.scrollIntoView({ block: "nearest" });
}

function buildToc(doc) {
  const toc = document.querySelector(".toc");
  const headings = [...doc.querySelectorAll("h1, h2")];
  toc.innerHTML = headings
    .map((heading, index) => {
      const id = headingId(heading.textContent);
      heading.id = id;
      const current = index === 0 ? "active" : "";
      return `<a class="${current}" href="#/${slugFromHash()}#${id}">${heading.textContent}</a>`;
    })
    .join("");
}

function rewriteLinks(doc) {
  doc.querySelectorAll("a").forEach((link) => {
    const slug = slugFromHref(link.getAttribute("href"));
    if (slug) link.setAttribute("href", `#/${slug}`);
  });
}

async function show(slug) {
  const page = flat.find((item) => item.slug === slug) ?? flat[0];
  document.title = `${page.title} | BB84`;
  renderShell(page.slug);
  const load = files[`../content/${page.slug}.md`];
  const doc = document.querySelector(".markdown");
  if (!load) {
    doc.innerHTML = `<p>Missing page ${page.slug}.</p>`;
    return;
  }
  markdownSource = stripFrontMatter(await load());
  doc.innerHTML = marked.parse(markdownSource);
  const firstHeading = doc.querySelector("h1");
  if (firstHeading && firstHeading.textContent.trim() === page.title) firstHeading.remove();
  rewriteLinks(doc);
  buildToc(doc);
  const jump = location.hash.split("#")[2];
  if (jump) document.getElementById(jump)?.scrollIntoView();
  else window.scrollTo(0, 0);
}

addEventListener("hashchange", () => show(slugFromHash()));
addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector(".search-btn")?.click();
  }
  if (event.key === "Escape") document.querySelector(".search-modal").hidden = true;
});
show(slugFromHash());
