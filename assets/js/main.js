document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  if (typeof SITE_CONFIG !== "undefined") {
    document.querySelectorAll("[data-social]").forEach((link) => {
      const key = link.dataset.social;
      const value = SITE_CONFIG[key];
      if (value) {
        link.href = value;
        if (key !== "cv") {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
      } else {
        link.hidden = true;
      }
    });
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const publicationItems = document.querySelectorAll(".publication-item[data-kind]");
  const publicationGroups = document.querySelectorAll(".publication-group[data-group]");
  if (filterButtons.length && publicationItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
        publicationItems.forEach((item) => {
          item.hidden = filter !== "all" && item.dataset.kind !== filter;
        });
        publicationGroups.forEach((group) => {
          const visibleItems = group.querySelectorAll('.publication-item:not([hidden])');
          group.hidden = visibleItems.length === 0;
        });
      });
    });
  }
});
