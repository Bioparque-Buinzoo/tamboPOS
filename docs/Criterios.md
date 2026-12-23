# Cómo validar tamboPOS

Una operación se acepta cuando el equipo demuestra su resultado en caja y comprueba sus efectos en los sistemas que intervienen. Por ejemplo, si se pierde la respuesta después de cobrar, hay que recuperar el pago, verificar el documento tributario y comprobar que el saldo de bodega se rebajó una sola vez.

| Etapa | Funcionales (RF) | Técnicos (RT) | Total |
|---|---|---|---|
| 1 · Venta, inventario, cocina e integraciones | 25 | 11 | 36 |
| 2 · Beneficios, identificación y canjes | 4 | 3 | 7 |
| **Total** | **29** | **14** | **43** |

Cada requisito identifica el hito en que se probará y el área propuesta para validarlo. Si se desarrolla en varias entregas, mantener el mismo código hasta comprobar el flujo completo. Las pruebas describen resultados esperados. La aceptación requiere evidencia de ejecución.

- **Antes de probar**, registrar versión, fecha, local, equipo, perfil y datos de entrada. Identificar qué partes de la operación se simulan y qué equipos se usan en terreno.
- **Al terminar**, registrar el resultado observado, las diferencias, los saldos antes y después y el nombre de quien acepta. Ante un reenvío, comprobar también los efectos en caja, cocina, bodega y finanzas.
- **Al compartir evidencia**, usar cuentas ficticias y ocultar datos personales, contraseñas, tokens y datos de tarjeta.

## Portal e inicio de sesión

Registrar el local y la estación asignados, el equipo utilizado, las opciones visibles y el destino elegido. Repetir el ingreso en el portal, la caja Windows y el dispositivo Android según corresponda.

| Caso | Situación de prueba | Resultado esperado |
|---|---|---|
| ACC-01 | Iniciar sesión como cajero de una sola tienda. | Se abre directamente la caja del local autorizado. |
| ACC-02 | Habilitar Restaurante y Cocina para la misma cuenta. | El selector muestra ambos módulos y lleva al elegido. |
| ACC-03 | Ingresar con una cuenta verificada sin asignaciones. | El portal explica que la cuenta carece de accesos y permite cambiar de usuario. |
| ACC-04 | Habilitar un módulo en dos locales. | Un equipo libre permite elegir local. Una caja asignada limita la elección a su local. |
| ACC-05 | Conceder dos permisos administrativos del mismo ámbito. | Administración aparece una vez y permite las dos acciones. |
| ACC-06 | Intentar abrir Administración directamente con un perfil de Cocina. | Se deniega el acceso tanto a la vista como a los datos privados. |
| ACC-07 | Retirar un permiso mientras el selector está abierto. | El portal comprueba el permiso al confirmar y actualiza las opciones. |
| ACC-08 | Interrumpir la consulta de permisos. | El usuario solo puede reintentar o salir. |
| ACC-09 | Asignar dos estaciones al usuario y limitar el equipo a Parrilla. | Tanto la pantalla de cocina como la API limitan el acceso a Parrilla. |
| ACC-10 | Desconectar una caja con un turno válido. | Conserva los permisos del turno para operar en contingencia. El portal impide habilitar nuevos accesos. |
| ACC-11 | Cambiar de cuenta en un equipo compartido. | El nuevo usuario ve sus opciones. El turno y las ventas anteriores conservan a su responsable. |
| ACC-12 | Abrir la portada en escritorio y móvil. | «Iniciar sesión» permanece visible y la demostración comercial no genera ventas reales. |

Sistemas y Operaciones validan ACC-01 a ACC-05. Desarrollo y Cocina comprueban ACC-06 a ACC-09. Soporte y los usuarios del piloto prueban ACC-10 a ACC-12.

## Pruebas de integración de restaurante y caja

Alimentos y Bebidas (AABB), Karibu e Inventario deben acordar quién puede pausar la venta de un producto, cómo registrar una merma y qué hacer con las últimas unidades durante un corte.

| Caso | Operación | Evidencia de aceptación |
|---|---|---|
| TI-01 | Aplicar un 30 % a un plato de $8.000, con una bebida excluida de $2.000. Cambiar el plato por otro de igual precio sin beneficio. | El total por cobrar pasa de $7.600 a $10.000. La versión anterior queda invalidada. |
| TI-02 | Perder la respuesta de un pago, intentar cobrar por otro canal y recuperar dos veces la aprobación. | Un pago y un cierre. Toda diferencia de monto o terminal obliga a conciliar. |
| TI-03 | Preparar dos hamburguesas con 125 g de carne y dos láminas de queso gratis por unidad. Quitar una y agregar un sándwich con 125 g de carne. | Las láminas bajan de cuatro a dos. Con 200 g de carne disponibles faltan 50 g. |
| TI-04 | Reservar dos veces los mismos 250 g con una sola clave. Simular un pago incierto y después confirmar dos veces. Repetir en otro pedido con rechazo definitivo. | La reserva se mantiene mientras haya duda. La aprobación descuenta 250 g una vez. El rechazo permite liberar la reserva. |
| TI-05 | Pausar las papas en un local y pedir un combo que las incluya en dos locales. | Solo se detiene la venta en el local afectado. Se conserva el saldo físico y se comprueba la disponibilidad antes de reanudar. |
| TI-06 | Confirmar un combo con cocina y armado, cambiar la ruta de impresión y reenviar. | Se conservan dos tarjetas y tres copias con los destinos iniciales. Reimprimir una copia no genera otra preparación. |
| TI-07 | Terminar la tarea de cocina antes de la de armado y recuperar un evento atrasado. | Cocina conserva el estado alcanzado. La ronda queda lista al terminar armado. |
| TI-08 | Intentar abrir dos veces la mesa 12. Confirmar una ronda de dos fondos y otra de un postre. Repetir la segunda y enviar un cambio con la versión anterior. | Una cuenta, dos fondos y un postre. El operador debe revisar el cambio enviado con la versión anterior. |
| TI-09 | Anular dos veces un plato ya preparado. | Se conserva la línea original y se abre una sola revisión de merma sin reponer los ingredientes automáticamente. |
| TI-10 | Dos cajas aisladas venden la misma última unidad. Reenviar dos veces cada venta. | Se conservan dos ventas distintas y se identifica una unidad por conciliar. |

