const $ = (selector) => document.querySelector(selector);
const esc = (value = "") => String(value);

function setText(selector, text) {
  const el = $(selector);
  if (el) el.textContent = text || "";
}

function linkButton(link) {
  const cls = link.primary ? "btn primary" : "btn";
  const external = /^https?:\/\//.test(link.url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a class="${cls}" href="${link.url}"${external}>${esc(link.label)}</a>`;
}

function renderSimpleItems(selector, items = []) {
  const el = $(selector);
  if (!el) return;
  el.innerHTML = items.map(item => `
    <article class="item">
      <div class="item-date">${esc(item.dates)}</div>
      <div>
        <div class="item-title">${esc(item.title)}</div>
        <div><strong>${esc(item.org)}</strong></div>
        ${item.details ? `<div class="muted">${esc(item.details)}</div>` : ""}
      </div>
    </article>
  `).join("");
}

function renderPublications(filter = "All") {
  const list = $("#publications-list");
  const pubs = PROFILE.publications
    .filter(p => p.featured)
    .filter(p => filter === "All" || p.type === filter)
    .sort((a, b) => b.year - a.year);

  list.innerHTML = pubs.map(p => `
    <article class="publication">
      <div class="pub-title">${esc(p.title)}</div>
      <div>${esc(p.authors)}</div>
      <div class="pub-meta">${esc(p.venue)} · ${esc(p.year)}${p.note ? ` · ${esc(p.note)}` : ""}</div>
      <div class="pub-links">
        ${(p.links || []).map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join("")}
      </div>
    </article>
  `).join("") || `<p class="muted">No featured publications in this category.</p>`;
}

function init() {
  document.title = `${PROFILE.name} — Profile`;
  document.querySelector('meta[name="description"]').setAttribute("content", `${PROFILE.name}: profile page`);

  setText("#nav-name", PROFILE.name);

  if ($("#home")) {
    setText("#hero-name", PROFILE.name);
    setText("#hero-role", PROFILE.role);
    setText("#hero-affiliation", PROFILE.affiliation);
    $("#profile-photo").src = PROFILE.photo;
    $("#profile-photo").alt = `portrait`;
    $("#hero-links").innerHTML = PROFILE.links.map(linkButton).join("");
  }

  // judge if id="about" exists in the DOM, if not, skip the about section
  if ($("#about")) {
    $("#about-text").innerHTML = PROFILE.about.map(p => `<p>${esc(p)}</p>`).join("");
    $("#research-interests").innerHTML = PROFILE.interests.map(x => `<li>${esc(x)}</li>`).join("");
  }

//   $("#news-list").innerHTML = PROFILE.news.map(item => `
//     <div class="timeline-item">
//       <time>${esc(item.date)}</time>
//       <div>${esc(item.text)}</div>
//     </div>
//   `).join("");
  if ($("#positions")) {
    renderSimpleItems("#positions-list", PROFILE.positions);
    renderSimpleItems("#education-list", PROFILE.education);
//   renderSimpleItems("#teaching-list", PROFILE.teaching);
//   renderSimpleItems("#talks-list", PROFILE.talks);
//   renderSimpleItems("#awards-list", PROFILE.awards);
//   renderSimpleItems("#service-list", PROFILE.service);
    }


    if ($("#publications")) {
        const types = ["All", ...new Set(PROFILE.publications.filter(p => p.featured).map(p => p.type))];
        $("#publication-filters").innerHTML = types.map((type, i) =>
            `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${type}">${type}</button>`
        ).join("");
        $("#publication-filters").addEventListener("click", e => {
            if (!e.target.matches(".filter-btn")) return;
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            renderPublications(e.target.dataset.filter);
        });
        renderPublications();
    }

    if ($("#projects")) {
        $("#projects-list").innerHTML = PROFILE.projects.map(project => `
            <article class="project-card">
            <h3>${project.url && project.url !== "#" ? `<a href="${project.url}" target="_blank" rel="noopener noreferrer">${esc(project.title)}</a>` : esc(project.title)}</h3>
            <p>${esc(project.description)}</p>
            <ul class="tag-list">${(project.tags || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
            </article>
        `).join("");
    }

//   setText("#contact-blurb", PROFILE.contactBlurb);
//   $("#contact-links").innerHTML = PROFILE.links.filter(l => ["Email", "GitHub", "Google Scholar", "ORCID"].includes(l.label)).map(linkButton).join("");

  const year = new Date().getFullYear();
  setText("#footer-copy", `© ${PROFILE.footer.startYear === year ? year : `${PROFILE.footer.startYear}–${year}`} ${PROFILE.name}`);

  const storedTheme = localStorage.getItem("theme");
  if (storedTheme) document.documentElement.dataset.theme = storedTheme;

  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  $(".nav-toggle").addEventListener("click", () => {
    const nav = $(".nav-links");
    const isOpen = nav.classList.toggle("open");
    $(".nav-toggle").setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach(link =>
    link.addEventListener("click", () => $(".nav-links").classList.remove("open"))
  );
}

document.addEventListener("DOMContentLoaded", init);
