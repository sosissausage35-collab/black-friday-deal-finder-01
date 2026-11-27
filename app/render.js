// HTML for the deal cards and the deal detail page. Everything is built
// from the deals data; no markup is hard-coded per deal.

import { VERDICT_LABELS } from "./data.js";
import { discountOf, savedOf, sameProductElsewhere } from "./filters.js";

export function money(amount) {
  const cents = Math.round(amount * 100) % 100;
  const whole = Math.floor(amount);
  return cents === 0
    ? `$${whole.toLocaleString("en-US")}`
    : `$${whole.toLocaleString("en-US")}.${String(cents).padStart(2, "0")}`;
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  const day = d.getUTCDate();
  const month = d.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  const time = d.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });
  return `${day} ${month} 2026, ${time} UTC`;
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function cardHtml(deal) {
  const pct = discountOf(deal);
  return `<article class="card">
  <div class="card-top">
    <span class="store">${esc(deal.store)}</span>
    <span class="category">${esc(deal.category)}</span>
  </div>
  <h2 class="card-title"><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h2>
  <p class="price-row">
    <span class="price">${money(deal.price)}</span>
    <span class="was">${money(deal.was)}</span>
    <span class="off">−${pct}%</span>
  </p>
  <p class="save">You save ${money(savedOf(deal))}</p>
  <p class="verdict verdict-${deal.verdict}">${VERDICT_LABELS[deal.verdict]}</p>
  <p class="checked">Checked ${checkedLabel(deal.checked)} · via ${esc(deal.source)}</p>
  <p class="actions">
    <a class="btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
    <a class="btn ghost" href="#/deal/${deal.id}">Details</a>
  </p>
</article>`;
}

export function detailHtml(deal, allDeals) {
  const pct = discountOf(deal);
  const others = sameProductElsewhere(allDeals, deal);
  const compare = others.length
    ? `<section class="compare">
  <h3>Same product at another store</h3>
  <ul>
    ${others
      .map(
        (o) =>
          `<li><strong>${esc(o.store)}:</strong> ${money(o.price)} (was ${money(o.was)}, −${discountOf(o)}%) — <a href="#/deal/${o.id}">see that deal</a></li>`,
      )
      .join("\n    ")}
  </ul>
  <p class="compare-note">The cheapest store for this product is <strong>${cheapestStore(deal, others)}</strong>.</p>
</section>`
    : "";
  return `<article class="detail">
  <p class="crumbs"><a href="#/">← All deals</a> · ${esc(deal.category)} · ${esc(deal.store)}</p>
  <h2>${esc(deal.title)}</h2>
  <p class="price-row big">
    <span class="price">${money(deal.price)}</span>
    <span class="was">${money(deal.was)}</span>
    <span class="off">−${pct}%</span>
  </p>
  <p class="save big">You save ${money(savedOf(deal))} off the usual price of ${money(deal.was)}.</p>
  <p class="verdict verdict-${deal.verdict}">${VERDICT_LABELS[deal.verdict]}</p>
  <p class="note"><strong>Is it really a deal?</strong> ${esc(deal.note)}</p>
  <dl class="facts">
    <div><dt>Store</dt><dd>${esc(deal.store)}</dd></div>
    <div><dt>Sale price</dt><dd>${money(deal.price)}</dd></div>
    <div><dt>Usual price</dt><dd>${money(deal.was)}</dd></div>
    <div><dt>Discount</dt><dd>${pct}% (${money(savedOf(deal))} off)</dd></div>
    <div><dt>Checked</dt><dd>${checkedLabel(deal.checked)}</dd></div>
    <div><dt>Price read via</dt><dd>${esc(deal.source)}</dd></div>
  </dl>
  <p class="actions">
    <a class="btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
    <a class="btn ghost" href="#/">Back to all deals</a>
  </p>
  ${compare}
  <p class="fineprint">Prices change fast on Black Friday — the store's page is the final word before you buy.</p>
</article>`;
}

function cheapestStore(deal, others) {
  let best = deal;
  for (const o of others) if (o.price < best.price) best = o;
  return best.store;
}

export function emptyHtml() {
  return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
}
