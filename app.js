import { CATALOG as INITIAL_CATALOG } from '/catalog.js?v=20261221';

export function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeUrl(url) {
  if (!url) return '';
  const u = String(url).trim();
  if (/^(https?:\/\/|\/|data:image\/svg\+xml)/i.test(u)) return escapeHTML(u);
  return '';
}

export function getCategoryFallbackSvg(category) {
  const strokeColor = '%2371717A';
  let inner = '<path d="M8 2h8v4l-2 3v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9L6 6V2z"/>';
  if (category === 'cervezas') {
    inner = '<rect x="6" y="3" width="12" height="18" rx="3"/><line x1="6" y1="8" x2="18" y2="8"/><line x1="6" y1="16" x2="18" y2="16"/>';
  } else if (category === 'otros') {
    inner = '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>';
  }
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

export function getProductImageUrl(product) {
  const url = product.imageUrl || '';
  const isCondonItem = /today|condon|preservativo/i.test(product.name || '') || product.id === 'today-173';
  // Si no es Today/condón pero tiene asignado el código de barra 7702049000432 (error de ERP), usar fallback limpio
  if (url.includes('7702049000432') && !isCondonItem) {
    return getCategoryFallbackSvg(product.category);
  }
  return sanitizeUrl(url) || getCategoryFallbackSvg(product.category);
}

const DELIVERY_FEE = 0;
let catalogData = INITIAL_CATALOG.map((item) => ({ ...item, stock: item.stock ?? 24, active: true }));

// JSON-LD de catálogo en <head> para motores SEO / GEO / AIO
const ldScript = document.createElement('script');
ldScript.type = 'application/ld+json';
function updateCatalogJsonLd() {
  ldScript.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catálogo Mucadele Licores Santa Marta',
    itemListElement: catalogData.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Product',
        sku: item.id,
        name: item.name,
        image: item.imageUrl,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'COP',
          price: item.price,
          availability: 'https://schema.org/InStock',
        },
      },
    })),
  });
}
updateCatalogJsonLd();
document.head.appendChild(ldScript);

let cart = [];
let activeCategory = 'todos';
let activeSort = 'featured';
let searchQuery = '';
let orderMode = 'delivery'; // 'delivery' | 'pickup'

const formatCOP = (value) => `$${Number(value || 0).toLocaleString('es-CO')}`;

const productGrid = document.getElementById('product-grid');
const primaryThumbDock = document.getElementById('primary-thumb-dock') || document.querySelector('.thumb-dock');
const primaryThumbCta = document.getElementById('primary-thumb-cta');
const ctaMainText = document.getElementById('cta-main-text');
const ctaPriceBadge = document.getElementById('cta-price-badge');

const categoryTriggerBtn = document.getElementById('category-trigger-btn');
const categoryTriggerLabel = document.getElementById('category-trigger-label');
const categoryPopover = document.getElementById('category-popover');
const categoryMenuList = document.getElementById('category-menu-list');
const sortSelect = document.getElementById('sort-select');

const CATEGORY_LABELS = {
  todos: 'Todas las categorías',
  whisky: 'Whisky',
  'aguardiente-ron': 'Guaro y Ron',
  cervezas: 'Cervezas y Sixpacks',
  combos: 'Combos',
  otros: 'Otros y Pasantes',
};

const CATEGORY_ORDER = ['whisky', 'aguardiente-ron', 'cervezas', 'combos', 'otros'];

function getCategoryLabel(key) {
  if (CATEGORY_LABELS[key]) return CATEGORY_LABELS[key];
  return String(key || 'Otros')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function renderCategoryMenu() {
  if (!categoryMenuList) return;

  const pool = catalogData.filter((item) => Number(item.stock ?? 0) > 0);

  const counts = new Map();
  for (const item of pool) {
    const cat = item.category || 'otros';
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }

  // Ordenar categorías conocidas primero y luego cualquier otra categoría presente con disponibilidad
  const availableCats = Array.from(counts.keys())
    .filter((cat) => (counts.get(cat) || 0) > 0)
    .sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a);
      const ib = CATEGORY_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });

  // Si la categoría activa se quedó sin disponibilidad, volver a 'todos'
  if (activeCategory !== 'todos' && !availableCats.includes(activeCategory)) {
    activeCategory = 'todos';
  }

  const options = [
    { key: 'todos', label: 'Todo disponible', count: pool.length },
    ...availableCats.map((cat) => ({
      key: cat,
      label: getCategoryLabel(cat),
      count: counts.get(cat) || 0,
    })),
  ];

  categoryMenuList.innerHTML = options
    .map(
      (opt) => `
      <button
        type="button"
        class="category-option"
        role="menuitemradio"
        aria-checked="${activeCategory === opt.key ? 'true' : 'false'}"
        data-category="${escapeHTML(opt.key)}"
      >
        <span class="category-option-name">${escapeHTML(opt.label)}</span>
        <span class="category-option-count">${opt.count}</span>
      </button>
    `
    )
    .join('');

  if (categoryTriggerLabel) {
    categoryTriggerLabel.textContent =
      activeCategory === 'todos' ? 'Categorías' : getCategoryLabel(activeCategory);
  }
  if (categoryTriggerBtn) {
    categoryTriggerBtn.classList.toggle('is-filtered', activeCategory !== 'todos');
  }
}

