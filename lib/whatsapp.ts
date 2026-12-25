import { cartTotals, formatKg, formatRupees, type CartItem } from "./cart";
import { getProductById, type Product } from "./products";
import { SITE, waLink } from "./site";

/** WhatsApp inquiry for one product from a card or product page (wholesale). */
export function buildProductWholesaleMessage(product: Product): string {
  return [
    "Namaste GUPTA PASHU AAHAR,",
    "",
    "I want a wholesale inquiry.",
    "",
    `Product: ${product.name.en}`,
    "Quantity needed (KG / bags): ",
    "Delivery location: ",
    "",
    "Please share your wholesale rates and availability.",
    "",
    "Thank you.",
  ].join("\n");
}

export function productWholesaleLink(product: Product): string {
  return waLink(buildProductWholesaleMessage(product));
}

/** General wholesale inquiry (no cart checkout). */
export function buildGeneralWholesaleMessage(): string {
  return [
    "Namaste GUPTA PASHU AAHAR,",
    "",
    "I want a wholesale inquiry.",
    "",
    "Product(s): ",
    "Approx. quantity (KG / bags): ",
    "Delivery location: ",
    "",
    "Please share your wholesale rates. I would like to discuss on call.",
    "",
    "Thank you.",
  ].join("\n");
}

export function generalWholesaleLink(): string {
  return waLink(buildGeneralWholesaleMessage());
}

export type Fulfillment = "delivery" | "pickup";

export type DeliveryDistance = "within10" | "beyond10";

export type RetailOrderDetails = {
  name: string;
  mobile: string;
  address: string;
  village: string;
  pincode: string;
  fulfillment: Fulfillment;
  /** Distance from the shop, chosen by the customer for home delivery. */
  deliveryDistance: DeliveryDistance;
  items: CartItem[];
};

/**
 * Retail order message for WhatsApp.
 * Follows the format from the project brief.
 */
export function buildRetailOrderMessage(order: RetailOrderDetails): string {
  const totals = cartTotals(order.items);
  const lines: string[] = [];

  lines.push("Namaste GUPTA PASHU AAHAR,");
  lines.push("");
  lines.push("I want to place a retail order.");
  lines.push("");
  lines.push(`Customer Name: ${order.name}`);
  lines.push(`Mobile: ${order.mobile}`);
  lines.push(`Address: ${order.address}`);
  lines.push(`Village/Locality: ${order.village}`);
  lines.push(`PIN Code: ${order.pincode}`);
  lines.push("");
  lines.push("Order Details:");

  let number = 1;
  for (const item of order.items) {
    const product = getProductById(item.productId);
    if (!product) continue;
    if (item.mode === "loose") {
      lines.push(`${number}. ${product.name.en} – ${formatKg(item.quantity)} KG (Loose)`);
    } else {
      const totalKg = item.quantity * (item.bagSizeKg ?? 0);
      lines.push(
        `${number}. ${product.name.en} – ${item.quantity} Bags (${item.bagSizeKg} KG each, total ${formatKg(totalKg)} KG)`
      );
    }
    number += 1;
  }

  lines.push("");
  lines.push(`Total Weight: ${formatKg(totals.totalWeightKg)} KG`);
  if (totals.subtotal !== null) {
    lines.push(
      `Estimated Subtotal (as per listed rates): Rs. ${formatRupees(totals.subtotal)}`
    );
  } else {
    lines.push("Estimated Subtotal: To be confirmed by shop (listed price not available)");
  }
  lines.push("");
  lines.push("Order Type: Retail");
  lines.push(`Delivery: ${order.fulfillment === "delivery" ? "Home Delivery" : "Shop Pickup"}`);
  if (order.fulfillment === "delivery") {
    lines.push(
      `Delivery Location: ${order.address}, ${order.village} - ${order.pincode}`
    );
    lines.push(
      `Delivery Distance: ${
        order.deliveryDistance === "beyond10"
          ? "More than 10 KM from the shop"
          : "Within 10 KM of the shop"
      }`
    );
    lines.push(
      "Delivery Charges: To be confirmed by the shop (depend on location). Delivery is available within 10 KM of the shop."
    );
  } else {
    lines.push(`Pickup From: ${SITE.addressEn}`);
    lines.push("Delivery Charges: Not applicable (shop pickup)");
  }
  lines.push("");
  if (order.fulfillment === "delivery") {
    lines.push(
      "Note: I understand that home delivery is available within 10 KM of the shop and delivery charges depend on my location. Please confirm delivery eligibility and charges."
    );
    lines.push("");
  }
  lines.push(
    "This is not a confirmed order. Please confirm product availability, final price and delivery charges on WhatsApp."
  );
  lines.push("");
  lines.push("Thank you.");

  return lines.join("\n");
}

export function retailOrderLink(order: RetailOrderDetails): string {
  return waLink(buildRetailOrderMessage(order));
}
