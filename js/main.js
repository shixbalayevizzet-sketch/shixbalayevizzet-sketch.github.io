(() => {
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll(".theme-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const backToTop = document.querySelector(".back-to-top");
  const linkedInUrl = "https://www.linkedin.com/in/izz%C9%99t-%C5%9Fixbalayev-204698394";
  const linkedInIconPath = "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
  const githubIconPath = document.querySelector(".github-link svg path");
  if (githubIconPath) {
    const githubIconPathData = githubIconPath.getAttribute("d");
    document.querySelectorAll(".footer-github-link svg path").forEach((path) => {
      path.setAttribute("d", githubIconPathData);
    });
  }

  function createLinkedInLink(footer) {
    const link = document.createElement("a");
    link.className = footer ? "footer-linkedin-link" : "linkedin-link";
    link.href = linkedInUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Visit Izzat Shikhbalayev's LinkedIn profile");

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", linkedInIconPath);
    icon.append(path);
    link.append(icon);

    if (footer) {
      const label = document.createElement("span");
      label.textContent = "LinkedIn";
      link.append(label);
    }

    return link;
  }

  document.querySelectorAll(".github-link").forEach((githubLink) => {
    const nextLink = githubLink.nextElementSibling;
    if (!nextLink || !nextLink.classList.contains("linkedin-link")) {
      githubLink.insertAdjacentElement("afterend", createLinkedInLink(false));
    }
  });
  document.querySelectorAll(".footer-github-link").forEach((githubLink) => {
    const nextLink = githubLink.nextElementSibling;
    if (!nextLink || !nextLink.classList.contains("footer-linkedin-link")) {
      githubLink.insertAdjacentElement("afterend", createLinkedInLink(true));
    }
  });

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("izzat-portfolio-theme");
  } catch (error) {
    // Theme persistence is optional when storage is unavailable.
  }
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }

  const updateThemeButton = () => {
    const isLight = root.dataset.theme === "light";
    themeButtons.forEach((button) => {
      button.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
      button.setAttribute("aria-pressed", String(isLight));
    });
  };
  updateThemeButton();

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = nextTheme;
      try {
        window.localStorage.setItem("izzat-portfolio-theme", nextTheme);
      } catch (error) {
        // The current page still changes theme if storage is unavailable.
      }
      updateThemeButton();
    });
  });

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    menuButton.querySelector(".sr-only").textContent = "Open navigation menu";
  };
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
      menuButton.querySelector(".sr-only").textContent = isOpen ? "Open navigation menu" : "Close navigation menu";
    });
    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  if (backToTop) {
    const updateBackToTop = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 420);
    };
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