const cartDialog = document.getElementById('cart-dialog');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartHeadCount = document.getElementById('cart-head-count');
const summaryTotal = document.getElementById('summary-total');
const payBtnAmount = document.getElementById('pay-btn-amount');
const submitOrderLabel = document.getElementById('submit-order-label');
const checkoutForm = document.getElementById('checkout-form');
const submitOrderBtn = document.getElementById('submit-order-btn');
const deliveryAddressWrap = document.getElementById('delivery-address-wrap');
const pickupInfoWrap = document.getElementById('pickup-info-wrap');
const customerAddressInput = document.getElementById('customer-address');
const customerDocInput = document.getElementById('customer-doc');
const paymentMethodSelect = document.getElementById('payment-method');
const cashChangeWrap = document.getElementById('cash-change-wrap');
const cashQuickChips = document.getElementById('cash-quick-chips');
const cashTenderedInput = document.getElementById('cash-tendered');
const cashChangeHint = document.getElementById('cash-change-hint');

const ageGateDialog = document.getElementById('age-gate-dialog');
const ageGateForm = document.getElementById('age-gate-form');
const ageGateDocInput = document.getElementById('age-gate-doc');
const ageGateError = document.getElementById('age-gate-error');

const AGE_DOC_STORAGE_KEY = 'mucadele_buyer_cc';

function normalizeDocNumber(val) {
  return String(val || '').replace(/\D/g, '').slice(0, 12);
}

function isValidColombianDoc(val) {
  const clean = normalizeDocNumber(val);
  return clean.length >= 6 && clean.length <= 12;
}

function initBuyerAgeGate() {
  let savedDoc = '';
  try {
    savedDoc = normalizeDocNumber(localStorage.getItem(AGE_DOC_STORAGE_KEY) || '');
  } catch {}

  if (isValidColombianDoc(savedDoc)) {
    if (customerDocInput && !customerDocInput.value) customerDocInput.value = savedDoc;
  } else if (ageGateDialog) {
    try {
      ageGateDialog.showModal();
    } catch {}
  }

  if (ageGateDocInput) {
    ageGateDocInput.addEventListener('input', () => {
      ageGateDocInput.value = normalizeDocNumber(ageGateDocInput.value);
      if (ageGateError) ageGateError.hidden = true;
    });
  }

  if (customerDocInput) {
    customerDocInput.addEventListener('input', () => {
      customerDocInput.value = normalizeDocNumber(customerDocInput.value);
    });
  }

  if (ageGateDialog) {
    ageGateDialog.addEventListener('cancel', (e) => e.preventDefault());
  }

  if (ageGateForm) {
    ageGateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const doc = normalizeDocNumber(ageGateDocInput?.value || '');
      if (!isValidColombianDoc(doc)) {
        if (ageGateError) {
          ageGateError.textContent = 'Ingresa un número de cédula válido (entre 6 y 12 dígitos).';
          ageGateError.hidden = false;
        }
        ageGateDocInput?.focus();
        return;
      }
      try {
        localStorage.setItem(AGE_DOC_STORAGE_KEY, doc);
      } catch {}
      if (customerDocInput) customerDocInput.value = doc;
      ageGateDialog?.close();
    });
  }
}

let cashTenderedAmount = null; // null => pago exacto

