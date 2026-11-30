import { createProductMessage, createWhatsAppUrl } from "./whatsapp.js";

const productGrid = document.querySelector("#productGrid");
const productStatus = document.querySelector("#productStatus");
const orderDialog = document.querySelector("#orderDialog");
const orderForm = document.querySelector("#orderForm");
const orderSummary = document.querySelector("#orderSummary");
const orderQuantity = document.querySelector("#orderQuantity");
const orderTotal = document.querySelector("#orderTotal");
const fulfillmentNote = document.querySelector("#fulfillmentNote");
let selectedProduct = null;
const supportedUnits = new Set(["piece", "1kg"]);
const formatPrice = (price) => Number(price).toLocaleString("en-LK");
const getUnitLabel = (unit) => unit === "piece" ? "කෑල්ලකට" : "කිලෝග්‍රෑමයකට";

const fulfillmentNotes = {
  delivery: "බෙදාහැරීම කහවත්ත (Kahawatha), ගොඩකවෙල (Godakawela) සහ පැල්මඩුල්ල (Palmadulla) අවට ප්‍රදේශවලට පමණි. ලිපිනය WhatsApp කතාබහේදී එවන්න; එය මෙම පිටුවේ නොගබඩා කරයි.",
  pickup: "ලබාගැනීමේ ස්ථානය සහ වේලාව WhatsApp හරහා තහවුරු කරගන්න."
};

function openOrderDialog(product) {
  selectedProduct = product;
  orderForm.reset();
  orderQuantity.setCustomValidity("");
  orderSummary.textContent = `${product.name} — රු. ${formatPrice(product.price)} / ${getUnitLabel(product.unit)}`;
  updateOrderTotal();
  fulfillmentNote.textContent = "ක්‍රමය තෝරන්න. බෙදාහැරීම කහවත්ත (Kahawatha), ගොඩකවෙල (Godakawela) සහ පැල්මඩුල්ල (Palmadulla) අවට ප්‍රදේශවලට පමණි.";
  orderDialog.showModal();
  orderQuantity.focus();
}

orderForm.querySelectorAll("[data-close-order]").forEach((button) => {
  button.addEventListener("click", () => orderDialog.close());
});

orderForm.addEventListener("change", (event) => {
  if (event.target.name === "receivingMethod") {
    fulfillmentNote.textContent = fulfillmentNotes[event.target.value];
  }
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const quantity = Number(orderQuantity.value);
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    orderQuantity.setCustomValidity("1 හෝ ඊට වැඩි පූර්ණ සංඛ්‍යාවක් ඇතුළත් කරන්න.");
    orderQuantity.reportValidity();
    return;
  }
  orderQuantity.setCustomValidity("");
  const receivingMethod = orderForm.querySelector('input[name="receivingMethod"]:checked')?.value;
  if (!selectedProduct || !receivingMethod) {
    orderForm.reportValidity();
    return;
  }

  const total = selectedProduct.price * quantity;
  if (!Number.isFinite(total)) {
    orderQuantity.setCustomValidity("මුළු මිල ගණනය කළ නොහැක. කුඩා ප්‍රමාණයක් ඇතුළත් කරන්න.");
    orderQuantity.reportValidity();
    return;
  }

  const message = createProductMessage(selectedProduct, { quantity, receivingMethod });
  window.open(createWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  orderDialog.close();
});

orderQuantity.addEventListener("input", () => {
  orderQuantity.setCustomValidity("");
  updateOrderTotal();
});

function updateOrderTotal() {
  const quantity = Number(orderQuantity.value);
  if (!selectedProduct || !Number.isSafeInteger(quantity) || quantity < 1) {
    orderTotal.textContent = "මුළු එකතුව: රු. —";
    return;
  }

  const total = selectedProduct.price * quantity;
  orderTotal.textContent = Number.isFinite(total)
    ? `මුළු එකතුව: රු. ${formatPrice(total)}`
    : "මුළු එකතුව: රු. —";
}

function isProduct(product) {
  return product
    && Number.isInteger(product.id)
    && product.id > 0
    && typeof product.name === "string"
    && product.name.trim().length > 0
    && typeof product.englishName === "string"
    && product.englishName.trim().length > 0
    && Number.isFinite(product.price)
    && product.price > 0
    && typeof product.unit === "string"
    && supportedUnits.has(product.unit)
    && typeof product.image === "string"
    && product.image.trim().length > 0;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product";

  const art = document.createElement("div");
  art.className = "product-art";

  const fallback = document.createElement("span");
  fallback.className = "product-fallback";
  fallback.setAttribute("aria-hidden", "true");
  fallback.textContent = product.englishName.charAt(0).toUpperCase();
  art.append(fallback);

  const image = document.createElement("img");
  image.className = "product-photo";
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";
  image.addEventListener("error", () => {
    image.hidden = true;
    art.classList.add("image-missing");
  }, { once: true });
  art.append(image);

  const body = document.createElement("div");
  body.className = "product-body";

  const title = document.createElement("h3");
  title.className = "product-title";
  title.textContent = product.name;

  const englishName = document.createElement("div");
  englishName.className = "product-english";
  englishName.textContent = product.englishName;

  const meta = document.createElement("div");
  meta.className = "product-meta";

  const priceBlock = document.createElement("div");
  const price = document.createElement("div");
  price.className = "price";
  price.textContent = `රු. ${Number(product.price).toLocaleString("en-LK")}`;
  const unit = document.createElement("div");
  unit.className = "unit";
  unit.textContent = getUnitLabel(product.unit);
  priceBlock.append(price, unit);

  const orderLink = document.createElement("button");
  orderLink.className = "order-link";
  orderLink.type = "button";
  orderLink.textContent = "ඇණවුම් කරන්න ↗";
  orderLink.addEventListener("click", () => openOrderDialog(product));

  meta.append(priceBlock, orderLink);
  body.append(title, englishName, meta);
  card.append(art, body);
  return card;
}

async function loadProducts() {
  productGrid.setAttribute("aria-busy", "true");
  productStatus.textContent = "කැවිලි ලැයිස්තුව පූරණය වෙමින්…";
  try {
    const response = await fetch("./data/products.json");
    if (!response.ok) throw new Error(`Product list request failed (${response.status}).`);

    const products = await response.json();
    if (!Array.isArray(products) || !products.every(isProduct)
      || new Set(products.map((product) => product.id)).size !== products.length) {
      throw new Error("The product list has an invalid format.");
    }

    productGrid.replaceChildren(...products.map(createProductCard));
    productStatus.textContent = products.length ? "" : "දැනට කැවිලි නොමැත.";
  } catch (error) {
    productStatus.classList.add("error");
    productStatus.textContent = "කැවිලි ලැයිස්තුව ලබාගත නොහැක. පසුව නැවත උත්සාහ කරන්න, නැත්නම් WhatsApp හරහා අප හා සම්බන්ධ වන්න.";
    console.error("Unable to load products:", error);
  } finally {
    productGrid.setAttribute("aria-busy", "false");
  }
}

loadProducts();