## Contingencia y capacidad

En M1, simular un corte que deje a cada caja aislada de la nube y de las demás cajas. En M2 y M3, comprobar el terminal de respaldo, las impresoras y la emisión de boletas con Blueline. Antes del piloto, medir la carga durante la venta y la recuperación. Estas pruebas cubren RF-POS-06, RT-ARQ-02, RT-DTE-01, RT-DTE-02, RT-PAG-03 y RT-ERP-01.

| Caso | Procedimiento | Condición de aceptación |
|---|---|---|
| OFF-01 | Aislar dos cajas Windows de AWS y entre sí. Probar boleta, factura, pago integrado y Pago offline. | Solo se admite boleta con Pago offline y folios válidos. Cada caja conserva precios y saldos propios y puede vender de forma independiente. |
| OFF-02 | Registrar $7.000 en terminal externo. Intentar cerrar con comprobante vacío, luego con `000123`. | Un bloqueo inicial, referencia completa en texto y un solo pago externo confirmado. No se suma a efectivo. |
| OFF-03 | Perder la respuesta de C2C y pasar a contingencia. Después repetir con una aprobación externa sin comprobante disponible. | El intento previo incierto impide un segundo cargo. Si hay aprobación, preservar el caso y recuperar la referencia sin volver a cobrar. |
| OFF-04 | Simular un folio disponible y dos intentos concurrentes en la misma caja. Reiniciar y probar en otra con su propio rango. | Un único intento autorizado en la primera. Al agotar el saldo, un intento nuevo se detiene antes de cobrar. La segunda conserva su saldo. |
| OFF-05 | Simular horas transcurridas con folios suficientes y agotamiento rápido con tráfico alto. Probar alerta, restricción de vigencia, reposición y cambio de disco. | Solo el saldo válido y verificable habilita nuevas boletas. No hay un tope de horas ni reutilización de rangos restaurados. |
| OFF-06 | Reiniciar tras entregar el TXT. Perder un acuse de AWS. Reenviar dos veces e introducir un comprobante repetido. | Una venta y sus efectos una vez. La misma referencia con datos distintos genera revisión. El terminal no recibe otra orden. |
| OFF-07 | Vender en Fast Food con cocina Android aislada y comandas impresas. Recuperar el servicio. Comprobar una mesa de Karibu durante otro corte. | Evitar doble preparación, identificar caja de origen y conservar la mesa bajo una caja responsable. |
| OFF-08 | Simular 68 cajas a 10 ventas/min por 15 min. Luego probar 20.400 atrasadas más 6.800 nuevas en 10 min como objetivo de estrés independiente. | En el primer ensayo, conciliar 10.200 ventas. En el segundo, 27.200 sin pérdida ni doble registro. Medir el tiempo real de recuperación y los percentiles de latencia. |

## Etapa 1 · Ensayos por equipo y bodega

Registrar cada prueba con su código y el requisito que valida. Al ensayar una operación repetida, comparar el número de registros y los saldos de ambos extremos antes de aprobarla.

### Cobros Getnet y operación de cocina

Operaciones y Finanzas comprueban los cobros iniciados desde el terminal Getnet (App to App, A2A) y desde la caja (C2C). AABB y Karibu validan las comandas con el equipo de cocina. TI verifica que la pantalla de cocina (KDS) identifique la estación correcta y recupere los pedidos tras un corte.

| Caso | Hito y requisito | Acción de prueba | Resultado exigido |
|---|---|---|---|
| A2A-01 | M2 · RF-POS-05, RT-PAG-01 | Desde un terminal asignado al local A, abrir una cuenta e intentar seleccionar otra del local B. | Solo se cobra la cuenta del local A. Se conserva operador, turno, local y bodega. El monto se entrega automáticamente a la app de pago. |
| A2A-02 | M2 y M5 · RF-INV-02, RF-POS-04 | Vender dos porciones por $8.000 desde la máquina. Repetir dos veces la aprobación. | Un pago de $8.000, una cuenta cerrada, una venta y una rebaja de 0,250 kg para la receta de prueba. Ningún consumo en el otro local. |
| A2A-03 | M2 y M6 · RT-PAG-01, RF-RES-05 y 06 | Interrumpir la app al pagar una mesa y reabrirla. Conciliar por referencia. | El intento sobrevive. Solo la confirmación completa cierra la cuenta. Se conservan garzón, descuento y propina. Las rondas no se reimprimen. |
| C2C-01 | M2 · RT-PAG-01 | Desde caja enviar $8.000 al equipo asignado, con otro terminal activo en paralelo. | Solo el equipo elegido recibe la instrucción. Una respuesta de otro terminal o por otro importe exige revisión y no cierra la cuenta. |
| C2C-02 | M2 · RF-POS-06, RT-PAG-03 | Probar primero un rechazo definitivo y luego un corte después de que la máquina haya cobrado. | El rechazo permite otro intento. Ante la duda se bloquea recobrar incluso por App to App o manual. La aprobación tardía se aplica una vez. |
| C2C-03 | M2 y M3 · RT-PAG-01, RT-DTE-01 | Repetir la respuesta aprobada de una venta cuyo DTE sigue pendiente. | Saldo cero, un pago y una venta. Se recupera el DTE por separado. El cuadre y la ETL conservan una sola referencia. |
| KDS-01 | M5 · RF-POS-04, RF-IMP-01 | Iniciar un combo, rechazar el pago y aprobar el segundo intento. | Antes del pago no hay pedido. Después aparecen una tarjeta por estación, una copia de cocina y dos de armado con el mismo número. |
| KDS-02 | M5 · RF-IMP-03 | Iniciar y terminar un pedido desde dos equipos. Cortar la red y repetir los eventos al reconectar. | CONFIRMADO → EN PREPARACIÓN → PREPARADO. Se registran operador, estación y horas. No hay retroceso, preparación duplicada ni cambios en otro local. |
| KDS-03 | M6 · RF-RES-02, RF-IMP-02 | Pedir dos rondas para estaciones distintas. Desconectar una impresora y luego cerrar la cuenta. | Cada estación recibe solo las partidas que debe preparar antes del cobro. Las demás estaciones continúan operando. Cerrar no crea nuevos trabajos. |

