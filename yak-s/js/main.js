document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- 테마 (라이트/다크) ---------- */
const root = document.documentElement;

function storageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function storageSet(key, value) {
  try { localStorage.setItem(key, value); } catch { /* 저장 불가 환경 무시 */ }
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = storageGet("theme") || (prefersDark ? "dark" : "light");

document.getElementById("themeToggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  storageSet("theme", root.dataset.theme);
});

/* ---------- 내비게이션 ---------- */
const nav = document.getElementById("nav");
const burger = document.getElementById("navBurger");
const toTop = document.getElementById("toTop");

function closeMenu() {
  nav.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
}
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav__menu a").forEach((a) => a.addEventListener("click", closeMenu));

window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 20);
  toTop.classList.toggle("is-show", window.scrollY > 600);
}, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// 현재 섹션을 메뉴에 표시 (데이터 섹션은 '솔루션' 메뉴로 묶음)
const menuLinks = [...document.querySelectorAll(".nav__menu a")];
const sectionToMenu = { data: "solution" };
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = sectionToMenu[entry.target.id] || entry.target.id;
    menuLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => activeObserver.observe(s));

/* ---------- 스크롤 등장 ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  revealObserver.observe(el);
});

/* ---------- 순차 하이라이트 (솔루션 흐름, DB 구축 프로세스) ---------- */
function cycleHighlight(listEl, interval) {
  const items = [...listEl.children];
  let i = 0;
  setInterval(() => {
    items.forEach((li, idx) => li.classList.toggle("is-on", idx === i));
    i = (i + 1) % items.length;
  }, interval);
}
cycleHighlight(document.getElementById("flowSteps"), 1300);
cycleHighlight(document.getElementById("pipeline"), 900);
