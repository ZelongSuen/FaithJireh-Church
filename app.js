const CATALOG = {
  peer: [
    {
      id: "peer-aurora-chair",
      source: "peer",
      name: "Aurora Lounge Chair",
      dimsCm: { l: 78, w: 74, h: 86 },
      description:
        "A soft-structured lounge chair sourced from a local move-out. Restored upholstery, reinforced frame, and a gentle silhouette that works in calm, low-light rooms.",
      weekPrice: 18,
      monthPrice: 58,
      insurancePerWeek: 2.2,
      transportBase: 24,
      transportPerKm: 1.2,
    },
    {
      id: "peer-zen-low-table",
      source: "peer",
      name: "Zen Low Coffee Table",
      dimsCm: { l: 96, w: 56, h: 34 },
      description:
        "Low-profile table with a matte sealed finish. Minor patina tells its story, while the top stays easy to wipe and camera-ready for minimal setups.",
      weekPrice: 14,
      monthPrice: 44,
      insurancePerWeek: 1.8,
      transportBase: 22,
      transportPerKm: 1.1,
    },
    {
      id: "peer-moss-shelf",
      source: "peer",
      name: "Moss Modular Shelf",
      dimsCm: { l: 112, w: 32, h: 148 },
      description:
        "A modular shelf unit with flexible bays. Works as a room divider or a compact library wall. Refurbished and leveled for stability.",
      weekPrice: 22,
      monthPrice: 70,
      insurancePerWeek: 2.6,
      transportBase: 28,
      transportPerKm: 1.3,
    },
    {
      id: "peer-ember-nightstand",
      source: "peer",
      name: "Ember Nightstand",
      dimsCm: { l: 42, w: 38, h: 52 },
      description:
        "Compact bedside storage with a quiet pull. Refinished top, smooth edges, and a warm tone that pairs well with low lighting.",
      weekPrice: 9,
      monthPrice: 28,
      insurancePerWeek: 1.1,
      transportBase: 18,
      transportPerKm: 0.9,
    },
    {
      id: "peer-river-wardrobe",
      source: "peer",
      name: "River Slim Wardrobe",
      dimsCm: { l: 82, w: 52, h: 182 },
      description:
        "A tall, slim wardrobe with a soft-close door and internal shelf. Great for short-term stays where storage matters.",
      weekPrice: 26,
      monthPrice: 82,
      insurancePerWeek: 3.0,
      transportBase: 32,
      transportPerKm: 1.5,
    },
    {
      id: "peer-kumo-floor-lamp",
      source: "peer",
      name: "Kumo Floor Lamp",
      dimsCm: { l: 35, w: 35, h: 152 },
      description:
        "Paper-like diffuser with a warm glow. Tested wiring and stable base. Ideal for moody zen corners and reading zones.",
      weekPrice: 8,
      monthPrice: 25,
      insurancePerWeek: 1.0,
      transportBase: 16,
      transportPerKm: 0.8,
    },
    {
      id: "peer-slate-bar-stools-2",
      source: "peer",
      name: "Slate Bar Stools (Set of 2)",
      dimsCm: { l: 44, w: 44, h: 78 },
      description:
        "Two sturdy bar stools with a matte finish. Minor patina, fully tightened joints, and footrests that feel solid.",
      weekPrice: 16,
      monthPrice: 50,
      insurancePerWeek: 1.9,
      transportBase: 24,
      transportPerKm: 1.1,
    },
    {
      id: "peer-cedar-room-divider",
      source: "peer",
      name: "Cedar Room Divider",
      dimsCm: { l: 132, w: 24, h: 172 },
      description:
        "A light, breathable divider for studios. Cleaned and re-laced panels. Adds privacy without closing the room.",
      weekPrice: 20,
      monthPrice: 64,
      insurancePerWeek: 2.4,
      transportBase: 30,
      transportPerKm: 1.3,
    },
    {
      id: "peer-petal-dining-chair-4",
      source: "peer",
      name: "Petal Dining Chairs (Set of 4)",
      dimsCm: { l: 48, w: 50, h: 82 },
      description:
        "Four dining chairs with a gentle curve. Fresh felt pads, balanced legs, and an easy-to-match neutral fabric.",
      weekPrice: 24,
      monthPrice: 76,
      insurancePerWeek: 2.8,
      transportBase: 30,
      transportPerKm: 1.4,
    },
    {
      id: "peer-sumi-console",
      source: "peer",
      name: "Sumi Entry Console",
      dimsCm: { l: 110, w: 32, h: 78 },
      description:
        "Narrow console for entryways and hallways. Clean lines, matte black hardware, and a surface that photographs well.",
      weekPrice: 15,
      monthPrice: 48,
      insurancePerWeek: 1.8,
      transportBase: 24,
      transportPerKm: 1.1,
    },
    {
      id: "peer-linen-bench",
      source: "peer",
      name: "Linen Bench",
      dimsCm: { l: 118, w: 42, h: 46 },
      description:
        "Soft bench for bedsides or entryways. Steam-cleaned upholstery and reinforced legs for steady everyday use.",
      weekPrice: 14,
      monthPrice: 45,
      insurancePerWeek: 1.7,
      transportBase: 24,
      transportPerKm: 1.0,
    },
    {
      id: "peer-echo-bookshelf",
      source: "peer",
      name: "Echo Bookshelf",
      dimsCm: { l: 86, w: 30, h: 180 },
      description:
        "Tall bookshelf with adjustable shelves. Stabilized back panel, leveled feet, and a clean finish after restoration.",
      weekPrice: 21,
      monthPrice: 68,
      insurancePerWeek: 2.5,
      transportBase: 30,
      transportPerKm: 1.3,
    },
    {
      id: "peer-stone-media-console",
      source: "peer",
      name: "Stone Media Console",
      dimsCm: { l: 160, w: 40, h: 52 },
      description:
        "Low media unit with cable routing and sliding doors. Re-aligned tracks and a subtle texture across the front.",
      weekPrice: 23,
      monthPrice: 74,
      insurancePerWeek: 2.7,
      transportBase: 34,
      transportPerKm: 1.5,
    },
    {
      id: "peer-cloud-rug",
      source: "peer",
      name: "Cloud Weave Rug",
      dimsCm: { l: 200, w: 140, h: 1 },
      description:
        "A soft, low-pile rug with gentle patterning. Deep-cleaned and rolled for delivery. Adds warmth instantly.",
      weekPrice: 12,
      monthPrice: 38,
      insurancePerWeek: 1.3,
      transportBase: 20,
      transportPerKm: 0.9,
    },
  ],
  official: [
    {
      id: "official-arc-sofa",
      source: "official",
      name: "ARC 2-Seat Sofa (Official)",
      dimsCm: { l: 168, w: 92, h: 80 },
      description:
        "Official-grade sofa designed for fast delivery and repeat rentals. Durable weave, stain-resistant finish, and supportive seat depth for everyday comfort.",
      weekPrice: 34,
      monthPrice: 108,
      insurancePerWeek: 3.4,
      transportBase: 34,
      transportPerKm: 1.6,
      buyNowPrice: 499,
    },
    {
      id: "official-vault-desk",
      source: "official",
      name: "VAULT Work Desk (Official)",
      dimsCm: { l: 120, w: 60, h: 74 },
      description:
        "A clean, stable work surface for apartments and studios. Cable pass-through, rounded edges, and neutral tone for calm productivity.",
      weekPrice: 20,
      monthPrice: 62,
      insurancePerWeek: 2.4,
      transportBase: 26,
      transportPerKm: 1.2,
      buyNowPrice: 229,
    },
    {
      id: "official-halo-bed",
      source: "official",
      name: "HALO Bed Frame (Official)",
      dimsCm: { l: 208, w: 152, h: 92 },
      description:
        "A quiet statement bed frame with strong joinery. Designed for easy assembly, stable support, and balanced proportions under warm lighting.",
      weekPrice: 38,
      monthPrice: 120,
      insurancePerWeek: 3.8,
      transportBase: 40,
      transportPerKm: 1.8,
      buyNowPrice: 579,
    },
    {
      id: "official-nova-armchair",
      source: "official",
      name: "NOVA Armchair (Official)",
      dimsCm: { l: 86, w: 82, h: 84 },
      description:
        "A supportive armchair with resilient foam and a washable cover. Designed for quick swaps between renters and easy maintenance.",
      weekPrice: 22,
      monthPrice: 70,
      insurancePerWeek: 2.6,
      transportBase: 28,
      transportPerKm: 1.3,
      buyNowPrice: 259,
    },
    {
      id: "official-orbit-coffee-table",
      source: "official",
      name: "ORBIT Coffee Table (Official)",
      dimsCm: { l: 92, w: 92, h: 36 },
      description:
        "Round coffee table with a sealed top and hidden levelers. Neutral tone for living rooms, studios, and staged shoots.",
      weekPrice: 16,
      monthPrice: 52,
      insurancePerWeek: 2.0,
      transportBase: 24,
      transportPerKm: 1.1,
      buyNowPrice: 179,
    },
    {
      id: "official-linea-dresser",
      source: "official",
      name: "LINEA 6-Drawer Dresser (Official)",
      dimsCm: { l: 140, w: 46, h: 78 },
      description:
        "Smooth-glide drawers and reinforced rails. Built for frequent moves, with a clean face that fits modern bedrooms.",
      weekPrice: 28,
      monthPrice: 88,
      insurancePerWeek: 3.2,
      transportBase: 38,
      transportPerKm: 1.7,
      buyNowPrice: 399,
    },
    {
      id: "official-lumen-floor-lamp",
      source: "official",
      name: "LUMEN Floor Lamp (Official)",
      dimsCm: { l: 38, w: 38, h: 156 },
      description:
        "Warm LED lighting with a stable, weighted base. Fast setup, safe cable routing, and consistent color temperature.",
      weekPrice: 10,
      monthPrice: 32,
      insurancePerWeek: 1.4,
      transportBase: 18,
      transportPerKm: 0.9,
      buyNowPrice: 89,
    },
    {
      id: "official-kite-dining-table",
      source: "official",
      name: "KITE Dining Table (Official)",
      dimsCm: { l: 160, w: 90, h: 75 },
      description:
        "A sturdy dining table with rounded corners and a durable top coat. Seats 4–6 comfortably for everyday use.",
      weekPrice: 30,
      monthPrice: 95,
      insurancePerWeek: 3.4,
      transportBase: 40,
      transportPerKm: 1.8,
      buyNowPrice: 449,
    },
    {
      id: "official-slate-chair-4",
      source: "official",
      name: "SLATE Dining Chairs (Set of 4) (Official)",
      dimsCm: { l: 48, w: 52, h: 84 },
      description:
        "Four matching dining chairs with protective feet and easy-clean fabric. Designed for rentals with consistent look and feel.",
      weekPrice: 22,
      monthPrice: 72,
      insurancePerWeek: 2.6,
      transportBase: 34,
      transportPerKm: 1.5,
      buyNowPrice: 299,
    },
    {
      id: "official-pulse-tv-console",
      source: "official",
      name: "PULSE TV Console (Official)",
      dimsCm: { l: 180, w: 42, h: 54 },
      description:
        "Cable-managed console with soft-close doors. Built for repeated deliveries with reinforced corners and stable feet.",
      weekPrice: 26,
      monthPrice: 84,
      insurancePerWeek: 3.1,
      transportBase: 42,
      transportPerKm: 1.9,
      buyNowPrice: 419,
    },
    {
      id: "official-crest-bookcase",
      source: "official",
      name: "CREST Bookcase (Official)",
      dimsCm: { l: 90, w: 32, h: 188 },
      description:
        "Tall bookcase with adjustable shelves and anti-tip kit. Clean silhouette for living rooms, offices, and studio walls.",
      weekPrice: 24,
      monthPrice: 78,
      insurancePerWeek: 2.9,
      transportBase: 36,
      transportPerKm: 1.6,
      buyNowPrice: 289,
    },
    {
      id: "official-aero-side-table",
      source: "official",
      name: "AERO Side Table (Official)",
      dimsCm: { l: 46, w: 46, h: 52 },
      description:
        "A compact side table for sofas and bedsides. Durable finish, lightweight handling, and a shape that layers easily in scenes.",
      weekPrice: 9,
      monthPrice: 29,
      insurancePerWeek: 1.2,
      transportBase: 18,
      transportPerKm: 0.9,
      buyNowPrice: 69,
    },
    {
      id: "official-fjord-rug",
      source: "official",
      name: "FJORD Rug (Official)",
      dimsCm: { l: 230, w: 160, h: 1 },
      description:
        "Low-pile rug with a calm gradient texture. Designed for easy cleaning and reliable rolling/packing between rentals.",
      weekPrice: 14,
      monthPrice: 45,
      insurancePerWeek: 1.6,
      transportBase: 22,
      transportPerKm: 1.0,
      buyNowPrice: 129,
    },
  ],
};

