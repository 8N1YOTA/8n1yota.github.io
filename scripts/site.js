const KEY = "8n1yota-lang";
const root = document.documentElement;
const langButtons = document.querySelectorAll(".lang-switch button");

function setLang(lang) {
  root.lang = lang;
  langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
}

setLang(root.lang === "en" ? "en" : "ja");
langButtons.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

const menuButton = document.querySelector(".menu-button");
const nav = document.getElementById("site-nav");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  nav?.classList.toggle("is-open", open);
});
nav?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }),
);

document.querySelectorAll('a[href="#"]').forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));
