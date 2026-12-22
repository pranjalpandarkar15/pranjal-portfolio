"use strict";

// Progressive enhancement: the content remains visible without JavaScript.
document.documentElement.classList.add("js");
const root = document.documentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  root.dataset.theme = theme;
  const next = theme === "dark" ? "light" : "dark";
  themeToggle.textContent = next === "light" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", "Switch to " + next + " theme");
  themeToggle.title = "Switch to " + next + " theme";
}
let savedTheme;
try { savedTheme = localStorage.getItem("pranjal-theme"); } catch {}
applyTheme(savedTheme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("pranjal-theme", next); } catch {}
});

// Mobile navigation
const menu = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav-links");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open menu");
  menu.textContent = "☰";
}
menu.addEventListener("click", () => {
  if (nav.classList.contains("open")) return closeMenu();
  nav.classList.add("open");
  menu.setAttribute("aria-expanded", "true");
  menu.setAttribute("aria-label", "Close menu");
  menu.textContent = "×";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
window.matchMedia("(min-width: 781px)").addEventListener("change", closeMenu);

// Filter and search projects
const filters = [...document.querySelectorAll(".filter-button")];
const search = document.querySelector("#project-search");
const cards = [...document.querySelectorAll(".project-card")];
const resultCount = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
let selected = "all";

function filterProjects() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  cards.forEach(card => {
    const matches = (selected === "all" || card.dataset.category === selected)
      && card.textContent.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) count++;
  });
  resultCount.textContent = count + (count === 1 ? " project" : " projects");
  empty.hidden = count !== 0;
}
filters.forEach(button => button.addEventListener("click", () => {
  selected = button.dataset.filter;
  filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  filterProjects();
}));
search.addEventListener("input", filterProjects);

// Project details from the resume — no invented results or links.
const projects = {
  wanderlust: {
    title: "WanderLust", category: "Full stack development",
    description: "A full-stack travel listing platform designed around listing management and responsive user interfaces.",
    highlights: ["Create, read, update and delete travel listings.", "User authentication and authorization.", "RESTful APIs built with Node.js and Express."],
    tags: ["Node.js", "Express", "MongoDB", "EJS", "Bootstrap"]
  },
  spam: {
    title: "Email Spam Detection", category: "Machine learning · NLP",
    description: "An email classification project exploring natural language processing and supervised learning.",
    highlights: ["Represented text with TF-IDF vectorization.", "Compared Multinomial Naive Bayes and Logistic Regression.", "Used classification metrics to evaluate the models."],
    tags: ["Python", "Pandas", "Scikit-learn", "TF-IDF"]
  },
  churn: {
    title: "Customer Churn Analysis", category: "Data analytics",
    description: "Data exploration focused on identifying churn patterns and factors associated with retention.",
    highlights: ["Exploratory data analysis of customer records.", "Visualized behavior and churn relationships.", "Developed actionable insights from the observed patterns."],
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"]
  }
};
const dialog = document.querySelector("#project-dialog");
function fillList(element, items) {
  element.replaceChildren(...items.map(item => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
}
document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.open];
    if (!project) return;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-category").textContent = project.category;
    document.querySelector("#dialog-description").textContent = project.description;
    fillList(document.querySelector("#dialog-highlights"), project.highlights);
    fillList(document.querySelector("#dialog-tags"), project.tags);
    dialog.showModal(); // Native dialog supports Escape and focus containment.
  });
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

// Scroll progress, active section and back-to-top.
const progress = document.querySelector("#scroll-progress");
const backTop = document.querySelector("#back-top");
const navLinks = [...nav.querySelectorAll("a")];
function updateScroll() {
  const total = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (total > 0 ? Math.min(100, Math.max(0, scrollY / total * 100)) : 0) + "%";
  backTop.classList.toggle("visible", scrollY > 500);
  let active = null;
  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (section && section.getBoundingClientRect().top <= 150) active = link;
  });
  navLinks.forEach(link => {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" }));
updateScroll();

// Lightweight scroll reveal. Never hide content when observers are unsupported.
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll("#about, #experience, #skills, .certification-layout, #contact").forEach(element => {
    if (element.getBoundingClientRect().top > innerHeight) {
      element.classList.add("reveal-pending");
      observer.observe(element);
    }
  });
}

// Rotating role text; the screen-reader label remains stable.
const roles = ["Full Stack Development", "Machine Learning", "Data Analytics", "Problem Solving"];
let roleIndex = 0;
let roleTimer;
let rolesPaused = false;
const roleToggle = document.querySelector("#role-toggle");
function startRoles() {
  clearInterval(roleTimer);
  roleToggle.hidden = reducedMotion.matches;
  if (reducedMotion.matches || rolesPaused) return;
  roleTimer = setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    document.querySelector("#role-text").textContent = roles[roleIndex];
  }, 2800);
}
roleToggle.addEventListener("click", () => {
  rolesPaused = !rolesPaused;
  roleToggle.textContent = rolesPaused ? "Play" : "Pause";
  roleToggle.setAttribute("aria-label", rolesPaused ? "Play rotating role text" : "Pause rotating role text");
  startRoles();
});
reducedMotion.addEventListener("change", startRoles);
startRoles();

// Accent picker: independent from dark/light theme.
const paletteToggle = document.querySelector("#palette-toggle");
const palettePanel = document.querySelector("#palette-panel");
const swatches = [...document.querySelectorAll("[data-accent-choice]")];
function applyAccent(accent) {
  if (!["violet","ocean","mint","coral"].includes(accent)) accent = "violet";
  root.dataset.accent = accent;
  swatches.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.accentChoice === accent)));
}
let storedAccent;
try { storedAccent = localStorage.getItem("pranjal-accent"); } catch {}
applyAccent(storedAccent || "violet");
function closePalette() {
  palettePanel.hidden = true;
  paletteToggle.setAttribute("aria-expanded","false");
}
paletteToggle.addEventListener("click", () => {
  palettePanel.hidden = !palettePanel.hidden;
  paletteToggle.setAttribute("aria-expanded",String(!palettePanel.hidden));
});
swatches.forEach(button => button.addEventListener("click", () => {
  applyAccent(button.dataset.accentChoice);
  try { localStorage.setItem("pranjal-accent",button.dataset.accentChoice); } catch {}
}));
document.addEventListener("click", event => {
  if (!palettePanel.hidden && !palettePanel.contains(event.target) && !paletteToggle.contains(event.target)) closePalette();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !palettePanel.hidden) { closePalette(); paletteToggle.focus(); }
});