const SCENES = [
  {
    id: "dark-japandi",
    name: "Dark Japandi",
    tagline: "Low contrast, natural textures, intentional negative space.",
    chips: ["Quiet lighting", "Textured woods", "Soft edges", "Matte black accents"],
    picks: ["official-arc-sofa", "peer-zen-low-table", "peer-aurora-chair"],
  },
  {
    id: "moody-zen",
    name: "Moody Zen",
    tagline: "Deep tones with a calm center. Minimal, but not cold.",
    chips: ["Stone hues", "Warm shadows", "Simple geometry", "Breathing room"],
    picks: ["peer-moss-shelf", "official-vault-desk", "peer-zen-low-table"],
  },
  {
    id: "modern-industrial",
    name: "Modern Industrial",
    tagline: "Clean lines, sturdy function, subtle grit.",
    chips: ["Steel accents", "Grid layouts", "High utility", "Easy maintenance"],
    picks: ["official-vault-desk", "peer-moss-shelf", "official-arc-sofa"],
  },
];

function getProductById(id) {
  for (const p of [...CATALOG.peer, ...CATALOG.official]) {
    if (p.id === id) return p;
  }
  return null;
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const STORAGE_KEYS = {
  cart: "urbenrecycle.cart.v1",
  ledger: "urbenrecycle.ledger.v1",
};

function formatMoney(n) {
  const v = Number.isFinite(n) ? n : 0;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function daysBetween(startISO, endISO) {
  const s = new Date(startISO);
  const e = new Date(endISO);
  const ms = e.getTime() - s.getTime();
  const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
  return Number.isFinite(days) ? days : 0;
}

function computeRental(product, startISO, endISO, distanceKm) {
  const days = daysBetween(startISO, endISO);
  const weeks = days > 0 ? days / 7 : 0;
  const months = days > 0 ? days / 30 : 0;

  // Use the cheaper per-day equivalent between week and month pricing for the chosen duration.
  const weekDaily = product.weekPrice / 7;
  const monthDaily = product.monthPrice / 30;
  const useMonthRate = monthDaily < weekDaily;
  const rent = useMonthRate ? monthDaily * days : weekDaily * days;

  const insurance = (product.insurancePerWeek || 0) * weeks;
  const transport = (product.transportBase || 0) + (product.transportPerKm || 0) * clamp(distanceKm || 0, 0, 500);
  const total = rent + insurance + transport;

  return {
    days,
    weeks,
    months,
    rent,
    insurance,
    transport,
    total,
    rateMode: useMonthRate ? "month" : "week",
    weekDaily,
    monthDaily,
  };
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const Cart = {
  get() {
    return loadJSON(STORAGE_KEYS.cart, []);
  },
  set(items) {
    saveJSON(STORAGE_KEYS.cart, items);
    renderCartBadge();
  },
  add(item) {
    const items = Cart.get();
    items.unshift({ ...item, addedAt: Date.now() });
    Cart.set(items);
  },
  clear() {
    Cart.set([]);
  },
  total() {
    return Cart.get().reduce((sum, it) => sum + (it.price || 0), 0);
  },
};

const Ledger = {
  get() {
    return loadJSON(STORAGE_KEYS.ledger, {
      credit: 120,
      assets: ["Aurora Lounge Chair", "Moss Modular Shelf"],
      contributions: [
        { title: "Donated: side lamp", credit: +18, at: "2026-03-06" },
        { title: "Helped: shared delivery route", credit: +10, at: "2026-03-19" },
      ],
    });
  },
  set(v) {
    saveJSON(STORAGE_KEYS.ledger, v);
  },
};

function route() {
  const hash = location.hash || "#/peer";
  const raw = hash.replace(/^#/, "");
  const [path, qs] = raw.split("?");
  const params = new URLSearchParams(qs || "");
  return { path: path || "/peer", params };
}

function setActiveNav(path) {
  $$(".bottomItem").forEach((a) => {
    const r = a.getAttribute("data-route");
    a.classList.toggle("bottomItemActive", r === path);
    if (r === path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function renderCartBadge() {
  const count = Cart.get().length;
  $("#cartCount").textContent = String(count);
  $("#cartTotal").textContent = formatMoney(Cart.total());
}

function openSheet() {
  $("#sheetBackdrop").classList.remove("hidden");
  $("#sheet").classList.remove("hidden");
  $("#sheetBackdrop").setAttribute("aria-hidden", "false");
  renderSheetBody();
}
function closeSheet() {
  $("#sheetBackdrop").classList.add("hidden");
  $("#sheet").classList.add("hidden");
  $("#sheetBackdrop").setAttribute("aria-hidden", "true");
}
function renderSheetBody() {
  const body = $("#sheetBody");
  const items = Cart.get();
  if (items.length === 0) {
    body.innerHTML = `<div class="muted">Your cart is empty.</div>`;
    renderCartBadge();
    return;
  }
  body.innerHTML = items
    .map((it) => {
      const meta = [it.kind, it.source?.toUpperCase()].filter(Boolean).join(" • ");
      return `
        <div class="sheetItem">
          <div>
            <div class="sheetItemName">${escapeHtml(it.name || "Item")}</div>
            <div class="sheetItemMeta">${escapeHtml(meta)}${it.note ? ` • ${escapeHtml(it.note)}` : ""}</div>
          </div>
          <div class="price">${formatMoney(it.price || 0)}</div>
        </div>
      `;
    })
    .join("");
  renderCartBadge();
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function pageTitle(title, hint) {
  return `
    <div class="sectionTitle">
      <h1>${escapeHtml(title)}</h1>
      ${hint ? `<div class="hint">${escapeHtml(hint)}</div>` : `<div class="hint"></div>`}
    </div>
  `;
}

function renderCatalog(source) {
  const list = source === "official" ? CATALOG.official : CATALOG.peer;
  const title = source === "official" ? "Official" : "Peer";
  const hint = source === "official" ? "New & certified inventory" : "Community-sourced pieces";

  $("#view").innerHTML = `
    ${pageTitle(`${title} Catalog`, hint)}
    <div class="grid">
      ${list
        .map((p) => {
          const pricing = `Week ${formatMoney(p.weekPrice)} • Month ${formatMoney(p.monthPrice)}`;
          const dims = `${p.dimsCm.l}×${p.dimsCm.w}×${p.dimsCm.h} cm`;
          const detailRoute = source === "official" ? `#/official/${p.id}` : `#/peer/${p.id}`;
          return `
            <a class="card" href="${detailRoute}" aria-label="Open ${escapeHtml(p.name)}">
              <div class="cardMedia">
                <div class="badge">${escapeHtml(source.toUpperCase())}</div>
              </div>
              <div class="cardBody">
                <div class="cardName">${escapeHtml(p.name)}</div>
                <div class="cardMeta">
                  <span class="metaChip">${escapeHtml(dims)}</span>
                  <span class="metaChip">${escapeHtml(pricing)}</span>
                </div>
                <div class="cardBottom">
                  <div class="cardPrice">From <strong>${formatMoney(Math.min(p.weekPrice, p.monthPrice))}</strong></div>
                  <span class="muted2">View</span>
                </div>
              </div>
            </a>
          `;
        })
        .join("")}
    </div>
  `;
}

function suggestedPlanForDays(days) {
  if (!Number.isFinite(days) || days <= 0) return "week";
  if (days >= 28) return "month";
  if (days >= 14) return "mix";
  return "week";
}

function buildPlans(product, days, pricing) {
  const weekDaily = product.weekPrice / 7;
  const monthDaily = product.monthPrice / 30;

  const d = clamp(days || 0, 0, 365);
  const weekCost = weekDaily * d;
  const monthCost = monthDaily * d;
  const best = Math.min(weekCost, monthCost);

  const mixCost = best * 1.02; // small premium to represent package constraints

  const planBase = [
    {
      id: "week",
      name: "Week",
      range: "1–13 days",
      explanation: `Best for short stays. Daily ≈ ${formatMoney(weekDaily)}.`,
      cost: weekCost,
    },
    {
      id: "mix",
      name: "Blend",
      range: "2–4 weeks",
      explanation: "A smooth middle option between weekly and monthly.",
      cost: mixCost,
    },
    {
      id: "month",
      name: "Month",
      range: "28+ days",
      explanation: `Best value for longer rentals. Daily ≈ ${formatMoney(monthDaily)}.`,
      cost: monthCost,
    },
  ];

  const recommended = suggestedPlanForDays(pricing?.days || 0);
  const active = planBase.find((x) => x.id === recommended)?.id || "week";
  return { plans: planBase, active };
}

function renderDetail(source, id) {
  const product = getProductById(id);
  if (!product) {
    $("#view").innerHTML = `${pageTitle("Not found")}<div class="muted">This item no longer exists.</div>`;
    return;
  }

  const today = new Date();
  const startDefault = new Date(today.getTime() + 24 * 60 * 60 * 1000);
  const endDefault = new Date(today.getTime() + 8 * 24 * 60 * 60 * 1000);
  const fmt = (d) => d.toISOString().slice(0, 10);

  const startISO = route().params.get("start") || fmt(startDefault);
  const endISO = route().params.get("end") || fmt(endDefault);
  const slot = route().params.get("slot") || "Morning (9–12)";
  const distanceKm = Number(route().params.get("km") || 12);

  const pricing = computeRental(product, startISO, endISO, distanceKm);
  const { plans, active } = buildPlans(product, pricing.days, pricing);

  const dims = product.dimsCm;
  const dimsText = `${dims.l} × ${dims.w} × ${dims.h} cm`;

  const buyNow = source === "official" && Number.isFinite(product.buyNowPrice);
  const rentalPriceLine = pricing.days > 0 ? formatMoney(pricing.total) : formatMoney(0);

  $("#view").innerHTML = `
    ${pageTitle(product.name, source === "official" ? "Official detail page" : "Peer detail page")}
    <div class="detailLayout">
      <section class="panel">
        <div class="panelHeader">
          <div>
            <div class="panelTitle">Info</div>
            <div class="muted2">${escapeHtml(source.toUpperCase())} • Dimensions ${escapeHtml(dimsText)}</div>
          </div>
          <div class="muted2">3D size ready</div>
        </div>
        <div class="panelBody">
          <div class="kvs">
            <div class="kv">
              <div class="kvLabel">Length</div>
              <div class="kvValue">${dims.l} cm</div>
            </div>
            <div class="kv">
              <div class="kvLabel">Width</div>
              <div class="kvValue">${dims.w} cm</div>
            </div>
            <div class="kv">
              <div class="kvLabel">Height</div>
              <div class="kvValue">${dims.h} cm</div>
            </div>
            <div class="kv">
              <div class="kvLabel">Condition</div>
              <div class="kvValue">${source === "official" ? "Official-grade" : "Refurbished"}</div>
            </div>
          </div>
          <div class="divider"></div>
          <div class="desc">${escapeHtml(product.description)}</div>

          <div class="timeline" id="timeline">
            <div class="timelineHead">
              <div>
                <div class="timelineTitle">Timeline / Pricing</div>
                <div class="timelineHint">Week vs Month unit price, auto-highlight by your dates.</div>
              </div>
              <div class="timelineHint">
                Selected: <span class="price">${pricing.days} days</span>
              </div>
            </div>
            <div class="plans" id="plans"></div>
            <div class="axis">
              <div class="timelineHint">Short</div>
              <div class="axisTrack" aria-label="Duration axis">
                <div class="axisFill" id="axisFill"></div>
                <div class="axisMarker" id="axisMarker" style="left:0%"></div>
              </div>
              <div class="timelineHint">Long</div>
            </div>
            <div class="axisLabels">
              <div>Week</div>
              <div>Blend</div>
              <div>Month</div>
            </div>
          </div>
        </div>
      </section>

      <aside class="panel">
        <div class="panelHeader">
          <div>
            <div class="panelTitle">Actions</div>
            <div class="muted2">Pick dates, schedule delivery, get exact price.</div>
          </div>
          <div class="muted2">${escapeHtml(rentalPriceLine)}</div>
        </div>
        <div class="panelBody">
          <div class="formRow">
            <div class="field">
              <div class="label">Start date</div>
              <input id="startDate" type="date" value="${escapeHtml(startISO)}" />
            </div>
            <div class="field">
              <div class="label">End date</div>
              <input id="endDate" type="date" value="${escapeHtml(endISO)}" />
            </div>
          </div>
          <div class="divider"></div>
          <div class="formRow">
            <div class="field">
              <div class="label">Delivery slot</div>
              <select id="slot">
                ${["Morning (9–12)", "Afternoon (12–17)", "Evening (17–20)"]
                  .map((s) => `<option ${s === slot ? "selected" : ""}>${escapeHtml(s)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <div class="label">Distance (km)</div>
              <select id="km">
                ${[5, 8, 12, 18, 25, 35]
                  .map((n) => `<option value="${n}" ${n === distanceKm ? "selected" : ""}>${n} km</option>`)
                  .join("")}
              </select>
            </div>
          </div>

          <div class="divider"></div>
          <div class="summaryBox" aria-label="Price breakdown">
            <div class="summaryLine"><span>Rent</span><strong class="price">${formatMoney(pricing.rent)}</strong></div>
            <div class="summaryLine"><span>Insurance</span><strong class="price">${formatMoney(pricing.insurance)}</strong></div>
            <div class="summaryLine"><span>Transport</span><strong class="price">${formatMoney(pricing.transport)}</strong></div>
            <div class="divider"></div>
            <div class="summaryLine"><span>Total</span><strong class="price">${formatMoney(pricing.total)}</strong></div>
            <div class="muted2" style="font-size:12px">
              Rate mode: <span class="price">${pricing.rateMode.toUpperCase()}</span>
              • Week daily ≈ ${formatMoney(pricing.weekDaily)} • Month daily ≈ ${formatMoney(pricing.monthDaily)}
            </div>
          </div>

          <div class="divider"></div>
          <div class="formRow" style="justify-content:space-between">
            <button id="reserve" class="btn btnPrimary" type="button">Reserve delivery</button>
            ${buyNow ? `<button id="buyNow" class="btn" type="button">Buy now (${formatMoney(product.buyNowPrice)})</button>` : ""}
          </div>

          <div class="stickyAction">
            <div class="stickyActionInner">
              <div class="stickyLeft">
                <div class="muted2">Ready?</div>
                <div><strong>Add to cart</strong> to lock your selection.</div>
              </div>
              <div class="stickyRight">
                <button id="addToCart" class="btn btnPrimary" type="button">Add to cart</button>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  `;

  // Timeline / Pricing rendering + syncing
  const plansRoot = $("#plans");
  const planState = { activeId: active };
  const axisMarker = $("#axisMarker");
  const axisFill = $("#axisFill");

  const durationPct = clamp((pricing.days || 0) / 45, 0, 1); // 0..45 days maps to axis
  axisMarker.style.left = `${durationPct * 92}%`;
  axisFill.style.width = `${durationPct * 100}%`;

  function renderPlans() {
    plansRoot.innerHTML = plans
      .map((pl) => {
        const isActive = pl.id === planState.activeId;
        return `
          <div class="plan ${isActive ? "planActive" : ""}" role="button" tabindex="0" data-plan="${pl.id}">
            <div class="planTop">
              <div class="planName">${escapeHtml(pl.name)}</div>
              <div class="planRange">${escapeHtml(pl.range)}</div>
            </div>
            <div class="planPrice">Selected duration price: <strong>${formatMoney(pl.cost)}</strong></div>
            <div class="muted2" style="font-size:12px;margin-top:6px">${escapeHtml(pl.explanation)}</div>
          </div>
        `;
      })
      .join("");
  }
  renderPlans();

  function setPlan(id) {
    planState.activeId = id;
    renderPlans();
    // Sync axis marker to plan "coordinate"
    const pctByPlan = { week: 0.18, mix: 0.52, month: 0.84 };
    const pct = pctByPlan[id] ?? durationPct;
    axisMarker.style.left = `${pct * 92}%`;
    axisFill.style.width = `${pct * 100}%`;
  }

  plansRoot.addEventListener("click", (e) => {
    const el = e.target.closest("[data-plan]");
    if (!el) return;
    setPlan(el.getAttribute("data-plan"));
  });
  plansRoot.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = e.target.closest("[data-plan]");
    if (!el) return;
    e.preventDefault();
    setPlan(el.getAttribute("data-plan"));
  });

  // Form interactions
  const syncToUrl = () => {
    const start = $("#startDate").value;
    const end = $("#endDate").value;
    const slotVal = $("#slot").value;
    const kmVal = $("#km").value;
    const qs = new URLSearchParams({ start, end, slot: slotVal, km: kmVal }).toString();
    const base = source === "official" ? `#/official/${product.id}` : `#/peer/${product.id}`;
    location.hash = `${base}?${qs}`;
  };

  $("#startDate").addEventListener("change", syncToUrl);
  $("#endDate").addEventListener("change", syncToUrl);
  $("#slot").addEventListener("change", syncToUrl);
  $("#km").addEventListener("change", syncToUrl);

  $("#reserve").addEventListener("click", () => {
    const start = $("#startDate").value;
    const end = $("#endDate").value;
    const slotVal = $("#slot").value;
    const kmVal = Number($("#km").value);
    const pr = computeRental(product, start, end, kmVal);
    const note = `${start} → ${end}, ${slotVal}`;
    Cart.add({
      kind: "rental",
      source,
      productId: product.id,
      name: product.name,
      price: pr.total,
      note,
    });
    openSheet();
  });

  const buyNowBtn = $("#buyNow");
  if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
      Cart.add({
        kind: "purchase",
        source,
        productId: product.id,
        name: product.name,
        price: product.buyNowPrice,
        note: "Direct purchase",
      });
      openSheet();
    });
  }

  $("#addToCart").addEventListener("click", () => {
    const start = $("#startDate").value;
    const end = $("#endDate").value;
    const slotVal = $("#slot").value;
    const kmVal = Number($("#km").value);
    const pr = computeRental(product, start, end, kmVal);
    const note = `${start} → ${end}, ${slotVal}`;
    Cart.add({
      kind: "rental",
      source,
      productId: product.id,
      name: product.name,
      price: pr.total,
      note,
    });
    openSheet();
  });
}

function renderScenes() {
  const { params } = route();
  const sceneId = params.get("id") || SCENES[0].id;
  const scene = SCENES.find((s) => s.id === sceneId) || SCENES[0];

  const picks = scene.picks
    .map((pid) => getProductById(pid))
    .filter(Boolean)
    .map((p) => ({
      name: p.name,
      dim: `${p.dimsCm.l}×${p.dimsCm.w}×${p.dimsCm.h} cm`,
      source: p.source,
      href: p.source === "official" ? `#/official/${p.id}` : `#/peer/${p.id}`,
    }));

  $("#view").innerHTML = `
    ${pageTitle("Scenes", "Dark, zen-inspired styles with quick switching")}
    <div class="sceneLayout">
      <section class="panel">
        <div class="panelHeader">
          <div>
            <div class="panelTitle">Pieces that match this mood</div>
            <div class="muted2">Left side: individual items aligned to the selected scene.</div>
          </div>
          <div class="muted2">${escapeHtml(scene.name)}</div>
        </div>
        <div class="panelBody">
          <div class="sceneLeftGrid">
            ${picks
              .map(
                (p) => `
                  <a class="sceneTile" href="${p.href}">
                    <div class="sceneTileName">${escapeHtml(p.name)}</div>
                    <div class="sceneTileDim">${escapeHtml(p.dim)}</div>
                    <div class="muted2" style="font-size:12px">${escapeHtml(p.source.toUpperCase())}</div>
                  </a>
                `
              )
              .join("")}
          </div>
        </div>
      </section>
      <aside class="sceneRightHero">
        <div class="sceneRightHeroInner">
          <div class="sceneName">${escapeHtml(scene.name)}</div>
          <div class="sceneDesc">${escapeHtml(scene.tagline)}</div>
          <div class="sceneChips">
            ${scene.chips.map((c) => `<span class="chip" role="note">${escapeHtml(c)}</span>`).join("")}
          </div>
          <div class="divider"></div>
          <div class="muted2" style="font-size:12px">Quick switch</div>
          <div class="sceneChips" id="sceneSwitch">
            ${SCENES.map(
              (s) => `
                <button class="chip ${s.id === scene.id ? "chipActive" : ""}" type="button" data-scene="${s.id}">
                  ${escapeHtml(s.name)}
                </button>
              `
            ).join("")}
          </div>
        </div>
      </aside>
    </div>
  `;

  $("#sceneSwitch").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-scene]");
    if (!btn) return;
    const id = btn.getAttribute("data-scene");
    location.hash = `#/scenes?id=${encodeURIComponent(id)}`;
  });
}