function getSuggestedCashBills(total) {
  const t = Number(total || 0);
  if (t <= 0) return [];
  const candidates = new Set();
  const standardBills = [10000, 20000, 50000, 100000, 150000, 200000, 250000, 300000, 400000, 500000];
  for (const b of standardBills) {
    if (b > t) candidates.add(b);
  }
  const next10k = Math.ceil((t + 1) / 10000) * 10000;
  const next50k = Math.ceil((t + 1) / 50000) * 50000;
  const next100k = Math.ceil((t + 1) / 100000) * 100000;
  if (next10k > t) candidates.add(next10k);
  if (next50k > t) candidates.add(next50k);
  if (next100k > t) candidates.add(next100k);
  return Array.from(candidates)
    .sort((a, b) => a - b)
    .slice(0, 3);
}

function updateCashChangeUI(total) {
  if (!cashChangeWrap || !paymentMethodSelect) return;
  const isCash = paymentMethodSelect.value === 'efectivo';
  cashChangeWrap.hidden = !isCash;
  if (!isCash) return;

  const t = Number(total || 0);
  const bills = getSuggestedCashBills(t);

  if (cashQuickChips) {
    const isExactSelected = cashTenderedAmount === null;
    cashQuickChips.innerHTML = [
      `<button type="button" class="cash-chip" data-cash-amount="exact" aria-pressed="${isExactSelected ? 'true' : 'false'}">Exacto</button>`,
      ...bills.map(
        (b) =>
          `<button type="button" class="cash-chip" data-cash-amount="${b}" aria-pressed="${cashTenderedAmount === b ? 'true' : 'false'}">${formatCOP(b)}</button>`
      ),
    ].join('');
  }

  if (cashChangeHint) {
    cashChangeHint.classList.remove('is-error', 'is-ok');
    if (cashTenderedAmount === null || cashTenderedAmount === t) {
      cashChangeHint.textContent = 'Pago exacto (sin vueltos)';
    } else if (cashTenderedAmount < t) {
      cashChangeHint.textContent = `Faltan ${formatCOP(t - cashTenderedAmount)}`;
      cashChangeHint.classList.add('is-error');
    } else {
      cashChangeHint.textContent = `Vueltos: ${formatCOP(cashTenderedAmount - t)}`;
      cashChangeHint.classList.add('is-ok');
    }
  }
}

const trackingDialog = document.getElementById('tracking-dialog');
const closeTrackingBtn = document.getElementById('close-tracking-btn');
const trackingDialogContent = document.getElementById('tracking-dialog-content');

function registerDialogLightDismissFallback(dialogEl) {
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialogEl.addEventListener('click', (event) => {
      if (event.target !== dialogEl) return;
      const rect = dialogEl.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialogEl.close();
    });
  }
}

registerDialogLightDismissFallback(cartDialog);
registerDialogLightDismissFallback(trackingDialog);

async function syncLiveCatalog() {
  try {
    const resp = await fetch('/api/catalog');
    if (!resp.ok) return;
    const data = await resp.json();
    if (data.ok && Array.isArray(data.products)) {
      catalogData = data.products;
      updateCatalogJsonLd();
      // Sincronizar precios y stock de productos que ya estén en el carrito
      cart = cart
        .map((cItem) => {
          const fresh = catalogData.find((p) => p.id === cItem.id);
          if (!fresh || fresh.stock <= 0) return null;
          return {
            ...fresh,
            quantity: Math.min(cItem.quantity, fresh.stock),
          };
        })
        .filter(Boolean);
      renderCategoryMenu();
      renderCatalog();
      updateCartUI();
    }
  } catch {
    // Mantiene el catálogo inicial si está sin conexión
  }
}

function getCartQty(productId) {
  const found = cart.find((item) => item.id === productId);
  return found ? found.quantity : 0;
}

function changeQuantity(productId, delta) {
  const product = catalogData.find((p) => p.id === productId);
  if (!product) return;
  const maxStock = Number(product.stock ?? 99);
  if (maxStock <= 0 && delta > 0) return;

  const idx = cart.findIndex((item) => item.id === productId);
  if (idx === -1 && delta > 0) {
    cart.push({ ...product, quantity: 1 });
  } else if (idx !== -1) {
    const nextQty = cart[idx].quantity + delta;
    if (delta > 0 && nextQty > maxStock) {
      return;
    }
    cart[idx].quantity = nextQty;
    if (cart[idx].quantity <= 0) {
      cart.splice(idx, 1);
    }
  }
  renderCatalog();
  updateCartUI();
}

