document.addEventListener("DOMContentLoaded", () => {
  const views = document.querySelectorAll(".view");
  const navLinks = document.querySelectorAll(".nav a");
  const toggle = document.getElementById("mode-toggle");

  // Theme: load saved preference
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
    toggle.checked = true;
  }

  toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", toggle.checked ? "dark" : "light");
  });

  // Navigation logic
  function showView(viewName) {
    views.forEach((vw) => {
      if (vw.id === "view-" + viewName) {
        vw.classList.add("active");
      } else {
        vw.classList.remove("active");
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const viewName = link.getAttribute("data-view");
      showView(viewName);
      // Optionally update URL hash
      window.location.hash = viewName;
    });
  });

  // On load, check URL hash
  const hash = window.location.hash.substring(1);
  if (hash) {
    showView(hash);
  } else {
    showView("home");
  }
});
