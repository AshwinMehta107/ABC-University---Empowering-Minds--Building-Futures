const navLinks = document.getElementById("NAVLINKS");
const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");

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
