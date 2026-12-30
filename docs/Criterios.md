# Historias y criterios de aceptación de tamboPOS

De marzo a agosto de 2027, cada equipo probará una parte de su trabajo diario. Las fechas indican las ventanas de trabajo de cada sprint, de lunes a viernes. La cantidad de días hábiles puede variar.

Para aceptar una historia, la persona que realiza la tarea debe comprobar el resultado y repetir la operación tras una interrupción. Registrar la versión, el local, el equipo, el perfil, los saldos antes y después y quién confirmó el resultado. Distinguir las simulaciones de las pruebas con equipos reales y omitir credenciales, datos personales y datos de tarjetas.

## Sprint 1 · Accesos y primeras maestras

**1–12 de marzo**

**Como responsable de un local**, quiero que cada persona entre a su puesto con los productos, precios y permisos que le corresponden.

- Una persona de Administración entra con Microsoft Entra ID. El cajero usa su RUT y clave. Si tiene un solo destino autorizado, entra directamente. Si tiene varios, elige entre ellos. Una cuenta sin asignaciones puede cambiar de usuario.
- Retirar un permiso mientras el selector está abierto. Al confirmar, desaparece la opción y se bloquea también el acceso directo. Si falla la consulta, el usuario puede reintentar o salir. Un equipo de Parrilla solo recibe pedidos de esa estación.
- Migrar las primeras maestras de locales, bodegas, artículos, unidades y precios. Repetir la carga y comprobar que cada artículo aparece una sola vez. La migración excluye las ventas históricas.
- Publicar un cambio de precio para una tienda desde AWS en la región us-east-2. Solo sus cajas reciben el cambio. La que estaba desconectada lo incorpora al recuperar la conexión.

## Sprint 2 · Apertura y venta en efectivo

**15–26 de marzo**

**Como cajera**, quiero contar el fondo, abrir mi turno y entregar el vuelto correcto desde la primera venta.

- Elegir tienda y caja. Registrar un billete de $10.000 y dos de $5.000. El turno abre con $20.000 de fondo y sin ventas. Otra persona no puede abrir un segundo turno en la misma caja.
- Escanear un artículo de $8.000 y recibir $10.000. La caja muestra $2.000 de vuelto. Al confirmar dos veces, queda una venta por $8.000, un pago y $28.000 en el cajón.
- Reiniciar y cambiar de usuario. La venta conserva la caja, el turno, la persona que atendió, la cantidad y el precio de ese momento. El siguiente usuario ve solo sus propios permisos.

## Sprint 3 · Entradas a las bodegas centrales

**29 de marzo–9 de abril**

**Como encargado de bodega central**, quiero que cada línea de compra recibida en Softland aumente las existencias una sola vez.

- Registrar una compra de dos artículos en el ERP. El proceso de extracción, transformación y carga (ETL) lleva las entradas de Softland a MySQL. El servicio se autentica y envía una línea por solicitud. tamboPOS lee periódicamente las entradas pendientes y aplica cada una a la bodega central correspondiente.
- Recibir una línea con código interno de Softland, cantidad con dos decimales, unidad de medida y precio. Debe procesarse aunque falten proveedor, guía u orden de compra. Si falta un dato obligatorio, la línea queda observada sin alterar el saldo ni el costo.
- Con 10,00 kg en la central, ingresar 1,25 kg e interrumpir la confirmación. Repetir el envío y el ciclo de lectura. El saldo queda en 11,25 kg, con un solo movimiento. Si cambia la cantidad de la misma línea, exigir revisión.
- Probar una solicitud sin autenticación válida. El servicio la rechaza. Las compras no aumentan directamente las existencias de las bodegas de los locales.

## Sprint 4 · Traspasos y costos

**12–23 de abril**

**Como encargada de inventario**, quiero saber qué salió de la central, qué recibió cada local y qué mercadería sigue en tránsito.

