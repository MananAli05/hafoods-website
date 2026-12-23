const WHATSAPP_NUMBER = "923003915290";
const MAX_QUANTITY = 20;

const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const formatPrice = (amount) => `Rs ${amount.toLocaleString("en-US")}`;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setupWhatsAppLinks() {
  document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = whatsappUrl(link.dataset.wa);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

function setupProducts() {
  document.querySelectorAll(".product").forEach((product) => {
    const size = product.dataset.size;
    const unitPrice = Number(product.dataset.price);
    const output = product.querySelector("output");
    const price = product.querySelector(".price");
    const order = product.querySelector(".order");
    let quantity = 1;

    const render = () => {
      const total = unitPrice * quantity;
      output.textContent = quantity;
      price.textContent = formatPrice(total);
      order.href = whatsappUrl(
        `Assalam o Alaikum, I want to order HAFoods Desi Ghee ${size} x ${quantity} (${formatPrice(total)}).`
      );
    };

    product.querySelectorAll("[data-step]").forEach((button) => {
      button.addEventListener("click", () => {
        quantity = Math.min(MAX_QUANTITY, Math.max(1, quantity + Number(button.dataset.step)));
        render();
      });
    });

    render();
  });
}

function setupDust() {
  const container = document.getElementById("hero-dust");
  if (!container || reducedMotion) return;

  for (let i = 0; i < 26; i += 1) {
    const particle = document.createElement("i");
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    particle.style.setProperty("--time", `${9 + Math.random() * 9}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 14}s`);
    particle.style.setProperty("--x", `${Math.random() * 120 - 60}px`);
    container.appendChild(particle);
  }
}

function setupReveals() {
  const selectors = [
    "h2",
    "main .lead",
    ".feature",
    ".product",
    ".step",
    ".photo",
    ".test",
    "details",
    ".village-points > div",
    ".contact-list li",
    ".map",
    ".footer-grid > div",
  ].join(",");

  const items = [...document.querySelectorAll(selectors)].filter((el) => !el.closest(".hero"));

  items.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((child) => child.matches(selectors));
    el.style.setProperty("--delay", `${Math.min(siblings.indexOf(el), 5) * 0.12}s`);
    el.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".reveal, .steps").forEach((el) => observer.observe(el));
  document.documentElement.classList.add("js");
}

function setupScrollEffects() {
  const progress = document.getElementById("progress");
  const header = document.getElementById("header");
  const heroBg = document.getElementById("hero-bg");
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle("is-small", y > 40);
    if (!reducedMotion && y < window.innerHeight * 1.2) {
      heroBg.style.transform = `translateY(${y * 0.35}px)`;
    }
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    },
    { passive: true }
  );

  update();
}

document.getElementById("year").textContent = new Date().getFullYear();
setupWhatsAppLinks();
setupProducts();
setupDust();
setupReveals();
setupScrollEffects();