### Bodegas e inventario

Supply Chain valida cantidades y saldos, Finanzas comprueba costos y TI sigue cada movimiento desde el envío hasta la actualización del inventario, incluida la tabla intermedia.

| Caso | Hito y requisito | Acción de prueba | Resultado exigido |
|---|---|---|---|
| TRA-01 | M4 · RF-INV-04 y 05 | Crear, enviar, escanear y preparar una solicitud. Intentar recibir antes de despachar. Completar el recorrido ABIERTA → ENVIADA → EN PROCESO → DESPACHADA → RECEPCIONADA. | Se rechaza el salto de estado. Se registran ambas bodegas y el responsable y la hora de cada cambio. La salida y la entrada se aplican una vez. |
| TRA-02 | M4 · RF-INV-04 | Buscar, filtrar y exportar los 19 campos de la solicitud 6629. | Debe haber 42 líneas, 19 con diferencia de despacho y ninguna con diferencia de recepción. Se conservan los comprobantes de salida `0000000000463` y entrada `0000000000434`, con las cantidades en su unidad de origen. |
| TRA-03 | M4 · RF-INV-04, RT-ERP-03 | Desde 20 kg de origen y 2 kg de destino, solicitar 10 kg, despachar 9,50 kg, recibir 9,25 kg y repetir el acuse. | 10,50 kg en origen, 11,25 kg en destino y 0,25 kg en tránsito pendiente. Total 22 kg. Una recepción sin duplicados. |
| ENT-01 | M4 · RT-ERP-02 | Iniciar sesión y usar X-Token. Enviar la misma guía y línea de prueba a las sucursales 91 y 38, además de otra línea a la 91. | Tres claves distintas y movimientos en las bodegas correctas. Verificar folio, costo, unidad, fecha, cantidad y acuse por fila. |
| ENT-02 | M4 · RT-ERP-02, RF-INV-06 | Con 10 kg iniciales, aplicar 1,25 kg. Perder la respuesta después de guardar y repetir antes de marcar la interfaz. | Stock de 11,25 kg, un movimiento, un efecto sobre costo y acuse recuperado. El estado pasa a Y y se registra la fecha de carga. Un reenvío con datos distintos queda en revisión. |
| ENT-03 | M4 · RF-COS-01, RT-ERP-02 | Probar SKU sin unidad, token vencido, costo de $1.450,75 y misma clave con cantidad distinta. Comparar SQL Server, MySQL, JSON y POS. | Registrar pérdida de precisión si ocurre. Los rechazos por conflicto o falta de mapeo no deben marcar Y. Conciliar la política de redondeo antes del corte. |

**Criterio de salida.** Adjuntar por prueba el resultado real y el esperado, la referencia de pago o de movimiento, el saldo o estado antes y después y la aprobación del área. No incluir contraseñas, tokens ni datos de tarjeta.

## Beneficios vigentes y cupo mensual

Antes de migrar una sucursal, ejecutar BEN-01 a BEN-11 para los beneficios que ofrece. Probar los descuentos tanto en la venta de mesón como en la precuenta del restaurante. Conciliar el importe rebajado con el total cobrado y el documento tributario.

Las pruebas cubren RF-DES-01 y 02, RT-INT-01 y 02, RF-RES-03 y 05, RT-PAG-01 y 02 y RT-ERP-01. El cupo mensual se valida en M8 con BEN-12. Cuando el cliente ya pagó su comida en la web, la caja valida el canje sin cobrar de nuevo (RF-DES-03 y RT-INT-03).

