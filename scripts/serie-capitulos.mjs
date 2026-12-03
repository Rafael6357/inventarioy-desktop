// Definiciones de los capítulos 2–12 de la serie InventarioY.
export const chapters = [
  {
    num: 2, id: '02', title: 'Inventario y productos',
    thumb: 'Crea tu catálogo sin complicaciones',
    intro: 'El catálogo es la base de todo el sistema: productos, materias primas, precios y stock.',
    topics: ['Productos individuales', 'Materias primas', 'Stock, costo y ROP'],
    scenes: [
      { image: '02/almacen.png', text: 'La pantalla Almacén muestra el disponible, el tránsito, el costo unitario, el total y los parámetros de cada producto. Use los filtros para encontrar un artículo por nombre, categoría, estado o tipo, y revise las alertas de stock bajo.' },
      { image: '02/inventario.png', text: 'En Inventario registre productos individuales o materias primas. Complete el nombre, la categoría, la unidad de medida, el costo, el precio de venta, el stock mínimo y la cantidad inicial. Marque si es gasto variable o consumo directo cuando corresponda.' },
    ],
    next: 'Importar inventario desde Excel',
  },
  {
    num: 3, id: '03', title: 'Importar inventario desde Excel',
    thumb: 'Carga cientos de productos en minutos',
    intro: 'Si ya tiene el inventario en Excel, no necesita escribir producto por producto.',
    topics: ['Plantilla CSV', 'Vista previa', 'Duplicados y errores'],
    scenes: [
      { image: '03/importar.png', text: 'Abra Inventario y pulse Importar inventario. Descargue la plantilla, llene una fila por producto y guarde el archivo como CSV o directamente como Excel. Solo el nombre es obligatorio; puede completar categoría, unidad, cantidad, costo, precio, stock mínimo y descripción.' },
      { image: '02/almacen.png', text: 'Antes de importar, revise la vista previa: las filas válidas, los duplicados que se omiten y los errores con su motivo. Los productos se crean con su stock inicial registrado como movimiento de entrada. Para listas grandes, importe por partes y haga un respaldo antes.' },
    ],
    next: 'Movimientos y tránsito',
  },
  {
    num: 4, id: '04', title: 'Movimientos y tránsito',
    thumb: 'Controla entradas, salidas y mermas',
    intro: 'Cada cambio de stock queda registrado y se puede auditar.',
    topics: ['Entradas y salidas', 'Mermas y ajustes', 'Tránsito a cocina'],
    scenes: [
      { image: '04/movimientos.png', text: 'En Movimientos consulte entradas, salidas, mermas y ajustes. La columna Balance muestra el stock justo después de cada movimiento. Puede filtrar por producto, tipo y fecha, exportar a Excel o generar un PDF para imprimir.' },
      { image: '04/transito.png', text: 'Cuando envía mercancía a producción o a cocina, el producto sale del almacén y entra en tránsito. Las ventas consumen ese tránsito; por eso el disponible del almacén no baja dos veces. Las devoluciones con reposición vuelven a tránsito, no al almacén.' },
    ],
    next: 'Punto de venta',
  },
  {
    num: 5, id: '05', title: 'Punto de venta',
    thumb: 'Cobra rápido y sin equivocarte',
    intro: 'El POS reúne catálogo, carrito, descuentos y cobro en una sola pantalla.',
    topics: ['Buscar y escanear', 'Carrito y descuentos', 'Cobro y ticket'],
    scenes: [
      { image: '05/pos.png', text: 'En Ventas busque el producto por nombre, SKU o código de barras. También puede usar un lector USB o la cámara del equipo. El catálogo muestra el precio de la lista que corresponde a su rol y el stock disponible en tránsito.' },
      { image: '05/pos-carrito.png', text: 'Pulse un producto para agregarlo al carrito. Ajuste la cantidad según la unidad, aplique un descuento por ítem con su motivo, o un descuento general. El total y la ganancia se recalculan al instante.' },
      { image: '05/pos-pago.png', text: 'Al pulsar Agregar Venta se abre el resumen. Elija el tipo de venta, el vendedor y el cliente si corresponde. Registre el desglose del pago en efectivo, transferencia, USD o EUR según la configuración. Si falta dinero, el sistema lo avisa antes de confirmar.' },
    ],
    next: 'Precios múltiples y cobro en USD',
  },
  {
    num: 6, id: '06', title: 'Precios múltiples y cobro en USD',
    thumb: 'Precios por rol y cobro en dólares',
    intro: 'Puede tener una lista minorista, una mayorista y precios de referencia en USD.',
    topics: ['Listas por rol', 'Precio por producto', 'Cobro en USD'],
    scenes: [
      { image: '06/listas.png', text: 'En Configuración cree sus listas de precios, marque la predeterminada y asigne qué roles usan cada una. En Ventas se aplica automáticamente la lista del rol con el que se identificó el vendedor. Si un rol no tiene lista, se usa la predeterminada.' },
      { image: '06/usd.png', text: 'En el resumen de la venta puede marcar Cobrar en USD. El sistema usa el precio en USD del producto si existe; si no, convierte el precio en CUP por la tasa configurada. La venta guarda el total en USD y la tasa usada para poder auditar el cobro.' },
    ],
    next: 'Devoluciones, caja y cierre del turno',
  },
  {
    num: 7, id: '07', title: 'Devoluciones, caja y cierre del turno',
    thumb: 'Cuadra la caja al final del día',
    intro: 'Las devoluciones, la anulación y los movimientos de caja quedan en el cierre del turno.',
    topics: ['Devoluciones y anulación', 'Movimientos de caja', 'Cierre y descuadre'],
    scenes: [
      { image: '07/cierre.png', text: 'En Cierre de Caja revise las ventas del turno, los descuentos y las devoluciones. Desde cada venta puede registrar una devolución o anularla pidiendo un motivo. La devolución con reposición devuelve el producto a tránsito; la anulación también repone y deja auditoría.' },
      { image: '07/caja.png', text: 'El botón Caja permite registrar retiros, ingresos y propinas durante el turno. En el cierre indique el fondo inicial y los movimientos. El total en caja se calcula con las ventas, el fondo, los retiros, los ingresos y las devoluciones. Si el efectivo contado no coincide, el sistema muestra la diferencia.' },
    ],
    next: 'Recetas y control de ingredientes',
  },
  {
    num: 8, id: '08', title: 'Recetas y control de ingredientes',
    thumb: 'Vende combinados sin perder el control',
    intro: 'Una receta descuenta automáticamente sus ingredientes del tránsito al vender.',
    topics: ['Ingredientes', 'Costo y precio', 'Porciones disponibles'],
    scenes: [
      { image: '08/recetas.png', text: 'En Recetas cree un plato, agregue sus ingredientes con cantidad y unidad, y fije el precio de venta. El sistema calcula el costo con el costo actual de cada ingrediente y muestra la ganancia. Las recetas usan cantidades enteras para facilitar el control.' },
      { image: '09/cocina.png', text: 'Al vender una receta se descuentan sus ingredientes del tránsito, no del almacén. Si falta algún ingrediente, la venta se bloquea y muestra cuánto falta. Así puede vender combinados sin perder el control del inventario.' },
    ],
    next: 'Comandas y pantalla de Cocina',
  },
  {
    num: 9, id: '09', title: 'Comandas y pantalla de Cocina',
    thumb: 'Del salón a la cocina sin papeles',
    intro: 'Las comandas conectan la venta con la cocina y se actualizan en la red local.',
    topics: ['Mesas', 'Enviar comanda', 'Estados en Cocina'],
    scenes: [
      { image: '09/mesas.png', text: 'Cree las mesas en Configuración, con su nombre y zona. Cada mesa mantiene una sola comanda abierta. Si agrega productos después, al reenviar solo se mandan los nuevos, sin duplicar lo que ya estaba en cocina.' },
      { image: '09/comanda.png', text: 'En Ventas elija la mesa, agregue los productos y pulse Enviar a cocina. Puede cargar una comanda existente para cobrarla o seguir agregando ítems. Al cobrar la mesa se registra la venta, se descuenta el stock y la comanda queda cerrada.' },
      { image: '09/cocina.png', text: 'La pantalla Cocina muestra las comandas pendientes, en preparación y listas. Avance el estado con Iniciar, Listo y Entregado. Se actualiza cada cinco segundos y puede abrirse desde otra PC o tablet en la misma red.' },
    ],
    next: 'Roles, PIN y permisos del personal',
  },
  {
    num: 10, id: '10', title: 'Roles, PIN y permisos del personal',
    thumb: 'Cada empleado con su acceso',
    intro: 'Cada persona entra con su PIN y ve solo los módulos que necesita.',
    topics: ['PIN por empleado', 'Módulos por rol', 'Roles personalizados'],
    scenes: [
      { image: '10/acceso.png', text: 'En Configuración abra Control de Acceso. Cada empleado tiene un PIN de cuatro dígitos y un rol. El rol define qué módulos puede ver y usar: ventas, inventario, movimientos, cierres, cocina y más.' },
      { image: '10/pin-nuevo.png', text: 'Pulse Agregar Nuevo PIN, elija el empleado, escriba el PIN y seleccione el rol. También puede crear un rol nuevo y marcar sus módulos. Al entrar a un módulo protegido, la aplicación pide el PIN y valida el permiso.' },
    ],
    next: 'Multi-caja: varias PC y tablets en la misma red',
  },
  {
    num: 11, id: '11', title: 'Multi-caja: varias PC y tablets en la misma red',
    thumb: 'Vende desde varias cajas a la vez',
    intro: 'Varias cajas pueden vender al mismo tiempo sin duplicar stock.',
    topics: ['Cajas del local', 'Acceso por red local', 'Stock atómico'],
    scenes: [
      { image: '11/cajas.png', text: 'En Configuración registre cada caja o punto de cobro del local. Cada dispositivo elige su caja al conectar por la red local y las ventas quedan etiquetadas para los reportes.' },
      { image: '11/menu-qr.png', text: 'La PC principal sirve la aplicación a las tablets y celulares de la misma red. El servidor valida el stock de forma atómica: si dos cajas intentan vender la última unidad, solo una lo consigue. Sin la PC principal encendida, las demás no conectan.' },
    ],
    next: 'Respaldos, reportes y buenas prácticas',
  },
  {
    num: 12, id: '12', title: 'Respaldos, reportes y buenas prácticas',
    thumb: 'Protege tus datos y revisa tus números',
    intro: 'Un respaldo semanal y una revisión de reportes mantienen el negocio bajo control.',
    topics: ['Respaldo y restauración', 'Reportes PDF', 'Gráficos y análisis'],
    scenes: [
      { image: '12/respaldo.png', text: 'En Configuración abra Respaldo de Datos. Pulse Respaldar ahora para crear una copia inmediata. La aplicación conserva varias copias y permite restaurar una anterior. Haga respaldos semanales y antes de una importación grande o una actualización.' },
      { image: '12/graficos.png', text: 'En Gráficos revise la evolución de ventas y los productos más vendidos. En Análisis compare períodos y detecte cambios. Los reportes de Ventas, Cierres, Inventario y Movimientos se pueden imprimir o guardar como PDF.' },
      { image: '12/analisis.png', text: 'Use esta información para decidir compras, ajustar precios y detectar mermas. Mantenga la licencia activa, los PIN actualizados y un respaldo reciente. Con esas prácticas, InventarioY acompaña el crecimiento de su negocio.' },
    ],
    next: null,
  },
];