function renderRoutes() {
  const items = Cart.get();
  const latest = items[0];
  const date = latest?.note?.split(",")[0] || "Next available";
  const title = latest?.name || "ARC 2-Seat Sofa (Official)";
  const price = latest?.price || 168.4;

  const steps = [
    { t: "Warehouse sorting", d: "Scanning, packing protection, route assignment." },
    { t: "City transfer", d: "Loaded onto a shared low-emission van route." },
    { t: "Last-mile scheduling", d: "Driver confirms your delivery time window." },
    { t: "Delivered & installed", d: "Placed, leveled, packaging reclaimed for reuse." },
  ];

  // Simulated progress based on time
  const phase = clamp(Math.floor((Date.now() / 1000 / 8) % (steps.length + 1)), 0, steps.length);

  $("#view").innerHTML = `
    ${pageTitle("Routes", "Order summary + simulated logistics timeline")}
    <div class="routesLayout">
      <div class="orderSummary">
        <div style="display:flex;gap:12px;align-items:center">
          <div class="preview" aria-hidden="true"></div>
          <div class="orderMeta">
            <div class="orderTitle">${escapeHtml(title)}</div>
            <div class="orderSmall">${escapeHtml(date)}</div>
          </div>
        </div>
        <div class="price">${formatMoney(price)}</div>
      </div>
      <section class="panel">
        <div class="panelHeader">
          <div>
            <div class="panelTitle">Logistics track</div>
            <div class="muted2">This is a simulation to preview the experience.</div>
          </div>
          <button id="advanceRoute" class="btn btnGhost" type="button">Advance</button>
        </div>
        <div class="panelBody">
          <div class="routeTimeline" id="routeTimeline"></div>
        </div>
      </section>
    </div>
  `;

  let localPhase = phase;
  const render = () => {
    $("#routeTimeline").innerHTML = steps
      .map((s, idx) => {
        const active = idx < localPhase;
        return `
          <div class="routeStep">
            <div class="dot ${active ? "dotActive" : ""}" aria-hidden="true"></div>
            <div>
              <div class="stepTitle">${escapeHtml(s.t)}</div>
              <div class="stepDesc">${escapeHtml(s.d)}</div>
            </div>
            <div class="muted2" style="font-size:12px">${active ? "Done" : idx === localPhase ? "In progress" : "Queued"}</div>
          </div>
        `;
      })
      .join("");
  };
  render();

  $("#advanceRoute").addEventListener("click", () => {
    localPhase = clamp(localPhase + 1, 0, steps.length);
    render();
  });
}