| Caso | Situación | Evidencia de aceptación |
|---|---|---|
| BEN-01 | Emitir una solicitud de tres entradas de colaborador, sin registrar el ingreso. | Tres tickets y una orden compartida. Aunque existe el código de visita, la emisión sola no activa el descuento 103. |
| BEN-02 | Registrar y repetir un ingreso con el producto 125. Probar el 230, un canal distinto de `company-sales` y una orden impaga. | En la configuración de prueba, solo se activa el beneficio con una orden pagada del canal habilitado y un ingreso válido para 125 o 230. La clave de regla, RUT y día conserva un único beneficio. El historial distingue orden, ingreso y compra. |
| BEN-03 | Consultar 106 y 107 con padrón vigente, una persona bloqueada y otra sin visita. Simular fallo de sincronización del día. | Se respeta la asignación de cada local y el bloqueo. El beneficio recurrente no depende del ingreso. Un padrón desactualizado no genera nuevos beneficios diarios. |
| BEN-04 | Probar pase anual, Padrinos y Araucana con distintos perfiles de comprador y visitante. Revisar Cumpleaños contra su configuración vigente. | Se usa el perfil correcto y, cuando aplica, el producto generador. Una referencia de otra persona no autoriza el descuento. Verificar también la alternativa de pasaporte habilitada. |
| BEN-05 | Crear un beneficio manual futuro y un recurrente con excepción individual. Solicitar el retiro primero para una sucursal y luego globalmente. | Habilitación en la fecha y sucursal correctas. Se respeta la excepción. La revocación impide nuevas reservas. Una operación ya cobrada se concilia sin borrar el historial. |
| BEN-06 | Con un uso disponible, dos locales o caja y App to App intentan reservarlo a la vez. Repetir la petición ganadora y otra con igual clave e importe distinto. | Solo una reserva válida. El reenvío idéntico devuelve la misma referencia y el cambio de contenido produce conflicto. La otra caja revisa el total antes de cobrar. |
| BEN-07 | Cotizar el 30 % sobre $10.000. Cambiar el producto o importe antes de pagar y probar también la precuenta en Karibu. | Se invalida la cotización anterior. Si el nuevo producto no califica se elimina la rebaja. El garzón no adquiere permiso para aplicar descuentos. |
| BEN-08 | Cobrar $7.000 netos desde Getnet. Perder la respuesta, intentar liberar y recuperar la aprobación dos veces. En otra cuenta probar rechazo definitivo. | El pago incierto mantiene la reserva. Un uso y una venta al confirmar. El rechazo definitivo permite liberar. Verificar que el paso de medianoche no descarta la primera reserva. |
| BEN-09 | Registrar con la boleta pendiente. Completarla después y repetir el envío. Probar monto de descuento cero y sucursales con folios iguales. | Historial con venta, operador y boleta correctos. El DTE tardío no suma un uso. Revisar montos cero. Los $3.000 rebajados no forman parte de los pagos de $7.000. Verificar Boffice y aviso único cuando corresponda. |
| BEN-10 | Probar anulación de entrada antes y después del ingreso al parque, devolución total de una venta y repetición de una nota de crédito. | Se distinguen restitución de entrada, revocación de beneficio y reversa del uso. Conservar autorizaciones y aplicar una sola vez la política de restitución aprobada. |
| BEN-11 | Simular una sucursal Restô caída durante el corte con uso reciente. Reintentar el retiro y ensayar la vuelta atrás. | Se postergan los cupos compartidos sin conciliar. Verificar porcentaje anterior en cero y saldo trasladado antes de abrir el nuevo canal. Un retorno respeta los usos ya confirmados. |
| BEN-12 | Agotar la regla mensual aprobada, cruzar la medianoche de fin de mes en Chile y revisar los saldos diarios y anuales. | Se reinicia solo el contador definido, sin alterar el cupo anual de entradas, duplicar reservas pendientes ni regalar usos por sucursal. |

Para cada caso, registrar identificadores de prueba, hora, local, versión, detalle de la reserva, venta y comprobante cuando corresponda. El responsable del beneficio acepta la elegibilidad. Operaciones confirma el flujo de caja. Finanzas valida descuentos y pagos. Usar datos ficticios y ocultar identificadores personales en las capturas.

## Etapa 1 · Venta y caja

### RF-POS-01 · Venta en pantalla

**Hito M1.** Vender con el perfil de cajero en una tienda de Retail, un mesón de comida rápida y el restaurante.

**Prueba de aceptación.** Con el mismo artículo habilitado en los tres locales de prueba, cada venta conserva su caja, local, turno, cajero, cantidad y precio vigente.

**Área propuesta.** Operaciones.

### RF-POS-02 · Devoluciones y notas de crédito

**Hito M3.** Seleccionar el motivo de devolución, exigir autorización del supervisor y ajustar el inventario cuando corresponda.

**Prueba de aceptación.** Intentar devolver un artículo sin autorización. La caja bloquea el ajuste. Tras la autorización se conservan la venta de origen, el motivo, el supervisor, la nota de crédito y el movimiento de stock aplicable. Repetir la solicitud no duplica el ajuste.

**Área propuesta.** Finanzas.

### RF-POS-03 · Combos y venta adicional

**Hito M5.** Configurar menús, extras, opciones con o sin ingredientes y sugerencias en pantalla.

**Prueba de aceptación.** Quitar un ingrediente, aceptar un extra pagado y rechazar otra sugerencia. El total cobra el extra una vez y la comanda muestra la composición final.

**Área propuesta.** AABB.

### RF-POS-04 · Pedido de mesón

**Hito M5.** Liberar la comanda al confirmar el pago y entregar al cliente su número de pedido destacado.

**Prueba de aceptación.** Un pago rechazado no envía el pedido. Al confirmar, cocina y armado reciben el mismo número que figura destacado en el comprobante del cliente.

**Área propuesta.** AABB.

### RF-POS-05 · Corta filas en mesón

**Hito M5.** Tomar pedidos en un terminal Getnet y aplicar el mismo ruteo que en caja.

**Prueba de aceptación.** El operador registra el pedido móvil. Tras confirmar el pago, se emiten las copias configuradas y el pedido aparece una sola vez en el cierre.

**Área propuesta.** AABB y TI.

### RF-POS-06 · Continuidad de venta

**Hito M2.** Vender sin internet solo con boleta, medio Pago offline y número de comprobante de una máquina externa.

**Prueba de aceptación.** Simular la pérdida de la integración antes del cobro. La caja exige la referencia del comprobante externo, conserva la venta tras reiniciar y la sincroniza una vez. Un intento incierto sigue pendiente.

**Área propuesta.** Tesorería.

### RF-POS-07 · Cierre ciego

