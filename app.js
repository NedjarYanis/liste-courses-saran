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
    note: "Photo officielle Urban Food. Fourchette grossiste 8–12 € TTC/kg. Seuil Carrefour à battre : < 11 €/kg.",
    img: "./images/01-tenders-spicy.jpg",
  },
  {
    id: 2,
    store: "urbanfood",
    cat: "viandes",
    name: "Wings Tex-Mex / Wings panés (halal, sac 1 kg)",
    qty: 1,
    unitPrice: 8.50,
    badge: "Estimation grossiste",
    note: "Photo officielle Urban Food (visuel format 2,5 kg). Fourchette grossiste 7–10 € TTC/kg. Seuil à battre : < 9 €/kg.",
    img: "./images/02-wings-texmex.jpg",
  },
  {
    id: 3,
    store: "urbanfood",
    cat: "viandes",
    name: "Saucisses Hot-Dog Volaille (halal, gros paquet)",
    qty: 1,
    unitPrice: 4.00,
    badge: "Estimation grossiste",
    note: "Photo officielle Urban Food. Format pro pour feuilletés. Seuil Carrefour : < 7 €/kg.",
    img: "./images/03-saucisses-halal.jpg",
  },
  {
    id: 4,
    store: "urbanfood",
    cat: "viandes",
    name: "Blanc / Jambon de dinde en tranches (halal, 500 g)",
    qty: 1,
    unitPrice: 5.00,
    badge: "Estimation grossiste",
    note: "Photo officielle Urban Food (visuel bloc pro). Barquette pro AVS/Achahada. Seuil Carrefour : < 10 €/kg.",
    img: "./images/04-jambon-dinde.jpg",
  },
  {
    id: 5,
    store: "urbanfood",
    cat: "frais",
    name: "Wraps / Tortillas de blé (paquet pro)",
    qty: 1,
    unitPrice: 3.50,
    badge: "Estimation grossiste",
    note: "Pour mini-wraps (visuel Maxi Pack Wraps Carrefour Sensation). Seuil Carrefour : < 3,80 € les 18.",
    img: "./images/05-tortillas-wraps.jpg",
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
    note: "Photo officielle La Boucherie de Saran (12,99 €/kg). Façonne 15–20 mini-steaks (1 kg = 12,99 €).",
    img: "./images/06-viande-hachee-omf.webp",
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
    img: "./images/07-salade-iceberg.jpg",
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
    img: "./images/08-concombre-frais.jpg",
  },

  // Carrefour Saran — Boulangerie, Frais & Salé (10 items)
  {
    id: 9,
    store: "carrefour",
    cat: "frais",
    name: "Baguette fraîche (Carrefour Le Marché)",
    qty: 2,
    unitPrice: 0.35,
    badge: "Prix vérifié",
    note: "Pour le camembert au four (0,30–0,35 € pièce en baguette standard).",
    img: "./images/09-baguette-carrefour.jpg",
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
    img: "./images/10-camembert-simpl.jpg",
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
    img: "./images/11-tortilla-chips-carrefour.jpg",
  },
  {
    id: 12,
    store: "carrefour",
    cat: "frais",
    name: "Pâte feuilletée Carrefour Classic' / SIMPL 230 g",
    qty: 2,
    unitPrice: 0.55,
    badge: "Prix vérifié",
    note: "Carrefour.fr — 2 rouleaux pour un max de feuilletés saucisses.",
    img: "./images/12-pate-feuilletee-carrefour.jpg",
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
    img: "./images/13-moutarde-simpl.jpg",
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
    img: "./images/14-oeufs-simpl.jpg",
  },
  {
    id: 15,
    store: "carrefour",
    cat: "frais",
    name: "Mini pains burger sésame / nature (190 g)",
    qty: 2,
    unitPrice: 1.19,
    badge: "Prix vérifié",
    note: "Carrefour.fr (6,26 €/kg) — 2 sachets pour un gros plateau (visuel Jacquet Mini Burgers).",
    img: "./images/15-mini-burgers.jpg",
  },
  {
    id: 16,
    store: "carrefour",
    cat: "frais",
    name: "Président Burger' Cheddar & Emmental 12 tranches (200 g)",
    qty: 1,
    unitPrice: 1.55,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 10/10/2026 (alternative SIMPL ~1,20 €).",
    img: "./images/16-cheddar-burger.jpg",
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
    img: "./images/17-thon-simpl.jpg",
  },
  {
    id: 18,
    store: "carrefour",
    cat: "frais",
    name: "Fromage blanc 0 % SIMPL 1 kg",
    qty: 1,
    unitPrice: 1.79,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 23/11/2026 (ou fromage frais turc Azad 800 g à 2,49 € chez Ô Market Frais).",
    img: "./images/18-fromage-blanc-simpl.jpg",
  },

  // Carrefour Saran — Boissons & Apéro (9 items)
  {
    id: 19,
    store: "carrefour",
    cat: "apero",
    name: "Lipton Ice Tea Pêche — Pack 5 L",
    qty: 1,
    unitPrice: 6.19,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 29/03/2026 (1,24 €/L — remplace 1,5L+2L avec +1,5L en plus !).",
    img: "./images/19-lipton-ice-tea.jpg",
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
    img: "./images/20-oasis-tropical-2l.jpg",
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
    img: "./images/21-orangina-15l.jpg",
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
    img: "./images/22-pepsi-15l.jpg",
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
    img: "./images/23-belin-monaco-170g.jpg",
  },
  {
    id: 24,
    store: "carrefour",
    cat: "apero",
    name: "Couronne de crevettes Delpierre 190 g (sauce crustacés)",
    qty: 1,
    unitPrice: 5.49,
    badge: "Promo Déc. 2026",
    note: "Promo fêtes Carrefour déc. 2026 (format 190 g moins cher que 130 g à 5,59 € !).",
    img: "./images/24-couronne-crevettes-delpierre.jpg",
  },
  {
    id: 25,
    store: "carrefour",
    cat: "apero",
    name: "Chips Saveur Barbecue Carrefour Classic' (240 g)",
    qty: 1,
    unitPrice: 1.59,
    badge: "Prix vérifié",
    note: "Carrefour.fr — grand format Maxi 240 g (6,62 €/kg).",
    img: "./images/25-chips-barbecue-240g.jpg",
  },
  {
    id: 26,
    store: "carrefour",
    cat: "apero",
    name: "Chips Crousti Poulet rôti Carrefour Sensation (125 g)",
    qty: 1,
    unitPrice: 1.57,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 21/11/2026 (équivalent Lay's Poulet 120 g).",
    img: "./images/26-chips-poulet-carrefour.jpg",
  },
  {
    id: 27,
    store: "carrefour",
    cat: "apero",
    name: "Doritos Nacho Cheese (160 g + 16 g offerts)",
    qty: 2,
    unitPrice: 1.85,
    badge: "Promo Déc. 2026",
    note: "Catalogue Carrefour 18–31 déc. 2026 (10,51 €/kg).",
    img: "./images/27-doritos-nacho-170g.jpg",
  },

  // Carrefour Saran — Gâteau Kinder Country (7 items — subtotal 16,82 €)
  {
    id: 28,
    store: "carrefour",
    cat: "gateau",
    name: "Beurre Extra Fin Doux Carrefour Classic'",
    qty: 1,
    unitPrice: 2.15,
    badge: "Prix vérifié",
    note: "100 g nécessaires pour le gâteau (format 250 g recommandé, 150 g de rab).",
    img: "./images/28-beurre-doux-carrefour.jpg",
  },
  {
    id: 29,
    store: "carrefour",
    cat: "gateau",
    name: "Petit Beurre Original Carrefour Classic' (400 g)",
    qty: 1,
    unitPrice: 1.30,
    badge: "Prix vérifié",
    note: "300 g nécessaires (ou LU 400 g à 2,35 € ticket 23/10/2026).",
    img: "./images/29-petit-beurre-carrefour-400g.jpg",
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
    img: "./images/30-mascarpone-carrefour.jpg",
  },
  {
    id: 31,
    store: "carrefour",
    cat: "gateau",
    name: "Crème entière fluide 30 % SIMPL (3×20 cl = 600 ml)",
    qty: 1,
    unitPrice: 2.58,
    badge: "Prix vérifié",
    note: "Ticket Carrefour 14/03/2026 (500 ml nécessaires, moins cher que 500 ml à 2,85 €).",
    img: "./images/31-creme-30-simpl.jpg",
  },
  {
    id: 32,
    store: "carrefour",
    cat: "gateau",
    name: "Sucre Glace Carrefour Classic' 500 g",
    qty: 1,
    unitPrice: 1.65,
    badge: "Prix vérifié",
    note: "Carrefour.fr — 2 c.à.s nécessaires.",
    img: "./images/32-sucre-glace-carrefour.jpg",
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
    img: "./images/33-kinder-country-9.jpg",
  },
  {
    id: 34,
    store: "carrefour",
    cat: "gateau",
    name: "Blé soufflé caramélisé Carrefour Bio (375 g)",
    qty: 1,
    unitPrice: 2.20,
    badge: "Prix vérifié",
    note: "Alternative moins chère que Smacks 400 g (3,45 €) — 50 g requis.",
    img: "./images/34-ble-souffle-carrefour-bio.jpg",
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
