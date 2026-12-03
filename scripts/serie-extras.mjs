// Escenas y resúmenes adicionales para dar ritmo y duración a cada capítulo.
export const extras = {
  2: {
    shots: [{ image: '06/precios-producto.png', text: 'Cada producto guarda su costo, su precio base, el precio por lista y un precio de referencia en USD. Al editarlo puede ajustar el stock mínimo, el punto de reorden y la foto. Mantenga el costo actualizado: las recetas y los reportes de ganancia lo usan para calcular el margen real.' }],
    recap: 'Recuerde: use una unidad de medida coherente para comprar y vender; revise el stock mínimo para recibir alertas; y actualice el costo cuando cambie el proveedor. Un catálogo ordenado hace que las ventas, las recetas y los reportes sean confiables.',
  },
  3: {
    shots: [{ image: '02/inventario.png', text: 'La plantilla acepta coma para los decimales y no usa separador de miles. Las unidades permitidas son gramo, kilogramo, libra, onza, unidad, mililitro, litro, galón, saco y lata. Si escribe otra unidad, el producto se carga como unidad y la vista previa muestra un aviso para que lo corrija.' }],
    recap: 'Recuerde: haga un respaldo antes de importar; revise la vista previa antes de confirmar; y no repita productos que ya existen, porque se omiten. Si tiene más de dos mil filas, importe por partes para mantener el control.',
  },
  4: {
    shots: [{ image: '02/almacen.png', text: 'El disponible es lo que nunca salió del almacén; el tránsito es lo que ya salió hacia producción o cocina. La venta descuenta del tránsito, no del disponible. Por eso, antes de vender, asegúrese de que el producto tenga tránsito suficiente. Si no lo tiene, registre una salida a tránsito primero.' }],
    recap: 'Recuerde: toda entrada, salida, merma o ajuste debe quedar registrada con su motivo. Revise el balance después de cada operación y use los filtros para auditar un producto. Un movimiento mal registrado se corrige con otro movimiento, no borrando el historial.',
  },
  5: {
    shots: [],
    recap: 'Recuerde: verifique la lista de precios del rol antes de cobrar; use el lector o la cámara para evitar errores de código; y revise el desglose del pago. Si el cliente paga con USD, el sistema muestra el equivalente en CUP y valida el faltante o el sobrepago.',
  },
  6: {
    shots: [{ image: '06/precios-producto.png', text: 'El precio por lista se configura producto por producto. Si un producto no tiene precio en la lista, se usa su precio base. El precio en USD es independiente: se usa cuando marca Cobrar en USD y permite fijar un valor estable aunque cambie la tasa. Revise que la tasa configurada coincida con la del día.' }],
    recap: 'Recuerde: asigne cada lista a los roles correctos; mantenga una lista predeterminada; y actualice la tasa USD antes de cobrar. La venta guarda la lista, el total en USD y la tasa usada, así los reportes conservan el histórico aunque los precios cambien después.',
  },
  7: {
    shots: [{ image: '07/cierre.png', text: 'Dentro del cierre, cada venta del turno muestra sus totales y los iconos para registrar una devolución o anular la venta. La devolución pide las cantidades y si el producto vuelve a tránsito o se registra como merma. La anulación pide un motivo obligatorio y deja auditoría.' }],
    recap: 'Recuerde: registre el fondo inicial al abrir; anote cada retiro, ingreso o propina; y cuente el efectivo antes de cerrar. Si hay diferencia, revise los movimientos y las devoluciones del turno antes de confirmar el cierre.',
  },
  8: {
    shots: [{ image: '04/transito.png', text: 'Los ingredientes de una receta deben estar en tránsito para poder venderla. Si un ingrediente no alcanza, la venta se bloquea y muestra cuánto falta. Reponga el tránsito desde Almacén y vuelva a intentar. Las recetas también guardan un resumen de sus ingredientes en cada venta para auditoría.' }],
    recap: 'Recuerde: use cantidades enteras en las recetas; mantenga actualizado el costo de cada ingrediente; y revise las porciones disponibles antes del servicio. Una receta bien armada descuenta el inventario correcto y facilita el control de la cocina.',
  },
  9: {
    shots: [],
    recap: 'Recuerde: una sola comanda abierta por mesa; envíe solo los productos nuevos; y avance los estados en Cocina. Al cobrar la mesa, la comanda se cierra y la venta queda enlazada. Si cancela una comanda, la mesa queda libre para abrir otra.',
  },
  10: {
    shots: [{ image: '05/pos.png', text: 'El rol del vendedor también decide la lista de precios que se aplica en el POS. Por eso, al cambiar de empleado, verifique el nombre y el rol en la parte superior. Si un empleado necesita otro módulo, edite su rol o asígnele uno nuevo desde Control de Acceso.' }],
    recap: 'Recuerde: un PIN por empleado, nunca compartido; roles con los módulos mínimos necesarios; y revisión periódica de los accesos. Si un empleado sale del negocio, desactive su PIN de inmediato. El registro de acciones conserva las operaciones críticas.',
  },
  11: {
    shots: [{ image: '09/cocina.png', text: 'La misma red local permite que la pantalla de Cocina y las cajas compartan comandas y stock en tiempo real. La PC principal debe estar encendida y conectada. Configure una caja por dispositivo para que las ventas y los cierres queden separados en los reportes.' }],
    recap: 'Recuerde: una caja por dispositivo; todos en la misma red; y la PC principal encendida. No exponga la aplicación a internet: está diseñada para la red interna del negocio. Si una tablet no conecta, revise la dirección IP y el firewall de la PC principal.',
  },
  12: {
    shots: [],
    recap: 'Recuerde: respalde cada semana y antes de cambios importantes; revise los reportes al cerrar el mes; y mantenga la licencia y los PIN al día. Guarde una copia del respaldo fuera del equipo, por ejemplo en una memoria USB, para proteger los datos ante una falla del disco.',
  },
};
