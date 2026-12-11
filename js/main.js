import { categories, products } from "./products.js";

const elements = {
  catalogView: document.querySelector("#catalog-view"),
  detailView: document.querySelector("#detail-view"),
  detail: document.querySelector("#product-detail"),
  filters: document.querySelector("#category-filters"),
  search: document.querySelector("#product-search"),
  grid: document.querySelector("#product-grid"),
  emptyState: document.querySelector("#empty-state"),
  emptyKicker: document.querySelector("#empty-kicker"),
  emptyTitle: document.querySelector("#empty-title"),
  emptyDescription: document.querySelector("#empty-description"),
  count: document.querySelector("#result-count"),
};

const availabilityLabels = {
  available: "Disponible",
  "coming-soon": "Próximamente",
  unavailable: "No disponible",
};

const state = {
  category: "all",
  query: "",
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function safeUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.origin);
    return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function getCategoryName(categoryId) {
  return categories.find((category) => category.id === categoryId)?.name ?? "Otra categoría";
}

function renderFilters() {
  const filters = [{ id: "all", name: "Todas" }, ...categories];
  elements.filters.innerHTML = filters.map(({ id, name }) => `
    <button class="filter-chip" type="button" data-category="${escapeHtml(id)}" aria-pressed="${state.category === id}">
      ${escapeHtml(name)}
    </button>
  `).join("");
}

function getFilteredProducts() {
  const query = state.query.trim().toLocaleLowerCase("es");
  return products.filter((product) => {
    const matchesCategory = state.category === "all" || product.category === state.category;
    const searchableText = `${product.name ?? ""} ${product.description ?? ""}`.toLocaleLowerCase("es");
    return matchesCategory && searchableText.includes(query);
  });
}

function renderProductCard(product) {
  const image = safeUrl(product.image);
  const availability = availabilityLabels[product.availability] ?? availabilityLabels.unavailable;
  const media = image
    ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(product.imageAlt || product.name)}" loading="lazy">`
    : `<div class="product-placeholder" aria-hidden="true"><img src="assets/icons/ieco-mark.svg" alt=""></div>`;

  return `
    <article class="product-card">
      <a class="product-card-link" href="#producto/${encodeURIComponent(product.id)}" aria-label="Ver detalle de ${escapeHtml(product.name)}">
        <div class="product-media">${media}<span class="product-category">${escapeHtml(getCategoryName(product.category))}</span></div>
        <div class="product-card-body">
          <div class="product-card-heading">
            <h3>${escapeHtml(product.name)}</h3>
            <span class="availability-dot availability-${escapeHtml(product.availability || "unavailable")}" title="${escapeHtml(availability)}"></span>
          </div>
          <p>${escapeHtml(product.description)}</p>
          <span class="product-card-cta">Conocer solución <span aria-hidden="true">↗</span></span>
        </div>
      </a>
    </article>
  `;
}

function renderCatalog() {
  renderFilters();
  const filteredProducts = getFilteredProducts();
  elements.grid.innerHTML = filteredProducts.map(renderProductCard).join("");
  elements.count.textContent = `${filteredProducts.length.toString().padStart(2, "0")} ${filteredProducts.length === 1 ? "SOLUCIÓN" : "SOLUCIONES"}`;

  const hasProducts = filteredProducts.length > 0;
  elements.grid.hidden = !hasProducts;
  elements.emptyState.hidden = hasProducts;

  if (!products.length) {
    elements.emptyKicker.textContent = "PRÓXIMAMENTE";
    elements.emptyTitle.textContent = "Estamos preparando algo nuevo.";
    elements.emptyDescription.textContent = "Estamos trabajando en soluciones digitales para compartir muy pronto. Volvé a visitarnos.";
  } else {
    elements.emptyKicker.textContent = "SIN RESULTADOS";
    elements.emptyTitle.textContent = "No encontramos coincidencias.";
    elements.emptyDescription.textContent = "Probá con otro término o elegí una categoría diferente.";
  }
}

function renderProductDetail(product) {
  const availability = availabilityLabels[product.availability] ?? availabilityLabels.unavailable;
  const image = safeUrl(product.image);
  const imageMarkup = image
    ? `<img class="detail-image" src="${escapeHtml(image)}" alt="${escapeHtml(product.imageAlt || product.name)}">`
    : `<div class="detail-image-placeholder" aria-hidden="true"><img src="assets/icons/ieco-mark.svg" alt=""></div>`;
  const features = Array.isArray(product.features) ? product.features : [];
  const characteristics = Array.isArray(product.characteristics) ? product.characteristics : [];
  const inquiryUrl = safeUrl(product.inquiryUrl);
  const action = inquiryUrl
    ? `<a class="button button-lime" href="${escapeHtml(inquiryUrl)}" ${inquiryUrl.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>Consultar o adquirir <span aria-hidden="true">↗</span></a>`
    : "";

  elements.detail.innerHTML = `
    <div class="detail-layout">
      <div class="detail-visual">${imageMarkup}</div>
      <div class="detail-copy">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> ${escapeHtml(getCategoryName(product.category))}</p>
        <span class="detail-availability"><span class="availability-dot availability-${escapeHtml(product.availability || "unavailable")}"></span>${escapeHtml(availability)}</span>
        <h1 id="detail-title">${escapeHtml(product.name)}</h1>
        <p class="detail-description">${escapeHtml(product.longDescription || product.description)}</p>
        ${product.price ? `<p class="detail-price">${escapeHtml(product.price)}</p>` : ""}
        ${action}
      </div>
    </div>
    ${features.length ? `
      <section class="detail-content" aria-labelledby="features-title">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> QUÉ PODÉS HACER</p>
        <h2 id="features-title">Funcionalidades</h2>
        <ul class="detail-list">${features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
      </section>
    ` : ""}
    ${characteristics.length ? `
      <section class="detail-content" aria-labelledby="characteristics-title">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> DETALLES</p>
        <h2 id="characteristics-title">Características</h2>
        <ul class="detail-list">${characteristics.map((characteristic) => `<li>${escapeHtml(characteristic)}</li>`).join("")}</ul>
      </section>
    ` : ""}
  `;
}

function renderRoute() {
  const detailMatch = window.location.hash.match(/^#producto\/(.+)$/);
  const productId = detailMatch ? decodeURIComponent(detailMatch[1]) : null;
  const product = productId && products.find((item) => item.id === productId);

  if (product) {
    renderProductDetail(product);
    elements.catalogView.hidden = true;
    elements.detailView.hidden = false;
    document.title = `${product.name} — IECO Catalog`;
    window.scrollTo(0, 0);
    return;
  }

  if (productId) {
    window.location.hash = "catalogo";
    return;
  }

  elements.catalogView.hidden = false;
  elements.detailView.hidden = true;
  document.title = "IECO Catalog — Soluciones digitales";
  renderCatalog();
}

elements.filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderCatalog();
});

elements.search.addEventListener("input", () => {
  state.query = elements.search.value;
  renderCatalog();
});

elements.search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    elements.search.value = "";
    state.query = "";
    renderCatalog();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    elements.search.focus();
  }
});

window.addEventListener("hashchange", renderRoute);
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderRoute();
