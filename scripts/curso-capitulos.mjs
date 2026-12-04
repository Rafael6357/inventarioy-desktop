// Currículo completo de 32 capítulos: uso integral de InventarioY.
export const curso = [
  { num: 1, title: 'Instalación, entrega y primer arranque', thumb: 'De cero a tu primer arranque', topics: ['Requisitos y entrega', 'Instalación', 'Primer inicio'], scenes: [
    { image: 'setup.png', text: 'Antes de instalar revise la carpeta de entrega: instalador, manual y plantilla de licencia. InventarioY funciona en Windows 10 u 11 de 64 bits y no necesita internet. Abra el instalador, acepte el aviso de Windows si aparece y elija la carpeta. Al terminar, abra la aplicación desde el acceso directo.' },
    { image: 'licencia.png', text: 'En el primer arranque verá la pantalla de configuración. Escriba el nombre del negocio, cree un PIN de cuatro dígitos y confírmelo. Ese PIN será la llave del dueño. Después active la licencia con la clave del vendedor: si es válida, el aviso de prueba desaparece y la app queda habilitada para guardar cambios.' },
  ]},
  { num: 2, title: 'Configuración inicial del negocio', thumb: 'Deja la app lista desde el primer día', topics: ['Datos del negocio', 'Moneda y ticket', 'Código de acceso'], scenes: [
    { image: 'config-general.png', text: 'En Configuración complete el nombre del negocio, teléfono, horario y dirección. Revise el código de acceso: es el que identifica al negocio y se usa para generar la licencia y para que los empleados entren con PIN. Mantenga estos datos actualizados porque aparecen en tickets y reportes.' },
    { image: 'config-ventas.png', text: 'En la sección de Ventas configure si desea generar ticket después de cada venta, el mensaje del ticket y las monedas habilitadas. Defina la tasa USD, EUR y transferencia con los valores reales del día. Una tasa incorrecta afecta el cobro y los reportes, así que revísela antes de empezar a vender.' },
  ]},
  { num: 3, title: 'Licencia, estados y renovación', thumb: 'Activa y controla tu licencia', topics: ['Prueba de 7 días', 'Activación', 'Vencimiento'], scenes: [
    { image: 'licencia.png', text: 'La app incluye una prueba de siete días. El banner superior indica cuántos días quedan y permite activar la licencia con el código de negocio y la clave del vendedor. Guarde la clave y el comprobante de compra: los necesitará si reinstala o cambia de equipo.' },
    { image: 'config-general.png', text: 'En Configuración puede consultar el rol, el código del negocio, la licencia y la fecha de validez. Si la licencia vence, la app pasa a modo de solo lectura: puede consultar información, pero no guardar ventas ni cambios hasta renovar. Planifique la renovación antes del vencimiento.' },
  ]},
  { num: 4, title: 'Respaldo, restauración y modo offline', thumb: 'Protege los datos de tu negocio', topics: ['Respaldo manual', 'Restauración', 'Funcionamiento offline'], scenes: [
    { image: 'respaldo.png', text: 'En Configuración abra Respaldo de Datos. Elija la carpeta, la frecuencia y cuántas copias conservar. Pulse Respaldar ahora para crear una copia inmediata. Haga respaldos semanales y antes de una importación grande, una actualización o un cambio de equipo. Guarde una copia fuera del disco principal.' },
    { image: 'dashboard.png', text: 'InventarioY trabaja en local: no depende de internet para vender, cobrar o consultar. El modo offline no significa perder funciones; significa que la información vive en su equipo. Si restaura un respaldo, la app crea una copia de seguridad antes de reemplazar los datos y luego recarga.' },
  ]},
  { num: 5, title: 'Almacén: control del stock real', thumb: 'Domina el disponible y el tránsito', topics: ['Disponible y tránsito', 'Alertas', 'Parámetros'], scenes: [
    { image: 'almacen.png', text: 'El Almacén muestra el disponible y el tránsito de cada producto. El disponible es lo que nunca salió del almacén; el tránsito es lo que ya salió a producción. Revise las alertas de stock bajo, use los filtros por categoría, estado y tipo, y ordene por cualquier columna.' },
    { image: 'precios-producto.png', text: 'Cada producto guarda costo, precio base, precio por lista, precio USD, ROP y EOQ. El ROP avisa cuándo reponer; el EOQ ayuda a planificar la compra. Mantenga el costo actualizado porque las recetas, la ganancia y los reportes lo usan. Exporte a Excel o PDF cuando necesite revisar el inventario fuera de la app.' },
  ]},
  { num: 6, title: 'Inventario: productos y materias primas', thumb: 'Crea bien cada producto', topics: ['Producto individual', 'Materia prima', 'Unidades y costos'], scenes: [
    { image: 'inventario.png', text: 'En Inventario cree productos individuales o materias primas. Complete nombre, categoría, unidad, costo, precio, stock mínimo y cantidad inicial. Marque individual si se vende directo, o déjelo como ingrediente si se usa en recetas. El SKU, código de barras y foto facilitan la búsqueda y el escaneo.' },
    { image: 'precios-producto.png', text: 'Revise las unidades: no es lo mismo vender unidades que kilogramos, litros o libras. Use coma para decimales y no separador de miles. Clasifique correctamente consumo directo y gasto variable: esos indicadores alimentan Consumo, Análisis y los reportes de costos.' },
  ]},
  { num: 7, title: 'Importar inventario desde Excel', thumb: 'Carga cientos de productos sin errores', topics: ['Plantilla', 'Vista previa', 'Duplicados'], scenes: [
    { image: 'importar.png', text: 'En Inventario pulse Importar inventario y descargue la plantilla. Llene una fila por producto; solo el nombre es obligatorio. Guarde como CSV o Excel y seleccione el archivo. La app revisa cada fila antes de importar y muestra los errores con su motivo.' },
    { image: 'almacen.png', text: 'En la vista previa revise las filas válidas, los duplicados que se omiten y las advertencias de unidad o decimales. Los productos importados crean su stock inicial como movimiento de entrada. Para listas grandes, importe por partes y haga un respaldo antes.' },
  ]},
  { num: 8, title: 'Movimientos: entradas, salidas y ajustes', thumb: 'Cada cambio queda auditado', topics: ['Tipos de movimiento', 'Mermas y ajustes', 'Balance'], scenes: [
    { image: 'movimientos.png', text: 'Cada entrada, salida, merma o ajuste queda registrado con fecha, usuario y motivo. La columna Balance muestra el stock justo después de ese movimiento. Use los filtros por producto, tipo y fecha para auditar; exporte a Excel o PDF para revisar con calma.' },
    { image: 'almacen.png', text: 'Una salida a tránsito baja el disponible y sube el tránsito. Una merma descuenta sin pasar a tránsito. Un ajuste corrige diferencias contadas. No borre movimientos para corregir: registre el movimiento contrario y deje el historial completo para la auditoría.' },
  ]},
  { num: 9, title: 'Tránsito y abastecimiento interno', thumb: 'Controla lo que sale a producción', topics: ['Lotes de tránsito', 'Consumo FIFO', 'Devoluciones'], scenes: [
    { image: 'transito.png', text: 'Tránsito muestra los lotes que salieron del almacén hacia producción o cocina, con cantidad, consumido y restante. Las ventas consumen primero los lotes más antiguos. Así sabe exactamente qué mercancía está disponible para vender y cuánto queda de cada envío.' },
    { image: 'almacen.png', text: 'Cuando un producto se devuelve con reposición, no vuelve al almacén: entra de nuevo a tránsito, porque la venta ya había consumido tránsito. La merma no repone. Revise Tránsito antes de vender para detectar faltantes y planificar el siguiente envío.' },
  ]},
  { num: 10, title: 'Recetas: costo, porciones y consumo', thumb: 'Vende combinados con control', topics: ['Ingredientes', 'Costo y margen', 'Porciones'], scenes: [
    { image: 'recetas.png', text: 'En Recetas cree un plato, agregue ingredientes con cantidad y unidad, y fije su precio. La app suma el costo actual de los ingredientes y calcula ganancia y margen. Puede editar la receta, cambiar un ingrediente o eliminarla. Las recetas usan cantidades enteras para simplificar el control.' },
    { image: 'cocina.png', text: 'La cantidad de porciones disponibles depende del ingrediente con menor existencia en tránsito. Si falta uno, la venta se bloquea. Al vender, la receta descuenta todos sus ingredientes y guarda un snapshot para que los cambios futuros no alteren las ventas pasadas.' },
  ]},
  { num: 11, title: 'Consumo y Centro Filtrado', thumb: 'Detecta fugas y gastos ocultos', topics: ['Consumo directo', 'Gasto variable', 'Filtros avanzados'], scenes: [
    { image: 'consumo.png', text: 'Consumo analiza lo que se gastó en recetas, el consumo directo y los gastos variables en el período. Compare ingredientes, detecte desvíos y revise qué productos consumen más. Use el rango de fechas para cerrar un día, una semana o un mes.' },
    { image: 'filtrado.png', text: 'El Centro Filtrado reúne productos por tipo, categoría, estado y stock. Sirve para encontrar rápido materias primas, productos individuales, consumo directo o gasto variable. Combine filtros y revise totales antes de comprar o ajustar precios.' },
  ]},
  { num: 12, title: 'Punto de venta: catálogo y carrito', thumb: 'Vende rápido sin errores', topics: ['Búsqueda y escáner', 'Carrito', 'Descuentos'], scenes: [
    { image: 'pos.png', text: 'En Ventas busque por nombre, SKU o código de barras. Use el lector USB, la cámara o el buscador. El catálogo muestra el precio de la lista del rol y el tránsito disponible. Pulse un producto para agregarlo al carrito y ajuste la cantidad respetando su unidad.' },
    { image: 'pos-carrito.png', text: 'El carrito calcula subtotal, ganancia y total en tiempo real. Aplique descuento por ítem con su motivo o un descuento general. El total se actualiza y el ticket refleja cada ajuste. Antes de cobrar, revise cantidades y precios: el POS no permite vender más de lo disponible en tránsito.' },
    { image: 'pos-pago.png', text: 'Al pulsar Agregar Venta se abre el resumen. Elija tipo de venta, vendedor y cliente. Registre el desglose del pago y confirme. Si falta dinero o hay sobrepago, el sistema avisa. El ticket y el PDF quedan listos para imprimir o guardar.' },
  ]},
  { num: 13, title: 'Pagos: efectivo, transferencia, USD y EUR', thumb: 'Cobra bien en cualquier moneda', topics: ['USD y EUR', 'Transferencia', 'Validaciones'], scenes: [
    { image: 'pos-pago.png', text: 'El resumen permite dividir el pago entre efectivo, transferencia, USD y EUR según la configuración. La app convierte cada moneda a CUP con la tasa del día y valida el total. El sobrepago se muestra como vuelto; el faltante bloquea la venta.' },
    { image: 'usd.png', text: 'Al marcar Cobrar en USD, el sistema usa el precio USD del producto si existe; si no, convierte el precio en CUP por la tasa. La venta guarda total USD, tasa y total CUP. Así puede auditar después aunque la tasa haya cambiado.' },
  ]},
  { num: 14, title: 'Tipos de venta, delivery y notas', thumb: 'Cada venta en su contexto', topics: ['Salón, domicilio y bar', 'Delivery', 'Notas y vendedor'], scenes: [
    { image: 'pos.png', text: 'El tipo de venta clasifica la operación: salón, domicilio, bar o venta rápida. Esa clasificación aparece en cierres y reportes. Seleccione también el vendedor y agregue notas cuando la venta necesite contexto, como una dirección o una indicación del cliente.' },
    { image: 'comanda.png', text: 'Si la venta es en mesa, seleccione la mesa antes de agregar productos. Para domicilio, registre el costo de delivery si aplica. Mantener el tipo correcto evita mezclar ingresos de salón con delivery o bar en los análisis.' },
  ]},
  { num: 15, title: 'Cuentas pendientes y Cuenta Casa', thumb: 'Cobra después sin perder el control', topics: ['Crear cuenta', 'Agregar ítems', 'Cobrar o cancelar'], scenes: [
    { image: 'cuentas.png', text: 'La sección Clientes Pendientes agrupa las ventas no cobradas. Cree una cuenta con el nombre del cliente, agregue productos, edite cantidades y consulte el total. La Cuenta Casa se usa para consumos internos del negocio y también queda pendiente hasta que se cobra o se cancela.' },
    { image: 'pos-pago.png', text: 'Al cobrar una cuenta pendiente se registra la venta, se descuenta el tránsito y se elige el método de pago. Si el cliente cancela, indique el motivo. Revise periódicamente las cuentas abiertas para evitar deudas olvidadas y diferencias en caja.' },
  ]},
  { num: 16, title: 'Devoluciones y anulación de ventas', thumb: 'Corrige sin romper el inventario', topics: ['Devolución', 'Merma', 'Anulación'], scenes: [
    { image: 'cierre.png', text: 'Desde una venta del turno puede registrar una devolución: elija cantidades y si el producto vuelve a tránsito o se registra como merma. La devolución con reposición no sube al almacén, porque la venta había consumido tránsito. El motivo queda auditado.' },
    { image: 'caja.png', text: 'La anulación pide un motivo obligatorio y solo la pueden hacer dueño o supervisor. Repone los productos a tránsito y la venta deja de contar en totales y cierres, pero permanece en el historial. No anule para ocultar errores: use la figura correcta y documente el motivo.' },
  ]},
  { num: 17, title: 'Caja: fondo, retiros, ingresos y propinas', thumb: 'Controla el efectivo del turno', topics: ['Fondo inicial', 'Movimientos', 'Arqueo'], scenes: [
    { image: 'caja.png', text: 'El botón Caja registra retiros, ingresos y propinas durante el turno. El fondo inicial es el efectivo con el que abre. Los retiros sacan dinero, los ingresos lo agregan y las propinas se registran aparte porque no cambian el efectivo esperado. Cada movimiento queda con su motivo.' },
    { image: 'cierre.png', text: 'En el cierre indique fondo, retiros, ingresos y propinas. La app calcula el total esperado con ventas, devoluciones y movimientos. Si el efectivo contado no coincide, muestra la diferencia para que investigue antes de cerrar.' },
  ]},
  { num: 18, title: 'Cierres de caja y doble turno', thumb: 'Cierra el día con números claros', topics: ['Cierre por turno', 'Doble turno', 'Bloqueo'], scenes: [
    { image: 'cierre.png', text: 'El cierre resume ventas, descuentos, devoluciones, fondo y movimientos. Revise el desglose por moneda, agregue notas y confirme. Al cerrar, el turno queda bloqueado: no admite ventas, devoluciones ni movimientos de caja de ese período.' },
    { image: 'config-turnos.png', text: 'Si el negocio trabaja mañana y tarde, active el doble turno y defina la hora de corte. Las ventas se clasifican automáticamente y puede cerrar cada turno por separado. Los reportes muestran ambos turnos sin mezclar responsabilidades.' },
  ]},
  { num: 19, title: 'Listas de precios por rol', thumb: 'Un precio para cada tipo de cliente', topics: ['Listas', 'Roles', 'Predeterminada'], scenes: [
    { image: 'listas.png', text: 'Cree listas como Minorista y Mayorista, marque una predeterminada y asigne qué roles usan cada una. En Ventas se aplica automáticamente la lista del rol verificado. Si un producto no tiene precio en esa lista, se usa su precio base.' },
    { image: 'precios-producto.png', text: 'En el producto configure el precio por lista. Revise que cada rol tenga una lista coherente y que la predeterminada cubra a los roles sin asignación. La venta guarda el nombre de la lista usada para conservar el histórico aunque los precios cambien.' },
  ]},
  { num: 20, title: 'Cobro en USD y precio de referencia', thumb: 'Dólares sin perder la trazabilidad', topics: ['Precio USD', 'Tasa', 'Auditoría'], scenes: [
    { image: 'usd.png', text: 'El cobro en USD usa el precio USD del producto cuando existe. Si no, convierte el precio CUP por la tasa configurada. El resumen muestra el total USD y su equivalente CUP antes de confirmar. Revise la tasa en Configuración y actualícela cuando cambie el mercado.' },
    { image: 'config-ventas.png', text: 'La venta guarda total USD, tasa y total CUP, lo que permite auditar el cobro aunque la tasa cambie después. Si el total USD no coincide con el total de la lista, revise antes de confirmar. No use el cobro USD para ocultar diferencias de precio.' },
  ]},
  { num: 21, title: 'Mesas y comandas', thumb: 'Del salón a la cocina sin papeles', topics: ['Mesas', 'Enviar comanda', 'Agregar ítems'], scenes: [
    { image: 'mesas.png', text: 'Cree mesas con nombre y zona desde Configuración. En Ventas seleccione la mesa, agregue productos y envíe la comanda. Cada mesa mantiene una sola comanda abierta. Si agrega productos después, solo se envían los nuevos, sin duplicar lo que ya está en cocina.' },
    { image: 'comanda.png', text: 'Puede cargar una comanda existente para cobrarla o seguir agregando ítems. Al cobrar la mesa se registra la venta, se descuenta el tránsito y la comanda se cierra. Si cancela la comanda, la mesa queda libre para abrir otra.' },
  ]},
  { num: 22, title: 'Pantalla Cocina y trabajo en red', thumb: 'Cocina actualizada en tiempo real', topics: ['Estados', 'Actualización', 'Otra PC o tablet'], scenes: [
    { image: 'cocina.png', text: 'La pantalla Cocina muestra pendientes, en preparación y listas. Avance con Iniciar, Listo y Entregado. Se actualiza cada cinco segundos, así que los cambios de una caja llegan a cocina sin recargar. El identificador de la comanda permite ubicarla rápido.' },
    { image: 'cajas.png', text: 'Desde otra PC o tablet en la misma red puede abrir Cocina con la dirección de la PC principal. La PC debe estar encendida y todos en la misma red. Configure cada dispositivo con su caja para que las ventas y cierres queden separados.' },
  ]},
  { num: 23, title: 'Centro Filtrado: encontrar y comparar', thumb: 'Filtra el inventario como un analista', topics: ['Tipo de producto', 'Stock', 'Exportación'], scenes: [
    { image: 'filtrado.png', text: 'El Centro Filtrado permite combinar categoría, tipo, estado y stock. Encuentre materias primas, productos individuales, consumo directo o gasto variable. Use los totales para decidir compras y detectar productos sin movimiento.' },
    { image: 'consumo.png', text: 'Combine el Centro Filtrado con Consumo: primero identifique el grupo de productos y después revise cuánto se consumió en el período. Esa combinación revela fugas, recetas costosas y productos que necesitan ajuste de precio.' },
  ]},
  { num: 24, title: 'Análisis y auditoría de inventario', thumb: 'Lee los números del negocio', topics: ['KPIs', 'Auditoría', 'Rotación'], scenes: [
    { image: 'analisis.png', text: 'Análisis muestra valor del inventario, ingresos, ganancia bruta y alertas. La Auditoría de Inventario permite elegir un producto y un rango de fechas para ver todos sus movimientos. Úsela para explicar una diferencia de stock o revisar un faltante.' },
    { image: 'graficos.png', text: 'La Rotación de Inventario indica velocidad de venta y cobertura. Compare productos para decidir qué comprar, qué promocionar y qué dejar de pedir. No mire una sola cifra: combine rotación, margen y stock disponible antes de decidir.' },
  ]},
  { num: 25, title: 'Gráficos y evolución de ventas', thumb: 'Visualiza la evolución del negocio', topics: ['Evolución', 'Top productos', 'Decisiones'], scenes: [
    { image: 'graficos.png', text: 'Gráficos muestra la evolución de ventas y el top de productos más vendidos. Úselo para detectar días fuertes, caídas y productos que sostienen el negocio. Compare períodos y cruce la información con Consumo y Análisis.' },
    { image: 'analisis.png', text: 'Un gráfico sin contexto engaña. Revise si el cambio viene de más ventas, de un precio mayor o de menos devoluciones. Después tome una decisión concreta: ajustar compra, cambiar precio, reforzar un producto o revisar una merma.' },
  ]},
  { num: 26, title: 'Reportes PDF y Excel', thumb: 'Reportes listos para imprimir', topics: ['PDF', 'Excel', 'Cierres históricos'], scenes: [
    { image: 'cierre.png', text: 'Los botones PDF de Ventas, Cierres, Inventario y Movimientos generan un reporte listo para imprimir o guardar. El reporte respeta los filtros activos, así que revise fecha, tipo y búsqueda antes de generarlo. Use PDF para archivo y Excel para análisis.' },
    { image: 'movimientos.png', text: 'Los reportes no sustituyen el cierre: son evidencia. Archive el cierre del turno, el reporte de ventas y el de inventario en la misma carpeta. Así puede reconstruir cualquier día ante una duda del cliente o una auditoría interna.' },
  ]},
  { num: 27, title: 'RRHH I: personal y departamentos', thumb: 'Organiza a tu equipo', topics: ['Empleados', 'Departamentos', 'Documentos'], scenes: [
    { image: 'hr-personal.png', text: 'En RRHH registre cada empleado con nombre, puesto, salario, teléfono, NIT, tipo de persona, contrato y departamento. El expediente se asigna automáticamente. Mantenga los datos completos porque alimentan nómina, liquidaciones y documentos.' },
    { image: 'hr-departamentos.png', text: 'Cree departamentos como Cocina, Salón y Administración. Los departamentos permiten filtrar personal y nómina. También puede subir documentos por empleado: contrato, certificado, carné o cualquier archivo necesario para el expediente.' },
  ]},
  { num: 28, title: 'RRHH II: nómina y captación', thumb: 'Nómina completa paso a paso', topics: ['Captación', 'Cálculo', 'Aplicar'], scenes: [
    { image: 'hr-nomina.png', text: 'En Nómina seleccione mes y año. La Captación Pre-Nómina define qué trabajadores aplican, sus horas, tasa horaria, bonos, anticipos, retenciones y vacaciones. Guarde la captación antes de generar; el cálculo usa esos datos, no lo que recuerde de memoria.' },
    { image: 'hr-impuestos.png', text: 'La nómina calcula salario, horas extra, bonos, vacaciones, base imponible, IIP y CESS. En Borrador puede ajustar conceptos; al Aplicar queda bloqueada e inmutable. Solo el dueño puede reabrirla y la acción queda registrada. Revise impuestos y totales antes de certificar.' },
  ]},
  { num: 29, title: 'RRHH III: préstamos, liquidaciones y exportes', thumb: 'Cierra la nómina sin errores', topics: ['Deducciones', 'Liquidaciones', 'Exportaciones'], scenes: [
    { image: 'hr-prestamos.png', text: 'En Deducciones registre préstamos, créditos, inasistencias, sanciones u otros. Defina monto total, cuota mensual y motivo. La cuota se descuenta automáticamente en la nómina. Consulte saldo pendiente y estado para no cobrar dos veces.' },
    { image: 'hr-liquidaciones.png', text: 'Liquidaciones calcula vacaciones pendientes, auxilio de despido y preaviso al cese. Revise la fecha, el salario y los días antes de confirmar. Al terminar, exporte la nómina a Excel, el modelo TA-6 y la planilla TSS para sus reportes y obligaciones.' },
  ]},
  { num: 30, title: 'Configuración avanzada', thumb: 'Ajusta la app a tu operación', topics: ['Negocio', 'Monedas y ticket', 'Alertas'], scenes: [
    { image: 'config-general.png', text: 'En Configuración complete datos del negocio, código de acceso, licencia y perfil. Estos datos aparecen en tickets y reportes. Revise el rol y la licencia antes de configurar módulos sensibles. Solo el dueño debería cambiar datos estructurales.' },
    { image: 'config-ventas.png', text: 'Configure generación de ticket, mensaje, tasas USD/EUR y transferencia. Si cambia una tasa, hágalo antes de vender y comuníquelo al personal. Las ventas guardan la tasa usada, pero una tasa mal configurada afecta el cobro del día.' },
    { image: 'config-alertas.png', text: 'Las alertas avisan sobre stock bajo, vencimientos y licencia. Ajuste los días de aviso y actívelas si desea ver el resumen al abrir la app. Una alerta ignorada es una venta perdida o un producto vencido: revise el panel de Almacén con frecuencia.' },
  ]},
  { num: 31, title: 'Cajas, multi-caja y tablets', thumb: 'Varias cajas, un solo inventario', topics: ['Cajas', 'Red local', 'Stock atómico'], scenes: [
    { image: 'cajas.png', text: 'Registre cada caja o punto de cobro en Configuración. Cada dispositivo elige su caja al conectar y las ventas quedan etiquetadas para los reportes. Una caja no es un almacén: todas comparten el mismo inventario y el mismo tránsito.' },
    { image: 'cocina.png', text: 'Las tablets y PC de la misma red abren la app desde la PC principal. El servidor valida el stock de forma atómica: si dos cajas intentan vender la última unidad, solo una lo logra. La PC principal debe estar encendida; sin ella, las demás no conectan.' },
  ]},
  { num: 32, title: 'Roles, PIN, auditoría y cierre del curso', thumb: 'Seguridad y control profesional', topics: ['Roles y PIN', 'Registro de acciones', 'Buenas prácticas'], scenes: [
    { image: 'acceso.png', text: 'En Control de Acceso cree un PIN por empleado y asigne módulos por rol. Use roles del sistema o cree uno personalizado. Cada rol debe tener solo lo necesario: un cocinero no necesita caja y un cajero no necesita RRHH. Desactive el PIN cuando alguien salga.' },
    { image: 'pin-nuevo.png', text: 'Al crear un PIN elija empleado, escriba cuatro dígitos y marque los módulos. Al entrar a un módulo protegido la app pide el PIN y valida el permiso. No comparta PIN ni use el del dueño para empleados; la trazabilidad depende de que cada acción tenga un responsable.' },
    { image: 'acciones.png', text: 'Registro de Acciones guarda operaciones críticas con usuario, módulo y detalle. Úselo para investigar una anulación, un cambio de precio o una devolución. Combine auditoría, respaldo y cierre para tener control profesional del negocio.' },
  ]},
];