**Hito M1.** El cajero declara los billetes y monedas por denominación. Finanzas compara el efectivo contado y entregado con el fondo de apertura más las ventas en efectivo y menos los retiros.

**Prueba de aceptación.** Con fondo de $20.000 y una venta en efectivo de $8.000, el cajero declara $27.500 sin ver el esperado. Finanzas ve $28.000 esperados y un faltante de $500. El fondo no se suma a las ventas.

**Área propuesta.** Finanzas.

## Etapa 1 · Salón de Karibu

### RF-RES-01 · Mapa del salón

**Hito M6.** El garzón abre mesas y distingue las libres de las ocupadas.

**Prueba de aceptación.** Dos garzones intentan abrir la misma mesa a la vez. Se conserva una cuenta activa y ambos ven su estado al actualizar.

**Área propuesta.** Karibu.

### RF-RES-02 · Comanda incremental

**Hito M6.** Enviar sucesivas rondas a las estaciones correspondientes antes del cobro.

**Prueba de aceptación.** Enviar dos platos y agregar un postre. La segunda ronda imprime solo el postre en su estación y la cuenta conserva los tres ítems.

**Área propuesta.** Karibu y Cocina.

### RF-RES-03 · Precuenta y descuentos

**Hito M6.** El garzón emite la precuenta y el cajero puede aplicar el descuento autorizado.

**Prueba de aceptación.** Una precuenta sin descuento refleja los consumos. El garzón no puede alterar el precio. La versión descontada identifica al cajero y el nuevo total.

**Área propuesta.** Karibu y Finanzas.

### RF-RES-04 · Cobro en mesa

**Hito M6.** Registrar el cobro no integrado en modo calculadora y remitir pago y precuenta a caja.

**Prueba de aceptación.** El garzón entrega la referencia del pago y la precuenta. La cuenta sigue pendiente de cierre en caja y no se genera otra solicitud de pago.

**Área propuesta.** Karibu.

### RF-RES-05 · Cierre por garzón

**Hito M6.** En caja, elegir primero al garzón que cobró la mesa y después el medio de pago. Si fue efectivo, ingresar el importe recibido para calcular el vuelto. Si se pagó en un terminal externo, verificar el comprobante. Registrar por separado la propina y el descuento.

**Prueba de aceptación.** Para $20.000 de consumo, $2.000 de descuento y $1.500 de propina, caja registra $18.000 de venta y $1.500 de propina. Al recibir $20.000 en efectivo, muestra $500 de vuelto. En otra cuenta del mismo importe pagada con tarjeta, muestra el comprobante. Ambas identifican a garzón y cajero.

**Área propuesta.** Karibu y Finanzas.

### RF-RES-06 · Pedido móvil de salón

**Hito M6.** Tomar pedidos desde Getnet y emitir las comandas de la mesa por estación.

**Prueba de aceptación.** Agregar una segunda ronda desde el terminal. La cuenta abierta recibe los ítems nuevos sin reenviar los anteriores ni exigir el pago anticipado.

**Área propuesta.** Karibu y TI.

## Etapa 1 · Inventario, recetas y producción

### RF-INV-01 · Maestro de artículos

**Hito M4.** Distinguir artículos de compra, venta y compra/venta.

**Prueba de aceptación.** Dar de alta un artículo de cada tipo. Solo se ofrecen para venta los tipos habilitados y se respeta la unidad definida.

**Área propuesta.** Inventario.

### RF-INV-02 · Recetas e ingredientes

**Hito M5.** Rebajar los insumos según la receta asociada al producto vendido.

**Prueba de aceptación.** Con una receta de 0,125 kg por porción, vender dos porciones descuenta 0,250 kg. Reprocesar la venta mantiene una única rebaja.

**Área propuesta.** Inventario y AABB.

### RF-INV-03 · Producción y traslado

**Hito M5.** Registrar el producto terminado donde se produce y transferirlo al local de destino.

**Prueba de aceptación.** Producir diez unidades en Palafito y recibir cuatro en Doña Marce. Sin saldo inicial ni merma, quedan seis en origen y cuatro en destino, con sus movimientos vinculados.

**Área propuesta.** Producción y Bodega.

### RF-INV-04 · Transferencias entre bodegas

**Hito M4.** Conservar los cinco estados, responsables, observaciones y cantidades por línea.

**Prueba de aceptación.** Solicitar 10 kg, despachar 9,5 kg y recibir 9,25 kg. Cada transición registra usuario y hora. Se muestran por separado 0,5 kg no despachados y 0,25 kg de diferencia en recepción.

**Área propuesta.** Supply Chain.

### RF-INV-05 · Red de bodegas

**Hito M4.** Gestionar las bodegas centrales, la de producción y las de cada local.

**Prueba de aceptación.** Desde el catálogo de bodegas validado, transferir entre central y local. Solo cambian los saldos de las ubicaciones involucradas y queda un identificador de traslado.

**Área propuesta.** Supply Chain.

### RF-INV-06 · Recepciones automáticas

**Hito M4.** Actualizar el disponible al recibir mercancía y vincular el ingreso con sus consumos.

**Prueba de aceptación.** Con 10 kg iniciales, ingresar 1,25 kg desde Softland y repetir el envío. Deben quedar 11,25 kg. Tras consumir 0,25 kg quedan 11 kg y se puede rastrear el origen.

**Área propuesta.** Bodega y TI.

## Etapa 1 · Costos, kardex y rentabilidad

### RF-COS-01 · Kardex valorizado

**Hito M4.** Calcular costo promedio ponderado y conservar el valor a la fecha de cada movimiento.

**Prueba de aceptación.** Dos unidades a $1.000 y tres a $1.500 dejan cinco unidades a $1.300 de promedio. Consultar la fecha anterior al segundo ingreso conserva el costo de $1.000.