function renderBusiness() {
  const { params } = route();
  const tab = params.get("tab") || "using";
  const tabs = [
    { id: "using", name: "Using now" },
    { id: "providing", name: "Providing" },
  ];

  const using = [
    { t: "Active rental", d: "You are currently renting 2 items. Delivery is scheduled." },
    { t: "Insurance", d: "Coverage enabled for damage and loss during the rental window." },
    { t: "Shared routes", d: "You opted into consolidated delivery to reduce transport emissions." },
  ];
  const providing = [
    { t: "Offer items", d: "List furniture for others to rent. Set availability and pickup options." },
    { t: "Transport help", d: "Join a route as a helper and earn Credits for successful drop-offs." },
    { t: "Quality checks", d: "Upload photos and measurements for faster approval." },
  ];

  const list = tab === "providing" ? providing : using;

  $("#view").innerHTML = `
    ${pageTitle("Current business", "Two-level board: services you use vs provide")}
    <div class="panel">
      <div class="panelHeader">
        <div>
          <div class="panelTitle">Board</div>
          <div class="muted2">Choose a layer.</div>
        </div>
        <div class="tabs" id="bizTabs">
          ${tabs
            .map(
              (t) => `
                <button class="tab ${t.id === tab ? "tabActive" : ""}" type="button" data-tab="${t.id}">
                  ${escapeHtml(t.name)}
                </button>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="panelBody">
        <div class="list">
          ${list
            .map(
              (x) => `
                <div class="row">
                  <div>
                    <div class="rowTitle">${escapeHtml(x.t)}</div>
                    <div class="rowSub">${escapeHtml(x.d)}</div>
                  </div>
                  <div class="muted2" style="font-size:12px">${tab === "providing" ? "Earn" : "Active"}</div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  $("#bizTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tab]");
    if (!btn) return;
    const id = btn.getAttribute("data-tab");
    location.hash = `#/business?tab=${encodeURIComponent(id)}`;
  });
}

