/* =========================================================
   CONFIGURAÇÕES — edite aqui
   ========================================================= */
const CONFIG = {
  // Link do checkout (Hotmart, Kiwify, Eduzz...). Todos os botões "data-checkout" usam este link.
  checkoutUrl: "#oferta",

  // Preço exibido na oferta
  price: { int: "9", cents: ",90" },
};

// Aulas do curso: nome de cada design.
// Para usar uma foto no lugar do ícone, preencha o campo "img" (ex.: "IMG/aula-01.jpg").
const AULAS = [
  { name: "Jardín Nocturno en Aurora Púrpura", img: "IMG/aulas/print-01-thumb.webp" },
  { name: "Midnight Dark Balletcore 🌙", img: "IMG/aulas/print-02-thumb.webp" },
  { name: "Mariposa lavanda 🦋", img: "IMG/aulas/print-03-thumb.webp" },
  { name: "Efecto Vidrio Transparente ✨", img: "IMG/aulas/print-04-thumb.webp" },
  { name: "Uñas a cuadros rosa y marrón", img: "IMG/aulas/print-05-thumb.webp" },
  { name: "Clean Girl transparentes con francesa", img: "IMG/aulas/print-06-thumb.webp" },
  { name: "¡Uñas de sandía jugosas y dulces!", img: "IMG/aulas/print-07-thumb.webp" },
  { name: "Angelcore hermoso 💖", img: "IMG/aulas/print-08-thumb.webp" },
];

/* =========================================================
   Checkout e preço
   ========================================================= */
document.querySelectorAll("[data-checkout]").forEach((a) => (a.href = CONFIG.checkoutUrl));
document.querySelectorAll("[data-price-int]").forEach((el) => (el.textContent = CONFIG.price.int));
document.querySelectorAll("[data-price-cents]").forEach((el) => (el.textContent = CONFIG.price.cents));

/* =========================================================
   Comparação (arraste)
   ========================================================= */
document.querySelectorAll("[data-compare]").forEach((box) => {
  const range = box.querySelector("[data-compare-range]");
  const after = box.querySelector("[data-compare-after]");
  const handle = box.querySelector("[data-compare-handle]");
  const set = (v) => {
    after.style.clipPath = `inset(0 0 0 ${v}%)`;
    handle.style.left = `${v}%`;
  };
  range.addEventListener("input", (e) => set(e.target.value));
  set(range.value);
});

/* =========================================================
   Abas
   ========================================================= */
document.querySelectorAll("[data-tabs]").forEach((tabs) => {
  tabs.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.tab;
      tabs.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      tabs.querySelectorAll("[data-panel]").forEach((p) => p.classList.toggle("is-active", p.dataset.panel === id));
    });
  });
});

/* =========================================================
   Lista: guia base + 8 aulas
   ========================================================= */
const modulesBox = document.querySelector("[data-modules]");
if (modulesBox) {
  const thumb = (img, icon) => `<span class="module__thumb">${img ? `<img src="${img}" alt="" loading="lazy">` : icon}</span>`;
  modulesBox.innerHTML =
    `<div class="module module--featured">
      <span class="module__thumb module__thumb--book"><img src="IMG/mockup-guia-base.webp" alt="" loading="lazy"></span>
      <div><span class="module__n">EMPIEZA AQUÍ</span><span class="module__name">Guía base en PDF: todo lo que necesitas saber antes de la práctica</span></div>
    </div>` +
    AULAS.map(({ name, img }, i) => `
      <div class="module module--aula${i >= 2 ? ` module--fade module--fade-${i - 1}` : ""}"${i >= 2 ? ' aria-hidden="true"' : ""}>
        <span class="module__thumb module__thumb--video">${img ? `<img src="${img}" alt="" loading="lazy">` : "💅"}<span class="play" aria-hidden="true"></span></span>
        <div><span class="module__n">CLASE ${String(i + 1).padStart(2, "0")}</span><span class="module__name">${name}</span></div>
      </div>`).join("");
}

/* =========================================================
   CTA fixo no celular (aparece depois do hero)
   ========================================================= */
const sticky = document.querySelector(".sticky-cta");
const hero = document.querySelector(".hero");
const offer = document.querySelector("#oferta");
if (sticky && hero && "IntersectionObserver" in window) {
  let heroVisible = true, offerVisible = false;
  const refresh = () => sticky.classList.toggle("is-visible", !heroVisible && !offerVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; refresh(); }).observe(hero);
  new IntersectionObserver(([e]) => { offerVisible = e.isIntersecting; refresh(); }).observe(offer);
}

/* =========================================================
   Animação de entrada ao rolar
   ========================================================= */
if ("IntersectionObserver" in window) {
  const items = document.querySelectorAll(".section .container > *, .vision .container > *");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

/* =========================================================
   Calculadora de facturación (4 semanas por mes)
   ========================================================= */
const calc = document.querySelector("[data-calc]");
if (calc) {
  const inputs = calc.querySelectorAll("[data-calc-in]");
  const total = calc.querySelector("[data-calc-total]");
  const update = () => {
    const v = {};
    inputs.forEach((i) => {
      v[i.dataset.calcIn] = Number(i.value);
      calc.querySelector(`[data-calc-out="${i.dataset.calcIn}"]`).textContent = i.value;
    });
    total.textContent = (v.clients * v.days * 4 * v.price).toLocaleString("es");
  };
  inputs.forEach((i) => i.addEventListener("input", update));
  update();
}
