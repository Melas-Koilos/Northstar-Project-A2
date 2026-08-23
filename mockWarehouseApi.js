// This file simulates Northstar's real warehouse API.
// In real life, this data would come from an external HTTP call.
// For our prototype, we fake it so we can build/test without needing
// Northstar's actual system.

const fakeWarehouseData = {
  'sku-001': { name: 'Blue Widget', quantity: 42 },
  'sku-002': { name: 'Red Widget', quantity: 0 },
  'sku-003': { name: 'Green Widget', quantity: 17 },
};

// Simulates calling the warehouse API and getting a response back.
// Returns a Promise to mimic what a real network call would look like
// (real API calls are asynchronous — they take time, so we use Promises
// to represent "this will finish later, not instantly").
function fetchWarehouseStock() {
  return new Promise((resolve, reject) => {
    // Simulate network delay of 200ms
    setTimeout(() => {
      // Uncomment the next line to simulate the warehouse API failing:
      // return reject(new Error('Warehouse API is unreachable'));

      resolve(fakeWarehouseData);
    }, 200);
  });
}

module.exports = { fetchWarehouseStock };
