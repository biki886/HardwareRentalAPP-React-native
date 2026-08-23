// src/utils/pricing.js

export const DURATION_LABELS = {
  week: "1 Week",
  month: "1 Month",
  year: "1 Year",
};

export function getRentPrice(product, duration) {
  if (!product?.rent) return 0;
  return product.rent[duration] ?? 0;
}

export function formatTaka(amount) {
  const n = Number(amount) || 0;
  return `₹${n.toLocaleString("en-IN")}`;
}

// Calculates single cart line total based on type (buy/rent)
export function lineTotal(item) {
  const qty = item.qty || 1;
  if (item.type === "rent") {
    return getRentPrice(item.product, item.duration) * qty;
  }
  return (item.product.buyPrice || 0) * qty;
}

export function cartTotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + lineTotal(item), 0);
}
