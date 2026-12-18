import assert from 'node:assert/strict';

const BASE = 'https://mucadele.com.co';

async function login(username, password) {
  const res = await fetch(`${BASE}/api/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  assert.equal(res.status, 200);
  return { token: data.token, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.token}` } };
}

async function main() {
  console.log('1. Verificando privacidad de cost_price en catálogo público vs autenticado...');
  const pubCatRes = await fetch(`${BASE}/api/catalog`);
  const pubCat = await pubCatRes.json();
  assert.equal(pubCat.ok, true);
  assert.equal(pubCat.products[0].cost_price, undefined, 'Catálogo público NO debe exponer cost_price');

  const admin = await login('superadmin', 'Mucadele2026Breiner');
  const authCatRes = await fetch(`${BASE}/api/catalog?all=1`, { headers: admin.headers });
  const authCat = await authCatRes.json();
  const withCost = authCat.products.filter((p) => Number(p.cost_price) > 0);
  const activeKitsWithStock = authCat.products.filter((p) => p.is_kit && Number(p.stock) > 0);
  console.log(`   PASS: ${withCost.length} productos con costo real cargado y ${activeKitsWithStock.length} kits/six-packs con stock dinámico > 0!`);
  assert.ok(withCost.length >= 250, 'Deben existir al menos 250 productos con costo real');
  assert.ok(activeKitsWithStock.length >= 1, 'Debe haber al menos 1 kit/six-pack con stock calculado > 0');

  // Elegir un kit de 1 solo componente con stock >= 1 para probar descuento de componente + Kardex
  const sampleKit = activeKitsWithStock.find((k) => Array.isArray(k.kit_items) && k.kit_items.length === 1);
  assert.ok(sampleKit, 'Debe existir un kit de 1 componente con stock > 0');
  const compInfo = sampleKit.kit_items[0];
  const compBefore = authCat.products.find((p) => p.id === compInfo.product_id);
  console.log(
    `2. Probando venta de Kit "${sampleKit.name}" (Stock kit: ${sampleKit.stock}) -> Componente "${compBefore.name}" (Stock antes: ${compBefore.stock}, descuenta ${compInfo.qty} uds)...`
  );

  const openRes = await fetch(`${BASE}/api/pos/shift/open`, {
    method: 'POST',
    headers: admin.headers,
    body: JSON.stringify({ initial_cash: 100000, notes: 'TEST_PHASE2' }),
  });
  const openJson = await openRes.json();
  assert.equal(openJson.ok, true);
  const shiftId = openJson.shift_id;

  const kitOrderRes = await fetch(`${BASE}/api/order`, {
    method: 'POST',
    headers: admin.headers,
    body: JSON.stringify({
      orderType: 'pos_counter',
      fromPos: true,
      customerName: 'TEST_PHASE2_KIT',
      paymentMethod: 'efectivo',
      items: [{ id: sampleKit.id, quantity: 1 }],
    }),
  });
  const kitOrder = await kitOrderRes.json();
  assert.equal(kitOrder.ok, true, JSON.stringify(kitOrder));
  assert.equal(kitOrder.orderId, null, 'No debe tocar Shipday');

  const afterCatRes = await fetch(`${BASE}/api/catalog?all=1`, { headers: admin.headers });
  const afterCat = await afterCatRes.json();
  const compAfter = afterCat.products.find((p) => p.id === compInfo.product_id);
  assert.equal(compAfter.stock, compBefore.stock - compInfo.qty, 'Debe descontar las unidades exactas del componente base');
  console.log(`   PASS: Componente "${compAfter.name}" pasó de ${compBefore.stock} -> ${compAfter.stock} (-${compInfo.qty} uds)!`);

  console.log('3. Verificando registro auditable en Kardex (/api/admin/kardex)...');
  const kardexRes = await fetch(`${BASE}/api/admin/kardex?q=${encodeURIComponent(kitOrder.orderNumber)}`, {
    headers: admin.headers,
  });
  const kardexJson = await kardexRes.json();
  assert.equal(kardexJson.ok, true);
  assert.ok(kardexJson.movements.length >= 1, 'El Kardex debe registrar la salida del componente del combo');
  assert.equal(kardexJson.movements[0].movement_type, 'combo_componente');
  console.log('   PASS: Movimiento Kardex registrado ->', kardexJson.movements[0].product_name, kardexJson.movements[0].quantity_delta);

  console.log('4. Probando Domicilio en Efectivo -> Efectivo en bolsillo de motorizado -> Liquidación en caja...');
  const singleProd = afterCat.products.find((p) => !p.is_kit && Number(p.stock) >= 2);
  const delivRes = await fetch(`${BASE}/api/order`, {
    method: 'POST',
    headers: admin.headers,
    body: JSON.stringify({
      orderType: 'delivery',
      skipShipday: true, // Prueba local sin contaminar cuenta real de Shipday
      customerName: 'TEST_PHASE2_DRIVER_CASH',
      customerPhone: '3015153867',
      customerAddress: 'Cra 4 # 20-10 El Rodadero',
      paymentMethod: 'efectivo',
      deliveryFee: 6000,
      items: [{ id: singleProd.id, quantity: 1 }],
    }),
  });
  const delivJson = await delivRes.json();
  assert.equal(delivJson.ok, true);

  const monBeforeRes = await fetch(`${BASE}/api/pos/dispatch-monitor`, { headers: admin.headers });
  const monBefore = await monBeforeRes.json();
  assert.equal(monBefore.ok, true);
  assert.ok(monBefore.driver_pending_cash_total >= delivJson.totalOrderCost, 'El efectivo debe figurar en bolsillo de motorizado');
  console.log(`   PASS: Monitor reporta $${monBefore.driver_pending_cash_total} pendientes en bolsillo de motorizados`);

  const settleDriverRes = await fetch(`${BASE}/api/pos/orders/settle-driver`, {
    method: 'POST',
    headers: admin.headers,
    body: JSON.stringify({ order_number: delivJson.orderNumber }),
  });
  const settleDriverJson = await settleDriverRes.json();
  assert.equal(settleDriverJson.ok, true);

  const closeShiftRes = await fetch(`${BASE}/api/pos/shift/close`, {
    method: 'POST',
    headers: admin.headers,
    body: JSON.stringify({
      shift_id: shiftId,
      actual_cash: 100000 + kitOrder.totalOrderCost + delivJson.totalOrderCost,
      notes: 'TEST_PHASE2_CLOSE',
    }),
  });
  const closeShiftJson = await closeShiftRes.json();
  assert.equal(closeShiftJson.ok, true);
  assert.equal(closeShiftJson.summary.difference, 0);
  console.log('   PASS: Efectivo del motorizado liquidado en caja y turno cerrado con CUADRE EXACTO!');

  console.log(
    JSON.stringify({
      cleanup: {
        orders: [kitOrder.orderNumber, delivJson.orderNumber],
        shiftId,
        restores: [
          { id: compInfo.product_id, qty: compInfo.qty },
          { id: singleProd.id, qty: 1 },
        ],
      },
    })
  );
}

main().catch((err) => {
  console.error('FAIL:', err);
  process.exit(1);
});
