/* ============================================================
   MAIN SCRIPT — reads the data in projects-data.js and builds
   the page. You normally do NOT need to edit this file.
   ============================================================ */

// ---------- Fill in personal info everywhere ----------
const waLink = "https://wa.me/" + site.whatsapp;
const mailLink = "mailto:" + site.email + "?subject=CFD%20Project%20Inquiry";

document.getElementById("nav-name").textContent = site.name;
document.getElementById("nav-role").textContent = site.title;
document.getElementById("nav-whatsapp").href = waLink;
document.getElementById("hero-name").textContent = site.name;
document.getElementById("hero-title").textContent = site.title;
document.getElementById("hero-tagline").textContent = site.tagline;
document.getElementById("hero-whatsapp").href = waLink + "?text=" + encodeURIComponent("Hello " + site.name.split(" ")[0] + ", I found your portfolio and would like to discuss a project.");
document.getElementById("hero-email").href = mailLink;

const cvBtn = document.getElementById("hero-cv");
if (site.cvFile) { cvBtn.href = site.cvFile; } else { cvBtn.style.display = "none"; }

document.getElementById("about-text").innerHTML = site.about.map(p => `<p>${p}</p>`).join("");
document.getElementById("contact-whatsapp").href = waLink;
document.getElementById("contact-wa-number").textContent = site.whatsappDisplay;
document.getElementById("contact-email").href = mailLink;
document.getElementById("contact-email-text").textContent = site.email;
document.getElementById("contact-linkedin").href = site.linkedin;
document.getElementById("footer-github").href = site.github;
document.getElementById("footer-linkedin").href = site.linkedin;
document.getElementById("footer-text").textContent = "© " + new Date().getFullYear() + " " + site.name + " — CFD & FEA Engineering. Based in " + site.location + ".";
document.getElementById("wa-float").href = waLink;
document.getElementById("stat-projects").textContent = projects.length;

// ---------- Skills ----------
const skillsGrid = document.getElementById("skills-grid");
for (const [group, items] of Object.entries(site.skills)) {
  skillsGrid.insertAdjacentHTML("beforeend", `
    <div class="skill-card">
      <h3>${group}</h3>
      <div class="skill-tags">${items.map(s => `<span class="skill-tag">${s}</span>`).join("")}</div>
    </div>`);
}

// ---------- Projects grid ----------
const grid = document.getElementById("projects-grid");

function thumbOf(p) {
  const m = p.media[0];
  return m.type === "video" ? (m.poster || "") : m.src;
}

function renderProjects(filter) {
  grid.innerHTML = "";
  projects.forEach((p, i) => {
    if (filter !== "All" && p.category !== filter) return;
    const hasVideo = p.media.some(m => m.type === "video");
    grid.insertAdjacentHTML("beforeend", `
      <article class="project-card" data-index="${i}">
        <div class="pc-thumb">
          <img src="${thumbOf(p)}" alt="${p.title}" loading="lazy">
          ${hasVideo ? '<div class="pc-play">▶</div>' : ""}
          <span class="pc-badge">${p.category}</span>
          ${p.price ? `<span class="pc-price">${p.price}</span>` : ""}
        </div>
        <div class="pc-body">
          <h3>${p.title}</h3>
          <div class="pc-tools">${p.tools.map(t => `<span class="pc-tool">${t}</span>`).join("")}</div>
          <p class="pc-summary">${p.summary}</p>
          <span class="pc-more">View details →</span>
        </div>
      </article>`);
  });
  grid.querySelectorAll(".project-card").forEach(card =>
    card.addEventListener("click", () => openModal(+card.dataset.index)));
}
renderProjects("All");

// ---------- Filters ----------
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// ---------- Blog cards ----------
const blogGrid = document.getElementById("blog-grid");
if (blogGrid && typeof posts !== "undefined") {
  posts.forEach(post => {
    blogGrid.insertAdjacentHTML("beforeend", `
      <a class="blog-card" href="blog.html?id=${post.id}">
        <div class="bc-thumb"><img src="${post.cover}" alt="${post.title}" loading="lazy"></div>
        <div class="bc-body">
          <div class="bc-meta"><span>${post.date}</span>${post.tags.map(t => `<span class="skill-tag">${t}</span>`).join("")}</div>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <span class="pc-more">Read article →</span>
        </div>
      </a>`);
  });
}

// ---------- Modal ----------
const modal = document.getElementById("modal");
const mediaBox = document.getElementById("modal-media");
const thumbsBox = document.getElementById("modal-thumbs");

function showMedia(p, idx) {
  const m = p.media[idx];
  mediaBox.innerHTML = m.type === "video"
    ? `<video src="${m.src}" poster="${m.poster || ""}" controls autoplay muted loop></video>`
    : `<img src="${m.src}" alt="${p.title}">`;
  thumbsBox.querySelectorAll("img").forEach((t, i) => t.classList.toggle("active", i === idx));
}

function openModal(index) {
  const p = projects[index];
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-tools").textContent = p.category + " · " + p.tools.join(" · ");
  document.getElementById("modal-summary").textContent = p.summary;
  const priceEl = document.getElementById("modal-price");
  priceEl.textContent = p.price ? "Pricing: " + p.price : "";
  priceEl.style.display = p.price ? "block" : "none";
  document.getElementById("modal-whatsapp").href =
    waLink + "?text=" + encodeURIComponent(`Hello, I'm interested in a simulation like your "${p.title}" project.`);
  thumbsBox.innerHTML = p.media.map((m, i) =>
    `<img src="${m.type === "video" ? (m.poster || "") : m.src}" data-i="${i}" alt="preview ${i + 1}">`).join("");
  thumbsBox.querySelectorAll("img").forEach(t =>
    t.addEventListener("click", () => showMedia(p, +t.dataset.i)));
  showMedia(p, 0);
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  mediaBox.innerHTML = ""; // stop any playing video
  document.body.style.overflow = "";
}
document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// ---------- Mobile menu ----------
const navLinks = document.getElementById("nav-links");
document.getElementById("nav-burger").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
