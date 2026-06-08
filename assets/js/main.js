const pageName = location.pathname.split("/").pop() || "index.html";

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  initTheme();
  initLoader();
  initAOS();
  initRevealAnimations();
  initCounters();
  initPortfolioFilters();
  setFooterYear();
  normalizeSignupButtons();
});

function setActiveNav() {
  document.querySelectorAll("[data-page]").forEach((link) => {
    if (link.dataset.page === pageName && link.classList.contains("nav-link")) {
      link.classList.add("active");
    }
  });
}

function initTheme() {
  const saved = localStorage.getItem("dm_theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.innerHTML = saved === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
    button.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", current);
      localStorage.setItem("dm_theme", current);
      document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
        btn.innerHTML = current === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
      });
    });
  });
}

function initLoader() {
  const loader = document.querySelector(".loader");
  if (!loader) return;
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hidden"), 280);
  });
}

function initAOS() {
  const items = document.querySelectorAll(".reveal");
  items.forEach((item, index) => {
    if (!item.dataset.aos) {
      item.dataset.aos = index % 3 === 0 ? "fade-up" : index % 3 === 1 ? "fade-right" : "fade-left";
    }
  });

  if (window.AOS) {
    window.AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 72,
    });
    return;
  }

  const cssId = "aos-css";
  if (!document.getElementById(cssId)) {
    const link = document.createElement("link");
    link.id = cssId;
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/aos@2.3.4/dist/aos.css";
    document.head.appendChild(link);
  }

  if (!window.__aosLoading) {
    window.__aosLoading = true;
    const script = document.createElement("script");
    script.src = "https://unpkg.com/aos@2.3.4/dist/aos.js";
    script.onload = () => {
      window.AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        offset: 72,
      });
    };
    document.body.appendChild(script);
  }
}

function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.45 }
  );
  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(el) {
  const target = Number(el.dataset.count);
  const duration = 1200;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = `${Math.floor(target * progress)}+`;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initPortfolioFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  const projects = document.querySelectorAll("[data-category]");
  if (!buttons.length) return;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      projects.forEach((project) => {
        const show = filter === "all" || project.dataset.category === filter;
        project.classList.toggle("d-none", !show);
      });
    });
  });
}

function normalizeSignupButtons() {
  document.querySelectorAll('a[href="signup.html"], a[data-page="signup.html"]').forEach((button) => {
    button.classList.remove("btn-primary");
    button.classList.add("btn", "btn-outline-primary");
  });
}

function setFooterYear() {
  const year = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = year;
  });
}

function showToast(message, type = "success") {
  const container = document.querySelector(".toast-container") || createToastContainer();
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-bg-${type} border-0 show`;
  toast.setAttribute("role", "alert");
  toast.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function createToastContainer() {
  const container = document.createElement("div");
  container.className = "toast-container position-fixed top-0 end-0 p-3";
  container.style.zIndex = "4000";
  document.body.appendChild(container);
  return container;
}

function fieldValue(id) {
  return document.getElementById(id)?.value.trim() || "";
}

function setError(id, message) {
  const field = document.getElementById(id);
  const error = document.querySelector(`[data-error-for="${id}"]`);
  if (error) error.textContent = message;
  if (field) field.classList.toggle("is-invalid", Boolean(message));
}

function clearErrors(form) {
  form.querySelectorAll("[data-error-for]").forEach((el) => (el.textContent = ""));
  form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value) {
  return /^[+]?[\d\s-]{10,15}$/.test(value);
}

function isStrongPassword(value) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(value);
}
