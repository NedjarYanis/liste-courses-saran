const STORAGE_KEY = "liste-courses-saran-v1";

const STORES = {
  urbanfood: {
    id: "urbanfood",
    label: "Urban Food Saran",
    subtitle: "180 rue de l'Ormeteau / RN 20 • 02 19 05 38 10 • Estimation grossiste",
    tagClass: "tag-store-urbanfood",
    headerClass: "header-urbanfood",
  },
  omarket: {
    id: "omarket",
    label: "Ô Market Frais Saran",
    subtitle: "150 rue André-Marie Ampère, Cap Saran • 07 66 65 73 56",
    tagClass: "tag-store-omarket",
    headerClass: "header-omarket",
  },
  carrefour: {
    id: "carrefour",
    label: "Carrefour Saran",
    subtitle: "Cap Saran, RN 20 • Tickets Open Prices 2026 & catalogue déc. 2026",
    tagClass: "tag-store-carrefour",
    headerClass: "header-carrefour",
  },
};

const CATEGORIES = {
  viandes: { label: "Viandes", emoji: "🥩" },
  frais: { label: "Frais & Pain", emoji: "🥖" },
  apero: { label: "Boissons & Apéro", emoji: "🥤" },
  gateau: { label: "Gâteau Kinder", emoji: "🍫" },
};