**Área propuesta.** Contabilidad.

### RF-COS-02 · Costo por local

**Hito M4.** Consultar costo de cada producto por local y fecha.

**Prueba de aceptación.** Cargar movimientos distintos en dos locales. El informe de cada uno coincide con su kardex a la fecha de corte y no mezcla saldos.

**Área propuesta.** Contabilidad.

### RF-COS-03 · Rentabilidad por producto

**Hito M5.** Cruzar el precio de venta con el costo histórico de compra o receta en cada local.

**Prueba de aceptación.** Para un artículo directo y otro elaborado, reproducir el margen con los costos y la receta de la fecha. Una compra posterior no modifica el cálculo histórico.

**Área propuesta.** Contabilidad y Control.

## Etapa 1 · Impresión y ruteo de comandas

### RF-IMP-01 · Impresión en Fast Food

**Hito M5.** Emitir una copia en cocina y dos en el mesón de armado.

**Prueba de aceptación.** Un pedido pagado produce tres impresiones en dos impresoras con un único número de pedido. Reprocesar la confirmación no crea otro juego de copias.

**Área propuesta.** Cocina y Armado.

### RF-IMP-02 · Impresión en Karibu

**Hito M6.** Distribuir platos y menús en paralelo a armado y a las estaciones configuradas.

**Prueba de aceptación.** Una ronda con parrilla, plato frío y postre llega a cada estación con sus ítems. Armado recibe la vista convenida y el fallo de una impresora no repite las otras.

**Área propuesta.** Cocina de Karibu.

### RF-IMP-03 · Reglas de impresión

**Hito M5.** Permitir a TI configurar impresoras por local, caja y categoría.

**Prueba de aceptación.** Cambiar la ruta de una categoría para una sola caja. El pedido de control va al nuevo destino y otra caja mantiene su ruta. El cajero no puede modificarla.

**Área propuesta.** TI.

## Etapa 1 · Nube y continuidad

### RT-ARQ-01 · Comunicación directa con la nube

**Hito M1.** Cada terminal descarga sus maestros y publica transacciones sin un servidor central dentro del parque.

**Prueba de aceptación.** Desde una conexión con internet y sin acceso a servidores del parque, una caja se inicializa, obtiene el catálogo autorizado y publica una venta de prueba.

**Área propuesta.** TI.

### RT-ARQ-02 · Operación autónoma

**Hito M2.** Operar cada caja de forma independiente mientras disponga de folios utilizables. Persistir las ventas y sincronizar al volver internet.

**Prueba de aceptación.** Desconectar dos cajas entre sí y de AWS, vender hasta el último folio de una de ellas, reiniciar y recuperar la conexión dos veces. Las ventas y saldos de la otra permanecen independientes. Aplicar OFF-01 a OFF-06.

**Área propuesta.** TI y Finanzas.

### RT-ARQ-03 · Administración de 34 locales

**Hito M1.** Distribuir catálogos, precios y configuraciones desde un punto central.

**Prueba de aceptación.** Configurar 34 locales de prueba y publicar un cambio para uno. Solo sus cajas aplican la versión y una caja desconectada la recupera al volver.

**Área propuesta.** TI y Comercial.

## Etapa 1 · Documentos tributarios

En las cajas Windows, DTE Monitor de Blueline recibe un TXT por documento. Las ventas iniciadas en un terminal Getnet usan FirmaDTE de Blueline y deben imprimir la boleta en el mismo terminal. Probar ambos circuitos y su recuperación por separado.

### RT-DTE-01 · Facturación electrónica

**Hito M3.** Integrar DTE Monitor de Blueline por TXT, vincular el resultado y conciliar antes de reenviar.

**Prueba de aceptación.** En el ambiente de pruebas, entregar un TXT válido a DTE Monitor y vincular el documento por referencia, emisor, tipo, monto y folio. Si se pierde la confirmación, conciliar antes de repetir.

**Área propuesta.** Contabilidad y TI.

### RT-DTE-02 · Emisión local y recuperación

**Hito M3.** Validar con Blueline la emisión local de boletas, el saldo de folios por caja y la regularización al volver internet.

**Prueba de aceptación.** Aislar la caja con su DTE Monitor y probar emisión, firma e impresión con los folios autorizados. Verificar saldo y envío al recuperar la conexión. Un TXT pendiente no equivale a una boleta emitida.

**Área propuesta.** Contabilidad y TI.

### Pruebas de emisión con Blueline

RT-DTE-01 y RT-DTE-02 · M0 para factibilidad, M3 para homologación. Casos propuestos, pendientes de ejecución con la versión de Blueline que se instalará. Identificar emisor, ambiente y equipo en cada ensayo.