function normalizeSearchText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const QUERY_SYNONYMS = {
  buchanan: ['buchana', 'buchanans'],
  buchanans: ['buchana', 'buchanan'],
  buchanna: ['buchana', 'buchanan'],
  light: ['ligth', 'litgh'],
  ligth: ['light'],
  chivas: ['chiva'],
  ballantines: ['balantine', 'ballantine'],
  ballantine: ['balantine'],
  smirnoff: ['smirnoof'],
  volt: ['votl'],
  lucky: ['luky'],
  something: ['somethin'],
  reposado: ['reposao'],
  media: ['375', '375ml'],
  litro: ['1000', '1000ml', '1l'],
  garrafa: ['1.75', '1750', '2000'],
  cerveza: ['cervezas', 'pola', 'birra'],
  cervezas: ['cerveza', 'pola', 'birra'],
  pola: ['cerveza', 'cervezas'],
  polas: ['cerveza', 'cervezas'],
  birra: ['cerveza', 'cervezas'],
  whiskey: ['whisky'],
  wisky: ['whisky'],
  guaro: ['aguardiente', 'antioqueno', 'amarillo'],
  aguardiente: ['guaro', 'antioqueno', 'amarillo'],
  vape: ['vaper', 'vapeador'],
  vaper: ['vape', 'vapeador'],
  cigarro: ['cigarrillo', 'cigarrillos'],
  cigarrillo: ['cigarrillos', 'luky', 'roman', 'marlboro'],
  gaseosa: ['coca', 'cocacola', 'sprite', 'kola', 'soda', 'bretana'],
  pasante: ['gaseosa', 'soda', 'bretana', 'agua', 'jugo', 'energizante', 'hielo'],
  energizante: ['monster', 'speed', 'votl', 'red bull', 'vive'],
  mecato: ['dorito', 'margarita', 'chicharron', 'mani', 'manimoto'],
  condon: ['condones', 'today', 'hawaii', 'preservativo'],
  preservativo: ['condon', 'condones', 'today', 'hawaii'],
};

function buildProductSearchIndex(product) {
  const parts = [
    product.name || '',
    product.presentation || '',
    product.category || '',
    getCategoryLabel(product.category || ''),
  ];
  const n = normalizeSearchText(product.name || '');

  if (product.category === 'cervezas') {
    parts.push('cerveza cervezas pola polas birra fria frias sixpack six pack paca lata botella');
  } else if (product.category === 'whisky') {
    parts.push('whisky whiskey wisky whiskies escoces trago botella');
  } else if (product.category === 'aguardiente-ron') {
    if (/(antioqu|amarillo|aguardiente|cristal|real)/.test(n)) {
      parts.push('aguardiente guaro tapa trago');
    }
    if (/(ron|caldas|medellin|bacardi|santero|cana|havana|zacapa)/.test(n)) {
      parts.push('ron rones anejo trago');
    }
  } else if (product.category === 'combos') {
    parts.push('combo combos promo promocion pack');
  }

  if (/(coca|sprite|kola|soda|bretana|ginger|tonic)/.test(n)) parts.push('gaseosa refresco pasante mezclador');
  if (/(monster|speed|votl|volt|red bull)/.test(n)) parts.push('energizante pasante');
  if (/(agua|sporade|gatorade|hidratante|electrolit|hatsu|jugo|hit)/.test(n)) parts.push('bebida hidratante pasante');
  if (/(vaper|vape|vuse|puff|escencia)/.test(n)) parts.push('vaper vape vapeador cigarrillo electronico');
  if (/(cigarrillo|luky|roman|marlboro)/.test(n)) parts.push('cigarrillo cigarro tabaco');
  if (/(vino|merlot|cabernet|cavernet|rosaleda|gato negro|chenet|huerta)/.test(n)) parts.push('vino vinos tinto');
  if (/(tequila|cuervo|patron|casador|don julio)/.test(n)) parts.push('tequila');
  if (/(vodka|smirnof|absolut)/.test(n)) parts.push('vodka');
  if (/(gin|ginebra|tanqueray|beefeater|hendrick|bombay)/.test(n)) parts.push('ginebra gin');
  if (/(dorito|margarita|chicharron|mani|trident|chicle)/.test(n)) parts.push('mecato snack pasabocas');
  if (/(today|hawaii|condon)/.test(n)) parts.push('condon condones preservativo');
  if (/(375|media)/.test(n)) parts.push('media 375');
  if (/(1000|litro)/.test(n)) parts.push('litro 1000');
  if (/(six|x6|fourpack)/.test(n)) parts.push('sixpack pack');
  if (/(x24|x30|paca|x12|x13)/.test(n)) parts.push('paca caja canasta');

  return normalizeSearchText(parts.join(' '));
}

