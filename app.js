const STORAGE_KEY = "liste-courses-saran-v2";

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
    qty: 4,
    unitPrice: 0.55,
    badge: "Prix vérifié",
    note: "Carrefour.fr — 4 rouleaux : 2 pour la Tarte Soleil Camembert + 2 pour les feuilletés saucisses moutarde.",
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

  // Ajouts Recettes — Ô Market Frais Saran (1 item — 4,99 €)
  {
    id: 35,
    store: "omarket",
    cat: "viandes",
    name: "Filet de poulet frais 100 % FR halal (500 g)",
    qty: 1,
    unitPrice: 4.99,
    badge: "Prix vérifié",
    note: "Photo officielle La Boucherie de Saran (9,99 €/kg). Pour les mini-burgers gratinés @bychainez.",
    img: "./images/35-filet-poulet-omf.jpg",
  },

  // Ajouts Recettes — Carrefour Saran (21 items — 34,76 €)
  {
    id: 36,
    store: "carrefour",
    cat: "frais",
    name: "Pesto alla Genovese vert Carrefour Classic' (190 g)",
    qty: 1,
    unitPrice: 1.50,
    badge: "Estimation Carrefour",
    note: "Pour la Tarte Soleil Camembert & Double Pesto (@christmas_count_rest).",
    img: "./images/36-pesto-vert-carrefour.jpg",
  },
  {
    id: 37,
    store: "carrefour",
    cat: "frais",
    name: "Pesto Rosso rouge Carrefour Classic' (190 g)",
    qty: 1,
    unitPrice: 1.50,
    badge: "Estimation Carrefour",
    note: "Pour la Tarte Soleil Camembert & Double Pesto (@christmas_count_rest).",
    img: "./images/37-pesto-rouge-carrefour.jpg",
  },
  {
    id: 38,
    store: "carrefour",
    cat: "frais",
    name: "Origan séché (flacon)",
    qty: 1,
    unitPrice: 1.20,
    badge: "Estimation Carrefour",
    note: "Double usage : Tarte Soleil Camembert + Mini-burgers gratinés @bychainez.",
    img: "./images/38-origan-carrefour.jpg",
  },
  {
    id: 39,
    store: "carrefour",
    cat: "apero",
    name: "Sauce Barbecue Classic",
    qty: 1,
    unitPrice: 2.00,
    badge: "Estimation Carrefour",
    note: "Pour le glaçage Hot Honey BBQ sur les Tenders (@thezachchoi).",
    img: "./images/39-sauce-bbq.jpg",
  },
  {
    id: 40,
    store: "carrefour",
    cat: "apero",
    name: "Miel de fleurs liquide flacon souple (250 g)",
    qty: 1,
    unitPrice: 2.90,
    badge: "Estimation Carrefour",
    note: "Pour le glaçage Hot Honey BBQ sur les Tenders (@thezachchoi).",
    img: "./images/40-miel-liquide-carrefour.jpg",
  },
  {
    id: 41,
    store: "carrefour",
    cat: "apero",
    name: "Sauce piquante (Frank's RedHot / Sriracha / Tabasco)",
    qty: 1,
    unitPrice: 2.50,
    badge: "Estimation Carrefour",
    note: "Pour le glaçage Hot Honey BBQ (@thezachchoi).",
    img: "./images/41-sauce-piquante.jpg",
  },
  {
    id: 42,
    store: "carrefour",
    cat: "frais",
    name: "Vinaigre de cidre Carrefour Classic' (50 cl)",
    qty: 1,
    unitPrice: 1.30,
    badge: "Estimation Carrefour",
    note: "Double usage : glaçage Tenders Hot Honey BBQ + pickles d'oignon rouge (Fleur Apéro Thon).",
    img: "./images/42-vinaigre-cidre-carrefour.jpg",
  },
  {
    id: 43,
    store: "carrefour",
    cat: "viandes",
    name: "Allumettes / Lardons de volaille fumés halal (150 g)",
    qty: 1,
    unitPrice: 2.50,
    badge: "Estimation Carrefour",
    note: "Version halal pour les mini-burgers gratinés @bychainez (rayon halal Carrefour ou Ô Market Frais).",
    img: "./images/43-lardons-volaille-halal.jpg",
  },
  {
    id: 44,
    store: "carrefour",
    cat: "frais",
    name: "Oignons jaunes (filet 1 kg)",
    qty: 1,
    unitPrice: 1.20,
    badge: "Estimation Carrefour",
    note: "Pour les oignons confits des mini-burgers gratinés @bychainez.",
    img: "./images/44-oignons-jaunes.jpg",
  },
  {
    id: 45,
    store: "carrefour",
    cat: "frais",
    name: "Crème fraîche épaisse entière (pot 20 cl)",
    qty: 1,
    unitPrice: 1.10,
    badge: "Estimation Carrefour",
    note: "Garniture crémeuse des mini-burgers gratinés @bychainez.",
    img: "./images/45-creme-fraiche-epaisse.jpg",
  },
  {
    id: 46,
    store: "carrefour",
    cat: "frais",
    name: "Mozzarella en tranches (spécial burger / croque)",
    qty: 1,
    unitPrice: 1.80,
    badge: "Estimation Carrefour",
    note: "Base fondante sous la garniture des mini-burgers @bychainez.",
    img: "./images/46-mozzarella-tranches.jpg",
  },
  {
    id: 47,
    store: "carrefour",
    cat: "frais",
    name: "Emmental râpé Carrefour Classic' (200 g)",
    qty: 1,
    unitPrice: 1.70,
    badge: "Estimation Carrefour",
    note: "Gratinage au four des mini-burgers @bychainez.",
    img: "./images/47-emmental-rape-carrefour.jpg",
  },
  {
    id: 48,
    store: "carrefour",
    cat: "frais",
    name: "Mayonnaise de Dijon Carrefour Classic'",
    qty: 1,
    unitPrice: 1.30,
    badge: "Estimation Carrefour",
    note: "À tartiner sur la base des mini-pains burger (@bychainez).",
    img: "./images/48-mayonnaise-carrefour.jpg",
  },
  {
    id: 49,
    store: "carrefour",
    cat: "frais",
    name: "Persil frais (botte / barquette)",
    qty: 1,
    unitPrice: 0.99,
    badge: "Estimation Carrefour",
    note: "Mélangé au beurre fondu pour badigeonner les mini-burgers @bychainez.",
    img: "./images/49-persil-frais.jpg",
  },
  {
    id: 50,
    store: "carrefour",
    cat: "frais",
    name: "Fromage frais nature à tartiner (300 g, type St Môret / Classic')",
    qty: 1,
    unitPrice: 1.99,
    badge: "Estimation Carrefour",
    note: "Texture épaisse idéale pour façonner les pétales de la Fleur Apéro Thon (@demotivateurfood).",
    img: "./images/50-fromage-frais-tartiner.jpg",
  },
  {
    id: 51,
    store: "carrefour",
    cat: "frais",
    name: "Oignon rouge (2 pièces / filet 500 g)",
    qty: 1,
    unitPrice: 1.30,
    badge: "Estimation Carrefour",
    note: "Pickles d'oignon rouge express pour la Fleur Apéro Thon (@demotivateurfood).",
    img: "./images/51-oignon-rouge.jpg",
  },
  {
    id: 52,
    store: "carrefour",
    cat: "frais",
    name: "Câpres au vinaigre (petit bocal)",
    qty: 1,
    unitPrice: 1.15,
    badge: "Estimation Carrefour",
    note: "Garniture Fleur Apéro Thon & Fromage Frais (@demotivateurfood).",
    img: "./images/52-capres-carrefour.jpg",
  },
  {
    id: 53,
    store: "carrefour",
    cat: "frais",
    name: "Citron jaune (filet 500 g)",
    qty: 1,
    unitPrice: 1.35,
    badge: "Estimation Carrefour",
    note: "Zeste de citron frais sur la Fleur Apéro Thon (@demotivateurfood).",
    img: "./images/53-citron-jaune.jpg",
  },
  {
    id: 54,
    store: "carrefour",
    cat: "frais",
    name: "Aneth frais (barquette)",
    qty: 1,
    unitPrice: 1.19,
    badge: "Estimation Carrefour",
    note: "Aneth ciselé pour la Fleur Apéro Thon (@demotivateurfood).",
    img: "./images/54-aneth-frais.jpg",
  },
  {
    id: 55,
    store: "carrefour",
    cat: "frais",
    name: "Piment d'Espelette (flacon)",
    qty: 1,
    unitPrice: 2.49,
    badge: "Estimation Carrefour",
    note: "Touche relevée sur la Fleur Apéro Thon (@demotivateurfood) — optionnel.",
    img: "./images/55-piment-espelette.jpg",
  },
  {
    id: 56,
    store: "carrefour",
    cat: "gateau",
    name: "Chocolat au lait pâtissier / dégustation (200 g)",
    qty: 1,
    unitPrice: 1.80,
    badge: "Estimation Carrefour",
    note: "Glaçage chocolat au lait fondu sur le dessus du gâteau Kinder Country (@malcomsfood2).",
    img: "./images/56-chocolat-lait-carrefour.jpg",
  },
];

