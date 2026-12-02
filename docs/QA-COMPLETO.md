# InventarioY — QA completo (pre-entrega)

Checklist manual para validar una instalación antes de entregar y para la grabación de los videos.
Marcar cada punto como **OK**, **FALLA** o **N/A** y anotar evidencia (captura, ticket, número de venta).

## 0. Preparación

- [ ] Instalar `release/InventarioY Setup 1.0.0.exe` en una PC limpia (Windows 10/11, 64 bits).
- [ ] El icono del instalador, del escritorio y de la barra de tareas se ve nítido (no borroso).
- [ ] La app abre sin internet y sin ventanas de error.
- [ ] Verificar versión y que no haya datos de pruebas (o usar negocio demo “Paladar La Cubana”).
- [ ] Hacer respaldo inicial desde **Configuración → Respaldo**.

## 1. Instalación y primer uso

- [ ] Pantalla de bienvenida → **Crear negocio**.
- [ ] Completar nombre del negocio, dueño y PIN de 4+ dígitos.
- [ ] Al terminar entra al dashboard y muestra el aviso de prueba/licencia.
- [ ] Cerrar y volver a abrir: inicia sesión con el PIN y conserva los datos.
- [ ] PIN incorrecto muestra error; 3 intentos bloquean temporalmente.
- [ ] En el modal de PIN, **Enter** envía y el modal se cierra sin reabrirse.

## 2. Licencia

- [ ] **Activar licencia** abre el diálogo; pegar clave válida activa y quita el banner de prueba.
- [ ] Clave inválida/expirada muestra error claro.
- [ ] Con licencia vencida: se puede leer y abrir Configuración, pero guardar ventas/movimientos devuelve el aviso `LICENSE_EXPIRED`.
- [ ] Reiniciar la app conserva el estado de licencia.

## 3. Catálogo e inventario

- [ ] Crear producto individual con costo, precio, stock, ROP, EOQ y foto.
- [ ] Editar SKU, código de barras y foto desde **Almacén → Editar producto**.
- [ ] Crear producto por peso (kg/g/lb) y verificar decimales con coma.
- [ ] Crear materia prima y receta con ingredientes enteros; la receta muestra porciones disponibles.
- [ ] Registrar **ENTRADA** y verificar que sube el stock y el movimiento.
- [ ] Registrar **SALIDA a tránsito** y verificar que baja Almacén y sube Tránsito.
- [ ] Registrar **MERMA** y **AJUSTE**; verificar totales y balances.
- [ ] Importar CSV y XLSX: vista previa, duplicados omitidos, errores explicados y stock inicial como ENTRADA.
- [ ] Importar más de 2 000 filas muestra el límite.

## 4. Tránsito y recetas

- [ ] **Tránsito** muestra lotes, consumido y restante; permite filtrar.
- [ ] Vender consume del tránsito (FIFO) y baja `in_transit`.
- [ ] Devolución con reposición **NO** sube Almacén: crea un lote nuevo en **Tránsito**.
- [ ] Devolución como merma no repone stock.
- [ ] Anulación repone a **Tránsito** y audita el motivo.
- [ ] No se puede devolver más de lo vendido (`INVALID_QTY`).

## 5. Ventas (CUP)

- [ ] Agregar producto por clic, por SKU/código y por cámara (si hay).
- [ ] Cambiar cantidad respetando la unidad y el mínimo (recetas enteras).
- [ ] Descuento por ítem y descuento global actualizan total y ticket.
- [ ] Descuento mayor al subtotal se limita/avisa.
- [ ] Cobro en efectivo, transferencia, USD y EUR (según configuración) valida faltante y sobrepago.
- [ ] Venta rápida, salón, domicilio y bar guardan tipo y notas.
- [ ] **Cuenta Casa** queda pendiente sin cobrar y luego se cobra.
- [ ] Ticket y PDF de venta se generan (sin bloqueo de ventanas emergentes).
- [ ] Vender un producto sin tránsito suficiente se bloquea con mensaje claro.
- [ ] Día cerrado bloquea nuevas ventas.

## 6. Ventas (USD)

- [ ] Configurar tasa USD en Ajustes y habilitar USD.
- [ ] Producto con `price_usd`: el catálogo muestra el precio USD.
- [ ] En el resumen, marcar **Cobrar en USD** muestra el total USD y el equivalente CUP.
- [ ] Cobrar con USD insuficiente bloquea; con USD exacto confirma.
- [ ] La venta guarda `usd_total`, `exchange_rate`, total CUP = USD × tasa y método `USD: …`.
- [ ] Producto sin `price_usd` se convierte por la tasa.
- [ ] Aviso si el total USD difiere del total de la lista en CUP.

