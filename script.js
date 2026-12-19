// Smooth scrolling para links do menu
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Animação de entrada dos elementos
function animateOnScroll() {
  const elements = document.querySelectorAll(".fade-in");

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("visible");
    }
  });
}

// Executar animação no scroll
window.addEventListener("scroll", animateOnScroll);

// Executar animação no carregamento da página
window.addEventListener("load", animateOnScroll);

// Header com efeito de transparência
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(2, 11, 26, 0.98)";
  } else {
    header.style.background = "rgba(2, 11, 26, 0.95)";
  }
});

// Efeito parallax no hero
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  const heroContent = document.querySelector(".hero-content");

  if (hero && heroContent) {
    const scrolled = window.pageYOffset;
    let parallax = scrolled * 0.5;

    const bottomMargin = 100;
    const heroHeight = hero.offsetHeight;
    const contentHeight = heroContent.offsetHeight;
    const maxTranslateY = (heroHeight - contentHeight) / 2 - bottomMargin;

    const finalTranslateY = Math.max(0, Math.min(parallax, maxTranslateY));

    heroContent.style.transform = `translateY(${finalTranslateY}px)`;
  }
});

// Ano atual no rodapé
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Menu mobile
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");

function setMenuOpen(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  navMenu.classList.toggle("is-open", open);
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  // Fecha ao escolher uma seção
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Fecha com Esc e devolve o foco ao botão
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });

  // Fecha ao voltar para a largura de desktop
  window.matchMedia("(min-width: 769px)").addEventListener("change", (e) => {
    if (e.matches) setMenuOpen(false);
  });
}
