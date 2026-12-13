/* =========================================================
   CONFIGURAÇÕES — edite aqui
   ========================================================= */
const CONFIG = {
  // Link do checkout (Hotmart, Kiwify, Eduzz...). Todos os botões "data-checkout" usam este link.
  checkoutUrl: "#oferta",

  // Data em que a oferta de lançamento termina (AAAA-MM-DDTHH:MM:SS, horário de Brasília)
  offerEnds: "2027-01-31T23:59:59-03:00",

  // Preço exibido na oferta
  price: { int: "[47]", cents: ",00" },
};

// Aulas do curso: troque "[Nome do design]" pelo nome de cada design.
// Para usar uma foto no lugar do ícone, preencha o campo "img" (ex.: "IMG/aula-01.jpg").
const AULAS = [
  { name: "[Nome do design 1]", img: "" },
  { name: "[Nome do design 2]", img: "" },
  { name: "[Nome do design 3]", img: "" },
  { name: "[Nome do design 4]", img: "" },
  { name: "[Nome do design 5]", img: "" },
  { name: "[Nome do design 6]", img: "" },
  { name: "[Nome do design 7]", img: "" },
  { name: "[Nome do design 8]", img: "" },
];

/* =========================================================
   Checkout e preço
   ========================================================= */
document.querySelectorAll("[data-checkout]").forEach((a) => (a.href = CONFIG.checkoutUrl));
document.querySelectorAll("[data-price-int]").forEach((el) => (el.textContent = CONFIG.price.int));
document.querySelectorAll("[data-price-cents]").forEach((el) => (el.textContent = CONFIG.price.cents));

/* =========================================================
   Contagem regressiva
   ========================================================= */
function updateCountdown() {
  const diff = Math.max(0, new Date(CONFIG.offerEnds) - new Date());
  const days = Math.ceil(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  document.querySelectorAll("[data-countdown-days]").forEach((el) => (el.textContent = days));
  document.querySelectorAll("[data-countdown-text]").forEach(
    (el) => (el.textContent = diff > 0 ? `${Math.floor(diff / 86400000)}d ${h}h ${m}min` : "hoje")
  );
}
updateCountdown();
setInterval(updateCountdown, 30000);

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
   Cartão "mostrar resposta"
   ========================================================= */
document.querySelectorAll("[data-flipcard]").forEach((card) => {
  const btn = card.querySelector("[data-flipcard-btn]");
  const answer = card.querySelector(".flipcard__answer");
  btn.addEventListener("click", () => {
    answer.hidden = !answer.hidden;
    btn.textContent = answer.hidden ? "Mostrar resposta" : "Esconder resposta";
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
      ${thumb("", "📖")}
      <div><span class="module__n">COMECE AQUI</span><span class="module__name">Guia base em PDF: tudo o que você precisa saber antes da prática</span></div>
    </div>` +
    AULAS.map(({ name, img }, i) => `
      <div class="module">
        ${thumb(img, "💅")}
        <div><span class="module__n">AULA ${String(i + 1).padStart(2, "0")}</span><span class="module__name">${name}</span></div>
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
