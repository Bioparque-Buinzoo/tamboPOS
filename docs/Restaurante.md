# Del pedido al cierre de la mesa en tamboPOS

En el mesón de comida rápida, cocina empieza a preparar cuando se confirma el pago. En el restaurante Karibu, empieza cuando el garzón confirma cada ronda. Esa diferencia determina cuándo se reservan los ingredientes, qué se imprime y cómo se recupera un pedido si se interrumpe la conexión.

| Decisión de diseño | Hito previsto | Resultado que debe observar el equipo |
|---|---|---|
| Cotizar, reservar y cobrar sobre una misma versión de la cuenta. | M1 y M2 | El cliente conoce el total actualizado y cada pago se aplica una vez. |
| Calcular los ingredientes de todo el pedido, incluidos los extras gratuitos. | Modelo en M1, inventario en M4 y recetas en M5 | Cada comanda y cada movimiento de bodega conservan la composición vendida. |
| Identificar cada ronda, cada estación y cada copia. | M5 y M6 | Agregar un postre o reimprimir una comanda mantiene intacto el pedido anterior. |
| Probar la pausa de productos por local y el aviso de demora en cocina. | M5, con Alimentos y Bebidas (AABB) | Una falla de equipo afecta solo a los productos que dependen de él en ese local. |

El piloto da prioridad a las 68 cajas, los pagos, la facturación y la migración. Quedan fuera de esta etapa las reservas web, el autoservicio por QR, la unión de cuentas y los límites automáticos por horario.

## La cuenta y sus cambios

La propuesta técnica reúne los módulos en una API de Node.js y TypeScript con un despliegue inicial en AWS. La caja usa Angular y Electron, almacena sus operaciones en SQLite y puede compartir las reglas de cálculo con la API. Las aplicaciones Android en Kotlin intercambian datos mediante contratos versionados. Los adaptadores de Getnet, DTE Monitor de Blueline, impresoras, Boffice y Softland separan el intercambio con cada sistema de las reglas de la cuenta.

| Módulo | Qué puede cambiar | Qué debe conservar |
|---|---|---|
| Cuenta y precios | Los productos y opciones del borrador y la cotización vigente. | Identificador de la cuenta, versión, local, bodega y composición confirmada. |
| Beneficios | La elegibilidad del cliente y la reserva de cupo. | Regla aplicada, líneas afectadas, rebaja y confirmación del uso. |
| Pagos | El estado de cada intento y su conciliación. | Canal, terminal, versión de la cuenta, monto, referencia y resultado validado. |
| Inventario | Las reservas y los movimientos por bodega e insumo. | Unidad, precisión, versión de la receta y origen del movimiento. |
| Cocina e impresión | El avance por estación y la entrega de cada copia. | Identidad de la ronda, destino original, operador y horas de cada cambio. |

Desde la primera venta, guardar el cambio de estado y las tareas pendientes en una misma transacción. Al confirmar la escritura, enviar cada tarea con una clave estable. Si se repiten la clave y el contenido, el receptor devuelve el resultado anterior. Si cambia el contenido para esa clave, detiene la operación y registra la diferencia. Así se puede recuperar una venta después de reiniciar la caja, incluso si entretanto cambiaron los precios o las recetas.

## Qué importe se envía a Getnet

Un cliente pide un plato de $8.000 y una bebida de $2.000. Su beneficio del 30 % cubre solo el plato. La rebaja es de $2.400 y el total por cobrar queda en **$7.600**. Si cambia el plato por otro del mismo precio que queda fuera del beneficio, debe aceptar el nuevo total de **$10.000**. El bruto se mantiene, pero cambian la composición de la cuenta y el importe a cobrar.

1. Al cambiar el local, un producto, la cantidad o un extra, invalidar la cotización anterior. Volver a comprobar la vigencia, el canal, los locales, las categorías elegibles y el cupo disponible.
2. Distribuir el descuento entre las líneas que califican. Conservar el origen del beneficio de Buinpass y aplicar las reglas de IFC y Boffice. Confirmar el uso una vez por venta y reflejarlo como rebaja en la consolidación de ventas.
3. Antes de instruir a Getnet, comprobar la versión vigente de la cuenta, reservar el saldo y guardar el intento. Tanto la caja por C2C como la aplicación del terminal por App to App deben consultar ese mismo saldo.
4. Al recibir una respuesta, verificar cuenta, versión, local, canal, terminal, referencia e importe. Guardar solo los datos necesarios para conciliar. Una confirmación repetida conserva la venta, el uso del beneficio, el movimiento de inventario y el documento ya generados.

Si la conexión se corta después de enviar la solicitud, marcar el pago **Por verificar**. Conservar las reservas y bloquear nuevos cargos por cualquier canal hasta confirmar el resultado. El vencimiento de un bloqueo técnico deja el pago pendiente de verificación. Solo un rechazo definitivo permite volver a intentar el cobro.

