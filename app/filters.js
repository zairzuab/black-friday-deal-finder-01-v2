// Pure deal filtering and sorting for TrueDeal. No DOM here, so the rules are
// easy to test: a deal passes only when every active filter matches it.

export function discountPct(deal) {
  if (!deal.list || deal.list <= 0) return 0;
  return Math.round((1 - deal.sale / deal.list) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, deal.list - deal.sale);
}

const VERDICT_RANK = { "NEW LOW": 0, "STRONG DEAL": 1, "ROUTINE": 2 };

export function verdictRank(deal) {
  return VERDICT_RANK[deal.verdict] ?? 3;
}

export function filterDeals(deals, filters) {
  const query = (filters.query || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (query) {
      const haystack = `${deal.name} ${deal.store} ${deal.category} ${deal.verdict}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (filters.category && deal.category !== filters.category) return false;
    if (filters.store && deal.store !== filters.store) return false;
    if (filters.minDiscount && discountPct(deal) < filters.minDiscount) return false;
    return true;
  });
}

export function sortDeals(deals, sortKey) {
  const sorted = [...deals];
  switch (sortKey) {
    case "discount":
      sorted.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
      break;
    case "savings":
      sorted.sort((a, b) => savedAmount(b) - savedAmount(a) || discountPct(b) - discountPct(a));
      break;
    case "price-asc":
      sorted.sort((a, b) => a.sale - b.sale);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.sale - a.sale);
      break;
    case "verdict":
    default:
      sorted.sort((a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a));
      break;
  }
  return sorted;
}

// Deals with the same product at more than one store, for the compare strip.
export function crossStoreDeals(deals) {
  return deals.filter((deal) => Array.isArray(deal.also) && deal.also.length > 0);
}