function renderLedger() {
  const ledger = Ledger.get();
  const credit = Number(ledger.credit || 0);
  const assets = Array.isArray(ledger.assets) ? ledger.assets : [];
  const contributions = Array.isArray(ledger.contributions) ? ledger.contributions : [];

  $("#view").innerHTML = `
    ${pageTitle("My assets (Ledger)", "Three-level: balance, assets, contributions")}
    <div class="panel">
      <div class="panelHeader">
        <div class="panelTitle">Wallet</div>
        <button id="earnCredit" class="btn btnPrimary" type="button">Simulate reward +10</button>
      </div>
      <div class="panelBody">
        <div class="ledgerTop">
          <div>
            <div class="muted2">Credit balance</div>
            <div class="ledgerBalance">${formatMoney(credit)}</div>
          </div>
          <div class="muted2" style="text-align:right;font-size:12px">
            Credits are earned by donating items or helping deliveries.
          </div>
        </div>
        <div class="divider"></div>
        <div class="panelTitle">Assets</div>
        <div class="muted2" style="font-size:12px;margin-top:6px">Your current owned furniture list.</div>
        <div class="divider"></div>
        <div class="list">
          ${assets
            .map(
              (name) => `
                <div class="row">
                  <div>
                    <div class="rowTitle">${escapeHtml(name)}</div>
                    <div class="rowSub">Owned • Available for peer rentals</div>
                  </div>
                  <div class="muted2" style="font-size:12px">Asset</div>
                </div>
              `
            )
            .join("")}
        </div>
        <div class="divider"></div>
        <div class="panelTitle">Contribution credits</div>
        <div class="muted2" style="font-size:12px;margin-top:6px">Rewards earned from donations and transport help.</div>
        <div class="divider"></div>
        <div class="list">
          ${contributions
            .map(
              (c) => `
                <div class="row">
                  <div>
                    <div class="rowTitle">${escapeHtml(c.title || "Reward")}</div>
                    <div class="rowSub">${escapeHtml(c.at || "")}</div>
                  </div>
                  <div class="price">${formatMoney(c.credit || 0)}</div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  $("#earnCredit").addEventListener("click", () => {
    const l = Ledger.get();
    const next = {
      ...l,
      credit: Number(l.credit || 0) + 10,
      contributions: [
        { title: "Helped: delivery assist", credit: +10, at: new Date().toISOString().slice(0, 10) },
        ...(Array.isArray(l.contributions) ? l.contributions : []),
      ],
    };
    Ledger.set(next);
    renderLedger();
  });
}

