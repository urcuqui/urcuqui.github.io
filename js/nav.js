const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
const mobile = matchMedia("(max-width: 960px)");

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.hidden = mobile.matches && !open;
}

function adaptMenu() {
  menu.hidden = !mobile.matches;
  toggleMenu(false);
}

adaptMenu();
mobile.addEventListener("change", adaptMenu);
menu.addEventListener("click", () => toggleMenu(nav.hidden));
nav.addEventListener("click", () => toggleMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && !nav.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});
function closeOutside(event) {
  if (!event.target.closest("header")) toggleMenu(false);
}
document.addEventListener("click", closeOutside);
document.addEventListener("focusin", closeOutside);

// Keep the same native button behaviour for commands and both filter groups.
function activateGroup(group, update) {
  const buttons = [...group.querySelectorAll("button")];
  function select(button) {
    for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
    update(button);
  }
  for (const button of buttons) button.addEventListener("click", () => select(button));
  group.hidden = false;
  return () => select(buttons[0]);
}

activateGroup(document.querySelector(".commands"), (button) => {
  for (const line of document.querySelectorAll("#terminal-output p")) {
    line.hidden = line.id !== button.getAttribute("aria-controls");
  }
});

const resets = new Map();
for (const group of document.querySelectorAll(".filters")) {
  const section = group.closest("section");
  const entries = [...section.querySelectorAll("[data-topic]")];
  const reset = activateGroup(group, (button) => {
    const filter = button.dataset.filter;
    let count = 0;
    for (const entry of entries) {
      entry.hidden = filter !== "all" && !entry.dataset.topic.split(" ").includes(filter);
      if (!entry.hidden) count++;
    }
    const label = count === 1 ? section.id.slice(0, -1) : section.id;
    section.querySelector('[role="status"]').textContent = count + " " + label + " shown";
  });
  resets.set(section, reset);
}

// A research card can point into a filtered project grid.
function revealTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches("details")) target.open = true;
  if (target?.hidden && target.hasAttribute("data-topic")) {
    resets.get(target.closest("section"))();
    target.scrollIntoView();
  }
}
revealTarget();
window.addEventListener("hashchange", revealTarget);
document.addEventListener("click", (event) => {
  const anchor = event.target.closest("a");
  if (anchor?.hash && anchor.hash === location.hash) revealTarget();
});

const links = [...nav.querySelectorAll("a")];
const sections = [...document.querySelectorAll("main > section")];
function highlight() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  let index = atEnd ? sections.length - 1 : 0;
  if (!atEnd) {
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 120) index = i;
    });
  }
  if (links[index].hasAttribute("aria-current")) return;
  links.forEach((link) => link.removeAttribute("aria-current"));
  links[index].setAttribute("aria-current", "location");
}
highlight();
window.addEventListener("scroll", highlight, { passive: true });
window.addEventListener("resize", highlight);
