const FORMSPREE_CONTACT_URL = "https://formspree.io/f/mwvydoje";
const FORMSPREE_NEWSLETTER_URL = "https://formspree.io/f/mwvydoje";
const GITHUB_USERNAME = "sumitsingh751";

document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();
  initMobileMenu();
  initResumeTabs();
  initPortfolioFilter();
  initContactForm();
  initNewsletterForm();
  initBackToTop();
  initProjectModal();
  initCurrentYear();
  initHeaderScroll();
  initSkillBars();
  initSmoothScroll();
  initResumeDownload();
  fetchGitHubActivity();
});

window.addEventListener("load", hideLoadingScreen);
setTimeout(hideLoadingScreen, 2000);

function initLoadingScreen() {
  setTimeout(hideLoadingScreen, 800);
}

function hideLoadingScreen() {
  const loadingScreen = document.querySelector(".loading-screen");
  if (loadingScreen) {
    loadingScreen.classList.add("hidden");
  }
}

function initMobileMenu() {
  const menuButton = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (!menuButton || !navLinks) return;

  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuButton.innerHTML = navLinks.classList.contains("active")
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuButton.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

function initResumeTabs() {
  const tabs = document.querySelectorAll(".resume-tab");
  const tabContents = document.querySelectorAll(".tab-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => item.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      tab.classList.add("active");
      document
        .getElementById(`${tab.dataset.tab}-tab`)
        ?.classList.add("active");
    });
  });
}

function initPortfolioFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".portfolio-item");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;

      projects.forEach((project) => {
        const shouldShow =
          filter === "all" || project.dataset.category === filter;

        project.style.display = shouldShow ? "block" : "none";
      });
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");
  const successClose = document.getElementById("successClose");

  successClose?.addEventListener("click", () => {
    successMessage?.classList.remove("active");
  });

  if (!form) return;

  form.setAttribute("action", FORMSPREE_CONTACT_URL);
  form.setAttribute("method", "POST");
}

function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  form.setAttribute("action", FORMSPREE_NEWSLETTER_URL);
  form.setAttribute("method", "POST");
}

function initBackToTop() {
  const button = document.getElementById("backToTop");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 300);
  });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  if (!modal || !modalBody) return;

  document.querySelectorAll(".portfolio-item").forEach((project) => {
    project.addEventListener("click", () => {
      const title = project.querySelector(".portfolio-info h3")?.textContent;
      const description = project.querySelector(".portfolio-info p")?.textContent;
      const image = project.querySelector(".portfolio-image img")?.getAttribute("src");
      const tags = [...project.querySelectorAll(".portfolio-tags span")]
        .map((tag) => `<span>${tag.textContent}</span>`)
        .join("");

      modalBody.innerHTML = `
        ${image ? `<img src="${image}" alt="${title || "Project"}" style="width:100%;border-radius:12px;margin-bottom:24px;">` : ""}
        <h2>${title || "Project Details"}</h2>
        <p style="margin-bottom:20px;color:var(--gray-color);">${description || ""}</p>
        <div class="portfolio-tags">${tags}</div>
      `;

      modal.classList.add("active");
    });
  });

  modalClose?.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      modal.classList.remove("active");
    }
  });
}

function initCurrentYear() {
  const year = document.getElementById("currentYear");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

function initHeaderScroll() {
  const header = document.querySelector("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    header.style.padding = window.scrollY > 80 ? "10px 0" : "15px 0";
    header.style.boxShadow =
      window.scrollY > 80
        ? "0 5px 20px rgba(0, 0, 0, 0.1)"
        : "0 5px 20px rgba(0, 0, 0, 0.05)";
  });
}

function initSkillBars() {
  const progressBars = document.querySelectorAll(".progress-bar");

  if (!("IntersectionObserver" in window)) {
    progressBars.forEach((bar) => {
      bar.style.width = `${bar.dataset.width || 0}%`;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = `${entry.target.dataset.width || 0}%`;
        }
      });
    },
    { threshold: 0.4 }
  );

  progressBars.forEach((bar) => observer.observe(bar));
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();

      const headerHeight = document.querySelector("header")?.offsetHeight || 0;
      window.scrollTo({
        top: target.offsetTop - headerHeight,
        behavior: "smooth",
      });
    });
  });
}

function initResumeDownload() {
  const button = document.getElementById("downloadResumeBtn");
  if (!button) return;

  button.setAttribute("href", "CV.pdf");
  button.setAttribute("download", "Sumit_Singh_CV.pdf");
}

async function fetchGitHubActivity() {
  const githubStat = [...document.querySelectorAll(".stat-item")].find((item) =>
    item.textContent.includes("GitHub Contributions")
  );
  const count = githubStat?.querySelector("h3");

  if (!count) return;

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`
    );
    if (!response.ok) return;

    const events = await response.json();
    const pushEvents = events.filter((event) => event.type === "PushEvent");

    count.textContent = pushEvents.length ? `${pushEvents.length}+` : count.textContent;
  } catch {
    // Keep the hardcoded number when GitHub blocks or fails.
  }
}

function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  const isSuccess = type === "success";

  notification.innerHTML = `
    <i class="fas fa-${isSuccess ? "check-circle" : "exclamation-circle"}"></i>
    <span>${message}</span>
  `;

  Object.assign(notification.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    zIndex: "10000",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    maxWidth: "320px",
    padding: "14px 18px",
    borderRadius: "8px",
    color: "#fff",
    backgroundColor: isSuccess ? "var(--success-color)" : "var(--error-color)",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.18)",
    transform: "translateX(130%)",
    transition: "transform 0.3s ease",
  });

  document.body.appendChild(notification);
  requestAnimationFrame(() => {
    notification.style.transform = "translateX(0)";
  });

  setTimeout(() => {
    notification.style.transform = "translateX(130%)";
    setTimeout(() => notification.remove(), 300);
  }, 3500);
}