## Cuánto reservar en bodega

Para cada línea vigente, multiplicar por las porciones tanto la receta base como las opciones, incluso las de precio cero. Al modificar un pedido, sustituir la línea anterior antes de sumar por ingrediente. Usar decimales o unidades base con conversiones explícitas.

| Pedido de prueba | Cálculo | Resultado esperado |
|---|---|---|
| Dos hamburguesas con dos láminas de queso gratis cada una | 2 × 125 g y 2 × 2 láminas | 250 g de carne y 4 láminas de queso. |
| El cliente reduce el pedido a una hamburguesa | 1 × 125 g y 1 × 2 láminas | 125 g de carne y 2 láminas de queso. |
| Agrega un sándwich con 125 g de carne y quedan 200 g en bodega | 125 g + 125 g − 200 g | Faltan 50 g. Avisar antes del cobro o del envío a cocina según el local y la regla del artículo. |

Agrupar la demanda y reservar los insumos dentro de una transacción. Bloquearlos siempre en el mismo orden y conservar el historial de cada reserva, liberación y consumo. Antes de registrar una merma por diferencia de cantidades, comprobar la unidad de cada movimiento. Por ejemplo, seis envases de 1,26 kg equivalen a 7,56 kg.

| Situación | Regla propuesta |
|---|---|
| Mesón con conexión | Reservar al iniciar el cobro de un producto con stock controlado. Convertir la reserva en un solo consumo al aprobar el pago. Liberarla al abandonar un pedido con rechazo definitivo. Solo el consumo genera la salida del kardex. |
| Mesa en Karibu | Fijar la receta y comprometer los ingredientes al confirmar la ronda. Registrar el consumo de la venta una vez al cerrar la cuenta. Si se anula un plato preparado, enviar la merma o el ajuste a revisión antes de modificar las existencias. |
| Dos cajas aisladas | Cada caja usa sus propios folios para emitir boletas y exige el comprobante del terminal de respaldo en Pago offline. Si ambas venden la última unidad, conservar las dos ventas y dejar una unidad por conciliar al volver internet. |

**Pausa de venta por local.** Si falla una freidora, suspender las papas y los combos afectados solo en ese local, sin modificar el stock físico. Registrar motivo, responsable y vencimiento o reactivación manual. Comprobar los ingredientes y el equipo antes de volver a ofrecer el producto. Durante un corte, mostrar en cada caja cuándo recibió la última actualización.

## Qué recibe cada estación

Al abrir una mesa, comprobar que siga libre antes de crear la cuenta. Si vence la sesión del garzón, la cuenta con consumo sigue abierta hasta que se autorice su cierre. Si dos garzones confirman cambios con la misma versión, aceptar el primero y mostrar al segundo el detalle actualizado para que revise su ronda. Antes de un corte, cada mesa debe tener una caja responsable identificada.

| Mesa 12 de Karibu | Qué ve cocina | Qué conserva la cuenta |
|---|---|---|
| Primera ronda con dos platos de fondo | Parrilla recibe dos fondos. | Dos líneas con sus precios, opciones, recetas y garzón. |
| Segunda ronda con un postre | Pastelería recibe solo el postre. | Se agrega una línea y aumenta la versión de la cuenta. |
| El dispositivo reenvía la segunda ronda tras un corte | Pastelería conserva su tarjeta. | Se recupera el resultado anterior. Un segundo postre pedido por el cliente requeriría una nueva ronda. |
| Se anula un fondo preparado | Corrección con la línea afectada y el motivo. | Se preserva el consumo original para revisar la merma y el ajuste de la cuenta. |
| Se paga el saldo validado | Las estaciones conservan sus tareas terminadas. | Un cierre con garzón, cajero, propina separada, descuento autorizado y consumos conciliados. |

Al cerrar una mesa, caja identifica primero al garzón que cobró y luego el medio de pago. En efectivo, registra lo recibido y calcula el vuelto. Si el pago se hizo en un terminal externo, verifica el comprobante antes de cerrar. Si falta la confirmación de un pago integrado, debe resolver ese intento para evitar un doble cobro.

### Pantalla e impresión

Cada estación ve sus líneas en la aplicación Android de cocina (KDS). La tarjeta llega en estado **Confirmado**. El operador toca **En preparación** al empezar y **Preparado** al terminar. Registrar la persona y la hora de cada transición. La ronda queda lista cuando todas las estaciones requeridas terminan su parte.

En comida rápida, el pago confirmado distribuye una tarjeta por estación y tres trabajos de impresión, uno en cocina y dos en armado. Una reimpresión autorizada genera una copia identificada, sin agregar una preparación.