function getSearchRelevance(product, rawQuery) {
  const qNorm = normalizeSearchText(rawQuery);
  if (!qNorm) return 1;
  const tokens = qNorm.split(' ').filter(Boolean);
  const nameNorm = normalizeSearchText(product.name || '');
  const fullIndex = buildProductSearchIndex(product);

  let score = 0;
  for (const token of tokens) {
    const variants = [token, ...(QUERY_SYNONYMS[token] || [])];
    const inName = variants.some((v) => nameNorm.includes(v));
    if (inName) {
      score += nameNorm.startsWith(token) ? 10 : 6;
      continue;
    }
    const inIndex = variants.some((v) => fullIndex.includes(v));
    if (inIndex) {
      score += 3;
      continue;
    }
    return 0;
  }
  return score;
}

function renderCatalog() {
  const q = searchQuery.trim();
  const filtered = catalogData
    .map((item) => {
      const stock = Number(item.stock ?? 0);
      if (stock <= 0) return null;
      const matchesCat = activeCategory === 'todos' || item.category === activeCategory;
      if (!matchesCat) return null;
      const relevance = q ? getSearchRelevance(item, q) : 1;
      if (relevance <= 0) return null;
      return { item, relevance };
    })
    .filter(Boolean);

  if (activeSort === 'price-asc') {
    filtered.sort((a, b) => Number(a.item.price || 0) - Number(b.item.price || 0));
  } else if (activeSort === 'price-desc') {
    filtered.sort((a, b) => Number(b.item.price || 0) - Number(a.item.price || 0));
  } else if (q) {
    filtered.sort((a, b) => b.relevance - a.relevance);
  }

  const visibleProducts = filtered.map((entry) => entry.item);

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1;color:var(--muted);text-align:center;padding:2rem 0;font-size:1.05rem;">${
      catalogData.length === 0
        ? 'Catálogo en actualización. Próximamente nuevos productos disponibles.'
        : 'Sin resultados para tu búsqueda.'
    }</p>`;
    return;
  }

  productGrid.innerHTML = visibleProducts
    .map((product) => {
      const qty = getCartQty(product.id);
      const stock = Number(product.stock ?? 24);
      const isOut = stock <= 0;

      let control = '';
      if (isOut) {
        control = `<button type="button" class="btn-add" disabled style="opacity:0.45;cursor:not-allowed;">Agotado</button>`;
      } else if (qty === 0) {
        control = `<button type="button" class="btn-add" data-step-id="${escapeHTML(product.id)}" data-delta="1">Agregar</button>`;
      } else {
        control = `
          <div class="stepper">
            <button type="button" class="step-btn" data-step-id="${escapeHTML(product.id)}" data-delta="-1" aria-label="Quitar">−</button>
            <span class="step-qty">${qty}</span>
            <button type="button" class="step-btn" data-step-id="${escapeHTML(product.id)}" data-delta="1" aria-label="Sumar" ${qty >= stock ? 'disabled style="opacity:0.35"' : ''}>+</button>
          </div>
        `;
      }

      const stockTag =
        stock > 0 && stock <= 5
          ? `<span style="font-size:0.74rem;font-weight:700;color:#D97706;display:block;margin-top:0.15rem;">¡Últimas ${stock} uds!</span>`
          : '';

      const cleanImgUrl = getProductImageUrl(product);

      return `
        <article class="card" style="${isOut ? 'opacity:0.65;' : ''}">
          <div>
            <div class="card-img-wrap">
              <img class="card-img" src="${cleanImgUrl}" alt="${escapeHTML(product.name)}" loading="lazy">
            </div>
            <p class="card-price">${formatCOP(product.price)}</p>
            <h2 class="card-title">${escapeHTML(product.name)}</h2>
            <p class="card-meta">${escapeHTML(product.presentation)}${stockTag}</p>
          </div>
          ${control}
        </article>
      `;
    })
    .join('');
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  // UX Móvil: ocultar el dock si el carrito está vacío para liberar 104px de pantalla
  if (count === 0) {
    if (primaryThumbDock) primaryThumbDock.classList.add('dock-hidden');
    ctaMainText.textContent = 'Ver pedido (0)';
    ctaPriceBadge.textContent = '$0';
  } else {
    if (primaryThumbDock) primaryThumbDock.classList.remove('dock-hidden');
    ctaMainText.textContent = `Ver pedido (${count})`;
    ctaPriceBadge.textContent = formatCOP(subtotal);
  }

  if (orderMode === 'pickup') {
    deliveryAddressWrap.hidden = true;
    customerAddressInput.required = false;
    pickupInfoWrap.hidden = false;
    submitOrderLabel.textContent = 'Confirmar retiro en local';
  } else {
    deliveryAddressWrap.hidden = false;
    customerAddressInput.required = true;
    pickupInfoWrap.hidden = true;
    submitOrderLabel.textContent = 'Confirmar pedido';
  }

  summaryTotal.textContent = formatCOP(total);
  payBtnAmount.textContent = formatCOP(total);
  updateCashChangeUI(total);
  if (cartHeadCount) {
    cartHeadCount.textContent = `${count} ${count === 1 ? 'producto' : 'productos'}`;
  }

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">No hay productos en tu pedido.</p>`;
    submitOrderBtn.disabled = true;
    return;
  }

  submitOrderBtn.disabled = false;
  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-row">
        <img class="cart-row-thumb" src="${getProductImageUrl(item)}" alt="${escapeHTML(item.name)}" loading="lazy">
        <div class="cart-row-info">
          <div class="cart-row-name">${escapeHTML(item.name)}</div>
          <div class="cart-row-price">${formatCOP(item.price * item.quantity)}</div>
        </div>
        <div class="stepper cart-row-stepper">
          <button type="button" class="step-btn" data-modal-step="${escapeHTML(item.id)}" data-delta="-1" aria-label="Quitar">−</button>
          <span class="step-qty">${item.quantity}</span>
          <button type="button" class="step-btn" data-modal-step="${escapeHTML(item.id)}" data-delta="1" aria-label="Sumar" ${item.quantity >= Number(item.stock ?? 99) ? 'disabled style="opacity:0.35"' : ''}>+</button>
        </div>
      </div>
    `
    )
    .join('');
}

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    orderMode = btn.getAttribute('data-order-mode');
    updateCartUI();
  });
});

productGrid.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-step-id]');
  if (!btn) return;
  changeQuantity(btn.getAttribute('data-step-id'), Number(btn.getAttribute('data-delta')));
});

cartItemsContainer.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-modal-step]');
  if (!btn) return;
  changeQuantity(btn.getAttribute('data-modal-step'), Number(btn.getAttribute('data-delta')));
});

if (categoryMenuList) {
  categoryMenuList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-category');
    renderCategoryMenu();
    renderCatalog();
    if (categoryPopover && typeof categoryPopover.hidePopover === 'function') {
      try {
        categoryPopover.hidePopover();
      } catch {}
    }
  });
}

// Fallback de posicionamiento del popover solo en navegadores sin CSS Anchor Positioning
if (categoryPopover && categoryTriggerBtn && !(window.CSS && CSS.supports('position-anchor', '--a'))) {
  categoryPopover.addEventListener('beforetoggle', (event) => {
    if (event.newState !== 'open') return;
    const rect = categoryTriggerBtn.getBoundingClientRect();
    categoryPopover.style.top = `${rect.bottom + 8}px`;
    categoryPopover.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - 272))}px`;
  });
}

