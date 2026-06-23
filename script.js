// =========================
// Loader
// =========================
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("out");
  }, 2300);
});

// =========================
// Scroll Reveal
// =========================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll(".rev").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 70 + "ms";
  observer.observe(el);
});

// =========================
// Menu Tab Switch
// =========================
function switchTab(id, btn) {
  document.querySelectorAll(".menu-panel").forEach((panel) => {
    panel.classList.remove("show");
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.remove("active");
  });

  const activePanel = document.getElementById("tab-" + id);
  if (activePanel) activePanel.classList.add("show");

  if (btn) btn.classList.add("active");
}