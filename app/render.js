// Rendering for TrueDeal: deal cards, the cross-store compare strip, and the
// result count. All prices come from data.js; the discount is always computed
// from sale/list, so the card can never show a % that does not add up.
import { discountPct, savedAmount } from "./filters.js";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function storeSearchUrl(store, product) {
  const q = encodeURIComponent(product);
  switch (store) {
    case "Amazon":
      return `https://www.amazon.com/s?k=${q}`;
    case "Best Buy":
      return `https://www.bestbuy.com/site/searchpage.jsp?st=${q}`;
    case "Walmart":
      return `https://www.walmart.com/search?q=${q}`;
    case "Target":
      return `https://www.target.com/s?searchTerm=${q}`;
    default:
      return "#";
  }
}

function badgeClass(verdict) {
  if (verdict === "NEW LOW") return "badge badge-new";
  if (verdict === "STRONG DEAL") return "badge badge-strong";
  return "badge badge-routine";
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function dealCard(deal, checkedOn) {
  const card = el("article", "deal");

  const top = el("div", "deal-top");
  top.appendChild(el("span", "deal-cat", deal.category));
  top.appendChild(el("span", badgeClass(deal.verdict), deal.verdict));
  card.appendChild(top);

  card.appendChild(el("h3", null, deal.name));
  const storeLine = el("p", "deal-store");
  storeLine.appendChild(document.createTextNode("at "));
  storeLine.appendChild(el("strong", null, deal.store));
  card.appendChild(storeLine);

  const prices = el("p", "deal-prices");
  prices.appendChild(el("span", "deal-sale", money.format(deal.sale)));
  prices.appendChild(el("span", "deal-list", money.format(deal.list)));
  prices.appendChild(el("span", "deal-off", `-${discountPct(deal)}%`));
  card.appendChild(prices);

  card.appendChild(
    el("p", "deal-save", `You save ${money.format(savedAmount(deal))} off the usual price.`),
  );
  card.appendChild(el("p", "deal-evidence", deal.evidence));

  if (Array.isArray(deal.also) && deal.also.length > 0) {
    const also = el("p", "deal-also");
    also.appendChild(document.createTextNode("Also at: "));
    deal.also.forEach((other, i) => {
      if (i > 0) also.appendChild(document.createTextNode(" · "));
      const s = el("strong", null, `${other.store} ${money.format(other.price)}`);
      also.appendChild(s);
    });
    card.appendChild(also);
  }

  const meta = el("div", "deal-meta");
  const checked = el("span", null, `Checked ${checkedOn} · Source: ${deal.source}`);
  const link = el("a", "deal-link", `View at ${deal.store} →`);
  link.href = storeSearchUrl(deal.store, deal.name);
  link.target = "_blank";
  link.rel = "noopener";
  meta.appendChild(checked);
  meta.appendChild(link);
  card.appendChild(meta);

  return card;
}

export function renderDeals(container, deals, checkedOn) {
  container.replaceChildren();
  for (const deal of deals) {
    container.appendChild(dealCard(deal, checkedOn));
  }
}

export function renderCompare(container, deals) {
  container.replaceChildren();
  for (const deal of deals) {
    const card = el("div", "compare-card");
    card.appendChild(el("h3", null, deal.name));
    const list = el("ul");
    const rows = [{ store: deal.store, price: deal.sale }, ...deal.also];
    const best = Math.min(...rows.map((r) => r.price));
    for (const row of rows) {
      const li = el("li");
      if (row.price === best) li.classList.add("best");
      li.appendChild(el("span", null, row.store));
      li.appendChild(el("span", null, money.format(row.price)));
      list.appendChild(li);
    }
    card.appendChild(list);
    container.appendChild(card);
  }
}

export function renderCount(line, shown, total) {
  line.textContent =
    shown === total
      ? `Showing all ${total} deals — sorted best verdict first.`
      : `Showing ${shown} of ${total} deals.`;
}