const RECIPES = [
  {
    id: "tarte-soleil",
    emoji: "🌻",
    title: "Tarte Soleil Camembert & Double Pesto",
    source: "@christmas_count_rest",
    tiktokUrl: "https://www.tiktok.com/@christmas_count_rest/video/7707610442679536918",
    category: "Apéro chaud",
    time: "15 min prép • 20–25 min four (180 °C)",
    itemIds: [12, 10, 36, 37, 14, 38],
    ingredientsSummary: "2 pâtes feuilletées rondes, 1 camembert 250 g en morceaux, pesto vert + pesto rouge, 1 œuf battu, origan.",
    steps: [
      "Préchauffer le four à 180 °C et dérouler la 1re pâte feuilletée sur papier cuisson.",
      "Tartiner de pesto vert et pesto rouge puis répartir les morceaux de camembert.",
      "Recouvrir avec la 2e pâte feuilletée.",
      "Poser un petit verre au centre, découper des bandes en rayons tout autour et torsader chaque branche.",
      "Badigeonner d’œuf battu, saupoudrer d’origan et enfourner 20–25 min jusqu’à ce que ce soit bien doré et fondant.",
    ],
    tip: null,
  },
  {
    id: "feuilletes-moutarde",
    emoji: "🥐",
    title: "Feuilletés Saucisses à la Moutarde",
    source: "Classique apéro",
    tiktokUrl: null,
    category: "Apéro chaud",
    time: "10 min prép • 15–20 min four (195 °C)",
    itemIds: [12, 13, 3, 14],
    ingredientsSummary: "2 pâtes feuilletées rondes, moutarde de Dijon, saucisses volaille halal, 1 jaune d’œuf (dorure).",
    steps: [
      "Préchauffer le four à 195 °C. Dérouler les pâtes feuilletées et étaler une fine couche de moutarde de Dijon.",
      "Déposer les saucisses halal sur le bord, rouler bien serré puis découper en bouchées de 2–3 cm.",
      "Disposer sur une plaque, badigeonner de jaune d’œuf battu.",
      "Enfourner 15–20 min jusqu’à ce que les feuilletés soient gonflés et bien dorés.",
    ],
    tip: null,
  },
  {
    id: "mini-burgers-gratines",
    emoji: "🍔",
    title: "Mini-Burgers Gratinés au Four (Poulet & Lardons Halal)",
    source: "@bychainez",
    tiktokUrl: "https://www.tiktok.com/@bychainez/video/7554400068430744854",
    category: "Plat / Buffet chaud",
    time: "20 min prép • 15 min four (180 °C)",
    itemIds: [15, 48, 46, 35, 43, 44, 45, 38, 47, 28, 49],
    ingredientsSummary: "Mini-pains burger (×2), mayonnaise, tranches de mozzarella, 500 g poulet halal cuit & effiloché, lardons de volaille fumés halal, oignons jaunes confits, crème fraîche épaisse, poivre, origan, emmental râpé, beurre fondu + persil frais.",
    steps: [
      "Faire revenir le poulet (puis l’effilocher), dorer les lardons halal et confire les oignons émincés à la poêle.",
      "Mélanger dans un saladier : poulet effiloché, lardons halal, oignons confits, crème fraîche épaisse, poivre et origan.",
      "Aligner les bases des mini-pains dans un plat à gratin, tartiner de mayonnaise et recouvrir de tranches de mozzarella.",
      "Étaler généreusement la garniture au poulet, couvrir d’emmental râpé puis reposer les chapeaux des pains.",
      "Badigeonner les dessus de beurre fondu + persil ciselé et enfourner 15 min à 180 °C.",
    ],
    tip: "Tu as aussi viande hachée halal + cheddar + salade dans ton panier si tu veux faire un 2e plateau de mini-burgers classiques bœuf/cheddar !",
  },
  {
    id: "tenders-hot-honey",
    emoji: "🍗",
    title: "Tenders Glaçage Hot Honey BBQ",
    source: "@thezachchoi",
    tiktokUrl: "https://www.tiktok.com/@thezachchoi/video/7714411572575112478",
    category: "Finger food",
    time: "15 min cuisson • 5 min glaçage",
    itemIds: [1, 39, 40, 41, 28, 42],
    ingredientsSummary: "1 kg Tenders halal (Urban Food), 120 ml sauce BBQ, 120 ml miel liquide, 60 ml sauce piquante (Frank’s RedHot / Sriracha / Tabasco), 1 c.à.s beurre doux, 2 c.à.c vinaigre de cidre (+ flocons de piment optionnels).",
    steps: [
      "Cuire les Tenders halal au four ou à l’airfryer jusqu’à ce qu’ils soient bien croustillants.",
      "Dans une petite casserole à feu doux, faire fondre le beurre puis ajouter sauce BBQ, miel, sauce piquante et vinaigre de cidre.",
      "Laisser frémir 2–3 min en remuant jusqu’à obtenir un glaçage brillant et légèrement sirupeux.",
      "Enrober immédiatement les tenders chauds dans un grand saladier (ou servir la sauce à part en dip) et déguster aussitôt.",
    ],
    tip: "Version express avec les Tenders Urban Food du panier ! Pour la version 100 % maison de Zach Choi, paner 680 g de filets de poulet (lait ribot + farine/maïzena + paprika fumé, ail, oignon, cayenne) avant de glacer.",
  },
  {
    id: "fleur-thon-fromage-frais",
    emoji: "🌸",
    title: "Fleur Apéro Thon & Fromage Frais (Pétales)",
    source: "@demotivateurfood (adapté thon)",
    tiktokUrl: "https://www.tiktok.com/@demotivateurfood/video/7473506138986728726",
    category: "Apéro frais",
    time: "15 min • sans cuisson",
    itemIds: [50, 17, 51, 42, 52, 53, 54, 55, 9, 11, 8],
    ingredientsSummary: "200–300 g fromage frais nature épais à tartiner, 2–3 boîtes thon au naturel égoutté et émietté, 1 c.à.s câpres, 1 citron jaune (zeste), 3 brins d’aneth ciselé, 1 pincée piment d’Espelette, 1 filet d’huile d’olive. Pickles express : 1 oignon rouge émincé + 10 cl vinaigre de cidre + 1 c.à.s sucre. Accompagnement : baguette toastée, tortilla chips / Doritos, bâtonnets de concombre.",
    steps: [
      "Pickles express : émincer finement l’oignon rouge et le laisser mariner 10–15 min dans 10 cl de vinaigre de cidre + 1 c.à.s de sucre (puis égoutter).",
      "Sur une grande assiette plate ou planche, étaler le fromage frais épais au dos d’une cuillère en formant des pétales de fleur en cercle.",
      "Répartir généreusement le thon émietté, les pickles d’oignon rouge et les câpres sur les pétales.",
      "Terminer avec l’aneth ciselé, le zeste de citron, une pincée de piment d’Espelette et un filet d’huile d’olive.",
      "Servir aussitôt avec des tranches de baguette grillée, tortilla chips et bâtonnets de concombre.",
    ],
    tip: "Tu peux aussi mélanger une partie du thon directement dans le fromage frais (ou utiliser le fromage blanc 1 kg en gros bol dip à côté) pour maximiser la quantité !",
  },
  {
    id: "gateau-kinder-country",
    emoji: "🍫",
    title: "Gâteau Kinder Country sans cuisson",
    source: "@malcomsfood2",
    tiktokUrl: "https://www.tiktok.com/@malcomsfood2/video/7669385406730849568",
    category: "Dessert",
    time: "20 min prép • 4 h frigo",
    itemIds: [28, 29, 30, 31, 32, 33, 34, 56],
    ingredientsSummary: "100 g beurre fondu, 300 g Petit Beurre mixés, 300 g mascarpone, 500 ml crème liquide 30 % bien froide, 2 c.à.s sucre glace, 5 Kinder Country en morceaux, 50 g blé soufflé caramélisé + 200 g chocolat au lait fondu pour le nappage craquant.",
    steps: [
      "Réduire les 300 g de Petit Beurre en poudre, mélanger avec les 100 g de beurre fondu et tasser bien à plat au fond d’un moule (~24–30 cm) pour former la base.",
      "Monter au batteur le mascarpone, la crème 30 % bien froide et le sucre glace jusqu’à obtenir une chantilly bien ferme.",
      "Incorporer délicatement les céréales soufflées et les 5 Kinder Country coupés en morceaux.",
      "Étaler la crème sur la base biscuitée, parsemer un peu de céréales soufflées sur le dessus.",
      "Faire fondre les 200 g de chocolat au lait, napper le dessus du gâteau et placer au moins 4 h au frigo avant de découper.",
    ],
    tip: null,
  },
];