const DEFAULT_ITEMS = [
  // Urban Food Saran (5 items — subtotal 30,50 €)
  {
    id: 1,
    store: "urbanfood",
    cat: "viandes",
    name: "Tenders Spicy / Chicken Tenders (halal, sac 1 kg)",
    qty: 1,
    unitPrice: 9.50,
    badge: "Estimation grossiste",
    note: "Fourchette grossiste 8–12 € TTC/kg. Seuil Carrefour à battre : < 11 €/kg.",
    img: "https://www.urbanfood-co.com/wp-content/uploads/2026/01/tenders-spicy.jpg",
  },
  {
    id: 2,
    store: "urbanfood",
    cat: "viandes",
    name: "Wings Tex-Mex / Wings panés (halal, sac 1 kg)",
    qty: 1,
    unitPrice: 8.50,
    badge: "Estimation grossiste",
    note: "Fourchette grossiste 7–10 € TTC/kg. Seuil à battre : < 9 €/kg.",
    img: "https://www.urbanfood-co.com/wp-content/uploads/2025/11/wings-texmex.jpg",
  },
  {
    id: 3,
    store: "urbanfood",
    cat: "viandes",
    name: "Saucisses Hot-Dog Volaille (halal, gros paquet)",
    qty: 1,
    unitPrice: 4.00,
    badge: "Estimation grossiste",
    note: "Format pro pour feuilletés. Seuil Carrefour : < 7 €/kg.",
    img: "https://www.urbanfood-co.com/wp-content/uploads/2026/01/hotdog-volaille.jpg",
  },
  {
    id: 4,
    store: "urbanfood",
    cat: "viandes",
    name: "Blanc / Jambon de dinde en tranches (halal, 500 g)",
    qty: 1,
    unitPrice: 5.00,
    badge: "Estimation grossiste",
    note: "Barquette pro AVS/Achahada. Seuil Carrefour : < 10 €/kg.",
    img: "https://www.urbanfood-co.com/wp-content/uploads/2025/11/jambon-de-dinde.jpg",
  },
  {
    id: 5,
    store: "urbanfood",
    cat: "frais",
    name: "Tortillas / Galettes de blé (paquet pro 18 pièces)",
    qty: 1,
    unitPrice: 3.50,
    badge: "Estimation grossiste",
    note: "Pour mini-wraps. Seuil Carrefour : < 3,80 € les 18.",
    img: "https://images.openfoodfacts.org/images/products/356/470/071/9992/front_fr.65.400.jpg",
  },

  // Ô Market Frais Saran (3 items — subtotal 8,97 €)
  {
    id: 6,
    store: "omarket",
    cat: "viandes",
    name: "Viande hachée fraîche 100 % FR halal (500 g)",
    qty: 1,
    unitPrice: 6.99,
    badge: "Prix vérifié",
    note: "La Boucherie de Saran (12,99 €/kg). Façonne 15–20 mini-steaks (1 kg = 12,99 €).",
    img: "https://laboucheriedesaran.fr/wp-content/uploads/2024/12/Viande-Hachee-LaBoucheriedeSARAN-1-1.webp",
  },
  {
    id: 7,
    store: "omarket",
    cat: "frais",
    name: "Salade verte entière (Iceberg / Laitue)",
    qty: 1,
    unitPrice: 0.99,
    badge: "Promo hebdo",
    note: "Pour mini-burgers & mini-wraps (promos F&L à 0,99 €).",
    img: "https://www.urbanfood-co.com/wp-content/uploads/2025/12/salade-iceberg.jpg",
  },
  {
    id: 8,
    store: "omarket",
    cat: "frais",
    name: "Concombre frais (ou tomates cerises 250 g)",
    qty: 1,
    unitPrice: 0.99,
    badge: "Promo hebdo",
    note: "Promos F&L à 0,99 € (ou tomates cerises 250 g à 0,99 € Carrefour).",
    img: "https://www.urbanfood-co.com/wp-content/uploads/2025/12/concombre-frais.jpg",
  },

  // Carrefour Saran — Boulangerie, Frais & Salé (10 items)
  {
    id: 9,
    store: "carrefour",
    cat: "frais",
    name: "Baguette fraîche standard",
    qty: 2,
    unitPrice: 0.35,
    badge: "Prix vérifié",
    note: "Pour le camembert au four (0,30–0,35 € pièce).",
    img: "https://images.openfoodfacts.org/images/products/328/966/411/3609/front_fr.10.400.jpg",
  },
  {
    id: 10,
    store: "carrefour",
    cat: "frais",
    name: "Camembert SIMPL 250 g",
    qty: 1,
    unitPrice: 1.74,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 01/12/2026 (pour camembert au four).",
    img: "https://images.openfoodfacts.org/images/products/356/007/034/9746/front_fr.68.400.jpg",
  },
  {
    id: 11,
    store: "carrefour",
    cat: "apero",
    name: "Tortilla chips Carrefour 150 g (pour dip thon)",
    qty: 1,
    unitPrice: 0.99,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 29/03/2026 (6,60 €/kg, 2× moins cher que Doritos).",
    img: "https://images.openfoodfacts.org/images/products/356/007/092/6992/front_fr.40.400.jpg",
  },
  {
    id: 12,
    store: "carrefour",
    cat: "frais",
    name: "Pâte feuilletée SIMPL 230 g",
    qty: 2,
    unitPrice: 0.55,
    badge: "Prix vérifié",
    note: "Carrefour.fr — 2 rouleaux pour un max de feuilletés saucisses.",
    img: "https://images.openfoodfacts.org/images/products/327/019/020/4008/front_fr.83.400.jpg",
  },
  {
    id: 13,
    store: "carrefour",
    cat: "frais",
    name: "Moutarde de Dijon SIMPL",
    qty: 1,
    unitPrice: 0.69,
    badge: "Prix vérifié",
    note: "Carrefour.fr — pour les feuilletés saucisses.",
    img: "https://images.openfoodfacts.org/images/products/327/019/012/4924/front_fr.136.400.jpg",
  },
  {
    id: 14,
    store: "carrefour",
    cat: "frais",
    name: "10 Œufs frais SIMPL",
    qty: 1,
    unitPrice: 1.83,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 23/04/2026 (dorure feuilletés + cuisine).",
    img: "https://images.openfoodfacts.org/images/products/356/007/039/2742/front_fr.95.400.jpg",
  },
  {
    id: 15,
    store: "carrefour",
    cat: "frais",
    name: "Mini pains burger sésame Carrefour Classic' (190 g)",
    qty: 2,
    unitPrice: 1.19,
    badge: "Prix vérifié",
    note: "Carrefour.fr (6,26 €/kg) — 2 sachets pour un gros plateau.",
    img: "https://images.openfoodfacts.org/images/products/302/933/080/0453/front_fr.35.400.jpg",
  },
  {
    id: 16,
    store: "carrefour",
    cat: "frais",
    name: "Cheddar Burger 12 tranches (200 g)",
    qty: 1,
    unitPrice: 1.55,
    badge: "Prix vérifié",
    note: "Président 12 tranches (ticket 10/10/2026) ou SIMPL ~1,20 €.",
    img: "https://images.openfoodfacts.org/images/products/303/222/006/1100/front_en.82.400.jpg",
  },
  {
    id: 17,
    store: "carrefour",
    cat: "frais",
    name: "Thon au naturel SIMPL (130 g égoutté)",
    qty: 3,
    unitPrice: 0.99,
    badge: "Prix vérifié",
    note: "Carrefour.fr (7,62 €/kg égoutté) — 3 boîtes = 390 g net.",
    img: "https://images.openfoodfacts.org/images/products/356/007/100/0035/front_fr.103.400.jpg",
  },
  {
    id: 18,
    store: "carrefour",
    cat: "frais",
    name: "Fromage blanc / frais SIMPL 1 kg",
    qty: 1,
    unitPrice: 1.79,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 23/11/2026 (ou fromage frais turc Azad 800 g à 2,49 € chez Ô Market Frais).",
    img: "https://images.openfoodfacts.org/images/products/324/541/463/8853/front_fr.58.400.jpg",
  },

  // Carrefour Saran — Boissons & Apéro (9 items)
  {
    id: 19,
    store: "carrefour",
    cat: "apero",
    name: "Lipton Ice Tea — Pack 5 L",
    qty: 1,
    unitPrice: 6.19,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 29/03/2026 (1,24 €/L — remplace 1,5L+2L avec +1,5L en plus !).",
    img: "https://images.openfoodfacts.org/images/products/316/893/017/1188/front_fr.3.400.jpg",
  },
  {
    id: 20,
    store: "carrefour",
    cat: "apero",
    name: "Oasis Tropical 2 L",
    qty: 1,
    unitPrice: 2.25,
    badge: "Prix vérifié",
    note: "Carrefour.fr (~1,12 €/L). Vérifier pack chez Urban Food si < 1,10 €/L.",
    img: "https://images.openfoodfacts.org/images/products/312/448/019/1182/front_en.145.400.jpg",
  },
  {
    id: 21,
    store: "carrefour",
    cat: "apero",
    name: "Orangina 1,5 L",
    qty: 1,
    unitPrice: 2.15,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 03/02/2026 (1,43 €/L).",
    img: "https://images.openfoodfacts.org/images/products/312/448/020/0433/front_en.9.400.jpg",
  },
  {
    id: 22,
    store: "carrefour",
    cat: "apero",
    name: "Pepsi 1,5 L",
    qty: 1,
    unitPrice: 1.35,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 20/06/2026 (0,90 €/L ; 0,96 € en promo).",
    img: "https://images.openfoodfacts.org/images/products/350/211/000/8329/front_fr.111.400.jpg",
  },
  {
    id: 23,
    store: "carrefour",
    cat: "apero",
    name: "Belin Monaco (boîte 170 g)",
    qty: 1,
    unitPrice: 1.99,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 29/03/2026 (11,71 €/kg, +55 % de quantité vs 110 g).",
    img: "https://images.openfoodfacts.org/images/products/762/220/202/3989/front_fr.18.400.jpg",
  },
  {
    id: 24,
    store: "carrefour",
    cat: "apero",
    name: "Couronne de crevettes Delpierre 190 g + sauce",
    qty: 1,
    unitPrice: 5.49,
    badge: "Promo Déc. 2026",
    note: "Promo fêtes Carrefour déc. 2026 (format 190 g moins cher que 130 g à 5,59 € !).",
    img: "https://images.openfoodfacts.org/images/products/333/637/440/2247/front_fr.92.400.jpg",
  },
  {
    id: 25,
    store: "carrefour",
    cat: "apero",
    name: "Chips Barbecue Carrefour Classic' (240 g)",
    qty: 1,
    unitPrice: 1.59,
    badge: "Prix vérifié",
    note: "Carrefour.fr — grand format 240 g (6,62 €/kg).",
    img: "https://images.openfoodfacts.org/images/products/356/007/043/0901/front_fr.67.400.jpg",
  },
  {
    id: 26,
    store: "carrefour",
    cat: "apero",
    name: "Chips Poulet rôti (Lay's 120 g / Carrefour Sensation)",
    qty: 1,
    unitPrice: 1.57,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 21/11/2026.",
    img: "https://images.openfoodfacts.org/images/products/316/893/018/0104/front_fr.3.400.jpg",
  },
  {
    id: 27,
    store: "carrefour",
    cat: "apero",
    name: "Doritos 160 g + 16 g offerts (176 g)",
    qty: 2,
    unitPrice: 1.85,
    badge: "Promo Déc. 2026",
    note: "Catalogue Carrefour 18–31 déc. 2026 (10,51 €/kg).",
    img: "https://images.openfoodfacts.org/images/products/316/893/017/4219/front_fr.3.400.jpg",
  },

  // Carrefour Saran — Gâteau Kinder Country (7 items — subtotal 16,82 €)
  {
    id: 28,
    store: "carrefour",
    cat: "gateau",
    name: "Beurre doux Carrefour Classic' 250 g",
    qty: 1,
    unitPrice: 2.15,
    badge: "Prix vérifié",
    note: "100 g nécessaires pour le gâteau (150 g de rab).",
    img: "https://images.openfoodfacts.org/images/products/341/229/001/5980/front_fr.107.400.jpg",
  },
  {
    id: 29,
    store: "carrefour",
    cat: "gateau",
    name: "Petit Beurre SIMPL 400 g (2×200 g)",
    qty: 1,
    unitPrice: 1.30,
    badge: "Prix vérifié",
    note: "300 g nécessaires (ou LU 400 g à 2,35 € ticket 23/10/2026).",
    img: "https://images.openfoodfacts.org/images/products/762/221/047/6104/front_fr.141.400.jpg",
  },
  {
    id: 30,
    store: "carrefour",
    cat: "gateau",
    name: "Mascarpone Carrefour Classic' 250 g",
    qty: 2,
    unitPrice: 1.85,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 12/05/2026 — 2 pots = 500 g (300 g nécessaires).",
    img: "https://images.openfoodfacts.org/images/products/356/007/020/9071/front_en.124.400.jpg",
  },
  {
    id: 31,
    store: "carrefour",
    cat: "gateau",
    name: "Crème entière fluide 30 % SIMPL 600 ml (3×20 cl)",
    qty: 1,
    unitPrice: 2.58,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 14/03/2026 (500 ml nécessaires, moins cher que 500 ml à 2,85 €).",
    img: "https://images.openfoodfacts.org/images/products/356/007/144/8516/front_fr.15.400.jpg",
  },
  {
    id: 32,
    store: "carrefour",
    cat: "gateau",
    name: "Sucre glace Carrefour Classic' 500 g",
    qty: 1,
    unitPrice: 1.65,
    badge: "Prix vérifié",
    note: "Carrefour.fr — 2 c.à.s nécessaires.",
    img: "https://images.openfoodfacts.org/images/products/322/003/577/0007/front_fr.43.400.jpg",
  },
  {
    id: 33,
    store: "carrefour",
    cat: "gateau",
    name: "Kinder Country lot de 9 barres (211,5 g)",
    qty: 1,
    unitPrice: 3.24,
    badge: "Prix vérifié",
    note: "Catalogue Carrefour (2,51 € en promo) — 5 barres requises + 4 en bonus.",
    img: "https://images.openfoodfacts.org/images/products/400/840/026/0921/front_en.139.400.jpg",
  },
  {
    id: 34,
    store: "carrefour",
    cat: "gateau",
    name: "Céréales blé soufflé caramélisé (375–400 g)",
    qty: 1,
    unitPrice: 2.20,
    badge: "Prix vérifié",
    note: "Carrefour Bio 375 g (~2,20 €) ou Smacks 400 g à 3,45 € (50 g requis).",
    img: "https://images.openfoodfacts.org/images/products/505/382/710/1424/front_fr.233.400.jpg",
  },
];