- Probar un traspaso desde la bodega central a una tienda de Retail, otro a Alimentos y Bebidas (AABB) y otro a Karibu. Las tres operaciones se abastecen exclusivamente por traspasos. La solicitud pasa por **Abierta → Enviada → En proceso → Despachada → Recepcionada**. Escanearla permite consultarla sin cambiar su estado.
- Con 20,00 kg en la central y 2,00 kg en el local, solicitar 10,00 kg, despachar 9,50 kg y recibir 9,25 kg. Quedan 10,50 kg en la central, 11,25 kg en el local y 0,25 kg por conciliar en tránsito. Los 0,50 kg solicitados y no despachados se distinguen del faltante en recepción.
- Intentar recibir antes de despachar y repetir luego la recepción válida. Solo se registran una salida y una entrada. Al filtrar y exportar, se conservan las unidades, cantidades, responsables, horas, diferencias y comprobantes con sus ceros iniciales.
- Ingresar en la central dos unidades a $1.000 y tres a $1.500. El costo promedio ponderado es $1.300. Consultar el kardex antes del segundo ingreso devuelve $1.000. Tras el traspaso, el local puede explicar el costo y el saldo del artículo a la fecha elegida.

## Sprint 5 · Getnet C2C, Point y contingencia

**26 de abril–7 de mayo**

**Como cajero**, quiero saber si puedo volver a intentar un pago sin cobrar dos veces al cliente.

- Con dos equipos encendidos, enviar $8.000 desde la caja al terminal Getnet asignado por C2C. Repetir el ensayo con Mercado Pago Point. Solo el terminal elegido recibe la orden. Una respuesta por otro monto o equipo deja la cuenta en revisión.
- Probar un rechazo definitivo y una pérdida de respuesta después del cobro. El rechazo permite otro intento. Si el resultado es incierto, la caja bloquea todos los medios para ese saldo hasta conciliar. Una aprobación tardía repetida se registra una sola vez.
- Desconectar dos cajas entre sí y de internet antes de iniciar otra venta. Cada una conserva su turno, precios y folios. Solo se permite boleta con **Pago offline**. El cajero cobra $7.000 en el terminal de respaldo y registra el comprobante aprobado **000123**. Sin ese dato, la venta no se cierra.
- Reiniciar y reconectar dos veces. La barra superior muestra el avance mientras el cajero sigue atendiendo. El pago externo se conserva separado del efectivo y la sincronización no instruye otro cobro.

## Sprint 6 · Boleta de Blueline y App to App en Getnet

**10–21 de mayo**

**Como responsable de emisión**, quiero recuperar una boleta si falta papel o se interrumpe la comunicación después del pago.

- Emitir dos ventas simultáneas en cajas Windows distintas. Cada DTE Monitor de Blueline procesa la venta de su caja. Verificar emisor, tipo, folio y total. El comprobante del pago y el folio tributario se registran por separado.
- Probar los avisos al quedar 50 boletas o 2 notas de crédito. Con un único folio de boleta disponible en una caja, iniciar dos operaciones. Solo una puede usarlo. Sin folios utilizables, la caja se detiene antes de cobrar y la otra conserva su rango.
- Verificar con Blueline la firma e impresión de una boleta durante un corte. Reiniciar y recuperar la conexión. El envío se regulariza una vez y conserva el folio asignado. Una solicitud pendiente de emisión sigue visible hasta confirmar el resultado.
- Cobrar desde la aplicación de tamboPOS en Getnet mediante App to App. Hacer dos ventas del mismo monto e interrumpir la segunda. Al reabrir, consultar el detalle por operación. Si solo aparece la primera, la segunda sigue en revisión.
- Confirmado el pago, la API de tamboPOS solicita la boleta a FirmaDTE de Blueline. Retirar el papel y reimprimir en la misma Getnet. Se conserva el folio y la caja Windows no vuelve a emitir.

## Sprint 7 · Descuentos y cupos

**24 de mayo–4 de junio**

**Como cajera de Retail o AABB**, quiero consultar el descuento vigente y mostrar el total que el cliente pagará.

