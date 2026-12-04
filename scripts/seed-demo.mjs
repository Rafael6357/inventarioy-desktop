// Siembra datos demo de "Paladar La Cubana" para los capítulos 2–12.
// Uso: node scripts/seed-demo.mjs   (servidor demo detenido o en ejecución; escritura corta)
import { DatabaseSync } from 'node:sqlite';
import os from 'node:os';
import path from 'node:path';
import { randomBytes, scryptSync } from 'node:crypto';

const dbPath = path.join(os.tmpdir(), 'inventarioy-demo', 'inventarioy.db');
const db = new DatabaseSync(dbPath);
const now = new Date();
const iso = (d = now) => d.toISOString();
const daysAgo = (n) => iso(new Date(now.getTime() - n * 86400000));
const uid = (p) => `${p}-${Math.random().toString(36).slice(2, 8)}`;

// Limpieza de datos demo previos (solo tablas de dominio, no usuarios/licencia).
for (const t of ['kitchen_order_items', 'kitchen_orders', 'sale_items', 'sales', 'product_prices', 'price_list_roles', 'price_lists', 'recipe_ingredients', 'recipes', 'transit_items', 'movements', 'product_warehouse', 'products', 'tables', 'cash_movements']) {
  try { db.prepare(`DELETE FROM ${t}`).run(); } catch { /* tabla opcional */ }
}

const warehouse = db.prepare("SELECT id FROM warehouses WHERE is_main = 1").get()?.id
  || db.prepare('SELECT id FROM warehouses LIMIT 1').get()?.id;
if (!warehouse) throw new Error('No hay almacén principal');

db.prepare(`UPDATE user_session SET name = ?, businessName = ?, phone = ?, address = ?, businessHours = ?,
  usdEnabled = 1, usdRate = 75, cupTransferEnabled = 1, ticketMessage = ? WHERE id = 'owner'`).run(
  'Rafael Espinosa', 'Paladar La Cubana', '+53 54523884', 'Calle 23 #456, Vedado, La Habana',
  'Lun-Sáb: 9:00am - 10:00pm', '¡Gracias por su visita!'
);

// Roles y módulos.
const roleRows = [
  ['owner', 'Dueño/a', ['sales','inventory','movements','transit','recipes','consumption','closings','charts','analysis','filtered','hr','settings','pricing','kitchen']],
  ['economist', 'Económico/a', ['sales','inventory','movements','transit','recipes','consumption','closings','charts','analysis','filtered','pricing','kitchen']],
  ['admin', 'Administrador/a', ['sales','inventory','movements','transit','recipes','consumption','closings','charts','analysis','filtered','hr','settings','pricing','kitchen']],
  ['supervisor', 'Supervisor/a', ['sales','inventory','movements','transit','closings','filtered']],
  ['clerk', 'Dependiente/a', ['sales','closings']],
  ['kitchen', 'Cocina', ['kitchen']],
];
const upsertRole = db.prepare(`INSERT INTO roles (id,user_id,name,modules,is_active,created_at,updated_at)
  VALUES (?, 'owner', ?, ?, 1, ?, ?)
  ON CONFLICT(id) DO UPDATE SET name=excluded.name, modules=excluded.modules, is_active=1, updated_at=excluded.updated_at`);
for (const [id, name, mods] of roleRows) upsertRole.run(id, name, JSON.stringify(mods), iso(), iso());