document.getElementById('search-input').addEventListener('input', (event) => {
  searchQuery = event.target.value;
  renderCatalog();
});

if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    activeSort = sortSelect.value || 'featured';
    renderCatalog();
  });
}

if (paymentMethodSelect) {
  paymentMethodSelect.addEventListener('change', () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    updateCashChangeUI(total);
  });
}

if (cashQuickChips) {
  cashQuickChips.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-cash-amount]');
    if (!btn) return;
    const raw = btn.getAttribute('data-cash-amount');
    if (raw === 'exact') {
      cashTenderedAmount = null;
      if (cashTenderedInput) cashTenderedInput.value = '';
    } else {
      cashTenderedAmount = Number(raw);
      if (cashTenderedInput) cashTenderedInput.value = String(cashTenderedAmount);
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    updateCashChangeUI(total);
  });
}

if (cashTenderedInput) {
  cashTenderedInput.addEventListener('input', () => {
    const digits = cashTenderedInput.value.replace(/[^\d]/g, '');
    cashTenderedInput.value = digits;
    cashTenderedAmount = digits ? Number(digits) : null;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    updateCashChangeUI(total);
  });
}

primaryThumbCta.addEventListener('click', () => {
  if (cart.length === 0) return;
  updateCartUI();
  cartDialog.showModal();
});