| Caso | Acción en laboratorio | Evidencia esperada |
|---|---|---|
| DTE-01 | Entregar un TXT oficial por cada tipo acordado, incluyendo boleta, factura y nota de crédito cuando apliquen. | Coinciden venta, referencia, emisor, tipo, folio y totales. Verificar la referencia del documento corregido. Registrar evidencia de cada resultado del proveedor. |
| DTE-02 | Simular un TXT incompleto y un error de esquema o firma con ejemplos autorizados. | El Monitor solo procesa un TXT completo. El error queda asociado al trabajo y bloquea repeticiones automáticas. Preservar el pago. |
| DTE-03 | Detener el Monitor y reiniciar la caja después de publicar el TXT. Simular también una salida tardía. | Recuperar el trabajo sin volver a entregar el TXT hasta conocer el resultado inicial. Resolver por evidencia del proveedor o escalar a revisión. |
| DTE-04 | Interrumpir internet. Probar emisión con un folio, reinicio, agotamiento y reposición por caja. Recuperar la conexión dos veces. | Sin corte por horas. Verificar la firma, saldo, folio y envío efectivo. Un solo documento por operación, sin reutilizar el rango. |
| DTE-05 | Retirar el papel después de generar un documento. Reponerlo y pedir copia. | La copia reutiliza la referencia y el folio original. No se genera otra venta, cobro, emisión ni rebaja. |
| DTE-06 | Emitir dos ventas simultáneas en dos cajas del mismo local. Usar una app Getnet y repetir la notificación de un pago en C2C. | Identificar un responsable por trabajo. Dos ventas distintas generan dos documentos sin cruce de impresoras ni de folios. La respuesta repetida no agrega un tercero. |
| DTE-07 | Originar una venta en la Getnet, quitar papel e interrumpir la comunicación una vez aprobado el pago. | La boleta se recupera e imprime en la misma Getnet. Registrar la fuente tributaria y verificar que el PC no vuelva a emitir ni imprimir el documento. |
| DTE-08 | Registrar $10.000 menos $3.000 de descuento, $7.000 pagados y una confirmación de folio posterior al cierre del turno. | Una venta, un beneficio, un cobro y un documento de $7.000. Conciliar la fecha original en la ETL, Boffice y Softland sin duplicar el movimiento ni alterar el cierre. |

## Etapa 1 · Medios de pago

### RT-PAG-01 · Getnet C2C y App to App

**Hito M2.** Instruir el pago por C2C desde el POS y por App to App desde la máquina Getnet. Probar cada canal de forma independiente.

**Pruebas de A2A-01 a 03 y C2C-01 a 03.** En equipos de laboratorio, probar aprobación, rechazo definitivo y pérdida de respuesta. Comparar la referencia del terminal con un único cobro en el cierre.

| Canal | Prueba que se debe repetir | Evidencia de aceptación |
|---|---|---|
| C2C | Confirmar la asignación de dos equipos. Perder el retorno con y sin `idPosTxs`. Consultar por ese identificador o por `customId`. Simular el error 2115 y consultar al POS antes del cierre. | La caja distingue el acuse de recibo, la operación en proceso y la aprobación de la venta. La consulta recupera el intento correcto o lo deja en revisión. Nunca se reenvía la venta por vencimiento. |
| App to App | En cada modelo declarado, hacer dos ventas del mismo monto con tickets distintos. Interrumpir Android en la segunda. Reabrir, consultar Detalle de Venta y repetir con detalle vacío o ambiguo. | Solo se aplica una coincidencia inequívoca. La consulta exitosa sin evidencia de venta mantiene el bloqueo. Adjuntar versión, modelo y mediciones de memoria y CPU al expediente ISV. |
| Ambos | Pedir el cierre del terminal con un cobro por verificar. Resolver el intento, ejecutar el cierre autorizado y contrastar el resultado con el registro previo. | tamboPOS bloquea el cierre mientras haya dudas. Tras conciliar, verificar el comprobante de cierre y los totales separados de débito y crédito. Conservar el comprobante aunque ya no esté en el equipo. La declaración de turno sigue siendo ciega y el DTE conserva su propio estado. |

Guardar por caso la hora, el canal, la versión, las referencias de laboratorio y el resultado en cuenta, terminal y cuadre. Omitir datos de tarjeta, tokens y respuestas completas. Verificar la impresión por separado con DTE-06 y DTE-07.

**Área propuesta.** Tesorería y TI.

### RT-PAG-02 · Point en la nube

**Hito M2.** Integrar Mercado Pago Point sin cable entre caja y terminal.

**Prueba de aceptación.** Con el terminal correcto asignado a la caja, probar un cobro y repetir su confirmación. El pago de Point se concilia una vez contra la venta.

**Área propuesta.** Tesorería y TI.

### RT-PAG-03 · Pago de mesón en contingencia

**Hito M2.** En Fast Food, registrar el cobro externo aprobado con Transbank u otro proveedor y exigir el número de comprobante.

**Prueba de aceptación.** Exigir aprobación externa y comprobante `000123`. Comprobar que se preserven ceros, monto y terminal y que no vuelva a cobrarse al recuperar internet.

**Área propuesta.** AABB y Tesorería.

## Etapa 1 · Softland

### RT-ERP-01 · Origen de la ETL de ventas

**Hito M3.** Exponer cabeceras, ítems, pagos, turnos y ventas con efectivo para consolidar en `ventas_resto` y alimentar los procesos hacia Softland.

**Prueba de aceptación.** En un entorno aislado, extraer, transformar y cargar (ETL) un período con ventas, descuentos, devoluciones, pagos mixtos y vuelto. Releerlo con una corrección y una venta tardía. Comparar los resultados por local y flujo.

| Caso | Verificación | Condición de aceptación |
|---|---|---|
| ETL-01 | Consultar las cinco vistas por local y período. | Se identifican los locales y flujos, incluso en períodos sin ventas. |
| ETL-02 | Revisar los 51 campos. | Cada campo conserva nombre, tipo, significado y tratamiento de valores nulos o cuenta con una excepción aprobada. |
| ETL-03 | Comprobar las claves y agrupaciones. | La cabecera es única por local, tipo y número. Las cantidades por artículo y los importes por pago se conservan al agrupar. |
| ETL-04 | Cruzar cabeceras, líneas y pagos. | Las claves son únicas y cada línea o pago tiene su cabecera. |
| ETL-05 | Comparar el cierre con documentos, artículos y pagos. | Los totales coinciden por local y día, incluidas notas de crédito, pagos mixtos, descuentos y vuelto. |
| ETL-06 | Repetir la carga con una corrección y una venta tardía. | Se actualiza la venta corregida. Solo la venta nueva aumenta el recuento. |
| ETL-07 | Revisar los permisos de la cuenta de extracción. | Puede leer las vistas y carece de permisos de escritura en las tablas operativas. |
| ETL-08 | Medir la consulta con el volumen acordado. | Se identifica el origen de cada campo, se registran tiempos y carga por local y se cumple el umbral acordado. |

