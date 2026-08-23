// A simple in-memory cache. "In-memory" means the data lives in a plain
// JavaScript object while the program is running — it disappears if the
// server restarts. That's fine for this prototype.

let stockCache = {};
let lastUpdated = null;

// Overwrites the entire cache with fresh data from the warehouse.
function setStock(newData) {
  stockCache = newData;
  lastUpdated = new Date();
}

// Looks up a single product by its SKU (Stock Keeping Unit — a product's
// unique ID code). Returns undefined if it's not in the cache.
function getStock(sku) {
  return stockCache[sku];
}

// Returns everything currently cached, plus when it was last refreshed.
function getAllStock() {
  return { data: stockCache, lastUpdated };
}

module.exports = { setStock, getStock, getAllStock };