- Seleccionar **Descuento**, ingresar el código y pulsar **Consultar descuento**. El motor de descuentos del backoffice es la única integración de tamboPOS para descuentos. El motor determina las reglas, los productos, los locales, la vigencia, los porcentajes, la acumulación y los cupos.
- En Retail, aplicar un 20 % a una compra de $27.980. La caja indica **Aplicado**, muestra una rebaja de $5.596 y deja $22.384 por cobrar. En AABB, cambiar un producto por otro del mismo precio que queda fuera de la promoción. Consultar de nuevo y confirmar el nuevo total antes de cobrar.
- Intentar reservar el último uso desde dos cajas. Solo una obtiene la reserva. Al cambiar de mes, el motor aplica la vigencia del cupo sin perder reservas en curso. Un pago incierto conserva la reserva y un rechazo definitivo permite liberarla.
- Si el motor no responde, la caja evita aplicar un beneficio nuevo y muestra el importe para que el cliente decida. Repetir la confirmación del pago o recuperar una boleta tardía conserva un solo uso.

## Sprint 8 · Devoluciones, cierre y ventas hacia el ERP

**7–18 de junio**

**Como supervisora**, quiero autorizar cada devolución y dejar constancia de lo que vuelve a bodega.

- Recuperar una venta de tamboPOS, elegir el artículo y seleccionar un motivo. Sin motivo o autorización se bloquea la devolución. Al repetirla se conserva una sola nota de crédito de Blueline vinculada a la venta. El inventario refleja únicamente la mercadería que vuelve físicamente.
- Realizar un arqueo sorpresa y otro al cierre. Para un retiro, identificar a la supervisora y al cajero. Verificar la salida de caja, la entrada en la caja fuerte y las personas que intervinieron.

**Como analista de Finanzas**, quiero explicar cada diferencia y enviar al ERP los importes conciliados.

- Con $20.000 de fondo, $68.450 de ventas en efectivo y un retiro de $40.000, el esperado es $48.450. El cajero declara billetes y monedas por denominación sin ver el esperado. Solo Finanzas compara el conteo con el saldo teórico.
- Con un cobro por verificar, bloquear el cierre del terminal. Tras conciliar, pulsar **Generar cierre en Getnet**. La máquina imprime el comprobante y los totales de débito y crédito se completan por separado. Comprobar que una venta de débito conserva su medio.
- Revisar una venta en efectivo de $3.490 anotada por error como Pago offline. Verificar que no hubo cargo externo. Con autorización, corregir el medio y conservar motivo, responsable y valores anterior y nuevo. El comprobante de otra venta externa se mantiene intacto.
- Validar la ETL de ventas hacia Softland con las cinco vistas de solo lectura y sus 51 campos. Conciliar cabeceras, artículos, pagos, turnos y ventas con efectivo por local y período. Incluir notas de crédito, descuentos, pagos mixtos y vuelto. Repetir la carga con una corrección y una venta tardía. Solo esta última aumenta el recuento y cada pago conserva su venta.

## Sprint 9 · Piloto de Retail, recetas y producción

**21 de junio–2 de julio**

**Como responsable de la tienda piloto**, quiero completar un turno con equipos reales y comprobar la venta, el cierre y las existencias.

- Recibir un traspaso de la central, vender con y sin descuento, devolver un producto y cerrar el turno. Verificar con Finanzas e Inventario que ventas, documentos, pagos, costos y saldos coinciden. Ensayar la recuperación antes de habilitar otra tienda.

**Como responsable de producción**, quiero conocer el costo de cada porción y conservar la receta con la que se preparó.

- Preparar dos hamburguesas de 125,00 g de carne con dos láminas de queso gratis cada una. La demanda total es de 250,00 g y cuatro láminas. Cambiar una receta o un precio de compra después de vender conserva el margen de la venta ya registrada.
- Producir diez unidades y despachar cuatro mediante un traspaso desde la central al local. Al recibirlas quedan seis en origen y cuatro en destino, con los insumos consumidos una sola vez.

## Sprint 10 · AABB, impresoras térmicas y/o pantallas de cocina

**5–16 de julio**

**Como encargado de cocina**, quiero que cada pedido pagado llegue a las estaciones correctas, aunque una impresora falle.