**Área propuesta.** Finanzas y TI.

### RT-ERP-02 · Ingresos desde Softland

**Hito M4.** Recibir artículos y existencias al completar la compra y recepción de factura en el ERP.

**Prueba de aceptación.** Repetir la misma recepción con dos líneas y unidades distintas. Solo se crea un movimiento por línea y se respetan decimales y bodega destino.

**Área propuesta.** Supply Chain y TI.

### RT-ERP-03 · Inventario a una fecha

**Hito M4.** Exponer código, descripción, unidad y saldo de cada artículo por local y fecha.

**Prueba de aceptación.** Consultar el día anterior y posterior a un traslado. Los dos saldos coinciden con el kardex correspondiente y conservan unidad de medida.

**Área propuesta.** Inventario y TI.

## Etapa 2 · Beneficios y canjes

### RF-DES-01 · Beneficio de colaboradores

**Hito M8.** Acordar con Personas y Finanzas qué beneficios consumen el cupo mensual por colaborador y cuáles comparten saldo. Conservar los beneficios vigentes al migrar cada local.

**Prueba de aceptación.** Con un uso disponible, dos intentos simultáneos consumen como máximo ese uso. Con beneficio vencido o cupo agotado, la venta se mantiene sin descuento.

**Área propuesta.** Personas y Finanzas.

### RF-DES-02 · Pases, padrinos y empresas

**Hito M9.** Validar por QR la vigencia del beneficio en la ticketera.

**Prueba de aceptación.** Probar un pase vigente, un padrino vencido y un evento habilitado. Solo se aplican los beneficios válidos para la orden y el perfil que corresponda.

**Área propuesta.** Comercial.

### RF-DES-03 · Canje de compra web

**Hito M9.** Generar la venta gastronómica al validar el QR de una compra ya pagada, sin medio de pago en caja.

**Prueba de aceptación.** Un canje válido genera una venta asociada a la compra web sin otro cobro ni medio de pago. Repetir el QR o leerlo en dos cajas no duplica la entrega ni el ingreso.

**Área propuesta.** Ticketera y Finanzas.

### RF-DES-04 · RUT asociado a la orden

**Hito M9.** Comercial y TI deben acordar cuándo solicitar el RUT del cliente, con qué finalidad asociarlo a la orden, quién puede consultar el historial y cómo continuar si el cliente decide omitirlo.

**Prueba de aceptación.** Una vez aprobado el tratamiento, simular con datos ficticios una orden con RUT y otra en que el cliente rechaza entregarlo. Solo los perfiles autorizados pueden consultar el historial. La segunda orden debe seguir el flujo acordado con Comercial.

**Área propuesta.** Comercial y TI.

## Etapa 2 · Conexiones con BUK y la ticketera

### RT-INT-01 · API de BUK

**Hito M8.** Consultar vigencia y usos por API REST directa o por un intermediario de Buinzoo.

**Prueba de aceptación.** Probar respuestas vigente, vencido y sin conexión. El consumo del último cupo se registra una sola vez y una respuesta incierta no se interpreta como aprobación.

**Área propuesta.** Personas y TI.

### RT-INT-02 · API de beneficios

**Hito M9.** Consultar la validez del beneficio con la orden y el perfil que correspondan al QR.

**Prueba de aceptación.** Validar los formatos acordados de orden sola y orden con perfil. Una respuesta negativa o un perfil que no corresponde impide aplicar el beneficio.

**Área propuesta.** Ticketera y TI.

### RT-INT-03 · API de canjes

**Hito M9.** Consultar y confirmar la redención de una compra gastronómica del sitio de entradas.

**Prueba de aceptación.** Dos cajas consultan la misma compra. La interfaz debe permitir confirmar una sola redención y recuperar su resultado tras un corte. Si solo consulta vigencia, queda bloqueado el piloto de canjes.

**Área propuesta.** Ticketera y TI.

## Casos que atraviesan varios requisitos

| Caso | Combinación | Comprobación adicional |
|---|---|---|
| Venta sin internet | RF-POS-06, RF-POS-07, RT-ARQ-02, RT-DTE-02 | Reiniciar con pago externo, confrontar comprobante y folio, y reenviar dos veces sin alterar el efectivo. |
| Cobro incierto | RT-PAG-01, RT-PAG-02, RT-PAG-03 | Un intento sin respuesta impide pasar de inmediato a otro medio. Confirmar antes el resultado con el proveedor. |
| Compra con decimales | RT-ERP-02, RF-INV-06, RF-INV-02, RT-ERP-03 | Verificar la cantidad en el comprobante y en el saldo final de la bodega. Validar el efecto de una recepción automática repetida. |
| Último cupo o canje | RF-DES-01, RF-DES-03, RT-INT-01, RT-INT-03 | Simular dos cajas y pérdida de respuesta. Revisar el registro central de consumos y garantizar que una repetición recupere el mismo resultado. |
| Permisos del turno | RF-POS-02, RF-POS-07, RF-RES-03 | Probar las acciones con un perfil autorizado y con otro sin permiso. Comprobar que la restricción se aplica incluso si la interfaz cambia. |
| Consulta histórica | RF-COS-01 a RF-COS-03, RT-ERP-03 | Cambiar una receta o un costo luego de vender y demostrar que el informe del día anterior sigue reflejando sus valores originales. |
