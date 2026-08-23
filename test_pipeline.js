const { fetchWarehouseStock } = require('./mockWarehouseApi');
const { setStock, getStock, getAllStock } = require('./cache');

async function testPipeline() {
  console.log('Fetching from mock warehouse API...');
  const data = await fetchWarehouseStock();
  console.log('Received:', data);

  setStock(data);
  console.log('\nCache written. Now reading back...');

  console.log('getStock("sku-001"):', getStock('sku-001'));
  console.log('getStock("sku-002"):', getStock('sku-002'));
  console.log('getStock("sku-999") [should be undefined]:', getStock('sku-999'));

  console.log('\ngetAllStock():', getAllStock());
}

testPipeline();