- Tomar un combo en caja y repetir el recorrido desde Getnet. Quitar un ingrediente, sumar un extra y rechazar el primer pago. La comanda sale solo tras aprobar el segundo intento, con el detalle final y el mismo número que recibe el cliente.
- Comprobar las impresoras térmicas de cocina y armado. Sale una copia en cocina y dos en armado. La pantalla de cocina (KDS) muestra una tarjeta por estación. Si se acaba el papel, recuperar solo la copia afectada.
- Marcar **En preparación** y **Preparado** en cada estación. Registrar persona y hora. La entrega queda lista al terminar todas las estaciones. Tras un corte, conciliar lo preparado en papel antes de recuperar los pendientes en pantalla.

## Sprint 11 · Mesas, rondas y pago en Karibu

**19–30 de julio**

**Como garzón**, quiero agregar una ronda y entregar la precuenta sin volver a pedir platos que ya se prepararon.

- Abrir la misma mesa desde dos equipos. Solo queda una cuenta. Enviar dos fondos y luego un postre desde Getnet. Cada estación recibe por impresora térmica y/o pantalla solo lo que le corresponde. Repetir la segunda ronda deja un solo postre.
- Emitir la precuenta. El garzón carece de permiso para aplicar rebajas. Si se anula un plato preparado, registrar el motivo y la autorización y enviar la merma a revisión.

**Como cajera**, quiero registrar quién cobró la mesa y comprobar el pago antes de cerrarla.

- Seleccionar primero al garzón y después el medio de pago. Por una cuenta de $49.400, recibir $50.000 en efectivo muestra $600 de vuelto. En otra mesa pagada en un terminal externo, la caja muestra el comprobante para verificarlo sin volver a cobrar.
- Interrumpir un pago integrado y recuperar la aprobación. La cuenta se cierra una vez al cubrir el saldo. La propina queda separada de la venta y cocina conserva las rondas terminadas.

## Sprint 12 · Canjes por QR y piloto gastronómico

**2–13 de agosto**

**Como encargado del mesón**, quiero entregar una compra ya pagada una sola vez, incluso si dos cajas leen el mismo QR.

- Leer el QR de una compra válida en dos equipos. La primera confirmación genera una venta asociada a la compra y un pedido. La segunda recupera el resultado. La caja no registra un nuevo medio de pago ni otro ingreso.
- Interrumpir la confirmación y volver a consultar. Si el canje sigue incierto, detener una segunda entrega. Un QR inválido no genera venta ni comanda. Si el QR corresponde a un descuento, consultar al motor del backoffice antes de cobrar.
- En el piloto gastronómico, completar un turno de mesón y otro de salón. Medir espera y preparación por estación. Comparar comandas, entregas, pagos, propinas, documentos y consumo de ingredientes con los cierres de ambos locales.

## Sprint 13 · Despliegue gradual y retorno

**16–27 de agosto**

**Como responsable de AABB, Retail o TI**, quiero habilitar cada local cuando su equipo pueda vender, cerrar y recuperarse de una interrupción.

- Preparar los grupos de despliegue para 10 tiendas de Retail, 23 locales de AABB y Karibu. En cada local, comprobar las maestras, los traspasos, los permisos, las impresoras, el soporte de turno y la caja de respaldo. Registrar quién autoriza la apertura.
- Probar 68 cajas a 10 ventas por minuto durante 15 minutos. Deben conciliarse 10.200 ventas. En una prueba independiente, recuperar 20.400 pendientes mientras se reciben 6.800 nuevas. Deben quedar 27.200 operaciones distintas.
- Ensayar el retorno en un local. Detener las ventas nuevas en la caja afectada, anotar la hora del cambio y preservar ventas, cobros por verificar, folios, comandas, traspasos y reservas de descuentos. Activar el respaldo y comprobar que cada operación se consolide una sola vez antes de reanudar el piloto.
- Ampliar el despliegue solo cuando el equipo haya practicado el retorno y las áreas responsables puedan explicar cada diferencia de dinero, documentos e inventario.

## Revisión del 30 y 31 de agosto de 2027

AABB/Retail/TI, Finanzas e Inventario revisan los resultados por local. Distinguen las pruebas simuladas de las realizadas en terreno, identifican qué locales siguen con respaldo y acuerdan qué habilitaciones mantener, aplazar o revertir. Cada incidencia conserva un responsable y una fecha de revisión.
