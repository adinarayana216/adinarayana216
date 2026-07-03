// ============================================
// Mobile nav toggle
// ============================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after tapping a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ============================================
// Nav: highlight active section on scroll
// ============================================
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

function onScroll() {
  const scrollPos = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (!link) return;
    if (scrollPos >= top && scrollPos < top + height) {
      links.forEach((l) => (l.style.color = ""));
      link.style.color = "#0B0E1F";
      link.style.fontWeight = "600";
    } else {
      link.style.fontWeight = "";
    }
  });
}

window.addEventListener("scroll", onScroll);