- Si se acaba el papel, recuperar únicamente la copia pendiente. Cuando se desconozca si el papel salió, pedir al operador que lo confirme antes de imprimir de nuevo.
- Guardar el destino de cada copia y la versión de la ruta al confirmar. Si cambia la configuración, conservar el destino inicial durante el reenvío o registrar la redirección autorizada.
- Al reconectar una tableta, conciliar los pedidos terminados en papel antes de mostrar el trabajo pendiente.

```mermaid
flowchart TD
    F["Mesón · pago confirmado"] --> D["Distribuir la ronda"]
    K["Karibu · ronda confirmada"] --> D
    D --> T["Una tarjeta por estación"]
    D --> P["Un trabajo por copia"]
    T --> A{"¿Terminaron todas las estaciones?"}
    A -->|Sí| L["Ronda preparada"]
    A -->|Falta una| E["Mostrar estación pendiente"]
    P --> C{"¿Se confirmó la entrega?"}
    C -->|Sí| R["Registrar copia"]
    C -->|Sin certeza| V["Revisar antes de reimprimir"]
```

**Tiempo de atención.** Medir por estación la espera entre la confirmación y el inicio, y el tiempo de preparación hasta el término. Mostrar en caja el pedido pendiente más antiguo y la cola por destino. El objetivo de 10 ventas por minuto por caja sirve para dimensionar el cobro. Antes de definir alertas o límites en cocina, medir la capacidad de cada estación.

## Pruebas de integración del restaurante

En cada ensayo, registrar la versión de la cuenta, las líneas, el pago, la ronda y los saldos de inventario que correspondan. Repetir las pruebas después de cada cambio con datos ficticios. Antes del piloto, verificar la operación con la base central, los equipos reales y un reinicio de Windows.

| Caso | Hito y reglas que se prueban | Acción y resultado esperado |
|---|---|---|
| TI-01 | M2 · BEN-07, RT-PAG-01 | Sustituir el plato elegible por uno del mismo precio. La cotización anterior deja de servir y el neto cambia de $7.600 a $10.000. |
| TI-02 | M2 · C2C-02, A2A-03 | Perder la respuesta, intentar cobrar por el otro canal y recibir dos aprobaciones del mismo intento. Un cargo aplicado y un cierre. Una divergencia de monto se deriva a revisión. |
| TI-03 | M5 · RF-POS-03, RF-INV-02 | Agregar extras gratuitos, reducir porciones y combinar productos con carne compartida. Comprobar 4 láminas, luego 2, y faltante de 50 g en el pedido combinado. |
| TI-04 | M4 y M5 · RF-INV-02, RF-COS-01 | Con 250 g, reservar 250 g dos veces con la misma clave. Preservar la reserva si el pago es incierto. Aprobar dos veces consume 250 g en total. Probar también liberación por rechazo. |
| TI-05 | M5 · AABB | Pausar papas y un combo que las incluye en el local A. El local B sigue vendiendo. Al vencer la pausa, exigir disponibilidad real. El saldo físico se mantiene. |
| TI-06 | M5 · KDS-01, RF-IMP-03 | Confirmar y reenviar tras cambiar la ruta. Conservar dos tarjetas y tres copias originales. Una reimpresión identificada no agrega trabajo de preparación. |
| TI-07 | M5 · KDS-02, OFF-07 | Terminar cocina antes de armado. La ronda sigue pendiente. Recuperar un historial atrasado sin retroceder de estado y completar armado una vez. |
| TI-08 | M6 · RF-RES-01 y 02 | Intentar abrir una mesa ocupada. Confirmar dos rondas y repetir la segunda. Admitir solo una cuenta y un postre. Rechazar otra ronda con versión obsoleta. |
| TI-09 | M6 · RF-RES-02, RF-INV-02 | Anular dos veces la misma partida preparada. Mantener el original y un caso de revisión de merma. Ninguna reposición automática de ingredientes. |
| TI-10 | M4 · RT-ARQ-02, OFF-06 | Dos cajas aisladas venden contra el mismo saldo inicial de una unidad. Reenviar ambas ventas dos veces. Conservar dos ventas distintas y una unidad por conciliar. |

## Decisiones pendientes antes del piloto

- AABB debe definir quién puede pausar un producto, cómo comunicar la pausa cuando las cajas estén aisladas y cuándo avisar que una estación se atrasó.
- Karibu, Inventario y Finanzas deben acordar el ajuste de un plato preparado que se anula y el tratamiento de las mesas que siguen abiertas al cierre del día.
- Operaciones debe decidir si los productos críticos necesitan cupos previos por caja durante un corte.

Probar las decisiones con un combo real, una anulación y la última unidad de un producto. Registrar el resultado y el responsable antes de habilitar cada regla.