## 7. Caja y cierres

- [ ] Registrar fondo inicial, retiro, ingreso y propina; el total en caja cuadra.
- [ ] Cierre de caja por turno; no permite movimientos posteriores del turno cerrado.
- [ ] Doble turno: la hora de corte clasifica la venta y permite dos cierres.
- [ ] PDF de cierres y de ventas del turno.

## 8. Listas de precios

- [ ] Crear lista, marcar predeterminada y asignar roles.
- [ ] Precio por lista en el producto; el POS aplica la lista del rol verificado.
- [ ] Rol sin lista usa la predeterminada.
- [ ] La venta guarda `price_list_id` y `price_list_name`.
- [ ] Editar y eliminar lista; no rompe ventas históricas.

## 9. Comandas / Cocina

- [ ] Crear mesas con nombre y zona.
- [ ] Enviar comanda; se crea una sola comanda abierta por mesa.
- [ ] Agregar ítems después y reenviar: **no duplica** los ya enviados.
- [ ] Cargar comanda y reenviar sin cambios: avisa que no hay productos nuevos.
- [ ] Pantalla **Cocina** avanza Iniciar → Listo → Entregado y se actualiza cada 5 s.
- [ ] Cobrar la mesa cierra la comanda, descuenta stock y enlaza la venta.
- [ ] Cancelar comanda permite abrir una nueva.
- [ ] `/dashboard/kitchen` redirige a `/dashboard/cocina`.
- [ ] Rol personalizado de Cocina opera la pantalla y no puede vender.

## 10. Roles, PIN y auditoría

- [ ] Crear PIN por rol (dueño, económico, admin, supervisor, dependiente).
- [ ] Cada rol ve solo sus módulos; módulo sin permiso muestra aviso.
- [ ] Cambiar de rol pide PIN y actualiza la lista de precios.
- [ ] Registro de acciones conserva ventas, anulaciones, devoluciones y cambios críticos.
- [ ] Cerrar sesión limpia el rol verificado.

## 11. Multi-caja / LAN

- [ ] Activar multi-caja y asignar cajas a dispositivos.
- [ ] Desde tablet/celular en la misma red abrir la app y vender.
- [ ] Dos cajas no venden la última unidad dos veces (validación atómica).
- [ ] La comanda enviada desde una caja se ve en Cocina de otra PC.
- [ ] Sin la PC principal encendida, las tablets no conectan (comportamiento esperado).

## 12. Respaldo y restauración

- [ ] Crear respaldo manual y verificar el archivo en la carpeta de datos.
- [ ] Restaurar un respaldo: pide confirmación, crea respaldo de seguridad y conserva datos.
- [ ] Copiar la carpeta de datos a otra PC y abrir la app (misma versión).

## 13. Reportes y PDF

- [ ] PDF de Ventas, Cierres, Inventario y Movimientos abre el diálogo de impresión.
- [ ] Exportar Excel/CSV desde las vistas que lo ofrecen.
- [ ] Los reportes respetan filtros de fecha, tipo y búsqueda.

## 14. Calidad visual y regresión

- [ ] En 1280×800 el carrito no se recorta y no hay scroll horizontal.
- [ ] El balance de Movimientos no parpadea al entrar ni al cargar más.
- [ ] Tema claro/oscuro legible en todas las vistas.
- [ ] Sin errores en consola al navegar por los 16 módulos.
- [ ] `npm run lint` sin errores.
- [ ] `npx playwright test` completo en verde (63+ casos).

## 15. Cierre de entrega

- [ ] `npm run desktop:package` genera `release/InventarioY Setup 1.0.0.exe`.
- [ ] `node scripts/crear-entrega.mjs --cliente "Nombre" --zip` crea la carpeta/zip con instalador, manual y licencia.
- [ ] Verificar hashes del instalador y del PDF del manual.
- [ ] Entregar licencia según `docs/Plantilla-entrega-licencia.md`.
- [ ] El cliente firma/confirma recepción y se guarda copia.

## Notas de entorno de pruebas

- Servidor E2E: Fastify en `127.0.0.1:4173` con base temporal y PIN dueño `1234`; Vite en `:3000`.
- Antes de la suite completa, cerrar procesos que ocupen 4173/3000.
- La suite usa Chrome con cámara simulada; algunas pruebas de cámara/PDF requieren esos flags.
- No ejecutar migraciones ni borrados masivos sobre la base real sin respaldo.
