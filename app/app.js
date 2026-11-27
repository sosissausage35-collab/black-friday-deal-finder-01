// Boot, hash routing and the filter controls for Bargain Beacon.
// List view: #/ (the deal board). Detail view: #/deal/<id>.

import { deals, CHECKED_AT } from "./data.js";
import { applyFilters, uniqueValues, discountOf } from "./filters.js";
import { cardHtml, detailHtml, emptyHtml, checkedLabel } from "./render.js";

const root = document.getElementById("app");

const query = { text: "", category: "", store: "", minDiscount: 0, verdict: "", sort: "discount" };

// Deep-linkable filters: ?q=airpods&category=Audio&store=Amazon&min=40&verdict=new-low&sort=price
// lets a filtered board be shared and screenshotted as it stands.
{
  const params = new URLSearchParams(window.location.search);
  const text = params.get("q");
  if (text) query.text = text;
  const category = params.get("category");
  if (category) query.category = category;
  const store = params.get("store");
  if (store) query.store = store;
  const min = Number(params.get("min"));
  if (Number.isFinite(min) && min > 0) query.minDiscount = min;
  const verdict = params.get("verdict");
  if (verdict === "new-low" || verdict === "strong" || verdict === "routine") query.verdict = verdict;
  const sort = params.get("sort");
  if (["discount", "saved", "price", "verdict", "name"].includes(sort)) query.sort = sort;
}

function readQuery() {
  return { ...query };
}

function statsLine(list) {
  const best = list.length ? Math.max(...list.map(discountOf)) : 0;
  return `${list.length} of ${deals.length} deals · biggest cut ${best}% · all prices checked ${checkedLabel(CHECKED_AT)}`;
}

function optionList(values, current, allLabel) {
  const all = `<option value="">${allLabel}</option>`;
  return (
    all +
    values.map((v) => `<option value="${v}"${v === current ? " selected" : ""}>${v}</option>`).join("")
  );
}

function listView() {
  const q = readQuery();
  const list = applyFilters(deals, q);
  const categories = uniqueValues(deals, "category");
  const stores = uniqueValues(deals, "store");
  root.innerHTML = `<section class="hero">
  <h2>Black Friday 2026, checked this morning</h2>
  <p>${deals.length} real deals from ${stores.length} stores. Every price was read from a deals source that names the store, and every deal carries an honest verdict: a new low, a strong cut, or a routine sale.</p>
</section>
<section class="toolbar" aria-label="Search and filter deals">
  <label>Search <input id="q-text" type="search" placeholder="Try “airpods” or “lego”…" value="${q.text}"></label>
  <label>Category <select id="q-category">${optionList(categories, q.category, "All categories")}</select></label>
  <label>Store <select id="q-store">${optionList(stores, q.store, "All stores")}</select></label>
  <label>Discount <select id="q-discount">
    <option value="0"${q.minDiscount === 0 ? " selected" : ""}>Any discount</option>
    <option value="25"${q.minDiscount === 25 ? " selected" : ""}>25% off or more</option>
    <option value="40"${q.minDiscount === 40 ? " selected" : ""}>40% off or more</option>
    <option value="50"${q.minDiscount === 50 ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label>Verdict <select id="q-verdict">
    <option value="">Any verdict</option>
    <option value="new-low"${q.verdict === "new-low" ? " selected" : ""}>New low only</option>
    <option value="strong"${q.verdict === "strong" ? " selected" : ""}>Strong deals only</option>
    <option value="routine"${q.verdict === "routine" ? " selected" : ""}>Routine sales only</option>
  </select></label>
  <label>Sort <select id="q-sort">
    <option value="discount"${q.sort === "discount" ? " selected" : ""}>Biggest discount</option>
    <option value="saved"${q.sort === "saved" ? " selected" : ""}>Most dollars saved</option>
    <option value="price"${q.sort === "price" ? " selected" : ""}>Lowest price</option>
    <option value="verdict"${q.sort === "verdict" ? " selected" : ""}>Best verdict first</option>
    <option value="name"${q.sort === "name" ? " selected" : ""}>Name A–Z</option>
  </select></label>
  <button id="q-clear" type="button">Clear filters</button>
</section>
<p class="count" id="q-count">${statsLine(list)}</p>
<section class="grid" id="q-grid">
${list.length ? list.map(cardHtml).join("\n") : emptyHtml()}
</section>`;

  const grid = document.getElementById("q-grid");
  const count = document.getElementById("q-count");
  const refresh = () => {
    const next = applyFilters(deals, readQuery());
    grid.innerHTML = next.length ? next.map(cardHtml).join("\n") : emptyHtml();
    count.textContent = statsLine(next);
  };
  document.getElementById("q-text").addEventListener("input", (e) => {
    query.text = e.target.value;
    refresh();
  });
  document.getElementById("q-category").addEventListener("change", (e) => {
    query.category = e.target.value;
    refresh();
  });
  document.getElementById("q-store").addEventListener("change", (e) => {
    query.store = e.target.value;
    refresh();
  });
  document.getElementById("q-discount").addEventListener("change", (e) => {
    query.minDiscount = Number(e.target.value);
    refresh();
  });
  document.getElementById("q-verdict").addEventListener("change", (e) => {
    query.verdict = e.target.value;
    refresh();
  });
  document.getElementById("q-sort").addEventListener("change", (e) => {
    query.sort = e.target.value;
    refresh();
  });
  document.getElementById("q-clear").addEventListener("click", () => {
    Object.assign(query, { text: "", category: "", store: "", minDiscount: 0, verdict: "", sort: "discount" });
    listView();
  });
}

function detailView(id) {
  const deal = deals.find((d) => d.id === id);
  if (!deal) {
    root.innerHTML = `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>`;
    return;
  }
  root.innerHTML = detailHtml(deal, deals);
  document.title = `${deal.title} — Bargain Beacon`;
}

function route() {
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    detailView(match[1]);
  } else {
    document.title = "Bargain Beacon — Black Friday 2026 deals, checked today";
    listView();
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
