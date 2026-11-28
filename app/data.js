// TrueDeal deal data — every price read from a deals source that names the store,
// checked 29 Nov 2026. sale/list are USD; the discount % is computed from them,
// never typed in, so the shown % always matches the two prices.
// verdict: NEW LOW = lowest price reported this Black Friday; STRONG DEAL = big
// real saving; ROUTINE = small saving or a price matched everywhere.
export const CHECKED_ON = "29 Nov 2026";

export const CATEGORIES = [
  "TVs",
  "Headphones",
  "Laptops",
  "Tablets, Phones & Wearables",
  "Gaming",
  "Smart Home",
  "Kitchen",
  "Fitness & Toys",
];

export const STORES = ["Amazon", "Best Buy", "Walmart", "Target"];

// also: the same product on sale at other stores, for cross-store comparison.
export const DEALS = [
  // ---- TVs ----
  { name: "Hisense 98-inch QD5 QLED 4K TV (2026)", store: "Best Buy", category: "TVs", sale: 799.99, list: 2499.99, source: "The Shortcut", evidence: "Best Buy doorbuster, $1,700 off", verdict: "STRONG DEAL" },
  { name: "LG 65-inch C6 OLED evo 4K TV (2026)", store: "Best Buy", category: "TVs", sale: 1399.99, list: 2699.99, source: "The Shortcut", evidence: "Doorbuster price is $1,399.99 — the $2,699.99 is Best Buy's comp value, not a past sale price", verdict: "STRONG DEAL" },
  { name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", category: "TVs", sale: 228, list: 398, source: "TradingView / Benzinga", evidence: "Walmart doorbuster, $170 off", verdict: "STRONG DEAL" },
  { name: "TCL 65-inch 4K Fire TV", store: "Best Buy", category: "TVs", sale: 229.99, list: 469.99, source: "Bee Bulletin", evidence: "$240 off, still live 28 Nov", verdict: "STRONG DEAL" },
  { name: "Insignia 55-inch QF Series QLED 4K TV", store: "Best Buy", category: "TVs", sale: 169.99, list: 399.99, source: "9to5Toys", evidence: "$230 off doorbuster", verdict: "STRONG DEAL" },
  { name: "onn 43-inch 1080p Smart TV", store: "Walmart", category: "TVs", sale: 89, list: 178, source: "The Shortcut", evidence: "Half price", verdict: "STRONG DEAL" },
  // ---- Headphones ----
  { name: "Apple AirPods Pro 3", store: "Amazon", category: "Headphones", sale: 149, list: 249, source: "The Shortcut", evidence: "Lowest price yet; $149 at Amazon, Best Buy, Walmart and Target", verdict: "NEW LOW", also: [{ store: "Best Buy", price: 149 }, { store: "Walmart", price: 149 }, { store: "Target", price: 149.99 }] },
  { name: "Sony WH-1000XM5 noise-canceling headphones", store: "Best Buy", category: "Headphones", sale: 169.99, list: 398, source: "9to5Toys", evidence: "Lowest XM5 price reported this Black Friday", verdict: "NEW LOW" },
  { name: "Beats Studio Pro headphones", store: "Walmart", category: "Headphones", sale: 99, list: 299, source: "TradingView / Benzinga", evidence: "$200 off, lowest reported price", verdict: "NEW LOW" },
  { name: "Beats Solo 4 headphones", store: "Target", category: "Headphones", sale: 79.99, list: 199.99, source: "TradingView / Benzinga", evidence: "$120 off", verdict: "STRONG DEAL" },
  { name: "Bose QuietComfort Headphones (2nd Gen)", store: "Target", category: "Headphones", sale: 169.99, list: 359.99, source: "TradingView / Benzinga", evidence: "$190 off", verdict: "STRONG DEAL" },
  { name: "Apple AirPods Max 2 (USB-C)", store: "Best Buy", category: "Headphones", sale: 419, list: 549, source: "9to5Toys", evidence: "$130 off Apple's flagship headphones", verdict: "STRONG DEAL" },
  // ---- Laptops ----
  { name: "HP OmniBook 5 14-inch OLED touchscreen laptop", store: "Best Buy", category: "Laptops", sale: 449.99, list: 799.99, source: "TradingView / Benzinga", evidence: "$350 off", verdict: "STRONG DEAL" },
  { name: "MacBook Air 13-inch M5, 16GB / 512GB", store: "Best Buy", category: "Laptops", sale: 999, list: 1299, source: "9to5Toys", evidence: "$300 off; Amazon has the same config at $1,049", verdict: "STRONG DEAL", also: [{ store: "Amazon", price: 1049 }] },
  { name: "MacBook Air 13-inch M5, 16GB / 1TB", store: "Best Buy", category: "Laptops", sale: 1199, list: 1599, source: "9to5Toys", evidence: "$400 off", verdict: "STRONG DEAL" },
  { name: "MacBook Neo 256GB", store: "Amazon", category: "Laptops", sale: 599.99, list: 699, source: "TradingView / Benzinga", evidence: "Only $100 off; Target and Best Buy list it at $649", verdict: "ROUTINE", also: [{ store: "Target", price: 649.99 }, { store: "Best Buy", price: 649 }] },
  // ---- Tablets, Phones & Wearables ----
  { name: "iPad (A16)", store: "Target", category: "Tablets, Phones & Wearables", sale: 379.99, list: 449.99, source: "The Shortcut", evidence: "From $379.99; a modest $70 off", verdict: "ROUTINE" },
  { name: "Apple Watch SE 3, 40mm", store: "Best Buy", category: "Tablets, Phones & Wearables", sale: 179, list: 249, source: "9to5Toys", evidence: "$70 off the new SE", verdict: "STRONG DEAL" },
  { name: "Apple Watch Series 12, 42mm", store: "Best Buy", category: "Tablets, Phones & Wearables", sale: 299, list: 399, source: "9to5Toys", evidence: "9to5Toys: all-time low", verdict: "NEW LOW" },
  { name: "Google Pixel Watch 5, 41mm", store: "Amazon", category: "Tablets, Phones & Wearables", sale: 300, list: 400, source: "9to5Google", evidence: "$100 off", verdict: "STRONG DEAL" },
  { name: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", category: "Tablets, Phones & Wearables", sale: 949.99, list: 1399.99, source: "The Shortcut", evidence: "$450 off the flagship", verdict: "STRONG DEAL" },
  // ---- Gaming ----
  { name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", category: "Gaming", sale: 499.99, list: 549.99, source: "The Shortcut", evidence: "Only $50 off, but the only console deal of 2026 — the bundle costs the same as the console alone", verdict: "ROUTINE", also: [{ store: "Walmart", price: 499 }, { store: "Best Buy", price: 499.99 }] },
  { name: "PlayStation DualSense Wireless Controller", store: "Walmart", category: "Gaming", sale: 54, list: 74.99, source: "The Shortcut", evidence: "$21 off; also $54 at Amazon, $54.99 at Target", verdict: "STRONG DEAL", also: [{ store: "Amazon", price: 54 }, { store: "Target", price: 54.99 }] },
  { name: "PlayStation DualSense Edge controller", store: "Amazon", category: "Gaming", sale: 169, list: 199.99, source: "The Shortcut", evidence: "$31 off the pro controller", verdict: "ROUTINE" },
  { name: "Elden Ring (PS5)", store: "Amazon", category: "Gaming", sale: 15, list: 49.99, source: "ComicBook / 2nd Shift", evidence: "70% off; ComicBook calls it a mind-blowing price", verdict: "NEW LOW" },
  { name: "Meta Quest 3S 128GB", store: "Walmart", category: "Gaming", sale: 297, list: 349.99, source: "The Shortcut", evidence: "$53 off the VR headset", verdict: "ROUTINE" },
  { name: "PlayStation Portal bundle (case, sleeve, charging station, earbuds)", store: "Walmart", category: "Gaming", sale: 294.99, list: 329.99, source: "2nd Shift", evidence: "$35 off the bundle", verdict: "ROUTINE" },
  // ---- Smart Home ----
  { name: "Amazon Fire TV Stick 4K (newest model)", store: "Amazon", category: "Smart Home", sale: 19.99, list: 59.99, source: "9to5Toys", evidence: "Lowest ever; $40 off", verdict: "NEW LOW" },
  { name: "Ring Battery Doorbell 2K (newest model)", store: "Amazon", category: "Smart Home", sale: 39.99, list: 99.99, source: "9to5Toys", evidence: "All-time-low territory; $60 off", verdict: "NEW LOW" },
  { name: "Google Home Speaker (2026)", store: "Best Buy", category: "Smart Home", sale: 80, list: 100, source: "9to5Toys", evidence: "9to5Toys: all-time low", verdict: "NEW LOW" },
  { name: "Amazon Echo Show 5 (newest model)", store: "Amazon", category: "Smart Home", sale: 59.99, list: 99.99, source: "BuyVia", evidence: "$40 off", verdict: "STRONG DEAL" },
  { name: "Ring Spotlight Cam Plus", store: "Amazon", category: "Smart Home", sale: 79.99, list: 149.99, source: "BuyVia", evidence: "$70 off", verdict: "STRONG DEAL" },
  { name: "Amazon Smart Plug", store: "Amazon", category: "Smart Home", sale: 14.99, list: 24.99, source: "BuyVia", evidence: "40% off but only $10 saved", verdict: "ROUTINE" },
  // ---- Kitchen ----
  { name: "Ninja Flip Toaster Oven & Air Fryer", store: "Amazon", category: "Kitchen", sale: 140, list: 249.99, source: "Express Gazette", evidence: "44% off; the strongest kitchen cut in the roundups", verdict: "STRONG DEAL" },
  { name: "Keurig K-Express Single Serve Coffee Maker", store: "Amazon", category: "Kitchen", sale: 59.99, list: 109.99, source: "BuyVia", evidence: "$50 off", verdict: "STRONG DEAL" },
  { name: "KitchenAid Artisan 5-Qt Tilt-Head Stand Mixer", store: "Amazon", category: "Kitchen", sale: 349.99, list: 499.99, source: "BuyVia", evidence: "$150 off", verdict: "STRONG DEAL" },
  { name: "Chefman Air Fryer 9 Qt TurboFry", store: "Amazon", category: "Kitchen", sale: 69.99, list: 119.99, source: "BuyVia", evidence: "$50 off", verdict: "STRONG DEAL" },
  { name: "Ninja Luxe Café Premier 3-in-1 Espresso Machine", store: "Amazon", category: "Kitchen", sale: 499.99, list: 599.99, source: "BuyVia", evidence: "$100 off the premium espresso machine", verdict: "ROUTINE" },
  // ---- Fitness & Toys ----
  { name: "TOLOCO Massage Gun, deep tissue", store: "Amazon", category: "Fitness & Toys", sale: 37.98, list: 59.99, source: "BuyVia", evidence: "$22 off", verdict: "STRONG DEAL" },
  { name: "LEGO Creator 3-in-1 Wild Animals: Majestic Rhino", store: "Amazon", category: "Fitness & Toys", sale: 26.99, list: 59.99, source: "BuyVia", evidence: "55% off LEGO", verdict: "STRONG DEAL" },
  { name: "Little Tikes T-Rex Cozy Coupe (Amazon Exclusive)", store: "Amazon", category: "Fitness & Toys", sale: 39.99, list: 64.99, source: "BuyVia", evidence: "38% off", verdict: "STRONG DEAL" },
];
