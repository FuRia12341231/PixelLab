const articles = [
  {
    category: "Games",
    date: "12 dez, 2026",
    readTime: "6 min de leitura",
    title: "Mais FPS sem trocar de PC: por onde começar",
    excerpt: "Antes de comprar uma placa nova, descubra os ajustes que podem deixar seus jogos mais estáveis.",
    href: "artigos/guia-para-melhorar-desempenho-nos-games.html",
    theme: "games",
    symbol: "↗",
    searchTerms: "fps desempenho jogos pc taxa quadros"
  },
  {
    category: "Roblox",
    date: "09 dez, 2026",
    readTime: "7 min de leitura",
    title: "Sua primeira experiência no Roblox Studio, do zero",
    excerpt: "Um caminho prático para sair de uma ideia simples e chegar a um cenário jogável.",
    href: "artigos/primeira-experiencia-roblox-studio.html",
    theme: "roblox",
    symbol: "R",
    searchTerms: "roblox studio criar jogo experiência lua"
  },
  {
    category: "Hardware",
    date: "05 dez, 2026",
    readTime: "5 min de leitura",
    title: "SSD ou mais memória RAM: qual upgrade faz sentido?",
    excerpt: "Compare os sintomas do seu computador e escolha a melhoria que resolve o problema real.",
    href: "artigos/ssd-ou-memoria-ram-qual-upgrade.html",
    theme: "hardware",
    symbol: "⌁",
    searchTerms: "hardware ssd ram computador upgrade armazenamento"
  },
  {
    category: "Tecnologia",
    date: "02 dez, 2026",
    readTime: "6 min de leitura",
    title: "Wi-Fi 6, 6E e 7: o que muda para quem joga?",
    excerpt: "Entenda as diferenças entre as gerações e quando vale a pena pensar em um roteador novo.",
    href: "artigos/wi-fi-6-6e-7-para-jogos.html",
    theme: "tech",
    symbol: "⌘",
    searchTerms: "tecnologia wifi wi-fi 6 6e 7 roteador internet latência"
  }
];

const grid = document.querySelector("#article-grid");
const searchInput = document.querySelector("#article-search");
const emptyState = document.querySelector("#empty-state");
const categoryLinks = [...document.querySelectorAll(".filter-chip")];
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function renderArticles() {
  if (!grid) return;
  const params = new URLSearchParams(window.location.search);
  const selectedCategory = params.get("categoria") || "Todas";
  const query = (searchInput?.value || "").trim().toLocaleLowerCase("pt-BR");
  const filtered = articles.filter((article) => {
    const matchesCategory = selectedCategory === "Todas" || article.category === selectedCategory;
    const searchable = `${article.category} ${article.title} ${article.excerpt} ${article.searchTerms}`.toLocaleLowerCase("pt-BR");
    return matchesCategory && searchable.includes(query);
  });

  grid.innerHTML = filtered.map((article) => `
    <article class="article-card">
      <a href="${article.href}" aria-label="Ler: ${article.title}">
        <div class="card-art card-art-${article.theme}" aria-hidden="true"><span class="card-symbol">${article.symbol}</span></div>
      </a>
      <div class="card-content">
        <div class="card-meta"><span class="category-label">${article.category.toUpperCase()}</span><span>·</span><time>${article.date}</time><span>·</span><span>${article.readTime}</span></div>
        <h3><a href="${article.href}">${article.title}</a></h3>
        <p class="card-excerpt">${article.excerpt}</p>
        <a class="card-link" href="${article.href}">Continuar lendo <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `).join("");

  categoryLinks.forEach((link) => {
    const active = link.dataset.category === selectedCategory;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

searchInput?.addEventListener("input", renderArticles);
menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  primaryNav?.classList.toggle("is-open", !isOpen);
});
primaryNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle?.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName || "")) {
    event.preventDefault();
    searchInput?.focus();
  }
});

renderArticles();
