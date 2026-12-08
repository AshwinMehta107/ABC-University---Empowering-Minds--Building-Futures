const navLinks = document.getElementById("NAVLINKS");
const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");

if (navLinks && !menuToggle) {
  const open = document.createElement("button");
  const close = document.createElement("button");
  open.className = close.className = "secondary-menu";
  open.type = close.type = "button";
  open.setAttribute("aria-label", "Open menu");
  open.setAttribute("aria-expanded", "false");
  close.setAttribute("aria-label", "Close menu");
  open.textContent = "☰";
  close.textContent = "×";
  document.querySelector("nav > .fa-bars")?.replaceWith(open);
  navLinks.querySelector(".fa-times")?.replaceWith(close);
  const toggle = (isOpen) => {
    navLinks.classList.toggle("is-open", isOpen);
    open.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  };
  open.addEventListener("click", () => toggle(true));
  close.addEventListener("click", () => toggle(false));
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => toggle(false)));
}

function setMenu(open) {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", open);
  document.body.classList.toggle("menu-open", open);
}

function ShowMenu() {
  setMenu(true);
}
function hideMenu() {
  setMenu(false);
}

menuToggle?.addEventListener("click", () => setMenu(true));
menuClose?.addEventListener("click", () => setMenu(false));
navLinks
  ?.querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.14 },
);
document
  .querySelectorAll(".reveal")
  .forEach((element) => observer.observe(element));
