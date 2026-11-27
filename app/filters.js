// Filtering and sorting for the deal board. Pure functions over the deals
// array, so the list view and the counts stay in agreement.

import { VERDICT_ORDER } from "./data.js";

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedOf(deal) {
  return deal.was - deal.price;
}

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

export function applyFilters(deals, query) {
  const text = (query.text || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (query.category && d.category !== query.category) return false;
    if (query.store && d.store !== query.store) return false;
    if (query.minDiscount && discountOf(d) < query.minDiscount) return false;
    if (query.verdict && d.verdict !== query.verdict) return false;
    if (text) {
      const hay = `${d.title} ${d.store} ${d.category}`.toLowerCase();
      if (!text.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  });
  return sortDeals(out, query.sort || "discount");
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") {
    list.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  } else if (sort === "saved") {
    list.sort((a, b) => savedOf(b) - savedOf(a) || discountOf(b) - discountOf(a));
  } else if (sort === "price") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "verdict") {
    list.sort(
      (a, b) =>
        VERDICT_ORDER[a.verdict] - VERDICT_ORDER[b.verdict] ||
        discountOf(b) - discountOf(a),
    );
  } else if (sort === "name") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }
  return list;
}

// Deals for the same product at another store, for the detail page's
// "compare across stores" box. Match on the title ignoring the store.
export function sameProductElsewhere(deals, deal) {
  const key = deal.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return deals.filter(
    (d) =>
      d.id !== deal.id &&
      d.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() === key,
  );
}
