// TrueDeal wiring: reads the controls, filters + sorts the deals, renders.
import { DEALS, CATEGORIES, STORES, CHECKED_ON } from "./data.js";
import { filterDeals, sortDeals, crossStoreDeals } from "./filters.js";
import { renderDeals, renderCompare, renderCount } from "./render.js";

const $ = (id) => document.getElementById(id);

const searchInput = $("search");
const categorySelect = $("category");
const storeSelect = $("store");
const minDiscountSelect = $("min-discount");
const sortSelect = $("sort");
const resetButton = $("reset");
const emptyResetButton = $("empty-reset");
const dealsContainer = $("deals");
const compareContainer = $("compare-list");
const countLine = $("count-line");
const emptyBox = $("empty");
const compareSection = $("compare");

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillSelect(categorySelect, CATEGORIES);
fillSelect(storeSelect, STORES);

function currentFilters() {
  return {
    query: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: Number(minDiscountSelect.value),
  };
}

function apply() {
  const filtered = filterDeals(DEALS, currentFilters());
  const sorted = sortDeals(filtered, sortSelect.value);
  renderDeals(dealsContainer, sorted, CHECKED_ON);
  renderCount(countLine, sorted.length, DEALS.length);
  emptyBox.hidden = sorted.length > 0;
  dealsContainer.hidden = sorted.length === 0;
}

function resetAll() {
  searchInput.value = "";
  categorySelect.value = "";
  storeSelect.value = "";
  minDiscountSelect.value = "0";
  sortSelect.value = "verdict";
  apply();
}

for (const control of [searchInput, categorySelect, storeSelect, minDiscountSelect, sortSelect]) {
  control.addEventListener("input", apply);
  control.addEventListener("change", apply);
}
resetButton.addEventListener("click", resetAll);
emptyResetButton.addEventListener("click", resetAll);

// The compare strip only makes sense unfiltered; hide it once the user filters.
function syncCompareVisibility() {
  const f = currentFilters();
  const filtering = f.query.trim() !== "" || f.category !== "" || f.store !== "" || f.minDiscount !== 0;
  compareSection.hidden = filtering;
}
for (const control of [searchInput, categorySelect, storeSelect, minDiscountSelect]) {
  control.addEventListener("input", syncCompareVisibility);
  control.addEventListener("change", syncCompareVisibility);
}

// Shareable filtered views: a hash like #min=50&sort=discount&store=Amazon
// presets the controls on load, so a filtered view can be linked to.
function applyHashPreset() {
  if (!window.location.hash.startsWith("#")) return;
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (params.get("q") !== null) searchInput.value = params.get("q");
  if (params.get("cat") !== null) categorySelect.value = params.get("cat");
  if (params.get("store") !== null) storeSelect.value = params.get("store");
  if (params.get("min") !== null) minDiscountSelect.value = params.get("min");
  if (params.get("sort") !== null) sortSelect.value = params.get("sort");
}

applyHashPreset();
renderCompare(compareContainer, crossStoreDeals(DEALS));
apply();
syncCompareVisibility();