function pinHash(pin) {
  const salt = randomBytes(16);
  const hash = scryptSync(pin, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}
const existingPins = db.prepare('SELECT role FROM access_pins').all().map((r) => r.role);
const pinRows = [['clerk', 'Yeni (Cajera)', '2222'], ['kitchen', 'Marta (Cocina)', '3333'], ['supervisor', 'Luis (Supervisor)', '4444']];
const insertPin = db.prepare(`INSERT INTO access_pins (id,user_id,pin_hash,role,pin_name,is_active,failed_attempts,blocked_until,created_at)
  VALUES (?, 'owner', ?, ?, ?, 1, 0, NULL, ?)`);
for (const [role, name, pin] of pinRows) {
  if (!existingPins.includes(role)) insertPin.run(`pin-${role}-demo`, pinHash(pin), role, name, iso());
}

// Productos demo: [id, nombre, categoría, unidad, costo, precio, stock almacén, tránsito, rop, usd]
const products = [
  ['p-arroz', 'Arroz grano largo', 'Granos', 'u', 120, 180, 40, 12, 10, 2.4],
  ['p-frijoles', 'Frijoles negros', 'Granos', 'u', 150, 220, 30, 10, 10, 2.9],
  ['p-pollo', 'Pollo en piezas', 'Carnes', 'lb', 280, 420, 25, 8, 8, 5.6],
  ['p-aceite', 'Aceite vegetal', 'Despensa', 'L', 900, 1300, 8, 2, 6, 17.3],
  ['p-cafe', 'Café molido', 'Despensa', 'u', 600, 900, 20, 5, 6, 12.0],
  ['p-pan', 'Pan de flauta', 'Panadería', 'u', 20, 35, 60, 20, 15, 0.45],
  ['p-queso', 'Queso crema', 'Lácteos', 'lb', 400, 650, 12, 4, 5, 8.6],
  ['p-jamon', 'Jamón cocido', 'Carnes', 'lb', 500, 800, 10, 3, 4, 10.6],
  ['p-tomate', 'Tomate criollo', 'Viandas', 'lb', 80, 140, 15, 5, 6, 1.9],
  ['p-cerveza', 'Cerveza nacional', 'Bebidas', 'u', 350, 500, 48, 12, 12, 6.6],
  ['p-leche', 'Leche evaporada', 'Lácteos', 'u', 450, 700, 18, 6, 6, 9.3],
  ['p-detergente', 'Detergente', 'Limpieza', 'u', 250, 400, 6, 0, 8, 5.3],
];
const insertProduct = db.prepare(`INSERT INTO products (id,user_id,name,category,quantity,unit,price,cost,rop,eoq,is_individual,is_active,in_transit,is_gasto_variable,is_consumo_directo,is_recipe,created_at,updated_at,sku,barcode,price_usd)
  VALUES (?, 'owner', ?, ?, ?, ?, ?, ?, ?, 0, 1, 1, ?, 0, 0, 0, ?, ?, ?, ?, ?)`);
const insertPw = db.prepare(`INSERT INTO product_warehouse (id,product_id,warehouse_id,quantity,in_transit,updated_at) VALUES (?,?,?,?,?,?)`);
const insertTransit = db.prepare(`INSERT INTO transit_items (id,user_id,product_id,quantity,consumed,remaining,reason,sent_date,warehouse_id,created_at) VALUES (?,'owner',?,?,0,?,?,?,?,?)`);
const insertMove = db.prepare(`INSERT INTO movements (id,user_id,product_id,type,quantity,unit,date,cost,reason,status,warehouse_id,created_at) VALUES (?,'owner',?,?,?,?,?,?,?, 'NORMAL', ?, ?)`);
for (const [id, name, cat, unit, cost, price, qty, transit, rop, usd] of products) {
  insertProduct.run(id, name, cat, qty + transit, unit, price, cost, rop, transit, daysAgo(20), iso(), `SKU-${id.slice(2, 5).toUpperCase()}`, `85000000${id.length}${Math.floor(Math.random() * 9000 + 1000)}`, usd);
  insertPw.run(uid('pw'), id, warehouse, qty, transit, iso());
  insertMove.run(uid('mv'), id, 'ENTRADA', qty + transit, unit, daysAgo(20), cost, 'Carga inicial demo', warehouse, daysAgo(20));
  if (transit > 0) {
    insertMove.run(uid('mv'), id, 'SALIDA', transit, unit, daysAgo(5), cost, 'Envío a producción demo', warehouse, daysAgo(5));
    insertTransit.run(uid('tr'), id, transit, transit, 'Envío a cocina/preparación', daysAgo(5), warehouse, iso());
  }
}

// Recetas.
const recipeId = 'r-combo-cubano';
db.prepare(`INSERT INTO recipes (id,user_id,name,selling_price,created_at) VALUES (?, 'owner', ?, ?, ?)`).run(recipeId, 'Combo cubano', 650, iso());
const ri = db.prepare(`INSERT INTO recipe_ingredients (id,recipe_id,product_id,quantity,unit,created_at) VALUES (?,?,?,?,?,?)`);
for (const [pid, qty, unit] of [['p-arroz', 1, 'u'], ['p-frijoles', 1, 'u'], ['p-pollo', 0.25, 'lb'], ['p-pan', 1, 'u']]) ri.run(uid('ri'), recipeId, pid, qty, unit, iso());
const recipe2 = 'r-cafe-leche';
db.prepare(`INSERT INTO recipes (id,user_id,name,selling_price,created_at) VALUES (?, 'owner', ?, ?, ?)`).run(recipe2, 'Café con leche', 250, iso());
for (const [pid, qty, unit] of [['p-cafe', 1, 'u'], ['p-leche', 1, 'u']]) ri.run(uid('ri'), recipe2, pid, qty, unit, iso());

// Mesas.
const tableIds = [];
for (const [name, zone] of [['Mesa 1', 'Salón'], ['Mesa 2', 'Salón'], ['Mesa 3', 'Terraza']]) {
  const id = `table-${name.replace(/\s+/g, '-').toLowerCase()}`;
  tableIds.push(id);
  db.prepare(`INSERT INTO tables (id,user_id,name,zone,is_active,created_at) VALUES (?, 'owner', ?, ?, 1, ?)`).run(id, name, zone, iso());
}

// Listas de precios.
const listMinor = 'list-minorista';
const listMayor = 'list-mayorista';
const insList = db.prepare(`INSERT INTO price_lists (id,user_id,name,is_default,is_active,created_at,updated_at) VALUES (?, 'owner', ?, ?, 1, ?, ?)`);
insList.run(listMinor, 'Minorista', 1, iso(), iso());
insList.run(listMayor, 'Mayorista', 0, iso(), iso());
const insRoleList = db.prepare('INSERT INTO price_list_roles (price_list_id,role_id) VALUES (?,?)');
insRoleList.run(listMinor, 'owner'); insRoleList.run(listMinor, 'clerk');
insRoleList.run(listMayor, 'supervisor');
const insPp = db.prepare(`INSERT INTO product_prices (id,product_id,price_list_id,price,updated_at) VALUES (?,?,?,?,?)`);
for (const [pid, minor, mayor] of [['p-arroz', 180, 160], ['p-pollo', 420, 380], ['p-cerveza', 500, 460], ['p-pan', 35, 30], ['p-queso', 650, 600]]) {
  insPp.run(uid('pp'), pid, listMinor, minor, iso());
  insPp.run(uid('pp'), pid, listMayor, mayor, iso());
}

// Ventas demo.
const insSale = db.prepare(`INSERT INTO sales (id,user_id,employee_id,total_amount,date,sale_type,is_account_house,notes,discount,payment_method,efectivo,transferencia,usd,eur,subtotal,created_at,shift,price_list_id,price_list_name,usd_total,exchange_rate)
  VALUES (?,'owner','owner',?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
const insItem = db.prepare(`INSERT INTO sale_items (id,sale_id,product_id,quantity,unit_cost,selling_price,subtotal,is_recipe,created_at,discount) VALUES (?,?,?,?,?,?,?,?,?,0)`);
function addSale({ id, date, items, payment, usd = 0, usdTotal = null, rate = null, list = listMinor, listName = 'Minorista', type = 'SALON', notes = '' }) {
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  insSale.run(id, subtotal, date, type, 0, notes, 0, payment, payment.startsWith('Efectivo') ? subtotal : 0, 0, usd, 0, subtotal, date, '1', list, listName, usdTotal, rate);
  for (const i of items) insItem.run(uid('si'), id, i.pid, i.qty, i.cost, i.price, i.qty * i.price, 0, date);
}
addSale({ id: 'sale-demo-1', date: daysAgo(1), items: [{ pid: 'p-arroz', qty: 2, cost: 120, price: 180 }, { pid: 'p-pollo', qty: 1, cost: 280, price: 420 }, { pid: 'p-cerveza', qty: 4, cost: 350, price: 500 }], payment: 'Efectivo: 2780' });
addSale({ id: 'sale-demo-2', date: daysAgo(0), items: [{ pid: 'p-pan', qty: 6, cost: 20, price: 35 }, { pid: 'p-queso', qty: 1, cost: 400, price: 650 }, { pid: 'p-cafe', qty: 2, cost: 600, price: 900 }], payment: 'Efectivo: 2660' });
addSale({ id: 'sale-demo-3', date: daysAgo(0), items: [{ pid: 'p-arroz', qty: 1, cost: 120, price: 180 }, { pid: 'p-frijoles', qty: 1, cost: 150, price: 220 }, { pid: 'p-pollo', qty: 0.5, cost: 280, price: 420 }], payment: 'USD: 8 (tasa 75)', usd: 8, usdTotal: 8, rate: 75, type: 'VENTA_RAPIDA', notes: 'Cliente extranjero' });

// Comanda abierta en Mesa 1.
const orderId = 'ko-demo-1';
db.prepare(`INSERT INTO kitchen_orders (id,user_id,table_id,status,notes,sale_id,opened_at,ready_at,delivered_at,created_by,created_at,updated_at)
  VALUES (?, 'owner', ?, 'ready', 'Sin cebolla en el combo', NULL, ?, ?, NULL, 'owner', ?, ?)`).run(orderId, tableIds[0], daysAgo(0), daysAgo(0), daysAgo(0), daysAgo(0));
const insKo = db.prepare(`INSERT INTO kitchen_order_items (id,order_id,product_id,name,quantity,notes,unit_price,is_recipe,recipe_snapshot,created_at) VALUES (?,?,?,?,?,?,?,?,NULL,?)`);
insKo.run(uid('koi'), orderId, recipeId, 'Combo cubano', 2, 'Sin cebolla', 650, 1, daysAgo(0));
insKo.run(uid('koi'), orderId, 'p-cerveza', 'Cerveza nacional', 2, null, 500, 0, daysAgo(0));

// Movimientos de caja.
const cash = db.prepare(`INSERT INTO cash_movements (id,user_id,date,type,amount,note,created_at) VALUES (?,'owner',?,?,?,?,?)`);
for (const [type, amount, reason, days] of [['INGRESO', 5000, 'Fondo inicial', 0], ['RETIRO', 1200, 'Retiro para compras', 0], ['PROPINA', 300, 'Propina turno', 0]]) {
  try { cash.run(uid('cash'), daysAgo(days), type, amount, reason, daysAgo(days)); } catch { /* esquema alterno */ }
}

// RRHH demo: departamentos, empleados y documentos.
for (const [id, name] of [['dep-cocina', 'Cocina'], ['dep-salon', 'Salón'], ['dep-admin', 'Administración']]) {
  db.prepare(`INSERT OR IGNORE INTO departments (id,user_id,name,created_at) VALUES (?, 'owner', ?, ?)`).run(id, name, iso());
}
const insEmp = db.prepare(`INSERT OR REPLACE INTO employees (id,user_id,name,role,salary,phone,email,nit_id,category,photo_url,hire_date,created_at,person_type,base_contribution,contract_type,contract_end_date,expediente,vacation_balance)
  VALUES (?, 'owner', ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, 'natural', ?, 'indefinido', NULL, ?, ?)`);
insEmp.run('emp-yeni', 'Yeni Rodríguez', 'Cajera', 6500, '+53 5555 0101', 'yeni@paladar.local', '85010112345', 'Salón', daysAgo(420), iso(), 6500, 'EXP-001', 12);
insEmp.run('emp-marta', 'Marta Pérez', 'Cocinera', 7200, '+53 5555 0102', 'marta@paladar.local', '85020223456', 'Cocina', daysAgo(730), iso(), 7200, 'EXP-002', 18);
insEmp.run('emp-luis', 'Luis García', 'Supervisor', 8500, '+53 5555 0103', 'luis@paladar.local', '85030334567', 'Administración', daysAgo(365), iso(), 8500, 'EXP-003', 8);
insEmp.run('emp-ana', 'Ana Torres', 'Económica', 9500, '+53 5555 0104', 'ana@paladar.local', '85040445678', 'Administración', daysAgo(900), iso(), 9500, 'EXP-004', 20);
for (const [id, emp, name, type] of [['doc-1', 'emp-yeni', 'Contrato de trabajo', 'contrato'], ['doc-2', 'emp-marta', 'Certificado médico', 'certificado']]) {
  db.prepare(`INSERT OR IGNORE INTO employee_documents (id,user_id,employee_id,name,doc_type,file_url,file_name,file_size,created_at)
    VALUES (?, 'owner', ?, ?, ?, '', ?, 0, ?)`).run(id, emp, name, type, `${name}.pdf`, iso());
}

// Cajas demo.
for (const [id, name] of [['caja-1', 'Caja 1 - Salón'], ['caja-2', 'Caja 2 - Terraza']]) {
  db.prepare(`INSERT OR REPLACE INTO cajas (id,user_id,name,is_active,created_at,updated_at) VALUES (?, 'owner', ?, 1, ?, ?)`).run(id, name, iso(), iso());
}

// Cuentas pendientes demo.
const paItems = JSON.stringify([{ product_id: 'p-arroz', product_name: 'Arroz grano largo', quantity: 2, unit_price: 180, subtotal: 360, is_recipe: false }]);
const paItems2 = JSON.stringify([{ product_id: 'p-pollo', product_name: 'Pollo en piezas', quantity: 1, unit_price: 420, subtotal: 420, is_recipe: false }]);
db.prepare(`INSERT OR REPLACE INTO pending_accounts (id,user_id,client_name,items,total_amount,status,is_account_house,sale_type,created_at,created_at_local,updated_at)
  VALUES (?, 'owner', ?, ?, ?, 'pending', 0, 'SALON', ?, ?, ?)`).run('pa-demo-1', 'Juan Pérez', paItems, 360, daysAgo(0), daysAgo(0), daysAgo(0));
db.prepare(`INSERT OR REPLACE INTO pending_accounts (id,user_id,client_name,items,total_amount,status,is_account_house,sale_type,created_at,created_at_local,updated_at)
  VALUES (?, 'owner', ?, ?, ?, 'pending', 1, 'SALON', ?, ?, ?)`).run('pa-demo-2', 'Cuenta Casa', paItems2, 420, daysAgo(0), daysAgo(0), daysAgo(0));

// Tasas y monedas demo.
db.prepare(`UPDATE user_session SET eurEnabled = 1, eurRate = 110, zelleEnabled = 1, zelleRate = 75 WHERE id = 'owner'`).run();

db.close();
console.log('[seed] Datos demo listos: 12 productos, 2 recetas, 3 mesas, 2 listas, 3 ventas, 1 comanda, RRHH y cuentas demo.');