let state = loadState();
let activeView = "courses";
let activeStore = "all";
let activeCat = "all";
let activeRecipeId = null;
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
  if (badge.startsWith("Estimation Carrefour")) return "badge-carrefour-est";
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

  const storeTotals = { urbanfood: 0, omarket: 0, carrefour: 0 };
  const storeCounts = { urbanfood: 0, omarket: 0, carrefour: 0 };

  for (const item of DEFAULT_ITEMS) {
    const line = getQty(item) * getPrice(item);
    grandTotal += line;
    storeTotals[item.store] += line;
    storeCounts[item.store] += 1;
    if (isChecked(item)) {
      checkedCount += 1;
      checkedTotal += line;
    }
  }

  document.getElementById("total-all").textContent = formatEuro(grandTotal);
  document.getElementById("total-urbanfood").textContent = formatEuro(storeTotals.urbanfood);
  document.getElementById("total-omarket").textContent = formatEuro(storeTotals.omarket);
  document.getElementById("total-carrefour").textContent = formatEuro(storeTotals.carrefour);

  document.getElementById("checked-summary").textContent =
    `${checkedCount} / ${DEFAULT_ITEMS.length} cochés • ${formatEuro(checkedTotal)} dans le caddie`;
  const pct = DEFAULT_ITEMS.length ? (checkedCount / DEFAULT_ITEMS.length) * 100 : 0;
  document.getElementById("progress-fill").style.width = `${pct}%`;

  const tabCountEl = document.getElementById("tab-courses-count");
  if (tabCountEl) tabCountEl.textContent = String(DEFAULT_ITEMS.length);

  document.getElementById("count-urbanfood").textContent =
    `${storeCounts.urbanfood} articles • Estimation grossiste`;
  document.getElementById("count-omarket").textContent =
    `${storeCounts.omarket} articles • Boucherie & F&L`;
  document.getElementById("count-carrefour").textContent =
    `${storeCounts.carrefour} articles • Prix vérifiés & est.`;
}

