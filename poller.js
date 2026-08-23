const { fetchWarehouseStock } = require('./mockWarehouseApi');
const { setStock } = require('./cache');

const FIVE_MINUTES_MS = 5 * 60 * 1000;

// Does one poll: fetch from warehouse, write to cache.
// Wrapped in try/catch so a failed fetch doesn't crash the whole app —
// if the warehouse API is down, we just keep serving the last good cache.
async function pollOnce() {
  try {
    const data = await fetchWarehouseStock();
    setStock(data);
    console.log(`[poller] Cache refreshed at ${new Date().toISOString()}`);
  } catch (err) {
    console.error(`[poller] Poll failed: ${err.message}. Keeping last known cache.`);
  }
}

// Starts the recurring polling job.
// intervalMs lets us override the 5-minute default for testing
// (nobody wants to wait 5 real minutes to see if this works).
function startPolling(intervalMs = FIVE_MINUTES_MS) {
  pollOnce(); // do one immediately on startup, don't wait 5 min for first data
  setInterval(pollOnce, intervalMs);
}

module.exports = { startPolling, pollOnce };
