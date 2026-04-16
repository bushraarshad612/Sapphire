document.addEventListener("DOMContentLoaded", function () {
  const animateTargets = document.querySelectorAll(
    ".product-card, .footer, section .container > h2, .about"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animateTargets.forEach((item) => observer.observe(item));

  document.querySelectorAll(".product-card").forEach((card, index) => {
    card.style.setProperty("--delay", `${index * 80}ms`);
  });

  document.querySelectorAll(".cssbuttons-io-button, .button").forEach((button) => {
    button.addEventListener("mouseenter", () => button.classList.add("pulse"));
    button.addEventListener("mouseleave", () => button.classList.remove("pulse"));
  });

  const searchForm = document.querySelector("form[role='search']");
  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const searchInput = searchForm.querySelector("input.search");
      const query = searchInput ? searchInput.value.trim() : "";
      if (query) {
        alert(`Searching for: ${query}`);
      } else {
        alert("Please enter a search term before searching.");
      }
    });
  }

  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (href === "index.html" && currentPage === "")) {
      link.classList.add("active-page");
    }
  });
});