function getFilteredItems() {
  const q = searchQuery.trim().toLowerCase();
  const activeRecipe = activeRecipeId
    ? RECIPES.find((r) => r.id === activeRecipeId)
    : null;
  const recipeSet = activeRecipe ? new Set(activeRecipe.itemIds) : null;

  return DEFAULT_ITEMS.filter((item) => {
    if (recipeSet && !recipeSet.has(item.id)) return false;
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

function renderRecipes() {
  const container = document.getElementById("recipes-container");
  if (!container) return;

  let readyRecipes = 0;

  const html = RECIPES.map((recipe) => {
    const items = recipe.itemIds
      .map((id) => DEFAULT_ITEMS.find((it) => it.id === id))
      .filter(Boolean);
    const checkedCount = items.filter((it) => isChecked(it)).length;
    const isReady = items.length > 0 && checkedCount === items.length;
    if (isReady) readyRecipes += 1;
    const recipeCost = items.reduce((acc, it) => acc + getQty(it) * getPrice(it), 0);

    const chips = items
      .map((it) => {
        const checked = isChecked(it);
        return `
          <button
            class="ing-chip ${checked ? "checked" : ""}"
            type="button"
            data-action="toggle-ing"
            data-id="${it.id}"
            title="Cliquer pour ${checked ? "décocher" : "cocher"} dans la liste"
          >${checked ? "✓" : "○"} ${escapeHtml(it.name)}</button>
        `;
      })
      .join("");

    const stepsHtml = recipe.steps
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join("");

    const tiktokBtn = recipe.tiktokUrl
      ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(recipe.tiktokUrl)}" target="_blank" rel="noopener noreferrer">▶ Voir le TikTok ↗</a>`
      : "";

    const tipHtml = recipe.tip
      ? `<p class="recipe-tip">💡 <strong>Astuce :</strong> ${escapeHtml(recipe.tip)}</p>`
      : "";

    return `
      <article class="recipe-card ${isReady ? "is-ready" : ""}" data-recipe-id="${escapeHtml(recipe.id)}">
        <div class="recipe-card-header">
          <div class="recipe-card-badges">
            <span class="recipe-cat-pill">${escapeHtml(recipe.category)} • ${escapeHtml(recipe.source)}</span>
            <span class="recipe-ready-pill ${isReady ? "ready" : ""}">
              ${checkedCount} / ${items.length} cochés
            </span>
          </div>
          <h3>${recipe.emoji} ${escapeHtml(recipe.title)}</h3>
          <div class="recipe-meta-row">
            <span>⏱ ${escapeHtml(recipe.time)}</span>
            <span>Panier associé : <strong>${formatEuro(recipeCost)}</strong></span>
          </div>
        </div>

        <div>
          <p class="recipe-block-title">Ingrédients du panier (clique pour cocher)</p>
          <div class="recipe-chips">${chips}</div>
          <p class="recipe-extra-ing"><strong>Détail :</strong> ${escapeHtml(recipe.ingredientsSummary)}</p>
        </div>

        <div>
          <p class="recipe-block-title">Préparation</p>
          <ol class="recipe-steps">${stepsHtml}</ol>
        </div>

        ${tipHtml}

        <div class="recipe-card-actions">
          <button
            class="btn btn-primary btn-sm"
            type="button"
            data-action="filter-recipe"
            data-recipe-id="${escapeHtml(recipe.id)}"
          >🛒 Voir les ingrédients dans la liste</button>
          ${tiktokBtn}
        </div>
      </article>
    `;
  }).join("");

  container.innerHTML = html;

  const readySummary = document.getElementById("recipes-ready-summary");
  if (readySummary) {
    readySummary.textContent = `${readyRecipes} / ${RECIPES.length} prêtes`;
  }
}

function syncViewUI() {
  const coursesView = document.getElementById("view-courses");
  const recipesView = document.getElementById("view-recettes");
  const isCourses = activeView === "courses";
  if (coursesView) coursesView.hidden = !isCourses;
  if (recipesView) recipesView.hidden = isCourses;

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === activeView);
  });

  const banner = document.getElementById("recipe-filter-banner");
  const bannerName = document.getElementById("recipe-filter-name");
  if (banner && bannerName) {
    const activeRecipe = activeRecipeId
      ? RECIPES.find((r) => r.id === activeRecipeId)
      : null;
    if (activeRecipe) {
      banner.hidden = false;
      bannerName.textContent = `${activeRecipe.emoji} ${activeRecipe.title}`;
    } else {
      banner.hidden = true;
      bannerName.textContent = "";
    }
  }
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
    renderRecipes();
    syncViewUI();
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
  renderRecipes();
  syncViewUI();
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

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeView = btn.dataset.view;
      syncViewUI();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  const clearRecipeBtn = document.getElementById("btn-clear-recipe");
  if (clearRecipeBtn) {
    clearRecipeBtn.addEventListener("click", () => {
      activeRecipeId = null;
      render();
    });
  }

  const recipesContainer = document.getElementById("recipes-container");
  if (recipesContainer) {
    recipesContainer.addEventListener("click", (e) => {
      const ingBtn = e.target.closest('[data-action="toggle-ing"]');
      if (ingBtn) {
        const id = Number(ingBtn.dataset.id);
        const item = DEFAULT_ITEMS.find((x) => x.id === id);
        if (!item) return;
        state.checked[id] = !isChecked(item);
        saveState();
        render();
        return;
      }

      const filterBtn = e.target.closest('[data-action="filter-recipe"]');
      if (filterBtn) {
        activeRecipeId = filterBtn.dataset.recipeId;
        activeView = "courses";
        activeStore = "all";
        activeCat = "all";
        searchQuery = "";
        hideChecked = false;
        document.getElementById("search-input").value = "";
        document.getElementById("hide-checked").checked = false;
        syncStorePills();
        document.querySelectorAll("[data-cat]").forEach((b) => {
          b.classList.toggle("active", b.dataset.cat === "all");
        });
        render();
        const banner = document.getElementById("recipe-filter-banner");
        if (banner) banner.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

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
      activeView = "courses";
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