let state = loadState();
let activeStore = "all";
let activeCat = "all";
let searchQuery = "";
let hideChecked = false;
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        checked: parsed.checked || {},
        qty: parsed.qty || {},
        price: parsed.price || {},
      };
    }
  } catch (_) {
    // Ignore storage errors (private mode, etc.)
  }
  return { checked: {}, qty: {}, price: {} };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    // Ignore storage errors
  }
}

function getQty(item) {
  const val = state.qty[item.id];
  return typeof val === "number" && val >= 0 ? val : item.qty;
}

function getPrice(item) {
  const val = state.price[item.id];
  return typeof val === "number" && val >= 0 ? val : item.unitPrice;
}

function isChecked(item) {
  return Boolean(state.checked[item.id]);
}

function formatEuro(amount) {
  return `${amount.toFixed(2).replace(".", ",")} €`;
}

function badgeClass(badge) {
  if (badge.startsWith("Promo")) return "badge-promo";
  if (badge.startsWith("Estimation")) return "badge-estimate";
  return "badge-verified";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function updateSummary() {
  let grandTotal = 0;
  let checkedTotal = 0;
  let checkedCount = 0;
  let gateauTotal = 0;

  const storeTotals = { urbanfood: 0, omarket: 0, carrefour: 0 };
  const storeCounts = { urbanfood: 0, omarket: 0, carrefour: 0 };

  for (const item of DEFAULT_ITEMS) {
    const line = getQty(item) * getPrice(item);
    grandTotal += line;
    storeTotals[item.store] += line;
    storeCounts[item.store] += 1;
    if (item.cat === "gateau") gateauTotal += line;
    if (isChecked(item)) {
      checkedCount += 1;
      checkedTotal += line;
    }
  }

  document.getElementById("total-all").textContent = formatEuro(grandTotal);
  document.getElementById("total-urbanfood").textContent = formatEuro(storeTotals.urbanfood);
  document.getElementById("total-omarket").textContent = formatEuro(storeTotals.omarket);
  document.getElementById("total-carrefour").textContent = formatEuro(storeTotals.carrefour);
  document.getElementById("total-gateau").textContent = formatEuro(gateauTotal);

  document.getElementById("checked-summary").textContent =
    `${checkedCount} / ${DEFAULT_ITEMS.length} cochés • ${formatEuro(checkedTotal)} dans le caddie`;
  const pct = DEFAULT_ITEMS.length ? (checkedCount / DEFAULT_ITEMS.length) * 100 : 0;
  document.getElementById("progress-fill").style.width = `${pct}%`;

  document.getElementById("count-urbanfood").textContent =
    `${storeCounts.urbanfood} articles • Estimation grossiste`;
  document.getElementById("count-omarket").textContent =
    `${storeCounts.omarket} articles • Boucherie & F&L`;
  document.getElementById("count-carrefour").textContent =
    `${storeCounts.carrefour} articles • Prix vérifiés`;
}

function getFilteredItems() {
  const q = searchQuery.trim().toLowerCase();
  return DEFAULT_ITEMS.filter((item) => {
    if (activeStore !== "all" && item.store !== activeStore) return false;
    if (activeCat !== "all" && item.cat !== activeCat) return false;
    if (hideChecked && isChecked(item)) return false;
    if (q) {
      const hay = `${item.name} ${item.note} ${STORES[item.store].label} ${CATEGORIES[item.cat].label}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderCard(item) {
  const qty = getQty(item);
  const price = getPrice(item);
  const lineTotal = qty * price;
  const checked = isChecked(item);
  const cat = CATEGORIES[item.cat];
  const store = STORES[item.store];

  return `
    <article class="item-card ${checked ? "checked" : ""}" data-id="${item.id}">
      <div class="img-box">
        <button
          class="card-check"
          type="button"
          data-action="toggle"
          data-id="${item.id}"
          aria-label="${checked ? "Décocher" : "Cocher"} ${escapeHtml(item.name)}"
        >${checked ? "✓" : ""}</button>
        <span class="badge ${badgeClass(item.badge)}">${escapeHtml(item.badge)}</span>
        <img
          src="${escapeHtml(item.img)}"
          alt="${escapeHtml(item.name)}"
          loading="lazy"
          referrerpolicy="no-referrer"
          onerror="this.parentElement.classList.add('broken')"
        />
        <div class="img-fallback" aria-hidden="true">${cat.emoji}</div>
      </div>

      <div class="card-body">
        <div class="card-tags">
          <span class="${store.tagClass}">${escapeHtml(store.label)}</span>
          <span class="tag-cat">${cat.emoji} ${escapeHtml(cat.label)}</span>
        </div>

        <h3 class="item-name">${escapeHtml(item.name)}</h3>
        <p class="item-note">${escapeHtml(item.note)}</p>

        <div class="card-controls">
          <div class="qty-box" aria-label="Quantité">
            <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="Diminuer la quantité">−</button>
            <span class="qty-val">${qty}</span>
            <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Augmenter la quantité">+</button>
          </div>

          <label class="price-edit">
            <span>PU</span>
            <input
              class="price-input"
              type="number"
              min="0"
              step="0.01"
              value="${price.toFixed(2)}"
              data-action="price"
              data-id="${item.id}"
              aria-label="Prix unitaire pour ${escapeHtml(item.name)}"
            />
            <span>€</span>
          </label>
        </div>

        <div class="line-total-row">
          <span>Sous-total</span>
          <strong>${formatEuro(lineTotal)}</strong>
        </div>
      </div>
    </article>
  `;
}

function render() {
  const container = document.getElementById("items-container");
  const filtered = getFilteredItems();

  document.getElementById("results-count").textContent =
    `${filtered.length} article${filtered.length > 1 ? "s" : ""} affiché${filtered.length > 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p><strong>Aucun article ne correspond à ce filtre.</strong></p>
        <p>Essaie d'effacer la recherche ou de réafficher les articles cochés.</p>
      </div>
    `;
    updateSummary();
    return;
  }

  const order = ["urbanfood", "omarket", "carrefour"];
  const html = order
    .map((storeId) => {
      const group = filtered.filter((i) => i.store === storeId);
      if (group.length === 0) return "";
      const store = STORES[storeId];
      const sub = group.reduce((acc, it) => acc + getQty(it) * getPrice(it), 0);
      return `
        <section class="store-section" aria-label="${escapeHtml(store.label)}">
          <div class="store-header ${store.headerClass}">
            <div>
              <h2><span class="dot dot-${storeId}"></span> ${escapeHtml(store.label)}</h2>
              <div class="store-header-meta">${escapeHtml(store.subtitle)}</div>
            </div>
            <div class="store-header-meta">
              ${group.length} article${group.length > 1 ? "s" : ""} • <strong>${formatEuro(sub)}</strong>
            </div>
          </div>
          <div class="items-grid">
            ${group.map(renderCard).join("")}
          </div>
        </section>
      `;
    })
    .join("");

  container.innerHTML = html;
  updateSummary();
}

function syncStorePills() {
  document.querySelectorAll("[data-store]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.store === activeStore);
  });
}

function copyListToClipboard() {
  const lines = ["LISTE DE COURSES SARAN — Prix mini & Quantité max", ""];
  let grandTotal = 0;

  for (const storeId of ["urbanfood", "omarket", "carrefour"]) {
    const store = STORES[storeId];
    const items = DEFAULT_ITEMS.filter((i) => i.store === storeId);
    const sub = items.reduce((acc, it) => acc + getQty(it) * getPrice(it), 0);
    grandTotal += sub;

    lines.push(`=== ${store.label.toUpperCase()} (${formatEuro(sub)}) ===`);
    for (const item of items) {
      const qty = getQty(item);
      const price = getPrice(item);
      const check = isChecked(item) ? "[x]" : "[ ]";
      lines.push(`${check} ${qty}x ${item.name} — ${formatEuro(qty * price)}`);
    }
    lines.push("");
  }

  lines.push(`TOTAL ESTIMÉ : ${formatEuro(grandTotal)}`);
  const text = lines.join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Liste copiée dans le presse-papiers !"),
      () => showToast("Impossible de copier automatiquement.")
    );
  } else {
    showToast("Copie non supportée sur ce navigateur.");
  }
}

function bindEvents() {
  document.getElementById("items-container").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const item = DEFAULT_ITEMS.find((x) => x.id === id);
    if (!item) return;

    const action = btn.dataset.action;
    if (action === "toggle") {
      state.checked[id] = !isChecked(item);
      saveState();
      render();
    } else if (action === "inc") {
      state.qty[id] = getQty(item) + 1;
      saveState();
      render();
    } else if (action === "dec") {
      state.qty[id] = Math.max(0, getQty(item) - 1);
      saveState();
      render();
    }
  });

  document.getElementById("items-container").addEventListener("change", (e) => {
    const input = e.target;
    if (!input.matches('input[data-action="price"]')) return;
    const id = Number(input.dataset.id);
    const val = parseFloat(String(input.value).replace(",", "."));
    if (Number.isFinite(val) && val >= 0) {
      state.price[id] = Math.round(val * 100) / 100;
      saveState();
      render();
    }
  });

  document.querySelectorAll("[data-store]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStore = btn.dataset.store;
      syncStorePills();
      render();
    });
  });

  document.querySelectorAll("[data-quick-store]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.quickStore;
      activeStore = activeStore === target ? "all" : target;
      syncStorePills();
      render();
    });
  });

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      document.querySelectorAll("[data-cat]").forEach((b) => {
        b.classList.toggle("active", b.dataset.cat === activeCat);
      });
      render();
    });
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    render();
  });

  document.getElementById("hide-checked").addEventListener("change", (e) => {
    hideChecked = e.target.checked;
    render();
  });

  document.getElementById("btn-copy").addEventListener("click", copyListToClipboard);
  document.getElementById("btn-print").addEventListener("click", () => window.print());

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!confirm("Réinitialiser les cases cochées, quantités et prix modifiés ?")) return;
    state = { checked: {}, qty: {}, price: {} };
    saveState();
    render();
    showToast("Liste réinitialisée.");
  });
}

bindEvents();
render();
