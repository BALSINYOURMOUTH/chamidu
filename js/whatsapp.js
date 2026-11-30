export const CONTACT = Object.freeze({
  whatsapp: "94741722573",
  phones: ["94741572093", "94741722573"]
});

export function createWhatsAppUrl(message) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function createProductMessage(product, { quantity, receivingMethod }) {
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    throw new RangeError("Order quantity must be a positive whole number.");
  }
  if (!["delivery", "pickup"].includes(receivingMethod)) {
    throw new TypeError("Choose delivery or pickup for the order.");
  }

  const unit = product.unit === "piece" ? "කෑල්ලකට" : "කිලෝග්‍රෑමයකට";
  const method = receivingMethod === "delivery" ? "බෙදාහැරීම" : "පැමිණ ලබාගැනීම";
  const total = product.price * quantity;
  if (!Number.isFinite(total)) {
    throw new RangeError("Order total must be a finite amount.");
  }
  return [
    "ආයුබෝවන්! මට ඇණවුමක් කිරීමට අවශ්‍යයි.",
    "",
    `නිෂ්පාදනය: ${product.name} (${product.englishName})`,
    `මිල: රු. ${Number(product.price).toLocaleString("en-LK")} / ${unit}`,
    `ප්‍රමාණය: ${quantity}`,
    `මුළු එකතුව: රු. ${total.toLocaleString("en-LK")}`,
    "",
    `ලබාගැනීමේ ක්‍රමය: ${method}`,
    receivingMethod === "delivery"
      ? "කහවත්ත (Kahawatha), ගොඩකවෙල (Godakawela) සහ පැල්මඩුල්ල (Palmadulla) අවට පමණක් බෙදාහැරීම සිදුකරයි.\nඔබේ ප්‍රදේශය: ___________\n\nකැවිලි තිබේද සහ බෙදාහැරීමේ ගාස්තුවක් තිබේදැයි තහවුරු කරන්න."
      : "කැවිලි තිබේද, ලබාගන්නා වේලාව සහ ස්ථානය තහවුරු කරන්න.",
    "",
    "ස්තුතියි!"
  ].join("\n");
}