closeCartBtn.addEventListener('click', () => cartDialog.close());
closeTrackingBtn.addEventListener('click', () => trackingDialog.close());

checkoutForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (cart.length === 0) return;

  const customerName = document.getElementById('customer-name').value.trim();
  const customerPhone = document.getElementById('customer-phone').value.trim();
  const customerDoc = normalizeDocNumber(customerDocInput?.value || '');
  if (!isValidColombianDoc(customerDoc)) {
    alert('Ingresa un número de cédula válido (+18, entre 6 y 12 dígitos) para completar tu pedido.');
    customerDocInput?.focus();
    return;
  }
  try {
    localStorage.setItem(AGE_DOC_STORAGE_KEY, customerDoc);
  } catch {}
  const customerAddress =
    orderMode === 'pickup'
      ? 'Retiro en Local · Calle 11 # 24-36'
      : document.getElementById('customer-address').value.trim();
  const paymentMethod = document.getElementById('payment-method').value;
  const currentTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let deliveryInstruction = '';
  let paymentDetails = null;
  if (paymentMethod === 'efectivo') {
    if (cashTenderedAmount !== null && cashTenderedAmount < currentTotal) {
      alert(`El monto en efectivo (${formatCOP(cashTenderedAmount)}) es menor al total del pedido (${formatCOP(currentTotal)}).`);
      cashTenderedInput?.focus();
      return;
    }
    if (cashTenderedAmount === null || cashTenderedAmount === currentTotal) {
      deliveryInstruction = 'Efectivo: pago exacto (sin vueltos)';
      paymentDetails = { cashExact: true, cashTendered: currentTotal, changeDue: 0 };
    } else {
      const changeDue = cashTenderedAmount - currentTotal;
      deliveryInstruction = `Efectivo: paga con ${formatCOP(cashTenderedAmount)} · Llevar vueltos: ${formatCOP(changeDue)}`;
      paymentDetails = { cashExact: false, cashTendered: cashTenderedAmount, changeDue };
    }
  } else if (paymentMethod === 'transferencia_breb') {
    deliveryInstruction = 'Pago por Transferencia / Bre-B';
  } else if (paymentMethod === 'datafono') {
    deliveryInstruction = 'Llevar datáfono';
  }

  submitOrderBtn.disabled = true;
  const prevHTML = submitOrderBtn.innerHTML;
  submitOrderBtn.innerHTML = '<span>Enviando pedido...</span>';

  try {
    const response = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderType: orderMode,
        customerName,
        customerPhone,
        customerDoc,
        ageConfirmed: true,
        customerAddress,
        paymentMethod,
        paymentDetails,
        deliveryInstruction,
        autoAssignDriver: orderMode === 'delivery',
        deliveryFee: orderMode === 'delivery' ? DELIVERY_FEE : 0,
        tips: 0,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          presentation: item.presentation,
          price: item.price,
          quantity: item.quantity,
        })),
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.ok) {
      throw new Error(data.error || 'Error registrando el pedido.');
    }

    cartDialog.close();

    if (orderMode === 'pickup') {
      trackingDialogContent.innerHTML = `
        <div style="display:grid;gap:1.1rem;">
          <div>
            <div style="font-size:0.9rem;color:var(--muted);font-weight:700;">CÓDIGO DE RETIRO EN LOCAL</div>
            <div style="font-size:1.65rem;font-weight:800;margin-top:0.2rem;color:var(--action);">${escapeHTML(data.orderNumber)}</div>
            <div style="font-size:1rem;color:var(--text);font-weight:700;margin-top:0.4rem;">
              Sin domicilio · Retiro en mostrador
            </div>
            <div style="font-size:0.95rem;color:var(--muted);margin-top:0.3rem;line-height:1.45;">
              Dirección: Calle 11 # 24-36, Comuna 3, Santa Marta<br>
              Total a pagar en caja: <strong style="color:var(--text);">${formatCOP(data.totalOrderCost)}</strong>
            </div>
          </div>
        </div>
      `;
    } else if (data.orderState === 'PENDING_PAYMENT') {
      const pInfo = data.paymentInfo || {};
      const keyNumber = pInfo.nequiNumber || pInfo.daviplataNumber || '301 515 3867';
      const cleanKey = String(keyNumber).replace(/\s+/g, '');
      const bankExtra = pInfo.bankAccountInfo
        ? `<div style="font-size:0.86rem;color:var(--muted);margin-top:0.3rem;">${escapeHTML(pInfo.bankAccountInfo)}</div>`
        : '';

      trackingDialogContent.innerHTML = `
        <div style="display:grid;gap:0.95rem;">
          <div>
            <div style="font-size:0.84rem;color:var(--warning);font-weight:800;letter-spacing:0.02em;">ESPERANDO TRANSFERENCIA / BRE-B</div>
            <div style="font-size:1.35rem;font-weight:800;margin-top:0.2rem;">Orden #${escapeHTML(data.orderNumber)}</div>
            <div style="font-size:0.92rem;color:var(--muted);margin-top:0.35rem;line-height:1.45;">
              Transfiere el valor exacto para despachar tu pedido de inmediato:
            </div>
          </div>
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:0.95rem;display:grid;gap:0.55rem;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span style="font-size:0.86rem;color:var(--muted);font-weight:600;">Valor a transferir</span>
              <strong style="font-size:1.25rem;color:var(--action);">${formatCOP(data.totalOrderCost)}</strong>
            </div>
            <div style="border-top:1px solid var(--border);padding-top:0.55rem;">
              <div style="font-size:0.8rem;color:var(--muted);font-weight:600;">Llave Bre-B / Nequi / Daviplata</div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-top:0.2rem;">
                <strong style="font-size:1.1rem;letter-spacing:0.02em;">${escapeHTML(keyNumber)}</strong>
                <button type="button" id="copy-breb-btn" class="cash-chip" data-copy-value="${escapeHTML(cleanKey)}">Copiar</button>
              </div>
              <div style="font-size:0.84rem;color:var(--text);font-weight:600;margin-top:0.2rem;">Titular: ${escapeHTML(pInfo.storeName || 'Mucadele Licores')}</div>
              ${bankExtra}
            </div>
          </div>
          <div style="font-size:0.86rem;color:var(--muted);line-height:1.45;">
            Destino: <strong style="color:var(--text);">${escapeHTML(data.customerAddress)}</strong><br>
            En cuanto verifiquemos tu pago en cuenta, asignamos el motorizado.
          </div>
        </div>
      `;

      const copyBtn = document.getElementById('copy-breb-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(copyBtn.getAttribute('data-copy-value') || cleanKey);
            copyBtn.textContent = 'Copiado ✓';
          } catch {}
        });
      }
    } else {
      const trackingUrl = sanitizeUrl(data.trackingLink);
      const instr = data.paymentDetails?.deliveryInstruction || '';
      trackingDialogContent.innerHTML = `
        <div style="display:grid;gap:1rem;">
          <div>
            <div style="font-size:0.84rem;color:var(--action);font-weight:800;">PEDIDO RECIBIDO EN MUCADELE</div>
            <div style="font-size:1.35rem;font-weight:800;margin-top:0.2rem;">Orden #${escapeHTML(data.orderNumber)}</div>
            <div style="font-size:0.94rem;color:var(--muted);margin-top:0.35rem;line-height:1.45;">
              Destino: <strong style="color:var(--text);">${escapeHTML(data.customerAddress)}</strong><br>
              Total a pagar: <strong style="color:var(--text);">${formatCOP(data.totalOrderCost)}</strong>
              ${instr ? `<br>${escapeHTML(instr)}` : ''}
            </div>
          </div>
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:0.8rem 0.95rem;font-size:0.88rem;color:var(--text);line-height:1.4;">
            Estamos validando tu pedido en caja para despachar al motorizado.
          </div>
          ${
            trackingUrl
              ? `<a href="${trackingUrl}" target="_blank" rel="noopener noreferrer" class="cta-primary" style="max-width:100%;text-decoration:none;justify-content:center;"><span>Ver ubicación del motorizado</span></a>`
              : ''
          }
        </div>
      `;
    }

    trackingDialog.showModal();
    cart = [];
    cashTenderedAmount = null;
    await syncLiveCatalog();
    renderCatalog();
    checkoutForm.reset();
    try {
      const savedDoc = normalizeDocNumber(localStorage.getItem(AGE_DOC_STORAGE_KEY) || '');
      if (customerDocInput && savedDoc) customerDocInput.value = savedDoc;
    } catch {}
    updateCartUI();
  } catch (err) {
    alert(err.message);
  } finally {
    submitOrderBtn.disabled = false;
    submitOrderBtn.innerHTML = prevHTML;
  }
});

initBuyerAgeGate();
renderCategoryMenu();
renderCatalog();
updateCartUI();
syncLiveCatalog();