function render() {
  const { path } = route();

  // Match routes
  const mPeer = path.match(/^\/peer\/(.+)$/);
  const mOfficial = path.match(/^\/official\/(.+)$/);

  if (path === "/peer") {
    setActiveNav("/peer");
    renderCatalog("peer");
    return;
  }
  if (path === "/official") {
    setActiveNav("/official");
    renderCatalog("official");
    return;
  }
  if (mPeer) {
    setActiveNav("/peer");
    renderDetail("peer", decodeURIComponent(mPeer[1]));
    return;
  }
  if (mOfficial) {
    setActiveNav("/official");
    renderDetail("official", decodeURIComponent(mOfficial[1]));
    return;
  }
  if (path === "/scenes") {
    setActiveNav("/scenes");
    renderScenes();
    return;
  }
  if (path === "/routes") {
    setActiveNav("/routes");
    renderRoutes();
    return;
  }
  if (path === "/business") {
    setActiveNav("/business");
    renderBusiness();
    return;
  }
  if (path === "/ledger") {
    setActiveNav("/ledger");
    renderLedger();
    return;
  }

  setActiveNav("/peer");
  location.hash = "#/peer";
}

// Cart UI events
$("#cartButton").addEventListener("click", openSheet);
$("#sheetBackdrop").addEventListener("click", closeSheet);
$("#sheetClose").addEventListener("click", closeSheet);
$("#clearCart").addEventListener("click", () => {
  Cart.clear();
  renderSheetBody();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSheet();
});

window.addEventListener("hashchange", () => {
  render();
});

renderCartBadge();
render();

