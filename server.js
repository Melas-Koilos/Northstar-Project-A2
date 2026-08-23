const http = require('http');
const { getStock, getAllStock } = require('./cache');
const { startPolling } = require('./poller');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  // Route: GET /stock/:sku  e.g. /stock/sku-001
  if (req.method === 'GET' && req.url.startsWith('/stock/')) {
    const sku = req.url.split('/stock/')[1];
    const item = getStock(sku);

    if (!item) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ error: `No product found for SKU "${sku}"` }));
    }

    res.statusCode = 200;
    return res.end(JSON.stringify({ sku, ...item }));
  }

  // Route: GET /stock  -> everything in the cache, for debugging
  if (req.method === 'GET' && req.url === '/stock') {
    res.statusCode = 200;
    return res.end(JSON.stringify(getAllStock()));
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`Query endpoint listening on http://localhost:${PORT}`);
  // Using a 2-second interval here just so we can watch polling happen
  // quickly during development/testing. Change to the real 5-minute
  // value (imported default) before considering this "production".
  startPolling(2000);
});
